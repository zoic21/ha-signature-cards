import { cardStyle } from './card-style.js';
import { bindActions, collectEntityIds, createArtwork, makeAlertBadge } from './common.js';
import { applyAlertTint } from './alerts.js';
import { applyIndicatorStyle, numericValue, resolveAccent } from './appearance.js';
import { readSecondary, stateParts, subButtonReading } from './value.js';
import { matchesVisibility } from './visibility.js';

// A fixed tile keeps the same value baseline when the detail or the artwork disappears.
const css = `
:host { display:block; min-width:0; height:100% }
* { box-sizing:border-box }
ha-card {
  --radius:${cardStyle.radius};
  --square-surface:${cardStyle.background};
  display:block; position:relative; isolation:isolate; height:100%; min-height:120px;
  background:var(--square-surface); color:var(--primary-text-color);
  border:${cardStyle.border};
  border-radius:var(--radius);
  box-shadow:${cardStyle.shadow};
  font-family:${cardStyle.fontFamily};
}
ha-card.tint { background:color-mix(in srgb,var(--dp-accent) 16%,var(--square-surface)) }
button { margin:0; padding:0; border:0; font:inherit; color:inherit; background:none; cursor:pointer; text-align:start; touch-action:manipulation }
button:focus-visible { outline:2px solid var(--primary-color,#03a9f4); outline-offset:-2px }
.surface { position:absolute; inset:0; width:100%; height:100%; border-radius:max(0px,calc(var(--radius) - 1px)) }
@media (hover:hover) { .square:not(.no-hover) .surface:hover { background:color-mix(in srgb,currentColor calc(${cardStyle.hoverOpacity} * 100%),transparent) } }
.body { position:absolute; inset:9px; display:grid; min-width:0; pointer-events:none; grid-template-columns:36px minmax(0,1fr);
  grid-template-rows:36px minmax(0,1fr) max(16px,calc(var(--signature-caption-font-size,12px) * 1.2)); gap:3px 10px }
.no-icon .body { inset-inline:11px }
.main-icon { grid-area:1/1; display:grid; position:relative; place-items:center; width:36px; height:36px;
  border-radius:var(--signature-icon-border-radius,12px); --mdc-icon-size:22px; --ha-icon-display:inline-flex }
.main-icon > img { width:100%; height:100%; object-fit:cover; border-radius:inherit }
.title { grid-area:1/2; align-self:center; letter-spacing:-.2px; font-size:calc(var(--signature-caption-font-size,12px) + 1px); font-weight:var(--signature-font-weight-medium,500); line-height:20px }
.no-icon .title { grid-column:1/-1; align-self:start }
.title,.value,.secondary { min-width:0; max-width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap }
.value { grid-area:2/1/3/-1; align-self:center; justify-self:start; width:fit-content; font-size:var(--signature-value-font-size,28px);
  font-weight:var(--signature-font-weight-medium,500); font-variant-numeric:tabular-nums; letter-spacing:-.7px; line-height:1.1 }
.unit { margin-inline-start:4px; font-size:var(--signature-value-unit-font-size,16px); font-weight:var(--signature-font-weight-normal,400); letter-spacing:0; color:var(--secondary-text-color) }
.unit:empty { display:none }
.footer { grid-area:3/1/4/-1; display:flex; align-items:center; justify-content:space-between; min-width:0; gap:4px }
.secondary { flex:1 1 auto; font-size:var(--signature-caption-font-size,12px); color:var(--secondary-text-color);
  font-weight:var(--signature-font-weight-normal,400); line-height:max(16px,calc(var(--signature-caption-font-size,12px) * 1.2)) }
.secondary strong { font-weight:var(--signature-font-weight-semibold,600); color:var(--primary-text-color) }
.body button { pointer-events:auto }
.center-value .value { grid-row:2/4 }
.multiline :is(.value,.secondary) { white-space:pre-line; overflow-wrap:anywhere }
.illustrated .body { grid-template-columns:minmax(0,max-content) minmax(0,1fr); column-gap:0 }
.illustrated .title { grid-area:1/1; }
.illustrated:not(.no-icon) .title { padding-inline-start:46px }
.illustrated .value { grid-area:2/1 }
.art { grid-area:1/2/3/3; justify-self:end; align-self:start; width:min(var(--signature-illustration-size,80px),100%); max-height:100%; aspect-ratio:1; position:relative; display:grid; place-items:center }
.art-centered .art { grid-row:1/-1;align-self:center }
.square.card-action-only .body :is(.value,.secondary) { pointer-events:none }
.square[data-progress] { overflow:hidden }
.square[data-progress]::after { content:'';position:absolute;inset:auto auto 0 0;width:var(--progress);height:4px;background:var(--dp-accent);pointer-events:none }
.art > :first-child { display:block; height:100%; width:100%; max-height:100%; max-width:100%; object-fit:contain }
.alert { position:absolute; inset-block-start:5px; inset-inline-end:5px; z-index:2; pointer-events:none }
.alert.on-icon { inset-inline-start:45px; inset-inline-end:auto; inset-block-start:10px }
.buttons { display:flex; align-items:center; gap:4px; max-width:100%; min-width:0; pointer-events:auto; margin-inline-start:auto }
.has-buttons:has(.measure) .title { padding-inline-end:36px }
.buttons:not(.measure):not(.corner) { overflow-x:auto; scrollbar-width:none }
.buttons::-webkit-scrollbar { display:none }
.sub { position:relative; flex:none; display:inline-flex; gap:4px; align-items:center; justify-content:center; padding:0 7px; min-width:28px; height:28px;
  border-radius:var(--signature-control-border-radius,14px); font-size:var(--signature-caption-font-size,12px); --mdc-icon-size:16px }
.sub ha-state-icon { display:inline-flex }
.sub.switch { width:48px; height:28px; background:var(--divider-color) }
.sub.switch::after { content:""; position:absolute; inset-block-start:3px; inset-inline-start:3px; width:22px; height:22px; border-radius:50%; background:var(--primary-background-color,#fff) }
.sub.switch[aria-checked=true]::after { inset-inline-start:23px }
.corner { position:absolute; inset:auto 0 0 auto }
.corner .sub { width:24px; min-width:24px; height:24px; padding:0; border-radius:50% }
.has-corner .secondary { max-width:calc(100% - 32px) }
.measure { display:contents }
.measure .sub[data-position="1"] { position:absolute; inset-inline-end:0; inset-block-start:0; width:34px; min-width:34px; height:34px; padding:0; border-radius:50%; --mdc-icon-size:20px }
.measure .sub[data-position="2"] { position:absolute; inset-inline-end:-5px; inset-block-end:-6px; height:24px; background:transparent!important; box-shadow:none!important }
.measure .sub:not([data-position="1"],[data-position="2"]) { position:relative; grid-row:3; justify-self:end }
.auto { min-height:0; height:100% }
.auto .body { position:relative; inset:auto; padding:9px;
  grid-template-rows:var(--square-header-row,36px) var(--square-value-row,auto) auto }
.auto.no-icon .body { padding-inline:11px }
.auto .body:has(.secondary[hidden]):has(.buttons[hidden]) {
  grid-template-rows:var(--square-header-row,36px) var(--square-value-row,auto) }
:is(.compact-header,.icon-bottom-right) { container-type:inline-size }
.compact-header { --square-header-row:minmax(36px,auto);
  --square-value-row:minmax(calc(var(--signature-value-font-size,28px) * 1.1),auto) }
.compact-header .body { grid-template-columns:24px minmax(0,1fr); column-gap:5px }
.compact-header .main-icon { width:24px; height:24px; align-self:center;
  border-radius:8px; --mdc-icon-size:16px }
:is(.compact-header,.icon-bottom-right) .title {
  white-space:normal; overflow-wrap:anywhere; text-overflow:clip; line-height:1.15 }
:is(.compact-header,.icon-bottom-right) .value {
  display:flex; flex-wrap:wrap; align-items:baseline; align-self:end; gap:0 3px }
:is(.compact-header,.icon-bottom-right) .number { min-width:0; white-space:normal; overflow-wrap:anywhere }
:is(.compact-header,.icon-bottom-right) .unit { margin-inline-start:0; white-space:nowrap }
.compact-header .value { font-size:min(var(--signature-value-font-size,28px),clamp(20px,calc(31cqw - 10px),28px)) }
.compact-header .unit { font-size:min(var(--signature-value-unit-font-size,16px),clamp(12px,13cqw,16px)) }
.icon-bottom-right { --square-header-row:auto; --square-value-row:minmax(min-content,1fr);
  --square-corner-icon-size:clamp(22px,18cqw,28px) }
.icon-bottom-right .body { min-height:91px; grid-template-columns:minmax(0,1fr) var(--square-corner-icon-size); column-gap:4px }
.icon-bottom-right .title { grid-area:1/1/2/-1; align-self:start }
.icon-bottom-right .main-icon { grid-area:2/2; align-self:end; justify-self:end;
  width:var(--square-corner-icon-size); height:var(--square-corner-icon-size); border-radius:8px; --mdc-icon-size:16px }
.icon-bottom-right .value { grid-area:2/1; --reading-size:clamp(20px,calc(26cqw - 9px),28px);
  font-size:min(var(--signature-value-font-size,28px),var(--reading-size)) }
.icon-bottom-right .value.textual { --reading-size:clamp(20px,calc(19cqw - 5px),28px) }
.icon-bottom-right .unit { font-size:min(var(--signature-value-unit-font-size,16px),clamp(12px,11cqw,16px)) }
.value-right .value { justify-self:right; justify-content:right; text-align:right }
[hidden] { display:none!important }
`;

