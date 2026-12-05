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

test('layout switches preserve previous layouts and seed a valid first entity when available', () => {
  const original = {entity:'switch.test',controls:'toggle'};
  const activities = editField(original,'layout','activities');
  assert.deepEqual(activities.items,[{entity:'switch.test'}]);
  assert.equal(activities.controls,'toggle');
  const fromList = editField({layout:'activities',items:[{entity:'media_player.test',control:'volume'}]},'layout','square');
  assert.equal(fromList.entity,'media_player.test');
  assert.equal(fromList.items[0].control,'volume');
  assert.equal(editField({layout:'activities',items:[]},'layout','compact',{states:{'light.test':{},'sensor.demo':{}}}).entity,'sensor.demo');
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
  const withAttribute = editField(secondary,'secondary_attribute','friendly_name');
  assert.deepEqual(withAttribute.secondary,{entity:'sensor.humidity',attribute:'friendly_name'});
  assert.equal(editField(secondary,'secondary_entity','').secondary,undefined);
  const old = {secondary:{entity:'sensor.humidity',prefix:'~'}};
  const text = editField(old,'secondary_text','Surveillance');
  assert.deepEqual(text.secondary,{entity:'sensor.humidity',prefix:'~',text:'Surveillance'});
  assert.deepEqual(editField(text,'secondary_text','').secondary,old.secondary);
});

test('equipment forms show controls used by the selected presentation', async () => {
  const { equipmentFields } = await import('../src/equipment-fields.js');
  const keys = config => equipmentFields(config).map(field=>Array.isArray(field) ? field[0] : field);
  assert.deepEqual(keys({layout:'panel',entity:'sensor.temperature'}),['variant','information']);
  assert.deepEqual(keys({layout:'panel',entity:'media_player.tv'}),['media_layout']);
  assert.deepEqual(keys({layout:'panel',entity:'media_player.tv',media_layout:'aligned'}),['media_layout','media_progress']);
  assert.deepEqual(keys({preset:'irrigation',role:'weekdays'}),['role']);
  assert.ok(keys({preset:'irrigation',role:'history'}).includes('calendar'));
});
