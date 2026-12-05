// Set SIGNATURE_BUBBLE_SOURCE to the reference checkout containing npm ci,
// optionally BUBBLE_STYLE_BROWSER_PATH to a Chromium executable.
const assert=require('node:assert/strict');
const path=require('node:path');
const {test}=require('node:test');
const source=process.env.SIGNATURE_BUBBLE_SOURCE;
const fixture=source&&require(path.join(source,'styles/test/browser.cjs')).fixture;
const bundle=process.env.SIGNATURE_TEST_BUNDLE||path.resolve(__dirname,'../../dist/ha-signature-cards.js');
const skip=!source&&'Set SIGNATURE_BUBBLE_SOURCE to run the browser fixtures.';

async function start(t) {
  const page=await fixture(t,{prepare:null,viewport:{width:390,height:844},hasTouch:true});
  await page.setContent('<main style="width:360px"></main>');
  await page.addScriptTag({path:bundle,type:'module'});
  await page.waitForFunction(()=>customElements.get('signature-card'));
  await page.evaluate(()=>{
    const state=(id,value,attributes={})=>({entity_id:id,state:value,attributes,last_updated:'today'});
    const values={
      'light.test':state('light.test','on',{friendly_name:'Lampe',brightness:127}),
      'scene.test':state('scene.test','unknown',{friendly_name:'Soirée'}),
      'calendar.test':state('calendar.test','on'),
      'switch.logs':state('switch.logs','on',{logging_enabled:true}),
      'switch.pump':state('switch.pump','on',{friendly_name:'Lundi'}),
    };
    const calls=[],actions=[];
    const day=86400000,clock=Date.now();
    const hass={states:values,connection:{},user:{id:'tester'},language:'fr',themes:{},config:{time_zone:'Europe/Paris'},callApi:async(method,url)=>{
      calls.push([method,url]); return [{summary:'Zone',start:new Date(clock-day*2).toISOString(),end:new Date(clock-day*2+120000).toISOString(),description:'Run Once'},
        {summary:'Zone',start:new Date(clock+day).toISOString(),end:new Date(clock+day).toISOString()}];
    }};
    function add(config){
      const host=document.createElement('signature-card');
      host.setConfig({type:'custom:signature-card',layout:'compact',...config});host.hass=hass;
      document.querySelector('main').append(host);return host;
    }
    document.addEventListener('hass-action',e=>actions.push(e.detail.config.tap_action));
    window.qa={add,hass,actions,calls};
  });
  return page;
}

test('standalone Hue controls size, native actions and scene status at mobile width',{skip},async t=>{
  const page=await start(t);
  await page.evaluate(()=>{
    const {add}=window.qa;add({preset:'hue',mode:'brightness',entity:'light.test'});
    add({preset:'hue',mode:'scene',entity:'scene.test',palette:'#0088aa,#884433,#ddeeff',selected:true});
    add({preset:'hue',mode:'light',entity:'light.test'});
    add({preset:'hue',mode:'animation',entity:'switch.pump',sub_buttons:[{css_class:'hue-animation-disabled'}]});
  });
  const cards=page.locator('signature-card');
  const range=cards.nth(0).locator('input[type=range]');
  assert.equal(await range.inputValue(),'50');
  assert.equal(await cards.nth(0).locator('.brightness').evaluate(el=>el.offsetHeight),104);
  await range.focus();await range.press('Home');await range.press('ArrowRight');
  const actions=await page.evaluate(()=>window.qa.actions);
  assert.deepEqual(actions.map(a=>[a.perform_action,a.data?.brightness_pct]),[['light.turn_off',undefined],['light.turn_on',1]]);
  const scene=cards.nth(1).locator('button');
  assert.equal(await scene.getAttribute('aria-pressed'),'true');assert.equal(await scene.evaluate(el=>el.offsetHeight),112);
  await scene.click();
  const lamp=cards.nth(2).locator('button');await lamp.click();
  assert.ok(await lamp.evaluate(el=>el.offsetHeight>=88));
  assert.deepEqual(await page.evaluate(()=>window.qa.actions.slice(-2).map(a=>a.perform_action||a.action)),['scene.turn_on','toggle']);
  assert.ok(await cards.nth(3).locator('.switch').isDisabled());
});

test('visible irrigation roles share the calendar reader, hide correct companions and preserve 44px weekday targets',{skip},async t=>{
  const page=await start(t);
  await page.evaluate(()=>{
    for(const role of ['next','history','empty'])window.qa.add({preset:'irrigation',role,calendar:'calendar.test',logging_entity:'switch.logs',stations:['zone']});
    window.qa.add({preset:'irrigation',role:'weekdays',name:'Jours',sub_buttons:[{name:'Lun.',entity:'switch.pump',tap_action:{action:'toggle'}}]});
    window.qa.add({preset:'irrigation',role:'history',calendar:'calendar.test',stations:['Zone'],popup:'#unused'});
  });
  const cards=page.locator('signature-card');
  await cards.nth(1).locator('td').first().waitFor();
  assert.equal(await page.evaluate(()=>window.qa.calls.length),1);
  assert.equal(await cards.nth(1).locator('tr').count(),1);
  assert.match(await cards.nth(1).locator('tr').innerText(),/Manuel/);
  assert.match(await cards.nth(0).locator('.reading').innerText(),/Demain/);
  assert.ok(await cards.nth(2).evaluate(e=>e.hidden));assert.ok(await cards.nth(4).evaluate(e=>e.hidden));
  const day=cards.nth(3).locator('.sub');assert.ok(await day.evaluate(el=>el.offsetHeight>=44));await day.click();
  assert.equal(await page.evaluate(()=>window.qa.actions.at(-1).action),'toggle');
  await page.evaluate(()=>document.querySelector('main').replaceChildren());
});
