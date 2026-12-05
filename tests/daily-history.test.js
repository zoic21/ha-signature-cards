import test from 'node:test';
import assert from 'node:assert/strict';
import {readDailyHistory} from '../src/daily-history.js';

test('daily change spans local calendar days through DST and excludes out-of-period and invalid values',async () => {
  const requests = [];
  const entity = 'sensor.meter';
  const hass = {config:{time_zone:'Europe/Paris'},callWS:async message => {
    requests.push(message);
    return message.statistic_id ? {change:0.003} : {[entity]:[
      {start:'2026-03-29T22:00:00Z',change:99}, {start:'2026-03-28T23:00:00Z',change:3},
      {start:'2026-03-27T23:00:00Z',change:100}, {start:'2026-03-28T23:00:00Z',change:null}
    ]};
  }};
  const rows = await readDailyHistory(hass,{entity,days:2,positive_only:true},Date.parse('2026-03-30T12:00:00Z'));
  assert.equal(requests[0].start_time,'2026-03-28T23:00:00.000Z');
  assert.equal(requests[1].fixed_period.start_time,'2026-03-29T22:00:00.000Z');
  assert.deepEqual(rows.map(row=>row.change),[0.003,3]);
});

test('rejects malformed recorder replies and avoids the completed-day query for a single day',async () => {
  let calls = 0;
  const hass = {callWS:async()=>{ calls++; return []; }};
  await assert.rejects(readDailyHistory(hass,{entity:'sensor.meter',days:1},Date.now()),/Invalid recorder response/);
  assert.equal(calls,1);
});
