import {actionFields} from './editor-options.js';
import {node, text} from './card-dom.js';
import {cards, validSectionItem} from './cards.js';
import {createIcon} from './common.js';
import {contentEditorStyles} from './editor-styles.js';
import {profileFields} from './schedule-data.js';

const views = {
  content:['Contenu','Content'], section:['Section','Section'], row:['Ligne','Row'],
  setpoint:['Consigne','Setpoint'], modes:['Modes','Modes'], mode:['Mode','Mode'],
  schedule:['Planning','Schedule'],
  profileTemps:['Températures de secours (facultatif)','Fallback temperatures (optional)'],
  headerActions:['Appui sur l’en-tête','Header actions'], format:['Format de la valeur','Value format'],
  backAppearance:['Retour à l’apparence','Back to appearance'],
  back:['Retour au contenu','Back to content'],
  inline:['Sur une ligne','Inline'], stacked:['En liste','List'], dial:['Cadran circulaire','Circular dial'],
  ruler:['Réglette','Ruler'], computed:['Calculé','Computed'],
  toggle:['Basculer','Toggle'], 'more-info':['Plus d’informations','More info'],
  navigate:['Navigation','Navigate'], 'perform-action':['Action personnalisée','Custom action'],
};
const icons = {
  compact:'view-agenda-outline', thermostat:'thermostat', schedule:'calendar-clock', heating:'radiator', cover:'window-shutter', gauge:'gauge',
  details:'format-list-bulleted', humidifier:'air-humidifier', printer:'printer-3d', square:'square-outline', room:'floor-plan',
  panel:'view-dashboard-outline', activities:'play-circle-outline', header:'page-layout-header',
  navigation:'navigation-outline', weather:'weather-partly-cloudy', wind_rose:'compass-outline',
  flow:'transit-connection-variant', hue:'lightbulb-outline',
};
const layouts = ['layout',[['stacked',...views.stacked],['inline',...views.inline],['tile','Tuile','Tile']]];
const variants = ['variant',[['ruler',...views.ruler],['dial',...views.dial]]];
const replaceAt = (items,index,value) => {
  const copy = [...items];
  copy[index] = value;
  return copy;
};

// The route only identifies the element being edited. All values come from the
// latest card config, except an incomplete new row or mode awaiting valid input.
export class ContentEditor {
  constructor(host) {
    this.host = host;
    this.route = {page:'content'};
    this.updates = [];
  }

  get config() { return this.host._config; }
  get sections() { return this.config.sections ?? []; }
  get modes() { return this.config.mode_buttons ?? []; }

  structureParts(kind) {
    const {page} = this.route;
    // Keep an active ha-form mounted while typing, including when HA echoes YAML.
    const lists = page === 'content' ? [['details','gauge','printer'].includes(kind) && this.sections.map(group => group.items.length),kind === 'thermostat' && this.modes.length,
      this.config.pin != null,this.config.reactions != null] : null;
    return [kind,this.host._language,this.route,lists];
  }

  open(route,focusKey,config) {
    this.route = route;
    this.draft = this.host._rangeDraft = this.host._gaugeBoundsDraft = undefined;
    if (!config || !this.host._emit(config)) this.host._render();
    const root = this.host.shadowRoot;
    const target = Array.from(root.querySelectorAll('[data-focus]')).find(el => el.dataset.focus === focusKey);
    (target ?? root.querySelector('.content-back, .content-tabs [aria-pressed="true"]'))?.focus();
  }

  bind(element,read) {
    const update = () => text(element,read());
    this.updates.push(update);
  }

  refresh() { for (const update of this.updates) update(); }

