// Set SIGNATURE_BUBBLE_SOURCE to the checkout of zoic21/ha_bubble_module with
// its Playwright dependencies installed. BUBBLE_STYLE_BROWSER_PATH is optional.
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const esbuild = require('esbuild');
const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const fixture = source && require(path.resolve(source,'styles/test/browser.cjs')).fixture;
const renderReference = source && require(path.resolve(source,'styles/test/fixtures.cjs')).render;

test('room and panel preserve geometry, linked actions, filtered controls and media focus', {skip:!source}, async t => {
  const page = await fixture(t);
  await renderReference(page,{width:390,mode:'dark'});
  const dir = path.resolve(__dirname,'../../src');
  const bundle = esbuild.buildSync({stdin:{contents:"import * as tiles from './tiles.js'; window.testTiles = tiles;",resolveDir:dir},
    format:'iife',bundle:true,write:false});
  await page.addScriptTag({content:bundle.outputFiles[0].text});
  await page.route('https://tiles.example.invalid/image.svg',route => route.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"/>'}));
  const result = await page.evaluate(() => {
    const host = document.createElement('section');
    document.body.append(host);
    const root=host.attachShadow({mode:'open'}); host.style='width:390px;display:block';
    const events=[];
    host.addEventListener('hass-action',e=>events.push(e.detail.config));
    const states = {
      'sensor.room':{state:'21.3',attributes:{unit_of_measurement:'°C'}},
      'light.room':{state:'on',attributes:{}}, 'binary_sensor.door':{state:'off',attributes:{}},
      'media_player.room':{state:'playing',attributes:{media_title:'Concert',supported_features:5,media_position:35,media_duration:150,volume_level:.4}}
    };
    const hass={states,language:'fr',themes:{darkMode:true}};
    const height=()=>root.querySelector('ha-card').getBoundingClientRect().height;
    const c={name:'Room',temperature_entity:'sensor.room',sub_buttons:[
      {entity:'binary_sensor.door',visibility:[{condition:'state',state:'on'}]},
      {entity:'light.room',tap_action:{action:'toggle'}}]};
    testTiles.renderRoom(root,c,hass);
    const classic=height();
    root.querySelector('.sub').click();
    const pin=root.querySelector('.sub').dataset.pinIndex;
    testTiles.renderRoom(root,{...c,illustration:{image:'https://tiles.example.invalid/image.svg'}},hass);
    const illustrated=height();
    testTiles.renderRoom(root,{...c,room_control_columns:1,sub_buttons:[{entity:'light.room'},{entity:'light.room'}],illustration:'/local/room.png'},hass);
    const twoRows=height();
    testTiles.renderPanel(root,{entity:'sensor.room',information:[{entity:'sensor.room',tap_action:{action:'navigate',navigation_path:'#metric'}}]},hass);
    const classicPanel=height();
    root.querySelectorAll('.metric .value')[1].click();
    const media={entity:'media_player.room',media_layout:'aligned',media_progress:true};
    testTiles.renderPanel(root,media,hass);
    const mediaPanel=height(), volume=root.querySelector('input[type=range]');
    volume.focus(); testTiles.renderPanel(root,media,{...hass,states:{...states}});
    const focus=root.activeElement===volume;
    volume.value='42';volume.dispatchEvent(new Event('change'));
    const elapsed=root.querySelector('.elapsed').textContent;
    testTiles.renderPanel(root,{...media,media_progress:false},hass);
    const withoutProgress=height();
    testTiles.renderPanel(root,{name:'Mode',state:'Présence',illustration:{image:'https://tiles.example.invalid/image.svg'},
      sub_buttons:['Jour','Nuit','Absent'].map(name=>({name,type:'command'}))},hass);
    const commandPanel=height();
    const commandSizes=[...root.querySelectorAll('.command')].map(e=>e.getBoundingClientRect().width);
    const workshop={title:'Atelier',entity:'sensor.room'};
    const appearance=()=>({height:height(),classic:root.querySelector('ha-card').classList.contains('classic'),
      text:root.querySelector('ha-card').textContent});
    testTiles.renderPanel(root,{...workshop,variant:'heading'},hass);
    const formerVariant=appearance();
    testTiles.renderPanel(root,workshop,hass);
    const defaultVariant=appearance();
    const ref=document.querySelector('[data-id="room-no-controls"]').shadowRoot.querySelector('.bubble-container').getBoundingClientRect().height;
    testTiles.disposeTiles(root);
    return {classic,illustrated,twoRows,classicPanel,mediaPanel,withoutProgress,commandPanel,commandSizes,formerVariant,defaultVariant,events,focus,elapsed,pin,ref};
  });
  assert.equal(result.classic,156);
  assert.equal(result.classic,result.ref);
  assert.equal(result.illustrated,148);
  assert.equal(result.twoRows,196);
  assert.equal(result.classicPanel,118);
  assert.equal(result.mediaPanel,156);
  assert.equal(result.withoutProgress,132);
  assert.equal(result.commandPanel,118);
  assert.deepEqual(result.formerVariant,result.defaultVariant);
  assert.equal(result.formerVariant.classic,true);
  assert.match(result.formerVariant.text,/Atelier/);
  assert.ok(result.commandSizes.every(width=>width>=44 && Math.abs(width-result.commandSizes[0])<1));
  assert.equal(result.focus,true); assert.equal(result.elapsed,'0:35');
  assert.equal(result.pin,'2');
  assert.equal(result.events[0].tap_action.action,'toggle');
  assert.equal(result.events[1].tap_action.navigation_path,'#metric');
  assert.equal(result.events[2].tap_action.data.volume_level,.42);
});

test('Narrow panels align readings with missing labels and room columns align their controls', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  await page.addScriptTag({path:path.resolve(__dirname,'../../dist/ha-signature-cards.js')});
  const layout = await page.evaluate(async () => {
    await customElements.whenDefined('signature-panel');
    const card = document.createElement('signature-panel');
    card.style.width = '344px';
    const states = Object.fromEntries([['sensor.flow','6.7','L/min'],['sensor.use','11','L'],['sensor.cost','0.04','€']]
      .map(([entity_id,state,unit_of_measurement])=>[entity_id,{state,attributes:{unit_of_measurement}}]));
    card.hass = {connection:{},states,language:'fr'};
    document.body.append(card);
    card.setConfig({type:'custom:signature-panel',name:'Débit',entity:'sensor.flow',information:[
      {name:'Consommation',entity:'sensor.use'}, {name:'Coût',entity:'sensor.cost'}]});
    await Promise.resolve();
    const rect = element => element.getBoundingClientRect();
    const {shadowRoot:root} = card;
    const readings = [...root.querySelectorAll('.metric')].map(row => rect(row.querySelector('.number')).top);
    const label = root.querySelectorAll('.metric .label')[1];
    const clipped = [label,...root.querySelectorAll('.metric .number')].some(element => element.scrollWidth > element.clientWidth + 1);
    const room = document.createElement('signature-room');
    room.style.width = card.style.width;
    room.hass = card.hass;
    card.replaceWith(room);
    room.setConfig({type:'custom:signature-room',room_control_columns:3,sub_buttons:['Balcon','Étendage','Portillon','Avant','Arrière','Escalier']
      .map(name => ({name,icon:'mdi:lightbulb',show_name:true}))});
    await Promise.resolve();
    const controls = [...room.shadowRoot.querySelectorAll('.commands .sub .glyph')].map(glyph=>rect(glyph).left);
    return {readings,clipped,controls};
  });
  assert.equal(layout.readings.length,3);
  assert.ok(layout.readings.every(top=>Math.abs(top-layout.readings[0])<1));
  assert.equal(layout.clipped,false);
  assert.equal(layout.controls.length,6);
  assert.deepEqual(layout.controls.slice(0,3),layout.controls.slice(3));
});

