/*! Signature Cards v2.1.3 | GPL-3.0-only */
function vo(t,e){return(Array.isArray(e)?e:[e]).flatMap(i=>{let r=typeof i=="string"&&t.states?.[i];return r?[i,r.state]:[i]})}function Dn(t,e){let n=t.states?.[e]?.state??e;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var wo=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function ce(t){return typeof t?.condition=="string"&&(!wo.has(t.condition)||t.condition==="numeric_state"&&typeof t.value_template=="string")}function de(t,e){if(t.condition==="time"&&Array.isArray(t.weekdays)){let{weekdays:c,...u}=t;return c.length&&(u.weekday=c),u}if(t.condition!=="numeric_state"||typeof t.value_template!="string")return t;let{entity:n,entity_id:i,value_template:r,...a}=t,o=i??n??e,l="{% set value = "+(t.attribute?"state.attributes.get("+JSON.stringify(t.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+r,d=c=>({...a,entity_id:c,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(d)}:d(o)}function _o(t){return t.includes(!1)?!1:t.includes(void 0)?void 0:!0}function ko(t){return t.includes(!0)?!0:t.includes(void 0)?void 0:!1}function On(t,e,n,i){if(!e||typeof e!="object")return;if(e.enabled===!1)return!0;let r=e.condition??"state";if(ce(e))return i?i(e):So(t.connection,e,n);if(["and","or","not"].includes(r)){if(!Array.isArray(e.conditions))return;let o=e.conditions.filter(l=>l?.enabled!==!1).map(l=>On(t,l,n,i));if(r==="and")return _o(o);let s=ko(o);return r==="not"&&s!==void 0?!s:s}if(r==="view_columns")return!0;if(r==="user")return Array.isArray(e.users)&&e.users.includes(t.user?.id);if(r==="screen")return typeof e.media_query=="string"&&!!globalThis.matchMedia?.(e.media_query).matches;if(r==="location"){let o=t.user?.id,s=o&&Object.values(t.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(e.locations)&&e.locations.includes(s.state)}let a=e.entity??e.entity_id??n;if(r==="state"){if(typeof a!="string")return;let o=t.states?.[a],s=o&&e.attribute?o.attributes?.[e.attribute]:o?.state??"unavailable";if(e.state==null&&e.state_not==null)return;let l=vo(t,e.state??e.state_not).some(d=>s!=null&&d!=null&&String(s)===String(d));return e.state!=null?l:!l}if(r==="numeric_state"){if(e.above==null&&e.below==null)return;let o=e.below==null?1/0:Dn(t,e.below),s=e.above==null?-1/0:Dn(t,e.above);return(Array.isArray(a)?a:[a]).some(l=>{let d=t.states?.[l],c=Dn(t,e.attribute?d?.attributes?.[e.attribute]:d?.state);return Number.isFinite(c)&&c>s&&c<o})}}function _t(t,e,n,i){return e==null?!0:Array.isArray(e)?e.every(r=>On(t,r,n,i)===!0):typeof e=="object"&&On(t,e,n,i)===!0}var Rn=new WeakMap;function So(t,e,n){return Rn.get(t)?.get(JSON.stringify(de(e,n)))?.result}function tr(t,e,n){if(!e?.subscribeMessage)return()=>{};let i=Rn.get(e);i||Rn.set(e,i=new Map);let r=new Set;function a(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(f=>a(f,l));return}if(!ce(s)){a(s.conditions,l);return}let d=de(s,l),c=JSON.stringify(d);if(r.has(c))return;r.add(c);let u=i.get(c);u||(u={listeners:new Set},i.set(c,u),u.subscription=Promise.resolve().then(()=>e.subscribeMessage(f=>{if(!(typeof f.result!="boolean"||u.result===f.result)){u.result=f.result;for(let m of u.listeners)m()}},{type:"subscribe_condition",condition:d})).catch(()=>{})),u.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(c=>o(c,l));return}let d=s.entity||l;a(s.visibility??s.conditions,d);for(let c of["main","bottom","group","buttons","sub_buttons","sub_button","information"])o(s[c],d)}for(let s of["sub_buttons","sub_button","information"])o(t[s],t.entity);return()=>{for(let s of r){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(d=>d?.()).catch(()=>{})))}}}function v(t,e,n){let i=document.createElement(t);return e&&(i.className=e),t==="button"&&(i.type="button"),n?.append(i),i}function j(t,e){let n=String(e??"");t.textContent!==n&&(t.textContent=n)}function Dt(t,e){let n=t.root.host;(e?!t.ownsHidden:n.hidden)||(t.ownsHidden=!e,n.hidden=!e,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:e},bubbles:!0,composed:!0})))}var Je=new Map,Wn=36e5,Ao=24*Wn;function kt(t,e,n=0){let i=Je.get(e);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},Je.size>=32&&Je.clear(),Je.set(e,i));let r=l=>{let d=i.formatter.formatToParts(l),c=u=>Number(d.find(f=>f.type===u).value);return Date.UTC(c("year"),c("month")-1,c("day"))},a=r(t)+n*Ao;if(i.dates.has(a))return i.dates.get(a);let o=(a-36*Wn)/1e3,s=(a+36*Wn)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);r(l*1e3)<a?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(a,s*1e3),s*1e3}var ze=new WeakMap,er=new WeakMap,Co=`
:host{display:block;color:var(--primary-text-color)}
table{width:100%;border-spacing:0;font:inherit;font-size:13px;font-variant-numeric:tabular-nums}
caption{text-align:start;font-weight:600;font-size:14px}
.heading{display:flex;align-items:center;justify-content:space-between;min-height:34px}
th,td{padding:5px 6px;text-align:start}th:last-child,td:last-child{text-align:end}
button{color:inherit;background:var(--secondary-background-color);border:0;border-radius:50%;min-width:34px;min-height:34px;cursor:pointer}
[hidden]{display:none!important}.message{text-align:center!important}
`;async function zo(t,e,n){let i=t.config?.time_zone||"UTC",r=Math.min(366,Math.max(1,Math.trunc(Number(e.days)||30))),a=kt(n,i),o=kt(n,i,1-r),s=m=>new Date(m).toISOString(),l={types:["change"]};e.units&&(l.units=e.units);let[d,c]=await Promise.all([o===a?{}:t.callWS({type:"recorder/statistics_during_period",statistic_ids:[e.entity],period:"day",start_time:s(o),end_time:s(a-1),...l}),t.callWS({type:"recorder/statistic_during_period",statistic_id:e.entity,fixed_period:{start_time:s(a),end_time:s(n)},...l})]);if(!d||typeof d!="object"||Array.isArray(d)||!c||typeof c!="object"||Array.isArray(c))throw Error("Invalid recorder response");let u=d[e.entity]??[];if(!Array.isArray(u))throw Error("Invalid daily statistics");let f=u.map(({start:m,change:b})=>({start:typeof m=="number"?m:Date.parse(m),change:b})).filter(m=>m.start>=o&&m.start<a);return f.push({start:a,change:c.change}),f.filter(m=>Number.isFinite(m.change)&&(!e.positive_only||m.change>0)).sort((m,b)=>b.start-m.start)}function Eo(t,e,n,i){let r=t.connection||t,a=er.get(r);a||er.set(r,a=new Map);let o=JSON.stringify([e.entity,e.days,e.units,e.positive_only,t.config?.time_zone,i]),s=a.get(o);if(s&&n-s.at<3e4)return s.result;a.size>=64&&a.delete(a.keys().next().value);let l=zo(t,e,n);return a.set(o,{at:n,result:l}),l}function Mo(t){let e=v("style");e.textContent=Co;let n=v("table","history"),i=v("caption","",n),r=v("div","heading",i),a=v("span","title",r),o=v("button","toggle",r),s=v("tr","",v("thead","",n)),l=v("th","",s),d=v("th","",s);l.scope=d.scope="col";let c=v("tbody","",n);t.replaceChildren(e,n);let u={root:t,expanded:!1};function f(){let{hass:b,config:g,rows:h}=u,y=b.locale?.language||b.language||"en",_=y.startsWith("fr");j(a,g.name||b.states?.[g.entity]?.attributes.friendly_name||g.entity),j(l,g.date_label||"Date"),j(d,g.value_label||(_?"Variation":"Change"));let k=Math.max(1,Math.trunc(+g.visible_rows||5));if(o.hidden=!h||h.length<=k,o.textContent=u.expanded?"⌃":"⌄",o.setAttribute("aria-expanded",String(u.expanded)),o.setAttribute("aria-label",u.expanded?_?"Replier":"Collapse":_?"Tout afficher":"Show all"),c.replaceChildren(),!h?.length){let M=v("td","message",v("tr","",c));M.colSpan=2,j(M,u.failed?_?"Historique indisponible":"History unavailable":h?_?"Aucun historique":"No history":_?"Chargement de l’historique…":"Loading history…");return}let A=new Intl.DateTimeFormat(y,{timeZone:b.config?.time_zone||"UTC",day:"numeric",month:"short",year:"numeric"}),L=new Intl.NumberFormat(y,{minimumFractionDigits:2,maximumFractionDigits:2}),C=g.unit??b.states?.[g.entity]?.attributes.unit_of_measurement??"";for(let M of u.expanded?h:h.slice(0,k)){let p=v("tr","",c);j(v("td","",p),A.format(M.start));let N=M.change>0&&M.change<.005?"<"+L.format(.01):L.format(M.change);j(v("td","",p),[N,C].filter(Boolean).join(" "))}}async function m(){if(clearTimeout(u.timer),!u.config?.entity||u.config.popup&&!t.host.preview&&!t.host.editMode&&location.hash!==u.config.popup||u.pending)return;let b=Date.now(),g=b-(u.lastRead||0),h=u.hass.states?.[u.config.entity]?.last_updated,y=u.failed?6e4:h!==u.stamp?3e4:3e5,_=u.hass.config?.time_zone||"UTC",k=kt(b,_);if(u.today===k&&g<y){u.timer=setTimeout(m,Math.min(y-g,kt(b,_,1)-b));return}u.today=k,u.pending=!0,u.lastRead=b,u.stamp=h;try{u.rows=await Eo(u.hass,u.config,b,k),u.failed=!1}catch{u.rows=[],u.failed=!0}ze.get(t)===u&&(u.pending=!1,f(),m())}o.addEventListener("click",()=>{u.expanded=!u.expanded,f()});for(let b of["hashchange","location-changed","popstate"])window.addEventListener(b,m);return u.paint=f,u.refresh=m,u.dispose=()=>{clearTimeout(u.timer);for(let b of["hashchange","location-changed","popstate"])window.removeEventListener(b,m)},ze.set(t,u),u}function qn(t){ze.get(t)?.dispose(),ze.delete(t)}function nr(t,e,n){let i=ze.get(t);(!i||i.config!==e)&&(qn(t),i=Mo(t)),i.config=e,i.hass=n,e.entity||(i.rows=[]),i.paint(),i.refresh()}var Bn={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],energy_balance:["Bilan énergétique","Energy Balance","Répartition de la consommation du jour.","Breakdown of today’s energy consumption."],daily_history:["Historique journalier","Daily History","Variations quotidiennes d’un compteur.","Daily changes of a cumulative sensor."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."],irrigation:["Arrosage","Irrigation","Programme et historique des arrosages.","Irrigation schedule and history."]},Vn=t=>"signature-"+t.replaceAll("_","-"),Lo=new Map(Object.keys(Bn).map(t=>["custom:"+Vn(t),t])),St=t=>Lo.get(t?.type),Ee=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t);function ir(t,e,n=[],i=[]){let r=e?.states??{},a=[...new Set([...n,...i,...Object.keys(r)])].filter(Ee),o=c=>a.find(u=>u.startsWith(c+".")),s=c=>a.find(u=>r[u]?.attributes?.device_class===c),l=(c,u="entity")=>c?{[u]:c}:{},d=c=>c.startsWith("sensor.")&&["total","total_increasing"].includes(r[c]?.attributes?.state_class);switch(t){case"compact":return l(n.find(Ee)??o("sensor")??a[0]);case"square":case"panel":return l(o("sensor")??a[0]);case"room":return{...l(s("temperature"),"temperature_entity"),...l(s("humidity"),"humidity_entity")};case"activities":{let c=o("media_player")??a[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:e?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",path:c&&c!=="/"?c:"/lovelace/0"}]}}case"weather":return l(o("weather"));case"wind_rose":return l(a.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"energy_balance":{let c=a.find(u=>d(u)&&r[u].attributes.device_class==="energy");return c?{imports:[c]}:{}}case"daily_history":return l(a.find(d));case"hue":return l(o("light"));case"irrigation":return{role:"zone",...l(s("moisture")??s("humidity")),...l(o("calendar"),"calendar")}}}function rr(t,e=St(t)){let n=St(t);if(!n||n!==e)throw Error("Signature Cards: invalid card type.");if(t.entity&&!Ee(t.entity))throw Error("Signature Cards: invalid entity.");if(t.styles!=null&&typeof t.styles!="string")throw Error("Signature Cards: styles must be CSS text.");if(t.range){let{entity:i,min:r,max:a,step:o=1,end_value:s}=t.range;if(!["compact","hue","irrigation"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(i)||![r,a,o].every(Number.isFinite)||o<=0||r>=a||s!=null&&(!i.startsWith("input_text.")||typeof s!="string"||!s.length||!Number.isInteger((a-r)/o)))throw Error("Signature Cards: invalid range control.")}if(n==="activities"&&(!Array.isArray(t.items)||t.items.some(i=>!Ee(i?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&t.items&&!Array.isArray(t.items))throw Error("Signature Cards: navigation items must be a list.");if(n==="irrigation"&&t.role==="zone"&&t.day_entities!=null&&(!Array.isArray(t.day_entities)||t.day_entities.length>7||t.day_entities.some(i=>i!=null&&!Ee(i))))throw Error("Signature Cards: day_entities must contain up to seven entity IDs in Monday–Sunday order.")}function ar(t,e={}){return t==="square"||t==="irrigation"&&e.role==="zone"&&e.tile_layout==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:t==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:t==="compact"&&!(e.commands_only||e.range||e.multiline||Array.isArray(e.sub_buttons)&&e.sub_buttons.some(r=>/^bottom-/.test(r?.group_name??"")))||t==="irrigation"&&e.role==="zone"||["activities","energy_balance"].includes(t)||t==="weather"&&(e.presentation??"strip")==="strip"?1:"auto",min_columns:t==="activities"?4:3,min_rows:1}}var or={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function $(t,e="var(--blue-color, #2196f3)"){if(typeof t!="string"||!t.trim())return e;let n=t.trim(),i=n.toLowerCase();return Object.hasOwn(or,i)?`var(--${i}-color, ${or[i]})`:globalThis.CSS?.supports("color",n)?n:e}function O(t){if(typeof t!="number"&&(typeof t!="string"||!t.trim()))return null;let e=Number(t);return Number.isFinite(e)?e:null}function No(t){if(typeof t!="string")return null;let e=t.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(e)return e.length===3&&(e=Array.from(e,r=>r+r).join("")),e.match(/../g).map(r=>Number.parseInt(r,16));let n=t.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(r=>r<=255)?i.map(Math.round):null}function To(t,e){if(t?.enabled===!1||!Array.isArray(t?.values))return null;let n=[];for(let o of t.values){let s=O(o?.value),l=No(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=O(e);if(i===null)return"var(--secondary-text-color, #888)";let r=o=>`rgb(${o.join(", ")})`,a=n[0];for(let o of n.slice(1)){if(i<=o.at){if(t.transition==="hard"||i<=a.at)return r(a.rgb);let s=(i-a.at)/(o.at-a.at);return r(a.rgb.map((l,d)=>Math.round(l+s*(o.rgb[d]-l))))}a=o}return r(a.rgb)}function Et(t,e,n,i){let r=n.states?.[i],a=e.color_thresholds,o=n.states?.[a?.entity||i],s=a?.attribute?o?.attributes?.[a.attribute]:o?.state,l=To(a,s),d=$(e.color),c=l||$(e.background||e.color);t.style.color=l||$(e.icon_color,d),t.style.backgroundColor=l&&a.background===!1||e.show_background===!1?"transparent":`color-mix(in srgb, ${c} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let u=!r||["unknown","unavailable"].includes(r.state),f=O(e.icon_opacity);i&&u&&(f=O(e.icon_opacity_unavailable)??f),t.style.opacity=f===null?"":String(Math.max(0,Math.min(1,f)));let m=$(e.icon_border_color,"");t.style.boxShadow=m?`inset 0 0 0 2px ${m}`:""}var Po=/^[a-z0-9_]+\.[a-z0-9_]+$/,jo=/^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Io={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},Fo={active:"mdi:exclamation",pending:"mdi:clock-outline"},Do={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},$n="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",Kn=new WeakMap,sr=new WeakMap,Hn=new WeakMap;function Zn(t){return typeof t=="string"&&Po.test(t)}function dt(t){if(!t||typeof t!="object")return[];let e=Kn.get(t);if(e)return e;let n=new Set;function i(a){Zn(a)&&n.add(a)}function r(a,o){if(typeof a=="string"){if(jo.test(o)&&i(a),/\{[\{%]|\$\{/.test(a)){for(let s of a.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of a.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(a))for(let s of a)r(s,o);else if(a&&typeof a=="object")for(let[s,l]of Object.entries(a))if(s==="alert_manager")for(let d of Object.keys(l?.entities||{}))i(d);else["cards","card","pin","signature_pin","reactions","signature_reactions"].includes(s)||r(l,s)}return i(t.entity),r(t,""),e=Object.freeze([...n]),Kn.set(t,e),e}function Jn(t,e){let n=t?.sensors?.[e];return Zn(n)?n:Io[e]}function Me(t,e){if(e===void 0)return t;if(!e||typeof e!="object")return e;let n={...t,...e};for(let i of["sensors","colors","icons","entities"])t?.[i]&&e[i]&&(n[i]={...t[i],...e[i]});return n}function Ze(t,e){let n=t?.alert_manager,i=St(t),r=e??(i==="activities"&&Array.isArray(t.items)?t.items:void 0),a=r?r.map(s=>Me(n,s?.alert_manager)):[];(!r||i==="header")&&a.push(n);let o=new Set;for(let s of a)s!==!1&&(o.add(Jn(s,"active")),o.add(Jn(s,"pending")));return[...o]}var lr={records:new Map,truncated:!1};function Oo(t,e,n){let i=e.states?.[n],r=t.get(n);if(!i)return t.delete(n),lr;if(r?.source===i)return r.index;let a=Number(i.state);if(!Number.isInteger(a)||a<=0)return t.delete(n),lr;let o=i.attributes?.alerts_revision;if(o!=null&&r?.revision===o&&r.count===a&&r.source.last_changed===i.last_changed)return r.source=i,r.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let u of l){if(typeof u?.id!="string"||!Zn(u.entity_id))continue;let[f,m]=u.id.split(":");if(!f||!m)continue;let b=f==="rule"?null:f,g={id:u.id,pack:b,rule:b?null:m},h=s.get(u.entity_id);h?h.push(g):s.set(u.entity_id,[g])}let d=Number(i.attributes?.alerts_omitted)>0,c={records:s,truncated:d};return t.set(n,{source:i,revision:o,count:a,index:c}),c}function Un(t,e){return t!=null&&Object.hasOwn(t,e)?t[e]:void 0}function Ro(t,e,n,i){let r=Un(n?.entities,e);if(r?.exclude===!0)return null;let a=null;for(let l of t){if(Array.isArray(r?.exclude)&&r.exclude.includes(l.pack??l.rule))continue;let d,c;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(r?.packs||{},l.pack))continue;d=Un(n?.packs,l.pack),c=Un(r?.packs,l.pack)}let u=[c,r,d,n];i==="pending"&&u.find(f=>f?.ignore_pending!=null)?.ignore_pending===!0||(!a||l.id<a.record.id)&&(a={record:l,policies:u})}if(!a)return null;let o=Do[i],s=Fo[i];for(let l of a.policies.reverse()){o=$(l?.colors?.[i],o);let d=l?.icons?.[i];typeof d=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(d)&&(s=d)}return{id:a.record.id,entity:e,state:i,icon:s,color:o}}function Ge(t,e,n=dt(e)){let i=e?.alert_manager;if(i===!1||!n.length||!t)return null;let r=t.connection||t,a=sr.get(r);a||sr.set(r,a=new Map);let o=!1;for(let s of["active","pending"]){let l=Oo(a,t,Jn(i,s));o||=l.truncated;for(let d of n){let c=l.records.get(d);if(!c)continue;let u=Ro(c,d,i,s);if(u)return{...u,truncated:o}}}return null}function at(t,e,n){if(e?.alert_manager?.show_badge===!1)return null;let i=Ge(t,e,n);if(!i)return null;let r=(t.locale?.language||t.language||"").toLowerCase().startsWith("fr"),a=i.state==="active"?r?"Alerte active":"Active alert":r?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",a),o.title=i.truncated?a+(r?" · Liste des alertes partielle":" · Partial alert list"):a,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${$n})`,o.style.boxShadow=`0 0 0 2px ${$n}`,o.style.color=e?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function vt(t,e,n,i){let r=n?.alert_manager?.color_card===!0?Ge(e,n,i):null,a=Hn.get(t);if(!r){a&&t.style.backgroundColor===a.applied&&(t.style.backgroundColor=a.original),Hn.delete(t);return}let o=a&&t.style.backgroundColor===a.applied?a.original:t.style.backgroundColor;t.style.backgroundColor=`color-mix(in srgb, ${r.color} 16%, ${$n})`,Hn.set(t,{original:o,applied:t.style.backgroundColor})}function Gn(t,e){!t||!e||typeof t!="object"||typeof e!="object"||(Kn.set(e,Object.freeze([...new Set([...dt(t),...dt(e)])])),Array.isArray(t.items)&&t.items.forEach((n,i)=>Gn(n,e.items?.[i])))}function bt(t,e,n){let i=t?.states?.[e];if(!i)return"—";if(n){let r=i.attributes[n];return r==null?"—":t.formatEntityAttributeValue?.(i,n)??String(r)}return typeof t.formatEntityState=="function"?t.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(r=>r!=null&&r!=="").join(" ")}function nt(t){let e=document.createElement("ha-icon");return e.icon=t,e.setAttribute("aria-hidden","true"),e}function Xe(t){if(typeof t!="string"||!t.trim()||/[\u0000-\u001f]/.test(t))return null;try{let e=new URL(t,document.baseURI);return/^(https?:)$/.test(e.protocol)?e.href:null}catch{return null}}function cr(t,e,n){let i=t?.states?.[e];if(n.icon||i?.attributes.icon||!i)return nt(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let r=document.createElement("ha-state-icon");return r.hass=t,r.stateObj=i,r.setAttribute("aria-hidden","true"),r}function Mt(t,e,n={}){let i=n.illustration||n.image,r=typeof i=="object"&&i?i:{image:i},a=t?.themes?.darkMode,o=a==null?null:a?r.image_dark:r.image_light,s=t?.states?.[e]?.attributes.entity_picture,l=r.media_artwork===!0&&Xe(s),d=l||Xe(o)||Xe(r.image)||!i&&!n.icon&&Xe(s);if(!d)return cr(t,e,n);let c=Math.min(16,Math.max(1,Math.trunc(Number(r.columns))||1)),u=Math.min(16,Math.max(1,Math.trunc(Number(r.rows))||1)),f=a?r.index_dark??r.index:r.index,m=Number(f??0),b=!l&&(c>1||u>1);if(b&&(!Number.isInteger(m)||m<0||m>=u*c||f==="")){let y=document.createElement("span");return y.dataset.artwork="empty",y.setAttribute("aria-hidden","true"),y}let g=document.createElement("img");g.alt="",g.draggable=!1,g.decoding="async";let h=document.createElement("span");if(h.dataset.artwork=b?"atlas":"image",h.setAttribute("aria-hidden","true"),h.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",g.addEventListener("error",()=>h.replaceChildren(cr(t,e,n)),{once:!0}),b){let y=(_,k)=>k===1?0:Math.max(-50,Math.min(50,Number(_)||0));g.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(g.style,{width:c*100+"%",height:u*100+"%",left:-(m%c*100+y(a?r.offset_x_dark??r.offset_x:r.offset_x,c))+"%",top:-(Math.floor(m/c)*100+y(a?r.offset_y_dark??r.offset_y:r.offset_y,u))+"%"})}else g.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return g.src=d,h.append(g),h}function ut(t,e,n,i={action:"more-info"},r){let a=typeof i=="string"?{action:i}:i;return!a||a.action==="none"?void 0:(r?.getRootNode?.().host===e?r:e).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:a},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Xn=new WeakMap;function Q(t,e,n,i,r={}){let a=Xn.get(t);if(a){Object.assign(a,{hass:e,host:n,entityId:i,config:r});return}let o={hass:e,host:n,entityId:i,config:r};Xn.set(t,o);let s,l,d,c=!1,u=!1,f=h=>{let y=o.config[h+"_action"];return y&&y!=="none"&&y.action!=="none"},m=h=>{t.isConnected&&ut(o.hass,o.host,o.entityId,o.config[h+"_action"],t)},b=h=>{for(let y of h.composedPath()){if(y===t)break;if(y?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Xn.has(y))return!0}return!1},g=()=>{clearTimeout(s),d=null};t.addEventListener("pointerdown",h=>{b(h)||h.button!==0||h.isPrimary===!1||(g(),u=c=!1,d=[h.clientX,h.clientY],f("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,c=!0,m("hold")},500)))}),t.addEventListener("pointermove",h=>{d&&Math.hypot(h.clientX-d[0],h.clientY-d[1])>8&&(u=!0,g())});for(let h of["pointercancel","pointerleave"])t.addEventListener(h,()=>{d&&(u=!0),g()});t.addEventListener("pointerup",g),t.addEventListener("contextmenu",h=>{!b(h)&&f("hold")&&h.preventDefault()}),t.addEventListener("click",h=>{if(!b(h)){if(h.stopPropagation(),c||u){c=u=!1;return}if(!f("double_tap")||h.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),t.tagName!=="BUTTON"&&t.tagName!=="A"&&(t.hasAttribute("role")||t.setAttribute("role","button"),t.hasAttribute("tabindex")||(t.tabIndex=0),t.addEventListener("keydown",h=>{!b(h)&&!h.repeat&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),h.stopPropagation(),m("tap"))}))}var Gt=`
.selector {position:relative;min-width:0;max-width:100%;border-radius:var(--pill,12px);}
.selector-dropdown {display:inline-flex;min-width:0;max-width:100%;min-height:inherit;border-radius:inherit}
.selector .select-face {
  display:inline-flex;align-items:center;justify-content:center;gap:4px;
  min-width:0;max-width:100%;min-height:inherit;padding:0 6px;border-radius:inherit;
}
.selector .caption {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.selector .chevron {flex:none;--mdc-icon-size:16px}
.selector-icon {display:inline-flex;flex:none;--mdc-icon-size:18px}
.selector-fallback {position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
.selector-dropdown:defined + .selector-fallback,
.selector-dropdown:not(:defined) > ha-dropdown-item {display:none}
.selector:has(.selector-fallback:focus-visible) {outline:2px solid var(--primary-color,#2196f3);outline-offset:-2px}
.selector-dropdown::part(menu) {
  min-width:120px;padding:4px;border-radius:var(--signature-control-border-radius,14px);
}
.selector-dropdown {--wa-color-surface-raised:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)))}
`,Wo=t=>t;function Yn(t,e=v("button","select-face")){let n=!e.firstChild,i=n?v("span","selector-icon",e):null,r=n?v("span","caption",e):null,a=nt("mdi:chevron-down");a.className="chevron",e.append(a),e.slot="trigger";let o=v("div","sub selector"),s=v("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(e);let l=v("select","selector-fallback",o),d=[],c,u,f,m=[],b;function g(y,_){l.disabled||y===f||!d.includes(y)||t(y,_)}s.addEventListener("wa-select",y=>g(y.detail?.item?.value,e)),l.addEventListener("change",()=>{let y=l.value;l.value=f,g(y,l)});function h({values:y,value:_,label:k,caption:A,glyph:L,disabled:C=!1,optionLabel:M=Wo}){d=y;let p=JSON.stringify(d);if(p!==c||M!==u){for(let N of m)N.remove();m=d.map(N=>{let x=v("ha-dropdown-item");return x.setAttribute("value",N),j(x,M(N)),x}),s.append(...m),l.replaceChildren(...d.map(N=>new Option(M(N),N))),c=p,u=M}f=_,l.value=f;for(let N of m)N.toggleAttribute("selected",N.getAttribute("value")===f);l.disabled=e.disabled=C||!d.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",k),e.setAttribute("aria-label",k),e.title=k,e.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(j(r,A),L!==b&&(i.replaceChildren(...L?[nt(L)]:[]),b=L),i.hidden=!L)}return{el:o,face:e,chevron:a,select:l,update:h}}function Ot(t,e,n){let i,r=Yn((a,o)=>{let{hass:s,id:l,domain:d,media:c}=i;ut(s,t,l,{action:"perform-action",perform_action:d+(c?".select_source":".select_option"),target:{entity_id:l},data:c?{source:a}:{option:a}},o)},e);return{...r,update(a,o,s,l=!1,d={}){let c=o?.split(".")[0],u=c==="media_player",f=a.states?.[o],m=f?.attributes?.[u?"source_list":"options"],b=Array.isArray(m)?m:[],g=(u?f?.attributes?.source:f?.state)??"",h=s||f?.attributes?.friendly_name||o||"—",y=n?b.includes(g)?n(g):"—":u?g:f&&bt(a,o);i={hass:a,id:o,domain:c,media:u},r.update({values:b,value:g,label:h,optionLabel:n,caption:d.show_state===!1?d.name:y||d.name||h,glyph:d.show_icon===!1?void 0:d.icon,disabled:l||!["select","input_select","media_player"].includes(c)||["unknown","unavailable"].includes(f?.state)})}}}var qo=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function Nt(t,e,n,i){let r=t.states?.[e],a=n?r?.attributes?.[n]:r?.state,o=O(a),s=o!==null,l=s&&!n?String(r?.attributes?.unit_of_measurement??""):"";if(s&&!n&&Number.isInteger(i)&&i>=0&&i<=6){let f=new Intl.NumberFormat(t.locale?.language||t.language,{maximumFractionDigits:i}).format(o);return{value:f,unit:l,text:l?`${f} ${l}`:f,numeric:s}}let d=String(bt(t,e,n)??"—"),c=l&&d.endsWith(l)?d.slice(0,-l.length).trimEnd():d,u=l&&!d.endsWith(l)?`${d} ${l}`:d;return{value:c,unit:l,text:u,numeric:s}}function Tt(t,e,n){if(e==null)return{text:"",entity:void 0};if(typeof e!="object"){let a=String(e);return qo.test(a)?{text:Nt(t,a).text,entity:a}:{text:a}}let i=e.entity||n,r=e.text==null?Nt(t,i,e.attribute).text:String(e.text);return e.name&&(r=`${e.name} · ${r}`),{text:`${e.prefix??""}${r}${e.suffix??""}`,entity:i}}var Bo=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),Vo={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Ye(t){let e=t.entity?.split(".")[0],n=Vo[e]||(Bo.has(e)?"toggle":"none");return t.controls===!1||t.controls==="none"?"none":e==="humidifier"&&t.controls==="humidity"?"humidity":!t.controls||["auto","native"].includes(t.controls)||t.controls===n?n:"none"}function ei(t,e=!1,n="°C"){let i=t?.attributes||{};return e&&!dr(t)?null:e?ti(t,i.temperature,i.min_temp,i.max_temp,i.target_temp_step??(n==="°F"?1:.5)):ti(t,t?.state,i.min,i.max,i.step)}function Ho(t){let e=t?.attributes||{};return ti(t,e.humidity,e.min_humidity??0,e.max_humidity??100,e.target_humidity_step??1)}function ti(t,e,n,i,r){let[a,o,s,l]=[e,n,i,r].map(O);if([a,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(t?.state))return null;let d=c=>Math.min(s,Math.max(o,Number((a+c*l).toFixed(10))));return{value:a,down:d(-1),up:d(1)}}function dr(t){let e=t?.attributes?.supported_features;return e==null?t?.attributes?.temperature!=null:e&1?!(t?.state==="heat_cool"&&e&2):!1}function Le(t,e,n){return(t.locale?.language||t.language||"").startsWith("fr")?e:n}function ue(t,e){t.setAttribute("aria-label",e),t.title=e}function Qn(t,e="control"){let n=document.createElement("button");return n.type="button",n.className=e,t.append(n),n}function Rt(t,e){return!!((t?.attributes?.supported_features||0)&e)}function Qe(t,e,n){let i=e.entity,r=i?.split(".")[0],a=Ye(e),o=[],s,l,d,c,u,f=()=>ut(s,n,i,{action:"more-info"}),m=(h,y={})=>ut(s,n,i,{action:"perform-action",perform_action:`${r}.${h}`,target:{entity_id:i},data:y}),b=h=>{s=h,l=s.states?.[i],d=!l||["unknown","unavailable"].includes(l.state);for(let y of o)y();t.hidden=![...t.children].some(y=>!y.hidden)};function g(h,y,_,k,A,L){let C=Qn(t);return C.append(nt(h)),C.addEventListener("click",k),o.push(()=>{ue(C,Le(s,y,_)),C.hidden=L?!L():!1,C.disabled=d||(A?!A():!1)}),C}if(a==="toggle"){let h=Qn(t,"switch");h.setAttribute("role","switch"),h.addEventListener("click",()=>ut(s,n,i,{action:"toggle"})),o.push(()=>{ue(h,l?.attributes?.friendly_name||e.name||i),h.setAttribute("aria-checked",String(l?.state==="on")),h.disabled=d})}else if(["number","climate","humidity"].includes(a)){let A=function(M){if(c||!u||u[M]===u.value)return;c={before:u.value,timer:setTimeout(()=>{c=void 0,b(s)},5e3)};let p=u[M];b(s),m(`set_${_}`,{[_]:p})},h=a==="climate",y=a==="humidity",_=h?"temperature":y?"humidity":"value",k=()=>y?"%":h?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{u=y?Ho(l):ei(l,h,k()),c&&c.before!==u?.value&&(clearTimeout(c.timer),c=void 0)});let L=()=>y?l?.attributes?.humidity!=null:!h||dr(l);g("mdi:minus","Diminuer","Decrease",()=>A("down"),()=>u&&u.down!==u.value&&!c,L);let C=Qn(t);C.addEventListener("click",f),o.push(()=>{C.hidden=!L();let M=u?.value;C.textContent=M==null?"—":`${new Intl.NumberFormat(s.locale?.language||s.language,{maximumFractionDigits:10}).format(M)}${k()?` ${k()}`:""}`,ue(C,`${Le(s,"Détails","Details")} · ${C.textContent}`)}),g("mdi:plus","Augmenter","Increase",()=>A("up"),()=>u&&u.up!==u.value&&!c,L)}else if(a==="cover"){let y=function(_){if(l?.attributes?.assumed_state)return!0;let k=O(l?.attributes?.current_position);return _?l?.state!=="opening"&&(k===null?l?.state!=="open":k<100):l?.state!=="closing"&&(k===null?l?.state!=="closed":k>0)},h=_=>Rt(l,_);g("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>y(!0),()=>h(1)),g("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>h(8)),g("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>y(!1),()=>h(2))}else if(a==="media"){let h=()=>l?.state==="playing",y=()=>["off","standby"].includes(l?.state),_=e.hide||{},k=()=>y()?"turn_on":"turn_off";g("mdi:power","Marche / arrêt","Power",()=>m(k()),null,()=>!_.power_button&&Rt(l,y()?128:256)),g("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!y(),()=>!_.previous_button&&Rt(l,16)),g("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!y(),()=>!_.next_button&&Rt(l,32));let A=()=>h()?Rt(l,1)?"media_pause":"media_stop":"media_play",L=g("mdi:play","Lecture","Play",()=>m(A()),()=>!y(),()=>!_.play_pause_button&&Rt(l,h()?4097:16384));o.push(()=>{let N=A(),x={media_pause:"pause",media_stop:"stop",media_play:"play"}[N];L.firstChild.icon=`mdi:${x}`;let T=N==="media_stop"?Le(s,"Arrêter","Stop"):h()?"Pause":Le(s,"Lecture","Play");ue(L,T)});let C=g("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!y(),()=>!_.volume_button&&Rt(l,8));o.push(()=>{let N=l?.attributes?.is_volume_muted===!0;C.firstChild.icon=N?"mdi:volume-off":"mdi:volume-high",C.setAttribute("aria-pressed",String(N)),N&&ue(C,Le(s,"Rétablir le son","Unmute"))});let M=()=>!_.volume_button&&Rt(l,1024)&&!Rt(l,4);g("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!y(),M),g("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!y(),M);let p=document.createElement("input");p.type="range",p.min="0",p.max="100",p.step="1",t.append(p),p.addEventListener("change",()=>{m("volume_set",{volume_level:Number(p.value)/100})===!1&&(p.value=String(Math.round((O(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let N=O(l?.attributes?.volume_level);p.hidden=_.volume_button===!0||!Rt(l,4),p.disabled=d||y()||N===null,p.matches(":active")||(p.value=String(Math.round((N??0)*100))),ue(p,"Volume"),p.setAttribute("aria-valuetext",`${p.value} %`)})}else if(a==="select"){let h=Ot(n);t.append(h.el),o.push(()=>h.update(s,i,e.name,d,{...e,show_state:!0}))}return{update:b,dispose(){clearTimeout(c?.timer)}}}function ur(t,e,n){let{entity:i,min:r,max:a,step:o=1,end_value:s,unit:l=""}=e,d=v("div","range",t),c=v("output","range-value",d),u=v("input","range-input",d),f=v("span","range-error",d);f.hidden=!0,f.setAttribute("role","alert"),u.type="range",u.min=r,u.max=s==null?a:a+o,u.step=o;let m,b,g=!1,h;function y(A){let L=A==null?"—":A===s?s:[A,l].filter(C=>C!=="").join(" ");d.style.setProperty("--range-fill",(Number(u.value)-r)/(Number(u.max)-r)*100+"%"),j(c,L),u.setAttribute("aria-valuetext",L)}let _=()=>s!=null&&Number(u.value)>a?s:u.value;function k(A){m=A;let L=m.states?.[i],C=L?.state;if(b!==void 0&&C===b&&(clearTimeout(h),b=void 0),u.disabled=!L||["unknown","unavailable"].includes(C)||b!==void 0,u.setAttribute("aria-label",e.label||L?.attributes?.friendly_name||i),b!==void 0||g)return;let M=C!=null&&C!==""&&Number.isFinite(Number(C));u.value=s!=null&&C===s?u.max:M?Math.min(Number(C),a):r,y(s!=null&&C===s||M?C:null)}u.addEventListener("input",()=>{g=!0,f.hidden=!0,y(_())});for(let A of["blur","pointercancel"])u.addEventListener(A,()=>{g=!1,k(m)});return u.addEventListener("change",()=>{g=!1;let A=_();if(A===m.states[i]?.state){k(m);return}let L=i.split(".")[0];if(ut(m,n,i,{action:"perform-action",perform_action:L+".set_value",target:{entity_id:i},data:{value:L==="input_text"?A:Number(A)}},u)===!1){k(m);return}b=A,u.disabled=!0,h=setTimeout(()=>{b=void 0,j(f,(m.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),f.hidden=!1,k(m)},8e3)}),{update:k,dispose(){clearTimeout(h)}}}var tn=`
:host { display:block; min-width:0; container-type:inline-size; }
* { box-sizing:border-box; }
:host([hidden]),[hidden] { display:none !important; }
ha-card {
  --radius:var(--signature-card-border-radius,22px);
  --inner-radius:max(0px,calc(var(--radius) - 1px));
  --surface:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));
  --command:var(--signature-control-background,color-mix(in srgb,var(--primary-text-color,#202124) 5%,var(--surface)));
  --pill:max(0px,calc(var(--radius) - 10px));
  display:flex; flex-wrap:wrap; align-items:center; gap:4px; position:relative; isolation:isolate;
  min-width:0; min-height:56px; padding:5px 9px; border-radius:var(--radius);
  background:var(--surface); color:var(--primary-text-color,#202124);
  border:1px solid var(--signature-card-border-color,color-mix(in srgb,currentColor 5%,transparent));
  box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0 / 6%)));
  font-family:var(--signature-font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif);
  font-size:var(--signature-name-font-size,14px);
}
ha-card.commands-only { background:transparent; border:0; box-shadow:none; min-height:0; padding:4px 8px; }
.commands-only .subs { width:100%; margin:0; justify-content:flex-start; }
.commands-only .lane { width:100%; min-width:0; }
ha-card.tinted { background:color-mix(in srgb,var(--accent) 16%,var(--surface)); }
.gauge { position:absolute; inset:0; clip-path:inset(0 round var(--inner-radius)); pointer-events:none; z-index:-1; }
.gauge::before { content:''; display:block; height:100%; width:var(--fill,0%); background:color-mix(in srgb,var(--accent) var(--signature-fill-tint,16%),transparent); transition:width 1.5s ease-in-out; }
@media(prefers-reduced-motion:reduce) { .gauge::before { transition:none; } }
button,select,input { font:inherit; color:inherit; }
button { appearance:none; border:0; border-radius:var(--pill); background:transparent; padding:0; cursor:pointer; }
button.icon { position:relative; pointer-events:auto; }
.lane { display:flex; flex-wrap:wrap; align-items:center; gap:inherit; }
.range { display:grid; gap:4px; width:100%; }
/* The range input sits above the card-wide action, even with display:contents on the wrapper. */
.range-input { position:relative; }
.range input[type=range] { width:100%; }
button:disabled,select:disabled,input:disabled { opacity:.4; cursor:default; }
button:focus-visible,select:focus-visible,input:focus-visible { outline:2px solid var(--primary-color,#2196f3); outline-offset:-2px; }
.main { position:absolute; inset:0; width:100%; height:100%; border-radius:var(--inner-radius); z-index:0; }
@media (hover:hover) { .no-hover .main:hover { background:transparent; } ha-card:not(.no-hover) .main:hover { background:color-mix(in srgb,currentColor calc(var(--signature-card-hover-opacity,.03)*100%),transparent); } }
.identity { display:flex; align-items:center; flex:1 1 4em; min-width:0; gap:10px; pointer-events:none; }
.icon-box { flex:0 0 auto; position:relative; }
.icon { display:grid; place-items:center; width:36px; height:36px; border-radius:var(--signature-icon-border-radius,12px); overflow:hidden; --mdc-icon-size:22px; }
.icon img { width:100%; height:100%; object-fit:contain; }
.words { flex:auto; display:flex; flex-direction:column; align-items:flex-start; min-width:0; }
.name,.secondary,.value { max-width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.name { font-weight:var(--signature-font-weight-semibold,600); letter-spacing:-.2px; line-height:1.15; }
.name.two-lines { display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2; white-space:normal; }
.secondary { color:var(--secondary-text-color,#777); font-size:var(--signature-secondary-font-size,13px); line-height:1.25; text-align:start; }
.secondary.action { position:relative; pointer-events:auto; }
.secondary.multiline { white-space:normal; overflow-wrap:anywhere; }
.value { position:relative; display:inline-flex; gap:4px; align-items:baseline; font-size:var(--signature-compact-value-font-size,20px); font-weight:var(--signature-font-weight-medium,500); line-height:1.1; font-variant-numeric:tabular-nums; min-width:0; }
.value:not(.textual) { overflow:visible; }
.value .reading { min-width:0; overflow:hidden; text-overflow:ellipsis; }
.value.textual { font-size:16px; font-weight:400; color:var(--secondary-text-color,#777); }
.tinted .value.textual { color:var(--accent); }
.unit { flex:none; color:var(--secondary-text-color,#777); font-size:var(--signature-secondary-font-size,13px); font-weight:400; }
.value.button { position:relative; height:36px; align-items:center; padding:0 10px; background:var(--command); font-size:14px; cursor:pointer; }
.value.button .unit { font-size:12px; }
.value.flat { background:transparent; padding-inline:4px; }
.controls,.subs { position:relative; display:flex; flex-wrap:wrap; align-items:center; justify-content:flex-end; max-width:100%; gap:4px; margin-inline-start:auto; }
.subs { gap:8px; }
.control,.sub { display:inline-flex; align-items:center; justify-content:center; gap:4px; min-width:36px; min-height:36px; max-width:100%; border:0; background:var(--command); border-radius:var(--pill); padding-inline:6px; }
.control ha-icon,.sub ha-icon { --mdc-icon-size:18px; }
.sub { white-space:nowrap; min-width:0; }
.sub > .caption {min-width:0;max-width:100%;overflow:hidden;text-overflow:ellipsis}
.sub-icon {position:relative;display:inline-flex;flex:none;width:18px;height:18px;align-items:center;justify-content:center}
.sub-icon [data-artwork=image] {border-radius:inherit}
.sub.selector {padding:0;}
.sub.selector.flat {padding:0;}
.selector .select-face {width:100%}
.sub.flat { background:transparent; padding-inline:var(--flat-padding,4px); }
.switch { width:52px; min-width:52px; height:34px; background:transparent; display:grid; place-items:center; }
.switch::before,.switch::after { content:''; grid-area:1/1; }
.switch::before { width:48px; height:28px; border-radius:20px; background:color-mix(in srgb,currentColor 24%,var(--surface)); }
.switch::after { background:var(--signature-switch-thumb-color,#fff); height:22px; width:22px; border-radius:50%; transform:translateX(-10px); box-shadow:0 1px 3px #0003; }
.switch[aria-checked=true]::before { background:var(--switch-accent,var(--accent)); }
.switch[aria-checked=true]::after { transform:translateX(10px); }
/* Keep the reference 128 × 44 control lane in a half-width dashboard tile. */
ha-card:is([data-control-kind=number],[data-control-kind=climate],[data-control-kind=cover]):has(.subs[hidden]) { flex-wrap:nowrap }
ha-card:is([data-control-kind=number],[data-control-kind=climate],[data-control-kind=cover],[data-control-kind=humidity]) .controls {
  gap:0; flex-wrap:nowrap; justify-content:space-between; flex:0 0 min(128px,calc(100% - 34px)); height:44px;
}
ha-card:is([data-control-kind=number],[data-control-kind=climate],[data-control-kind=cover],[data-control-kind=humidity]) .control {
  flex:0 1 38px; min-width:0; height:44px; padding-inline:2px; background:transparent;
}
ha-card:is([data-control-kind=number],[data-control-kind=climate],[data-control-kind=humidity]) .control:nth-child(2) {
  flex:1 1 48px; font-size:var(--signature-caption-font-size,12px); font-weight:var(--signature-font-weight-semibold,600); white-space:nowrap;
}
ha-card[data-control-kind=media]:has(.subs[hidden]) .identity { flex-basis:3em }
@container(max-width:220px) {
  ha-card:is([data-control-kind=number],[data-control-kind=climate],[data-control-kind=cover],[data-control-kind=media]):has(.subs[hidden]) .icon-box:not(:has(.signature-alert-badge,.mode-badge)) { display:none }
}
${Gt}
input[type=range] { width:clamp(50px,15vw,80px); margin:0; accent-color:var(--accent); }
.mode-badge { position:absolute; display:grid; place-items:center; z-index:2; inset-inline-start:-4px; bottom:-4px; width:14px; height:14px; background:var(--surface); color:var(--primary-text-color); border:1px solid currentColor; border-radius:50%; font-size:9px; font-weight:700; line-height:1; pointer-events:auto; }
.mode-badge::after { content:''; position:absolute; inset:-15px; border-radius:50%; }
`;var nn=new WeakMap,en={action:"more-info"},pr={action:"none"},Uo=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function $o(t,e,n){if(typeof t.icon_color=="string"&&t.icon_color.trim()||n==="media")return t;if(n==="climate"){let a={heating:"orange",preheating:"orange",cooling:"blue"}[e?.attributes?.hvac_action];return{...t,icon_color:a||(e?.state==="off"?"var(--secondary-text-color)":t.color)}}let i=e?.state??"";return!(/\d/.test(i)||String(e?.attributes?.unit_of_measurement??"").includes("°"))&&Uo.has(i)?t:{...t,icon_color:"var(--primary-text-color, #202124)"}}function Ko(t,e){let{fill:n,entity:i}=e;if(!n||n.enabled===!1||!["none","toggle"].includes(Ye(e)))return null;let r=t.states?.[i],a=O(r?.state),o=n.reference_entity&&t.states?.[n.reference_entity],s=O(n.reference_entity?o?.state:n.max);return n.reference_entity&&(r?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||a===null||s===null||s<=0?null:Math.min(100,Math.max(0,a/s*100))}function Jo(t,e,n){if(!n||!e.includes("**")){j(t,e);return}if(t.dataset.boldText===e&&t.querySelector("strong"))return;t.dataset.boldText=e;let i=e.split(/(\*\*[^*]+\*\*)/g);t.replaceChildren(...i.map(r=>{if(!r.startsWith("**")||!r.endsWith("**"))return document.createTextNode(r);let a=v("strong");return a.textContent=r.slice(2,-2),a}))}function Zo(t){let e=t.sub_buttons??t.sub_button;return(Array.isArray(e)?e:[...e?.main||[],...e?.bottom||[]]).flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).filter(Boolean).map((r,a)=>{let o=typeof r=="string"?{entity:r}:r,s=t.sub_button_styles?.[o.css_class]??t.sub_button_styles?.[a+1];return{...o,...s}})}function Go(t,e,n,i,r,a){let o=n.entity||r.entity;if(n.type==="select"||n.sub_button_type==="select"){let m=Ot(i);return t.append(m.el),m.el.dataset.pinIndex=String(a+1),m.el.dataset.classes=n.css_class||"",m.el.classList.toggle("flat",n.show_background===!1),b=>{m.el.hidden=!_t(b,n.visibility??n.conditions,o),m.update(b,o,n.name,!1,n)}}let s=n.type==="mode_badge"&&r.show_icon!==!1,l=n.type==="switch"||n.type==="toggle",d=v("button",s?"mode-badge":l?"switch":"sub",s?e:t);d.dataset.classes=n.css_class||"",d.dataset.pinIndex=String(a+1);let c=!l&&!s&&n.show_icon!==!1&&(n.icon||n.show_icon===!0||!n.show_state&&!n.name)?v("span","sub-icon",d):null,u=l?null:v("span","caption",d),f;return d.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&d.setAttribute("role","switch"),m=>{if(d.hidden=!_t(m,n.visibility??n.conditions,o),d.hidden)return;let b=m.states?.[o],g=Nt(m,o,n.attribute),h=n.name??(n.show_name||s?b?.attributes?.friendly_name:"");s&&!n.name&&(h=b?.state==="on"?"Auto":b?.state==="off"?(m.language||"").startsWith("fr")?"Manuel":"Manual":"—");let y=n.show_state??(!c&&!h&&!l),_=[n.show_name===!1?"":h,y?g.text:""].filter(Boolean).join(" "),k=String(_||h||b?.attributes?.friendly_name||o||"—"),A=O(n.opacity);if(d.style.opacity=A===null?"":String(Math.max(0,Math.min(1,A))),l&&n.color&&d.style.setProperty("--switch-accent",$(n.color,"var(--accent)")),!l&&!s&&n.color&&!c&&(d.style.color=$(n.color,"")),!s&&!l&&n.show_background!==!1&&n.background&&(d.style.backgroundColor=$(n.background,"")),d.setAttribute("aria-label",k),d.title=k,u&&j(u,s?k.charAt(0):_),l&&d.setAttribute("aria-checked",String(b?.state==="on"||b?.state==="locked")),c){let C=[n.icon||b?.attributes?.icon,b?.attributes?.entity_picture,!!b];(!f||C.some((M,p)=>M!==f[p]))&&(c.replaceChildren(Mt(m,o,{icon:n.icon})),f=C),c.firstChild?.localName==="ha-state-icon"&&(c.firstChild.hass=m,c.firstChild.stateObj=b),(n.color||n.icon_color||n.color_thresholds)&&(Et(c,{...n,show_background:!1},m,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(d.style.backgroundColor=`color-mix(in srgb, ${c.style.color} 16%, var(--surface))`))}s&&n.background&&(d.style.backgroundColor=$(n.background,"")),s&&n.color&&(d.style.color=$(n.color,""));let L=l||s?{action:"toggle"}:o?en:pr;Q(d,m,i,o,{...n,tap_action:n.tap_action??L})}}function Xo(t,e){let n=v("style");n.textContent=tn;let i=v("ha-card");i.classList.toggle("commands-only",e.commands_only===!0),t.replaceChildren(n,i);let r=v("div","gauge",i),a=v("button","main",i),o=v("div","identity",i),s=v("span","icon-box",o),l=v(e.icon_actions?"button":"span","icon",s),d=v("span","words",o),c=v("span","name",d),u=v("button","secondary",d),f=e.value_style==="button"&&!!e.entity,m=v(e.entity?"button":"span","value",i),b=v("span","reading",m),g=v("span","unit",m),h=v("div","subs",i),y=v("div","controls",i);e.sub_buttons_position==="end"&&i.append(h);let _=e.range&&ur(i,e.range,t.host),k=Qe(y,e,t.host),A=Zo(e),L=new Map;function C(E){if(!E)return h;if(!L.has(E)){let z=v("div","lane",h);z.dataset.group=E,L.set(E,z)}return L.get(E)}let M=A.map((E,z)=>Go(C(E.group_name),s,E,t.host,e,z)),p=dt(e),N,x,T={root:t,config:e,card:i,update:S,dispose(){k.dispose(),_?.dispose()}};function S(E){let z=e.entity,P=E.states?.[z],B=Ye(e),X=e.compact_mode==="value",G=e.name??P?.attributes?.friendly_name??z??"—",K=!!z||[e.tap_action,e.hold_action,e.double_tap_action].some(Boolean),J=e.tap_action??(z?en:pr);a.hidden=!K,a.setAttribute("aria-label",String(G)),Q(a,E,t.host,z,{...e,tap_action:J}),i.style.setProperty("--accent",$(e.color)),i.dataset.controlKind=B,i.classList.toggle("no-hover",e.hover===!1),i.classList.toggle("tinted",String(e.color_background).toLowerCase()==="true"),i.style.borderColor=$(e.border_color,"");let ot=O(e.flat_button_padding);ot!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,ot))}px`);let zt=Ko(E,e);r.hidden=zt===null,zt!==null&&i.style.setProperty("--fill",`${zt}%`),c.hidden=e.show_name===!1,c.classList.toggle("two-lines",e.name_lines===2||!X),j(c,String(G));let it=Nt(E,z,e.attribute,e.precision);if(e.state!=null){let et=String(e.state),ht=et.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);it={text:et,value:ht?ht[1].trim():et,unit:ht?.[2]||"",numeric:O(et)!==null||!!ht}}m.hidden=!X||e.show_state===!1||["number","climate","humidity"].includes(B)||!z&&e.state==null,m.classList.toggle("button",f),m.classList.toggle("flat",e.value_background===!1),m.classList.toggle("textual",!it.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(it.value)),z&&(Q(m,E,t.host,z,{tap_action:en}),m.setAttribute("aria-label",`${G} · ${it.text}`)),j(b,it.value),j(g,it.unit),g.hidden=!it.unit;let lt=Tt(E,e.secondary,z);e.secondary==null&&!X&&e.show_state!==!1&&(z||e.state!=null)&&(lt.text=B==="media"&&P?.attributes?.media_title?[P.attributes.media_title,P.attributes.media_artist].filter(Boolean).join(" · "):it.text),u.hidden=!lt.text,u.classList.toggle("multiline",e.multiline===!0||X&&e.secondary!=null&&e.multiline!==!1),u.classList.toggle("action",!!lt.entity),u.tabIndex=lt.entity?0:-1,lt.entity&&Q(u,E,t.host,lt.entity,{tap_action:en}),Jo(u,lt.text,e.secondary_bold),o.hidden=!!e.commands_only,e.icon_actions&&(l.setAttribute("aria-label",e.icon_actions.label||G),Q(l,E,t.host,z,e.icon_actions));let ct=[!!P,P?.attributes?.entity_picture,P?.attributes?.icon,E.themes?.darkMode];(!N||ct.some((et,ht)=>et!==N[ht]))&&(l.replaceChildren(Mt(E,z,e)),N=ct),l.firstChild?.localName==="ha-state-icon"&&(l.firstChild.hass=E,l.firstChild.stateObj=P),Et(l,$o(e,P,B),E,z),l.hidden=e.show_icon===!1,x?.remove(),x=at(E,e,p),x?(s.append(x),s.style.minWidth=l.hidden?"16px":""):s.style.minWidth="",s.hidden=l.hidden&&!x;for(let et of M)et(E);for(let et of L.values())et.hidden=![...et.children].some(ht=>!ht.hidden);h.hidden=![...h.children].some(et=>!et.hidden),_?.update(E),k.update(E),vt(i,E,e,p),e.commands_only&&Dt(T,!h.hidden||t.host.editMode||t.host.preview)}return T}function rn(t,e,n){let i=nn.get(t);if(!i||i.config!==e||i.card.parentNode!==t){let r=i?.ownsHidden;i?.dispose(),i=Xo(t,e),i.ownsHidden=r,nn.set(t,i),r&&!e.commands_only&&Dt(i,!0)}i.update(n)}function an(t){let e=nn.get(t);e&&Dt(e,!0),e?.dispose(),nn.delete(t)}var Yo=`
:host { display:block; min-width:0; height:100% }
* { box-sizing:border-box }
ha-card {
  --radius:var(--signature-card-border-radius,22px);
  --square-surface:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));
  display:block; position:relative; isolation:isolate; height:100%; min-height:120px;
  background:var(--square-surface); color:var(--primary-text-color);
  border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--primary-text-color) 5%,transparent));
  border-radius:var(--radius);
  box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0 / .035)));
  font-family:var(--signature-font-family,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif);
}
ha-card.tint { background:color-mix(in srgb,var(--dp-accent) 16%,var(--square-surface)) }
button { margin:0; padding:0; border:0; font:inherit; color:inherit; background:none; cursor:pointer; text-align:start; touch-action:manipulation }
button:focus-visible { outline:2px solid var(--primary-color,#03a9f4); outline-offset:-2px }
.surface { position:absolute; inset:0; width:100%; height:100%; border-radius:max(0px,calc(var(--radius) - 1px)) }
@media (hover:hover) { .square:not(.no-hover) .surface:hover { background:color-mix(in srgb,currentColor calc(var(--signature-card-hover-opacity,.04) * 100%),transparent) } }
.body { position:absolute; inset:9px; display:grid; min-width:0; pointer-events:none; grid-template-columns:36px minmax(0,1fr);
  grid-template-rows:36px minmax(0,1fr) max(16px,calc(var(--signature-caption-font-size,12px) * 1.2)); gap:3px 10px }
.no-icon .body { inset-inline:11px }
.main-icon { grid-area:1/1; display:grid; position:relative; place-items:center; width:36px; height:36px;
  border-radius:var(--signature-icon-border-radius,12px); --mdc-icon-size:22px; --ha-icon-display:inline-flex }
.main-icon > img { width:100%; height:100%; object-fit:cover; border-radius:inherit }
.title { grid-area:1/2; align-self:center; letter-spacing:-.2px; font-size:calc(var(--signature-caption-font-size,12px) + 1px); font-weight:var(--signature-font-weight-medium,500); line-height:20px }
.no-icon .title { grid-column:1/-1; align-self:start }
.title,.value,.secondary { min-width:0; max-width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap }
.value { grid-area:2/1/3/-1; align-self:center; justify-self:start; width:fit-content; font-size:var(--signature-value-font-size,28px);
  font-weight:var(--signature-font-weight-medium,500); font-variant-numeric:tabular-nums; letter-spacing:-.7px; line-height:1.1 }
.unit { margin-inline-start:4px; font-size:var(--signature-value-unit-font-size,16px); font-weight:var(--signature-font-weight-normal,400); letter-spacing:0; color:var(--secondary-text-color) }
.unit:empty { display:none }
.footer { grid-area:3/1/4/-1; display:flex; align-items:center; justify-content:space-between; min-width:0; gap:4px }
.secondary { flex:1 1 auto; font-size:var(--signature-caption-font-size,12px); color:var(--secondary-text-color);
  font-weight:var(--signature-font-weight-normal,400); line-height:max(16px,calc(var(--signature-caption-font-size,12px) * 1.2)) }
.secondary strong { font-weight:var(--signature-font-weight-semibold,600); color:var(--primary-text-color) }
.body button { pointer-events:auto }
.center-value .value { grid-row:2/4 }
.multiline :is(.value,.secondary) { white-space:pre-line; overflow-wrap:anywhere }
.illustrated .body { grid-template-columns:minmax(0,max-content) minmax(0,1fr); column-gap:0 }
.illustrated .title { grid-area:1/1; }
.illustrated:not(.no-icon) .title { padding-inline-start:46px }
.illustrated .value { grid-area:2/1 }
.art { grid-area:1/2/3/3; justify-self:end; align-self:start; width:min(var(--signature-illustration-size,80px),100%); max-height:100%; aspect-ratio:1; position:relative; display:grid; place-items:center }
.art > :first-child { display:block; height:100%; width:100%; max-height:100%; max-width:100%; object-fit:contain }
.alert { position:absolute; inset-block-start:5px; inset-inline-end:5px; z-index:2; pointer-events:none }
.alert.on-icon { inset-inline-start:45px; inset-inline-end:auto; inset-block-start:10px }
.buttons { display:flex; align-items:center; gap:4px; max-width:100%; min-width:0; pointer-events:auto; margin-inline-start:auto }
.has-buttons:has(.measure) .title { padding-inline-end:36px }
.buttons:not(.measure):not(.corner) { overflow-x:auto; scrollbar-width:none }
.buttons::-webkit-scrollbar { display:none }
.sub { position:relative; flex:none; display:inline-flex; gap:4px; align-items:center; justify-content:center; padding:0 7px; min-width:28px; height:28px;
  border-radius:var(--signature-control-border-radius,14px); font-size:var(--signature-caption-font-size,12px); --mdc-icon-size:16px }
.sub ha-state-icon { display:inline-flex }
.sub.switch { width:48px; height:28px; background:var(--divider-color) }
.sub.switch::after { content:""; position:absolute; inset-block-start:3px; inset-inline-start:3px; width:22px; height:22px; border-radius:50%; background:var(--primary-background-color,#fff) }
.sub.switch[aria-checked=true]::after { inset-inline-start:23px }
.corner { position:absolute; inset:auto 0 0 auto }
.corner .sub { width:24px; min-width:24px; height:24px; padding:0; border-radius:50% }
.has-corner .secondary { max-width:calc(100% - 32px) }
.measure { display:contents }
.measure .sub[data-position="1"] { position:absolute; inset-inline-end:0; inset-block-start:0; width:34px; min-width:34px; height:34px; padding:0; border-radius:50%; --mdc-icon-size:20px }
.measure .sub[data-position="2"] { position:absolute; inset-inline-end:-5px; inset-block-end:-6px; height:24px; background:transparent!important; box-shadow:none!important }
.measure .sub:not([data-position="1"],[data-position="2"]) { position:relative; grid-row:3; justify-self:end }
.reserve-detail .body { padding-bottom:17px }
.auto { min-height:0; height:100% }
.auto .body { position:relative; inset:auto; padding:9px; grid-template-rows:36px auto auto }
.auto.no-icon .body { padding-inline:11px }
.auto .body:has(.secondary[hidden]):has(.buttons[hidden]) { grid-template-rows:36px auto }
[hidden] { display:none!important }
`,mr=new WeakMap;function yt(t,e){let n=document.createElement(t);return n.className=e,t==="button"&&(n.type="button"),n}function Qo(t){let e=mr.get(t);if(e?.card.parentNode===t)return e;let n=document.createElement("style");n.textContent=Yo;let i=yt("ha-card","square"),r=yt("button","surface"),a=yt("div","body"),o=yt("span","main-icon"),s=yt("div","title"),l=yt("button","value"),d=yt("span","number"),c=yt("span","unit");l.append(d,c);let u=yt("button","secondary"),f=yt("span","art");f.setAttribute("aria-hidden","true");let m=yt("div","footer"),b=yt("div","buttons"),g=yt("span","alert");m.append(u,b),a.append(o,s,l,f,m),i.append(r,a,g),t.replaceChildren(n,i);let h={card:i,body:a,surface:r,icon:o,title:s,value:l,number:d,unit:c,secondary:u,art:f,buttons:b,alert:g,subViews:new Map};return mr.set(t,h),h}function on(t,e){let n=e==null?"":String(e);t.textContent!==n&&(t.textContent=n)}function ts(t,e,n){if(t._signatureText===e&&t._signatureBold===n)return;t._signatureText=e,t._signatureBold=n;let r=(n?String(e).split(/(\*\*[^*\n]+\*\*)/g):[String(e)]).map((a,o)=>{if(o%2===0)return document.createTextNode(a);let s=document.createElement("strong");return s.textContent=a.slice(2,-2),s});t.replaceChildren(...r)}function ni(t,e,n,i){let r=JSON.stringify([n,i.icon,i.image,i.illustration,e.themes?.darkMode,e.states?.[n]?.attributes?.entity_picture,e.states?.[n]?.attributes?.icon,!!e.states?.[n]]);t._signatureArt!==r&&(t.replaceChildren(Mt(e,n,i)),t._signatureArt=r);let a=t.firstElementChild;return a?.localName==="ha-state-icon"&&(a.hass=e,a.stateObj=e.states?.[n]),a}function es(t){let e=t.sub_buttons;return Array.isArray(e)?e.map((n,i)=>{let r=typeof n=="string"?{entity:n}:n;if(!r||typeof r!="object")return null;let a=t.sub_button_styles||{};return{...a[r.css_class]??a[i+1]??{},...r,entity:r.entity||t.entity,index:i}}).filter(Boolean):[]}function ns(t,e){if(t.auto_height||t.controls==="measure"||e.length!==1)return!1;let[n]=e,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.show_attribute&&!n.attribute}function is(t){return t.type==="switch"&&!t.tap_action?{...t,tap_action:{action:"toggle"}}:t}function rs(t,e,n,i){let{buttons:r,card:a,subViews:o}=t,s=es(n),l=s.filter(m=>_t(i,m.visibility??m.conditions,m.entity)),d=new Set(l.map(m=>m.index));for(let[m,b]of o)d.has(m)||(b.element.remove(),o.delete(m));let c=null;for(let m of l){let b=o.get(m.index);if(!b){let N=yt("button","sub"),x=yt("span","sub-icon"),T=yt("span","sub-label"),S=yt("span","sub-alert");N.append(x,T,S),b={element:N,icon:x,label:T,badge:S},o.set(m.index,b)}let{element:g,icon:h,label:y,badge:_}=b;g.dataset.position=String(m.index+1),g.dataset.pinIndex=String(m.index+1),(g.previousElementSibling!==c||g.parentNode!==r)&&r.insertBefore(g,c?c.nextElementSibling:r.firstElementChild),c=g;let k=i.states?.[m.entity],A=m.type==="switch",L=m.name??k?.attributes?.friendly_name??m.entity??"",C=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&C.push(L),(m.show_state||m.attribute||m.show_attribute)&&C.push(Nt(i,m.entity,m.attribute).text);let M=C.join(" · ");on(y,M),y.hidden=!M||A,g.setAttribute("aria-label",[L,...C.filter(N=>N!==L)].filter(Boolean).join(" · ")),g.title=g.getAttribute("aria-label"),g.classList.toggle("switch",A),A?(g.setAttribute("role","switch"),g.setAttribute("aria-checked",["on","locked","open"].includes(k?.state)?"true":"false")):(g.removeAttribute("role"),g.removeAttribute("aria-checked")),h.hidden=m.show_icon===!1||A,h.hidden||ni(h,i,m.entity,{icon:m.icon}),Et(g,{...m,color:m.color??n.color},i,m.entity);let p=at(i,n,m.entity?[m.entity]:[]);_.replaceChildren(...p?[p]:[]),Q(g,i,e.host,m.entity,is(m))}r.toggleAttribute("hidden",l.length===0);let u=n.controls==="measure",f=ns(n,s);r.classList.toggle("measure",u),r.classList.toggle("corner",f),a.classList.toggle("has-buttons",l.length>0),a.classList.toggle("has-corner",f&&l.length>0),a.classList.toggle("reserve-detail",u&&n.reserve_measure_detail===!0)}var fr={tap_action:{action:"more-info"}};function hr(t,e,n){let i=Qo(t),{card:r,surface:a,icon:o,title:s,value:l,number:d,unit:c,secondary:u,art:f,alert:m}=i,b=e.entity,g=n.states?.[b],h=e.name??g?.attributes?.friendly_name??b??"",y=Tt(n,e.secondary,b),_=y.text.trim()!=="",k=e.state==null?Nt(n,b,e.attribute):{value:String(e.state),unit:"",text:String(e.state)},A=e.unit??k.unit,L=e.illustration||e.image,C=!1;if(L){let S=ni(f,n,b,e);C=!!S&&(S.localName==="img"||!!S.querySelector("img"))}f.toggleAttribute("hidden",!C),o.toggleAttribute("hidden",e.show_icon===!1||e.show_icon!==!0&&!!L),o.hidden||(ni(o,n,b,{icon:e.icon}),Et(o,e,n,b)),r.classList.toggle("no-icon",o.hidden),r.classList.toggle("illustrated",C),r.classList.toggle("auto",e.auto_height===!0),r.classList.toggle("no-hover",e.hover===!1),r.classList.toggle("multiline",e.multiline===!0),r.classList.toggle("tint",String(e.color_background).toLowerCase()==="true"),r.classList.toggle("center-value",e.center_value_without_secondary===!0&&!_&&!e.auto_height&&!C&&e.controls!=="measure"),r.style.setProperty("--dp-accent",$(e.color));let M=$(e.border_color,"");r.style.boxShadow=M?"inset 0 0 0 2px "+M:"",on(s,h),s.toggleAttribute("hidden",e.show_name===!1),s.title!==h&&(s.title=h),on(d,k.value),on(c,A),l.toggleAttribute("hidden",e.show_state===!1||k.value==="");let p=[k.value,A].filter(Boolean).join(" ");l.title!==p&&(l.title=p);let N=[h,p].filter(Boolean).join(" · ");l.ariaLabel!==N&&(l.ariaLabel=N),Q(l,n,t.host,b,fr),u.toggleAttribute("hidden",!_),ts(u,y.text,e.secondary_bold===!0),u.title!==y.text&&(u.title=y.text),u.toggleAttribute("disabled",!y.entity),u.style.pointerEvents=y.entity?"":"none",y.entity&&Q(u,n,t.host,y.entity,fr),a.ariaLabel!==h&&(a.ariaLabel=h),Q(a,n,t.host,b,e),rs(i,t,e,n);let x=dt(e),T=at(n,e,x);m.classList.toggle("on-icon",!o.hidden),m.replaceChildren(...T?[T]:[]),vt(r,n,e,x)}function sn(t,e=Date.now()){let n=t?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,r=Date.parse(n.media_position_updated_at),a=t.state==="playing"&&Number.isFinite(r),o=Math.min(i??1/0,n.media_position+(a?Math.max(0,e-r)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:a&&(i===null||o<i)}}function Ht(t){let e=Math.floor(t/3600),n=Math.floor(t/60)%60;return(e?e+":"+String(n).padStart(2,"0"):String(n))+":"+String(t%60).padStart(2,"0")}var Ne=new Map;function Pt(t,e){let n=JSON.stringify([t,e]);return Ne.has(n)||(Ne.size>=32&&Ne.clear(),Ne.set(n,new Intl.DateTimeFormat(t,e))),Ne.get(n)}function gr(t,e){let n=Pt("en-CA",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});return Object.fromEntries(n.formatToParts(t).filter(i=>i.type!=="literal").map(i=>[i.type,Number(i.value)]))}function pe(t,e,n){return kt(t,n,e)}var Wt=(t,e)=>Pt("en-CA",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"}).format(t),Te=new Map;function br(t,e,n=7){let i=Wt(t,e),r=e+";"+i+";"+n;return Te.has(r)||(Te.size>=8&&Te.clear(),Te.set(r,{today:i,tomorrow:Wt(pe(t,1,e),e),cutoff:pe(t,0,e),first:pe(t,-n,e),last:pe(t,366,e)})),Te.get(r)}var Ut=t=>["true","yes","on","1"].includes(String(t).trim().toLowerCase());function as(t){if(!Array.isArray(t))throw Error("Invalid calendar response");let e=n=>Date.parse(typeof n=="string"?n:n?.dateTime);return t.map(n=>{let i=e(n.start),r=e(n.end);return{start:i,end:r,station:String(n.summary??"").trim().toLowerCase(),seconds:Math.round((r-i)/1e3),manual:["manual run","run once"].includes(String(n.description??"").trim().toLowerCase())}}).filter(n=>Number.isFinite(n.start)&&n.end>=n.start).sort((n,i)=>n.start-i.start)}var yr=new WeakMap;function ln(t,e,n=7){let i=t.connection??t,r=e.calendar||e.entity,a=e.logging_entity,o=e.logging_attribute||"logging_enabled",s=JSON.stringify([r,a,o,n]),l=yr.get(i);if(l||yr.set(i,l=new Map),l.has(s))return l.get(s);let d=new Set,c=new Map,u,f=0,m=!1,b=null,g,h,y=[],_={status:"loading",add(A){d.add(A),u??=setInterval(k,6e4)},remove(A){d.delete(A),!d.size&&(clearInterval(u),u=void 0,f++,l.get(s)===_&&l.delete(s))},read(A,L=Date.now()){let C=A.states?.[r];if(!C||["unavailable","unknown"].includes(C.state)){f++,m=!1,b=null,h=void 0,y=[],c.clear(),_.status=C?"unavailable":"missing";return}let M=A.config?.time_zone||"UTC",p=br(L,M,n),N=Ut(A.states?.[a]?.attributes?.[o]),x=JSON.stringify([M,p.today,N]),T=L-b;if(g===x&&(m||b!==null&&T<(_.status==="error"?6e4:3e4)))return;let S=JSON.stringify([x,Object.keys(A.states).filter(P=>P===r||P.includes("opensprinkler")).sort().map(P=>[P,A.states[P]?.last_updated])]);if(_.status==="ready"&&h===S&&T<9e5)return;h=S,g=x,m=!0,b=L,_.status="loading";let E=++f,z=new URLSearchParams({start:new Date(p.first).toISOString(),end:new Date(p.last).toISOString()});Promise.resolve().then(()=>A.callApi("get","calendars/"+encodeURIComponent(r)+"?"+z)).then(P=>{E===f&&(y=as(P),_.status="ready")}).catch(()=>{E===f&&(y=[],_.status="error")}).finally(()=>{E===f&&(m=!1,c.clear(),k())})},view(A,L,C,M){let p=[...new Set((Array.isArray(A)?A:[]).map(S=>String(S).trim().toLowerCase()).filter(Boolean))].sort(),N=br(L,C,n),x=JSON.stringify([p,N.cutoff,M]);if(!c.has(x)){let S=y.filter(z=>p.includes(z.station)),E=M?S.filter(z=>z.start>=N.first&&z.end<=N.cutoff&&z.end-z.start>=6e4).reverse():[];c.size>=32&&c.clear(),c.set(x,{stationEvents:S,history:E})}let T=c.get(x);return{history:T.history,next:T.stationEvents.find(S=>S.start>=L),today:N.today,tomorrow:N.tomorrow}}};function k(){for(let A of[...d])A()}return l.set(s,_),_}function Pe(t){let e=Math.floor(t/3600),n=[Math.floor(t/60)%60,t%60].map(i=>String(i).padStart(2,"0")).join(":");return e?String(e).padStart(2,"0")+":"+n:n}function re(t,e,n,i){let r=gr(t,n).year===gr(e,n).year?{}:{year:"numeric"};return Pt(i,{timeZone:n,day:"numeric",month:"short",...r}).format(t)}var Ie=new WeakMap,jt={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},cn=new Set(["off","standby"]),_r=new Set(["switch","light","input_boolean","fan","remote"]),xr={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},os=`
:host {display:block;min-width:0;-webkit-tap-highlight-color:transparent}
:host([hidden]),[hidden] {display:none!important}
* {box-sizing:border-box}
.carousel {container-type:inline-size;display:flex;align-items:center;gap:3px;height:52px;color:var(--primary-text-color);font-family:var(--signature-font-family,var(--ha-font-family-body,inherit))}
.rail {display:flex;gap:7px;min-width:0;flex:1;height:52px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;scroll-snap-type:x mandatory;overscroll-behavior-inline:contain}
.rail::-webkit-scrollbar {display:none}
.activity,.empty {height:52px;min-width:0;display:flex;gap:5px;align-items:center;padding:2px 6px;border-radius:var(--signature-card-border-radius,22px);background:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--primary-text-color) 5%,transparent));box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0/.035)));scroll-snap-align:start}
.rail>.activity {flex:0 0 auto;width:max-content;max-width:100%}
@media (hover:hover) {
  .activity:hover {
    --activity-hover-tint:color-mix(in srgb,currentColor calc(var(--signature-card-hover-opacity,.03)*100%),transparent);
    background-image:linear-gradient(var(--activity-hover-tint),var(--activity-hover-tint));
  }
}
.empty {width:100%;padding-inline:14px;color:var(--secondary-text-color);font-size:13px}
button,input {font:inherit;color:inherit}
button {border:0;cursor:pointer;background:transparent;padding:0}
button,input,.rail {outline:none}
button:disabled,input:disabled {opacity:.42;cursor:default}
.carousel:not([data-pointer]) :is(button,input,.rail):focus-visible {
  outline:2px solid color-mix(in srgb,var(--primary-text-color) 38%,transparent);outline-offset:-2px
}
.rail {border-radius:var(--signature-card-border-radius,22px)}
/* A dedicated artwork column keeps image pixels out of the intrinsic tile width. */
.main {--art-size:clamp(28px,5.3cqi,45px);flex:0 1 auto;min-width:0;min-height:44px;display:grid;grid-template-columns:var(--art-size) minmax(0,max-content);align-items:center;gap:6px;border-radius:12px;text-align:start}
.main:disabled {opacity:1;pointer-events:none}
.art {height:34px;position:relative;display:grid;grid-template:minmax(0,1fr) / minmax(0,1fr);place-items:center}
.copy {display:grid;align-content:center;min-width:0;gap:1px}
.name,.detail {display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.2}
.name {font-size:13px;font-weight:650}
.detail {font-size:11px;color:var(--secondary-text-color)}
.detail.with-clock {display:flex}
.detail-label {min-width:0;overflow:hidden;text-overflow:ellipsis}
.detail-clock {display:inline-grid;flex:none;white-space:pre;font-variant-numeric:tabular-nums}
.detail-clock::before,.clock-value {grid-area:1/1}
.detail-clock::before {content:attr(data-reserve);visibility:hidden}
.command,.step {flex:none;width:44px;height:44px;display:grid;place-items:center;border-radius:11px}
.command[aria-pressed=true],.command:is([data-mode=play_pause],[data-mode=action]),.step {background:color-mix(in srgb,var(--primary-text-color) 7%,transparent)}
.carousel:not(.chips) .activity.media {
  --media-gutter:8px;--play-pause-inset:4px;padding-inline:var(--media-gutter);gap:8px;
}
.carousel:not(.chips) .activity.media:has(>.command[data-mode=play_pause]:not([hidden])) {
  padding-inline-end:calc(var(--media-gutter) - var(--play-pause-inset));
}
.carousel:not(.chips) .activity.media .main {--art-size:34px;gap:8px}
.activity.media .art [data-artwork=image] {border-radius:8px}
.carousel:not(.chips) .command[data-mode=play_pause] {position:relative;isolation:isolate;background:none}
.carousel:not(.chips) .command[data-mode=play_pause]::before {
  content:"";position:absolute;inset:var(--play-pause-inset,4px);z-index:-1;border-radius:10px;
  background:color-mix(in srgb,var(--primary-text-color) 7%,transparent);
}
.volume {display:flex;align-items:center;gap:3px;flex:0 1 92px;min-width:74px}
.volume input {flex:1;min-width:44px;width:0;height:44px;margin:0;accent-color:var(--primary-color)}
.volume output {min-width:26px;text-align:end;font-size:11px;font-variant-numeric:tabular-nums}
.step {--mdc-icon-size:20px}
:host(:dir(rtl)) .step ha-icon {transform:scaleX(-1)}
.chips {height:56px;position:relative;box-sizing:border-box;padding:0 9px;gap:8px;border-radius:var(--signature-card-border-radius,22px);background:var(--signature-card-background,var(--ha-card-background,var(--card-background-color)))}
.chips .rail {display:flex;align-items:center;gap:8px;overflow:hidden;height:100%}
.chips .activity {height:36px;flex:none;max-width:180px;padding:0 10px 0 4px;box-shadow:none;border:0;border-radius:12px;background:var(--signature-control-background,var(--secondary-background-color))}
.chips .main {--art-size:32px;min-height:0}.chips .name {font-weight:500;font-size:14px}.chips .art {height:32px}
.chips :is(.detail,.step,.command,.volume){display:none}
.chip-link {position:absolute;inset:0;z-index:1;width:100%;border-radius:inherit}
.chip-tail {display:flex;align-items:center;gap:8px;--mdc-icon-size:20px}
.chip-count {display:grid;place-items:center;min-width:36px;height:36px;border-radius:12px;background:var(--signature-control-background,var(--secondary-background-color))}
@media(pointer:coarse){.step {display:none}}
`;function Fe(t){return!!t&&!["unknown","unavailable"].includes(t.state)}function Xt(t,e){return(Number(t?.attributes?.supported_features)&e)!==0}function ss(t,e){if(t.control&&t.control!=="auto")return t.control;let n=t.entity.split(".")[0];if(_r.has(n))return"power";if(n!=="media_player")return"none";let i=e?.attributes?.device_class;return i==="receiver"&&Xt(e,jt.volume)?"volume":["tv","projector"].includes(i)&&Xt(e,jt.turn_on|jt.turn_off)?"power":Xt(e,jt.play|jt.pause)?"play_pause":Xt(e,jt.volume)?"volume":Xt(e,jt.turn_on|jt.turn_off)?"power":"none"}function kr(t,e,n){if(!Fe(e))return;let i=t.entity.split(".")[0],r=cn.has(e.state);if(n==="power"){let a=r?"turn_on":"turn_off";if(_r.has(i)||i==="media_player"&&Xt(e,jt[a]))return i+"."+a}if(i==="media_player"){if(n==="volume"&&Xt(e,jt.volume))return"media_player.volume_set";if(n==="play_pause"){let a=e.state==="playing"||e.state==="buffering";if(Xt(e,a?jt.pause:jt.play))return a?"media_player.media_pause":"media_player.media_play"}}}function Sr(t,e,n){return Array.isArray(t.information)||t.secondary!=null||!t.entity.startsWith("media_player.")||!Fe(e)||cn.has(e.state)||!e.attributes.media_title||n==="volume"&&e.attributes.source?null:sn(e)}function ls(t,e,n){if(!e||typeof e!="object")return"";let i=t.states?.[e.entity||n],r=e.attribute?i?.attributes?.[e.attribute]:i?.state;if(e.text==null&&(!Fe(i)||r==null||r===""))return"";if(e.format!=="time"||e.text!=null)return Tt(t,e,n).text;let a=Date.parse(r);if(!Number.isFinite(a))return"";let o=Pt(t.locale?.language||t.language||"en",{hour:"2-digit",minute:"2-digit",timeZone:t.config?.time_zone}).format(a);return Tt(t,{...e,text:o},n).text}function cs(t,e,n,i,r=Sr(e,n,i)){if(Array.isArray(e.information))return e.information.map(o=>ls(t,o,e.entity)).filter(Boolean).join(" · ");if(e.secondary===!1)return"";if(e.secondary!=null)return Tt(t,e.secondary,e.entity).text;if(!Fe(n))return bt(t,e.entity);let a=n.attributes;return i==="volume"&&a.source?a.source:e.entity.startsWith("media_player.")&&!cn.has(n.state)&&a.media_title?r?a.media_title+" · "+Ht(r.position):a.media_title:bt(t,e.entity)}function Ar(t){let{hass:e,item:n,entity:i,mode:r}=t.current,a=Sr(n,i,r);t.ticking=!!a?.ticking;let o=cs(e,n,i,r,null),s=a?" · "+Ht(a.position):"";if(t.detail.classList.toggle("with-clock",!!a),t.clock.hidden=!a,a){let d=Math.max(a.position,a.duration??35999),c=" · "+Ht(d);t.clock.dataset.reserve!==c&&(t.clock.dataset.reserve=c)}j(t.detailLabel,o),j(t.clockValue,s);let l=[t.name.textContent,o+s].filter(Boolean).join(" · ");t.main.title!==l&&(t.main.title=l)}function Cr(t){let e=!document.hidden&&Array.from(t.rows.values()).some(n=>n.ticking);e&&!t.clock?t.clock=setInterval(t.tick,1e3):!e&&t.clock&&(clearInterval(t.clock),t.clock=void 0)}var je=t=>t==null||t==="none"||t.action==="none";function vr(t,e){let{current:n,host:i}=t;if(n.mode==="action"){let o=n.item.command?.tap_action;je(o)||ut(n.hass,i,n.item.entity,o,t.command);return}let r=kr(n.item,n.entity,n.mode);if(!r)return;let a={action:"perform-action",perform_action:r,target:{entity_id:n.item.entity}};r.endsWith(".volume_set")&&(a.data={volume_level:e/100}),ut(n.hass,i,n.item.entity,a,e==null?t.command:t.input)}function ds(t){let e=v("article","activity"),n=v("button","main"),i=v("span","art"),r=v("span","copy"),a=v("span","name"),o=v("span","detail"),s=v("span","detail-label",o),l=v("span","detail-clock",o),d=v("span","clock-value",l);r.append(a,o),n.append(i,r);let c=v("button","command"),u=nt("mdi:power");c.append(u);let f=v("label","volume"),m=v("input","level"),b=v("output","percentage");m.type="range",m.min=0,m.max=100,m.step=1,b.setAttribute("aria-hidden","true"),f.append(m,b),e.append(n,c,f);let g={el:e,host:t,main:n,art:i,name:a,detail:o,detailLabel:s,clock:l,clockValue:d,command:c,glyph:u,volume:f,input:m,output:b};c.addEventListener("click",()=>vr(g)),m.addEventListener("pointerdown",()=>{clearTimeout(g.reconcile),g.dragging=!0});for(let h of["pointerup","pointercancel","lostpointercapture","blur"])m.addEventListener(h,()=>{g.dragging=!1});return m.addEventListener("input",()=>{b.textContent=m.value+" %"}),m.addEventListener("change",()=>{vr(g,Number(m.value)),clearTimeout(g.reconcile),g.reconcile=setTimeout(()=>{!g.dragging&&g.el.isConnected&&g.serverLevel!=null&&(m.value=String(g.serverLevel),b.textContent=g.serverLevel+" %")},2e3)}),g}function us(t,e,n,i,r){let a=t.current?.hass,o=t.policyParent!==n||t.policyItem!==e;if(!o&&a&&a.connection===i.connection&&a.locale===i.locale&&a.themes===i.themes&&a.entities===i.entities&&a.config===i.config&&a.localize===i.localize&&a.language===i.language&&t.ids.every(m=>a.states?.[m]===i.states?.[m])&&t.alertSensors.every(m=>a.states?.[m]===i.states?.[m]))return;let s=i.states?.[e.entity],l=ss(e,s);t.current={hass:i,item:e,entity:s,mode:l};let d=e.name??s?.attributes?.friendly_name??e.entity;t.el.classList.toggle("media",e.entity.startsWith("media_player.")),t.el.setAttribute("aria-label",d),t.name.textContent=d,Ar(t),t.main.disabled=e.tap_action!=null&&je(e.tap_action)&&je(e.hold_action)&&je(e.double_tap_action),Q(t.main,i,t.host,e.entity,e);let c=JSON.stringify([e.entity,e.illustration||e.image,e.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(t.artKey!==c){let m=Mt(i,e.entity,e);t.artwork?t.artwork.replaceWith(m):t.art.append(m),t.artwork=m,t.artKey=c}else t.artwork.localName==="ha-state-icon"&&(t.artwork.hass=i,t.artwork.stateObj=s);o&&(t.policyParent=n,t.policyItem=e,t.policy={alert_manager:Me(n.alert_manager,e.alert_manager)},t.alertSensors=Ze(t.policy),t.ids=dt(e));let u=t.alertSensors.map(m=>i.states?.[m]);if(o||t.lang!==r||u.some((m,b)=>t.sources[b]!==m)){let m=at(i,t.policy,t.ids);t.badge?.remove(),m&&t.art.append(m),t.badge=m,t.sources=u,t.lang=r,vt(t.el,i,t.policy,t.ids)}let f=kr(e,s,l);if(t.command.hidden=!["power","play_pause","action"].includes(l),t.volume.hidden=l!=="volume",l==="action"){let m=e.command,b=m?.name||d;t.glyph.icon=m?.icon||"mdi:gesture-tap-button",t.command.dataset.mode=l,t.command.disabled=je(m?.tap_action),t.command.title=b,t.command.setAttribute("aria-label",b),t.command.removeAttribute("aria-pressed")}else if(!t.command.hidden){let m=["playing","buffering"].includes(s?.state),b=Fe(s)&&!cn.has(s.state);t.glyph.icon=l==="power"?"mdi:power":m?"mdi:pause":"mdi:play",t.command.dataset.mode=l,t.command.disabled=!f;let g=l==="power"?r[b?5:4]:r[m?7:6];t.command.title=g+" · "+d,t.command.setAttribute("aria-label",t.command.title),l==="power"?t.command.setAttribute("aria-pressed",String(b)):t.command.removeAttribute("aria-pressed")}if(l==="volume"){let m=s?.attributes?.volume_level,b=typeof m=="number"&&Number.isFinite(m),g=b?Math.round(Math.max(0,Math.min(1,m))*100):null;t.input.disabled=!f||!b,t.input.setAttribute("aria-label",r[8]+" · "+d);let h=g!==t.serverLevel;t.serverLevel=g,!t.dragging&&h&&(t.input.value=String(g??0),t.output.textContent=b?g+" %":"—")}}function ps(t,e){t.hidden=!e,t.textContent=e?"+"+e:""}function ii(t){let{rail:e,prev:n,next:i}=t;if(t.chips){let o=[...e.children],s=o.map(m=>m.getBoundingClientRect().width),l=s.reduce((m,b)=>m+b,0)+Math.max(0,s.length-1)*8,d=t.frame.clientWidth-18-28,c=l>d?Math.max(36,t.count.offsetWidth)+8:0,u=0,f=0;s.forEach((m,b)=>{u+=m+(b?8:0);let g=u>d-c;o[b].style.visibility=g?"hidden":"",g&&f++}),ps(t.count,f),n.hidden=i.hidden=!0;return}let r=e.scrollWidth>t.frame.clientWidth+1,a=Math.abs(e.scrollLeft);n.hidden=!r||a<=1,i.hidden=!r||a>=e.scrollWidth-e.clientWidth-1}function wr(t,e){let{rail:n}=t,i=getComputedStyle(n).direction==="rtl",r=n.getBoundingClientRect(),a=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?r.right-l.right:l.left-r.left}),o=e>0?a.find(s=>s>1):a.findLast(s=>s<-1);n.scrollBy({left:(o??e*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function ms(t){let e=document.createElement("style");e.textContent=os;let n=v("div","carousel"),i=v("div","rail");i.tabIndex=0,i.setAttribute("role","region");let r=v("button","step"),a=v("button","step"),o=v("div","empty");r.append(nt("mdi:chevron-left")),a.append(nt("mdi:chevron-right")),r.hidden=a.hidden=!0,n.append(r,i,a,o);let s=v("span","chip-tail",n),l=v("span","chip-count",s);s.append(nt("mdi:chevron-right"));let d=v("button","chip-link",n);t.replaceChildren(e,n);let c={root:t,frame:n,rail:i,prev:r,next:a,empty:o,tail:s,count:l,link:d,rows:new Map,subscriptions:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),c.onTab=u=>{u.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",c.onTab,!0),r.addEventListener("click",()=>wr(c,-1)),a.addEventListener("click",()=>wr(c,1)),i.addEventListener("scroll",()=>ii(c),{passive:!0}),c.tick=()=>{if(!document.hidden)for(let u of c.rows.values())u.ticking&&Ar(u);Cr(c)},document.addEventListener("visibilitychange",c.tick),c.observer=new ResizeObserver(()=>{c.navigationFrame=requestAnimationFrame(()=>ii(c))}),c.observer.observe(i),Ie.set(t,c),c}function zr(t){for(let e of t.subscriptions.values())e.disposed=!0,e.stop?.();t.subscriptions.clear()}function fs(t,e,n){if(t.config===e&&t.connection===n.connection)return;t.connection!==n.connection&&zr(t);let i=new Map;t.itemRules=new WeakMap,t.config=e,t.connection=n.connection;function r(){t.refreshPending||(t.refreshPending=!0,queueMicrotask(()=>{t.refreshPending=!1,Ie.get(t.root)===t&&ri(t.root,t.config,t.hass)}))}function a(o,s,l){if(!o||o.enabled===!1)return;let d=o.condition==="screen"&&typeof o.media_query=="string",c=ce(o)&&n.connection?.subscribeMessage;if(!d&&!c){Array.isArray(o.conditions)&&o.conditions.forEach(g=>a(g,s,l));return}let u=d?o:de(o,s.entity),f=JSON.stringify(u),m=i.get(f)??t.subscriptions.get(f),b=m??{};if(i.set(f,b),l.set(o,b),!m)if(d){let g=matchMedia(o.media_query);g.addEventListener("change",r),b.stop=()=>g.removeEventListener("change",r)}else n.connection.subscribeMessage(g=>{if(b.disposed)return;let h=typeof g.result=="boolean"?g.result:void 0;b.result!==h&&(b.result=h,r())},{type:"subscribe_condition",condition:u}).then(g=>{if(b.disposed)return g();b.stop=g}).catch(()=>{})}for(let o of e.items??[])if(Array.isArray(o?.visibility)){let s=new Map;t.itemRules.set(o,s),o.visibility.forEach(l=>a(l,o,s))}for(let[o,s]of t.subscriptions)i.has(o)||(s.disposed=!0,s.stop?.());t.subscriptions=i}function Er(t){let e=Ie.get(t);if(e){Ie.delete(t),zr(e),e.observer.disconnect(),cancelAnimationFrame(e.navigationFrame),document.removeEventListener("keydown",e.onTab,!0),document.removeEventListener("visibilitychange",e.tick),clearInterval(e.clock);for(let n of e.rows.values())clearTimeout(n.reconcile);Dt(e,!0)}}function ri(t,e,n){let i=Ie.get(t)??ms(t);i.hass=n,fs(i,e,n);let r=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],a=xr[r]??xr.en;i.prev.setAttribute("aria-label",a[2]),i.next.setAttribute("aria-label",a[3]),i.rail.setAttribute("aria-label",e.name??a[0]),i.chips=e.presentation==="chips",i.frame.classList.toggle("chips",i.chips),i.link.hidden=i.tail.hidden=!i.chips,i.rail.inert=i.chips,i.chips&&(i.link.setAttribute("aria-label",e.name||a[0]),Q(i.link,n,t.host,e.entity,e));let o=new Map;for(let[d,c]of(e.items??[]).entries())typeof c?.entity=="string"&&_t(n,c.visibility,c.entity,u=>i.itemRules.get(c)?.get(u)?.result)&&o.set(d,c);for(let[d,c]of i.rows)o.has(d)||(clearTimeout(c.reconcile),i.observer.unobserve(c.el),c.el.remove(),i.rows.delete(d));let s=null;for(let[d,c]of o){let u=i.rows.get(d);u||(u=ds(t.host),u.el.dataset.pinIndex=String(d+1),i.rows.set(d,u),i.observer.observe(u.el),i.rail.insertBefore(u.el,s?s.nextElementSibling:i.rail.firstElementChild)),i.chips||(u.el.style.visibility=""),us(u,c,e,n,a),s=u.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=a[1];let l=!o.size&&e.hide_empty===!0&&!t.host.editMode&&!t.host.preview;Dt(i,!l),ii(i),Cr(i)}var Mr=new WeakMap,dn=new WeakMap,hs=6e4,gs=1024,bs=new Set(["tap_action","hold_action","double_tap_action","visibility","alert_manager","pin","signature_pin","reactions","signature_reactions"]),ys=t=>typeof t=="string"&&/{[{%#]/.test(t);function Lr(t){let e=St(t)==="flow",n=[];function i(r,a,o){if(ys(r))n.push({path:a,template:r,entity:o});else if(r&&typeof r=="object"){let s=e&&a.at(-2)==="slots"?r.primary:null,l=typeof s=="string"&&s.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],d=r.entity||l||o;for(let[c,u]of Object.entries(r))c!=="entity"&&!bs.has(c)&&i(u,[...a,c],d)}}return i(t,[],t.entity),n}function xs(t,e,n){let i=Mr.get(t);i||Mr.set(t,i=new Map);let r=JSON.stringify([e.template,e.entity||""]),a=i.get(r);if(!a){let o=dn.get(t)?.get(r);dn.get(t)?.delete(r),a={listeners:new Set,value:o?.expires>Date.now()?o.value:""},i.set(r,a);let s={type:"render_template",template:e.template,strict:!1,report_errors:!0};e.entity&&(s.variables={entity:e.entity,config:{entity:e.entity}}),a.subscription=Promise.resolve().then(()=>t.subscribeMessage(l=>{if(!a.listeners.size)return;a.received=!l.error;let d=l.error?"":l.result??"";if(d!==a.value){a.value=d;for(let c of a.listeners)c(d)}},s)).catch(()=>{})}return a.listeners.add(n),n(a.value),()=>{if(a.listeners.delete(n),!a.listeners.size){if(i.delete(r),a.received){let o=dn.get(t);o||dn.set(t,o=new Map),o.set(r,{value:a.value,expires:Date.now()+hs}),o.size>gs&&o.delete(o.keys().next().value)}a.subscription.then(o=>o?.()).catch(()=>{})}}}function Nr(t,e,n,i){if(!e.length)return{config:t,dispose(){}};let r=structuredClone(t),a=[];for(let o of e){let s=o.path.slice(0,-1).reduce((u,f)=>u[f],r),l=o.path.at(-1),d=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),u=>u[1]||u[2]))],c=l==="secondary"&&d.length===1;s[l]=c?{text:"",entity:d[0]}:"",n?.subscribeMessage&&a.push(xs(n,o,u=>{(c?s[l].text:s[l])!==u&&(s[l]=c?{text:u,entity:d[0]}:u,i())}))}return{config:r,dispose(){for(let o of a)o()}}}var Tr=new WeakMap;function un(t,e,n,i=Date.now()){let r=[...new Set(e)].sort();if(!r.length||r.length>16||typeof t?.callWS!="function")return Promise.resolve(null);let a;try{a=kt(i,n)}catch{return Promise.resolve(null)}let o=t.connection||t,s=Tr.get(o);s||Tr.set(o,s=new Map);let l=JSON.stringify([t.user?.id,n,a,r]),d=s.get(l);if(d&&(d.pending||i-d.at<6e4))return d.promise;s.size>=128&&s.delete(s.keys().next().value);let c={at:i,pending:!0},u={type:"recorder/statistics_during_period",start_time:new Date(a).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:r,period:"5minute",types:["change"]};return c.promise=Promise.resolve().then(()=>t.callWS(u)).then(f=>{let m=new Map;for(let b of r){let g=null;for(let h of Array.isArray(f?.[b])?f[b]:[]){let y=new Date(h.start).getTime();y>=a&&y<i&&Number.isFinite(h.change)&&(g=(g??0)+h.change)}m.set(b,g)}return m}).catch(()=>null).finally(()=>{c.pending=!1}),s.set(l,c),c.promise}function ai(t){return!Array.isArray(t)||!t.every(e=>typeof e=="string"&&e.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(e))?null:[...new Set(t)]}function me(t){if(!t)return null;let e=ai(t.statistic_ids),n=ai(t.subtract_statistic_ids??[]),i=ai(t.part_statistic_ids??[]),r=t.operation??"sum",a=t.factor??1;if(!e?.length||!n||!i||!Number.isFinite(a)||a<=0||n.some(s=>e.includes(s))||!["sum","remaining_percentage"].includes(r)||(r==="remaining_percentage"?!i.length||i.some(s=>!e.includes(s)):i.length))return null;let o=[...new Set([...e,...n,...i])];return o.length>16?null:{total:e,subtract:n,part:i,operation:r,ids:o,factor:t.negate===!0?-a:a}}function oi(t,e){if(!t||!e||t.ids.some(a=>!Number.isFinite(e.get(a))))return null;let n=a=>a.reduce((o,s)=>o+e.get(s),0),i=n(t.total)-n(t.subtract);if(t.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(t.part)/i)))}let r=i*t.factor;return Number.isFinite(r)?r:null}var Pr=`
:host {display:block;min-width:0;container-type:inline-size}
* {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --radius:var(--signature-card-border-radius,22px);
  --surface:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));
  --ink:var(--primary-text-color,#202124);
  --muted:var(--secondary-text-color,#72777c);
  --control-surface:var(--signature-control-background,color-mix(in srgb,var(--ink) 6%,var(--surface)));
  --art:var(--signature-illustration-size,80px);
  display:grid;position:relative;min-width:0;isolation:isolate;color:var(--ink);
  background:var(--surface);border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--ink) 5%,transparent));
  border-radius:var(--radius);box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0/.035)));
  font-family:var(--signature-font-family,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif);
}
button,select,input {font:inherit;color:inherit}
button {border:0;background:transparent;padding:0;cursor:pointer;touch-action:manipulation}
button:focus-visible,select:focus-visible,input:focus-visible {outline:2px solid var(--primary-color,#2196f3);outline-offset:-2px}
.surface {position:absolute;inset:0;border-radius:max(0px,calc(var(--radius) - 1px));width:100%;height:100%;z-index:0}
@media (hover:hover){ha-card:not(.no-hover) .surface:hover {background:color-mix(in srgb,var(--ink) calc(100% * var(--signature-card-hover-opacity,.03)),transparent)}}
.body,.footer,.progress {position:relative;pointer-events:none;min-width:0}
.body button,.body select,.body input,.footer button,.footer input,.footer select {pointer-events:auto}
.body {display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto 1fr auto;align-content:center;align-items:center;gap:3px 8px}
.header {display:flex;align-items:center;gap:6px;min-width:0;grid-column:1;grid-row:1}
.glyph {width:36px;height:36px;border-radius:12px;display:grid;place-items:center;flex:none;--mdc-icon-size:22px}
.name,.label,.detail,.number,.caption {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.name {font-size:var(--signature-name-font-size,14px);font-weight:600;line-height:1.2}
.metrics {display:flex;align-items:center;min-width:0;gap:8px;grid-column:1;grid-row:2}
.metric {min-width:0;flex:1}
.label {font-size:13px;font-weight:500;line-height:16px}
.value,.detail {display:flex;align-items:baseline;gap:3px;text-align:start;max-width:100%;border-radius:8px}
.value:disabled,.detail:disabled {pointer-events:none;cursor:default}
.value {font-weight:600}
.value ha-icon {align-self:center;--mdc-icon-size:16px}
.number {font-size:var(--signature-value-font-size,28px);line-height:1.1}
.unit,.detail {font-size:var(--signature-secondary-font-size,13px);line-height:16px;color:var(--muted);font-weight:400}
.detail {display:block;max-width:100%}.detail strong {font-weight:650}
.art {position:relative;justify-self:center;grid-column:2;grid-row:1/4;width:calc(var(--art) * var(--art-ratio,1));max-width:var(--art);height:var(--art);border-radius:10px}
.art-inner {position:absolute;inset-block:0;left:50%;transform:translateX(-50%);width:var(--art);border-radius:inherit;overflow:hidden}
.art-trigger {position:absolute;inset:0;z-index:1;border-radius:inherit}
.badges {display:flex;align-items:center;border-radius:99px;background:var(--control-surface);height:20px;z-index:2;flex:none;padding-inline:2px}
.badges .sub {width:20px;min-height:20px;max-width:20px;height:20px;--mdc-icon-size:14px;background:none;border:0}
.badges .sub .glyph {width:100%;height:100%;--mdc-icon-size:14px}
.body.has-art>.badges {position:absolute;right:0;top:0}
.body.has-art>.badges.with-alert {right:24px}
.alert {position:absolute;right:0;top:0;z-index:2}
.footer {min-width:0;display:flex;align-items:center;gap:4px;flex-wrap:wrap}
.commands,.native,.inline-commands {display:flex;align-items:center;gap:4px;min-width:0}
.sub,.native button,.native select {position:relative;display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:30px;min-height:30px;border-radius:12px;font-size:12px;font-weight:500;background:var(--control-surface)}
.sub .glyph {--mdc-icon-size:18px;width:28px;height:28px;background:transparent}
.sub .caption {max-width:100%;line-height:1.1}
.sub.command {min-height:44px;min-width:44px;flex-direction:column;gap:1px}
.sub:disabled,.native button:disabled,.native input:disabled {opacity:.55;cursor:default}
.sub.active {background:color-mix(in srgb,var(--accent) 15%,var(--surface))}
.sub.flat {background:transparent}
${Gt}
.sub[role=switch] {padding-inline:6px}
.sub[role=switch]::after {content:"";width:21px;height:12px;border-radius:10px;background:radial-gradient(circle at 6px 6px,white 4px,transparent 4.5px),var(--muted)}
.sub[role=switch][aria-checked=true]::after {background:radial-gradient(circle at 15px 6px,white 4px,transparent 4.5px),var(--accent)}
.progress {display:flex;gap:7px;align-items:center;font-size:11px;color:var(--muted)}
progress {flex:1;min-width:0;width:100%;height:4px;accent-color:var(--accent);border:0;border-radius:99px;overflow:hidden}
progress::-webkit-progress-bar {background:var(--control-surface)}
progress::-webkit-progress-value {background:var(--accent);border-radius:inherit}
.room {min-height:156px;padding:8px;gap:5px}
.room.illustrated {padding-block:6px 8px;grid-template-rows:minmax(min-content,1fr) auto;row-gap:0;min-height:max(148px,calc(var(--art) + 68px))}
.room .body {padding:2px 4px;align-items:center}
.room.illustrated .body {padding-block:0;grid-template-rows:minmax(38px,auto) minmax(32px,1fr) auto;row-gap:2px}
.room.illustrated .header {align-self:start;margin-block-start:6px}
.room.illustrated .body:has(.room-temperature) {grid-template-rows:46px minmax(0,1fr) auto;row-gap:0}
.room.illustrated .body:has(.room-temperature):has(>.detail:not([hidden])) {grid-template-rows:46px minmax(36px,1fr) auto}
.room.illustrated .metrics:has(.room-temperature) {align-self:start;margin-inline-start:-4px}
.room.illustrated .room-temperature .value {padding-inline:4px}
.room.illustrated {--art:min(var(--signature-illustration-size,80px),max(0px,100cqw - 114px))}
.room.illustrated .art {align-self:center;transform:translateY(-2px)}
.room.illustrated:has(.footer[hidden]) .art {transform:translateY(1px)}
.room .name {white-space:normal;overflow-wrap:anywhere;line-height:19px;letter-spacing:-.2px;font-weight:var(--signature-font-weight-semibold,600)}
.room-temperature .value {height:36px;align-items:center}
/* Container units use the host width. The reference measures inside the two 1px borders. */
.room-temperature .temperature-reading {
  min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:32px;
  font-size:clamp(20px,calc(14cqw - .28px),var(--signature-temperature-font-size,30px));
  font-weight:var(--signature-font-weight-medium,500);letter-spacing:-.7px;font-variant-numeric:tabular-nums;
}
.room-temperature .number {font:inherit;letter-spacing:inherit}
.room-temperature .unit {font-size:var(--signature-temperature-unit-font-size,13px);line-height:inherit;font-weight:var(--signature-font-weight-normal,400);letter-spacing:normal}
.room-temperature.text-reading .temperature-reading {font-size:15px;letter-spacing:normal}
.in-header .room-temperature .value {height:26px}
.in-header .room-temperature .temperature-reading {font-size:20px;line-height:22px;letter-spacing:-.2px}
.room .metrics {justify-content:flex-start;gap:8px}
.room .metric {flex:0 1 auto}
.room .room-humidity .number,.room .state .number {font-size:17px}
.room.state-value .state .number {font-size:var(--signature-value-font-size,28px)}
.room .footer {align-self:end;width:100%;padding-top:5px}
.room .footer.divider {border-top:1px solid transparent}
.room .footer.divider::before {
  content:"";position:absolute;inset-block-start:1px;
  inset-inline:calc(var(--signature-divider-inset,16px) - 8px);height:1px;
  background:var(--signature-divider-color,color-mix(in srgb,var(--ink) 8%,transparent));pointer-events:none;
}
.room .commands {display:grid;width:100%;grid-template-columns:repeat(var(--columns,4),minmax(0,1fr));gap:4px;align-items:center}
.room.illustrated .commands:not(:has(.caption:not([hidden]))) {column-gap:0}
.room .commands .sub {min-width:0;height:44px;min-height:44px;background:transparent;overflow:hidden}
.room .commands.multi-row:has(.caption:not([hidden])) {padding-inline:4px}
.room .commands.multi-row:has(.caption:not([hidden])) .sub {justify-content:flex-start}
.room .commands .sub .glyph {height:36px;width:36px;max-width:100%;border-radius:50%}
.room .commands .sub:has(.caption[hidden]) .glyph {--mdc-icon-size:20px}
.room .commands .command .glyph {height:24px;width:24px}
.room .metrics.in-header {grid-row:1;align-self:start;justify-self:end}
.room .header.with-metrics {padding-right:clamp(48px,24cqw,110px)}
.room .body>.detail {grid-row:3;grid-column:1/-1}
.panel {min-height:118px;padding:10px 12px;gap:3px}
.panel .body {min-height:0}
.panel .metrics {align-self:center}
.panel.classic:not(.media) .metrics {
  display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);grid-template-rows:auto auto auto;row-gap:0;
}
.panel.classic:not(.media) .metric {display:grid;grid-row:1/-1;grid-template-rows:subgrid}
.panel.classic:not(.media) :is(.label,.value,.detail) {justify-self:start}
.panel.classic:not(.media) .label {grid-row:1}
.panel.classic:not(.media) .value {grid-row:2}
.panel.classic:not(.media) .detail {grid-row:3}
.panel.classic:not(.media) .metrics:has(>.metric:nth-child(3)) {
  grid-auto-columns:minmax(0,max-content);justify-content:space-between;column-gap:6px;
  --panel-reading-size:clamp(13px,calc(12.5cqw - 23px),min(24px,var(--signature-value-font-size,28px)));
}
.panel.classic:not(.media) .metrics:has(>.metric:nth-child(3)) .number {
  font-size:var(--panel-reading-size);font-weight:var(--signature-font-weight-medium,500);
  letter-spacing:-.7px;font-variant-numeric:tabular-nums;
}
.panel.classic:not(.media) .metrics:has(>.metric:nth-child(3)) .label {white-space:normal;overflow-wrap:anywhere}
.panel.classic:not(.media) .metrics:has(>.metric:nth-child(3)) .metric-icon {display:inline-flex;flex:none;align-self:center}
.panel.classic:not(.media) .metrics:has(>.metric:nth-child(3)) .metric-icon ha-icon {--mdc-icon-size:14px}
.panel.classic:not(.media):has(.commands .command) {
  --art-width:calc(var(--art) * var(--art-ratio,1));
  grid-template-rows:minmax(min-content,1fr) auto;gap:0;padding:7px 11px;
  & .body {grid-template-rows:16px minmax(0,1fr) auto;row-gap:0}
  & .body.has-art {grid-template-columns:minmax(0,1fr) var(--art-width)}
  & .art {position:absolute;grid-area:auto;inset-inline-end:0;top:calc(50% + 22px);transform:translateY(-50%)}
  & .name {font-size:calc(var(--signature-caption-font-size,12px) + 1px);line-height:16px;font-weight:var(--signature-font-weight-medium,500);letter-spacing:-.2px}
  & .number {font-size:var(--signature-compact-value-font-size,20px);line-height:1.15;font-weight:var(--signature-font-weight-medium,500);letter-spacing:-.7px}
  & .metrics:not(:has(.detail:not([hidden]))) {padding-block-end:6px}
  &:has(.body.has-art) .footer {margin-inline-end:calc(var(--art-width) + 8px)}
  & .commands {flex:1;flex-wrap:wrap}
  & .commands .command {flex:1 1 44px;min-height:44px;gap:2px;font-weight:var(--signature-font-weight-normal,400)}
  & .commands .command .glyph {width:18px;height:18px}
  & .commands .command .caption {font-size:var(--signature-legend-font-size,11px);line-height:16px}
}
.panel.heading {min-height:100px;padding:8px 18px}
.heading .body {grid-template-rows:minmax(32px,max-content) auto auto;gap:0 8px;align-content:center}
.heading .name {font-size:calc(var(--signature-name-font-size,14px) + 12px);letter-spacing:-.2px;white-space:normal;overflow-wrap:anywhere}
.heading .body:has(.header[hidden]) .label {line-height:20px}
.heading .value {min-height:44px;align-items:center;gap:4px;font-weight:400;color:var(--muted)}
.heading .number {font-size:calc(var(--signature-secondary-font-size,13px) + 3px)}
.heading .value ha-icon {--mdc-icon-size:14px}
.heading .number,.heading .unit {line-height:1.15}
.heading .badges {background:none;padding:0;height:44px}
.heading .body.has-art>.badges {top:-8px;right:-12px}
.heading .body.has-art>.badges.with-alert {right:20px}
.heading .badges .sub,.heading .badges .sub .glyph {width:44px;max-width:44px;height:44px;--mdc-icon-size:18px}
@container(min-width:521px) and (max-width:760px) {
  .panel.heading {min-height:114px;--art:var(--signature-panel-heading-illustration-size,96px)}
  .heading .body {grid-template-rows:minmax(32px,max-content) minmax(44px,1fr) auto;align-content:stretch}
  .heading .metrics {align-self:end}
}
@container(min-width:761px) {
  .heading .metric {display:flex;align-items:center;gap:8px}
}
.panel.strip {min-height:108px;padding:11px 15px}
.panel.strip .body {display:flex;flex-direction:column;align-items:stretch;gap:0}
.panel.strip .metrics {align-items:stretch;align-self:stretch;column-gap:20px}
.strip .metric {display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:16px minmax(34px,max-content) minmax(34px,max-content);align-items:center}
.strip .label,.strip .value {grid-column:1/-1}
.strip .label {grid-row:1}.strip .value {grid-row:2}
.strip .detail {grid-row:3;grid-column:1}
.strip .inline-commands {grid-row:3;grid-column:2;justify-self:end}
.panel.media .number {font-size:18px}.panel.media .metrics {display:block}
.media .art {overflow:hidden}
.panel.media.aligned {min-height:132px;--art:76px;padding:8px 11px 2px;grid-template-rows:minmax(76px,1fr) auto auto;gap:0}
.panel.media.aligned:has(.progress:not([hidden])) {min-height:156px}
.media.aligned .body {grid-row:1;grid-template-rows:20px minmax(0,1fr);row-gap:0;align-content:stretch}
.media.aligned .name {font-size:var(--signature-caption-font-size,12px);color:var(--muted);line-height:20px;letter-spacing:-.2px;font-weight:var(--signature-font-weight-semibold,600)}
.media.aligned .number {font-size:var(--signature-value-unit-font-size,16px);font-weight:var(--signature-font-weight-semibold,600);letter-spacing:-.2px;line-height:1.3}
.media.aligned .detail {line-height:1.3}
.media.aligned .art {grid-row:1/3;align-self:start}
.media.aligned .footer {grid-row:2;min-height:44px}
.media.aligned:has(.footer[hidden]) {grid-template-rows:minmax(76px,1fr) 44px auto}
.media.aligned .progress {grid-row:3;height:24px}
.media .native {justify-content:flex-end;flex:1;flex-wrap:wrap}
.native button {width:36px;height:36px;--mdc-icon-size:21px}
.native input[type=range] {min-width:60px;width:clamp(60px,22cqw,180px);accent-color:var(--accent)}
.media.aligned .native input[type=range] {order:-1;flex:1}
.panel.media.expanded {padding:16px;justify-items:stretch}
.media.expanded .body {display:flex;flex-direction:column;gap:8px;text-align:center}
.media.expanded .art {order:-1;width:min(250px,84cqw);height:auto;max-width:none;aspect-ratio:1}
.media.expanded .art-inner {width:100%}
.media.expanded .value,.media.expanded .detail {margin:auto;text-align:center}
.media.expanded .native {justify-content:center}
.media.expanded .native input[type=range] {flex-basis:100%}
.media.art-tint::before {content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,var(--surface),transparent),var(--media-image) center/cover;opacity:.13;border-radius:inherit;pointer-events:none}
.multiline :is(.name,.detail,.label,.caption) {white-space:normal;overflow-wrap:anywhere}
@container(max-width:520px) {
  .panel.heading {padding-inline:12px;min-height:98px}
  .heading .body {grid-template-rows:minmax(28px,max-content) minmax(44px,1fr) auto;align-content:stretch}
  .heading .metrics {align-self:end}
  .heading .name {font-size:calc(var(--signature-name-font-size,14px) + 8px)}
  .panel.heading:has(.metrics[hidden]) {min-height:100px}
  .panel.strip {padding-block:13px}
  .panel.strip .metrics {display:grid;gap:4px}
  .strip .metric {grid-template-columns:minmax(0,1fr) auto;grid-template-rows:16px minmax(36px,max-content);gap:4px}
  .strip .label,.strip .value {grid-column:1}
  .strip .detail {grid-row:1;grid-column:2;justify-self:end}
  .strip .inline-commands {grid-row:2}
}
@container(max-width:300px){.room:not(.illustrated),.panel:not(.expanded){--art:min(var(--signature-illustration-size,80px),25cqw)}.metrics{gap:4px}}
.heading .body:has(.metrics[hidden]) {grid-template-rows:1fr}
.heading .body:has(.metrics[hidden]) .art {grid-row:1}
`;var De=new WeakMap,ae={action:"more-info"},$t={action:"none"},Oe=t=>t===!0||t==="true",vs=t=>["off","idle","standby","closed","unknown","unavailable"].includes(t),pn=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t);function Ir(t,e,n){if(e=String(e??""),!(t._value===e&&t._bold===n)){if(t._value=e,t._bold=n,!n){j(t,e);return}t.replaceChildren(...e.split(/\*\*(.+?)\*\*/g).map((i,r)=>{if(!(r%2))return document.createTextNode(i);let a=v("strong");return a.textContent=i,a}))}}function he(t,e,n,i,r){let a=i?.tap_action??r;t.disabled=(!a||a.action==="none")&&!i?.hold_action&&!i?.double_tap_action,Q(t,e.hass,e.root.host,n,{...i,tap_action:a||$t})}function Re(t){let e=t.sub_button||{},n=t.sub_buttons??(Array.isArray(e)?e:[...e.main||[],...e.bottom||[]]);return Array.isArray(n)?n.flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).map((r,a)=>{let o=typeof r=="string"?{entity:r}:r;if(!o||typeof o!="object")return null;let s=t.sub_button_styles?.[o.css_class]??t.sub_button_styles?.[a+1];return{...o,...s,entity:o.entity||t.entity,index:a+1}}).filter(Boolean):[]}function Yt(t,e){return String(t?.css_class||"").split(/\s+/).includes(e)}var mn={temperature_entity:"room-temperature",humidity_entity:"room-humidity"},ws=Object.keys(mn);function fn(t){return ws.find(e=>Yt(t,mn[e]))}function si(t,e){return Object.hasOwn(t,e)?t[e]||void 0:Re(t).find(n=>Yt(n,mn[e]))?.entity}function _s(t,e){let n=Re(t),i=n.filter(u=>_t(e,u.visibility??u.conditions,u.entity)),r=t.room_mode==="illustrated"||!t.room_mode&&!!(t.illustration||t.image);function a(u){let f=mn[u],m=i.find(g=>Yt(g,f));if(!m&&n.some(g=>Yt(g,f)))return null;let b=Object.hasOwn(t,u)?t[u]:m?.entity;return b&&m?.show_state!==!1?{...m,entity:b,label:"",cls:f}:null}let o=a("temperature_entity"),s=r?null:a("humidity_entity"),l=Object.hasOwn(t,"temperature_entity")||n.some(u=>Yt(u,"room-temperature")),c=(t.state!=null||t.entity&&(t.show_state??!l))&&t.show_state!==!1?{...t,label:"",cls:"state",icon:null}:null;return{illustrated:r,metrics:c?[c]:[o,s].filter(Boolean),buttons:i.filter(u=>!fn(u))}}function ks(t,e){let n=t.primary_enabled==null||Oe(t.primary_enabled),i=[];if(n&&t.show_state!==!1&&(t.entity||t.state!=null||t.statistics)){let r=t.name??e.states[t.entity]?.attributes.friendly_name,a=t.show_name!==!1&&(t.variant==="strip"||t.variant==="heading"&&!t.title||t.title&&t.title!==r);i.push({...t,label:a?r:"",icon:t.metric_icon,primary:!0,slot:1,tap_action:t.value_tap_action})}for(let[r,a]of(Array.isArray(t.information)?t.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||Oe(a.enabled))&&_t(e,a.visibility,a.entity)&&i.push({...a,label:a.name,slot:r+2}),i.filter(o=>!o.primary).length===2)break;return i}function Fr(t,e){let n=t.states[e.entity],i=n?.attributes||{},r=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,a=e.state??(r&&(i.media_title||i.app_name)||bt(t,e.entity)),o=[r&&(i.media_artist||i.media_series_title),i.source,Tt(t,e.secondary,e.entity).text],s=new Set([String(a).trim().toLowerCase()]),l=o.flatMap(d=>d?String(d).split("·"):[]).map(d=>d.trim()).filter(d=>{let c=d.toLowerCase();return!d||s.has(c)?!1:(s.add(c),!0)}).join(" · ");return{active:!!r,title:a,detail:l}}function li(t,e,n,i){let r=e.states[n],a=JSON.stringify([n,i.icon,i.image,i.illustration,e.themes?.darkMode,r?.attributes?.icon,r?.attributes?.entity_picture]);a!==t._artKey&&(t._artKey=a,t.replaceChildren(Mt(e,n,i))),t.firstChild?.localName==="ha-state-icon"&&(t.firstChild.hass=e,t.firstChild.stateObj=r)}function Ss(t){let e=v("style");e.textContent=Pr;let n=v("ha-card"),i=v("button","surface",n),r=v("div","body",n),a=v("div","header",r),o=v("div","glyph",a),s=v("div","name",a),l=v("div","metrics",r),d=v("button","detail",r),c=v("div","art",r),u=v("div","art-inner",c),f=v("button","art-trigger",c),m=v("div","badges",a),b=v("div","alert",r),g=v("div","footer",n),h=v("div","commands",g),y=v("div","native",g),_=v("div","progress",n),k=v("span","elapsed",_),A=v("progress","",_),L=v("span","total",_),C={root:t,card:n,surface:i,body:r,header:a,glyph:o,name:s,metrics:l,detail:d,artwork:c,artInner:u,artButton:f,badges:m,alert:b,footer:g,commands:h,native:y,progress:_,elapsed:k,bar:A,total:L,rows:new Map,subs:new Map};return t.replaceChildren(e,n),De.set(t,C),C}function Dr(t,e,n,i){let r=De.get(t);(!r||r.card.parentNode!==t)&&(hn(t),r=Ss(t)),r.config=e,r.hass=n;let a=r.card;a.className=i,a.classList.toggle("multiline",!!e.multiline),a.classList.toggle("no-hover",e.hover===!1||e.room_hover===!1),a.style.setProperty("--accent",$(e.color));let o=$(e.border_color,"");a.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";Oe(e.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),a.style.setProperty("--base-background",s||"var(--surface)"),a.style.backgroundColor="var(--base-background)";let l=dt(e),d=at(n,e,l);return r.alert.replaceChildren(...d?[d]:[]),r.badges.classList.toggle("with-alert",!!d),vt(a,n,e,l),he(r.surface,r,e.entity,e,pn(e.entity)?ae:$t),r.surface.setAttribute("aria-label",e.title||e.name||n.states[e.entity]?.attributes.friendly_name||e.entity||"Signature"),r}function Or(t,e,n){let{config:i,hass:r}=t;j(t.name,e),t.glyph.hidden=!n,n&&(li(t.glyph,r,i.entity,{icon:i.icon}),Et(t.glyph,i,r,i.entity)),t.header.hidden=!e&&!n&&t.badges.hidden}function Rr(t,e,n){let{hass:i,config:r}=t;if(n){li(t.artInner,i,r.entity,e);let s=t.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}t.artwork.hidden=!n,t.body.classList.toggle("has-art",!!n);let a=O(e?.illustration?.width_ratio);t.card.style.setProperty("--art-ratio",a>0&&a<=1?a:1);let o=n?t.body:t.header;return t.badges.parentNode!==o&&o.append(t.badges),!!n}function As(t){let e=v("div","metric"),n=v("div","label",e),i=v("button","value",e),r=v("span","metric-icon",i),a=t.cls==="room-temperature"?v("span","temperature-reading",i):i,o=v("span","number",a),s=v("span","unit",a),l=v("button","detail",e),d=v("div","inline-commands",e);return{el:e,label:n,value:i,glyph:r,number:o,unit:s,detail:l,inline:d}}function Cs(t,e){let n=String(t??"").trim();if(e)return{value:n,unit:e};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function jr(t,e,n){let i=Math.max(0,Math.min(6,Math.trunc(O(e.decimals)??2)));return{value:n===null?"—":new Intl.NumberFormat(t.locale?.language||t.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(n),unit:n===null?"":e.unit||""}}function fe(t,e,n,i){let{hass:r}=e,a;n.statistics?a=jr(r,n.statistics,oi(me(n.statistics),i)):a=n.state!=null?Cs(n.state,n.unit):Nt(r,n.entity,n.attribute,n.precision);let o=n.unit??a.unit,s=o;if(n.cls==="room-temperature"){let c=a.text??n.state;o&&(s=typeof c=="string"&&c.startsWith(a.value)&&c.endsWith(o)?c.slice(a.value.length):" "+o),t.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(a.value))}j(t.number,a.value),j(t.unit,s),t.unit.hidden=!s;let l=n.tap_action??(pn(n.entity)?ae:$t);he(t.value,e,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(pn(n.entity)?ae:$t)},l),t.value.setAttribute("aria-label",[n.label,a.value,o].filter(Boolean).join(" "));let d=Tt(r,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let c=jr(r,n.secondary_statistics,oi(me(n.secondary_statistics),t.secondaryValid?i:null));d.text=[c.value,c.unit].filter(Boolean).join(" ")}Ir(t.detail,d.text,e.config.secondary_bold),t.detail.hidden=!d.text,he(t.detail,e,d.entity||n.entity,{},d.entity?ae:l),n.index?(t.value.dataset.pinIndex=n.index,t.detail.dataset.pinIndex=n.index):(delete t.value.dataset.pinIndex,delete t.detail.dataset.pinIndex)}function ci(t,e,n){let{hass:i}=e;if(t.el.className="metric "+(n.cls||""),j(t.label,n.label),t.label.hidden=!n.label,t.glyph.hidden=!n.icon,n.icon&&(t.glyph._icon!==n.icon&&(t.glyph._icon=n.icon,t.glyph.replaceChildren(nt(n.icon))),Et(t.glyph,{...n,show_background:!1},i,n.entity)),t.item=n,!n.statistics){t.request=null,fe(t,e,n,null);return}let r=me(n.statistics),a=me(n.secondary_statistics);if(!r){t.request=null,fe(t,e,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...r.ids,...a?.ids||[]])];t.secondaryValid=!!a&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=t.secondaryValid?s:r.ids,d=Date.now(),c;try{c=kt(d,o)}catch{t.request=null,fe(t,e,n,null);return}let u=JSON.stringify([i.user?.id,o,c,l]),f=i.connection||i;if((t.statisticsKey!==u||t.connection!==f)&&(t.statisticsKey=u,t.connection=f,t.changes=null),document.hidden){fe(t,e,n,t.changes);return}let m=un(i,l,o,d);t.request!==m&&(t.request=m,m.then(b=>{if(!(t.request!==m||!t.el.isConnected||De.get(e.root)!==e)){if(kt(Date.now(),o)!==c){ci(t,e,t.item);return}t.changes=b,fe(t,e,t.item,b)}})),fe(t,e,n,t.changes)}function zs(t){let e=[...t.rows.values()].some(n=>me(n.item?.statistics));e!==!!t.refreshStatistics&&(e?(t.refreshStatistics=()=>{if(clearTimeout(t.statisticsTimer),!document.hidden){for(let n of t.rows.values())n.item.statistics&&ci(n,t,n.item);t.statisticsTimer=setTimeout(t.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",t.refreshStatistics),document.hidden||(t.statisticsTimer=setTimeout(t.refreshStatistics,6e4-Date.now()%6e4+10))):Wr(t))}function Wr(t){clearTimeout(t.statisticsTimer),t.refreshStatistics&&document.removeEventListener("visibilitychange",t.refreshStatistics),t.refreshStatistics=null}function qr(t,e,n){t.children[n]!==e&&t.insertBefore(e,t.children[n]||null)}function Br(t,e){let n=new Set;e.forEach((i,r)=>{let a=i.slot??i.cls??r;n.add(a);let o=t.rows.get(a);o||t.rows.set(a,o=As(i)),qr(t.metrics,o.el,r),ci(o,t,i)});for(let[i,r]of t.rows)n.has(i)||(r.request=null,r.el.remove(),t.rows.delete(i));zs(t),t.metrics.hidden=e.length===0}function Es(t,e){let n=e.sub_button_type==="select"||e.type==="select";if(n)return{...Ot(t.root.host),selector:n};let i=v("button","sub"),r=v("span","glyph",i),a=v("span","caption",i);return{el:i,glyph:r,caption:a,selector:!1}}function Ms(t,e,n){let{hass:i}=e,r=t.el,a=i.states[n.entity],o=n.name??a?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(t.item=n,r.dataset.classes=n.css_class||"",r.dataset.pinIndex=n.index,r.setAttribute("aria-label",o||"Commande"),r.title=o,t.selector){t.update(i,n.entity,o,s,n),r.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!a&&!vs(a.state):Oe(n.active),d=n.type==="badge"||Yt(n,"room-status"),c=n.type==="switch"?"switch":"button";r.className=["sub",n.type||"",l?"active":""].join(" "),r.classList.toggle("flat",n.show_background===!1),r.setAttribute("role",c),c==="switch"?r.setAttribute("aria-checked",String(l)):r.removeAttribute("aria-checked");let u=[];!d&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&u.push(o),!d&&(n.show_state||n.show_attribute||n.attribute)&&u.push(bt(i,n.entity,n.attribute)),j(t.caption,u.join(" ")),t.caption.hidden=!u.length,t.glyph.hidden=n.show_icon===!1,li(t.glyph,i,n.entity,{icon:n.icon});let f=e.config.room_auto_colors!==!1&&l&&a?.attributes?.rgb_color,m=Array.isArray(f)&&f.length===3&&f.every(Number.isFinite)?"rgb("+f.join(",")+")":void 0,b=n.color||m||(l?e.config.color:"var(--secondary-text-color)");r.style.setProperty("--accent",$(b)),Et(t.glyph,{...n,color:b,show_background:!d&&n.show_background!==!1},i,n.entity);let g=$(n.icon_outline_color,"");t.glyph.style.webkitTextStroke=g?"1.5px "+g:"";let h=c==="switch"?{action:"toggle"}:pn(n.entity)?ae:$t;he(r,e,n.entity,n,h),s&&(r.disabled=!0),r.dataset.disabled=String(s),s&&Q(r,i,e.root.host,n.entity,{tap_action:$t,hold_action:$t,double_tap_action:$t})}function Vr(t,e,n){let i=new Set,r=new Map;for(let a of e){let o=n(a,r);if(!o)continue;let s=a.index;i.add(s);let l=t.subs.get(s),d=a.sub_button_type==="select"||a.type==="select";(!l||l.selector!==d)&&(l?.el.remove(),l=Es(t,a),t.subs.set(s,l));let c=r.get(o)||0;qr(o,l.el,c),Ms(l,t,a),r.set(o,c+1)}for(let[a,o]of t.subs)i.has(a)||(o.el.remove(),t.subs.delete(a));return t.commands.hidden=!r.get(t.commands),t.badges.hidden=!r.get(t.badges),r}function Hr(t,e){let n=t.config,i=e?JSON.stringify([n.entity,n.hide]):"";t.controlKey!==i&&(t.nativeControls?.dispose(),t.nativeControls=null,t.native.replaceChildren(),t.controlKey=i,e&&(t.nativeControls=Qe(t.native,{entity:n.entity,controls:"media",hide:n.hide},t.root.host))),t.nativeControls?.update(t.hass),e||(t.native.hidden=!0)}function di(t,e){let n=t.config,r=e&&n.media_layout==="aligned"&&n.media_progress===!0&&Fr(t.hass,n).active?sn(t.hass.states[n.entity]):null,a=r?.duration!=null?r:null,o=e?null:O(n.progress?.value);t.progress.hidden=!a&&o===null,t.elapsed.hidden=t.total.hidden=!a,a?(j(t.elapsed,Ht(a.position)),j(t.total,Ht(a.duration)),t.bar.max=Math.max(1,a.duration),t.bar.value=a.position,t.bar.setAttribute("aria-label",Ht(a.position)+" / "+Ht(a.duration))):o!==null&&(t.bar.max=100,t.bar.value=Math.max(0,Math.min(100,o)),t.bar.setAttribute("aria-label",t.bar.value+" %")),t.bar.style.accentColor=$(n.progress?.color,"var(--accent)"),a?.ticking&&!t.tick?t.tick=setInterval(()=>{t.root.host.isConnected?di(t,!0):(clearInterval(t.tick),t.tick=null)},1e3):!a?.ticking&&t.tick&&(clearInterval(t.tick),t.tick=null)}function Ur(t,e,n){let i=Dr(t,e,n,"room"),r=_s(e,n),a=Math.max(1,Math.min(6,Math.round(O(e.room_control_columns)??4)));i.card.style.setProperty("--columns",a),i.card.classList.toggle("illustrated",r.illustrated),i.card.classList.toggle("state-value",Oe(e.room_state_as_value)),Rr(i,e,r.illustrated&&!!(e.illustration||e.image)),i.artButton.hidden=!0;let o=$(e.icon_border_color,"");i.artInner.style.boxShadow=o?"inset 0 0 0 2px "+o:"",Br(i,r.metrics);let s=Tt(n,e.secondary,e.entity);Ir(i.detail,s.text,e.secondary_bold),i.detail.hidden=!s.text,he(i.detail,i,s.entity,{},s.entity?ae:$t);let l=e.room_measures_position==="header"&&!r.illustrated&&!s.text&&!r.metrics.some(f=>f.cls==="state");i.metrics.classList.toggle("in-header",l),i.header.classList.toggle("with-metrics",l);let d=Vr(i,r.buttons,f=>f.type==="badge"||Yt(f,"room-status")?i.badges:i.commands),c=Math.ceil((d.get(i.commands)||0)/a);i.commands.classList.toggle("multi-row",c>1);let u=Math.max(0,c-(l?2:1))*48;i.card.style.minHeight=r.illustrated?"calc(max(148px,var(--art) + 68px) + "+u+"px)":(s.text?180:156)+u+"px",i.footer.classList.toggle("divider",e.room_show_divider!==!1),i.footer.hidden=i.commands.hidden,Or(i,e.name??n.states[e.entity]?.attributes.friendly_name??"",!r.illustrated&&e.show_icon!==!1),Hr(i,!1),di(i,!1)}function $r(t,e,n){let i=Dr(t,e,n,"panel"),r=e.entity?.startsWith("media_player."),a=!r&&["heading","strip"].includes(e.variant)?e.variant:"classic";i.card.classList.add(a),i.card.style.minHeight="",i.card.classList.toggle("media",!!r),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=e,s;if(r){let m=["expanded","aligned"].includes(e.media_layout)?e.media_layout:"classic";i.card.classList.add(m);let b=Fr(n,e),g=n.states[e.entity]?.attributes.entity_picture,h=m==="classic"||b.active;h?m==="expanded"&&(o={...e,illustration:{...typeof e.illustration=="object"?e.illustration:{image:e.illustration||e.image},media_artwork:!0}}):o={...e,icon:"mdi:speaker",illustration:{...typeof e.illustration=="object"?e.illustration:{image:e.illustration||e.image},media_artwork:!1}};let y=h&&o.illustration?.media_artwork===!0&&typeof g=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(g)&&!/[\x00-\x1f\x7f]/.test(g)?g:"";i.card.classList.toggle("art-tint",!!y),i.card.style.setProperty("--media-image",y?"url("+JSON.stringify(y)+")":"none"),s=[{entity:e.entity,state:b.title,secondary:b.detail,tap_action:e.value_tap_action,slot:1}]}else s=ks(e,n);let l=!!(o.illustration||o.image);Rr(i,o,a!=="strip"&&l),i.artButton.hidden=!0,Br(i,s);let d=Re(e).filter(m=>_t(n,m.visibility??m.conditions,m.entity)),c=r&&d.find(m=>Yt(m,"signature-media-open"));c&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=c.index,i.artButton.setAttribute("aria-label",c.name||"Détails"),he(i.artButton,i,c.entity,c,ae)):delete i.artButton.dataset.pinIndex,Vr(i,d,(m,b)=>m===c&&!i.artwork.hidden?null:m.type==="badge"?i.badges:a==="strip"&&m.column?i.rows.get(Number(m.column))?.inline:(b.get(i.commands)||0)<3?i.commands:null);let u=e.show_name!==!1?e.name??n.states[e.entity]?.attributes.friendly_name:"",f=a==="classic"||a==="heading"&&!s.some(m=>m.primary);Or(i,e.title||(f?u:""),!1),Hr(i,r),di(i,r),i.footer.hidden=i.commands.hidden&&i.native.hidden}function hn(t){let e=De.get(t);if(e){De.delete(t),Wr(e);for(let n of e.rows.values())n.request=null;clearInterval(e.tick),e.nativeControls?.dispose()}}var Kr=new WeakMap;function Qt(t,e){Kr.set(t,e),JSON.stringify(t.data)!==JSON.stringify(e)&&(t.data=structuredClone(e))}function ge(t){return Kr.get(t)??{}}var Zr={path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_mode:["Disposition","Arrangement"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],footer_width:["Largeur de la barre (px)","Bar width (px)"],footer_bottom_offset:["Marge inférieure (px)","Bottom offset (px)"],mobile_margin:["Marge mobile (px)","Mobile margin (px)"],mode:["Mode éclairage","Light mode"],role:["Vue arrosage","Irrigation view"],calendar:["Calendrier","Calendar"],stations:["Stations","Stations"],popup:["Popup associée","Linked popup"],logging_entity:["Entité de journalisation","Logging entity"],logging_attribute:["Attribut du journal","Logging attribute"],zone:["Sous-titre de la zone","Zone subtitle"],tile_layout:["Format de la tuile","Tile layout"],conductivity_entity:["Conductivité du sol (EC)","Soil conductivity (EC)"],station_entity:["Interrupteur de la station OpenSprinkler","OpenSprinkler station switch"],running_entity:["Arrosage en cours","Watering in progress"],duration_entity:["Durée du programme","Program duration"],offset_entity:["Décalage du départ","Start offset"],start_mode_entity:["Type de départ","Start mode"],program_entity:["Activation du programme","Program enabled"],restriction_entity:["Restriction","Restriction"],day_entities:["Jours du programme (lun. à dim.)","Program days (Mon–Sun)"],weather_entity:["Adaptation à la météo","Weather adjustment"],supplement_entity:["Arrosage complémentaire","Supplemental watering"],threshold_entity:["Seuil d’humidité","Moisture threshold"],selected:["Sélection","Selected"],palette:["Palette","Palette"],lights:["Lumières","Lights"],scenes:["Scènes","Scenes"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},Jr=(t,e,n)=>[t,e,n],oe=(...t)=>t.map(e=>Array.isArray(e)?Jr(...e):Jr(e,e,e)),Gr={tile_layout:oe(["compact","Compact","Compact"],["square","Carré","Square"]),room_mode:oe(["classic","Classique","Classic"],["illustrated","Illustrée","Illustrated"]),media_layout:oe(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:oe(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"],["popup","Groupe de lumières","Light group"]),role:oe(["zone","Zone avec popup","Zone with dialog"],["next","Prochain départ","Next start"],["history","Historique","History"],["empty","État du calendrier","Calendar status"],["weekdays","Jours de la semaine","Weekdays"])},ui={zoneData:["zone","conductivity_entity","calendar","stations","logging_entity","logging_attribute"],zoneSchedule:["station_entity","running_entity","weather_entity","program_entity","duration_entity","offset_entity","start_mode_entity","restriction_entity","day_entities","supplement_entity","threshold_entity"]};function Xr(t,e){switch(t){case"room":return["room_mode","room_control_columns"];case"panel":return e.entity?.startsWith("media_player.")?e.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",oe(["classic","Classique","Classic"],["heading","Titre","Heading"],["strip","Bandeau","Strip"])],"information"];case"header":return[["variant",oe(["page","Page","Page"],["section","Section","Section"])]];case"navigation":return["footer_width","footer_bottom_offset","mobile_margin"];case"irrigation":return["weekdays","zone"].includes(e.role)?["role"]:["role","calendar","stations","popup","logging_entity","logging_attribute"];case"hue":return["mode",...e.mode==="popup"?["lights","scenes"]:e.mode==="scene"?["palette","selected"]:[]];default:return[]}}function be(t){if(typeof t!="string"||!/^[0-9]*$/.test(t))throw new Error("Invalid numeric PIN");let e=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(t,o=>o.charCodeAt(0)),r=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(r/2**(8*o))&255);let a=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let h=0;h<16;h++){let y=o+h*4;s[h]=i[y]<<24|i[y+1]<<16|i[y+2]<<8|i[y+3]}for(let h=16;h<64;h++){let y=s[h-15],_=s[h-2],k=a(y,7)^a(y,18)^y>>>3,A=a(_,17)^a(_,19)^_>>>10;s[h]=s[h-16]+k+s[h-7]+A>>>0}let[l,d,c,u,f,m,b,g]=n;for(let h=0;h<64;h++){let y=a(f,6)^a(f,11)^a(f,25),_=f&m^~f&b,k=g+y+_+e[h]+s[h]>>>0,A=a(l,2)^a(l,13)^a(l,22),L=l&d^l&c^d&c,C=A+L>>>0;g=b,b=m,m=f,f=u+k>>>0,u=c,c=d,d=l,l=k+C>>>0}[l,d,c,u,f,m,b,g].forEach((h,y)=>{n[y]=n[y]+h>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var Ls={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function Ns(t,e){let n={...t&&typeof t=="object"?t:{},...e};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=be(String(n.code))),delete n.code,delete n.new_code,n}function Yr(t,e){let n=new Map(t.map(i=>[i.value,i]));for(let i of e)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var Qr=t=>Array.isArray(t)?t.map(String):[],pi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(e){this._input&&this._value?.code_hash!==e?.code_hash&&(this._input.value=""),this._value=e,this._render()}set cardConfig(e){this._cardConfig=e,this._render()}set hass(e){this._hass=e,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let e=document.createElement("ha-form");e.computeLabel=d=>d.label,e.addEventListener("value-changed",d=>{if(d.stopPropagation(),d.target!==e)return;let c={},u=ge(e);for(let f of e.schema){let m=f.name,b=d.detail.value[m]??(f.selector.select?.multiple?[]:u[m]);JSON.stringify(b)!==JSON.stringify(u[m])&&(c[m]=b)}Object.keys(c).length&&this._emit(c)}),this._form=e;let n=document.createElement("label"),i=document.createElement("span"),r=document.createElement("input");r.type="password",r.autocomplete="new-password",r.inputMode="numeric",r.addEventListener("input",()=>this._updateCode()),n.append(i,r);let a=document.createElement("button");a.type="button",a.addEventListener("click",()=>{if(!/^[0-9]+$/.test(r.value))return;let d=be(r.value);r.value="",this._emit({code_hash:d})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,a,o);let l=document.createElement("style");l.textContent=":host{display:block}div{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end}div[hidden]{display:none}label{display:grid;gap:4px}input,button{box-sizing:border-box;min-height:44px;border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;color:var(--primary-text-color);background:var(--secondary-background-color);font:inherit}input{width:100%}button{cursor:pointer}button:disabled{opacity:.55}span[role=status]{grid-column:1/-1;color:var(--secondary-text-color);font-size:.875em}",this.shadowRoot.append(l,e,s),Object.assign(this,{_controls:s,_input:r,_inputLabel:i,_save:a,_status:o})}_emit(e){this._value=Ns(this._value,e),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let e=this._hass,n=e.user?.id;if(this._connection===e.connection&&this._user===n&&this._admin===e.user?.is_admin||(this._connection=e.connection,this._user=n,this._admin=e.user?.is_admin,this._users=[],!this._admin||!e.callWS))return;let i=e.connection;e.callWS({type:"config/auth/list"}).then(r=>{this._connection!==i||this._user!==n||!this._admin||(this._users=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{})}_updateCode(){let e=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=e?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:e?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let e=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",r=this._words=Ls[i],a=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:r.enabled,selector:{boolean:{}}}],s={enabled:a};if(a){this._loadUsers();let d=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:r.scope,selector:{select:{options:[{value:"card",label:r.card},{value:"sub_buttons",label:r.buttons}]}}}),s.scope=d,d==="sub_buttons"){let f=this._cardConfig||{},m=f.sub_buttons??f.items??f.sub_button,g=(Array.isArray(m)?m:[...m?.main||[],...m?.bottom||[]]).flatMap(h=>h?.buttons??h?.group??[h]).map((h,y)=>{let _=typeof h=="string"?h:h?.entity,k=h?.name||this._hass.states?.[_]?.attributes?.friendly_name||_||r.button;return{value:String(y+1),label:y+1+" · "+k}});s.sub_buttons=Qr(n.sub_buttons),o.push({name:"sub_buttons",label:r.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:Yr(g,s.sub_buttons)}}})}let c=this._hass.user,u=this._users?.length?this._users:c?.id?[{value:c.id,label:c.name||c.id}]:[];s.users=Qr(n.users),o.push({name:"users",label:r.users,selector:{select:{multiple:!0,custom_value:!0,options:Yr(u,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,e.schema=o),Qt(e,s),e.hass=this._hass,this._controls.hidden=!a,a||(this._input.value=""),this._inputLabel.textContent=r.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",pi);var Ts={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},hi=(t,e)=>JSON.stringify(t)===JSON.stringify(e);function xt(t,e,n){return{name:t,label:e,selector:n}}var ta=t=>({select:{options:t}}),ea={ui_action:{default_action:"none"}},mi=t=>({number:{min:t,max:86400,mode:"box",unit_of_measurement:"s"}});function aa(t,e,n){let i=new Map(e.map(r=>[r.value,r]));for(let r of Array.isArray(n)?n:[])i.has(r)||i.set(r,{value:r,label:r});return xt("users",t.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function Ps(t,e,n){let i=[xt("enabled",e.rule_enabled,{boolean:{}}),xt("name",e.name,{text:{}}),aa(e,n,t.users),xt("trigger",e.trigger,ta(["template","event","idle"].map(r=>({value:r,label:e[r]}))))];return t.trigger==="template"&&i.push(xt("template",e.template,{template:{}}),xt("on_change",e.on_change,{boolean:{}}),xt("fire_on_load",e.fire_on_load,{boolean:{}})),t.trigger==="event"&&i.push(xt("event_type",e.event_type,{text:{}}),xt("event_data",e.event_data,{object:{}})),t.trigger==="idle"&&i.push(xt("seconds",e.seconds,mi(1))),i.push(xt("action",e.action,ea),xt("delay",e.delay,mi(0)),xt("return_after",e.return_after,mi(0))),t.trigger==="template"&&i.push(xt("return_on_false",e.return_on_false,{boolean:{}})),(Number(t.return_after)>0||t.return_on_false||t.return_action||t.return_mode==="action")&&(i.push(xt("return_mode",e.return_mode,ta([{value:"previous",label:e.previous},{value:"action",label:e.custom}]))),oa(t)==="action"&&i.push(xt("return_action",e.return_action,ea))),i}function oa(t){return t.return_mode==="previous"?"previous":t.return_mode==="action"||t.return_action?"action":"previous"}function na(t,e,n,i){hi(t.schema,n)||(t.schema=n);let r={};for(let{name:a}of n)i[a]!==void 0&&(r[a]=i[a]);Qt(t,r),t.hass=e}function ia(t){let e=document.createElement("ha-form");return e.computeLabel=n=>n.label,e.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==e||!n.detail?.value)return;let i={},r=ge(e);for(let{name:a}of e.schema){let o=n.detail.value[a];hi(o,r[a])||(i[a]=o)}Object.keys(i).length&&t(i)}),e}function ra(t,e){let n={...t};for(let[i,r]of Object.entries(e))r===void 0||r===""||r===null?delete n[i]:n[i]=r;return n}var fi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(e){this._value=e,this._render()}set hass(e){this._hass=e,this._render()}connectedCallback(){this._render()}_emit(e){hi(this._value,e)||(this._value=e,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:e},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(e){this._emit({...this._value,rules:e})}_build(){let e=document.createElement("style");e.textContent=":host{display:block}details{margin:8px 0;padding:8px;border:1px solid var(--divider-color,#888);border-radius:8px}summary{cursor:pointer;min-height:32px;line-height:32px}button{cursor:pointer;font:inherit;color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;min-height:40px}button:disabled{opacity:.5}.actions{display:flex;flex-wrap:wrap;gap:4px;margin-block:8px}",this._global=ia(n=>this._emit(ra(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(e,this._global,this._list,this._add)}_createRow(){let e=document.createElement("details"),n=document.createElement("summary"),i={row:e,summary:n};i.form=ia(a=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=ra(o[s],a),this._updateRules(o))});let r=document.createElement("div");r.className="actions";for(let a of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let d=l+(a==="up"?-1:1);a==="remove"?s.splice(l,1):d>=0&&d<s.length&&([s[l],s[d]]=[s[d],s[l]]),this._updateRules(s),a!=="remove"&&(i.row.open=!1,this._rows[d].row.open=!0,this._rows[d].summary.focus())}),r.append(o),i[a]=o}e.append(n,i.form,r),this._list.append(e),this._rows.push(i)}_loadAccounts(){let{user:e,connection:n,callWS:i}=this._hass;this._identity===e?.id&&this._admin===e?.is_admin&&this._connection===n||(Object.assign(this,{_identity:e?.id,_admin:e?.is_admin,_connection:n}),this._accounts=e?.id?[{value:e.id,label:e.name||e.id}]:[],!(!e?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(r=>{this._identity!==e.id||this._connection!==n||!this._admin||(this._accounts=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let e=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=Ts[e],i=!!this._value&&this._value.enabled!==!1,r=[xt("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),r.push(aa(n,this._accounts,this._value.users))),na(this._global,this._hass,r,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let a=this._rules();for(;this._rows.length<a.length;)this._createRow();for(;this._rows.length>a.length;)this._rows.pop().row.remove();a.forEach((o,s)=>{let l=o||{},d=this._rows[s];d.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let c of["up","down","remove"])d[c].textContent=n[c];d.up.disabled=s===0,d.down.disabled=s===a.length-1,na(d.form,this._hass,Ps(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:oa(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",fi);var sa=(t,e)=>t===e||JSON.stringify(t)===JSON.stringify(e),gn=t=>!!(t&&typeof t=="object"&&!Array.isArray(t)),bn=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t),js=(t,e)=>Object.hasOwn(t??{},e),gi=t=>t==null||t==="",yi={text:{}},ve={entity:{}},Is={entity:{multiple:!0}},se={boolean:{}},bi={ui_action:{}},Ct=(t,e,n=1)=>({number:{mode:"box",...t==null?{}:{min:t},...e==null?{}:{max:e},step:n}}),ye=(t,e=!1)=>({choices:t,multiple:e}),W=(t,e,n,i=yi,r={})=>({name:t,fr:e,en:n,selector:i,...r}),xi=[["apparent_temperature","Ressenti","Feels like"],["humidity","Humidité","Humidity"],["pressure","Pression","Pressure"],["wind_speed","Vent","Wind speed"],["wind_gust_speed","Rafales","Wind gusts"],["wind_bearing","Direction du vent","Wind direction"],["precipitation","Précipitations","Precipitation"],["uv_index","Indice UV","UV index"]],Fs=new Set(xi.map(([t])=>t));function Kt(t,e,n,i,r){return{id:t,fr:e,en:n,scope:i,fields:r}}var xe=[],Ds=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],Os=[W("enabled","Afficher cet emplacement","Show this slot",se,{kind:"slot_enabled"}),W("name","Nom","Name"),W("icon","Icône","Icon",{icon:{}}),W("color","Couleur","Color"),W("primary_entity","Entité principale","Primary entity",ve,{key:"primary",kind:"entity_src"}),W("primary_text","Valeur principale en texte ou modèle","Primary text or template",yi,{key:"primary",kind:"text_src"}),W("primary_unit","Unité principale","Primary unit"),W("primary_precision","Décimales de la valeur principale","Primary decimals",Ct(0,6)),W("secondary_entity","Entité secondaire","Secondary entity",ve,{key:"secondary",kind:"entity_src"}),W("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",yi,{key:"secondary",kind:"text_src"}),W("secondary_unit","Unité secondaire","Secondary unit"),W("secondary_precision","Décimales de la valeur secondaire","Secondary decimals",Ct(0,6)),W("flow_entity","Entité contrôlant les flèches","Entity controlling arrows",ve),W("flow_unit","Unité du flux","Flow unit"),W("invert_flow","Inverser le sens du flux","Reverse flow direction",se,{fallback:!1}),W("animate","Animer les flèches","Animate arrows",se,{fallback:!0}),W("tap_action","Appui sur le bloc","Slot tap action",bi),W("primary_tap_action","Appui sur la valeur principale","Primary tap action",bi),W("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",bi)],Rs=[["imports","Import depuis le réseau","Grid imports"],["solar","Production solaire","Solar generation"],["discharges","Décharge des batteries","Battery discharge"],["charges","Charge des batteries","Battery charging"],["exports","Injection vers le réseau","Grid exports"]];function Ws(t){switch(t){case"flow":return[Kt("main","","",xe,[W("height","Hauteur à trois rangées (px)","Three-row height (px)",Ct(280,600)),W("deadband","Seuil minimal d’animation","Animation deadband",Ct(0,null,"any"))]),...Ds.map(([e,n],i)=>Kt("slot"+(i+1),i+1+" · "+e,i+1+" · "+n,["slots",String(i+1)],Os))];case"daily_history":return[Kt("main","","",xe,[W("days","Nombre de jours","Days",Ct(1,366)),W("visible_rows","Lignes visibles","Visible rows",Ct(1,366)),W("positive_only","Valeurs positives uniquement","Positive values only",se),W("value_label","Titre de la colonne","Value column title"),W("unit","Unité","Unit")])];case"energy_balance":return[Kt("main","","",xe,[...Rs.map(([e,n,i])=>W(e,n,i,Is)),W("unit","Unité des compteurs","Counter unit"),W("time_zone","Fuseau horaire","Time zone")]),...[["Réseau","Grid"],["Solaire","Solar"],["Batterie","Battery"]].map(([e,n],i)=>Kt("segment"+i,e,n,["segments",i],[W("name","Libellé","Label"),W("color","Couleur","Color")]))];case"weather":return[Kt("main","","",xe,[W("presentation","Présentation météo","Forecast display",ye([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),W("forecast_type","Période","Forecast type",ye([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),W("count","Nombre de prévisions","Number of forecasts",Ct(1,12)),W("precision","Décimales des prévisions","Forecast decimals",Ct(0,1)),W("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:e=>(e.presentation??"strip")==="strip"}),W("show_clock","Afficher l’heure et la date","Show clock and date",se,{fallback:!0,when:e=>(e.presentation??"strip")==="strip"}),W("show_current","Conditions actuelles","Current conditions",ye([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:e=>(e.presentation??"strip")!=="strip"}),W("show_details","Afficher le détail sélectionné","Show selected forecast detail",se,{fallback:!0,when:e=>(e.presentation??"strip")!=="strip"})]),Kt("metrics","Mesures actuelles","Current measurements",xe,[W("current_precision","Décimales de la température actuelle","Current temperature decimals",Ct(0,2)),W("metric_mode","Sélection des mesures","Metric selection",ye([["auto","Automatique","Automatic"],["list","Liste personnalisée","Custom list"]]),{key:"current_metrics",kind:"metric_mode"}),W("current_metrics","Mesures affichées","Visible measurements",ye(xi,!0),{when:e=>Array.isArray(e.current_metrics)})]),...[["temperature","Température","Temperature"],["condition","Conditions météo","Weather condition"],...xi].map(([e,n,i])=>Kt("local"+e,"Source locale · "+n,"Local source · "+i,["local",e],[W("entity","Entité","Entity",ve),W("attribute","Attribut","Attribute"),W("unit","Unité","Unit"),W("scale","Multiplicateur","Multiplier",Ct(null,null,"any")),W("precision","Décimales","Decimal places",Ct(0,2))]))];case"wind_rose":return[Kt("main","","",xe,[W("direction_entity","Autre entité de direction (facultatif)","Override direction entity (optional)",ve),W("speed_entity","Entité de vitesse du vent","Wind speed entity",ve),W("hours","Période initiale","Initial period",ye([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24}),W("show_period_buttons","Afficher les boutons de période","Show period buttons",se,{fallback:!0}),W("direction_offset","Correction de direction (°)","Direction offset (°)",Ct(null,null,"any")),W("calm_threshold","Seuil de calme","Calm threshold",Ct(0,null,"any"),{when:e=>!!e.speed_entity}),W("refresh_interval","Actualisation de l’historique (secondes)","History refresh (seconds)",Ct(60,null)),W("color","Couleur des secteurs","Sector color")])];default:return[]}}function wi(t,e){return e.reduce((n,i)=>n?.[i],t)}function la(t,e){let n=wi(t,e);return e[0]==="local"&&typeof n=="string"?{entity:n}:n??{}}function ca(t,e,n){if(!e.length)return n;let[i,...r]=e,a=ca(t?.[i],r,n),o=Array.isArray(t)||typeof i=="number"?[...Array.isArray(t)?t:[]]:{...t};return a===void 0&&!Array.isArray(o)?delete o[i]:o[i]=a,o}function qs(t,e,n){let i=t[e.key??e.name];switch(e.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return bn(i)?i:void 0;case"text_src":return bn(i)?void 0:i;case"metric_mode":return Array.isArray(i)?"list":"auto";case"numeric_choice":return String(i??e.fallback);default:return i??e.auto??e.fallback}}function da(t,e){let n={},i=la(t,e.scope);for(let r of e.fields){if(r.when&&!r.when(t))continue;let a=qs(i,r,wi(t,e.scope)!=null);a!==void 0&&(n[r.name]=a)}return n}function Bs(t,e,n){let i=wi(t,e.scope),r=da(t,e),a={...la(t,e.scope)},o=!1;for(let l of e.fields){if(l.when&&!l.when(t))continue;let d=l.key??l.name,c=n[l.name];if(sa(r[l.name],c)||!js(n,l.name)&&(l.fallback!==void 0||l.auto||["metric_mode","tri","slot_enabled"].includes(l.kind)))continue;let u=c;l.kind==="tri"?u=c==="yes"?!0:c==="no"?!1:void 0:l.kind==="metric_mode"?u=c==="list"?[]:void 0:l.kind==="numeric_choice"?u=gi(c)?void 0:Number(c):l.auto&&c===l.auto&&(u=void 0),l.kind==="entity_src"&&!bn(u)&&(u=void 0),!(l.kind==="text_src"&&gi(u)&&bn(a[d]))&&(d==="current_metrics"&&l.name==="current_metrics"&&Array.isArray(c)&&(u=[...c,...(t.current_metrics??[]).filter(f=>!Fs.has(f)&&!c.includes(f))]),gi(u)?delete a[d]:a[d]=u,o=!0)}if(!o)return t;e.scope[0]==="local"&&!gn(i)&&Object.keys(a).every(l=>l==="entity")&&(a=a.entity),gn(a)&&!Object.keys(a).length&&(a=void 0);let s=ca(t,e.scope,a);return e.scope.length&&gn(s[e.scope[0]])&&!Object.keys(s[e.scope[0]]).length&&delete s[e.scope[0]],sa(t,s)?t:s}var Vs=":host { display:block } details { margin:6px 0; border:1px solid var(--divider-color); border-radius:12px; padding:0 12px } summary { min-height:42px; display:list-item; align-content:center; cursor:pointer; font:inherit } ha-form { display:block; margin:4px 0 10px } summary:focus-visible { outline:2px solid var(--primary-color) }";function Hs(t,e){let n=t.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,r,a])=>({value:i,label:e==="fr"?r:a}))}}),{name:t.name,label:t[e],selector:n}}var vi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(e){this._value=e,this.render()}get value(){return this._value}set hass(e){this._hass=e,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let e=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=St(this._value);if(this.layout!==n||this.language!==e){this.layout=n,this.language=e,this.groups=[];let i=document.createElement("style");i.textContent=Vs,this.shadowRoot.replaceChildren(i);for(let r of Ws(n))this.addSection(r)}for(let i of this.groups)this.refreshSection(i)}addSection(e){let n=this.shadowRoot,i={sec:e};if(e.id!=="main"){n=document.createElement("details");let r=document.createElement("summary");r.textContent=e[this.language],n.append(r),this.shadowRoot.append(n),n.addEventListener("toggle",()=>this.refreshSection(i)),i.details=n}i.parent=n,this.groups.push(i)}refreshSection(e){let{sec:n,parent:i,details:r}=e;if(r&&(r.hidden=this.layout==="weather"&&(this._value.presentation??"strip")==="strip",r.hidden||!r.open))return;if(!e.form){let d=document.createElement("ha-form");d.computeLabel=c=>c.label,d.addEventListener("value-changed",c=>{if(c.target!==d||(c.stopPropagation(),!gn(c.detail?.value)))return;let u=Bs(this._value,n,c.detail.value);u!==this._value&&(this._value=u,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:u},bubbles:!0,composed:!0})))}),i.append(d),e.form=d}let a=e.form,o=n.fields.filter(d=>!d.when||d.when(this._value)),s=o.map(d=>d.name).join("|");s!==e.schemaKey&&(a.schema=o.map(d=>Hs(d,this.language)),e.schemaKey=s);let l=da(this._value,n);a.hass=this._hass,Qt(a,l)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",vi);var ee=(t,e)=>t===e||JSON.stringify(t)===JSON.stringify(e),te=t=>t!==null&&typeof t=="object"&&!Array.isArray(t),qe=t=>typeof t=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(t),pa=["off","idle","standby","unknown","unavailable"],Us=[{condition:"state",state_not:pa}];function Si(t){return t?.length?ee(t,Us)?"active":ee(t,[{condition:"state",state:"on"}])?"on":ee(t,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function Ai(t){return Array.isArray(t.information)?"custom":t.secondary===!1?"none":t.secondary==null?"auto":"custom"}function Ci(t){if(Array.isArray(t.information))return t.information;let e=t.secondary;return e==null||e===!1?[]:[te(e)?e:qe(e)?{entity:e}:{text:e}]}function ma(t){return t.illustration!==void 0?"illustration":"image"}function zi(t,e){switch(e){case"alert_badge":return t.alert_manager!==!1&&t.alert_manager?.show_badge!==!1;case"image_url":{let n=t[ma(t)];return te(n)?n.image:n}case"secondary_text":return te(t.secondary)?t.secondary.text:qe(t.secondary)?void 0:t.secondary;case"secondary_entity":return qe(t.secondary)?t.secondary:t.secondary?.entity;case"path":return t.tap_action?.action==="navigate"?t.tap_action.navigation_path:t.path;case"temperature_entity":case"humidity_entity":return si(t,e);case"show_state":return t.show_state??(fn(t)?!0:void 0);case"room_mode":return t.room_mode??(t.illustration||t.image?"illustrated":"classic");case"variant":return t.variant??(St(t)==="header"?"page":"classic");case"media_layout":return t.media_layout??"classic";case"calendar":return t.calendar??(t.entity?.startsWith("calendar.")?t.entity:void 0);case"presentation":return t.presentation??"carousel";case"mode":return t.mode??"light";case"role":return t.role??"next";case"tile_layout":return t.tile_layout??"compact";case"secondary_attribute":return t.secondary?.attribute;case"activity_information_mode":return Ai(t);case"visibility_preset":return Si(t.visibility);case"square_mode":return t.controls==="measure"?"measure":"default";case"controls":return t.controls===!1?"none":["native",void 0].includes(t.controls)?"auto":t.controls;case"type":case"compact_mode":return t[e]??"default";case"value_style":return t[e]??"text";case"control":return t[e]??"auto";case"format":return t[e]??"state";default:return t[e]}}function It(t,e,n){n==null||n===""?delete t[e]:t[e]=n}function $s(t,e,n){if(ee(zi(t,e),n))return t;let i={...t};switch(e){case"calendar":!n&&t.entity?.startsWith("calendar.")&&delete i.entity,It(i,e,n);break;case"alert_badge":{n===!0&&t.alert_manager===!1?delete i.alert_manager:i.alert_manager={...te(t.alert_manager)?t.alert_manager:{},show_badge:n};break}case"image_url":{let r=ma(t);te(t[r])?(i[r]={...t[r]},It(i[r],"image",n)):It(i,r,n);break}case"path":t.tap_action?.action==="navigate"?(i.tap_action={...t.tap_action},It(i.tap_action,"navigation_path",n),Object.hasOwn(t,"path")&&It(i,"path",n)):It(i,"path",n);break;case"secondary_entity":case"secondary_attribute":case"secondary_text":{if(!te(t.secondary)&&e==="secondary_text"&&!qe(t.secondary))It(i,"secondary",n);else{let r=te(t.secondary)?{...t.secondary}:{};qe(t.secondary)?r.entity=t.secondary:t.secondary!=null&&!te(t.secondary)&&(r.text=t.secondary),It(r,e.slice(10),n),Object.keys(r).length?i.secondary=r:delete i.secondary}break}case"temperature_entity":case"humidity_entity":{n?i[e]=n:(delete i[e],si(i,e)&&(i[e]=null));break}case"square_mode":It(i,"controls",n==="measure"?"measure":void 0);break;case"activity_information_mode":{delete i.secondary,delete i.information,n==="custom"&&(i.information=Ci(t)),n==="none"&&(i.secondary=!1);break}case"visibility_preset":n==="always"?delete i.visibility:n==="active"?i.visibility=[{condition:"state",state_not:[...pa]}]:(n==="on"||n==="playing")&&(i.visibility=[{condition:"state",state:n}]);break;default:It(i,e,n)}return i}var we={...Zr,styles:["CSS personnalisé","Custom CSS"],presentation:["Présentation","Presentation"],entity:["Entité","Entity"],name:["Nom","Name"],icon:["Icône","Icon"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],secondary_attribute:["Attribut secondaire","Secondary attribute"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Bouton dans la tuile","Inline button"],activity_visibility:["Visibilité","Visibility"],activity_information:["Informations","Information"],activity_information_mode:["Informations affichées","Displayed information"],activity_command:["Action du bouton","Button action"],add_information:["Ajouter une information","Add information"],attribute:["Attribut (facultatif)","Attribute (optional)"],prefix:["Préfixe","Prefix"],text:["Texte ou modèle Jinja","Text or Jinja template"],format:["Format","Format"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"]},fa={...Gr,presentation:[["carousel","Carrousel","Carousel"],["chips","Résumé compact","Compact summary"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["humidity","Consigne d’humidité","Target humidity"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"]],value_style:[["text","Texte","Text"],["button","Bouton","Button"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"],["action","Action personnalisée","Custom action"]],activity_information_mode:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["custom","Personnalisées","Custom"]],format:[["state","Valeur","Value"],["time","Heure","Time"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function ua(t,e,n){let i=n??fa[t],r;return i?r={select:{mode:"dropdown",options:i.map(([a,o,s])=>({value:a,label:e?s:o}))}}:t==="styles"||t==="text"?r={text:{multiline:!0}}:t==="path"?r={navigation:{}}:t==="calendar"?r={entity:{domain:"calendar"}}:t==="day_entities"?r={entity:{domain:"switch",multiple:!0}}:t==="entity"||t.endsWith("_entity")?r={entity:{}}:t==="room_control_columns"?r={number:{mode:"box",min:1,max:6,step:1}}:["footer_width","footer_bottom_offset","mobile_margin"].includes(t)?r={number:{mode:"box",min:0}}:t==="stations"?r={select:{options:[],custom_value:!0,multiple:!0}}:t==="lights"?r={entity:{domain:"light",multiple:!0}}:["information","scenes","palette"].includes(t)?r={object:{}}:t==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(t)?r={boolean:{}}:t.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:t,label:we[t][e],selector:r}}var _i=t=>typeof t=="string"?{entity:t}:t||{},We=["tap_action","hold_action","double_tap_action"],yn;function Ks(){return customElements.get("ha-form")?Promise.resolve():(yn||(yn=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{yn=void 0})),yn)}var ki;function Js(){return customElements.get("ha-card-conditions-editor")?Promise.resolve():(ki??=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"conditional",conditions:[],card:{type:"markdown",content:""}})).constructor.getConfigElement(),!customElements.get("ha-card-conditions-editor"))throw new Error("Conditions editor unavailable")})().finally(()=>{ki=void 0}),ki)}var Ei=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[]}setConfig(e){ee(this._config,e)||(this._draft=void 0),this._config=e,this._render()}set hass(e){let n=(e?.language||e?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=e,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{for(let{form:i}of this._forms)i.hass=e;this._custom?.forEach(({element:i})=>{i.hass=e}),this._conditionEditors?.forEach(({editor:i})=>{i.hass=e})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,Ks().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let e=document.createElement("p");e.setAttribute("role","alert"),e.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(e),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(e){ee(this._config,e)||(this._config=e,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0})))}_details(e,n,i){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let a=document.createElement("summary");return a.textContent=n,r.append(a),e.append(r),r}_form(e,n,i,r,a={}){let o=document.createElement("ha-form");o.hass=this._hass,o.schema=n.map(s=>Array.isArray(s)?ua(s[0],this._language,s[1]):ua(s,this._language)),o.computeLabel=s=>a[s.name]??s.label,o.addEventListener("value-changed",s=>{if(s.stopPropagation(),s.target!==o||!s.detail?.value)return;let l=i(),d=l;for(let{name:c}of o.schema){let u=zi(l,c),f=s.detail.value[c];f===void 0&&(u===void 0||!Object.hasOwn(ge(o),c))||u==null&&(f===""||f===!1)||ee(u,f)||(d=$s(d,c,f))}d!==l&&r(d)}),this._forms.push({form:o,read:i}),e.append(o)}_button(e,n,i,{icon:r,disabled:a}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!a,o.title=n,r){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=r,o.append(s)}else o.textContent=n;o.addEventListener("click",i),e.append(o)}_roomMeasurements(e,n,i,r){let a=o=>we[o][this._language];for(let o of["temperature_entity","humidity_entity"]){let s=this._details(e,a(o),o);this._form(s,[o],n,i,{[o]:this._language?"Sensor":"Capteur"});let l=[...r].filter(([,d])=>d===o);for(let[d]of l){let c=()=>_i(this._config.sub_buttons[d]),u=c(),f=l.length===1?s:this._details(s,u.name||this._hass.states?.[u.entity]?.attributes.friendly_name||u.entity||a(o),o+d),m=b=>{let g=[...this._config.sub_buttons];g[d]=b,i({...this._config,sub_buttons:g})};this._form(f,["show_state","icon"],c,m),this._form(this._details(f,a("actions"),o+d+"actions"),We,c,m)}}}_activitySettings(e,n,i,r){let a=c=>we[c][this._language],o=this._details(e,a("activity_visibility"),n+"visibility");Si(i().visibility)!=="custom"&&this._form(o,["visibility_preset"],i,r);let s=!1,l=async()=>{if(!o.open||s)return;s=!0;try{await Js()}catch{if(o.isConnected){let u=document.createElement("p");u.textContent=this._language?"The conditions editor is unavailable.":"L’éditeur de conditions est indisponible.",o.append(u)}return}if(!o.isConnected)return;let c=document.createElement("ha-card-conditions-editor");c.addEventListener("value-changed",u=>{if(u.target!==c||!Array.isArray(u.detail?.value))return;u.stopPropagation();let f={...i()};It(f,"visibility",u.detail.value.length?u.detail.value:void 0),r(f)}),o.append(c),this._conditionEditors.push({editor:c,read:i}),this._refreshConditions()};o.addEventListener("toggle",l),l();let d=this._details(e,a("activity_information"),n+"information");if(this._form(d,["activity_information_mode"],i,r),Ai(i())==="custom"){let c=()=>Ci(i()),u=f=>{let m={...i(),information:f};delete m.secondary,r(m)};for(let[f,m]of c().entries()){let b=m?.entity||i().entity,g=this._hass.states?.[b]?.attributes.friendly_name||b||a("activity_information"),h=this._details(d,g,n+"information"+f),y=()=>c()[f]||{};this._form(h,["entity","attribute","format","prefix","text"],y,_=>{u(c().map((k,A)=>A===f?_:k))}),this._button(h,a("remove"),()=>u(c().filter((_,k)=>k!==f)),{icon:"mdi:delete-outline"})}this._button(d,a("add_information"),()=>{let f=c().length;u([...c(),i().entity?{entity:i().entity}:{}]);let m=this.shadowRoot.querySelector('details[data-key="'+n+"information"+f+'"]');m&&(m.open=!0)})}i().control==="action"&&this._form(this._details(e,a("activity_command"),n+"command"),["name","icon","tap_action"],()=>i().command||{},c=>r({...i(),command:c}))}_refreshConditions(){for(let{editor:e,read:n}of this._conditionEditors??[]){e.hass=this._hass;let i=n().visibility,r=Array.isArray(i)?i:i?[i]:[];ee(e.conditions,r)||(e.conditions=structuredClone(r))}}_list(e,n,i){let r=n==="items"&&St(this._config)==="navigation",a=n==="items"&&!r,o=this._config[n]||[];if(!Array.isArray(o)||o.some(f=>f?.buttons||f?.group)||!a&&!this._config[n]&&this._config.sub_button)return;let s=f=>we[f][this._language],l=document.createElement("section"),d=document.createElement("h3");d.textContent=s(r?"links":n),l.append(d),e.append(l);let c=a&&this._draft,u=Array.from({length:o.length+ +!!c},(f,m)=>m).filter(f=>!i.has(f));for(let[f,m]of u.entries()){let b=m>=o.length,g=()=>_i(b?this._draft:this._config[n]?.[m]),h=g(),y=s(r?"newLink":a?"newItem":"newSub"),_=this._details(l,h.name||this._hass.states?.[h.entity]?.attributes.friendly_name||h.entity||y,n+m);_.firstElementChild.dataset.row=String(m),b&&(_.open=!0);let k=p=>{if(a&&!p.entity){b&&(this._draft=p,this._render());return}let N=[...this._config[n]||[]];N[m]=p,b&&(this._draft=void 0),this._emit({...this._config,[n]:N})},A=St(this._config)==="square"?["badge","Badge","Badge"]:["mode_badge","Badge de mode","Mode badge"],L=r?["name","icon",...!h.tap_action||h.tap_action.action==="navigate"?["path"]:[],"entity"]:a?["entity","name","control","icon","image_url"]:["entity","name",["type",[...fa.type,A]],"icon","show_state"];this._form(_,L,g,k),a&&this._activitySettings(_,n+m,g,k),this._form(this._details(_,s("actions"),n+m+"actions"),We,g,k);let C=document.createElement("div");C.className="tools",_.append(C);let M=p=>{if(b){this._draft=void 0,this._render();return}let N=[...this._config[n]];if(p){let x=u[f+p];[N[m],N[x]]=[N[x],N[m]]}else N.splice(m,1);this._structure=void 0,this._emit({...this._config,[n]:N})};b||(this._button(C,s("up"),()=>M(-1),{icon:"mdi:arrow-up",disabled:f===0}),this._button(C,s("down"),()=>M(1),{icon:"mdi:arrow-down",disabled:f===u.length-1})),this._button(C,s("remove"),()=>M(0),{icon:"mdi:delete-outline"})}this._button(l,s(r?"addLink":a?"addItem":"addSub"),()=>{if(a)this._draft={},this._render();else{let f=[...this._config[n]||[],{}];this._emit({...this._config,[n]:f});let m=this.shadowRoot.querySelector('summary[data-row="'+(f.length-1)+'"]');m&&(m.parentElement.open=!0,m.focus())}},{disabled:!!c})}_component(e,n,i){let r=document.createElement(n),a=i&&"signature_"+i;r.addEventListener("value-changed",o=>{if(o.target!==r)return;if(o.stopPropagation(),!i){this._emit(o.detail.value);return}let s={...this._config};delete s[a],It(s,i,o.detail.value),this._emit(s)}),this._custom.push({element:r,option:i,alias:a}),e.append(r)}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let e=this._config,n=St(e),i=n==="activities",r=n==="navigation",a=i||r?"items":"sub_buttons",o=["compact","square"].includes(n),s=n==="irrigation"&&e.role==="zone",l=["weather","wind_rose","flow","energy_balance","daily_history"].includes(n);i||(this._draft=void 0);let d=e[a],c=new Map;if(n==="room"&&Array.isArray(d)&&!d.some(g=>g?.buttons||g?.group))for(let g of Re(e)){let h=fn(g);h&&c.set(g.index-1,h)}let u=g=>i&&[Si(g?.visibility)==="custom",Ai(g||{}),Ci(g||{}).map(h=>h?.entity),g?.control==="action"],f=JSON.stringify([this._language,n,e.mode,e.role,i&&e.presentation,e.media_layout,e.entity?.startsWith("media_player."),Array.isArray(d)?d.map((g,h)=>[!!(g?.buttons||g?.group),u(g),r&&!!g?.tap_action&&g.tap_action.action!=="navigate",c.get(h)]):typeof d,!!e.sub_button,this._draft&&u(this._draft)]),m=()=>this._config,b=g=>this._emit(g);if(this._structure!==f){this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(L=>L.dataset.key)),this._structure=f,this._forms=[],this._custom=[],this._conditionEditors=[];let g=document.createElement("style");g.textContent=":host{display:block;color:var(--primary-text-color)}ha-form,section,details{display:block;margin-block:8px}details{border:1px solid var(--divider-color);border-radius:12px;padding:8px 12px}summary{cursor:pointer;min-height:32px;line-height:32px}h3{font-size:1rem;font-weight:600;margin:16px 0 4px}.tools{display:flex;gap:4px;justify-content:flex-end}button{min-height:40px;padding:4px 12px;border:0;border-radius:12px;background:var(--secondary-background-color);color:var(--primary-text-color);font:inherit;cursor:pointer}button:disabled{opacity:.42;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color)}button ha-icon{--mdc-icon-size:18px}";let h=document.createElement("div");this.shadowRoot.replaceChildren(g,h);let y=L=>we[L][this._language],_=["name","icon","alert_badge"];i?this._form(h,["name","presentation","hide_empty","alert_badge"],m,b):r||["flow","energy_balance"].includes(n)?this._form(h,["name","alert_badge"],m,b):s?this._form(h,["entity",..._],m,b,{entity:this._language?"Soil moisture":"Humidité du sol"}):n==="irrigation"&&e.role!=="weekdays"?this._form(h,_,m,b):this._form(h,["entity",..._],m,b);let k=Xr(n,e);if(k.length&&this._form(h,k,m,b),s&&(this._form(this._details(h,this._language?"Measurements and history":"Mesures et historique","zoneData"),ui.zoneData,m,b),this._form(this._details(h,this._language?"Watering and schedule":"Arrosage et programmation","zoneSchedule"),ui.zoneSchedule,m,b)),n==="room"&&this._roomMeasurements(h,m,b,c),l&&this._component(h,"signature-data-editor"),o){let L=n==="square"?["square_mode","auto_height"]:["compact_mode","value_style","controls"];this._form(h,L,m,b);let C=this._details(h,y("appearance"),"appearance");this._form(C,["image_url","color","secondary_entity","secondary_attribute","secondary_text"],m,b),this._form(this._details(h,y("actions"),"actions"),We,m,b)}!o&&!i&&!r&&!l&&(this._form(this._details(h,y("appearance"),"appearance"),["image_url","color",...s?["tile_layout"]:[]],m,b),s||this._form(this._details(h,y("actions"),"actions"),We,m,b)),i&&e.presentation==="chips"&&this._form(this._details(h,y("actions"),"actions"),We,m,b),!l&&(n==="hue"?e.mode==="animation":n!=="irrigation"||e.role==="weekdays")&&this._list(h,a,c),this._form(this._details(h,y("styles"),"styles"),["styles"],m,b);for(let L of["pin","reactions"]){let C=this._details(h,y(L),L),M=()=>{!C.open||C.children.length>1||(this._component(C,"signature-"+L+"-editor",L),this._refreshCustom())};C.addEventListener("toggle",M),M()}}for(let{form:g,read:h}of this._forms){let y={},_=h();for(let{name:k}of g.schema){let A=zi(_,k);A!==void 0&&(y[k]=A)}Qt(g,y)}this._refreshCustom(),this._refreshConditions();for(let g of this.shadowRoot.querySelectorAll("summary[data-row]")){let h=_i(d?.[Number(g.dataset.row)]||this._draft);g.textContent=h.name||this._hass.states?.[h.entity]?.attributes.friendly_name||h.entity||we[r?"newLink":i?"newItem":"newSub"][this._language]}}_refreshCustom(){this._custom?.forEach(({element:e,option:n,alias:i})=>{e.hass=this._hass,n&&(e.cardConfig=this._config),e.value=n?this._config[n]??this._config[i]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",Ei);var ha=`
:host {display:block;min-width:0}
*,*::before,*::after {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --surface:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));
  display:block;color:var(--primary-text-color);background:none;border:0;box-shadow:none;
  font-family:var(--signature-font-family,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif);
}
button,select {font:inherit}
button {border:0;background:transparent;color:inherit;padding:0;cursor:pointer}
button:disabled {color:inherit;opacity:1;cursor:default}
button:focus-visible,select:focus-visible,.item:has(select:focus-visible) {
  outline:2px solid var(--primary-color,#2196f3);outline-offset:-2px;
}
h1,h2 {font:inherit;margin:0}
.structure-header {container-type:inline-size}
.heading {display:flex;align-items:center;text-align:start;min-width:0}
.heading button {text-align:inherit;letter-spacing:inherit;display:flex;align-items:center;min-width:0;width:100%;border-radius:8px}
.heading .label {color:inherit;flex:1;min-width:0;overflow-wrap:anywhere;white-space:normal}
.glyph {flex:none;display:inline-flex;align-items:center;justify-content:center;position:relative}
.heading .glyph {margin-inline-end:9px}
.heading .status {position:relative;display:inline-flex;width:12px;flex:none}
.group {min-width:0;display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.item {position:relative;display:inline-flex;align-items:center;justify-content:center;gap:6px;max-width:100%;min-width:0}
.item .caption {min-width:0;overflow-wrap:anywhere;color:var(--primary-text-color)}
.item .status {position:absolute;inset-block-start:2px;inset-inline-end:2px}
${Gt}
.structure-header .item {
  background:var(--ha-card-background,var(--card-background-color,var(--secondary-background-color)));
  border-radius:var(--signature-header-button-border-radius,24px);color:var(--primary-text-color);
  height:44px;padding:0 14px;font-size:var(--signature-secondary-font-size,13px);
  font-weight:var(--signature-font-weight-normal,400);
}
.structure-header .select-item {padding:0!important}
.structure-header .select-item :is(.selector-dropdown,.select-face) {width:100%;height:100%;background:transparent;border-radius:inherit}
.structure-header .select-item .select-face {padding-inline:10px}
.chevron {--mdc-icon-size:16px}
.page {display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px;align-items:center;padding:6px 0}
.page .heading {font-size:var(--signature-header-font-size,38px);font-weight:var(--signature-font-weight-bold,700);line-height:1.15;letter-spacing:-1.2px}
.page .group {justify-content:flex-end}
.page .item {gap:4px}
.page .item .caption {line-height:1.1}
.page .item:has(>.caption:not([hidden]))>.glyph {--mdc-icon-size:16px;width:16px;height:16px}
.heading .glyph {--mdc-icon-size:24px}
.group .glyph {--mdc-icon-size:20px}
.section {display:flex;flex-wrap:wrap;align-items:center;min-height:32px;row-gap:8px}
.section .heading {flex:100000 0 auto;max-width:100%;padding-inline-end:14px;color:var(--secondary-text-color);font-size:var(--signature-title-font-size,18px);font-weight:var(--signature-font-weight-semibold,600);letter-spacing:-.3px}
.section .heading .glyph {--mdc-icon-size:20px;margin-inline:2px 9px}
.section .group {flex:1 0 auto;width:max-content;max-width:100%;justify-content:flex-start}
.section .item {height:auto;min-height:36px;padding:0 10px}
.section .metric {font-size:var(--signature-caption-font-size,12px);line-height:max(16px,1.2em);padding:0 4px}
@container(max-width:900px){.page {grid-template-columns:minmax(0,1fr);gap:12px}.page .group{justify-content:flex-start}}
@container(max-width:600px){.page .heading{font-size:var(--signature-header-small-font-size,32px);letter-spacing:-.8px}.page .item{padding:0 10px}}
@media(max-width:600px){
  .page {display:flex;flex-wrap:wrap;column-gap:24px;row-gap:12px}
  .page .heading {flex:100000 0 auto;width:max-content;max-width:100%}
  .page .group {flex:1 0 auto;width:max-content;max-width:100%;justify-content:space-between}
  .page .group>.item {flex:1 0 0;min-width:max-content}
}
.structure-nav {
  --radius:var(--signature-card-border-radius,22px);--rim:color-mix(in srgb,var(--surface) 90%,#fff);
  display:block;position:fixed;z-index:3;inset-block-end:max(var(--bottom),env(safe-area-inset-bottom,0px));
  left:calc(var(--panel-left,0px) + var(--panel-width,100vw)/2);transform:translateX(-50%);
  width:min(var(--width),var(--panel-width,100vw));border-radius:var(--radius);
  background:color-mix(in srgb,var(--surface) var(--opacity),transparent);
  box-shadow:0 4px 16px rgb(0 0 0/.10);
  backdrop-filter:blur(var(--blur)) saturate(180%);-webkit-backdrop-filter:blur(var(--blur)) saturate(180%);
}
.structure-nav .empty {display:grid;place-items:center;min-height:64px;color:var(--secondary-text-color)}
.structure-nav.inline {position:relative;z-index:auto;inset:auto;transform:none;width:min(100%,var(--width));margin-inline:auto}
@supports ((mask-composite:exclude) or (-webkit-mask-composite:xor)) {
 .structure-nav::after {content:"";position:absolute;inset:0;padding:1px;border-radius:inherit;pointer-events:none;
  background:linear-gradient(180deg,color-mix(in srgb,var(--rim) 75%,transparent),color-mix(in srgb,var(--rim) 16%,transparent) 28%,transparent 62%),linear-gradient(270deg,color-mix(in srgb,var(--rim) 65%,transparent),color-mix(in srgb,var(--rim) 12%,transparent) 8%,transparent 22%);
  -webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;}
}
.structure-nav .group {height:64px;flex-wrap:nowrap;gap:4px;padding:6px;overflow-x:auto;scrollbar-width:none}
.structure-nav .item {flex:1 0 0;min-width:32px;height:52px;padding:0 3px;border-radius:max(0px,calc(var(--radius) - 6px));color:var(--secondary-text-color);transition:background .2s,color .2s}
.structure-nav .glyph {--mdc-icon-size:26px}
.structure-nav .caption {white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.structure-nav .item[aria-current=page] {color:var(--primary-text-color);background:color-mix(in srgb,color-mix(in srgb,var(--primary-text-color) 12%,var(--surface)) 65%,transparent);box-shadow:0 1px 2px rgb(0 0 0/.025),inset -1px 1px 1px color-mix(in srgb,var(--rim) 25%,transparent)}
@media(max-width:600px){.structure-nav:not(.inline){width:calc(var(--panel-width,100vw) - 2 * var(--margin))}}
@media(hover:hover) and (pointer:fine){.structure-nav .item:not([aria-current]):hover{background:color-mix(in srgb,var(--surface) 40%,transparent)}}
@media(prefers-reduced-motion:reduce){.item{transition:none!important}}
`;var xn=new WeakMap,Mi=new WeakMap,ga={action:"none"},ba={action:"more-info"};function _e(t,e,n,i){let r=Number(t??e);return Number.isFinite(r)?Math.min(i,Math.max(n,r)):e}function Zs(t){return{width:_e(t.footer_width,420,120,2400),bottom:_e(t.footer_bottom_offset,16,0,500),margin:_e(t.mobile_margin,24,0,48),blur:_e(t.blur,18,0,32),opacity:_e(t.opacity,45,0,100)}}function Gs(t){return t.tap_action!==void 0?t.tap_action?.action==="navigate"?t.tap_action.navigation_path:void 0:t.path}function Xs(t,e){let n=new URL(e),i=o=>o.replace(/\/+$/,"")||"/",r=i(n.pathname),a=-1;for(let[o,s]of t.entries()){let l=Gs(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let d=i(new URL(l,n).pathname);if(d===r)return o;a<0&&d.split("/")[1]&&d.split("/")[1]===r.split("/")[1]&&(a=o)}return a}function ya(t){return Array.isArray(t)?t.flatMap(e=>typeof e=="string"?[{entity:e}]:!e||typeof e!="object"?[]:Array.isArray(e.group)?ya(e.group).map(n=>({...n,visibility:[...e.visibility||[],...n.visibility||[]]})):[e]):[]}function Ni(t){let n=St(t)==="navigation"?t.items??t.sub_button?.bottom:t.sub_buttons??t.sub_button?.main??t.sub_button,i=t.sub_button_styles||{};return ya(n).map((r,a)=>{let o={...i[r.css_class]??i[a+1],...r},s=o.tap_action??(o.path?{action:"navigate",navigation_path:o.path}:o.entity?ba:ga);return{...o,tap_action:s}})}function Ys(t){let e;for(let n=t;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(e=null),n.localName==="hui-view"&&e===void 0&&(e=n),n.localName==="ha-panel-lovelace")return{panel:n,page:e};return{}}function Li(t){let{page:e,card:n}=t;if(!e)return;let i=0,r=t.floating?n.getBoundingClientRect().height:0;if(r){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=e.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,r+o+12-l)}let a=Mi.get(e);if(!a&&i){let o=v("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",a={spacer:o,bars:new Map},Mi.set(e,a)}if(a){if(i?a.bars.set(t,i):a.bars.delete(t),!a.bars.size){a.spacer.remove(),Mi.delete(e);return}a.spacer.style.blockSize=Math.max(...a.bars.values())+"px",a.spacer.parentElement!==e&&e.append(a.spacer)}}function xa(t){if(!t.visible)return;let e=Xs(t.visible,window.location.href);for(let[n,i]of t.visible.entries()){let r=t.rows[i.index].control;n===e?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")}}function Qs(t){let e=()=>xa(t),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,e);let{panel:i,page:r}=Ys(t.root.host);t.page=r;let a=()=>{if(i){let o=i.getBoundingClientRect();t.card.style.setProperty("--panel-left",o.left+"px"),t.card.style.setProperty("--panel-width",o.width+"px")}Li(t)};t.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,e);r&&window.removeEventListener("resize",a),t.floating=!1,Li(t)},i&&(a(),t.observer=new ResizeObserver(a),t.observer.observe(i),r&&(t.observer.observe(t.card),window.addEventListener("resize",a)))}function tl(t,e,n){let i=v("style");i.textContent=ha;let r=e==="navigation",a=v("ha-card",r?"structure-nav":"structure-header"),o=v(r?"nav":"div",r?"":n,a),s={root:t,card:a,frame:o,rows:[],rules:new Map,layout:e,variant:n};if(!r){let l=v(n==="section"?"h2":"h1","heading",o);s.heading=v("button","",l),s.headingArt=v("span","glyph",s.heading),s.headingText=v("span","label",s.heading),s.headingAlert=v("span","status",s.heading)}return s.group=v("div","group",o),r&&(s.empty=v("span","empty",o)),t.replaceChildren(i,a),xn.set(t,s),r&&Qs(s),s}function el(t){let e=v("button","item",t.group),n=v("span","glyph",e),i=v("span","caption",e),r=v("span","status",e);return{control:e,art:n,caption:i,badge:r}}function nl(t,e,n){if(!n){e.selector&&(e.selector.el.replaceWith(e.control),e.selector.chevron.remove(),e.selector=void 0,e.control.classList.remove("select-face"),e.control.removeAttribute("slot"),e.control.removeAttribute("tabindex"));return}if(e.selector)return;let i=document.createComment("");e.control.replaceWith(i),e.selector=Ot(t.root.host,e.control),e.selector.el.className="item select-item selector",e.control.classList.add("select-face"),i.replaceWith(e.selector.el)}function va(t,e,n,i){let r=e.states?.[n],a=i.icon??r?.attributes?.icon,o=i.show_icon!==!1&&!!(a||n);t.hidden=!o,o&&((t._icon!==a||t._entity!==n||!t.firstChild)&&(t._icon=a,t._entity=n,t.replaceChildren(a?nt(a):Mt(e,n,{}))),t.firstChild?.localName==="ha-state-icon"&&(t.firstChild.hass=e,t.firstChild.stateObj=r))}function wa(t,e,n,i){let r=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],a=r.length&&at(e,{alert_manager:n},r);t.hidden=!a,!a&&t.firstChild&&t.replaceChildren(),a&&t.replaceChildren(a)}function il(t,e,n,i,r){let{hass:a,root:o,config:s}=t,l=n.entity,d=a.states?.[l],c=!i&&/^(input_select|select)\./.test(l)&&(n.type==="select"||n.select_attribute==="options");nl(t,e,c),e.item=n,e.control.dataset.pinIndex=String(r+1);let u=e.selector?.el||e.control;if(u.dataset.classes=n.css_class||"",n.feedback_entity){let h=Date.parse(a.states?.[n.feedback_entity]?.state),y=h+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(e.feedbackTimer);let _=Number.isFinite(h)&&h<=Date.now()&&y>0;u.toggleAttribute("data-feedback",_),_&&(e.feedbackTimer=setTimeout(()=>u.removeAttribute("data-feedback"),y))}else u.removeAttribute("data-feedback");e.selector&&(e.selector.el.dataset.pinIndex=e.control.dataset.pinIndex);let f=n.name??d?.attributes?.friendly_name??"",m=n.show_state||n.show_attribute||n.attribute||c?bt(a,l,n.attribute):"",b=[n.show_name===!0||!i&&n.show_name!==!1&&n.name?f:"",m].filter(Boolean).join(" · ");j(e.caption,b),e.caption.hidden=!b;let g=[f||(i?n.path||n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(e.control.setAttribute("aria-label",g),e.control.title=g,va(e.art,a,l,n),e.control.classList.toggle("metric",t.variant==="section"&&n.type==="metric"),c&&e.selector.update(a,l,g),!i){Et(e.art,{...n,show_background:!1},a,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(e.art.style.color="");let h=n.color_thresholds?e.art.style.color:$(n.background||n.color,"");u.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:h?`color-mix(in srgb, ${h} 16%, var(--surface))`:"",u.style.opacity=n.opacity==null?"":String(_e(n.opacity,1,0,1))}c||(Q(e.control,a,o.host,l,n),e.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),wa(e.badge,a,Me(s.alert_manager,n.alert_manager),l)}function rl(t,e){if(t.connection!==t.hass.connection){for(let a of t.rules.values())a.release();t.rules.clear(),t.connection=t.hass.connection}let n=new Map;function i(a,o){if(!a||a.enabled===!1)return;if(!ce(a)){if(Array.isArray(a.conditions))for(let c of a.conditions)i(c,o);return}let s=de(a,o),l=JSON.stringify(s);if(n.set(a,l),t.rules.has(l)||!t.connection?.subscribeMessage)return;let d={active:!0,release(){this.active=!1,this.stop?.()}};t.rules.set(l,d),Promise.resolve(t.connection.subscribeMessage(c=>{!d.active||c.result===d.result||(d.result=c.result,queueMicrotask(()=>{d.active&&t.root.host.isConnected&&_a(t)}))},{type:"subscribe_condition",condition:s})).then(c=>{d.active?d.stop=c:c()}).catch(()=>{})}for(let a of e)if(Array.isArray(a.visibility))for(let o of a.visibility)i(o,a.entity);let r=new Set(n.values());for(let[a,o]of t.rules)r.has(a)||(o.release(),t.rules.delete(a));return n}function _a(t){let{hass:e,config:n,card:i}=t,r=t.layout==="navigation";t.itemsConfig!==n&&(t.items=Ni(n),t.itemsConfig=n);let a=t.items,o=rl(t,a),s=[];for(a.forEach((l,d)=>{let c=t.rows[d]??(t.rows[d]=el(t)),u=_t(e,l.visibility,l.entity,f=>t.rules.get(o.get(f))?.result);u&&il(t,c,l,r,d),(c.selector?.el||c.control).hidden=!u,u&&s.push({...l,index:d})});t.rows.length>a.length;){let l=t.rows.pop();clearTimeout(l.feedbackTimer),(l.selector?.el||l.control).remove()}if(t.group.hidden=!s.length,t.visible=s,r){t.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(t.root.host.editMode||t.root.host.preview);i.classList.toggle("inline",l),i.hidden=!s.length&&!l,t.empty.hidden=!!s.length,!s.length&&l&&j(t.empty,(e.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let d=Zs(n);for(let[u,f]of Object.entries(d))i.style.setProperty("--"+u,u==="opacity"?f+"%":f+"px");let c=!l&&!i.hidden;(t.floating!==c||t.bottom!==d.bottom)&&(t.floating=c,t.bottom=d.bottom,Li(t)),xa(t)}else{let l=n.entity,d=n.name??e.states?.[l]?.attributes?.friendly_name??l??"";j(t.headingText,String(d)),t.heading.setAttribute("aria-label",String(d)),va(t.headingArt,e,l,n),!n.icon&&n.show_icon!==!0&&t.variant==="page"&&(t.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.icon_opacity_unavailable!=null)&&Et(t.headingArt,{...n,show_background:!1},e,l);let c=n.tap_action??(l?ba:ga);t.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,Q(t.heading,e,t.root.host,l,{...n,tap_action:c}),wa(t.headingAlert,e,n.alert_manager,l)}}function ka(t,e,n,i){let r=i==="header"&&e.variant==="section"?"section":"page",a=xn.get(t);(!a||a.layout!==i||a.variant!==r||a.card.parentNode!==t)&&(vn(t),a=tl(t,i,r)),a.config=e,a.hass=n,_a(a)}var Sa=(t,e,n)=>ka(t,e,n,"header"),Aa=(t,e,n)=>ka(t,e,n,"navigation");function vn(t){let e=xn.get(t);if(e){xn.delete(t);for(let n of e.rows)clearTimeout(n.feedbackTimer);e.stopRoutes?.(),e.observer?.disconnect();for(let n of e.rules.values())n.release()}}function R(t,e,n){let i=String(n);t.getAttribute(e)!==i&&t.setAttribute(e,i)}function Z(t,e){let n=String(e);t.textContent!==n&&(t.textContent=n)}function D(t,e,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",t):document.createElement(t);return e&&R(i,"class",e),i}function wn(t,e){let n=D("style");n.textContent=e;let i=D("ha-card");return t.replaceChildren(n,i),i}function _n(t,e,n){let i=new Set(dt(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let r=[...i],a=at(e,n,r);a?(t.badge||(t.badge=D("span","signature-weather-badge"),t.host.append(t.badge)),t.badge.replaceChildren(a)):t.badge&&(t.badge.remove(),t.badge=void 0),vt(t.host,e,n,r)}var Be=t=>t.locale?.language||t.language||globalThis.navigator?.language||"en",al={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function kn(t,e){let n=t.locale?.number_format,i=n==="system"?void 0:al[n]??Be(t);return new Intl.NumberFormat(i,{...e,useGrouping:n!=="none"})}var Ca=`
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --sw-surface: var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)));
  --sw-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --sw-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--sw-surface)));
  --sw-sun: var(--weather-icon-sun-color,#e7ad14);
  --sw-cloud: var(--weather-icon-cloud-back-color,#8c959d);
  --sw-rain: var(--weather-icon-rain-color,#269bbd);
  --sw-cool: var(--signature-weather-cool-color,#8bc3d2);
  --sw-warm: var(--signature-weather-warm-color,#e9ac70);
  font-family: var(--signature-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: var(--signature-card-border-radius, 22px);
  border: 1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color) 5%, transparent));
  box-shadow: var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / .035)));
  background: var(--sw-surface);
  overflow: hidden;
}

.sw-canvas {
  width: 100%;
  color: var(--primary-text-color);
  font-size: var(--signature-name-font-size,14px);
  font-weight: var(--signature-font-weight-normal,400);
  line-height: 1.3;
}
.sw-canvas * {
  box-sizing: border-box;
}
.sw-canvas [hidden] {
  display: none !important;
}
.sw-canvas button {
  appearance: none;
  border: 0;
  padding: 0;
  margin: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.sw-canvas button:focus-visible {
  outline: 2px solid var(--sw-rain);
  outline-offset: -2px;
}
.sw-current {
  display: grid;
  grid-template-columns: 36px minmax(0,1fr) auto;
  gap: 10px;
  align-items: center;
  padding: 18px 16px 12px;
}
.sw-current-icon {
  --mdc-icon-size: 32px;
}
.sw-name {
  font-size: var(--signature-name-font-size, 14px);
  font-weight: var(--signature-font-weight-semibold, 600);
  letter-spacing: -.2px;
  overflow-wrap: anywhere;
}
.sw-condition {
  font-size: var(--signature-secondary-font-size, 13px);
  color: var(--secondary-text-color);
  margin-top: 3px;
  overflow-wrap: anywhere;
}
.sw-current-temperature {
  display: inline-flex;
  align-items: baseline;
  gap: 3px;
  font-size: var(--signature-temperature-font-size,30px) !important;
  font-weight: var(--signature-font-weight-medium, 500) !important;
  letter-spacing: -.7px;
  white-space: nowrap;
}
.sw-current-unit {
  font-size: var(--signature-temperature-unit-font-size,13px);
  font-weight: var(--signature-font-weight-normal, 400);
  letter-spacing: 0;
  color: var(--secondary-text-color);
}
.sw-current-metrics {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  padding: 0 16px 12px;
}
.sw-metric {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 32px;
  font-size: var(--signature-caption-font-size,12px) !important;
  color: var(--secondary-text-color) !important;
}
/* Keep numeric figures after the canvas button font reset. */
.sw-canvas :is(.sw-current-temperature,.sw-metric) {
  font-variant-numeric: tabular-nums;
}
.sw-metric ha-icon {
  --mdc-icon-size: 16px;
}
.sw-toolbar {
  position: relative;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 12px;
  padding: 12px 16px 0;
}
.sw-current:not([hidden]) + .sw-current-metrics + .sw-toolbar {
  border-top: 1px solid transparent;
}
.sw-current:not([hidden]) + .sw-current-metrics + .sw-toolbar::before, .sw-canvas[data-layout="ranges"] .sw-entry + .sw-entry::before, .sw-detail::before {
  content: '';
  position: absolute;
  inset-inline: var(--signature-divider-inset, 16px);
  height: 1px;
  background: var(--sw-divider);
  pointer-events: none;
  top: -1px;
}
.sw-tabs {
  display: inline-flex;
  gap: 3px;
  border-radius: var(--signature-control-border-radius, 14px);
  background: var(--sw-track);
  padding: 3px;
}
.sw-canvas .sw-tab {
  padding: 0 10px !important;
  min-height: var(--signature-control-height, 40px);
  font-size: var(--signature-secondary-font-size, 13px) !important;
  border-radius: max(0px, calc(var(--signature-control-border-radius, 14px) - 3px));
  color: var(--secondary-text-color);
}
.sw-tab[aria-pressed="true"] {
  color: var(--primary-text-color);
  background: var(--sw-surface);
  box-shadow: var(--signature-control-box-shadow, 0 1px 4px rgb(0 0 0 / .06));
}
.sw-forecast {
  display: flex;
  padding: 18px 12px;
  overflow-x: auto;
}
.sw-entry {
  position: relative;
  flex: 1 0 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 9px;
  min-height: 125px;
  padding: 0 1px 8px !important;
}
.sw-entry[aria-pressed="true"]::after {
  content: '';
  position: absolute;
  bottom: 0;
  width: 14px;
  height: 2px;
  border-radius: 2px;
  background: var(--sw-cloud);
}
.sw-entry-label {
  font-size: var(--signature-caption-font-size,12px);
  color: var(--secondary-text-color);
  white-space: pre-line;
  text-align: center;
}
.sw-entry-icon {
  --mdc-icon-size: 28px;
  margin: 2px 0;
}
.sw-high {
  font-size: 20px;
  font-weight: var(--signature-font-weight-medium, 500);
  letter-spacing: -.3px;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.sw-low {
  font-size: var(--signature-secondary-font-size,13px);
  color: var(--secondary-text-color);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.sw-range {
  display: none;
}
.sw-canvas[data-layout="ranges"] .sw-forecast {
  --sw-forecast-inset: 16px;
  display: block;
  padding: 6px var(--sw-forecast-inset);
  overflow: visible;
}
.sw-canvas[data-layout="ranges"] .sw-entry {
  display: grid;
  grid-template-columns: 58px 26px 42px minmax(20px,1fr) 48px;
  gap: 10px;
  width: 100%;
  min-height: 56px;
  padding: 0 !important;
  text-align: left;
}
.sw-canvas[data-layout="ranges"] .sw-entry::after {
  display: none;
}
.sw-canvas[data-layout="ranges"] .sw-entry + .sw-entry {
  border-top: 1px solid transparent;
}
.sw-canvas[data-layout="ranges"] .sw-entry + .sw-entry::before {
  inset-inline: calc(var(--signature-divider-inset,16px) - var(--sw-forecast-inset));
}
.sw-canvas[data-layout="ranges"] .sw-entry-label {
  grid-column: 1;
  grid-row: 1;
  color: var(--primary-text-color);
  text-align: left;
}
.sw-canvas[data-layout="ranges"] .sw-entry[aria-pressed="true"] .sw-entry-label {
  font-weight: var(--signature-font-weight-semibold, 600);
}
.sw-canvas[data-layout="ranges"] .sw-entry-icon {
  grid-column: 2;
  grid-row: 1;
  --mdc-icon-size: 24px;
  margin: 0;
}
.sw-canvas[data-layout="ranges"] .sw-low {
  grid-column: 3;
  grid-row: 1;
  text-align: right;
}
.sw-canvas[data-layout="ranges"] .sw-high {
  grid-column: 5;
  grid-row: 1;
  text-align: right;
  font-size: 16px;
  letter-spacing: 0;
}
.sw-canvas[data-layout="ranges"] .sw-range {
  display: block;
  grid-column: 4;
  grid-row: 1;
  position: relative;
  height: 6px;
  border-radius: 6px;
  background: var(--sw-track);
}
.sw-range-fill {
  position: absolute;
  height: 6px;
  border-radius: 6px;
  background: linear-gradient(90deg,var(--sw-cool),var(--sw-warm));
}
.sw-range-point {
  position: absolute;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  transform: translateX(-50%);
  background: var(--sw-warm);
}
.sw-detail {
  position: relative;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 12px;
  min-height: 48px;
  padding: 10px 16px;
  border-top: 1px solid transparent;
  font-size: var(--signature-caption-font-size,12px);
  color: var(--secondary-text-color);
}
.sw-detail-title {
  flex: 1 1 130px;
  overflow-wrap: anywhere;
}
.sw-detail-metric {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.sw-detail-metric ha-icon {
  --mdc-icon-size: 14px;
}
.sw-status {
  padding: 25px 16px;
  color: var(--secondary-text-color);
  font-size: var(--signature-secondary-font-size,13px);
  text-align: center;
}
@container (max-width: 360px) {
  .sw-forecast {
    padding-left: 8px;
    padding-right: 8px;
  }
  .sw-high {
    font-size: 18px;
  }
  .sw-current {
    grid-template-columns: 28px minmax(0,1fr) auto;
    gap: 8px;
    padding-left: 12px;
    padding-right: 12px;
  }
  .sw-current-icon {
    --mdc-icon-size: 26px;
  }
  .sw-current-temperature {
    font-size: max(20px,calc(var(--signature-temperature-font-size,30px) - 4px)) !important;
  }
  .sw-canvas[data-layout="ranges"] .sw-forecast {
    --sw-forecast-inset: 12px;
  }
  .sw-canvas[data-layout="ranges"] .sw-entry {
    grid-template-columns: 50px 24px 40px minmax(16px,1fr) 46px;
    gap: 7px;
  }
  .sw-canvas[data-layout="ranges"] .sw-high {
    font-size: 15px;
  }
}
@media (pointer: coarse) {
  .sw-canvas .sw-tab,.sw-metric {
    min-height: var(--signature-control-touch-height,44px);
  }
}
.signature-weather-badge { position:absolute; inset-block-start:5px; inset-inline-end:5px; z-index:1; pointer-events:none; }


.sw-canvas[data-layout="strip"] {
  display: flex;
  align-items: stretch;
  height: 50px;
  min-width: 0;
}
.sw-clock {
  flex: 0 1 24%;
  min-width: 62px;
  display: grid;
  place-content: center;
  text-align: center;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}
.sw-message:not([hidden]) {
  flex: 0 1 25%; min-width: 0; align-self: center; display: flex; align-items: center;
  justify-content: center; gap: 6px; height: 44px; padding-inline: 8px; box-sizing: border-box;
  border-inline-start: 1px solid var(--sw-divider); font-size: var(--signature-secondary-font-size,13px);
}
.sw-message ha-icon { flex: 0 0 20px; --mdc-icon-size: 20px; color: #b97918; }
.sw-message span {
  display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden;
  overflow-wrap: anywhere; min-width: 0; line-height: 18px; text-align: center;
}
.sw-clock time { font-weight: 600; font-size: 18px; }
.sw-clock span { font-size: var(--signature-caption-font-size,12px); color: var(--secondary-text-color); }
.sw-canvas[data-layout="strip"] .sw-forecast {
  display: flex;
  gap: 4px;
  flex: 1;
  min-width: 0;
  align-items: stretch;
  padding: 0 6px;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  scroll-snap-type: x proximity;
}
.sw-canvas[data-layout="strip"] .sw-forecast::-webkit-scrollbar { display: none; }
.sw-canvas[data-layout="strip"] .sw-entry {
  display: flex;
  flex: 1 0 auto;
  flex-direction: row;
  align-items:center;
  justify-content:center;
  gap: 4px;
  min-height: 44px;
  padding: 0 4px !important;
  scroll-snap-align: start;
}
.sw-canvas[data-layout="strip"] .sw-entry-icon { order: -2; --mdc-icon-size: 19px; margin: 0; }
.sw-canvas[data-layout="strip"] .sw-entry-label { order: -1; }
.sw-canvas[data-layout="strip"] .sw-low { order: 0; }
.sw-canvas[data-layout="strip"] .sw-high { order: 1; font-size: var(--signature-name-font-size,14px); }
.sw-canvas[data-layout="strip"] .sw-entry:has(.sw-low:not([hidden])) .sw-high::before {
  content: '/';
  margin-inline-end: 4px;
  color: var(--secondary-text-color);
  font-weight: 400;
}
.sw-canvas[data-layout="strip"] .sw-entry[aria-pressed="true"]::after { bottom: 3px; }
.sw-canvas[data-layout="strip"] .sw-status { align-self: center; padding: 0 9px; flex: 1; }
@container (min-width: 801px) {
  .sw-clock { flex-basis: 25%; }
  .sw-clock time { font-size: 22px; font-weight: 500; line-height: 1; }
  .sw-clock span { margin-top: 3px; }
  .sw-canvas[data-layout="strip"] .sw-entry { gap: 8px; }
  .sw-canvas[data-layout="strip"] .sw-entry-icon { --mdc-icon-size: 28px; }
  .sw-canvas[data-layout="strip"] .sw-entry-label { font-size: var(--signature-secondary-font-size,13px); }
  .sw-canvas[data-layout="strip"] .sw-high { font-size: 20px; }
  .sw-canvas[data-layout="strip"] .sw-entry:has(.sw-low:not([hidden])) .sw-high::before { margin-inline-end: 8px; }
}
.sw-canvas.message-slot .sw-clock {flex:0 0 max(78px,25%)}
.sw-canvas.message-slot .sw-clock time {font-size:22px;font-weight:500;line-height:1}
.sw-canvas.message-slot .sw-clock span {margin-top:3px}
.sw-canvas.message-slot .sw-forecast {display:grid;grid-auto-flow:column;grid-auto-columns:minmax(max-content,1fr);gap:0;padding-inline:8px;align-content:center}
.sw-canvas.message-slot .sw-entry:has(.sw-low:not([hidden])) .sw-high::before {content:none}
@container (min-width:801px) {
  .sw-canvas.message-slot .sw-entry {display:grid;grid-template-columns:28px max-content max-content max-content}
  .sw-canvas.message-slot .sw-low::after {content:'/';margin-inline-start:8px;opacity:.55}
}
@container (max-width:800px) {
  /* The notice replaces a forecast. Keep all three slots in view and let the
     two lines of each forecast determine the height for the current theme. */
  .sw-canvas.message-slot:has(.sw-entry:not([hidden])) {min-height:min-content}
  .sw-canvas.message-slot .sw-forecast {padding-block:6px;align-self:center}
  .sw-canvas.message-slot .sw-entry {
    display:grid;grid-template-columns:max-content max-content;gap:4px 8px;
    align-content:center;justify-content:center;padding:2px 0!important;
  }
  .sw-canvas.message-slot .sw-entry-icon {grid-area:1/1;--mdc-icon-size:28px;line-height:1}
  .sw-canvas.message-slot .sw-entry-label {grid-area:1/2;font-size:var(--signature-secondary-font-size,13px)}
  .sw-canvas.message-slot .sw-low {grid-area:2/1;text-align:right}
  .sw-canvas.message-slot .sw-high {grid-area:2/2;font-size:18px;text-align:left}
}
@container (max-width:360px) {
  .sw-canvas.message-slot .sw-forecast {padding-inline:4px}
  .sw-canvas.message-slot .sw-entry {column-gap:4px}
  .sw-canvas.message-slot .sw-entry-icon {--mdc-icon-size:20px}
  .sw-canvas.message-slot .sw-high {font-size:16px}
}
`;var Sn=new WeakMap,Ti=t=>t&&!["unknown","unavailable"].includes(t.state);function ol(t,e,n,i,r,a=r(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=t.filter(d=>d&&d.datetime!=null).map(d=>({...d,date:new Date(d.datetime)})).filter(d=>Number.isFinite(d.date.getTime())&&(e==="hourly"?d.date.getTime()>=o:r(d.date)>=a)).sort((d,c)=>d.date-c.date).slice(0,n),l=s.flatMap(d=>[O(d.temperature),O(d.templow)]).filter(d=>d!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function sl(t){let e=wn(t,Ca),n=D("div","sw-canvas"),i=D("div","sw-clock"),r=D("time"),a=D("span");i.append(r,a),i.hidden=!0;let o=D("div","sw-current"),s=D("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=D("div"),d=D("div","sw-name"),c=D("div","sw-condition");l.append(d,c);let u=D("button","sw-current-temperature");u.type="button";let f=D("span"),m=D("span","sw-current-unit");u.append(f,m),o.append(s,l,u);let b=D("div","sw-current-metrics"),g=D("div","sw-toolbar"),h=D("div","sw-tabs");R(h,"role","group"),g.appendChild(h);let y=D("div","sw-forecast"),_=D("div","sw-status");R(_,"role","status");let k=D("div","sw-message"),A=D("ha-icon"),L=D("span");R(k,"role","status"),R(A,"aria-hidden","true"),k.append(A,L),k.hidden=!0;let C=D("div","sw-detail");R(C,"aria-live","polite");let M=D("span","sw-detail-title");C.appendChild(M),n.append(i,o,b,g,y,_,k,C),e.appendChild(n);let p={host:e,canvas:n,current:o,currentIcon:s,name:d,condition:c,temperature:u,temperatureValue:f,temperatureUnit:m,metrics:b,toolbar:g,tabs:h,forecast:y,status:_,detail:C,detailTitle:M,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};p.moreInfo=(T,S)=>{T.stopPropagation(),S&&ut(p.hass,t.host,S,{action:"more-info"},T.currentTarget)},u.addEventListener("click",T=>p.moreInfo(T,p.temperatureEntity)),p.stopSubscription=()=>{let T=p.subscription;T&&(T.active=!1,T.unsubscribe&&Promise.resolve(T.unsubscribe()).catch(()=>{}),p.subscription=null)},p.dispose=()=>{p.disposed=!0,p.stopSubscription(),p.connection?.removeEventListener?.("ready",p.retryForecast),clearTimeout(p.clockTimer),document.removeEventListener("visibilitychange",p.visibility),e.remove()},p.scheduleClock=()=>{if(clearTimeout(p.clockTimer),p.disposed||document.hidden)return;let T=p.layout==="strip"&&p.options.show_clock!==!1?6e4:36e5;p.clockTimer=setTimeout(()=>{p.render(!0),p.scheduleClock()},T-Date.now()%T+20)},p.visibility=()=>{document.hidden||p.render(!0),p.scheduleClock()},document.addEventListener("visibilitychange",p.visibility),p.retryForecast=()=>{p.phase!=="error"||p.disposed||(p.subscriptionKey=null,p.subscribe(),p.render())},p.subscribe=()=>{p.phase==="error"&&p.weather!==p.failedWeather&&(p.subscriptionKey=null);let T=[p.connection,p.entity,p.period,!!Ti(p.weather),p.types.includes(p.period)];if(p.subscriptionKey&&T.every((E,z)=>E===p.subscriptionKey[z]))return;if(p.stopSubscription(),p.subscriptionKey=T,p.phase=Ti(p.weather)?p.types.includes(p.period)?"loading":"unsupported":"unavailable",p.phase==="unavailable"?p.forecasts={}:p.phase==="unsupported"&&delete p.forecasts[p.period],p.phase!=="loading"||!p.connection?.subscribeMessage){p.phase==="loading"&&(p.phase="unavailable");return}let S=p.subscription={active:!0};p.connection.subscribeMessage(E=>{!S.active||p.disposed||(p.forecasts[p.period]=Array.isArray(E.forecast)?E.forecast:[],p.recordInputs=null,p.phase="ready",p.render(!0))},{type:"weather/subscribe_forecast",forecast_type:p.period,entity_id:p.entity}).then(E=>{S.active?S.unsubscribe=E:Promise.resolve(E()).catch(()=>{})}).catch(()=>{!S.active||p.disposed||(p.forecasts[p.period]=[],p.failedWeather=p.weather,p.phase="error",p.render(!0))})},p.readCurrent=T=>{let S=p.options.local?.[T],E=typeof S=="string"?{entity:S}:S||{},z=S!==void 0?p.hass.states[E.entity]:p.weather,P=Ti(z)?S!==void 0?E.attribute?z.attributes?.[E.attribute]:z.state:T==="condition"?z.state:z.attributes?.[T]:null,B=T==="temperature"||T==="apparent_temperature"?"temperature_unit":T==="wind_speed"||T==="wind_gust_speed"?"wind_speed_unit":T==="precipitation"?"precipitation_unit":T==="pressure"?"pressure_unit":"",X={humidity:"%",uv_index:"",wind_bearing:"°"},G=E.unit??(S!==void 0&&!E.attribute?z?.attributes?.unit_of_measurement:null)??z?.attributes?.[B]??X[T]??p.weather?.attributes?.[B]??"",K=T==="condition"?P==null?null:String(P):T==="wind_bearing"&&O(P)===null&&P!=null&&String(P).trim()?String(P):O(P);return{value:K===null||typeof K=="string"?K:K*(O(E.scale)??1),unit:G,entity:S!==void 0?E.entity:p.entity,precision:E.precision}},p.format=(T,S=0)=>{if(T===null)return"—";S=Math.floor(Math.max(0,Math.min(2,O(S)??0)));let E="number|"+S;return p.formatters.has(E)||p.formatters.set(E,kn(p.hass,{minimumFractionDigits:S,maximumFractionDigits:S})),p.formatters.get(E).format(Object.is(T,-0)?0:T)},p.date=(T,S)=>{let E="date|"+S;return p.formatters.has(E)||p.formatters.set(E,new Intl.DateTimeFormat(S==="key"?"en-CA":p.language,{timeZone:p.timeZone,...S==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:S==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(p.hass.locale?.time_format)?{hourCycle:p.hass.locale.time_format==="12"?"h12":"h23"}:{}}:S==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:S==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),p.formatters.get(E).format(T)},p.conditionName=T=>T?p.hass.localize?.("component.weather.entity_component._.state."+T)||p.labels.conditions[T]||T:p.labels.unavailable;let N={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};p.icon=(T,S)=>{R(T,"icon","mdi:"+(N[S]||"weather-cloudy")),T.style.color=["sunny","partlycloudy","clear-night"].includes(S)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(S)?"var(--sw-rain)":"var(--sw-cloud)"};let x={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return p.render=(T=!1)=>{if(p.disposed)return;let S=Object.values(p.options.local||{}).map(I=>p.hass.states[typeof I=="string"?I:I?.entity]),E=new Date,z=p.layout==="strip"&&p.options.message_entity?p.hass.states[p.options.message_entity]?.state?.trim():"",P=z&&z!=="unknown"&&z!=="unavailable"?z:"",B=[P,p.optionsKey,p.weather,p.language,p.numberFormat,p.timeZone,p.hass.locale?.time_format,p.hass.config?.unit_system?.temperature,p.forecasts[p.period],p.period,p.phase,p.selected,Math.floor(E.getTime()/36e5),...S];if(!T&&p.inputs&&B.length===p.inputs.length&&B.every((I,q)=>I===p.inputs[q]))return;if(p.inputs=B,n.classList.toggle("message-slot",p.layout==="strip"&&!!p.options.message_entity),k.hidden=!P,Z(L,P),P){k.title=P;let q=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(P)?"mdi:cake-variant-outline":"mdi:message-text-outline";A.icon!==q&&(A.icon=q)}i.hidden=p.layout!=="strip"||p.options.show_clock===!1,i.hidden||(Z(r,p.date(E,"hour")),r.dateTime=E.toISOString(),Z(a,p.date(E,"shortdate")));let X=p.layout!=="strip"&&(p.options.show_current??(p.layout==="summary"||Object.keys(p.options.local||{}).length>0));if(p.current.hidden=!X,R(n,"data-layout",p.layout),R(n,"aria-label",p.options.name||p.configName||p.labels.weather),X){let I=p.readCurrent("temperature"),q=p.readCurrent("condition");Z(p.name,p.options.name||p.configName||p.weather?.attributes?.friendly_name||p.labels.weather),Z(p.condition,p.conditionName(q.value)),p.icon(p.currentIcon,q.value),Z(p.temperatureValue,p.format(I.value,I.precision??p.options.current_precision??1)),Z(p.temperatureUnit,I.value===null?"":I.unit),p.temperatureEntity=I.entity,R(p.temperature,"aria-label",p.labels.temperature+" · "+p.temperatureValue.textContent+" "+p.temperatureUnit.textContent)}let G=Array.isArray(p.options.current_metrics)?p.options.current_metrics:Object.keys(p.options.local||{}).filter(I=>x[I]);!G.length&&!Array.isArray(p.options.current_metrics)&&G.push("humidity","wind_speed");let K=new Set(G.filter(I=>x[I])),J=[...K].join("|");Object.entries(p.metricNodes).forEach(([I,q])=>{q.el.hidden=!X||!K.has(I)});for(let I of K){let q=p.metricNodes[I];if(!q){let Y=D("button","sw-metric");Y.type="button";let st=D("ha-icon");R(st,"icon","mdi:"+x[I]),R(st,"aria-hidden","true");let At=D("span");Y.append(st,At),p.metrics.appendChild(Y),q=p.metricNodes[I]={el:Y,value:At},Y.addEventListener("click",Lt=>p.moreInfo(Lt,q.entity))}let U=p.readCurrent(I);q.el.hidden=!X||p.options.local?.[I]===void 0&&U.value===null,q.entity=U.entity,Z(q.value,typeof U.value=="string"?U.value:p.format(U.value,U.precision??(I==="precipitation"?1:0))+(U.value===null||!U.unit?"":" "+U.unit)),R(q.el,"aria-label",p.labels[I]+" · "+q.value.textContent),R(q.el,"title",p.labels[I]),p.metricOrder!==J&&p.metrics.appendChild(q.el)}p.metricOrder=J,p.metrics.hidden=!X||!Object.values(p.metricNodes).some(I=>!I.el.hidden);for(let[I,q]of Object.entries(p.tabNodes))q.hidden=p.layout!=="summary"||!p.types.includes(I);for(let I of p.types){if(!p.tabNodes[I]){let U=D("button","sw-tab");U.type="button",p.tabs.appendChild(U),p.tabNodes[I]=U,U.addEventListener("click",Y=>{Y.stopPropagation(),p.period!==I&&(p.period=I,p.selected=0,p.selectedDate=null,p.subscribe(),p.render(!0))})}let q=p.tabNodes[I];Z(q,p.labels[I]),R(q,"aria-pressed",p.period===I),q.hidden=p.layout!=="summary"}p.tabs.hidden=p.layout!=="summary"||p.types.length<2,p.toolbar.hidden=p.tabs.hidden,R(p.tabs,"aria-label",p.labels.forecast);let ot=p.weather?.attributes?.temperature_unit||p.hass.config?.unit_system?.temperature||"",zt=p.date(E,"key"),it=P?Math.min(p.count,2):p.count,lt=[p.forecasts[p.period],p.period,p.timeZone,it,Math.floor(E.getTime()/36e5),["loading","ready"].includes(p.phase)];if(!p.recordInputs||lt.some((I,q)=>I!==p.recordInputs[q])){let I=lt[5]?p.forecasts[p.period]||[]:[];p.recordCache=ol(I,p.period,it,E,q=>p.date(q,"key"),zt),p.recordInputs=lt}let{records:ct,minimum:et,maximum:ht}=p.recordCache;if(p.selectedDate){let I=ct.findIndex(q=>q.datetime===p.selectedDate);p.selected=I<0?0:I}p.selected=Math.min(p.selected,Math.max(0,ct.length-1)),p.selectedDate=ct[p.selected]?.datetime||null,p.records=ct;let qt=ht-et;if(ct.forEach((I,q)=>{let U=p.entries[q];if(!U){let w=D("button","sw-entry");w.type="button";let F=D("span","sw-entry-label"),H=D("ha-icon","sw-entry-icon");R(H,"aria-hidden","true");let V=D("span","sw-high"),rt=D("span","sw-low"),gt=D("span","sw-range"),Ft=D("span","sw-range-fill"),Jt=D("span","sw-range-point");R(gt,"aria-hidden","true"),gt.append(Ft,Jt),w.append(F,H,V,rt,gt),p.forecast.appendChild(w),U=p.entries[q]={el:w,label:F,icon:H,high:V,low:rt,range:gt,fill:Ft,point:Jt},w.addEventListener("click",wt=>{wt.stopPropagation(),p.selected=q,p.selectedDate=p.records[q]?.datetime,p.render(!0),p.layout==="strip"&&p.moreInfo(wt,p.entity)})}let Y=O(I.temperature),st=O(I.templow),At=p.date(I.date,"key")===zt?p.labels.today:p.date(I.date,"day"),Lt=p.period==="hourly"?p.date(I.date,"hour"):At+(p.period==="twice_daily"?`
`+(I.is_daytime===!1?p.labels.night:p.labels.day):"");Z(U.label,Lt),p.icon(U.icon,I.condition),Z(U.high,p.format(Y,p.precision)+(Y===null?"":"°")),Z(U.low,p.period==="hourly"?"":p.format(st,p.precision)+(st===null?"":"°")),U.low.hidden=p.period==="hourly"&&p.layout!=="ranges",U.el.hidden=!1;let Bt=Y!==null&&st!==null&&Y!==st;U.fill.hidden=!Bt,U.point.hidden=Bt||Y===null,U.fill.style.left=(Math.min(Y??0,st??0)-et)/qt*100+"%",U.fill.style.width=Math.abs((Y??0)-(st??0))/qt*100+"%",U.point.style.left=((Y??0)-et)/qt*100+"%",R(U.el,"aria-pressed",q===p.selected),R(U.el,"aria-label",p.date(I.date,"full")+(p.period==="hourly"?" "+p.date(I.date,"hour"):p.period==="twice_daily"?" "+(I.is_daytime===!1?p.labels.night:p.labels.day):"")+" · "+p.conditionName(I.condition)+" · "+p.labels.maximum+" "+U.high.textContent+(p.period==="hourly"?"":" · "+p.labels.minimum+" "+U.low.textContent)+" "+ot)}),p.entries.slice(ct.length).forEach(I=>{I.el.hidden=!0}),p.forecast.hidden=!ct.length,p.status.hidden=!!ct.length,Z(p.status,p.labels[p.phase]||p.labels.empty),p.detail.hidden=p.layout==="strip"||p.options.show_details===!1||!ct.length,ct.length){let I=ct[p.selected];Z(p.detailTitle,(p.period==="hourly"?p.date(I.date,"hour"):p.date(I.date,"full"))+(p.period==="twice_daily"?" · "+(I.is_daytime===!1?p.labels.night:p.labels.day):"")+" · "+p.conditionName(I.condition));let q={precipitation_probability:{icon:"water-outline",unit:"%",name:p.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:p.weather?.attributes?.precipitation_unit||"",name:p.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:p.weather?.attributes?.wind_speed_unit||"",name:p.labels.wind_speed}};for(let[U,Y]of Object.entries(q)){let st=p.detailNodes[U];if(!st){let Lt=D("span","sw-detail-metric"),Bt=D("ha-icon"),w=D("span");R(Bt,"icon","mdi:"+Y.icon),R(Bt,"aria-hidden","true"),Lt.append(Bt,w),C.appendChild(Lt),st=p.detailNodes[U]={el:Lt,value:w}}let At=O(I[U]);st.el.hidden=At===null,Z(st.value,p.format(At,Y.precision)+(At===null||!Y.unit?"":" "+Y.unit)),R(st.el,"aria-label",Y.name+" · "+st.value.textContent),R(st.el,"title",Y.name)}}},p}function za(t){Sn.get(t)?.dispose(),Sn.delete(t)}function Ea(t,e,n){let i=Sn.get(t),r=!i;i||(i=sl(t),Sn.set(t,i));let a=i.layout,o=i.options?.show_clock;i.hass=n,i.options=e,i.configName=e.name,i.layout=["strip","ribbon","ranges","summary"].includes(e.presentation)?e.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,O(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,O(i.options.precision)??0)));let s=Be(n),l=n.locale?.number_format,d=n.config?.time_zone||"UTC",c=[s,l,d,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=s,i.numberFormat=l,i.timeZone=d;let u=s.toLowerCase().startsWith("fr");(!i.labels||i.french!==u)&&(i.french=u,i.labels=u?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let f=i.options.entity||e.entity,m=n.connection;(i.entity!==f||i.connection!==m)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=f,i.connection=m,i.period=null,m?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[f];let b=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,g])=>b&g).map(([g])=>g),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=e,i.subscribe(),i.render(),_n(i,n,e),(r||a!==i.layout||o!==e.show_clock)&&i.scheduleClock()}var Ma=`
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --swr-surface: var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)));
  --swr-accent: var(--signature-wind-rose-color,#4db6ac);
  --swr-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --swr-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--swr-surface)));
  font-family: var(--signature-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: var(--signature-card-border-radius, 22px);
  border: 1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color) 5%, transparent));
  box-shadow: var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / .035)));
  background: var(--swr-surface);
  overflow: hidden;
}

.swr-card {
  --swr-band-tint: color-mix(in srgb,var(--swr-surface) 25%,white);
  --swr-band-0: color-mix(in srgb,var(--swr-accent) 42%,var(--swr-band-tint));
  --swr-band-1: color-mix(in srgb,var(--swr-accent) 72%,var(--swr-band-tint));
  --swr-band-2: color-mix(in srgb,var(--swr-accent) 94%,black);
  --swr-band-3: color-mix(in srgb,var(--swr-accent) 67%,black);
  color: var(--primary-text-color);
  font-size: var(--signature-name-font-size,14px);
  font-weight: var(--signature-font-weight-normal,400);
  line-height: 1.3;
}
.swr-card * {
  box-sizing: border-box;
}
.swr-card [hidden] {
  display: none !important;
}
.swr-toolbar {
  padding: 16px 16px 0;
}
.swr-tabs {
  display: flex;
  gap: 3px;
  border-radius: var(--signature-control-border-radius, 14px);
  background: var(--swr-track);
  padding: 3px;
}
.swr-tab {
  appearance: none;
  flex: 1;
  border: 0;
  margin: 0;
  background: transparent;
  font: inherit;
  padding: 0 10px;
  min-height: var(--signature-control-height, 40px);
  font-size: var(--signature-secondary-font-size, 13px);
  border-radius: max(0px, calc(var(--signature-control-border-radius, 14px) - 3px));
  color: var(--secondary-text-color);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.swr-tab[aria-pressed="true"] {
  color: var(--primary-text-color);
  background: var(--swr-surface);
  box-shadow: var(--signature-control-box-shadow, 0 1px 4px rgb(0 0 0 / .06));
}
.swr-tab:focus-visible {
  outline: 2px solid var(--swr-accent);
  outline-offset: -2px;
}
.swr-chart {
  position: relative;
  padding: 4px 16px 0;
}
.swr-svg {
  display: block;
  width: 100%;
  max-width: var(--signature-wind-rose-max-size,360px);
  height: auto;
  margin: auto;
}
.swr-grid {
  fill: none;
  stroke: var(--swr-divider);
  stroke-width: .7;
  pointer-events: none;
}
.swr-cardinal {
  fill: var(--secondary-text-color);
  font-size: var(--signature-caption-font-size,12px);
  text-anchor: middle;
  dominant-baseline: middle;
}
.swr-sector {
  fill: var(--swr-accent);
  fill-opacity: .72;
  stroke: var(--swr-accent);
  stroke-width: .6;
  cursor: pointer;
  outline: none;
}
.swr-sector[aria-pressed="true"], .swr-sector:focus-visible {
  fill-opacity: 1;
  stroke: var(--primary-text-color);
  stroke-width: 1.2;
}
.swr-svg[data-speed-bands="true"] .swr-sector {
  fill: transparent;
  pointer-events: all;
}
.swr-band {
  stroke: none;
  pointer-events: none;
}
.swr-band-0 { fill: var(--swr-band-0); background: var(--swr-band-0); }
.swr-band-1 { fill: var(--swr-band-1); background: var(--swr-band-1); }
.swr-band-2 { fill: var(--swr-band-2); background: var(--swr-band-2); }
.swr-band-3 { fill: var(--swr-band-3); background: var(--swr-band-3); }
.swr-legend {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 6px 12px;
  padding: 0 16px 16px;
  color: var(--secondary-text-color);
  font-size: var(--signature-caption-font-size,12px);
  font-variant-numeric: tabular-nums;
}
.swr-legend-item {
  display: flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
}
.swr-swatch {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  flex-shrink: 0;
}
.swr-tooltip {
  position: absolute;
  inset-inline-start: 24px;
  top: 8px;
  width: fit-content;
  max-width: calc(100% - 48px);
  padding: 8px 12px;
  border-radius: var(--signature-tooltip-border-radius,var(--signature-icon-border-radius,12px));
  background: var(--swr-surface);
  border: 1px solid var(--swr-divider);
  box-shadow: var(--signature-tooltip-box-shadow,var(--signature-control-box-shadow,0 1px 4px rgb(0 0 0 / .06)));
  font-size: var(--signature-secondary-font-size,13px);
  text-align: start;
  white-space: pre-line;
  line-height: 1.6;
  pointer-events: none;
  font-variant-numeric: tabular-nums;
}
.swr-status {
  min-height: 240px;
  display: grid;
  place-items: center;
  padding: 24px 16px;
  font-size: var(--signature-secondary-font-size, 13px);
  color: var(--secondary-text-color);
  text-align: center;
}
.swr-footer {
  position: relative;
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 16px 16px;
}
.swr-footer::before {
  content: '';
  position: absolute;
  inset-inline: var(--signature-divider-inset, 16px);
  height: 1px;
  background: var(--swr-divider);
  pointer-events: none;
  top: 0;
}
.swr-label {
  color: var(--secondary-text-color);
  font-size: var(--signature-caption-font-size,12px);
}
.swr-value {
  margin-top: 4px;
  font-size: var(--signature-name-font-size,14px);
  font-weight: var(--signature-font-weight-medium,500);
  font-variant-numeric: tabular-nums;
}
.swr-frequency {
  text-align: right;
}
.swr-footer[data-has-calm="true"] .swr-frequency {
  text-align: center;
}
.swr-calm {
  text-align: right;
}
.swr-calm .swr-value {
  white-space: nowrap;
}
@media (pointer: coarse) {
  .swr-tab {
    min-height: var(--signature-control-touch-height,44px);
  }
}
.signature-weather-badge { position:absolute; inset-block-start:5px; inset-inline-end:5px; z-index:1; pointer-events:none; }

`;var An=new WeakMap;function ll(t,e){let n=O(t);if(n===null&&typeof t=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(t.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+e)%360+360)%360}function La(t,e){if(!Array.isArray(t))return[];let n=[],i=!0;for(let r of t){let a=O(r.lu??r.lc),o=a===null?Date.parse(r.last_updated||r.last_changed):a*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:e(r.s??r.state)}))}return i?n:n.sort((r,a)=>r.time-a.time)}function cl(t,e,n,{directionEntity:i,speedEntity:r,offset:a=0,speedFactor:o=null,calmThreshold:s=0}){let l=La(t?.[i],C=>ll(C,a)),d=r?La(t?.[r],O):[],c=Array(16).fill(0),u=Array.from({length:16},()=>Array(4).fill(0)),f=Array(16).fill(0),m=Array(16).fill(null),b=0,g=0,h=e,y=null,_=null,k=0,A=0;for(;h<n;){for(;b<l.length&&l[b].time<=h;)y=l[b++].value;for(;g<d.length&&d[g].time<=h;)_=d[g++].value;let C=Math.min(n,l[b]?.time??n,d[g]?.time??n),M=C-h;if(!r||_!==null&&_>=0){if(r&&_<=s)k+=M;else if(y!==null){let p=Math.round(y/22.5)%16;if(c[p]+=M,A+=M,r&&M>0&&(f[p]+=_*M,m[p]=Math.max(m[p]??_,_),o!==null)){let N=_*o;u[p][N<5?0:N<10?1:N<20?2:3]+=M}}}h=C}let L=A?c.indexOf(Math.max(...c)):null;return{bins:c,speedBins:u,speedTotals:f,speedMaxima:m,wind:A,calm:k,covered:A+k,dominant:L,start:e,end:n}}function dl(t){let e=wn(t,Ma),n=D("div","swr-card"),i=D("div","swr-toolbar"),r=D("div","swr-tabs");R(r,"role","group"),i.append(r);let a=D("div","swr-chart"),o=D("svg","swr-svg",!0);R(o,"viewBox","0 0 320 320"),R(o,"role","group");for(let S of[39,79,118]){let E=D("circle","swr-grid",!0);R(E,"cx",160),R(E,"cy",160),R(E,"r",S),o.append(E)}let s=D("path","swr-grid",!0);R(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(S,E)=>{let z=D("path","swr-band swr-band-"+E,!0);return R(z,"aria-hidden",!0),o.append(z),z})),d=Array.from({length:16},()=>{let S=D("path","swr-sector",!0);return R(S,"role","button"),o.append(S),S}),c=[[160,22],[298,160],[160,298],[22,160]].map(([S,E])=>{let z=D("text","swr-cardinal",!0);return R(z,"x",S),R(z,"y",E),o.append(z),z}),u=D("div","swr-tooltip");R(u,"role","status"),u.hidden=!0,a.append(o,u);let f=D("div","swr-legend");R(f,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((S,E)=>{let z=D("div","swr-legend-item"),P=D("span","swr-swatch swr-band-"+E),B=D("span");return R(P,"aria-hidden",!0),Z(B,S),z.append(P,B),f.append(z),B}),b=D("div","swr-legend-unit");Z(b,"km/h"),f.append(b);let g=D("div","swr-status");R(g,"role","status");let h=D("div","swr-footer"),y=D("div"),_=D("div","swr-frequency"),k=D("div","swr-calm"),A=D("div","swr-label"),L=D("div","swr-value");y.append(A,L);let C=D("div","swr-label"),M=D("div","swr-value");_.append(C,M);let p=D("div","swr-label"),N=D("div","swr-value");k.append(p,N),h.append(y,_,k),n.append(i,a,f,g,h),e.append(n);let x={host:e,canvas:n,toolbar:i,tabs:r,chart:a,svg:o,sectors:d,bands:l,cardinals:c,tooltip:u,legend:f,legendLabels:m,status:g,footer:h,dominantLabel:A,dominantValue:L,frequencyLabel:C,frequencyValue:M,calm:k,calmLabel:p,calmValue:N,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};x.clearTimer=()=>{clearTimeout(x.timer),x.timer=null},x.active=()=>!x.disposed&&e.isConnected&&!document.hidden&&e.getClientRects().length>0;let T=x.active();return x.resize=new ResizeObserver(()=>{let S=x.active();T!==S&&(T=S,S?x.load():x.clearTimer())}),x.resize.observe(e),x.schedule=()=>{if(x.clearTimer(),x.active()&&x.directionEntity&&typeof x.hass.callWS=="function"){let S=x.cache.get(x.period),E=x.retryAt||(S?.loadedAt||Date.now())+x.refresh*1e3,z=x.inFlight?x.refresh*1e3:Math.max(1e3,E-Date.now());x.timer=setTimeout(()=>{x.active()&&x.load()},z)}},x.dispose=()=>{x.disposed=!0,x.generation++,x.clearTimer(),x.cache.clear(),x.resize.disconnect(),x.connection?.removeEventListener?.("ready",x.retryHistory),document.removeEventListener("visibilitychange",x.visibility),e.remove()},x.retryHistory=()=>{x.phase!=="error"||x.disposed||(x.retryAt=0,x.load())},x.visibility=()=>{document.hidden?x.clearTimer():x.active()&&x.load()},document.addEventListener("visibilitychange",x.visibility),n.addEventListener("click",S=>{S.stopPropagation()}),a.addEventListener("click",S=>{d.includes(S.target)||(x.selected=null,x.hovered=null,x.render())}),d.forEach((S,E)=>{let z=()=>{x.hovered=null,x.selected=x.selected===E?null:E,x.render()};S.addEventListener("pointerenter",P=>{P.pointerType!=="touch"&&(x.hovered=E,x.render())}),S.addEventListener("pointerleave",()=>{x.hovered=null,x.render()}),S.addEventListener("click",P=>{P.stopPropagation(),z()}),S.addEventListener("keydown",P=>{P.key==="Enter"||P.key===" "?(P.preventDefault(),P.stopPropagation(),z()):P.key==="Escape"&&(x.selected=null,x.hovered=null,x.render())})}),x.load=async()=>{if(x.clearTimer(),!x.active())return;if(!x.directionEntity||typeof x.hass.callWS!="function"){x.phase="configuration",x.render();return}let S=x.period,E=x.cache.get(S);if(E&&Date.now()-E.loadedAt<x.refresh*1e3){x.phase="ready",x.render(),x.schedule();return}if(x.retryAt>Date.now()){x.render(),x.schedule();return}if(x.inFlight){x.schedule();return}let z=++x.generation,P=Date.now(),B=P-S*36e5;x.inFlight=!0,x.phase=E?"ready":"loading",x.render();try{let X=await x.hass.callWS({type:"history/history_during_period",start_time:new Date(B).toISOString(),end_time:new Date(P).toISOString(),entity_ids:[...new Set([x.directionEntity,x.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(x.disposed||z!==x.generation)return;x.cache.set(S,{data:cl(X,B,P,x),loadedAt:Date.now()}),x.retryAt=0,x.phase="ready"}catch{if(x.disposed||z!==x.generation)return;x.phase="error",x.retryAt=Date.now()+x.refresh*1e3}finally{!x.disposed&&z===x.generation&&(x.inFlight=!1,x.render(),x.schedule())}},x.format=S=>x.number.format(S),x.duration=(S,E=!1)=>{let z=Math.round(S/6e4);return z<60?x.format(z)+" min":x.format(Math.floor(z/60))+" h"+(z%60?" "+(E?x.format(z%60).padStart(2,x.format(0)):x.format(z%60)+" min"):"")},x.sectorPath=(S,E,z=6)=>{let P=(G,K)=>{let J=(K-90)*Math.PI/180;return[160+G*Math.cos(J),160+G*Math.sin(J)].map(ot=>ot.toFixed(2)).join(" ")},B=S*22.5-9.5,X=S*22.5+9.5;return"M "+P(z,B)+" L "+P(E,B)+" A "+E.toFixed(2)+" "+E.toFixed(2)+" 0 0 1 "+P(E,X)+" L "+P(z,X)+" A "+z.toFixed(2)+" "+z.toFixed(2)+" 0 0 0 "+P(z,B)+" Z"},x.render=()=>{if(x.disposed)return;let S=[x.phase,x.period,x.cache.get(x.period)?.loadedAt,x.selected,x.hovered,x.formatKey,x.inFlight,x.showPeriodButtons].join("|");if(x.renderKey===S)return;x.renderKey=S,i.hidden=!x.showPeriodButtons,Z(A,x.labels.dominant),Z(C,x.labels.frequency),Z(p,x.labels.calmShort),k.hidden=!x.speedEntity,R(h,"data-has-calm",!!x.speedEntity),R(r,"aria-label",x.labels.period),R(o,"aria-label",x.labels.rose),[1,24,168].forEach((G,K)=>{let J=x.tabNodes[K];J||(J=D("button","swr-tab"),J.type="button",r.append(J),x.tabNodes[K]=J,J.addEventListener("click",ot=>{ot.stopPropagation(),x.period!==G&&(x.period=G,x.selected=null,x.hovered=null,x.generation++,x.inFlight=!1,x.retryAt=0,x.load())})),Z(J,x.labels.tabs[K]),R(J,"aria-pressed",x.period===G)}),c.forEach((G,K)=>Z(G,x.labels.cardinals[K]));let E=x.cache.get(x.period),z=E?.data,P=x.phase==="ready"&&z?.wind>0;a.hidden=!P,g.hidden=P,u.hidden=!0;let B=P&&x.speedEntity&&x.speedFactor!==null;if(f.hidden=!B,R(o,"data-speed-bands",!!B),R(f,"aria-label",x.labels.speedBands),R(n,"aria-busy",!!x.inFlight),Z(g,x.phase==="ready"?z?.calm>0?x.labels.calm:x.labels.empty:x.labels[x.phase]||x.labels.loading),Z(L,P?x.labels.directions[z.dominant]:x.phase==="ready"&&z?.calm>0?x.labels.calmShort:"—"),Z(M,P?x.format(z.bins[z.dominant]/z.wind*100)+" %":"—"),Z(N,x.speedEntity&&x.phase==="ready"&&z?.covered>0?x.duration(z.calm,!0):"—"),R(h,"title",z&&x.phase==="ready"?x.labels.coverage+" "+x.duration(z.covered)+" / "+x.duration(z.end-z.start)+(x.speedEntity?" · "+x.labels.calmShort+" "+(z.covered>0?x.duration(z.calm):"—"):""):""),R(h,"aria-description",h.getAttribute("title")),!P)return;let X=x.formatKey+"|"+x.speedUnit+"|"+!!B;if(x.chartData!==z||x.chartKey!==X){x.chartData=z,x.chartKey=X;let G=Math.max(...z.bins);x.sectorDetails=d.map((K,J)=>{let ot=z.bins[J],zt=ot/z.wind*100,it=x.labels.directions[J]+" · "+x.format(zt)+" %",lt=x.speedEntity&&ot?`
`+x.labels.mean+" : "+x.format(z.speedTotals[J]/ot)+(x.speedUnit?" "+x.speedUnit:"")+`
`+x.labels.maximum+" : "+x.format(z.speedMaxima[J])+(x.speedUnit?" "+x.speedUnit:""):"",ct=it+" · "+x.duration(ot)+lt,et=0,ht=qt=>Math.sqrt(36+13888*qt/G);return l[J].forEach((qt,I)=>{let q=B?z.speedBins[J][I]:0;R(qt,"d",q?x.sectorPath(J,ht(et+q),ht(et)):""),et+=q}),R(K,"d",ot?x.sectorPath(J,Math.sqrt(36+13888*ot/G)):""),R(K,"tabindex",ot?0:-1),R(K,"aria-hidden",!ot),R(K,"aria-label",ct),lt?it+`
`+x.labels.duration+" : "+x.duration(ot)+lt:ct})}d.forEach((G,K)=>{R(G,"aria-pressed",x.selected===K),(x.hovered??x.selected)===K&&z.bins[K]&&(Z(u,x.sectorDetails[K]),u.hidden=!1)})},x}function Na(t){An.get(t)?.dispose(),An.delete(t)}function Ta(t,e,n){let i=An.get(t);i||(i=dl(t),An.set(t,i)),i.hass=n;let r=e,a=r.direction_entity||e.entity,o=r.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,d=O(r.direction_offset)??0,c=Math.max(0,O(r.calm_threshold)??0),u=Math.max(60,O(r.refresh_interval)??300),f=[1,24,168].includes(Number(r.hours))?Number(r.hours):24,m=r.show_period_buttons!==!1,b=[a,o,s,d,c].join("|"),g=i.connection!==n.connection;g&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==b||g)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=b,i.connection=n.connection,i.loadKey=null),i.directionEntity=a,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.offset=d,i.calmThreshold=c,i.refresh=u,(!i.period||i.defaultPeriod!==f||!m&&i.period!==f)&&(i.period=f,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=f,i.showPeriodButtons=m;let h=Be(n),y=h.toLowerCase().startsWith("fr"),_=n.locale?.number_format,k=h+"|"+_;i.formatKey!==k&&(i.number=kn(n,{maximumFractionDigits:1}),i.formatKey=k),(!i.labels||i.french!==y)&&(i.french=y,i.labels=y?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"});let A=r.color;if(i.colorInput!==A){i.colorInput=A;let C=$(A,null);C?i.canvas.style.setProperty("--swr-accent",C):i.canvas.style.removeProperty("--swr-accent")}let L=b+"|"+f+"|"+u;i.active()?i.loadKey!==L||!i.timer&&!i.inFlight?(i.loadKey=L,i.load()):i.render():i.clearTimer(),_n(i,n,e)}var ul={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},Ve=new Map,He=(t,e,n)=>Math.min(n,Math.max(e,t));function Ue(t,e,n){let i=Math.floor(He(O(n)??0,0,6)),r=t.locale?.number_format,a=r==="system"?void 0:ul[r]??t.locale?.language??t.language,o=JSON.stringify([a,r,i]);return Ve.has(o)||(Ve.size>=48&&Ve.clear(),Ve.set(o,new Intl.NumberFormat(a,{useGrouping:r!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),Ve.get(o).format(Object.is(e,-0)?0:e)}var Pa=`:host {display:block; min-width:0}
ha-card { display:block; }
ha-card {
  --sf-padding:14px;
  --sf-vertical-inset:calc(2 * var(--sf-padding) + 2px);
  --sf-name-row:max(17px,calc(var(--signature-name-font-size,14px)*1.2));
  --sf-value-row:max(34px,calc(var(--signature-value-font-size,28px)*1.2));
  --sf-secondary-row:max(16px,calc(var(--signature-secondary-font-size,13px)*1.2));
  --sf-node-height:max(76px,calc(var(--sf-name-row) + var(--sf-value-row) + var(--sf-secondary-row) + 8px));
  --sf-row-height:max(var(--sf-node-height),calc((var(--sf-full-height) - var(--sf-vertical-inset)) / 3));
  --sf-diagram-height:calc(3 * var(--sf-row-height));
  height:calc(var(--sf-diagram-height) + var(--sf-vertical-inset))!important;
  padding:var(--sf-padding);
  box-sizing:border-box;
  border-radius: var(--signature-card-border-radius, 22px) !important;
border: 1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color) 5%, transparent)) !important;
box-shadow: var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / .035)));
  background: var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)));
}
ha-card[data-sf-rows="2"] {
  --sf-diagram-height:calc(2 * var(--sf-row-height));
}
ha-card[data-sf-rows="1"] {
  --sf-diagram-height:var(--sf-node-height);
}
ha-card[data-compact] {
  padding-inline:10px
}
ha-card[data-compact] .sf-node {
  gap:8px
}
.sf-canvas {
  position:relative;
  width:100%;
  height:100%;
  font-family: var(--signature-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  color:var(--primary-text-color);
  font-weight:var(--signature-font-weight-normal,400);
  --sf-surface: var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)));
}
.sf-canvas * {
  box-sizing:border-box
}
.sf-wires {
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
  pointer-events:none;
  overflow:visible
}
.sf-line,.sf-arrow {
  fill:none;
  stroke:var(--sf-color);
  stroke-width:1.7;
  stroke-linejoin:round;
  stroke-linecap:round
}
.sf-line {
  opacity:.35
}
.sf-flow {
  offset-distance:0%;
  offset-rotate:auto 0deg;
  offset-anchor:0px 0px;
  transition:offset-rotate .18s ease
}
.sf-edge[data-direction="-1"] .sf-flow {
  offset-rotate:auto 180deg
}
.sf-edge[data-direction="0"] .sf-flow {
  display:none
}
.sf-junction {
  fill:var(--secondary-text-color)
}
.sf-node {
  position:absolute;
  display:grid;
  grid-template-columns:36px minmax(0,1fr);
  gap:10px;
  align-items:center;
  min-height:var(--sf-node-height);
  padding:2px 0;
  border-radius:16px;
  background:var(--sf-surface);
  text-align:left;
  line-height:1.2;
  cursor:pointer
}
.sf-node[hidden] {
  display:none
}
.sf-content {
  display:grid;
  grid-template-rows:var(--sf-name-row) var(--sf-value-row) var(--sf-secondary-row);
  gap:2px;
  min-width:0;
  align-items:start
}
.sf-label {
  font-size: var(--signature-name-font-size, 14px);
font-weight: var(--signature-font-weight-semibold, 600);
letter-spacing: -.2px;
  white-space:nowrap;
  overflow:hidden;
  text-overflow:ellipsis
}
.sf-icon {
  position:relative;
  overflow:hidden;
  display:flex;
  align-items:center;
  justify-content:center;
  width:36px;
  height:36px;
  border-radius:var(--signature-icon-border-radius,12px);
  color:var(--sf-color);
  background:color-mix(in srgb,var(--sf-color) 16%,var(--sf-surface))
}
.sf-icon>ha-ripple {
  position:absolute;
  inset:0;
  border-radius:inherit;
  pointer-events:none
}
.sf-icon ha-icon {
  --mdc-icon-size:22px
}
.sf-value {
  font-size: var(--signature-value-font-size, 28px);
font-weight: var(--signature-font-weight-medium, 500);
letter-spacing: -.7px;
  white-space:nowrap;
  line-height:var(--sf-value-row);
  font-variant-numeric:tabular-nums;
  border-radius:6px
}
.sf-unit {
  font-size: var(--signature-value-unit-font-size, 16px);
font-weight: var(--signature-font-weight-normal, 400);
letter-spacing: 0;
color: var(--secondary-text-color);
}
.sf-secondary {
  font-size: var(--signature-secondary-font-size, 13px);
color: var(--secondary-text-color);
  white-space:nowrap;
  pointer-events:none
}
.sf-secondary.sf-detail {
  pointer-events:auto;
  cursor:pointer;
  border-radius:4px
}
.sf-node:focus,.sf-value:focus,.sf-detail:focus {
  outline:none
}
.sf-canvas[data-sf-keyboard] .sf-node:focus-visible,.sf-canvas[data-sf-keyboard] .sf-value:focus-visible,.sf-canvas[data-sf-keyboard] .sf-detail:focus-visible {
  outline: 2px solid var(--sf-color);
outline-offset: 3px;
}
.sf-slot-1 {
  width:180px;
  top:0;
  left:calc(50% - 90px)
}
.sf-slot-2 {
  background:transparent;
  width:min(170px,calc(50% - 20px));
  top:var(--sf-middle-position);
  transform:translateY(-50%);
  left:0
}
.sf-slot-5 {
  width:140px;
  top:var(--sf-middle-position);
  transform:translateY(-50%);
  right:0
}
.sf-slot-3 {
  width:180px;
  bottom:0;
  left:calc(50% - 90px)
}
.sf-slot-4,.sf-slot-6 {
  width:140px;
  right:0
}
.sf-slot-4 {
  top:0;
  /* The wire may cross the unused detail row, below all visible content. */
  background:transparent
}
.sf-slot-6 {
  bottom:0
}
.sf-slot-4 .sf-value,.sf-slot-6 .sf-value {
  font-size:max(16px,calc(var(--signature-value-font-size,28px) - 4px))
}
.sf-slot-4 .sf-unit,.sf-slot-6 .sf-unit {
  font-size:var(--signature-secondary-font-size,13px)
}
.sf-narrow .sf-slot-1,.sf-narrow .sf-slot-3 {
  background:transparent;
  left:0;
  width:min(170px,calc(50% - 20px))
}
.sf-small .sf-node {
  grid-template-columns:28px minmax(0,1fr);
  gap:8px
}
.sf-small .sf-icon {
  width:28px;
  height:28px;
  border-radius:var(--signature-icon-small-border-radius,max(0px,calc(var(--signature-icon-border-radius,12px) - 2px)))
}
.sf-small .sf-icon ha-icon {
  --mdc-icon-size:20px
}
.sf-small .sf-slot-5 {
  width:112px
}
.sf-small .sf-slot-3,.sf-small .sf-slot-1 {
  width:min(140px,calc(50% - 20px))
}
.sf-small .sf-value {
  font-size:max(18px,calc(var(--signature-value-font-size,28px) - 2px))
}
.sf-small .sf-slot-4,.sf-small .sf-slot-6 {
  width:112px
}
.sf-small .sf-slot-4 .sf-value,.sf-small .sf-slot-6 .sf-value {
  font-size:max(16px,calc(var(--signature-value-font-size,28px) - 8px))
}
.sf-small .sf-slot-4 .sf-unit,.sf-small .sf-slot-6 .sf-unit {
  font-size:var(--signature-caption-font-size,12px)
}
@media(prefers-reduced-motion:reduce) {
  .sf-flow {
    transition:none
  }
}

.sf-alert{position:absolute;top:-3px;right:-3px;pointer-events:none}
.sf-icon:has(.signature-alert-badge){overflow:visible}
`,ja=`
:host{display:block;min-width:0;position:relative;overflow:visible;z-index:1}
ha-card{display:block;position:relative;overflow:visible;box-sizing:border-box;height:50px;min-height:50px;padding:10px;
  border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--primary-text-color) 5%,transparent));border-radius:var(--signature-card-border-radius,22px);
  box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0 / .035)));background:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));}
.seb-alert{position:absolute;top:2px;right:2px}
.seb-bar {
  display: flex;
  width: 100%;
  height: 28px;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  z-index: 1;
}
.seb-segment {
  appearance: none;
  flex: 1 1 0;
  min-width: 0;
  padding: 0;
  margin: 0;
  border: 0;
  border-radius: 0;
  color: #fff;
  background: color-mix(in srgb, var(--seb-color) 80%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff))));
  font-family: var(--signature-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  font-size: var(--signature-caption-font-size, 12px);
  font-weight: var(--signature-font-weight-semibold, 600);
  font-variant-numeric: tabular-nums;
  line-height: 28px;
  white-space: nowrap;
  cursor: default;
  container-type: inline-size;
}
.seb-segment:focus-visible {
  outline: 2px solid var(--primary-text-color, #222);
  outline-offset: -2px;
}
.seb-tooltip {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 10px;
  max-width: calc(100% - 20px);
  box-sizing: border-box;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)));
  border: 1px solid var(--divider-color, #8884);
  box-shadow: 0 2px 10px rgb(0 0 0 / .15);
  color: var(--primary-text-color, #222);
  font-family: var(--signature-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  font-size: var(--signature-caption-font-size, 12px);
  line-height: 1.4;
  pointer-events: none;
  z-index: 100;
}
.seb-empty {
  display: block;
  width: 100%;
  line-height: 28px;
  text-align: center;
  color: var(--secondary-text-color, #666);
}
[hidden] { display: none !important; }
@container (max-width: 48px) { .seb-label { visibility: hidden; } }
`;var Cn=[1,2,3,4,5,6];function tt(t,e,n){let i=String(n);t.getAttribute(e)!==i&&t.setAttribute(e,i)}function $e(t,e){t.textContent!==e&&(t.textContent=e)}function pt(t,e,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",t):document.createElement(t);return e&&tt(i,"class",e),i}function Ia(t){let e=pt("style");e.textContent=Pa;let n=pt("ha-card"),i=pt("div","sf-canvas");tt(i,"role","group");let r=pt("svg","sf-wires",!0);tt(r,"aria-hidden",!0),i.append(r),n.append(i),t.replaceChildren(e,n);let a={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o=u=>{u.key==="Tab"&&tt(i,"data-sf-keyboard","")},s=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",o,!0),document.addEventListener("pointerdown",s,!0),a.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let l=typeof IntersectionObserver!="function",d=u=>{let f=(u.animation?.currentTime??0)%1e3/1e3;return u.motionDirection<0?1-f:f},c=(u,f)=>{u.animation.currentTime=Math.min((u.motionDirection<0?1-f:f)*1e3,999.9999)};a.updateMotion=u=>{if(!u.direction||u.hidden||!u.length||!u.speed){u.particles.forEach(y=>{tt(y.flow,"display","none"),a.motionPreference?.matches?(y.animation?.cancel(),y.animation=null):y.animation&&y.animation.playState!=="paused"&&y.animation.pause()});return}if(!a.motionPreference?.matches&&(!l||document.hidden)){for(let{animation:y}of u.particles)y&&y.playState!=="paused"&&y.pause();return}let f=Math.min(u.demand,Math.max(1,Math.floor(u.length/14))),m=u.count!==f||u.spacedLength!==u.length,b=u.particles[0]?.animation?d(u.particles[0]):0;for(;u.particles.length<f;){let y=pt("g","sf-flow",!0),_=pt("path","sf-arrow",!0);tt(_,"d","M-3 -3 L0 0 L-3 3"),y.appendChild(_),y.style.setProperty("offset-path",u.motion),u.group.appendChild(y),u.particles.push({flow:y})}let g=u.direction<0?"reverse":"normal",h=u.speed/u.length;u.particles.forEach((y,_)=>{if(tt(y.flow,"display",_<f?"inline":"none"),a.motionPreference?.matches){y.animation?.cancel(),y.animation=null;let A=(_+.5)/f*100+"%";y.flow.style.getPropertyValue("offset-distance")!==A&&y.flow.style.setProperty("offset-distance",A);return}if(_>=f){y.animation&&y.animation.playState!=="paused"&&y.animation.pause();return}y.flow.style.getPropertyValue("offset-distance")!=="0%"&&y.flow.style.setProperty("offset-distance","0%");let k=m||!y.animation?(b+_/f)%1:d(y);y.animation?(y.motionDirection!==u.direction||m)&&(y.motionDirection!==u.direction&&y.animation.effect.updateTiming({direction:g}),y.motionDirection=u.direction,c(y,k)):(y.animation=y.flow.animate([{offsetDistance:"0%"},{offsetDistance:"100%"}],{duration:1e3,iterations:1/0,easing:"linear",direction:g}),y.motionDirection=u.direction,y.rate=null,c(y,k)),y.rate!==h&&(y.animation.updatePlaybackRate(h),y.rate=h),y.animation.playState==="paused"&&y.animation.play()}),u.count=f,u.spacedLength=u.length},a.motionChanged=()=>Object.values(a.edges).forEach(a.updateMotion),a.motionPreference?.addEventListener("change",a.motionChanged),a.fitValues=u=>{typeof requestAnimationFrame=="function"&&((u===void 0?Cn:[u]).forEach(f=>a.fitTargets.add(f)),a.fitFrame===void 0&&(a.fitFrame=requestAnimationFrame(()=>{delete a.fitFrame;let f=[...a.fitTargets].filter(g=>!a.nodes[g].el.hidden),m=f.map(g=>a.nodes[g]);a.fitTargets.clear(),m.forEach(g=>{g.number.style.fontSize=""});let b=m.map(g=>{let h=g.number.getBoundingClientRect().width,y=g.value.parentElement.getBoundingClientRect().width-g.unit.getBoundingClientRect().width-2;return h>y&&y>0?parseFloat(getComputedStyle(g.value).fontSize)*y/h:null});m.forEach((g,h)=>{b[h]!==null&&(g.number.style.fontSize=b[h]+"px")}),a.updateLeftConnections(f)})))},a.updateLeftConnections=(u=[1,2,3])=>{if(!a.center)return;let f=u.filter(y=>[1,2,3].includes(y)&&!a.edges[y].hidden&&(y===2||i.classList.contains("sf-narrow")));if(!f.length)return;let{x:m,y:b}=a.center,g=i.getBoundingClientRect().left;f.map(y=>{let _=a.nodes[y],k=y===2?b:a.center[y],A=(_.unit.textContent?_.unit:_.number).getBoundingClientRect().right,L=Math.min(m-10,A-g+12);return[y,y===2?[[L,b],[m,b]]:[[L,k],[m,k],[m,b]]]}).forEach(([y,_])=>a.route(y,_))},a.draw=()=>{let u=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",u);let f=i.getBoundingClientRect();if(!f.width||!f.height)return;let m=f.width-(u?8:0);i.classList.toggle("sf-narrow",m<460),i.classList.toggle("sf-small",m<352);let b=C=>{let M=a.nodes[C].el.getBoundingClientRect();return{left:M.left-f.left,right:M.right-f.left,top:M.top-f.top,bottom:M.bottom-f.top,cx:(M.left+M.right)/2-f.left,cy:(M.top+M.bottom)/2-f.top}},g=b(1),h=b(3),y=b(5),_=f.width/2,k=f.height*a.middlePosition/100;a.center={x:_,y:k,1:g.cy,3:h.cy},tt(r,"viewBox","0 0 "+f.width+" "+f.height);let A=a.route=(C,M)=>{let p=a.edges[C],N=M.map((z,P)=>(P?"L":"M")+z.join(" ")).join(" ");if(p.line.getAttribute("d")===N)return;let x=p.length&&p.points?.length===M.length&&p.points.slice(1).every((z,P)=>z[0]===M[P+1][0]&&z[1]===M[P+1][1]),T=p.particles[0],S=x&&T?.animation?(1-d(T))*p.length:null;tt(p.line,"d",N);let E='path("'+N+'")';p.motion=E,p.particles.forEach(z=>z.flow.style.setProperty("offset-path",E)),p.length=M.slice(1).reduce((z,P,B)=>z+Math.hypot(P[0]-M[B][0],P[1]-M[B][1]),0),p.points=M,p.start=M[0][0],S!==null&&p.length&&c(T,Math.max(0,Math.min(1,1-S/p.length))),a.updateMotion(p)},L=i.classList.contains("sf-narrow");!a.edges[1].hidden&&!L&&A(1,[[_,g.bottom],[_,k]]),a.updateLeftConnections(),a.edges[5].hidden||A(5,[[_,k],[y.left,k]]),!a.edges[3].hidden&&!L&&A(3,[[_,h.top],[_,k]]);for(let C of[4,6]){if(a.edges[C].hidden)continue;let M=b(C);if(C===4){let p=a.nodes[C],N=Math.max(0,p.label.getBoundingClientRect().top-f.top-M.top),x=Math.max(p.number.getBoundingClientRect().bottom,p.unit.textContent.trim()?p.unit.getBoundingClientRect().bottom:-1/0,p.secondary.textContent.trim()?p.secondary.getBoundingClientRect().bottom:-1/0)-f.top,T=Math.max(0,M.bottom-x-N);A(C,[[M.cx,M.bottom-T],[M.cx,y.top-T]])}else A(C,[[M.cx,M.top],[M.cx,y.bottom]])}a.fitValues(),tt(a.junction,"cx",_),tt(a.junction,"cy",k)};for(let u of Cn){let f=pt("div","sf-node sf-slot-"+u),m=pt("span","sf-icon"),b=pt("ha-icon");b.setAttribute("aria-hidden","true"),m.appendChild(b),m.appendChild(pt("ha-ripple"));let g=pt("span","sf-content"),h=pt("span","sf-label"),y=pt("span","sf-value"),_=pt("span"),k=pt("span","sf-unit");y.append(_,k);let A=pt("span","sf-secondary");for(let M of[f,y,A])M.dataset.pinIndex=String(u);g.append(h,y,A),f.append(m,g),i.appendChild(f),a.nodes[u]={el:f,icon:b,label:h,value:y,number:_,unit:k,secondary:A,iconBox:m};let L=pt("path","sf-line",!0),C=pt("g","sf-edge",!0);C.appendChild(L),r.appendChild(C),a.edges[u]={group:C,line:L,particles:[]}}return a.junction=pt("circle","sf-junction",!0),tt(a.junction,"r",3),r.appendChild(a.junction),typeof ResizeObserver=="function"&&(a.observer=new ResizeObserver(a.draw),a.observer.observe(i)),typeof IntersectionObserver=="function"&&(a.visibilityObserver=new IntersectionObserver(u=>{let{intersectionRect:f}=u.at(-1),m=f.width>0&&f.height>0;l!==m&&(l=m,a.motionChanged())},{threshold:Number.EPSILON}),a.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",a.motionChanged),a.dispose=()=>{a.observer?.disconnect(),a.visibilityObserver?.disconnect(),a.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",a.motionChanged),a.fitFrame!==void 0&&cancelAnimationFrame(a.fitFrame),a.motionPreference?.removeEventListener("change",a.motionChanged),document.removeEventListener("keydown",o,!0),document.removeEventListener("pointerdown",s,!0),Object.values(a.edges).forEach(u=>u.particles.forEach(f=>f.animation?.cancel()))},a}var zn=new WeakMap,pl=["imports","solar","discharges","exports","charges"],ml=["#4F91C5","#D29A36","#246B50"],fl=/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/;function hl(t){let e={};for(let i of pl){let r=t[i]??[];if(!Array.isArray(r)||r.some(a=>typeof a!="string"||a.length>200||!fl.test(a)))return null;e[i]=[...new Set(r)]}let n=Object.values(e).flat();return!n.length||n.length>16||new Set(n).size!==n.length?null:{groups:e,ids:n}}function gl(t,e){if(!t||!e||t.ids.some(c=>!Number.isFinite(e.get(c))||e.get(c)<0))return null;let n=c=>t.groups[c].reduce((u,f)=>u+e.get(f),0),i=n("imports"),r=n("discharges"),a=i+n("solar")+r-n("exports")-n("charges");if(!(a>0)||!Number.isFinite(a))return null;let o=Math.min(i,a),s=Math.max(0,a-o),l=Math.min(r,s),d=Math.max(0,s-l);return{total:a,values:[o,d,l],selfSufficiency:100*s/a}}function bl(t){let e=v("style");e.textContent=ja;let n=v("ha-card"),i=v("div","seb-bar"),r=v("div","seb-tooltip"),a=v("span","seb-empty");i.setAttribute("role","group"),r.setAttribute("role","tooltip"),r.id="seb-tooltip",a.textContent="—";let o=v("span","seb-alert");n.append(i,r,a,o),t.replaceChildren(e,n);let s={card:n,bar:i,tooltip:r,empty:a,alert:o,buttons:[],active:null,timer:null},l=()=>{r.hidden=!0,s.active=null};s.show=u=>{let f=s.buttons[u];if(!s.balance||f.hidden)return l();s.active=u,r.textContent=f.getAttribute("aria-label"),r.hidden=!1};for(let u=0;u<3;u++){let f=v("button","seb-segment"),m=v("span","seb-label");f.setAttribute("aria-describedby",r.id),f.append(m),i.append(f),f.addEventListener("pointerenter",b=>{b.pointerType!=="touch"&&s.show(u)}),f.addEventListener("pointerleave",b=>{b.pointerType!=="touch"&&t.activeElement!==f&&l()}),f.addEventListener("focus",()=>s.show(u)),f.addEventListener("blur",l),f.addEventListener("click",b=>{b.stopPropagation(),s.show(u)}),s.buttons.push(f)}let d=u=>{u.composedPath().includes(n)||l()},c=()=>{clearTimeout(s.timer),document.hidden||En(s)};return document.addEventListener("pointerdown",d),document.addEventListener("visibilitychange",c),n.addEventListener("keydown",u=>{u.key==="Escape"&&l()}),s.dispose=()=>{s.disposed=!0,clearTimeout(s.timer),document.removeEventListener("pointerdown",d),document.removeEventListener("visibilitychange",c)},l(),s}function Fa(t){let{hass:e,config:n,balance:i}=t,r=(e.locale?.language||e.language||"").startsWith("fr"),a=r?["Réseau","Solaire","Batterie"]:["Grid","Solar","Battery"];if(t.bar.setAttribute("aria-label",n.name||(r?"Répartition de la consommation maison":"House energy balance")),t.empty.hidden=!!i,t.bar.hidden=!i,!i){t.tooltip.hidden=!0,t.active=null;return}for(let[o,s]of i.values.entries()){let l=Ue(e,100*s/i.total,1)+" %",d=n.segments?.[o]||{},c=t.buttons[o];c.hidden=s<=0,c.style.flexGrow=String(100*s/i.total),c.style.setProperty("--seb-color",d.color||ml[o]),c.setAttribute("aria-label",(d.name||a[o])+" · "+Ue(e,s,1)+" "+(n.unit||"kWh")+" · "+l),c.firstElementChild.textContent=l}t.active!==null&&t.show(t.active)}function En(t){clearTimeout(t.timer);let{hass:e,sources:n,config:i}=t,r=i.time_zone||e.config?.time_zone||"UTC",a=Date.now(),o;try{o=kt(a,r)}catch{o=null}let s=JSON.stringify([n?.groups,r,o,e.user?.id]),l=e.connection||e;if((t.key!==s||t.connection!==l)&&Object.assign(t,{key:s,connection:l,request:null,balance:null}),Fa(t),!n||o===null||document.hidden||typeof e.callWS!="function")return;let d=un(e,n.ids,r,a);t.request!==d&&(t.request=d,d.then(c=>{if(!(t.disposed||t.request!==d||t.key!==s)){if(kt(Date.now(),r)!==o)return En(t);t.balance=gl(n,c),Fa(t)}})),t.timer=setTimeout(()=>En(t),6e4-a%6e4+10)}function Pi(t,e,n){let i=zn.get(t);(!i||i.card.parentNode!==t)&&(ji(t),i=bl(t),zn.set(t,i)),i.config=e,i.hass=n,i.sources=hl(e);let r=[...new Set([e.entity,...i.sources?.ids??[],...Object.keys(e.alert_manager?.entities||{})].filter(Boolean))],a=at(n,e,r);i.alert.replaceChildren(...a?[a]:[]),vt(i.card,n,e,r),En(i)}function ji(t){zn.get(t)?.dispose(),zn.delete(t)}var Mn=new WeakMap,Ra=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function yl(t,e){if(typeof t!="string")return;if(Ra.test(t.trim()))return t.trim();if(!/{[{%#]/.test(t))return;let n=t.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&e}function Da(t,e,n,i,r){let a=n[i],o=yl(a,r),s=o&&t.states?.[o],l=typeof a=="string"&&Ra.test(a.trim()),d=e[i+"_unit"],c,u="";if(l){let f=O(s?.state),m=f===null?null:O(f*(O(e[i+"_scale"])??1));if(m!==null){let b=e[i+"_precision"]??t.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision;c=Ue(t,m,b),u=String(d??s.attributes?.unit_of_measurement??"")}else{let b=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),g=(t.locale?.language||t.language||"").startsWith("fr");c=b?i==="primary"?"—":g?"Indisponible":"Unavailable":s.state}}else{let f=e[i];c=String((f&&typeof f=="object"?f.text:f)??"").trim(),c?u=String(d??""):i==="primary"&&(c="—")}return{entity:o,state:s,direct:l,value:c,unit:u}}function xl(t,e,n,i,r){let a=e.flow_entity?t.states?.[e.flow_entity]:i.direct?i.state:void 0,o=O(a?.state),s=O(e.flow_scale)??(e.flow_entity?1:O(e.primary_scale)??1),l=o===null?null:O(o*s*(e.invert_flow===!0?-1:1)),d=String(e.flow_unit??(e.flow_entity?a?.attributes?.unit_of_measurement:e.primary_unit??i.state?.attributes?.unit_of_measurement)??"").trim(),c=Math.max(0,O(e.deadband??n.deadband)??0),u=e.animate===!1||l===null||Math.abs(l)<=c?0:Math.sign(l),f=(_,k)=>O(e.animation?.[_])??O(n.animation?.[_])??k,m=He(Math.floor(f("max_arrows",5)),1,12),b=Math.max(1,f("reference",1e4)),g=d==="kW"?1e3:d==="MW"?1e6:1,h=1+(m-1)*Math.min(1,Math.abs(l??0)*g/b),y=r===void 0||Math.abs(h-r)>.6?Math.round(h):r;return{direction:u,demand:He(y,1,m),speed:Math.max(1,f("speed",24))}}function Ii(t,e,n,i,r,a){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:r[a+"tap_action"]??o,hold_action:r[a+"hold_action"]??o,double_tap_action:r[a+"double_tap_action"]??{action:"none"}};Q(t,e,n,i,s);let l=Object.values(s).some(d=>(d?.action??d)!=="none");return tt(t,"aria-disabled",!l),tt(t,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function Oa(t,e,n,i){let r=n.alert_manager?.show_badge===!1?null:Ge(e,n,i),a=r?JSON.stringify([r.id,r.state,r.icon,r.color,r.truncated,n.alert_manager?.color_badge,e.locale?.language,e.language]):null;t.badgeKey!==a&&(t.badgeKey=a,t.badge?.remove(),t.badge=r&&at(e,n,i),t.badge&&t.iconBox.append(t.badge))}function Wa(t,e,n,i=e){let r=Mn.get(t);(!r||r.host.parentNode!==t)&&(Ln(t),r=Ia(t),Mn.set(t,r));let a=r.hass,o=r.config===e&&r.original===i&&a&&a.language===n.language&&a.locale===n.locale&&a.entities===n.entities&&a.user===n.user&&a.connection===n.connection;r.config=e,r.original=i,r.hass=n;let s=e.slots||{},l=g=>!!(s[g]&&s[g].enabled!==!1),d=(n.locale?.language||n.language||"").startsWith("fr"),c=l(1)||l(4),u=l(3)||l(6),f=c===u?50:c?75:25,m=He(O(e.height)??310,280,600),b=!r.drawn||f!==r.middlePosition||m!==r.height;r.middlePosition=f,r.height=m,r.host.style.setProperty("--sf-full-height",m+"px"),tt(r.host,"data-sf-rows",1+Number(c)+Number(u)),r.canvas.style.setProperty("--sf-middle-position",f+"%"),tt(r.canvas,"aria-label",e.name||(d?"Flux":"Flows"));for(let g of Cn){let h=r.nodes[g],y=r.edges[g],_=s[g]||{},k=i.slots?.[g]||_,A=!l(g),L=A||[4,6].includes(g)&&!l(5);if((h.el.hidden!==A||y.hidden!==L)&&(b=!0),h.el.hidden=A,y.hidden=L,tt(y.group,"display",L?"none":"inline"),A){y.wasHidden=!0,r.updateMotion(y);continue}if(o&&h.sourceIds&&h.sourceIds.every((B,X)=>n.states?.[B]===h.sourceStates[X])){Oa(h,n,e,h.sourceIds);continue}let C=Da(n,_,k,"primary",e.entity),M=Da(n,_,k,"secondary",e.entity),p=M.value+(M.unit?" "+M.unit:""),N=String(_.name??C.state?.attributes?.friendly_name??(d?"Emplacement ":"Slot ")+g),x=$(_.color,"var(--secondary-text-color, #676767)"),T=_.icon||C.state?.attributes?.icon||"mdi:flash",S=xl(n,_,e,C,y.demand),E=y.wasHidden!==L||y.direction!==S.direction||y.speed!==S.speed||y.demand!==S.demand;Object.assign(y,S,{wasHidden:L}),h.el.style.getPropertyValue("--sf-color")!==x&&(h.el.style.setProperty("--sf-color",x),y.group.style.setProperty("--sf-color",x)),(h.number.textContent!==C.value||h.unit.textContent!==(C.unit?" "+C.unit:""))&&r.fitValues(g),g===4&&h.secondary.textContent!==p&&(b=!0),$e(h.label,N),$e(h.number,C.value),$e(h.unit,C.unit?" "+C.unit:""),$e(h.secondary,p),tt(h.secondary,"title",p),tt(h.icon,"icon",T),tt(y.group,"data-direction",S.direction),E&&r.updateMotion(y);let z=[...new Set([C.entity,M.entity,_.flow_entity].filter(Boolean))];h.sourceIds=z,h.sourceStates=z.map(B=>n.states?.[B]),Oa(h,n,e,z),tt(h.el,"aria-label",[N,C.value+(C.unit?" "+C.unit:""),p].filter(Boolean).join(" · ")),tt(h.value,"aria-label",(d?"Ouvrir les détails":"Show details")+" · "+N),Ii(h.el,n,t.host,C.entity,_,""),Ii(h.value,n,t.host,C.entity,_,"primary_");let P=Ii(h.secondary,n,t.host,M.entity,_,"secondary_");h.secondary.classList.toggle("sf-detail",!!p&&P),p||tt(h.secondary,"tabindex",-1)}vt(r.host,n,e,dt(i)),tt(r.junction,"display",[1,2,3,5].some(l)?"inline":"none"),b&&r.draw(),r.drawn=!0}function Ln(t){Mn.get(t)?.dispose(),Mn.delete(t),ji(t)}var vl=t=>typeof t=="number"?t*1e3:Date.parse(t);function Fi(t){return Array.isArray(t)?t.map(e=>({at:vl(e.lu??e.last_updated??e.lc??e.last_changed),state:e.s??e.state})).filter(e=>Number.isFinite(e.at)).sort((e,n)=>e.at-n.at):[]}async function qa(t,e,n,i=Date.now()){let r=i-n*36e5,a=[...new Set([e.entity,e.conductivity_entity,e.running_entity].filter(Boolean))],o=await t.callWS({type:"history/history_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),entity_ids:a,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(!o||typeof o!="object"||Array.isArray(o))throw Error("Invalid recorder history");let s=Fi(o[e.running_entity]),l=s.filter((d,c)=>d.at>r&&d.at<=i&&d.state==="on"&&s[c-1]?.state!=="on").map(d=>d.at);return{start:r,end:i,starts:l,hours:n,humidity:Fi(o[e.entity]),conductivity:Fi(o[e.conductivity_entity])}}function Ba(t,e,n,i){let r=t.getContext("2d");if(!r)return!1;let{width:a,height:o}=t;r.clearRect(0,0,a,o);let s=n.filter(({at:g})=>g<=e.end).map(({at:g,state:h})=>({at:Math.max(g,e.start),value:O(h)})),l=s.filter(({value:g})=>g!==null).map(({value:g})=>g);if(!l.length)return!1;let d=l.reduce((g,h)=>Math.min(g,h),1/0),c=l.reduce((g,h)=>Math.max(g,h),-1/0),u=g=>(g-e.start)*a/(e.end-e.start),f=g=>c===d?o/2:5+(c-g)*(o-13)/(c-d),m=[[]];for(let g of s)g.value===null?m.at(-1).length&&m.push([]):m.at(-1).push(g);let b=m.at(-1);b.length&&b.push({at:e.end,value:b.at(-1).value});for(let g of m.filter(h=>h.length)){let h=()=>{r.moveTo(u(g[0].at),f(g[0].value));for(let y of g.slice(1))r.lineTo(u(y.at),f(y.value))};r.globalAlpha=.14,r.fillStyle=i,r.beginPath(),h(),r.lineTo(u(g.at(-1).at),o),r.lineTo(u(g[0].at),o),r.fill(),r.globalAlpha=1,r.strokeStyle=i,r.lineWidth=3,r.beginPath(),h(),r.stroke()}r.setLineDash([5,6]),r.strokeStyle="#888",r.lineWidth=1.5;for(let g of e.starts)r.beginPath(),r.moveTo(u(g),0),r.lineTo(u(g),o),r.stroke();return r.setLineDash([]),!0}function Va(t,e,n,i,r){let a=Pt(i,{weekday:"short",timeZone:n}),o=Array.from({length:r},(d,c)=>{let u=pe(e,c-r,n);return{at:u,day:Wt(u,n),label:a.format(u).replace(/\.$/,""),seconds:0}}),s=new Map(o.map(d=>[d.day,d])),l=t.filter(d=>{let c=s.get(Wt(d.start,n));return c?(c.seconds+=d.seconds,!0):!1});return{bins:o,history:l,seconds:o.reduce((d,c)=>d+c.seconds,0)}}var Ha=`
:host {
  display: block;
  --surface: var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)));
  --edge: var(--signature-card-border-color, color-mix(in srgb, currentColor 5%, transparent));
  --control: var(--signature-control-background, color-mix(in srgb, currentColor 5%, var(--surface)));
  --radius: var(--signature-card-border-radius, 22px);
  --control-radius: var(--signature-control-border-radius, 14px);
  --touch: var(--signature-control-touch-height, 44px);
  --inset: 10px;
  color: var(--primary-text-color);
  font: var(--signature-name-font-size, 14px)/1.2 var(--signature-font-family, -apple-system, BlinkMacSystemFont, Roboto, sans-serif);
}
[hidden] { display: none !important; }
*, *::before, *::after { box-sizing: border-box; }
button, select { font: inherit; color: inherit; border: 0; background: none; }
button, select, summary { cursor: pointer; }
button:disabled, select:disabled { opacity: .48; cursor: default; }
:is(button, select, summary):focus-visible { outline: 2px solid var(--primary-color, #2196f3); outline-offset: -2px; }
h2, h3, p { margin: 0; }
h3, .name { font-size: inherit; font-weight: var(--signature-font-weight-semibold, 600); }
small, .muted, .subtitle { color: var(--secondary-text-color); }
small { font-size: var(--signature-caption-font-size, 12px); }
.subtitle { font-size: var(--signature-secondary-font-size, 13px); overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
ha-card, .section { background: var(--surface); border: 1px solid var(--edge); border-radius: var(--radius); }
ha-card { display: block; position: relative; overflow: hidden; box-shadow: var(--signature-card-box-shadow, var(--ha-card-box-shadow)); }
.access { isolation: isolate; position: relative; display: flex; gap: 8px; align-items: center; justify-content: space-between;
  width: 100%; min-height: 54px; padding: 5px 9px; text-align: start; border-radius: calc(var(--radius) - 1px); }
.identity { display: grid; min-width: 0; gap: 2px; }
.name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.access ha-icon { flex: 0 0 auto; --mdc-icon-size: 18px; color: var(--secondary-text-color); }
.badge { position: absolute; z-index: 1; inset-block-start: 2px; inset-inline-end: 2px; pointer-events: none; }
.art { position: absolute; z-index: -1; overflow: hidden; inset-inline-end: 20px; inset-block-start: 0; width: min(112px, 30%); height: 100%;
  mask-image: linear-gradient(to right, transparent, #000 19%); }
.art img { object-position: right center; }
.irrigation-zone:not(.square) .access:has(.art:not([hidden])) .identity { max-width: 78%; }
.square { display: flex; min-height: 120px; }
.square .access { display: grid; flex: 1; min-height: 118px; padding: 9px; }
.square .identity { align-self: stretch; grid-template-rows: auto minmax(0, 1fr) auto; align-items: center; }
.square .name {
  font-size: calc(var(--signature-caption-font-size, 12px) + 1px);
  font-weight: var(--signature-font-weight-medium, 500); letter-spacing: -.2px; line-height: 20px;
}
.square .subtitle { font-size: var(--signature-caption-font-size, 12px); }
.tile-moisture {
  font-size: var(--signature-value-font-size, 28px); font-weight: var(--signature-font-weight-medium, 500);
  font-variant-numeric: tabular-nums; letter-spacing: -.7px; white-space: nowrap;
}
.tile-unit {
  margin-inline-start: 4px; font-size: var(--signature-value-unit-font-size, 16px);
  font-weight: var(--signature-font-weight-normal, 400); letter-spacing: 0; color: var(--secondary-text-color);
}
.tile-unit:empty { display: none; }
.square .art {
  width: min(var(--signature-illustration-size, 80px), 50%); height: min(80px, 66%);
  inset-inline-end: 9px; inset-block-start: 50%; translate: 0 -50%; mask-image: none;
}
dialog { padding: 0; width: min(560px, calc(100vw - 24px)); max-width: none; max-height: calc(100dvh - 24px);
  color: inherit; background: var(--primary-background-color, var(--surface)); border: 1px solid var(--edge); border-radius: var(--radius);
  box-shadow: 0 10px 38px #0005; overflow: auto; overscroll-behavior: contain; }
dialog::backdrop { background: #0008; }
.content { display: grid; gap: 8px; padding: 0 var(--inset) max(var(--inset), env(safe-area-inset-bottom)); container-type: inline-size; }
.grip { margin: 0 auto; width: 56px; height: 14px; display: grid; place-items: center; border-radius: var(--control-radius); }
.grip::before { content: ''; width: 32px; height: 4px; background: var(--secondary-text-color); opacity: .45; border-radius: 2px; }
.section { min-width: 0; padding-inline: var(--inset); }
.hero { position: relative; isolation: isolate; overflow: hidden; display: grid; align-content: space-between; gap: 6px; min-height: 110px; padding-block: 8px; }
.hero h2 { font-size: 24px; letter-spacing: -.3px; margin-block-end: 2px; }
.hero .art { width: min(150px, 42%); height: 75px; inset-inline-end: 0; inset-block-start: 50%; translate: 0 -50%; }
.readings { display: flex; align-items: end; }
.metric { min-width: 0; padding-inline: 8px; }
.metric:first-child { padding-inline-start: 0; }
.metric + .metric { border-inline-start: 1px solid var(--divider-color, var(--edge)); }
.metric strong { display: block; font-size: var(--signature-compact-value-font-size, 20px); font-weight: 600; margin-block-start: 3px; }
.metric.next { flex: 1; }
.metric.next strong { font-size: 16px; }
.manual, .row, .graph-heading { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
.manual { min-height: 56px; padding-block: 5px; }
.buttons { display: flex; gap: 4px; flex-wrap: wrap; justify-content: end; }
.control { min-height: var(--touch); display: inline-flex; align-items: center; justify-content: center; gap: 4px;
  padding-inline: 7px; border-radius: var(--control-radius); background: var(--control); border-block: 2px solid transparent;
  background-clip: padding-box; white-space: nowrap; font-size: var(--signature-secondary-font-size, 13px); }
.control ha-icon { --mdc-icon-size: 16px; color: var(--accent); }
.row { min-height: var(--touch); }
.switch { min-width: var(--touch); min-height: var(--touch); display: grid; place-items: center; padding: 0; }
.switch::before { content: ''; grid-area: 1/1; width: 42px; height: 24px; border-radius: 12px; background: var(--disabled-color, #777); }
.switch::after { content: ''; grid-area: 1/1; width: 20px; height: 20px; border-radius: 50%; background: var(--signature-switch-thumb-color,#fff); transform: translateX(-9px); }
.switch[aria-checked=true]::before { background: var(--accent); }
.switch[aria-checked=true]::after { transform: translateX(9px); }
.program { display: grid; gap: 4px; }
.steppers { display: grid; grid-template-columns: repeat(auto-fit, minmax(145px, 1fr)); gap: 8px; }
.stepper { min-width: 0; padding: 5px 5px 0; background: var(--control); border-radius: var(--control-radius); }
.step-label { min-height: 19px; display: flex; align-items: center; margin-inline: 2px; gap: 3px; color: var(--secondary-text-color); font-size: var(--signature-caption-font-size, 12px); }
.step-label > span { flex: none; }
.steppers:has(.selector) .step-label { min-height: var(--touch); }
.step { display: grid; grid-template-columns: minmax(36px, 1fr) max-content minmax(36px, 1fr); align-items: center; text-align: center; }
.step button { min-height: var(--touch); color: var(--secondary-text-color); padding: 0; font-size: 20px; }
.step output { font-variant-numeric: tabular-nums; font-size: 18px; font-weight: 600; }
.days { display: grid; grid-template-columns: repeat(auto-fit, minmax(var(--touch), 1fr)); gap: 4px; }
.day { min-height: var(--touch); padding: 0; border-radius: var(--control-radius); border-block-width: 4px; color: var(--secondary-text-color); }
.day[aria-pressed=true] { color: var(--primary-text-color); background-color: color-mix(in srgb, var(--accent) 23%, var(--surface)); }
.row + .row, .restriction { border-block-start: 1px solid var(--divider-color, var(--edge)); }
.options .row .control { margin-inline-start: auto; }
.charts { padding-block: 0 8px; }
.chart { position: relative; }
.chart canvas { display: block; width: 100%; height: 30px; }
.chart-label { display: flex; gap: 6px; align-items: center; margin-block: 5px 2px; }
.chart-label ha-icon { --mdc-icon-size: 16px; color: var(--chart-color); }
.charts .graph-heading .chart-label { margin: 0; }
.chart-message { margin-block: 2px; min-height: 28px; display: grid; align-content: center; }
.axis { display: flex; justify-content: space-between; gap: 2px; margin-block-start: 4px; }
.axis small { white-space: nowrap; }
.history { padding-block-end: 8px; }
.history-body { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 9px; align-items: end; }
.history-body .metric { padding-inline: 0; }
.history-body .metric + .metric { padding-inline-start: 8px; }
.history-plot { grid-column: 1/-1; }
.bars { display: flex; align-items: stretch; height: 36px; gap: 2px; position: relative; }
.bars.has-mean::after {
  content: ''; pointer-events: none; position: absolute; inset-inline: 0; inset-block-end: var(--mean);
  border-block-start: 1px dashed var(--secondary-text-color);
}
.bar { display: flex; align-items: end; justify-content: center; flex: 1; min-width: 0; }
.bar i { width: 100%; max-width: 16px; height: var(--fill); min-height: 2px; background: var(--accent); border-radius: 3px; }
.bar.empty i { opacity: .25; }
details { margin-block-start: 4px; }
summary { min-height: 36px; align-content: center; color: var(--secondary-text-color); font-size: var(--signature-secondary-font-size, 13px); }
.history-list { list-style: none; padding: 0; margin: 0; font-size: var(--signature-caption-font-size, 12px); }
.history-list li { display: flex; justify-content: space-between; gap: 6px; padding-block: 8px; border-block-start: 1px solid var(--divider-color, var(--edge)); }
@container (max-width: 365px) { .content .days { gap: 2px; } }
@container (max-width: 335px) {
  .manual h3 { max-width: 7em; }
}
@media (max-width: 600px) {
  dialog { width: 100%; margin: auto 0 0; max-height: calc(100dvh - max(12px, env(safe-area-inset-top))); border-radius: var(--radius) var(--radius) 0 0; }
}
${Gt}
.section .selector {
  flex: 0 1 auto; min-height: var(--touch);
  font-size: var(--signature-secondary-font-size, 13px);
}
.section .selector .select-face {
  background: var(--control); background-clip: padding-box; border-block: 4px solid transparent;
}
.step-label .selector { font-size: inherit; color: var(--primary-text-color); }
.section .step-label .select-face { background-color: var(--surface); padding-inline: 4px; }
`;var ke=new WeakMap,Di=30,wl=t=>t.locale?.language||t.language||"en",le=t=>t&&!["unknown","unavailable"].includes(t.state);function ne(t,e,n,i){let r=v("button",e,t);return j(r,n),r.addEventListener("click",i),r}function Oi(t,e,n,i,r,a={entity_id:n}){return ut(t.hass,t.root.host,n,{action:"perform-action",perform_action:i,...a?{target:a}:{},data:r},e)}function Ri(t,e,n,i,r=!1){let a=ne(e,r?"control day":"switch",r?i:"",()=>ut(t.hass,t.root.host,n,{action:"toggle"},a));return r||a.setAttribute("role","switch"),a.setAttribute("aria-label",i),t.controls.push(()=>{let o=t.hass.states?.[n];a.disabled=!le(o),a.setAttribute(r?"aria-pressed":"aria-checked",String(o?.state==="on"))}),a}function Se(t,e,n=""){let i=v("div","metric "+n,t);return j(v("small","",i),e),v("strong","",i)}function Ua(t,e,n,i,r){let a=new Map(n.map(([c,u])=>[String(c),u])),o=[...a.keys()],s=c=>a.get(c),l=Yn(c=>{d(c),r(Number(c))}),d=c=>l.update({values:o,value:c,label:e,caption:s(c),optionLabel:s});t.append(l.el),d(String(i))}function _l(t,e){return{sunset:e("Coucher du soleil","Sunset"),sunrise:e("Lever du soleil","Sunrise"),fixed:e("Heure fixe","Fixed time"),none:e("Aucune","None"),odd:e("Jours impairs","Odd days"),even:e("Jours pairs","Even days")}[t.toLowerCase()]??t}function $a(t,e,n,i){let r=Ot(t.root.host,void 0,a=>_l(String(a),t.t));e.append(r.el),t.controls.push(()=>r.update(t.hass,n,i,!le(t.hass.states?.[n])))}function kl(t,e,n,i){if(n===null)return"—";let r=e?.attributes?.unit_of_measurement??(i==="threshold"?"%":""),a=new Intl.NumberFormat(t.language,{maximumFractionDigits:2}),o=i==="offset"&&n>0?"+":"";if(["duration","offset"].includes(i)&&(r==="s"||r==="sec")&&Math.abs(n)>=60){let s=Math.abs(n),l=s%60;return(n<0?"−":o)+a.format(Math.floor(s/60))+" min"+(l?" "+a.format(l)+" s":"")}return o+a.format(n)+(r?" "+r:"")}function Wi(t,e,n,i,r,a){let o=v("section","stepper",e),s=v("div","step-label",o);j(v("span","",s),i+(a?" · ":"")),a&&$a(t,s,a,i);let l=v("div","step",o),d,c,u,f=(y,_)=>{if(!d||c!=null||d[_]===d.value)return;c=d.value;let k=d[_];u=setTimeout(()=>{c=void 0,h()},5e3),Oi(t,y,n,n.split(".")[0]+".set_value",{value:k}),h()},m=ne(l,"","−",()=>f(m,"down"));m.setAttribute("aria-label",t.t("Diminuer","Decrease")+" · "+i);let b=v("output","",l),g=ne(l,"","+",()=>f(g,"up"));g.setAttribute("aria-label",t.t("Augmenter","Increase")+" · "+i);function h(){let y=t.hass.states?.[n];d=ei(y),c!=null&&c!==d?.value&&(clearTimeout(u),c=void 0),m.disabled=!d||c!=null||d.down===d.value,g.disabled=!d||c!=null||d.up===d.value,j(b,kl(t,y,O(y?.state),r))}t.controls.push(h),t.cleanup.push(()=>clearTimeout(u))}function Sl(t,e){let{config:n,t:i}=t;if(![n.program_entity,n.duration_entity,n.offset_entity,n.restriction_entity,...n.day_entities??[]].some(Boolean))return;let r=v("section","section program",e),a=v("div","row",r);if(j(v("h3","",a),i("Programmation","Schedule")),n.program_entity&&Ri(t,a,n.program_entity,i("Programmation","Schedule")),n.duration_entity||n.offset_entity){let o=v("div","steppers",r);n.duration_entity&&Wi(t,o,n.duration_entity,i("Durée","Duration"),"duration"),n.offset_entity&&Wi(t,o,n.offset_entity,i("Départ","Start"),"offset",n.start_mode_entity)}if(n.day_entities?.some(Boolean)){let o=v("div","days",r),s=i(["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"],["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]);n.day_entities.slice(0,7).forEach((l,d)=>{l&&Ri(t,o,l,s[d],!0)})}if(n.restriction_entity){let o=v("div","row restriction",r),s=i("Restriction","Restriction");j(v("span","",o),s),$a(t,o,n.restriction_entity,s)}}function Al(t,e){let{config:n,t:i}=t,r=[[n.station_entity,i("Zone autorisée","Zone enabled")],[n.weather_entity,i("Adaptation à la météo","Weather adjustment")],[n.supplement_entity,i("Arrosage complémentaire","Supplemental watering")]].filter(([s])=>s);if(!r.length&&!n.threshold_entity)return;let a=v("section","section options",e),o;n.threshold_entity&&(o=v("div"),o.hidden=!0,Wi(t,o,n.threshold_entity,i("Seuil d’humidité","Soil moisture threshold"),"threshold"),n.supplement_entity||r.push([null,i("Arrosage complémentaire","Supplemental watering")]));for(let[s,l]of r){let d=v("div","row",a);if(j(v("span","name",d),l),s===(n.supplement_entity??null)&&o){let c=ne(d,"control","",()=>{o.hidden=!o.hidden,c.setAttribute("aria-expanded",String(!o.hidden))});c.setAttribute("aria-expanded","false"),t.controls.push(()=>j(c,i("Seuil","Threshold")+" "+qi(t,n.threshold_entity)))}s&&Ri(t,d,s,l)}o&&a.append(o)}function Cl(t,e){let{config:n,t:i}=t;if(!n.entity&&!n.conductivity_entity)return;let r=v("section","section charts",e),a=v("div","graph-heading",r);t.charts=[n.entity&&["humidity",i("Humidité","Moisture"),"mdi:water-outline","#36ace3"],n.conductivity_entity&&["conductivity","EC","mdi:flash","#e7a839"]].filter(Boolean).map(([o,s,l,d],c)=>{let u=v("h3","chart-label",c===0?a:r);u.style.setProperty("--chart-color",d),u.append(nt(l),s),c===0&&Ua(a,i("Période des mesures","Sensor history period"),[[6,"6 h"],[24,"24 h"],[48,"48 h"]],t.hours,b=>{t.hours=b,Ka(t)});let f=v("div","chart",r),m=v("canvas","",f);return m.width=700,m.height=60,m.setAttribute("role","img"),m.setAttribute("aria-label",s+" · "+i("Les pointillés marquent les arrosages","Dashed lines mark watering starts")),{key:o,color:d,canvas:m,message:v("small","chart-message",f)}}),t.axis=v("div","axis",r)}function Nn(t,e,n){let i=!1;for(let a of t.charts){let o=!!e&&Ba(a.canvas,e,e[a.key],a.color);a.canvas.hidden=!o,a.message.hidden=o,j(a.message,n||t.t("Aucune mesure enregistrée","No measurements recorded")),i||=o}let r=t.axis;if(r.hidden=!i,i){let a=Vi(t);r.replaceChildren(...Array.from({length:5},(o,s)=>{let l=v("small");return j(l,a.format(e.start+s*(e.end-e.start)/4)),l}))}}function Ka(t){if(!t.charts||!t.dialog.open)return;let e=t.hours,n=Date.now();if(t.chartRequest?.hours===e)return;if(t.chartResult?.hours===e&&n-t.chartResult.end<6e4){t.chartShown!==t.chartResult&&Nn(t,t.chartShown=t.chartResult);return}if(t.chartError?.hours===e&&n-t.chartError.at<6e4)return;let i=t.chartRequest={hours:e};t.chartShown?.hours!==e&&(t.chartShown=void 0,Nn(t,null,t.t("Chargement…","Loading…")));let r=()=>ke.get(t.root)===t&&t.chartRequest===i&&t.dialog.open;qa(t.hass,t.config,e,n).then(a=>{r()&&(t.chartResult=t.chartShown=a,Nn(t,a))}).catch(()=>{r()&&(t.chartError={hours:e,at:Date.now()},Nn(t,null,t.t("Mesures indisponibles","Measurements unavailable")))}).finally(()=>{t.chartRequest===i&&(t.chartRequest=void 0)})}function zl(t,e){let{t:n}=t;if(!t.config.calendar)return;let i=v("section","section history",e),r=v("div","row",i);j(v("h3","",r),n("Historique d’arrosage","Watering history")),Ua(r,n("Période d’arrosage","Watering history period"),[[1,n("Hier","Yesterday")],[3,n("3 derniers jours","Last 3 days")],[7,n("7 derniers jours","Last 7 days")],[Di,n("30 derniers jours","Last 30 days")]],t.days,m=>{t.days=m,Tn(t)});let a=v("div","history-body",i),o=Se(a,n("Arrosages","Waterings")),s=Se(a,n("Durée cumulée","Total duration")),l=Se(a,n("Moyenne / jour","Daily average")),d=v("div","history-plot",a),c=v("div","bars",d);c.setAttribute("role","img");let u=v("div","axis",d);u.setAttribute("aria-hidden","true");let f=v("details","",i);j(v("summary","",f),n("Détail des arrosages","Watering details")),t.history={stats:a,count:o,duration:s,mean:l,bars:c,axis:u,detail:f,list:v("ul","history-list",f),message:v("small","",i)}}function Bi(t){return t.hass.config?.time_zone||"UTC"}function Vi(t){return Pt(t.language,{timeZone:Bi(t),hour:"2-digit",minute:"2-digit",hourCycle:"h23"})}function El(t,e,n,i,r){let{history:a,t:o}=t;if(!a||!t.dialog.open)return;if(a.stats.hidden=n!=="ready"||!i,a.message.hidden=!a.stats.hidden,a.stats.hidden){a.detail.hidden=!0,j(a.message,n==="loading"?o("Chargement…","Loading…"):n==="ready"?o("Journalisation désactivée","Logging disabled"):o("Calendrier indisponible","Calendar unavailable"));return}let s=Bi(t),l=[e.history,t.days,s,Wt(r,s)];if(l.every((k,A)=>k===t.historyKey?.[A])){a.detail.hidden=!a.list.children.length;return}t.historyKey=l;let{history:d,bins:c,seconds:u}=Va(e.history,r,s,t.language,t.days),f=u/c.length,m=new Intl.NumberFormat(t.language,{maximumFractionDigits:2}),b=k=>m.format(k/60)+" min";j(a.count,d.length),j(a.duration,b(u)),j(a.mean,b(f));let g=Math.max(1,...c.map(k=>k.seconds));a.bars.classList.toggle("has-mean",f>0),a.bars.setAttribute("aria-label",o("Arrosage par jour · moyenne ","Watering per day · average ")+b(f)),a.bars.style.setProperty("--mean",100*f/g+"%"),a.bars.replaceChildren(...c.map(k=>{let A=v("span","bar");return A.title=re(k.at,r,s,t.language)+" · "+Pe(k.seconds),A.classList.toggle("empty",!k.seconds),v("i","",A).style.setProperty("--fill",100*k.seconds/g+"%"),A}));let h=c.length>7,y=h?[0,7,14,21,c.length-1].map(k=>c[k]):c,_=Pt(t.language,{day:"2-digit",month:"2-digit",timeZone:s});a.axis.replaceChildren(...y.map(k=>{let A=v("small");return j(A,h?_.format(k.at):k.label),A})),a.detail.hidden=!d.length,a.list.replaceChildren(...d.map(k=>{let A=v("li");return j(v("span","",A),re(k.start,r,s,t.language)+" · "+Vi(t).format(k.start)),j(v("span","",A),k.manual?o("Manuel","Manual"):o("Programme","Scheduled")),j(v("strong","",A),Pe(k.seconds)),A}))}function qi(t,e){return le(t.hass.states?.[e])?bt(t.hass,e):"—"}function Ml(t){let{config:e,root:n,t:i}=t,r=v("style");r.textContent=Ha;let a=v("ha-card","irrigation-zone"),o=e.tile_layout==="square";a.classList.toggle("square",o);let s=t.tile=ne(a,"access","",()=>{t.dialog.open||(t.dialog.showModal(),Tn(t))});s.setAttribute("aria-haspopup","dialog"),t.tileArt=v("span","art",s);let l=e.name||t.hass.states?.[e.entity]?.attributes.friendly_name||i("Arrosage","Irrigation"),d=v("span","identity",s);if(j(v("span","name",d),l),o){let h=v("span","tile-moisture",d);t.tileValue=v("span","",h),t.tileUnit=v("span","tile-unit",h),h.hidden=!e.entity}t.subtitle=v("span","subtitle",d),o||s.append(nt("mdi:chevron-right")),t.badge=v("span","badge",a);let c=t.dialog=v("dialog");c.setAttribute("aria-label",l),c.addEventListener("click",h=>{if(h.target!==c)return;let{left:y,right:_,top:k,bottom:A}=c.getBoundingClientRect();(h.clientX<y||h.clientX>_||h.clientY<k||h.clientY>A)&&c.close()}),c.addEventListener("close",()=>{t.chartRequest=void 0});let u=v("div","content",c),f=ne(u,"grip","",()=>c.close());f.setAttribute("aria-label",i("Fermer la fenêtre","Close dialog")),f.autofocus=!0;let m=v("header","section hero",u);t.heroArt=v("span","art",m);let b=v("div","",m);j(v("h2","",b),l),e.zone&&j(v("p","subtitle",b),e.zone);let g=v("div","readings",m);if(e.entity&&(t.humidity=Se(g,i("Humidité","Moisture"))),e.conductivity_entity&&(t.conductivity=Se(g,"EC")),(e.calendar||e.station_entity)&&(t.next=Se(g,i("Prochain arrosage","Next watering"),"next")),e.station_entity){let h=v("section","section manual",u);j(v("h3","",h),i("Arrosage manuel","Manual watering"));let y=v("div","buttons",h);t.starts=[5,20,30].map(_=>{let k=ne(y,"control",_+" min",()=>Oi(t,k,e.station_entity,"opensprinkler.run",{entity_id:e.station_entity,run_seconds:_*60},null));return k.prepend(nt("mdi:play")),k}),t.stop=ne(y,"control",i("Arrêter","Stop"),()=>Oi(t,t.stop,e.station_entity,"opensprinkler.stop",{entity_id:e.station_entity},null)),t.stop.prepend(nt("mdi:stop"))}Cl(t,u),Sl(t,u),Al(t,u),zl(t,u),n.replaceChildren(r,a,c),t.card=a}function Tn(t){let{root:e,config:n,hass:i,t:r}=t,a=i.states?.[n.station_entity],o=i.states?.[n.running_entity],s=o?.state==="on",l=Date.now(),d=Date.parse(o?.attributes?.end_time),c=d>l?Math.ceil((d-l)/6e4):null,u=[r("Arrosage en cours","Watering"),c&&c+" min"].filter(Boolean).join(" · "),f=Bi(t),m=Ut(i.states?.[n.logging_entity]?.attributes?.[n.logging_attribute||"logging_enabled"]),b=t.reader?.view(n.stations,l,f,m),g=b?.next,h=t.reader?.status,y="";if(a?.state==="off")y=r("Zone suspendue","Zone paused");else if(h==="ready"&&g){let N=Wt(g.start,f);y=(N===b.today?r("Aujourd’hui","Today"):N===b.tomorrow?r("Demain","Tomorrow"):re(g.start,l,f,t.language))+", "+Vi(t).format(g.start)}else h==="ready"?y=r("Aucun prévu","None scheduled"):h==="loading"?y=r("Chargement…","Loading…"):h&&(y=r("Indisponible","Unavailable"));let _=n.entity?qi(t,n.entity):"",k=_&&_!=="—"?_+r(" d’humidité"," moisture"):_;if(t.tileValue){let N=le(i.states?.[n.entity])?Nt(i,n.entity):{value:"—",unit:""};j(t.tileValue,N.value),j(t.tileUnit,N.unit)}let A=t.tileValue?y:[k,y].filter(Boolean).join(" · "),L=s?u:A;j(t.subtitle,L),t.subtitle.title=L;let C=$(n.color,"#4caf50");t.card.style.setProperty("--accent",C),t.dialog.style.setProperty("--accent",C);let M=i.themes?.darkMode;if(!t.artworkReady||t.dark!==M){t.artworkReady=!0,t.dark=M;for(let N of[t.tileArt,t.heroArt])N.hidden=!n.illustration&&!n.image,N.hidden||N.replaceChildren(Mt(i,n.entity,n))}let p=at(i,n);if(t.badgeKey!==p?.outerHTML&&(t.badgeKey=p?.outerHTML,t.badge.replaceChildren(...p?[p]:[])),!!t.dialog.open){if(t.humidity&&j(t.humidity,_),t.conductivity&&j(t.conductivity,qi(t,n.conductivity_entity)),t.next&&j(t.next,s?u:y||"—"),t.starts){for(let N of t.starts)N.hidden=s,N.disabled=a?.state!=="on"||!!n.running_entity&&!le(o);t.stop.hidden=!s&&!!n.running_entity&&le(o),t.stop.disabled=!le(a)}for(let N of t.controls)N();El(t,b,h,m,l),Ka(t)}}function Pn(t){let e=ke.get(t);if(e){ke.delete(t),e.reader?.remove(e.refresh),e.dialog.open&&e.dialog.close();for(let n of e.cleanup)n()}}function Ja(t,e,n){let i=wl(n),r=ke.get(t);(!r||r.config!==e||r.language!==i)&&(Pn(t),r={root:t,config:e,hass:n,language:i,t:(a,o)=>i.startsWith("fr")?a:o,controls:[],cleanup:[],hours:24,days:Di},ke.set(t,r),Ml(r),e.calendar&&(r.refresh=()=>{t.host.isConnected&&ke.get(t)===r&&(r.reader.read(r.hass),Tn(r))},r.reader=ln(n,e,Di),r.reader.add(r.refresh))),r.hass=n,r.reader?.read(n),Tn(r)}var ie=new WeakMap,jn={action:"more-info"},Ga=tn+`
:host([hidden]),[hidden]{display:none!important}
ha-card.equipment{display:block;position:relative;padding:0;min-height:0}
ha-card.hue-scene,ha-card.hue-brightness{border:0}
ha-card:is(.hue-scene,.hue-brightness)::after{content:'';position:absolute;inset:0;border:1px solid var(--signature-card-border-color,color-mix(in srgb,currentColor 5%,transparent));border-radius:inherit;pointer-events:none}
ha-card.irrigation-history{background:transparent;box-shadow:none;border:0;border-radius:0}
.frame{padding:10px;display:grid;align-content:center;min-height:56px;box-sizing:border-box}
.preset-main{width:100%;min-width:0;min-height:44px;text-align:start}
.name{white-space:normal;overflow-wrap:anywhere;font-weight:var(--signature-font-weight-semibold,600)}
.state{font-size:var(--signature-secondary-font-size,13px);color:var(--secondary-text-color);white-space:pre-line}
.hue-tile{width:100%;position:relative;display:grid;justify-items:center;align-content:center;overflow:hidden;border-radius:var(--signature-card-border-radius,22px);box-sizing:border-box}
.hue-tile.light{min-height:88px;aspect-ratio:1;padding:4px;gap:2px;text-align:center}
.hue-tile.light ha-icon{--mdc-icon-size:22px}
.hue-tile .name{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.hue-tile.scene{height:112px;align-content:end;background-image:var(--palette);background-color:var(--surface);text-align:start}
.scene .name{width:100%;box-sizing:border-box;min-height:38px;padding:4px 8px;background:var(--surface);font-size:var(--signature-secondary-font-size,13px)}
.scene[aria-pressed=true]::after{content:'✓';position:absolute;inset-block-start:8px;inset-inline-end:8px;width:24px;height:24px;display:grid;place-items:center;border-radius:50%;background:#000b;color:#fff}
.badge-slot{position:absolute;inset-block-start:2px;inset-inline-start:2px;pointer-events:none}
.brightness{--track-color:color-mix(in srgb,var(--accent) 16%,var(--surface));display:grid;align-content:start;height:104px;padding:0 10px 10px;gap:2px}
.brightness .preset-main{min-height:56px;display:flex;align-items:center;gap:10px}
.brightness .icon{background:var(--track-color);flex:none}
.brightness output{margin-inline-start:auto;display:grid;place-items:center;align-self:start;margin-block-start:1px;width:44px;height:36px;border-radius:var(--pill);background:var(--command);font-size:var(--signature-caption-font-size,12px)}
.brightness input{appearance:none;display:block;width:100%;height:36px;margin:0;padding:0;border:0;border-radius:var(--signature-control-border-radius,14px);background:linear-gradient(to right,var(--accent) var(--brightness),var(--track-color) var(--brightness));cursor:pointer}
.brightness input:dir(rtl){background:linear-gradient(to left,var(--accent) var(--brightness),var(--track-color) var(--brightness))}
.brightness input::-webkit-slider-thumb{appearance:none;width:4px;height:24px;border:0;border-radius:4px;background:var(--primary-text-color)}
.brightness input::-moz-range-thumb{width:4px;height:24px;border:0;border-radius:4px;background:var(--primary-text-color)}
@media(forced-colors:active){.brightness input,.brightness input::-webkit-slider-thumb{appearance:auto}}
.group{padding:10px;display:grid;gap:8px;container-type:inline-size}
.grid{display:grid;gap:6px;min-width:0}
.grid.lights{grid-template-columns:repeat(4,minmax(0,1fr))}
.grid.scenes{grid-template-columns:repeat(2,minmax(0,1fr))}
@container(max-width:320px){.grid.lights{grid-template-columns:repeat(3,minmax(0,1fr))}}
.grid .hue-tile{border:1px solid var(--divider-color)}
.irrigation-next .frame{min-height:54px;padding-block:4px;padding-inline:9px 13px;display:flex;align-items:center;gap:10px}
.irrigation-next .icon{flex:none;background:color-mix(in srgb,var(--accent) 16%,var(--surface))}
.irrigation-next .reading{margin-inline-start:auto;display:grid;min-width:calc(var(--signature-compact-value-font-size,20px)*3.2);text-align:start;white-space:pre;line-height:1.3}
.irrigation-empty .reading{color:var(--secondary-text-color);line-height:1.25}
.irrigation-next .reading strong{font-size:var(--signature-compact-value-font-size,20px);font-weight:var(--signature-font-weight-normal,400)}
.table-card{width:100%;border-spacing:0;font-size:var(--signature-secondary-font-size,13px)}
.table-card td{padding:8px 6px;border-top:1px solid var(--divider-color)}
.table-card td:first-child,.table-card td:nth-child(2),.table-card td:last-child{white-space:nowrap}
.table-card td:last-child{text-align:end}
.table-card td:nth-child(3){overflow-wrap:anywhere}
ha-card.weekdays{display:flex;padding:12px;gap:8px;align-items:stretch}
ha-card.weekdays .identity{width:100%;min-width:100%;pointer-events:none}
ha-card.weekdays .name{box-sizing:content-box;padding-block:2px;font-size:var(--signature-caption-font-size,12px);line-height:max(16px,1.1em);font-weight:var(--signature-font-weight-normal,400);color:var(--secondary-text-color)}
ha-card.weekdays .subs{width:100%;display:flex;justify-content:space-between;gap:4px}
ha-card.weekdays .sub{flex:1 0 34px;min-width:34px;padding-inline:5px;font-size:var(--signature-caption-font-size,12px)}
ha-card.weekdays .sub[aria-pressed=false]:not(.flat){background:var(--surface)}
ha-card.weekdays .sub ha-state-icon,ha-card.weekdays .sub ha-icon{--mdc-icon-size:16px}
ha-card.weekdays .sub[aria-pressed=true]:not(.flat){background:color-mix(in srgb,var(--accent) 18%,var(--surface));color:var(--accent)}
@media(pointer:coarse){ha-card.weekdays .sub{flex-basis:44px;min-width:44px;min-height:44px}}
`;function mt(t,e,n){return String(t.language??t.locale?.language??"fr").startsWith("fr")?e:n}function Hi(t){t.reader?.remove(t.refresh),t.reader=void 0}function Ae(t){Pn(t);let e=ie.get(t);if(e){ie.delete(t),Hi(e),e.delegated&&an(t);for(let n of e.routeEvents??[])window.removeEventListener(n,e.refresh);Dt(e,!0)}}function Xa(t,e){let n=ie.get(t);if(n&&n.kind===e)return n;Ae(t);let i=v("style");i.textContent=Ga;let r=v("ha-card","equipment "+e);return t.replaceChildren(i,r),n={kind:e,card:r,root:t},ie.set(t,n),n}function Ya(t,e,n){let i=[...new Set([...dt(e),e.calendar,...[...Array.isArray(e.lights)?e.lights:[],...Array.isArray(e.scenes)?e.scenes:[]].map(a=>Ui(a).entity)].filter(Boolean))];t.badge??=v("span","badge-slot",t.card);let r=at(n,e,i);t.badge.replaceChildren(...r?[r]:[]),vt(t.card,n,e,i)}function Qa(t,e,n,i){let r=ie.get(t);if(r?.kind!==i&&(Ae(t),r={kind:i,delegated:!0,root:t},ie.set(t,r)),r.raw!==e){r.raw=e;let a=e.sub_buttons??e.sub_button,s=(Array.isArray(a)?a:[...a?.main??[],...a?.bottom??[]]).flatMap(l=>l?.buttons??[l]).map(Ui);i==="weekdays"&&s.forEach((l,d)=>{s[d]={...l,show_icon:l.show_icon??!!l.entity}}),i==="animation"&&!s.length&&e.entity?.startsWith("switch.")&&s.push({entity:e.entity,type:"switch"}),i==="animation"&&(r.animations=s.map(l=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(l.css_class)?l.css_class:null),s.forEach((l,d)=>{r.animations[d]&&(s[d]={...l,type:"switch",tap_action:l.tap_action??{action:"none"}})})),r.compact={...e,controls:"none",sub_buttons:s,show_icon:i==="weekdays"?!1:e.show_icon,show_state:i==="weekdays"?!1:e.show_state}}if(i==="animation"&&e.entity?.startsWith("light.")&&e.state==null&&!e.attribute&&(r.compact.state=eo(n,e)),rn(t,r.compact,n),(!r.style?.isConnected||r.style.parentNode!==t)&&(r.style=v("style","",t),r.style.textContent=Ga),t.querySelector("ha-card")?.classList.add(i),i==="weekdays")for(let a of t.querySelectorAll(".subs .sub[data-pin-index]")){let o=r.compact.sub_buttons[Number(a.dataset.pinIndex)-1],s=n.states?.[o?.entity??e.entity]?.state;s==="on"||s==="off"?a.setAttribute("aria-pressed",String(s==="on")):a.removeAttribute("aria-pressed")}r.animations&&r.animations.forEach((a,o)=>{if(!a)return;let s=t.querySelector('[data-pin-index="'+(o+1)+'"]');s&&(s.setAttribute("aria-checked",String(a==="hue-animation-stop")),s.disabled=a==="hue-animation-disabled")})}function to(t,e){let n=t.available==null?!0:Ut(t.available),i=Ut(t.selected);if(t.status!=null)try{let r=typeof t.status=="string"?JSON.parse(t.status):t.status;n=Ut(r?.available),i=Ut(r?.selected)}catch{n=i=!1}return{available:n&&!!e&&e.state!=="unavailable"&&(e.state!=="unknown"||String(t.entity).startsWith("scene.")),selected:i}}function Ll(t){let e=(Array.isArray(t)?t:String(t??"").split(",")).map(n=>String(n).trim());return e.length===3&&e.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+e.join(",")+")":"none"}function Nl(t){if(!t||["unknown","unavailable"].includes(t.state))return null;if(t.state==="off")return 0;let e=t.attributes.brightness;return typeof e=="number"&&Number.isFinite(e)?Math.round(Math.max(0,Math.min(255,e))*100/255):null}function eo(t,e){let{entity:n,attribute:i}=e;if(e.state!=null)return String(e.state);if(i)return bt(t,n,i);let r=t.states?.[n],a=r?.attributes?.brightness;return!n?.startsWith("light.")||e.show_state===!0||!["on","off"].includes(r?.state)||!Number.isFinite(a)||a<=0?bt(t,n):t.formatEntityAttributeValue?.(r,"brightness")??new Intl.NumberFormat(t.locale?.language??t.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(a,255)/255)}function Tl(t,e){let n=Number(e);if(!/^light\.[a-z0-9_]+$/.test(t)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:t};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function no(t,e,n){let i=v("button","hue-tile "+e,t);n&&(i.dataset.pinIndex=String(n));let r=e==="light"?nt("mdi:lightbulb"):null;r&&i.append(r);let a=v("span","name",i),o=e==="light"?v("span","state",i):null;return{button:i,name:a,state:o,icon:r,mode:e}}function io(t,e,n,i){let r=i.states?.[n.entity],{available:a,selected:o}=to(n,r),s=n.name??r?.attributes?.friendly_name??n.entity??"";j(t.name,s),t.button.disabled=!a,t.button.setAttribute("aria-label",s);let l;if(t.mode==="scene")t.button.style.setProperty("--palette",Ll(n.palette)),t.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:jn;else{t.state.hidden=n.show_state===!1,j(t.state,eo(i,n));let d=r?.attributes?.rgb_color;t.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb",t.icon.style.color=r?.state==="on"&&Array.isArray(d)&&d.length===3&&d.every(c=>Number.isFinite(c)&&c>=0&&c<=255)?"rgb("+d.join(",")+")":"",t.button.setAttribute("aria-pressed",String(r?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:jn}Q(t.button,i,e,n.entity,{...n,tap_action:n.tap_action??l})}function ro(t,e){let n=v("div","brightness",t),i=v("button","preset-main",n),r=nt("mdi:lightbulb");v("span","icon",i).append(r);let a=v("span","name",i),o=v("output","",i),s=v("input","",n);s.type="range",s.min="0",s.max="100",s.step="1",s.dataset.pinIndex="1";let l={wrap:n,button:i,name:a,out:o,input:s,icon:r};return s.addEventListener("pointerdown",()=>{l.dragging=!0}),s.addEventListener("pointercancel",()=>{l.dragging=!1,In(l,e,l.config,l.hass)}),s.addEventListener("input",()=>{s.style.setProperty("--brightness",s.value+"%"),j(o,s.value+" %")}),s.addEventListener("change",()=>{l.dragging=!1;let d=Tl(l.config.entity,s.value);!s.disabled&&d&&ut(l.hass,e,l.config.entity,d,s)===!1&&In(l,e,l.config,l.hass)}),s.addEventListener("pointerup",()=>{l.dragging=!1}),s.addEventListener("blur",()=>{l.dragging=!1}),l}function In(t,e,n,i){t.hass=i,t.config=n;let r=i.states?.[n.entity],a=Nl(r),{available:o}=to(n,r),s=r?.attributes?.supported_color_modes;t.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(d=>d==="onoff"||d==="unknown"),t.wrap.style.setProperty("--accent",$(n.color)),t.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb";let l=n.name??r?.attributes?.friendly_name??n.entity??"";j(t.name,l),t.dragging||(t.input.value=String(a??0),t.input.style.setProperty("--brightness",t.input.value+"%"),j(t.out,a==null?"—":a+" %")),t.input.setAttribute("aria-label",mt(i,"Luminosité","Brightness")+" · "+l),Q(t.button,i,e,n.entity,{...n,tap_action:n.tap_action??jn})}function Ui(t){return typeof t=="string"?{entity:t}:t??{}}function Pl(t,e,n){let i=t.root.host;t.group||(t.group=v("div","group",t.card),t.cells=new Map),e.entity?(t.brightness??=ro(t.group,i),t.group.prepend(t.brightness.wrap),In(t.brightness,i,e,n)):t.brightness&&(t.brightness.wrap.remove(),t.brightness=void 0);let r=e.entity?1:0;for(let[a,o]of[["lights","light"],["scenes","scene"]]){let s=Array.isArray(e[a])?e[a].map(Ui):[];t[a]||(t[a]=v("div","grid "+a,t.group));let l=t[a];l.hidden=!s.length,s.forEach((d,c)=>{let u=a+c,f=t.cells.get(u);f?f.button.dataset.pinIndex=String(++r):(f=no(l,o,++r),t.cells.set(u,f)),f.button.hidden=!_t(n,d.visibility,d.entity),io(f,i,d,n)});for(let[d,c]of t.cells)d.startsWith(a)&&Number(d.slice(a.length))>=s.length&&(c.button.remove(),t.cells.delete(d))}}function ao(t,e,n){let i=e.mode||"light";if(i==="animation"){Qa(t,e,n,"animation");return}let r=Xa(t,"hue-"+i),a=t.host;i==="brightness"?(r.control??=ro(r.card,a),In(r.control,a,e,n)):i==="popup"?Pl(r,e,n):(r.tile??=no(r.card,i==="scene"?"scene":"light"),io(r.tile,a,e,n)),Ya(r,e,n)}function jl(t,e){let n=t.root.host;return!e.popup||n.editMode||n.preview?!0:window.location.hash===e.popup}function Il(t,e){if(!!e.popup==!!t.routeEvents)return;let n=["hashchange","popstate","location-changed"];if(e.popup){for(let i of n)window.addEventListener(i,t.refresh);t.routeEvents=n}else{for(let i of t.routeEvents)window.removeEventListener(i,t.refresh);t.routeEvents=void 0}}function Za(t,e,n){return Pt(n,{timeZone:e,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(t)}function Fl(t,e,n,i,r){let a=Date.now(),o=i.config?.time_zone||"UTC",s=i.language??i.locale?.language??"fr",l=Ut(i.states?.[n.logging_entity]?.attributes?.[n.logging_attribute||"logging_enabled"]),{next:d,history:c,today:u,tomorrow:f}=r.view(n.stations,a,o,l),m=r.status,b=m==="ready";if(e==="history"){if(t.data!==c||t.locale!==s||t.tz!==o){t.table??=v("table","table-card",t.card),t.table.setAttribute("aria-label",mt(i,"Historique des arrosages","Irrigation history"));let g=v("tbody");for(let h of c){let y=v("tr","",g);for(let _ of[re(h.start,a,o,s),Za(h.start,o,s),h.manual?mt(i,"Manuel / commande HA","Manual / HA command"):mt(i,"Programme automatique","Scheduled program"),Pe(h.seconds)])j(v("td","",y),_)}t.table.replaceChildren(g),t.data=c,t.locale=s,t.tz=o}}else{t.button||(t.button=v("button","preset-main frame",t.card),e==="next"&&(t.icon=nt("mdi:calendar-clock"),v("span","icon",t.button).append(t.icon)),t.title=v("span","name",t.button),t.reading=v("span","reading",t.button),t.sub=v("span","state",t.reading),t.value=v("strong","",t.reading));let g=n.calendar||n.entity;if(Q(t.button,i,t.root.host,g,{...n,tap_action:n.tap_action??(g?jn:{action:"none"})}),e==="next"){t.button.style.setProperty("--accent",$(n.color,b?"#29958a":"#818181")),j(t.title,mt(i,"Prochain arrosage prévu","Next irrigation"));let h=b&&d?Wt(d.start,o):null;j(t.sub,h===null?"":h===u?mt(i,"Aujourd’hui","Today"):h===f?mt(i,"Demain","Tomorrow"):re(d.start,a,o,s)),j(t.value,b?d?Za(d.start,o,s):mt(i,"Aucun prévu","None scheduled"):m==="loading"?mt(i,"Chargement…","Loading…"):mt(i,"Indisponible","Unavailable"))}else{let h=b?l?mt(i,"Aucun arrosage sur les 7 derniers jours","No irrigation in the last 7 days"):mt(i,"Journalisation désactivée","Logging disabled"):m==="loading"?mt(i,"Chargement de l’historique…","Loading history…"):m==="missing"?mt(i,"Calendrier introuvable","Calendar not found"):mt(i,"Calendrier indisponible","Calendar unavailable"),y=b?l?mt(i,"Les commandes manuelles apparaissent le lendemain","Manual commands appear the following day"):mt(i,"Activer les logs dans OpenSprinkler","Enable logging in OpenSprinkler"):m==="loading"?mt(i,"Lecture du calendrier","Reading calendar"):m==="missing"?g:mt(i,"Historique temporairement indisponible","History temporarily unavailable");j(t.title,h),j(t.sub,y),j(t.value,"")}}Dt(t,e==="history"?b&&!!c.length:e==="empty"?!b||!c.length:!0),Ya(t,n,i)}function $i(t,e,n){let i=e.role||"next";if(i==="zone"){ie.has(t)&&Ae(t),Ja(t,e,n);return}if(Pn(t),i==="weekdays"){Qa(t,e,n,"weekdays");return}let r=Xa(t,"irrigation-"+i);if(r.hass=n,r.config=e,r.refresh??=()=>{t.host.isConnected&&ie.get(t)===r&&$i(t,r.config,t.host.hass??r.hass)},Il(r,e),!jl(r,e)){Hi(r),Dt(r,!1);return}let a=ln(n,e);r.reader!==a&&(Hi(r),r.reader=a,a.add(r.refresh)),r.reader.read(n),Fl(r,i,e,n,r.reader)}var oo=Symbol("signature-reaction-dispatched"),Ki=Symbol("signature-reaction-is-current"),so=t=>/\{[\{%#]/.test(t);function lo(t,e,n,i,r){let a=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),d=new Set,c=[],u=[],f=new Map,m=new Set,b=w=>{let F=Number(w);return Number.isFinite(F)&&F>0?Math.min(F,86400)*1e3:0},g=()=>a.location.pathname+a.location.search+a.location.hash,h=w=>w===!0||w===1||["true","on","yes","1"].includes(String(w).trim().toLowerCase()),y=w=>typeof w=="string"?w.trim()||null:Number.isFinite(w)?w:null,_=(w,F)=>!F||Object.entries(F).every(([H,V])=>V&&typeof V=="object"&&!Array.isArray(V)?_(w?.[H],V):JSON.stringify(w?.[H])===JSON.stringify(V)),k={capture:!0,passive:!0},A=!1,L,C=o.now(),M=!1,p,N,x=!1,T=w=>{let F=w.host,H=F.hass??w.hass,V=F._config??w.config;return F.isConnected&&!F.editMode&&!F.preview&&H?.connection===t&&H?.user?.id===e&&!!H?.user?.is_admin===w.admin&&V?.reactions===w.options},S=()=>{if(N&&T(N))return N;N=void 0;for(let w of d)if(T(w)){N=w;break}return N},E=()=>!A&&!M&&t.connected!==!1&&!!S(),z=(w,F)=>{w.warning!==F&&(w.warning=F,i.console.warn("Signature Reactions [règle "+w.number+"]: "+F))},P=w=>{if(w)try{Promise.resolve(w()).catch(()=>{})}catch{}},B=w=>{l(w.delayTimer),w.delayTimer=void 0,w.generation++;for(let F of[...m])F.entry===w&&F.cancel()},X=(w,F,H)=>{let V=f.get(w);V||(V={active:!0,callbacks:new Set([H])},f.set(w,V),Promise.resolve(t.subscribeMessage(rt=>{if(V.active&&!A)for(let gt of V.callbacks)gt(rt)},F)).then(rt=>{V.active?V.unsubscribe=rt:P(rt)}).catch(()=>{if(!(!V.active||A))for(let rt of c)rt.subscription===w&&z(rt,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),V.callbacks.add(H)},G=w=>{w.defaultPrevented||w.detail?.[oo]?.()},K=(w,F,H)=>{let V=S();if(!E()||!V||!w?.action||w.action==="none"||w.action==="navigate"&&!ct(w.navigation_path))return;let rt={action:"tap",config:{entity:V.config.entity,tap_action:w}},gt=g();rt[Ki]=()=>E()&&T(V)&&g()===gt&&(!H||H()),F&&(rt[oo]=F),V.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:rt}))},J=w=>typeof w=="string"?so(w):w&&typeof w=="object"&&Object.values(w).some(J),ot=async(w,F,H,V)=>{if(!V)return F;let rt=!1,gt=w.data,Ft=async wt=>Array.isArray(wt)?Promise.all(wt.map(Ft)):wt&&typeof wt=="object"?Object.fromEntries(await Promise.all(Object.entries(wt).map(async([Zt,ft])=>[Zt,await Ft(ft)]))):typeof wt!="string"||!so(wt)?wt:new Promise(Zt=>{let ft={active:!0,entry:w};m.add(ft);let Ce=Vt=>{ft.active&&(ft.active=!1,l(ft.timer),m.delete(ft),P(ft.unsubscribe),Zt(Vt))};ft.cancel=()=>{rt=!0,Ce(void 0)},ft.timer=s(ft.cancel,1e4),Promise.resolve(t.subscribeMessage(Vt=>{Vt?.error||!E()||H!==w.generation?ft.cancel():Ce(Vt?.result)},{type:"render_template",template:wt,variables:{event:{data:gt},user_id:e},report_errors:!0})).then(Vt=>{ft.active?ft.unsubscribe=Vt:P(Vt)}).catch(ft.cancel)}),Jt=await Ft(F);return rt?(E()&&H===w.generation&&z(w,"paramètre Jinja invalide ou indisponible ; action annulée."),null):Jt},zt=()=>{p&&(l(p.timer),p=null)},it=()=>{for(let w of u)p&&(l(w.idleTimer),w.idleTimer=void 0),!w.idleTimer&&!w.idleFired&&!p&&!A&&(w.idleTimer=s(()=>{if(w.idleTimer=void 0,o.now()<C+w.idleAfter){it();return}E()&&(w.idleFired=!0,x=!0,ht(w,{}))},Math.max(0,C+w.idleAfter-o.now())))},lt=()=>{let w=p;if(!(!w||!E())){if(zt(),!w.expected||g()===w.expected){let F=w.entry.generation;K(w.action,void 0,()=>w.entry.generation===F)}C=o.now(),it()}},ct=w=>{if(typeof w!="string"||!w||!/^(\/|\?|#)/.test(w)||w.startsWith("//"))return null;try{let F=new URL(w,a.location.href);return F.origin===a.location.origin?F.pathname+F.search+F.hash:null}catch{return null}},et=async w=>{if(!E())return;let{rule:F}=w,H=w.generation,V=await ot(w,F.action,H,w.actionTemplate),rt=w.returnAfter||F.return_on_false,gt=rt&&(F.return_mode==="action"||!!F.return_action),Ft=gt?await ot(w,F.return_action,H,w.returnTemplate):null;if(!E()||H!==w.generation||!V||gt&&!Ft)return;let Jt=V.action==="navigate"?ct(V.navigation_path):null;if(V.action==="navigate"&&!Jt){z(w,"destination interne invalide.");return}let wt=rt?p?.entry===w?p.origin:g():void 0,Zt=w.returnAfter,ft=()=>H===w.generation;if(!rt){K(V,void 0,ft),C=o.now(),it();return}let Ce=!1;K(V,()=>{if(Ce||!E()||H!==w.generation)return;if(Ce=!0,!Jt&&!gt){z(w,"le retour précédent nécessite une action de navigation.");return}let Vt=gt?Ft:{action:"navigate",navigation_path:wt,navigation_replace:!0};zt(),p={entry:w,origin:wt,expected:Jt,action:Vt,deadline:Zt?o.now()+Zt:0},Zt&&(p.timer=s(lt,Zt)),C=o.now(),it()},ft)},ht=(w,F)=>{if(!E())return;B(w),w.data=F;let H=w.generation,V=w.delay;V?w.delayTimer=s(()=>{w.generation===H&&et(w)},V):et(w)},qt=(w,F)=>{if(F?.error){B(w),w.seeded=!1,w.initial=!1,z(w,"template invalide ; aucune action exécutée.");return}let H=w.onChange?y(F?.result):h(F?.result),V=H!==null&&H!==!1,rt=w.value,gt=w.seeded,Ft=w.initial!==!1;w.initial=!1,(V||!w.onChange)&&(w.value=H),w.seeded=!0,E()&&(V&&(gt?H!==rt:Ft&&w.rule.fire_on_load===!0)&&ht(w,{}),V||(B(w),w.rule.return_on_false&&p?.entry===w&&lt()))},I=()=>{E()&&p?.expected&&g()!==p.expected&&(zt(),C=o.now(),it())},q=w=>{if(!(w.isTrusted===!1||!E())&&(C=o.now(),x)){x=!1;for(let F of u)F.idleFired=!1;it()}},U=()=>{M=!0;for(let w of c)w.seeded=!1,w.initial=!1,B(w)},Y=()=>{M=!1;for(let w of c)w.seeded=!1;p?.deadline&&(l(p.timer),p.timer=s(lt,Math.max(0,p.deadline-o.now()))),C=o.now(),it()},st=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],At={add(w){l(L),d.add(w),Lt&&w.host.addEventListener("hass-action",G),p?.deadline&&p.deadline<=o.now()&&(l(p.timer),p.timer=s(lt,0)),p||it()},remove(w,F){d.delete(w),Lt&&w.host.removeEventListener("hass-action",G),N===w&&(N=void 0),d.size||(l(L),F?At.dispose():L=s(()=>At.dispose(),2e4))},dispose(){if(!A){A=!0,l(L),zt();for(let w of c)B(w),l(w.idleTimer);for(let w of f.values())w.active=!1,P(w.unsubscribe);for(let w of[...m])w.cancel();if(u.length)for(let w of st)a.removeEventListener(w,q,k);Lt&&(a.removeEventListener("location-changed",I),a.removeEventListener("popstate",I),a.removeEventListener("hashchange",I)),t.removeEventListener?.("disconnected",U),t.removeEventListener?.("ready",Y);for(let w of d)w.host.removeEventListener("hass-action",G);d.clear(),N=void 0,r()}}};for(let w of n){let F=w.trigger==="idle"?b(w.seconds):0,H={rule:w,number:c.length+1,generation:0,seeded:!1,onChange:w.on_change===!0,delay:b(w.delay),returnAfter:b(w.return_after),idleAfter:F,actionTemplate:J(w.action),returnTemplate:J(w.return_action)};c.push(H),w.trigger==="idle"&&u.push(H)}let Lt=c.some(w=>w.returnAfter||w.rule.return_on_false),Bt=!1;if(At.start=w=>{if(!(A||Bt)){if(w.hass.user?.id!==e){At.dispose();return}Bt=!0;for(let F of c)if(F.rule.trigger!=="idle"){if(F.rule.trigger==="template"){if(typeof F.rule.template!="string"||!F.rule.template.trim())continue;F.subscription="template:"+F.rule.template,X(F.subscription,{type:"render_template",template:F.rule.template,variables:{user_id:e},report_errors:!0},H=>qt(F,H));continue}w.hass.user?.is_admin&&(F.subscription="event:"+F.rule.event_type,X(F.subscription,{type:"subscribe_events",event_type:F.rule.event_type},H=>{E()&&S()?.hass.user?.is_admin&&_(H?.data,F.rule.event_data)&&ht(F,H.data||{})}))}}},u.length)for(let w of st)a.addEventListener(w,q,k);return Lt&&(a.addEventListener("location-changed",I),a.addEventListener("popstate",I),a.addEventListener("hashchange",I)),t.addEventListener?.("disconnected",U),t.addEventListener?.("ready",Y),At}var co=({root:t,lang:e,available:n=()=>!0,onSubmit:i,onDismiss:r=()=>{}})=>{let a=e.startsWith("fr"),o=a?"Code requis":"PIN required",s=a?"Code PIN":"PIN",l=a?"Valider":"Confirm",d=a?"Afficher le code":"Show PIN",c=document.createElement("dialog");c.className="signature-pin-dialog",c.setAttribute("aria-label",o),c.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(S=>'<button type="button" data-digit="'+S+'">'+S+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let u=c.querySelector("form"),f=c.querySelector("input"),m=c.querySelector(".signature-pin-error"),b=c.querySelector("[data-reveal]"),g=c.querySelector("[data-clear]"),h=[...c.querySelectorAll("[data-digit]")],y=c.querySelector('button[type="submit"]');c.querySelector("h2").textContent=o,f.setAttribute("aria-label",s),f.placeholder=s,c.querySelector("[data-close]").setAttribute("aria-label",a?"Annuler":"Cancel"),g.setAttribute("aria-label",a?"Effacer le code":"Clear PIN"),b.setAttribute("aria-label",d),y.setAttribute("aria-label",l),f.inputMode="none",f.readOnly=!0;let _=!1,k=!1,A=!1,L=()=>/^[0-9]+$/.test(f.value),C=()=>{f.disabled=b.disabled=_||k,h.forEach(S=>{S.disabled=_||k}),g.disabled=_||k||!f.value,y.disabled=_||k||!L()},M=()=>{f.type="password",b.setAttribute("aria-pressed","false"),b.setAttribute("aria-label",d)},p=()=>{A||(A=!0,f.value="",M(),c.open&&c.close(),c.remove(),r())},N=S=>{!_&&!k&&!A&&(f.value+=S,C(),f.focus())};h.forEach(S=>S.addEventListener("click",()=>N(S.dataset.digit))),g.addEventListener("click",()=>{f.value="",C(),f.focus()}),f.addEventListener("input",C),b.addEventListener("click",()=>{let S=f.type==="password";f.type=S?"text":"password",b.setAttribute("aria-pressed",String(S)),b.setAttribute("aria-label",S?a?"Masquer le code":"Hide PIN":d),f.focus()}),c.addEventListener("keydown",S=>{if(S.key==="Escape"){S.preventDefault(),S.stopPropagation(),p();return}_||k||S.ctrlKey||S.metaKey||S.altKey||(/^[0-9]$/.test(S.key)?(S.preventDefault(),N(S.key)):["Backspace","Delete"].includes(S.key)?(S.preventDefault(),f.value=S.key==="Delete"?"":f.value.slice(0,-1),C()):S.key==="Enter"&&S.target===f&&(S.preventDefault(),y.disabled||u.requestSubmit()))}),c.querySelector("[data-close]").addEventListener("click",p);let x=S=>{let{left:E,right:z,top:P,bottom:B}=c.getBoundingClientRect();return S.target===c&&(S.clientX<E||S.clientX>z||S.clientY<P||S.clientY>B)},T=!1;c.addEventListener("pointerdown",S=>{T=x(S)}),c.addEventListener("pointercancel",()=>{T=!1}),c.addEventListener("click",S=>{let E=T&&x(S);T=!1,E&&(S.preventDefault(),S.stopPropagation(),p())}),c.addEventListener("cancel",S=>{S.preventDefault(),p()}),c.addEventListener("close",p),u.addEventListener("submit",async S=>{if(S.preventDefault(),A||_||k||!L()||!u.reportValidity())return;if(!n()){f.value="",m.textContent=a?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,k=!0,C();return}_=!0,m.hidden=!0;let E=f.value;f.value="",M(),C();try{let z=await i(E);if(A)return;z?(m.textContent=z,m.hidden=!1):p()}catch{if(A)return;m.textContent=a?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{_=!1,A||(C(),f.focus())}}),C(),t.append(c);try{c.showModal(),f.focus()}catch{p()}return{dialog:c,dismiss:p}},Ji=`
.signature-pin-dialog {
  box-sizing: border-box;
  position: fixed;
  inset: 0;
  margin: auto;
  width: min(420px, calc(100vw - 24px));
  max-height: calc(100dvh - 24px);
  overflow: auto;
  padding: 24px;
  color: var(--primary-text-color, #212121);
  background: var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)));
  border: 1px solid var(--signature-card-border-color, var(--divider-color, #ddd));
  border-radius: calc(var(--signature-card-border-radius, 22px) + 10px);
  box-shadow: var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 8px 32px rgb(0 0 0 / .2)));
  font-family: var(--signature-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
}
.signature-pin-dialog::backdrop { background: rgb(0 0 0 / .45); }
.signature-pin-dialog form { display: grid; gap: 24px; margin: 0; }
.signature-pin-header { display: flex; align-items: center; gap: 8px; }
.signature-pin-dialog h2 {
  margin: 0;
  font-size: var(--signature-title-font-size, 22px);
  font-weight: var(--signature-font-weight-semibold, 600);
  line-height: 1.3;
}
.signature-pin-dialog button {
  display: inline-grid;
  place-items: center;
  box-sizing: border-box;
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
.signature-pin-dialog button:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 2px; }
.signature-pin-dialog button:disabled { opacity: .4; cursor: default; }
.signature-pin-header button { font-size: 32px; flex: 0 0 44px; }
.signature-pin-field {
  display: flex;
  align-items: center;
  min-height: 68px;
  padding: 0 12px 0 16px;
  background: var(--signature-control-background, var(--secondary-background-color, #f3f3f3));
  border-radius: 4px 4px 0 0;
  border-bottom: 1px solid var(--secondary-text-color, #777);
}
.signature-pin-field:focus-within { border-bottom-color: var(--primary-color, #03a9f4); }
.signature-pin-dialog input {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  height: 64px;
  padding: 0;
  font: inherit;
  font-size: 20px;
  color: var(--primary-text-color, #212121);
  background: transparent;
  border: 0;
  outline: 0;
}
.signature-pin-dialog input[readonly] { caret-color: transparent; }
.signature-pin-dialog input::placeholder { color: var(--secondary-text-color, #777); opacity: 1; }
.signature-pin-field button { color: var(--secondary-text-color, #777); flex: 0 0 44px; }
.signature-pin-field svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 2; }
.signature-pin-slash { display: none; }
[data-reveal][aria-pressed="true"] .signature-pin-slash { display: initial; }
.signature-pin-keypad {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px 16px;
  justify-items: center;
  justify-self: center;
  width: 100%;
  max-width: 320px;
  padding: 8px 0;
}
.signature-pin-keypad button {
  width: clamp(52px, 18vw, 72px);
  height: clamp(52px, 18vw, 72px);
  background: var(--signature-control-background, var(--secondary-background-color, #f3f3f3));
  font-size: 30px;
  font-weight: 500;
  user-select: none;
}
.signature-pin-keypad button:active:not(:disabled) { filter: brightness(.92); }
.signature-pin-keypad button[type="submit"] {
  background: color-mix(in srgb, var(--success-color, #43a047) 18%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff))));
  color: var(--success-color, #43a047);
}
.signature-pin-error { margin: 0; color: var(--error-color, #db4437); font-size: var(--signature-secondary-font-size, 13px); line-height: 1.3; }
.signature-pin-error[hidden] { display: none; }
`;var Ke=new WeakMap,uo=["hass-action","hass-more-info"];function po(t,e,n){return!t||t.enabled===!1||Array.isArray(t.users)&&t.users.length&&e&&!t.users.includes(e)?!1:t.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(t.sub_buttons)||!t.sub_buttons.length||t.sub_buttons.some(i=>String(i)===String(n)))}function Zi(t,e){let n=0,i=!0;for(let r=e;r;r=r.parentNode??r.host)if(!n&&r.dataset?.pinIndex&&(n=Number(r.dataset.pinIndex)||0),(r.hidden||r.disabled||r.getAttribute?.("aria-disabled")==="true")&&(i=!1),r===t)return{index:n,available:i&&t.isConnected};return{index:0,available:!1}}var Dl=[...new Set([...Ji.matchAll(/var\((--[\w-]+)/g)].map(t=>t[1]))];function Ol(t){let e=document.createElement("div");e.style.display="contents";let n=getComputedStyle(t);for(let a of Dl)e.style.setProperty(a,n.getPropertyValue(a));let i=e.attachShadow({mode:"open"}),r=document.createElement("style");return r.textContent=Ji,i.append(r),t.ownerDocument.body.append(e),{root:i,wrapper:e}}function Rl(t,e,n,i){let{host:r,options:a,user:o}=t,{index:s,available:l}=Zi(r,e);if(!l)return;if(!po(a,o,s))return n();if(t.pending){if(!t.pending.current||t.pending.current())return;t.pending.dismiss()}let{root:d,wrapper:c}=Ol(r),u=t.hass.language||t.hass.locale?.language||"en",f=u.startsWith("fr"),m=a.code_hash??(/^[0-9]+$/.test(String(a.code??""))?be(String(a.code)):null),b={};return t.pending=b,new Promise((g,h)=>{let y=()=>{let A=Zi(r,e);return Ke.get(r)===t&&t.pending===b&&A.available&&A.index===s&&(!i||i())&&(!r.hass||r.hass.user?.id===o&&r.hass.connection===t.connection)};b.current=y;let k=co({root:d,lang:u,available:y,onDismiss:()=>{t.pending===b&&(t.pending=void 0),c.remove(),g()},onSubmit:A=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return f?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(be(A)!==m.toLowerCase())return f?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!y())return f?"Commande expirée.":"Action expired.";try{g(n())}catch(L){h(L)}}});b.dismiss=k.dismiss})}function Gi(t){let e=Ke.get(t);if(e){Ke.delete(t),e.pending?.dismiss();for(let n of uo)t.removeEventListener(n,e.intercept,!0)}}function mo(t,e,n){let i=e.pin??e.signature_pin,r=Ke.get(t);if(r&&r.config===e&&r.user===n.user?.id&&r.connection===n.connection){r.hass=n;return}if(Gi(t),!i||i.enabled===!1)return;let a=new WeakSet,o={host:t,options:i,config:e,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(a.delete(s))return;let l=s.composedPath()[0],{index:d}=Zi(t,l);if(!po(i,o.user,d))return;s.preventDefault(),s.stopImmediatePropagation();let c=structuredClone(s.detail);if(c&&typeof c=="object")for(let u of Object.getOwnPropertySymbols(s.detail))c[u]=s.detail[u];Rl(o,l,()=>{let u=new CustomEvent(s.type,{detail:c,bubbles:!0,composed:!0,cancelable:!0});a.add(u),l.dispatchEvent(u)},c?.[Ki])},Ke.set(t,o);for(let s of uo)t.addEventListener(s,o.intercept,!0)}var Fn=new WeakMap,fo=new WeakMap,ho=(t,e)=>!Array.isArray(t)||!t.length||t.includes(e);function Xi(t){return Array.isArray(t)?t.map(Xi):t&&typeof t=="object"?Object.fromEntries(Object.keys(t).sort().map(e=>[e,Xi(t[e])])):t}function Wl(t,e,n){let i=new Map;for(let r of Array.isArray(t.rules)?t.rules:[]){if(!r||r.enabled===!1||!ho(r.users,e)||r.trigger==="event"&&(!n||typeof r.event_type!="string"||!r.event_type.trim())||!["event","template","idle"].includes(r.trigger)||!r.action?.action||r.trigger==="template"&&(typeof r.template!="string"||!r.template.trim())||r.trigger==="idle"&&!(Number(r.seconds)>0&&Number.isFinite(Number(r.seconds))))continue;let{id:a,name:o,users:s,enabled:l,...d}=r;d.return_mode==="previous"&&delete d.return_action,(d.return_mode==="previous"||d.return_action)&&delete d.return_mode;let c=JSON.stringify(Xi(d));i.has(c)||i.set(c,d)}return i}function Yi(t,e){let n=Fn.get(t);n&&(Fn.delete(t),n.session?.remove(n,e))}function go(t){Yi(t,!1)}function bo(t,e,n){let i=e?.reactions,r=n?.user?.id,a=!!n?.user?.is_admin,o=n?.connection;if(!t.isConnected||t.editMode||t.preview||!i||i.enabled===!1||!r||!o||!ho(i.users,r)){Yi(t,!0);return}let s=Fn.get(t);if(s&&s.connection===o&&s.user===r&&s.admin===a&&s.options===i){s.config=e,s.hass=n;return}let l=Wl(i,r,a),d=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===r&&s.admin===a&&s.signature===d){Object.assign(s,{config:e,options:i,hass:n});return}Yi(t,!0);let c={host:t,hass:n,config:e,options:i,user:r,admin:a,connection:o,signature:d};if(Fn.set(t,c),!l.size)return;let u=fo.get(o);u||fo.set(o,u=new Map);let f=JSON.stringify([r,d]),m=u.get(f);if(!m){let b=t.ownerDocument?.defaultView||window;m=lo(o,r,[...l.values()],b,()=>{u.get(f)===m&&u.delete(f)}),u.set(f,m)}c.session=m,m.add(c),m.start(c)}var ql={daily_history:nr,compact:rn,square:hr,activities:ri,room:Ur,panel:$r,header:Sa,navigation:Aa,weather:Ea,wind_rose:Ta,flow:Wa,energy_balance:Pi,hue:ao,irrigation:$i},Bl={daily_history:qn,compact:an,activities:Er,room:hn,panel:hn,header:vn,navigation:vn,weather:za,wind_rose:Na,flow:Ln,energy_balance:Ln,hue:Ae,irrigation:Ae},Vl=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t);function Hl(t,e){let n=["header","navigation"].includes(e)?Ni(t):void 0,i=new Set([...dt(t),...Ze(t,n)]),r=new Set,a=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(a=!0),s.condition==="screen"&&typeof s.media_query=="string"&&r.add(s.media_query);for(let[l,d]of Object.entries(s))["pin","reactions","signature_pin","signature_reactions"].includes(l)||(Vl(d)?i.add(d):typeof d=="object"&&o(d))}}return o(t),{ids:[...i],queries:r,location:a}}var Qi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(e,n=[],i=[]){return ir(this.kind,e,n,i)}setConfig(e){let n=this.constructor.kind;rr(e,n),this._stop(),this._config=e,this._fields=Lr(e),this._watch=Hl(e,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(e){this._editMode!==e&&(this._editMode=e,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(e){this._preview!==e&&(this._preview=e,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(e){this._hass=e,this._schedule()}getCardSize(){let e=this.constructor.kind;return e==="irrigation"&&this.getGridOptions().rows===2?2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[e]??1}getGridOptions(){return ar(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),go(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let e of this._listeners)e();this._listeners=[],Bl[this.constructor.kind]?.(this.shadowRoot),Gi(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let e=this._hass,n=this.constructor.kind,i=this._last,r=this._dirty;this._dirty=!1;let a=!this._templates||this._connection!==e.connection;if(a){if(this._stop(),this._connection=e.connection,this._templates=Nr(this._config,this._fields,e.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,!["activities","header","navigation"].includes(n)){let s=()=>{this._dirty=!0,this._schedule()};this._listeners.push(tr(this._config,e.connection,s))}if(n!=="activities")for(let s of this._watch.queries){let l=matchMedia(s),d=()=>{this._dirty=!0,this._schedule()};l.addEventListener("change",d),this._listeners.push(()=>l.removeEventListener("change",d))}}if(mo(this,this._config,e),bo(this,this._config,e),!a&&!r&&i&&e.connection===i.connection&&e.language===i.language&&e.locale===i.locale&&e.themes===i.themes&&e.user===i.user&&e.entities===i.entities&&e.config===i.config&&e.localize===i.localize&&(!this._watch.location||e.states===i.states)&&this._watch.ids.every(s=>e.states[s]===i.states[s]))return;this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&Gn(this._config,this._renderConfig));let o=this._renderConfig.styles||"";o!==this._styles&&(this._styles=o,(o||this._sheet)&&(this._sheet??=new CSSStyleSheet,this._sheet.replaceSync(o),this.shadowRoot.adoptedStyleSheets=o?[this._sheet]:[])),this._last=e,ql[n](this.shadowRoot,this._renderConfig,e,this._config)}},yo=window.customCards??=[],xo=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[t,[e,n,i,r]]of Object.entries(Bn)){let a=Vn(t);customElements.get(a)||customElements.define(a,class extends Qi{static kind=t}),yo.some(o=>o.type===a)||yo.push({type:a,get name(){return"Signature "+(xo()?e:n)},get description(){return xo()?i:r},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