  build(body,kind,label,itemTitle) {
    this.updates = [];
    this.kind = kind;
    this.t = key => views[key]?.[this.host._language] ?? label(key);
    this.itemTitle = itemTitle;
    const {page} = this.route;
    body.className = 'content-editor';
    text(node('style','',body),contentEditorStyles);
    const heading = node('header','content-header',body);
    heading.append(createIcon('mdi:'+icons[kind]));
    text(node('h2','',heading),'Signature ' + cards[kind][this.host._language]);
    const main = node('div','content-panel',body);
    if (page === 'appearance' || page === 'content') {
      const tabs = node('div','content-tabs');
      main.before(tabs);
      for (const target of ['content','appearance']) {
        const tab = this.host._button(tabs,this.t(target),() => this.open({page:target},target));
        tab.dataset.focus = target;
        tab.setAttribute('aria-pressed',String(page === target));
      }
      if (page === 'appearance') {
        this.appearance(main);
        if (this.config.state_styles) this.rootForm(main,['state_styles']);
      }
      else {
        this.overview(main);
        const showPin = ['compact','header','panel','thermostat','schedule','heating','cover','humidifier'].includes(kind) || this.config.pin != null;
        const showReactions = ['header','navigation'].includes(kind) || this.config.reactions != null;
        const showActions = !['details','navigation','activities','schedule','heating'].includes(kind);
        if (showActions || showPin || showReactions) {
          const links = node('div','content-list',main);
          if (showActions) {
            const page = kind === 'thermostat' ? 'headerActions' : 'actions';
            this.link(links,this.t(page),{page});
          }
          if (showPin) this.link(links,this.t('pin'),{page:'pin'});
          if (showReactions) this.link(links,this.t('reactions'),{page:'reactions'});
        }
      }
      return;
    }
    const parentPage = this.route.from ?? 'content';
    const back = this.host._button(main,parentPage === 'appearance' ? this.t('backAppearance') : this.t('back'),
      () => this.open({page:parentPage},this.routeKey()));
    back.className = 'content-back';
    back.prepend(createIcon('mdi:arrow-left'));
    if (page === 'row' || page === 'mode') {
      this.bind(node('span','content-path',main),() => page === 'row' ? this.sectionName(this.route.section) : this.t('modes'));
    }
    this.bind(node('h3','content-title',main),() => this.pageTitle());
    this.pageForm(main,page);
  }

  appearance(main) {
    const fields = this.kind === 'details' ? ['name','show_name','icon','color','alert_badge']
      : ['name','icon','color','icon_color','alert_badge'];
    this.rootForm(main,fields);
  }

  overview(main) {
    if (this.kind === 'details') this.detailsList(main);
    else if (this.kind === 'schedule') this.scheduleForm(main);
    else this.thermostatList(main);
  }

  scheduleForm(main) {
    const fields = this.kind === 'schedule'
      ? ['entity','climate_entity','profiles_entity','order_entity','automation_entity']
      : ['schedule_entity','profiles_entity','order_entity'];
    this.rootForm(main,fields,{entity:this.t('schedule')});
    this.rootForm(this.host._details(main,this.t('profileTemps'),'profileTemps'),profileFields);
  }

  pageForm(main,page) {
    switch (page) {
      case 'section': this.sectionForm(main); break;
      case 'row': this.rowForm(main); break;
      case 'mode': this.modeForm(main); break;
      case 'modes': this.rootForm(main,['mode_entity','mode_state']); break;
      case 'setpoint': this.rootForm(main,['entity',variants,'climate_controls'],{entity:'Thermostat'}); break;
      case 'schedule': this.scheduleForm(main); break;
      case 'actions': case 'headerActions':
        this.rootForm(main,[...actionFields,
          ...(['panel','gauge'].includes(this.kind) ? ['value_tap_action'] : [])]);
        break;
      case 'mode_badge': {
        this.rootForm(main,['automation_entity']);
        const read = () => this.config.mode_badge ?? {};
        this.host._form(main,['state','tap_action'],read,value => {
          const next = {...this.config,mode_badge:value};
          if (!Object.keys(value).length) delete next.mode_badge;
          this.host._emit(next);
        });
        break;
      }
      case 'pin': case 'reactions': this.host._component(main,'signature-'+page+'-editor',page); break;
    }
  }

