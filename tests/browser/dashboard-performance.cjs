const assert = require('node:assert/strict');
const path = require('node:path');
const {test} = require('node:test');
const loadBundle = require('../helpers/load-bundle.cjs');
const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const fixture = source && require(path.resolve(source,'styles/test/browser.cjs')).fixture;

test('viewing cards loads one module, opening two editors fetches one shared editor', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  const requests = [];
  page.on('request',req => requests.push(new URL(req.url()).pathname));
  await loadBundle(page);
  assert.equal(await page.evaluate(() => !!customElements.get('signature-card-editor')),false);
  assert.equal(requests.filter(url => url.endsWith('.js')).length,1);
  assert.equal(await page.evaluate(async () => {
    const [a,b] = await Promise.all(['signature-room','signature-panel'].map(tag => customElements.get(tag).getConfigElement()));
    return a !== b && [a,b].every(el => el.localName === 'signature-card-editor' && typeof el.setConfig === 'function');
  }),true);
  assert.equal(requests.filter(url => url.endsWith('ha-signature-editor.js')).length,1);
});

test('native readings update when HA publishes formatters after its registry with the very same state object', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  await loadBundle(page);
  const values = await page.evaluate(async () => {
    const id = 'sensor.power';
    const states = {[id]:{entity_id:id,state:'12.347',attributes:{unit_of_measurement:'W'}}};
    const format = digits => () => [{type:'value',value:(12.347).toFixed(digits).replace('.',',')},{type:'literal',value:' '},{type:'unit',value:'W'}];
    let hass = {states,entities:{[id]:{display_precision:1}},language:'fr',connection:{},formatEntityStateToParts:format(1)};
    const examples = [
      ['square',{entity:id},'.number'],
      ['compact',{entity:id,compact_mode:'value'},'.reading'],
      ['panel',{entity:id},'.metric .number'],
      ['flow',{slots:{1:{primary:id}}},'.sf-value span'],
      ['activities',{items:[{entity:id,secondary:id}]},'.detail-label'],
    ];
    const cards = examples.map(([kind,config]) => {
      const el = document.createElement('signature-'+kind);
      el.setConfig({type:'custom:signature-'+kind,...config});document.body.append(el);return el;
    });
    async function read() {
      cards.forEach(el => {el.hass=hass;});
      await Promise.resolve();
      return cards.map((el,i) => el.shadowRoot.querySelector(examples[i][2]).textContent);
    }
    const before = await read();
    hass = {...hass,entities:{[id]:{display_precision:0}}};
    await read();
    hass = {...hass,formatEntityStateToParts:format(0)};
    const zero = await read();
    hass = {...hass,entities:{[id]:{display_precision:2}}};
    await read();
    hass = {...hass,formatEntityStateToParts:format(2)};
    return [before,zero,await read()];
  });
  assert.deepEqual(values,[['12,3','12,3','12,3','12,3','12,3 W'],['12','12','12','12','12 W'],['12,35','12,35','12,35','12,35','12,35 W']]);
});

test('state styles follow another entity locally and restore the base icon and color', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  await loadBundle(page);
  const result = await page.evaluate(async () => {
    const card = document.createElement('signature-compact');
    const config={type:'custom:signature-compact',entity:'sensor.test',icon:'mdi:alarm-off',icon_color:'#818181',
      state_styles:{entity:'binary_sensor.alarm',states:{on:{icon:'mdi:alarm',icon_color:'#ff0000'}}}};
    card.setConfig(config);document.body.append(card);
    let subscriptions=0;
    const connection={subscribeMessage(){subscriptions++;return Promise.resolve(()=>{});}};
    const values=[];
    for(const state of ['off','on','unavailable']) {
      card.hass={connection,states:{'sensor.test':{state:'10',attributes:{}},'binary_sensor.alarm':{state,attributes:{}}}};
      await Promise.resolve();
      const art=card.shadowRoot.querySelector('.icon');
      values.push([art.firstChild.icon,art.style.color]);
    }
    return {subscriptions,values};
  });
  assert.equal(result.subscriptions,0);
  assert.deepEqual(result.values,[['mdi:alarm-off','rgb(129, 129, 129)'],['mdi:alarm','rgb(255, 0, 0)'],['mdi:alarm-off','rgb(129, 129, 129)']]);
});

