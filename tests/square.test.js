import test from 'node:test';
import assert from 'node:assert/strict';
import { squareCornerBadge, squareSubButtons } from '../src/square.js';

test('Square resolves named and numbered sub-button styles, preserving local options and indices', () => {
  const config = {
    entity:'sensor.test_value',
    sub_buttons:[null, {css_class:'reading',icon_color:'orange'}, 'switch.test_badge'],
    sub_button_styles:{reading:{type:'badge',icon_color:'green'}, 2:{type:'switch'}, 3:{color:'red'}}
  };
  const snapshot = structuredClone(config);
  assert.deepEqual(squareSubButtons(config), [
    {entity:'sensor.test_value', index:1, css_class:'reading', type:'badge', icon_color:'orange'},
    {entity:'switch.test_badge', index:2, color:'red'}
  ]);
  assert.deepEqual(config,snapshot);
});

test('Square without sub-buttons reserves no space for controls', () => {
  assert.deepEqual(squareSubButtons({entity:'sensor.example'}),[]);
});

test('Square reserves its corner only for a single icon-only badge', () => {
  const icon = {type:'badge', entity:'sensor.example'};
  assert.equal(squareCornerBadge({},[icon]),true);
  assert.equal(squareCornerBadge({},[{...icon,name:'Battery'}]),false);
  assert.equal(squareCornerBadge({},[{...icon,name:'Battery',show_name:false}]),true);
  assert.equal(squareCornerBadge({},[{...icon,attribute:'battery_level'}]),false);
  assert.equal(squareCornerBadge({controls:'measure'},[icon]),false);
  assert.equal(squareCornerBadge({},[icon,icon]),false);
});
