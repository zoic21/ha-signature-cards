import {formatMeasurement, numberFormatter} from './number-format.js';
import { numericValue } from './appearance.js';
import { node, text } from './card-dom.js';
import { bindActions, createIcon, formatState, safeImage } from './common.js';
import { printerStyles } from './printer-styles.js';
import { mountSpoolGraphic } from './printer-spool.js';
import { mountReadingSections, paintReadingSections } from './reading-sections.js';
import { stateParts } from './value.js';

const views = new WeakMap();
const bambuDevices = new WeakMap();
const printCommands = new Set(['pause','resume','stop']);
const noDeviceEntities = Object.freeze({});
const unavailable = new Set(['unknown','unavailable','offline']);
const statusLabels = {
  running:['Impression','Printing'], pause:['En pause','Paused'], prepare:['Préparation','Preparing'],
  slicing:['Tranchage','Slicing'], init:['Initialisation','Starting'], idle:['Au repos','Idle'],
  finish:['Terminée','Complete'], failed:['Échec','Failed'], canceled:['Arrêtée','Stopped'],
  offline:['Hors ligne','Offline'], unavailable:['Indisponible','Unavailable'], unknown:['Inconnu','Unknown'],
};
const statusAliases = {
  printing:'running', paused:'pause', preparing:'prepare', completed:'finish',
  finished:'finish', cancelled:'canceled', stopped:'canceled', error:'failed',
};
const temperatures = [
  ['nozzle_entity','Buse','Nozzle','nozzle_target_entity','mdi:printer-3d-nozzle-outline'],
  ['bed_entity','Plateau','Bed','bed_target_entity','mdi:radiator'],
  ['chamber_entity','Enceinte','Chamber','chamber_target_entity','mdi:cube-outline'],
];
const summaryFields = [
  ['finish','Fin','Finished'], ['duration','Durée','Duration'], ['weight','Filament prévu','Planned filament'],
];
const activePrintStates = new Set(['running','prepare','slicing','init','pause']);
const invalidMaterial = /^(?:unknown|unavailable|empty|none|\?)$/i;
const durationUnits = {s:1/60,min:1,h:60,d:1440};
const moreInfo = {action:'more-info'};
const infoActions = {tap_action:moreInfo};
const toggle = {action:'toggle'};
const available = state => !!state && !unavailable.has(state.state);
const configured = action => !!action && action !== 'none' && action.action !== 'none';

function infoButton(parent, className = '') {
  return node('button',('entity-info ' + className).trim(),parent);
}

export function printerDeviceEntities(entities, entity) {
  const printer = entities?.[entity];
  if (printer?.platform !== 'bambu_lab' || !printer.device_id) return noDeviceEntities;
  let devices = bambuDevices.get(entities);
  if (!devices) {
    devices = new Map();
    for (const [id, entry] of Object.entries(entities)) {
      const {device_id, platform, translation_key} = entry;
      if (!device_id || platform !== 'bambu_lab') continue;
      const isCommand = id.startsWith('button.') && printCommands.has(translation_key);
      const isCover = id.startsWith('image.') && translation_key === 'cover_image';
      if (!isCommand && !isCover) continue;
      if (!devices.has(device_id)) devices.set(device_id,{});
      devices.get(device_id)[translation_key] ??= id;
    }
    bambuDevices.set(entities,devices);
  }
  return devices.get(printer.device_id) ?? noDeviceEntities;
}

export function printerDuration(state, locale) {
  const count = numericValue(state?.state);
  const unit = durationUnits[state?.attributes?.unit_of_measurement ?? 'min'];
  if (count === null || count < 0 || !Number.isFinite(unit)) return null;
  return formatMinutes(Math.round(count * unit),locale);
}

function formatMinutes(minutes, locale) {
  const hours = Math.floor(minutes / 60);
  const number = new Intl.NumberFormat(locale);
  const remainder = minutes % 60;
  return [hours && number.format(hours) + ' h', (remainder || !hours) && number.format(remainder) + ' min']
    .filter(Boolean).join(' ');
}

