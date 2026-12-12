import { test } from 'node:test';
import assert from 'node:assert/strict';
import { thresholdColor } from '../src/appearance.js';
import { adjustment, controlKind, supportsSingleTarget } from '../src/compact-controls.js';
import { compactIconOptions, fillReading } from '../src/compact.js';
import { readSecondary, stateParts } from '../src/value.js';

const entity = (state, attributes) => ({ state, attributes });
const states = {
  'sensor.measure':entity('0.4',{unit_of_measurement:'kW'}),
  'sensor.total':entity('1.6',{unit_of_measurement:'kW'}),
  'sensor.watts':entity('400',{unit_of_measurement:'W'}),
  'sensor.missing':entity('unavailable',{unit_of_measurement:'kW'}),
  'sensor.zero':entity('0',{unit_of_measurement:'kW'}),
};

test('gauge uses only compatible finite values and never treats missing data as zero',() => {
  const ratio = (id, fill) => fillReading({states},{entity:id,fill})?.width ?? null;
  assert.equal(ratio('sensor.measure',{reference_entity:'sensor.total'}),25);
  assert.equal(ratio('sensor.measure',{reference_entity:'sensor.watts',max:2}),null);
  assert.equal(ratio('sensor.measure',{reference_entity:'sensor.missing',max:2}),null);
  assert.equal(ratio('sensor.zero',{max:10}),0);
  assert.equal(ratio('sensor.zero',{max:0}),null);
  assert.equal(ratio('sensor.measure',{max:.1}),100);
  assert.equal(ratio('sensor.measure',{enabled:false,max:10}),null);
});

test('threshold interpolation follows the reference, including its strict hard boundary',() => {
  const values = [{value:0,color:'#000'}, {value:5,color:'rgb(10, 20, 30)'}, {value:10,color:'#fff'}];
  assert.equal(thresholdColor({values},2.5),'rgb(5, 10, 15)');
  assert.equal(thresholdColor({values,transition:'hard'},5),'rgb(0, 0, 0)');
  assert.equal(thresholdColor({values,transition:'hard'},5.00001),'rgb(10, 20, 30)');
  assert.equal(thresholdColor({values},'unknown'),'var(--secondary-text-color, #888)');
  assert.equal(thresholdColor({values:[],enabled:true},1),null);
});

test('formatting retains HA localization and renders the unit exactly once',() => {
  const hass = {states,formatEntityState:() => '0,4\u00a0kW'};
  assert.deepEqual(stateParts(hass,'sensor.measure'),{text:'0,4\u00a0kW',value:'0,4',unit:'kW',numeric:true});
  assert.equal(readSecondary(hass,'sensor.measure').entity,'sensor.measure');
  assert.equal(readSecondary(hass,{entity:'sensor.measure'}).text,'0,4\u00a0kW');
  assert.equal(readSecondary(hass,'Niveau stable').text,'Niveau stable');
});

test('readings follow the entity precision, including zero, and retain HA unavailable labels',() => {
  const hass = {locale:{language:'fr'},entities:{'sensor.measure':{display_precision:1},'sensor.watts':{display_precision:0}},states:{...states,'sensor.measure':entity('11.647',{unit_of_measurement:'kWh'})}};
  assert.deepEqual(stateParts(hass,'sensor.measure'),{text:'11,6 kWh',value:'11,6',unit:'kWh',numeric:true});
  assert.equal(stateParts(hass,'sensor.watts').text,'400 W');
  assert.equal(stateParts({...hass,formatEntityState:() => 'Indisponible'},'sensor.missing').text,'Indisponible');
});

test('native number parts preserve currency placement and independent attribute units', () => {
  const hass = {states:{'sensor.measure':entity('12.50',{value:12.5})},
    formatEntityStateToParts:() => [{type:'unit',value:'$'},{type:'value',value:'12.50'}],
    formatEntityAttributeValueToParts:() => [{type:'value',value:'12,5'},{type:'literal',value:' '},{type:'unit',value:'%'}]};
  assert.deepEqual(stateParts(hass,'sensor.measure'),{text:'$12.50',value:'12.50',unit:'$',numeric:true});
  assert.deepEqual(stateParts(hass,'sensor.measure','value'),{text:'12,5 %',value:'12,5',unit:'%',numeric:true});
});

test('steppers respect domains, decimal precision, reported bounds and unset target readings',() => {
  assert.equal(controlKind({entity:'sensor.measure',controls:'number'}),'none');
  assert.equal(controlKind({entity:'input_number.target'}),'number');
  assert.equal(controlKind({entity:'switch.pump',controls:false}),'none');
  assert.deepEqual(adjustment(entity('0.3',{step:0.1,min:0,max:0.35})),{value:.3,down:.2,up:.35});
  assert.deepEqual(adjustment(entity('heat',{temperature:19,min_temp:7,max_temp:28,target_temp_step:.5}),true),{value:19,down:18.5,up:19.5});
  assert.equal(adjustment(entity('heat',{temperature:null,min_temp:7,max_temp:28}),true),null);
  assert.equal(adjustment(entity('unavailable',{step:.5,min:0,max:5})),null);
});

