import {formatMeasurement, numberFormatter} from './number-format.js';
import {mountAdaptiveMedia} from './adaptive-media.js';
import {isMediaPlaying} from './media-time.js';
import {entitySelect} from './entity-select.js';
import { createIcon, runAction } from './common.js';
import { numericValue } from './appearance.js';

const toggles = new Set(['switch', 'light', 'fan', 'input_boolean', 'automation', 'humidifier', 'siren']);
const nativeControls = { number: 'number', input_number: 'number', climate: 'climate', cover: 'cover', media_player: 'media', select: 'select', input_select: 'select' };

export function controlKind(config) {
  const domain = config.entity?.split('.')[0];
  const kind = nativeControls[domain] || (toggles.has(domain) ? 'toggle' : 'none');
  if (config.controls === false) return 'none';
  if (domain === 'humidifier' && config.controls === 'humidity') return 'humidity';
  if (!config.controls) return kind;
  return config.controls === kind ? kind : 'none';
}

export function climateTarget(entity, temperatureUnit = '°C') {
  if (!supportsSingleTarget(entity)) return null;
  const attrs = entity.attributes;
  return boundedAdjustment(entity, attrs.temperature, attrs.min_temp, attrs.max_temp,
    attrs.target_temp_step ?? (temperatureUnit === '°F' ? 1 : 0.5));
}

export function adjustment(entity, climate = false, temperatureUnit = '°C') {
  const attrs = entity?.attributes || {};
  const target = climate ? climateTarget(entity, temperatureUnit)
    : boundedAdjustment(entity, entity?.state, attrs.min, attrs.max, attrs.step);
  return target && { value:target.value, down:target.down, up:target.up };
}

export function humidityTarget(entity) {
  const attrs = entity?.attributes || {};
  return boundedAdjustment(entity, attrs.humidity, attrs.min_humidity ?? 0, attrs.max_humidity ?? 100,
    attrs.target_humidity_step ?? 1);
}

function boundedAdjustment(entity, target, lower, upper, increment) {
  const [value, min, max, step] = [target, lower, upper, increment].map(numericValue);
  if ([value, min, max, step].includes(null) || step <= 0 || min > max || ['unavailable','unknown'].includes(entity?.state)) return null;
  const next = (direction) => Math.min(max, Math.max(min, Number((value + direction * step).toFixed(10))));
  return { value, min, max, step, down: next(-1), up: next(1) };
}

// A non-temperature thermostat, or a range operating in heat_cool mode, has no single setpoint.
export function supportsSingleTarget(entity) {
  const features = entity?.attributes?.supported_features;
  if (features == null) return entity?.attributes?.temperature != null;
  if (!(features & 1)) return false;
  return !(entity?.state === 'heat_cool' && (features & 2));
}

function label(hass, french, english) {
  return (hass.locale?.language || hass.language || '').startsWith('fr') ? french : english;
}

function named(control, text) {
  control.setAttribute('aria-label', text);
  control.title = text;
}

function button(parent, className = 'control') {
  const element = document.createElement('button');
  element.type = 'button'; element.className = className; parent.append(element);
  return element;
}

function hasFeature(entity, mask) {
  return !!((entity?.attributes?.supported_features || 0) & mask);
}

