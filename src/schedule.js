import {node,text} from './card-dom.js';
import {createIcon} from './common.js';
import {numberFormatter} from './number-format.js';
import {guardPin} from './pin.js';
import {originBadge} from './heating-data.js';
import {scheduleStyles} from './schedule-styles.js';
import {editProfiles,editSchedule,updateProfileLabels} from './schedule-edit.js';
import {canEdit,clock,currentAndNext,dayLength,days,fetchSchedule,intervals,localTime,scheduledProfiles,profileTemperature,readProfiles,saveSchedule} from './schedule-data.js';

const views = new WeakMap();
export const names = [
  ['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'],
  ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
];
const toWidth = n => (n/dayLength*100)+'%';
export const tone = block => {
  const target = block?.data?.target;
  return !block ? 'gap' : typeof target === 'number' ? 'fixed'
    : Object.hasOwn(scheduledProfiles,target) ? target : 'custom';
};
const available = state => !!state && !['unknown','unavailable'].includes(state.state);
const language = hass => (hass.locale?.language || hass.language || 'en').startsWith('fr') ? 0 : 1;

// Keep the clock inside the scale, even at midnight. Only hide ticks it actually covers.
export function timeAxis() {
  const axis = node('span','axis');
  const ticks = [0,6,12,18,24].map(hour => {
    const tick = node('span','hour',axis);
    tick.style.left = toWidth(hour*3600);
    text(tick,hour+' h');
    return tick;
  });
  const badge = node('time','now',axis);
  badge.setAttribute('aria-current','time');
  const observer = new ResizeObserver(() => {
    const {left,right} = badge.getBoundingClientRect();
    for (const tick of ticks) {
      const box = tick.getBoundingClientRect();
      tick.style.visibility = !badge.hidden && box.left < right+5 && box.right > left-5 ? 'hidden' : '';
    }
  });
  return {
    axis,
    update(time) {
      badge.hidden = time == null;
      if (!badge.hidden) {
        axis.style.setProperty('--now',toWidth(time));
        text(badge,clock(time).slice(0,5));
      }
      observer.disconnect();
      observer.observe(axis);
    },
    dispose() { observer.disconnect(); },
  };
}

export function markTime(track,time) {
  node('span','marker',track).style.left = toWidth(time);
}

// This is a pointer shortcut. The day button still gives access to every slot
// from the keyboard, including intervals too narrow to hit on the scale.
export function drawSegment(track,row,key,description,open) {
  const part = node('span','segment',track);
  part.style.width = toWidth(row.end-row.start);
  part.dataset.tone = key;
  part.title = clock(row.start)+' – '+clock(row.end)+' · '+description;
  if (open) {
    part.classList.add('editable');
    part.onclick = event => {
      event.stopPropagation();
      open(row);
    };
  }
  return part;
}

function iconButton(parent,cls,icon,caption,click) {
  const btn = node('button','icon-button '+cls,parent);
  btn.append(createIcon('mdi:'+icon));
  btn.setAttribute('aria-label',caption);
  btn.title = caption;
  btn.onclick = click;
  return btn;
}

export function drawOrigin(badge,caption,pending,t) {
  const label = badge.firstElementChild || node('span','origin-label',badge);
  text(label,caption);
  const clock = label.nextElementSibling;
  if (!pending) return clock?.remove();
  if (clock) return;
  const indicator = node('span','confirmation',badge);
  indicator.title = t('En attente de confirmation du thermostat','Awaiting thermostat confirmation');
  indicator.setAttribute('role','img');
  indicator.setAttribute('aria-label',indicator.title);
  indicator.append(createIcon('mdi:clock-outline'));
}

