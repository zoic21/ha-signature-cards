import test from 'node:test';
import assert from 'node:assert/strict';

// Stand-in for custom-element registration. HA's form itself is exercised in the browser.
globalThis.HTMLElement = class {};
globalThis.customElements = new Map();
globalThis.customElements.define = (name, value) => globalThis.customElements.set(name, value);
const { editField } = await import('../src/editor.js');

test('an unrelated form edit retains advanced settings, actions, and unknown configuration', () => {
  const base = Object.freeze({ entity:'sensor.test', name:'Before', alert_manager:{entities:{'switch.test':{exclude:true}}},
    secondary:{entity:'sensor.other',prefix:'~'}, illustration:{image:'/local/a.png',image_dark:'/local/b.png',columns:4},
    tap_action:{action:'navigate',navigation_path:'#test'}, advanced_extension:{key:true} });
  const result = editField(base, 'name', 'After');
  assert.equal(result.name, 'After');
  for (const key of Object.keys(base).filter(key => key !== 'name')) assert.strictEqual(result[key],base[key]);
  assert.strictEqual(editField(result, 'name', 'After'), result);
  const updated = editField(result,'image_url','/local/new.png');
  assert.deepEqual(updated.illustration,{...base.illustration,image:'/local/new.png'});
  assert.equal(updated.image, undefined);
  const detail = editField(updated,'secondary_entity','sensor.changed');
  assert.deepEqual(detail.secondary,{entity:'sensor.changed',prefix:'~'});
  const disabled = editField(detail,'alert_badge',false);
  assert.deepEqual(disabled.alert_manager,{...base.alert_manager,show_badge:false});
  assert.equal(editField({alert_manager:false},'alert_badge',true).alert_manager,undefined);
});

test('graduations can be switched on and off without changing the configured range', () => {
  const range = {entity:'input_text.energy',min:5,max:80,step:5,end_value:'Full',color:'{{ accent }}'};
  const graduated = editField(range,'graduated',true);
  assert.deepEqual(graduated,{...range,graduated:true});
  assert.deepEqual(editField(graduated,'graduated',false),range);
});

test('visibility presets write real dashboard conditions and leave unrelated options intact', () => {
  const item = {entity:'switch.test',control:'power',visibility:[{condition:'numeric_state',above:2}]};
  const renamed = editField(item,'name','Device');
  assert.strictEqual(renamed.visibility,item.visibility);
  const active = editField(item,'visibility_preset','active');
  assert.deepEqual(active.visibility,[{condition:'state',state_not:['off','idle','standby','unknown','unavailable']}]);
  assert.strictEqual(editField(active,'visibility_preset','active'),active);
  assert.equal(editField(active,'visibility_preset','always').visibility,undefined);
  assert.equal(editField(item,'name','').name, undefined);
});

test('cold editor loads the native form once across concurrent opens and reuses the loaded element', async () => {
  const { ensureEditorForm } = await import('../src/editor.js');
  const previous = Object.getOwnPropertyDescriptor(globalThis,'window');
  let loads = 0, editorLoads = 0;
  class BuiltIn {
    static async getConfigElement() { editorLoads++; customElements.define('ha-form',class {}); }
  }
  const loadCardHelpers = async () => {
    loads++;
    return { createCardElement(config) { assert.deepEqual(config,{type:'entities',entities:[]}); return new BuiltIn(); } };
  };
  Object.defineProperty(globalThis,'window',{value:{loadCardHelpers},configurable:true});
  try {
    assert.equal(customElements.get('ha-form'),undefined);
    await Promise.all([ensureEditorForm(),ensureEditorForm(),ensureEditorForm()]);
    await ensureEditorForm();
    assert.equal(loads,1);
    assert.equal(editorLoads,1);
  } finally {
    customElements.delete('ha-form');
    if (previous) Object.defineProperty(globalThis,'window',previous); else delete globalThis.window;
  }
});

test('secondary entity and text can be picked, edited or cleared without losing existing details', () => {
  const secondary = {secondary:'sensor.humidity'};
  assert.equal(editField(secondary,'secondary_entity','').secondary,undefined);
  const old = {secondary:{entity:'sensor.humidity',prefix:'~'}};
  const text = editField(old,'secondary_text','Surveillance');
  assert.deepEqual(text.secondary,{entity:'sensor.humidity',prefix:'~',text:'Surveillance'});
  assert.deepEqual(editField(text,'secondary_text','').secondary,old.secondary);
});