test('playing panels share a clock that stops offscreen or in a hidden tab and catches up on return', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  await loadBundle(page);
  await page.clock.install({time:new Date('2026-03-01T10:00:00Z')});
  await page.evaluate(() => {
    const originalSet=window.setInterval, originalClear=window.clearInterval;
    const intervals=window.intervals=new Set();
    window.setInterval=(cb,ms,...args) => {
      const id=originalSet(cb,ms,...args);if (ms===1000) intervals.add(id);return id;
    };
    window.clearInterval=id=>{intervals.delete(id);originalClear(id);};
    const entity='media_player.lounge';
    const hass={states:{[entity]:{entity_id:entity,state:'playing',attributes:{media_title:'Concert',media_duration:600,
      media_position:20,media_position_updated_at:new Date().toISOString()}}},connection:{},language:'fr'};
    const parent=window.panels=document.createElement('main');document.body.append(parent);
    for(let i=0;i<2;i++){
      const el=document.createElement('signature-panel');parent.append(el);
      el.setConfig({type:'custom:signature-panel',entity,media_progress:true,media_layout:'aligned'});el.hass=hass;
    }
  });
  const visibility = hidden => page.evaluate(hidden => new Promise(resolve => {
    const el=panels.firstChild.shadowRoot.querySelector('.progress');
    const observer=new IntersectionObserver(([entry])=>{
      if (entry.isIntersecting !== hidden) { observer.disconnect();resolve(); }
    });
    panels.style.display=hidden?'none':'';observer.observe(el);
  }),hidden);
  await visibility(false);
  assert.equal(await page.evaluate(()=>intervals.size),1);
  await visibility(true);
  assert.equal(await page.evaluate(()=>intervals.size),0);
  await page.clock.fastForward(12000);
  await visibility(false);
  assert.equal(await page.evaluate(()=>intervals.size),1);
  assert.match(await page.locator('.elapsed').first().textContent(),/0:3[2-4]/);
  await page.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));});
  assert.equal(await page.evaluate(()=>intervals.size),0);
  await page.clock.fastForward(10000);
  await page.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'));});
  assert.match(await page.locator('.elapsed').first().textContent(),/0:4[2-4]/);
  await page.evaluate(()=>panels.remove());
  assert.equal(await page.evaluate(()=>intervals.size),0);
});

test('Compact formats only visible native readings, including after state changes', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  await loadBundle(page);
  const result = await page.evaluate(async () => {
    const id = 'sensor.power';
    let calls = 0;
    const hass = {connection:{},language:'fr',formatEntityStateToParts(state) {
      calls++;
      return [{type:'value',value:state.state},{type:'literal',value:' '},{type:'unit',value:'W'}];
    }};
    const cards = [
      {show_state:false}, {compact_mode:'value',show_state:false}, {secondary:'Session'},
      {state:'Libre'}, {compact_mode:'value',state:'15 kW'}, {}, {compact_mode:'value'},
    ].map(config => {
      const el = document.createElement('signature-compact');
      el.setConfig({type:'custom:signature-compact',entity:id,...config});
      document.body.append(el);
      return el;
    });
    async function read(state) {
      calls = 0;
      const states = {[id]:{entity_id:id,state,attributes:{unit_of_measurement:'W'}}};
      cards.forEach(el => {el.hass={...hass,states};});
      await Promise.resolve();
      const readings = cards.map(({shadowRoot:root}) => {
        if (!root.querySelector('.value').hidden) return [root.querySelector('.reading').textContent,root.querySelector('.unit').textContent];
        return root.querySelector('.secondary:not([hidden])')?.textContent ?? '';
      });
      return {calls,readings};
    }
    return [await read('12'),await read('13')];
  });
  assert.deepEqual(result,['12','13'].map(value => ({
    calls:2,readings:['','','Session','Libre',['15','kW'],value+' W',[value,'W']],
  })));
});

