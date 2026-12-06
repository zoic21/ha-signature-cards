// The reference checkout supplies its published modules, examples and test dependencies.
// BUBBLE_VARIANTS_NATIVE_SCRIPT_PATH selects Bubble Card 3.4.1 (the pinned upstream build).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {test} = require('node:test');
const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const native = process.env.BUBBLE_VARIANTS_NATIVE_SCRIPT_PATH;
const ref = p => require(path.resolve(source, p));
const fixture = source && ref('styles/test/browser.cjs').fixture;
const draw = source && ref('styles/test/panel-variants.fixture.cjs').draw;
const bundle = process.env.SIGNATURE_TEST_BUNDLE || path.resolve(__dirname, '../../dist/ha-signature-cards.js');
const skip = (!source || !native) && 'Set SIGNATURE_BUBBLE_SOURCE and BUBBLE_VARIANTS_NATIVE_SCRIPT_PATH.';
const moduleCode = key => ref('shared/test/module.cjs').loadModule('signature-'+key).code;
function example(key) {
  const name = key === 'navigation' ? 'home' : 'basic';
  return ref('node_modules/yaml').parse(fs.readFileSync(path.resolve(source, 'signature-'+key,'examples',name+'.yaml'),'utf8'));
}

async function start(t,width=390) {
  const bytes = fs.readFileSync(native);
  const hash = crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
  assert.equal(hash,'5fe8799e8070e3169e1b2889c6d5d268632f9082');
  const page = await fixture(t,{prepare:null,viewport:{width,height:844},reducedMotion:'reduce'});
  await page.route('http://ha.test/**',r=>r.fulfill({contentType:'text/html',body:'<style>body{margin:0}</style><home-assistant></home-assistant><div id="cards"></div>'}));
  await page.goto('http://ha.test/lovelace/summary-home');
  await page.evaluate(()=>{
    customElements.define('ha-card',class extends HTMLElement {
      constructor(){super();this.attachShadow({mode:'open'}).innerHTML='<style>:host{display:block;position:relative}</style><slot></slot>';}
    });
    customElements.define('ha-icon',class extends HTMLElement {
      constructor(){super();this.attachShadow({mode:'open'}).innerHTML='<style>:host{display:inline-flex;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px)}</style>';}
      set icon(v){this.setAttribute('icon',v);} get icon(){return this.getAttribute('icon');}
    });
    customElements.define('ha-ripple',class extends HTMLElement {});
    document.querySelector('home-assistant').attachShadow({mode:'open'});
  });
  await page.addScriptTag({path:native});
  await page.addScriptTag({path:bundle,type:'module'});
  await draw(page,{width,mode:'dark',kind:'strip'});
  await page.evaluate(()=>{
    window.panelConfig=window.card.config;
    window.card.remove();
    window.hass.user={id:'tester'};
    // The real HA formatter localizes decimals and appends the entity unit.
    hass.formatEntityState=e=>Number.isFinite(Number(e.state))
      ? [new Intl.NumberFormat('fr-FR').format(Number(e.state)),e.attributes.unit_of_measurement].filter(Boolean).join(' ')
      : e.state;
    const entity=(id,state,attributes={})=>{hass.states[id]={entity_id:id,state,attributes};};
    entity('light.living_room','on',{friendly_name:'Lampe',brightness:127});
    entity('sensor.living_room_temperature','22.8',{unit_of_measurement:'°C'});
    entity('sensor.living_room_humidity','64',{unit_of_measurement:'%'});
    entity('scene.test','unknown');
    entity('calendar.test','off');
    entity('switch.logging','off',{logging_enabled:true});
    const day=86400000,now=Date.now();
    hass.callApi=async()=>[{summary:'Potager',description:'Run Once',start:new Date(now-2*day).toISOString(),end:new Date(now-2*day+342000).toISOString()},
      {summary:'Autre station',start:new Date(now-day).toISOString(),end:new Date(now-day+120000).toISOString()}];
  });
  return page;
}

async function pair(page,config,sig,modules) {
  const styles=modules.map(moduleCode).join('\n');
  await page.evaluate(({config,sig,styles})=>{
    const group=document.querySelector('#cards');
    group.replaceChildren();
    window.bubble=document.createElement('bubble-card');
    bubble.setConfig({...config,modules:[],styles,scrolling_effect:false});
    window.signature=document.createElement(sig.type.slice(7));
    signature.setConfig(sig);
    group.append(bubble,signature);bubble.hass=signature.hass=window.hass;
  },{config,sig,styles});
  await page.waitForFunction(()=>window.bubble?.card && !bubble.initialLoad && signature.shadowRoot.querySelector('ha-card'));
  return [page.locator('bubble-card'),page.locator(sig.type.slice(7))];
}
const height = locator => locator.evaluate(e=>Math.round(e.getBoundingClientRect().height));
const css = (locator,key) => locator.evaluate((e,k)=>getComputedStyle(e)[k],key);

