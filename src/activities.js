import { node, setCardVisible, text } from './card-dom.js';
import {mediaPosition, mediaClock} from './media-time.js';
import { bindActions, collectEntityIds, createArtwork, createIcon, formatState, makeAlertBadge, runAction } from "./common.js";
import { activityAlertPolicy, alertSourceIds, applyAlertTint } from "./alerts.js";
import { readSecondary } from "./value.js";
import { isServerCondition, matchesVisibility, serverCondition } from "./visibility.js";

const formats = new Map();
function dateFormat(locale, options) {
  const key = JSON.stringify([locale, options]);
  if (!formats.has(key)) {
    if (formats.size >= 32) formats.clear();
    formats.set(key, new Intl.DateTimeFormat(locale, options));
  }
  return formats.get(key);
}

const views = new WeakMap();
const features = { pause: 1, volume: 4, turn_on: 128, turn_off: 256, play: 16384 };
const offStates = new Set(["off", "standby"]);
const toggleDomains = new Set(["switch", "light", "input_boolean", "fan", "remote"]);
const words = {
  fr: ["Activités", "Aucune activité", "Activité précédente", "Activité suivante", "Allumer", "Éteindre", "Lire", "Mettre en pause", "Volume"],
  en: ["Activities", "No activities", "Previous activity", "Next activity", "Turn on", "Turn off", "Play", "Pause", "Volume"],
};

const css = `
:host {display:block;min-width:0;-webkit-tap-highlight-color:transparent}
:host([hidden]),[hidden] {display:none!important}
* {box-sizing:border-box}
.carousel {container-type:inline-size;display:flex;align-items:center;gap:3px;height:52px;color:var(--primary-text-color);font-family:var(--signature-font-family,var(--ha-font-family-body,inherit))}
.rail {display:flex;gap:7px;min-width:0;flex:1;height:52px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;scroll-snap-type:x mandatory;overscroll-behavior-inline:contain}
.rail::-webkit-scrollbar {display:none}
.activity,.empty {height:52px;min-width:0;display:flex;gap:5px;align-items:center;padding:2px 6px;border-radius:var(--signature-card-border-radius,22px);background:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--primary-text-color) 5%,transparent));box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0/.035)));scroll-snap-align:start}
.rail>.activity {flex:0 0 auto;width:max-content;max-width:100%}
@media (hover:hover) {
  .activity:hover {
    --activity-hover-tint:color-mix(in srgb,currentColor calc(var(--signature-card-hover-opacity,.03)*100%),transparent);
    background-image:linear-gradient(var(--activity-hover-tint),var(--activity-hover-tint));
  }
}
.empty {width:100%;padding-inline:14px;color:var(--secondary-text-color);font-size:13px}
button,input {font:inherit;color:inherit}
button {border:0;cursor:pointer;background:transparent;padding:0}
button,input,.rail {outline:none}
button:disabled,input:disabled {opacity:.42;cursor:default}
.carousel:not([data-pointer]) :is(button,input,.rail):focus-visible {
  outline:2px solid color-mix(in srgb,var(--primary-text-color) 38%,transparent);outline-offset:-2px
}
.rail {border-radius:var(--signature-card-border-radius,22px)}
/* A dedicated artwork column keeps image pixels out of the intrinsic tile width. */
.main {--art-size:clamp(28px,5.3cqi,45px);flex:0 1 auto;min-width:0;min-height:44px;display:grid;grid-template-columns:var(--art-size) minmax(0,max-content);align-items:center;gap:6px;border-radius:12px;text-align:start}
.main:disabled {opacity:1;pointer-events:none}
.art {height:34px;position:relative;display:grid;grid-template:minmax(0,1fr) / minmax(0,1fr);place-items:center}
.copy {display:grid;align-content:center;min-width:0;gap:1px}
.name,.detail {display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.2}
.name {font-size:13px;font-weight:650}
.detail {font-size:11px;color:var(--secondary-text-color)}
.detail.with-clock {display:flex}
.detail-label {min-width:0;overflow:hidden;text-overflow:ellipsis}
.detail-clock {display:inline-grid;flex:none;white-space:pre;font-variant-numeric:tabular-nums}
.detail-clock::before,.clock-value {grid-area:1/1}
.detail-clock::before {content:attr(data-reserve);visibility:hidden}
.command,.step {flex:none;width:44px;height:44px;display:grid;place-items:center;border-radius:11px}
.command[aria-pressed=true],.command:is([data-mode=play_pause],[data-mode=action]),.step {background:color-mix(in srgb,var(--primary-text-color) 7%,transparent)}
.carousel:not(.chips) .activity.media {
  --media-gutter:8px;--play-pause-inset:4px;padding-inline:var(--media-gutter);gap:8px;
}
.carousel:not(.chips) .activity.media:has(>.command[data-mode=play_pause]:not([hidden])) {
  padding-inline-end:calc(var(--media-gutter) - var(--play-pause-inset));
}
.carousel:not(.chips) .activity.media .main {--art-size:34px;gap:8px}
.activity.media .art [data-artwork=image] {border-radius:8px}
.carousel:not(.chips) .command[data-mode=play_pause] {position:relative;isolation:isolate;background:none}
.carousel:not(.chips) .command[data-mode=play_pause]::before {
  content:"";position:absolute;inset:var(--play-pause-inset,4px);z-index:-1;border-radius:10px;
  background:color-mix(in srgb,var(--primary-text-color) 7%,transparent);
}
.volume {display:flex;align-items:center;gap:3px;flex:0 1 92px;min-width:74px}
.volume input {flex:1;min-width:44px;width:0;height:44px;margin:0;accent-color:var(--primary-color)}
.volume output {min-width:26px;text-align:end;font-size:11px;font-variant-numeric:tabular-nums}
.step {--mdc-icon-size:20px}
:host(:dir(rtl)) .step ha-icon {transform:scaleX(-1)}
.chips {height:56px;position:relative;box-sizing:border-box;padding:0 9px;gap:8px;border-radius:var(--signature-card-border-radius,22px);background:var(--signature-card-background,var(--ha-card-background,var(--card-background-color)))}
.chips .rail {display:flex;align-items:center;gap:8px;overflow:hidden;height:100%}
.chips .activity {height:36px;flex:none;max-width:180px;padding:0 10px 0 4px;box-shadow:none;border:0;border-radius:12px;background:var(--signature-control-background,var(--secondary-background-color))}
.chips .main {--art-size:32px;min-height:0}.chips .name {font-weight:500;font-size:14px}.chips .art {height:32px}
.chips :is(.detail,.step,.command,.volume){display:none}
.chip-link {position:absolute;inset:0;z-index:1;width:100%;border-radius:inherit}
.chip-tail {display:flex;align-items:center;gap:8px;--mdc-icon-size:20px}
.chip-count {display:grid;place-items:center;min-width:36px;height:36px;border-radius:12px;background:var(--signature-control-background,var(--secondary-background-color))}
@media(pointer:coarse){.step {display:none}}
`;

