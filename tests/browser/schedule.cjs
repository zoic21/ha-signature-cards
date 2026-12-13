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
    assert.equal(await card.locator('ha-card').evaluate(el=>getComputedStyle(el).borderRadius),'19px');
    const position = await card.locator('.marker').evaluate(el=>parseFloat(el.style.left));
    assert.ok(Math.abs(position-15.5/24*100)<0.001);
    await card.locator('.day').nth(1).tap();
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

test('week aligns seven days, uses HA time and opens day details without another read',{skip:!source},async t=>{
  const page = await dashboard(t);
  await page.evaluate(()=>{
    document.querySelector('main').style.width='336px';
    window.plan.saturday=[{from:'08:45',to:'11:30',data:{target:19.5}}];
    window.show('schedule',{climate_entity:'climate.office'});
  });
  assert.equal(await page.locator('.week-grid').count(),0);
  await page.locator('.view-week').tap();
  assert.equal(await page.locator('.week-day').count(),7);
  assert.equal(await page.locator('.day').first().isVisible(),false);
  assert.equal(await page.locator('.week-slot[aria-pressed=true]').innerText(),'18°');
  assert.match(await page.locator('.week-legend').innerText(),/Confort/);
  const geometry = await page.locator('.week-grid').evaluate(grid=>{
    const heads = [...grid.querySelectorAll('.week-day')];
    const columns = [...grid.querySelectorAll('.week-column')];
    const aligned = columns.every((column,i) =>
      Math.abs(column.getBoundingClientRect().x-heads[i].getBoundingClientRect().x)<1);
    const area = columns[5].getBoundingClientRect();
    const cell = columns[5].querySelector('[data-tone=fixed]').getBoundingClientRect();
    return {aligned,top:(cell.top-area.top)/area.height,height:cell.height/area.height,
      marker:parseFloat(columns[0].querySelector('.week-now').style.top)};
  });
  assert.ok(geometry.aligned);
  assert.ok(Math.abs(geometry.top-8.75/24)<.001);
  assert.ok(Math.abs(geometry.height-2.75/24)<.001);
  assert.ok(Math.abs(geometry.marker-15.5/24*100)<.001);
  const fixed = page.locator('.week-slot[data-tone=fixed]');
  await fixed.tap();
  assert.match(await page.locator('.slot').innerText(),/Samedi\s*08:45 – 11:30\s*19,5/);
  await page.evaluate(()=>{window.card.hass={...window.base,states:{...window.base.states,
    'climate.office':{state:'heat',attributes:{temperature:22}}}};});
  assert.match(await page.locator('.setpoint').innerText(),/22/);
  assert.equal(await fixed.getAttribute('aria-pressed'),'true');
  await page.locator('.slot').tap();
  assert.ok(await page.locator('.view-switch').isHidden());
  await page.locator('.cancel').tap();
  assert.equal(await fixed.getAttribute('aria-pressed'),'true');
  await page.locator('.week-day').nth(5).tap();
  assert.equal(await page.locator('.view-day').getAttribute('aria-pressed'),'true');
  assert.equal(await page.locator('.bar strong').innerText(),'Samedi');
  assert.equal(await page.locator('.slot').count(),3);
  assert.deepEqual(await page.evaluate(()=>window.historyCalls.map(m=>m.type)),['config/entity_registry/get','schedule/list']);
});

test('thermostat can open directly on the week and add a slot to the selected day',{skip:!source},async t=>{
  const page = await dashboard(t);
  await page.setViewportSize({width:320,height:568});
  await page.evaluate(()=>window.show('thermostat',{schedule_entity:'schedule.office',schedule_view:'week'}));
  await page.locator('.open-schedule').tap();
  const sunday = page.locator('.week-column').last();
  await sunday.locator('.week-slot').tap();
  assert.equal(await page.locator('.view-week').getAttribute('aria-pressed'),'true');
  assert.ok(await page.locator('dialog').evaluate(el=>el.scrollWidth===el.clientWidth));
  assert.match(await page.locator('.slot').innerText(),/Dimanche\s*00:00 – 24:00\s*Hors plage/);
  await page.locator('.slot').tap();
  assert.match(await page.locator('legend').innerText(),/Dimanche/);
  await page.locator('input[type=time]').first().fill('07:30');
  await page.locator('input[type=time]').last().fill('09:30');
  await page.locator('.save').tap();
  await sunday.locator('[data-tone=home]').waitFor();
  assert.equal(await sunday.locator('.week-slot').count(),3);
  assert.equal(await sunday.locator('[data-tone=home]').getAttribute('aria-pressed'),'true');
  assert.match(await page.locator('.slot').innerText(),/07:30 – 09:30/);
  assert.deepEqual(await page.evaluate(()=>window.plan.sunday),[{from:'07:30',to:'09:30',data:{target:'home'}}]);
  assert.equal(await page.evaluate(()=>window.historyCalls.filter(m=>m.type==='schedule/update').length),1);
  await page.locator('.view-day').tap();
  assert.equal(await page.locator('.bar strong').innerText(),'Dimanche');
  await page.locator('.view-week').tap();
  assert.equal(await sunday.locator('[data-tone=home]').getAttribute('aria-pressed'),'true');
});

