const assert = require('node:assert/strict');
const path = require('node:path');
const {test} = require('node:test');
const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const fixture = source && require(path.resolve(source,'styles/test/browser.cjs')).fixture;

test('scoped styles, icon gestures, options and a terminal range value survive state changes', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  await page.setContent('<signature-compact></signature-compact><signature-compact></signature-compact>');
  await page.addScriptTag({path:path.resolve(__dirname,'../../dist/ha-signature-cards.js'),type:'module'});
  await page.evaluate(() => {
    const [card,other] = document.querySelectorAll('signature-compact');
    const config = {type:'custom:signature-compact',entity:'sensor.target',name:'Target', styles:'ha-card{--probe:yes}',
      tap_action:{action:'more-info'},icon_actions:{tap_action:{action:'navigate',navigation_path:'#details'}},
      sub_buttons:[{type:'select',entity:'input_select.mode'}],
      range:{entity:'input_text.target',min:5,max:20,step:5,end_value:'Auto',unit:'W'}};
    card.setConfig(config); other.setConfig({type:'custom:signature-compact',entity:config.entity});
    const states = Object.fromEntries([['sensor.target','10',{}],['input_text.target','17',{}],
      ['input_select.mode','A',{options:['A','B']}]].map(([id,state,attributes]) => [id,{entity_id:id,state,attributes}]));
    card.hass = other.hass = {connection:{},states};
    window.calls = [];
    document.addEventListener('hass-action', event => {window.calls.push(event.detail.config.tap_action);});
    window.report = value => {
      const current = card.hass.states['input_text.target'];
      card.hass = {...card.hass,states:{...card.hass.states,'input_text.target':{...current,state:value}}};
    };
  });
  const first = page.locator('signature-compact').first();
  const marker = await page.locator('ha-card').evaluateAll(cards => cards.map(c => getComputedStyle(c).getPropertyValue('--probe').trim()));
  assert.deepEqual(marker,['yes','']);
  await first.locator('.icon').click();
  assert.equal(await page.evaluate(()=>calls.at(-1).navigation_path),'#details');
  await first.locator('select').selectOption('B');
  assert.equal(await page.evaluate(()=>calls.at(-1).data.option),'B');
  assert.equal(await first.locator('output').innerText(),'17 W');
  const range = first.locator('input[type=range]');
  const {width,height} = await range.boundingBox();
  await range.click({position:{x:width*0.75,y:height/2},timeout:2000});
  assert.deepEqual(await page.evaluate(()=>calls.at(-1)),{
    action:'perform-action',perform_action:'input_text.set_value',
    target:{entity_id:'input_text.target'},data:{value:'20'}
  });
  assert.equal(await first.locator('output').innerText(),'20 W');
  await page.evaluate(()=>report('20'));
  await first.locator('.main').click({position:{x:80,y:8}});
  assert.equal(await page.evaluate(()=>calls.at(-1).action),'more-info');
  await range.focus(); await range.press('End');
  assert.equal(await page.evaluate(()=>calls.at(-1).data.value),'Auto');
  await page.evaluate(()=>report('Auto'));
  assert.equal(await range.isEnabled(),true);
  assert.equal(await first.locator('output').innerText(),'Auto');
});

test('daily history reads only on opening, shows positive days and expands the table', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  await page.setContent('<signature-daily-history></signature-daily-history>');
  await page.addScriptTag({path:path.resolve(__dirname,'../../dist/ha-signature-cards.js'),type:'module'});
  await page.evaluate(() => {
    const card = document.querySelector('signature-daily-history');
    card.setConfig({type:'custom:signature-daily-history',entity:'sensor.energy',name:'Energy',popup:'#details',visible_rows:2,positive_only:true});
    window.requests = [];
    card.hass = {connection:{},config:{time_zone:'Europe/Paris'},states:{},callWS:async message => {
      requests.push(message);
      if (message.statistic_id) return {change:12};
      const end = Date.parse(message.end_time);
      return {'sensor.energy':[0,1,2,3].map((n) => ({start:end-(n+1)*86400000,change:n}))};
    }};
  });
  await page.waitForTimeout(20);
  assert.equal(await page.evaluate(()=>requests.length),0);
  await page.evaluate(()=>{location.hash='details';});
  await page.waitForFunction(()=>document.querySelector('signature-daily-history').shadowRoot.querySelector('tbody').rows.length===2);
  assert.equal(await page.evaluate(()=>requests.length),2);
  await page.locator('button.toggle').click();
  assert.equal(await page.locator('tbody tr').count(),4);
});

test('two cards share a template subscription and show a sub-button on the first true result', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  await page.setContent('<signature-compact></signature-compact><signature-compact></signature-compact>');
  await page.addScriptTag({path:path.resolve(__dirname,'../../dist/ha-signature-cards.js'),type:'module'});
  await page.evaluate(() => {
    window.subscriptions = [];
    const hass = {states:{'sensor.sample':{entity_id:'sensor.sample',state:'1',attributes:{}}},
      connection:{subscribeMessage:async (cb, msg) => {
        const entry = {cb,msg}; subscriptions.push(entry); return () => entry.closed = true;
      }}};
    for (const host of document.querySelectorAll('signature-compact')) {
      host.setConfig({type:'custom:signature-compact',entity:'sensor.sample',sub_buttons:[
        {name:'Remote',visibility:[{condition:'template',value_template:'{{ true }}'}]},
        {name:'Local',visibility:{condition:'state',entity:'sensor.sample',state:'1'}}]});
      host.hass = hass;
    }
  });
  const remote = page.getByRole('button',{name:'Remote',exact:true});
  assert.equal(await remote.count(),0);
  assert.equal(await page.getByRole('button',{name:'Local',exact:true}).count(),2);
  assert.equal(await page.evaluate(()=>subscriptions.length),1);
  await page.evaluate(()=>subscriptions[0].cb({result:true}));
  await remote.first().waitFor();
  assert.equal(await remote.count(),2);
  await page.evaluate(()=>document.querySelector('signature-compact').remove());
  assert.equal(await page.evaluate(()=>subscriptions[0].closed),undefined);
  await page.evaluate(()=>document.querySelector('signature-compact').remove());
  assert.equal(await page.evaluate(()=>subscriptions[0].closed),true);
});
