const assert = require('node:assert/strict');
const path = require('node:path');
const {test} = require('node:test');
const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const fixture = source && require(path.resolve(source,'styles/test/browser.cjs')).fixture;
const loadBundle = require('../helpers/load-bundle.cjs');

async function dashboard(t,admin=true) {
  const page = await fixture(t,{prepare:null,viewport:{width:360,height:740},hasTouch:true,timezoneId:'America/New_York'});
  page.setDefaultTimeout(4000);
  await page.clock.setFixedTime(new Date('2026-12-07T14:30:00Z'));
  await page.setContent('<!doctype html><main style="width:144px;--signature-card-border-radius:19px"></main>');
  await loadBundle(page);
  await page.evaluate(admin=>{
    window.historyCalls = [];
    const plan = window.plan = {id:'office_original',name:'Office',icon:'mdi:calendar',
      monday:[{from:'00:00:00',to:'17:00:00',data:{target:'idle',other:'retain'}},
        {from:'17:00:00',to:'24:00:00',data:{target:'home'}}],
      tuesday:[],wednesday:[],thursday:[],friday:[],saturday:[],sunday:[]};
    const states = {
      'climate.office':{state:'heat',attributes:{temperature:20.5,current_temperature:19,min_temp:5,max_temp:28,target_temp_step:.5}},
      'schedule.office':{state:'on',attributes:{target:'idle',editable:true}},
    };
    const hass = window.base = {
      language:'fr',user:{id:'qa',is_admin:admin},config:{time_zone:'Europe/Paris'},states,connection:{},
      async callWS(msg) {
        window.historyCalls.push(msg);
        if (msg.type==='schedule/list') return [structuredClone(plan)];
        if (msg.type==='config/entity_registry/get') return {platform:'schedule',unique_id:plan.id,entity_id:'schedule.office'};
        if (msg.type==='call_service') return {response:{'schedule.office':plan}};
        if (msg.type==='schedule/update') {
          const {type,schedule_id,...rest} = msg;
          Object.assign(plan,rest);
          return structuredClone(plan);
        }
        throw Error('Unexpected request');
      },
    };
    document.addEventListener('hass-action',()=>window.historyCalls.push('action'));
    document.addEventListener('hass-more-info',()=>window.historyCalls.push('more-info'));
    window.show = (kind,options={})=>{
      const c = window.card = document.createElement('signature-'+kind);
      c.setConfig({type:'custom:'+c.localName,entity:kind==='schedule'?'schedule.office':'climate.office',
        name:'Chambre principale',temperature_idle:18,temperature_home:20.5,...options});
      c.hass=hass;
      document.querySelector('main').replaceChildren(c);
    };
  },admin);
  return page;
}

test('calendar is opt-in, lazy, themed and independent from both thermostat variants and the mode badge',{skip:!source},async t=>{
  const page = await dashboard(t);
  await page.evaluate(()=>window.show('thermostat'));
  assert.equal(await page.locator('.open-schedule').count(),0);
  for (const variant of ['ruler','dial']) {
    await page.evaluate(variant=>{
      window.historyCalls.length=0;
      window.show('thermostat',{variant,schedule_entity:'schedule.office',mode_badge:{state:'auto',tap_action:{action:'toggle'}}});
    },variant);
    assert.deepEqual(await page.evaluate(()=>window.historyCalls),[]);
    assert.equal(await page.locator('signature-thermostat .mode-badge').innerText(),'A');
    await page.locator('.open-schedule').tap();
    const card = page.locator('signature-schedule');
    await card.locator('.slot').first().waitFor();
    assert.equal(await card.locator('.day').count(),7);
    assert.match(await card.locator('.current').innerText(),/Éco · 18/);
    assert.match(await card.locator('.next').innerText(),/17:00/);
    assert.match(await card.locator('.setpoint').innerText(),/20,5/);
    assert.equal(await card.locator('.title .caption').textContent(),'Planning hebdomadaire');
    assert.equal(await card.locator('ha-card').evaluate(el=>getComputedStyle(el).borderRadius),'19px');
    const position = await card.locator('.marker').evaluate(el=>parseFloat(el.style.left));
    assert.ok(Math.abs(position-15.5/24*100)<0.001);
    await card.locator('.weekday').nth(1).tap();
    assert.equal(await card.locator('.slot .profile').innerText(),'Hors plage');
    await page.evaluate(()=>{window.card.hass={...window.base,states:{...window.base.states,
      'climate.office':{state:'heat',attributes:{...window.base.states['climate.office'].attributes,temperature:21}}}};});
    assert.match(await card.locator('.setpoint').innerText(),/21/);
    assert.equal(await card.locator('.bar strong').innerText(),'Mardi');
    assert.deepEqual(await page.evaluate(()=>window.historyCalls.map(m=>m.type)),['config/entity_registry/get','schedule/list']);
    if (variant==='dial') await page.keyboard.press('Escape');
    else await card.locator('.close').tap();
    await card.waitFor({state:'detached'});
  }
});

