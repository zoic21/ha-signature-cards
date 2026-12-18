import {formatMeasurement} from './number-format.js';
import {roomMeasurementClasses} from './cards.js';
import {entitySelect} from './entity-select.js';
import { node as elt, text, secondaryText } from './card-dom.js';
import {mediaPosition, mediaClock, watchPlayback} from './media-time.js';
import {bindActions, updateArtwork, createIcon, formatState, runAction} from './common.js';
import {applyIconContrast, applyIndicatorStyle, numericValue, resolveAccent} from './appearance.js';
import {collectEntityIds, makeAlertBadge, applyAlertTint} from './alerts.js';
import {mountControls} from './compact-controls.js';
import {matchesVisibility} from './visibility.js';
import {stateParts, readSecondary, subButtonReading} from './value.js';
import {dayStart, getDailyChanges, statisticResult, statisticSpec} from './panel-statistics.js';
import {tileStyles} from './tiles-style.js';
import {adaptiveMediaStyles} from './adaptive-media-styles.js';

const views = new WeakMap();
const emphasis = /\*\*(.+?)\*\*/g;
const more = {action:'more-info'};
const none = {action:'none'};
const yes = value => value === true || value === 'true';
const isOff = state => ['off','idle','standby','closed','unknown','unavailable'].includes(state);
const fixedMediaRow = mode => mode === 'tv' || mode === 'amplifier';
const validEntity = id => typeof id === 'string' && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(id);

function actions(e, v, entity, options, fallback) {
  const tap = options?.tap_action ?? fallback;
  e.disabled = (!tap || tap.action === 'none') && !options?.hold_action && !options?.double_tap_action;
  bindActions(e, v.hass, v.root.host, entity, {...options, tap_action:tap || none});
}

export function tileButtons(config) {
  return (config.sub_buttons ?? []).flatMap((button,index) =>
    button ? [{...button,entity:roomMeasurementKey(button) ? button.entity : button.entity || config.entity,index:index+1}] : []);
}
function cssToken(button, token) { return String(button?.css_class || '').split(/\s+/).includes(token); }
const roomMeasurementKeys = Object.keys(roomMeasurementClasses);

export function roomMeasurementKey(button) {
  return roomMeasurementKeys.find(key => cssToken(button,roomMeasurementClasses[key]));
}

export function roomMeasurementEntity(config, key) {
  return tileButtons(config).find(button => cssToken(button,roomMeasurementClasses[key]))?.entity;
}

export function roomPlan(config, hass) {
  const configured = tileButtons(config);
  const buttons = configured.filter(b => matchesVisibility(hass,b.visibility,b.entity));
  const illustrated = !!(config.illustration || config.image);
  function measure(key) {
    const cls = roomMeasurementClasses[key];
    const button = buttons.find(item => cssToken(item,cls));
    const entity = button?.entity;
    return entity && button?.show_state !== false
      ? {...button, entity, label:'', cls} : null;
  }
  const temp = measure('temperature_entity');
  const humid = illustrated ? null : measure('humidity_entity');
  const hasTemperature = configured.some(button => cssToken(button,'room-temperature'));
  const showState = config.state != null || (config.entity && (config.show_state ?? !hasTemperature));
  const state = showState && config.show_state !== false ? {...config, label:'', cls:'state', icon:null} : null;
  return {illustrated, metrics:state ? [state] : [temp,humid].filter(Boolean), buttons:buttons.filter(b => !roomMeasurementKey(b))};
}
export function panelMetrics(config, hass) {
  const items = [];
  if (config.show_state !== false && (config.entity || config.state != null)) {
    const name = config.name ?? hass.states[config.entity]?.attributes.friendly_name;
    const showLabel = config.show_name !== false &&
      (config.variant === 'strip' || (config.title && config.title !== name));
    items.push({...config, label:showLabel ? name : '',
      icon:config.metric_icon, primary:true, slot:1, tap_action:config.value_tap_action});
  }
  for (const [i, spec] of (Array.isArray(config.information) ? config.information : []).entries()) {
    if (spec && typeof spec === 'object' && (spec.enabled == null || yes(spec.enabled))
        && matchesVisibility(hass,spec.visibility,spec.entity)) items.push({...spec,label:spec.name,slot:i+2});
    if (items.filter(item => !item.primary).length === 2) break;
  }
  return items;
}

