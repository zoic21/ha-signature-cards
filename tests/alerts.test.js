import test from 'node:test';
import assert from 'node:assert/strict';
import { alertSourceIds, applyAlertTint, collectEntityIds, makeAlertBadge, selectAlert } from '../src/alerts.js';

const entity = 'sensor.appliance';
const second = 'sensor.auxiliary';
const base = { entity };
const [active, pending] = alertSourceIds(base);
const custom = (id = entity, rule = 'temperature') => ({ id: `rule:${rule}:${id}`, entity_id: id });
const pack = (id = entity, name = 'battery') => ({ id: `${name}:${id}`, entity_id: id });
const source = (alerts, attributes = {}) => ({ state: String(alerts.length), attributes: { alerts, ...attributes } });
const hass = (a = [], p = []) => ({ connection: {}, states: { [active]: source(a), [pending]: source(p) } });

test('discover primary, secondary, target, grouped buttons and explicit external entities only', () => {
  const config = {
    secondary: second,
    entity,
    sub_buttons: [{ entity: 'light.lamp', tap_action: { action: 'perform-action', perform_action: 'light.toggle',
      target: { entity_id: ['light.other'] } } }],
    fill: { reference_entity: 'sensor.total' }, visibility: [{ condition: 'state', entity: 'binary_sensor.running' }],
    image: 'switch.fake', cards: [{ entity: 'light.unrelated' }],
    alert_manager: { sensors: { active: 'sensor.active' }, entities: { 'sensor.external': {} } },
  };
  assert.deepEqual(collectEntityIds(config), [entity, second, 'light.lamp', 'light.other', 'sensor.total', 'binary_sensor.running', 'sensor.external']);
  assert.strictEqual(collectEntityIds(config), collectEntityIds(config));
  assert.deepEqual(alertSourceIds(config), ['sensor.active', pending]);
  assert.deepEqual(alertSourceIds({ alert_manager: false }), []);
  assert.equal(collectEntityIds({ text: "{{ states('sensor.power') }} {{ states.switch.lamp.state }}" }).length, 2);
});

test('a panel with calculated readings includes the entity-backed Recorder sources in its alert badge', () => {
  const panel = {type:'custom:signature-panel', statistics:{statistic_ids:[entity,'recorder:external']},
    information:[{statistics:{statistic_ids:[second],subtract_statistic_ids:['sensor.offset'],part_statistic_ids:[second]}}]};
  assert.deepEqual(collectEntityIds(panel), [entity, second, 'sensor.offset']);
  assert.equal(selectAlert(hass([custom(second)]), panel)?.entity, second);
});

test('default badge is limited to custom rules and monitors secondary/sub-button entities', () => {
  const ha = hass([pack(), custom(second)], [custom()]);
  const config = { ...base, sub_buttons: [{ entity: second }] };
  assert.deepEqual(selectAlert(ha, config), { id: custom(second).id, entity: second, state: 'active',
    color: 'var(--red-color, var(--error-color, #f44336))', icon: 'mdi:format-list-checks', truncated: false });
  assert.equal(selectAlert(ha, config, [entity]).state, 'pending');
  assert.equal(selectAlert(ha, { ...config, alert_manager: false }), null);
  assert.equal(selectAlert(ha, { ...config, alert_manager: { ignore_pending: true } }, [entity]), null);
  assert.equal(selectAlert(hass([pack()]), base), null);
  assert.equal(selectAlert({ states: {} }, base), null);
});

test('active badges use the Alert Manager icon and theme color for the selected pack', () => {
  const red = 'var(--red-color, var(--error-color, #f44336))';
  for (const [type, icon, color] of [
    ['unavailable', 'mdi:help-network-outline', red],
    ['connectivity', 'mdi:lan-disconnect', 'var(--orange-color, #ff9800)'],
    ['unifi', 'mdi:router-wireless', 'var(--teal-color, #009688)'],
    ['battery', 'mdi:battery-low', 'var(--amber-color, #ffc107)'],
    ['execution_errors', 'mdi:script-text-outline', 'var(--purple-color, #9c27b0)'],
    ['flapping', 'mdi:pulse', 'var(--pink-color, #e91e63)'],
    ['update_available', 'mdi:update', 'var(--blue-color, #2196f3)'],
    ['coherence', 'mdi:check-network-outline', red],
    ['unknown_pack', 'mdi:alert-circle', red],
    ['constructor', 'mdi:alert-circle', red],
  ]) {
    const config = { ...base, alert_manager: { packs: { [type]: {} } } };
    const alert = selectAlert(hass([pack(entity, type)]), config);
    assert.equal(alert.icon, icon, type);
    assert.equal(alert.color, color, type);
  }
});

