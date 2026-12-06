import { numericValue } from './appearance.js';
import { calendarFormat, irrigationDay, localMidnight } from './irrigation-calendar.js';

const timestamp = value => typeof value === 'number' ? value * 1000 : Date.parse(value);

function observations(history) {
  if (!Array.isArray(history)) return [];
  return history.map(row => ({
    at: timestamp(row.lu ?? row.last_updated ?? row.lc ?? row.last_changed),
    state: row.s ?? row.state,
  })).filter(point => Number.isFinite(point.at)).sort((a, b) => a.at - b.at);
}

export async function readZoneHistory(hass, config, hours, end = Date.now()) {
  const start = end - hours * 3_600_000;
  const entities = [...new Set([config.entity, config.conductivity_entity, config.running_entity].filter(Boolean))];
  const history = await hass.callWS({
    type: 'history/history_during_period',
    start_time: new Date(start).toISOString(),
    end_time: new Date(end).toISOString(),
    entity_ids: entities,
    minimal_response: true,
    no_attributes: true,
    significant_changes_only: false,
  });
  if (!history || typeof history !== 'object' || Array.isArray(history)) throw Error('Invalid recorder history');
  const running = observations(history[config.running_entity]);
  const starts = running.filter((point, index) =>
    point.at > start && point.at <= end && point.state === 'on' && running[index - 1]?.state !== 'on'
  ).map(point => point.at);
  return {
    start, end, starts, hours,
    humidity: observations(history[config.entity]),
    conductivity: observations(history[config.conductivity_entity]),
  };
}

export function drawZoneGraph(canvas, history, observations, color) {
  const context = canvas.getContext('2d');
  if (!context) return false;
  const { width, height } = canvas;
  context.clearRect(0, 0, width, height);
  const points = observations.filter(({ at }) => at <= history.end)
    .map(({ at, state }) => ({ at: Math.max(at, history.start), value: numericValue(state) }));
  const values = points.filter(({ value }) => value !== null).map(({ value }) => value);
  if (!values.length) return false;
  const min = values.reduce((low, value) => Math.min(low, value), Infinity);
  const max = values.reduce((high, value) => Math.max(high, value), -Infinity);
  const x = at => (at - history.start) * width / (history.end - history.start);
  const y = value => max === min ? height / 2 : 5 + (max - value) * (height - 13) / (max - min);
  const segments = [[]];
  for (const point of points) {
    if (point.value === null) {
      if (segments.at(-1).length) segments.push([]);
    } else segments.at(-1).push(point);
  }
  const last = segments.at(-1);
  if (last.length) last.push({ at: history.end, value: last.at(-1).value });
  for (const segment of segments.filter(group => group.length)) {
    const trace = () => {
      context.moveTo(x(segment[0].at), y(segment[0].value));
      for (const point of segment.slice(1)) context.lineTo(x(point.at), y(point.value));
    };
    context.globalAlpha = .14;
    context.fillStyle = color;
    context.beginPath();
    trace();
    context.lineTo(x(segment.at(-1).at), height);
    context.lineTo(x(segment[0].at), height);
    context.fill();
    context.globalAlpha = 1;
    context.strokeStyle = color;
    context.lineWidth = 3;
    context.beginPath();
    trace();
    context.stroke();
  }
  context.setLineDash([5, 6]);
  context.strokeStyle = '#888';
  context.lineWidth = 1.5;
  for (const at of history.starts) {
    context.beginPath();
    context.moveTo(x(at), 0);
    context.lineTo(x(at), height);
    context.stroke();
  }
  context.setLineDash([]);
  return true;
}

export function summarizeIrrigation(events, now, zone, locale, days) {
  const weekday = calendarFormat(locale, { weekday: 'short', timeZone: zone });
  const bins = Array.from({ length: days }, (_, index) => {
    const at = localMidnight(now, index - days, zone);
    return { at, day: irrigationDay(at, zone), label: weekday.format(at).replace(/\.$/, ''), seconds: 0 };
  });
  const byDay = new Map(bins.map(bin => [bin.day, bin]));
  const history = events.filter(event => {
    const bin = byDay.get(irrigationDay(event.start, zone));
    if (!bin) return false;
    bin.seconds += event.seconds;
    return true;
  });
  return { bins, history, seconds: bins.reduce((total, bin) => total + bin.seconds, 0) };
}