test('thermostat dialog keeps the same frame and controls from loading through all editing screens',{skip:!source},async t=>{
  const page = await dashboard(t);
  const dialog = page.locator('.schedule-dialog');
  const card = dialog.locator('signature-schedule');
  const body = card.locator('.modal-body');
  const cancel = card.locator('.cancel');
  for (const [width,height] of [[320,568],[390,844],[740,360],[1024,800]]) {
    await page.setViewportSize({width,height});
    await page.evaluate(()=>{
      window.plan.tuesday = Array.from({length:12},(_,i)=>({
        from:String(2*i).padStart(2,'0')+':00',to:String(2*i+2).padStart(2,'0')+':00',data:{target:'idle'},
      }));
      const send = window.base.callWS;
      window.base.callWS = msg=>msg.type==='schedule/list'
        ? new Promise(resolve=>{ window.finishLoading = () => { window.base.callWS=send; resolve(send(msg)); }; })
        : send(msg);
      window.show('thermostat',{schedule_entity:'schedule.office'});
    });
    await page.locator('.open-schedule').tap();
    await card.locator('.notice').filter({hasText:'Chargement'}).waitFor();
    const frame = await dialog.boundingBox();
    const close = await card.locator('.close').boundingBox();
    assert.ok(frame.y>=0 && frame.y+frame.height<=height && frame.x>=0 && frame.x+frame.width<=width);
    let footer;
    async function checkFrame(editing) {
      assert.deepEqual(await dialog.boundingBox(),frame);
      assert.deepEqual(await card.locator('ha-card').boundingBox(),frame);
      assert.deepEqual(await card.locator('.close').boundingBox(),close);
      assert.ok(await body.evaluate(el=>el.clientWidth>=el.scrollWidth && el.clientHeight>0));
      if (editing) {
        const box = await card.locator('.edit-footer').boundingBox();
        assert.ok(box.y>=close.y+close.height && box.y+box.height<=frame.y+frame.height);
        footer ??= box;
        assert.deepEqual(box,footer);
      } else assert.equal(await cancel.count(),0);
    }
    await page.evaluate(()=>window.finishLoading());
    await card.locator('.slot').first().waitFor();
    await checkFrame(false);
    await card.locator('.weekday').nth(1).tap();
    await checkFrame(false);
    assert.ok(await body.evaluate(el=>el.scrollHeight>el.clientHeight));
    await card.locator('.slot').last().tap();
    await checkFrame(true);
    await card.locator('.choice[data-tone=fixed]').tap();
    await card.locator('.adjust input').fill('40');
    assert.ok(await card.locator('.save').isDisabled());
    await checkFrame(true);
    for (const action of ['.split','.delete']) {
      await card.locator(action).tap();
      await checkFrame(true);
      await cancel.tap();
    }
    await cancel.tap();
    await card.locator('.copy').tap();
    await checkFrame(true);
    await card.locator('.targets input').last().check();
    await checkFrame(true);
    await cancel.tap();
    await card.locator('.weekday').nth(2).tap();
    await checkFrame(false);
    await card.locator('.slot').tap();
    await checkFrame(true);
    await cancel.tap();
    await card.locator('.close').tap();
  }
  assert.ok(await page.evaluate(()=>window.historyCalls.every(m=>m.type!=='schedule/update')));
});

test('old weekly settings open the daily list directly on both cards',{skip:!source},async t=>{
  const page = await dashboard(t);
  await page.setViewportSize({width:320,height:568});
  for (const kind of ['thermostat','schedule']) {
    await page.evaluate(kind=>{
      document.querySelector('main').style.width=kind==='schedule'?'300px':'144px';
      window.show(kind,{schedule_view:'week',...(kind==='thermostat'?{schedule_entity:'schedule.office'}:{})});
    },kind);
    if (kind==='thermostat') await page.locator('.open-schedule').tap();
    const card = page.locator('signature-schedule');
    await card.locator('.slot').first().waitFor();
    assert.equal(await card.locator('.view-switch,.week-grid').count(),0);
    assert.equal(await card.locator('.day:visible').count(),7);
    assert.equal(await card.locator('.bar strong').innerText(),'Lundi');
    await card.locator('.weekday').last().tap();
    assert.equal(await card.locator('.bar strong').innerText(),'Dimanche');
    await card.locator('.slot').tap();
    await card.locator('.cancel').tap();
    assert.equal(await card.locator('.bar strong').innerText(),'Dimanche');
    if (kind==='thermostat') await card.locator('.close').tap();
  }
  assert.ok(await page.evaluate(()=>window.historyCalls.every(m=>m.type!=='schedule/update')));
});

test('weekly bars open the right day and keep the draft while the local clock advances',{skip:!source},async t=>{
  const page = await dashboard(t);
  for (const kind of ['thermostat','schedule']) {
    await page.clock.setFixedTime(new Date('2026-12-07T14:30:00Z'));
    await page.evaluate(kind=>{
      document.querySelector('main').style.width=kind==='schedule'?'320px':'144px';
      plan.friday=[{from:'06:00',to:'07:00',data:{target:'home'}}];
      show(kind,kind==='thermostat'?{schedule_entity:'schedule.office'}:{});
    },kind);
    if (kind==='thermostat') await page.locator('.open-schedule').tap();
    const card = page.locator('signature-schedule');
    const days = card.locator('.day');
    await days.nth(4).locator('.segment[data-tone=home]').tap();
    assert.equal(await card.locator('.slot-heading strong').innerText(),'Vendredi');
    assert.equal(await card.getByLabel('Début · heures').inputValue(),'6');
    assert.equal(await card.locator('.now:visible,.marker').count(),0);
    await card.locator('.cancel').tap();
    assert.equal(await card.locator('.bar strong').innerText(),'Vendredi');
    await days.first().locator('.segment[data-tone=home]').tap();
    assert.equal(await card.getByLabel('Début · heures').inputValue(),'17');
    await card.getByLabel('Début · heures').selectOption('18');
    await page.clock.setFixedTime(new Date('2026-12-07T17:00:00Z'));
    await page.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
    assert.equal(await card.locator('.now').innerText(),'18:00');
    assert.equal(await card.locator('.marker').evaluate(el=>el.style.left),'75%');
    assert.equal(await card.getByLabel('Début · heures').inputValue(),'18');
    assert.equal(await card.locator('.day:visible .segment.editable').count(),0);
    await card.locator('.cancel').tap();
    if (kind==='thermostat') await card.locator('.close').tap();
  }
  assert.equal(await page.evaluate(()=>historyCalls.some(c=>c.type==='schedule/update')),false);
});

