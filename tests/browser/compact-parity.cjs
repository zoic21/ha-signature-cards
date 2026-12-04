// Optional paired browser check against the Signature Compact 1.7.0 Bubble distribution.
// Set SIGNATURE_BUBBLE_SOURCE to that checkout, BUBBLE_VARIANTS_NATIVE_SCRIPT_PATH to
// its pinned Bubble Card 3.4.1 distribution, and optionally BUBBLE_STYLE_BROWSER_PATH.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const ready = Boolean(source && process.env.BUBBLE_VARIANTS_NATIVE_SCRIPT_PATH);
const fixture = ready && require(path.resolve(source, 'styles/test/panel-variants.fixture.cjs'));
const reference = ready && require(path.resolve(source, 'shared/test/module.cjs')).loadModule('signature-compact').code;

const cases = {
  measure: {domain:'sensor', state:'75', type:'button', value:true},
  switch: {domain:'light', state:'on', type:'button'},
  number: {domain:'input_number', state:'20', type:'button'},
  cover: {domain:'cover', state:'open', type:'cover', features:11},
  climate: {domain:'climate', state:'heat', type:'climate', features:1},
  media: {domain:'media_player', state:'playing', type:'media-player', features:5}
};

async function mountPair(page, kind, scenario) {
  await page.evaluate(({kind, scenario, reference}) => {
    window.card.remove();
    window.signature?.remove();
    const id = scenario.domain + '.validation';
    const attributes = {
      friendly_name:'Test', supported_features:scenario.features || 0,
      min:5, max:30, step:.5, min_temp:5, max_temp:30, temperature:20, target_temp_step:.5, volume_level:.4
    };
    const hass = window.hass;
    hass.states = {...hass.states, [id]:{entity_id:id, state:scenario.state, attributes}};
    const tile = {entity:id, name:'Test', icon:'mdi:thermometer', show_name:true, show_state:true,
      tap_action:{action:'navigate', navigation_path:'#test'}};
    const options = {};
    let sub = [];
    if (kind === 'switch') {
      sub = [{entity:id, css_class:'power', icon:'mdi:power', show_icon:true, show_name:false,
        show_state:false, show_background:false, tap_action:{action:'toggle'}}];
      options.sub_button_styles = {power:{type:'switch'}};
    } else if (kind === 'number') {
      options.controls = 'number';
    } else if (scenario.value) {
      options.compact_mode = 'value';
    }
    const bubble = document.createElement('bubble-card');
    bubble.setConfig({...tile, type:'custom:bubble-card', card_type:scenario.type, button_type:'state',
      force_icon:true, scrolling_effect:false, card_layout:'large', rows:1, modules:[], styles:reference,
      signature_compact:options, sub_button:{main:sub}});
    const signature = document.createElement('signature-card');
    signature.setConfig({...tile, ...options, type:'custom:signature-card', layout:'compact'});
    document.querySelector('#cards').append(bubble, signature);
    bubble.hass = hass;
    signature.hass = hass;
    window.card = bubble;
    window.signature = signature;
    window.actions = [];
    signature.addEventListener('hass-action', event => window.actions.push(event.detail.config.tap_action));
  }, {kind, scenario, reference});
  await page.waitForFunction(media => {
    const bubble = window.card;
    if (bubble.initialLoad || !window.signature?.shadowRoot?.querySelector('ha-card')) return false;
    return media ? Boolean(bubble.card?.querySelector('.bubble-container')) : bubble.card?.dataset.dpLayout === 'compact';
  }, kind === 'media');
}

async function measure(page, kind) {
  return page.evaluate(kind => {
    const bubble = window.card.card;
    const standalone = window.signature.shadowRoot;
    const rect = (root, selector) => {
      const box = root.querySelector(selector).getBoundingClientRect();
      return [Math.round(box.width), Math.round(box.height)];
    };
    const frame = standalone.querySelector('ha-card');
    const expected = {measure:'.bubble-state', switch:'.power', number:'.dp-number-control button',
      cover:'.bubble-cover-button', climate:'.bubble-climate-minus-button'};
    const actual = {measure:'.value', switch:'.switch', number:'.control', cover:'.control', climate:'.control'};
    const visible = [...standalone.querySelectorAll('.control,input,.switch')]
      .filter(el => el.getBoundingClientRect().width > 0);
    if (kind === 'measure') standalone.querySelector('.value').click();
    for (const control of visible) {
      if (!control.disabled && control.localName === 'button') control.click();
    }
    return {
      frame:rect(standalone, 'ha-card'), reference:rect(bubble, '.bubble-container'),
      control:actual[kind] && rect(standalone, actual[kind]),
      referenceControl:expected[kind] && rect(bubble, expected[kind]),
      overflow:frame.scrollWidth - frame.clientWidth, labels:visible.map(el => el.getAttribute('aria-label')),
      actions:window.actions.map(action => action.perform_action || action.action)
    };
  }, kind);
}

test('Compact matches the Bubble frame and control targets in six paired scenarios', {skip:!ready}, async t => {
  const page = await fixture.setup(t);
  await page.addScriptTag({content:fs.readFileSync(path.resolve(__dirname, '../../dist/ha-signature-cards.js'), 'utf8')});
  for (const width of [188, 390, 760]) {
    for (const mode of ['light', 'dark']) {
      for (const [kind, scenario] of Object.entries(cases)) {
        await fixture.draw(page, {width, mode, kind:'double'});
        await mountPair(page, kind, scenario);
        const metrics = await measure(page, kind);
        const label = [kind, width, mode].join(' ');
        assert.deepEqual(metrics.frame, metrics.reference, label);
        assert.equal(metrics.overflow, 0, label);
        assert.deepEqual(metrics.control, metrics.referenceControl, label);
        if (kind === 'measure') assert.deepEqual(metrics.actions, ['more-info'], label);
        if (kind === 'switch') assert.deepEqual(metrics.actions, ['toggle'], label);
        if (kind === 'number') assert.deepEqual(metrics.actions, ['input_number.set_value', 'more-info'], label);
        if (kind === 'climate') assert.deepEqual(metrics.actions, ['climate.set_temperature', 'more-info'], label);
        if (kind === 'cover') assert.deepEqual(metrics.actions, ['cover.stop_cover', 'cover.close_cover'], label);
        if (kind === 'media') {
          assert.deepEqual(metrics.labels, ['Pause', 'Volume'], label);
          assert.deepEqual(metrics.actions, ['media_player.media_pause'], label);
        }
      }
    }
  }
});
