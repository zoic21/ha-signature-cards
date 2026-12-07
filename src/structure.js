import {cardKind} from './cards.js';
import {entitySelect} from './entity-select.js';
import { node, text } from './card-dom.js';
import { bindActions, createIcon, createArtwork } from "./common.js";
import { applyIndicatorStyle, resolveAccent } from "./appearance.js";
import { activityAlertPolicy, makeAlertBadge } from "./alerts.js";
import { matchesVisibility, isServerCondition, serverCondition } from "./visibility.js";
import { subButtonReading } from "./value.js";
import { structureStyles } from "./structure-styles.js";

const views = new WeakMap();
const navigationSpaces = new WeakMap();
const none = { action: "none" };
const moreInfo = { action: "more-info" };

function clamp(value, fallback, min, max) {
  const number = Number(value ?? fallback);
  return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
}

export function footerOptions(config) {
  return {
    width: clamp(config.footer_width,420,120,2400), bottom: clamp(config.footer_bottom_offset,16,0,500),
    margin: clamp(config.mobile_margin,24,0,48), blur: clamp(config.blur,18,0,32),
    opacity: clamp(config.opacity,45,0,100)
  };
}

function pathFor(item) {
  if (item.tap_action !== undefined) return item.tap_action?.action === "navigate" ? item.tap_action.navigation_path : undefined;
  return item.path;
}

// Prefer a configured view when several destinations belong to the same dashboard.
// A hash-only popup is an action and never selects a different destination.
export function activeRoute(items, current) {
  const here = new URL(current);
  const clean = path => path.replace(/\/+$/, "") || "/";
  const currentPath = clean(here.pathname);
  let group = -1;
  for (const [index, item] of items.entries()) {
    const path = pathFor(item);
    if (typeof path !== "string" || !path.startsWith("/") || path.startsWith("//")) continue;
    const dest = clean(new URL(path, here).pathname);
    if (dest === currentPath) return index;
    if (group < 0 && dest.split("/")[1] && dest.split("/")[1] === currentPath.split("/")[1]) group = index;
  }
  return group;
}

function flatten(list) {
  if (!Array.isArray(list)) return [];
  return list.flatMap(raw => {
    if (typeof raw === "string") return [{entity:raw}];
    if (!raw || typeof raw !== "object") return [];
    if (!Array.isArray(raw.group)) return [raw];
    return flatten(raw.group).map(item => ({...item, visibility:[...(raw.visibility || []), ...(item.visibility || [])]}));
  });
}

export function structureItems(config) {
  const isNav = cardKind(config) === "navigation";
  const list = isNav ? config.items ?? config.sub_button?.bottom : config.sub_buttons ?? config.sub_button?.main ?? config.sub_button;
  const styles = config.sub_button_styles || {};
  return flatten(list).map((item, index) => {
    const styled = {...(styles[item.css_class] ?? styles[index + 1]), ...item};
    const tap = styled.tap_action ?? (styled.path ? {action:"navigate",navigation_path:styled.path} : styled.entity ? moreInfo : none);
    return {...styled, tap_action:tap};
  });
}

