import {cardKind} from './cards.js';
import {setFormValues} from './form-values.js';
import {editorStyles} from './editor-styles.js';
// Fields are projected from the raw Lovelace config. Only edited fields are written back.
const same = (left, right) => left === right || JSON.stringify(left) === JSON.stringify(right);
const object = value => Boolean(value && typeof value === 'object' && !Array.isArray(value));
const entityId = value => typeof value === 'string' && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(value);
const own = (value, key) => Object.hasOwn(value ?? {}, key);
const empty = value => value === undefined || value === null || value === '';

const textField = {text:{}};
const entity = {entity:{}}, toggle = {boolean:{}};
const action = {ui_action:{}};
const num = (min, max, step = 1) => ({number:{mode:'box',...(min == null ? {} : {min}),...(max == null ? {} : {max}),step}});
const choice = (values, multiple = false) => ({choices:values, multiple});
const field = (name, fr, en, selector = textField, options = {}) => ({name,fr,en,selector,...options});
function section(id, fr, en, scope, fields) { return {id,fr,en,scope,fields}; }
const root = [];
const slots = [
  ['Haut gauche','Top left'], ['Milieu gauche','Middle left'], ['Bas gauche','Bottom left'],
  ['Haut droite','Top right'], ['Milieu droite','Middle right'], ['Bas droite','Bottom right'],
];
const slotFields = [
  field('enabled','Afficher cet emplacement','Show this slot',toggle,{kind:'slot_enabled'}),
  field('primary_entity','Entité principale','Primary entity',entity,{key:'primary',kind:'entity_src'}),
  field('secondary_entity','Entité secondaire','Secondary entity',entity,{key:'secondary',kind:'entity_src'}),
];
const slotAppearance = [
  field('name','Nom','Name'), field('icon','Icône','Icon',{icon:{}}), field('color','Couleur','Color'),
  field('primary_unit','Unité principale','Primary unit'), field('primary_precision','Décimales de la valeur principale','Primary decimals',num(0,6)),
];
const slotAdvanced = [
  field('primary_text','Valeur principale en texte ou modèle','Primary text or template',textField,{key:'primary',kind:'text_src'}),
  field('secondary_text','Valeur secondaire en texte ou modèle','Secondary text or template',textField,{key:'secondary',kind:'text_src'}),
  field('invert_flow','Inverser le sens du flux','Reverse flow direction',toggle,{fallback:false}),
  field('animate','Animer les reflets','Animate reflections',toggle,{fallback:true}),
  field('deadband','Seuil minimal d’animation','Animation deadband',num(0,null,'any')),
  field('tap_action','Appui sur le bloc','Slot tap action',action),
  field('primary_tap_action','Appui sur la valeur principale','Primary tap action',action),
  field('secondary_tap_action','Appui sur la valeur secondaire','Secondary tap action',action),
];
export function dataSections(layout) {
  switch (layout) {
    case 'flow': return [
      section('appearance','','',root,[field('height','Hauteur à trois rangées (px)','Three-row height (px)',num(280,600))]),
      ...slots.map(([fr,en],i) => section('slot'+(i+1), (i+1)+' · '+fr,(i+1)+' · '+en,['slots',String(i+1)],
        [...slotFields,...slotAppearance,...slotAdvanced])),
    ];
    case 'weather': return [
      section('main','','',root,[
        field('presentation','Présentation météo','Forecast display',choice([
          ['strip','Bandeau tablette','Tablet strip'],['ribbon','Ruban de prévisions','Forecast ribbon'],
          ['ranges','Plages de température','Temperature ranges'],['summary','Synthèse','Summary']]),{fallback:'strip'}),
        field('forecast_type','Période','Forecast type',choice([
          ['auto','Automatique','Automatic'],['daily','Jours','Daily'],['hourly','Heures','Hourly'],['twice_daily','Jour et nuit','Day and night']]),{auto:'auto'}),
        field('message_entity','Entité du message (facultatif)','Message entity (optional)',{entity:{domain:['input_text','text','sensor']}},{when:cfg=>(cfg.presentation ?? 'strip') === 'strip'}),
      ]),
      section('appearance','','',root,[
        field('count','Nombre de prévisions','Number of forecasts',num(1,12)),
        field('precision','Décimales des prévisions','Forecast decimals',num(0,1)),
        field('strip_height','Hauteur du bandeau (px)','Strip height (px)',num(40,140),{when:cfg=>(cfg.presentation ?? 'strip') === 'strip'}),
        field('show_current','Conditions actuelles','Current conditions',choice([
          ['auto','Automatique','Automatic'],['yes','Afficher','Show'],['no','Masquer','Hide']]),{kind:'tri',when:cfg=>(cfg.presentation ?? 'strip') !== 'strip'}),
        field('show_details','Afficher le détail sélectionné','Show selected forecast detail',toggle,{fallback:true,when:cfg=>(cfg.presentation ?? 'strip') !== 'strip'}),
      ]),
    ];
    case 'wind_rose': return [
      section('main','','',root,[
        field('speed_entity','Entité de vitesse du vent','Wind speed entity',entity),
        field('hours','Période initiale','Initial period',choice([['1','1 heure','1 hour'],['24','1 jour','1 day'],['168','1 semaine','1 week']]),{kind:'numeric_choice',fallback:24}),
      ]),
      section('appearance','','',root,[
        field('show_period_buttons','Afficher les boutons de période','Show period buttons',toggle,{fallback:true}),
        field('max_size','Diamètre maximal (px)','Maximum diameter (px)',num(120,720)),
      ]),
    ];
    default: return [];
  }
}

