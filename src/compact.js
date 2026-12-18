import {entitySelect} from './entity-select.js';
import { node, setCardVisible, text as setText, secondaryText } from './card-dom.js';
import { bindActions, collectEntityIds, updateArtwork, createIcon, makeAlertBadge } from './common.js';
import { applyAlertTint } from './alerts.js';
import { applyIndicatorStyle, lightRgb, needsRgbOutline, numericValue, resolveAccent } from './appearance.js';
import { stateParts, readSecondary, subButtonReading } from './value.js';
import { controlKind, mountControls } from './compact-controls.js';
import { mountRange } from './range.js';
import {dialReading, mountCompactDial, usesCompactDial} from './compact-dial.js';
import {compactDialStyles} from './compact-dial-styles.js';
import { compactStyles } from './compact-styles.js';
import { graduatedSliderStyles } from './graduated-tile-styles.js';
import { matchesVisibility } from './visibility.js';

const views = new WeakMap();
const moreInfo = { action:'more-info' };
const noAction = { action:'none' };

const activeIconStates = new Set([
  'on', 'open', 'opening', 'closing', 'cleaning', 'true', 'home', 'playing', 'locked', 'unlocked',
  'occupied', 'available', 'running', 'active', 'connected', 'online', 'mowing', 'edgecut', 'starting',
  'heat', 'cool', 'dry', 'heat_cool', 'fan_only', 'auto', 'alarm', 'error'
]);

export function compactIconOptions(config, entity, kind) {
  if (typeof config.icon_color === 'string' && config.icon_color.trim()) return config;
  if (kind === 'media') return config;
  if (kind === 'climate') {
    const activity = { heating:'orange', preheating:'orange', cooling:'blue' }[entity?.attributes?.hvac_action];
    return { ...config, icon_color:activity || (entity?.state === 'off' ? 'var(--secondary-text-color)' : config.color) };
  }
  // Bubble leaves the foreground to the theme for numeric readings and ordinary inactive icons.
  // Keep the original accent for the background. applyIndicatorStyle still gives valid thresholds priority.
  const state = entity?.state ?? '';
  const reading = /\d/.test(state) || String(entity?.attributes?.unit_of_measurement ?? '').includes('°');
  return !reading && activeIconStates.has(state) ? config
    : { ...config, icon_color:'var(--primary-text-color, #202124)' };
}

// Match the template round filter at exact half units (e.g. 12.5 -> 12).
function percentageText(percent) {
  const rounded = Math.round(percent);
  const tie = rounded - percent === 0.5 && rounded % 2 === 1;
  return (tie ? rounded - 1 : rounded) + ' %';
}

export function fillReading(hass, config, kind = controlKind(config)) {
  const {fill, entity} = config;
  if (!fill || fill.enabled === false || (kind !== 'none' && kind !== 'toggle')) return null;
  const source = hass.states?.[entity];
  const current = numericValue(source?.state);
  const reference = fill.reference_entity && hass.states?.[fill.reference_entity];
  const max = numericValue(fill.reference_entity ? reference?.state : fill.max);
  const compatible = !fill.reference_entity ||
    (source?.attributes?.unit_of_measurement ?? '') === (reference?.attributes?.unit_of_measurement ?? '');
  const percent = compatible && current !== null && max > 0 ? 100 * current / max : null;
  const valid = Number.isFinite(percent);
  const width = valid ? Math.min(100, Math.max(0, percent)) : null;
  // A missing reference hides the ratio but does not change the source's color.
  const emptyColor = current === null || current <= 0 ? fill.empty_color : undefined;
  let text;
  if (fill.show_percentage === true && config.secondary == null) {
    const minimum = Math.max(0, numericValue(fill.min_percentage) ?? 0);
    text = valid && percent >= minimum ? percentageText(percent) : '';
  }
  return {width, text, emptyColor};
}

function compactReading(hass, config) {
  if (config.state == null) return stateParts(hass,config.entity,config.attribute);
  const text = String(config.state);
  const match = text.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);
  return {text,value:match ? match[1].trim() : text,unit:match?.[2] || '',numeric:numericValue(text) !== null || !!match};
}

