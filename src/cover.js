import { applyAlertTint, collectEntityIds, makeAlertBadge } from './alerts.js';
import { numericValue, resolveAccent } from './appearance.js';
import { node, text } from './card-dom.js';
import { bindActions, createIcon, runAction } from './common.js';
import { coverStyles } from './cover-styles.js';
import { mountGraduatedRuler } from './graduated-ruler.js';
import { mountModeBadge } from './mode-badge.js';

const views = new WeakMap();
const openFeature = 1;
const closeFeature = 2;
const positionFeature = 4;
const stopFeature = 8;
const unavailableStates = new Set(['unavailable', 'unknown']);
const endActions = {
  open_cover: {direction:'opening', state:'open', end:100, feature:openFeature},
  close_cover: {direction:'closing', state:'closed', end:0, feature:closeFeature},
};

function coverState(entity) {
  const state = entity?.state ?? 'unavailable';
  const available = !!entity && !unavailableStates.has(state);
  const attrs = entity?.attributes;
  const reported = numericValue(attrs?.current_position);
  const position = available && reported != null && reported >= 0 && reported <= 100 ? Math.round(reported) : null;
  const features = available ? attrs?.supported_features ?? 0 : 0;
  return {state, available, position, features, assumed:attrs?.assumed_state === true,
    moving:state === 'opening' || state === 'closing', positionControl:position != null && !!(features & positionFeature)};
}

function canMove(cover, action) {
  if (!(cover.features & action.feature) && !cover.positionControl) return false;
  if (cover.assumed) return true;
  if (cover.moving) return cover.state !== action.direction;
  return cover.position == null ? cover.state !== action.state : cover.position !== action.end;
}

const captions = {
  open:['Ouvert','Open'], closed:['Fermé','Closed'],
  opening:['Ouverture','Opening'], closing:['Fermeture','Closing'],
};

function mountIllustration(card) {
  const figure = node('div', 'illustrated-cover', card);
  const frame = node('div', 'window-frame', figure);
  const glass = node('div', 'window-glass', frame);
  glass.setAttribute('aria-hidden', 'true');
  node('span', 'window-bar', glass);
  node('span', 'window-slats', glass);
  const scale = node('div', 'scale window-scale', frame);
  const input = node('input', 'window-ruler', scale);
  input.type = 'range';

  return {
    frame, scale, input,
    setBounds(min, max, step) {
      input.min = String(min);
      input.max = String(max);
      input.step = String(step);
    },
    paint(value, caption, editing) {
      if (!editing) input.value = String(value);
      input.setAttribute('aria-valuetext', caption);
    },
  };
}

