import {formatMeasurement, numberFormatter} from './number-format.js';
import { numericValue } from './appearance.js';
import { node, text } from './card-dom.js';
import { bindActions, createIcon, formatState, safeImage } from './common.js';
import { printerStyles } from './printer-styles.js';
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
  ['nozzle_entity','Buse','Nozzle','nozzle_target_entity'],
  ['bed_entity','Plateau','Bed','bed_target_entity'],
  ['chamber_entity','Enceinte','Chamber','chamber_target_entity'],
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

function mountSpools(card, entities) {
  const section = node('section','ams',card);
  const header = node('header','ams-header',section);
  const title = node('h3','',header);
  title.append(createIcon('mdi:printer-3d-nozzle-outline'), 'AMS');
  const humidity = infoButton(header,'humidity');
  const list = node('ul','spools',section);
  const rows = entities.map((id,index) => {
    const row = node('li','spool',list);
    const button = infoButton(row,'spool-info');
    const heading = node('span','spool-heading',button);
    const swatch = node('span','swatch',heading);
    swatch.setAttribute('aria-hidden','true');
    text(node('span','slot',heading),`A${index + 1}`);
    const material = node('strong','material',heading);
    const amounts = node('span','spool-amounts',button);
    const percent = node('strong','spool-percent',amounts);
    const weight = node('span','spool-weight',amounts);
    return {id,row,button,swatch,material,amounts,percent,weight};
  });
  return {humidity, rows};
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
  const style = node('style');
  style.textContent = printerStyles;
  const card = node('div','printer');
  root.replaceChildren(style,card);
  const header = node('ha-card','printer-header',card);
  const device = node('header','device',header);
  const title = node('h2','',device);
  const name = node('span','',title);
  const status = infoButton(title,'status');
  status.setAttribute('aria-live','polite');
  const job = infoButton(device,'job');
  const modelPreview = mountModelPreview(header);

  const values = node('div','summary-values',header);
  const completion = infoButton(values,'completion');
  const progressLabel = node('span','label',completion);
  const percent = node('strong','',completion);
  const percentage = node('span','',percent);
  text(node('small','',percent),' %');
  const schedule = node('div','schedule',values);
  const remaining = infoButton(schedule,'remaining');
  const remainingLabel = node('span','label',remaining);
  const time = node('strong','',remaining);
  const eta = infoButton(schedule,'eta');
  const layer = config.layer_entity || config.total_layers_entity
    ? mountMeasure(values,config.layer_entity,config.total_layers_entity,'Couche','Layer',true) : null;
  const timings = node('div','timings',header);
  const stage = infoButton(timings,'stage');
  const elapsed = infoButton(timings,'elapsed');

  const result = node('div','print-result',header);
  const resultRows = summaryFields.map(([key,fr,en]) => {
    const row = infoButton(result);
    return {key,fr,en,row,label:node('span','label',row),value:node('strong','result-value',row)};
  });

  const camera = config.camera_entity ? mountCamera(root.host,card,config.camera_entity) : null;
  const readings = node('ha-card','temperatures',card);
  const readingsTitle = node('h3','',readings);
  const measures = node('div','measures',readings);
  const rows = temperatures.filter(([key]) => config[key]).map(([key,fr,en,targetKey]) =>
    mountMeasure(measures,config[key],config[targetKey],fr,en));
  readings.hidden = !rows.length;
  if (layer) rows.push(layer);

  const ams = config.ams_humidity_entity || config.ams_tray_entities?.length ? mountSpools(card,config.ams_tray_entities ?? []) : null;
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
    remainingLabel,time,schedule,timings,eta,elapsed,stage,result,resultRows,readingsTitle,layer,rows,ams,controls,actions};
}