export function mediaReading(hass, config) {
  const state = hass.states[config.entity], a = state?.attributes || {};
  if (fixedMediaRow(config.media_layout)) {
    // A receiver can be on with just a source, even when playback is idle.
    const active = !!state && (!isOff(state.state) || (config.media_layout === 'amplifier' && state.state === 'idle'));
    const channel = config.media_layout === 'tv' && active &&
      (a.media_title || a.media_channel || a.app_name || readSecondary(hass,config.secondary,config.entity).text);
    const title = active && (config.state || channel || a.source);
    return {active,title:title || formatState(hass,config.entity),detail:''};
  }
  const active = ['playing','paused','buffering'].includes(state?.state)
    || (state?.state === 'on' && a.media_title && a.media_title !== a.source);
  const title = config.state ?? (active && (a.media_title || a.app_name) || formatState(hass,config.entity));
  const extras = [active && (a.media_artist || a.media_series_title),
    active && config.media_layout === 'adaptive' && a.media_album_name,
    a.source, readSecondary(hass, config.secondary, config.entity).text];
  const seen = new Set([String(title).trim().toLowerCase()]);
  const detail = extras.flatMap(value => value ? String(value).split('·') : []).map(s => s.trim()).filter(s => {
    const key = s.toLowerCase();
    if (!s || seen.has(key)) return false;
    seen.add(key); return true;
  }).join(' · ');
  return {active:!!active, title, detail};
}

function createView(root) {
  const style = elt('style'); style.textContent = tileStyles;
  const card = elt('ha-card'), surface = elt('button','surface',card), body = elt('div','body',card);
  const header = elt('div','header',body), glyph = elt('div','glyph',header);
  const headingText = elt('div','heading-text',header), name = elt('div','name',headingText);
  const subtitle = elt('span','subtitle',headingText);
  const titleDetail = elt('span','title-detail',header);
  const metrics = elt('div','metrics',body), detail = elt('button','detail',body);
  const artwork = elt('div','art',body), artInner = elt('div','art-inner',artwork), artButton = elt('button','art-trigger',artwork);
  const badges = elt('div','badges',header), alert = elt('div','alert',body);
  const footer = elt('div','footer',card), commands = elt('div','commands',footer), native = elt('div','native',footer);
  const progress = elt('div','progress',card), elapsed = elt('span','elapsed',progress), bar = elt('progress','',progress), total = elt('span','total',progress);
  const v = {root,style,card,surface,body,header,glyph,headingText,name,subtitle,titleDetail,metrics,detail,artwork,artInner,artButton,badges,alert,
    footer,commands,native,progress,elapsed,bar,total,rows:new Map(),subs:new Map()};
  root.replaceChildren(style,card); views.set(root,v); return v;
}

function view(root, config, hass, layout) {
  let v = views.get(root);
  if (!v || v.card.parentNode !== root) { disposeTiles(root); v = createView(root); }
  v.config = config; v.hass = hass;
  const c = v.card;
  c.className = layout;
  c.classList.toggle('multiline',!!config.multiline);
  c.classList.toggle('no-hover',config.hover === false);
  c.style.setProperty('--accent',resolveAccent(config.color));
  const border = resolveAccent(config.border_color,'');
  c.style.boxShadow = border ? 'inset 0 0 0 2px ' + border : '';
  let background = '';
  if (yes(config.color_background)) background = 'color-mix(in srgb,var(--accent) 16%,var(--surface))';
  c.style.setProperty('--base-background',background || 'var(--surface)');
  c.style.backgroundColor = 'var(--base-background)';
  const ids = collectEntityIds(config), badge = makeAlertBadge(hass,config,ids);
  v.alert.replaceChildren(...badge ? [badge] : []);
  v.badges.classList.toggle('with-alert',!!badge);
  applyAlertTint(c,hass,config,ids);
  actions(v.surface,v,config.entity,config,validEntity(config.entity) ? more : none);
  v.surface.setAttribute('aria-label',config.title || config.name || hass.states[config.entity]?.attributes.friendly_name || config.entity || 'Signature');
  return v;
}

