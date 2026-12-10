import { resolveAccent } from './appearance.js';
import { node, text } from './card-dom.js';
import { createIcon, makeAlertBadge } from './common.js';
import { mountReadingSections, paintReadingSections, readingCardStyles } from './reading-sections.js';

const styles = readingCardStyles + `
.details-heading { display:flex; align-items:center; gap:8px; min-width:0 }
.headingless-details { padding-block:7px }
.headingless-details .reading-section:first-child { border-top:0 }
.details-name {
  margin:0; overflow-wrap:anywhere; font-size:var(--signature-name-font-size,14px);
  font-weight:var(--signature-font-weight-semibold,600);
}
.details-icon {
  display:grid; position:relative; flex:none; place-items:center; width:34px; height:34px; --mdc-icon-size:17px;
  border-radius:var(--signature-icon-border-radius,11px); color:var(--tone);
  background:color-mix(in srgb,var(--tone) 15%,var(--surface));
}
@media (pointer:coarse) {
  .section-reading:is(button) { min-height:28px }
  details .section-reading:is(button) { min-height:32px }
}
`;
const views = new WeakMap();
const defaultIcon = 'mdi:format-list-bulleted';

function mount(root, config) {
  const style = node('style');
  style.textContent = styles;
  const card = node('ha-card');
  root.replaceChildren(style, card);
  const heading = node('header', 'details-heading', card);
  heading.hidden = config.show_name === false;
  card.classList.toggle('headingless-details', heading.hidden);
  const icon = node('span', 'details-icon', heading);
  const glyph = createIcon(defaultIcon);
  icon.append(glyph);
  const name = node('h2', 'details-name', heading);
  const sections = mountReadingSections(card, config.sections ?? []);
  return {config, card, icon, glyph, name, sections};
}

export function renderDetails(root, config, hass, rawConfig) {
  let view = views.get(root);
  if (!view || view.config !== rawConfig) {
    view = mount(root, rawConfig);
    views.set(root, view);
  }
  const french = (hass.language || hass.locale?.language || '').startsWith('fr');
  text(view.name, config.name || (french ? 'Détails' : 'Details'));
  view.glyph.icon = config.icon || defaultIcon;
  view.card.style.setProperty('--tone', resolveAccent(config.color));
  view.icon.querySelector('.signature-alert-badge')?.remove();
  const badge = makeAlertBadge(hass, config);
  if (badge) view.icon.append(badge);
  paintReadingSections(view.sections, config, hass, root.host);
}
