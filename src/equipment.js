import { cardStyle } from './card-style.js';
import { node, text } from './card-dom.js';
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
import { applyIconContrast, lightRgb, resolveAccent, supportsLightColor } from "./appearance.js";
import { mountGraduatedRuler } from "./graduated-ruler.js";
import { graduatedRulerStyles } from "./graduated-tile-styles.js";
const views = new WeakMap();
const more = { action: "more-info" };
const css =
  compactStyles + graduatedRulerStyles +
  `
:host([hidden]),[hidden]{display:none!important}
ha-card.equipment{display:block;position:relative;padding:0;min-height:0}
ha-card.hue-scene,ha-card.hue-brightness{border:0}
ha-card:is(.hue-scene,.hue-brightness)::after{content:'';position:absolute;inset:0;border:${cardStyle.border};border-radius:inherit;pointer-events:none}
.preset-main{width:100%;min-width:0;min-height:44px;text-align:start}
.name{white-space:normal;overflow-wrap:anywhere;font-weight:var(--signature-font-weight-semibold,600)}
.state{font-size:var(--signature-secondary-font-size,13px);color:var(--secondary-text-color);white-space:pre-line}
.hue-tile{width:100%;position:relative;display:grid;justify-items:center;align-content:center;overflow:hidden;border-radius:${cardStyle.radius};box-sizing:border-box}
.hue-tile.light{min-height:88px;aspect-ratio:1;padding:4px;gap:2px;text-align:center}
.hue-tile.light ha-icon{--mdc-icon-size:22px}
.hue-tile .name{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.hue-tile.scene{height:112px;align-content:end;background-image:var(--palette);background-color:var(--surface);text-align:start}
.scene .name{width:100%;box-sizing:border-box;min-height:38px;padding:4px 8px;background:var(--surface);font-size:var(--signature-secondary-font-size,13px)}
.scene[aria-pressed=true]::after{content:'✓';position:absolute;inset-block-start:8px;inset-inline-end:8px;width:24px;height:24px;display:grid;place-items:center;border-radius:50%;background:#000b;color:#fff}
.badge-slot{position:absolute;inset-block-start:2px;inset-inline-start:2px;pointer-events:none}
.brightness{--track-color:color-mix(in srgb,var(--accent) 16%,var(--surface));display:grid;align-content:start;height:104px;padding:0 10px 10px;gap:2px}
.brightness-header{display:flex;align-items:center;gap:6px;min-width:0}
.brightness-header .preset-main{flex:1}
.brightness-header output{flex:none}
.brightness-header .switch{flex:none;height:44px}
.brightness .preset-main{min-height:56px;display:flex;align-items:center;gap:10px}
.brightness .icon{background:var(--track-color);flex:none}
.brightness output{margin-inline-start:auto;display:grid;place-items:center;align-self:start;margin-block-start:1px;width:44px;height:36px;border-radius:var(--pill);background:var(--command);font-size:var(--signature-caption-font-size,12px)}
.brightness input.solid{appearance:none;display:block;width:100%;height:36px;margin:0;padding:0;border:0;border-radius:var(--signature-control-border-radius,14px);background:linear-gradient(to right,var(--accent) var(--brightness),var(--track-color) var(--brightness));cursor:pointer}
.brightness input.solid:dir(rtl){background:linear-gradient(to left,var(--accent) var(--brightness),var(--track-color) var(--brightness))}
.brightness input.solid::-webkit-slider-thumb{appearance:none;width:4px;height:24px;border:0;border-radius:4px;background:var(--primary-text-color)}
.brightness input.solid::-moz-range-thumb{width:4px;height:24px;border:0;border-radius:4px;background:var(--primary-text-color)}
@media(forced-colors:active){.brightness input.solid,.brightness input.solid::-webkit-slider-thumb{appearance:auto}}
ha-card.hue-scene_grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px;padding:2px 10px}
.scene-choice{display:flex;align-items:center;gap:8px;min-width:0;min-height:44px;text-align:start;border-radius:0}
.scene-choice:nth-of-type(n+3){border-block-start:1px solid color-mix(in srgb,currentColor 8%,transparent)}
.scene-choice .name{font-size:var(--signature-secondary-font-size,13px);line-height:1.2}
.swatch{flex:none;display:grid;place-items:center;width:27px;height:27px;border-radius:50%;background:var(--palette) var(--command);box-shadow:inset 0 0 0 1px rgb(0 0 0 / 4%)}
.scene-choice[aria-pressed=true] .swatch::after{content:'✓';display:grid;place-items:center;width:17px;height:17px;border-radius:50%;background:#423b31;color:white;font-size:12px}
.brightness.graduated{height:auto;gap:0;padding:5px 9px 16px;--tone:var(--accent);--ink:var(--primary-text-color,#202124)}
.graduated .preset-main{min-height:44px}
.graduated output{align-self:center;margin-block-start:0}
.graduated .scale{--knob:28px;margin:0 0 6px}
.color-control .graduated{padding-block-end:5px}
.graduated .hue-scale{margin:10px 0 0}
.hue-scale[data-unset] .knob{border-color:var(--secondary-text-color,#777);background:var(--surface)}
.graduated .mark{height:9px}
.graduated .mark[data-major]{height:17px}
.graduated .mark[data-reached]{background:var(--tone)}
.graduated .knob{border-width:2px}
.graduated .ruler{width:100%;touch-action:pan-y}
.graduated .ruler:not(:disabled){cursor:pointer}
.graduated .scale:has(input:focus-visible){outline:2px solid var(--primary-color,#2196f3);outline-offset:-2px;border-radius:8px}
.graduated .scale:has(input:disabled){opacity:.45}
.graduated:dir(rtl) .ticks{transform:scaleX(-1)}
.graduated:dir(rtl) .ruler{direction:rtl}
.ruler-labels{position:absolute;inset:calc(100% - 3px) calc(var(--knob) / 2) auto;display:flex;justify-content:space-between;font-size:var(--signature-caption-font-size,12px);line-height:1;color:var(--secondary-text-color);font-variant-numeric:tabular-nums;pointer-events:none}
.ruler-labels span{width:0;display:flex;justify-content:center}
.group{padding:10px;display:grid;gap:8px;container-type:inline-size}
`;
function trans(hass, fr, en) {
  return String(hass.language ?? hass.locale?.language ?? "fr").startsWith("fr")
    ? fr
    : en;
}
export function disposeEquipment(root) {
  const view = views.get(root);
  if (!view) return;
  views.delete(root);
  if (view.delegated) disposeCompact(root);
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
  const ids = collectEntityIds(config);
  view.badge ??= node("span", "badge-slot", view.card);
  const badge = makeAlertBadge(hass, config, ids);
  view.badge.replaceChildren(...(badge ? [badge] : []));
  applyAlertTint(view.card, hass, config, ids);
}
function animation(root, config, hass) {
  let view = views.get(root);
  if (view?.kind !== "animation") {
    disposeEquipment(root);
    view = { kind: "animation", delegated: true, root };
    views.set(root, view);
  }
  if (view.raw !== config) {
    view.raw = config;
    const buttons = [...(config.sub_buttons ?? [])];
    if (
      !buttons.length &&
      config.entity?.startsWith("switch.")
    )
      buttons.push({ entity: config.entity, type: "switch" });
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
    view.compact = {
      ...config,
      controls: false,
      sub_buttons: buttons,
    };
  }
  if (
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
  root.querySelector("ha-card")?.classList.add("animation");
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

export function hueFlags(config, entity, hass) {
  const available = !!entity && entity.state !== 'unavailable'
    && (entity.state !== 'unknown' || config.entity?.startsWith('scene.'));
  const selected = !!config.selection_entity && !!hass?.states?.[config.selection_entity] && hass.states[config.selection_entity].state === (config.name ?? entity?.attributes?.friendly_name)
    && (!config.selection_light || hass?.states?.[config.selection_light]?.state === 'on');
  return {available,selected};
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
  if (config.light_reading === 'brightness') {
    if (!light || ['unknown','unavailable'].includes(light.state)) return '—';
    const french = (hass.language || hass.locale?.language || '').startsWith('fr');
    if (light.state === 'off') return french ? 'Éteinte' : 'Off';
    if (Number.isFinite(brightness)) return hueBrightness(light) + ' %';
    return french ? 'Allumée' : 'On';
  }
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
    { available, selected } = hueFlags(config, entity, hass);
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
    const rgb = lightRgb(entity,false);
    v.icon.icon = config.icon || entity?.attributes?.icon || "mdi:lightbulb";
    const fallback = config.light_reading === 'brightness'
      ? entity?.state === 'on' ? resolveAccent(config.color,'') : 'var(--secondary-text-color)'
      : '';
    v.icon.style.color = resolveAccent(config.icon_color,rgb ? 'rgb(' + rgb.join(',') + ')' : fallback);
    applyIconContrast(v.icon, !!rgb, hass.themes?.darkMode);
    v.button.setAttribute("aria-pressed", String(entity?.state === "on"));
    tap = config.entity?.startsWith("light.") ? { action: "toggle" } : more;
  }
  bindActions(v.button, hass, host, config.entity, {
    ...config,
    tap_action: config.tap_action ?? tap,
  });
}
function sceneGrid(view, host, config, hass) {
  view.card.setAttribute("role", "group");
  view.card.setAttribute("aria-label", config.name ?? trans(hass, "Scènes", "Scenes"));
  const items = config.items ?? [];
  const rows = view.rows ??= [];
  while (rows.length > items.length) rows.pop().button.remove();
  items.forEach((item, index) => {
    let row = rows[index];
    if (!row) {
      row = rows[index] = tile(view.card, "scene", index + 1);
      row.button.className = "scene-choice";
      const swatch = node("span", "swatch");
      swatch.setAttribute("aria-hidden", "true");
      row.button.prepend(swatch);
    }
    updateTile(row, host, {
      selection_entity: config.selection_entity,
      selection_light: config.selection_light,
      tap_action: config.tap_action,
      double_tap_action: config.double_tap_action,
      hold_action: config.hold_action ?? more,
      ...item,
    }, hass);
  });
}
// A bridge update can arrive mid-gesture. Keep each slider's draft independent.
function bindLightSlider(view, host, input, paint, makeAction) {
  let editing = false, changed = false, reported;
  const reset = () => {
    if (!editing) return;
    editing = false;
    changed = false;
    paint(reported);
  };
  input.addEventListener("pointerdown", () => { editing = true; changed = false; });
  input.addEventListener("pointercancel", reset);
  input.addEventListener("blur", reset);
  input.addEventListener("pointerup", () => { editing = false; });
  input.addEventListener("input", () => {
    if (input.disabled) return;
    editing = true;
    changed = true;
    paint(input.valueAsNumber, true);
  });
  input.addEventListener("change", () => {
    editing = false;
    // A vertical scroll can trigger a final native change after pointercancel.
    if (input.disabled || !changed) return;
    changed = false;
    const id = view.config.entity;
    const action = makeAction(id, input.valueAsNumber);
    if (!action || runAction(view.hass, host, id, action, input) === false) paint(reported);
  });
  return (value, disabled, label) => {
    reported = value;
    input.disabled = disabled;
    input.setAttribute("aria-label", label);
    if (disabled) editing = changed = false;
    if (!editing) paint(value);
  };
}

export function hasHueSlider(config, entity) {
  return config.mode === "brightness" && config.brightness_style === "graduated"
    && config.entity?.startsWith("light.") && supportsLightColor(entity);
}

function mountHueSlider(view, host) {
  const tone = degrees => `color-mix(in srgb,hsl(${degrees} 100% 50%) 90%,var(--ink))`;
  const ruler = mountGraduatedRuler(view.wrap, {intervals:20, markColor:position => tone(position * 360)});
  const {input, scale} = ruler;
  scale.classList.add("hue-scale");
  input.dataset.pinIndex = "3";
  ruler.setBounds(0, 360, 1);
  function paint(value, editing) {
    scale.toggleAttribute("data-unset", value == null);
    scale.style.setProperty("--tone", tone(value ?? 0));
    ruler.paint(value ?? 0, value == null ? trans(view.hass, "Aucune teinte", "No hue") : value + "°", editing);
  }
  const action = (id, hue) => ({
    action:"perform-action", perform_action:"light.turn_on", target:{entity_id:id}, data:{hs_color:[hue, 100]},
  });
  const update = bindLightSlider(view, host, input, paint, action);
  // With no reported hue the input rests at zero. Tapping red there has no native change event.
  input.addEventListener("pointerup", event => {
    if (event.button !== 0 || input.disabled || !scale.hasAttribute("data-unset")) return;
    const id = view.config.entity;
    if (runAction(view.hass, host, id, action(id, 0), input) !== false) paint(0);
  });
  return (entity, name) => {
    const hs = entity.attributes.hs_color;
    const active = entity.state === "on" && Number.isFinite(hs?.[0]) && hs[1] > 0;
    const hue = active ? Math.round(hs[0]) : null;
    // Both ends are red. Keep the thumb at the end the user picked.
    const value = hue === 0 && input.valueAsNumber === 360 ? 360 : hue;
    update(value, !["on","off"].includes(entity.state), trans(view.hass, "Teinte", "Hue") + " · " + name);
  };
}

function brightness(parent, host, graduated, color) {
  const wrap = node("div", "brightness", parent),
    header = node("div", "brightness-header", wrap),
    button = node("button", "preset-main", header);
  const icon = createIcon("mdi:lightbulb");
  node("span", "icon", button).append(icon);
  const name = node("span", "name", button),
    out = node("output", "", button);
  const power = node("button", "switch", header);
  power.setAttribute("role", "switch");
  power.dataset.pinIndex = "2";
  wrap.classList.toggle("graduated", graduated);
  const ruler = graduated ? mountGraduatedRuler(wrap, {intervals:20, majorEvery:5, labels:true}) : null;
  const input = ruler?.input ?? node("input", "solid", wrap);
  input.type = "range";
  input.min = "0";
  input.max = "100";
  input.step = "1";
  input.dataset.pinIndex = "1";
  function paint(value, editing = false) {
    const caption = value == null ? "—" : value + " %";
    if (ruler) ruler.paint(value ?? 0, caption, editing);
    else {
      if (!editing) input.value = String(value ?? 0);
      input.style.setProperty("--brightness", input.value + "%");
      input.setAttribute("aria-valuetext", caption);
    }
    text(out, caption);
  }
  const view = { wrap, button, name, icon, power };
  view.updateLevel = bindLightSlider(view, host, input, paint, brightnessAction);
  if (color) view.updateHue = mountHueSlider(view, host);
  power.addEventListener("click", () => {
    const id = view.config.entity;
    const on = view.hass.states[id]?.state === "on";
    runAction(view.hass, host, id, {
      action: "perform-action",
      perform_action: on ? "light.turn_off" : "light.turn_on",
      target: {entity_id: id},
    }, power);
  });
  return view;
}
function updateBrightness(v, host, config, hass) {
  v.hass = hass;
  v.config = config;
  const entity = hass.states?.[config.entity],
    value = hueBrightness(entity),
    { available } = hueFlags(config, entity, hass);
  const modes = entity?.attributes?.supported_color_modes;
  const disabled =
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
  v.power.hidden = config.show_power_switch !== true;
  if (!v.power.hidden) {
    v.power.disabled = !config.entity?.startsWith("light.") || !["on", "off"].includes(entity?.state);
    v.power.setAttribute("aria-checked", String(entity?.state === "on"));
    v.power.setAttribute("aria-label", trans(hass, "Marche/arrêt", "Power") + " · " + (entity?.attributes?.friendly_name || name));
  }
  v.updateLevel(value, disabled, trans(hass, "Luminosité", "Brightness") + " · " + name);
  v.updateHue?.(entity, name);
  bindActions(v.button, hass, host, config.entity, {
    ...config,
    tap_action: config.tap_action ?? more,
  });
}
export function renderHue(root, config, hass) {
  const mode = config.mode || "light";
  if (mode === "animation") {
    animation(root, config, hass);
    return;
  }
  const graduated = mode === "brightness" && config.brightness_style === "graduated";
  const color = hasHueSlider(config, hass.states?.[config.entity]);
  const v = getView(root, "hue-" + mode + (graduated ? " graduated-control" : "") + (color ? " color-control" : "")),
    host = root.host;
  if (mode === "brightness") {
    v.control ??= brightness(v.card, host, graduated, color);
    updateBrightness(v.control, host, config, hass);
  } else if (mode === "scene_grid") {
    sceneGrid(v, host, config, hass);
  } else {
    v.tile ??= tile(v.card, mode === "scene" ? "scene" : "light");
    updateTile(v.tile, host, config, hass);
  }
  refreshBadge(v, config, hass);
}