function header(v, title, glyph, subtitle) {
  const {config:c,hass} = v;
  text(v.name,title);
  text(v.subtitle,subtitle);
  v.subtitle.hidden = !subtitle;
  v.headingText.classList.toggle('has-subtitle',!!subtitle);
  v.headingText.classList.toggle('inline-subtitle',!!subtitle && c.subtitle_position === 'inline');
  text(v.titleDetail,c.title_detail ?? '');
  v.titleDetail.hidden = !c.title_detail;
  v.glyph.hidden = !glyph;
  if (glyph) {
    updateArtwork(v.glyph,hass,c.entity,{icon:c.icon});
    applyIndicatorStyle(v.glyph,c,hass,c.entity);
  }
  v.header.hidden = !title && !subtitle && !glyph && v.badges.hidden;
}
function scaledArt(v, options, visible) {
  const {hass,config:c} = v;
  if (visible) {
    const artwork = updateArtwork(v.artInner,hass,c.entity,options);
    visible = artwork?.dataset.artwork && artwork.dataset.artwork !== 'empty';
  }
  v.artwork.hidden = !visible;
  v.body.classList.toggle('has-art',!!visible);
  const ratio = numericValue(options?.illustration?.width_ratio);
  v.card.style.setProperty('--art-ratio',ratio > 0 && ratio <= 1 ? ratio : 1);
  const parent = visible ? v.body : v.header;
  if (v.badges.parentNode !== parent) parent.append(v.badges);
  return !!visible;
}

