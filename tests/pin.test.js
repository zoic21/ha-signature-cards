import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { guardPin, hashPin, installPin, requiresPin, disposePin } from '../src/pin.js';

test('PIN digest matches the saved SHA-256 vectors on local HTTP, including leading zeroes', () => {
  for (const pin of ['0','0073','87654321','7'.repeat(56),'9'.repeat(70)]) {
    assert.equal(hashPin(pin),createHash('sha256').update(pin).digest('hex'));
  }
  assert.notEqual(hashPin('0073'), hashPin('73'));
  assert.throws(() => hashPin('7a'));
});

test('protection filters HA accounts and preserves one-based original sub-button positions', () => {
  for (const ctx of [0,1,27]) assert.equal(requiresPin({}, 'tablet', ctx), true);
  assert.equal(requiresPin({enabled:false}, 'tablet', 1), false);
  assert.equal(requiresPin({users:['tablet']}, 'owner', 1), false);
  assert.equal(requiresPin({users:['tablet']}, undefined, 0), true);
  const scope = {scope:'sub_buttons', sub_buttons:['2',5]};
  assert.equal(requiresPin(scope, 'tablet', 0), false);
  assert.equal(requiresPin(scope, 'tablet', 1), false);
  assert.equal(requiresPin(scope, 'tablet', 2), true);
  assert.equal(requiresPin(scope, 'tablet', 5), true);
  assert.equal(requiresPin({scope:'sub_buttons',sub_buttons:[]}, 'tablet', 4), true);
  assert.equal(requiresPin({sub_buttons:['3']}, 'tablet', 0), true);
});

test('PIN guard is local to the configured host and an exempt account needs no modal', () => {
  const host = Object.assign(new EventTarget(),{isConnected:true});
  const options = {signature_pin:{users:['tablet'],code:'0073'}};
  const hass = {user:{id:'owner'},connection:{}};
  const node = {dataset:{pinIndex:'1'},parentNode:host};
  installPin(host, options, hass);
  let count = 0;
  assert.equal(guardPin(host,node,() => ++count),1);
  installPin(host, options, {...hass,user:{id:'tablet'}});
  node.hidden = true;
  guardPin(host,node,() => ++count);
  assert.equal(count,1);
  disposePin(host);
  assert.equal(guardPin(host,host,() => ++count),2);
});
