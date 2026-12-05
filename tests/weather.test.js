import test from 'node:test';
import assert from 'node:assert/strict';
import { visibleForecast } from '../src/weather.js';
import { aggregateWind } from '../src/wind-rose.js';

test('daily forecasts use the HA time zone, drop invalid or past entries, sort and limit before computing the scale', () => {
  const day = date => new Intl.DateTimeFormat('en-CA', {timeZone:'Europe/Paris', year:'numeric', month:'2-digit', day:'2-digit'}).format(date);
  const now = new Date('2026-10-04T22:30:00Z');
  const data = [
    null, {datetime:null}, {datetime:'invalid'},
    {datetime:'2026-10-04T11:00:00Z',temperature:60},
    {datetime:'2026-10-06T09:00:00Z',temperature:8},
    {datetime:'2026-10-05T00:00:00Z',temperature:'4',templow:0},
  ];
  const result = visibleForecast(data, 'daily', 1, now, day);
  assert.deepEqual(result.records.map(item => item.temperature), ['4']);
  assert.deepEqual([result.minimum,result.maximum], [-1,5]);
  assert.equal(visibleForecast(data, 'daily', 6, now, day).records.length, 2);
});

test('hourly forecasts keep the current hour and represent missing temperatures independently', () => {
  const data = ['09','10','11'].map(hour => ({datetime:'2026-10-05T'+hour+':00:00Z',temperature:null}));
  const result = visibleForecast(data, 'hourly', 6, new Date('2026-10-05T10:59:30Z'), () => '');
  assert.deepEqual(result.records.map(i => i.date.getUTCHours()), [10,11]);
  assert.deepEqual([result.minimum,result.maximum], [0,1]);
});

const states = points => points.map(([seconds, state]) => ({ lu:seconds, s:String(state) }));
test('wind joins unordered direction/speed history by duration, counts calm, excludes unavailable and classifies speed bands', () => {
  const history = {
    'sensor.direction':states([[20,'E'],[10,359],[30,'O'],[50,'unknown']]),
    'sensor.speed':states([[10,1],[25,3],[35,0],[45,'unavailable'],[50,10],[55,0]]),
  };
  const ctx = {directionEntity:'sensor.direction',speedEntity:'sensor.speed',speedFactor:3.6};
  const data = aggregateWind(history, 10000, 60000, ctx);
  assert.equal(data.wind,25000); assert.equal(data.calm,15000);
  assert.equal(data.covered,40000); assert.equal(data.bins[0],10000);
  assert.equal(data.bins[4],10000); assert.equal(data.bins[12],5000);
  assert.equal(data.speedMaxima[4],3); assert.equal(data.speedTotals[4]/data.bins[4],2);
  assert.deepEqual(data.speedBins[4],[5000,0,5000,0]); assert.equal(data.dominant,0);
});

test('direction-only roses handle wraparound, offset, initial state and missing coverage', () => {
  const history = {'sensor.dir': states([[0,315],[15,'NNO'],[25,'unavailable'],[30,'N']])};
  const data = aggregateWind(history,10000,30000,{directionEntity:'sensor.dir',offset:45});
  assert.equal(data.bins[0],5000); assert.equal(data.bins[1],10000);
  assert.equal(data.wind,15000); assert.equal(data.dominant,1); assert.equal(data.calm,0);
});
