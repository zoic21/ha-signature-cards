const assert = require('node:assert/strict');
const path = require('node:path');
const {test} = require('node:test');
const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const fixture = source && require(path.resolve(source, 'styles/test/browser.cjs')).fixture;
const loadBundle = require('../helpers/load-bundle.cjs');

async function dashboard(t, options) {
  const page = await fixture(t, {prepare:null,...options});
  await page.setContent('<!doctype html><main></main>');
  await loadBundle(page);
  await page.evaluate(() => {
    let host;
    const events = window.commands = [];
    window.actionTargets = [];
    document.addEventListener('hass-action', e => {
      events.push(e.detail.config.tap_action);
      window.actionTargets.push(e.detail.config.entity);
    });
    const make = (entity_id,state,attributes) => ({entity_id,state,attributes});
    const states = {
      'input_select.house':make('input_select.house','Présent',{options:['Présent','Absent']}),
      'light.lounge':make('light.lounge','on',{brightness:128,supported_color_modes:['brightness']}),
      'climate.lounge':make('climate.lounge','heat',{current_temperature:20.4,temperature:20.5,min_temp:15,max_temp:25,target_temp_step:.5,supported_features:1,hvac_action:'heating'}),
      'cover.lounge':make('cover.lounge','open',{current_position:44,supported_features:15}),
      'media_player.lounge':make('media_player.lounge','playing',{media_title:'Concert',supported_features:16389,volume_level:.4,
        media_position:60,media_duration:150,media_position_updated_at:new Date(Date.now()-65000).toISOString()}),
    };
    const templates = new Map();
    const connection = {subscribeMessage(callback, {template}) {
      templates.set(template, callback);
      return Promise.resolve(() => templates.delete(template));
    }};
    const hass={entities:{'sensor.pressure':{display_precision:2},'sensor.flow':{display_precision:1},'sensor.target':{display_precision:1}},states,user:{id:'qa'},connection,language:'fr'};
    window.templateResult = (template, result) => templates.get(template)({result});
    window.mount = config => {
      const tag = config.type.slice(7);
      if (host?.localName !== tag) {
        host = document.createElement(tag);
        document.querySelector('main').replaceChildren(host);
      }
      host.setConfig(config);
      host.hass = hass;
    };
    window.state = (id,state,attributes) => {const old=host.hass;host.hass={...old,states:{...old.states,[id]:make(id,state,attributes)}};};
  });
  return page;
}

test('Compact shows the selected option and the humidifier setpoint with one switch', {skip:!source}, async t => {
  const page = await dashboard(t);
  const host = page.locator('signature-compact');
  await page.evaluate(() => window.mount({type:'custom:signature-compact',entity:'input_select.house',name:'Mode',show_state:false}));
  assert.equal(await host.locator('.select-face .caption').textContent(), 'Présent');
  assert.equal(await host.locator('.secondary').isVisible(), false);

  await page.evaluate(() => {
    const entity = 'humidifier.test';
    window.mount({type:'custom:signature-compact',entity,controls:'humidity',show_state:false,sub_buttons_position:'end',
      sub_buttons:[{type:'switch',entity}]});
    window.state(entity,'on',{humidity:55,current_humidity:42,min_humidity:30,max_humidity:60,target_humidity_step:5});
  });
  const switches = host.getByRole('switch');
  assert.equal(await switches.count(), 1);
  assert.ok(await switches.evaluate(button => button.previousElementSibling === null &&
    button.parentElement.previousElementSibling.classList.contains('controls')));
  assert.equal(await host.locator('.control').nth(1).textContent(), '55 %');
  await host.getByRole('button',{name:'Augmenter',exact:true}).click();
  await switches.click();
  assert.deepEqual(await page.evaluate(() => window.commands.map(({action,perform_action,data}) => ({action,perform_action,data}))), [
    {action:'perform-action',perform_action:'humidifier.set_humidity',data:{humidity:60}},
    {action:'toggle',perform_action:undefined,data:undefined},
  ]);
});

test('Compact keeps the charge mode and chevron together before the power reading', {skip:!source}, async t => {
  const page = await dashboard(t);
  const mode = 'select.zappi_charge_mode';
  await page.evaluate(id => {
    window.mount({type:'custom:signature-compact', entity:'sensor.charge_plan', name:'Plan terminé',
      sub_buttons:[
        {type:'select', entity:id, name:'Mode', show_icon:false, show_background:false},
        {entity:'sensor.charger_power', name:'0,00 kW', show_icon:false, show_state:false}
      ]});
    window.state(id,'Eco+',{options:['Fast','Eco','Eco+','Stopped']});
  }, mode);

  const host = page.locator('signature-compact');
  const selector = host.locator('.sub.selector');
  assert.equal(await selector.locator('.caption').textContent(), 'Eco+');
  for (const width of [320, 740]) {
    await page.setViewportSize({width,height:350});
    const layout = await host.locator('.subs').evaluate(subs => {
      const caption = subs.querySelector('.select-face .caption').getBoundingClientRect();
      const chevron = subs.querySelector('.chevron').getBoundingClientRect();
      const power = subs.querySelector('.sub:not(.selector)').getBoundingClientRect();
      return {offset:(caption.top + caption.bottom - chevron.top - chevron.bottom) / 2,
        chevronAfterText:chevron.left >= caption.right, powerAfterChevron:power.left >= chevron.right};
    });
    assert.ok(Math.abs(layout.offset) < 1, 'Chevron and charge mode should share a line at ' + width + 'px');
    assert.ok(layout.chevronAfterText && layout.powerAfterChevron);
  }
  await selector.locator('select').selectOption('Fast');
  assert.deepEqual(await page.evaluate(() => window.commands), [
    {action:'perform-action',perform_action:'select.select_option',target:{entity_id:mode},data:{option:'Fast'}}
  ]);
});

test('Compact column selectors fill their button and center their caption through a slotted popup', {skip:!source}, async t => {
  const page = await dashboard(t);
  await page.evaluate(() => {
    customElements.define('ha-dropdown', class extends HTMLElement {
      constructor() {
        super();
        const popup = document.createElement('div');
        popup.style.display = 'contents';
        const trigger = document.createElement('slot');
        trigger.name = 'trigger';
        popup.append(trigger);
        this.attachShadow({mode:'open'}).append(popup);
      }
    });
    window.mount({
      type:'custom:signature-compact', entity:'sensor.power', compact_mode:'value', sub_button_columns:2,
      sub_buttons:[{
        type:'select', entity:'input_select.house', show_state:true, show_icon:false,
        subtitle:'Mode', subtitle_position:'inline',
      }],
    });
  });
  const selector = page.locator('signature-compact .sub.selector');
  for (const width of [320, 740]) {
    await page.setViewportSize({width,height:350});
    const {faceHeight,wrapperHeight,widthDifference,offset} = await selector.evaluate(wrapper => {
      const face = wrapper.querySelector('.select-face').getBoundingClientRect();
      const caption = wrapper.querySelector('.caption').getBoundingClientRect();
      const button = wrapper.getBoundingClientRect();
      return {
        faceHeight:face.height, wrapperHeight:button.height, widthDifference:button.width-face.width,
        offset:(caption.top+caption.bottom-button.top-button.bottom)/2,
      };
    });
    assert.ok(faceHeight >= 44 && wrapperHeight - faceHeight <= 2);
    assert.ok(widthDifference <= 2);
    assert.ok(Math.abs(offset) < 1);
  }
});

test('humidifier has a graduated setpoint and keeps its optional light accessible and independent', {skip:!source}, async t => {
  const page = await dashboard(t);
  await page.setViewportSize({width:320,height:680});
  const host = page.locator('signature-humidifier');
  const humidity = 'humidifier.diffuser';
  const light = 'light.diffuser';
  const type = 'custom:signature-humidifier';
  await page.evaluate(({type,humidity,light}) => {
    window.mount({type,entity:humidity,name:'Diffuseur',light_entity:light});
    window.state(humidity,'on',{humidity:55,current_humidity:42,min_humidity:30,max_humidity:75,target_humidity_step:5});
    window.state(light,'off',{supported_color_modes:['rgb']});
  }, {type,humidity,light});
  const switches = host.getByRole('switch');
  assert.equal(await host.locator('.device-row').first().getByRole('button').count(),1);
  assert.equal(await switches.count(),2);
  assert.equal(await host.locator('.light .palette').isVisible(),true);
  const lightLayout = () => host.locator('.light .device-row').evaluate(row => {
    const palette = row.querySelector('.palette').getBoundingClientRect();
    const toggle = row.querySelector('.switch').getBoundingClientRect();
    return {paletteTop:palette.top,toggleTop:toggle.top,hasOverflow:row.scrollWidth > row.clientWidth};
  });
  const narrow = await lightLayout();
  assert.ok(narrow.paletteTop > narrow.toggleTop && !narrow.hasOverflow);
  await page.setViewportSize({width:390,height:680});
  const inline = await lightLayout();
  assert.equal(inline.paletteTop,inline.toggleTop);
  assert.equal(inline.hasOverflow,false);
  assert.equal(await host.locator('.graduations .mark').count(),11);
  assert.equal(await host.locator('.graduations [data-major]').count(),3);
  assert.notEqual(await host.locator('.graduations').evaluate(el=>getComputedStyle(el).maskImage),'none');
  assert.equal(await host.locator('.knob').evaluate(el=>getComputedStyle(el).backgroundColor),'rgba(0, 0, 0, 0)');
  const ruler = host.getByRole('slider',{name:'Consigne d’humidité'});
  assert.equal(await ruler.inputValue(),'55');
  assert.equal(await ruler.getAttribute('min'),'30');
  assert.equal(await ruler.getAttribute('max'),'75');
  await ruler.press('ArrowRight');
  assert.equal(await ruler.inputValue(),'60');
  await switches.first().click();
  await switches.last().click();
  await host.getByRole('button',{name:'Mauve',exact:true}).click();
  const color = host.locator('input[type=color]');
  await color.evaluate(input => {input.value = '#17c49e'; input.dispatchEvent(new Event('change',{bubbles:true}));});
  assert.deepEqual(await page.evaluate(() => window.commands),[
    {action:'perform-action',perform_action:'humidifier.set_humidity',target:{entity_id:humidity},data:{humidity:60}},
    {action:'toggle'}, {action:'toggle'},
    {action:'perform-action',perform_action:'light.turn_on',target:{entity_id:light},data:{rgb_color:[186,154,235]}},
    {action:'perform-action',perform_action:'light.turn_on',target:{entity_id:light},data:{rgb_color:[23,196,158]}},
  ]);
  assert.deepEqual(await page.evaluate(() => window.actionTargets), [humidity,humidity,light,light,light]);
  await page.evaluate(({humidity,light}) => {
    window.state(humidity,'on',{humidity:65,min_humidity:30,max_humidity:75,target_humidity_step:5});
    window.state(light,'on',{supported_color_modes:['hs'],rgb_color:[186,154,235]});
  }, {humidity,light});
  assert.equal(await ruler.inputValue(),'65');
  assert.equal(await host.getByRole('button',{name:'Mauve',exact:true}).getAttribute('aria-pressed'),'true');
  await page.evaluate(light => window.state(light,'unavailable',{supported_color_modes:['rgb']}),light);
  assert.equal(await host.locator('.palette').isVisible(),true);
  assert.equal(await switches.last().isDisabled(),true);
  assert.equal(await color.isDisabled(),true);
  await page.evaluate(light => window.state(light,'on',{supported_color_modes:['brightness']}),light);
  assert.equal(await host.locator('.palette').isVisible(),false);
  assert.equal(await switches.last().isEnabled(),true);
  await page.evaluate(({type,humidity}) => {window.mount({type,entity:humidity}); window.state(humidity,'off',{});}, {type,humidity});
  assert.equal(await host.locator('.light').count(),0);
  assert.equal(await ruler.isVisible(),false);
  assert.equal(await switches.count(),1);
});

test('a cancelled PIN restores the reported selection, volume and brightness without a backend update', {skip:!source}, async t => {
  const page=await dashboard(t);
  const cases=[
    [{type:'custom:signature-compact',entity:'input_select.house'},'select','Présent','Absent'],
    [{type:'custom:signature-room',sub_buttons:[{type:'select',entity:'input_select.house'}]},'select','Présent','Absent'],
    [{type:'custom:signature-panel',entity:'media_player.lounge'},'input[type=range]','40','0'],
    [{type:'custom:signature-thermostat',entity:'climate.lounge'},'input[type=range]','20.5','15'],
    [{type:'custom:signature-cover',entity:'cover.lounge'},'input[type=range]','44','0'],
    [{type:'custom:signature-hue',mode:'brightness',entity:'light.lounge'},'input[type=range]','50','0'],
  ];
  const readings=[];
  for(const [config,selector,before,requested] of cases){
    await page.evaluate(config=>window.mount({...config,pin:{code:'1234'}}),config);
    const control=page.locator(config.type.slice(7)).locator(selector);
    assert.equal(await control.inputValue(),before);
    const request = async () => {
      if(selector==='select')await control.selectOption(requested);
      else await control.press('Home');
      await page.getByRole('dialog').waitFor();
    };
    await request();
    await page.keyboard.press('Escape');
    await page.getByRole('dialog').waitFor({state:'detached'});
    readings.push(await control.inputValue());
  }
  assert.deepEqual(await page.evaluate(()=>window.commands),[]);
  assert.deepEqual(readings,cases.map(c=>c[2]));
  const control = page.locator('signature-hue input[type=range]');
  assert.equal(await control.evaluate(el=>el.style.getPropertyValue('--brightness')),'50%');
  assert.equal(await page.locator('signature-hue .brightness output').textContent(),'50 %');
  await control.press('Home');
  const input = page.getByRole('dialog').locator('input');
  await input.focus(); await input.pressSequentially('1234'); await input.press('Enter');
  assert.deepEqual(await page.evaluate(()=>window.commands),[
    {action:'perform-action',perform_action:'light.turn_off',target:{entity_id:'light.lounge'}}
  ]);
  await page.evaluate(()=>window.state('light.lounge','off',{supported_color_modes:['brightness']}));
  assert.equal(await control.inputValue(),'0');
  assert.equal(await page.locator('signature-hue .brightness output').textContent(),'0 %');
});

