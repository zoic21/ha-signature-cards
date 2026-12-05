import { applyAlertTint, collectEntityIds, makeAlertBadge } from "./alerts.js";

export function attr(el, key, value) {
  const serialized = String(value);
  if (el.getAttribute(key) !== serialized) el.setAttribute(key, serialized);
}

export function text(el, value) {
  const serialized = String(value);
  if (el.textContent !== serialized) el.textContent = serialized;
}

export function create(tag, className, svg = false) {
  const el = svg ? document.createElementNS("http://www.w3.org/2000/svg", tag) : document.createElement(tag);
  if (className) attr(el, "class", className);
  return el;
}

export function weatherFrame(root, css) {
  const style = create("style");
  style.textContent = css;
  const frame = create("ha-card");
  root.replaceChildren(style, frame);
  return frame;
}

export function updateWeatherAlert(runtime, hass, config) {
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
    runtime.badge = undefined;
  }
  applyAlertTint(runtime.host, hass, config, sources);
}

export const localeFor = hass => hass.locale?.language || hass.language || globalThis.navigator?.language || "en";
const numberLocales = { comma_decimal: "en-US", decimal_comma: "de", space_comma: "fr", quote_decimal: "de-CH", none: "en-US" };
export function formatterFor(hass, options) {
  const format = hass.locale?.number_format;
  const locale = format === "system" ? undefined : numberLocales[format] ?? localeFor(hass);
  return new Intl.NumberFormat(locale, { ...options, useGrouping: format !== "none" });
}
