// Exercise the complete Lovelace custom element. The reference fixture supplies Chromium.
const assert = require('node:assert/strict');
const path = require('node:path');
const {test} = require('node:test');
const {build} = require('esbuild');
const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const fixture = source && require(path.resolve(source, 'styles/test/browser.cjs')).fixture;

async function signaturePage(t) {
  const page = await fixture(t, {prepare:null, viewport:{width:420,height:720}});
  await page.route('http://signature.test/**', route => route.fulfill({contentType:'text/html', body:'<main></main>'}));
  await page.goto('http://signature.test/lovelace/home');
  const compiled = await build({entryPoints:[path.resolve(__dirname,'../../src/index.js')],bundle:true,format:'iife',write:false});
  await page.addScriptTag({content:compiled.outputFiles[0].text});
  page.setDefaultTimeout(5000);
  return page;
}

test('a PIN-gated reaction runs once and never replays after cancellation, permission, route, or connection changes', {skip:!source}, async t => {
  const page = await signaturePage(t);
  await page.evaluate(() => {
    window.calls = [];
    const snapshots = window.snapshots = [];
    function connection() {
      const conn = new EventTarget();
      conn.connected = true;
      conn.subscribeMessage = async (handler, msg) => {
        const entry = {conn, msg, handler, open:true};
        snapshots.push(entry);
        return () => { entry.open = false; };
      };
      return conn;
    }
    const original = window.original = connection();
    const card = window.card = document.createElement('signature-header');
    const config = window.config = {type:'custom:signature-header', name:'Maison', pin:{code:'0012'}, reactions:{rules:[{
      trigger:'template', template:"{{ is_state('binary_sensor.gate','on') }}",
      action:{action:'navigate',navigation_path:'#camera'}, return_on_false:true
    }]}};
    card.setConfig(config);
    card.hass = {connection:original,user:{id:'tablet',is_admin:true},states:{},language:'fr'};
    document.body.append(card);
    document.addEventListener('hass-action', event => {
      const action = event.detail.config.tap_action;
      calls.push(action.navigation_path);
      history.replaceState(null,'',action.navigation_path);
      window.dispatchEvent(new Event('location-changed'));
    });
    window.result = result => snapshots.filter(e => e.open && e.msg.type === 'render_template').forEach(e => e.handler({result}));
    window.newConnection = () => { card.hass = {...card.hass,connection:connection()}; };
  });
  const modal = page.getByRole('dialog',{name:'Code requis'});
  const calls = () => page.evaluate(() => window.calls);
  const trigger = value => page.evaluate(v => window.result(v), value);
  const enter = async () => { await page.keyboard.type('0012'); await page.keyboard.press('Enter'); };
  await trigger(false); await trigger(true);
  await modal.waitFor(); await page.keyboard.press('Escape');
  await modal.waitFor({state:'detached'});
  assert.deepEqual(await calls(),[]);
  await trigger(false); await trigger(true);
  await modal.waitFor(); await enter(); await modal.waitFor({state:'detached'});
  assert.deepEqual(await calls(),['#camera']);
  await trigger(false); await modal.waitFor(); await enter(); await modal.waitFor({state:'detached'});
  assert.deepEqual(await calls(),['#camera','/lovelace/home']);

  // A rule that ceased to apply while the keypad was open no longer authorizes its action.
  await trigger(true); await modal.waitFor(); await trigger(false); await enter();
  assert.deepEqual(await calls(),['#camera','/lovelace/home']);
  await page.keyboard.press('Escape'); await modal.waitFor({state:'detached'});

  // A fresh activation can replace a pending prompt for an invalidated invocation.
  await trigger(true); await modal.waitFor(); await trigger(false); await trigger(true);
  await enter(); await modal.waitFor({state:'detached'}); await trigger(false); await modal.waitFor();
  await page.evaluate(() => history.replaceState(null,'','/lovelace/other'));
  await enter(); assert.deepEqual(await calls(),['#camera','/lovelace/home','#camera']);
  await page.keyboard.press('Escape'); await modal.waitFor({state:'detached'});

  // The pending return must also expire on a lost connection, even if HA reconnects on the same object.
  await trigger(true); await modal.waitFor(); await enter(); await trigger(false); await modal.waitFor();
  await page.evaluate(() => {
    original.connected = false; original.dispatchEvent(new Event('disconnected'));
    original.connected = true; original.dispatchEvent(new Event('ready'));
  });
  await enter(); assert.equal((await calls()).length,4); await page.keyboard.press('Escape');
  await trigger(false);

  await trigger(true); await modal.waitFor();
  await page.evaluate(() => {card.editMode=true;}); await enter();
  assert.equal((await calls()).length,4); await page.keyboard.press('Escape');
  await page.evaluate(() => {card.editMode=false;}); await trigger(false); await trigger(true); await modal.waitFor();
  await page.evaluate(() => {card.hass={...card.hass,user:{id:'other',is_admin:false}};});
  await modal.waitFor({state:'detached'}); assert.equal((await calls()).length,4);

  await trigger(false); await trigger(true); await modal.waitFor();
  await page.evaluate(() => window.newConnection()); await modal.waitFor({state:'detached'});
  assert.equal((await calls()).length,4);
  assert.equal(await page.evaluate(() => snapshots.filter(e=>e.open && e.conn===original).length),0);
  await trigger(false); await trigger(true); await modal.waitFor();
  await page.evaluate(() => card.remove()); await modal.waitFor({state:'detached'});
  assert.equal((await calls()).length,4);
});

