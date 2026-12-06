import {node, text} from './card-dom.js';
import {createIcon, formatState, runAction} from './common.js';

export const selectorStyles = `
.selector {position:relative;min-width:0;max-width:100%;border-radius:var(--pill,12px);}
.selector-dropdown {display:inline-flex;min-width:0;max-width:100%;min-height:inherit;border-radius:inherit}
.selector .select-face {
  display:inline-flex;align-items:center;justify-content:center;gap:4px;
  min-width:0;max-width:100%;min-height:inherit;padding:0 6px;border-radius:inherit;
}
.selector .caption {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.selector .chevron {flex:none;--mdc-icon-size:16px}
.selector-icon {display:inline-flex;flex:none;--mdc-icon-size:18px}
.selector-fallback {position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
.selector-dropdown:defined + .selector-fallback,
.selector-dropdown:not(:defined) > ha-dropdown-item {display:none}
.selector:has(.selector-fallback:focus-visible) {outline:2px solid var(--primary-color,#2196f3);outline-offset:-2px}
.selector-dropdown::part(menu) {
  min-width:120px;padding:4px;border-radius:var(--signature-control-border-radius,14px);
}
.selector-dropdown {--wa-color-surface-raised:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)))}
`;

const optionText = value => value;

export function optionSelect(onChoose, face = node('button','select-face')) {
  const ownsFace = !face.firstChild;
  const icon = ownsFace ? node('span','selector-icon',face) : null;
  const caption = ownsFace ? node('span','caption',face) : null;
  const chevron = createIcon('mdi:chevron-down');
  chevron.className = 'chevron';
  face.append(chevron);
  face.slot = 'trigger';
  const el = node('div','sub selector');
  const menu = node('ha-dropdown','selector-dropdown',el);
  menu.setAttribute('placement','bottom-end');
  menu.append(face);
  const select = node('select','selector-fallback',el);
  let options = [], lastOptions, lastOptionLabel, reported, items = [], lastIcon;

  function choose(value, origin) {
    if (select.disabled || value === reported || !options.includes(value)) return;
    onChoose(value, origin);
  }
  menu.addEventListener('wa-select', event => choose(event.detail?.item?.value,face));
  select.addEventListener('change', () => {
    const value = select.value;
    select.value = reported;
    choose(value,select);
  });

  function update({ values, value, label, caption: display, glyph, disabled = false, optionLabel = optionText }) {
    options = values;
    const key = JSON.stringify(options);
    if (key !== lastOptions || optionLabel !== lastOptionLabel) {
      // Keep the trigger, keyboard focus and open menu on unrelated state updates.
      for (const item of items) item.remove();
      items = options.map(value => {
        const item = node('ha-dropdown-item');
        item.setAttribute('value',value);
        text(item,optionLabel(value));
        return item;
      });
      menu.append(...items);
      select.replaceChildren(...options.map(value => new Option(optionLabel(value),value)));
      lastOptions = key;
      lastOptionLabel = optionLabel;
    }
    reported = value;
    select.value = reported;
    for (const item of items) item.toggleAttribute('selected',item.getAttribute('value') === reported);
    select.disabled = face.disabled = disabled || !options.length;
    if (select.disabled && menu.open) menu.open = false;
    select.setAttribute('aria-label',label);
    face.setAttribute('aria-label',label);
    face.title = label;
    face.tabIndex = customElements.get('ha-dropdown') ? 0 : -1;
    if (ownsFace) {
      text(caption,display);
      if (glyph !== lastIcon) {
        icon.replaceChildren(...glyph ? [createIcon(glyph)] : []);
        lastIcon = glyph;
      }
      icon.hidden = !glyph;
    }
  }
  return {el,face,chevron,select,update};
}

export function entitySelect(host, face, optionLabel) {
  let context;
  const control = optionSelect((value, origin) => {
    const {hass,id,domain,media} = context;
    runAction(hass,host,id,{action:'perform-action',perform_action:domain + (media ? '.select_source' : '.select_option'),
      target:{entity_id:id},data:media ? {source:value} : {option:value}},origin);
  },face);
  return {
    ...control,
    update(hass,id,label,disabled = false,config = {}) {
      const domain = id?.split('.')[0], media = domain === 'media_player';
      const entity = hass.states?.[id];
      const list = entity?.attributes?.[media ? 'source_list' : 'options'];
      const values = Array.isArray(list) ? list : [];
      const value = (media ? entity?.attributes?.source : entity?.state) ?? '';
      const title = label || entity?.attributes?.friendly_name || id || '—';
      const current = optionLabel ? (values.includes(value) ? optionLabel(value) : '—')
        : media ? value : entity && formatState(hass,id);
      context = {hass,id,domain,media};
      control.update({
        values, value, label:title, optionLabel,
        caption:config.show_state === false ? config.name : current || config.name || title,
        glyph:config.show_icon === false ? undefined : config.icon,
        disabled:disabled || !['select','input_select','media_player'].includes(domain)
          || ['unknown','unavailable'].includes(entity?.state),
      });
    },
  };
}
