// Look for the first instant of the requested calendar date. A time zone may
// skip midnight or repeat it when its clocks change. Recorder and calendars
// need the start of the civil day in both cases.
const zones = new Map();
const hour = 3600000;
const day = 24 * hour;

export function civilDayStart(timestamp, zone, shift = 0) {
  let cache = zones.get(zone);
  if (!cache) {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone:zone, year:'numeric', month:'2-digit', day:'2-digit'
    });
    cache = {formatter, dates:new Map()};
    if (zones.size >= 32) zones.clear();
    zones.set(zone, cache);
  }
  const dateAt = instant => {
    const parts = cache.formatter.formatToParts(instant);
    const get = type => Number(parts.find(part => part.type === type).value);
    return Date.UTC(get('year'), get('month') - 1, get('day'));
  };
  const date = dateAt(timestamp) + shift * day;
  if (cache.dates.has(date)) return cache.dates.get(date);
  // All civil offsets fit this window. Searching whole seconds also supports
  // historical transitions whose offset was not divisible by one minute.
  let low = (date - 36 * hour) / 1000, high = (date + 36 * hour) / 1000;
  while (low + 1 < high) {
    const mid = Math.floor((low + high) / 2);
    if (dateAt(mid * 1000) < date) low = mid;
    else high = mid;
  }
  if (cache.dates.size >= 64) cache.dates.clear();
  cache.dates.set(date, high * 1000);
  return high * 1000;
}
