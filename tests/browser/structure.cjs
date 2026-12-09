// Run with SIGNATURE_BUBBLE_SOURCE pointing to the Bubble modules checkout (npm ci).
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const reference = process.env.SIGNATURE_BUBBLE_SOURCE;
const fixture = reference && require(path.resolve(reference,"styles/test/browser.cjs")).fixture;
const skip = reference ? false : "Set SIGNATURE_BUBBLE_SOURCE to enable Chromium.";
const src = path.resolve(__dirname,"../../src");

async function mount(t, width = 390, sidebar = 0) {
  const page = await fixture(t,{prepare:null,viewport:{width,height:768}});
  await page.route("http://signature.test/**", async route => {
    const file = new URL(route.request().url()).pathname.match(/^\/src\/([\w-]+\.js)$/);
    if (file) return route.fulfill({contentType:"text/javascript",body:await fs.readFile(path.join(src,file[1]))});
    return route.fulfill({contentType:"text/html",body:`<style>body{margin:0;--primary-text-color:#222;--secondary-text-color:#777}ha-panel-lovelace{display:block;margin-left:${sidebar}px}</style><ha-panel-lovelace><div id=card></div></ha-panel-lovelace>`});
  });
  await page.goto("http://signature.test/lovelace/home");
  await page.evaluate(async () => {
    const {renderHeader, renderNavigation,disposeStructure} = await import("/src/structure.js");
    const host = document.querySelector("#card");
    const root = host.attachShadow({mode:"open"});
    const watchers = [];
    const hass = {states:{"input_select.mode":{entity_id:"input_select.mode",state:"Présent",attributes:{friendly_name:"Mode",options:["Présent","Absent"]}}},
      language:"fr",connection:{subscribeMessage: async (cb,msg) => {const entry={cb,msg};watchers.push(entry);return ()=>{entry.closed=true;};}}};
    const actions = [];
    host.addEventListener("hass-action",e=>actions.push(e.detail.config.tap_action));
    Object.assign(window,{host,root,hass,watchers,actions});
    window.draw = config => (config.type === "custom:signature-navigation" ? renderNavigation : renderHeader)(root,config,hass);
    window.dispose = () => disposeStructure(root);
  });
  return page;
}

test("Header matches page and section dimensions, preserves selection and keyboard routing", {skip}, async t => {
  const page = await mount(t);
  const config = {type:"custom:signature-header",name:"Maison",sub_buttons:[
    {entity:"input_select.mode",type:"select",icon:"mdi:home"},
    {name:"Settings",icon:"mdi:cog",tap_action:{action:"navigate",navigation_path:"#settings"}}
  ]};
  await page.evaluate(c=>draw(c),config);
  assert.equal(await page.locator("h1").evaluate(e=>getComputedStyle(e).fontSize),"32px");
  assert.equal((await page.getByRole("button",{name:"Settings"}).boundingBox()).height,44);
  await page.locator("select").selectOption("Absent");
  assert.equal(await page.evaluate(()=>actions.at(-1).perform_action),"input_select.select_option");
  await page.getByRole("button",{name:"Settings"}).focus();
  await page.keyboard.press("Enter");
  assert.equal(await page.evaluate(()=>actions.at(-1).navigation_path),"#settings");
  await page.setViewportSize({width:1024,height:768});
  assert.equal(await page.locator("h1").evaluate(e=>getComputedStyle(e).fontSize),"38px");
  await page.evaluate(()=>draw({type:"custom:signature-header",variant:"section",name:"Confort",icon:"mdi:home-thermometer"}));
  assert.equal((await page.locator("ha-card").boundingBox()).height,32);
  assert.equal(await page.locator("h2").evaluate(e=>getComputedStyle(e).fontSize),"18px");
});

