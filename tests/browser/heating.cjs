const assert = require('node:assert/strict');
const path = require('node:path');
const {test} = require('node:test');
const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const fixture = source && require(path.resolve(source,'styles/test/browser.cjs')).fixture;
const loadBundle = require('../helpers/load-bundle.cjs');

async function dashboard(t,admin=true) {
  const page = await fixture(t,{prepare:null,viewport:{width:980,height:850},hasTouch:true,timezoneId:'America/New_York'});
  page.setDefaultTimeout(4000);
  await page.clock.setFixedTime(new Date('2026-12-07T23:30:00Z'));
  await page.setContent('<!doctype html><style>body{margin:0}ha-icon{display:inline-block}</style><main></main>');
  await loadBundle(page);
  await page.evaluate(admin => {
    const plan = window.plan = {id:'office_id',name:'Office',monday:[],tuesday:[
      {from:'00:00',to:'24:00',data:{target:'idle',other:'keep'}}],wednesday:[],thursday:[],friday:[],saturday:[],sunday:[]};
    const items = [{entity:'climate.office',name:'Bureau',schedule_entity:'schedule.office',
      profiles_entity:'input_text.profiles',order_entity:'input_text.order',
      resume_action:{action:'perform-action',perform_action:'script.resume'}},
      {entity:'climate.second',name:'Chambre principale'}];
    const states = {
      'climate.office':{state:'heat',attributes:{temperature:20.5,current_temperature:19.1,
        min_temp:5,max_temp:26,target_temp_step:.5,hvac_action:'heating'}},
      'climate.second':{state:'unavailable',attributes:{temperature:19}},
      'input_text.order':{state:JSON.stringify({order:'heat;20.5',profile:'home',source:'override',entity:'switch.any'})},
      'switch.any':{state:'on',attributes:{friendly_name:'Lampe de travail'}},
      'input_text.profiles':{state:JSON.stringify({home:20.5,idle:18.5,night:17,away:16,humidite:19,vacances:16,avance_h:2}),attributes:{max:100}},
      'schedule.office':{state:'on',attributes:{editable:true,target:'idle'}},
    };
    const calls = window.calls = [];
    document.addEventListener('hass-action',e => calls.push(e.detail));
    const card = window.card = document.createElement('signature-heating');
    card.setConfig({type:'custom:signature-heating',items});
    card.hass = {user:{is_admin:admin,id:'u'},connection:{},config:{time_zone:'Europe/Paris'},states,language:'fr',
      async callWS(msg) {
        calls.push(msg);
        if (msg.type === 'call_service') return {response:{'schedule.office':structuredClone(plan)}};
        if (msg.type === 'config/entity_registry/get') return {platform:'schedule',unique_id:plan.id,entity_id:'schedule.office'};
        if (msg.type === 'schedule/list') return [structuredClone(plan)];
        if (msg.type === 'schedule/update') {
          const {schedule_id,type,...changes} = msg;
          Object.assign(plan,changes);
          return structuredClone(plan);
        }
        throw Error('Unexpected request');
      },
      async callService(domain,service,data) { calls.push({domain,service,data}); }
    };
    document.querySelector('main').append(card);
  },admin);
  await page.locator('.current .segment').first().waitFor();
  return page;
}

test('the header counts rooms heating and the clock stays on the scale above the bars',{skip:!source},async t => {
  const page = await dashboard(t);
  const status = page.locator('.header .title .caption');
  assert.equal(await status.innerText(),'1 pièce en chauffe sur 2');
  assert.equal(await page.locator('.current .now').innerText(),'00:30');
  assert.equal(await page.locator('.legend').innerText(),'Éco');
  await page.evaluate(()=>{
    const second = {state:'heat',attributes:{temperature:19,hvac_action:'heating'}};
    card.hass = {...card.hass,states:{...card.hass.states,'climate.second':second}};
  });
  assert.equal(await status.innerText(),'2 pièces en chauffe sur 2');
  await page.setViewportSize({width:320,height:680});
  assert.ok(await page.locator('.legend').isHidden());
  await page.locator('[data-key=tab1]').click();
  assert.equal(await status.innerText(),'2 pièces en chauffe sur 2');
  assert.equal(await page.locator('.legend').innerText(),'Éco');
  await page.locator('[data-key=tab2]').click();
  assert.equal(await status.innerText(),'2 pièces en chauffe sur 2');
});

test('every part of a setpoint row opens the native thermostat, independently of planning',{skip:!source},async t => {
  const page = await dashboard(t,false);
  const row = page.locator('[data-key=room0]');
  assert.match(await row.innerText(),/Lampe de travail/);
  assert.match(await row.innerText(),/Prévu · 18,5°/);
  assert.equal(await page.locator('.flame').count(),1);
  assert.equal(await row.getAttribute('aria-haspopup'),'dialog');
  await page.evaluate(()=>{calls.length=0;});
  const areas = ['.identity','.measured','.target','.badge','.segment'];
  for (const area of areas) await row.locator(area).click();
  await row.press('Enter');
  await page.setViewportSize({width:320,height:660});
  await page.locator('[data-key=room1]').tap();
  const more = entity => ({action:'tap',config:{entity,tap_action:{action:'more-info'}}});
  assert.deepEqual(await page.evaluate(()=>calls),[
    ...Array(areas.length+1).fill(more('climate.office')),more('climate.second'),
  ]);
  assert.equal(await page.locator('.editor,.apply,dialog,.resume').count(),0);
});