test('header and navigation watch independent child badge policies when the parent disables alerts', {skip:!source}, async t => {
  const page = await signaturePage(t);
  const badges = await page.evaluate(async () => {
    const home = 'sensor.living_room';
    const base = {states:{[home]:{entity_id:home,state:'20',attributes:{}}},user:{id:'qa'},connection:{},language:'fr'};
    const row = {entity:home,alert_manager:true};
    const cards = ['header','navigation'].map(kind => {
      const c = document.createElement('signature-' + kind);
      c.setConfig({type:'custom:' + c.localName, name:'Maison',alert_manager:false,[kind==='header'?'sub_buttons':'items']:[row]});
      c.hass=base;document.body.append(c);return c;
    });
    const check = () => cards.map(c=>c.shadowRoot.querySelectorAll('.signature-alert-badge').length);
    await Promise.resolve();
    const before = check();
    const alert = {state:'1',attributes:{alerts:[{id:'rule:temperature', entity_id:home}]}};
    for (const c of cards) c.hass = {...base,states:{...base.states,'sensor.alert_manager_main_active':alert}};
    await Promise.resolve();
    const active = check();
    for (const c of cards) c.hass = base;
    await Promise.resolve();
    return {before,active,resolved:check()};
  });
  assert.deepEqual(badges,{before:[0,0],active:[1,1],resolved:[0,0]});
});

