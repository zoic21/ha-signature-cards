const locales = {comma_decimal:'en-US', decimal_comma:'de', space_comma:'fr', quote_decimal:'de-CH', none:'en-US'};
const formatters = new Map();

export function numberFormatter(hass, maximumFractionDigits, minimumFractionDigits = 0) {
  const preference = hass.locale?.number_format;
  const locale = preference === 'system' ? undefined : locales[preference] ?? hass.locale?.language ?? hass.language;
  const useGrouping = preference !== 'none';
  const key = [locale, useGrouping, minimumFractionDigits, maximumFractionDigits].join('|');
  let formatter = formatters.get(key);
  if (!formatter) {
    // Intl applies the sign after rounding, including values that round to zero.
    formatter = new Intl.NumberFormat(locale, {minimumFractionDigits, maximumFractionDigits, useGrouping, signDisplay:'negative'});
    if (formatters.size >= 48) formatters.clear();
    formatters.set(key, formatter);
  }
  return formatter;
}

// Home Assistant's registry contains the user's display precision. Prefer it to
// the integration hint, including when the user explicitly chose zero digits.
export function entityPrecision(hass, id) {
  const attrs = hass.states?.[id]?.attributes;
  const value = hass.entities?.[id]?.display_precision ?? attrs?.display_precision ?? attrs?.suggested_display_precision;
  return Number.isInteger(value) && value >= 0 && value <= 20 ? value : undefined;
}

export function formatMeasurement(hass, value, id, fallbackDigits) {
  const precision = entityPrecision(hass, id);
  if (precision != null) return numberFormatter(hass, precision, precision).format(value);
  // Preserve the supplied decimal places for sensor strings and forecast values.
  const digits = Math.min(20, String(value).split(/[eE]/)[0].split('.')[1]?.length ?? 0);
  return numberFormatter(hass, fallbackDigits ?? 20, fallbackDigits == null ? digits : 0).format(value);
}
