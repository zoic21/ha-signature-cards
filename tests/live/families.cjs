// Run only against the isolated dashboard and entities described in README.md.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const signatureCards = ':is(' + [
  'compact','square','room','panel','activities','header','navigation','weather','wind-rose','flow',
  'energy-balance','daily-history','hue','irrigation',
].map(kind => 'signature-' + kind).join(',') + ')';
const crypto = require('node:crypto');
const { chromium } = require('playwright');
const { validateEditor } = require('./families-editor.cjs');

const base = new URL(process.env.HA_URL || 'http://127.0.0.1:8123').origin;
const secret = process.env.HA_TOKEN;
const pin = process.env.QA_PIN;
if (!secret || !/^\d+$/.test(pin || '')) throw Error('Provide HA_TOKEN and QA_PIN for the test instance.');
const output = process.env.QA_OUTPUT || '';
const report = { views: {}, checks: [], pageErrors: [], failedWebSockets: [] };
const results = {};
const viewPath = '/signature-families/';
const norm = value => String(value).replace(/[\s\u00a0\u202f]+/g, ' ').trim();

async function poll(read, predicate, label, timeout = 10000) {
  const end = Date.now() + timeout;
  let value;
  do {
    value = await read();
    if (predicate(value)) return value;
    await new Promise(resolve => setTimeout(resolve, 120));
  } while (Date.now() < end);
  throw Error(label + ' did not reach its expected value, observed ' + JSON.stringify(value).slice(0, 230));
}
async function live() {
  const browser = await chromium.launch({
    ...(process.env.CHROMIUM ? {executablePath:process.env.CHROMIUM} : {}),
    args: ['--disable-dev-shm-usage','--no-sandbox',...(process.env.QA_SINGLE_PROCESS ? ['--no-zygote','--single-process'] : [])]
  });
  const page = await browser.newPage({ viewport:{width:1024,height:768}, colorScheme:'dark' });
  page.setDefaultTimeout(7500);
  await page.addInitScript(({token, url}) => {
    localStorage.setItem('hassTokens', JSON.stringify({access_token:token, token_type:'Bearer', hassUrl:url,
      clientId:url+'/', expires:Date.now()+3600000, expires_in:3600}));
    localStorage.setItem('dockedSidebar','"always_hidden"');
    localStorage.setItem('selectedLanguage','"fr"');
  }, {token:secret,url:base});
  page.on('pageerror', e => report.pageErrors.push(e.message.slice(0,180)));
  page.on('websocket', ws => {
    const ids = new Map();
    ws.on('framesent', f => {try { const x=JSON.parse(f.payload); if(x.id) ids.set(x.id,x.type); } catch {} });
    ws.on('framereceived', f => {try {const x=JSON.parse(f.payload);
      if(x.success===false) report.failedWebSockets.push({type:ids.get(x.id),code:x.error?.code});} catch {}});
  });
  const goto = async view => {
    await page.goto(base+viewPath+view);
    await page.locator(view.includes('bubble') ? 'bubble-card' : signatureCards).first().waitFor({state:'attached'});
    await poll(() => page.evaluate(() => document.querySelector('home-assistant')?.hass?.states?.['sensor.qa_power']?.state),
      n => Number.isFinite(Number(n)), 'HA test entity');
    assert.equal(await page.locator('hui-error-card').count(),0);
  };
  const state = id => page.evaluate(id=>document.querySelector('home-assistant').hass.states[id]?.state,id);
  const service = (domain, name, data) => page.evaluate(async ([domain,name,data]) =>
    { await document.querySelector('home-assistant').hass.callService(domain,name,data); }, [domain,name,data]);
  const waitState = (id, value) => poll(() => state(id), s => s===value, id);
  const photo = async name => { if(output){const view=page.viewportSize();await page.mouse.move(view.width-2,view.height-2);await page.screenshot({path:path.join(output,name+'.png')});} };
  const check = async (label, run) => {
    if(process.env.QA_CHECK && !new RegExp(process.env.QA_CHECK,'i').test(label)) return;
    try {const evidence = await run(); report.checks.push({label,pass:true,...(evidence ? {evidence} : {})}); console.log('PASS',label);}
    catch(e){ report.checks.push({label,pass:false,error:e.message.split('\n')[0].slice(0,230)}); console.log('FAIL',label,e.message.split('\n')[0]); }
  };
  const getCards = kind => page.locator(kind==='bubble'?'bubble-card':signatureCards);
  const snapshot = kind => getCards(kind).evaluateAll(els => els.map(el => {
    const host=el.shadowRoot.querySelector('ha-card'), r=host?.getBoundingClientRect();
    return {text:(r?.width && r?.height ? host.innerText : '').replace(/\s+/g,' ').trim() || '',width:Math.round(r?.width||0),height:Math.round(r?.height||0)};
  }));
  try {
    if(output) fs.mkdirSync(output,{recursive:true});
    await goto('maison');
    report.haVersion=await page.evaluate(()=>document.querySelector('home-assistant').hass.config.version);
    report.browser=browser.version();
    const res=await page.request.get(base+(process.env.QA_SIGNATURE_RESOURCE||'/local/signature.js'));
    assert.equal(res.status(),200);
    report.bundleSHA256=crypto.createHash('sha256').update(await res.body()).digest('hex');
    await check('Maison 1024 × 768 et navigation dans la popup Bubble',async()=>{
      await page.locator('.sw-forecast,.sw-day,.sw-item').first().waitFor({state:'attached',timeout:1500}).catch(()=>{});
      await page.locator('.sf-value:visible').first().waitFor();
      const bounds=await page.locator(signatureCards).evaluateAll(cards=>{
        const by=layout=>cards.find(el=>el._config?.layout===layout);
        const box=el=>{const r=el.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,b:r.bottom};};
        const footer=box(by('navigation').shadowRoot.querySelector('ha-card'));
        const visible=cards.filter(el=>el!==by('navigation') && el.getBoundingClientRect().height>0);
        const scroll=[];
        for(let el=by('activities');el;el=el.parentElement||el.getRootNode()?.host){
          if(el.nodeType===1 && /auto|scroll/.test(getComputedStyle(el).overflowY)) scroll.push({element:el.localName,height:el.clientHeight,scrollHeight:el.scrollHeight});
        }
        scroll.push({element:'document',height:document.documentElement.clientHeight,scrollHeight:document.documentElement.scrollHeight});
        return {activities:box(by('activities')),weather:box(by('weather')),footer,lastBottom:Math.max(...visible.map(el=>box(el).b)),scroll};
      });
      report.views.tablet=bounds;
      assert.ok(bounds.activities.h<=56);assert.ok(bounds.lastBottom<=bounds.footer.y);
      assert.ok(bounds.footer.b<=768 && bounds.footer.h>=44);
      assert.ok(bounds.scroll.every(el=>el.scrollHeight<=el.height+1));
      await page.mouse.move(400,370);await page.mouse.wheel(0,800);await page.waitForTimeout(300);
      assert.ok(Math.abs((await page.locator('.rail').first().evaluate(el=>el.getRootNode().host.getBoundingClientRect().y))-bounds.activities.y)<1);
      await photo('maison-signature-ipad');
      const nav=page.locator('.structure-nav');
      assert.equal(await nav.locator('[aria-current]').count(),1);
      await nav.getByRole('button',{name:'Activités'}).click();
      await poll(()=>page.url(),v=>v.endsWith('#activites'),'Popup route');
      await page.locator('bubble-card .bubble-pop-up-container:visible').first().waitFor();
      await poll(()=>page.locator('bubble-card').evaluateAll(cards=>cards.filter(x=>x.config?.card_type==='media-player' && x.getBoundingClientRect().height>0).length),v=>v>=3,'Three native popup players');
      await photo('popup-bubble');
      return bounds;
    });
    await check('Carrousel, pause et reprise du lecteur simulé via les services HA',async()=>{
      await goto('maison');
      const row=page.locator('signature-activities .command[data-mode="play_pause"]');
      await service('input_select','select_option',{entity_id:'input_select.lab_stream_state',option:'playing'});
      await waitState('media_player.lab_stream','playing');await row.click();await waitState('media_player.lab_stream','paused');
      await row.click();await waitState('media_player.lab_stream','playing');
    });
    await check('Vue Maison Bubble 1024 × 768',async()=>{
      await goto('maison-bubble');await page.locator('.sf-value').first().waitFor();
      await photo('maison-bubble-ipad');
      const history=await snapshot('bubble');assert.ok(history.some(item=>item.text.includes('Maison')));report.views.bubbleTablet=history;
    });
    for(const kind of ['signature','bubble']){
      await check(kind+' · données, calendrier et valeurs Recorder',async()=>{
        await goto(kind);
        const cards=getCards(kind);
        await poll(()=>cards.nth(4).locator('ha-card').innerText(),s=>s.includes('60'),'Répartition du jour');
        await poll(()=>cards.nth(8).locator('ha-card').innerText(),s=>s.includes('07:00'),'Départ Potager');
        await poll(()=>cards.nth(9).locator('ha-card').innerText(),s=>s.includes('12:00'),'Durée historique');
        const snap=await snapshot(kind);results[kind]=snap; report.views[kind]=snap;
        assert.match(snap[0].text,/21[,.]3/);assert.match(snap[1].text,/320/);assert.match(snap[2].text,/Dominant/);
        assert.equal(await cards.nth(3).locator('.sf-value:visible').count(),6);
        assert.equal(await cards.nth(4).locator('.seb-segment:visible').count(),2);
        assert.match(snap[5].text,/13°/);await photo('familles-'+kind);return snap.slice(0,6);
      });
      await check(kind+' · actions de pièce, météo et arrosage',async()=>{
        await goto(kind);
        const cards=getCards(kind);
        await service('input_boolean','turn_on',{entity_id:'input_boolean.qa_light'});await waitState('light.qa_hue','on');
        await cards.nth(0).locator(kind==='signature'?'[data-pin-index="1"]':'.room-control-1').first().click();await waitState('light.qa_hue','off');
        await cards.nth(0).locator(kind==='signature'?'[data-pin-index="1"]':'.room-control-1').first().click();await waitState('light.qa_hue','on');
        const weather=cards.nth(5);await weather.locator('.sw-tab').filter({hasText:'Heures'}).click();
        await poll(()=>weather.locator('ha-card').innerText(),s=>s.includes('13°')&&!s.includes('14°'),'Prévisions horaires');
        await service('input_boolean','turn_off',{entity_id:'input_boolean.qa_water_monday'});await waitState('input_boolean.qa_water_monday','off');
        const day=cards.nth(10).locator(kind==='signature'?'[data-pin-index="1"]':'.irrigation-weekday').first();
        await day.scrollIntoViewIfNeeded();await page.waitForTimeout(500);await day.click(); await waitState('input_boolean.qa_water_monday','on');
        await day.scrollIntoViewIfNeeded();await page.waitForTimeout(500);await day.click(); await waitState('input_boolean.qa_water_monday','off');
      });
      await check(kind+' · PIN annulé, erroné puis correct et unique',async()=>{
        await goto(kind);
        const endpoint='input_boolean.qa_pin'; await service('input_boolean','turn_off',{entity_id:endpoint}); await waitState(endpoint,'off');
        const cmd=getCards(kind).nth(11).locator(kind==='signature'?'.main':'.bubble-main-icon-container').first();
        const dialog=page.locator('dialog.signature-pin-dialog:visible');
        if(kind==='bubble') await poll(()=>getCards(kind).nth(11).evaluate(el=>Boolean(el._signaturePinRuntime && !el.initialLoad)),Boolean,'Bubble PIN runtime');
        await cmd.scrollIntoViewIfNeeded();await page.waitForTimeout(500);
        await cmd.click();await dialog.waitFor();assert.equal(await state(endpoint),'off');
        await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});assert.equal(await state(endpoint),'off');
        await page.waitForTimeout(500);await cmd.click();await dialog.waitFor();await page.keyboard.type(pin+'0');await page.keyboard.press('Enter');
        await dialog.locator('[role="alert"]:visible').waitFor();assert.equal(await state(endpoint),'off');
        await page.keyboard.type(pin);await page.keyboard.press('Enter');await waitState(endpoint,'on');await dialog.waitFor({state:'detached'});
      });
      await check(kind+' · un événement du bus, une incrémentation',async()=>{
        await goto(kind);const before=Number(await state('counter.qa_reactions'));
        await page.evaluate(async()=>{await document.querySelector('home-assistant').hass.callApi('POST','events/signature_qa_reaction',{});});
        await waitState('counter.qa_reactions',String(before+1));await page.waitForTimeout(300);
        assert.equal(Number(await state('counter.qa_reactions')),before+1);
      });
      await check(kind+' · inversion de la puissance et des flèches du réseau',async()=>{
        await goto(kind);
        const flow=getCards(kind).nth(3);
        const edge=flow.locator('.sf-edge').nth(1);
        const reading=flow.locator('.sf-slot-2 .sf-value');
        await service('input_number','set_value',{entity_id:'input_number.qa_flow',value:320});
        await poll(()=>reading.textContent(),s=>s.includes('-178'),'Export réseau');
        try {
          const direction=await edge.getAttribute('data-direction');
          assert.ok(Math.abs(Number(direction))===1);
          await service('input_number','set_value',{entity_id:'input_number.qa_flow',value:-320});
          await poll(()=>reading.textContent(),s=>s.includes('178')&&!s.includes('-'),'Import réseau');
          await poll(()=>edge.getAttribute('data-direction'),v=>Number(v)===-Number(direction),'Inversion des flèches');
        }finally{await service('input_number','set_value',{entity_id:'input_number.qa_flow',value:320});}
      });
      await check(kind+' · activation d’une scène et commandes d’animation',async()=>{
        await goto(kind+'-modes');
        const cards=getCards(kind),scene=cards.nth(2),animation=cards.nth(3);
        await service('input_boolean','turn_off',{entity_id:'input_boolean.qa_light'});await waitState('light.qa_hue','off');
        const select=scene.locator(kind==='signature'?'.hue-tile.scene':'.bubble-button-card-container').first();
        await select.scrollIntoViewIfNeeded();await page.waitForTimeout(500);await select.click();
        await waitState('light.qa_hue','on');
        await service('input_boolean','turn_off',{entity_id:'input_boolean.qa_reaction'});await waitState('input_boolean.qa_reaction','off');
        for(const [index,expected] of [[1,'on'],[2,'off']]){
          const control=animation.locator(kind==='signature'?'[data-pin-index="'+index+'"]':'.bubble-sub-button-'+index).first();
          await control.scrollIntoViewIfNeeded();await page.waitForTimeout(500);await control.click();
          await waitState('input_boolean.qa_reaction',expected);
        }
      });
      await check(kind+' · présentations météo, Hue, panneaux et pièce illustrée',async()=>{
        await goto(kind+'-modes'); const cards=getCards(kind);
        const snap=await poll(()=>snapshot(kind),rows=>rows.length===9&&rows[1]?.text.includes('13°'),'Galerie de modes');
        assert.equal(await cards.nth(0).locator('.sw-canvas[data-layout="ranges"]').count(),1);
        assert.equal(await cards.nth(1).locator('.sw-canvas[data-layout="ribbon"]').count(),1);
        assert.ok(snap[2].text.includes('Hue scene'));assert.ok(snap[4].text.includes('Hue popup'));
        const reading = kind === 'signature' ? '.heading .value' : '.bubble-state';
        snap[6].readingTop = await cards.nth(6).locator(reading).evaluate(element => {
          const card = element.getRootNode().querySelector('ha-card');
          return Math.round(element.getBoundingClientRect().top - card.getBoundingClientRect().top);
        });
        report.views[kind+'Modes']=snap;await photo('presentations-'+kind);
      });
    }
    await check('Parité des mesures affichées par les deux implémentations',()=>{
      assert.ok(results.signature && results.bubble);
      for(const index of [0,1,3,4,5,8,9]){
        const normalize=text=>norm(text).replace(/(\d)\s+(?=[°%])/g,'$1').replace(/^Potager /,'').replace(/^(QA Forecast|Météo) /,'');
        assert.equal(normalize(results.signature[index].text),normalize(results.bubble[index].text),'fixture index '+index);
      }
      for (const [index,role] of [[7,'Luminosité Hue'],[8,'Prochain arrosage'],[10,'Jours d’arrosage']]) {
        assert.equal(results.signature[index].height,results.bubble[index].height,role);
      }
      assert.equal(report.views.signatureModes[6].height,report.views.bubbleModes[6].height,'Panneau avec titre');
      assert.equal(report.views.signatureModes[6].readingTop,report.views.bubbleModes[6].readingTop,'Position de la valeur du panneau');
    });
    await check('Alert Manager sur une mesure de pièce et une source du schéma de flux', async()=>{
      await goto('signature');const cards=getCards('signature');
      const setAlerts=async records=>page.evaluate(async records=>{
        const hass=document.querySelector('home-assistant').hass;
        await hass.callApi('POST','states/sensor.qa_alert_active',{state:String(records.length),attributes:{
          friendly_name:'Alertes synthétiques QA', alerts_revision:Date.now(),alerts:records}});
      },records);
      await setAlerts([]);
      try{
        await setAlerts([{id:'rule:qa_humidity',entity_id:'sensor.lab_humidity'},{id:'rule:qa_network',entity_id:'sensor.qa_network'}]);
        for(const index of [0,3]) await cards.nth(index).locator('.signature-alert-badge:visible').first().waitFor();
        await photo('badges-alertes');
        await setAlerts([]);
        for(const index of [0,3]) await cards.nth(index).locator('.signature-alert-badge').first().waitFor({state:'detached'});
      }finally{await setAlerts([]);}
      return {integration:'synthetic state contract on real HA',entities:['sensor.lab_humidity','sensor.qa_network']};
    });
    await check('Luminosité native, écriture de service et retour d’état',async()=>{
      await goto('signature');
      const slider=getCards('signature').nth(7).locator('input[type="range"]');
      await slider.focus();await slider.press('Home');await waitState('light.qa_hue','off');
      await slider.press('End');
      await waitState('light.qa_hue','on');
      await poll(()=>state('input_number.qa_brightness'),v=>Number(v)===255,'Brightness 100%');
      await service('light','turn_on',{entity_id:'light.qa_hue',brightness:128});
    });
    for(const [name,width,height] of [['mobile',390,844],['desktop',1440,900]]){
      await check('Carrousel '+name,async()=>{
        await page.setViewportSize({width,height});await goto('maison');
        const rail=page.locator('.rail').first();await rail.waitFor();
        const rect=await rail.evaluate(el=>({width:el.clientWidth,scrollWidth:el.scrollWidth,height:el.getBoundingClientRect().height,count:el.children.length}));
        assert.ok(rect.count>=3 && rect.height<=56 && rect.width<=width);
        if(name==='mobile'){assert.ok(rect.scrollWidth>rect.width);await rail.evaluate(el=>el.scrollTo(el.scrollWidth,0));await poll(()=>rail.evaluate(el=>el.scrollLeft),n=>n>0,'Défilement horizontal');}
        await photo('maison-'+name); report.views[name]=rect;return rect;
      });
    }
    await check('iPad paysage tactile 1024 × 768 et accès au popup au toucher',async()=>{
      await page.setViewportSize({width:1024,height:768});
      const session=await page.context().newCDPSession(page);
      try {
        await session.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});await goto('maison');
        await page.locator('.rail').waitFor();
        const measure=()=>page.locator(signatureCards).evaluateAll(cards=>{
          const host=layout=>cards.find(el=>el._config?.layout===layout);
          const nav=host('navigation'), footer=nav.shadowRoot.querySelector('ha-card').getBoundingClientRect();
          return {touch:navigator.maxTouchPoints,coarse:matchMedia('(pointer:coarse)').matches,
            scrollHeight:document.documentElement.scrollHeight,
            lastBottom:Math.max(...cards.filter(el=>el!==nav).map(el=>el.getBoundingClientRect().bottom)),
            footerTop:footer.top,footerBottom:footer.bottom,railHeight:host('activities').getBoundingClientRect().height};
        });
        const bounds=await poll(measure,b=>b.footerTop>600 && b.railHeight>0,'Tablette tactile');
        assert.equal(bounds.coarse,true);assert.ok(bounds.touch>0);assert.equal(bounds.scrollHeight,768);
        assert.ok(bounds.lastBottom<=bounds.footerTop && bounds.footerBottom<=768);assert.equal(bounds.railHeight,52);
        report.views.touchTablet=bounds;await photo('maison-signature-ipad-tactile');
        const target=await page.locator('.structure-nav').getByRole('button',{name:'Activités'}).boundingBox();
        await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:target.x+target.width/2,y:target.y+target.height/2}]});
        await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
        await poll(()=>page.url(),v=>v.endsWith('#activites'),'Ouverture tactile de la popup');
        await page.locator('bubble-card .bubble-pop-up-container:visible').first().waitFor();
        return bounds;
      }finally{await session.send('Emulation.setTouchEmulationEnabled',{enabled:false});await session.detach();}
    });
    await check('Éditeur Lovelace, familles, préréglages, 6 emplacements, PIN et réactions',async()=>{
      await page.setViewportSize({width:1280,height:900});return validateEditor(page,base,photo);
    });
  } finally { await browser.close();if(output) fs.writeFileSync(path.join(output,'resultats.json'),JSON.stringify(report,null,2)+'\n'); }
  if(report.checks.some(c=>!c.pass) || report.pageErrors.length) process.exitCode=1;
}
live().catch(error=>{console.error(error.message);process.exitCode=1;});