function updateDetail(button, hass, host, detail, bold = false) {
  button.hidden = !detail.text;
  button.classList.toggle('action',!!detail.entity);
  button.tabIndex = detail.entity ? 0 : -1;
  if (detail.entity) bindActions(button,hass,host,detail.entity,{tap_action:moreInfo});
  secondaryText(button,detail.text,bold,/\*\*([^*]+)\*\*/g);
}

function mountSub(parent, iconBox, opts, host, config, index, inline = false) {
  const id = opts.entity || config.entity;
  if (opts.type === 'select') {
    const select = entitySelect(host);
    parent.append(select.el);
    select.el.dataset.pinIndex = String(index + 1);
    const detail = node('span','sub-detail',select.face);
    return (hass, opts) => {
      select.el.dataset.classes = opts.css_class || '';
      select.el.style.maxWidth = Number.isFinite(opts.width) ? opts.width + 'px' : '';
      select.el.classList.toggle('flat',opts.show_background === false);
      select.face.classList.toggle('inline-subtitle',!!opts.subtitle && opts.subtitle_position === 'inline');
      detail.hidden = !opts.subtitle;
      setText(detail,opts.subtitle);
      select.el.hidden = !matchesVisibility(hass,opts.visibility,id);
      select.update(hass,id,opts.name,false,opts);
    };
  }
  const mode = opts.type === 'mode_badge' && config.show_icon !== false;
  const toggle = opts.type === 'switch';
  const metric = (config.compact_mode === 'metrics' || (inline && id === config.entity)) && !mode && !toggle && !!opts.entity && opts.show_state !== false;
  const sub = node('button',mode ? 'mode-badge' : toggle ? 'switch' : 'sub',mode ? iconBox : parent);
  sub.dataset.pinIndex = String(index + 1);
  const graphic = !toggle && !mode && opts.show_icon !== false ? node('span','sub-icon',sub) : null;
  const caption = !toggle ? node('span',metric ? 'measurement-label' : 'caption',sub) : null;
  const reading = metric ? node('span','measurement-reading',sub) : null;
  const number = reading && node('span',null,reading);
  const unit = reading && node('span','measurement-unit',reading);
  sub.classList.toggle('measurement',metric);
  const detail = !toggle && !mode && opts.subtitle != null ? node('span','sub-detail',sub) : null;
  if (toggle) sub.setAttribute('role','switch');
  return (hass, opts) => {
    sub.hidden = !matchesVisibility(hass,opts.visibility,id);
    if (sub.hidden) return;
    const entity = hass.states?.[id];

    sub.dataset.classes = opts.css_class || '';
    sub.style.width = Number.isFinite(opts.width) ? opts.width+'px' : '';
    sub.classList.toggle('flat',opts.show_background === false || opts.color_thresholds?.background === false);
    if (detail) { detail.hidden = !opts.subtitle; setText(detail,opts.subtitle); }
    const showGraphic = graphic && opts.show_icon !== false && !!(opts.icon || opts.image || opts.illustration || opts.show_icon === true || (!opts.show_state && !opts.name));
    if (graphic) graphic.hidden = !showGraphic;
    let name = opts.name ?? ((opts.show_name || mode || metric) ? entity?.attributes?.friendly_name : '');
    if (mode && !opts.name) name = entity?.state === 'on' ? 'Auto' : entity?.state === 'off' ? ((hass.language || '').startsWith('fr') ? 'Manuel' : 'Manual') : '—';
    const showState = opts.show_state ?? (!showGraphic && !name && !toggle);
    const visibleName = opts.show_name === false ? '' : name;
    let stateText;
    if (metric) {
      const reading = stateParts(hass,id,opts.attribute);
      const unavailable = opts.numeric_only && !reading.numeric;
      stateText = unavailable ? '—' : reading.text;
      setText(caption,visibleName);
      caption.hidden = !visibleName;
      setText(number,unavailable ? '—' : reading.value);
      setText(unit,reading.unit);
      unit.hidden = !reading.unit || unavailable;
    } else stateText = showState ? subButtonReading(hass,id,opts) : '';
    const text = [visibleName,stateText].filter(Boolean).join(' ');
    const label = String(text || name || entity?.attributes?.friendly_name || id || '—');
    const opacity = numericValue(opts.opacity);
    sub.style.opacity = opacity === null ? '' : String(Math.max(0,Math.min(1,opacity)));
    if (toggle) sub.style.setProperty('--switch-accent',resolveAccent(opts.color,''));
    else sub.style.color = resolveAccent(opts.color,'');
    sub.style.backgroundColor = !toggle && (mode || opts.show_background !== false) ? resolveAccent(opts.background,'') : '';
    sub.style.setProperty('--sub-border',resolveAccent(opts.border_color,'transparent'));
    sub.setAttribute('aria-label',[label,opts.subtitle].filter(Boolean).join(' · ')); sub.title = label;
    if (caption && !metric) setText(caption,mode ? label.charAt(0) : text);
    if (toggle) {
      sub.disabled = !entity || ['unknown','unavailable'].includes(entity.state);
      sub.setAttribute('aria-checked',String(entity?.state === 'on' || entity?.state === 'locked'));
      if (sub.disabled) {
        const unavailable = (hass.language || '').startsWith('fr') ? 'Indisponible' : 'Unavailable';
        sub.title = label + ' · ' + unavailable;
        sub.setAttribute('aria-label',sub.title);
      }
    }
    if (showGraphic) {
      updateArtwork(graphic,hass,id,opts);
      if (opts.color || opts.icon_color || opts.color_thresholds) {
        applyIndicatorStyle(graphic, { ...opts, show_background:false },hass,id);
        if (opts.color_thresholds && opts.color_thresholds.background !== false && opts.show_background !== false) {
          sub.style.backgroundColor = `color-mix(in srgb, ${graphic.style.color} 16%, var(--surface))`;
        }
      } else if (graphic.hasAttribute('style')) graphic.removeAttribute('style');
    }
    const action = (toggle || mode) ? {action:'toggle'} : id ? moreInfo : noAction;
    bindActions(sub,hass,host,id, { ...opts, tap_action:opts.tap_action ?? action });
  };
}

