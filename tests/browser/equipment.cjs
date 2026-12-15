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

test('Hue scene swatches and graduated brightness follow the bridge and native input', {skip}, async t => {
  const page = await start(t);
  await page.evaluate(() => {
    const {add,hass} = window.qa;
    hass.states['scene.reading'] = {state:'unknown',attributes:{friendly_name:'Lecture'}};
    add({type:'custom:signature-hue', mode:'brightness', brightness_style:'graduated', entity:'light.test'});
    add({type:'custom:signature-hue', mode:'scene_grid', selection_entity:'select.scene', selection_light:'light.test',
      items:[{entity:'scene.test',name:'Soirée',palette:'#6c5898,#ab5687,#ffe0af'},
        {entity:'scene.reading',name:'Lecture'}, {entity:'scene.absent',name:'Absente'}]});
  });
  const slider = page.locator('.ruler');
  const grid = page.locator('.hue-scene_grid');
  assert.equal(await page.locator('.mark').count(),21);
  assert.deepEqual(await page.locator('.ruler-labels span').allTextContents(),['0','25','50','75','100']);
  assert.equal(await page.locator('.mark[data-reached]').count(),11);
  await slider.focus();
  await slider.press('Home');
  await slider.press('ArrowRight');
  assert.equal(await slider.getAttribute('aria-valuetext'),'1 %');
  assert.deepEqual(await page.evaluate(() => window.qa.actions.map(a => [a.perform_action,a.data?.brightness_pct])),
    [['light.turn_off',undefined],['light.turn_on',1]]);

  const first = grid.getByRole('button',{name:'Soirée'});
  const reading = grid.getByRole('button',{name:'Lecture'});
  assert.equal(await first.getAttribute('aria-pressed'),'true');
  assert.match(await first.locator('.swatch').evaluate(el=>getComputedStyle(el).backgroundImage),/linear-gradient/);
  assert.ok(await grid.getByRole('button',{name:'Absente'}).isDisabled());
  for (const width of [320,740]) {
    await page.locator('main').evaluate((el,width)=>el.style.width=width+'px',width);
    assert.equal((await slider.boundingBox()).width, (await page.locator('.scale').boundingBox()).width);
    const a=await first.boundingBox(), b=await reading.boundingBox();
    assert.equal(a.y,b.y);
    assert.ok(b.x>=a.x+a.width && a.height>=44);
    assert.ok(await grid.evaluate(el=>el.scrollWidth<=el.clientWidth));
  }
  await reading.click();
  assert.equal(await page.evaluate(()=>window.qa.actions.at(-1).target.entity_id),'scene.reading');
  assert.equal(await first.getAttribute('aria-pressed'),'true');
  async function report(id,state) {
    await page.evaluate(([id,state])=>{
      const {hass}=window.qa;
      window.qa.hass={...hass,states:{...hass.states,[id]:{...hass.states[id],state}}};
      document.querySelectorAll('signature-hue').forEach(el=>{el.hass=window.qa.hass;});
    },[id,state]);
  }
  await report('select.scene','Lecture');
  assert.equal(await reading.getAttribute('aria-pressed'),'true');
  await report('light.test','off');
  assert.equal(await grid.locator('[aria-pressed=true]').count(),0);
  assert.equal(await slider.inputValue(),'0');
  await report('light.test','unavailable');
  assert.ok(await slider.isDisabled());
  assert.equal(await page.locator('.brightness output').textContent(),'—');
});