test('climate controls follow feature flags and do not send a single target in range mode', () => {
  const attrs = { min_temp:7, max_temp:28, temperature:19 };
  assert.equal(supportsSingleTarget(entity('heat',{...attrs,supported_features:0})),false);
  assert.equal(adjustment(entity('heat',{...attrs,supported_features:2}),true),null);
  assert.equal(adjustment(entity('heat_cool',{...attrs,supported_features:3}),true),null);
  assert.deepEqual(adjustment(entity('heat',{...attrs,supported_features:3}),true),{value:19,down:18.5,up:19.5});
});

test('Compact tints the tile icon surface while keeping the ordinary glyph in the theme foreground', () => {
  const options = {color:'orange'};
  const neutral = 'var(--primary-text-color, #202124)';
  for (const value of ['21.3','0','unknown']) {
    assert.deepEqual(compactIconOptions(options,entity(value,{unit_of_measurement:'°C'}),'none'),
      {color:'orange',icon_color:neutral});
  }
  assert.equal(compactIconOptions({color:'blue'},entity('40',{}),'number').icon_color,neutral);
  assert.equal(compactIconOptions(options,entity('on',{}),'toggle'),options);
  assert.equal(compactIconOptions(options,entity('paused',{}),'media'),options);
  assert.equal(compactIconOptions(options,entity('heat',{hvac_action:'heating'}),'climate').icon_color,'orange');
  assert.equal(compactIconOptions({icon_color:'purple'},entity('25',{}),'number').icon_color,'purple');
  const scale = {values:[{value:0,color:'#00ff00'}]};
  assert.equal(compactIconOptions({color_thresholds:scale},entity('25',{}),'number').color_thresholds,scale);
});

test('prepared thresholds follow edited colors and bounds without reordering the source', () => {
  const scale = {values:[{value:10,color:'#fff'},{value:0,color:'#000'}]};
  assert.equal(thresholdColor(scale,5),'rgb(128, 128, 128)');
  assert.equal(scale.values[0].value,10);
  scale.transition = 'hard';
  assert.equal(thresholdColor(scale,5),'rgb(0, 0, 0)');
  scale.values[0].value = 4;
  scale.values[0].color = '#123';
  assert.equal(thresholdColor(scale,5),'rgb(17, 34, 51)');
  scale.values.pop();
  assert.equal(thresholdColor(scale,0),'rgb(17, 34, 51)');
  scale.values = [{value:0,color:'#abc'}];
  assert.equal(thresholdColor(scale,0),'rgb(170, 187, 204)');
});

test('fill uses the raw percentage for the threshold and label, limiting only the bar', () => {
  const config = {entity:'sensor.used',fill:{show_percentage:true,min_percentage:5,max:200,empty_color:'grey'}};
  const read = state => fillReading({states:{'sensor.used':entity(state,{})}},config);
  for (const [state,width,text] of [
    ['10',5,'5 %'], ['9.9',4.95,''], ['25',12.5,'12 %'], ['27',13.5,'14 %'], ['250',100,'125 %'],
    ['0',0,''], ['-2',0,''], ['unknown',null,''], ['unavailable',null,''],
  ]) {
    assert.deepEqual(read(state),{width,text,emptyColor:Number(state)>0 ? undefined : 'grey'},state);
  }
  delete config.fill.min_percentage;
  assert.equal(read('0').text,'0 %');
  config.secondary = 'Custom label';
  assert.equal(read('25').text,undefined);
  config.fill.enabled = false;
  assert.equal(read('25'),null);
});

test('a reference takes precedence over max, independently of the source color', () => {
  const fill = {show_percentage:true,reference_entity:'sensor.total',max:100,empty_color:'grey'};
  const config = {entity:'sensor.measure',fill};
  for (const ref of [undefined,states['sensor.watts'],entity('0',{unit_of_measurement:'kW'}),
      entity('-5',{unit_of_measurement:'kW'}),entity('unavailable',{unit_of_measurement:'kW'})]) {
    const hass = {states:{...states,'sensor.total':ref}};
    assert.deepEqual(fillReading(hass,config),{width:null,text:'',emptyColor:undefined});
  }
  assert.equal(fillReading({states},config).text,'25 %');
  assert.equal(fillReading({states},{...config,entity:'climate.test'}),null);
  assert.equal(fillReading({states},{...config,fill:{max:1}}).text,undefined);
});