test('native editor previews linked blocks, preserves metadata and requires explicit saves',{skip:!source},async t=>{
  const page = await dashboard(t);
  await page.evaluate(()=>{
    document.querySelector('main').style.width='320px';
    window.show('schedule',{climate_entity:'climate.office'});
  });
  const slots = page.locator('.slot');
  await slots.first().click();
  await page.locator('.choice[data-tone=fixed]').tap();
  await page.locator('input[type=number]').fill('19.5');
  await page.getByLabel('Fin · heures').selectOption('16');
  assert.match(await page.locator('.validation').innerText(),/Auto/);
  assert.equal(await page.evaluate(()=>window.historyCalls.some(c=>c.type==='schedule/update')),false);
  await page.locator('.save').click();
  assert.match(await slots.first().innerText(),/19,5/);
  assert.deepEqual(await page.evaluate(()=>window.plan.monday),[
    {from:'00:00:00',to:'16:00',data:{target:19.5,other:'retain'}},
    {from:'16:00',to:'24:00:00',data:{target:'home'}},
  ]);
  await page.locator('.copy').click();
  await page.locator('.targets input').first().check();
  await page.locator('.save').click();
  await page.locator('.weekday').nth(1).click();
  assert.equal(await slots.count(),2);
  await slots.first().click();
  await page.locator('.split').click();
  await page.locator('.save').click();
  assert.equal(await slots.count(),3);
  await slots.first().click();
  await page.locator('.delete').click();
  await page.locator('.save').click();
  assert.match(await slots.first().innerText(),/Hors plage/);
  await slots.first().click();
  await page.locator('.save').click();
  assert.match(await slots.first().innerText(),/Confort/);
  await slots.first().click();
  await page.locator('.choice[data-tone=night]').tap();
  await page.locator('.cancel').click();
  assert.match(await slots.first().innerText(),/Confort/);
  assert.equal(await page.evaluate(()=>window.historyCalls.filter(m=>m.type==='schedule/update').length),5);
});

test('direct profiles insert a time range inside a full day from the thermostat on mobile',{skip:!source},async t=>{
  const page = await dashboard(t);
  await page.setViewportSize({width:320,height:568});
  await page.evaluate(()=>{
    window.plan.monday = [{from:'00:00:00',to:'24:00:00',data:{target:'home',other:'retain'}}];
    window.show('thermostat',{name:'Chauffage',schedule_entity:'schedule.office',
      temperature_away:16,temperature_night:17,temperature_humide:19});
  });
  await page.locator('.open-schedule').tap();
  const card = page.locator('signature-schedule');
  await card.locator('.slot').tap();
  assert.match(await card.locator('.slot-heading').innerText(),/Journée entière/);
  assert.equal(await card.locator('.choice').count(),5);
  assert.equal(await card.getByText('Sans profil').count(),0);
  assert.match(await card.locator('.choice[aria-pressed=true]').innerText(),/20,5/);
  assert.equal(await card.locator('.choice[data-tone=humidite]').count(),0);
  assert.ok(await card.locator('.editing,.choice,.time-field').evaluateAll(nodes=>nodes.every(el=>el.clientWidth>=el.scrollWidth)));
  const end = card.getByLabel('Fin · heures');
  const minutes = card.getByLabel('Fin · minutes');
  assert.equal(await end.inputValue(),'24');
  assert.ok(await minutes.isDisabled());
  assert.ok(await card.locator('.save').isDisabled());
  await end.selectOption('16');
  await minutes.selectOption('45');
  await end.selectOption('24');
  assert.equal(await minutes.inputValue(),'0');
  assert.ok(await card.locator('.save').isDisabled());
  await card.getByLabel('Début · heures').selectOption('8');
  await end.selectOption('17');
  await card.locator('.choice[data-tone=idle]').tap();
  const keep = card.getByLabel('Garder Confort avant et après');
  const tones = () => card.locator('.day:visible .segment').evaluateAll(els=>els.map(el=>el.dataset.tone));
  assert.ok(await keep.isChecked());
  assert.deepEqual(await tones(),['home','idle','home']);
  await keep.uncheck();
  assert.deepEqual(await tones(),['gap','idle','gap']);
  await keep.check();
  await card.locator('.delete').tap();
  await card.locator('.cancel').tap();
  assert.deepEqual(await tones(),['home','idle','home']);
  assert.equal(await page.evaluate(()=>window.historyCalls.filter(m=>m.type==='schedule/update').length),0);
  await card.locator('.save').tap();
  const data = {target:'home',other:'retain'};
  assert.deepEqual(await page.evaluate(()=>window.plan.monday),[
    {from:'00:00:00',to:'08:00',data},{from:'08:00',to:'17:00',data:{...data,target:'idle'}},
    {from:'17:00',to:'24:00:00',data},
  ]);
  assert.equal(await page.evaluate(()=>window.historyCalls.filter(m=>m.type==='schedule/update').length),1);
});