test('published Header and Navigation examples retain title, action order, active route and footer geometry', {skip}, async t=>{
  const page=await start(t);
  for(const width of [390,1024]){
    await page.setViewportSize({width,height:844});
    await page.evaluate(w=>document.querySelector('#cards').style.width=w+'px',width);
    const header=example('header');
    header.sub_button={main:[{name:'Réglages',show_name:true,icon:'mdi:cog',tap_action:{action:'navigate',navigation_path:'#settings'}}]};
    let [b,s]=await pair(page,header,{type:'custom:signature-header',name:header.name,sub_buttons:header.sub_button.main},['header']);
    assert.equal(await s.locator('h1').innerText(),await b.locator('.bubble-name').innerText());
    assert.equal(await css(s.locator('h1'),'fontSize'),await css(b.locator('.bubble-name'),'fontSize'));
    assert.equal(await css(s.locator('h1 .label'),'letterSpacing'),await css(b.locator('.bubble-name'),'letterSpacing'));
    assert.equal(await css(s.locator('.item .caption'),'lineHeight'),await css(b.locator('.bubble-sub-button-name-container'),'lineHeight'));
    assert.equal(await css(s.locator('.item .glyph'),'width'),await css(b.locator('.bubble-sub-button-icon'),'width'));
    assert.equal(await height(s.getByRole('button',{name:'Réglages'})),await height(b.locator('.bubble-sub-button')));
    const nav=example('navigation');
    [b,s]=await pair(page,nav,{type:'custom:signature-navigation',items:nav.sub_button.bottom},['navigation']);
    assert.equal(await height(s.locator('ha-card')),await height(b.locator('.bubble-container')));
    const footer=await s.locator('ha-card').boundingBox(), nativeFooter=await b.locator('ha-card').boundingBox();
    assert.equal(footer.width,nativeFooter.width);
    const nativeButtons=b.locator('.bubble-sub-button'),sigButtons=s.locator('.item');
    assert.equal(await sigButtons.count(),await nativeButtons.count());assert.equal(await sigButtons.count(),6);
    assert.deepEqual(await sigButtons.locator('ha-icon').evaluateAll(nodes=>nodes.map(el=>el.icon)),
      await nativeButtons.locator('ha-icon').evaluateAll(nodes=>nodes.map(el=>el.icon)));
    assert.equal(await height(sigButtons.first()),await height(nativeButtons.first()));
    assert.equal(await s.locator('[aria-current]').getAttribute('aria-label'),'Accueil');
    const selected=await nativeButtons.evaluateAll(nodes=>nodes.map(button=>getComputedStyle(button,'::before').boxShadow!=='none'));
    assert.deepEqual(selected,await sigButtons.evaluateAll(nodes=>nodes.map(button=>button.hasAttribute('aria-current'))));
    const destinations=await page.evaluate(()=>{
      const destinations=[];
      signature.addEventListener('hass-action',e=>destinations.push(e.detail.config.tap_action.navigation_path));
      for(const button of signature.shadowRoot.querySelectorAll('.item'))button.click();
      return destinations;
    });
    assert.deepEqual(destinations,nav.sub_button.bottom.map(i=>i.tap_action.navigation_path));
  }
});