test('an external update entity uses the pending clock, then blue update, with independent overrides', () => {
  const update = 'update.device_builder';
  const row = pack(update, 'update_available');
  const config = (options = {}) => ({ alert_manager: {
    entities: { [update]: { packs: { update_available: options } } },
  } });
  const waiting = selectAlert(hass([], [row]), config());
  assert.equal(waiting.icon, 'mdi:clock-outline');
  assert.equal(waiting.color, 'var(--orange-color, #ff9800)');
  const ha = hass([row]);
  const colored = selectAlert(ha, config({ colors: { active: 'green' } }));
  assert.equal(colored.color, 'var(--green-color, #4caf50)');
  assert.equal(colored.icon, 'mdi:update');
  const customIcon = selectAlert(ha, config({ icons: { active: 'mdi:download' } }));
  assert.equal(customIcon.icon, 'mdi:download');
  assert.equal(customIcon.color, 'var(--blue-color, #2196f3)');
});

test('same severity keeps configured entity order and uses a stable alert-ID tie break', () => {
  const ha = hass([custom(second), custom(entity, 'z'), custom(entity, 'a')]);
  const config = { ...base, secondary: second };
  assert.equal(selectAlert(ha, config).id, custom(entity, 'a').id);
  assert.equal(selectAlert(ha, config, [second, entity]).entity, second);
});

test('pack activation, entity overrides, pending opt-outs and mixed exclusions use IDs', () => {
  const ha = hass([], [pack(), pack(second), custom(entity, 'a')]);
  const config = { ...base, alert_manager: {
    ignore_pending: true, colors: { pending: 'amber' }, packs: { battery: { icons: { pending: 'mdi:battery-clock' } } },
    entities: { [entity]: { exclude: ['a', 'battery'] }, [second]: { colors: { pending: 'red' },
      packs: { battery: { ignore_pending: false, colors: { pending: 'teal' }, icons: { pending: 'bad-icon' } } } } },
  } };
  const alert = selectAlert(ha, config);
  assert.equal(alert.entity, second);
  assert.equal(alert.icon, 'mdi:battery-clock');
  assert.equal(alert.color, 'var(--teal-color, #009688)');
  assert.equal(selectAlert(ha, config, [entity]), null);
  assert.equal(selectAlert(ha, { ...base, alert_manager: { entities: { [entity]: { exclude: true } } } }), null);
  assert.equal(selectAlert(hass([pack(entity, 'constructor')]), { ...base, alert_manager: { packs: {} } }), null);
});

test('custom sources, unavailable, zero, acknowledged and truncated partitions never invent an alert', () => {
  const config = { ...base, alert_manager: { sensors: { active: 'sensor.custom' } } };
  const ha = hass([custom()]);
  ha.states['sensor.custom'] = { state: '2', attributes: { alerts: [custom(second)], alerts_omitted: 1 } };
  assert.equal(selectAlert(ha, config), null);
  ha.states[pending] = source([custom()]);
  assert.equal(selectAlert(ha, config).truncated, true);
  assert.equal(selectAlert(ha, config).state, 'pending');
  ha.states['sensor.custom'] = { state: '3', attributes: { alerts: [custom(), { entity_id: entity }, null], alerts_omitted: 2 } };
  assert.equal(selectAlert(ha, config).state, 'active');
  for (const state of ['unavailable', 'unknown', '0']) {
    ha.states['sensor.custom'] = { state, attributes: { alerts: [custom()] } };
    delete ha.states[pending];
    ha.states['sensor.alert_manager_main_acknowledged'] = source([custom()]);
    assert.equal(selectAlert(ha, config), null);
  }
  assert.equal(selectAlert({ states: { [active]: { state: '2', attributes: { alerts: 'invalid' } } } }, base), null);
});

