export const days = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];
export const profiles = {
  home:['Confort','Comfort'], idle:['Éco','Eco'], night:['Nuit','Night'],
  away:['Absent','Away'],
};
export const profileIcons = {home:'home-outline',idle:'leaf',night:'weather-night',away:'door-open',
  fixed:'thermometer',vacances:'beach',avance_h:'clock-start'};
// An older week can still reference this target. Don't offer it for new slots
// or recreate the key when saving the four editable temperatures.
export const scheduledProfiles = {...profiles,humidite:['Humidité','Humidity']};
export const profileField = key => key === 'humidite' ? 'temperature_humide' : 'temperature_' + key;
export const profileFields = Object.keys(profiles).map(profileField);
export const dayLength = 86400;

// A fresh input_text can be empty or unknown. Never overwrite malformed JSON.
export function readProfiles(raw) {
  if (typeof raw !== 'string') return null;
  if (!raw.trim() || raw === 'unknown') return {};
  try {
    const data = JSON.parse(raw);
    return data && typeof data === 'object' && !Array.isArray(data) ? data : null;
  } catch { return null; }
}

export function profileTemperature(data,config,key) {
  const value = data?.[key];
  return typeof value === 'number' && value >= 10 && value <= 25 && Number.isInteger(value*2)
    ? value : config[profileField(key)];
}

export function seconds(value) {
  if (value === '23:59:59.999999') return dayLength; // time.max in service responses
  const match = /^(\d{1,2}):([0-5]\d)(?::([0-5]\d)(?:\.\d+)?)?$/.exec(value);
  if (!match) return NaN;
  const result = Number(match[1])*3600 + Number(match[2])*60 + Number(match[3] || 0);
  return result <= dayLength ? result : NaN;
}

export function clock(time) {
  const part = n => String(Math.floor(n)).padStart(2,'0');
  return part(time/3600) + ':' + part(time%3600/60) + (time%60 ? ':' + part(time%60) : '');
}

export function localTime(zone, date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB',{timeZone:zone,weekday:'long',hourCycle:'h23',
    hour:'2-digit',minute:'2-digit',second:'2-digit'}).formatToParts(date);
  const get = type => parts.find(part => part.type === type).value;
  return {day:days.indexOf(get('weekday').toLowerCase()), time:seconds([get('hour'),get('minute'),get('second')].join(':'))};
}

// Only derived intervals include gaps. Never materialize them as "idle" blocks
// in HA, where a new on/off transition can also end a manual override.
export function intervals(blocks) {
  const rows = [];
  let last = 0;
  blocks.forEach((block,index) => {
    const start = seconds(block.from), end = seconds(block.to);
    if (!(start >= last && end > start)) throw Error('Invalid schedule');
    if (start > last) rows.push({start:last,end:start});
    rows.push({start,end,index,block});
    last = end;
  });
  if (last < dayLength) rows.push({start:last,end:dayLength});
  return rows;
}

export function currentAndNext(week, now) {
  const active = week[now.day].find(row => row.start <= now.time && now.time < row.end);
  for (let offset=0;offset<=7;offset++) {
    const day = (now.day + offset) % 7;
    for (const row of week[day]) {
      if (!offset && row.start <= now.time) continue;
      if (!!row.block !== !!active.block || row.block?.data?.target !== active.block?.data?.target) {
        return {active,next:row,day,offset};
      }
    }
  }
  return {active};
}

export function readWeek(data) {
  if (!data || !days.some(key => Array.isArray(data[key]))) throw Error('Missing week');
  const week = {};
  for (const day of days) {
    week[day] = [...(data[day] ?? [])].sort((a,b) => seconds(a.from)-seconds(b.from));
    intervals(week[day]);
  }
  return week;
}

export const validTarget = value => Number.isFinite(value) || (typeof value === 'string' && value.trim() !== '');

// Moving a shared boundary adjusts the adjacent block without dropping its data.
// Editing the edge of a gap never silently fills the rest of that gap.
export function changeSlot(blocks, index, start, end, target, {link = true,keep = false} = {}) {
  if (!validTarget(target)) throw Error('Missing target');
  const next = blocks.slice();
  const original = next[index];
  if (keep && (!original || start < seconds(original.from) || end > seconds(original.to))) throw Error('Outside slot');
  if (original && link && !keep) {
    const before = next[index-1], after = next[index+1];
    if (before && start !== seconds(original.from) && seconds(before.to) === seconds(original.from)) next[index-1] = {...before,to:clock(start)};
    if (after && end !== seconds(original.to) && seconds(after.from) === seconds(original.to)) next[index+1] = {...after,from:clock(end)};
  }
  const block = {...original,
    from:original && seconds(original.from) === start ? original.from : clock(start),
    to:original && seconds(original.to) === end ? original.to : clock(end)};
  block.data = {...original?.data,target};
  if (original) next[index] = block;
  else next.push(block);
  // Only split the selected block. Keep all custom data and the exact outer times.
  if (keep && start > seconds(original.from)) next.push({...original,to:block.from});
  if (keep && end < seconds(original.to)) next.push({...original,from:block.to});
  next.sort((a,b) => seconds(a.from)-seconds(b.from));
  intervals(next);
  return next;
}

export function canEdit(hass, id) {
  return hass.user?.is_admin === true && hass.states?.[id]?.attributes?.editable === true;
}

async function storedSchedule(hass, id) {
  // Renaming an entity changes the entity_id, not the schedule storage id.
  const [entry,items] = await Promise.all([
    hass.callWS({type:'config/entity_registry/get',entity_id:id}),
    hass.callWS({type:'schedule/list'}),
  ]);
  const item = items.find(row => row.id && row.id === entry?.unique_id);
  if (!item || !item.name || entry.entity_id !== id || entry.platform !== 'schedule'
      || !days.every(day => Array.isArray(item[day]))) throw Error('Schedule not found');
  return {source:item,week:readWeek(item)};
}

export async function fetchSchedule(hass,id) {
  if (canEdit(hass,id)) {
    try { return await storedSchedule(hass,id); }
    catch { /* Older versions can still expose the read-only action. */ }
  }
  const result = await hass.callWS({type:'call_service',domain:'schedule',service:'get_schedule',
    target:{entity_id:id},return_response:true});
  return {week:readWeek(result.response?.[id])};
}

export async function saveSchedule(hass,id,source,week,valid) {
  if (!source || !canEdit(hass,id)) throw Error('Read only');
  const latest = await storedSchedule(hass,id);
  if (!valid()) return;
  // schedule/update replaces the entire helper, including its name and icon.
  if (JSON.stringify(latest.source) !== JSON.stringify(source)) return {conflict:true};
  const {name,icon} = latest.source;
  const saved = await hass.callWS({type:'schedule/update',schedule_id:source.id,name,
    ...(icon ? {icon} : {}), ...readWeek(week)});
  return {source:saved,week:readWeek(saved)};
}