function available(entity) {
  return !!entity && !["unknown", "unavailable"].includes(entity.state);
}

function can(entity, feature) {
  return (Number(entity?.attributes?.supported_features) & feature) !== 0;
}

export function activityControl(item, entity) {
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

export function activityCommand(item, entity, mode) {
  if (!available(entity)) return;
  const domain = item.entity.split(".")[0];
  const off = offStates.has(entity.state);
  if (mode === "power") {
    const verb = off ? "turn_on" : "turn_off";
    if (toggleDomains.has(domain) || (domain === "media_player" && can(entity, features[verb]))) return domain + "." + verb;
  }
  if (domain !== "media_player") return;
  if (mode === "volume" && can(entity, features.volume)) return "media_player.volume_set";
  if (mode === "play_pause") {
    const playing = entity.state === "playing" || entity.state === "buffering";
    if (can(entity, playing ? features.pause : features.play)) return playing ? "media_player.media_pause" : "media_player.media_play";
  }
}

function playbackFor(item, entity, mode) {
  if (Array.isArray(item.information) || item.secondary != null || !item.entity.startsWith('media_player.') || !available(entity)
      || offStates.has(entity.state) || !entity.attributes.media_title || (mode === 'volume' && entity.attributes.source)) return null;
  return mediaPosition(entity);
}

function activityInformation(hass, source, entityId) {
  if (!source || typeof source !== 'object') return '';
  const entity = hass.states?.[source.entity || entityId];
  const value = source.attribute ? entity?.attributes?.[source.attribute] : entity?.state;
  if (source.text == null && (!available(entity) || value == null || value === '')) return '';
  if (source.format !== 'time' || source.text != null) return readSecondary(hass,source,entityId).text;
  const time = Date.parse(value);
  if (!Number.isFinite(time)) return '';
  const label = dateFormat(hass.locale?.language || hass.language || 'en', {
    hour:'2-digit', minute:'2-digit', timeZone:hass.config?.time_zone,
  }).format(time);
  return readSecondary(hass,{...source,text:label},entityId).text;
}

export function activityDetail(hass, item, entity, mode, playback = playbackFor(item, entity, mode)) {
  if (Array.isArray(item.information)) return item.information
    .map(source => activityInformation(hass,source,item.entity)).filter(Boolean).join(" · ");
  if (item.secondary === false) return "";
  if (item.secondary != null) return readSecondary(hass, item.secondary, item.entity).text;
  if (!available(entity)) return formatState(hass, item.entity);
  const a = entity.attributes;
  if (mode === "volume" && a.source) return a.source;
  if (item.entity.startsWith("media_player.") && !offStates.has(entity.state) && a.media_title) {
    return playback ? a.media_title + " · " + mediaClock(playback.position) : a.media_title;
  }
  return formatState(hass, item.entity);
}

function refreshDetail(row) {
  const {hass, item, entity, mode} = row.current;
  const playback = playbackFor(item, entity, mode);
  row.ticking = !!playback?.ticking;
  const caption = activityDetail(hass, item, entity, mode, null);
  const clock = playback ? " · " + mediaClock(playback.position) : "";
  row.detail.classList.toggle("with-clock",!!playback);
  row.clock.hidden = !playback;
  if (playback) {
    // Reserve the entire clock for this track, or an hour-format clock for streams without a duration.
    const largest = Math.max(playback.position,playback.duration ?? (10 * 3600 - 1));
    const reserve = " · " + mediaClock(largest);
    if (row.clock.dataset.reserve !== reserve) row.clock.dataset.reserve = reserve;
  }
  text(row.detailLabel,caption);
  text(row.clockValue,clock);
  const title = [row.name.textContent, caption + clock].filter(Boolean).join(" · ");
  if (row.main.title !== title) row.main.title = title;
}

function schedulePlayback(view) {
  const playing = !document.hidden && Array.from(view.rows.values()).some(row => row.ticking);
  if (playing && !view.clock) view.clock = setInterval(view.tick, 1000);
  else if (!playing && view.clock) { clearInterval(view.clock); view.clock = undefined; }
}

const noAction = action => action == null || action === 'none' || action.action === 'none';

function send(row, level) {
  const { current, host } = row;
  if (current.mode === "action") {
    const action = current.item.command?.tap_action;
    if (!noAction(action)) runAction(current.hass,host,current.item.entity,action,row.command);
    return;
  }
  const service = activityCommand(current.item, current.entity, current.mode);
  if (!service) return;
  const action = { action: "perform-action", perform_action: service, target: { entity_id: current.item.entity } };
  if (service.endsWith(".volume_set")) action.data = { volume_level: level / 100 };
  runAction(current.hass, host, current.item.entity, action, level == null ? row.command : row.input);
}

function makeRow(host) {
  const el = node("article", "activity");
  const main = node("button", "main"), art = node("span", "art"), copy = node("span", "copy");
  const name = node("span", "name"), detail = node("span", "detail");
  const detailLabel = node("span", "detail-label",detail), clock = node("span", "detail-clock",detail);
  const clockValue = node("span", "clock-value",clock);
  copy.append(name, detail);
  main.append(art, copy);
  const command = node("button", "command"), glyph = createIcon("mdi:power");
  command.append(glyph);
  const volume = node("label", "volume"), input = node("input", "level"), output = node("output", "percentage");
  input.type = "range"; input.min = 0; input.max = 100; input.step = 1;
  output.setAttribute("aria-hidden", "true");
  volume.append(input, output);
  el.append(main, command, volume);
  const row = { el, host, main, art, name, detail, detailLabel, clock, clockValue, command, glyph, volume, input, output };
  command.addEventListener("click", () => send(row));
  input.addEventListener("pointerdown", () => { clearTimeout(row.reconcile); row.dragging = true; });
  for (const event of ["pointerup", "pointercancel", "lostpointercapture", "blur"]) {
    input.addEventListener(event, () => { row.dragging = false; });
  }
  input.addEventListener("input", () => { output.textContent = input.value + " %"; });
  input.addEventListener("change", () => {
    send(row, Number(input.value));
    // Keep the new value visible while the integration reports it. Reconcile
    // rejected and rounded commands even when the reported value never changes.
    clearTimeout(row.reconcile);
    row.reconcile = setTimeout(() => {
      if (!row.dragging && row.el.isConnected && row.serverLevel != null) {
        input.value = String(row.serverLevel);
        output.textContent = row.serverLevel + " %";
      }
    }, 2000);
  });
  return row;
}

function updateRow(row, item, config, hass, labels) {
  const previous = row.current?.hass;
  const policyChanged = row.policyParent !== config || row.policyItem !== item;
  if (!policyChanged && previous && previous.connection === hass.connection &&
      previous.locale === hass.locale && previous.themes === hass.themes &&
      previous.entities === hass.entities && previous.config === hass.config &&
      previous.localize === hass.localize && previous.language === hass.language &&
      row.ids.every(id => previous.states?.[id] === hass.states?.[id]) &&
      row.alertSensors.every(id => previous.states?.[id] === hass.states?.[id])) return;

  const entity = hass.states?.[item.entity];
  const mode = activityControl(item, entity);
  row.current = { hass, item, entity, mode };
  const title = item.name ?? entity?.attributes?.friendly_name ?? item.entity;
  row.el.classList.toggle('media',item.entity.startsWith('media_player.'));
  row.el.setAttribute("aria-label", title);
  row.name.textContent = title;
  refreshDetail(row);
  row.main.disabled = item.tap_action != null && noAction(item.tap_action) &&
    noAction(item.hold_action) && noAction(item.double_tap_action);
  bindActions(row.main, hass, row.host, item.entity, item);
  const artKey = JSON.stringify([item.entity, item.illustration || item.image, item.icon,
    entity?.attributes?.entity_picture, entity?.attributes?.icon, hass.themes?.darkMode, !!entity]);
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
  const sources = row.alertSensors.map(id => hass.states?.[id]);
  if (policyChanged || row.lang !== labels || sources.some((v, i) => row.sources[i] !== v)) {
    const badge = makeAlertBadge(hass, row.policy, row.ids);
    row.badge?.remove();
    if (badge) row.art.append(badge);
    row.badge = badge;
    row.sources = sources;
    row.lang = labels;
    applyAlertTint(row.el, hass, row.policy, row.ids);
  }
  const service = activityCommand(item, entity, mode);
  row.command.hidden = !["power", "play_pause", "action"].includes(mode);
  row.volume.hidden = mode !== "volume";
  if (mode === "action") {
    const command = item.command;
    const label = command?.name || title;
    row.glyph.icon = command?.icon || "mdi:gesture-tap-button";
    row.command.dataset.mode = mode;
    row.command.disabled = noAction(command?.tap_action);
    row.command.title = label;
    row.command.setAttribute("aria-label",label);
    row.command.removeAttribute("aria-pressed");
  } else if (!row.command.hidden) {
    const playing = ["playing", "buffering"].includes(entity?.state);
    const on = available(entity) && !offStates.has(entity.state);
    row.glyph.icon = mode === "power" ? "mdi:power" : playing ? "mdi:pause" : "mdi:play";
    row.command.dataset.mode = mode;
    row.command.disabled = !service;
    const label = mode === "power" ? labels[on ? 5 : 4] : labels[playing ? 7 : 6];
    row.command.title = label + " · " + title;
    row.command.setAttribute("aria-label", row.command.title);
    if (mode === "power") row.command.setAttribute("aria-pressed", String(on));
    else row.command.removeAttribute("aria-pressed");
  }
  if (mode === "volume") {
    const value = entity?.attributes?.volume_level;
    const known = typeof value === "number" && Number.isFinite(value);
    const percentage = known ? Math.round(Math.max(0, Math.min(1, value)) * 100) : null;
    row.input.disabled = !service || !known;
    row.input.setAttribute("aria-label", labels[8] + " · " + title);
    const changed = percentage !== row.serverLevel;
    row.serverLevel = percentage;
    if (!row.dragging && changed) {
      row.input.value = String(percentage ?? 0);
      row.output.textContent = known ? percentage + " %" : "—";
    }
  }
}

function textCount(node,count) {
  node.hidden = !count;
  node.textContent = count ? '+' + count : '';
}

function updateNavigation(view) {
  const { rail, prev, next } = view;
  if (view.chips) {
    // Keep chips measurable while clipping those that do not fit. Reserve the
    // counter only when the complete list would exceed the available width.
    const chips = [...rail.children];
    const widths = chips.map(el => el.getBoundingClientRect().width);
    const total = widths.reduce((a,b) => a+b,0) + Math.max(0,widths.length-1)*8;
    const capacity = view.frame.clientWidth - 18 - 28;
    const reserve = total > capacity ? Math.max(36,view.count.offsetWidth) + 8 : 0;
    let used = 0, hidden = 0;
    widths.forEach((width,i) => {
      used += width + (i ? 8 : 0);
      const overflow = used > capacity-reserve;
      chips[i].style.visibility = overflow ? 'hidden' : '';
      if (overflow) hidden++;
    });
    textCount(view.count,hidden);
    prev.hidden = next.hidden = true;
    return;
  }
  const overflow = rail.scrollWidth > view.frame.clientWidth + 1;
  const pos = Math.abs(rail.scrollLeft);
  prev.hidden = !overflow || pos <= 1;
  next.hidden = !overflow || pos >= rail.scrollWidth - rail.clientWidth - 1;
}

function page(view, direction) {
  const { rail } = view;
  const rtl = getComputedStyle(rail).direction === "rtl";
  const viewport = rail.getBoundingClientRect();
  const offsets = Array.from(rail.children, tile => {
    const bounds = tile.getBoundingClientRect();
    return rtl ? viewport.right - bounds.right : bounds.left - viewport.left;
  });
  const offset = direction > 0 ? offsets.find(value => value > 1) : offsets.findLast(value => value < -1);
  rail.scrollBy({
    left: (offset ?? direction * rail.scrollWidth) * (rtl ? -1 : 1),
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
  });
}

function createView(root) {
  const style = document.createElement("style"); style.textContent = css;
  const frame = node("div", "carousel"), rail = node("div", "rail");
  rail.tabIndex = 0; rail.setAttribute("role", "region");
  const prev = node("button", "step"), next = node("button", "step"), empty = node("div", "empty");
  prev.append(createIcon("mdi:chevron-left")); next.append(createIcon("mdi:chevron-right"));
  prev.hidden = next.hidden = true;
  frame.append(prev, rail, next, empty);
  const tail = node('span','chip-tail',frame);
  const count = node('span','chip-count',tail);
  tail.append(createIcon('mdi:chevron-right'));
  const link = node('button','chip-link',frame);
  root.replaceChildren(style, frame);
  const view = { root, frame, rail, prev, next, empty, tail, count, link, rows: new Map(), subscriptions: new Map() };
  // Browsers can keep :focus-visible when the already focused rail is clicked.
  frame.addEventListener("pointerdown", () => frame.setAttribute("data-pointer",""));
  view.onTab = event => {
    if (event.key === "Tab") frame.removeAttribute("data-pointer");
  };
  document.addEventListener("keydown", view.onTab, true);
  prev.addEventListener("click", () => page(view, -1));
  next.addEventListener("click", () => page(view, 1));
  rail.addEventListener("scroll", () => updateNavigation(view), { passive: true });
  view.tick = () => {
    if (!document.hidden) for (const row of view.rows.values()) if (row.ticking) refreshDetail(row);
    schedulePlayback(view);
  };
  document.addEventListener("visibilitychange", view.tick);
  view.observer = new ResizeObserver(() => {
    // Arrow visibility changes the observed rail width.
    view.navigationFrame = requestAnimationFrame(() => updateNavigation(view));
  });
  view.observer.observe(rail);
  views.set(root, view);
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
  const desired = new Map();
  view.itemRules = new WeakMap();
  view.config = config;
  view.connection = hass.connection;
  function refresh() {
    if (view.refreshPending) return;
    view.refreshPending = true;
    queueMicrotask(() => {
      view.refreshPending = false;
      if (views.get(view.root) === view) renderActivities(view.root, view.config, view.hass);
    });
  }
  function visit(rule, item, entries) {
    if (!rule || rule.enabled === false) return;
    const screen = rule.condition === "screen" && typeof rule.media_query === "string";
    const server = isServerCondition(rule) && hass.connection?.subscribeMessage;
    if (!screen && !server) {
      if (Array.isArray(rule.conditions)) rule.conditions.forEach(nested => visit(nested, item, entries));
      return;
    }
    const condition = screen ? rule : serverCondition(rule, item.entity);
    const key = JSON.stringify(condition);
    // Rendered Jinja labels create a new config object. Keep subscriptions and
    // known results for identical conditions so controls retain focus.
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
      hass.connection.subscribeMessage(msg => {
        if (entry.disposed) return;
        const result = typeof msg.result === "boolean" ? msg.result : undefined;
        if (entry.result !== result) { entry.result = result; refresh(); }
      }, { type: "subscribe_condition", condition }).then(unsubscribe => {
        if (entry.disposed) return unsubscribe();
        entry.stop = unsubscribe;
      }).catch(() => { /* An unsupported condition stays unknown. */ });
    }
  }
  for (const item of config.items ?? []) {
    if (Array.isArray(item?.visibility)) {
      const entries = new Map();
      view.itemRules.set(item, entries);
      item.visibility.forEach(rule => visit(rule, item, entries));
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

export function disposeActivities(root) {
  const view = views.get(root);
  if (!view) return;
  views.delete(root);
  clearSubscriptions(view);
  view.observer.disconnect();
  cancelAnimationFrame(view.navigationFrame);
  document.removeEventListener("keydown", view.onTab, true);
  document.removeEventListener("visibilitychange", view.tick);
  clearInterval(view.clock);
  for (const row of view.rows.values()) clearTimeout(row.reconcile);
  setCardVisible(view, true);
}

export function renderActivities(root, config, hass) {
  const view = views.get(root) ?? createView(root);
  view.hass = hass;
  watchConditions(view, config, hass);
  const lang = String(hass.language ?? hass.locale?.language ?? "en").toLowerCase().split("-")[0];
  const labels = words[lang] ?? words.en;
  view.prev.setAttribute("aria-label", labels[2]);
  view.next.setAttribute("aria-label", labels[3]);
  view.rail.setAttribute("aria-label", config.name ?? labels[0]);
  view.chips = config.presentation === 'chips';
  view.frame.classList.toggle('chips',view.chips);
  view.link.hidden = view.tail.hidden = !view.chips;
  view.rail.inert = view.chips;
  if (view.chips) {
    view.link.setAttribute('aria-label',config.name || labels[0]);
    bindActions(view.link,hass,root.host,config.entity,config);
  }
  const visible = new Map();
  for (const [index, item] of (config.items ?? []).entries()) {
    if (typeof item?.entity === "string" && matchesVisibility(hass, item.visibility, item.entity,
      rule => view.itemRules.get(item)?.get(rule)?.result)) visible.set(index, item);
  }
  for (const [index, row] of view.rows) {
    if (!visible.has(index)) {
      clearTimeout(row.reconcile);
      view.observer.unobserve(row.el);
      row.el.remove();
      view.rows.delete(index);
    }
  }
  let previous = null;
  for (const [index, item] of visible) {
    let row = view.rows.get(index);
    if (!row) {
      row = makeRow(root.host);
      row.el.dataset.pinIndex = String(index + 1);
      view.rows.set(index, row);
      view.observer.observe(row.el);
      view.rail.insertBefore(row.el, previous ? previous.nextElementSibling : view.rail.firstElementChild);
    }
    if (!view.chips) row.el.style.visibility = "";
    updateRow(row, item, config, hass, labels);
    previous = row.el;
  }
  view.rail.hidden = !visible.size;
  view.empty.hidden = !!visible.size;
  view.empty.textContent = labels[1];
  const hideEmpty = !visible.size && config.hide_empty === true && !root.host.editMode && !root.host.preview;
  setCardVisible(view, !hideEmpty);
  updateNavigation(view);
  schedulePlayback(view);
}
