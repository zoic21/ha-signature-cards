import {setFormValues, renderedFormValues} from './form-values.js';
import {editorStyles} from './editor-styles.js';
import { hashPin } from './pin-hash.js';

const labels = {
  en: { enabled: 'Protect actions with a PIN', scope: 'Protected actions', card: 'Whole card', buttons: 'Sub-buttons only',
    sub_buttons: 'Sub-buttons (empty for all)', users: 'Home Assistant accounts (empty for everyone)', code: 'New PIN',
    save: 'Save PIN', replace: 'Replace PIN', present: 'A PIN is configured.', missing: 'Set a PIN to allow protected actions.',
    invalid: 'Use digits only.', button: 'Sub-button' },
  fr: { enabled: 'Protéger les actions par un PIN', scope: 'Actions à protéger', card: 'Toute la carte', buttons: 'Sous-boutons uniquement',
    sub_buttons: 'Sous-boutons (vide pour tous)', users: 'Comptes Home Assistant (vide pour tout le monde)', code: 'Nouveau code PIN',
    save: 'Enregistrer le code', replace: 'Remplacer le code', present: 'Un code PIN est défini.', missing: 'Définissez un code pour autoriser les actions protégées.',
    invalid: 'Utilisez uniquement des chiffres.', button: 'Sous-bouton' }
};

export function editPinOptions(previous, changes) {
  const next = { ...(previous && typeof previous === 'object' ? previous : {}), ...changes };
  if (!next.code_hash && /^[0-9]+$/.test(String(next.code ?? ''))) next.code_hash = hashPin(String(next.code));
  delete next.code;
  delete next.new_code;
  return next;
}

function selections(choices, selected) {
  const options = new Map(choices.map(entry => [entry.value, entry]));
  for (const id of selected) if (!options.has(id)) options.set(id, { value: id, label: id });
  return [...options.values()];
}

const strings = list => Array.isArray(list) ? list.map(String) : [];

class SignaturePinEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  set value(newValue) {
    if (this._input && this._value?.code_hash !== newValue?.code_hash) this._input.value = '';
    this._value = newValue;
    this._render();
  }
  set cardConfig(config) { this._cardConfig = config; this._render(); }
  set hass(hass) {
    this._hass = hass;
    this._render();
  }
  connectedCallback() { this._render(); }
  disconnectedCallback() { if (this._input) this._input.value = ''; }

  _build() {
    const form = document.createElement('ha-form');
    form.computeLabel = field => field.label;
    form.addEventListener('value-changed', event => {
      event.stopPropagation();
      if (event.target !== form) return;
      const changes = {};
      const previous = renderedFormValues(form);
      for (const field of form.schema) {
        const key = field.name;
        const value = event.detail.value[key] ?? (field.selector.select?.multiple ? [] : previous[key]);
        if (JSON.stringify(value) !== JSON.stringify(previous[key])) changes[key] = value;
      }
      if (Object.keys(changes).length) this._emit(changes);
    });
    this._form = form;
    const label = document.createElement('label');
    const text = document.createElement('span');
    const input = document.createElement('input');
    input.type = 'password';
    input.autocomplete = 'new-password';
    input.inputMode = 'numeric';
    input.addEventListener('input', () => this._updateCode());
    label.append(text, input);
    const save = document.createElement('button');
    save.type = 'button';
    save.addEventListener('click', () => {
      if (!/^[0-9]+$/.test(input.value)) return;
      const code_hash = hashPin(input.value);
      input.value = '';
      this._emit({code_hash});
    });
    const status = document.createElement('span');
    status.setAttribute('role','status');
    const controls = document.createElement('div');
    controls.append(label, save, status);
    const style = document.createElement('style');
    style.textContent = editorStyles + `
      div { display: flex; flex-wrap: wrap; align-items: end; gap: 8px; }
      div[hidden] { display: none; }
      label { display: grid; flex: 1 1 140px; min-width: 0; gap: 4px; }
      input {
        box-sizing: border-box;
        width: 100%;
        min-height: 44px;
        padding: 4px 12px;
        border: 1px solid var(--divider-color);
        border-radius: 9px;
        color: var(--primary-text-color);
        background: var(--secondary-background-color);
        font: inherit;
      }
      span[role=status] { flex-basis: 100%; color: var(--secondary-text-color); font-size: .875em; }
    `;
    this.shadowRoot.append(style, form, controls);
    Object.assign(this, { _controls: controls, _input: input, _inputLabel: text, _save: save, _status: status });
  }

  _emit(patch) {
    this._value = editPinOptions(this._value, patch);
    this._render();
    this.dispatchEvent(new CustomEvent('value-changed', {detail:{value:this._value}, bubbles:true, composed:true}));
  }

  _loadUsers() {
    const hass = this._hass;
    const identity = hass.user?.id;
    if (this._connection === hass.connection && this._user === identity && this._admin === hass.user?.is_admin) return;
    this._connection = hass.connection;
    this._user = identity;
    this._admin = hass.user?.is_admin;
    this._users = [];
    if (!this._admin || !hass.callWS) return;
    const connection = hass.connection;
    hass.callWS({type:'config/auth/list'}).then(users => {
      if (this._connection !== connection || this._user !== identity || !this._admin) return;
      this._users = users.filter(user => user.is_active !== false && !user.system_generated)
        .map(user => ({value:user.id, label:user.name || user.id}));
      this._render();
    }).catch(() => { /* Manual IDs remain available through the selector. */ });
  }

  _updateCode() {
    const set = !!(this._value?.code_hash || this._value?.code != null);
    const draft = this._input.value;
    this._save.disabled = !/^[0-9]+$/.test(draft);
    this._save.textContent = set ? this._words.replace : this._words.save;
    this._status.textContent = draft && this._save.disabled ? this._words.invalid : set ? this._words.present : this._words.missing;
  }

  _render() {
    if (!this.isConnected || !this._hass) return;
    if (!this._form) this._build();
    const form = this._form, config = this._value || {};
    const lang = String(this._hass.language || this._hass.locale?.language || 'en').startsWith('fr') ? 'fr' : 'en';
    const words = this._words = labels[lang];
    const enabled = !!this._value && config.enabled !== false;
    const schema = [{name:'enabled', label:words.enabled, selector:{boolean:{}}}];
    const data = {enabled};
    if (enabled) {
      this._loadUsers();
      const scope = config.scope === 'sub_buttons' ? 'sub_buttons' : 'card';
      schema.push({name:'scope', label:words.scope, selector:{select:{options:[{value:'card',label:words.card},{value:'sub_buttons',label:words.buttons}]}}});
      data.scope = scope;
      if (scope === 'sub_buttons') {
        const target = this._cardConfig || {};
        const fields = target.type === 'custom:signature-thermostat' ? target.mode_buttons : target.sub_buttons ?? target.items;
        const list = (Array.isArray(fields) ? fields : [...(fields?.main || []), ...(fields?.bottom || [])])
          .flatMap(item => item?.buttons ?? item?.group ?? [item]);
        const choices = list.map((item, index) => {
          const id = typeof item === 'string' ? item : item?.entity;
          const name = item?.name || this._hass.states?.[id]?.attributes?.friendly_name || id || words.button;
          return {value:String(index+1), label:(index+1)+' · '+name};
        });
        data.sub_buttons = strings(config.sub_buttons);
        schema.push({name:'sub_buttons',label:words.sub_buttons,selector:{select:{multiple:true,custom_value:true,options:selections(choices,data.sub_buttons)}}});
      }
      const user = this._hass.user;
      const choices = this._users?.length ? this._users : user?.id ? [{value:user.id, label:user.name || user.id}] : [];
      data.users = strings(config.users);
      schema.push({name:'users',label:words.users,selector:{select:{multiple:true,custom_value:true,options:selections(choices,data.users)}}});
    }
    const signature = JSON.stringify(schema);
    if (signature !== this._signature) { this._signature = signature; form.schema = schema; }
    setFormValues(form, data);
    form.hass = this._hass;
    this._controls.hidden = !enabled;
    if (!enabled) this._input.value = '';
    this._inputLabel.textContent = words.code;
    this._updateCode();
  }
}

if (!customElements.get('signature-pin-editor')) customElements.define('signature-pin-editor', SignaturePinEditor);
