import {node,text} from './card-dom.js';
import {createIcon,runAction} from './common.js';
import {numericValue} from './appearance.js';
import {numberFormatter} from './number-format.js';
import {canEdit,currentAndNext,localTime,profileIcons,scheduledProfiles,profileTemperature,readProfiles} from './schedule-data.js';
import {drawOrigin,drawSegment,markTime,names,scheduleError,timeAxis,tone} from './schedule.js';
import {openSchedule} from './schedule-dialog.js';
import {available,leadTime,loadWeeks,orderProfiles,origin,profileKeys,sources} from './heating-data.js';
import {heatingStyles} from './heating-styles.js';
import {mountHeatingHistory} from './heating-history.js';

const views = new WeakMap();
const labels = {...orderProfiles,avance_h:['Avance','Lead time'],gap:['Hors plage','Outside schedule'],custom:['Autre','Other']};
const glyphs = ['tune-variant','calendar-week','thermometer','chart-line'];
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
  const tabs = [t('Consignes','Setpoints'),t('Plannings','Schedules'),t('Profils','Profiles'),t('Historique','History')];
  const historyPrefs = {hours:24,index:-1,humidity:true,measured:true,target:true};
  let history;
  let tab = 0, selectedDay, selectedRoom = -1, selectedProfile = 'home', dialog;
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
  const nav = node('div','tabs',header);
  const buttons = tabs.map((caption,index) => {
    const b = button(nav,'tab','tab'+index,caption,() => {
      const enteringSchedules = index === 1 && tab !== index;
      tab = index;
      if (enteringSchedules && !busy) load(); else paint();
    });
    b.append(createIcon('mdi:'+glyphs[index]));
    add(b,'',caption);
    return b;
  });
  const failure = scheduleError(card,t,() => load(true));
  const body = node('div','body',card);
  const scale = timeAxis();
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
    const {source,profile,name,pending} = origin(item,hass.states);
    const rule = (source === 'schedule' || source === 'pending') && Object.hasOwn(orderProfiles,profile) ? label(profile)
      : Object.hasOwn(sources,source) ? sources[source][lang] : '—';
    return {item,climate,attrs,week,value,hasProfiles:!!data,heating,source,profile,pending,origin:name || rule,name:roomName(item)};
  }

  function showEditor(r,day,profiles=false,slot) {
    if (dialog || (profiles ? locked() || !r.hasProfiles : !available(state(r.item.schedule_entity)))) return;
    const id = r.item.schedule_entity;
    let conflicted = false;
    dialog = openSchedule(root,{...r.item,pin:config.pin},hass,r.name,r.name+' · '+tabs[profiles ? 2 : 1],{
      focus:{day,profiles,slot},
      onConflict:() => { conflicted = true; },
      onWeekChange:week => {
        if (disposed) return;
        conflicted = false;
        weeks.set(id,week);
        if (busy) load(); else paint();
      },
      onClose:() => {
        dialog = undefined;
        // Closing the dialog can discard a conflicting draft without pressing Cancel.
        if (conflicted && !disposed && !busy) {
          weeks.delete(id);
          load(true);
        }
      },
    });
  }

  function identity(parent,r) {
    const cell = node('span','identity',parent);
    node('span','disc',cell).append(createIcon(r.item.icon || 'mdi:radiator'));
    add(cell,'',r.name);
  }

  function expected(r,block) {
    const target = block?.data?.target;
    return Number.isFinite(target) ? target : Object.hasOwn(scheduledProfiles,target) ? r.value(target) : undefined;
  }

  function track(parent,r,day,now,tones) {
    const lane = node('span','track',parent);
    if (!r.week) {
      text(lane,busy && r.item.schedule_entity ? '…' : '—');
      return;
    }
    const parts = [];
    const open = tab === 1 && !locked() && canEdit(hass,r.item.schedule_entity)
      ? row => showEditor(r,day,false,row) : null;
    for (const row of r.week[day]) {
      const {start,end,block} = row;
      const key = tone(block);
      tones.add(key);
      const temp = expected(r,block);
      const part = drawSegment(lane,row,key,label(key)+(temp != null ? ' '+deg(temp) : ''),open);
      parts.push(part.title);
      if (tab === 1 && end-start >= 3*3600 && temp != null) add(part,'temperature',deg(temp));
    }
    lane.setAttribute('aria-label',parts.join(', '));
    lane.setAttribute('role','img');
    if (day === now.day) markTime(lane,now.time);
  }

  function setpoints(rooms,now,tones) {
    const head = node('div','row current headings',body);
    add(head,'',t('Pièce','Room'));
    add(head,'number',t('Mesure','Measured'));
    add(head,'number',t('Consigne','Target'));
    add(head,'reason',t('Origine','Source'));
    head.append(scale.axis);
    scale.update(now.time);
    rooms.forEach((r,index) => {
      const row = button(body,'row current','room'+index,null,() => {
        if (!locked() && row.isConnected) runAction(hass,host,r.item.entity,{action:'more-info'},row);
      });
      row.disabled = locked() || !r.climate;
      if (!row.disabled) row.setAttribute('aria-haspopup','dialog');
      identity(row,r);
      const measured = add(row,'number measured',deg(r.attrs.current_temperature));
      const humidity = numericValue(r.attrs.current_humidity);
      if (humidity != null && humidity >= 0 && humidity <= 100) {
        add(measured,'humidity',format(humidity)+' %').title = t('Humidité relative','Relative humidity');
      }
      const target = add(row,'number target',r.climate?.state === 'off' ? t('Arrêt','Off') : deg(r.attrs.temperature));
      if (r.heating) {
        const flame = node('span','flame',target);
        flame.setAttribute('role','img');
        flame.setAttribute('aria-label',t('En chauffe','Heating'));
        flame.append(createIcon('mdi:fire'));
      }
      const reason = node('span','reason',row);
      const badge = node('span','badge',reason);
      drawOrigin(badge,r.origin,r.pending,t);
      badge.dataset.source = r.source || '';
      badge.dataset.tone = r.profile || '';
      const planned = r.week ? expected(r,currentAndNext(r.week,now).active.block) : undefined;
      if (planned != null && (r.climate?.state === 'off' || planned !== r.attrs.temperature))
        add(reason,'caption',t('Prévu · ','Plan · ')+deg(planned));
      track(row,r,now.day,now,tones);
      if (!row.disabled) row.append(createIcon('mdi:chevron-right'));
      if (!row.disabled && r.source === 'manual' && r.item.resume_action) {
        const title = t('Reprendre Auto','Resume auto');
        const actions = node('div','manual-actions',body);
        const resume = button(actions,'resume','resume'+index,title+' · '+r.name,() => {
          if (!locked() && resume.isConnected && origin(r.item,hass.states).source === 'manual')
            runAction(hass,host,r.item.entity,r.item.resume_action,resume);
        });
        resume.append(createIcon('mdi:restore'));
        add(resume,'',title);
      }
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
    head.append(scale.axis);
    scale.update(single || day === now.day ? now.time : null);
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
    for (const k of profileKeys) {
      const cell = node('span',cls(k),head);
      cell.dataset.tone = k;
      const badge = add(cell,'profile-label',label(k));
      badge.prepend(createIcon('mdi:'+profileIcons[k]));
    }
    rooms.forEach((r,i) => {
      const row = button(body,'row matrix','profiles'+i,null,() => showEditor(r,now.day,true));
      row.disabled = locked() || !r.hasProfiles;
      if (!row.disabled) row.setAttribute('aria-haspopup','dialog');
      identity(row,r);
      for (const k of profileKeys) {
        const value = r.value(k);
        const cell = add(row,cls(k),k === 'avance_h' && value != null ? format(value)+' h' : deg(value));
        if (Number.isFinite(value)) cell.dataset.tone = k;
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
    const count = rooms.filter(r => r.heating).length;
    text(status,rooms.length ? t(
      `${count} pièce${count > 1 ? 's' : ''} en chauffe sur ${rooms.length}`,
      `${count} of ${rooms.length} ${rooms.length === 1 ? 'room' : 'rooms'} heating`,
    ) : '');
    const visibleRooms = tab === 1 && rooms[selectedRoom] ? [rooms[selectedRoom]] : rooms;
    failure.hidden = busy || tab >= 2 || !visibleRooms.some(r => !r.week && available(state(r.item.schedule_entity)));
    buttons.forEach((b,i) => b.setAttribute('aria-pressed',String(tab === i)));
    if (tab === 3 && rooms.length) {
      if (!history) {
        body.replaceChildren();
        history = mountHeatingHistory(body,historyPrefs,{t,unit,zone,format,identity,button,add});
      }
      history.update(hass,rooms);
      return;
    }
    history?.dispose();
    history = undefined;
    body.replaceChildren();
    if (!rooms.length) return text(node('div','empty',body),t('Ajoutez une pièce dans Contenu.','Add a room under Content.'));
    const tones = new Set();
    [setpoints,schedules,matrix][tab](rooms,now,tones);
    if (tones.size) {
      const legend = node('div',tab ? 'legend' : 'legend today',body);
      for (const k of Object.keys(labels)) if (tones.has(k)) {
        const entry = node('span','',legend);
        node('span','dot',entry).dataset.tone = k;
        add(entry,'',label(k));
      }
    }
    if (active && !root.activeElement)
      Array.from(body.querySelectorAll('[data-key]')).find(el => el.dataset.key === active)?.focus({preventScroll:true});
  }

  async function load(retryMissing = false) {
    const ticket = ++request;
    const ids = [...new Set(config.items.map(r => r.schedule_entity)
      .filter(id => available(state(id)) && (!retryMissing || !weeks.has(id))))];
    busy = ids.length > 0;
    if (!busy && !retryMissing) weeks.clear();
    paint();
    if (!busy) return;
    const next = await loadWeeks(hass,ids);
    if (disposed || ticket !== request) return;
    weeks = retryMissing ? new Map([...weeks,...next]) : next;
    busy = false;
    paint();
  }
  function tick() {
    if (disposed) return;
    if (!document.hidden) paint();
    timer = setTimeout(tick,60000-Date.now()%60000+25);
  }
  function visible() {
    if (!document.hidden) {
      history?.reload();
      load();
    }
  }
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
      history?.dispose();
      scale.dispose();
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