function clockTime(state, hass, locale) {
  const value = state?.state;
  if (/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(value)) return value;
  const stamp = Date.parse(value);
  if (!Number.isFinite(stamp)) return null;
  const timeZone = hass.locale?.time_zone === 'local' ? undefined : hass.config?.time_zone;
  const preference = hass.locale?.time_format;
  const hour12 = preference === '12' ? true : preference === '24' ? false : undefined;
  return new Intl.DateTimeFormat(locale,{hour:hour12 === false ? '2-digit' : 'numeric',minute:'2-digit',timeZone,hour12}).format(stamp);
}

function timestamp(state) {
  const value = state?.state;
  return /^\d{4}-\d{2}-\d{2}[T ]/.test(value) ? Date.parse(value) : NaN;
}

// Some slicers prepend the model and the layer range to the human-readable plate title.
export function printerJobTitle(job) {
  const name = String(job ?? '').trim();
  const parts = name.split(/_\d+(?:[.,]\d+)?-\d+(?:[.,]\d+)?mm_/i);
  if (parts.length !== 2) return name;
  const [prefix,title] = parts.map(part => part.replaceAll('_',' ').trim());
  const firstWord = title.split(' ')[0];
  return firstWord && prefix.toLowerCase().startsWith(firstWord.toLowerCase() + ' ')
    ? title.replace(' - ',' · ') : name;
}

export function printerSpool(state) {
  const attributes = state?.attributes;
  if (!available(state)) return {kind:'unavailable'};
  if (attributes?.empty === true || state.state.toLowerCase() === 'empty') return {kind:'empty'};
  const rawColor = attributes?.color;
  const color = /^#[a-f\d]{6}([a-f\d]{2})?$/i.test(rawColor)
    && !(rawColor.length === 9 && rawColor.endsWith('00')) ? rawColor.slice(0,7) : null;
  const name = [attributes?.name,state.state,attributes?.type].find(value =>
    typeof value === 'string' && value.trim() && !invalidMaterial.test(value.trim()))?.trim() ?? '?';
  const colorName = typeof attributes?.color_name === 'string' ? attributes.color_name.trim() : '';
  const material = attributes?.unknown === true ? '?'
    : colorName && !invalidMaterial.test(colorName) && !name.toLowerCase().includes(colorName.toLowerCase())
      ? name + ' · ' + colorName : name;
  const remain = numericValue(attributes?.remain);
  const percent = attributes?.remain_enabled !== false && remain !== null && remain >= 0 && remain <= 100 ? remain : null;
  const reportedWeight = numericValue(attributes?.remaining_weight_g);
  const trayWeight = numericValue(attributes?.tray_weight);
  const weight = reportedWeight !== null && reportedWeight >= 0 ? reportedWeight
    : percent !== null && trayWeight > 0 ? trayWeight * (percent / 100) : null;
  return {kind:'spool',material,color,active:attributes?.active === true,percent,weight};
}

function mountModelPreview(header) {
  const badge = node('span','device-icon',header);
  const icon = createIcon('mdi:printer-3d');
  badge.append(icon);
  const button = infoButton(badge,'model-preview');
  const image = node('img','',button);
  image.alt = '';
  image.decoding = 'async';
  image.referrerPolicy = 'no-referrer';
  let source;
  function show(visible) {
    button.hidden = !visible;
    icon.hidden = visible;
  }
  show(false);
  image.addEventListener('load',() => show(!!source));
  image.addEventListener('error',() => show(false));
  return {
    icon,
    update(state, id, french, bindInfo) {
      const picture = available(state) ? safeImage(state.attributes?.entity_picture) : null;
      const url = picture ? new URL(picture) : null;
      if (url?.origin === location.origin && url.pathname.startsWith('/api/image_proxy/')) {
        url.searchParams.set('state',state.state);
      }
      const next = url?.href;
      if (source !== next) {
        source = next;
        show(false);
        if (source) image.src = source;
        else image.removeAttribute('src');
      }
      const label = french ? 'Agrandir l’image du modèle' : 'Enlarge model image';
      if (button.title !== label) {
        button.title = label;
        button.setAttribute('aria-label',label);
      }
      bindInfo(button,id);
    },
  };
}

