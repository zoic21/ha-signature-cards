import test from "node:test";
import {dayStart} from "../src/panel-statistics.js";
import assert from "node:assert/strict";
import {
  hueBrightness,
  hueLightState,
  huePalette,
  hueFlags,
  brightnessAction,
} from "../src/equipment.js";
import {
  localMidnight,
  calendarDays,
  calendarReader,
  normalizeEvents,
  irrigationDuration,
  irrigationDate,
} from "../src/irrigation-calendar.js";

const zone = "Europe/Paris";
const flush = () => new Promise((resolve) => setImmediate(resolve));
const instant = (text) => Date.parse(text);
const event = (date, end, name = "Plantation", description = "Run Once") => ({
  start: { dateTime: date },
  end: { dateTime: end },
  summary: name,
  description,
});

test("Hue light state uses localized percentages, including grouped lights and the 0–1 boundary", () => {
  const id = "light.groups";
  const config = {entity: id};
  const hass = {
    language: "fr",
    states: {},
    formatEntityState: entity => ({on:"Allumé", off:"Éteint", unavailable:"Indisponible", unknown:"Inconnu"})[entity.state],
  };
  assert.equal(hueLightState(hass, config), "—");
  for (const [state, raw, expected] of [
    ["on", 1, "0 %"], ["on", 64, "25 %"], ["on", 127, "50 %"], ["on", 128, "50 %"],
    ["on", 191, "75 %"], ["on", 200, "78 %"], ["on", 255, "100 %"],
    ["on", 0, "Allumé"], ["on", undefined, "Allumé"], ["off", undefined, "Éteint"],
    ["off", 128, "50 %"], ["unknown", 0, "Inconnu"], ["unavailable", 127, "Indisponible"],
  ]) {
    hass.states[id] = {state, attributes: {entity_id: ["light.a", "light.b"], brightness:raw}};
    assert.equal(hueLightState(hass, config), expected, state+" / "+raw);
  }
  hass.states[id] = {state:"on", attributes:{brightness:128}};
  hass.formatEntityAttributeValue = (entity, attribute) => {
    assert.equal(entity, hass.states[id]);
    assert.equal(attribute, "brightness");
    return "localized";
  };
  assert.equal(hueLightState(hass, config), "localized");
  assert.equal(hueLightState(hass, {...config, show_state:true}), "Allumé");
  assert.equal(hueLightState(hass, {...config, state:"Séjour"}), "Séjour");
});

test("Hue brightness preserves zero, accurately converts 8-bit values and issues native commands", () => {
  assert.equal(
    hueBrightness({ state: "off", attributes: { brightness: 145 } }),
    0,
  );
  assert.equal(
    hueBrightness({ state: "on", attributes: { brightness: 127 } }),
    50,
  );
  assert.equal(hueBrightness({ state: "on", attributes: {} }), null);
  assert.equal(
    hueBrightness({ state: "unavailable", attributes: { brightness: 91 } }),
    null,
  );
  assert.deepEqual(brightnessAction("light.demo", 0), {
    action: "perform-action",
    perform_action: "light.turn_off",
    target: { entity_id: "light.demo" },
  });
  assert.deepEqual(brightnessAction("light.demo", 23).data, {
    brightness_pct: 23,
  });
  for (const n of [-1, 130, 0.5])
    assert.equal(brightnessAction("light.demo", n), undefined);
  assert.equal(brightnessAction("switch.demo", 23), undefined);
});

test("scene status preserves explicit availability, server booleans and decorative-only palette", () => {
  assert.deepEqual(
    hueFlags(
      { status: '{"selected":true,"available":true}', available: false },
      { state: "on" },
    ),
    { available: true, selected: true },
  );
  assert.deepEqual(
    hueFlags({ status: "invalid", available: true }, { state: "on" }),
    { available: false, selected: false },
  );
  assert.equal(
    hueFlags({ entity: "scene.demo" }, { state: "unknown" }).available,
    true,
  );
  assert.equal(
    hueFlags({ entity: "light.demo" }, { state: "unknown" }).available,
    false,
  );
  assert.equal(
    huePalette("#111111, #222222,#333333"),
    "linear-gradient(115deg,#111111,#222222,#333333)",
  );
  assert.equal(huePalette("#111111, url(test),#333333"), "none");
});

