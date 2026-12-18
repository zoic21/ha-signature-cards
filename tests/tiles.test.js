import {mediaPosition} from '../src/media-time.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {panelMetrics, roomPlan, tileButtons, mediaReading} from '../src/tiles.js';
import {dayStart, getDailyChanges, statisticResult, statisticSpec} from '../src/panel-statistics.js';

const hass = {
  states:{'sensor.room':{state:'20',attributes:{unit_of_measurement:'°C'}},
    'binary_sensor.door':{state:'off',attributes:{}}},
  config:{time_zone:'Europe/Paris'}
};

test('room groups temperature, humidity, commands and conditional status without reindexing controls', () => {
  const config = {entity:'sensor.room',show_state:false,sub_buttons:[
    {entity:'sensor.room',css_class:'room-temperature'}, {entity:'sensor.humidity',css_class:'room-humidity'},
    {entity:'binary_sensor.door',visibility:[{condition:'state',state:'on'}]},
    {entity:'light.room',type:'command',tap_action:{action:'toggle'}}]};
  assert.deepEqual(roomPlan(config,hass).metrics.map(x => x.cls), ['room-temperature','room-humidity']);
  assert.deepEqual(roomPlan({...config,illustration:'/local/room.png'},hass).metrics.map(x => x.cls), ['room-temperature']);
  const button = roomPlan(config,hass).buttons[0];
  assert.equal(button.index,4); assert.equal(button.type,'command'); assert.equal(button.tap_action.action,'toggle');
  assert.equal(tileButtons({sub_buttons:[{entity:'light.room'}]})[0].entity,'light.room');
  assert.equal(roomPlan({state:'Fermé',sub_buttons:[{entity:'sensor.room',css_class:'room-temperature'}]},hass).metrics[0].state,'Fermé');
});

test('panel preserves original column numbers while hiding disabled metrics and showing up to two extras', () => {
  const config = {show_state:false,entity:'sensor.room',information:[
    {name:'hidden',enabled:''},{name:'first',entity:'sensor.a'},{name:'second',entity:'sensor.b'},{name:'third'}]};
  assert.deepEqual(panelMetrics(config,hass).map(m => [m.label,m.slot]), [['first',3],['second',4]]);
  const [primary] = panelMetrics({entity:'sensor.room',value_tap_action:{action:'navigate',navigation_path:'#reading'}},hass);
  assert.equal(primary.tap_action.navigation_path,'#reading');
});

test('media metadata deduplicates titles, artist and detail while detecting unavailable stale artwork', () => {
  const context = {...hass,states:{'media_player.tv':{state:'playing',attributes:{media_title:'Concert',media_artist:'Concert',source:'TV'}}}};
  const config = {entity:'media_player.tv',secondary:'TV · Salon'};
  context.states['media_player.tv'].attributes.media_album_name = 'En public';
  assert.deepEqual(mediaReading(context,config),{active:true,title:'Concert',detail:'TV · Salon'});
  const adaptive = {...config,media_layout:'adaptive',secondary:'En public · TV · Salon'};
  assert.deepEqual(mediaReading(context,adaptive),{active:true,title:'Concert',detail:'En public · TV · Salon'});
  context.states['media_player.tv'].state = 'idle';
  assert.equal(mediaReading(context,{...config,media_layout:'adaptive'}).detail,'TV · Salon');
  context.states['media_player.tv'].state = 'off';
  assert.equal(mediaReading(context,config).active,false);
});

test('one-row media separates the TV channel from the receiver source and clears stale metadata', () => {
  const entity = 'media_player.lounge';
  const read = (media_layout,state,attributes,extra={}) => mediaReading({states:{[entity]:{state,attributes}}},
    {entity,media_layout,...extra});
  const live = {media_title:'BFM TV',source:'TV',app_name:'Direct',media_artist:'Info'};
  assert.deepEqual(read('tv','on',live,{secondary:'TV'}),{active:true,title:'BFM TV',detail:''});
  assert.equal(read('tv','playing',{media_channel:'7',source:'TV'}).title,'7');
  assert.equal(read('tv','on',{source:'HDMI 1'}).title,'HDMI 1');
  assert.equal(read('tv','on',{}, {secondary:'Console'}).title,'Console');
  assert.equal(read('amplifier','idle',{source:'TV Audio'}).active,true);
  assert.equal(read('amplifier','playing',live).title,'TV');
  assert.equal(read('amplifier','on',live,{state:'Entrée optique'}).title,'Entrée optique');
  for (const mode of ['tv','amplifier']) {
    for (const state of ['off','standby','unknown','unavailable']) {
      assert.deepEqual(read(mode,state,live,{state:'TV Audio'}),{active:false,title:state,detail:''});
    }
  }
});

