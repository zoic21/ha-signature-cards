import {node,text} from './card-dom.js';
import {createIcon} from './common.js';
import {changeSlot,clock,dayLength,days,intervals,localTime,profiles,seconds,validTarget} from './schedule-data.js';

function button(parent,cls,caption,click,icon) {
  const element = node('button',cls,parent);
  if (icon) {
    element.setAttribute('aria-label',caption);
    element.title = caption;
    element.append(createIcon('mdi:'+icon));
  } else text(element,caption);
  element.onclick = click;
  return element;
}

// Native time inputs cannot display 24:00. Keep the end of day distinct from 00:00.
function timeInput(parent,label,time,t,end = false) {
  const field = node('div','time-field',parent);
  text(node('span','caption',field),label);
  const digits = node('div','digits',field);
  function part(caption,limit,selected) {
    if (digits.childElementCount) text(node('span',null,digits),':');
    const select = node('select',null,digits);
    select.setAttribute('aria-label',label+' · '+caption);
    for (let i=0;i<limit;i++) select.add(new Option(String(i).padStart(2,'0'),i));
    select.value = selected;
    return select;
  }
  const h = part(t('heures','hours'),end ? 25 : 24,Math.floor(time/3600));
  const m = part(t('minutes','minutes'),60,Math.floor(time%3600/60));
  const s = time%60 ? part(t('secondes','seconds'),60,time%60) : null;
  field.append(createIcon('mdi:clock-outline'));
  field.onclick = event => {
    if (event.target.closest('select')) return;
    h.focus();
    try { h.showPicker?.(); } catch { /* The browser may restrict pickers in embedded dashboards. */ }
  };
  return () => {
    for (const part of s ? [m,s] : [m]) {
      part.disabled = h.value === '24';
      if (part.disabled) part.value = 0;
    }
    return Number(h.value)*3600 + Number(m.value)*60 + Number(s?.value || 0);
  };
}

function check(parent,caption,checked = false) {
  const label = node('label','check',parent);
  const input = node('input',null,label);
  input.type = 'checkbox';
  input.checked = checked;
  text(node('span',null,label),caption);
  return input;
}

function duration(time,t) {
  if (time === dayLength) return t('Journée entière','All day');
  if (time%60) return clock(time);
  const minutes = time%3600/60;
  if (time < 3600) return minutes+' min';
  return Math.floor(time/3600)+' h'+(minutes ? ' '+String(minutes).padStart(2,'0') : '');
}

const icons = {home:'home-outline',idle:'leaf',night:'weather-night',away:'door-open',
  fixed:'thermometer',vacances:'beach',avance_h:'clock-start'};

function numberInput(parent,label,initial,bounds,t,update,strict = false) {
  const suffix = strict ? ' · '+label : '';
  const controls = node('div','adjust',parent);
  const minus = button(controls,'decrease',t('Diminuer','Decrease')+suffix,() => adjust(-1),'minus');
  const input = node('input',null,controls);
  input.type = 'number';
  input.inputMode = 'decimal';
  input.step = strict ? bounds.step : 'any';
  input.min = bounds.min;
  input.max = bounds.max;
  input.setAttribute('aria-label',label+' ('+bounds.unit+')');
  input.value = initial ?? '';
  const optional = Number.isFinite(bounds.suggestion);
  if (optional) input.placeholder = '—';
  text(node('span',null,controls),bounds.unit);
  const plus = button(controls,'increase',t('Augmenter','Increase')+suffix,() => adjust(1),'plus');
  function adjust(direction) {
    const next = Number.isFinite(input.valueAsNumber) ? input.valueAsNumber + direction*bounds.step
      : bounds.suggestion ?? bounds.min;
    input.value = Math.max(bounds.min,Math.min(bounds.max,Number(next.toFixed(3))));
    update();
  }
  return () => {
    const value = input.valueAsNumber;
    const empty = optional && !input.value && !input.validity.badInput;
    minus.disabled = empty || value <= bounds.min;
    plus.disabled = value >= bounds.max;
    return empty ? null : input.validity.valid ? value : NaN;
  };
}

export function updateProfileLabels(parent,reading,temp) {
  for (const label of parent.querySelectorAll('.profile-temp')) {
    const value = reading(label.parentElement.dataset.tone);
    text(label,Number.isFinite(value) ? temp(value) : '');
    label.hidden = !Number.isFinite(value);
  }
}

