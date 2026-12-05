// Browser fixture from the Signature Bubble modules repository (with npm ci).
// Set SIGNATURE_BUBBLE_SOURCE and optionally BUBBLE_STYLE_BROWSER_PATH.
const assert = require('node:assert/strict');
const path = require('node:path');
const { test } = require('node:test');

const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const fixture = source && require(path.resolve(source, 'styles/test/browser.cjs')).fixture;
const bundle = process.env.SIGNATURE_TEST_BUNDLE || path.resolve(__dirname, '../../dist/ha-signature-cards.js');
const skip = source ? false : 'Set SIGNATURE_BUBBLE_SOURCE to the Bubble modules checkout.';

async function setup(t, width = 1024, touch = false) {
  const page = await fixture(t, {
    prepare: null, viewport: {width, height: 720}, hasTouch: touch, reducedMotion: 'reduce'
  });
  await page.setContent('<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:0}</style><main><signature-card></signature-card></main>');
  await page.addScriptTag({path: bundle, type: 'module'});
  await page.evaluate(async () => {
    await customElements.whenDefined('signature-card');
    const card = document.querySelector('signature-card');
    const tv = 'media_player.television', player = 'media_player.streamer', amp = 'media_player.receiver';
    const subscriptions = [], unsubscribed = [], actions = [], visibility = [];
    const make = (entity_id, state, attributes) => ({entity_id, state, attributes});
    let hass = {
      language: 'fr', locale: {language: 'fr'},
      states: {
        [tv]: make(tv, 'on', {friendly_name: 'Télévision', device_class: 'tv', supported_features: 384}),
        [player]: make(player, 'playing', {friendly_name: 'Lecteur', media_title: 'Film', media_position: 59, supported_features: 16385}),
        [amp]: make(amp, 'on', {friendly_name: 'Amplificateur', device_class: 'receiver', source: 'TV Audio', volume_level: 0.41, supported_features: 4})
      },
      connection: {
        subscribeMessage(callback, message) {
          const entry = {callback, message};
          subscriptions.push(entry);
          return Promise.resolve(() => unsubscribed.push(entry));
        }
      }
    };
    const entities = [];
    document.addEventListener('hass-action', e => {
      actions.push(e.detail.config.tap_action);
      entities.push(e.detail.config.entity);
    });
    document.addEventListener('card-visibility-changed', e => visibility.push(e.detail.value));
    const tick = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const configure = async config => { card.setConfig(config); card.hass = hass; await tick(); };
    const update = async (id, changes) => {
      const old = hass.states[id];
      hass = {...hass, states: {...hass.states, [id]: {...old, ...changes, attributes: {...old?.attributes, ...changes.attributes}}}};
      card.hass = hass;
      await tick();
    };
    await configure({layout: 'activities', items: [{entity: tv}, {entity: player}, {entity: amp}]});
    window.activityFixture = {card, root: card.shadowRoot, tv, player, amp, tick, configure, update,
      actions, entities, visibility, subscriptions, unsubscribed};
  });
  return page;
}

const viewports = [[320, true], [390, true], [650, false], [700, false], [701, false], [900, true], [1024, true], [1280, false]];

for (const [width, touch] of viewports) {
  test('Activities layout and controls at ' + width + ' px', {skip}, async t => {
    const page = await setup(t, width, touch);
    const metrics = await page.evaluate(() => {
      const {root} = window.activityFixture;
      const rail = root.querySelector('.rail'), first = rail.children[0];
      return {
        height: root.querySelector('.carousel').offsetHeight,
        railHeight: rail.clientHeight, railContentHeight: rail.scrollHeight,
        contentOverflow: [...rail.children].some(el => el.scrollWidth > el.clientWidth),
        documentWidth: document.documentElement.scrollWidth,
        buttonHeight: first.querySelector('.command').offsetHeight,
        firstWidth: first.getBoundingClientRect().width, railWidth: rail.clientWidth
      };
    });
    assert.equal(metrics.height, 52);
    assert.equal(metrics.railHeight, metrics.railContentHeight);
    assert.equal(metrics.contentOverflow, false);
    assert.equal(metrics.documentWidth, width);
    assert.equal(metrics.buttonHeight, 44);
    assert.ok(metrics.firstWidth < metrics.railWidth / 2);
    await page.getByRole('button', {name: 'Éteindre · Télévision', exact: true}).press('Enter');
    await page.getByRole('button', {name: 'Mettre en pause · Lecteur', exact: true}).press('Space');
    await page.getByRole('slider', {name: 'Volume · Amplificateur', exact: true}).press('ArrowRight');
    const commands = await page.evaluate(() => window.activityFixture.actions);
    assert.deepEqual(commands.map(action => [action.perform_action, action.target.entity_id]), [
      ['media_player.turn_off', 'media_player.television'],
      ['media_player.media_pause', 'media_player.streamer'],
      ['media_player.volume_set', 'media_player.receiver']
    ]);
    assert.equal(commands[2].data.volume_level, 0.42);
  });
}