test('Hue adds an unlabelled spectrum only for graduated color lights and commits once on release', {skip}, async t => {
  const page = await start(t);
  await page.evaluate(() => {
    const {add,hass} = window.qa;
    const cfg = {type:'custom:signature-hue', mode:'brightness', entity:'light.test', show_power_switch:true};
    Object.assign(hass.states[cfg.entity].attributes, {supported_color_modes:['xy','color_temp'], hs_color:[30.2,75]});
    add({...cfg,brightness_style:'graduated'});
    add(cfg);
  });
  const card = page.locator('signature-hue').first();
  const level = card.getByRole('slider',{name:'Luminosité · Lampe'});
  const hue = card.getByRole('slider',{name:'Teinte · Lampe'});
  const actions = () => page.evaluate(() => window.qa.actions);
  async function report(state, attributes = {}) {
    await card.evaluate((host,[state,attributes])=>{
      const id = 'light.test';
      const light = {entity_id:id,state,attributes:{friendly_name:'Lampe',supported_color_modes:['xy'],...attributes}};
      host.hass = {...host.hass,states:{...host.hass.states,[id]:light}};
    },[state,attributes]);
  }
  assert.equal(await page.locator('signature-hue').last().getByRole('slider').count(),1);
  assert.equal(await hue.inputValue(),'30');
  assert.equal(await card.locator('.hue-scale').textContent(),'');
  assert.deepEqual(await card.locator('.ruler-labels span').allTextContents(),['0','25','50','75','100']);
  const marks = await card.locator('.hue-scale .mark').evaluateAll(nodes=>nodes.map(el=>getComputedStyle(el).backgroundColor));
  assert.equal(marks.length,21);
  assert.equal(new Set(marks).size,20);
  assert.equal(marks[0],marks.at(-1));
  const box = await hue.boundingBox();
  assert.equal(box.width,(await level.boundingBox()).width);
  assert.ok(box.height >= 44);
  await page.mouse.move(box.x+40,box.y+22);
  await page.mouse.down();
  await page.mouse.move(box.x+box.width/2,box.y+22,{steps:5});
  await report('on',{brightness:191,hs_color:[90,80]});
  assert.equal(await hue.inputValue(),'180');
  assert.equal(await level.inputValue(),'75');
  assert.deepEqual(await actions(),[]);
  await page.mouse.up();
  assert.deepEqual(await actions(),[{action:'perform-action',perform_action:'light.turn_on',
    target:{entity_id:'light.test'},data:{hs_color:[180,100]}}]);
  await report('on',{brightness:191,hs_color:[240,100]});
  assert.equal(await hue.inputValue(),'240');
  await hue.press('ArrowRight');
  assert.deepEqual((await actions()).at(-1).data,{hs_color:[241,100]});
  await level.press('ArrowLeft');
  assert.deepEqual((await actions()).at(-1).data,{brightness_pct:74});
  await report('off');
  assert.ok(await hue.isEnabled());
  await hue.tap({position:{x:5,y:22}});
  assert.deepEqual((await actions()).at(-1).data,{hs_color:[0,100]});
  assert.equal((await actions()).length,4);
  await report('unavailable');
  assert.ok(await hue.isDisabled());
  await report('on',{supported_color_modes:['color_temp'],hs_color:[30,20]});
  assert.equal(await card.getByRole('slider').count(),1);
  assert.ok(await level.isEnabled());
});

test('scrolling across a Hue slider cancels the draft even if a change event follows', {skip}, async t => {
  const page = await start(t);
  await page.evaluate(() => {
    const {add,hass} = window.qa;
    Object.assign(hass.states['light.test'].attributes, {supported_color_modes:['rgb'],hs_color:[80,100]});
    add({type:'custom:signature-hue',mode:'brightness',brightness_style:'graduated',entity:'light.test'});
  });
  const sliders = page.getByRole('slider');
  const values = await sliders.evaluateAll(inputs=>inputs.map(input=>{
    input.dispatchEvent(new PointerEvent('pointerdown'));
    input.value = '15';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new PointerEvent('pointercancel'));
    input.dispatchEvent(new Event('change'));
    return input.value;
  }));
  assert.deepEqual(values,['50','80']);
  assert.deepEqual(await page.evaluate(()=>window.qa.actions),[]);
});

