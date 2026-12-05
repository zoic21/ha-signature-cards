// Set SIGNATURE_BUBBLE_SOURCE to a checkout of ha_bubble_module after npm ci.
// BUBBLE_STYLE_BROWSER_PATH can select a local Playwright-compatible Chromium.
const assert = require('node:assert/strict');
const path = require('node:path');
const { test } = require('node:test');
const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const fixture = source && require(path.resolve(source, 'styles/test/browser.cjs')).fixture;
const render = source && require(path.resolve(source, 'styles/test/fixtures.cjs')).render;
const moduleCode = source && require(path.resolve(source, 'shared/test/module.cjs')).loadModule;
const bundle = process.env.SIGNATURE_TEST_BUNDLE || path.resolve(__dirname, '../../dist/ha-signature-cards.js');
const skip = source ? false : 'Set SIGNATURE_BUBBLE_SOURCE to a Bubble modules checkout.';

test('Flow pauses outside the viewport or in a hidden tab and resumes with the latest readings', {skip}, async t => {
  const page = await fixture(t, {prepare:null, viewport:{width:800,height:600}, reducedMotion:'no-preference'});
  await page.addScriptTag({path:bundle,type:'module'});
  await page.evaluate(() => {
    const card = document.createElement('signature-card');
    card.style.cssText = 'display:block;width:500px;margin-top:1000px';
    card.setConfig({layout:'flow', slots:{2:{name:'Grid',primary:'sensor.grid'}}});
    const reading = state => ({language:'en',states:{'sensor.grid':{state,attributes:{unit_of_measurement:'W'}}}});
    card.hass = reading('500');
    document.body.append(card);
    window.flowTest = {
      card, reading, arrows:() => card.shadowRoot.getAnimations().filter(a => a.effect.target.matches('.sf-flow')),
      hidden(value) {
        Object.defineProperty(document,'hidden',{configurable:true,value});
        document.dispatchEvent(new Event('visibilitychange'));
      }
    };
  });
  const waitForState = state => page.waitForFunction(state => {
    const arrows = flowTest.arrows();
    return arrows.length > 0 && arrows.every(a => a.playState === state);
  }, state);
  await page.waitForFunction(() => flowTest.card.shadowRoot.querySelector('.sf-edge[data-direction="1"]'));
  assert.equal(await page.evaluate(() => flowTest.arrows().length), 0);
  await page.evaluate(() => flowTest.card.scrollIntoView());
  await waitForState('running');
  await page.evaluate(() => {flowTest.first = flowTest.arrows()[0]; window.scrollTo(0,0);});
  await waitForState('paused');
  await page.evaluate(() => {flowTest.card.hass = flowTest.reading('-500');});
  await page.waitForFunction(() => flowTest.card.shadowRoot.querySelector('.sf-edge[data-direction="-1"]'));
  await waitForState('paused');
  await page.evaluate(() => {flowTest.hidden(true); flowTest.card.scrollIntoView();});
  await waitForState('paused');
  await page.evaluate(() => flowTest.hidden(false));
  await waitForState('running');
  assert.ok(await page.evaluate(() => flowTest.first === flowTest.arrows()[0] &&
    flowTest.first.effect.getTiming().direction === 'reverse'));
  await page.evaluate(() => flowTest.hidden(true));
  await waitForState('paused');
  await page.evaluate(() => {flowTest.hidden(false);});
  await waitForState('running');
  await page.evaluate(() => flowTest.card.remove());
  await page.waitForFunction(() => flowTest.first.playState === 'idle');
});

