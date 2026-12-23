import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cardKind,stubConfig,validateConfig} from '../src/cards.js';
import {leadTime,loadWeeks,origin,originBadge} from '../src/heating-data.js';

const type = 'custom:signature-heating';
const item = {entity:'climate.test',order_entity:'input_text.order',profiles_entity:'input_text.profiles',
  schedule_entity:'schedule.test',automation_entity:'automation.test'};

test('heating picker accepts an independent thermostat and validates helper domains',() => {
  assert.equal(cardKind({type}),'heating');
  const stub = stubConfig('heating',{},['sensor.other','climate.any']);
  assert.deepEqual(stub,{items:[{entity:'climate.any'}]});
  for (const items of [[],stub.items,[item]]) assert.doesNotThrow(() => validateConfig({type,items}));
  for (const entry of [{},{entity:'sensor.invalid'},{...item,order_entity:item.profiles_entity},
    {...item,schedule_entity:'calendar.bad'},{...item,automation_entity:'script.bad'}]) {
    assert.throws(() => validateConfig({type,items:[entry]}));
  }
});

test('origins honor legacy and pending orders, resume, real manual divergence and a disabled scenario',() => {
  const states = {
    [item.entity]:{state:'heat',attributes:{temperature:20.5}},
    [item.automation_entity]:{state:'on'},
    'switch.any':{attributes:{friendly_name:'Monitor'}},
  };
  function read(data) {
    states[item.order_entity] = {state:typeof data === 'string' ? data : JSON.stringify(data)};
    return origin(item,states);
  }
  const base = {order:'heat;20.5',manual:false,pending:false};
  for (const data of ['unknown','unavailable','{',base]) assert.equal(read(data).source,undefined);
  const forced = {...base,source:'override',profile:'home',entity:'switch.any'};
  assert.deepEqual(read(forced),{source:'override',profile:'home',name:'Monitor',pending:false});
  assert.equal(read({...forced,manual:true}).source,'manual');
  assert.equal(read({...forced,resume:true}).source,'pending');
  states[item.entity].attributes.temperature = 18;
  assert.equal(read(forced).source,'manual');
  assert.deepEqual(read({...forced,pending:true}),{source:'override',profile:'home',name:'Monitor',pending:true});
  states[item.entity].state = 'off';
  assert.equal(read({order:'off',source:'window'}).source,'window');
  states[item.automation_entity].state = 'off';
  assert.equal(read({order:'off',source:'window'}).source,'manual');
  states[item.entity].state = 'unavailable';
  assert.equal(read(forced).source,undefined);
});

test('planning and thermostat keep the last order separate from writable profiles',() => {
  for (const kind of ['schedule','thermostat']) {
    const config = {type:'custom:signature-'+kind,entity:kind==='schedule' ? item.schedule_entity : item.entity,
      order_entity:item.order_entity,profiles_entity:item.profiles_entity,automation_entity:item.automation_entity};
    assert.doesNotThrow(() => validateConfig(config));
    for (const order_entity of [item.profiles_entity,'sensor.text','input_text.']) {
      assert.throws(() => validateConfig({...config,order_entity}));
    }
  }
});

test('the subtitle explains the actual order even for identical temperatures',() => {
  const states = {
    [item.entity]:{state:'heat',attributes:{temperature:19}},
    [item.automation_entity]:{state:'on'},
    'switch.desk':{attributes:{friendly_name:'Bureau'}},
  };
  function badge(data,lang=0) {
    states[item.order_entity] = {state:JSON.stringify({order:'heat;19',...data})};
    return originBadge(item,states,lang);
  }
  const caption = (data,lang) => badge(data,lang)?.caption ?? '';
  assert.deepEqual(badge({source:'schedule',profile:'night'}),{caption:'Planning · Nuit',tone:'night'});
  for (const profile of ['home','idle','night','away','humidite','fixed']) {
    assert.equal(badge({source:'schedule',profile}).tone,profile);
    assert.equal(badge({source:'anticipation',profile}).tone,profile);
  }
  assert.equal(badge({source:'override',entity:'switch.desk',profile:'home'}).tone,'home');
  assert.equal(badge({source:'schedule',profile:'home',manual:true}).tone,'manual');
  assert.deepEqual(badge({source:'schedule',profile:'home',pending:true}),
    {caption:'Planning · Confort',tone:'home',pending:true});
  assert.equal(badge({source:'vacation'}).tone,'vacances');
  assert.equal(badge({source:'humidity'}).tone,'humidite');
  const named = {source:'rule',rule:' Séchage du linge ',profile:'fixed'};
  assert.deepEqual(badge(named),{caption:'Séchage du linge',tone:'fixed'});
  assert.deepEqual(badge({...named,profile:'home'}),{caption:'Séchage du linge',tone:'home'});
  assert.deepEqual(badge({...named,pending:true}),{caption:'Séchage du linge',tone:'fixed',pending:true});
  assert.equal(caption({...named,manual:true}),'Réglage manuel');
  assert.equal(caption({...named,resume:true}),'En attente');
  assert.equal(caption({...named,order:'heat;18'}),'Réglage manuel');
  assert.equal(caption({...named,rule:42}),'Règle');
  assert.equal(caption({...named,rule:' '},1),'Rule');
  assert.equal(caption({source:'night',profile:'night'}),'Mode Nuit');
  assert.equal(caption({source:'schedule',profile:'fixed'}),'Planning · Fixe');
  assert.equal(caption({source:'schedule',profile:'home'},1),'Schedule · Comfort');
  assert.equal(caption({source:'override',entity:'switch.desk',profile:'home'}),'Forçage · Bureau');
  assert.equal(caption({source:'override',profile:'home'}),'Forçage · Confort');
  assert.equal(caption({source:'anticipation',profile:'idle'}),'Retour anticipé · Éco');
  assert.equal(caption({source:'vacation'}),'Vacances');
  assert.equal(caption({source:'humidity'}),'Humidité');
  assert.equal(caption({source:'away'}),'Mode Absent');
  assert.equal(caption({source:'schedule',pending:true}),'En attente');
  assert.equal(caption({manual:true}),'Réglage manuel');
  assert.equal(caption({}),'');
  assert.equal(caption({source:'unrecognized'}),'');
  states[item.entity].state = 'off';
  assert.equal(caption({source:'window',order:'off'}),'Fenêtre ouverte');
});

