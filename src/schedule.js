import {node,text} from './card-dom.js';
import {createIcon} from './common.js';
import {numberFormatter} from './number-format.js';
import {guardPin} from './pin.js';
import {scheduleStyles} from './schedule-styles.js';
import {editSchedule} from './schedule-edit.js';
import {mountCalendar} from './schedule-week.js';
import {canEdit,clock,currentAndNext,dayLength,days,fetchSchedule,intervals,localTime,profiles,saveSchedule,seconds} from './schedule-data.js';

const views = new WeakMap();
const names = [
  ['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'],
  ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
];
const toWidth = n => (n/dayLength*100)+'%';
const tone = block => {
  const target = block?.data?.target;
  return !block ? 'gap' : typeof target === 'number' ? 'fixed'
    : Object.hasOwn(profiles,target) ? target : 'custom';
};
const available = state => !!state && !['unknown','unavailable'].includes(state.state);
const language = hass => (hass.locale?.language || hass.language || 'en').startsWith('fr') ? 0 : 1;

function iconButton(parent,cls,icon,caption,click) {
  const btn = node('button','icon-button '+cls,parent);
  btn.append(createIcon('mdi:'+icon));
  btn.setAttribute('aria-label',caption);
  btn.title = caption;
  btn.onclick = click;
  return btn;
}