test('Panel titles and subtitles keep readings and artwork separate', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  await page.addScriptTag({path:path.resolve(__dirname,'../../dist/ha-signature-cards.js')});
  await page.route('https://tiles.example.invalid/title.svg',route => route.fulfill({
    contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"/>',
  }));
  const result = await page.evaluate(async () => {
    const panel = document.createElement('signature-panel');
    const config = {type:'custom:signature-panel',title:'Chambre principale',entity:'sensor.temperature',
      illustration:{image:'https://tiles.example.invalid/title.svg'},information:[{entity:'sensor.humidity'}]};
    panel.hass = {connection:{},states:{
      'sensor.temperature':{state:'19.6',attributes:{unit_of_measurement:'°C'}},
      'sensor.humidity':{state:'62',attributes:{unit_of_measurement:'%'}},
    }};
    document.body.append(panel);
    async function measure(width, extra) {
      panel.style.width = width + 'px';
      panel.setConfig({...config,...extra});
      await Promise.resolve();
      const {shadowRoot:root} = panel;
      const title = root.querySelector('.name');
      const subtitle = root.querySelector('.subtitle');
      const style = getComputedStyle(title);
      const rect = title.getBoundingClientRect();
      return {
        size:parseFloat(style.fontSize),
        lines:Math.round(rect.height / parseFloat(style.lineHeight)),
        fits:rect.right <= root.querySelector('.art').getBoundingClientRect().left
          && rect.bottom <= root.querySelector('.metrics').getBoundingClientRect().top + 1,
        reading:getComputedStyle(root.querySelector('.number')).fontSize,
        artwork:root.querySelector('.art').getBoundingClientRect().width,
        subtitle:subtitle.hidden ? null : {
          text:subtitle.textContent,
          aligned:subtitle.getBoundingClientRect().left === rect.left,
          inline:subtitle.getBoundingClientRect().left >= rect.right && subtitle.getBoundingClientRect().top < rect.bottom,
          separator:getComputedStyle(subtitle,'::before').content.includes('·'),
          below:subtitle.getBoundingClientRect().top >= rect.bottom
            && subtitle.getBoundingClientRect().bottom <= root.querySelector('.metrics').getBoundingClientRect().top,
        },
      };
    }
    return {
      standard:await measure(304,{}),
      narrow:await measure(304,{title_size:'large'}),
      wide:await measure(512,{title_size:'large'}),
      wrapped:await measure(304,{title_size:'large',title:'Chambre principale avec un intitulé très long'}),
      withSubtitle:await measure(304,{subtitle:'Nettoyage en cours',sub_buttons:[{type:'command',name:'Pause'}]}),
      inlineSubtitle:await measure(512,{subtitle:'Nettoyage en cours',subtitle_position:'inline'}),
      narrowSubtitle:await measure(284,{subtitle:'Nettoyage en cours',subtitle_position:'inline'}),
      reset:await measure(304,{title_size:'standard'}),
    };
  });
  assert.ok(result.narrow.size >= 18 && result.narrow.size < result.wide.size);
  assert.equal(result.wide.size,24);
  assert.equal(result.wrapped.lines,2);
  assert.equal(result.standard.artwork,80);
  assert.equal(result.standard.subtitle,null);
  assert.deepEqual(result.withSubtitle.subtitle,{text:'Nettoyage en cours',aligned:true,inline:false,separator:false,below:true});
  assert.deepEqual(result.inlineSubtitle.subtitle,{text:'Nettoyage en cours',aligned:false,inline:true,separator:true,below:false});
  assert.deepEqual(result.narrowSubtitle.subtitle,result.withSubtitle.subtitle);
  assert.deepEqual(result.reset,result.standard);
  for (const key of ['narrow','wide','wrapped']) {
    assert.equal(result[key].fits,true,key);
    assert.equal(result[key].reading,result.standard.reading);
    assert.equal(result[key].artwork,result.standard.artwork);
  }
});

