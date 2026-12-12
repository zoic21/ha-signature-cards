const assert = require('node:assert/strict');
const path = require('node:path');
const {test} = require('node:test');
const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const fixture = source && require(path.resolve(source, 'styles/test/browser.cjs')).fixture;

test('equipment names and card frames follow the same defaults and live theme', {skip:!source}, async t => {
  const page = await fixture(t, {prepare:null});
  await page.setContent('<main></main>');
  await page.addScriptTag({path:path.resolve(__dirname, '../../dist/ha-signature-cards.js'), type:'module'});
  await page.evaluate(() => {
    const entity = 'sensor.example';
    const hass = {connection:{}, states:{[entity]:{entity_id:entity, state:'10', attributes:{}}}};
    for (const [kind,config] of [
      ['compact',{entity}], ['room',{}], ['cover',{}], ['gauge',{entity}],
      ['details',{}], ['schedule',{}], ['printer',{}], ['activities',{items:[{entity, name:'Exemple'}]}],
    ]) {
      const card = document.createElement('signature-' + kind);
      card.setConfig({type:'custom:' + card.localName, name:'Exemple', ...config});
      card.hass = hass;
      document.querySelector('main').append(card);
    }
  });

  async function styles() {
    return page.locator('main > *').evaluateAll(cards => cards.map(card => {
      const root = card.shadowRoot;
      const frame = getComputedStyle(root.querySelector('ha-card,.activity'));
      const name = getComputedStyle(root.querySelector('.name,.details-name,.device h2'));
      return {card:card.localName, radius:frame.borderRadius, border:frame.borderTopWidth,
        shadow:frame.boxShadow, font:name.fontFamily, size:name.fontSize, weight:name.fontWeight};
    }));
  }

  const defaults = await styles();
  for (const row of defaults) {
    assert.equal(row.radius, '22px', row.card);
    assert.equal(row.border, '1px', row.card);
    assert.equal(row.shadow, defaults[0].shadow, row.card);
    assert.notEqual(row.shadow, 'none', row.card);
    assert.equal(row.font, defaults[0].font, row.card);
    assert.equal(row.size, '14px', row.card);
    assert.equal(row.weight, '600', row.card);
  }

  await page.addStyleTag({content:`main {
    --signature-card-border-radius: 17px; --signature-card-box-shadow: none;
    --signature-font-family: monospace; --signature-name-font-size: 18px;
    --signature-font-weight-semibold: 700;
  }`});
  for (const {card,radius,shadow,font,size,weight} of await styles()) {
    assert.deepEqual([radius,shadow,font,size,weight], ['17px','none','monospace','18px','700'], card);
  }
});
