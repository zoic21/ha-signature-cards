import {numericValue} from './appearance.js';

// Recorder returns compressed states. lu tracks attribute-only changes (including
// hvac_action), whereas lc may still be the time the thermostat entered heat mode.
export function historyPoint(time,state,attributes) {
  const valid = state && state !== 'unavailable' && state !== 'unknown';
  const attrs = valid ? attributes : null;
  const action = attrs?.hvac_action;
  const humidity = numericValue(attrs?.current_humidity);
  return {
    time,
    measured:numericValue(attrs?.current_temperature),
    target:state === 'off' ? null : numericValue(attrs?.temperature),
    humidity:humidity !== null && humidity >= 0 && humidity <= 100 ? humidity : null,
    heat:state === 'off' ? 0 : ['heating','preheating'].includes(action) ? 1 :
      ['idle','off','cooling','drying','fan','defrosting'].includes(action) ? 0 : 2,
  };
}

export function historyPoints(rows) {
  if (!Array.isArray(rows)) return [];
  const points = [];
  for (const row of rows) {
    if (!row) continue;
    const seconds = numericValue(row.lu ?? row.lc);
    const time = seconds === null ? Date.parse(row.last_updated || row.last_changed) : Math.round(seconds*1000);
    if (Number.isFinite(time)) points.push(historyPoint(time,row.s ?? row.state,row.a ?? row.attributes));
  }
  return points.sort((a,b) => a.time-b.time);
}

// An absent sample at the beginning or an unavailable device is a gap.
// Only periods with a known action contribute to the heating percentage.
export function heatingWindow(samples,start,end) {
  const points = [historyPoint(start)];
  for (const sample of samples) {
    if (sample.time > end) break;
    if (sample.time <= start) points[0] = {...sample,time:start};
    else if (points.at(-1).time === sample.time) points[points.length-1] = sample;
    else points.push(sample);
  }
  if (points.at(-1).time < end) points.push({...points.at(-1),time:end});
  let heated = 0, known = 0;
  const spans = [];
  for (let i=0;i<points.length-1;i++) {
    const {time,heat} = points[i];
    const until = points[i+1].time;
    if (heat === 1) heated += until-time;
    if (heat !== 2) known += until-time;
    if (spans.at(-1)?.heat === heat) spans.at(-1).end = until;
    else spans.push({start:time,end:until,heat});
  }
  return {points,spans,heated,known,percent:known ? Math.round(100*heated/known) : null};
}

export const graphTag = 'statistics-graph-chart-card';

// SGCC drops nulls from data_attribute arrays before drawing the lines. Send
// a value outside the physical range only to the chart, then restore gaps
// with its value_transform option so it never joins points across an outage.
const gap = -1000;
export function chartSamples(points) {
  // Keep the carry-in point inside the graph's moving time window.
  const first = points[0].time+1000;
  const series = points.filter(p=>p.time>first);
  series.unshift({...points.findLast(p=>p.time<=first),time:first});
  return series.map(({time,measured,target,humidity,heat})=>({
    time,measured:measured ?? gap,target:target ?? gap,humidity:humidity ?? gap,heat,
  }));
}

// Pass the same time series to Statistics Graph Chart Card locally via its
// data_attribute interface. No extra entity, subscription or history request.
export function heatingChart(id,points,prefs,dark,unit,zone,t) {
  const series = (field,name,color,options={}) => ({
    entity:id,name,color,unit,data_attribute:'signature_history',data_time_unit:'epoch_ms',
    data_time_field:'time',data_value_field:field,graph_type:'line',smooth:false,line_width:2,
    show_state:false,show_fill:false,show_points:false,show_extrema:'never',tap_action:{action:'none'},
    ...(points.some(p=>p[field] === null) ? {value_transform:`return x === ${gap} ? null : x`} : {}),
    ...options,
  });
  const heating = dark ? '#f49e65' : '#dc7336';
  const entities = [];
  const has = key => points.some(p => p[key] !== null);
  if (prefs.humidity && has('humidity')) entities.push(series('humidity',t('Humidité','Humidity'),
    dark ? 'rgba(126,188,255,0.48)' : 'rgba(55,137,211,0.46)',
    {unit:'%',y_axis:'secondary',line_width:1.2,decimals:0}));
  if (prefs.measured && has('measured')) entities.push(series('measured',t('Mesure','Measured'),dark ? '#61d1be' : '#13877e'));
  if (prefs.target && has('target')) entities.push(series('target',t('Consigne','Setpoint'),heating,
    {graph_type:'step',line_style:'dashed'}));
  const hasTemperature = entities.some(e => e.unit === unit);
  if (!entities.length) return;
  entities.push(series('heat',t('Chauffe','Heating'),heating,{
    graph_type:'state_strip',unit:'',state_map:[
      {value:0,label:t('Au repos','Idle'),color:dark ? '#45474d' : '#e8eaed'},
      {value:1,label:t('En chauffe','Heating'),color:heating},
      {value:2,label:t('Sans données','No data'),color:dark ? '#888b91' : '#b4bac2'},
    ],
  }));
  return {
    type:'custom:'+graphTag,chart_mode:'timeline',hours_to_show:prefs.hours,group_by:'raw',time_zone:zone,
    entities,height:260,card_background_color:'transparent',card_border:false,card_shadow:false,
    card_padding:'0px',show_legend:false,show_tooltip:true,show_now_line:false,show_grid:true,
    show_x_axis:true,show_y_axis:hasTemperature,show_y2_axis:entities.some(e => e.y_axis === 'secondary'),
    y_axis_format:'{value}°',y2_axis_format:'{round(value)} %',min_bound_range_secondary:40,
    x_axis_font_size:11,y_axis_font_size:11,x_axis_font_opacity:0.9,y_axis_font_opacity:0.9,
    min_bound_range:unit === '°F' ? 4 : 2,state_strip_labels:false,state_strip_height:15,
  };
}
