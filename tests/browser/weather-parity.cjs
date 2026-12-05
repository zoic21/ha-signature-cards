// Set SIGNATURE_BUBBLE_SOURCE to the Bubble modules checkout with its npm dependencies.
// BUBBLE_STYLE_BROWSER_PATH optionally selects a Chromium executable.
const assert = require('node:assert/strict');
const path = require('node:path');
const test = require('node:test');
const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const references = source && require(path.resolve(source, 'shared/test/module.cjs'));
const fixture = source && require(path.resolve(source, 'styles/test/browser.cjs')).fixture;

async function setup(t) {
  const page = await fixture(t, {prepare:null});
  const project = path.resolve(__dirname, '../..');
  const built = require('esbuild').buildSync({
    stdin:{contents:"export * from './src/weather.js'; export * from './src/wind-rose.js';",resolveDir:project},
    format:'iife',globalName:'weatherCards',bundle:true,write:false
  });
  await page.addScriptTag({content:built.outputFiles[0].text});
  await page.evaluate(() => {
    const sheet = document.createElement('style');
    sheet.textContent = 'body{font-family:sans-serif;--primary-text-color:#222;--secondary-text-color:#888}';
    document.head.append(sheet);
    window.makeRoot = () => {
      const holder = document.createElement('div');
      holder.style.width = '380px'; document.body.append(holder);
      return holder.attachShadow({mode:'open'});
    };
    window.oldCard = (sourceCode,id,opts,hass) => {
      const root = makeRoot(), card = document.createElement('ha-card'), main = document.createElement('div');
      main.className = 'bubble-container'; card.append(main);
      const style = document.createElement('style'); root.append(style,card);
      const ctx = {card,elements:{mainContainer:main},config:{entity:opts.entity,card_type:'button',[id]:opts}};
      const fn = new Function('hass','onTeardown','renderTemplate','return `' + sourceCode + '`;');
      style.textContent = fn.call(ctx,hass,cb => {ctx.dispose=cb}, v=>v);
      return { root,dispose:()=>ctx.dispose() };
    };
  });
  return page;
}

test('forecasts match Bubble for all three existing views and retain a 52px tablet strip', {skip:!source}, async t => {
  const page = await setup(t);
  const result = await page.evaluate(async code => {
    const root = makeRoot(), readings=[], requests=[];
    let closed=0, history=0;
    const entity='weather.test';
    const hass={states:{[entity]:{state:'cloudy',attributes:{temperature:11.5,temperature_unit:'°C',humidity:68,supported_features:3}},
      'sensor.local':{state:'7.25',attributes:{unit_of_measurement:'°C'}}},locale:{language:'fr',time_format:'24'},config:{time_zone:'Europe/Paris'},
      connection:{subscribeMessage: async (cb, msg) => {requests.push({cb,msg});return ()=>{closed++};}},callWS:()=>{history++}};
    const next = new Date(Date.now()+3600000);
    const forecasts = Array.from({length:3},(_,i) => ({datetime:new Date(next.getTime()+i*86400000).toISOString(),
      condition:'sunny',temperature:20-i,templow:11-i,wind_speed:6,precipitation_probability:0}));
    for(const mode of ['ribbon','ranges','summary']){
      const opts={entity,local:{temperature:'sensor.local'},count:3,forecast_type:'daily'};
      const reference=oldCard(code,'signature_weather',{...opts,layout:mode},hass);
      weatherCards.renderWeather(root,{...opts,layout:'weather',presentation:mode},hass);
      for(const {cb} of requests.slice(-2))cb({forecast:forecasts});
      const values = view=>Array.from(view.querySelectorAll('.sw-entry')).map(e=>[e.textContent,e.getAttribute('aria-label')]);
      readings.push({same:JSON.stringify(values(root))===JSON.stringify(values(reference.root)),
        sameLocal:root.querySelector('.sw-current-temperature').textContent===reference.root.querySelector('.sw-current-temperature').textContent});
      reference.dispose();weatherCards.disposeWeather(root);await Promise.resolve();
    }
    const before = requests.length;
    const config={entity,layout:'weather',presentation:'strip'};
    weatherCards.renderWeather(root,config,hass);requests.at(-1).cb({forecast:forecasts});
    weatherCards.renderWeather(root,config,{...hass,states:{...hass.states,unrelated:{state:'x'}}});
    const heights=[320,390,1024].map(width=>{root.host.style.width=width+'px';return root.querySelector('ha-card').getBoundingClientRect().height;});
    const clock = root.querySelector('.sw-clock time').textContent;
    weatherCards.disposeWeather(root);await Promise.resolve();
    return {readings,heights,clock,history,total:requests.length,closed,extra:requests.length-before};
  },references.loadModule('signature-weather').code);
  assert.ok(result.readings.every(row=>row.same&&row.sameLocal));
  assert.deepEqual(result.heights,[52,52,52]); assert.match(result.clock,/\d/);
  assert.equal(result.history,0); assert.equal(result.extra,1); assert.equal(result.closed,result.total);
});

test('wind petals, speed legend and tooltip match Bubble, and hidden cards only query when shown', {skip:!source}, async t=>{
  const page=await setup(t);
  const result=await page.evaluate(async code=>{
    const root=makeRoot();root.host.hidden=true;
    const direction='sensor.direction',speed='sensor.speed';
    const requests=[];
    const hass={locale:{language:'fr'},states:{[direction]:{state:'N',attributes:{}},[speed]:{state:'3',attributes:{unit_of_measurement:'m/s'}}},
      connection:{},callWS:async msg=>{
        requests.push(msg);const start=Date.parse(msg.start_time)/1000;
        return {[direction]:[{s:'359',lu:start},{s:'O',lu:start+1800}],[speed]:[{s:'0',lu:start},{s:'3',lu:start+900}]};
      }};
    const cfg={layout:'wind_rose',entity:direction,speed_entity:speed,hours:1};
    weatherCards.renderWindRose(root,cfg,hass);const initial=requests.length;
    root.host.hidden=false;
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    const ref=oldCard(code,'signature_wind_rose',cfg,hass);
    await new Promise(resolve=>setTimeout(resolve,30));
    const read=el=>({dominant:el.querySelector('.swr-value').textContent,labels:[...el.querySelectorAll('.swr-sector')].map(e=>e.getAttribute('aria-label')),
      paths:[...el.querySelectorAll('.swr-band')].map(e=>e.getAttribute('d')),legend:el.querySelector('.swr-legend').textContent});
    const ours=read(root),bubble=read(ref.root);
    root.querySelector('.swr-sector[tabindex="0"]').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));
    const tip=root.querySelector('.swr-tooltip').textContent;
    root.querySelector('.swr-tab[aria-pressed=false]').click();await Promise.resolve();
    root.querySelector('.swr-tab').click();await Promise.resolve();
    ref.dispose();weatherCards.disposeWindRose(root);
    return {initial,ours,bubble,tip,requests:requests.map(m=>m.entity_ids)};
  },references.loadModule('signature-wind-rose').code);
  assert.equal(result.initial,0);assert.deepEqual(result.ours,result.bubble);
  assert.equal(result.ours.dominant,'O');assert.match(result.tip,/Moyenne/);
  assert.equal(result.requests.length,3);assert.ok(result.requests.every(entities=>entities.length===2));
});