test('cover and thermostat fill the same Sections row and align their rulers', {skip:!source}, async t => {
  const page = await dashboard(t);
  await page.evaluate(() => {
    window.mount({type:'custom:signature-cover',entity:'cover.lounge',name:'Volet',subtitle:'Auto'});
    const cover = document.querySelector('signature-cover');
    const thermostat = document.createElement('signature-thermostat');
    thermostat.setConfig({type:'custom:signature-thermostat',entity:'climate.lounge',name:'Chauffage · Auto'});
    thermostat.hass = cover.hass;
    const section = document.querySelector('main');
    section.style.cssText = 'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;max-width:500px;'
      + '--signature-name-font-size:17px;--signature-caption-font-size:14px';
    for (const card of [cover,thermostat]) {
      const cell = document.createElement('div');
      const wrapper = document.createElement('hui-card');
      wrapper.append(card);
      cell.append(wrapper);
      section.append(cell);
    }
  });

  for (const width of [800,390]) {
    await page.setViewportSize({width,height:600});
    const [cover,thermostat] = await page.locator('main ha-card').evaluateAll(cards => cards.map(card => {
      const {top,bottom} = card.getBoundingClientRect();
      const rulerBottom = card.querySelector('.scale').getBoundingClientRect().bottom;
      return {top,bottom,rulerBottom};
    }));
    assert.deepEqual(cover,thermostat,`at ${width}px`);
  }
});

test('thermostat keeps the graduated control in sync with the setpoint and HA updates', {skip:!source}, async t => {
  const page = await dashboard(t);
  const card = page.locator('signature-thermostat');
  const input = card.getByRole('slider');
  const output = card.locator('output');
  const current = card.locator('.current');
  await page.evaluate(() => {
    window.mount({type:'custom:signature-thermostat',entity:'climate.lounge',name:'Séjour',automation_entity:'input_boolean.automatic'});
    window.state('input_boolean.automatic','on',{});
  });
  assert.equal(await output.textContent(), '20,5°C');
  assert.equal(await current.textContent(), '20,4°');
  assert.equal(await card.locator('.mode-badge').textContent(), 'A');
  assert.equal(await input.inputValue(), '20.5');
  const centers = await card.locator('.ticks').evaluate(ticks => {
    const center = el => { const {top,height} = el.getBoundingClientRect(); return top + height / 2; };
    return [center(ticks.querySelector('.mark')),center(ticks.querySelector('.knob'))];
  });
  assert.equal(centers[0], centers[1]);

  await card.getByRole('button',{name:'Augmenter la consigne'}).click();
  assert.equal(await output.textContent(), '21°C');
  assert.equal(await input.isDisabled(), true);
  assert.deepEqual(await page.evaluate(() => window.commands.at(-1)), {
    action:'perform-action',perform_action:'climate.set_temperature',target:{entity_id:'climate.lounge'},data:{temperature:21},
  });
  const report = (state, data = {}) => page.evaluate(({state,data}) => {
    const climate = document.querySelector('signature-thermostat').hass.states['climate.lounge'];
    window.state('climate.lounge',state,{...climate.attributes,...data});
  }, {state,data});
  await report('heat',{temperature:21,current_temperature:20.6,hvac_action:'idle'});
  assert.equal(await input.isEnabled(), true);
  assert.equal(await current.textContent(), '20,6°');
  await input.press('End');
  assert.equal(await output.textContent(), '25°C');
  assert.equal(await page.evaluate(() => window.commands.at(-1).data.temperature),25);
  await report('heat',{temperature:25});
  assert.equal(await card.getByRole('button',{name:'Augmenter la consigne'}).isDisabled(), true);

  await report('heat_cool',{supported_features:3,target_temp_low:18,target_temp_high:24});
  assert.equal(await input.isVisible(), false);
  assert.equal(await card.getByRole('button',{name:'Diminuer la consigne'}).isDisabled(), true);
  assert.equal(await output.textContent(), '—');
  assert.equal(await current.textContent(), '20,6°');
  await card.getByRole('button',{name:'Séjour',exact:true}).click();
  assert.equal(await page.evaluate(() => window.commands.at(-1).action),'more-info');
});

test('thermostat mode buttons dispatch their configured actions and follow reported state', {skip:!source}, async t => {
  const page = await dashboard(t);
  const card = page.locator('signature-thermostat');
  const entity = 'input_boolean.automatic';
  const type = 'custom:signature-thermostat';
  const action = state => ({action:'perform-action',perform_action:'input_boolean.turn_' + state,target:{entity_id:entity}});
  const config = {type,entity:'climate.lounge',automation_entity:entity,mode_buttons:[
    {name:'Auto',state:'on',tap_action:action('on')},
    {name:'Manuel',state:'off',tap_action:action('off')},
  ]};
  await page.evaluate(({config,entity}) => {
    window.mount(config);
    window.state(entity,'on',{});
    document.querySelector('signature-thermostat').style.width = '172px';
  }, {config,entity});
  const group = card.getByRole('group',{name:'Mode du thermostat'});
  const auto = group.getByRole('button',{name:'Auto'});
  const manual = group.getByRole('button',{name:'Manuel'});
  assert.equal(await card.locator('.mode-badge').isVisible(), false);
  assert.ok(await group.evaluate(group => group.getBoundingClientRect().top >
    group.getRootNode().querySelector('.scale').getBoundingClientRect().bottom));
  assert.equal(await auto.getAttribute('aria-pressed'),'true');
  await auto.click();
  await manual.press('Enter');
  assert.deepEqual(await page.evaluate(() => window.commands),[action('off')]);
  assert.equal(await auto.getAttribute('aria-pressed'),'true');
  await page.evaluate(entity => window.state(entity,'off',{}),entity);
  assert.equal(await manual.getAttribute('aria-pressed'),'true');
  await page.evaluate(entity => window.state(entity,'unavailable',{}),entity);
  assert.equal(await manual.isDisabled(),true);
  assert.equal(await auto.isDisabled(),true);
});

test('thermostat climate controls keep the ruler and follow reported HVAC and fan modes', {skip:!source}, async t => {
  const page = await dashboard(t);
  const card = page.locator('signature-thermostat');
  const entity = 'climate.lounge';
  const config = {type:'custom:signature-thermostat',entity,name:'Climatisation',climate_controls:true,
    mode_badge:{state:'Auto',tap_action:{action:'call-service',service:'script.toggle_climate_mode'}}};
  const attrs = {current_temperature:20.4,temperature:20.5,min_temp:15,max_temp:30,target_temp_step:.5,supported_features:9,
    hvac_modes:['off','cool','heat','fan_only'],fan_modes:['auto','high','medium','low','quiet']};
  const report = (state, fan, attributes = attrs) =>
    page.evaluate(({entity,state,fan,attributes}) => window.state(entity,state,{...attributes,fan_mode:fan}), {entity,state,fan,attributes});

  await page.evaluate(config => { window.mount(config); },config);
  await report('cool','low');
  const ruler = card.getByRole('slider');
  const hvac = card.getByRole('group',{name:'Mode de la climatisation'});
  const fan = card.getByRole('group',{name:'Ventilation'});
  const off = hvac.getByRole('button',{name:'Off'});
  const cool = hvac.getByRole('button',{name:'Froid'});
  const heat = hvac.getByRole('button',{name:'Chaud'});
  const up = fan.getByRole('button',{name:'Augmenter la ventilation'});
  assert.equal(await ruler.inputValue(),'20.5');
  assert.equal(await cool.getAttribute('aria-pressed'),'true');
  assert.deepEqual(await hvac.getByRole('button').allTextContents(),['Off','Froid','Chaud']);
  assert.equal(await fan.locator('output').textContent(),'Faible');
  assert.equal(await card.locator('.mode-badge').textContent(),'A');

  const fill = button => button.evaluate(el => getComputedStyle(el, '::before').backgroundColor);
  assert.notEqual(await fill(off),'rgba(0, 0, 0, 0)');
  assert.equal(await fill(off),await fill(heat));
  assert.notEqual(await fill(cool),await fill(off));

  for (const width of [145, 210, 320, 420]) {
    await card.evaluate((element,width) => { element.style.width = width + 'px'; },width);
    assert.ok(await hvac.evaluate(hvac => {
      const body = hvac.closest('ha-card').getBoundingClientRect();
      const scale = hvac.getRootNode().querySelector('.scale').getBoundingClientRect();
      const fan = hvac.nextElementSibling;
      return hvac.getBoundingClientRect().top >= scale.bottom &&
        fan.getBoundingClientRect().top >= hvac.getBoundingClientRect().bottom &&
        [...hvac.children,...fan.querySelectorAll('button,output')].every(control => {
          const box = control.getBoundingClientRect();
          return box.left >= body.left && box.right <= body.right;
        });
    }), `controls fit ${width}px`);
  }

  await up.press('Enter');
  assert.equal(await up.isDisabled(),true);
  assert.equal(await fan.locator('output').textContent(),'Faible');
  await report('cool','medium');
  assert.equal(await fan.locator('output').textContent(),'Moyenne');
  await up.click();
  await report('cool','high');
  assert.equal(await up.isDisabled(),true);
  await heat.click();
  assert.equal(await cool.getAttribute('aria-pressed'),'true');
  await report('heat','high');
  assert.equal(await heat.getAttribute('aria-pressed'),'true');
  assert.equal(await fill(cool),await fill(off));
  assert.notEqual(await fill(heat),await fill(off));
  await off.click();
  await report('off','high');
  assert.equal(await off.getAttribute('aria-pressed'),'true');
  assert.equal(await fan.getByRole('button',{name:'Réduire la ventilation'}).isDisabled(),true);
  assert.equal(await up.isDisabled(),true);
  await report('unavailable','high',{...attrs,hvac_modes:['off','heat'],fan_modes:[]});
  assert.equal(await cool.isVisible(),false);
  assert.equal(await heat.isDisabled(),true);
  assert.equal(await fan.isVisible(),false);
  assert.deepEqual(await page.evaluate(() => window.commands),[
    {action:'perform-action',perform_action:'climate.set_fan_mode',target:{entity_id:entity},data:{fan_mode:'medium'}},
    {action:'perform-action',perform_action:'climate.set_fan_mode',target:{entity_id:entity},data:{fan_mode:'high'}},
    {action:'perform-action',perform_action:'climate.set_hvac_mode',target:{entity_id:entity},data:{hvac_mode:'heat'}},
    {action:'perform-action',perform_action:'climate.set_hvac_mode',target:{entity_id:entity},data:{hvac_mode:'off'}},
  ]);
  await page.evaluate(({climate_controls,...legacy}) => window.mount(legacy),config);
  assert.equal(await card.locator('.climate-footer').count(),0);
});

test('thermostat and cover badges follow the reported mode and toggle independently of the heading', {skip:!source}, async t => {
  const page = await dashboard(t);
  const template = '{{ states("input_select.mode") }}';
  const fixtures = [
    ['cover', 'cover.lounge', {action:'call-service', service:'script.toggle_cover_mode'}],
    ['thermostat', 'climate.lounge', {action:'call-service', service:'script.toggle_climate_mode'}],
  ];
  for (const [kind, entity, action] of fixtures) {
    const card = page.locator(`signature-${kind}`);
    const badge = card.locator('.mode-badge');
    await page.evaluate(({kind, entity, action, template}) => {
      window.commands.length = 0;
      window.mount({type:`custom:signature-${kind}`, entity, name:'Séjour', mode_badge:{state:template, tap_action:action},
        ...(kind === 'thermostat' ? {mode_buttons:[{name:'Chauffage', state:'heat', tap_action:action}]} : {})});
    }, {kind, entity, action, template});
    assert.equal(await badge.isVisible(), false);
    await page.evaluate(template => window.templateResult(template, 'Auto'), template);
    assert.equal(await badge.textContent(), 'A');
    const area = await badge.boundingBox();
    await page.mouse.click(area.x + area.width / 2, area.y + area.height / 2);
    assert.equal(await badge.textContent(), 'A');
    await page.evaluate(template => window.templateResult(template, 'Manuel'), template);
    assert.equal(await badge.textContent(), 'M');
    await card.getByRole('button', {name:'Manuel · Basculer le mode'}).press('Enter');
    await card.getByRole('button', {name:'Séjour', exact:true}).click();
    assert.deepEqual(await page.evaluate(() => window.commands), [action, action, {action:'more-info'}]);
    await page.evaluate(template => window.templateResult(template, 'unknown'), template);
    assert.equal(await badge.isVisible(), false);
  }
});

test('thermostat icon holds navigate once without toggling or opening a schedule', {skip:!source}, async t => {
  const page = await dashboard(t);
  const card = page.locator('signature-thermostat');
  const automatic = 'switch.climate_manager_sejour_suivi_automatique';
  const hold = {action:'navigate',navigation_path:'/climate-manager'};
  for (const [variant,width] of [['dial',155],['ruler',420]]) {
    await page.evaluate(({variant,width,automatic,hold}) => {
      document.querySelector('main').style.width = width + 'px';
      window.commands.length = window.actionTargets.length = 0;
      window.mount({type:'custom:signature-thermostat',entity:'climate.lounge',name:'Séjour',variant,
        schedule_entity:'schedule.legacy',hold_action:hold,automation_entity:automatic,mode_badge:{tap_action:{action:'toggle'}}});
      window.state(automatic,'on',{});
    },{variant,width,automatic,hold});
    assert.equal(await card.locator('.open-schedule,dialog').count(),0);
    const icon = await card.locator('.icon').boundingBox();
    const x = icon.x + icon.width / 2, y = icon.y + icon.height / 2;
    await page.mouse.click(x,y,{delay:650});
    assert.deepEqual(await page.evaluate(() => window.commands),[hold]);
    await page.mouse.click(x,y);
    await card.locator('.name').click();
    assert.deepEqual(await page.evaluate(() => window.commands),[hold,{action:'toggle'},{action:'more-info'}]);
    assert.deepEqual(await page.evaluate(() => window.actionTargets.slice(1)),[automatic,'climate.lounge']);
    await page.evaluate(id => window.state(id,'off',{}),automatic);
    assert.equal(await card.locator('.mode-badge').textContent(),'M');
    await page.evaluate(id => window.state(id,'unavailable',{}),automatic);
    assert.equal(await card.locator('.mode-toggle').isVisible(),false);
    await page.mouse.click(x,y,{delay:650});
    assert.deepEqual(await page.evaluate(() => window.commands.slice(3)),[hold]);
  }
});

