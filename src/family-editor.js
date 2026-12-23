import {profileFields} from './schedule-data.js';
import {ContentEditor} from './content-editor.js';
import {node, text} from './card-dom.js';
import {appearanceFields, actionFields} from './editor-options.js';
import {equipmentFields} from './equipment-fields.js';
import {dataSections} from './data-editor.js';
import {roomMeasurementKey} from './tiles.js';

const dataCards = ['weather','wind_rose','flow'];
const listCards = ['compact','square','header','room','panel','navigation','activities','heating'];
const words = {
  rooms:['Pièces','Rooms'], addRoom:['Ajouter une pièce','Add a room'], newRoom:['Nouvelle pièce','New room'],
  resumeHeat:['Reprendre le mode Auto','Resume automatic mode'],
  gaugeSource:['Mesure et échelle','Reading and scale'],
  valueFormat:['Valeurs et libellés','Values and labels'], colors:['Couleurs et icône','Colors and icon'],
  buttonLayout:['Disposition des commandes','Control layout'], reading:['Mesure','Reading'],
  slots:['Emplacements','Slots'], emptySlot:['Inactif','Inactive'],
  printerProgress:['Suivi de l’impression','Print progress'], printerReadings:['Températures et couche','Temperatures and layer'],
  printerAms:['Filaments AMS','AMS filaments'],
};
const entityLabels = {
  cover:['Volet','Cover'], humidifier:['Humidificateur','Humidifier'], weather:['Entité météo','Weather entity'],
  wind_rose:['Entité de direction du vent','Wind direction entity'], printer:['État de l’impression','Print status'],
};
const compactOptions = {
  range:['entity','min','max','step','unit','label','end_value','graduated','color'],
  fill:['enabled','dial','reference_entity','max','empty_color','show_percentage'],
  icon_actions:['label',...actionFields],
};
const iconFields = new Set(['show_icon','icon_color','icon_opacity','dim_unavailable_icon','color','icon_rgb',
  'color_background','border_color','metric_icon']);
const asItem = item => typeof item === 'string' ? {entity:item} : item ?? {};