function newMetric(item) {
  const el = elt('div','metric');
  const label = elt('div','label',el), value = elt('button','value',el), glyph = elt('span','metric-icon',value);
  const reading = item.cls === 'room-temperature' ? elt('span','temperature-reading',value) : value;
  const number = elt('span','number',reading), unit = elt('span','unit',reading), detail = elt('button','detail',el);
  const inline = elt('div','inline-commands',el);
  return {el,label,value,glyph,number,unit,detail,inline};
}
function customReading(input, unit) {
  const raw = String(input ?? '').trim();
  if (unit) return {value:raw, unit};
  const match = raw.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);
  return match ? {value:match[1].trim(), unit:match[2]} : {value:raw, unit:''};
}
function formatStatistic(hass, spec, raw) {
  if (raw === null) return {value:'—', unit:''};
  const [first, second] = spec.statistic_ids ?? [];
  const singleSource = !second && !spec.subtract_statistic_ids?.length && (spec.operation ?? 'sum') === 'sum'
    && (spec.factor ?? 1) === 1;
  const value = formatMeasurement(hass, raw, singleSource ? first : undefined, 2);
  return {value,unit:spec.unit || ''};
}
function paintMetric(row, v, item, changes) {
  const {hass} = v;
  let reading;
  if (item.statistics) reading = formatStatistic(hass,item.statistics,statisticResult(statisticSpec(item.statistics),changes));
  else reading = item.state != null ? customReading(item.state,item.unit) : stateParts(hass,item.entity,item.attribute);
  const unit = item.unit ?? reading.unit;
  let suffix = unit;
  if (item.cls === 'room-temperature') {
    // Keep the separator HA chose for this locale inside the smaller unit span.
    const formatted = reading.text ?? item.state;
    if (unit) {
      const hasFormattedUnit = typeof formatted === 'string' && formatted.startsWith(reading.value) && formatted.endsWith(unit);
      suffix = hasFormattedUnit ? formatted.slice(reading.value.length) : ' ' + unit;
    }
    row.el.classList.toggle('text-reading', !/^[+\-−]?\d+(?:[.,]\d+)?$/.test(reading.value));
  }
  text(row.number,reading.value); text(row.unit,suffix); row.unit.hidden = !suffix;
  const infoAction = item.tap_action ?? (validEntity(item.entity) ? more : none);
  actions(row.value,v,item.entity,{...item,tap_action:infoAction,hold_action:item.hold_action ?? (validEntity(item.entity) ? more : none)},infoAction);
  row.value.setAttribute('aria-label',[item.label,reading.value,unit].filter(Boolean).join(' '));
  const secondary = readSecondary(hass,item.secondary,item.entity);
  if (item.secondary_statistics && item.statistics) {
    const parts = formatStatistic(hass,item.secondary_statistics,statisticResult(statisticSpec(item.secondary_statistics),row.secondaryValid ? changes : null));
    secondary.text = [parts.value,parts.unit].filter(Boolean).join(' ');
  }
  secondaryText(row.detail,secondary.text,v.config.secondary_bold,emphasis);
  row.detail.hidden = !secondary.text;
  actions(row.detail,v,secondary.entity || item.entity,{},secondary.entity ? more : infoAction);
  if (item.index) { row.value.dataset.pinIndex = item.index; row.detail.dataset.pinIndex = item.index; }
  else { delete row.value.dataset.pinIndex; delete row.detail.dataset.pinIndex; }
}
function updateMetric(row, v, item) {
  const {hass} = v;
  row.el.className = 'metric ' + (item.cls || '');
  text(row.label,item.label); row.label.hidden = !item.label;
  row.glyph.hidden = !item.icon;
  if (item.icon) {
    if (row.glyph._icon !== item.icon) { row.glyph._icon = item.icon; row.glyph.replaceChildren(createIcon(item.icon)); }
    applyIndicatorStyle(row.glyph,{...item,show_background:false},hass,item.entity);
  }
  row.item = item;
  if (!item.statistics) { row.request = null; paintMetric(row,v,item,null); return; }
  const main = statisticSpec(item.statistics), extra = statisticSpec(item.secondary_statistics);
  if (!main) { row.request = null; paintMetric(row,v,item,null); return; }
  const zone = item.statistics.time_zone || hass.config?.time_zone || 'UTC';
  const combined = [...new Set([...main.ids,...(extra?.ids || [])])];
  row.secondaryValid = !!extra && combined.length <= 16 && (!item.secondary_statistics.time_zone || item.secondary_statistics.time_zone === zone);
  const ids = row.secondaryValid ? combined : main.ids;
  const now = Date.now();
  let start;
  try { start = dayStart(now,zone); } catch { row.request = null; paintMetric(row,v,item,null); return; }
  const key = JSON.stringify([hass.user?.id,zone,start,ids]);
  const connection = hass.connection || hass;
  if (row.statisticsKey !== key || row.connection !== connection) {
    row.statisticsKey = key; row.connection = connection; row.changes = null; row.request = null;
  }
  if (!v.statisticsVisible || document.hidden) { paintMetric(row,v,item,row.changes); return; }
  const request = getDailyChanges(hass,ids,zone,now);
  if (row.request !== request) {
    row.request = request;
    request.then(changes => {
      if (row.request !== request || !row.el.isConnected || views.get(v.root) !== v) return;
      if (dayStart(Date.now(),zone) !== start) { updateMetric(row,v,row.item); return; }
      row.changes = changes;
      paintMetric(row,v,row.item,changes);
    });
  }
  paintMetric(row,v,item,row.changes);
}