test('the flame leaves every setpoint centered under its heading on desktop and mobile',{skip:!source},async t => {
  const page = await dashboard(t);
  await page.evaluate(() => {
    // Give the icon stub the same footprint as Home Assistant's ha-icon.
    const style = document.createElement('style');
    style.textContent = 'ha-icon { width:var(--mdc-icon-size); height:var(--mdc-icon-size) }';
    card.shadowRoot.append(style);
    const second = {state:'heat',attributes:{temperature:19,hvac_action:'idle'}};
    card.hass = {...card.hass,states:{...card.hass.states,'climate.second':second}};
  });
  const positions = () => page.evaluate(() => {
    const root = card.shadowRoot;
    const {x,width} = root.querySelector('.current.headings .number + .number').getBoundingClientRect();
    return [...root.querySelectorAll('.current .target')].map(cell => {
      const range = document.createRange();
      range.selectNodeContents(cell.firstChild);
      const digits = range.getBoundingClientRect();
      const flame = cell.querySelector('.flame')?.getBoundingClientRect();
      const next = cell.parentElement.querySelector('.reason').getBoundingClientRect();
      const limit = next.left > digits.left ? next.left : cell.parentElement.querySelector(':scope > ha-icon').getBoundingClientRect().left;
      return {
        offset:digits.x+digits.width/2-(x+width/2),
        fits:!flame || (flame.width>0 && flame.left>=digits.right && flame.right<=limit),
      };
    });
  });
  for (const width of [980,700,500,390,320]) {
    await page.setViewportSize({width,height:720});
    for (const {offset,fits} of await positions()) {
      assert.ok(Math.abs(offset)<1,width+'px, offset '+offset);
      assert.ok(fits,width+'px, flame overlaps a neighbour');
    }
  }
  assert.equal(await page.locator('.flame').getAttribute('aria-label'),'En chauffe');
  await page.locator('.flame').tap();
  assert.equal(await page.evaluate(()=>calls.at(-1).config.entity),'climate.office');
});

test('Mesure shows only measured relative humidity below the temperature and follows live updates',{skip:!source},async t => {
  const page = await dashboard(t,false);
  const cell = page.locator('[data-key=room0] .measured');
  const humidity = cell.locator('.humidity');
  const update = (value,state='heat') => page.evaluate(([value,state])=>{
    const climate = card.hass.states['climate.office'];
    const attributes = {...climate.attributes,current_humidity:value,humidity:70};
    card.hass = {...card.hass,states:{...card.hass.states,'climate.office':{state,attributes}}};
  },[value,state]);
  assert.equal(await page.locator('.current.headings .number').first().innerText(),'Mesure');
  assert.equal(await cell.innerText(),'19,1°');
  await update(57);
  assert.match(await cell.innerText(),/^19,1°\n57\s%$/);
  for (const width of [980,320]) {
    await page.setViewportSize({width,height:720});
    assert.ok(await humidity.evaluate(el=>{
      const style = getComputedStyle(el), parent = getComputedStyle(el.parentElement);
      return style.display==='block' && parseFloat(style.fontSize)<parseFloat(parent.fontSize)
        && style.color!==parent.color && el.scrollWidth<=el.clientWidth;
    }));
  }
  await humidity.tap();
  assert.deepEqual(await page.evaluate(()=>calls.at(-1).config),{entity:'climate.office',tap_action:{action:'more-info'}});
  await update('52.5');
  assert.match(await humidity.innerText(),/^52,5\s%$/);
  for (const value of [0,100]) {
    await update(value);
    assert.equal(await humidity.innerText(),value+' %');
  }
  for (const value of [null,'','unknown','unavailable',-1,101]) {
    await update(value);
    assert.equal(await cell.innerText(),'19,1°');
  }
  await update(60,'unavailable');
  assert.equal(await cell.innerText(),'—');
  assert.equal(await page.evaluate(()=>calls.filter(c=>c.service==='get_schedule').length),1);
});

test('manual resume stays separate from the thermostat and does not open more-info',{skip:!source},async t => {
  const page = await dashboard(t,false);
  await page.setViewportSize({width:320,height:660});
  await page.evaluate(() => {
    card.hass={...card.hass,states:{...card.hass.states,'input_text.order':{state:'{"order":"heat;20.5","manual":true}'}}};
  });
  await page.locator('[data-key=room0] .badge').tap();
  await page.getByRole('button',{name:'Reprendre Auto · Bureau'}).tap();
  assert.deepEqual(await page.evaluate(()=>calls.filter(c=>c.action).map(c=>c.config.tap_action)),[
    {action:'more-info'},{action:'perform-action',perform_action:'script.resume'},
  ]);
  assert.equal(await page.evaluate(() => calls.filter(c => c.service==='get_schedule').length),1);
  assert.ok(await page.locator('ha-card').evaluate(el=>el.scrollWidth<=el.clientWidth));
});