export function scheduleError(parent,t,retry) {
  const error = node('div','read-error',parent);
  error.hidden = true;
  const message = node('span',null,error);
  message.setAttribute('role','status');
  text(message,t('Lecture du planning impossible.','Could not load the schedule.'));
  const button = node('button','retry',error);
  text(button,t('Réessayer','Retry'));
  button.onclick = retry;
  return error;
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
  let profileState, temperatures;
  const reading = key => profileTemperature(temperatures,config,key);
  const describe = block => {
    if (!block) return t('Hors plage','Outside schedule');
    const target = block.data?.target;
    if (typeof target === 'number') return temp(target);
    if (!Object.hasOwn(scheduledProfiles,target)) return String(target ?? t('Actif','Active'));
    const value = reading(target);
    return scheduledProfiles[target][lang] + (Number.isFinite(value) ? ' · '+temp(value) : '');
  };

  let data, week, selected, editing, pending, disposed, loading, timer, error, now, painted;
  let reloadAfterEdit = false;
  const profilesOnly = !!host.scheduleFocus?.profiles;
  const initialDay = host.scheduleFocus?.day;
  const style = node('style');
  text(style,scheduleStyles);
  const card = node('ha-card','schedule');
  card.classList.toggle('modal',!!host.closeSchedule);
  root.replaceChildren(style,card);
  const header = node('div','header',card);
  const icon = createIcon('mdi:calendar-clock');
  node('span','icon',header).append(icon);
  const title = node('div','title',header);
  const name = node('div','name',title);
  const subtitle = node('div','caption',title);
  subtitle.setAttribute('role','status');
  const setpoint = node('div','setpoint',header);
  if (host.closeSchedule) iconButton(header,'close','close',t('Fermer','Close'),host.closeSchedule);
  const body = host.closeSchedule ? node('div','modal-body',card) : card;
  const summary = node('div','summary',body);
  const current = node('div','current',summary);
  const upcoming = node('div','next',summary);
  const notice = node('div','notice',body);
  notice.setAttribute('role','status');
  const failure = scheduleError(body,t,() => load(true));
  const chart = node('div','week',body);
  const scale = timeAxis();
  chart.append(scale.axis);
  const tracks = days.map((key,i) => {
    const button = node('button','day',chart);
    button.setAttribute('aria-label',dayNames[i]);
    button.onclick = () => {
      selected = i;
      paint();
    };
    text(node('span','weekday',button),dayNames[i].slice(0,3));
    const track = node('span','track',button);
    return {button,track};
  });
  const detail = node('div','detail',body);
  const actions = host.closeSchedule ? node('fieldset','modal-actions',card) : null;

  function setData(next) {
    data = next;
    week = next && days.map(key => intervals(next.week[key]));
  }

  function drawTime() {
    const todayVisible = editing !== 'slot' || selected === now.day;
    scale.update(todayVisible ? now.time : null);
    chart.querySelector('.marker')?.remove();
    if (todayVisible) markTime(tracks[now.day].track,now.time);
  }

  function drawWeek(week) {
    const direct = !editing && slotsEditable();
    week.forEach((rows,i) => {
      const {button,track} = tracks[i];
      button.setAttribute('aria-pressed',String(i===selected));
      button.disabled = !!editing;
      button.toggleAttribute('data-today',i===now.day);
      track.replaceChildren();
      const open = direct ? row => {
        if (editing || loading || !slotsEditable()) return;
        selected = i;
        edit(row);
      } : null;
      for (const row of rows) drawSegment(track,row,tone(row.block),describe(row.block),open);
    });
    drawTime();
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

  const interactive = () => !host.preview && !host.editMode;
  const slotsEditable = () => interactive() && !!data?.source && canEdit(hass,id);
  // Profiles are values of a separate helper. HA checks the user's control
  // permission on input_text.set_value independently of schedule administration.
  const profilesAvailable = () => interactive() && unit === '°C' && !!config.profiles_entity && !!profileState;

  function showDay(rows) {
    if (actions?.childElementCount) {
      actions.replaceChildren();
      body.scrollTop = 0;
    }
    detail.replaceChildren();
    if (detail.hidden) return;
    const editSlots = slotsEditable(), showProfiles = profilesAvailable();
    const bar = node('div','bar',detail);
    if (rows) {
      const heading = node('div',null,bar);
      text(node('strong',null,heading),dayNames[selected]);
      if (!editSlots) text(node('span','caption',heading),t('Créneaux en lecture seule','Read-only time slots'));
    }
    if (editSlots || showProfiles) {
      const tools = node('div','day-tools',bar);
      if (showProfiles) {
        const label = t('Profils','Profiles');
        const settings = iconButton(tools,'profiles','tune-variant',label,() => editProfilesPanel());
        text(node('span',null,settings),label);
        settings.disabled = !temperatures;
      }
      if (editSlots && rows?.some(row => row.block)) iconButton(tools,'copy','content-copy',t('Copier la journée','Copy day'),() => edit());
    }
    for (const row of rows ?? []) {
      const {start,end,block} = row;
      const item = node(editSlots ? 'button' : 'div','slot',detail);
      item.dataset.tone = tone(block);
      if (now.day === selected && start<=now.time && end>now.time) item.setAttribute('aria-current','time');
      node('span','dot',item);
      text(node('span','hours',item),clock(start)+' – '+clock(end));
      text(node('span','profile',item),describe(block));
      if (editSlots) {
        item.append(createIcon(block ? 'mdi:pencil-outline' : 'mdi:plus'));
        item.onclick = () => edit(row);
      }
    }
  }

  function paint(slot) {
    const followToday = !editing && selected === now?.day;
    now = localTime(zone);
    const entity = hass.states?.[id];
    const climate = hass.states?.[config.climate_entity];
    icon.icon = config.icon || 'mdi:calendar-clock';
    if (typeof hass.themes?.darkMode === 'boolean') card.style.colorScheme = hass.themes.darkMode ? 'dark' : 'light';
    text(name,config.name || entity?.attributes?.friendly_name || id || t('Planning','Schedule'));
    const showOrigin = !profilesOnly && !!config.climate_entity && !!config.order_entity;
    subtitle.classList.toggle('origin',showOrigin);
    if (showOrigin) {
      const badge = originBadge({entity:config.climate_entity,order_entity:config.order_entity,
        automation_entity:config.automation_entity},hass.states ?? {},lang);
      const caption = badge?.caption || t('Origine indisponible','Source unavailable');
      drawOrigin(subtitle,caption,badge?.pending,t);
      subtitle.dataset.tone = badge?.tone || '';
      subtitle.title = t('Origine de la consigne','Setpoint source')+' · '+caption;
    } else {
      text(subtitle,profilesOnly ? t('Profils de chauffage','Heating profiles') : t('Planning hebdomadaire','Weekly schedule'));
      delete subtitle.dataset.tone;
      subtitle.removeAttribute('title');
    }
    setpoint.hidden = !config.climate_entity;
    if (!setpoint.hidden) {
      const target = climate?.attributes?.temperature;
      const value = !available(climate) ? '—' : climate.state === 'off' ? t('Arrêt','Off') : Number.isFinite(target) ? temp(target) : '—';
      setpoint.replaceChildren();
      text(node('span','caption',setpoint),t('Consigne','Setpoint'));
      text(node('strong',null,setpoint),value);
    }
    const helper = hass.states?.[config.profiles_entity];
    if (profileState !== helper) {
      profileState = helper;
      temperatures = unit === '°C' ? readProfiles(helper?.state) : null;
      if (editing === 'slot') updateProfileLabels(detail,reading,temp);
    }
    if (profilesOnly) {
      chart.hidden = summary.hidden = true;
      if (!editing && profilesAvailable() && temperatures) editProfilesPanel();
      text(notice,editing ? '' : t('Profils indisponibles','Profiles unavailable'));
      return;
    }
    const show = available(entity) && !!data;
    chart.toggleAttribute('data-editing',editing === 'slot');
    chart.hidden = !show || editing === 'profiles';
    summary.hidden = !show;
    detail.hidden = !show && !profilesAvailable() && editing !== 'profiles';
    if (actions) actions.hidden = detail.hidden;
    failure.hidden = !error || !!editing || !available(entity);
    text(notice,!id ? t('Choisis une entité de planning.','Select a schedule entity.')
      : !available(entity) ? t('Planning indisponible','Schedule unavailable')
      : error ? ''
      : !data ? t('Chargement…','Loading…')
      : config.profiles_entity && !temperatures ? t('Profils indisponibles. Valeurs de secours affichées.',
        'Profiles unavailable. Showing fallback values.') : '');
    if (selected == null || slot) selected = days[initialDay] ? initialDay : now.day;
    else if (followToday) selected = now.day;
    // Keep the focused slot and the draft intact on thermostat-only updates.
    const key = [data,config,selected,now.day,Math.floor(now.time/60),slotsEditable(),profilesAvailable(),entity,helper];
    if (painted && key.every((field,i) => field === painted[i])) return;
    painted = key;
    if (show) paintSummary(week);
    if (editing) {
      if (!chart.hidden) drawTime();
      return;
    }
    if (slot && show && slotsEditable()) {
      // The overview may be stale. Use the freshly loaded row, never its old array index.
      const match = week[selected].find(row => row.start === slot.start && row.end === slot.end &&
        !!row.block === !!slot.block && row.block?.data?.target === slot.block?.data?.target);
      if (match) return edit(match);
      text(notice,t('Planning modifié depuis l’affichage. Choisis un créneau.',
        'The schedule has changed. Choose a time slot.'));
    }
    if (show) drawWeek(week);
    showDay(show ? week[selected] : undefined);
  }

  async function load(syncOverview = false) {
    if (profilesOnly || disposed || loading || !available(hass.states?.[id])) return;
    if (editing) {
      reloadAfterEdit = true;
      return;
    }
    const slot = host.scheduleFocus?.slot;
    loading = true;
    error = false;
    reloadAfterEdit = false;
    paint();
    try { setData(await fetchSchedule(hass,id)); }
    catch { setData(undefined); error = true; }
    finally {
      loading = false;
      if (!disposed) {
        if (slot && !error) delete host.scheduleFocus.slot;
        if (syncOverview && !error) host.onWeekChange?.(week);
        paint(slot);
      }
    }
  }

  function cancelEdit() {
    if (profilesOnly) return host.closeSchedule();
    editing = false;
    painted = undefined;
    if (reloadAfterEdit) {
      setData(undefined);
      paint();
      return load(true);
    }
    paint();
  }

  function editProfilesPanel() {
    if (!profilesAvailable() || pending || !temperatures) return;
    const entity_id = config.profiles_entity;
    const {state,attributes} = profileState;
    editing = 'profiles';
    detail.replaceChildren();
    if (!profilesOnly) paint();
    const panel = editProfiles(detail,{data:temperatures,attributes,reading,t,actions,cancel:cancelEdit,
      submit:(value,button,fields,message) => guardPin(host,button,async () => {
        if (pending || disposed || !interactive() || !button.isConnected) return;
        if (!profilesAvailable() || config.profiles_entity !== entity_id || hass.states?.[entity_id]?.state !== state) {
          text(message,t('Profils modifiés ailleurs. Annule puis rouvre les profils.',
            'Profiles changed elsewhere. Cancel and reopen profiles.'));
          return;
        }
        pending = fields.disabled = true;
        if (actions) actions.disabled = true;
        try {
          await hass.callService('input_text','set_value',{entity_id,value});
          if (!disposed) cancelEdit();
        } catch {
          if (!disposed) text(message,t('Enregistrement impossible. Vérifie l’assistant Texte et tes droits.',
            'Cannot save. Check the text helper and permissions.'));
        } finally {
          pending = fields.disabled = false;
          if (actions) actions.disabled = false;
        }
      }),
    });
    if (actions) body.scrollTop = 0;
    else panel.scrollIntoView({block:'nearest'});
  }

  function edit(row) {
    if (!slotsEditable() || pending || loading) return;
    editing = row ? 'slot' : 'copy';
    painted = undefined;
    chart.toggleAttribute('data-editing',!!row);
    detail.replaceChildren();
    const attr = hass.states?.[config.climate_entity]?.attributes;
    const bounds = {unit,min:attr?.min_temp ?? (unit === '°F' ? 45 : 10), max:attr?.max_temp ?? (unit === '°F' ? 95 : 35),
      step:attr?.target_temp_step > 0 ? Number(attr.target_temp_step) : unit === '°F' ? 1 : 0.5, current:attr?.temperature};
    const panel = editSchedule(detail,{week:data.week,day:selected,row,dayNames,t,reading,temp,bounds,zone,actions,
      preview:draft => drawWeek(days.map(key => intervals(draft[key]))),
      cancel:cancelEdit,
      submit:(draft,button,fields,message) => guardPin(host,button,async () => {
        if (pending || disposed || !slotsEditable() || !button.isConnected) return;
        const setPending = value => {
          pending = fields.disabled = value;
          if (actions) actions.disabled = value;
        };
        setPending(true);
        const valid = () => !disposed && slotsEditable() && available(hass.states?.[id]) && button.isConnected;
        try {
          const saved = await saveSchedule(hass,id,data.source,draft,valid);
          if (!valid()) return;
          if (saved.conflict) {
            reloadAfterEdit = true;
            host.onWeekConflict?.();
            text(message,t('Planning modifié ailleurs. Annule pour charger la dernière version.',
              'Schedule changed elsewhere. Cancel to load the latest version.'));
            return;
          }
          setData(saved);
          reloadAfterEdit = false;
          host.onWeekChange?.(week);
          editing = false;
          paint();
        } catch {
          if (!disposed) text(message,t('Enregistrement impossible. Vérifie le planning et tes droits.',
            'Could not save. Check the schedule and your permissions.'));
        } finally {
          setPending(false);
        }
      }),
    });
    if (actions) {
      // Reveal the form on short screens without scrolling the dashboard.
      body.scrollTop = Math.max(0,body.scrollHeight - Math.max(body.clientHeight,detail.offsetHeight));
    } else panel.scrollIntoView({block:'nearest'});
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
      config = resolved;
      if (editing && (editing === 'profiles' ? !interactive() : !slotsEditable())) {
        editing = false;
        painted = undefined;
        if (profilesOnly) return host.closeSchedule();
      }
      paint();
      if (previous !== hass.states?.[id]) load();
    },
    dispose() {
      disposed = true;
      scale.dispose();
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
