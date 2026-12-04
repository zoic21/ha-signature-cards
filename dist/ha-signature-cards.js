/*! Signature Cards v1.0.0 | GPL-3.0-only */

// src/appearance.js
var colors = {
  blue: "#2196f3",
  "light-blue": "#03a9f4",
  indigo: "#7986cb",
  amber: "#ffc107",
  orange: "#ff9800",
  green: "#4caf50",
  red: "#f44336",
  grey: "#9e9e9e",
  teal: "#009688",
  purple: "#9c27b0",
  cyan: "#00bcd4",
  pink: "#e91e63",
  yellow: "#ffeb3b"
};
function resolveAccent(input, fallback = "var(--blue-color, #2196f3)") {
  if (typeof input !== "string" || !input.trim()) return fallback;
  const value = input.trim();
  const name = value.toLowerCase();
  if (Object.hasOwn(colors, name)) return `var(--${name}-color, ${colors[name]})`;
  return globalThis.CSS?.supports("color", value) ? value : fallback;
}
function numericValue(value) {
  if (typeof value !== "number" && (typeof value !== "string" || !value.trim())) return null;
  const result = Number(value);
  return Number.isFinite(result) ? result : null;
}
function channels(color) {
  if (typeof color !== "string") return null;
  let digits = color.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];
  if (digits) {
    if (digits.length === 3) digits = Array.from(digits, (digit) => digit + digit).join("");
    return digits.match(/../g).map((pair) => Number.parseInt(pair, 16));
  }
  const rgb = color.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);
  if (!rgb) return null;
  const result = rgb.slice(1).map(Number);
  return result.every((component) => component <= 255) ? result.map(Math.round) : null;
}
function thresholdColor(scale, value) {
  if (scale?.enabled === false || !Array.isArray(scale?.values)) return null;
  const stops = [];
  for (const point of scale.values) {
    const at = numericValue(point?.value);
    const rgb = channels(point?.color);
    if (at !== null && rgb) stops.push({ at, rgb });
  }
  if (!stops.length) return null;
  stops.sort((left, right) => left.at - right.at);
  const n = numericValue(value);
  if (n === null) return "var(--secondary-text-color, #888)";
  const asCss = (rgb) => `rgb(${rgb.join(", ")})`;
  let previous = stops[0];
  for (const next of stops.slice(1)) {
    if (n <= next.at) {
      if (scale.transition === "hard" || n <= previous.at) return asCss(previous.rgb);
      const position = (n - previous.at) / (next.at - previous.at);
      return asCss(previous.rgb.map((v, i) => Math.round(v + position * (next.rgb[i] - v))));
    }
    previous = next;
  }
  return asCss(previous.rgb);
}
function applyIndicatorStyle(element, config, hass, entityId2) {
  const entity = hass.states?.[entityId2];
  const scale = config.color_thresholds;
  const source = hass.states?.[scale?.entity || entityId2];
  const measured = scale?.attribute ? source?.attributes?.[scale.attribute] : source?.state;
  const scaled = thresholdColor(scale, measured);
  const accent = resolveAccent(config.color);
  const background = scaled || resolveAccent(config.background || config.color);
  element.style.color = scaled || resolveAccent(config.icon_color, accent);
  element.style.backgroundColor = scaled && scale.background === false || config.show_background === false ? "transparent" : `color-mix(in srgb, ${background} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;
  const unavailable = !entity || ["unknown", "unavailable"].includes(entity.state);
  let opacity = numericValue(config.icon_opacity);
  if (entityId2 && unavailable) opacity = numericValue(config.icon_opacity_unavailable) ?? opacity;
  element.style.opacity = opacity === null ? "" : String(Math.max(0, Math.min(1, opacity)));
  const border = resolveAccent(config.icon_border_color, "");
  element.style.boxShadow = border ? `inset 0 0 0 2px ${border}` : "";
}

// src/alerts.js
var entityPattern = /^[a-z0-9_]+\.[a-z0-9_]+$/;
var entityFields = /^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons)$|_entity$/;
var defaultSensors = { active: "sensor.alert_manager_main_active", pending: "sensor.alert_manager_main_pending" };
var defaultIcons = { active: "mdi:exclamation", pending: "mdi:clock-outline" };
var defaultColors = { active: "var(--red-color, #f44336)", pending: "var(--orange-color, #ff9800)" };
var surface = "var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))";
var entityCache = /* @__PURE__ */ new WeakMap();
var connectionCache = /* @__PURE__ */ new WeakMap();
var tinted = /* @__PURE__ */ new WeakMap();
function validEntity(value) {
  return typeof value === "string" && entityPattern.test(value);
}
function collectEntityIds(config) {
  if (!config || typeof config !== "object") return [];
  let result = entityCache.get(config);
  if (result) return result;
  const ids = /* @__PURE__ */ new Set();
  function add(value) {
    if (validEntity(value)) ids.add(value);
  }
  function visit(value, field2) {
    if (typeof value === "string") {
      if (entityFields.test(field2)) add(value);
      if (/\{[\{%]|\$\{/.test(value)) {
        for (const match of value.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g)) add(match[1]);
        for (const match of value.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g)) add(match[1]);
      }
    } else if (Array.isArray(value)) {
      for (const entry of value) visit(entry, field2);
    } else if (value && typeof value === "object") {
      for (const [key, entry] of Object.entries(value)) {
        if (key === "alert_manager") {
          for (const id of Object.keys(entry?.entities || {})) add(id);
        } else if (!["cards", "card"].includes(key)) {
          visit(entry, key);
        }
      }
    }
  }
  add(config.entity);
  visit(config, "");
  result = Object.freeze([...ids]);
  entityCache.set(config, result);
  return result;
}
function sourceId(options, state) {
  const id = options?.sensors?.[state];
  return validEntity(id) ? id : defaultSensors[state];
}
function activityAlertPolicy(parent, local) {
  if (local === void 0) return parent;
  if (!local || typeof local !== "object") return local;
  const policy = { ...parent, ...local };
  for (const field2 of ["sensors", "colors", "icons", "entities"]) {
    if (parent?.[field2] && local[field2]) policy[field2] = { ...parent[field2], ...local[field2] };
  }
  return policy;
}
function alertSourceIds(config) {
  const parent = config?.alert_manager;
  const policies = config?.layout === "activities" && Array.isArray(config.items) ? config.items.map((item) => activityAlertPolicy(parent, item?.alert_manager)) : [parent];
  const ids = /* @__PURE__ */ new Set();
  for (const options of policies) {
    if (options === false) continue;
    ids.add(sourceId(options, "active"));
    ids.add(sourceId(options, "pending"));
  }
  return [...ids];
}
var emptyIndex = { records: /* @__PURE__ */ new Map(), truncated: false };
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
  const revision = source.attributes?.alerts_revision;
  if (revision != null && old?.revision === revision && old.count === count && old.source.last_changed === source.last_changed) {
    old.source = source;
    return old.index;
  }
  const records = /* @__PURE__ */ new Map();
  const alerts = source.attributes?.alerts;
  if (Array.isArray(alerts)) {
    for (const alert of alerts) {
      if (typeof alert?.id !== "string" || !validEntity(alert.entity_id)) continue;
      const [sourceType, ruleOrEntity] = alert.id.split(":");
      if (!sourceType || !ruleOrEntity) continue;
      const pack = sourceType === "rule" ? null : sourceType;
      const record = { id: alert.id, pack, rule: pack ? null : ruleOrEntity };
      const list = records.get(alert.entity_id);
      if (list) list.push(record);
      else records.set(alert.entity_id, [record]);
    }
  }
  const truncated = Number(source.attributes?.alerts_omitted) > 0;
  const index = { records, truncated };
  cache.set(id, { source, revision, count, index });
  return index;
}
function own(object2, key) {
  return object2 != null && Object.hasOwn(object2, key) ? object2[key] : void 0;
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
    if (state === "pending" && policies.find((p) => p?.ignore_pending != null)?.ignore_pending === true) continue;
    if (!best || record.id < best.record.id) best = { record, policies };
  }
  if (!best) return null;
  let color = defaultColors[state];
  let icon = defaultIcons[state];
  for (const policy of best.policies.reverse()) {
    color = resolveAccent(policy?.colors?.[state], color);
    const candidate = policy?.icons?.[state];
    if (typeof candidate === "string" && /^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(candidate)) icon = candidate;
  }
  return { id: best.record.id, entity, state, icon, color };
}
function selectAlert(hass, config, entityIds = collectEntityIds(config)) {
  const options = config?.alert_manager;
  if (options === false || !entityIds.length || !hass) return null;
  const connection = hass.connection || hass;
  let cache = connectionCache.get(connection);
  if (!cache) connectionCache.set(connection, cache = /* @__PURE__ */ new Map());
  let truncated = false;
  for (const state of ["active", "pending"]) {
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
function makeAlertBadge(hass, config, entityIds) {
  if (config?.alert_manager?.show_badge === false) return null;
  const selected = selectAlert(hass, config, entityIds);
  if (!selected) return null;
  const fr = (hass.locale?.language || hass.language || "").toLowerCase().startsWith("fr");
  const label2 = selected.state === "active" ? fr ? "Alerte active" : "Active alert" : fr ? "Alerte en attente" : "Pending alert";
  const badge = document.createElement("span");
  badge.className = "signature-alert-badge";
  badge.setAttribute("data-am-state", selected.state);
  badge.setAttribute("role", "img");
  badge.setAttribute("aria-label", label2);
  badge.title = selected.truncated ? label2 + (fr ? " · Liste des alertes partielle" : " · Partial alert list") : label2;
  badge.style.cssText = "position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2";
  badge.style.background = `var(--signature-alert-badge-background, ${surface})`;
  badge.style.boxShadow = `0 0 0 2px ${surface}`;
  badge.style.color = config?.alert_manager?.color_badge === false ? "var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))" : selected.color;
  const glyph = document.createElement("ha-icon");
  glyph.setAttribute("icon", selected.icon);
  glyph.setAttribute("aria-hidden", "true");
  glyph.style.cssText = "--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit";
  badge.append(glyph);
  return badge;
}
function applyAlertTint(element, hass, config, entityIds) {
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
function retainTemplateEntities(source, resolved) {
  if (!source || !resolved || typeof source !== "object" || typeof resolved !== "object") return;
  entityCache.set(resolved, Object.freeze([.../* @__PURE__ */ new Set([...collectEntityIds(source), ...collectEntityIds(resolved)])]));
  if (Array.isArray(source.items)) source.items.forEach((item, index) => retainTemplateEntities(item, resolved.items?.[index]));
}

// src/common.js
function formatState(hass, entityId2, attribute) {
  const state = hass?.states?.[entityId2];
  if (!state) return "—";
  if (attribute) {
    const value = state.attributes[attribute];
    if (value == null) return "—";
    return hass.formatEntityAttributeValue?.(state, attribute) ?? String(value);
  }
  if (typeof hass.formatEntityState === "function") return hass.formatEntityState(state);
  return [state.state, state.attributes.unit_of_measurement].filter((v) => v != null && v !== "").join(" ");
}
function createIcon(name) {
  const el = document.createElement("ha-icon");
  el.icon = name;
  el.setAttribute("aria-hidden", "true");
  return el;
}
function safeImage(value) {
  if (typeof value !== "string" || !value.trim() || /[\u0000-\u001f]/.test(value)) return null;
  try {
    const url = new URL(value, document.baseURI);
    return /^(https?:)$/.test(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}
function stateIcon(hass, entityId2, config) {
  const entity = hass?.states?.[entityId2];
  if (config.icon || entity?.attributes.icon || !entity) {
    return createIcon(config.icon || entity?.attributes.icon || "mdi:help-circle-outline");
  }
  const icon = document.createElement("ha-state-icon");
  icon.hass = hass;
  icon.stateObj = entity;
  icon.setAttribute("aria-hidden", "true");
  return icon;
}
function createArtwork(hass, entityId2, config = {}) {
  const spec = config.illustration || config.image;
  const options = typeof spec === "object" && spec ? spec : { image: spec };
  const dark = hass?.themes?.darkMode;
  const variant = dark == null ? null : dark ? options.image_dark : options.image_light;
  const picture = hass?.states?.[entityId2]?.attributes.entity_picture;
  const media = options.media_artwork === true && safeImage(picture);
  const url = media || safeImage(variant) || safeImage(options.image) || !spec && !config.icon && safeImage(picture);
  if (!url) return stateIcon(hass, entityId2, config);
  const columns = Math.min(16, Math.max(1, Math.trunc(Number(options.columns)) || 1));
  const rows = Math.min(16, Math.max(1, Math.trunc(Number(options.rows)) || 1));
  const selected = dark ? options.index_dark ?? options.index : options.index;
  const index = Number(selected ?? 0);
  const sprite = !media && (columns > 1 || rows > 1);
  if (sprite && (!Number.isInteger(index) || index < 0 || index >= rows * columns || selected === "")) {
    const empty = document.createElement("span");
    empty.dataset.artwork = "empty";
    empty.setAttribute("aria-hidden", "true");
    return empty;
  }
  const img = document.createElement("img");
  img.alt = "";
  img.draggable = false;
  img.decoding = "async";
  const frame = document.createElement("span");
  frame.dataset.artwork = sprite ? "atlas" : "image";
  frame.setAttribute("aria-hidden", "true");
  frame.style.cssText = "display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none";
  img.addEventListener("error", () => frame.replaceChildren(stateIcon(hass, entityId2, config)), { once: true });
  if (sprite) {
    const offset = (v, count) => count === 1 ? 0 : Math.max(-50, Math.min(50, Number(v) || 0));
    img.style.cssText = "position:absolute;max-width:none;max-height:none;object-fit:fill";
    Object.assign(img.style, {
      width: columns * 100 + "%",
      height: rows * 100 + "%",
      left: -(index % columns * 100 + offset(dark ? options.offset_x_dark ?? options.offset_x : options.offset_x, columns)) + "%",
      top: -(Math.floor(index / columns) * 100 + offset(dark ? options.offset_y_dark ?? options.offset_y : options.offset_y, rows)) + "%"
    });
  } else {
    img.style.cssText = "width:100%;height:100%;object-fit:contain;display:block";
  }
  img.src = url;
  frame.append(img);
  return frame;
}
function runAction(hass, host, entityId2, action = { action: "more-info" }) {
  const value = typeof action === "string" ? { action } : action;
  if (!value || value.action === "none") return;
  host.dispatchEvent(new CustomEvent("hass-action", {
    detail: { config: { entity: entityId2, tap_action: value }, action: "tap" },
    bubbles: true,
    composed: true
  }));
}
var bindings = /* @__PURE__ */ new WeakMap();
function bindActions(element, hass, host, entityId2, config = {}) {
  const prev = bindings.get(element);
  if (prev) {
    Object.assign(prev, { hass, host, entityId: entityId2, config });
    return;
  }
  const ctx = { hass, host, entityId: entityId2, config };
  bindings.set(element, ctx);
  let holdTimer, tapTimer, press, held = false, dragged = false;
  const enabled = (name) => {
    const action = ctx.config[name + "_action"];
    return action && action !== "none" && action.action !== "none";
  };
  const fire = (name) => {
    if (element.isConnected) runAction(ctx.hass, ctx.host, ctx.entityId, ctx.config[name + "_action"]);
  };
  const childControl = (event) => {
    for (const el of event.composedPath()) {
      if (el === element) break;
      if (el?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]") || bindings.has(el)) return true;
    }
    return false;
  };
  const stop = () => {
    clearTimeout(holdTimer);
    press = null;
  };
  element.addEventListener("pointerdown", (e) => {
    if (childControl(e) || e.button !== 0 || e.isPrimary === false) return;
    stop();
    dragged = held = false;
    press = [e.clientX, e.clientY];
    if (enabled("hold")) holdTimer = setTimeout(() => {
      clearTimeout(tapTimer);
      tapTimer = null;
      held = true;
      fire("hold");
    }, 500);
  });
  element.addEventListener("pointermove", (e) => {
    if (press && Math.hypot(e.clientX - press[0], e.clientY - press[1]) > 8) {
      dragged = true;
      stop();
    }
  });
  for (const event of ["pointercancel", "pointerleave"]) element.addEventListener(event, () => {
    if (press) dragged = true;
    stop();
  });
  element.addEventListener("pointerup", stop);
  element.addEventListener("contextmenu", (e) => {
    if (!childControl(e) && enabled("hold")) e.preventDefault();
  });
  element.addEventListener("click", (e) => {
    if (childControl(e)) return;
    e.stopPropagation();
    if (held || dragged) {
      held = dragged = false;
      return;
    }
    if (!enabled("double_tap") || e.detail === 0) {
      fire("tap");
      return;
    }
    if (tapTimer != null) {
      clearTimeout(tapTimer);
      tapTimer = null;
      fire("double_tap");
    } else tapTimer = setTimeout(() => {
      tapTimer = null;
      fire("tap");
    }, 260);
  });
  if (element.tagName !== "BUTTON" && element.tagName !== "A") {
    if (!element.hasAttribute("role")) element.setAttribute("role", "button");
    if (!element.hasAttribute("tabindex")) element.tabIndex = 0;
    element.addEventListener("keydown", (e) => {
      if (!childControl(e) && !e.repeat && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        e.stopPropagation();
        fire("tap");
      }
    });
  }
}

// src/value.js
var entityId = /^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;
function stateParts(hass, id, attribute) {
  const state = hass.states?.[id];
  const raw = attribute ? state?.attributes?.[attribute] : state?.state;
  const numeric2 = numericValue(raw) !== null;
  const text2 = String(formatState(hass, id, attribute) ?? "—");
  const unit = numeric2 && !attribute ? String(state?.attributes?.unit_of_measurement ?? "") : "";
  const value = unit && text2.endsWith(unit) ? text2.slice(0, -unit.length).trimEnd() : text2;
  const combined = unit && !text2.endsWith(unit) ? `${text2} ${unit}` : text2;
  return { value, unit, text: combined, numeric: numeric2 };
}
function readSecondary(hass, secondary, defaultEntity) {
  if (secondary == null) return { text: "", entity: void 0 };
  if (typeof secondary !== "object") {
    const value = String(secondary);
    return entityId.test(value) ? { text: stateParts(hass, value).text, entity: value } : { text: value };
  }
  const entity = secondary.entity || defaultEntity;
  let text2 = secondary.text == null ? stateParts(hass, entity, secondary.attribute).text : String(secondary.text);
  if (secondary.name) text2 = `${secondary.name} · ${text2}`;
  return { text: `${secondary.prefix ?? ""}${text2}${secondary.suffix ?? ""}`, entity };
}

// src/compact-controls.js
var toggles = /* @__PURE__ */ new Set(["switch", "light", "fan", "input_boolean", "automation", "humidifier", "siren"]);
var nativeControls = { number: "number", input_number: "number", climate: "climate", cover: "cover", media_player: "media", select: "select", input_select: "select" };
function controlKind(config) {
  const domain = config.entity?.split(".")[0];
  const kind = nativeControls[domain] || (toggles.has(domain) ? "toggle" : "none");
  if (config.controls === false || config.controls === "none") return "none";
  if (!config.controls || ["auto", "native"].includes(config.controls)) return kind;
  return config.controls === kind ? kind : "none";
}
function adjustment(entity, climate = false, temperatureUnit = "°C") {
  const attrs = entity?.attributes || {};
  if (climate && !supportsSingleTarget(entity)) return null;
  const value = numericValue(climate ? attrs.temperature : entity?.state);
  const min = numericValue(climate ? attrs.min_temp : attrs.min);
  const max = numericValue(climate ? attrs.max_temp : attrs.max);
  const step = numericValue(climate ? attrs.target_temp_step ?? (temperatureUnit === "°F" ? 1 : 0.5) : attrs.step);
  if ([value, min, max, step].includes(null) || step <= 0 || min > max || ["unavailable", "unknown"].includes(entity?.state)) return null;
  const next = (direction) => Math.min(max, Math.max(min, Number((value + direction * step).toFixed(10))));
  return { value, down: next(-1), up: next(1) };
}
function supportsSingleTarget(entity) {
  const features2 = entity?.attributes?.supported_features;
  if (features2 == null) return entity?.attributes?.temperature != null;
  if (!(features2 & 1)) return false;
  return !(entity?.state === "heat_cool" && features2 & 2);
}
function label(hass, french, english) {
  return (hass.locale?.language || hass.language || "").startsWith("fr") ? french : english;
}
function named(control, text2) {
  control.setAttribute("aria-label", text2);
  control.title = text2;
}
function button(parent, className = "control") {
  const element = document.createElement("button");
  element.type = "button";
  element.className = className;
  parent.append(element);
  return element;
}
function hasFeature(entity, mask) {
  return !!((entity?.attributes?.supported_features || 0) & mask);
}
function mountControls(parent, config, host) {
  const entityId2 = config.entity;
  const domain = entityId2?.split(".")[0];
  const kind = controlKind(config);
  const refreshers = [];
  let hass, entity, unavailable, pending, slots;
  const details2 = () => runAction(hass, host, entityId2, { action: "more-info" });
  const call = (service, data = {}) => runAction(hass, host, entityId2, {
    action: "perform-action",
    perform_action: `${domain}.${service}`,
    target: { entity_id: entityId2 },
    data
  });
  const refresh = (next) => {
    hass = next;
    entity = hass.states?.[entityId2];
    unavailable = !entity || ["unknown", "unavailable"].includes(entity.state);
    for (const update of refreshers) update();
    parent.hidden = ![...parent.children].some((child) => !child.hidden);
  };
  function tool(icon, fr, en, click, enabled, visible) {
    const control = button(parent);
    control.append(createIcon(icon));
    control.addEventListener("click", click);
    refreshers.push(() => {
      named(control, label(hass, fr, en));
      control.hidden = visible ? !visible() : false;
      control.disabled = unavailable || (enabled ? !enabled() : false);
    });
    return control;
  }
  if (kind === "toggle") {
    const control = button(parent, "switch");
    control.setAttribute("role", "switch");
    control.addEventListener("click", () => runAction(hass, host, entityId2, { action: "toggle" }));
    refreshers.push(() => {
      named(control, entity?.attributes?.friendly_name || config.name || entityId2);
      control.setAttribute("aria-checked", String(entity?.state === "on"));
      control.disabled = unavailable;
    });
  } else if (["number", "climate"].includes(kind)) {
    let change = function(target) {
      if (pending || !slots || slots[target] === slots.value) return;
      pending = { before: slots.value, timer: setTimeout(() => {
        pending = void 0;
        refresh(hass);
      }, 5e3) };
      const value = slots[target];
      refresh(hass);
      call(climate ? "set_temperature" : "set_value", climate ? { temperature: value } : { value });
    };
    const climate = kind === "climate";
    const unit = () => climate ? hass.config?.unit_system?.temperature || "°C" : entity?.attributes?.unit_of_measurement;
    refreshers.push(() => {
      slots = adjustment(entity, climate, unit());
      if (pending && pending.before !== slots?.value) {
        clearTimeout(pending.timer);
        pending = void 0;
      }
    });
    const showTarget = () => !climate || supportsSingleTarget(entity);
    tool("mdi:minus", "Diminuer", "Decrease", () => change("down"), () => slots && slots.down !== slots.value && !pending, showTarget);
    const middle = button(parent);
    middle.addEventListener("click", details2);
    refreshers.push(() => {
      middle.hidden = !showTarget();
      const value = slots?.value;
      middle.textContent = value == null ? "—" : `${new Intl.NumberFormat(hass.locale?.language || hass.language, { maximumFractionDigits: 10 }).format(value)}${unit() ? ` ${unit()}` : ""}`;
      named(middle, `${label(hass, "Détails", "Details")} · ${middle.textContent}`);
    });
    tool("mdi:plus", "Augmenter", "Increase", () => change("up"), () => slots && slots.up !== slots.value && !pending, showTarget);
  } else if (kind === "cover") {
    let canMove = function(open) {
      if (entity?.attributes?.assumed_state) return true;
      const position = numericValue(entity?.attributes?.current_position);
      if (open) return entity?.state !== "opening" && (position === null ? entity?.state !== "open" : position < 100);
      return entity?.state !== "closing" && (position === null ? entity?.state !== "closed" : position > 0);
    };
    const support = (mask) => hasFeature(entity, mask);
    tool("mdi:chevron-up", "Ouvrir", "Open", () => call("open_cover"), () => canMove(true), () => support(1));
    tool("mdi:stop", "Arrêter", "Stop", () => call("stop_cover"), null, () => support(8));
    tool("mdi:chevron-down", "Fermer", "Close", () => call("close_cover"), () => canMove(false), () => support(2));
  } else if (kind === "media") {
    const playing = () => entity?.state === "playing";
    const off = () => ["off", "standby"].includes(entity?.state);
    const hide = config.hide || {};
    const power = () => off() ? "turn_on" : "turn_off";
    tool("mdi:power", "Marche / arrêt", "Power", () => call(power()), null, () => !hide.power_button && hasFeature(entity, off() ? 128 : 256));
    tool("mdi:skip-previous", "Précédent", "Previous", () => call("media_previous_track"), () => !off(), () => !hide.previous_button && hasFeature(entity, 16));
    tool("mdi:skip-next", "Suivant", "Next", () => call("media_next_track"), () => !off(), () => !hide.next_button && hasFeature(entity, 32));
    const playbackService = () => playing() ? hasFeature(entity, 1) ? "media_pause" : "media_stop" : "media_play";
    const play = tool("mdi:play", "Lecture", "Play", () => call(playbackService()), () => !off(), () => !hide.play_pause_button && hasFeature(entity, playing() ? 1 | 4096 : 16384));
    refreshers.push(() => {
      const service = playbackService();
      const glyph = { media_pause: "pause", media_stop: "stop", media_play: "play" }[service];
      play.firstChild.icon = `mdi:${glyph}`;
      const caption = service === "media_stop" ? label(hass, "Arrêter", "Stop") : playing() ? "Pause" : label(hass, "Lecture", "Play");
      named(play, caption);
    });
    const mute = tool("mdi:volume-high", "Couper le son", "Mute", () => call("volume_mute", { is_volume_muted: !entity?.attributes?.is_volume_muted }), () => !off(), () => !hide.volume_button && hasFeature(entity, 8));
    refreshers.push(() => {
      const muted = entity?.attributes?.is_volume_muted === true;
      mute.firstChild.icon = muted ? "mdi:volume-off" : "mdi:volume-high";
      mute.setAttribute("aria-pressed", String(muted));
      if (muted) named(mute, label(hass, "Rétablir le son", "Unmute"));
    });
    const stepVolume = () => !hide.volume_button && hasFeature(entity, 1024) && !hasFeature(entity, 4);
    tool("mdi:volume-minus", "Baisser le volume", "Volume down", () => call("volume_down"), () => !off(), stepVolume);
    tool("mdi:volume-plus", "Monter le volume", "Volume up", () => call("volume_up"), () => !off(), stepVolume);
    const volume = document.createElement("input");
    volume.type = "range";
    volume.min = "0";
    volume.max = "100";
    volume.step = "1";
    parent.append(volume);
    volume.addEventListener("change", () => call("volume_set", { volume_level: Number(volume.value) / 100 }));
    refreshers.push(() => {
      const level = numericValue(entity?.attributes?.volume_level);
      volume.hidden = hide.volume_button === true || !hasFeature(entity, 4);
      volume.disabled = unavailable || off() || level === null;
      if (!volume.matches(":active")) volume.value = String(Math.round((level ?? 0) * 100));
      named(volume, "Volume");
      volume.setAttribute("aria-valuetext", `${volume.value} %`);
    });
  } else if (kind === "select") {
    const select = document.createElement("select");
    parent.append(select);
    select.addEventListener("change", () => call("select_option", { option: select.value }));
    let lastOptions;
    refreshers.push(() => {
      const options = entity?.attributes?.options || [];
      const signature = JSON.stringify(options);
      if (signature !== lastOptions) {
        select.replaceChildren(...options.map((name) => new Option(name, name)));
        lastOptions = signature;
      }
      named(select, config.name || entity?.attributes?.friendly_name || entityId2);
      select.value = entity?.state ?? "";
      select.disabled = unavailable || !options.length;
    });
  }
  return { update: refresh, dispose() {
    clearTimeout(pending?.timer);
  } };
}

// src/compact-styles.js
var compactStyles = `
:host { display:block; min-width:0; container-type:inline-size; }
* { box-sizing:border-box; }
[hidden] { display:none !important; }
ha-card {
  --radius:var(--signature-card-border-radius,22px);
  --surface:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));
  --command:var(--signature-control-background,color-mix(in srgb,var(--primary-text-color,#202124) 5%,var(--surface)));
  --pill:max(0px,calc(var(--radius) - 10px));
  display:flex; flex-wrap:wrap; align-items:center; gap:4px; position:relative; isolation:isolate;
  min-width:0; min-height:56px; padding:5px 9px; border-radius:var(--radius);
  background:var(--surface); color:var(--primary-text-color,#202124);
  border:1px solid var(--signature-card-border-color,color-mix(in srgb,currentColor 5%,transparent));
  box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0 / 6%)));
  font-family:var(--signature-font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif);
  font-size:var(--signature-name-font-size,14px);
}
ha-card.tinted { background:color-mix(in srgb,var(--accent) 16%,var(--surface)); }
.gauge { position:absolute; inset:0; border-radius:inherit; overflow:hidden; pointer-events:none; z-index:-1; }
.gauge::before { content:''; display:block; height:100%; width:var(--fill,0%); background:color-mix(in srgb,var(--accent) var(--signature-fill-tint,16%),transparent); transition:width 1.5s ease-in-out; }
@media(prefers-reduced-motion:reduce) { .gauge::before { transition:none; } }
button,select,input { font:inherit; color:inherit; }
button { appearance:none; border:0; border-radius:var(--pill); background:transparent; padding:0; cursor:pointer; }
button:disabled,select:disabled,input:disabled { opacity:.4; cursor:default; }
button:focus-visible,select:focus-visible,input:focus-visible { outline:2px solid var(--primary-color,#2196f3); outline-offset:-2px; }
.main { position:absolute; inset:0; width:100%; border-radius:inherit; z-index:0; }
@media (hover:hover) { .no-hover .main:hover { background:transparent; } ha-card:not(.no-hover) .main:hover { background:color-mix(in srgb,currentColor calc(var(--signature-card-hover-opacity,.03)*100%),transparent); } }
.identity { display:flex; align-items:center; flex:1 1 4em; min-width:0; gap:10px; pointer-events:none; }
.icon-box { flex:0 0 auto; position:relative; }
.icon { display:grid; place-items:center; width:36px; height:36px; border-radius:var(--signature-icon-border-radius,12px); overflow:hidden; --mdc-icon-size:22px; }
.icon img { width:100%; height:100%; object-fit:contain; }
.words { flex:auto; display:flex; flex-direction:column; align-items:flex-start; min-width:0; }
.name,.secondary,.value { max-width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.name { font-weight:var(--signature-font-weight-semibold,600); letter-spacing:-.2px; line-height:1.15; }
.name.two-lines { display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2; white-space:normal; }
.secondary { color:var(--secondary-text-color,#777); font-size:var(--signature-secondary-font-size,13px); line-height:1.25; text-align:start; }
.secondary.action { position:relative; pointer-events:auto; }
.secondary.multiline { white-space:normal; }
.value { position:relative; display:inline-flex; gap:4px; align-items:baseline; font-size:var(--signature-compact-value-font-size,20px); font-weight:var(--signature-font-weight-medium,500); line-height:1.1; font-variant-numeric:tabular-nums; min-width:0; }
.value .reading { overflow:hidden; text-overflow:ellipsis; }
.value.textual { font-size:16px; font-weight:400; color:var(--secondary-text-color,#777); }
.tinted .value.textual { color:var(--accent); }
.unit { color:var(--secondary-text-color,#777); font-size:var(--signature-secondary-font-size,13px); font-weight:400; }
.value.button { position:relative; height:36px; align-items:center; padding:0 10px; background:var(--command); font-size:14px; cursor:pointer; }
.value.button .unit { font-size:12px; }
.value.flat { background:transparent; padding-inline:4px; }
.controls,.subs { position:relative; display:flex; flex-wrap:wrap; align-items:center; justify-content:flex-end; max-width:100%; gap:4px; margin-inline-start:auto; }
.subs { gap:8px; }
.control,.sub,select { display:inline-flex; align-items:center; justify-content:center; gap:4px; min-width:36px; min-height:36px; max-width:100%; border:0; background:var(--command); border-radius:var(--pill); padding-inline:6px; }
.control ha-icon,.sub ha-icon { --mdc-icon-size:18px; }
.sub { white-space:nowrap; overflow:hidden; }
.sub.flat { background:transparent; padding-inline:var(--flat-padding,4px); }
.switch { width:52px; min-width:52px; height:34px; background:transparent; display:grid; place-items:center; }
.switch::before,.switch::after { content:''; grid-area:1/1; }
.switch::before { width:48px; height:28px; border-radius:20px; background:color-mix(in srgb,currentColor 24%,var(--surface)); }
.switch::after { background:var(--signature-switch-thumb-color,#fff); height:22px; width:22px; border-radius:50%; transform:translateX(-10px); box-shadow:0 1px 3px #0003; }
.switch[aria-checked=true]::before { background:var(--accent); }
.switch[aria-checked=true]::after { transform:translateX(10px); }
/* Keep the reference 128 × 44 control lane in a half-width dashboard tile. */
ha-card:is([data-control-kind=number],[data-control-kind=climate],[data-control-kind=cover]):has(.subs[hidden]) { flex-wrap:nowrap }
ha-card:is([data-control-kind=number],[data-control-kind=climate],[data-control-kind=cover]) .controls {
  gap:0; flex-wrap:nowrap; justify-content:space-between; flex:0 0 min(128px,calc(100% - 34px)); height:44px;
}
ha-card:is([data-control-kind=number],[data-control-kind=climate],[data-control-kind=cover]) .control {
  flex:0 1 38px; min-width:0; height:44px; padding-inline:2px; background:transparent;
}
ha-card:is([data-control-kind=number],[data-control-kind=climate]) .control:nth-child(2) {
  flex:1 1 48px; font-size:var(--signature-caption-font-size,12px); font-weight:var(--signature-font-weight-semibold,600); white-space:nowrap;
}
ha-card[data-control-kind=media]:has(.subs[hidden]) .identity { flex-basis:3em }
@container(max-width:220px) {
  ha-card:is([data-control-kind=number],[data-control-kind=climate],[data-control-kind=cover],[data-control-kind=media]):has(.subs[hidden]) .icon-box:not(:has(.signature-alert-badge,.mode-badge)) { display:none }
}
input[type=range] { width:clamp(50px,15vw,80px); margin:0; accent-color:var(--accent); }
.mode-badge { position:absolute; z-index:2; inset-inline-start:-4px; bottom:-4px; width:14px; height:14px; background:var(--surface); color:var(--primary-text-color); border:1px solid currentColor; border-radius:50%; font-size:10px; font-weight:700; pointer-events:auto; }
.mode-badge::after { content:''; position:absolute; inset:-15px; border-radius:50%; }
`;

// src/visibility.js
function stateValues(hass, value) {
  const values = Array.isArray(value) ? value : [value];
  return values.flatMap((entry) => {
    const linkedState = typeof entry === "string" && hass.states?.[entry];
    return linkedState ? [entry, linkedState.state] : [entry];
  });
}
function numeric(hass, value) {
  const raw = hass.states?.[value]?.state ?? value;
  if (typeof raw !== "number" && typeof raw !== "string" || String(raw).trim() === "") return NaN;
  return Number(raw);
}
var localTypes = /* @__PURE__ */ new Set(["state", "numeric_state", "and", "or", "not", "user", "screen", "location", "view_columns"]);
function isServerCondition(rule) {
  return typeof rule?.condition === "string" && (!localTypes.has(rule.condition) || rule.condition === "numeric_state" && typeof rule.value_template === "string");
}
function serverCondition(rule, defaultEntity) {
  if (rule.condition === "time" && Array.isArray(rule.weekdays)) {
    const { weekdays, ...condition } = rule;
    if (weekdays.length) condition.weekday = weekdays;
    return condition;
  }
  if (rule.condition !== "numeric_state" || typeof rule.value_template !== "string") return rule;
  const { entity, entity_id, value_template, ...options } = rule;
  const ids = entity_id ?? entity ?? defaultEntity;
  const value = rule.attribute ? "state.attributes.get(" + JSON.stringify(rule.attribute) + ")" : "state.state";
  const template = "{% set value = " + value + " %}{% set entity_id = state.entity_id %}" + value_template;
  const forEntity = (id) => ({ ...options, entity_id: id, value_template: template });
  return Array.isArray(ids) ? { condition: "or", conditions: ids.map(forEntity) } : forEntity(ids);
}
function everyResult(results) {
  return results.includes(false) ? false : results.includes(void 0) ? void 0 : true;
}
function someResult(results) {
  return results.includes(true) ? true : results.includes(void 0) ? void 0 : false;
}
function evaluate(hass, rule, defaultEntity, remote) {
  if (!rule || typeof rule !== "object") return void 0;
  if (rule.enabled === false) return true;
  const type = rule.condition ?? "state";
  if (isServerCondition(rule)) return remote?.(rule);
  if (["and", "or", "not"].includes(type)) {
    if (!Array.isArray(rule.conditions)) return void 0;
    const values = rule.conditions.filter((child) => child?.enabled !== false).map((child) => evaluate(hass, child, defaultEntity, remote));
    if (type === "and") return everyResult(values);
    const any = someResult(values);
    return type === "not" && any !== void 0 ? !any : any;
  }
  if (type === "view_columns") return true;
  if (type === "user") return Array.isArray(rule.users) && rule.users.includes(hass.user?.id);
  if (type === "screen") return typeof rule.media_query === "string" && !!globalThis.matchMedia?.(rule.media_query).matches;
  if (type === "location") {
    const userId = hass.user?.id;
    const person = userId && Object.values(hass.states ?? {}).find((s) => s.entity_id?.startsWith("person.") && s.attributes?.user_id === userId);
    return !!person && Array.isArray(rule.locations) && rule.locations.includes(person.state);
  }
  const ids = rule.entity ?? rule.entity_id ?? defaultEntity;
  if (type === "state") {
    if (typeof ids !== "string") return void 0;
    const entity = hass.states?.[ids];
    const actual = entity && rule.attribute ? entity.attributes?.[rule.attribute] : entity?.state ?? "unavailable";
    if (rule.state == null && rule.state_not == null) return void 0;
    const matches = stateValues(hass, rule.state ?? rule.state_not).some((target) => actual != null && target != null && String(actual) === String(target));
    return rule.state != null ? matches : !matches;
  }
  if (type === "numeric_state") {
    if (rule.above == null && rule.below == null) return void 0;
    const below = rule.below == null ? Infinity : numeric(hass, rule.below);
    const above = rule.above == null ? -Infinity : numeric(hass, rule.above);
    return (Array.isArray(ids) ? ids : [ids]).some((id) => {
      const entity = hass.states?.[id];
      const actual = numeric(hass, rule.attribute ? entity?.attributes?.[rule.attribute] : entity?.state);
      return Number.isFinite(actual) && actual > above && actual < below;
    });
  }
  return void 0;
}
function matchesVisibility(hass, conditions, entityId2, remote) {
  if (conditions == null) return true;
  return Array.isArray(conditions) && conditions.every((rule) => evaluate(hass, rule, entityId2, remote) === true);
}

// src/compact.js
var views = /* @__PURE__ */ new WeakMap();
var moreInfo = { action: "more-info" };
var noAction = { action: "none" };
var activeIconStates = /* @__PURE__ */ new Set([
  "on",
  "open",
  "opening",
  "closing",
  "cleaning",
  "true",
  "home",
  "playing",
  "locked",
  "unlocked",
  "occupied",
  "available",
  "running",
  "active",
  "connected",
  "online",
  "mowing",
  "edgecut",
  "starting",
  "heat",
  "cool",
  "dry",
  "heat_cool",
  "fan_only",
  "auto",
  "alarm",
  "error"
]);
function compactIconOptions(config, entity, kind) {
  if (typeof config.icon_color === "string" && config.icon_color.trim()) return config;
  if (kind === "media") return config;
  if (kind === "climate") {
    const activity = { heating: "orange", preheating: "orange", cooling: "blue" }[entity?.attributes?.hvac_action];
    return { ...config, icon_color: activity || (entity?.state === "off" ? "var(--secondary-text-color)" : config.color) };
  }
  const state = entity?.state ?? "";
  const reading = /\d/.test(state) || String(entity?.attributes?.unit_of_measurement ?? "").includes("°");
  return !reading && activeIconStates.has(state) ? config : { ...config, icon_color: "var(--primary-text-color, #202124)" };
}
function fillPercentage(hass, config) {
  const { fill, entity } = config;
  if (!fill || fill.enabled === false || !["none", "toggle"].includes(controlKind(config))) return null;
  const source = hass.states?.[entity];
  const current = numericValue(source?.state);
  const reference = fill.reference_entity && hass.states?.[fill.reference_entity];
  const max = numericValue(fill.reference_entity ? reference?.state : fill.max);
  if (fill.reference_entity && (source?.attributes?.unit_of_measurement ?? "") !== (reference?.attributes?.unit_of_measurement ?? "")) return null;
  if (current === null || max === null || max <= 0) return null;
  return Math.min(100, Math.max(0, current / max * 100));
}
function node(type, className, parent) {
  const element = document.createElement(type);
  if (className) element.className = className;
  if (type === "button") element.type = "button";
  parent?.append(element);
  return element;
}
function setText(element, text2) {
  if (element.textContent !== text2) element.textContent = text2;
}
function secondaryText(element, text2, bold) {
  if (!bold || !text2.includes("**")) {
    setText(element, text2);
    return;
  }
  if (element.dataset.boldText === text2 && element.querySelector("strong")) return;
  element.dataset.boldText = text2;
  const parts = text2.split(/(\*\*[^*]+\*\*)/g);
  element.replaceChildren(...parts.map((part) => {
    if (!part.startsWith("**") || !part.endsWith("**")) return document.createTextNode(part);
    const strong = node("strong");
    strong.textContent = part.slice(2, -2);
    return strong;
  }));
}
function subOptions(config) {
  const source = config.sub_buttons ?? config.sub_button;
  const list = Array.isArray(source) ? source : [...source?.main || [], ...source?.bottom || []];
  const flattened = list.flatMap((item) => Array.isArray(item?.buttons) ? item.buttons : [item]);
  return flattened.filter(Boolean).map((item, index) => {
    const options = typeof item === "string" ? { entity: item } : item;
    const style = config.sub_button_styles?.[options.css_class] ?? config.sub_button_styles?.[index + 1];
    return { ...options, ...style };
  });
}
function mountSub(parent, iconBox, opts, host, config) {
  const id = opts.entity || config.entity;
  const mode = opts.type === "mode_badge" && config.show_icon !== false;
  const toggle = opts.type === "switch" || opts.type === "toggle";
  const sub = node("button", mode ? "mode-badge" : toggle ? "switch" : "sub", mode ? iconBox : parent);
  const graphic = !toggle && !mode && (opts.icon || opts.show_icon === true || !opts.show_state && !opts.name) ? node("span", "sub-icon", sub) : null;
  const caption = !toggle ? node("span", "", sub) : null;
  let lastIcon;
  sub.classList.toggle("flat", !!opts && (opts.show_background === false || opts.color_thresholds?.background === false));
  if (toggle) sub.setAttribute("role", "switch");
  return (hass) => {
    sub.hidden = !matchesVisibility(hass, opts.visibility ?? opts.conditions, id);
    if (sub.hidden) return;
    const entity = hass.states?.[id];
    const parts = stateParts(hass, id, opts.attribute);
    let name = opts.name ?? (opts.show_name || mode ? entity?.attributes?.friendly_name : "");
    if (mode && !opts.name) name = entity?.state === "on" ? "Auto" : entity?.state === "off" ? (hass.language || "").startsWith("fr") ? "Manuel" : "Manual" : "—";
    const showState = opts.show_state ?? (!graphic && !name && !toggle);
    const text2 = [opts.show_name === false ? "" : name, showState ? parts.text : ""].filter(Boolean).join(" ");
    const label2 = String(text2 || name || entity?.attributes?.friendly_name || id || "—");
    sub.setAttribute("aria-label", label2);
    sub.title = label2;
    if (caption) setText(caption, mode ? label2.charAt(0) : text2);
    if (toggle) sub.setAttribute("aria-checked", String(entity?.state === "on" || entity?.state === "locked"));
    if (graphic) {
      const current = opts.icon || entity?.attributes?.icon;
      if (!graphic.firstChild || current !== lastIcon) {
        graphic.replaceChildren(current ? createIcon(current) : createArtwork(hass, id, {}));
        lastIcon = current;
      }
      if (graphic.firstChild?.localName === "ha-state-icon") {
        graphic.firstChild.hass = hass;
        graphic.firstChild.stateObj = entity;
      }
      if (opts.color || opts.icon_color || opts.color_thresholds) {
        applyIndicatorStyle(graphic, { ...opts, show_background: false }, hass, id);
        if (opts.color_thresholds && opts.color_thresholds.background !== false && opts.show_background !== false) {
          sub.style.backgroundColor = `color-mix(in srgb, ${graphic.style.color} 16%, var(--surface))`;
        }
      }
    }
    if (mode && opts.background) sub.style.backgroundColor = resolveAccent(opts.background, "");
    if (mode && opts.color) sub.style.color = resolveAccent(opts.color, "");
    const action = toggle || mode ? { action: "toggle" } : id ? moreInfo : noAction;
    bindActions(sub, hass, host, id, { ...opts, tap_action: opts.tap_action ?? action });
  };
}
function mount(root, config) {
  const style = node("style");
  style.textContent = compactStyles;
  const card = node("ha-card");
  root.replaceChildren(style, card);
  const gauge = node("div", "gauge", card);
  const main = node("button", "main", card);
  const identity = node("div", "identity", card);
  const iconBox = node("span", "icon-box", identity);
  const artwork = node("span", "icon", iconBox);
  const words2 = node("span", "words", identity);
  const name = node("span", "name", words2);
  const secondary = node("button", "secondary", words2);
  const isPill = config.value_style === "button" && !!config.entity;
  const value = node(config.entity ? "button" : "span", "value", card);
  const reading = node("span", "reading", value);
  const unit = node("span", "unit", value);
  const subs = node("div", "subs", card);
  const controls = node("div", "controls", card);
  if (config.sub_buttons_position === "end") card.append(subs);
  const native = mountControls(controls, config, root.host);
  const subUpdates = subOptions(config).map((opts) => mountSub(subs, iconBox, opts, root.host, config));
  const ids = collectEntityIds(config);
  let lastArt, badge;
  function update(hass) {
    const id = config.entity, entity = hass.states?.[id];
    const kind = controlKind(config);
    const valueMode = config.compact_mode === "value";
    const primary = config.name ?? entity?.attributes?.friendly_name ?? id ?? "—";
    const hasAction = !!id || [config.tap_action, config.hold_action, config.double_tap_action].some(Boolean);
    const action = config.tap_action ?? (id ? moreInfo : noAction);
    main.hidden = !hasAction;
    main.setAttribute("aria-label", String(primary));
    bindActions(main, hass, root.host, id, { ...config, tap_action: action });
    card.style.setProperty("--accent", resolveAccent(config.color));
    card.dataset.controlKind = kind;
    card.classList.toggle("no-hover", config.hover === false);
    card.classList.toggle("tinted", String(config.color_background).toLowerCase() === "true");
    card.style.borderColor = resolveAccent(config.border_color, "");
    const padding = numericValue(config.flat_button_padding);
    if (padding !== null) card.style.setProperty("--flat-padding", `${Math.max(0, Math.min(8, padding))}px`);
    const percent = fillPercentage(hass, config);
    gauge.hidden = percent === null;
    if (percent !== null) card.style.setProperty("--fill", `${percent}%`);
    name.hidden = config.show_name === false;
    name.classList.toggle("two-lines", config.name_lines === 2 || !valueMode);
    setText(name, String(primary));
    let parts = stateParts(hass, id, config.attribute);
    if (config.state != null) {
      const custom = String(config.state);
      const match = custom.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);
      parts = { text: custom, value: match ? match[1].trim() : custom, unit: match?.[2] || "", numeric: numericValue(custom) !== null || !!match };
    }
    value.hidden = !valueMode || config.show_state === false || kind === "number" || kind === "climate" || !id && config.state == null;
    value.classList.toggle("button", isPill);
    value.classList.toggle("flat", config.value_background === false);
    value.classList.toggle("textual", !parts.numeric && !/^\d+:\d\d(:\d\d)?$/.test(parts.value));
    if (id) {
      bindActions(value, hass, root.host, id, { tap_action: moreInfo });
      value.setAttribute("aria-label", `${primary} · ${parts.text}`);
    }
    setText(reading, parts.value);
    setText(unit, parts.unit);
    unit.hidden = !parts.unit;
    const detail = readSecondary(hass, config.secondary, id);
    if (config.secondary == null && !valueMode && config.show_state !== false && (id || config.state != null)) {
      detail.text = kind === "media" && entity?.attributes?.media_title ? [entity.attributes.media_title, entity.attributes.media_artist].filter(Boolean).join(" · ") : parts.text;
    }
    secondary.hidden = !detail.text;
    secondary.classList.toggle("multiline", config.multiline === true);
    secondary.classList.toggle("action", !!detail.entity);
    secondary.tabIndex = detail.entity ? 0 : -1;
    if (detail.entity) bindActions(secondary, hass, root.host, detail.entity, { tap_action: moreInfo });
    secondaryText(secondary, detail.text, config.secondary_bold);
    const artworkKey2 = [!!entity, entity?.attributes?.entity_picture, entity?.attributes?.icon, hass.themes?.darkMode];
    if (!lastArt || artworkKey2.some((key, i) => key !== lastArt[i])) {
      artwork.replaceChildren(createArtwork(hass, id, config));
      lastArt = artworkKey2;
    }
    if (artwork.firstChild?.localName === "ha-state-icon") {
      artwork.firstChild.hass = hass;
      artwork.firstChild.stateObj = entity;
    }
    applyIndicatorStyle(artwork, compactIconOptions(config, entity, kind), hass, id);
    artwork.hidden = config.show_icon === false;
    badge?.remove();
    badge = makeAlertBadge(hass, config, ids);
    if (badge) {
      iconBox.append(badge);
      iconBox.style.minWidth = artwork.hidden ? "16px" : "";
    } else iconBox.style.minWidth = "";
    iconBox.hidden = artwork.hidden && !badge;
    for (const refreshSub of subUpdates) refreshSub(hass);
    subs.hidden = ![...subs.children].some((item) => !item.hidden);
    native.update(hass);
    applyAlertTint(card, hass, config, ids);
  }
  return { config, card, update, dispose: native.dispose };
}
function renderCompact(root, config, hass) {
  let view = views.get(root);
  if (!view || view.config !== config || view.card.parentNode !== root) {
    view?.dispose();
    view = mount(root, config);
    views.set(root, view);
  }
  view.update(hass);
}
function disposeCompact(root) {
  views.get(root)?.dispose();
  views.delete(root);
}

// src/square.js
var css = `
:host { display:block; min-width:0; height:100% }
* { box-sizing:border-box }
ha-card {
  --square-surface:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));
  display:block; position:relative; isolation:isolate; height:100%; min-height:120px;
  background:var(--square-surface); color:var(--primary-text-color);
  border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--primary-text-color) 5%,transparent));
  border-radius:var(--signature-card-border-radius,22px);
  box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0 / .035)));
  font-family:var(--signature-font-family,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif);
}
ha-card.tint { background:color-mix(in srgb,var(--dp-accent) 16%,var(--square-surface)) }
button { margin:0; padding:0; border:0; font:inherit; color:inherit; background:none; cursor:pointer; text-align:start; touch-action:manipulation }
button:focus-visible { outline:2px solid var(--primary-color,#03a9f4); outline-offset:-2px }
.surface { position:absolute; inset:0; width:100%; height:100%; border-radius:inherit }
@media (hover:hover) { .square:not(.no-hover) .surface:hover { background:color-mix(in srgb,currentColor calc(var(--signature-card-hover-opacity,.04) * 100%),transparent) } }
.body { position:absolute; inset:9px; display:grid; min-width:0; pointer-events:none; grid-template-columns:36px minmax(0,1fr);
  grid-template-rows:36px minmax(0,1fr) max(16px,calc(var(--signature-caption-font-size,12px) * 1.2)); gap:3px 10px }
.no-icon .body { inset-inline:11px }
.main-icon { grid-area:1/1; display:grid; position:relative; place-items:center; width:36px; height:36px;
  border-radius:var(--signature-icon-border-radius,12px); --mdc-icon-size:22px; --ha-icon-display:inline-flex }
.main-icon > img { width:100%; height:100%; object-fit:cover; border-radius:inherit }
.title { grid-area:1/2; align-self:center; letter-spacing:-.2px; font-size:calc(var(--signature-caption-font-size,12px) + 1px); font-weight:var(--signature-font-weight-medium,500); line-height:20px }
.no-icon .title { grid-column:1/-1; align-self:start }
.title,.value,.secondary { min-width:0; max-width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap }
.value { grid-area:2/1/3/-1; align-self:center; justify-self:start; width:fit-content; font-size:var(--signature-value-font-size,28px);
  font-weight:var(--signature-font-weight-medium,500); font-variant-numeric:tabular-nums; letter-spacing:-.7px; line-height:1.1 }
.unit { margin-inline-start:4px; font-size:var(--signature-value-unit-font-size,16px); font-weight:var(--signature-font-weight-normal,400); letter-spacing:0; color:var(--secondary-text-color) }
.unit:empty { display:none }
.footer { grid-area:3/1/4/-1; display:flex; align-items:center; justify-content:space-between; min-width:0; gap:4px }
.secondary { flex:1 1 auto; font-size:var(--signature-caption-font-size,12px); color:var(--secondary-text-color);
  font-weight:var(--signature-font-weight-normal,400); line-height:max(16px,calc(var(--signature-caption-font-size,12px) * 1.2)) }
.secondary strong { font-weight:var(--signature-font-weight-semibold,600); color:var(--primary-text-color) }
.body button { pointer-events:auto }
.center-value .value { grid-row:2/4 }
.multiline :is(.value,.secondary) { white-space:pre-line; overflow-wrap:anywhere }
.illustrated .body { grid-template-columns:minmax(0,max-content) minmax(0,1fr); column-gap:0 }
.illustrated .title { grid-area:1/1; }
.illustrated:not(.no-icon) .title { padding-inline-start:46px }
.illustrated .value { grid-area:2/1 }
.art { grid-area:1/2/3/3; justify-self:end; align-self:start; width:min(var(--signature-illustration-size,80px),100%); max-height:100%; aspect-ratio:1; position:relative; display:grid; place-items:center }
.art > :first-child { display:block; height:100%; width:100%; max-height:100%; max-width:100%; object-fit:contain }
.alert { position:absolute; inset-block-start:5px; inset-inline-end:5px; z-index:2; pointer-events:none }
.alert.on-icon { inset-inline-start:45px; inset-inline-end:auto; inset-block-start:10px }
.buttons { display:flex; align-items:center; gap:4px; max-width:100%; min-width:0; pointer-events:auto; margin-inline-start:auto }
.has-buttons:has(.measure) .title { padding-inline-end:36px }
.buttons:not(.measure):not(.corner) { overflow-x:auto; scrollbar-width:none }
.buttons::-webkit-scrollbar { display:none }
.sub { position:relative; flex:none; display:inline-flex; gap:4px; align-items:center; justify-content:center; padding:0 7px; min-width:28px; height:28px;
  border-radius:var(--signature-control-border-radius,14px); font-size:var(--signature-caption-font-size,12px); --mdc-icon-size:16px }
.sub ha-state-icon { display:inline-flex }
.sub.switch { width:48px; height:28px; background:var(--divider-color) }
.sub.switch::after { content:""; position:absolute; inset-block-start:3px; inset-inline-start:3px; width:22px; height:22px; border-radius:50%; background:var(--primary-background-color,#fff) }
.sub.switch[aria-checked=true]::after { inset-inline-start:23px }
.corner { position:absolute; inset:auto 0 0 auto }
.corner .sub { width:24px; min-width:24px; height:24px; padding:0; border-radius:50% }
.has-corner .secondary { max-width:calc(100% - 32px) }
.measure { display:contents }
.measure .sub[data-position="1"] { position:absolute; inset-inline-end:0; inset-block-start:0; width:34px; min-width:34px; height:34px; padding:0; border-radius:50%; --mdc-icon-size:20px }
.measure .sub[data-position="2"] { position:absolute; inset-inline-end:-5px; inset-block-end:-6px; height:24px; background:transparent!important; box-shadow:none!important }
.measure .sub:not([data-position="1"],[data-position="2"]) { position:relative; grid-row:3; justify-self:end }
.reserve-detail .body { padding-bottom:17px }
.auto { min-height:0; height:100% }
.auto .body { position:relative; inset:auto; padding:9px; grid-template-rows:36px auto auto }
.auto.no-icon .body { padding-inline:11px }
.auto .body:has(.secondary[hidden]):has(.buttons[hidden]) { grid-template-rows:36px auto }
[hidden] { display:none!important }
`;
var views2 = /* @__PURE__ */ new WeakMap();
function node2(tag, className) {
  const element = document.createElement(tag);
  element.className = className;
  if (tag === "button") element.type = "button";
  return element;
}
function viewFor(root) {
  const previous = views2.get(root);
  if (previous?.card.parentNode === root) return previous;
  const style = document.createElement("style");
  style.textContent = css;
  const card = node2("ha-card", "square");
  const surface2 = node2("button", "surface");
  const body = node2("div", "body");
  const icon = node2("span", "main-icon");
  const title = node2("div", "title");
  const value = node2("button", "value");
  const number = node2("span", "number");
  const unit = node2("span", "unit");
  value.append(number, unit);
  const secondary = node2("button", "secondary");
  const art = node2("span", "art");
  art.setAttribute("aria-hidden", "true");
  const footer = node2("div", "footer");
  const buttons = node2("div", "buttons");
  const alert = node2("span", "alert");
  footer.append(secondary, buttons);
  body.append(icon, title, value, art, footer);
  card.append(surface2, body, alert);
  root.replaceChildren(style, card);
  const result = { card, body, surface: surface2, icon, title, value, number, unit, secondary, art, buttons, alert, subViews: /* @__PURE__ */ new Map() };
  views2.set(root, result);
  return result;
}
function text(element, value) {
  const next = value == null ? "" : String(value);
  if (element.textContent !== next) element.textContent = next;
}
function secondaryText2(element, value, bold) {
  if (element._signatureText === value && element._signatureBold === bold) return;
  element._signatureText = value;
  element._signatureBold = bold;
  const parts = bold ? String(value).split(/(\*\*[^*\n]+\*\*)/g) : [String(value)];
  const result = parts.map((part, i) => {
    if (i % 2 === 0) return document.createTextNode(part);
    const strong = document.createElement("strong");
    strong.textContent = part.slice(2, -2);
    return strong;
  });
  element.replaceChildren(...result);
}
function setArtwork(wrapper, hass, entity, config) {
  const key = JSON.stringify([entity, config.icon, config.image, config.illustration, hass.themes?.darkMode, hass.states?.[entity]?.attributes?.entity_picture, hass.states?.[entity]?.attributes?.icon, !!hass.states?.[entity]]);
  if (wrapper._signatureArt !== key) {
    wrapper.replaceChildren(createArtwork(hass, entity, config));
    wrapper._signatureArt = key;
  }
  const image = wrapper.firstElementChild;
  if (image?.localName === "ha-state-icon") {
    image.hass = hass;
    image.stateObj = hass.states?.[entity];
  }
  return image;
}
function squareSubButtons(config) {
  const fields = config.sub_buttons;
  if (!Array.isArray(fields)) return [];
  return fields.map((item, index) => {
    const button2 = typeof item === "string" ? { entity: item } : item;
    if (!button2 || typeof button2 !== "object") return null;
    const styles = config.sub_button_styles || {};
    const style = styles[button2.css_class] ?? styles[index + 1] ?? {};
    return { ...style, ...button2, entity: button2.entity || config.entity, index };
  }).filter(Boolean);
}
function squareCornerBadge(config, buttons) {
  if (config.auto_height || config.controls === "measure" || buttons.length !== 1) return false;
  const [button2] = buttons;
  const displaysName = button2.show_name === true || button2.name && button2.show_name !== false;
  return button2.type === "badge" && !displaysName && !button2.show_state && !button2.show_attribute && !button2.attribute;
}
function actionsFor(button2) {
  if (button2.type === "switch" && !button2.tap_action) return { ...button2, tap_action: { action: "toggle" } };
  return button2;
}
function updateSubButtons(view, root, config, hass) {
  const { buttons, card, subViews } = view;
  const all = squareSubButtons(config);
  const visible = all.filter((button2) => matchesVisibility(hass, button2.visibility ?? button2.conditions, button2.entity));
  const indices = new Set(visible.map((button2) => button2.index));
  for (const [index, sub] of subViews) {
    if (!indices.has(index)) {
      sub.element.remove();
      subViews.delete(index);
    }
  }
  let previous = null;
  for (const button2 of visible) {
    let sub = subViews.get(button2.index);
    if (!sub) {
      const element2 = node2("button", "sub");
      const icon2 = node2("span", "sub-icon");
      const label3 = node2("span", "sub-label");
      const badge2 = node2("span", "sub-alert");
      element2.append(icon2, label3, badge2);
      sub = { element: element2, icon: icon2, label: label3, badge: badge2 };
      subViews.set(button2.index, sub);
    }
    const { element, icon, label: label2, badge } = sub;
    element.dataset.position = String(button2.index + 1);
    if (element.previousElementSibling !== previous || element.parentNode !== buttons) {
      buttons.insertBefore(element, previous ? previous.nextElementSibling : buttons.firstElementChild);
    }
    previous = element;
    const state = hass.states?.[button2.entity];
    const isSwitch = button2.type === "switch";
    const name = button2.name ?? state?.attributes?.friendly_name ?? button2.entity ?? "";
    const display2 = [];
    if (button2.show_name === true || button2.name && button2.show_name !== false) display2.push(name);
    if (button2.show_state || button2.attribute || button2.show_attribute) {
      display2.push(stateParts(hass, button2.entity, button2.attribute).text);
    }
    const labelText = display2.join(" · ");
    text(label2, labelText);
    label2.hidden = !labelText || isSwitch;
    element.setAttribute("aria-label", [name, ...display2.filter((part) => part !== name)].filter(Boolean).join(" · "));
    element.title = element.getAttribute("aria-label");
    element.classList.toggle("switch", isSwitch);
    if (isSwitch) {
      element.setAttribute("role", "switch");
      element.setAttribute("aria-checked", ["on", "locked", "open"].includes(state?.state) ? "true" : "false");
    } else {
      element.removeAttribute("role");
      element.removeAttribute("aria-checked");
    }
    icon.hidden = button2.show_icon === false || isSwitch;
    if (!icon.hidden) setArtwork(icon, hass, button2.entity, { icon: button2.icon });
    applyIndicatorStyle(element, { ...button2, color: button2.color ?? config.color }, hass, button2.entity);
    const alert = makeAlertBadge(hass, config, button2.entity ? [button2.entity] : []);
    badge.replaceChildren(...alert ? [alert] : []);
    bindActions(element, hass, root.host, button2.entity, actionsFor(button2));
  }
  buttons.hidden = visible.length === 0;
  const measure = config.controls === "measure";
  const corner = squareCornerBadge(config, all);
  buttons.classList.toggle("measure", measure);
  buttons.classList.toggle("corner", corner);
  card.classList.toggle("has-buttons", visible.length > 0);
  card.classList.toggle("has-corner", corner && visible.length > 0);
  card.classList.toggle("reserve-detail", measure && config.reserve_measure_detail === true);
}
var details = { tap_action: { action: "more-info" } };
function renderSquare(root, config, hass) {
  const v = viewFor(root);
  const { card, surface: surface2, icon, title, value, number, unit, secondary, art, alert } = v;
  const id = config.entity;
  const entity = hass.states?.[id];
  const name = config.name ?? entity?.attributes?.friendly_name ?? id ?? "";
  const secondaryValue = readSecondary(hass, config.secondary, id);
  const hasSecondary = secondaryValue.text.trim() !== "";
  const mainValue = config.state == null ? stateParts(hass, id, config.attribute) : { value: String(config.state), unit: "", text: String(config.state) };
  const units = config.unit ?? mainValue.unit;
  const illustration = config.illustration || config.image;
  let illustrated = false;
  if (illustration) {
    const result = setArtwork(art, hass, id, config);
    illustrated = !!result && (result.localName === "img" || !!result.querySelector("img"));
  }
  art.hidden = !illustrated;
  icon.hidden = config.show_icon === false || config.show_icon !== true && !!illustration;
  if (!icon.hidden) {
    setArtwork(icon, hass, id, { icon: config.icon });
    applyIndicatorStyle(icon, config, hass, id);
  }
  card.classList.toggle("no-icon", icon.hidden);
  card.classList.toggle("illustrated", illustrated);
  card.classList.toggle("auto", config.auto_height === true);
  card.classList.toggle("no-hover", config.hover === false);
  card.classList.toggle("multiline", config.multiline === true);
  card.classList.toggle("tint", String(config.color_background).toLowerCase() === "true");
  card.classList.toggle("center-value", config.center_value_without_secondary === true && !hasSecondary && !config.auto_height && !illustrated && config.controls !== "measure");
  card.style.setProperty("--dp-accent", resolveAccent(config.color));
  const border = resolveAccent(config.border_color, "");
  card.style.boxShadow = border ? "inset 0 0 0 2px " + border : "";
  text(title, name);
  title.hidden = config.show_name === false;
  title.title = name;
  text(number, mainValue.value);
  text(unit, units);
  value.hidden = config.show_state === false || mainValue.value === "";
  value.title = [mainValue.value, units].filter(Boolean).join(" ");
  value.setAttribute("aria-label", [name, value.title].filter(Boolean).join(" · "));
  bindActions(value, hass, root.host, id, details);
  secondary.hidden = !hasSecondary;
  secondaryText2(secondary, secondaryValue.text, config.secondary_bold === true);
  secondary.title = secondaryValue.text;
  secondary.disabled = !secondaryValue.entity;
  secondary.style.pointerEvents = secondaryValue.entity ? "" : "none";
  if (secondaryValue.entity) bindActions(secondary, hass, root.host, secondaryValue.entity, details);
  surface2.setAttribute("aria-label", name);
  bindActions(surface2, hass, root.host, id, config);
  updateSubButtons(v, root, config, hass);
  const ids = collectEntityIds(config);
  const marker = makeAlertBadge(hass, config, ids);
  alert.classList.toggle("on-icon", !icon.hidden);
  alert.replaceChildren(...marker ? [marker] : []);
  applyAlertTint(card, hass, config, ids);
}

// src/activities.js
var views3 = /* @__PURE__ */ new WeakMap();
var features = { pause: 1, volume: 4, turn_on: 128, turn_off: 256, play: 16384 };
var offStates = /* @__PURE__ */ new Set(["off", "standby"]);
var toggleDomains = /* @__PURE__ */ new Set(["switch", "light", "input_boolean", "fan", "remote"]);
var words = {
  fr: ["Activités", "Aucune activité", "Activité précédente", "Activité suivante", "Allumer", "Éteindre", "Lire", "Mettre en pause", "Volume"],
  en: ["Activities", "No activities", "Previous activity", "Next activity", "Turn on", "Turn off", "Play", "Pause", "Volume"]
};
var css2 = `
:host {display:block;min-width:0}
:host([hidden]),[hidden] {display:none!important}
* {box-sizing:border-box}
.carousel {container-type:inline-size;display:flex;align-items:center;gap:3px;height:52px;color:var(--primary-text-color);font-family:var(--signature-font-family,var(--ha-font-family-body,inherit))}
.rail {display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 14px)/3);gap:7px;min-width:0;flex:1;height:52px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;scroll-snap-type:x mandatory;overscroll-behavior-inline:contain}
.rail::-webkit-scrollbar {display:none}
.rail:has(>:only-child) {grid-auto-columns:100%}
.rail:has(>:nth-child(2):last-child) {grid-auto-columns:calc((100% - 7px)/2)}
.activity,.empty {height:52px;min-width:0;display:flex;gap:5px;align-items:center;padding:2px 6px;border-radius:var(--signature-card-border-radius,22px);background:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--primary-text-color) 5%,transparent));box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0/.035)));scroll-snap-align:start}
.empty {width:100%;padding-inline:14px;color:var(--secondary-text-color);font-size:13px}
button,input {font:inherit;color:inherit}
button {border:0;cursor:pointer;background:transparent;padding:0}
button:disabled,input:disabled {opacity:.42;cursor:default}
button:focus-visible,input:focus-visible,.rail:focus-visible {outline:2px solid var(--primary-color);outline-offset:-2px}
.main {flex:1;min-width:0;min-height:44px;display:flex;align-items:center;gap:6px;border-radius:12px;text-align:start}
.art {flex:0 0 clamp(28px,5.3cqi,45px);height:34px;position:relative;display:grid;place-items:center}
.copy {display:grid;align-content:center;min-width:0;gap:1px}
.name,.detail {display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.2}
.name {font-size:13px;font-weight:650}
.detail {font-size:11px;color:var(--secondary-text-color)}
.command,.step {flex:none;width:44px;height:44px;display:grid;place-items:center;border-radius:11px}
.command[aria-pressed=true],.command[data-mode=play_pause],.step {background:color-mix(in srgb,var(--primary-text-color) 7%,transparent)}
.volume {display:flex;align-items:center;gap:3px;flex:0 1 43%;min-width:74px}
.volume input {flex:1;min-width:44px;width:0;height:44px;margin:0;accent-color:var(--primary-color)}
.volume output {min-width:26px;text-align:end;font-size:11px;font-variant-numeric:tabular-nums}
.step {--mdc-icon-size:20px}
:host(:dir(rtl)) .step ha-icon {transform:scaleX(-1)}
@container(max-width:700px){.rail {grid-auto-columns:calc((100% - 7px)/2)}}
@container(max-width:530px){.rail,.rail:has(>:nth-child(2):last-child) {grid-auto-columns:calc(100% - 22px)}}
@media(pointer:coarse){.step {display:none}}
`;
function node3(tag, className) {
  const element = document.createElement(tag);
  element.className = className;
  if (tag === "button") element.type = "button";
  return element;
}
function available(entity) {
  return !!entity && !["unknown", "unavailable"].includes(entity.state);
}
function can(entity, feature) {
  return (Number(entity?.attributes?.supported_features) & feature) !== 0;
}
function activityControl(item, entity) {
  if (item.control && item.control !== "auto") return item.control;
  const domain = item.entity.split(".")[0];
  if (toggleDomains.has(domain)) return "power";
  if (domain !== "media_player") return "none";
  const device = entity?.attributes?.device_class;
  if (device === "receiver" && can(entity, features.volume)) return "volume";
  if (["tv", "projector"].includes(device) && can(entity, features.turn_on | features.turn_off)) return "power";
  if (can(entity, features.play | features.pause)) return "play_pause";
  if (can(entity, features.volume)) return "volume";
  return can(entity, features.turn_on | features.turn_off) ? "power" : "none";
}
function activityCommand(item, entity, mode) {
  if (!available(entity)) return;
  const domain = item.entity.split(".")[0];
  const off = offStates.has(entity.state);
  if (mode === "power") {
    const verb = off ? "turn_on" : "turn_off";
    if (toggleDomains.has(domain) || domain === "media_player" && can(entity, features[verb])) return domain + "." + verb;
  }
  if (domain !== "media_player") return;
  if (mode === "volume" && can(entity, features.volume)) return "media_player.volume_set";
  if (mode === "play_pause") {
    const playing = entity.state === "playing" || entity.state === "buffering";
    if (can(entity, playing ? features.pause : features.play)) return playing ? "media_player.media_pause" : "media_player.media_play";
  }
}
function timeLabel(seconds) {
  const n = Math.floor(seconds);
  if (typeof seconds !== "number" || !Number.isFinite(n) || n < 0) return "";
  const pad = (x) => String(x).padStart(2, "0");
  if (n >= 3600) return Math.floor(n / 3600) + ":" + pad(Math.floor(n / 60) % 60) + ":" + pad(n % 60);
  return Math.floor(n / 60) + ":" + pad(n % 60);
}
function activityDetail(hass, item, entity, mode) {
  if (item.secondary === false) return "";
  if (item.secondary != null) return readSecondary(hass, item.secondary, item.entity).text;
  if (!available(entity)) return formatState(hass, item.entity);
  const a = entity.attributes;
  if (mode === "volume" && a.source) return a.source;
  if (item.entity.startsWith("media_player.") && !offStates.has(entity.state) && a.media_title) {
    return [a.media_title, timeLabel(a.media_position)].filter(Boolean).join(" · ");
  }
  return formatState(hass, item.entity);
}
function send(row, level) {
  const { current, host } = row;
  const service = activityCommand(current.item, current.entity, current.mode);
  if (!service) return;
  const action = { action: "perform-action", perform_action: service, target: { entity_id: current.item.entity } };
  if (service.endsWith(".volume_set")) action.data = { volume_level: level / 100 };
  runAction(current.hass, host, current.item.entity, action);
}
function makeRow(host) {
  const el = node3("article", "activity");
  const main = node3("button", "main"), art = node3("span", "art"), copy = node3("span", "copy");
  const name = node3("span", "name"), detail = node3("span", "detail");
  copy.append(name, detail);
  main.append(art, copy);
  const command = node3("button", "command"), glyph = createIcon("mdi:power");
  command.append(glyph);
  const volume = node3("label", "volume"), input = node3("input", "level"), output = node3("output", "percentage");
  input.type = "range";
  input.min = 0;
  input.max = 100;
  input.step = 1;
  output.setAttribute("aria-hidden", "true");
  volume.append(input, output);
  el.append(main, command, volume);
  const row = { el, host, main, art, name, detail, command, glyph, volume, input, output };
  command.addEventListener("click", () => send(row));
  input.addEventListener("pointerdown", () => {
    clearTimeout(row.reconcile);
    row.dragging = true;
  });
  for (const event of ["pointerup", "pointercancel", "lostpointercapture", "blur"]) {
    input.addEventListener(event, () => {
      row.dragging = false;
    });
  }
  input.addEventListener("input", () => {
    output.textContent = input.value + " %";
  });
  input.addEventListener("change", () => {
    send(row, Number(input.value));
    clearTimeout(row.reconcile);
    row.reconcile = setTimeout(() => {
      if (!row.dragging && row.el.isConnected && row.serverLevel != null) {
        input.value = String(row.serverLevel);
        output.textContent = row.serverLevel + " %";
      }
    }, 2e3);
  });
  return row;
}
function updateRow(row, item, config, hass, labels2) {
  const previous = row.current?.hass;
  const policyChanged = row.policyParent !== config || row.policyItem !== item;
  if (!policyChanged && previous && previous.connection === hass.connection && previous.locale === hass.locale && previous.themes === hass.themes && previous.entities === hass.entities && previous.config === hass.config && previous.localize === hass.localize && previous.language === hass.language && row.ids.every((id) => previous.states?.[id] === hass.states?.[id]) && row.alertSensors.every((id) => previous.states?.[id] === hass.states?.[id])) return;
  const entity = hass.states?.[item.entity];
  const mode = activityControl(item, entity);
  row.current = { hass, item, entity, mode };
  const title = item.name ?? entity?.attributes?.friendly_name ?? item.entity;
  row.el.setAttribute("aria-label", title);
  row.name.textContent = title;
  row.detail.textContent = activityDetail(hass, item, entity, mode);
  row.main.title = [title, row.detail.textContent].filter(Boolean).join(" · ");
  bindActions(row.main, hass, row.host, item.entity, item);
  const artKey = JSON.stringify([
    item.entity,
    item.illustration || item.image,
    item.icon,
    entity?.attributes?.entity_picture,
    entity?.attributes?.icon,
    hass.themes?.darkMode,
    !!entity
  ]);
  if (row.artKey !== artKey) {
    const art = createArtwork(hass, item.entity, item);
    if (row.artwork) row.artwork.replaceWith(art);
    else row.art.append(art);
    row.artwork = art;
    row.artKey = artKey;
  } else if (row.artwork.localName === "ha-state-icon") {
    row.artwork.hass = hass;
    row.artwork.stateObj = entity;
  }
  if (policyChanged) {
    row.policyParent = config;
    row.policyItem = item;
    row.policy = { alert_manager: activityAlertPolicy(config.alert_manager, item.alert_manager) };
    row.alertSensors = alertSourceIds(row.policy);
    row.ids = collectEntityIds(item);
  }
  const sources = row.alertSensors.map((id) => hass.states?.[id]);
  if (policyChanged || row.lang !== labels2 || sources.some((v, i) => row.sources[i] !== v)) {
    const badge = makeAlertBadge(hass, row.policy, row.ids);
    row.badge?.remove();
    if (badge) row.art.append(badge);
    row.badge = badge;
    row.sources = sources;
    row.lang = labels2;
    applyAlertTint(row.el, hass, row.policy, row.ids);
  }
  const service = activityCommand(item, entity, mode);
  row.command.hidden = !["power", "play_pause"].includes(mode);
  row.volume.hidden = mode !== "volume";
  if (!row.command.hidden) {
    const playing = ["playing", "buffering"].includes(entity?.state);
    const on = available(entity) && !offStates.has(entity.state);
    row.glyph.icon = mode === "power" ? "mdi:power" : playing ? "mdi:pause" : "mdi:play";
    row.command.dataset.mode = mode;
    row.command.disabled = !service;
    const label2 = mode === "power" ? labels2[on ? 5 : 4] : labels2[playing ? 7 : 6];
    row.command.title = label2 + " · " + title;
    row.command.setAttribute("aria-label", row.command.title);
    if (mode === "power") row.command.setAttribute("aria-pressed", String(on));
    else row.command.removeAttribute("aria-pressed");
  }
  if (mode === "volume") {
    const value = entity?.attributes?.volume_level;
    const known = typeof value === "number" && Number.isFinite(value);
    const percentage = known ? Math.round(Math.max(0, Math.min(1, value)) * 100) : null;
    row.input.disabled = !service || !known;
    row.input.setAttribute("aria-label", labels2[8] + " · " + title);
    const changed = percentage !== row.serverLevel;
    row.serverLevel = percentage;
    if (!row.dragging && changed) {
      row.input.value = String(percentage ?? 0);
      row.output.textContent = known ? percentage + " %" : "—";
    }
  }
}
function updateNavigation(view) {
  const { rail, prev, next } = view;
  const overflow = rail.scrollWidth > rail.clientWidth + 1;
  prev.hidden = next.hidden = !overflow;
  const pos = Math.abs(rail.scrollLeft);
  prev.disabled = pos <= 1;
  next.disabled = pos >= rail.scrollWidth - rail.clientWidth - 1;
}
function page(view, direction) {
  const { rail } = view;
  const width = rail.firstElementChild?.getBoundingClientRect().width;
  if (!width) return;
  const sign = getComputedStyle(rail).direction === "rtl" ? -1 : 1;
  rail.scrollBy({ left: direction * sign * (width + 7), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}
function createView(root) {
  const style = document.createElement("style");
  style.textContent = css2;
  const frame = node3("div", "carousel"), rail = node3("div", "rail");
  rail.tabIndex = 0;
  rail.setAttribute("role", "region");
  const prev = node3("button", "step"), next = node3("button", "step"), empty = node3("div", "empty");
  prev.append(createIcon("mdi:chevron-left"));
  next.append(createIcon("mdi:chevron-right"));
  prev.hidden = next.hidden = true;
  frame.append(prev, rail, next, empty);
  root.replaceChildren(style, frame);
  const view = { root, frame, rail, prev, next, empty, rows: /* @__PURE__ */ new Map(), subscriptions: /* @__PURE__ */ new Map() };
  prev.addEventListener("click", () => page(view, -1));
  next.addEventListener("click", () => page(view, 1));
  rail.addEventListener("scroll", () => updateNavigation(view), { passive: true });
  view.observer = new ResizeObserver(() => updateNavigation(view));
  view.observer.observe(rail);
  views3.set(root, view);
  return view;
}
function clearSubscriptions(view) {
  for (const entry of view.subscriptions.values()) {
    entry.disposed = true;
    entry.stop?.();
  }
  view.subscriptions.clear();
}
function watchConditions(view, config, hass) {
  if (view.config === config && view.connection === hass.connection) return;
  if (view.connection !== hass.connection) clearSubscriptions(view);
  const desired = /* @__PURE__ */ new Map();
  view.itemRules = /* @__PURE__ */ new WeakMap();
  view.config = config;
  view.connection = hass.connection;
  function refresh() {
    if (view.refreshPending) return;
    view.refreshPending = true;
    queueMicrotask(() => {
      view.refreshPending = false;
      if (views3.get(view.root) === view) renderActivities(view.root, view.config, view.hass);
    });
  }
  function visit(rule, item, entries) {
    if (!rule || rule.enabled === false) return;
    const screen = rule.condition === "screen" && typeof rule.media_query === "string";
    const server = isServerCondition(rule) && hass.connection?.subscribeMessage;
    if (!screen && !server) {
      if (Array.isArray(rule.conditions)) rule.conditions.forEach((nested) => visit(nested, item, entries));
      return;
    }
    const condition = screen ? rule : serverCondition(rule, item.entity);
    const key = JSON.stringify(condition);
    const existing = desired.get(key) ?? view.subscriptions.get(key);
    const entry = existing ?? {};
    desired.set(key, entry);
    entries.set(rule, entry);
    if (existing) return;
    if (screen) {
      const media = matchMedia(rule.media_query);
      media.addEventListener("change", refresh);
      entry.stop = () => media.removeEventListener("change", refresh);
    } else {
      hass.connection.subscribeMessage((msg) => {
        if (entry.disposed) return;
        const result = typeof msg.result === "boolean" ? msg.result : void 0;
        if (entry.result !== result) {
          entry.result = result;
          refresh();
        }
      }, { type: "subscribe_condition", condition }).then((unsubscribe) => {
        if (entry.disposed) return unsubscribe();
        entry.stop = unsubscribe;
      }).catch(() => {
      });
    }
  }
  for (const item of config.items ?? []) {
    if (Array.isArray(item?.visibility)) {
      const entries = /* @__PURE__ */ new Map();
      view.itemRules.set(item, entries);
      item.visibility.forEach((rule) => visit(rule, item, entries));
    }
  }
  for (const [key, entry] of view.subscriptions) {
    if (!desired.has(key)) {
      entry.disposed = true;
      entry.stop?.();
    }
  }
  view.subscriptions = desired;
}
function setEmptyVisibility(view, hidden) {
  const host = view.root.host;
  if (hidden && !host.hidden) {
    view.ownsHidden = true;
    host.hidden = true;
  } else if (!hidden && view.ownsHidden) {
    view.ownsHidden = false;
    host.hidden = false;
  } else return;
  host.dispatchEvent(new CustomEvent("card-visibility-changed", {
    detail: { value: !host.hidden },
    bubbles: true,
    composed: true
  }));
}
function disposeActivities(root) {
  const view = views3.get(root);
  if (!view) return;
  views3.delete(root);
  clearSubscriptions(view);
  view.observer.disconnect();
  for (const row of view.rows.values()) clearTimeout(row.reconcile);
  setEmptyVisibility(view, false);
}
function renderActivities(root, config, hass) {
  const view = views3.get(root) ?? createView(root);
  view.hass = hass;
  watchConditions(view, config, hass);
  const lang = String(hass.language ?? hass.locale?.language ?? "en").toLowerCase().split("-")[0];
  const labels2 = words[lang] ?? words.en;
  view.prev.setAttribute("aria-label", labels2[2]);
  view.next.setAttribute("aria-label", labels2[3]);
  view.rail.setAttribute("aria-label", config.name ?? labels2[0]);
  const visible = /* @__PURE__ */ new Map();
  for (const [index, item] of (config.items ?? []).entries()) {
    if (typeof item?.entity === "string" && matchesVisibility(
      hass,
      item.visibility,
      item.entity,
      (rule) => view.itemRules.get(item)?.get(rule)?.result
    )) visible.set(index, item);
  }
  for (const [index, row] of view.rows) {
    if (!visible.has(index)) {
      clearTimeout(row.reconcile);
      row.el.remove();
      view.rows.delete(index);
    }
  }
  let previous = null;
  for (const [index, item] of visible) {
    let row = view.rows.get(index);
    if (!row) {
      row = makeRow(root.host);
      view.rows.set(index, row);
      view.rail.insertBefore(row.el, previous ? previous.nextElementSibling : view.rail.firstElementChild);
    }
    updateRow(row, item, config, hass, labels2);
    previous = row.el;
  }
  view.rail.hidden = !visible.size;
  view.empty.hidden = !!visible.size;
  view.empty.textContent = labels2[1];
  setEmptyVisibility(view, !visible.size && config.hide_empty === true && !root.host.editMode && !root.host.preview);
  updateNavigation(view);
}

// src/templates.js
var pools = /* @__PURE__ */ new WeakMap();
var actionKeys = /* @__PURE__ */ new Set(["tap_action", "hold_action", "double_tap_action", "visibility", "alert_manager"]);
var hasTemplate = (value) => typeof value === "string" && /{[{%#]/.test(value);
function compileTemplates(config) {
  const fields = [];
  function visit(value, path, entity) {
    if (hasTemplate(value)) {
      fields.push({ path, template: value, entity });
    } else if (value && typeof value === "object") {
      const current = value.entity || entity;
      for (const [key, child] of Object.entries(value)) {
        if (key !== "entity" && !actionKeys.has(key)) visit(child, [...path, key], current);
      }
    }
  }
  visit(config, [], config.entity);
  return fields;
}
function acquire(connection, field2, listener) {
  let pool = pools.get(connection);
  if (!pool) pools.set(connection, pool = /* @__PURE__ */ new Map());
  const key = JSON.stringify([field2.template, field2.entity || ""]);
  let entry = pool.get(key);
  if (!entry) {
    entry = { listeners: /* @__PURE__ */ new Set(), value: "" };
    pool.set(key, entry);
    const message = { type: "render_template", template: field2.template, strict: false, report_errors: true };
    if (field2.entity) message.variables = { entity: field2.entity, config: { entity: field2.entity } };
    entry.subscription = Promise.resolve().then(() => connection.subscribeMessage((result) => {
      const next = result.error ? "" : result.result ?? "";
      if (next === entry.value) return;
      entry.value = next;
      for (const notify of entry.listeners) notify(next);
    }, message)).catch(() => void 0);
  }
  entry.listeners.add(listener);
  listener(entry.value);
  return () => {
    entry.listeners.delete(listener);
    if (!entry.listeners.size) {
      pool.delete(key);
      entry.subscription.then((unsubscribe) => unsubscribe?.()).catch(() => {
      });
    }
  };
}
function watchTemplates(config, fields, connection, update) {
  if (!fields.length) return { config, dispose() {
  } };
  const rendered = structuredClone(config);
  const releases = [];
  for (const field2 of fields) {
    const target = field2.path.slice(0, -1).reduce((object2, key2) => object2[key2], rendered);
    const key = field2.path.at(-1);
    const sources = [...new Set(Array.from(field2.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g), (match) => match[1] || match[2]))];
    const linked = key === "secondary" && sources.length === 1;
    target[key] = linked ? { text: "", entity: sources[0] } : "";
    if (connection?.subscribeMessage) releases.push(acquire(connection, field2, (value) => {
      if ((linked ? target[key].text : target[key]) === value) return;
      target[key] = linked ? { text: value, entity: sources[0] } : value;
      update();
    }));
  }
  return { config: rendered, dispose() {
    for (const release of releases) release();
  } };
}

// src/editor.js
var equal = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
var object = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
var inactive = ["off", "idle", "standby", "unknown", "unavailable"];
var activityRule = [{ condition: "state", state_not: inactive }];
function visibilityPreset(value) {
  if (!value?.length) return "always";
  if (equal(value, activityRule)) return "active";
  if (equal(value, [{ condition: "state", state: "on" }])) return "on";
  if (equal(value, [{ condition: "state", state: "playing" }])) return "playing";
  return "custom";
}
function artworkKey(config) {
  return config.illustration !== void 0 ? "illustration" : "image";
}
function display(config, key) {
  switch (key) {
    case "layout":
      return config.layout ?? "compact";
    case "alert_badge":
      return config.alert_manager !== false && config.alert_manager?.show_badge !== false;
    case "image_url": {
      const field2 = config[artworkKey(config)];
      return object(field2) ? field2.image : field2;
    }
    case "secondary_text":
      return object(config.secondary) ? config.secondary.text : config.secondary;
    case "secondary_entity":
      return config.secondary?.entity;
    case "secondary_attribute":
      return config.secondary?.attribute;
    case "visibility_preset":
      return visibilityPreset(config.visibility);
    case "square_mode":
      return config.controls === "measure" ? "measure" : "default";
    case "controls":
      return config.controls === false ? "none" : ["native", void 0].includes(config.controls) ? "auto" : config.controls;
    case "type":
    case "compact_mode":
      return config[key] ?? "default";
    case "value_style":
      return config[key] ?? "text";
    case "control":
      return config[key] ?? "auto";
    default:
      return config[key];
  }
}
function assign(target, key, value) {
  if (value === void 0 || value === null || value === "") delete target[key];
  else target[key] = value;
}
function editField(config, key, value, hass) {
  if (equal(display(config, key), value)) return config;
  const next = { ...config };
  switch (key) {
    case "layout":
      next.layout = value;
      if (value === "activities" && !Array.isArray(next.items)) next.items = next.entity ? [{ entity: next.entity }] : [];
      if (value !== "activities" && !next.entity) {
        const first = next.items?.find((item) => item?.entity)?.entity ?? Object.keys(hass?.states || {}).find((id) => id.startsWith("sensor.")) ?? Object.keys(hass?.states || {})[0];
        if (first) next.entity = first;
      }
      break;
    case "alert_badge": {
      if (value === true && config.alert_manager === false) delete next.alert_manager;
      else next.alert_manager = { ...object(config.alert_manager) ? config.alert_manager : {}, show_badge: value };
      break;
    }
    case "image_url": {
      const target = artworkKey(config);
      if (object(config[target])) {
        next[target] = { ...config[target] };
        assign(next[target], "image", value);
      } else assign(next, target, value);
      break;
    }
    case "secondary_entity":
    case "secondary_attribute":
    case "secondary_text": {
      if (!object(config.secondary) && key === "secondary_text") assign(next, "secondary", value);
      else {
        const detail = object(config.secondary) ? { ...config.secondary } : {};
        assign(detail, key.slice("secondary_".length), value);
        if (Object.keys(detail).length) next.secondary = detail;
        else delete next.secondary;
      }
      break;
    }
    case "square_mode":
      assign(next, "controls", value === "measure" ? "measure" : void 0);
      break;
    case "visibility_preset":
      if (value === "always") delete next.visibility;
      else if (value === "active") next.visibility = [{ condition: "state", state_not: [...inactive] }];
      else if (value === "on" || value === "playing") next.visibility = [{ condition: "state", state: value }];
      break;
    default:
      assign(next, key, value);
  }
  return next;
}
var labels = {
  layout: ["Présentation", "Layout"],
  entity: ["Entité", "Entity"],
  name: ["Nom", "Name"],
  icon: ["Icône", "Icon"],
  alert_badge: ["Afficher le badge d’alerte", "Show alert badge"],
  hide_empty: ["Masquer le carrousel vide", "Hide empty carousel"],
  secondary_text: ["Texte secondaire ou entité", "Secondary text or entity"],
  secondary_entity: ["Entité secondaire", "Secondary entity"],
  secondary_attribute: ["Attribut secondaire", "Secondary attribute"],
  image_url: ["URL de l’illustration", "Artwork URL"],
  compact_mode: ["Disposition", "Arrangement"],
  controls: ["Commandes", "Controls"],
  value_style: ["Style de la valeur", "Value style"],
  square_mode: ["Disposition", "Arrangement"],
  auto_height: ["Hauteur automatique", "Automatic height"],
  color: ["Couleur", "Color"],
  control: ["Commande intégrée", "Inline control"],
  visibility_preset: ["Afficher cette activité", "Show this activity"],
  type: ["Type de sous-bouton", "Sub-button type"],
  show_state: ["Afficher l’état", "Show state"],
  tap_action: ["Appui", "Tap"],
  hold_action: ["Appui long", "Hold"],
  double_tap_action: ["Double appui", "Double tap"],
  actions: ["Actions", "Actions"],
  appearance: ["Apparence", "Appearance"],
  items: ["Activités", "Activities"],
  sub_buttons: ["Sous-boutons", "Sub-buttons"],
  addItem: ["Ajouter une activité", "Add activity"],
  addSub: ["Ajouter un sous-bouton", "Add sub-button"],
  newItem: ["Nouvelle activité", "New activity"],
  newSub: ["Nouveau sous-bouton", "New sub-button"],
  remove: ["Supprimer", "Remove"],
  up: ["Monter", "Move up"],
  down: ["Descendre", "Move down"]
};
var choices = {
  layout: [["compact", "Compact", "Compact"], ["square", "Carré", "Square"], ["activities", "Activités", "Activities"]],
  controls: [
    ["auto", "Automatiques", "Automatic"],
    ["none", "Aucune", "None"],
    ["toggle", "Interrupteur", "Switch"],
    ["number", "Nombre", "Number"],
    ["cover", "Volet", "Cover"],
    ["climate", "Thermostat", "Thermostat"],
    ["media", "Lecteur multimédia", "Media player"],
    ["select", "Liste", "Select"]
  ],
  compact_mode: [["default", "Standard", "Standard"], ["value", "Valeur en grand", "Large value"]],
  value_style: [["text", "Texte", "Text"], ["button", "Bouton", "Button"]],
  square_mode: [["default", "Standard", "Standard"], ["measure", "Mesure", "Measurement"]],
  control: [
    ["auto", "Automatique", "Automatic"],
    ["none", "Aucune", "None"],
    ["power", "Marche / arrêt", "Power"],
    ["play_pause", "Lecture / pause", "Play / pause"],
    ["volume", "Volume", "Volume"]
  ],
  visibility_preset: [
    ["always", "Toujours", "Always"],
    ["active", "Quand elle est active", "When active"],
    ["on", "Quand elle est allumée", "When on"],
    ["playing", "Pendant la lecture", "While playing"]
  ],
  type: [["default", "Standard", "Standard"], ["switch", "Interrupteur", "Switch"]]
};
function field(name, lng, options) {
  const values = options ?? choices[name];
  let selector;
  if (values) selector = { select: { mode: "dropdown", options: values.map(([value, fr, en]) => ({ value, label: lng ? en : fr })) } };
  else if (["entity", "secondary_entity"].includes(name)) selector = { entity: {} };
  else if (name === "icon") selector = { icon: {} };
  else if (["alert_badge", "hide_empty", "auto_height", "show_state"].includes(name)) selector = { boolean: {} };
  else if (name.endsWith("_action")) selector = { ui_action: {} };
  else selector = { text: {} };
  return { name, label: labels[name][lng], selector };
}
var asItem = (item) => typeof item === "string" ? { entity: item } : item || {};
var actions = ["tap_action", "hold_action", "double_tap_action"];
var formLoading;
function ensureEditorForm() {
  if (customElements.get("ha-form")) return Promise.resolve();
  if (!formLoading) {
    formLoading = (async () => {
      const helpers = await window.loadCardHelpers();
      const nativeCard = await helpers.createCardElement({ type: "entities", entities: [] });
      await nativeCard.constructor.getConfigElement();
      if (!customElements.get("ha-form")) throw new Error("Home Assistant form unavailable");
    })().finally(() => {
      formLoading = void 0;
    });
  }
  return formLoading;
}
var SignatureCardEditor = class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._forms = [];
  }
  setConfig(config) {
    this._config = config;
    this._render();
  }
  set hass(value) {
    const language = (value?.language || value?.locale?.language || "en").startsWith("fr") ? 0 : 1;
    this._hass = value;
    if (language !== this._language) this._structure = void 0;
    this._language = language;
    if (!this._structure) this._render();
    else for (const { form } of this._forms) form.hass = value;
  }
  connectedCallback() {
    this._loadError = false;
    this._render();
  }
  _loadForm() {
    if (this._loading || this._loadError) return;
    this._loading = true;
    ensureEditorForm().then(() => {
      this._loading = false;
      this._render();
    }, () => {
      this._loading = false;
      this._loadError = true;
      if (!this.isConnected) return;
      const message = document.createElement("p");
      message.setAttribute("role", "alert");
      message.textContent = this._language ? "The Home Assistant form could not be loaded." : "Le formulaire Home Assistant n’a pas pu être chargé.";
      this.shadowRoot.replaceChildren(message);
      this._button(this.shadowRoot, this._language ? "Retry" : "Réessayer", () => {
        this._loadError = false;
        this._render();
      });
    });
  }
  _emit(config) {
    if (equal(this._config, config)) return;
    this._config = config;
    this._render();
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
  _details(parent, title, key) {
    const group = document.createElement("details");
    group.dataset.key = key;
    group.open = this._open.has(key);
    const summary = document.createElement("summary");
    summary.textContent = title;
    group.append(summary);
    parent.append(group);
    return group;
  }
  _form(parent, fields, read, save) {
    const form = document.createElement("ha-form");
    form.hass = this._hass;
    form.schema = fields.map((entry) => Array.isArray(entry) ? field(entry[0], this._language, entry[1]) : field(entry, this._language));
    form.computeLabel = (schema) => schema.label;
    form.addEventListener("value-changed", (event) => {
      event.stopPropagation();
      if (event.target !== form || !event.detail?.value) return;
      const before = read();
      let next = before;
      for (const { name } of form.schema) {
        const previous = display(before, name);
        const value = event.detail.value[name];
        if (value === void 0 && (previous === void 0 || !Object.hasOwn(form.data, name))) continue;
        if (previous == null && (value === "" || value === false)) continue;
        if (!equal(previous, value)) next = editField(next, name, value, this._hass);
      }
      if (next !== before) save(next);
    });
    this._forms.push({ form, read });
    parent.append(form);
  }
  _button(parent, text2, action, { icon, disabled } = {}) {
    const button2 = document.createElement("button");
    button2.type = "button";
    button2.disabled = !!disabled;
    button2.title = text2;
    if (icon) {
      button2.setAttribute("aria-label", text2);
      const glyph = document.createElement("ha-icon");
      glyph.icon = icon;
      button2.append(glyph);
    } else button2.textContent = text2;
    button2.addEventListener("click", action);
    parent.append(button2);
  }
  _list(parent, key) {
    const activities = key === "items";
    const list = this._config[key] || [];
    if (!Array.isArray(list) || list.some((item) => item?.buttons) || !activities && !this._config[key] && this._config.sub_button) return;
    const t = (key2) => labels[key2][this._language];
    const section = document.createElement("section");
    const heading = document.createElement("h3");
    heading.textContent = t(key);
    section.append(heading);
    parent.append(section);
    const draft = this._draft?.key === key;
    for (let index = 0; index < list.length + Number(!!draft); index++) {
      const fresh = index >= list.length;
      const read = () => asItem(fresh ? this._draft?.item : this._config[key]?.[index]);
      const row = read();
      const fallback = t(activities ? "newItem" : "newSub");
      const group = this._details(section, row.name || this._hass.states?.[row.entity]?.attributes.friendly_name || row.entity || fallback, key + index);
      group.firstElementChild.dataset.row = String(index);
      if (fresh) group.open = true;
      const save = (item) => {
        if (fresh && !item.entity) {
          this._draft.item = item;
          this._render();
          return;
        }
        if (activities && !item.entity) return;
        const next = [...this._config[key] || []];
        next[index] = item;
        if (fresh) this._draft = void 0;
        this._emit({ ...this._config, [key]: next });
      };
      const special = this._config.layout === "square" ? ["badge", "Badge", "Badge"] : ["mode_badge", "Badge de mode", "Mode badge"];
      const fields = activities ? ["entity", "name", "control", "icon", "image_url"] : ["entity", "name", ["type", [...choices.type, special]], "icon", "show_state"];
      if (activities && visibilityPreset(row.visibility) !== "custom") fields.push("visibility_preset");
      this._form(group, fields, read, save);
      this._form(this._details(group, t("actions"), key + index + "actions"), actions, read, save);
      const bar = document.createElement("div");
      bar.className = "tools";
      group.append(bar);
      const change = (direction) => {
        if (fresh) {
          this._draft = void 0;
          this._render();
          return;
        }
        const entries = [...this._config[key]];
        const [moved] = entries.splice(index, 1);
        if (direction) entries.splice(index + direction, 0, moved);
        this._structure = void 0;
        this._emit({ ...this._config, [key]: entries });
      };
      if (!fresh) {
        this._button(bar, t("up"), () => change(-1), { icon: "mdi:arrow-up", disabled: index === 0 });
        this._button(bar, t("down"), () => change(1), { icon: "mdi:arrow-down", disabled: index === list.length - 1 });
      }
      this._button(bar, t("remove"), () => change(0), { icon: "mdi:delete-outline" });
    }
    this._button(section, t(activities ? "addItem" : "addSub"), () => {
      this._draft = { key, item: {} };
      this._render();
    }, { disabled: !!draft });
  }
  _render() {
    if (!this._config || !this._hass || !this.isConnected) return;
    if (!customElements.get("ha-form")) {
      this._loadForm();
      return;
    }
    const config = this._config;
    const layout = config.layout || "compact";
    const activities = layout === "activities";
    const listKey = activities ? "items" : "sub_buttons";
    if (this._draft && this._draft.key !== listKey) this._draft = void 0;
    const list = config[listKey];
    const structure = JSON.stringify([
      this._language,
      layout,
      object(config.secondary),
      Array.isArray(list) ? list.map((row) => [!!row?.buttons, visibilityPreset(row?.visibility) === "custom"]) : typeof list,
      !!config.sub_button,
      !!this._draft
    ]);
    const read = () => this._config;
    const save = (next) => this._emit(next);
    if (this._structure !== structure) {
      this._open = new Set([...this.shadowRoot.querySelectorAll("details[open]")].map((el) => el.dataset.key));
      this._structure = structure;
      this._forms = [];
      const style = document.createElement("style");
      style.textContent = ":host{display:block;color:var(--primary-text-color)}ha-form,section,details{display:block;margin-block:8px}details{border:1px solid var(--divider-color);border-radius:12px;padding:8px 12px}summary{cursor:pointer;min-height:32px;line-height:32px}h3{font-size:1rem;font-weight:600;margin:16px 0 4px}.tools{display:flex;gap:4px;justify-content:flex-end}button{min-height:40px;padding:4px 12px;border:0;border-radius:12px;background:var(--secondary-background-color);color:var(--primary-text-color);font:inherit;cursor:pointer}button:disabled{opacity:.42;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color)}button ha-icon{--mdc-icon-size:18px}";
      const body = document.createElement("div");
      this.shadowRoot.replaceChildren(style, body);
      const t = (key) => labels[key][this._language];
      this._form(body, activities ? ["layout", "name", "hide_empty", "alert_badge"] : ["layout", "entity", "name", "icon", "alert_badge"], read, save);
      if (!activities) {
        const specific = layout === "square" ? ["square_mode", "auto_height"] : ["compact_mode", "value_style", "controls"];
        this._form(body, specific, read, save);
        const appearance = this._details(body, t("appearance"), "appearance");
        const detail = object(config.secondary) ? ["secondary_entity", "secondary_attribute", "secondary_text"] : ["secondary_text"];
        this._form(appearance, ["image_url", "color", ...detail], read, save);
        this._form(this._details(body, t("actions"), "actions"), actions, read, save);
      }
      this._list(body, listKey);
    }
    for (const { form, read: read2 } of this._forms) {
      const data = {};
      const source = read2();
      for (const { name } of form.schema) {
        const value = display(source, name);
        if (value !== void 0) data[name] = value;
      }
      if (!equal(form.data, data)) form.data = data;
    }
    for (const summary of this.shadowRoot.querySelectorAll("summary[data-row]")) {
      const row = asItem(list?.[Number(summary.dataset.row)] || this._draft?.item);
      summary.textContent = row.name || this._hass.states?.[row.entity]?.attributes.friendly_name || row.entity || labels[activities ? "newItem" : "newSub"][this._language];
    }
  }
};
if (!customElements.get("signature-card-editor")) customElements.define("signature-card-editor", SignatureCardEditor);

// src/index.js
var renderers = { compact: renderCompact, square: renderSquare, activities: renderActivities };
var validEntity2 = (id) => typeof id === "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(id);
function dependencies(config) {
  const ids = /* @__PURE__ */ new Set([...collectEntityIds(config), ...alertSourceIds(config)]);
  const queries = /* @__PURE__ */ new Set();
  let location = false;
  function walk(value) {
    if (!value || typeof value !== "object") return;
    if (value.condition === "location") location = true;
    if (value.condition === "screen" && typeof value.media_query === "string") queries.add(value.media_query);
    for (const child of Object.values(value)) {
      if (validEntity2(child)) ids.add(child);
      else if (typeof child === "object") walk(child);
    }
  }
  walk(config);
  return { ids: [...ids], queries, location };
}
var SignatureCard = class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._listeners = [];
  }
  static getConfigElement() {
    return document.createElement("signature-card-editor");
  }
  static getStubConfig(hass, entities = [], fallback = []) {
    const ids = [...entities, ...fallback, ...Object.keys(hass?.states ?? {})];
    const entity = ids.find((id) => id.startsWith("sensor.")) ?? ids[0];
    return entity ? { layout: "compact", entity } : { layout: "activities", items: [] };
  }
  setConfig(config) {
    const layout = config?.layout ?? "compact";
    if (!Object.hasOwn(renderers, layout)) throw Error("Signature Cards: layout must be compact, square or activities.");
    const displayOnly = layout === "compact" && config && !config.entity && (config.state != null || config.name);
    if (layout !== "activities" && !displayOnly && !validEntity2(config?.entity)) throw Error("Signature Cards: choose an entity.");
    if (layout === "activities" && (!Array.isArray(config.items) || config.items.some((item) => !validEntity2(item?.entity)))) {
      throw Error("Signature Cards: items must be a list of objects with an entity.");
    }
    this._stop();
    this._config = config;
    this._layout = layout;
    this._fields = compileTemplates(config);
    this._watch = dependencies(config);
    this._last = null;
    this._schedule();
  }
  get connectedWhileHidden() {
    return true;
  }
  get editMode() {
    return this._editMode;
  }
  set editMode(value) {
    if (this._editMode === value) return;
    this._editMode = value;
    this._dirty = true;
    this._schedule();
  }
  get preview() {
    return this._preview;
  }
  set preview(value) {
    if (this._preview === value) return;
    this._preview = value;
    this._dirty = true;
    this._schedule();
  }
  get hass() {
    return this._hass;
  }
  set hass(value) {
    this._hass = value;
    this._schedule();
  }
  getCardSize() {
    return this._layout === "square" ? 2 : 1;
  }
  getGridOptions() {
    if (this._layout === "square") return { columns: 6, rows: 2, min_columns: 3, min_rows: 2 };
    return { columns: 12, rows: 1, min_columns: this._layout === "activities" ? 4 : 3, min_rows: 1 };
  }
  connectedCallback() {
    this._last = null;
    this._schedule();
  }
  disconnectedCallback() {
    this._stop();
  }
  _stop() {
    this._templates?.dispose();
    this._templates = null;
    for (const remove of this._listeners) remove();
    this._listeners = [];
    if (this._layout === "activities") disposeActivities(this.shadowRoot);
    if (this._layout === "compact") disposeCompact(this.shadowRoot);
  }
  _schedule() {
    if (!this.isConnected || this._scheduled) return;
    this._scheduled = true;
    queueMicrotask(() => {
      this._scheduled = false;
      if (this.isConnected && this._config && this._hass) this._update();
    });
  }
  _update() {
    const hass = this._hass;
    const prev = this._last;
    const force = this._dirty;
    this._dirty = false;
    if (!this._templates || this._connection !== hass.connection) {
      this._stop();
      this._connection = hass.connection;
      this._templates = watchTemplates(this._config, this._fields, hass.connection, () => {
        this._dirty = this._templateChanged = true;
        this._schedule();
      });
      this._templateChanged = true;
      if (this._layout !== "activities") {
        for (const query of this._watch.queries) {
          const media = matchMedia(query);
          const refresh = () => {
            this._dirty = true;
            this._schedule();
          };
          media.addEventListener("change", refresh);
          this._listeners.push(() => media.removeEventListener("change", refresh));
        }
      }
    } else if (!force && prev && hass.connection === prev.connection && hass.language === prev.language && hass.locale === prev.locale && hass.themes === prev.themes && hass.user === prev.user && hass.entities === prev.entities && hass.config === prev.config && hass.localize === prev.localize && (!this._watch.location || hass.states === prev.states) && this._watch.ids.every((id) => hass.states[id] === prev.states[id])) return;
    if (this._templateChanged) {
      this._templateChanged = false;
      this._renderConfig = this._fields.length ? structuredClone(this._templates.config) : this._config;
      if (this._fields.length) retainTemplateEntities(this._config, this._renderConfig);
    }
    this._last = hass;
    renderers[this._layout](this.shadowRoot, this._renderConfig, hass);
  }
};
if (!customElements.get("signature-card")) customElements.define("signature-card", SignatureCard);
var catalog = window.customCards ??= [];
if (!catalog.some((card) => card.type === "signature-card")) catalog.push({
  type: "signature-card",
  name: "Signature",
  description: "Compact tiles, square tiles and an activity carousel.",
  preview: true,
  documentationURL: "https://github.com/zoic21/ha-signature-cards"
});