  rootForm(parent,fields,labels) {
    this.host._form(parent,fields,() => this.config,next => this.host._emit(next),labels);
  }

  routeKey({page,section,index} = this.route) {
    return [page,section,index].filter(value => value != null).join('-');
  }

  sectionName(index) {
    return this.itemTitle(this.sections[index],this.t('section')+' '+(index+1));
  }

  pageTitle() {
    const {page,section,index} = this.route;
    if (page === 'section') return this.sectionName(section);
    if (page === 'row') return this.itemTitle(this.draft ?? this.sections[section].items[index] ?? {},this.t('newReadingRow'));
    if (page === 'mode') return this.itemTitle(this.draft ?? this.modes[index] ?? {},this.t('newMode'));
    return this.t(page);
  }

  link(parent,title,route,summary) {
    const button = node('button','content-link',parent);
    button.dataset.focus = this.routeKey(route);
    button.onclick = () => this.open(route);
    const name = node('span','content-label',button);
    if (typeof title === 'function') this.bind(name,title);
    else text(name,title);
    if (summary) this.bind(node('small','',button),summary);
    button.append(createIcon('mdi:chevron-right'));
  }

  group(parent,title,route) {
    const section = node('section','content-group',parent);
    const heading = node('div','content-group-heading',section);
    this.bind(node('h3','',heading),title);
    if (!route) return node('div','content-list',section);
    const edit = node('button','content-edit-group',heading);
    edit.dataset.focus = this.routeKey(route);
    edit.append(createIcon('mdi:tune-variant'));
    this.updates.push(() => {
      const name = (this.host._language ? 'Edit ' : 'Modifier ') + title();
      edit.title = name;
      edit.setAttribute('aria-label',name);
    });
    edit.onclick = () => this.open(route);
    return node('div','content-list',section);
  }

  add(parent,label,open,focusKey) {
    const button = this.host._button(parent,this.t(label),open);
    button.prepend(createIcon('mdi:plus'));
    button.className = 'content-add';
    button.dataset.focus = focusKey;
  }

  detailsList(main) {
    this.sections.forEach((section,s) => {
      const list = this.group(main,() => this.sectionName(s),{page:'section',section:s});
      section.items.forEach((row,index) => {
        this.link(list,() => this.itemTitle(row,this.t('row')+' '+(index+1)),{page:'row',section:s,index},() => {
          const state = this.host._hass.states?.[row.entity];
          const unit = row.unit ?? (!row.attribute && state?.attributes.unit_of_measurement);
          return unit || (row.entity ? row.attribute || this.t('state') : this.actionSummary(row.tap_action));
        });
      });
      this.add(list,'addReadingRow',() => this.open({page:'row',section:s,index:section.items.length}),'add-row-'+s);
    });
    this.add(main,'addReadingSection',() => this.open({page:'section',section:this.sections.length},undefined,
      {...this.config,sections:[...this.sections,{items:[]}]}),'add-section');
  }

  actionSummary(action) {
    const name = typeof action === 'string' ? action : action?.action;
    if (!name || name === 'none') return '';
    return views[name] ? this.t(name) : this.t('actions');
  }

  thermostatList(main) {
    const list = node('div','content-list',main);
    this.link(list,this.t('setpoint'),{page:'setpoint'},() => this.t(this.config.variant === 'dial' ? 'dial' : 'ruler'));
    this.link(list,this.t('schedule'),{page:'schedule'},() => this.itemTitle({entity:this.config.schedule_entity},''));
    this.link(list,this.t('mode_badge'),{page:'mode_badge'},() =>
      this.actionSummary(this.config.mode_badge?.tap_action) ||
      this.itemTitle({entity:this.config.automation_entity},this.config.mode_badge?.state ? this.t('computed') : ''));
    const modes = this.group(main,() => this.t('modes'),{page:'modes'});
    this.modes.forEach((mode,index) => this.link(modes,() => this.itemTitle(mode,this.t('mode')+' '+(index+1)),
      {page:'mode',index},() => mode.state));
    this.add(modes,'addMode',() => this.open({page:'mode',index:this.modes.length}),'add-mode');
  }

