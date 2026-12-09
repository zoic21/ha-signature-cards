const assert = require('node:assert/strict');
const path = require('node:path');
const {test} = require('node:test');
const {build} = require('esbuild');
const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const fixture = source && require(path.resolve(source, 'styles/test/browser.cjs')).fixture;

test('editor keeps action-only buttons and migrated destinations in the dedicated editors', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  const {outputFiles} = await build({entryPoints:[path.resolve(__dirname,'../../src/index.js')],bundle:true,format:'iife',write:false});
  await page.addScriptTag({content:outputFiles[0].text});
  const result = await page.evaluate(() => {
    customElements.define('ha-form',class extends HTMLElement {});
    let editor = customElements.get('signature-compact').getConfigElement();
    const hass = {language:'fr',states:{},connection:{},user:{id:'qa'}};
    editor.hass = hass;
    document.body.append(editor);
    let config;
    editor.addEventListener('config-changed',e=>{config=e.detail.config;});
    let root = editor.shadowRoot;
    const field = (name, container=root) => [...container.querySelectorAll('ha-form')].find(f=>f.schema.some(s=>s.name===name));
    function set(form, key, value) {
      form.data = {...form.data,[key]:value};
      form.dispatchEvent(new CustomEvent('value-changed',{detail:{value:form.data},bubbles:true,composed:true}));
    }
    editor.setConfig({type:'custom:signature-compact',entity:'light.test'});
    root.querySelector('[data-focus="add-item"]').click();
    const row = root.querySelector('.content-panel');
    set(field('name',row),'name','Actions');
    set(field('tap_action',row),'tap_action',{action:'navigate',navigation_path:'#lights'});
    const button = config.sub_buttons[0];
    const original = {type:'custom:signature-navigation',items:[{name:'Home',tap_action:{action:'navigate',navigation_path:'#old',navigation_replace:true}}]};
    const nav = customElements.get('signature-navigation').getConfigElement();
    nav.hass = hass;
    nav.setConfig(original);
    editor.replaceWith(nav);
    editor = nav;
    editor.addEventListener('config-changed',e=>{config=e.detail.config;});
    root = editor.shadowRoot;
    root.querySelector('[data-focus="item-0"]').click();
    const pathField = field('path');
    const usesViewPicker = !!pathField.schema.find(f=>f.name==='path').selector.navigation;
    const previousPath = pathField.data.path;
    set(field('path'),'path','#lights');
    root.querySelector('.content-back').click();
    root.querySelector('[data-focus="add-item"]').click();
    set(field('path'),'path','#second');
    return {button,previousPath,usesViewPicker,destinations:config.items};
  });
  assert.deepEqual(result,{
    button:{name:'Actions',tap_action:{action:'navigate',navigation_path:'#lights'}},previousPath:'#old',usesViewPicker:true,
    destinations:[{name:'Home',tap_action:{action:'navigate',navigation_path:'#lights',navigation_replace:true}},{tap_action:{action:'navigate',navigation_path:'#second'}}],
  });
});