test('fixed steps respect climate bounds and custom profiles can be restored',{skip:!source},async t=>{
  const page = await dashboard(t);
  await page.evaluate(()=>{
    document.querySelector('main').style.width='330px';
    window.base.language = 'en';
    window.plan.monday = [{from:'00:00:15',to:'24:00:00',data:{target:'Guests',extra:42}}];
    window.show('schedule',{climate_entity:'climate.office'});
  });
  await page.locator('.slot').last().click();
  assert.equal(await page.locator('.choice[aria-pressed=true]').innerText(),'Guests');
  assert.equal(await page.getByLabel('Start · seconds').inputValue(),'15');
  await page.locator('.choice[data-tone=fixed]').click();
  const value = page.locator('.adjust input');
  await page.locator('.increase').click();
  assert.equal(await value.inputValue(),'21');
  await value.fill('29');
  assert.ok(await page.locator('.save').isDisabled());
  await value.fill('28');
  assert.ok(await page.locator('.increase').isDisabled());
  await page.locator('.choice[data-tone=custom]').click();
  assert.ok(await page.locator('.save').isDisabled());
  assert.equal(await page.getByText('No profile').count(),0);
  await page.getByLabel('Start · seconds').selectOption('30');
  await page.locator('.save').click();
  assert.deepEqual(await page.evaluate(()=>window.plan.monday),[{from:'00:00:30',to:'24:00:00',data:{target:'Guests',extra:42}}]);
});

test('an old humidity slot remains readable and survives a time change',{skip:!source},async t=>{
  const page = await dashboard(t);
  await page.evaluate(()=>{
    window.base.language = 'en';
    window.plan.monday = [{from:'00:00:15',to:'24:00:00',data:{target:'humidite',extra:42}}];
    window.show('schedule',{climate_entity:'climate.office',temperature_humide:19});
  });
  const slot = page.locator('.slot').last();
  assert.match(await slot.innerText(),/Humidity.*19/);
  await slot.click();
  assert.equal(await page.locator('.choice[data-tone=humidite]').count(),0);
  assert.equal(await page.locator('.choice[aria-pressed=true]').innerText(),'Keep existing slot');
  await page.getByLabel('Start · seconds').selectOption('30');
  await page.locator('.save').click();
  assert.deepEqual(await page.evaluate(()=>window.plan.monday),[{from:'00:00:30',to:'24:00:00',data:{target:'humidite',extra:42}}]);
});

test('legacy slots require an explicit choice without rewriting unrelated slots or filling gaps',{skip:!source},async t=>{
  const page = await dashboard(t);
  await page.evaluate(()=>{
    document.querySelector('main').style.width='320px';
    window.plan.monday[0].data = {other:'retain'};
    window.plan.tuesday = [{from:'02:00',to:'06:00'}];
    window.show('schedule');
  });
  const save = page.locator('.save');
  await page.locator('.copy').click();
  await page.locator('.targets input').first().check();
  assert.ok(await save.isDisabled());
  await page.locator('.cancel').click();
  await page.locator('.slot').last().click();
  await page.getByLabel('Début · heures').selectOption('16');
  assert.ok(await save.isDisabled());
  assert.match(await page.locator('.validation').innerText(),/voisin/);
  await page.locator('.cancel').click();
  await page.locator('.slot').first().click();
  assert.equal(await page.locator('.choice[aria-pressed=true],.split').count(),0);
  assert.match(await page.locator('.validation').innerText(),/Choisis un profil/);
  await page.getByLabel('Début · heures').selectOption('8');
  assert.ok(await save.isDisabled());
  assert.equal(await page.evaluate(()=>window.historyCalls.some(c=>c.type==='schedule/update')),false);
  await page.locator('.choice[data-tone=idle]').tap();
  assert.equal(await page.locator('.check:visible').count(),0);
  await save.click();
  assert.deepEqual(await page.evaluate(()=>window.plan.monday[0]),{from:'08:00',to:'17:00:00',data:{other:'retain',target:'idle'}});
  assert.deepEqual(await page.evaluate(()=>window.plan.tuesday),[{from:'02:00',to:'06:00'}]);
  assert.match(await page.locator('.slot').first().innerText(),/Hors plage/);
});

test('stale or invalid drafts do not overwrite a remote change',{skip:!source},async t=>{
  const page = await dashboard(t);
  await page.evaluate(()=>window.show('schedule'));
  await page.locator('.slot').first().click();
  const end = page.getByLabel('Fin · heures');
  await end.selectOption('18');
  await page.getByLabel('Fin · minutes').selectOption('30');
  await page.getByLabel('Ajuster les créneaux voisins').uncheck();
  assert.equal(await page.locator('.save').isDisabled(),true);
  await end.selectOption('16');
  await page.evaluate(()=>window.plan.name='Modified elsewhere');
  await page.locator('.save').click();
  await page.locator('.validation').filter({hasText:'modifié ailleurs'}).waitFor();
  assert.equal(await end.inputValue(),'16');
  await page.evaluate(()=>{ plan.monday[0].data.target='home'; });
  await page.locator('.cancel').click();
  await page.locator('.slot[data-tone=home]').nth(1).waitFor();
  assert.equal(await page.evaluate(()=>historyCalls.filter(m=>m.type==='schedule/list').length),3);
  assert.equal(await page.evaluate(()=>window.historyCalls.some(m=>m.type==='schedule/update')),false);
});

test('a failed room read offers Retry only until a successful read, also in a thermostat dialog',{skip:!source},async t=>{
  const page = await dashboard(t,false);
  for (const kind of ['schedule','thermostat']) {
    await page.evaluate(kind=>{
      window.historyCalls.length = 0;
      window.base.callWS = async msg => {
        historyCalls.push(msg);
        if (historyCalls.length===1) throw Error('Offline');
        return {response:{'schedule.office':structuredClone(plan)}};
      };
      window.show(kind,{schedule_entity:'schedule.office'});
    },kind);
    if (kind==='thermostat') await page.locator('.open-schedule').tap();
    const retry = page.getByRole('button',{name:'Réessayer'});
    await retry.waitFor();
    assert.equal(await page.locator('signature-schedule .header .refresh').count(),0);
    await retry.tap();
    await page.locator('.slot').first().waitFor();
    assert.ok(await retry.isHidden());
    assert.deepEqual(await page.evaluate(()=>historyCalls.map(c=>c.service)),['get_schedule','get_schedule']);
    if (kind==='thermostat') await page.locator('.close').tap();
  }
});

