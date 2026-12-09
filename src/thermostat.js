import { applyAlertTint, collectEntityIds, makeAlertBadge } from './alerts.js';
import { numericValue, resolveAccent } from './appearance.js';
import { node, text } from './card-dom.js';
import { bindActions, createIcon, runAction } from './common.js';
import { climateTarget, supportsSingleTarget } from './compact-controls.js';
import { mountGraduatedRuler } from './graduated-ruler.js';
import { thermostatStyles } from './thermostat-styles.js';

const views = new WeakMap();
const unavailableStates = new Set(['unavailable', 'unknown']);
const activeHeating = new Set(['heating', 'preheating']);

function mount(root, config) {
  const host = root.host;
  const id = config.entity;
  const ids = collectEntityIds(config);
  const style = node('style');
  style.textContent = thermostatStyles;
  const card = node('ha-card', 'thermostat');
  root.replaceChildren(style, card);

  const heading = node('button', 'heading', card);
  const iconBox = node('span', 'icon-box', heading);
  const icon = createIcon('mdi:radiator');
  node('span', 'icon', iconBox).append(icon);
  const mode = node('span', 'mode-badge', iconBox);
  mode.setAttribute('role', 'img');
  const label = node('span', 'name', heading);

  const controls = node('div', 'controls', card);
  const decrease = node('button', 'step', controls);
  decrease.append(createIcon('mdi:minus'));
  const readings = node('div', 'readings', controls);
  const output = node('output', 'setpoint', readings);
  const value = node('span', 'reading', output);
  const unitLabel = node('span', 'unit', output);
  const current = node('span', 'current', readings);
  const increase = node('button', 'step', controls);
  increase.append(createIcon('mdi:plus'));

  const ruler = mountGraduatedRuler(card);
  const {scale, input} = ruler;

  let hass, target, reported, unit, format, badge, pending, timer, draft;
  const modes = (config.mode_buttons ?? []).flatMap(({name, state, tap_action:action}, index) => {
    const label = String(name ?? '').trim();
    const stateValue = String(state ?? '').trim();
    const actionName = typeof action === 'string' ? action : action?.action;
    if (!label || !stateValue || !actionName || actionName === 'none') return [];
    return [{ label, state:stateValue, action, index }];
  });
  const footer = modes.length ? node('div', 'mode-footer', card) : null;
  const modeControls = footer && node('div', 'mode-controls', footer);
  modeControls?.setAttribute('role', 'group');
  const buttons = modes.map(({label, state, action, index}) => {
    const button = node('button', 'mode-button', modeControls);
    button.dataset.pinIndex = index + 1;
    text(node('span', null, button), label);
    button.addEventListener('click', () => {
      if (button.disabled || button.getAttribute('aria-pressed') === 'true') return;
      runAction(hass, host, id, action, button);
    });
    return {button, state};
  });

  let unitLocale;
  function paint() {
    const shown = draft ?? pending ?? reported;
    text(value, shown == null ? '—' : format(shown));
    text(unitLabel, shown == null ? '' : unit);
    output.setAttribute('aria-label', shown == null ? '—' : `${format(shown)} ${unit}`);
    const busy = pending != null;
    decrease.disabled = !target || busy || target.down === target.value;
    increase.disabled = !target || busy || target.up === target.value;
    scale.hidden = !target || target.min === target.max;
    input.disabled = scale.hidden || busy;
    if (scale.hidden) return;
    ruler.paint(shown, `${format(shown)} ${unit}`, draft != null);
  }

  function cancelPending() {
    clearTimeout(timer);
    pending = undefined;
  }

  function send(next, origin) {
    draft = undefined;
    if (!target || pending != null || !Number.isFinite(next) || next === target.value || next < target.min || next > target.max) {
      paint();
      return;
    }
    const sent = runAction(hass, host, id, {
      action:'perform-action', perform_action:'climate.set_temperature', target:{entity_id:id}, data:{temperature:next},
    }, origin);
    if (sent !== false) {
      pending = next;
      timer = setTimeout(() => { cancelPending(); paint(); }, 5000);
    }
    paint();
  }

  decrease.addEventListener('click', () => send(target?.down, decrease));
  increase.addEventListener('click', () => send(target?.up, increase));
  input.addEventListener('input', () => {
    if (!target || pending != null || !Number.isFinite(input.valueAsNumber)) return;
    draft = input.valueAsNumber;
    paint();
  });
  input.addEventListener('change', () => send(input.valueAsNumber, input));
  const stopEditing = () => { draft = undefined; paint(); };
  input.addEventListener('blur', stopEditing);
  input.addEventListener('pointercancel', stopEditing);

  function update(next) {
    hass = next;
    const entity = hass.states?.[id];
    const attrs = entity?.attributes ?? {};
    const available = !!entity && !unavailableStates.has(entity.state);
    const language = hass.locale?.language || hass.language || 'en';
    const french = language.startsWith('fr');
    const previousUnit = unit;
    unit = hass.config?.unit_system?.temperature || '°C';
    if (!format || unitLocale !== language) {
      format = new Intl.NumberFormat(language, {maximumFractionDigits:2}).format;
      unitLocale = language;
    }
    const old = target;
    target = climateTarget(entity, unit);
    if (!target || previousUnit !== unit || old?.min !== target.min || old?.max !== target.max || old?.step !== target.step) {
      draft = undefined;
      cancelPending();
      if (target) ruler.setBounds(target.min, target.max, target.step);
    } else if (old.value !== target.value) {
      cancelPending();
    }
    reported = available && supportsSingleTarget(entity) ? numericValue(attrs.temperature) : null;

    const name = String(config.name || attrs.friendly_name || id || 'Thermostat');
    text(label, name);
    heading.disabled = !id;
    heading.setAttribute('aria-label', name);
    bindActions(heading, hass, host, id, {...config, tap_action:config.tap_action ?? {action:'more-info'}});
    input.setAttribute('aria-label', (french ? 'Consigne' : 'Setpoint') + ' · ' + name);
    decrease.setAttribute('aria-label', french ? 'Diminuer la consigne' : 'Decrease setpoint');
    increase.setAttribute('aria-label', french ? 'Augmenter la consigne' : 'Increase setpoint');

    const state = !available || entity.state === 'off' ? 'off'
      : activeHeating.has(attrs.hvac_action) ? 'heating'
      : attrs.hvac_action === 'cooling' ? 'cooling' : 'idle';
    card.dataset.state = state;
    if (typeof hass.themes?.darkMode === 'boolean') card.style.colorScheme = hass.themes.darkMode ? 'dark' : 'light';
    card.style.setProperty('--accent-override', resolveAccent(config.color, ''));
    icon.style.color = resolveAccent(config.icon_color, '');
    icon.icon = config.icon || attrs.icon || (state === 'heating' ? 'mdi:fire' : state === 'cooling' ? 'mdi:snowflake' : 'mdi:radiator');
    const actual = available ? numericValue(attrs.current_temperature) : null;
    current.hidden = actual == null;
    if (actual != null) {
      text(current, `${format(actual)}°`);
      const caption = french ? 'Température actuelle' : 'Current temperature';
      current.setAttribute('aria-label', `${caption} · ${format(actual)} ${unit}`);
      current.title = current.getAttribute('aria-label');
    }

    const auto = hass.states?.[config.automation_entity]?.state;
    mode.hidden = !!modeControls || (auto !== 'on' && auto !== 'off');
    mode.dataset.auto = auto === 'on' ? 'true' : 'false';
    text(mode, auto === 'on' ? 'A' : 'M');
    mode.setAttribute('aria-label', auto === 'on' ? (french ? 'Automatique' : 'Automatic') : (french ? 'Manuel' : 'Manual'));
    if (modeControls) {
      const source = hass.states?.[config.mode_entity || config.automation_entity || id];
      const selected = String(config.mode_state ?? source?.state ?? '').trim();
      const known = selected !== '' && !unavailableStates.has(selected);
      modeControls.setAttribute('aria-label', french ? 'Mode du thermostat' : 'Thermostat mode');
      for (const {button, state} of buttons) {
        button.disabled = !available || !known;
        button.setAttribute('aria-pressed', String(available && known && state === selected));
      }
    }
    badge?.remove();
    badge = makeAlertBadge(hass, config, ids);
    if (badge) iconBox.append(badge);
    applyAlertTint(card, hass, config, ids);
    paint();
  }

  return {config, card, update, dispose:cancelPending};
}

export function renderThermostat(root, config, hass) {
  let view = views.get(root);
  if (!view || view.config !== config || view.card.parentNode !== root) {
    view?.dispose();
    view = mount(root, config);
    views.set(root, view);
  }
  view.update(hass);
}

export function disposeThermostat(root) {
  views.get(root)?.dispose();
  views.delete(root);
}
