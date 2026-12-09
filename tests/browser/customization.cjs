const assert = require('node:assert/strict');
const path = require('node:path');
const {test} = require('node:test');
const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const fixture = source && require(path.resolve(source,'styles/test/browser.cjs')).fixture;

test('icon gestures, options and a terminal range value survive state changes', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  await page.setContent('<signature-compact></signature-compact><signature-compact></signature-compact>');
  await page.addScriptTag({path:path.resolve(__dirname,'../../dist/ha-signature-cards.js'),type:'module'});
  await page.evaluate(() => {
    const [card,other] = document.querySelectorAll('signature-compact');
    const config = {type:'custom:signature-compact',entity:'sensor.target',name:'Target',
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

test('a range card keeps a three-button first group in equal columns', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  await page.setContent('<signature-compact style="width:280px"></signature-compact>');
  await page.addScriptTag({path:path.resolve(__dirname,'../../dist/ha-signature-cards.js'),type:'module'});
  await page.evaluate(() => {
    const card = document.querySelector('signature-compact');
    const entity = 'input_text.target';
    card.setConfig({
      type:'custom:signature-compact', entity, sub_button_columns:3,
      range:{entity,min:5,max:20,step:5},
      sub_buttons:['Tomorrow','In 2 days','In 3 days'].map(name => ({name,group_name:'days'})),
    });
    card.hass = {connection:{},states:{[entity]:{entity_id:entity,state:'10',attributes:{}}}};
  });
  const row = page.locator('.lane');
  const {columns, buttons} = await row.evaluate(lane => ({
    columns:getComputedStyle(lane).display,
    buttons:[...lane.children].map(button => {
      const {top,width} = button.getBoundingClientRect();
      return {top,width};
    }),
  }));
  assert.equal(columns,'grid');
  assert.equal(buttons.length,3);
  for (const button of buttons.slice(1)) {
    assert.equal(button.top,buttons[0].top);
    assert.equal(button.width,buttons[0].width);
  }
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

test('compact appearance follows live spool, light and availability states', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  await page.addScriptTag({path:path.resolve(__dirname,'../../dist/ha-signature-cards.js'),type:'module'});
  const results = await page.evaluate(async () => {
    const card = document.createElement('signature-compact');
    const id = 'light.fixture';
    card.setConfig({type:'custom:signature-compact',entity:id,compact_mode:'value',controls:false,
      value_style:'button_flat',secondary:'Material',show_spool_color:true,icon_rgb:true,dim_unavailable_icon:true});
    document.body.append(card);
    const snapshots = [];
    const connection = {};
    for (const [state,empty,rgb] of [['on',false,[255,255,255]],['on',true,[120,120,120]],['unavailable',false,null]]) {
      const attributes = {color:'#22aaff',empty,rgb_color:rgb,supported_color_modes:['rgb']};
      card.hass = {connection,states:{[id]:{entity_id:id,state,attributes}}};
      await Promise.resolve();
      const root = card.shadowRoot;
      const icon = root.querySelector('.icon');
      snapshots.push([!!root.querySelector('.secondary-swatch'),!!icon.style.stroke,icon.style.opacity,
        !!root.querySelector('button.value.button.flat')]);
    }
    return snapshots;
  });
  assert.deepEqual(results,[[true,true,'',true],[false,false,'',true],[false,false,'0.4',true]]);
});