test('circular thermostat stays half-width and shares the normal temperature and mode actions', {skip:!source}, async t => {
  const page = await dashboard(t,{hasTouch:true});
  const card = page.locator('signature-thermostat');
  const slider = card.getByRole('slider');
  const commands = () => page.evaluate(() => window.commands);
  const report = (state, attributes) => page.evaluate(({state,attributes}) => {
    const entity = 'climate.lounge';
    const old = document.querySelector('signature-thermostat').hass.states[entity];
    window.state(entity,state,{...old.attributes,...attributes});
  }, {state,attributes});
  await page.evaluate(() => {
    window.mount({type:'custom:signature-thermostat',entity:'climate.lounge',name:'Chauffage',
      variant:'dial',mode_badge:{state:'Auto',tap_action:{action:'call-service',service:'script.toggle_climate_mode'}}});
    const thermostat = document.querySelector('signature-thermostat');
    const cover = document.createElement('signature-cover');
    cover.setConfig({type:'custom:signature-cover',entity:'cover.lounge'});
    cover.hass = thermostat.hass;
    document.querySelector('main').append(cover);
    document.querySelector('main').style.cssText = 'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:8px';
  });
  assert.equal(await card.evaluate(el => el.getGridOptions().columns), 6);
  for (const width of [216, 300, 370, 430, 500]) {
    await page.locator('main').evaluate((main,width) => { main.style.width = width + 'px'; }, width);
    const frame = await card.locator('ha-card').boundingBox();
    const cover = await page.locator('signature-cover ha-card').boundingBox();
    const dial = await card.locator('.dial-face').boundingBox();
    assert.equal(frame.width,cover.width);
    assert.ok(frame.height <= 200 && dial.x >= frame.x && dial.x + dial.width <= frame.x + frame.width,
      JSON.stringify({width,frame,dial}));
    const decrease = await card.getByRole('button',{name:'Diminuer la consigne'}).boundingBox();
    const increase = await card.getByRole('button',{name:'Augmenter la consigne'}).boundingBox();
    assert.equal(decrease.height,44);
    assert.equal(increase.height,44);
    if (frame.width >= 210) {
      assert.ok(decrease.x + decrease.width <= dial.x && dial.x + dial.width <= increase.x);
    } else {
      assert.ok(dial.width >= Math.min(frame.width - 22,130));
      assert.ok(decrease.x + decrease.width <= dial.x + dial.width / 2);
      assert.ok(increase.x >= dial.x + dial.width / 2);
      assert.equal(decrease.y,increase.y);
      assert.ok(decrease.y < dial.y + dial.height && decrease.y + decrease.height > dial.y + dial.height);
    }
    const marksFollowDial = await card.locator('.dial-ticks').evaluate(ticks => {
      const marks = [...ticks.querySelectorAll('.dial-mark,.dial-orbit')];
      return marks.length > 1 && marks.every(mark =>
        mark.offsetWidth === ticks.clientWidth && mark.offsetHeight === ticks.clientHeight &&
        mark.offsetLeft === 0 && mark.offsetTop === 0);
    });
    assert.ok(marksFollowDial, `Graduations and cursor follow the dial at ${width}px`);
  }
  assert.equal((await card.locator('.heading').textContent()).trim(),'AChauffage');
  assert.equal(await card.locator('.dial-bounds').count(),0);
  assert.equal(await slider.getAttribute('min'),'15');
  assert.equal(await slider.getAttribute('max'),'25');
  assert.equal(await card.locator('.current').textContent(),'20,4°');
  await card.getByRole('button',{name:'Automatique · Basculer le mode'}).click();
  await card.getByRole('button',{name:'Chauffage',exact:true}).click();
  assert.deepEqual(await commands(),[
    {action:'call-service',service:'script.toggle_climate_mode'}, {action:'more-info'},
  ]);
  await page.evaluate(() => { window.commands.length = 0; });

  const tapDialGap = async box => {
    const before = await commands();
    const target = await slider.inputValue();
    for (const offset of [-5,5]) {
      await page.touchscreen.tap(box.x + box.width / 2 + offset, box.y + box.height * .92);
      assert.deepEqual(await commands(),before);
      assert.equal(await slider.inputValue(),target);
    }
  };
  const face = await card.locator('.dial-face').boundingBox();
  await tapDialGap(face);
  const centerX = face.x + face.width / 2;
  const centerY = face.y + face.height / 2;
  await page.mouse.click(centerX, centerY);
  assert.deepEqual(await commands(), []);
  await page.mouse.move(centerX, face.y + 8);
  await page.mouse.down();
  await page.mouse.move(face.x + face.width - 8, centerY, {steps:6});
  assert.equal(await card.locator('output').textContent(), '23,5°C');
  assert.deepEqual(await commands(), []);
  await page.mouse.up();
  assert.deepEqual(await commands(), [{
    action:'perform-action',perform_action:'climate.set_temperature',target:{entity_id:'climate.lounge'},data:{temperature:23.5},
  }]);
  assert.equal(await slider.isDisabled(), true);
  await report('heat',{temperature:23.5,hvac_action:'idle'});
  assert.equal(await slider.isEnabled(), true);
  assert.equal((await card.locator('.heading').textContent()).trim(),'AChauffage');
  await card.getByRole('button',{name:'Augmenter la consigne'}).click();
  assert.equal((await commands()).at(-1).data.temperature,24);
  assert.equal(await card.locator('output').textContent(),'24,0°C');
  await report('heat',{temperature:24});

  const arc = card.locator('.dial-hit');
  await arc.evaluate(el => el.addEventListener('pointerdown', event => { window.dialPointer = event.pointerId; }, {once:true}));
  await page.mouse.move(centerX, face.y + 8);
  await page.mouse.down();
  assert.equal(await card.locator('output').textContent(),'20,0°C');
  await arc.evaluate(el => el.dispatchEvent(new PointerEvent('pointercancel',{pointerId:window.dialPointer})));
  await page.mouse.up();
  assert.equal((await commands()).length,2);
  assert.equal(await card.locator('output').textContent(),'24,0°C');
  await page.touchscreen.tap(face.x + 8, centerY);
  const tapped = await commands();
  assert.equal(tapped.length,3);
  assert.equal(tapped.at(-1).data.temperature,16.5);
  await report('heat',{temperature:16.5});
  await slider.press('Home');
  assert.equal((await commands()).at(-1).data.temperature,15);
  await report('heat',{temperature:15});
  assert.equal(await card.getByRole('button',{name:'Diminuer la consigne'}).isDisabled(),true);

  await page.setViewportSize({width:320,height:480});
  await page.locator('main').evaluate(main => { main.style.width = '300px'; });
  const mobile = await card.locator('.dial-face').boundingBox();
  await tapDialGap(mobile);
  const tapArcEnd = async mark => {
    const position = await mark.evaluate(el => {
      const {a, b} = new DOMMatrix(getComputedStyle(el).transform);
      return {a, b};
    });
    const radius = mobile.width / 2 - 9;
    await page.touchscreen.tap(
      mobile.x + mobile.width / 2 + position.b * radius,
      mobile.y + mobile.height / 2 - position.a * radius,
    );
  };
  const tapStep = async name => {
    const button = await card.getByRole('button',{name}).boundingBox();
    assert.equal(button.width,44);
    await page.touchscreen.tap(button.x + button.width / 2, button.y + button.height / 2);
  };
  const marks = card.locator('.dial-mark');
  await tapArcEnd(marks.last());
  assert.equal((await commands()).at(-1).data.temperature,25);
  await report('heat',{temperature:25});
  await tapStep('Diminuer la consigne');
  assert.equal((await commands()).at(-1).data.temperature,24.5);
  await report('heat',{temperature:24.5});
  await tapArcEnd(marks.first());
  assert.equal((await commands()).at(-1).data.temperature,15);
  await report('heat',{temperature:15});
  await tapStep('Augmenter la consigne');
  assert.equal((await commands()).at(-1).data.temperature,15.5);

  await report('heat_cool',{supported_features:3,target_temp_low:18,target_temp_high:24});
  assert.equal(await slider.isVisible(),false);
  assert.equal(await card.locator('output').textContent(),'—');
  assert.equal(await card.locator('.current').textContent(),'20,4°');
});

test('the cover ruler sends positions and the center stops a moving cover', {skip:!source}, async t => {
  const page = await dashboard(t);
  const card = page.locator('signature-cover');
  const input = card.getByRole('slider');
  const position = card.locator('.position');
  const commands = () => page.evaluate(() => window.commands);
  const report = (state, attributes) => page.evaluate(({state,attributes}) =>
    window.state('cover.lounge',state,attributes), {state,attributes});

  await page.evaluate(() => window.mount({
    type:'custom:signature-cover',entity:'cover.lounge',name:'Séjour',subtitle:'Petit volet',
  }));
  assert.equal(await position.textContent(),'44%');
  assert.equal(await position.isDisabled(),true);
  assert.equal(await card.locator('.subtitle').textContent(),'Petit volet');
  await input.press('ArrowRight');
  assert.equal(await position.textContent(),'45%');
  assert.equal(await input.isDisabled(),true);
  assert.deepEqual((await commands()).at(-1), {
    action:'perform-action',perform_action:'cover.set_cover_position',
    target:{entity_id:'cover.lounge'},data:{position:45},
  });

  await report('opening',{current_position:44,supported_features:15});
  assert.equal(await input.isEnabled(),true);
  assert.equal(await card.getByRole('button',{name:'Ouvrir',exact:true}).isDisabled(),true);
  assert.equal(await position.getAttribute('aria-label'),'Arrêter · 44 %');
  await position.click();
  assert.equal((await commands()).at(-1).perform_action,'cover.stop_cover');
  await report('opening',{current_position:45,supported_features:15});
  assert.equal(await position.isDisabled(),true);
  await report('open',{current_position:45,supported_features:15});
  assert.equal(await position.isDisabled(),true);
  assert.equal(await position.locator('.stop').isVisible(),false);

  await report('open',{supported_features:3});
  assert.equal(await input.isVisible(),false);
  assert.equal(await position.textContent(),'Ouvert');
  await card.getByRole('button',{name:'Fermer',exact:true}).click();
  assert.equal((await commands()).at(-1).perform_action,'cover.close_cover');

  await report('open',{current_position:42,supported_features:4});
  await card.getByRole('button',{name:'Fermer',exact:true}).click();
  assert.deepEqual((await commands()).at(-1).data,{position:0});
  await report('unavailable',{current_position:42,supported_features:15});
  assert.equal(await position.textContent(),'—');
  assert.equal(await input.isVisible(),false);
  assert.equal(await card.getByRole('button',{name:'Ouvrir',exact:true}).isDisabled(),true);
});

test('the illustrated cover matches the thermostat row and moves with the reported position', {skip:!source}, async t => {
  const page = await dashboard(t,{hasTouch:true,viewport:{width:366,height:480}});
  const card = page.locator('signature-cover');
  const input = card.getByRole('slider');
  const position = card.locator('.position');
  const frame = card.locator('.window-frame');
  const opening = () => frame.evaluate(el => el.style.getPropertyValue('--opening'));
  const commands = () => page.evaluate(() => window.commands);
  const report = (state, attributes) => page.evaluate(({state,attributes}) =>
    window.state('cover.lounge',state,attributes), {state,attributes});

  await page.evaluate(() => {
    window.mount({type:'custom:signature-cover',entity:'cover.lounge',name:'Volet',variant:'illustrated',
      mode_badge:{state:'Auto',tap_action:{action:'call-service',service:'script.toggle_cover_mode'}}});
    const cover = document.querySelector('signature-cover');
    const thermostat = document.createElement('signature-thermostat');
    thermostat.setConfig({type:'custom:signature-thermostat',entity:'climate.lounge',variant:'dial'});
    thermostat.hass = cover.hass;
    document.querySelector('main').append(thermostat);
    document.querySelector('main').style.cssText = 'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px';
  });
  for (const width of [216, 300, 350, 500]) {
    await page.locator('main').evaluate((main,width) => { main.style.width = width + 'px'; }, width);
    const cover = await card.locator('ha-card').boundingBox();
    const thermostat = await page.locator('signature-thermostat ha-card').boundingBox();
    const window = await frame.boundingBox();
    assert.deepEqual([cover.width,cover.height], [thermostat.width,thermostat.height]);
    assert.ok(cover.height <= 200);
    assert.ok(window.x >= cover.x && window.x + window.width <= cover.x + cover.width);
    const close = await card.getByRole('button',{name:'Fermer',exact:true}).boundingBox();
    const open = await card.getByRole('button',{name:'Ouvrir',exact:true}).boundingBox();
    const reading = await position.boundingBox();
    assert.ok(close.x + close.width <= reading.x && reading.x + reading.width <= open.x);
    assert.equal(close.y,reading.y);
    assert.equal(open.y,reading.y);
  }
  assert.equal(await position.textContent(),'44%');
  assert.equal(await opening(),'44%');
  await card.getByRole('button',{name:'Automatique · Basculer le mode'}).click();
  assert.deepEqual((await commands()).at(-1),{action:'call-service',service:'script.toggle_cover_mode'});
  const box = await input.boundingBox();
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height * .25);
  const touch = (await commands()).at(-1);
  assert.equal((await commands()).length,2);
  assert.equal(touch.perform_action,'cover.set_cover_position');
  assert.ok(touch.data.position > 65 && touch.data.position < 90);
  assert.equal(await opening(),touch.data.position + '%');
  assert.equal(await input.isDisabled(),true);
  await report('open',{current_position:touch.data.position,supported_features:15});
  await input.press('ArrowUp');
  assert.equal((await commands()).at(-1).data.position,touch.data.position + 1);
  await report('closing',{current_position:52,supported_features:15});
  assert.equal(await opening(),'52%');
  await card.getByRole('button',{name:'Arrêter · 52 %'}).click();
  assert.equal((await commands()).at(-1).perform_action,'cover.stop_cover');

  await report('closed',{supported_features:3});
  assert.equal(await input.isVisible(),false);
  assert.equal(await position.textContent(),'Fermé');
  assert.equal(await opening(),'0%');
  await card.getByRole('button',{name:'Ouvrir',exact:true}).click();
  assert.equal((await commands()).at(-1).perform_action,'cover.open_cover');
  await report('unavailable',{supported_features:15});
  assert.equal(await position.textContent(),'—');
  assert.equal(await card.locator('.window-slats').isVisible(),false);
});

