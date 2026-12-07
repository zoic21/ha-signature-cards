import {node,text} from './card-dom.js';
import {civilDayStart} from './civil-day.js';

const views = new WeakMap();
const recent = new WeakMap();
const css = `
:host{display:block;color:var(--primary-text-color)}
table{width:100%;border-spacing:0;font:inherit;font-size:13px;font-variant-numeric:tabular-nums}
caption{padding:0 6px 8px;text-align:start;font-weight:var(--signature-font-weight-semibold,600);font-size:var(--signature-name-font-size,14px)}
.heading{display:flex;align-items:center;justify-content:space-between;min-height:34px}
th,td{padding:8px 6px;text-align:start}th{color:var(--secondary-text-color);font-weight:400}td{border-top:1px solid var(--divider-color)}th:last-child,td:last-child{text-align:end}
button{color:inherit;background:var(--secondary-background-color);border:0;border-radius:50%;min-width:34px;min-height:34px;cursor:pointer}
[hidden]{display:none!important}.message{text-align:center!important}
`;

export async function readDailyHistory(hass, config, now) {
  const zone = hass.config?.time_zone || 'UTC';
  const days = Math.min(366,Math.max(1,Math.trunc(Number(config.days) || 30)));
  const today = civilDayStart(now,zone);
  const first = civilDayStart(now,zone,1-days);
  const iso = value => new Date(value).toISOString();
  const common = {types:['change']};
  if (config.units) common.units = config.units;
  const [history,current] = await Promise.all([
    first === today ? {} : hass.callWS({type:'recorder/statistics_during_period',statistic_ids:[config.entity],
      period:'day',start_time:iso(first),end_time:iso(today-1),...common}),
    hass.callWS({type:'recorder/statistic_during_period',statistic_id:config.entity,
      fixed_period:{start_time:iso(today),end_time:iso(now)},...common})
  ]);
  if (!history || typeof history !== 'object' || Array.isArray(history) ||
      !current || typeof current !== 'object' || Array.isArray(current)) throw Error('Invalid recorder response');
  const daily = history[config.entity] ?? [];
  if (!Array.isArray(daily)) throw Error('Invalid daily statistics');
  const rows = daily.map(({start,change}) => ({start:typeof start === 'number' ? start : Date.parse(start),change}))
    .filter(row => row.start >= first && row.start < today);
  rows.push({start:today,change:current.change});
  return rows.filter(row => Number.isFinite(row.change) && (!config.positive_only || row.change > 0))
    .sort((a,b) => b.start-a.start);
}

// Keep identical overlapping queries shared when dashboards mount several
// copies. Each table still owns its expansion state and refresh clock.
function cachedHistory(hass, config, now, today) {
  const connection = hass.connection || hass;
  let cache = recent.get(connection);
  if (!cache) recent.set(connection,cache = new Map());
  const key = JSON.stringify([config.entity,config.days,config.units,config.positive_only,hass.config?.time_zone,today]);
  const entry = cache.get(key);
  if (entry && now - entry.at < 30000) return entry.result;
  if (cache.size >= 64) cache.delete(cache.keys().next().value);
  const result = readDailyHistory(hass,config,now);
  cache.set(key,{at:now,result});
  return result;
}

function mount(root) {
  const style = node('style'); style.textContent = css;
  const table = node('table','history');
  const cap = node('caption','',table);
  const heading = node('div','heading',cap);
  const title = node('span','title',heading);
  const toggle = node('button','toggle',heading);
  const header = node('tr','',node('thead','',table));
  const date = node('th','',header), value = node('th','',header);
  date.scope = value.scope = 'col';
  const body = node('tbody','',table);
  root.replaceChildren(style,table);
  const view = {root,expanded:false};
  function paint() {
    const {hass,config,rows} = view;
    const lang = hass.locale?.language || hass.language || 'en';
    const fr = lang.startsWith('fr');
    text(title,config.name || hass.states?.[config.entity]?.attributes.friendly_name || config.entity);
    text(date,config.date_label || 'Date');
    text(value,config.value_label || (fr ? 'Variation' : 'Change'));
    const limit = Math.max(1,Math.trunc(+config.visible_rows || 5));
    toggle.hidden = !rows || rows.length <= limit;
    toggle.textContent = view.expanded ? '⌃' : '⌄';
    toggle.setAttribute('aria-expanded',String(view.expanded));
    toggle.setAttribute('aria-label',view.expanded ? (fr ? 'Replier' : 'Collapse') : (fr ? 'Tout afficher' : 'Show all'));
    body.replaceChildren();
    if (!rows?.length) {
      const cell = node('td','message',node('tr','',body)); cell.colSpan = 2;
      text(cell,view.failed ? (fr ? 'Historique indisponible' : 'History unavailable') :
        rows ? (fr ? 'Aucun historique' : 'No history') : (fr ? 'Chargement de l’historique…' : 'Loading history…'));
      return;
    }
    const formatDate = new Intl.DateTimeFormat(lang,{timeZone:hass.config?.time_zone || 'UTC',day:'numeric',month:'short',year:'numeric'});
    const format = new Intl.NumberFormat(lang,{minimumFractionDigits:2,maximumFractionDigits:2});
    const unit = config.unit ?? hass.states?.[config.entity]?.attributes.unit_of_measurement ?? '';
    for (const item of view.expanded ? rows : rows.slice(0,limit)) {
      const row = node('tr','',body);
      text(node('td','',row),formatDate.format(item.start));
      const amount = item.change > 0 && item.change < 0.005 ? '<'+format.format(.01) : format.format(item.change);
      text(node('td','',row),[amount,unit].filter(Boolean).join(' '));
    }
  }
  async function refresh() {
    clearTimeout(view.timer);
    if (!view.config?.entity || (view.config.popup && !root.host.preview && !root.host.editMode && location.hash !== view.config.popup)) return;
    if (view.pending) return;
    const now = Date.now(), age = now - (view.lastRead || 0);
    const stamp = view.hass.states?.[view.config.entity]?.last_updated;
    const interval = view.failed ? 60000 : stamp !== view.stamp ? 30000 : 300000;
    const zone = view.hass.config?.time_zone || 'UTC';
    const today = civilDayStart(now,zone);
    if (view.today === today && age < interval) {
      view.timer = setTimeout(refresh,Math.min(interval-age,civilDayStart(now,zone,1)-now));
      return;
    }
    view.today = today;
    view.pending = true; view.lastRead = now; view.stamp = stamp;
    try {
      view.rows = await cachedHistory(view.hass,view.config,now,today);
      view.failed = false;
    } catch { view.rows = []; view.failed = true; }
    if (views.get(root) !== view) return;
    view.pending = false; paint(); refresh();
  }
  toggle.addEventListener('click',() => { view.expanded = !view.expanded; paint(); });
  for (const event of ['hashchange','location-changed','popstate']) window.addEventListener(event,refresh);
  view.paint = paint; view.refresh = refresh;
  view.dispose = () => {
    clearTimeout(view.timer);
    for (const event of ['hashchange','location-changed','popstate']) window.removeEventListener(event,refresh);
  };
  views.set(root,view);
  return view;
}
export function disposeHistory(root) { views.get(root)?.dispose(); views.delete(root); }
export function renderHistory(root,config,hass) {
  let view = views.get(root);
  if (!view || view.config !== config) { disposeHistory(root); view = mount(root); }
  view.config = config; view.hass = hass;
  if (!config.entity) view.rows = [];
  view.paint(); view.refresh();
}