test('room editor changes the displayed measurement and can hide or clear it', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  const {outputFiles} = await build({entryPoints:[path.resolve(__dirname,'../../src/index.js')],bundle:true,format:'iife',write:false});
  await page.addScriptTag({content:outputFiles[0].text});
  const result = await page.evaluate(async () => {
    customElements.define('ha-form',class extends HTMLElement {});
    const editor = customElements.get('signature-room').getConfigElement();
    const card = document.createElement('signature-room');
    const hass = {language:'fr',connection:{},states:{
      'sensor.legacy':{state:'20',attributes:{unit_of_measurement:'°C'}},
      'sensor.selected':{state:'24',attributes:{unit_of_measurement:'°C'}},
    }};
    const initial = {type:'custom:signature-room',entity:'sensor.legacy',sub_buttons:[
      {entity:'sensor.legacy',css_class:'room-temperature',tap_action:{action:'more-info'}},
      {entity:'light.room',name:'Lumière'},
    ]};
    let config = initial;
    editor.hass = card.hass = hass;
    document.body.append(editor,card);
    editor.setConfig(initial);
    card.setConfig(initial);
    editor.addEventListener('config-changed',event=>{
      config=event.detail.config;
      card.setConfig(config);
    });
    const field = name => [...editor.shadowRoot.querySelectorAll('ha-form')].find(f=>f.schema.some(s=>s.name===name));
    const set = (key,value)=>{
      const form = field(key);
      form.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{...form.data,[key]:value}},bubbles:true}));
    };
    const displayed = async ()=>{
      await Promise.resolve();
      return card.shadowRoot.querySelector('.metric .number')?.textContent ?? null;
    };
    const commands = [...editor.shadowRoot.querySelectorAll('[data-focus^="item-"] .content-label')].map(el=>el.textContent);
    editor.shadowRoot.querySelector('[data-focus="measurements"]').click();
    const sameGroup = field('temperature_entity').closest('section') === field('show_state').closest('section');
    const essentials = !field('temperature_entity').closest('details') && !field('humidity_entity').closest('details');
    const initialPicker = field('temperature_entity').data.temperature_entity;
    const initialValue = await displayed();
    set('temperature_entity','sensor.selected');
    const selected = await displayed();
    set('show_state',false);
    const hidden = await displayed();
    set('show_state',true);
    const restored = await displayed();
    set('temperature_entity','');
    return {commands,sameGroup,essentials,initialPicker,initialValue,selected,hidden,restored,cleared:await displayed(),
      clearedSource:config.sub_buttons[0].entity,action:config.sub_buttons[0].tap_action};
  });
  assert.deepEqual(result,{
    commands:['Lumière'],sameGroup:true,essentials:true,initialPicker:'sensor.legacy',initialValue:'20',selected:'24',hidden:null,restored:'24',cleared:null,
    clearedSource:undefined,action:{action:'more-info'},
  });
});

test('activity settings edit conditions and secondary text', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  const {outputFiles} = await build({entryPoints:[path.resolve(__dirname,'../../src/index.js')],bundle:true,format:'iife',write:false});
  await page.addScriptTag({content:outputFiles[0].text});
  const result = await page.evaluate(async () => {
    customElements.define('ha-form',class extends HTMLElement {});
    customElements.define('ha-card-conditions-editor',class extends HTMLElement {});
    const editor = customElements.get('signature-activities').getConfigElement();
    editor.hass = {language:'fr',states:{},connection:{},user:{id:'qa'}};
    document.body.append(editor);
    const tap_action = {action:'navigate',navigation_path:'/lovelace/printer'};
    const original = {condition:'state',entity:'sensor.printer',state_not:'offline'};
    let config;
    editor.addEventListener('config-changed',event=>{config=event.detail.config;});
    editor.setConfig({type:'custom:signature-activities',items:[{entity:'sensor.printer',visibility:[original],tap_action}]});
    const details = key => editor.shadowRoot.querySelector('details[data-key="'+key+'"]');
    const form = (container,key) => [...container.querySelectorAll('ha-form')].find(el=>el.schema.some(field=>field.name===key));
    const set = (container,key,value) => {
      const field = form(container,key);
      field.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{...field.data,[key]:value}},bubbles:true}));
    };
    editor.shadowRoot.querySelector('[data-focus="item-0"]').click();
    const visibility = details('item-visibility');
    visibility.open = true;
    visibility.dispatchEvent(new Event('toggle'));
    await Promise.resolve();
    const conditions = visibility.querySelector('ha-card-conditions-editor');
    const initial = conditions.conditions;
    conditions.dispatchEvent(new CustomEvent('value-changed',{detail:{value:[
      original,{condition:'numeric_state',entity:'sensor.progress',above:0},
    ]},bubbles:true}));
    set(details('item-appearance'),'secondary_text','8 % · Fin 21:40');
    return {initial,item:config.items[0]};
  });
  assert.deepEqual(result,{
    initial:[{condition:'state',entity:'sensor.printer',state_not:'offline'}],
    item:{entity:'sensor.printer',visibility:[
      {condition:'state',entity:'sensor.printer',state_not:'offline'},
      {condition:'numeric_state',entity:'sensor.progress',above:0},
    ],secondary:'8 % · Fin 21:40',
    tap_action:{action:'navigate',navigation_path:'/lovelace/printer'}},
  });
});