test('the carousel uses the same elapsed playback time as the player and freezes on pause', {skip:!source}, async t => {
  const page=await dashboard(t);
  await page.clock.install({time:new Date('2026-02-05T12:00:00Z')});
  await page.clock.pauseAt(new Date('2026-02-05T12:00:01Z'));
  await page.evaluate(()=>{
    window.mount({type:'custom:signature-activities',items:[{entity:'media_player.lounge'}]});
    window.state('media_player.lounge','playing',{media_title:'Concert',media_position:60,media_duration:150,media_position_updated_at:new Date(Date.now()-65000).toISOString()});
  });
  const detail=page.locator('signature-activities .detail');
  const visible = () => detail.evaluate(el => new Promise(resolve => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { observer.disconnect(); resolve(); }
    });
    observer.observe(el);
  }));
  await visible();
  assert.equal(await detail.textContent(),'Concert · 2:05');
  await page.clock.runFor(2000);
  assert.equal(await detail.textContent(),'Concert · 2:07');
  await page.evaluate(()=>window.state('media_player.lounge','paused',{media_title:'Concert',media_position:90,media_duration:150,media_position_updated_at:new Date().toISOString()}));
  await page.clock.runFor(2000);
  assert.equal(await detail.textContent(),'Concert · 1:30');
  await page.evaluate(()=>window.state('media_player.lounge','playing',{media_title:'Concert',media_position:149,media_duration:150,media_position_updated_at:new Date().toISOString()}));
  await visible();
  await page.clock.runFor(3000);
  assert.equal(await detail.textContent(),'Concert · 2:30');
});

test('compact reserves space for wrapped commands and bounds portraits before styles arrive', {skip:!source}, async t => {
  const page = await dashboard(t);
  await page.evaluate(() => {
    window.mount({type:'custom:signature-compact',commands_only:true,sub_buttons:[
      {entity:'person.sample',show_icon:true,show_name:true,name:'Présence'},
      {entity:'input_select.house',icon:'mdi:power',show_icon:false,show_name:true,name:'Lun'}
    ]});
    window.state('person.sample','home',{entity_picture:'https://example.test/portrait.svg'});
  });
  const result = await page.locator('signature-compact').evaluate(host => {
    const card = host.shadowRoot.querySelector('ha-card');
    const icon = card.querySelector('.sub-icon');
    return {rows:host.getGridOptions().rows, size:[icon.offsetWidth,icon.offsetHeight],
      icons:card.querySelectorAll('.sub-icon').length, transparent:getComputedStyle(card).backgroundColor};
  });
  assert.equal(result.rows,'auto');
  assert.deepEqual(result.size,[18,18]);
  assert.equal(result.icons,1);
  assert.equal(result.transparent,'rgba(0, 0, 0, 0)');
});

test('Gauge renders a read-only graduated value and recovers after missing readings', {skip:!source}, async t => {
  const page = await dashboard(t);
  await page.setViewportSize({width:320,height:680});
  await page.evaluate(() => {
    window.mount({type:'custom:signature-gauge',entity:'sensor.modulation',name:'Chaudière',
      label:'Modulation demandée',badge:{entity:'binary_sensor.flame',name:'Brûleur actif'},
      information:[{entity:'sensor.flow',name:'Départ'},{entity:'sensor.target',name:'Cible'},{entity:'sensor.return',name:'Retour'}]});
    window.state('sensor.modulation','28.3',{unit_of_measurement:'%'});
    window.state('sensor.flow','55.5',{unit_of_measurement:'°C'});
    window.state('sensor.target','55',{unit_of_measurement:'°C'});
    window.state('sensor.return','49.5',{unit_of_measurement:'°C'});
  });
  const host = page.locator('signature-gauge');
  const meter = host.getByRole('meter',{name:'Modulation demandée'});
  assert.equal(await meter.getAttribute('aria-valuetext'),'28,3 %');
  assert.equal(await meter.locator('.dial-mark[data-reached]').count(),11);
  assert.deepEqual(await meter.locator('.bounds span').allTextContents(),['0 %','100 %']);
  assert.deepEqual(await host.locator('.measurement-name').allTextContents(),['Départ','Cible','Retour']);
  assert.equal(await host.locator('.badge').textContent(),'Brûleur actif');
  assert.equal(await host.getByRole('slider').count(),0);
  assert.equal(await host.locator('ha-card').evaluate(el => el.scrollWidth <= el.clientWidth),true);
  await meter.click();

  await page.evaluate(() => window.state('sensor.modulation','unknown',{unit_of_measurement:'%'}));
  assert.equal(await host.locator('.number').textContent(),'—');
  assert.equal(await host.locator('.dial-mark[data-reached]').count(),0);
  assert.equal(await meter.count(),0);

  await page.evaluate(() => window.state('sensor.modulation','0',{unit_of_measurement:'%'}));
  assert.equal(await meter.getAttribute('aria-valuetext'),'0 %');
  assert.equal(await host.locator('.dial-mark[data-reached]').count(),0);

  await page.evaluate(() => window.state('sensor.modulation','112',{unit_of_measurement:'%'}));
  assert.equal(await meter.getAttribute('aria-valuetext'),'112 %');
  assert.equal(await meter.getAttribute('aria-valuenow'),'100');
  assert.equal(await host.locator('.dial-mark[data-reached]').count(),37);
  assert.deepEqual(await page.evaluate(() => window.commands),[]);
});

test('Gauge sections share the full-width card and keep details open during live updates', {skip:!source}, async t => {
  const page = await dashboard(t);
  await page.setViewportSize({width:320,height:680});
  await page.evaluate(() => {
    window.mount({type:'custom:signature-gauge',entity:'sensor.modulation',sections:[
      {layout:'inline',items:[{entity:'sensor.pressure',name:'Pression',tap_action:{action:'more-info'}}]},
      {name:'Compteurs et diagnostic',collapsible:true,items:[
        {entity:'sensor.hours',name:'Heures de chauffage'},
        {name:'Historique des températures',tap_action:{action:'navigate',navigation_path:'#history'}},
      ]},
    ]});
    window.state('sensor.pressure','1.256',{unit_of_measurement:'bar'});
    window.state('sensor.hours','7832',{unit_of_measurement:'h'});
  });
  const host = page.locator('signature-gauge');
  assert.equal(await host.evaluate(card => card.getGridOptions().columns),12);
  assert.equal(await host.locator('ha-card').count(),1);
  const diagnostics = host.locator('details');
  const hours = diagnostics.locator('.reading-state').first();
  assert.equal(await hours.isVisible(),false);
  await diagnostics.locator('summary').press('Enter');
  assert.equal(await hours.isVisible(),true);
  await page.evaluate(() => window.state('sensor.hours','unknown',{unit_of_measurement:'h'}));
  assert.equal(await hours.textContent(),'—');
  assert.equal(await diagnostics.evaluate(node => node.open),true);
  await host.getByRole('button',{name:/Pression/}).click();
  await host.getByRole('button',{name:'Historique des températures'}).click();
  assert.deepEqual(await page.evaluate(() => window.commands),[
    {action:'more-info'},
    {action:'navigate',navigation_path:'#history'},
  ]);
  assert.equal(await host.locator('ha-card').evaluate(el => el.scrollWidth <= el.clientWidth),true);
});

test('Gauge actions open the meter and secondary entity dialogs independently', {skip:!source}, async t => {
  const page = await dashboard(t);
  await page.setViewportSize({width:320,height:680});
  await page.evaluate(() => {
    const more = {action:'more-info'};
    window.mount({type:'custom:signature-gauge',entity:'sensor.modulation',name:'Chaudière',label:'Modulation demandée',
      value_tap_action:more,information:[
        {entity:'sensor.flow',name:'Départ',tap_action:more},
        {entity:'sensor.target',name:'Cible chauffage',tap_action:more},
        {entity:'sensor.return',name:'Retour',tap_action:more},
      ]});
    window.state('sensor.modulation','28.3',{unit_of_measurement:'%'});
    window.state('sensor.flow','55.5',{unit_of_measurement:'°C'});
    window.state('sensor.target','55',{unit_of_measurement:'°C'});
    window.state('sensor.return','49.5',{unit_of_measurement:'°C'});
  });
  const host = page.locator('signature-gauge');
  const meter = host.getByRole('meter',{name:'Modulation demandée'});
  assert.equal(await meter.getAttribute('aria-valuetext'),'28,3 %');
  for (const width of [230, 320, 525]) {
    await page.setViewportSize({width,height:680});
    const layout = await host.locator('.measurements').evaluate(strip => {
      const names = [...strip.querySelectorAll('dt')];
      const readings = [...strip.querySelectorAll('dd')];
      return {
        labelWraps:names[1].getBoundingClientRect().height > names[0].getBoundingClientRect().height,
        aligned:new Set(readings.map(reading => reading.firstElementChild.getBoundingClientRect().bottom)).size === 1,
        smallerUnits:readings.every(reading =>
          parseFloat(getComputedStyle(reading.querySelector('.unit')).fontSize) < parseFloat(getComputedStyle(reading).fontSize)),
      };
    });
    if (width === 230) assert.equal(layout.labelWraps,true);
    assert.ok(layout.aligned && layout.smallerUnits, `readings align with smaller units at ${width}px`);
  }
  await page.setViewportSize({width:320,height:680});
  await host.getByRole('button',{name:'Modulation demandée · 28,3 %'}).click();
  await host.getByRole('button',{name:'Départ · 55,5 °C'}).click();
  await host.getByRole('button',{name:'Cible chauffage · 55,0 °C'}).press('Enter');
  await host.getByRole('button',{name:'Retour · 49,5 °C'}).click();
  await page.evaluate(() => window.state('sensor.modulation','unknown',{unit_of_measurement:'%'}));
  await host.getByRole('button',{name:'Modulation demandée · —'}).click();
  assert.deepEqual(await page.evaluate(() => window.actionTargets),[
    'sensor.modulation','sensor.flow','sensor.target','sensor.return','sensor.modulation',
  ]);
  assert.equal(await page.evaluate(() => window.commands.every(action => action.action === 'more-info')),true);
});

test('Details renders shared sections independently of a gauge and opens each reading entity', {skip:!source}, async t => {
  const page = await dashboard(t);
  await page.setViewportSize({width:320,height:680});
  await page.evaluate(() => {
    window.mount({type:'custom:signature-details',name:'Circuit & eau chaude',sections:[
      {layout:'inline',items:[{entity:'sensor.pressure',name:'Pression',tap_action:{action:'more-info'}}]},
      {name:'Compteurs et diagnostic',collapsible:true,items:[{entity:'sensor.starts',name:'Démarrages'}]},
    ]});
    window.state('sensor.pressure','1.256',{unit_of_measurement:'bar'});
    window.state('sensor.starts','0',{});
  });
  const host = page.locator('signature-details');
  assert.equal(await host.evaluate(card => card.getGridOptions().columns),12);
  await host.getByRole('heading',{name:'Circuit & eau chaude'}).waitFor();
  assert.equal(await host.getByRole('meter').count(),0);
  await host.getByRole('button',{name:'Pression 1,26 bar'}).click();
  assert.deepEqual(await page.evaluate(() => window.actionTargets),['sensor.pressure']);
  const fold = host.locator('details');
  const starts = fold.locator('.reading-state');
  assert.equal(await starts.isVisible(),false);
  await fold.locator('summary').press('Enter');
  assert.equal(await starts.textContent(),'0');
  await page.evaluate(() => window.state('sensor.starts','unavailable',{}));
  assert.equal(await starts.textContent(),'—');
  assert.equal(await starts.isVisible(),true);
});

test('Gauge badge opens its own entity history through more-info in both burner states', {skip:!source}, async t => {
  const page = await dashboard(t);
  await page.setViewportSize({width:320,height:680});
  const label = "{{ 'Brûleur actif' if is_state(entity, 'on') else 'Brûleur à l’arrêt' }}";
  await page.evaluate(label => {
    window.mount({type:'custom:signature-gauge',entity:'sensor.modulation',name:'Chaudière',
      badge:{entity:'binary_sensor.flame',name:label,tap_action:{action:'more-info'}},
      value_tap_action:{action:'more-info'}});
    window.state('sensor.modulation','0',{unit_of_measurement:'%'});
    window.state('binary_sensor.flame','off',{});
  },label);
  const host = page.locator('signature-gauge');
  await page.evaluate(label => window.templateResult(label,'Brûleur à l’arrêt'),label);
  const badge = host.getByRole('button',{name:'Brûleur à l’arrêt'});
  await badge.click();
  await page.evaluate(label => {
    window.state('binary_sensor.flame','on',{});
    window.templateResult(label,'Brûleur actif');
  },label);
  await host.getByRole('button',{name:'Brûleur actif'}).press('Enter');
  assert.deepEqual(await page.evaluate(() => window.actionTargets),['binary_sensor.flame','binary_sensor.flame']);
  assert.deepEqual(await page.evaluate(() => window.commands),[{action:'more-info'},{action:'more-info'}]);
});

test('Details centers inline rows between dividers and aligns touch targets with readings', {skip:!source}, async t => {
  const page = await dashboard(t,{hasTouch:true});
  await page.evaluate(() => {
    window.mount({type:'custom:signature-details',name:'Circuit & eau chaude',sections:[
      {layout:'inline',items:[
        {entity:'sensor.pump',state:'Pompe active',color:'green',tap_action:{action:'more-info'}},
        {entity:'sensor.pressure',name:'Pression'},
      ]},
      {name:'Eau chaude',items:[{entity:'sensor.water',name:'Température ballon'}]},
    ]});
    window.state('sensor.pressure','1.27',{unit_of_measurement:'bar'});
  });
  const host = page.locator('signature-details');
  for (const width of [320,525]) {
    await page.setViewportSize({width,height:680});
    const layout = await host.evaluate(el => {
      const row = el.shadowRoot.querySelector('.section-inline');
      const top = row.getBoundingClientRect().top + row.clientTop;
      const bottom = row.nextElementSibling.getBoundingClientRect().top;
      const centers = [...row.querySelectorAll('.section-reading')].map(reading => {
        const bounds = reading.getBoundingClientRect();
        return (bounds.top + bounds.bottom) / 2;
      });
      return {middle:(top + bottom) / 2,centers};
    });
    assert.equal(layout.centers.length,2);
    assert.ok(layout.centers.every(center => Math.abs(center - layout.middle) < 1),JSON.stringify({width,...layout}));
  }
});

