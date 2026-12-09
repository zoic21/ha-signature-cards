import {entitySelect} from './entity-select.js';
import { node, setCardVisible, text as setText } from './card-dom.js';
import { bindActions, collectEntityIds, createArtwork, createIcon, makeAlertBadge } from './common.js';
import { applyAlertTint } from './alerts.js';
import { applyIndicatorStyle, lightRgb, needsRgbOutline, numericValue, resolveAccent } from './appearance.js';
import { stateParts, readSecondary, subButtonReading } from './value.js';
import { controlKind, mountControls } from './compact-controls.js';
import { mountRange } from './range.js';
import { compactStyles } from './compact-styles.js';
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

export function fillPercentage(hass, config) {
  const { fill, entity } = config;
  if (!fill || fill.enabled === false || !['none','toggle'].includes(controlKind(config))) return null;
  const source = hass.states?.[entity];
  const current = numericValue(source?.state);
  const reference = fill.reference_entity && hass.states?.[fill.reference_entity];
  const max = numericValue(fill.reference_entity ? reference?.state : fill.max);
  if (fill.reference_entity && (source?.attributes?.unit_of_measurement ?? '') !== (reference?.attributes?.unit_of_measurement ?? '')) return null;
  if (current === null || max === null || max <= 0) return null;
  return Math.min(100, Math.max(0, current / max * 100));
}

function secondaryText(element, text, bold) {
  if (!bold || !text.includes('**')) { setText(element, text); return; }
  if (element.dataset.boldText === text && element.querySelector('strong')) return;
  element.dataset.boldText = text;
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  element.replaceChildren(...parts.map((part) => {
    if (!part.startsWith('**') || !part.endsWith('**')) return document.createTextNode(part);
    const strong = node('strong'); strong.textContent = part.slice(2,-2); return strong;
  }));
}