for (const [width,sidebar] of [[390,0],[1024,180]]) test("Floating footer, route and popup at "+width+"px",{skip},async t => {
  const page = await mount(t,width,sidebar);
  await page.evaluate(()=>draw({type:"custom:signature-navigation",items:[
    {name:"Maison",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:"/lovelace/home"}},
    {name:"Étage",icon:"mdi:home-floor-1",tap_action:{action:"navigate",navigation_path:"/lovelace/floor"}},
    {name:"Popup",icon:"mdi:cog",tap_action:{action:"navigate",navigation_path:"#settings"}}
  ]}));
  const bar=page.locator("ha-card");
  const box=await bar.boundingBox();
  assert.equal(box.height,64);
  assert.equal(box.width,width===390 ? 342 : 420);
  assert.equal(box.x+box.width/2,(width+sidebar)/2);
  assert.equal(box.y+box.height,752);
  assert.equal((await page.getByRole("button",{name:"Maison"}).boundingBox()).height,52);
  assert.equal(await page.locator("[aria-current]").getAttribute("aria-label"),"Maison");
  await page.evaluate(()=>{history.pushState(null,"","/lovelace/floor#settings");dispatchEvent(new Event("location-changed"));});
  assert.equal(await page.locator("[aria-current]").getAttribute("aria-label"),"Étage");
  const popupButton = page.getByRole("button",{name:"Popup"});
  await popupButton.click();
  const point=await popupButton.boundingBox();
  await page.evaluate(()=>{
    const back=document.createElement("div");
    back.id="backdrop";back.style.cssText="position:fixed;inset:0;z-index:4";
    document.body.prepend(back);back.addEventListener("click",()=>back.remove());
  });
  await page.mouse.click(point.x+point.width/2,point.y+point.height/2);
  assert.equal(await page.locator("#backdrop").count(),0);
  assert.deepEqual(await page.evaluate(()=>actions.map(a=>a.navigation_path)),["#settings"]);
  await popupButton.click();
  assert.equal(await page.evaluate(()=>actions.length),2);
});

test("conditional shortcuts publish once, retain their original PIN index and unsubscribe", {skip}, async t=>{
  const page=await mount(t);
  await page.evaluate(async () => {
    await import("/src/index.js");
    const nav = document.createElement("signature-navigation");
    root.append(nav);
    nav.hass = hass;
    window.dispose = () => nav.remove();
    nav.setConfig({type:"custom:signature-navigation",items:[
      {entity:"switch.other",visibility:[{condition:"state",entity:"switch.other",state:"on"}]},
      {name:"Condition",tap_action:{action:"navigate",navigation_path:"#condition"},icon:"mdi:clock",visibility:[{condition:"time",after:"11:00"}]}
    ]});
  });
  assert.equal(await page.getByRole("button",{name:"Condition"}).count(),0);
  assert.equal(await page.evaluate(()=>watchers.length),1);
  await page.evaluate(()=>watchers[0].cb({result:true}));
  const button=page.getByRole("button",{name:"Condition"});
  assert.equal(await button.getAttribute("data-pin-index"),"2");
  await button.focus();
  await page.keyboard.press("Space");
  assert.equal(await page.evaluate(()=>actions[0].navigation_path),"#condition");
  await page.evaluate(()=>dispose());
  assert.equal(await page.evaluate(()=>watchers[0].closed),true);
});

test("Floating navigation leaves the end of the dashboard reachable and releases its space", {skip}, async t=>{
  const page = await mount(t,402);
  const result = await page.evaluate(async () => {
    const panel = document.querySelector("ha-panel-lovelace");
    const container = document.createElement("div");
    container.id = "view";
    container.style.paddingBottom = "30px";
    const view = document.createElement("hui-view");
    view.style.cssText = "display:flex;flex-direction:column";
    const layout = document.createElement("div");
    layout.style.cssText = "display:grid;grid-template-columns:1fr 1fr;align-items:start";
    const lastCard = document.createElement("button");
    lastCard.style.cssText = "display:block;margin-top:1000px;height:60px";
    lastCard.textContent = "Dernière carte";
    layout.append(lastCard,host);
    view.append(layout);
    container.append(view);
    panel.append(container);
    const options = {type:"custom:signature-navigation",items:[{name:"Maison",tap_action:{action:"navigate",navigation_path:"/lovelace/home"}}]};
    const space = () => view.lastElementChild === layout ? 0 : view.lastElementChild.offsetHeight;
    const end = options => {
      draw(options);
      window.scrollTo(0,document.documentElement.scrollHeight);
      const bar = root.querySelector("ha-card");
      return bar.getBoundingClientRect().top - lastCard.getBoundingClientRect().bottom;
    };
    const clearance = end(options);
    const reserved = space();
    host.editMode = true;
    draw(options);
    const editing = space();
    host.editMode = false;
    draw({...options,items:[]});
    const empty = space();
    draw(options);
    dispose();
    const disposed = space();
    const popup = document.createElement("div");
    popup.className = "bubble-pop-up";
    popup.attachShadow({mode:"open"}).append(host);
    layout.append(popup);
    draw(options);
    return {clearance,reserved,editing,empty,disposed,popup:space()};
  });
  assert.deepEqual(result,{clearance:12,reserved:62,editing:0,empty:0,disposed:0,popup:0});
});
