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
    const card = window.card = document.createElement('signature-card');
    const config = window.config = {layout:'header', name:'Maison', pin:{code:'0012'}, reactions:{rules:[{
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
    const cards = ['header','navigation'].map(layout => {
      const c = document.createElement('signature-card');
      c.setConfig({layout, name:'Maison',alert_manager:false,[layout==='header'?'sub_buttons':'items']:[row]});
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

test('the public editor round-trips all families and both presets with PIN and reaction options intact', {skip:!source}, async t => {
  const page = await signaturePage(t);
  const observed = await page.evaluate(async () => {
    customElements.define('ha-form',class extends HTMLElement {});
    const editor = customElements.get('signature-card').getConfigElement();
    const pin = {code_hash:'a'.repeat(64),scope:'sub_buttons',sub_buttons:[1]};
    const reactions={enabled:false,rules:[{trigger:'idle',seconds:120,action:{action:'navigate',navigation_path:'/lovelace/home'}}]};
    editor.hass={language:'fr',user:{id:'qa'},states:{'light.test':{attributes:{}},'sensor.test':{attributes:{}},'calendar.test':{attributes:{}}},connection:{}};
    const seed={layout:'compact',entity:'sensor.test',name:'Initial',pin,reactions,advanced_example:99};
    editor.setConfig(seed);document.body.append(editor);
    const changes=[];
    editor.addEventListener('config-changed',event => changes.push(event.detail.config));
    const forms = () => [...editor.shadowRoot.querySelectorAll('ha-form')];
    const select=(key,value) => {
      const form=forms().find(f=>f.schema.some(field=>field.name===key));
      if(!form)throw Error('Missing editor selector '+key);
      form.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{...form.data,[key]:value}},bubbles:true,composed:true}));
    };
    for(const family of ['activities','structure','weather','flow','tiles']){
      select('family',family);
      if(family==='structure')select('layout','navigation');
      if(family==='weather')select('layout','wind_rose');
      if(family==='flow')select('layout','energy_balance');
    }
    for(const layout of ['square','room','panel','compact'])select('layout',layout);
    select('preset','hue');select('preset','irrigation');select('preset','default');
    for(const option of ['pin','reactions']){
      const group=editor.shadowRoot.querySelector('details[data-key="'+option+'"]');
      group.open=true;group.dispatchEvent(new Event('toggle'));
      if(!group.querySelector('signature-'+option+'-editor'))throw Error('Missing '+option);
    }
    return {layouts:[...new Set(changes.map(c=>c.layout))],presets:[...new Set(changes.map(c=>c.preset).filter(Boolean))],
      retained:changes.every(c=>c.pin===pin && c.reactions===reactions && c.advanced_example===99)};
  });
  assert.equal(observed.layouts.length,11);
  assert.deepEqual(observed.presets,['hue','irrigation']);
  assert.equal(observed.retained,true);
});

test('native form edits survive when Home Assistant changes its data before sending the event', {skip:!source}, async t => {
  const page = await signaturePage(t);
  const observed = await page.evaluate(() => {
    customElements.define('ha-form', class extends HTMLElement {});
    const editor = document.createElement('signature-card-editor');
    editor.hass = {language:'fr',user:{id:'qa'},connection:{},states:{}};
    const original = {layout:'header',name:'Initial',reactions:{enabled:false,rules:[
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
