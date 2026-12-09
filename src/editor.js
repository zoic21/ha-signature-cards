import {roomMeasurementEntity, roomMeasurementKey, tileButtons} from './tiles.js';
import {setFormValues, renderedFormValues} from './form-values.js';
import {cardEntityDomains,cardKind,validateConfig} from './cards.js';
import {options,appearanceFields} from './editor-options.js';
import {editorStyles} from './editor-styles.js';
import {equipmentLabels, equipmentFields, equipmentChoices} from './equipment-fields.js';
import './pin-editor.js';
import './reactions-editor.js';
import './data-editor.js';
const equal = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const isTemplate = value => typeof value === 'string' && /\{[{%#]/.test(value);
export function itemTitle(row,hass,fallback) {
  if (typeof row.name === 'string' && row.name.trim() && !isTemplate(row.name)) return row.name;
  return hass.states?.[row.entity]?.attributes.friendly_name || row.entity || fallback;
}
const isEntityId = value => typeof value === 'string' && /^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(value);
const inactive = ['off', 'idle', 'standby', 'unknown', 'unavailable'];
const activityRule = [ { condition: 'state', state_not: inactive } ];

function visibilityPreset(value) {
  if (!value?.length) return 'always';
  if (equal(value, activityRule)) return 'active';
  if (equal(value, [{ condition: 'state', state: 'on' }])) return 'on';
  if (equal(value, [{ condition: 'state', state: 'playing' }])) return 'playing';
  return 'custom';
}

function artworkKey(config) {
  return config.illustration !== undefined ? 'illustration' : 'image';
}

function display(config, key) {
  switch (key) {
    case 'alert_badge': return config.alert_manager !== false && config.alert_manager?.show_badge !== false;
    case 'image_url': {
      const field = config[artworkKey(config)];
      return object(field) ? field.image : field;
    }
    case 'secondary_text': return object(config.secondary) ? config.secondary.text : isEntityId(config.secondary) ? undefined : config.secondary;
    case 'secondary_entity': return isEntityId(config.secondary) ? config.secondary : config.secondary?.entity;
    case 'destination_mode': return config.tap_action && config.tap_action.action !== 'navigate' ? 'action' : 'navigate';
    case 'path': return config.tap_action?.action === 'navigate' ? config.tap_action.navigation_path : undefined;
    case 'temperature_entity': case 'humidity_entity': return roomMeasurementEntity(config,key);
    case 'show_state': return config.show_state ?? (roomMeasurementKey(config) ? true : undefined);
    case 'variant': {
      const kind = cardKind(config);
      if (kind === 'thermostat') return config.variant === 'dial' ? 'dial' : 'ruler';
      if (kind === 'cover') return config.variant === 'illustrated' ? 'illustrated' : 'ruler';
      if (kind === 'panel') return config.variant === 'strip' ? 'strip' : 'classic';
      return config.variant ?? (kind === 'header' ? 'page' : 'classic');
    }
    case 'layout': return config.layout ?? 'stacked';
    case 'media_layout': return config.media_layout ?? 'classic';
    case 'mode': return config.mode ?? 'light';
    case 'min': case 'max': case 'precision':
      return config[key] ?? (cardKind(config) === 'gauge' ? {min:0,max:100,precision:1}[key] : undefined);
    case 'threshold_background': return config.background !== false;
    case 'transition': return config.transition ?? 'smooth';
    case 'header_buttons': case 'title_size': return config[key] ?? 'standard';
    case 'control_layout': case 'sub_button_layout': return config[key] ?? 'inline';
    case 'art_align': case 'light_reading': return config[key] ?? 'default';
    case 'visibility_preset': return visibilityPreset(config.visibility);
    case 'square_mode': return config.controls === 'measure' ? 'measure' : 'default';
    case 'controls': return config.controls === false ? 'none' : config.controls ?? 'auto';
    case 'type': case 'compact_mode': return config[key] ?? 'default';
    case 'value_style': return config[key] ?? 'text';
    case 'control': return config[key] ?? 'auto';
    default: return config[key];
  }
}

function assign(target, key, value) {
  if (value === undefined || value === null || value === '') delete target[key];
  else target[key] = value;
}

// Only the displayed field that changed is patched. Unexposed YAML properties
// (including keys inside an illustration or an alert policy) retain their values.
export function editField(config, key, value) {
  if (equal(display(config, key), value)) return config;
  const next = { ...config };
  switch (key) {
    case 'alert_badge': {
      if (value === true && config.alert_manager === false) delete next.alert_manager;
      else next.alert_manager = { ...(object(config.alert_manager) ? config.alert_manager : {}), show_badge: value };
      break;
    }
    case 'image_url': {
      const target = artworkKey(config);
      if (object(config[target])) {
        next[target] = {...config[target]};
        assign(next[target], 'image', value);
      } else assign(next, target, value);
      break;
    }
    case 'destination_mode':
      if (value === 'action') next.tap_action = {action:'more-info'};
      else delete next.tap_action;
      break;
    case 'path':
      if (value) next.tap_action = {...config.tap_action,action:'navigate',navigation_path:value};
      else delete next.tap_action;
      break;
    case 'secondary_entity': case 'secondary_text': {
      if (!object(config.secondary) && key === 'secondary_text' && !isEntityId(config.secondary)) assign(next, 'secondary', value);
      else {
        const detail = object(config.secondary) ? {...config.secondary} : {};
        if (isEntityId(config.secondary)) detail.entity = config.secondary;
        else if (config.secondary != null && !object(config.secondary)) detail.text = config.secondary;
        assign(detail, key.slice('secondary_'.length), value);
        if (Object.keys(detail).length) next.secondary = detail;
        else delete next.secondary;
      }
      break;
    }
    case 'temperature_entity': case 'humidity_entity': {
      const current = config.sub_buttons ?? [];
      const index = current.findIndex(button => roomMeasurementKey(button) === key);
      const button = index < 0 ? {css_class: key === 'temperature_entity' ? 'room-temperature' : 'room-humidity'} : {...current[index]};
      assign(button,'entity',value);
      next.sub_buttons = [...current];
      if (index >= 0) next.sub_buttons[index] = button;
      else if (value) next.sub_buttons.push(button);
      break;
    }
    case 'threshold_background': assign(next,'background',value === false ? false : undefined); break;
    case 'layout': assign(next,key,value === 'stacked' ? undefined : value); break;
    case 'title_size': assign(next,key,value === 'large' ? value : undefined); break;
    case 'controls': assign(next,key,value === 'auto' ? undefined : value === 'none' ? false : value); break;
    case 'square_mode': assign(next, 'controls', value === 'measure' ? 'measure' : undefined); break;
    case 'visibility_preset':
      if (value === 'always') delete next.visibility;
      else if (value === 'active') next.visibility = [{ condition:'state', state_not:[...inactive] }];
      else if (value === 'on' || value === 'playing') next.visibility = [{ condition:'state', state:value }];
      break;
    default: assign(next, key, value);
  }
  return next;
}

const labels = {
  ...equipmentLabels,
  badge:['Pastille d’état','Status badge'],
  gaugeReadings:['Mesures sous la jauge','Readings below the gauge'],
  readingSections:['Sections','Sections'],
  readingRows:['Lignes','Rows'],
  sectionName:['Titre de la section (facultatif)','Section title (optional)'],
  addReading:['Ajouter une mesure','Add a reading'],
  addReadingRow:['Ajouter une ligne','Add a row'],
  addReadingSection:['Ajouter une section','Add a section'],
  newReading:['Nouvelle mesure','New reading'],
  newReadingRow:['Nouvelle ligne','New row'],
  readingSection:['Section','Section'],
  cancelReading:['Annuler l’ajout','Cancel adding'],
  gaugeBoundsError:['Le minimum doit être inférieur au maximum.','The minimum must be lower than the maximum.'],
  destination_mode:['Comportement du bouton','Button behavior'],
  presentation:['Présentation','Presentation'], entity:['Entité','Entity'], automation_entity:['Entité du mode automatique','Automatic mode entity'], name:['Nom','Name'], icon:['Icône','Icon'],
  variant:['Variante','Variant'],
  alert_badge:["Afficher le badge d’alerte",'Show alert badge'], hide_empty:['Masquer le carrousel vide','Hide empty carousel'],
  secondary_text:['Texte secondaire personnalisé','Custom secondary text'], secondary_entity:['Entité secondaire','Secondary entity'],
  image_url:["URL de l’illustration",'Artwork URL'],
  compact_mode:['Disposition','Arrangement'], controls:['Commandes','Controls'], value_style:['Style de la valeur','Value style'],
  square_mode:['Disposition','Arrangement'], auto_height:['Hauteur automatique','Automatic height'], color:['Couleur','Color'],
  control:['Bouton dans la tuile','Inline button'], activity_visibility:['Visibilité','Visibility'],
  attribute:['Attribut (facultatif)','Attribute (optional)'],
  visibility_preset:['Afficher cette activité','Show this activity'],
  type:['Type de sous-bouton','Sub-button type'], show_state:["Afficher l’état",'Show state'],
  tap_action:['Appui','Tap'], hold_action:['Appui long','Hold'], double_tap_action:['Double appui','Double tap'],
  actions:['Actions','Actions'], appearance:['Apparence','Appearance'], advanced:['Options avancées','Advanced options'],
  measurements:['Mesures','Measurements'], items:['Activités','Activities'],
  sub_buttons:['Sous-boutons','Sub-buttons'], addItem:['Ajouter une activité','Add activity'],
  addSub:['Ajouter un sous-bouton','Add sub-button'], newItem:['Nouvelle activité','New activity'],
  newSub:['Nouveau sous-bouton','New sub-button'], remove:['Supprimer','Remove'], up:['Monter','Move up'], down:['Descendre','Move down'],
  mode_buttons:['Boutons de mode','Mode buttons'], addMode:['Ajouter un mode','Add mode'], newMode:['Nouveau mode','New mode'],
  mode_value:['État correspondant à ce mode','State matching this mode'],
  mode_badge:['Badge Auto / Manuel','Auto / Manual badge'],
  state:['État','State'],
};

const entityLabels = {
  thermostat:['Thermostat','Thermostat'], cover:['Volet','Cover'],
  humidifier:['Humidificateur','Humidifier'], weather:['Entité météo','Weather entity'],
  wind_rose:['Entité de direction du vent','Wind direction entity'],
};

const choices = {
  ...equipmentChoices,
  destination_mode:[['navigate','Ouvrir une destination','Open a destination'],['action','Exécuter une action','Perform an action']],
  controls:[['auto','Automatiques','Automatic'],['none','Aucune','None'],['toggle','Interrupteur','Switch'],['number','Nombre','Number'],
    ['cover','Volet','Cover'],['climate','Thermostat','Thermostat'],['humidity',"Consigne d’humidité",'Target humidity'],
    ['media','Lecteur multimédia','Media player'],['select','Liste','Select']],
  compact_mode:[['default','Standard','Standard'],['value','Valeur en grand','Large value'],['metrics','Mesures','Measurements']],
  value_style:[['text','Texte','Text'],['button','Bouton','Button']],
  square_mode:[['default','Standard','Standard'],['measure','Mesure','Measurement']],
  control:[['auto','Automatique','Automatic'],['none','Aucune','None'],['power','Marche / arrêt','Power'],
    ['play_pause','Lecture / pause','Play / pause'],['volume','Volume','Volume']],
  visibility_preset:[['always','Toujours','Always'],['active','Quand elle est active','When active'],
    ['on','Quand elle est allumée','When on'],['playing','Pendant la lecture','While playing']],
  type:[['default','Standard','Standard'],['switch','Interrupteur','Switch']],
};

function field(name, lng, valuesOverride) {
  const editorOption = options[name];
  const values = valuesOverride ?? choices[name] ?? editorOption?.options;
  let selector;
  if (values) selector = {select:{mode:'dropdown', options:values.map(([value,fr,en]) => ({value, label:lng ? en : fr}))}};
  else if (editorOption?.selector) selector = editorOption.selector;
  else if (name === 'text') selector = {text:{multiline:true}};
  else if (name === 'path') selector = {navigation:{}};
  else if (name === 'entity' || name.endsWith('_entity')) selector = {entity:{}};
  else if (name === 'room_control_columns') selector = {number:{mode:'box',min:1,max:6,step:1}};
  else if (['information','palette'].includes(name)) selector={object:{}};
  else if (name === 'icon') selector = {icon:{}};
  else if (['alert_badge','hide_empty','auto_height','show_state','media_progress'].includes(name)) selector = {boolean:{}};
  else if (name.endsWith('_action')) selector = {ui_action:{}};
  else selector = {text:{}};
  return {name, label:labels[name]?.[lng] ?? (lng ? editorOption?.en : editorOption?.fr) ?? name, selector};
}

const asItem = item => typeof item === 'string' ? {entity:item} : (item || {});
const actions = ['tap_action','hold_action','double_tap_action'];
const defaultOn = new Set(['show_background','hover','value_background','enabled']);
function formValue(source,name) {
  const value = display(source,name);
  if (value !== undefined) return value;
  const kind = cardKind(source);
  if (name === 'show_name') return kind ? true : !!source.name;
  if (name === 'show_icon') return kind === 'square' ? !(source.illustration || source.image) : undefined;
  if (name === 'show_state' && ['compact','square','panel'].includes(kind)) return true;
  return defaultOn.has(name) ? true : undefined;
}


// The Lovelace editor loads its form bundle on demand. A custom card may be
// the very first card edited after opening a dashboard.
let formLoading;
export function ensureEditorForm() {
  if (customElements.get('ha-form')) return Promise.resolve();
  if (!formLoading) {
    formLoading = (async () => {
      const helpers = await window.loadCardHelpers();
      const nativeCard = await helpers.createCardElement({type:'entities', entities:[]});
      await nativeCard.constructor.getConfigElement();
      if (!customElements.get('ha-form')) throw new Error('Home Assistant form unavailable');
    })().finally(() => { formLoading = undefined; });
  }
  return formLoading;
}

let conditionsLoading;
function ensureConditionsEditor() {
  if (customElements.get('ha-card-conditions-editor')) return Promise.resolve();
  conditionsLoading ??= (async () => {
    const helpers = await window.loadCardHelpers();
    const card = await helpers.createCardElement({type:'conditional',conditions:[],card:{type:'markdown',content:''}});
    await card.constructor.getConfigElement();
    if (!customElements.get('ha-card-conditions-editor')) throw new Error('Conditions editor unavailable');
  })().finally(() => { conditionsLoading = undefined; });
  return conditionsLoading;
}

class SignatureCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:'open'});
    this._forms = [];
  }

  setConfig(config) {
    if (!equal(this._config,config)) {
      this._draft = this._rangeDraft = this._readingDraft = this._gaugeBoundsDraft = undefined;
    }
    this._config = config;
    this._render();
  }
  set hass(value) {
    const language = (value?.language || value?.locale?.language || 'en').startsWith('fr') ? 0 : 1;
    this._hass = value;
    if (language !== this._language) this._structure = undefined;
    this._language = language;
    if (!this._structure) this._render();
    else {
      for (const {form} of this._forms) form.hass = value;
      this._custom?.forEach(({element}) => { element.hass = value; });
      this._conditionEditors?.forEach(({editor}) => { editor.hass = value; });
    }
  }
  connectedCallback() { this._loadError = false; this._render(); }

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
      const message = document.createElement('p');
      message.setAttribute('role','alert');
      message.textContent = this._language ? 'The Home Assistant form could not be loaded.' : 'Le formulaire Home Assistant n’a pas pu être chargé.';
      this.shadowRoot.replaceChildren(message);
      this._button(this.shadowRoot, this._language ? 'Retry' : 'Réessayer', () => {
        this._loadError = false;
        this._render();
      });
    });
  }

  _emit(config) {
    if (equal(this._config, config)) return;
    this._config = config;
    this._render();
    this.dispatchEvent(new CustomEvent('config-changed', {detail:{config}, bubbles:true, composed:true}));
  }

  _details(parent, title, key, icon) {
    const group = document.createElement('details');
    group.dataset.key = key;
    group.open = this._open.has(key);
    const summary = document.createElement('summary');
    if (icon) {
      const glyph = document.createElement('ha-icon');
      glyph.icon = icon;
      glyph.setAttribute('aria-hidden','true');
      summary.append(glyph);
    }
    summary.append(title);
    group.append(summary);
    parent.append(group);
    return group;
  }

  _form(parent, fields, read, save, fieldLabels = {}) {
    const form = document.createElement('ha-form');
    form.hass = this._hass;
    form.schema = fields.map(entry => Array.isArray(entry) ? field(entry[0], this._language, entry[1]) : field(entry, this._language));
    const source = read();
    const domain = cardEntityDomains[cardKind(source)];
    for (const spec of form.schema) {
      if (spec.name === 'entity' && domain) spec.selector = {entity:{filter:[{domain}]}};
      if (spec.selector.icon && isTemplate(source[spec.name])) spec.selector = {text:{multiline:true}};
    }
    form.computeLabel = schema => fieldLabels[schema.name] ?? schema.label;
    form.addEventListener('value-changed', event => {
      event.stopPropagation();
      if (event.target !== form || !event.detail?.value) return;
      const before = read();
      let next = before;
      for (const {name} of form.schema) {
        const previous = formValue(before, name);
        const value = event.detail.value[name];
        if (value === undefined && (previous === undefined || !Object.hasOwn(renderedFormValues(form), name))) continue;
        if (previous == null && (value === '' || value === false)) continue;
        if (!equal(previous, value)) next = editField(next, name, value);
      }
      if (next !== before) save(next);
    });
    this._forms.push({form, read});
    parent.append(form);
  }

  _nested(parent, option, key, read, save, fields) {
    const group = this._details(parent,field(option,this._language).label,key+option);
    const get = () => read()[option] || {};
    const update = value => {
      const next = {...read()};
      assign(next,option,Object.keys(value).length ? value : undefined);
      save(next);
    };
    if (option === 'range') {
      const range = () => this._rangeDraft ?? get();
      this._form(group,fields,range,value => {
        let valid = !!value.entity;
        try { validateConfig({...read(),range:value}); } catch { valid = false; }
        if (valid) {
          this._rangeDraft = undefined;
          update(value);
        } else {
          this._rangeDraft = value;
          this._render();
        }
      });
      this._button(group,labels.remove[this._language],() => {
        this._rangeDraft = undefined;
        update({});
        this._render();
      });
    } else this._form(group,fields,get,update);
    return {group,get,update};
  }

  _thresholds(parent,key,read,save) {
    const {group,get,update} = this._nested(parent,'color_thresholds',key,read,save,
      ['enabled','entity','transition','threshold_background']);
    const values = () => Array.isArray(get().values) ? get().values : [];
    const set = entries => {
      this._structure = undefined;
      update({...get(),values:entries});
    };
    for (const [index,value] of values().entries()) {
      const row = this._details(group,String(value.value ?? index + 1),key+'threshold'+index);
      this._form(row,['value','color'],() => values()[index],stop => update({...get(),values:values().map((entry,i) => i === index ? stop : entry)}));
      this._button(row,labels.remove[this._language],() => set(values().filter((_,i) => i !== index)),{icon:'mdi:delete-outline'});
    }
    this._button(group,this._language ? 'Add threshold' : 'Ajouter un seuil',() => {
      const index = values().length;
      set([...values(),{}]);
      const added = this.shadowRoot.querySelector('details[data-key="'+key+'threshold'+index+'"]');
      if (added) added.open = true;
    });
  }

  _button(parent, text, action, {icon, disabled} = {}) {
    const button = document.createElement('button');
    button.type = 'button';
    button.disabled = !!disabled;
    button.title = text;
    if (icon) {
      button.setAttribute('aria-label', text);
      const glyph = document.createElement('ha-icon');
      glyph.icon = icon;
      button.append(glyph);
    } else button.textContent = text;
    button.addEventListener('click', action);
    parent.append(button);
  }

  _roomMeasurements(parent, read, save, measurements) {
    const t = key => labels[key][this._language];
    const section = document.createElement('section');
    const heading = document.createElement('h3');
    heading.textContent = t('measurements');
    section.append(heading);
    parent.append(section);
    for (const key of ['temperature_entity','humidity_entity']) {
      const group = document.createElement('div');
      section.append(group);
      this._form(group,[key],read,save);
      const settings = [...measurements].filter(([,measurement]) => measurement === key);
      if (!settings.length) continue;
      const appearance = this._details(group,t(key) + ' · ' + t('appearance'),key);
      for (const [index] of settings) {
        const readOptions = () => asItem(this._config.sub_buttons[index]);
        const row = readOptions();
        const parent = settings.length === 1 ? appearance : this._details(appearance,
          itemTitle(row,this._hass,t(key)), key + index);
        const saveOptions = item => {
          const sub_buttons = [...this._config.sub_buttons];
          sub_buttons[index] = item;
          save({...this._config,sub_buttons});
        };
        this._form(parent,['show_state','icon'],readOptions,saveOptions);
        this._form(this._details(parent,t('actions'),key + index + 'actions'),actions,readOptions,saveOptions);
      }
    }
  }

  _visibility(group,key,read,save,presets=false) {
    const visibility = this._details(group,labels.activity_visibility[this._language],key+'visibility');
    if (presets && visibilityPreset(read().visibility) !== 'custom') {
      this._form(visibility,['visibility_preset'],read,save);
    }
    let started = false;
    const mountConditions = async () => {
      if (!visibility.open || started) return;
      started = true;
      try {
        await ensureConditionsEditor();
      } catch {
        if (visibility.isConnected) {
          const message = document.createElement('p');
          message.textContent = this._language ? 'The conditions editor is unavailable.' : 'L’éditeur de conditions est indisponible.';
          visibility.append(message);
        }
        return;
      }
      if (!visibility.isConnected) return;
      const editor = document.createElement('ha-card-conditions-editor');
      editor.addEventListener('value-changed',event => {
        if (event.target !== editor || !Array.isArray(event.detail?.value)) return;
        event.stopPropagation();
        const item = {...read()};
        const before = item.visibility;
        const conditions = [...event.detail.value];
        for (const [index,rule] of (Array.isArray(before) ? before : [before]).entries()) {
          if (rule?.condition === 'template') conditions.splice(index,0,rule);
        }
        assign(item,'visibility',conditions.length ? conditions : undefined);
        save(item);
      });
      visibility.append(editor);
      this._conditionEditors.push({editor,read});
      this._refreshConditions();
    };
    visibility.addEventListener('toggle',mountConditions);
    mountConditions();
  }

  _refreshConditions() {
    for (const {editor,read} of this._conditionEditors ?? []) {
      editor.hass = this._hass;
      const value = read().visibility ?? read().conditions;
      const conditions = (Array.isArray(value) ? value : value ? [value] : []).filter(rule => rule?.condition !== 'template');
      if (!equal(editor.conditions,conditions)) editor.conditions = structuredClone(conditions);
    }
  }

  _list(parent, key, measurements) {
    const nav = key === 'items' && cardKind(this._config) === 'navigation';
    const activities = key === 'items' && !nav;
    const modes = key === 'mode_buttons';
    const list = this._config[key] || [];
    if (!Array.isArray(list)) return;
    const t = key => labels[key][this._language];
    const section = modes ? this._details(parent,t(key),key) : document.createElement('section');
    if (modes) {
      this._form(section,['mode_entity','mode_state'],() => this._config,next => this._emit(next));
    } else {
      const heading = document.createElement('h3');
      heading.textContent = t(nav ? 'links' : key);
      section.append(heading); parent.append(section);
    }
    const draft = activities && this._draft;
    const indices = Array.from({length:list.length + Number(!!draft)},(_,index) => index)
      .filter(index => !measurements.has(index));
    for (const [position,index] of indices.entries()) {
      const fresh = index >= list.length;
      const read = () => asItem(fresh ? this._draft : this._config[key]?.[index]);
      const row = read();
      const fallback = t(modes ? 'newMode' : nav ? 'newLink' : activities ? 'newItem' : 'newSub');
      const group = this._details(section, itemTitle(row,this._hass,fallback), key + index);
      group.firstElementChild.dataset.row = String(index);
      if (fresh) group.open = true;
      const save = item => {
        if (activities && !item.entity) {
          if (fresh) { this._draft = item; this._render(); }
          return;
        }
        const next = [...(this._config[key] || [])];
        next[index] = item;
        if (fresh) this._draft = undefined;
        this._emit({...this._config, [key]:next});
      };
      if (modes) {
        this._form(group,['name','state','tap_action'],read,save,{state:t('mode_value')});
      } else {
        const kind = cardKind(this._config);
        const extras = {
          compact:[['switch','Interrupteur','Switch'],['mode_badge','Badge de mode','Mode badge'],['select','Liste','Select']],
          square:[['switch','Interrupteur','Switch'],['badge','Badge','Badge']],
          header:[['metric','Mesure','Reading'],['select','Liste','Select']],
          room:[['badge','Badge','Badge'],['command','Commande','Command'],['switch','Interrupteur','Switch'],['select','Liste','Select']],
          panel:[['badge','Badge','Badge'],['command','Commande','Command'],['switch','Interrupteur','Switch'],['select','Liste','Select']],
        };
        const fields = nav ? ['destination_mode',...(display(row,'destination_mode') === 'navigate' ? ['path'] : []),'entity']
          : activities ? ['entity','control'] : ['entity',['type',[choices.type[0],...(extras[kind] || [])]],'show_state'];
        this._form(group, fields, read, save);
        const appearance = this._details(group,t('appearance'),key+index+'appearance');
        if (nav || activities) this._form(appearance,activities ? ['name','icon','image_url','secondary_text'] : ['name','icon'],read,save);
        if (activities) this._visibility(group,key+index,read,save,true);
        if (!nav && !activities) {
          this._form(appearance,['name','icon','show_name','show_icon','show_background','color','icon_color','background',
            ...(['compact','header'].includes(kind) ? ['opacity'] : []),
            'attribute','precision','fixed_precision','numeric_only',
            ...(kind === 'header' ? ['badge_start','badge_end','badge_start_color','badge_end_color','feedback_entity','feedback_seconds','feedback_color'] : []),
            ...(kind === 'compact' ? ['group_name','image_url','width','subtitle','border_color'] : []),
            ...(kind === 'panel' ? ['active','disabled'] : [])],read,save);
          this._thresholds(appearance,key+index,read,save);
          this._visibility(group,key+index,read,save);
        }
        this._form(this._details(group,t('actions'),key + index + 'actions'), nav && display(row,'destination_mode') === 'navigate' ? actions.slice(1) : actions, read, save);
      }
      const bar = document.createElement('div'); bar.className = 'tools'; group.append(bar);
      const change = direction => {
        if (fresh) { this._draft = undefined; this._render(); return; }
        const entries = [...this._config[key]];
        if (direction) {
          const destination = indices[position + direction];
          [entries[index],entries[destination]] = [entries[destination],entries[index]];
        } else entries.splice(index,1);
        this._structure = undefined;
        this._emit({...this._config, [key]:entries});
      };
      if (!fresh) {
        this._button(bar,t('up'),() => change(-1),{icon:'mdi:arrow-up',disabled:position === 0});
        this._button(bar,t('down'),() => change(1),{icon:'mdi:arrow-down',disabled:position === indices.length-1});
      }
      this._button(bar,t('remove'),() => change(0),{icon:'mdi:delete-outline'});
    }
    this._button(section,t(modes ? 'addMode' : nav ? 'addLink' : activities ? 'addItem' : 'addSub'),() => {
      if (activities) {
        this._draft = {};
        this._render();
      } else {
        const entries = [...(this._config[key] || []), {}];
        this._emit({...this._config, [key]:entries});
        const added = this.shadowRoot.querySelector('summary[data-row="' + (entries.length - 1) + '"]');
        if (added) { added.parentElement.open = true; added.focus(); }
      }
    },{disabled:!!draft});
  }

  _readingControls(parent, index, length, change) {
    const bar = document.createElement('div');
    bar.className = 'tools';
    parent.append(bar);
    const t = key => labels[key][this._language];
    this._button(bar,t('up'),() => change(-1),{icon:'mdi:arrow-up',disabled:index === 0});
    this._button(bar,t('down'),() => change(1),{icon:'mdi:arrow-down',disabled:index === length - 1});
    this._button(bar,t('remove'),() => change(0),{icon:'mdi:delete-outline'});
  }

  _openReading(key) {
    const summary = this.shadowRoot.querySelector(`details[data-key="${key}"] > summary`);
    if (summary) {
      summary.parentElement.open = true;
      summary.focus();
    }
  }

  _readingTitle(group, title) {
    this._readingTitles.push({summary:group.firstElementChild,title});
  }

  _readingList(parent, key, get, update, secondary = false) {
    const t = key => labels[key][this._language];
    const draft = this._readingDraft?.key === key;
    const length = get().length;
    const fallback = t(secondary ? 'newReading' : 'newReadingRow');
    for (let index = 0; index < length + Number(draft); index++) {
      const fresh = index === length;
      const read = () => fresh ? this._readingDraft?.item ?? {} : get()[index];
      const title = () => itemTitle(read(),this._hass,fallback);
      const group = this._details(parent,title(),key + '-' + index);
      this._readingTitle(group,title);
      if (fresh) group.open = true;
      this._form(group,[
        'entity','name',...(secondary ? [] : ['state','color']),
        'attribute','unit','precision','fixed_precision','tap_action',
      ],read,item => {
        if (!isEntityId(item.entity) && (secondary || item.entity || !String(item.name ?? '').trim() || !item.tap_action)) {
          if (fresh) this._readingDraft.item = item;
          this._render();
          return;
        }
        const items = [...get()];
        items[index] = item;
        if (fresh) this._readingDraft = undefined;
        update(items);
      });
      if (fresh) {
        this._button(group,t('cancelReading'),() => { this._readingDraft = undefined; this._render(); });
      } else {
        this._readingControls(group,index,length,direction => {
          const items = [...get()];
          const [item] = items.splice(index,1);
          if (direction) items.splice(index + direction,0,item);
          update(items);
        });
      }
    }
    if (!draft && (!secondary || length < 3)) {
      this._button(parent,t(secondary ? 'addReading' : 'addReadingRow'),() => {
        this._readingDraft = {key,item:{}};
        this._render();
        this._openReading(key + '-' + length);
      },{disabled:!!this._readingDraft});
    }
  }

  _readingSections(parent, read, save) {
    const t = key => labels[key][this._language];
    const get = () => read().sections ?? [];
    const panel = this._details(parent,t('readingSections'),'reading-sections');
    const set = sections => save({...read(),sections});
    for (const [index,entry] of get().entries()) {
      const key = 'reading-section-' + index;
      const source = () => get()[index];
      const title = () => itemTitle(source(),this._hass,`${t('readingSection')} ${index + 1}`);
      const group = this._details(panel,title(),key);
      this._readingTitle(group,title);
      const update = section => {
        const sections = [...get()];
        sections[index] = section;
        set(sections);
      };
      this._form(group,[
        'name',['layout',[['stacked','En liste','List'],['inline','Sur une ligne','Inline']]],
        ...(entry.name ? ['collapsible'] : []),
      ],source,section => {
        if (!section.name) delete section.collapsible;
        update(section);
      },{name:t('sectionName')});
      const rows = document.createElement('section');
      const heading = document.createElement('h3');
      heading.textContent = t('readingRows');
      rows.append(heading);
      group.append(rows);
      this._readingList(rows,key,() => source().items,items => update({...source(),items}));
      this._readingControls(group,index,get().length,direction => {
        const sections = [...get()];
        const [section] = sections.splice(index,1);
        if (direction) sections.splice(index + direction,0,section);
        this._readingDraft = undefined;
        set(sections);
      });
    }
    this._button(panel,t('addReadingSection'),() => {
      const index = get().length;
      set([...get(),{items:[]}]);
      this._openReading('reading-section-' + index);
    });
  }

  _gaugeBounds(parent, read, save) {
    const wrapper = document.createElement('div');
    const bounds = () => ({...read(),...this._gaugeBoundsDraft});
    this._form(wrapper,['min','max'],bounds,next => {
      const {min = 0,max = 100} = next;
      if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min || !Number.isFinite(max - min)) {
        this._gaugeBoundsDraft = {min:next.min,max:next.max};
        this._render();
      } else {
        this._gaugeBoundsDraft = undefined;
        const config = {...read()};
        assign(config,'min',next.min);
        assign(config,'max',next.max);
        save(config);
      }
    });
    this._gaugeBoundsError = document.createElement('p');
    this._gaugeBoundsError.setAttribute('role','alert');
    this._gaugeBoundsError.className = 'reading-error';
    this._gaugeBoundsError.textContent = labels.gaugeBoundsError[this._language];
    wrapper.append(this._gaugeBoundsError);
    parent.append(wrapper);
  }

  _component(parent, tag, option) {
    const element = document.createElement(tag);
    element.addEventListener('value-changed', event => {
      if (event.target !== element) return;
      event.stopPropagation();
      if (!option) { this._emit(event.detail.value); return; }
      const next = {...this._config};
      assign(next, option, event.detail.value);
      this._emit(next);
    });
    this._custom.push({element,option});
    parent.append(element);
    return element;
  }

  _render() {
    if (!this._config || !this._hass || !this.isConnected) return;
    if (!customElements.get('ha-form')) { this._loadForm(); return; }
    const config = this._config;
    const kind = cardKind(config);
    const activities = kind === 'activities';
    const nav = kind === 'navigation';
    const modes = kind === 'thermostat';
    const listKey = modes ? 'mode_buttons' : activities || nav ? 'items' : 'sub_buttons';
    const dataView = ['weather','wind_rose','flow'].includes(kind);
    if (!activities) this._draft = undefined;
    if (!['details','gauge'].includes(kind)) this._readingDraft = undefined;
    const list = config[listKey];
    const measurements = new Map();
    if (kind === 'room' && Array.isArray(list)) {
      for (const item of tileButtons(config)) {
        const key = roomMeasurementKey(item);
        if (key) measurements.set(item.index - 1,key);
      }
    }
    const activityStructure = item => activities && visibilityPreset(item?.visibility) === 'custom';
    const fields = appearanceFields(kind,config);
    const showPin = ['compact','header','panel','thermostat','cover','humidifier'].includes(kind) || config.pin != null;
    const showReactions = ['header','navigation'].includes(kind) || config.reactions != null;
    const structure = JSON.stringify([this._language, kind, config.mode,
      fields, showPin, showReactions, kind === 'header' && !!config.entity,
      config.media_layout, config.entity?.startsWith('media_player.'),config.color_thresholds?.values?.length,isTemplate(config.icon),
      Array.isArray(list) ? list.map((row,index) => [activityStructure(row),
        nav && !!row?.tap_action && row.tap_action.action !== 'navigate',isTemplate(row?.icon),row?.color_thresholds?.values?.length,measurements.get(index)]) : typeof list,
      this._draft && activityStructure(this._draft),
      kind === 'gauge' && config.information?.length,
      ['details','gauge'].includes(kind) && config.sections?.map(section => [section.items.length,!!section.name]),
      this._readingDraft?.key]);
    const read = () => this._config;
    const save = next => this._emit(next);
    if (this._structure !== structure) {
      this._open = new Set([...this.shadowRoot.querySelectorAll('details[open]')].map(el => el.dataset.key));
      this._structure = structure;
      this._forms = [];
      this._custom = [];
      this._conditionEditors = [];
      this._readingTitles = [];
      this._gaugeBoundsError = undefined;
      const style = document.createElement('style');
      style.textContent = editorStyles;
      const body = document.createElement('div');
      this.shadowRoot.replaceChildren(style,body);
      const t = key => labels[key][this._language];
      const essentials = [];
      if (!activities && !nav && !['flow','details'].includes(kind) && (kind !== 'header' || config.entity)) essentials.push('entity');
      if (kind === 'header') essentials.push('name');
      if (kind === 'thermostat' || kind === 'cover') essentials.push('automation_entity');
      if (modes) essentials.push(['variant', [['ruler','Réglette','Ruler'],['dial','Cadran circulaire','Circular dial']]],'climate_controls');
      if (kind === 'cover') essentials.push(['variant', [['ruler','Réglette','Ruler'],['illustrated','Volet illustré','Illustrated cover']]]);
      if (kind === 'humidifier') essentials.push('light_entity');
      if (kind === 'gauge') essentials.push('precision','unit','label');
      if (kind === 'details') essentials.push('name','precision');
      if (kind === 'compact') essentials.push('compact_mode','controls');
      if (kind === 'square') essentials.push('square_mode');
      const extras = equipmentFields(kind, config);
      if (kind !== 'room') essentials.push(...extras);
      if (essentials.length) this._form(body,essentials,read,save,{entity:entityLabels[kind]?.[this._language]});
      if (kind === 'gauge') {
        this._gaugeBounds(body,read,save);
        const readings = this._details(body,t('gaugeReadings'),'gauge-readings');
        this._readingList(readings,'information',() => read().information ?? [],information => save({...read(),information}),true);
      }
      if (kind === 'details') this._readingSections(body,read,save);
      if (kind === 'room') this._roomMeasurements(body,read,save,measurements);
      if (dataView) this._component(body,'signature-data-editor');
      const usesButtons = !dataView && !['thermostat','cover','humidifier','gauge','details'].includes(kind) && (kind !== 'hue' || config.mode === 'animation');
      if (usesButtons) this._list(body,listKey,measurements);

      const groups = document.createElement('div');
      groups.className = 'editor-options';
      body.append(groups);
      if (modes) this._list(groups,listKey,measurements);
      const appearance = this._details(groups,t('appearance'),'appearance','mdi:palette-outline');
      const identity = ['header','details'].includes(kind) ? [] : ['name'];
      if (!dataView && !activities && !nav && !(kind === 'hue' && config.mode === 'scene')) identity.push('icon');
      if (kind === 'cover') identity.push('subtitle');
      const displayFields = [...identity,...fields.filter(name => name !== 'color_thresholds')];
      if (kind === 'room') displayFields.push(...extras);
      if (kind === 'compact') displayFields.push('value_style');
      if (kind === 'gauge') displayFields.push('subtitle','color','attribute');
      if (kind === 'details') displayFields.push('color');
      if (kind === 'square') displayFields.push('auto_height');
      this._form(appearance,displayFields,read,save,{name:this._language ? 'Display name (optional)' : 'Nom affiché (facultatif)'});
      if (fields.includes('color_thresholds')) this._thresholds(appearance,kind,read,save);
      if (dataView) this._component(appearance,'signature-data-editor').setAttribute('appearance','');

      const advanced = this._details(groups,t('advanced'),'advanced','mdi:tune-variant');
      this._form(advanced,activities ? ['hide_empty','alert_badge'] : ['alert_badge'],read,save);
      if (!activities && !nav && kind !== 'details') this._form(this._details(advanced,t('actions'),'actions'),['panel','gauge'].includes(kind) ? [...actions,'value_tap_action'] : actions,read,save);
      if (kind === 'thermostat' || kind === 'cover') this._nested(advanced,'mode_badge',kind,read,save,['state','tap_action']);
      if (kind === 'gauge') {
        this._nested(advanced,'badge',kind,read,save,['entity','name','color','tap_action']);
        this._readingSections(advanced,read,save);
      }
      if (kind === 'compact') {
        const controls = this._details(advanced,t('controls'),'compact-controls');
        this._form(controls,['commands_only','presence_indicators','control_layout','sub_button_layout','sub_button_columns','sub_buttons_position','flat_button_padding'],read,save);
        this._nested(controls,'range',kind,read,save,['entity','min','max','step','unit','label','end_value','color']);
        this._nested(controls,'fill',kind,read,save,['enabled','reference_entity','max']);
        this._nested(controls,'icon_actions',kind,read,save,['label',...actions]);
      }
      for (const option of [...(showPin ? ['pin'] : []),...(showReactions ? ['reactions'] : [])]) {
        const panel = this._details(advanced,t(option),option);
        const make = () => {
          if (!panel.open || panel.children.length > 1) return;
          this._component(panel,'signature-' + option + '-editor',option);
          this._refreshCustom();
        };
        panel.addEventListener('toggle',make);
        make();
      }
    }
    for (const {form,read} of this._forms) {
      const data = {};
      const source = read();
      for (const {name} of form.schema) {
        const value = formValue(source,name);
        if (value !== undefined) data[name] = value;
      }
      setFormValues(form, data);
    }
    this._refreshCustom();
    this._refreshConditions();
    if (this._gaugeBoundsError) this._gaugeBoundsError.hidden = !this._gaugeBoundsDraft;
    for (const {summary,title} of this._readingTitles) summary.textContent = title();
    for (const summary of this.shadowRoot.querySelectorAll('summary[data-row]')) {
      const row = asItem(list?.[Number(summary.dataset.row)] || this._draft);
      summary.textContent = itemTitle(row,this._hass,labels[modes ? 'newMode' : nav ? 'newLink' : activities ? 'newItem' : 'newSub'][this._language]);
      summary.title = summary.textContent;
    }
  }
  _refreshCustom() {
    this._custom?.forEach(({element,option}) => {
      element.hass = this._hass;
      if (option) element.cardConfig = this._config;
      element.value = option ? this._config[option] : this._config;
    });
  }
}

if (!customElements.get('signature-card-editor')) customElements.define('signature-card-editor', SignatureCardEditor);
