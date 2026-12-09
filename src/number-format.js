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