// External statistics have no entity state to wake the card. Only visible
// panels with a valid statistic need a timer, shared by all their metric rows.
function syncStatisticClock(v) {
  const enabled = [...v.rows.values()].some(row => statisticSpec(row.item?.statistics));
  if (enabled === !!v.refreshStatistics) return;
  if (!enabled) { stopStatisticClock(v); return; }
  v.refreshStatistics = () => {
    clearTimeout(v.statisticsTimer);
    if (!v.statisticsVisible || document.hidden) return;
    for (const row of v.rows.values()) {
      if (row.item.statistics) updateMetric(row,v,row.item);
    }
    v.statisticsTimer = setTimeout(v.refreshStatistics,60000 - Date.now() % 60000 + 10);
  };
  document.addEventListener('visibilitychange',v.refreshStatistics);
  const observer = new IntersectionObserver(entries => {
    if (v.statisticsObserver !== observer) return;
    const {intersectionRect} = entries.at(-1);
    const visible = intersectionRect.width > 0 && intersectionRect.height > 0;
    if (v.statisticsVisible === visible) return;
    v.statisticsVisible = visible;
    v.refreshStatistics();
  }, {threshold:Number.EPSILON});
  v.statisticsObserver = observer;
  observer.observe(v.card);
}

function stopStatisticClock(v) {
  clearTimeout(v.statisticsTimer);
  v.statisticsObserver?.disconnect();
  v.statisticsObserver = null;
  v.statisticsVisible = false;
  if (v.refreshStatistics) document.removeEventListener('visibilitychange',v.refreshStatistics);
  v.refreshStatistics = null;
}

