import {roomMeasurementEntity, roomMeasurementKey, tileButtons} from './tiles.js';
import {setFormValues, renderedFormValues} from './form-values.js';
import {families, familyOf, layoutOf} from './families.js';
import {equipmentLabels, equipmentFields, equipmentChoices, familyChoices, layoutChoices, presetChoices} from './equipment-fields.js';
import './pin-editor.js';
import './reactions-editor.js';
import './data-editor.js';
const equal = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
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

function activityInformationMode(item) {
  if (Array.isArray(item.information)) return 'custom';
  if (item.secondary === false) return 'none';
  return item.secondary == null ? 'auto' : 'custom';
}

function activityInformationFields(item) {
  if (Array.isArray(item.information)) return item.information;
  const value = item.secondary;
  if (value == null || value === false) return [];
  return [object(value) ? value : isEntityId(value) ? {entity:value} : {text:value}];
}

function artworkKey(config) {
  return config.illustration !== undefined ? 'illustration' : 'image';
}

function display(config, key) {
  switch (key) {
    case 'family': return familyOf(layoutOf(config));
    case 'preset': return config.preset ?? 'default';
    case 'layout': return config.layout ?? 'compact';
    case 'alert_badge': return config.alert_manager !== false && config.alert_manager?.show_badge !== false;
    case 'image_url': {
      const field = config[artworkKey(config)];
      return object(field) ? field.image : field;
    }
    case 'secondary_text': return object(config.secondary) ? config.secondary.text : isEntityId(config.secondary) ? undefined : config.secondary;
    case 'secondary_entity': return isEntityId(config.secondary) ? config.secondary : config.secondary?.entity;
    case 'path': return config.tap_action?.action === 'navigate' ? config.tap_action.navigation_path : config.path;
    case 'temperature_entity': case 'humidity_entity': return roomMeasurementEntity(config,key);
    case 'show_state': return config.show_state ?? (roomMeasurementKey(config) ? true : undefined);
    case 'room_mode': return config.room_mode ?? (config.illustration || config.image ? 'illustrated' : 'classic');
    case 'variant': return config.variant ?? (config.layout === 'header' ? 'page' : 'classic');
    case 'media_layout': return config.media_layout ?? 'classic';
    case 'mode': return config.mode ?? 'light';
    case 'role': return config.role ?? 'next';
    case 'secondary_attribute': return config.secondary?.attribute;
    case 'activity_information_mode': return activityInformationMode(config);
    case 'visibility_preset': return visibilityPreset(config.visibility);
    case 'square_mode': return config.controls === 'measure' ? 'measure' : 'default';
    case 'controls': return config.controls === false ? 'none' : ['native',undefined].includes(config.controls) ? 'auto' : config.controls;
    case 'type': case 'compact_mode': return config[key] ?? 'default';
    case 'value_style': return config[key] ?? 'text';
    case 'control': return config[key] ?? 'auto';
    case 'format': return config[key] ?? 'state';
    default: return config[key];
  }
}

function assign(target, key, value) {
  if (value === undefined || value === null || value === '') delete target[key];
  else target[key] = value;
}