const views = new WeakMap();

function node(tag, className) {
  const element = document.createElement(tag);
  element.className = className;
  if (tag === 'button') element.type = 'button';
  return element;
}

function viewFor(root) {
  const previous = views.get(root);
  if (previous?.card.parentNode === root) return previous;
  const style = document.createElement('style');
  style.textContent = css;
  const card = node('ha-card', 'square');
  const surface = node('button', 'surface');
  const body = node('div', 'body');
  const icon = node('span', 'main-icon');
  const title = node('div', 'title');
  const value = node('button', 'value');
  const number = node('span', 'number');
  const unit = node('span', 'unit');
  value.append(number, unit);
  const secondary = node('button', 'secondary');
  const art = node('span', 'art');
  art.setAttribute('aria-hidden', 'true');
  const footer = node('div', 'footer');
  const buttons = node('div', 'buttons');
  const alert = node('span', 'alert');
  footer.append(secondary,buttons);
  body.append(icon, title, value, art, footer);
  card.append(surface, body, alert);
  root.replaceChildren(style, card);
  const result = {card, body, surface, icon, title, value, number, unit, secondary, art, buttons, alert, subViews:new Map()};
  views.set(root, result);
  return result;
}

function text(element, value) {
  const next = value == null ? '' : String(value);
  if (element.textContent !== next) element.textContent = next;
}

