// Optional comparison with the published Square 2.1.0 module in the Bubble repository's DOM fixture.
// SIGNATURE_BUBBLE_SOURCE points to that checkout with its npm dependencies installed.
// BUBBLE_STYLE_BROWSER_PATH can override its Playwright Chromium executable.
const assert = require('node:assert/strict');
const path = require('node:path');
const { test } = require('node:test');

const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const bundle = path.resolve(__dirname, '../../dist/ha-signature-cards.js');
const fixture = source && require(path.resolve(source, 'styles/test/browser.cjs')).fixture;
const render = source && require(path.resolve(source, 'styles/test/fixtures.cjs')).render;
const moduleCode = source && require(path.resolve(source, 'shared/test/module.cjs')).loadModule('signature-square').code;

async function setup(t) {
  const page = await fixture(t);
  await page.addScriptTag({path:bundle});
  // Generate a 4×2 test atlas in memory. All image requests stay in Playwright.
  const png = await page.evaluate(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 40;
    canvas.height = 20;
    const context = canvas.getContext('2d');
    for (let index = 0; index < 8; index++) {
      context.fillStyle = 'hsl(' + index * 45 + ' 60% 50%)';
      context.fillRect(index % 4 * 10, Math.floor(index / 4) * 10, 10, 10);
    }
    return canvas.toDataURL('image/png').split(',')[1];
  });
  await page.route('https://square.example.invalid/**', route =>
    route.fulfill({contentType:'image/png', body:Buffer.from(png, 'base64')}));
  return page;
}

async function mountPair(page, width, mode, plain) {
  await render(page, {width, mode, plain});
  await page.evaluate(({moduleCode, width, mode}) => {
    const bubble = document.querySelector('[data-id="square"]').shadowRoot;
    const ctx = window.contexts.find(context => context.card === bubble.querySelector('ha-card'));
    const evaluateModule = new Function('hass', 'onTeardown', 'renderTemplate', 'return `' + moduleCode + '`;');
    const card = document.createElement('signature-square');
    const slot = document.createElement('div');
    slot.style.width = width + 'px';
    slot.className = 'fixture';
    document.querySelector('#cards').append(slot);
    slot.append(card);
    const root = card.shadowRoot;
    const entity = 'sensor.demo';
    const name = 'Extérieur';
    const states = {
      [entity]:{entity_id:entity, state:'2.5', attributes:{friendly_name:name, unit_of_measurement:'km/h'}},
      'sensor.humidity':{entity_id:'sensor.humidity', state:'45', attributes:{unit_of_measurement:'%'}},
    };
    const hass = {
      states, language:'fr', themes:{darkMode:mode === 'dark'},
      formatEntityState: state => state.state.replace('.', ',') + ' ' + state.attributes.unit_of_measurement
    };
    const draw = async (options, icon = false) => {
      ctx.config.show_icon = icon;
      ctx.elements.iconContainer.classList.toggle('hidden', !icon);
      ctx.config.signature_square = options;
      ctx._hass.themes = hass.themes;
      ctx._hass.states[entity] = states[entity];
      bubble.querySelector('.bubble-name').textContent = name;
      bubble.querySelectorAll('style')[1].textContent = evaluateModule.call(ctx,
        ctx._hass, fn => { ctx.teardown = fn; }, value => value);
      card.setConfig({type:'custom:signature-square', entity, name, show_icon:icon, ...options});
      card.hass = hass;
      await Promise.resolve();
    };
    window.squarePair = {card, bubble, root, draw, entity, hass};
  }, {moduleCode, width, mode});
}

test('Square keeps full labels and units in compact tiles with right-aligned values', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  await page.setContent('<!doctype html><html lang="fr"><body></body></html>');
  await page.addScriptTag({path:bundle});
  const result = await page.evaluate(async () => {
    const readings = [
      ['Température','8.7','°C','mdi:thermometer',1],
      ['Humidité','88','%','mdi:water-percent',0],
      ['Geiger','110','nSv/h','mdi:radioactive',0],
    ];
    const card = document.createElement('signature-square');
    const slot = document.createElement('div');
    slot.style.display = 'grid';
    document.body.append(slot);
    slot.append(card);
    const root = card.shadowRoot;
    const body = () => root.querySelector('.body');
    const draw = async (data, options) => {
      const [name,state,unit,icon,precision] = data;
      const entity = 'sensor.test';
      card.setConfig({type:'custom:signature-square',entity,name,icon,auto_height:true,...options});
      card.hass = {connection:{},language:'fr',entities:{[entity]:{display_precision:precision}},states:{[entity]:{state,attributes:{unit_of_measurement:unit}}}};
      await Promise.resolve();
    };
    const measurements = [];
    for (const width of [91,125,190]) {
      slot.style.width = width + 'px';
      for (const data of readings) {
        await draw(data,{compact_header:true,value_alignment:'right'});
        const title = root.querySelector('.title');
        const value = root.querySelector('.value').getBoundingClientRect();
        const number = root.querySelector('.number').getBoundingClientRect();
        const unit = root.querySelector('.unit').getBoundingClientRect();
        const titleRange = document.createRange();
        titleRange.selectNodeContents(title);
        const titleBox = title.getBoundingClientRect();
        measurements.push({
          width, name:title.textContent, icon:root.querySelector('.main-icon').offsetWidth,
          height:Math.round(root.querySelector('ha-card').getBoundingClientRect().height),
          labelFits:[...titleRange.getClientRects()].every(rect=>rect.right <= titleBox.right + 1),
          unitTogether:unit.top < number.bottom && unit.left >= number.right - 1,
          rightGap:body().getBoundingClientRect().right - value.right - parseFloat(getComputedStyle(body()).paddingRight),
        });
      }
    }
    await draw(readings[0],{});
    return {measurements, defaultIcon:root.querySelector('.main-icon').offsetWidth,
      defaultAlignment:getComputedStyle(root.querySelector('.value')).justifySelf};
  });
  assert.equal(result.measurements.length,9);
  for (const tile of result.measurements) {
    assert.ok(tile.icon===24 && tile.height===93 && tile.labelFits && tile.unitTogether && Math.abs(tile.rightGap)<1,
      JSON.stringify(tile));
  }
  assert.equal(result.defaultIcon,36);
  assert.equal(result.defaultAlignment,'start');
});