test('a schedule change during editing is picked up on cancel without replacing the draft',{skip:!source},async t=>{
  const page = await dashboard(t);
  await page.evaluate(()=>window.show('schedule'));
  await page.locator('.slot').first().click();
  await page.locator('.choice[data-tone=night]').tap();
  await page.evaluate(()=>{
    plan.monday[0].data.target='home';
    const entity = {...base.states['schedule.office']};
    card.hass = {...base,states:{...base.states,'schedule.office':entity}};
  });
  assert.equal(await page.locator('.choice[aria-pressed=true]').getAttribute('data-tone'),'night');
  const reads = () => page.evaluate(()=>historyCalls.filter(m=>m.type==='schedule/list').length);
  assert.equal(await reads(),1);
  await page.locator('.cancel').click();
  await page.locator('.slot[data-tone=home]').nth(1).waitFor();
  assert.equal(await reads(),2);
  await page.locator('.slot').first().click();
  await page.locator('.cancel').click();
  assert.equal(await reads(),2);
});

test('read-only week stays usable without admin privileges',{skip:!source},async t=>{
  const page = await dashboard(t,false);
  await page.evaluate(()=>window.show('schedule',{profiles_entity:'input_text.room'}));
  assert.equal(await page.locator('.profiles').count(),0);
  await page.locator('.day').nth(3).click();
  assert.match(await page.locator('.bar').innerText(),/Créneaux en lecture seule/);
  assert.equal(await page.locator('button.slot,.copy').count(),0);
  assert.deepEqual(await page.evaluate(()=>window.historyCalls.map(c=>c.service)),['get_schedule']);
});

test('the real source follows order updates on mobile without changing the selected day or planned value',{skip:!source},async t=>{
  const page = await dashboard(t,false);
  await page.setViewportSize({width:320,height:680});
  await page.evaluate(()=>{
    window.base.states['automation.heat'] = {state:'on'};
    window.base.states['input_text.order'] = {state:'{"order":"heat;20.5","source":"schedule","profile":"idle"}'};
    window.show('thermostat',{schedule_entity:'schedule.office',temperature_idle:20.5,
      order_entity:'input_text.order',automation_entity:'automation.heat'});
  });
  await page.locator('.open-schedule').click();
  const header = page.locator('signature-schedule .title .origin');
  await header.waitFor();
  assert.equal(await header.innerText(),'Planning · Éco');
  const eco = await header.evaluate(el=>{
    const style = getComputedStyle(el);
    const segment = el.getRootNode().querySelector('.segment[data-tone=idle]');
    return {match:style.getPropertyValue('--tone') === getComputedStyle(segment).getPropertyValue('--tone'),
      rounded:parseFloat(style.borderRadius) >= el.clientHeight/2,background:style.backgroundColor};
  });
  assert.ok(eco.match && eco.rounded);
  await page.locator('.day').nth(3).click();
  for (const [order,reason,tone] of [
    [{order:'heat;20.5',manual:true},'Réglage manuel','manual'],
    [{order:'heat;20.5',source:'night',profile:'night'},'Mode Nuit','night'],
    [{order:'heat;20.5',source:'override',profile:'home'},'Forçage · Confort','home'],
    [{order:'heat;18',source:'schedule',profile:'night',pending:true},'Planning · Nuit','night'],
    [{order:'heat;20.5',pending:true},'En attente',''],
    [{order:'heat;20.5',resume:true},'En attente',''],
    [{order:'heat;20.5'},'Origine indisponible',''],
  ]) {
    await page.evaluate(data=>{
      card.hass={...card.hass,states:{...card.hass.states,'input_text.order':{state:JSON.stringify(data)}}};
    },order);
    assert.equal(await header.innerText(),reason);
    assert.equal(await header.getAttribute('data-tone'),tone);
    assert.equal(await header.locator('.confirmation').count(),order.pending ? 1 : 0);
    assert.notEqual(await header.evaluate(el=>getComputedStyle(el).backgroundColor),eco.background);
    assert.match(await page.locator('signature-schedule .current').innerText(),/Éco · 20,5/);
    assert.equal(await page.locator('.bar strong').innerText(),'Jeudi');
  }
  await page.evaluate(()=>{card.hass={...card.hass,states:{...card.hass.states,'automation.heat':{state:'off'}}};});
  assert.equal(await header.innerText(),'Réglage manuel');
  assert.deepEqual(await page.evaluate(()=>historyCalls.map(m=>m.service)),['get_schedule']);
});

test('standalone schedule shows the order source and preserves a draft across changes',{skip:!source},async t=>{
  const page = await dashboard(t);
  await page.evaluate(()=>{
    window.base.states['input_text.order']={state:'{"order":"heat;20.5","source":"vacation"}'};
    window.show('schedule',{climate_entity:'climate.office',order_entity:'input_text.order'});
  });
  const subtitle = page.locator('.title .origin');
  assert.equal(await subtitle.innerText(),'Vacances');
  await page.locator('button.slot').first().click();
  await page.locator('.choice[data-tone=night]').tap();
  await page.evaluate(()=>{card.hass={...card.hass,states:{...card.hass.states,
    'input_text.order':{state:'{"order":"heat;20.5","source":"humidity"}'}}};});
  assert.equal(await subtitle.innerText(),'Humidité');
  assert.ok(await page.locator('.save').isEnabled());
  assert.equal(await page.locator('.choice[data-tone=night]').getAttribute('aria-pressed'),'true');
});