// Reordering only changed siblings keeps focused controls in their existing DOM.
function place(parent, child, index) {
  if (parent.children[index] !== child) parent.insertBefore(child,parent.children[index] || null);
}
function updateMetrics(v, items) {
  const keep = new Set();
  items.forEach((item,index) => {
    const key = item.slot ?? item.cls ?? index;
    keep.add(key);
    let row = v.rows.get(key);
    if (!row) v.rows.set(key,row = newMetric(item));
    place(v.metrics,row.el,index);
    updateMetric(row,v,item);
  });
  for (const [key,row] of v.rows) if (!keep.has(key)) {
    row.request = null; row.el.remove(); v.rows.delete(key);
  }
  syncStatisticClock(v);
  v.metrics.hidden = items.length === 0;
}
function createSub(v, item) {
  const selector = item.type === 'select';
  if (selector) {
    return {...entitySelect(v.root.host),selector};
  }
  const el = elt('button','sub'), glyph = elt('span','glyph',el), caption = elt('span','caption',el);
  return {el,glyph,caption,selector:false};
}
function updateSub(entry, v, item) {
  const {hass} = v, e = entry.el, state = hass.states[item.entity];
  const name = item.name ?? state?.attributes.friendly_name ?? item.entity ?? '';
  const isDisabled = item.disabled != null && item.disabled !== false && item.disabled !== 'false';
  entry.item = item;
  e.dataset.classes = item.css_class || '';
  e.dataset.pinIndex = item.index;
  e.setAttribute('aria-label',name || 'Commande');
  e.title = name;
  if (entry.selector) {
    entry.update(hass,item.entity,name,isDisabled,item);
    e.classList.toggle('flat',item.show_background === false);
    return;
  }
  const checked = item.active == null ? !!state && !isOff(state.state) : yes(item.active);
  const badge = item.type === 'badge' || cssToken(item,'room-status');
  const role = item.type === 'switch' ? 'switch' : 'button';
  e.className = ['sub',item.type || '',checked ? 'active' : ''].join(' ');
  e.classList.toggle('flat',item.show_background === false);
  e.setAttribute('role',role);
  if (role === 'switch') e.setAttribute('aria-checked',String(checked)); else e.removeAttribute('aria-checked');
  const label = [];
  if (!badge && (item.show_name || item.name && item.show_name !== false || item.type === 'command')) label.push(name);
  if (!badge && (item.show_state || item.attribute)) label.push(subButtonReading(hass,item.entity,item));
  text(entry.caption,label.join(' ')); entry.caption.hidden = !label.length;
  entry.glyph.hidden = item.show_icon === false;
  updateArtwork(entry.glyph,hass,item.entity,{icon:item.icon});
  const autoColor = checked && state?.attributes?.rgb_color;
  const rgb = Array.isArray(autoColor) && autoColor.length === 3 && autoColor.every(Number.isFinite) ? 'rgb(' + autoColor.join(',') + ')' : undefined;
  const accent = item.color || rgb || (checked ? v.config.color : 'var(--secondary-text-color)');
  e.style.setProperty('--accent',resolveAccent(accent));
  applyIndicatorStyle(entry.glyph,{...item,color:accent,show_background:!badge && item.show_background !== false},hass,item.entity);
  const roomLight = v.card.classList.contains('room') && item.entity?.startsWith('light.') && state?.state === 'on';
  applyIconContrast(entry.glyph, roomLight && !!rgb, hass.themes?.darkMode, item.icon_outline_color);
  const fallback = role === 'switch' ? {action:'toggle'} : validEntity(item.entity) ? more : none;
  actions(e,v,item.entity,item,fallback);
  if (isDisabled) e.disabled = true;
  e.dataset.disabled = String(isDisabled);
  // A delayed double tap/hold must not outlive a disable that arrives from HA.
  if (isDisabled) bindActions(e,hass,v.root.host,item.entity,{tap_action:none,hold_action:none,double_tap_action:none});
}
function updateButtons(v, buttons, where) {
  const keep = new Set(), counts = new Map();
  for (const item of buttons) {
    const target = where(item,counts);
    if (!target) continue;
    const key = item.index;
    keep.add(key);
    let entry = v.subs.get(key);
    const selector = item.type === 'select';
    if (!entry || entry.selector !== selector) {
      entry?.el.remove(); entry = createSub(v,item); v.subs.set(key,entry);
    }
    const index = counts.get(target) || 0;
    place(target,entry.el,index);
    updateSub(entry,v,item);
    counts.set(target,index + 1);
  }
  for (const [k,r] of v.subs) if (!keep.has(k)) { r.el.remove(); v.subs.delete(k); }
  v.commands.hidden = !counts.get(v.commands);
  v.badges.hidden = !counts.get(v.badges);
  return counts;
}
function updateNative(v, media) {
  const c = v.config;
  const adaptive = media && (c.media_layout === 'adaptive' || fixedMediaRow(c.media_layout));
  const key = media ? JSON.stringify([c.entity,c.hide,adaptive]) : '';
  let hide = c.hide;
  if (c.media_layout === 'tv') hide = {...hide,volume_button:true};
  if (c.media_layout === 'amplifier') hide = {...hide,previous_button:true,play_pause_button:true,next_button:true,
    volume_button:!v.mediaActive || hide?.volume_button};
  const options = {entity:c.entity,controls:'media',hide,adaptiveMedia:adaptive,mediaActive:v.mediaActive};
  if (v.controlKey !== key) {
    v.nativeControls?.dispose(); v.nativeControls = null;
    v.native.replaceChildren(); v.controlKey = key;
    if (adaptive && !v.hasMediaStyles) {
      v.style.textContent += adaptiveMediaStyles();
      v.hasMediaStyles = true;
    }
    if (media) v.nativeControls = mountControls(v.native,options,v.root.host);
  }
  v.nativeControls?.update(v.hass,options);
  if (!media) v.native.hidden = true;
}
function progress(v, media) {
  const c = v.config;
  const canPlay = media && ['aligned','adaptive'].includes(c.media_layout) && c.media_progress === true && v.mediaActive;
  const playback = canPlay ? mediaPosition(v.hass.states[c.entity]) : null;
  const pos = playback?.duration != null ? playback : null;
  const value = !media ? numericValue(c.progress?.value) : null;
  v.progress.hidden = !pos && value === null;
  v.elapsed.hidden = v.total.hidden = !pos;
  if (pos) {
    text(v.elapsed,mediaClock(pos.position)); text(v.total,mediaClock(pos.duration));
    v.bar.max = Math.max(1,pos.duration); v.bar.value = pos.position;
    v.bar.setAttribute('aria-label',mediaClock(pos.position) + ' / ' + mediaClock(pos.duration));
  } else if (value !== null) {
    v.bar.max = 100; v.bar.value = Math.max(0,Math.min(100,value));
    v.bar.setAttribute('aria-label',v.bar.value + ' %');
  }
  v.bar.style.accentColor = resolveAccent(c.progress?.color,'var(--accent)');
  if (pos?.ticking) v.stopPlayback ??= watchPlayback(v.progress, () => progress(v,true));
  else if (v.stopPlayback) { v.stopPlayback(); v.stopPlayback = null; }
}

