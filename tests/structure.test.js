import test from "node:test";
import assert from "node:assert/strict";
import { activeRoute, footerOptions, structureItems } from "../src/structure.js";

const location = "https://ha.example/lovelace/salon";
test("selection distinguishes dashboards, views and hash-only popup actions", () => {
  const routes = [{path:"/lovelace/0"},{path:"/lovelace/salon?detail"},{path:"/lovelace-bis"},{path:"#lights"}];
  assert.equal(activeRoute(routes, location+"#lights"),1);
  assert.equal(activeRoute(routes, "https://ha.example/lovelace/bedroom"),0);
  assert.equal(activeRoute(routes, "https://ha.example/lovelace-bis/camera"),2);
  assert.equal(activeRoute(routes, "https://ha.example/lovelace-plus/0"),-1);
  assert.equal(activeRoute([{path:"/lovelace/salon",tap_action:{action:"more-info"}}],location),-1);
});
test("footer bounds preserve zero-valued opacity, blur, margin and bottom inset", () => {
  assert.deepEqual(footerOptions({}),{width:420,bottom:16,margin:24,blur:18,opacity:45});
  assert.deepEqual(footerOptions({footer_width:"oops",footer_bottom_offset:0,mobile_margin:-2,blur:400,opacity:0}),
    {width:420,bottom:0,margin:0,blur:32,opacity:0});
});
test("header shortcuts inherit group visibility and support class- or index-based styles", () => {
  const onlyOn = {condition:"state",entity:"switch.example",state:"on"};
  const items = structureItems({type:"custom:signature-header",sub_button:{main:[{visibility:[onlyOn],group:[{entity:"sensor.wind",
    css_class:"metric",name:"Vent"},{icon:"mdi:home",path:"#home"}]}]},sub_button_styles:{metric:{type:"metric"},2:{color:"teal"}}});
  assert.deepEqual(items.map(item=>item.visibility),[[onlyOn],[onlyOn]]);
  assert.equal(items[0].type,"metric");
  assert.equal(items[0].tap_action.action,"more-info");
  assert.equal(items[1].color,"teal");
  assert.deepEqual(items[1].tap_action,{action:"navigate",navigation_path:"#home"});
});
test("native action targets remain intact during navigation migration", () => {
  const action = {action:"perform-action",perform_action:"script.turn_on",target:{entity_id:"script.test"}};
  const items=structureItems({type:"custom:signature-navigation",sub_button:{bottom:[{name:"Run",tap_action:action}]}});
  assert.equal(items[0].tap_action,action);
});
