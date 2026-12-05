import { numericValue } from './appearance.js';

const locales = {comma_decimal:'en-US', decimal_comma:'de', space_comma:'fr', quote_decimal:'de-CH', none:'en-US'};
const formatters = new Map();
export const bounded = (value, min, max) => Math.min(max, Math.max(min, value));

export function flowFormat(hass, value, precision) {
  const decimals = Math.floor(bounded(numericValue(precision) ?? 0, 0, 6));
  const preference = hass.locale?.number_format;
  const locale = preference === 'system' ? undefined : locales[preference] ?? hass.locale?.language ?? hass.language;
  const key = JSON.stringify([locale, preference, decimals]);
  if (!formatters.has(key)) {
    if (formatters.size >= 48) formatters.clear();
    formatters.set(key, new Intl.NumberFormat(locale, {useGrouping:preference !== 'none',
      minimumFractionDigits:decimals, maximumFractionDigits:decimals}));
  }
  return formatters.get(key).format(Object.is(value, -0) ? 0 : value);
}