function profilePicker(parent,{row,t,reading,temp,bounds},update) {
  const old = row.block?.data?.target;
  const known = typeof old === 'string' && Object.hasOwn(profiles,old);
  const initial = !row.block ? 'home' : !validTarget(old) ? null : known ? old : typeof old === 'number' ? 'fixed' : 'custom';
  let selected = initial;
  const title = t('Profil','Profile');
  text(node('strong','profile-heading',parent),title);
  const grid = node('div','profile-grid',parent);
  grid.setAttribute('role','group');
  grid.setAttribute('aria-label',title);
  const choices = [];
  function choice(key,caption) {
    const btn = button(grid,'choice','',() => {
      selected = key;
      update();
    });
    btn.dataset.tone = key;
    if (icons[key]) btn.append(createIcon('mdi:'+icons[key]));
    text(node('span','choice-name',btn),caption);
    const tick = createIcon('mdi:check');
    tick.className = 'tick';
    btn.append(tick);
    choices.push(btn);
    return btn;
  }
  for (const [key,label] of Object.entries(profiles)) {
    const btn = choice(key,t(...label));
    node('strong','profile-temp',btn);
  }
  updateProfileLabels(grid,reading,temp);
  const fixed = choice('fixed',t('Fixe','Fixed'));
  const amount = node('strong',null,fixed);
  const customName = old === 'humidite' ? t('Conserver l’ancien créneau','Keep existing slot') : String(old);
  if (initial === 'custom') choice('custom',customName);

  const stepper = node('div','fixed-value',parent);
  const label = t('Température fixe','Fixed temperature');
  text(node('span','caption',stepper),label);
  const defaultValue = [reading(initial),bounds.current,reading('home')].find(v=>Number.isFinite(v) && v>=bounds.min && v<=bounds.max);
  const readFixed = numberInput(stepper,label,typeof old === 'number' ? old : defaultValue,bounds,t,update);
  const originalName = known ? t(...profiles[old]) : initial === 'fixed' ? temp(old)
    : old === 'humidite' ? t('le profil existant','existing profile') : old;
  return {originalName,read() {
    for (const btn of choices) btn.setAttribute('aria-pressed',String(btn.dataset.tone === selected));
    stepper.hidden = selected !== 'fixed';
    const value = readFixed();
    text(amount,Number.isFinite(value) ? temp(value) : '—');
    if (selected === 'fixed') {
      if (!Number.isFinite(value)) throw Error();
      return value;
    }
    return selected === 'custom' ? old : selected;
  }};
}

function slotForm(parent,options,update) {
  const {row,blocks,dayNames,day,t} = options;
  const heading = node('div','slot-heading',parent);
  text(node('strong',null,heading),dayNames[day]);
  const length = node('span','caption',heading);
  const actions = node('div','slot-actions',heading);
  const editor = node('div','slot-editor',parent);
  const fields = node('div','times',editor);
  const start = timeInput(fields,t('Début','Start'),row.start,t);
  const end = timeInput(fields,t('Fin','End'),row.end,t,true);
  const picker = profilePicker(editor,options,update);
  const prev = blocks[row.index-1], next = blocks[row.index+1];
  const left = prev && seconds(prev.to) === row.start, right = next && seconds(next.from) === row.end;
  const linked = left || right ? check(editor,t('Ajuster les créneaux voisins','Adjust adjacent slots'),true) : null;
  const keep = check(editor,'');
  let keepChosen = false;
  keep.oninput = () => { keepChosen = true; };
  const confirm = node('div','confirm',parent);
  let mode = 'edit', splitTime;
  function changeMode(next) {
    mode = next;
    editor.hidden = actions.hidden = mode !== 'edit';
    confirm.replaceChildren();
    if (mode === 'split') {
      const middle = Math.floor((row.start+row.end)/120)*60;
      splitTime = timeInput(confirm,t('Heure de séparation','Split time'),middle,t);
      text(node('div','pending-action',confirm),t('Les deux créneaux garderont le même profil.','Both slots will keep the same profile.'));
    }
    if (mode === 'delete') text(node('strong',null,confirm),t('Supprimer ce créneau ?','Delete this slot?'));
    update();
  }
  if (row.block) {
    if (validTarget(row.block.data?.target) && row.end-row.start >= 120) {
      const split = button(actions,'split',t('Diviser le créneau','Split slot'),() => changeMode('split'),'content-cut');
      text(node('span',null,split),t('Diviser','Split'));
    }
    button(actions,'delete',t('Supprimer le créneau','Delete slot'),() => changeMode('delete'),'trash-can-outline');
  }
  return {
    back:() => mode === 'edit' ? options.cancel() : changeMode('edit'),
    read(save) {
      text(save,mode === 'delete' ? t('Supprimer','Delete') : mode === 'split' ? t('Diviser','Split') : t('Enregistrer','Save'));
      save.classList.toggle('danger',mode === 'delete');
      if (mode !== 'edit') text(length,clock(row.start)+' – '+clock(row.end));
      if (mode === 'delete') return blocks.filter((_,i) => i !== row.index);
      if (mode === 'split') {
        const at = splitTime();
        if (!(row.start < at && at < row.end)) throw Error();
        const split = blocks.slice();
        split.splice(row.index,1,{...row.block,to:clock(at)},{...row.block,from:clock(at)});
        return split;
      }
      const from = start(), to = end();
      text(length,!row.block ? t('Nouveau créneau','New slot') : to > from ? duration(to-from,t) : '—');
      const target = picker.read();
      const before = from > row.start, after = to < row.end;
      const inside = row.block && from >= row.start && to <= row.end && from < to && (before || after);
      const canKeep = inside && validTarget(row.block.data?.target) && target !== row.block.data.target;
      const shared = (left && from !== row.start) || (right && to !== row.end);
      keep.parentElement.hidden = !canKeep;
      if (canKeep) {
        // Moving just one shared edge keeps the existing adjacent-slot behavior.
        if (!keepChosen) keep.checked = !shared || (before && after);
        const side = before && after ? t('avant et après','before and after') : before ? t('avant','before') : t('après','after');
        text(keep.nextElementSibling,t('Garder ','Keep ')+picker.originalName+' '+side);
      }
      const preserve = canKeep && keep.checked;
      if (linked) linked.parentElement.hidden = preserve || !shared;
      if (target === null) return null;
      return changeSlot(blocks,row.index,from,to,target,{link:!!linked?.checked,keep:preserve});
    },
  };
}