test('the card PIN also protects the native thermostat dialog',{skip:!source},async t => {
  const page = await dashboard(t);
  await page.evaluate(() => {
    card.setConfig({type:'custom:signature-heating',items:[{entity:'climate.office'}],pin:{code:'1234'}});
    calls.length=0;
  });
  await page.locator('[data-key=room0]').tap();
  const input = page.getByRole('dialog',{name:'Code requis'}).locator('input');
  await input.waitFor();
  assert.deepEqual(await page.evaluate(()=>calls),[]);
  await input.pressSequentially('1234');
  await input.press('Enter');
  assert.deepEqual(await page.evaluate(()=>calls),[
    {action:'tap',config:{entity:'climate.office',tap_action:{action:'more-info'}}},
  ]);
});

test('the requested profile keeps its color and only the clock disappears on confirmation',{skip:!source},async t => {
  const page = await dashboard(t);
  const row = page.locator('[data-key=room0]');
  const badge = row.locator('.badge');
  const clock = badge.getByRole('img',{name:'En attente de confirmation du thermostat'});
  const update = (pending,temperature) => page.evaluate(({pending,temperature})=>{
    const h = card.hass;
    const climate = h.states['climate.office'];
    const order = {order:'heat;19',source:'schedule',profile:'night',pending};
    card.hass = {...h,states:{...h.states,'input_text.order':{state:JSON.stringify(order)},
      'climate.office':{...climate,attributes:{...climate.attributes,temperature}}}};
  },{pending,temperature});
  const color = () => badge.evaluate(el=>getComputedStyle(el).backgroundColor);
  await update(true,20.5);
  assert.equal(await badge.innerText(),'Nuit');
  assert.equal(await badge.getAttribute('data-tone'),'night');
  assert.equal(await row.locator('.target').innerText(),'20,5°');
  assert.equal(await page.locator('.resume').count(),0);
  assert.equal(await clock.locator('ha-icon').evaluate(el=>el.icon),'mdi:clock-outline');
  const pendingColor = await color();
  await page.setViewportSize({width:320,height:680});
  await update(true,19);
  assert.equal(await clock.count(),1);
  const target = await row.locator('.target').boundingBox();
  const chip = await badge.boundingBox();
  const icon = await clock.boundingBox();
  assert.ok(icon.width > 0 && icon.x > chip.x && icon.x + icon.width <= chip.x + chip.width);
  await update(false,19);
  assert.equal(await badge.innerText(),'Nuit');
  assert.equal(await color(),pendingColor);
  assert.equal(await badge.locator('.confirmation').count(),0);
  assert.equal((await row.locator('.target').boundingBox()).x,target.x);
  assert.equal(await page.evaluate(()=>calls.length),1);
});

test('named rules follow the real setpoint in both badges, including changes at the same temperature',{skip:!source},async t => {
  const page = await dashboard(t,false);
  const update = data => page.evaluate(data => {
    const order = {order:'heat;20.5',source:'rule',profile:'fixed',rule:'Séchage du linge',...data};
    card.hass={...card.hass,states:{...card.hass.states,'input_text.order':{state:JSON.stringify(order)}}};
  },data);
  await update({});
  const badge = page.locator('[data-key=room0] .badge');
  assert.equal(await badge.innerText(),'Séchage du linge');
  assert.equal(await badge.getAttribute('data-tone'),'fixed');
  await update({pending:true});
  assert.equal(await badge.innerText(),'Séchage du linge');
  assert.equal(await badge.locator('.confirmation').count(),1);
  await page.locator('[data-key=tab1]').click();
  await page.locator('button.program').first().click();
  const origin = page.locator('dialog .title .origin');
  assert.equal(await origin.innerText(),'Séchage du linge');
  assert.equal(await origin.getAttribute('data-tone'),'fixed');
  assert.equal(await origin.locator('.confirmation').count(),1);
  await update({pending:false});
  assert.equal(await origin.innerText(),'Séchage du linge');
  assert.equal(await origin.locator('.confirmation').count(),0);
  await update({rule:'Télétravail',profile:'home'});
  assert.equal(await origin.innerText(),'Télétravail');
  assert.equal(await origin.getAttribute('data-tone'),'home');
  assert.match(await page.locator('dialog .summary').innerText(),/Éco · 18,5/);
  await update({pending:true});
  assert.equal(await origin.innerText(),'Séchage du linge');
  assert.equal(await origin.locator('.confirmation').count(),1);
  await update({manual:true});
  assert.equal(await origin.innerText(),'Réglage manuel');
  assert.equal(await origin.locator('.confirmation').count(),0);
  await page.locator('dialog .close').click();
  await page.locator('[data-key=tab2]').click();
  assert.doesNotMatch(await page.locator('.matrix.headings').innerText(),/Humidité/);
  assert.equal(await page.locator('.profile-picker option').count(),6);
  assert.equal(await page.locator('.profile-picker option[value=humidite]').count(),0);
});

