import { hashPin } from './pin-hash.js';
import { reactionIsCurrent } from './reactions-session.js';
import { createPinKeypad, keypadStyle } from './pin-keypad.js';

export { hashPin };

const runtimes = new WeakMap();
const actionEvents = ['hass-action', 'hass-more-info'];

export function requiresPin(options, userId, index) {
  if (!options || options.enabled === false) return false;
  if (Array.isArray(options.users) && options.users.length && userId && !options.users.includes(userId)) return false;
  if (options.scope !== 'sub_buttons') return true;
  return index > 0 && (!Array.isArray(options.sub_buttons) || !options.sub_buttons.length ||
    options.sub_buttons.some(number => String(number) === String(index)));
}

function controlContext(host, target) {
  let index = 0;
  let available = true;
  for (let node = target; node; node = node.parentNode ?? node.host) {
    if (!index && node.dataset?.pinIndex) index = Number(node.dataset.pinIndex) || 0;
    if (node.hidden || node.disabled || node.getAttribute?.('aria-disabled') === 'true') available = false;
    if (node === host) return { index, available: available && host.isConnected };
  }
  return { index: 0, available: false };
}

const themeTokens = [...new Set([...keypadStyle.matchAll(/var\((--[\w-]+)/g)].map(match => match[1]))];

// The modal outlives ordinary view updates. Inherit the active card's theme without
// attaching inside a rendering subtree whose children may be reconciled or replaced.
function dialogContainer(host) {
  const wrapper = document.createElement('div');
  wrapper.style.display = 'contents';
  const theme = getComputedStyle(host);
  for (const token of themeTokens) wrapper.style.setProperty(token, theme.getPropertyValue(token));
  const root = wrapper.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = keypadStyle;
  root.append(style);
  host.ownerDocument.body.append(wrapper);
  return { root, wrapper };
}

function request(runtime, origin, execute, stillValid) {
  const { host, options, user } = runtime;
  const { index, available } = controlContext(host, origin);
  if (!available) return;
  if (!requiresPin(options, user, index)) return execute();
  if (runtime.pending) {
    // Replace a stale invocation, while retaining a valid command the user is confirming.
    if (!runtime.pending.current || runtime.pending.current()) return;
    runtime.pending.dismiss();
  }
  const { root, wrapper } = dialogContainer(host);
  const language = runtime.hass.language || runtime.hass.locale?.language || 'en';
  const french = language.startsWith('fr');
  const expected = options.code_hash ?? (/^[0-9]+$/.test(String(options.code ?? '')) ? hashPin(String(options.code)) : null);
  const ticket = {};
  runtime.pending = ticket;
  return new Promise((resolve, reject) => {
    const current = () => {
      const currentTarget = controlContext(host, origin);
      return runtimes.get(host) === runtime && runtime.pending === ticket &&
        currentTarget.available && currentTarget.index === index && (!stillValid || stillValid()) &&
        (!host.hass || (host.hass.user?.id === user && host.hass.connection === runtime.connection));
    };
    ticket.current = current;
    const close = () => {
      if (runtime.pending === ticket) runtime.pending = undefined;
      wrapper.remove();
      resolve();
    };
    const keypad = createPinKeypad({
      root, lang: language, available: current,
      onDismiss: close,
      onSubmit: code => {
        if (typeof expected !== 'string' || !/^[a-f0-9]{64}$/i.test(expected)) {
          return french ? 'Configurez un code PIN dans les réglages de la carte.' : 'Configure a PIN in the card settings.';
        }
        if (hashPin(code) !== expected.toLowerCase()) return french ? 'Code incorrect. Réessayez.' : 'Incorrect PIN. Try again.';
        if (!current()) return french ? 'Commande expirée.' : 'Action expired.';
        // Neither the runtime nor the user session is ever globally unlocked.
        try { resolve(execute()); } catch (error) { reject(error); }
        return undefined;
      }
    });
    ticket.dismiss = keypad.dismiss;
  });
}

// For controls that directly invoke a HA service. Prefer emitting a native action.
export function guardPin(host, origin, execute) {
  const runtime = runtimes.get(host);
  return runtime ? request(runtime, origin ?? host, execute) : execute();
}

export function disposePin(host) {
  const runtime = runtimes.get(host);
  if (!runtime) return;
  runtimes.delete(host);
  runtime.pending?.dismiss();
  for (const type of actionEvents) host.removeEventListener(type, runtime.intercept, true);
}

export function installPin(host, config, hass) {
  const options = config.pin ?? config.signature_pin;
  const previous = runtimes.get(host);
  if (previous && previous.config === config && previous.user === hass.user?.id && previous.connection === hass.connection) {
    previous.hass = hass;
    return;
  }
  disposePin(host);
  if (!options || options.enabled === false) return;
  const authorized = new WeakSet();
  const runtime = { host, options, config, hass, user: hass.user?.id, connection: hass.connection };
  runtime.intercept = event => {
    if (authorized.delete(event)) return;
    const origin = event.composedPath()[0];
    const { index } = controlContext(host, origin);
    if (!requiresPin(options, runtime.user, index)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    // Freeze the command and its target now, including recognition tokens that are
    // carried outside the service data by Signature Reactions.
    const detail = structuredClone(event.detail);
    if (detail && typeof detail === 'object') {
      for (const symbol of Object.getOwnPropertySymbols(event.detail)) detail[symbol] = event.detail[symbol];
    }
    request(runtime, origin, () => {
      const replay = new CustomEvent(event.type, {detail, bubbles: true, composed: true, cancelable: true});
      authorized.add(replay);
      origin.dispatchEvent(replay);
    }, detail?.[reactionIsCurrent]);
  };
  runtimes.set(host, runtime);
  for (const type of actionEvents) host.addEventListener(type, runtime.intercept, true);
}
