import test from 'node:test';
import assert from 'node:assert/strict';
import { cardKind, stubConfig, validateConfig } from '../src/cards.js';
import { printerDuration, printerSpool } from '../src/printer.js';

test('printer preview selects the print status and accepts optional camera and AMS sources', () => {
  const type = 'custom:signature-printer';
  assert.equal(cardKind({type}), 'printer');
  assert.deepEqual(stubConfig('printer',{},['sensor.other','sensor.h2s_print_status']), {entity:'sensor.h2s_print_status'});
  assert.deepEqual(stubConfig('printer',{},['sensor.temperature']), {});
  for (const camera_entity of ['camera.h2s','image.h2s']) {
    assert.doesNotThrow(() => validateConfig({type,camera_entity,ams_tray_entities:['sensor.h2s_tray_1']}));
  }
  assert.throws(() => validateConfig({type,camera_entity:'switch.camera'}), /camera_entity/);
  assert.throws(() => validateConfig({type,ams_tray_entities:'sensor.h2s_tray_1'}), /list of entities/);
});

test('printer times follow the reported unit, including converted Bambu duration sensors', () => {
  const duration = (state,unit) => printerDuration({state,attributes:{unit_of_measurement:unit}},'fr');
  assert.equal(duration('1.2','h'), '1 h 12 min');
  assert.equal(duration('72','min'), '1 h 12 min');
  assert.equal(duration('0','s'), '0 min');
  assert.equal(duration('119','s'), '2 min');
  assert.equal(duration('unknown','min'), null);
  assert.equal(duration('30','unknown'), null);
});

test('printer AMS distinguishes an empty slot from unavailable and unconfigured spools', () => {
  assert.deepEqual(printerSpool({state:'unavailable',attributes:{empty:true}}), {kind:'unavailable'});
  assert.deepEqual(printerSpool({state:'Empty',attributes:{empty:true}}), {kind:'empty'});
  assert.deepEqual(printerSpool({state:'Bambu PLA Basic',attributes:{type:'PLA',color:'#F38145FF',active:true}}),
    {kind:'spool',material:'PLA',color:'#F38145',active:true});
  assert.deepEqual(printerSpool({state:'?',attributes:{unknown:true,color:'#00000000'}}),
    {kind:'spool',material:'?',color:null,active:false});
});
