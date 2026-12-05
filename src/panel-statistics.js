// Home Assistant Recorder's five-minute changes are reset-aware. Never substitute
// a current meter reading for the change since local midnight.
const requests = new WeakMap();
const formatters = new Map();

export function dayStart(timestamp, timeZone) {
  let formatter = formatters.get(timeZone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-CA', {timeZone, year:'numeric', month:'2-digit',
      day:'2-digit', hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23'});
    if (formatters.size >= 32) formatters.clear();
    formatters.set(timeZone, formatter);
  }
  const parts = stamp => Object.fromEntries(formatter.formatToParts(stamp)
    .filter(part => part.type !== 'literal').map(part => [part.type, Number(part.value)]));
  const today = parts(timestamp);
  const localMidnight = Date.UTC(today.year, today.month - 1, today.day);
  let start = localMidnight;
  for (let i = 0; i < 3; i++) {
    const p = parts(start);
    const offset = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - start;
    const candidate = localMidnight - offset;
    if (candidate === start) break;
    start = candidate;
  }
  return start;
}

export function getDailyChanges(hass, ids, timeZone, now = Date.now()) {
  const sources = [...new Set(ids)].sort();
  if (!sources.length || sources.length > 16 || typeof hass?.callWS !== 'function') return Promise.resolve(null);
  let start;
  try { start = dayStart(now, timeZone); } catch { return Promise.resolve(null); }
  const connection = hass.connection || hass;
  let cache = requests.get(connection);
  if (!cache) requests.set(connection, cache = new Map());
  const key = JSON.stringify([hass.user?.id, timeZone, start, sources]);
  const previous = cache.get(key);
  if (previous && (previous.pending || now - previous.at < 60000)) return previous.promise;
  if (cache.size >= 128) cache.delete(cache.keys().next().value);
  const entry = {at: now, pending: true};
  const query = {type:'recorder/statistics_during_period', start_time:new Date(start).toISOString(),
    end_time:new Date(now).toISOString(), statistic_ids:sources, period:'5minute', types:['change']};
  entry.promise = Promise.resolve().then(() => hass.callWS(query)).then(result => {
    const totals = new Map();
    for (const id of sources) {
      let sum = null;
      for (const row of Array.isArray(result?.[id]) ? result[id] : []) {
        const at = new Date(row.start).getTime();
        if (at >= start && at < now && Number.isFinite(row.change)) sum = (sum ?? 0) + row.change;
      }
      totals.set(id, sum);
    }
    return totals;
  }).catch(() => null).finally(() => { entry.pending = false; });
  cache.set(key, entry);
  return entry.promise;
}

function sourceIds(ids) {
  if (!Array.isArray(ids) || !ids.every(id => typeof id === 'string' && id.trim())) return null;
  return [...new Set(ids.map(id => id.trim()))];
}

export function statisticSpec(options) {
  if (!options) return null;
  const total = sourceIds(options.statistic_ids);
  const subtract = sourceIds(options.subtract_statistic_ids ?? []);
  const part = sourceIds(options.part_statistic_ids ?? []);
  const operation = options.operation ?? 'sum';
  const factor = options.factor ?? 1;
  if (!total?.length || !subtract || !part || !Number.isFinite(factor) || factor <= 0 ||
      subtract.some(id => total.includes(id)) || !['sum', 'remaining_percentage'].includes(operation)) return null;
  if (operation === 'remaining_percentage' ? !part.length || part.some(id => !total.includes(id)) : part.length) return null;
  const ids = [...new Set([...total, ...subtract, ...part])];
  if (ids.length > 16) return null;
  return {total, subtract, part, operation, ids, factor:options.negate === true ? -factor : factor};
}

export function statisticResult(spec, changes) {
  if (!spec || !changes || spec.ids.some(id => !Number.isFinite(changes.get(id)))) return null;
  const sum = ids => ids.reduce((n, id) => n + changes.get(id), 0);
  let value = sum(spec.total) - sum(spec.subtract);
  if (spec.operation === 'remaining_percentage') {
    if (value <= 0) return null;
    value = Math.max(0, Math.min(100, 100 * (1 - sum(spec.part) / value)));
  }
  return value * spec.factor;
}