export function renderRoom(root, config, hass) {
  const v = view(root,config,hass,'room'), plan = roomPlan(config,hass);
  const columns = Math.max(1,Math.min(6,Math.round(numericValue(config.room_control_columns) ?? 4)));
  v.card.style.setProperty('--columns',columns);
  v.card.classList.toggle('illustrated',plan.illustrated);
  scaledArt(v,config,plan.illustrated && !!(config.illustration || config.image));
  v.artButton.hidden = true;
  updateMetrics(v,plan.metrics);
  const details = readSecondary(hass, config.secondary, config.entity);
  secondaryText(v.detail,details.text,config.secondary_bold,emphasis);
  v.detail.hidden = !details.text;
  actions(v.detail,v,details.entity,{},details.entity ? more : none);
  const inHeader = config.room_measures_position === 'header' && !plan.illustrated && !details.text && !plan.metrics.some(m => m.cls === 'state');
  v.metrics.classList.toggle('in-header',inHeader);
  v.header.classList.toggle('with-metrics',inHeader);
  const counts = updateButtons(v,plan.buttons,item => item.type === 'badge' || cssToken(item,'room-status') ? v.badges : v.commands);
  const rows = Math.ceil((counts.get(v.commands) || 0) / columns);
  v.commands.classList.toggle('multi-row',rows > 1);
  const extra = Math.max(0, rows - (inHeader ? 2 : 1)) * 48;
  v.card.style.minHeight = plan.illustrated
    ? 'calc(max(148px,var(--art) + 68px) + ' + extra + 'px)' : ((details.text ? 180 : 156) + extra) + 'px';
  v.footer.classList.add('divider');
  v.footer.hidden = v.commands.hidden;
  header(v, config.name ?? hass.states[config.entity]?.attributes.friendly_name ?? '', !plan.illustrated && config.show_icon !== false);
  updateNative(v,false); progress(v,false);
}