test('graphical editors expose the optional schedule and domain filters',{skip:!source},async t=>{
  const page = await dashboard(t);
  const fields = await page.evaluate(async()=>{
    customElements.define('ha-form',class extends HTMLElement {});
    const found = [];
    for (const kind of ['thermostat','schedule']) {
      const editor = await customElements.get('signature-'+kind).getConfigElement();
      editor.hass = window.base;
      editor.setConfig({type:'custom:signature-'+kind});
      document.body.append(editor);
      const root = editor.shadowRoot;
      if (kind==='thermostat') root.querySelector('[data-focus=schedule]').click();
      const form = root.querySelector('ha-form');
      if (form.schema.some(f=>f.name==='schedule_view')) throw Error('Obsolete view selector');
      const fields = [...root.querySelectorAll('ha-form')].flatMap(f=>f.schema.map(field=>field.name));
      if (!fields.includes('temperature_home') || fields.includes('temperature_humide')) throw Error('Unexpected profile fields');
      const entity = form.schema.find(f=>f.name==='profiles_entity');
      if (entity?.selector.entity.filter[0].domain!=='input_text') throw Error('Missing profile helper');
      const order = form.schema.find(f=>f.name==='order_entity');
      if (order?.selector.entity.filter[0].domain!=='input_text') throw Error('Missing last order helper');
      const field = form.schema[0];
      let change;
      editor.addEventListener('config-changed',ev=>{ change=ev.detail.config; });
      form.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{[field.name]:'schedule.office'}}}));
      found.push([field.name,field.selector.entity.filter[0].domain,change[field.name]]);
      editor.remove();
    }
    return found;
  });
  assert.deepEqual(fields,[['schedule_entity','schedule','schedule.office'],['entity','schedule','schedule.office']]);
});

test('unavailable schedules recover and late reads cannot reopen a closed dialog',{skip:!source},async t=>{
  const page = await dashboard(t);
  await page.evaluate(()=>{
    const send = window.base.callWS;
    window.base.callWS = msg => msg.type === 'schedule/list'
      ? new Promise(resolve=>{ window.done = () => resolve(send(msg)); }) : send(msg);
    window.show('thermostat',{schedule_entity:'schedule.office'});
    window.card.hass = {...window.base,states:{...window.base.states,'schedule.office':{state:'unavailable',attributes:{}}}};
  });
  await page.locator('.open-schedule').click();
  assert.match(await page.locator('.notice').innerText(),/indisponible/);
  assert.deepEqual(await page.evaluate(()=>window.historyCalls),[]);
  await page.evaluate(()=>{window.card.hass=window.base;});
  await page.locator('.notice').filter({hasText:'Chargement'}).waitFor();
  await page.locator('.close').click();
  await page.evaluate(()=>window.done());
  assert.equal(await page.locator('dialog').count(),0);
  assert.equal(await page.locator('.open-schedule').count(),1);
});

test('dashboard previews cannot change native helpers, including through the thermostat dialog',{skip:!source},async t=>{
  const page = await dashboard(t);
  await page.evaluate(()=>{
    window.show('thermostat',{schedule_entity:'schedule.office'});
    window.card.preview=true;
  });
  await page.locator('.open-schedule').click();
  await page.locator('.slot').first().waitFor();
  assert.equal(await page.locator('button.slot,.copy').count(),0);
  await page.evaluate(()=>{window.card.preview=false;});
  await page.locator('button.slot').first().click();
  await page.locator('.choice[data-tone=night]').tap();
  await page.evaluate(()=>{window.card.editMode=true;});
  assert.equal(await page.locator('button.slot,.save,.copy').count(),0);
  assert.ok(await page.evaluate(()=>window.historyCalls.every(m=>m.type!=='schedule/update')));
});

async function profilesDashboard(t,kind,raw,{admin=true,pin}={}) {
  const page = await dashboard(t,admin);
  await page.evaluate(({kind,raw,pin})=>{
    const helper = 'input_text.room';
    window.setProfiles = (state,max=255) => {
      const states = {...window.base.states,[helper]:{state,attributes:{max}}};
      if (window.card) window.card.hass = {...window.base,states};
      else window.base.states = states;
    };
    window.setProfiles(raw);
    window.base.callService = async (domain,service,data)=>{
      window.historyCalls.push({domain,service,...data});
      window.setProfiles(data.value);
    };
    window.show(kind,{pin,...(kind==='thermostat'?{schedule_entity:'schedule.office'}:{}),
      profiles_entity:helper,temperature_night:17,temperature_away:16,temperature_humide:19});
  },{kind,raw,pin});
  if (kind==='thermostat') await page.locator('.open-schedule').click();
  await page.locator('.profiles').waitFor();
  await page.evaluate(()=>window.historyCalls.length=0);
  return page;
}