// Only the displayed field that changed is patched. Unexposed YAML properties
// (including keys inside an illustration or an alert policy) retain their values.
export function editField(config, key, value, hass) {
  if (equal(display(config, key), value)) return config;
  const next = { ...config };
  switch (key) {
    case 'family': return editField(config, 'layout', families[value]?.[0] ?? 'compact', hass);
    case 'preset':
      if (value === 'default') delete next.preset;
      else {
        next.preset = value;
        const domain = value === 'hue' ? 'light.' : 'calendar.';
        const first = Object.keys(hass?.states || {}).find(id => id.startsWith(domain));
        if (first && !next.entity?.startsWith(domain)) next.entity = first;
        if (value === 'irrigation' && !next.calendar && first) next.calendar = first;
      }
      break;
    case 'layout':
      next.layout = value;
      if (!['compact','panel'].includes(value)) delete next.preset;
      if (value === 'navigation' && !Array.isArray(next.items)) {
        const path = globalThis.location?.pathname;
        const french = (hass?.language || hass?.locale?.language || '').startsWith('fr');
        next.items = [{name:french ? 'Accueil' : 'Home',icon:'mdi:home',path:path && path !== '/' ? path : '/lovelace/0'}];
      }
      if (value === 'activities' && Array.isArray(next.items)) next.items = next.items.filter(item => item?.entity);
      if (value === 'daily_history' && !next.entity) next.entity = Object.keys(hass?.states || {}).find(id => id.startsWith('sensor.'));
      if (value === 'weather' && !next.entity?.startsWith('weather.')) next.entity = Object.keys(hass?.states || {}).find(id => id.startsWith('weather.'));
      if (value === 'wind_rose' && !next.entity?.startsWith('sensor.')) next.entity = Object.keys(hass?.states || {}).find(id => id.startsWith('sensor.') && /wind|direction/.test(id));
      if (value === 'activities' && !Array.isArray(next.items)) next.items = next.entity ? [{entity: next.entity}] : [];
      if (['compact','square'].includes(value) && !next.entity) {
        const first = next.items?.find(item => item?.entity)?.entity
          ?? Object.keys(hass?.states || {}).find(id => id.startsWith('sensor.'))
          ?? Object.keys(hass?.states || {})[0];
        if (first) next.entity = first;
      }
      break;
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
    case 'path':
      if (config.tap_action?.action === 'navigate') {
        next.tap_action = {...config.tap_action};
        assign(next.tap_action, 'navigation_path', value);
        if (Object.hasOwn(config, 'path')) assign(next, 'path', value);
      } else assign(next, 'path', value);
      break;
    case 'secondary_entity': case 'secondary_attribute': case 'secondary_text': {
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
      // An empty override keeps a legacy measurement cleared without changing its actions or indices.
      if (value) next[key] = value;
      else {
        delete next[key];
        if (roomMeasurementEntity(next,key)) next[key] = null;
      }
      break;
    }
    case 'square_mode': assign(next, 'controls', value === 'measure' ? 'measure' : undefined); break;
    case 'activity_information_mode': {
      delete next.secondary;
      delete next.information;
      if (value === 'custom') next.information = activityInformationFields(config);
      if (value === 'none') next.secondary = false;
      break;
    }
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
  styles:['CSS personnalisé','Custom CSS'],
  layout:['Présentation','Layout'], entity:['Entité','Entity'], name:['Nom','Name'], icon:['Icône','Icon'],
  alert_badge:["Afficher le badge d’alerte",'Show alert badge'], hide_empty:['Masquer le carrousel vide','Hide empty carousel'],
  secondary_text:['Texte secondaire personnalisé','Custom secondary text'], secondary_entity:['Entité secondaire','Secondary entity'],
  secondary_attribute:['Attribut secondaire','Secondary attribute'], image_url:["URL de l’illustration",'Artwork URL'],
  compact_mode:['Disposition','Arrangement'], controls:['Commandes','Controls'], value_style:['Style de la valeur','Value style'],
  square_mode:['Disposition','Arrangement'], auto_height:['Hauteur automatique','Automatic height'], color:['Couleur','Color'],
  control:['Bouton dans la tuile','Inline button'], activity_visibility:['Visibilité','Visibility'],
  activity_information:['Informations','Information'], activity_information_mode:['Informations affichées','Displayed information'],
  activity_command:['Action du bouton','Button action'], add_information:['Ajouter une information','Add information'],
  attribute:['Attribut (facultatif)','Attribute (optional)'], prefix:['Préfixe','Prefix'], text:['Texte ou modèle Jinja','Text or Jinja template'],
  format:['Format','Format'], visibility_preset:['Afficher cette activité','Show this activity'],
  type:['Type de sous-bouton','Sub-button type'], show_state:["Afficher l’état",'Show state'],
  tap_action:['Appui','Tap'], hold_action:['Appui long','Hold'], double_tap_action:['Double appui','Double tap'],
  actions:['Actions','Actions'], appearance:['Apparence','Appearance'], items:['Activités','Activities'],
  sub_buttons:['Sous-boutons','Sub-buttons'], addItem:['Ajouter une activité','Add activity'],
  addSub:['Ajouter un sous-bouton','Add sub-button'], newItem:['Nouvelle activité','New activity'],
  newSub:['Nouveau sous-bouton','New sub-button'], remove:['Supprimer','Remove'], up:['Monter','Move up'], down:['Descendre','Move down'],
};

const choices = {
  ...equipmentChoices, family:familyChoices, preset:presetChoices,
  layout:[['compact','Compact','Compact'],['square','Carré','Square'],['activities','Activités','Activities']],
  controls:[['auto','Automatiques','Automatic'],['none','Aucune','None'],['toggle','Interrupteur','Switch'],['number','Nombre','Number'],
    ['cover','Volet','Cover'],['climate','Thermostat','Thermostat'],['humidity',"Consigne d’humidité",'Target humidity'],
    ['media','Lecteur multimédia','Media player'],['select','Liste','Select']],
  compact_mode:[['default','Standard','Standard'],['value','Valeur en grand','Large value']],
  value_style:[['text','Texte','Text'],['button','Bouton','Button']],
  square_mode:[['default','Standard','Standard'],['measure','Mesure','Measurement']],
  control:[['auto','Automatique','Automatic'],['none','Aucune','None'],['power','Marche / arrêt','Power'],
    ['play_pause','Lecture / pause','Play / pause'],['volume','Volume','Volume'],['action','Action personnalisée','Custom action']],
  activity_information_mode:[['auto','Automatiques','Automatic'],['none','Aucune','None'],['custom','Personnalisées','Custom']],
  format:[['state','Valeur','Value'],['time','Heure','Time']],
  visibility_preset:[['always','Toujours','Always'],['active','Quand elle est active','When active'],
    ['on','Quand elle est allumée','When on'],['playing','Pendant la lecture','While playing']],
  type:[['default','Standard','Standard'],['switch','Interrupteur','Switch']],
};

function field(name, lng, options) {
  const values = options ?? choices[name];
  let selector;
  if (values) selector = {select:{mode:'dropdown', options:values.map(([value,fr,en]) => ({value, label:lng ? en : fr}))}};
  else if (name === 'styles' || name === 'text') selector = {text:{multiline:true}};
  else if (name === 'path') selector = {navigation:{}};
  else if (name === 'calendar') selector = {entity:{domain:'calendar'}};
  else if (name === 'entity' || name.endsWith('_entity')) selector = {entity:{}};
  else if (name === 'room_control_columns') selector = {number:{mode:'box',min:1,max:6,step:1}};
  else if (['footer_width','footer_bottom_offset','mobile_margin'].includes(name)) selector={number:{mode:'box',min:0}};
  else if (name === 'stations') selector={select:{options:[],custom_value:true,multiple:true}};
  else if (name === 'lights') selector={entity:{domain:'light',multiple:true}};
  else if (['information','scenes','palette'].includes(name)) selector={object:{}};
  else if (name === 'icon') selector = {icon:{}};
  else if (['alert_badge','hide_empty','auto_height','show_state','media_progress'].includes(name)) selector = {boolean:{}};
  else if (name.endsWith('_action')) selector = {ui_action:{}};
  else selector = {text:{}};
  return {name, label:labels[name][lng], selector};
}

const asItem = item => typeof item === 'string' ? {entity:item} : (item || {});
const actions = ['tap_action','hold_action','double_tap_action'];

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
    this._itemLists = new Map();
  }

  setConfig(config) {
    if (!equal(this._config,config)) {
      this._itemLists.clear();
      this._draft = undefined;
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
    if (config.layout !== this._config.layout) {
      // Navigation links and activities share the YAML key "items" but have different schemas.
      const previousLayout = layoutOf(this._config);
      if (['navigation','activities'].includes(previousLayout)) this._itemLists.set(previousLayout,this._config.items);
      if (this._itemLists.has(config.layout)) {
        config = {...config};
        assign(config, 'items', this._itemLists.get(config.layout));
      }
    }
    this._config = config;
    this._render();
    this.dispatchEvent(new CustomEvent('config-changed', {detail:{config}, bubbles:true, composed:true}));
  }

  _details(parent, title, key) {
    const group = document.createElement('details');
    group.dataset.key = key;
    group.open = this._open.has(key);
    const summary = document.createElement('summary');
    summary.textContent = title;
    group.append(summary);
    parent.append(group);
    return group;
  }

  _form(parent, fields, read, save, fieldLabels = {}) {
    const form = document.createElement('ha-form');
    form.hass = this._hass;
    form.schema = fields.map(entry => Array.isArray(entry) ? field(entry[0], this._language, entry[1]) : field(entry, this._language));
    form.computeLabel = schema => fieldLabels[schema.name] ?? schema.label;
    form.addEventListener('value-changed', event => {
      event.stopPropagation();
      if (event.target !== form || !event.detail?.value) return;
      const before = read();
      let next = before;
      for (const {name} of form.schema) {
        const previous = display(before, name);
        const value = event.detail.value[name];
        if (value === undefined && (previous === undefined || !Object.hasOwn(renderedFormValues(form), name))) continue;
        if (previous == null && (value === '' || value === false)) continue;
        if (!equal(previous, value)) next = editField(next, name, value, this._hass);
      }
      if (next !== before) save(next);
    });
    this._forms.push({form, read});
    parent.append(form);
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
    for (const key of ['temperature_entity','humidity_entity']) {
      const group = this._details(parent,t(key),key);
      this._form(group,[key],read,save,{[key]:this._language ? 'Sensor' : 'Capteur'});
      const settings = [...measurements].filter(([,measurement]) => measurement === key);
      for (const [index] of settings) {
        const readOptions = () => asItem(this._config.sub_buttons[index]);
        const row = readOptions();
        const parent = settings.length === 1 ? group : this._details(group,
          row.name || this._hass.states?.[row.entity]?.attributes.friendly_name || row.entity || t(key), key + index);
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

  _activitySettings(group, key, read, save) {
    const t = key => labels[key][this._language];
    const visibility = this._details(group,t('activity_visibility'),key+'visibility');
    if (visibilityPreset(read().visibility) !== 'custom') {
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
        assign(item,'visibility',event.detail.value.length ? event.detail.value : undefined);
        save(item);
      });
      visibility.append(editor);
      this._conditionEditors.push({editor,read});
      this._refreshConditions();
    };
    visibility.addEventListener('toggle',mountConditions);
    mountConditions();

    const details = this._details(group,t('activity_information'),key+'information');
    this._form(details,['activity_information_mode'],read,save);
    if (activityInformationMode(read()) === 'custom') {
      const fields = () => activityInformationFields(read());
      const saveFields = information => {
        const item = {...read(),information};
        delete item.secondary;
        save(item);
      };
      for (const [index,spec] of fields().entries()) {
        const current = spec?.entity || read().entity;
        const label = this._hass.states?.[current]?.attributes.friendly_name || current || t('activity_information');
        const field = this._details(details,label,key+'information'+index);
        const readField = () => fields()[index] || {};
        this._form(field,['entity','attribute','format','prefix','text'],readField,next => {
          saveFields(fields().map((entry,i) => i === index ? next : entry));
        });
        this._button(field,t('remove'),() => saveFields(fields().filter((_,i) => i !== index)),{icon:'mdi:delete-outline'});
      }
      this._button(details,t('add_information'),() => {
        const index = fields().length;
        saveFields([...fields(),read().entity ? {entity:read().entity} : {}]);
        const added = this.shadowRoot.querySelector('details[data-key="'+key+'information'+index+'"]');
        if (added) added.open = true;
      });
    }
    if (read().control === 'action') {
      this._form(this._details(group,t('activity_command'),key+'command'),['name','icon','tap_action'],
        () => read().command || {}, command => save({...read(),command}));
    }
  }

  _refreshConditions() {
    for (const {editor,read} of this._conditionEditors ?? []) {
      editor.hass = this._hass;
      const value = read().visibility;
      const conditions = Array.isArray(value) ? value : value ? [value] : [];
      if (!equal(editor.conditions,conditions)) editor.conditions = structuredClone(conditions);
    }
  }

  _list(parent, key, measurements) {
    const nav = key === 'items' && this._config.layout === 'navigation';
    const activities = key === 'items' && !nav;
    const list = this._config[key] || [];
    // Preserve grouped or otherwise advanced sub-button structures edited in YAML.
    if (!Array.isArray(list) || list.some(item => item?.buttons || item?.group) || (!activities && !this._config[key] && this._config.sub_button)) return;
    const t = key => labels[key][this._language];
    const section = document.createElement('section');
    const heading = document.createElement('h3');
    heading.textContent = t(nav ? 'links' : key);
    section.append(heading); parent.append(section);
    const draft = activities && this._draft;
    const indices = Array.from({length:list.length + Number(!!draft)},(_,index) => index)
      .filter(index => !measurements.has(index));
    for (const [position,index] of indices.entries()) {
      const fresh = index >= list.length;
      const read = () => asItem(fresh ? this._draft : this._config[key]?.[index]);
      const row = read();
      const fallback = t(nav ? 'newLink' : activities ? 'newItem' : 'newSub');
      const group = this._details(section, row.name || this._hass.states?.[row.entity]?.attributes.friendly_name || row.entity || fallback, key + index);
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
      const special = this._config.layout === 'square' ? ['badge','Badge','Badge'] : ['mode_badge','Badge de mode','Mode badge'];
      const fields = nav ? ['name','icon',...(!row.tap_action || row.tap_action.action === 'navigate' ? ['path'] : []),'entity'] : activities ? ['entity','name','control','icon','image_url'] :
        ['entity','name',['type',[...choices.type,special]],'icon','show_state'];
      this._form(group, fields, read, save);
      if (activities) this._activitySettings(group,key+index,read,save);
      this._form(this._details(group,t('actions'),key + index + 'actions'), actions, read, save);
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
    this._button(section,t(nav ? 'addLink' : activities ? 'addItem' : 'addSub'),() => {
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

  _component(parent, tag, option) {
    const element = document.createElement(tag);
    const alias = option && 'signature_' + option;
    element.addEventListener('value-changed', event => {
      if (event.target !== element) return;
      event.stopPropagation();
      if (!option) { this._emit(event.detail.value); return; }
      const next = {...this._config};
      delete next[alias];
      assign(next, option, event.detail.value);
      this._emit(next);
    });
    this._custom.push({element,option,alias});
    parent.append(element);
  }

  _render() {
    if (!this._config || !this._hass || !this.isConnected) return;
    if (!customElements.get('ha-form')) { this._loadForm(); return; }
    const config = this._config;
    const layout = config.layout || 'compact';
    const activities = layout === 'activities';
    const nav = layout === 'navigation';
    const listKey = activities || nav ? 'items' : 'sub_buttons';
    const family = familyOf(layout);
    const legacy = !config.preset && ['compact','square'].includes(layout);
    const dataView = ['weather','flow'].includes(family);
    if (!activities) this._draft = undefined;
    const list = config[listKey];
    const measurements = new Map();
    if (layout === 'room' && Array.isArray(list) && !list.some(item => item?.buttons || item?.group)) {
      for (const item of tileButtons(config)) {
        const key = roomMeasurementKey(item);
        if (key) measurements.set(item.index - 1,key);
      }
    }
    const activityStructure = item => activities && [visibilityPreset(item?.visibility) === 'custom',
      activityInformationMode(item || {}), activityInformationFields(item || {}).map(spec=>spec?.entity),
      item?.control === 'action'];
    const structure = JSON.stringify([this._language, layout, config.preset, config.mode, config.role,
      config.media_layout, config.entity?.startsWith('media_player.'),
      Array.isArray(list) ? list.map((row,index) => [!!(row?.buttons || row?.group), activityStructure(row),
        nav && !!row?.tap_action && row.tap_action.action !== 'navigate', measurements.get(index)]) : typeof list,
      !!config.sub_button, this._draft && activityStructure(this._draft)]);
    const read = () => this._config;
    const save = next => this._emit(next);
    if (this._structure !== structure) {
      this._open = new Set([...this.shadowRoot.querySelectorAll('details[open]')].map(el => el.dataset.key));
      this._structure = structure;
      this._forms = [];
      this._custom = [];
      this._conditionEditors = [];
      const style = document.createElement('style');
      style.textContent = ':host{display:block;color:var(--primary-text-color)}ha-form,section,details{display:block;margin-block:8px}details{border:1px solid var(--divider-color);border-radius:12px;padding:8px 12px}summary{cursor:pointer;min-height:32px;line-height:32px}h3{font-size:1rem;font-weight:600;margin:16px 0 4px}.tools{display:flex;gap:4px;justify-content:flex-end}button{min-height:40px;padding:4px 12px;border:0;border-radius:12px;background:var(--secondary-background-color);color:var(--primary-text-color);font:inherit;cursor:pointer}button:disabled{opacity:.42;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color)}button ha-icon{--mdc-icon-size:18px}';
      const body = document.createElement('div');
      this.shadowRoot.replaceChildren(style,body);
      const t = key => labels[key][this._language];
      this._form(body,['family', ...(!activities ? [['layout',layoutChoices.filter(([key]) => families[family].includes(key))]] : [])],read,save);
      if (['compact','panel'].includes(layout)) this._form(body,['preset'],read,save);
      this._form(body, activities ? ['name','hide_empty','alert_badge'] : nav || layout === 'flow' || layout === 'energy_balance' ?
        ['name','alert_badge'] : ['entity','name','icon','alert_badge'],read,save);
      const extras = equipmentFields(config);
      if (extras.length) this._form(body, extras, read, save);
      if (layout === 'room') this._roomMeasurements(body,read,save,measurements);
      if (dataView) this._component(body,'signature-data-editor');
      if (legacy) {
        const specific = layout === 'square' ? ['square_mode','auto_height'] : ['compact_mode','value_style','controls'];
        this._form(body,specific,read,save);
        const appearance = this._details(body,t('appearance'),'appearance');
        this._form(appearance,['image_url','color','secondary_entity','secondary_attribute','secondary_text'],read,save);
        this._form(this._details(body,t('actions'),'actions'),actions,read,save);
      }
      if (!legacy && !activities && !nav && !dataView) {
        this._form(this._details(body,t('appearance'),'appearance'),['image_url','color'],read,save);
        this._form(this._details(body,t('actions'),'actions'),actions,read,save);
      }
      const usesButtons = !config.preset || (config.preset === 'hue' && config.mode === 'animation')
        || (config.preset === 'irrigation' && config.role === 'weekdays');
      if (!dataView && usesButtons) this._list(body,listKey,measurements);
      this._form(this._details(body,t('styles'),'styles'),['styles'],read,save);
      for (const option of ['pin','reactions']) {
        const panel = this._details(body,t(option),option);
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
        const value = display(source,name);
        if (value !== undefined) data[name] = value;
      }
      setFormValues(form, data);
    }
    this._refreshCustom();
    this._refreshConditions();
    for (const summary of this.shadowRoot.querySelectorAll('summary[data-row]')) {
      const row = asItem(list?.[Number(summary.dataset.row)] || this._draft);
      summary.textContent = row.name || this._hass.states?.[row.entity]?.attributes.friendly_name || row.entity || labels[nav ? 'newLink' : activities ? 'newItem' : 'newSub'][this._language];
    }
  }
  _refreshCustom() {
    this._custom?.forEach(({element,option,alias}) => {
      element.hass = this._hass;
      if (option) element.cardConfig = this._config;
      element.value = option ? this._config[option] ?? this._config[alias] : this._config;
    });
  }
}

if (!customElements.get('signature-card-editor')) customElements.define('signature-card-editor', SignatureCardEditor);