test('Compact measurements show separate labels and units and keep the whole tile actionable', {skip:!source}, async t => {
  const page = await dashboard(t,{hasTouch:true});
  await page.evaluate(() => {
    const tap = {action:'navigate',navigation_path:'#chaudiere-details'};
    window.mount({type:'custom:signature-compact',entity:'binary_sensor.flame',name:'Chaudière',
      state:'Brûleur à l’arrêt',compact_mode:'metrics',sub_button_columns:3,controls:false,tap_action:tap,sub_buttons:[
        {entity:'sensor.flow',name:'Départ',show_background:false,numeric_only:true,tap_action:tap},
        {entity:'sensor.target',name:'Cible',show_background:false,numeric_only:true,tap_action:tap},
        {entity:'sensor.pressure',name:'Pression',show_background:false,numeric_only:true,tap_action:tap},
      ]});
    window.state('binary_sensor.flame','off',{});
    window.state('sensor.flow','50.5',{unit_of_measurement:'°C'});
    window.state('sensor.target','55',{unit_of_measurement:'°C'});
    window.state('sensor.pressure','1.27',{unit_of_measurement:'bar'});
  });
  const tile = page.locator('signature-compact');
  assert.equal(await tile.evaluate(el => el.getGridOptions().rows),'auto');
  assert.deepEqual(await tile.locator('.measurement-label').allTextContents(),['Départ','Cible','Pression']);
  assert.deepEqual(await tile.locator('.measurement-unit').allTextContents(),['°C','°C','bar']);
  assert.equal(await tile.locator('.compact-chevron').evaluate(el => el.icon),'mdi:chevron-right');
  for (const width of [238,320,520]) {
    await page.setViewportSize({width,height:720});
    const layout = await tile.evaluate(el => {
      const root = el.shadowRoot;
      const panel = root.querySelector('ha-card');
      const readings = [...root.querySelectorAll('.measurement')];
      const bounds = readings.map(node => node.getBoundingClientRect());
      return {
        separated:bounds.slice(1).every((node,index) => node.left > bounds[index].right),
        equalWidths:bounds.every(node => Math.abs(node.width - bounds[0].width) < 1),
        sameRow:bounds.every(node => node.top === bounds[0].top),
        valuesBelowLabels:readings.every(node => node.querySelector('.measurement-label').getBoundingClientRect().bottom
          <= node.querySelector('.measurement-reading').getBoundingClientRect().top),
        contained:panel.scrollWidth <= panel.clientWidth,
      };
    });
    assert.ok(layout.separated && layout.equalWidths && layout.sameRow && layout.valuesBelowLabels && layout.contained,
      JSON.stringify({width,...layout}));
  }
  await tile.getByRole('button',{name:'Chaudière',exact:true}).click({position:{x:25,y:24}});
  await tile.getByRole('button',{name:'Départ 50,5 °C'}).click();
  await tile.getByRole('button',{name:'Cible 55,0 °C'}).click();
  await tile.getByRole('button',{name:'Pression 1,27 bar'}).click();
  assert.deepEqual(await page.evaluate(() => window.commands.map(action => action.navigation_path)),
    ['#chaudiere-details','#chaudiere-details','#chaudiere-details','#chaudiere-details']);
  await page.evaluate(() => window.state('sensor.pressure','unavailable',{unit_of_measurement:'bar'}));
  await tile.getByRole('button',{name:'Pression —'}).waitFor();
  assert.equal(await tile.locator('.measurement-unit').last().isVisible(),false);
});

test('Details keeps touch readings compact and a larger target for the collapsible heading', {skip:!source}, async t => {
  for (const hasTouch of [false,true]) {
    const page = await dashboard(t,{hasTouch});
    await page.setViewportSize({width:320,height:680});
    await page.evaluate(() => {
      const tap_action = {action:'more-info'};
      window.mount({type:'custom:signature-details',name:'Circuit & eau chaude',sections:[
        {name:'Eau chaude',items:[{entity:'sensor.water',name:'Température ballon',tap_action},
          {entity:'sensor.flow',name:'Débit',tap_action}]},
        {name:'Compteurs et diagnostic',collapsible:true,items:[{entity:'sensor.starts',name:'Démarrages',tap_action}]},
      ]});
      window.state('sensor.water','57.5',{unit_of_measurement:'°C'});
      window.state('sensor.flow','0',{unit_of_measurement:'L/min'});
      window.state('sensor.starts','3',{});
    });
    const details = page.locator('signature-details');
    await details.locator('summary').click();
    const heights = await details.evaluate(card => {
      const root = card.shadowRoot;
      const height = selector => root.querySelector(selector).getBoundingClientRect().height;
      return {
        readings:[...root.querySelectorAll('section .section-reading')].map(row => row.getBoundingClientRect().height),
        diagnostic:height('details .section-reading'),
        summary:height('summary'),
      };
    });
    assert.deepEqual(heights,hasTouch ? {readings:[28,28],diagnostic:32,summary:40}
      : {readings:[22,22],diagnostic:22,summary:36});
  }
});

test('printer shows the live job and routes the camera and commands through Home Assistant', {skip:!source}, async t => {
  const page = await dashboard(t,{viewport:{width:320,height:820}});
  const card = page.locator('signature-printer');
  await page.route('https://signature-camera.test/h2s',route => route.fulfill({
    contentType:'image/svg+xml',
    body:'<svg xmlns="http://www.w3.org/2000/svg" width="160" height="90"><rect width="160" height="90" fill="#222"/></svg>',
  }));
  await page.evaluate(() => {
    const press = entity_id => ({action:'perform-action',perform_action:'button.press',target:{entity_id}});
    window.mount({
      type:'custom:signature-printer', name:'Bambu Lab H2S', entity:'sensor.h2s_print_status',
      camera_entity:'camera.h2s', job_entity:'sensor.h2s_task', progress_entity:'sensor.h2s_progress',
      remaining_time_entity:'sensor.h2s_remaining', nozzle_entity:'sensor.h2s_nozzle',
      layer_entity:'sensor.h2s_layer', total_layers_entity:'sensor.h2s_total',
      ams_tray_entities:['sensor.h2s_tray_1','sensor.h2s_tray_2'], light_entity:'light.h2s',
      pause_action:press('button.h2s_pause'), resume_action:press('button.h2s_resume'), stop_action:press('button.h2s_stop'),
      sections:[{name:'Détails',collapsible:true,items:[{name:'Ventilation',entity:'sensor.h2s_fan',tap_action:{action:'more-info'}}]}],
    });
    for (const [id,state,attributes] of [
      ['sensor.h2s_print_status','running'], ['sensor.h2s_task','Benchy'], ['sensor.h2s_progress','62'],
      ['sensor.h2s_remaining','1.2',{unit_of_measurement:'h'}], ['sensor.h2s_nozzle','220',{unit_of_measurement:'°C'}],
      ['sensor.h2s_layer','149'], ['sensor.h2s_total','240'], ['sensor.h2s_fan','25',{unit_of_measurement:'%'}],
      ['sensor.h2s_tray_1','Bambu PLA',{type:'PLA',color:'#F38145FF',active:true}],
      ['sensor.h2s_tray_2','Empty',{empty:true}], ['light.h2s','on'], ['camera.h2s','idle',{entity_picture:'https://signature-camera.test/h2s'}],
    ]) window.state(id,state,attributes ?? {});
  });
  assert.equal(await card.locator('progress').count(),0);
  assert.equal(await card.locator('.printer-header .completion strong').textContent(),'62 %');
  assert.equal(await card.locator('.remaining strong').textContent(),'1 h 12 min');
  assert.deepEqual(await card.locator('.measures .measure-value').allTextContents(),['220 °C']);
  assert.equal(await card.locator('.printer-header .layer .measure-value').textContent(),'149 / 240');
  assert.equal(await card.locator('.camera-tools .light').count(),1);
  assert.equal(await card.locator('.spool[data-active]').textContent(),'A1Bambu PLA');
  assert.match(await card.locator('.spool[data-kind=empty]').textContent(),/Vide/);
  const swatches = await card.locator('.spool .swatch').evaluateAll(elements => elements.map(element => {
    const {width,height} = element.getBoundingClientRect();
    const {backgroundColor} = getComputedStyle(element);
    return {width,height,backgroundColor};
  }));
  assert.deepEqual(swatches,[
    {width:10,height:10,backgroundColor:'rgb(243, 129, 69)'},
    {width:10,height:10,backgroundColor:'rgba(0, 0, 0, 0)'},
  ]);
  assert.equal(await card.getByRole('button',{name:'Lumière'}).getAttribute('aria-pressed'),'true');
  await card.locator('.camera img').waitFor({state:'visible'});
  await card.locator('.camera-zoom').click({force:true});
  await card.getByRole('button',{name:'Pause',exact:true}).click();
  await page.evaluate(() => window.state('sensor.h2s_print_status','pause',{}));
  await card.getByRole('button',{name:'Reprendre',exact:true}).click();
  await card.getByRole('button',{name:'Arrêter',exact:true}).click();
  await card.getByRole('button',{name:'Lumière',exact:true}).click();

  const [actions,targets] = await page.evaluate(() => [window.commands,window.actionTargets]);
  assert.deepEqual(actions.map(action => action.target?.entity_id ?? action.action),
    ['more-info','button.h2s_pause','button.h2s_resume','button.h2s_stop','toggle']);
  assert.equal(actions[3].confirmation.text,'Arrêter cette impression ?');
  assert.deepEqual([targets[0],targets[4]],['camera.h2s','light.h2s']);
  await page.evaluate(() => window.state('sensor.h2s_print_status','offline',{}));
  assert.equal(await card.locator('.completion').isVisible(),false);
  assert.equal(await card.getByRole('button',{name:'Arrêter',exact:true}).isDisabled(),true);
  const fan = card.getByRole('button',{name:/Ventilation/});
  assert.equal(await fan.isVisible(),false);
  await card.locator('summary').click();
  await fan.click();
  assert.equal(await page.evaluate(() => window.actionTargets.at(-1)), 'sensor.h2s_fan');
  assert.ok(await card.locator('.printer').evaluate(el => el.scrollWidth <= el.clientWidth + 2));
});

test('printer finds Bambu Lab controls on its own device and follows button availability', {skip:!source}, async t => {
  const page = await dashboard(t,{viewport:{width:320,height:820}});
  const card = page.locator('signature-printer');
  await page.evaluate(() => {
    window.mount({type:'custom:signature-printer',entity:'sensor.h2s_status',light_entity:'light.h2s'});
    window.state('sensor.h2s_status','running',{});
    window.state('button.h2s_reprise','unknown',{});
    window.state('button.h2s_arret','unknown',{});
    window.state('light.h2s','off',{});
  });
  const pause = card.getByRole('button',{name:'Pause',exact:true});
  const stop = card.getByRole('button',{name:'Arrêter',exact:true});
  assert.equal(await pause.isVisible(),false);
  await card.evaluate(host => {
    const entry = (device_id,translation_key) => ({device_id,translation_key,platform:'bambu_lab'});
    host.hass = {...host.hass,entities:{
      'sensor.h2s_status':entry('h2s','print_status'),
      'button.autre_pause':entry('other','pause'),
      'button.h2s_pause_personnalisee':entry('h2s','pause'),
      'button.h2s_reprise':entry('h2s','resume'),
      'button.h2s_arret':entry('h2s','stop'),
    }};
  });
  await pause.waitFor({state:'visible'});
  assert.equal(await pause.isDisabled(),true);
  await page.evaluate(() => window.state('button.h2s_pause_personnalisee','unknown',{}));
  await pause.click();
  await page.evaluate(() => window.state('sensor.h2s_status','pause',{}));
  await card.getByRole('button',{name:'Reprendre',exact:true}).click();
  await stop.click();
  const actions = await page.evaluate(() => window.commands);
  assert.deepEqual(actions.map(action => [action.perform_action,action.target.entity_id]),[
    ['button.press','button.h2s_pause_personnalisee'],['button.press','button.h2s_reprise'],['button.press','button.h2s_arret'],
  ]);
  assert.equal(actions[2].confirmation.text,'Arrêter cette impression ?');
  await page.evaluate(() => window.state('button.h2s_arret','unavailable',{}));
  assert.equal(await stop.isDisabled(),true);
  const light = card.getByRole('button',{name:'Lumière'});
  const colors = button => {
    const style = getComputedStyle(button);
    return {foreground:style.color,background:style.backgroundColor};
  };
  const off = await light.evaluate(colors);
  await page.evaluate(() => window.state('light.h2s','on',{}));
  const on = await light.evaluate(colors);
  assert.equal(on.foreground,off.foreground);
  assert.notEqual(on.background,off.background);
});