function mount(root, config, rawConfig) {
  const host = root.host;
  const id = config.entity;
  const ids = collectEntityIds(rawConfig);
  const style = node('style');
  style.textContent = coverStyles;
  const card = node('ha-card', 'cover');
  root.replaceChildren(style, card);

  const row = node('div', 'heading-row', card);
  const heading = node('button', 'heading', row);
  const iconBox = node('span', 'icon-box', heading);
  const icon = createIcon('mdi:window-shutter');
  node('span', 'icon', iconBox).append(icon);
  const updateModeBadge = mountModeBadge(row, iconBox, host, config.mode_badge?.tap_action);
  const words = node('span', 'words', heading);
  const name = node('span', 'name', words);
  const subtitle = node('span', 'subtitle', words);

  const illustration = config.variant === 'illustrated' ? mountIllustration(card) : null;
  card.toggleAttribute('data-illustrated', !!illustration);
  const controls = node('div', 'controls', card);
  const close = node('button', 'step', controls);
  close.append(createIcon('mdi:chevron-down'));
  const stop = node('button', 'position', controls);
  const display = node('span', 'setpoint', stop);
  const value = node('span', 'reading', display);
  const unit = node('span', 'unit', display);
  const marker = createIcon('mdi:stop');
  marker.classList.add('stop');
  stop.append(marker);
  const open = node('button', 'step', controls);
  open.append(createIcon('mdi:chevron-up'));

  const ruler = illustration ?? mountGraduatedRuler(card);
  const {scale, input} = ruler;
  ruler.setBounds(0, 100, 1);

  let hass, cover, french, badge, pending, timer, draft;
  function paint() {
    const shown = draft ?? pending?.position ?? cover.position;
    const caption = shown != null ? `${shown} %` : captions[cover.state]?.[french ? 0 : 1] ?? '—';
    text(value, shown ?? caption);
    text(unit, shown == null ? '' : '%');
    display.toggleAttribute('data-text', shown == null);
    card.toggleAttribute('data-open', shown > 0 || cover.moving || cover.state === 'open');
    card.toggleAttribute('data-moving', cover.moving);
    card.toggleAttribute('data-ruler', cover.positionControl);
    if (illustration) {
      const position = shown ?? (cover.state === 'open' ? 100 : cover.state === 'closed' ? 0 : null);
      illustration.frame.toggleAttribute('data-position-known', position != null);
      illustration.frame.style.setProperty('--opening', `${position ?? 100}%`);
    }
    open.disabled = !!pending || !canMove(cover, endActions.open_cover);
    close.disabled = !!pending || !canMove(cover, endActions.close_cover);

    const canStop = cover.moving && !!(cover.features & stopFeature);
    marker.hidden = !canStop;
    stop.disabled = !canStop || pending?.service === 'stop_cover';
    stop.setAttribute('aria-label', canStop ? `${french ? 'Arrêter' : 'Stop'} · ${caption}` : caption);
    scale.hidden = !cover.positionControl;
    input.disabled = scale.hidden || !!pending;
    if (!scale.hidden) ruler.paint(shown, caption, draft != null);
  }

  function cancelPending() {
    clearTimeout(timer);
    pending = undefined;
  }

  function send(service, origin, position) {
    draft = undefined;
    const sent = runAction(hass, host, id, {
      action:'perform-action', perform_action:`cover.${service}`, target:{entity_id:id},
      ...(position == null ? {} : {data:{position}}),
    }, origin);
    if (sent !== false) {
      cancelPending();
      pending = {service, position, before:cover};
      timer = setTimeout(() => { cancelPending(); paint(); }, 5000);
    }
    paint();
  }

  function move(service, origin) {
    const action = endActions[service];
    if (pending || !canMove(cover, action)) return;
    if (cover.features & action.feature) send(service, origin);
    else send('set_cover_position', origin, action.end);
  }

  close.addEventListener('click', () => move('close_cover', close));
  open.addEventListener('click', () => move('open_cover', open));
  stop.addEventListener('click', () => {
    if (!stop.disabled) send('stop_cover', stop);
  });
  input.addEventListener('input', () => {
    if (input.disabled || !Number.isInteger(input.valueAsNumber)) return;
    draft = input.valueAsNumber;
    paint();
  });
  input.addEventListener('change', () => {
    const position = input.valueAsNumber;
    if (!input.disabled && Number.isInteger(position) && position >= 0 && position <= 100
        && (position !== cover.position || cover.moving)) send('set_cover_position', input, position);
    else stopEditing();
  });
  function stopEditing() { draft = undefined; paint(); }
  input.addEventListener('blur', stopEditing);
  input.addEventListener('pointercancel', stopEditing);

  function update(next, config) {
    hass = next;
    const entity = hass.states?.[id];
    cover = coverState(entity);
    if (!cover.positionControl) draft = undefined;
    if (pending) {
      const {service, before} = pending;
      if (!cover.available || cover.features !== before.features || cover.state !== before.state
          || (service !== 'stop_cover' && cover.position !== before.position)) cancelPending();
    }
    french = (hass.locale?.language || hass.language || '').startsWith('fr');
    const label = String(config.name || entity?.attributes?.friendly_name || id || (french ? 'Volet' : 'Cover'));
    text(name, label);
    text(subtitle, config.subtitle);
    subtitle.hidden = !config.subtitle;
    heading.disabled = !id;
    heading.setAttribute('aria-label', [label, config.subtitle].filter(Boolean).join(' · '));
    bindActions(heading, hass, host, id, {...config, tap_action:config.tap_action ?? {action:'more-info'}});
    input.setAttribute('aria-label', `Position · ${label}`);
    close.setAttribute('aria-label', french ? 'Fermer' : 'Close');
    open.setAttribute('aria-label', french ? 'Ouvrir' : 'Open');

    if (typeof hass.themes?.darkMode === 'boolean') card.style.colorScheme = hass.themes.darkMode ? 'dark' : 'light';
    card.style.setProperty('--accent-override', resolveAccent(config.color, ''));
    icon.style.color = resolveAccent(config.icon_color, '');
    icon.icon = config.icon || entity?.attributes?.icon || (cover.state === 'open' ? 'mdi:window-shutter-open' : 'mdi:window-shutter');
    updateModeBadge(hass, config, french);
    badge?.remove();
    badge = makeAlertBadge(hass, config, ids);
    if (badge) iconBox.append(badge);
    applyAlertTint(card, hass, config, ids);
    paint();
  }

  return {rawConfig, variant:config.variant, card, update, dispose:cancelPending};
}

export function renderCover(root, config, hass, rawConfig = config) {
  let view = views.get(root);
  if (!view || view.rawConfig !== rawConfig || view.variant !== config.variant || view.card.parentNode !== root) {
    view?.dispose();
    view = mount(root, config, rawConfig);
    views.set(root, view);
  }
  view.update(hass, config);
}

export function disposeCover(root) {
  views.get(root)?.dispose();
  views.delete(root);
}
