import {days,fetchSchedule,intervals,profiles,readProfiles,readWeek,scheduledProfiles} from './schedule-data.js';

export const available = state => !!state && !['unknown','unavailable'].includes(state.state);

export const sources = {
  manual:['Manuel','Manual'], pending:['En attente','Pending'], window:['Fenêtre ouverte','Window open'],
  override:['Forçage','Override'], rule:['Règle','Rule'], humidity:scheduledProfiles.humidite, vacation:['Vacances','Vacation'],
  away:profiles.away, night:profiles.night, anticipation:['Retour anticipé','Preheating'], schedule:['Planning','Schedule'],
};

// Only the automation knows which rule won. A matching value isn't proof
// of a particular profile (e.g. Night and Eco can both be 18 °C).
export function origin(item,states) {
  const climate = states[item.entity];
  if (!available(climate)) return {};
  const automation = states[item.automation_entity];
  if (automation?.state === 'off') return {source:'manual'};
  if (item.automation_entity && automation?.state !== 'on') return {};
  const data = readProfiles(states[item.order_entity]?.state);
  if (!data || typeof data.order !== 'string') return {};
  if (data.manual === true) return {source:'manual'};
  if (data.resume === true) return {source:'pending'};
  const rule = data.source === 'rule' && typeof data.rule === 'string' ? data.rule.trim() : '';
  if (data.pending === true) return rule ? {source:'pending',name:rule} : {source:'pending'};
  const temp = climate.attributes?.temperature;
  const signature = climate.state === 'off' ? 'off' : Number.isFinite(temp) ? climate.state+';'+temp : '';
  if (!signature || !data.order) return {};
  if (data.order !== signature) return {source:'manual'};
  const {source,profile,entity} = data;
  const name = source === 'override' && typeof entity === 'string' && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(entity)
    ? states[entity]?.attributes?.friendly_name : rule || undefined;
  return {source,profile,name};
}

const sourceTones = {manual:'manual',window:'window',humidity:'humidite',vacation:'vacances',
  night:'night',away:'away',override:'home'};

// Use the confirmed profile, even when the displayed day or its slots differ.
export function originBadge(item,states,lang) {
  const {source,profile,name} = origin(item,states);
  if (typeof source !== 'string' || !Object.hasOwn(sources,source)) return;
  const label = sources[source][lang];
  let tone = sourceTones[source];
  if (source === 'pending' && name) return {caption:label+' · '+name,tone};
  if (source === 'manual') return {caption:lang ? 'Manual setting' : 'Réglage manuel',tone};
  if (source === 'away' || source === 'night') return {caption:lang ? label+' mode' : 'Mode '+label,tone};
  if (['schedule','anticipation','override','rule'].includes(source)) {
    if (profile === 'fixed' || (typeof profile === 'string' && Object.hasOwn(scheduledProfiles,profile))) tone = profile;
    if (source === 'rule') return {caption:name || label,tone};
    const target = name || (tone === 'fixed' ? (lang ? 'Fixed' : 'Fixe') : scheduledProfiles[tone]?.[lang]);
    if (target) return {caption:label+' · '+target,tone};
  }
  return {caption:label,tone};
}

export const profileKeys = [...Object.keys(profiles),'vacances','avance_h'];
export function leadTime(data) {
  const h = data?.avance_h, v = data?.vacances;
  if (!Number.isFinite(v) || v < 10 || v > 25 || !Number.isInteger(2*v)) return;
  return Number.isFinite(h) && h >= 0 && h <= 24 && Number.isInteger(2*h) ? h : 0;
}

// Read all visible schedules in one request. Writes still go through the
// individual schedule editor, which checks the registry and concurrent edits.
export async function loadWeeks(hass,ids) {
  let response;
  if (!ids.length) return new Map();
  try {
    const result = await hass.callWS({type:'call_service',domain:'schedule',service:'get_schedule',
      target:{entity_id:ids},return_response:true});
    response = result.response;
  } catch {
    // Older versions or a denied room may require an individual read.
    response = {};
    await Promise.all(ids.map(async id => {
      try { response[id] = (await fetchSchedule(hass,id)).week; }
      catch { /* The other rooms can still be displayed. */ }
    }));
  }
  const weeks = new Map();
  for (const id of ids) {
    if (!response?.[id]) continue;
    try {
      const week = readWeek(response[id]);
      weeks.set(id,days.map(day => intervals(week[day])));
    } catch { /* Leave a malformed week unavailable. */ }
  }
  return weeks;
}
