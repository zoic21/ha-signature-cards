import {numberFormatter} from './number-format.js';
import { applyAlertTint, collectEntityIds, makeAlertBadge } from './alerts.js';
import { numericValue, resolveAccent } from './appearance.js';
import { node, text } from './card-dom.js';
import { bindActions, createIcon, runAction } from './common.js';
import { climateTarget, supportsSingleTarget } from './compact-controls.js';
import { mountGraduatedRuler } from './graduated-ruler.js';
import { mountModeBadge } from './mode-badge.js';
import { mountThermostatClimate } from './thermostat-climate.js';
import { mountThermostatDial } from './thermostat-dial.js';
import { thermostatStyles } from './thermostat-styles.js';
import { profileFields } from './schedule-data.js';

const views = new WeakMap();
const unavailableStates = new Set(['unavailable', 'unknown']);
const activeHeating = new Set(['heating', 'preheating']);

function mountScheduleButton(root,row) {
  const host = root.host;
  const button = node('button','open-schedule',row);
  button.append(createIcon('mdi:calendar-clock'));
  button.setAttribute('aria-haspopup','dialog');
  let dialog, schedule, config, hass, name;
  function close() {
    dialog?.close();
    dialog?.remove();
    dialog = schedule = undefined;
  }
  function sync() {
    if (!schedule) return;
    schedule.preview = host.preview;
    schedule.editMode = host.editMode;
    schedule.hass = hass;
  }
  button.addEventListener('click', event => {
    event.stopPropagation();
    if (dialog) return;
    dialog = node('dialog','schedule-dialog',root);
    dialog.setAttribute('aria-label',button.title);
    schedule = node('signature-schedule',null,dialog);
    schedule.closeSchedule = close;
    schedule.setConfig({type:'custom:signature-schedule',entity:config.schedule_entity,
      climate_entity:config.entity,profiles_entity:config.profiles_entity,name,pin:config.pin,
      ...Object.fromEntries(profileFields.map(key => [key,config[key]]))});
    sync();
    const current = dialog;
    dialog.addEventListener('close',() => { if (dialog === current) close(); });
    dialog.addEventListener('click',event => {
      event.stopPropagation();
      if (event.target !== current) return;
      const rect = current.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
    });
    dialog.addEventListener('keydown',event => event.stopPropagation());
    dialog.showModal();
  });
  return {close,update(next,resolved,title,french) {
    if (hass && hass.user?.id !== next.user?.id) close();
    hass = next;
    config = resolved;
    name = title;
    button.title = (french ? 'Ouvrir le planning' : 'Open schedule') + ' · ' + name;
    button.setAttribute('aria-label',button.title);
    sync();
  }};
}