test('confirmation keeps the requested origin while the device reports its old target',() => {
  const states = {
    [item.entity]:{state:'heat',attributes:{temperature:17}},
    [item.automation_entity]:{state:'on'},
  };
  const read = (data,lang=0) => {
    states[item.order_entity] = {state:JSON.stringify({order:'heat;19',pending:true,...data})};
    return originBadge(item,states,lang);
  };
  for (const [source,profile,caption] of [
    ['schedule','idle','Planning · Éco'],['schedule','night','Planning · Nuit'],
    ['anticipation','home','Retour anticipé · Confort'],['away','away','Mode Absent'],
    ['night','night','Mode Nuit'],['vacation','vacances','Vacances'],['rule','fixed','Règle'],
  ]) {
    assert.deepEqual(read({source,profile}),{caption,tone:profile,pending:true});
  }
  assert.deepEqual(read({order:'off',source:'window',profile:'off'}),{caption:'Fenêtre ouverte',tone:'window',pending:true});
  assert.deepEqual(read({profile:'home'},1),{caption:'Comfort',tone:'home',pending:true});
  for (const data of [{},{source:'schedule',profile:'unknown'},{source:'unknown'},{profile:'constructor'}])
    assert.deepEqual(read(data),{caption:'En attente',tone:undefined,pending:true});
  const requested = {source:'schedule',profile:'home'};
  assert.deepEqual(read({...requested,resume:true}),{caption:'En attente',tone:undefined});
  assert.deepEqual(read({...requested,manual:true}),{caption:'Réglage manuel',tone:'manual'});
  assert.deepEqual(read({...requested,pending:false}),{caption:'Réglage manuel',tone:'manual'});
  states[item.automation_entity].state = 'off';
  assert.deepEqual(read(requested),{caption:'Réglage manuel',tone:'manual'});
});

test('lead time needs an enabled vacation profile and follows half-hour limits',() => {
  assert.equal(leadTime({avance_h:4}),undefined);
  assert.equal(leadTime({vacances:17.2}),undefined);
  for (const advance of [25,-1,1.1,null]) assert.equal(leadTime({vacances:17,avance_h:advance}),0);
  assert.equal(leadTime({vacances:17.5,avance_h:1.5}),1.5);
});

test('schedule reads are grouped and missing or overlapping schedules stay isolated',async () => {
  const ids = ['schedule.good','schedule.bad','schedule.missing'];
  const block = {from:'12:00',to:'14:00',data:{target:19}};
  const response = {[ids[0]]:{monday:[block]},[ids[1]]:{monday:[block,block]}};
  let calls = 0;
  const weeks = await loadWeeks({callWS:async msg => {
    calls++;
    assert.deepEqual(msg.target.entity_id,ids);
    assert.equal(msg.service,'get_schedule');
    return {response};
  }},ids);
  assert.equal(calls,1);
  assert.equal(weeks.size,1);
  assert.equal(weeks.get(ids[0])[0][1].block.data.target,19);
  const fallback = await loadWeeks({callWS:async msg => {
    if (msg.target.entity_id !== ids[0]) throw Error();
    return {response};
  }},ids);
  assert.deepEqual(fallback,weeks);
});