test('read-only week gives keyboard access to short slots and full labels on narrow cards',{skip:!source},async t=>{
  const page = await dashboard(t,false);
  await page.evaluate(()=>{
    document.querySelector('main').style.width='260px';
    window.base.language='en';
    window.plan.friday=[{from:'11:00',to:'11:10',data:{target:'night'}}];
    window.show('schedule',{schedule_view:'week'});
  });
  const cell = page.getByRole('button',{name:'Friday · 11:00 – 11:10 · Night'});
  await cell.press('Enter');
  assert.equal(await page.locator('.view-week').innerText(),'Week');
  assert.ok(await cell.locator('.week-value').isHidden());
  assert.match(await page.locator('.slot').innerText(),/Friday\s*11:00 – 11:10\s*Night/);
  assert.equal(await page.locator('button.slot,.copy,.save').count(),0);
  assert.ok(await page.locator('ha-card').evaluate(el=>el.scrollWidth===el.clientWidth));
  await page.locator('.view-day').click();
  assert.match(await page.locator('.bar').innerText(),/Read only/);
  assert.deepEqual(await page.evaluate(()=>window.historyCalls.map(c=>c.service)),['get_schedule']);
});

test('native editor previews linked blocks, preserves metadata and requires explicit saves',{skip:!source},async t=>{
  const page = await dashboard(t);
  await page.evaluate(()=>{
    document.querySelector('main').style.width='320px';
    window.show('schedule',{climate_entity:'climate.office'});
  });
  const slots = page.locator('.slot');
  await slots.first().click();
  await page.locator('select').selectOption('number');
  await page.locator('input[type=number]').fill('19.5');
  await page.locator('input[type=time]').last().fill('16:00');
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
  await page.locator('.day').nth(1).click();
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
  await page.locator('select').selectOption('none');
  await page.locator('.cancel').click();
  assert.match(await slots.first().innerText(),/Confort/);
  assert.equal(await page.evaluate(()=>window.historyCalls.filter(m=>m.type==='schedule/update').length),5);
});

test('stale or invalid drafts do not overwrite a remote change',{skip:!source},async t=>{
  const page = await dashboard(t);
  await page.evaluate(()=>window.show('schedule'));
  await page.locator('.slot').first().click();
  const end = page.locator('input[type=time]').last();
  await end.fill('18:30');
  await page.locator('.check input').uncheck();
  assert.equal(await page.locator('.save').isDisabled(),true);
  await end.fill('16:30');
  await page.evaluate(()=>window.plan.name='Modified elsewhere');
  await page.locator('.save').click();
  await page.locator('.validation').filter({hasText:'modifié ailleurs'}).waitFor();
  assert.equal(await page.evaluate(()=>window.historyCalls.some(m=>m.type==='schedule/update')),false);
});

test('read-only week stays usable without admin privileges',{skip:!source},async t=>{
  const page = await dashboard(t,false);
  await page.evaluate(()=>window.show('schedule'));
  await page.locator('.day').nth(3).click();
  assert.match(await page.locator('.bar').innerText(),/Lecture seule/);
  assert.equal(await page.locator('button.slot,.copy').count(),0);
  assert.deepEqual(await page.evaluate(()=>window.historyCalls.map(c=>c.service)),['get_schedule']);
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
      const field = form.schema[0];
      const view = form.schema.find(f=>f.name==='schedule_view');
      let change;
      editor.addEventListener('config-changed',ev=>{ change=ev.detail.config; });
      form.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{[field.name]:'schedule.office',schedule_view:'week'}}}));
      found.push([field.name,field.selector.entity.filter[0].domain,change[field.name],
        view.selector.select.options.map(o=>o.value),change.schedule_view]);
      editor.remove();
    }
    return found;
  });
  assert.deepEqual(fields,['schedule_entity','entity'].map(name=>[name,'schedule','schedule.office',['day','week'],'week']));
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
  await page.locator('select').selectOption('night');
  await page.evaluate(()=>{window.card.editMode=true;});
  assert.equal(await page.locator('button.slot,.save,.copy').count(),0);
  assert.ok(await page.evaluate(()=>window.historyCalls.every(m=>m.type!=='schedule/update')));
});
