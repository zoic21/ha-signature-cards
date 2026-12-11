import {node, text} from './card-dom.js';
import {numericValue, resolveAccent} from './appearance.js';
import {runAction} from './common.js';

// Writes go through the same HA action and PIN handling as other controls.
// The entity's reported state is authoritative, including off-step values.
export function mountRange(card, config, host) {
  const {entity, min, max, step = 1, end_value, unit = ''} = config;
  const wrap = node('div','range',card);
  const output = node('output','range-value',wrap);
  const input = node('input','range-input',wrap);
  const error = node('span','range-error',wrap);
  error.hidden = true;
  error.setAttribute('role','alert');
  input.type = 'range';
  input.min = min;
  input.max = end_value == null ? max : max + step;
  input.step = step;
  let hass, pending, editing = false, timer;
  function paint(value) {
    const label = value == null ? '—' : value === end_value ? end_value : [value,unit].filter(v => v !== '').join(' ');
    wrap.style.setProperty('--range-fill',((Number(input.value)-min)/(Number(input.max)-min)*100)+'%');
    text(output,label);
    input.setAttribute('aria-valuetext',label);
  }
  const domain = entity.split('.')[0];
  const matches = (chosen, reported) => domain === 'input_text'
    ? chosen === reported : Number(chosen) === numericValue(reported);
  const chosen = () => end_value != null && Number(input.value) > max ? end_value : input.value;
  function update(next, options = config) {
    config = options;
    wrap.style.setProperty('--range-accent',resolveAccent(config.color,''));
    hass = next;
    const source = hass.states?.[entity];
    const raw = source?.state;
    if (pending !== undefined && matches(pending,raw)) { clearTimeout(timer); pending = undefined; }
    input.disabled = !source || ['unknown','unavailable'].includes(raw) || pending !== undefined;
    input.setAttribute('aria-label',config.label || source?.attributes?.friendly_name || entity);
    if (pending !== undefined || editing) return;
    const valid = raw != null && raw !== '' && Number.isFinite(Number(raw));
    input.value = end_value != null && raw === end_value ? input.max : valid ? Math.min(Number(raw),max) : min;
    paint(end_value != null && raw === end_value || valid ? raw : null);
  }
  input.addEventListener('input',() => { editing = true; error.hidden = true; paint(chosen()); });
  for (const event of ['blur','pointercancel']) input.addEventListener(event,() => { editing = false; update(hass); });
  input.addEventListener('change',() => {
    editing = false;
    const value = chosen();
    if (matches(value,hass.states[entity]?.state)) { update(hass); return; }
    const sent = runAction(hass,host,entity,{action:'perform-action',perform_action:domain+'.set_value',
      target:{entity_id:entity},data:{value:domain === 'input_text' ? value : Number(value)}},input);
    if (sent === false) { update(hass); return; }
    pending = value;
    input.disabled = true;
    timer = setTimeout(() => {
      pending = undefined;
      text(error,(hass.language || '').startsWith('fr') ? 'Valeur non confirmée.' : 'Value not confirmed.');
      error.hidden = false;
      update(hass);
    },8000);
  });
  return {update, dispose() { clearTimeout(timer); }};
}
