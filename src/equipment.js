import { node, text, setCardVisible } from './card-dom.js';
import {
  bindActions,
  createIcon,
  formatState,
  makeAlertBadge,
  collectEntityIds,
  runAction,
} from "./common.js";
import { applyAlertTint } from "./alerts.js";
import { renderCompact, disposeCompact } from "./compact.js";
import { compactStyles } from "./compact-styles.js";
import { resolveAccent } from "./appearance.js";
import { matchesVisibility } from "./visibility.js";
import {
  calendarReader,
  calendarFormat,
  flag,
  irrigationDate,
  irrigationDay,
  irrigationDuration,
} from "./irrigation-calendar.js";
import { disposeZone, renderZone } from "./irrigation-zone.js";
import { mountWateringHistory, wateringHistoryStyles } from "./irrigation-history-view.js";

const views = new WeakMap();
const more = { action: "more-info" };
const css =
  compactStyles +
  wateringHistoryStyles +
  `
:host([hidden]),[hidden]{display:none!important}
ha-card.equipment{display:block;position:relative;padding:0;min-height:0}
ha-card.hue-scene,ha-card.hue-brightness{border:0}
ha-card:is(.hue-scene,.hue-brightness)::after{content:'';position:absolute;inset:0;border:1px solid var(--signature-card-border-color,color-mix(in srgb,currentColor 5%,transparent));border-radius:inherit;pointer-events:none}
ha-card.irrigation-history{background:transparent;box-shadow:none;border:0;border-radius:0}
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
.brightness{--track-color:color-mix(in srgb,var(--accent) 16%,var(--surface));display:grid;align-content:start;height:104px;padding:0 10px 10px;gap:2px}
.brightness .preset-main{min-height:56px;display:flex;align-items:center;gap:10px}
.brightness .icon{background:var(--track-color);flex:none}
.brightness output{margin-inline-start:auto;display:grid;place-items:center;align-self:start;margin-block-start:1px;width:44px;height:36px;border-radius:var(--pill);background:var(--command);font-size:var(--signature-caption-font-size,12px)}
.brightness input{appearance:none;display:block;width:100%;height:36px;margin:0;padding:0;border:0;border-radius:var(--signature-control-border-radius,14px);background:linear-gradient(to right,var(--accent) var(--brightness),var(--track-color) var(--brightness));cursor:pointer}
.brightness input:dir(rtl){background:linear-gradient(to left,var(--accent) var(--brightness),var(--track-color) var(--brightness))}
.brightness input::-webkit-slider-thumb{appearance:none;width:4px;height:24px;border:0;border-radius:4px;background:var(--primary-text-color)}
.brightness input::-moz-range-thumb{width:4px;height:24px;border:0;border-radius:4px;background:var(--primary-text-color)}
@media(forced-colors:active){.brightness input,.brightness input::-webkit-slider-thumb{appearance:auto}}
.group{padding:10px;display:grid;gap:8px;container-type:inline-size}
.grid{display:grid;gap:6px;min-width:0}
.grid.lights{grid-template-columns:repeat(4,minmax(0,1fr))}
.grid.scenes{grid-template-columns:repeat(2,minmax(0,1fr))}
@container(max-width:320px){.grid.lights{grid-template-columns:repeat(3,minmax(0,1fr))}}
.grid .hue-tile{border:1px solid var(--divider-color)}
.irrigation-next .frame{min-height:54px;padding-block:4px;padding-inline:9px 13px;display:flex;align-items:center;gap:10px}
.irrigation-next .icon{flex:none;background:color-mix(in srgb,var(--accent) 16%,var(--surface))}
.irrigation-next .reading{margin-inline-start:auto;display:grid;min-width:calc(var(--signature-compact-value-font-size,20px)*3.2);text-align:start;white-space:pre;line-height:1.3}
.irrigation-empty .reading{color:var(--secondary-text-color);line-height:1.25}
.irrigation-next .reading strong{font-size:var(--signature-compact-value-font-size,20px);font-weight:var(--signature-font-weight-normal,400)}
.table-card{width:100%;border-spacing:0;font-size:var(--signature-secondary-font-size,13px)}
.table-card td{padding:8px 6px;border-top:1px solid var(--divider-color)}
.table-card td:first-child,.table-card td:nth-child(2),.table-card td:last-child{white-space:nowrap}
.table-card td:last-child{text-align:end}
.table-card td:nth-child(3){overflow-wrap:anywhere}
ha-card.weekdays{display:flex;padding:12px;gap:8px;align-items:stretch}
ha-card.weekdays .identity{width:100%;min-width:100%;pointer-events:none}
ha-card.weekdays .name{box-sizing:content-box;padding-block:2px;font-size:var(--signature-caption-font-size,12px);line-height:max(16px,1.1em);font-weight:var(--signature-font-weight-normal,400);color:var(--secondary-text-color)}
ha-card.weekdays .subs{width:100%;display:flex;justify-content:space-between;gap:4px}
ha-card.weekdays .sub{flex:1 0 34px;min-width:34px;padding-inline:5px;font-size:var(--signature-caption-font-size,12px)}
ha-card.weekdays .sub[aria-pressed=false]:not(.flat){background:var(--surface)}
ha-card.weekdays .sub ha-state-icon,ha-card.weekdays .sub ha-icon{--mdc-icon-size:16px}
ha-card.weekdays .sub[aria-pressed=true]:not(.flat){background:color-mix(in srgb,var(--accent) 18%,var(--surface));color:var(--accent)}
@media(pointer:coarse){ha-card.weekdays .sub{flex-basis:44px;min-width:44px;min-height:44px}}
`;
function trans(hass, fr, en) {
  return String(hass.language ?? hass.locale?.language ?? "fr").startsWith("fr")
    ? fr
    : en;
}
function releaseReader(view) {
  view.reader?.remove(view.refresh);
  view.reader = undefined;
}
export function disposeEquipment(root) {
  disposeZone(root);
  const view = views.get(root);
  if (!view) return;
  views.delete(root);
  releaseReader(view);
  if (view.delegated) disposeCompact(root);
  for (const name of view.routeEvents ?? [])
    window.removeEventListener(name, view.refresh);
  setCardVisible(view, true);
}
function getView(root, kind) {
  let view = views.get(root);
  if (view && view.kind === kind) return view;
  disposeEquipment(root);
  const style = node("style");
  style.textContent = css;
  const card = node("ha-card", "equipment " + kind);
  root.replaceChildren(style, card);
  view = { kind, card, root };
  views.set(root, view);
  return view;
}
function refreshBadge(view, config, hass) {
  // A calendar-only card or a Hue grid can be configured without a main entity.
  const ids = [
    ...new Set(
      [
        ...collectEntityIds(config),
        config.calendar,
        ...[
          ...(Array.isArray(config.lights) ? config.lights : []),
          ...(Array.isArray(config.scenes) ? config.scenes : []),
        ].map((item) => asConfig(item).entity),
      ].filter(Boolean),
    ),
  ];
  view.badge ??= node("span", "badge-slot", view.card);
  const badge = makeAlertBadge(hass, config, ids);
  view.badge.replaceChildren(...(badge ? [badge] : []));
  applyAlertTint(view.card, hass, config, ids);
}
function delegated(root, config, hass, kind) {
  let view = views.get(root);
  if (view?.kind !== kind) {
    disposeEquipment(root);
    view = { kind, delegated: true, root };
    views.set(root, view);
  }
  if (view.raw !== config) {
    view.raw = config;
    const configured = config.sub_buttons ?? config.sub_button;
    const entries = Array.isArray(configured)
      ? configured
      : [...(configured?.main ?? []), ...(configured?.bottom ?? [])];
    const buttons = entries
      .flatMap((row) => row?.buttons ?? [row])
      .map(asConfig);
    if (kind === "weekdays") {
      buttons.forEach((button, index) => {
        buttons[index] = { ...button, show_icon: button.show_icon ?? !!button.entity };
      });
    }
    if (
      kind === "animation" &&
      !buttons.length &&
      config.entity?.startsWith("switch.")
    )
      buttons.push({ entity: config.entity, type: "switch" });
    if (kind === "animation") {
      view.animations = buttons.map((button) =>
        [
          "hue-animation-start",
          "hue-animation-stop",
          "hue-animation-disabled",
        ].includes(button.css_class)
          ? button.css_class
          : null,
      );
      buttons.forEach((button, index) => {
        if (view.animations[index])
          buttons[index] = {
            ...button,
            type: "switch",
            tap_action: button.tap_action ?? { action: "none" },
          };
      });
    }
    view.compact = {
      ...config,
      controls: "none",
      sub_buttons: buttons,
      show_icon: kind === "weekdays" ? false : config.show_icon,
      show_state: kind === "weekdays" ? false : config.show_state,
    };
  }
  if (
    kind === "animation" &&
    config.entity?.startsWith("light.") &&
    config.state == null &&
    !config.attribute
  ) {
    view.compact.state = hueLightState(hass, config);
  }
  renderCompact(root, view.compact, hass);
  if (!view.style?.isConnected || view.style.parentNode !== root) {
    view.style = node("style", "", root);
    view.style.textContent = css;
  }
  root.querySelector("ha-card")?.classList.add(kind);
  if (kind === "weekdays") {
    for (const control of root.querySelectorAll(".subs .sub[data-pin-index]")) {
      const item = view.compact.sub_buttons[Number(control.dataset.pinIndex) - 1];
      const state = hass.states?.[item?.entity ?? config.entity]?.state;
      if (state === "on" || state === "off")
        control.setAttribute("aria-pressed", String(state === "on"));
      else control.removeAttribute("aria-pressed");
    }
  }
  if (view.animations)
    view.animations.forEach((state, index) => {
      if (!state) return;
      const control = root.querySelector(
        '[data-pin-index="' + (index + 1) + '"]',
      );
      if (!control) return;
      control.setAttribute(
        "aria-checked",
        String(state === "hue-animation-stop"),
      );
      control.disabled = state === "hue-animation-disabled";
    });
}