test('Flow geometry, wires, texts, responsive rails and arrow directions match the published Bubble module', {skip}, async t => {
  const page = await fixture(t, {reducedMotion:'reduce'});
  await page.addScriptTag({path:bundle, type:'module'});
  for (const width of [288, 328, 468, 760]) {
    for (const mode of ['light', 'dark']) {
      const fixtureResult = await render(page, {width, mode, value:-1794});
      assert.deepEqual(fixtureResult.errors, []);
      const result = await page.evaluate(async ({width}) => {
        const ctx = window.contexts.find(entry => entry._signatureFlow);
        const card = document.createElement('signature-card');
        card.style.cssText = 'display:block;width:' + width + 'px';
        card.setConfig({type:'custom:signature-card', layout:'flow', ...ctx.config.signature_flow});
        card.hass = ctx._hass;
        document.body.append(card);
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        const read = root => {
          const canvas = root.querySelector('.sf-canvas');
          const origin = canvas.getBoundingClientRect();
          return {width:origin.width, height:origin.height, narrow:canvas.classList.contains('sf-narrow'),
            junction:canvas.querySelector('.sf-junction').getAttribute('cy'),
            slots:[...canvas.querySelectorAll('.sf-node')].map(node => {
              const r=node.getBoundingClientRect();
              return [node.querySelector('.sf-label').textContent, node.querySelector('.sf-value').textContent,
                node.querySelector('.sf-secondary').textContent,r.left-origin.left,r.top-origin.top,r.width,r.height];
            }), edges:[...canvas.querySelectorAll('.sf-edge')].map(edge =>
              [edge.getAttribute('data-direction'), edge.querySelector('.sf-line').getAttribute('d'), edge.querySelectorAll('.sf-flow[display=inline]').length])};
        };
        const before = read(ctx.card), after = read(card.shadowRoot);
        card.remove();
        return [before,after];
      }, {width});
      assert.deepEqual(result[1],result[0], mode + ' at width ' + width);
    }
  }
});

test('Energy balance compares Recorder query, segments and accessible tooltip against Bubble', {skip}, async t => {
  const page = await fixture(t);
  await page.addScriptTag({path:bundle, type:'module'});
  for (const mode of ['light','dark']) {
    await render(page, {width:328, mode});
    const result = await page.evaluate(async code => {
      const options = {imports:['sensor.grid'], solar:['sensor.pv'], discharges:['sensor.out'],
        charges:['sensor.in'], exports:['sensor.export']};
      const changes = {'sensor.grid':5, 'sensor.pv':10, 'sensor.out':3, 'sensor.in':2, 'sensor.export':1};
      const ctx = window.contexts.find(entry => entry._signatureFlow);
      const shell = document.createElement('div');
      shell.style.width='328px'; document.body.append(shell);
      const shadow=shell.attachShadow({mode:'open'});
      const host=document.createElement('div'); host.className='bubble-container';
      const root=document.createElement('ha-card'); root.append(host); shadow.append(root);
      const logs=[];
      const hass={...ctx._hass, callWS:async message=>{
        logs.push(message);return Object.fromEntries(message.statistic_ids.map(id => [id, [{start:message.start_time,change:changes[id]}]]));
      }};
      const bubble={card:root,elements:{mainContainer:host},config:{signature_energy_balance:options}};
      const css = new Function('hass','onTeardown','return `' + code + '`;').call(bubble, hass, fn => bubble.teardown=fn);
      const style=document.createElement('style'); style.textContent=css; shadow.append(style);
      const card=document.createElement('signature-card');card.style.cssText='display:block;width:328px';
      card.setConfig({type:'custom:signature-card',layout:'energy_balance',...options});card.hass=hass;document.body.append(card);
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      function read(container, element){
        const segments=[...container.querySelectorAll('.seb-segment')];
        segments[0].click();
        const tooltip=container.querySelector('.seb-tooltip');
        const result={height:element.getBoundingClientRect().height, bar:container.querySelector('.seb-bar').getBoundingClientRect().height,
          labels:segments.map(segment=>segment.textContent), tooltip:tooltip.textContent, hidden:tooltip.hidden};
        segments[0].dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
        result.closed=tooltip.hidden;
        return result;
      }
      const result=[read(shadow,host),read(card.shadowRoot,card.shadowRoot.querySelector('ha-card')),logs.map(log=>[log.type,log.period,log.statistic_ids.slice().sort(),log.types])];
      bubble.teardown();shell.remove();card.remove();return result;
    }, moduleCode('signature-energy-balance').code);
    const [before,after,queries]=result;
    assert.equal(after.height,before.height);
    assert.equal(after.bar,before.bar);
    assert.deepEqual(after.labels,before.labels);
    assert.ok(after.tooltip.includes('Réseau') && after.tooltip.includes('5,0 kWh') && after.tooltip.includes('33,3 %'));
    assert.equal(after.hidden,false);
    assert.equal(after.closed,true);
    assert.deepEqual(queries[0],queries[1]);
  }
});

