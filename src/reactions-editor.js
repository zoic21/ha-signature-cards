import {setFormValues, renderedFormValues} from './form-values.js';
const words = {
  en: {
    enabled: 'Enable reactions', rule_enabled: 'Enable rule', users: 'Home Assistant accounts (empty for everyone)',
    name: 'Rule name', trigger: 'Trigger', template: 'Jinja template', event: 'Home Assistant event (administrators)', idle: 'Inactivity',
    event_type: 'Event type', event_data: 'Event data filter', seconds: 'Seconds without interaction',
    action: 'Action', on_change: 'Trigger on every change of value', fire_on_load: 'Trigger on the first active result',
    delay: 'Delay before the action', return_after: 'Return after', return_on_false: 'Return when the template becomes inactive',
    return_mode: 'Return destination', previous: 'Previous page', custom: 'Custom action', return_action: 'Return action',
    add: 'Add a rule', remove: 'Remove', up: 'Move up', down: 'Move down', rule: 'Rule'
  },
  fr: {
    enabled: 'Activer les réactions', rule_enabled: 'Activer la règle', users: 'Comptes Home Assistant (vide pour tout le monde)',
    name: 'Nom de la règle', trigger: 'Déclencheur', template: 'Expression Jinja', event: 'Événement Home Assistant (administrateurs)', idle: 'Inactivité',
    event_type: 'Nom de l’événement', event_data: 'Filtre des données de l’événement', seconds: 'Secondes sans interaction',
    action: 'Action', on_change: 'Déclencher à chaque nouvelle valeur', fire_on_load: 'Déclencher dès le premier résultat actif',
    delay: 'Délai avant l’action', return_after: 'Revenir après', return_on_false: 'Revenir lorsque le template devient inactif',
    return_mode: 'Destination du retour', previous: 'Page précédente', custom: 'Action personnalisée', return_action: 'Action de retour',
    add: 'Ajouter une règle', remove: 'Supprimer', up: 'Monter', down: 'Descendre', rule: 'Règle'
  }
};

const same = (left, right) => JSON.stringify(left) === JSON.stringify(right);

function field(name, label, selector) { return {name, label, selector}; }
const select = options => ({select:{options}});
const actionSelector = {ui_action:{default_action:'none'}};
const duration = min => ({number:{min,max:86400,mode:'box',unit_of_measurement:'s'}});

function accountField(labels, known, values) {
  const options = new Map(known.map(user => [user.value,user]));
  for (const id of Array.isArray(values) ? values : []) {
    if (!options.has(id)) options.set(id,{value:id,label:id});
  }
  return field('users',labels.users,{select:{multiple:true,custom_value:true,options:[...options.values()]}});
}

function ruleFields(rule, labels, accounts) {
  const fields = [
    field('enabled',labels.rule_enabled,{boolean:{}}),
    field('name',labels.name,{text:{}}),
    accountField(labels,accounts,rule.users),
    field('trigger',labels.trigger,select(['template','event','idle'].map(value => ({value,label:labels[value]}))))
  ];
  if (rule.trigger === 'template') fields.push(
    field('template',labels.template,{template:{}}),
    field('on_change',labels.on_change,{boolean:{}}),
    field('fire_on_load',labels.fire_on_load,{boolean:{}})
  );
  if (rule.trigger === 'event') fields.push(
    field('event_type',labels.event_type,{text:{}}),
    field('event_data',labels.event_data,{object:{}})
  );
  if (rule.trigger === 'idle') fields.push(field('seconds',labels.seconds,duration(1)));
  fields.push(field('action',labels.action,actionSelector),field('delay',labels.delay,duration(0)),field('return_after',labels.return_after,duration(0)));
  if (rule.trigger === 'template') fields.push(field('return_on_false',labels.return_on_false,{boolean:{}}));
  if (Number(rule.return_after)>0 || rule.return_on_false || rule.return_action || rule.return_mode === 'action') {
    fields.push(field('return_mode',labels.return_mode,select([
      {value:'previous',label:labels.previous},{value:'action',label:labels.custom}
    ])));
    if (returnMode(rule) === 'action') fields.push(field('return_action',labels.return_action,actionSelector));
  }
  return fields;
}

function returnMode(rule) {
  if (rule.return_mode === 'previous') return 'previous';
  return rule.return_mode === 'action' || rule.return_action ? 'action' : 'previous';
}

function configureForm(form, hass, fields, values) {
  if (!same(form.schema,fields)) form.schema = fields;
  const data = {};
  for (const {name} of fields) if (values[name] !== undefined) data[name] = values[name];
  setFormValues(form, data);
  form.hass = hass;
}

function createForm(callback) {
  const form=document.createElement('ha-form');
  form.computeLabel = schema => schema.label;
  form.addEventListener('value-changed', event => {
    event.stopPropagation();
    if (event.target !== form || !event.detail?.value) return;
    const patch = {};
    const previous = renderedFormValues(form);
    for (const {name} of form.schema) {
      const after = event.detail.value[name];
      if (!same(after,previous[name])) patch[name] = after;
    }
    if (Object.keys(patch).length) callback(patch);
  });
  return form;
}

export function patchReactionOptions(original, patch) {
  const result = {...original};
  for (const [k,v] of Object.entries(patch)) {
    if (v === undefined || v === '' || v === null) delete result[k];
    else result[k] = v;
  }
  return result;
}

class SignatureReactionsEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:'open'});
    this._rows = [];
    this._accounts = [];
  }

  set value(value) { this._value = value; this._render(); }
  set hass(value) { this._hass = value; this._render(); }
  connectedCallback() { this._render(); }
  _emit(next) {
    if (same(this._value,next)) return;
    this._value = next;
    this._render();
    this.dispatchEvent(new CustomEvent('value-changed',{detail:{value:next},bubbles:true,composed:true}));
  }
  _rules() { return Array.isArray(this._value?.rules) ? this._value.rules : []; }
  _updateRules(rules) { this._emit({...this._value,rules}); }

  _build() {
    const style = document.createElement('style');
    style.textContent = ':host{display:block}details{margin:8px 0;padding:8px;border:1px solid var(--divider-color,#888);border-radius:8px}summary{cursor:pointer;min-height:32px;line-height:32px}button{cursor:pointer;font:inherit;color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;min-height:40px}button:disabled{opacity:.5}.actions{display:flex;flex-wrap:wrap;gap:4px;margin-block:8px}';
    this._global = createForm(patch=>this._emit(patchReactionOptions(this._value,patch)));
    this._list = document.createElement('div');
    this._add = document.createElement('button');
    this._add.type = 'button';
    this._add.addEventListener('click', () => {
      this._updateRules([...this._rules(),{trigger:'template',template:'{{ false }}',action:{action:'none'}}]);
      this._rows.at(-1).row.open = true;
    });
    this.shadowRoot.append(style,this._global,this._list,this._add);
  }

  _createRow() {
    const row = document.createElement('details');
    const summary = document.createElement('summary');
    const entry = {row,summary};
    entry.form = createForm(patch => {
      const list = [...this._rules()];
      const index = this._rows.indexOf(entry);
      if (index < 0) return;
      list[index] = patchReactionOptions(list[index],patch);
      this._updateRules(list);
    });
    const actions = document.createElement('div');
    actions.className = 'actions';
    for (const key of ['up','down','remove']) {
      const button = document.createElement('button');
      button.type = 'button';
      button.addEventListener('click',() => {
        const list = [...this._rules()];
        const index = this._rows.indexOf(entry);
        if (index < 0) return;
        const next = index + (key === 'up' ? -1 : 1);
        if (key === 'remove') list.splice(index,1);
        else if (next >= 0 && next < list.length) [list[index],list[next]] = [list[next],list[index]];
        this._updateRules(list);
        if (key !== 'remove') {
          entry.row.open = false;
          this._rows[next].row.open = true;
          this._rows[next].summary.focus();
        }
      });
      actions.append(button);
      entry[key] = button;
    }
    row.append(summary,entry.form,actions);
    this._list.append(row);
    this._rows.push(entry);
  }

  _loadAccounts() {
    const {user,connection,callWS} = this._hass;
    if (this._identity === user?.id && this._admin === user?.is_admin && this._connection === connection) return;
    Object.assign(this,{_identity:user?.id,_admin:user?.is_admin,_connection:connection});
    this._accounts = user?.id ? [{value:user.id,label:user.name || user.id}] : [];
    if (!user?.is_admin || !callWS) return;
    this._hass.callWS({type:'config/auth/list'}).then(accounts => {
      if (this._identity !== user.id || this._connection !== connection || !this._admin) return;
      this._accounts = accounts.filter(account => account.is_active !== false && !account.system_generated)
        .map(account => ({value:account.id,label:account.name || account.id}));
      this._render();
    }).catch(() => { /* An account ID can also be entered manually. */ });
  }

  _render() {
    if (!this.isConnected || !this._hass) return;
    if (!this._global) this._build();
    const lang = String(this._hass.language || this._hass.locale?.language || 'en').startsWith('fr') ? 'fr' : 'en';
    const labels = words[lang];
    const enabled = !!this._value && this._value.enabled !== false;
    const fields = [field('enabled',labels.enabled,{boolean:{}})];
    if (enabled) {
      this._loadAccounts();
      fields.push(accountField(labels,this._accounts,this._value.users));
    }
    configureForm(this._global,this._hass,fields,{...this._value,enabled});
    this._list.hidden = this._add.hidden = !enabled;
    this._add.textContent = labels.add;
    if (!enabled) return;
    const rules = this._rules();
    while (this._rows.length < rules.length) this._createRow();
    while (this._rows.length > rules.length) this._rows.pop().row.remove();
    rules.forEach((value,i) => {
      const rule = value || {};
      const entry = this._rows[i];
      entry.summary.textContent = rule.name || (labels.rule+' '+(i+1)+(rule.trigger ? ' · '+(labels[rule.trigger] || rule.trigger) : ''));
      for (const key of ['up','down','remove']) entry[key].textContent = labels[key];
      entry.up.disabled = i === 0;
      entry.down.disabled = i === rules.length-1;
      configureForm(entry.form,this._hass,ruleFields(rule,labels,this._accounts),{
        ...rule,enabled:rule.enabled !== false,return_mode:returnMode(rule)
      });
    });
  }
}

if (!customElements.get('signature-reactions-editor')) customElements.define('signature-reactions-editor', SignatureReactionsEditor);