function mountCamera(host, card, id) {
  const frame = node('div','camera-frame',card);
  const button = node('button','camera',frame);
  const image = node('img','',button);
  image.alt = '';
  image.decoding = 'async';
  image.referrerPolicy = 'no-referrer';
  const empty = node('span','camera-empty',button);
  empty.append(createIcon('mdi:video-off-outline'));
  const emptyLabel = node('span','',empty);
  const tools = node('div','camera-tools',frame);
  const caption = node('span','camera-zoom',tools);
  caption.setAttribute('aria-hidden','true');
  caption.append(createIcon('mdi:arrow-expand'));
  const label = node('span','',caption);
  let picture, timer, observer, french, failed = false, visible = false;

  function updatePlaceholder() {
    const missing = !picture || failed;
    text(emptyLabel,missing ? (french ? 'Caméra indisponible' : 'Camera unavailable')
      : (french ? 'Chargement de la caméra…' : 'Loading camera…'));
  }

  function refresh() {
    if (!picture || !visible || document.visibilityState === 'hidden') return;
    const url = new URL(picture);
    if (url.pathname.startsWith('/api/camera_proxy/') && url.origin === location.origin) {
      url.searchParams.set('_',Date.now());
    }
    image.src = url.href;
  }
  function stop() {
    clearInterval(timer);
    timer = undefined;
  }
  function schedule() {
    stop();
    refresh();
    if (visible && picture && id.startsWith('camera.')) timer = setInterval(refresh,10_000);
  }
  image.addEventListener('load',() => {
    image.hidden = false;
    empty.hidden = true;
  });
  image.addEventListener('error',() => {
    failed = true;
    image.hidden = true;
    empty.hidden = false;
    updatePlaceholder();
  });
  image.hidden = true;

  return {
    tools,
    connect() {
      if (observer || visible) return;
      if (globalThis.IntersectionObserver) {
        observer = new IntersectionObserver(([entry]) => {
          if (!observer || visible === entry.isIntersecting) return;
          visible = entry.isIntersecting;
          schedule();
        });
        observer.observe(button);
      } else {
        visible = true;
        schedule();
      }
    },
    disconnect() {
      observer?.disconnect();
      observer = undefined;
      visible = false;
      stop();
    },
    update(hass, localized) {
      french = localized;
      const state = hass.states?.[id];
      const next = available(state) ? safeImage(state.attributes?.entity_picture) : null;
      if (picture !== next) {
        picture = next;
        failed = false;
        if (!picture) {
          image.removeAttribute('src');
          image.hidden = true;
          empty.hidden = false;
        }
        schedule();
      }
      button.disabled = !state;
      const name = french ? 'Agrandir la caméra' : 'Enlarge camera';
      button.setAttribute('aria-label',name);
      text(label,french ? 'Agrandir' : 'Enlarge');
      updatePlaceholder();
      bindActions(button,hass,host,id,{tap_action:moreInfo});
    },
  };
}

function mountSpools(card, entities, combined) {
  const section = node(combined ? 'ha-card' : 'section','ams',card);
  const header = node('header','ams-header',section);
  const title = node('h3','',header);
  title.append(createIcon(combined ? 'mdi:record-circle-outline' : 'mdi:printer-3d-nozzle-outline'), 'AMS');
  const humidity = infoButton(header,'humidity');
  if (combined) humidity.append(createIcon('mdi:water-outline'));
  const humidityText = node('span','',humidity);
  const list = node('ul','spools',section);
  if (combined) list.style.setProperty('--trays',Math.min(4,entities.length));
  const rows = entities.map((id,index) => {
    const row = node('li','spool',list);
    const button = infoButton(row,'spool-info');
    const heading = node('span','spool-heading',button);
    const swatch = combined ? null : node('span','swatch',heading);
    swatch?.setAttribute('aria-hidden','true');
    text(node('span','slot',heading),`A${index + 1}`);
    const paintSpool = combined ? mountSpoolGraphic(heading,index) : null;
    const material = node('strong','material',heading);
    const colorName = combined ? node('span','color-name',heading) : null;
    const amounts = node('span','spool-amounts',button);
    const percent = node('strong','spool-percent',amounts);
    const weight = node('span','spool-weight',amounts);
    return {id,row,button,swatch,paintSpool,material,colorName,amounts,percent,weight};
  });
  return {humidity,humidityText,rows};
}