test('Room headers follow their container and keep their controls centered when resized', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  await page.route('https://rooms.example.invalid/**',route => route.fulfill({contentType:'text/html',body:'<!doctype html>'}));
  await page.goto('https://rooms.example.invalid/');
  await page.addScriptTag({path:path.resolve(__dirname,'../../dist/ha-signature-cards.js')});
  const result = await page.evaluate(async () => {
    // Home Assistant's ha-card animates all properties. A plain test element misses layout transitions.
    customElements.define('ha-card',class extends HTMLElement {
      constructor() {
        super();
        this.attachShadow({mode:'open'}).innerHTML = '<style>:host {transition:all .3s ease-out}</style><slot></slot>';
      }
    });
    // Reproduce ha-icon's inline SVG wrapper, including its baseline alignment.
    customElements.define('ha-icon',class extends HTMLElement {
      constructor() {
        super();
        this.attachShadow({mode:'open'}).innerHTML = `
          <style>
            span {
              display: var(--ha-icon-display, inline-flex);
              vertical-align: middle;
              width: var(--mdc-icon-size, 24px);
              height: var(--mdc-icon-size, 24px);
            }
            svg { display: block; width: 100%; height: 100%; }
          </style>
          <span><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg></span>
        `;
      }
    });
    const panel = document.createElement('signature-panel');
    const config = {type:'custom:signature-panel',variant:'room_header',title_size:'large',
      title:'Chambre principale',entity:'sensor.temp',illustration:{image:'/local/room.png'},
      information:[{entity:'sensor.humidity'}],sub_buttons:[
        {type:'badge',icon:'mdi:cog',tap_action:{action:'navigate',navigation_path:'#scenarios'}}]};
    panel.hass = {connection:{},states:{
      'sensor.temp':{state:'19.8',attributes:{unit_of_measurement:'°C'}},
      'sensor.humidity':{state:'62',attributes:{unit_of_measurement:'%'}},
    }};
    panel.setConfig(config);
    document.body.append(panel);
    await Promise.resolve();
    const root = panel.shadowRoot;
    const box = selector => root.querySelector(selector).getBoundingClientRect();
    function measure(width) {
      panel.style.width = width + 'px';
      const art = box('.art'), title = box('.name'), readings = box('.metrics'), badges = box('.badges');
      const icon = root.querySelector('.badges ha-icon').shadowRoot.querySelector('svg').getBoundingClientRect();
      return {inline:art.right <= title.left && title.right <= readings.left && readings.right <= badges.left,
        stacked:readings.top >= title.bottom && art.left >= title.right,
        iconOffset: [(icon.left + icon.right - badges.left - badges.right) / 2,
          (icon.top + icon.bottom - badges.top - badges.bottom) / 2],
        height:box('ha-card').height,overflow:root.querySelector('ha-card').scrollWidth > width};
    }
    // Sections can start with one column until its ResizeObserver reports the available width.
    const layout = [];
    for (const width of [390,599,600,1024,320]) {
      await new Promise(requestAnimationFrame);
      layout.push(measure(width));
    }
    const actions = [];
    panel.addEventListener('hass-action',event => actions.push(event.detail.config.tap_action));
    panel.style.width = '900px';
    root.querySelectorAll('.value')[1].click();
    root.querySelector('.badges button').click();
    panel.setConfig({...config,variant:'classic'});
    await Promise.resolve();
    const classic = measure(900);
    panel.setConfig({...config,title:'Piscine',name:'Eau',metric_icon:'mdi:thermometer-water',
      information:[{name:'Pression',state:'−0,16 bar',icon:'mdi:gauge'},
        {name:'Filtration',state:'12 h 35',icon:'mdi:timer-outline'}],
      sub_buttons:['mdi:test-tube','mdi:cog','mdi:robot-vacuum'].map(icon=>({type:'badge',icon}))});
    await Promise.resolve();
    const trio = [390,600,1032,390].map(width=>{
      const {height,overflow} = measure(width);
      const metrics = [...root.querySelectorAll('.metric')].map(el=>el.getBoundingClientRect());
      const gaps = metrics.slice(1).map((rect,i)=>rect.left-metrics[i].right);
      return {height,overflow,gaps,columnGap:getComputedStyle(root.querySelector('.metrics')).columnGap,clear:metrics[2].right <= box('.badges').left};
    });
    return {layout,actions,classic,trio};
  });
  assert.deepEqual(result.layout.map(size=>size.inline),[false,false,true,true,false]);
  assert.deepEqual(result.layout.map(size=>size.stacked),[true,true,false,false,true]);
  assert.ok(result.layout.every(size=>!size.overflow));
  assert.deepEqual(result.layout.map(size=>size.iconOffset),Array.from({length:5},()=>[0,0]));
  assert.deepEqual(result.layout.map(size=>size.height),[118,118,76,76,118]);
  assert.ok(result.classic.stacked);
  const [mobile,tablet,desktop,resized] = result.trio;
  assert.equal(mobile.columnGap,'6px');
  assert.deepEqual(resized,mobile);
  assert.ok(tablet.gaps.every(gap=>gap>=10));
  assert.ok(desktop.gaps.every(gap=>gap>=40));
  assert.ok([tablet,desktop].every(size=>size.height===76 && !size.overflow && size.clear));
  assert.deepEqual(result.actions,[{action:'more-info'},{action:'navigate',navigation_path:'#scenarios'}]);
});