test('playback advances only while playing and never exceeds duration', () => {
  const attrs = {media_position:35, media_duration:120, media_position_updated_at:'2026-01-03T11:00:00Z'};
  const now=Date.parse('2026-01-03T11:00:20Z');
  assert.deepEqual(mediaPosition({state:'playing',attributes:attrs},now),{position:55,duration:120,ticking:true});
  assert.equal(mediaPosition({state:'paused',attributes:attrs},now).position,35);
  assert.deepEqual(mediaPosition({state:'playing',attributes:attrs},now+120000),{position:120,duration:120,ticking:false});
  assert.equal(mediaPosition({state:'paused',attributes:{}}),null);
});

test('daily window accounts for daylight saving in the Home Assistant timezone', () => {
  assert.equal(new Date(dayStart(Date.parse('2026-03-29T18:00Z'),'Europe/Paris')).toISOString(),'2026-03-28T23:00:00.000Z');
  assert.equal(new Date(dayStart(Date.parse('2026-10-25T18:00Z'),'Europe/Paris')).toISOString(),'2026-10-24T22:00:00.000Z');
});

test('Recorder changes share an in-flight call, exclude out-of-day rows and preserve missing data',async () => {
  const now = Date.parse('2026-12-05T13:00:00Z'), zone = 'UTC', calls = [];
  const c = {connection:{},user:{id:'qa'},callWS:async q => {
    calls.push(q); return {'sensor.a':[{start:now-86400000,change:90},{start:now-300000,change:3},{start:now,change:2}]};
  }};
  const one = getDailyChanges(c,['sensor.a','sensor.b'],zone,now);
  assert.equal(getDailyChanges(c,['sensor.b','sensor.a'],zone,now),one);
  assert.deepEqual([...await one],[['sensor.a',3],['sensor.b',null]]);
  await getDailyChanges(c,['sensor.a','sensor.b'],zone,now+30000);
  assert.equal(calls.length,1); assert.equal(calls[0].period,'5minute');
  await getDailyChanges(c,['sensor.a','sensor.b'],zone,now+61000);
  assert.equal(calls.length,2);
  assert.equal(await getDailyChanges(c,['sensor.a'],'unknown-zone',now),null);
});

test('daily statistics return no partial results, support signed differences and remaining percentages',() => {
  const values = new Map([['sensor.solar',4],['sensor.grid',6],['utility:export',2]]);
  const daily=statisticSpec({statistic_ids:['sensor.solar','sensor.grid'],subtract_statistic_ids:['utility:export'],factor:.5,negate:true});
  assert.equal(statisticResult(daily,values),-4);
  assert.equal(statisticResult(daily,new Map([['sensor.solar',4]])),null);
  const remaining=statisticSpec({statistic_ids:['sensor.solar','sensor.grid'],part_statistic_ids:['sensor.grid'],operation:'remaining_percentage'});
  assert.equal(statisticResult(remaining,values),40);
  assert.equal(statisticSpec({statistic_ids:['sensor.a'],subtract_statistic_ids:['sensor.a']}),null);
});

test('statistics reject malformed IDs and nonfinite calculated totals', () => {
  for (const id of ['unqualified','sensor. bad','sensor.'+'a'.repeat(200)])
    assert.equal(statisticSpec({statistic_ids:[id]}),null);
  const spec = statisticSpec({statistic_ids:['provider:energy'],factor:2});
  assert.equal(statisticResult(spec,new Map([['provider:energy',Number.MAX_VALUE]])),null);
});
