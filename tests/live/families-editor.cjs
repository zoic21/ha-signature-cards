const assert = require('node:assert/strict');
const crypto = require('node:crypto');

async function validateEditor(page, base, photo) {
  const dashboard='signature-editor-qa', marker='QA Editor';
  await page.evaluate(async ({dashboard,marker})=>{
    const hass=document.querySelector('home-assistant').hass;
    const existing=(await hass.callWS({type:'lovelace/dashboards/list'})).find(entry=>entry.url_path===dashboard);
    if(existing && existing.title!==marker) throw Error('A different dashboard already uses the fixture path');
    if(!existing) await hass.callWS({type:'lovelace/dashboards/create',url_path:dashboard,title:marker,mode:'storage',show_in_sidebar:false});
    const config={type:'custom:signature-card',layout:'compact',entity:'light.qa_hue',name:marker,
      qa_retained:{list:['unchanged']},tap_action:{action:'more-info'}};
    await hass.callWS({type:'lovelace/config/save',url_path:dashboard,
      config:{title:marker,views:[{title:'QA',path:'cards',cards:[config]}]}});
  },{dashboard,marker});
  await page.goto(base+'/'+dashboard+'/cards?edit=1');
  await page.getByRole('button',{name:/^(Edit|Modifier)$/}).click();
  const editor=page.locator('signature-card-editor');
  await editor.waitFor();
  const choose=async (field,option)=>{
    await editor.getByRole('button',{name:field}).first().click();
    await page.getByRole('menuitem',{name:option,exact:true}).click();
  };
  await choose(/^(Famille|Family) /,/^(Météo|Weather)$/);
  await choose(/^(Présentation|Layout) /,/^(Rose des vents|Wind rose)$/);
  await choose(/^(Famille|Family) /,/^(Tuiles et équipements|Tiles and equipment)$/);
  await choose(/^(Préréglage|Preset) /,/^(Éclairage Hue|Hue lighting)$/);
  await choose(/^(Mode éclairage|Light mode)(?: |$)/,/^(Luminosité|Brightness)$/);
  await choose(/^(Famille|Family) /,/^(Flux et bilans|Flows and balances)$/);
  const fields=editor.locator('signature-data-editor');
  const sections=fields.locator('details');
  const slots=await sections.locator('summary').allTextContents();
  assert.equal(slots.filter(text=>/^[1-6] ·/.test(text)).length,6);
  for (const n of [1,2,3,4,5,6]){
    const summary=fields.locator('summary').filter({hasText:new RegExp('^'+n+' ·')});
    await summary.click();
    const group=summary.locator('..');
    const toggle=group.getByRole('switch').first();
    if(await toggle.getAttribute('aria-checked')==='false') await toggle.press('Space');
    const name=group.getByRole('textbox',{name:/^(Nom|Name)$/}).first();
    await name.fill('QA slot '+n);await name.press('Tab');await summary.click();
  }
  await editor.locator('details[data-key="pin"] > summary').click();
  const pinEditor=editor.locator('signature-pin-editor');
  const toggle=pinEditor.getByRole('switch').first();
  if(!(await pinEditor.locator('input[type="password"]').isVisible())) await toggle.press('Space');
  const temporary=String(crypto.randomInt(100000,1000000));
  await pinEditor.locator('input[type="password"]').fill(temporary);
  await pinEditor.getByRole('button',{name:/Enregistrer le code|Save PIN/}).click();
  await editor.locator('details[data-key="reactions"] > summary').click();
  const reactions=editor.locator('signature-reactions-editor');
  const add=reactions.getByRole('button',{name:/Ajouter une règle|Add a rule/});
  if(!(await add.isVisible())) await reactions.getByRole('switch').first().press('Space');
  await add.click();
  await photo('editeur-flux');
  await page.getByRole('button',{name:/^(Enregistrer|Save)$/}).click();
  await editor.waitFor({state:'detached'});
  const saved=await page.evaluate(async dashboard=>{
    const config=await document.querySelector('home-assistant').hass.callWS({type:'lovelace/config',url_path:dashboard});
    const card=config.views[0].cards[0];return {layout:card.layout,slotNames:Object.values(card.slots||{}).map(slot=>slot.name),
      keep:card.qa_retained,action:card.tap_action,pin:card.pin?.code_hash,plain:card.pin?.code,rules:card.reactions?.rules?.length};
  },dashboard);
  assert.equal(saved.layout,'flow');assert.deepEqual(saved.slotNames,[1,2,3,4,5,6].map(n=>'QA slot '+n));
  assert.deepEqual(saved.keep,{list:['unchanged']});assert.deepEqual(saved.action,{action:'more-info'});
  assert.equal(saved.pin,crypto.createHash('sha256').update(temporary).digest('hex'));assert.equal(saved.plain,undefined);
  assert.equal(saved.rules,1);
  return {savedLayout:saved.layout,slots:saved.slotNames.length,retainedUnknownField:true,rules:1,pinStoredAsHash:true};
}
module.exports={validateEditor};