function secondaryText(element, value, bold) {
  if (element._signatureText === value && element._signatureBold === bold) return;
  element._signatureText = value;
  element._signatureBold = bold;
  const parts = bold ? String(value).split(/(\*\*[^*\n]+\*\*)/g) : [String(value)];
  const result = parts.map((part, i) => {
    if (i % 2 === 0) return document.createTextNode(part);
    const strong = document.createElement('strong');
    strong.textContent = part.slice(2, -2);
    return strong;
  });
  element.replaceChildren(...result);
}

function setArtwork(wrapper, hass, entity, config) {
  // Update stateful HA icons on the existing element. Do not reload the same artwork on each state change.
  const key = JSON.stringify([entity, config.icon, config.image, config.illustration, hass.themes?.darkMode, hass.states?.[entity]?.attributes?.entity_picture, hass.states?.[entity]?.attributes?.icon, !!hass.states?.[entity]]);
  if (wrapper._signatureArt !== key) {
    wrapper.replaceChildren(createArtwork(hass, entity, config));
    wrapper._signatureArt = key;
  }
  const image = wrapper.firstElementChild;
  if (image?.localName === 'ha-state-icon') {
    image.hass = hass;
    image.stateObj = hass.states?.[entity];
  }
  return image;
}

export function squareSubButtons(config) {
  return (config.sub_buttons ?? []).flatMap((button,index) =>
    button ? [{...button,entity:button.entity || config.entity,index}] : []);
}