test('sub-button titles stay short and numeric options replace formatting templates', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  const {outputFiles} = await build({entryPoints:[path.resolve(__dirname,'../../src/index.js')],bundle:true,format:'iife',write:false});
  await page.addScriptTag({content:outputFiles[0].text});
  const result = await page.evaluate(async () => {
    customElements.define('ha-form',class extends HTMLElement {});
    const entity = 'sensor.processor';
    const hass = {language:'fr',locale:{language:'fr'},connection:{},states:{
      [entity]:{state:'2',attributes:{friendly_name:'Processeur',unit_of_measurement:'%'}},
    }};
    const editor = customElements.get('signature-header').getConfigElement();
    const card = document.createElement('signature-header');
    document.body.append(editor,card);
    editor.hass = card.hass = hass;
    const migrated = {type:'custom:signature-header',variant:'section',name:'Serveur',sub_buttons:[
      {entity,name:'CPU',type:'metric',show_state:true,show_name:false,precision:1,fixed_precision:true,numeric_only:true},
    ]};
    editor.setConfig({...migrated,sub_buttons:[{entity,name:'{% set value = states(entity) %}{{ value }}'}]});
    const legacy = editor.shadowRoot.querySelector('[data-focus="item-0"] .content-label').textContent;
    editor.setConfig(migrated);
    const summary = editor.shadowRoot.querySelector('[data-focus="item-0"] .content-label').textContent;
    editor.shadowRoot.querySelector('[data-focus="item-0"]').click();
    const precision = [...editor.shadowRoot.querySelectorAll('ha-form')]
      .find(form=>form.schema.some(field=>field.name==='precision'));
    let config;
    editor.addEventListener('config-changed',event=>{config=event.detail.config;});
    precision.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{...precision.data,precision:2}}}));
    card.setConfig(config);
    await Promise.resolve();
    const reading = () => card.shadowRoot.querySelector('.caption').textContent;
    const value = reading();
    card.hass = {...hass,states:{[entity]:{...hass.states[entity],state:'unavailable'}}};
    await Promise.resolve();
    return {legacy,summary,value,unavailable:reading(),button:config.sub_buttons[0]};
  });
  assert.equal(result.legacy,'Processeur');
  assert.equal(result.summary,'CPU');
  assert.match(result.value,/2,00\s%/);
  assert.equal(result.unavailable,'—');
  assert.equal(result.button.show_name,false);
  assert.equal(result.button.precision,2);
});

test('simplified editors show active settings for each presentation', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  const {outputFiles} = await build({entryPoints:[path.resolve(__dirname,'../../src/index.js')],bundle:true,format:'iife',write:false});
  await page.addScriptTag({content:outputFiles[0].text});
  const fields = await page.evaluate(() => {
    customElements.define('ha-form',class extends HTMLElement {});
    const editor = customElements.get('signature-compact').getConfigElement();
    editor.hass = {language:'fr',states:{},connection:{}};
    document.body.append(editor);
    const open = config => {
      editor.setConfig(config);
      const root = editor.shadowRoot;
      const names = () => [...root.querySelectorAll('ha-form')].flatMap(form=>form.schema.map(field=>field.name));
      const essentials = names();
      const sections = [...root.querySelectorAll('[data-focus]')].map(el=>el.dataset.focus);
      root.querySelector('[data-focus="appearance"]').click();
      return {fields:[...essentials,...names()],essentials,sections,folded:!root.querySelector('details[open]')};
    };
    return {
      compact:open({type:'custom:signature-compact',entity:'sensor.temperature'}),
      hue:open({type:'custom:signature-hue',mode:'scene',entity:'scene.evening'}),
      header:open({type:'custom:signature-header',name:'Maison',variant:'page'}),
      humidifier:open({type:'custom:signature-humidifier',entity:'humidifier.diffuser',light_entity:'light.diffuser'}),
    };
  });
  assert.ok(fields.compact.fields.includes('precision'));
  assert.ok(!fields.compact.fields.includes('styles'));
  assert.ok(fields.hue.fields.includes('selection_entity'));
  assert.ok(!fields.hue.fields.some(k=>['icon','show_icon','show_state','selected'].includes(k)));
  assert.ok(fields.header.sections.includes('reactions'));
  assert.deepEqual(fields.humidifier.essentials,['entity','light_entity']);
  assert.ok(fields.humidifier.folded);
});