test('Square places the icon to the right of the reading in compact automatic tiles', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  await page.setContent('<!doctype html><html lang="fr"><body></body></html>');
  await page.addScriptTag({path:bundle});
  const result = await page.evaluate(async () => {
    const groups = [
      [['PM 2,5','1','µg/m³','mdi:blur'],['Pollens','Très élevé','','mdi:flower-pollen-outline']],
      [['Température','8.7','°C','mdi:thermometer',1],['Humidité','88','%','mdi:water-percent'],['Geiger','110','nSv/h','mdi:radioactive']],
    ];
    const rows = groups.map(group => {
      const row = document.createElement('div');
      row.style.cssText = 'display:grid;gap:8px;grid-template-columns:repeat(' + group.length + ',minmax(0,1fr))';
      document.body.append(row);
      for (const [name,state,unit,icon,precision=0] of group) {
        const card = document.createElement('signature-square');
        row.append(card);
        const entity = 'sensor.test';
        card.setConfig({type:'custom:signature-square',entity,name,icon,auto_height:true,icon_position:'bottom_right'});
        card.hass = {connection:{},language:'fr',entities:{[entity]:{display_precision:precision}},states:{[entity]:{state,attributes:{unit_of_measurement:unit}}}};
      }
      return row;
    });
    const readings = [];
    for (const width of [288,350,390]) {
      for (const row of rows) row.style.width = width + 'px';
      await Promise.resolve();
      for (const card of rows.flatMap(row=>[...row.children])) {
        const root = card.shadowRoot;
        const box = selector => root.querySelector(selector).getBoundingClientRect();
        const body = box('.body');
        const icon = box('.main-icon');
        const value = box('.value');
        const title = root.querySelector('.title');
        const unit = root.querySelector('.unit');
        const unitRange = document.createRange();
        unitRange.selectNodeContents(unit);
        readings.push({
          width, name:title.textContent, height:Math.round(box('ha-card').height),
          glyphSize:getComputedStyle(root.querySelector('.main-icon ha-icon')).getPropertyValue('--mdc-icon-size').trim(),
          labelFits:title.scrollWidth<=title.clientWidth+1,
          unitFits:unitRange.getClientRects().length<=1,
          leftGap:value.left-body.left, rightGap:body.right-icon.right,
          separation:icon.left-value.right, bottomGap:Math.abs(value.bottom-icon.bottom),
        });
      }
    }
    return readings;
  });
  assert.equal(result.length,15);
  for (const reading of result) {
    assert.ok(reading.height===93 && reading.glyphSize==='20px' && reading.labelFits && reading.unitFits &&
      reading.leftGap===9 && reading.rightGap===9 && reading.separation>=3 && reading.bottomGap<1,
    JSON.stringify(reading));
  }
});