export class FamilyEditor extends ContentEditor {
  build(body,kind,label,itemTitle) {
    super.build(body,kind,key => words[key]?.[this.host._language] ?? label(key),itemTitle);
  }
  get sceneGrid() { return this.kind === 'hue' && this.config.mode === 'scene_grid'; }
  get listKey() { return this.sceneGrid || ['navigation','activities','heating'].includes(this.kind) ? 'items' : 'sub_buttons'; }
  get items() { return this.config[this.listKey] ?? []; }
  indices() {
    return this.items.map((_,i) => i).filter(i => this.kind !== 'room' || !roomMeasurementKey(this.items[i]));
  }
  get item() { return this.draft ?? asItem(this.items[this.route.index]); }
  itemLabels() {
    if (this.sceneGrid) return ['scenes','addScene','newScene'];
    if (this.kind === 'heating') return ['rooms','addRoom','newRoom'];
    if (this.kind === 'activities') return ['items','addItem','newItem'];
    if (this.kind === 'navigation') return ['links','addLink','newLink'];
    return ['sub_buttons','addSub','newSub'];
  }
  structure(kind) {
    const base = this.structureParts(kind);
    if (['thermostat','schedule','details'].includes(kind)) return JSON.stringify(base);
    const c = this.config, {page,index} = this.route;
    const overview = page === 'content';
    const measured = kind === 'room' && (overview || page === 'measurements') ? (c.sub_buttons ?? []).map(roomMeasurementKey) : null;
    const item = page === 'item' ? this.draft ?? asItem((c.items ?? c.sub_buttons)?.[index]) : {};
    return JSON.stringify([...base,overview && (c.items ?? c.sub_buttons)?.length,overview && kind === 'gauge' && c.information?.length,
      page === 'fill' && c.fill?.show_percentage === true,
      measured,c.mode,c.media_layout,c.entity?.startsWith('media_player.'),kind === 'header' && !!c.entity,
      c.variant === 'strip',!!(c.image || c.illustration),/\{[{%#]/.test(c.icon),/\{[{%#]/.test(item.icon),
      page === 'item' && kind === 'navigation' && !!item.tap_action && item.tap_action.action !== 'navigate']);
  }

  overview(main) {
    const kind = this.kind, c = this.config;
    if (['details','thermostat','schedule'].includes(kind)) { super.overview(main); return; }
    if (kind === 'printer') {
      this.rootForm(main,[['variant',[['classic','Classique','Classic'],['combined','Combinée','Combined']]],
        'entity','job_entity','camera_entity'],{entity:entityLabels.printer[this.host._language]});
      const groups = [
        ['printerProgress',['stage_entity','progress_entity','remaining_time_entity','end_time_entity','elapsed_time_entity','start_time_entity','filament_weight_entity']],
        ['printerReadings',['nozzle_entity','nozzle_target_entity','bed_entity','bed_target_entity','chamber_entity','chamber_target_entity','layer_entity','total_layers_entity']],
        ['printerAms',['ams_humidity_entity','ams_tray_entities']],
      ];
      for (const [key,fields] of groups) this.rootForm(this.host._details(main,this.t(key),key),fields);
      this.detailsList(main);
      return;
    }
    const rootFields = [];
    if (!this.sceneGrid && !['activities','navigation','flow','gauge','heating'].includes(kind) && (kind !== 'header' || c.entity)) rootFields.push('entity');
    if (kind === 'header') rootFields.push('name');
    if (kind === 'cover') rootFields.push(['variant',[['ruler','Réglette','Ruler'],['illustrated','Volet illustré','Illustrated cover']]]);
    if (kind === 'humidifier') rootFields.push('light_entity');
    if (kind === 'compact') rootFields.push('compact_mode','controls');
    if (kind === 'square') rootFields.push('square_mode');
    if (kind !== 'room') rootFields.push(...equipmentFields(kind,c));
    if (rootFields.length) this.rootForm(main,rootFields,{entity:entityLabels[kind]?.[this.host._language]});

    if (kind === 'weather' || kind === 'wind_rose') this.dataForm(main,'main');
    if (kind === 'flow') {
      const list = this.group(main,() => this.t('slots'));
      for (const slot of dataSections(kind).filter(sec => sec.scope.length)) {
        const position = slot[this.host._language ? 'en' : 'fr'];
        const config = () => this.config.slots?.[slot.scope[1]];
        this.link(list,() => this.itemTitle({name:config()?.name},position),{page:'slot',index:Number(slot.scope[1])},
          () => !config() || config().enabled === false ? this.t('emptySlot') : config().name ? position : config().primary);
      }
    }
    if (kind === 'gauge') {
      const links = node('div','content-list',main);
      this.link(links,this.t('gaugeSource'),{page:'gaugeSource'},() => c.entity);
      this.link(links,this.t('badge'),{page:'badge'},() => c.badge?.entity);
      const readings = this.group(main,() => this.t('gaugeReadings'));
      const entries = c.information ?? [];
      entries.forEach((entry,index) => this.link(readings,() => this.itemTitle(entry,this.t('reading')+' '+(index+1)),{page:'reading',index}));
      if (entries.length < 3) this.add(readings,'addReading',() => this.open({page:'reading',index:entries.length}),'add-reading');
      this.detailsList(main);
    }
    if (kind === 'room' || kind === 'cover' || kind === 'compact') {
      const links = node('div','content-list',main);
      const pages = kind === 'room' ? ['measurements'] : kind === 'cover' ? ['mode_badge'] : ['buttonLayout',...Object.keys(compactOptions)];
      for (const page of pages) this.link(links,this.t(page),{page});
    }
    if (listCards.includes(kind) || this.sceneGrid || (kind === 'hue' && c.mode === 'animation')) {
      const [listTitle,add,fallback] = this.itemLabels();
      const list = this.group(main,() => this.t(listTitle));
      for (const index of this.indices()) {
        const read = () => asItem(this.items[index]);
        this.link(list,() => this.itemTitle(read(),this.t(fallback)),{page:'item',index},
          () => this.kind === 'heating' ? read().schedule_entity ?? read().entity
            : this.kind === 'navigation' && read().tap_action?.action === 'navigate' ? read().tap_action.navigation_path : this.actionSummary(read().tap_action));
      }
      this.add(list,add,() => this.open({page:'item',index:this.items.length}),'add-item');
    }
  }

  appearance(main) {
    const kind = this.kind, c = this.config;
    if (['details','thermostat'].includes(kind)) { super.appearance(main); return; }
    if (kind === 'printer' || kind === 'schedule' || kind === 'heating') { this.rootForm(main,['name','icon']); return; }
    const fields = appearanceFields(kind,c);
    const identity = [];
    // The header title is edited on Content alongside the header variant.
    if (kind !== 'header') identity.push('name');
    if (!dataCards.includes(kind) && !['activities','navigation'].includes(kind) && !this.sceneGrid && !(kind === 'hue' && c.mode === 'scene')) identity.push('icon');
    if (['cover','gauge'].includes(kind)) identity.push('subtitle');
    if (kind === 'activities') identity.push('hide_empty');
    if (kind === 'room') identity.push(...equipmentFields(kind,c));
    if (kind === 'square') identity.push('auto_height');
    if (kind === 'compact') identity.push('value_style');
    if (kind === 'gauge') identity.push('show_name','color','sections_position');
    identity.push('alert_badge');
    const visible = fields.filter(f => f !== 'color_thresholds');
    if (visible.length <= 8) this.rootForm(main,[...identity,...visible]);
    else {
      this.rootForm(main,identity);
      for (const [title,subset] of [['colors',visible.filter(f => iconFields.has(f))],['valueFormat',visible.filter(f => !iconFields.has(f))]]) {
        if (subset.length) this.rootForm(this.host._details(main,this.t(title),title),subset);
      }
    }
    if (fields.includes('color_thresholds')) {
      const list = node('div','content-list',main);
      this.link(list,this.t('color_thresholds'),{page:'color_thresholds',from:'appearance'});
    }
    if (dataCards.includes(kind)) this.dataForm(main,'appearance');
  }

  dataForm(main,section) {
    this.host._component(main,'signature-data-editor').setAttribute('section',section);
  }

  pageTitle() {
    const {page,index} = this.route;
    if (page === 'item') return this.itemTitle(this.item,this.t(this.itemLabels()[2]));
    if (page === 'reading') return this.itemTitle(this.draft ?? this.config.information?.[index] ?? {},this.t('newReading'));
    if (page === 'slot') {
      const slot = dataSections('flow').find(sec => sec.id === 'slot'+index);
      return this.itemTitle({name:this.config.slots?.[index]?.name},slot[this.host._language ? 'en' : 'fr']);
    }
    return super.pageTitle();
  }

  pageForm(main,page) {
    const read = () => this.config, save = next => this.host._emit(next);
    if (Object.hasOwn(compactOptions,page)) {
      const fields = compactOptions[page];
      const showMinimum = page === 'fill' && this.config.fill?.show_percentage === true;
      this.host._nested(main,page,read,save,showMinimum ? [...fields,'min_percentage'] : fields);
      return;
    }
    if (page === 'actions' && this.kind === 'printer') {
      this.rootForm(main,['pause_action','resume_action','stop_action','light_entity']);
      return;
    }
    switch (page) {
      case 'slot': this.dataForm(main,'slot'+this.route.index); break;
      case 'measurements': this.measurementsForm(main); break;
      case 'item': this.itemForm(main); break;
      case 'reading': this.readingForm(main); break;
      case 'gaugeSource':
        this.rootForm(main,['entity','attribute','unit','label']);
        this.host._gaugeBounds(main,read,save); break;
      case 'badge': this.host._nested(main,'badge',read,save,['entity','name','color','tap_action']); break;
      case 'buttonLayout':
        this.rootForm(main,['commands_only','presence_indicators','control_layout','sub_button_layout','sub_button_columns','sub_buttons_position','flat_button_padding']); break;
      case 'color_thresholds': this.host._thresholds(main,read,save); break;
      default: super.pageForm(main,page);
    }
  }

  measurementsForm(main) {
    for (const key of ['temperature_entity','humidity_entity']) {
      const group = node('section','content-group',main);
      this.rootForm(group,[key]);
      this.items.forEach((entry,index) => {
        if (roomMeasurementKey(entry) !== key) return;
        const read = () => asItem(this.items[index]);
        if (this.items.filter(item => roomMeasurementKey(item) === key).length > 1) {
          text(node('h4','',group),this.itemTitle(entry,this.t(key)+' '+(index+1)));
        }
        this.host._form(group,['show_state','icon',...actionFields],read,value => {
          const sub_buttons = [...this.items];
          sub_buttons[index] = value;
          this.host._emit({...this.config,sub_buttons});
        });
      });
    }
  }

  itemForm(main) {
    const {index} = this.route;
    const write = items => ({...this.config,[this.listKey]:items});
    const save = this.entrySaver(() => this.items,write,value =>
      (!this.sceneGrid || /^scene\.[a-z0-9_]+$/.test(value.entity)) &&
      (this.kind !== 'activities' || !!value.entity) &&
      (this.kind !== 'heating' || (/^climate\.[a-z0-9_]+$/.test(value.entity) &&
        (!value.order_entity || value.order_entity !== value.profiles_entity))));
    if (this.kind === 'heating') {
      this.host._form(main,['entity','name','icon','schedule_entity','profiles_entity','order_entity','automation_entity','resume_action'],
        () => this.item,save,{entity:'Thermostat',resume_action:this.t('resumeHeat')});
      this.host._form(this.host._details(main,this.t('profileTemps'),'profileTemps'),profileFields,() => this.item,save);
    } else if (this.sceneGrid) {
      this.host._form(main,['entity','name','palette',...actionFields],() => this.item,save);
    } else {
      this.host._itemFields(main,this.kind,() => this.item,save);
    }
    this.controls(main,() => this.items,index,write,'add-item',() => this.indices());
  }

  readingForm(main) {
    const {index} = this.route;
    const items = () => this.config.information ?? [];
    const read = () => this.draft ?? items()[index] ?? {};
    const write = information => ({...this.config,information});
    const save = this.entrySaver(items,write,value => /^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(value.entity ?? ''));
    this.host._form(main,['entity','name','attribute','unit','tap_action'],read,save);
    this.controls(main,items,index,write,'add-reading');
  }
}
