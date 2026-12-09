import {numberFormatter} from './number-format.js';
import { bindActions } from './common.js';
import { applyAlertTint, collectEntityIds, makeAlertBadge, selectAlert } from './alerts.js';
import { numericValue, resolveAccent } from './appearance.js';
import { attr, text, createFlowView, slotIds } from './flow-view.js';

const bounded = (value, min, max) => Math.min(max, Math.max(min, value));
const views = new WeakMap();
const entityId = /^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;

// Literal Jinja references are used for actions and metadata, never as an implicit flow reading.
export function flowTemplateEntity(input, fallback) {
  if (typeof input !== 'string') return undefined;
  if (entityId.test(input.trim())) return input.trim();
  if (!/{[{%#]/.test(input)) return undefined;
  const match = input.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);
  return match?.[2] || match?.[3] || (match?.[4] && fallback);
}

export function flowMeasurement(hass, config, rawConfig, prefix, fallback) {
  const input = rawConfig[prefix];
  const entity = flowTemplateEntity(input, fallback);
  const state = entity && hass.states?.[entity];
  const direct = typeof input === 'string' && entityId.test(input.trim());
  const unit = prefix === 'primary' ? config.primary_unit : undefined;
  let value, suffix = '';
  if (direct) {
    const raw = numericValue(state?.state);
    const number = raw === null ? null : numericValue(raw * (numericValue(prefix === 'primary' ? config.primary_scale : 1) ?? 1));
    if (number !== null) {
      const precision = (prefix === 'primary' ? config.primary_precision : undefined) ?? hass.entities?.[entity]?.display_precision
        ?? state.attributes?.suggested_display_precision ?? state.attributes?.display_precision;
      const digits = Math.floor(bounded(numericValue(precision) ?? 0, 0, 6));
      value = numberFormatter(hass, digits, digits).format(number);
      suffix = String(unit ?? state.attributes?.unit_of_measurement ?? '');
    } else {
      const unavailable = !state || ['', 'unknown', 'unavailable', 'NaN', 'Infinity', '-Infinity'].includes(state.state);
      const french = (hass.locale?.language || hass.language || '').startsWith('fr');
      value = unavailable ? (prefix === 'primary' ? '—' : french ? 'Indisponible' : 'Unavailable') : state.state;
    }
  } else {
    const rendered = config[prefix];
    value = String((rendered && typeof rendered === 'object' ? rendered.text : rendered) ?? '').trim();
    if (value) suffix = String(unit ?? '');
    else if (prefix === 'primary') value = '—';
  }
  return { entity, state, direct, value, unit: suffix };
}

export function flowMotion(cfg, options, primary, previousDemand) {
  const flow = primary.direct ? primary.state : undefined;
  const raw = numericValue(flow?.state);
  const scale = numericValue(cfg.primary_scale) ?? 1;
  const signed = raw === null ? null : numericValue(raw * scale * (cfg.invert_flow === true ? -1 : 1));
  const unit = String(cfg.primary_unit ?? primary.state?.attributes?.unit_of_measurement ?? '').trim();
  const threshold = Math.max(0, numericValue(cfg.deadband) ?? 0);
  const direction = cfg.animate === false || signed === null || Math.abs(signed) <= threshold ? 0 : Math.sign(signed);
  const option = (name, fallback) => numericValue(cfg.animation?.[name]) ?? numericValue(options.animation?.[name]) ?? fallback;
  const max = bounded(Math.floor(option('max_arrows', 5)), 1, 12);
  const reference = Math.max(1, option('reference', 10000));
  const unitScale = unit === 'kW' ? 1000 : unit === 'MW' ? 1e6 : 1;
  const ratio = Math.min(1, Math.abs(signed ?? 0) * unitScale / reference);
  const level = 1 + (max - 1) * ratio;
  // Hysteresis preserves the number of arrows for readings close to a rounding boundary.
  const demand = previousDemand === undefined || Math.abs(level - previousDemand) > .6 ? Math.round(level) : previousDemand;
  const baseSpeed = Math.max(1, option('speed', 24));
  const speed = direction ? Math.round(baseSpeed * (1 + 1.6 * Math.sqrt(ratio))) : baseSpeed;
  return { direction, demand: bounded(demand, 1, max), speed };
}

function slotActions(el, hass, host, entity, config, prefix) {
  const fallback = entity ? {action:'more-info'} : {action:'none'};
  const actions = {
    tap_action:config[prefix + 'tap_action'] ?? fallback,
    hold_action:config[prefix + 'hold_action'] ?? fallback,
    double_tap_action:config[prefix + 'double_tap_action'] ?? {action:'none'},
  };
  bindActions(el, hass, host, entity, actions);
  const interactive = Object.values(actions).some(action => (action?.action ?? action) !== 'none');
  attr(el, 'aria-disabled', !interactive);
  attr(el, 'tabindex', (actions.tap_action.action ?? actions.tap_action) === 'none' ? -1 : 0);
  return interactive;
}

function updateSlotBadge(node, hass, config, ids) {
  const alert = config.alert_manager?.show_badge === false ? null : selectAlert(hass, config, ids);
  const key = alert ? JSON.stringify([alert.id, alert.state, alert.icon, alert.color, alert.truncated,
    config.alert_manager?.color_badge, hass.locale?.language, hass.language]) : null;
  if (node.badgeKey === key) return;
  node.badgeKey = key;
  node.badge?.remove();
  node.badge = alert && makeAlertBadge(hass, config, ids);
  if (node.badge) node.iconBox.append(node.badge);
}

export function renderFlow(root, config, hass, original = config) {
  let view = views.get(root);
  if (!view || view.host.parentNode !== root) {
    disposeFlow(root);
    view = createFlowView(root);
    views.set(root, view);
  }
  const previous = view.hass;
  // A new resolved config also covers changes to templated values and actions.
  const reuseSlots = view.config === config && view.original === original && previous &&
    previous.language === hass.language && previous.locale === hass.locale && previous.entities === hass.entities &&
    previous.user === hass.user && previous.connection === hass.connection;
  view.config = config;
  view.original = original;
  view.hass = hass;
  const slots = config.slots || {};
  const shown = id => Boolean(slots[id] && slots[id].enabled !== false);
  const isFrench = (hass.locale?.language || hass.language || '').startsWith('fr');
  const upper = shown(1) || shown(4), lower = shown(3) || shown(6);
  const middle = upper === lower ? 50 : upper ? 75 : 25;
  const height = bounded(numericValue(config.height) ?? 310, 280, 600);
  let geometryChanged = !view.drawn || middle !== view.middlePosition || height !== view.height;
  view.middlePosition = middle;
  view.height = height;
  view.host.style.setProperty('--sf-full-height', height + 'px');
  attr(view.host, 'data-sf-rows', 1 + Number(upper) + Number(lower));
  view.canvas.style.setProperty('--sf-middle-position', middle + '%');
  attr(view.canvas, 'aria-label', config.name || (isFrench ? 'Flux' : 'Flows'));

  for (const key of slotIds) {
    const node = view.nodes[key], edge = view.edges[key], cfg = slots[key] || {};
    const raw = original.slots?.[key] || cfg;
    const hidden = !shown(key);
    const edgeHidden = hidden || ([4, 6].includes(key) && !shown(5));
    if (node.el.hidden !== hidden || edge.hidden !== edgeHidden) geometryChanged = true;
    node.el.hidden = hidden;
    edge.hidden = edgeHidden;
    attr(edge.group, 'display', edgeHidden ? 'none' : 'inline');
    if (hidden) {
      edge.wasHidden = true;
      view.updateMotion(edge);
      continue;
    }
    if (reuseSlots && node.sourceIds && node.sourceIds.every((id, i) => hass.states?.[id] === node.sourceStates[i])) {
      // Alerts have their own entities and can change independently of the meter.
      updateSlotBadge(node, hass, config, node.sourceIds);
      continue;
    }
    const primary = flowMeasurement(hass, cfg, raw, 'primary', config.entity);
    const secondary = flowMeasurement(hass, cfg, raw, 'secondary', config.entity);
    const secondaryText = secondary.value + (secondary.unit ? ' ' + secondary.unit : '');
    const name = String(cfg.name ?? primary.state?.attributes?.friendly_name ?? (isFrench ? 'Emplacement ' : 'Slot ') + key);
    const color = resolveAccent(cfg.color, 'var(--secondary-text-color, #676767)');
    const icon = cfg.icon || primary.state?.attributes?.icon || 'mdi:flash';
    const motion = flowMotion(cfg, config, primary, edge.demand);
    const motionChanged = edge.wasHidden !== edgeHidden || edge.direction !== motion.direction ||
      edge.speed !== motion.speed || edge.demand !== motion.demand;
    Object.assign(edge, motion, { wasHidden: edgeHidden });
    if (node.el.style.getPropertyValue('--sf-color') !== color) {
      node.el.style.setProperty('--sf-color', color);
      edge.group.style.setProperty('--sf-color', color);
    }
    if (node.number.textContent !== primary.value || node.unit.textContent !== (primary.unit ? ' ' + primary.unit : '')) view.fitValues(key);
    if (key === 4 && node.secondary.textContent !== secondaryText) geometryChanged = true;
    text(node.label, name);
    text(node.number, primary.value);
    text(node.unit, primary.unit ? ' ' + primary.unit : '');
    text(node.secondary, secondaryText);
    attr(node.secondary, 'title', secondaryText);
    attr(node.icon, 'icon', icon);
    attr(edge.group, 'data-direction', motion.direction);
    if (motionChanged) view.updateMotion(edge);
    const ids = [...new Set([primary.entity, secondary.entity].filter(Boolean))];
    node.sourceIds = ids;
    node.sourceStates = ids.map(id => hass.states?.[id]);
    updateSlotBadge(node, hass, config, ids);
    attr(node.el, 'aria-label', [name, primary.value + (primary.unit ? ' ' + primary.unit : ''), secondaryText].filter(Boolean).join(' · '));
    attr(node.value, 'aria-label', (isFrench ? 'Ouvrir les détails' : 'Show details') + ' · ' + name);
    slotActions(node.el, hass, root.host, primary.entity, cfg, '');
    slotActions(node.value, hass, root.host, primary.entity, cfg, 'primary_');
    const interactive = slotActions(node.secondary, hass, root.host, secondary.entity, cfg, 'secondary_');
    node.secondary.classList.toggle('sf-detail', Boolean(secondaryText) && interactive);
    if (!secondaryText) attr(node.secondary, 'tabindex', -1);
  }
  applyAlertTint(view.host, hass, config, collectEntityIds(original));
  attr(view.junction, 'display', [1, 2, 3, 5].some(shown) ? 'inline' : 'none');
  if (geometryChanged) view.draw();
  view.drawn = true;
}

export function disposeFlow(root) {
  views.get(root)?.dispose();
  views.delete(root);
}