function mount(root, config, rawConfig) {
  const host = root.host;
  const id = config.entity;
  const style = node('style');
  style.textContent = thermostatStyles;
  const card = node('ha-card', 'thermostat');
  root.replaceChildren(style, card);

  const modes = config.mode_buttons ?? [];
  const header = modes.length && config.mode_buttons_position === 'header' ? node('div', 'mode-heading', card) : null;
  const row = node('div', 'heading-row', header ?? card);
  const heading = node('button', 'heading', row);
  const iconBox = node('span', 'icon-box', heading);
  const icon = createIcon('mdi:radiator');
  node('span', 'icon', iconBox).append(icon);
  const updateModeBadge = mountModeBadge(row, iconBox, host, config.mode_badge?.tap_action);
  const schedule = config.schedule_entity ? mountScheduleButton(root,row) : null;
  const isDial = config.variant === 'dial';
  const body = isDial ? node('div', 'dial-controls', card) : card;
  const dial = isDial ? mountThermostatDial(body, stopEditing) : null;
  card.toggleAttribute('data-dial', isDial);
  const label = node('span', 'name', heading);

  const controls = isDial ? body : node('div', 'controls', card);
  const decrease = node('button', 'step decrease', controls);
  decrease.append(createIcon('mdi:minus'));
  const readings = node('div', 'readings', dial?.face ?? controls);
  const output = node('output', 'setpoint', readings);
  const value = node('span', 'reading', output);
  const unitLabel = node('span', 'unit', output);
  const current = node('span', 'current', readings);
  const increase = node('button', 'step increase', controls);
  increase.append(createIcon('mdi:plus'));

  const ruler = dial ?? mountGraduatedRuler(card);
  const {scale, input} = ruler;
  const climate = config.climate_controls ? mountThermostatClimate(card, host, id) : null;

  let hass, target, reported, unit, format, formatSetpoint, badge, pending, timer, draft;
  const footer = modes.length && !header ? node('div', 'mode-footer', card) : null;
  const modeControls = modes.length ? node('div', 'mode-controls', header ?? footer) : null;
  const modeArea = footer ?? modeControls;
  modeControls?.setAttribute('role', 'group');
  const buttons = modes.map((_, index) => {
    const button = node('button', 'mode-button', modeControls);
    button.dataset.pinIndex = index + 1;
    const label = node('span', null, button);
    button.addEventListener('click', () => {
      if (button.disabled || button.hidden || button.getAttribute('aria-pressed') === 'true') return;
      runAction(hass, host, id, config.mode_buttons[index].tap_action, button);
    });
    return {button, label};
  });

  function paint() {
    const shown = draft ?? pending ?? reported;
    const reading = shown == null ? '—' : formatSetpoint(shown);
    text(value, reading);
    text(unitLabel, shown == null ? '' : unit);
    output.setAttribute('aria-label', shown == null ? '—' : `${reading} ${unit}`);
    const busy = pending != null;
    decrease.disabled = !target || busy || target.down === target.value;
    increase.disabled = !target || busy || target.up === target.value;
    scale.hidden = !target || target.min === target.max;
    input.disabled = scale.hidden || busy;
    if (scale.hidden) return;
    ruler.paint(shown, `${reading} ${unit}`, draft != null);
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
  function stopEditing() { draft = undefined; paint(); }
  input.addEventListener('blur', stopEditing);
  input.addEventListener('pointercancel', stopEditing);

  function update(next, resolved) {
    hass = next;
    config = resolved;
    const entity = hass.states?.[id];
    const attrs = entity?.attributes ?? {};
    const available = !!entity && !unavailableStates.has(entity.state);
    const language = hass.locale?.language || hass.language || 'en';
    const french = language.startsWith('fr');
    const previousUnit = unit;
    unit = hass.config?.unit_system?.temperature || '°C';
    format = numberFormatter(hass, 2).format;
    formatSetpoint = dial && unit === '°C' ? numberFormatter(hass, 2, 1).format : format;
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
    schedule?.update(hass, config, name, french);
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

    climate?.update(hass, entity, available, french);
    if (modeControls) {
      const source = hass.states?.[config.mode_entity || config.automation_entity || id];
      const selected = String(config.mode_state ?? source?.state ?? '').trim();
      const known = selected !== '' && !unavailableStates.has(selected);
      modeControls.setAttribute('aria-label', french ? 'Mode du thermostat' : 'Thermostat mode');
      buttons.forEach(({button, label}, index) => {
        const mode = config.mode_buttons[index];
        const name = String(mode.name ?? '').trim();
        const state = String(mode.state ?? '').trim();
        const action = mode.tap_action?.action ?? mode.tap_action;
        text(label, name);
        button.hidden = !name || !state || !action || action === 'none';
        button.disabled = !available || !known;
        button.setAttribute('aria-pressed', String(available && known && state === selected));
      });
      modeArea.hidden = buttons.every(({button}) => button.hidden);
    }
    updateModeBadge(hass, config, french, !!modeArea && !modeArea.hidden);
    const ids = collectEntityIds(config);
    badge?.remove();
    badge = makeAlertBadge(hass, config, ids);
    if (badge) iconBox.append(badge);
    applyAlertTint(card, hass, config, ids);
    paint();
  }

  return {rawConfig, isDial, card, update, dispose() {
    schedule?.close();
    cancelPending();
    climate?.dispose();
  }};
}

export function renderThermostat(root, config, hass, rawConfig = config) {
  let view = views.get(root);
  if (!view || view.rawConfig !== rawConfig || view.isDial !== (config.variant === 'dial') || view.card.parentNode !== root) {
    view?.dispose();
    view = mount(root, config, rawConfig);
    views.set(root, view);
  }
  view.update(hass, config);
}

export function disposeThermostat(root) {
  views.get(root)?.dispose();
  views.delete(root);
}