/** Fixed nodes preserve keyboard focus and the media slider across HA state pushes. */
export function mountControls(parent, config, host) {
  const entityId = config.entity;
  const domain = entityId?.split('.')[0];
  const kind = controlKind(config);
  const refreshers = [];
  let hass, entity, unavailable, pending, slots;
  const details = () => runAction(hass, host, entityId, { action: 'more-info' });
  const call = (service, data = {}, origin) => runAction(hass, host, entityId, {
    action: 'perform-action', perform_action: `${domain}.${service}`, target: { entity_id: entityId }, data,
  }, origin);
  const refresh = (next, options = config) => {
    config = options;
    hass = next; entity = hass.states?.[entityId];
    unavailable = !entity || ['unknown','unavailable'].includes(entity.state);
    for (const update of refreshers) update();
    parent.hidden = ![...parent.children].some((child) => !child.hidden);
  };
  function tool(icon, fr, en, click, enabled, visible) {
    const control = button(parent);
    control.append(createIcon(icon));
    control.addEventListener('click', click);
    refreshers.push(() => {
      named(control, label(hass, fr, en));
      control.hidden = visible ? !visible() : false;
      control.disabled = unavailable || (enabled ? !enabled() : false);
    });
    return control;
  }
  if (kind === 'toggle') {
    const control = button(parent, 'switch');
    control.setAttribute('role','switch');
    control.addEventListener('click', () => runAction(hass, host, entityId, { action:'toggle' }));
    refreshers.push(() => {
      named(control, entity?.attributes?.friendly_name || config.name || entityId);
      control.setAttribute('aria-checked', String(entity?.state === 'on'));
      control.disabled = unavailable;
    });
  } else if (['number','climate','humidity'].includes(kind)) {
    const climate = kind === 'climate';
    const humidity = kind === 'humidity';
    const field = climate ? 'temperature' : humidity ? 'humidity' : 'value';
    const unit = () => humidity ? '%' : climate ? (hass.config?.unit_system?.temperature || '°C') : entity?.attributes?.unit_of_measurement;
    refreshers.push(() => {
      slots = humidity ? humidityTarget(entity) : adjustment(entity, climate, unit());
      if (pending && pending.before !== slots?.value) { clearTimeout(pending.timer); pending = undefined; }
    });
    function change(target) {
      if (pending || !slots || slots[target] === slots.value) return;
      // A repeated tap must not write a second target from a stale HA reading.
      pending = { before:slots.value, timer:setTimeout(() => { pending = undefined; refresh(hass); },5000) };
      const value = slots[target]; refresh(hass);
      call(`set_${field}`, { [field]:value });
    }
    const showTarget = () => humidity ? entity?.attributes?.humidity != null : !climate || supportsSingleTarget(entity);
    tool('mdi:minus','Diminuer','Decrease',() => change('down'),() => slots && slots.down !== slots.value && !pending,showTarget);
    const middle = button(parent);
    middle.addEventListener('click', details);
    refreshers.push(() => {
      middle.hidden = !showTarget();
      const value = slots?.value;
      middle.textContent = value == null ? '—' : !climate && !humidity
        ? formatMeasurement(hass,entity.state,entityId) + (unit() ? ' ' + unit() : '')
        : `${numberFormatter(hass, 10).format(value)}${unit() ? ` ${unit()}` : ''}`;
      named(middle, `${label(hass,'Détails','Details')} · ${middle.textContent}`);
    });
    tool('mdi:plus','Augmenter','Increase',() => change('up'),() => slots && slots.up !== slots.value && !pending,showTarget);
  } else if (kind === 'cover') {
    const support = (mask) => hasFeature(entity, mask);
    function canMove(open) {
      if (entity?.attributes?.assumed_state) return true;
      const position = numericValue(entity?.attributes?.current_position);
      if (open) return entity?.state !== 'opening' && (position === null ? entity?.state !== 'open' : position < 100);
      return entity?.state !== 'closing' && (position === null ? entity?.state !== 'closed' : position > 0);
    }
    tool('mdi:chevron-up','Ouvrir','Open',() => call('open_cover'),() => canMove(true),() => support(1));
    tool('mdi:stop','Arrêter','Stop',() => call('stop_cover'),null,() => support(8));
    tool('mdi:chevron-down','Fermer','Close',() => call('close_cover'),() => canMove(false),() => support(2));
  } else if (kind === 'media') {
    const playing = () => isMediaPlaying(entity?.state);
    const off = () => ['off','standby'].includes(entity?.state);
    const power = () => off() ? 'turn_on' : 'turn_off';
    const powerButton = tool('mdi:power','Marche / arrêt','Power',() => call(power()),null,() => !config.hide?.power_button && hasFeature(entity,off() ? 128 : 256));
    const previous = tool('mdi:skip-previous','Précédent','Previous',() => call('media_previous_track'),() => !off(),() => !config.hide?.previous_button && hasFeature(entity,16));
    const next = tool('mdi:skip-next','Suivant','Next',() => call('media_next_track'),() => !off(),() => !config.hide?.next_button && hasFeature(entity,32));
    const playbackService = () => playing() ? (hasFeature(entity,1) ? 'media_pause' : 'media_stop') : 'media_play';
    const play = tool('mdi:play','Lecture','Play',() => call(playbackService()),() => !off(),() => !config.hide?.play_pause_button && hasFeature(entity,playing() ? 1 | 4096 : 16384));
    refreshers.push(() => {
      const service = playbackService();
      const glyph = { media_pause:'pause', media_stop:'stop', media_play:'play' }[service];
      play.firstChild.icon = `mdi:${glyph}`;
      const caption = service === 'media_stop' ? label(hass,'Arrêter','Stop') : playing() ? 'Pause' : label(hass,'Lecture','Play');
      named(play,caption);
    });
    const mute = tool('mdi:volume-high','Couper le son','Mute',() => call('volume_mute',{is_volume_muted:!entity?.attributes?.is_volume_muted}),() => !off(),() => !config.hide?.volume_button && hasFeature(entity,8));
    refreshers.push(() => {
      const muted = entity?.attributes?.is_volume_muted === true;
      mute.firstChild.icon = muted ? 'mdi:volume-off' : 'mdi:volume-high';
      mute.setAttribute('aria-pressed',String(muted));
      if (muted) named(mute,label(hass,'Rétablir le son','Unmute'));
    });
    const stepVolume = () => !config.hide?.volume_button && hasFeature(entity,1024) && !hasFeature(entity,4);
    const down = tool('mdi:volume-minus','Baisser le volume','Volume down',() => call('volume_down'),() => !off(),stepVolume);
    const up = tool('mdi:volume-plus','Monter le volume','Volume up',() => call('volume_up'),() => !off(),stepVolume);
    if (config.adaptiveMedia) {
      const adaptive = mountAdaptiveMedia(parent,{powerButton,previous,play,next,mute,down,up},call);
      refreshers.push(() => adaptive.update({
        active:config.mediaActive, disabled:unavailable || off(),
        slider:!config.hide?.volume_button && hasFeature(entity,4),
        level:numericValue(entity?.attributes?.volume_level),
        translate:(fr,en) => label(hass,fr,en)
      }));
    } else {
      const volume = document.createElement('input');
      volume.type = 'range'; volume.min = '0'; volume.max = '100'; volume.step = '1'; parent.append(volume);
      volume.addEventListener('change',() => {
        const sent = call('volume_set', {volume_level:Number(volume.value)/100});
        if (sent === false) volume.value = String(Math.round((numericValue(entity?.attributes.volume_level) ?? 0)*100));
      });
      refreshers.push(() => {
        const level = numericValue(entity?.attributes?.volume_level);
        volume.hidden = config.hide?.volume_button === true || !hasFeature(entity,4);
        volume.disabled = unavailable || off() || level === null;
        if (!volume.matches(':active')) volume.value = String(Math.round((level ?? 0)*100));
        named(volume,'Volume'); volume.setAttribute('aria-valuetext',`${volume.value} %`);
      });
    }
  } else if (kind === 'select') {
    const select = entitySelect(host);
    parent.append(select.el);
    refreshers.push(() => select.update(hass,entityId,config.name,unavailable,{...config,show_state:true}));
  }
  return { update:refresh, dispose() { clearTimeout(pending?.timer); } };
}