test('profile headings and values follow the same palette and mobile selection',{skip:!source},async t => {
  const page = await dashboard(t);
  await page.locator('[data-key=tab2]').click();
  const labels = page.locator('.matrix.headings .number:visible');
  const values = page.locator('[data-key=profiles0] .number:visible');
  const keys = ['home','idle','night','away','vacances','avance_h'];
  const colors = () => values.evaluateAll(cells => cells.map(c => getComputedStyle(c).color));
  assert.deepEqual(await labels.evaluateAll(cells => cells.map(c => c.querySelector('ha-icon').icon)),
    ['mdi:home-outline','mdi:leaf','mdi:weather-night','mdi:door-open','mdi:beach','mdi:clock-start']);
  for (const cells of [labels,values]) {
    assert.deepEqual(await cells.evaluateAll(all => all.map(c => c.dataset.tone)),keys);
  }
  const initial = await colors();
  assert.equal(new Set(initial).size,5);
  assert.equal(initial[1],initial[4]);
  await page.evaluate(() => card.style.setProperty('--signature-wind-rose-color','#00897b'));
  const updated = await colors();
  assert.deepEqual(updated.map((v,i) => v !== initial[i]),[false,true,false,false,true,false]);
  assert.equal(await page.locator('[data-key=profiles1] .number[data-tone]').count(),0);
  await page.setViewportSize({width:681,height:800});
  assert.equal(await labels.count(),6);
  assert.ok(await labels.evaluateAll(cells => cells.every(c => c.scrollWidth <= c.clientWidth+1)));
  await page.setViewportSize({width:320,height:800});
  for (const [i,key] of keys.entries()) {
    await page.locator('.profile-picker').selectOption(key);
    assert.equal(await labels.getAttribute('data-tone'),key);
    assert.equal(await values.getAttribute('data-tone'),key);
    assert.deepEqual(await colors(),[updated[i]]);
    assert.ok(await labels.evaluate(c => c.scrollWidth <= c.clientWidth+1));
  }
  assert.equal(await values.getAttribute('aria-label'),'Avance 2 h');
});

test('day comparison opens the selected day and the shared editors preserve unrelated data',{skip:!source},async t => {
  const page = await dashboard(t);
  await page.locator('[data-key=tab1]').click();
  assert.equal(await page.locator('.days [aria-pressed=true]').innerText(),'Mar');
  await page.locator('[data-key=day0]').click();
  await page.locator('button.program .identity').first().click();
  await page.locator('.detail .bar').waitFor();
  assert.match(await page.locator('.detail .bar').innerText(),/Lundi/);
  assert.equal(await page.locator('dialog .title .origin').innerText(),'Forçage · Lampe de travail');
  await page.locator('dialog .close').click();
  await page.locator('.room-picker').selectOption('0');
  assert.equal(await page.locator('button.program').count(),7);
  await page.locator('button.program').nth(1).locator('.segment').click();
  assert.equal(await page.locator('.slot-heading strong').innerText(),'Mardi');
  await page.locator('.choice[data-tone=night]').tap();
  await page.locator('.save').click();
  await page.locator('button.slot').first().waitFor();
  await page.locator('dialog .close').click();
  assert.deepEqual(await page.evaluate(() => plan.tuesday[0].data),{target:'night',other:'keep'});
  assert.equal(await page.locator('button.program').nth(1).locator('.segment').getAttribute('data-tone'),'night');
  await page.locator('[data-key=tab2]').click();
  await page.locator('[data-key=profiles0]').click();
  assert.equal(await page.locator('dialog .title .caption').textContent(),'Profils de chauffage');
  await page.locator('.profile-editor [data-tone=idle] .increase').click();
  await page.locator('.save').click();
  const write = await page.evaluate(() => calls.find(c => c.service==='set_value'));
  assert.equal(write.data.entity_id,'input_text.profiles');
  assert.equal(JSON.parse(write.data.value).idle,19);
  assert.equal(JSON.parse(write.data.value).vacances,16);
  assert.equal(JSON.parse(write.data.value).humidite,19);
});

test('opening Plannings reloads once without resetting the chosen day or room',{skip:!source},async t => {
  const page = await dashboard(t);
  const reads = () => page.evaluate(() => calls.filter(c => c.service==='get_schedule').length);
  const open = page.locator('[data-key=tab1]');
  assert.equal(await page.locator('[data-key=refresh],.retry:visible').count(),0);
  assert.equal(await reads(),1);
  await open.click();
  await page.locator('[data-key=day2]').click();
  await open.click();
  await page.locator('[data-key=tab0]').click();
  await page.locator('[data-key=tab2]').click();
  assert.equal(await reads(),2);
  await page.evaluate(() => {
    plan.wednesday = [{from:'00:00',to:'24:00',data:{target:'night'}}];
  });
  await open.click();
  await page.locator('button.program [data-tone=night]').waitFor();
  assert.equal(await page.locator('.days [aria-pressed=true]').innerText(),'Mer');
  await page.locator('.room-picker').selectOption('0');
  await page.locator('[data-key=tab0]').click();
  await open.click();
  assert.equal(await page.locator('.room-picker').inputValue(),'0');
  assert.equal(await reads(),4);
});

