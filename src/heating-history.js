import {node,text} from './card-dom.js';
import {createIcon} from './common.js';
import {numericValue} from './appearance.js';
import {chartSamples,graphTag,heatingChart,heatingWindow,historyPoint,historyPoints} from './heating-history-data.js';

const hour = 3600000;
const clock = ms => {
  const minutes = Math.round(ms/60000);
  return Math.floor(minutes/60)+' h '+String(minutes%60).padStart(2,'0');
};

export function mountHeatingHistory(body,prefs,{t,unit,zone,format,identity,button,add}) {
  let rooms = [], hass, ids, samples, request = 0, closed = false, failed = false;
  let minute, theme, signature, loadedAt;
  const tools = node('div','history-tools',body);
  const back = button(tools,'history-back','history-back',t('Toutes les pièces','All rooms'),()=>{
    const index = prefs.index;
    choose(-1);
    result.querySelector('[data-key=history-room'+index+']')?.focus({preventScroll:true});
  });
  back.append(createIcon('mdi:arrow-left'));
  const select = node('select','history-room',tools);
  select.setAttribute('aria-label',t('Pièce','Room'));
  select.onchange = () => choose(Number(select.value));
  const periods = node('div','days history-periods',tools);
  const choices = [6,24,168].map(h => {
    const label = h === 168 ? t('7 j','7 d') : h+' h';
    const b = button(periods,'','history-'+h,label,()=>{
      if (prefs.hours === h) return;
      prefs.hours = h;
      load();
    });
    text(b,label);
    return {b,h};
  });
  const result = node('div','history-content',body);
  const modes = [t('Au repos','Idle'),t('En chauffe','Heating'),t('Sans données','No data')];

  function choose(index) {
    prefs.index = index;
    render();
  }

  function metric(summary) {
    return summary.known ? clock(summary.heated)+' · '+summary.percent+' %' : '—';
  }

  function drawBands(parent,summary,start,end) {
    const track = node('span','heat-track',parent);
    track.setAttribute('aria-hidden','true');
    for (const span of summary.spans) {
      const part = node('span','heat-'+span.heat,track);
      part.style.width = (span.end-span.start)/(end-start)*100+'%';
    }
  }

  function overview(start,end) {
    const head = node('div','row history-row headings',result);
    add(head,'',t('Pièce','Room'));
    const axis = node('span','history-axis',head);
    axis.classList.toggle('week',prefs.hours === 168);
    const date = new Intl.DateTimeFormat(hass.locale?.language || hass.language || 'en',{
      timeZone:zone,...(prefs.hours === 168 ? {day:'numeric',month:'short'} :
        {hour:'2-digit',minute:'2-digit',hourCycle:'h23'}),
    });
    for (let i=0;i<=4;i++) {
      const label = add(axis,'',date.format(start+(end-start)*i/4));
      label.style.left = i*25+'%';
    }
    add(head,'history-total',t('Chauffe','Heating'));
    let partial = false;
    rooms.forEach((room,i)=>{
      const summary = heatingWindow(samples.get(room.item.entity),start,end);
      partial ||= summary.known < end-start;
      const title = room.name+' · '+(summary.known ? modes[1]+' '+metric(summary) : modes[2]);
      const row = button(result,'row history-row','history-room'+i,title,()=>{
        choose(i);
        back.focus({preventScroll:true});
      });
      identity(row,room);
      drawBands(row,summary,start,end);
      const total = node('span','history-total',row);
      add(total,'',summary.known ? clock(summary.heated) : '—');
      if (summary.known) add(total,'caption',summary.percent+' %');
      row.append(createIcon('mdi:chevron-right'));
    });
    const legend = node('div','legend history-legend',result);
    for (const key of partial ? [1,0,2] : [1,0]) {
      const item = node('span','',legend);
      node('span','dot heat-'+key,item);
      add(item,'',modes[key]);
    }
    if (partial) add(result,'caption history-note',t('Pourcentages calculés sur les périodes renseignées.',
      'Percentages use only periods with recorded activity.'));
  }

  function detail(room,start,end) {
    const id = room.item.entity;
    const summary = heatingWindow(samples.get(id),start,end);
    const {points} = summary;
    const has = key => points.some(p=>p[key] !== null);
    const both = has('measured') && has('target');
    if (!both) prefs.measured = prefs.target = true;
    const legend = node('div','history-keys',result);
    const value = (key,suffix) => {
      const v = numericValue(room.attrs[key]);
      return v === null ? '—' : format(v)+' '+suffix;
    };
    function key(field,cls,label,reading,toggle) {
      const item = toggle ? button(legend,'history-key',field,label+' · '+reading,()=>{
        prefs[field] = !prefs[field];
        if (!prefs.measured && !prefs.target) prefs[field === 'target' ? 'measured' : 'target'] = true;
        render();
        result.querySelector('.'+cls)?.focus({preventScroll:true});
      }) : node('span','history-key',legend);
      if (toggle) item.setAttribute('aria-pressed',String(prefs[field]));
      item.classList.add(cls);
      node('span','sample',item);
      add(item,'',label);
      add(item,'reading',reading);
    }
    key('measured','measured-key',t('Mesure','Measured'),value('current_temperature',unit),both);
    key('target','target-key',t('Consigne','Setpoint'),room.climate?.state === 'off' ? t('Arrêt','Off') : value('temperature',unit),both);
    if (has('humidity')) key('humidity','humidity',t('Humidité','Humidity'),value('current_humidity','%'),has('measured') || has('target'));
    const config = heatingChart(id,points,prefs,theme,unit,zone,t);
    let shown = false;
    if (config && customElements.get(graphTag)) {
      const graph = node(graphTag,'history-chart');
      try {
        graph.setConfig(config);
        const climate = {...room.climate,entity_id:id,attributes:{...room.attrs,signature_history:chartSamples(points)}};
        graph.hass = {states:{[id]:climate},language:hass.language,locale:hass.locale,config:hass.config,
          themes:hass.themes,localize:hass.localize};
        result.append(graph);
        shown = true;
      } catch {
        graph.remove();
      }
    }
    if (!shown) {
      const hint = config ? t('Pour afficher les courbes, installez ou mettez à jour Statistics Graph Chart Card.',
        'Install or update Statistics Graph Chart Card to display these curves.') :
        t('Aucune mesure disponible sur cette période.','No measurements available for this period.');
      add(result,'caption history-note',hint);
      if (summary.known) drawBands(result,summary,start,end);
    }
    const footer = node('div','history-footer',result);
    footer.append(createIcon('mdi:fire'));
    add(footer,'',modes[1]);
    add(footer,'reading',metric(summary));
    if (summary.known < end-start) add(footer,'caption',summary.known ?
      t('Historique de chauffe partiel','Partial heating history') : t('Chauffe non renseignée','No heating data'));
  }

  function render() {
    if (closed) return;
    const active = rooms[prefs.index];
    back.hidden = !active;
    select.value = String(active ? prefs.index : -1);
    choices.forEach(({b,h})=>b.setAttribute('aria-pressed',String(h === prefs.hours)));
    result.replaceChildren();
    if (!samples) {
      const message = node('div','history-message',result);
      message.setAttribute('role','status');
      text(message,failed ? t('Lecture de l’historique impossible.','Could not load history.') : t('Chargement…','Loading…'));
      if (failed) text(button(message,'retry','history-retry','',load),t('Réessayer','Retry'));
      return;
    }
    const end = Date.now(), start = end-prefs.hours*hour;
    minute = Math.floor(end/60000);
    if (active) detail(active,start,end);
    else overview(start,end);
  }

  async function load() {
    const ticket = ++request;
    const end = Date.now();
    samples = undefined;
    failed = false;
    render();
    try {
      const data = await hass.callWS({type:'history/history_during_period',
        entity_ids:ids,start_time:new Date(end-prefs.hours*hour).toISOString(),end_time:new Date(end).toISOString(),
        include_start_time_state:true,minimal_response:false,no_attributes:false,significant_changes_only:false});
      if (closed || ticket !== request) return;
      samples = new Map(ids.map(id=>[id,historyPoints(data[id])]));
      loadedAt = end;
      appendLive();
    } catch {
      if (closed || ticket !== request) return;
      failed = true;
    }
    render();
  }

  // While the view stays open, use normal HA state updates and the existing
  // minute tick. Trim old samples but retain the state at the left boundary.
  function appendLive() {
    let changed = false;
    const start = Date.now()-prefs.hours*hour;
    for (const [id,rows] of samples) {
      const state = hass.states?.[id];
      const time = Date.parse(state?.last_updated);
      if (time > (rows.at(-1)?.time ?? loadedAt)) {
        rows.push(historyPoint(time,state.state,state.attributes));
        if (prefs.index === -1 || rooms[prefs.index]?.item.entity === id) changed = true;
      }
      let drop = 0;
      while (rows[drop+1]?.time <= start) drop++;
      if (drop) rows.splice(0,drop);
    }
    return changed;
  }

  return {
    update(next,list) {
      rooms = list;
      hass = next;
      const dark = next.themes?.darkMode ?? matchMedia('(prefers-color-scheme: dark)').matches;
      const changed = theme !== dark;
      theme = dark;
      const key = JSON.stringify(rooms.map(r=>[r.item.entity,r.name,r.item.icon]));
      if (key !== signature) {
        signature = key;
        ids = [...new Set(rooms.map(r=>r.item.entity))];
        select.replaceChildren();
        [t('Toutes les pièces','All rooms'),...rooms.map(r=>r.name)].forEach((name,i)=>{
          const option = node('option','',select);
          option.value = String(i-1);
          text(option,name);
        });
        load();
      } else if (samples && (appendLive() || changed || minute !== Math.floor(Date.now()/60000))) render();
    },
    reload:load,
    dispose() { closed = true; result.replaceChildren(); },
  };
}