export function editSchedule(parent,options) {
  const {week,day,row,dayNames,t,zone,preview,cancel,submit} = options;
  const panel = node('div','editing',parent);
  const fields = node('fieldset',null,panel);
  const blocks = week[days[day]];
  let changes,back = cancel;
  if (row) {
    fields.setAttribute('aria-label',dayNames[day]);
    const form = slotForm(fields,{...options,blocks},update);
    changes = () => ({[days[day]]:form.read(save)});
    back = form.back;
  } else {
    text(node('legend',null,fields),dayNames[day]+' · '+t('Copier la journée','Copy day'));
    text(node('div','pending-action',fields),t('Remplacer les jours sélectionnés','Replace the selected days'));
    const targets = node('div','targets',fields);
    const inputs = days.map((key,i) => i !== day && check(targets,dayNames[i]));
    changes = () => Object.fromEntries(days.filter((_,i) => inputs[i]?.checked).map(key => [key,blocks]));
  }

  const actions = options.actions ?? fields;
  const message = node('div','validation',actions);
  message.setAttribute('role','status');
  const footer = node('div','edit-footer',actions);
  button(footer,'cancel',t('Annuler','Cancel'),back);
  const save = button(footer,'save',t('Enregistrer','Save'),() => {
    const draft = update();
    if (!draft || save.disabled) return;
    submit(draft,save,fields,message);
  });
  function update() {
    try {
      const patch = changes();
      // Leave untouched legacy slots alone, but never copy or resize one without a target.
      if (Object.entries(patch).some(([key,slots]) => !slots ||
          slots.some(slot => !validTarget(slot.data?.target) && !week[key].includes(slot)))) {
        preview(week);
        save.disabled = true;
        text(message,!row ? t('Attribue un profil à chaque créneau avant de copier la journée.',
          'Assign a profile to each slot before copying the day.')
          : patch[days[day]] ? t('Attribue un profil au créneau voisin avant de l’ajuster.',
            'Assign a profile to the adjacent slot before adjusting it.')
          : t('Choisis un profil ou une température fixe.','Choose a profile or a fixed temperature.'));
        return;
      }
      const draft = {...week,...patch};
      const now = localTime(zone);
      const active = plan => intervals(plan[days[now.day]]).find(r=>r.start<=now.time && r.end>now.time).block;
      const before = active(week), after = active(draft);
      const impact = !!before !== !!after || before?.data?.target !== after?.data?.target;
      text(message,impact ? t('Le créneau actif change. Le chauffage peut repasser en Auto.',
        'The current slot changes. Heating may switch back to Auto.') : '');
      preview(draft);
      save.disabled = !Object.keys(patch).length || JSON.stringify(draft) === JSON.stringify(week);
      return draft;
    } catch {
      preview(week);
      save.disabled = true;
      text(message,t('Vérifie les horaires, les chevauchements et la température.',
        'Check the times, overlapping slots and temperature.'));
    }
  }
  fields.oninput = fields.onchange = update;
  update();
  return panel;
}