test('Recorder-only panel sleeps in a closed popup or hidden tab and rolls over at midnight', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  const dir = path.resolve(__dirname,'../../src');
  const bundle = esbuild.buildSync({entryPoints:[path.join(dir,'index.js')],format:'iife',bundle:true,write:false});
  await page.clock.install({time:new Date('2026-03-01T23:59:30Z')});
  await page.addScriptTag({content:bundle.outputFiles[0].text});
  await page.evaluate(() => {
    window.queries = [];
    const panel = document.createElement('signature-panel');
    panel.setConfig({type:'custom:signature-panel', name:'Daily imports',
      information:[{statistics:{statistic_ids:['utility:import']}}]});
    panel.hass = {connection:{},states:{},themes:{},language:'en',config:{time_zone:'UTC'},
      callWS:async message => {
        window.queries.push(message);
        return {'utility:import':[{start:message.start_time,change:window.queries.length * 10}]};
      }};
    const popup = document.createElement('div');
    popup.hidden = true;
    popup.append(panel);
    document.body.append(popup);
  });
  const result = () => page.evaluate(() => ({
    starts:window.queries.map(q => q.start_time),
    value:document.querySelector('signature-panel')?.shadowRoot.querySelector('.metric .number').textContent
  }));
  await page.clock.runFor(250);
  assert.equal((await result()).starts.length,0);
  await page.evaluate(() => {document.querySelector('signature-panel').parentElement.hidden = false;});
  await page.waitForFunction(() => window.queries.length === 1);
  assert.equal((await result()).value,'10');
  await page.clock.runFor(30100);
  assert.deepEqual(await result(),{value:'20',starts:['2026-03-01T00:00:00.000Z','2026-03-02T00:00:00.000Z']});
  await page.evaluate(() => {
    Object.defineProperty(document,'hidden',{value:true,configurable:true});
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.clock.fastForward(120000);
  assert.equal((await result()).starts.length,2);
  await page.evaluate(() => {
    delete document.hidden;
    document.dispatchEvent(new Event('visibilitychange'));
  });
  assert.equal((await result()).value,'30');
  await page.evaluate(() => new Promise(resolve => {
    const panel = document.querySelector('signature-panel');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) return;
      observer.disconnect();
      resolve();
    });
    observer.observe(panel.shadowRoot.querySelector('ha-card'));
    panel.parentElement.hidden = true;
  }));
  await page.clock.fastForward(120000);
  assert.equal((await result()).starts.length,3);
  await page.evaluate(() => { document.querySelector('signature-panel').parentElement.hidden = false; });
  await page.waitForFunction(() => window.queries.length === 4);
  assert.equal((await result()).value,'40');
  await page.evaluate(() => document.querySelector('signature-panel').remove());
  await page.clock.fastForward(120000);
  assert.equal((await result()).starts.length,4);
});