test('a partial overview failure preserves working rooms and retries only missing schedules',{skip:!source},async t => {
  const page = await dashboard(t,false);
  await page.evaluate(() => {
    const h = card.hass;
    card.setConfig({type:'custom:signature-heating',items:[
      {entity:'climate.office',schedule_entity:'schedule.office'},
      {entity:'climate.second',schedule_entity:'schedule.second'},
      {entity:'climate.other'},
    ]});
    card.hass = {...h,states:{...h.states,'schedule.second':{state:'on',attributes:{}}},
      async callWS(msg) {
        if (msg.target.entity_id.length!==1) return h.callWS(msg);
        window.retried = msg.target.entity_id;
        return {response:{'schedule.second':structuredClone(plan)}};
      }};
  });
  const retry = page.getByRole('button',{name:'Réessayer'});
  await retry.waitFor();
  assert.equal(await page.locator('.current .segment').count(),1);
  await page.locator('[data-key=tab2]').click();
  assert.ok(await retry.isHidden());
  await page.locator('[data-key=tab1]').click();
  await page.setViewportSize({width:320,height:680});
  await retry.tap();
  await retry.waitFor({state:'hidden'});
  assert.deepEqual(await page.evaluate(()=>window.retried),['schedule.second']);
  assert.equal(await page.locator('button.program .segment').count(),2);
  assert.equal(await page.locator('.program .track').last().innerText(),'—');
});

test('cancelling a conflict reloads the room and updates the overview without a write',{skip:!source},async t => {
  const page = await dashboard(t);
  await page.locator('[data-key=tab1]').click();
  const row = page.locator('button.program').first();
  await row.locator('.segment').click();
  const dialog = page.locator('dialog');
  await dialog.locator('.choice[data-tone=night]').tap();
  await page.evaluate(()=>{ plan.tuesday[0].data.target='home'; });
  await dialog.locator('.save').click();
  await dialog.getByText(/modifié ailleurs/).waitFor();
  assert.equal(await dialog.locator('.choice[aria-pressed=true]').getAttribute('data-tone'),'night');
  assert.equal(await row.locator('.segment').getAttribute('data-tone'),'idle');
  await dialog.locator('.cancel').click();
  await dialog.locator('.slot[data-tone=home]').waitFor();
  assert.equal(await dialog.locator('.bar strong').innerText(),'Mardi');
  await dialog.locator('.close').click();
  assert.equal(await row.locator('.segment').getAttribute('data-tone'),'home');
  assert.equal(await page.evaluate(()=>calls.some(c=>c.type==='schedule/update')),false);
});

test('closing a conflicting draft with Escape reloads the room in the overview',{skip:!source},async t => {
  const page = await dashboard(t);
  await page.locator('[data-key=tab1]').click();
  const row = page.locator('button.program').first();
  await row.locator('.segment').click();
  await page.locator('dialog .choice[data-tone=night]').tap();
  await page.evaluate(()=>{ plan.tuesday[0].data.target='home'; });
  await page.locator('dialog .save').click();
  await page.getByText(/modifié ailleurs/).waitFor();
  await page.keyboard.press('Escape');
  await row.locator('.segment[data-tone=home]').waitFor();
  assert.equal(await page.locator('dialog').count(),0);
  assert.equal(await page.evaluate(()=>calls.some(c=>c.type==='schedule/update')),false);
});

test('a failed direct slot read keeps the intended interval for Retry',{skip:!source},async t => {
  const page = await dashboard(t);
  await page.locator('[data-key=tab1]').click();
  await page.evaluate(()=>{
    const send = card.hass.callWS;
    card.hass.callWS = async msg => {
      if (msg.type==='schedule/list') throw Error('Offline');
      if (msg.type==='call_service') {
        card.hass.callWS = send;
        throw Error('Offline');
      }
      return send(msg);
    };
  });
  await page.locator('button.program .segment').click();
  const dialog = page.locator('dialog');
  await dialog.getByRole('button',{name:'Réessayer'}).tap();
  await dialog.locator('.slot-editor').waitFor();
  assert.equal(await dialog.locator('.slot-heading strong').innerText(),'Mardi');
  assert.equal(await dialog.locator('.choice[aria-pressed=true]').getAttribute('data-tone'),'idle');
  assert.equal(await dialog.locator('.retry:visible').count(),0);
});

test('planning temperatures follow the slot background, including theme changes',{skip:!source},async t => {
  const page = await dashboard(t);
  await page.evaluate(() => {
    card.style.setProperty('--indigo-color','#3f51b5');
    plan.tuesday = [
      {from:'00:00',to:'07:00',data:{target:'night'}},
      {from:'07:00',to:'14:00',data:{target:'idle'}},
      {from:'14:00',to:'20:00',data:{target:'home'}},
      {from:'20:00',to:'24:00',data:{target:'night'}},
    ];
  });
  await page.locator('[data-key=tab1]').click();
  const labels = page.locator('button.program .temperature');
  // CSS may return rgb(), lch() or another color space. Compare rendered sRGB.
  const colors = () => labels.evaluateAll(nodes => {
    const ctx = document.createElement('canvas').getContext('2d');
    return nodes.map(el => {
      ctx.fillStyle = getComputedStyle(el).color;
      ctx.fillRect(0,0,1,1);
      return [...ctx.getImageData(0,0,1,1).data].slice(0,3);
    });
  });
  const white = [255,255,255], black = [0,0,0];
  assert.deepEqual(await colors(),[white,black,black,white]);
  await page.evaluate(() => {
    card.style.setProperty('--indigo-color','#cad1ff');
    card.style.setProperty('--signature-wind-rose-color','#004840');
  });
  assert.deepEqual(await colors(),[black,white,black,black]);
  await page.evaluate(() => card.style.setProperty('--signature-schedule-label-color','#192430'));
  assert.deepEqual(await colors(),Array(4).fill([25,36,48]));
});

