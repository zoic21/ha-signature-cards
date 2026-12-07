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

test("scene selection follows the selection entity and associated light", () => {
  const config = {entity:'scene.demo',name:'Soirée',selection_entity:'select.scene',selection_light:'light.room'};
  const hass = {states:{'select.scene':{state:'Soirée'},'light.room':{state:'on'}}};
  assert.deepEqual(hueFlags(config,{state:'unknown'},hass),{available:true,selected:true});
  hass.states['light.room'].state = 'off';
  assert.deepEqual(hueFlags(config,{state:'unknown'},hass),{available:true,selected:false});
  assert.equal(hueFlags(config,{state:'unavailable'},hass).available,false);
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

test("Recorder use first valid civil instant for skipped and repeated midnights", () => {
  for (const [zone, timestamp, expected] of [
    ["Africa/Cairo", "2025-04-25T18:00Z", "2025-04-24T22:00Z"],
    ["America/Havana", "2025-11-02T18:00Z", "2025-11-02T04:00Z"],
  ]) {
    assert.equal(dayStart(Date.parse(timestamp), zone), Date.parse(expected));
  }
});
