import {sameFormatters} from './value.js';
import {watchControlVisibility} from './visibility.js';
import { renderCompact, disposeCompact } from "./compact.js";
import { renderThermostat, disposeThermostat } from "./thermostat.js";
import { renderHeating, disposeHeating } from "./heating.js";
import { renderSchedule, disposeSchedule } from "./schedule.js";
import { renderCover, disposeCover } from "./cover.js";
import { renderHumidifier, disposeHumidifier } from "./humidifier.js";
import { renderPrinter, disposePrinter, printerDeviceEntities } from "./printer.js";
import { renderGauge } from "./gauge.js";
import { renderDetails } from "./details.js";
import { renderSquare } from "./square.js";
import { renderActivities, disposeActivities } from "./activities.js";
import { collectEntityIds, alertSourceIds, retainTemplateEntities } from "./alerts.js";
import { compileTemplates, watchTemplates } from "./templates.js";
import {applyStateStyles, updateStateStyles} from './state-styles.js';

import { renderHeader, renderNavigation, disposeStructure, structureItems } from "./structure.js";
import { renderRoom, renderPanel, disposeTiles } from "./tiles.js";
import { renderWeather, disposeWeather } from "./weather.js";
import { renderWindRose, disposeWindRose } from "./wind-rose.js";
import { renderFlow, disposeFlow } from "./flow.js";
import { renderHue, disposeEquipment, hasHueSlider } from "./equipment.js";
import { installPin, disposePin } from "./pin.js";
import { updateReactions, disposeReactions } from "./reactions.js";
import { normalizeCardConfig, cards, cardTag, stubConfig, validateConfig, gridOptions } from "./cards.js";

const renderers = {compact:renderCompact, square:renderSquare, thermostat:renderThermostat, cover:renderCover, humidifier:renderHumidifier, printer:renderPrinter, gauge:renderGauge, details:renderDetails, activities:renderActivities,
  room:renderRoom, panel:renderPanel, header:renderHeader, navigation:renderNavigation,
  weather:renderWeather, wind_rose:renderWindRose, flow:renderFlow,
  hue:renderHue, schedule:renderSchedule, heating:renderHeating};
const disposers = {compact:disposeCompact, thermostat:disposeThermostat, cover:disposeCover, humidifier:disposeHumidifier, printer:disposePrinter, activities:disposeActivities, room:disposeTiles, panel:disposeTiles,
  header:disposeStructure, navigation:disposeStructure, weather:disposeWeather, wind_rose:disposeWindRose,
  flow:disposeFlow, hue:disposeEquipment, schedule:disposeSchedule, heating:disposeHeating};
const validEntity = id => typeof id === "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(id);

// Conditional thresholds can refer to an entity even when the key is named "above" or "below".
function dependencies(config, kind) {
  const structure = ['header', 'navigation'].includes(kind) ? structureItems(config) : undefined;
  const ids = new Set([...collectEntityIds(config), ...alertSourceIds(config, structure)]);
  const queries = new Set();
  let location = false;
  function walk(value) {
    if (!value || typeof value !== "object") return;
    if (value.condition === "location") location = true;
    if (value.condition === "screen" && typeof value.media_query === "string") queries.add(value.media_query);
    for (const [field, child] of Object.entries(value)) {
      if (["pin","reactions"].includes(field)) continue;
      if (validEntity(child)) ids.add(child);
      else if (typeof child === "object") walk(child);
    }
  }
  walk(config);
  return { ids: [...ids], queries, location };
}

class SignatureCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._listeners = [];
  }

  static async getConfigElement() {
    await import("./editor.js");
    return document.createElement("signature-card-editor");
  }
  static getStubConfig(hass, entities = [], fallback = []) {
    return stubConfig(this.kind, hass, entities, fallback);
  }

  setConfig(config) {
    const kind = this.constructor.kind;
    validateConfig(config, kind);
    config = normalizeCardConfig(config,kind);
    this._stop();
    this._config = config;
    this._styles = [];
    this._fields = compileTemplates(config, this._styles);
    this._watch = dependencies(config, kind);
    this._last = null;
    this._schedule();
  }

  get connectedWhileHidden() { return true; }
  get editMode() { return this._editMode; }
  set editMode(value) {
    if (this._editMode === value) return;
    this._editMode = value;
    this._dirty = true;
    this._schedule();
  }
  get preview() { return this._preview; }
  set preview(value) {
    if (this._preview === value) return;
    this._preview = value;
    this._dirty = true;
    this._schedule();
  }
  get hass() { return this._hass; }
  set hass(value) {
    this._hass = value;
    this._schedule();
  }
  getCardSize() {
    const kind = this.constructor.kind;
    if (kind === 'compact' && this._config?.compact_mode === 'metrics') return 2;
    if (kind === 'humidifier') return this._config?.light_entity ? 4 : 2;
    if (kind === 'hue' && this._config?.mode === 'scene_grid') return Math.max(1, Math.ceil((this._config.items?.length ?? 0) / 2));
    if (kind === 'hue' && this._config?.mode === 'brightness') return hasHueSlider(this._config, this._hass?.states?.[this._config.entity]) ? 3 : 2;
    if (kind === 'printer') {
      const c = this._config ?? {};
      const {pause,resume,stop} = printerDeviceEntities(this._hass?.entities,c.entity);
      return 1 + (c.camera_entity ? 4 : 0)
        + (c.progress_entity || c.remaining_time_entity || c.end_time_entity || c.layer_entity || c.total_layers_entity || c.stage_entity || c.filament_weight_entity ? 1 : 0)
        + (c.nozzle_entity || c.bed_entity || c.chamber_entity ? 2 : 0)
        + (c.variant === 'combined' ? 4 * Math.ceil((c.ams_tray_entities?.length ?? 0) / 4)
          : Math.ceil((c.ams_tray_entities?.length ?? 0) / 2))
        + (c.pause_action || c.resume_action || c.stop_action || (!c.camera_entity && c.light_entity) || pause || resume || stop ? 1 : 0)
        + (c.sections?.length ?? 0);
    }
    if (kind === 'thermostat') {
      const size = this._config?.variant === 'dial' ? 4 : 2;
      return size + (this._config?.mode_buttons?.length ? 1 : 0);
    }
    if (kind === 'gauge') return 4 + (this._config?.sections?.length ?? 0);
    if (kind === 'heating') return 3 + (this._config?.items?.length ?? 0);
    if (kind === 'schedule') return 9;
    if (kind === 'details') return 1 + (this._config?.sections?.length ?? 0);
    if (kind === 'cover') return this._config?.variant === 'illustrated' ? 4 : 2;
    return ({square:2,room:2,panel:3,wind_rose:4,flow:5})[kind] ?? 1;
  }
  getGridOptions() { return gridOptions(this.constructor.kind, this._config); }
  connectedCallback() { this._last = null; this._schedule(); }
  disconnectedCallback() { this._stop(); disposeReactions(this); }
  _stop() {
    this._templates?.dispose();
    this._templates = null;
    for (const remove of this._listeners) remove();
    this._listeners = [];
    disposers[this.constructor.kind]?.(this.shadowRoot);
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
    const kind = this.constructor.kind;
    const prev = this._last;
    const force = this._dirty;
    this._dirty = false;
    const initialize = !this._templates || this._connection !== hass.connection;
    if (initialize) {
      this._stop();
      this._connection = hass.connection;
      this._templates = watchTemplates(this._config, this._fields, hass.connection, () => {
        this._dirty = this._templateChanged = true;
        this._schedule();
      }, hass.entities);
      this._templateChanged = true;
      const refresh = () => { this._dirty = true; this._schedule(); };
      this._listeners.push(watchControlVisibility(this._config,hass.connection,refresh));
      for (const query of this._watch.queries) {
        const media = matchMedia(query);
        media.addEventListener("change", refresh);
        this._listeners.push(() => media.removeEventListener("change", refresh));
      }
    }
    if (!initialize && prev?.entities !== hass.entities) this._templates.refreshPrecision?.(hass.entities);
    // A reaction may dispatch immediately when its first template result arrives.
    // The same PIN policy must already govern manual and automatic UI actions.
    installPin(this, this._config, hass);
    updateReactions(this, this._config, hass);
    if (!initialize && !force && prev && hass.connection === prev.connection && hass.language === prev.language
        && hass.locale === prev.locale && hass.themes === prev.themes && hass.user === prev.user
        && sameFormatters(prev,hass) && hass.entities === prev.entities && hass.config === prev.config && hass.localize === prev.localize
        && (!this._watch.location || hass.states === prev.states)
        && this._watch.ids.every(id => hass.states[id] === prev.states[id])
        && (kind !== 'printer' || Object.values(printerDeviceEntities(hass.entities,this._renderConfig?.entity))
          .every(id => hass.states[id] === prev.states[id]))) return;

    const styleChanged = updateStateStyles(this._styles, hass);
    if (this._templateChanged || styleChanged) {
      this._templateChanged = false;
      this._renderConfig = this._fields.length || this._styles.length ? structuredClone(this._templates.config) : this._config;
      applyStateStyles(this._renderConfig, this._styles);
      if (this._fields.length) retainTemplateEntities(this._config, this._renderConfig);
    }
    this._last = hass;
    renderers[kind](this.shadowRoot, this._renderConfig, hass, this._config);
  }
}

const catalogue = (window.customCards ??= []);
const isFrench = () => (document.querySelector("home-assistant")?.hass?.language || document.documentElement.lang).startsWith("fr");
for (const [kind, [fr, en, descriptionFr, descriptionEn]] of Object.entries(cards)) {
  const type = cardTag(kind);
  if (!customElements.get(type)) {
    customElements.define(type, class extends SignatureCard { static kind = kind; });
  }
  if (!catalogue.some(card => card.type === type)) {
    catalogue.push({
      type,
      get name() { return "Signature " + (isFrench() ? fr : en); },
      get description() { return isFrench() ? descriptionFr : descriptionEn; },
      preview: true,
      documentationURL: "https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md",
    });
  }
}