function at(config, path) { return path.reduce((current,key) => current?.[key], config); }
function sourceFor(config, scope) {
  return at(config,scope) ?? {};
}

function setPath(value, path, replacement) {
  if (!path.length) return replacement;
  const [key,...rest] = path;
  const updated = setPath(value?.[key],rest,replacement);
  const next = Array.isArray(value) || typeof key === 'number' ? [...(Array.isArray(value) ? value : [])] : {...value};
  if (updated === undefined && !Array.isArray(next)) delete next[key];
  else next[key] = updated;
  return next;
}

function readValue(raw, spec, exists) {
  const value = raw[spec.key ?? spec.name];
  switch (spec.kind) {
    case 'slot_enabled': return exists && value !== false;
    case 'tri': return value === undefined ? 'auto' : value ? 'yes' : 'no';
    case 'entity_src': return entityId(value) ? value : undefined;
    case 'text_src': return !entityId(value) ? value : undefined;
    case 'numeric_choice': return String(value ?? spec.fallback);
    default: return value ?? spec.auto ?? spec.fallback;
  }
}

export function projectDataSection(config, sec) {
  const result = {}, raw = sourceFor(config, sec.scope);
  for (const spec of sec.fields) {
    if (spec.when && !spec.when(config)) continue;
    const value = readValue(raw,spec,at(config, sec.scope) != null);
    if (value !== undefined) result[spec.name] = value;
  }
  return result;
}

export function patchDataSection(config, sec, detail) {
  const before = projectDataSection(config,sec);
  let next = {...sourceFor(config,sec.scope)}, modified = false;
  for (const spec of sec.fields) {
    if (spec.when && !spec.when(config)) continue;
    const key = spec.key ?? spec.name, value = detail[spec.name];
    if (same(before[spec.name], value)) continue;
    if (!own(detail, spec.name) && (spec.fallback !== undefined || spec.auto || ['tri','slot_enabled'].includes(spec.kind))) continue;
    let replacement = value;
    if (spec.kind === 'tri') replacement = value === 'yes' ? true : value === 'no' ? false : undefined;
    else if (spec.kind === 'numeric_choice') replacement = empty(value) ? undefined : Number(value);
    else if (spec.auto && value === spec.auto) replacement = undefined;
    if (spec.kind === 'entity_src' && !entityId(replacement)) replacement = undefined;
    if (spec.kind === 'text_src' && empty(replacement) && entityId(next[key])) continue;
    if (empty(replacement)) delete next[key];
    else next[key] = replacement;
    modified = true;
  }
  if (!modified) return config;
  if (object(next) && !Object.keys(next).length) next = undefined;
  const updated = setPath(config,sec.scope,next);
  if (sec.scope.length && object(updated[sec.scope[0]]) && !Object.keys(updated[sec.scope[0]]).length) delete updated[sec.scope[0]];
  return same(config, updated) ? config : updated;
}