function mountMeasure(parent, id, targetId, fr, en, layer = false) {
  const group = node('div',layer ? 'layer' : 'temperature',parent);
  const label = infoButton(group,'label');
  label.tabIndex = -1;
  const value = node('div','measure-value',group);
  const measured = id ? infoButton(value,'measured') : node('span','measured',value);
  const main = node('span','',measured);
  const unit = node('small','',measured);
  const target = targetId ? infoButton(value,layer ? 'total' : 'target') : null;
  const targetValue = target ? node('small','',target) : null;
  return {group,id,targetId,fr,en,layer,label,measured,main,unit,target,targetValue};
}

function mount(root, config) {
  const combined = config.variant === 'combined';
  const style = node('style');
  style.textContent = printerStyles;
  const card = node('div',combined ? 'printer combined' : 'printer');
  root.replaceChildren(style,card);
  const header = node('ha-card','printer-header',card);
  const device = node('header','device',header);
  const title = node('h2','',device);
  const name = node('span','',title);
  const badge = combined ? node('span','print-badge',title) : null;
  const status = infoButton(badge ?? title,'status');
  status.setAttribute('aria-live','polite');
  const job = infoButton(device,'job');
  const modelPreview = mountModelPreview(header);

  const bar = combined ? node('progress','progress',header) : null;
  if (bar) bar.max = 100;
  const values = node('div','summary-values',header);
  const completion = infoButton(badge ?? values,'completion');
  const progressLabel = node('span','label',completion);
  const percent = node('strong','',completion);
  const percentage = node('span','',percent);
  text(node('small','',percent),' %');
  const schedule = node('div','schedule',values);
  const remaining = infoButton(schedule,'remaining');
  const remainingLabel = node('span','label',remaining);
  const time = node('strong','',remaining);
  const eta = infoButton(schedule,'eta');
  const etaLabel = combined ? node('span','label',eta) : null;
  const etaValue = combined ? node('strong','',eta) : eta;
  const layer = config.layer_entity || config.total_layers_entity
    ? mountMeasure(values,config.layer_entity,config.total_layers_entity,'Couche','Layer',true) : null;
  const timings = node('div','timings',header);
  const stage = infoButton(timings,'stage');
  const elapsed = infoButton(timings,'elapsed');

  const result = node('div','print-result',combined ? values : header);
  const resultRows = summaryFields.map(([key,fr,en]) => {
    const row = infoButton(result);
    return {key,fr,en,row,label:node('span','label',row),value:node('strong','result-value',row)};
  });

  const panel = combined ? node('ha-card','camera-panel',card) : card;
  const camera = config.camera_entity ? mountCamera(root.host,panel,config.camera_entity) : null;
  const readings = node(combined ? 'div' : 'ha-card','temperatures',panel);
  const readingsTitle = combined ? null : node('h3','',readings);
  const measures = node('div','measures',readings);
  const rows = temperatures.filter(([key]) => config[key]).map(([key,fr,en,targetKey,icon]) => {
    const row = mountMeasure(measures,config[key],config[targetKey],fr,en);
    if (combined) {
      const heading = node('span','temperature-heading');
      heading.append(createIcon(icon),row.label);
      row.group.prepend(heading);
    }
    return row;
  });
  readings.hidden = !rows.length;
  if (combined) panel.hidden = !camera && readings.hidden;
  if (layer) rows.push(layer);

  const ams = config.ams_humidity_entity || config.ams_tray_entities?.length ? mountSpools(card,config.ams_tray_entities ?? [],combined) : null;
  const controls = node('footer','controls',card);
  const actions = [
    ['pause','mdi:pause','Pause','Pause'],
    ['stop','mdi:stop','Arrêter','Stop'],
    ['light','mdi:lightbulb-outline','Lumière','Light'],
  ].map(([key,glyph,fr,en]) => {
    const overlay = key === 'light' && camera;
    const button = node('button',`command ${key}`,overlay ? camera.tools : controls);
    const icon = createIcon(glyph);
    button.append(icon);
    return {key,button,icon,label:node('span','',button),fr,en};
  });
  const sections = config.sections?.length ? mountReadingSections(node('ha-card','',card),config.sections,moreInfo) : [];
  return {config,card,modelPreview,name,job,status,camera,sections,values,completion,progressLabel,percentage,remaining,
    combined,bar,etaLabel,etaValue,
    remainingLabel,time,schedule,timings,eta,elapsed,stage,result,resultRows,readingsTitle,layer,rows,ams,controls,actions};
}