test('illustrated room typography, unit baseline and control grid match the published room', {skip}, async t=>{
  const page=await start(t);
  const room=example('room');
  room.signature_room.room_mode='illustrated';
  const buttons = room.sub_button.main.map(button => ({...button,background:'#368ACB'}));
  const [b,s]=await pair(page,room,{type:'custom:signature-room',room_mode:'illustrated',name:room.name,sub_buttons:buttons},['room']);
  const command=s.locator('.commands .sub').first();
  assert.equal(await css(command,'backgroundColor'),'rgba(0, 0, 0, 0)');
  assert.notEqual(await css(command.locator('.glyph'),'backgroundColor'),'rgba(0, 0, 0, 0)');
  await b.evaluate(host=>{
    const style=document.createElement('style');
    style.textContent='*,*::before,*::after{transition:none!important;animation:none!important}';
    host.shadowRoot.append(style);
  });
  const relativeBox = loc => loc.evaluate(el=>{
    const box=el.getBoundingClientRect();
    const card=el.getRootNode().host.getBoundingClientRect();
    return [box.x-card.x,box.y-card.y,box.width,box.height];
  });
  for (const width of [170,183,234]) {
    await page.evaluate(w=>document.querySelector('#cards').style.width=w+'px',width);
    await b.locator('.dp-room-value').waitFor();
    assert.equal(await height(s.locator('ha-card')),await height(b.locator('.bubble-container')));
    for (const [current,original] of [['.name','.bubble-name'],['.number','.dp-room-value'],['.unit','.dp-room-unit']]) {
      const actual=s.locator(current).first(), expected=b.locator(original);
      for (const prop of ['fontSize','fontWeight','letterSpacing','lineHeight'])
        assert.equal(await css(actual,prop),await css(expected,prop),current+' '+prop+' at '+width);
      assert.equal(await actual.textContent(),await expected.textContent());
    }
    // Both spans share the same inline formatting context, even when the responsive
    // value reaches its maximum size and the smaller unit shifts on its baseline.
    for (const [current,original] of [['.number','.dp-room-value'],['.unit','.dp-room-unit'],['.commands .sub','.room-control-1']]) {
      const actual=await relativeBox(s.locator(current).first()), expected=await relativeBox(b.locator(original));
      actual.forEach((v,i)=>assert.ok(Math.abs(v-expected[i])<=1,current+' at '+width+': '+actual+' / '+expected));
    }
    const divider=(loc,pseudo)=>loc.evaluate((el,pseudo)=>{
      const owner=el.getBoundingClientRect(),card=el.getRootNode().host.getBoundingClientRect(),style=getComputedStyle(el,pseudo);
      return [owner.x-card.x+el.clientLeft+parseFloat(style.left),parseFloat(style.width)];
    },pseudo);
    assert.deepEqual(await divider(s.locator('.footer'),'::before'),await divider(b.locator('.bubble-container'),'::after'));
  }
  await page.evaluate(()=>{
    const id='sensor.living_room_temperature';
    const states={...hass.states,[id]:{...hass.states[id],state:'unavailable'}};
    window.hass={...hass,states}; bubble.hass=signature.hass=hass;
  });
  const value=s.locator('.room-temperature .number');
  await page.waitForFunction(()=>signature.shadowRoot.querySelector('.text-reading'));
  await b.locator('ha-card[data-dp-room-temperature-text="yes"]').waitFor();
  assert.equal(await css(value,'fontSize'),await css(b.locator('.room-temperature'),'fontSize'));
  assert.equal(await value.textContent(),'unavailable');
  assert.equal(await s.locator('.room-temperature .unit').textContent(),'');
});

test('native Room and Panel preserve localized readings and reactive controls across the strip breakpoint', {skip}, async t=>{
  const page=await start(t);
  const room=example('room');
  let [b,s]=await pair(page,room,{type:'custom:signature-room',name:room.name,icon:room.icon,sub_buttons:room.sub_button.main},['room']);
  assert.equal(await height(s.locator('ha-card')),await height(b.locator('.bubble-container')));
  for(const key of ['temperature','humidity']){
    const normalized = loc=>loc.innerText().then(v=>v.replace(/\s/g,''));
    assert.equal(await normalized(s.locator('.room-'+key)),await normalized(b.locator('.room-'+key)));
  }
  assert.equal(await s.locator('.sub.active').count(),await b.locator('.room-control-1.background-on').count());
  await page.evaluate(()=>{const id='light.living_room';window.hass={...hass,states:{...hass.states,[id]:{...hass.states[id],state:'off'}}};bubble.hass=signature.hass=hass;});
  await page.waitForFunction(()=>bubble.card.querySelector('.room-control-1.background-off') && !signature.shadowRoot.querySelector('.sub.active'));

  for(const width of [380,720]){
    await page.evaluate(w=>document.querySelector('#cards').style.width=w+'px',width);
    const c=await page.evaluate(()=>window.panelConfig);
    [b,s]=await pair(page,c,{type:'custom:signature-panel',name:c.name,entity:c.entity,...c.signature_panel,sub_buttons:c.sub_button.main},['panel']);
    await page.waitForFunction(()=>signature.shadowRoot.querySelectorAll('.number').length===3 && bubble.card.getAttribute('data-dp-panel-count')==='3');
    assert.deepEqual(await s.locator('.number').allTextContents(),await b.locator('.dp-value').allTextContents());
    assert.deepEqual(await s.locator('.detail:visible').allTextContents(),await b.locator('.dp-panel-secondary:visible').allTextContents());
    assert.deepEqual(await s.locator('[role=switch]').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('aria-checked')==='true')),
      await b.locator('.bubble-sub-button').evaluateAll(nodes=>nodes.map(n=>n.classList.contains('background-on'))));
    const orientation=loc=>loc.evaluateAll(nodes=>{
      const a=nodes[0].getBoundingClientRect(),b=nodes[1].getBoundingClientRect();return Math.abs(b.x-a.x)>Math.abs(b.y-a.y)?'row':'column';
    });
    assert.equal(await orientation(s.locator('.number')),await orientation(b.locator('.dp-value')));
    const nativeHeight=await height(b.locator('.bubble-container')),heightAfter=await height(s.locator('ha-card'));
    assert.ok(Math.abs(heightAfter-nativeHeight)<=2,`Panel at ${width}px: ${heightAfter}px vs Bubble ${nativeHeight}px`);
  }
});

