import {node,text} from './card-dom.js';
import {createIcon,runAction} from './common.js';
import {climateTarget} from './compact-controls.js';
import {numberFormatter} from './number-format.js';
import {clock,currentAndNext,dayLength,localTime,profiles,profileTemperature,readProfiles} from './schedule-data.js';
import {names,tone} from './schedule.js';
import {openSchedule} from './schedule-dialog.js';
import {available,leadTime,loadWeeks,origin,profileKeys} from './heating-data.js';
import {heatingStyles} from './heating-styles.js';

const views = new WeakMap();
const labels = {...profiles,vacances:['Vacances','Vacation'],avance_h:['Avance','Lead time'],
  fixed:['Fixe','Fixed'],gap:['Hors plage','Outside schedule'],custom:['Autre','Other']};
const sources = {
  manual:['Manuel','Manual'], pending:['En attente','Pending'], window:['Fenêtre ouverte','Window open'],
  override:['Forçage','Override'], humidity:profiles.humidite, vacation:labels.vacances,
  away:profiles.away, night:profiles.night, anticipation:['Retour anticipé','Preheating'], schedule:['Planning','Schedule'],
};
const glyphs = ['tune-variant','calendar-week','thermometer'];
const percent = n => (n/dayLength*100)+'%';
const language = hass => (hass.locale?.language || hass.language || 'en').startsWith('fr') ? 0 : 1;

