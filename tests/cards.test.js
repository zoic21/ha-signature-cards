import test from 'node:test';
import {setCardVisible} from '../src/card-dom.js';
import assert from 'node:assert/strict';
import {cardKind, stubConfig, validateConfig, gridOptions} from '../src/cards.js';
import {compileTemplates} from '../src/templates.js';
import {collectEntityIds} from '../src/alerts.js';

test('card types determine validation and grid behaviour', () => {
  assert.equal(cardKind({type:'custom:signature-hue'}),'hue');
  assert.equal(cardKind({type:'custom:signature-daily-history'}),'daily_history');
  const range = {entity:'input_number.limit',min:0,max:10};
  assert.doesNotThrow(() => validateConfig({type:'custom:signature-irrigation',role:'weekdays',range}));
  assert.doesNotThrow(() => validateConfig({type:'custom:signature-hue',mode:'animation',range}));
  assert.throws(() => validateConfig({type:'custom:signature-card',layout:'compact'}), /invalid card type/);
  assert.throws(() => validateConfig({type:'custom:signature-square'},'compact'), /invalid card type/);
  assert.throws(() => validateConfig({type:'custom:signature-activities',items:[{entity:'bad input'}]}));
  assert.equal(gridOptions('weather',{presentation:'strip'}).rows,1);
  assert.equal(gridOptions('weather').rows,1);
  assert.equal(gridOptions('flow').rows,'auto');
  assert.deepEqual(gridOptions('irrigation',{role:'zone',tile_layout:'square'}),gridOptions('square'));
  assert.equal(gridOptions('irrigation',{role:'zone'}).rows,1);
});

test('card defaults select compatible entities and work without available entities', () => {
  const states = {
    'sensor.temperature':{attributes:{device_class:'temperature'}},
    'weather.house':{attributes:{}},
    'calendar.garden':{attributes:{}},
    'light.entry':{attributes:{}},
    'sensor.meter':{attributes:{state_class:'total_increasing',device_class:'energy'}},
  };
  const hass = {states};
  assert.deepEqual(stubConfig('weather',hass,['sensor.temperature']),{entity:'weather.house'});
  assert.deepEqual(stubConfig('irrigation',hass),{role:'zone',calendar:'calendar.garden'});
  assert.deepEqual(stubConfig('hue',hass),{entity:'light.entry'});
  assert.deepEqual(stubConfig('room',hass),{temperature_entity:'sensor.temperature'});
  assert.deepEqual(stubConfig('daily_history',hass),{entity:'sensor.meter'});
  assert.deepEqual(stubConfig('energy_balance',hass),{imports:['sensor.meter']});
  assert.deepEqual(stubConfig('weather',{}),{});
  assert.deepEqual(stubConfig('activities',{}),{items:[]});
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