export function squareCornerBadge(config, buttons) {
  if (config.auto_height || config.controls === 'measure' || buttons.length !== 1) return false;
  const [button] = buttons;
  const displaysName = button.show_name === true || (button.name && button.show_name !== false);
  return button.type === 'badge' && !displaysName && !button.show_state && !button.attribute;
}

function actionsFor(button) {
  if (button.type === 'switch' && !button.tap_action) return {...button,tap_action:{action:'toggle'}};
  return button;
}

function updateSubButtons(view, root, config, hass) {
  const { buttons, card, subViews } = view;
  const all = squareSubButtons(config);
  const visible = all.filter((button) => matchesVisibility(hass, button.visibility, button.entity));
  const indices = new Set(visible.map((button) => button.index));
  for (const [index, sub] of subViews) {
    if (!indices.has(index)) { sub.element.remove(); subViews.delete(index); }
  }
  let previous = null;
  for (const button of visible) {
    let sub = subViews.get(button.index);
    if (!sub) {
      const element = node('button','sub');
      const icon = node('span','sub-icon');
      const label = node('span','sub-label');
      const badge = node('span','sub-alert');
      element.append(icon, label, badge);
      sub = {element, icon, label, badge};
      subViews.set(button.index,sub);
    }
    const {element,icon,label,badge} = sub;
    element.dataset.position = String(button.index + 1);
    element.dataset.pinIndex = String(button.index + 1);
    if (element.previousElementSibling !== previous || element.parentNode !== buttons) {
      buttons.insertBefore(element, previous ? previous.nextElementSibling : buttons.firstElementChild);
    }
    previous = element;
    const state = hass.states?.[button.entity];
    const isSwitch = button.type === 'switch';
    const name = button.name ?? state?.attributes?.friendly_name ?? button.entity ?? '';
    const display = [];
    if (button.show_name === true || (button.name && button.show_name !== false)) display.push(name);
    if (button.show_state || button.attribute) {
      display.push(subButtonReading(hass,button.entity,button));
    }
    const labelText = display.join(' · ');
    text(label,labelText);
    label.hidden = !labelText || isSwitch;
    element.setAttribute('aria-label', [name,...display.filter((part) => part !== name)].filter(Boolean).join(' · '));
    element.title = element.getAttribute('aria-label');
    element.classList.toggle('switch', isSwitch);
    if (isSwitch) {
      element.setAttribute('role','switch');
      element.setAttribute('aria-checked',['on','locked','open'].includes(state?.state) ? 'true' : 'false');
    } else {
      element.removeAttribute('role');
      element.removeAttribute('aria-checked');
    }
    icon.hidden = button.show_icon === false || isSwitch;
    if (!icon.hidden) setArtwork(icon,hass,button.entity,{icon:button.icon});
    applyIndicatorStyle(element,{...button,color:button.color ?? config.color},hass,button.entity);
    const alert = makeAlertBadge(hass,config,button.entity ? [button.entity] : []);
    badge.replaceChildren(...(alert ? [alert] : []));
    bindActions(element,hass,root.host,button.entity,actionsFor(button));
  }
  buttons.toggleAttribute('hidden', visible.length === 0);
  const measure = config.controls === 'measure';
  const corner = squareCornerBadge(config, all);
  buttons.classList.toggle('measure',measure);
  buttons.classList.toggle('corner',corner);
  card.classList.toggle('has-buttons',visible.length > 0);
  card.classList.toggle('has-corner',corner && visible.length > 0);
}

const details = {tap_action:{action:'more-info'}};

