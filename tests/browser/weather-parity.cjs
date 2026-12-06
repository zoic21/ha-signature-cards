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
    stdin:{contents:"import './src/index.js'; export * from './src/weather.js'; export * from './src/wind-rose.js';",resolveDir:project},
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
      const update = data => { style.textContent = fn.call(ctx,data,cb => {ctx.dispose=cb}, v=>v); };
      update(hass);
      return {root,update,dispose:()=>ctx.dispose()};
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
      weatherCards.renderWeather(root,{...opts,type:'custom:signature-weather',presentation:mode},hass);
      for(const {cb} of requests.slice(-2))cb({forecast:forecasts});
      const values = view=>Array.from(view.querySelectorAll('.sw-entry')).map(e=>[e.textContent,e.getAttribute('aria-label')]);
      readings.push({same:JSON.stringify(values(root))===JSON.stringify(values(reference.root)),
        sameLocal:root.querySelector('.sw-current-temperature').textContent===reference.root.querySelector('.sw-current-temperature').textContent});
      reference.dispose();weatherCards.disposeWeather(root);await Promise.resolve();
    }
    const before = requests.length;
    const config={entity,type:'custom:signature-weather',presentation:'strip'};
    weatherCards.renderWeather(root,config,hass);requests.at(-1).cb({forecast:forecasts});
    weatherCards.renderWeather(root,config,{...hass,states:{...hass.states,unrelated:{state:'x'}}});
    const heights=[320,390,1024].map(width=>{root.host.style.width=width+'px';return root.querySelector('ha-card').getBoundingClientRect().height;});
    const messageConfig = {...config, message_entity:'input_text.notice'};
    const messages = ['Collecte demain','Anniversaire de Camille','unavailable',''].map(state => {
      weatherCards.renderWeather(root,messageConfig,{...hass,states:{...hass.states,'input_text.notice':{state}}});
      const row=root.querySelector('.sw-message');
      return [row.hidden, row.textContent, row.querySelector('ha-icon').icon,
        root.querySelectorAll('.sw-entry:not([hidden])').length,root.querySelector('ha-card').offsetHeight];
    });
    const clock = root.querySelector('.sw-clock time').textContent;
    root.host.style.width='390px';
    const narrowHeight=root.querySelector('ha-card').offsetHeight;
    const entry=root.querySelector('.sw-entry');
    const stacked=entry.querySelector('.sw-high').getBoundingClientRect().top>=entry.querySelector('.sw-entry-icon').getBoundingClientRect().bottom;
    const forecast=root.querySelector('.sw-forecast');
    const fits=forecast.scrollWidth<=forecast.clientWidth+1;
    weatherCards.disposeWeather(root);await Promise.resolve();
    return {readings,heights,clock,history,messages,narrowHeight,stacked,fits,total:requests.length,closed,extra:requests.length-before};
  },references.loadModule('signature-weather').code);
  assert.deepEqual(result.messages.slice(0,2),[
    [false,'Collecte demain','mdi:message-text-outline',2,52],
    [false,'Anniversaire de Camille','mdi:cake-variant-outline',2,52],
  ]);
  assert.ok(result.messages.slice(2).every(([hidden,label,,count,height])=>hidden && !label && count===3 && height===52));
  assert.ok(result.readings.every(row=>row.same&&row.sameLocal));
  assert.deepEqual(result.heights,[52,52,52]); assert.match(result.clock,/\d/);
  assert.ok(result.narrowHeight>52 && result.stacked && result.fits);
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
    const cfg={type:'custom:signature-wind-rose',entity:direction,speed_entity:speed,hours:1};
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

