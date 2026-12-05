/*! Signature Cards v1.1.0 | GPL-3.0-only */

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
    const at2 = numericValue(point?.value);
    const rgb = channels(point?.color);
    if (at2 !== null && rgb) stops.push({ at: at2, rgb });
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
function applyIndicatorStyle(element, config, hass, entityId5) {
  const entity2 = hass.states?.[entityId5];
  const scale = config.color_thresholds;
  const source = hass.states?.[scale?.entity || entityId5];
  const measured = scale?.attribute ? source?.attributes?.[scale.attribute] : source?.state;
  const scaled = thresholdColor(scale, measured);
  const accent = resolveAccent(config.color);
  const background = scaled || resolveAccent(config.background || config.color);
  element.style.color = scaled || resolveAccent(config.icon_color, accent);
  element.style.backgroundColor = scaled && scale.background === false || config.show_background === false ? "transparent" : `color-mix(in srgb, ${background} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;
  const unavailable = !entity2 || ["unknown", "unavailable"].includes(entity2.state);
  let opacity = numericValue(config.icon_opacity);
  if (entityId5 && unavailable) opacity = numericValue(config.icon_opacity_unavailable) ?? opacity;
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
  function visit(value, field4) {
    if (typeof value === "string") {
      if (entityFields.test(field4)) add(value);
      if (/\{[\{%]|\$\{/.test(value)) {
        for (const match of value.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g)) add(match[1]);
        for (const match of value.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g)) add(match[1]);
      }
    } else if (Array.isArray(value)) {
      for (const entry of value) visit(entry, field4);
    } else if (value && typeof value === "object") {
      for (const [key, entry] of Object.entries(value)) {
        if (key === "alert_manager") {
          for (const id of Object.keys(entry?.entities || {})) add(id);
        } else if (!["cards", "card", "pin", "signature_pin", "reactions", "signature_reactions"].includes(key)) {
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
  for (const field4 of ["sensors", "colors", "icons", "entities"]) {
    if (parent?.[field4] && local[field4]) policy[field4] = { ...parent[field4], ...local[field4] };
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
function own(object3, key) {
  return object3 != null && Object.hasOwn(object3, key) ? object3[key] : void 0;
}
function matchEntity(records, entity2, options, state) {
  const local = own(options?.entities, entity2);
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
  return { id: best.record.id, entity: entity2, state, icon, color };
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
function formatState(hass, entityId5, attribute) {
  const state = hass?.states?.[entityId5];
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
function stateIcon(hass, entityId5, config) {
  const entity2 = hass?.states?.[entityId5];
  if (config.icon || entity2?.attributes.icon || !entity2) {
    return createIcon(config.icon || entity2?.attributes.icon || "mdi:help-circle-outline");
  }
  const icon = document.createElement("ha-state-icon");
  icon.hass = hass;
  icon.stateObj = entity2;
  icon.setAttribute("aria-hidden", "true");
  return icon;
}
function createArtwork(hass, entityId5, config = {}) {
  const spec = config.illustration || config.image;
  const options = typeof spec === "object" && spec ? spec : { image: spec };
  const dark = hass?.themes?.darkMode;
  const variant = dark == null ? null : dark ? options.image_dark : options.image_light;
  const picture = hass?.states?.[entityId5]?.attributes.entity_picture;
  const media = options.media_artwork === true && safeImage(picture);
  const url = media || safeImage(variant) || safeImage(options.image) || !spec && !config.icon && safeImage(picture);
  if (!url) return stateIcon(hass, entityId5, config);
  const columns = Math.min(16, Math.max(1, Math.trunc(Number(options.columns)) || 1));
  const rows = Math.min(16, Math.max(1, Math.trunc(Number(options.rows)) || 1));
  const selected = dark ? options.index_dark ?? options.index : options.index;
  const index = Number(selected ?? 0);
  const sprite = !media && (columns > 1 || rows > 1);
  if (sprite && (!Number.isInteger(index) || index < 0 || index >= rows * columns || selected === "")) {
    const empty2 = document.createElement("span");
    empty2.dataset.artwork = "empty";
    empty2.setAttribute("aria-hidden", "true");
    return empty2;
  }
  const img = document.createElement("img");
  img.alt = "";
  img.draggable = false;
  img.decoding = "async";
  const frame = document.createElement("span");
  frame.dataset.artwork = sprite ? "atlas" : "image";
  frame.setAttribute("aria-hidden", "true");
  frame.style.cssText = "display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none";
  img.addEventListener("error", () => frame.replaceChildren(stateIcon(hass, entityId5, config)), { once: true });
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
function runAction(hass, host, entityId5, action2 = { action: "more-info" }, origin) {
  const value = typeof action2 === "string" ? { action: action2 } : action2;
  if (!value || value.action === "none") return;
  const target = origin?.getRootNode?.().host === host ? origin : host;
  target.dispatchEvent(new CustomEvent("hass-action", {
    detail: { config: { entity: entityId5, tap_action: value }, action: "tap" },
    bubbles: true,
    composed: true,
    cancelable: true
  }));
}
var bindings = /* @__PURE__ */ new WeakMap();
function bindActions(element, hass, host, entityId5, config = {}) {
  const prev = bindings.get(element);
  if (prev) {
    Object.assign(prev, { hass, host, entityId: entityId5, config });
    return;
  }
  const ctx = { hass, host, entityId: entityId5, config };
  bindings.set(element, ctx);
  let holdTimer, tapTimer, press, held = false, dragged = false;
  const enabled = (name) => {
    const action2 = ctx.config[name + "_action"];
    return action2 && action2 !== "none" && action2.action !== "none";
  };
  const fire = (name) => {
    if (element.isConnected) runAction(ctx.hass, ctx.host, ctx.entityId, ctx.config[name + "_action"], element);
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
  const text7 = String(formatState(hass, id, attribute) ?? "—");
  const unit = numeric2 && !attribute ? String(state?.attributes?.unit_of_measurement ?? "") : "";
  const value = unit && text7.endsWith(unit) ? text7.slice(0, -unit.length).trimEnd() : text7;
  const combined = unit && !text7.endsWith(unit) ? `${text7} ${unit}` : text7;
  return { value, unit, text: combined, numeric: numeric2 };
}
function readSecondary(hass, secondary, defaultEntity) {
  if (secondary == null) return { text: "", entity: void 0 };
  if (typeof secondary !== "object") {
    const value = String(secondary);
    return entityId.test(value) ? { text: stateParts(hass, value).text, entity: value } : { text: value };
  }
  const entity2 = secondary.entity || defaultEntity;
  let text7 = secondary.text == null ? stateParts(hass, entity2, secondary.attribute).text : String(secondary.text);
  if (secondary.name) text7 = `${secondary.name} · ${text7}`;
  return { text: `${secondary.prefix ?? ""}${text7}${secondary.suffix ?? ""}`, entity: entity2 };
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
function adjustment(entity2, climate = false, temperatureUnit = "°C") {
  const attrs = entity2?.attributes || {};
  if (climate && !supportsSingleTarget(entity2)) return null;
  const value = numericValue(climate ? attrs.temperature : entity2?.state);
  const min = numericValue(climate ? attrs.min_temp : attrs.min);
  const max = numericValue(climate ? attrs.max_temp : attrs.max);
  const step = numericValue(climate ? attrs.target_temp_step ?? (temperatureUnit === "°F" ? 1 : 0.5) : attrs.step);
  if ([value, min, max, step].includes(null) || step <= 0 || min > max || ["unavailable", "unknown"].includes(entity2?.state)) return null;
  const next = (direction) => Math.min(max, Math.max(min, Number((value + direction * step).toFixed(10))));
  return { value, down: next(-1), up: next(1) };
}
function supportsSingleTarget(entity2) {
  const features2 = entity2?.attributes?.supported_features;
  if (features2 == null) return entity2?.attributes?.temperature != null;
  if (!(features2 & 1)) return false;
  return !(entity2?.state === "heat_cool" && features2 & 2);
}
function label(hass, french, english) {
  return (hass.locale?.language || hass.language || "").startsWith("fr") ? french : english;
}
function named(control, text7) {
  control.setAttribute("aria-label", text7);
  control.title = text7;
}
function button(parent, className = "control") {
  const element = document.createElement("button");
  element.type = "button";
  element.className = className;
  parent.append(element);
  return element;
}
function hasFeature(entity2, mask) {
  return !!((entity2?.attributes?.supported_features || 0) & mask);
}
function mountControls(parent, config, host) {
  const entityId5 = config.entity;
  const domain = entityId5?.split(".")[0];
  const kind = controlKind(config);
  const refreshers = [];
  let hass, entity2, unavailable, pending, slots2;
  const details2 = () => runAction(hass, host, entityId5, { action: "more-info" });
  const call = (service, data = {}) => runAction(hass, host, entityId5, {
    action: "perform-action",
    perform_action: `${domain}.${service}`,
    target: { entity_id: entityId5 },
    data
  });
  const refresh2 = (next) => {
    hass = next;
    entity2 = hass.states?.[entityId5];
    unavailable = !entity2 || ["unknown", "unavailable"].includes(entity2.state);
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
    control.addEventListener("click", () => runAction(hass, host, entityId5, { action: "toggle" }));
    refreshers.push(() => {
      named(control, entity2?.attributes?.friendly_name || config.name || entityId5);
      control.setAttribute("aria-checked", String(entity2?.state === "on"));
      control.disabled = unavailable;
    });
  } else if (["number", "climate"].includes(kind)) {
    let change = function(target) {
      if (pending || !slots2 || slots2[target] === slots2.value) return;
      pending = { before: slots2.value, timer: setTimeout(() => {
        pending = void 0;
        refresh2(hass);
      }, 5e3) };
      const value = slots2[target];
      refresh2(hass);
      call(climate ? "set_temperature" : "set_value", climate ? { temperature: value } : { value });
    };
    const climate = kind === "climate";
    const unit = () => climate ? hass.config?.unit_system?.temperature || "°C" : entity2?.attributes?.unit_of_measurement;
    refreshers.push(() => {
      slots2 = adjustment(entity2, climate, unit());
      if (pending && pending.before !== slots2?.value) {
        clearTimeout(pending.timer);
        pending = void 0;
      }
    });
    const showTarget = () => !climate || supportsSingleTarget(entity2);
    tool("mdi:minus", "Diminuer", "Decrease", () => change("down"), () => slots2 && slots2.down !== slots2.value && !pending, showTarget);
    const middle = button(parent);
    middle.addEventListener("click", details2);
    refreshers.push(() => {
      middle.hidden = !showTarget();
      const value = slots2?.value;
      middle.textContent = value == null ? "—" : `${new Intl.NumberFormat(hass.locale?.language || hass.language, { maximumFractionDigits: 10 }).format(value)}${unit() ? ` ${unit()}` : ""}`;
      named(middle, `${label(hass, "Détails", "Details")} · ${middle.textContent}`);
    });
    tool("mdi:plus", "Augmenter", "Increase", () => change("up"), () => slots2 && slots2.up !== slots2.value && !pending, showTarget);
  } else if (kind === "cover") {
    let canMove = function(open) {
      if (entity2?.attributes?.assumed_state) return true;
      const position = numericValue(entity2?.attributes?.current_position);
      if (open) return entity2?.state !== "opening" && (position === null ? entity2?.state !== "open" : position < 100);
      return entity2?.state !== "closing" && (position === null ? entity2?.state !== "closed" : position > 0);
    };
    const support = (mask) => hasFeature(entity2, mask);
    tool("mdi:chevron-up", "Ouvrir", "Open", () => call("open_cover"), () => canMove(true), () => support(1));
    tool("mdi:stop", "Arrêter", "Stop", () => call("stop_cover"), null, () => support(8));
    tool("mdi:chevron-down", "Fermer", "Close", () => call("close_cover"), () => canMove(false), () => support(2));
  } else if (kind === "media") {
    const playing = () => entity2?.state === "playing";
    const off = () => ["off", "standby"].includes(entity2?.state);
    const hide = config.hide || {};
    const power = () => off() ? "turn_on" : "turn_off";
    tool("mdi:power", "Marche / arrêt", "Power", () => call(power()), null, () => !hide.power_button && hasFeature(entity2, off() ? 128 : 256));
    tool("mdi:skip-previous", "Précédent", "Previous", () => call("media_previous_track"), () => !off(), () => !hide.previous_button && hasFeature(entity2, 16));
    tool("mdi:skip-next", "Suivant", "Next", () => call("media_next_track"), () => !off(), () => !hide.next_button && hasFeature(entity2, 32));
    const playbackService = () => playing() ? hasFeature(entity2, 1) ? "media_pause" : "media_stop" : "media_play";
    const play = tool("mdi:play", "Lecture", "Play", () => call(playbackService()), () => !off(), () => !hide.play_pause_button && hasFeature(entity2, playing() ? 1 | 4096 : 16384));
    refreshers.push(() => {
      const service = playbackService();
      const glyph = { media_pause: "pause", media_stop: "stop", media_play: "play" }[service];
      play.firstChild.icon = `mdi:${glyph}`;
      const caption = service === "media_stop" ? label(hass, "Arrêter", "Stop") : playing() ? "Pause" : label(hass, "Lecture", "Play");
      named(play, caption);
    });
    const mute = tool("mdi:volume-high", "Couper le son", "Mute", () => call("volume_mute", { is_volume_muted: !entity2?.attributes?.is_volume_muted }), () => !off(), () => !hide.volume_button && hasFeature(entity2, 8));
    refreshers.push(() => {
      const muted = entity2?.attributes?.is_volume_muted === true;
      mute.firstChild.icon = muted ? "mdi:volume-off" : "mdi:volume-high";
      mute.setAttribute("aria-pressed", String(muted));
      if (muted) named(mute, label(hass, "Rétablir le son", "Unmute"));
    });
    const stepVolume = () => !hide.volume_button && hasFeature(entity2, 1024) && !hasFeature(entity2, 4);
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
      const level = numericValue(entity2?.attributes?.volume_level);
      volume.hidden = hide.volume_button === true || !hasFeature(entity2, 4);
      volume.disabled = unavailable || off() || level === null;
      if (!volume.matches(":active")) volume.value = String(Math.round((level ?? 0) * 100));
      named(volume, "Volume");
      volume.setAttribute("aria-valuetext", `${volume.value} %`);
    });
  } else if (kind === "select") {
    const select2 = document.createElement("select");
    parent.append(select2);
    select2.addEventListener("change", () => call("select_option", { option: select2.value }));
    let lastOptions;
    refreshers.push(() => {
      const options = entity2?.attributes?.options || [];
      const signature = JSON.stringify(options);
      if (signature !== lastOptions) {
        select2.replaceChildren(...options.map((name) => new Option(name, name)));
        lastOptions = signature;
      }
      named(select2, config.name || entity2?.attributes?.friendly_name || entityId5);
      select2.value = entity2?.state ?? "";
      select2.disabled = unavailable || !options.length;
    });
  }
  return { update: refresh2, dispose() {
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
  const { entity: entity2, entity_id, value_template, ...options } = rule;
  const ids = entity_id ?? entity2 ?? defaultEntity;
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
    const entity2 = hass.states?.[ids];
    const actual = entity2 && rule.attribute ? entity2.attributes?.[rule.attribute] : entity2?.state ?? "unavailable";
    if (rule.state == null && rule.state_not == null) return void 0;
    const matches = stateValues(hass, rule.state ?? rule.state_not).some((target) => actual != null && target != null && String(actual) === String(target));
    return rule.state != null ? matches : !matches;
  }
  if (type === "numeric_state") {
    if (rule.above == null && rule.below == null) return void 0;
    const below = rule.below == null ? Infinity : numeric(hass, rule.below);
    const above = rule.above == null ? -Infinity : numeric(hass, rule.above);
    return (Array.isArray(ids) ? ids : [ids]).some((id) => {
      const entity2 = hass.states?.[id];
      const actual = numeric(hass, rule.attribute ? entity2?.attributes?.[rule.attribute] : entity2?.state);
      return Number.isFinite(actual) && actual > above && actual < below;
    });
  }
  return void 0;
}
function matchesVisibility(hass, conditions, entityId5, remote) {
  if (conditions == null) return true;
  return Array.isArray(conditions) && conditions.every((rule) => evaluate(hass, rule, entityId5, remote) === true);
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
function compactIconOptions(config, entity2, kind) {
  if (typeof config.icon_color === "string" && config.icon_color.trim()) return config;
  if (kind === "media") return config;
  if (kind === "climate") {
    const activity = { heating: "orange", preheating: "orange", cooling: "blue" }[entity2?.attributes?.hvac_action];
    return { ...config, icon_color: activity || (entity2?.state === "off" ? "var(--secondary-text-color)" : config.color) };
  }
  const state = entity2?.state ?? "";
  const reading = /\d/.test(state) || String(entity2?.attributes?.unit_of_measurement ?? "").includes("°");
  return !reading && activeIconStates.has(state) ? config : { ...config, icon_color: "var(--primary-text-color, #202124)" };
}
function fillPercentage(hass, config) {
  const { fill, entity: entity2 } = config;
  if (!fill || fill.enabled === false || !["none", "toggle"].includes(controlKind(config))) return null;
  const source = hass.states?.[entity2];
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
function setText(element, text7) {
  if (element.textContent !== text7) element.textContent = text7;
}
function secondaryText(element, text7, bold) {
  if (!bold || !text7.includes("**")) {
    setText(element, text7);
    return;
  }
  if (element.dataset.boldText === text7 && element.querySelector("strong")) return;
  element.dataset.boldText = text7;
  const parts2 = text7.split(/(\*\*[^*]+\*\*)/g);
  element.replaceChildren(...parts2.map((part) => {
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
    const style2 = config.sub_button_styles?.[options.css_class] ?? config.sub_button_styles?.[index + 1];
    return { ...options, ...style2 };
  });
}
function mountSub(parent, iconBox, opts, host, config, index) {
  const id = opts.entity || config.entity;
  const mode = opts.type === "mode_badge" && config.show_icon !== false;
  const toggle2 = opts.type === "switch" || opts.type === "toggle";
  const sub = node("button", mode ? "mode-badge" : toggle2 ? "switch" : "sub", mode ? iconBox : parent);
  sub.dataset.pinIndex = String(index + 1);
  const graphic = !toggle2 && !mode && (opts.icon || opts.show_icon === true || !opts.show_state && !opts.name) ? node("span", "sub-icon", sub) : null;
  const caption = !toggle2 ? node("span", "", sub) : null;
  let lastIcon;
  sub.classList.toggle("flat", !!opts && (opts.show_background === false || opts.color_thresholds?.background === false));
  if (toggle2) sub.setAttribute("role", "switch");
  return (hass) => {
    sub.hidden = !matchesVisibility(hass, opts.visibility ?? opts.conditions, id);
    if (sub.hidden) return;
    const entity2 = hass.states?.[id];
    const parts2 = stateParts(hass, id, opts.attribute);
    let name = opts.name ?? (opts.show_name || mode ? entity2?.attributes?.friendly_name : "");
    if (mode && !opts.name) name = entity2?.state === "on" ? "Auto" : entity2?.state === "off" ? (hass.language || "").startsWith("fr") ? "Manuel" : "Manual" : "—";
    const showState = opts.show_state ?? (!graphic && !name && !toggle2);
    const text7 = [opts.show_name === false ? "" : name, showState ? parts2.text : ""].filter(Boolean).join(" ");
    const label2 = String(text7 || name || entity2?.attributes?.friendly_name || id || "—");
    sub.setAttribute("aria-label", label2);
    sub.title = label2;
    if (caption) setText(caption, mode ? label2.charAt(0) : text7);
    if (toggle2) sub.setAttribute("aria-checked", String(entity2?.state === "on" || entity2?.state === "locked"));
    if (graphic) {
      const current = opts.icon || entity2?.attributes?.icon;
      if (!graphic.firstChild || current !== lastIcon) {
        graphic.replaceChildren(current ? createIcon(current) : createArtwork(hass, id, {}));
        lastIcon = current;
      }
      if (graphic.firstChild?.localName === "ha-state-icon") {
        graphic.firstChild.hass = hass;
        graphic.firstChild.stateObj = entity2;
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
    const action2 = toggle2 || mode ? { action: "toggle" } : id ? moreInfo : noAction;
    bindActions(sub, hass, host, id, { ...opts, tap_action: opts.tap_action ?? action2 });
  };
}
function mount(root2, config) {
  const style2 = node("style");
  style2.textContent = compactStyles;
  const card = node("ha-card");
  root2.replaceChildren(style2, card);
  const gauge = node("div", "gauge", card);
  const main = node("button", "main", card);
  const identity = node("div", "identity", card);
  const iconBox = node("span", "icon-box", identity);
  const artwork = node("span", "icon", iconBox);
  const words3 = node("span", "words", identity);
  const name = node("span", "name", words3);
  const secondary = node("button", "secondary", words3);
  const isPill = config.value_style === "button" && !!config.entity;
  const value = node(config.entity ? "button" : "span", "value", card);
  const reading = node("span", "reading", value);
  const unit = node("span", "unit", value);
  const subs = node("div", "subs", card);
  const controls = node("div", "controls", card);
  if (config.sub_buttons_position === "end") card.append(subs);
  const native = mountControls(controls, config, root2.host);
  const subUpdates = subOptions(config).map((opts, index) => mountSub(subs, iconBox, opts, root2.host, config, index));
  const ids = collectEntityIds(config);
  let lastArt, badge;
  function update(hass) {
    const id = config.entity, entity2 = hass.states?.[id];
    const kind = controlKind(config);
    const valueMode = config.compact_mode === "value";
    const primary = config.name ?? entity2?.attributes?.friendly_name ?? id ?? "—";
    const hasAction = !!id || [config.tap_action, config.hold_action, config.double_tap_action].some(Boolean);
    const action2 = config.tap_action ?? (id ? moreInfo : noAction);
    main.hidden = !hasAction;
    main.setAttribute("aria-label", String(primary));
    bindActions(main, hass, root2.host, id, { ...config, tap_action: action2 });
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
    let parts2 = stateParts(hass, id, config.attribute);
    if (config.state != null) {
      const custom = String(config.state);
      const match = custom.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);
      parts2 = { text: custom, value: match ? match[1].trim() : custom, unit: match?.[2] || "", numeric: numericValue(custom) !== null || !!match };
    }
    value.hidden = !valueMode || config.show_state === false || kind === "number" || kind === "climate" || !id && config.state == null;
    value.classList.toggle("button", isPill);
    value.classList.toggle("flat", config.value_background === false);
    value.classList.toggle("textual", !parts2.numeric && !/^\d+:\d\d(:\d\d)?$/.test(parts2.value));
    if (id) {
      bindActions(value, hass, root2.host, id, { tap_action: moreInfo });
      value.setAttribute("aria-label", `${primary} · ${parts2.text}`);
    }
    setText(reading, parts2.value);
    setText(unit, parts2.unit);
    unit.hidden = !parts2.unit;
    const detail = readSecondary(hass, config.secondary, id);
    if (config.secondary == null && !valueMode && config.show_state !== false && (id || config.state != null)) {
      detail.text = kind === "media" && entity2?.attributes?.media_title ? [entity2.attributes.media_title, entity2.attributes.media_artist].filter(Boolean).join(" · ") : parts2.text;
    }
    secondary.hidden = !detail.text;
    secondary.classList.toggle("multiline", config.multiline === true);
    secondary.classList.toggle("action", !!detail.entity);
    secondary.tabIndex = detail.entity ? 0 : -1;
    if (detail.entity) bindActions(secondary, hass, root2.host, detail.entity, { tap_action: moreInfo });
    secondaryText(secondary, detail.text, config.secondary_bold);
    const artworkKey2 = [!!entity2, entity2?.attributes?.entity_picture, entity2?.attributes?.icon, hass.themes?.darkMode];
    if (!lastArt || artworkKey2.some((key, i) => key !== lastArt[i])) {
      artwork.replaceChildren(createArtwork(hass, id, config));
      lastArt = artworkKey2;
    }
    if (artwork.firstChild?.localName === "ha-state-icon") {
      artwork.firstChild.hass = hass;
      artwork.firstChild.stateObj = entity2;
    }
    applyIndicatorStyle(artwork, compactIconOptions(config, entity2, kind), hass, id);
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
function renderCompact(root2, config, hass) {
  let view2 = views.get(root2);
  if (!view2 || view2.config !== config || view2.card.parentNode !== root2) {
    view2?.dispose();
    view2 = mount(root2, config);
    views.set(root2, view2);
  }
  view2.update(hass);
}
function disposeCompact(root2) {
  views.get(root2)?.dispose();
  views.delete(root2);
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
function viewFor(root2) {
  const previous = views2.get(root2);
  if (previous?.card.parentNode === root2) return previous;
  const style2 = document.createElement("style");
  style2.textContent = css;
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
  const art2 = node2("span", "art");
  art2.setAttribute("aria-hidden", "true");
  const footer = node2("div", "footer");
  const buttons = node2("div", "buttons");
  const alert = node2("span", "alert");
  footer.append(secondary, buttons);
  body.append(icon, title, value, art2, footer);
  card.append(surface2, body, alert);
  root2.replaceChildren(style2, card);
  const result = { card, body, surface: surface2, icon, title, value, number, unit, secondary, art: art2, buttons, alert, subViews: /* @__PURE__ */ new Map() };
  views2.set(root2, result);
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
  const parts2 = bold ? String(value).split(/(\*\*[^*\n]+\*\*)/g) : [String(value)];
  const result = parts2.map((part, i) => {
    if (i % 2 === 0) return document.createTextNode(part);
    const strong = document.createElement("strong");
    strong.textContent = part.slice(2, -2);
    return strong;
  });
  element.replaceChildren(...result);
}
function setArtwork(wrapper, hass, entity2, config) {
  const key = JSON.stringify([entity2, config.icon, config.image, config.illustration, hass.themes?.darkMode, hass.states?.[entity2]?.attributes?.entity_picture, hass.states?.[entity2]?.attributes?.icon, !!hass.states?.[entity2]]);
  if (wrapper._signatureArt !== key) {
    wrapper.replaceChildren(createArtwork(hass, entity2, config));
    wrapper._signatureArt = key;
  }
  const image = wrapper.firstElementChild;
  if (image?.localName === "ha-state-icon") {
    image.hass = hass;
    image.stateObj = hass.states?.[entity2];
  }
  return image;
}
function squareSubButtons(config) {
  const fields = config.sub_buttons;
  if (!Array.isArray(fields)) return [];
  return fields.map((item, index) => {
    const button2 = typeof item === "string" ? { entity: item } : item;
    if (!button2 || typeof button2 !== "object") return null;
    const styles3 = config.sub_button_styles || {};
    const style2 = styles3[button2.css_class] ?? styles3[index + 1] ?? {};
    return { ...style2, ...button2, entity: button2.entity || config.entity, index };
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
function updateSubButtons(view2, root2, config, hass) {
  const { buttons, card, subViews } = view2;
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
    element.dataset.pinIndex = String(button2.index + 1);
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
    bindActions(element, hass, root2.host, button2.entity, actionsFor(button2));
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
function renderSquare(root2, config, hass) {
  const v = viewFor(root2);
  const { card, surface: surface2, icon, title, value, number, unit, secondary, art: art2, alert } = v;
  const id = config.entity;
  const entity2 = hass.states?.[id];
  const name = config.name ?? entity2?.attributes?.friendly_name ?? id ?? "";
  const secondaryValue = readSecondary(hass, config.secondary, id);
  const hasSecondary = secondaryValue.text.trim() !== "";
  const mainValue = config.state == null ? stateParts(hass, id, config.attribute) : { value: String(config.state), unit: "", text: String(config.state) };
  const units = config.unit ?? mainValue.unit;
  const illustration = config.illustration || config.image;
  let illustrated = false;
  if (illustration) {
    const result = setArtwork(art2, hass, id, config);
    illustrated = !!result && (result.localName === "img" || !!result.querySelector("img"));
  }
  art2.hidden = !illustrated;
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
  bindActions(value, hass, root2.host, id, details);
  secondary.hidden = !hasSecondary;
  secondaryText2(secondary, secondaryValue.text, config.secondary_bold === true);
  secondary.title = secondaryValue.text;
  secondary.disabled = !secondaryValue.entity;
  secondary.style.pointerEvents = secondaryValue.entity ? "" : "none";
  if (secondaryValue.entity) bindActions(secondary, hass, root2.host, secondaryValue.entity, details);
  surface2.setAttribute("aria-label", name);
  bindActions(surface2, hass, root2.host, id, config);
  updateSubButtons(v, root2, config, hass);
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
function available(entity2) {
  return !!entity2 && !["unknown", "unavailable"].includes(entity2.state);
}
function can(entity2, feature) {
  return (Number(entity2?.attributes?.supported_features) & feature) !== 0;
}
function activityControl(item, entity2) {
  if (item.control && item.control !== "auto") return item.control;
  const domain = item.entity.split(".")[0];
  if (toggleDomains.has(domain)) return "power";
  if (domain !== "media_player") return "none";
  const device = entity2?.attributes?.device_class;
  if (device === "receiver" && can(entity2, features.volume)) return "volume";
  if (["tv", "projector"].includes(device) && can(entity2, features.turn_on | features.turn_off)) return "power";
  if (can(entity2, features.play | features.pause)) return "play_pause";
  if (can(entity2, features.volume)) return "volume";
  return can(entity2, features.turn_on | features.turn_off) ? "power" : "none";
}
function activityCommand(item, entity2, mode) {
  if (!available(entity2)) return;
  const domain = item.entity.split(".")[0];
  const off = offStates.has(entity2.state);
  if (mode === "power") {
    const verb = off ? "turn_on" : "turn_off";
    if (toggleDomains.has(domain) || domain === "media_player" && can(entity2, features[verb])) return domain + "." + verb;
  }
  if (domain !== "media_player") return;
  if (mode === "volume" && can(entity2, features.volume)) return "media_player.volume_set";
  if (mode === "play_pause") {
    const playing = entity2.state === "playing" || entity2.state === "buffering";
    if (can(entity2, playing ? features.pause : features.play)) return playing ? "media_player.media_pause" : "media_player.media_play";
  }
}
function timeLabel(seconds) {
  const n = Math.floor(seconds);
  if (typeof seconds !== "number" || !Number.isFinite(n) || n < 0) return "";
  const pad = (x) => String(x).padStart(2, "0");
  if (n >= 3600) return Math.floor(n / 3600) + ":" + pad(Math.floor(n / 60) % 60) + ":" + pad(n % 60);
  return Math.floor(n / 60) + ":" + pad(n % 60);
}
function activityDetail(hass, item, entity2, mode) {
  if (item.secondary === false) return "";
  if (item.secondary != null) return readSecondary(hass, item.secondary, item.entity).text;
  if (!available(entity2)) return formatState(hass, item.entity);
  const a = entity2.attributes;
  if (mode === "volume" && a.source) return a.source;
  if (item.entity.startsWith("media_player.") && !offStates.has(entity2.state) && a.media_title) {
    return [a.media_title, timeLabel(a.media_position)].filter(Boolean).join(" · ");
  }
  return formatState(hass, item.entity);
}
function send(row, level) {
  const { current, host } = row;
  const service = activityCommand(current.item, current.entity, current.mode);
  if (!service) return;
  const action2 = { action: "perform-action", perform_action: service, target: { entity_id: current.item.entity } };
  if (service.endsWith(".volume_set")) action2.data = { volume_level: level / 100 };
  runAction(current.hass, host, current.item.entity, action2, level == null ? row.command : row.input);
}
function makeRow(host) {
  const el = node3("article", "activity");
  const main = node3("button", "main"), art2 = node3("span", "art"), copy = node3("span", "copy");
  const name = node3("span", "name"), detail = node3("span", "detail");
  copy.append(name, detail);
  main.append(art2, copy);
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
  const row = { el, host, main, art: art2, name, detail, command, glyph, volume, input, output };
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
function updateRow(row, item, config, hass, labels3) {
  const previous = row.current?.hass;
  const policyChanged = row.policyParent !== config || row.policyItem !== item;
  if (!policyChanged && previous && previous.connection === hass.connection && previous.locale === hass.locale && previous.themes === hass.themes && previous.entities === hass.entities && previous.config === hass.config && previous.localize === hass.localize && previous.language === hass.language && row.ids.every((id) => previous.states?.[id] === hass.states?.[id]) && row.alertSensors.every((id) => previous.states?.[id] === hass.states?.[id])) return;
  const entity2 = hass.states?.[item.entity];
  const mode = activityControl(item, entity2);
  row.current = { hass, item, entity: entity2, mode };
  const title = item.name ?? entity2?.attributes?.friendly_name ?? item.entity;
  row.el.setAttribute("aria-label", title);
  row.name.textContent = title;
  row.detail.textContent = activityDetail(hass, item, entity2, mode);
  row.main.title = [title, row.detail.textContent].filter(Boolean).join(" · ");
  bindActions(row.main, hass, row.host, item.entity, item);
  const artKey = JSON.stringify([
    item.entity,
    item.illustration || item.image,
    item.icon,
    entity2?.attributes?.entity_picture,
    entity2?.attributes?.icon,
    hass.themes?.darkMode,
    !!entity2
  ]);
  if (row.artKey !== artKey) {
    const art2 = createArtwork(hass, item.entity, item);
    if (row.artwork) row.artwork.replaceWith(art2);
    else row.art.append(art2);
    row.artwork = art2;
    row.artKey = artKey;
  } else if (row.artwork.localName === "ha-state-icon") {
    row.artwork.hass = hass;
    row.artwork.stateObj = entity2;
  }
  if (policyChanged) {
    row.policyParent = config;
    row.policyItem = item;
    row.policy = { alert_manager: activityAlertPolicy(config.alert_manager, item.alert_manager) };
    row.alertSensors = alertSourceIds(row.policy);
    row.ids = collectEntityIds(item);
  }
  const sources = row.alertSensors.map((id) => hass.states?.[id]);
  if (policyChanged || row.lang !== labels3 || sources.some((v, i) => row.sources[i] !== v)) {
    const badge = makeAlertBadge(hass, row.policy, row.ids);
    row.badge?.remove();
    if (badge) row.art.append(badge);
    row.badge = badge;
    row.sources = sources;
    row.lang = labels3;
    applyAlertTint(row.el, hass, row.policy, row.ids);
  }
  const service = activityCommand(item, entity2, mode);
  row.command.hidden = !["power", "play_pause"].includes(mode);
  row.volume.hidden = mode !== "volume";
  if (!row.command.hidden) {
    const playing = ["playing", "buffering"].includes(entity2?.state);
    const on = available(entity2) && !offStates.has(entity2.state);
    row.glyph.icon = mode === "power" ? "mdi:power" : playing ? "mdi:pause" : "mdi:play";
    row.command.dataset.mode = mode;
    row.command.disabled = !service;
    const label2 = mode === "power" ? labels3[on ? 5 : 4] : labels3[playing ? 7 : 6];
    row.command.title = label2 + " · " + title;
    row.command.setAttribute("aria-label", row.command.title);
    if (mode === "power") row.command.setAttribute("aria-pressed", String(on));
    else row.command.removeAttribute("aria-pressed");
  }
  if (mode === "volume") {
    const value = entity2?.attributes?.volume_level;
    const known = typeof value === "number" && Number.isFinite(value);
    const percentage = known ? Math.round(Math.max(0, Math.min(1, value)) * 100) : null;
    row.input.disabled = !service || !known;
    row.input.setAttribute("aria-label", labels3[8] + " · " + title);
    const changed = percentage !== row.serverLevel;
    row.serverLevel = percentage;
    if (!row.dragging && changed) {
      row.input.value = String(percentage ?? 0);
      row.output.textContent = known ? percentage + " %" : "—";
    }
  }
}
function updateNavigation(view2) {
  const { rail, prev, next } = view2;
  const overflow = rail.scrollWidth > rail.clientWidth + 1;
  prev.hidden = next.hidden = !overflow;
  const pos = Math.abs(rail.scrollLeft);
  prev.disabled = pos <= 1;
  next.disabled = pos >= rail.scrollWidth - rail.clientWidth - 1;
}
function page(view2, direction) {
  const { rail } = view2;
  const width = rail.firstElementChild?.getBoundingClientRect().width;
  if (!width) return;
  const sign = getComputedStyle(rail).direction === "rtl" ? -1 : 1;
  rail.scrollBy({ left: direction * sign * (width + 7), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}
function createView(root2) {
  const style2 = document.createElement("style");
  style2.textContent = css2;
  const frame = node3("div", "carousel"), rail = node3("div", "rail");
  rail.tabIndex = 0;
  rail.setAttribute("role", "region");
  const prev = node3("button", "step"), next = node3("button", "step"), empty2 = node3("div", "empty");
  prev.append(createIcon("mdi:chevron-left"));
  next.append(createIcon("mdi:chevron-right"));
  prev.hidden = next.hidden = true;
  frame.append(prev, rail, next, empty2);
  root2.replaceChildren(style2, frame);
  const view2 = { root: root2, frame, rail, prev, next, empty: empty2, rows: /* @__PURE__ */ new Map(), subscriptions: /* @__PURE__ */ new Map() };
  prev.addEventListener("click", () => page(view2, -1));
  next.addEventListener("click", () => page(view2, 1));
  rail.addEventListener("scroll", () => updateNavigation(view2), { passive: true });
  view2.observer = new ResizeObserver(() => updateNavigation(view2));
  view2.observer.observe(rail);
  views3.set(root2, view2);
  return view2;
}
function clearSubscriptions(view2) {
  for (const entry of view2.subscriptions.values()) {
    entry.disposed = true;
    entry.stop?.();
  }
  view2.subscriptions.clear();
}
function watchConditions(view2, config, hass) {
  if (view2.config === config && view2.connection === hass.connection) return;
  if (view2.connection !== hass.connection) clearSubscriptions(view2);
  const desired = /* @__PURE__ */ new Map();
  view2.itemRules = /* @__PURE__ */ new WeakMap();
  view2.config = config;
  view2.connection = hass.connection;
  function refresh2() {
    if (view2.refreshPending) return;
    view2.refreshPending = true;
    queueMicrotask(() => {
      view2.refreshPending = false;
      if (views3.get(view2.root) === view2) renderActivities(view2.root, view2.config, view2.hass);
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
    const existing = desired.get(key) ?? view2.subscriptions.get(key);
    const entry = existing ?? {};
    desired.set(key, entry);
    entries.set(rule, entry);
    if (existing) return;
    if (screen) {
      const media = matchMedia(rule.media_query);
      media.addEventListener("change", refresh2);
      entry.stop = () => media.removeEventListener("change", refresh2);
    } else {
      hass.connection.subscribeMessage((msg) => {
        if (entry.disposed) return;
        const result = typeof msg.result === "boolean" ? msg.result : void 0;
        if (entry.result !== result) {
          entry.result = result;
          refresh2();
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
      view2.itemRules.set(item, entries);
      item.visibility.forEach((rule) => visit(rule, item, entries));
    }
  }
  for (const [key, entry] of view2.subscriptions) {
    if (!desired.has(key)) {
      entry.disposed = true;
      entry.stop?.();
    }
  }
  view2.subscriptions = desired;
}
function setEmptyVisibility(view2, hidden) {
  const host = view2.root.host;
  if (hidden && !host.hidden) {
    view2.ownsHidden = true;
    host.hidden = true;
  } else if (!hidden && view2.ownsHidden) {
    view2.ownsHidden = false;
    host.hidden = false;
  } else return;
  host.dispatchEvent(new CustomEvent("card-visibility-changed", {
    detail: { value: !host.hidden },
    bubbles: true,
    composed: true
  }));
}
function disposeActivities(root2) {
  const view2 = views3.get(root2);
  if (!view2) return;
  views3.delete(root2);
  clearSubscriptions(view2);
  view2.observer.disconnect();
  for (const row of view2.rows.values()) clearTimeout(row.reconcile);
  setEmptyVisibility(view2, false);
}
function renderActivities(root2, config, hass) {
  const view2 = views3.get(root2) ?? createView(root2);
  view2.hass = hass;
  watchConditions(view2, config, hass);
  const lang = String(hass.language ?? hass.locale?.language ?? "en").toLowerCase().split("-")[0];
  const labels3 = words[lang] ?? words.en;
  view2.prev.setAttribute("aria-label", labels3[2]);
  view2.next.setAttribute("aria-label", labels3[3]);
  view2.rail.setAttribute("aria-label", config.name ?? labels3[0]);
  const visible = /* @__PURE__ */ new Map();
  for (const [index, item] of (config.items ?? []).entries()) {
    if (typeof item?.entity === "string" && matchesVisibility(
      hass,
      item.visibility,
      item.entity,
      (rule) => view2.itemRules.get(item)?.get(rule)?.result
    )) visible.set(index, item);
  }
  for (const [index, row] of view2.rows) {
    if (!visible.has(index)) {
      clearTimeout(row.reconcile);
      row.el.remove();
      view2.rows.delete(index);
    }
  }
  let previous = null;
  for (const [index, item] of visible) {
    let row = view2.rows.get(index);
    if (!row) {
      row = makeRow(root2.host);
      row.el.dataset.pinIndex = String(index + 1);
      view2.rows.set(index, row);
      view2.rail.insertBefore(row.el, previous ? previous.nextElementSibling : view2.rail.firstElementChild);
    }
    updateRow(row, item, config, hass, labels3);
    previous = row.el;
  }
  view2.rail.hidden = !visible.size;
  view2.empty.hidden = !!visible.size;
  view2.empty.textContent = labels3[1];
  setEmptyVisibility(view2, !visible.size && config.hide_empty === true && !root2.host.editMode && !root2.host.preview);
  updateNavigation(view2);
}

// src/templates.js
var pools = /* @__PURE__ */ new WeakMap();
var actionKeys = /* @__PURE__ */ new Set(["tap_action", "hold_action", "double_tap_action", "visibility", "alert_manager", "pin", "signature_pin", "reactions", "signature_reactions"]);
var hasTemplate = (value) => typeof value === "string" && /{[{%#]/.test(value);
function compileTemplates(config) {
  const fields = [];
  function visit(value, path, entity2) {
    if (hasTemplate(value)) {
      fields.push({ path, template: value, entity: entity2 });
    } else if (value && typeof value === "object") {
      const primary = config.layout === "flow" && path.at(-2) === "slots" ? value.primary : null;
      const source = typeof primary === "string" && primary.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1];
      const current = value.entity || source || entity2;
      for (const [key, child] of Object.entries(value)) {
        if (key !== "entity" && !actionKeys.has(key)) visit(child, [...path, key], current);
      }
    }
  }
  visit(config, [], config.entity);
  return fields;
}
function acquire(connection, field4, listener) {
  let pool = pools.get(connection);
  if (!pool) pools.set(connection, pool = /* @__PURE__ */ new Map());
  const key = JSON.stringify([field4.template, field4.entity || ""]);
  let entry = pool.get(key);
  if (!entry) {
    entry = { listeners: /* @__PURE__ */ new Set(), value: "" };
    pool.set(key, entry);
    const message = { type: "render_template", template: field4.template, strict: false, report_errors: true };
    if (field4.entity) message.variables = { entity: field4.entity, config: { entity: field4.entity } };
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
  for (const field4 of fields) {
    const target = field4.path.slice(0, -1).reduce((object3, key2) => object3[key2], rendered);
    const key = field4.path.at(-1);
    const sources = [...new Set(Array.from(field4.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g), (match) => match[1] || match[2]))];
    const linked = key === "secondary" && sources.length === 1;
    target[key] = linked ? { text: "", entity: sources[0] } : "";
    if (connection?.subscribeMessage) releases.push(acquire(connection, field4, (value) => {
      if ((linked ? target[key].text : target[key]) === value) return;
      target[key] = linked ? { text: value, entity: sources[0] } : value;
      update();
    }));
  }
  return { config: rendered, dispose() {
    for (const release of releases) release();
  } };
}

// src/families.js
var families = {
  tiles: ["compact", "square", "room", "panel"],
  activities: ["activities"],
  structure: ["header", "navigation"],
  weather: ["weather", "wind_rose"],
  flow: ["flow", "energy_balance"]
};
var familyOf = (layout) => Object.keys(families).find((key) => families[key].includes(layout)) ?? "tiles";
var layoutOf = (config) => config?.layout ?? "compact";
function rendererOf(config) {
  const layout = layoutOf(config);
  if (["compact", "panel"].includes(layout) && ["hue", "irrigation"].includes(config?.preset)) return config.preset;
  return layout;
}
var entityId2 = (id) => typeof id === "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(id);
function validateConfig(config) {
  const layout = layoutOf(config);
  if (!config || !Object.values(families).some((list) => list.includes(layout))) throw Error("Signature Cards: unknown layout.");
  if (config.preset && !["hue", "irrigation"].includes(config.preset)) throw Error("Signature Cards: unknown equipment preset.");
  if (config.preset && !["compact", "panel"].includes(layout)) throw Error("Signature Cards: equipment presets use compact or panel.");
  if (config.entity && !entityId2(config.entity)) throw Error("Signature Cards: invalid entity.");
  if (config.preset) return;
  if (layout === "square" || layout === "compact" && config.state == null && !config.name) {
    if (!entityId2(config.entity)) throw Error("Signature Cards: choose an entity.");
  }
  if (layout === "activities" && (!Array.isArray(config.items) || config.items.some((item) => !entityId2(item?.entity)))) {
    throw Error("Signature Cards: items must be a list of objects with an entity.");
  }
  if (layout === "navigation" && config.items && !Array.isArray(config.items)) throw Error("Signature Cards: navigation items must be a list.");
}
function gridOptions(config) {
  const kind = rendererOf(config);
  if (kind === "square") return { columns: 6, rows: 2, min_columns: 3, min_rows: 2 };
  if (kind === "room") return { columns: 6, rows: "auto", min_columns: 3, min_rows: 1 };
  const fixed = ["compact", "activities", "energy_balance"].includes(kind) || kind === "weather" && config.presentation === "strip";
  return { columns: 12, rows: fixed ? 1 : "auto", min_columns: kind === "activities" ? 4 : 3, min_rows: 1 };
}

// src/equipment-fields.js
var equipmentLabels = {
  family: ["Famille", "Family"],
  preset: ["Préréglage", "Preset"],
  path: ["Chemin ou #popup", "View path or #popup"],
  variant: ["Présentation", "Presentation"],
  room_mode: ["Disposition", "Arrangement"],
  room_control_columns: ["Colonnes de commandes", "Control columns"],
  temperature_entity: ["Température", "Temperature"],
  humidity_entity: ["Humidité", "Humidity"],
  media_layout: ["Lecteur média", "Media layout"],
  information: ["Informations", "Readings"],
  media_progress: ["Progression de lecture", "Playback progress"],
  footer_width: ["Largeur de la barre (px)", "Bar width (px)"],
  footer_bottom_offset: ["Marge inférieure (px)", "Bottom offset (px)"],
  mobile_margin: ["Marge mobile (px)", "Mobile margin (px)"],
  mode: ["Mode éclairage", "Light mode"],
  role: ["Vue arrosage", "Irrigation view"],
  calendar: ["Calendrier", "Calendar"],
  stations: ["Stations", "Stations"],
  popup: ["Popup associée", "Linked popup"],
  logging_entity: ["Entité de journalisation", "Logging entity"],
  logging_attribute: ["Attribut du journal", "Logging attribute"],
  selected: ["Sélection", "Selected"],
  palette: ["Palette", "Palette"],
  lights: ["Lumières", "Lights"],
  scenes: ["Scènes", "Scenes"],
  pin: ["Protection par code PIN", "PIN protection"],
  reactions: ["Réactions", "Reactions"],
  links: ["Destinations", "Destinations"],
  addLink: ["Ajouter une destination", "Add destination"],
  newLink: ["Nouvelle destination", "New destination"]
};
var choice = (value, fr, en) => [value, fr, en];
var familyChoices = [
  choice("tiles", "Tuiles et équipements", "Tiles and equipment"),
  choice("activities", "Activités", "Activities"),
  choice("structure", "Structure du dashboard", "Dashboard structure"),
  choice("weather", "Météo", "Weather"),
  choice("flow", "Flux et bilans", "Flows and balances")
];
var layoutChoices = [
  choice("compact", "Compact", "Compact"),
  choice("square", "Carré", "Square"),
  choice("room", "Pièce", "Room"),
  choice("panel", "Panneau", "Panel"),
  choice("activities", "Carrousel", "Carousel"),
  choice("header", "En-tête", "Header"),
  choice("navigation", "Barre de navigation", "Navigation bar"),
  choice("weather", "Prévisions", "Forecast"),
  choice("wind_rose", "Rose des vents", "Wind rose"),
  choice("flow", "Schéma de flux", "Flow diagram"),
  choice("energy_balance", "Bilan journalier", "Daily balance")
];
var presetChoices = [choice("default", "Aucun", "None"), choice("hue", "Éclairage Hue", "Hue lighting"), choice("irrigation", "Arrosage", "Irrigation")];
var opt = (...values) => values.map((v) => Array.isArray(v) ? choice(...v) : choice(v, v, v));
var equipmentChoices = {
  room_mode: opt(["classic", "Classique", "Classic"], ["illustrated", "Illustrée", "Illustrated"]),
  media_layout: opt(["classic", "Classique", "Classic"], ["aligned", "Aligné", "Aligned"], ["expanded", "Étendu", "Expanded"]),
  mode: opt(["light", "Lumière", "Light"], ["brightness", "Luminosité", "Brightness"], ["scene", "Scène", "Scene"], ["animation", "Animation", "Animation"], ["popup", "Groupe de lumières", "Light group"]),
  role: opt(["next", "Prochain départ", "Next start"], ["history", "Historique", "History"], ["empty", "État du calendrier", "Calendar status"], ["weekdays", "Jours de la semaine", "Weekdays"])
};
function equipmentFields(config) {
  switch (config.preset || config.layout) {
    case "room":
      return ["room_mode", "temperature_entity", "humidity_entity", "room_control_columns"];
    case "panel":
      return [["variant", opt(["classic", "Classique", "Classic"], ["heading", "Titre", "Heading"], ["strip", "Bandeau", "Strip"])], "information", "media_layout", "media_progress"];
    case "header":
      return [["variant", opt(["page", "Page", "Page"], ["section", "Section", "Section"])]];
    case "navigation":
      return ["footer_width", "footer_bottom_offset", "mobile_margin"];
    case "irrigation":
      return ["role", "calendar", "stations", "popup", "logging_entity", "logging_attribute"];
    case "hue":
      return ["mode", ...config.mode === "popup" ? ["lights", "scenes"] : config.mode === "scene" ? ["palette", "selected"] : []];
    default:
      return [];
  }
}

// src/pin-hash.js
function hashPin(pin) {
  if (typeof pin !== "string" || !/^[0-9]*$/.test(pin)) throw new Error("Invalid numeric PIN");
  const constants = [
    1116352408,
    1899447441,
    3049323471,
    3921009573,
    961987163,
    1508970993,
    2453635748,
    2870763221,
    3624381080,
    310598401,
    607225278,
    1426881987,
    1925078388,
    2162078206,
    2614888103,
    3248222580,
    3835390401,
    4022224774,
    264347078,
    604807628,
    770255983,
    1249150122,
    1555081692,
    1996064986,
    2554220882,
    2821834349,
    2952996808,
    3210313671,
    3336571891,
    3584528711,
    113926993,
    338241895,
    666307205,
    773529912,
    1294757372,
    1396182291,
    1695183700,
    1986661051,
    2177026350,
    2456956037,
    2730485921,
    2820302411,
    3259730800,
    3345764771,
    3516065817,
    3600352804,
    4094571909,
    275423344,
    430227734,
    506948616,
    659060556,
    883997877,
    958139571,
    1322822218,
    1537002063,
    1747873779,
    1955562222,
    2024104815,
    2227730452,
    2361852424,
    2428436474,
    2756734187,
    3204031479,
    3329325298
  ];
  const state = [1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225];
  const bytes = Array.from(pin, (digit) => digit.charCodeAt(0)), length = bytes.length * 8;
  bytes.push(128);
  while (bytes.length % 64 !== 56) bytes.push(0);
  for (let i = 7; i >= 0; i--) bytes.push(Math.floor(length / 2 ** (8 * i)) & 255);
  const rotate = (value, count) => value >>> count | value << 32 - count;
  for (let offset = 0; offset < bytes.length; offset += 64) {
    const words3 = new Uint32Array(64);
    for (let i = 0; i < 16; i++) {
      const start = offset + i * 4;
      words3[i] = bytes[start] << 24 | bytes[start + 1] << 16 | bytes[start + 2] << 8 | bytes[start + 3];
    }
    for (let i = 16; i < 64; i++) {
      const x = words3[i - 15], y = words3[i - 2];
      const small0 = rotate(x, 7) ^ rotate(x, 18) ^ x >>> 3;
      const small1 = rotate(y, 17) ^ rotate(y, 19) ^ y >>> 10;
      words3[i] = words3[i - 16] + small0 + words3[i - 7] + small1 >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = state;
    for (let i = 0; i < 64; i++) {
      const large1 = rotate(e, 6) ^ rotate(e, 11) ^ rotate(e, 25);
      const choice3 = e & f ^ ~e & g;
      const first = h + large1 + choice3 + constants[i] + words3[i] >>> 0;
      const large0 = rotate(a, 2) ^ rotate(a, 13) ^ rotate(a, 22);
      const majority = a & b ^ a & c ^ b & c;
      const second = large0 + majority >>> 0;
      h = g;
      g = f;
      f = e;
      e = d + first >>> 0;
      d = c;
      c = b;
      b = a;
      a = first + second >>> 0;
    }
    [a, b, c, d, e, f, g, h].forEach((value, index) => {
      state[index] = state[index] + value >>> 0;
    });
  }
  return state.map((value) => value.toString(16).padStart(8, "0")).join("");
}

// src/pin-editor.js
var labels = {
  en: {
    enabled: "Protect actions with a PIN",
    scope: "Protected actions",
    card: "Whole card",
    buttons: "Sub-buttons only",
    sub_buttons: "Sub-buttons (empty for all)",
    users: "Home Assistant accounts (empty for everyone)",
    code: "New PIN",
    save: "Save PIN",
    replace: "Replace PIN",
    present: "A PIN is configured.",
    missing: "Set a PIN to allow protected actions.",
    invalid: "Use digits only.",
    button: "Sub-button"
  },
  fr: {
    enabled: "Protéger les actions par un PIN",
    scope: "Actions à protéger",
    card: "Toute la carte",
    buttons: "Sous-boutons uniquement",
    sub_buttons: "Sous-boutons (vide pour tous)",
    users: "Comptes Home Assistant (vide pour tout le monde)",
    code: "Nouveau code PIN",
    save: "Enregistrer le code",
    replace: "Remplacer le code",
    present: "Un code PIN est défini.",
    missing: "Définissez un code pour autoriser les actions protégées.",
    invalid: "Utilisez uniquement des chiffres.",
    button: "Sous-bouton"
  }
};
function editPinOptions(previous, changes) {
  const next = { ...previous && typeof previous === "object" ? previous : {}, ...changes };
  if (!next.code_hash && /^[0-9]+$/.test(String(next.code ?? ""))) next.code_hash = hashPin(String(next.code));
  delete next.code;
  delete next.new_code;
  return next;
}
function selections(choices2, selected) {
  const options = new Map(choices2.map((entry) => [entry.value, entry]));
  for (const id of selected) if (!options.has(id)) options.set(id, { value: id, label: id });
  return [...options.values()];
}
var strings = (list) => Array.isArray(list) ? list.map(String) : [];
var SignaturePinEditor = class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }
  set value(newValue) {
    if (this._input && this._value?.code_hash !== newValue?.code_hash) this._input.value = "";
    this._value = newValue;
    this._render();
  }
  set cardConfig(config) {
    this._cardConfig = config;
    this._render();
  }
  set hass(hass) {
    this._hass = hass;
    this._render();
  }
  connectedCallback() {
    this._render();
  }
  disconnectedCallback() {
    if (this._input) this._input.value = "";
  }
  _build() {
    const form = document.createElement("ha-form");
    form.computeLabel = (field4) => field4.label;
    form.addEventListener("value-changed", (event) => {
      event.stopPropagation();
      if (event.target !== form) return;
      const changes = {};
      for (const field4 of form.schema) {
        const key = field4.name;
        const value = event.detail.value[key] ?? (field4.selector.select?.multiple ? [] : form.data[key]);
        if (JSON.stringify(value) !== JSON.stringify(form.data[key])) changes[key] = value;
      }
      if (Object.keys(changes).length) this._emit(changes);
    });
    this._form = form;
    const label2 = document.createElement("label");
    const text7 = document.createElement("span");
    const input = document.createElement("input");
    input.type = "password";
    input.autocomplete = "new-password";
    input.inputMode = "numeric";
    input.addEventListener("input", () => this._updateCode());
    label2.append(text7, input);
    const save = document.createElement("button");
    save.type = "button";
    save.addEventListener("click", () => {
      if (!/^[0-9]+$/.test(input.value)) return;
      const code_hash = hashPin(input.value);
      input.value = "";
      this._emit({ code_hash });
    });
    const status = document.createElement("span");
    status.setAttribute("role", "status");
    const controls = document.createElement("div");
    controls.append(label2, save, status);
    const style2 = document.createElement("style");
    style2.textContent = ":host{display:block}div{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end}div[hidden]{display:none}label{display:grid;gap:4px}input,button{box-sizing:border-box;min-height:44px;border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;color:var(--primary-text-color);background:var(--secondary-background-color);font:inherit}input{width:100%}button{cursor:pointer}button:disabled{opacity:.55}span[role=status]{grid-column:1/-1;color:var(--secondary-text-color);font-size:.875em}";
    this.shadowRoot.append(style2, form, controls);
    Object.assign(this, { _controls: controls, _input: input, _inputLabel: text7, _save: save, _status: status });
  }
  _emit(patch) {
    this._value = editPinOptions(this._value, patch);
    this._render();
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: this._value }, bubbles: true, composed: true }));
  }
  _loadUsers() {
    const hass = this._hass;
    const identity = hass.user?.id;
    if (this._connection === hass.connection && this._user === identity && this._admin === hass.user?.is_admin) return;
    this._connection = hass.connection;
    this._user = identity;
    this._admin = hass.user?.is_admin;
    this._users = [];
    if (!this._admin || !hass.callWS) return;
    const connection = hass.connection;
    hass.callWS({ type: "config/auth/list" }).then((users) => {
      if (this._connection !== connection || this._user !== identity || !this._admin) return;
      this._users = users.filter((user) => user.is_active !== false && !user.system_generated).map((user) => ({ value: user.id, label: user.name || user.id }));
      this._render();
    }).catch(() => {
    });
  }
  _updateCode() {
    const set = !!(this._value?.code_hash || this._value?.code != null);
    const draft = this._input.value;
    this._save.disabled = !/^[0-9]+$/.test(draft);
    this._save.textContent = set ? this._words.replace : this._words.save;
    this._status.textContent = draft && this._save.disabled ? this._words.invalid : set ? this._words.present : this._words.missing;
  }
  _render() {
    if (!this.isConnected || !this._hass) return;
    if (!this._form) this._build();
    const form = this._form, config = this._value || {};
    const lang = String(this._hass.language || this._hass.locale?.language || "en").startsWith("fr") ? "fr" : "en";
    const words3 = this._words = labels[lang];
    const enabled = !!this._value && config.enabled !== false;
    const schema = [{ name: "enabled", label: words3.enabled, selector: { boolean: {} } }];
    const data = { enabled };
    if (enabled) {
      this._loadUsers();
      const scope = config.scope === "sub_buttons" ? "sub_buttons" : "card";
      schema.push({ name: "scope", label: words3.scope, selector: { select: { options: [{ value: "card", label: words3.card }, { value: "sub_buttons", label: words3.buttons }] } } });
      data.scope = scope;
      if (scope === "sub_buttons") {
        const target = this._cardConfig || {};
        const fields = target.sub_buttons ?? target.items ?? target.sub_button;
        const list = (Array.isArray(fields) ? fields : [...fields?.main || [], ...fields?.bottom || []]).flatMap((item) => item?.buttons ?? item?.group ?? [item]);
        const choices3 = list.map((item, index) => {
          const id = typeof item === "string" ? item : item?.entity;
          const name = item?.name || this._hass.states?.[id]?.attributes?.friendly_name || id || words3.button;
          return { value: String(index + 1), label: index + 1 + " · " + name };
        });
        data.sub_buttons = strings(config.sub_buttons);
        schema.push({ name: "sub_buttons", label: words3.sub_buttons, selector: { select: { multiple: true, custom_value: true, options: selections(choices3, data.sub_buttons) } } });
      }
      const user = this._hass.user;
      const choices2 = this._users?.length ? this._users : user?.id ? [{ value: user.id, label: user.name || user.id }] : [];
      data.users = strings(config.users);
      schema.push({ name: "users", label: words3.users, selector: { select: { multiple: true, custom_value: true, options: selections(choices2, data.users) } } });
    }
    const signature = JSON.stringify(schema);
    if (signature !== this._signature) {
      this._signature = signature;
      form.schema = schema;
    }
    if (JSON.stringify(data) !== JSON.stringify(form.data)) form.data = data;
    form.hass = this._hass;
    this._controls.hidden = !enabled;
    if (!enabled) this._input.value = "";
    this._inputLabel.textContent = words3.code;
    this._updateCode();
  }
};
if (!customElements.get("signature-pin-editor")) customElements.define("signature-pin-editor", SignaturePinEditor);

// src/reactions-editor.js
var words2 = {
  en: {
    enabled: "Enable reactions",
    rule_enabled: "Enable rule",
    users: "Home Assistant accounts (empty for everyone)",
    name: "Rule name",
    trigger: "Trigger",
    template: "Jinja template",
    event: "Home Assistant event (administrators)",
    idle: "Inactivity",
    event_type: "Event type",
    event_data: "Event data filter",
    seconds: "Seconds without interaction",
    action: "Action",
    on_change: "Trigger on every change of value",
    fire_on_load: "Trigger on the first active result",
    delay: "Delay before the action",
    return_after: "Return after",
    return_on_false: "Return when the template becomes inactive",
    return_mode: "Return destination",
    previous: "Previous page",
    custom: "Custom action",
    return_action: "Return action",
    add: "Add a rule",
    remove: "Remove",
    up: "Move up",
    down: "Move down",
    rule: "Rule"
  },
  fr: {
    enabled: "Activer les réactions",
    rule_enabled: "Activer la règle",
    users: "Comptes Home Assistant (vide pour tout le monde)",
    name: "Nom de la règle",
    trigger: "Déclencheur",
    template: "Expression Jinja",
    event: "Événement Home Assistant (administrateurs)",
    idle: "Inactivité",
    event_type: "Nom de l’événement",
    event_data: "Filtre des données de l’événement",
    seconds: "Secondes sans interaction",
    action: "Action",
    on_change: "Déclencher à chaque nouvelle valeur",
    fire_on_load: "Déclencher dès le premier résultat actif",
    delay: "Délai avant l’action",
    return_after: "Revenir après",
    return_on_false: "Revenir lorsque le template devient inactif",
    return_mode: "Destination du retour",
    previous: "Page précédente",
    custom: "Action personnalisée",
    return_action: "Action de retour",
    add: "Ajouter une règle",
    remove: "Supprimer",
    up: "Monter",
    down: "Descendre",
    rule: "Règle"
  }
};
var same = (left, right) => JSON.stringify(left) === JSON.stringify(right);
function field(name, label2, selector) {
  return { name, label: label2, selector };
}
var select = (options) => ({ select: { options } });
var actionSelector = { ui_action: { default_action: "none" } };
var duration = (min) => ({ number: { min, max: 86400, mode: "box", unit_of_measurement: "s" } });
function accountField(labels3, known, values) {
  const options = new Map(known.map((user) => [user.value, user]));
  for (const id of Array.isArray(values) ? values : []) {
    if (!options.has(id)) options.set(id, { value: id, label: id });
  }
  return field("users", labels3.users, { select: { multiple: true, custom_value: true, options: [...options.values()] } });
}
function ruleFields(rule, labels3, accounts) {
  const fields = [
    field("enabled", labels3.rule_enabled, { boolean: {} }),
    field("name", labels3.name, { text: {} }),
    accountField(labels3, accounts, rule.users),
    field("trigger", labels3.trigger, select(["template", "event", "idle"].map((value) => ({ value, label: labels3[value] }))))
  ];
  if (rule.trigger === "template") fields.push(
    field("template", labels3.template, { template: {} }),
    field("on_change", labels3.on_change, { boolean: {} }),
    field("fire_on_load", labels3.fire_on_load, { boolean: {} })
  );
  if (rule.trigger === "event") fields.push(
    field("event_type", labels3.event_type, { text: {} }),
    field("event_data", labels3.event_data, { object: {} })
  );
  if (rule.trigger === "idle") fields.push(field("seconds", labels3.seconds, duration(1)));
  fields.push(field("action", labels3.action, actionSelector), field("delay", labels3.delay, duration(0)), field("return_after", labels3.return_after, duration(0)));
  if (rule.trigger === "template") fields.push(field("return_on_false", labels3.return_on_false, { boolean: {} }));
  if (Number(rule.return_after) > 0 || rule.return_on_false || rule.return_action || rule.return_mode === "action") {
    fields.push(field("return_mode", labels3.return_mode, select([
      { value: "previous", label: labels3.previous },
      { value: "action", label: labels3.custom }
    ])));
    if (returnMode(rule) === "action") fields.push(field("return_action", labels3.return_action, actionSelector));
  }
  return fields;
}
function returnMode(rule) {
  if (rule.return_mode === "previous") return "previous";
  return rule.return_mode === "action" || rule.return_action ? "action" : "previous";
}
function configureForm(form, hass, fields, values) {
  if (!same(form.schema, fields)) form.schema = fields;
  const data = {};
  for (const { name } of fields) if (values[name] !== void 0) data[name] = values[name];
  if (!same(form.data, data)) form.data = data;
  form.hass = hass;
}
function createForm(callback) {
  const form = document.createElement("ha-form");
  form.computeLabel = (schema) => schema.label;
  form.addEventListener("value-changed", (event) => {
    event.stopPropagation();
    if (event.target !== form || !event.detail?.value) return;
    const patch = {};
    for (const { name } of form.schema) {
      const after = event.detail.value[name];
      if (!same(after, form.data[name])) patch[name] = after;
    }
    if (Object.keys(patch).length) callback(patch);
  });
  return form;
}
function patchReactionOptions(original, patch) {
  const result = { ...original };
  for (const [k, v] of Object.entries(patch)) {
    if (v === void 0 || v === "" || v === null) delete result[k];
    else result[k] = v;
  }
  return result;
}
var SignatureReactionsEditor = class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._rows = [];
    this._accounts = [];
  }
  set value(value) {
    this._value = value;
    this._render();
  }
  set hass(value) {
    this._hass = value;
    this._render();
  }
  connectedCallback() {
    this._render();
  }
  _emit(next) {
    if (same(this._value, next)) return;
    this._value = next;
    this._render();
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: next }, bubbles: true, composed: true }));
  }
  _rules() {
    return Array.isArray(this._value?.rules) ? this._value.rules : [];
  }
  _updateRules(rules) {
    this._emit({ ...this._value, rules });
  }
  _build() {
    const style2 = document.createElement("style");
    style2.textContent = ":host{display:block}details{margin:8px 0;padding:8px;border:1px solid var(--divider-color,#888);border-radius:8px}summary{cursor:pointer;min-height:32px;line-height:32px}button{cursor:pointer;font:inherit;color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;min-height:40px}button:disabled{opacity:.5}.actions{display:flex;flex-wrap:wrap;gap:4px;margin-block:8px}";
    this._global = createForm((patch) => this._emit(patchReactionOptions(this._value, patch)));
    this._list = document.createElement("div");
    this._add = document.createElement("button");
    this._add.type = "button";
    this._add.addEventListener("click", () => {
      this._updateRules([...this._rules(), { trigger: "template", template: "{{ false }}", action: { action: "none" } }]);
      this._rows.at(-1).row.open = true;
    });
    this.shadowRoot.append(style2, this._global, this._list, this._add);
  }
  _createRow() {
    const row = document.createElement("details");
    const summary = document.createElement("summary");
    const entry = { row, summary };
    entry.form = createForm((patch) => {
      const list = [...this._rules()];
      const index = this._rows.indexOf(entry);
      if (index < 0) return;
      list[index] = patchReactionOptions(list[index], patch);
      this._updateRules(list);
    });
    const actions3 = document.createElement("div");
    actions3.className = "actions";
    for (const key of ["up", "down", "remove"]) {
      const button2 = document.createElement("button");
      button2.type = "button";
      button2.addEventListener("click", () => {
        const list = [...this._rules()];
        const index = this._rows.indexOf(entry);
        if (index < 0) return;
        const next = index + (key === "up" ? -1 : 1);
        if (key === "remove") list.splice(index, 1);
        else if (next >= 0 && next < list.length) [list[index], list[next]] = [list[next], list[index]];
        this._updateRules(list);
        if (key !== "remove") {
          entry.row.open = false;
          this._rows[next].row.open = true;
          this._rows[next].summary.focus();
        }
      });
      actions3.append(button2);
      entry[key] = button2;
    }
    row.append(summary, entry.form, actions3);
    this._list.append(row);
    this._rows.push(entry);
  }
  _loadAccounts() {
    const { user, connection, callWS } = this._hass;
    if (this._identity === user?.id && this._admin === user?.is_admin && this._connection === connection) return;
    Object.assign(this, { _identity: user?.id, _admin: user?.is_admin, _connection: connection });
    this._accounts = user?.id ? [{ value: user.id, label: user.name || user.id }] : [];
    if (!user?.is_admin || !callWS) return;
    this._hass.callWS({ type: "config/auth/list" }).then((accounts) => {
      if (this._identity !== user.id || this._connection !== connection || !this._admin) return;
      this._accounts = accounts.filter((account) => account.is_active !== false && !account.system_generated).map((account) => ({ value: account.id, label: account.name || account.id }));
      this._render();
    }).catch(() => {
    });
  }
  _render() {
    if (!this.isConnected || !this._hass) return;
    if (!this._global) this._build();
    const lang = String(this._hass.language || this._hass.locale?.language || "en").startsWith("fr") ? "fr" : "en";
    const labels3 = words2[lang];
    const enabled = !!this._value && this._value.enabled !== false;
    const fields = [field("enabled", labels3.enabled, { boolean: {} })];
    if (enabled) {
      this._loadAccounts();
      fields.push(accountField(labels3, this._accounts, this._value.users));
    }
    configureForm(this._global, this._hass, fields, { ...this._value, enabled });
    this._list.hidden = this._add.hidden = !enabled;
    this._add.textContent = labels3.add;
    if (!enabled) return;
    const rules = this._rules();
    while (this._rows.length < rules.length) this._createRow();
    while (this._rows.length > rules.length) this._rows.pop().row.remove();
    rules.forEach((value, i) => {
      const rule = value || {};
      const entry = this._rows[i];
      entry.summary.textContent = rule.name || labels3.rule + " " + (i + 1) + (rule.trigger ? " · " + (labels3[rule.trigger] || rule.trigger) : "");
      for (const key of ["up", "down", "remove"]) entry[key].textContent = labels3[key];
      entry.up.disabled = i === 0;
      entry.down.disabled = i === rules.length - 1;
      configureForm(entry.form, this._hass, ruleFields(rule, labels3, this._accounts), {
        ...rule,
        enabled: rule.enabled !== false,
        return_mode: returnMode(rule)
      });
    });
  }
};
if (!customElements.get("signature-reactions-editor")) customElements.define("signature-reactions-editor", SignatureReactionsEditor);

// src/data-editor.js
var same2 = (left, right) => left === right || JSON.stringify(left) === JSON.stringify(right);
var object = (value) => Boolean(value && typeof value === "object" && !Array.isArray(value));
var entityId3 = (value) => typeof value === "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(value);
var own2 = (value, key) => Object.hasOwn(value ?? {}, key);
var empty = (value) => value === void 0 || value === null || value === "";
var textField = { text: {} };
var entity = { entity: {} };
var entities = { entity: { multiple: true } };
var toggle = { boolean: {} };
var action = { ui_action: {} };
var num = (min, max, step = 1) => ({ number: { mode: "box", ...min == null ? {} : { min }, ...max == null ? {} : { max }, step } });
var choice2 = (values, multiple = false) => ({ choices: values, multiple });
var field2 = (name, fr, en, selector = textField, options = {}) => ({ name, fr, en, selector, ...options });
var metrics = [
  ["apparent_temperature", "Ressenti", "Feels like"],
  ["humidity", "Humidité", "Humidity"],
  ["pressure", "Pression", "Pressure"],
  ["wind_speed", "Vent", "Wind speed"],
  ["wind_gust_speed", "Rafales", "Wind gusts"],
  ["wind_bearing", "Direction du vent", "Wind direction"],
  ["precipitation", "Précipitations", "Precipitation"],
  ["uv_index", "Indice UV", "UV index"]
];
var supportedMetrics = new Set(metrics.map(([key]) => key));
function section(id, fr, en, scope, fields) {
  return { id, fr, en, scope, fields };
}
var root = [];
var slots = [
  ["Haut gauche", "Top left"],
  ["Milieu gauche", "Middle left"],
  ["Bas gauche", "Bottom left"],
  ["Haut droite", "Top right"],
  ["Milieu droite", "Middle right"],
  ["Bas droite", "Bottom right"]
];
var slotFields = [
  field2("enabled", "Afficher cet emplacement", "Show this slot", toggle, { kind: "slot_enabled" }),
  field2("name", "Nom", "Name"),
  field2("icon", "Icône", "Icon", { icon: {} }),
  field2("color", "Couleur", "Color"),
  field2("primary_entity", "Entité principale", "Primary entity", entity, { key: "primary", kind: "entity_src" }),
  field2("primary_text", "Valeur principale en texte ou modèle", "Primary text or template", textField, { key: "primary", kind: "text_src" }),
  field2("primary_unit", "Unité principale", "Primary unit"),
  field2("primary_precision", "Décimales de la valeur principale", "Primary decimals", num(0, 6)),
  field2("secondary_entity", "Entité secondaire", "Secondary entity", entity, { key: "secondary", kind: "entity_src" }),
  field2("secondary_text", "Valeur secondaire en texte ou modèle", "Secondary text or template", textField, { key: "secondary", kind: "text_src" }),
  field2("secondary_unit", "Unité secondaire", "Secondary unit"),
  field2("secondary_precision", "Décimales de la valeur secondaire", "Secondary decimals", num(0, 6)),
  field2("flow_entity", "Entité contrôlant les flèches", "Entity controlling arrows", entity),
  field2("flow_unit", "Unité du flux", "Flow unit"),
  field2("invert_flow", "Inverser le sens du flux", "Reverse flow direction", toggle, { fallback: false }),
  field2("animate", "Animer les flèches", "Animate arrows", toggle, { fallback: true }),
  field2("tap_action", "Appui sur le bloc", "Slot tap action", action),
  field2("primary_tap_action", "Appui sur la valeur principale", "Primary tap action", action),
  field2("secondary_tap_action", "Appui sur la valeur secondaire", "Secondary tap action", action)
];
var groupFields = [
  ["imports", "Import depuis le réseau", "Grid imports"],
  ["solar", "Production solaire", "Solar generation"],
  ["discharges", "Décharge des batteries", "Battery discharge"],
  ["charges", "Charge des batteries", "Battery charging"],
  ["exports", "Injection vers le réseau", "Grid exports"]
];
function dataSections(layout) {
  switch (layout) {
    case "flow":
      return [
        section("main", "", "", root, [
          field2("height", "Hauteur à trois rangées (px)", "Three-row height (px)", num(280, 600)),
          field2("deadband", "Seuil minimal d’animation", "Animation deadband", num(0, null, "any"))
        ]),
        ...slots.map(([fr, en], i) => section("slot" + (i + 1), i + 1 + " · " + fr, i + 1 + " · " + en, ["slots", String(i + 1)], slotFields))
      ];
    case "energy_balance":
      return [
        section("main", "", "", root, [
          ...groupFields.map(([key, fr, en]) => field2(key, fr, en, entities)),
          field2("unit", "Unité des compteurs", "Counter unit"),
          field2("time_zone", "Fuseau horaire", "Time zone")
        ]),
        ...[["Réseau", "Grid"], ["Solaire", "Solar"], ["Batterie", "Battery"]].map(([fr, en], i) => section("segment" + i, fr, en, ["segments", i], [field2("name", "Libellé", "Label"), field2("color", "Couleur", "Color")]))
      ];
    case "weather":
      return [
        section("main", "", "", root, [
          field2("presentation", "Présentation météo", "Forecast display", choice2([
            ["strip", "Bandeau tablette", "Tablet strip"],
            ["ribbon", "Ruban de prévisions", "Forecast ribbon"],
            ["ranges", "Plages de température", "Temperature ranges"],
            ["summary", "Synthèse", "Summary"]
          ]), { fallback: "strip" }),
          field2("forecast_type", "Période", "Forecast type", choice2([
            ["auto", "Automatique", "Automatic"],
            ["daily", "Jours", "Daily"],
            ["hourly", "Heures", "Hourly"],
            ["twice_daily", "Jour et nuit", "Day and night"]
          ]), { auto: "auto" }),
          field2("count", "Nombre de prévisions", "Number of forecasts", num(1, 12)),
          field2("precision", "Décimales des prévisions", "Forecast decimals", num(0, 1)),
          field2("show_clock", "Afficher l’heure et la date", "Show clock and date", toggle, { fallback: true, when: (cfg) => (cfg.presentation ?? "strip") === "strip" }),
          field2("show_current", "Conditions actuelles", "Current conditions", choice2([
            ["auto", "Automatique", "Automatic"],
            ["yes", "Afficher", "Show"],
            ["no", "Masquer", "Hide"]
          ]), { kind: "tri", when: (cfg) => (cfg.presentation ?? "strip") !== "strip" }),
          field2("show_details", "Afficher le détail sélectionné", "Show selected forecast detail", toggle, { fallback: true, when: (cfg) => (cfg.presentation ?? "strip") !== "strip" })
        ]),
        section("metrics", "Mesures actuelles", "Current measurements", root, [
          field2("current_precision", "Décimales de la température actuelle", "Current temperature decimals", num(0, 2)),
          field2("metric_mode", "Sélection des mesures", "Metric selection", choice2([["auto", "Automatique", "Automatic"], ["list", "Liste personnalisée", "Custom list"]]), { key: "current_metrics", kind: "metric_mode" }),
          field2("current_metrics", "Mesures affichées", "Visible measurements", choice2(metrics, true), { when: (cfg) => Array.isArray(cfg.current_metrics) })
        ]),
        ...[["temperature", "Température", "Temperature"], ["condition", "Conditions météo", "Weather condition"], ...metrics].map(([key, fr, en]) => section("local" + key, "Source locale · " + fr, "Local source · " + en, ["local", key], [
          field2("entity", "Entité", "Entity", entity),
          field2("attribute", "Attribut", "Attribute"),
          field2("unit", "Unité", "Unit"),
          field2("scale", "Multiplicateur", "Multiplier", num(null, null, "any")),
          field2("precision", "Décimales", "Decimal places", num(0, 2))
        ]))
      ];
    case "wind_rose":
      return [
        section("main", "", "", root, [
          field2("direction_entity", "Autre entité de direction (facultatif)", "Override direction entity (optional)", entity),
          field2("speed_entity", "Entité de vitesse du vent", "Wind speed entity", entity),
          field2("hours", "Période initiale", "Initial period", choice2([["1", "1 heure", "1 hour"], ["24", "1 jour", "1 day"], ["168", "1 semaine", "1 week"]]), { kind: "numeric_choice", fallback: 24 }),
          field2("show_period_buttons", "Afficher les boutons de période", "Show period buttons", toggle, { fallback: true }),
          field2("direction_offset", "Correction de direction (°)", "Direction offset (°)", num(null, null, "any")),
          field2("calm_threshold", "Seuil de calme", "Calm threshold", num(0, null, "any"), { when: (cfg) => Boolean(cfg.speed_entity) }),
          field2("refresh_interval", "Actualisation de l’historique (secondes)", "History refresh (seconds)", num(60, null)),
          field2("color", "Couleur des secteurs", "Sector color")
        ])
      ];
    default:
      return [];
  }
}
function at(config, path) {
  return path.reduce((current, key) => current?.[key], config);
}
function sourceFor(config, scope) {
  const raw = at(config, scope);
  return scope[0] === "local" && typeof raw === "string" ? { entity: raw } : raw ?? {};
}
function setPath(value, path, replacement) {
  if (!path.length) return replacement;
  const [key, ...rest] = path;
  const updated = setPath(value?.[key], rest, replacement);
  const next = Array.isArray(value) || typeof key === "number" ? [...Array.isArray(value) ? value : []] : { ...value };
  if (updated === void 0 && !Array.isArray(next)) delete next[key];
  else next[key] = updated;
  return next;
}
function readValue(raw, spec, exists) {
  const value = raw[spec.key ?? spec.name];
  switch (spec.kind) {
    case "slot_enabled":
      return exists && value !== false;
    case "tri":
      return value === void 0 ? "auto" : value ? "yes" : "no";
    case "entity_src":
      return entityId3(value) ? value : void 0;
    case "text_src":
      return !entityId3(value) ? value : void 0;
    case "metric_mode":
      return Array.isArray(value) ? "list" : "auto";
    case "numeric_choice":
      return String(value ?? spec.fallback);
    default:
      return value ?? spec.auto ?? spec.fallback;
  }
}
function projectDataSection(config, sec) {
  const result = {}, raw = sourceFor(config, sec.scope);
  for (const spec of sec.fields) {
    if (spec.when && !spec.when(config)) continue;
    const value = readValue(raw, spec, at(config, sec.scope) != null);
    if (value !== void 0) result[spec.name] = value;
  }
  return result;
}
function patchDataSection(config, sec, detail) {
  const original = at(config, sec.scope);
  const before = projectDataSection(config, sec);
  let next = { ...sourceFor(config, sec.scope) }, modified = false;
  for (const spec of sec.fields) {
    if (spec.when && !spec.when(config)) continue;
    const key = spec.key ?? spec.name, value = detail[spec.name];
    if (same2(before[spec.name], value)) continue;
    if (!own2(detail, spec.name) && (spec.fallback !== void 0 || spec.auto || ["metric_mode", "tri", "slot_enabled"].includes(spec.kind))) continue;
    let replacement = value;
    if (spec.kind === "tri") replacement = value === "yes" ? true : value === "no" ? false : void 0;
    else if (spec.kind === "metric_mode") replacement = value === "list" ? [] : void 0;
    else if (spec.kind === "numeric_choice") replacement = empty(value) ? void 0 : Number(value);
    else if (spec.auto && value === spec.auto) replacement = void 0;
    if (spec.kind === "entity_src" && !entityId3(replacement)) replacement = void 0;
    if (spec.kind === "text_src" && empty(replacement) && entityId3(next[key])) continue;
    if (key === "current_metrics" && spec.name === "current_metrics" && Array.isArray(value)) {
      replacement = [...value, ...(config.current_metrics ?? []).filter((metric) => !supportedMetrics.has(metric) && !value.includes(metric))];
    }
    if (empty(replacement)) delete next[key];
    else next[key] = replacement;
    modified = true;
  }
  if (!modified) return config;
  if (sec.scope[0] === "local" && !object(original) && Object.keys(next).every((key) => key === "entity")) next = next.entity;
  if (object(next) && !Object.keys(next).length) next = void 0;
  const updated = setPath(config, sec.scope, next);
  if (sec.scope.length && object(updated[sec.scope[0]]) && !Object.keys(updated[sec.scope[0]]).length) delete updated[sec.scope[0]];
  return same2(config, updated) ? config : updated;
}
var style = ":host { display:block } details { margin:6px 0; border:1px solid var(--divider-color); border-radius:12px; padding:0 12px } summary { min-height:42px; display:list-item; align-content:center; cursor:pointer; font:inherit } ha-form { display:block; margin:4px 0 10px } summary:focus-visible { outline:2px solid var(--primary-color) }";
function schemaFor(spec, language) {
  let selector = spec.selector;
  if (selector.choices) selector = { select: {
    mode: "dropdown",
    multiple: selector.multiple,
    options: selector.choices.map(([value, fr, en]) => ({ value, label: language === "fr" ? fr : en }))
  } };
  return { name: spec.name, label: spec[language], selector };
}
var SignatureDataEditor = class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }
  set value(value) {
    this._value = value;
    this.render();
  }
  get value() {
    return this._value;
  }
  set hass(hass) {
    this._hass = hass;
    this.render();
  }
  connectedCallback() {
    this.render();
  }
  render() {
    if (!this.isConnected || !this._hass || !this._value) return;
    const language = (this._hass.language || this._hass.locale?.language || "en").startsWith("fr") ? "fr" : "en";
    const layout = this._value.layout;
    if (this.layout !== layout || this.language !== language) {
      this.layout = layout;
      this.language = language;
      this.groups = [];
      const css4 = document.createElement("style");
      css4.textContent = style;
      this.shadowRoot.replaceChildren(css4);
      for (const sec of dataSections(layout)) this.addSection(sec);
    }
    for (const view2 of this.groups) this.refreshSection(view2);
  }
  addSection(sec) {
    let parent = this.shadowRoot;
    const view2 = { sec };
    if (sec.id !== "main") {
      parent = document.createElement("details");
      const summary = document.createElement("summary");
      summary.textContent = sec[this.language];
      parent.append(summary);
      this.shadowRoot.append(parent);
      parent.addEventListener("toggle", () => this.refreshSection(view2));
      view2.details = parent;
    }
    view2.parent = parent;
    this.groups.push(view2);
  }
  refreshSection(view2) {
    const { sec, parent, details: details2 } = view2;
    if (details2) {
      details2.hidden = this.layout === "weather" && (this._value.presentation ?? "strip") === "strip";
      if (details2.hidden || !details2.open) return;
    }
    if (!view2.form) {
      const form2 = document.createElement("ha-form");
      form2.computeLabel = (schema) => schema.label;
      form2.addEventListener("value-changed", (event) => {
        if (event.target !== form2) return;
        event.stopPropagation();
        if (!object(event.detail?.value)) return;
        const value = patchDataSection(this._value, sec, event.detail.value);
        if (value === this._value) return;
        this._value = value;
        this.render();
        this.dispatchEvent(new CustomEvent("value-changed", { detail: { value }, bubbles: true, composed: true }));
      });
      parent.append(form2);
      view2.form = form2;
    }
    const form = view2.form;
    const fields = sec.fields.filter((spec) => !spec.when || spec.when(this._value));
    const key = fields.map((spec) => spec.name).join("|");
    if (key !== view2.schemaKey) {
      form.schema = fields.map((spec) => schemaFor(spec, this.language));
      view2.schemaKey = key;
    }
    const data = projectDataSection(this._value, sec);
    form.hass = this._hass;
    if (!same2(form.data, data)) form.data = data;
  }
};
if (!customElements.get("signature-data-editor")) customElements.define("signature-data-editor", SignatureDataEditor);

// src/editor.js
var equal = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
var object2 = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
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
    case "family":
      return familyOf(layoutOf(config));
    case "preset":
      return config.preset ?? "default";
    case "layout":
      return config.layout ?? "compact";
    case "alert_badge":
      return config.alert_manager !== false && config.alert_manager?.show_badge !== false;
    case "image_url": {
      const field4 = config[artworkKey(config)];
      return object2(field4) ? field4.image : field4;
    }
    case "secondary_text":
      return object2(config.secondary) ? config.secondary.text : config.secondary;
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
    case "family":
      return editField(config, "layout", families[value]?.[0] ?? "compact", hass);
    case "preset":
      if (value === "default") delete next.preset;
      else {
        next.preset = value;
        const domain = value === "hue" ? "light." : "calendar.";
        const first = Object.keys(hass?.states || {}).find((id) => id.startsWith(domain));
        if (first && !next.entity?.startsWith(domain)) next.entity = first;
        if (value === "irrigation" && !next.calendar && first) next.calendar = first;
      }
      break;
    case "layout":
      next.layout = value;
      if (!["compact", "panel"].includes(value)) delete next.preset;
      if (value === "navigation" && !Array.isArray(next.items)) next.items = [{ name: "Home", icon: "mdi:home", path: "/lovelace/0" }];
      if (value === "activities" && Array.isArray(next.items)) next.items = next.items.filter((item) => item?.entity);
      if (value === "weather" && !next.entity?.startsWith("weather.")) next.entity = Object.keys(hass?.states || {}).find((id) => id.startsWith("weather."));
      if (value === "wind_rose" && !next.entity?.startsWith("sensor.")) next.entity = Object.keys(hass?.states || {}).find((id) => id.startsWith("sensor.") && /wind|direction/.test(id));
      if (value === "activities" && !Array.isArray(next.items)) next.items = next.entity ? [{ entity: next.entity }] : [];
      if (["compact", "square"].includes(value) && !next.entity) {
        const first = next.items?.find((item) => item?.entity)?.entity ?? Object.keys(hass?.states || {}).find((id) => id.startsWith("sensor.")) ?? Object.keys(hass?.states || {})[0];
        if (first) next.entity = first;
      }
      break;
    case "alert_badge": {
      if (value === true && config.alert_manager === false) delete next.alert_manager;
      else next.alert_manager = { ...object2(config.alert_manager) ? config.alert_manager : {}, show_badge: value };
      break;
    }
    case "image_url": {
      const target = artworkKey(config);
      if (object2(config[target])) {
        next[target] = { ...config[target] };
        assign(next[target], "image", value);
      } else assign(next, target, value);
      break;
    }
    case "secondary_entity":
    case "secondary_attribute":
    case "secondary_text": {
      if (!object2(config.secondary) && key === "secondary_text") assign(next, "secondary", value);
      else {
        const detail = object2(config.secondary) ? { ...config.secondary } : {};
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
var labels2 = {
  ...equipmentLabels,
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
  ...equipmentChoices,
  family: familyChoices,
  preset: presetChoices,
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
function field3(name, lng, options) {
  const values = options ?? choices[name];
  let selector;
  if (values) selector = { select: { mode: "dropdown", options: values.map(([value, fr, en]) => ({ value, label: lng ? en : fr })) } };
  else if (["entity", "secondary_entity", "calendar"].includes(name) || name.endsWith("_entity")) selector = { entity: {} };
  else if (["room_control_columns", "footer_width", "footer_bottom_offset", "mobile_margin"].includes(name)) selector = { number: { mode: "box", min: 0 } };
  else if (name === "stations") selector = { select: { options: [], custom_value: true, multiple: true } };
  else if (name === "lights") selector = { entity: { domain: "light", multiple: true } };
  else if (["information", "scenes", "palette"].includes(name)) selector = { object: {} };
  else if (name === "icon") selector = { icon: {} };
  else if (["alert_badge", "hide_empty", "auto_height", "show_state", "media_progress"].includes(name)) selector = { boolean: {} };
  else if (name.endsWith("_action")) selector = { ui_action: {} };
  else selector = { text: {} };
  return { name, label: labels2[name][lng], selector };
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
    else {
      for (const { form } of this._forms) form.hass = value;
      this._custom?.forEach(({ element }) => {
        element.hass = value;
      });
    }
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
    form.schema = fields.map((entry) => Array.isArray(entry) ? field3(entry[0], this._language, entry[1]) : field3(entry, this._language));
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
  _button(parent, text7, action2, { icon, disabled } = {}) {
    const button2 = document.createElement("button");
    button2.type = "button";
    button2.disabled = !!disabled;
    button2.title = text7;
    if (icon) {
      button2.setAttribute("aria-label", text7);
      const glyph = document.createElement("ha-icon");
      glyph.icon = icon;
      button2.append(glyph);
    } else button2.textContent = text7;
    button2.addEventListener("click", action2);
    parent.append(button2);
  }
  _list(parent, key) {
    const nav = key === "items" && this._config.layout === "navigation";
    const activities = key === "items" && !nav;
    const list = this._config[key] || [];
    if (!Array.isArray(list) || list.some((item) => item?.buttons) || !activities && !this._config[key] && this._config.sub_button) return;
    const t = (key2) => labels2[key2][this._language];
    const section2 = document.createElement("section");
    const heading = document.createElement("h3");
    heading.textContent = t(nav ? "links" : key);
    section2.append(heading);
    parent.append(section2);
    const draft = this._draft?.key === key;
    for (let index = 0; index < list.length + Number(!!draft); index++) {
      const fresh = index >= list.length;
      const read = () => asItem(fresh ? this._draft?.item : this._config[key]?.[index]);
      const row = read();
      const fallback = t(nav ? "newLink" : activities ? "newItem" : "newSub");
      const group = this._details(section2, row.name || this._hass.states?.[row.entity]?.attributes.friendly_name || row.entity || fallback, key + index);
      group.firstElementChild.dataset.row = String(index);
      if (fresh) group.open = true;
      const save = (item) => {
        if (fresh && !(nav ? item.path || item.tap_action : item.entity)) {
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
      const fields = nav ? ["name", "icon", "path", "entity"] : activities ? ["entity", "name", "control", "icon", "image_url"] : ["entity", "name", ["type", [...choices.type, special]], "icon", "show_state"];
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
    this._button(section2, t(nav ? "addLink" : activities ? "addItem" : "addSub"), () => {
      this._draft = { key, item: {} };
      this._render();
    }, { disabled: !!draft });
  }
  _component(parent, tag, option) {
    const element = document.createElement(tag);
    const alias = option && "signature_" + option;
    element.addEventListener("value-changed", (event) => {
      if (event.target !== element) return;
      event.stopPropagation();
      if (!option) {
        this._emit(event.detail.value);
        return;
      }
      const next = { ...this._config };
      delete next[alias];
      assign(next, option, event.detail.value);
      this._emit(next);
    });
    this._custom.push({ element, option, alias });
    parent.append(element);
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
    const nav = layout === "navigation";
    const listKey = activities || nav ? "items" : "sub_buttons";
    const family = familyOf(layout);
    const legacy = !config.preset && ["compact", "square"].includes(layout);
    const dataView = ["weather", "flow"].includes(family);
    if (this._draft && this._draft.key !== listKey) this._draft = void 0;
    const list = config[listKey];
    const structure = JSON.stringify([
      this._language,
      layout,
      config.preset,
      config.mode,
      object2(config.secondary),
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
      this._custom = [];
      const style2 = document.createElement("style");
      style2.textContent = ":host{display:block;color:var(--primary-text-color)}ha-form,section,details{display:block;margin-block:8px}details{border:1px solid var(--divider-color);border-radius:12px;padding:8px 12px}summary{cursor:pointer;min-height:32px;line-height:32px}h3{font-size:1rem;font-weight:600;margin:16px 0 4px}.tools{display:flex;gap:4px;justify-content:flex-end}button{min-height:40px;padding:4px 12px;border:0;border-radius:12px;background:var(--secondary-background-color);color:var(--primary-text-color);font:inherit;cursor:pointer}button:disabled{opacity:.42;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color)}button ha-icon{--mdc-icon-size:18px}";
      const body = document.createElement("div");
      this.shadowRoot.replaceChildren(style2, body);
      const t = (key) => labels2[key][this._language];
      this._form(body, ["family", ...!activities ? [["layout", layoutChoices.filter(([key]) => families[family].includes(key))]] : []], read, save);
      if (["compact", "panel"].includes(layout)) this._form(body, ["preset"], read, save);
      this._form(body, activities ? ["name", "hide_empty", "alert_badge"] : nav || layout === "flow" || layout === "energy_balance" ? ["name", "alert_badge"] : ["entity", "name", "icon", "alert_badge"], read, save);
      const extras = equipmentFields(config);
      if (extras.length) this._form(body, extras, read, save);
      if (dataView) this._component(body, "signature-data-editor");
      if (legacy) {
        const specific = layout === "square" ? ["square_mode", "auto_height"] : ["compact_mode", "value_style", "controls"];
        this._form(body, specific, read, save);
        const appearance = this._details(body, t("appearance"), "appearance");
        const detail = object2(config.secondary) ? ["secondary_entity", "secondary_attribute", "secondary_text"] : ["secondary_text"];
        this._form(appearance, ["image_url", "color", ...detail], read, save);
        this._form(this._details(body, t("actions"), "actions"), actions, read, save);
      }
      if (!legacy && !activities && !nav && !dataView) {
        this._form(this._details(body, t("appearance"), "appearance"), ["image_url", "color"], read, save);
        this._form(this._details(body, t("actions"), "actions"), actions, read, save);
      }
      if (!dataView) this._list(body, listKey);
      for (const option of ["pin", "reactions"]) {
        const panel = this._details(body, t(option), option);
        const make = () => {
          if (!panel.open || panel.children.length > 1) return;
          this._component(panel, "signature-" + option + "-editor", option);
          this._refreshCustom();
        };
        panel.addEventListener("toggle", make);
        make();
      }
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
    this._refreshCustom();
    for (const summary of this.shadowRoot.querySelectorAll("summary[data-row]")) {
      const row = asItem(list?.[Number(summary.dataset.row)] || this._draft?.item);
      summary.textContent = row.name || this._hass.states?.[row.entity]?.attributes.friendly_name || row.entity || labels2[nav ? "newLink" : activities ? "newItem" : "newSub"][this._language];
    }
  }
  _refreshCustom() {
    this._custom?.forEach(({ element, option, alias }) => {
      element.hass = this._hass;
      if (option) element.cardConfig = this._config;
      element.value = option ? this._config[option] ?? this._config[alias] : this._config;
    });
  }
};
if (!customElements.get("signature-card-editor")) customElements.define("signature-card-editor", SignatureCardEditor);

// src/structure-styles.js
var structureStyles = `
:host {display:block;min-width:0}
*,*::before,*::after {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --surface:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));
  display:block;color:var(--primary-text-color);background:none;border:0;box-shadow:none;
  font-family:var(--signature-font-family,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif);
}
button,select {font:inherit}
button {border:0;background:transparent;color:inherit;padding:0;cursor:pointer}
button:disabled {color:inherit;opacity:1;cursor:default}
button:focus-visible,select:focus-visible,.item:has(select:focus-visible) {
  outline:2px solid var(--primary-color,#2196f3);outline-offset:-2px;
}
h1,h2 {font:inherit;margin:0}
.structure-header {container-type:inline-size}
.heading {display:flex;align-items:center;text-align:start;min-width:0}
.heading button {text-align:inherit;display:flex;align-items:center;min-width:0;max-width:100%;border-radius:8px}
.heading .label {color:inherit;overflow-wrap:anywhere;white-space:normal}
.glyph {flex:none;display:inline-flex;align-items:center;justify-content:center;position:relative}
.heading .glyph {margin-inline-end:9px}
.heading .status {position:relative;display:inline-flex;width:12px;flex:none}
.group {min-width:0;display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.item {position:relative;display:inline-flex;align-items:center;justify-content:center;gap:6px;max-width:100%;min-width:0}
.item .caption {min-width:0;overflow-wrap:anywhere;color:var(--primary-text-color)}
.item .status {position:absolute;inset-block-start:2px;inset-inline-end:2px}
.item select {position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
.structure-header .item {
  background:var(--ha-card-background,var(--card-background-color,var(--secondary-background-color)));
  border-radius:var(--signature-header-button-border-radius,24px);color:var(--primary-text-color);
  height:44px;padding:0 14px;font-size:var(--signature-secondary-font-size,13px);
  font-weight:var(--signature-font-weight-normal,400);
}
.structure-header .select-item {padding:0!important}
.structure-header .select-item .select-face {width:100%;height:100%;background:transparent;border-radius:inherit}
.chevron {--mdc-icon-size:16px}
.page {display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px;align-items:center;padding:6px 0}
.page .heading {font-size:var(--signature-header-font-size,38px);font-weight:var(--signature-font-weight-bold,700);line-height:1.15;letter-spacing:-1.2px}
.page .group {justify-content:flex-end}
.heading .glyph {--mdc-icon-size:24px}
.group .glyph {--mdc-icon-size:20px}
.section {display:flex;flex-wrap:wrap;align-items:center;min-height:32px;row-gap:8px}
.section .heading {flex:100000 0 auto;max-width:100%;padding-inline-end:14px;color:var(--secondary-text-color);font-size:var(--signature-title-font-size,18px);font-weight:var(--signature-font-weight-semibold,600);letter-spacing:-.3px}
.section .heading .glyph {--mdc-icon-size:20px;margin-inline:2px 9px}
.section .group {flex:1 0 auto;width:max-content;max-width:100%;justify-content:flex-start}
.section .item {height:auto;min-height:36px;padding:0 10px}
.section .metric {font-size:var(--signature-caption-font-size,12px);line-height:max(16px,1.2em);padding:0 4px}
@container(max-width:900px){.page {grid-template-columns:minmax(0,1fr);gap:12px}.page .group{justify-content:flex-start}}
@container(max-width:600px){.page .heading{font-size:var(--signature-header-small-font-size,32px);letter-spacing:-.8px}.page .item{padding:0 10px}}
@media(max-width:600px){
  .page {display:flex;flex-wrap:wrap;column-gap:24px;row-gap:12px}
  .page .heading {flex:100000 0 auto;width:max-content;max-width:100%}
  .page .group {flex:1 0 auto;width:max-content;max-width:100%;justify-content:space-between}
  .page .item {flex:1 0 0;min-width:fit-content}
}
.structure-nav {
  --radius:var(--signature-card-border-radius,22px);--rim:color-mix(in srgb,var(--surface) 90%,#fff);
  display:block;position:fixed;z-index:3;inset-block-end:max(var(--bottom),env(safe-area-inset-bottom,0px));
  left:calc(var(--panel-left,0px) + var(--panel-width,100vw)/2);transform:translateX(-50%);
  width:min(var(--width),var(--panel-width,100vw));border-radius:var(--radius);
  background:color-mix(in srgb,var(--surface) var(--opacity),transparent);
  box-shadow:0 4px 16px rgb(0 0 0/.10);
  backdrop-filter:blur(var(--blur)) saturate(180%);-webkit-backdrop-filter:blur(var(--blur)) saturate(180%);
}
.structure-nav .empty {display:grid;place-items:center;min-height:64px;color:var(--secondary-text-color)}
.structure-nav.inline {position:relative;z-index:auto;inset:auto;transform:none;width:min(100%,var(--width));margin-inline:auto}
@supports ((mask-composite:exclude) or (-webkit-mask-composite:xor)) {
 .structure-nav::after {content:"";position:absolute;inset:0;padding:1px;border-radius:inherit;pointer-events:none;
  background:linear-gradient(180deg,color-mix(in srgb,var(--rim) 75%,transparent),color-mix(in srgb,var(--rim) 16%,transparent) 28%,transparent 62%),linear-gradient(270deg,color-mix(in srgb,var(--rim) 65%,transparent),color-mix(in srgb,var(--rim) 12%,transparent) 8%,transparent 22%);
  -webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;}
}
.structure-nav .group {height:64px;flex-wrap:nowrap;gap:4px;padding:6px;overflow-x:auto;scrollbar-width:none}
.structure-nav .item {flex:1 0 0;min-width:32px;height:52px;padding:0 3px;border-radius:max(0px,calc(var(--radius) - 6px));color:var(--secondary-text-color);transition:background .2s,color .2s}
.structure-nav .glyph {--mdc-icon-size:26px}
.structure-nav .caption {white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.structure-nav .item[aria-current=page] {color:var(--primary-text-color);background:color-mix(in srgb,color-mix(in srgb,var(--primary-text-color) 12%,var(--surface)) 65%,transparent);box-shadow:0 1px 2px rgb(0 0 0/.025),inset -1px 1px 1px color-mix(in srgb,var(--rim) 25%,transparent)}
@media(max-width:600px){.structure-nav:not(.inline){width:calc(var(--panel-width,100vw) - 2 * var(--margin))}}
@media(hover:hover) and (pointer:fine){.structure-nav .item:not([aria-current]):hover{background:color-mix(in srgb,var(--surface) 40%,transparent)}}
@media(prefers-reduced-motion:reduce){.item{transition:none!important}}
`;

// src/structure.js
var views4 = /* @__PURE__ */ new WeakMap();
var none = { action: "none" };
var moreInfo2 = { action: "more-info" };
function node4(tag, name, parent) {
  const element = document.createElement(tag);
  if (name) element.className = name;
  if (tag === "button") element.type = "button";
  parent?.append(element);
  return element;
}
function text2(element, value) {
  if (element.textContent !== value) element.textContent = value;
}
function clamp(value, fallback, min, max) {
  const number = Number(value ?? fallback);
  return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
}
function footerOptions(config) {
  return {
    width: clamp(config.footer_width, 420, 120, 2400),
    bottom: clamp(config.footer_bottom_offset, 16, 0, 500),
    margin: clamp(config.mobile_margin, 24, 0, 48),
    blur: clamp(config.blur, 18, 0, 32),
    opacity: clamp(config.opacity, 45, 0, 100)
  };
}
function pathFor(item) {
  if (item.tap_action !== void 0) return item.tap_action?.action === "navigate" ? item.tap_action.navigation_path : void 0;
  return item.path;
}
function activeRoute(items, current) {
  const here = new URL(current);
  const clean = (path) => path.replace(/\/+$/, "") || "/";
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
  return list.flatMap((raw) => {
    if (typeof raw === "string") return [{ entity: raw }];
    if (!raw || typeof raw !== "object") return [];
    if (!Array.isArray(raw.group)) return [raw];
    return flatten(raw.group).map((item) => ({ ...item, visibility: [...raw.visibility || [], ...item.visibility || []] }));
  });
}
function structureItems(config) {
  const isNav = config.layout === "navigation";
  const list = isNav ? config.items ?? config.sub_button?.bottom : config.sub_buttons ?? config.sub_button?.main ?? config.sub_button;
  const styles3 = config.sub_button_styles || {};
  return flatten(list).map((item, index) => {
    const styled = { ...styles3[item.css_class] ?? styles3[index + 1], ...item };
    const tap = styled.tap_action ?? (styled.path ? { action: "navigate", navigation_path: styled.path } : styled.entity ? moreInfo2 : none);
    return { ...styled, tap_action: tap };
  });
}
function panelFor(host) {
  for (let element = host; element; element = element.parentElement || element.getRootNode()?.host) {
    if (element.localName === "ha-panel-lovelace") return element;
  }
}
function syncRoute(view2) {
  if (!view2.visible) return;
  const index = activeRoute(view2.visible, window.location.href);
  for (const [i, item] of view2.visible.entries()) {
    const button2 = view2.rows[item.index].control;
    if (i === index) button2.setAttribute("aria-current", "page");
    else button2.removeAttribute("aria-current");
  }
}
function startNavigation(view2) {
  const routeUpdate = () => syncRoute(view2);
  const events = ["location-changed", "popstate", "hashchange"];
  for (const event of events) window.addEventListener(event, routeUpdate);
  view2.stopRoutes = () => {
    for (const event of events) window.removeEventListener(event, routeUpdate);
  };
  const panel = panelFor(view2.root.host);
  if (panel) {
    const measure = () => {
      const box = panel.getBoundingClientRect();
      view2.card.style.setProperty("--panel-left", box.left + "px");
      view2.card.style.setProperty("--panel-width", box.width + "px");
    };
    measure();
    view2.observer = new ResizeObserver(measure);
    view2.observer.observe(panel);
  }
}
function createView2(root2, layout, variant) {
  const style2 = node4("style");
  style2.textContent = structureStyles;
  const nav = layout === "navigation";
  const card = node4("ha-card", nav ? "structure-nav" : "structure-header");
  const frame = node4(nav ? "nav" : "div", nav ? "" : variant, card);
  const view2 = { root: root2, card, frame, rows: [], rules: /* @__PURE__ */ new Map(), layout, variant };
  if (!nav) {
    const title = node4(variant === "section" ? "h2" : "h1", "heading", frame);
    view2.heading = node4("button", "", title);
    view2.headingArt = node4("span", "glyph", view2.heading);
    view2.headingText = node4("span", "label", view2.heading);
    view2.headingAlert = node4("span", "status", view2.heading);
  }
  view2.group = node4("div", "group", frame);
  if (nav) view2.empty = node4("span", "empty", frame);
  root2.replaceChildren(style2, card);
  views4.set(root2, view2);
  if (nav) startNavigation(view2);
  return view2;
}
function mountRow(view2) {
  const control = node4("button", "item", view2.group);
  const art2 = node4("span", "glyph", control);
  const caption = node4("span", "caption", control);
  const badge = node4("span", "status", control);
  return { control, art: art2, caption, badge };
}
function selectRow(view2, row, enabled) {
  if (!enabled) {
    if (row.wrapper) {
      row.wrapper.replaceWith(row.control);
      row.chevron.remove();
      row.wrapper = row.select = row.chevron = row._options = void 0;
      row.control.classList.remove("select-face");
    }
    row.control.removeAttribute("tabindex");
    return;
  }
  if (row.select) return;
  const wrapper = node4("div", "item select-item");
  row.control.replaceWith(wrapper);
  wrapper.append(row.control);
  row.wrapper = wrapper;
  row.control.classList.add("select-face");
  row.chevron = createIcon("mdi:chevron-down");
  row.chevron.className = "chevron";
  row.control.append(row.chevron);
  row.select = node4("select", "", wrapper);
  row.select.addEventListener("change", () => {
    const { entity: entity2 } = row.item;
    const domain = entity2.split(".")[0];
    const option = row.select.value;
    row.select.value = view2.hass.states?.[entity2]?.state ?? "";
    runAction(view2.hass, view2.root.host, entity2, {
      action: "perform-action",
      perform_action: domain + ".select_option",
      target: { entity_id: entity2 },
      data: { option }
    }, row.select);
  });
}
function updateGlyph(slot, hass, id, item) {
  const state = hass.states?.[id];
  const icon = item.icon ?? state?.attributes?.icon;
  const visible = item.show_icon !== false && !!(icon || id);
  slot.hidden = !visible;
  if (!visible) return;
  if (slot._icon !== icon || slot._entity !== id || !slot.firstChild) {
    slot._icon = icon;
    slot._entity = id;
    slot.replaceChildren(icon ? createIcon(icon) : createArtwork(hass, id, {}));
  }
  if (slot.firstChild?.localName === "ha-state-icon") {
    slot.firstChild.hass = hass;
    slot.firstChild.stateObj = state;
  }
}
function updateBadge(target, hass, policy, id) {
  const ids = [...new Set([id, ...Object.keys(policy?.entities || {})].filter(Boolean))];
  const badge = ids.length && makeAlertBadge(hass, { alert_manager: policy }, ids);
  target.hidden = !badge;
  if (!badge && target.firstChild) target.replaceChildren();
  if (badge) target.replaceChildren(badge);
}
function updateRow2(view2, row, item, nav, index) {
  const { hass, root: root2, config } = view2;
  const id = item.entity;
  const entity2 = hass.states?.[id];
  const selects = !nav && /^(input_select|select)\./.test(id) && (item.type === "select" || item.select_attribute === "options");
  selectRow(view2, row, selects);
  row.item = item;
  row.control.dataset.pinIndex = String(index + 1);
  if (row.select) row.select.dataset.pinIndex = row.control.dataset.pinIndex;
  const name = item.name ?? entity2?.attributes?.friendly_name ?? "";
  const reading = item.show_state || item.show_attribute || item.attribute || selects ? formatState(hass, id, item.attribute) : "";
  const caption = [item.show_name === true || !nav && item.show_name !== false && item.name ? name : "", reading].filter(Boolean).join(" · ");
  text2(row.caption, caption);
  row.caption.hidden = !caption;
  const label2 = [name || (nav ? item.path || item.tap_action?.navigation_path : id) || "", reading].filter(Boolean).join(" · ") || item.icon || "—";
  row.control.setAttribute("aria-label", label2);
  row.control.title = label2;
  updateGlyph(row.art, hass, id, item);
  row.control.classList.toggle("metric", view2.variant === "section" && item.type === "metric");
  if (selects) {
    const options = entity2?.attributes?.options || [];
    if (row._options !== options) {
      row.select.replaceChildren(...options.map((value) => new Option(value, value)));
      row._options = options;
    }
    row.select.value = entity2?.state ?? "";
    row.select.setAttribute("aria-label", label2);
    row.select.disabled = !options.length;
    row.control.tabIndex = -1;
    row.control.setAttribute("aria-hidden", "true");
  } else row.control.removeAttribute("aria-hidden");
  if (!nav) {
    applyIndicatorStyle(row.art, { ...item, show_background: false }, hass, id);
    if (!item.color && !item.icon_color && !item.color_thresholds) row.art.style.color = "";
    const background = item.color_thresholds ? row.art.style.color : resolveAccent(item.background || item.color, "");
    const surface2 = row.wrapper || row.control;
    surface2.style.backgroundColor = item.show_background === false || item.color_thresholds?.background === false ? "transparent" : background ? `color-mix(in srgb, ${background} 16%, var(--surface))` : "";
    surface2.style.opacity = item.opacity == null ? "" : String(clamp(item.opacity, 1, 0, 1));
  }
  bindActions(row.control, hass, root2.host, id, item);
  row.control.disabled = selects || item.tap_action?.action === "none" && !item.hold_action && !item.double_tap_action;
  updateBadge(row.badge, hass, activityAlertPolicy(config.alert_manager, item.alert_manager), id);
}
function updateRules(view2, items) {
  if (view2.connection !== view2.hass.connection) {
    for (const entry of view2.rules.values()) entry.release();
    view2.rules.clear();
    view2.connection = view2.hass.connection;
  }
  const keys = /* @__PURE__ */ new Map();
  function visit(rule, id) {
    if (!rule || rule.enabled === false) return;
    if (!isServerCondition(rule)) {
      if (Array.isArray(rule.conditions)) for (const nested of rule.conditions) visit(nested, id);
      return;
    }
    const normalized = serverCondition(rule, id);
    const key = JSON.stringify(normalized);
    keys.set(rule, key);
    if (view2.rules.has(key) || !view2.connection?.subscribeMessage) return;
    const entry = { active: true, release() {
      this.active = false;
      this.stop?.();
    } };
    view2.rules.set(key, entry);
    Promise.resolve(view2.connection.subscribeMessage((msg) => {
      if (!entry.active || msg.result === entry.result) return;
      entry.result = msg.result;
      queueMicrotask(() => {
        if (entry.active && view2.root.host.isConnected) paint(view2);
      });
    }, { type: "subscribe_condition", condition: normalized })).then((stop) => {
      if (entry.active) entry.stop = stop;
      else stop();
    }).catch(() => {
    });
  }
  for (const item of items) if (Array.isArray(item.visibility)) {
    for (const rule of item.visibility) visit(rule, item.entity);
  }
  const live = new Set(keys.values());
  for (const [key, entry] of view2.rules) if (!live.has(key)) {
    entry.release();
    view2.rules.delete(key);
  }
  return keys;
}
function paint(view2) {
  const { hass, config, card } = view2;
  const nav = view2.layout === "navigation";
  if (view2.itemsConfig !== config) {
    view2.items = structureItems(config);
    view2.itemsConfig = config;
  }
  const items = view2.items;
  const rules = updateRules(view2, items);
  const visible = [];
  items.forEach((item, index) => {
    const row = view2.rows[index] ?? (view2.rows[index] = mountRow(view2));
    const show2 = matchesVisibility(hass, item.visibility, item.entity, (rule) => view2.rules.get(rules.get(rule))?.result);
    if (show2) updateRow2(view2, row, item, nav, index);
    (row.wrapper || row.control).hidden = !show2;
    if (show2) visible.push({ ...item, index });
  });
  while (view2.rows.length > items.length) {
    const row = view2.rows.pop();
    (row.wrapper || row.control).remove();
  }
  view2.group.hidden = !visible.length;
  view2.visible = visible;
  if (nav) {
    view2.frame.setAttribute("aria-label", config.name || "Navigation");
    const editing = !!(view2.root.host.editMode || view2.root.host.preview);
    card.classList.toggle("inline", editing);
    card.hidden = !visible.length && !editing;
    view2.empty.hidden = !!visible.length;
    if (!visible.length && editing) text2(view2.empty, (hass.language || "en").startsWith("fr") ? "Ajouter une destination" : "Add a destination");
    const options = footerOptions(config);
    for (const [k, v] of Object.entries(options)) card.style.setProperty("--" + k, k === "opacity" ? v + "%" : v + "px");
    syncRoute(view2);
  } else {
    const id = config.entity;
    const name = config.name ?? hass.states?.[id]?.attributes?.friendly_name ?? id ?? "";
    text2(view2.headingText, String(name));
    view2.heading.setAttribute("aria-label", String(name));
    updateGlyph(view2.headingArt, hass, id, config);
    if (!config.icon && config.show_icon !== true && view2.variant === "page") view2.headingArt.hidden = true;
    if (config.color || config.icon_color || config.color_thresholds || config.icon_opacity_unavailable != null)
      applyIndicatorStyle(view2.headingArt, { ...config, show_background: false }, hass, id);
    const action2 = config.tap_action ?? (id ? moreInfo2 : none);
    view2.heading.disabled = action2.action === "none" && !config.hold_action && !config.double_tap_action;
    bindActions(view2.heading, hass, view2.root.host, id, { ...config, tap_action: action2 });
    updateBadge(view2.headingAlert, hass, config.alert_manager, id);
  }
}
function render(root2, config, hass, layout) {
  const variant = layout === "header" && config.variant === "section" ? "section" : "page";
  let view2 = views4.get(root2);
  if (!view2 || view2.layout !== layout || view2.variant !== variant || view2.card.parentNode !== root2) {
    disposeStructure(root2);
    view2 = createView2(root2, layout, variant);
  }
  view2.config = config;
  view2.hass = hass;
  paint(view2);
}
var renderHeader = (root2, config, hass) => render(root2, config, hass, "header");
var renderNavigation = (root2, config, hass) => render(root2, config, hass, "navigation");
function disposeStructure(root2) {
  const view2 = views4.get(root2);
  if (!view2) return;
  views4.delete(root2);
  view2.stopRoutes?.();
  view2.observer?.disconnect();
  for (const entry of view2.rules.values()) entry.release();
}

// src/panel-statistics.js
var requests = /* @__PURE__ */ new WeakMap();
var formatters = /* @__PURE__ */ new Map();
function dayStart(timestamp, timeZone) {
  let formatter = formatters.get(timeZone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    });
    if (formatters.size >= 32) formatters.clear();
    formatters.set(timeZone, formatter);
  }
  const parts2 = (stamp) => Object.fromEntries(formatter.formatToParts(stamp).filter((part) => part.type !== "literal").map((part) => [part.type, Number(part.value)]));
  const today = parts2(timestamp);
  const localMidnight2 = Date.UTC(today.year, today.month - 1, today.day);
  let start = localMidnight2;
  for (let i = 0; i < 3; i++) {
    const p = parts2(start);
    const offset = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - start;
    const candidate = localMidnight2 - offset;
    if (candidate === start) break;
    start = candidate;
  }
  return start;
}
function getDailyChanges(hass, ids, timeZone, now = Date.now()) {
  const sources = [...new Set(ids)].sort();
  if (!sources.length || sources.length > 16 || typeof hass?.callWS !== "function") return Promise.resolve(null);
  let start;
  try {
    start = dayStart(now, timeZone);
  } catch {
    return Promise.resolve(null);
  }
  const connection = hass.connection || hass;
  let cache = requests.get(connection);
  if (!cache) requests.set(connection, cache = /* @__PURE__ */ new Map());
  const key = JSON.stringify([hass.user?.id, timeZone, start, sources]);
  const previous = cache.get(key);
  if (previous && (previous.pending || now - previous.at < 6e4)) return previous.promise;
  if (cache.size >= 128) cache.delete(cache.keys().next().value);
  const entry = { at: now, pending: true };
  const query = {
    type: "recorder/statistics_during_period",
    start_time: new Date(start).toISOString(),
    end_time: new Date(now).toISOString(),
    statistic_ids: sources,
    period: "5minute",
    types: ["change"]
  };
  entry.promise = Promise.resolve().then(() => hass.callWS(query)).then((result) => {
    const totals = /* @__PURE__ */ new Map();
    for (const id of sources) {
      let sum = null;
      for (const row of Array.isArray(result?.[id]) ? result[id] : []) {
        const at2 = new Date(row.start).getTime();
        if (at2 >= start && at2 < now && Number.isFinite(row.change)) sum = (sum ?? 0) + row.change;
      }
      totals.set(id, sum);
    }
    return totals;
  }).catch(() => null).finally(() => {
    entry.pending = false;
  });
  cache.set(key, entry);
  return entry.promise;
}
function sourceIds(ids) {
  if (!Array.isArray(ids) || !ids.every((id) => typeof id === "string" && id.trim())) return null;
  return [...new Set(ids.map((id) => id.trim()))];
}
function statisticSpec(options) {
  if (!options) return null;
  const total = sourceIds(options.statistic_ids);
  const subtract = sourceIds(options.subtract_statistic_ids ?? []);
  const part = sourceIds(options.part_statistic_ids ?? []);
  const operation = options.operation ?? "sum";
  const factor = options.factor ?? 1;
  if (!total?.length || !subtract || !part || !Number.isFinite(factor) || factor <= 0 || subtract.some((id) => total.includes(id)) || !["sum", "remaining_percentage"].includes(operation)) return null;
  if (operation === "remaining_percentage" ? !part.length || part.some((id) => !total.includes(id)) : part.length) return null;
  const ids = [.../* @__PURE__ */ new Set([...total, ...subtract, ...part])];
  if (ids.length > 16) return null;
  return { total, subtract, part, operation, ids, factor: options.negate === true ? -factor : factor };
}
function statisticResult(spec, changes) {
  if (!spec || !changes || spec.ids.some((id) => !Number.isFinite(changes.get(id)))) return null;
  const sum = (ids) => ids.reduce((n, id) => n + changes.get(id), 0);
  let value = sum(spec.total) - sum(spec.subtract);
  if (spec.operation === "remaining_percentage") {
    if (value <= 0) return null;
    value = Math.max(0, Math.min(100, 100 * (1 - sum(spec.part) / value)));
  }
  return value * spec.factor;
}

// src/tiles-style.js
var tileStyles = `
:host {display:block;min-width:0;container-type:inline-size}
* {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --surface:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));
  --ink:var(--primary-text-color,#202124);
  --muted:var(--secondary-text-color,#72777c);
  --control-surface:var(--signature-control-background,color-mix(in srgb,var(--ink) 6%,var(--surface)));
  --art:var(--signature-illustration-size,80px);
  display:grid;position:relative;min-width:0;isolation:isolate;color:var(--ink);
  background:var(--surface);border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--ink) 5%,transparent));
  border-radius:var(--signature-card-border-radius,22px);box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0/.035)));
  font-family:var(--signature-font-family,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif);
}
button,select,input {font:inherit;color:inherit}
button {border:0;background:transparent;padding:0;cursor:pointer;touch-action:manipulation}
button:focus-visible,select:focus-visible,input:focus-visible {outline:2px solid var(--primary-color,#2196f3);outline-offset:-2px}
.surface {position:absolute;inset:0;border-radius:inherit;width:100%;height:100%;z-index:0}
@media (hover:hover){ha-card:not(.no-hover) .surface:hover {background:color-mix(in srgb,var(--ink) calc(100% * var(--signature-card-hover-opacity,.03)),transparent)}}
.body,.footer,.progress {position:relative;pointer-events:none;min-width:0}
.body button,.body select,.body input,.footer button,.footer input,.footer select {pointer-events:auto}
.body {display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto 1fr auto;align-content:center;align-items:center;gap:3px 8px}
.header {display:flex;align-items:center;gap:6px;min-width:0;grid-column:1;grid-row:1}
.glyph {width:36px;height:36px;border-radius:12px;display:grid;place-items:center;flex:none;--mdc-icon-size:22px}
.name,.label,.detail,.number,.caption {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.name {font-size:var(--signature-name-font-size,14px);font-weight:600;line-height:1.2}
.metrics {display:flex;align-items:center;min-width:0;gap:8px;grid-column:1;grid-row:2}
.metric {min-width:0;flex:1}
.label {font-size:13px;font-weight:500;line-height:16px}
.value,.detail {display:flex;align-items:baseline;gap:3px;text-align:start;max-width:100%;border-radius:8px}
.value:disabled,.detail:disabled {pointer-events:none;cursor:default}
.value {font-weight:600}
.value ha-icon {align-self:center;--mdc-icon-size:16px}
.number {font-size:var(--signature-value-font-size,28px);line-height:1.1}
.unit,.detail {font-size:var(--signature-secondary-font-size,13px);line-height:16px;color:var(--muted);font-weight:400}
.detail {display:block;max-width:100%}.detail strong {font-weight:650}
.art {position:relative;justify-self:center;grid-column:2;grid-row:1/4;width:calc(var(--art) * var(--art-ratio,1));max-width:var(--art);height:var(--art);border-radius:10px}
.art-inner {position:absolute;inset-block:0;left:50%;transform:translateX(-50%);width:var(--art);border-radius:inherit;overflow:hidden}
.art-trigger {position:absolute;inset:0;z-index:1;border-radius:inherit}
.badges {display:flex;align-items:center;border-radius:99px;background:var(--control-surface);height:20px;z-index:2;flex:none;padding-inline:2px}
.badges .sub {width:20px;min-height:20px;max-width:20px;height:20px;--mdc-icon-size:14px;background:none;border:0}
.badges .sub .glyph {width:100%;height:100%;--mdc-icon-size:14px}
.body.has-art>.badges {position:absolute;right:0;top:0}
.body.has-art>.badges.with-alert {right:24px}
.alert {position:absolute;right:0;top:0;z-index:2}
.footer {min-width:0;display:flex;align-items:center;gap:4px;flex-wrap:wrap}
.commands,.native,.inline-commands {display:flex;align-items:center;gap:4px;min-width:0}
.sub,.native button,.native select {position:relative;display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:30px;min-height:30px;border-radius:12px;font-size:12px;font-weight:500;background:var(--control-surface)}
.sub .glyph {--mdc-icon-size:18px;width:28px;height:28px;background:transparent}
.sub .caption {max-width:100%;line-height:1.1}
.sub.command {min-height:44px;min-width:44px;flex-direction:column;gap:1px}
.sub:disabled,.native button:disabled,.native input:disabled {opacity:.55;cursor:default}
.sub.active {background:color-mix(in srgb,var(--accent) 15%,var(--surface))}
.sub[role=switch] {padding-inline:6px}
.sub[role=switch]::after {content:"";width:21px;height:12px;border-radius:10px;background:radial-gradient(circle at 6px 6px,white 4px,transparent 4.5px),var(--muted)}
.sub[role=switch][aria-checked=true]::after {background:radial-gradient(circle at 15px 6px,white 4px,transparent 4.5px),var(--accent)}
.progress {display:flex;gap:7px;align-items:center;font-size:11px;color:var(--muted)}
progress {flex:1;min-width:0;width:100%;height:4px;accent-color:var(--accent);border:0;border-radius:99px;overflow:hidden}
progress::-webkit-progress-bar {background:var(--control-surface)}
progress::-webkit-progress-value {background:var(--accent);border-radius:inherit}
.room {min-height:156px;padding:8px;gap:5px}
.room.illustrated {padding-block:6px;gap:3px;min-height:max(148px,calc(var(--art) + 68px))}
.room .body {padding:2px 4px;align-items:center}
.room.illustrated .body {padding-block:0}
.room .name {white-space:normal;overflow-wrap:anywhere}
.room .metrics {justify-content:flex-start;gap:8px}
.room .metric {flex:0 1 auto}
.room .room-humidity .number,.room .state .number {font-size:17px}
.room.state-value .state .number {font-size:var(--signature-value-font-size,28px)}
.room .footer {align-self:end;width:100%;padding-top:5px}
.room .footer.divider {border-top:1px solid var(--divider-color,color-mix(in srgb,var(--ink) 12%,transparent))}
.room .commands {display:grid;width:100%;grid-template-columns:repeat(var(--columns,4),minmax(0,1fr));gap:4px;align-items:center}
.room .commands .sub {min-width:0;height:44px;min-height:44px;background:transparent;overflow:hidden}
.room .commands .sub .glyph {height:36px;width:36px;max-width:100%;border-radius:50%}
.room .commands .command .glyph {height:24px;width:24px}
.room .metrics.in-header {grid-row:1;align-self:start;justify-self:end}
.room .header.with-metrics {padding-right:clamp(48px,24cqw,110px)}
.room .body>.detail {grid-row:3;grid-column:1/-1}
.panel {min-height:118px;padding:10px 12px;gap:3px}
.panel .body {min-height:0}
.panel .metrics {align-self:center}
.panel.heading {min-height:100px;padding:8px 18px}
.heading .name {font-size:clamp(20px,4cqw,26px)}
.heading .number {font-size:18px}.heading .value {min-height:44px;align-items:center}
.panel.strip {min-height:108px;padding:11px 15px}
.panel.strip .body {grid-template-columns:minmax(0,1fr)}
.strip .metric {position:relative}.strip .inline-commands {margin-top:4px}
.panel.media .number {font-size:18px}.panel.media .metrics {display:block}
.media .art {overflow:hidden}
.panel.media.aligned {min-height:132px;--art:76px}
.media .native {justify-content:flex-end;flex:1;flex-wrap:wrap}
.native button {width:36px;height:36px;--mdc-icon-size:21px}
.native input[type=range] {min-width:60px;width:clamp(60px,22cqw,180px);accent-color:var(--accent)}
.media.aligned .native input[type=range] {order:-1;flex:1}
.panel.media.expanded {padding:16px;justify-items:stretch}
.media.expanded .body {display:flex;flex-direction:column;gap:8px;text-align:center}
.media.expanded .art {order:-1;width:min(250px,84cqw);height:auto;max-width:none;aspect-ratio:1}
.media.expanded .art-inner {width:100%}
.media.expanded .value,.media.expanded .detail {margin:auto;text-align:center}
.media.expanded .native {justify-content:center}
.media.expanded .native input[type=range] {flex-basis:100%}
.media.art-tint::before {content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,var(--surface),transparent),var(--media-image) center/cover;opacity:.13;border-radius:inherit;pointer-events:none}
.multiline :is(.name,.detail,.label,.caption) {white-space:normal;overflow-wrap:anywhere}
@container(max-width:520px) {
  .panel.strip .metrics {display:grid;gap:6px}
  .strip .metric {display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center}
  .strip .metric .inline-commands {grid-column:2;grid-row:1/4}
}
@container(max-width:300px){.room,.panel:not(.expanded){--art:min(var(--signature-illustration-size,80px),25cqw)}.metrics{gap:4px}}
`;

// src/tiles.js
var views5 = /* @__PURE__ */ new WeakMap();
var more = { action: "more-info" };
var none2 = { action: "none" };
var yes = (value) => value === true || value === "true";
var isOff = (state) => ["off", "idle", "standby", "closed", "unknown", "unavailable"].includes(state);
var validEntity2 = (id) => typeof id === "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(id);
function elt(tag, cls, parent) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (tag === "button") e.type = "button";
  parent?.append(e);
  return e;
}
function text3(e, value) {
  const next = String(value ?? "");
  if (e.textContent !== next) e.textContent = next;
}
function rich(e, value, bold) {
  value = String(value ?? "");
  if (e._value === value && e._bold === bold) return;
  e._value = value;
  e._bold = bold;
  if (!bold) {
    text3(e, value);
    return;
  }
  e.replaceChildren(...value.split(/\*\*(.+?)\*\*/g).map((part, i) => {
    if (!(i % 2)) return document.createTextNode(part);
    const strong = elt("strong");
    strong.textContent = part;
    return strong;
  }));
}
function actions2(e, v, entity2, options, fallback) {
  const tap = options?.tap_action ?? fallback;
  e.disabled = (!tap || tap.action === "none") && !options?.hold_action && !options?.double_tap_action;
  bindActions(e, v.hass, v.root.host, entity2, { ...options, tap_action: tap || none2 });
}
function tileButtons(config) {
  const legacy = config.sub_button || {};
  const raw = config.sub_buttons ?? (Array.isArray(legacy) ? legacy : [...legacy.main || [], ...legacy.bottom || []]);
  if (!Array.isArray(raw)) return [];
  const flat = raw.flatMap((b) => Array.isArray(b?.buttons) ? b.buttons : [b]);
  return flat.map((entry, i) => {
    const b = typeof entry === "string" ? { entity: entry } : entry;
    if (!b || typeof b !== "object") return null;
    const style2 = config.sub_button_styles?.[b.css_class] ?? config.sub_button_styles?.[i + 1];
    return { ...b, ...style2, entity: b.entity || config.entity, index: i + 1 };
  }).filter(Boolean);
}
function cssToken(button2, token) {
  return String(button2.css_class || "").split(/\s+/).includes(token);
}
function roomPlan(config, hass) {
  const buttons = tileButtons(config).filter((b) => matchesVisibility(hass, b.visibility ?? b.conditions, b.entity));
  const temperature = buttons.find((b) => cssToken(b, "room-temperature"));
  const humidity = buttons.find((b) => cssToken(b, "room-humidity"));
  const illustrated = config.room_mode === "illustrated" || !config.room_mode && !!(config.illustration || config.image);
  const measure = (found, entity2, cls) => found ? { ...found, label: "", cls } : entity2 ? { entity: entity2, label: "", cls } : null;
  const temp = measure(temperature, config.temperature_entity, "room-temperature");
  const humid = measure(humidity, config.humidity_entity, "room-humidity");
  const showState = config.state != null || config.entity && (config.show_state ?? !temp);
  const state = showState && config.show_state !== false ? { ...config, label: "", cls: "state", icon: null } : null;
  const metrics2 = state ? [state] : [temp, illustrated ? null : humid].filter(Boolean);
  return { illustrated, metrics: metrics2, buttons: buttons.filter((b) => b !== temperature && b !== humidity) };
}
function panelMetrics(config, hass) {
  const globalTitle = config.title || (config.variant === "heading" ? config.name : "");
  const primary = config.primary_enabled == null || yes(config.primary_enabled);
  const items = [];
  if (primary && config.show_state !== false && (config.entity || config.state != null || config.statistics)) {
    items.push({
      ...config,
      label: globalTitle && config.show_name !== false && globalTitle !== config.name ? config.name : "",
      icon: config.metric_icon,
      primary: true,
      slot: 1,
      tap_action: config.value_tap_action
    });
  }
  for (const [i, spec] of (Array.isArray(config.information) ? config.information : []).entries()) {
    if (spec && typeof spec === "object" && (spec.enabled == null || yes(spec.enabled)) && matchesVisibility(hass, spec.visibility, spec.entity)) items.push({ ...spec, label: spec.name, slot: i + 2 });
    if (items.filter((item) => !item.primary).length === 2) break;
  }
  return items;
}
function mediaReading(hass, config) {
  const state = hass.states[config.entity], a = state?.attributes || {};
  const active = ["playing", "paused", "buffering"].includes(state?.state) || state?.state === "on" && a.media_title && a.media_title !== a.source;
  const title = config.state ?? (active && (a.media_title || a.app_name) || formatState(hass, config.entity));
  const extras = [active && (a.media_artist || a.media_series_title), a.source, readSecondary(hass, config.secondary, config.entity).text];
  const seen = /* @__PURE__ */ new Set([String(title).trim().toLowerCase()]);
  const detail = extras.flatMap((value) => value ? String(value).split("·") : []).map((s) => s.trim()).filter((s) => {
    const key = s.toLowerCase();
    if (!s || seen.has(key)) return false;
    seen.add(key);
    return true;
  }).join(" · ");
  return { active: !!active, title, detail };
}
function art(box, hass, entity2, options) {
  const state = hass.states[entity2];
  const key = JSON.stringify([entity2, options.icon, options.image, options.illustration, hass.themes?.darkMode, state?.attributes?.icon, state?.attributes?.entity_picture]);
  if (key !== box._artKey) {
    box._artKey = key;
    box.replaceChildren(createArtwork(hass, entity2, options));
  }
  if (box.firstChild?.localName === "ha-state-icon") {
    box.firstChild.hass = hass;
    box.firstChild.stateObj = state;
  }
}
function createView3(root2) {
  const style2 = elt("style");
  style2.textContent = tileStyles;
  const card = elt("ha-card"), surface2 = elt("button", "surface", card), body = elt("div", "body", card);
  const header2 = elt("div", "header", body), glyph = elt("div", "glyph", header2), name = elt("div", "name", header2);
  const metrics2 = elt("div", "metrics", body), detail = elt("button", "detail", body);
  const artwork = elt("div", "art", body), artInner = elt("div", "art-inner", artwork), artButton = elt("button", "art-trigger", artwork);
  const badges = elt("div", "badges", header2), alert = elt("div", "alert", body);
  const footer = elt("div", "footer", card), commands = elt("div", "commands", footer), native = elt("div", "native", footer);
  const progress2 = elt("div", "progress", card), elapsed = elt("span", "elapsed", progress2), bar = elt("progress", "", progress2), total = elt("span", "total", progress2);
  const v = {
    root: root2,
    card,
    surface: surface2,
    body,
    header: header2,
    glyph,
    name,
    metrics: metrics2,
    detail,
    artwork,
    artInner,
    artButton,
    badges,
    alert,
    footer,
    commands,
    native,
    progress: progress2,
    elapsed,
    bar,
    total,
    rows: /* @__PURE__ */ new Map(),
    subs: /* @__PURE__ */ new Map()
  };
  root2.replaceChildren(style2, card);
  views5.set(root2, v);
  return v;
}
function view(root2, config, hass, layout) {
  let v = views5.get(root2);
  if (!v || v.card.parentNode !== root2) {
    disposeTiles(root2);
    v = createView3(root2);
  }
  v.config = config;
  v.hass = hass;
  const c = v.card;
  c.className = layout;
  c.classList.toggle("multiline", !!config.multiline);
  c.classList.toggle("no-hover", config.hover === false || config.room_hover === false);
  c.style.setProperty("--accent", resolveAccent(config.color));
  const border = resolveAccent(config.border_color, "");
  c.style.boxShadow = border ? "inset 0 0 0 2px " + border : "";
  let background = "";
  if (yes(config.color_background)) background = "color-mix(in srgb,var(--accent) 16%,var(--surface))";
  c.style.setProperty("--base-background", background || "var(--surface)");
  c.style.backgroundColor = "var(--base-background)";
  const ids = collectEntityIds(config), badge = makeAlertBadge(hass, config, ids);
  v.alert.replaceChildren(...badge ? [badge] : []);
  v.badges.classList.toggle("with-alert", !!badge);
  applyAlertTint(c, hass, config, ids);
  actions2(v.surface, v, config.entity, config, validEntity2(config.entity) ? more : none2);
  v.surface.setAttribute("aria-label", config.title || config.name || hass.states[config.entity]?.attributes.friendly_name || config.entity || "Signature");
  return v;
}
function header(v, title, glyph) {
  const { config: c, hass } = v;
  text3(v.name, title);
  v.glyph.hidden = !glyph;
  if (glyph) {
    art(v.glyph, hass, c.entity, { icon: c.icon });
    applyIndicatorStyle(v.glyph, c, hass, c.entity);
  }
  v.header.hidden = !title && !glyph && v.badges.hidden;
}
function scaledArt(v, options, visible) {
  const { hass, config: c } = v;
  if (visible) {
    art(v.artInner, hass, c.entity, options);
    const artwork = v.artInner.firstChild;
    visible = artwork?.dataset.artwork && artwork.dataset.artwork !== "empty";
  }
  v.artwork.hidden = !visible;
  v.body.classList.toggle("has-art", !!visible);
  const ratio = numericValue(options?.illustration?.width_ratio);
  v.card.style.setProperty("--art-ratio", ratio > 0 && ratio <= 1 ? ratio : 1);
  const parent = visible ? v.body : v.header;
  if (v.badges.parentNode !== parent) parent.append(v.badges);
  return !!visible;
}
function newMetric(v) {
  const el = elt("div", "metric");
  const label2 = elt("div", "label", el), value = elt("button", "value", el), glyph = elt("span", "metric-icon", value);
  const number = elt("span", "number", value), unit = elt("span", "unit", value), detail = elt("button", "detail", el);
  const inline = elt("div", "inline-commands", el);
  return { el, label: label2, value, glyph, number, unit, detail, inline };
}
function customReading(input, unit) {
  const raw = String(input ?? "").trim();
  if (unit) return { value: raw, unit };
  const match = raw.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);
  return match ? { value: match[1].trim(), unit: match[2] } : { value: raw, unit: "" };
}
function formatStatistic(hass, spec, raw) {
  const digits = Math.max(0, Math.min(6, Math.trunc(numericValue(spec.decimals) ?? 2)));
  const value = raw === null ? "—" : new Intl.NumberFormat(hass.locale?.language || hass.language, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  }).format(raw);
  return { value, unit: raw === null ? "" : spec.unit || "" };
}
function paintMetric(row, v, item, changes) {
  const { hass } = v;
  let reading;
  if (item.statistics) reading = formatStatistic(hass, item.statistics, statisticResult(statisticSpec(item.statistics), changes));
  else reading = item.state != null ? customReading(item.state, item.unit) : stateParts(hass, item.entity, item.attribute);
  text3(row.number, reading.value);
  text3(row.unit, item.unit ?? reading.unit);
  const infoAction = item.tap_action ?? (validEntity2(item.entity) ? more : none2);
  actions2(row.value, v, item.entity, { ...item, tap_action: infoAction, hold_action: item.hold_action ?? (validEntity2(item.entity) ? more : none2) }, infoAction);
  row.value.setAttribute("aria-label", [item.label, reading.value, item.unit ?? reading.unit].filter(Boolean).join(" "));
  const secondary = readSecondary(hass, item.secondary, item.entity);
  if (item.secondary_statistics && item.statistics) {
    const parts2 = formatStatistic(hass, item.secondary_statistics, statisticResult(statisticSpec(item.secondary_statistics), row.secondaryValid ? changes : null));
    secondary.text = [parts2.value, parts2.unit].filter(Boolean).join(" ");
  }
  rich(row.detail, secondary.text, v.config.secondary_bold);
  row.detail.hidden = !secondary.text;
  actions2(row.detail, v, secondary.entity || item.entity, {}, secondary.entity ? more : infoAction);
  if (item.index) {
    row.value.dataset.pinIndex = item.index;
    row.detail.dataset.pinIndex = item.index;
  } else {
    delete row.value.dataset.pinIndex;
    delete row.detail.dataset.pinIndex;
  }
}
function updateMetric(row, v, item) {
  const { hass } = v;
  row.el.className = "metric " + (item.cls || "");
  text3(row.label, item.label);
  row.label.hidden = !item.label;
  row.glyph.hidden = !item.icon;
  if (item.icon) {
    if (row.glyph._icon !== item.icon) {
      row.glyph._icon = item.icon;
      row.glyph.replaceChildren(createIcon(item.icon));
    }
    applyIndicatorStyle(row.glyph, { ...item, show_background: false }, hass, item.entity);
  }
  row.item = item;
  if (!item.statistics) {
    row.request = null;
    paintMetric(row, v, item, null);
    return;
  }
  const main = statisticSpec(item.statistics), extra = statisticSpec(item.secondary_statistics);
  if (!main) {
    row.request = null;
    paintMetric(row, v, item, null);
    return;
  }
  const zone = item.statistics.time_zone || hass.config?.time_zone || "UTC";
  const combined = [.../* @__PURE__ */ new Set([...main.ids, ...extra?.ids || []])];
  row.secondaryValid = !!extra && combined.length <= 16 && (!item.secondary_statistics.time_zone || item.secondary_statistics.time_zone === zone);
  const ids = row.secondaryValid ? combined : main.ids;
  const now = Date.now();
  let start;
  try {
    start = dayStart(now, zone);
  } catch {
    row.request = null;
    paintMetric(row, v, item, null);
    return;
  }
  const request2 = getDailyChanges(hass, ids, zone, now);
  if (row.request !== request2) {
    row.request = request2;
    row.changes = null;
    request2.then((changes) => {
      if (row.request !== request2 || !row.el.isConnected || views5.get(v.root) !== v) return;
      if (dayStart(Date.now(), zone) !== start) {
        updateMetric(row, v, row.item);
        return;
      }
      row.changes = changes;
      paintMetric(row, v, row.item, changes);
    });
  }
  paintMetric(row, v, item, row.changes);
}
function place(parent, child, index) {
  if (parent.children[index] !== child) parent.insertBefore(child, parent.children[index] || null);
}
function updateMetrics(v, items) {
  const keep = /* @__PURE__ */ new Set();
  items.forEach((item, index) => {
    const key = item.slot ?? item.cls ?? index;
    keep.add(key);
    let row = v.rows.get(key);
    if (!row) v.rows.set(key, row = newMetric(v));
    place(v.metrics, row.el, index);
    updateMetric(row, v, item);
  });
  for (const [key, row] of v.rows) if (!keep.has(key)) {
    row.request = null;
    row.el.remove();
    v.rows.delete(key);
  }
  v.metrics.hidden = items.length === 0;
}
function createSub(v, item) {
  const selector = item.sub_button_type === "select" || item.type === "select";
  if (selector) {
    const el2 = elt("select", "sub selector");
    const entry = { el: el2, selector };
    el2.addEventListener("change", () => {
      const current = entry.item;
      if (el2.disabled || !current) return;
      const domain = current.entity.split(".")[0];
      const service = domain === "media_player" ? "select_source" : "select_option";
      runAction(v.hass, v.root.host, current.entity, {
        action: "perform-action",
        perform_action: domain + "." + service,
        target: { entity_id: current.entity },
        data: { [service === "select_source" ? "source" : "option"]: el2.value }
      }, el2);
    });
    return entry;
  }
  const el = elt("button", "sub"), glyph = elt("span", "glyph", el), caption = elt("span", "caption", el);
  return { el, glyph, caption, selector: false };
}
function updateSub(entry, v, item) {
  const { hass } = v, e = entry.el, state = hass.states[item.entity];
  const name = item.name ?? state?.attributes.friendly_name ?? item.entity ?? "";
  const isDisabled = item.disabled != null && item.disabled !== false && item.disabled !== "false";
  entry.item = item;
  e.dataset.pinIndex = item.index;
  e.setAttribute("aria-label", name || "Commande");
  e.title = name;
  if (entry.selector) {
    const media = item.entity?.startsWith("media_player.");
    const values = state?.attributes[media ? "source_list" : "options"] || [];
    const key = JSON.stringify(values);
    if (key !== entry.list) {
      e.replaceChildren(...values.map((s) => new Option(s, s)));
      entry.list = key;
    }
    e.value = (media ? state?.attributes.source : state?.state) ?? "";
    e.disabled = isDisabled || !values.length || !["media_player", "select", "input_select"].includes(item.entity?.split(".")[0]);
    return;
  }
  const checked = item.active == null ? !!state && !isOff(state.state) : yes(item.active);
  const badge = item.type === "badge" || cssToken(item, "room-status");
  const role = item.type === "switch" ? "switch" : "button";
  e.className = ["sub", item.type || "", checked ? "active" : ""].join(" ");
  e.setAttribute("role", role);
  if (role === "switch") e.setAttribute("aria-checked", String(checked));
  else e.removeAttribute("aria-checked");
  const label2 = [];
  if (!badge && (item.show_name || item.name && item.show_name !== false || item.type === "command")) label2.push(name);
  if (!badge && (item.show_state || item.show_attribute || item.attribute)) label2.push(formatState(hass, item.entity, item.attribute));
  text3(entry.caption, label2.join(" "));
  entry.caption.hidden = !label2.length;
  entry.glyph.hidden = item.show_icon === false;
  art(entry.glyph, hass, item.entity, { icon: item.icon });
  const autoColor = v.config.room_auto_colors !== false && checked && state?.attributes?.rgb_color;
  const rgb = Array.isArray(autoColor) && autoColor.length === 3 && autoColor.every(Number.isFinite) ? "rgb(" + autoColor.join(",") + ")" : void 0;
  const accent = item.color || rgb || (checked ? v.config.color : "var(--secondary-text-color)");
  e.style.setProperty("--accent", resolveAccent(accent));
  applyIndicatorStyle(entry.glyph, { ...item, color: accent, show_background: !badge && item.show_background !== false }, hass, item.entity);
  const outline = resolveAccent(item.icon_outline_color, "");
  entry.glyph.style.webkitTextStroke = outline ? "1.5px " + outline : "";
  const fallback = role === "switch" ? { action: "toggle" } : validEntity2(item.entity) ? more : none2;
  actions2(e, v, item.entity, item, fallback);
  if (isDisabled) e.disabled = true;
  e.dataset.disabled = String(isDisabled);
  if (isDisabled) bindActions(e, hass, v.root.host, item.entity, { tap_action: none2, hold_action: none2, double_tap_action: none2 });
}
function updateButtons(v, buttons, where) {
  const keep = /* @__PURE__ */ new Set(), counts = /* @__PURE__ */ new Map();
  for (const item of buttons) {
    const target = where(item, counts);
    if (!target) continue;
    const key = item.index;
    keep.add(key);
    let entry = v.subs.get(key);
    const selector = item.sub_button_type === "select" || item.type === "select";
    if (!entry || entry.selector !== selector) {
      entry?.el.remove();
      entry = createSub(v, item);
      v.subs.set(key, entry);
    }
    const index = counts.get(target) || 0;
    place(target, entry.el, index);
    updateSub(entry, v, item);
    counts.set(target, index + 1);
  }
  for (const [k, r] of v.subs) if (!keep.has(k)) {
    r.el.remove();
    v.subs.delete(k);
  }
  v.commands.hidden = !counts.get(v.commands);
  v.badges.hidden = !counts.get(v.badges);
  return counts;
}
function updateNative(v, media) {
  const c = v.config;
  const key = media ? JSON.stringify([c.entity, c.hide]) : "";
  if (v.controlKey !== key) {
    v.nativeControls?.dispose();
    v.nativeControls = null;
    v.native.replaceChildren();
    v.controlKey = key;
    if (media) v.nativeControls = mountControls(v.native, { entity: c.entity, controls: "media", hide: c.hide }, v.root.host);
  }
  v.nativeControls?.update(v.hass);
  if (!media) v.native.hidden = true;
}
function mediaPosition(state, now = Date.now()) {
  const a = state?.attributes;
  if (!a || !Number.isFinite(a.media_duration) || a.media_duration <= 0 || !Number.isFinite(a.media_position) || a.media_position < 0) return null;
  const stamp = Date.parse(a.media_position_updated_at);
  const ticking = state.state === "playing" && Number.isFinite(stamp);
  const seconds = Math.min(a.media_duration, a.media_position + (ticking ? Math.max(0, now - stamp) / 1e3 : 0));
  return { position: Math.floor(seconds), duration: Math.floor(a.media_duration), ticking: ticking && seconds < a.media_duration };
}
function clock(seconds) {
  const h = Math.floor(seconds / 3600), m = Math.floor(seconds / 60) % 60, s = String(seconds % 60).padStart(2, "0");
  return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + s;
}
function progress(v, media) {
  const c = v.config;
  const canPlay = media && c.media_layout === "aligned" && c.media_progress === true && mediaReading(v.hass, c).active;
  const pos = canPlay ? mediaPosition(v.hass.states[c.entity]) : null;
  const value = !media ? numericValue(c.progress?.value) : null;
  v.progress.hidden = !pos && value === null;
  v.elapsed.hidden = v.total.hidden = !pos;
  if (pos) {
    text3(v.elapsed, clock(pos.position));
    text3(v.total, clock(pos.duration));
    v.bar.max = Math.max(1, pos.duration);
    v.bar.value = pos.position;
    v.bar.setAttribute("aria-label", clock(pos.position) + " / " + clock(pos.duration));
  } else if (value !== null) {
    v.bar.max = 100;
    v.bar.value = Math.max(0, Math.min(100, value));
    v.bar.setAttribute("aria-label", v.bar.value + " %");
  }
  v.bar.style.accentColor = resolveAccent(c.progress?.color, "var(--accent)");
  if (pos?.ticking && !v.tick) {
    v.tick = setInterval(() => {
      if (!v.root.host.isConnected) {
        clearInterval(v.tick);
        v.tick = null;
      } else progress(v, true);
    }, 1e3);
  } else if (!pos?.ticking && v.tick) {
    clearInterval(v.tick);
    v.tick = null;
  }
}
function renderRoom(root2, config, hass) {
  const v = view(root2, config, hass, "room"), plan = roomPlan(config, hass);
  const columns = Math.max(1, Math.min(6, Math.round(numericValue(config.room_control_columns) ?? 4)));
  v.card.style.setProperty("--columns", columns);
  v.card.classList.toggle("illustrated", plan.illustrated);
  v.card.classList.toggle("state-value", yes(config.room_state_as_value));
  scaledArt(v, config, plan.illustrated && !!(config.illustration || config.image));
  v.artButton.hidden = true;
  const border = resolveAccent(config.icon_border_color, "");
  v.artInner.style.boxShadow = border ? "inset 0 0 0 2px " + border : "";
  updateMetrics(v, plan.metrics);
  const details2 = readSecondary(hass, config.secondary, config.entity);
  rich(v.detail, details2.text, config.secondary_bold);
  v.detail.hidden = !details2.text;
  actions2(v.detail, v, details2.entity, {}, details2.entity ? more : none2);
  const inHeader = config.room_measures_position === "header" && !plan.illustrated && !details2.text && !plan.metrics.some((m) => m.cls === "state");
  v.metrics.classList.toggle("in-header", inHeader);
  v.header.classList.toggle("with-metrics", inHeader);
  const counts = updateButtons(v, plan.buttons, (item) => item.type === "badge" || cssToken(item, "room-status") ? v.badges : v.commands);
  const rows = Math.ceil((counts.get(v.commands) || 0) / columns);
  const extra = Math.max(0, rows - (inHeader ? 2 : 1)) * 48;
  v.card.style.minHeight = plan.illustrated ? "calc(max(148px,var(--art) + 68px) + " + extra + "px)" : (details2.text ? 180 : 156) + extra + "px";
  v.footer.classList.toggle("divider", config.room_show_divider !== false);
  v.footer.hidden = v.commands.hidden;
  header(v, config.name ?? hass.states[config.entity]?.attributes.friendly_name ?? "", !plan.illustrated && config.show_icon !== false);
  updateNative(v, false);
  progress(v, false);
}
function renderPanel(root2, config, hass) {
  const v = view(root2, config, hass, "panel"), media = config.entity?.startsWith("media_player.");
  const variant = !media && ["heading", "strip"].includes(config.variant) ? config.variant : "classic";
  v.card.classList.add(variant);
  v.card.style.minHeight = "";
  v.card.classList.toggle("media", !!media);
  v.detail.hidden = true;
  v.header.classList.remove("with-metrics");
  v.metrics.classList.remove("in-header");
  v.footer.classList.remove("divider");
  let artOptions = config;
  let metricItems;
  if (media) {
    const mode = ["expanded", "aligned"].includes(config.media_layout) ? config.media_layout : "classic";
    v.card.classList.add(mode);
    const info = mediaReading(hass, config);
    const picture = hass.states[config.entity]?.attributes.entity_picture;
    const usePicture = mode === "classic" || info.active;
    if (!usePicture) artOptions = { ...config, icon: "mdi:speaker", illustration: { ...typeof config.illustration === "object" ? config.illustration : { image: config.illustration || config.image }, media_artwork: false } };
    else if (mode === "expanded") artOptions = { ...config, illustration: { ...typeof config.illustration === "object" ? config.illustration : { image: config.illustration || config.image }, media_artwork: true } };
    const source = usePicture && artOptions.illustration?.media_artwork === true && typeof picture === "string" && /^(?:\/(?!\/)|https?:\/\/)/i.test(picture) && !/[\x00-\x1f\x7f]/.test(picture) ? picture : "";
    v.card.classList.toggle("art-tint", !!source);
    v.card.style.setProperty("--media-image", source ? "url(" + JSON.stringify(source) + ")" : "none");
    metricItems = [{ entity: config.entity, state: info.title, secondary: info.detail, tap_action: config.value_tap_action, slot: 1 }];
  } else metricItems = panelMetrics(config, hass);
  const wanted = !!(artOptions.illustration || artOptions.image);
  scaledArt(v, artOptions, variant !== "strip" && wanted);
  v.artButton.hidden = true;
  updateMetrics(v, metricItems);
  const buttons = tileButtons(config).filter((item) => matchesVisibility(hass, item.visibility ?? item.conditions, item.entity));
  const open = media && buttons.find((item) => cssToken(item, "signature-media-open"));
  if (open && !v.artwork.hidden) {
    v.artButton.hidden = false;
    v.artButton.dataset.pinIndex = open.index;
    v.artButton.setAttribute("aria-label", open.name || "Détails");
    actions2(v.artButton, v, open.entity, open, more);
  } else delete v.artButton.dataset.pinIndex;
  updateButtons(v, buttons, (item, counts) => {
    if (item === open && !v.artwork.hidden) return null;
    if (item.type === "badge") return v.badges;
    if (variant === "strip" && item.column) return v.rows.get(Number(item.column))?.inline;
    return (counts.get(v.commands) || 0) < 3 ? v.commands : null;
  });
  const title = config.title || (config.show_name !== false || variant === "heading" ? config.name ?? hass.states[config.entity]?.attributes.friendly_name : "");
  header(v, title, false);
  updateNative(v, media);
  progress(v, media);
  v.footer.hidden = v.commands.hidden && v.native.hidden;
}
function disposeTiles(root2) {
  const v = views5.get(root2);
  if (!v) return;
  views5.delete(root2);
  for (const row of v.rows.values()) row.request = null;
  clearInterval(v.tick);
  v.nativeControls?.dispose();
}

// src/weather-shared.js
function attr(el, key, value) {
  const serialized = String(value);
  if (el.getAttribute(key) !== serialized) el.setAttribute(key, serialized);
}
function text4(el, value) {
  const serialized = String(value);
  if (el.textContent !== serialized) el.textContent = serialized;
}
function create(tag, className, svg = false) {
  const el = svg ? document.createElementNS("http://www.w3.org/2000/svg", tag) : document.createElement(tag);
  if (className) attr(el, "class", className);
  return el;
}
function weatherFrame(root2, css4) {
  const style2 = create("style");
  style2.textContent = css4;
  const frame = create("ha-card");
  root2.replaceChildren(style2, frame);
  return frame;
}
function updateWeatherAlert(runtime, hass, config) {
  const ids = new Set(collectEntityIds(config));
  for (const local of Object.values(config.local || {})) {
    const id = typeof local === "string" ? local : local?.entity;
    if (id) ids.add(id);
  }
  const sources = [...ids];
  const badge = makeAlertBadge(hass, config, sources);
  if (badge) {
    if (!runtime.badge) {
      runtime.badge = create("span", "signature-weather-badge");
      runtime.host.append(runtime.badge);
    }
    runtime.badge.replaceChildren(badge);
  } else if (runtime.badge) {
    runtime.badge.remove();
    runtime.badge = void 0;
  }
  applyAlertTint(runtime.host, hass, config, sources);
}
var localeFor = (hass) => hass.locale?.language || hass.language || globalThis.navigator?.language || "en";
var numberLocales = { comma_decimal: "en-US", decimal_comma: "de", space_comma: "fr", quote_decimal: "de-CH", none: "en-US" };
function formatterFor(hass, options) {
  const format = hass.locale?.number_format;
  const locale = format === "system" ? void 0 : numberLocales[format] ?? localeFor(hass);
  return new Intl.NumberFormat(locale, { ...options, useGrouping: format !== "none" });
}

// src/weather-styles.js
var styles = `
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --sw-surface: var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)));
  --sw-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --sw-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--sw-surface)));
  --sw-sun: var(--weather-icon-sun-color,#e7ad14);
  --sw-cloud: var(--weather-icon-cloud-back-color,#8c959d);
  --sw-rain: var(--weather-icon-rain-color,#269bbd);
  --sw-cool: var(--signature-weather-cool-color,#8bc3d2);
  --sw-warm: var(--signature-weather-warm-color,#e9ac70);
  font-family: var(--signature-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: var(--signature-card-border-radius, 22px);
  border: 1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color) 5%, transparent));
  box-shadow: var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / .035)));
  background: var(--sw-surface);
  overflow: hidden;
}

.sw-canvas {
  width: 100%;
  color: var(--primary-text-color);
  font-size: var(--signature-name-font-size,14px);
  font-weight: var(--signature-font-weight-normal,400);
  line-height: 1.3;
}
.sw-canvas * {
  box-sizing: border-box;
}
.sw-canvas [hidden] {
  display: none !important;
}
.sw-canvas button {
  appearance: none;
  border: 0;
  padding: 0;
  margin: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.sw-canvas button:focus-visible {
  outline: 2px solid var(--sw-rain);
  outline-offset: -2px;
}
.sw-current {
  display: grid;
  grid-template-columns: 36px minmax(0,1fr) auto;
  gap: 10px;
  align-items: center;
  padding: 18px 16px 12px;
}
.sw-current-icon {
  --mdc-icon-size: 32px;
}
.sw-name {
  font-size: var(--signature-name-font-size, 14px);
  font-weight: var(--signature-font-weight-semibold, 600);
  letter-spacing: -.2px;
  overflow-wrap: anywhere;
}
.sw-condition {
  font-size: var(--signature-secondary-font-size, 13px);
  color: var(--secondary-text-color);
  margin-top: 3px;
  overflow-wrap: anywhere;
}
.sw-current-temperature {
  display: inline-flex;
  align-items: baseline;
  gap: 3px;
  font-size: var(--signature-temperature-font-size,30px) !important;
  font-weight: var(--signature-font-weight-medium, 500) !important;
  letter-spacing: -.7px;
  white-space: nowrap;
}
.sw-current-unit {
  font-size: var(--signature-temperature-unit-font-size,13px);
  font-weight: var(--signature-font-weight-normal, 400);
  letter-spacing: 0;
  color: var(--secondary-text-color);
}
.sw-current-metrics {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  padding: 0 16px 12px;
}
.sw-metric {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 32px;
  font-size: var(--signature-caption-font-size,12px) !important;
  color: var(--secondary-text-color) !important;
}
/* Keep numeric figures after the canvas button font reset. */
.sw-canvas :is(.sw-current-temperature,.sw-metric) {
  font-variant-numeric: tabular-nums;
}
.sw-metric ha-icon {
  --mdc-icon-size: 16px;
}
.sw-toolbar {
  position: relative;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 12px;
  padding: 12px 16px 0;
}
.sw-current:not([hidden]) + .sw-current-metrics + .sw-toolbar {
  border-top: 1px solid transparent;
}
.sw-current:not([hidden]) + .sw-current-metrics + .sw-toolbar::before, .sw-canvas[data-layout="ranges"] .sw-entry + .sw-entry::before, .sw-detail::before {
  content: '';
  position: absolute;
  inset-inline: var(--signature-divider-inset, 16px);
  height: 1px;
  background: var(--sw-divider);
  pointer-events: none;
  top: -1px;
}
.sw-tabs {
  display: inline-flex;
  gap: 3px;
  border-radius: var(--signature-control-border-radius, 14px);
  background: var(--sw-track);
  padding: 3px;
}
.sw-canvas .sw-tab {
  padding: 0 10px !important;
  min-height: var(--signature-control-height, 40px);
  font-size: var(--signature-secondary-font-size, 13px) !important;
  border-radius: max(0px, calc(var(--signature-control-border-radius, 14px) - 3px));
  color: var(--secondary-text-color);
}
.sw-tab[aria-pressed="true"] {
  color: var(--primary-text-color);
  background: var(--sw-surface);
  box-shadow: var(--signature-control-box-shadow, 0 1px 4px rgb(0 0 0 / .06));
}
.sw-forecast {
  display: flex;
  padding: 18px 12px;
  overflow-x: auto;
}
.sw-entry {
  position: relative;
  flex: 1 0 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 9px;
  min-height: 125px;
  padding: 0 1px 8px !important;
}
.sw-entry[aria-pressed="true"]::after {
  content: '';
  position: absolute;
  bottom: 0;
  width: 14px;
  height: 2px;
  border-radius: 2px;
  background: var(--sw-cloud);
}
.sw-entry-label {
  font-size: var(--signature-caption-font-size,12px);
  color: var(--secondary-text-color);
  white-space: pre-line;
  text-align: center;
}
.sw-entry-icon {
  --mdc-icon-size: 28px;
  margin: 2px 0;
}
.sw-high {
  font-size: 20px;
  font-weight: var(--signature-font-weight-medium, 500);
  letter-spacing: -.3px;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.sw-low {
  font-size: var(--signature-secondary-font-size,13px);
  color: var(--secondary-text-color);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.sw-range {
  display: none;
}
.sw-canvas[data-layout="ranges"] .sw-forecast {
  --sw-forecast-inset: 16px;
  display: block;
  padding: 6px var(--sw-forecast-inset);
  overflow: visible;
}
.sw-canvas[data-layout="ranges"] .sw-entry {
  display: grid;
  grid-template-columns: 58px 26px 42px minmax(20px,1fr) 48px;
  gap: 10px;
  width: 100%;
  min-height: 56px;
  padding: 0 !important;
  text-align: left;
}
.sw-canvas[data-layout="ranges"] .sw-entry::after {
  display: none;
}
.sw-canvas[data-layout="ranges"] .sw-entry + .sw-entry {
  border-top: 1px solid transparent;
}
.sw-canvas[data-layout="ranges"] .sw-entry + .sw-entry::before {
  inset-inline: calc(var(--signature-divider-inset,16px) - var(--sw-forecast-inset));
}
.sw-canvas[data-layout="ranges"] .sw-entry-label {
  grid-column: 1;
  grid-row: 1;
  color: var(--primary-text-color);
  text-align: left;
}
.sw-canvas[data-layout="ranges"] .sw-entry[aria-pressed="true"] .sw-entry-label {
  font-weight: var(--signature-font-weight-semibold, 600);
}
.sw-canvas[data-layout="ranges"] .sw-entry-icon {
  grid-column: 2;
  grid-row: 1;
  --mdc-icon-size: 24px;
  margin: 0;
}
.sw-canvas[data-layout="ranges"] .sw-low {
  grid-column: 3;
  grid-row: 1;
  text-align: right;
}
.sw-canvas[data-layout="ranges"] .sw-high {
  grid-column: 5;
  grid-row: 1;
  text-align: right;
  font-size: 16px;
  letter-spacing: 0;
}
.sw-canvas[data-layout="ranges"] .sw-range {
  display: block;
  grid-column: 4;
  grid-row: 1;
  position: relative;
  height: 6px;
  border-radius: 6px;
  background: var(--sw-track);
}
.sw-range-fill {
  position: absolute;
  height: 6px;
  border-radius: 6px;
  background: linear-gradient(90deg,var(--sw-cool),var(--sw-warm));
}
.sw-range-point {
  position: absolute;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  transform: translateX(-50%);
  background: var(--sw-warm);
}
.sw-detail {
  position: relative;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 12px;
  min-height: 48px;
  padding: 10px 16px;
  border-top: 1px solid transparent;
  font-size: var(--signature-caption-font-size,12px);
  color: var(--secondary-text-color);
}
.sw-detail-title {
  flex: 1 1 130px;
  overflow-wrap: anywhere;
}
.sw-detail-metric {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.sw-detail-metric ha-icon {
  --mdc-icon-size: 14px;
}
.sw-status {
  padding: 25px 16px;
  color: var(--secondary-text-color);
  font-size: var(--signature-secondary-font-size,13px);
  text-align: center;
}
@container (max-width: 360px) {
  .sw-forecast {
    padding-left: 8px;
    padding-right: 8px;
  }
  .sw-high {
    font-size: 18px;
  }
  .sw-current {
    grid-template-columns: 28px minmax(0,1fr) auto;
    gap: 8px;
    padding-left: 12px;
    padding-right: 12px;
  }
  .sw-current-icon {
    --mdc-icon-size: 26px;
  }
  .sw-current-temperature {
    font-size: max(20px,calc(var(--signature-temperature-font-size,30px) - 4px)) !important;
  }
  .sw-canvas[data-layout="ranges"] .sw-forecast {
    --sw-forecast-inset: 12px;
  }
  .sw-canvas[data-layout="ranges"] .sw-entry {
    grid-template-columns: 50px 24px 40px minmax(16px,1fr) 46px;
    gap: 7px;
  }
  .sw-canvas[data-layout="ranges"] .sw-high {
    font-size: 15px;
  }
}
@media (pointer: coarse) {
  .sw-canvas .sw-tab,.sw-metric {
    min-height: var(--signature-control-touch-height,44px);
  }
}
.signature-weather-badge { position:absolute; inset-block-start:5px; inset-inline-end:5px; z-index:1; pointer-events:none; }


.sw-canvas[data-layout="strip"] {
  display: flex;
  align-items: stretch;
  height: 50px;
  min-width: 0;
}
.sw-clock {
  flex: 0 1 24%;
  min-width: 62px;
  display: grid;
  place-content: center;
  text-align: center;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}
.sw-clock time { font-weight: 600; font-size: 18px; }
.sw-clock span { font-size: var(--signature-caption-font-size,12px); color: var(--secondary-text-color); }
.sw-canvas[data-layout="strip"] .sw-forecast {
  display: flex;
  gap: 4px;
  flex: 1;
  min-width: 0;
  align-items: stretch;
  padding: 0 6px;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  scroll-snap-type: x proximity;
}
.sw-canvas[data-layout="strip"] .sw-forecast::-webkit-scrollbar { display: none; }
.sw-canvas[data-layout="strip"] .sw-entry {
  display: flex;
  flex: 1 0 auto;
  flex-direction: row;
  align-items:center;
  justify-content:center;
  gap: 4px;
  min-height: 44px;
  padding: 0 4px !important;
  scroll-snap-align: start;
}
.sw-canvas[data-layout="strip"] .sw-entry-icon { order: -2; --mdc-icon-size: 19px; margin: 0; }
.sw-canvas[data-layout="strip"] .sw-entry-label { order: -1; }
.sw-canvas[data-layout="strip"] .sw-low { order: 0; }
.sw-canvas[data-layout="strip"] .sw-high { order: 1; font-size: var(--signature-name-font-size,14px); }
.sw-canvas[data-layout="strip"] .sw-entry:has(.sw-low:not([hidden])) .sw-high::before {
  content: '/';
  margin-inline-end: 4px;
  color: var(--secondary-text-color);
  font-weight: 400;
}
.sw-canvas[data-layout="strip"] .sw-entry[aria-pressed="true"]::after { bottom: 3px; }
.sw-canvas[data-layout="strip"] .sw-status { align-self: center; padding: 0 9px; flex: 1; }
`;

// src/weather.js
var views6 = /* @__PURE__ */ new WeakMap();
var available2 = (state) => state && !["unknown", "unavailable"].includes(state.state);
function visibleForecast(forecast, period, count, now, dateKey, today = dateKey(now)) {
  const hourStart = Math.floor(now.getTime() / 36e5) * 36e5;
  const records = forecast.filter((item) => item && item.datetime != null).map((item) => ({ ...item, date: new Date(item.datetime) })).filter((item) => Number.isFinite(item.date.getTime()) && (period === "hourly" ? item.date.getTime() >= hourStart : dateKey(item.date) >= today)).sort((a, b) => a.date - b.date).slice(0, count);
  const values = records.flatMap((item) => [numericValue(item.temperature), numericValue(item.templow)]).filter((value) => value !== null);
  return { records, minimum: values.length ? Math.min(...values) - 1 : 0, maximum: values.length ? Math.max(...values) + 1 : 1 };
}
function createWeather(root2) {
  const host = weatherFrame(root2, styles);
  const canvas = create("div", "sw-canvas");
  const clock2 = create("div", "sw-clock"), clockTime = create("time"), clockDate = create("span");
  clock2.append(clockTime, clockDate);
  clock2.hidden = true;
  const current = create("div", "sw-current");
  const currentIcon = create("ha-icon", "sw-current-icon");
  currentIcon.setAttribute("aria-hidden", "true");
  const heading = create("div");
  const name = create("div", "sw-name"), condition = create("div", "sw-condition");
  heading.append(name, condition);
  const temperature = create("button", "sw-current-temperature");
  temperature.type = "button";
  const temperatureValue = create("span"), temperatureUnit = create("span", "sw-current-unit");
  temperature.append(temperatureValue, temperatureUnit);
  current.append(currentIcon, heading, temperature);
  const metrics2 = create("div", "sw-current-metrics");
  const toolbar = create("div", "sw-toolbar");
  const tabs = create("div", "sw-tabs");
  attr(tabs, "role", "group");
  toolbar.appendChild(tabs);
  const forecast = create("div", "sw-forecast");
  const status = create("div", "sw-status");
  attr(status, "role", "status");
  const detail = create("div", "sw-detail");
  attr(detail, "aria-live", "polite");
  const detailTitle = create("span", "sw-detail-title");
  detail.appendChild(detailTitle);
  canvas.append(clock2, current, metrics2, toolbar, forecast, status, detail);
  host.appendChild(canvas);
  const r = {
    host,
    canvas,
    current,
    currentIcon,
    name,
    condition,
    temperature,
    temperatureValue,
    temperatureUnit,
    metrics: metrics2,
    toolbar,
    tabs,
    forecast,
    status,
    detail,
    detailTitle,
    entries: [],
    metricNodes: {},
    detailNodes: {},
    tabNodes: {},
    forecasts: {},
    selected: 0,
    formatters: /* @__PURE__ */ new Map()
  };
  r.moreInfo = (event, id) => {
    event.stopPropagation();
    if (id) runAction(r.hass, root2.host, id, { action: "more-info" }, event.currentTarget);
  };
  temperature.addEventListener("click", (event) => r.moreInfo(event, r.temperatureEntity));
  r.stopSubscription = () => {
    const s = r.subscription;
    if (!s) return;
    s.active = false;
    if (s.unsubscribe) Promise.resolve(s.unsubscribe()).catch(() => {
    });
    r.subscription = null;
  };
  r.dispose = () => {
    r.disposed = true;
    r.stopSubscription();
    clearTimeout(r.clockTimer);
    document.removeEventListener("visibilitychange", r.visibility);
    host.remove();
  };
  r.scheduleClock = () => {
    clearTimeout(r.clockTimer);
    if (r.disposed || document.hidden) return;
    const unit = r.layout === "strip" && r.options.show_clock !== false ? 6e4 : 36e5;
    r.clockTimer = setTimeout(() => {
      r.render(true);
      r.scheduleClock();
    }, unit - Date.now() % unit + 20);
  };
  r.visibility = () => {
    if (!document.hidden) r.render(true);
    r.scheduleClock();
  };
  document.addEventListener("visibilitychange", r.visibility);
  r.subscribe = () => {
    if (r.phase === "error" && r.weather !== r.failedWeather) r.subscriptionKey = null;
    const key = [r.connection, r.entity, r.period, Boolean(available2(r.weather)), r.types.includes(r.period)];
    if (r.subscriptionKey && key.every((value, i) => value === r.subscriptionKey[i])) return;
    r.stopSubscription();
    r.subscriptionKey = key;
    r.phase = !available2(r.weather) ? "unavailable" : !r.types.includes(r.period) ? "unsupported" : "loading";
    if (r.phase !== "loading" || !r.connection?.subscribeMessage) {
      if (r.phase === "loading") r.phase = "unavailable";
      return;
    }
    const s = r.subscription = { active: true };
    r.connection.subscribeMessage((event) => {
      if (!s.active || r.disposed) return;
      r.forecasts[r.period] = Array.isArray(event.forecast) ? event.forecast : [];
      r.recordInputs = null;
      r.phase = "ready";
      r.render(true);
    }, { type: "weather/subscribe_forecast", forecast_type: r.period, entity_id: r.entity }).then((unsubscribe) => {
      if (s.active) s.unsubscribe = unsubscribe;
      else Promise.resolve(unsubscribe()).catch(() => {
      });
    }).catch(() => {
      if (!s.active || r.disposed) return;
      r.forecasts[r.period] = [];
      r.failedWeather = r.weather;
      r.phase = "error";
      r.render(true);
    });
  };
  r.readCurrent = (key) => {
    const source = r.options.local?.[key];
    const cfg = typeof source === "string" ? { entity: source } : source || {};
    const state = source !== void 0 ? r.hass.states[cfg.entity] : r.weather;
    const raw = !available2(state) ? null : source !== void 0 ? cfg.attribute ? state.attributes?.[cfg.attribute] : state.state : key === "condition" ? state.state : state.attributes?.[key];
    const unitKey = key === "temperature" || key === "apparent_temperature" ? "temperature_unit" : key === "wind_speed" || key === "wind_gust_speed" ? "wind_speed_unit" : key === "precipitation" ? "precipitation_unit" : key === "pressure" ? "pressure_unit" : "";
    const defaults = { humidity: "%", uv_index: "", wind_bearing: "°" };
    const unit = cfg.unit ?? (source !== void 0 && !cfg.attribute ? state?.attributes?.unit_of_measurement : null) ?? state?.attributes?.[unitKey] ?? defaults[key] ?? r.weather?.attributes?.[unitKey] ?? "";
    const value = key === "condition" ? raw == null ? null : String(raw) : key === "wind_bearing" && numericValue(raw) === null && raw != null && String(raw).trim() ? String(raw) : numericValue(raw);
    return {
      value: value === null || typeof value === "string" ? value : value * (numericValue(cfg.scale) ?? 1),
      unit,
      entity: source !== void 0 ? cfg.entity : r.entity,
      precision: cfg.precision
    };
  };
  r.format = (value, digits = 0) => {
    if (value === null) return "—";
    digits = Math.floor(Math.max(0, Math.min(2, numericValue(digits) ?? 0)));
    const key = "number|" + digits;
    if (!r.formatters.has(key)) r.formatters.set(key, formatterFor(r.hass, { minimumFractionDigits: digits, maximumFractionDigits: digits }));
    return r.formatters.get(key).format(Object.is(value, -0) ? 0 : value);
  };
  r.date = (value, kind) => {
    const key = "date|" + kind;
    if (!r.formatters.has(key)) r.formatters.set(key, new Intl.DateTimeFormat(
      kind === "key" ? "en-CA" : r.language,
      { timeZone: r.timeZone, ...kind === "key" ? { year: "numeric", month: "2-digit", day: "2-digit" } : kind === "hour" ? { hour: "numeric", minute: "2-digit", ...["12", "24"].includes(r.hass.locale?.time_format) ? { hourCycle: r.hass.locale.time_format === "12" ? "h12" : "h23" } : {} } : kind === "shortdate" ? { weekday: "short", day: "numeric", month: "short" } : kind === "full" ? { weekday: "long", day: "numeric", month: "short" } : { weekday: "short" } }
    ));
    return r.formatters.get(key).format(value);
  };
  r.conditionName = (value) => {
    if (!value) return r.labels.unavailable;
    return r.hass.localize?.("component.weather.entity_component._.state." + value) || r.labels.conditions[value] || value;
  };
  const icons = {
    "clear-night": "weather-night",
    cloudy: "weather-cloudy",
    exceptional: "alert-circle-outline",
    fog: "weather-fog",
    hail: "weather-hail",
    lightning: "weather-lightning",
    "lightning-rainy": "weather-lightning-rainy",
    partlycloudy: "weather-partly-cloudy",
    pouring: "weather-pouring",
    rainy: "weather-rainy",
    snowy: "weather-snowy",
    "snowy-rainy": "weather-snowy-rainy",
    sunny: "weather-sunny",
    windy: "weather-windy",
    "windy-variant": "weather-windy-variant"
  };
  r.icon = (el, value) => {
    attr(el, "icon", "mdi:" + (icons[value] || "weather-cloudy"));
    el.style.color = ["sunny", "partlycloudy", "clear-night"].includes(value) ? "var(--sw-sun)" : ["rainy", "pouring", "snowy", "snowy-rainy", "hail", "lightning", "lightning-rainy"].includes(value) ? "var(--sw-rain)" : "var(--sw-cloud)";
  };
  const measurementIcons = {
    apparent_temperature: "thermometer",
    humidity: "water-percent",
    pressure: "gauge",
    wind_speed: "weather-windy",
    wind_gust_speed: "weather-windy",
    wind_bearing: "compass-outline",
    precipitation: "weather-rainy",
    uv_index: "sun-wireless-outline"
  };
  r.render = (force = false) => {
    if (r.disposed) return;
    const locals = Object.values(r.options.local || {}).map((source) => r.hass.states[typeof source === "string" ? source : source?.entity]);
    const now = /* @__PURE__ */ new Date();
    const inputs = [
      r.optionsKey,
      r.weather,
      r.language,
      r.numberFormat,
      r.timeZone,
      r.hass.locale?.time_format,
      r.forecasts[r.period],
      r.period,
      r.phase,
      r.selected,
      Math.floor(now.getTime() / 36e5),
      ...locals
    ];
    if (!force && r.inputs && inputs.length === r.inputs.length && inputs.every((value, i) => value === r.inputs[i])) return;
    r.inputs = inputs;
    clock2.hidden = r.layout !== "strip" || r.options.show_clock === false;
    if (!clock2.hidden) {
      text4(clockTime, r.date(now, "hour"));
      clockTime.dateTime = now.toISOString();
      text4(clockDate, r.date(now, "shortdate"));
    }
    const showCurrent = r.layout !== "strip" && (r.options.show_current ?? (r.layout === "summary" || Object.keys(r.options.local || {}).length > 0));
    r.current.hidden = !showCurrent;
    attr(canvas, "data-layout", r.layout);
    attr(canvas, "aria-label", r.options.name || r.configName || r.labels.weather);
    if (showCurrent) {
      const temp = r.readCurrent("temperature"), currentCondition = r.readCurrent("condition");
      text4(r.name, r.options.name || r.configName || r.weather?.attributes?.friendly_name || r.labels.weather);
      text4(r.condition, r.conditionName(currentCondition.value));
      r.icon(r.currentIcon, currentCondition.value);
      text4(r.temperatureValue, r.format(temp.value, temp.precision ?? r.options.current_precision ?? 1));
      text4(r.temperatureUnit, temp.value === null ? "" : temp.unit);
      r.temperatureEntity = temp.entity;
      attr(r.temperature, "aria-label", r.labels.temperature + " · " + r.temperatureValue.textContent + " " + r.temperatureUnit.textContent);
    }
    const metricKeys = Array.isArray(r.options.current_metrics) ? r.options.current_metrics : Object.keys(r.options.local || {}).filter((key) => measurementIcons[key]);
    if (!metricKeys.length && !Array.isArray(r.options.current_metrics)) metricKeys.push("humidity", "wind_speed");
    const selectedMetrics = new Set(metricKeys.filter((key) => measurementIcons[key]));
    const metricOrder = [...selectedMetrics].join("|");
    Object.entries(r.metricNodes).forEach(([key, node7]) => {
      node7.el.hidden = !showCurrent || !selectedMetrics.has(key);
    });
    for (const key of selectedMetrics) {
      let node7 = r.metricNodes[key];
      if (!node7) {
        const el = create("button", "sw-metric");
        el.type = "button";
        const icon = create("ha-icon");
        attr(icon, "icon", "mdi:" + measurementIcons[key]);
        attr(icon, "aria-hidden", "true");
        const value = create("span");
        el.append(icon, value);
        r.metrics.appendChild(el);
        node7 = r.metricNodes[key] = { el, value };
        el.addEventListener("click", (event) => r.moreInfo(event, node7.entity));
      }
      const measurement = r.readCurrent(key);
      node7.el.hidden = !showCurrent || r.options.local?.[key] === void 0 && measurement.value === null;
      node7.entity = measurement.entity;
      text4(node7.value, typeof measurement.value === "string" ? measurement.value : r.format(measurement.value, measurement.precision ?? (key === "precipitation" ? 1 : 0)) + (measurement.value === null || !measurement.unit ? "" : " " + measurement.unit));
      attr(node7.el, "aria-label", r.labels[key] + " · " + node7.value.textContent);
      attr(node7.el, "title", r.labels[key]);
      if (r.metricOrder !== metricOrder) r.metrics.appendChild(node7.el);
    }
    r.metricOrder = metricOrder;
    r.metrics.hidden = !showCurrent || !Object.values(r.metricNodes).some((node7) => !node7.el.hidden);
    for (const [type, node7] of Object.entries(r.tabNodes)) node7.hidden = r.layout !== "summary" || !r.types.includes(type);
    for (const type of r.types) {
      if (!r.tabNodes[type]) {
        const button3 = create("button", "sw-tab");
        button3.type = "button";
        r.tabs.appendChild(button3);
        r.tabNodes[type] = button3;
        button3.addEventListener("click", (event) => {
          event.stopPropagation();
          if (r.period === type) return;
          r.period = type;
          r.selected = 0;
          r.selectedDate = null;
          r.subscribe();
          r.render(true);
        });
      }
      const button2 = r.tabNodes[type];
      text4(button2, r.labels[type]);
      attr(button2, "aria-pressed", r.period === type);
      button2.hidden = r.layout !== "summary";
    }
    r.tabs.hidden = r.layout !== "summary" || r.types.length < 2;
    r.toolbar.hidden = r.tabs.hidden;
    attr(r.tabs, "aria-label", r.labels.forecast);
    const temperatureUnit2 = r.weather?.attributes?.temperature_unit || r.hass.config?.unit_system?.temperature || "";
    const today = r.date(now, "key");
    const recordInputs = [r.forecasts[r.period], r.period, r.timeZone, r.count, Math.floor(now.getTime() / 36e5), ["loading", "ready"].includes(r.phase)];
    if (!r.recordInputs || recordInputs.some((value, index) => value !== r.recordInputs[index])) {
      const forecast2 = recordInputs[5] ? r.forecasts[r.period] || [] : [];
      r.recordCache = visibleForecast(forecast2, r.period, r.count, now, (date) => r.date(date, "key"), today);
      r.recordInputs = recordInputs;
    }
    const { records, minimum, maximum } = r.recordCache;
    if (r.selectedDate) {
      const index = records.findIndex((item) => item.datetime === r.selectedDate);
      r.selected = index < 0 ? 0 : index;
    }
    r.selected = Math.min(r.selected, Math.max(0, records.length - 1));
    r.selectedDate = records[r.selected]?.datetime || null;
    r.records = records;
    const span = maximum - minimum;
    records.forEach((item, index) => {
      let node7 = r.entries[index];
      if (!node7) {
        const el = create("button", "sw-entry");
        el.type = "button";
        const label3 = create("span", "sw-entry-label"), icon = create("ha-icon", "sw-entry-icon");
        attr(icon, "aria-hidden", "true");
        const high2 = create("span", "sw-high"), low2 = create("span", "sw-low");
        const range = create("span", "sw-range"), fill = create("span", "sw-range-fill"), point = create("span", "sw-range-point");
        attr(range, "aria-hidden", "true");
        range.append(fill, point);
        el.append(label3, icon, high2, low2, range);
        r.forecast.appendChild(el);
        node7 = r.entries[index] = { el, label: label3, icon, high: high2, low: low2, range, fill, point };
        el.addEventListener("click", (event) => {
          event.stopPropagation();
          r.selected = index;
          r.selectedDate = r.records[index]?.datetime;
          r.render(true);
          if (r.layout === "strip") r.moreInfo(event, r.entity);
        });
      }
      const high = numericValue(item.temperature), low = numericValue(item.templow);
      const day = r.date(item.date, "key") === today ? r.labels.today : r.date(item.date, "day");
      const label2 = r.period === "hourly" ? r.date(item.date, "hour") : day + (r.period === "twice_daily" ? "\n" + (item.is_daytime === false ? r.labels.night : r.labels.day) : "");
      text4(node7.label, label2);
      r.icon(node7.icon, item.condition);
      text4(node7.high, r.format(high, r.precision) + (high === null ? "" : "°"));
      text4(node7.low, r.period === "hourly" ? "" : r.format(low, r.precision) + (low === null ? "" : "°"));
      node7.low.hidden = r.period === "hourly" && r.layout !== "ranges";
      node7.el.hidden = false;
      const hasRange = high !== null && low !== null && high !== low;
      node7.fill.hidden = !hasRange;
      node7.point.hidden = hasRange || high === null;
      node7.fill.style.left = (Math.min(high ?? 0, low ?? 0) - minimum) / span * 100 + "%";
      node7.fill.style.width = Math.abs((high ?? 0) - (low ?? 0)) / span * 100 + "%";
      node7.point.style.left = ((high ?? 0) - minimum) / span * 100 + "%";
      attr(node7.el, "aria-pressed", index === r.selected);
      attr(node7.el, "aria-label", r.date(item.date, "full") + (r.period === "hourly" ? " " + r.date(item.date, "hour") : r.period === "twice_daily" ? " " + (item.is_daytime === false ? r.labels.night : r.labels.day) : "") + " · " + r.conditionName(item.condition) + " · " + r.labels.maximum + " " + node7.high.textContent + (r.period === "hourly" ? "" : " · " + r.labels.minimum + " " + node7.low.textContent) + " " + temperatureUnit2);
    });
    r.entries.slice(records.length).forEach((node7) => {
      node7.el.hidden = true;
    });
    r.forecast.hidden = !records.length;
    r.status.hidden = Boolean(records.length);
    text4(r.status, r.labels[r.phase] || r.labels.empty);
    r.detail.hidden = r.layout === "strip" || r.options.show_details === false || !records.length;
    if (records.length) {
      const item = records[r.selected];
      text4(r.detailTitle, (r.period === "hourly" ? r.date(item.date, "hour") : r.date(item.date, "full")) + (r.period === "twice_daily" ? " · " + (item.is_daytime === false ? r.labels.night : r.labels.day) : "") + " · " + r.conditionName(item.condition));
      const detailFields = {
        precipitation_probability: { icon: "water-outline", unit: "%", name: r.labels.rain_probability },
        precipitation: { icon: "weather-rainy", unit: r.weather?.attributes?.precipitation_unit || "", name: r.labels.precipitation, precision: 1 },
        wind_speed: { icon: "weather-windy", unit: r.weather?.attributes?.wind_speed_unit || "", name: r.labels.wind_speed }
      };
      for (const [key, field4] of Object.entries(detailFields)) {
        let node7 = r.detailNodes[key];
        if (!node7) {
          const el = create("span", "sw-detail-metric"), icon = create("ha-icon"), value2 = create("span");
          attr(icon, "icon", "mdi:" + field4.icon);
          attr(icon, "aria-hidden", "true");
          el.append(icon, value2);
          detail.appendChild(el);
          node7 = r.detailNodes[key] = { el, value: value2 };
        }
        const value = numericValue(item[key]);
        node7.el.hidden = value === null;
        text4(node7.value, r.format(value, field4.precision) + (value === null || !field4.unit ? "" : " " + field4.unit));
        attr(node7.el, "aria-label", field4.name + " · " + node7.value.textContent);
        attr(node7.el, "title", field4.name);
      }
    }
  };
  return r;
}
function disposeWeather(root2) {
  views6.get(root2)?.dispose();
  views6.delete(root2);
}
function renderWeather(root2, config, hass) {
  let runtime = views6.get(root2);
  const newView = !runtime;
  if (!runtime) {
    runtime = createWeather(root2);
    views6.set(root2, runtime);
  }
  const lastLayout = runtime.layout;
  const lastClock = runtime.options?.show_clock;
  runtime.hass = hass;
  runtime.options = config;
  runtime.configName = config.name;
  runtime.layout = ["strip", "ribbon", "ranges", "summary"].includes(config.presentation) ? config.presentation : "strip";
  runtime.count = Math.floor(Math.max(1, Math.min(12, numericValue(runtime.options.count) ?? (runtime.layout === "strip" ? 3 : 6))));
  runtime.precision = Math.floor(Math.max(0, Math.min(1, numericValue(runtime.options.precision) ?? 0)));
  const language = localeFor(hass);
  const numberFormat = hass.locale?.number_format;
  const timeZone = hass.config?.time_zone || "UTC";
  const formatKey = [language, numberFormat, timeZone, hass.locale?.time_format].join("|");
  if (runtime.formatKey !== formatKey) {
    runtime.formatters.clear();
    runtime.formatKey = formatKey;
  }
  runtime.language = language;
  runtime.numberFormat = numberFormat;
  runtime.timeZone = timeZone;
  const french = language.toLowerCase().startsWith("fr");
  if (!runtime.labels || runtime.french !== french) {
    runtime.french = french;
    runtime.labels = french ? {
      weather: "Météo",
      forecast: "Prévisions",
      daily: "Jours",
      hourly: "Heures",
      twice_daily: "Jour / Nuit",
      today: "Auj.",
      day: "Jour",
      night: "Nuit",
      temperature: "Température",
      apparent_temperature: "Ressenti",
      humidity: "Humidité",
      pressure: "Pression",
      wind_speed: "Vent",
      wind_gust_speed: "Rafales",
      wind_bearing: "Direction du vent",
      precipitation: "Pluie",
      uv_index: "UV",
      rain_probability: "Risque de pluie",
      minimum: "Minimum",
      maximum: "Maximum",
      loading: "Chargement des prévisions…",
      ready: "Aucune prévision disponible",
      empty: "Aucune prévision disponible",
      unavailable: "Météo indisponible",
      unsupported: "Ce type de prévision n’est pas pris en charge",
      error: "Prévisions indisponibles",
      conditions: {
        "clear-night": "Ciel dégagé",
        cloudy: "Nuageux",
        exceptional: "Exceptionnel",
        fog: "Brouillard",
        hail: "Grêle",
        lightning: "Orage",
        "lightning-rainy": "Pluie et orage",
        partlycloudy: "Éclaircies",
        pouring: "Forte pluie",
        rainy: "Pluie",
        snowy: "Neige",
        "snowy-rainy": "Pluie et neige",
        sunny: "Ensoleillé",
        windy: "Venteux",
        "windy-variant": "Nuageux et venteux"
      }
    } : {
      weather: "Weather",
      forecast: "Forecast",
      daily: "Days",
      hourly: "Hours",
      twice_daily: "Day / Night",
      today: "Today",
      day: "Day",
      night: "Night",
      temperature: "Temperature",
      apparent_temperature: "Feels like",
      humidity: "Humidity",
      pressure: "Pressure",
      wind_speed: "Wind",
      wind_gust_speed: "Gusts",
      wind_bearing: "Wind direction",
      precipitation: "Rain",
      uv_index: "UV",
      rain_probability: "Chance of rain",
      minimum: "Minimum",
      maximum: "Maximum",
      loading: "Loading forecast…",
      ready: "No forecast available",
      empty: "No forecast available",
      unavailable: "Weather unavailable",
      unsupported: "This forecast type is not supported",
      error: "Forecast unavailable",
      conditions: {
        "clear-night": "Clear night",
        cloudy: "Cloudy",
        exceptional: "Exceptional",
        fog: "Fog",
        hail: "Hail",
        lightning: "Thunderstorm",
        "lightning-rainy": "Rain and thunderstorm",
        partlycloudy: "Partly cloudy",
        pouring: "Heavy rain",
        rainy: "Rain",
        snowy: "Snow",
        "snowy-rainy": "Snow and rain",
        sunny: "Sunny",
        windy: "Windy",
        "windy-variant": "Cloudy and windy"
      }
    };
  }
  const entity2 = runtime.options.entity || config.entity;
  const connection = hass.connection;
  if (runtime.entity !== entity2 || runtime.connection !== connection) {
    runtime.stopSubscription();
    runtime.subscriptionKey = null;
    runtime.forecasts = {};
    runtime.selected = 0;
    runtime.selectedDate = null;
    runtime.entity = entity2;
    runtime.connection = connection;
    runtime.period = null;
  }
  runtime.weather = hass.states[entity2];
  const features2 = Number(runtime.weather?.attributes?.supported_features) || 0;
  runtime.types = [["daily", 1], ["twice_daily", 4], ["hourly", 2]].filter(([, flag2]) => features2 & flag2).map(([type]) => type);
  if (!runtime.period || runtime.configuredType !== runtime.options.forecast_type || !runtime.options.forecast_type && !runtime.types.includes(runtime.period)) {
    runtime.period = runtime.options.forecast_type || runtime.types[0] || "daily";
    runtime.selected = 0;
    runtime.selectedDate = null;
  }
  runtime.configuredType = runtime.options.forecast_type;
  runtime.optionsKey = config;
  runtime.subscribe();
  runtime.render();
  updateWeatherAlert(runtime, hass, config);
  if (newView || lastLayout !== runtime.layout || lastClock !== config.show_clock) runtime.scheduleClock();
}

// src/wind-rose-styles.js
var styles2 = `
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --swr-surface: var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)));
  --swr-accent: var(--signature-wind-rose-color,#4db6ac);
  --swr-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --swr-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--swr-surface)));
  font-family: var(--signature-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: var(--signature-card-border-radius, 22px);
  border: 1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color) 5%, transparent));
  box-shadow: var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / .035)));
  background: var(--swr-surface);
  overflow: hidden;
}

.swr-card {
  --swr-band-tint: color-mix(in srgb,var(--swr-surface) 25%,white);
  --swr-band-0: color-mix(in srgb,var(--swr-accent) 42%,var(--swr-band-tint));
  --swr-band-1: color-mix(in srgb,var(--swr-accent) 72%,var(--swr-band-tint));
  --swr-band-2: color-mix(in srgb,var(--swr-accent) 94%,black);
  --swr-band-3: color-mix(in srgb,var(--swr-accent) 67%,black);
  color: var(--primary-text-color);
  font-size: var(--signature-name-font-size,14px);
  font-weight: var(--signature-font-weight-normal,400);
  line-height: 1.3;
}
.swr-card * {
  box-sizing: border-box;
}
.swr-card [hidden] {
  display: none !important;
}
.swr-toolbar {
  padding: 16px 16px 0;
}
.swr-tabs {
  display: flex;
  gap: 3px;
  border-radius: var(--signature-control-border-radius, 14px);
  background: var(--swr-track);
  padding: 3px;
}
.swr-tab {
  appearance: none;
  flex: 1;
  border: 0;
  margin: 0;
  background: transparent;
  font: inherit;
  padding: 0 10px;
  min-height: var(--signature-control-height, 40px);
  font-size: var(--signature-secondary-font-size, 13px);
  border-radius: max(0px, calc(var(--signature-control-border-radius, 14px) - 3px));
  color: var(--secondary-text-color);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.swr-tab[aria-pressed="true"] {
  color: var(--primary-text-color);
  background: var(--swr-surface);
  box-shadow: var(--signature-control-box-shadow, 0 1px 4px rgb(0 0 0 / .06));
}
.swr-tab:focus-visible {
  outline: 2px solid var(--swr-accent);
  outline-offset: -2px;
}
.swr-chart {
  position: relative;
  padding: 4px 16px 0;
}
.swr-svg {
  display: block;
  width: 100%;
  max-width: var(--signature-wind-rose-max-size,360px);
  height: auto;
  margin: auto;
}
.swr-grid {
  fill: none;
  stroke: var(--swr-divider);
  stroke-width: .7;
  pointer-events: none;
}
.swr-cardinal {
  fill: var(--secondary-text-color);
  font-size: var(--signature-caption-font-size,12px);
  text-anchor: middle;
  dominant-baseline: middle;
}
.swr-sector {
  fill: var(--swr-accent);
  fill-opacity: .72;
  stroke: var(--swr-accent);
  stroke-width: .6;
  cursor: pointer;
  outline: none;
}
.swr-sector[aria-pressed="true"], .swr-sector:focus-visible {
  fill-opacity: 1;
  stroke: var(--primary-text-color);
  stroke-width: 1.2;
}
.swr-svg[data-speed-bands="true"] .swr-sector {
  fill: transparent;
  pointer-events: all;
}
.swr-band {
  stroke: none;
  pointer-events: none;
}
.swr-band-0 { fill: var(--swr-band-0); background: var(--swr-band-0); }
.swr-band-1 { fill: var(--swr-band-1); background: var(--swr-band-1); }
.swr-band-2 { fill: var(--swr-band-2); background: var(--swr-band-2); }
.swr-band-3 { fill: var(--swr-band-3); background: var(--swr-band-3); }
.swr-legend {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 6px 12px;
  padding: 0 16px 16px;
  color: var(--secondary-text-color);
  font-size: var(--signature-caption-font-size,12px);
  font-variant-numeric: tabular-nums;
}
.swr-legend-item {
  display: flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
}
.swr-swatch {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  flex-shrink: 0;
}
.swr-tooltip {
  position: absolute;
  inset-inline-start: 24px;
  top: 8px;
  width: fit-content;
  max-width: calc(100% - 48px);
  padding: 8px 12px;
  border-radius: var(--signature-tooltip-border-radius,var(--signature-icon-border-radius,12px));
  background: var(--swr-surface);
  border: 1px solid var(--swr-divider);
  box-shadow: var(--signature-tooltip-box-shadow,var(--signature-control-box-shadow,0 1px 4px rgb(0 0 0 / .06)));
  font-size: var(--signature-secondary-font-size,13px);
  text-align: start;
  white-space: pre-line;
  line-height: 1.6;
  pointer-events: none;
  font-variant-numeric: tabular-nums;
}
.swr-status {
  min-height: 240px;
  display: grid;
  place-items: center;
  padding: 24px 16px;
  font-size: var(--signature-secondary-font-size, 13px);
  color: var(--secondary-text-color);
  text-align: center;
}
.swr-footer {
  position: relative;
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 16px 16px;
}
.swr-footer::before {
  content: '';
  position: absolute;
  inset-inline: var(--signature-divider-inset, 16px);
  height: 1px;
  background: var(--swr-divider);
  pointer-events: none;
  top: 0;
}
.swr-label {
  color: var(--secondary-text-color);
  font-size: var(--signature-caption-font-size,12px);
}
.swr-value {
  margin-top: 4px;
  font-size: var(--signature-name-font-size,14px);
  font-weight: var(--signature-font-weight-medium,500);
  font-variant-numeric: tabular-nums;
}
.swr-frequency {
  text-align: right;
}
.swr-footer[data-has-calm="true"] .swr-frequency {
  text-align: center;
}
.swr-calm {
  text-align: right;
}
.swr-calm .swr-value {
  white-space: nowrap;
}
@media (pointer: coarse) {
  .swr-tab {
    min-height: var(--signature-control-touch-height,44px);
  }
}
.signature-weather-badge { position:absolute; inset-block-start:5px; inset-inline-end:5px; z-index:1; pointer-events:none; }

`;

// src/wind-rose.js
var views7 = /* @__PURE__ */ new WeakMap();
function windDegrees(value, offset) {
  let bearing = numericValue(value);
  if (bearing === null && typeof value === "string") {
    const index = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"].indexOf(value.trim().toUpperCase().replaceAll("O", "W"));
    if (index >= 0) bearing = index * 22.5;
  }
  return bearing === null ? null : ((bearing + offset) % 360 + 360) % 360;
}
function windPoints(records, parse) {
  if (!Array.isArray(records)) return [];
  const points = [];
  let ordered = true;
  for (const state of records) {
    const seconds = numericValue(state.lu ?? state.lc);
    const time2 = seconds === null ? Date.parse(state.last_updated || state.last_changed) : seconds * 1e3;
    if (!Number.isFinite(time2)) continue;
    if (points.length && points[points.length - 1].time > time2) ordered = false;
    points.push({ time: time2, value: parse(state.s ?? state.state) });
  }
  return ordered ? points : points.sort((a, b) => a.time - b.time);
}
function aggregateWind(history, start, end, { directionEntity, speedEntity, offset = 0, speedFactor = null, calmThreshold = 0 }) {
  const directions = windPoints(history?.[directionEntity], (value) => windDegrees(value, offset));
  const speeds = speedEntity ? windPoints(history?.[speedEntity], numericValue) : [];
  const bins = Array(16).fill(0);
  const speedBins = Array.from({ length: 16 }, () => Array(4).fill(0));
  const speedTotals = Array(16).fill(0), speedMaxima = Array(16).fill(null);
  let i = 0, j = 0, time2 = start, direction = null, speed = null, calm = 0, wind = 0;
  while (time2 < end) {
    while (i < directions.length && directions[i].time <= time2) direction = directions[i++].value;
    while (j < speeds.length && speeds[j].time <= time2) speed = speeds[j++].value;
    const next = Math.min(end, directions[i]?.time ?? end, speeds[j]?.time ?? end);
    const duration2 = next - time2;
    if (!speedEntity || speed !== null && speed >= 0) {
      if (speedEntity && speed <= calmThreshold) calm += duration2;
      else if (direction !== null) {
        const index = Math.round(direction / 22.5) % 16;
        bins[index] += duration2;
        wind += duration2;
        if (speedEntity && duration2 > 0) {
          speedTotals[index] += speed * duration2;
          speedMaxima[index] = Math.max(speedMaxima[index] ?? speed, speed);
          if (speedFactor !== null) {
            const kmh = speed * speedFactor;
            speedBins[index][kmh < 5 ? 0 : kmh < 10 ? 1 : kmh < 20 ? 2 : 3] += duration2;
          }
        }
      }
    }
    time2 = next;
  }
  const dominant = wind ? bins.indexOf(Math.max(...bins)) : null;
  return { bins, speedBins, speedTotals, speedMaxima, wind, calm, covered: wind + calm, dominant, start, end };
}
function createWindRose(root2) {
  const host = weatherFrame(root2, styles2);
  const canvas = create("div", "swr-card"), toolbar = create("div", "swr-toolbar"), tabs = create("div", "swr-tabs");
  attr(tabs, "role", "group");
  toolbar.append(tabs);
  const chart = create("div", "swr-chart"), svg = create("svg", "swr-svg", true);
  attr(svg, "viewBox", "0 0 320 320");
  attr(svg, "role", "group");
  for (const radius of [39, 79, 118]) {
    const circle = create("circle", "swr-grid", true);
    attr(circle, "cx", 160);
    attr(circle, "cy", 160);
    attr(circle, "r", radius);
    svg.append(circle);
  }
  const axes = create("path", "swr-grid", true);
  attr(axes, "d", "M 160 42 V 278 M 42 160 H 278");
  svg.append(axes);
  const bands = Array.from({ length: 16 }, () => Array.from({ length: 4 }, (_, index) => {
    const el = create("path", "swr-band swr-band-" + index, true);
    attr(el, "aria-hidden", true);
    svg.append(el);
    return el;
  }));
  const sectors = Array.from({ length: 16 }, () => {
    const el = create("path", "swr-sector", true);
    attr(el, "role", "button");
    svg.append(el);
    return el;
  });
  const cardinals = [[160, 22], [298, 160], [160, 298], [22, 160]].map(([x, y]) => {
    const el = create("text", "swr-cardinal", true);
    attr(el, "x", x);
    attr(el, "y", y);
    svg.append(el);
    return el;
  });
  const tooltip = create("div", "swr-tooltip");
  attr(tooltip, "role", "status");
  tooltip.hidden = true;
  chart.append(svg, tooltip);
  const legend = create("div", "swr-legend");
  attr(legend, "role", "img");
  const legendLabels = ["< 5", "5–10", "10–20", "≥ 20"].map((label2, index) => {
    const item = create("div", "swr-legend-item"), swatch = create("span", "swr-swatch swr-band-" + index), value = create("span");
    attr(swatch, "aria-hidden", true);
    text4(value, label2);
    item.append(swatch, value);
    legend.append(item);
    return value;
  });
  const legendUnit = create("div", "swr-legend-unit");
  text4(legendUnit, "km/h");
  legend.append(legendUnit);
  const status = create("div", "swr-status");
  attr(status, "role", "status");
  const footer = create("div", "swr-footer"), dominant = create("div"), frequency = create("div", "swr-frequency"), calm = create("div", "swr-calm");
  const dominantLabel = create("div", "swr-label"), dominantValue = create("div", "swr-value");
  dominant.append(dominantLabel, dominantValue);
  const frequencyLabel = create("div", "swr-label"), frequencyValue = create("div", "swr-value");
  frequency.append(frequencyLabel, frequencyValue);
  const calmLabel = create("div", "swr-label"), calmValue = create("div", "swr-value");
  calm.append(calmLabel, calmValue);
  footer.append(dominant, frequency, calm);
  canvas.append(toolbar, chart, legend, status, footer);
  host.append(canvas);
  const r = {
    host,
    canvas,
    toolbar,
    tabs,
    chart,
    svg,
    sectors,
    bands,
    cardinals,
    tooltip,
    legend,
    legendLabels,
    status,
    footer,
    dominantLabel,
    dominantValue,
    frequencyLabel,
    frequencyValue,
    calm,
    calmLabel,
    calmValue,
    cache: /* @__PURE__ */ new Map(),
    tabNodes: [],
    selected: null,
    hovered: null,
    generation: 0
  };
  r.clearTimer = () => {
    clearTimeout(r.timer);
    r.timer = null;
  };
  r.active = () => !r.disposed && host.isConnected && !document.hidden && host.getClientRects().length > 0;
  let visible = r.active();
  r.resize = new ResizeObserver(() => {
    const next = r.active();
    if (visible === next) return;
    visible = next;
    if (next) r.load();
    else r.clearTimer();
  });
  r.resize.observe(host);
  r.schedule = () => {
    r.clearTimer();
    if (r.active() && r.directionEntity && typeof r.hass.callWS === "function") {
      const entry = r.cache.get(r.period);
      const due = r.retryAt || (entry?.loadedAt || Date.now()) + r.refresh * 1e3;
      const delay = r.inFlight ? r.refresh * 1e3 : Math.max(1e3, due - Date.now());
      r.timer = setTimeout(() => {
        if (r.active()) r.load();
      }, delay);
    }
  };
  r.dispose = () => {
    r.disposed = true;
    r.generation++;
    r.clearTimer();
    r.cache.clear();
    r.resize.disconnect();
    document.removeEventListener("visibilitychange", r.visibility);
    host.remove();
  };
  r.visibility = () => {
    if (document.hidden) r.clearTimer();
    else if (r.active()) r.load();
  };
  document.addEventListener("visibilitychange", r.visibility);
  canvas.addEventListener("click", (event) => {
    event.stopPropagation();
  });
  chart.addEventListener("click", (event) => {
    if (!sectors.includes(event.target)) {
      r.selected = null;
      r.hovered = null;
      r.render();
    }
  });
  sectors.forEach((el, index) => {
    const select2 = () => {
      r.hovered = null;
      r.selected = r.selected === index ? null : index;
      r.render();
    };
    el.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "touch") return;
      r.hovered = index;
      r.render();
    });
    el.addEventListener("pointerleave", () => {
      r.hovered = null;
      r.render();
    });
    el.addEventListener("click", (event) => {
      event.stopPropagation();
      select2();
    });
    el.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        event.stopPropagation();
        select2();
      } else if (event.key === "Escape") {
        r.selected = null;
        r.hovered = null;
        r.render();
      }
    });
  });
  r.load = async () => {
    r.clearTimer();
    if (!r.active()) return;
    if (!r.directionEntity || typeof r.hass.callWS !== "function") {
      r.phase = "configuration";
      r.render();
      return;
    }
    const period = r.period, cached = r.cache.get(period);
    if (cached && Date.now() - cached.loadedAt < r.refresh * 1e3) {
      r.phase = "ready";
      r.render();
      r.schedule();
      return;
    }
    if (r.retryAt > Date.now()) {
      r.render();
      r.schedule();
      return;
    }
    if (r.inFlight) {
      r.schedule();
      return;
    }
    const generation = ++r.generation;
    const end = Date.now(), start = end - period * 36e5;
    r.inFlight = true;
    r.phase = cached ? "ready" : "loading";
    r.render();
    try {
      const history = await r.hass.callWS({
        type: "history/history_during_period",
        start_time: new Date(start).toISOString(),
        end_time: new Date(end).toISOString(),
        entity_ids: [...new Set([r.directionEntity, r.speedEntity].filter(Boolean))],
        include_start_time_state: true,
        minimal_response: true,
        no_attributes: true,
        significant_changes_only: false
      });
      if (r.disposed || generation !== r.generation) return;
      r.cache.set(period, { data: aggregateWind(history, start, end, r), loadedAt: Date.now() });
      r.retryAt = 0;
      r.phase = "ready";
    } catch (_) {
      if (r.disposed || generation !== r.generation) return;
      r.phase = "error";
      r.retryAt = Date.now() + r.refresh * 1e3;
    } finally {
      if (!r.disposed && generation === r.generation) {
        r.inFlight = false;
        r.render();
        r.schedule();
      }
    }
  };
  r.format = (value) => r.number.format(value);
  r.duration = (milliseconds, compact = false) => {
    const minutes = Math.round(milliseconds / 6e4);
    return minutes < 60 ? r.format(minutes) + " min" : r.format(Math.floor(minutes / 60)) + " h" + (minutes % 60 ? " " + (compact ? r.format(minutes % 60).padStart(2, r.format(0)) : r.format(minutes % 60) + " min") : "");
  };
  r.sectorPath = (index, radius, inner = 6) => {
    const point = (radius2, degrees) => {
      const angle = (degrees - 90) * Math.PI / 180;
      return [160 + radius2 * Math.cos(angle), 160 + radius2 * Math.sin(angle)].map((v) => v.toFixed(2)).join(" ");
    };
    const a = index * 22.5 - 9.5, b = index * 22.5 + 9.5;
    return "M " + point(inner, a) + " L " + point(radius, a) + " A " + radius.toFixed(2) + " " + radius.toFixed(2) + " 0 0 1 " + point(radius, b) + " L " + point(inner, b) + " A " + inner.toFixed(2) + " " + inner.toFixed(2) + " 0 0 0 " + point(inner, a) + " Z";
  };
  r.render = () => {
    if (r.disposed) return;
    const renderKey = [r.phase, r.period, r.cache.get(r.period)?.loadedAt, r.selected, r.hovered, r.formatKey, r.inFlight, r.showPeriodButtons].join("|");
    if (r.renderKey === renderKey) return;
    r.renderKey = renderKey;
    toolbar.hidden = !r.showPeriodButtons;
    text4(dominantLabel, r.labels.dominant);
    text4(frequencyLabel, r.labels.frequency);
    text4(calmLabel, r.labels.calmShort);
    calm.hidden = !r.speedEntity;
    attr(footer, "data-has-calm", Boolean(r.speedEntity));
    attr(tabs, "aria-label", r.labels.period);
    attr(svg, "aria-label", r.labels.rose);
    [1, 24, 168].forEach((hours, index) => {
      let node7 = r.tabNodes[index];
      if (!node7) {
        node7 = create("button", "swr-tab");
        node7.type = "button";
        tabs.append(node7);
        r.tabNodes[index] = node7;
        node7.addEventListener("click", (event) => {
          event.stopPropagation();
          if (r.period === hours) return;
          r.period = hours;
          r.selected = null;
          r.hovered = null;
          r.generation++;
          r.inFlight = false;
          r.retryAt = 0;
          r.load();
        });
      }
      text4(node7, r.labels.tabs[index]);
      attr(node7, "aria-pressed", r.period === hours);
    });
    cardinals.forEach((el, index) => text4(el, r.labels.cardinals[index]));
    const entry = r.cache.get(r.period), data = entry?.data;
    const ready = r.phase === "ready" && data?.wind > 0;
    chart.hidden = !ready;
    status.hidden = ready;
    tooltip.hidden = true;
    const showBands = ready && r.speedEntity && r.speedFactor !== null;
    legend.hidden = !showBands;
    attr(svg, "data-speed-bands", Boolean(showBands));
    attr(legend, "aria-label", r.labels.speedBands);
    attr(canvas, "aria-busy", Boolean(r.inFlight));
    text4(status, r.phase === "ready" ? data?.calm > 0 ? r.labels.calm : r.labels.empty : r.labels[r.phase] || r.labels.loading);
    text4(dominantValue, ready ? r.labels.directions[data.dominant] : r.phase === "ready" && data?.calm > 0 ? r.labels.calmShort : "—");
    text4(frequencyValue, ready ? r.format(data.bins[data.dominant] / data.wind * 100) + " %" : "—");
    text4(calmValue, r.speedEntity && r.phase === "ready" && data?.covered > 0 ? r.duration(data.calm, true) : "—");
    attr(footer, "title", data && r.phase === "ready" ? r.labels.coverage + " " + r.duration(data.covered) + " / " + r.duration(data.end - data.start) + (r.speedEntity ? " · " + r.labels.calmShort + " " + (data.covered > 0 ? r.duration(data.calm) : "—") : "") : "");
    attr(footer, "aria-description", footer.getAttribute("title"));
    if (!ready) return;
    const chartKey = r.formatKey + "|" + r.speedUnit + "|" + Boolean(showBands);
    if (r.chartData !== data || r.chartKey !== chartKey) {
      r.chartData = data;
      r.chartKey = chartKey;
      const maximum = Math.max(...data.bins);
      r.sectorDetails = sectors.map((el, index) => {
        const duration2 = data.bins[index], percent = duration2 / data.wind * 100;
        const title = r.labels.directions[index] + " · " + r.format(percent) + " %";
        const speedDetail = r.speedEntity && duration2 ? "\n" + r.labels.mean + " : " + r.format(data.speedTotals[index] / duration2) + (r.speedUnit ? " " + r.speedUnit : "") + "\n" + r.labels.maximum + " : " + r.format(data.speedMaxima[index]) + (r.speedUnit ? " " + r.speedUnit : "") : "";
        const description = title + " · " + r.duration(duration2) + speedDetail;
        let cumulative = 0;
        const radius = (amount) => Math.sqrt(36 + (118 * 118 - 36) * amount / maximum);
        bands[index].forEach((band, bandIndex) => {
          const amount = showBands ? data.speedBins[index][bandIndex] : 0;
          attr(band, "d", amount ? r.sectorPath(index, radius(cumulative + amount), radius(cumulative)) : "");
          cumulative += amount;
        });
        attr(el, "d", duration2 ? r.sectorPath(index, Math.sqrt(36 + (118 * 118 - 36) * duration2 / maximum)) : "");
        attr(el, "tabindex", duration2 ? 0 : -1);
        attr(el, "aria-hidden", !duration2);
        attr(el, "aria-label", description);
        return speedDetail ? title + "\n" + r.labels.duration + " : " + r.duration(duration2) + speedDetail : description;
      });
    }
    sectors.forEach((el, index) => {
      attr(el, "aria-pressed", r.selected === index);
      if ((r.hovered ?? r.selected) === index && data.bins[index]) {
        text4(tooltip, r.sectorDetails[index]);
        tooltip.hidden = false;
      }
    });
  };
  return r;
}
function disposeWindRose(root2) {
  views7.get(root2)?.dispose();
  views7.delete(root2);
}
function renderWindRose(root2, config, hass) {
  let r = views7.get(root2);
  if (!r) {
    r = createWindRose(root2);
    views7.set(root2, r);
  }
  r.hass = hass;
  const options = config;
  const directionEntity = options.direction_entity || config.entity;
  const speedEntity = options.speed_entity || null;
  const speedUnit = String(hass.states[speedEntity]?.attributes?.unit_of_measurement || "").trim();
  const speedFactor = { "km/h": 1, "kmh": 1, "kph": 1, "m/s": 3.6, "mph": 1.609344, "mi/h": 1.609344, "kn": 1.852, "kt": 1.852, "knots": 1.852 }[speedUnit.toLowerCase()] ?? null;
  const offset = numericValue(options.direction_offset) ?? 0;
  const calmThreshold = Math.max(0, numericValue(options.calm_threshold) ?? 0);
  const refresh2 = Math.max(60, numericValue(options.refresh_interval) ?? 300);
  const defaultPeriod = [1, 24, 168].includes(Number(options.hours)) ? Number(options.hours) : 24;
  const showPeriodButtons = options.show_period_buttons !== false;
  const key = [directionEntity, speedEntity, speedUnit, offset, calmThreshold].join("|");
  if (r.dataKey !== key || r.connection !== hass.connection) {
    r.generation++;
    r.inFlight = false;
    r.retryAt = 0;
    r.cache.clear();
    r.selected = null;
    r.hovered = null;
    r.renderKey = null;
    r.dataKey = key;
    r.connection = hass.connection;
    r.loadKey = null;
  }
  r.directionEntity = directionEntity;
  r.speedEntity = speedEntity;
  r.speedUnit = speedUnit;
  r.speedFactor = speedFactor;
  r.offset = offset;
  r.calmThreshold = calmThreshold;
  r.refresh = refresh2;
  if (!r.period || r.defaultPeriod !== defaultPeriod || !showPeriodButtons && r.period !== defaultPeriod) {
    r.period = defaultPeriod;
    r.selected = null;
    r.hovered = null;
    r.generation++;
    r.inFlight = false;
    r.retryAt = 0;
    r.loadKey = null;
  }
  r.defaultPeriod = defaultPeriod;
  r.showPeriodButtons = showPeriodButtons;
  const language = localeFor(hass);
  const french = language.toLowerCase().startsWith("fr");
  const numberFormat = hass.locale?.number_format;
  const formatKey = language + "|" + numberFormat;
  if (r.formatKey !== formatKey) {
    r.number = formatterFor(hass, { maximumFractionDigits: 1 });
    r.formatKey = formatKey;
  }
  if (!r.labels || r.french !== french) {
    r.french = french;
    r.labels = french ? {
      dominant: "Dominant",
      frequency: "Fréquence",
      period: "Période",
      tabs: ["1 h", "1 jour", "1 semaine"],
      cardinals: ["N", "E", "S", "O"],
      speedBands: "Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",
      duration: "Durée",
      mean: "Moyenne",
      maximum: "Maximum",
      directions: ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSO", "SO", "OSO", "O", "ONO", "NO", "NNO"],
      rose: "Rose des vents : provenance du vent, fréquences par durée hors calme",
      coverage: "Données exploitables :",
      loading: "Chargement de l’historique…",
      empty: "Aucun historique exploitable",
      calm: "Vent calme sur la période enregistrée",
      calmShort: "Calme",
      error: "Historique indisponible",
      configuration: "Configurez une entité de direction du vent"
    } : {
      dominant: "Dominant",
      frequency: "Frequency",
      period: "Period",
      tabs: ["1 h", "1 day", "1 week"],
      cardinals: ["N", "E", "S", "W"],
      speedBands: "Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",
      duration: "Duration",
      mean: "Mean",
      maximum: "Maximum",
      directions: ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"],
      rose: "Wind rose: wind origin, time-weighted frequencies excluding calm",
      coverage: "Usable history:",
      loading: "Loading history…",
      empty: "No usable history",
      calm: "Calm wind during the recorded period",
      calmShort: "Calm",
      error: "History unavailable",
      configuration: "Configure a wind direction entity"
    };
  }
  const colorInput = options.color;
  if (r.colorInput !== colorInput) {
    r.colorInput = colorInput;
    const color = resolveAccent(colorInput, null);
    if (color) r.canvas.style.setProperty("--swr-accent", color);
    else r.canvas.style.removeProperty("--swr-accent");
  }
  const loadKey = key + "|" + defaultPeriod + "|" + refresh2;
  if (!r.active()) r.clearTimer();
  else if (r.loadKey !== loadKey || !r.timer && !r.inFlight) {
    r.loadKey = loadKey;
    r.load();
  } else r.render();
  updateWeatherAlert(r, hass, config);
}

// src/flow-format.js
var locales = { comma_decimal: "en-US", decimal_comma: "de", space_comma: "fr", quote_decimal: "de-CH", none: "en-US" };
var formatters2 = /* @__PURE__ */ new Map();
var bounded = (value, min, max) => Math.min(max, Math.max(min, value));
function flowFormat(hass, value, precision) {
  const decimals = Math.floor(bounded(numericValue(precision) ?? 0, 0, 6));
  const preference = hass.locale?.number_format;
  const locale = preference === "system" ? void 0 : locales[preference] ?? hass.locale?.language ?? hass.language;
  const key = JSON.stringify([locale, preference, decimals]);
  if (!formatters2.has(key)) {
    if (formatters2.size >= 48) formatters2.clear();
    formatters2.set(key, new Intl.NumberFormat(locale, {
      useGrouping: preference !== "none",
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }));
  }
  return formatters2.get(key).format(Object.is(value, -0) ? 0 : value);
}

// src/flow-styles.js
var flowStyles = `:host {display:block; min-width:0}
ha-card { display:block; }
ha-card {
  --sf-padding:14px;
  --sf-vertical-inset:calc(2 * var(--sf-padding) + 2px);
  --sf-name-row:max(17px,calc(var(--signature-name-font-size,14px)*1.2));
  --sf-value-row:max(34px,calc(var(--signature-value-font-size,28px)*1.2));
  --sf-secondary-row:max(16px,calc(var(--signature-secondary-font-size,13px)*1.2));
  --sf-node-height:max(76px,calc(var(--sf-name-row) + var(--sf-value-row) + var(--sf-secondary-row) + 8px));
  --sf-row-height:max(var(--sf-node-height),calc((var(--sf-full-height) - var(--sf-vertical-inset)) / 3));
  --sf-diagram-height:calc(3 * var(--sf-row-height));
  height:calc(var(--sf-diagram-height) + var(--sf-vertical-inset))!important;
  padding:var(--sf-padding);
  box-sizing:border-box;
  border-radius: var(--signature-card-border-radius, 22px) !important;
border: 1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color) 5%, transparent)) !important;
box-shadow: var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / .035)));
  background: var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)));
}
ha-card[data-sf-rows="2"] {
  --sf-diagram-height:calc(2 * var(--sf-row-height));
}
ha-card[data-sf-rows="1"] {
  --sf-diagram-height:var(--sf-node-height);
}
ha-card[data-compact] {
  padding-inline:10px
}
ha-card[data-compact] .sf-node {
  gap:8px
}
.sf-canvas {
  position:relative;
  width:100%;
  height:100%;
  font-family: var(--signature-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  color:var(--primary-text-color);
  font-weight:var(--signature-font-weight-normal,400);
  --sf-surface: var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)));
}
.sf-canvas * {
  box-sizing:border-box
}
.sf-wires {
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
  pointer-events:none;
  overflow:visible
}
.sf-line,.sf-arrow {
  fill:none;
  stroke:var(--sf-color);
  stroke-width:1.7;
  stroke-linejoin:round;
  stroke-linecap:round
}
.sf-line {
  opacity:.35
}
.sf-flow {
  offset-distance:0%;
  offset-rotate:auto 0deg;
  offset-anchor:0px 0px;
  transition:offset-rotate .18s ease
}
.sf-edge[data-direction="-1"] .sf-flow {
  offset-rotate:auto 180deg
}
.sf-edge[data-direction="0"] .sf-flow {
  display:none
}
.sf-junction {
  fill:var(--secondary-text-color)
}
.sf-node {
  position:absolute;
  display:grid;
  grid-template-columns:36px minmax(0,1fr);
  gap:10px;
  align-items:center;
  min-height:var(--sf-node-height);
  padding:2px 0;
  border-radius:16px;
  background:var(--sf-surface);
  text-align:left;
  line-height:1.2;
  cursor:pointer
}
.sf-node[hidden] {
  display:none
}
.sf-content {
  display:grid;
  grid-template-rows:var(--sf-name-row) var(--sf-value-row) var(--sf-secondary-row);
  gap:2px;
  min-width:0;
  align-items:start
}
.sf-label {
  font-size: var(--signature-name-font-size, 14px);
font-weight: var(--signature-font-weight-semibold, 600);
letter-spacing: -.2px;
  white-space:nowrap;
  overflow:hidden;
  text-overflow:ellipsis
}
.sf-icon {
  position:relative;
  overflow:hidden;
  display:flex;
  align-items:center;
  justify-content:center;
  width:36px;
  height:36px;
  border-radius:var(--signature-icon-border-radius,12px);
  color:var(--sf-color);
  background:color-mix(in srgb,var(--sf-color) 16%,var(--sf-surface))
}
.sf-icon>ha-ripple {
  position:absolute;
  inset:0;
  border-radius:inherit;
  pointer-events:none
}
.sf-icon ha-icon {
  --mdc-icon-size:22px
}
.sf-value {
  font-size: var(--signature-value-font-size, 28px);
font-weight: var(--signature-font-weight-medium, 500);
letter-spacing: -.7px;
  white-space:nowrap;
  line-height:var(--sf-value-row);
  font-variant-numeric:tabular-nums;
  border-radius:6px
}
.sf-unit {
  font-size: var(--signature-value-unit-font-size, 16px);
font-weight: var(--signature-font-weight-normal, 400);
letter-spacing: 0;
color: var(--secondary-text-color);
}
.sf-secondary {
  font-size: var(--signature-secondary-font-size, 13px);
color: var(--secondary-text-color);
  white-space:nowrap;
  pointer-events:none
}
.sf-secondary.sf-detail {
  pointer-events:auto;
  cursor:pointer;
  border-radius:4px
}
.sf-node:focus,.sf-value:focus,.sf-detail:focus {
  outline:none
}
.sf-canvas[data-sf-keyboard] .sf-node:focus-visible,.sf-canvas[data-sf-keyboard] .sf-value:focus-visible,.sf-canvas[data-sf-keyboard] .sf-detail:focus-visible {
  outline: 2px solid var(--sf-color);
outline-offset: 3px;
}
.sf-slot-1 {
  width:180px;
  top:0;
  left:calc(50% - 90px)
}
.sf-slot-2 {
  background:transparent;
  width:min(170px,calc(50% - 20px));
  top:var(--sf-middle-position);
  transform:translateY(-50%);
  left:0
}
.sf-slot-5 {
  width:140px;
  top:var(--sf-middle-position);
  transform:translateY(-50%);
  right:0
}
.sf-slot-3 {
  width:180px;
  bottom:0;
  left:calc(50% - 90px)
}
.sf-slot-4,.sf-slot-6 {
  width:140px;
  right:0
}
.sf-slot-4 {
  top:0;
  /* The wire may cross the unused detail row, below all visible content. */
  background:transparent
}
.sf-slot-6 {
  bottom:0
}
.sf-slot-4 .sf-value,.sf-slot-6 .sf-value {
  font-size:max(16px,calc(var(--signature-value-font-size,28px) - 4px))
}
.sf-slot-4 .sf-unit,.sf-slot-6 .sf-unit {
  font-size:var(--signature-secondary-font-size,13px)
}
.sf-narrow .sf-slot-1,.sf-narrow .sf-slot-3 {
  background:transparent;
  left:0;
  width:min(170px,calc(50% - 20px))
}
.sf-small .sf-node {
  grid-template-columns:28px minmax(0,1fr);
  gap:8px
}
.sf-small .sf-icon {
  width:28px;
  height:28px;
  border-radius:var(--signature-icon-small-border-radius,max(0px,calc(var(--signature-icon-border-radius,12px) - 2px)))
}
.sf-small .sf-icon ha-icon {
  --mdc-icon-size:20px
}
.sf-small .sf-slot-5 {
  width:112px
}
.sf-small .sf-slot-3,.sf-small .sf-slot-1 {
  width:min(140px,calc(50% - 20px))
}
.sf-small .sf-value {
  font-size:max(18px,calc(var(--signature-value-font-size,28px) - 2px))
}
.sf-small .sf-slot-4,.sf-small .sf-slot-6 {
  width:112px
}
.sf-small .sf-slot-4 .sf-value,.sf-small .sf-slot-6 .sf-value {
  font-size:max(16px,calc(var(--signature-value-font-size,28px) - 8px))
}
.sf-small .sf-slot-4 .sf-unit,.sf-small .sf-slot-6 .sf-unit {
  font-size:var(--signature-caption-font-size,12px)
}
@media(prefers-reduced-motion:reduce) {
  .sf-flow {
    transition:none
  }
}

.sf-alert{position:absolute;top:-3px;right:-3px;pointer-events:none}
.sf-icon:has(.signature-alert-badge){overflow:visible}
`;
var balanceStyles = `
:host{display:block;min-width:0;position:relative;overflow:visible;z-index:1}
ha-card{display:block;position:relative;overflow:visible;box-sizing:border-box;height:50px;min-height:50px;padding:10px;
  border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--primary-text-color) 5%,transparent));border-radius:var(--signature-card-border-radius,22px);
  box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0 / .035)));background:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));}
.seb-alert{position:absolute;top:2px;right:2px}
.seb-bar {
  display: flex;
  width: 100%;
  height: 28px;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  z-index: 1;
}
.seb-segment {
  appearance: none;
  flex: 1 1 0;
  min-width: 0;
  padding: 0;
  margin: 0;
  border: 0;
  border-radius: 0;
  color: #fff;
  background: color-mix(in srgb, var(--seb-color) 80%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff))));
  font-family: var(--signature-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  font-size: var(--signature-caption-font-size, 12px);
  font-weight: var(--signature-font-weight-semibold, 600);
  font-variant-numeric: tabular-nums;
  line-height: 28px;
  white-space: nowrap;
  cursor: default;
  container-type: inline-size;
}
.seb-segment:focus-visible {
  outline: 2px solid var(--primary-text-color, #222);
  outline-offset: -2px;
}
.seb-tooltip {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 10px;
  max-width: calc(100% - 20px);
  box-sizing: border-box;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)));
  border: 1px solid var(--divider-color, #8884);
  box-shadow: 0 2px 10px rgb(0 0 0 / .15);
  color: var(--primary-text-color, #222);
  font-family: var(--signature-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  font-size: var(--signature-caption-font-size, 12px);
  line-height: 1.4;
  pointer-events: none;
  z-index: 100;
}
.seb-empty {
  display: block;
  width: 100%;
  line-height: 28px;
  text-align: center;
  color: var(--secondary-text-color, #666);
}
[hidden] { display: none !important; }
@container (max-width: 48px) { .seb-label { visibility: hidden; } }
`;

// src/flow-view.js
var slotIds = [1, 2, 3, 4, 5, 6];
function attr2(el, key, value) {
  const serialized = String(value);
  if (el.getAttribute(key) !== serialized) el.setAttribute(key, serialized);
}
function text5(el, value) {
  if (el.textContent !== value) el.textContent = value;
}
function create2(tag, className, svg = false) {
  const element = svg ? document.createElementNS("http://www.w3.org/2000/svg", tag) : document.createElement(tag);
  if (className) attr2(element, "class", className);
  return element;
}
function createFlowView(root2) {
  const style2 = create2("style");
  style2.textContent = flowStyles;
  const host = create2("ha-card");
  const canvas = create2("div", "sf-canvas");
  attr2(canvas, "role", "group");
  const wires = create2("svg", "sf-wires", true);
  attr2(wires, "aria-hidden", true);
  canvas.append(wires);
  host.append(canvas);
  root2.replaceChildren(style2, host);
  const current = { host, canvas, nodes: {}, edges: {}, fitTargets: /* @__PURE__ */ new Set(), middlePosition: 50 };
  const keyMode = (event) => {
    if (event.key === "Tab") attr2(canvas, "data-sf-keyboard", "");
  };
  const pointerMode = () => canvas.removeAttribute("data-sf-keyboard");
  document.addEventListener("keydown", keyMode, true);
  document.addEventListener("pointerdown", pointerMode, true);
  current.motionPreference = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");
  const progress2 = (particle) => {
    const phase = (particle.animation?.currentTime ?? 0) % 1e3 / 1e3;
    return particle.motionDirection < 0 ? 1 - phase : phase;
  };
  const seek = (particle, position) => {
    particle.animation.currentTime = Math.min((particle.motionDirection < 0 ? 1 - position : position) * 1e3, 999.9999);
  };
  current.updateMotion = (edge) => {
    if (!edge.direction || edge.hidden || !edge.length || !edge.speed) {
      edge.particles.forEach((particle) => {
        attr2(particle.flow, "display", "none");
        if (current.motionPreference?.matches) {
          particle.animation?.cancel();
          particle.animation = null;
        } else if (particle.animation && particle.animation.playState !== "paused") particle.animation.pause();
      });
      return;
    }
    const count = Math.min(edge.demand, Math.max(1, Math.floor(edge.length / 14)));
    const changed = edge.count !== count || edge.spacedLength !== edge.length;
    const anchor = edge.particles[0]?.animation ? progress2(edge.particles[0]) : 0;
    while (edge.particles.length < count) {
      const flow = create2("g", "sf-flow", true), arrow = create2("path", "sf-arrow", true);
      attr2(arrow, "d", "M-3 -3 L0 0 L-3 3");
      flow.appendChild(arrow);
      flow.style.setProperty("offset-path", edge.motion);
      edge.group.appendChild(flow);
      edge.particles.push({ flow });
    }
    const direction = edge.direction < 0 ? "reverse" : "normal";
    const rate = edge.speed / edge.length;
    edge.particles.forEach((particle, i) => {
      attr2(particle.flow, "display", i < count ? "inline" : "none");
      if (current.motionPreference?.matches) {
        particle.animation?.cancel();
        particle.animation = null;
        const distance = (i + 0.5) / count * 100 + "%";
        if (particle.flow.style.getPropertyValue("offset-distance") !== distance)
          particle.flow.style.setProperty("offset-distance", distance);
        return;
      }
      if (i >= count) {
        if (particle.animation && particle.animation.playState !== "paused") particle.animation.pause();
        return;
      }
      if (particle.flow.style.getPropertyValue("offset-distance") !== "0%")
        particle.flow.style.setProperty("offset-distance", "0%");
      const position = changed || !particle.animation ? (anchor + i / count) % 1 : progress2(particle);
      if (!particle.animation) {
        particle.animation = particle.flow.animate(
          [{ offsetDistance: "0%" }, { offsetDistance: "100%" }],
          { duration: 1e3, iterations: Infinity, easing: "linear", direction }
        );
        particle.motionDirection = edge.direction;
        particle.rate = null;
        seek(particle, position);
      } else if (particle.motionDirection !== edge.direction || changed) {
        if (particle.motionDirection !== edge.direction) particle.animation.effect.updateTiming({ direction });
        particle.motionDirection = edge.direction;
        seek(particle, position);
      }
      if (particle.rate !== rate) {
        particle.animation.updatePlaybackRate(rate);
        particle.rate = rate;
      }
      if (particle.animation.playState === "paused") particle.animation.play();
    });
    edge.count = count;
    edge.spacedLength = edge.length;
  };
  current.motionChanged = () => Object.values(current.edges).forEach(current.updateMotion);
  current.motionPreference?.addEventListener("change", current.motionChanged);
  current.fitValues = (id) => {
    if (typeof requestAnimationFrame !== "function") return;
    (id === void 0 ? slotIds : [id]).forEach((key) => current.fitTargets.add(key));
    if (current.fitFrame !== void 0) return;
    current.fitFrame = requestAnimationFrame(() => {
      delete current.fitFrame;
      const keys = [...current.fitTargets].filter((key) => !current.nodes[key].el.hidden);
      const nodes = keys.map((key) => current.nodes[key]);
      current.fitTargets.clear();
      nodes.forEach((node7) => {
        node7.number.style.fontSize = "";
      });
      const sizes = nodes.map((node7) => {
        const width = node7.number.getBoundingClientRect().width;
        const available3 = node7.value.parentElement.getBoundingClientRect().width - node7.unit.getBoundingClientRect().width - 2;
        return width > available3 && available3 > 0 ? parseFloat(getComputedStyle(node7.value).fontSize) * available3 / width : null;
      });
      nodes.forEach((node7, i) => {
        if (sizes[i] !== null) node7.number.style.fontSize = sizes[i] + "px";
      });
      current.updateLeftConnections(keys);
    });
  };
  current.updateLeftConnections = (keys = [1, 2, 3]) => {
    if (!current.center) return;
    const sources = keys.filter((key) => [1, 2, 3].includes(key) && !current.edges[key].hidden && (key === 2 || canvas.classList.contains("sf-narrow")));
    if (!sources.length) return;
    const { x, y } = current.center, left = canvas.getBoundingClientRect().left;
    const routes = sources.map((key) => {
      const node7 = current.nodes[key], row = key === 2 ? y : current.center[key];
      const end = (node7.unit.textContent ? node7.unit : node7.number).getBoundingClientRect().right;
      const start = Math.min(x - 10, end - left + 12);
      return [key, key === 2 ? [[start, y], [x, y]] : [[start, row], [x, row], [x, y]]];
    });
    routes.forEach(([key, points]) => current.route(key, points));
  };
  current.draw = () => {
    const compact = host.getBoundingClientRect().width < 490;
    host.toggleAttribute("data-compact", compact);
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const layoutWidth = box.width - (compact ? 8 : 0);
    canvas.classList.toggle("sf-narrow", layoutWidth < 460);
    canvas.classList.toggle("sf-small", layoutWidth < 352);
    const local = (key) => {
      const r = current.nodes[key].el.getBoundingClientRect();
      return {
        left: r.left - box.left,
        right: r.right - box.left,
        top: r.top - box.top,
        bottom: r.bottom - box.top,
        cx: (r.left + r.right) / 2 - box.left,
        cy: (r.top + r.bottom) / 2 - box.top
      };
    };
    const upper = local(1), lower = local(3), right = local(5);
    const x = box.width / 2, y = box.height * current.middlePosition / 100;
    current.center = { x, y, 1: upper.cy, 3: lower.cy };
    attr2(wires, "viewBox", "0 0 " + box.width + " " + box.height);
    const route = current.route = (key, points) => {
      const edge = current.edges[key];
      const d = points.map((p, i) => (i ? "L" : "M") + p.join(" ")).join(" ");
      if (edge.line.getAttribute("d") === d) return;
      const anchored = edge.length && edge.points?.length === points.length && edge.points.slice(1).every((p, i) => p[0] === points[i + 1][0] && p[1] === points[i + 1][1]);
      const first = edge.particles[0];
      const remaining = anchored && first?.animation ? (1 - progress2(first)) * edge.length : null;
      attr2(edge.line, "d", d);
      const motion = 'path("' + d + '")';
      edge.motion = motion;
      edge.particles.forEach((particle) => particle.flow.style.setProperty("offset-path", motion));
      edge.length = points.slice(1).reduce((length, p, i) => length + Math.hypot(p[0] - points[i][0], p[1] - points[i][1]), 0);
      edge.points = points;
      edge.start = points[0][0];
      if (remaining !== null && edge.length) seek(first, Math.max(0, Math.min(1, 1 - remaining / edge.length)));
      current.updateMotion(edge);
    };
    const narrow = canvas.classList.contains("sf-narrow");
    if (!current.edges[1].hidden && !narrow) route(1, [[x, upper.bottom], [x, y]]);
    current.updateLeftConnections();
    if (!current.edges[5].hidden) route(5, [[x, y], [right.left, y]]);
    if (!current.edges[3].hidden && !narrow) route(3, [[x, lower.top], [x, y]]);
    for (const id of [4, 6]) {
      if (current.edges[id].hidden) continue;
      const r = local(id);
      if (id === 4) {
        const node7 = current.nodes[id];
        const inset = Math.max(0, node7.label.getBoundingClientRect().top - box.top - r.top);
        const bottom = Math.max(
          node7.number.getBoundingClientRect().bottom,
          node7.unit.textContent.trim() ? node7.unit.getBoundingClientRect().bottom : -Infinity,
          node7.secondary.textContent.trim() ? node7.secondary.getBoundingClientRect().bottom : -Infinity
        ) - box.top;
        const shift = Math.max(0, r.bottom - bottom - inset);
        route(id, [[r.cx, r.bottom - shift], [r.cx, right.top - shift]]);
      } else route(id, [[r.cx, r.top], [r.cx, right.bottom]]);
    }
    current.fitValues();
    attr2(current.junction, "cx", x);
    attr2(current.junction, "cy", y);
  };
  for (const key of slotIds) {
    const el = create2("div", "sf-node sf-slot-" + key);
    const iconBox = create2("span", "sf-icon");
    const icon = create2("ha-icon");
    icon.setAttribute("aria-hidden", "true");
    iconBox.appendChild(icon);
    iconBox.appendChild(create2("ha-ripple"));
    const content = create2("span", "sf-content");
    const label2 = create2("span", "sf-label");
    const value = create2("span", "sf-value");
    const number = create2("span");
    const unit = create2("span", "sf-unit");
    value.append(number, unit);
    const secondary = create2("span", "sf-secondary");
    content.append(label2, value, secondary);
    el.append(iconBox, content);
    canvas.appendChild(el);
    current.nodes[key] = { el, icon, label: label2, value, number, unit, secondary, iconBox };
    const line = create2("path", "sf-line", true), group = create2("g", "sf-edge", true);
    group.appendChild(line);
    wires.appendChild(group);
    current.edges[key] = { group, line, particles: [] };
  }
  current.junction = create2("circle", "sf-junction", true);
  attr2(current.junction, "r", 3);
  wires.appendChild(current.junction);
  if (typeof ResizeObserver === "function") {
    current.observer = new ResizeObserver(current.draw);
    current.observer.observe(canvas);
  }
  current.dispose = () => {
    current.observer?.disconnect();
    if (current.fitFrame !== void 0) cancelAnimationFrame(current.fitFrame);
    current.motionPreference?.removeEventListener("change", current.motionChanged);
    document.removeEventListener("keydown", keyMode, true);
    document.removeEventListener("pointerdown", pointerMode, true);
    Object.values(current.edges).forEach((edge) => edge.particles.forEach((particle) => particle.animation?.cancel()));
  };
  return current;
}

// src/energy-balance.js
var views8 = /* @__PURE__ */ new WeakMap();
var groupNames = ["imports", "solar", "discharges", "exports", "charges"];
var colors2 = ["#4F91C5", "#D29A36", "#246B50"];
var statisticId = /^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/;
function balanceSources(config) {
  const groups = {};
  for (const key of groupNames) {
    const ids2 = config[key] ?? [];
    if (!Array.isArray(ids2) || ids2.some((id) => typeof id !== "string" || id.length > 200 || !statisticId.test(id))) return null;
    groups[key] = [...new Set(ids2)];
  }
  const ids = Object.values(groups).flat();
  if (!ids.length || ids.length > 16 || new Set(ids).size !== ids.length) return null;
  return { groups, ids };
}
function calculateEnergyBalance(sources, totals) {
  if (!sources || !totals || sources.ids.some((id) => !Number.isFinite(totals.get(id)) || totals.get(id) < 0)) return null;
  const sum = (key) => sources.groups[key].reduce((value, id) => value + totals.get(id), 0);
  const imports = sum("imports"), discharges = sum("discharges");
  const total = imports + sum("solar") + discharges - sum("exports") - sum("charges");
  if (!(total > 0) || !Number.isFinite(total)) return null;
  const grid = Math.min(imports, total);
  const autonomous = Math.max(0, total - grid);
  const battery = Math.min(discharges, autonomous);
  const solar = Math.max(0, autonomous - battery);
  return { total, values: [grid, solar, battery], selfSufficiency: 100 * autonomous / total };
}
function node5(tag, name) {
  const element = document.createElement(tag);
  if (name) element.className = name;
  return element;
}
function createView4(root2) {
  const style2 = node5("style");
  style2.textContent = balanceStyles;
  const card = node5("ha-card"), bar = node5("div", "seb-bar");
  const tooltip = node5("div", "seb-tooltip"), empty2 = node5("span", "seb-empty");
  bar.setAttribute("role", "group");
  tooltip.setAttribute("role", "tooltip");
  tooltip.id = "seb-tooltip";
  empty2.textContent = "—";
  const alert = node5("span", "seb-alert");
  card.append(bar, tooltip, empty2, alert);
  root2.replaceChildren(style2, card);
  const view2 = { card, bar, tooltip, empty: empty2, alert, buttons: [], active: null, timer: null };
  const hide = () => {
    tooltip.hidden = true;
    view2.active = null;
  };
  view2.show = (index) => {
    const button2 = view2.buttons[index];
    if (!view2.balance || button2.hidden) return hide();
    view2.active = index;
    tooltip.textContent = button2.getAttribute("aria-label");
    tooltip.hidden = false;
  };
  for (let index = 0; index < 3; index++) {
    const button2 = node5("button", "seb-segment"), label2 = node5("span", "seb-label");
    button2.type = "button";
    button2.setAttribute("aria-describedby", tooltip.id);
    button2.append(label2);
    bar.append(button2);
    button2.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "touch") view2.show(index);
    });
    button2.addEventListener("pointerleave", (event) => {
      if (event.pointerType !== "touch" && root2.activeElement !== button2) hide();
    });
    button2.addEventListener("focus", () => view2.show(index));
    button2.addEventListener("blur", hide);
    button2.addEventListener("click", (event) => {
      event.stopPropagation();
      view2.show(index);
    });
    view2.buttons.push(button2);
  }
  const outside = (event) => {
    if (!event.composedPath().includes(card)) hide();
  };
  const visibility = () => {
    clearTimeout(view2.timer);
    if (!document.hidden) refresh(view2);
  };
  document.addEventListener("pointerdown", outside);
  document.addEventListener("visibilitychange", visibility);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hide();
  });
  view2.dispose = () => {
    view2.disposed = true;
    clearTimeout(view2.timer);
    document.removeEventListener("pointerdown", outside);
    document.removeEventListener("visibilitychange", visibility);
  };
  hide();
  return view2;
}
function paint2(view2) {
  const { hass, config, balance } = view2;
  const french = (hass.locale?.language || hass.language || "").startsWith("fr");
  const names = french ? ["Réseau", "Solaire", "Batterie"] : ["Grid", "Solar", "Battery"];
  view2.bar.setAttribute("aria-label", config.name || (french ? "Répartition de la consommation maison" : "House energy balance"));
  view2.empty.hidden = Boolean(balance);
  view2.bar.hidden = !balance;
  if (!balance) {
    view2.tooltip.hidden = true;
    view2.active = null;
    return;
  }
  for (const [index, value] of balance.values.entries()) {
    const share = flowFormat(hass, 100 * value / balance.total, 1) + " %";
    const segment = config.segments?.[index] || {};
    const button2 = view2.buttons[index];
    button2.hidden = value <= 0;
    button2.style.flexGrow = String(100 * value / balance.total);
    button2.style.setProperty("--seb-color", segment.color || colors2[index]);
    button2.setAttribute("aria-label", (segment.name || names[index]) + " · " + flowFormat(hass, value, 1) + " " + (config.unit || "kWh") + " · " + share);
    button2.firstElementChild.textContent = share;
  }
  if (view2.active !== null) view2.show(view2.active);
}
function refresh(view2) {
  clearTimeout(view2.timer);
  const { hass, sources, config } = view2;
  const zone = config.time_zone || hass.config?.time_zone || "UTC";
  const now = Date.now();
  let start;
  try {
    start = dayStart(now, zone);
  } catch {
    start = null;
  }
  const key = JSON.stringify([sources?.groups, zone, start, hass.user?.id]);
  const connection = hass.connection || hass;
  if (view2.key !== key || view2.connection !== connection) {
    Object.assign(view2, { key, connection, request: null, balance: null });
  }
  paint2(view2);
  if (!sources || start === null || document.hidden || typeof hass.callWS !== "function") return;
  const request2 = getDailyChanges(hass, sources.ids, zone, now);
  if (view2.request !== request2) {
    view2.request = request2;
    request2.then((totals) => {
      if (view2.disposed || view2.request !== request2 || view2.key !== key) return;
      if (dayStart(Date.now(), zone) !== start) return refresh(view2);
      view2.balance = calculateEnergyBalance(sources, totals);
      paint2(view2);
    });
  }
  view2.timer = setTimeout(() => refresh(view2), 6e4 - now % 6e4 + 10);
}
function renderEnergyBalance(root2, config, hass) {
  let view2 = views8.get(root2);
  if (!view2 || view2.card.parentNode !== root2) {
    disposeBalance(root2);
    view2 = createView4(root2);
    views8.set(root2, view2);
  }
  view2.config = config;
  view2.hass = hass;
  view2.sources = balanceSources(config);
  const ids = [...new Set([config.entity, ...view2.sources?.ids ?? [], ...Object.keys(config.alert_manager?.entities || {})].filter(Boolean))];
  const badge = makeAlertBadge(hass, config, ids);
  view2.alert.replaceChildren(...badge ? [badge] : []);
  applyAlertTint(view2.card, hass, config, ids);
  refresh(view2);
}
function disposeBalance(root2) {
  views8.get(root2)?.dispose();
  views8.delete(root2);
}

// src/flow.js
var views9 = /* @__PURE__ */ new WeakMap();
var entityId4 = /^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;
function flowTemplateEntity(input, fallback) {
  if (typeof input !== "string") return void 0;
  if (entityId4.test(input.trim())) return input.trim();
  if (!/{[{%#]/.test(input)) return void 0;
  const match = input.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);
  return match?.[2] || match?.[3] || match?.[4] && fallback;
}
function flowMeasurement(hass, config, rawConfig, prefix, fallback) {
  const input = rawConfig[prefix];
  const entity2 = flowTemplateEntity(input, fallback);
  const state = entity2 && hass.states?.[entity2];
  const direct = typeof input === "string" && entityId4.test(input.trim());
  const unit = config[prefix + "_unit"];
  let value, suffix = "";
  if (direct) {
    const raw = numericValue(state?.state);
    const number = raw === null ? null : numericValue(raw * (numericValue(config[prefix + "_scale"]) ?? 1));
    if (number !== null) {
      const precision = config[prefix + "_precision"] ?? hass.entities?.[entity2]?.display_precision ?? state.attributes?.suggested_display_precision ?? state.attributes?.display_precision;
      value = flowFormat(hass, number, precision);
      suffix = String(unit ?? state.attributes?.unit_of_measurement ?? "");
    } else {
      const unavailable = !state || ["", "unknown", "unavailable", "NaN", "Infinity", "-Infinity"].includes(state.state);
      const french = (hass.locale?.language || hass.language || "").startsWith("fr");
      value = unavailable ? prefix === "primary" ? "—" : french ? "Indisponible" : "Unavailable" : state.state;
    }
  } else {
    const rendered = config[prefix];
    value = String((rendered && typeof rendered === "object" ? rendered.text : rendered) ?? "").trim();
    if (value) suffix = String(unit ?? "");
    else if (prefix === "primary") value = "—";
  }
  return { entity: entity2, state, direct, value, unit: suffix };
}
function flowMotion(hass, cfg, options, primary, previousDemand) {
  const flow = cfg.flow_entity ? hass.states?.[cfg.flow_entity] : primary.direct ? primary.state : void 0;
  const raw = numericValue(flow?.state);
  const scale = numericValue(cfg.flow_scale) ?? (cfg.flow_entity ? 1 : numericValue(cfg.primary_scale) ?? 1);
  const signed = raw === null ? null : numericValue(raw * scale * (cfg.invert_flow === true ? -1 : 1));
  const unit = String(cfg.flow_unit ?? (cfg.flow_entity ? flow?.attributes?.unit_of_measurement : cfg.primary_unit ?? primary.state?.attributes?.unit_of_measurement) ?? "").trim();
  const threshold = Math.max(0, numericValue(cfg.deadband ?? options.deadband) ?? 0);
  const direction = cfg.animate === false || signed === null || Math.abs(signed) <= threshold ? 0 : Math.sign(signed);
  const option = (name, fallback) => numericValue(cfg.animation?.[name]) ?? numericValue(options.animation?.[name]) ?? fallback;
  const max = bounded(Math.floor(option("max_arrows", 5)), 1, 12);
  const reference = Math.max(1, option("reference", 1e4));
  const unitScale = unit === "kW" ? 1e3 : unit === "MW" ? 1e6 : 1;
  const level = 1 + (max - 1) * Math.min(1, Math.abs(signed ?? 0) * unitScale / reference);
  const demand = previousDemand === void 0 || Math.abs(level - previousDemand) > 0.6 ? Math.round(level) : previousDemand;
  return { direction, demand: bounded(demand, 1, max), speed: Math.max(1, option("speed", 24)) };
}
function slotActions(el, hass, host, entity2, config, prefix, index) {
  const fallback = entity2 ? { action: "more-info" } : { action: "none" };
  const actions3 = {
    tap_action: config[prefix + "tap_action"] ?? fallback,
    hold_action: config[prefix + "hold_action"] ?? fallback,
    double_tap_action: config[prefix + "double_tap_action"] ?? { action: "none" }
  };
  el.dataset.pinIndex = String(index);
  bindActions(el, hass, host, entity2, actions3);
  const interactive = Object.values(actions3).some((action2) => (action2?.action ?? action2) !== "none");
  attr2(el, "aria-disabled", !interactive);
  attr2(el, "tabindex", (actions3.tap_action.action ?? actions3.tap_action) === "none" ? -1 : 0);
  return interactive;
}
function updateSlotBadge(node7, hass, config, ids) {
  const alert = config.alert_manager?.show_badge === false ? null : selectAlert(hass, config, ids);
  const key = alert ? JSON.stringify([
    alert.id,
    alert.state,
    alert.icon,
    alert.color,
    alert.truncated,
    config.alert_manager?.color_badge,
    hass.locale?.language,
    hass.language
  ]) : null;
  if (node7.badgeKey === key) return;
  node7.badgeKey = key;
  node7.badge?.remove();
  node7.badge = alert && makeAlertBadge(hass, config, ids);
  if (node7.badge) node7.iconBox.append(node7.badge);
}
function renderFlow(root2, config, hass, original = config) {
  let view2 = views9.get(root2);
  if (!view2 || view2.host.parentNode !== root2) {
    disposeFlow(root2);
    view2 = createFlowView(root2);
    views9.set(root2, view2);
  }
  const slots2 = config.slots || {};
  const shown = (id) => Boolean(slots2[id] && slots2[id].enabled !== false);
  const isFrench = (hass.locale?.language || hass.language || "").startsWith("fr");
  const upper = shown(1) || shown(4), lower = shown(3) || shown(6);
  const middle = upper === lower ? 50 : upper ? 75 : 25;
  const height = bounded(numericValue(config.height) ?? 310, 280, 600);
  let geometryChanged = !view2.drawn || middle !== view2.middlePosition || height !== view2.height;
  view2.middlePosition = middle;
  view2.height = height;
  view2.host.style.setProperty("--sf-full-height", height + "px");
  attr2(view2.host, "data-sf-rows", 1 + Number(upper) + Number(lower));
  view2.canvas.style.setProperty("--sf-middle-position", middle + "%");
  attr2(view2.canvas, "aria-label", config.name || (isFrench ? "Flux" : "Flows"));
  for (const key of slotIds) {
    const node7 = view2.nodes[key], edge = view2.edges[key], cfg = slots2[key] || {};
    const raw = original.slots?.[key] || cfg;
    const hidden = !shown(key);
    const edgeHidden = hidden || [4, 6].includes(key) && !shown(5);
    if (node7.el.hidden !== hidden || edge.hidden !== edgeHidden) geometryChanged = true;
    node7.el.hidden = hidden;
    edge.hidden = edgeHidden;
    attr2(edge.group, "display", edgeHidden ? "none" : "inline");
    if (hidden) {
      edge.wasHidden = true;
      view2.updateMotion(edge);
      continue;
    }
    const primary = flowMeasurement(hass, cfg, raw, "primary", config.entity);
    const secondary = flowMeasurement(hass, cfg, raw, "secondary", config.entity);
    const secondaryText3 = secondary.value + (secondary.unit ? " " + secondary.unit : "");
    const name = String(cfg.name ?? primary.state?.attributes?.friendly_name ?? (isFrench ? "Emplacement " : "Slot ") + key);
    const color = resolveAccent(cfg.color, "var(--secondary-text-color, #676767)");
    const icon = cfg.icon || primary.state?.attributes?.icon || "mdi:flash";
    const motion = flowMotion(hass, cfg, config, primary, edge.demand);
    const motionChanged = edge.wasHidden !== edgeHidden || edge.direction !== motion.direction || edge.speed !== motion.speed || edge.demand !== motion.demand;
    Object.assign(edge, motion, { wasHidden: edgeHidden });
    if (node7.el.style.getPropertyValue("--sf-color") !== color) {
      node7.el.style.setProperty("--sf-color", color);
      edge.group.style.setProperty("--sf-color", color);
    }
    if (node7.number.textContent !== primary.value || node7.unit.textContent !== (primary.unit ? " " + primary.unit : "")) view2.fitValues(key);
    if (key === 4 && node7.secondary.textContent !== secondaryText3) geometryChanged = true;
    text5(node7.label, name);
    text5(node7.number, primary.value);
    text5(node7.unit, primary.unit ? " " + primary.unit : "");
    text5(node7.secondary, secondaryText3);
    node7.secondary.title = secondaryText3;
    attr2(node7.icon, "icon", icon);
    attr2(edge.group, "data-direction", motion.direction);
    if (motionChanged) view2.updateMotion(edge);
    const ids = [...new Set([primary.entity, secondary.entity, cfg.flow_entity].filter(Boolean))];
    updateSlotBadge(node7, hass, config, ids);
    attr2(node7.el, "aria-label", [name, primary.value + (primary.unit ? " " + primary.unit : ""), secondaryText3].filter(Boolean).join(" · "));
    attr2(node7.value, "aria-label", (isFrench ? "Ouvrir les détails" : "Show details") + " · " + name);
    slotActions(node7.el, hass, root2.host, primary.entity, cfg, "", key);
    slotActions(node7.value, hass, root2.host, primary.entity, cfg, "primary_", key);
    const interactive = slotActions(node7.secondary, hass, root2.host, secondary.entity, cfg, "secondary_", key);
    node7.secondary.classList.toggle("sf-detail", Boolean(secondaryText3) && interactive);
    if (!secondaryText3) attr2(node7.secondary, "tabindex", -1);
  }
  applyAlertTint(view2.host, hass, config, collectEntityIds(original));
  attr2(view2.junction, "display", [1, 2, 3, 5].some(shown) ? "inline" : "none");
  if (geometryChanged) view2.draw();
  view2.drawn = true;
}
function disposeFlow(root2) {
  views9.get(root2)?.dispose();
  views9.delete(root2);
  disposeBalance(root2);
}

// src/irrigation-calendar.js
var formats = /* @__PURE__ */ new Map();
function calendarFormat(locale, options) {
  const key = JSON.stringify([locale, options]);
  if (!formats.has(key)) {
    if (formats.size >= 32) formats.clear();
    formats.set(key, new Intl.DateTimeFormat(locale, options));
  }
  return formats.get(key);
}
function parts(date, tz) {
  const fmt = calendarFormat("en-CA", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  });
  return Object.fromEntries(
    fmt.formatToParts(date).filter((p) => p.type !== "literal").map((p) => [p.type, Number(p.value)])
  );
}
function localMidnight(date, shift, tz) {
  const p = parts(date, tz);
  const target = Date.UTC(p.year, p.month - 1, p.day + shift);
  let result = target;
  for (let i = 0; i < 3; i++) {
    const q = parts(result, tz);
    result = target - (Date.UTC(q.year, q.month - 1, q.day, q.hour, q.minute, q.second) - result);
  }
  return result;
}
var dayText = (date, tz) => calendarFormat("en-CA", {
  timeZone: tz,
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
}).format(date);
var days = /* @__PURE__ */ new Map();
function calendarDays(now, tz) {
  const today = dayText(now, tz);
  const key = tz + ";" + today;
  if (!days.has(key)) {
    if (days.size >= 8) days.clear();
    days.set(key, {
      today,
      tomorrow: dayText(localMidnight(now, 1, tz), tz),
      cutoff: localMidnight(now, 0, tz),
      first: localMidnight(now, -7, tz),
      last: localMidnight(now, 366, tz)
    });
  }
  return days.get(key);
}
var flag = (v) => ["true", "yes", "on", "1"].includes(String(v).trim().toLowerCase());
function normalizeEvents(data) {
  if (!Array.isArray(data)) throw Error("Invalid calendar response");
  const stamp = (v) => Date.parse(typeof v === "string" ? v : v?.dateTime);
  return data.map((event) => {
    const start = stamp(event.start), end = stamp(event.end);
    return {
      start,
      end,
      station: String(event.summary ?? "").trim().toLowerCase(),
      seconds: Math.round((end - start) / 1e3),
      manual: ["manual run", "run once"].includes(
        String(event.description ?? "").trim().toLowerCase()
      )
    };
  }).filter((event) => Number.isFinite(event.start) && event.end >= event.start).sort((a, b) => a.start - b.start);
}
var pools2 = /* @__PURE__ */ new WeakMap();
function calendarReader(hass, config) {
  const connection = hass.connection ?? hass;
  const calendar = config.calendar || config.entity;
  const loggingEntity = config.logging_entity;
  const attribute = config.logging_attribute || "logging_enabled";
  const key = JSON.stringify([calendar, loggingEntity, attribute]);
  let pool = pools2.get(connection);
  if (!pool) pools2.set(connection, pool = /* @__PURE__ */ new Map());
  if (pool.has(key)) return pool.get(key);
  const subscribers = /* @__PURE__ */ new Set(), views11 = /* @__PURE__ */ new Map();
  let interval, generation = 0, pending = false, readAt = null, lastContext, signature, events = [];
  const reader = {
    status: "loading",
    add(fn) {
      subscribers.add(fn);
      interval ??= setInterval(notify, 6e4);
    },
    remove(fn) {
      subscribers.delete(fn);
      if (subscribers.size) return;
      clearInterval(interval);
      interval = void 0;
      generation++;
      if (pool.get(key) === reader) pool.delete(key);
    },
    read(snapshot, now = Date.now()) {
      const current = snapshot.states?.[calendar];
      if (!current || ["unavailable", "unknown"].includes(current.state)) {
        generation++;
        pending = false;
        readAt = null;
        signature = void 0;
        events = [];
        views11.clear();
        reader.status = current ? "unavailable" : "missing";
        return;
      }
      const tz = snapshot.config?.time_zone || "UTC";
      const range = calendarDays(now, tz);
      const logging = flag(
        snapshot.states?.[loggingEntity]?.attributes?.[attribute]
      );
      const context = JSON.stringify([tz, range.today, logging]);
      const elapsed = now - readAt;
      if (lastContext === context && (pending || readAt !== null && elapsed < (reader.status === "error" ? 6e4 : 3e4)))
        return;
      const key2 = JSON.stringify([
        context,
        Object.keys(snapshot.states).filter((id) => id === calendar || id.includes("opensprinkler")).sort().map((id) => [id, snapshot.states[id]?.last_updated])
      ]);
      if (reader.status === "ready" && signature === key2 && elapsed < 9e5)
        return;
      signature = key2;
      lastContext = context;
      pending = true;
      readAt = now;
      reader.status = "loading";
      const token = ++generation;
      const query = new URLSearchParams({
        start: new Date(range.first).toISOString(),
        end: new Date(range.last).toISOString()
      });
      Promise.resolve().then(
        () => snapshot.callApi(
          "get",
          "calendars/" + encodeURIComponent(calendar) + "?" + query
        )
      ).then((data) => {
        if (token !== generation) return;
        events = normalizeEvents(data);
        reader.status = "ready";
      }).catch(() => {
        if (token !== generation) return;
        events = [];
        reader.status = "error";
      }).finally(() => {
        if (token !== generation) return;
        pending = false;
        views11.clear();
        notify();
      });
    },
    view(stations, now, tz, logging) {
      const aliases = [
        ...new Set(
          (Array.isArray(stations) ? stations : []).map((s) => String(s).trim().toLowerCase()).filter(Boolean)
        )
      ].sort();
      const range = calendarDays(now, tz);
      const key2 = JSON.stringify([aliases, range.cutoff, logging]);
      if (!views11.has(key2)) {
        const stationEvents = events.filter(
          (event) => aliases.includes(event.station)
        );
        const history = logging ? stationEvents.filter(
          (event) => event.start >= range.first && event.end <= range.cutoff && event.end - event.start >= 6e4
        ).reverse() : [];
        if (views11.size >= 32) views11.clear();
        views11.set(key2, { stationEvents, history });
      }
      const view2 = views11.get(key2);
      return {
        history: view2.history,
        next: view2.stationEvents.find((event) => event.start >= now),
        today: range.today,
        tomorrow: range.tomorrow
      };
    }
  };
  function notify() {
    for (const refresh2 of [...subscribers]) refresh2();
  }
  pool.set(key, reader);
  return reader;
}
function irrigationDuration(seconds) {
  const hours = Math.floor(seconds / 3600);
  const clock2 = [Math.floor(seconds / 60) % 60, seconds % 60].map((n) => String(n).padStart(2, "0")).join(":");
  return hours ? String(hours).padStart(2, "0") + ":" + clock2 : clock2;
}
function irrigationDate(ts, now, tz, locale) {
  const year = parts(ts, tz).year === parts(now, tz).year ? {} : { year: "numeric" };
  return calendarFormat(locale, {
    timeZone: tz,
    day: "numeric",
    month: "short",
    ...year
  }).format(ts);
}

// src/equipment.js
var views10 = /* @__PURE__ */ new WeakMap();
var more2 = { action: "more-info" };
var css3 = compactStyles + `
:host([hidden]),[hidden]{display:none!important}
ha-card.equipment{display:block;position:relative;padding:0;min-height:0}
.frame{padding:10px;display:grid;align-content:center;min-height:56px;box-sizing:border-box}
.preset-main{width:100%;min-width:0;min-height:44px;text-align:start}
.name{white-space:normal;overflow-wrap:anywhere;font-weight:var(--signature-font-weight-semibold,600)}
.state{font-size:var(--signature-secondary-font-size,13px);color:var(--secondary-text-color);white-space:pre-line}
.hue-tile{width:100%;position:relative;display:grid;justify-items:center;align-content:center;overflow:hidden;border-radius:var(--signature-card-border-radius,22px);box-sizing:border-box}
.hue-tile.light{min-height:88px;aspect-ratio:1;padding:4px;gap:2px;text-align:center}
.hue-tile.light ha-icon{--mdc-icon-size:22px}
.hue-tile .name{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.hue-tile.scene{height:112px;align-content:end;background-image:var(--palette);background-color:var(--surface);text-align:start}
.scene .name{width:100%;box-sizing:border-box;min-height:38px;padding:4px 8px;background:var(--surface);font-size:var(--signature-secondary-font-size,13px)}
.scene[aria-pressed=true]::after{content:'✓';position:absolute;inset-block-start:8px;inset-inline-end:8px;width:24px;height:24px;display:grid;place-items:center;border-radius:50%;background:#000b;color:#fff}
.badge-slot{position:absolute;inset-block-start:2px;inset-inline-start:2px;pointer-events:none}
.brightness{display:grid;align-content:start;height:104px;padding:0 10px 10px;gap:2px}
.brightness .preset-main{min-height:54px;display:flex;align-items:center;gap:10px}
.brightness output{margin-inline-start:auto;font-size:var(--signature-compact-value-font-size,20px)}
.brightness input{display:block;width:100%;min-height:36px;margin:0;accent-color:var(--accent)}
.group{padding:10px;display:grid;gap:8px}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;min-width:0}
.grid .hue-tile{border:1px solid var(--divider-color)}
.irrigation-next{display:flex;align-items:center;gap:10px}
.irrigation-next .reading{margin-inline-start:auto;display:grid;text-align:end;white-space:pre}
.irrigation-next .reading strong{font-size:var(--signature-compact-value-font-size,20px)}
.table-card{width:100%;border-spacing:0;font-size:var(--signature-secondary-font-size,13px)}
.table-card td{padding:8px 6px;border-top:1px solid var(--divider-color)}
.table-card td:last-child{text-align:end}
.table-card td:nth-child(3){overflow-wrap:anywhere}
.weekdays ha-card,ha-card.weekdays{display:flex;padding:12px;gap:6px;align-items:stretch}
ha-card.weekdays .identity{width:100%;min-width:100%;pointer-events:none}
ha-card.weekdays .subs{width:100%;display:flex;justify-content:space-between}
ha-card.weekdays .sub{flex:1 1 36px;min-height:44px}
@media(pointer:coarse){ha-card.weekdays .sub{min-width:44px}}
`;
function node6(tag, cls, parent) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (tag === "button") el.type = "button";
  parent?.append(el);
  return el;
}
function text6(el, value) {
  const next = String(value ?? "");
  if (el.textContent !== next) el.textContent = next;
}
function trans(hass, fr, en) {
  return String(hass.language ?? hass.locale?.language ?? "fr").startsWith("fr") ? fr : en;
}
function show(host, visible, view2) {
  if (visible && !view2.hidden) return;
  if (!visible && host.hidden && !view2.hidden) return;
  if (view2.hidden === !visible) return;
  view2.hidden = !visible;
  host.hidden = !visible;
  host.dispatchEvent(
    new CustomEvent("card-visibility-changed", {
      detail: { value: visible },
      bubbles: true,
      composed: true
    })
  );
}
function releaseReader(view2) {
  view2.reader?.remove(view2.refresh);
  view2.reader = void 0;
}
function disposeEquipment(root2) {
  const view2 = views10.get(root2);
  if (!view2) return;
  views10.delete(root2);
  releaseReader(view2);
  if (view2.delegated) disposeCompact(root2);
  for (const name of view2.routeEvents ?? [])
    window.removeEventListener(name, view2.refresh);
  show(root2.host, true, view2);
}
function getView(root2, kind) {
  let view2 = views10.get(root2);
  if (view2 && view2.kind === kind) return view2;
  disposeEquipment(root2);
  const style2 = node6("style");
  style2.textContent = css3;
  const card = node6("ha-card", "equipment");
  root2.replaceChildren(style2, card);
  view2 = { kind, card, root: root2 };
  views10.set(root2, view2);
  return view2;
}
function refreshBadge(view2, config, hass) {
  const ids = [
    ...new Set(
      [
        ...collectEntityIds(config),
        config.calendar,
        ...[
          ...Array.isArray(config.lights) ? config.lights : [],
          ...Array.isArray(config.scenes) ? config.scenes : []
        ].map((item) => asConfig(item).entity)
      ].filter(Boolean)
    )
  ];
  view2.badge ??= node6("span", "badge-slot", view2.card);
  const badge = makeAlertBadge(hass, config, ids);
  view2.badge.replaceChildren(...badge ? [badge] : []);
  applyAlertTint(view2.card, hass, config, ids);
}
function delegated(root2, config, hass, kind) {
  let view2 = views10.get(root2);
  if (view2?.kind !== kind) {
    disposeEquipment(root2);
    view2 = { kind, delegated: true, root: root2 };
    views10.set(root2, view2);
  }
  if (view2.raw !== config) {
    view2.raw = config;
    const configured = config.sub_buttons ?? config.sub_button;
    const entries = Array.isArray(configured) ? configured : [...configured?.main ?? [], ...configured?.bottom ?? []];
    const buttons = entries.flatMap((row) => row?.buttons ?? [row]).map(asConfig);
    if (kind === "animation" && !buttons.length && config.entity?.startsWith("switch."))
      buttons.push({ entity: config.entity, type: "switch" });
    if (kind === "animation") {
      view2.animations = buttons.map(
        (button2) => [
          "hue-animation-start",
          "hue-animation-stop",
          "hue-animation-disabled"
        ].includes(button2.css_class) ? button2.css_class : null
      );
      buttons.forEach((button2, index) => {
        if (view2.animations[index])
          buttons[index] = {
            ...button2,
            type: "switch",
            tap_action: button2.tap_action ?? { action: "none" }
          };
      });
    }
    view2.compact = {
      ...config,
      controls: "none",
      sub_buttons: buttons,
      show_icon: kind === "weekdays" ? false : config.show_icon,
      show_state: kind === "weekdays" ? false : config.show_state
    };
  }
  renderCompact(root2, view2.compact, hass);
  if (!view2.style?.isConnected || view2.style.parentNode !== root2) {
    view2.style = node6("style", "", root2);
    view2.style.textContent = css3;
  }
  root2.querySelector("ha-card")?.classList.add(kind);
  if (view2.animations)
    view2.animations.forEach((state, index) => {
      if (!state) return;
      const control = root2.querySelector(
        '[data-pin-index="' + (index + 1) + '"]'
      );
      if (!control) return;
      control.setAttribute(
        "aria-checked",
        String(state === "hue-animation-stop")
      );
      control.disabled = state === "hue-animation-disabled";
    });
}
function hueFlags(config, entity2) {
  let available3 = config.available == null ? true : flag(config.available), selected = flag(config.selected);
  if (config.status != null) {
    try {
      const data = typeof config.status === "string" ? JSON.parse(config.status) : config.status;
      available3 = flag(data?.available);
      selected = flag(data?.selected);
    } catch {
      available3 = selected = false;
    }
  }
  return {
    available: available3 && !!entity2 && entity2.state !== "unavailable" && (entity2.state !== "unknown" || String(config.entity).startsWith("scene.")),
    selected
  };
}
function huePalette(input) {
  const colors3 = (Array.isArray(input) ? input : String(input ?? "").split(",")).map((s) => String(s).trim());
  return colors3.length === 3 && colors3.every((s) => /^#[\da-f]{6}$/i.test(s)) ? "linear-gradient(115deg," + colors3.join(",") + ")" : "none";
}
function hueBrightness(entity2) {
  if (!entity2 || ["unknown", "unavailable"].includes(entity2.state)) return null;
  if (entity2.state === "off") return 0;
  const v = entity2.attributes.brightness;
  return typeof v === "number" && Number.isFinite(v) ? Math.round(Math.max(0, Math.min(255, v)) * 100 / 255) : null;
}
function brightnessAction(id, value) {
  const percent = Number(value);
  if (!/^light\.[a-z0-9_]+$/.test(id) || !Number.isInteger(percent) || percent < 0 || percent > 100)
    return;
  const target = { entity_id: id };
  return percent === 0 ? { action: "perform-action", perform_action: "light.turn_off", target } : {
    action: "perform-action",
    perform_action: "light.turn_on",
    data: { brightness_pct: percent },
    target
  };
}
function tile(parent, mode, idx) {
  const button2 = node6("button", "hue-tile " + mode, parent);
  if (idx) button2.dataset.pinIndex = String(idx);
  const icon = mode === "light" ? createIcon("mdi:lightbulb") : null;
  if (icon) button2.append(icon);
  const name = node6("span", "name", button2);
  const state = mode === "light" ? node6("span", "state", button2) : null;
  return { button: button2, name, state, icon, mode };
}
function updateTile(v, host, config, hass) {
  const entity2 = hass.states?.[config.entity], { available: available3, selected } = hueFlags(config, entity2);
  const name = config.name ?? entity2?.attributes?.friendly_name ?? config.entity ?? "";
  text6(v.name, name);
  v.button.disabled = !available3;
  v.button.setAttribute("aria-label", name);
  let tap;
  if (v.mode === "scene") {
    v.button.style.setProperty("--palette", huePalette(config.palette));
    v.button.setAttribute("aria-pressed", String(selected));
    tap = config.entity?.startsWith("scene.") ? {
      action: "perform-action",
      perform_action: "scene.turn_on",
      target: { entity_id: config.entity }
    } : more2;
  } else {
    text6(v.state, formatState(hass, config.entity));
    const color = entity2?.attributes?.rgb_color;
    v.icon.icon = config.icon || entity2?.attributes?.icon || "mdi:lightbulb";
    v.icon.style.color = entity2?.state === "on" && Array.isArray(color) && color.length === 3 && color.every((n) => Number.isFinite(n) && n >= 0 && n <= 255) ? "rgb(" + color.join(",") + ")" : "";
    v.button.setAttribute("aria-pressed", String(entity2?.state === "on"));
    tap = config.entity?.startsWith("light.") ? { action: "toggle" } : more2;
  }
  bindActions(v.button, hass, host, config.entity, {
    ...config,
    tap_action: config.tap_action ?? tap
  });
}
function brightness(parent, host) {
  const wrap = node6("div", "brightness", parent), button2 = node6("button", "preset-main", wrap);
  const icon = createIcon("mdi:brightness-6");
  button2.append(icon);
  const name = node6("span", "name", button2), out = node6("output", "", button2), input = node6("input", "", wrap);
  input.type = "range";
  input.min = "0";
  input.max = "100";
  input.step = "1";
  input.dataset.pinIndex = "1";
  const view2 = { wrap, button: button2, name, out, input };
  input.addEventListener("pointerdown", () => {
    view2.dragging = true;
  });
  input.addEventListener("pointercancel", () => {
    view2.dragging = false;
    updateBrightness(view2, host, view2.config, view2.hass);
  });
  input.addEventListener("input", () => {
    text6(out, input.value + " %");
  });
  input.addEventListener("change", () => {
    view2.dragging = false;
    const action2 = brightnessAction(view2.config.entity, input.value);
    if (!input.disabled && action2)
      runAction(view2.hass, host, view2.config.entity, action2, input);
  });
  input.addEventListener("pointerup", () => {
    view2.dragging = false;
  });
  input.addEventListener("blur", () => {
    view2.dragging = false;
  });
  return view2;
}
function updateBrightness(v, host, config, hass) {
  v.hass = hass;
  v.config = config;
  const entity2 = hass.states?.[config.entity], value = hueBrightness(entity2), { available: available3 } = hueFlags(config, entity2);
  const modes = entity2?.attributes?.supported_color_modes;
  v.input.disabled = !available3 || !String(config.entity).startsWith("light.") || Array.isArray(modes) && modes.length > 0 && modes.every((mode) => mode === "onoff" || mode === "unknown");
  v.wrap.style.setProperty("--accent", resolveAccent(config.color));
  const name = config.name ?? entity2?.attributes?.friendly_name ?? config.entity ?? "";
  text6(v.name, name);
  if (!v.dragging) {
    v.input.value = String(value ?? 0);
    text6(v.out, value == null ? "—" : value + " %");
  }
  v.input.setAttribute(
    "aria-label",
    trans(hass, "Luminosité", "Brightness") + " · " + name
  );
  bindActions(v.button, hass, host, config.entity, {
    ...config,
    tap_action: config.tap_action ?? more2
  });
}
function asConfig(value) {
  return typeof value === "string" ? { entity: value } : value ?? {};
}
function updateGroup(v, config, hass) {
  const host = v.root.host;
  if (!v.group) {
    v.group = node6("div", "group", v.card);
    v.cells = /* @__PURE__ */ new Map();
  }
  if (config.entity) {
    v.brightness ??= brightness(v.group, host);
    v.group.prepend(v.brightness.wrap);
    updateBrightness(v.brightness, host, config, hass);
  } else if (v.brightness) {
    v.brightness.wrap.remove();
    v.brightness = void 0;
  }
  let index = config.entity ? 1 : 0;
  for (const [key, mode] of [
    ["lights", "light"],
    ["scenes", "scene"]
  ]) {
    const items = Array.isArray(config[key]) ? config[key].map(asConfig) : [];
    if (!v[key]) v[key] = node6("div", "grid", v.group);
    const grid = v[key];
    grid.hidden = !items.length;
    items.forEach((item, i) => {
      const id = key + i;
      let cell = v.cells.get(id);
      if (!cell) {
        cell = tile(grid, mode, ++index);
        v.cells.set(id, cell);
      } else cell.button.dataset.pinIndex = String(++index);
      cell.button.hidden = !matchesVisibility(
        hass,
        item.visibility,
        item.entity
      );
      updateTile(cell, host, item, hass);
    });
    for (const [id, cell] of v.cells)
      if (id.startsWith(key) && Number(id.slice(key.length)) >= items.length) {
        cell.button.remove();
        v.cells.delete(id);
      }
  }
}
function renderHue(root2, config, hass) {
  const mode = config.mode || "light";
  if (mode === "animation") {
    delegated(root2, config, hass, "animation");
    return;
  }
  const v = getView(root2, "hue-" + mode), host = root2.host;
  if (mode === "brightness") {
    v.control ??= brightness(v.card, host);
    updateBrightness(v.control, host, config, hass);
  } else if (mode === "popup") updateGroup(v, config, hass);
  else {
    v.tile ??= tile(v.card, mode === "scene" ? "scene" : "light");
    updateTile(v.tile, host, config, hass);
  }
  refreshBadge(v, config, hass);
}
function routeVisible(v, config) {
  const host = v.root.host;
  if (!config.popup || host.editMode || host.preview) return true;
  return window.location.hash === config.popup;
}
function observeRoute(v, config) {
  if (!!config.popup === !!v.routeEvents) return;
  const names = ["hashchange", "popstate", "location-changed"];
  if (config.popup) {
    for (const name of names) window.addEventListener(name, v.refresh);
    v.routeEvents = names;
  } else {
    for (const name of v.routeEvents)
      window.removeEventListener(name, v.refresh);
    v.routeEvents = void 0;
  }
}
function time(t, tz, locale) {
  return calendarFormat(locale, {
    timeZone: tz,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).format(t);
}
function displayIrrigation(v, role, config, hass, reader) {
  const now = Date.now(), tz = hass.config?.time_zone || "UTC", locale = hass.language ?? hass.locale?.language ?? "fr";
  const logging = flag(
    hass.states?.[config.logging_entity]?.attributes?.[config.logging_attribute || "logging_enabled"]
  );
  const { next, history, today, tomorrow } = reader.view(
    config.stations,
    now,
    tz,
    logging
  );
  const status = reader.status, ready = status === "ready";
  if (role === "history") {
    if (v.data !== history || v.locale !== locale || v.tz !== tz) {
      v.table ??= node6("table", "table-card", v.card);
      v.table.setAttribute(
        "aria-label",
        trans(hass, "Historique des arrosages", "Irrigation history")
      );
      const body = node6("tbody");
      for (const row of history) {
        const tr = node6("tr", "", body);
        for (const str of [
          irrigationDate(row.start, now, tz, locale),
          time(row.start, tz, locale),
          row.manual ? trans(hass, "Manuel / commande HA", "Manual / HA command") : trans(hass, "Programme automatique", "Scheduled program"),
          irrigationDuration(row.seconds)
        ])
          text6(node6("td", "", tr), str);
      }
      v.table.replaceChildren(body);
      v.data = history;
      v.locale = locale;
      v.tz = tz;
    }
  } else {
    if (!v.button) {
      v.button = node6("button", "preset-main frame", v.card);
      if (role === "next") {
        v.button.classList.add("irrigation-next");
        v.icon = createIcon("mdi:calendar-clock");
        v.button.append(v.icon);
      }
      v.title = node6("span", "name", v.button);
      v.reading = node6("span", "reading", v.button);
      v.sub = node6("span", "state", v.reading);
      v.value = node6("strong", "", v.reading);
    }
    const calendar = config.calendar || config.entity;
    bindActions(v.button, hass, v.root.host, calendar, {
      ...config,
      tap_action: config.tap_action ?? (calendar ? more2 : { action: "none" })
    });
    if (role === "next") {
      text6(
        v.title,
        config.name ?? trans(hass, "Prochain arrosage prévu", "Next irrigation")
      );
      const day = ready && next ? dayText(next.start, tz) : null;
      text6(
        v.sub,
        day === null ? "" : day === today ? trans(hass, "Aujourd’hui", "Today") : day === tomorrow ? trans(hass, "Demain", "Tomorrow") : irrigationDate(next.start, now, tz, locale)
      );
      text6(
        v.value,
        ready ? next ? time(next.start, tz, locale) : trans(hass, "Aucun prévu", "None scheduled") : status === "loading" ? trans(hass, "Chargement…", "Loading…") : trans(hass, "Indisponible", "Unavailable")
      );
    } else {
      const title = ready ? logging ? trans(
        hass,
        "Aucun arrosage sur les 7 derniers jours",
        "No irrigation in the last 7 days"
      ) : trans(hass, "Journalisation désactivée", "Logging disabled") : status === "loading" ? trans(hass, "Chargement de l’historique…", "Loading history…") : status === "missing" ? trans(hass, "Calendrier introuvable", "Calendar not found") : trans(hass, "Calendrier indisponible", "Calendar unavailable");
      const detail = ready ? logging ? trans(
        hass,
        "Les commandes manuelles apparaissent le lendemain",
        "Manual commands appear the following day"
      ) : trans(
        hass,
        "Activer les logs dans OpenSprinkler",
        "Enable logging in OpenSprinkler"
      ) : status === "loading" ? trans(hass, "Lecture du calendrier", "Reading calendar") : status === "missing" ? calendar : trans(
        hass,
        "Historique temporairement indisponible",
        "History temporarily unavailable"
      );
      text6(v.title, config.name ?? title);
      text6(v.sub, detail);
      text6(v.value, "");
    }
  }
  show(
    v.root.host,
    role === "history" ? ready && !!history.length : role === "empty" ? !ready || !history.length : true,
    v
  );
  refreshBadge(v, config, hass);
}
function renderIrrigation(root2, config, hass) {
  const role = config.role || "next";
  if (role === "weekdays") {
    delegated(root2, config, hass, "weekdays");
    return;
  }
  const v = getView(root2, "irrigation-" + role);
  v.hass = hass;
  v.config = config;
  v.refresh ??= () => {
    if (root2.host.isConnected && views10.get(root2) === v)
      renderIrrigation(root2, v.config, root2.host.hass ?? v.hass);
  };
  observeRoute(v, config);
  if (!routeVisible(v, config)) {
    releaseReader(v);
    show(root2.host, false, v);
    return;
  }
  const next = calendarReader(hass, config);
  if (v.reader !== next) {
    releaseReader(v);
    v.reader = next;
    next.add(v.refresh);
  }
  v.reader.read(hass);
  displayIrrigation(v, role, config, hass, v.reader);
}

// src/pin-keypad.js
var createPinKeypad = ({
  root: root2,
  lang,
  available: available3 = () => true,
  onSubmit,
  onDismiss = () => {
  }
}) => {
  const fr = lang.startsWith("fr");
  const title = fr ? "Code requis" : "PIN required";
  const label2 = fr ? "Code PIN" : "PIN";
  const submitLabel = fr ? "Valider" : "Confirm";
  const showLabel = fr ? "Afficher le code" : "Show PIN";
  const dialog = document.createElement("dialog");
  dialog.className = "signature-pin-dialog";
  dialog.setAttribute("aria-label", title);
  dialog.innerHTML = '<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => '<button type="button" data-digit="' + digit + '">' + digit + "</button>").join("") + '<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';
  const form = dialog.querySelector("form"), input = dialog.querySelector("input");
  const error = dialog.querySelector(".signature-pin-error");
  const reveal = dialog.querySelector("[data-reveal]"), clear = dialog.querySelector("[data-clear]");
  const digits = [...dialog.querySelectorAll("[data-digit]")];
  const submit = dialog.querySelector('button[type="submit"]');
  dialog.querySelector("h2").textContent = title;
  input.setAttribute("aria-label", label2);
  input.placeholder = label2;
  dialog.querySelector("[data-close]").setAttribute("aria-label", fr ? "Annuler" : "Cancel");
  clear.setAttribute("aria-label", fr ? "Effacer le code" : "Clear PIN");
  reveal.setAttribute("aria-label", showLabel);
  submit.setAttribute("aria-label", submitLabel);
  input.inputMode = "none";
  input.readOnly = true;
  let pending = false, locked = false, closed = false;
  const valid = () => /^[0-9]+$/.test(input.value);
  const sync = () => {
    input.disabled = reveal.disabled = pending || locked;
    digits.forEach((button2) => {
      button2.disabled = pending || locked;
    });
    clear.disabled = pending || locked || !input.value;
    submit.disabled = pending || locked || !valid();
  };
  const mask = () => {
    input.type = "password";
    reveal.setAttribute("aria-pressed", "false");
    reveal.setAttribute("aria-label", showLabel);
  };
  const dismiss = () => {
    if (closed) return;
    closed = true;
    input.value = "";
    mask();
    if (dialog.open) dialog.close();
    dialog.remove();
    onDismiss();
  };
  const enter = (digit) => {
    if (!pending && !locked && !closed) {
      input.value += digit;
      sync();
      input.focus();
    }
  };
  digits.forEach((button2) => button2.addEventListener("click", () => enter(button2.dataset.digit)));
  clear.addEventListener("click", () => {
    input.value = "";
    sync();
    input.focus();
  });
  input.addEventListener("input", sync);
  reveal.addEventListener("click", () => {
    const visible = input.type === "password";
    input.type = visible ? "text" : "password";
    reveal.setAttribute("aria-pressed", String(visible));
    reveal.setAttribute("aria-label", visible ? fr ? "Masquer le code" : "Hide PIN" : showLabel);
    input.focus();
  });
  dialog.addEventListener("keydown", (event) => {
    if (pending || locked || event.ctrlKey || event.metaKey || event.altKey) return;
    if (/^[0-9]$/.test(event.key)) {
      event.preventDefault();
      enter(event.key);
    } else if (["Backspace", "Delete"].includes(event.key)) {
      event.preventDefault();
      input.value = event.key === "Delete" ? "" : input.value.slice(0, -1);
      sync();
    } else if (event.key === "Enter" && event.target === input) {
      event.preventDefault();
      if (!submit.disabled) form.requestSubmit();
    }
  });
  dialog.querySelector("[data-close]").addEventListener("click", dismiss);
  const onBackdrop = (event) => {
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    return event.target === dialog && (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom);
  };
  let backdropPress = false;
  dialog.addEventListener("pointerdown", (event) => {
    backdropPress = onBackdrop(event);
  });
  dialog.addEventListener("pointercancel", () => {
    backdropPress = false;
  });
  dialog.addEventListener("click", (event) => {
    const dismissBackdrop = backdropPress && onBackdrop(event);
    backdropPress = false;
    if (!dismissBackdrop) return;
    event.preventDefault();
    event.stopPropagation();
    dismiss();
  });
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    dismiss();
  });
  dialog.addEventListener("close", dismiss);
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (closed || pending || locked || !valid() || !form.reportValidity()) return;
    if (!available3()) {
      input.value = "";
      error.textContent = fr ? "Cette commande n’est plus disponible." : "This control is no longer available.";
      error.hidden = false;
      locked = true;
      sync();
      return;
    }
    pending = true;
    error.hidden = true;
    const code = input.value;
    input.value = "";
    mask();
    sync();
    try {
      const message = await onSubmit(code);
      if (closed) return;
      if (message) {
        error.textContent = message;
        error.hidden = false;
      } else dismiss();
    } catch (_) {
      if (closed) return;
      error.textContent = fr ? "La commande a échoué. Réessayez." : "Action failed. Try again.";
      error.hidden = false;
    } finally {
      pending = false;
      if (!closed) {
        sync();
        input.focus();
      }
    }
  });
  sync();
  root2.append(dialog);
  try {
    dialog.showModal();
    input.focus();
  } catch (_) {
    dismiss();
  }
  return { dialog, dismiss };
};
var keypadStyle = `
.signature-pin-dialog {
  box-sizing: border-box;
  position: fixed;
  inset: 0;
  margin: auto;
  width: min(420px, calc(100vw - 24px));
  max-height: calc(100dvh - 24px);
  overflow: auto;
  padding: 24px;
  color: var(--primary-text-color, #212121);
  background: var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)));
  border: 1px solid var(--signature-card-border-color, var(--divider-color, #ddd));
  border-radius: calc(var(--signature-card-border-radius, 22px) + 10px);
  box-shadow: var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 8px 32px rgb(0 0 0 / .2)));
  font-family: var(--signature-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
}
.signature-pin-dialog::backdrop { background: rgb(0 0 0 / .45); }
.signature-pin-dialog form { display: grid; gap: 24px; margin: 0; }
.signature-pin-header { display: flex; align-items: center; gap: 8px; }
.signature-pin-dialog h2 {
  margin: 0;
  font-size: var(--signature-title-font-size, 22px);
  font-weight: var(--signature-font-weight-semibold, 600);
  line-height: 1.3;
}
.signature-pin-dialog button {
  display: inline-grid;
  place-items: center;
  box-sizing: border-box;
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
.signature-pin-dialog button:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 2px; }
.signature-pin-dialog button:disabled { opacity: .4; cursor: default; }
.signature-pin-header button { font-size: 32px; flex: 0 0 44px; }
.signature-pin-field {
  display: flex;
  align-items: center;
  min-height: 68px;
  padding: 0 12px 0 16px;
  background: var(--signature-control-background, var(--secondary-background-color, #f3f3f3));
  border-radius: 4px 4px 0 0;
  border-bottom: 1px solid var(--secondary-text-color, #777);
}
.signature-pin-field:focus-within { border-bottom-color: var(--primary-color, #03a9f4); }
.signature-pin-dialog input {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  height: 64px;
  padding: 0;
  font: inherit;
  font-size: 20px;
  color: var(--primary-text-color, #212121);
  background: transparent;
  border: 0;
  outline: 0;
}
.signature-pin-dialog input[readonly] { caret-color: transparent; }
.signature-pin-dialog input::placeholder { color: var(--secondary-text-color, #777); opacity: 1; }
.signature-pin-field button { color: var(--secondary-text-color, #777); flex: 0 0 44px; }
.signature-pin-field svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 2; }
.signature-pin-slash { display: none; }
[data-reveal][aria-pressed="true"] .signature-pin-slash { display: initial; }
.signature-pin-keypad {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px 16px;
  justify-items: center;
  justify-self: center;
  width: 100%;
  max-width: 320px;
  padding: 8px 0;
}
.signature-pin-keypad button {
  width: clamp(52px, 18vw, 72px);
  height: clamp(52px, 18vw, 72px);
  background: var(--signature-control-background, var(--secondary-background-color, #f3f3f3));
  font-size: 30px;
  font-weight: 500;
  user-select: none;
}
.signature-pin-keypad button:active:not(:disabled) { filter: brightness(.92); }
.signature-pin-keypad button[type="submit"] {
  background: color-mix(in srgb, var(--success-color, #43a047) 18%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff))));
  color: var(--success-color, #43a047);
}
.signature-pin-error { margin: 0; color: var(--error-color, #db4437); font-size: var(--signature-secondary-font-size, 13px); line-height: 1.3; }
.signature-pin-error[hidden] { display: none; }
`;

// src/pin.js
var runtimes = /* @__PURE__ */ new WeakMap();
var actionEvents = ["hass-action", "hass-more-info"];
function requiresPin(options, userId, index) {
  if (!options || options.enabled === false) return false;
  if (Array.isArray(options.users) && options.users.length && userId && !options.users.includes(userId)) return false;
  if (options.scope !== "sub_buttons") return true;
  return index > 0 && (!Array.isArray(options.sub_buttons) || !options.sub_buttons.length || options.sub_buttons.some((number) => String(number) === String(index)));
}
function controlContext(host, target) {
  let index = 0;
  let available3 = true;
  for (let node7 = target; node7; node7 = node7.parentNode ?? node7.host) {
    if (!index && node7.dataset?.pinIndex) index = Number(node7.dataset.pinIndex) || 0;
    if (node7.hidden || node7.disabled || node7.getAttribute?.("aria-disabled") === "true") available3 = false;
    if (node7 === host) return { index, available: available3 && host.isConnected };
  }
  return { index: 0, available: false };
}
var themeTokens = [...new Set([...keypadStyle.matchAll(/var\((--[\w-]+)/g)].map((match) => match[1]))];
function dialogContainer(host) {
  const wrapper = document.createElement("div");
  wrapper.style.display = "contents";
  const theme = getComputedStyle(host);
  for (const token of themeTokens) wrapper.style.setProperty(token, theme.getPropertyValue(token));
  const root2 = wrapper.attachShadow({ mode: "open" });
  const style2 = document.createElement("style");
  style2.textContent = keypadStyle;
  root2.append(style2);
  host.ownerDocument.body.append(wrapper);
  return { root: root2, wrapper };
}
function request(runtime, origin, execute) {
  const { host, options, user } = runtime;
  const { index, available: available3 } = controlContext(host, origin);
  if (!available3) return;
  if (!requiresPin(options, user, index)) return execute();
  if (runtime.pending) return;
  const { root: root2, wrapper } = dialogContainer(host);
  const language = runtime.hass.language || runtime.hass.locale?.language || "en";
  const french = language.startsWith("fr");
  const expected = options.code_hash ?? (/^[0-9]+$/.test(String(options.code ?? "")) ? hashPin(String(options.code)) : null);
  const ticket = {};
  runtime.pending = ticket;
  return new Promise((resolve, reject) => {
    const current = () => {
      const currentTarget = controlContext(host, origin);
      return runtimes.get(host) === runtime && runtime.pending === ticket && currentTarget.available && currentTarget.index === index && (!host.hass || host.hass.user?.id === user && host.hass.connection === runtime.connection);
    };
    const close = () => {
      if (runtime.pending === ticket) runtime.pending = void 0;
      wrapper.remove();
      resolve();
    };
    const keypad = createPinKeypad({
      root: root2,
      lang: language,
      available: current,
      onDismiss: close,
      onSubmit: (code) => {
        if (typeof expected !== "string" || !/^[a-f0-9]{64}$/i.test(expected)) {
          return french ? "Configurez un code PIN dans les réglages de la carte." : "Configure a PIN in the card settings.";
        }
        if (hashPin(code) !== expected.toLowerCase()) return french ? "Code incorrect. Réessayez." : "Incorrect PIN. Try again.";
        if (!current()) return french ? "Commande expirée." : "Action expired.";
        try {
          resolve(execute());
        } catch (error) {
          reject(error);
        }
        return void 0;
      }
    });
    ticket.dismiss = keypad.dismiss;
  });
}
function disposePin(host) {
  const runtime = runtimes.get(host);
  if (!runtime) return;
  runtimes.delete(host);
  runtime.pending?.dismiss();
  for (const type of actionEvents) host.removeEventListener(type, runtime.intercept, true);
}
function installPin(host, config, hass) {
  const options = config.pin ?? config.signature_pin;
  const previous = runtimes.get(host);
  if (previous && previous.config === config && previous.user === hass.user?.id && previous.connection === hass.connection) {
    previous.hass = hass;
    return;
  }
  disposePin(host);
  if (!options || options.enabled === false) return;
  const authorized = /* @__PURE__ */ new WeakSet();
  const runtime = { host, options, config, hass, user: hass.user?.id, connection: hass.connection };
  runtime.intercept = (event) => {
    if (authorized.delete(event)) return;
    const origin = event.composedPath()[0];
    const { index } = controlContext(host, origin);
    if (!requiresPin(options, runtime.user, index)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (runtime.pending) return;
    const detail = structuredClone(event.detail);
    if (detail && typeof detail === "object") {
      for (const symbol of Object.getOwnPropertySymbols(event.detail)) detail[symbol] = event.detail[symbol];
    }
    request(runtime, origin, () => {
      const replay = new CustomEvent(event.type, { detail, bubbles: true, composed: true, cancelable: true });
      authorized.add(replay);
      origin.dispatchEvent(replay);
    });
  };
  runtimes.set(host, runtime);
  for (const type of actionEvents) host.addEventListener(type, runtime.intercept, true);
}

// src/reactions-session.js
var sent = /* @__PURE__ */ Symbol("signature-reaction-dispatched");
var isTemplate = (value) => /\{[\{%#]/.test(value);
function createReactionsSession(connection, user, rules, win, onDispose) {
  const window2 = win;
  const Date2 = win.Date;
  const setTimeout2 = win.setTimeout.bind(win);
  const clearTimeout2 = win.clearTimeout.bind(win);
  const owners = /* @__PURE__ */ new Set(), entries = [], idleEntries = [], subscriptions = /* @__PURE__ */ new Map(), renders = /* @__PURE__ */ new Set();
  const seconds = (value) => {
    const n = Number(value);
    return Number.isFinite(n) && n > 0 ? Math.min(n, 86400) * 1e3 : 0;
  };
  const path = () => window2.location.pathname + window2.location.search + window2.location.hash;
  const truth = (value) => value === true || value === 1 || ["true", "on", "yes", "1"].includes(String(value).trim().toLowerCase());
  const signal = (value) => typeof value === "string" ? value.trim() || null : Number.isFinite(value) ? value : null;
  const match = (actual, expected) => !expected || Object.entries(expected).every(
    ([key, value]) => value && typeof value === "object" && !Array.isArray(value) ? match(actual?.[key], value) : JSON.stringify(actual?.[key]) === JSON.stringify(value)
  );
  const eventOptions = { capture: true, passive: true };
  let disposed = false, cleanup, lastActivity = Date2.now(), suspension = false, activeReturn, activeOwner, idleNeedsRearm = false;
  const isLive = (owner) => {
    const host = owner.host;
    const currentHass = host.hass ?? owner.hass;
    const current = host._config ?? owner.config;
    return host.isConnected && !host.editMode && !host.preview && currentHass?.connection === connection && currentHass?.user?.id === user && !!currentHass?.user?.is_admin === owner.admin && current?.reactions === owner.options;
  };
  const live = () => {
    if (activeOwner && isLive(activeOwner)) return activeOwner;
    activeOwner = void 0;
    for (const owner of owners)
      if (isLive(owner)) {
        activeOwner = owner;
        break;
      }
    return activeOwner;
  };
  const ready = () => !disposed && !suspension && connection.connected !== false && !!live();
  const warn = (entry, message) => {
    if (entry.warning === message) return;
    entry.warning = message;
    win.console.warn(
      "Signature Reactions [règle " + entry.number + "]: " + message
    );
  };
  const stopSubscription = (unsubscribe) => {
    if (unsubscribe) {
      try {
        Promise.resolve(unsubscribe()).catch(() => {
        });
      } catch {
      }
    }
  };
  const cancel = (entry) => {
    clearTimeout2(entry.delayTimer);
    entry.delayTimer = void 0;
    entry.generation++;
    for (const render2 of [...renders])
      if (render2.entry === entry) render2.cancel();
  };
  const subscribe = (key, message, callback) => {
    let sub = subscriptions.get(key);
    if (!sub) {
      sub = { active: true, callbacks: /* @__PURE__ */ new Set([callback]) };
      subscriptions.set(key, sub);
      Promise.resolve(
        connection.subscribeMessage((value) => {
          if (sub.active && !disposed)
            for (const fn of sub.callbacks) fn(value);
        }, message)
      ).then((unsubscribe) => {
        if (sub.active) sub.unsubscribe = unsubscribe;
        else stopSubscription(unsubscribe);
      }).catch(() => {
        if (!sub.active || disposed) return;
        for (const entry of entries)
          if (entry.subscription === key)
            warn(
              entry,
              "abonnement refusé ou indisponible ; vérifier la configuration et les droits."
            );
      });
    }
    sub.callbacks.add(callback);
  };
  const dispatched = (event) => {
    if (!event.defaultPrevented) event.detail?.[sent]?.();
  };
  const dispatch = (action2, afterDispatch) => {
    const owner = live();
    if (!ready() || !owner || !action2?.action || action2.action === "none")
      return;
    if (action2.action === "navigate" && !navigatePath(action2.navigation_path))
      return;
    const detail = {
      action: "tap",
      config: { entity: owner.config.entity, tap_action: action2 }
    };
    if (afterDispatch) detail[sent] = afterDispatch;
    owner.host.dispatchEvent(
      new CustomEvent("hass-action", {
        bubbles: true,
        composed: true,
        cancelable: true,
        detail
      })
    );
  };
  const hasTemplate2 = (value) => typeof value === "string" ? isTemplate(value) : value && typeof value === "object" && Object.values(value).some(hasTemplate2);
  const resolveAction = async (entry, config, generation, templated) => {
    if (!templated) return config;
    let failed = false;
    const data = entry.data;
    const visit = async (value) => {
      if (Array.isArray(value)) return Promise.all(value.map(visit));
      if (value && typeof value === "object")
        return Object.fromEntries(
          await Promise.all(
            Object.entries(value).map(async ([key, item]) => [
              key,
              await visit(item)
            ])
          )
        );
      if (typeof value !== "string" || !isTemplate(value)) return value;
      return new Promise((resolve) => {
        const render2 = { active: true, entry };
        renders.add(render2);
        const finish = (result) => {
          if (!render2.active) return;
          render2.active = false;
          clearTimeout2(render2.timer);
          renders.delete(render2);
          stopSubscription(render2.unsubscribe);
          resolve(result);
        };
        render2.cancel = () => {
          failed = true;
          finish(void 0);
        };
        render2.timer = setTimeout2(render2.cancel, 1e4);
        Promise.resolve(
          connection.subscribeMessage(
            (message) => {
              if (message?.error || !ready() || generation !== entry.generation)
                render2.cancel();
              else finish(message?.result);
            },
            {
              type: "render_template",
              template: value,
              variables: { event: { data }, user_id: user },
              report_errors: true
            }
          )
        ).then((unsubscribe) => {
          if (render2.active) render2.unsubscribe = unsubscribe;
          else stopSubscription(unsubscribe);
        }).catch(render2.cancel);
      });
    };
    const action2 = await visit(config);
    if (failed) {
      if (ready() && generation === entry.generation)
        warn(
          entry,
          "paramètre Jinja invalide ou indisponible ; action annulée."
        );
      return null;
    }
    return action2;
  };
  const stopReturn = () => {
    if (!activeReturn) return;
    clearTimeout2(activeReturn.timer);
    activeReturn = null;
  };
  const scheduleIdle = () => {
    for (const entry of idleEntries) {
      if (activeReturn) {
        clearTimeout2(entry.idleTimer);
        entry.idleTimer = void 0;
      }
      if (!entry.idleTimer && !entry.idleFired && !activeReturn && !disposed)
        entry.idleTimer = setTimeout2(
          () => {
            entry.idleTimer = void 0;
            if (Date2.now() < lastActivity + entry.idleAfter) {
              scheduleIdle();
              return;
            }
            if (ready()) {
              entry.idleFired = true;
              idleNeedsRearm = true;
              fire(entry, {});
            }
          },
          Math.max(0, lastActivity + entry.idleAfter - Date2.now())
        );
    }
  };
  const returnNow = () => {
    const saved = activeReturn;
    if (!saved || !ready()) return;
    stopReturn();
    if (!saved.expected || path() === saved.expected) dispatch(saved.action);
    lastActivity = Date2.now();
    scheduleIdle();
  };
  const navigatePath = (value) => {
    if (typeof value !== "string" || !value || !/^(\/|\?|#)/.test(value) || value.startsWith("//"))
      return null;
    try {
      const url = new URL(value, window2.location.href);
      return url.origin === window2.location.origin ? url.pathname + url.search + url.hash : null;
    } catch {
      return null;
    }
  };
  const run = async (entry) => {
    if (!ready()) return;
    const { rule } = entry;
    const generation = entry.generation;
    const action2 = await resolveAction(
      entry,
      rule.action,
      generation,
      entry.actionTemplate
    );
    const returning = entry.returnAfter || rule.return_on_false;
    const customReturn = returning && (rule.return_mode === "action" || !!rule.return_action);
    const explicitReturn = customReturn ? await resolveAction(
      entry,
      rule.return_action,
      generation,
      entry.returnTemplate
    ) : null;
    if (!ready() || generation !== entry.generation || !action2 || customReturn && !explicitReturn)
      return;
    const target = action2.action === "navigate" ? navigatePath(action2.navigation_path) : null;
    if (action2.action === "navigate" && !target) {
      warn(entry, "destination interne invalide.");
      return;
    }
    const origin = returning ? activeReturn?.entry === entry ? activeReturn.origin : path() : void 0;
    const duration2 = entry.returnAfter;
    if (!returning) {
      dispatch(action2);
      lastActivity = Date2.now();
      scheduleIdle();
      return;
    }
    let acknowledged = false;
    dispatch(action2, () => {
      if (acknowledged || !ready() || generation !== entry.generation) return;
      acknowledged = true;
      if (!target && !customReturn) {
        warn(entry, "le retour précédent nécessite une action de navigation.");
        return;
      }
      const returnAction = customReturn ? explicitReturn : {
        action: "navigate",
        navigation_path: origin,
        navigation_replace: true
      };
      stopReturn();
      activeReturn = {
        entry,
        origin,
        expected: target,
        action: returnAction,
        deadline: duration2 ? Date2.now() + duration2 : 0
      };
      if (duration2) activeReturn.timer = setTimeout2(returnNow, duration2);
      lastActivity = Date2.now();
      scheduleIdle();
    });
  };
  const fire = (entry, data) => {
    if (!ready()) return;
    cancel(entry);
    entry.data = data;
    const generation = entry.generation;
    const delay = entry.delay;
    if (delay)
      entry.delayTimer = setTimeout2(() => {
        if (entry.generation === generation) run(entry);
      }, delay);
    else run(entry);
  };
  const templateResult = (entry, message) => {
    if (message?.error) {
      cancel(entry);
      entry.seeded = false;
      entry.initial = false;
      warn(entry, "template invalide ; aucune action exécutée.");
      return;
    }
    const current = entry.onChange ? signal(message?.result) : truth(message?.result);
    const active = current !== null && current !== false;
    const previous = entry.value, seeded = entry.seeded;
    const initial = entry.initial !== false;
    entry.initial = false;
    if (active || !entry.onChange) entry.value = current;
    entry.seeded = true;
    if (!ready()) return;
    if (active && (seeded ? current !== previous : initial && entry.rule.fire_on_load === true))
      fire(entry, {});
    if (!active) {
      cancel(entry);
      if (entry.rule.return_on_false && activeReturn?.entry === entry)
        returnNow();
    }
  };
  const handleRoute = () => {
    if (!ready()) return;
    if (activeReturn?.expected && path() !== activeReturn.expected) {
      stopReturn();
      lastActivity = Date2.now();
      scheduleIdle();
    }
  };
  const activity = (event) => {
    if (event.isTrusted === false || !ready()) return;
    lastActivity = Date2.now();
    if (idleNeedsRearm) {
      idleNeedsRearm = false;
      for (const entry of idleEntries) entry.idleFired = false;
      scheduleIdle();
    }
  };
  const onDisconnect = () => {
    suspension = true;
    for (const entry of entries) {
      entry.seeded = false;
      entry.initial = false;
      cancel(entry);
    }
  };
  const onReady = () => {
    suspension = false;
    for (const entry of entries) entry.seeded = false;
    if (activeReturn?.deadline) {
      clearTimeout2(activeReturn.timer);
      activeReturn.timer = setTimeout2(
        returnNow,
        Math.max(0, activeReturn.deadline - Date2.now())
      );
    }
    lastActivity = Date2.now();
    scheduleIdle();
  };
  const inputs = [
    "pointerdown",
    "pointermove",
    "keydown",
    "touchstart",
    "touchmove",
    "wheel",
    "scroll"
  ];
  const session = {
    add(owner) {
      clearTimeout2(cleanup);
      owners.add(owner);
      if (watchRoute) owner.host.addEventListener("hass-action", dispatched);
      if (activeReturn?.deadline && activeReturn.deadline <= Date2.now()) {
        clearTimeout2(activeReturn.timer);
        activeReturn.timer = setTimeout2(returnNow, 0);
      }
      if (!activeReturn) scheduleIdle();
    },
    remove(owner, immediate) {
      owners.delete(owner);
      if (watchRoute) owner.host.removeEventListener("hass-action", dispatched);
      if (activeOwner === owner) activeOwner = void 0;
      if (!owners.size) {
        clearTimeout2(cleanup);
        if (immediate) session.dispose();
        else cleanup = setTimeout2(() => session.dispose(), 2e4);
      }
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      clearTimeout2(cleanup);
      stopReturn();
      for (const entry of entries) {
        cancel(entry);
        clearTimeout2(entry.idleTimer);
      }
      for (const sub of subscriptions.values()) {
        sub.active = false;
        stopSubscription(sub.unsubscribe);
      }
      for (const render2 of [...renders]) render2.cancel();
      if (idleEntries.length)
        for (const name of inputs)
          window2.removeEventListener(name, activity, eventOptions);
      if (watchRoute) {
        window2.removeEventListener("location-changed", handleRoute);
        window2.removeEventListener("popstate", handleRoute);
        window2.removeEventListener("hashchange", handleRoute);
      }
      connection.removeEventListener?.("disconnected", onDisconnect);
      connection.removeEventListener?.("ready", onReady);
      for (const owner of owners)
        owner.host.removeEventListener("hass-action", dispatched);
      owners.clear();
      activeOwner = void 0;
      onDispose();
    }
  };
  for (const rule of rules) {
    const idleAfter = rule.trigger === "idle" ? seconds(rule.seconds) : 0;
    const entry = {
      rule,
      number: entries.length + 1,
      generation: 0,
      seeded: false,
      onChange: rule.on_change === true,
      delay: seconds(rule.delay),
      returnAfter: seconds(rule.return_after),
      idleAfter,
      actionTemplate: hasTemplate2(rule.action),
      returnTemplate: hasTemplate2(rule.return_action)
    };
    entries.push(entry);
    if (rule.trigger === "idle") idleEntries.push(entry);
  }
  const watchRoute = entries.some(
    (entry) => entry.returnAfter || entry.rule.return_on_false
  );
  let started = false;
  session.start = (owner) => {
    if (disposed || started) return;
    if (owner.hass.user?.id !== user) {
      session.dispose();
      return;
    }
    started = true;
    for (const entry of entries) {
      if (entry.rule.trigger === "idle") continue;
      if (entry.rule.trigger === "template") {
        if (typeof entry.rule.template !== "string" || !entry.rule.template.trim())
          continue;
        entry.subscription = "template:" + entry.rule.template;
        subscribe(
          entry.subscription,
          {
            type: "render_template",
            template: entry.rule.template,
            variables: { user_id: user },
            report_errors: true
          },
          (message) => templateResult(entry, message)
        );
        continue;
      }
      if (!owner.hass.user?.is_admin) continue;
      entry.subscription = "event:" + entry.rule.event_type;
      subscribe(
        entry.subscription,
        { type: "subscribe_events", event_type: entry.rule.event_type },
        (event) => {
          if (ready() && live()?.hass.user?.is_admin && match(event?.data, entry.rule.event_data))
            fire(entry, event.data || {});
        }
      );
    }
  };
  if (idleEntries.length)
    for (const name of inputs)
      window2.addEventListener(name, activity, eventOptions);
  if (watchRoute) {
    window2.addEventListener("location-changed", handleRoute);
    window2.addEventListener("popstate", handleRoute);
    window2.addEventListener("hashchange", handleRoute);
  }
  connection.addEventListener?.("disconnected", onDisconnect);
  connection.addEventListener?.("ready", onReady);
  return session;
}

// src/reactions.js
var links = /* @__PURE__ */ new WeakMap();
var sessionsByConnection = /* @__PURE__ */ new WeakMap();
var allowed = (users, id) => !Array.isArray(users) || !users.length || users.includes(id);
function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value).sort().map((key) => [key, canonical(value[key])])
    );
  }
  return value;
}
function prepareRules(options, userId, admin) {
  const unique = /* @__PURE__ */ new Map();
  for (const raw of Array.isArray(options.rules) ? options.rules : []) {
    if (!raw || raw.enabled === false || !allowed(raw.users, userId)) continue;
    if (raw.trigger === "event" && (!admin || typeof raw.event_type !== "string" || !raw.event_type.trim()))
      continue;
    if (!["event", "template", "idle"].includes(raw.trigger) || !raw.action?.action)
      continue;
    if (raw.trigger === "template" && (typeof raw.template !== "string" || !raw.template.trim()))
      continue;
    if (raw.trigger === "idle" && !(Number(raw.seconds) > 0 && Number.isFinite(Number(raw.seconds))))
      continue;
    const { id, name, users, enabled, ...rule } = raw;
    if (rule.return_mode === "previous") delete rule.return_action;
    if (rule.return_mode === "previous" || rule.return_action)
      delete rule.return_mode;
    const signature = JSON.stringify(canonical(rule));
    if (!unique.has(signature)) unique.set(signature, rule);
  }
  return unique;
}
function detach(host, immediate) {
  const link = links.get(host);
  if (!link) return;
  links.delete(host);
  link.session?.remove(link, immediate);
}
function disposeReactions(host) {
  detach(host, false);
}
function updateReactions(host, config, hass) {
  const options = config?.reactions;
  const user = hass?.user?.id;
  const admin = !!hass?.user?.is_admin;
  const connection = hass?.connection;
  if (!host.isConnected || host.editMode || host.preview || !options || options.enabled === false || !user || !connection || !allowed(options.users, user)) {
    detach(host, true);
    return;
  }
  const old = links.get(host);
  if (old && old.connection === connection && old.user === user && old.admin === admin && old.options === options) {
    old.config = config;
    old.hass = hass;
    return;
  }
  const rules = prepareRules(options, user, admin);
  const signature = JSON.stringify([...rules.keys()]);
  if (old && old.connection === connection && old.user === user && old.admin === admin && old.signature === signature) {
    Object.assign(old, { config, options, hass });
    return;
  }
  detach(host, true);
  const link = {
    host,
    hass,
    config,
    options,
    user,
    admin,
    connection,
    signature
  };
  links.set(host, link);
  if (!rules.size) return;
  let sessions = sessionsByConnection.get(connection);
  if (!sessions) sessionsByConnection.set(connection, sessions = /* @__PURE__ */ new Map());
  const key = JSON.stringify([user, signature]);
  let session = sessions.get(key);
  if (!session) {
    const win = host.ownerDocument?.defaultView || window;
    session = createReactionsSession(
      connection,
      user,
      [...rules.values()],
      win,
      () => {
        if (sessions.get(key) === session) sessions.delete(key);
      }
    );
    sessions.set(key, session);
  }
  link.session = session;
  session.add(link);
  session.start(link);
}

// src/index.js
var renderers = {
  compact: renderCompact,
  square: renderSquare,
  activities: renderActivities,
  room: renderRoom,
  panel: renderPanel,
  header: renderHeader,
  navigation: renderNavigation,
  weather: renderWeather,
  wind_rose: renderWindRose,
  flow: renderFlow,
  energy_balance: renderEnergyBalance,
  hue: renderHue,
  irrigation: renderIrrigation
};
var disposers = {
  compact: disposeCompact,
  activities: disposeActivities,
  room: disposeTiles,
  panel: disposeTiles,
  header: disposeStructure,
  navigation: disposeStructure,
  weather: disposeWeather,
  wind_rose: disposeWindRose,
  flow: disposeFlow,
  energy_balance: disposeFlow,
  hue: disposeEquipment,
  irrigation: disposeEquipment
};
var validEntity3 = (id) => typeof id === "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(id);
function dependencies(config) {
  const ids = /* @__PURE__ */ new Set([...collectEntityIds(config), ...alertSourceIds(config)]);
  const queries = /* @__PURE__ */ new Set();
  let location = false;
  function walk(value) {
    if (!value || typeof value !== "object") return;
    if (value.condition === "location") location = true;
    if (value.condition === "screen" && typeof value.media_query === "string") queries.add(value.media_query);
    for (const [field4, child] of Object.entries(value)) {
      if (["pin", "reactions", "signature_pin", "signature_reactions"].includes(field4)) continue;
      if (validEntity3(child)) ids.add(child);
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
  static getStubConfig(hass, entities2 = [], fallback = []) {
    const ids = [...entities2, ...fallback, ...Object.keys(hass?.states ?? {})];
    const entity2 = ids.find((id) => id.startsWith("sensor.")) ?? ids[0];
    return entity2 ? { layout: "compact", entity: entity2 } : { layout: "activities", items: [] };
  }
  setConfig(config) {
    validateConfig(config);
    this._stop();
    const layout = rendererOf(config);
    if (layout !== this._layout) this.shadowRoot.replaceChildren();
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
    return { square: 2, room: 2, panel: 3, wind_rose: 4, flow: 5 }[this._layout] ?? 1;
  }
  getGridOptions() {
    return gridOptions(this._config);
  }
  connectedCallback() {
    this._last = null;
    this._schedule();
  }
  disconnectedCallback() {
    this._stop();
    disposeReactions(this);
  }
  _stop() {
    this._templates?.dispose();
    this._templates = null;
    for (const remove of this._listeners) remove();
    this._listeners = [];
    disposers[this._layout]?.(this.shadowRoot);
    disposePin(this);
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
    updateReactions(this, this._config, hass);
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
          const refresh2 = () => {
            this._dirty = true;
            this._schedule();
          };
          media.addEventListener("change", refresh2);
          this._listeners.push(() => media.removeEventListener("change", refresh2));
        }
      }
    } else if (!force && prev && hass.connection === prev.connection && hass.language === prev.language && hass.locale === prev.locale && hass.themes === prev.themes && hass.user === prev.user && hass.entities === prev.entities && hass.config === prev.config && hass.localize === prev.localize && (!this._watch.location || hass.states === prev.states) && this._watch.ids.every((id) => hass.states[id] === prev.states[id])) return;
    if (this._templateChanged) {
      this._templateChanged = false;
      this._renderConfig = this._fields.length ? structuredClone(this._templates.config) : this._config;
      if (this._fields.length) retainTemplateEntities(this._config, this._renderConfig);
    }
    installPin(this, this._config, hass);
    this._last = hass;
    renderers[this._layout](this.shadowRoot, this._renderConfig, hass, this._config);
  }
};
if (!customElements.get("signature-card")) customElements.define("signature-card", SignatureCard);
var catalog = window.customCards ??= [];
if (!catalog.some((card) => card.type === "signature-card")) catalog.push({
  type: "signature-card",
  name: "Signature",
  description: "Tiles, activities, dashboard navigation, weather and energy flows.",
  preview: true,
  documentationURL: "https://github.com/zoic21/ha-signature-cards"
});