function add(parent,cls,value) {
  const el = node('span',cls,parent);
  text(el,value);
  return el;
}
function button(parent,cls,key,title,click) {
  const el = node('button',cls,parent);
  if (title) el.setAttribute('aria-label',title);
  el.dataset.key = key;
  el.onclick = click;
  return el;
}
function mount(root,config,rawConfig,hass) {
  const host = root.host, lang = language(hass), t = (fr,en) => lang ? en : fr;
  const zone = hass.config?.time_zone, unit = hass.config?.unit_system?.temperature || '°C';
  const dayNames = names[lang];
  const format = numberFormatter(hass,2).format;
  const deg = n => Number.isFinite(n) ? format(n)+'°' : '—';
  const label = n => Object.hasOwn(labels,n) ? labels[n][lang] : '—';
  const tabs = [t('Consignes','Setpoints'),t('Plannings','Schedules'),t('Profils','Profiles')];
  let tab = 0, selectedDay, selectedRoom = -1, selectedProfile = 'home', expanded, dialog;
  let weeks = new Map(), request = 0, busy = false, disposed = false, timer;
  const style = node('style');
  text(style,heatingStyles);
  const card = node('ha-card','heating');
  root.replaceChildren(style,card);
  const header = node('div','header',card);
  const icon = node('span','icon',header);
  icon.append(createIcon(config.icon || 'mdi:radiator'));
  const title = node('div','title',header);
  const name = node('div','name',title);
  const status = node('div','caption',title);
  const refresh = button(header,'icon-button','refresh',t('Actualiser','Refresh'),() => load());
  refresh.append(createIcon('mdi:refresh'));
  const nav = node('div','tabs',header);
  const buttons = tabs.map((caption,index) => {
    const b = button(nav,'tab','tab'+index,caption,() => {
      tab = index;
      expanded = undefined;
      paint();
    });
    b.append(createIcon('mdi:'+glyphs[index]));
    add(b,'',caption);
    return b;
  });
  const body = node('div','body',card);
  const state = id => hass.states?.[id];
  const roomName = item => item.name || state(item.entity)?.attributes?.friendly_name || item.entity;
  const locked = () => host.preview || host.editMode;

  function room(item) {
    const climate = state(item.entity), attrs = available(climate) ? climate.attributes : {};
    const data = unit === '°C' ? readProfiles(state(item.profiles_entity)?.state) : null;
    const value = key => key === 'avance_h' ? leadTime(data) :
      unit === '°C' ? profileTemperature(data,item,key) : undefined;
    const week = available(state(item.schedule_entity)) && weeks.get(item.schedule_entity);
    const heating = climate?.state !== 'off' && ['heating','preheating'].includes(attrs.hvac_action);
    const {source,profile,name} = origin(item,hass.states);
    const rule = source === 'schedule' && Object.hasOwn(labels,profile) ? label(profile)
      : Object.hasOwn(sources,source) ? sources[source][lang] : '—';
    return {item,climate,attrs,week,value,hasProfiles:!!data,heating,source,profile,rule,origin:name || rule,name:roomName(item)};
  }

  function showEditor(r,day,profiles=false) {
    if (dialog || (profiles ? locked() || !r.hasProfiles : !available(state(r.item.schedule_entity)))) return;
    const id = r.item.schedule_entity;
    dialog = openSchedule(root,{...r.item,pin:config.pin},hass,r.name,r.name+' · '+tabs[profiles ? 2 : 1],{
      focus:{day,profiles},
      onSaved:week => {
        if (disposed) return;
        weeks.set(id,week);
        if (busy) load(); else paint();
      },
      onClose:() => { dialog = undefined; },
    });
  }

  function identity(parent,r) {
    const cell = node('span','identity',parent);
    node('span','disc',cell).append(createIcon(r.item.icon || 'mdi:radiator'));
    add(cell,'',r.name);
  }

  function axis(row) {
    const axis = node('span','axis',row);
    for (const h of [0,6,12,18,24]) add(axis,'',h+' h');
  }

  function expected(r,block) {
    const target = block?.data?.target;
    return Number.isFinite(target) ? target : Object.hasOwn(profiles,target) ? r.value(target) : undefined;
  }

  function track(parent,r,day,now,tones) {
    const lane = node('span','track',parent);
    if (!r.week) {
      text(lane,busy && r.item.schedule_entity ? '…' : '—');
      return;
    }
    const parts = [];
    for (const {start,end,block} of r.week[day]) {
      const part = node('span','segment',lane);
      const key = tone(block);
      part.dataset.tone = key;
      tones.add(key);
      part.style.width = percent(end-start);
      const temp = expected(r,block);
      part.title = clock(start)+' – '+clock(end)+' · '+label(key)+(temp != null ? ' '+deg(temp) : '');
      parts.push(part.title);
      if (tab === 1 && end-start >= 3*3600 && temp != null) text(part,deg(temp));
    }
    lane.setAttribute('aria-label',parts.join(', '));
    lane.setAttribute('role','img');
    if (day === now.day) node('span','marker',lane).style.left = percent(now.time);
  }

  function detail(r,index,now) {
    const editor = node('div','editor',body);
    const info = node('div','info',editor);
    const explanation = r.rule + (r.origin !== r.rule ? ' · '+r.origin : '');
    add(info,'name',r.name+' · '+explanation);
    if (r.week) {
      const {active,next,day,offset} = currentAndNext(r.week,now);
      const describe = row => {
        const temp = expected(r,row.block);
        return label(tone(row.block))+(temp != null ? ' '+deg(temp) : '');
      };
      add(info,'caption',t('Planning · ','Schedule · ')+describe(active)+(next ?
        ' → '+(offset ? dayNames[day]+' ' : '')+clock(next.start)+' · '+describe(next) : ''));
    }
    const target = climateTarget(r.climate,unit);
    if (locked()) return;
    const controls = node('div','controls',editor);
    if (target && r.climate.state !== 'off' && r.source !== 'window') {
      // Preserve a draft across sensor ticks, never across a change of actual target or bounds.
      const key = [r.item.entity,target.value,target.min,target.max,target.step].join('/');
      if (expanded.key !== key) Object.assign(expanded,{key,value:target.value});
      const down = button(controls,'step','down',t('Diminuer','Decrease'),() => step(-1));
      down.append(createIcon('mdi:minus'));
      const out = node('output','',controls);
      const up = button(controls,'step','up',t('Augmenter','Increase'),() => step(1));
      up.append(createIcon('mdi:plus'));
      const apply = button(controls,'apply','apply',t('Appliquer','Apply'),() => {
        if (locked() || apply.disabled || !apply.isConnected || expanded?.key !== key) return;
        const temperature = expanded.value;
        runAction(hass,host,r.item.entity,{action:'perform-action',perform_action:'climate.set_temperature',
          target:{entity_id:r.item.entity},data:{temperature}},apply);
      });
      text(apply,t('Appliquer','Apply'));
      function step(direction) {
        const n = Number((expanded.value+direction*target.step).toFixed(10));
        expanded.value = Math.max(target.min,Math.min(target.max,n));
        text(out,format(expanded.value)+' '+unit);
        down.disabled = expanded.value <= target.min;
        up.disabled = expanded.value >= target.max;
        apply.disabled = expanded.value === target.value;
      }
      step(0);
    }
    if (r.source === 'manual' && r.item.resume_action) {
      const title = t('Reprendre Auto','Resume auto');
      const resume = button(controls,'resume','resume'+index,title,() => {
        if (!locked() && resume.isConnected && origin(r.item,hass.states).source === 'manual')
          runAction(hass,host,r.item.entity,r.item.resume_action,resume);
      });
      text(resume,title);
    }
    if (!controls.children.length) controls.remove();
  }

  function setpoints(rooms,now,tones) {
    const head = node('div','row current headings',body);
    add(head,'',t('Pièce','Room'));
    add(head,'number',t('Mesurée','Actual'));
    add(head,'number',t('Consigne','Target'));
    add(head,'reason',t('Origine','Source'));
    axis(head);
    rooms.forEach((r,index) => {
      const open = expanded?.index === index;
      const row = button(body,'row current','room'+index,null,() => {
        expanded = open ? undefined : {index};
        paint();
      });
      row.setAttribute('aria-expanded',String(open));
      identity(row,r);
      add(row,'number measured',deg(r.attrs.current_temperature));
      const target = add(row,'number target',r.climate?.state === 'off' ? t('Arrêt','Off') : deg(r.attrs.temperature));
      if (r.heating) {
        const flame = node('span','flame',target);
        flame.setAttribute('role','img');
        flame.setAttribute('aria-label',t('En chauffe','Heating'));
        flame.append(createIcon('mdi:fire'));
      }
      const reason = node('span','reason',row);
      const badge = add(reason,'badge',r.origin);
      badge.dataset.source = r.source || '';
      badge.dataset.tone = r.profile || '';
      const planned = r.week ? expected(r,currentAndNext(r.week,now).active.block) : undefined;
      if (planned != null && (r.climate?.state === 'off' || planned !== r.attrs.temperature))
        add(reason,'caption',t('Prévu · ','Plan · ')+deg(planned));
      track(row,r,now.day,now,tones);
      row.append(createIcon(open ? 'mdi:chevron-up' : 'mdi:chevron-right'));
      if (open) detail(r,index,now);
    });
  }

  function picker(parent,key,title,options,value,change) {
    const select = node('select',key,parent);
    select.dataset.key = key;
    select.setAttribute('aria-label',title);
    for (const [k,v] of options) {
      const option = node('option','',select);
      option.value = k;
      text(option,v);
    }
    select.value = String(value);
    select.onchange = () => { change(select.value); paint(); };
  }

  function schedules(rooms,now,tones) {
    const tools = node('div','tools',body);
    const all = t('Toutes les pièces','All rooms');
    picker(tools,'room-picker',t('Pièce','Room'),[[-1,all],...rooms.map((r,i) => [i,r.name])],selectedRoom,
      value => { selectedRoom = Number(value); });
    const day = selectedDay ?? now.day;
    const single = rooms[selectedRoom];
    if (!single) {
      const days = node('div','days',tools);
      dayNames.forEach((name,i) => {
        const b = button(days,'','day'+i,name,() => { selectedDay = i; paint(); });
        text(b,name.slice(0,3));
        b.setAttribute('aria-pressed',String(day === i));
      });
    } else add(tools,'name',t('Semaine','Week'));
    const head = node('div','row program headings',body);
    add(head,'',single ? t('Jour','Day') : dayNames[day]);
    axis(head);
    function line(r,i) {
      const row = button(body,'row program','line'+i,r.name+' · '+dayNames[i],() => showEditor(r,i));
      row.dataset.key += '-'+r.item.entity;
      row.disabled = !available(state(r.item.schedule_entity));
      row.setAttribute('aria-haspopup','dialog');
      if (single) add(row,'name',dayNames[i]);
      else identity(row,r);
      track(row,r,i,now,tones);
      if (!row.disabled) row.append(createIcon('mdi:chevron-right'));
    }
    if (single) dayNames.forEach((_,i) => line(single,i));
    else rooms.forEach(r => line(r,day));
  }

  function matrix(rooms,now) {
    const options = profileKeys.map(key => [key,label(key)]);
    picker(body,'profile-picker',t('Profil','Profile'),options,selectedProfile,k => { selectedProfile = k; });
    const head = node('div','row matrix headings',body);
    add(head,'',t('Pièce','Room'));
    const cls = k => 'number'+(k === selectedProfile ? '' : ' other');
    for (const k of profileKeys) add(head,cls(k),label(k));
    rooms.forEach((r,i) => {
      const row = button(body,'row matrix','profiles'+i,null,() => showEditor(r,now.day,true));
      row.disabled = locked() || !r.hasProfiles;
      if (!row.disabled) row.setAttribute('aria-haspopup','dialog');
      identity(row,r);
      for (const k of profileKeys) {
        const value = r.value(k);
        const cell = add(row,cls(k),k === 'avance_h' && value != null ? format(value)+' h' : deg(value));
        cell.setAttribute('aria-label',label(k)+' '+cell.textContent);
      }
      if (!row.disabled) row.append(createIcon('mdi:chevron-right'));
    });
  }

  function paint() {
    const active = root.activeElement?.dataset.key;
    const now = localTime(zone);
    const rooms = config.items.map(room);
    if (typeof hass.themes?.darkMode === 'boolean') card.style.colorScheme = hass.themes.darkMode ? 'dark' : 'light';
    text(name,config.name || t('Chauffage','Heating'));
    text(status,dayNames[now.day]+' · '+clock(now.time).slice(0,5)+' · '+rooms.filter(r => r.heating).length+t(' en chauffe',' heating'));
    refresh.disabled = busy;
    buttons.forEach((b,i) => b.setAttribute('aria-pressed',String(tab === i)));
    body.replaceChildren();
    if (!rooms.length) return text(node('div','empty',body),t('Ajoutez une pièce dans Contenu.','Add a room under Content.'));
    const tones = new Set();
    [setpoints,schedules,matrix][tab](rooms,now,tones);
    if (tones.size) {
      const legend = node('div',tab ? 'legend' : 'legend today',body);
      if (!tab) add(legend,'',t('Planning du jour','Today’s schedule'));
      for (const k of Object.keys(labels)) if (tones.has(k)) {
        const entry = node('span','',legend);
        node('span','dot',entry).dataset.tone = k;
        add(entry,'',label(k));
      }
    }
    if (active && !root.activeElement)
      Array.from(body.querySelectorAll('[data-key]')).find(el => el.dataset.key === active)?.focus({preventScroll:true});
  }

  async function load() {
    const ticket = ++request;
    const ids = [...new Set(config.items.map(r => r.schedule_entity).filter(id => available(state(id))))];
    busy = ids.length > 0;
    if (!busy) weeks.clear();
    paint();
    if (!busy) return;
    const next = await loadWeeks(hass,ids);
    if (disposed || ticket !== request) return;
    weeks = next;
    busy = false;
    paint();
  }
  function tick() {
    if (disposed) return;
    if (!document.hidden) paint();
    timer = setTimeout(tick,60000-Date.now()%60000+25);
  }
  function visible() { if (!document.hidden) load(); }
  document.addEventListener('visibilitychange',visible);
  load();
  timer = setTimeout(tick,60000-Date.now()%60000+25);
  return {
    rawConfig,lang,zone,unit,user:hass.user,locale:hass.locale,
    update(next,resolved) {
      const changed = resolved.items.some((r,i) => r.schedule_entity !== config.items[i]?.schedule_entity ||
        (r.schedule_entity && state(r.schedule_entity) !== next.states?.[r.schedule_entity]));
      hass = next;
      config = resolved;
      dialog?.update(hass);
      if (changed) load(); else paint();
    },
    dispose() {
      disposed = true;
      dialog?.close();
      clearTimeout(timer);
      document.removeEventListener('visibilitychange',visible);
    },
  };
}

export function renderHeating(root,config,hass,rawConfig=config) {
  const view = views.get(root);
  if (!view || view.rawConfig !== rawConfig || view.lang !== language(hass) || view.zone !== hass.config?.time_zone
      || view.unit !== (hass.config?.unit_system?.temperature || '°C') || view.user?.id !== hass.user?.id
      || view.user?.is_admin !== hass.user?.is_admin || view.locale?.number_format !== hass.locale?.number_format) {
    view?.dispose();
    views.set(root,mount(root,config,rawConfig,hass));
  } else view.update(hass,config);
}

export function disposeHeating(root) {
  views.get(root)?.dispose();
  views.delete(root);
}
