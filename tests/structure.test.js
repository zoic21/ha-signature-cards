import test from "node:test";
import assert from "node:assert/strict";
import { activeRoute, structureItems } from "../src/structure.js";

const location = "https://ha.example/lovelace/salon";
test("selection distinguishes dashboards, views and hash-only popup actions", () => {
  const routes = ["/lovelace/0","/lovelace/salon?detail","/lovelace-bis","#lights"]
    .map(navigation_path=>({tap_action:{action:"navigate",navigation_path}}));
  assert.equal(activeRoute(routes, location+"#lights"),1);
  assert.equal(activeRoute(routes, "https://ha.example/lovelace/bedroom"),0);
  assert.equal(activeRoute(routes, "https://ha.example/lovelace-bis/camera"),2);
  assert.equal(activeRoute(routes, "https://ha.example/lovelace-plus/0"),-1);
  assert.equal(activeRoute([{tap_action:{action:"more-info"}}],location),-1);
});
test("header shortcuts carry their own visibility and appearance", () => {
  const onlyOn = {condition:"state",entity:"switch.example",state:"on"};
  const items = structureItems({type:"custom:signature-header",sub_buttons:[
    {entity:"sensor.wind",type:"metric",visibility:[onlyOn]},
    {icon:"mdi:home",color:"teal",tap_action:{action:"navigate",navigation_path:"#home"}},
  ]});
  assert.deepEqual(items[0].visibility,[onlyOn]);
  assert.equal(items[0].tap_action.action,"more-info");
  assert.equal(items[1].color,"teal");
  assert.deepEqual(items[1].tap_action,{action:"navigate",navigation_path:"#home"});
});
test("native action targets remain intact during navigation migration", () => {
  const action = {action:"perform-action",perform_action:"script.turn_on",target:{entity_id:"script.test"}};
  const items=structureItems({type:"custom:signature-navigation",items:[{name:"Run",tap_action:action}]});
  assert.equal(items[0].tap_action,action);
});
