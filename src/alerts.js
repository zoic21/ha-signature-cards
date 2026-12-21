import {cardKind} from './cards.js';
import { resolveAccent } from './appearance.js';

const entityPattern = /^[a-z0-9_]+\.[a-z0-9_]+$/;
const entityFields = /^(entity|entity_id|entities|entity_ids|primary|secondary|value_secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/;
const defaultSensors = { active: 'sensor.alert_manager_main_active', pending: 'sensor.alert_manager_main_pending' };
// Compact sensors expose the type through the ID, without the icon or color.
// Match ha_alert_manager/frontend-src/utils/constants.js (alertAppearance and alertThemeColor).
const activeAppearance = {
  unavailable: { icon: 'mdi:help-network-outline', color: 'red' },
  connectivity: { icon: 'mdi:lan-disconnect', color: 'orange' },
  unifi: { icon: 'mdi:router-wireless', color: 'teal' },
  battery: { icon: 'mdi:battery-low', color: 'amber' },
  execution_errors: { icon: 'mdi:script-text-outline', color: 'purple' },
  flapping: { icon: 'mdi:pulse', color: 'pink' },
  update_available: { icon: 'mdi:update', color: 'blue' },
  coherence: { icon: 'mdi:check-network-outline', color: 'red' },
  rule: { icon: 'mdi:format-list-checks', color: 'red' },
  alert: { icon: 'mdi:alert-circle', color: 'red' },
};
const pendingAppearance = { icon: 'mdi:clock-outline', color: 'orange' };
const surface = 'var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))';
const entityCache = new WeakMap();
const connectionCache = new WeakMap();
const tinted = new WeakMap();

function validEntity(value) {
  return typeof value === 'string' && entityPattern.test(value);
}

/** Lovelace replaces its config on edits. Keep the primary entity first on severity ties. */
export function collectEntityIds(config) {
  if (!config || typeof config !== 'object') return [];
  let result = entityCache.get(config);
  if (result) return result;
  const ids = new Set();
  function add(value) {
    if (validEntity(value)) ids.add(value);
  }
  function visit(value, field) {
    if (typeof value === 'string') {
      if (entityFields.test(field)) add(value);
      if (/\{[\{%]|\$\{/.test(value)) {
        for (const match of value.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g)) add(match[1]);
        for (const match of value.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g)) add(match[1]);
      }
    } else if (Array.isArray(value)) {
      for (const entry of value) visit(entry, field);
    } else if (value && typeof value === 'object') {
      for (const [key, entry] of Object.entries(value)) {
        if (key === 'alert_manager') {
          for (const id of Object.keys(entry?.entities || {})) add(id);
        } else if (!['cards', 'card', 'pin', 'reactions'].includes(key)) {
          visit(entry, key);
        }
      }
    }
  }
  add(config.entity);
  visit(config, '');
  result = Object.freeze([...ids]);
  entityCache.set(config, result);
  return result;
}

function sourceId(options, state) {
  const id = options?.sensors?.[state];
  return validEntity(id) ? id : defaultSensors[state];
}

/** A boolean selects the item's own setting. Objects overlay the enclosing carousel policy. */
export function activityAlertPolicy(parent, local) {
  if (local === undefined) return parent;
  if (!local || typeof local !== 'object') return local;
  const policy = { ...parent, ...local };
  for (const field of ['sensors', 'colors', 'icons', 'entities']) {
    if (parent?.[field] && local[field]) policy[field] = { ...parent[field], ...local[field] };
  }
  return policy;
}

/** Subscribe the render gate to the exact sources used by at least one enabled item. */
export function alertSourceIds(config, structureItems) {
  const parent = config?.alert_manager;
  // Items own their badges. A header can also show one on its title.
  const kind = cardKind(config);
  const items = structureItems ?? (kind === 'activities' && Array.isArray(config.items) ? config.items : undefined);
  const policies = items ? items.map(item => activityAlertPolicy(parent, item?.alert_manager)) : [];
  if (!items || kind === 'header') policies.push(parent);
  const ids = new Set();
  for (const options of policies) {
    if (options === false) continue;
    ids.add(sourceId(options, 'active'));
    ids.add(sourceId(options, 'pending'));
  }
  return [...ids];
}

const emptyIndex = { records: new Map(), truncated: false };
function readPartition(cache, hass, id) {
  const source = hass.states?.[id];
  const old = cache.get(id);
  if (!source) {
    cache.delete(id);
    return emptyIndex;
  }
  if (old?.source === source) return old.index;
  const count = Number(source.state);
  if (!Number.isInteger(count) || count <= 0) {
    cache.delete(id);
    return emptyIndex;
  }
  // history_revision may update at the same alert count and revision. A recreated
  // sensor with a reset revision still gets rebuilt thanks to last_changed.
  const revision = source.attributes?.alerts_revision;
  if (revision != null && old?.revision === revision && old.count === count
      && old.source.last_changed === source.last_changed) {
    old.source = source;
    return old.index;
  }
  const records = new Map();
  const alerts = source.attributes?.alerts;
  if (Array.isArray(alerts)) {
    for (const alert of alerts) {
      if (typeof alert?.id !== 'string' || !validEntity(alert.entity_id)) continue;
      const [sourceType, ruleOrEntity] = alert.id.split(':');
      if (!sourceType || !ruleOrEntity) continue;
      const pack = sourceType === 'rule' ? null : sourceType;
      const record = { id: alert.id, pack, rule: pack ? null : ruleOrEntity };
      const list = records.get(alert.entity_id);
      if (list) list.push(record);
      else records.set(alert.entity_id, [record]);
    }
  }
  // Only actual rows establish a match. Counts can exceed Recorder's bounded list.
  const truncated = Number(source.attributes?.alerts_omitted) > 0;
  const index = { records, truncated };
  cache.set(id, { source, revision, count, index });
  return index;
}

function own(object, key) {
  return object != null && Object.hasOwn(object, key) ? object[key] : undefined;
}

function matchEntity(records, entity, options, state) {
  const local = own(options?.entities, entity);
  if (local?.exclude === true) return null;
  let best = null;
  for (const record of records) {
    if (Array.isArray(local?.exclude) && local.exclude.includes(record.pack ?? record.rule)) continue;
    let globalPack, localPack;
    if (record.pack) {
      if (!Object.hasOwn(options?.packs || {}, record.pack) && !Object.hasOwn(local?.packs || {}, record.pack)) continue;
      globalPack = own(options?.packs, record.pack);
      localPack = own(local?.packs, record.pack);
    }
    const policies = [localPack, local, globalPack, options];
    if (state === 'pending' && policies.find((p) => p?.ignore_pending != null)?.ignore_pending === true) continue;
    if (!best || record.id < best.record.id) best = { record, policies };
  }
  if (!best) return null;
  const appearance = state === 'pending'
    ? pendingAppearance
    : own(activeAppearance, best.record.pack ?? 'rule') ?? activeAppearance.alert;
  let icon = appearance.icon;
  let color = appearance.color === 'red' ? 'var(--red-color, var(--error-color, #f44336))' : resolveAccent(appearance.color);
  for (const policy of best.policies.reverse()) {
    color = resolveAccent(policy?.colors?.[state], color);
    const candidate = policy?.icons?.[state];
    if (typeof candidate === 'string' && /^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(candidate)) icon = candidate;
  }
  return { id: best.record.id, entity, state, icon, color };
}

/** Select one known alert by lifecycle, then configured entity order, then alert ID. */
export function selectAlert(hass, config, entityIds = collectEntityIds(config)) {
  const options = config?.alert_manager;
  if (options === false || !entityIds.length || !hass) return null;
  const connection = hass.connection || hass;
  let cache = connectionCache.get(connection);
  if (!cache) connectionCache.set(connection, cache = new Map());
  let truncated = false;
  for (const state of ['active', 'pending']) {
    const index = readPartition(cache, hass, sourceId(options, state));
    truncated ||= index.truncated;
    for (const id of entityIds) {
      const records = index.records.get(id);
      if (!records) continue;
      const selected = matchEntity(records, id, options, state);
      if (selected) return { ...selected, truncated };
    }
  }
  return null;
}

export function makeAlertBadge(hass, config, entityIds) {
  if (config?.alert_manager?.show_badge === false) return null;
  const selected = selectAlert(hass, config, entityIds);
  if (!selected) return null;
  const fr = (hass.locale?.language || hass.language || '').toLowerCase().startsWith('fr');
  const label = selected.state === 'active'
    ? (fr ? 'Alerte active' : 'Active alert')
    : (fr ? 'Alerte en attente' : 'Pending alert');
  const badge = document.createElement('span');
  badge.className = 'signature-alert-badge';
  badge.setAttribute('data-am-state', selected.state);
  badge.setAttribute('role', 'img');
  badge.setAttribute('aria-label', label);
  badge.title = selected.truncated
    ? label + (fr ? ' · Liste des alertes partielle' : ' · Partial alert list')
    : label;
  badge.style.cssText = 'position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2';
  badge.style.background = `var(--signature-alert-badge-background, ${surface})`;
  badge.style.boxShadow = `0 0 0 2px ${surface}`;
  badge.style.color = config?.alert_manager?.color_badge === false
    ? 'var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))'
    : selected.color;
  const glyph = document.createElement('ha-icon');
  glyph.setAttribute('icon', selected.icon);
  glyph.setAttribute('aria-hidden', 'true');
  glyph.style.cssText = '--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit';
  badge.append(glyph);
  return badge;
}

/** Reused carousel items also recover their original inline surface after resolution. */
export function applyAlertTint(element, hass, config, entityIds) {
  const selected = config?.alert_manager?.color_card === true ? selectAlert(hass, config, entityIds) : null;
  const old = tinted.get(element);
  if (!selected) {
    if (old && element.style.backgroundColor === old.applied) element.style.backgroundColor = old.original;
    tinted.delete(element);
    return;
  }
  const original = old && element.style.backgroundColor === old.applied ? old.original : element.style.backgroundColor;
  element.style.backgroundColor = `color-mix(in srgb, ${selected.color} 16%, ${surface})`;
  tinted.set(element, { original, applied: element.style.backgroundColor });
}

// A resolved Jinja field may no longer contain the entity references the badge
// monitors. Keep those dependencies for the tile and for each carousel item.
export function retainTemplateEntities(source, resolved) {
  if (!source || !resolved || typeof source !== 'object' || typeof resolved !== 'object') return;
  entityCache.set(resolved, Object.freeze([...new Set([...collectEntityIds(source), ...collectEntityIds(resolved)])]));
  if (Array.isArray(source.items)) source.items.forEach((item, index) => retainTemplateEntities(item, resolved.items?.[index]));
}