export function renderSquare(root, config, hass) {
  const v = viewFor(root);
  const {card, surface, icon, title, value, number, unit, secondary, art, alert} = v;
  const id = config.entity;
  const entity = hass.states?.[id];
  const name = config.name ?? entity?.attributes?.friendly_name ?? id ?? '';
  const secondaryValue = readSecondary(hass,config.secondary,id);
  const hasSecondary = secondaryValue.text.trim() !== '';
  const mainValue = config.state == null ? stateParts(hass,id,config.attribute,config.precision) : {value:String(config.state),unit:'',text:String(config.state)};
  const units = mainValue.unit;
  const illustration = config.illustration || config.image;
  let illustrated = false;
  if (illustration) {
    const result = setArtwork(art,hass,id,config);
    illustrated = !!result && (result.localName === 'img' || !!result.querySelector('img'));
  }
  art.toggleAttribute('hidden', !illustrated);
  // A standalone image already identifies the tile. Explicit show_icon retains both.
  icon.toggleAttribute('hidden', config.show_icon === false || (config.show_icon !== true && !!illustration));
  if (!icon.hidden) {
    setArtwork(icon,hass,id,{icon:config.icon});
    applyIndicatorStyle(icon,config,hass,id);
  }
  card.classList.toggle('no-icon',icon.hidden);
  card.classList.toggle('illustrated',illustrated);
  card.classList.toggle('art-centered',illustrated && config.art_align === 'center');
  card.classList.toggle('card-action-only',config.card_only_action === true);
  const max = numericValue(config.progress_max);
  card.toggleAttribute('data-progress',max > 0);
  if (max > 0) card.style.setProperty('--progress',Math.max(0,Math.min(100,(numericValue(entity?.state) ?? 0)*100/max))+'%');
  else card.style.removeProperty('--progress');
  card.classList.toggle('auto',config.auto_height === true);
  const automaticTile = config.auto_height === true && !illustrated && config.controls !== 'measure';
  const cornerIcon = automaticTile && !icon.hidden && config.icon_position === 'bottom_right';
  card.classList.toggle('compact-header',automaticTile && !cornerIcon && config.compact_header === true);
  card.classList.toggle('icon-bottom-right',cornerIcon);
  card.classList.toggle('value-right',config.value_alignment === 'right');
  card.classList.toggle('no-hover',config.hover === false);
  card.classList.toggle('multiline',config.multiline === true);
  card.classList.toggle('tint',String(config.color_background).toLowerCase() === 'true');
  card.classList.toggle('center-value',config.center_value_without_secondary === true && !hasSecondary && !config.auto_height && !illustrated && config.controls !== 'measure');
  card.style.setProperty('--dp-accent',resolveAccent(config.color));
  const border = resolveAccent(config.border_color,'');
  card.style.boxShadow = border ? 'inset 0 0 0 2px ' + border : '';
  text(title,name);
  title.toggleAttribute('hidden', config.show_name === false);
  if (title.title !== name) title.title = name;
  text(number,mainValue.value);
  text(unit,units);
  value.classList.toggle('textual',cornerIcon && !mainValue.numeric);
  value.toggleAttribute('hidden', config.show_state === false || mainValue.value === '');
  const valueTitle = [mainValue.value,units].filter(Boolean).join(' ');
  if (value.title !== valueTitle) value.title = valueTitle;
  const valueLabel = [name,valueTitle].filter(Boolean).join(' · ');
  if (value.ariaLabel !== valueLabel) value.ariaLabel = valueLabel;
  value.disabled = config.card_only_action === true;
  bindActions(value,hass,root.host,id,details);
  secondary.toggleAttribute('hidden', !hasSecondary);
  secondaryText(secondary,secondaryValue.text,config.secondary_bold === true);
  if (secondary.title !== secondaryValue.text) secondary.title = secondaryValue.text;
  // A plain detail lets taps fall through to the tile. A linked detail opens its own entity.
  secondary.toggleAttribute('disabled', !secondaryValue.entity || config.card_only_action === true);
  secondary.style.pointerEvents = secondaryValue.entity ? '' : 'none';
  if (secondaryValue.entity) bindActions(secondary,hass,root.host,secondaryValue.entity,details);
  if (surface.ariaLabel !== name) surface.ariaLabel = name;
  bindActions(surface,hass,root.host,id,config);
  updateSubButtons(v,root,config,hass);
  const ids = collectEntityIds(config);
  const marker = makeAlertBadge(hass,config,ids);
  alert.classList.toggle('on-icon',!icon.hidden);
  alert.replaceChildren(...(marker ? [marker] : []));
  applyAlertTint(card,hass,config,ids);
}