test('equipment forms show controls used by the selected presentation', async () => {
  const { equipmentFields, equipmentChoices } = await import('../src/equipment-fields.js');
  const keys = (kind, config) => equipmentFields(kind, config).map(field=>Array.isArray(field) ? field[0] : field);
  assert.deepEqual(keys('panel',{entity:'sensor.temperature'}),['variant','information']);
  const [[, variants]] = equipmentFields('panel',{entity:'sensor.temperature'});
  assert.deepEqual(variants.map(([value]) => value),['classic','strip','room_header']);
  assert.deepEqual(keys('panel',{entity:'media_player.tv'}),['media_layout']);
  assert.deepEqual(keys('panel',{entity:'media_player.tv',media_layout:'aligned'}),['media_layout','media_progress']);
  assert.deepEqual(keys('panel',{entity:'media_player.tv',media_layout:'adaptive'}),['media_layout','media_progress']);
  for (const media_layout of ['tv','amplifier']) {
    assert.ok(equipmentChoices.media_layout.some(([value]) => value === media_layout));
    assert.deepEqual(keys('panel',{entity:'media_player.tv',media_layout}),media_layout==='tv'?['media_layout']:['media_layout','media_short_name']);
  }
});

test('only classic measurement panels offer the adaptive title size', async () => {
  const {appearanceFields} = await import('../src/editor-options.js');
  const config = {type:'custom:signature-panel',entity:'sensor.temperature',title:'Chambre principale'};
  assert.ok(appearanceFields('panel',config).includes('title_size'));
  assert.ok(appearanceFields('panel',{...config,variant:'heading'}).includes('title_size'));
  for (const other of [{variant:'strip'},{entity:'media_player.tv'}]) {
    assert.ok(!appearanceFields('panel',{...config,...other}).includes('title_size'));
  }
  const large = editField(config,'title_size','large');
  assert.deepEqual(large,{...config,title_size:'large'});
  assert.deepEqual(editField(large,'title_size','standard'),config);
});

test('Square exposes alignment, compact headers and the optional corner icon', async () => {
  const {appearanceFields} = await import('../src/editor-options.js');
  const config = {type:'custom:signature-square',entity:'sensor.temperature',auto_height:true};
  assert.ok(appearanceFields('square',config).includes('value_alignment'));
  assert.ok(appearanceFields('square',config).includes('compact_header'));
  assert.ok(appearanceFields('square',config).includes('icon_position'));
  for (const other of [{auto_height:false},{controls:'measure'},{image:'/local/room.webp'}]) {
    assert.ok(!appearanceFields('square',{...config,...other}).includes('compact_header'));
    assert.ok(!appearanceFields('square',{...config,...other}).includes('icon_position'));
  }
  const aligned = editField(config,'value_alignment','right');
  const compact = editField(aligned,'compact_header',true);
  assert.deepEqual(compact,{...config,value_alignment:'right',compact_header:true});
  assert.deepEqual(editField(editField(compact,'compact_header',false),'value_alignment','left'),config);
  const corner = editField(config,'icon_position','bottom_right');
  assert.deepEqual(corner,{...config,icon_position:'bottom_right'});
  assert.ok(!appearanceFields('square',corner).includes('compact_header'));
  assert.deepEqual(editField(corner,'icon_position','top_left'),config);
});

test('classic panels expose and preserve a templated subtitle', async () => {
  const {appearanceFields} = await import('../src/editor-options.js');
  const config = {type:'custom:signature-panel',entity:'vacuum.robot',title:'Aspirateur'};
  assert.ok(appearanceFields('panel',config).includes('subtitle'));
  assert.ok(appearanceFields('panel',config).includes('subtitle_position'));
  for (const other of [{variant:'strip'},{variant:'room_header'},{entity:'media_player.tv'}]) {
    assert.ok(!appearanceFields('panel',{...config,...other}).includes('subtitle'));
  }
  const subtitle = '{{ states(entity) }}';
  const edited = editField(config,'subtitle',subtitle);
  assert.deepEqual(edited,{...config,subtitle});
  assert.deepEqual(editField(edited,'subtitle',''),config);
  const inline = editField(edited,'subtitle_position','inline');
  assert.deepEqual(inline,{...edited,subtitle_position:'inline'});
  assert.deepEqual(editField(inline,'subtitle_position','below'),edited);
});