test('panel statistics omit the minus sign when a value rounds to zero', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  const entry = path.resolve(__dirname,'../../src/index.js');
  const bundle = esbuild.buildSync({entryPoints:[entry],format:'iife',bundle:true,write:false});
  await page.addScriptTag({content:bundle.outputFiles[0].text});
  await page.evaluate(() => {
    const statistic = (id, unit, negate = false) => ({statistic_ids:[id], unit, negate});
    const changes = {'sensor.import':13.2, 'sensor.export':0, 'sensor.balance':-0.05, 'sensor.credit':0.049};
    const panel = document.createElement('signature-panel');
    panel.setConfig({type:'custom:signature-panel', information:[{
      statistics:statistic('sensor.import','kWh'),
      secondary_statistics:statistic('sensor.export','kWh',true),
    },{
      statistics:statistic('sensor.balance','€'),
      secondary_statistics:statistic('sensor.credit','€',true),
    }]});
    panel.hass = {connection:{},states:{},entities:Object.fromEntries(Object.keys(changes).map(id => [id,{display_precision:1}])),themes:{},language:'fr',config:{time_zone:'UTC'},
      callWS:async message => Object.fromEntries(message.statistic_ids.map(id =>
        [id,[{start:message.start_time,change:changes[id]}]]))};
    document.body.append(panel);
  });
  await page.getByText('13,2',{exact:true}).waitFor();
  assert.deepEqual(await page.locator('signature-panel .metric .number').allTextContents(),['13,2','-0,1']);
  assert.deepEqual(await page.locator('signature-panel .metric .detail').allTextContents(),['0,0 kWh','0,0 €']);
});