test("calendar bounds follow civil days, with both DST changes", () => {
  for (const [noon, duration] of [
    ["2026-03-29T12:00:00Z", 23],
    ["2026-10-25T12:00:00Z", 25],
  ]) {
    const now = instant(noon);
    assert.equal(
      (localMidnight(now, 1, zone) - localMidnight(now, 0, zone)) / 3600000,
      duration,
    );
    assert.equal(calendarDays(now, zone).first, localMidnight(now, -7, zone));
    assert.equal(calendarDays(now, zone).last, localMidnight(now, 366, zone));
  }
  assert.equal(irrigationDuration(49), "00:49");
  assert.equal(irrigationDuration(7222), "02:00:22");
  assert.match(
    irrigationDate(
      instant("2025-11-02T18:00Z"),
      instant("2026-11-02T18:00Z"),
      zone,
      "fr",
    ),
    /2025/,
  );
});
function fixture(callback) {
  const calls = [];
  const cfg = {
    calendar: "calendar.demo",
    logging_entity: "switch.logs",
    stations: ["Plantation"],
  };
  const hass = {
    config: { time_zone: zone },
    connection: {},
    states: {
      "calendar.demo": { state: "on", last_updated: "a" },
      "switch.logs": { state: "on", attributes: { logging_enabled: true } },
    },
    callApi: (verb, url) => {
      calls.push({ verb, url });
      return callback();
    },
  };
  return { cfg, hass, calls };
}
test("roles share bounded API calls, preserve zero duration forecasts and filter completed logs by exact station", async () => {
  const now = instant("2026-10-09T14:00:00Z");
  const f = fixture(() => [
    event("2026-10-08T17:00:00Z", "2026-10-08T17:20:00Z", " plantation "),
    event("2026-10-09T07:00:00Z", "2026-10-09T07:10:00Z"),
    event("2026-10-08T16:00:00Z", "2026-10-08T16:00:59.9Z"),
    event("2026-10-08T15:00:00Z", "2026-10-08T15:10:00Z", "Plantation B"),
    event("2026-10-09T17:00:00Z", "2026-10-09T17:00:00Z"),
    event("2026-10-10T07:00:00Z", "2026-10-10T07:10:00Z"),
  ]);
  const reader = calendarReader(f.hass, f.cfg);
  assert.equal(calendarReader(f.hass, { ...f.cfg, role: "history" }), reader);
  reader.read(f.hass, now);
  reader.read(f.hass, now);
  await flush();
  assert.equal(f.calls.length, 1);
  assert.match(f.calls[0].url, /^calendars\/calendar.demo\?start=/);
  const a = reader.view(["PLANTATION"], now, zone, true);
  assert.equal(a.history.length, 1);
  assert.equal(a.history[0].seconds, 1200);
  assert.equal(a.history[0].manual, true);
  assert.equal(a.next.seconds, 0);
  assert.equal(reader.view(f.cfg.stations, now, zone, false).history.length, 0);
  assert.equal(
    reader.view(f.cfg.stations, instant("2026-10-09T18:00Z"), zone, true).next
      .start,
    instant("2026-10-10T07:00:00Z"),
  );
  f.hass.states["switch.opensprinkler_program"] = {
    state: "off",
    last_updated: "b",
  };
  reader.read(f.hass, now + 1000);
  await flush();
  assert.equal(f.calls.length, 1);
  reader.read(f.hass, now + 31_000);
  await flush();
  assert.equal(f.calls.length, 2);
  assert.equal(normalizeEvents([event("bad", "bad")]).length, 0);
});
test("read failure backs off; stale response cannot override a missing calendar or a disposed subscription", async () => {
  const now = instant("2026-10-09T14:00:00Z");
  let done;
  const f = fixture(
    () =>
      new Promise((resolve, reject) => {
        done = { resolve, reject };
      }),
  );
  const r = calendarReader(f.hass, f.cfg),
    cb = () => {};
  r.add(cb);
  r.read(f.hass, now);
  await flush();
  done.reject(Error("offline"));
  await flush();
  assert.equal(r.status, "error");
  r.read(f.hass, now + 31_000);
  await flush();
  assert.equal(f.calls.length, 1);
  r.read(f.hass, now + 61_000);
  await flush();
  assert.equal(f.calls.length, 2);
  delete f.hass.states["calendar.demo"];
  r.read(f.hass, now + 62_000);
  done.resolve([]);
  await flush();
  assert.equal(r.status, "missing");
  r.remove(cb);
  assert.notEqual(r, calendarReader(f.hass, f.cfg));
});

test("Irrigation and Recorder use first valid civil instant for skipped and repeated midnights", () => {
  for (const [zone, timestamp, expected] of [
    ["Africa/Cairo", "2025-04-25T18:00Z", "2025-04-24T22:00Z"],
    ["America/Havana", "2025-11-02T18:00Z", "2025-11-02T04:00Z"],
  ]) {
    assert.equal(dayStart(instant(timestamp), zone), instant(expected));
    assert.equal(localMidnight(instant(timestamp), 0, zone), instant(expected));
    assert.equal(localMidnight(instant(timestamp) + 86400000, -1, zone), instant(expected));
  }
});