test('one tap edits the exact slot, including repeated profiles and a short gap on mobile',{skip:!source},async t => {
  const page = await dashboard(t);
  await page.evaluate(() => {
    plan.wednesday = [
      {from:'00:00',to:'08:00',data:{target:'night'}},
      {from:'08:00',to:'20:00',data:{target:'home'}},
      {from:'20:30',to:'24:00',data:{target:'night'}},
    ];
  });
  await page.locator('[data-key=tab1]').tap();
  await page.locator('[data-key=day2]').tap();
  const row = page.locator('button.program').first();
  assert.equal(await page.locator('.axis .now:visible,.marker').count(),0);
  await row.locator('.segment[data-tone=home] .temperature').click();
  const dialog = page.locator('dialog');
  assert.equal(await dialog.locator('.slot-heading strong').innerText(),'Mercredi');
  assert.equal(await dialog.getByLabel('Début · heures').inputValue(),'8');
  assert.equal(await dialog.getByLabel('Fin · heures').inputValue(),'20');
  assert.equal(await dialog.locator('.choice[aria-pressed=true]').getAttribute('data-tone'),'home');
  assert.equal(await dialog.locator('.slot,.marker,.now:visible').count(),0);
  await dialog.locator('.cancel').click();
  assert.equal(await dialog.locator('.bar strong').innerText(),'Mercredi');
  assert.equal(await dialog.locator('.refresh,.retry:visible').count(),0);
  assert.equal(await dialog.locator('button.slot').count(),4);
  await dialog.locator('.close').click();
  await page.setViewportSize({width:320,height:660});
  await row.locator('.segment[data-tone=night]').last().tap();
  assert.equal(await dialog.getByLabel('Début · heures').inputValue(),'20');
  assert.equal(await dialog.getByLabel('Début · minutes').inputValue(),'30');
  assert.equal(await dialog.getByLabel('Fin · heures').inputValue(),'24');
  await dialog.locator('.close').tap();
  await row.locator('.segment[data-tone=gap]').tap();
  assert.match(await dialog.locator('.slot-heading').innerText(),/Nouveau créneau/);
  assert.equal(await dialog.getByLabel('Début · heures').inputValue(),'20');
  assert.equal(await dialog.getByLabel('Fin · minutes').inputValue(),'30');
  assert.equal(await page.evaluate(()=>calls.some(c=>c.type==='schedule/update')),false);
});

test('a stale overview never opens a different slot and the clock cannot intercept taps',{skip:!source},async t => {
  const page = await dashboard(t);
  await page.locator('[data-key=tab1]').click();
  const row = page.locator('button.program').first();
  const marker = row.locator('.marker');
  const badge = page.locator('.axis .now');
  assert.equal(await badge.innerText(),'00:30');
  assert.equal(await marker.evaluate(el=>getComputedStyle(el).pointerEvents),'none');
  const tapTime = async () => {
    const box = await marker.boundingBox();
    await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);
  };
  await tapTime();
  await page.locator('dialog .slot-editor').waitFor();
  await page.locator('dialog .close').tap();
  await page.evaluate(()=>{ plan.tuesday[0].data.target='home'; });
  await tapTime();
  await page.getByText(/Planning modifié depuis/).waitFor();
  assert.equal(await page.locator('dialog .slot-editor').count(),0);
  assert.match(await page.locator('dialog .slot').innerText(),/Confort/);
  assert.equal(await page.evaluate(()=>calls.some(c=>c.type==='schedule/update')),false);
});

test('one local clock stays within the scale and clears overlapping ticks after resize',{skip:!source},async t=>{
  const page = await dashboard(t);
  for (const [time,local] of [['23:00','00:00'],['11:00','12:00'],['14:12','15:12'],['22:59','23:59']]) {
    await page.clock.setFixedTime(new Date('2026-12-07T'+time+':00Z'));
    await page.locator('[data-key=tab1]').click();
    assert.equal(await page.locator('.axis .now').innerText(),local);
    for (const width of [320,980]) {
      await page.setViewportSize({width,height:700});
      const clear = await page.locator('.axis').evaluate(async el=>{
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        const axis = el.getBoundingClientRect();
        const badge = el.querySelector('.now').getBoundingClientRect();
        return badge.left >= axis.left-1 && badge.right <= axis.right+1 &&
          [...el.querySelectorAll('.hour')].every(hour=>{
            const rect = hour.getBoundingClientRect();
            const overlaps = rect.left < badge.right+5 && rect.right > badge.left-5;
            return overlaps === (getComputedStyle(hour).visibility==='hidden');
          });
      });
      assert.ok(clear,local+' at '+width);
    }
  }
});