test('thermostat mode buttons can be added from the essential settings editor', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  const {outputFiles} = await build({entryPoints:[path.resolve(__dirname,'../../src/index.js')],bundle:true,format:'iife',write:false});
  await page.addScriptTag({content:outputFiles[0].text});
  const result = await page.evaluate(() => {
    customElements.define('ha-form',class extends HTMLElement {});
    const editor = customElements.get('signature-thermostat').getConfigElement();
    editor.hass = {language:'fr',states:{},connection:{}};
    document.body.append(editor);
    let config = {type:'custom:signature-thermostat',entity:'climate.lounge',name:'Salon'};
    editor.setConfig(config);
    editor.addEventListener('config-changed',event=>{config=event.detail.config;});
    const root = editor.shadowRoot;
    const open = key => root.querySelector('[data-focus="'+key+'"]').click();
    const back = () => root.querySelector('.content-back').click();
    const form = name => [...root.querySelectorAll('ha-form')].find(form=>form.schema.some(field=>field.name===name));
    const edit = (name,fields) => {
      const current = form(name);
      current.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{...current.data,...fields}}}));
      editor.setConfig(structuredClone(config));
    };
    open('setpoint');
    const essentials = form('variant');
    const variants = essentials.schema.find(item => item.name === 'variant').selector.select.options.map(o => o.value);
    const initialVariant = essentials.data.variant;
    edit('variant',{variant:'dial',climate_controls:true});
    back();
    open('mode_badge');
    edit('automation_entity',{automation_entity:'input_boolean.automatic'});
    edit('tap_action',{tap_action:{action:'toggle'}});
    back();
    const badgeSummary = root.querySelector('[data-focus="mode_badge"] small').textContent;
    open('modes');
    edit('mode_entity',{mode_entity:'input_select.heating'});
    back();
    open('add-mode');
    edit('name',{name:'Auto',state:'auto'});
    const draftWasLocal = !config.mode_buttons;
    edit('tap_action',{tap_action:{action:'more-info'}});
    back();
    open('mode-0');
    edit('name',{name:'Automatique'});
    back();
    open('appearance');
    const name = form('name').data.name;
    return {config,name,initialVariant,variants,draftWasLocal,badgeSummary};
  });
  assert.deepEqual(result,{
    config:{type:'custom:signature-thermostat',entity:'climate.lounge',name:'Salon',variant:'dial',climate_controls:true,
      automation_entity:'input_boolean.automatic',mode_badge:{tap_action:{action:'toggle'}},mode_entity:'input_select.heating',
      mode_buttons:[{name:'Automatique',state:'auto',tap_action:{action:'more-info'}}]},
    initialVariant:'ruler',variants:['ruler','dial'],name:'Salon',draftWasLocal:true,badgeSummary:'Basculer',
  });
});

test('flow settings update sources and appearance independently', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  const {outputFiles} = await build({entryPoints:[path.resolve(__dirname,'../../src/index.js')],bundle:true,format:'iife',write:false});
  await page.addScriptTag({content:outputFiles[0].text});
  const config = await page.evaluate(() => {
    customElements.define('ha-form',class extends HTMLElement {});
    const editor = customElements.get('signature-flow').getConfigElement();
    editor.hass = {language:'fr',states:{},connection:{}};
    document.body.append(editor);
    let config = {type:'custom:signature-flow',height:360,slots:{
      1:{name:'Réseau',primary:'sensor.grid',secondary:'sensor.energy',tap_action:{action:'more-info'}},
    }};
    editor.setConfig(config);
    editor.addEventListener('config-changed',event=>{config=event.detail.config;});
    const root = editor.shadowRoot;
    root.querySelector('[data-focus="slot-1"]').click();
    const data = root.querySelector('signature-data-editor').shadowRoot;
    const edit = (form, key, value) => {
      form.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{...form.data,[key]:value}}}));
    };
    edit(data.querySelector('ha-form'),'primary_entity','sensor.new_grid');
    const appearance = data.querySelector('details');
    appearance.open = true;
    edit(appearance.querySelector('ha-form'),'name','Raccordement');
    root.querySelector('.content-back').click();
    root.querySelector('[data-focus="appearance"]').click();
    const cardAppearance = root.querySelector('signature-data-editor').shadowRoot;
    edit(cardAppearance.querySelector('ha-form'),'height',400);
    return config;
  });
  assert.deepEqual(config,{type:'custom:signature-flow',height:400,slots:{
    1:{name:'Raccordement',primary:'sensor.new_grid',secondary:'sensor.energy',tap_action:{action:'more-info'}},
  }});
});