function schemaFor(spec, language) {
  let selector = spec.selector;
  if (selector.choices) selector = {select:{mode:'dropdown',multiple:selector.multiple,
    options:selector.choices.map(([value,fr,en])=>({value,label:language === 'fr' ? fr : en}))}};
  return {name:spec.name, label:spec[language], selector};
}

class SignatureDataEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:'open'});
  }
  set value(value) { this._value=value; this.render(); }
  get value() { return this._value; }
  set hass(hass) { this._hass=hass; this.render(); }
  connectedCallback() { this.render(); }

  render() {
    if (!this.isConnected || !this._hass || !this._value) return;
    const language = (this._hass.language || this._hass.locale?.language || 'en').startsWith('fr') ? 'fr' : 'en';
    const layout = cardKind(this._value);
    if (this.layout !== layout || this.language !== language) {
      this.layout=layout; this.language=language;
      this.groups=[];
      const css=document.createElement('style');css.textContent=editorStyles;
      this.shadowRoot.replaceChildren(css);
      const appearance = this.hasAttribute('appearance');
      const sections = dataSections(layout).filter(sec => (sec.id === 'appearance') === appearance);
      if (layout === 'flow' && !appearance) {
        const group = document.createElement('section');
        const heading = document.createElement('h3');
        heading.textContent = language === 'fr' ? 'Emplacements' : 'Slots';
        group.append(heading);
        this.shadowRoot.append(group);
        for (const sec of sections) {
          const row = this.addDetails(group,sec[language]);
          this.addForm({...sec,fields:slotFields},row);
          const colors = this.addDetails(row,language === 'fr' ? 'Apparence' : 'Appearance');
          this.addForm({...sec,fields:slotAppearance},colors);
          const advanced = this.addDetails(row,language === 'fr' ? 'Options avancées' : 'Advanced options');
          this.addForm({...sec,fields:slotAdvanced},advanced);
        }
      } else {
        for (const sec of sections) this.addForm(sec,this.shadowRoot);
      }
    }
    for (const view of this.groups) this.refreshSection(view);
  }

  addDetails(parent,title) {
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = title;
    details.append(summary);
    parent.append(details);
    return details;
  }

  addForm(sec,parent) {
    const details = parent.localName === 'details' ? parent : undefined;
    const view = {sec,parent,details};
    details?.addEventListener('toggle',() => this.refreshSection(view));
    this.groups.push(view);
  }

  refreshSection(view) {
    const {sec,parent,details} = view;
    if (details && !details.open) return;
    if (!view.form) {
      const form=document.createElement('ha-form');
      form.computeLabel=schema=>schema.label;
      form.addEventListener('value-changed', event=>{
        if (event.target !== form) return;
        event.stopPropagation();
        if (!object(event.detail?.value)) return;
        const value = patchDataSection(this._value,sec,event.detail.value);
        if (value === this._value) return;
        this._value=value;this.render();
        this.dispatchEvent(new CustomEvent('value-changed',{detail:{value},bubbles:true,composed:true}));
      });
      parent.append(form);view.form=form;
    }
    const form=view.form;
    const fields=sec.fields.filter(spec=>!spec.when || spec.when(this._value));
    const key=fields.map(spec=>spec.name).join('|');
    if (key !== view.schemaKey) {form.schema=fields.map(spec=>schemaFor(spec,this.language));view.schemaKey=key;}
    const data=projectDataSection(this._value,sec);
    form.hass=this._hass;
    setFormValues(form, data);
  }
}

if (!customElements.get('signature-data-editor')) customElements.define('signature-data-editor', SignatureDataEditor);