function paintResult(view, config, hass, language, french, state, bindInfo) {
  if (state !== 'finish') {
    view.result.hidden = true;
    return;
  }
  const end = hass.states?.[config.end_time_entity];
  const endStamp = timestamp(end);
  const startStamp = timestamp(hass.states?.[config.start_time_entity]);
  const pastEnd = endStamp <= Date.now();
  const finish = Number.isFinite(endStamp) && !pastEnd ? null : clockTime(end,hass,language);
  const minutes = pastEnd && endStamp >= startStamp ? Math.round((endStamp - startStamp) / 60_000) : null;
  const elapsed = printerDuration(hass.states?.[config.elapsed_time_entity],language);
  const planned = stateParts(hass,config.filament_weight_entity);
  const values = {
    finish:[finish,config.end_time_entity],
    duration:[elapsed ?? (minutes === null ? null : '≈ ' + formatMinutes(minutes,language)),
      elapsed === null ? config.start_time_entity : config.elapsed_time_entity],
    weight:[planned.numeric ? planned.text : null,config.filament_weight_entity],
  };
  for (const {key,fr,en,row,label,value} of view.resultRows) {
    const [reading,id] = values[key];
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
  const showProgress = mayPrint && view.result.hidden;
  view.completion.hidden = !showProgress || total === null;
  view.remaining.hidden = !showProgress || remaining === null || !active;
  view.eta.hidden = !showProgress || !finished || !active || state === 'pause';
  view.schedule.hidden = view.remaining.hidden && view.eta.hidden;
  if (view.layer) view.layer.group.hidden = !mayPrint;
  view.values.hidden = view.completion.hidden && view.schedule.hidden && (!view.layer || view.layer.group.hidden);
  view.elapsed.hidden = !showProgress || elapsed === null;
  const stageText = available(stage) ? formatState(hass,config.stage_entity) : '';
  const stageState = stage?.state?.toLowerCase();
  const repeatsStatus = stageText === view.status.textContent || (statusAliases[stageState] ?? stageState) === state;
  view.stage.hidden = !showProgress || !active || !stageText || repeatsStatus;
  view.timings.hidden = view.elapsed.hidden && view.stage.hidden;
  text(view.progressLabel,french ? 'Progression' : 'Progress');
  text(view.remainingLabel,french ? 'Restant' : 'Remaining');
  let percentage = '';
  if (total !== null) percentage = total === percent
    ? stateParts(hass,config.progress_entity).value
    : formatMeasurement(hass,total,config.progress_entity);
  text(view.percentage,percentage);
  text(view.time,remaining);
  text(view.eta,(french ? 'Fin à ' : 'Ends at ') + (finished ?? ''));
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
  text(view.job,job?.state);
  view.card.dataset.status = state;
  view.status.hidden = !config.entity;
  const translated = Object.hasOwn(statusLabels,state) && statusLabels[state][french ? 0 : 1];
  text(view.status,translated || formatState(hass,config.entity));
  bindInfo(view.status,config.entity);
  bindInfo(view.job,config.job_entity);
  view.camera?.connect();
  view.camera?.update(hass,french);
  paintResult(view,config,hass,language,french,state,bindInfo);
  paintProgress(view,config,hass,language,french,state,bindInfo);
  text(view.readingsTitle,french ? 'Températures' : 'Temperatures');
  for (const row of view.rows) {
    const label = french ? row.fr : row.en;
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
      const chamberOff = row.targetId === config.chamber_target_entity && rawTarget === (target.unit === '°F' ? 32 : 0);
      row.target.hidden = !row.layer && (!activePrintStates.has(state) || !target.numeric || chamberOff);
      if (!row.target.hidden) {
        const content = row.layer ? target.value : target.text;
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
    text(view.ams.humidity,(french ? 'Humidité ' : 'Humidity ') + humidity.text);
    bindInfo(view.ams.humidity,config.ams_humidity_entity);
    const number = numberFormatter(hass,0);
    for (const row of view.ams.rows) {
      const spool = printerSpool(hass.states?.[row.id]);
      const active = spool.active && activePrintStates.has(state);
      row.row.dataset.kind = spool.kind;
      row.row.toggleAttribute('data-active',!!active);
      row.swatch.style.setProperty('--spool',spool.color ?? '');
      text(row.material,spool.kind === 'empty' ? (french ? 'Vide' : 'Empty') : spool.material || '—');
      row.percent.hidden = spool.percent == null;
      row.weight.hidden = spool.weight == null;
      row.amounts.hidden = row.percent.hidden && row.weight.hidden;
      if (!row.percent.hidden) text(row.percent,number.format(spool.percent) + ' %');
      if (!row.weight.hidden) text(row.weight,'≈ ' + number.format(spool.weight) + ' g');
      bindInfo(row.button,row.id);
    }
  }
  paintActions(view,config,hass,root.host,french,state);
  paintReadingSections(view.sections,config,hass,root.host);
}

export function disposePrinter(root) {
  views.get(root)?.camera?.disconnect();
}