export function editProfiles(parent,{data,attributes,reading,t,actions,cancel,submit}) {
  const panel = node('div','editing',parent);
  const fields = node('fieldset','profile-editor',panel);
  text(node('legend',null,fields),t('Températures des profils','Profile temperatures'));
  text(node('span','caption',fields),t('Pour tous les créneaux de cette pièce.','For every slot in this room.'));
  const degrees = {min:10,max:25,step:0.5,unit:'°C'};
  function field(group,key,label,initial,bounds=degrees) {
    const row = node('div','profile-row',group);
    row.dataset.tone = key;
    row.append(createIcon('mdi:'+icons[key]));
    text(node('strong',null,row),label);
    return numberInput(row,label,initial,bounds,t,update,true);
  }
  const inputs = Object.entries(profiles).map(([key,names]) => [key,field(fields,key,t(...names),reading(key))]);
  // The blueprint uses the optional temperature itself. Never opt a room
  // in merely by opening this form or changing a different profile.
  const setpoint = reading('vacances');
  const vacation = node('div','vacation',fields);
  const temperature = field(vacation,'vacances',t('Vacances','Vacation'),setpoint,
    {...degrees,suggestion:Math.min(17,reading('away') ?? 17)});
  const settings = node('div','vacation-settings',vacation);
  const advance = field(settings,'avance_h',t('Anticipation','Lead time'),
    Number.isFinite(data.avance_h) ? data.avance_h : Number.isFinite(setpoint) ? 0 : 2,
    {min:0,max:24,step:0.5,unit:'h'});
  const hint = node('span','caption',vacation);
  const message = node('div','validation',actions ?? fields);
  message.setAttribute('role','status');
  const footer = node('div','edit-footer',actions ?? fields);
  button(footer,'cancel',t('Annuler','Cancel'),cancel);
  const save = button(footer,'save',t('Enregistrer','Save'),() => {
    const value = update();
    if (!save.disabled) submit(value,save,fields,message);
  });
  function update() {
    const values = inputs.map(([key,read]) => [key,read()]);
    const next = {...data,...Object.fromEntries(values)};
    const target = temperature();
    const hasTarget = Number.isFinite(target);
    settings.hidden = !hasTarget;
    let hours;
    if (hasTarget) {
      next.vacances = target;
      hours = advance();
      if (hours !== 0 || Object.hasOwn(data,'avance_h') || !Number.isFinite(setpoint)) next.avance_h = hours;
      const lead = hours === 24 ? '24 h' : duration(hours*3600,t);
      text(hint,!Number.isFinite(hours) ? '' : hours > 0
        ? t('Reprise du planning '+lead+' avant le retour.','Schedule resumes '+lead+' before your return.')
        : t('Aucune anticipation.','No early restart.'));
    } else {
      if (target === null && Number.isFinite(setpoint)) {
        delete next.vacances;
        delete next.avance_h;
      }
      text(hint,target === null
        ? t('Laissez ce champ vide pour conserver le profil Absent.','Leave blank to keep the Away profile.') : '');
    }
    const value = JSON.stringify(next);
    const size = [...value].length;
    const error = values.some(([,n]) => !Number.isFinite(n)) || (target !== null && !hasTarget)
      ? t('Saisis des températures de 10 à 25 °C par pas de 0,5 °C.','Enter temperatures from 10 to 25 °C in 0.5 °C steps.')
      : hasTarget && !Number.isFinite(hours)
        ? t('Choisis de 0 à 24 h par pas de 30 min.','Choose 0 to 24 h in 30-minute steps.')
        : size > (attributes?.max ?? 255) || size < (attributes?.min ?? 0)
          ? t('Vérifie la longueur autorisée par l’assistant Texte.','Check the text helper length limits.') : '';
    text(message,error);
    save.disabled = !!error || value === JSON.stringify(data);
    return value;
  }
  fields.oninput = fields.onchange = update;
  update();
  return panel;
}