test('non-admin thermostat saves profiles with PIN and leaves the week read-only',{skip:!source},async t=>{
  const page = await profilesDashboard(t,'thermostat','{"extra":42,"idle":18}',{admin:false,pin:{code:'1234'}});
  await page.locator('.profiles').tap();
  await page.locator('.profile-editor [data-tone=idle] .increase').tap();
  await page.locator('.save').tap();
  const input = page.getByRole('dialog',{name:'Code requis'}).locator('input');
  await input.waitFor();
  assert.deepEqual(await page.evaluate(()=>window.historyCalls),[]);
  await input.pressSequentially('1234');
  await input.press('Enter');
  await page.locator('.profiles').waitFor();
  assert.match(await page.locator('signature-schedule .current').innerText(),/Éco · 18,5/);
  assert.equal(await page.locator('button.slot,.copy').count(),0);
  const calls = await page.evaluate(()=>window.historyCalls);
  assert.deepEqual(calls,[{domain:'input_text',service:'set_value',entity_id:'input_text.room',
    value:JSON.stringify({extra:42,idle:18.5,home:20.5,night:17,away:16})}]);
});

test('non-admin profiles keep the draft on permission errors and stop in edit mode',{skip:!source},async t=>{
  const page = await profilesDashboard(t,'schedule','{"idle":18}',{admin:false});
  await page.evaluate(()=>{
    window.base.callService = async (domain,service)=>{
      window.historyCalls.push({domain,service});
      throw Error('Unauthorized');
    };
  });
  await page.locator('.profiles').click();
  await page.locator('.profile-editor [data-tone=idle] .increase').click();
  await page.locator('.save').click();
  assert.match(await page.locator('.validation').innerText(),/droits/);
  assert.equal(await page.locator('[data-tone=idle] input').inputValue(),'18.5');
  await page.evaluate(()=>{window.card.editMode=true;});
  await page.locator('.save').waitFor({state:'detached'});
  assert.equal(await page.locator('.profiles,button.slot,.copy').count(),0);
  assert.deepEqual(await page.evaluate(()=>window.historyCalls),[{domain:'input_text',service:'set_value'}]);
});

test('profile editing seeds a new helper, keeps the frame and sends only one JSON write',{skip:!source},async t=>{
  const page = await profilesDashboard(t,'thermostat','unknown');
  const dialog = page.locator('dialog');
  const frame = await dialog.boundingBox();
  await page.locator('.profiles').tap();
  assert.deepEqual(await dialog.boundingBox(),frame);
  assert.equal(await page.locator('.profile-row:visible').count(),5);
  assert.equal(await page.getByRole('spinbutton',{name:'Vacances (°C)'}).inputValue(),'');
  assert.equal(await page.locator('.profile-editor input[type=checkbox]').count(),0);
  assert.ok(await page.locator('.save').isEnabled());
  await page.locator('[data-tone=idle] .increase').tap();
  await page.locator('.cancel').tap();
  assert.deepEqual(await page.evaluate(()=>window.historyCalls),[]);
  await page.locator('.profiles').tap();
  const idle = page.locator('[data-tone=idle] input');
  assert.equal(await idle.inputValue(),'18');
  for (const invalid of ['','9','18.2','26']) {
    await idle.fill(invalid);
    assert.ok(await page.locator('.save').isDisabled());
  }
  await idle.fill('18.5');
  await page.locator('.save').tap();
  await page.locator('.profiles').waitFor();
  assert.match(await page.locator('signature-schedule .current').innerText(),/Éco · 18,5/);
  const calls = await page.evaluate(()=>window.historyCalls);
  assert.deepEqual(calls,[{domain:'input_text',service:'set_value',entity_id:'input_text.room',
    value:JSON.stringify({home:20.5,idle:18.5,night:17,away:16})}]);
  await page.locator('.slot').first().tap();
  await page.evaluate(()=>window.setProfiles('{"home":21,"idle":19.5}'));
  assert.match(await page.locator('.choice[data-tone=idle]').innerText(),/19,5/);
  assert.ok(await page.locator('.save').isDisabled());
});

test('standalone profiles preserve extra keys and reject stale edits, bad JSON and short helpers',{skip:!source},async t=>{
  const page = await profilesDashboard(t,'schedule','{"extra":42,"idle":20}');
  assert.match(await page.locator('.current').innerText(),/Éco · 20/);
  await page.locator('.profiles').click();
  await page.evaluate(()=>window.setProfiles('{"extra":42,"idle":21}'));
  await page.locator('.save').click();
  assert.match(await page.locator('.validation').innerText(),/ailleurs/);
  await page.locator('.cancel').click();
  await page.evaluate(()=>window.setProfiles('{"extra":42,"idle":21}',30));
  await page.locator('.profiles').click();
  assert.ok(await page.locator('.save').isDisabled());
  await page.locator('.cancel').click();
  for (const raw of ['unavailable','[','[]']) {
    await page.evaluate(value=>window.setProfiles(value),raw);
    assert.ok(await page.locator('.profiles').isDisabled());
    assert.match(await page.locator('.current').innerText(),/Éco · 18/);
  }
  assert.deepEqual(await page.evaluate(()=>window.historyCalls),[]);
  await page.evaluate(()=>window.setProfiles('{"extra":42,"idle":21}'));
  await page.locator('.profiles').click();
  await page.locator('.save').click();
  await page.locator('.profiles').waitFor();
  const [call] = await page.evaluate(()=>window.historyCalls);
  assert.deepEqual(JSON.parse(call.value),{extra:42,home:20.5,idle:21,night:17,away:16});
});

