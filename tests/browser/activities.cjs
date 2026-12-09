// Browser fixture from the Signature Bubble modules repository (with npm ci).
// Set SIGNATURE_BUBBLE_SOURCE and optionally BUBBLE_STYLE_BROWSER_PATH.
const assert = require('node:assert/strict');
const path = require('node:path');
const { before, after, test } = require('node:test');

const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const useWebKit = source && process.env.SIGNATURE_TEST_BROWSER === 'webkit';
const fixture = source && (useWebKit ? webkitFixture : require(path.resolve(source, 'styles/test/browser.cjs')).fixture);
const bundle = process.env.SIGNATURE_TEST_BUNDLE || path.resolve(__dirname, '../../dist/ha-signature-cards.js');
const skip = source ? false : 'Set SIGNATURE_BUBBLE_SOURCE to the Bubble modules checkout.';

let webkitBrowser;
if (useWebKit) {
  const {webkit} = require(require.resolve('playwright', {paths: [source]}));
  before(async () => { webkitBrowser = await webkit.launch(); });
  after(async () => { await webkitBrowser?.close(); });
}

async function webkitFixture(t, {prepare, ...options}) {
  const page = await webkitBrowser.newPage(options);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, [], 'Unhandled browser errors in ' + t.name);
  });
  return page;
}

