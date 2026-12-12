import test from 'node:test';
import assert from 'node:assert/strict';
import {stubConfig,validateConfig,gridOptions} from '../src/cards.js';
import {changeSlot,clock,currentAndNext,dayLength,days,fetchSchedule,intervals,localTime,readWeek,saveSchedule,seconds} from '../src/schedule-data.js';

const entity = 'schedule.office_plan';
const block = (from,to,target) => ({from,to,data:{target,extra:false}});
const plan = {
  id:'old_name',name:'Office',icon:'mdi:calendar',
  ...Object.fromEntries(days.map(day=>[day,[]])),
  monday:[block('00:00:00','06:00:00','night'),block('06:00:00','12:00:00','home'),block('12:00:00','24:00:00','idle')],
  sunday:[block('23:30','24:00','night')],
};
const asRows = week => days.map(day=>intervals(week[day]));

test('schedule fields use their own entity domains and opt-in thermostat button',()=>{
  const type = 'custom:signature-schedule';
  assert.deepEqual(stubConfig('schedule',{},['climate.office',entity]),{entity});
  assert.equal(gridOptions('schedule').rows,'auto');
  assert.doesNotThrow(()=>validateConfig({type,entity,climate_entity:'climate.office'}));
  assert.throws(()=>validateConfig({type,entity:'climate.office'}));
  assert.throws(()=>validateConfig({type,entity,climate_entity:'sensor.office'}));
  assert.throws(()=>validateConfig({type:'custom:signature-thermostat',schedule_entity:'calendar.office'}));
});

test('local civil time follows HA including DST, midnight and the Sunday boundary',()=>{
  const paris = date=>localTime('Europe/Paris',new Date(date));
  assert.deepEqual(paris('2026-03-29T01:15Z'),{day:6,time:seconds('03:15')});
  assert.deepEqual(paris('2026-12-06T23:00Z'),{day:0,time:0});
  assert.equal(seconds('23:59:59.999999'),dayLength);
  assert.equal(clock(dayLength),'24:00');
  const week = asRows(plan);
  const wrapped = currentAndNext(week,{day:6,time:seconds('23:45')});
  assert.equal(wrapped.day,0);
  assert.equal(wrapped.next.start,seconds('06:00'));
  const noon = currentAndNext(week,{day:0,time:seconds('12:00')});
  assert.equal(noon.active.block.data.target,'idle');
  assert.equal(noon.next.block,undefined);
  assert.equal(noon.day,1);
  assert.equal(currentAndNext(asRows(readWeek({monday:[]})),{day:2,time:300}).next,undefined);
});

test('gaps, empty days and contiguous time slots keep their semantics and extra attributes',()=>{
  const slots = plan.monday;
  const snapshot = structuredClone(slots);
  const changed = changeSlot(slots,1,seconds('05:30'),seconds('11:00'),19.5);
  assert.equal(changed[0].to,'05:30');
  assert.equal(changed[2].from,'11:00');
  assert.deepEqual(changed[1].data,{target:19.5,extra:false});
  assert.deepEqual(slots,snapshot);
  assert.deepEqual(changeSlot(slots,1,seconds('06:00'),seconds('12:00'),'home'),slots);
  assert.throws(()=>changeSlot(slots,1,seconds('05:30'),seconds('10:30'),'idle',false));
  assert.throws(()=>changeSlot(slots,1,seconds('11:00'),seconds('10:30'),'idle'));
  assert.throws(()=>changeSlot(slots,1,0,seconds('10:30'),'home'));
  assert.throws(()=>changeSlot(slots,1,NaN,seconds('10:30'),'home'));
  assert.throws(()=>intervals([{from:'22:00',to:'25:00'}]));
  const sparse = changeSlot([],undefined,seconds('06:22'),seconds('10:05'),'home');
  assert.equal(intervals(sparse).length,3);
  assert.equal(sparse.length,1);
});

function mock(admin=true) {
  const calls = [];
  return {
    calls,user:{is_admin:admin},states:{[entity]:{attributes:{editable:true}}},
    async callWS(message) {
      calls.push(message);
      switch (message.type) {
        case 'config/entity_registry/get':return {entity_id:entity,platform:'schedule',unique_id:'old_name'};
        case 'schedule/list':return [{...plan,id:'office_plan',name:'Wrong schedule'},structuredClone(plan)];
        case 'schedule/update': {
          const {type,schedule_id,...item} = message;
          return {...item,id:schedule_id};
        }
        case 'call_service':return {response:{[entity]:{wednesday:[block('01:00','02:00',21)]}}};
        default:throw Error('Unexpected request');
      }
    },
  };
}

test('renamed schedules use the registry id and send the full week, name, icon and arbitrary data',async()=>{
  const hass = mock();
  const {source,week} = await fetchSchedule(hass,entity);
  const draft = {...week,wednesday:week.monday};
  const saved = await saveSchedule(hass,entity,source,draft,()=>true);
  assert.deepEqual(saved.week,draft);
  assert.deepEqual(hass.calls.at(-1),{type:'schedule/update',schedule_id:'old_name',name:'Office',icon:plan.icon,...draft});
});

test('concurrent changes and stale requests never write',async()=>{
  const hass = mock();
  const {source,week} = await fetchSchedule(hass,entity);
  assert.equal(await saveSchedule(hass,entity,source,week,()=>false),undefined);
  assert.deepEqual(await saveSchedule(hass,entity,{...source,name:'Stale'},week,()=>true),{conflict:true});
  assert.ok(!hass.calls.some(c=>c.type==='schedule/update'));
});

test('YAML, non-admin and unmatched registry entries fall back to the read action only',async()=>{
  for (const kind of ['yaml','user','unknown']) {
    const hass = mock(kind!=='user');
    if (kind==='yaml') hass.states[entity].attributes.editable = false;
    if (kind==='unknown') {
      const read = hass.callWS;
      hass.callWS = msg=>msg.type==='config/entity_registry/get' ? {} : read(msg);
    }
    const result = await fetchSchedule(hass,entity);
    assert.equal(result.source,undefined);
    assert.equal(result.week.wednesday[0].data.target,21);
    await assert.rejects(saveSchedule(hass,entity,result.source,result.week,()=>true));
    assert.deepEqual(hass.calls.at(-1),{type:'call_service',service:'get_schedule',domain:'schedule',target:{entity_id:entity},return_response:true});
  }
});