test('a vacation temperature alone enables the room, clearing it removes both keys',{skip:!source},async t=>{
  const original = {home:20.5,idle:20.5,night:19.5,away:18.5,humidite:21.5};
  const page = await profilesDashboard(t,'thermostat',JSON.stringify(original));
  await page.evaluate(raw=>window.setProfiles(raw,100),JSON.stringify(original));
  const toggle = page.locator('.profile-editor input[type=checkbox]');
  const degrees = page.locator('[data-tone=vacances] input');
  const hours = page.locator('[data-tone=avance_h] input');
  await page.locator('.profiles').tap();
  assert.equal(await toggle.count(),0);
  assert.equal(await degrees.inputValue(),'');
  assert.ok(await hours.isHidden());
  assert.ok(await page.locator('.save').isDisabled());
  assert.ok(await page.locator('[data-tone=vacances] .decrease').isDisabled());
  await page.locator('[data-tone=vacances] .increase').tap();
  assert.equal(await degrees.inputValue(),'17');
  assert.equal(await hours.inputValue(),'2');
  await page.locator('[data-tone=avance_h] .increase').tap();
  assert.equal(await hours.inputValue(),'2.5');
  assert.match(await page.locator('.vacation .caption').innerText(),/2 h 30/);
  for (const bad of ['', '-1','24.5','2.3']) {
    await hours.fill(bad);
    assert.ok(await page.locator('.save').isDisabled());
  }
  await hours.fill('23.5');
  await degrees.fill('16.1');
  assert.ok(await page.locator('.save').isDisabled());
  await degrees.fill('16.5');
  await page.locator('.save').tap();
  await page.locator('.profiles').waitFor();
  const calls = await page.evaluate(()=>window.historyCalls);
  assert.deepEqual(calls,[{domain:'input_text',service:'set_value',entity_id:'input_text.room',
    value:JSON.stringify({...original,vacances:16.5,avance_h:23.5})}]);
  assert.ok(calls[0].value.length<=100);
  await page.locator('.profiles').tap();
  assert.equal(await toggle.count(),0);
  assert.equal(await hours.inputValue(),'23.5');
  assert.equal(await degrees.inputValue(),'16.5');
  assert.ok(await page.locator('.save').isDisabled());
  await hours.fill('0');
  await page.locator('.save').tap();
  await page.locator('.profiles').tap();
  assert.equal(await hours.inputValue(),'0');
  assert.match(await page.locator('.vacation .caption').innerText(),/Aucune anticipation/);
  await degrees.fill('');
  assert.ok(await hours.isHidden());
  assert.match(await page.locator('.vacation .caption').innerText(),/Absent/);
  await page.locator('.save').tap();
  await page.locator('.profiles').waitFor();
  assert.deepEqual(await page.evaluate(()=>JSON.parse(window.historyCalls.at(-1).value)),original);
});

test('a non-admin can type a vacation temperature directly, cancel and clear it',{skip:!source},async t=>{
  const original = {home:20.5,idle:18,night:17,away:16,extra:42};
  const page = await profilesDashboard(t,'thermostat',JSON.stringify(original),{admin:false});
  const degrees = page.getByRole('spinbutton',{name:'Vacances (°C)'});
  const hours = page.getByRole('spinbutton',{name:'Anticipation (h)'});
  await page.locator('.profiles').tap();
  await degrees.fill('16.5');
  assert.equal(await hours.inputValue(),'2');
  await page.locator('.cancel').tap();
  assert.deepEqual(await page.evaluate(()=>window.historyCalls),[]);
  await page.locator('.profiles').tap();
  assert.equal(await degrees.inputValue(),'');
  await page.locator('[data-tone=vacances] .increase').tap();
  assert.equal(await degrees.inputValue(),'16');
  for (const bad of ['9.5','25.5','18.3']) {
    await degrees.fill(bad);
    assert.ok(await page.locator('.save').isDisabled());
  }
  await degrees.fill('16.5');
  await page.locator('.save').tap();
  await page.locator('.profiles').tap();
  await degrees.fill('');
  await degrees.press('-');
  assert.ok(await page.locator('.save').isDisabled());
  await degrees.press('Backspace');
  await page.locator('.save').tap();
  await page.locator('.profiles').waitFor();
  assert.deepEqual(await page.evaluate(()=>window.historyCalls.map(c=>[c.domain,c.service,JSON.parse(c.value)])),[
    ['input_text','set_value',{...original,vacances:16.5,avance_h:2}],
    ['input_text','set_value',original],
  ]);
  assert.equal(await page.locator('button.slot,.copy').count(),0);
});

test('a vacation temperature without lead time stays unchanged on unrelated edits',{skip:!source},async t=>{
  const original = {home:20.5,idle:18,night:17,away:16,vacances:15};
  const page = await profilesDashboard(t,'schedule',JSON.stringify(original));
  await page.locator('.profiles').click();
  assert.equal(await page.locator('[data-tone=avance_h] input').inputValue(),'0');
  assert.ok(await page.locator('.save').isDisabled());
  await page.locator('.profile-editor [data-tone=idle] .increase').click();
  await page.locator('.save').click();
  await page.locator('.profiles').waitFor();
  assert.deepEqual(await page.evaluate(()=>JSON.parse(window.historyCalls.at(-1).value)),{...original,idle:18.5});
});

test('vacation settings in a standalone schedule preserve other keys and do not edit slots',{skip:!source},async t=>{
  const page = await profilesDashboard(t,'schedule','{"extra":42,"vacances":16,"avance_h":4}');
  await page.locator('.profiles').click();
  assert.equal(await page.locator('[data-tone=avance_h] input').inputValue(),'4');
  await page.locator('[data-tone=avance_h] .decrease').click();
  await page.locator('.save').click();
  await page.locator('.profiles').waitFor();
  const calls = await page.evaluate(()=>window.historyCalls);
  assert.equal(calls.length,1);
  assert.deepEqual(JSON.parse(calls[0].value),{extra:42,vacances:16,avance_h:3.5,home:20.5,idle:18,night:17,away:16});
  await page.locator('.slot').first().click();
  assert.equal(await page.locator('.choice[data-tone=vacances]').count(),0);
});