test('published Hue scene and irrigation history agree on palette, selection, filtered rows, durations and empty visibility', {skip}, async t=>{
  const page=await start(t);
  const basic={type:'custom:bubble-card',card_type:'button',button_type:'name',card_layout:'large'};
  const options={mode:'scene',palette:'#234567, #789abc, #123abc',status:'{"available":true,"selected":true}'};
  const scene={...basic,name:'Scène du salon',entity:'scene.test',signature_hue:options};
  let [b,s]=await pair(page,scene,{type:'custom:signature-hue',entity:scene.entity,name:scene.name,...options},['compact','hue']);
  assert.equal(await height(s.locator('.scene')),await height(b.locator('.bubble-container')));
  assert.equal(await s.locator('.scene').getAttribute('aria-pressed'),'true');
  assert.equal(await b.locator('.bubble-wrapper').evaluate(e=>getComputedStyle(e,'::after').opacity),'1');
  for(const [loc,pseudo] of [[s.locator('.scene'),null],[b.locator('.bubble-container'),'::before']]){
    const gradient=await loc.evaluate((e,p)=>getComputedStyle(e,p).backgroundImage,pseudo);
    assert.match(gradient,/rgb\(35, 69, 103\)/);assert.match(gradient,/rgb\(120, 154, 188\)/);
  }
  const config={calendar:'calendar.test',logging_entity:'switch.logging',stations:['Potager'],popup:'#watering'};
  await page.evaluate(()=>location.hash='#watering');
  for(const role of ['history','empty']){
    [b,s]=await pair(page,{...basic,entity:config.calendar,signature_compact:{multiline:true},signature_irrigation:{...config,role}},
      {type:'custom:signature-irrigation',role,...config},['compact','irrigation']);
    if(role==='history'){
      await s.locator('td').first().waitFor();await b.locator('td').first().waitFor();
      assert.deepEqual(await s.locator('td').allTextContents(),await b.locator('td').allTextContents());
      assert.equal(await s.locator('tr').count(),1);
      assert.equal(await s.locator('td').last().innerText(),'05:42');
    }else{
      await page.waitForFunction(()=>!bubble.getBoundingClientRect().height && signature.hidden);
    }
  }
});

test('inline Hue group follows the published popup lamp breakpoint and keeps the separate scene grid', {skip}, async t=>{
  const page=await start(t);
  await page.evaluate(code=>{
    const ref=document.createElement('div'),root=ref.attachShadow({mode:'open'});
    document.body.append(ref);
    const style=document.createElement('style');
    // Bubble's popup module modifies HA's existing grids through a CSS custom property.
    style.textContent='hui-grid-card{--grid-card-column-count:4}'+new Function('return `'+code+'`;')
      .call({config:{card_type:'pop-up',signature_hue:{mode:'popup'}}});
    root.append(style);
    const popup=document.createElement('div');popup.className='bubble-pop-up-container';
    popup.innerHTML='<div class="bubble-cards-container"><div class="card">Éclairage</div><div class="card"><hui-grid-card></hui-grid-card></div><div class="card">Scènes</div><div class="card"><hui-grid-card style="--grid-card-column-count:2"></hui-grid-card></div></div>';
    root.append(popup);window.popupReference=popup;
    const host=document.createElement('signature-hue');host.setConfig({type:'custom:signature-hue',mode:'popup',lights:['light.living_room'],scenes:['scene.test']});
    document.querySelector('#cards').append(host);host.hass=hass;window.groupCard=host;
  },moduleCode('hue'));
  await page.waitForFunction(()=>window.groupCard.shadowRoot.querySelector('.grid.scenes'));
  for(const width of [288,320,321,720]){
    const [ours,expected]=await page.evaluate(w=>{
      popupReference.style.width=w+'px';
      const root=groupCard.shadowRoot,group=root.querySelector('.group');
      group.style.boxSizing='content-box';group.style.width=w+'px';
      return [[...root.querySelectorAll('.grid')].map(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length),
        [...popupReference.querySelectorAll('hui-grid-card')].map(e=>Number(getComputedStyle(e).getPropertyValue('--grid-card-column-count')))];
    },width);
    assert.deepEqual(ours,expected,'grid columns at '+width+'px');
  }
});
