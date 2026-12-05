import test from 'node:test';
import assert from 'node:assert/strict';
import { flowMeasurement, flowMotion, flowTemplateEntity } from '../src/flow.js';
import { balanceSources, calculateEnergyBalance } from '../src/energy-balance.js';

const hass = {
  locale:{ language:'fr', number_format:'decimal_comma' },
  states:{
    'sensor.pv':{state:'-2.4', attributes:{unit_of_measurement:'kW'}},
    'sensor.water':{state:'0.013', attributes:{unit_of_measurement:'m³/min'}},
    'sensor.bad':{state:'unavailable', attributes:{unit_of_measurement:'kW'}},
  },
  entities:{'sensor.pv':{display_precision:1}},
};
const direct = {primary:'sensor.pv', secondary:'sensor.water', secondary_unit:'L/min', secondary_scale:1000, secondary_precision:1};
const primary = flowMeasurement(hass, direct, direct, 'primary');
const options = {imports:['sensor.grid'], solar:['sensor.pv'], discharges:['sensor.out'],
  charges:['sensor.in'], exports:['sensor.export']};
const sources = balanceSources(options);
const totals = (grid, pv, discharge, charge, exported) => new Map([
  ['sensor.grid', grid], ['sensor.pv', pv], ['sensor.out', discharge], ['sensor.in', charge], ['sensor.export', exported],
]);

test('flow uses independent HA-formatted primary/secondary measurements and honest missing states', () => {
  assert.deepEqual([primary.entity, primary.value, primary.unit], ['sensor.pv','-2,4','kW']);
  const secondary = flowMeasurement(hass, direct, direct, 'secondary');
  assert.deepEqual([secondary.value, secondary.unit], ['13,0','L/min']);
  for (const id of ['sensor.bad', 'sensor.missing']) {
    const cfg = {primary:id, secondary:id};
    assert.equal(flowMeasurement(hass,cfg,cfg,'primary').value, '—');
    assert.equal(flowMeasurement(hass,cfg,cfg,'secondary').value, 'Indisponible');
  }
});

test('Jinja metadata and native actions follow first source; templates never animate implicitly', () => {
  const expr = "{% set id='sensor.water' %}{{ states(id) }}";
  assert.equal(flowTemplateEntity(expr), 'sensor.water');
  assert.equal(flowTemplateEntity('{{ states.sensor.water.state }}'), 'sensor.water');
  assert.equal(flowTemplateEntity('{{ states(entity) }}', 'sensor.pv'), 'sensor.pv');
  assert.equal(flowTemplateEntity('Fixed text'), undefined);
  const primary = flowMeasurement(hass, {primary:'13 L/min'}, {primary:expr}, 'primary');
  assert.equal(primary.value, '13 L/min');
  assert.equal(flowMotion(hass, {}, {}, primary).direction, 0);
  assert.equal(flowMotion(hass, {flow_entity:'sensor.pv'}, {}, primary).direction, -1);
  const secondary = flowMeasurement(hass, {secondary:{text:'13',entity:'sensor.water'}}, {secondary:expr}, 'secondary');
  assert.equal(secondary.value, '13');
});

test('negative flows, per-slot inversion, scaling, units and deadband match Bubble', () => {
  assert.deepEqual(flowMotion(hass, {}, {}, primary), {direction:-1,speed:24,demand:2});
  assert.equal(flowMotion(hass, {invert_flow:true}, {}, primary).direction, 1);
  assert.equal(flowMotion(hass, {animate:false}, {}, primary).direction, 0);
  assert.equal(flowMotion(hass, {}, {deadband:2.4}, primary).direction, 0);
  assert.equal(flowMotion(hass, {flow_entity:'sensor.bad'}, {}, primary).direction, 0);
  assert.deepEqual(flowMotion(hass, {flow_scale:1000, flow_unit:'W', animation:{reference:2400}}, {animation:{speed:30,max_arrows:4}}, primary),
    {direction:-1,speed:30,demand:4});
});

test('daily net contributions account for export/storage, grid charging and bounded shares', () => {
  assert.deepEqual(calculateEnergyBalance(sources,totals(5,10,3,2,1)), {total:15,values:[5,7,3],selfSufficiency:100*10/15});
  assert.deepEqual(calculateEnergyBalance(sources,totals(6,1,1,4,0)), {total:4,values:[4,0,0],selfSufficiency:0});
  assert.deepEqual(calculateEnergyBalance(sources,totals(1,1,5,0,2)), {total:5,values:[1,0,4],selfSufficiency:80});
  assert.equal(calculateEnergyBalance(sources,totals(1,1,0,0,2)),null);
  assert.equal(calculateEnergyBalance(sources,totals(1,1,-1,0,0)),null);
  assert.equal(calculateEnergyBalance(sources,new Map()),null);
});

test('daily sources allow external statistics and reject invalid configurations before querying', () => {
  assert.equal(balanceSources({imports:['provider:energy']}).ids[0],'provider:energy');
  for (const invalid of [{},{imports:'sensor.grid'},{imports:['bad']},{imports:['sensor.grid'],solar:['sensor.grid']},
    {imports:Array.from({length:17},(_,i) => 'sensor.grid_'+i)}]) assert.equal(balanceSources(invalid),null);
});
