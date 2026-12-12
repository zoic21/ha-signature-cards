import {node,text} from './card-dom.js';
import {changeSlot,clock,dayLength,days,intervals,localTime,profiles,seconds} from './schedule-data.js';

function control(parent,tag,caption) {
  const label = node('label','field',parent);
  text(node('span',null,label),caption);
  return node(tag,null,label);
}

function button(parent,cls,caption,click) {
  const element = node('button',cls,parent);
  text(element,caption);
  element.onclick = click;
  return element;
}

function timeInput(parent,label,time) {
  const input = control(parent,'input',label);
  input.type = 'time';
  input.step = time%60 ? 1 : 60;
  input.value = clock(time % dayLength);
  input.required = true;
  return input;
}

function check(parent,caption,checked = false) {
  const label = node('label','check',parent);
  const input = node('input',null,label);
  input.type = 'checkbox';
  input.checked = checked;
  text(node('span',null,label),caption);
  return input;
}

function slotForm(parent,{row,blocks,t,describe,bounds}) {
  const fields = node('div','times',parent);
  const start = timeInput(fields,t('Début','Start'),row.start);
  const end = timeInput(fields,t('Fin','End'),row.end);
  const old = row.block?.data?.target;
  const profile = control(parent,'select',t('Profil','Profile'));
  const known = typeof old === 'string' && Object.hasOwn(profiles,old);
  if (row.block && old !== undefined && !known && typeof old !== 'number') {
    profile.add(new Option(String(old),'original'));
  }
  for (const key of Object.keys(profiles)) {
    profile.add(new Option(describe({data:{target:key}}),key));
  }
  profile.add(new Option(t('Température fixe','Fixed temperature'),'number'));
  profile.add(new Option(t('Sans profil','No profile'),'none'));
  profile.value = !row.block ? 'home' : known ? old : typeof old === 'number' ? 'number' : old === undefined ? 'none' : 'original';
  const value = control(parent,'input',t('Température','Temperature')+' ('+bounds.unit+')');
  value.type = 'number';
  value.step = 'any';
  value.min = bounds.min;
  value.max = bounds.max;
  if (typeof old === 'number') value.value = old;
  const prev = blocks[row.index-1], next = blocks[row.index+1];
  const linked = (prev && seconds(prev.to) === row.start || next && seconds(next.from) === row.end)
    ? check(parent,t('Ajuster les créneaux voisins','Adjust adjacent slots'),true) : null;
  let mode = 'edit';
  const actions = node('div','slot-actions',parent);
  if (row.block) {
    if (row.end-row.start >= 120) {
      button(actions,'split',t('Diviser','Split'),() => {
        mode = 'split';
        const middle = Math.floor((row.start + row.end)/120)*60;
        start.value = clock(middle);
        parent.oninput();
      });
    }
    button(actions,'delete',t('Supprimer','Delete'),() => {
      mode = 'delete';
      parent.oninput();
    });
  }
  const action = node('div','pending-action',parent);
  return () => {
    const editing = mode === 'edit';
    start.parentElement.hidden = mode === 'delete';
    start.previousElementSibling.textContent = mode === 'split' ? t('Heure de séparation','Split time') : t('Début','Start');
    end.parentElement.hidden = !editing;
    actions.hidden = !editing;
    profile.parentElement.hidden = !editing;
    value.parentElement.hidden = !editing || profile.value !== 'number';
    if (linked) linked.parentElement.hidden = !editing;
    text(action,mode === 'delete' ? t('Supprimer ce créneau ?','Delete this slot?')
      : mode === 'split' ? t('Les deux créneaux garderont le même profil.','Both slots will keep the same profile.')
      : end.value === '00:00' || end.value === '00:00:00' ? t('Fin à minuit (24 h).','Ends at midnight (24:00).') : '');
    if (mode === 'delete') return blocks.filter((_,i) => i !== row.index);
    const from = seconds(start.value);
    const to = seconds(end.value === '00:00' || end.value === '00:00:00' ? '24:00' : end.value);
    if (mode === 'split') {
      if (!(row.start < from && from < row.end)) throw Error();
      const split = blocks.slice();
      split.splice(row.index,1,{...row.block,to:clock(from)},{...row.block,from:clock(from)});
      return split;
    }
    let target = profile.value;
    if (target === 'original' || target === 'none') target = undefined;
    if (target === 'number') {
      if (!Number.isFinite(value.valueAsNumber) || !value.validity.valid) throw Error();
      target = value.valueAsNumber;
    }
    const updated = changeSlot(blocks,row.index,from,to,target,!!linked?.checked);
    if (profile.value === 'none' && old !== undefined) {
      const current = updated.find(block => seconds(block.from) === from);
      current.data = {...current.data};
      delete current.data.target;
      if (!Object.keys(current.data).length) delete current.data;
    }
    return updated;
  };
}

export function editSchedule(parent,{week,day,row,dayNames,t,describe,bounds,zone,preview,cancel,submit}) {
  const panel = node('div','editing',parent);
  const fields = node('fieldset',null,panel);
  const blocks = week[days[day]];
  const title = row ? (row.block ? clock(row.start)+' – '+clock(row.end) : t('Nouveau créneau','New slot'))
    : t('Copier la journée','Copy day');
  text(node('legend',null,fields),dayNames[day]+' · '+title);
  let changes;
  if (row) {
    const getSlots = slotForm(fields,{row,blocks,t,describe,bounds});
    changes = () => ({[days[day]]:getSlots()});
  } else {
    text(node('div','pending-action',fields),t('Remplacer les jours sélectionnés','Replace the selected days'));
    const targets = node('div','targets',fields);
    const inputs = days.map((key,i) => i !== day && check(targets,dayNames[i]));
    changes = () => Object.fromEntries(days.filter((_,i) => inputs[i]?.checked).map(key => [key,blocks]));
  }

  const message = node('div','validation',fields);
  message.setAttribute('role','status');
  const footer = node('div','edit-footer',fields);
  button(footer,'cancel',t('Annuler','Cancel'),cancel);
  const save = button(footer,'save',t('Enregistrer','Save'),() => {
    const draft = update();
    if (!draft || save.disabled) return;
    submit(draft,save,fields,message);
  });
  function update() {
    try {
      const patch = changes();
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