function navigationContext(host) {
  let page;
  for (let element = host; element; element = element.assignedSlot || element.parentElement || element.getRootNode()?.host) {
    if (element.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")) page = null;
    if (element.localName === "hui-view" && page === undefined) page = element;
    if (element.localName === "ha-panel-lovelace") return {panel:element,page};
  }
  return {};
}

function syncNavigationSpace(view) {
  const {page,card} = view;
  if (!page) return;
  let height = 0;
  const barHeight = view.floating ? card.getBoundingClientRect().height : 0;
  if (barHeight) {
    const bottom = parseFloat(getComputedStyle(card).insetBlockEnd) || 0;
    const container = page.parentElement;
    // Lovelace already reserves its own bottom inset, including the safe area.
    const padding = container?.id === "view" ? parseFloat(getComputedStyle(container).paddingBlockEnd) || 0 : 0;
    height = Math.max(0,barHeight + bottom + 12 - padding);
  }
  let space = navigationSpaces.get(page);
  if (!space && height) {
    const spacer = node("div");
    spacer.setAttribute("aria-hidden","true");
    spacer.style.cssText = "display:block;flex:none;pointer-events:none";
    space = {spacer, bars:new Map()};
    navigationSpaces.set(page,space);
  }
  if (!space) return;
  if (height) space.bars.set(view,height);
  else space.bars.delete(view);
  if (!space.bars.size) {
    space.spacer.remove();
    navigationSpaces.delete(page);
    return;
  }
  space.spacer.style.blockSize = Math.max(...space.bars.values()) + "px";
  // Keep the reservation outside the layout grid, below all its columns.
  if (space.spacer.parentElement !== page) page.append(space.spacer);
}

function syncRoute(view) {
  if (!view.visible) return;
  const index = activeRoute(view.visible, window.location.href);
  for (const [i, item] of view.visible.entries()) {
    const button = view.rows[item.index].control;
    if (i === index) button.setAttribute("aria-current","page");
    else button.removeAttribute("aria-current");
  }
}

function startNavigation(view) {
  const routeUpdate = () => syncRoute(view);
  const events = ["location-changed","popstate","hashchange"];
  for (const event of events) window.addEventListener(event, routeUpdate);
  const {panel,page} = navigationContext(view.root.host);
  view.page = page;
  const measure = () => {
    if (panel) {
      const box = panel.getBoundingClientRect();
      view.card.style.setProperty("--panel-left", box.left + "px");
      view.card.style.setProperty("--panel-width", box.width + "px");
    }
    syncNavigationSpace(view);
  };
  view.stopRoutes = () => {
    for (const event of events) window.removeEventListener(event, routeUpdate);
    if (page) window.removeEventListener("resize",measure);
    view.floating = false;
    syncNavigationSpace(view);
  };
  if (panel) {
    measure();
    view.observer = new ResizeObserver(measure);
    view.observer.observe(panel);
    if (page) {
      view.observer.observe(view.card);
      window.addEventListener("resize",measure);
    }
  }
}

function createView(root, layout, variant) {
  const style = node("style");
  style.textContent = structureStyles;
  const nav = layout === "navigation";
  const card = node("ha-card",nav ? "structure-nav" : "structure-header");
  const frame = node(nav ? "nav" : "div", nav ? "" : variant,card);
  const view = {root, card, frame, rows:[], rules:new Map(), layout, variant};
  if (!nav) {
    const title = node(variant === "section" ? "h2" : "h1","heading",frame);
    view.heading = node("button","",title);
    view.headingArt = node("span","glyph",view.heading);
    view.headingText = node("span","label",view.heading);
    view.headingAlert = node("span","status",view.heading);
  }
  view.group = node("div","group",frame);
  if (nav) view.empty = node("span","empty",frame);
  root.replaceChildren(style,card);
  views.set(root,view);
  if (nav) startNavigation(view);
  return view;
}

function mountRow(view) {
  const control = node("button","item",view.group);
  const art = node("span","glyph",control);
  const caption = node("span","caption",control);
  const badge = node("span","status",control);
  return {control,art,caption,badge};
}

function selectRow(view, row, enabled) {
  if (!enabled) {
    if (row.selector) {
      row.selector.el.replaceWith(row.control);
      row.selector.chevron.remove();
      row.selector = undefined;
      row.control.classList.remove("select-face");
      row.control.removeAttribute("slot");
      row.control.removeAttribute("tabindex");
    }
    return;
  }
  if (row.selector) return;
  const marker = document.createComment("");
  row.control.replaceWith(marker);
  row.selector = entitySelect(view.root.host,row.control);
  row.selector.el.className = "item select-item selector";
  row.control.classList.add("select-face");
  marker.replaceWith(row.selector.el);
}

function updateGlyph(slot,hass,id,item) {
  const state = hass.states?.[id];
  const icon = item.icon ?? state?.attributes?.icon;
  const visible = item.show_icon !== false && !!(icon || id);
  slot.hidden = !visible;
  if (!visible) return;
  if (slot._icon !== icon || slot._entity !== id || !slot.firstChild) {
    slot._icon = icon;
    slot._entity = id;
    slot.replaceChildren(icon ? createIcon(icon) : createArtwork(hass,id,{}));
  }
  if (slot.firstChild?.localName === "ha-state-icon") {
    slot.firstChild.hass = hass;
    slot.firstChild.stateObj = state;
  }
}

function updateBadge(target,hass,policy,id) {
  const ids = [...new Set([id,...Object.keys(policy?.entities || {})].filter(Boolean))];
  const badge = ids.length && makeAlertBadge(hass,{alert_manager:policy},ids);
  target.hidden = !badge;
  if (!badge && target.firstChild) target.replaceChildren();
  if (badge) target.replaceChildren(badge);
}

function updateRow(view,row,item,nav,index) {
  const {hass,root,config} = view;
  const id = item.entity;
  const entity = hass.states?.[id];
  const selects = !nav && /^(input_select|select)\./.test(id) && (item.type === "select" || item.select_attribute === "options");
  selectRow(view,row,selects);
  row.item = item;
  row.control.dataset.pinIndex = String(index + 1);
  const surface = row.selector?.el || row.control;
  surface.dataset.classes = item.css_class || '';
  if (item.feedback_color) surface.style.setProperty('--feedback-color',resolveAccent(item.feedback_color));
  else surface.style.removeProperty('--feedback-color');
  for (const edge of ['start','end']) {
    const value = item['badge_'+edge];
    if (value !== undefined && String(value).trim()) surface.setAttribute('data-badge-'+edge,String(value).trim());
    else surface.removeAttribute('data-badge-'+edge);
    surface.style.setProperty('--badge-'+edge,resolveAccent(item['badge_'+edge+'_color'],'var(--secondary-text-color)'));
  }
  if (item.feedback_entity) {
    const stamp = Date.parse(hass.states?.[item.feedback_entity]?.state);
    const remaining = stamp + (Number(item.feedback_seconds) || 3) * 1000 - Date.now();
    clearTimeout(row.feedbackTimer);
    const active = Number.isFinite(stamp) && stamp <= Date.now() && remaining > 0;
    surface.toggleAttribute('data-feedback',active);
    if (active) row.feedbackTimer = setTimeout(() => surface.removeAttribute('data-feedback'),remaining);
  } else surface.removeAttribute('data-feedback');
  if (row.selector) row.selector.el.dataset.pinIndex = row.control.dataset.pinIndex;
  const name = item.name ?? entity?.attributes?.friendly_name ?? "";
  const reading = item.show_state || item.show_attribute || item.attribute || selects
    ? subButtonReading(hass,id,item) : "";
  const caption = [item.show_name === true || (!nav && item.show_name !== false && item.name) ? name : "",reading].filter(Boolean).join(" · ");
  text(row.caption,caption);
  row.caption.hidden = !caption;
  const label = [name || (nav ? item.path || item.tap_action?.navigation_path : id) || "", reading].filter(Boolean).join(" · ") || item.icon || "—";
  row.control.setAttribute("aria-label",label); row.control.title = label;
  updateGlyph(row.art,hass,id,item);
  row.control.classList.toggle("metric", view.variant === "section" && item.type === "metric");
  if (selects) row.selector.update(hass,id,label);
  if (!nav) {
    applyIndicatorStyle(row.art,{...item, show_background:false},hass,id);
    if (!item.color && !item.icon_color && !item.color_thresholds) row.art.style.color = "";
    const background = item.color_thresholds ? row.art.style.color : resolveAccent(item.background || item.color, "");
    surface.style.backgroundColor = item.show_background === false || item.color_thresholds?.background === false ? "transparent"
      : typeof item.background === 'string' && item.background.startsWith('color-mix(') ? item.background
      : background ? `color-mix(in srgb, ${background} 16%, var(--surface))` : "";
    surface.style.opacity = item.opacity == null ? "" : String(clamp(item.opacity,1,0,1));
  }
  if (!selects) {
    bindActions(row.control,hass,root.host,id,item);
    row.control.disabled = item.tap_action?.action === "none" && !item.hold_action && !item.double_tap_action;
  }
  updateBadge(row.badge,hass,activityAlertPolicy(config.alert_manager,item.alert_manager),id);
}

function updateRules(view,items) {
  if (view.connection !== view.hass.connection) {
    for (const entry of view.rules.values()) entry.release();
    view.rules.clear();
    view.connection = view.hass.connection;
  }
  const keys = new Map();
  function visit(rule,id) {
    if (!rule || rule.enabled === false) return;
    if (!isServerCondition(rule)) {
      if (Array.isArray(rule.conditions)) for (const nested of rule.conditions) visit(nested,id);
      return;
    }
    const normalized = serverCondition(rule,id);
    const key = JSON.stringify(normalized);
    keys.set(rule,key);
    if (view.rules.has(key) || !view.connection?.subscribeMessage) return;
    const entry = {active:true, release(){ this.active=false;this.stop?.(); }};
    view.rules.set(key,entry);
    Promise.resolve(view.connection.subscribeMessage(msg => {
      if (!entry.active || msg.result === entry.result) return;
      entry.result = msg.result;
      queueMicrotask(() => { if (entry.active && view.root.host.isConnected) paint(view); });
    },{type:"subscribe_condition",condition:normalized})).then(stop => {
      if (entry.active) entry.stop = stop; else stop();
    }).catch(() => {});
  }
  for (const item of items) if (Array.isArray(item.visibility)) {
    for (const rule of item.visibility) visit(rule,item.entity);
  }
  const live = new Set(keys.values());
  for (const [key,entry] of view.rules) if (!live.has(key)) { entry.release();view.rules.delete(key); }
  return keys;
}

function paint(view) {
  const {hass,config,card} = view;
  const nav = view.layout === "navigation";
  if (view.itemsConfig !== config) {
    view.items = structureItems(config);
    view.itemsConfig = config;
  }
  const items = view.items;
  const rules = updateRules(view,items);
  const visible=[];
  items.forEach((item,index) => {
    const row = view.rows[index] ?? (view.rows[index] = mountRow(view));
    const show = matchesVisibility(hass,item.visibility,item.entity,rule=>view.rules.get(rules.get(rule))?.result);
    if (show) updateRow(view,row,item,nav,index);
    (row.selector?.el || row.control).hidden = !show;
    if (show) visible.push({...item,index});
  });
  while (view.rows.length>items.length) {
    const row=view.rows.pop();
    clearTimeout(row.feedbackTimer);
    (row.selector?.el || row.control).remove();
  }
  view.group.hidden = !visible.length;
  view.visible = visible;
  if (nav) {
    view.frame.setAttribute("aria-label", config.name || "Navigation");
    const editing = !!(view.root.host.editMode || view.root.host.preview);
    card.classList.toggle("inline",editing);
    card.hidden = !visible.length && !editing;
    view.empty.hidden = !!visible.length;
    if (!visible.length && editing) text(view.empty,(hass.language || "en").startsWith("fr") ? "Ajouter une destination" : "Add a destination");
    const options = footerOptions(config);
    for (const [k,v] of Object.entries(options)) card.style.setProperty("--"+k,k === "opacity" ? v+"%" : v+"px");
    const floating = !editing && !card.hidden;
    if (view.floating !== floating || view.bottom !== options.bottom) {
      view.floating = floating;
      view.bottom = options.bottom;
      syncNavigationSpace(view);
    }
    syncRoute(view);
  } else {
    const id = config.entity;
    const name = config.name ?? hass.states?.[id]?.attributes?.friendly_name ?? id ?? "";
    text(view.headingText,String(name));
    view.frame.classList.toggle('tile-buttons',config.header_buttons === 'tiles');
    view.heading.setAttribute("aria-label",String(name));
    updateGlyph(view.headingArt,hass,id,config);
    if (!config.icon && config.show_icon !== true && view.variant === "page") view.headingArt.hidden = true;
    if (config.color || config.icon_color || config.color_thresholds || config.icon_opacity_unavailable != null)
      applyIndicatorStyle(view.headingArt,{...config,show_background:false},hass,id);
    const action = config.tap_action ?? (id ? moreInfo : none);
    view.heading.disabled = action.action === "none" && !config.hold_action && !config.double_tap_action;
    bindActions(view.heading,hass,view.root.host,id,{...config,tap_action:action});
    updateBadge(view.headingAlert,hass,config.alert_manager,id);
  }
}

function render(root,config,hass,layout) {
  const variant = layout === "header" && config.variant === "section" ? "section" : "page";
  let view = views.get(root);
  if (!view || view.layout !== layout || view.variant !== variant || view.card.parentNode !== root) {
    disposeStructure(root);
    view = createView(root,layout,variant);
  }
  view.config = config; view.hass = hass;
  paint(view);
}

export const renderHeader = (root,config,hass) => render(root,config,hass,"header");
export const renderNavigation = (root,config,hass) => render(root,config,hass,"navigation");
export function disposeStructure(root) {
  const view = views.get(root);
  if (!view) return;
  views.delete(root);
  for (const row of view.rows) clearTimeout(row.feedbackTimer);
  view.stopRoutes?.();
  view.observer?.disconnect();
  for (const entry of view.rules.values()) entry.release();
}