function completedTimings(config, hass, language) {
  const end = hass.states?.[config.end_time_entity];
  const endStamp = timestamp(end);
  const startStamp = timestamp(hass.states?.[config.start_time_entity]);
  const pastEnd = endStamp <= Date.now();
  const finish = Number.isFinite(endStamp) && !pastEnd ? null : clockTime(end,hass,language);
  const minutes = pastEnd && endStamp >= startStamp ? Math.round((endStamp - startStamp) / 60_000) : null;
  const elapsed = printerDuration(hass.states?.[config.elapsed_time_entity],language);
  return {
    finish:[finish,config.end_time_entity],
    duration:[elapsed ?? (minutes === null ? null : formatMinutes(minutes,language)),
      elapsed === null ? config.start_time_entity : config.elapsed_time_entity],
  };
}

function paintResult(view, config, hass, language, french, state, active, bindInfo) {
  if (state !== 'finish' && !(view.combined && active)) {
    view.result.hidden = true;
    return;
  }
  const planned = stateParts(hass,config.filament_weight_entity);
  const values = state === 'finish' ? completedTimings(config,hass,language) : {};
  values.weight = [planned.numeric ? planned.text : null,config.filament_weight_entity];
  for (const {key,fr,en,row,label,value} of view.resultRows) {
    const [reading,id] = values[key] ?? [null];
    row.hidden = reading === null;
    text(label,french ? fr : en);
    text(value,reading);
    bindInfo(row,id);
  }
  view.result.hidden = view.resultRows.every(({row}) => row.hidden);
}

function paintProgress(view, config, hass, language, french, state, bindInfo) {
  const mayPrint = !config.entity || (state !== 'idle' && !unavailable.has(state));
  const current = name => hass.states?.[config[name]];
  const percent = numericValue(current('progress_entity')?.state);
  const total = percent === null ? null : Math.max(0,Math.min(100,percent));
  const remaining = printerDuration(current('remaining_time_entity'),language);
  const finished = clockTime(current('end_time_entity'),hass,language);
  const elapsed = printerDuration(current('elapsed_time_entity'),language);
  const active = !config.entity || activePrintStates.has(state);
  const stage = current('stage_entity');
  paintResult(view,config,hass,language,french,state,active,bindInfo);
  const showProgress = view.combined ? active : mayPrint && view.result.hidden;
  view.completion.hidden = !showProgress || total === null;
  if (view.bar) {
    view.bar.hidden = view.completion.hidden;
    view.bar.setAttribute('aria-label',french ? 'Progression' : 'Progress');
    if (!view.bar.hidden && view.bar.getAttribute('value') !== String(total)) view.bar.value = total;
  }
  view.remaining.hidden = !showProgress || remaining === null || !active;
  view.eta.hidden = !showProgress || !finished || !active || state === 'pause';
  view.schedule.hidden = view.remaining.hidden && view.eta.hidden;
  if (view.layer) view.layer.group.hidden = !mayPrint;
  view.values.hidden = (view.combined ? view.result.hidden : view.completion.hidden)
    && view.schedule.hidden && (!view.layer || view.layer.group.hidden);
  view.elapsed.hidden = !showProgress || elapsed === null;
  const stageText = available(stage) ? formatState(hass,config.stage_entity) : '';
  const stageState = stage?.state?.toLowerCase();
  const repeatsStatus = stageText === view.status.textContent || (statusAliases[stageState] ?? stageState) === state;
  view.stage.hidden = !showProgress || !active || !stageText || repeatsStatus;
  view.timings.hidden = view.elapsed.hidden && view.stage.hidden;
  text(view.progressLabel,french ? 'Progression' : 'Progress');
  text(view.remainingLabel,french ? (view.combined ? 'Temps restant' : 'Restant') : 'Remaining');
  let percentage = '';
  if (total !== null) percentage = total === percent
    ? stateParts(hass,config.progress_entity).value
    : formatMeasurement(hass,total,config.progress_entity);
  text(view.percentage,percentage);
  text(view.time,remaining);
  if (view.etaLabel) text(view.etaLabel,french ? 'Fin prévue' : 'ETA');
  text(view.etaValue,view.combined ? finished : (french ? 'Fin à ' : 'Ends at ') + (finished ?? ''));
  text(view.elapsed,(french ? 'Écoulé ' : 'Elapsed ') + (elapsed ?? ''));
  text(view.stage,stageText);
  bindInfo(view.completion,config.progress_entity);
  bindInfo(view.remaining,config.remaining_time_entity);
  bindInfo(view.eta,config.end_time_entity);
  bindInfo(view.elapsed,config.elapsed_time_entity);
  bindInfo(view.stage,config.stage_entity);
}

