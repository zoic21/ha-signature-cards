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
.section-caption { display:flex; align-items:center; gap:8px; min-width:0; overflow-wrap:anywhere }
.section-summary > ha-icon,.reading-action > ha-icon { color:var(--quiet); --mdc-icon-size:16px }
details[open] .section-summary > ha-icon { transform:rotate(90deg) }
.section-icon {
  display:grid; place-items:center; flex:none; width:var(--section-icon-size,28px); height:var(--section-icon-size,28px);
  border-radius:var(--signature-icon-border-radius,10px); color:var(--section-tone);
  background:color-mix(in srgb,var(--section-tone) 15%,var(--surface)); --mdc-icon-size:16px;
}
.section-tile {
  display:grid; grid-template-columns:minmax(0,1fr); align-items:center;
  gap:0 8px; padding-block:4px; border-top:0;
}
.section-tile:not(:last-child) { padding-block-end:4px }
.section-tile.with-icon { grid-template-columns:auto minmax(0,1fr) }
.section-tile > .section-icon { grid-row:1 / span 2 }
.section-tile .section-title {
  margin:0; color:var(--quiet); font-size:var(--signature-caption-font-size,12px); font-weight:400;
}
.section-tile .section-items { display:flex; flex-wrap:wrap; align-items:baseline; gap:0 5px }
.section-tile .section-reading { width:auto; gap:4px; }
.section-tile .reading-state { text-align:start; font-size:var(--signature-value-unit-font-size,16px) }
.section-tile .section-reading + .section-reading .reading-state {
  color:var(--quiet); font-size:var(--signature-caption-font-size,12px); font-weight:400;
}
.section-tile .section-reading + .section-reading .reading-state::before { content:"· " }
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
    const tile = section.layout === 'tile' && !section.collapsible && !!section.name;
    group.classList.toggle('section-tile', tile);
    group.classList.toggle('section-inline', section.layout === 'inline');
    const heading = node(section.collapsible ? 'summary' : 'h3', 'section-title', group);
    const caption = node('span', 'section-caption', heading);
    if (section.icon) {
      const icon = node('span', 'section-icon', caption);
      icon.append(createIcon(section.icon));
      group.style.setProperty('--section-tone', resolveAccent(section.color, 'var(--quiet)'));
      group.classList.add('with-icon');
      if (tile) group.prepend(icon);
    }
    const title = node('span', null, caption);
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
    return {title, rows, defaultAction, tile};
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
  views.forEach(({title, rows, defaultAction, tile}, index) => {
    const section = config.sections[index];
    text(title, section.name);
    rows.forEach(({row, dot, name, value}, itemIndex) => {
      const item = section.items[itemIndex];
      const state = hass.states[item.entity];
      const label = item.name ?? (item.state == null ? state?.attributes.friendly_name ?? item.entity : '');
      const caption = sectionReading(hass, item, config.precision ?? 1);
      text(name, label);
      name.hidden = tile || !label;
      text(value, caption);
      value.hidden = caption == null || caption === '';
      if (tile && row.localName === 'button') row.setAttribute('aria-label', [label || section.name, caption].filter(Boolean).join(' · '));
      dot.hidden = !item.color;
      if (item.color) row.style.setProperty('--reading-tone', resolveAccent(item.color, 'var(--quiet)'));
      if (item.tap_action) bindActions(row, hass, host, item.entity, item);
      else if (item.entity && defaultAction) bindActions(row, hass, host, item.entity, { ...item, tap_action:defaultAction });
    });
  });
}
