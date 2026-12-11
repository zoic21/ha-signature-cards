import test from 'node:test';
import assert from 'node:assert/strict';
import { stateParts } from '../src/value.js';
import { flowMeasurement, flowMotion, flowTemplateEntity } from '../src/flow.js';

const hass = {
  locale:{ language:'fr', number_format:'decimal_comma' },
  states:{
    'sensor.pv':{state:'-2.4', attributes:{unit_of_measurement:'kW'}},
    'sensor.water':{state:'0.013', attributes:{unit_of_measurement:'m³/min'}},
    'sensor.bad':{state:'unavailable', attributes:{unit_of_measurement:'kW'}},
  },
  entities:{'sensor.pv':{display_precision:1},'sensor.water':{display_precision:3}},
};
const direct = {primary:'sensor.pv', secondary:'sensor.water'};
const primary = flowMeasurement(hass, direct, direct, 'primary');
test('flow uses independent HA-formatted primary/secondary measurements and honest missing states', () => {
  assert.deepEqual([primary.entity, primary.value, primary.unit], ['sensor.pv','-2,4','kW']);
  const secondary = flowMeasurement(hass, direct, direct, 'secondary');
  assert.deepEqual([secondary.value, secondary.unit], ['0,013','m³/min']);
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
  assert.equal(flowMotion({}, {}, primary).direction, 0);
  const secondary = flowMeasurement(hass, {secondary:{text:'13',entity:'sensor.water'}}, {secondary:expr}, 'secondary');
  assert.equal(secondary.value, '13');
});

test('motion respects signed readings, per-slot inversion, scaling and deadband', () => {
  assert.deepEqual(flowMotion({}, {}, primary), {direction:-1,speed:43,demand:2});
  assert.equal(flowMotion({invert_flow:true}, {}, primary).direction, 1);
  assert.equal(flowMotion({animate:false}, {}, primary).direction, 0);
  assert.equal(flowMotion({deadband:2.4}, {}, primary).direction, 0);
  assert.equal(flowMotion({}, {}, {...primary,state:hass.states['sensor.bad']}).direction, 0);
  assert.deepEqual(flowMotion({primary_scale:1000, primary_unit:'W', animation:{reference:2400}}, {animation:{speed:30,max_arrows:4}}, primary),
    {direction:-1,speed:78,demand:4});
});

test('water and gas pace use the configured reference in the flow unit', () => {
  const pace = (value,reference) => flowMotion({animation:{reference}}, {}, {
    direct:true,state:{state:String(value),attributes:{unit_of_measurement:'L/min'}},
  });
  assert.equal(pace(0,20).direction,0);
  assert.equal(pace(10,20).direction,1);
  assert.equal(pace(-8,40).direction,-1);
  assert.ok(pace(10,20).speed > pace(10,40).speed);
  assert.equal(pace(40,40).speed,pace(60,40).speed);
});

test('Compact and Flow follow HA number preferences and agree at the negative rounding boundary', () => {
  const id = 'sensor.power';
  const config = {primary:id};
  for (const [number_format,raw,expected] of [
    ['comma_decimal','1234.5','1,234.5'], ['space_comma','1234.5','1 234,5'],
    ['none','1234.5','1234.5'], ['decimal_comma','-0.049','0,0'], ['decimal_comma','-0.05','-0,1'],
  ]) {
    const hass = {locale:{language:'fr',number_format},entities:{[id]:{display_precision:1}},states:{[id]:{state:raw,attributes:{}}}};
    assert.equal(stateParts(hass,id).value,expected);
    assert.equal(flowMeasurement(hass,config,config,'primary').value,expected);
  }
});