// Only changes in the control layout require a new set of interactive nodes.
function layoutChanged(before, after) {
  if (usesCompactDial(before) !== usesCompactDial(after)) return true;
  if (usesCompactDial(after) && before.entity !== after.entity) return true;
  if (['compact_mode','controls','control_layout','sub_button_layout','sub_buttons_position','sub_button_columns',
    'text_value_size','show_icon','commands_only','presence_indicators','value_style','value_background'].some(key => before[key] !== after[key])) return true;
  return (before.sub_buttons ?? []).some((button,i) => {
    const next = after.sub_buttons[i];
    if (usesCompactDial(after) && button && next &&
        (dialReading(button) !== dialReading(next) || button.entity !== next.entity)) return true;
    return button?.type !== next?.type || button?.group_name !== next?.group_name || button?.show_state !== next?.show_state || button?.show_icon !== next?.show_icon;
  });
}

function mount(root, config, rawConfig) {
  const style = node('style');
  const dial = usesCompactDial(config) && ['none','toggle'].includes(controlKind(config));
  style.textContent = compactStyles + (dial ? compactDialStyles : '') + (config.range?.graduated === true ? graduatedSliderStyles : '');
  const card = node('ha-card');
  const metricsMode = config.compact_mode === 'metrics';
  card.classList.toggle('compact-metrics',metricsMode);
  card.classList.toggle('commands-only',config.commands_only === true);
  card.classList.toggle('presence-indicators',config.presence_indicators === true);
  card.classList.toggle('controls-stacked',config.control_layout === 'stacked');
  card.classList.toggle('subs-below',config.sub_button_layout === 'below');
  card.classList.toggle('subs-responsive',config.sub_button_layout === 'responsive');
  if (Number.isInteger(config.sub_button_columns) && config.sub_button_columns > 0) {
    card.classList.add('subs-columns');
    card.style.setProperty('--sub-columns',Math.min(12,config.sub_button_columns));
  }
  if (Number.isFinite(config.text_value_size)) card.style.setProperty('--text-value-size',config.text_value_size+'px');
  root.replaceChildren(style,card);
  const gauge = node('div','gauge',card);
  const main = node('button','main',card);
  const identity = node('div','identity',card);
  const iconBox = node('span','icon-box',identity);
  const artwork = node(config.icon_actions ? 'button' : 'span','icon',iconBox);
  const paintDial = dial && mountCompactDial(card,iconBox,artwork);
  const words = node('span','words',identity);
  const name = node('span','name',words);
  const details = dial ? node('span','dial-details',words) : words;
  const secondary = node('button','secondary',details);
  const primaryAction = config.tap_action?.action ?? config.tap_action ?? (config.entity ? 'more-info' : 'none');
  if (metricsMode && ['navigate','more-info'].includes(primaryAction)) {
    const chevron = createIcon('mdi:chevron-right');
    chevron.className = 'compact-chevron';
    identity.append(chevron);
  }
  const flatPill = config.value_style === 'button_flat';
  const isPill = (config.value_style === 'button' || flatPill) && !!config.entity;
  const valueStack = config.value_secondary != null ? node('div','value-stack',card) : null;
  const value = node(config.entity ? 'button' : 'span','value',valueStack ?? card);
  const reading = node('span','reading',value); const unit = node('span','unit',value);
  const valueDetail = valueStack && node('button','value-detail',valueStack);
  const subs = node('div','subs',card); const controls = node('div','controls',card);
  if (config.sub_buttons_position === 'end') card.append(subs);
  const range = config.range && mountRange(card,config.range,root.host);
  card.classList.toggle('has-range',!!range);
  const native = mountControls(controls,config,root.host);
  const groups = new Map();
  function group(position) {
    if (!position) return subs;
    if (!groups.has(position)) {
      const lane = node('div','lane',subs);
      lane.dataset.group = position;
      groups.set(position,lane);
    }
    return groups.get(position);
  }
  const subUpdates = (config.sub_buttons ?? []).map((opts,i) => {
    if (!opts) return;
    const inline = dial && dialReading(opts);
    return mountSub(inline ? details : group(opts.group_name),iconBox,opts,root.host,config,i,inline);
  });
  if (dial) details.append(secondary);
  let badge;
  const view = {root,config,rawConfig,card,update,dispose() { native.dispose(); range?.dispose(); }};
  function update(hass, config) {
    view.config = config;
    const ids = collectEntityIds(config);
    const id = config.entity, entity = hass.states?.[id];
    const kind = controlKind(config);
    const valueMode = config.compact_mode === 'value';
    const primary = config.name ?? entity?.attributes?.friendly_name ?? id ?? '—';
    const hasAction = !!id || [config.tap_action,config.hold_action,config.double_tap_action].some(Boolean);
    const action = config.tap_action ?? (id ? moreInfo : noAction);
    main.hidden = !hasAction || config.presence_indicators === true; main.setAttribute('aria-label',String(primary));
    bindActions(main,hass,root.host,id,{ ...config,tap_action:action });
    const fill = fillReading(hass,config,kind);
    card.style.setProperty('--accent',resolveAccent(fill?.emptyColor || config.color));
    card.dataset.controlKind = kind;
    card.classList.toggle('no-hover', config.hover === false);
    card.classList.toggle('tinted',String(config.color_background).toLowerCase() === 'true');
    card.style.borderColor = resolveAccent(config.border_color,'');
    const padding = numericValue(config.flat_button_padding);
    if (padding !== null) card.style.setProperty('--flat-padding',`${Math.max(0,Math.min(8,padding))}px`);
    gauge.hidden = dial || fill?.width == null;
    if (!gauge.hidden) card.style.setProperty('--fill',`${fill.width}%`);
    name.hidden = config.show_name === false;
    name.classList.toggle('two-lines',config.name_lines === 2 || !valueMode);
    setText(name,String(primary));
    value.hidden = !valueMode || config.show_state === false || ['number','climate','humidity'].includes(kind) || (!id && config.state == null);
    if (valueStack) valueStack.hidden = value.hidden;
    if (!value.hidden) {
      const parts = compactReading(hass,config);
      value.classList.toggle('button',isPill); value.classList.toggle('flat',flatPill || config.value_background === false);
      value.classList.toggle('textual',!parts.numeric && !/^\d+:\d\d(:\d\d)?$/.test(parts.value));
      if (id) { bindActions(value,hass,root.host,id,{tap_action:moreInfo}); value.setAttribute('aria-label',`${primary} · ${parts.text}`); }
      setText(reading,parts.value); setText(unit,parts.unit); unit.hidden = !parts.unit;
      if (valueStack) updateDetail(valueDetail,hass,root.host,readSecondary(hass,config.value_secondary,id));
    }
    const detail = readSecondary(hass,config.secondary,id);
    if (fill?.text != null) detail.text = fill.text;
    else if (config.secondary == null && !valueMode && config.show_state !== false && (id || config.state != null)) {
      detail.text = kind === 'media' && entity?.attributes?.media_title
        ? [entity.attributes.media_title,entity.attributes.media_artist].filter(Boolean).join(' · ')
        : String(config.state ?? stateParts(hass,id,config.attribute).text);
    }
    secondary.classList.toggle('multiline',config.multiline === true || (valueMode && (config.secondary != null || fill?.text != null) && config.multiline !== false));
    if (dial) secondary.classList.toggle('percentage',fill?.text != null);
    updateDetail(secondary,hass,root.host,detail,config.secondary_bold);
    const colorAttribute = config.show_spool_color ? 'color' : config.secondary_swatch_attribute;
    const emptyAttribute = config.show_spool_color ? 'empty' : config.secondary_swatch_empty_attribute;
    const swatch = entity?.attributes?.[colorAttribute];
    if (config.show_spool_color !== false && colorAttribute && detail.text && !['unknown','unavailable'].includes(entity?.state)
      && entity?.attributes?.[emptyAttribute] !== true && /^#[a-f\d]{6}([a-f\d]{2})?$/i.test(swatch)
      && !(swatch.length === 9 && swatch.endsWith('00'))) {
      const sample = node('span','secondary-swatch');
      sample.style.backgroundColor = swatch.slice(0,7);
      secondary.querySelector('.secondary-swatch')?.remove();
      secondary.prepend(sample);
    } else secondary.querySelector('.secondary-swatch')?.remove();
    identity.hidden = !!config.commands_only || config.presence_indicators === true;
    if (config.icon_actions) {
      artwork.setAttribute('aria-label',config.icon_actions.label || primary);
      bindActions(artwork,hass,root.host,id,config.icon_actions);
    }
    updateArtwork(artwork,hass,id,config);
    const rgb = config.icon_rgb && lightRgb(entity);
    const color = rgb ? 'rgb(' + rgb.join(', ') + ')' : fill?.emptyColor;
    applyIndicatorStyle(artwork,color ? {...config,color,icon_color:color} : compactIconOptions(config,entity,kind),hass,id);
    artwork.style.stroke = rgb && needsRgbOutline(rgb) ? 'var(--primary-text-color)' : '';
    artwork.style.strokeWidth = artwork.style.stroke ? '1.5px' : '';
    if (dial) paintDial(fill?.width,hass.themes?.darkMode);
    artwork.hidden = config.show_icon === false;
    badge?.remove(); badge = makeAlertBadge(hass,config,ids);
    // When the icon is hidden the alert is still visible, with its own reserved area.
    if (badge) { iconBox.append(badge); iconBox.style.minWidth = artwork.hidden ? '16px' : ''; }
    else iconBox.style.minWidth = '';
    iconBox.hidden = artwork.hidden && !badge;
    subUpdates.forEach((refreshSub,i) => refreshSub?.(hass,config.sub_buttons[i]));
    for (const lane of groups.values()) lane.hidden = ![...lane.children].some(child => !child.hidden);
    subs.hidden = ![...subs.children].some((item) => !item.hidden);
    range?.update(hass,config.range);
    native.update(hass,config); applyAlertTint(card,hass,config,ids);
    if (config.commands_only) setCardVisible(view,!subs.hidden || root.host.editMode || root.host.preview);
  }
  return view;
}

export function renderCompact(root, config, hass, rawConfig = config) {
  let view = views.get(root);
  if (!view || view.rawConfig !== rawConfig || view.card.parentNode !== root ||
      (view.config !== config && layoutChanged(view.config,config))) {
    const hidden = view?.ownsHidden;
    view?.dispose(); view = mount(root,config,rawConfig); view.ownsHidden = hidden; views.set(root,view);
    if (hidden && !config.commands_only) setCardVisible(view,true);
  }
  view.update(hass,config);
}

export function disposeCompact(root) {
  const view = views.get(root);
  if (view) setCardVisible(view,true);
  view?.dispose();
  views.delete(root);
}
