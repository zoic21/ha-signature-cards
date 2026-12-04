import { renderCompact, disposeCompact } from "./compact.js";
import { renderSquare } from "./square.js";
import { renderActivities, disposeActivities } from "./activities.js";
import { collectEntityIds, alertSourceIds, retainTemplateEntities } from "./alerts.js";
import { compileTemplates, watchTemplates } from "./templates.js";
import "./editor.js";

const renderers = { compact: renderCompact, square: renderSquare, activities: renderActivities };
const validEntity = id => typeof id === "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(id);

// Conditional thresholds can refer to an entity even when the key is named "above" or "below".
function dependencies(config) {
  const ids = new Set([...collectEntityIds(config), ...alertSourceIds(config)]);
  const queries = new Set();
  let location = false;
  function walk(value) {
    if (!value || typeof value !== "object") return;
    if (value.condition === "location") location = true;
    if (value.condition === "screen" && typeof value.media_query === "string") queries.add(value.media_query);
    for (const child of Object.values(value)) {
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

  static getConfigElement() { return document.createElement("signature-card-editor"); }
  static getStubConfig(hass, entities = [], fallback = []) {
    const ids = [...entities, ...fallback, ...Object.keys(hass?.states ?? {})];
    const entity = ids.find(id => id.startsWith("sensor.")) ?? ids[0];
    return entity ? { layout: "compact", entity } : { layout: "activities", items: [] };
  }

  setConfig(config) {
    const layout = config?.layout ?? "compact";
    if (!Object.hasOwn(renderers, layout)) throw Error("Signature Cards: layout must be compact, square or activities.");
    const displayOnly = layout === "compact" && config && !config.entity && (config.state != null || config.name);
    if (layout !== "activities" && !displayOnly && !validEntity(config?.entity)) throw Error("Signature Cards: choose an entity.");
    if (layout === "activities" && (!Array.isArray(config.items) || config.items.some(item => !validEntity(item?.entity)))) {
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
  getCardSize() { return this._layout === "square" ? 2 : 1; }
  getGridOptions() {
    if (this._layout === "square") return { columns: 6, rows: 2, min_columns: 3, min_rows: 2 };
    return { columns: 12, rows: 1, min_columns: this._layout === "activities" ? 4 : 3, min_rows: 1 };
  }
  connectedCallback() { this._last = null; this._schedule(); }
  disconnectedCallback() { this._stop(); }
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
          const refresh = () => { this._dirty = true; this._schedule(); };
          media.addEventListener("change", refresh);
          this._listeners.push(() => media.removeEventListener("change", refresh));
        }
      }
    } else if (!force && prev && hass.connection === prev.connection && hass.language === prev.language
        && hass.locale === prev.locale && hass.themes === prev.themes && hass.user === prev.user
        && hass.entities === prev.entities && hass.config === prev.config && hass.localize === prev.localize
        && (!this._watch.location || hass.states === prev.states)
        && this._watch.ids.every(id => hass.states[id] === prev.states[id])) return;

    if (this._templateChanged) {
      this._templateChanged = false;
      this._renderConfig = this._fields.length ? structuredClone(this._templates.config) : this._config;
      if (this._fields.length) retainTemplateEntities(this._config, this._renderConfig);
    }
    this._last = hass;
    renderers[this._layout](this.shadowRoot, this._renderConfig, hass);
  }
}

if (!customElements.get("signature-card")) customElements.define("signature-card", SignatureCard);
const catalog = (window.customCards ??= []);
if (!catalog.some(card => card.type === "signature-card")) catalog.push({
  type: "signature-card", name: "Signature", description: "Compact tiles, square tiles and an activity carousel.",
  preview: true, documentationURL: "https://github.com/zoic21/ha-signature-cards"
});