async function setup(t, width = 1024, touch = false) {
  const page = await fixture(t, {
    prepare: null, viewport: {width, height: 720}, hasTouch: touch, reducedMotion: 'reduce'
  });
  await page.setContent('<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:0}</style><main><signature-activities></signature-activities></main>');
  await page.addScriptTag({path: bundle, type: 'module'});
  await page.evaluate(async () => {
    await customElements.whenDefined('signature-activities');
    const card = document.querySelector('signature-activities');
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
    await configure({type:'custom:signature-activities', items: [{entity: tv}, {entity: player}, {entity: amp}]});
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
      const main = first.querySelector('.main'), command = first.querySelector('.command');
      const range = document.createRange();
      const textWidth = Math.max(...[...main.querySelectorAll('.name, .detail')].map(label => {
        range.selectNodeContents(label);
        return range.getBoundingClientRect().width;
      }));
      const tileStyle = getComputedStyle(first);
      const tileSpacing = ['borderLeftWidth', 'borderRightWidth', 'paddingLeft', 'paddingRight', 'columnGap']
        .reduce((sum, property) => sum + parseFloat(tileStyle[property]), 0);
      const contentWidth = textWidth + main.querySelector('.art').getBoundingClientRect().width
        + parseFloat(getComputedStyle(main).columnGap) + command.getBoundingClientRect().width + tileSpacing;
      return {
        height: root.querySelector('.carousel').offsetHeight,
        railHeight: rail.clientHeight, railContentHeight: rail.scrollHeight,
        contentOverflow: [...rail.children].some(el => el.scrollWidth > el.clientWidth),
        documentWidth: document.documentElement.scrollWidth,
        buttonHeight: command.offsetHeight,
        firstWidth: first.getBoundingClientRect().width, contentWidth
      };
    });
    assert.equal(metrics.height, 52);
    assert.equal(metrics.railHeight, metrics.railContentHeight);
    assert.equal(metrics.contentOverflow, false);
    assert.equal(metrics.documentWidth, width);
    assert.equal(metrics.buttonHeight, 44);
    assert.ok(Math.abs(metrics.firstWidth - metrics.contentWidth) < 2, JSON.stringify(metrics));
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
    await configure({type:'custom:signature-activities',items:items.slice(0,1)});
    const single = widths()[0];
    await configure({type:'custom:signature-activities',items});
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

test('Clicking the activity rail clears its keyboard outline and Tab shows focus again', {skip}, async t => {
  const page = await setup(t);
  const rail = page.locator('.rail');
  const main = page.locator('.activity .main').first();
  await page.evaluate(() => window.activityFixture.card.style.setProperty('--primary-text-color','#222'));
  const outline = locator => locator.evaluate(el => getComputedStyle(el).outlineStyle);
  await page.keyboard.press('Tab');
  assert.equal(await outline(rail),'solid');
  await rail.click({position:{x:1,y:26}});
  assert.equal(await outline(rail),'none');
  await page.keyboard.press('Tab');
  assert.equal(await outline(main),'solid');
});

test('Only the hovered activity is shaded, with its normal rounded surface', {skip}, async t => {
  const page = await setup(t);
  await page.evaluate(() => {
    window.activityFixture.card.style.cssText =
      '--primary-text-color:#222;--signature-card-border-radius:24px;--signature-card-hover-opacity:.15';
  });
  const tiles = page.locator('.activity');
  const surface = tile => tile.evaluate(el => {
    const style = getComputedStyle(el);
    return {image:style.backgroundImage, radius:style.borderRadius, width:el.offsetWidth};
  });
  const first = tiles.nth(0), second = tiles.nth(1);
  const initial = await surface(first);
  const other = await surface(second);
  assert.equal(initial.image,'none');
  await first.locator('.main').hover();
  assert.deepEqual(await surface(second),other);
  const hovered = await surface(first);
  assert.match(hovered.image,/^linear-gradient\(/);
  assert.equal(hovered.radius,initial.radius);
  assert.equal(hovered.width,initial.width);
  await page.mouse.move(900,100);
  assert.deepEqual(await surface(first),initial);
});

test('Activities keep their text and compact widths when album artwork loads', {skip}, async t => {
  const page = await setup(t);
  const atlas = 'https://artwork.test/atlas.svg', album = 'https://artwork.test/album.svg';
  for (const [url, width, height] of [[atlas, 800, 1200], [album, 1600, 1600]]) {
    await page.route(url, route => route.fulfill({
      contentType: 'image/svg+xml',
      body: `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="navy"/></svg>`
    }));
  }
  await page.evaluate(async atlas => {
    const {configure, update, player} = window.activityFixture;
    const printer = 'sensor.h2s_status', progress = 'sensor.h2s_progress', end = 'sensor.h2s_end';
    const illustration = {image: atlas, columns: 4, rows: 6};
    await update(printer, {state: 'running', attributes: {}});
    await update(progress, {state: '8', attributes: {unit_of_measurement: '%'}});
    await update(end, {state: '2026-12-05T21:40:00', attributes: {}});
    await update(player, {attributes: {media_title: 'So Easy (To Fall In Love)', media_position: 85}});
    await configure({type:'custom:signature-activities', items: [
      {entity: printer, name: 'H2S', illustration, secondary: '8 % · Fin 21:40'},
      {entity: player, name: 'HomePod Salon', illustration: {...illustration, index: 3, media_artwork: true}, control: 'play_pause'},
    ]});
  }, atlas);
  const read = () => page.locator('.rail').evaluate(async rail => {
    const tiles = [...rail.children];
    const images = tiles.map(tile => tile.querySelector('img'));
    await Promise.all(images.map(image => image.decode()));
    await window.activityFixture.tick();
    return {
      images: images.map(image => image.naturalWidth),
      widths: tiles.map(tile => tile.getBoundingClientRect().width),
      clipping: tiles.map(tile => {
        const detail = tile.querySelector('.detail');
        return detail.scrollWidth - detail.clientWidth;
      }),
      railWidth: rail.clientWidth, scrollWidth: rail.scrollWidth,
    };
  });
  const before = await read();
  await page.evaluate(url => {
    const {update, player} = window.activityFixture;
    return update(player, {attributes: {entity_picture: url}});
  }, album);
  const after = await read();
  assert.deepEqual(before.images, [800, 800]);
  assert.deepEqual(after.images, [800, 1600]);
  assert.deepEqual(after.widths, before.widths);
  assert.deepEqual(after.clipping, [0, 0]);
  assert.equal(after.scrollWidth, after.railWidth);
  assert.ok(after.railWidth - after.widths[0] - after.widths[1] > 300);
  const spacing = await page.locator('.activity.media').evaluate(tile => {
    const artwork = tile.querySelector('img');
    const command = tile.querySelector('.command');
    const tileBox = tile.getBoundingClientRect();
    const imageBox = artwork.getBoundingClientRect(), commandBox = command.getBoundingClientRect();
    const fillInset = parseFloat(getComputedStyle(command,'::before').insetInlineEnd);
    return {image:imageBox.width, command:commandBox.width, radius:getComputedStyle(artwork.parentElement).borderRadius,
      artworkGutter:imageBox.left - tileBox.left, commandGutter:tileBox.right - commandBox.right + fillInset};
  });
  assert.equal(spacing.image,34);
  assert.equal(spacing.command,44);
  assert.equal(spacing.radius,'8px');
  assert.ok(spacing.artworkGutter >= 8);
  assert.equal(spacing.artworkGutter,spacing.commandGutter);
  assert.deepEqual(await page.locator('.detail').allTextContents(), ['8 % · Fin 21:40', 'So Easy (To Fall In Love) · 1:25']);
  assert.equal(await page.locator('.step:visible').count(), 0);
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

test('Playback ticks preserve the activity width and the position of the next tile', {skip}, async t => {
  const page = await setup(t,402,true);
  await page.clock.install({time:new Date('2026-12-05T20:00:00Z')});
  await page.evaluate(async () => {
    const {configure,player,tv} = window.activityFixture;
    await configure({type:'custom:signature-activities',items:[{entity:player},{entity:tv}]});
  });
  const read = () => page.evaluate(() => {
    const [tile,next] = window.activityFixture.root.querySelectorAll('.activity');
    return {width:tile.getBoundingClientRect().width,next:next.getBoundingClientRect().left,
      label:tile.querySelector('.detail').textContent};
  });
  const title = 'Une chanson dans le salon';
  for (const [position,duration,start,end] of [[58,270,'0:58','1:01'],[598,720,'9:58','10:01'],[3598,null,'59:58','1:00:01']]) {
    await page.evaluate(async ({title,position,duration}) => {
      const {player,update} = window.activityFixture;
      await update(player,{state:'paused'});
      await update(player,{state:'playing',attributes:{media_title:title,media_position:position,media_duration:duration,
        media_position_updated_at:new Date().toISOString()}});
    },{title,position,duration});
    const before = await read();
    await page.clock.runFor(3000);
    const after = await read();
    assert.equal(before.label,`${title} · ${start}`);
    assert.deepEqual(after,{...before,label:`${title} · ${end}`});
  }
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
    await configure({type:'custom:signature-activities', hide_empty: true, items});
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

test('one backend condition serves Activities, Compact and Header until the last removal', {skip}, async t => {
  const page = await setup(t);
  const result = await page.evaluate(async () => {
    const {card,player,configure,subscriptions,unsubscribed,tick} = window.activityFixture;
    const item = {entity:player,visibility:[{condition:'time',after:'08:00:00'}]};
    await configure({type:'custom:signature-activities',items:[item]});
    const siblings = ['signature-compact','signature-header'].map(tag => {
      const sibling = document.createElement(tag);
      sibling.setConfig({type:'custom:' + tag,sub_buttons:[item]});
      sibling.hass = card.hass;
      document.querySelector('main').append(sibling);
      return sibling;
    });
    await tick();
    const conditions = subscriptions.filter(entry => entry.message.type === 'subscribe_condition');
    conditions[0].callback({result:true});
    await tick();
    const visible = !!card.shadowRoot.querySelector('.rail .main');
    card.remove();
    siblings[0].remove();
    await tick();
    const closedEarly = unsubscribed.includes(conditions[0]);
    siblings[1].remove();
    await tick();
    return {subscriptions:conditions.length,visible,closedEarly,closed:unsubscribed.includes(conditions[0])};
  });
  assert.deepEqual(result,{subscriptions:1,visible:true,closedEarly:false,closed:true});
});