function paintActions(view, config, hass, host, french, state) {
  const light = hass.states?.[config.light_entity];
  const paused = state === 'pause';
  const buttons = printerDeviceEntities(hass.entities,config.entity);
  const printAction = key => config[`${key}_action`] ?? (buttons[key]
    ? {action:'perform-action',perform_action:'button.press',target:{entity_id:buttons[key]}} : undefined);
  const pauseAction = printAction('pause');
  const resumeAction = printAction('resume');
  let stopAction = printAction('stop');
  if (typeof stopAction === 'string') stopAction = {action:stopAction};
  if (configured(stopAction) && stopAction.confirmation == null) {
    stopAction = {...stopAction,confirmation:{text:french ? 'Arrêter cette impression ?' : 'Stop this print?'}};
  }
  for (const {key,button,icon,label,fr,en} of view.actions) {
    const isPause = key === 'pause';
    const isLight = key === 'light';
    const command = isPause && paused ? 'resume' : key;
    const action = isPause ? (paused ? resumeAction : pauseAction) : isLight ? toggle : stopAction;
    button.hidden = isPause ? !configured(pauseAction) && !configured(resumeAction)
      : isLight ? !config.light_entity : !configured(stopAction);
    const canControl = state === 'running' || paused || (!isPause && state === 'prepare');
    if (view.combined && !isLight && !canControl) button.hidden = true;
    const autoTarget = config[`${command}_action`] == null && buttons[command];
    const targetState = autoTarget ? hass.states?.[autoTarget]?.state : undefined;
    button.disabled = isLight ? !available(light)
      : !configured(action) || !canControl || !!autoTarget && (!targetState || targetState === 'unavailable');
    if (isLight) {
      const on = light?.state === 'on';
      button.setAttribute('aria-pressed',String(on));
      button.setAttribute('aria-label',french ? fr : en);
      button.title = french ? fr : en;
      icon.icon = on ? 'mdi:lightbulb-on' : 'mdi:lightbulb-outline';
    }
    if (isPause) icon.icon = paused ? 'mdi:play' : 'mdi:pause';
    text(label,isPause && paused ? (french ? 'Reprendre' : 'Resume') : french ? fr : en);
    bindActions(button,hass,host,isLight ? config.light_entity : config.entity,
      isLight ? {tap_action:action,hold_action:moreInfo} : {tap_action:action});
  }
  view.controls.hidden = view.actions.every(({button}) => button.hidden || button.parentElement !== view.controls);
}