test('Gauge and Details visually edit measurements and nested sections without saving drafts', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  const {outputFiles} = await build({entryPoints:[path.resolve(__dirname,'../../src/index.js')],bundle:true,format:'iife',write:false});
  await page.addScriptTag({content:outputFiles[0].text});
  const result = await page.evaluate(() => {
    customElements.define('ha-form',class extends HTMLElement {});
    const run = initial => {
      const editor = document.createElement('signature-card-editor');
      editor.hass = {language:'fr',states:{},connection:{}};
      document.body.append(editor);
      let config = structuredClone(initial);
      let emitted = 0;
      editor.setConfig(config);
      editor.addEventListener('config-changed',e => { config=e.detail.config; emitted++; });
      const root = editor.shadowRoot;
      const open = key => root.querySelector('[data-focus="'+key+'"]').click();
      const field = (name, container=root) => [...container.querySelectorAll('ha-form')].find(f=>f.schema.some(s=>s.name===name));
      const change = (form, values) => {
        form.data = {...form.data,...values};
        form.dispatchEvent(new CustomEvent('value-changed',{detail:{value:form.data},bubbles:true,composed:true}));
      };
      const tool = label => [...root.querySelectorAll('.content-tools button')].find(b=>!b.hidden && b.title===label).click();
      return {open,field,change,tool,root,get config(){return config;},get emitted(){return emitted;}};
    };
    const gauge = run({type:'custom:signature-gauge',entity:'sensor.modulation',information:[
      {entity:'sensor.flow',name:'Départ',unknown_option:'conservée',tap_action:{action:'more-info'}},
      {entity:'sensor.return',name:'Retour'},
    ],badge:{entity:'binary_sensor.flame',tap_action:{action:'more-info'}}});
    gauge.open('gaugeSource');
    const boundForm = gauge.field('min');
    gauge.change(boundForm,{min:120});
    const invalidWasLocal = gauge.emitted === 0 && !gauge.root.querySelector('[role=alert]').hidden;
    gauge.change(boundForm,{max:200});
    const bounds = [gauge.config.min,gauge.config.max];
    gauge.root.querySelector('.content-back').click();
    gauge.open('add-reading');
    const noObjectPicker = ![...gauge.root.querySelectorAll('ha-form')].some(form=>form.schema.some(field=>field.selector.object));
    const nativeReadingPicker = !!gauge.field('entity').schema.find(s=>s.name==='entity').selector.entity;
    const beforeDraft = gauge.emitted;
    gauge.change(gauge.field('name'),{name:'Cible'});
    const draftWasLocal = gauge.emitted === beforeDraft && gauge.config.information.length === 2;
    gauge.change(gauge.field('entity'),{entity:'sensor.target',tap_action:{action:'more-info'}});
    gauge.tool('Monter');
    const maxThree = !gauge.root.querySelector('[data-focus="add-reading"]');
    const readings = gauge.config.information;
    gauge.open('reading-2');
    gauge.tool('Supprimer');
    const gaugeCountAfterRemove = gauge.config.information.length;
    const badge = gauge.config.badge;

    const details = run({type:'custom:signature-details',name:'Circuit & eau chaude',sections:[
      {name:'Pompe',layout:'inline',custom_label:'préservé',items:[{entity:'sensor.pressure',precision:2,tap_action:{action:'more-info'}}]},
    ]});
    const open = key => details.root.querySelector('[data-focus="'+key+'"]').click();
    const back = () => details.root.querySelector('.content-back').click();
    const edit = (key,value) => details.change(details.field(key),{[key]:value});
    const tool = name => [...details.root.querySelectorAll('.content-tools button')].find(b=>!b.hidden && b.title===name).click();
    open('appearance');
    const defaultPrecision = details.field('precision').data.precision;
    open('content');
    open('add-section');
    edit('name','Diagnostic');
    edit('collapsible',true);
    back();
    open('add-row-1');
    const draftForm = details.field('name');
    edit('name','Historique');
    const emptyUntilAction = details.config.sections[1].items.length === 0;
    edit('tap_action',{action:'navigate',navigation_path:'#history'});
    const sameForm = details.field('name') === draftForm;
    back();
    open('add-row-1');
    edit('entity','sensor.starts');
    edit('name','Démarrages');
    edit('precision',0);
    tool('Monter');
    const focusedRow = details.root.activeElement.dataset.focus;
    open('section-1');
    tool('Monter');
    const focusedSection = details.root.activeElement.dataset.focus;
    const sections = details.config.sections;
    const beforeCancel = details.emitted;
    open('add-row-0');
    edit('name','Brouillon');
    tool('Annuler l’ajout');
    const cancelWasLocal = details.emitted === beforeCancel;
    open('row-0-0');
    tool('Supprimer');
    const removedOnlyRow = details.config.sections[0].items.length===1 && details.config.sections[1].items.length===1;
    return {invalidWasLocal,bounds,noObjectPicker,nativeReadingPicker,draftWasLocal,maxThree,readings,gaugeCountAfterRemove,badge,
      emptyUntilAction,sections,cancelWasLocal,sameForm,focusedRow,focusedSection,defaultPrecision,removedOnlyRow};
  });
  assert.deepEqual(result,{
    invalidWasLocal:true,bounds:[120,200],noObjectPicker:true,nativeReadingPicker:true,draftWasLocal:true,maxThree:true,
    readings:[
      {entity:'sensor.flow',name:'Départ',unknown_option:'conservée',tap_action:{action:'more-info'}},
      {name:'Cible',entity:'sensor.target',tap_action:{action:'more-info'}},
      {entity:'sensor.return',name:'Retour'},
    ],
    gaugeCountAfterRemove:2,badge:{entity:'binary_sensor.flame',tap_action:{action:'more-info'}},
    emptyUntilAction:true,sections:[
      {items:[{entity:'sensor.starts',name:'Démarrages',precision:0},
        {name:'Historique',tap_action:{action:'navigate',navigation_path:'#history'}}],name:'Diagnostic',collapsible:true},
      {name:'Pompe',layout:'inline',custom_label:'préservé',items:[{entity:'sensor.pressure',precision:2,tap_action:{action:'more-info'}}]},
    ],
    cancelWasLocal:true,sameForm:true,focusedRow:'row-1-0',focusedSection:'section-0',defaultPrecision:1,removedOnlyRow:true,
  });
});

