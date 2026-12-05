// Home Assistant Recorder's five-minute changes are reset-aware. Never substitute
// a current meter reading for the change since local midnight.
import { civilDayStart as dayStart } from './civil-day.js';
export { dayStart };
const requests = new WeakMap();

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
  if (!Array.isArray(ids) || !ids.every(id => typeof id === 'string' && id.length <= 200 && /^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(id))) return null;
  return [...new Set(ids)];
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
  const result = value * spec.factor;
  return Number.isFinite(result) ? result : null;
}
