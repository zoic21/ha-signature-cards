import {node, text} from './card-dom.js';
import {numericValue, resolveAccent} from './appearance.js';
import {runAction} from './common.js';
import {mountGraduatedRuler} from './graduated-ruler.js';

// Keep the native step for commands, even when the scale is too dense to draw every stop.
function rangeRuler(wrap, {min, max, step = 1, end_value}) {
  const limit = end_value == null ? max : max + step;
  const steps = (limit - min) / step;
  const intervals = Number.isInteger(steps) && steps > 0 && steps <= 40 ? steps : 20;
  const spacing = (limit - min) / intervals;
  const every = Math.max(1, Math.round(intervals / 4));
  // Align the main marks on round values even if the first stop is not zero.
  const offset = Math.round(min / spacing);
  return mountGraduatedRuler(wrap, {intervals, labels(index) {
    if (index === 0) return min;
    if (index === intervals) return end_value ?? max;
    if ((index + offset) % every) return null;
    return Number((min + index * spacing).toPrecision(12));
  }});
}

// Writes go through the same HA action and PIN handling as other controls.
// The entity's reported state is authoritative, including off-step values.
export function mountRange(card, config, host) {
  const {entity, min, max, step = 1, end_value, unit = ''} = config;
  const wrap = node('div','range',card);
  const output = node('output','range-value',wrap);
  const ruler = config.graduated === true ? rangeRuler(wrap,config) : null;
  wrap.classList.toggle('graduated',!!ruler);
  const input = ruler?.input ?? node('input','range-input',wrap);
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
    text(output,label);
    if (ruler) ruler.paint(input.valueAsNumber,label,true);
    else {
      wrap.style.setProperty('--range-fill',((Number(input.value)-min)/(Number(input.max)-min)*100)+'%');
      input.setAttribute('aria-valuetext',label);
    }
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