export function renderPrinter(root, config, hass, rawConfig) {
  let view = views.get(root);
  if (!view || view.config !== rawConfig) {
    view?.camera?.disconnect();
    view = mount(root,rawConfig);
    views.set(root,view);
  }
  const language = hass.locale?.language || hass.language || 'en';
  const french = (hass.language || language).startsWith('fr');
  const bindInfo = (button,id) => { if (id) bindActions(button,hass,root.host,id,infoActions); };
  const status = hass.states?.[config.entity]?.state?.toLowerCase() ?? 'unavailable';
  const state = Object.hasOwn(statusAliases,status) ? statusAliases[status] : status;
  const job = hass.states?.[config.job_entity];
  text(view.name,config.name || (french ? 'Imprimante 3D' : '3D printer'));
  const cover = printerDeviceEntities(hass.entities,config.entity).cover_image;
  view.modelPreview.icon.icon = config.icon || 'mdi:printer-3d';
  view.modelPreview.update(state === 'idle' ? undefined : hass.states?.[cover],cover,french,bindInfo);
  view.job.hidden = !available(job) || state === 'idle';
  text(view.job,view.combined ? printerJobTitle(job?.state) : job?.state);
  if (view.combined) view.job.title = job?.state ?? '';
  view.card.dataset.status = state;
  view.status.hidden = !config.entity;
  const translated = Object.hasOwn(statusLabels,state) && statusLabels[state][french ? 0 : 1];
  text(view.status,view.combined && state === 'running' ? (french ? 'En cours' : 'Printing')
    : translated || formatState(hass,config.entity));
  bindInfo(view.status,config.entity);
  bindInfo(view.job,config.job_entity);
  view.camera?.connect();
  view.camera?.update(hass,french);
  paintProgress(view,config,hass,language,french,state,bindInfo);
  if (view.readingsTitle) text(view.readingsTitle,french ? 'Températures' : 'Temperatures');
  for (const row of view.rows) {
    const label = view.combined && row.layer ? (french ? 'Couches' : 'Layers') : french ? row.fr : row.en;
    text(row.label,label);
    const reading = stateParts(hass,row.id);
    const value = reading.numeric ? reading.value : '—';
    const unit = !row.layer && reading.unit ? ' ' + reading.unit : '';
    text(row.main,value);
    text(row.unit,unit);
    if (row.id) row.measured.setAttribute('aria-label',label + ' ' + value + unit);
    bindInfo(row.label,row.id ?? row.targetId);
    bindInfo(row.measured,row.id);
    if (row.target) {
      const target = stateParts(hass,row.targetId);
      const rawTarget = numericValue(hass.states?.[row.targetId]?.state);
      const off = !row.layer && rawTarget === (target.unit === '°F' ? 32 : 0);
      const classicHidden = !activePrintStates.has(state) || (off && row.targetId === config.chamber_target_entity);
      row.target.hidden = !row.layer && (!target.numeric || (!view.combined && classicHidden));
      let content = row.layer ? target.value : target.text;
      if (view.combined && !row.layer) {
        if (off) content = french ? 'Arrêt' : 'Off';
        const shared = target.numeric && !off && !!unit && reading.unit === target.unit;
        row.group.toggleAttribute('data-shared-unit',shared);
        row.group.toggleAttribute('data-long-values',shared && value.length + target.value.length > 6);
      }
      if (!row.target.hidden) {
        const descriptor = row.layer ? (french ? 'Nombre total de couches' : 'Total layers')
          : label + ' · ' + (french ? 'Cible' : 'Target');
        text(row.targetValue,' / ' + content);
        row.target.setAttribute('aria-label',descriptor + ' ' + content);
        if (!row.layer) row.target.title = (french ? 'Cible ' : 'Target ') + content;
        bindInfo(row.target,row.targetId);
      }
    }
  }
  if (view.ams) {
    const humidity = stateParts(hass,config.ams_humidity_entity);
    view.ams.humidity.hidden = !config.ams_humidity_entity || !humidity.numeric;
    text(view.ams.humidityText,(french ? 'Humidité ' : 'Humidity ') + humidity.text);
    bindInfo(view.ams.humidity,config.ams_humidity_entity);
    const number = numberFormatter(hass,0);
    for (const row of view.ams.rows) {
      const spool = printerSpool(hass.states?.[row.id]);
      const active = spool.active && activePrintStates.has(state);
      row.row.dataset.kind = spool.kind;
      row.row.toggleAttribute('data-active',!!active);
      const description = spool.kind === 'empty' ? (french ? 'Vide' : 'Empty') : spool.material || '—';
      if (row.paintSpool) {
        row.paintSpool(spool);
        const [material,...colors] = description.replace(/^Bambu(?: Lab)?\s+/i,'').split(' · ');
        text(row.material,material);
        text(row.colorName,colors.join(' · '));
        row.button.title = description;
        row.button.setAttribute('aria-current',active ? 'true' : 'false');
        row.row.toggleAttribute('data-low',spool.percent != null && spool.percent <= 5);
        row.row.toggleAttribute('data-unknown',spool.kind === 'spool' && spool.percent == null);
      } else {
        row.swatch.style.setProperty('--spool',spool.color ?? '');
        text(row.material,description);
      }
      row.percent.hidden = spool.percent == null;
      row.weight.hidden = spool.weight == null;
      row.amounts.hidden = row.percent.hidden && row.weight.hidden;
      if (!row.percent.hidden) text(row.percent,number.format(spool.percent) + ' %');
      if (!row.weight.hidden) text(row.weight,number.format(spool.weight) + ' g');
      bindInfo(row.button,row.id);
    }
  }
  paintActions(view,config,hass,root.host,french,state);
  paintReadingSections(view.sections,config,hass,root.host);
}

export function disposePrinter(root) {
  views.get(root)?.camera?.disconnect();
}
