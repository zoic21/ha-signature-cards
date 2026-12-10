import { resolveAccent } from './appearance.js';
import { node, text } from './card-dom.js';
import { bindActions, createIcon } from './common.js';
import { stateParts } from './value.js';

export const readingCardStyles = `
:host { display:block; min-width:0 }
* { box-sizing:border-box }
:host([hidden]),[hidden] { display:none !important }
ha-card {
  --surface:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --reading-section-gap:9px;
  display:grid; gap:var(--reading-section-gap); min-width:0; padding:13px;
  color:var(--ink); background:var(--surface);
  border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--ink) 5%,transparent));
  border-radius:var(--signature-card-border-radius,22px);
  box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0 / 6%)));
  font-family:var(--signature-font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif);
  font-variant-numeric:tabular-nums;
}
.reading-section { min-width:0; border-top:1px solid color-mix(in srgb,var(--ink) 10%,var(--surface)) }
.reading-section:not(:last-child) { padding-block-end:var(--reading-section-gap) }
.reading-section.section-inline { padding-block:calc(var(--reading-section-gap) / 2) }
.section-title { margin:8px 0 2px; color:var(--ink); font-size:13px; font-weight:var(--signature-font-weight-semibold,600) }
.section-summary { display:flex; align-items:center; justify-content:space-between; gap:6px; min-height:36px; margin:0; cursor:pointer; list-style:none }
.section-summary::-webkit-details-marker { display:none }
.section-summary ha-icon,.reading-action ha-icon { color:var(--quiet); --mdc-icon-size:16px }
details[open] .section-summary ha-icon { transform:rotate(90deg) }
.section-items { display:grid; gap:1px; min-width:0; padding-top:5px }
.section-title + .section-items { padding-top:0 }
details .section-items { padding:0 0 4px }
.section-inline .section-items { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:2px 12px; padding:0 }
.section-reading {
  display:flex; align-items:baseline; gap:3px 8px; justify-content:space-between; min-width:0;
  width:100%; min-height:22px; background:none; border:0; padding:2px 0;
  color:var(--ink); font:inherit; font-size:var(--signature-caption-font-size,12px); line-height:1.35; text-align:start;
}
.section-inline .section-reading { width:auto; flex-wrap:wrap; align-items:center; justify-content:flex-start; column-gap:5px }
.section-reading .reading-name { color:var(--quiet); min-width:0; overflow-wrap:anywhere }
.section-reading .reading-state { font-weight:var(--signature-font-weight-semibold,600); text-align:end; overflow-wrap:anywhere }
.section-reading:has(.reading-dot:not([hidden])) { justify-content:flex-start }
.section-reading:is(button) { cursor:pointer }
.section-reading:is(button),.reading-action { align-items:center }
.section-reading:focus-visible,.section-summary:focus-visible { outline:2px solid var(--primary-color,#2196f3); border-radius:5px }
.reading-action .reading-name { color:var(--ink) }
.reading-dot { flex:0 0 6px; width:6px; height:6px; border-radius:50%; background:var(--reading-tone,var(--quiet)); align-self:center }
@media (pointer:coarse) {
  .section-summary,.section-reading:is(button) { min-height:34px }
  details .section-reading:is(button),details .section-summary { min-height:40px }
}
`;

export function mountReadingSections(card, sections, defaultAction) {
  if (!sections.length) return [];
  const container = node('div', 'reading-sections', card);
  return sections.map(section => {
    const group = node(section.collapsible ? 'details' : 'section', 'reading-section', container);
    group.classList.toggle('section-inline', section.layout === 'inline');
    const heading = node(section.collapsible ? 'summary' : 'h3', 'section-title', group);
    const title = node('span', null, heading);
    if (section.collapsible) {
      heading.classList.add('section-summary');
      heading.append(createIcon('mdi:chevron-right'));
    } else heading.hidden = !section.name;
    const items = node('div', 'section-items', group);
    const rows = section.items.map(item => {
      const row = node(item.tap_action || item.entity && defaultAction ? 'button' : 'div', 'section-reading', items);
      const dot = node('span', 'reading-dot', row);
      dot.setAttribute('aria-hidden', 'true');
      const name = node('span', 'reading-name', row);
      const value = node('span', 'reading-state', row);
      if (item.tap_action && !item.entity) {
        row.classList.add('reading-action');
        row.append(createIcon('mdi:chevron-right'));
      }
      return {row, dot, name, value};
    });
    return {title, rows, defaultAction};
  });
}

function sectionReading(hass, item, precision) {
  if (item.state != null) return item.state;
  if (!item.entity) return '';
  const entity = hass.states[item.entity];
  const raw = item.attribute ? entity?.attributes[item.attribute] : entity?.state;
  if (raw == null || ['unknown','unavailable'].includes(raw)) return '—';
  const reading = stateParts(hass, item.entity, item.attribute, item.precision ?? precision, item.fixed_precision);
  return reading.numeric ? [reading.value, item.unit ?? reading.unit].filter(Boolean).join(' ') : reading.text;
}

export function paintReadingSections(views, config, hass, host) {
  views.forEach(({title, rows, defaultAction}, index) => {
    const section = config.sections[index];
    text(title, section.name);
    rows.forEach(({row, dot, name, value}, itemIndex) => {
      const item = section.items[itemIndex];
      const state = hass.states[item.entity];
      const label = item.name ?? (item.state == null ? state?.attributes.friendly_name ?? item.entity : '');
      const caption = sectionReading(hass, item, config.precision ?? 1);
      text(name, label);
      name.hidden = !label;
      text(value, caption);
      value.hidden = caption == null || caption === '';
      dot.hidden = !item.color;
      if (item.color) row.style.setProperty('--reading-tone', resolveAccent(item.color, 'var(--quiet)'));
      if (item.tap_action) bindActions(row, hass, host, item.entity, item);
      else if (item.entity && defaultAction) bindActions(row, hass, host, item.entity, { ...item, tap_action:defaultAction });
    });
  });
}
