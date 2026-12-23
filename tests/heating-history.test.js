import {test} from 'node:test';
import assert from 'node:assert/strict';
import {chartSamples,heatingChart,heatingWindow,historyPoint,historyPoints} from '../src/heating-history-data.js';

const attrs = {current_temperature:19.2,temperature:20,current_humidity:58,hvac_action:'heating'};
const action = (time,hvac_action) => historyPoint(time,'heat',{...attrs,hvac_action});

test('heating history uses attribute update times even when the thermostat stays in heat mode',()=>{
  const points = historyPoints([
    {s:'heat',lc:10,lu:20.125,a:{...attrs,hvac_action:'idle'}},
    {state:'heat',last_updated:'1970-01-01T00:00:15Z',attributes:{...attrs,hvac_action:'preheating'}},
    null,{}, {s:'heat',lc:10,a:attrs},
  ]);
  assert.deepEqual(points.map(p=>[p.time,p.heat]),[[10000,1],[15000,1],[20125,0]]);
  assert.deepEqual(points[0],{time:10000,measured:19.2,target:20,humidity:58,heat:1});
  assert.equal(action(0,undefined).heat,2);
  assert.equal(historyPoint(0,'off',attrs).heat,0);
  assert.equal(historyPoint(0,'off',attrs).target,null);
  assert.equal(historyPoint(0,'heat',{current_humidity:102}).humidity,null);
  assert.equal(historyPoint(0,'heat',{current_humidity:0}).humidity,0);
  assert.deepEqual(historyPoint(0,'unavailable',attrs),historyPoint(0));
});

test('heating totals clip the carry-in, merge equal spans and exclude gaps from the denominator',()=>{
  const rows = [action(0,'preheating'),action(15,'heating'),action(17,'idle'),action(17,'heating'),
    historyPoint(20,'unavailable',attrs),action(60,'idle'),action(93,'heating')];
  const result = heatingWindow(rows,10,90);
  assert.deepEqual(result.spans,[
    {start:10,end:20,heat:1},{start:20,end:60,heat:2},{start:60,end:90,heat:0},
  ]);
  assert.deepEqual([result.heated,result.known,result.percent],[10,40,25]);
  assert.equal(result.points.at(-1).time,90);
  assert.equal(rows[0].time,0);
  assert.equal(heatingWindow([],0,100).percent,null);
  assert.equal(heatingWindow([action(80,'idle')],0,100).percent,0);
  assert.equal(heatingWindow([action(80,'heating')],0,100).known,20);
});

test('the room graph uses the local series, a light secondary humidity axis and an activity strip',()=>{
  const prefs = {hours:168,measured:true,target:true,humidity:true};
  const chart = (points,changes={},dark=false) =>
    heatingChart('climate.test',points,{...prefs,...changes},dark,'°C','Europe/Paris',fr=>fr);
  const points = [action(0,'heating'),action(250,'idle')];
  for (const dark of [true,false]) {
    const config = chart(points,{},dark);
    assert.equal(config.type,'custom:statistics-graph-chart-card');
    assert.equal(config.hours_to_show,168);
    assert.equal(config.time_zone,'Europe/Paris');
    assert.equal(config.show_y2_axis,true);
    assert.ok(config.entities.every(e=>e.data_attribute==='signature_history' && e.data_time_unit==='epoch_ms'));
    const [humidity,actual,target,heat] = config.entities;
    assert.equal(humidity.data_value_field,'humidity');
    assert.equal(humidity.unit,'%');
    assert.equal(humidity.y_axis,'secondary');
    assert.ok(humidity.line_width < actual.line_width && humidity.color.startsWith('rgba('));
    assert.deepEqual([actual.data_value_field,target.graph_type,target.line_style],['measured','step','dashed']);
    assert.equal(heat.graph_type,'state_strip');
    assert.deepEqual(heat.state_map.map(s=>s.value),[0,1,2]);
  }
  assert.equal(chart(points,{humidity:false}).show_y2_axis,false);
  const partial = [action(0,'idle'),historyPoint(3400,'unavailable'),action(8900,'heating')];
  const data = chartSamples(partial);
  assert.equal(partial[1].target,null);
  assert.equal(data[1].heat,2);
  assert.ok(data[1].target < -460);
  assert.ok(chart(partial).entities[2].value_transform.includes(String(data[1].target)));
  assert.equal(chart(partial).entities[3].value_transform,undefined);
  assert.equal(chart([historyPoint(0,'heat',{temperature:18})]).show_y2_axis,false);
  assert.equal(chart([historyPoint(0,'unknown')]),undefined);
});
