const assert = require('node:assert/strict');
const path = require('node:path');
const {test} = require('node:test');
const esbuild = require('esbuild');
const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const fixture = source && require(path.resolve(source,'styles/test/browser.cjs')).fixture;
const irrigation = source && require(path.resolve(source,'shared/test/module.cjs')).loadModule('signature-irrigation').code;

test('Irrigation agrees with published Bubble on calendar windows, durations, visibility and empty/error reasons', {skip:!source}, async t => {
  const page = await fixture(t,{prepare:null});
  const native = esbuild.buildSync({entryPoints:[path.resolve(__dirname,'../../src/index.js')],bundle:true,format:'iife',write:false});
  await page.addScriptTag({content:native.outputFiles[0].text});
  await page.evaluate(() => { location.hash = '#garden'; });
  for (const scenario of ['runs','empty','disabled','missing','unavailable','error']) {
    const result = await page.evaluate(async ({irrigation,scenario}) => {
      const run = new Function('hass','onTeardown','return `' + irrigation + '`;');
      const now = Date.now(), day = 86400000;
      const event = (start,minutes,description,station='Potager') => ({
        summary:station,description,start:new Date(start).toISOString(),end:new Date(start + minutes * 60000).toISOString()
      });
      const events = scenario === 'empty' ? [] : [
        event(now - 2*day, 62,'run once'),event(now - 3*day,10,'Program'),
        event(now - 2*day, .5,'Manual Run'),event(now - 2*day,5,'Manual Run','Unrelated station'),
        event(now + day, 0,'Program')
      ];
      function context() {
        const queries=[];
        const states={'switch.logs':{state:'on',attributes:{logging_enabled:scenario !== 'disabled'}}};
        if (scenario !== 'missing') states['calendar.garden'] = {state:scenario === 'unavailable' ? 'unavailable' : 'on',attributes:{}};
        return {queries,hass:{connection:{},states,language:'fr',locale:{language:'fr'},
          config:{time_zone:'Europe/Paris'},callApi:async (method,url) => {
            const target = new URL(url,'https://garden.example/');
            queries.push([method,target.pathname,target.searchParams.get('start'),target.searchParams.get('end')]);
            if (scenario === 'error') throw Error('Calendar unavailable');
            return events;
          }}};
      }
      const signature=context(), bubble=context(), pairs=[];
      for (const role of ['history','next','empty']) {
        const config={calendar:'calendar.garden',stations:['potager'],popup:'#garden',logging_entity:'switch.logs',role};
        const host=document.createElement('signature-card');
        host.setConfig({type:'custom:signature-card',layout:'compact',preset:'irrigation',...config});
        host.hass=signature.hass; document.body.append(host);
        const card=document.createElement('ha-card');document.body.append(card);
        for (const name of ['bubble-name','dp-value','dp-secondary','dp-unit']) {
          const label=document.createElement('span');label.className=name;card.append(label);
        }
        const ctx={isConnected:true,config:{card_type:'button',signature_irrigation:config},card,style:{}};
        ctx.updateBubbleCard=()=>run.call(ctx,bubble.hass,fn=>ctx.cleanup=fn);
        ctx.updateBubbleCard();
        pairs.push({role,host,ctx});
      }
      await new Promise(resolve=>setTimeout(resolve,0));
      const result = pairs.map(({role,host,ctx}) => {
        const ref=ctx.card, card=host.shadowRoot;
        const table=root=>[...root.querySelectorAll('tr')].map(tr=>[...tr.cells].map(td=>td.textContent));
        const values = role === 'history' ? [table(ref),table(card)]
          : role === 'next' ? [ref.querySelector('.dp-value').textContent,[...card.querySelector('.reading').children].map(el=>el.textContent).filter(Boolean).join('\n')]
          : [[ref.querySelector('.bubble-name').textContent,ref.querySelector('.dp-secondary').textContent],[card.querySelector('.name').textContent,card.querySelector('.reading .state').textContent]];
        const visibility=[ctx.style.display !== 'none',!host.hidden];
        host.remove();ctx.cleanup();ref.remove();
        return {role,values,visibility};
      });
      return {pairs:result,signature:signature.queries,bubble:bubble.queries};
    },{irrigation,scenario});
    assert.deepEqual(result.signature,result.bubble,scenario+' query');
    assert.equal(result.signature.length,['missing','unavailable'].includes(scenario) ? 0 : 1);
    for (const {role,values,visibility} of result.pairs) {
      assert.deepEqual(visibility[1],visibility[0],scenario+' '+role+' visibility');
      if (visibility[0]) assert.deepEqual(values[1],values[0],scenario+' '+role+' text');
    }
    if (scenario === 'runs') {
      const [manual,scheduled] = result.pairs[0].values[1];
      assert.deepEqual(manual.slice(-2),['Manuel / commande HA','01:02:00']);
      assert.deepEqual(scheduled.slice(-2),['Programme automatique','10:00']);
    }
  }
});