test('shared artwork and emphasis follow templates and theme without losing detail actions', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  await page.route('https://images.test/**', route => route.fulfill({
    contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="2" height="2"/>',
  }));
  await loadBundle(page);
  const results = await page.evaluate(async () => {
    const id = 'sensor.test', other = 'sensor.other';
    const targets = [], callbacks = [];
    const connection = {subscribeMessage(cb) { callbacks.push(cb); return Promise.resolve(() => {}); }};
    document.addEventListener('hass-action', e => targets.push(e.detail.config.entity));
    const cards = ['compact','square','panel','room'].map(kind => {
      const el = document.createElement('signature-'+kind);
      el.setConfig({type:'custom:signature-'+kind,entity:id,secondary_bold:true,
        secondary:{entity:other,text:'{{ states(entity) }}'},
        illustration:{image:'https://images.test/day.svg',image_dark:'https://images.test/night.svg'}});
      document.body.append(el);
      return el;
    });
    const read = async (state,darkMode) => {
      const states = {[id]:{entity_id:id,state,attributes:{}},[other]:{entity_id:other,state:'1',attributes:{}}};
      for (const card of cards) card.hass = {connection,states,themes:{darkMode}};
      await new Promise(requestAnimationFrame);
    };
    const send = async result => {
      for (const cb of callbacks) cb({result});
      await new Promise(requestAnimationFrame);
    };
    const images = () => cards.map(c => c.shadowRoot.querySelector('img'));
    await read('1',false);
    const original = images();
    await send('**First** <i>label</i>');
    const buttons = cards.map(c => c.shadowRoot.querySelector('strong').closest('button'));
    for (const button of buttons) button.click();
    const safe = buttons.every(b => b.querySelector('strong').textContent === 'First'
      && !b.querySelector('i') && b.textContent === 'First <i>label</i>');
    await read('2',false);
    await send('Second');
    const stable = images().every((img,i) => img && img === original[i]);
    const plain = buttons.every(b => !b.querySelector('strong') && b.textContent === 'Second');
    await read('3',true);
    return {safe,stable,plain,targets,dark:images().every(img => img?.src === 'https://images.test/night.svg')};
  });
  assert.deepEqual(results,{safe:true,stable:true,plain:true,targets:Array(4).fill('sensor.other'),dark:true});
});

test('Compact updates its fill and percentage locally without taking over secondary actions', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  await loadBundle(page);
  const result = await page.evaluate(async () => {
    const id = 'sensor.used', total = 'sensor.capacity';
    const fill = {reference_entity:total,show_percentage:true,min_percentage:2,empty_color:'#999999'};
    const actions = [];
    let subscriptions = 0;
    const connection = {subscribeMessage() { subscriptions++; return Promise.resolve(() => {}); }};
    document.addEventListener('hass-action', e => actions.push(e.detail.config.entity));
    const cards = [{show_state:false},{compact_mode:'value'},{secondary:{entity:total,text:'Capacity'}}].map(config => {
      const el = document.createElement('signature-compact');
      el.setConfig({type:'custom:signature-compact',entity:id,color:'#227733',icon_color:'#227733',fill,...config});
      document.body.append(el);
      return el;
    });
    const make = (entity_id,state,unit='L') => ({entity_id,state,attributes:{unit_of_measurement:unit}});
    const source = make(id,'10');
    async function read(reference, current=source) {
      for (const card of cards) card.hass = {connection,language:'fr',states:{[id]:current,[total]:reference}};
      await new Promise(requestAnimationFrame);
      const root = cards[0].shadowRoot;
      const gauge = root.querySelector('.gauge');
      const labels = cards.map(c => c.shadowRoot.querySelector('.secondary:not([hidden])')?.textContent ?? '');
      return [gauge.hidden ? null : root.querySelector('ha-card').style.getPropertyValue('--fill'),
        root.querySelector('.icon').style.color,...labels];
    }
    const first = await read(make(total,'80'));
    cards[0].shadowRoot.querySelector('.main').click();
    cards[1].shadowRoot.querySelector('.value').click();
    cards[2].shadowRoot.querySelector('.secondary').click();
    const rows = [first,await read(make(total,'5')),await read(make(total,'505')),
      await read(make(total,'0')),await read(make(total,'80','m³')),
      await read(make(total,'80'),make(id,'0')),await read(make(total,'80'),make(id,'unavailable'))];
    return {subscriptions,actions,rows};
  });
  const active = 'rgb(34, 119, 51)', empty = 'rgb(153, 153, 153)';
  assert.deepEqual(result,{subscriptions:0,actions:['sensor.used','sensor.used','sensor.capacity'],rows:[
    ['12.5%',active,'12 %','12 %','Capacity'],['100%',active,'200 %','200 %','Capacity'],
    [10*100/505+'%',active,'','','Capacity'],[null,active,'','','Capacity'],[null,active,'','','Capacity'],
    ['0%',empty,'','','Capacity'],[null,empty,'','','Capacity'],
  ]});
});