test('index is shared per source and connection, revision-aware and invalidated on recreation', () => {
  let reads = 0;
  const observed = (item) => {
    const row = { ...item };
    Object.defineProperty(row, 'entity_id', { get() { ++reads; return item.entity_id; } });
    return row;
  };
  const ha = hass();
  const partition = (item, revision, changed = 'time1') => ({
    ...source([observed(item)], { alerts_revision: revision }), last_changed: changed,
  });
  ha.states[active] = partition(custom(), 1);
  assert.ok(selectAlert(ha, base));
  const once = reads;
  assert.ok(once);
  assert.equal(selectAlert({ ...ha }, { entity: second }), null);
  assert.equal(reads, once);
  ha.states[active] = partition(custom(), 1);
  assert.ok(selectAlert(ha, base));
  assert.equal(reads, once);
  ha.states[active] = partition(custom(second), 2);
  assert.equal(selectAlert(ha, base), null);
  ha.states[active] = partition(custom(), 2, 'time2');
  assert.ok(selectAlert(ha, base));
  assert.equal(selectAlert({ connection: {}, states: { [active]: partition(custom(second), 2, 'time2') } }, base), null);
  ha.states[active] = source([custom(second)]);
  assert.equal(selectAlert(ha, base), null);
  ha.states[active] = source([custom()]);
  assert.ok(selectAlert(ha, base));
});

test('badge accessibility, tint, neutral option and resolution have independent lifecycles', (t) => {
  const createElement = () => ({ style: { backgroundColor: '' }, attributes: {}, children: [],
    setAttribute(key, value) { this.attributes[key] = value; }, append(el) { this.children.push(el); } });
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'document');
  Object.defineProperty(globalThis, 'document', { value: { createElement }, configurable: true });
  t.after(() => previous ? Object.defineProperty(globalThis, 'document', previous) : delete globalThis.document);
  const ha = { ...hass([custom()]), language: 'fr' };
  const config = { ...base, alert_manager: { color_badge: false, color_card: true } };
  const badge = makeAlertBadge(ha, config);
  assert.equal(badge.attributes.role, 'img');
  assert.equal(badge.attributes['aria-label'], 'Alerte active');
  assert.equal(badge.attributes['data-am-state'], 'active');
  assert.equal(badge.children[0].attributes.icon, 'mdi:format-list-checks');
  assert.match(badge.style.color, /neutral/);
  const element = createElement();
  element.style.backgroundColor = 'green';
  applyAlertTint(element, ha, config);
  assert.match(element.style.backgroundColor, /color-mix/);
  assert.equal(makeAlertBadge(ha, { ...config, alert_manager: { color_card: true, show_badge: false } }), null);
  const clear = hass();
  applyAlertTint(element, clear, config);
  assert.equal(element.style.backgroundColor, 'green');
  assert.equal(makeAlertBadge(clear, config), null);
});

test('carousel subscribes to the effective sources of every enabled activity', () => {
  const customActive = 'sensor.pack_active', customPending = 'sensor.pack_pending';
  const mine = { sensors: { active:customActive, pending:customPending } };
  const get = (parent, children) => alertSourceIds({ type:'custom:signature-activities', alert_manager:parent,
    items:children.map(alert_manager => ({ entity:'sensor.test', alert_manager })) });
  assert.deepEqual(get(false, [undefined, false]), []);
  assert.deepEqual(get(false, [true]), [active,pending]);
  assert.deepEqual(get(false, [{}]), [active,pending]);
  assert.deepEqual(get(false, [{sensors:{active:customActive}}]), [customActive,pending]);
  assert.deepEqual(get(true, [false]), []);
  assert.deepEqual(get(undefined, [undefined, true, {}]), [active,pending]);
  assert.deepEqual(get(mine, [undefined, false, {}]), [customActive, customPending]);
  assert.deepEqual(get(mine, [{sensors:{pending:'sensor.other_pending'}}]), [customActive,'sensor.other_pending']);
  assert.deepEqual(get(mine, [false, true, {sensors:{pending:'sensor.other_pending'}}]), [active,pending,customActive,'sensor.other_pending']);
  assert.deepEqual(get(mine, []), []);
  // The visual editor preserves fields from other layouts when switching back to a compact tile.
  assert.deepEqual(alertSourceIds({ type:'custom:signature-compact', alert_manager:mine, items:[{alert_manager:true}] }), [customActive,customPending]);
});