test('Square matches Bubble geometry, units and themed atlas across 64 renderings', {skip:!source}, async t => {
  const page = await setup(t);
  for (const width of [142, 180, 328, 600]) {
    for (const mode of ['light', 'dark']) {
      for (const plain of [false, true]) {
        await mountPair(page, width, mode, plain);
        const metrics = await page.evaluate(async () => {
          const {root, bubble, draw} = window.squarePair;
          const relative = (element, frame) => {
            const rect = element.getBoundingClientRect();
            return [rect.left - frame.left, rect.top - frame.top, rect.width, rect.height];
          };
          const geometry = (root, selectors) => {
            const frame = root.querySelector(selectors[0]).getBoundingClientRect();
            return selectors.map(selector => relative(root.querySelector(selector), frame));
          };
          const sample = [];
          const atlas = {
            image:'https://square.example.invalid/day.png', image_dark:'https://square.example.invalid/night.png',
            columns:4, rows:2, index:1, index_dark:3, offset_y_dark:8
          };
          for (const art of [false, true]) {
            for (const icon of [false, true]) {
              await draw({secondary:'Rafales · 3,2 km/h', ...(art ? {illustration:atlas} : {})}, icon);
              const referenceArt = getComputedStyle(bubble.querySelector('.bubble-content-container'), '::after');
              const image = root.querySelector('.art img');
              const artBox = root.querySelector('.art').getBoundingClientRect();
              sample.push({
                art, icon, actual:geometry(root, ['ha-card','.title','.value','.secondary']),
                expected:geometry(bubble, ['.bubble-container','.bubble-name','.bubble-state','.dp-secondary']),
                text:['.value','.secondary'].map(selector => root.querySelector(selector).textContent),
                referenceText:['.bubble-state','.dp-secondary'].map(selector => bubble.querySelector(selector).textContent),
                referenceArtWidth:parseFloat(referenceArt.width) || 0, width:artBox.width, height:artBox.height,
                referenceURL:referenceArt.backgroundImage, src:image?.src, top:image?.style.top, left:image?.style.left
              });
            }
          }
          return sample;
        });
        for (const m of metrics) {
          const label = JSON.stringify({width, mode, plain, art:m.art, icon:m.icon});
          for (let i = 0; i < m.expected.length; i++) {
            for (let j = 0; j < m.expected[i].length; j++) {
              assert.ok(Math.abs(m.actual[i][j] - m.expected[i][j]) < .1, label + ' rectangle ' + i);
            }
          }
          assert.deepEqual(m.text, m.referenceText, label);
          assert.ok(Math.abs(m.width - m.referenceArtWidth) < .1, label + ' atlas width');
          if (m.art) {
            assert.ok(Math.abs(m.width - m.height) < .1, label + ' atlas aspect ratio');
            assert.ok(m.referenceURL.includes(m.src), label + ' themed source');
            assert.equal(m.left, mode === 'dark' ? '-300%' : '-100%', label);
            assert.equal(m.top, mode === 'dark' ? '-8%' : '0%', label);
          }
        }
      }
    }
  }
});

test('Square retains auto height, localized actions, dynamic atlas and alert transitions', {skip:!source}, async t => {
  const page = await setup(t);
  await mountPair(page, 180, 'dark', true);
  const result = await page.evaluate(async () => {
    const {card, root, bubble, draw, hass} = window.squarePair;
    const measurements = [];
    for (const secondary of ['', 'Rafales', '   ']) {
      await draw({auto_height:true, center_value_without_secondary:true, secondary});
      measurements.push([root.querySelector('ha-card').offsetHeight, bubble.querySelector('.bubble-container').offsetHeight]);
    }
    const empty = {state:'0', attributes:{alerts:[]}};
    const alert = {id:'rule:humidity:sensor.humidity', entity_id:'sensor.humidity'};
    const active = {state:'1', attributes:{alerts:[alert]}};
    const states = hass.states;
    const sensor = 'sensor.alert_manager_main_';
    const updateBadges = async (a, p) => {
      card.hass = {...hass, states:{...states, [sensor + 'active']:a, [sensor + 'pending']:p}};
      await Promise.resolve();
      return root.querySelector('[data-am-state]')?.dataset.amState || 'clear';
    };
    await draw({secondary:'sensor.humidity', controls:'measure', tap_action:{action:'navigate', navigation_path:'#square'},
      sub_buttons:[{entity:'sensor.demo', visibility:[{condition:'state', state:'1'}]},
        {entity:'sensor.humidity', show_state:true}]});
    const frame = root.querySelector('ha-card').getBoundingClientRect();
    const control = root.querySelector('.sub').getBoundingClientRect();
    const actions = [];
    card.addEventListener('hass-action', e => {
      actions.push([e.detail.config.entity, e.detail.config.tap_action.action]);
    });
    for (const selector of ['.surface', '.value', '.secondary', '.sub']) root.querySelector(selector).click();
    const badges = [await updateBadges(empty, active), await updateBadges(active, active), await updateBadges(empty, empty)];
    const tpl = "{{ states('sensor.humidity') }}";
    let publish;
    hass.connection = {subscribeMessage: async (cb, message) => {
      if (message.template === tpl) publish = cb;
      return () => {};
    }};
    await draw({name:tpl, illustration:{image:'https://square.example.invalid/day.png', columns:2, rows:2, index:tpl}});
    await Promise.resolve();
    publish({result:'2'});
    await Promise.resolve();
    const template = [root.querySelector('.title').textContent, root.querySelector('.art img').style.top];
    publish({result:'-1'});
    await Promise.resolve();
    return {measurements, actions, badges, template, emptyArt:root.querySelector('.art').hidden,
      secondControl:{offset:control.top - frame.top, height:control.height}};
  });
  for (const [actual, expected] of result.measurements) assert.equal(actual, expected);
  assert.deepEqual(result.actions, [['sensor.demo','navigate'], ['sensor.demo','more-info'],
    ['sensor.humidity','more-info'], ['sensor.humidity','more-info']]);
  assert.deepEqual(result.badges, ['pending','active','clear']);
  assert.deepEqual(result.template, ['2','-100%']);
  assert.equal(result.emptyArt, true);
  assert.ok(result.secondControl.offset > 75);
  assert.equal(result.secondControl.height, 24);
});
