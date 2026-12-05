import { applyAlertTint, makeAlertBadge } from './alerts.js';
import { dayStart, getDailyChanges } from './panel-statistics.js';
import { balanceStyles } from './flow-styles.js';
import { flowFormat } from './flow-format.js';

const views = new WeakMap();
const groupNames = ['imports', 'solar', 'discharges', 'exports', 'charges'];
const colors = ['#4F91C5', '#D29A36', '#246B50'];
const statisticId = /^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/;

export function balanceSources(config) {
  const groups = {};
  for (const key of groupNames) {
    const ids = config[key] ?? [];
    if (!Array.isArray(ids) || ids.some(id => typeof id !== 'string' || id.length > 200 || !statisticId.test(id))) return null;
    groups[key] = [...new Set(ids)];
  }
  const ids = Object.values(groups).flat();
  if (!ids.length || ids.length > 16 || new Set(ids).size !== ids.length) return null;
  return {groups, ids};
}

export function calculateEnergyBalance(sources, totals) {
  if (!sources || !totals || sources.ids.some(id => !Number.isFinite(totals.get(id)) || totals.get(id) < 0)) return null;
  const sum = key => sources.groups[key].reduce((value, id) => value + totals.get(id), 0);
  const imports = sum('imports'), discharges = sum('discharges');
  const total = imports + sum('solar') + discharges - sum('exports') - sum('charges');
  if (!(total > 0) || !Number.isFinite(total)) return null;
  const grid = Math.min(imports, total);
  const autonomous = Math.max(0, total - grid);
  const battery = Math.min(discharges, autonomous);
  const solar = Math.max(0, autonomous - battery);
  return {total, values:[grid, solar, battery], selfSufficiency:100 * autonomous / total};
}

function node(tag, name) {
  const element = document.createElement(tag);
  if (name) element.className = name;
  return element;
}

function createView(root) {
  const style = node('style');
  style.textContent = balanceStyles;
  const card = node('ha-card'), bar = node('div', 'seb-bar');
  const tooltip = node('div', 'seb-tooltip'), empty = node('span', 'seb-empty');
  bar.setAttribute('role', 'group');
  tooltip.setAttribute('role', 'tooltip');
  tooltip.id = 'seb-tooltip';
  empty.textContent = '—';
  const alert = node('span', 'seb-alert');
  card.append(bar, tooltip, empty, alert);
  root.replaceChildren(style, card);
  const view = {card, bar, tooltip, empty, alert, buttons:[], active:null, timer:null};
  const hide = () => { tooltip.hidden = true; view.active = null; };
  view.show = index => {
    const button = view.buttons[index];
    if (!view.balance || button.hidden) return hide();
    view.active = index;
    tooltip.textContent = button.getAttribute('aria-label');
    tooltip.hidden = false;
  };
  for (let index = 0; index < 3; index++) {
    const button = node('button', 'seb-segment'), label = node('span', 'seb-label');
    button.type = 'button';
    button.setAttribute('aria-describedby', tooltip.id);
    button.append(label);
    bar.append(button);
    button.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') view.show(index); });
    button.addEventListener('pointerleave', event => { if (event.pointerType !== 'touch' && root.activeElement !== button) hide(); });
    button.addEventListener('focus', () => view.show(index));
    button.addEventListener('blur', hide);
    button.addEventListener('click', event => { event.stopPropagation(); view.show(index); });
    view.buttons.push(button);
  }
  const outside = event => { if (!event.composedPath().includes(card)) hide(); };
  const visibility = () => {
    clearTimeout(view.timer);
    if (!document.hidden) refresh(view);
  };
  document.addEventListener('pointerdown', outside);
  document.addEventListener('visibilitychange', visibility);
  card.addEventListener('keydown', event => { if (event.key === 'Escape') hide(); });
  view.dispose = () => {
    view.disposed = true;
    clearTimeout(view.timer);
    document.removeEventListener('pointerdown', outside);
    document.removeEventListener('visibilitychange', visibility);
  };
  hide();
  return view;
}

function paint(view) {
  const {hass, config, balance} = view;
  const french = (hass.locale?.language || hass.language || '').startsWith('fr');
  const names = french ? ['Réseau', 'Solaire', 'Batterie'] : ['Grid', 'Solar', 'Battery'];
  view.bar.setAttribute('aria-label', config.name || (french ? 'Répartition de la consommation maison' : 'House energy balance'));
  view.empty.hidden = Boolean(balance);
  view.bar.hidden = !balance;
  if (!balance) {
    view.tooltip.hidden = true;
    view.active = null;
    return;
  }
  for (const [index, value] of balance.values.entries()) {
    const share = flowFormat(hass, 100 * value / balance.total, 1) + ' %';
    const segment = config.segments?.[index] || {};
    const button = view.buttons[index];
    button.hidden = value <= 0;
    button.style.flexGrow = String(100 * value / balance.total);
    button.style.setProperty('--seb-color', segment.color || colors[index]);
    button.setAttribute('aria-label', (segment.name || names[index]) + ' · ' +
      flowFormat(hass, value, 1) + ' ' + (config.unit || 'kWh') + ' · ' + share);
    button.firstElementChild.textContent = share;
  }
  if (view.active !== null) view.show(view.active);
}

function refresh(view) {
  clearTimeout(view.timer);
  const {hass, sources, config} = view;
  const zone = config.time_zone || hass.config?.time_zone || 'UTC';
  const now = Date.now();
  let start;
  try { start = dayStart(now, zone); } catch { start = null; }
  const key = JSON.stringify([sources?.groups, zone, start, hass.user?.id]);
  const connection = hass.connection || hass;
  if (view.key !== key || view.connection !== connection) {
    Object.assign(view, {key, connection, request:null, balance:null});
  }
  paint(view);
  if (!sources || start === null || document.hidden || typeof hass.callWS !== 'function') return;
  const request = getDailyChanges(hass, sources.ids, zone, now);
  if (view.request !== request) {
    view.request = request;
    request.then(totals => {
      if (view.disposed || view.request !== request || view.key !== key) return;
      if (dayStart(Date.now(), zone) !== start) return refresh(view);
      view.balance = calculateEnergyBalance(sources, totals);
      paint(view);
    });
  }
  // External statistic IDs have no state_changed event to refresh the daily balance.
  view.timer = setTimeout(() => refresh(view), 60000 - now % 60000 + 10);
}

export function renderEnergyBalance(root, config, hass) {
  let view = views.get(root);
  if (!view || view.card.parentNode !== root) {
    disposeBalance(root);
    view = createView(root);
    views.set(root, view);
  }
  view.config = config;
  view.hass = hass;
  view.sources = balanceSources(config);
  const ids = [...new Set([config.entity, ...(view.sources?.ids ?? []), ...Object.keys(config.alert_manager?.entities || {})].filter(Boolean))];
  const badge = makeAlertBadge(hass, config, ids);
  view.alert.replaceChildren(...(badge ? [badge] : []));
  applyAlertTint(view.card, hass, config, ids);
  refresh(view);
}

export function disposeBalance(root) {
  views.get(root)?.dispose();
  views.delete(root);
}
