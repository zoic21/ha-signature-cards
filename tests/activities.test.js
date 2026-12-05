import test from "node:test";
import assert from "node:assert/strict";
import { activityControl, activityCommand, activityDetail } from "../src/activities.js";
import { isServerCondition, matchesVisibility, serverCondition } from "../src/visibility.js";

const media = { entity: "media_player.example" };
function state(value, attributes = {}) { return { state: value, attributes }; }

test("carousel chooses a single control from the player's advertised capabilities", () => {
  const tv = state("on", { device_class: "tv", supported_features: 128 + 256 + 4 });
  const receiver = state("on", { device_class: "receiver", supported_features: 4 + 128 });
  const paused = state("paused", { supported_features: 1 + 16384 });
  assert.equal(activityControl(media, tv), "power");
  assert.equal(activityCommand(media, tv, "power"), "media_player.turn_off");
  assert.equal(activityCommand(media, { ...tv, state: "off" }, "power"), "media_player.turn_on");
  assert.equal(activityControl(media, receiver), "volume");
  assert.equal(activityCommand(media, receiver, "volume"), "media_player.volume_set");
  assert.equal(activityControl(media, paused), "play_pause");
  assert.equal(activityCommand(media, paused, "play_pause"), "media_player.media_play");
  assert.equal(activityCommand(media, { ...paused, state: "playing" }, "play_pause"), "media_player.media_pause");
  assert.equal(activityControl({ ...media, control: "none" }, tv), "none");
  assert.equal(activityCommand(media, { ...tv, state: "unavailable" }, "power"), undefined);
  assert.equal(activityCommand(media, state("playing", { supported_features: 16384 }), "play_pause"), undefined);
  assert.equal(activityControl({ entity: "sensor.printer" }, state("idle")), "none");
});

test("secondary text uses the current media, input or configured secondary field", () => {
  const player = state("playing", { media_title: "Live", media_position: 65, source: "HDMI" });
  const hass = { states: { [media.entity]: player } };
  assert.equal(activityDetail(hass, media, player, "play_pause"), "Live · 1:05");
  assert.equal(activityDetail(hass, media, player, "volume"), "HDMI");
  assert.equal(activityDetail(hass, { ...media, secondary: false }, player, "volume"), "");
  assert.equal(activityDetail(hass, { ...media, secondary: { attribute: "media_title", prefix: "♪ " } }, player, "none"), "♪ Live");
  assert.equal(activityDetail(hass, { ...media, secondary: "Custom" }, player, "none"), "Custom");
  assert.equal(activityDetail(hass, media, state("playing", { media_title: "A", media_position: 3600 }), "play_pause"), "A · 1:00:00");
});

test("visibility supports HA state, numeric thresholds, logical groups and fail-closed pending backend conditions", () => {
  const hass = { user: { id: "one" }, states: {
    "sensor.level": state("5", { progress: 10 }), "sensor.limit": state("4"),
    "person.example": { ...state("home", { user_id: "one" }), entity_id: "person.example" },
  }};
  const yes = [{ condition: "state", entity: "sensor.level", state: ["5", "6"] }];
  const location = { condition: "location", locations: ["home"] };
  assert.equal(matchesVisibility(hass, yes), true);
  assert.equal(matchesVisibility(hass, [{ ...yes[0], state: "6" }]), false);
  assert.equal(matchesVisibility(hass, [{ condition: "state", state_not: "0" }], "sensor.level"), true);
  assert.equal(matchesVisibility(hass, [{ condition: "numeric_state", above: "sensor.limit", below: 6 }], "sensor.level"), true);
  assert.equal(matchesVisibility(hass, [{ condition: "numeric_state", above: 5 }], "sensor.level"), false);
  assert.equal(matchesVisibility(hass, [{ condition: "numeric_state", attribute: "progress", below: 11 }], "sensor.level"), true);
  assert.equal(matchesVisibility(hass, [{ condition: "and", conditions: [...yes, location, { condition: "user", users: ["one"] }] }]), true);
  assert.equal(matchesVisibility(hass, [{ condition: "view_columns", columns: [2] }]), true);
  const remote = { condition: "template", value_template: "{{ false }}" };
  assert.equal(matchesVisibility(hass, [{ condition: "not", conditions: [remote] }]), false);
  assert.equal(matchesVisibility(hass, [{ condition: "not", conditions: [remote] }], undefined, () => false), true);
  assert.equal(matchesVisibility(hass, [{ condition: "or", conditions: [remote, location] }]), true);
  assert.equal(matchesVisibility(hass, [{ condition: "numeric_state", entity: "sensor.missing", below: 2 }]), false);
});

test("carousel adapts dashboard visibility syntax to Core's condition endpoint", () => {
  assert.deepEqual(serverCondition({ condition: "time", after: "09:00:00", weekdays: ["mon"] }), {
    condition: "time", after: "09:00:00", weekday: ["mon"]
  });
  const numeric = { condition: "numeric_state", above: 3, attribute: "level", value_template: "{{ value | float * 2 }}" };
  assert.equal(isServerCondition(numeric), true);
  assert.equal(matchesVisibility({}, [numeric], "sensor.test"), false);
  assert.equal(matchesVisibility({}, [numeric], "sensor.test", () => true), true);
  const payload = serverCondition(numeric, "sensor.test");
  assert.equal(payload.entity_id, "sensor.test");
  assert.match(payload.value_template, /state\.attributes\.get\("level"\)/);
  assert.match(payload.value_template, /set entity_id = state\.entity_id/);
  const multiple = serverCondition({ ...numeric, entity: ["sensor.a", "sensor.b"] });
  assert.equal(multiple.condition, "or");
  assert.deepEqual(multiple.conditions.map(rule => rule.entity_id), ["sensor.a", "sensor.b"]);
});

test('activity combines a sensor reading and a finish time in the installation timezone', () => {
  const item = {entity:'sensor.printer',information:[
    {entity:'sensor.progress'},
    {entity:'sensor.finish',format:'time',prefix:'Fin '},
  ]};
  const hass = {language:'fr',config:{time_zone:'Europe/Paris'},states:{
    'sensor.printer':state('running'),
    'sensor.progress':state('42',{unit_of_measurement:'%'}),
    'sensor.finish':state('2026-12-05T18:35:00Z'),
  }};
  assert.equal(activityDetail(hass,item,hass.states[item.entity],'none'),'42 % · Fin 19:35');
  hass.states['sensor.finish'] = state('unavailable');
  assert.equal(activityDetail(hass,item,hass.states[item.entity],'none'),'42 %');
});