function mountSub(parent, iconBox, opts, host, config, index) {
  const id = opts.entity || config.entity;
  if (opts.type === 'select') {
    const select = entitySelect(host);
    parent.append(select.el);
    select.el.dataset.pinIndex = String(index + 1);
    select.el.dataset.classes = opts.css_class || '';
    if (Number.isFinite(opts.width)) select.el.style.maxWidth = opts.width + 'px';
    select.el.classList.toggle('flat',opts.show_background === false);
    if (opts.subtitle) {
      select.face.classList.toggle('inline-subtitle',opts.subtitle_position === 'inline');
      setText(node('span','sub-detail',select.face),opts.subtitle);
    }
    return hass => {
      select.el.hidden = !matchesVisibility(hass,opts.visibility,id);
      select.update(hass,id,opts.name,false,opts);
    };
  }
  const mode = opts.type === 'mode_badge' && config.show_icon !== false;
  const toggle = opts.type === 'switch';
  const metric = config.compact_mode === 'metrics' && !mode && !toggle && !!opts.entity && opts.show_state !== false;
  const sub = node('button',mode ? 'mode-badge' : toggle ? 'switch' : 'sub',mode ? iconBox : parent);
  sub.dataset.classes = opts.css_class || '';
  sub.dataset.pinIndex = String(index + 1);
  if (Number.isFinite(opts.width)) sub.style.width = opts.width+'px';
  const graphic = !toggle && !mode && opts.show_icon !== false && (opts.icon || opts.image || opts.illustration || opts.show_icon === true || (!opts.show_state && !opts.name)) ? node('span','sub-icon',sub) : null;
  const caption = !toggle ? node('span',metric ? 'measurement-label' : 'caption',sub) : null;
  const reading = metric ? node('span','measurement-reading',sub) : null;
  const number = reading && node('span',null,reading);
  const unit = reading && node('span','measurement-unit',reading);
  sub.classList.toggle('measurement',metric);
  const detail = !toggle && !mode && opts.subtitle ? node('span','sub-detail',sub) : null;
  if (detail) setText(detail,opts.subtitle);
  let lastArt;
  sub.classList.toggle('flat',!!opts && (opts.show_background === false || opts.color_thresholds?.background === false));
  if (toggle) sub.setAttribute('role','switch');
  return (hass) => {
    sub.hidden = !matchesVisibility(hass,opts.visibility,id);
    if (sub.hidden) return;
    const entity = hass.states?.[id];

    let name = opts.name ?? ((opts.show_name || mode || metric) ? entity?.attributes?.friendly_name : '');
    if (mode && !opts.name) name = entity?.state === 'on' ? 'Auto' : entity?.state === 'off' ? ((hass.language || '').startsWith('fr') ? 'Manuel' : 'Manual') : '—';
    const showState = opts.show_state ?? (!graphic && !name && !toggle);
    const visibleName = opts.show_name === false ? '' : name;
    let stateText;
    if (metric) {
      const reading = stateParts(hass,id,opts.attribute,opts.precision,opts.fixed_precision);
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
    if (toggle && opts.color) sub.style.setProperty('--switch-accent',resolveAccent(opts.color,'var(--accent)'));
    if (!toggle && !mode && opts.color) sub.style.color = resolveAccent(opts.color,'');
    if (!mode && !toggle && opts.show_background !== false && opts.background) sub.style.backgroundColor = resolveAccent(opts.background,'');
    sub.style.setProperty('--sub-border',resolveAccent(opts.border_color,'transparent'));
    sub.setAttribute('aria-label',[label,opts.subtitle].filter(Boolean).join(' · ')); sub.title = label;
    if (caption && !metric) setText(caption,mode ? label.charAt(0) : text);
    if (toggle) sub.setAttribute('aria-checked',String(entity?.state === 'on' || entity?.state === 'locked'));
    if (graphic) {
      const key = [opts.image,opts.illustration,hass.themes?.darkMode,opts.icon || entity?.attributes?.icon,entity?.attributes?.entity_picture,!!entity];
      if (!lastArt || key.some((part,i) => part !== lastArt[i])) {
        graphic.replaceChildren(createArtwork(hass,id,opts));
        lastArt = key;
      }
      if (graphic.firstChild?.localName === 'ha-state-icon') { graphic.firstChild.hass = hass; graphic.firstChild.stateObj = entity; }
      if (opts.color || opts.icon_color || opts.color_thresholds) {
        applyIndicatorStyle(graphic, { ...opts, show_background:false },hass,id);
        if (opts.color_thresholds && opts.color_thresholds.background !== false && opts.show_background !== false) {
          sub.style.backgroundColor = `color-mix(in srgb, ${graphic.style.color} 16%, var(--surface))`;
        }
      }
    }
    if (mode && opts.background) sub.style.backgroundColor = resolveAccent(opts.background,'');
    if (mode && opts.color) sub.style.color = resolveAccent(opts.color,'');
    const action = (toggle || mode) ? {action:'toggle'} : id ? moreInfo : noAction;
    bindActions(sub,hass,host,id, { ...opts, tap_action:opts.tap_action ?? action });
  };
}

function mount(root, config) {
  const style = node('style'); style.textContent = compactStyles;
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
  const words = node('span','words',identity);
  const name = node('span','name',words);
  const secondary = node('button','secondary',words);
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
  const entries = (config.sub_buttons ?? []).filter(Boolean);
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
  const subUpdates = entries.map((opts,index) => mountSub(group(opts.group_name),iconBox,opts,root.host,config,index));
  const ids = collectEntityIds(config);
  let lastArt, badge;
  const view = {root,config,card,update,dispose() { native.dispose(); range?.dispose(); }};
  function update(hass) {
    const id = config.entity, entity = hass.states?.[id];
    const kind = controlKind(config);
    const valueMode = config.compact_mode === 'value';
    const primary = config.name ?? entity?.attributes?.friendly_name ?? id ?? '—';
    const hasAction = !!id || [config.tap_action,config.hold_action,config.double_tap_action].some(Boolean);
    const action = config.tap_action ?? (id ? moreInfo : noAction);
    main.hidden = !hasAction || config.presence_indicators === true; main.setAttribute('aria-label',String(primary));
    bindActions(main,hass,root.host,id,{ ...config,tap_action:action });
    card.style.setProperty('--accent',resolveAccent(config.color));
    card.dataset.controlKind = kind;
    card.classList.toggle('no-hover', config.hover === false);
    card.classList.toggle('tinted',String(config.color_background).toLowerCase() === 'true');
    card.style.borderColor = resolveAccent(config.border_color,'');
    const padding = numericValue(config.flat_button_padding);
    if (padding !== null) card.style.setProperty('--flat-padding',`${Math.max(0,Math.min(8,padding))}px`);
    const percent = fillPercentage(hass,config);
    gauge.hidden = percent === null;
    if (percent !== null) card.style.setProperty('--fill',`${percent}%`);
    name.hidden = config.show_name === false;
    name.classList.toggle('two-lines',config.name_lines === 2 || !valueMode);
    setText(name,String(primary));
    let parts = stateParts(hass,id,config.attribute,config.precision);
    if (config.state != null) {
      const custom = String(config.state);
      const match = custom.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);
      parts = { text:custom,value:match ? match[1].trim() : custom,unit:match?.[2] || '',numeric:numericValue(custom) !== null || !!match };
    }
    value.hidden = !valueMode || config.show_state === false || ['number','climate','humidity'].includes(kind) || (!id && config.state == null);
    value.classList.toggle('button',isPill); value.classList.toggle('flat',flatPill || config.value_background === false);
    value.classList.toggle('textual',!parts.numeric && !/^\d+:\d\d(:\d\d)?$/.test(parts.value));
    if (id) { bindActions(value,hass,root.host,id,{tap_action:moreInfo}); value.setAttribute('aria-label',`${primary} · ${parts.text}`); }
    setText(reading,parts.value); setText(unit,parts.unit); unit.hidden = !parts.unit;
    if (valueStack) {
      const {text,entity} = readSecondary(hass,config.value_secondary,id);
      valueStack.hidden = value.hidden;
      valueDetail.hidden = !text;
      valueDetail.classList.toggle('action',!!entity);
      valueDetail.tabIndex = entity ? 0 : -1;
      if (entity) bindActions(valueDetail,hass,root.host,entity,{tap_action:moreInfo});
      setText(valueDetail,text);
    }
    const detail = readSecondary(hass,config.secondary,id);
    if (config.secondary == null && !valueMode && config.show_state !== false && (id || config.state != null)) {
      detail.text = kind === 'media' && entity?.attributes?.media_title ? [entity.attributes.media_title,entity.attributes.media_artist].filter(Boolean).join(' · ') : parts.text;
    }
    secondary.hidden = !detail.text;
    secondary.classList.toggle('multiline',config.multiline === true || (valueMode && config.secondary != null && config.multiline !== false));
    secondary.classList.toggle('action',!!detail.entity);
    secondary.tabIndex = detail.entity ? 0 : -1;
    if (detail.entity) bindActions(secondary,hass,root.host,detail.entity,{tap_action:moreInfo});
    secondaryText(secondary,detail.text,config.secondary_bold);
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
    const artworkKey = [!!entity,entity?.attributes?.entity_picture,entity?.attributes?.icon,hass.themes?.darkMode];
    if (!lastArt || artworkKey.some((key,i) => key !== lastArt[i])) {
      artwork.replaceChildren(createArtwork(hass,id,config)); lastArt = artworkKey;
    }
    if (artwork.firstChild?.localName === 'ha-state-icon') { artwork.firstChild.hass = hass; artwork.firstChild.stateObj = entity; }
    const rgb = config.icon_rgb && lightRgb(entity);
    const color = rgb ? 'rgb(' + rgb.join(', ') + ')' : undefined;
    applyIndicatorStyle(artwork,color ? {...config,color,icon_color:color} : compactIconOptions(config,entity,kind),hass,id);
    artwork.style.stroke = rgb && needsRgbOutline(rgb) ? 'var(--primary-text-color)' : '';
    artwork.style.strokeWidth = artwork.style.stroke ? '1.5px' : '';
    artwork.hidden = config.show_icon === false;
    badge?.remove(); badge = makeAlertBadge(hass,config,ids);
    // When the icon is hidden the alert is still visible, with its own reserved area.
    if (badge) { iconBox.append(badge); iconBox.style.minWidth = artwork.hidden ? '16px' : ''; }
    else iconBox.style.minWidth = '';
    iconBox.hidden = artwork.hidden && !badge;
    for (const refreshSub of subUpdates) refreshSub(hass);
    for (const lane of groups.values()) lane.hidden = ![...lane.children].some(child => !child.hidden);
    subs.hidden = ![...subs.children].some((item) => !item.hidden);
    range?.update(hass);
    native.update(hass); applyAlertTint(card,hass,config,ids);
    if (config.commands_only) setCardVisible(view,!subs.hidden || root.host.editMode || root.host.preview);
  }
  return view;
}

export function renderCompact(root, config, hass) {
  let view = views.get(root);
  if (!view || view.config !== config || view.card.parentNode !== root) {
    const hidden = view?.ownsHidden;
    view?.dispose(); view = mount(root,config); view.ownsHidden = hidden; views.set(root,view);
    if (hidden && !config.commands_only) setCardVisible(view,true);
  }
  view.update(hass);
}

export function disposeCompact(root) {
  const view = views.get(root);
  if (view) setCardVisible(view,true);
  view?.dispose();
  views.delete(root);
}