export function renderPanel(root, config, hass) {
  const v = view(root,config,hass,'panel'), media = config.entity?.startsWith('media_player.');
  const variant = !media && config.variant === 'strip' ? 'strip' : 'classic';
  v.card.classList.add(variant);
  v.card.classList.toggle('room-banner',!media && config.variant === 'room_header');
  if (!media && variant === 'classic' && config.title_size === 'large') v.card.classList.add('large-title');
  v.card.classList.toggle('muted',config.muted === true);
  v.card.style.minHeight = '';
  v.card.classList.toggle('media',!!media);
  v.detail.hidden = true;
  v.header.classList.remove('with-metrics'); v.metrics.classList.remove('in-header');
  v.footer.classList.remove('divider');
  let artOptions = config;
  let metricItems;
  if (media) {
    const fixed = fixedMediaRow(config.media_layout);
    const mode = fixed || ['expanded','aligned','adaptive'].includes(config.media_layout) ? config.media_layout : 'classic';
    v.card.classList.add(mode);
    if (fixed) v.card.classList.add('adaptive');
    const info = mediaReading(hass,config);
    v.mediaActive = info.active;
    const compact = fixed || (mode === 'adaptive' && !info.active);
    v.card.classList.toggle('media-idle',compact);
    const picture = hass.states[config.entity]?.attributes.entity_picture;
    const usePicture = mode === 'classic' || (info.active && mode !== 'amplifier');
    if (fixed || !usePicture) {
      const illustration = typeof config.illustration === 'object' ? config.illustration : {image:config.illustration || config.image};
      const icon = fixed ? config.icon || (mode === 'tv' ? 'mdi:television' : 'mdi:amplifier') : 'mdi:speaker';
      artOptions = {...config,icon,
        illustration:{...illustration,media_artwork:usePicture && illustration?.media_artwork !== false}};
    } else if (mode === 'expanded') artOptions = {...config,illustration:{...(typeof config.illustration === 'object' ? config.illustration : {image:config.illustration || config.image}),media_artwork:true}};
    const source = usePicture && artOptions.illustration?.media_artwork === true && typeof picture === 'string' && /^(?:\/(?!\/)|https?:\/\/)/i.test(picture)
      && !/[\x00-\x1f\x7f]/.test(picture) ? picture : '';
    v.card.classList.toggle('art-tint',!!source && mode !== 'adaptive' && !fixed);
    v.card.style.setProperty('--media-image',source ? 'url(' + JSON.stringify(source) + ')' : 'none');
    const title = compact ? [info.title || formatState(hass,config.entity),info.detail].filter(Boolean).join(' · ') : info.title;
    metricItems = [{entity:config.entity,state:title,secondary:compact ? '' : info.detail,tap_action:config.value_tap_action,slot:1}];
  } else metricItems = panelMetrics(config,hass);
  const wanted = !!(artOptions.illustration || artOptions.image);
  scaledArt(v,artOptions,variant !== 'strip' && wanted);
  v.artButton.hidden = true;
  updateMetrics(v,metricItems);
  const buttons = tileButtons(config).filter(item => matchesVisibility(hass,item.visibility,item.entity));
  const open = media && buttons.find(item => cssToken(item,'signature-media-open'));
  if (open && !v.artwork.hidden) {
    v.artButton.hidden = false;
    v.artButton.dataset.pinIndex = open.index; v.artButton.setAttribute('aria-label',open.name || 'Détails');
    actions(v.artButton,v,open.entity,open,more);
  } else delete v.artButton.dataset.pinIndex;
  updateButtons(v,buttons,(item,counts) => {
    if (item === open && !v.artwork.hidden) return null;
    if (item.type === 'badge') return v.badges;
    return (counts.get(v.commands) || 0) < 3 ? v.commands : null;
  });
  const name = config.show_name !== false ? config.name ?? hass.states[config.entity]?.attributes.friendly_name : '';
  const subtitle = !media && variant === 'classic' && config.variant !== 'room_header' ? config.subtitle : undefined;
  header(v,config.title || (variant === 'classic' ? name : ''),false,subtitle);
  if (media && config.media_layout === 'amplifier' && config.media_short_name && v.name.textContent) {
    v.shortName ??= elt('div','name short-name',v.headingText);
    text(v.shortName,config.media_short_name);
  } else if (v.shortName) {
    v.shortName.remove();
    v.shortName = null;
  }
  updateNative(v,media); progress(v,media);
  v.footer.hidden = v.commands.hidden && v.native.hidden;
}

export function disposeTiles(root) {
  const v = views.get(root);
  if (!v) return;
  views.delete(root);
  stopStatisticClock(v);
  for (const row of v.rows.values()) row.request = null;
  v.stopPlayback?.();
  v.nativeControls?.dispose();
}