function mount(root,config,rawConfig,hass) {
  const host = root.host;
  const id = config.entity;
  const lang = language(hass);
  const t = (fr,en) => lang ? en : fr;
  const dayNames = names[lang];
  const zone = hass.config?.time_zone;
  const unit = hass.config?.unit_system?.temperature || '°C';
  const format = numberFormatter(hass,2).format;
  const temp = n => format(n)+' '+unit;
  const temperature = block => {
    const target = block.data?.target;
    if (typeof target === 'number') return target;
    if (Object.hasOwn(profiles,target)) return config[target === 'humidite' ? 'temperature_humide' : 'temperature_'+target];
  };
  const describe = block => {
    if (!block) return t('Hors plage','Outside schedule');
    const target = block.data?.target;
    if (typeof target === 'number') return temp(target);
    if (!Object.hasOwn(profiles,target)) return String(target ?? t('Actif','Active'));
    const reading = temperature(block);
    return profiles[target][lang] + (Number.isFinite(reading) ? ' · '+temp(reading) : '');
  };

  let data, week, selected, selectedTime, editing, pending, disposed, loading, timer, error, now, painted;
  let weekly = config.schedule_view === 'week', drawCalendar;
  const style = node('style');
  text(style,scheduleStyles);
  const card = node('ha-card','schedule');
  root.replaceChildren(style,card);
  const header = node('div','header',card);
  const icon = createIcon('mdi:calendar-clock');
  node('span','icon',header).append(icon);
  const title = node('div','title',header);
  const name = node('div','name',title);
  const subtitle = node('div','caption',title);
  const setpoint = node('div','setpoint',header);
  const refresh = iconButton(header,'refresh','refresh',t('Actualiser','Refresh'),load);
  if (host.closeSchedule) iconButton(header,'close','close',t('Fermer','Close'),host.closeSchedule);
  const summary = node('div','summary',card);
  const current = node('div','current',summary);
  const upcoming = node('div','next',summary);
  const notice = node('div','notice',card);
  notice.setAttribute('role','status');
  const switcher = node('div','view-switch',card);
  switcher.setAttribute('role','group');
  switcher.setAttribute('aria-label',t('Vue du planning','Schedule view'));
  const dayView = node('button','view-day',switcher);
  const weekView = node('button','view-week',switcher);
  text(dayView,t('Jour','Day'));
  text(weekView,t('Semaine','Week'));
  dayView.onclick = () => { weekly = false; paint(); };
  weekView.onclick = () => { weekly = true; paint(); };
  const calendar = node('div','calendar',card);
  const chart = node('div','week',card);
  const axis = node('div','axis',chart);
  for (const hour of [0,6,12,18,24]) text(node('span',null,axis),hour+' h');
  const tracks = days.map((key,i) => {
    const button = node('button','day',chart);
    button.setAttribute('aria-label',dayNames[i]);
    button.onclick = () => openDay(i);
    text(node('span','weekday',button),dayNames[i].slice(0,3));
    const track = node('span','track',button);
    return {button,track};
  });
  const detail = node('div','detail',card);

  function openDay(day) {
    weekly = false;
    selected = day;
    selectedTime = undefined;
    paint();
  }

  function select(day,time) {
    selected = day;
    selectedTime = time;
    paint();
  }

  function setData(next) {
    data = next;
    week = next && days.map(key => intervals(next.week[key]));
  }

  function drawWeek(week) {
    week.forEach((rows,i) => {
      const {button,track} = tracks[i];
      button.setAttribute('aria-pressed',String(i===selected));
      button.disabled = !!editing;
      button.toggleAttribute('data-today',i===now.day);
      track.replaceChildren();
      for (const {start,end,block} of rows) {
        const part = node('span','segment',track);
        part.style.width = toWidth(end-start);
        part.dataset.tone = tone(block);
        part.title = clock(start)+' – '+clock(end)+' · '+describe(block);
      }
      if (i===now.day) node('span','marker',track).style.left = toWidth(now.time);
    });
  }

  function paintSummary(week) {
    const {active,next,day,offset} = currentAndNext(week,now);
    current.replaceChildren();
    upcoming.replaceChildren();
    text(node('span','caption',current),t('Prévu maintenant','Scheduled now'));
    text(node('strong',null,current),describe(active.block));
    if (next) {
      const time = clock(next.start);
      const when = offset ? (offset === 1 ? t('Demain','Tomorrow') : dayNames[day])+' · '+time : t('À ','At ')+time;
      text(node('span','caption',upcoming),when);
      text(node('strong',null,upcoming),describe(next.block));
    } else {
      text(node('span','caption',upcoming),t('Prochain changement','Next change'));
      text(node('strong',null,upcoming),t('Aucun','None'));
    }
  }

  function editable() {
    return data?.source && canEdit(hass,id) && !host.preview && !host.editMode;
  }

  function showDay(rows) {
    detail.replaceChildren();
    const bar = node('div','bar',detail);
    text(node('strong',null,bar),dayNames[selected]);
    if (editable()) {
      if (rows.some(row => row.block)) iconButton(bar,'copy','content-copy',t('Copier la journée','Copy day'),() => edit());
    } else text(node('span','caption',bar),t('Lecture seule','Read only'));
    rows.forEach(showSlot);
  }

  function showSlot(row) {
    const {start,end,block} = row;
    const item = node(editable() ? 'button' : 'div','slot',detail);
    item.dataset.tone = tone(block);
    if (now.day === selected && start<=now.time && end>now.time) item.setAttribute('aria-current','time');
    node('span','dot',item);
    const hours = node('span','hours',item);
    if (weekly) text(node('strong',null,hours),dayNames[selected]);
    hours.append(clock(start)+' – '+clock(end));
    text(node('span','profile',item),describe(block));
    if (editable()) {
      item.append(createIcon(block ? 'mdi:pencil-outline' : 'mdi:plus'));
      item.onclick = () => edit(row);
    }
  }

  function showCalendar() {
    drawCalendar ??= mountCalendar(calendar,{dayNames,lang,t,describe,temperature,format,tone,openDay,select});
    const row = drawCalendar(week,now,selected,selectedTime ?? now.time);
    detail.replaceChildren();
    showSlot(row);
  }

  function layout(show) {
    switcher.hidden = !show || !!editing;
    dayView.setAttribute('aria-pressed',String(!weekly));
    weekView.setAttribute('aria-pressed',String(weekly));
    calendar.hidden = !show || !weekly || !!editing;
    chart.hidden = !show || (weekly && !editing);
    chart.toggleAttribute('data-editing',editing === 'slot');
    detail.hidden = summary.hidden = !show;
    refresh.disabled = loading || !!editing;
  }

  function paint() {
    const followToday = !editing && selectedTime == null && selected === now?.day;
    now = localTime(zone);
    const entity = hass.states?.[id];
    const climate = hass.states?.[config.climate_entity];
    icon.icon = config.icon || 'mdi:calendar-clock';
    if (typeof hass.themes?.darkMode === 'boolean') card.style.colorScheme = hass.themes.darkMode ? 'dark' : 'light';
    text(name,config.name || entity?.attributes?.friendly_name || id || t('Planning','Schedule'));
    text(subtitle,t('Planning hebdomadaire','Weekly schedule'));
    setpoint.hidden = !config.climate_entity;
    if (!setpoint.hidden) {
      const target = climate?.attributes?.temperature;
      const value = !available(climate) ? '—' : climate.state === 'off' ? t('Arrêt','Off') : Number.isFinite(target) ? temp(target) : '—';
      setpoint.replaceChildren();
      text(node('span','caption',setpoint),t('Consigne','Setpoint'));
      text(node('strong',null,setpoint),value);
    }
    const show = available(entity) && !!data;
    layout(show);
    text(notice,!id ? t('Choisis une entité de planning.','Select a schedule entity.')
      : !available(entity) ? t('Planning indisponible','Schedule unavailable')
      : error ? t('Lecture impossible. Réessaie avec Actualiser.','Cannot read the schedule. Try refreshing.')
      : !data ? t('Chargement…','Loading…') : '');
    if (!show) return;
    if (selected == null || followToday) selected = now.day;
    // Keep the focused slot and the draft intact on thermostat-only updates.
    const key = [data,config,weekly,selected,selectedTime,now.day,Math.floor(now.time/60),!!editable(),entity];
    if (painted && key.every((field,i) => field === painted[i])) return;
    painted = key;
    paintSummary(week);
    if (editing) return;
    if (weekly) return showCalendar();
    drawWeek(week);
    showDay(week[selected]);
  }

  async function load() {
    if (disposed || editing || loading || !available(hass.states?.[id])) return;
    loading = true;
    error = false;
    paint();
    try { setData(await fetchSchedule(hass,id)); }
    catch { setData(undefined); error = true; }
    finally {
      loading = false;
      if (!disposed) paint();
    }
  }

  function edit(row) {
    if (!editable() || pending || loading) return;
    editing = row ? 'slot' : 'copy';
    painted = undefined;
    layout(true);
    detail.replaceChildren();
    const attr = hass.states?.[config.climate_entity]?.attributes;
    const bounds = {unit,min:attr?.min_temp ?? (unit === '°F' ? 45 : 10), max:attr?.max_temp ?? (unit === '°F' ? 95 : 35)};
    const panel = editSchedule(detail,{week:data.week,day:selected,row,dayNames,t,describe,bounds,zone,
      preview:draft => drawWeek(days.map(key => intervals(draft[key]))),
      cancel:() => { editing = false; painted = undefined; paint(); },
      submit:(draft,button,fields,message) => guardPin(host,button,async () => {
        if (pending || disposed || !editable() || !button.isConnected) return;
        pending = fields.disabled = true;
        const valid = () => !disposed && editable() && available(hass.states?.[id]) && button.isConnected;
        try {
          const saved = await saveSchedule(hass,id,data.source,draft,valid);
          if (!valid()) return;
          if (saved.conflict) {
            text(message,t('Planning modifié ailleurs. Annule puis actualise avant de réessayer.',
              'Schedule changed elsewhere. Cancel and refresh before retrying.'));
            return;
          }
          if (weekly && row) {
            const before = data.week[days[selected]], after = draft[days[selected]];
            const changed = row.block ? after[row.index] : after.find(block => !before.includes(block));
            selectedTime = changed && after.length >= before.length ? seconds(changed.from) : row.start;
          }
          setData(saved);
          editing = false;
          paint();
        } catch {
          if (!disposed) text(message,t('Enregistrement impossible. Vérifie le planning et tes droits.',
            'Could not save. Check the schedule and your permissions.'));
        } finally {
          pending = fields.disabled = false;
        }
      }),
    });
    panel.scrollIntoView({block:'nearest'});
  }

  function tick() {
    if (disposed) return;
    if (!document.hidden) paint();
    timer = setTimeout(tick,60000-Date.now()%60000+25);
  }
  function visible() { if (!document.hidden) { paint(); load(); } }
  document.addEventListener('visibilitychange',visible);
  tick();
  load();

  return {
    rawConfig,lang,zone,unit,user:hass.user,
    update(next,resolved) {
      const previous = hass.states?.[id];
      hass = next;
      if (config !== resolved) {
        calendar.replaceChildren();
        drawCalendar = undefined;
      }
      config = resolved;
      if (editing && !editable()) { editing = false; painted = undefined; }
      paint();
      if (previous !== hass.states?.[id]) load();
    },
    dispose() {
      disposed = true;
      clearTimeout(timer);
      document.removeEventListener('visibilitychange',visible);
    },
  };
}

export function renderSchedule(root,config,hass,rawConfig=config) {
  const view = views.get(root);
  const lang = language(hass);
  if (!view || view.rawConfig !== rawConfig || view.lang !== lang || view.zone !== hass.config?.time_zone
      || view.unit !== (hass.config?.unit_system?.temperature || '°C')
      || view.user?.id !== hass.user?.id || view.user?.is_admin !== hass.user?.is_admin) {
    view?.dispose();
    views.set(root,mount(root,config,rawConfig,hass));
  } else view.update(hass,config);
}

export function disposeSchedule(root) {
  views.get(root)?.dispose();
  views.delete(root);
}
