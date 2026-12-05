import test from 'node:test';
import {setCardVisible} from '../src/card-dom.js';
import assert from 'node:assert/strict';
import {familyOf, families, rendererOf, validateConfig, gridOptions} from '../src/families.js';
import {compileTemplates} from '../src/templates.js';
import {collectEntityIds} from '../src/alerts.js';

test('five editor families keep legacy layouts and equipment presets independent', () => {
  assert.equal(Object.keys(families).length,5);
  for (const [family, layouts] of Object.entries(families)) for (const layout of layouts) assert.equal(familyOf(layout), family);
  assert.equal(rendererOf({entity:'sensor.sample'}),'compact');
  assert.equal(rendererOf({layout:'panel',preset:'hue'}),'hue');
  assert.doesNotThrow(() => validateConfig({layout:'compact',preset:'irrigation',role:'weekdays'}));
  assert.throws(() => validateConfig({layout:'square',preset:'hue'}));
  assert.throws(() => validateConfig({layout:'activities',items:[{entity:'bad input'}]}));
  assert.equal(gridOptions({layout:'weather',presentation:'strip'}).rows,1);
  assert.equal(gridOptions({layout:'weather'}).rows,1);
  assert.equal(gridOptions({layout:'flow'}).rows,'auto');
});

test('behavior templates have their own lifecycle and never add presentation alerts', () => {
  const expr="{{ states('sensor.other') }}";
  const config={layout:'flow',slots:{1:{primary:'sensor.primary',name:expr}},reactions:{rules:[{template:"{{ states('sensor.only_rule') }}"}]},pin:{code:expr}};
  const fields=compileTemplates(config);
  assert.deepEqual(fields.map(f=>[f.path.join('.'),f.entity]),[['slots.1.name','sensor.primary']]);
  assert.ok(!collectEntityIds(config).includes('sensor.only_rule'));
});

test('self-hiding cards release only their own visibility and notify Lovelace once per change', () => {
  const host = new EventTarget();
  host.hidden = true;
  const view = {root:{host}};
  const events = [];
  host.addEventListener('card-visibility-changed', event => events.push(event.detail.value));
  setCardVisible(view, false);
  setCardVisible(view, true);
  assert.equal(host.hidden, true);
  assert.deepEqual(events, []);
  host.hidden = false;
  setCardVisible(view, false);
  setCardVisible(view, false);
  assert.equal(host.hidden, true);
  setCardVisible(view, true);
  setCardVisible(view, true);
  assert.equal(host.hidden, false);
  assert.deepEqual(events, [false,true]);
});
