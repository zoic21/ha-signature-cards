import {node} from './card-dom.js';
import {profileFields} from './schedule-data.js';

// Both the room thermostat and the overview use the same schedule editor.
export function openSchedule(root,config,hass,name,label,{focus,onWeekChange,onConflict,onClose} = {}) {
  const dialog = node('dialog','schedule-dialog',root);
  dialog.setAttribute('aria-label',label);
  const schedule = node('signature-schedule',null,dialog);
  function close() {
    if (!dialog.parentNode) return;
    dialog.close();
    dialog.remove();
    onClose?.();
  }
  function update(next) {
    schedule.preview = root.host.preview;
    schedule.editMode = root.host.editMode;
    schedule.hass = next;
  }
  schedule.closeSchedule = close;
  schedule.scheduleFocus = focus;
  schedule.onWeekChange = onWeekChange;
  schedule.onWeekConflict = onConflict;
  schedule.setConfig({type:'custom:signature-schedule',entity:config.schedule_entity,
    climate_entity:config.entity,profiles_entity:config.profiles_entity,name,pin:config.pin,
    order_entity:config.order_entity,automation_entity:config.automation_entity,
    temperature_humide:config.temperature_humide,
    ...Object.fromEntries(profileFields.map(key => [key,config[key]]))});
  update(hass);
  dialog.addEventListener('close',close);
  dialog.addEventListener('click',event => {
    event.stopPropagation();
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
  });
  dialog.addEventListener('keydown',event => event.stopPropagation());
  dialog.showModal();
  return {close,update};
}
