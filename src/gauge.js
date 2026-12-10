import {numberFormatter} from './number-format.js';
import { numericValue, resolveAccent } from './appearance.js';
import { node, text } from './card-dom.js';
import { bindActions, createIcon, formatState, makeAlertBadge } from './common.js';
import { dialScaleStyles, mountDialScale } from './dial-scale.js';
import { stateParts } from './value.js';
import { readingCardStyles, mountReadingSections, paintReadingSections } from './reading-sections.js';

const styles = dialScaleStyles + readingCardStyles + `
:host { container-type:inline-size }
ha-card { --dial-tick:color-mix(in srgb,var(--ink) 28%,var(--surface)) }
.heading { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:6px }
.identity { display:flex; align-items:center; min-width:0; gap:8px; flex:1 1 112px }
button.identity {
  border:0; padding:0; color:inherit; background:none; font:inherit; text-align:start; cursor:pointer;
}
button.identity:focus-visible { outline:2px solid var(--primary-color,#2196f3); border-radius:8px }
.icon {
  display:grid; position:relative; flex:none; place-items:center; width:34px; height:34px; --mdc-icon-size:17px;
  border-radius:var(--signature-icon-border-radius,11px); color:var(--tone);
  background:color-mix(in srgb,var(--tone) 15%,var(--surface));
}
.name { display:block; font-size:var(--signature-name-font-size,14px); font-weight:var(--signature-font-weight-semibold,600) }
.name,.subtitle,.badge,.label,.measurement-name { overflow-wrap:anywhere }
.subtitle,.label,.bounds,.measurement-name { color:var(--quiet); font-size:var(--signature-caption-font-size,12px) }
.heading:has(.name[hidden]) .subtitle { display:block }
.badge {
  max-width:100%; padding:3px 8px; border-radius:12px;
  background:color-mix(in srgb,var(--badge-tone,var(--quiet)) 15%,var(--surface));
  font-size:var(--signature-caption-font-size,12px); font-weight:var(--signature-font-weight-semibold,600);
}
button.badge { position:relative; border:0; color:inherit; font-family:inherit; cursor:pointer }
button.badge:focus-visible { outline:2px solid var(--primary-color,#2196f3) }
@media (pointer:coarse) {
  button.badge::before { content:""; position:absolute; inset:50% 0 auto; height:44px; transform:translateY(-50%) }
}
.gauge-area { position:relative; width:min(100%,174px); margin-inline:auto }
.gauge { text-align:center; container-type:inline-size }
.measure-action {
  position:absolute; inset:0; z-index:3; border:0; border-radius:8px;
  padding:0; background:none; cursor:pointer;
}
.measure-action:focus-visible { outline:2px solid var(--primary-color,#2196f3) }
.face { position:relative; isolation:isolate; aspect-ratio:1 }
.reading { position:absolute; inset:23% 14%; display:grid; align-content:center; gap:4px; line-height:1.12 }
.number { font-size:clamp(16px,19cqi,31px); font-weight:var(--signature-font-weight-semibold,600); overflow-wrap:anywhere; letter-spacing:-.04em }
.unit { margin-inline-start:.26em; font-size:.55em; color:var(--quiet); font-weight:400; letter-spacing:0 }
.unit:empty { display:none }
.bounds {
  position:relative; z-index:2; justify-content:space-between; display:flex; gap:6px;
  width:74%; margin:-23px auto 0; overflow-wrap:anywhere;
}
.measurements {
  display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); grid-template-rows:auto auto;
  margin:2px 0 0; padding:7px 4px; gap:3px 4px; text-align:center;
  border-radius:var(--signature-icon-border-radius,11px);
  background:color-mix(in srgb,var(--ink) 5%,var(--surface));
}
.measurements > div { position:relative; display:grid; grid-row:span 2; grid-template-rows:subgrid; min-width:0 }
.measurement-name,.measurement-value { margin:0; line-height:1.2 }
.measurement-name { align-self:end }
.measurement-value {
  font-size:var(--signature-value-unit-font-size,16px);
  font-weight:var(--signature-font-weight-semibold,600); overflow-wrap:anywhere;
}
.measurement-value .unit { font-size:var(--signature-caption-font-size,12px) }
@container (min-width:270px) {
  .side-sections {
    grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);
    align-items:center;
  }
  .side-sections > .heading,.side-sections > .measurements { grid-column:1 / -1 }
  .side-sections > .reading-sections { grid-column:2; grid-row:2 }
  .side-sections .reading-section:first-child { border-top:0 }
  .side-sections .section-reading { flex-wrap:wrap }
}
`;

const views = new WeakMap();
const hasAction = action => action && (action.action ?? action) !== 'none';

function mountMeasureAction(parent, action) {
  if (hasAction(action)) return node('button', 'measure-action', parent);
}

function paintMeasureAction(button, hass, host, entity, action, label, reading) {
  if (!button) return;
  button.setAttribute('aria-label', [label, reading].filter(Boolean).join(' · '));
  bindActions(button, hass, host, entity, {tap_action:action});
}

