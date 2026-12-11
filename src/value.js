import {formatMeasurement} from './number-format.js';
import { formatState } from './common.js';
import { numericValue } from './appearance.js';

const entityId = /^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;

// HA publishes the new registry first, then the functions which close over it.
export function sameFormatters(previous, next) {
  return previous.formatEntityStateToParts === next.formatEntityStateToParts
    && previous.formatEntityState === next.formatEntityState
    && previous.formatEntityAttributeValueToParts === next.formatEntityAttributeValueToParts
    && previous.formatEntityAttributeValue === next.formatEntityAttributeValue;
}

export function stateParts(hass, id, attribute) {
  const state = hass.states?.[id];
  const raw = attribute ? state?.attributes?.[attribute] : state?.state;
  const number = numericValue(raw);
  const numeric = number !== null;
  if (numeric) {
    const parts = attribute ? hass.formatEntityAttributeValueToParts?.(state,attribute) : hass.formatEntityStateToParts?.(state);
    if (parts) {
      const text = parts.map(part => part.value).join('');
      const unit = parts.find(part => part.type === 'unit')?.value ?? '';
      const value = unit ? parts.filter(part => part.type !== 'unit').map(part => part.value).join('').trim() : text;
      return {text, value, unit, numeric};
    }
  }
  const unit = numeric && !attribute ? String(state?.attributes?.unit_of_measurement ?? '') : '';
  if (numeric && !(attribute ? hass.formatEntityAttributeValue : hass.formatEntityState)) {
    const value = formatMeasurement(hass, raw, attribute ? undefined : id);
    return { value, unit, text: unit ? `${value} ${unit}` : value, numeric };
  }
  const text = String(formatState(hass, id, attribute) ?? '—');
  // HA localizes the whole state and may insert a locale-dependent nonbreaking space.
  const value = unit && text.endsWith(unit) ? text.slice(0, -unit.length).trimEnd() : text;
  const combined = unit && !text.endsWith(unit) ? `${text} ${unit}` : text;
  return { value, unit, text: combined, numeric };
}

export function subButtonReading(hass,id,options) {
  const reading = stateParts(hass,id,options.attribute);
  return options.numeric_only && !reading.numeric ? '—' : reading.text;
}

export function readSecondary(hass, secondary, defaultEntity) {
  if (secondary == null) return { text: '', entity: undefined };
  if (typeof secondary !== 'object') {
    const value = String(secondary);
    return entityId.test(value) ? { text: stateParts(hass, value).text, entity: value } : { text: value };
  }
  const entity = secondary.entity || defaultEntity;
  const text = secondary.text == null ? stateParts(hass,entity).text : String(secondary.text);
  return {text,entity};
}
