// Adapted from Signature Irrigation 1.1.0. Midnight is a civil time in the
// installation's timezone, so adjacent calendar days may be 23 or 25 hours.
const formats = new Map();
export function calendarFormat(locale, options) {
  const key = JSON.stringify([locale, options]);
  if (!formats.has(key)) {
    if (formats.size >= 32) formats.clear();
    formats.set(key, new Intl.DateTimeFormat(locale, options));
  }
  return formats.get(key);
}
function parts(date, tz) {
  const fmt = calendarFormat("en-CA", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  return Object.fromEntries(
    fmt
      .formatToParts(date)
      .filter((p) => p.type !== "literal")
      .map((p) => [p.type, Number(p.value)]),
  );
}
export function localMidnight(date, shift, tz) {
  const p = parts(date, tz);
  const target = Date.UTC(p.year, p.month - 1, p.day + shift);
  let result = target;
  for (let i = 0; i < 3; i++) {
    const q = parts(result, tz);
    result =
      target -
      (Date.UTC(q.year, q.month - 1, q.day, q.hour, q.minute, q.second) -
        result);
  }
  return result;
}
const dayText = (date, tz) =>
  calendarFormat("en-CA", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
const days = new Map();
export function calendarDays(now, tz) {
  const today = dayText(now, tz);
  const key = tz + ";" + today;
  if (!days.has(key)) {
    if (days.size >= 8) days.clear();
    days.set(key, {
      today,
      tomorrow: dayText(localMidnight(now, 1, tz), tz),
      cutoff: localMidnight(now, 0, tz),
      first: localMidnight(now, -7, tz),
      last: localMidnight(now, 366, tz),
    });
  }
  return days.get(key);
}
export const flag = (v) =>
  ["true", "yes", "on", "1"].includes(String(v).trim().toLowerCase());
export function normalizeEvents(data) {
  if (!Array.isArray(data)) throw Error("Invalid calendar response");
  const stamp = (v) => Date.parse(typeof v === "string" ? v : v?.dateTime);
  return data
    .map((event) => {
      const start = stamp(event.start),
        end = stamp(event.end);
      return {
        start,
        end,
        station: String(event.summary ?? "")
          .trim()
          .toLowerCase(),
        seconds: Math.round((end - start) / 1000),
        manual: ["manual run", "run once"].includes(
          String(event.description ?? "")
            .trim()
            .toLowerCase(),
        ),
      };
    })
    .filter((event) => Number.isFinite(event.start) && event.end >= event.start)
    .sort((a, b) => a.start - b.start);
}

const pools = new WeakMap();
// Each calendar and logging source owns one request and one minute timer. The
// last subscriber leaving also invalidates an in-flight response.
export function calendarReader(hass, config) {
  const connection = hass.connection ?? hass;
  const calendar = config.calendar || config.entity;
  const loggingEntity = config.logging_entity;
  const attribute = config.logging_attribute || "logging_enabled";
  const key = JSON.stringify([calendar, loggingEntity, attribute]);
  let pool = pools.get(connection);
  if (!pool) pools.set(connection, (pool = new Map()));
  if (pool.has(key)) return pool.get(key);
  const subscribers = new Set(),
    views = new Map();
  let interval,
    generation = 0,
    pending = false,
    readAt = null,
    lastContext,
    signature,
    events = [];
  const reader = {
    status: "loading",
    add(fn) {
      subscribers.add(fn);
      interval ??= setInterval(notify, 60_000);
    },
    remove(fn) {
      subscribers.delete(fn);
      if (subscribers.size) return;
      clearInterval(interval);
      interval = undefined;
      generation++;
      if (pool.get(key) === reader) pool.delete(key);
    },
    read(snapshot, now = Date.now()) {
      const current = snapshot.states?.[calendar];
      if (!current || ["unavailable", "unknown"].includes(current.state)) {
        generation++;
        pending = false;
        readAt = null;
        signature = undefined;
        events = [];
        views.clear();
        reader.status = current ? "unavailable" : "missing";
        return;
      }
      const tz = snapshot.config?.time_zone || "UTC";
      const range = calendarDays(now, tz);
      const logging = flag(
        snapshot.states?.[loggingEntity]?.attributes?.[attribute],
      );
      const context = JSON.stringify([tz, range.today, logging]);
      const elapsed = now - readAt;
      if (
        lastContext === context &&
        (pending ||
          (readAt !== null &&
            elapsed < (reader.status === "error" ? 60_000 : 30_000)))
      )
        return;
      const key = JSON.stringify([
        context,
        Object.keys(snapshot.states)
          .filter((id) => id === calendar || id.includes("opensprinkler"))
          .sort()
          .map((id) => [id, snapshot.states[id]?.last_updated]),
      ]);
      if (reader.status === "ready" && signature === key && elapsed < 900_000)
        return;
      signature = key;
      lastContext = context;
      pending = true;
      readAt = now;
      reader.status = "loading";
      const token = ++generation;
      const query = new URLSearchParams({
        start: new Date(range.first).toISOString(),
        end: new Date(range.last).toISOString(),
      });
      Promise.resolve()
        .then(() =>
          snapshot.callApi(
            "get",
            "calendars/" + encodeURIComponent(calendar) + "?" + query,
          ),
        )
        .then((data) => {
          if (token !== generation) return;
          events = normalizeEvents(data);
          reader.status = "ready";
        })
        .catch(() => {
          if (token !== generation) return;
          events = [];
          reader.status = "error";
        })
        .finally(() => {
          if (token !== generation) return;
          pending = false;
          views.clear();
          notify();
        });
    },
    view(stations, now, tz, logging) {
      const aliases = [
        ...new Set(
          (Array.isArray(stations) ? stations : [])
            .map((s) => String(s).trim().toLowerCase())
            .filter(Boolean),
        ),
      ].sort();
      const range = calendarDays(now, tz);
      const key = JSON.stringify([aliases, range.cutoff, logging]);
      if (!views.has(key)) {
        const stationEvents = events.filter((event) =>
          aliases.includes(event.station),
        );
        const history = logging
          ? stationEvents
              .filter(
                (event) =>
                  event.start >= range.first &&
                  event.end <= range.cutoff &&
                  event.end - event.start >= 60_000,
              )
              .reverse()
          : [];
        if (views.size >= 32) views.clear();
        views.set(key, { stationEvents, history });
      }
      const view = views.get(key);
      return {
        history: view.history,
        next: view.stationEvents.find((event) => event.start >= now),
        today: range.today,
        tomorrow: range.tomorrow,
      };
    },
  };
  function notify() {
    for (const refresh of [...subscribers]) refresh();
  }
  pool.set(key, reader);
  return reader;
}
export function irrigationDuration(seconds) {
  const hours = Math.floor(seconds / 3600);
  const clock = [Math.floor(seconds / 60) % 60, seconds % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
  return hours ? String(hours).padStart(2, "0") + ":" + clock : clock;
}
export function irrigationDate(ts, now, tz, locale) {
  const year =
    parts(ts, tz).year === parts(now, tz).year ? {} : { year: "numeric" };
  return calendarFormat(locale, {
    timeZone: tz,
    day: "numeric",
    month: "short",
    ...year,
  }).format(ts);
}
export { dayText as irrigationDay };