test('the card picker opens and saves the dedicated editors', {skip:!source}, async t => {
  const page = await signaturePage(t);
  const observed = await page.evaluate(async () => {
    customElements.define('ha-form',class extends HTMLElement {});
    document.documentElement.lang = 'fr';
    const pin = {code_hash:'a'.repeat(64),scope:'sub_buttons',sub_buttons:[1]};
    const reactions={enabled:false,rules:[{trigger:'idle',seconds:120,action:{action:'navigate',navigation_path:'/lovelace/home'}}]};
    const hass={language:'fr',user:{id:'qa'},states:{},connection:{},callWS:async () => ({})};
    const cards = [];
    for (const entry of window.customCards) {
      const Constructor = customElements.get(entry.type);
      const initial = {type:'custom:' + entry.type, ...Constructor.getStubConfig(hass),
        name:'Initial',pin,reactions,advanced_example:99};
      const card = document.createElement(entry.type);
      card.preview = true;
      card.hass = hass;
      card.setConfig(initial);
      document.body.append(card);
      await Promise.resolve();
      const rendered = card.shadowRoot.children.length > 0;
      card.remove();
      const editor = Constructor.getConfigElement();
      editor.hass = hass;
      editor.setConfig(initial);
      document.body.append(editor);
      let config;
      editor.addEventListener('config-changed',event => { config = event.detail.config; });
      const root = editor.shadowRoot;
      const contentEditor = root.querySelector('.content-tabs') != null;
      const openPage = key => root.querySelector('[data-focus="'+key+'"]').click();
      if (contentEditor) openPage('appearance');
      const forms = [...editor.shadowRoot.querySelectorAll('ha-form')];
      const fields = forms.flatMap(form => form.schema.map(field => field.name));
      const form = forms.find(form => !form.closest('section') && form.schema.some(field => field.name === 'name'));
      form.dispatchEvent(new CustomEvent('value-changed',
        {detail:{value:{...form.data,name:'Renamed'}},bubbles:true,composed:true}));
      if (contentEditor) {
        openPage('content');
        if (entry.type === 'signature-thermostat') {
          openPage('mode_badge');
          for (const f of root.querySelectorAll('ha-form')) fields.push(...f.schema.map(field=>field.name));
          root.querySelector('.content-back').click();
        }
      }
      for (const option of ['pin','reactions']) {
        if (contentEditor) openPage(option);
        else {
          const group=root.querySelector('details[data-key="'+option+'"]');
          group.open=true;group.dispatchEvent(new Event('toggle'));
        }
        if(!root.querySelector('signature-'+option+'-editor'))throw Error('Missing '+option);
        if (contentEditor) root.querySelector('.content-back').click();
      }
      cards.push({
        type:entry.type, name:entry.name, rendered, fields,
        retained:config?.type === initial.type && config.name === 'Renamed' && config.pin === pin
          && config.reactions === reactions && config.advanced_example === 99,
      });
      editor.remove();
    }
    return {cards, legacy:!!customElements.get('signature-card')};
  });
  assert.equal(observed.legacy,false);
  assert.deepEqual(observed.cards.map(card=>card.type),[
    'compact','thermostat','cover','gauge','details','humidifier','square','room','panel','activities','header','navigation','weather','wind-rose','flow',
    'hue',
  ].map(kind=>'signature-'+kind));
  for (const card of observed.cards) {
    assert.ok(card.rendered && card.retained, card.type);
    assert.ok(!card.fields.some(field=>['family','layout','preset'].includes(field)), card.type);
  }
  const lookup = kind => observed.cards.find(card=>card.type==='signature-'+kind);
  assert.ok(lookup('hue').fields.includes('mode'));
  assert.ok(lookup('thermostat').fields.includes('automation_entity'));
  assert.ok(lookup('cover').fields.includes('automation_entity'));
  assert.ok(lookup('cover').fields.includes('subtitle'));
  assert.ok(lookup('humidifier').fields.includes('light_entity'));
  assert.ok(!lookup('thermostat').fields.includes('group_name'));
  assert.ok(!lookup('activities').fields.includes('presentation'));
});

test('native form edits survive when Home Assistant changes its data before sending the event', {skip:!source}, async t => {
  const page = await signaturePage(t);
  const observed = await page.evaluate(() => {
    customElements.define('ha-form', class extends HTMLElement {});
    const editor = document.createElement('signature-card-editor');
    editor.hass = {language:'fr',user:{id:'qa'},connection:{},states:{}};
    const original = {type:'custom:signature-header',name:'Initial',reactions:{enabled:false,rules:[
      {trigger:'idle',seconds:120,action:{action:'navigate',navigation_path:'/lovelace/old'}}
    ]}};
    editor.setConfig(original);
    document.body.append(editor);
    let saved = original;
    editor.addEventListener('config-changed', event => { saved = event.detail.config; });
    const nativeEdit = (form, apply) => {
      apply(form.data);
      form.dispatchEvent(new CustomEvent('value-changed', {detail:{value:form.data},bubbles:true,composed:true}));
    };
    const open = key => {
      const row = editor.shadowRoot.querySelector('details[data-key="'+key+'"]');
      row.open = true; row.dispatchEvent(new Event('toggle'));
      return row.querySelector('signature-'+key+'-editor').shadowRoot;
    };
    const pin = open('pin');
    nativeEdit(pin.querySelector('ha-form'), data => {data.enabled = true;});
    const reactions = open('reactions');
    nativeEdit(reactions.querySelector('ha-form'), data => {data.enabled = true;});
    nativeEdit(reactions.querySelector('details ha-form'), data => {data.action.navigation_path = '/lovelace/new';});
    return {
      pin: saved.pin?.enabled,
      visible: !pin.querySelector('input').closest('div').hidden,
      reactions: saved.reactions.enabled,
      path: saved.reactions.rules[0].action.navigation_path,
      originalPath: original.reactions.rules[0].action.navigation_path,
    };
  });
  assert.deepEqual(observed, {pin:true,visible:true,reactions:true,path:'/lovelace/new',originalPath:'/lovelace/old'});
});