test('Flow routes each tap to its own target and pauses a dependent wire when the center-right slot disappears', {skip}, async t => {
  const page = await fixture(t);
  await page.addScriptTag({path:bundle, type:'module'});
  await page.evaluate(async () => {
    await customElements.whenDefined('signature-card');
    const card = document.createElement('signature-card');
    const hass = {language:'en', states:{
      'sensor.solar':{state:'900',attributes:{unit_of_measurement:'W'}},
      'sensor.battery':{state:'70',attributes:{unit_of_measurement:'%'}},
    }, entities:{}, connection:{}};
    const options = {type:'custom:signature-card', layout:'flow', slots:{
      4:{name:'Solar',primary:'sensor.solar',secondary:'sensor.battery',tap_action:{action:'navigate',navigation_path:'#production'}},
      5:{name:'House',primary:'sensor.solar'}}};
    card.setConfig(options);card.hass=hass;
    card.style.cssText='display:block;width:500px';
    document.body.append(card);
    window.testConfig=options;
    window.testFlow=card;
    window.testActions=[];
    card.addEventListener('hass-action', e=>window.testActions.push([e.detail.config.entity,e.detail.config.tap_action.action]));
  });
  const tile = page.locator('signature-card').locator('.sf-slot-4');
  await tile.locator('.sf-icon').click();
  await tile.locator('.sf-value').focus(); await page.keyboard.press('Enter');
  await tile.locator('.sf-secondary').click();
  assert.deepEqual(await page.evaluate(()=>window.testActions),[['sensor.solar','navigate'],['sensor.solar','more-info'],['sensor.battery','more-info']]);
  await page.evaluate(()=>{
    const card=window.testFlow, config=window.testConfig;
    card.setConfig({...config,slots:{...config.slots,5:{...config.slots[5],enabled:false}}});card.hass=card._hass;
  });
  await page.waitForFunction(()=>window.testFlow.shadowRoot.querySelectorAll('.sf-edge')[3].getAttribute('display')==='none');
  await page.evaluate(()=>{window.testFlow.setConfig(window.testConfig);window.testFlow.hass=window.testFlow._hass;});
  await page.waitForFunction(()=>window.testFlow.shadowRoot.querySelectorAll('.sf-edge')[3].getAttribute('display')==='inline');
  await page.evaluate(()=>window.testFlow.remove());
});

test('Flow updates the affected meter and preserves independent alert, precision and direction updates', {skip}, async t => {
  const page = await fixture(t);
  await page.addScriptTag({path:bundle,type:'module'});
  const observed = await page.evaluate(async () => {
    const card = document.createElement('signature-card');
    const sensor = state => ({state,attributes:{unit_of_measurement:'W'}});
    const states = {'sensor.pv':sensor('10.5'),'sensor.grid':sensor('17'),'sensor.meter_direction':sensor('80')};
    const base = {language:'en',locale:{language:'en'},entities:{},states,connection:{}};
    card.setConfig({layout:'flow',slots:{
      1:{name:'Solar',primary:'sensor.pv',flow_entity:'sensor.meter_direction'},
      2:{name:'Grid',primary:'sensor.grid'},
    }});
    card.hass = base; document.body.append(card);
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const root = card.shadowRoot, pv = root.querySelector('.sf-slot-1'), grid = root.querySelector('.sf-slot-2');
    const observer = new MutationObserver(records => writes.push(...records));
    const writes = [];
    observer.observe(pv,{attributes:true,childList:true,characterData:true,subtree:true});
    const patch = async next => {
      card.hass = {...card.hass,...next};
      await Promise.resolve();
      await Promise.resolve();
    };
    await patch({states:{...states,'sensor.grid':sensor('18')}});
    observer.disconnect();
    const untouchedWrites = writes.length, gridValue = grid.querySelector('.sf-value').textContent;
    const updatedStates = {...card.hass.states, 'sensor.alert_manager_main_active':{
      state:'1',attributes:{alerts:[{id:'rule:solar',entity_id:'sensor.pv'}]}
    }};
    await patch({states:updatedStates});
    const alert = Boolean(pv.querySelector('.signature-alert-badge'));
    await patch({entities:{'sensor.pv':{display_precision:1}},locale:{language:'fr',number_format:'space_comma'},
      states:{...updatedStates,'sensor.meter_direction':sensor('-80'),'sensor.alert_manager_main_active':{state:'0',attributes:{alerts:[]}}}});
    const result = {untouchedWrites, gridValue, alert, resolved:!pv.querySelector('.signature-alert-badge'),
      pvValue:pv.querySelector('.sf-value').textContent, direction:root.querySelector('.sf-edge').dataset.direction};
    card.remove();
    return result;
  });
  assert.deepEqual(observed,{untouchedWrites:0,gridValue:'18 W',alert:true,resolved:true,pvValue:'10,5 W',direction:'-1'});
});
