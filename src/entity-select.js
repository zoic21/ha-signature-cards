import {node} from './card-dom.js';
import {runAction} from './common.js';

// Keep one native select so background state pushes preserve keyboard focus.
export function entitySelect(host) {
  const el = node('select','sub selector');
  let context, lastOptions, reported;
  el.addEventListener('change',() => {
    if (!context || el.disabled) return;
    const {hass,id,domain,media} = context;
    const value = el.value;
    // A PIN prompt or cancelled action must never display an unconfirmed option.
    el.value = reported;
    runAction(hass,host,id,{action:'perform-action',perform_action:domain + (media ? '.select_source' : '.select_option'),
      target:{entity_id:id},data:media ? {source:value} : {option:value}},el);
  });
  function update(hass,id,label,disabled = false) {
    const domain = id?.split('.')[0], media = domain === 'media_player';
    context = {hass,id,domain,media};
    const entity = hass.states?.[id];
    const options = entity?.attributes?.[media ? 'source_list' : 'options'] || [];
    const key = JSON.stringify(options);
    if (key !== lastOptions) {
      el.replaceChildren(...options.map(value => new Option(value,value)));
      lastOptions = key;
    }
    reported = (media ? entity?.attributes.source : entity?.state) ?? '';
    el.value = reported;
    el.disabled = disabled || !options.length || !['select','input_select','media_player'].includes(domain)
      || ['unknown','unavailable'].includes(entity?.state);
    el.setAttribute('aria-label',label || entity?.attributes?.friendly_name || id);
  }
  return {el,update};
}