test('all views fit narrow screens, read-only schedules cannot be edited',{skip:!source},async t => {
  const page = await dashboard(t,false);
  for (const width of [320,390,500,700,980]) {
    await page.setViewportSize({width,height:800});
    for (const tab of [0,1,2]) {
      await page.locator('[data-key=tab'+tab+']').click();
      assert.equal(await page.locator('ha-card').evaluate(el => el.scrollWidth <= el.clientWidth),true,width+' tab '+tab);
    }
  }
  await page.locator('[data-key=tab1]').click();
  await page.locator('button.program .segment').first().tap();
  await page.getByText('Créneaux en lecture seule').waitFor();
  assert.equal(await page.locator('.save,button.slot,.copy,.profile-editor').count(),0);
  assert.ok(await page.locator('.profiles').isEnabled());
  await page.locator('dialog .close').click();
  await page.evaluate(() => {card.preview=true;});
  await page.locator('[data-key=tab2]').click();
  assert.ok(await page.locator('[data-key=profiles0]').isDisabled());
  await page.locator('[data-key=tab0]').click();
  assert.ok(await page.locator('[data-key=room0]').isDisabled());
  await page.evaluate(()=>{card.preview=false; card.editMode=true;});
  assert.ok(await page.locator('[data-key=room0]').isDisabled());
});

test('non-admin profiles use only the room helper even if the schedule is unavailable',{skip:!source},async t => {
  const page = await dashboard(t,false);
  await page.evaluate(() => {
    card.hass = {...card.hass,states:{...card.hass.states,'schedule.office':{state:'unavailable'}}};
    calls.length = 0;
  });
  await page.locator('[data-key=tab2]').click();
  assert.ok(await page.locator('[data-key=profiles1]').isDisabled());
  await page.locator('[data-key=profiles0]').click();
  await page.locator('.profile-editor [data-tone=idle] .increase').click();
  await page.locator('.profile-editor [data-tone=avance_h] .increase').click();
  await page.evaluate(() => {
    card.hass = {...card.hass,states:{...card.hass.states,'climate.office':{state:'off',attributes:{}}}};
  });
  await page.locator('.save').click();
  await page.locator('dialog').waitFor({state:'detached'});
  const writes = await page.evaluate(() => calls);
  assert.equal(writes.length,1);
  assert.equal(writes[0].domain,'input_text');
  assert.equal(writes[0].service,'set_value');
  assert.equal(writes[0].data.entity_id,'input_text.profiles');
  assert.deepEqual(JSON.parse(writes[0].data.value),{home:20.5,idle:19,night:17,away:16,humidite:19,vacances:16,avance_h:2.5});
});

test('the heating overview removes vacation and lead time with a single profile write',{skip:!source},async t=>{
  const page = await dashboard(t,false);
  await page.locator('[data-key=tab2]').click();
  await page.locator('[data-key=profiles0]').click();
  assert.equal(await page.locator('.profile-editor input[type=checkbox]').count(),0);
  await page.locator('.profile-editor [data-tone=vacances] input').fill('');
  assert.ok(await page.locator('.profile-editor [data-tone=avance_h]').isHidden());
  await page.locator('.save').click();
  await page.locator('dialog').waitFor({state:'detached'});
  const writes = await page.evaluate(() => calls.filter(c => c.service==='set_value'));
  assert.equal(writes.length,1);
  assert.equal(writes[0].data.entity_id,'input_text.profiles');
  assert.deepEqual(JSON.parse(writes[0].data.value),{home:20.5,idle:18.5,night:17,away:16,humidite:19});
});

test('the room editor filters helpers and keeps the optional order separate',{skip:!source},async t => {
  const page = await dashboard(t);
  const result = await page.evaluate(async () => {
    customElements.define('ha-form',class extends HTMLElement {});
    const editor = await customElements.get('signature-heating').getConfigElement();
    editor.hass = card.hass;
    editor.setConfig({type:'custom:signature-heating',items:[],name:'Heating'});
    document.body.append(editor);
    const root = editor.shadowRoot;
    root.querySelector('[data-focus=add-item]').click();
    const form = root.querySelector('ha-form');
    const domains = Object.fromEntries(form.schema.filter(f=>f.selector.entity?.filter).map(f=>[f.name,f.selector.entity.filter[0].domain]));
    let saved;
    editor.addEventListener('config-changed',e => {saved=e.detail.config;});
    form.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{entity:'climate.test',order_entity:'input_text.order',
      profiles_entity:'input_text.profiles',schedule_entity:'schedule.work',name:'Test'}}}));
    return {domains,saved};
  });
  assert.equal(result.domains.entity,'climate');
  assert.equal(result.domains.order_entity,'input_text');
  assert.equal(result.domains.schedule_entity,'schedule');
  assert.equal(result.saved.items[0].order_entity,'input_text.order');
  assert.equal(result.saved.items[0].profiles_entity,'input_text.profiles');
});

