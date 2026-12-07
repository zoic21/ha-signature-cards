import { formatState } from './common.js';
import { numericValue } from './appearance.js';

const entityId = /^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;

export function stateParts(hass, id, attribute, precision, fixed = false) {
  const state = hass.states?.[id];
  const raw = attribute ? state?.attributes?.[attribute] : state?.state;
  const number = numericValue(raw);
  const numeric = number !== null;
  const unit = numeric && !attribute ? String(state?.attributes?.unit_of_measurement ?? '') : '';
  if (numeric && Number.isInteger(precision) && precision >= 0 && precision <= 6) {
    const value = new Intl.NumberFormat(hass.locale?.language || hass.language, {maximumFractionDigits:precision,minimumFractionDigits:fixed ? precision : 0}).format(number);
    return { value, unit, text: unit ? `${value} ${unit}` : value, numeric };
  }
  const text = String(formatState(hass, id, attribute) ?? '—');
  // HA localizes the whole state and may insert a locale-dependent nonbreaking space.
  const value = unit && text.endsWith(unit) ? text.slice(0, -unit.length).trimEnd() : text;
  const combined = unit && !text.endsWith(unit) ? `${text} ${unit}` : text;
  return { value, unit, text: combined, numeric };
}

export function subButtonReading(hass,id,options) {
  const reading = stateParts(hass,id,options.attribute,options.precision,options.fixed_precision);
  return options.numeric_only && !reading.numeric ? '—' : reading.text;
}

export function readSecondary(hass, secondary, defaultEntity) {
  if (secondary == null) return { text: '', entity: undefined };
  if (typeof secondary !== 'object') {
    const value = String(secondary);
    return entityId.test(value) ? { text: stateParts(hass, value).text, entity: value } : { text: value };
  }
  const entity = secondary.entity || defaultEntity;
  let text = secondary.text == null ? stateParts(hass, entity, secondary.attribute).text : String(secondary.text);
  if (secondary.name) text = `${secondary.name} · ${text}`;
  return { text: `${secondary.prefix ?? ''}${text}${secondary.suffix ?? ''}`, entity };
}