test('live weather entities retain local units, suppress stale data and recover subscriptions', {skip:!source}, async t=>{
  const page = await setup(t);
  const result = await page.evaluate(async code => {
    const flush = () => new Promise(resolve => setTimeout(resolve,0));
    const connection = new EventTarget(), pending = [], closed = [];
    connection.subscribeMessage = (callback,message) => new Promise((resolve,reject) => {
      const id = pending.length;
      pending.push({callback, message, accept:()=>resolve(()=>closed.push(id)), reject});
    });
    const provider='weather.test', gust='sensor.gust', heading='sensor.bearing';
    const reported = {state:'windy',attributes:{temperature:53,temperature_unit:'°F',supported_features:7}};
    const hass={states:{[provider]:reported,[gust]:{state:'16',attributes:{unit_of_measurement:'mph'}},
      [heading]:{state:'ONO',attributes:{}}},config:{time_zone:'Europe/Paris'},locale:{language:'fr'},connection};
    const options = {entity:provider,local:{wind_gust_speed:gust,wind_bearing:heading},forecast_type:'twice_daily'};
    const ref=oldCard(code,'signature_weather',{...options,layout:'summary'},hass);
    const card=document.createElement('signature-weather'); document.body.append(card);
    card.setConfig({...options,type:'custom:signature-weather',presentation:'summary'}); card.hass=hass;
    await flush();
    const forecast = temperature => [{datetime:new Date(Date.now()+3600000).toISOString(),
      is_daytime:false,condition:'cloudy',temperature,templow:35}];
    const emit=(request,temp)=>request.callback({forecast:forecast(temp)});
    pending.slice(0,2).forEach(req=>{req.accept();emit(req,52)}); await flush();
    const sample=root=>({metrics:[...root.querySelectorAll('.sw-metric:not([hidden])')].map(e=>e.getAttribute('aria-label')),
      temp:root.querySelector('.sw-current-temperature').textContent,night:root.querySelector('.sw-entry-label').textContent,
      outlook:!root.querySelector('.sw-forecast').hidden,status:root.querySelector('.sw-status').textContent});
    const initial=sample(card.shadowRoot),oldInitial=sample(ref.root);
    const offline={...hass,states:{...hass.states,[provider]:{...reported,state:'unavailable'},
      [gust]:{...hass.states[gust],state:'unknown'}}};
    ref.update(offline); card.hass=offline; await flush();
    const missing=sample(card.shadowRoot),oldMissing=sample(ref.root);
    emit(pending[1],99); const lateIgnored=card.shadowRoot.querySelector('.sw-forecast').hidden;
    ref.dispose();
    card.hass=hass; await flush();
    const recovering=sample(card.shadowRoot);
    pending.at(-1).reject(new Error('provider is restarting')); await flush();
    const error=sample(card.shadowRoot);
    const count=pending.length;
    connection.dispatchEvent(new Event('ready')); await flush();
    const retried=pending.length===count+1;
    if(retried) {pending.at(-1).accept();emit(pending.at(-1),47); await flush();}
    connection.dispatchEvent(new Event('ready')); await flush();
    const coalesced=pending.length===count+1;
    const final=card.shadowRoot.querySelector('.sw-high').textContent;
    card.remove(); await flush();
    connection.dispatchEvent(new Event('ready')); await flush();
    return {initial,oldInitial,missing,oldMissing,lateIgnored,recovering,error,retried,coalesced,final,
      disposed:closed.length,requests:pending.length};
  },references.loadModule('signature-weather').code);
  assert.deepEqual(result.initial,result.oldInitial);
  assert.deepEqual(result.initial.metrics,['Rafales · 16 mph','Direction du vent · ONO']);
  assert.match(result.initial.temp,/53,0°F/); assert.match(result.initial.night,/Nuit/);
  assert.deepEqual(result.missing,result.oldMissing); assert.equal(result.missing.outlook,false);
  assert.match(result.missing.status,/Météo indisponible/); assert.match(result.missing.metrics[0],/—$/);
  assert.equal(result.lateIgnored,true); assert.equal(result.recovering.outlook,false);
  assert.match(result.recovering.status,/Chargement/); assert.match(result.error.status,/Prévisions indisponibles/);
  assert.ok(result.retried); assert.ok(result.coalesced); assert.equal(result.final,'47°');
  assert.equal(result.disposed,3); assert.equal(result.requests,4);
});

test('history remains valid while the wind sensor is offline and retries a failed request on reconnect', {skip:!source}, async t=>{
  const page=await setup(t);
  const result=await page.evaluate(async code=>{
    const flush=()=>new Promise(resolve=>setTimeout(resolve,0));
    const connection=new EventTarget(),speed='sensor.speed',direction='sensor.direction';
    const requests=[];
    const history=msg=>{const start=Date.parse(msg.start_time)/1000;
      return {[direction]:[{s:'SSO',lu:start},{s:'unavailable',lu:start+1800}],
        [speed]:[{s:'12',lu:start},{s:'unknown',lu:start+1800}]};};
    const hass={connection,states:{[direction]:{state:'SSO',attributes:{}},[speed]:{state:'12',attributes:{unit_of_measurement:'mph'}}},
      locale:{language:'fr'},callWS:msg=>new Promise((resolve,reject)=>requests.push({accept:()=>resolve(history(msg)),reject}))};
    const cfg={type:'custom:signature-wind-rose',entity:direction,speed_entity:speed,hours:1};
    const ref=oldCard(code,'signature_wind_rose',cfg,hass);
    const card=document.createElement('signature-wind-rose'); document.body.append(card); card.setConfig(cfg);card.hass=hass;
    await flush(); requests.forEach(r=>r.accept()); await flush();
    const sample=root=>({direction:root.querySelector('.swr-value').textContent,
      coverage:root.querySelector('.swr-footer').title,sector:root.querySelector('.swr-sector[tabindex="0"]').getAttribute('aria-label'),
      legend:!root.querySelector('.swr-legend').hidden,
      bands:[...root.querySelectorAll('.swr-band')].map(e=>e.getAttribute('d'))});
    const first=sample(card.shadowRoot),refFirst=sample(ref.root);
    const missing={...hass,states:{[direction]:{state:'unavailable',attributes:{}},
      [speed]:{state:'unknown',attributes:{unit_of_measurement:'mph'}}}};
    ref.update(missing);card.hass=missing;await flush();
    const offline=sample(card.shadowRoot),refOffline=sample(ref.root),oldTotal=requests.length;
    ref.dispose();
    card.shadowRoot.querySelectorAll('.swr-tab')[1].click(); await flush();requests.at(-1).reject(Error('history unavailable'));await flush();
    const error=card.shadowRoot.querySelector('.swr-status').textContent;
    connection.dispatchEvent(new Event('ready')); await flush();
    const retried=requests.length===oldTotal+2;
    if(retried){requests.at(-1).accept();await flush();}
    const recovered=!card.shadowRoot.querySelector('.swr-chart').hidden;
    card.remove();connection.dispatchEvent(new Event('ready')); await flush();
    return {first,refFirst,offline,refOffline,oldTotal,error,retried,recovered,requests:requests.length};
  },references.loadModule('signature-wind-rose').code);
  assert.deepEqual(result.first,result.refFirst); assert.deepEqual(result.offline,result.refOffline);
  assert.deepEqual(result.first,result.offline); assert.equal(result.first.direction,'SSO');
  assert.match(result.first.coverage,/30 min \/ 1 h/); assert.match(result.first.sector,/12 mph/);
  assert.equal(result.oldTotal,2); assert.equal(result.error,'Historique indisponible');
  assert.ok(result.retried); assert.ok(result.recovered); assert.equal(result.requests,4);
});