test('Hue group switch is independent of brightness and follows the reported light state', {skip}, async t => {
  const page = await start(t);
  await page.evaluate(() => {
    const {add} = window.qa;
    const cfg = {type:'custom:signature-hue', mode:'brightness', brightness_style:'graduated', entity:'light.test'};
    add(cfg);
    add({...cfg, show_power_switch:true});
  });
  const cards = page.locator('signature-hue');
  const card = cards.nth(1);
  const power = card.getByRole('switch', {name:'Marche/arrêt · Lampe'});
  const slider = card.getByRole('slider');
  assert.equal(await cards.first().getByRole('switch').count(),0);
  assert.equal(await power.getAttribute('aria-checked'),'true');
  for (const width of [320,390,768]) {
    await page.locator('main').evaluate((main,width)=>main.style.width=width+'px', width);
    const [badge,toggle,track] = await Promise.all([card.locator('output').boundingBox(),power.boundingBox(),slider.boundingBox()]);
    assert.ok(toggle.x >= badge.x + badge.width && toggle.y < badge.y + badge.height && track.y >= toggle.y + toggle.height);
    assert.ok(toggle.width >= 44 && toggle.height >= 44);
    assert.equal((await card.boundingBox()).height,(await cards.first().boundingBox()).height);
  }
  await power.click();
  const target = {entity_id:'light.test'};
  assert.deepEqual(await page.evaluate(()=>window.qa.actions),[
    {action:'perform-action',perform_action:'light.turn_off',target},
  ]);
  assert.equal(await power.getAttribute('aria-checked'),'true');
  async function report(state,attributes = {}) {
    await card.evaluate((host,[state,attrs])=>{
      const id='light.test';
      const states = {...host.hass.states, [id]:{entity_id:id,state,attributes:{friendly_name:'Lampe',...attrs}}};
      host.hass={...host.hass,states};
    },[state,attributes]);
  }
  await report('off');
  assert.equal(await power.getAttribute('aria-checked'),'false');
  assert.equal(await slider.inputValue(),'0');
  await power.focus(); await power.press('Space');
  assert.deepEqual(await page.evaluate(()=>window.qa.actions.at(-1)),{action:'perform-action',perform_action:'light.turn_on',target});
  await report('on',{brightness:191});
  assert.equal(await slider.inputValue(),'75');
  assert.equal(await power.getAttribute('aria-checked'),'true');
  await card.locator('.preset-main').click();
  assert.equal(await page.evaluate(()=>window.qa.actions.at(-1).action),'more-info');
  await slider.focus(); await slider.press('ArrowRight');
  assert.equal(await page.evaluate(()=>window.qa.actions.at(-1).data.brightness_pct),76);
  for (const state of ['unavailable','unknown']) {
    await report(state);
    assert.ok(await power.isDisabled());
  }
  await report('on',{supported_color_modes:['onoff']});
  assert.ok(await slider.isDisabled());
  assert.ok(await power.isEnabled());
});

test('pale lamp colors retain their fill and gain a visible SVG contour on Room and Hue', {skip}, async t => {
  const page = await start(t);
  await page.evaluate(() => {
    const {add} = window.qa;
    // ha-icon and ha-svg-icon use separate shadow roots. Check the painted path,
    // since an outline on the surrounding span can leave the actual SVG invisible.
    customElements.define('ha-svg-icon', class extends HTMLElement {
      constructor() {
        super();
        this.attachShadow({mode:'open'}).innerHTML =
          '<style>:host {fill:currentColor}</style><svg viewBox="0 0 24 24"><path d="M4 4h16v16H4z"/></svg>';
      }
    });
    customElements.define('ha-icon', class extends HTMLElement {
      constructor() {super(); this.attachShadow({mode:'open'}).append(document.createElement('ha-svg-icon'));}
    });
    document.body.style.setProperty('--secondary-text-color','#606060');
    document.body.style.setProperty('--primary-text-color','#202124');
    add({type:'custom:signature-hue', mode:'light', entity:'light.test', light_reading:'brightness'});
    add({type:'custom:signature-room',sub_buttons:[
      {entity:'light.test', icon:'mdi:floor-lamp'},
      {entity:'light.test', icon:'mdi:floor-lamp', icon_outline_color:'var(--primary-text-color)'},
    ]});
  });
  const lampPath = page.locator('.hue-tile.light ha-icon path');
  const roomPaths = page.locator('.room .commands ha-icon path');
  const ink = path => path.evaluate(el => [getComputedStyle(el).fill,getComputedStyle(el).stroke]);
  async function report(rgb,state='on',darkMode=false) {
    await page.evaluate(([rgb_color,state,darkMode])=>{
      const {hass}=window.qa;
      window.qa.hass={...hass, themes:{darkMode}, states:{'light.test':{state,attributes:{rgb_color}}}};
      document.querySelectorAll('signature-hue,signature-room').forEach(el=>{el.hass=window.qa.hass;});
    },[rgb,state,darkMode]);
  }
  for (const [rgb,outline] of [[[255,255,255],true],[[255,239,211],true],[[0,72,168],false]]) {
    await report(rgb);
    const fill='rgb('+rgb.join(', ')+')';
    for (const path of [lampPath,roomPaths.first()]) {
      assert.deepEqual(await ink(path),[fill,outline ? 'rgb(96, 96, 96)' : 'none']);
    }
    assert.deepEqual(await ink(roomPaths.last()),[fill,'rgb(32, 33, 36)']);
    const ring = await page.locator('.room .commands .glyph').first().evaluate(el=>getComputedStyle(el).boxShadow);
    assert.equal(ring !== 'none',outline);
  }
  await report([255,255,255],'on',true);
  assert.deepEqual(await ink(lampPath),['rgb(255, 255, 255)','none']);
  await report([255,255,255],'off');
  assert.equal((await ink(lampPath))[1],'none');
  assert.equal((await ink(roomPaths.first()))[1],'none');
});
