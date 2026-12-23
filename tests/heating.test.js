import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cardKind,stubConfig,validateConfig} from '../src/cards.js';
import {leadTime,loadWeeks,origin} from '../src/heating-data.js';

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
  assert.deepEqual(read(forced),{source:'override',profile:'home',name:'Monitor'});
  assert.equal(read({...forced,manual:true}).source,'manual');
  assert.equal(read({...forced,resume:true}).source,'pending');
  states[item.entity].attributes.temperature = 18;
  assert.equal(read(forced).source,'manual');
  assert.equal(read({...forced,pending:true}).source,'pending');
  states[item.entity].state = 'off';
  assert.equal(read({order:'off',source:'window'}).source,'window');
  states[item.automation_entity].state = 'off';
  assert.equal(read({order:'off',source:'window'}).source,'manual');
  states[item.entity].state = 'unavailable';
  assert.equal(read(forced).source,undefined);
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