test('moving a room command skips measurements and leaving an incomplete activity discards its draft', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null,viewport:{width:320,height:700}});
  const {outputFiles} = await build({entryPoints:[path.resolve(__dirname,'../../src/index.js')],bundle:true,format:'iife',write:false});
  await page.addScriptTag({content:outputFiles[0].text});
  const result = await page.evaluate(() => {
    customElements.define('ha-form',class extends HTMLElement {});
    const editor = document.createElement('signature-card-editor');
    editor.hass = {language:'fr',states:{},connection:{}};
    document.body.append(editor);
    const root = editor.shadowRoot;
    const open = key => root.querySelector('[data-focus="'+key+'"]').click();
    let config,emitted=0;
    editor.addEventListener('config-changed',e=>{config=e.detail.config;emitted++;editor.setConfig(structuredClone(config));});
    editor.setConfig({type:'custom:signature-room',sub_buttons:[
      {entity:'light.desk',custom_key:4},{entity:'sensor.temp',css_class:'room-temperature'},'switch.outlet',
    ]});
    open('item-2');
    root.querySelector('.content-tools button[title="Monter"]').click();
    const reordered = config.sub_buttons;
    const focus = root.activeElement.dataset.focus;
    const listNames = [...root.querySelectorAll('[data-focus^="item-"] .content-label')].map(el=>el.textContent);
    editor.setConfig({type:'custom:signature-activities',items:[]});
    open('add-item');
    const form = root.querySelector('ha-form');
    form.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{name:'Imprimante'}}}));
    root.querySelector('.content-back').click();
    return {reordered,focus,listNames,emitted,leftovers:root.querySelectorAll('[data-focus^="item-"]').length};
  });
  assert.deepEqual(result,{reordered:['switch.outlet',{entity:'sensor.temp',css_class:'room-temperature'},
    {entity:'light.desk',custom_key:4}],focus:'item-0',listNames:['switch.outlet','light.desk'],emitted:1,leftovers:0});
});

