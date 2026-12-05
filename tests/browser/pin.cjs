// Set SIGNATURE_BUBBLE_SOURCE to the reference checkout and optionally BUBBLE_STYLE_BROWSER_PATH.
const assert = require('node:assert/strict');
const path = require('node:path');
const {test} = require('node:test');
const {build} = require('esbuild');
const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const fixture = source && require(path.resolve(source, 'styles/test/browser.cjs')).fixture;
const skip = source ? false : 'Set SIGNATURE_BUBBLE_SOURCE to the reference checkout.';

async function setup(t, policy = {}) {
  const page = await fixture(t, {prepare:null, viewport:{width:420,height:720}});
  const bundle = await build({stdin:{contents:`
    import {guardPin, installPin, disposePin} from './pin.js';
    import {bindActions} from './common.js';
    import './pin-editor.js';
    window.pinTest = {guardPin,installPin,disposePin,bindActions};`,
    resolveDir:path.resolve(__dirname,'../../src')},bundle:true,format:'iife',write:false});
  await page.setContent('<section id="card"></section>');
  await page.addScriptTag({content:bundle.outputFiles[0].text});
  await page.evaluate(policy => {
    const host = document.querySelector('#card');
    const root = host.attachShadow({mode:'open'});
    root.innerHTML = '<button id="surface">Surface</button><button id="first" data-pin-index="1">Light</button><button id="second" data-pin-index="2">Light</button><input id="volume" data-pin-index="3" type="range">';
    const calls = window.calls = [];
    const hass = host.hass = {user:{id:'tablet'},language:'fr',connection:{},callService(...args){calls.push(args)}};
    const config = window.config = {pin:{code:'0073',...policy}};
    pinTest.installPin(host, config, hass);
    const target = id => root.querySelector('#'+id);
    pinTest.bindActions(target('surface'),hass,host,'light.sample',{
      tap_action:{action:'more-info'},hold_action:{action:'navigate',navigation_path:'#extra'},
      double_tap_action:{action:'toggle'}
    });
    let count = 0;
    for (const id of ['first', 'second']) {
      const index = ++count;
      target(id).onclick = () => target(id).dispatchEvent(new CustomEvent('hass-action',{
        detail:{config:{entity:'light.sample',tap_action:{action:'toggle'}},action:'tap',index},
        bubbles:true,composed:true,cancelable:true
      }));
    }
    target('volume').onchange = e => {
      const level = Number(e.target.value);
      pinTest.guardPin(host, e.target, () => hass.callService('media_player','volume_set',{volume_level:level/100}));
    };
    document.addEventListener('hass-action', e=>calls.push(e.detail));
    document.addEventListener('hass-more-info', e=>calls.push(e.detail));
  },policy);
  return page;
}

const dialog = page => page.getByRole('dialog',{name:'Code requis'});
async function submit(page, code) {
  const input = dialog(page).locator('input');
  await input.focus();
  await input.pressSequentially(code);
  await input.press('Enter');
}
const calls = page => page.evaluate(() => window.calls);

test('PIN validates the original tap, hold, double tap and native details separately', {skip}, async t => {
  const page = await setup(t);
  const surface = page.getByRole('button',{name:'Surface'});
  await surface.click();
  await dialog(page).waitFor();
  await submit(page,'1');
  await dialog(page).getByRole('alert').waitFor();
  assert.equal(await dialog(page).locator('input').inputValue(), '');
  assert.deepEqual(await calls(page),[]);
  await submit(page,'0073');
  await dialog(page).waitFor({state:'detached'});
  assert.equal((await calls(page))[0].config.tap_action.action,'more-info');

  await surface.dblclick();
  await dialog(page).waitFor();
  await page.keyboard.press('Escape');
  await dialog(page).waitFor({state:'detached'});
  assert.equal((await calls(page)).length,1);
  const rect = await surface.boundingBox();
  await page.mouse.move(rect.x+10, rect.y+5);
  await page.mouse.down();
  await dialog(page).waitFor();
  await page.mouse.up();
  await submit(page,'0073');
  assert.equal((await calls(page))[1].config.tap_action.navigation_path,'#extra');

  // Do not release a second event that arrived while an earlier question was open.
  await page.evaluate(()=>{
    const origin=document.querySelector('#card').shadowRoot.querySelector('#second');
    for (const entityId of ['light.original','light.other']) origin.dispatchEvent(new CustomEvent('hass-more-info',{
      detail:{entityId},composed:true,bubbles:true,cancelable:true
    }));
  });
  await submit(page,'0073');
  assert.deepEqual((await calls(page)).slice(2),[{entityId:'light.original'}]);
});

test('scoped PIN distinguishes same-entity controls, guards range commits and invalidates pending requests', {skip}, async t=>{
  const page=await setup(t, {scope:'sub_buttons',sub_buttons:['2','3'],users:['tablet']});
  await page.locator('#first').click();
  assert.equal((await calls(page))[0].index,1);
  await page.locator('#second').focus();
  await page.keyboard.press('Enter');
  await dialog(page).waitFor();
  await submit(page,'0073');
  assert.equal((await calls(page))[1].index,2);
  const slider=page.locator('#volume');
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  await dialog(page).waitFor();
  assert.equal((await calls(page)).length,2);
  await submit(page,'0073');
  assert.deepEqual((await calls(page))[2],['media_player','volume_set',{volume_level:.51}]);
  await page.locator('#second').click();
  await dialog(page).waitFor();
  await page.evaluate(()=>{
    const host=document.querySelector('#card');
    host.hass={...host.hass, user:{id:'owner'}, connection:{}};
    pinTest.installPin(host, window.config, host.hass);
  });
  await dialog(page).waitFor({state:'detached'});
  assert.equal((await calls(page)).length,3);
  await page.locator('#second').click();
  assert.equal((await calls(page)).length,4);
  await page.evaluate(()=>{
    const host=document.querySelector('#card');
    host.hass={...host.hass,user:{id:'tablet'}};
    pinTest.installPin(host, window.config, host.hass);
  });
  await page.locator('#second').click();
  await dialog(page).waitFor();
  await page.evaluate(()=>pinTest.disposePin(document.querySelector('#card')));
  await dialog(page).waitFor({state:'detached'});
  assert.equal((await calls(page)).length,4);
});

test('PIN editor keeps drafts local, hashes a replacement and preserves advanced configuration', {skip}, async t=>{
  const page=await setup(t);
  await page.evaluate(()=>{
    const editor=document.createElement('signature-pin-editor');
    editor.value={code:'0073',users:['tablet'],unknown:'preserved'};
    editor.hass={language:'en',user:{id:'tablet'},connection:{}};
    editor.cardConfig={items:[{entity:'switch.test'}]};
    window.changes=[];
    editor.addEventListener('value-changed',e=>changes.push(e.detail.value));
    document.body.append(editor);
  });
  const input=page.getByLabel('New PIN');
  await input.fill('0074');
  assert.deepEqual(await page.evaluate(()=>changes),[]);
  await page.getByRole('button',{name:'Replace PIN'}).click();
  const next=await page.evaluate(()=>changes[0]);
  assert.equal(next.code_hash,require('node:crypto').createHash('sha256').update('0074').digest('hex'));
  assert.ok(!('code' in next));
  assert.deepEqual(next.users,['tablet']);
  assert.equal(next.unknown,'preserved');
  assert.equal(await input.inputValue(),'');
});