test('history loads all rooms together on demand and uses one snapshot for the graph and its toggles',{skip:!source},async t => {
  const page = await dashboard(t,false);
  await page.evaluate(()=>{
    customElements.define('statistics-graph-chart-card',class extends HTMLElement {
      setConfig(config) { this.config = config; }
    });
    const h = card.hass;
    const office = h.states['climate.office'];
    const attrs = {...office.attributes,current_humidity:55};
    card.hass = {...h,states:{...h.states,'climate.office':{...office,attributes:attrs}},async callWS(msg) {
      if (msg.type !== 'history/history_during_period') return h.callWS(msg);
      calls.push(msg);
      const start = Date.parse(msg.start_time)/1000, end = Date.parse(msg.end_time)/1000;
      return {'climate.office':[{s:'heat',lu:start,a:attrs},
        {s:'heat',lu:start+(end-start)/4,a:{...attrs,hvac_action:'idle'}}]};
    }};
  });
  const requests = () => page.evaluate(()=>calls.filter(m=>m.type === 'history/history_during_period'));
  assert.equal((await requests()).length,0);
  await page.setViewportSize({width:320,height:680});
  await page.locator('[data-key=tab3]').tap();
  const row = page.locator('[data-key=history-room0]');
  await row.waitFor();
  const [msg] = await requests();
  assert.deepEqual(msg.entity_ids,['climate.office','climate.second']);
  assert.equal(Date.parse(msg.end_time)-Date.parse(msg.start_time),86400000);
  assert.ok(msg.include_start_time_state && !msg.no_attributes && !msg.minimal_response && !msg.significant_changes_only);
  assert.match(await row.innerText(),/6 h 00\s+25 %/);
  assert.equal(await page.locator('[data-key=history-room1] .heat-2').count(),1);
  assert.ok(await page.locator('.heating,.tabs,.history-row,.history-tools').evaluateAll(nodes=>
    nodes.every(n=>n.scrollWidth<=n.clientWidth+1)));
  await row.tap();
  const chart = page.locator('.history-chart');
  const fields = () => chart.evaluate(c=>c.config.entities.map(e=>e.data_value_field));
  assert.deepEqual(await fields(),['humidity','measured','target','heat']);
  assert.equal(await chart.evaluate(c=>c.hass.states['climate.office'].attributes.signature_history[0].humidity),55);
  assert.equal(await page.evaluate(()=>card.hass.states['climate.office'].attributes.signature_history),undefined);
  const toggle = page.locator('button.humidity');
  assert.equal(await toggle.getAttribute('aria-pressed'),'true');
  await toggle.tap();
  assert.deepEqual(await fields(),['measured','target','heat']);
  assert.equal(await chart.evaluate(c=>c.config.show_y2_axis),false);
  await page.locator('.target-key').tap();
  assert.deepEqual(await fields(),['measured','heat']);
  await page.locator('.measured-key').tap();
  assert.deepEqual(await fields(),['target','heat']);
  await page.locator('.history-room').selectOption('1');
  assert.equal(await chart.count(),0);
  assert.match(await page.locator('.history-note').innerText(),/Aucune mesure/);
  await page.locator('.history-room').selectOption('0');
  assert.equal(await toggle.getAttribute('aria-pressed'),'false');
  assert.equal((await requests()).length,1);
  await page.locator('[data-key=history-168]').tap();
  assert.equal(await chart.evaluate(c=>c.config.hours_to_show),168);
  await page.locator('.history-back').tap();
  assert.equal(await page.locator('[data-key=history-168]').getAttribute('aria-pressed'),'true');
  assert.match(await row.innerText(),/42 h 00/);
  await page.evaluate(()=>{
    const office = {...card.hass.states['climate.office'],last_updated:new Date(Date.now()-3600000).toISOString()};
    card.hass = {...card.hass,states:{...card.hass.states,'climate.office':office}};
  });
  await page.waitForFunction(()=>card.shadowRoot.querySelector('[data-key=history-room0]').innerText.includes('43 h 00'));
  assert.equal((await requests()).length,2);
});

test('heating history can retry, ignores stale responses and keeps the cycles without a chart resource',{skip:!source},async t=>{
  const page = await dashboard(t,false);
  await page.evaluate(()=>{
    const send = card.hass.callWS;
    let count = 0;
    card.hass.callWS = async msg => {
      if (msg.type !== 'history/history_during_period') return send(msg);
      if (++count === 1) return new Promise(resolve=>{ window.finish = resolve; });
      if (count === 2) throw Error('Recorder offline');
      return {'climate.office':[{s:'heat',lu:Date.parse(msg.start_time)/1000,a:card.hass.states['climate.office'].attributes}]};
    };
  });
  await page.locator('[data-key=tab3]').click();
  await page.locator('[data-key=history-6]').click();
  await page.locator('[data-key=history-retry]').click();
  await page.evaluate(()=>window.finish({}));
  const row = page.locator('[data-key=history-room0]');
  assert.match(await row.innerText(),/6 h 00\s+100 %/);
  await row.click();
  assert.match(await page.locator('.history-note').innerText(),/Statistics Graph Chart Card/);
  assert.equal(await page.locator('.heat-1').count(),1);
  assert.equal(await page.locator('button.humidity').count(),0);
  await page.locator('[data-key=tab0]').click();
  assert.equal(await page.locator('.history-content').count(),0);
});