  withSection(section) {
    return {...this.config,sections:replaceAt(this.sections,this.route.section,section)};
  }

  sectionForm(main) {
    const {section} = this.route;
    const read = () => this.sections[section];
    const save = value => {
      if (!value.name) delete value.collapsible;
      this.host._emit(this.withSection(value));
    };
    this.host._form(main,['name',layouts,'icon','color'],read,save,{name:this.t('sectionName')});
    const options = node('div','',main);
    this.host._form(options,['collapsible'],read,save);
    this.updates.push(() => { options.hidden = !read().name; });
    this.controls(main,() => this.sections,section,items => ({...this.config,sections:items}),'add-section');
  }

  // Read the latest list on save, including edits echoed by Home Assistant.
  // Keep incomplete entries local until they are valid card configuration.
  entrySaver(items, write, valid) {
    const {index} = this.route;
    return value => {
      if (!valid(value)) {
        this.draft = value;
        this.host._render();
        return;
      }
      this.draft = undefined;
      this.host._emit(write(replaceAt(items(),index,value)));
    };
  }

  rowForm(main) {
    const {section,index} = this.route;
    const group = () => this.sections[section];
    const read = () => this.draft ?? group().items[index] ?? {};
    const write = items => this.withSection({...group(),items});
    const save = this.entrySaver(() => group().items,write,validSectionItem);
    this.host._form(main,['entity','name'],read,save);
    const format = node('div','',main);
    text(node('h4','',format),this.t('format'));
    this.host._form(format,['attribute','state','color'],read,save);
    const numbers = node('div','',format);
    this.host._form(numbers,['unit'],read,save);
    this.updates.push(() => {
      const row = read();
      format.hidden = !row.entity && !row.tap_action && row.state == null && !row.color && !row.attribute;
      numbers.hidden = row.entity?.startsWith('binary_sensor.') && !row.attribute &&
        row.unit == null;
    });
    this.host._form(main,['tap_action'],read,save);
    this.controls(main,() => group().items,index,write,'add-row-'+section);
  }

  modeForm(main) {
    const {index} = this.route;
    const read = () => this.draft ?? this.modes[index] ?? {};
    const write = items => ({...this.config,mode_buttons:items});
    const save = this.entrySaver(() => this.modes,write,value =>
      index !== this.modes.length || (value.name && value.state != null && value.tap_action));
    this.host._form(main,['name','state','tap_action'],read,save,{state:this.t('mode_value')});
    this.controls(main,() => this.modes,index,write,'add-mode');
  }

  controls(main,read,index,write,addKey,positions = () => read().map((_,i) => i)) {
    const bar = node('div','content-tools',main);
    const change = direction => {
      const next = [...read()];
      const route = {...this.route};
      if (direction) {
        const indices = positions();
        const dest = indices[indices.indexOf(index)+direction];
        [next[index],next[dest]] = [next[dest],next[index]];
        if (route.page === 'section') route.section = dest;
        else route.index = dest;
      } else next.splice(index,1);
      this.open({page:'content'},direction ? this.routeKey(route) : addKey,write(next));
    };
    const up = this.host._button(bar,this.t('up'),() => change(-1),{disabled:index === 0});
    const down = this.host._button(bar,this.t('down'),() => change(1));
    const remove = this.host._button(bar,this.t('remove'),() => change(0));
    const cancel = this.host._button(bar,this.t('cancelReading'),() => this.open({page:'content'},addKey));
    this.updates.push(() => {
      const length = read().length;
      up.hidden = down.hidden = remove.hidden = index === length;
      const indices = positions();
      up.disabled = index === indices[0];
      down.disabled = index === indices.at(-1);
      cancel.hidden = index !== length;
    });
  }
}
