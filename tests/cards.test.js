import test from 'node:test';
import {setCardVisible} from '../src/card-dom.js';
import assert from 'node:assert/strict';
import {cardKind, normalizeCardConfig, stubConfig, validateConfig, gridOptions} from '../src/cards.js';
import {roomPlan} from '../src/tiles.js';
import {compileTemplates} from '../src/templates.js';
import {collectEntityIds} from '../src/alerts.js';

test('card types determine validation and grid behaviour', () => {
  assert.equal(cardKind({type:'custom:signature-hue'}),'hue');
  const range = {entity:'input_number.limit',min:0,max:10};
  assert.doesNotThrow(() => validateConfig({type:'custom:signature-hue',mode:'animation',range}));
  assert.throws(() => validateConfig({type:'custom:signature-card',layout:'compact'}), /invalid card type/);
  assert.throws(() => validateConfig({type:'custom:signature-square'},'compact'), /invalid card type/);
  assert.throws(() => validateConfig({type:'custom:signature-activities',items:[{entity:'bad input'}]}));
  assert.equal(gridOptions('weather',{presentation:'strip'}).rows,1);
  assert.equal(gridOptions('weather').rows,1);
  assert.equal(gridOptions('flow').rows,'auto');
});

test('card defaults select compatible entities and work without available entities', () => {
  const states = {
    'sensor.temperature':{attributes:{device_class:'temperature'}},
    'sensor.humidity':{attributes:{device_class:'humidity'}},
    'weather.house':{attributes:{}},
    'light.entry':{attributes:{}},
    'sensor.meter':{attributes:{state_class:'total_increasing',device_class:'energy'}},
  };
  const hass = {states};
  assert.deepEqual(stubConfig('weather',hass,['sensor.temperature']),{entity:'weather.house'});
  assert.deepEqual(stubConfig('hue',hass),{entity:'light.entry'});
  assert.deepEqual(roomPlan(stubConfig('room',hass),hass).metrics.map(row => row.entity), ['sensor.temperature','sensor.humidity']);
  assert.deepEqual(roomPlan(stubConfig('room',{}),{}).metrics, []);
  assert.deepEqual(stubConfig('weather',{}),{});
  assert.deepEqual(stubConfig('activities',{}),{items:[]});
});

test('older room defaults keep explicit measurements and the PIN order of existing buttons', () => {
  const button = {entity:'switch.lamp',tap_action:{action:'toggle'}};
  const temp = {entity:'sensor.other',css_class:'custom room-temperature'};
  const config = {type:'custom:signature-room',temperature_entity:'sensor.old',humidity_entity:'sensor.humidity',sub_buttons:[button,temp]};
  const normalized = normalizeCardConfig(config,'room');
  assert.deepEqual(normalized.sub_buttons,[button,temp,{entity:'sensor.humidity',css_class:'room-humidity'}]);
  assert.deepEqual(roomPlan(normalized,{}).metrics.map(row => row.entity),['sensor.other','sensor.humidity']);
  assert.deepEqual(config.sub_buttons,[button,temp]);
  assert.equal(normalizeCardConfig(normalized,'room'),normalized);
});

test('thermostat picker and grid options use a climate entity and half the section', () => {
  const type = 'custom:signature-thermostat';
  assert.equal(cardKind({type}), 'thermostat');
  assert.deepEqual(stubConfig('thermostat', {}, ['sensor.outdoor','climate.lounge']), {entity:'climate.lounge'});
  assert.deepEqual(gridOptions('thermostat'), {columns:6, rows:'auto', min_columns:4, min_rows:1});
  assert.doesNotThrow(() => validateConfig({type, entity:'climate.lounge', automation_entity:'input_boolean.automatic'}));
  assert.throws(() => validateConfig({type,entity:'climate.lounge',mode_buttons_position:'middle'}),/mode buttons position/);
  assert.throws(() => validateConfig({type, entity:'sensor.outdoor'}), /climate entity/);
  assert.throws(() => validateConfig({type, automation_entity:'bad input'}), /automation entity/);
});

test('cover picker and grid options select a cover entity', () => {
  const type = 'custom:signature-cover';
  assert.equal(cardKind({type}), 'cover');
  assert.deepEqual(stubConfig('cover', {}, ['climate.lounge','cover.lounge']), {entity:'cover.lounge'});
  assert.equal(gridOptions('cover').columns, 6);
  assert.doesNotThrow(() => validateConfig({type, entity:'cover.lounge', automation_entity:'input_boolean.automatic'}));
  assert.throws(() => validateConfig({type, entity:'climate.lounge'}), /cover entity/);
});

test('humidifier uses its own entity, with an optional independent light', () => {
  const type = 'custom:signature-humidifier';
  assert.equal(cardKind({type}), 'humidifier');
  const config = stubConfig('humidifier', {}, ['light.couloir', 'humidifier.couloir']);
  assert.deepEqual(config, {entity:'humidifier.couloir'});
  assert.doesNotThrow(() => validateConfig({type, ...config}));
  assert.doesNotThrow(() => validateConfig({type, ...config, light_entity:'light.couloir'}));
  assert.throws(() => validateConfig({type, entity:'sensor.humidity'}), /humidifier entity/);
  assert.throws(() => validateConfig({type, ...config, light_entity:'switch.couloir'}), /light entity/);
});

test('behavior templates have their own lifecycle and never add presentation alerts', () => {
  const expr="{{ states('sensor.other') }}";
  const config={type:'custom:signature-flow',slots:{1:{primary:'sensor.primary',name:expr}},reactions:{rules:[{template:"{{ states('sensor.only_rule') }}"}]},pin:{code:expr}};
  const fields=compileTemplates(config);
  assert.deepEqual(fields.map(f=>[f.path.join('.'),f.entity]),[['slots.1.name','sensor.primary']]);
  assert.ok(!collectEntityIds(config).includes('sensor.only_rule'));
});

test('self-hiding cards release only their own visibility and notify Lovelace once per change', () => {
  const host = new EventTarget();
  host.hidden = true;
  const view = {root:{host}};
  const events = [];
  host.addEventListener('card-visibility-changed', event => events.push(event.detail.value));
  setCardVisible(view, false);
  setCardVisible(view, true);
  assert.equal(host.hidden, true);
  assert.deepEqual(events, []);
  host.hidden = false;
  setCardVisible(view, false);
  setCardVisible(view, false);
  assert.equal(host.hidden, true);
  setCardVisible(view, true);
  setCardVisible(view, true);
  assert.equal(host.hidden, false);
  assert.deepEqual(events, [false,true]);
});
