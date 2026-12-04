import test from "node:test";
import assert from "node:assert/strict";
import { formatState, runAction } from "../src/common.js";

test("service targets, confirmation and navigation are forwarded intact to Home Assistant", () => {
  const events = [];
  const host = new EventTarget();
  host.addEventListener("hass-action", event => events.push(event));
  const service = { action: "perform-action", perform_action: "light.turn_on", target: { area_id: "office" }, data: {brightness_pct: 10}, confirmation: {text: "OK?"} };
  runAction({}, host, "light.desk", service);
  runAction({}, host, "light.desk", {action: "navigate", navigation_path: "#settings"});
  runAction({}, host, "light.desk", {action: "none"});
  assert.equal(events.length, 2);
  assert.deepEqual(events[0].detail, {config: {entity: "light.desk", tap_action: service}, action: "tap"});
  assert.equal(events[0].composed, true);
  assert.equal(events[0].bubbles, true);
  assert.equal(events[1].detail.config.tap_action.navigation_path, "#settings");
});

test("HA owns localization of a state's value and attribute including missing values", () => {
  const state = {state: "20.5", attributes: {humidity: 0, unit_of_measurement: "°C"}};
  const hass = {states: {"sensor.room": state}, formatEntityState: () => "20,5 °C", formatEntityAttributeValue: (entity, key) => entity.attributes[key] + " %"};
  assert.equal(formatState(hass, "sensor.room"), "20,5 °C");
  assert.equal(formatState(hass, "sensor.room", "humidity"), "0 %");
  assert.equal(formatState(hass, "sensor.room", "other"), "—");
  assert.equal(formatState(hass, "sensor.missing"), "—");
});
