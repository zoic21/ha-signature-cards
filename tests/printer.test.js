import test from 'node:test';
import assert from 'node:assert/strict';
import { cardKind, stubConfig, validateConfig } from '../src/cards.js';
import { printerDuration, printerSpool, printerJobTitle } from '../src/printer.js';

test('combined printer shortens repeated slicer titles without changing ordinary file names', () => {
  assert.equal(printerJobTitle('Heart_v2_0-10mm_Heart V2 - single plate'),'Heart V2 · single plate');
  assert.equal(printerJobTitle('Test_A_0-10mm_Cover'),'Test_A_0-10mm_Cover');
  assert.equal(printerJobTitle('Left_cover_2.3mf'),'Left_cover_2.3mf');
  assert.equal(printerJobTitle(undefined),'');
});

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
    {kind:'spool',material:'Bambu PLA Basic',color:'#F38145',active:true,percent:null,weight:null});
  assert.deepEqual(printerSpool({state:'?',attributes:{unknown:true,color:'#00000000'}}),
    {kind:'spool',material:'?',color:null,active:false,percent:null,weight:null});
});


test('printer AMS reports valid quantities and gives a direct weight priority over the estimate', () => {
  const spool = attributes => printerSpool({state:'PLA',attributes:{name:'PLA Matte',color_name:'Sand',...attributes}});
  assert.equal(spool({}).material,'PLA Matte · Sand');
  assert.equal(spool({name:'PLA Matte Sand'}).material,'PLA Matte Sand');
  assert.equal(spool({remain:44,tray_weight:500}).percent,44);
  assert.equal(spool({remain:44,tray_weight:500}).weight,220);
  assert.equal(spool({remain:44,tray_weight:500,remaining_weight_g:208}).weight,208);
  assert.equal(spool({remain:44,remain_enabled:false,tray_weight:500}).percent,null);
  assert.equal(spool({remain:44,remain_enabled:false,tray_weight:500}).weight,null);
  assert.equal(spool({remain:4,remain_enabled:false,remaining_weight_g:30}).weight,30);
  assert.equal(spool({remain:-1,tray_weight:500}).weight,null);
  assert.equal(spool({remain:101,tray_weight:500}).percent,null);
  assert.equal(spool({remain:33,tray_weight:0}).weight,null);
  assert.equal(spool({remain:0,tray_weight:500}).weight,0);
});