test('Activities size to their labels, page by the next tile and open the correct entity', {skip}, async t => {
  const page = await setup(t,390);
  const sizes = await page.evaluate(async () => {
    const {configure,root,tv,player,amp} = window.activityFixture;
    const items = [
      {entity:tv,name:'TV',control:'none'},
      {entity:player,name:'Lecteur multimédia du salon',control:'none'},
      {entity:amp,name:'Amplificateur du salon',control:'none'},
      {entity:tv,name:'Téléviseur de la chambre',control:'none'},
    ];
    const widths = () => [...root.querySelectorAll('.activity')].map(tile=>tile.getBoundingClientRect().width);
    await configure({layout:'activities',items:items.slice(0,1)});
    const single = widths()[0];
    await configure({layout:'activities',items});
    return {single,widths:widths()};
  });
  assert.equal(sizes.single,sizes.widths[0]);
  assert.ok(sizes.widths[1] > sizes.single);
  const previous = page.getByRole('button',{name:'Activité précédente'});
  const next = page.getByRole('button',{name:'Activité suivante'});
  assert.equal(await previous.isVisible(),false);
  await next.click();
  const offset = await page.evaluate(()=>window.activityFixture.root.querySelector('.rail').scrollLeft);
  assert.ok(Math.abs(offset - (sizes.widths[0] + 7)) < 2);
  await previous.click();
  assert.equal(await page.evaluate(()=>window.activityFixture.root.querySelector('.rail').scrollLeft),0);
  await previous.waitFor({state:'hidden'});
  await page.evaluate(()=>{
    const rail = window.activityFixture.root.querySelector('.rail');
    rail.scrollLeft = rail.scrollWidth;
  });
  await next.waitFor({state:'hidden'});
  assert.equal(await previous.isVisible(),true);
  await page.locator('.activity[aria-label="Lecteur multimédia du salon"] .main').click();
  const events = await page.evaluate(()=>[window.activityFixture.actions,window.activityFixture.entities]);
  assert.deepEqual(events,[[{action:'more-info'}],['media_player.streamer']]);
});

test('Unrelated HA updates and playback ticks preserve the other activities', {skip}, async t => {
  const page = await setup(t);
  const changes = await page.evaluate(async () => {
    const {root, update, player} = window.activityFixture;
    let writes = 0, receiverWrites = 0;
    const receiver = root.querySelector('.rail').children[2];
    const observer = new MutationObserver(records => {
      writes += records.length;
      receiverWrites += records.filter(record => receiver.contains(record.target)).length;
    });
    observer.observe(root, {attributes: true, characterData: true, childList: true, subtree: true});
    await update('sensor.unrelated', {state: '1'});
    const unrelated = writes;
    for (let i = 0; i < 5; i++) await update(player, {attributes: {media_position: 80 + i}});
    observer.disconnect();
    return {unrelated, writes, receiverWrites, title: root.querySelectorAll('.detail')[1].textContent};
  });
  assert.equal(changes.unrelated, 0);
  assert.equal(changes.receiverWrites, 0);
  assert.match(changes.title, /1:24/);
});

test('Pending volume reconciles with an update received during a drag', {skip}, async t => {
  const page = await setup(t);
  await page.evaluate(async () => {
    const {root, amp, update} = window.activityFixture;
    const input = root.querySelector('input[aria-label]');
    input.focus();
    input.dispatchEvent(new PointerEvent('pointerdown', {bubbles: true}));
    input.value = '53';
    await update(amp, {attributes: {volume_level: 0.62}});
    if (input.value !== '53') throw new Error('HA update interrupted volume interaction');
    input.dispatchEvent(new PointerEvent('pointerup', {bubbles: true}));
    input.dispatchEvent(new Event('change', {bubbles: true}));
  });
  await page.waitForFunction(() => window.activityFixture.root.activeElement?.value === '62');
  const sent = await page.evaluate(() => window.activityFixture.actions.at(-1));
  assert.equal(sent.data.volume_level, 0.53);
});

test('Jinja refresh preserves focus, condition results and subscriptions until removal', {skip}, async t => {
  const page = await setup(t);
  const result = await page.evaluate(async () => {
    const {card, root, tick, configure, amp, tv, subscriptions, unsubscribed, visibility} = window.activityFixture;
    const items = [amp, tv].map(entity => ({
      entity, name: '{{ states("sensor.title") }}', visibility: [{condition: 'template', value_template: '{{ true }}'}]
    }));
    await configure({layout: 'activities', hide_empty: true, items});
    const backend = () => subscriptions.filter(entry => entry.message.type === 'subscribe_condition');
    const cond = backend()[0];
    const initial = card.hidden;
    cond.callback({result: true});
    await tick();
    const input = root.querySelector('input[aria-label]');
    input.focus();
    for (const entry of subscriptions.filter(entry => entry.message.type === 'render_template')) {
      entry.callback({result: 'Équipement'});
    }
    await tick();
    const stable = root.activeElement === input && !card.hidden;
    const count = backend().length;
    cond.callback({result: false});
    await tick();
    const hiddenAfter = card.hidden;
    card.editMode = true;
    await tick();
    const edit = card.hidden;
    card.remove();
    await tick();
    return {initial, stable, hiddenAfter, edit, count, detached: subscriptions.every(s => unsubscribed.includes(s)), visibility};
  });
  assert.deepEqual(result, {initial: true, stable: true, hiddenAfter: true, edit: false, count: 1,
    detached: true, visibility: [false, true, false, true]});
});