function mount(root, config) {
  const style = node('style');
  style.textContent = styles;
  const card = node('ha-card');
  card.classList.toggle('side-sections', config.sections_position === 'side' && !!config.sections?.length);
  root.replaceChildren(style, card);
  const heading = node('div', 'heading', card);
  const actionable = [config.tap_action, config.hold_action, config.double_tap_action].some(hasAction);
  const identity = node(actionable ? 'button' : 'div', 'identity', heading);
  const icon = node('span', 'icon', identity);
  const glyph = createIcon('mdi:gauge');
  icon.append(glyph);
  const identityText = node('span', null, identity);
  const name = node('span', 'name', identityText);
  const subtitle = node('span', 'subtitle', identityText);
  const badge = node(hasAction(config.badge?.tap_action) ? 'button' : 'span', 'badge', heading);
  const gaugeArea = node('div', 'gauge-area', card);
  const gauge = node('div', 'gauge', gaugeArea);
  const gaugeAction = mountMeasureAction(gaugeArea, config.value_tap_action);
  const face = node('div', 'face', gauge);
  const {paintDial} = mountDialScale(face);
  const reading = node('div', 'reading', face);
  const label = node('span', 'label', reading);
  const number = node('div', 'number', reading);
  const value = node('span', null, number);
  const unit = node('span', 'unit', number);
  const bounds = node('div', 'bounds', gauge);
  const lower = node('span', null, bounds);
  const upper = node('span', null, bounds);
  const strip = node('dl', 'measurements', card);
  const measurements = (config.information ?? []).map(item => {
    const cell = node('div', null, strip);
    const description = node('dt', 'measurement-name', cell);
    const row = node('dd', 'measurement-value', cell);
    return {description, value:node('span', null, row), unit:node('span', 'unit', row),
      action:mountMeasureAction(cell, item.tap_action)};
  });
  strip.hidden = !measurements.length;
  const sections = mountReadingSections(card, config.sections ?? []);
  return {config, card, heading, identity, icon, glyph, name, subtitle, badge, gauge, paintDial,
    label, value, unit, lower, upper, gaugeAction, measurements, sections};
}

function paintReading(target, hass, config, precision) {
  const reading = stateParts(hass, config.entity, config.attribute, precision, config.fixed_precision);
  text(target.value, reading.numeric ? reading.value : '—');
  const unit = reading.numeric ? config.unit ?? reading.unit : '';
  text(target.unit, unit);
  return unit;
}

export function renderGauge(root, config, hass, rawConfig) {
  let view = views.get(root);
  if (!view || view.config !== rawConfig) {
    view = mount(root, rawConfig);
    views.set(root, view);
  }
  const state = hass.states[config.entity];
  const entityName = state?.attributes.friendly_name ?? config.entity;
  const isFrench = (hass.language || hass.locale?.language || '').startsWith('fr');
  const name = config.name || entityName || (isFrench ? 'Jauge' : 'Gauge');
  const label = config.label || entityName || name;
  view.card.style.setProperty('--tone', resolveAccent(config.color));
  view.glyph.icon = config.icon || state?.attributes.icon || 'mdi:gauge';
  text(view.name, name);
  view.name.hidden = config.show_name === false;
  text(view.subtitle, config.subtitle);
  view.subtitle.hidden = !config.subtitle;
  view.icon.querySelector('.signature-alert-badge')?.remove();
  const alert = makeAlertBadge(hass, config);
  if (alert) view.icon.append(alert);
  view.icon.hidden = config.show_name === false && !alert;
  view.identity.hidden = view.name.hidden && view.subtitle.hidden && view.icon.hidden;
  if (view.identity.localName === 'button') bindActions(view.identity, hass, root.host, config.entity, config);

  const status = config.badge;
  const statusText = status?.name || (status?.entity ? formatState(hass, status.entity) : '');
  text(view.badge, statusText);
  view.badge.hidden = !statusText;
  view.heading.hidden = view.identity.hidden && view.badge.hidden;
  view.badge.style.setProperty('--badge-tone', resolveAccent(status?.color, 'var(--quiet)'));
  if (view.badge.localName === 'button') bindActions(view.badge, hass, root.host, status.entity ?? config.entity, status);

  const {min = 0, max = 100, precision = 1} = config;
  const raw = config.attribute ? state?.attributes[config.attribute] : state?.state;
  const value = numericValue(raw);
  const fraction = value === null ? null : Math.max(0, Math.min(1, (value - min) / (max - min)));
  view.paintDial(fraction || null);
  text(view.label, label);
  const unit = paintReading(view, hass, config, precision);
  const caption = [view.value.textContent, unit].filter(Boolean).join(' ');
  paintMeasureAction(view.gaugeAction, hass, root.host, config.entity, config.value_tap_action, label, caption);
  const boundUnit = config.unit ?? (config.attribute ? '' : state?.attributes.unit_of_measurement ?? '');
  const boundsFormat = numberFormatter(hass, 6);
  const bound = value => [boundsFormat.format(value), boundUnit].filter(Boolean).join(' ');
  text(view.lower, bound(min));
  text(view.upper, bound(max));
  if (value === null) {
    for (const attr of ['role','aria-label','aria-valuemin','aria-valuemax','aria-valuenow','aria-valuetext']) view.gauge.removeAttribute(attr);
  } else {
    view.gauge.setAttribute('role','meter');
    view.gauge.setAttribute('aria-label', label);
    view.gauge.setAttribute('aria-valuemin', min);
    view.gauge.setAttribute('aria-valuemax', max);
    view.gauge.setAttribute('aria-valuenow', Math.max(min, Math.min(max, value)));
    view.gauge.setAttribute('aria-valuetext', caption);
  }
  view.measurements.forEach((row, index) => {
    const item = config.information[index];
    const label = item.name || hass.states[item.entity]?.attributes.friendly_name || item.entity;
    text(row.description, label);
    const unit = paintReading(row, hass, item, item.precision ?? precision);
    const caption = [row.value.textContent, unit].filter(Boolean).join(' ');
    paintMeasureAction(row.action, hass, root.host, item.entity, item.tap_action, label, caption);
  });
  paintReadingSections(view.sections, config, hass, root.host);
}