export function hueFlags(config, entity) {
  let available = config.available == null ? true : flag(config.available),
    selected = flag(config.selected);
  if (config.status != null) {
    try {
      const data =
        typeof config.status === "string"
          ? JSON.parse(config.status)
          : config.status;
      available = flag(data?.available);
      selected = flag(data?.selected);
    } catch {
      available = selected = false;
    }
  }
  return {
    available:
      available &&
      !!entity &&
      entity.state !== "unavailable" &&
      (entity.state !== "unknown" ||
        String(config.entity).startsWith("scene.")),
    selected,
  };
}
export function huePalette(input) {
  const colors = (
    Array.isArray(input) ? input : String(input ?? "").split(",")
  ).map((s) => String(s).trim());
  return colors.length === 3 && colors.every((s) => /^#[\da-f]{6}$/i.test(s))
    ? "linear-gradient(115deg," + colors.join(",") + ")"
    : "none";
}
export function hueBrightness(entity) {
  if (!entity || ["unknown", "unavailable"].includes(entity.state)) return null;
  if (entity.state === "off") return 0;
  const v = entity.attributes.brightness;
  return typeof v === "number" && Number.isFinite(v)
    ? Math.round((Math.max(0, Math.min(255, v)) * 100) / 255)
    : null;
}
export function hueLightState(hass, config) {
  const { entity: id, attribute } = config;
  if (config.state != null) return String(config.state);
  if (attribute) return formatState(hass, id, attribute);
  const light = hass.states?.[id];
  const brightness = light?.attributes?.brightness;
  // Bubble's default light state line uses HA's localized brightness. An
  // explicit show_state requests the binary state instead. A raw zero is
  // suppressed, while a positive raw value may legitimately round to 0%.
  if (
    !id?.startsWith("light.") || config.show_state === true ||
    !["on", "off"].includes(light?.state) ||
    !Number.isFinite(brightness) || brightness <= 0
  ) return formatState(hass, id);
  return hass.formatEntityAttributeValue?.(light, "brightness") ??
    new Intl.NumberFormat(hass.locale?.language ?? hass.language, {
      style: "percent", maximumFractionDigits: 0,
    }).format(Math.min(brightness, 255) / 255);
}
export function brightnessAction(id, value) {
  const percent = Number(value);
  if (
    !/^light\.[a-z0-9_]+$/.test(id) ||
    !Number.isInteger(percent) ||
    percent < 0 ||
    percent > 100
  )
    return;
  const target = { entity_id: id };
  return percent === 0
    ? { action: "perform-action", perform_action: "light.turn_off", target }
    : {
        action: "perform-action",
        perform_action: "light.turn_on",
        data: { brightness_pct: percent },
        target,
      };
}
function tile(parent, mode, idx) {
  const button = node("button", "hue-tile " + mode, parent);
  if (idx) button.dataset.pinIndex = String(idx);
  const icon = mode === "light" ? createIcon("mdi:lightbulb") : null;
  if (icon) button.append(icon);
  const name = node("span", "name", button);
  const state = mode === "light" ? node("span", "state", button) : null;
  return { button, name, state, icon, mode };
}
function updateTile(v, host, config, hass) {
  const entity = hass.states?.[config.entity],
    { available, selected } = hueFlags(config, entity);
  const name =
    config.name ?? entity?.attributes?.friendly_name ?? config.entity ?? "";
  text(v.name, name);
  v.button.disabled = !available;
  v.button.setAttribute("aria-label", name);
  let tap;
  if (v.mode === "scene") {
    v.button.style.setProperty("--palette", huePalette(config.palette));
    v.button.setAttribute("aria-pressed", String(selected));
    tap = config.entity?.startsWith("scene.")
      ? {
          action: "perform-action",
          perform_action: "scene.turn_on",
          target: { entity_id: config.entity },
        }
      : more;
  } else {
    v.state.hidden = config.show_state === false;
    text(v.state, hueLightState(hass, config));
    const color = entity?.attributes?.rgb_color;
    v.icon.icon = config.icon || entity?.attributes?.icon || "mdi:lightbulb";
    v.icon.style.color =
      entity?.state === "on" &&
      Array.isArray(color) &&
      color.length === 3 &&
      color.every((n) => Number.isFinite(n) && n >= 0 && n <= 255)
        ? "rgb(" + color.join(",") + ")"
        : "";
    v.button.setAttribute("aria-pressed", String(entity?.state === "on"));
    tap = config.entity?.startsWith("light.") ? { action: "toggle" } : more;
  }
  bindActions(v.button, hass, host, config.entity, {
    ...config,
    tap_action: config.tap_action ?? tap,
  });
}
function brightness(parent, host) {
  const wrap = node("div", "brightness", parent),
    button = node("button", "preset-main", wrap);
  const icon = createIcon("mdi:lightbulb");
  node("span", "icon", button).append(icon);
  const name = node("span", "name", button),
    out = node("output", "", button),
    input = node("input", "", wrap);
  input.type = "range";
  input.min = "0";
  input.max = "100";
  input.step = "1";
  input.dataset.pinIndex = "1";
  const view = { wrap, button, name, out, input, icon };
  input.addEventListener("pointerdown", () => {
    view.dragging = true;
  });
  input.addEventListener("pointercancel", () => {
    view.dragging = false;
    updateBrightness(view, host, view.config, view.hass);
  });
  input.addEventListener("input", () => {
    input.style.setProperty("--brightness", input.value + "%");
    text(out, input.value + " %");
  });
  input.addEventListener("change", () => {
    view.dragging = false;
    const action = brightnessAction(view.config.entity, input.value);
    if (!input.disabled && action && runAction(view.hass, host, view.config.entity, action, input) === false) {
      updateBrightness(view, host, view.config, view.hass);
    }
  });
  input.addEventListener("pointerup", () => {
    view.dragging = false;
  });
  input.addEventListener("blur", () => {
    view.dragging = false;
  });
  return view;
}
function updateBrightness(v, host, config, hass) {
  v.hass = hass;
  v.config = config;
  const entity = hass.states?.[config.entity],
    value = hueBrightness(entity),
    { available } = hueFlags(config, entity);
  const modes = entity?.attributes?.supported_color_modes;
  v.input.disabled =
    !available ||
    !String(config.entity).startsWith("light.") ||
    (Array.isArray(modes) &&
      modes.length > 0 &&
      modes.every((mode) => mode === "onoff" || mode === "unknown"));
  v.wrap.style.setProperty("--accent", resolveAccent(config.color));
  v.icon.icon = config.icon || entity?.attributes?.icon || "mdi:lightbulb";
  const name =
    config.name ?? entity?.attributes?.friendly_name ?? config.entity ?? "";
  text(v.name, name);
  if (!v.dragging) {
    v.input.value = String(value ?? 0);
    v.input.style.setProperty("--brightness", v.input.value + "%");
    text(v.out, value == null ? "—" : value + " %");
  }
  v.input.setAttribute(
    "aria-label",
    trans(hass, "Luminosité", "Brightness") + " · " + name,
  );
  bindActions(v.button, hass, host, config.entity, {
    ...config,
    tap_action: config.tap_action ?? more,
  });
}
function asConfig(value) {
  return typeof value === "string" ? { entity: value } : (value ?? {});
}
function updateGroup(v, config, hass) {
  const host = v.root.host;
  if (!v.group) {
    v.group = node("div", "group", v.card);
    v.cells = new Map();
  }
  if (config.entity) {
    v.brightness ??= brightness(v.group, host);
    v.group.prepend(v.brightness.wrap);
    updateBrightness(v.brightness, host, config, hass);
  } else if (v.brightness) {
    v.brightness.wrap.remove();
    v.brightness = undefined;
  }
  let index = config.entity ? 1 : 0;
  for (const [key, mode] of [
    ["lights", "light"],
    ["scenes", "scene"],
  ]) {
    const items = Array.isArray(config[key]) ? config[key].map(asConfig) : [];
    if (!v[key]) v[key] = node("div", "grid " + key, v.group);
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
        item.entity,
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
export function renderHue(root, config, hass) {
  const mode = config.mode || "light";
  if (mode === "animation") {
    delegated(root, config, hass, "animation");
    return;
  }
  const v = getView(root, "hue-" + mode),
    host = root.host;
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
    v.routeEvents = undefined;
  }
}
function time(t, tz, locale) {
  return calendarFormat(locale, {
    timeZone: tz,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(t);
}
function displayIrrigation(v, role, config, hass, reader, historyDays) {
  const now = Date.now(),
    tz = hass.config?.time_zone || "UTC",
    locale = hass.language ?? hass.locale?.language ?? "fr";
  const logging = flag(
    hass.states?.[config.logging_entity]?.attributes?.[
      config.logging_attribute || "logging_enabled"
    ],
  );
  const { next, history, today, tomorrow } = reader.view(
    config.stations,
    now,
    tz,
    logging,
  );
  const status = reader.status,
    ready = status === "ready";
  if (v.kind === "irrigation-history-bars") {
    const showPeriodSelector = config.show_period_selector !== false;
    if (!v.summary || v.locale !== locale || v.historyDays !== historyDays || v.showPeriodSelector !== showPeriodSelector) {
      v.summary?.section.remove();
      v.summary = mountWateringHistory(v.card, locale, historyDays, showPeriodSelector);
      v.locale = locale;
      v.historyDays = historyDays;
      v.showPeriodSelector = showPeriodSelector;
    }
    v.card.style.setProperty("--accent", resolveAccent(config.color, "#4caf50"));
    v.summary.update({ events: history, status, logging, now, zone: tz });
    setCardVisible(v, true);
    refreshBadge(v, config, hass);
    return;
  }
  if (role === "history") {
    if (v.data !== history || v.locale !== locale || v.tz !== tz) {
      v.table ??= node("table", "table-card", v.card);
      v.table.setAttribute(
        "aria-label",
        trans(hass, "Historique des arrosages", "Irrigation history"),
      );
      const body = node("tbody");
      for (const row of history) {
        const tr = node("tr", "", body);
        for (const str of [
          irrigationDate(row.start, now, tz, locale),
          time(row.start, tz, locale),
          row.manual
            ? trans(hass, "Manuel / commande HA", "Manual / HA command")
            : trans(hass, "Programme automatique", "Scheduled program"),
          irrigationDuration(row.seconds),
        ])
          text(node("td", "", tr), str);
      }
      v.table.replaceChildren(body);
      v.data = history;
      v.locale = locale;
      v.tz = tz;
    }
  } else {
    if (!v.button) {
      v.button = node("button", "preset-main frame", v.card);
      if (role === "next") {
        v.icon = createIcon("mdi:calendar-clock");
        node("span", "icon", v.button).append(v.icon);
      }
      v.title = node("span", "name", v.button);
      v.reading = node("span", "reading", v.button);
      v.sub = node("span", "state", v.reading);
      v.value = node("strong", "", v.reading);
    }
    const calendar = config.calendar || config.entity;
    bindActions(v.button, hass, v.root.host, calendar, {
      ...config,
      tap_action: config.tap_action ?? (calendar ? more : { action: "none" }),
    });
    if (role === "next") {
      v.button.style.setProperty("--accent", resolveAccent(config.color, ready ? "#29958a" : "#818181"));
      text(
        v.title,
        config.name || trans(hass, "Prochain arrosage prévu", "Next irrigation"),
      );
      const paused = hass.states?.[config.station_entity]?.state === "off";
      const day = !paused && ready && next ? irrigationDay(next.start, tz) : null;
      text(
        v.sub,
        day === null
          ? ""
          : day === today
            ? trans(hass, "Aujourd’hui", "Today")
            : day === tomorrow
              ? trans(hass, "Demain", "Tomorrow")
              : irrigationDate(next.start, now, tz, locale),
      );
      text(
        v.value,
        paused ? trans(hass, "Zone suspendue", "Zone paused") : ready
          ? next
            ? time(next.start, tz, locale)
            : trans(hass, "Aucun prévu", "None scheduled")
          : status === "loading"
            ? trans(hass, "Chargement…", "Loading…")
            : trans(hass, "Indisponible", "Unavailable"),
      );
    } else {
      const title = ready
        ? logging
          ? trans(
              hass,
              `Aucun arrosage sur les ${historyDays} derniers jours`,
              `No irrigation in the last ${historyDays} days`,
            )
          : trans(hass, "Journalisation désactivée", "Logging disabled")
        : status === "loading"
          ? trans(hass, "Chargement de l’historique…", "Loading history…")
          : status === "missing"
            ? trans(hass, "Calendrier introuvable", "Calendar not found")
            : trans(hass, "Calendrier indisponible", "Calendar unavailable");
      const detail = ready
        ? logging
          ? trans(
              hass,
              "Les commandes manuelles apparaissent le lendemain",
              "Manual commands appear the following day",
            )
          : trans(
              hass,
              "Activer les logs dans OpenSprinkler",
              "Enable logging in OpenSprinkler",
            )
        : status === "loading"
          ? trans(hass, "Lecture du calendrier", "Reading calendar")
          : status === "missing"
            ? calendar
            : trans(
                hass,
                "Historique temporairement indisponible",
                "History temporarily unavailable",
              );
      text(v.title, title);
      text(v.sub, detail);
      text(v.value, "");
    }
  }
  setCardVisible(
    v,
    role === "history"
      ? ready && !!history.length
      : role === "empty"
        ? !ready || !history.length
        : true,
  );
  refreshBadge(v, config, hass);
}
export function renderIrrigation(root, config, hass) {
  const role = config.role || "next";
  if (role === "zone") {
    if (views.has(root)) disposeEquipment(root);
    renderZone(root, config, hass);
    return;
  }
  disposeZone(root);
  if (role === "weekdays") {
    delegated(root, config, hass, "weekdays");
    return;
  }
  const bars = role === "history" && config.history_presentation === "bars";
  const historyDays = Number(config.history_days ?? (bars ? 30 : 7)) === 30 ? 30 : 7;
  const v = getView(root, bars ? "irrigation-history-bars" : "irrigation-" + role);
  v.hass = hass;
  v.config = config;
  v.refresh ??= () => {
    if (root.host.isConnected && views.get(root) === v)
      renderIrrigation(root, v.config, root.host.hass ?? v.hass);
  };
  observeRoute(v, config);
  if (!routeVisible(v, config)) {
    releaseReader(v);
    setCardVisible(v, false);
    return;
  }
  const next = calendarReader(hass, config, historyDays);
  if (v.reader !== next) {
    releaseReader(v);
    v.reader = next;
    next.add(v.refresh);
  }
  v.reader.read(hass);
  displayIrrigation(v, role, config, hass, v.reader, historyDays);
}
