import { node, text } from './card-dom.js';
import { createIcon, runAction } from './common.js';

const hvacModes = [
  ['off', 'Off', 'Off', 'mdi:power'],
  ['cool', 'Froid', 'Cool', 'mdi:snowflake'],
  ['heat', 'Chaud', 'Heat', 'mdi:fire'],
];
const fanNames = new Map([
  ['auto', ['Auto', 'Auto']],
  ['quiet', ['Silencieuse', 'Quiet']],
  ['low', ['Faible', 'Low']],
  ['medium', ['Moyenne', 'Medium']],
  ['middle', ['Moyenne', 'Medium']],
  ['high', ['Forte', 'High']],
]);
const fanOrder = new Map([...fanNames.keys()].map((mode, index) => [mode, index]));
const rank = mode => fanOrder.get(mode.toLowerCase()) ?? fanOrder.size;

function fanOptions(options) {
  if (!Array.isArray(options)) return [];
  return [...new Set(options.filter(mode => typeof mode === 'string' && mode.trim()))]
    .sort((a, b) => rank(a) - rank(b));
}

export function mountThermostatClimate(card, host, id) {
  const footer = node('div', 'climate-footer', card);
  const hvac = node('div', 'hvac-modes', footer);
  hvac.setAttribute('role', 'group');
  const modes = hvacModes.map(([mode, fr, en, icon]) => {
    const button = node('button', 'hvac-mode-button', hvac);
    button.dataset.mode = mode;
    button.append(createIcon(icon));
    const label = node('span', null, button);
    button.addEventListener('click', () => send('hvac_mode', mode, button));
    return { mode, fr, en, button, label };
  });

  const fan = node('div', 'fan-footer', footer);
  fan.setAttribute('role', 'group');
  const caption = node('span', 'fan-label', fan);
  caption.append(createIcon('mdi:fan'));
  const label = node('span', null, caption);
  const stepper = node('div', 'fan-stepper', fan);
  const down = node('button', 'fan-step', stepper);
  down.append(createIcon('mdi:minus'));
  const output = node('output', 'fan-level', stepper);
  const value = node('span', 'fan-value', output);
  const bars = node('span', 'fan-bars', output);
  bars.setAttribute('aria-hidden', 'true');
  const marks = Array.from({length:3}, () => node('span', null, bars));
  const up = node('button', 'fan-step', stepper);
  up.append(createIcon('mdi:plus'));

  let hass, entity, available, french, speeds, pending, timer;
  const current = key => key === 'hvac_mode' ? entity?.state : entity?.attributes?.fan_mode;

  function clearPending() {
    clearTimeout(timer);
    pending = undefined;
  }

  function send(key, selected, button) {
    const previous = current(key);
    if (button.disabled || !selected || selected === previous || pending) return;
    pending = { key, previous };
    timer = setTimeout(() => { clearPending(); paint(); }, 5000);
    const sent = runAction(hass, host, id, {
      action:'perform-action', perform_action:`climate.set_${key}`,
      target:{entity_id:id}, data:{[key]:selected},
    }, button);
    if (sent === false) clearPending();
    paint();
  }

  function paint() {
    const hvacMode = current('hvac_mode');
    const supported = entity?.attributes?.hvac_modes;
    hvac.setAttribute('aria-label', french ? 'Mode de la climatisation' : 'HVAC mode');
    for (const {mode, fr, en, button, label} of modes) {
      button.hidden = !Array.isArray(supported) || !supported.includes(mode);
      button.disabled = !available || !!pending || button.hidden;
      button.setAttribute('aria-pressed', String(hvacMode === mode));
      text(label, french ? fr : en);
    }
    hvac.hidden = modes.every(({button}) => button.hidden);

    const fanLabel = french ? 'Ventilation' : 'Fan speed';
    const fanMode = current('fan_mode');
    const index = speeds.indexOf(fanMode);
    const localized = fanNames.get(String(fanMode).toLowerCase());
    const manualSpeeds = speeds.filter(mode => mode.toLowerCase() !== 'auto');
    const level = Math.round((manualSpeeds.indexOf(fanMode) + 1) / Math.max(1, manualSpeeds.length) * marks.length);
    const fanDisabled = !available || hvacMode === 'off' || !!pending;
    fan.hidden = !speeds.length;
    fan.setAttribute('aria-label', fanLabel);
    fan.toggleAttribute('data-disabled', !available || hvacMode === 'off');
    text(label, fanLabel);
    text(value, available ? localized?.[french ? 0 : 1] ?? fanMode ?? '—' : '—');
    marks.forEach((mark, position) => mark.toggleAttribute('data-filled', available && position < level));
    down.setAttribute('aria-label', french ? 'Réduire la ventilation' : 'Decrease fan speed');
    up.setAttribute('aria-label', french ? 'Augmenter la ventilation' : 'Increase fan speed');
    down.disabled = fanDisabled || index <= 0;
    up.disabled = fanDisabled || index >= speeds.length - 1;
    footer.hidden = hvac.hidden && fan.hidden;
  }

  down.addEventListener('click', () => send('fan_mode', speeds[speeds.indexOf(current('fan_mode')) - 1], down));
  up.addEventListener('click', () => send('fan_mode', speeds[speeds.indexOf(current('fan_mode')) + 1], up));

  return {
    update(nextHass, nextEntity, nextAvailable, nextFrench) {
      hass = nextHass;
      entity = nextEntity;
      available = nextAvailable;
      french = nextFrench;
      speeds = fanOptions(entity?.attributes?.fan_modes);
      if (pending && (!available || current(pending.key) !== pending.previous)) clearPending();
      paint();
    },
    dispose:clearPending,
  };
}