test('editor persists only threshold, Hue and square overrides', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  const {outputFiles} = await build({entryPoints:[path.resolve(__dirname,'../../src/index.js')],bundle:true,format:'iife',write:false});
  await page.addScriptTag({content:outputFiles[0].text});
  const result = await page.evaluate(() => {
    customElements.define('ha-form',class extends HTMLElement {});
    const editor = customElements.get('signature-compact').getConfigElement();
    editor.hass = {language:'fr',states:{},connection:{},user:{id:'qa'}};
    document.body.append(editor);
    const root = editor.shadowRoot;
    let saved;
    editor.addEventListener('config-changed',e => {saved=e.detail.config;});
    const open = key => root.querySelector('[data-focus="'+key+'"]').click();
    function set(key,value) {
      const form = [...root.querySelectorAll('ha-form')].find(f=>f.schema.some(s=>s.name===key));
      form.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{...form.data,[key]:value}}}));
    }
    const scale = {enabled:true,transition:'smooth',values:[{value:4,color:'green'}]};
    const run = {};
    editor.setConfig({type:'custom:signature-compact',color_thresholds:scale,fill:{enabled:true},
      sub_buttons:[{entity:'sensor.other',color_thresholds:scale}]});
    open('appearance'); open('color_thresholds');
    set('threshold_mode','hard');
    run.stepped = saved.color_thresholds;
    run.subScale = saved.sub_buttons[0].color_thresholds;
    run.fill = saved.fill;
    set('threshold_mode','off'); run.off = saved.color_thresholds;
    set('threshold_mode','smooth'); run.smooth = saved.color_thresholds;

    editor.setConfig({type:'custom:signature-hue',mode:'light',color:'red',palette:['blue']});
    set('mode','scene'); run.scene = saved;

    for (const [name,artwork] of Object.entries({plain:{},illustrated:{image:'/local/a.png'},
        dynamic:{image:"{{ states('sensor.image') }}"}})) {
      editor.setConfig({type:'custom:signature-square',show_icon:true,...artwork});
      open('appearance');
      set('show_icon',false); run[name] = Object.hasOwn(saved,'show_icon') ? saved.show_icon : 'implicit';
      set('show_icon',true); run[name+'On'] = saved.show_icon;
    }
    return run;
  });
  const values = [{value:4,color:'green'}];
  assert.deepEqual(result,{
    stepped:{transition:'hard',values},subScale:{values},fill:{enabled:true},
    off:{enabled:false,transition:'hard',values},smooth:{values},
    scene:{type:'custom:signature-hue',mode:'scene',palette:['blue']},
    plain:false,plainOn:true,illustrated:'implicit',illustratedOn:true,dynamic:false,dynamicOn:true,
  });
});

test('Compact edits legacy appearance settings through the simplified controls', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  await page.addScriptTag({path:path.resolve(__dirname,'../../dist/ha-signature-cards.js'),type:'module'});
  const result = await page.evaluate(() => {
    customElements.define('ha-form',class extends HTMLElement {});
    const editor = document.createElement('signature-card-editor');
    editor.hass = {language:'fr',states:{},connection:{},user:{id:'qa'}};
    document.body.append(editor);
    const original = {type:'custom:signature-compact',entity:'sensor.spool',compact_mode:'value',
      tap_action:{action:'more-info'},value_style:'button',value_background:false,icon_rgb:true,icon_rgb_outline:true,
      secondary_swatch_attribute:'color',secondary_swatch_empty_attribute:'empty',icon_opacity_unavailable:0.4};
    let saved = null;
    editor.addEventListener('config-changed',ev=>{saved=ev.detail.config;});
    editor.setConfig(original);
    const root = editor.shadowRoot;
    root.querySelector('[data-focus="appearance"]').click();
    const forms = [...root.querySelectorAll('ha-form')];
    const fields = forms.flatMap(form=>form.schema.map(field=>field.name));
    const find = key => [...root.querySelectorAll('ha-form')].find(form=>form.schema.some(field=>field.name===key));
    const initial = ['value_style','show_spool_color','dim_unavailable_icon'].map(key=>find(key).data[key]);
    const opened = saved;
    function set(key,value) {
      const form = find(key);
      form.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{...form.data,[key]:value}}}));
    }
    set('show_spool_color',false); set('dim_unavailable_icon',false); set('value_style','text');
    const off = saved;
    set('show_spool_color',true); set('dim_unavailable_icon',true); set('value_style','button');
    return {opened,initial,fields,off,on:saved};
  });
  assert.equal(result.opened,null);
  assert.deepEqual(result.initial,['button_flat',true,true]);
  const base={type:'custom:signature-compact',entity:'sensor.spool',compact_mode:'value',tap_action:{action:'more-info'},icon_rgb:true};
  assert.deepEqual(result.off,base);
  assert.deepEqual(result.on,{...base,value_style:'button',show_spool_color:true,dim_unavailable_icon:true});
  for (const key of ['icon_rgb_outline','value_background','secondary_swatch_attribute','secondary_swatch_empty_attribute','icon_opacity_unavailable'])
    assert.ok(!result.fields.includes(key),key);
});
