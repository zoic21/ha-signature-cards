import test from 'node:test';
import assert from 'node:assert/strict';
import {cardKind} from '../src/cards.js';
globalThis.HTMLElement ??= class {};
globalThis.customElements ??= {get:()=>undefined,define(){}};
const { dataSections, projectDataSection, patchDataSection } = await import('../src/data-editor.js');

function change(config,id,values) {
  const section = dataSections(cardKind(config)).find(s=>s.id===id);
  return patchDataSection(config,section,{...projectDataSection(config,section),...values});
}

test('changing one flow slot preserves other slots, templates, inherited settings and nested actions',()=>{
  const base={type:'custom:signature-flow',slots:{2:{name:'Réseau',primary:"{{ states('sensor.power') }}",animation:{speed:123},tap_action:{action:'navigate',navigation_path:'#flow'}},
    6:{primary:'sensor.six'}},pin:{users:['custom']}};
  const renamed=change(base,'slot2',{name:'Raccordement'});
  assert.equal(renamed.slots[2].primary,base.slots[2].primary); assert.equal(renamed.slots[2].animation,base.slots[2].animation);
  assert.equal(renamed.slots[6],base.slots[6]); assert.equal(renamed.pin,base.pin); assert.equal(base.slots[2].name,'Réseau');
  const moved=change(renamed,'slot2',{primary_entity:'sensor.renamed',invert_flow:true});
  assert.equal(moved.slots[2].primary,'sensor.renamed'); assert.equal(moved.slots[2].invert_flow,true);
  assert.equal(moved.slots[2].tap_action,base.slots[2].tap_action);
  const target=dataSections('flow').find(s=>s.id==='slot2'), original=projectDataSection(moved,target);
  delete original.primary_entity;
  assert.equal(patchDataSection(moved,target,original).slots[2].primary,undefined);
  assert.equal(change(base,'slot1',{}),base);
  assert.deepEqual(change(base,'slot1',{enabled:true}).slots[1],{enabled:true});
});

test('energy groups retain external statistics, raw segment options and siblings',()=>{
  const base={type:'custom:signature-energy-balance',imports:['external:utility'],segments:[{name:'Réseau',color:'#123456',extra:'keep'},{name:'PV'}]};
  const edits=change(base,'main',{solar:['sensor.pv','sensor.aux']});
  assert.deepEqual(edits.imports,['external:utility']);assert.deepEqual(edits.solar,['sensor.pv','sensor.aux']);
  const segment=change(edits,'segment0',{name:'Raccordement'});
  assert.deepEqual(segment.segments,[{name:'Raccordement',color:'#123456',extra:'keep'},{name:'PV'}]);
});

test('weather keeps local short form until needed, and preserves unknown data when updating advanced sources',()=>{
  const base={type:'custom:signature-weather',presentation:'summary',local:{humidity:'sensor.air',temperature:{entity:'sensor.t',unit:'°C',future:'ok'}}};
  assert.equal(change(base,'localhumidity',{}), base);
  assert.equal(change(base,'localhumidity',{entity:'sensor.other'}).local.humidity,'sensor.other');
  assert.deepEqual(change(base,'localhumidity',{attribute:'humidity'}).local.humidity,{entity:'sensor.air',attribute:'humidity'});
  assert.deepEqual(change(base,'localtemperature',{precision:0}).local.temperature,{entity:'sensor.t',unit:'°C',future:'ok',precision:0});
  assert.deepEqual(change(base,'metrics',{metric_mode:'list'}).current_metrics,[]);
  const list=change({...base,current_metrics:['future','wind_speed']},'metrics',{current_metrics:['humidity']});
  assert.deepEqual(list.current_metrics,['humidity','future']);
  assert.equal(change(list,'metrics',{metric_mode:'auto'}).current_metrics,undefined);
  const now=change(base,'main',{show_current:'no'});assert.equal(now.show_current,false);
  assert.equal(change(now,'main',{show_current:'auto'}).show_current,undefined);
});

test('wind editor keeps hours numeric and retains hidden dependent options and entity targets',()=>{
  const base={type:'custom:signature-wind-rose',entity:'sensor.dir',hours:24,calm_threshold:2,alert_manager:{ignore_pending:true}};
  const next=change(base,'main',{hours:'168',color:'#112233'});
  assert.equal(next.hours,168);assert.equal(next.calm_threshold,2);assert.equal(next.alert_manager,base.alert_manager);
  assert.equal(change(next,'main',{}),next);
});
