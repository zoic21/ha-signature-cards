/*! Signature Cards v2.1.2 | GPL-3.0-only */
function xo(t,e){return(Array.isArray(e)?e:[e]).flatMap(i=>{let r=typeof i=="string"&&t.states?.[i];return r?[i,r.state]:[i]})}function Dn(t,e){let n=t.states?.[e]?.state??e;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var vo=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function oe(t){return typeof t?.condition=="string"&&(!vo.has(t.condition)||t.condition==="numeric_state"&&typeof t.value_template=="string")}function se(t,e){if(t.condition==="time"&&Array.isArray(t.weekdays)){let{weekdays:d,...u}=t;return d.length&&(u.weekday=d),u}if(t.condition!=="numeric_state"||typeof t.value_template!="string")return t;let{entity:n,entity_id:i,value_template:r,...a}=t,o=i??n??e,l="{% set value = "+(t.attribute?"state.attributes.get("+JSON.stringify(t.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+r,c=d=>({...a,entity_id:d,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function wo(t){return t.includes(!1)?!1:t.includes(void 0)?void 0:!0}function _o(t){return t.includes(!0)?!0:t.includes(void 0)?void 0:!1}function On(t,e,n,i){if(!e||typeof e!="object")return;if(e.enabled===!1)return!0;let r=e.condition??"state";if(oe(e))return i?i(e):ko(t.connection,e,n);if(["and","or","not"].includes(r)){if(!Array.isArray(e.conditions))return;let o=e.conditions.filter(l=>l?.enabled!==!1).map(l=>On(t,l,n,i));if(r==="and")return wo(o);let s=_o(o);return r==="not"&&s!==void 0?!s:s}if(r==="view_columns")return!0;if(r==="user")return Array.isArray(e.users)&&e.users.includes(t.user?.id);if(r==="screen")return typeof e.media_query=="string"&&!!globalThis.matchMedia?.(e.media_query).matches;if(r==="location"){let o=t.user?.id,s=o&&Object.values(t.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(e.locations)&&e.locations.includes(s.state)}let a=e.entity??e.entity_id??n;if(r==="state"){if(typeof a!="string")return;let o=t.states?.[a],s=o&&e.attribute?o.attributes?.[e.attribute]:o?.state??"unavailable";if(e.state==null&&e.state_not==null)return;let l=xo(t,e.state??e.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return e.state!=null?l:!l}if(r==="numeric_state"){if(e.above==null&&e.below==null)return;let o=e.below==null?1/0:Dn(t,e.below),s=e.above==null?-1/0:Dn(t,e.above);return(Array.isArray(a)?a:[a]).some(l=>{let c=t.states?.[l],d=Dn(t,e.attribute?c?.attributes?.[e.attribute]:c?.state);return Number.isFinite(d)&&d>s&&d<o})}}function _t(t,e,n,i){return e==null?!0:Array.isArray(e)?e.every(r=>On(t,r,n,i)===!0):typeof e=="object"&&On(t,e,n,i)===!0}var Rn=new WeakMap;function ko(t,e,n){return Rn.get(t)?.get(JSON.stringify(se(e,n)))?.result}function Qi(t,e,n){if(!e?.subscribeMessage)return()=>{};let i=Rn.get(e);i||Rn.set(e,i=new Map);let r=new Set;function a(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(f=>a(f,l));return}if(!oe(s)){a(s.conditions,l);return}let c=se(s,l),d=JSON.stringify(c);if(r.has(d))return;r.add(d);let u=i.get(d);u||(u={listeners:new Set},i.set(d,u),u.subscription=Promise.resolve().then(()=>e.subscribeMessage(f=>{if(!(typeof f.result!="boolean"||u.result===f.result)){u.result=f.result;for(let m of u.listeners)m()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),u.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(d=>o(d,l));return}let c=s.entity||l;a(s.visibility??s.conditions,c);for(let d of["main","bottom","group","buttons","sub_buttons","sub_button","information"])o(s[d],c)}for(let s of["sub_buttons","sub_button","information"])o(t[s],t.entity);return()=>{for(let s of r){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function v(t,e,n){let i=document.createElement(t);return e&&(i.className=e),t==="button"&&(i.type="button"),n?.append(i),i}function P(t,e){let n=String(e??"");t.textContent!==n&&(t.textContent=n)}function It(t,e){let n=t.root.host;(e?!t.ownsHidden:n.hidden)||(t.ownsHidden=!e,n.hidden=!e,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:e},bubbles:!0,composed:!0})))}var Je=new Map,Wn=36e5,So=24*Wn;function kt(t,e,n=0){let i=Je.get(e);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},Je.size>=32&&Je.clear(),Je.set(e,i));let r=l=>{let c=i.formatter.formatToParts(l),d=u=>Number(c.find(f=>f.type===u).value);return Date.UTC(d("year"),d("month")-1,d("day"))},a=r(t)+n*So;if(i.dates.has(a))return i.dates.get(a);let o=(a-36*Wn)/1e3,s=(a+36*Wn)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);r(l*1e3)<a?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(a,s*1e3),s*1e3}var Ce=new WeakMap,tr=new WeakMap,Ao=`
:host{display:block;color:var(--primary-text-color)}
table{width:100%;border-spacing:0;font:inherit;font-size:13px;font-variant-numeric:tabular-nums}
caption{text-align:start;font-weight:600;font-size:14px}
.heading{display:flex;align-items:center;justify-content:space-between;min-height:34px}
th,td{padding:5px 6px;text-align:start}th:last-child,td:last-child{text-align:end}
button{color:inherit;background:var(--secondary-background-color);border:0;border-radius:50%;min-width:34px;min-height:34px;cursor:pointer}
[hidden]{display:none!important}.message{text-align:center!important}
`;async function Co(t,e,n){let i=t.config?.time_zone||"UTC",r=Math.min(366,Math.max(1,Math.trunc(Number(e.days)||30))),a=kt(n,i),o=kt(n,i,1-r),s=m=>new Date(m).toISOString(),l={types:["change"]};e.units&&(l.units=e.units);let[c,d]=await Promise.all([o===a?{}:t.callWS({type:"recorder/statistics_during_period",statistic_ids:[e.entity],period:"day",start_time:s(o),end_time:s(a-1),...l}),t.callWS({type:"recorder/statistic_during_period",statistic_id:e.entity,fixed_period:{start_time:s(a),end_time:s(n)},...l})]);if(!c||typeof c!="object"||Array.isArray(c)||!d||typeof d!="object"||Array.isArray(d))throw Error("Invalid recorder response");let u=c[e.entity]??[];if(!Array.isArray(u))throw Error("Invalid daily statistics");let f=u.map(({start:m,change:b})=>({start:typeof m=="number"?m:Date.parse(m),change:b})).filter(m=>m.start>=o&&m.start<a);return f.push({start:a,change:d.change}),f.filter(m=>Number.isFinite(m.change)&&(!e.positive_only||m.change>0)).sort((m,b)=>b.start-m.start)}function zo(t,e,n,i){let r=t.connection||t,a=tr.get(r);a||tr.set(r,a=new Map);let o=JSON.stringify([e.entity,e.days,e.units,e.positive_only,t.config?.time_zone,i]),s=a.get(o);if(s&&n-s.at<3e4)return s.result;a.size>=64&&a.delete(a.keys().next().value);let l=Co(t,e,n);return a.set(o,{at:n,result:l}),l}function Eo(t){let e=v("style");e.textContent=Ao;let n=v("table","history"),i=v("caption","",n),r=v("div","heading",i),a=v("span","title",r),o=v("button","toggle",r),s=v("tr","",v("thead","",n)),l=v("th","",s),c=v("th","",s);l.scope=c.scope="col";let d=v("tbody","",n);t.replaceChildren(e,n);let u={root:t,expanded:!1};function f(){let{hass:b,config:g,rows:h}=u,y=b.locale?.language||b.language||"en",_=y.startsWith("fr");P(a,g.name||b.states?.[g.entity]?.attributes.friendly_name||g.entity),P(l,g.date_label||"Date"),P(c,g.value_label||(_?"Variation":"Change"));let S=Math.max(1,Math.trunc(+g.visible_rows||5));if(o.hidden=!h||h.length<=S,o.textContent=u.expanded?"⌃":"⌄",o.setAttribute("aria-expanded",String(u.expanded)),o.setAttribute("aria-label",u.expanded?_?"Replier":"Collapse":_?"Tout afficher":"Show all"),d.replaceChildren(),!h?.length){let M=v("td","message",v("tr","",d));M.colSpan=2,P(M,u.failed?_?"Historique indisponible":"History unavailable":h?_?"Aucun historique":"No history":_?"Chargement de l’historique…":"Loading history…");return}let E=new Intl.DateTimeFormat(y,{timeZone:b.config?.time_zone||"UTC",day:"numeric",month:"short",year:"numeric"}),L=new Intl.NumberFormat(y,{minimumFractionDigits:2,maximumFractionDigits:2}),A=g.unit??b.states?.[g.entity]?.attributes.unit_of_measurement??"";for(let M of u.expanded?h:h.slice(0,S)){let p=v("tr","",d);P(v("td","",p),E.format(M.start));let N=M.change>0&&M.change<.005?"<"+L.format(.01):L.format(M.change);P(v("td","",p),[N,A].filter(Boolean).join(" "))}}async function m(){if(clearTimeout(u.timer),!u.config?.entity||u.config.popup&&!t.host.preview&&!t.host.editMode&&location.hash!==u.config.popup||u.pending)return;let b=Date.now(),g=b-(u.lastRead||0),h=u.hass.states?.[u.config.entity]?.last_updated,y=u.failed?6e4:h!==u.stamp?3e4:3e5,_=u.hass.config?.time_zone||"UTC",S=kt(b,_);if(u.today===S&&g<y){u.timer=setTimeout(m,Math.min(y-g,kt(b,_,1)-b));return}u.today=S,u.pending=!0,u.lastRead=b,u.stamp=h;try{u.rows=await zo(u.hass,u.config,b,S),u.failed=!1}catch{u.rows=[],u.failed=!0}Ce.get(t)===u&&(u.pending=!1,f(),m())}o.addEventListener("click",()=>{u.expanded=!u.expanded,f()});for(let b of["hashchange","location-changed","popstate"])window.addEventListener(b,m);return u.paint=f,u.refresh=m,u.dispose=()=>{clearTimeout(u.timer);for(let b of["hashchange","location-changed","popstate"])window.removeEventListener(b,m)},Ce.set(t,u),u}function Bn(t){Ce.get(t)?.dispose(),Ce.delete(t)}function er(t,e,n){let i=Ce.get(t);(!i||i.config!==e)&&(Bn(t),i=Eo(t)),i.config=e,i.hass=n,e.entity||(i.rows=[]),i.paint(),i.refresh()}var qn={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],energy_balance:["Bilan énergétique","Energy Balance","Répartition de la consommation du jour.","Breakdown of today’s energy consumption."],daily_history:["Historique journalier","Daily History","Variations quotidiennes d’un compteur.","Daily changes of a cumulative sensor."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."],irrigation:["Arrosage","Irrigation","Programme et historique des arrosages.","Irrigation schedule and history."]},Vn=t=>"signature-"+t.replaceAll("_","-"),Mo=new Map(Object.keys(qn).map(t=>["custom:"+Vn(t),t])),St=t=>Mo.get(t?.type),ze=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t);function nr(t,e,n=[],i=[]){let r=e?.states??{},a=[...new Set([...n,...i,...Object.keys(r)])].filter(ze),o=d=>a.find(u=>u.startsWith(d+".")),s=d=>a.find(u=>r[u]?.attributes?.device_class===d),l=(d,u="entity")=>d?{[u]:d}:{},c=d=>d.startsWith("sensor.")&&["total","total_increasing"].includes(r[d]?.attributes?.state_class);switch(t){case"compact":return l(n.find(ze)??o("sensor")??a[0]);case"square":case"panel":return l(o("sensor")??a[0]);case"room":return{...l(s("temperature"),"temperature_entity"),...l(s("humidity"),"humidity_entity")};case"activities":{let d=o("media_player")??a[0];return{items:d?[{entity:d}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let d=globalThis.location?.pathname;return{items:[{name:e?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",path:d&&d!=="/"?d:"/lovelace/0"}]}}case"weather":return l(o("weather"));case"wind_rose":return l(a.find(d=>d.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(d)));case"flow":{let d=s("power");return d?{slots:{2:{primary:d}}}:{}}case"energy_balance":{let d=a.find(u=>c(u)&&r[u].attributes.device_class==="energy");return d?{imports:[d]}:{}}case"daily_history":return l(a.find(c));case"hue":return l(o("light"));case"irrigation":return{role:"zone",...l(s("moisture")??s("humidity")),...l(o("calendar"),"calendar")}}}function ir(t,e=St(t)){let n=St(t);if(!n||n!==e)throw Error("Signature Cards: invalid card type.");if(t.entity&&!ze(t.entity))throw Error("Signature Cards: invalid entity.");if(t.styles!=null&&typeof t.styles!="string")throw Error("Signature Cards: styles must be CSS text.");if(t.range){let{entity:i,min:r,max:a,step:o=1,end_value:s}=t.range;if(!["compact","hue","irrigation"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(i)||![r,a,o].every(Number.isFinite)||o<=0||r>=a||s!=null&&(!i.startsWith("input_text.")||typeof s!="string"||!s.length||!Number.isInteger((a-r)/o)))throw Error("Signature Cards: invalid range control.")}if(n==="activities"&&(!Array.isArray(t.items)||t.items.some(i=>!ze(i?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&t.items&&!Array.isArray(t.items))throw Error("Signature Cards: navigation items must be a list.");if(n==="irrigation"&&t.role==="zone"&&t.day_entities!=null&&(!Array.isArray(t.day_entities)||t.day_entities.length>7||t.day_entities.some(i=>i!=null&&!ze(i))))throw Error("Signature Cards: day_entities must contain up to seven entity IDs in Monday–Sunday order.")}function rr(t,e={}){return t==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:t==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:t==="compact"&&!(e.commands_only||e.range||e.multiline||Array.isArray(e.sub_buttons)&&e.sub_buttons.some(r=>/^bottom-/.test(r?.group_name??"")))||t==="irrigation"&&e.role==="zone"||["activities","energy_balance"].includes(t)||t==="weather"&&(e.presentation??"strip")==="strip"?1:"auto",min_columns:t==="activities"?4:3,min_rows:1}}var ar={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function $(t,e="var(--blue-color, #2196f3)"){if(typeof t!="string"||!t.trim())return e;let n=t.trim(),i=n.toLowerCase();return Object.hasOwn(ar,i)?`var(--${i}-color, ${ar[i]})`:globalThis.CSS?.supports("color",n)?n:e}function O(t){if(typeof t!="number"&&(typeof t!="string"||!t.trim()))return null;let e=Number(t);return Number.isFinite(e)?e:null}function Lo(t){if(typeof t!="string")return null;let e=t.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(e)return e.length===3&&(e=Array.from(e,r=>r+r).join("")),e.match(/../g).map(r=>Number.parseInt(r,16));let n=t.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(r=>r<=255)?i.map(Math.round):null}function No(t,e){if(t?.enabled===!1||!Array.isArray(t?.values))return null;let n=[];for(let o of t.values){let s=O(o?.value),l=Lo(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=O(e);if(i===null)return"var(--secondary-text-color, #888)";let r=o=>`rgb(${o.join(", ")})`,a=n[0];for(let o of n.slice(1)){if(i<=o.at){if(t.transition==="hard"||i<=a.at)return r(a.rgb);let s=(i-a.at)/(o.at-a.at);return r(a.rgb.map((l,c)=>Math.round(l+s*(o.rgb[c]-l))))}a=o}return r(a.rgb)}function Et(t,e,n,i){let r=n.states?.[i],a=e.color_thresholds,o=n.states?.[a?.entity||i],s=a?.attribute?o?.attributes?.[a.attribute]:o?.state,l=No(a,s),c=$(e.color),d=l||$(e.background||e.color);t.style.color=l||$(e.icon_color,c),t.style.backgroundColor=l&&a.background===!1||e.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let u=!r||["unknown","unavailable"].includes(r.state),f=O(e.icon_opacity);i&&u&&(f=O(e.icon_opacity_unavailable)??f),t.style.opacity=f===null?"":String(Math.max(0,Math.min(1,f)));let m=$(e.icon_border_color,"");t.style.boxShadow=m?`inset 0 0 0 2px ${m}`:""}var To=/^[a-z0-9_]+\.[a-z0-9_]+$/,Po=/^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,jo={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},Io={active:"mdi:exclamation",pending:"mdi:clock-outline"},Fo={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},$n="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",Kn=new WeakMap,or=new WeakMap,Hn=new WeakMap;function Zn(t){return typeof t=="string"&&To.test(t)}function dt(t){if(!t||typeof t!="object")return[];let e=Kn.get(t);if(e)return e;let n=new Set;function i(a){Zn(a)&&n.add(a)}function r(a,o){if(typeof a=="string"){if(Po.test(o)&&i(a),/\{[\{%]|\$\{/.test(a)){for(let s of a.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of a.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(a))for(let s of a)r(s,o);else if(a&&typeof a=="object")for(let[s,l]of Object.entries(a))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","signature_pin","reactions","signature_reactions"].includes(s)||r(l,s)}return i(t.entity),r(t,""),e=Object.freeze([...n]),Kn.set(t,e),e}function Jn(t,e){let n=t?.sensors?.[e];return Zn(n)?n:jo[e]}function Ee(t,e){if(e===void 0)return t;if(!e||typeof e!="object")return e;let n={...t,...e};for(let i of["sensors","colors","icons","entities"])t?.[i]&&e[i]&&(n[i]={...t[i],...e[i]});return n}function Ze(t,e){let n=t?.alert_manager,i=St(t),r=e??(i==="activities"&&Array.isArray(t.items)?t.items:void 0),a=r?r.map(s=>Ee(n,s?.alert_manager)):[];(!r||i==="header")&&a.push(n);let o=new Set;for(let s of a)s!==!1&&(o.add(Jn(s,"active")),o.add(Jn(s,"pending")));return[...o]}var sr={records:new Map,truncated:!1};function Do(t,e,n){let i=e.states?.[n],r=t.get(n);if(!i)return t.delete(n),sr;if(r?.source===i)return r.index;let a=Number(i.state);if(!Number.isInteger(a)||a<=0)return t.delete(n),sr;let o=i.attributes?.alerts_revision;if(o!=null&&r?.revision===o&&r.count===a&&r.source.last_changed===i.last_changed)return r.source=i,r.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let u of l){if(typeof u?.id!="string"||!Zn(u.entity_id))continue;let[f,m]=u.id.split(":");if(!f||!m)continue;let b=f==="rule"?null:f,g={id:u.id,pack:b,rule:b?null:m},h=s.get(u.entity_id);h?h.push(g):s.set(u.entity_id,[g])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:s,truncated:c};return t.set(n,{source:i,revision:o,count:a,index:d}),d}function Un(t,e){return t!=null&&Object.hasOwn(t,e)?t[e]:void 0}function Oo(t,e,n,i){let r=Un(n?.entities,e);if(r?.exclude===!0)return null;let a=null;for(let l of t){if(Array.isArray(r?.exclude)&&r.exclude.includes(l.pack??l.rule))continue;let c,d;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(r?.packs||{},l.pack))continue;c=Un(n?.packs,l.pack),d=Un(r?.packs,l.pack)}let u=[d,r,c,n];i==="pending"&&u.find(f=>f?.ignore_pending!=null)?.ignore_pending===!0||(!a||l.id<a.record.id)&&(a={record:l,policies:u})}if(!a)return null;let o=Fo[i],s=Io[i];for(let l of a.policies.reverse()){o=$(l?.colors?.[i],o);let c=l?.icons?.[i];typeof c=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(c)&&(s=c)}return{id:a.record.id,entity:e,state:i,icon:s,color:o}}function Ge(t,e,n=dt(e)){let i=e?.alert_manager;if(i===!1||!n.length||!t)return null;let r=t.connection||t,a=or.get(r);a||or.set(r,a=new Map);let o=!1;for(let s of["active","pending"]){let l=Do(a,t,Jn(i,s));o||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let u=Oo(d,c,i,s);if(u)return{...u,truncated:o}}}return null}function at(t,e,n){if(e?.alert_manager?.show_badge===!1)return null;let i=Ge(t,e,n);if(!i)return null;let r=(t.locale?.language||t.language||"").toLowerCase().startsWith("fr"),a=i.state==="active"?r?"Alerte active":"Active alert":r?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",a),o.title=i.truncated?a+(r?" · Liste des alertes partielle":" · Partial alert list"):a,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${$n})`,o.style.boxShadow=`0 0 0 2px ${$n}`,o.style.color=e?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function vt(t,e,n,i){let r=n?.alert_manager?.color_card===!0?Ge(e,n,i):null,a=Hn.get(t);if(!r){a&&t.style.backgroundColor===a.applied&&(t.style.backgroundColor=a.original),Hn.delete(t);return}let o=a&&t.style.backgroundColor===a.applied?a.original:t.style.backgroundColor;t.style.backgroundColor=`color-mix(in srgb, ${r.color} 16%, ${$n})`,Hn.set(t,{original:o,applied:t.style.backgroundColor})}function Gn(t,e){!t||!e||typeof t!="object"||typeof e!="object"||(Kn.set(e,Object.freeze([...new Set([...dt(t),...dt(e)])])),Array.isArray(t.items)&&t.items.forEach((n,i)=>Gn(n,e.items?.[i])))}function bt(t,e,n){let i=t?.states?.[e];if(!i)return"—";if(n){let r=i.attributes[n];return r==null?"—":t.formatEntityAttributeValue?.(i,n)??String(r)}return typeof t.formatEntityState=="function"?t.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(r=>r!=null&&r!=="").join(" ")}function nt(t){let e=document.createElement("ha-icon");return e.icon=t,e.setAttribute("aria-hidden","true"),e}function Xe(t){if(typeof t!="string"||!t.trim()||/[\u0000-\u001f]/.test(t))return null;try{let e=new URL(t,document.baseURI);return/^(https?:)$/.test(e.protocol)?e.href:null}catch{return null}}function lr(t,e,n){let i=t?.states?.[e];if(n.icon||i?.attributes.icon||!i)return nt(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let r=document.createElement("ha-state-icon");return r.hass=t,r.stateObj=i,r.setAttribute("aria-hidden","true"),r}function Mt(t,e,n={}){let i=n.illustration||n.image,r=typeof i=="object"&&i?i:{image:i},a=t?.themes?.darkMode,o=a==null?null:a?r.image_dark:r.image_light,s=t?.states?.[e]?.attributes.entity_picture,l=r.media_artwork===!0&&Xe(s),c=l||Xe(o)||Xe(r.image)||!i&&!n.icon&&Xe(s);if(!c)return lr(t,e,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(r.columns))||1)),u=Math.min(16,Math.max(1,Math.trunc(Number(r.rows))||1)),f=a?r.index_dark??r.index:r.index,m=Number(f??0),b=!l&&(d>1||u>1);if(b&&(!Number.isInteger(m)||m<0||m>=u*d||f==="")){let y=document.createElement("span");return y.dataset.artwork="empty",y.setAttribute("aria-hidden","true"),y}let g=document.createElement("img");g.alt="",g.draggable=!1,g.decoding="async";let h=document.createElement("span");if(h.dataset.artwork=b?"atlas":"image",h.setAttribute("aria-hidden","true"),h.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",g.addEventListener("error",()=>h.replaceChildren(lr(t,e,n)),{once:!0}),b){let y=(_,S)=>S===1?0:Math.max(-50,Math.min(50,Number(_)||0));g.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(g.style,{width:d*100+"%",height:u*100+"%",left:-(m%d*100+y(a?r.offset_x_dark??r.offset_x:r.offset_x,d))+"%",top:-(Math.floor(m/d)*100+y(a?r.offset_y_dark??r.offset_y:r.offset_y,u))+"%"})}else g.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return g.src=c,h.append(g),h}function ut(t,e,n,i={action:"more-info"},r){let a=typeof i=="string"?{action:i}:i;return!a||a.action==="none"?void 0:(r?.getRootNode?.().host===e?r:e).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:a},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Xn=new WeakMap;function Q(t,e,n,i,r={}){let a=Xn.get(t);if(a){Object.assign(a,{hass:e,host:n,entityId:i,config:r});return}let o={hass:e,host:n,entityId:i,config:r};Xn.set(t,o);let s,l,c,d=!1,u=!1,f=h=>{let y=o.config[h+"_action"];return y&&y!=="none"&&y.action!=="none"},m=h=>{t.isConnected&&ut(o.hass,o.host,o.entityId,o.config[h+"_action"],t)},b=h=>{for(let y of h.composedPath()){if(y===t)break;if(y?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Xn.has(y))return!0}return!1},g=()=>{clearTimeout(s),c=null};t.addEventListener("pointerdown",h=>{b(h)||h.button!==0||h.isPrimary===!1||(g(),u=d=!1,c=[h.clientX,h.clientY],f("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,d=!0,m("hold")},500)))}),t.addEventListener("pointermove",h=>{c&&Math.hypot(h.clientX-c[0],h.clientY-c[1])>8&&(u=!0,g())});for(let h of["pointercancel","pointerleave"])t.addEventListener(h,()=>{c&&(u=!0),g()});t.addEventListener("pointerup",g),t.addEventListener("contextmenu",h=>{!b(h)&&f("hold")&&h.preventDefault()}),t.addEventListener("click",h=>{if(!b(h)){if(h.stopPropagation(),d||u){d=u=!1;return}if(!f("double_tap")||h.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),t.tagName!=="BUTTON"&&t.tagName!=="A"&&(t.hasAttribute("role")||t.setAttribute("role","button"),t.hasAttribute("tabindex")||(t.tabIndex=0),t.addEventListener("keydown",h=>{!b(h)&&!h.repeat&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),h.stopPropagation(),m("tap"))}))}var Gt=`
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
`,Ro=t=>t;function Yn(t,e=v("button","select-face")){let n=!e.firstChild,i=n?v("span","selector-icon",e):null,r=n?v("span","caption",e):null,a=nt("mdi:chevron-down");a.className="chevron",e.append(a),e.slot="trigger";let o=v("div","sub selector"),s=v("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(e);let l=v("select","selector-fallback",o),c=[],d,u,f,m=[],b;function g(y,_){l.disabled||y===f||!c.includes(y)||t(y,_)}s.addEventListener("wa-select",y=>g(y.detail?.item?.value,e)),l.addEventListener("change",()=>{let y=l.value;l.value=f,g(y,l)});function h({values:y,value:_,label:S,caption:E,glyph:L,disabled:A=!1,optionLabel:M=Ro}){c=y;let p=JSON.stringify(c);if(p!==d||M!==u){for(let N of m)N.remove();m=c.map(N=>{let x=v("ha-dropdown-item");return x.setAttribute("value",N),P(x,M(N)),x}),s.append(...m),l.replaceChildren(...c.map(N=>new Option(M(N),N))),d=p,u=M}f=_,l.value=f;for(let N of m)N.toggleAttribute("selected",N.getAttribute("value")===f);l.disabled=e.disabled=A||!c.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",S),e.setAttribute("aria-label",S),e.title=S,e.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(P(r,E),L!==b&&(i.replaceChildren(...L?[nt(L)]:[]),b=L),i.hidden=!L)}return{el:o,face:e,chevron:a,select:l,update:h}}function Dt(t,e,n){let i,r=Yn((a,o)=>{let{hass:s,id:l,domain:c,media:d}=i;ut(s,t,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:a}:{option:a}},o)},e);return{...r,update(a,o,s,l=!1,c={}){let d=o?.split(".")[0],u=d==="media_player",f=a.states?.[o],m=f?.attributes?.[u?"source_list":"options"],b=Array.isArray(m)?m:[],g=(u?f?.attributes?.source:f?.state)??"",h=s||f?.attributes?.friendly_name||o||"—",y=n?b.includes(g)?n(g):"—":u?g:f&&bt(a,o);i={hass:a,id:o,domain:d,media:u},r.update({values:b,value:g,label:h,optionLabel:n,caption:c.show_state===!1?c.name:y||c.name||h,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(f?.state)})}}}var Wo=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function Ot(t,e,n,i){let r=t.states?.[e],a=n?r?.attributes?.[n]:r?.state,o=O(a),s=o!==null,l=s&&!n?String(r?.attributes?.unit_of_measurement??""):"";if(s&&!n&&Number.isInteger(i)&&i>=0&&i<=6){let f=new Intl.NumberFormat(t.locale?.language||t.language,{maximumFractionDigits:i}).format(o);return{value:f,unit:l,text:l?`${f} ${l}`:f,numeric:s}}let c=String(bt(t,e,n)??"—"),d=l&&c.endsWith(l)?c.slice(0,-l.length).trimEnd():c,u=l&&!c.endsWith(l)?`${c} ${l}`:c;return{value:d,unit:l,text:u,numeric:s}}function Nt(t,e,n){if(e==null)return{text:"",entity:void 0};if(typeof e!="object"){let a=String(e);return Wo.test(a)?{text:Ot(t,a).text,entity:a}:{text:a}}let i=e.entity||n,r=e.text==null?Ot(t,i,e.attribute).text:String(e.text);return e.name&&(r=`${e.name} · ${r}`),{text:`${e.prefix??""}${r}${e.suffix??""}`,entity:i}}var Bo=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),qo={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Ye(t){let e=t.entity?.split(".")[0],n=qo[e]||(Bo.has(e)?"toggle":"none");return t.controls===!1||t.controls==="none"?"none":e==="humidifier"&&t.controls==="humidity"?"humidity":!t.controls||["auto","native"].includes(t.controls)||t.controls===n?n:"none"}function ei(t,e=!1,n="°C"){let i=t?.attributes||{};return e&&!cr(t)?null:e?ti(t,i.temperature,i.min_temp,i.max_temp,i.target_temp_step??(n==="°F"?1:.5)):ti(t,t?.state,i.min,i.max,i.step)}function Vo(t){let e=t?.attributes||{};return ti(t,e.humidity,e.min_humidity??0,e.max_humidity??100,e.target_humidity_step??1)}function ti(t,e,n,i,r){let[a,o,s,l]=[e,n,i,r].map(O);if([a,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(t?.state))return null;let c=d=>Math.min(s,Math.max(o,Number((a+d*l).toFixed(10))));return{value:a,down:c(-1),up:c(1)}}function cr(t){let e=t?.attributes?.supported_features;return e==null?t?.attributes?.temperature!=null:e&1?!(t?.state==="heat_cool"&&e&2):!1}function Me(t,e,n){return(t.locale?.language||t.language||"").startsWith("fr")?e:n}function le(t,e){t.setAttribute("aria-label",e),t.title=e}function Qn(t,e="control"){let n=document.createElement("button");return n.type="button",n.className=e,t.append(n),n}function Rt(t,e){return!!((t?.attributes?.supported_features||0)&e)}function Qe(t,e,n){let i=e.entity,r=i?.split(".")[0],a=Ye(e),o=[],s,l,c,d,u,f=()=>ut(s,n,i,{action:"more-info"}),m=(h,y={})=>ut(s,n,i,{action:"perform-action",perform_action:`${r}.${h}`,target:{entity_id:i},data:y}),b=h=>{s=h,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let y of o)y();t.hidden=![...t.children].some(y=>!y.hidden)};function g(h,y,_,S,E,L){let A=Qn(t);return A.append(nt(h)),A.addEventListener("click",S),o.push(()=>{le(A,Me(s,y,_)),A.hidden=L?!L():!1,A.disabled=c||(E?!E():!1)}),A}if(a==="toggle"){let h=Qn(t,"switch");h.setAttribute("role","switch"),h.addEventListener("click",()=>ut(s,n,i,{action:"toggle"})),o.push(()=>{le(h,l?.attributes?.friendly_name||e.name||i),h.setAttribute("aria-checked",String(l?.state==="on")),h.disabled=c})}else if(["number","climate","humidity"].includes(a)){let E=function(M){if(d||!u||u[M]===u.value)return;d={before:u.value,timer:setTimeout(()=>{d=void 0,b(s)},5e3)};let p=u[M];b(s),m(`set_${_}`,{[_]:p})},h=a==="climate",y=a==="humidity",_=h?"temperature":y?"humidity":"value",S=()=>y?"%":h?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{u=y?Vo(l):ei(l,h,S()),d&&d.before!==u?.value&&(clearTimeout(d.timer),d=void 0)});let L=()=>y?l?.attributes?.humidity!=null:!h||cr(l);g("mdi:minus","Diminuer","Decrease",()=>E("down"),()=>u&&u.down!==u.value&&!d,L);let A=Qn(t);A.addEventListener("click",f),o.push(()=>{A.hidden=!L();let M=u?.value;A.textContent=M==null?"—":`${new Intl.NumberFormat(s.locale?.language||s.language,{maximumFractionDigits:10}).format(M)}${S()?` ${S()}`:""}`,le(A,`${Me(s,"Détails","Details")} · ${A.textContent}`)}),g("mdi:plus","Augmenter","Increase",()=>E("up"),()=>u&&u.up!==u.value&&!d,L)}else if(a==="cover"){let y=function(_){if(l?.attributes?.assumed_state)return!0;let S=O(l?.attributes?.current_position);return _?l?.state!=="opening"&&(S===null?l?.state!=="open":S<100):l?.state!=="closing"&&(S===null?l?.state!=="closed":S>0)},h=_=>Rt(l,_);g("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>y(!0),()=>h(1)),g("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>h(8)),g("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>y(!1),()=>h(2))}else if(a==="media"){let h=()=>l?.state==="playing",y=()=>["off","standby"].includes(l?.state),_=e.hide||{},S=()=>y()?"turn_on":"turn_off";g("mdi:power","Marche / arrêt","Power",()=>m(S()),null,()=>!_.power_button&&Rt(l,y()?128:256)),g("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!y(),()=>!_.previous_button&&Rt(l,16)),g("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!y(),()=>!_.next_button&&Rt(l,32));let E=()=>h()?Rt(l,1)?"media_pause":"media_stop":"media_play",L=g("mdi:play","Lecture","Play",()=>m(E()),()=>!y(),()=>!_.play_pause_button&&Rt(l,h()?4097:16384));o.push(()=>{let N=E(),x={media_pause:"pause",media_stop:"stop",media_play:"play"}[N];L.firstChild.icon=`mdi:${x}`;let T=N==="media_stop"?Me(s,"Arrêter","Stop"):h()?"Pause":Me(s,"Lecture","Play");le(L,T)});let A=g("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!y(),()=>!_.volume_button&&Rt(l,8));o.push(()=>{let N=l?.attributes?.is_volume_muted===!0;A.firstChild.icon=N?"mdi:volume-off":"mdi:volume-high",A.setAttribute("aria-pressed",String(N)),N&&le(A,Me(s,"Rétablir le son","Unmute"))});let M=()=>!_.volume_button&&Rt(l,1024)&&!Rt(l,4);g("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!y(),M),g("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!y(),M);let p=document.createElement("input");p.type="range",p.min="0",p.max="100",p.step="1",t.append(p),p.addEventListener("change",()=>{m("volume_set",{volume_level:Number(p.value)/100})===!1&&(p.value=String(Math.round((O(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let N=O(l?.attributes?.volume_level);p.hidden=_.volume_button===!0||!Rt(l,4),p.disabled=c||y()||N===null,p.matches(":active")||(p.value=String(Math.round((N??0)*100))),le(p,"Volume"),p.setAttribute("aria-valuetext",`${p.value} %`)})}else if(a==="select"){let h=Dt(n);t.append(h.el),o.push(()=>h.update(s,i,e.name,c,{...e,show_state:!0}))}return{update:b,dispose(){clearTimeout(d?.timer)}}}function dr(t,e,n){let{entity:i,min:r,max:a,step:o=1,end_value:s,unit:l=""}=e,c=v("div","range",t),d=v("output","range-value",c),u=v("input","range-input",c),f=v("span","range-error",c);f.hidden=!0,f.setAttribute("role","alert"),u.type="range",u.min=r,u.max=s==null?a:a+o,u.step=o;let m,b,g=!1,h;function y(E){let L=E==null?"—":E===s?s:[E,l].filter(A=>A!=="").join(" ");c.style.setProperty("--range-fill",(Number(u.value)-r)/(Number(u.max)-r)*100+"%"),P(d,L),u.setAttribute("aria-valuetext",L)}let _=()=>s!=null&&Number(u.value)>a?s:u.value;function S(E){m=E;let L=m.states?.[i],A=L?.state;if(b!==void 0&&A===b&&(clearTimeout(h),b=void 0),u.disabled=!L||["unknown","unavailable"].includes(A)||b!==void 0,u.setAttribute("aria-label",e.label||L?.attributes?.friendly_name||i),b!==void 0||g)return;let M=A!=null&&A!==""&&Number.isFinite(Number(A));u.value=s!=null&&A===s?u.max:M?Math.min(Number(A),a):r,y(s!=null&&A===s||M?A:null)}u.addEventListener("input",()=>{g=!0,f.hidden=!0,y(_())});for(let E of["blur","pointercancel"])u.addEventListener(E,()=>{g=!1,S(m)});return u.addEventListener("change",()=>{g=!1;let E=_();if(E===m.states[i]?.state){S(m);return}let L=i.split(".")[0];if(ut(m,n,i,{action:"perform-action",perform_action:L+".set_value",target:{entity_id:i},data:{value:L==="input_text"?E:Number(E)}},u)===!1){S(m);return}b=E,u.disabled=!0,h=setTimeout(()=>{b=void 0,P(f,(m.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),f.hidden=!1,S(m)},8e3)}),{update:S,dispose(){clearTimeout(h)}}}var tn=`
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
`;var nn=new WeakMap,en={action:"more-info"},ur={action:"none"},Ho=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function Uo(t,e,n){if(typeof t.icon_color=="string"&&t.icon_color.trim()||n==="media")return t;if(n==="climate"){let a={heating:"orange",preheating:"orange",cooling:"blue"}[e?.attributes?.hvac_action];return{...t,icon_color:a||(e?.state==="off"?"var(--secondary-text-color)":t.color)}}let i=e?.state??"";return!(/\d/.test(i)||String(e?.attributes?.unit_of_measurement??"").includes("°"))&&Ho.has(i)?t:{...t,icon_color:"var(--primary-text-color, #202124)"}}function $o(t,e){let{fill:n,entity:i}=e;if(!n||n.enabled===!1||!["none","toggle"].includes(Ye(e)))return null;let r=t.states?.[i],a=O(r?.state),o=n.reference_entity&&t.states?.[n.reference_entity],s=O(n.reference_entity?o?.state:n.max);return n.reference_entity&&(r?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||a===null||s===null||s<=0?null:Math.min(100,Math.max(0,a/s*100))}function Ko(t,e,n){if(!n||!e.includes("**")){P(t,e);return}if(t.dataset.boldText===e&&t.querySelector("strong"))return;t.dataset.boldText=e;let i=e.split(/(\*\*[^*]+\*\*)/g);t.replaceChildren(...i.map(r=>{if(!r.startsWith("**")||!r.endsWith("**"))return document.createTextNode(r);let a=v("strong");return a.textContent=r.slice(2,-2),a}))}function Jo(t){let e=t.sub_buttons??t.sub_button;return(Array.isArray(e)?e:[...e?.main||[],...e?.bottom||[]]).flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).filter(Boolean).map((r,a)=>{let o=typeof r=="string"?{entity:r}:r,s=t.sub_button_styles?.[o.css_class]??t.sub_button_styles?.[a+1];return{...o,...s}})}function Zo(t,e,n,i,r,a){let o=n.entity||r.entity;if(n.type==="select"||n.sub_button_type==="select"){let m=Dt(i);return t.append(m.el),m.el.dataset.pinIndex=String(a+1),m.el.dataset.classes=n.css_class||"",m.el.classList.toggle("flat",n.show_background===!1),b=>{m.el.hidden=!_t(b,n.visibility??n.conditions,o),m.update(b,o,n.name,!1,n)}}let s=n.type==="mode_badge"&&r.show_icon!==!1,l=n.type==="switch"||n.type==="toggle",c=v("button",s?"mode-badge":l?"switch":"sub",s?e:t);c.dataset.classes=n.css_class||"",c.dataset.pinIndex=String(a+1);let d=!l&&!s&&n.show_icon!==!1&&(n.icon||n.show_icon===!0||!n.show_state&&!n.name)?v("span","sub-icon",c):null,u=l?null:v("span","caption",c),f;return c.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&c.setAttribute("role","switch"),m=>{if(c.hidden=!_t(m,n.visibility??n.conditions,o),c.hidden)return;let b=m.states?.[o],g=Ot(m,o,n.attribute),h=n.name??(n.show_name||s?b?.attributes?.friendly_name:"");s&&!n.name&&(h=b?.state==="on"?"Auto":b?.state==="off"?(m.language||"").startsWith("fr")?"Manuel":"Manual":"—");let y=n.show_state??(!d&&!h&&!l),_=[n.show_name===!1?"":h,y?g.text:""].filter(Boolean).join(" "),S=String(_||h||b?.attributes?.friendly_name||o||"—"),E=O(n.opacity);if(c.style.opacity=E===null?"":String(Math.max(0,Math.min(1,E))),l&&n.color&&c.style.setProperty("--switch-accent",$(n.color,"var(--accent)")),!l&&!s&&n.color&&!d&&(c.style.color=$(n.color,"")),!s&&!l&&n.show_background!==!1&&n.background&&(c.style.backgroundColor=$(n.background,"")),c.setAttribute("aria-label",S),c.title=S,u&&P(u,s?S.charAt(0):_),l&&c.setAttribute("aria-checked",String(b?.state==="on"||b?.state==="locked")),d){let A=[n.icon||b?.attributes?.icon,b?.attributes?.entity_picture,!!b];(!f||A.some((M,p)=>M!==f[p]))&&(d.replaceChildren(Mt(m,o,{icon:n.icon})),f=A),d.firstChild?.localName==="ha-state-icon"&&(d.firstChild.hass=m,d.firstChild.stateObj=b),(n.color||n.icon_color||n.color_thresholds)&&(Et(d,{...n,show_background:!1},m,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(c.style.backgroundColor=`color-mix(in srgb, ${d.style.color} 16%, var(--surface))`))}s&&n.background&&(c.style.backgroundColor=$(n.background,"")),s&&n.color&&(c.style.color=$(n.color,""));let L=l||s?{action:"toggle"}:o?en:ur;Q(c,m,i,o,{...n,tap_action:n.tap_action??L})}}function Go(t,e){let n=v("style");n.textContent=tn;let i=v("ha-card");i.classList.toggle("commands-only",e.commands_only===!0),t.replaceChildren(n,i);let r=v("div","gauge",i),a=v("button","main",i),o=v("div","identity",i),s=v("span","icon-box",o),l=v(e.icon_actions?"button":"span","icon",s),c=v("span","words",o),d=v("span","name",c),u=v("button","secondary",c),f=e.value_style==="button"&&!!e.entity,m=v(e.entity?"button":"span","value",i),b=v("span","reading",m),g=v("span","unit",m),h=v("div","subs",i),y=v("div","controls",i);e.sub_buttons_position==="end"&&i.append(h);let _=e.range&&dr(i,e.range,t.host),S=Qe(y,e,t.host),E=Jo(e),L=new Map;function A(z){if(!z)return h;if(!L.has(z)){let C=v("div","lane",h);C.dataset.group=z,L.set(z,C)}return L.get(z)}let M=E.map((z,C)=>Zo(A(z.group_name),s,z,t.host,e,C)),p=dt(e),N,x,T={root:t,config:e,card:i,update:k,dispose(){S.dispose(),_?.dispose()}};function k(z){let C=e.entity,I=z.states?.[C],q=Ye(e),X=e.compact_mode==="value",G=e.name??I?.attributes?.friendly_name??C??"—",K=!!C||[e.tap_action,e.hold_action,e.double_tap_action].some(Boolean),J=e.tap_action??(C?en:ur);a.hidden=!K,a.setAttribute("aria-label",String(G)),Q(a,z,t.host,C,{...e,tap_action:J}),i.style.setProperty("--accent",$(e.color)),i.dataset.controlKind=q,i.classList.toggle("no-hover",e.hover===!1),i.classList.toggle("tinted",String(e.color_background).toLowerCase()==="true"),i.style.borderColor=$(e.border_color,"");let ot=O(e.flat_button_padding);ot!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,ot))}px`);let zt=$o(z,e);r.hidden=zt===null,zt!==null&&i.style.setProperty("--fill",`${zt}%`),d.hidden=e.show_name===!1,d.classList.toggle("two-lines",e.name_lines===2||!X),P(d,String(G));let it=Ot(z,C,e.attribute,e.precision);if(e.state!=null){let et=String(e.state),ht=et.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);it={text:et,value:ht?ht[1].trim():et,unit:ht?.[2]||"",numeric:O(et)!==null||!!ht}}m.hidden=!X||e.show_state===!1||["number","climate","humidity"].includes(q)||!C&&e.state==null,m.classList.toggle("button",f),m.classList.toggle("flat",e.value_background===!1),m.classList.toggle("textual",!it.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(it.value)),C&&(Q(m,z,t.host,C,{tap_action:en}),m.setAttribute("aria-label",`${G} · ${it.text}`)),P(b,it.value),P(g,it.unit),g.hidden=!it.unit;let lt=Nt(z,e.secondary,C);e.secondary==null&&!X&&e.show_state!==!1&&(C||e.state!=null)&&(lt.text=q==="media"&&I?.attributes?.media_title?[I.attributes.media_title,I.attributes.media_artist].filter(Boolean).join(" · "):it.text),u.hidden=!lt.text,u.classList.toggle("multiline",e.multiline===!0||X&&e.secondary!=null&&e.multiline!==!1),u.classList.toggle("action",!!lt.entity),u.tabIndex=lt.entity?0:-1,lt.entity&&Q(u,z,t.host,lt.entity,{tap_action:en}),Ko(u,lt.text,e.secondary_bold),o.hidden=!!e.commands_only,e.icon_actions&&(l.setAttribute("aria-label",e.icon_actions.label||G),Q(l,z,t.host,C,e.icon_actions));let ct=[!!I,I?.attributes?.entity_picture,I?.attributes?.icon,z.themes?.darkMode];(!N||ct.some((et,ht)=>et!==N[ht]))&&(l.replaceChildren(Mt(z,C,e)),N=ct),l.firstChild?.localName==="ha-state-icon"&&(l.firstChild.hass=z,l.firstChild.stateObj=I),Et(l,Uo(e,I,q),z,C),l.hidden=e.show_icon===!1,x?.remove(),x=at(z,e,p),x?(s.append(x),s.style.minWidth=l.hidden?"16px":""):s.style.minWidth="",s.hidden=l.hidden&&!x;for(let et of M)et(z);for(let et of L.values())et.hidden=![...et.children].some(ht=>!ht.hidden);h.hidden=![...h.children].some(et=>!et.hidden),_?.update(z),S.update(z),vt(i,z,e,p),e.commands_only&&It(T,!h.hidden||t.host.editMode||t.host.preview)}return T}function rn(t,e,n){let i=nn.get(t);if(!i||i.config!==e||i.card.parentNode!==t){let r=i?.ownsHidden;i?.dispose(),i=Go(t,e),i.ownsHidden=r,nn.set(t,i),r&&!e.commands_only&&It(i,!0)}i.update(n)}function an(t){let e=nn.get(t);e&&It(e,!0),e?.dispose(),nn.delete(t)}var Xo=`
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
`,pr=new WeakMap;function yt(t,e){let n=document.createElement(t);return n.className=e,t==="button"&&(n.type="button"),n}function Yo(t){let e=pr.get(t);if(e?.card.parentNode===t)return e;let n=document.createElement("style");n.textContent=Xo;let i=yt("ha-card","square"),r=yt("button","surface"),a=yt("div","body"),o=yt("span","main-icon"),s=yt("div","title"),l=yt("button","value"),c=yt("span","number"),d=yt("span","unit");l.append(c,d);let u=yt("button","secondary"),f=yt("span","art");f.setAttribute("aria-hidden","true");let m=yt("div","footer"),b=yt("div","buttons"),g=yt("span","alert");m.append(u,b),a.append(o,s,l,f,m),i.append(r,a,g),t.replaceChildren(n,i);let h={card:i,body:a,surface:r,icon:o,title:s,value:l,number:c,unit:d,secondary:u,art:f,buttons:b,alert:g,subViews:new Map};return pr.set(t,h),h}function on(t,e){let n=e==null?"":String(e);t.textContent!==n&&(t.textContent=n)}function Qo(t,e,n){if(t._signatureText===e&&t._signatureBold===n)return;t._signatureText=e,t._signatureBold=n;let r=(n?String(e).split(/(\*\*[^*\n]+\*\*)/g):[String(e)]).map((a,o)=>{if(o%2===0)return document.createTextNode(a);let s=document.createElement("strong");return s.textContent=a.slice(2,-2),s});t.replaceChildren(...r)}function ni(t,e,n,i){let r=JSON.stringify([n,i.icon,i.image,i.illustration,e.themes?.darkMode,e.states?.[n]?.attributes?.entity_picture,e.states?.[n]?.attributes?.icon,!!e.states?.[n]]);t._signatureArt!==r&&(t.replaceChildren(Mt(e,n,i)),t._signatureArt=r);let a=t.firstElementChild;return a?.localName==="ha-state-icon"&&(a.hass=e,a.stateObj=e.states?.[n]),a}function ts(t){let e=t.sub_buttons;return Array.isArray(e)?e.map((n,i)=>{let r=typeof n=="string"?{entity:n}:n;if(!r||typeof r!="object")return null;let a=t.sub_button_styles||{};return{...a[r.css_class]??a[i+1]??{},...r,entity:r.entity||t.entity,index:i}}).filter(Boolean):[]}function es(t,e){if(t.auto_height||t.controls==="measure"||e.length!==1)return!1;let[n]=e,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.show_attribute&&!n.attribute}function ns(t){return t.type==="switch"&&!t.tap_action?{...t,tap_action:{action:"toggle"}}:t}function is(t,e,n,i){let{buttons:r,card:a,subViews:o}=t,s=ts(n),l=s.filter(m=>_t(i,m.visibility??m.conditions,m.entity)),c=new Set(l.map(m=>m.index));for(let[m,b]of o)c.has(m)||(b.element.remove(),o.delete(m));let d=null;for(let m of l){let b=o.get(m.index);if(!b){let N=yt("button","sub"),x=yt("span","sub-icon"),T=yt("span","sub-label"),k=yt("span","sub-alert");N.append(x,T,k),b={element:N,icon:x,label:T,badge:k},o.set(m.index,b)}let{element:g,icon:h,label:y,badge:_}=b;g.dataset.position=String(m.index+1),g.dataset.pinIndex=String(m.index+1),(g.previousElementSibling!==d||g.parentNode!==r)&&r.insertBefore(g,d?d.nextElementSibling:r.firstElementChild),d=g;let S=i.states?.[m.entity],E=m.type==="switch",L=m.name??S?.attributes?.friendly_name??m.entity??"",A=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&A.push(L),(m.show_state||m.attribute||m.show_attribute)&&A.push(Ot(i,m.entity,m.attribute).text);let M=A.join(" · ");on(y,M),y.hidden=!M||E,g.setAttribute("aria-label",[L,...A.filter(N=>N!==L)].filter(Boolean).join(" · ")),g.title=g.getAttribute("aria-label"),g.classList.toggle("switch",E),E?(g.setAttribute("role","switch"),g.setAttribute("aria-checked",["on","locked","open"].includes(S?.state)?"true":"false")):(g.removeAttribute("role"),g.removeAttribute("aria-checked")),h.hidden=m.show_icon===!1||E,h.hidden||ni(h,i,m.entity,{icon:m.icon}),Et(g,{...m,color:m.color??n.color},i,m.entity);let p=at(i,n,m.entity?[m.entity]:[]);_.replaceChildren(...p?[p]:[]),Q(g,i,e.host,m.entity,ns(m))}r.toggleAttribute("hidden",l.length===0);let u=n.controls==="measure",f=es(n,s);r.classList.toggle("measure",u),r.classList.toggle("corner",f),a.classList.toggle("has-buttons",l.length>0),a.classList.toggle("has-corner",f&&l.length>0),a.classList.toggle("reserve-detail",u&&n.reserve_measure_detail===!0)}var mr={tap_action:{action:"more-info"}};function fr(t,e,n){let i=Yo(t),{card:r,surface:a,icon:o,title:s,value:l,number:c,unit:d,secondary:u,art:f,alert:m}=i,b=e.entity,g=n.states?.[b],h=e.name??g?.attributes?.friendly_name??b??"",y=Nt(n,e.secondary,b),_=y.text.trim()!=="",S=e.state==null?Ot(n,b,e.attribute):{value:String(e.state),unit:"",text:String(e.state)},E=e.unit??S.unit,L=e.illustration||e.image,A=!1;if(L){let k=ni(f,n,b,e);A=!!k&&(k.localName==="img"||!!k.querySelector("img"))}f.toggleAttribute("hidden",!A),o.toggleAttribute("hidden",e.show_icon===!1||e.show_icon!==!0&&!!L),o.hidden||(ni(o,n,b,{icon:e.icon}),Et(o,e,n,b)),r.classList.toggle("no-icon",o.hidden),r.classList.toggle("illustrated",A),r.classList.toggle("auto",e.auto_height===!0),r.classList.toggle("no-hover",e.hover===!1),r.classList.toggle("multiline",e.multiline===!0),r.classList.toggle("tint",String(e.color_background).toLowerCase()==="true"),r.classList.toggle("center-value",e.center_value_without_secondary===!0&&!_&&!e.auto_height&&!A&&e.controls!=="measure"),r.style.setProperty("--dp-accent",$(e.color));let M=$(e.border_color,"");r.style.boxShadow=M?"inset 0 0 0 2px "+M:"",on(s,h),s.toggleAttribute("hidden",e.show_name===!1),s.title!==h&&(s.title=h),on(c,S.value),on(d,E),l.toggleAttribute("hidden",e.show_state===!1||S.value==="");let p=[S.value,E].filter(Boolean).join(" ");l.title!==p&&(l.title=p);let N=[h,p].filter(Boolean).join(" · ");l.ariaLabel!==N&&(l.ariaLabel=N),Q(l,n,t.host,b,mr),u.toggleAttribute("hidden",!_),Qo(u,y.text,e.secondary_bold===!0),u.title!==y.text&&(u.title=y.text),u.toggleAttribute("disabled",!y.entity),u.style.pointerEvents=y.entity?"":"none",y.entity&&Q(u,n,t.host,y.entity,mr),a.ariaLabel!==h&&(a.ariaLabel=h),Q(a,n,t.host,b,e),is(i,t,e,n);let x=dt(e),T=at(n,e,x);m.classList.toggle("on-icon",!o.hidden),m.replaceChildren(...T?[T]:[]),vt(r,n,e,x)}function sn(t,e=Date.now()){let n=t?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,r=Date.parse(n.media_position_updated_at),a=t.state==="playing"&&Number.isFinite(r),o=Math.min(i??1/0,n.media_position+(a?Math.max(0,e-r)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:a&&(i===null||o<i)}}function Ht(t){let e=Math.floor(t/3600),n=Math.floor(t/60)%60;return(e?e+":"+String(n).padStart(2,"0"):String(n))+":"+String(t%60).padStart(2,"0")}var Le=new Map;function Ft(t,e){let n=JSON.stringify([t,e]);return Le.has(n)||(Le.size>=32&&Le.clear(),Le.set(n,new Intl.DateTimeFormat(t,e))),Le.get(n)}function hr(t,e){let n=Ft("en-CA",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});return Object.fromEntries(n.formatToParts(t).filter(i=>i.type!=="literal").map(i=>[i.type,Number(i.value)]))}function ce(t,e,n){return kt(t,n,e)}var Wt=(t,e)=>Ft("en-CA",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"}).format(t),Ne=new Map;function gr(t,e){let n=Wt(t,e),i=e+";"+n;return Ne.has(i)||(Ne.size>=8&&Ne.clear(),Ne.set(i,{today:n,tomorrow:Wt(ce(t,1,e),e),cutoff:ce(t,0,e),first:ce(t,-7,e),last:ce(t,366,e)})),Ne.get(i)}var Ut=t=>["true","yes","on","1"].includes(String(t).trim().toLowerCase());function rs(t){if(!Array.isArray(t))throw Error("Invalid calendar response");let e=n=>Date.parse(typeof n=="string"?n:n?.dateTime);return t.map(n=>{let i=e(n.start),r=e(n.end);return{start:i,end:r,station:String(n.summary??"").trim().toLowerCase(),seconds:Math.round((r-i)/1e3),manual:["manual run","run once"].includes(String(n.description??"").trim().toLowerCase())}}).filter(n=>Number.isFinite(n.start)&&n.end>=n.start).sort((n,i)=>n.start-i.start)}var br=new WeakMap;function ln(t,e){let n=t.connection??t,i=e.calendar||e.entity,r=e.logging_entity,a=e.logging_attribute||"logging_enabled",o=JSON.stringify([i,r,a]),s=br.get(n);if(s||br.set(n,s=new Map),s.has(o))return s.get(o);let l=new Set,c=new Map,d,u=0,f=!1,m=null,b,g,h=[],y={status:"loading",add(S){l.add(S),d??=setInterval(_,6e4)},remove(S){l.delete(S),!l.size&&(clearInterval(d),d=void 0,u++,s.get(o)===y&&s.delete(o))},read(S,E=Date.now()){let L=S.states?.[i];if(!L||["unavailable","unknown"].includes(L.state)){u++,f=!1,m=null,g=void 0,h=[],c.clear(),y.status=L?"unavailable":"missing";return}let A=S.config?.time_zone||"UTC",M=gr(E,A),p=Ut(S.states?.[r]?.attributes?.[a]),N=JSON.stringify([A,M.today,p]),x=E-m;if(b===N&&(f||m!==null&&x<(y.status==="error"?6e4:3e4)))return;let T=JSON.stringify([N,Object.keys(S.states).filter(C=>C===i||C.includes("opensprinkler")).sort().map(C=>[C,S.states[C]?.last_updated])]);if(y.status==="ready"&&g===T&&x<9e5)return;g=T,b=N,f=!0,m=E,y.status="loading";let k=++u,z=new URLSearchParams({start:new Date(M.first).toISOString(),end:new Date(M.last).toISOString()});Promise.resolve().then(()=>S.callApi("get","calendars/"+encodeURIComponent(i)+"?"+z)).then(C=>{k===u&&(h=rs(C),y.status="ready")}).catch(()=>{k===u&&(h=[],y.status="error")}).finally(()=>{k===u&&(f=!1,c.clear(),_())})},view(S,E,L,A){let M=[...new Set((Array.isArray(S)?S:[]).map(T=>String(T).trim().toLowerCase()).filter(Boolean))].sort(),p=gr(E,L),N=JSON.stringify([M,p.cutoff,A]);if(!c.has(N)){let T=h.filter(z=>M.includes(z.station)),k=A?T.filter(z=>z.start>=p.first&&z.end<=p.cutoff&&z.end-z.start>=6e4).reverse():[];c.size>=32&&c.clear(),c.set(N,{stationEvents:T,history:k})}let x=c.get(N);return{history:x.history,next:x.stationEvents.find(T=>T.start>=E),today:p.today,tomorrow:p.tomorrow}}};function _(){for(let S of[...l])S()}return s.set(o,y),y}function Te(t){let e=Math.floor(t/3600),n=[Math.floor(t/60)%60,t%60].map(i=>String(i).padStart(2,"0")).join(":");return e?String(e).padStart(2,"0")+":"+n:n}function de(t,e,n,i){let r=hr(t,n).year===hr(e,n).year?{}:{year:"numeric"};return Ft(i,{timeZone:n,day:"numeric",month:"short",...r}).format(t)}var je=new WeakMap,Tt={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},cn=new Set(["off","standby"]),wr=new Set(["switch","light","input_boolean","fan","remote"]),yr={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},as=`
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
`;function Ie(t){return!!t&&!["unknown","unavailable"].includes(t.state)}function Xt(t,e){return(Number(t?.attributes?.supported_features)&e)!==0}function os(t,e){if(t.control&&t.control!=="auto")return t.control;let n=t.entity.split(".")[0];if(wr.has(n))return"power";if(n!=="media_player")return"none";let i=e?.attributes?.device_class;return i==="receiver"&&Xt(e,Tt.volume)?"volume":["tv","projector"].includes(i)&&Xt(e,Tt.turn_on|Tt.turn_off)?"power":Xt(e,Tt.play|Tt.pause)?"play_pause":Xt(e,Tt.volume)?"volume":Xt(e,Tt.turn_on|Tt.turn_off)?"power":"none"}function _r(t,e,n){if(!Ie(e))return;let i=t.entity.split(".")[0],r=cn.has(e.state);if(n==="power"){let a=r?"turn_on":"turn_off";if(wr.has(i)||i==="media_player"&&Xt(e,Tt[a]))return i+"."+a}if(i==="media_player"){if(n==="volume"&&Xt(e,Tt.volume))return"media_player.volume_set";if(n==="play_pause"){let a=e.state==="playing"||e.state==="buffering";if(Xt(e,a?Tt.pause:Tt.play))return a?"media_player.media_pause":"media_player.media_play"}}}function kr(t,e,n){return Array.isArray(t.information)||t.secondary!=null||!t.entity.startsWith("media_player.")||!Ie(e)||cn.has(e.state)||!e.attributes.media_title||n==="volume"&&e.attributes.source?null:sn(e)}function ss(t,e,n){if(!e||typeof e!="object")return"";let i=t.states?.[e.entity||n],r=e.attribute?i?.attributes?.[e.attribute]:i?.state;if(e.text==null&&(!Ie(i)||r==null||r===""))return"";if(e.format!=="time"||e.text!=null)return Nt(t,e,n).text;let a=Date.parse(r);if(!Number.isFinite(a))return"";let o=Ft(t.locale?.language||t.language||"en",{hour:"2-digit",minute:"2-digit",timeZone:t.config?.time_zone}).format(a);return Nt(t,{...e,text:o},n).text}function ls(t,e,n,i,r=kr(e,n,i)){if(Array.isArray(e.information))return e.information.map(o=>ss(t,o,e.entity)).filter(Boolean).join(" · ");if(e.secondary===!1)return"";if(e.secondary!=null)return Nt(t,e.secondary,e.entity).text;if(!Ie(n))return bt(t,e.entity);let a=n.attributes;return i==="volume"&&a.source?a.source:e.entity.startsWith("media_player.")&&!cn.has(n.state)&&a.media_title?r?a.media_title+" · "+Ht(r.position):a.media_title:bt(t,e.entity)}function Sr(t){let{hass:e,item:n,entity:i,mode:r}=t.current,a=kr(n,i,r);t.ticking=!!a?.ticking;let o=ls(e,n,i,r,null),s=a?" · "+Ht(a.position):"";if(t.detail.classList.toggle("with-clock",!!a),t.clock.hidden=!a,a){let c=Math.max(a.position,a.duration??35999),d=" · "+Ht(c);t.clock.dataset.reserve!==d&&(t.clock.dataset.reserve=d)}P(t.detailLabel,o),P(t.clockValue,s);let l=[t.name.textContent,o+s].filter(Boolean).join(" · ");t.main.title!==l&&(t.main.title=l)}function Ar(t){let e=!document.hidden&&Array.from(t.rows.values()).some(n=>n.ticking);e&&!t.clock?t.clock=setInterval(t.tick,1e3):!e&&t.clock&&(clearInterval(t.clock),t.clock=void 0)}var Pe=t=>t==null||t==="none"||t.action==="none";function xr(t,e){let{current:n,host:i}=t;if(n.mode==="action"){let o=n.item.command?.tap_action;Pe(o)||ut(n.hass,i,n.item.entity,o,t.command);return}let r=_r(n.item,n.entity,n.mode);if(!r)return;let a={action:"perform-action",perform_action:r,target:{entity_id:n.item.entity}};r.endsWith(".volume_set")&&(a.data={volume_level:e/100}),ut(n.hass,i,n.item.entity,a,e==null?t.command:t.input)}function cs(t){let e=v("article","activity"),n=v("button","main"),i=v("span","art"),r=v("span","copy"),a=v("span","name"),o=v("span","detail"),s=v("span","detail-label",o),l=v("span","detail-clock",o),c=v("span","clock-value",l);r.append(a,o),n.append(i,r);let d=v("button","command"),u=nt("mdi:power");d.append(u);let f=v("label","volume"),m=v("input","level"),b=v("output","percentage");m.type="range",m.min=0,m.max=100,m.step=1,b.setAttribute("aria-hidden","true"),f.append(m,b),e.append(n,d,f);let g={el:e,host:t,main:n,art:i,name:a,detail:o,detailLabel:s,clock:l,clockValue:c,command:d,glyph:u,volume:f,input:m,output:b};d.addEventListener("click",()=>xr(g)),m.addEventListener("pointerdown",()=>{clearTimeout(g.reconcile),g.dragging=!0});for(let h of["pointerup","pointercancel","lostpointercapture","blur"])m.addEventListener(h,()=>{g.dragging=!1});return m.addEventListener("input",()=>{b.textContent=m.value+" %"}),m.addEventListener("change",()=>{xr(g,Number(m.value)),clearTimeout(g.reconcile),g.reconcile=setTimeout(()=>{!g.dragging&&g.el.isConnected&&g.serverLevel!=null&&(m.value=String(g.serverLevel),b.textContent=g.serverLevel+" %")},2e3)}),g}function ds(t,e,n,i,r){let a=t.current?.hass,o=t.policyParent!==n||t.policyItem!==e;if(!o&&a&&a.connection===i.connection&&a.locale===i.locale&&a.themes===i.themes&&a.entities===i.entities&&a.config===i.config&&a.localize===i.localize&&a.language===i.language&&t.ids.every(m=>a.states?.[m]===i.states?.[m])&&t.alertSensors.every(m=>a.states?.[m]===i.states?.[m]))return;let s=i.states?.[e.entity],l=os(e,s);t.current={hass:i,item:e,entity:s,mode:l};let c=e.name??s?.attributes?.friendly_name??e.entity;t.el.classList.toggle("media",e.entity.startsWith("media_player.")),t.el.setAttribute("aria-label",c),t.name.textContent=c,Sr(t),t.main.disabled=e.tap_action!=null&&Pe(e.tap_action)&&Pe(e.hold_action)&&Pe(e.double_tap_action),Q(t.main,i,t.host,e.entity,e);let d=JSON.stringify([e.entity,e.illustration||e.image,e.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(t.artKey!==d){let m=Mt(i,e.entity,e);t.artwork?t.artwork.replaceWith(m):t.art.append(m),t.artwork=m,t.artKey=d}else t.artwork.localName==="ha-state-icon"&&(t.artwork.hass=i,t.artwork.stateObj=s);o&&(t.policyParent=n,t.policyItem=e,t.policy={alert_manager:Ee(n.alert_manager,e.alert_manager)},t.alertSensors=Ze(t.policy),t.ids=dt(e));let u=t.alertSensors.map(m=>i.states?.[m]);if(o||t.lang!==r||u.some((m,b)=>t.sources[b]!==m)){let m=at(i,t.policy,t.ids);t.badge?.remove(),m&&t.art.append(m),t.badge=m,t.sources=u,t.lang=r,vt(t.el,i,t.policy,t.ids)}let f=_r(e,s,l);if(t.command.hidden=!["power","play_pause","action"].includes(l),t.volume.hidden=l!=="volume",l==="action"){let m=e.command,b=m?.name||c;t.glyph.icon=m?.icon||"mdi:gesture-tap-button",t.command.dataset.mode=l,t.command.disabled=Pe(m?.tap_action),t.command.title=b,t.command.setAttribute("aria-label",b),t.command.removeAttribute("aria-pressed")}else if(!t.command.hidden){let m=["playing","buffering"].includes(s?.state),b=Ie(s)&&!cn.has(s.state);t.glyph.icon=l==="power"?"mdi:power":m?"mdi:pause":"mdi:play",t.command.dataset.mode=l,t.command.disabled=!f;let g=l==="power"?r[b?5:4]:r[m?7:6];t.command.title=g+" · "+c,t.command.setAttribute("aria-label",t.command.title),l==="power"?t.command.setAttribute("aria-pressed",String(b)):t.command.removeAttribute("aria-pressed")}if(l==="volume"){let m=s?.attributes?.volume_level,b=typeof m=="number"&&Number.isFinite(m),g=b?Math.round(Math.max(0,Math.min(1,m))*100):null;t.input.disabled=!f||!b,t.input.setAttribute("aria-label",r[8]+" · "+c);let h=g!==t.serverLevel;t.serverLevel=g,!t.dragging&&h&&(t.input.value=String(g??0),t.output.textContent=b?g+" %":"—")}}function us(t,e){t.hidden=!e,t.textContent=e?"+"+e:""}function ii(t){let{rail:e,prev:n,next:i}=t;if(t.chips){let o=[...e.children],s=o.map(m=>m.getBoundingClientRect().width),l=s.reduce((m,b)=>m+b,0)+Math.max(0,s.length-1)*8,c=t.frame.clientWidth-18-28,d=l>c?Math.max(36,t.count.offsetWidth)+8:0,u=0,f=0;s.forEach((m,b)=>{u+=m+(b?8:0);let g=u>c-d;o[b].style.visibility=g?"hidden":"",g&&f++}),us(t.count,f),n.hidden=i.hidden=!0;return}let r=e.scrollWidth>t.frame.clientWidth+1,a=Math.abs(e.scrollLeft);n.hidden=!r||a<=1,i.hidden=!r||a>=e.scrollWidth-e.clientWidth-1}function vr(t,e){let{rail:n}=t,i=getComputedStyle(n).direction==="rtl",r=n.getBoundingClientRect(),a=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?r.right-l.right:l.left-r.left}),o=e>0?a.find(s=>s>1):a.findLast(s=>s<-1);n.scrollBy({left:(o??e*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function ps(t){let e=document.createElement("style");e.textContent=as;let n=v("div","carousel"),i=v("div","rail");i.tabIndex=0,i.setAttribute("role","region");let r=v("button","step"),a=v("button","step"),o=v("div","empty");r.append(nt("mdi:chevron-left")),a.append(nt("mdi:chevron-right")),r.hidden=a.hidden=!0,n.append(r,i,a,o);let s=v("span","chip-tail",n),l=v("span","chip-count",s);s.append(nt("mdi:chevron-right"));let c=v("button","chip-link",n);t.replaceChildren(e,n);let d={root:t,frame:n,rail:i,prev:r,next:a,empty:o,tail:s,count:l,link:c,rows:new Map,subscriptions:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),d.onTab=u=>{u.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",d.onTab,!0),r.addEventListener("click",()=>vr(d,-1)),a.addEventListener("click",()=>vr(d,1)),i.addEventListener("scroll",()=>ii(d),{passive:!0}),d.tick=()=>{if(!document.hidden)for(let u of d.rows.values())u.ticking&&Sr(u);Ar(d)},document.addEventListener("visibilitychange",d.tick),d.observer=new ResizeObserver(()=>{d.navigationFrame=requestAnimationFrame(()=>ii(d))}),d.observer.observe(i),je.set(t,d),d}function Cr(t){for(let e of t.subscriptions.values())e.disposed=!0,e.stop?.();t.subscriptions.clear()}function ms(t,e,n){if(t.config===e&&t.connection===n.connection)return;t.connection!==n.connection&&Cr(t);let i=new Map;t.itemRules=new WeakMap,t.config=e,t.connection=n.connection;function r(){t.refreshPending||(t.refreshPending=!0,queueMicrotask(()=>{t.refreshPending=!1,je.get(t.root)===t&&ri(t.root,t.config,t.hass)}))}function a(o,s,l){if(!o||o.enabled===!1)return;let c=o.condition==="screen"&&typeof o.media_query=="string",d=oe(o)&&n.connection?.subscribeMessage;if(!c&&!d){Array.isArray(o.conditions)&&o.conditions.forEach(g=>a(g,s,l));return}let u=c?o:se(o,s.entity),f=JSON.stringify(u),m=i.get(f)??t.subscriptions.get(f),b=m??{};if(i.set(f,b),l.set(o,b),!m)if(c){let g=matchMedia(o.media_query);g.addEventListener("change",r),b.stop=()=>g.removeEventListener("change",r)}else n.connection.subscribeMessage(g=>{if(b.disposed)return;let h=typeof g.result=="boolean"?g.result:void 0;b.result!==h&&(b.result=h,r())},{type:"subscribe_condition",condition:u}).then(g=>{if(b.disposed)return g();b.stop=g}).catch(()=>{})}for(let o of e.items??[])if(Array.isArray(o?.visibility)){let s=new Map;t.itemRules.set(o,s),o.visibility.forEach(l=>a(l,o,s))}for(let[o,s]of t.subscriptions)i.has(o)||(s.disposed=!0,s.stop?.());t.subscriptions=i}function zr(t){let e=je.get(t);if(e){je.delete(t),Cr(e),e.observer.disconnect(),cancelAnimationFrame(e.navigationFrame),document.removeEventListener("keydown",e.onTab,!0),document.removeEventListener("visibilitychange",e.tick),clearInterval(e.clock);for(let n of e.rows.values())clearTimeout(n.reconcile);It(e,!0)}}function ri(t,e,n){let i=je.get(t)??ps(t);i.hass=n,ms(i,e,n);let r=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],a=yr[r]??yr.en;i.prev.setAttribute("aria-label",a[2]),i.next.setAttribute("aria-label",a[3]),i.rail.setAttribute("aria-label",e.name??a[0]),i.chips=e.presentation==="chips",i.frame.classList.toggle("chips",i.chips),i.link.hidden=i.tail.hidden=!i.chips,i.rail.inert=i.chips,i.chips&&(i.link.setAttribute("aria-label",e.name||a[0]),Q(i.link,n,t.host,e.entity,e));let o=new Map;for(let[c,d]of(e.items??[]).entries())typeof d?.entity=="string"&&_t(n,d.visibility,d.entity,u=>i.itemRules.get(d)?.get(u)?.result)&&o.set(c,d);for(let[c,d]of i.rows)o.has(c)||(clearTimeout(d.reconcile),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let s=null;for(let[c,d]of o){let u=i.rows.get(c);u||(u=cs(t.host),u.el.dataset.pinIndex=String(c+1),i.rows.set(c,u),i.observer.observe(u.el),i.rail.insertBefore(u.el,s?s.nextElementSibling:i.rail.firstElementChild)),i.chips||(u.el.style.visibility=""),ds(u,d,e,n,a),s=u.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=a[1];let l=!o.size&&e.hide_empty===!0&&!t.host.editMode&&!t.host.preview;It(i,!l),ii(i),Ar(i)}var Er=new WeakMap,dn=new WeakMap,fs=6e4,hs=1024,gs=new Set(["tap_action","hold_action","double_tap_action","visibility","alert_manager","pin","signature_pin","reactions","signature_reactions"]),bs=t=>typeof t=="string"&&/{[{%#]/.test(t);function Mr(t){let e=St(t)==="flow",n=[];function i(r,a,o){if(bs(r))n.push({path:a,template:r,entity:o});else if(r&&typeof r=="object"){let s=e&&a.at(-2)==="slots"?r.primary:null,l=typeof s=="string"&&s.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],c=r.entity||l||o;for(let[d,u]of Object.entries(r))d!=="entity"&&!gs.has(d)&&i(u,[...a,d],c)}}return i(t,[],t.entity),n}function ys(t,e,n){let i=Er.get(t);i||Er.set(t,i=new Map);let r=JSON.stringify([e.template,e.entity||""]),a=i.get(r);if(!a){let o=dn.get(t)?.get(r);dn.get(t)?.delete(r),a={listeners:new Set,value:o?.expires>Date.now()?o.value:""},i.set(r,a);let s={type:"render_template",template:e.template,strict:!1,report_errors:!0};e.entity&&(s.variables={entity:e.entity,config:{entity:e.entity}}),a.subscription=Promise.resolve().then(()=>t.subscribeMessage(l=>{if(!a.listeners.size)return;a.received=!l.error;let c=l.error?"":l.result??"";if(c!==a.value){a.value=c;for(let d of a.listeners)d(c)}},s)).catch(()=>{})}return a.listeners.add(n),n(a.value),()=>{if(a.listeners.delete(n),!a.listeners.size){if(i.delete(r),a.received){let o=dn.get(t);o||dn.set(t,o=new Map),o.set(r,{value:a.value,expires:Date.now()+fs}),o.size>hs&&o.delete(o.keys().next().value)}a.subscription.then(o=>o?.()).catch(()=>{})}}}function Lr(t,e,n,i){if(!e.length)return{config:t,dispose(){}};let r=structuredClone(t),a=[];for(let o of e){let s=o.path.slice(0,-1).reduce((u,f)=>u[f],r),l=o.path.at(-1),c=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),u=>u[1]||u[2]))],d=l==="secondary"&&c.length===1;s[l]=d?{text:"",entity:c[0]}:"",n?.subscribeMessage&&a.push(ys(n,o,u=>{(d?s[l].text:s[l])!==u&&(s[l]=d?{text:u,entity:c[0]}:u,i())}))}return{config:r,dispose(){for(let o of a)o()}}}var Nr=new WeakMap;function un(t,e,n,i=Date.now()){let r=[...new Set(e)].sort();if(!r.length||r.length>16||typeof t?.callWS!="function")return Promise.resolve(null);let a;try{a=kt(i,n)}catch{return Promise.resolve(null)}let o=t.connection||t,s=Nr.get(o);s||Nr.set(o,s=new Map);let l=JSON.stringify([t.user?.id,n,a,r]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let d={at:i,pending:!0},u={type:"recorder/statistics_during_period",start_time:new Date(a).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:r,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>t.callWS(u)).then(f=>{let m=new Map;for(let b of r){let g=null;for(let h of Array.isArray(f?.[b])?f[b]:[]){let y=new Date(h.start).getTime();y>=a&&y<i&&Number.isFinite(h.change)&&(g=(g??0)+h.change)}m.set(b,g)}return m}).catch(()=>null).finally(()=>{d.pending=!1}),s.set(l,d),d.promise}function ai(t){return!Array.isArray(t)||!t.every(e=>typeof e=="string"&&e.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(e))?null:[...new Set(t)]}function ue(t){if(!t)return null;let e=ai(t.statistic_ids),n=ai(t.subtract_statistic_ids??[]),i=ai(t.part_statistic_ids??[]),r=t.operation??"sum",a=t.factor??1;if(!e?.length||!n||!i||!Number.isFinite(a)||a<=0||n.some(s=>e.includes(s))||!["sum","remaining_percentage"].includes(r)||(r==="remaining_percentage"?!i.length||i.some(s=>!e.includes(s)):i.length))return null;let o=[...new Set([...e,...n,...i])];return o.length>16?null:{total:e,subtract:n,part:i,operation:r,ids:o,factor:t.negate===!0?-a:a}}function oi(t,e){if(!t||!e||t.ids.some(a=>!Number.isFinite(e.get(a))))return null;let n=a=>a.reduce((o,s)=>o+e.get(s),0),i=n(t.total)-n(t.subtract);if(t.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(t.part)/i)))}let r=i*t.factor;return Number.isFinite(r)?r:null}var Tr=`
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
`;var Fe=new WeakMap,re={action:"more-info"},$t={action:"none"},De=t=>t===!0||t==="true",xs=t=>["off","idle","standby","closed","unknown","unavailable"].includes(t),pn=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t);function jr(t,e,n){if(e=String(e??""),!(t._value===e&&t._bold===n)){if(t._value=e,t._bold=n,!n){P(t,e);return}t.replaceChildren(...e.split(/\*\*(.+?)\*\*/g).map((i,r)=>{if(!(r%2))return document.createTextNode(i);let a=v("strong");return a.textContent=i,a}))}}function me(t,e,n,i,r){let a=i?.tap_action??r;t.disabled=(!a||a.action==="none")&&!i?.hold_action&&!i?.double_tap_action,Q(t,e.hass,e.root.host,n,{...i,tap_action:a||$t})}function Oe(t){let e=t.sub_button||{},n=t.sub_buttons??(Array.isArray(e)?e:[...e.main||[],...e.bottom||[]]);return Array.isArray(n)?n.flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).map((r,a)=>{let o=typeof r=="string"?{entity:r}:r;if(!o||typeof o!="object")return null;let s=t.sub_button_styles?.[o.css_class]??t.sub_button_styles?.[a+1];return{...o,...s,entity:o.entity||t.entity,index:a+1}}).filter(Boolean):[]}function Yt(t,e){return String(t?.css_class||"").split(/\s+/).includes(e)}var mn={temperature_entity:"room-temperature",humidity_entity:"room-humidity"},vs=Object.keys(mn);function fn(t){return vs.find(e=>Yt(t,mn[e]))}function si(t,e){return Object.hasOwn(t,e)?t[e]||void 0:Oe(t).find(n=>Yt(n,mn[e]))?.entity}function ws(t,e){let n=Oe(t),i=n.filter(u=>_t(e,u.visibility??u.conditions,u.entity)),r=t.room_mode==="illustrated"||!t.room_mode&&!!(t.illustration||t.image);function a(u){let f=mn[u],m=i.find(g=>Yt(g,f));if(!m&&n.some(g=>Yt(g,f)))return null;let b=Object.hasOwn(t,u)?t[u]:m?.entity;return b&&m?.show_state!==!1?{...m,entity:b,label:"",cls:f}:null}let o=a("temperature_entity"),s=r?null:a("humidity_entity"),l=Object.hasOwn(t,"temperature_entity")||n.some(u=>Yt(u,"room-temperature")),d=(t.state!=null||t.entity&&(t.show_state??!l))&&t.show_state!==!1?{...t,label:"",cls:"state",icon:null}:null;return{illustrated:r,metrics:d?[d]:[o,s].filter(Boolean),buttons:i.filter(u=>!fn(u))}}function _s(t,e){let n=t.primary_enabled==null||De(t.primary_enabled),i=[];if(n&&t.show_state!==!1&&(t.entity||t.state!=null||t.statistics)){let r=t.name??e.states[t.entity]?.attributes.friendly_name,a=t.show_name!==!1&&(t.variant==="strip"||t.variant==="heading"&&!t.title||t.title&&t.title!==r);i.push({...t,label:a?r:"",icon:t.metric_icon,primary:!0,slot:1,tap_action:t.value_tap_action})}for(let[r,a]of(Array.isArray(t.information)?t.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||De(a.enabled))&&_t(e,a.visibility,a.entity)&&i.push({...a,label:a.name,slot:r+2}),i.filter(o=>!o.primary).length===2)break;return i}function Ir(t,e){let n=t.states[e.entity],i=n?.attributes||{},r=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,a=e.state??(r&&(i.media_title||i.app_name)||bt(t,e.entity)),o=[r&&(i.media_artist||i.media_series_title),i.source,Nt(t,e.secondary,e.entity).text],s=new Set([String(a).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||s.has(d)?!1:(s.add(d),!0)}).join(" · ");return{active:!!r,title:a,detail:l}}function li(t,e,n,i){let r=e.states[n],a=JSON.stringify([n,i.icon,i.image,i.illustration,e.themes?.darkMode,r?.attributes?.icon,r?.attributes?.entity_picture]);a!==t._artKey&&(t._artKey=a,t.replaceChildren(Mt(e,n,i))),t.firstChild?.localName==="ha-state-icon"&&(t.firstChild.hass=e,t.firstChild.stateObj=r)}function ks(t){let e=v("style");e.textContent=Tr;let n=v("ha-card"),i=v("button","surface",n),r=v("div","body",n),a=v("div","header",r),o=v("div","glyph",a),s=v("div","name",a),l=v("div","metrics",r),c=v("button","detail",r),d=v("div","art",r),u=v("div","art-inner",d),f=v("button","art-trigger",d),m=v("div","badges",a),b=v("div","alert",r),g=v("div","footer",n),h=v("div","commands",g),y=v("div","native",g),_=v("div","progress",n),S=v("span","elapsed",_),E=v("progress","",_),L=v("span","total",_),A={root:t,card:n,surface:i,body:r,header:a,glyph:o,name:s,metrics:l,detail:c,artwork:d,artInner:u,artButton:f,badges:m,alert:b,footer:g,commands:h,native:y,progress:_,elapsed:S,bar:E,total:L,rows:new Map,subs:new Map};return t.replaceChildren(e,n),Fe.set(t,A),A}function Fr(t,e,n,i){let r=Fe.get(t);(!r||r.card.parentNode!==t)&&(hn(t),r=ks(t)),r.config=e,r.hass=n;let a=r.card;a.className=i,a.classList.toggle("multiline",!!e.multiline),a.classList.toggle("no-hover",e.hover===!1||e.room_hover===!1),a.style.setProperty("--accent",$(e.color));let o=$(e.border_color,"");a.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";De(e.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),a.style.setProperty("--base-background",s||"var(--surface)"),a.style.backgroundColor="var(--base-background)";let l=dt(e),c=at(n,e,l);return r.alert.replaceChildren(...c?[c]:[]),r.badges.classList.toggle("with-alert",!!c),vt(a,n,e,l),me(r.surface,r,e.entity,e,pn(e.entity)?re:$t),r.surface.setAttribute("aria-label",e.title||e.name||n.states[e.entity]?.attributes.friendly_name||e.entity||"Signature"),r}function Dr(t,e,n){let{config:i,hass:r}=t;P(t.name,e),t.glyph.hidden=!n,n&&(li(t.glyph,r,i.entity,{icon:i.icon}),Et(t.glyph,i,r,i.entity)),t.header.hidden=!e&&!n&&t.badges.hidden}function Or(t,e,n){let{hass:i,config:r}=t;if(n){li(t.artInner,i,r.entity,e);let s=t.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}t.artwork.hidden=!n,t.body.classList.toggle("has-art",!!n);let a=O(e?.illustration?.width_ratio);t.card.style.setProperty("--art-ratio",a>0&&a<=1?a:1);let o=n?t.body:t.header;return t.badges.parentNode!==o&&o.append(t.badges),!!n}function Ss(t){let e=v("div","metric"),n=v("div","label",e),i=v("button","value",e),r=v("span","metric-icon",i),a=t.cls==="room-temperature"?v("span","temperature-reading",i):i,o=v("span","number",a),s=v("span","unit",a),l=v("button","detail",e),c=v("div","inline-commands",e);return{el:e,label:n,value:i,glyph:r,number:o,unit:s,detail:l,inline:c}}function As(t,e){let n=String(t??"").trim();if(e)return{value:n,unit:e};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function Pr(t,e,n){let i=Math.max(0,Math.min(6,Math.trunc(O(e.decimals)??2)));return{value:n===null?"—":new Intl.NumberFormat(t.locale?.language||t.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(n),unit:n===null?"":e.unit||""}}function pe(t,e,n,i){let{hass:r}=e,a;n.statistics?a=Pr(r,n.statistics,oi(ue(n.statistics),i)):a=n.state!=null?As(n.state,n.unit):Ot(r,n.entity,n.attribute,n.precision);let o=n.unit??a.unit,s=o;if(n.cls==="room-temperature"){let d=a.text??n.state;o&&(s=typeof d=="string"&&d.startsWith(a.value)&&d.endsWith(o)?d.slice(a.value.length):" "+o),t.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(a.value))}P(t.number,a.value),P(t.unit,s),t.unit.hidden=!s;let l=n.tap_action??(pn(n.entity)?re:$t);me(t.value,e,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(pn(n.entity)?re:$t)},l),t.value.setAttribute("aria-label",[n.label,a.value,o].filter(Boolean).join(" "));let c=Nt(r,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=Pr(r,n.secondary_statistics,oi(ue(n.secondary_statistics),t.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}jr(t.detail,c.text,e.config.secondary_bold),t.detail.hidden=!c.text,me(t.detail,e,c.entity||n.entity,{},c.entity?re:l),n.index?(t.value.dataset.pinIndex=n.index,t.detail.dataset.pinIndex=n.index):(delete t.value.dataset.pinIndex,delete t.detail.dataset.pinIndex)}function ci(t,e,n){let{hass:i}=e;if(t.el.className="metric "+(n.cls||""),P(t.label,n.label),t.label.hidden=!n.label,t.glyph.hidden=!n.icon,n.icon&&(t.glyph._icon!==n.icon&&(t.glyph._icon=n.icon,t.glyph.replaceChildren(nt(n.icon))),Et(t.glyph,{...n,show_background:!1},i,n.entity)),t.item=n,!n.statistics){t.request=null,pe(t,e,n,null);return}let r=ue(n.statistics),a=ue(n.secondary_statistics);if(!r){t.request=null,pe(t,e,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...r.ids,...a?.ids||[]])];t.secondaryValid=!!a&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=t.secondaryValid?s:r.ids,c=Date.now(),d;try{d=kt(c,o)}catch{t.request=null,pe(t,e,n,null);return}let u=JSON.stringify([i.user?.id,o,d,l]),f=i.connection||i;if((t.statisticsKey!==u||t.connection!==f)&&(t.statisticsKey=u,t.connection=f,t.changes=null),document.hidden){pe(t,e,n,t.changes);return}let m=un(i,l,o,c);t.request!==m&&(t.request=m,m.then(b=>{if(!(t.request!==m||!t.el.isConnected||Fe.get(e.root)!==e)){if(kt(Date.now(),o)!==d){ci(t,e,t.item);return}t.changes=b,pe(t,e,t.item,b)}})),pe(t,e,n,t.changes)}function Cs(t){let e=[...t.rows.values()].some(n=>ue(n.item?.statistics));e!==!!t.refreshStatistics&&(e?(t.refreshStatistics=()=>{if(clearTimeout(t.statisticsTimer),!document.hidden){for(let n of t.rows.values())n.item.statistics&&ci(n,t,n.item);t.statisticsTimer=setTimeout(t.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",t.refreshStatistics),document.hidden||(t.statisticsTimer=setTimeout(t.refreshStatistics,6e4-Date.now()%6e4+10))):Rr(t))}function Rr(t){clearTimeout(t.statisticsTimer),t.refreshStatistics&&document.removeEventListener("visibilitychange",t.refreshStatistics),t.refreshStatistics=null}function Wr(t,e,n){t.children[n]!==e&&t.insertBefore(e,t.children[n]||null)}function Br(t,e){let n=new Set;e.forEach((i,r)=>{let a=i.slot??i.cls??r;n.add(a);let o=t.rows.get(a);o||t.rows.set(a,o=Ss(i)),Wr(t.metrics,o.el,r),ci(o,t,i)});for(let[i,r]of t.rows)n.has(i)||(r.request=null,r.el.remove(),t.rows.delete(i));Cs(t),t.metrics.hidden=e.length===0}function zs(t,e){let n=e.sub_button_type==="select"||e.type==="select";if(n)return{...Dt(t.root.host),selector:n};let i=v("button","sub"),r=v("span","glyph",i),a=v("span","caption",i);return{el:i,glyph:r,caption:a,selector:!1}}function Es(t,e,n){let{hass:i}=e,r=t.el,a=i.states[n.entity],o=n.name??a?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(t.item=n,r.dataset.classes=n.css_class||"",r.dataset.pinIndex=n.index,r.setAttribute("aria-label",o||"Commande"),r.title=o,t.selector){t.update(i,n.entity,o,s,n),r.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!a&&!xs(a.state):De(n.active),c=n.type==="badge"||Yt(n,"room-status"),d=n.type==="switch"?"switch":"button";r.className=["sub",n.type||"",l?"active":""].join(" "),r.classList.toggle("flat",n.show_background===!1),r.setAttribute("role",d),d==="switch"?r.setAttribute("aria-checked",String(l)):r.removeAttribute("aria-checked");let u=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&u.push(o),!c&&(n.show_state||n.show_attribute||n.attribute)&&u.push(bt(i,n.entity,n.attribute)),P(t.caption,u.join(" ")),t.caption.hidden=!u.length,t.glyph.hidden=n.show_icon===!1,li(t.glyph,i,n.entity,{icon:n.icon});let f=e.config.room_auto_colors!==!1&&l&&a?.attributes?.rgb_color,m=Array.isArray(f)&&f.length===3&&f.every(Number.isFinite)?"rgb("+f.join(",")+")":void 0,b=n.color||m||(l?e.config.color:"var(--secondary-text-color)");r.style.setProperty("--accent",$(b)),Et(t.glyph,{...n,color:b,show_background:!c&&n.show_background!==!1},i,n.entity);let g=$(n.icon_outline_color,"");t.glyph.style.webkitTextStroke=g?"1.5px "+g:"";let h=d==="switch"?{action:"toggle"}:pn(n.entity)?re:$t;me(r,e,n.entity,n,h),s&&(r.disabled=!0),r.dataset.disabled=String(s),s&&Q(r,i,e.root.host,n.entity,{tap_action:$t,hold_action:$t,double_tap_action:$t})}function qr(t,e,n){let i=new Set,r=new Map;for(let a of e){let o=n(a,r);if(!o)continue;let s=a.index;i.add(s);let l=t.subs.get(s),c=a.sub_button_type==="select"||a.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=zs(t,a),t.subs.set(s,l));let d=r.get(o)||0;Wr(o,l.el,d),Es(l,t,a),r.set(o,d+1)}for(let[a,o]of t.subs)i.has(a)||(o.el.remove(),t.subs.delete(a));return t.commands.hidden=!r.get(t.commands),t.badges.hidden=!r.get(t.badges),r}function Vr(t,e){let n=t.config,i=e?JSON.stringify([n.entity,n.hide]):"";t.controlKey!==i&&(t.nativeControls?.dispose(),t.nativeControls=null,t.native.replaceChildren(),t.controlKey=i,e&&(t.nativeControls=Qe(t.native,{entity:n.entity,controls:"media",hide:n.hide},t.root.host))),t.nativeControls?.update(t.hass),e||(t.native.hidden=!0)}function di(t,e){let n=t.config,r=e&&n.media_layout==="aligned"&&n.media_progress===!0&&Ir(t.hass,n).active?sn(t.hass.states[n.entity]):null,a=r?.duration!=null?r:null,o=e?null:O(n.progress?.value);t.progress.hidden=!a&&o===null,t.elapsed.hidden=t.total.hidden=!a,a?(P(t.elapsed,Ht(a.position)),P(t.total,Ht(a.duration)),t.bar.max=Math.max(1,a.duration),t.bar.value=a.position,t.bar.setAttribute("aria-label",Ht(a.position)+" / "+Ht(a.duration))):o!==null&&(t.bar.max=100,t.bar.value=Math.max(0,Math.min(100,o)),t.bar.setAttribute("aria-label",t.bar.value+" %")),t.bar.style.accentColor=$(n.progress?.color,"var(--accent)"),a?.ticking&&!t.tick?t.tick=setInterval(()=>{t.root.host.isConnected?di(t,!0):(clearInterval(t.tick),t.tick=null)},1e3):!a?.ticking&&t.tick&&(clearInterval(t.tick),t.tick=null)}function Hr(t,e,n){let i=Fr(t,e,n,"room"),r=ws(e,n),a=Math.max(1,Math.min(6,Math.round(O(e.room_control_columns)??4)));i.card.style.setProperty("--columns",a),i.card.classList.toggle("illustrated",r.illustrated),i.card.classList.toggle("state-value",De(e.room_state_as_value)),Or(i,e,r.illustrated&&!!(e.illustration||e.image)),i.artButton.hidden=!0;let o=$(e.icon_border_color,"");i.artInner.style.boxShadow=o?"inset 0 0 0 2px "+o:"",Br(i,r.metrics);let s=Nt(n,e.secondary,e.entity);jr(i.detail,s.text,e.secondary_bold),i.detail.hidden=!s.text,me(i.detail,i,s.entity,{},s.entity?re:$t);let l=e.room_measures_position==="header"&&!r.illustrated&&!s.text&&!r.metrics.some(f=>f.cls==="state");i.metrics.classList.toggle("in-header",l),i.header.classList.toggle("with-metrics",l);let c=qr(i,r.buttons,f=>f.type==="badge"||Yt(f,"room-status")?i.badges:i.commands),d=Math.ceil((c.get(i.commands)||0)/a);i.commands.classList.toggle("multi-row",d>1);let u=Math.max(0,d-(l?2:1))*48;i.card.style.minHeight=r.illustrated?"calc(max(148px,var(--art) + 68px) + "+u+"px)":(s.text?180:156)+u+"px",i.footer.classList.toggle("divider",e.room_show_divider!==!1),i.footer.hidden=i.commands.hidden,Dr(i,e.name??n.states[e.entity]?.attributes.friendly_name??"",!r.illustrated&&e.show_icon!==!1),Vr(i,!1),di(i,!1)}function Ur(t,e,n){let i=Fr(t,e,n,"panel"),r=e.entity?.startsWith("media_player."),a=!r&&["heading","strip"].includes(e.variant)?e.variant:"classic";i.card.classList.add(a),i.card.style.minHeight="",i.card.classList.toggle("media",!!r),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=e,s;if(r){let m=["expanded","aligned"].includes(e.media_layout)?e.media_layout:"classic";i.card.classList.add(m);let b=Ir(n,e),g=n.states[e.entity]?.attributes.entity_picture,h=m==="classic"||b.active;h?m==="expanded"&&(o={...e,illustration:{...typeof e.illustration=="object"?e.illustration:{image:e.illustration||e.image},media_artwork:!0}}):o={...e,icon:"mdi:speaker",illustration:{...typeof e.illustration=="object"?e.illustration:{image:e.illustration||e.image},media_artwork:!1}};let y=h&&o.illustration?.media_artwork===!0&&typeof g=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(g)&&!/[\x00-\x1f\x7f]/.test(g)?g:"";i.card.classList.toggle("art-tint",!!y),i.card.style.setProperty("--media-image",y?"url("+JSON.stringify(y)+")":"none"),s=[{entity:e.entity,state:b.title,secondary:b.detail,tap_action:e.value_tap_action,slot:1}]}else s=_s(e,n);let l=!!(o.illustration||o.image);Or(i,o,a!=="strip"&&l),i.artButton.hidden=!0,Br(i,s);let c=Oe(e).filter(m=>_t(n,m.visibility??m.conditions,m.entity)),d=r&&c.find(m=>Yt(m,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),me(i.artButton,i,d.entity,d,re)):delete i.artButton.dataset.pinIndex,qr(i,c,(m,b)=>m===d&&!i.artwork.hidden?null:m.type==="badge"?i.badges:a==="strip"&&m.column?i.rows.get(Number(m.column))?.inline:(b.get(i.commands)||0)<3?i.commands:null);let u=e.show_name!==!1?e.name??n.states[e.entity]?.attributes.friendly_name:"",f=a==="classic"||a==="heading"&&!s.some(m=>m.primary);Dr(i,e.title||(f?u:""),!1),Vr(i,r),di(i,r),i.footer.hidden=i.commands.hidden&&i.native.hidden}function hn(t){let e=Fe.get(t);if(e){Fe.delete(t),Rr(e);for(let n of e.rows.values())n.request=null;clearInterval(e.tick),e.nativeControls?.dispose()}}var $r=new WeakMap;function Qt(t,e){$r.set(t,e),JSON.stringify(t.data)!==JSON.stringify(e)&&(t.data=structuredClone(e))}function fe(t){return $r.get(t)??{}}var Jr={path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_mode:["Disposition","Arrangement"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],footer_width:["Largeur de la barre (px)","Bar width (px)"],footer_bottom_offset:["Marge inférieure (px)","Bottom offset (px)"],mobile_margin:["Marge mobile (px)","Mobile margin (px)"],mode:["Mode éclairage","Light mode"],role:["Vue arrosage","Irrigation view"],calendar:["Calendrier","Calendar"],stations:["Stations","Stations"],popup:["Popup associée","Linked popup"],logging_entity:["Entité de journalisation","Logging entity"],logging_attribute:["Attribut du journal","Logging attribute"],zone:["Sous-titre de la zone","Zone subtitle"],conductivity_entity:["Conductivité du sol (EC)","Soil conductivity (EC)"],station_entity:["Interrupteur de la station OpenSprinkler","OpenSprinkler station switch"],running_entity:["Arrosage en cours","Watering in progress"],duration_entity:["Durée du programme","Program duration"],offset_entity:["Décalage du départ","Start offset"],start_mode_entity:["Type de départ","Start mode"],program_entity:["Activation du programme","Program enabled"],restriction_entity:["Restriction","Restriction"],day_entities:["Jours du programme (lun. à dim.)","Program days (Mon–Sun)"],weather_entity:["Adaptation à la météo","Weather adjustment"],supplement_entity:["Arrosage complémentaire","Supplemental watering"],threshold_entity:["Seuil d’humidité","Moisture threshold"],selected:["Sélection","Selected"],palette:["Palette","Palette"],lights:["Lumières","Lights"],scenes:["Scènes","Scenes"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},Kr=(t,e,n)=>[t,e,n],he=(...t)=>t.map(e=>Array.isArray(e)?Kr(...e):Kr(e,e,e)),Zr={room_mode:he(["classic","Classique","Classic"],["illustrated","Illustrée","Illustrated"]),media_layout:he(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:he(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"],["popup","Groupe de lumières","Light group"]),role:he(["zone","Zone avec popup","Zone with dialog"],["next","Prochain départ","Next start"],["history","Historique","History"],["empty","État du calendrier","Calendar status"],["weekdays","Jours de la semaine","Weekdays"])},ui={zoneData:["zone","conductivity_entity","calendar","stations","logging_entity","logging_attribute"],zoneSchedule:["station_entity","running_entity","weather_entity","program_entity","duration_entity","offset_entity","start_mode_entity","restriction_entity","day_entities","supplement_entity","threshold_entity"]};function Gr(t,e){switch(t){case"room":return["room_mode","room_control_columns"];case"panel":return e.entity?.startsWith("media_player.")?e.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",he(["classic","Classique","Classic"],["heading","Titre","Heading"],["strip","Bandeau","Strip"])],"information"];case"header":return[["variant",he(["page","Page","Page"],["section","Section","Section"])]];case"navigation":return["footer_width","footer_bottom_offset","mobile_margin"];case"irrigation":return["weekdays","zone"].includes(e.role)?["role"]:["role","calendar","stations","popup","logging_entity","logging_attribute"];case"hue":return["mode",...e.mode==="popup"?["lights","scenes"]:e.mode==="scene"?["palette","selected"]:[]];default:return[]}}function ge(t){if(typeof t!="string"||!/^[0-9]*$/.test(t))throw new Error("Invalid numeric PIN");let e=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(t,o=>o.charCodeAt(0)),r=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(r/2**(8*o))&255);let a=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let h=0;h<16;h++){let y=o+h*4;s[h]=i[y]<<24|i[y+1]<<16|i[y+2]<<8|i[y+3]}for(let h=16;h<64;h++){let y=s[h-15],_=s[h-2],S=a(y,7)^a(y,18)^y>>>3,E=a(_,17)^a(_,19)^_>>>10;s[h]=s[h-16]+S+s[h-7]+E>>>0}let[l,c,d,u,f,m,b,g]=n;for(let h=0;h<64;h++){let y=a(f,6)^a(f,11)^a(f,25),_=f&m^~f&b,S=g+y+_+e[h]+s[h]>>>0,E=a(l,2)^a(l,13)^a(l,22),L=l&c^l&d^c&d,A=E+L>>>0;g=b,b=m,m=f,f=u+S>>>0,u=d,d=c,c=l,l=S+A>>>0}[l,c,d,u,f,m,b,g].forEach((h,y)=>{n[y]=n[y]+h>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var Ms={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function Ls(t,e){let n={...t&&typeof t=="object"?t:{},...e};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=ge(String(n.code))),delete n.code,delete n.new_code,n}function Xr(t,e){let n=new Map(t.map(i=>[i.value,i]));for(let i of e)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var Yr=t=>Array.isArray(t)?t.map(String):[],pi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(e){this._input&&this._value?.code_hash!==e?.code_hash&&(this._input.value=""),this._value=e,this._render()}set cardConfig(e){this._cardConfig=e,this._render()}set hass(e){this._hass=e,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let e=document.createElement("ha-form");e.computeLabel=c=>c.label,e.addEventListener("value-changed",c=>{if(c.stopPropagation(),c.target!==e)return;let d={},u=fe(e);for(let f of e.schema){let m=f.name,b=c.detail.value[m]??(f.selector.select?.multiple?[]:u[m]);JSON.stringify(b)!==JSON.stringify(u[m])&&(d[m]=b)}Object.keys(d).length&&this._emit(d)}),this._form=e;let n=document.createElement("label"),i=document.createElement("span"),r=document.createElement("input");r.type="password",r.autocomplete="new-password",r.inputMode="numeric",r.addEventListener("input",()=>this._updateCode()),n.append(i,r);let a=document.createElement("button");a.type="button",a.addEventListener("click",()=>{if(!/^[0-9]+$/.test(r.value))return;let c=ge(r.value);r.value="",this._emit({code_hash:c})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,a,o);let l=document.createElement("style");l.textContent=":host{display:block}div{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end}div[hidden]{display:none}label{display:grid;gap:4px}input,button{box-sizing:border-box;min-height:44px;border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;color:var(--primary-text-color);background:var(--secondary-background-color);font:inherit}input{width:100%}button{cursor:pointer}button:disabled{opacity:.55}span[role=status]{grid-column:1/-1;color:var(--secondary-text-color);font-size:.875em}",this.shadowRoot.append(l,e,s),Object.assign(this,{_controls:s,_input:r,_inputLabel:i,_save:a,_status:o})}_emit(e){this._value=Ls(this._value,e),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let e=this._hass,n=e.user?.id;if(this._connection===e.connection&&this._user===n&&this._admin===e.user?.is_admin||(this._connection=e.connection,this._user=n,this._admin=e.user?.is_admin,this._users=[],!this._admin||!e.callWS))return;let i=e.connection;e.callWS({type:"config/auth/list"}).then(r=>{this._connection!==i||this._user!==n||!this._admin||(this._users=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{})}_updateCode(){let e=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=e?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:e?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let e=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",r=this._words=Ms[i],a=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:r.enabled,selector:{boolean:{}}}],s={enabled:a};if(a){this._loadUsers();let c=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:r.scope,selector:{select:{options:[{value:"card",label:r.card},{value:"sub_buttons",label:r.buttons}]}}}),s.scope=c,c==="sub_buttons"){let f=this._cardConfig||{},m=f.sub_buttons??f.items??f.sub_button,g=(Array.isArray(m)?m:[...m?.main||[],...m?.bottom||[]]).flatMap(h=>h?.buttons??h?.group??[h]).map((h,y)=>{let _=typeof h=="string"?h:h?.entity,S=h?.name||this._hass.states?.[_]?.attributes?.friendly_name||_||r.button;return{value:String(y+1),label:y+1+" · "+S}});s.sub_buttons=Yr(n.sub_buttons),o.push({name:"sub_buttons",label:r.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:Xr(g,s.sub_buttons)}}})}let d=this._hass.user,u=this._users?.length?this._users:d?.id?[{value:d.id,label:d.name||d.id}]:[];s.users=Yr(n.users),o.push({name:"users",label:r.users,selector:{select:{multiple:!0,custom_value:!0,options:Xr(u,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,e.schema=o),Qt(e,s),e.hass=this._hass,this._controls.hidden=!a,a||(this._input.value=""),this._inputLabel.textContent=r.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",pi);var Ns={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},hi=(t,e)=>JSON.stringify(t)===JSON.stringify(e);function xt(t,e,n){return{name:t,label:e,selector:n}}var Qr=t=>({select:{options:t}}),ta={ui_action:{default_action:"none"}},mi=t=>({number:{min:t,max:86400,mode:"box",unit_of_measurement:"s"}});function ra(t,e,n){let i=new Map(e.map(r=>[r.value,r]));for(let r of Array.isArray(n)?n:[])i.has(r)||i.set(r,{value:r,label:r});return xt("users",t.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function Ts(t,e,n){let i=[xt("enabled",e.rule_enabled,{boolean:{}}),xt("name",e.name,{text:{}}),ra(e,n,t.users),xt("trigger",e.trigger,Qr(["template","event","idle"].map(r=>({value:r,label:e[r]}))))];return t.trigger==="template"&&i.push(xt("template",e.template,{template:{}}),xt("on_change",e.on_change,{boolean:{}}),xt("fire_on_load",e.fire_on_load,{boolean:{}})),t.trigger==="event"&&i.push(xt("event_type",e.event_type,{text:{}}),xt("event_data",e.event_data,{object:{}})),t.trigger==="idle"&&i.push(xt("seconds",e.seconds,mi(1))),i.push(xt("action",e.action,ta),xt("delay",e.delay,mi(0)),xt("return_after",e.return_after,mi(0))),t.trigger==="template"&&i.push(xt("return_on_false",e.return_on_false,{boolean:{}})),(Number(t.return_after)>0||t.return_on_false||t.return_action||t.return_mode==="action")&&(i.push(xt("return_mode",e.return_mode,Qr([{value:"previous",label:e.previous},{value:"action",label:e.custom}]))),aa(t)==="action"&&i.push(xt("return_action",e.return_action,ta))),i}function aa(t){return t.return_mode==="previous"?"previous":t.return_mode==="action"||t.return_action?"action":"previous"}function ea(t,e,n,i){hi(t.schema,n)||(t.schema=n);let r={};for(let{name:a}of n)i[a]!==void 0&&(r[a]=i[a]);Qt(t,r),t.hass=e}function na(t){let e=document.createElement("ha-form");return e.computeLabel=n=>n.label,e.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==e||!n.detail?.value)return;let i={},r=fe(e);for(let{name:a}of e.schema){let o=n.detail.value[a];hi(o,r[a])||(i[a]=o)}Object.keys(i).length&&t(i)}),e}function ia(t,e){let n={...t};for(let[i,r]of Object.entries(e))r===void 0||r===""||r===null?delete n[i]:n[i]=r;return n}var fi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(e){this._value=e,this._render()}set hass(e){this._hass=e,this._render()}connectedCallback(){this._render()}_emit(e){hi(this._value,e)||(this._value=e,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:e},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(e){this._emit({...this._value,rules:e})}_build(){let e=document.createElement("style");e.textContent=":host{display:block}details{margin:8px 0;padding:8px;border:1px solid var(--divider-color,#888);border-radius:8px}summary{cursor:pointer;min-height:32px;line-height:32px}button{cursor:pointer;font:inherit;color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;min-height:40px}button:disabled{opacity:.5}.actions{display:flex;flex-wrap:wrap;gap:4px;margin-block:8px}",this._global=na(n=>this._emit(ia(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(e,this._global,this._list,this._add)}_createRow(){let e=document.createElement("details"),n=document.createElement("summary"),i={row:e,summary:n};i.form=na(a=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=ia(o[s],a),this._updateRules(o))});let r=document.createElement("div");r.className="actions";for(let a of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let c=l+(a==="up"?-1:1);a==="remove"?s.splice(l,1):c>=0&&c<s.length&&([s[l],s[c]]=[s[c],s[l]]),this._updateRules(s),a!=="remove"&&(i.row.open=!1,this._rows[c].row.open=!0,this._rows[c].summary.focus())}),r.append(o),i[a]=o}e.append(n,i.form,r),this._list.append(e),this._rows.push(i)}_loadAccounts(){let{user:e,connection:n,callWS:i}=this._hass;this._identity===e?.id&&this._admin===e?.is_admin&&this._connection===n||(Object.assign(this,{_identity:e?.id,_admin:e?.is_admin,_connection:n}),this._accounts=e?.id?[{value:e.id,label:e.name||e.id}]:[],!(!e?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(r=>{this._identity!==e.id||this._connection!==n||!this._admin||(this._accounts=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let e=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=Ns[e],i=!!this._value&&this._value.enabled!==!1,r=[xt("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),r.push(ra(n,this._accounts,this._value.users))),ea(this._global,this._hass,r,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let a=this._rules();for(;this._rows.length<a.length;)this._createRow();for(;this._rows.length>a.length;)this._rows.pop().row.remove();a.forEach((o,s)=>{let l=o||{},c=this._rows[s];c.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let d of["up","down","remove"])c[d].textContent=n[d];c.up.disabled=s===0,c.down.disabled=s===a.length-1,ea(c.form,this._hass,Ts(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:aa(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",fi);var oa=(t,e)=>t===e||JSON.stringify(t)===JSON.stringify(e),gn=t=>!!(t&&typeof t=="object"&&!Array.isArray(t)),bn=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t),Ps=(t,e)=>Object.hasOwn(t??{},e),gi=t=>t==null||t==="",yi={text:{}},xe={entity:{}},js={entity:{multiple:!0}},ae={boolean:{}},bi={ui_action:{}},Ct=(t,e,n=1)=>({number:{mode:"box",...t==null?{}:{min:t},...e==null?{}:{max:e},step:n}}),be=(t,e=!1)=>({choices:t,multiple:e}),W=(t,e,n,i=yi,r={})=>({name:t,fr:e,en:n,selector:i,...r}),xi=[["apparent_temperature","Ressenti","Feels like"],["humidity","Humidité","Humidity"],["pressure","Pression","Pressure"],["wind_speed","Vent","Wind speed"],["wind_gust_speed","Rafales","Wind gusts"],["wind_bearing","Direction du vent","Wind direction"],["precipitation","Précipitations","Precipitation"],["uv_index","Indice UV","UV index"]],Is=new Set(xi.map(([t])=>t));function Kt(t,e,n,i,r){return{id:t,fr:e,en:n,scope:i,fields:r}}var ye=[],Fs=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],Ds=[W("enabled","Afficher cet emplacement","Show this slot",ae,{kind:"slot_enabled"}),W("name","Nom","Name"),W("icon","Icône","Icon",{icon:{}}),W("color","Couleur","Color"),W("primary_entity","Entité principale","Primary entity",xe,{key:"primary",kind:"entity_src"}),W("primary_text","Valeur principale en texte ou modèle","Primary text or template",yi,{key:"primary",kind:"text_src"}),W("primary_unit","Unité principale","Primary unit"),W("primary_precision","Décimales de la valeur principale","Primary decimals",Ct(0,6)),W("secondary_entity","Entité secondaire","Secondary entity",xe,{key:"secondary",kind:"entity_src"}),W("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",yi,{key:"secondary",kind:"text_src"}),W("secondary_unit","Unité secondaire","Secondary unit"),W("secondary_precision","Décimales de la valeur secondaire","Secondary decimals",Ct(0,6)),W("flow_entity","Entité contrôlant les flèches","Entity controlling arrows",xe),W("flow_unit","Unité du flux","Flow unit"),W("invert_flow","Inverser le sens du flux","Reverse flow direction",ae,{fallback:!1}),W("animate","Animer les flèches","Animate arrows",ae,{fallback:!0}),W("tap_action","Appui sur le bloc","Slot tap action",bi),W("primary_tap_action","Appui sur la valeur principale","Primary tap action",bi),W("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",bi)],Os=[["imports","Import depuis le réseau","Grid imports"],["solar","Production solaire","Solar generation"],["discharges","Décharge des batteries","Battery discharge"],["charges","Charge des batteries","Battery charging"],["exports","Injection vers le réseau","Grid exports"]];function Rs(t){switch(t){case"flow":return[Kt("main","","",ye,[W("height","Hauteur à trois rangées (px)","Three-row height (px)",Ct(280,600)),W("deadband","Seuil minimal d’animation","Animation deadband",Ct(0,null,"any"))]),...Fs.map(([e,n],i)=>Kt("slot"+(i+1),i+1+" · "+e,i+1+" · "+n,["slots",String(i+1)],Ds))];case"daily_history":return[Kt("main","","",ye,[W("days","Nombre de jours","Days",Ct(1,366)),W("visible_rows","Lignes visibles","Visible rows",Ct(1,366)),W("positive_only","Valeurs positives uniquement","Positive values only",ae),W("value_label","Titre de la colonne","Value column title"),W("unit","Unité","Unit")])];case"energy_balance":return[Kt("main","","",ye,[...Os.map(([e,n,i])=>W(e,n,i,js)),W("unit","Unité des compteurs","Counter unit"),W("time_zone","Fuseau horaire","Time zone")]),...[["Réseau","Grid"],["Solaire","Solar"],["Batterie","Battery"]].map(([e,n],i)=>Kt("segment"+i,e,n,["segments",i],[W("name","Libellé","Label"),W("color","Couleur","Color")]))];case"weather":return[Kt("main","","",ye,[W("presentation","Présentation météo","Forecast display",be([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),W("forecast_type","Période","Forecast type",be([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),W("count","Nombre de prévisions","Number of forecasts",Ct(1,12)),W("precision","Décimales des prévisions","Forecast decimals",Ct(0,1)),W("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:e=>(e.presentation??"strip")==="strip"}),W("show_clock","Afficher l’heure et la date","Show clock and date",ae,{fallback:!0,when:e=>(e.presentation??"strip")==="strip"}),W("show_current","Conditions actuelles","Current conditions",be([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:e=>(e.presentation??"strip")!=="strip"}),W("show_details","Afficher le détail sélectionné","Show selected forecast detail",ae,{fallback:!0,when:e=>(e.presentation??"strip")!=="strip"})]),Kt("metrics","Mesures actuelles","Current measurements",ye,[W("current_precision","Décimales de la température actuelle","Current temperature decimals",Ct(0,2)),W("metric_mode","Sélection des mesures","Metric selection",be([["auto","Automatique","Automatic"],["list","Liste personnalisée","Custom list"]]),{key:"current_metrics",kind:"metric_mode"}),W("current_metrics","Mesures affichées","Visible measurements",be(xi,!0),{when:e=>Array.isArray(e.current_metrics)})]),...[["temperature","Température","Temperature"],["condition","Conditions météo","Weather condition"],...xi].map(([e,n,i])=>Kt("local"+e,"Source locale · "+n,"Local source · "+i,["local",e],[W("entity","Entité","Entity",xe),W("attribute","Attribut","Attribute"),W("unit","Unité","Unit"),W("scale","Multiplicateur","Multiplier",Ct(null,null,"any")),W("precision","Décimales","Decimal places",Ct(0,2))]))];case"wind_rose":return[Kt("main","","",ye,[W("direction_entity","Autre entité de direction (facultatif)","Override direction entity (optional)",xe),W("speed_entity","Entité de vitesse du vent","Wind speed entity",xe),W("hours","Période initiale","Initial period",be([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24}),W("show_period_buttons","Afficher les boutons de période","Show period buttons",ae,{fallback:!0}),W("direction_offset","Correction de direction (°)","Direction offset (°)",Ct(null,null,"any")),W("calm_threshold","Seuil de calme","Calm threshold",Ct(0,null,"any"),{when:e=>!!e.speed_entity}),W("refresh_interval","Actualisation de l’historique (secondes)","History refresh (seconds)",Ct(60,null)),W("color","Couleur des secteurs","Sector color")])];default:return[]}}function wi(t,e){return e.reduce((n,i)=>n?.[i],t)}function sa(t,e){let n=wi(t,e);return e[0]==="local"&&typeof n=="string"?{entity:n}:n??{}}function la(t,e,n){if(!e.length)return n;let[i,...r]=e,a=la(t?.[i],r,n),o=Array.isArray(t)||typeof i=="number"?[...Array.isArray(t)?t:[]]:{...t};return a===void 0&&!Array.isArray(o)?delete o[i]:o[i]=a,o}function Ws(t,e,n){let i=t[e.key??e.name];switch(e.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return bn(i)?i:void 0;case"text_src":return bn(i)?void 0:i;case"metric_mode":return Array.isArray(i)?"list":"auto";case"numeric_choice":return String(i??e.fallback);default:return i??e.auto??e.fallback}}function ca(t,e){let n={},i=sa(t,e.scope);for(let r of e.fields){if(r.when&&!r.when(t))continue;let a=Ws(i,r,wi(t,e.scope)!=null);a!==void 0&&(n[r.name]=a)}return n}function Bs(t,e,n){let i=wi(t,e.scope),r=ca(t,e),a={...sa(t,e.scope)},o=!1;for(let l of e.fields){if(l.when&&!l.when(t))continue;let c=l.key??l.name,d=n[l.name];if(oa(r[l.name],d)||!Ps(n,l.name)&&(l.fallback!==void 0||l.auto||["metric_mode","tri","slot_enabled"].includes(l.kind)))continue;let u=d;l.kind==="tri"?u=d==="yes"?!0:d==="no"?!1:void 0:l.kind==="metric_mode"?u=d==="list"?[]:void 0:l.kind==="numeric_choice"?u=gi(d)?void 0:Number(d):l.auto&&d===l.auto&&(u=void 0),l.kind==="entity_src"&&!bn(u)&&(u=void 0),!(l.kind==="text_src"&&gi(u)&&bn(a[c]))&&(c==="current_metrics"&&l.name==="current_metrics"&&Array.isArray(d)&&(u=[...d,...(t.current_metrics??[]).filter(f=>!Is.has(f)&&!d.includes(f))]),gi(u)?delete a[c]:a[c]=u,o=!0)}if(!o)return t;e.scope[0]==="local"&&!gn(i)&&Object.keys(a).every(l=>l==="entity")&&(a=a.entity),gn(a)&&!Object.keys(a).length&&(a=void 0);let s=la(t,e.scope,a);return e.scope.length&&gn(s[e.scope[0]])&&!Object.keys(s[e.scope[0]]).length&&delete s[e.scope[0]],oa(t,s)?t:s}var qs=":host { display:block } details { margin:6px 0; border:1px solid var(--divider-color); border-radius:12px; padding:0 12px } summary { min-height:42px; display:list-item; align-content:center; cursor:pointer; font:inherit } ha-form { display:block; margin:4px 0 10px } summary:focus-visible { outline:2px solid var(--primary-color) }";function Vs(t,e){let n=t.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,r,a])=>({value:i,label:e==="fr"?r:a}))}}),{name:t.name,label:t[e],selector:n}}var vi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(e){this._value=e,this.render()}get value(){return this._value}set hass(e){this._hass=e,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let e=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=St(this._value);if(this.layout!==n||this.language!==e){this.layout=n,this.language=e,this.groups=[];let i=document.createElement("style");i.textContent=qs,this.shadowRoot.replaceChildren(i);for(let r of Rs(n))this.addSection(r)}for(let i of this.groups)this.refreshSection(i)}addSection(e){let n=this.shadowRoot,i={sec:e};if(e.id!=="main"){n=document.createElement("details");let r=document.createElement("summary");r.textContent=e[this.language],n.append(r),this.shadowRoot.append(n),n.addEventListener("toggle",()=>this.refreshSection(i)),i.details=n}i.parent=n,this.groups.push(i)}refreshSection(e){let{sec:n,parent:i,details:r}=e;if(r&&(r.hidden=this.layout==="weather"&&(this._value.presentation??"strip")==="strip",r.hidden||!r.open))return;if(!e.form){let c=document.createElement("ha-form");c.computeLabel=d=>d.label,c.addEventListener("value-changed",d=>{if(d.target!==c||(d.stopPropagation(),!gn(d.detail?.value)))return;let u=Bs(this._value,n,d.detail.value);u!==this._value&&(this._value=u,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:u},bubbles:!0,composed:!0})))}),i.append(c),e.form=c}let a=e.form,o=n.fields.filter(c=>!c.when||c.when(this._value)),s=o.map(c=>c.name).join("|");s!==e.schemaKey&&(a.schema=o.map(c=>Vs(c,this.language)),e.schemaKey=s);let l=ca(this._value,n);a.hass=this._hass,Qt(a,l)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",vi);var ee=(t,e)=>t===e||JSON.stringify(t)===JSON.stringify(e),te=t=>t!==null&&typeof t=="object"&&!Array.isArray(t),We=t=>typeof t=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(t),ua=["off","idle","standby","unknown","unavailable"],Hs=[{condition:"state",state_not:ua}];function Si(t){return t?.length?ee(t,Hs)?"active":ee(t,[{condition:"state",state:"on"}])?"on":ee(t,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function Ai(t){return Array.isArray(t.information)?"custom":t.secondary===!1?"none":t.secondary==null?"auto":"custom"}function Ci(t){if(Array.isArray(t.information))return t.information;let e=t.secondary;return e==null||e===!1?[]:[te(e)?e:We(e)?{entity:e}:{text:e}]}function pa(t){return t.illustration!==void 0?"illustration":"image"}function zi(t,e){switch(e){case"alert_badge":return t.alert_manager!==!1&&t.alert_manager?.show_badge!==!1;case"image_url":{let n=t[pa(t)];return te(n)?n.image:n}case"secondary_text":return te(t.secondary)?t.secondary.text:We(t.secondary)?void 0:t.secondary;case"secondary_entity":return We(t.secondary)?t.secondary:t.secondary?.entity;case"path":return t.tap_action?.action==="navigate"?t.tap_action.navigation_path:t.path;case"temperature_entity":case"humidity_entity":return si(t,e);case"show_state":return t.show_state??(fn(t)?!0:void 0);case"room_mode":return t.room_mode??(t.illustration||t.image?"illustrated":"classic");case"variant":return t.variant??(St(t)==="header"?"page":"classic");case"media_layout":return t.media_layout??"classic";case"calendar":return t.calendar??(t.entity?.startsWith("calendar.")?t.entity:void 0);case"presentation":return t.presentation??"carousel";case"mode":return t.mode??"light";case"role":return t.role??"next";case"secondary_attribute":return t.secondary?.attribute;case"activity_information_mode":return Ai(t);case"visibility_preset":return Si(t.visibility);case"square_mode":return t.controls==="measure"?"measure":"default";case"controls":return t.controls===!1?"none":["native",void 0].includes(t.controls)?"auto":t.controls;case"type":case"compact_mode":return t[e]??"default";case"value_style":return t[e]??"text";case"control":return t[e]??"auto";case"format":return t[e]??"state";default:return t[e]}}function Pt(t,e,n){n==null||n===""?delete t[e]:t[e]=n}function Us(t,e,n){if(ee(zi(t,e),n))return t;let i={...t};switch(e){case"calendar":!n&&t.entity?.startsWith("calendar.")&&delete i.entity,Pt(i,e,n);break;case"alert_badge":{n===!0&&t.alert_manager===!1?delete i.alert_manager:i.alert_manager={...te(t.alert_manager)?t.alert_manager:{},show_badge:n};break}case"image_url":{let r=pa(t);te(t[r])?(i[r]={...t[r]},Pt(i[r],"image",n)):Pt(i,r,n);break}case"path":t.tap_action?.action==="navigate"?(i.tap_action={...t.tap_action},Pt(i.tap_action,"navigation_path",n),Object.hasOwn(t,"path")&&Pt(i,"path",n)):Pt(i,"path",n);break;case"secondary_entity":case"secondary_attribute":case"secondary_text":{if(!te(t.secondary)&&e==="secondary_text"&&!We(t.secondary))Pt(i,"secondary",n);else{let r=te(t.secondary)?{...t.secondary}:{};We(t.secondary)?r.entity=t.secondary:t.secondary!=null&&!te(t.secondary)&&(r.text=t.secondary),Pt(r,e.slice(10),n),Object.keys(r).length?i.secondary=r:delete i.secondary}break}case"temperature_entity":case"humidity_entity":{n?i[e]=n:(delete i[e],si(i,e)&&(i[e]=null));break}case"square_mode":Pt(i,"controls",n==="measure"?"measure":void 0);break;case"activity_information_mode":{delete i.secondary,delete i.information,n==="custom"&&(i.information=Ci(t)),n==="none"&&(i.secondary=!1);break}case"visibility_preset":n==="always"?delete i.visibility:n==="active"?i.visibility=[{condition:"state",state_not:[...ua]}]:(n==="on"||n==="playing")&&(i.visibility=[{condition:"state",state:n}]);break;default:Pt(i,e,n)}return i}var ve={...Jr,styles:["CSS personnalisé","Custom CSS"],presentation:["Présentation","Presentation"],entity:["Entité","Entity"],name:["Nom","Name"],icon:["Icône","Icon"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],secondary_attribute:["Attribut secondaire","Secondary attribute"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Bouton dans la tuile","Inline button"],activity_visibility:["Visibilité","Visibility"],activity_information:["Informations","Information"],activity_information_mode:["Informations affichées","Displayed information"],activity_command:["Action du bouton","Button action"],add_information:["Ajouter une information","Add information"],attribute:["Attribut (facultatif)","Attribute (optional)"],prefix:["Préfixe","Prefix"],text:["Texte ou modèle Jinja","Text or Jinja template"],format:["Format","Format"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"]},ma={...Zr,presentation:[["carousel","Carrousel","Carousel"],["chips","Résumé compact","Compact summary"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["humidity","Consigne d’humidité","Target humidity"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"]],value_style:[["text","Texte","Text"],["button","Bouton","Button"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"],["action","Action personnalisée","Custom action"]],activity_information_mode:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["custom","Personnalisées","Custom"]],format:[["state","Valeur","Value"],["time","Heure","Time"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function da(t,e,n){let i=n??ma[t],r;return i?r={select:{mode:"dropdown",options:i.map(([a,o,s])=>({value:a,label:e?s:o}))}}:t==="styles"||t==="text"?r={text:{multiline:!0}}:t==="path"?r={navigation:{}}:t==="calendar"?r={entity:{domain:"calendar"}}:t==="day_entities"?r={entity:{domain:"switch",multiple:!0}}:t==="entity"||t.endsWith("_entity")?r={entity:{}}:t==="room_control_columns"?r={number:{mode:"box",min:1,max:6,step:1}}:["footer_width","footer_bottom_offset","mobile_margin"].includes(t)?r={number:{mode:"box",min:0}}:t==="stations"?r={select:{options:[],custom_value:!0,multiple:!0}}:t==="lights"?r={entity:{domain:"light",multiple:!0}}:["information","scenes","palette"].includes(t)?r={object:{}}:t==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(t)?r={boolean:{}}:t.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:t,label:ve[t][e],selector:r}}var _i=t=>typeof t=="string"?{entity:t}:t||{},Re=["tap_action","hold_action","double_tap_action"],yn;function $s(){return customElements.get("ha-form")?Promise.resolve():(yn||(yn=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{yn=void 0})),yn)}var ki;function Ks(){return customElements.get("ha-card-conditions-editor")?Promise.resolve():(ki??=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"conditional",conditions:[],card:{type:"markdown",content:""}})).constructor.getConfigElement(),!customElements.get("ha-card-conditions-editor"))throw new Error("Conditions editor unavailable")})().finally(()=>{ki=void 0}),ki)}var Ei=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[]}setConfig(e){ee(this._config,e)||(this._draft=void 0),this._config=e,this._render()}set hass(e){let n=(e?.language||e?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=e,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{for(let{form:i}of this._forms)i.hass=e;this._custom?.forEach(({element:i})=>{i.hass=e}),this._conditionEditors?.forEach(({editor:i})=>{i.hass=e})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,$s().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let e=document.createElement("p");e.setAttribute("role","alert"),e.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(e),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(e){ee(this._config,e)||(this._config=e,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0})))}_details(e,n,i){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let a=document.createElement("summary");return a.textContent=n,r.append(a),e.append(r),r}_form(e,n,i,r,a={}){let o=document.createElement("ha-form");o.hass=this._hass,o.schema=n.map(s=>Array.isArray(s)?da(s[0],this._language,s[1]):da(s,this._language)),o.computeLabel=s=>a[s.name]??s.label,o.addEventListener("value-changed",s=>{if(s.stopPropagation(),s.target!==o||!s.detail?.value)return;let l=i(),c=l;for(let{name:d}of o.schema){let u=zi(l,d),f=s.detail.value[d];f===void 0&&(u===void 0||!Object.hasOwn(fe(o),d))||u==null&&(f===""||f===!1)||ee(u,f)||(c=Us(c,d,f))}c!==l&&r(c)}),this._forms.push({form:o,read:i}),e.append(o)}_button(e,n,i,{icon:r,disabled:a}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!a,o.title=n,r){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=r,o.append(s)}else o.textContent=n;o.addEventListener("click",i),e.append(o)}_roomMeasurements(e,n,i,r){let a=o=>ve[o][this._language];for(let o of["temperature_entity","humidity_entity"]){let s=this._details(e,a(o),o);this._form(s,[o],n,i,{[o]:this._language?"Sensor":"Capteur"});let l=[...r].filter(([,c])=>c===o);for(let[c]of l){let d=()=>_i(this._config.sub_buttons[c]),u=d(),f=l.length===1?s:this._details(s,u.name||this._hass.states?.[u.entity]?.attributes.friendly_name||u.entity||a(o),o+c),m=b=>{let g=[...this._config.sub_buttons];g[c]=b,i({...this._config,sub_buttons:g})};this._form(f,["show_state","icon"],d,m),this._form(this._details(f,a("actions"),o+c+"actions"),Re,d,m)}}}_activitySettings(e,n,i,r){let a=d=>ve[d][this._language],o=this._details(e,a("activity_visibility"),n+"visibility");Si(i().visibility)!=="custom"&&this._form(o,["visibility_preset"],i,r);let s=!1,l=async()=>{if(!o.open||s)return;s=!0;try{await Ks()}catch{if(o.isConnected){let u=document.createElement("p");u.textContent=this._language?"The conditions editor is unavailable.":"L’éditeur de conditions est indisponible.",o.append(u)}return}if(!o.isConnected)return;let d=document.createElement("ha-card-conditions-editor");d.addEventListener("value-changed",u=>{if(u.target!==d||!Array.isArray(u.detail?.value))return;u.stopPropagation();let f={...i()};Pt(f,"visibility",u.detail.value.length?u.detail.value:void 0),r(f)}),o.append(d),this._conditionEditors.push({editor:d,read:i}),this._refreshConditions()};o.addEventListener("toggle",l),l();let c=this._details(e,a("activity_information"),n+"information");if(this._form(c,["activity_information_mode"],i,r),Ai(i())==="custom"){let d=()=>Ci(i()),u=f=>{let m={...i(),information:f};delete m.secondary,r(m)};for(let[f,m]of d().entries()){let b=m?.entity||i().entity,g=this._hass.states?.[b]?.attributes.friendly_name||b||a("activity_information"),h=this._details(c,g,n+"information"+f),y=()=>d()[f]||{};this._form(h,["entity","attribute","format","prefix","text"],y,_=>{u(d().map((S,E)=>E===f?_:S))}),this._button(h,a("remove"),()=>u(d().filter((_,S)=>S!==f)),{icon:"mdi:delete-outline"})}this._button(c,a("add_information"),()=>{let f=d().length;u([...d(),i().entity?{entity:i().entity}:{}]);let m=this.shadowRoot.querySelector('details[data-key="'+n+"information"+f+'"]');m&&(m.open=!0)})}i().control==="action"&&this._form(this._details(e,a("activity_command"),n+"command"),["name","icon","tap_action"],()=>i().command||{},d=>r({...i(),command:d}))}_refreshConditions(){for(let{editor:e,read:n}of this._conditionEditors??[]){e.hass=this._hass;let i=n().visibility,r=Array.isArray(i)?i:i?[i]:[];ee(e.conditions,r)||(e.conditions=structuredClone(r))}}_list(e,n,i){let r=n==="items"&&St(this._config)==="navigation",a=n==="items"&&!r,o=this._config[n]||[];if(!Array.isArray(o)||o.some(f=>f?.buttons||f?.group)||!a&&!this._config[n]&&this._config.sub_button)return;let s=f=>ve[f][this._language],l=document.createElement("section"),c=document.createElement("h3");c.textContent=s(r?"links":n),l.append(c),e.append(l);let d=a&&this._draft,u=Array.from({length:o.length+ +!!d},(f,m)=>m).filter(f=>!i.has(f));for(let[f,m]of u.entries()){let b=m>=o.length,g=()=>_i(b?this._draft:this._config[n]?.[m]),h=g(),y=s(r?"newLink":a?"newItem":"newSub"),_=this._details(l,h.name||this._hass.states?.[h.entity]?.attributes.friendly_name||h.entity||y,n+m);_.firstElementChild.dataset.row=String(m),b&&(_.open=!0);let S=p=>{if(a&&!p.entity){b&&(this._draft=p,this._render());return}let N=[...this._config[n]||[]];N[m]=p,b&&(this._draft=void 0),this._emit({...this._config,[n]:N})},E=St(this._config)==="square"?["badge","Badge","Badge"]:["mode_badge","Badge de mode","Mode badge"],L=r?["name","icon",...!h.tap_action||h.tap_action.action==="navigate"?["path"]:[],"entity"]:a?["entity","name","control","icon","image_url"]:["entity","name",["type",[...ma.type,E]],"icon","show_state"];this._form(_,L,g,S),a&&this._activitySettings(_,n+m,g,S),this._form(this._details(_,s("actions"),n+m+"actions"),Re,g,S);let A=document.createElement("div");A.className="tools",_.append(A);let M=p=>{if(b){this._draft=void 0,this._render();return}let N=[...this._config[n]];if(p){let x=u[f+p];[N[m],N[x]]=[N[x],N[m]]}else N.splice(m,1);this._structure=void 0,this._emit({...this._config,[n]:N})};b||(this._button(A,s("up"),()=>M(-1),{icon:"mdi:arrow-up",disabled:f===0}),this._button(A,s("down"),()=>M(1),{icon:"mdi:arrow-down",disabled:f===u.length-1})),this._button(A,s("remove"),()=>M(0),{icon:"mdi:delete-outline"})}this._button(l,s(r?"addLink":a?"addItem":"addSub"),()=>{if(a)this._draft={},this._render();else{let f=[...this._config[n]||[],{}];this._emit({...this._config,[n]:f});let m=this.shadowRoot.querySelector('summary[data-row="'+(f.length-1)+'"]');m&&(m.parentElement.open=!0,m.focus())}},{disabled:!!d})}_component(e,n,i){let r=document.createElement(n),a=i&&"signature_"+i;r.addEventListener("value-changed",o=>{if(o.target!==r)return;if(o.stopPropagation(),!i){this._emit(o.detail.value);return}let s={...this._config};delete s[a],Pt(s,i,o.detail.value),this._emit(s)}),this._custom.push({element:r,option:i,alias:a}),e.append(r)}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let e=this._config,n=St(e),i=n==="activities",r=n==="navigation",a=i||r?"items":"sub_buttons",o=["compact","square"].includes(n),s=n==="irrigation"&&e.role==="zone",l=["weather","wind_rose","flow","energy_balance","daily_history"].includes(n);i||(this._draft=void 0);let c=e[a],d=new Map;if(n==="room"&&Array.isArray(c)&&!c.some(g=>g?.buttons||g?.group))for(let g of Oe(e)){let h=fn(g);h&&d.set(g.index-1,h)}let u=g=>i&&[Si(g?.visibility)==="custom",Ai(g||{}),Ci(g||{}).map(h=>h?.entity),g?.control==="action"],f=JSON.stringify([this._language,n,e.mode,e.role,i&&e.presentation,e.media_layout,e.entity?.startsWith("media_player."),Array.isArray(c)?c.map((g,h)=>[!!(g?.buttons||g?.group),u(g),r&&!!g?.tap_action&&g.tap_action.action!=="navigate",d.get(h)]):typeof c,!!e.sub_button,this._draft&&u(this._draft)]),m=()=>this._config,b=g=>this._emit(g);if(this._structure!==f){this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(L=>L.dataset.key)),this._structure=f,this._forms=[],this._custom=[],this._conditionEditors=[];let g=document.createElement("style");g.textContent=":host{display:block;color:var(--primary-text-color)}ha-form,section,details{display:block;margin-block:8px}details{border:1px solid var(--divider-color);border-radius:12px;padding:8px 12px}summary{cursor:pointer;min-height:32px;line-height:32px}h3{font-size:1rem;font-weight:600;margin:16px 0 4px}.tools{display:flex;gap:4px;justify-content:flex-end}button{min-height:40px;padding:4px 12px;border:0;border-radius:12px;background:var(--secondary-background-color);color:var(--primary-text-color);font:inherit;cursor:pointer}button:disabled{opacity:.42;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color)}button ha-icon{--mdc-icon-size:18px}";let h=document.createElement("div");this.shadowRoot.replaceChildren(g,h);let y=L=>ve[L][this._language],_=["name","icon","alert_badge"];i?this._form(h,["name","presentation","hide_empty","alert_badge"],m,b):r||["flow","energy_balance"].includes(n)?this._form(h,["name","alert_badge"],m,b):s?this._form(h,["entity",..._],m,b,{entity:this._language?"Soil moisture":"Humidité du sol"}):n==="irrigation"&&e.role!=="weekdays"?this._form(h,_,m,b):this._form(h,["entity",..._],m,b);let S=Gr(n,e);if(S.length&&this._form(h,S,m,b),s&&(this._form(this._details(h,this._language?"Measurements and history":"Mesures et historique","zoneData"),ui.zoneData,m,b),this._form(this._details(h,this._language?"Watering and schedule":"Arrosage et programmation","zoneSchedule"),ui.zoneSchedule,m,b)),n==="room"&&this._roomMeasurements(h,m,b,d),l&&this._component(h,"signature-data-editor"),o){let L=n==="square"?["square_mode","auto_height"]:["compact_mode","value_style","controls"];this._form(h,L,m,b);let A=this._details(h,y("appearance"),"appearance");this._form(A,["image_url","color","secondary_entity","secondary_attribute","secondary_text"],m,b),this._form(this._details(h,y("actions"),"actions"),Re,m,b)}!o&&!i&&!r&&!l&&(this._form(this._details(h,y("appearance"),"appearance"),["image_url","color"],m,b),s||this._form(this._details(h,y("actions"),"actions"),Re,m,b)),i&&e.presentation==="chips"&&this._form(this._details(h,y("actions"),"actions"),Re,m,b),!l&&(n==="hue"?e.mode==="animation":n!=="irrigation"||e.role==="weekdays")&&this._list(h,a,d),this._form(this._details(h,y("styles"),"styles"),["styles"],m,b);for(let L of["pin","reactions"]){let A=this._details(h,y(L),L),M=()=>{!A.open||A.children.length>1||(this._component(A,"signature-"+L+"-editor",L),this._refreshCustom())};A.addEventListener("toggle",M),M()}}for(let{form:g,read:h}of this._forms){let y={},_=h();for(let{name:S}of g.schema){let E=zi(_,S);E!==void 0&&(y[S]=E)}Qt(g,y)}this._refreshCustom(),this._refreshConditions();for(let g of this.shadowRoot.querySelectorAll("summary[data-row]")){let h=_i(c?.[Number(g.dataset.row)]||this._draft);g.textContent=h.name||this._hass.states?.[h.entity]?.attributes.friendly_name||h.entity||ve[r?"newLink":i?"newItem":"newSub"][this._language]}}_refreshCustom(){this._custom?.forEach(({element:e,option:n,alias:i})=>{e.hass=this._hass,n&&(e.cardConfig=this._config),e.value=n?this._config[n]??this._config[i]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",Ei);var fa=`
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
`;var xn=new WeakMap,Mi=new WeakMap,ha={action:"none"},ga={action:"more-info"};function we(t,e,n,i){let r=Number(t??e);return Number.isFinite(r)?Math.min(i,Math.max(n,r)):e}function Js(t){return{width:we(t.footer_width,420,120,2400),bottom:we(t.footer_bottom_offset,16,0,500),margin:we(t.mobile_margin,24,0,48),blur:we(t.blur,18,0,32),opacity:we(t.opacity,45,0,100)}}function Zs(t){return t.tap_action!==void 0?t.tap_action?.action==="navigate"?t.tap_action.navigation_path:void 0:t.path}function Gs(t,e){let n=new URL(e),i=o=>o.replace(/\/+$/,"")||"/",r=i(n.pathname),a=-1;for(let[o,s]of t.entries()){let l=Zs(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===r)return o;a<0&&c.split("/")[1]&&c.split("/")[1]===r.split("/")[1]&&(a=o)}return a}function ba(t){return Array.isArray(t)?t.flatMap(e=>typeof e=="string"?[{entity:e}]:!e||typeof e!="object"?[]:Array.isArray(e.group)?ba(e.group).map(n=>({...n,visibility:[...e.visibility||[],...n.visibility||[]]})):[e]):[]}function Ni(t){let n=St(t)==="navigation"?t.items??t.sub_button?.bottom:t.sub_buttons??t.sub_button?.main??t.sub_button,i=t.sub_button_styles||{};return ba(n).map((r,a)=>{let o={...i[r.css_class]??i[a+1],...r},s=o.tap_action??(o.path?{action:"navigate",navigation_path:o.path}:o.entity?ga:ha);return{...o,tap_action:s}})}function Xs(t){let e;for(let n=t;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(e=null),n.localName==="hui-view"&&e===void 0&&(e=n),n.localName==="ha-panel-lovelace")return{panel:n,page:e};return{}}function Li(t){let{page:e,card:n}=t;if(!e)return;let i=0,r=t.floating?n.getBoundingClientRect().height:0;if(r){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=e.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,r+o+12-l)}let a=Mi.get(e);if(!a&&i){let o=v("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",a={spacer:o,bars:new Map},Mi.set(e,a)}if(a){if(i?a.bars.set(t,i):a.bars.delete(t),!a.bars.size){a.spacer.remove(),Mi.delete(e);return}a.spacer.style.blockSize=Math.max(...a.bars.values())+"px",a.spacer.parentElement!==e&&e.append(a.spacer)}}function ya(t){if(!t.visible)return;let e=Gs(t.visible,window.location.href);for(let[n,i]of t.visible.entries()){let r=t.rows[i.index].control;n===e?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")}}function Ys(t){let e=()=>ya(t),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,e);let{panel:i,page:r}=Xs(t.root.host);t.page=r;let a=()=>{if(i){let o=i.getBoundingClientRect();t.card.style.setProperty("--panel-left",o.left+"px"),t.card.style.setProperty("--panel-width",o.width+"px")}Li(t)};t.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,e);r&&window.removeEventListener("resize",a),t.floating=!1,Li(t)},i&&(a(),t.observer=new ResizeObserver(a),t.observer.observe(i),r&&(t.observer.observe(t.card),window.addEventListener("resize",a)))}function Qs(t,e,n){let i=v("style");i.textContent=fa;let r=e==="navigation",a=v("ha-card",r?"structure-nav":"structure-header"),o=v(r?"nav":"div",r?"":n,a),s={root:t,card:a,frame:o,rows:[],rules:new Map,layout:e,variant:n};if(!r){let l=v(n==="section"?"h2":"h1","heading",o);s.heading=v("button","",l),s.headingArt=v("span","glyph",s.heading),s.headingText=v("span","label",s.heading),s.headingAlert=v("span","status",s.heading)}return s.group=v("div","group",o),r&&(s.empty=v("span","empty",o)),t.replaceChildren(i,a),xn.set(t,s),r&&Ys(s),s}function tl(t){let e=v("button","item",t.group),n=v("span","glyph",e),i=v("span","caption",e),r=v("span","status",e);return{control:e,art:n,caption:i,badge:r}}function el(t,e,n){if(!n){e.selector&&(e.selector.el.replaceWith(e.control),e.selector.chevron.remove(),e.selector=void 0,e.control.classList.remove("select-face"),e.control.removeAttribute("slot"),e.control.removeAttribute("tabindex"));return}if(e.selector)return;let i=document.createComment("");e.control.replaceWith(i),e.selector=Dt(t.root.host,e.control),e.selector.el.className="item select-item selector",e.control.classList.add("select-face"),i.replaceWith(e.selector.el)}function xa(t,e,n,i){let r=e.states?.[n],a=i.icon??r?.attributes?.icon,o=i.show_icon!==!1&&!!(a||n);t.hidden=!o,o&&((t._icon!==a||t._entity!==n||!t.firstChild)&&(t._icon=a,t._entity=n,t.replaceChildren(a?nt(a):Mt(e,n,{}))),t.firstChild?.localName==="ha-state-icon"&&(t.firstChild.hass=e,t.firstChild.stateObj=r))}function va(t,e,n,i){let r=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],a=r.length&&at(e,{alert_manager:n},r);t.hidden=!a,!a&&t.firstChild&&t.replaceChildren(),a&&t.replaceChildren(a)}function nl(t,e,n,i,r){let{hass:a,root:o,config:s}=t,l=n.entity,c=a.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&(n.type==="select"||n.select_attribute==="options");el(t,e,d),e.item=n,e.control.dataset.pinIndex=String(r+1);let u=e.selector?.el||e.control;if(u.dataset.classes=n.css_class||"",n.feedback_entity){let h=Date.parse(a.states?.[n.feedback_entity]?.state),y=h+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(e.feedbackTimer);let _=Number.isFinite(h)&&h<=Date.now()&&y>0;u.toggleAttribute("data-feedback",_),_&&(e.feedbackTimer=setTimeout(()=>u.removeAttribute("data-feedback"),y))}else u.removeAttribute("data-feedback");e.selector&&(e.selector.el.dataset.pinIndex=e.control.dataset.pinIndex);let f=n.name??c?.attributes?.friendly_name??"",m=n.show_state||n.show_attribute||n.attribute||d?bt(a,l,n.attribute):"",b=[n.show_name===!0||!i&&n.show_name!==!1&&n.name?f:"",m].filter(Boolean).join(" · ");P(e.caption,b),e.caption.hidden=!b;let g=[f||(i?n.path||n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(e.control.setAttribute("aria-label",g),e.control.title=g,xa(e.art,a,l,n),e.control.classList.toggle("metric",t.variant==="section"&&n.type==="metric"),d&&e.selector.update(a,l,g),!i){Et(e.art,{...n,show_background:!1},a,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(e.art.style.color="");let h=n.color_thresholds?e.art.style.color:$(n.background||n.color,"");u.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:h?`color-mix(in srgb, ${h} 16%, var(--surface))`:"",u.style.opacity=n.opacity==null?"":String(we(n.opacity,1,0,1))}d||(Q(e.control,a,o.host,l,n),e.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),va(e.badge,a,Ee(s.alert_manager,n.alert_manager),l)}function il(t,e){if(t.connection!==t.hass.connection){for(let a of t.rules.values())a.release();t.rules.clear(),t.connection=t.hass.connection}let n=new Map;function i(a,o){if(!a||a.enabled===!1)return;if(!oe(a)){if(Array.isArray(a.conditions))for(let d of a.conditions)i(d,o);return}let s=se(a,o),l=JSON.stringify(s);if(n.set(a,l),t.rules.has(l)||!t.connection?.subscribeMessage)return;let c={active:!0,release(){this.active=!1,this.stop?.()}};t.rules.set(l,c),Promise.resolve(t.connection.subscribeMessage(d=>{!c.active||d.result===c.result||(c.result=d.result,queueMicrotask(()=>{c.active&&t.root.host.isConnected&&wa(t)}))},{type:"subscribe_condition",condition:s})).then(d=>{c.active?c.stop=d:d()}).catch(()=>{})}for(let a of e)if(Array.isArray(a.visibility))for(let o of a.visibility)i(o,a.entity);let r=new Set(n.values());for(let[a,o]of t.rules)r.has(a)||(o.release(),t.rules.delete(a));return n}function wa(t){let{hass:e,config:n,card:i}=t,r=t.layout==="navigation";t.itemsConfig!==n&&(t.items=Ni(n),t.itemsConfig=n);let a=t.items,o=il(t,a),s=[];for(a.forEach((l,c)=>{let d=t.rows[c]??(t.rows[c]=tl(t)),u=_t(e,l.visibility,l.entity,f=>t.rules.get(o.get(f))?.result);u&&nl(t,d,l,r,c),(d.selector?.el||d.control).hidden=!u,u&&s.push({...l,index:c})});t.rows.length>a.length;){let l=t.rows.pop();clearTimeout(l.feedbackTimer),(l.selector?.el||l.control).remove()}if(t.group.hidden=!s.length,t.visible=s,r){t.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(t.root.host.editMode||t.root.host.preview);i.classList.toggle("inline",l),i.hidden=!s.length&&!l,t.empty.hidden=!!s.length,!s.length&&l&&P(t.empty,(e.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let c=Js(n);for(let[u,f]of Object.entries(c))i.style.setProperty("--"+u,u==="opacity"?f+"%":f+"px");let d=!l&&!i.hidden;(t.floating!==d||t.bottom!==c.bottom)&&(t.floating=d,t.bottom=c.bottom,Li(t)),ya(t)}else{let l=n.entity,c=n.name??e.states?.[l]?.attributes?.friendly_name??l??"";P(t.headingText,String(c)),t.heading.setAttribute("aria-label",String(c)),xa(t.headingArt,e,l,n),!n.icon&&n.show_icon!==!0&&t.variant==="page"&&(t.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.icon_opacity_unavailable!=null)&&Et(t.headingArt,{...n,show_background:!1},e,l);let d=n.tap_action??(l?ga:ha);t.heading.disabled=d.action==="none"&&!n.hold_action&&!n.double_tap_action,Q(t.heading,e,t.root.host,l,{...n,tap_action:d}),va(t.headingAlert,e,n.alert_manager,l)}}function _a(t,e,n,i){let r=i==="header"&&e.variant==="section"?"section":"page",a=xn.get(t);(!a||a.layout!==i||a.variant!==r||a.card.parentNode!==t)&&(vn(t),a=Qs(t,i,r)),a.config=e,a.hass=n,wa(a)}var ka=(t,e,n)=>_a(t,e,n,"header"),Sa=(t,e,n)=>_a(t,e,n,"navigation");function vn(t){let e=xn.get(t);if(e){xn.delete(t);for(let n of e.rows)clearTimeout(n.feedbackTimer);e.stopRoutes?.(),e.observer?.disconnect();for(let n of e.rules.values())n.release()}}function R(t,e,n){let i=String(n);t.getAttribute(e)!==i&&t.setAttribute(e,i)}function Z(t,e){let n=String(e);t.textContent!==n&&(t.textContent=n)}function D(t,e,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",t):document.createElement(t);return e&&R(i,"class",e),i}function wn(t,e){let n=D("style");n.textContent=e;let i=D("ha-card");return t.replaceChildren(n,i),i}function _n(t,e,n){let i=new Set(dt(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let r=[...i],a=at(e,n,r);a?(t.badge||(t.badge=D("span","signature-weather-badge"),t.host.append(t.badge)),t.badge.replaceChildren(a)):t.badge&&(t.badge.remove(),t.badge=void 0),vt(t.host,e,n,r)}var Be=t=>t.locale?.language||t.language||globalThis.navigator?.language||"en",rl={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function kn(t,e){let n=t.locale?.number_format,i=n==="system"?void 0:rl[n]??Be(t);return new Intl.NumberFormat(i,{...e,useGrouping:n!=="none"})}var Aa=`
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
`;var Sn=new WeakMap,Ti=t=>t&&!["unknown","unavailable"].includes(t.state);function al(t,e,n,i,r,a=r(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=t.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(e==="hourly"?c.date.getTime()>=o:r(c.date)>=a)).sort((c,d)=>c.date-d.date).slice(0,n),l=s.flatMap(c=>[O(c.temperature),O(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function ol(t){let e=wn(t,Aa),n=D("div","sw-canvas"),i=D("div","sw-clock"),r=D("time"),a=D("span");i.append(r,a),i.hidden=!0;let o=D("div","sw-current"),s=D("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=D("div"),c=D("div","sw-name"),d=D("div","sw-condition");l.append(c,d);let u=D("button","sw-current-temperature");u.type="button";let f=D("span"),m=D("span","sw-current-unit");u.append(f,m),o.append(s,l,u);let b=D("div","sw-current-metrics"),g=D("div","sw-toolbar"),h=D("div","sw-tabs");R(h,"role","group"),g.appendChild(h);let y=D("div","sw-forecast"),_=D("div","sw-status");R(_,"role","status");let S=D("div","sw-message"),E=D("ha-icon"),L=D("span");R(S,"role","status"),R(E,"aria-hidden","true"),S.append(E,L),S.hidden=!0;let A=D("div","sw-detail");R(A,"aria-live","polite");let M=D("span","sw-detail-title");A.appendChild(M),n.append(i,o,b,g,y,_,S,A),e.appendChild(n);let p={host:e,canvas:n,current:o,currentIcon:s,name:c,condition:d,temperature:u,temperatureValue:f,temperatureUnit:m,metrics:b,toolbar:g,tabs:h,forecast:y,status:_,detail:A,detailTitle:M,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};p.moreInfo=(T,k)=>{T.stopPropagation(),k&&ut(p.hass,t.host,k,{action:"more-info"},T.currentTarget)},u.addEventListener("click",T=>p.moreInfo(T,p.temperatureEntity)),p.stopSubscription=()=>{let T=p.subscription;T&&(T.active=!1,T.unsubscribe&&Promise.resolve(T.unsubscribe()).catch(()=>{}),p.subscription=null)},p.dispose=()=>{p.disposed=!0,p.stopSubscription(),p.connection?.removeEventListener?.("ready",p.retryForecast),clearTimeout(p.clockTimer),document.removeEventListener("visibilitychange",p.visibility),e.remove()},p.scheduleClock=()=>{if(clearTimeout(p.clockTimer),p.disposed||document.hidden)return;let T=p.layout==="strip"&&p.options.show_clock!==!1?6e4:36e5;p.clockTimer=setTimeout(()=>{p.render(!0),p.scheduleClock()},T-Date.now()%T+20)},p.visibility=()=>{document.hidden||p.render(!0),p.scheduleClock()},document.addEventListener("visibilitychange",p.visibility),p.retryForecast=()=>{p.phase!=="error"||p.disposed||(p.subscriptionKey=null,p.subscribe(),p.render())},p.subscribe=()=>{p.phase==="error"&&p.weather!==p.failedWeather&&(p.subscriptionKey=null);let T=[p.connection,p.entity,p.period,!!Ti(p.weather),p.types.includes(p.period)];if(p.subscriptionKey&&T.every((z,C)=>z===p.subscriptionKey[C]))return;if(p.stopSubscription(),p.subscriptionKey=T,p.phase=Ti(p.weather)?p.types.includes(p.period)?"loading":"unsupported":"unavailable",p.phase==="unavailable"?p.forecasts={}:p.phase==="unsupported"&&delete p.forecasts[p.period],p.phase!=="loading"||!p.connection?.subscribeMessage){p.phase==="loading"&&(p.phase="unavailable");return}let k=p.subscription={active:!0};p.connection.subscribeMessage(z=>{!k.active||p.disposed||(p.forecasts[p.period]=Array.isArray(z.forecast)?z.forecast:[],p.recordInputs=null,p.phase="ready",p.render(!0))},{type:"weather/subscribe_forecast",forecast_type:p.period,entity_id:p.entity}).then(z=>{k.active?k.unsubscribe=z:Promise.resolve(z()).catch(()=>{})}).catch(()=>{!k.active||p.disposed||(p.forecasts[p.period]=[],p.failedWeather=p.weather,p.phase="error",p.render(!0))})},p.readCurrent=T=>{let k=p.options.local?.[T],z=typeof k=="string"?{entity:k}:k||{},C=k!==void 0?p.hass.states[z.entity]:p.weather,I=Ti(C)?k!==void 0?z.attribute?C.attributes?.[z.attribute]:C.state:T==="condition"?C.state:C.attributes?.[T]:null,q=T==="temperature"||T==="apparent_temperature"?"temperature_unit":T==="wind_speed"||T==="wind_gust_speed"?"wind_speed_unit":T==="precipitation"?"precipitation_unit":T==="pressure"?"pressure_unit":"",X={humidity:"%",uv_index:"",wind_bearing:"°"},G=z.unit??(k!==void 0&&!z.attribute?C?.attributes?.unit_of_measurement:null)??C?.attributes?.[q]??X[T]??p.weather?.attributes?.[q]??"",K=T==="condition"?I==null?null:String(I):T==="wind_bearing"&&O(I)===null&&I!=null&&String(I).trim()?String(I):O(I);return{value:K===null||typeof K=="string"?K:K*(O(z.scale)??1),unit:G,entity:k!==void 0?z.entity:p.entity,precision:z.precision}},p.format=(T,k=0)=>{if(T===null)return"—";k=Math.floor(Math.max(0,Math.min(2,O(k)??0)));let z="number|"+k;return p.formatters.has(z)||p.formatters.set(z,kn(p.hass,{minimumFractionDigits:k,maximumFractionDigits:k})),p.formatters.get(z).format(Object.is(T,-0)?0:T)},p.date=(T,k)=>{let z="date|"+k;return p.formatters.has(z)||p.formatters.set(z,new Intl.DateTimeFormat(k==="key"?"en-CA":p.language,{timeZone:p.timeZone,...k==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:k==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(p.hass.locale?.time_format)?{hourCycle:p.hass.locale.time_format==="12"?"h12":"h23"}:{}}:k==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:k==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),p.formatters.get(z).format(T)},p.conditionName=T=>T?p.hass.localize?.("component.weather.entity_component._.state."+T)||p.labels.conditions[T]||T:p.labels.unavailable;let N={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};p.icon=(T,k)=>{R(T,"icon","mdi:"+(N[k]||"weather-cloudy")),T.style.color=["sunny","partlycloudy","clear-night"].includes(k)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(k)?"var(--sw-rain)":"var(--sw-cloud)"};let x={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return p.render=(T=!1)=>{if(p.disposed)return;let k=Object.values(p.options.local||{}).map(j=>p.hass.states[typeof j=="string"?j:j?.entity]),z=new Date,C=p.layout==="strip"&&p.options.message_entity?p.hass.states[p.options.message_entity]?.state?.trim():"",I=C&&C!=="unknown"&&C!=="unavailable"?C:"",q=[I,p.optionsKey,p.weather,p.language,p.numberFormat,p.timeZone,p.hass.locale?.time_format,p.hass.config?.unit_system?.temperature,p.forecasts[p.period],p.period,p.phase,p.selected,Math.floor(z.getTime()/36e5),...k];if(!T&&p.inputs&&q.length===p.inputs.length&&q.every((j,B)=>j===p.inputs[B]))return;if(p.inputs=q,n.classList.toggle("message-slot",p.layout==="strip"&&!!p.options.message_entity),S.hidden=!I,Z(L,I),I){S.title=I;let B=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(I)?"mdi:cake-variant-outline":"mdi:message-text-outline";E.icon!==B&&(E.icon=B)}i.hidden=p.layout!=="strip"||p.options.show_clock===!1,i.hidden||(Z(r,p.date(z,"hour")),r.dateTime=z.toISOString(),Z(a,p.date(z,"shortdate")));let X=p.layout!=="strip"&&(p.options.show_current??(p.layout==="summary"||Object.keys(p.options.local||{}).length>0));if(p.current.hidden=!X,R(n,"data-layout",p.layout),R(n,"aria-label",p.options.name||p.configName||p.labels.weather),X){let j=p.readCurrent("temperature"),B=p.readCurrent("condition");Z(p.name,p.options.name||p.configName||p.weather?.attributes?.friendly_name||p.labels.weather),Z(p.condition,p.conditionName(B.value)),p.icon(p.currentIcon,B.value),Z(p.temperatureValue,p.format(j.value,j.precision??p.options.current_precision??1)),Z(p.temperatureUnit,j.value===null?"":j.unit),p.temperatureEntity=j.entity,R(p.temperature,"aria-label",p.labels.temperature+" · "+p.temperatureValue.textContent+" "+p.temperatureUnit.textContent)}let G=Array.isArray(p.options.current_metrics)?p.options.current_metrics:Object.keys(p.options.local||{}).filter(j=>x[j]);!G.length&&!Array.isArray(p.options.current_metrics)&&G.push("humidity","wind_speed");let K=new Set(G.filter(j=>x[j])),J=[...K].join("|");Object.entries(p.metricNodes).forEach(([j,B])=>{B.el.hidden=!X||!K.has(j)});for(let j of K){let B=p.metricNodes[j];if(!B){let Y=D("button","sw-metric");Y.type="button";let st=D("ha-icon");R(st,"icon","mdi:"+x[j]),R(st,"aria-hidden","true");let At=D("span");Y.append(st,At),p.metrics.appendChild(Y),B=p.metricNodes[j]={el:Y,value:At},Y.addEventListener("click",Lt=>p.moreInfo(Lt,B.entity))}let U=p.readCurrent(j);B.el.hidden=!X||p.options.local?.[j]===void 0&&U.value===null,B.entity=U.entity,Z(B.value,typeof U.value=="string"?U.value:p.format(U.value,U.precision??(j==="precipitation"?1:0))+(U.value===null||!U.unit?"":" "+U.unit)),R(B.el,"aria-label",p.labels[j]+" · "+B.value.textContent),R(B.el,"title",p.labels[j]),p.metricOrder!==J&&p.metrics.appendChild(B.el)}p.metricOrder=J,p.metrics.hidden=!X||!Object.values(p.metricNodes).some(j=>!j.el.hidden);for(let[j,B]of Object.entries(p.tabNodes))B.hidden=p.layout!=="summary"||!p.types.includes(j);for(let j of p.types){if(!p.tabNodes[j]){let U=D("button","sw-tab");U.type="button",p.tabs.appendChild(U),p.tabNodes[j]=U,U.addEventListener("click",Y=>{Y.stopPropagation(),p.period!==j&&(p.period=j,p.selected=0,p.selectedDate=null,p.subscribe(),p.render(!0))})}let B=p.tabNodes[j];Z(B,p.labels[j]),R(B,"aria-pressed",p.period===j),B.hidden=p.layout!=="summary"}p.tabs.hidden=p.layout!=="summary"||p.types.length<2,p.toolbar.hidden=p.tabs.hidden,R(p.tabs,"aria-label",p.labels.forecast);let ot=p.weather?.attributes?.temperature_unit||p.hass.config?.unit_system?.temperature||"",zt=p.date(z,"key"),it=I?Math.min(p.count,2):p.count,lt=[p.forecasts[p.period],p.period,p.timeZone,it,Math.floor(z.getTime()/36e5),["loading","ready"].includes(p.phase)];if(!p.recordInputs||lt.some((j,B)=>j!==p.recordInputs[B])){let j=lt[5]?p.forecasts[p.period]||[]:[];p.recordCache=al(j,p.period,it,z,B=>p.date(B,"key"),zt),p.recordInputs=lt}let{records:ct,minimum:et,maximum:ht}=p.recordCache;if(p.selectedDate){let j=ct.findIndex(B=>B.datetime===p.selectedDate);p.selected=j<0?0:j}p.selected=Math.min(p.selected,Math.max(0,ct.length-1)),p.selectedDate=ct[p.selected]?.datetime||null,p.records=ct;let Bt=ht-et;if(ct.forEach((j,B)=>{let U=p.entries[B];if(!U){let w=D("button","sw-entry");w.type="button";let F=D("span","sw-entry-label"),H=D("ha-icon","sw-entry-icon");R(H,"aria-hidden","true");let V=D("span","sw-high"),rt=D("span","sw-low"),gt=D("span","sw-range"),jt=D("span","sw-range-fill"),Jt=D("span","sw-range-point");R(gt,"aria-hidden","true"),gt.append(jt,Jt),w.append(F,H,V,rt,gt),p.forecast.appendChild(w),U=p.entries[B]={el:w,label:F,icon:H,high:V,low:rt,range:gt,fill:jt,point:Jt},w.addEventListener("click",wt=>{wt.stopPropagation(),p.selected=B,p.selectedDate=p.records[B]?.datetime,p.render(!0),p.layout==="strip"&&p.moreInfo(wt,p.entity)})}let Y=O(j.temperature),st=O(j.templow),At=p.date(j.date,"key")===zt?p.labels.today:p.date(j.date,"day"),Lt=p.period==="hourly"?p.date(j.date,"hour"):At+(p.period==="twice_daily"?`
`+(j.is_daytime===!1?p.labels.night:p.labels.day):"");Z(U.label,Lt),p.icon(U.icon,j.condition),Z(U.high,p.format(Y,p.precision)+(Y===null?"":"°")),Z(U.low,p.period==="hourly"?"":p.format(st,p.precision)+(st===null?"":"°")),U.low.hidden=p.period==="hourly"&&p.layout!=="ranges",U.el.hidden=!1;let qt=Y!==null&&st!==null&&Y!==st;U.fill.hidden=!qt,U.point.hidden=qt||Y===null,U.fill.style.left=(Math.min(Y??0,st??0)-et)/Bt*100+"%",U.fill.style.width=Math.abs((Y??0)-(st??0))/Bt*100+"%",U.point.style.left=((Y??0)-et)/Bt*100+"%",R(U.el,"aria-pressed",B===p.selected),R(U.el,"aria-label",p.date(j.date,"full")+(p.period==="hourly"?" "+p.date(j.date,"hour"):p.period==="twice_daily"?" "+(j.is_daytime===!1?p.labels.night:p.labels.day):"")+" · "+p.conditionName(j.condition)+" · "+p.labels.maximum+" "+U.high.textContent+(p.period==="hourly"?"":" · "+p.labels.minimum+" "+U.low.textContent)+" "+ot)}),p.entries.slice(ct.length).forEach(j=>{j.el.hidden=!0}),p.forecast.hidden=!ct.length,p.status.hidden=!!ct.length,Z(p.status,p.labels[p.phase]||p.labels.empty),p.detail.hidden=p.layout==="strip"||p.options.show_details===!1||!ct.length,ct.length){let j=ct[p.selected];Z(p.detailTitle,(p.period==="hourly"?p.date(j.date,"hour"):p.date(j.date,"full"))+(p.period==="twice_daily"?" · "+(j.is_daytime===!1?p.labels.night:p.labels.day):"")+" · "+p.conditionName(j.condition));let B={precipitation_probability:{icon:"water-outline",unit:"%",name:p.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:p.weather?.attributes?.precipitation_unit||"",name:p.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:p.weather?.attributes?.wind_speed_unit||"",name:p.labels.wind_speed}};for(let[U,Y]of Object.entries(B)){let st=p.detailNodes[U];if(!st){let Lt=D("span","sw-detail-metric"),qt=D("ha-icon"),w=D("span");R(qt,"icon","mdi:"+Y.icon),R(qt,"aria-hidden","true"),Lt.append(qt,w),A.appendChild(Lt),st=p.detailNodes[U]={el:Lt,value:w}}let At=O(j[U]);st.el.hidden=At===null,Z(st.value,p.format(At,Y.precision)+(At===null||!Y.unit?"":" "+Y.unit)),R(st.el,"aria-label",Y.name+" · "+st.value.textContent),R(st.el,"title",Y.name)}}},p}function Ca(t){Sn.get(t)?.dispose(),Sn.delete(t)}function za(t,e,n){let i=Sn.get(t),r=!i;i||(i=ol(t),Sn.set(t,i));let a=i.layout,o=i.options?.show_clock;i.hass=n,i.options=e,i.configName=e.name,i.layout=["strip","ribbon","ranges","summary"].includes(e.presentation)?e.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,O(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,O(i.options.precision)??0)));let s=Be(n),l=n.locale?.number_format,c=n.config?.time_zone||"UTC",d=[s,l,c,n.locale?.time_format].join("|");i.formatKey!==d&&(i.formatters.clear(),i.formatKey=d),i.language=s,i.numberFormat=l,i.timeZone=c;let u=s.toLowerCase().startsWith("fr");(!i.labels||i.french!==u)&&(i.french=u,i.labels=u?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let f=i.options.entity||e.entity,m=n.connection;(i.entity!==f||i.connection!==m)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=f,i.connection=m,i.period=null,m?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[f];let b=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,g])=>b&g).map(([g])=>g),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=e,i.subscribe(),i.render(),_n(i,n,e),(r||a!==i.layout||o!==e.show_clock)&&i.scheduleClock()}var Ea=`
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

`;var An=new WeakMap;function sl(t,e){let n=O(t);if(n===null&&typeof t=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(t.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+e)%360+360)%360}function Ma(t,e){if(!Array.isArray(t))return[];let n=[],i=!0;for(let r of t){let a=O(r.lu??r.lc),o=a===null?Date.parse(r.last_updated||r.last_changed):a*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:e(r.s??r.state)}))}return i?n:n.sort((r,a)=>r.time-a.time)}function ll(t,e,n,{directionEntity:i,speedEntity:r,offset:a=0,speedFactor:o=null,calmThreshold:s=0}){let l=Ma(t?.[i],A=>sl(A,a)),c=r?Ma(t?.[r],O):[],d=Array(16).fill(0),u=Array.from({length:16},()=>Array(4).fill(0)),f=Array(16).fill(0),m=Array(16).fill(null),b=0,g=0,h=e,y=null,_=null,S=0,E=0;for(;h<n;){for(;b<l.length&&l[b].time<=h;)y=l[b++].value;for(;g<c.length&&c[g].time<=h;)_=c[g++].value;let A=Math.min(n,l[b]?.time??n,c[g]?.time??n),M=A-h;if(!r||_!==null&&_>=0){if(r&&_<=s)S+=M;else if(y!==null){let p=Math.round(y/22.5)%16;if(d[p]+=M,E+=M,r&&M>0&&(f[p]+=_*M,m[p]=Math.max(m[p]??_,_),o!==null)){let N=_*o;u[p][N<5?0:N<10?1:N<20?2:3]+=M}}}h=A}let L=E?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:u,speedTotals:f,speedMaxima:m,wind:E,calm:S,covered:E+S,dominant:L,start:e,end:n}}function cl(t){let e=wn(t,Ea),n=D("div","swr-card"),i=D("div","swr-toolbar"),r=D("div","swr-tabs");R(r,"role","group"),i.append(r);let a=D("div","swr-chart"),o=D("svg","swr-svg",!0);R(o,"viewBox","0 0 320 320"),R(o,"role","group");for(let k of[39,79,118]){let z=D("circle","swr-grid",!0);R(z,"cx",160),R(z,"cy",160),R(z,"r",k),o.append(z)}let s=D("path","swr-grid",!0);R(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(k,z)=>{let C=D("path","swr-band swr-band-"+z,!0);return R(C,"aria-hidden",!0),o.append(C),C})),c=Array.from({length:16},()=>{let k=D("path","swr-sector",!0);return R(k,"role","button"),o.append(k),k}),d=[[160,22],[298,160],[160,298],[22,160]].map(([k,z])=>{let C=D("text","swr-cardinal",!0);return R(C,"x",k),R(C,"y",z),o.append(C),C}),u=D("div","swr-tooltip");R(u,"role","status"),u.hidden=!0,a.append(o,u);let f=D("div","swr-legend");R(f,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((k,z)=>{let C=D("div","swr-legend-item"),I=D("span","swr-swatch swr-band-"+z),q=D("span");return R(I,"aria-hidden",!0),Z(q,k),C.append(I,q),f.append(C),q}),b=D("div","swr-legend-unit");Z(b,"km/h"),f.append(b);let g=D("div","swr-status");R(g,"role","status");let h=D("div","swr-footer"),y=D("div"),_=D("div","swr-frequency"),S=D("div","swr-calm"),E=D("div","swr-label"),L=D("div","swr-value");y.append(E,L);let A=D("div","swr-label"),M=D("div","swr-value");_.append(A,M);let p=D("div","swr-label"),N=D("div","swr-value");S.append(p,N),h.append(y,_,S),n.append(i,a,f,g,h),e.append(n);let x={host:e,canvas:n,toolbar:i,tabs:r,chart:a,svg:o,sectors:c,bands:l,cardinals:d,tooltip:u,legend:f,legendLabels:m,status:g,footer:h,dominantLabel:E,dominantValue:L,frequencyLabel:A,frequencyValue:M,calm:S,calmLabel:p,calmValue:N,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};x.clearTimer=()=>{clearTimeout(x.timer),x.timer=null},x.active=()=>!x.disposed&&e.isConnected&&!document.hidden&&e.getClientRects().length>0;let T=x.active();return x.resize=new ResizeObserver(()=>{let k=x.active();T!==k&&(T=k,k?x.load():x.clearTimer())}),x.resize.observe(e),x.schedule=()=>{if(x.clearTimer(),x.active()&&x.directionEntity&&typeof x.hass.callWS=="function"){let k=x.cache.get(x.period),z=x.retryAt||(k?.loadedAt||Date.now())+x.refresh*1e3,C=x.inFlight?x.refresh*1e3:Math.max(1e3,z-Date.now());x.timer=setTimeout(()=>{x.active()&&x.load()},C)}},x.dispose=()=>{x.disposed=!0,x.generation++,x.clearTimer(),x.cache.clear(),x.resize.disconnect(),x.connection?.removeEventListener?.("ready",x.retryHistory),document.removeEventListener("visibilitychange",x.visibility),e.remove()},x.retryHistory=()=>{x.phase!=="error"||x.disposed||(x.retryAt=0,x.load())},x.visibility=()=>{document.hidden?x.clearTimer():x.active()&&x.load()},document.addEventListener("visibilitychange",x.visibility),n.addEventListener("click",k=>{k.stopPropagation()}),a.addEventListener("click",k=>{c.includes(k.target)||(x.selected=null,x.hovered=null,x.render())}),c.forEach((k,z)=>{let C=()=>{x.hovered=null,x.selected=x.selected===z?null:z,x.render()};k.addEventListener("pointerenter",I=>{I.pointerType!=="touch"&&(x.hovered=z,x.render())}),k.addEventListener("pointerleave",()=>{x.hovered=null,x.render()}),k.addEventListener("click",I=>{I.stopPropagation(),C()}),k.addEventListener("keydown",I=>{I.key==="Enter"||I.key===" "?(I.preventDefault(),I.stopPropagation(),C()):I.key==="Escape"&&(x.selected=null,x.hovered=null,x.render())})}),x.load=async()=>{if(x.clearTimer(),!x.active())return;if(!x.directionEntity||typeof x.hass.callWS!="function"){x.phase="configuration",x.render();return}let k=x.period,z=x.cache.get(k);if(z&&Date.now()-z.loadedAt<x.refresh*1e3){x.phase="ready",x.render(),x.schedule();return}if(x.retryAt>Date.now()){x.render(),x.schedule();return}if(x.inFlight){x.schedule();return}let C=++x.generation,I=Date.now(),q=I-k*36e5;x.inFlight=!0,x.phase=z?"ready":"loading",x.render();try{let X=await x.hass.callWS({type:"history/history_during_period",start_time:new Date(q).toISOString(),end_time:new Date(I).toISOString(),entity_ids:[...new Set([x.directionEntity,x.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(x.disposed||C!==x.generation)return;x.cache.set(k,{data:ll(X,q,I,x),loadedAt:Date.now()}),x.retryAt=0,x.phase="ready"}catch{if(x.disposed||C!==x.generation)return;x.phase="error",x.retryAt=Date.now()+x.refresh*1e3}finally{!x.disposed&&C===x.generation&&(x.inFlight=!1,x.render(),x.schedule())}},x.format=k=>x.number.format(k),x.duration=(k,z=!1)=>{let C=Math.round(k/6e4);return C<60?x.format(C)+" min":x.format(Math.floor(C/60))+" h"+(C%60?" "+(z?x.format(C%60).padStart(2,x.format(0)):x.format(C%60)+" min"):"")},x.sectorPath=(k,z,C=6)=>{let I=(G,K)=>{let J=(K-90)*Math.PI/180;return[160+G*Math.cos(J),160+G*Math.sin(J)].map(ot=>ot.toFixed(2)).join(" ")},q=k*22.5-9.5,X=k*22.5+9.5;return"M "+I(C,q)+" L "+I(z,q)+" A "+z.toFixed(2)+" "+z.toFixed(2)+" 0 0 1 "+I(z,X)+" L "+I(C,X)+" A "+C.toFixed(2)+" "+C.toFixed(2)+" 0 0 0 "+I(C,q)+" Z"},x.render=()=>{if(x.disposed)return;let k=[x.phase,x.period,x.cache.get(x.period)?.loadedAt,x.selected,x.hovered,x.formatKey,x.inFlight,x.showPeriodButtons].join("|");if(x.renderKey===k)return;x.renderKey=k,i.hidden=!x.showPeriodButtons,Z(E,x.labels.dominant),Z(A,x.labels.frequency),Z(p,x.labels.calmShort),S.hidden=!x.speedEntity,R(h,"data-has-calm",!!x.speedEntity),R(r,"aria-label",x.labels.period),R(o,"aria-label",x.labels.rose),[1,24,168].forEach((G,K)=>{let J=x.tabNodes[K];J||(J=D("button","swr-tab"),J.type="button",r.append(J),x.tabNodes[K]=J,J.addEventListener("click",ot=>{ot.stopPropagation(),x.period!==G&&(x.period=G,x.selected=null,x.hovered=null,x.generation++,x.inFlight=!1,x.retryAt=0,x.load())})),Z(J,x.labels.tabs[K]),R(J,"aria-pressed",x.period===G)}),d.forEach((G,K)=>Z(G,x.labels.cardinals[K]));let z=x.cache.get(x.period),C=z?.data,I=x.phase==="ready"&&C?.wind>0;a.hidden=!I,g.hidden=I,u.hidden=!0;let q=I&&x.speedEntity&&x.speedFactor!==null;if(f.hidden=!q,R(o,"data-speed-bands",!!q),R(f,"aria-label",x.labels.speedBands),R(n,"aria-busy",!!x.inFlight),Z(g,x.phase==="ready"?C?.calm>0?x.labels.calm:x.labels.empty:x.labels[x.phase]||x.labels.loading),Z(L,I?x.labels.directions[C.dominant]:x.phase==="ready"&&C?.calm>0?x.labels.calmShort:"—"),Z(M,I?x.format(C.bins[C.dominant]/C.wind*100)+" %":"—"),Z(N,x.speedEntity&&x.phase==="ready"&&C?.covered>0?x.duration(C.calm,!0):"—"),R(h,"title",C&&x.phase==="ready"?x.labels.coverage+" "+x.duration(C.covered)+" / "+x.duration(C.end-C.start)+(x.speedEntity?" · "+x.labels.calmShort+" "+(C.covered>0?x.duration(C.calm):"—"):""):""),R(h,"aria-description",h.getAttribute("title")),!I)return;let X=x.formatKey+"|"+x.speedUnit+"|"+!!q;if(x.chartData!==C||x.chartKey!==X){x.chartData=C,x.chartKey=X;let G=Math.max(...C.bins);x.sectorDetails=c.map((K,J)=>{let ot=C.bins[J],zt=ot/C.wind*100,it=x.labels.directions[J]+" · "+x.format(zt)+" %",lt=x.speedEntity&&ot?`
`+x.labels.mean+" : "+x.format(C.speedTotals[J]/ot)+(x.speedUnit?" "+x.speedUnit:"")+`
`+x.labels.maximum+" : "+x.format(C.speedMaxima[J])+(x.speedUnit?" "+x.speedUnit:""):"",ct=it+" · "+x.duration(ot)+lt,et=0,ht=Bt=>Math.sqrt(36+13888*Bt/G);return l[J].forEach((Bt,j)=>{let B=q?C.speedBins[J][j]:0;R(Bt,"d",B?x.sectorPath(J,ht(et+B),ht(et)):""),et+=B}),R(K,"d",ot?x.sectorPath(J,Math.sqrt(36+13888*ot/G)):""),R(K,"tabindex",ot?0:-1),R(K,"aria-hidden",!ot),R(K,"aria-label",ct),lt?it+`
`+x.labels.duration+" : "+x.duration(ot)+lt:ct})}c.forEach((G,K)=>{R(G,"aria-pressed",x.selected===K),(x.hovered??x.selected)===K&&C.bins[K]&&(Z(u,x.sectorDetails[K]),u.hidden=!1)})},x}function La(t){An.get(t)?.dispose(),An.delete(t)}function Na(t,e,n){let i=An.get(t);i||(i=cl(t),An.set(t,i)),i.hass=n;let r=e,a=r.direction_entity||e.entity,o=r.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=O(r.direction_offset)??0,d=Math.max(0,O(r.calm_threshold)??0),u=Math.max(60,O(r.refresh_interval)??300),f=[1,24,168].includes(Number(r.hours))?Number(r.hours):24,m=r.show_period_buttons!==!1,b=[a,o,s,c,d].join("|"),g=i.connection!==n.connection;g&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==b||g)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=b,i.connection=n.connection,i.loadKey=null),i.directionEntity=a,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.offset=c,i.calmThreshold=d,i.refresh=u,(!i.period||i.defaultPeriod!==f||!m&&i.period!==f)&&(i.period=f,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=f,i.showPeriodButtons=m;let h=Be(n),y=h.toLowerCase().startsWith("fr"),_=n.locale?.number_format,S=h+"|"+_;i.formatKey!==S&&(i.number=kn(n,{maximumFractionDigits:1}),i.formatKey=S),(!i.labels||i.french!==y)&&(i.french=y,i.labels=y?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"});let E=r.color;if(i.colorInput!==E){i.colorInput=E;let A=$(E,null);A?i.canvas.style.setProperty("--swr-accent",A):i.canvas.style.removeProperty("--swr-accent")}let L=b+"|"+f+"|"+u;i.active()?i.loadKey!==L||!i.timer&&!i.inFlight?(i.loadKey=L,i.load()):i.render():i.clearTimer(),_n(i,n,e)}var dl={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},qe=new Map,Ve=(t,e,n)=>Math.min(n,Math.max(e,t));function He(t,e,n){let i=Math.floor(Ve(O(n)??0,0,6)),r=t.locale?.number_format,a=r==="system"?void 0:dl[r]??t.locale?.language??t.language,o=JSON.stringify([a,r,i]);return qe.has(o)||(qe.size>=48&&qe.clear(),qe.set(o,new Intl.NumberFormat(a,{useGrouping:r!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),qe.get(o).format(Object.is(e,-0)?0:e)}var Ta=`:host {display:block; min-width:0}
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
`,Pa=`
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
`;var Cn=[1,2,3,4,5,6];function tt(t,e,n){let i=String(n);t.getAttribute(e)!==i&&t.setAttribute(e,i)}function Ue(t,e){t.textContent!==e&&(t.textContent=e)}function pt(t,e,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",t):document.createElement(t);return e&&tt(i,"class",e),i}function ja(t){let e=pt("style");e.textContent=Ta;let n=pt("ha-card"),i=pt("div","sf-canvas");tt(i,"role","group");let r=pt("svg","sf-wires",!0);tt(r,"aria-hidden",!0),i.append(r),n.append(i),t.replaceChildren(e,n);let a={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o=u=>{u.key==="Tab"&&tt(i,"data-sf-keyboard","")},s=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",o,!0),document.addEventListener("pointerdown",s,!0),a.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let l=typeof IntersectionObserver!="function",c=u=>{let f=(u.animation?.currentTime??0)%1e3/1e3;return u.motionDirection<0?1-f:f},d=(u,f)=>{u.animation.currentTime=Math.min((u.motionDirection<0?1-f:f)*1e3,999.9999)};a.updateMotion=u=>{if(!u.direction||u.hidden||!u.length||!u.speed){u.particles.forEach(y=>{tt(y.flow,"display","none"),a.motionPreference?.matches?(y.animation?.cancel(),y.animation=null):y.animation&&y.animation.playState!=="paused"&&y.animation.pause()});return}if(!a.motionPreference?.matches&&(!l||document.hidden)){for(let{animation:y}of u.particles)y&&y.playState!=="paused"&&y.pause();return}let f=Math.min(u.demand,Math.max(1,Math.floor(u.length/14))),m=u.count!==f||u.spacedLength!==u.length,b=u.particles[0]?.animation?c(u.particles[0]):0;for(;u.particles.length<f;){let y=pt("g","sf-flow",!0),_=pt("path","sf-arrow",!0);tt(_,"d","M-3 -3 L0 0 L-3 3"),y.appendChild(_),y.style.setProperty("offset-path",u.motion),u.group.appendChild(y),u.particles.push({flow:y})}let g=u.direction<0?"reverse":"normal",h=u.speed/u.length;u.particles.forEach((y,_)=>{if(tt(y.flow,"display",_<f?"inline":"none"),a.motionPreference?.matches){y.animation?.cancel(),y.animation=null;let E=(_+.5)/f*100+"%";y.flow.style.getPropertyValue("offset-distance")!==E&&y.flow.style.setProperty("offset-distance",E);return}if(_>=f){y.animation&&y.animation.playState!=="paused"&&y.animation.pause();return}y.flow.style.getPropertyValue("offset-distance")!=="0%"&&y.flow.style.setProperty("offset-distance","0%");let S=m||!y.animation?(b+_/f)%1:c(y);y.animation?(y.motionDirection!==u.direction||m)&&(y.motionDirection!==u.direction&&y.animation.effect.updateTiming({direction:g}),y.motionDirection=u.direction,d(y,S)):(y.animation=y.flow.animate([{offsetDistance:"0%"},{offsetDistance:"100%"}],{duration:1e3,iterations:1/0,easing:"linear",direction:g}),y.motionDirection=u.direction,y.rate=null,d(y,S)),y.rate!==h&&(y.animation.updatePlaybackRate(h),y.rate=h),y.animation.playState==="paused"&&y.animation.play()}),u.count=f,u.spacedLength=u.length},a.motionChanged=()=>Object.values(a.edges).forEach(a.updateMotion),a.motionPreference?.addEventListener("change",a.motionChanged),a.fitValues=u=>{typeof requestAnimationFrame=="function"&&((u===void 0?Cn:[u]).forEach(f=>a.fitTargets.add(f)),a.fitFrame===void 0&&(a.fitFrame=requestAnimationFrame(()=>{delete a.fitFrame;let f=[...a.fitTargets].filter(g=>!a.nodes[g].el.hidden),m=f.map(g=>a.nodes[g]);a.fitTargets.clear(),m.forEach(g=>{g.number.style.fontSize=""});let b=m.map(g=>{let h=g.number.getBoundingClientRect().width,y=g.value.parentElement.getBoundingClientRect().width-g.unit.getBoundingClientRect().width-2;return h>y&&y>0?parseFloat(getComputedStyle(g.value).fontSize)*y/h:null});m.forEach((g,h)=>{b[h]!==null&&(g.number.style.fontSize=b[h]+"px")}),a.updateLeftConnections(f)})))},a.updateLeftConnections=(u=[1,2,3])=>{if(!a.center)return;let f=u.filter(y=>[1,2,3].includes(y)&&!a.edges[y].hidden&&(y===2||i.classList.contains("sf-narrow")));if(!f.length)return;let{x:m,y:b}=a.center,g=i.getBoundingClientRect().left;f.map(y=>{let _=a.nodes[y],S=y===2?b:a.center[y],E=(_.unit.textContent?_.unit:_.number).getBoundingClientRect().right,L=Math.min(m-10,E-g+12);return[y,y===2?[[L,b],[m,b]]:[[L,S],[m,S],[m,b]]]}).forEach(([y,_])=>a.route(y,_))},a.draw=()=>{let u=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",u);let f=i.getBoundingClientRect();if(!f.width||!f.height)return;let m=f.width-(u?8:0);i.classList.toggle("sf-narrow",m<460),i.classList.toggle("sf-small",m<352);let b=A=>{let M=a.nodes[A].el.getBoundingClientRect();return{left:M.left-f.left,right:M.right-f.left,top:M.top-f.top,bottom:M.bottom-f.top,cx:(M.left+M.right)/2-f.left,cy:(M.top+M.bottom)/2-f.top}},g=b(1),h=b(3),y=b(5),_=f.width/2,S=f.height*a.middlePosition/100;a.center={x:_,y:S,1:g.cy,3:h.cy},tt(r,"viewBox","0 0 "+f.width+" "+f.height);let E=a.route=(A,M)=>{let p=a.edges[A],N=M.map((C,I)=>(I?"L":"M")+C.join(" ")).join(" ");if(p.line.getAttribute("d")===N)return;let x=p.length&&p.points?.length===M.length&&p.points.slice(1).every((C,I)=>C[0]===M[I+1][0]&&C[1]===M[I+1][1]),T=p.particles[0],k=x&&T?.animation?(1-c(T))*p.length:null;tt(p.line,"d",N);let z='path("'+N+'")';p.motion=z,p.particles.forEach(C=>C.flow.style.setProperty("offset-path",z)),p.length=M.slice(1).reduce((C,I,q)=>C+Math.hypot(I[0]-M[q][0],I[1]-M[q][1]),0),p.points=M,p.start=M[0][0],k!==null&&p.length&&d(T,Math.max(0,Math.min(1,1-k/p.length))),a.updateMotion(p)},L=i.classList.contains("sf-narrow");!a.edges[1].hidden&&!L&&E(1,[[_,g.bottom],[_,S]]),a.updateLeftConnections(),a.edges[5].hidden||E(5,[[_,S],[y.left,S]]),!a.edges[3].hidden&&!L&&E(3,[[_,h.top],[_,S]]);for(let A of[4,6]){if(a.edges[A].hidden)continue;let M=b(A);if(A===4){let p=a.nodes[A],N=Math.max(0,p.label.getBoundingClientRect().top-f.top-M.top),x=Math.max(p.number.getBoundingClientRect().bottom,p.unit.textContent.trim()?p.unit.getBoundingClientRect().bottom:-1/0,p.secondary.textContent.trim()?p.secondary.getBoundingClientRect().bottom:-1/0)-f.top,T=Math.max(0,M.bottom-x-N);E(A,[[M.cx,M.bottom-T],[M.cx,y.top-T]])}else E(A,[[M.cx,M.top],[M.cx,y.bottom]])}a.fitValues(),tt(a.junction,"cx",_),tt(a.junction,"cy",S)};for(let u of Cn){let f=pt("div","sf-node sf-slot-"+u),m=pt("span","sf-icon"),b=pt("ha-icon");b.setAttribute("aria-hidden","true"),m.appendChild(b),m.appendChild(pt("ha-ripple"));let g=pt("span","sf-content"),h=pt("span","sf-label"),y=pt("span","sf-value"),_=pt("span"),S=pt("span","sf-unit");y.append(_,S);let E=pt("span","sf-secondary");for(let M of[f,y,E])M.dataset.pinIndex=String(u);g.append(h,y,E),f.append(m,g),i.appendChild(f),a.nodes[u]={el:f,icon:b,label:h,value:y,number:_,unit:S,secondary:E,iconBox:m};let L=pt("path","sf-line",!0),A=pt("g","sf-edge",!0);A.appendChild(L),r.appendChild(A),a.edges[u]={group:A,line:L,particles:[]}}return a.junction=pt("circle","sf-junction",!0),tt(a.junction,"r",3),r.appendChild(a.junction),typeof ResizeObserver=="function"&&(a.observer=new ResizeObserver(a.draw),a.observer.observe(i)),typeof IntersectionObserver=="function"&&(a.visibilityObserver=new IntersectionObserver(u=>{let{intersectionRect:f}=u.at(-1),m=f.width>0&&f.height>0;l!==m&&(l=m,a.motionChanged())},{threshold:Number.EPSILON}),a.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",a.motionChanged),a.dispose=()=>{a.observer?.disconnect(),a.visibilityObserver?.disconnect(),a.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",a.motionChanged),a.fitFrame!==void 0&&cancelAnimationFrame(a.fitFrame),a.motionPreference?.removeEventListener("change",a.motionChanged),document.removeEventListener("keydown",o,!0),document.removeEventListener("pointerdown",s,!0),Object.values(a.edges).forEach(u=>u.particles.forEach(f=>f.animation?.cancel()))},a}var zn=new WeakMap,ul=["imports","solar","discharges","exports","charges"],pl=["#4F91C5","#D29A36","#246B50"],ml=/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/;function fl(t){let e={};for(let i of ul){let r=t[i]??[];if(!Array.isArray(r)||r.some(a=>typeof a!="string"||a.length>200||!ml.test(a)))return null;e[i]=[...new Set(r)]}let n=Object.values(e).flat();return!n.length||n.length>16||new Set(n).size!==n.length?null:{groups:e,ids:n}}function hl(t,e){if(!t||!e||t.ids.some(d=>!Number.isFinite(e.get(d))||e.get(d)<0))return null;let n=d=>t.groups[d].reduce((u,f)=>u+e.get(f),0),i=n("imports"),r=n("discharges"),a=i+n("solar")+r-n("exports")-n("charges");if(!(a>0)||!Number.isFinite(a))return null;let o=Math.min(i,a),s=Math.max(0,a-o),l=Math.min(r,s),c=Math.max(0,s-l);return{total:a,values:[o,c,l],selfSufficiency:100*s/a}}function gl(t){let e=v("style");e.textContent=Pa;let n=v("ha-card"),i=v("div","seb-bar"),r=v("div","seb-tooltip"),a=v("span","seb-empty");i.setAttribute("role","group"),r.setAttribute("role","tooltip"),r.id="seb-tooltip",a.textContent="—";let o=v("span","seb-alert");n.append(i,r,a,o),t.replaceChildren(e,n);let s={card:n,bar:i,tooltip:r,empty:a,alert:o,buttons:[],active:null,timer:null},l=()=>{r.hidden=!0,s.active=null};s.show=u=>{let f=s.buttons[u];if(!s.balance||f.hidden)return l();s.active=u,r.textContent=f.getAttribute("aria-label"),r.hidden=!1};for(let u=0;u<3;u++){let f=v("button","seb-segment"),m=v("span","seb-label");f.setAttribute("aria-describedby",r.id),f.append(m),i.append(f),f.addEventListener("pointerenter",b=>{b.pointerType!=="touch"&&s.show(u)}),f.addEventListener("pointerleave",b=>{b.pointerType!=="touch"&&t.activeElement!==f&&l()}),f.addEventListener("focus",()=>s.show(u)),f.addEventListener("blur",l),f.addEventListener("click",b=>{b.stopPropagation(),s.show(u)}),s.buttons.push(f)}let c=u=>{u.composedPath().includes(n)||l()},d=()=>{clearTimeout(s.timer),document.hidden||En(s)};return document.addEventListener("pointerdown",c),document.addEventListener("visibilitychange",d),n.addEventListener("keydown",u=>{u.key==="Escape"&&l()}),s.dispose=()=>{s.disposed=!0,clearTimeout(s.timer),document.removeEventListener("pointerdown",c),document.removeEventListener("visibilitychange",d)},l(),s}function Ia(t){let{hass:e,config:n,balance:i}=t,r=(e.locale?.language||e.language||"").startsWith("fr"),a=r?["Réseau","Solaire","Batterie"]:["Grid","Solar","Battery"];if(t.bar.setAttribute("aria-label",n.name||(r?"Répartition de la consommation maison":"House energy balance")),t.empty.hidden=!!i,t.bar.hidden=!i,!i){t.tooltip.hidden=!0,t.active=null;return}for(let[o,s]of i.values.entries()){let l=He(e,100*s/i.total,1)+" %",c=n.segments?.[o]||{},d=t.buttons[o];d.hidden=s<=0,d.style.flexGrow=String(100*s/i.total),d.style.setProperty("--seb-color",c.color||pl[o]),d.setAttribute("aria-label",(c.name||a[o])+" · "+He(e,s,1)+" "+(n.unit||"kWh")+" · "+l),d.firstElementChild.textContent=l}t.active!==null&&t.show(t.active)}function En(t){clearTimeout(t.timer);let{hass:e,sources:n,config:i}=t,r=i.time_zone||e.config?.time_zone||"UTC",a=Date.now(),o;try{o=kt(a,r)}catch{o=null}let s=JSON.stringify([n?.groups,r,o,e.user?.id]),l=e.connection||e;if((t.key!==s||t.connection!==l)&&Object.assign(t,{key:s,connection:l,request:null,balance:null}),Ia(t),!n||o===null||document.hidden||typeof e.callWS!="function")return;let c=un(e,n.ids,r,a);t.request!==c&&(t.request=c,c.then(d=>{if(!(t.disposed||t.request!==c||t.key!==s)){if(kt(Date.now(),r)!==o)return En(t);t.balance=hl(n,d),Ia(t)}})),t.timer=setTimeout(()=>En(t),6e4-a%6e4+10)}function Pi(t,e,n){let i=zn.get(t);(!i||i.card.parentNode!==t)&&(ji(t),i=gl(t),zn.set(t,i)),i.config=e,i.hass=n,i.sources=fl(e);let r=[...new Set([e.entity,...i.sources?.ids??[],...Object.keys(e.alert_manager?.entities||{})].filter(Boolean))],a=at(n,e,r);i.alert.replaceChildren(...a?[a]:[]),vt(i.card,n,e,r),En(i)}function ji(t){zn.get(t)?.dispose(),zn.delete(t)}var Mn=new WeakMap,Oa=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function bl(t,e){if(typeof t!="string")return;if(Oa.test(t.trim()))return t.trim();if(!/{[{%#]/.test(t))return;let n=t.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&e}function Fa(t,e,n,i,r){let a=n[i],o=bl(a,r),s=o&&t.states?.[o],l=typeof a=="string"&&Oa.test(a.trim()),c=e[i+"_unit"],d,u="";if(l){let f=O(s?.state),m=f===null?null:O(f*(O(e[i+"_scale"])??1));if(m!==null){let b=e[i+"_precision"]??t.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision;d=He(t,m,b),u=String(c??s.attributes?.unit_of_measurement??"")}else{let b=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),g=(t.locale?.language||t.language||"").startsWith("fr");d=b?i==="primary"?"—":g?"Indisponible":"Unavailable":s.state}}else{let f=e[i];d=String((f&&typeof f=="object"?f.text:f)??"").trim(),d?u=String(c??""):i==="primary"&&(d="—")}return{entity:o,state:s,direct:l,value:d,unit:u}}function yl(t,e,n,i,r){let a=e.flow_entity?t.states?.[e.flow_entity]:i.direct?i.state:void 0,o=O(a?.state),s=O(e.flow_scale)??(e.flow_entity?1:O(e.primary_scale)??1),l=o===null?null:O(o*s*(e.invert_flow===!0?-1:1)),c=String(e.flow_unit??(e.flow_entity?a?.attributes?.unit_of_measurement:e.primary_unit??i.state?.attributes?.unit_of_measurement)??"").trim(),d=Math.max(0,O(e.deadband??n.deadband)??0),u=e.animate===!1||l===null||Math.abs(l)<=d?0:Math.sign(l),f=(_,S)=>O(e.animation?.[_])??O(n.animation?.[_])??S,m=Ve(Math.floor(f("max_arrows",5)),1,12),b=Math.max(1,f("reference",1e4)),g=c==="kW"?1e3:c==="MW"?1e6:1,h=1+(m-1)*Math.min(1,Math.abs(l??0)*g/b),y=r===void 0||Math.abs(h-r)>.6?Math.round(h):r;return{direction:u,demand:Ve(y,1,m),speed:Math.max(1,f("speed",24))}}function Ii(t,e,n,i,r,a){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:r[a+"tap_action"]??o,hold_action:r[a+"hold_action"]??o,double_tap_action:r[a+"double_tap_action"]??{action:"none"}};Q(t,e,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return tt(t,"aria-disabled",!l),tt(t,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function Da(t,e,n,i){let r=n.alert_manager?.show_badge===!1?null:Ge(e,n,i),a=r?JSON.stringify([r.id,r.state,r.icon,r.color,r.truncated,n.alert_manager?.color_badge,e.locale?.language,e.language]):null;t.badgeKey!==a&&(t.badgeKey=a,t.badge?.remove(),t.badge=r&&at(e,n,i),t.badge&&t.iconBox.append(t.badge))}function Ra(t,e,n,i=e){let r=Mn.get(t);(!r||r.host.parentNode!==t)&&(Ln(t),r=ja(t),Mn.set(t,r));let a=r.hass,o=r.config===e&&r.original===i&&a&&a.language===n.language&&a.locale===n.locale&&a.entities===n.entities&&a.user===n.user&&a.connection===n.connection;r.config=e,r.original=i,r.hass=n;let s=e.slots||{},l=g=>!!(s[g]&&s[g].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),u=l(3)||l(6),f=d===u?50:d?75:25,m=Ve(O(e.height)??310,280,600),b=!r.drawn||f!==r.middlePosition||m!==r.height;r.middlePosition=f,r.height=m,r.host.style.setProperty("--sf-full-height",m+"px"),tt(r.host,"data-sf-rows",1+Number(d)+Number(u)),r.canvas.style.setProperty("--sf-middle-position",f+"%"),tt(r.canvas,"aria-label",e.name||(c?"Flux":"Flows"));for(let g of Cn){let h=r.nodes[g],y=r.edges[g],_=s[g]||{},S=i.slots?.[g]||_,E=!l(g),L=E||[4,6].includes(g)&&!l(5);if((h.el.hidden!==E||y.hidden!==L)&&(b=!0),h.el.hidden=E,y.hidden=L,tt(y.group,"display",L?"none":"inline"),E){y.wasHidden=!0,r.updateMotion(y);continue}if(o&&h.sourceIds&&h.sourceIds.every((q,X)=>n.states?.[q]===h.sourceStates[X])){Da(h,n,e,h.sourceIds);continue}let A=Fa(n,_,S,"primary",e.entity),M=Fa(n,_,S,"secondary",e.entity),p=M.value+(M.unit?" "+M.unit:""),N=String(_.name??A.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+g),x=$(_.color,"var(--secondary-text-color, #676767)"),T=_.icon||A.state?.attributes?.icon||"mdi:flash",k=yl(n,_,e,A,y.demand),z=y.wasHidden!==L||y.direction!==k.direction||y.speed!==k.speed||y.demand!==k.demand;Object.assign(y,k,{wasHidden:L}),h.el.style.getPropertyValue("--sf-color")!==x&&(h.el.style.setProperty("--sf-color",x),y.group.style.setProperty("--sf-color",x)),(h.number.textContent!==A.value||h.unit.textContent!==(A.unit?" "+A.unit:""))&&r.fitValues(g),g===4&&h.secondary.textContent!==p&&(b=!0),Ue(h.label,N),Ue(h.number,A.value),Ue(h.unit,A.unit?" "+A.unit:""),Ue(h.secondary,p),tt(h.secondary,"title",p),tt(h.icon,"icon",T),tt(y.group,"data-direction",k.direction),z&&r.updateMotion(y);let C=[...new Set([A.entity,M.entity,_.flow_entity].filter(Boolean))];h.sourceIds=C,h.sourceStates=C.map(q=>n.states?.[q]),Da(h,n,e,C),tt(h.el,"aria-label",[N,A.value+(A.unit?" "+A.unit:""),p].filter(Boolean).join(" · ")),tt(h.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+N),Ii(h.el,n,t.host,A.entity,_,""),Ii(h.value,n,t.host,A.entity,_,"primary_");let I=Ii(h.secondary,n,t.host,M.entity,_,"secondary_");h.secondary.classList.toggle("sf-detail",!!p&&I),p||tt(h.secondary,"tabindex",-1)}vt(r.host,n,e,dt(i)),tt(r.junction,"display",[1,2,3,5].some(l)?"inline":"none"),b&&r.draw(),r.drawn=!0}function Ln(t){Mn.get(t)?.dispose(),Mn.delete(t),ji(t)}var xl=t=>typeof t=="number"?t*1e3:Date.parse(t);function Fi(t){return Array.isArray(t)?t.map(e=>({at:xl(e.lu??e.last_updated??e.lc??e.last_changed),state:e.s??e.state})).filter(e=>Number.isFinite(e.at)).sort((e,n)=>e.at-n.at):[]}async function Wa(t,e,n,i=Date.now()){let r=i-n*36e5,a=[...new Set([e.entity,e.conductivity_entity,e.running_entity].filter(Boolean))],o=await t.callWS({type:"history/history_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),entity_ids:a,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(!o||typeof o!="object"||Array.isArray(o))throw Error("Invalid recorder history");let s=Fi(o[e.running_entity]),l=s.filter((c,d)=>c.at>r&&c.at<=i&&c.state==="on"&&s[d-1]?.state!=="on").map(c=>c.at);return{start:r,end:i,starts:l,hours:n,humidity:Fi(o[e.entity]),conductivity:Fi(o[e.conductivity_entity])}}function Ba(t,e,n,i){let r=t.getContext("2d");if(!r)return!1;let{width:a,height:o}=t;r.clearRect(0,0,a,o);let s=n.filter(({at:g})=>g<=e.end).map(({at:g,state:h})=>({at:Math.max(g,e.start),value:O(h)})),l=s.filter(({value:g})=>g!==null).map(({value:g})=>g);if(!l.length)return!1;let c=l.reduce((g,h)=>Math.min(g,h),1/0),d=l.reduce((g,h)=>Math.max(g,h),-1/0),u=g=>(g-e.start)*a/(e.end-e.start),f=g=>d===c?o/2:5+(d-g)*(o-13)/(d-c),m=[[]];for(let g of s)g.value===null?m.at(-1).length&&m.push([]):m.at(-1).push(g);let b=m.at(-1);b.length&&b.push({at:e.end,value:b.at(-1).value});for(let g of m.filter(h=>h.length)){let h=()=>{r.moveTo(u(g[0].at),f(g[0].value));for(let y of g.slice(1))r.lineTo(u(y.at),f(y.value))};r.globalAlpha=.14,r.fillStyle=i,r.beginPath(),h(),r.lineTo(u(g.at(-1).at),o),r.lineTo(u(g[0].at),o),r.fill(),r.globalAlpha=1,r.strokeStyle=i,r.lineWidth=3,r.beginPath(),h(),r.stroke()}r.setLineDash([5,6]),r.strokeStyle="#888",r.lineWidth=1.5;for(let g of e.starts)r.beginPath(),r.moveTo(u(g),0),r.lineTo(u(g),o),r.stroke();return r.setLineDash([]),!0}function qa(t,e,n,i,r){let a=Ft(i,{weekday:"short",timeZone:n}),o=Array.from({length:r},(c,d)=>{let u=ce(e,d-r,n);return{day:Wt(u,n),label:a.format(u).replace(/\.$/,""),seconds:0}}),s=new Map(o.map(c=>[c.day,c])),l=t.filter(c=>{let d=s.get(Wt(c.start,n));return d?(d.seconds+=c.seconds,!0):!1});return{bins:o,history:l,seconds:o.reduce((c,d)=>c+d.seconds,0)}}var Va=`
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
.access:has(.art:not([hidden])) .identity { max-width: 78%; }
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
.hero .art { width: min(150px, 42%); height: 75px; inset-inline-end: 0; }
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
.history-body { display: grid; grid-template-columns: max-content max-content 1fr; gap: 9px; align-items: end; }
.history-body .metric { padding-inline: 0; }
.history-body .metric + .metric { padding-inline-start: 8px; }
.bars { display: flex; gap: 4px; text-align: center; }
.bar { display: grid; flex: 1; min-width: 0; grid-template-rows: 27px auto; align-items: end; gap: 3px; }
.bar i { width: 55%; margin-inline: auto; min-height: 2px; height: var(--fill, 2px); background: var(--accent); border-radius: 3px; }
.bar small { font-size: 11px; }
details { margin-block-start: 4px; }
summary { min-height: 36px; align-content: center; color: var(--secondary-text-color); font-size: var(--signature-secondary-font-size, 13px); }
.history-list { list-style: none; padding: 0; margin: 0; font-size: var(--signature-caption-font-size, 12px); }
.history-list li { display: flex; justify-content: space-between; gap: 6px; padding-block: 8px; border-block-start: 1px solid var(--divider-color, var(--edge)); }
@container (max-width: 365px) { .content .days { gap: 2px; } }
@container (max-width: 335px) {
  .manual h3 { max-width: 7em; }
  .history-body { grid-template-columns: max-content 1fr; }
  .bars { grid-column: 1/-1; }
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
`;var _e=new WeakMap,vl=t=>t.locale?.language||t.language||"en",ke=t=>t&&!["unknown","unavailable"].includes(t.state);function ne(t,e,n,i){let r=v("button",e,t);return P(r,n),r.addEventListener("click",i),r}function Di(t,e,n,i,r,a={entity_id:n}){return ut(t.hass,t.root.host,n,{action:"perform-action",perform_action:i,...a?{target:a}:{},data:r},e)}function Oi(t,e,n,i,r=!1){let a=ne(e,r?"control day":"switch",r?i:"",()=>ut(t.hass,t.root.host,n,{action:"toggle"},a));return r||a.setAttribute("role","switch"),a.setAttribute("aria-label",i),t.controls.push(()=>{let o=t.hass.states?.[n];a.disabled=!ke(o),a.setAttribute(r?"aria-pressed":"aria-checked",String(o?.state==="on"))}),a}function $e(t,e,n=""){let i=v("div","metric "+n,t);return P(v("small","",i),e),v("strong","",i)}function Ha(t,e,n,i,r){let a=new Map(n.map(([d,u])=>[String(d),u])),o=[...a.keys()],s=d=>a.get(d),l=Yn(d=>{c(d),r(Number(d))}),c=d=>l.update({values:o,value:d,label:e,caption:s(d),optionLabel:s});t.append(l.el),c(String(i))}function wl(t,e){return{sunset:e("Coucher du soleil","Sunset"),sunrise:e("Lever du soleil","Sunrise"),fixed:e("Heure fixe","Fixed time"),none:e("Aucune","None"),odd:e("Jours impairs","Odd days"),even:e("Jours pairs","Even days")}[t.toLowerCase()]??t}function Ua(t,e,n,i){let r=Dt(t.root.host,void 0,a=>wl(String(a),t.t));e.append(r.el),t.controls.push(()=>r.update(t.hass,n,i,!ke(t.hass.states?.[n])))}function _l(t,e,n,i){if(n===null)return"—";let r=e?.attributes?.unit_of_measurement??(i==="threshold"?"%":""),a=new Intl.NumberFormat(t.language,{maximumFractionDigits:2}),o=i==="offset"&&n>0?"+":"";if(["duration","offset"].includes(i)&&(r==="s"||r==="sec")&&Math.abs(n)>=60){let s=Math.abs(n),l=s%60;return(n<0?"−":o)+a.format(Math.floor(s/60))+" min"+(l?" "+a.format(l)+" s":"")}return o+a.format(n)+(r?" "+r:"")}function Ri(t,e,n,i,r,a){let o=v("section","stepper",e),s=v("div","step-label",o);P(v("span","",s),i+(a?" · ":"")),a&&Ua(t,s,a,i);let l=v("div","step",o),c,d,u,f=(y,_)=>{if(!c||d!=null||c[_]===c.value)return;d=c.value;let S=c[_];u=setTimeout(()=>{d=void 0,h()},5e3),Di(t,y,n,n.split(".")[0]+".set_value",{value:S}),h()},m=ne(l,"","−",()=>f(m,"down"));m.setAttribute("aria-label",t.t("Diminuer","Decrease")+" · "+i);let b=v("output","",l),g=ne(l,"","+",()=>f(g,"up"));g.setAttribute("aria-label",t.t("Augmenter","Increase")+" · "+i);function h(){let y=t.hass.states?.[n];c=ei(y),d!=null&&d!==c?.value&&(clearTimeout(u),d=void 0),m.disabled=!c||d!=null||c.down===c.value,g.disabled=!c||d!=null||c.up===c.value,P(b,_l(t,y,O(y?.state),r))}t.controls.push(h),t.cleanup.push(()=>clearTimeout(u))}function kl(t,e){let{config:n,t:i}=t;if(![n.program_entity,n.duration_entity,n.offset_entity,n.restriction_entity,...n.day_entities??[]].some(Boolean))return;let r=v("section","section program",e),a=v("div","row",r);if(P(v("h3","",a),i("Programmation","Schedule")),n.program_entity&&Oi(t,a,n.program_entity,i("Programmation","Schedule")),n.duration_entity||n.offset_entity){let o=v("div","steppers",r);n.duration_entity&&Ri(t,o,n.duration_entity,i("Durée","Duration"),"duration"),n.offset_entity&&Ri(t,o,n.offset_entity,i("Départ","Start"),"offset",n.start_mode_entity)}if(n.day_entities?.some(Boolean)){let o=v("div","days",r),s=i(["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"],["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]);n.day_entities.slice(0,7).forEach((l,c)=>{l&&Oi(t,o,l,s[c],!0)})}if(n.restriction_entity){let o=v("div","row restriction",r),s=i("Restriction","Restriction");P(v("span","",o),s),Ua(t,o,n.restriction_entity,s)}}function Sl(t,e){let{config:n,t:i}=t,r=[[n.station_entity,i("Zone autorisée","Zone enabled")],[n.weather_entity,i("Adaptation à la météo","Weather adjustment")],[n.supplement_entity,i("Arrosage complémentaire","Supplemental watering")]].filter(([s])=>s);if(!r.length&&!n.threshold_entity)return;let a=v("section","section options",e),o;n.threshold_entity&&(o=v("div"),o.hidden=!0,Ri(t,o,n.threshold_entity,i("Seuil d’humidité","Soil moisture threshold"),"threshold"),n.supplement_entity||r.push([null,i("Arrosage complémentaire","Supplemental watering")]));for(let[s,l]of r){let c=v("div","row",a);if(P(v("span","name",c),l),s===(n.supplement_entity??null)&&o){let d=ne(c,"control","",()=>{o.hidden=!o.hidden,d.setAttribute("aria-expanded",String(!o.hidden))});d.setAttribute("aria-expanded","false"),t.controls.push(()=>P(d,i("Seuil","Threshold")+" "+Wi(t,n.threshold_entity)))}s&&Oi(t,c,s,l)}o&&a.append(o)}function Al(t,e){let{config:n,t:i}=t;if(!n.entity&&!n.conductivity_entity)return;let r=v("section","section charts",e),a=v("div","graph-heading",r);t.charts=[n.entity&&["humidity",i("Humidité","Moisture"),"mdi:water-outline","#36ace3"],n.conductivity_entity&&["conductivity","EC","mdi:flash","#e7a839"]].filter(Boolean).map(([o,s,l,c],d)=>{let u=v("h3","chart-label",d===0?a:r);u.style.setProperty("--chart-color",c),u.append(nt(l),s),d===0&&Ha(a,i("Période des mesures","Sensor history period"),[[6,"6 h"],[24,"24 h"],[48,"48 h"]],t.hours,b=>{t.hours=b,$a(t)});let f=v("div","chart",r),m=v("canvas","",f);return m.width=700,m.height=60,m.setAttribute("role","img"),m.setAttribute("aria-label",s+" · "+i("Les pointillés marquent les arrosages","Dashed lines mark watering starts")),{key:o,color:c,canvas:m,message:v("small","chart-message",f)}}),t.axis=v("div","axis",r)}function Nn(t,e,n){let i=!1;for(let a of t.charts){let o=!!e&&Ba(a.canvas,e,e[a.key],a.color);a.canvas.hidden=!o,a.message.hidden=o,P(a.message,n||t.t("Aucune mesure enregistrée","No measurements recorded")),i||=o}let r=t.axis;if(r.hidden=!i,i){let a=qi(t);r.replaceChildren(...Array.from({length:5},(o,s)=>{let l=v("small");return P(l,a.format(e.start+s*(e.end-e.start)/4)),l}))}}function $a(t){if(!t.charts||!t.dialog.open)return;let e=t.hours,n=Date.now();if(t.chartRequest?.hours===e)return;if(t.chartResult?.hours===e&&n-t.chartResult.end<6e4){t.chartShown!==t.chartResult&&Nn(t,t.chartShown=t.chartResult);return}if(t.chartError?.hours===e&&n-t.chartError.at<6e4)return;let i=t.chartRequest={hours:e};t.chartShown?.hours!==e&&(t.chartShown=void 0,Nn(t,null,t.t("Chargement…","Loading…")));let r=()=>_e.get(t.root)===t&&t.chartRequest===i&&t.dialog.open;Wa(t.hass,t.config,e,n).then(a=>{r()&&(t.chartResult=t.chartShown=a,Nn(t,a))}).catch(()=>{r()&&(t.chartError={hours:e,at:Date.now()},Nn(t,null,t.t("Mesures indisponibles","Measurements unavailable")))}).finally(()=>{t.chartRequest===i&&(t.chartRequest=void 0)})}function Cl(t,e){let{t:n}=t;if(!t.config.calendar)return;let i=v("section","section history",e),r=v("div","row",i);P(v("h3","",r),n("Historique d’arrosage","Watering history")),Ha(r,n("Période d’arrosage","Watering history period"),[[1,n("Hier","Yesterday")],[3,n("3 derniers jours","Last 3 days")],[7,n("7 derniers jours","Last 7 days")]],t.days,d=>{t.days=d,Tn(t)});let a=v("div","history-body",i),o=$e(a,n("Arrosages","Waterings")),s=$e(a,n("Durée cumulée","Total duration")),l=v("div","bars",a),c=v("details","",i);P(v("summary","",c),n("Détail des arrosages","Watering details")),t.history={stats:a,count:o,duration:s,bars:l,detail:c,list:v("ul","history-list",c),message:v("small","",i)}}function Bi(t){return t.hass.config?.time_zone||"UTC"}function qi(t){return Ft(t.language,{timeZone:Bi(t),hour:"2-digit",minute:"2-digit",hourCycle:"h23"})}function zl(t,e,n,i,r){let{history:a,t:o}=t;if(!a||!t.dialog.open)return;if(a.stats.hidden=n!=="ready"||!i,a.message.hidden=!a.stats.hidden,a.stats.hidden){a.detail.hidden=!0,P(a.message,n==="loading"?o("Chargement…","Loading…"):n==="ready"?o("Journalisation désactivée","Logging disabled"):o("Calendrier indisponible","Calendar unavailable"));return}let s=Bi(t),l=[e.history,t.days,s,Wt(r,s)];if(l.every((m,b)=>m===t.historyKey?.[b])){a.detail.hidden=!a.list.children.length;return}t.historyKey=l;let{history:c,bins:d,seconds:u}=qa(e.history,r,s,t.language,t.days);P(a.count,c.length),P(a.duration,new Intl.NumberFormat(t.language,{maximumFractionDigits:1}).format(u/60)+" min");let f=Math.max(1,...d.map(m=>m.seconds));a.bars.replaceChildren(...d.map(m=>{let b=v("span","bar");return b.title=m.label+" · "+Te(m.seconds),v("i","",b).style.setProperty("--fill",Math.round(27*m.seconds/f)+"px"),P(v("small","",b),m.label),b})),a.detail.hidden=!c.length,a.list.replaceChildren(...c.map(m=>{let b=v("li");return P(v("span","",b),de(m.start,r,s,t.language)+" · "+qi(t).format(m.start)),P(v("span","",b),m.manual?o("Manuel","Manual"):o("Programme","Scheduled")),P(v("strong","",b),Te(m.seconds)),b}))}function Wi(t,e){return ke(t.hass.states?.[e])?bt(t.hass,e):"—"}function El(t){let{config:e,root:n,t:i}=t,r=v("style");r.textContent=Va;let a=v("ha-card","irrigation-zone"),o=t.tile=ne(a,"access","",()=>{t.dialog.open||(t.dialog.showModal(),Tn(t))});o.setAttribute("aria-haspopup","dialog"),t.tileArt=v("span","art",o);let s=e.name||t.hass.states?.[e.entity]?.attributes.friendly_name||i("Arrosage","Irrigation"),l=v("span","identity",o);P(v("span","name",l),s),t.subtitle=v("span","subtitle",l),o.append(nt("mdi:chevron-right")),t.badge=v("span","badge",a);let c=t.dialog=v("dialog");c.setAttribute("aria-label",s),c.addEventListener("click",g=>{if(g.target!==c)return;let{left:h,right:y,top:_,bottom:S}=c.getBoundingClientRect();(g.clientX<h||g.clientX>y||g.clientY<_||g.clientY>S)&&c.close()}),c.addEventListener("close",()=>{t.chartRequest=void 0});let d=v("div","content",c),u=ne(d,"grip","",()=>c.close());u.setAttribute("aria-label",i("Fermer la fenêtre","Close dialog")),u.autofocus=!0;let f=v("header","section hero",d);t.heroArt=v("span","art",f);let m=v("div","",f);P(v("h2","",m),s),e.zone&&P(v("p","subtitle",m),e.zone);let b=v("div","readings",f);if(e.entity&&(t.humidity=$e(b,i("Humidité","Moisture"))),e.conductivity_entity&&(t.conductivity=$e(b,"EC")),(e.calendar||e.station_entity)&&(t.next=$e(b,i("Prochain arrosage","Next watering"),"next")),e.station_entity){let g=v("section","section manual",d);P(v("h3","",g),i("Arrosage manuel","Manual watering"));let h=v("div","buttons",g);t.starts=[5,20,30].map(y=>{let _=ne(h,"control",y+" min",()=>Di(t,_,e.station_entity,"opensprinkler.run",{entity_id:e.station_entity,run_seconds:y*60},null));return _.prepend(nt("mdi:play")),_}),t.stop=ne(h,"control",i("Arrêter","Stop"),()=>Di(t,t.stop,e.station_entity,"opensprinkler.stop",{entity_id:e.station_entity},null)),t.stop.prepend(nt("mdi:stop"))}Al(t,d),kl(t,d),Sl(t,d),Cl(t,d),n.replaceChildren(r,a,c),t.card=a}function Tn(t){let{root:e,config:n,hass:i,t:r}=t,a=i.states?.[n.station_entity],o=i.states?.[n.running_entity],s=o?.state==="on",l=Date.now(),c=Date.parse(o?.attributes?.end_time),d=c>l?Math.ceil((c-l)/6e4):null,u=[r("Arrosage en cours","Watering"),d&&d+" min"].filter(Boolean).join(" · "),f=Bi(t),m=Ut(i.states?.[n.logging_entity]?.attributes?.[n.logging_attribute||"logging_enabled"]),b=t.reader?.view(n.stations,l,f,m),g=b?.next,h=t.reader?.status,y="";if(a?.state==="off")y=r("Zone suspendue","Zone paused");else if(h==="ready"&&g){let p=Wt(g.start,f);y=(p===b.today?r("Aujourd’hui","Today"):p===b.tomorrow?r("Demain","Tomorrow"):de(g.start,l,f,t.language))+", "+qi(t).format(g.start)}else h==="ready"?y=r("Aucun prévu","None scheduled"):h==="loading"?y=r("Chargement…","Loading…"):h&&(y=r("Indisponible","Unavailable"));let _=n.entity?Wi(t,n.entity):"",S=_&&_!=="—"?_+r(" d’humidité"," moisture"):_,E=s?u:[S,y].filter(Boolean).join(" · ");P(t.subtitle,E),t.subtitle.title=E;let L=$(n.color,"#4caf50");t.card.style.setProperty("--accent",L),t.dialog.style.setProperty("--accent",L);let A=i.themes?.darkMode;if(!t.artworkReady||t.dark!==A){t.artworkReady=!0,t.dark=A;for(let p of[t.tileArt,t.heroArt])p.hidden=!n.illustration&&!n.image,p.hidden||p.replaceChildren(Mt(i,n.entity,n))}let M=at(i,n);if(t.badgeKey!==M?.outerHTML&&(t.badgeKey=M?.outerHTML,t.badge.replaceChildren(...M?[M]:[])),!!t.dialog.open){if(t.humidity&&P(t.humidity,_),t.conductivity&&P(t.conductivity,Wi(t,n.conductivity_entity)),t.next&&P(t.next,s?u:y||"—"),t.starts){for(let p of t.starts)p.hidden=s,p.disabled=a?.state!=="on"||!!n.running_entity&&!ke(o);t.stop.hidden=!s&&!!n.running_entity&&ke(o),t.stop.disabled=!ke(a)}for(let p of t.controls)p();zl(t,b,h,m,l),$a(t)}}function Pn(t){let e=_e.get(t);if(e){_e.delete(t),e.reader?.remove(e.refresh),e.dialog.open&&e.dialog.close();for(let n of e.cleanup)n()}}function Ka(t,e,n){let i=vl(n),r=_e.get(t);(!r||r.config!==e||r.language!==i)&&(Pn(t),r={root:t,config:e,hass:n,language:i,t:(a,o)=>i.startsWith("fr")?a:o,controls:[],cleanup:[],hours:24,days:7},_e.set(t,r),El(r),e.calendar&&(r.refresh=()=>{t.host.isConnected&&_e.get(t)===r&&(r.reader.read(r.hass),Tn(r))},r.reader=ln(n,e),r.reader.add(r.refresh))),r.hass=n,r.reader?.read(n),Tn(r)}var ie=new WeakMap,jn={action:"more-info"},Za=tn+`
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
`;function mt(t,e,n){return String(t.language??t.locale?.language??"fr").startsWith("fr")?e:n}function Vi(t){t.reader?.remove(t.refresh),t.reader=void 0}function Se(t){Pn(t);let e=ie.get(t);if(e){ie.delete(t),Vi(e),e.delegated&&an(t);for(let n of e.routeEvents??[])window.removeEventListener(n,e.refresh);It(e,!0)}}function Ga(t,e){let n=ie.get(t);if(n&&n.kind===e)return n;Se(t);let i=v("style");i.textContent=Za;let r=v("ha-card","equipment "+e);return t.replaceChildren(i,r),n={kind:e,card:r,root:t},ie.set(t,n),n}function Xa(t,e,n){let i=[...new Set([...dt(e),e.calendar,...[...Array.isArray(e.lights)?e.lights:[],...Array.isArray(e.scenes)?e.scenes:[]].map(a=>Hi(a).entity)].filter(Boolean))];t.badge??=v("span","badge-slot",t.card);let r=at(n,e,i);t.badge.replaceChildren(...r?[r]:[]),vt(t.card,n,e,i)}function Ya(t,e,n,i){let r=ie.get(t);if(r?.kind!==i&&(Se(t),r={kind:i,delegated:!0,root:t},ie.set(t,r)),r.raw!==e){r.raw=e;let a=e.sub_buttons??e.sub_button,s=(Array.isArray(a)?a:[...a?.main??[],...a?.bottom??[]]).flatMap(l=>l?.buttons??[l]).map(Hi);i==="weekdays"&&s.forEach((l,c)=>{s[c]={...l,show_icon:l.show_icon??!!l.entity}}),i==="animation"&&!s.length&&e.entity?.startsWith("switch.")&&s.push({entity:e.entity,type:"switch"}),i==="animation"&&(r.animations=s.map(l=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(l.css_class)?l.css_class:null),s.forEach((l,c)=>{r.animations[c]&&(s[c]={...l,type:"switch",tap_action:l.tap_action??{action:"none"}})})),r.compact={...e,controls:"none",sub_buttons:s,show_icon:i==="weekdays"?!1:e.show_icon,show_state:i==="weekdays"?!1:e.show_state}}if(i==="animation"&&e.entity?.startsWith("light.")&&e.state==null&&!e.attribute&&(r.compact.state=to(n,e)),rn(t,r.compact,n),(!r.style?.isConnected||r.style.parentNode!==t)&&(r.style=v("style","",t),r.style.textContent=Za),t.querySelector("ha-card")?.classList.add(i),i==="weekdays")for(let a of t.querySelectorAll(".subs .sub[data-pin-index]")){let o=r.compact.sub_buttons[Number(a.dataset.pinIndex)-1],s=n.states?.[o?.entity??e.entity]?.state;s==="on"||s==="off"?a.setAttribute("aria-pressed",String(s==="on")):a.removeAttribute("aria-pressed")}r.animations&&r.animations.forEach((a,o)=>{if(!a)return;let s=t.querySelector('[data-pin-index="'+(o+1)+'"]');s&&(s.setAttribute("aria-checked",String(a==="hue-animation-stop")),s.disabled=a==="hue-animation-disabled")})}function Qa(t,e){let n=t.available==null?!0:Ut(t.available),i=Ut(t.selected);if(t.status!=null)try{let r=typeof t.status=="string"?JSON.parse(t.status):t.status;n=Ut(r?.available),i=Ut(r?.selected)}catch{n=i=!1}return{available:n&&!!e&&e.state!=="unavailable"&&(e.state!=="unknown"||String(t.entity).startsWith("scene.")),selected:i}}function Ml(t){let e=(Array.isArray(t)?t:String(t??"").split(",")).map(n=>String(n).trim());return e.length===3&&e.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+e.join(",")+")":"none"}function Ll(t){if(!t||["unknown","unavailable"].includes(t.state))return null;if(t.state==="off")return 0;let e=t.attributes.brightness;return typeof e=="number"&&Number.isFinite(e)?Math.round(Math.max(0,Math.min(255,e))*100/255):null}function to(t,e){let{entity:n,attribute:i}=e;if(e.state!=null)return String(e.state);if(i)return bt(t,n,i);let r=t.states?.[n],a=r?.attributes?.brightness;return!n?.startsWith("light.")||e.show_state===!0||!["on","off"].includes(r?.state)||!Number.isFinite(a)||a<=0?bt(t,n):t.formatEntityAttributeValue?.(r,"brightness")??new Intl.NumberFormat(t.locale?.language??t.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(a,255)/255)}function Nl(t,e){let n=Number(e);if(!/^light\.[a-z0-9_]+$/.test(t)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:t};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function eo(t,e,n){let i=v("button","hue-tile "+e,t);n&&(i.dataset.pinIndex=String(n));let r=e==="light"?nt("mdi:lightbulb"):null;r&&i.append(r);let a=v("span","name",i),o=e==="light"?v("span","state",i):null;return{button:i,name:a,state:o,icon:r,mode:e}}function no(t,e,n,i){let r=i.states?.[n.entity],{available:a,selected:o}=Qa(n,r),s=n.name??r?.attributes?.friendly_name??n.entity??"";P(t.name,s),t.button.disabled=!a,t.button.setAttribute("aria-label",s);let l;if(t.mode==="scene")t.button.style.setProperty("--palette",Ml(n.palette)),t.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:jn;else{t.state.hidden=n.show_state===!1,P(t.state,to(i,n));let c=r?.attributes?.rgb_color;t.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb",t.icon.style.color=r?.state==="on"&&Array.isArray(c)&&c.length===3&&c.every(d=>Number.isFinite(d)&&d>=0&&d<=255)?"rgb("+c.join(",")+")":"",t.button.setAttribute("aria-pressed",String(r?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:jn}Q(t.button,i,e,n.entity,{...n,tap_action:n.tap_action??l})}function io(t,e){let n=v("div","brightness",t),i=v("button","preset-main",n),r=nt("mdi:lightbulb");v("span","icon",i).append(r);let a=v("span","name",i),o=v("output","",i),s=v("input","",n);s.type="range",s.min="0",s.max="100",s.step="1",s.dataset.pinIndex="1";let l={wrap:n,button:i,name:a,out:o,input:s,icon:r};return s.addEventListener("pointerdown",()=>{l.dragging=!0}),s.addEventListener("pointercancel",()=>{l.dragging=!1,In(l,e,l.config,l.hass)}),s.addEventListener("input",()=>{s.style.setProperty("--brightness",s.value+"%"),P(o,s.value+" %")}),s.addEventListener("change",()=>{l.dragging=!1;let c=Nl(l.config.entity,s.value);!s.disabled&&c&&ut(l.hass,e,l.config.entity,c,s)===!1&&In(l,e,l.config,l.hass)}),s.addEventListener("pointerup",()=>{l.dragging=!1}),s.addEventListener("blur",()=>{l.dragging=!1}),l}function In(t,e,n,i){t.hass=i,t.config=n;let r=i.states?.[n.entity],a=Ll(r),{available:o}=Qa(n,r),s=r?.attributes?.supported_color_modes;t.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(c=>c==="onoff"||c==="unknown"),t.wrap.style.setProperty("--accent",$(n.color)),t.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb";let l=n.name??r?.attributes?.friendly_name??n.entity??"";P(t.name,l),t.dragging||(t.input.value=String(a??0),t.input.style.setProperty("--brightness",t.input.value+"%"),P(t.out,a==null?"—":a+" %")),t.input.setAttribute("aria-label",mt(i,"Luminosité","Brightness")+" · "+l),Q(t.button,i,e,n.entity,{...n,tap_action:n.tap_action??jn})}function Hi(t){return typeof t=="string"?{entity:t}:t??{}}function Tl(t,e,n){let i=t.root.host;t.group||(t.group=v("div","group",t.card),t.cells=new Map),e.entity?(t.brightness??=io(t.group,i),t.group.prepend(t.brightness.wrap),In(t.brightness,i,e,n)):t.brightness&&(t.brightness.wrap.remove(),t.brightness=void 0);let r=e.entity?1:0;for(let[a,o]of[["lights","light"],["scenes","scene"]]){let s=Array.isArray(e[a])?e[a].map(Hi):[];t[a]||(t[a]=v("div","grid "+a,t.group));let l=t[a];l.hidden=!s.length,s.forEach((c,d)=>{let u=a+d,f=t.cells.get(u);f?f.button.dataset.pinIndex=String(++r):(f=eo(l,o,++r),t.cells.set(u,f)),f.button.hidden=!_t(n,c.visibility,c.entity),no(f,i,c,n)});for(let[c,d]of t.cells)c.startsWith(a)&&Number(c.slice(a.length))>=s.length&&(d.button.remove(),t.cells.delete(c))}}function ro(t,e,n){let i=e.mode||"light";if(i==="animation"){Ya(t,e,n,"animation");return}let r=Ga(t,"hue-"+i),a=t.host;i==="brightness"?(r.control??=io(r.card,a),In(r.control,a,e,n)):i==="popup"?Tl(r,e,n):(r.tile??=eo(r.card,i==="scene"?"scene":"light"),no(r.tile,a,e,n)),Xa(r,e,n)}function Pl(t,e){let n=t.root.host;return!e.popup||n.editMode||n.preview?!0:window.location.hash===e.popup}function jl(t,e){if(!!e.popup==!!t.routeEvents)return;let n=["hashchange","popstate","location-changed"];if(e.popup){for(let i of n)window.addEventListener(i,t.refresh);t.routeEvents=n}else{for(let i of t.routeEvents)window.removeEventListener(i,t.refresh);t.routeEvents=void 0}}function Ja(t,e,n){return Ft(n,{timeZone:e,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(t)}function Il(t,e,n,i,r){let a=Date.now(),o=i.config?.time_zone||"UTC",s=i.language??i.locale?.language??"fr",l=Ut(i.states?.[n.logging_entity]?.attributes?.[n.logging_attribute||"logging_enabled"]),{next:c,history:d,today:u,tomorrow:f}=r.view(n.stations,a,o,l),m=r.status,b=m==="ready";if(e==="history"){if(t.data!==d||t.locale!==s||t.tz!==o){t.table??=v("table","table-card",t.card),t.table.setAttribute("aria-label",mt(i,"Historique des arrosages","Irrigation history"));let g=v("tbody");for(let h of d){let y=v("tr","",g);for(let _ of[de(h.start,a,o,s),Ja(h.start,o,s),h.manual?mt(i,"Manuel / commande HA","Manual / HA command"):mt(i,"Programme automatique","Scheduled program"),Te(h.seconds)])P(v("td","",y),_)}t.table.replaceChildren(g),t.data=d,t.locale=s,t.tz=o}}else{t.button||(t.button=v("button","preset-main frame",t.card),e==="next"&&(t.icon=nt("mdi:calendar-clock"),v("span","icon",t.button).append(t.icon)),t.title=v("span","name",t.button),t.reading=v("span","reading",t.button),t.sub=v("span","state",t.reading),t.value=v("strong","",t.reading));let g=n.calendar||n.entity;if(Q(t.button,i,t.root.host,g,{...n,tap_action:n.tap_action??(g?jn:{action:"none"})}),e==="next"){t.button.style.setProperty("--accent",$(n.color,b?"#29958a":"#818181")),P(t.title,mt(i,"Prochain arrosage prévu","Next irrigation"));let h=b&&c?Wt(c.start,o):null;P(t.sub,h===null?"":h===u?mt(i,"Aujourd’hui","Today"):h===f?mt(i,"Demain","Tomorrow"):de(c.start,a,o,s)),P(t.value,b?c?Ja(c.start,o,s):mt(i,"Aucun prévu","None scheduled"):m==="loading"?mt(i,"Chargement…","Loading…"):mt(i,"Indisponible","Unavailable"))}else{let h=b?l?mt(i,"Aucun arrosage sur les 7 derniers jours","No irrigation in the last 7 days"):mt(i,"Journalisation désactivée","Logging disabled"):m==="loading"?mt(i,"Chargement de l’historique…","Loading history…"):m==="missing"?mt(i,"Calendrier introuvable","Calendar not found"):mt(i,"Calendrier indisponible","Calendar unavailable"),y=b?l?mt(i,"Les commandes manuelles apparaissent le lendemain","Manual commands appear the following day"):mt(i,"Activer les logs dans OpenSprinkler","Enable logging in OpenSprinkler"):m==="loading"?mt(i,"Lecture du calendrier","Reading calendar"):m==="missing"?g:mt(i,"Historique temporairement indisponible","History temporarily unavailable");P(t.title,h),P(t.sub,y),P(t.value,"")}}It(t,e==="history"?b&&!!d.length:e==="empty"?!b||!d.length:!0),Xa(t,n,i)}function Ui(t,e,n){let i=e.role||"next";if(i==="zone"){ie.has(t)&&Se(t),Ka(t,e,n);return}if(Pn(t),i==="weekdays"){Ya(t,e,n,"weekdays");return}let r=Ga(t,"irrigation-"+i);if(r.hass=n,r.config=e,r.refresh??=()=>{t.host.isConnected&&ie.get(t)===r&&Ui(t,r.config,t.host.hass??r.hass)},jl(r,e),!Pl(r,e)){Vi(r),It(r,!1);return}let a=ln(n,e);r.reader!==a&&(Vi(r),r.reader=a,a.add(r.refresh)),r.reader.read(n),Il(r,i,e,n,r.reader)}var ao=Symbol("signature-reaction-dispatched"),$i=Symbol("signature-reaction-is-current"),oo=t=>/\{[\{%#]/.test(t);function so(t,e,n,i,r){let a=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],u=[],f=new Map,m=new Set,b=w=>{let F=Number(w);return Number.isFinite(F)&&F>0?Math.min(F,86400)*1e3:0},g=()=>a.location.pathname+a.location.search+a.location.hash,h=w=>w===!0||w===1||["true","on","yes","1"].includes(String(w).trim().toLowerCase()),y=w=>typeof w=="string"?w.trim()||null:Number.isFinite(w)?w:null,_=(w,F)=>!F||Object.entries(F).every(([H,V])=>V&&typeof V=="object"&&!Array.isArray(V)?_(w?.[H],V):JSON.stringify(w?.[H])===JSON.stringify(V)),S={capture:!0,passive:!0},E=!1,L,A=o.now(),M=!1,p,N,x=!1,T=w=>{let F=w.host,H=F.hass??w.hass,V=F._config??w.config;return F.isConnected&&!F.editMode&&!F.preview&&H?.connection===t&&H?.user?.id===e&&!!H?.user?.is_admin===w.admin&&V?.reactions===w.options},k=()=>{if(N&&T(N))return N;N=void 0;for(let w of c)if(T(w)){N=w;break}return N},z=()=>!E&&!M&&t.connected!==!1&&!!k(),C=(w,F)=>{w.warning!==F&&(w.warning=F,i.console.warn("Signature Reactions [règle "+w.number+"]: "+F))},I=w=>{if(w)try{Promise.resolve(w()).catch(()=>{})}catch{}},q=w=>{l(w.delayTimer),w.delayTimer=void 0,w.generation++;for(let F of[...m])F.entry===w&&F.cancel()},X=(w,F,H)=>{let V=f.get(w);V||(V={active:!0,callbacks:new Set([H])},f.set(w,V),Promise.resolve(t.subscribeMessage(rt=>{if(V.active&&!E)for(let gt of V.callbacks)gt(rt)},F)).then(rt=>{V.active?V.unsubscribe=rt:I(rt)}).catch(()=>{if(!(!V.active||E))for(let rt of d)rt.subscription===w&&C(rt,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),V.callbacks.add(H)},G=w=>{w.defaultPrevented||w.detail?.[ao]?.()},K=(w,F,H)=>{let V=k();if(!z()||!V||!w?.action||w.action==="none"||w.action==="navigate"&&!ct(w.navigation_path))return;let rt={action:"tap",config:{entity:V.config.entity,tap_action:w}},gt=g();rt[$i]=()=>z()&&T(V)&&g()===gt&&(!H||H()),F&&(rt[ao]=F),V.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:rt}))},J=w=>typeof w=="string"?oo(w):w&&typeof w=="object"&&Object.values(w).some(J),ot=async(w,F,H,V)=>{if(!V)return F;let rt=!1,gt=w.data,jt=async wt=>Array.isArray(wt)?Promise.all(wt.map(jt)):wt&&typeof wt=="object"?Object.fromEntries(await Promise.all(Object.entries(wt).map(async([Zt,ft])=>[Zt,await jt(ft)]))):typeof wt!="string"||!oo(wt)?wt:new Promise(Zt=>{let ft={active:!0,entry:w};m.add(ft);let Ae=Vt=>{ft.active&&(ft.active=!1,l(ft.timer),m.delete(ft),I(ft.unsubscribe),Zt(Vt))};ft.cancel=()=>{rt=!0,Ae(void 0)},ft.timer=s(ft.cancel,1e4),Promise.resolve(t.subscribeMessage(Vt=>{Vt?.error||!z()||H!==w.generation?ft.cancel():Ae(Vt?.result)},{type:"render_template",template:wt,variables:{event:{data:gt},user_id:e},report_errors:!0})).then(Vt=>{ft.active?ft.unsubscribe=Vt:I(Vt)}).catch(ft.cancel)}),Jt=await jt(F);return rt?(z()&&H===w.generation&&C(w,"paramètre Jinja invalide ou indisponible ; action annulée."),null):Jt},zt=()=>{p&&(l(p.timer),p=null)},it=()=>{for(let w of u)p&&(l(w.idleTimer),w.idleTimer=void 0),!w.idleTimer&&!w.idleFired&&!p&&!E&&(w.idleTimer=s(()=>{if(w.idleTimer=void 0,o.now()<A+w.idleAfter){it();return}z()&&(w.idleFired=!0,x=!0,ht(w,{}))},Math.max(0,A+w.idleAfter-o.now())))},lt=()=>{let w=p;if(!(!w||!z())){if(zt(),!w.expected||g()===w.expected){let F=w.entry.generation;K(w.action,void 0,()=>w.entry.generation===F)}A=o.now(),it()}},ct=w=>{if(typeof w!="string"||!w||!/^(\/|\?|#)/.test(w)||w.startsWith("//"))return null;try{let F=new URL(w,a.location.href);return F.origin===a.location.origin?F.pathname+F.search+F.hash:null}catch{return null}},et=async w=>{if(!z())return;let{rule:F}=w,H=w.generation,V=await ot(w,F.action,H,w.actionTemplate),rt=w.returnAfter||F.return_on_false,gt=rt&&(F.return_mode==="action"||!!F.return_action),jt=gt?await ot(w,F.return_action,H,w.returnTemplate):null;if(!z()||H!==w.generation||!V||gt&&!jt)return;let Jt=V.action==="navigate"?ct(V.navigation_path):null;if(V.action==="navigate"&&!Jt){C(w,"destination interne invalide.");return}let wt=rt?p?.entry===w?p.origin:g():void 0,Zt=w.returnAfter,ft=()=>H===w.generation;if(!rt){K(V,void 0,ft),A=o.now(),it();return}let Ae=!1;K(V,()=>{if(Ae||!z()||H!==w.generation)return;if(Ae=!0,!Jt&&!gt){C(w,"le retour précédent nécessite une action de navigation.");return}let Vt=gt?jt:{action:"navigate",navigation_path:wt,navigation_replace:!0};zt(),p={entry:w,origin:wt,expected:Jt,action:Vt,deadline:Zt?o.now()+Zt:0},Zt&&(p.timer=s(lt,Zt)),A=o.now(),it()},ft)},ht=(w,F)=>{if(!z())return;q(w),w.data=F;let H=w.generation,V=w.delay;V?w.delayTimer=s(()=>{w.generation===H&&et(w)},V):et(w)},Bt=(w,F)=>{if(F?.error){q(w),w.seeded=!1,w.initial=!1,C(w,"template invalide ; aucune action exécutée.");return}let H=w.onChange?y(F?.result):h(F?.result),V=H!==null&&H!==!1,rt=w.value,gt=w.seeded,jt=w.initial!==!1;w.initial=!1,(V||!w.onChange)&&(w.value=H),w.seeded=!0,z()&&(V&&(gt?H!==rt:jt&&w.rule.fire_on_load===!0)&&ht(w,{}),V||(q(w),w.rule.return_on_false&&p?.entry===w&&lt()))},j=()=>{z()&&p?.expected&&g()!==p.expected&&(zt(),A=o.now(),it())},B=w=>{if(!(w.isTrusted===!1||!z())&&(A=o.now(),x)){x=!1;for(let F of u)F.idleFired=!1;it()}},U=()=>{M=!0;for(let w of d)w.seeded=!1,w.initial=!1,q(w)},Y=()=>{M=!1;for(let w of d)w.seeded=!1;p?.deadline&&(l(p.timer),p.timer=s(lt,Math.max(0,p.deadline-o.now()))),A=o.now(),it()},st=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],At={add(w){l(L),c.add(w),Lt&&w.host.addEventListener("hass-action",G),p?.deadline&&p.deadline<=o.now()&&(l(p.timer),p.timer=s(lt,0)),p||it()},remove(w,F){c.delete(w),Lt&&w.host.removeEventListener("hass-action",G),N===w&&(N=void 0),c.size||(l(L),F?At.dispose():L=s(()=>At.dispose(),2e4))},dispose(){if(!E){E=!0,l(L),zt();for(let w of d)q(w),l(w.idleTimer);for(let w of f.values())w.active=!1,I(w.unsubscribe);for(let w of[...m])w.cancel();if(u.length)for(let w of st)a.removeEventListener(w,B,S);Lt&&(a.removeEventListener("location-changed",j),a.removeEventListener("popstate",j),a.removeEventListener("hashchange",j)),t.removeEventListener?.("disconnected",U),t.removeEventListener?.("ready",Y);for(let w of c)w.host.removeEventListener("hass-action",G);c.clear(),N=void 0,r()}}};for(let w of n){let F=w.trigger==="idle"?b(w.seconds):0,H={rule:w,number:d.length+1,generation:0,seeded:!1,onChange:w.on_change===!0,delay:b(w.delay),returnAfter:b(w.return_after),idleAfter:F,actionTemplate:J(w.action),returnTemplate:J(w.return_action)};d.push(H),w.trigger==="idle"&&u.push(H)}let Lt=d.some(w=>w.returnAfter||w.rule.return_on_false),qt=!1;if(At.start=w=>{if(!(E||qt)){if(w.hass.user?.id!==e){At.dispose();return}qt=!0;for(let F of d)if(F.rule.trigger!=="idle"){if(F.rule.trigger==="template"){if(typeof F.rule.template!="string"||!F.rule.template.trim())continue;F.subscription="template:"+F.rule.template,X(F.subscription,{type:"render_template",template:F.rule.template,variables:{user_id:e},report_errors:!0},H=>Bt(F,H));continue}w.hass.user?.is_admin&&(F.subscription="event:"+F.rule.event_type,X(F.subscription,{type:"subscribe_events",event_type:F.rule.event_type},H=>{z()&&k()?.hass.user?.is_admin&&_(H?.data,F.rule.event_data)&&ht(F,H.data||{})}))}}},u.length)for(let w of st)a.addEventListener(w,B,S);return Lt&&(a.addEventListener("location-changed",j),a.addEventListener("popstate",j),a.addEventListener("hashchange",j)),t.addEventListener?.("disconnected",U),t.addEventListener?.("ready",Y),At}var lo=({root:t,lang:e,available:n=()=>!0,onSubmit:i,onDismiss:r=()=>{}})=>{let a=e.startsWith("fr"),o=a?"Code requis":"PIN required",s=a?"Code PIN":"PIN",l=a?"Valider":"Confirm",c=a?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",o),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(k=>'<button type="button" data-digit="'+k+'">'+k+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let u=d.querySelector("form"),f=d.querySelector("input"),m=d.querySelector(".signature-pin-error"),b=d.querySelector("[data-reveal]"),g=d.querySelector("[data-clear]"),h=[...d.querySelectorAll("[data-digit]")],y=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=o,f.setAttribute("aria-label",s),f.placeholder=s,d.querySelector("[data-close]").setAttribute("aria-label",a?"Annuler":"Cancel"),g.setAttribute("aria-label",a?"Effacer le code":"Clear PIN"),b.setAttribute("aria-label",c),y.setAttribute("aria-label",l),f.inputMode="none",f.readOnly=!0;let _=!1,S=!1,E=!1,L=()=>/^[0-9]+$/.test(f.value),A=()=>{f.disabled=b.disabled=_||S,h.forEach(k=>{k.disabled=_||S}),g.disabled=_||S||!f.value,y.disabled=_||S||!L()},M=()=>{f.type="password",b.setAttribute("aria-pressed","false"),b.setAttribute("aria-label",c)},p=()=>{E||(E=!0,f.value="",M(),d.open&&d.close(),d.remove(),r())},N=k=>{!_&&!S&&!E&&(f.value+=k,A(),f.focus())};h.forEach(k=>k.addEventListener("click",()=>N(k.dataset.digit))),g.addEventListener("click",()=>{f.value="",A(),f.focus()}),f.addEventListener("input",A),b.addEventListener("click",()=>{let k=f.type==="password";f.type=k?"text":"password",b.setAttribute("aria-pressed",String(k)),b.setAttribute("aria-label",k?a?"Masquer le code":"Hide PIN":c),f.focus()}),d.addEventListener("keydown",k=>{if(k.key==="Escape"){k.preventDefault(),k.stopPropagation(),p();return}_||S||k.ctrlKey||k.metaKey||k.altKey||(/^[0-9]$/.test(k.key)?(k.preventDefault(),N(k.key)):["Backspace","Delete"].includes(k.key)?(k.preventDefault(),f.value=k.key==="Delete"?"":f.value.slice(0,-1),A()):k.key==="Enter"&&k.target===f&&(k.preventDefault(),y.disabled||u.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",p);let x=k=>{let{left:z,right:C,top:I,bottom:q}=d.getBoundingClientRect();return k.target===d&&(k.clientX<z||k.clientX>C||k.clientY<I||k.clientY>q)},T=!1;d.addEventListener("pointerdown",k=>{T=x(k)}),d.addEventListener("pointercancel",()=>{T=!1}),d.addEventListener("click",k=>{let z=T&&x(k);T=!1,z&&(k.preventDefault(),k.stopPropagation(),p())}),d.addEventListener("cancel",k=>{k.preventDefault(),p()}),d.addEventListener("close",p),u.addEventListener("submit",async k=>{if(k.preventDefault(),E||_||S||!L()||!u.reportValidity())return;if(!n()){f.value="",m.textContent=a?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,S=!0,A();return}_=!0,m.hidden=!0;let z=f.value;f.value="",M(),A();try{let C=await i(z);if(E)return;C?(m.textContent=C,m.hidden=!1):p()}catch{if(E)return;m.textContent=a?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{_=!1,E||(A(),f.focus())}}),A(),t.append(d);try{d.showModal(),f.focus()}catch{p()}return{dialog:d,dismiss:p}},Ki=`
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
`;var Ke=new WeakMap,co=["hass-action","hass-more-info"];function uo(t,e,n){return!t||t.enabled===!1||Array.isArray(t.users)&&t.users.length&&e&&!t.users.includes(e)?!1:t.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(t.sub_buttons)||!t.sub_buttons.length||t.sub_buttons.some(i=>String(i)===String(n)))}function Ji(t,e){let n=0,i=!0;for(let r=e;r;r=r.parentNode??r.host)if(!n&&r.dataset?.pinIndex&&(n=Number(r.dataset.pinIndex)||0),(r.hidden||r.disabled||r.getAttribute?.("aria-disabled")==="true")&&(i=!1),r===t)return{index:n,available:i&&t.isConnected};return{index:0,available:!1}}var Fl=[...new Set([...Ki.matchAll(/var\((--[\w-]+)/g)].map(t=>t[1]))];function Dl(t){let e=document.createElement("div");e.style.display="contents";let n=getComputedStyle(t);for(let a of Fl)e.style.setProperty(a,n.getPropertyValue(a));let i=e.attachShadow({mode:"open"}),r=document.createElement("style");return r.textContent=Ki,i.append(r),t.ownerDocument.body.append(e),{root:i,wrapper:e}}function Ol(t,e,n,i){let{host:r,options:a,user:o}=t,{index:s,available:l}=Ji(r,e);if(!l)return;if(!uo(a,o,s))return n();if(t.pending){if(!t.pending.current||t.pending.current())return;t.pending.dismiss()}let{root:c,wrapper:d}=Dl(r),u=t.hass.language||t.hass.locale?.language||"en",f=u.startsWith("fr"),m=a.code_hash??(/^[0-9]+$/.test(String(a.code??""))?ge(String(a.code)):null),b={};return t.pending=b,new Promise((g,h)=>{let y=()=>{let E=Ji(r,e);return Ke.get(r)===t&&t.pending===b&&E.available&&E.index===s&&(!i||i())&&(!r.hass||r.hass.user?.id===o&&r.hass.connection===t.connection)};b.current=y;let S=lo({root:c,lang:u,available:y,onDismiss:()=>{t.pending===b&&(t.pending=void 0),d.remove(),g()},onSubmit:E=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return f?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(ge(E)!==m.toLowerCase())return f?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!y())return f?"Commande expirée.":"Action expired.";try{g(n())}catch(L){h(L)}}});b.dismiss=S.dismiss})}function Zi(t){let e=Ke.get(t);if(e){Ke.delete(t),e.pending?.dismiss();for(let n of co)t.removeEventListener(n,e.intercept,!0)}}function po(t,e,n){let i=e.pin??e.signature_pin,r=Ke.get(t);if(r&&r.config===e&&r.user===n.user?.id&&r.connection===n.connection){r.hass=n;return}if(Zi(t),!i||i.enabled===!1)return;let a=new WeakSet,o={host:t,options:i,config:e,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(a.delete(s))return;let l=s.composedPath()[0],{index:c}=Ji(t,l);if(!uo(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let d=structuredClone(s.detail);if(d&&typeof d=="object")for(let u of Object.getOwnPropertySymbols(s.detail))d[u]=s.detail[u];Ol(o,l,()=>{let u=new CustomEvent(s.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});a.add(u),l.dispatchEvent(u)},d?.[$i])},Ke.set(t,o);for(let s of co)t.addEventListener(s,o.intercept,!0)}var Fn=new WeakMap,mo=new WeakMap,fo=(t,e)=>!Array.isArray(t)||!t.length||t.includes(e);function Gi(t){return Array.isArray(t)?t.map(Gi):t&&typeof t=="object"?Object.fromEntries(Object.keys(t).sort().map(e=>[e,Gi(t[e])])):t}function Rl(t,e,n){let i=new Map;for(let r of Array.isArray(t.rules)?t.rules:[]){if(!r||r.enabled===!1||!fo(r.users,e)||r.trigger==="event"&&(!n||typeof r.event_type!="string"||!r.event_type.trim())||!["event","template","idle"].includes(r.trigger)||!r.action?.action||r.trigger==="template"&&(typeof r.template!="string"||!r.template.trim())||r.trigger==="idle"&&!(Number(r.seconds)>0&&Number.isFinite(Number(r.seconds))))continue;let{id:a,name:o,users:s,enabled:l,...c}=r;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(Gi(c));i.has(d)||i.set(d,c)}return i}function Xi(t,e){let n=Fn.get(t);n&&(Fn.delete(t),n.session?.remove(n,e))}function ho(t){Xi(t,!1)}function go(t,e,n){let i=e?.reactions,r=n?.user?.id,a=!!n?.user?.is_admin,o=n?.connection;if(!t.isConnected||t.editMode||t.preview||!i||i.enabled===!1||!r||!o||!fo(i.users,r)){Xi(t,!0);return}let s=Fn.get(t);if(s&&s.connection===o&&s.user===r&&s.admin===a&&s.options===i){s.config=e,s.hass=n;return}let l=Rl(i,r,a),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===r&&s.admin===a&&s.signature===c){Object.assign(s,{config:e,options:i,hass:n});return}Xi(t,!0);let d={host:t,hass:n,config:e,options:i,user:r,admin:a,connection:o,signature:c};if(Fn.set(t,d),!l.size)return;let u=mo.get(o);u||mo.set(o,u=new Map);let f=JSON.stringify([r,c]),m=u.get(f);if(!m){let b=t.ownerDocument?.defaultView||window;m=so(o,r,[...l.values()],b,()=>{u.get(f)===m&&u.delete(f)}),u.set(f,m)}d.session=m,m.add(d),m.start(d)}var Wl={daily_history:er,compact:rn,square:fr,activities:ri,room:Hr,panel:Ur,header:ka,navigation:Sa,weather:za,wind_rose:Na,flow:Ra,energy_balance:Pi,hue:ro,irrigation:Ui},Bl={daily_history:Bn,compact:an,activities:zr,room:hn,panel:hn,header:vn,navigation:vn,weather:Ca,wind_rose:La,flow:Ln,energy_balance:Ln,hue:Se,irrigation:Se},ql=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t);function Vl(t,e){let n=["header","navigation"].includes(e)?Ni(t):void 0,i=new Set([...dt(t),...Ze(t,n)]),r=new Set,a=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(a=!0),s.condition==="screen"&&typeof s.media_query=="string"&&r.add(s.media_query);for(let[l,c]of Object.entries(s))["pin","reactions","signature_pin","signature_reactions"].includes(l)||(ql(c)?i.add(c):typeof c=="object"&&o(c))}}return o(t),{ids:[...i],queries:r,location:a}}var Yi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(e,n=[],i=[]){return nr(this.kind,e,n,i)}setConfig(e){let n=this.constructor.kind;ir(e,n),this._stop(),this._config=e,this._fields=Mr(e),this._watch=Vl(e,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(e){this._editMode!==e&&(this._editMode=e,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(e){this._preview!==e&&(this._preview=e,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(e){this._hass=e,this._schedule()}getCardSize(){return{square:2,room:2,panel:3,wind_rose:4,flow:5}[this.constructor.kind]??1}getGridOptions(){return rr(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),ho(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let e of this._listeners)e();this._listeners=[],Bl[this.constructor.kind]?.(this.shadowRoot),Zi(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let e=this._hass,n=this.constructor.kind,i=this._last,r=this._dirty;this._dirty=!1;let a=!this._templates||this._connection!==e.connection;if(a){if(this._stop(),this._connection=e.connection,this._templates=Lr(this._config,this._fields,e.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,!["activities","header","navigation"].includes(n)){let s=()=>{this._dirty=!0,this._schedule()};this._listeners.push(Qi(this._config,e.connection,s))}if(n!=="activities")for(let s of this._watch.queries){let l=matchMedia(s),c=()=>{this._dirty=!0,this._schedule()};l.addEventListener("change",c),this._listeners.push(()=>l.removeEventListener("change",c))}}if(po(this,this._config,e),go(this,this._config,e),!a&&!r&&i&&e.connection===i.connection&&e.language===i.language&&e.locale===i.locale&&e.themes===i.themes&&e.user===i.user&&e.entities===i.entities&&e.config===i.config&&e.localize===i.localize&&(!this._watch.location||e.states===i.states)&&this._watch.ids.every(s=>e.states[s]===i.states[s]))return;this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&Gn(this._config,this._renderConfig));let o=this._renderConfig.styles||"";o!==this._styles&&(this._styles=o,(o||this._sheet)&&(this._sheet??=new CSSStyleSheet,this._sheet.replaceSync(o),this.shadowRoot.adoptedStyleSheets=o?[this._sheet]:[])),this._last=e,Wl[n](this.shadowRoot,this._renderConfig,e,this._config)}},bo=window.customCards??=[],yo=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[t,[e,n,i,r]]of Object.entries(qn)){let a=Vn(t);customElements.get(a)||customElements.define(a,class extends Yi{static kind=t}),bo.some(o=>o.type===a)||bo.push({type:a,get name(){return"Signature "+(yo()?e:n)},get description(){return yo()?i:r},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
