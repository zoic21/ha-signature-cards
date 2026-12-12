export { makeAlertBadge, collectEntityIds } from "./alerts.js";

export function formatState(hass, entityId, attribute) {
  const state = hass?.states?.[entityId];
  if (!state) return "—";
  if (attribute) {
    const value = state.attributes[attribute];
    if (value == null) return "—";
    return hass.formatEntityAttributeValue?.(state, attribute) ?? String(value);
  }
  if (typeof hass.formatEntityState === "function") return hass.formatEntityState(state);
  return [state.state, state.attributes.unit_of_measurement].filter(v => v != null && v !== "").join(" ");
}

export function createIcon(name) {
  const el = document.createElement("ha-icon");
  el.icon = name;
  el.setAttribute("aria-hidden", "true");
  return el;
}

export function safeImage(value) {
  if (typeof value !== "string" || !value.trim() || /[\u0000-\u001f]/.test(value)) return null;
  try {
    const url = new URL(value, document.baseURI);
    return /^(https?:)$/.test(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

function stateIcon(hass, entityId, config) {
  const entity = hass?.states?.[entityId];
  if (config.icon || entity?.attributes.icon || !entity) {
    return createIcon(config.icon || entity?.attributes.icon || "mdi:help-circle-outline");
  }
  const icon = document.createElement("ha-state-icon");
  icon.hass = hass;
  icon.stateObj = entity;
  icon.setAttribute("aria-hidden", "true");
  return icon;
}

const artwork = new WeakMap();

// Keep the same image across state updates and equivalent template results.
// Only replace our own node because a badge can share its container.
export function updateArtwork(container, hass, entityId, config) {
  const state = hass.states?.[entityId];
  const spec = config.illustration || config.image;
  const previous = artwork.get(container);
  const key = [entityId, config.icon, !!state, state?.attributes?.icon, state?.attributes?.entity_picture,
    hass.themes?.darkMode, typeof spec === 'object' ? JSON.stringify(spec) : spec];
  if (!previous || key.some((part, i) => part !== previous.key[i])) {
    const element = createArtwork(hass, entityId, config);
    if (previous) previous.element.replaceWith(element);
    else container.append(element);
    artwork.set(container, {key, element});
    return element;
  }
  const {element} = previous;
  if (element.localName === 'ha-state-icon') {
    element.hass = hass;
    element.stateObj = state;
  }
  return element;
}

function createArtwork(hass, entityId, config) {
  const spec = config.illustration || config.image;
  const options = typeof spec === "object" && spec ? spec : { image: spec };
  const dark = hass?.themes?.darkMode;
  const variant = dark == null ? null : dark ? options.image_dark : options.image_light;
  const picture = hass?.states?.[entityId]?.attributes.entity_picture;
  const media = options.media_artwork === true && safeImage(picture);
  const url = media || safeImage(variant) || safeImage(options.image) || (!spec && !config.icon && safeImage(picture));
  if (!url) return stateIcon(hass, entityId, config);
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
  img.addEventListener("error", () => frame.replaceChildren(stateIcon(hass, entityId, config)), { once: true });
  if (sprite) {
    const offset = (v, count) => count === 1 ? 0 : Math.max(-50, Math.min(50, Number(v) || 0));
    img.style.cssText = "position:absolute;max-width:none;max-height:none;object-fit:fill";
    Object.assign(img.style, {
      width: columns * 100 + "%", height: rows * 100 + "%",
      left: -(index % columns * 100 + offset(options.offset_x, columns)) + "%",
      top: -(Math.floor(index / columns) * 100 + offset(dark ? options.offset_y_dark ?? options.offset_y : options.offset_y, rows)) + "%"
    });
  } else {
    img.style.cssText = "width:100%;height:100%;object-fit:contain;display:block";
  }
  img.src = url;
  frame.append(img);
  return frame;
}

// Home Assistant handles navigation, permissions, service targets and confirmation dialogs.
export function runAction(hass, host, entityId, action = { action: "more-info" }, origin) {
  const value = typeof action === "string" ? { action } : action;
  if (!value || value.action === "none") return;
  const target = origin?.getRootNode?.().host === host ? origin : host;
  return target.dispatchEvent(new CustomEvent("hass-action", {
    detail: { config: { entity: entityId, tap_action: value }, action: "tap" },
    bubbles: true, composed: true, cancelable: true
  }));
}

const bindings = new WeakMap();
export function bindActions(element, hass, host, entityId, config = {}) {
  const prev = bindings.get(element);
  if (prev) {
    Object.assign(prev, { hass, host, entityId, config });
    return;
  }
  const ctx = { hass, host, entityId, config };
  bindings.set(element, ctx);
  let holdTimer, tapTimer, press, held = false, dragged = false;
  const enabled = (name) => {
    const action = ctx.config[name + "_action"];
    return action && action !== "none" && action.action !== "none";
  };
  const fire = name => {
    if (element.isConnected && !element.disabled) runAction(ctx.hass, ctx.host, ctx.entityId, ctx.config[name + "_action"], element);
  };
  const childControl = event => {
    for (const el of event.composedPath()) {
      if (el === element) break;
      if (el?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]") || bindings.has(el)) return true;
    }
    return false;
  };
  const stop = () => { clearTimeout(holdTimer); press = null; };
  element.addEventListener("pointerdown", e => {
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
  element.addEventListener("pointermove", e => {
    if (press && Math.hypot(e.clientX - press[0], e.clientY - press[1]) > 8) { dragged = true; stop(); }
  });
  for (const event of ["pointercancel", "pointerleave"]) element.addEventListener(event, () => {
    if (press) dragged = true;
    stop();
  });
  element.addEventListener("pointerup", stop);
  element.addEventListener("contextmenu", e => { if (!childControl(e) && enabled("hold")) e.preventDefault(); });
  element.addEventListener("click", e => {
    if (childControl(e)) return;
    e.stopPropagation();
    if (held || dragged) { held = dragged = false; return; }
    if (!enabled("double_tap") || e.detail === 0) { fire("tap"); return; }
    if (tapTimer != null) {
      clearTimeout(tapTimer);
      tapTimer = null;
      fire("double_tap");
    } else tapTimer = setTimeout(() => { tapTimer = null; fire("tap"); }, 260);
  });
  if (element.tagName !== "BUTTON" && element.tagName !== "A") {
    if (!element.hasAttribute("role")) element.setAttribute("role", "button");
    if (!element.hasAttribute("tabindex")) element.tabIndex = 0;
    element.addEventListener("keydown", e => {
      if (!childControl(e) && !e.repeat && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault(); e.stopPropagation(); fire("tap");
      }
    });
  }
}
