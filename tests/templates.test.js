import test from "node:test";
import assert from "node:assert/strict";
import { compileTemplates, watchTemplates } from "../src/templates.js";

test("cards share HA templates and release them after the last owner leaves", async () => {
  const expression = "{{ states('sensor.detail') }}";
  const config = {entity: "sensor.primary", secondary: expression, tap_action: {data: {text: expression}}};
  const fields = compileTemplates(config);
  assert.equal(fields.length, 1);
  let deliver, closed = 0, subscriptions = 0;
  const connection = {async subscribeMessage(handler, message) {
    deliver = handler; subscriptions++;
    assert.equal(message.type, "render_template");
    assert.equal(message.variables.entity, "sensor.primary");
    return () => { closed++; };
  }};
  let changes = 0;
  const first = watchTemplates(config, fields, connection, () => changes++);
  const second = watchTemplates(config, fields, connection, () => changes++);
  await new Promise(resolve => setImmediate(resolve));
  deliver({result: "30 W"});
  assert.equal(subscriptions, 1);
  assert.equal(changes, 2);
  assert.deepEqual(first.config.secondary, {text: "30 W", entity: "sensor.detail"});
  assert.equal(config.secondary, expression);
  first.dispose();
  deliver({result: "31 W"});
  assert.equal(closed, 0);
  assert.equal(changes, 3);
  assert.equal(second.config.secondary.text, "31 W");
  second.dispose();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(closed, 1);
});

test("releasing a card before HA returns its subscription does not leak it", async () => {
  const config = {name: "{{ now() }}"};
  let subscribe, closed = 0;
  const connection = {subscribeMessage: () => new Promise(resolve => { subscribe = resolve; })};
  const observer = watchTemplates(config, compileTemplates(config), connection, () => {});
  observer.dispose();
  await new Promise(resolve => setImmediate(resolve));
  subscribe(() => closed++);
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(closed, 1);
});

test("a reopened view uses recent template results until HA confirms a fresh value", async () => {
  const config = {name: "{{ states('sensor.detail') }}"};
  const fields = compileTemplates(config);
  const callbacks = [];
  const connection = {async subscribeMessage(handler) { callbacks.push(handler); return () => {}; }};
  const first = watchTemplates(config, fields, connection, () => {});
  await Promise.resolve();
  callbacks[0]({result: 'Previous value'});
  first.dispose();

  const next = watchTemplates(config, fields, connection, () => {});
  assert.equal(next.config.name, 'Previous value');
  callbacks[0]({result: 'Late event from the closed subscription'});
  assert.equal(next.config.name, 'Previous value');
  await Promise.resolve();
  callbacks[1]({result: 'Current value'});
  assert.equal(next.config.name, 'Current value');
  next.dispose();
});

test('rounded Jinja fields refresh once across cards when their entity precision changes', async () => {
  const field = "{{ states('sensor.energy', rounded=True) }}";
  const config = {name:field,subtitle:'{{ unrelated }}'};
  const fields = compileTemplates(config);
  const calls = [];
  const connection = {async subscribeMessage(notify,{template}) {
    const record = {template,notify,closed:false};calls.push(record);return () => {record.closed=true;};
  }};
  const one = {'sensor.energy':{display_precision:1}};
  const a = watchTemplates(config,fields,connection,()=>{},one);
  const b = watchTemplates(config,fields,connection,()=>{},one);
  await Promise.resolve();
  calls[0].notify({result:'12.3'});
  a.refreshPrecision({...one,'sensor.other':{display_precision:2}});
  const zero = {'sensor.energy':{display_precision:0}};
  a.refreshPrecision(zero);b.refreshPrecision(zero);
  await Promise.resolve();
  assert.equal(calls.length,3);
  assert.equal(a.config.name,'12.3');
  calls[2].notify({result:'12'});
  calls[0].notify({result:'stale'});
  assert.equal(a.config.name,'12');assert.equal(b.config.name,'12');
  assert.equal(calls.filter(c=>c.template!==field).length,1);
  a.dispose();b.dispose();
});
