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
  await page.waitForFunction(()=>customElements.get('signature-hue'));
  await page.evaluate(()=>{
    const state=(id,value,attributes={})=>({entity_id:id,state:value,attributes,last_updated:'today'});
    const values={
      'light.test':state('light.test','on',{friendly_name:'Lampe',brightness:127}),
      'scene.test':state('scene.test','unknown',{friendly_name:'Soirée'}),
      'select.scene':state('select.scene','Soirée'),
      'switch.pump':state('switch.pump','on'),
    };
    const actions=[];
    const hass={states:values,connection:{},user:{id:'tester'},language:'fr',themes:{},config:{time_zone:'Europe/Paris'}};
    function add(config){
      const host=document.createElement(config.type.slice(7));
      host.setConfig(config);host.hass=hass;
      document.querySelector('main').append(host);return host;
    }
    document.addEventListener('hass-action',e=>actions.push(e.detail.config.tap_action));
    window.qa={add,hass,actions};
  });
  return page;
}

test('standalone Hue controls size, native actions and scene status at mobile width',{skip},async t=>{
  const page=await start(t);
  await page.evaluate(()=>{
    const {add}=window.qa;add({type:'custom:signature-hue',mode:'brightness',entity:'light.test'});
    add({type:'custom:signature-hue',mode:'scene',entity:'scene.test',name:'Soirée',palette:'#0088aa,#884433,#ddeeff',selection_entity:'select.scene',selection_light:'light.test'});
    add({type:'custom:signature-hue',mode:'light',entity:'light.test'});
    add({type:'custom:signature-hue',mode:'animation',entity:'switch.pump',sub_buttons:[{css_class:'hue-animation-disabled'}]});
  });
  const cards=page.locator('signature-hue');
  const range=cards.nth(0).locator('input[type=range]');
  assert.equal(await range.inputValue(),'50');
  const track=await range.evaluate(el=>{
    const style=getComputedStyle(el);
    return {height:style.height,appearance:style.appearance,background:style.backgroundImage};
  });
  assert.equal(track.height,'36px');
  assert.equal(track.appearance,'none');
  assert.match(track.background,/linear-gradient.*50%/);
  assert.equal(await cards.nth(0).locator('.brightness').evaluate(el=>el.offsetHeight),104);
  assert.equal(await cards.nth(0).locator('ha-card').evaluate(el=>el.offsetHeight),104);
  await range.focus();await range.press('Home');await range.press('ArrowRight');
  const actions=await page.evaluate(()=>window.qa.actions);
  assert.deepEqual(actions.map(a=>[a.perform_action,a.data?.brightness_pct]),[['light.turn_off',undefined],['light.turn_on',1]]);
  const scene=cards.nth(1).locator('button');
  assert.equal(await scene.getAttribute('aria-pressed'),'true');assert.equal(await scene.evaluate(el=>el.offsetHeight),112);
  assert.equal(await cards.nth(1).locator('ha-card').evaluate(el=>el.offsetHeight),112);
  await scene.click();
  const lamp=cards.nth(2).locator('button');await lamp.click();
  assert.ok(await lamp.evaluate(el=>el.offsetHeight>=88));
  assert.deepEqual(await page.evaluate(()=>window.qa.actions.slice(-2).map(a=>a.perform_action||a.action)),['scene.turn_on','toggle']);
  assert.ok(await cards.nth(3).locator('.switch').isDisabled());
});

test('Hue brightness state updates in a light tile and animation',{skip},async t=>{
  const page=await start(t);
  await page.evaluate(()=>{
    const {add,hass}=window.qa;
    hass.formatEntityState=e=>({on:'Allumé',off:'Éteint'})[e.state]||e.state;
    for (const mode of ['light','animation']) {
      add({type:'custom:signature-hue',mode,entity:'light.test'});
    }
  });
  const cards=page.locator('signature-hue');
  const states=[cards.nth(0).locator('.state'),cards.nth(1).locator('.secondary')];
  for (const [level,state,expected] of [[127,'on','50 %'],[191,'on','75 %'],[undefined,'on','Allumé'],[undefined,'off','Éteint'],[undefined,'missing','—']]) {
    await page.evaluate(([level,state])=>{
      const {hass}=window.qa, id='light.test';
      const states={...hass.states};
      if(state==='missing') delete states[id];
      else states[id]={...states[id],state,attributes:{...states[id].attributes,brightness:level}};
      window.qa.hass={...hass,states};
      document.querySelectorAll('signature-hue').forEach(el=>{el.hass=window.qa.hass;});
    },[level,state]);
    for(const reading of states) await reading.filter({hasText:expected}).waitFor();
  }
  assert.ok(await cards.nth(0).locator('.hue-tile').isDisabled());
});