test('printer shows the cover image from its own Bambu Lab device and falls back to the icon', {skip:!source}, async t => {
  const page = await dashboard(t,{viewport:{width:320,height:820}});
  const card = page.locator('signature-printer');
  await page.route('https://signature-model.test/**',route => route.request().url().endsWith('/missing')
    ? route.fulfill({status:404})
    : route.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="80" height="50"/>'}));
  await page.evaluate(() => {
    window.mount({type:'custom:signature-printer',entity:'sensor.h2s_status',job_entity:'sensor.h2s_job'});
    window.state('sensor.h2s_status','running',{});
    window.state('sensor.h2s_job','Benchy',{});
    window.state('image.other_cover','2026-03-01T04:05:00Z',{entity_picture:'https://signature-model.test/other'});
    window.state('image.h2s_pick','2026-03-01T04:05:00Z',{entity_picture:'https://signature-model.test/pick'});
  });
  await card.evaluate(host => {
    const entry = (device_id,translation_key) => ({device_id,translation_key,platform:'bambu_lab'});
    host.hass={...host.hass,entities:{
      'sensor.h2s_status':entry('h2s','print_status'),
      'image.other_cover':entry('other','cover_image'),
      'image.h2s_pick':entry('h2s','pick_image'),
      'image.h2s_modele_renomme':entry('h2s','cover_image'),
    }};
  });
  const preview = card.getByRole('button',{name:'Agrandir l’image du modèle'});
  const icon = card.locator('.device-icon > ha-icon');
  assert.equal(await preview.isVisible(),false);
  assert.equal(await icon.getAttribute('hidden'),null);
  const header = card.locator('.printer-header');
  const originalHeight = (await header.boundingBox()).height;
  await page.evaluate(() => window.state('image.h2s_modele_renomme','2026-03-01T04:06:00Z',{
    entity_picture:'https://signature-model.test/current',
  }));
  await preview.waitFor({state:'visible'});
  assert.equal(await preview.locator('img').getAttribute('src'),'https://signature-model.test/current');
  assert.notEqual(await icon.getAttribute('hidden'),null);
  assert.equal((await header.boundingBox()).height,originalHeight);
  await preview.click();
  assert.deepEqual(await page.evaluate(() => [window.commands.at(-1),window.actionTargets.at(-1)]),[
    {action:'more-info'},'image.h2s_modele_renomme',
  ]);
  await page.evaluate(() => window.state('sensor.h2s_status','finish',{}));
  assert.equal(await preview.isVisible(),true);
  const missingImage = page.waitForResponse('https://signature-model.test/missing');
  await page.evaluate(() => window.state('image.h2s_modele_renomme','2026-03-01T04:07:00Z',{
    entity_picture:'https://signature-model.test/missing',
  }));
  assert.equal((await missingImage).status(),404);
  assert.equal(await icon.getAttribute('hidden'),null);
  assert.equal(await preview.isVisible(),false);
  await page.evaluate(() => window.state('image.h2s_modele_renomme','2026-03-01T04:08:00Z',{
    entity_picture:'https://signature-model.test/recovered',
  }));
  await preview.waitFor({state:'visible'});
  await page.evaluate(() => window.state('sensor.h2s_status','idle',{}));
  assert.equal(await icon.getAttribute('hidden'),null);
  assert.equal(await preview.isVisible(),false);
});

test('printer readings open the corresponding entities during and after a job', {skip:!source}, async t => {
  const page = await dashboard(t,{viewport:{width:320,height:820}});
  const card = page.locator('signature-printer');
  await page.evaluate(() => {
    window.mount({
      type:'custom:signature-printer',entity:'sensor.h2s_print_status',progress_entity:'sensor.h2s_progress',
      job_entity:'sensor.h2s_job',remaining_time_entity:'sensor.h2s_remaining',elapsed_time_entity:'sensor.h2s_elapsed',
      stage_entity:'sensor.h2s_stage',start_time_entity:'sensor.h2s_start',end_time_entity:'sensor.h2s_end',
      filament_weight_entity:'sensor.h2s_weight',nozzle_entity:'sensor.h2s_nozzle',
      nozzle_target_entity:'sensor.h2s_nozzle_target',bed_entity:'sensor.h2s_bed',
      chamber_entity:'sensor.h2s_chamber',chamber_target_entity:'sensor.h2s_chamber_target',
      layer_entity:'sensor.h2s_layer',total_layers_entity:'sensor.h2s_layers',ams_humidity_entity:'sensor.h2s_humidity',
      ams_tray_entities:['sensor.h2s_ams_1','sensor.h2s_ams_2'],
      light_entity:'light.h2s',sections:[{items:[{name:'Ventilation',entity:'sensor.h2s_fan'}]}],
    });
    for (const [id,state,attributes] of [
      ['sensor.h2s_print_status','running'],['sensor.h2s_progress','64'],['sensor.h2s_stage','Changement de filament'],
      ['sensor.h2s_job','Benchy'],['sensor.h2s_remaining','11'],['sensor.h2s_elapsed','56'],
      ['sensor.h2s_start','2026-03-01T07:45:00Z'],['sensor.h2s_end','2026-03-01T08:41:00Z'],
      ['sensor.h2s_weight','5.8',{unit_of_measurement:'g'}],['sensor.h2s_nozzle','217',{unit_of_measurement:'°C'}],
      ['sensor.h2s_nozzle_target','220',{unit_of_measurement:'°C'}],['sensor.h2s_bed','60',{unit_of_measurement:'°C'}],
      ['sensor.h2s_chamber','28',{unit_of_measurement:'°C'}],['sensor.h2s_chamber_target','0',{unit_of_measurement:'°C'}],
      ['sensor.h2s_layer','93'],['sensor.h2s_layers','145'],['sensor.h2s_humidity','34',{unit_of_measurement:'%'}],
      ['sensor.h2s_ams_1','PLA',{name:'PLA Basic rouge',remain:62,tray_weight:1000,active:true}],
      ['sensor.h2s_ams_2','PLA',{name:'PLA Matte beige',remain:-1,tray_weight:1000}],
      ['sensor.h2s_fan','25',{unit_of_measurement:'%'}],['light.h2s','on'],
    ]) window.state(id,state,attributes ?? {});
  });
  assert.equal(await card.locator('.stage').textContent(),'Changement de filament');
  const chamberTarget = card.locator('.temperature').last().locator('.target');
  assert.equal(await chamberTarget.isVisible(),false);
  await page.evaluate(() => window.state('sensor.h2s_chamber_target','45',{unit_of_measurement:'°C'}));
  assert.equal(await chamberTarget.isVisible(),true);
  const target = card.locator('.temperature').first().locator('.target');
  assert.equal(await target.textContent(),' / 220 °C');
  assert.equal(await target.evaluate(node => {
    const measured = node.previousElementSibling.getBoundingClientRect();
    const setpoint = node.getBoundingClientRect();
    return setpoint.left >= measured.right && setpoint.top < measured.bottom;
  }),true);
  assert.equal(await card.locator('.print-result').isVisible(),false);
  assert.deepEqual(await card.locator('.spool-amounts:visible > *:visible').allTextContents(),['62 %','620 g']);
  const checkInfo = async (control,id,click = el => el.click()) => {
    await page.evaluate(() => {window.commands.length = 0; window.actionTargets.length = 0;});
    await click(control);
    assert.deepEqual(await page.evaluate(() => [window.commands,window.actionTargets]),[[{action:'more-info'}],[id]]);
  };
  for (const [selector,id] of [
    ['.status','print_status'],['.job','job'],['.completion','progress'],
    ['.remaining','remaining'],['.eta','end'],['.elapsed','elapsed'],['.stage','stage'],
    ['.measured[aria-label^="Buse"]','nozzle'],['.temperature:first-child .target','nozzle_target'],['.measured[aria-label^="Plateau"]','bed'],
    ['.measured[aria-label^="Couche"]','layer'],['.total','layers'],['.humidity','humidity'],
    ['.spool:first-child .spool-weight','ams_1'],['.spool:last-child .spool-info','ams_2'],['.section-reading','fan'],
  ]) await checkInfo(card.locator(selector),`sensor.h2s_${id}`);
  await checkInfo(target,'sensor.h2s_nozzle_target',el => el.press('Enter'));
  await checkInfo(card.getByRole('button',{name:'Lumière'}),'light.h2s',el => el.click({delay:600}));
  await page.evaluate(() => window.state('sensor.h2s_print_status','finish',{}));
  assert.equal(await card.locator('.completion').isVisible(),false);
  assert.equal(await target.isVisible(),false);
  assert.equal(await card.locator('.spool[data-active]').count(),0);
  assert.deepEqual((await card.locator('.result-value:visible').allTextContents()).slice(1),['56 min','5,8 g']);
  await checkInfo(card.getByRole('button',{name:/Fin/}),'sensor.h2s_end');
  await checkInfo(card.getByRole('button',{name:/Durée/}),'sensor.h2s_elapsed');
  await checkInfo(card.getByRole('button',{name:/Filament prévu/}),'sensor.h2s_weight');
  await page.evaluate(() => window.state('sensor.h2s_elapsed','unavailable',{}));
  assert.equal(await card.getByRole('button',{name:/Durée/}).textContent(),'Durée56 min');
  await checkInfo(card.getByRole('button',{name:/Durée/}),'sensor.h2s_start');
  assert.ok(await card.locator('.printer').evaluate(el => el.scrollWidth <= el.clientWidth + 2));
  await page.evaluate(() => window.state('sensor.h2s_print_status','running',{}));
  assert.equal(await card.locator('.completion').isVisible(),true);
  assert.equal(await card.locator('.print-result').isVisible(),false);
});

test('combined printer follows the AMS and keeps the job, camera and readings actionable', {skip:!source}, async t => {
  const page = await dashboard(t);
  const card = page.locator('signature-printer');
  await page.evaluate(() => {
    window.mount({
      type:'custom:signature-printer',variant:'combined',name:'Bambu Lab H2S',entity:'sensor.status',
      job_entity:'sensor.job',progress_entity:'sensor.progress',remaining_time_entity:'sensor.remaining',
      end_time_entity:'sensor.end',filament_weight_entity:'sensor.weight',layer_entity:'sensor.layer',
      total_layers_entity:'sensor.layers',camera_entity:'camera.h2s',light_entity:'light.h2s',
      nozzle_entity:'sensor.nozzle',nozzle_target_entity:'sensor.target',bed_entity:'sensor.bed',chamber_entity:'sensor.chamber',
      ams_tray_entities:['sensor.a1','sensor.a2','sensor.a3','sensor.a4'],ams_humidity_entity:'sensor.humidity',
    });
    for (const [key,state] of Object.entries({status:'running',job:'Heart_v2_0-10mm_Heart V2 - Test',
      progress:'0',remaining:'26',end:'13:37',weight:'12.5',layer:'42',layers:'65',humidity:'36'})) {
      window.state('sensor.'+key,state,key === 'weight' ? {unit_of_measurement:'g'} : {});
    }
    for (const [key,state] of Object.entries({nozzle:'213',target:'215',bed:'54',chamber:'28'})) {
      window.state('sensor.'+key,state,{unit_of_measurement:'°C'});
    }
    window.state('camera.h2s','idle',{});
    window.state('light.h2s','on',{});
    window.state('sensor.a1','Bambu PLA Metal',{color_name:'Cobalt Blue Metallic',color:'#436DA7FF',remain:100,tray_weight:1000,active:true});
    window.state('sensor.a2','Empty',{empty:true});
    window.state('sensor.a3','unavailable',{});
    window.state('sensor.a4','PETG HF',{remain_enabled:false,remain:87,color:'#ffffff',remaining_weight_g:300});
  });
  const progress = card.getByRole('progressbar');
  assert.equal(await progress.getAttribute('value'),'0');
  assert.equal(await card.locator('.job').textContent(),'Heart V2 · Test');
  assert.equal(await card.locator('.camera-panel .temperature').count(),3);
  assert.equal(await card.locator('.summary-values .result-value:visible').textContent(),'12,5 g');
  assert.equal(await card.locator('.spool[data-active] .material').textContent(),'PLA Metal');
  assert.equal(await card.locator('.spool[data-active] .color-name').textContent(),'Cobalt Blue Metallic');
  assert.deepEqual(await card.locator('.spool').evaluateAll(rows => rows.map(el => el.dataset.kind)),['spool','empty','unavailable','spool']);
  assert.equal(await card.locator('[data-unknown] .spool-percent').isVisible(),false);
  assert.equal(await card.locator('[data-unknown] .spool-weight').textContent(),'300 g');
  const reel = card.locator('.reel').first();
  for (const width of [503,360,320]) {
    await card.evaluate((el,w) => el.style.width = w + 'px',width);
    const layout = await card.locator('.spool[data-active]').evaluate(el => {
      const bounds = selector => el.querySelector(selector).getBoundingClientRect();
      const percent = bounds('.spool-percent'), weight = bounds('.spool-weight');
      const svg = bounds('.reel');
      return {inline:weight.left >= percent.right && weight.top < percent.bottom,
        fits:el.scrollWidth <= el.clientWidth + 1, size:[svg.width,svg.height]};
    });
    assert.equal(layout.inline,width !== 320);
    assert.ok(layout.fits);
    if (width === 503) assert.deepEqual(layout.size,[86,86]);
  }
  await card.evaluate(el => el.style.removeProperty('width'));
  const height = () => reel.locator('.winding').evaluate(el => el.getBBox().height);
  const full = await height();
  assert.ok(full > 0);
  await reel.evaluate(el => { window.originalReel = el; });
  await page.evaluate(() => {
    window.state('sensor.a1','Bambu PLA',{color:'#E34567FF',remain:4,remaining_weight_g:48});
    window.state('sensor.progress','65',{});
  });
  assert.equal(await progress.getAttribute('value'),'65');
  assert.equal(await reel.evaluate(el => el === window.originalReel && getComputedStyle(el).color),'rgb(227, 69, 103)');
  assert.ok(await height() < full);
  assert.equal(await card.locator('[data-low] .spool-percent').textContent(),'4 %');
  for (const width of [320,390,528,900]) {
    await page.setViewportSize({width,height:1100});
    assert.equal(await card.locator('.printer').evaluate(el => el.scrollWidth <= el.clientWidth + 1),true);
    assert.equal(await card.locator('.spool').evaluateAll(rows => new Set(rows.map(el => el.getBoundingClientRect().top)).size),1);
  }
  for (const selector of ['.completion','.eta','.remaining','.target','.camera','.humidity','.spool:first-child .reel']) {
    await card.locator(selector).click();
  }
  assert.deepEqual(await page.evaluate(() => window.actionTargets),
    ['sensor.progress','sensor.end','sensor.remaining','sensor.target','camera.h2s','sensor.humidity','sensor.a1']);
  await page.evaluate(() => {
    window.state('sensor.a1','PLA',{remain:0});
    window.state('sensor.status','pause',{});
  });
  assert.equal(await card.locator('.eta').isVisible(),false);
  assert.equal(await reel.locator('.winding').getAttribute('visibility'),'hidden');
  assert.equal(await card.locator('.spool-percent:visible').textContent(),'0 %');
  await page.evaluate(() => window.state('sensor.status','finish',{}));
  assert.equal(await progress.isVisible(),false);
  assert.equal(await card.locator('.target:visible').textContent(),' / 215,0 °C');
  assert.equal(await card.locator('.layer .measure-value').textContent(),'42 / 65');
  assert.deepEqual(await card.locator('.result-value:visible').allTextContents(),['13:37','12,5 g']);
  await page.evaluate(() => window.state('sensor.status','idle',{}));
  assert.equal(await card.locator('.summary-values').isVisible(),false);
});

test('combined printer keeps temperature targets beside readings, even outside a print', {skip:!source}, async t => {
  const page = await dashboard(t);
  const card = page.locator('signature-printer');
  await page.evaluate(() => {
    window.mount({
      type:'custom:signature-printer',variant:'combined',entity:'sensor.status',
      nozzle_entity:'sensor.nozzle',nozzle_target_entity:'sensor.nozzle_target',
      bed_entity:'sensor.bed',bed_target_entity:'sensor.bed_target',
      chamber_entity:'sensor.chamber',chamber_target_entity:'sensor.chamber_target',
    });
    window.state('sensor.status','running',{});
    for (const [key,value] of Object.entries({nozzle:213,nozzle_target:215,bed:54,bed_target:55,chamber:28,chamber_target:35})) {
      window.state('sensor.'+key,String(value),{unit_of_measurement:'°C'});
    }
  });
  const targets = card.locator('.measure-value .target:visible');
  assert.deepEqual(await targets.allTextContents(),[' / 215 °C',' / 55 °C',' / 35 °C']);
  const nozzleUnit = card.locator('.temperature').first().locator('.measured small');
  for (const width of [320,390,528]) {
    await page.setViewportSize({width,height:820});
    assert.equal(await nozzleUnit.isVisible(),width !== 320);
    assert.ok(await targets.evaluateAll(nodes => nodes.every(node => {
      const current = node.previousElementSibling;
      const value = current.getBoundingClientRect(), target = node.getBoundingClientRect();
      return target.left >= value.right && target.top < value.bottom &&
        parseFloat(getComputedStyle(node.firstElementChild).fontSize) < parseFloat(getComputedStyle(current).fontSize);
    })));
  }
  await page.setViewportSize({width:390,height:820});
  await page.evaluate(() => window.state('sensor.nozzle','213.4',{unit_of_measurement:'°C'}));
  assert.equal(await nozzleUnit.isVisible(),false);
  assert.equal(await targets.first().textContent(),' / 215 °C');
  await page.evaluate(() => {
    window.state('sensor.status','idle',{});
    window.state('sensor.nozzle_target','0',{unit_of_measurement:'°C'});
    window.state('sensor.chamber_target','32',{unit_of_measurement:'°F'});
  });
  assert.deepEqual(await targets.allTextContents(),[' / Arrêt',' / 55 °C',' / Arrêt']);
  assert.equal(await nozzleUnit.isVisible(),true);
  await card.getByRole('button',{name:'Plateau · Cible 55 °C'}).click();
  await card.getByRole('button',{name:'Buse · Cible Arrêt'}).press('Enter');
  assert.deepEqual(await page.evaluate(() => window.actionTargets),['sensor.bed_target','sensor.nozzle_target']);
  await page.evaluate(() => {
    window.state('sensor.status','finish',{});
    window.state('sensor.bed_target','0',{unit_of_measurement:'°C'});
    window.state('sensor.chamber_target','unavailable',{});
  });
  assert.deepEqual(await targets.allTextContents(),[' / Arrêt',' / Arrêt']);
  assert.equal(await card.locator('.temperature').last().locator('.measured').textContent(),'28 °C');
});

test('printer editor offers a tray entity picker and native action selectors', {skip:!source}, async t => {
  const page = await dashboard(t);
  const fields = await page.evaluate(async () => {
    customElements.define('ha-form',class extends HTMLElement {});
    const editor = await customElements.get('signature-printer').getConfigElement();
    editor.hass = {language:'fr',states:{},connection:{},user:{id:'qa'}};
    editor.setConfig({type:'custom:signature-printer',entity:'sensor.h2s_print_status'});
    document.body.append(editor);
    const root = editor.shadowRoot;
    const collect = () => Object.fromEntries([...root.querySelectorAll('ha-form')]
      .flatMap(form => form.schema.map(({name,selector}) => [name,selector])));
    const sources = collect();
    root.querySelector('[data-focus=actions]').click();
    return {sources,actions:collect()};
  });
  assert.equal(fields.sources.ams_tray_entities.entity.multiple,true);
  assert.deepEqual(fields.sources.variant.select.options.map(option => option.value),['classic','combined']);
  for (const field of ['stage_entity','start_time_entity','filament_weight_entity','nozzle_target_entity','bed_target_entity','chamber_target_entity']) {
    assert.ok(fields.sources[field].entity,field);
  }
  assert.deepEqual(fields.sources.camera_entity.entity.filter,[{domain:['camera','image']}]);
  assert.deepEqual(fields.actions.pause_action,{ui_action:{}});
  assert.deepEqual(fields.actions.resume_action,{ui_action:{}});
  assert.deepEqual(fields.actions.stop_action,{ui_action:{}});
});

test('thermostat template refresh keeps the focused draft and the pending command', {skip:!source}, async t => {
  const page = await dashboard(t);
  const card = page.locator('signature-thermostat');
  await page.evaluate(() => window.mount({type:'custom:signature-thermostat',entity:'climate.lounge',variant:'dial',color:'{{ accent }}'}));
  const slider = card.getByRole('slider');
  await slider.evaluate(input => {
    input.focus();
    input.value = '22';
    input.dispatchEvent(new Event('input'));
    window.templateResult('{{ accent }}','red');
  });
  assert.equal(await slider.evaluate(input => input.getRootNode().activeElement === input),true);
  assert.equal(await card.locator('.reading').textContent(),'22,0');
  await slider.evaluate(input => {
    input.dispatchEvent(new Event('change'));
    window.templateResult('{{ accent }}','blue');
  });
  assert.equal(await slider.isDisabled(),true);
  await card.locator('.increase').evaluate(button => button.click());
  assert.deepEqual(await page.evaluate(() => window.commands.map(action => action.data.temperature)),[22]);
  await page.evaluate(() => {
    const {state,attributes} = document.querySelector('signature-thermostat').hass.states['climate.lounge'];
    window.state('climate.lounge',state,{...attributes,temperature:22});
  });
  assert.equal(await slider.isEnabled(),true);
});

test('numeric ranges accept equivalent HA reports and skip already confirmed values', {skip:!source}, async t => {
  const page = await dashboard(t);
  await page.clock.install();
  for (const domain of ['input_number','number']) {
    const entity = domain + '.limit';
    await page.evaluate(entity => {
      window.mount({type:'custom:signature-compact',entity:'sensor.power',range:{entity,min:0,max:50}});
      window.state(entity,'10.0',{});
    },entity);
    const input = page.locator('.range-input');
    await input.evaluate(node => {
      node.value = '11';
      node.dispatchEvent(new Event('input'));
      node.dispatchEvent(new Event('change'));
    });
    assert.equal(await input.isDisabled(),true);
    await page.evaluate(entity => window.state(entity,'11.0',{}),entity);
    assert.equal(await input.isEnabled(),true);
    await input.evaluate(node => node.dispatchEvent(new Event('change')));
    await page.clock.fastForward(8001);
    assert.equal(await page.locator('.range-error').isVisible(),false);
  }
  assert.deepEqual(await page.evaluate(() => window.commands.map(action => [action.perform_action,action.data.value])),
    [['input_number.set_value',11],['number.set_value',11]]);
});

test('buffering players offer Pause on Panel, Compact and Activities', {skip:!source}, async t => {
  const page = await dashboard(t);
  const entity = 'media_player.lounge';
  for (const kind of ['panel','compact','activities']) {
    await page.evaluate(({kind,entity}) => {
      const options = kind === 'activities' ? {items:[{entity,control:'play_pause'}]} : {entity};
      window.mount({type:'custom:signature-' + kind,...options});
      window.state(entity,'buffering',{supported_features:16385});
    },{kind,entity});
    const card = page.locator('signature-' + kind);
    await card.getByRole('button',{name:/Pause/i}).click();
  }
  assert.deepEqual(await page.evaluate(() => window.commands.map(action => action.perform_action)),Array(3).fill('media_player.media_pause'));
});

test('graduated Compact uses the configured stops and keeps the terminal text separate from the maximum', {skip:!source}, async t => {
  const page = await dashboard(t);
  const entity = 'input_text.energy';
  await page.evaluate(entity => {
    window.mount({type:'custom:signature-compact',entity,show_state:false,show_icon:false,
      range:{entity,min:5,max:80,step:5,end_value:'Full',graduated:true,unit:'kWh',color:'{{ accent }}'},
      sub_button_columns:4,sub_buttons:['One','Two','Three','Other'].map(name=>({name,group_name:'days'}))});
    window.state(entity,'15',{});
  },entity);
  const slider = page.getByRole('slider');
  const labels = page.locator('.ruler-labels span');
  assert.equal(await page.locator('.mark').count(),17);
  assert.equal(await page.locator('.mark[data-reached]').count(),3);
  assert.equal(await slider.getAttribute('aria-valuetext'),'15 kWh');
  for (const width of [320,560]) {
    await page.locator('main').evaluate((el,w)=>el.style.width=w+'px',width);
    const visible = await labels.evaluateAll(nodes => nodes.filter(el=>el.offsetWidth).map(el=>el.textContent));
    assert.deepEqual(visible,width === 320 ? ['5','20','40','60','Full'] : ['5','20','40','60','80','Full']);
    const last = await labels.last().boundingBox();
    assert.ok(last.y + last.height <= (await page.locator('.sub').first().boundingBox()).y);
  }
  const {x,y,width,height} = await slider.boundingBox();
  await page.mouse.move(x+width/2,y+height/2);
  await page.mouse.down();
  assert.equal(await page.locator('output').textContent(),'45 kWh');
  await page.evaluate(()=>window.templateResult('{{ accent }}','rgb(72, 143, 172)'));
  assert.equal(await page.locator('.knob').evaluate(el=>getComputedStyle(el).borderColor),'rgb(72, 143, 172)');
  assert.equal(await page.evaluate(()=>window.commands.length),0);
  await page.mouse.up();
  assert.ok(await slider.isDisabled());
  await page.evaluate(id=>window.state(id,'45',{}),entity);
  await slider.press('End');
  assert.equal(await page.locator('output').textContent(),'Full');
  await page.evaluate(id=>window.state(id,'Full',{}),entity);
  await slider.press('ArrowLeft');
  assert.deepEqual(await page.evaluate(()=>window.commands.map(a=>[a.perform_action,a.target.entity_id,a.data.value])),
    ['45','Full','80'].map(value=>['input_text.set_value',entity,value]));
  await page.evaluate(id=>window.state(id,'80',{}),entity);
  assert.equal(await slider.getAttribute('aria-valuetext'),'80 kWh');
  await page.evaluate(id=>window.state(id,'unavailable',{}),entity);
  assert.ok(await slider.isDisabled());
  assert.equal(await page.locator('output').textContent(),'—');
});

test('Compact range and Cover keep the same slider through template pushes and command acknowledgement', {skip:!source}, async t => {
  const page = await dashboard(t);
  const template = '{{ accent }}';
  for (const kind of ['compact','cover']) {
    await page.evaluate(({kind,template}) => {
      if (kind === 'cover') window.mount({type:'custom:signature-cover',entity:'cover.lounge',color:template});
      else {
        window.mount({type:'custom:signature-compact',entity:'input_text.energy',range:{entity:'input_text.energy',min:0,max:100,color:template}});
        window.state('input_text.energy','30',{});
      }
    },{kind,template});
    const slider = page.locator('signature-'+kind).getByRole('slider');
    await slider.evaluate((node,template) => {
      window.originalSlider = node;
      node.focus();
      node.value = '66';
      node.dispatchEvent(new Event('input'));
      window.templateResult(template,'red');
    },template);
    assert.equal(await slider.evaluate(node => node === window.originalSlider && node.getRootNode().activeElement === node),true);
    assert.equal(await slider.inputValue(),'66');
    await slider.evaluate((node,template) => {
      node.dispatchEvent(new Event('change'));
      window.templateResult(template,'blue');
    },template);
    assert.equal(await slider.evaluate(node => node === window.originalSlider && node.disabled),true);
    assert.equal(await slider.inputValue(),'66');
    await page.evaluate(kind => {
      if (kind === 'cover') window.state('cover.lounge','open',{current_position:66,supported_features:15});
      else window.state('input_text.energy','66',{});
    },kind);
    assert.equal(await slider.isEnabled(),true);
  }
  assert.deepEqual(await page.evaluate(() => window.commands.map(action=>action.perform_action)),['input_text.set_value','cover.set_cover_position']);
});

test('an unavailable Compact switch keeps more-info available and recovers when its entity returns', {skip:!source}, async t => {
  const page = await dashboard(t);
  await page.clock.install();
  await page.evaluate(() => window.mount({type:'custom:signature-compact',entity:'switch.fridge',controls:false,name:'Frigo',
    sub_buttons:[{type:'switch',entity:'switch.fridge',double_tap_action:{action:'more-info'}}]}));
  const card = page.locator('signature-compact');
  const control = card.getByRole('switch');
  for (const state of ['unavailable','unknown']) {
    await page.evaluate(state => window.state('switch.fridge',state,{}),state);
    assert.equal(await control.isDisabled(),true);
    assert.match(await control.getAttribute('aria-label'),/Indisponible/);
    await control.evaluate(node => node.click());
  }
  await card.getByRole('button',{name:'Frigo',exact:true}).click();
  await page.evaluate(() => window.state('switch.fridge','off',{}));
  await control.click();
  await page.evaluate(() => window.state('switch.fridge','unavailable',{}));
  await page.clock.fastForward(600);
  await page.evaluate(() => window.state('switch.fridge','off',{}));
  await control.click();
  await page.clock.fastForward(600);
  assert.deepEqual(await page.evaluate(() => window.commands.map(action => action.action)),['more-info','toggle']);
});

test('adaptive media keeps playback and pause aligned, with a collapsible volume at rest', {skip:!source}, async t => {
  const page = await dashboard(t);
  await page.route('https://example.invalid/**', route => route.fulfill({
    contentType:'image/svg+xml', body:'<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"/>'
  }));
  const card = page.locator('signature-panel');
  const volume = card.getByRole('slider');
  const keys = card.locator('.media-keys');
  await page.evaluate(() => {
    const entity = 'media_player.lounge';
    window.mount({type:'custom:signature-panel',name:'Émilie',entity,media_layout:'adaptive',media_progress:true,
      illustration:{image:'https://example.invalid/speaker.png',media_artwork:true},hide:{power_button:true}});
    window.report = (state,extra={}) => window.state(entity,state,{supported_features:1|4|8|16|32|128|256|16384,
      media_title:'Midnight Coda',media_artist:'Ola Gjeilo',media_album_name:'Winter Songs',media_duration:222,
      media_position:84,volume_level:.38,entity_picture:'https://example.invalid/cover.png',...extra});
    window.report('playing');
  });
  const layout = () => card.evaluate(el => {
    const root=el.shadowRoot, box=node=>node.getBoundingClientRect();
    const buttons = [...root.querySelectorAll('.media-keys .control')].filter(el=>!el.hidden);
    return {height:box(root.querySelector('ha-card')).height,
      keys:buttons.map(b=>[box(b).x,box(b).width,getComputedStyle(b).backgroundColor])};
  });
  for (const width of [280,296,320,350,390,500]) {
    await page.locator('main').evaluate((el,w)=>el.style.width=w+'px',width);
    await page.evaluate(()=>window.report('playing'));
    const active=await layout();
    assert.equal(active.height,126);
    assert.equal(active.keys.length,3);
    assert.equal(await card.locator('.elapsed').textContent(),'1:24');
    assert.equal(await card.locator('.metric .detail').textContent(),'Ola Gjeilo · Winter Songs');
    assert.equal(await volume.inputValue(),'38');
    assert.equal(await card.locator('.art img').getAttribute('src'),'https://example.invalid/cover.png');
    await page.evaluate(()=>window.report('paused'));
    assert.deepEqual(await layout(),active);
    assert.equal(await keys.getByRole('button',{name:'Lecture'}).count(),1);
    await page.evaluate(()=>window.report('buffering'));
    assert.deepEqual(await layout(),active);
    await page.evaluate(()=>window.report('idle',{source:'Podcasts'}));
    assert.deepEqual(await layout(),{...active,height:56});
    const idle = await card.evaluate(el => {
      const box = selector => el.shadowRoot.querySelector(selector).getBoundingClientRect();
      const name = box('.name'), state = box('.number'), panel = box('ha-card');
      return {offset:name.left-panel.left, gap:state.top-name.bottom, bottom:panel.bottom-state.bottom};
    });
    if (width >= 296) assert.equal(idle.offset,56);
    assert.ok(idle.gap >= 0 && idle.bottom >= 5);
    assert.equal(await card.locator('.art img').getAttribute('src'),'https://example.invalid/speaker.png');
    assert.equal(await volume.count(),0);
    assert.equal(await card.locator('.progress').isVisible(),false);
    assert.equal(await card.locator('.number').textContent(),'idle · Podcasts');
  }
  await card.locator('.volume-toggle').click();
  assert.ok(await volume.isVisible());
  assert.ok((await layout()).height > 56);
  assert.equal(await page.evaluate(()=>window.commands.length),0);
  await volume.press('ArrowRight');
  await page.evaluate(()=>window.report('idle',{volume_level:.39}));
  assert.equal(await volume.inputValue(),'39');
  await volume.press('Escape');
  assert.equal((await layout()).height,56);
  await keys.getByRole('button',{name:'Lecture'}).click();
  await page.evaluate(()=>window.report('playing'));
  await keys.getByRole('button',{name:'Pause'}).click();
  await card.getByRole('button',{name:'Couper le son'}).click();
  await keys.getByRole('button',{name:'Suivant'}).click();
  await keys.getByRole('button',{name:'Précédent'}).click();
  const commands = await page.evaluate(()=>window.commands);
  assert.deepEqual(commands.map(a=>a.perform_action),['volume_set','media_play','media_pause','volume_mute','media_next_track','media_previous_track'].map(s=>'media_player.'+s));
  assert.equal(commands[0].data.volume_level,.39);
  assert.equal(commands[3].data.is_volume_muted,true);
  assert.ok(commands.every(action=>action.target.entity_id==='media_player.lounge'));
});

test('adaptive media respects device features, hidden controls and interrupted volume gestures', {skip:!source}, async t => {
  const page = await dashboard(t);
  await page.evaluate(()=>{
    const entity='media_player.lounge';
    window.configure = (features,state='playing',hide={})=>{
      window.mount({type:'custom:signature-panel',entity,media_layout:'adaptive',media_progress:true,hide});
      window.state(entity,state,{supported_features:features,volume_level:.4});
    };
    window.configure(1|4|16|32);
  });
  const player=page.locator('signature-panel');
  const input=player.getByRole('slider');
  assert.ok(await input.isVisible());
  assert.ok(!await player.locator('.progress').isVisible());
  await input.evaluate(node=>{
    node.dispatchEvent(new PointerEvent('pointerdown'));
    node.value='65'; node.dispatchEvent(new Event('input'));
    window.state('media_player.lounge','playing',{supported_features:1|4|16|32,volume_level:.42});
  });
  assert.equal(await input.inputValue(),'65');
  await input.evaluate(node=>{
    node.dispatchEvent(new PointerEvent('pointercancel'));
    node.dispatchEvent(new Event('change'));
  });
  assert.equal(await input.inputValue(),'42');
  assert.deepEqual(await page.evaluate(()=>window.commands),[]);
  await page.evaluate(()=>window.configure(128|4|8,'off',{volume_button:true}));
  assert.equal(await player.locator('.native button:visible').count(),1);
  await player.getByRole('button',{name:'Marche / arrêt'}).click();
  await page.evaluate(()=>window.configure(1024|8|4096));
  await player.getByRole('button',{name:'Baisser le volume'}).click();
  await player.getByRole('button',{name:'Monter le volume'}).click();
  await player.getByRole('button',{name:'Arrêter'}).click();
  assert.equal(await input.count(),0);
  assert.deepEqual(await page.evaluate(()=>window.commands.map(a=>a.perform_action)),
    ['turn_on','volume_down','volume_up','media_stop'].map(s=>'media_player.'+s));
  await page.evaluate(()=>window.configure(16384|4,'unavailable'));
  assert.ok(await player.locator('.playback').isDisabled());
  assert.ok(await player.locator('.volume-toggle').isDisabled());
});

test('Compact dial follows the reference, preserves zero readings and keeps the outlet independent', {skip:!source}, async t => {
  const page = await dashboard(t);
  const host = page.locator('signature-compact');
  await page.evaluate(() => {
    window.mount({type:'custom:signature-compact', entity:'sensor.load', name:'Congélateur',
      fill:{reference_entity:'sensor.total',dial:true,show_percentage:true,min_percentage:1,empty_color:'#818181'},
      color_background:true,show_state:false,sub_buttons:[
        {entity:'sensor.load',show_state:true,show_icon:false,show_background:false},
        {entity:'switch.outlet',type:'switch',color:'#8C6AAF'}
      ]});
    window.state('sensor.total','1000',{unit_of_measurement:'W'});
    window.state('switch.outlet','on',{});
  });
  const read = async (id,n,unit='W') => {
    await page.evaluate(([id,n,unit]) => window.state(id,n,{unit_of_measurement:unit}),[id,n,unit]);
    return host.locator('ha-card').evaluate(el => {
      const q = s => el.querySelector(s);
      return {
        label:q('.percentage').innerText, hidden:q('.percentage').hidden,
        value:q('.measurement-reading').innerText.replace(/\s/g,''),
        ticks:el.querySelectorAll('.dial-mark[data-reached]').length,
        disc:getComputedStyle(q('.icon')).backgroundColor,
        card:getComputedStyle(el).backgroundColor,
        track:getComputedStyle(q('.switch'),'::before').backgroundColor,
      };
    });
  };
  await host.evaluate(el=>el.style.width='146px');
  const zero = await read('sensor.load','0');
  assert.equal(zero.value,'0W');
  assert.equal(zero.ticks,0);
  assert.equal(await host.locator('.switch').getAttribute('aria-checked'),'true');
  const tiny = await read('sensor.load','2');
  assert.equal(tiny.value,'2W');
  assert.equal(tiny.hidden,true);
  assert.ok(tiny.ticks>0);
  const small = await read('sensor.load','50');
  assert.equal(small.label,'5 %');
  const big = await read('sensor.total','200');
  assert.equal(big.label,'25 %');
  assert.ok(big.ticks>small.ticks);
  assert.equal(big.track,zero.track);
  const red = rgb=>Number(rgb.match(/[\d.]+/)[0]) * (rgb.startsWith('color(srgb') ? 255 : 1);
  assert.ok(red(big.disc)<red(small.disc) && red(big.card)<red(small.card));
  for (const [value,unit] of [['0','W'],['unavailable','W'],['200','kW']]) {
    const invalid = await read('sensor.total',value,unit);
    assert.equal(invalid.value,'50W');
    assert.equal(invalid.hidden,true);
    assert.equal(invalid.ticks,0);
    assert.equal(invalid.card,zero.card);
  }
  await host.locator('.switch').click();
  assert.deepEqual(await page.evaluate(()=>window.actionTargets),['switch.outlet']);
});

test('Compact dial and two active selectors share the full row with a secondary status', {skip:!source}, async t => {
  const page = await dashboard(t);
  await page.evaluate(()=>{
    window.mount({type:'custom:signature-compact',entity:'sensor.load',name:'Zappi',compact_mode:'value',
      fill:{dial:true,max:670,show_percentage:true,min_percentage:1},sub_buttons:[
        {entity:'sensor.status',show_state:true,icon:'mdi:state-machine',show_icon:false,show_background:false},
        {entity:'select.mode',type:'select',show_icon:false},
        {entity:'input_select.priority',type:'select',show_icon:false,subtitle:'Priorité',subtitle_position:'inline'}
      ]});
    window.state('sensor.load','2',{unit_of_measurement:'W'});
    window.state('sensor.status','En pause',{});
    window.state('select.mode','Eco+',{options:['Eco+','Fast']});
    window.state('input_select.priority','2',{options:['1','2','3']});
  });
  const host=page.locator('signature-compact');
  assert.equal(await host.locator('.dial-details .caption').innerText(),'En pause');
  assert.equal(await host.locator('.dial-mark').count(),21);
  for (const width of [300,340,374,480]) {
    await host.evaluate((el,w)=>el.style.width=w+'px',width);
    const card = await host.locator('ha-card').boundingBox();
    assert.equal(card.height,62);
  }
  await host.locator('select').first().selectOption('Fast');
  await host.locator('select').last().selectOption('1');
  assert.deepEqual(await page.evaluate(()=>window.commands.map(c=>[c.target.entity_id,c.data.option])),
    [['select.mode','Fast'],['input_select.priority','1']]);
});

test('TV keeps the station and transport in one row even with a duration', {skip:!source}, async t => {
  const page = await dashboard(t);
  await page.route('https://example.invalid/**', route => route.fulfill({
    contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36"/>'
  }));
  await page.evaluate(() => {
    const entity='media_player.lounge';
    window.mount({type:'custom:signature-panel',name:'Télévision',entity,media_layout:'tv',media_progress:true,
      illustration:{image:'https://example.invalid/tv.png',media_artwork:true},secondary:'TV'});
    window.report = state => window.state(entity,state,{supported_features:1|4|8|16|32|128|256|16384,
      media_title:'BFM TV',source:'TV',media_duration:80,media_position:40,entity_picture:'https://example.invalid/channel.png'});
    window.report('on');
  });
  const panel=page.locator('signature-panel');
  for (const width of [280,320,390,500]) {
    await page.locator('main').evaluate((el,w)=>el.style.width=w+'px',width);
    for (const state of ['on','playing','paused','off']) {
      await page.evaluate(s=>window.report(s),state);
      const off=state==='off';
      assert.equal(await panel.locator('.number').textContent(),off?'off':'BFM TV');
      assert.equal(await panel.locator('.art img').getAttribute('src'),'https://example.invalid/'+(off?'tv':'channel')+'.png');
      assert.equal(await panel.locator('ha-card').evaluate(el=>el.offsetHeight),56);
      assert.equal(await panel.locator('.media-keys button:visible').count(),4);
      assert.equal(await panel.locator('.media-volume:visible,.progress:visible').count(),0);
    }
  }
  await panel.getByRole('button',{name:'Marche / arrêt'}).click();
  await page.evaluate(()=>window.report('playing'));
  await panel.getByRole('button',{name:'Pause'}).click();
  await panel.getByRole('button',{name:'Suivant'}).click();
  assert.deepEqual(await page.evaluate(()=>window.commands.map(a=>a.perform_action)),
    ['media_player.turn_on','media_player.media_pause','media_player.media_next_track']);
});

test('amplifier keeps volume visible without playback, respects features and drops stale source on power off', {skip:!source}, async t => {
  const page = await dashboard(t);
  await page.route('https://example.invalid/**', route => route.fulfill({
    contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36"/>'
  }));
  await page.evaluate(() => {
    const entity='media_player.lounge';
    window.amp = hide=>window.mount({type:'custom:signature-panel',name:'Amplificateur',entity,media_layout:'amplifier',
      media_short_name:'Ampli',media_progress:true,hide,illustration:{image:'https://example.invalid/amp.png',media_artwork:true}});
    window.report = (state,features=4|8,volume_level=.32)=>window.state(entity,state,{
      supported_features:features|1|16|32|128|256|16384,source:'TV Audio',volume_level,
      entity_picture:'https://example.invalid/album.png',media_position:4,media_duration:30});
    window.amp();
  });
  const panel=page.locator('signature-panel'),level=panel.getByRole('slider');
  for (const width of [280,320,399,400,500]) {
    await page.locator('main').evaluate((el,w)=>el.style.width=w+'px',width);
    assert.equal(await panel.locator('.name:visible').textContent(),width<400?'Ampli':'Amplificateur');
    for (const state of ['on','idle','playing','paused','standby','off','unknown','unavailable']) {
      await page.evaluate(s=>window.report(s),state);
      const on=['on','idle','playing','paused'].includes(state);
      assert.equal(await level.isVisible(),on);
      assert.equal(await panel.locator('.number').textContent(),on?'TV Audio':state);
      assert.equal(await panel.locator('.media-keys button:visible').count(),1);
      assert.equal(await panel.locator('.art img').getAttribute('src'),'https://example.invalid/amp.png');
      assert.equal(await panel.locator('.progress').isVisible(),false);
      assert.equal(await panel.locator('ha-card').evaluate(el=>el.offsetHeight),56);
      if (on) {
        const {x,y,width:w}=await level.boundingBox();
        const key=await panel.locator('.media-keys').boundingBox();
        assert.ok(w>60 && x+w<=key.x && Math.abs(y-key.y)<2);
        assert.equal(await level.inputValue(),'32');
      }
    }
  }
  await page.evaluate(()=>window.report('idle'));
  await level.press('ArrowRight');
  await panel.getByRole('button',{name:'Couper le son'}).click();
  await panel.getByRole('button',{name:'Marche / arrêt'}).click();
  await page.evaluate(()=>window.report('on',1024|8));
  await panel.getByRole('button',{name:'Monter le volume'}).click();
  assert.equal(await level.count(),0);
  await page.evaluate(()=>window.report('on',4,null));
  assert.ok(await level.isDisabled());
  await page.evaluate(()=>{window.amp({volume_button:true});window.report('on')});
  assert.equal(await level.count(),0);
  const actions=await page.evaluate(()=>window.commands);
  assert.deepEqual(actions.map(a=>a.perform_action),['volume_set','volume_mute','turn_off','volume_up'].map(s=>'media_player.'+s));
  assert.equal(actions[0].data.volume_level,.33);
  assert.ok(actions.every(a=>a.target.entity_id==='media_player.lounge'));
});
