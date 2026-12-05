const assert = require('node:assert/strict');
const path = require('node:path');
const {test} = require('node:test');
const {build} = require('esbuild');
const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const fixture = source && require(path.resolve(source, 'styles/test/browser.cjs')).fixture;

test('editor keeps action-only buttons and migrated destinations while changing layouts', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  const {outputFiles} = await build({entryPoints:[path.resolve(__dirname,'../../src/index.js')],bundle:true,format:'iife',write:false});
  await page.addScriptTag({content:outputFiles[0].text});
  const result = await page.evaluate(() => {
    customElements.define('ha-form',class extends HTMLElement {});
    const editor = customElements.get('signature-card').getConfigElement();
    editor.hass = {language:'fr',states:{},connection:{},user:{id:'qa'}};
    document.body.append(editor);
    let config;
    editor.addEventListener('config-changed',e=>{config=e.detail.config;});
    const root = editor.shadowRoot;
    const field = (name, container=root) => [...container.querySelectorAll('ha-form')].find(f=>f.schema.some(s=>s.name===name));
    function set(form, key, value) {
      form.data = {...form.data,[key]:value};
      form.dispatchEvent(new CustomEvent('value-changed',{detail:{value:form.data},bubbles:true,composed:true}));
    }
    editor.setConfig({layout:'compact',entity:'light.test'});
    root.querySelector('section > button').click();
    const row = root.querySelector('details[data-key="sub_buttons0"]');
    set(field('type',row),'name','Actions');
    set(field('tap_action',row),'tap_action',{action:'navigate',navigation_path:'#lights'});
    const button = config.sub_buttons[0];
    const original = {layout:'navigation',items:[{name:'Home',tap_action:{action:'navigate',navigation_path:'#old',navigation_replace:true}}]};
    editor.setConfig(original);
    const pathField = field('path');
    const usesViewPicker = !!pathField.schema.find(f=>f.name==='path').selector.navigation;
    const previousPath = pathField.data.path;
    set(field('path'),'path','#lights');
    root.querySelector('section > button').click();
    set(field('path',root.querySelector('[data-key="items1"]')),'path','#second');
    set(field('family'),'family','activities');set(field('family'),'family','structure');set(field('layout'),'layout','navigation');
    const destinations = config.items;
    editor.setConfig({layout:'navigation',items:[]});
    set(field('family'),'family','activities');set(field('family'),'family','structure');set(field('layout'),'layout','navigation');
    return {button,previousPath,usesViewPicker,destinations,newEditorCount:config.items.length};
  });
  assert.deepEqual(result,{
    button:{name:'Actions',tap_action:{action:'navigate',navigation_path:'#lights'}},previousPath:'#old',usesViewPicker:true,
    destinations:[{name:'Home',tap_action:{action:'navigate',navigation_path:'#lights',navigation_replace:true}},{path:'#second'}],newEditorCount:0,
  });
});

test('room editor changes the displayed legacy measurement and can hide or clear it', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  const {outputFiles} = await build({entryPoints:[path.resolve(__dirname,'../../src/index.js')],bundle:true,format:'iife',write:false});
  await page.addScriptTag({content:outputFiles[0].text});
  const result = await page.evaluate(async () => {
    customElements.define('ha-form',class extends HTMLElement {});
    const editor = customElements.get('signature-card').getConfigElement();
    const card = document.createElement('signature-card');
    const hass = {language:'fr',connection:{},states:{
      'sensor.legacy':{state:'20',attributes:{unit_of_measurement:'°C'}},
      'sensor.selected':{state:'24',attributes:{unit_of_measurement:'°C'}},
    }};
    const initial = {layout:'room',entity:'sensor.legacy',sub_buttons:[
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
    const commands = [...editor.shadowRoot.querySelectorAll('summary[data-row]')].map(el=>el.textContent);
    const sameGroup = field('temperature_entity').closest('details') === field('show_state').closest('details');
    const initialPicker = field('temperature_entity').data.temperature_entity;
    const initialValue = await displayed();
    set('temperature_entity','sensor.selected');
    const selected = await displayed();
    set('show_state',false);
    const hidden = await displayed();
    set('show_state',true);
    const restored = await displayed();
    set('temperature_entity','');
    return {commands,sameGroup,initialPicker,initialValue,selected,hidden,restored,cleared:await displayed(),
      clearedSource:config.temperature_entity,action:config.sub_buttons[0].tap_action};
  });
  assert.deepEqual(result,{
    commands:['Lumière'],sameGroup:true,initialPicker:'sensor.legacy',initialValue:'20',selected:'24',hidden:null,restored:'24',cleared:null,
    clearedSource:null,action:{action:'more-info'},
  });
});

test('activity settings edit conditions, multiple readings and a distinct button action', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  const {outputFiles} = await build({entryPoints:[path.resolve(__dirname,'../../src/index.js')],bundle:true,format:'iife',write:false});
  await page.addScriptTag({content:outputFiles[0].text});
  const result = await page.evaluate(async () => {
    customElements.define('ha-form',class extends HTMLElement {});
    customElements.define('ha-card-conditions-editor',class extends HTMLElement {});
    const editor = customElements.get('signature-card').getConfigElement();
    editor.hass = {language:'fr',states:{},connection:{},user:{id:'qa'}};
    document.body.append(editor);
    const tap_action = {action:'navigate',navigation_path:'/lovelace/printer'};
    const original = {condition:'state',entity:'sensor.printer',state_not:'offline'};
    let config;
    editor.addEventListener('config-changed',event=>{config=event.detail.config;});
    editor.setConfig({layout:'activities',items:[{entity:'sensor.printer',visibility:[original],tap_action}]});
    const details = key => editor.shadowRoot.querySelector('details[data-key="'+key+'"]');
    const form = (container,key) => [...container.querySelectorAll('ha-form')].find(el=>el.schema.some(field=>field.name===key));
    const set = (container,key,value) => {
      const field = form(container,key);
      field.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{...field.data,[key]:value}},bubbles:true}));
    };
    const visibility = details('items0visibility');
    visibility.open = true;
    visibility.dispatchEvent(new Event('toggle'));
    await Promise.resolve();
    const conditions = visibility.querySelector('ha-card-conditions-editor');
    const initial = conditions.conditions;
    conditions.dispatchEvent(new CustomEvent('value-changed',{detail:{value:[
      original,{condition:'numeric_state',entity:'sensor.progress',above:0},
    ]},bubbles:true}));
    set(details('items0information'),'activity_information_mode','custom');
    for (const [index,entity] of ['sensor.progress','sensor.finish'].entries()) {
      details('items0information').querySelector(':scope > button').click();
      set(details('items0information'+index),'entity',entity);
    }
    set(details('items0information1'),'format','time');
    set(details('items0information1'),'prefix','Fin ');
    set(details('items0'),'control','action');
    set(details('items0command'),'tap_action',{action:'more-info'});
    return {initial,item:config.items[0]};
  });
  assert.deepEqual(result,{
    initial:[{condition:'state',entity:'sensor.printer',state_not:'offline'}],
    item:{entity:'sensor.printer',visibility:[
      {condition:'state',entity:'sensor.printer',state_not:'offline'},
      {condition:'numeric_state',entity:'sensor.progress',above:0},
    ],information:[{entity:'sensor.progress'},{entity:'sensor.finish',format:'time',prefix:'Fin '}],
    tap_action:{action:'navigate',navigation_path:'/lovelace/printer'},control:'action',command:{tap_action:{action:'more-info'}}},
  });
});
