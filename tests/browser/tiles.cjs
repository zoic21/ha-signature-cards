// Set SIGNATURE_BUBBLE_SOURCE to the checkout of zoic21/ha_bubble_module with
// its Playwright dependencies installed. BUBBLE_STYLE_BROWSER_PATH is optional.
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const esbuild = require('esbuild');
const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const fixture = source && require(path.resolve(source,'styles/test/browser.cjs')).fixture;
const renderReference = source && require(path.resolve(source,'styles/test/fixtures.cjs')).render;

test('room and panel preserve geometry, linked actions, filtered controls and media focus', {skip:!source}, async t => {
  const page = await fixture(t);
  await renderReference(page,{width:390,mode:'dark'});
  const dir = path.resolve(__dirname,'../../src');
  const bundle = esbuild.buildSync({stdin:{contents:"import * as tiles from './tiles.js'; window.testTiles = tiles;",resolveDir:dir},
    format:'iife',bundle:true,write:false});
  await page.addScriptTag({content:bundle.outputFiles[0].text});
  await page.route('https://tiles.example.invalid/image.svg',route => route.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"/>'}));
  const result = await page.evaluate(() => {
    const host = document.createElement('section');
    document.body.append(host);
    const root=host.attachShadow({mode:'open'}); host.style='width:390px;display:block';
    const events=[];
    host.addEventListener('hass-action',e=>events.push(e.detail.config));
    const states = {
      'sensor.room':{state:'21.3',attributes:{unit_of_measurement:'°C'}},
      'light.room':{state:'on',attributes:{}}, 'binary_sensor.door':{state:'off',attributes:{}},
      'media_player.room':{state:'playing',attributes:{media_title:'Concert',supported_features:5,media_position:35,media_duration:150,volume_level:.4}}
    };
    const hass={states,language:'fr',themes:{darkMode:true}};
    const height=()=>root.querySelector('ha-card').getBoundingClientRect().height;
    const c={name:'Room',temperature_entity:'sensor.room',sub_buttons:[
      {entity:'binary_sensor.door',visibility:[{condition:'state',state:'on'}]},
      {entity:'light.room',tap_action:{action:'toggle'}}]};
    testTiles.renderRoom(root,c,hass);
    const classic=height();
    root.querySelector('.sub').click();
    const pin=root.querySelector('.sub').dataset.pinIndex;
    testTiles.renderRoom(root,{...c,room_mode:'illustrated',illustration:{image:'https://tiles.example.invalid/image.svg'}},hass);
    const illustrated=height();
    testTiles.renderRoom(root,{...c,room_control_columns:1,sub_buttons:['light.room','light.room'],room_mode:'illustrated'},hass);
    const twoRows=height();
    testTiles.renderPanel(root,{entity:'sensor.room',information:[{entity:'sensor.room',tap_action:{action:'navigate',navigation_path:'#metric'}}]},hass);
    const classicPanel=height();
    root.querySelectorAll('.metric .value')[1].click();
    const media={entity:'media_player.room',media_layout:'aligned',media_progress:true};
    testTiles.renderPanel(root,media,hass);
    const mediaPanel=height(), volume=root.querySelector('input[type=range]');
    volume.focus(); testTiles.renderPanel(root,media,{...hass,states:{...states}});
    const focus=root.activeElement===volume;
    volume.value='42';volume.dispatchEvent(new Event('change'));
    const elapsed=root.querySelector('.elapsed').textContent;
    const ref=document.querySelector('[data-id="room-no-controls"]').shadowRoot.querySelector('.bubble-container').getBoundingClientRect().height;
    testTiles.disposeTiles(root);
    return {classic,illustrated,twoRows,classicPanel,mediaPanel,events,focus,elapsed,pin,ref};
  });
  assert.equal(result.classic,156);
  assert.equal(result.classic,result.ref);
  assert.equal(result.illustrated,148);
  assert.equal(result.twoRows,196);
  assert.equal(result.classicPanel,118);
  assert.equal(result.mediaPanel,132);
  assert.equal(result.focus,true); assert.equal(result.elapsed,'0:35');
  assert.equal(result.pin,'2');
  assert.equal(result.events[0].tap_action.action,'toggle');
  assert.equal(result.events[1].tap_action.navigation_path,'#metric');
  assert.equal(result.events[2].tap_action.data.volume_level,.42);
});
