/*! Signature Cards v2.0.0 | GPL-3.0-only */
function Ka(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let r=typeof i=="string"&&e.states?.[i];return r?[i,r.state]:[i]})}function En(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var Ja=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function it(e){return typeof e?.condition=="string"&&(!Ja.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function rt(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:c,...d}=e;return c.length&&(d.weekday=c),d}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:r,...a}=e,s=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+r,u=c=>({...a,entity_id:c,value_template:l});return Array.isArray(s)?{condition:"or",conditions:s.map(u)}:u(s)}function Za(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function Ga(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function zn(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let r=t.condition??"state";if(it(t))return i?i(t):Xa(e.connection,t,n);if(["and","or","not"].includes(r)){if(!Array.isArray(t.conditions))return;let s=t.conditions.filter(l=>l?.enabled!==!1).map(l=>zn(e,l,n,i));if(r==="and")return Za(s);let o=Ga(s);return r==="not"&&o!==void 0?!o:o}if(r==="view_columns")return!0;if(r==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(r==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(r==="location"){let s=e.user?.id,o=s&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===s);return!!o&&Array.isArray(t.locations)&&t.locations.includes(o.state)}let a=t.entity??t.entity_id??n;if(r==="state"){if(typeof a!="string")return;let s=e.states?.[a],o=s&&t.attribute?s.attributes?.[t.attribute]:s?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=Ka(e,t.state??t.state_not).some(u=>o!=null&&u!=null&&String(o)===String(u));return t.state!=null?l:!l}if(r==="numeric_state"){if(t.above==null&&t.below==null)return;let s=t.below==null?1/0:En(e,t.below),o=t.above==null?-1/0:En(e,t.above);return(Array.isArray(a)?a:[a]).some(l=>{let u=e.states?.[l],c=En(e,t.attribute?u?.attributes?.[t.attribute]:u?.state);return Number.isFinite(c)&&c>o&&c<s})}}function we(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(r=>zn(e,r,n,i)===!0):typeof t=="object"&&zn(e,t,n,i)===!0}var Mn=new WeakMap;function Xa(e,t,n){return Mn.get(e)?.get(JSON.stringify(rt(t,n)))?.result}function ji(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=Mn.get(t);i||Mn.set(t,i=new Map);let r=new Set;function a(o,l){if(!o||typeof o!="object"||o.enabled===!1)return;if(Array.isArray(o)){o.forEach(f=>a(f,l));return}if(!it(o)){a(o.conditions,l);return}let u=rt(o,l),c=JSON.stringify(u);if(r.has(c))return;r.add(c);let d=i.get(c);d||(d={listeners:new Set},i.set(c,d),d.subscription=Promise.resolve().then(()=>t.subscribeMessage(f=>{if(!(typeof f.result!="boolean"||d.result===f.result)){d.result=f.result;for(let m of d.listeners)m()}},{type:"subscribe_condition",condition:u})).catch(()=>{})),d.listeners.add(n)}function s(o,l){if(!o||typeof o!="object")return;if(Array.isArray(o)){o.forEach(c=>s(c,l));return}let u=o.entity||l;a(o.visibility??o.conditions,u);for(let c of["main","bottom","group","buttons","sub_buttons","sub_button","information"])s(o[c],u)}for(let o of["sub_buttons","sub_button","information"])s(e[o],e.entity);return()=>{for(let o of r){let l=i.get(o);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(o),l.subscription.then(u=>u?.()).catch(()=>{})))}}}function _(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function W(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function je(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var Rt=new Map,Ln=36e5,Ya=24*Ln;function _e(e,t,n=0){let i=Rt.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},Rt.size>=32&&Rt.clear(),Rt.set(t,i));let r=l=>{let u=i.formatter.formatToParts(l),c=d=>Number(u.find(f=>f.type===d).value);return Date.UTC(c("year"),c("month")-1,c("day"))},a=r(e)+n*Ya;if(i.dates.has(a))return i.dates.get(a);let s=(a-36*Ln)/1e3,o=(a+36*Ln)/1e3;for(;s+1<o;){let l=Math.floor((s+o)/2);r(l*1e3)<a?s=l:o=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(a,o*1e3),o*1e3}var xt=new WeakMap,Ii=new WeakMap,Qa=`
:host{display:block;color:var(--primary-text-color)}
table{width:100%;border-spacing:0;font:inherit;font-size:13px;font-variant-numeric:tabular-nums}
caption{text-align:start;font-weight:600;font-size:14px}
.heading{display:flex;align-items:center;justify-content:space-between;min-height:34px}
th,td{padding:5px 6px;text-align:start}th:last-child,td:last-child{text-align:end}
button{color:inherit;background:var(--secondary-background-color);border:0;border-radius:50%;min-width:34px;min-height:34px;cursor:pointer}
[hidden]{display:none!important}.message{text-align:center!important}
`;async function eo(e,t,n){let i=e.config?.time_zone||"UTC",r=Math.min(366,Math.max(1,Math.trunc(Number(t.days)||30))),a=_e(n,i),s=_e(n,i,1-r),o=m=>new Date(m).toISOString(),l={types:["change"]};t.units&&(l.units=t.units);let[u,c]=await Promise.all([s===a?{}:e.callWS({type:"recorder/statistics_during_period",statistic_ids:[t.entity],period:"day",start_time:o(s),end_time:o(a-1),...l}),e.callWS({type:"recorder/statistic_during_period",statistic_id:t.entity,fixed_period:{start_time:o(a),end_time:o(n)},...l})]);if(!u||typeof u!="object"||Array.isArray(u)||!c||typeof c!="object"||Array.isArray(c))throw Error("Invalid recorder response");let d=u[t.entity]??[];if(!Array.isArray(d))throw Error("Invalid daily statistics");let f=d.map(({start:m,change:g})=>({start:typeof m=="number"?m:Date.parse(m),change:g})).filter(m=>m.start>=s&&m.start<a);return f.push({start:a,change:c.change}),f.filter(m=>Number.isFinite(m.change)&&(!t.positive_only||m.change>0)).sort((m,g)=>g.start-m.start)}function to(e,t,n,i){let r=e.connection||e,a=Ii.get(r);a||Ii.set(r,a=new Map);let s=JSON.stringify([t.entity,t.days,t.units,t.positive_only,e.config?.time_zone,i]),o=a.get(s);if(o&&n-o.at<3e4)return o.result;a.size>=64&&a.delete(a.keys().next().value);let l=eo(e,t,n);return a.set(s,{at:n,result:l}),l}function no(e){let t=_("style");t.textContent=Qa;let n=_("table","history"),i=_("caption","",n),r=_("div","heading",i),a=_("span","title",r),s=_("button","toggle",r),o=_("tr","",_("thead","",n)),l=_("th","",o),u=_("th","",o);l.scope=u.scope="col";let c=_("tbody","",n);e.replaceChildren(t,n);let d={root:e,expanded:!1};function f(){let{hass:g,config:b,rows:h}=d,x=g.locale?.language||g.language||"en",k=x.startsWith("fr");W(a,b.name||g.states?.[b.entity]?.attributes.friendly_name||b.entity),W(l,b.date_label||"Date"),W(u,b.value_label||(k?"Variation":"Change"));let S=Math.max(1,Math.trunc(+b.visible_rows||5));if(s.hidden=!h||h.length<=S,s.textContent=d.expanded?"⌃":"⌄",s.setAttribute("aria-expanded",String(d.expanded)),s.setAttribute("aria-label",d.expanded?k?"Replier":"Collapse":k?"Tout afficher":"Show all"),c.replaceChildren(),!h?.length){let M=_("td","message",_("tr","",c));M.colSpan=2,W(M,d.failed?k?"Historique indisponible":"History unavailable":h?k?"Aucun historique":"No history":k?"Chargement de l’historique…":"Loading history…");return}let E=new Intl.DateTimeFormat(x,{timeZone:g.config?.time_zone||"UTC",day:"numeric",month:"short",year:"numeric"}),L=new Intl.NumberFormat(x,{minimumFractionDigits:2,maximumFractionDigits:2}),A=b.unit??g.states?.[b.entity]?.attributes.unit_of_measurement??"";for(let M of d.expanded?h:h.slice(0,S)){let p=_("tr","",c);W(_("td","",p),E.format(M.start));let T=M.change>0&&M.change<.005?"<"+L.format(.01):L.format(M.change);W(_("td","",p),[T,A].filter(Boolean).join(" "))}}async function m(){if(clearTimeout(d.timer),!d.config?.entity||d.config.popup&&!e.host.preview&&!e.host.editMode&&location.hash!==d.config.popup||d.pending)return;let g=Date.now(),b=g-(d.lastRead||0),h=d.hass.states?.[d.config.entity]?.last_updated,x=d.failed?6e4:h!==d.stamp?3e4:3e5,k=d.hass.config?.time_zone||"UTC",S=_e(g,k);if(d.today===S&&b<x){d.timer=setTimeout(m,Math.min(x-b,_e(g,k,1)-g));return}d.today=S,d.pending=!0,d.lastRead=g,d.stamp=h;try{d.rows=await to(d.hass,d.config,g,S),d.failed=!1}catch{d.rows=[],d.failed=!0}xt.get(e)===d&&(d.pending=!1,f(),m())}s.addEventListener("click",()=>{d.expanded=!d.expanded,f()});for(let g of["hashchange","location-changed","popstate"])window.addEventListener(g,m);return d.paint=f,d.refresh=m,d.dispose=()=>{clearTimeout(d.timer);for(let g of["hashchange","location-changed","popstate"])window.removeEventListener(g,m)},xt.set(e,d),d}function Nn(e){xt.get(e)?.dispose(),xt.delete(e)}function Fi(e,t,n){let i=xt.get(e);(!i||i.config!==t)&&(Nn(e),i=no(e)),i.config=t,i.hass=n,t.entity||(i.rows=[]),i.paint(),i.refresh()}var Tn={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],energy_balance:["Bilan énergétique","Energy Balance","Répartition de la consommation du jour.","Breakdown of today’s energy consumption."],daily_history:["Historique journalier","Daily History","Variations quotidiennes d’un compteur.","Daily changes of a cumulative sensor."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."],irrigation:["Arrosage","Irrigation","Programme et historique des arrosages.","Irrigation schedule and history."]},Pn=e=>"signature-"+e.replaceAll("_","-"),io=new Map(Object.keys(Tn).map(e=>["custom:"+Pn(e),e])),ke=e=>io.get(e?.type),Wt=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Oi(e,t,n=[],i=[]){let r=t?.states??{},a=[...new Set([...n,...i,...Object.keys(r)])].filter(Wt),s=c=>a.find(d=>d.startsWith(c+".")),o=c=>a.find(d=>r[d]?.attributes?.device_class===c),l=(c,d="entity")=>c?{[d]:c}:{},u=c=>c.startsWith("sensor.")&&["total","total_increasing"].includes(r[c]?.attributes?.state_class);switch(e){case"compact":return l(n.find(Wt)??s("sensor")??a[0]);case"square":case"panel":return l(s("sensor")??a[0]);case"room":return{...l(o("temperature"),"temperature_entity"),...l(o("humidity"),"humidity_entity")};case"activities":{let c=s("media_player")??a[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",path:c&&c!=="/"?c:"/lovelace/0"}]}}case"weather":return l(s("weather"));case"wind_rose":return l(a.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=o("power");return c?{slots:{2:{primary:c}}}:{}}case"energy_balance":{let c=a.find(d=>u(d)&&r[d].attributes.device_class==="energy");return c?{imports:[c]}:{}}case"daily_history":return l(a.find(u));case"hue":return l(s("light"));case"irrigation":return l(s("calendar"),"calendar")}}function Di(e,t=ke(e)){let n=ke(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!Wt(e.entity))throw Error("Signature Cards: invalid entity.");if(e.styles!=null&&typeof e.styles!="string")throw Error("Signature Cards: styles must be CSS text.");if(e.range){let{entity:i,min:r,max:a,step:s=1,end_value:o}=e.range;if(!["compact","hue","irrigation"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(i)||![r,a,s].every(Number.isFinite)||s<=0||r>=a||o!=null&&(!i.startsWith("input_text.")||typeof o!="string"||!o.length||!Number.isInteger((a-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(i=>!Wt(i?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function Ri(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.commands_only||t.range||t.multiline||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(r=>/^bottom-/.test(r?.group_name??"")))||["activities","energy_balance"].includes(e)||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var Wi={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function $(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Wi,i)?`var(--${i}-color, ${Wi[i]})`:globalThis.CSS?.supports("color",n)?n:t}function D(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function ro(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,r=>r+r).join("")),t.match(/../g).map(r=>Number.parseInt(r,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(r=>r<=255)?i.map(Math.round):null}function ao(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=[];for(let s of e.values){let o=D(s?.value),l=ro(s?.color);o!==null&&l&&n.push({at:o,rgb:l})}if(!n.length)return null;n.sort((s,o)=>s.at-o.at);let i=D(t);if(i===null)return"var(--secondary-text-color, #888)";let r=s=>`rgb(${s.join(", ")})`,a=n[0];for(let s of n.slice(1)){if(i<=s.at){if(e.transition==="hard"||i<=a.at)return r(a.rgb);let o=(i-a.at)/(s.at-a.at);return r(a.rgb.map((l,u)=>Math.round(l+o*(s.rgb[u]-l))))}a=s}return r(a.rgb)}function ze(e,t,n,i){let r=n.states?.[i],a=t.color_thresholds,s=n.states?.[a?.entity||i],o=a?.attribute?s?.attributes?.[a.attribute]:s?.state,l=ao(a,o),u=$(t.color),c=l||$(t.background||t.color);e.style.color=l||$(t.icon_color,u),e.style.backgroundColor=l&&a.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${c} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let d=!r||["unknown","unavailable"].includes(r.state),f=D(t.icon_opacity);i&&d&&(f=D(t.icon_opacity_unavailable)??f),e.style.opacity=f===null?"":String(Math.max(0,Math.min(1,f)));let m=$(t.icon_border_color,"");e.style.boxShadow=m?`inset 0 0 0 2px ${m}`:""}var oo=/^[a-z0-9_]+\.[a-z0-9_]+$/,so=/^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,lo={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},co={active:"mdi:exclamation",pending:"mdi:clock-outline"},uo={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},Fn="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",On=new WeakMap,Bi=new WeakMap,jn=new WeakMap;function Rn(e){return typeof e=="string"&&oo.test(e)}function le(e){if(!e||typeof e!="object")return[];let t=On.get(e);if(t)return t;let n=new Set;function i(a){Rn(a)&&n.add(a)}function r(a,s){if(typeof a=="string"){if(so.test(s)&&i(a),/\{[\{%]|\$\{/.test(a)){for(let o of a.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(o[1]);for(let o of a.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(o[1])}}else if(Array.isArray(a))for(let o of a)r(o,s);else if(a&&typeof a=="object")for(let[o,l]of Object.entries(a))if(o==="alert_manager")for(let u of Object.keys(l?.entities||{}))i(u);else["cards","card","pin","signature_pin","reactions","signature_reactions"].includes(o)||r(l,o)}return i(e.entity),r(e,""),t=Object.freeze([...n]),On.set(e,t),t}function Dn(e,t){let n=e?.sensors?.[t];return Rn(n)?n:lo[t]}function vt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function Bt(e,t){let n=e?.alert_manager,i=ke(e),r=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),a=r?r.map(o=>vt(n,o?.alert_manager)):[];(!r||i==="header")&&a.push(n);let s=new Set;for(let o of a)o!==!1&&(s.add(Dn(o,"active")),s.add(Dn(o,"pending")));return[...s]}var qi={records:new Map,truncated:!1};function po(e,t,n){let i=t.states?.[n],r=e.get(n);if(!i)return e.delete(n),qi;if(r?.source===i)return r.index;let a=Number(i.state);if(!Number.isInteger(a)||a<=0)return e.delete(n),qi;let s=i.attributes?.alerts_revision;if(s!=null&&r?.revision===s&&r.count===a&&r.source.last_changed===i.last_changed)return r.source=i,r.index;let o=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let d of l){if(typeof d?.id!="string"||!Rn(d.entity_id))continue;let[f,m]=d.id.split(":");if(!f||!m)continue;let g=f==="rule"?null:f,b={id:d.id,pack:g,rule:g?null:m},h=o.get(d.entity_id);h?h.push(b):o.set(d.entity_id,[b])}let u=Number(i.attributes?.alerts_omitted)>0,c={records:o,truncated:u};return e.set(n,{source:i,revision:s,count:a,index:c}),c}function In(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function mo(e,t,n,i){let r=In(n?.entities,t);if(r?.exclude===!0)return null;let a=null;for(let l of e){if(Array.isArray(r?.exclude)&&r.exclude.includes(l.pack??l.rule))continue;let u,c;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(r?.packs||{},l.pack))continue;u=In(n?.packs,l.pack),c=In(r?.packs,l.pack)}let d=[c,r,u,n];i==="pending"&&d.find(f=>f?.ignore_pending!=null)?.ignore_pending===!0||(!a||l.id<a.record.id)&&(a={record:l,policies:d})}if(!a)return null;let s=uo[i],o=co[i];for(let l of a.policies.reverse()){s=$(l?.colors?.[i],s);let u=l?.icons?.[i];typeof u=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(u)&&(o=u)}return{id:a.record.id,entity:t,state:i,icon:o,color:s}}function qt(e,t,n=le(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let r=e.connection||e,a=Bi.get(r);a||Bi.set(r,a=new Map);let s=!1;for(let o of["active","pending"]){let l=po(a,e,Dn(i,o));s||=l.truncated;for(let u of n){let c=l.records.get(u);if(!c)continue;let d=mo(c,u,i,o);if(d)return{...d,truncated:s}}}return null}function ce(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=qt(e,t,n);if(!i)return null;let r=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),a=i.state==="active"?r?"Alerte active":"Active alert":r?"Alerte en attente":"Pending alert",s=document.createElement("span");s.className="signature-alert-badge",s.setAttribute("data-am-state",i.state),s.setAttribute("role","img"),s.setAttribute("aria-label",a),s.title=i.truncated?a+(r?" · Liste des alertes partielle":" · Partial alert list"):a,s.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",s.style.background=`var(--signature-alert-badge-background, ${Fn})`,s.style.boxShadow=`0 0 0 2px ${Fn}`,s.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let o=document.createElement("ha-icon");return o.setAttribute("icon",i.icon),o.setAttribute("aria-hidden","true"),o.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",s.append(o),s}function ye(e,t,n,i){let r=n?.alert_manager?.color_card===!0?qt(t,n,i):null,a=jn.get(e);if(!r){a&&e.style.backgroundColor===a.applied&&(e.style.backgroundColor=a.original),jn.delete(e);return}let s=a&&e.style.backgroundColor===a.applied?a.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${r.color} 16%, ${Fn})`,jn.set(e,{original:s,applied:e.style.backgroundColor})}function Wn(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(On.set(t,Object.freeze([...new Set([...le(e),...le(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>Wn(n,t.items?.[i])))}function Se(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let r=i.attributes[n];return r==null?"—":e.formatEntityAttributeValue?.(i,n)??String(r)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(r=>r!=null&&r!=="").join(" ")}function de(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function Vt(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function Vi(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return de(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let r=document.createElement("ha-state-icon");return r.hass=e,r.stateObj=i,r.setAttribute("aria-hidden","true"),r}function Ie(e,t,n={}){let i=n.illustration||n.image,r=typeof i=="object"&&i?i:{image:i},a=e?.themes?.darkMode,s=a==null?null:a?r.image_dark:r.image_light,o=e?.states?.[t]?.attributes.entity_picture,l=r.media_artwork===!0&&Vt(o),u=l||Vt(s)||Vt(r.image)||!i&&!n.icon&&Vt(o);if(!u)return Vi(e,t,n);let c=Math.min(16,Math.max(1,Math.trunc(Number(r.columns))||1)),d=Math.min(16,Math.max(1,Math.trunc(Number(r.rows))||1)),f=a?r.index_dark??r.index:r.index,m=Number(f??0),g=!l&&(c>1||d>1);if(g&&(!Number.isInteger(m)||m<0||m>=d*c||f==="")){let x=document.createElement("span");return x.dataset.artwork="empty",x.setAttribute("aria-hidden","true"),x}let b=document.createElement("img");b.alt="",b.draggable=!1,b.decoding="async";let h=document.createElement("span");if(h.dataset.artwork=g?"atlas":"image",h.setAttribute("aria-hidden","true"),h.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",b.addEventListener("error",()=>h.replaceChildren(Vi(e,t,n)),{once:!0}),g){let x=(k,S)=>S===1?0:Math.max(-50,Math.min(50,Number(k)||0));b.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(b.style,{width:c*100+"%",height:d*100+"%",left:-(m%c*100+x(a?r.offset_x_dark??r.offset_x:r.offset_x,c))+"%",top:-(Math.floor(m/c)*100+x(a?r.offset_y_dark??r.offset_y:r.offset_y,d))+"%"})}else b.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return b.src=u,h.append(b),h}function xe(e,t,n,i={action:"more-info"},r){let a=typeof i=="string"?{action:i}:i;return!a||a.action==="none"?void 0:(r?.getRootNode?.().host===t?r:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:a},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Bn=new WeakMap;function Q(e,t,n,i,r={}){let a=Bn.get(e);if(a){Object.assign(a,{hass:t,host:n,entityId:i,config:r});return}let s={hass:t,host:n,entityId:i,config:r};Bn.set(e,s);let o,l,u,c=!1,d=!1,f=h=>{let x=s.config[h+"_action"];return x&&x!=="none"&&x.action!=="none"},m=h=>{e.isConnected&&xe(s.hass,s.host,s.entityId,s.config[h+"_action"],e)},g=h=>{for(let x of h.composedPath()){if(x===e)break;if(x?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Bn.has(x))return!0}return!1},b=()=>{clearTimeout(o),u=null};e.addEventListener("pointerdown",h=>{g(h)||h.button!==0||h.isPrimary===!1||(b(),d=c=!1,u=[h.clientX,h.clientY],f("hold")&&(o=setTimeout(()=>{clearTimeout(l),l=null,c=!0,m("hold")},500)))}),e.addEventListener("pointermove",h=>{u&&Math.hypot(h.clientX-u[0],h.clientY-u[1])>8&&(d=!0,b())});for(let h of["pointercancel","pointerleave"])e.addEventListener(h,()=>{u&&(d=!0),b()});e.addEventListener("pointerup",b),e.addEventListener("contextmenu",h=>{!g(h)&&f("hold")&&h.preventDefault()}),e.addEventListener("click",h=>{if(!g(h)){if(h.stopPropagation(),c||d){c=d=!1;return}if(!f("double_tap")||h.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",h=>{!g(h)&&!h.repeat&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),h.stopPropagation(),m("tap"))}))}var at=`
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
`;function $e(e,t=_("button","select-face")){let n=!t.firstChild,i=n?_("span","selector-icon",t):null,r=n?_("span","caption",t):null,a=de("mdi:chevron-down");a.className="chevron",t.append(a),t.slot="trigger";let s=_("div","sub selector"),o=_("ha-dropdown","selector-dropdown",s);o.setAttribute("placement","bottom-end"),o.append(t);let l=_("select","selector-fallback",s),u,c,d,f=[],m;function g(h,x){if(!u||l.disabled||h===d||!u.options.includes(h))return;let{hass:k,id:S,domain:E,media:L}=u;xe(k,e,S,{action:"perform-action",perform_action:E+(L?".select_source":".select_option"),target:{entity_id:S},data:L?{source:h}:{option:h}},x)}o.addEventListener("wa-select",h=>g(h.detail?.item?.value,t)),l.addEventListener("change",()=>{let h=l.value;l.value=d,g(h,l)});function b(h,x,k,S=!1,E={}){let L=x?.split(".")[0],A=L==="media_player",M=h.states?.[x],p=M?.attributes?.[A?"source_list":"options"],T=Array.isArray(p)?p:[];u={hass:h,id:x,domain:L,media:A,options:T};let y=JSON.stringify(T);if(y!==c){for(let w of f)w.remove();f=T.map(w=>{let C=_("ha-dropdown-item");return C.setAttribute("value",w),W(C,w),C}),o.append(...f),l.replaceChildren(...T.map(w=>new Option(w,w))),c=y}d=(A?M?.attributes?.source:M?.state)??"",l.value=d;for(let w of f)w.toggleAttribute("selected",w.getAttribute("value")===d);l.disabled=t.disabled=S||!T.length||!["select","input_select","media_player"].includes(L)||["unknown","unavailable"].includes(M?.state),l.disabled&&o.open&&(o.open=!1);let N=k||M?.attributes?.friendly_name||x||"—";if(l.setAttribute("aria-label",N),t.setAttribute("aria-label",N),t.title=N,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n){let w=A?d:M&&Se(h,x);W(r,E.show_state===!1?E.name:w||E.name||N);let C=E.show_icon===!1?void 0:E.icon;C!==m&&(i.replaceChildren(...C?[de(C)]:[]),m=C),i.hidden=!C}}return{el:s,face:t,chevron:a,select:l,update:b}}var fo=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function Fe(e,t,n,i){let r=e.states?.[t],a=n?r?.attributes?.[n]:r?.state,s=D(a),o=s!==null,l=o&&!n?String(r?.attributes?.unit_of_measurement??""):"";if(o&&!n&&Number.isInteger(i)&&i>=0&&i<=6){let f=new Intl.NumberFormat(e.locale?.language||e.language,{maximumFractionDigits:i}).format(s);return{value:f,unit:l,text:l?`${f} ${l}`:f,numeric:o}}let u=String(Se(e,t,n)??"—"),c=l&&u.endsWith(l)?u.slice(0,-l.length).trimEnd():u,d=l&&!u.endsWith(l)?`${u} ${l}`:u;return{value:c,unit:l,text:d,numeric:o}}function Le(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let a=String(t);return fo.test(a)?{text:Fe(e,a).text,entity:a}:{text:a}}let i=t.entity||n,r=t.text==null?Fe(e,i,t.attribute).text:String(t.text);return t.name&&(r=`${t.name} · ${r}`),{text:`${t.prefix??""}${r}${t.suffix??""}`,entity:i}}var ho=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),go={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Ht(e){let t=e.entity?.split(".")[0],n=go[t]||(ho.has(t)?"toggle":"none");return e.controls===!1||e.controls==="none"?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":!e.controls||["auto","native"].includes(e.controls)||e.controls===n?n:"none"}function bo(e,t=!1,n="°C"){let i=e?.attributes||{};return t&&!Hi(e)?null:t?Vn(e,i.temperature,i.min_temp,i.max_temp,i.target_temp_step??(n==="°F"?1:.5)):Vn(e,e?.state,i.min,i.max,i.step)}function yo(e){let t=e?.attributes||{};return Vn(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function Vn(e,t,n,i,r){let[a,s,o,l]=[t,n,i,r].map(D);if([a,s,o,l].includes(null)||l<=0||s>o||["unavailable","unknown"].includes(e?.state))return null;let u=c=>Math.min(o,Math.max(s,Number((a+c*l).toFixed(10))));return{value:a,down:u(-1),up:u(1)}}function Hi(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function wt(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function ot(e,t){e.setAttribute("aria-label",t),e.title=t}function qn(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Oe(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Ut(e,t,n){let i=t.entity,r=i?.split(".")[0],a=Ht(t),s=[],o,l,u,c,d,f=()=>xe(o,n,i,{action:"more-info"}),m=(h,x={})=>xe(o,n,i,{action:"perform-action",perform_action:`${r}.${h}`,target:{entity_id:i},data:x}),g=h=>{o=h,l=o.states?.[i],u=!l||["unknown","unavailable"].includes(l.state);for(let x of s)x();e.hidden=![...e.children].some(x=>!x.hidden)};function b(h,x,k,S,E,L){let A=qn(e);return A.append(de(h)),A.addEventListener("click",S),s.push(()=>{ot(A,wt(o,x,k)),A.hidden=L?!L():!1,A.disabled=u||(E?!E():!1)}),A}if(a==="toggle"){let h=qn(e,"switch");h.setAttribute("role","switch"),h.addEventListener("click",()=>xe(o,n,i,{action:"toggle"})),s.push(()=>{ot(h,l?.attributes?.friendly_name||t.name||i),h.setAttribute("aria-checked",String(l?.state==="on")),h.disabled=u})}else if(["number","climate","humidity"].includes(a)){let E=function(M){if(c||!d||d[M]===d.value)return;c={before:d.value,timer:setTimeout(()=>{c=void 0,g(o)},5e3)};let p=d[M];g(o),m(`set_${k}`,{[k]:p})},h=a==="climate",x=a==="humidity",k=h?"temperature":x?"humidity":"value",S=()=>x?"%":h?o.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;s.push(()=>{d=x?yo(l):bo(l,h,S()),c&&c.before!==d?.value&&(clearTimeout(c.timer),c=void 0)});let L=()=>x?l?.attributes?.humidity!=null:!h||Hi(l);b("mdi:minus","Diminuer","Decrease",()=>E("down"),()=>d&&d.down!==d.value&&!c,L);let A=qn(e);A.addEventListener("click",f),s.push(()=>{A.hidden=!L();let M=d?.value;A.textContent=M==null?"—":`${new Intl.NumberFormat(o.locale?.language||o.language,{maximumFractionDigits:10}).format(M)}${S()?` ${S()}`:""}`,ot(A,`${wt(o,"Détails","Details")} · ${A.textContent}`)}),b("mdi:plus","Augmenter","Increase",()=>E("up"),()=>d&&d.up!==d.value&&!c,L)}else if(a==="cover"){let x=function(k){if(l?.attributes?.assumed_state)return!0;let S=D(l?.attributes?.current_position);return k?l?.state!=="opening"&&(S===null?l?.state!=="open":S<100):l?.state!=="closing"&&(S===null?l?.state!=="closed":S>0)},h=k=>Oe(l,k);b("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>x(!0),()=>h(1)),b("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>h(8)),b("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>x(!1),()=>h(2))}else if(a==="media"){let h=()=>l?.state==="playing",x=()=>["off","standby"].includes(l?.state),k=t.hide||{},S=()=>x()?"turn_on":"turn_off";b("mdi:power","Marche / arrêt","Power",()=>m(S()),null,()=>!k.power_button&&Oe(l,x()?128:256)),b("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!x(),()=>!k.previous_button&&Oe(l,16)),b("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!x(),()=>!k.next_button&&Oe(l,32));let E=()=>h()?Oe(l,1)?"media_pause":"media_stop":"media_play",L=b("mdi:play","Lecture","Play",()=>m(E()),()=>!x(),()=>!k.play_pause_button&&Oe(l,h()?4097:16384));s.push(()=>{let T=E(),y={media_pause:"pause",media_stop:"stop",media_play:"play"}[T];L.firstChild.icon=`mdi:${y}`;let N=T==="media_stop"?wt(o,"Arrêter","Stop"):h()?"Pause":wt(o,"Lecture","Play");ot(L,N)});let A=b("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!x(),()=>!k.volume_button&&Oe(l,8));s.push(()=>{let T=l?.attributes?.is_volume_muted===!0;A.firstChild.icon=T?"mdi:volume-off":"mdi:volume-high",A.setAttribute("aria-pressed",String(T)),T&&ot(A,wt(o,"Rétablir le son","Unmute"))});let M=()=>!k.volume_button&&Oe(l,1024)&&!Oe(l,4);b("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!x(),M),b("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!x(),M);let p=document.createElement("input");p.type="range",p.min="0",p.max="100",p.step="1",e.append(p),p.addEventListener("change",()=>{m("volume_set",{volume_level:Number(p.value)/100})===!1&&(p.value=String(Math.round((D(l?.attributes.volume_level)??0)*100)))}),s.push(()=>{let T=D(l?.attributes?.volume_level);p.hidden=k.volume_button===!0||!Oe(l,4),p.disabled=u||x()||T===null,p.matches(":active")||(p.value=String(Math.round((T??0)*100))),ot(p,"Volume"),p.setAttribute("aria-valuetext",`${p.value} %`)})}else if(a==="select"){let h=$e(n);e.append(h.el),s.push(()=>h.update(o,i,t.name,u,{...t,show_state:!0}))}return{update:g,dispose(){clearTimeout(c?.timer)}}}function Ui(e,t,n){let{entity:i,min:r,max:a,step:s=1,end_value:o,unit:l=""}=t,u=_("div","range",e),c=_("output","range-value",u),d=_("input","range-input",u),f=_("span","range-error",u);f.hidden=!0,f.setAttribute("role","alert"),d.type="range",d.min=r,d.max=o==null?a:a+s,d.step=s;let m,g,b=!1,h;function x(E){let L=E==null?"—":E===o?o:[E,l].filter(A=>A!=="").join(" ");u.style.setProperty("--range-fill",(Number(d.value)-r)/(Number(d.max)-r)*100+"%"),W(c,L),d.setAttribute("aria-valuetext",L)}let k=()=>o!=null&&Number(d.value)>a?o:d.value;function S(E){m=E;let L=m.states?.[i],A=L?.state;if(g!==void 0&&A===g&&(clearTimeout(h),g=void 0),d.disabled=!L||["unknown","unavailable"].includes(A)||g!==void 0,d.setAttribute("aria-label",t.label||L?.attributes?.friendly_name||i),g!==void 0||b)return;let M=A!=null&&A!==""&&Number.isFinite(Number(A));d.value=o!=null&&A===o?d.max:M?Math.min(Number(A),a):r,x(o!=null&&A===o||M?A:null)}d.addEventListener("input",()=>{b=!0,f.hidden=!0,x(k())});for(let E of["blur","pointercancel"])d.addEventListener(E,()=>{b=!1,S(m)});return d.addEventListener("change",()=>{b=!1;let E=k();if(E===m.states[i]?.state){S(m);return}let L=i.split(".")[0];if(xe(m,n,i,{action:"perform-action",perform_action:L+".set_value",target:{entity_id:i},data:{value:L==="input_text"?E:Number(E)}},d)===!1){S(m);return}g=E,d.disabled=!0,h=setTimeout(()=>{g=void 0,W(f,(m.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),f.hidden=!1,S(m)},8e3)}),{update:S,dispose(){clearTimeout(h)}}}var $t=`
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
${at}
input[type=range] { width:clamp(50px,15vw,80px); margin:0; accent-color:var(--accent); }
.mode-badge { position:absolute; display:grid; place-items:center; z-index:2; inset-inline-start:-4px; bottom:-4px; width:14px; height:14px; background:var(--surface); color:var(--primary-text-color); border:1px solid currentColor; border-radius:50%; font-size:9px; font-weight:700; line-height:1; pointer-events:auto; }
.mode-badge::after { content:''; position:absolute; inset:-15px; border-radius:50%; }
`;var Jt=new WeakMap,Kt={action:"more-info"},$i={action:"none"},xo=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function vo(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let a={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:a||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&xo.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function wo(e,t){let{fill:n,entity:i}=t;if(!n||n.enabled===!1||!["none","toggle"].includes(Ht(t)))return null;let r=e.states?.[i],a=D(r?.state),s=n.reference_entity&&e.states?.[n.reference_entity],o=D(n.reference_entity?s?.state:n.max);return n.reference_entity&&(r?.attributes?.unit_of_measurement??"")!==(s?.attributes?.unit_of_measurement??"")||a===null||o===null||o<=0?null:Math.min(100,Math.max(0,a/o*100))}function _o(e,t,n){if(!n||!t.includes("**")){W(e,t);return}if(e.dataset.boldText===t&&e.querySelector("strong"))return;e.dataset.boldText=t;let i=t.split(/(\*\*[^*]+\*\*)/g);e.replaceChildren(...i.map(r=>{if(!r.startsWith("**")||!r.endsWith("**"))return document.createTextNode(r);let a=_("strong");return a.textContent=r.slice(2,-2),a}))}function ko(e){let t=e.sub_buttons??e.sub_button;return(Array.isArray(t)?t:[...t?.main||[],...t?.bottom||[]]).flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).filter(Boolean).map((r,a)=>{let s=typeof r=="string"?{entity:r}:r,o=e.sub_button_styles?.[s.css_class]??e.sub_button_styles?.[a+1];return{...s,...o}})}function So(e,t,n,i,r,a){let s=n.entity||r.entity;if(n.type==="select"||n.sub_button_type==="select"){let m=$e(i);return e.append(m.el),m.el.dataset.pinIndex=String(a+1),m.el.dataset.classes=n.css_class||"",m.el.classList.toggle("flat",n.show_background===!1),g=>{m.el.hidden=!we(g,n.visibility??n.conditions,s),m.update(g,s,n.name,!1,n)}}let o=n.type==="mode_badge"&&r.show_icon!==!1,l=n.type==="switch"||n.type==="toggle",u=_("button",o?"mode-badge":l?"switch":"sub",o?t:e);u.dataset.classes=n.css_class||"",u.dataset.pinIndex=String(a+1);let c=!l&&!o&&n.show_icon!==!1&&(n.icon||n.show_icon===!0||!n.show_state&&!n.name)?_("span","sub-icon",u):null,d=l?null:_("span","caption",u),f;return u.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&u.setAttribute("role","switch"),m=>{if(u.hidden=!we(m,n.visibility??n.conditions,s),u.hidden)return;let g=m.states?.[s],b=Fe(m,s,n.attribute),h=n.name??(n.show_name||o?g?.attributes?.friendly_name:"");o&&!n.name&&(h=g?.state==="on"?"Auto":g?.state==="off"?(m.language||"").startsWith("fr")?"Manuel":"Manual":"—");let x=n.show_state??(!c&&!h&&!l),k=[n.show_name===!1?"":h,x?b.text:""].filter(Boolean).join(" "),S=String(k||h||g?.attributes?.friendly_name||s||"—"),E=D(n.opacity);if(u.style.opacity=E===null?"":String(Math.max(0,Math.min(1,E))),l&&n.color&&u.style.setProperty("--switch-accent",$(n.color,"var(--accent)")),!l&&!o&&n.color&&!c&&(u.style.color=$(n.color,"")),!o&&!l&&n.show_background!==!1&&n.background&&(u.style.backgroundColor=$(n.background,"")),u.setAttribute("aria-label",S),u.title=S,d&&W(d,o?S.charAt(0):k),l&&u.setAttribute("aria-checked",String(g?.state==="on"||g?.state==="locked")),c){let A=[n.icon||g?.attributes?.icon,g?.attributes?.entity_picture,!!g];(!f||A.some((M,p)=>M!==f[p]))&&(c.replaceChildren(Ie(m,s,{icon:n.icon})),f=A),c.firstChild?.localName==="ha-state-icon"&&(c.firstChild.hass=m,c.firstChild.stateObj=g),(n.color||n.icon_color||n.color_thresholds)&&(ze(c,{...n,show_background:!1},m,s),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(u.style.backgroundColor=`color-mix(in srgb, ${c.style.color} 16%, var(--surface))`))}o&&n.background&&(u.style.backgroundColor=$(n.background,"")),o&&n.color&&(u.style.color=$(n.color,""));let L=l||o?{action:"toggle"}:s?Kt:$i;Q(u,m,i,s,{...n,tap_action:n.tap_action??L})}}function Ao(e,t){let n=_("style");n.textContent=$t;let i=_("ha-card");i.classList.toggle("commands-only",t.commands_only===!0),e.replaceChildren(n,i);let r=_("div","gauge",i),a=_("button","main",i),s=_("div","identity",i),o=_("span","icon-box",s),l=_(t.icon_actions?"button":"span","icon",o),u=_("span","words",s),c=_("span","name",u),d=_("button","secondary",u),f=t.value_style==="button"&&!!t.entity,m=_(t.entity?"button":"span","value",i),g=_("span","reading",m),b=_("span","unit",m),h=_("div","subs",i),x=_("div","controls",i);t.sub_buttons_position==="end"&&i.append(h);let k=t.range&&Ui(i,t.range,e.host),S=Ut(x,t,e.host),E=ko(t),L=new Map;function A(C){if(!C)return h;if(!L.has(C)){let z=_("div","lane",h);z.dataset.group=C,L.set(C,z)}return L.get(C)}let M=E.map((C,z)=>So(A(C.group_name),o,C,e.host,t,z)),p=le(t),T,y,N={root:e,config:t,card:i,update:w,dispose(){S.dispose(),k?.dispose()}};function w(C){let z=t.entity,j=C.states?.[z],q=Ht(t),X=t.compact_mode==="value",G=t.name??j?.attributes?.friendly_name??z??"—",K=!!z||[t.tap_action,t.hold_action,t.double_tap_action].some(Boolean),J=t.tap_action??(z?Kt:$i);a.hidden=!K,a.setAttribute("aria-label",String(G)),Q(a,C,e.host,z,{...t,tap_action:J}),i.style.setProperty("--accent",$(t.color)),i.dataset.controlKind=q,i.classList.toggle("no-hover",t.hover===!1),i.classList.toggle("tinted",String(t.color_background).toLowerCase()==="true"),i.style.borderColor=$(t.border_color,"");let re=D(t.flat_button_padding);re!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,re))}px`);let Ee=wo(C,t);r.hidden=Ee===null,Ee!==null&&i.style.setProperty("--fill",`${Ee}%`),c.hidden=t.show_name===!1,c.classList.toggle("two-lines",t.name_lines===2||!X),W(c,String(G));let ne=Fe(C,z,t.attribute,t.precision);if(t.state!=null){let te=String(t.state),fe=te.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);ne={text:te,value:fe?fe[1].trim():te,unit:fe?.[2]||"",numeric:D(te)!==null||!!fe}}m.hidden=!X||t.show_state===!1||["number","climate","humidity"].includes(q)||!z&&t.state==null,m.classList.toggle("button",f),m.classList.toggle("flat",t.value_background===!1),m.classList.toggle("textual",!ne.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(ne.value)),z&&(Q(m,C,e.host,z,{tap_action:Kt}),m.setAttribute("aria-label",`${G} · ${ne.text}`)),W(g,ne.value),W(b,ne.unit),b.hidden=!ne.unit;let oe=Le(C,t.secondary,z);t.secondary==null&&!X&&t.show_state!==!1&&(z||t.state!=null)&&(oe.text=q==="media"&&j?.attributes?.media_title?[j.attributes.media_title,j.attributes.media_artist].filter(Boolean).join(" · "):ne.text),d.hidden=!oe.text,d.classList.toggle("multiline",t.multiline===!0||X&&t.secondary!=null&&t.multiline!==!1),d.classList.toggle("action",!!oe.entity),d.tabIndex=oe.entity?0:-1,oe.entity&&Q(d,C,e.host,oe.entity,{tap_action:Kt}),_o(d,oe.text,t.secondary_bold),s.hidden=!!t.commands_only,t.icon_actions&&(l.setAttribute("aria-label",t.icon_actions.label||G),Q(l,C,e.host,z,t.icon_actions));let se=[!!j,j?.attributes?.entity_picture,j?.attributes?.icon,C.themes?.darkMode];(!T||se.some((te,fe)=>te!==T[fe]))&&(l.replaceChildren(Ie(C,z,t)),T=se),l.firstChild?.localName==="ha-state-icon"&&(l.firstChild.hass=C,l.firstChild.stateObj=j),ze(l,vo(t,j,q),C,z),l.hidden=t.show_icon===!1,y?.remove(),y=ce(C,t,p),y?(o.append(y),o.style.minWidth=l.hidden?"16px":""):o.style.minWidth="",o.hidden=l.hidden&&!y;for(let te of M)te(C);for(let te of L.values())te.hidden=![...te.children].some(fe=>!fe.hidden);h.hidden=![...h.children].some(te=>!te.hidden),k?.update(C),S.update(C),ye(i,C,t,p),t.commands_only&&je(N,!h.hidden||e.host.editMode||e.host.preview)}return N}function Zt(e,t,n){let i=Jt.get(e);if(!i||i.config!==t||i.card.parentNode!==e){let r=i?.ownsHidden;i?.dispose(),i=Ao(e,t),i.ownsHidden=r,Jt.set(e,i),r&&!t.commands_only&&je(i,!0)}i.update(n)}function Gt(e){let t=Jt.get(e);t&&je(t,!0),t?.dispose(),Jt.delete(e)}var Co=`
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
`,Ki=new WeakMap;function ge(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function Eo(e){let t=Ki.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=Co;let i=ge("ha-card","square"),r=ge("button","surface"),a=ge("div","body"),s=ge("span","main-icon"),o=ge("div","title"),l=ge("button","value"),u=ge("span","number"),c=ge("span","unit");l.append(u,c);let d=ge("button","secondary"),f=ge("span","art");f.setAttribute("aria-hidden","true");let m=ge("div","footer"),g=ge("div","buttons"),b=ge("span","alert");m.append(d,g),a.append(s,o,l,f,m),i.append(r,a,b),e.replaceChildren(n,i);let h={card:i,body:a,surface:r,icon:s,title:o,value:l,number:u,unit:c,secondary:d,art:f,buttons:g,alert:b,subViews:new Map};return Ki.set(e,h),h}function Xt(e,t){let n=t==null?"":String(t);e.textContent!==n&&(e.textContent=n)}function zo(e,t,n){if(e._signatureText===t&&e._signatureBold===n)return;e._signatureText=t,e._signatureBold=n;let r=(n?String(t).split(/(\*\*[^*\n]+\*\*)/g):[String(t)]).map((a,s)=>{if(s%2===0)return document.createTextNode(a);let o=document.createElement("strong");return o.textContent=a.slice(2,-2),o});e.replaceChildren(...r)}function Hn(e,t,n,i){let r=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,t.states?.[n]?.attributes?.entity_picture,t.states?.[n]?.attributes?.icon,!!t.states?.[n]]);e._signatureArt!==r&&(e.replaceChildren(Ie(t,n,i)),e._signatureArt=r);let a=e.firstElementChild;return a?.localName==="ha-state-icon"&&(a.hass=t,a.stateObj=t.states?.[n]),a}function Mo(e){let t=e.sub_buttons;return Array.isArray(t)?t.map((n,i)=>{let r=typeof n=="string"?{entity:n}:n;if(!r||typeof r!="object")return null;let a=e.sub_button_styles||{};return{...a[r.css_class]??a[i+1]??{},...r,entity:r.entity||e.entity,index:i}}).filter(Boolean):[]}function Lo(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.show_attribute&&!n.attribute}function No(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function To(e,t,n,i){let{buttons:r,card:a,subViews:s}=e,o=Mo(n),l=o.filter(m=>we(i,m.visibility??m.conditions,m.entity)),u=new Set(l.map(m=>m.index));for(let[m,g]of s)u.has(m)||(g.element.remove(),s.delete(m));let c=null;for(let m of l){let g=s.get(m.index);if(!g){let T=ge("button","sub"),y=ge("span","sub-icon"),N=ge("span","sub-label"),w=ge("span","sub-alert");T.append(y,N,w),g={element:T,icon:y,label:N,badge:w},s.set(m.index,g)}let{element:b,icon:h,label:x,badge:k}=g;b.dataset.position=String(m.index+1),b.dataset.pinIndex=String(m.index+1),(b.previousElementSibling!==c||b.parentNode!==r)&&r.insertBefore(b,c?c.nextElementSibling:r.firstElementChild),c=b;let S=i.states?.[m.entity],E=m.type==="switch",L=m.name??S?.attributes?.friendly_name??m.entity??"",A=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&A.push(L),(m.show_state||m.attribute||m.show_attribute)&&A.push(Fe(i,m.entity,m.attribute).text);let M=A.join(" · ");Xt(x,M),x.hidden=!M||E,b.setAttribute("aria-label",[L,...A.filter(T=>T!==L)].filter(Boolean).join(" · ")),b.title=b.getAttribute("aria-label"),b.classList.toggle("switch",E),E?(b.setAttribute("role","switch"),b.setAttribute("aria-checked",["on","locked","open"].includes(S?.state)?"true":"false")):(b.removeAttribute("role"),b.removeAttribute("aria-checked")),h.hidden=m.show_icon===!1||E,h.hidden||Hn(h,i,m.entity,{icon:m.icon}),ze(b,{...m,color:m.color??n.color},i,m.entity);let p=ce(i,n,m.entity?[m.entity]:[]);k.replaceChildren(...p?[p]:[]),Q(b,i,t.host,m.entity,No(m))}r.toggleAttribute("hidden",l.length===0);let d=n.controls==="measure",f=Lo(n,o);r.classList.toggle("measure",d),r.classList.toggle("corner",f),a.classList.toggle("has-buttons",l.length>0),a.classList.toggle("has-corner",f&&l.length>0),a.classList.toggle("reserve-detail",d&&n.reserve_measure_detail===!0)}var Ji={tap_action:{action:"more-info"}};function Zi(e,t,n){let i=Eo(e),{card:r,surface:a,icon:s,title:o,value:l,number:u,unit:c,secondary:d,art:f,alert:m}=i,g=t.entity,b=n.states?.[g],h=t.name??b?.attributes?.friendly_name??g??"",x=Le(n,t.secondary,g),k=x.text.trim()!=="",S=t.state==null?Fe(n,g,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},E=t.unit??S.unit,L=t.illustration||t.image,A=!1;if(L){let w=Hn(f,n,g,t);A=!!w&&(w.localName==="img"||!!w.querySelector("img"))}f.toggleAttribute("hidden",!A),s.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!L),s.hidden||(Hn(s,n,g,{icon:t.icon}),ze(s,t,n,g)),r.classList.toggle("no-icon",s.hidden),r.classList.toggle("illustrated",A),r.classList.toggle("auto",t.auto_height===!0),r.classList.toggle("no-hover",t.hover===!1),r.classList.toggle("multiline",t.multiline===!0),r.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),r.classList.toggle("center-value",t.center_value_without_secondary===!0&&!k&&!t.auto_height&&!A&&t.controls!=="measure"),r.style.setProperty("--dp-accent",$(t.color));let M=$(t.border_color,"");r.style.boxShadow=M?"inset 0 0 0 2px "+M:"",Xt(o,h),o.toggleAttribute("hidden",t.show_name===!1),o.title!==h&&(o.title=h),Xt(u,S.value),Xt(c,E),l.toggleAttribute("hidden",t.show_state===!1||S.value==="");let p=[S.value,E].filter(Boolean).join(" ");l.title!==p&&(l.title=p);let T=[h,p].filter(Boolean).join(" · ");l.ariaLabel!==T&&(l.ariaLabel=T),Q(l,n,e.host,g,Ji),d.toggleAttribute("hidden",!k),zo(d,x.text,t.secondary_bold===!0),d.title!==x.text&&(d.title=x.text),d.toggleAttribute("disabled",!x.entity),d.style.pointerEvents=x.entity?"":"none",x.entity&&Q(d,n,e.host,x.entity,Ji),a.ariaLabel!==h&&(a.ariaLabel=h),Q(a,n,e.host,g,t),To(i,e,t,n);let y=le(t),N=ce(n,t,y);m.classList.toggle("on-icon",!s.hidden),m.replaceChildren(...N?[N]:[]),ye(r,n,t,y)}function Yt(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,r=Date.parse(n.media_position_updated_at),a=e.state==="playing"&&Number.isFinite(r),s=Math.min(i??1/0,n.media_position+(a?Math.max(0,t-r)/1e3:0));return{position:Math.floor(s),duration:i===null?null:Math.floor(i),ticking:a&&(i===null||s<i)}}function Be(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var _t=new Map;function Ye(e,t){let n=JSON.stringify([e,t]);return _t.has(n)||(_t.size>=32&&_t.clear(),_t.set(n,new Intl.DateTimeFormat(e,t))),_t.get(n)}function Gi(e,t){let n=Ye("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});return Object.fromEntries(n.formatToParts(e).filter(i=>i.type!=="literal").map(i=>[i.type,Number(i.value)]))}function Qt(e,t,n){return _e(e,n,t)}var en=(e,t)=>Ye("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}).format(e),kt=new Map;function Xi(e,t){let n=en(e,t),i=t+";"+n;return kt.has(i)||(kt.size>=8&&kt.clear(),kt.set(i,{today:n,tomorrow:en(Qt(e,1,t),t),cutoff:Qt(e,0,t),first:Qt(e,-7,t),last:Qt(e,366,t)})),kt.get(i)}var Qe=e=>["true","yes","on","1"].includes(String(e).trim().toLowerCase());function Po(e){if(!Array.isArray(e))throw Error("Invalid calendar response");let t=n=>Date.parse(typeof n=="string"?n:n?.dateTime);return e.map(n=>{let i=t(n.start),r=t(n.end);return{start:i,end:r,station:String(n.summary??"").trim().toLowerCase(),seconds:Math.round((r-i)/1e3),manual:["manual run","run once"].includes(String(n.description??"").trim().toLowerCase())}}).filter(n=>Number.isFinite(n.start)&&n.end>=n.start).sort((n,i)=>n.start-i.start)}var Yi=new WeakMap;function Qi(e,t){let n=e.connection??e,i=t.calendar||t.entity,r=t.logging_entity,a=t.logging_attribute||"logging_enabled",s=JSON.stringify([i,r,a]),o=Yi.get(n);if(o||Yi.set(n,o=new Map),o.has(s))return o.get(s);let l=new Set,u=new Map,c,d=0,f=!1,m=null,g,b,h=[],x={status:"loading",add(S){l.add(S),c??=setInterval(k,6e4)},remove(S){l.delete(S),!l.size&&(clearInterval(c),c=void 0,d++,o.get(s)===x&&o.delete(s))},read(S,E=Date.now()){let L=S.states?.[i];if(!L||["unavailable","unknown"].includes(L.state)){d++,f=!1,m=null,b=void 0,h=[],u.clear(),x.status=L?"unavailable":"missing";return}let A=S.config?.time_zone||"UTC",M=Xi(E,A),p=Qe(S.states?.[r]?.attributes?.[a]),T=JSON.stringify([A,M.today,p]),y=E-m;if(g===T&&(f||m!==null&&y<(x.status==="error"?6e4:3e4)))return;let N=JSON.stringify([T,Object.keys(S.states).filter(z=>z===i||z.includes("opensprinkler")).sort().map(z=>[z,S.states[z]?.last_updated])]);if(x.status==="ready"&&b===N&&y<9e5)return;b=N,g=T,f=!0,m=E,x.status="loading";let w=++d,C=new URLSearchParams({start:new Date(M.first).toISOString(),end:new Date(M.last).toISOString()});Promise.resolve().then(()=>S.callApi("get","calendars/"+encodeURIComponent(i)+"?"+C)).then(z=>{w===d&&(h=Po(z),x.status="ready")}).catch(()=>{w===d&&(h=[],x.status="error")}).finally(()=>{w===d&&(f=!1,u.clear(),k())})},view(S,E,L,A){let M=[...new Set((Array.isArray(S)?S:[]).map(N=>String(N).trim().toLowerCase()).filter(Boolean))].sort(),p=Xi(E,L),T=JSON.stringify([M,p.cutoff,A]);if(!u.has(T)){let N=h.filter(C=>M.includes(C.station)),w=A?N.filter(C=>C.start>=p.first&&C.end<=p.cutoff&&C.end-C.start>=6e4).reverse():[];u.size>=32&&u.clear(),u.set(T,{stationEvents:N,history:w})}let y=u.get(T);return{history:y.history,next:y.stationEvents.find(N=>N.start>=E),today:p.today,tomorrow:p.tomorrow}}};function k(){for(let S of[...l])S()}return o.set(s,x),x}function er(e){let t=Math.floor(e/3600),n=[Math.floor(e/60)%60,e%60].map(i=>String(i).padStart(2,"0")).join(":");return t?String(t).padStart(2,"0")+":"+n:n}function Un(e,t,n,i){let r=Gi(e,n).year===Gi(t,n).year?{}:{year:"numeric"};return Ye(i,{timeZone:n,day:"numeric",month:"short",...r}).format(e)}var At=new WeakMap,Ne={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},tn=new Set(["off","standby"]),rr=new Set(["switch","light","input_boolean","fan","remote"]),tr={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},jo=`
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
`;function Ct(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function Ke(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function Io(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(rr.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&Ke(t,Ne.volume)?"volume":["tv","projector"].includes(i)&&Ke(t,Ne.turn_on|Ne.turn_off)?"power":Ke(t,Ne.play|Ne.pause)?"play_pause":Ke(t,Ne.volume)?"volume":Ke(t,Ne.turn_on|Ne.turn_off)?"power":"none"}function ar(e,t,n){if(!Ct(t))return;let i=e.entity.split(".")[0],r=tn.has(t.state);if(n==="power"){let a=r?"turn_on":"turn_off";if(rr.has(i)||i==="media_player"&&Ke(t,Ne[a]))return i+"."+a}if(i==="media_player"){if(n==="volume"&&Ke(t,Ne.volume))return"media_player.volume_set";if(n==="play_pause"){let a=t.state==="playing"||t.state==="buffering";if(Ke(t,a?Ne.pause:Ne.play))return a?"media_player.media_pause":"media_player.media_play"}}}function or(e,t,n){return Array.isArray(e.information)||e.secondary!=null||!e.entity.startsWith("media_player.")||!Ct(t)||tn.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:Yt(t)}function Fo(e,t,n){if(!t||typeof t!="object")return"";let i=e.states?.[t.entity||n],r=t.attribute?i?.attributes?.[t.attribute]:i?.state;if(t.text==null&&(!Ct(i)||r==null||r===""))return"";if(t.format!=="time"||t.text!=null)return Le(e,t,n).text;let a=Date.parse(r);if(!Number.isFinite(a))return"";let s=Ye(e.locale?.language||e.language||"en",{hour:"2-digit",minute:"2-digit",timeZone:e.config?.time_zone}).format(a);return Le(e,{...t,text:s},n).text}function Oo(e,t,n,i,r=or(t,n,i)){if(Array.isArray(t.information))return t.information.map(s=>Fo(e,s,t.entity)).filter(Boolean).join(" · ");if(t.secondary===!1)return"";if(t.secondary!=null)return Le(e,t.secondary,t.entity).text;if(!Ct(n))return Se(e,t.entity);let a=n.attributes;return i==="volume"&&a.source?a.source:t.entity.startsWith("media_player.")&&!tn.has(n.state)&&a.media_title?r?a.media_title+" · "+Be(r.position):a.media_title:Se(e,t.entity)}function sr(e){let{hass:t,item:n,entity:i,mode:r}=e.current,a=or(n,i,r);e.ticking=!!a?.ticking;let s=Oo(t,n,i,r,null),o=a?" · "+Be(a.position):"";if(e.detail.classList.toggle("with-clock",!!a),e.clock.hidden=!a,a){let u=Math.max(a.position,a.duration??35999),c=" · "+Be(u);e.clock.dataset.reserve!==c&&(e.clock.dataset.reserve=c)}W(e.detailLabel,s),W(e.clockValue,o);let l=[e.name.textContent,s+o].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}function lr(e){let t=!document.hidden&&Array.from(e.rows.values()).some(n=>n.ticking);t&&!e.clock?e.clock=setInterval(e.tick,1e3):!t&&e.clock&&(clearInterval(e.clock),e.clock=void 0)}var St=e=>e==null||e==="none"||e.action==="none";function nr(e,t){let{current:n,host:i}=e;if(n.mode==="action"){let s=n.item.command?.tap_action;St(s)||xe(n.hass,i,n.item.entity,s,e.command);return}let r=ar(n.item,n.entity,n.mode);if(!r)return;let a={action:"perform-action",perform_action:r,target:{entity_id:n.item.entity}};r.endsWith(".volume_set")&&(a.data={volume_level:t/100}),xe(n.hass,i,n.item.entity,a,t==null?e.command:e.input)}function Do(e){let t=_("article","activity"),n=_("button","main"),i=_("span","art"),r=_("span","copy"),a=_("span","name"),s=_("span","detail"),o=_("span","detail-label",s),l=_("span","detail-clock",s),u=_("span","clock-value",l);r.append(a,s),n.append(i,r);let c=_("button","command"),d=de("mdi:power");c.append(d);let f=_("label","volume"),m=_("input","level"),g=_("output","percentage");m.type="range",m.min=0,m.max=100,m.step=1,g.setAttribute("aria-hidden","true"),f.append(m,g),t.append(n,c,f);let b={el:t,host:e,main:n,art:i,name:a,detail:s,detailLabel:o,clock:l,clockValue:u,command:c,glyph:d,volume:f,input:m,output:g};c.addEventListener("click",()=>nr(b)),m.addEventListener("pointerdown",()=>{clearTimeout(b.reconcile),b.dragging=!0});for(let h of["pointerup","pointercancel","lostpointercapture","blur"])m.addEventListener(h,()=>{b.dragging=!1});return m.addEventListener("input",()=>{g.textContent=m.value+" %"}),m.addEventListener("change",()=>{nr(b,Number(m.value)),clearTimeout(b.reconcile),b.reconcile=setTimeout(()=>{!b.dragging&&b.el.isConnected&&b.serverLevel!=null&&(m.value=String(b.serverLevel),g.textContent=b.serverLevel+" %")},2e3)}),b}function Ro(e,t,n,i,r){let a=e.current?.hass,s=e.policyParent!==n||e.policyItem!==t;if(!s&&a&&a.connection===i.connection&&a.locale===i.locale&&a.themes===i.themes&&a.entities===i.entities&&a.config===i.config&&a.localize===i.localize&&a.language===i.language&&e.ids.every(m=>a.states?.[m]===i.states?.[m])&&e.alertSensors.every(m=>a.states?.[m]===i.states?.[m]))return;let o=i.states?.[t.entity],l=Io(t,o);e.current={hass:i,item:t,entity:o,mode:l};let u=t.name??o?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",u),e.name.textContent=u,sr(e),e.main.disabled=t.tap_action!=null&&St(t.tap_action)&&St(t.hold_action)&&St(t.double_tap_action),Q(e.main,i,e.host,t.entity,t);let c=JSON.stringify([t.entity,t.illustration||t.image,t.icon,o?.attributes?.entity_picture,o?.attributes?.icon,i.themes?.darkMode,!!o]);if(e.artKey!==c){let m=Ie(i,t.entity,t);e.artwork?e.artwork.replaceWith(m):e.art.append(m),e.artwork=m,e.artKey=c}else e.artwork.localName==="ha-state-icon"&&(e.artwork.hass=i,e.artwork.stateObj=o);s&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:vt(n.alert_manager,t.alert_manager)},e.alertSensors=Bt(e.policy),e.ids=le(t));let d=e.alertSensors.map(m=>i.states?.[m]);if(s||e.lang!==r||d.some((m,g)=>e.sources[g]!==m)){let m=ce(i,e.policy,e.ids);e.badge?.remove(),m&&e.art.append(m),e.badge=m,e.sources=d,e.lang=r,ye(e.el,i,e.policy,e.ids)}let f=ar(t,o,l);if(e.command.hidden=!["power","play_pause","action"].includes(l),e.volume.hidden=l!=="volume",l==="action"){let m=t.command,g=m?.name||u;e.glyph.icon=m?.icon||"mdi:gesture-tap-button",e.command.dataset.mode=l,e.command.disabled=St(m?.tap_action),e.command.title=g,e.command.setAttribute("aria-label",g),e.command.removeAttribute("aria-pressed")}else if(!e.command.hidden){let m=["playing","buffering"].includes(o?.state),g=Ct(o)&&!tn.has(o.state);e.glyph.icon=l==="power"?"mdi:power":m?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!f;let b=l==="power"?r[g?5:4]:r[m?7:6];e.command.title=b+" · "+u,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(g)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let m=o?.attributes?.volume_level,g=typeof m=="number"&&Number.isFinite(m),b=g?Math.round(Math.max(0,Math.min(1,m))*100):null;e.input.disabled=!f||!g,e.input.setAttribute("aria-label",r[8]+" · "+u);let h=b!==e.serverLevel;e.serverLevel=b,!e.dragging&&h&&(e.input.value=String(b??0),e.output.textContent=g?b+" %":"—")}}function Wo(e,t){e.hidden=!t,e.textContent=t?"+"+t:""}function $n(e){let{rail:t,prev:n,next:i}=e;if(e.chips){let s=[...t.children],o=s.map(m=>m.getBoundingClientRect().width),l=o.reduce((m,g)=>m+g,0)+Math.max(0,o.length-1)*8,u=e.frame.clientWidth-18-28,c=l>u?Math.max(36,e.count.offsetWidth)+8:0,d=0,f=0;o.forEach((m,g)=>{d+=m+(g?8:0);let b=d>u-c;s[g].style.visibility=b?"hidden":"",b&&f++}),Wo(e.count,f),n.hidden=i.hidden=!0;return}let r=t.scrollWidth>e.frame.clientWidth+1,a=Math.abs(t.scrollLeft);n.hidden=!r||a<=1,i.hidden=!r||a>=t.scrollWidth-t.clientWidth-1}function ir(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",r=n.getBoundingClientRect(),a=Array.from(n.children,o=>{let l=o.getBoundingClientRect();return i?r.right-l.right:l.left-r.left}),s=t>0?a.find(o=>o>1):a.findLast(o=>o<-1);n.scrollBy({left:(s??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Bo(e){let t=document.createElement("style");t.textContent=jo;let n=_("div","carousel"),i=_("div","rail");i.tabIndex=0,i.setAttribute("role","region");let r=_("button","step"),a=_("button","step"),s=_("div","empty");r.append(de("mdi:chevron-left")),a.append(de("mdi:chevron-right")),r.hidden=a.hidden=!0,n.append(r,i,a,s);let o=_("span","chip-tail",n),l=_("span","chip-count",o);o.append(de("mdi:chevron-right"));let u=_("button","chip-link",n);e.replaceChildren(t,n);let c={root:e,frame:n,rail:i,prev:r,next:a,empty:s,tail:o,count:l,link:u,rows:new Map,subscriptions:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),c.onTab=d=>{d.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",c.onTab,!0),r.addEventListener("click",()=>ir(c,-1)),a.addEventListener("click",()=>ir(c,1)),i.addEventListener("scroll",()=>$n(c),{passive:!0}),c.tick=()=>{if(!document.hidden)for(let d of c.rows.values())d.ticking&&sr(d);lr(c)},document.addEventListener("visibilitychange",c.tick),c.observer=new ResizeObserver(()=>{c.navigationFrame=requestAnimationFrame(()=>$n(c))}),c.observer.observe(i),At.set(e,c),c}function cr(e){for(let t of e.subscriptions.values())t.disposed=!0,t.stop?.();e.subscriptions.clear()}function qo(e,t,n){if(e.config===t&&e.connection===n.connection)return;e.connection!==n.connection&&cr(e);let i=new Map;e.itemRules=new WeakMap,e.config=t,e.connection=n.connection;function r(){e.refreshPending||(e.refreshPending=!0,queueMicrotask(()=>{e.refreshPending=!1,At.get(e.root)===e&&Kn(e.root,e.config,e.hass)}))}function a(s,o,l){if(!s||s.enabled===!1)return;let u=s.condition==="screen"&&typeof s.media_query=="string",c=it(s)&&n.connection?.subscribeMessage;if(!u&&!c){Array.isArray(s.conditions)&&s.conditions.forEach(b=>a(b,o,l));return}let d=u?s:rt(s,o.entity),f=JSON.stringify(d),m=i.get(f)??e.subscriptions.get(f),g=m??{};if(i.set(f,g),l.set(s,g),!m)if(u){let b=matchMedia(s.media_query);b.addEventListener("change",r),g.stop=()=>b.removeEventListener("change",r)}else n.connection.subscribeMessage(b=>{if(g.disposed)return;let h=typeof b.result=="boolean"?b.result:void 0;g.result!==h&&(g.result=h,r())},{type:"subscribe_condition",condition:d}).then(b=>{if(g.disposed)return b();g.stop=b}).catch(()=>{})}for(let s of t.items??[])if(Array.isArray(s?.visibility)){let o=new Map;e.itemRules.set(s,o),s.visibility.forEach(l=>a(l,s,o))}for(let[s,o]of e.subscriptions)i.has(s)||(o.disposed=!0,o.stop?.());e.subscriptions=i}function dr(e){let t=At.get(e);if(t){At.delete(e),cr(t),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0),document.removeEventListener("visibilitychange",t.tick),clearInterval(t.clock);for(let n of t.rows.values())clearTimeout(n.reconcile);je(t,!0)}}function Kn(e,t,n){let i=At.get(e)??Bo(e);i.hass=n,qo(i,t,n);let r=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],a=tr[r]??tr.en;i.prev.setAttribute("aria-label",a[2]),i.next.setAttribute("aria-label",a[3]),i.rail.setAttribute("aria-label",t.name??a[0]),i.chips=t.presentation==="chips",i.frame.classList.toggle("chips",i.chips),i.link.hidden=i.tail.hidden=!i.chips,i.rail.inert=i.chips,i.chips&&(i.link.setAttribute("aria-label",t.name||a[0]),Q(i.link,n,e.host,t.entity,t));let s=new Map;for(let[u,c]of(t.items??[]).entries())typeof c?.entity=="string"&&we(n,c.visibility,c.entity,d=>i.itemRules.get(c)?.get(d)?.result)&&s.set(u,c);for(let[u,c]of i.rows)s.has(u)||(clearTimeout(c.reconcile),i.observer.unobserve(c.el),c.el.remove(),i.rows.delete(u));let o=null;for(let[u,c]of s){let d=i.rows.get(u);d||(d=Do(e.host),d.el.dataset.pinIndex=String(u+1),i.rows.set(u,d),i.observer.observe(d.el),i.rail.insertBefore(d.el,o?o.nextElementSibling:i.rail.firstElementChild)),i.chips||(d.el.style.visibility=""),Ro(d,c,t,n,a),o=d.el}i.rail.hidden=!s.size,i.empty.hidden=!!s.size,i.empty.textContent=a[1];let l=!s.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;je(i,!l),$n(i),lr(i)}var ur=new WeakMap,nn=new WeakMap,Vo=6e4,Ho=1024,Uo=new Set(["tap_action","hold_action","double_tap_action","visibility","alert_manager","pin","signature_pin","reactions","signature_reactions"]),$o=e=>typeof e=="string"&&/{[{%#]/.test(e);function pr(e){let t=ke(e)==="flow",n=[];function i(r,a,s){if($o(r))n.push({path:a,template:r,entity:s});else if(r&&typeof r=="object"){let o=t&&a.at(-2)==="slots"?r.primary:null,l=typeof o=="string"&&o.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],u=r.entity||l||s;for(let[c,d]of Object.entries(r))c!=="entity"&&!Uo.has(c)&&i(d,[...a,c],u)}}return i(e,[],e.entity),n}function Ko(e,t,n){let i=ur.get(e);i||ur.set(e,i=new Map);let r=JSON.stringify([t.template,t.entity||""]),a=i.get(r);if(!a){let s=nn.get(e)?.get(r);nn.get(e)?.delete(r),a={listeners:new Set,value:s?.expires>Date.now()?s.value:""},i.set(r,a);let o={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(o.variables={entity:t.entity,config:{entity:t.entity}}),a.subscription=Promise.resolve().then(()=>e.subscribeMessage(l=>{if(!a.listeners.size)return;a.received=!l.error;let u=l.error?"":l.result??"";if(u!==a.value){a.value=u;for(let c of a.listeners)c(u)}},o)).catch(()=>{})}return a.listeners.add(n),n(a.value),()=>{if(a.listeners.delete(n),!a.listeners.size){if(i.delete(r),a.received){let s=nn.get(e);s||nn.set(e,s=new Map),s.set(r,{value:a.value,expires:Date.now()+Vo}),s.size>Ho&&s.delete(s.keys().next().value)}a.subscription.then(s=>s?.()).catch(()=>{})}}}function mr(e,t,n,i){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),a=[];for(let s of t){let o=s.path.slice(0,-1).reduce((d,f)=>d[f],r),l=s.path.at(-1),u=[...new Set(Array.from(s.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),d=>d[1]||d[2]))],c=l==="secondary"&&u.length===1;o[l]=c?{text:"",entity:u[0]}:"",n?.subscribeMessage&&a.push(Ko(n,s,d=>{(c?o[l].text:o[l])!==d&&(o[l]=c?{text:d,entity:u[0]}:d,i())}))}return{config:r,dispose(){for(let s of a)s()}}}var fr=new WeakMap;function rn(e,t,n,i=Date.now()){let r=[...new Set(t)].sort();if(!r.length||r.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let a;try{a=_e(i,n)}catch{return Promise.resolve(null)}let s=e.connection||e,o=fr.get(s);o||fr.set(s,o=new Map);let l=JSON.stringify([e.user?.id,n,a,r]),u=o.get(l);if(u&&(u.pending||i-u.at<6e4))return u.promise;o.size>=128&&o.delete(o.keys().next().value);let c={at:i,pending:!0},d={type:"recorder/statistics_during_period",start_time:new Date(a).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:r,period:"5minute",types:["change"]};return c.promise=Promise.resolve().then(()=>e.callWS(d)).then(f=>{let m=new Map;for(let g of r){let b=null;for(let h of Array.isArray(f?.[g])?f[g]:[]){let x=new Date(h.start).getTime();x>=a&&x<i&&Number.isFinite(h.change)&&(b=(b??0)+h.change)}m.set(g,b)}return m}).catch(()=>null).finally(()=>{c.pending=!1}),o.set(l,c),c.promise}function Jn(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function st(e){if(!e)return null;let t=Jn(e.statistic_ids),n=Jn(e.subtract_statistic_ids??[]),i=Jn(e.part_statistic_ids??[]),r=e.operation??"sum",a=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(a)||a<=0||n.some(o=>t.includes(o))||!["sum","remaining_percentage"].includes(r)||(r==="remaining_percentage"?!i.length||i.some(o=>!t.includes(o)):i.length))return null;let s=[...new Set([...t,...n,...i])];return s.length>16?null:{total:t,subtract:n,part:i,operation:r,ids:s,factor:e.negate===!0?-a:a}}function Zn(e,t){if(!e||!t||e.ids.some(a=>!Number.isFinite(t.get(a))))return null;let n=a=>a.reduce((s,o)=>s+t.get(o),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let r=i*e.factor;return Number.isFinite(r)?r:null}var hr=`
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
${at}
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
`;var Et=new WeakMap,et={action:"more-info"},qe={action:"none"},zt=e=>e===!0||e==="true",Jo=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),an=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function br(e,t,n){if(t=String(t??""),!(e._value===t&&e._bold===n)){if(e._value=t,e._bold=n,!n){W(e,t);return}e.replaceChildren(...t.split(/\*\*(.+?)\*\*/g).map((i,r)=>{if(!(r%2))return document.createTextNode(i);let a=_("strong");return a.textContent=i,a}))}}function ct(e,t,n,i,r){let a=i?.tap_action??r;e.disabled=(!a||a.action==="none")&&!i?.hold_action&&!i?.double_tap_action,Q(e,t.hass,t.root.host,n,{...i,tap_action:a||qe})}function Mt(e){let t=e.sub_button||{},n=e.sub_buttons??(Array.isArray(t)?t:[...t.main||[],...t.bottom||[]]);return Array.isArray(n)?n.flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).map((r,a)=>{let s=typeof r=="string"?{entity:r}:r;if(!s||typeof s!="object")return null;let o=e.sub_button_styles?.[s.css_class]??e.sub_button_styles?.[a+1];return{...s,...o,entity:s.entity||e.entity,index:a+1}}).filter(Boolean):[]}function Je(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var on={temperature_entity:"room-temperature",humidity_entity:"room-humidity"},Zo=Object.keys(on);function sn(e){return Zo.find(t=>Je(e,on[t]))}function Gn(e,t){return Object.hasOwn(e,t)?e[t]||void 0:Mt(e).find(n=>Je(n,on[t]))?.entity}function Go(e,t){let n=Mt(e),i=n.filter(d=>we(t,d.visibility??d.conditions,d.entity)),r=e.room_mode==="illustrated"||!e.room_mode&&!!(e.illustration||e.image);function a(d){let f=on[d],m=i.find(b=>Je(b,f));if(!m&&n.some(b=>Je(b,f)))return null;let g=Object.hasOwn(e,d)?e[d]:m?.entity;return g&&m?.show_state!==!1?{...m,entity:g,label:"",cls:f}:null}let s=a("temperature_entity"),o=r?null:a("humidity_entity"),l=Object.hasOwn(e,"temperature_entity")||n.some(d=>Je(d,"room-temperature")),c=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:r,metrics:c?[c]:[s,o].filter(Boolean),buttons:i.filter(d=>!sn(d))}}function Xo(e,t){let n=e.primary_enabled==null||zt(e.primary_enabled),i=[];if(n&&e.show_state!==!1&&(e.entity||e.state!=null||e.statistics)){let r=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.variant==="heading"&&!e.title||e.title&&e.title!==r);i.push({...e,label:a?r:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[r,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||zt(a.enabled))&&we(t,a.visibility,a.entity)&&i.push({...a,label:a.name,slot:r+2}),i.filter(s=>!s.primary).length===2)break;return i}function yr(e,t){let n=e.states[t.entity],i=n?.attributes||{},r=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,a=t.state??(r&&(i.media_title||i.app_name)||Se(e,t.entity)),s=[r&&(i.media_artist||i.media_series_title),i.source,Le(e,t.secondary,t.entity).text],o=new Set([String(a).trim().toLowerCase()]),l=s.flatMap(u=>u?String(u).split("·"):[]).map(u=>u.trim()).filter(u=>{let c=u.toLowerCase();return!u||o.has(c)?!1:(o.add(c),!0)}).join(" · ");return{active:!!r,title:a,detail:l}}function Xn(e,t,n,i){let r=t.states[n],a=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,r?.attributes?.icon,r?.attributes?.entity_picture]);a!==e._artKey&&(e._artKey=a,e.replaceChildren(Ie(t,n,i))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=r)}function Yo(e){let t=_("style");t.textContent=hr;let n=_("ha-card"),i=_("button","surface",n),r=_("div","body",n),a=_("div","header",r),s=_("div","glyph",a),o=_("div","name",a),l=_("div","metrics",r),u=_("button","detail",r),c=_("div","art",r),d=_("div","art-inner",c),f=_("button","art-trigger",c),m=_("div","badges",a),g=_("div","alert",r),b=_("div","footer",n),h=_("div","commands",b),x=_("div","native",b),k=_("div","progress",n),S=_("span","elapsed",k),E=_("progress","",k),L=_("span","total",k),A={root:e,card:n,surface:i,body:r,header:a,glyph:s,name:o,metrics:l,detail:u,artwork:c,artInner:d,artButton:f,badges:m,alert:g,footer:b,commands:h,native:x,progress:k,elapsed:S,bar:E,total:L,rows:new Map,subs:new Map};return e.replaceChildren(t,n),Et.set(e,A),A}function xr(e,t,n,i){let r=Et.get(e);(!r||r.card.parentNode!==e)&&(ln(e),r=Yo(e)),r.config=t,r.hass=n;let a=r.card;a.className=i,a.classList.toggle("multiline",!!t.multiline),a.classList.toggle("no-hover",t.hover===!1||t.room_hover===!1),a.style.setProperty("--accent",$(t.color));let s=$(t.border_color,"");a.style.boxShadow=s?"inset 0 0 0 2px "+s:"";let o="";zt(t.color_background)&&(o="color-mix(in srgb,var(--accent) 16%,var(--surface))"),a.style.setProperty("--base-background",o||"var(--surface)"),a.style.backgroundColor="var(--base-background)";let l=le(t),u=ce(n,t,l);return r.alert.replaceChildren(...u?[u]:[]),r.badges.classList.toggle("with-alert",!!u),ye(a,n,t,l),ct(r.surface,r,t.entity,t,an(t.entity)?et:qe),r.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),r}function vr(e,t,n){let{config:i,hass:r}=e;W(e.name,t),e.glyph.hidden=!n,n&&(Xn(e.glyph,r,i.entity,{icon:i.icon}),ze(e.glyph,i,r,i.entity)),e.header.hidden=!t&&!n&&e.badges.hidden}function wr(e,t,n){let{hass:i,config:r}=e;if(n){Xn(e.artInner,i,r.entity,t);let o=e.artInner.firstChild;n=o?.dataset.artwork&&o.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let a=D(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",a>0&&a<=1?a:1);let s=n?e.body:e.header;return e.badges.parentNode!==s&&s.append(e.badges),!!n}function Qo(e){let t=_("div","metric"),n=_("div","label",t),i=_("button","value",t),r=_("span","metric-icon",i),a=e.cls==="room-temperature"?_("span","temperature-reading",i):i,s=_("span","number",a),o=_("span","unit",a),l=_("button","detail",t),u=_("div","inline-commands",t);return{el:t,label:n,value:i,glyph:r,number:s,unit:o,detail:l,inline:u}}function es(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function gr(e,t,n){let i=Math.max(0,Math.min(6,Math.trunc(D(t.decimals)??2)));return{value:n===null?"—":new Intl.NumberFormat(e.locale?.language||e.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(n),unit:n===null?"":t.unit||""}}function lt(e,t,n,i){let{hass:r}=t,a;n.statistics?a=gr(r,n.statistics,Zn(st(n.statistics),i)):a=n.state!=null?es(n.state,n.unit):Fe(r,n.entity,n.attribute,n.precision);let s=n.unit??a.unit,o=s;if(n.cls==="room-temperature"){let c=a.text??n.state;s&&(o=typeof c=="string"&&c.startsWith(a.value)&&c.endsWith(s)?c.slice(a.value.length):" "+s),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(a.value))}W(e.number,a.value),W(e.unit,o),e.unit.hidden=!o;let l=n.tap_action??(an(n.entity)?et:qe);ct(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(an(n.entity)?et:qe)},l),e.value.setAttribute("aria-label",[n.label,a.value,s].filter(Boolean).join(" "));let u=Le(r,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let c=gr(r,n.secondary_statistics,Zn(st(n.secondary_statistics),e.secondaryValid?i:null));u.text=[c.value,c.unit].filter(Boolean).join(" ")}br(e.detail,u.text,t.config.secondary_bold),e.detail.hidden=!u.text,ct(e.detail,t,u.entity||n.entity,{},u.entity?et:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function Yn(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),W(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(de(n.icon))),ze(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,lt(e,t,n,null);return}let r=st(n.statistics),a=st(n.secondary_statistics);if(!r){e.request=null,lt(e,t,n,null);return}let s=n.statistics.time_zone||i.config?.time_zone||"UTC",o=[...new Set([...r.ids,...a?.ids||[]])];e.secondaryValid=!!a&&o.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===s);let l=e.secondaryValid?o:r.ids,u=Date.now(),c;try{c=_e(u,s)}catch{e.request=null,lt(e,t,n,null);return}let d=JSON.stringify([i.user?.id,s,c,l]),f=i.connection||i;if((e.statisticsKey!==d||e.connection!==f)&&(e.statisticsKey=d,e.connection=f,e.changes=null),document.hidden){lt(e,t,n,e.changes);return}let m=rn(i,l,s,u);e.request!==m&&(e.request=m,m.then(g=>{if(!(e.request!==m||!e.el.isConnected||Et.get(t.root)!==t)){if(_e(Date.now(),s)!==c){Yn(e,t,e.item);return}e.changes=g,lt(e,t,e.item,g)}})),lt(e,t,n,e.changes)}function ts(e){let t=[...e.rows.values()].some(n=>st(n.item?.statistics));t!==!!e.refreshStatistics&&(t?(e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!document.hidden){for(let n of e.rows.values())n.item.statistics&&Yn(n,e,n.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics),document.hidden||(e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10))):_r(e))}function _r(e){clearTimeout(e.statisticsTimer),e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function kr(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function Sr(e,t){let n=new Set;t.forEach((i,r)=>{let a=i.slot??i.cls??r;n.add(a);let s=e.rows.get(a);s||e.rows.set(a,s=Qo(i)),kr(e.metrics,s.el,r),Yn(s,e,i)});for(let[i,r]of e.rows)n.has(i)||(r.request=null,r.el.remove(),e.rows.delete(i));ts(e),e.metrics.hidden=t.length===0}function ns(e,t){let n=t.sub_button_type==="select"||t.type==="select";if(n)return{...$e(e.root.host),selector:n};let i=_("button","sub"),r=_("span","glyph",i),a=_("span","caption",i);return{el:i,glyph:r,caption:a,selector:!1}}function is(e,t,n){let{hass:i}=t,r=e.el,a=i.states[n.entity],s=n.name??a?.attributes.friendly_name??n.entity??"",o=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,r.dataset.classes=n.css_class||"",r.dataset.pinIndex=n.index,r.setAttribute("aria-label",s||"Commande"),r.title=s,e.selector){e.update(i,n.entity,s,o,n),r.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!a&&!Jo(a.state):zt(n.active),u=n.type==="badge"||Je(n,"room-status"),c=n.type==="switch"?"switch":"button";r.className=["sub",n.type||"",l?"active":""].join(" "),r.classList.toggle("flat",n.show_background===!1),r.setAttribute("role",c),c==="switch"?r.setAttribute("aria-checked",String(l)):r.removeAttribute("aria-checked");let d=[];!u&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&d.push(s),!u&&(n.show_state||n.show_attribute||n.attribute)&&d.push(Se(i,n.entity,n.attribute)),W(e.caption,d.join(" ")),e.caption.hidden=!d.length,e.glyph.hidden=n.show_icon===!1,Xn(e.glyph,i,n.entity,{icon:n.icon});let f=t.config.room_auto_colors!==!1&&l&&a?.attributes?.rgb_color,m=Array.isArray(f)&&f.length===3&&f.every(Number.isFinite)?"rgb("+f.join(",")+")":void 0,g=n.color||m||(l?t.config.color:"var(--secondary-text-color)");r.style.setProperty("--accent",$(g)),ze(e.glyph,{...n,color:g,show_background:!u&&n.show_background!==!1},i,n.entity);let b=$(n.icon_outline_color,"");e.glyph.style.webkitTextStroke=b?"1.5px "+b:"";let h=c==="switch"?{action:"toggle"}:an(n.entity)?et:qe;ct(r,t,n.entity,n,h),o&&(r.disabled=!0),r.dataset.disabled=String(o),o&&Q(r,i,t.root.host,n.entity,{tap_action:qe,hold_action:qe,double_tap_action:qe})}function Ar(e,t,n){let i=new Set,r=new Map;for(let a of t){let s=n(a,r);if(!s)continue;let o=a.index;i.add(o);let l=e.subs.get(o),u=a.sub_button_type==="select"||a.type==="select";(!l||l.selector!==u)&&(l?.el.remove(),l=ns(e,a),e.subs.set(o,l));let c=r.get(s)||0;kr(s,l.el,c),is(l,e,a),r.set(s,c+1)}for(let[a,s]of e.subs)i.has(a)||(s.el.remove(),e.subs.delete(a));return e.commands.hidden=!r.get(e.commands),e.badges.hidden=!r.get(e.badges),r}function Cr(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=Ut(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function Qn(e,t){let n=e.config,r=t&&n.media_layout==="aligned"&&n.media_progress===!0&&yr(e.hass,n).active?Yt(e.hass.states[n.entity]):null,a=r?.duration!=null?r:null,s=t?null:D(n.progress?.value);e.progress.hidden=!a&&s===null,e.elapsed.hidden=e.total.hidden=!a,a?(W(e.elapsed,Be(a.position)),W(e.total,Be(a.duration)),e.bar.max=Math.max(1,a.duration),e.bar.value=a.position,e.bar.setAttribute("aria-label",Be(a.position)+" / "+Be(a.duration))):s!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,s)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=$(n.progress?.color,"var(--accent)"),a?.ticking&&!e.tick?e.tick=setInterval(()=>{e.root.host.isConnected?Qn(e,!0):(clearInterval(e.tick),e.tick=null)},1e3):!a?.ticking&&e.tick&&(clearInterval(e.tick),e.tick=null)}function Er(e,t,n){let i=xr(e,t,n,"room"),r=Go(t,n),a=Math.max(1,Math.min(6,Math.round(D(t.room_control_columns)??4)));i.card.style.setProperty("--columns",a),i.card.classList.toggle("illustrated",r.illustrated),i.card.classList.toggle("state-value",zt(t.room_state_as_value)),wr(i,t,r.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0;let s=$(t.icon_border_color,"");i.artInner.style.boxShadow=s?"inset 0 0 0 2px "+s:"",Sr(i,r.metrics);let o=Le(n,t.secondary,t.entity);br(i.detail,o.text,t.secondary_bold),i.detail.hidden=!o.text,ct(i.detail,i,o.entity,{},o.entity?et:qe);let l=t.room_measures_position==="header"&&!r.illustrated&&!o.text&&!r.metrics.some(f=>f.cls==="state");i.metrics.classList.toggle("in-header",l),i.header.classList.toggle("with-metrics",l);let u=Ar(i,r.buttons,f=>f.type==="badge"||Je(f,"room-status")?i.badges:i.commands),c=Math.ceil((u.get(i.commands)||0)/a);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(l?2:1))*48;i.card.style.minHeight=r.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(o.text?180:156)+d+"px",i.footer.classList.toggle("divider",t.room_show_divider!==!1),i.footer.hidden=i.commands.hidden,vr(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!r.illustrated&&t.show_icon!==!1),Cr(i,!1),Qn(i,!1)}function zr(e,t,n){let i=xr(e,t,n,"panel"),r=t.entity?.startsWith("media_player."),a=!r&&["heading","strip"].includes(t.variant)?t.variant:"classic";i.card.classList.add(a),i.card.style.minHeight="",i.card.classList.toggle("media",!!r),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let s=t,o;if(r){let m=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(m);let g=yr(n,t),b=n.states[t.entity]?.attributes.entity_picture,h=m==="classic"||g.active;h?m==="expanded"&&(s={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):s={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let x=h&&s.illustration?.media_artwork===!0&&typeof b=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(b)&&!/[\x00-\x1f\x7f]/.test(b)?b:"";i.card.classList.toggle("art-tint",!!x),i.card.style.setProperty("--media-image",x?"url("+JSON.stringify(x)+")":"none"),o=[{entity:t.entity,state:g.title,secondary:g.detail,tap_action:t.value_tap_action,slot:1}]}else o=Xo(t,n);let l=!!(s.illustration||s.image);wr(i,s,a!=="strip"&&l),i.artButton.hidden=!0,Sr(i,o);let u=Mt(t).filter(m=>we(n,m.visibility??m.conditions,m.entity)),c=r&&u.find(m=>Je(m,"signature-media-open"));c&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=c.index,i.artButton.setAttribute("aria-label",c.name||"Détails"),ct(i.artButton,i,c.entity,c,et)):delete i.artButton.dataset.pinIndex,Ar(i,u,(m,g)=>m===c&&!i.artwork.hidden?null:m.type==="badge"?i.badges:a==="strip"&&m.column?i.rows.get(Number(m.column))?.inline:(g.get(i.commands)||0)<3?i.commands:null);let d=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",f=a==="classic"||a==="heading"&&!o.some(m=>m.primary);vr(i,t.title||(f?d:""),!1),Cr(i,r),Qn(i,r),i.footer.hidden=i.commands.hidden&&i.native.hidden}function ln(e){let t=Et.get(e);if(t){Et.delete(e),_r(t);for(let n of t.rows.values())n.request=null;clearInterval(t.tick),t.nativeControls?.dispose()}}var Mr=new WeakMap;function Ze(e,t){Mr.set(e,t),JSON.stringify(e.data)!==JSON.stringify(t)&&(e.data=structuredClone(t))}function dt(e){return Mr.get(e)??{}}var Nr={path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_mode:["Disposition","Arrangement"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],footer_width:["Largeur de la barre (px)","Bar width (px)"],footer_bottom_offset:["Marge inférieure (px)","Bottom offset (px)"],mobile_margin:["Marge mobile (px)","Mobile margin (px)"],mode:["Mode éclairage","Light mode"],role:["Vue arrosage","Irrigation view"],calendar:["Calendrier","Calendar"],stations:["Stations","Stations"],popup:["Popup associée","Linked popup"],logging_entity:["Entité de journalisation","Logging entity"],logging_attribute:["Attribut du journal","Logging attribute"],selected:["Sélection","Selected"],palette:["Palette","Palette"],lights:["Lumières","Lights"],scenes:["Scènes","Scenes"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},Lr=(e,t,n)=>[e,t,n],ut=(...e)=>e.map(t=>Array.isArray(t)?Lr(...t):Lr(t,t,t)),Tr={room_mode:ut(["classic","Classique","Classic"],["illustrated","Illustrée","Illustrated"]),media_layout:ut(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:ut(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"],["popup","Groupe de lumières","Light group"]),role:ut(["next","Prochain départ","Next start"],["history","Historique","History"],["empty","État du calendrier","Calendar status"],["weekdays","Jours de la semaine","Weekdays"])};function Pr(e,t){switch(e){case"room":return["room_mode","room_control_columns"];case"panel":return t.entity?.startsWith("media_player.")?t.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",ut(["classic","Classique","Classic"],["heading","Titre","Heading"],["strip","Bandeau","Strip"])],"information"];case"header":return[["variant",ut(["page","Page","Page"],["section","Section","Section"])]];case"navigation":return["footer_width","footer_bottom_offset","mobile_margin"];case"irrigation":return t.role==="weekdays"?["role"]:["role","calendar","stations","popup","logging_entity","logging_attribute"];case"hue":return["mode",...t.mode==="popup"?["lights","scenes"]:t.mode==="scene"?["palette","selected"]:[]];default:return[]}}function pt(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,s=>s.charCodeAt(0)),r=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let s=7;s>=0;s--)i.push(Math.floor(r/2**(8*s))&255);let a=(s,o)=>s>>>o|s<<32-o;for(let s=0;s<i.length;s+=64){let o=new Uint32Array(64);for(let h=0;h<16;h++){let x=s+h*4;o[h]=i[x]<<24|i[x+1]<<16|i[x+2]<<8|i[x+3]}for(let h=16;h<64;h++){let x=o[h-15],k=o[h-2],S=a(x,7)^a(x,18)^x>>>3,E=a(k,17)^a(k,19)^k>>>10;o[h]=o[h-16]+S+o[h-7]+E>>>0}let[l,u,c,d,f,m,g,b]=n;for(let h=0;h<64;h++){let x=a(f,6)^a(f,11)^a(f,25),k=f&m^~f&g,S=b+x+k+t[h]+o[h]>>>0,E=a(l,2)^a(l,13)^a(l,22),L=l&u^l&c^u&c,A=E+L>>>0;b=g,g=m,m=f,f=d+S>>>0,d=c,c=u,u=l,l=S+A>>>0}[l,u,c,d,f,m,g,b].forEach((h,x)=>{n[x]=n[x]+h>>>0})}return n.map(s=>s.toString(16).padStart(8,"0")).join("")}var rs={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function as(e,t){let n={...e&&typeof e=="object"?e:{},...t};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=pt(String(n.code))),delete n.code,delete n.new_code,n}function jr(e,t){let n=new Map(e.map(i=>[i.value,i]));for(let i of t)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var Ir=e=>Array.isArray(e)?e.map(String):[],ei=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._input&&this._value?.code_hash!==t?.code_hash&&(this._input.value=""),this._value=t,this._render()}set cardConfig(t){this._cardConfig=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let t=document.createElement("ha-form");t.computeLabel=u=>u.label,t.addEventListener("value-changed",u=>{if(u.stopPropagation(),u.target!==t)return;let c={},d=dt(t);for(let f of t.schema){let m=f.name,g=u.detail.value[m]??(f.selector.select?.multiple?[]:d[m]);JSON.stringify(g)!==JSON.stringify(d[m])&&(c[m]=g)}Object.keys(c).length&&this._emit(c)}),this._form=t;let n=document.createElement("label"),i=document.createElement("span"),r=document.createElement("input");r.type="password",r.autocomplete="new-password",r.inputMode="numeric",r.addEventListener("input",()=>this._updateCode()),n.append(i,r);let a=document.createElement("button");a.type="button",a.addEventListener("click",()=>{if(!/^[0-9]+$/.test(r.value))return;let u=pt(r.value);r.value="",this._emit({code_hash:u})});let s=document.createElement("span");s.setAttribute("role","status");let o=document.createElement("div");o.append(n,a,s);let l=document.createElement("style");l.textContent=":host{display:block}div{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end}div[hidden]{display:none}label{display:grid;gap:4px}input,button{box-sizing:border-box;min-height:44px;border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;color:var(--primary-text-color);background:var(--secondary-background-color);font:inherit}input{width:100%}button{cursor:pointer}button:disabled{opacity:.55}span[role=status]{grid-column:1/-1;color:var(--secondary-text-color);font-size:.875em}",this.shadowRoot.append(l,t,o),Object.assign(this,{_controls:o,_input:r,_inputLabel:i,_save:a,_status:s})}_emit(t){this._value=as(this._value,t),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let t=this._hass,n=t.user?.id;if(this._connection===t.connection&&this._user===n&&this._admin===t.user?.is_admin||(this._connection=t.connection,this._user=n,this._admin=t.user?.is_admin,this._users=[],!this._admin||!t.callWS))return;let i=t.connection;t.callWS({type:"config/auth/list"}).then(r=>{this._connection!==i||this._user!==n||!this._admin||(this._users=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{})}_updateCode(){let t=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=t?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:t?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let t=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",r=this._words=rs[i],a=!!this._value&&n.enabled!==!1,s=[{name:"enabled",label:r.enabled,selector:{boolean:{}}}],o={enabled:a};if(a){this._loadUsers();let u=n.scope==="sub_buttons"?"sub_buttons":"card";if(s.push({name:"scope",label:r.scope,selector:{select:{options:[{value:"card",label:r.card},{value:"sub_buttons",label:r.buttons}]}}}),o.scope=u,u==="sub_buttons"){let f=this._cardConfig||{},m=f.sub_buttons??f.items??f.sub_button,b=(Array.isArray(m)?m:[...m?.main||[],...m?.bottom||[]]).flatMap(h=>h?.buttons??h?.group??[h]).map((h,x)=>{let k=typeof h=="string"?h:h?.entity,S=h?.name||this._hass.states?.[k]?.attributes?.friendly_name||k||r.button;return{value:String(x+1),label:x+1+" · "+S}});o.sub_buttons=Ir(n.sub_buttons),s.push({name:"sub_buttons",label:r.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:jr(b,o.sub_buttons)}}})}let c=this._hass.user,d=this._users?.length?this._users:c?.id?[{value:c.id,label:c.name||c.id}]:[];o.users=Ir(n.users),s.push({name:"users",label:r.users,selector:{select:{multiple:!0,custom_value:!0,options:jr(d,o.users)}}})}let l=JSON.stringify(s);l!==this._signature&&(this._signature=l,t.schema=s),Ze(t,o),t.hass=this._hass,this._controls.hidden=!a,a||(this._input.value=""),this._inputLabel.textContent=r.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",ei);var os={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},ii=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function be(e,t,n){return{name:e,label:t,selector:n}}var Fr=e=>({select:{options:e}}),Or={ui_action:{default_action:"none"}},ti=e=>({number:{min:e,max:86400,mode:"box",unit_of_measurement:"s"}});function Br(e,t,n){let i=new Map(t.map(r=>[r.value,r]));for(let r of Array.isArray(n)?n:[])i.has(r)||i.set(r,{value:r,label:r});return be("users",e.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function ss(e,t,n){let i=[be("enabled",t.rule_enabled,{boolean:{}}),be("name",t.name,{text:{}}),Br(t,n,e.users),be("trigger",t.trigger,Fr(["template","event","idle"].map(r=>({value:r,label:t[r]}))))];return e.trigger==="template"&&i.push(be("template",t.template,{template:{}}),be("on_change",t.on_change,{boolean:{}}),be("fire_on_load",t.fire_on_load,{boolean:{}})),e.trigger==="event"&&i.push(be("event_type",t.event_type,{text:{}}),be("event_data",t.event_data,{object:{}})),e.trigger==="idle"&&i.push(be("seconds",t.seconds,ti(1))),i.push(be("action",t.action,Or),be("delay",t.delay,ti(0)),be("return_after",t.return_after,ti(0))),e.trigger==="template"&&i.push(be("return_on_false",t.return_on_false,{boolean:{}})),(Number(e.return_after)>0||e.return_on_false||e.return_action||e.return_mode==="action")&&(i.push(be("return_mode",t.return_mode,Fr([{value:"previous",label:t.previous},{value:"action",label:t.custom}]))),qr(e)==="action"&&i.push(be("return_action",t.return_action,Or))),i}function qr(e){return e.return_mode==="previous"?"previous":e.return_mode==="action"||e.return_action?"action":"previous"}function Dr(e,t,n,i){ii(e.schema,n)||(e.schema=n);let r={};for(let{name:a}of n)i[a]!==void 0&&(r[a]=i[a]);Ze(e,r),e.hass=t}function Rr(e){let t=document.createElement("ha-form");return t.computeLabel=n=>n.label,t.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==t||!n.detail?.value)return;let i={},r=dt(t);for(let{name:a}of t.schema){let s=n.detail.value[a];ii(s,r[a])||(i[a]=s)}Object.keys(i).length&&e(i)}),t}function Wr(e,t){let n={...e};for(let[i,r]of Object.entries(t))r===void 0||r===""||r===null?delete n[i]:n[i]=r;return n}var ni=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(t){this._value=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}_emit(t){ii(this._value,t)||(this._value=t,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(t){this._emit({...this._value,rules:t})}_build(){let t=document.createElement("style");t.textContent=":host{display:block}details{margin:8px 0;padding:8px;border:1px solid var(--divider-color,#888);border-radius:8px}summary{cursor:pointer;min-height:32px;line-height:32px}button{cursor:pointer;font:inherit;color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;min-height:40px}button:disabled{opacity:.5}.actions{display:flex;flex-wrap:wrap;gap:4px;margin-block:8px}",this._global=Rr(n=>this._emit(Wr(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(t,this._global,this._list,this._add)}_createRow(){let t=document.createElement("details"),n=document.createElement("summary"),i={row:t,summary:n};i.form=Rr(a=>{let s=[...this._rules()],o=this._rows.indexOf(i);o<0||(s[o]=Wr(s[o],a),this._updateRules(s))});let r=document.createElement("div");r.className="actions";for(let a of["up","down","remove"]){let s=document.createElement("button");s.type="button",s.addEventListener("click",()=>{let o=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let u=l+(a==="up"?-1:1);a==="remove"?o.splice(l,1):u>=0&&u<o.length&&([o[l],o[u]]=[o[u],o[l]]),this._updateRules(o),a!=="remove"&&(i.row.open=!1,this._rows[u].row.open=!0,this._rows[u].summary.focus())}),r.append(s),i[a]=s}t.append(n,i.form,r),this._list.append(t),this._rows.push(i)}_loadAccounts(){let{user:t,connection:n,callWS:i}=this._hass;this._identity===t?.id&&this._admin===t?.is_admin&&this._connection===n||(Object.assign(this,{_identity:t?.id,_admin:t?.is_admin,_connection:n}),this._accounts=t?.id?[{value:t.id,label:t.name||t.id}]:[],!(!t?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(r=>{this._identity!==t.id||this._connection!==n||!this._admin||(this._accounts=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let t=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=os[t],i=!!this._value&&this._value.enabled!==!1,r=[be("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),r.push(Br(n,this._accounts,this._value.users))),Dr(this._global,this._hass,r,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let a=this._rules();for(;this._rows.length<a.length;)this._createRow();for(;this._rows.length>a.length;)this._rows.pop().row.remove();a.forEach((s,o)=>{let l=s||{},u=this._rows[o];u.summary.textContent=l.name||n.rule+" "+(o+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let c of["up","down","remove"])u[c].textContent=n[c];u.up.disabled=o===0,u.down.disabled=o===a.length-1,Dr(u.form,this._hass,ss(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:qr(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",ni);var Vr=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),cn=e=>!!(e&&typeof e=="object"&&!Array.isArray(e)),dn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),ls=(e,t)=>Object.hasOwn(e??{},t),ri=e=>e==null||e==="",oi={text:{}},ht={entity:{}},cs={entity:{multiple:!0}},tt={boolean:{}},ai={ui_action:{}},Ce=(e,t,n=1)=>({number:{mode:"box",...e==null?{}:{min:e},...t==null?{}:{max:t},step:n}}),mt=(e,t=!1)=>({choices:e,multiple:t}),R=(e,t,n,i=oi,r={})=>({name:e,fr:t,en:n,selector:i,...r}),si=[["apparent_temperature","Ressenti","Feels like"],["humidity","Humidité","Humidity"],["pressure","Pression","Pressure"],["wind_speed","Vent","Wind speed"],["wind_gust_speed","Rafales","Wind gusts"],["wind_bearing","Direction du vent","Wind direction"],["precipitation","Précipitations","Precipitation"],["uv_index","Indice UV","UV index"]],ds=new Set(si.map(([e])=>e));function Ve(e,t,n,i,r){return{id:e,fr:t,en:n,scope:i,fields:r}}var ft=[],us=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],ps=[R("enabled","Afficher cet emplacement","Show this slot",tt,{kind:"slot_enabled"}),R("name","Nom","Name"),R("icon","Icône","Icon",{icon:{}}),R("color","Couleur","Color"),R("primary_entity","Entité principale","Primary entity",ht,{key:"primary",kind:"entity_src"}),R("primary_text","Valeur principale en texte ou modèle","Primary text or template",oi,{key:"primary",kind:"text_src"}),R("primary_unit","Unité principale","Primary unit"),R("primary_precision","Décimales de la valeur principale","Primary decimals",Ce(0,6)),R("secondary_entity","Entité secondaire","Secondary entity",ht,{key:"secondary",kind:"entity_src"}),R("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",oi,{key:"secondary",kind:"text_src"}),R("secondary_unit","Unité secondaire","Secondary unit"),R("secondary_precision","Décimales de la valeur secondaire","Secondary decimals",Ce(0,6)),R("flow_entity","Entité contrôlant les flèches","Entity controlling arrows",ht),R("flow_unit","Unité du flux","Flow unit"),R("invert_flow","Inverser le sens du flux","Reverse flow direction",tt,{fallback:!1}),R("animate","Animer les flèches","Animate arrows",tt,{fallback:!0}),R("tap_action","Appui sur le bloc","Slot tap action",ai),R("primary_tap_action","Appui sur la valeur principale","Primary tap action",ai),R("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",ai)],ms=[["imports","Import depuis le réseau","Grid imports"],["solar","Production solaire","Solar generation"],["discharges","Décharge des batteries","Battery discharge"],["charges","Charge des batteries","Battery charging"],["exports","Injection vers le réseau","Grid exports"]];function fs(e){switch(e){case"flow":return[Ve("main","","",ft,[R("height","Hauteur à trois rangées (px)","Three-row height (px)",Ce(280,600)),R("deadband","Seuil minimal d’animation","Animation deadband",Ce(0,null,"any"))]),...us.map(([t,n],i)=>Ve("slot"+(i+1),i+1+" · "+t,i+1+" · "+n,["slots",String(i+1)],ps))];case"daily_history":return[Ve("main","","",ft,[R("days","Nombre de jours","Days",Ce(1,366)),R("visible_rows","Lignes visibles","Visible rows",Ce(1,366)),R("positive_only","Valeurs positives uniquement","Positive values only",tt),R("value_label","Titre de la colonne","Value column title"),R("unit","Unité","Unit")])];case"energy_balance":return[Ve("main","","",ft,[...ms.map(([t,n,i])=>R(t,n,i,cs)),R("unit","Unité des compteurs","Counter unit"),R("time_zone","Fuseau horaire","Time zone")]),...[["Réseau","Grid"],["Solaire","Solar"],["Batterie","Battery"]].map(([t,n],i)=>Ve("segment"+i,t,n,["segments",i],[R("name","Libellé","Label"),R("color","Couleur","Color")]))];case"weather":return[Ve("main","","",ft,[R("presentation","Présentation météo","Forecast display",mt([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),R("forecast_type","Période","Forecast type",mt([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),R("count","Nombre de prévisions","Number of forecasts",Ce(1,12)),R("precision","Décimales des prévisions","Forecast decimals",Ce(0,1)),R("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:t=>(t.presentation??"strip")==="strip"}),R("show_clock","Afficher l’heure et la date","Show clock and date",tt,{fallback:!0,when:t=>(t.presentation??"strip")==="strip"}),R("show_current","Conditions actuelles","Current conditions",mt([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:t=>(t.presentation??"strip")!=="strip"}),R("show_details","Afficher le détail sélectionné","Show selected forecast detail",tt,{fallback:!0,when:t=>(t.presentation??"strip")!=="strip"})]),Ve("metrics","Mesures actuelles","Current measurements",ft,[R("current_precision","Décimales de la température actuelle","Current temperature decimals",Ce(0,2)),R("metric_mode","Sélection des mesures","Metric selection",mt([["auto","Automatique","Automatic"],["list","Liste personnalisée","Custom list"]]),{key:"current_metrics",kind:"metric_mode"}),R("current_metrics","Mesures affichées","Visible measurements",mt(si,!0),{when:t=>Array.isArray(t.current_metrics)})]),...[["temperature","Température","Temperature"],["condition","Conditions météo","Weather condition"],...si].map(([t,n,i])=>Ve("local"+t,"Source locale · "+n,"Local source · "+i,["local",t],[R("entity","Entité","Entity",ht),R("attribute","Attribut","Attribute"),R("unit","Unité","Unit"),R("scale","Multiplicateur","Multiplier",Ce(null,null,"any")),R("precision","Décimales","Decimal places",Ce(0,2))]))];case"wind_rose":return[Ve("main","","",ft,[R("direction_entity","Autre entité de direction (facultatif)","Override direction entity (optional)",ht),R("speed_entity","Entité de vitesse du vent","Wind speed entity",ht),R("hours","Période initiale","Initial period",mt([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24}),R("show_period_buttons","Afficher les boutons de période","Show period buttons",tt,{fallback:!0}),R("direction_offset","Correction de direction (°)","Direction offset (°)",Ce(null,null,"any")),R("calm_threshold","Seuil de calme","Calm threshold",Ce(0,null,"any"),{when:t=>!!t.speed_entity}),R("refresh_interval","Actualisation de l’historique (secondes)","History refresh (seconds)",Ce(60,null)),R("color","Couleur des secteurs","Sector color")])];default:return[]}}function ci(e,t){return t.reduce((n,i)=>n?.[i],e)}function Hr(e,t){let n=ci(e,t);return t[0]==="local"&&typeof n=="string"?{entity:n}:n??{}}function Ur(e,t,n){if(!t.length)return n;let[i,...r]=t,a=Ur(e?.[i],r,n),s=Array.isArray(e)||typeof i=="number"?[...Array.isArray(e)?e:[]]:{...e};return a===void 0&&!Array.isArray(s)?delete s[i]:s[i]=a,s}function hs(e,t,n){let i=e[t.key??t.name];switch(t.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return dn(i)?i:void 0;case"text_src":return dn(i)?void 0:i;case"metric_mode":return Array.isArray(i)?"list":"auto";case"numeric_choice":return String(i??t.fallback);default:return i??t.auto??t.fallback}}function $r(e,t){let n={},i=Hr(e,t.scope);for(let r of t.fields){if(r.when&&!r.when(e))continue;let a=hs(i,r,ci(e,t.scope)!=null);a!==void 0&&(n[r.name]=a)}return n}function gs(e,t,n){let i=ci(e,t.scope),r=$r(e,t),a={...Hr(e,t.scope)},s=!1;for(let l of t.fields){if(l.when&&!l.when(e))continue;let u=l.key??l.name,c=n[l.name];if(Vr(r[l.name],c)||!ls(n,l.name)&&(l.fallback!==void 0||l.auto||["metric_mode","tri","slot_enabled"].includes(l.kind)))continue;let d=c;l.kind==="tri"?d=c==="yes"?!0:c==="no"?!1:void 0:l.kind==="metric_mode"?d=c==="list"?[]:void 0:l.kind==="numeric_choice"?d=ri(c)?void 0:Number(c):l.auto&&c===l.auto&&(d=void 0),l.kind==="entity_src"&&!dn(d)&&(d=void 0),!(l.kind==="text_src"&&ri(d)&&dn(a[u]))&&(u==="current_metrics"&&l.name==="current_metrics"&&Array.isArray(c)&&(d=[...c,...(e.current_metrics??[]).filter(f=>!ds.has(f)&&!c.includes(f))]),ri(d)?delete a[u]:a[u]=d,s=!0)}if(!s)return e;t.scope[0]==="local"&&!cn(i)&&Object.keys(a).every(l=>l==="entity")&&(a=a.entity),cn(a)&&!Object.keys(a).length&&(a=void 0);let o=Ur(e,t.scope,a);return t.scope.length&&cn(o[t.scope[0]])&&!Object.keys(o[t.scope[0]]).length&&delete o[t.scope[0]],Vr(e,o)?e:o}var bs=":host { display:block } details { margin:6px 0; border:1px solid var(--divider-color); border-radius:12px; padding:0 12px } summary { min-height:42px; display:list-item; align-content:center; cursor:pointer; font:inherit } ha-form { display:block; margin:4px 0 10px } summary:focus-visible { outline:2px solid var(--primary-color) }";function ys(e,t){let n=e.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,r,a])=>({value:i,label:t==="fr"?r:a}))}}),{name:e.name,label:e[t],selector:n}}var li=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._value=t,this.render()}get value(){return this._value}set hass(t){this._hass=t,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let t=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=ke(this._value);if(this.layout!==n||this.language!==t){this.layout=n,this.language=t,this.groups=[];let i=document.createElement("style");i.textContent=bs,this.shadowRoot.replaceChildren(i);for(let r of fs(n))this.addSection(r)}for(let i of this.groups)this.refreshSection(i)}addSection(t){let n=this.shadowRoot,i={sec:t};if(t.id!=="main"){n=document.createElement("details");let r=document.createElement("summary");r.textContent=t[this.language],n.append(r),this.shadowRoot.append(n),n.addEventListener("toggle",()=>this.refreshSection(i)),i.details=n}i.parent=n,this.groups.push(i)}refreshSection(t){let{sec:n,parent:i,details:r}=t;if(r&&(r.hidden=this.layout==="weather"&&(this._value.presentation??"strip")==="strip",r.hidden||!r.open))return;if(!t.form){let u=document.createElement("ha-form");u.computeLabel=c=>c.label,u.addEventListener("value-changed",c=>{if(c.target!==u||(c.stopPropagation(),!cn(c.detail?.value)))return;let d=gs(this._value,n,c.detail.value);d!==this._value&&(this._value=d,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:d},bubbles:!0,composed:!0})))}),i.append(u),t.form=u}let a=t.form,s=n.fields.filter(u=>!u.when||u.when(this._value)),o=s.map(u=>u.name).join("|");o!==t.schemaKey&&(a.schema=s.map(u=>ys(u,this.language)),t.schemaKey=o);let l=$r(this._value,n);a.hass=this._hass,Ze(a,l)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",li);var Xe=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),Ge=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),Nt=e=>typeof e=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(e),Jr=["off","idle","standby","unknown","unavailable"],xs=[{condition:"state",state_not:Jr}];function pi(e){return e?.length?Xe(e,xs)?"active":Xe(e,[{condition:"state",state:"on"}])?"on":Xe(e,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function mi(e){return Array.isArray(e.information)?"custom":e.secondary===!1?"none":e.secondary==null?"auto":"custom"}function fi(e){if(Array.isArray(e.information))return e.information;let t=e.secondary;return t==null||t===!1?[]:[Ge(t)?t:Nt(t)?{entity:t}:{text:t}]}function Zr(e){return e.illustration!==void 0?"illustration":"image"}function hi(e,t){switch(t){case"alert_badge":return e.alert_manager!==!1&&e.alert_manager?.show_badge!==!1;case"image_url":{let n=e[Zr(e)];return Ge(n)?n.image:n}case"secondary_text":return Ge(e.secondary)?e.secondary.text:Nt(e.secondary)?void 0:e.secondary;case"secondary_entity":return Nt(e.secondary)?e.secondary:e.secondary?.entity;case"path":return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:e.path;case"temperature_entity":case"humidity_entity":return Gn(e,t);case"show_state":return e.show_state??(sn(e)?!0:void 0);case"room_mode":return e.room_mode??(e.illustration||e.image?"illustrated":"classic");case"variant":return e.variant??(ke(e)==="header"?"page":"classic");case"media_layout":return e.media_layout??"classic";case"calendar":return e.calendar??(e.entity?.startsWith("calendar.")?e.entity:void 0);case"presentation":return e.presentation??"carousel";case"mode":return e.mode??"light";case"role":return e.role??"next";case"secondary_attribute":return e.secondary?.attribute;case"activity_information_mode":return mi(e);case"visibility_preset":return pi(e.visibility);case"square_mode":return e.controls==="measure"?"measure":"default";case"controls":return e.controls===!1?"none":["native",void 0].includes(e.controls)?"auto":e.controls;case"type":case"compact_mode":return e[t]??"default";case"value_style":return e[t]??"text";case"control":return e[t]??"auto";case"format":return e[t]??"state";default:return e[t]}}function Te(e,t,n){n==null||n===""?delete e[t]:e[t]=n}function vs(e,t,n){if(Xe(hi(e,t),n))return e;let i={...e};switch(t){case"calendar":!n&&e.entity?.startsWith("calendar.")&&delete i.entity,Te(i,t,n);break;case"alert_badge":{n===!0&&e.alert_manager===!1?delete i.alert_manager:i.alert_manager={...Ge(e.alert_manager)?e.alert_manager:{},show_badge:n};break}case"image_url":{let r=Zr(e);Ge(e[r])?(i[r]={...e[r]},Te(i[r],"image",n)):Te(i,r,n);break}case"path":e.tap_action?.action==="navigate"?(i.tap_action={...e.tap_action},Te(i.tap_action,"navigation_path",n),Object.hasOwn(e,"path")&&Te(i,"path",n)):Te(i,"path",n);break;case"secondary_entity":case"secondary_attribute":case"secondary_text":{if(!Ge(e.secondary)&&t==="secondary_text"&&!Nt(e.secondary))Te(i,"secondary",n);else{let r=Ge(e.secondary)?{...e.secondary}:{};Nt(e.secondary)?r.entity=e.secondary:e.secondary!=null&&!Ge(e.secondary)&&(r.text=e.secondary),Te(r,t.slice(10),n),Object.keys(r).length?i.secondary=r:delete i.secondary}break}case"temperature_entity":case"humidity_entity":{n?i[t]=n:(delete i[t],Gn(i,t)&&(i[t]=null));break}case"square_mode":Te(i,"controls",n==="measure"?"measure":void 0);break;case"activity_information_mode":{delete i.secondary,delete i.information,n==="custom"&&(i.information=fi(e)),n==="none"&&(i.secondary=!1);break}case"visibility_preset":n==="always"?delete i.visibility:n==="active"?i.visibility=[{condition:"state",state_not:[...Jr]}]:(n==="on"||n==="playing")&&(i.visibility=[{condition:"state",state:n}]);break;default:Te(i,t,n)}return i}var gt={...Nr,styles:["CSS personnalisé","Custom CSS"],presentation:["Présentation","Presentation"],entity:["Entité","Entity"],name:["Nom","Name"],icon:["Icône","Icon"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],secondary_attribute:["Attribut secondaire","Secondary attribute"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Bouton dans la tuile","Inline button"],activity_visibility:["Visibilité","Visibility"],activity_information:["Informations","Information"],activity_information_mode:["Informations affichées","Displayed information"],activity_command:["Action du bouton","Button action"],add_information:["Ajouter une information","Add information"],attribute:["Attribut (facultatif)","Attribute (optional)"],prefix:["Préfixe","Prefix"],text:["Texte ou modèle Jinja","Text or Jinja template"],format:["Format","Format"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"]},Gr={...Tr,presentation:[["carousel","Carrousel","Carousel"],["chips","Résumé compact","Compact summary"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["humidity","Consigne d’humidité","Target humidity"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"]],value_style:[["text","Texte","Text"],["button","Bouton","Button"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"],["action","Action personnalisée","Custom action"]],activity_information_mode:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["custom","Personnalisées","Custom"]],format:[["state","Valeur","Value"],["time","Heure","Time"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function Kr(e,t,n){let i=n??Gr[e],r;return i?r={select:{mode:"dropdown",options:i.map(([a,s,o])=>({value:a,label:t?o:s}))}}:e==="styles"||e==="text"?r={text:{multiline:!0}}:e==="path"?r={navigation:{}}:e==="calendar"?r={entity:{domain:"calendar"}}:e==="entity"||e.endsWith("_entity")?r={entity:{}}:e==="room_control_columns"?r={number:{mode:"box",min:1,max:6,step:1}}:["footer_width","footer_bottom_offset","mobile_margin"].includes(e)?r={number:{mode:"box",min:0}}:e==="stations"?r={select:{options:[],custom_value:!0,multiple:!0}}:e==="lights"?r={entity:{domain:"light",multiple:!0}}:["information","scenes","palette"].includes(e)?r={object:{}}:e==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(e)?r={boolean:{}}:e.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:e,label:gt[e][t],selector:r}}var di=e=>typeof e=="string"?{entity:e}:e||{},Lt=["tap_action","hold_action","double_tap_action"],un;function ws(){return customElements.get("ha-form")?Promise.resolve():(un||(un=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{un=void 0})),un)}var ui;function _s(){return customElements.get("ha-card-conditions-editor")?Promise.resolve():(ui??=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"conditional",conditions:[],card:{type:"markdown",content:""}})).constructor.getConfigElement(),!customElements.get("ha-card-conditions-editor"))throw new Error("Conditions editor unavailable")})().finally(()=>{ui=void 0}),ui)}var gi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[]}setConfig(t){Xe(this._config,t)||(this._draft=void 0),this._config=t,this._render()}set hass(t){let n=(t?.language||t?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=t,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{for(let{form:i}of this._forms)i.hass=t;this._custom?.forEach(({element:i})=>{i.hass=t}),this._conditionEditors?.forEach(({editor:i})=>{i.hass=t})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,ws().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let t=document.createElement("p");t.setAttribute("role","alert"),t.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(t),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(t){Xe(this._config,t)||(this._config=t,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0})))}_details(t,n,i){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let a=document.createElement("summary");return a.textContent=n,r.append(a),t.append(r),r}_form(t,n,i,r,a={}){let s=document.createElement("ha-form");s.hass=this._hass,s.schema=n.map(o=>Array.isArray(o)?Kr(o[0],this._language,o[1]):Kr(o,this._language)),s.computeLabel=o=>a[o.name]??o.label,s.addEventListener("value-changed",o=>{if(o.stopPropagation(),o.target!==s||!o.detail?.value)return;let l=i(),u=l;for(let{name:c}of s.schema){let d=hi(l,c),f=o.detail.value[c];f===void 0&&(d===void 0||!Object.hasOwn(dt(s),c))||d==null&&(f===""||f===!1)||Xe(d,f)||(u=vs(u,c,f))}u!==l&&r(u)}),this._forms.push({form:s,read:i}),t.append(s)}_button(t,n,i,{icon:r,disabled:a}={}){let s=document.createElement("button");if(s.type="button",s.disabled=!!a,s.title=n,r){s.setAttribute("aria-label",n);let o=document.createElement("ha-icon");o.icon=r,s.append(o)}else s.textContent=n;s.addEventListener("click",i),t.append(s)}_roomMeasurements(t,n,i,r){let a=s=>gt[s][this._language];for(let s of["temperature_entity","humidity_entity"]){let o=this._details(t,a(s),s);this._form(o,[s],n,i,{[s]:this._language?"Sensor":"Capteur"});let l=[...r].filter(([,u])=>u===s);for(let[u]of l){let c=()=>di(this._config.sub_buttons[u]),d=c(),f=l.length===1?o:this._details(o,d.name||this._hass.states?.[d.entity]?.attributes.friendly_name||d.entity||a(s),s+u),m=g=>{let b=[...this._config.sub_buttons];b[u]=g,i({...this._config,sub_buttons:b})};this._form(f,["show_state","icon"],c,m),this._form(this._details(f,a("actions"),s+u+"actions"),Lt,c,m)}}}_activitySettings(t,n,i,r){let a=c=>gt[c][this._language],s=this._details(t,a("activity_visibility"),n+"visibility");pi(i().visibility)!=="custom"&&this._form(s,["visibility_preset"],i,r);let o=!1,l=async()=>{if(!s.open||o)return;o=!0;try{await _s()}catch{if(s.isConnected){let d=document.createElement("p");d.textContent=this._language?"The conditions editor is unavailable.":"L’éditeur de conditions est indisponible.",s.append(d)}return}if(!s.isConnected)return;let c=document.createElement("ha-card-conditions-editor");c.addEventListener("value-changed",d=>{if(d.target!==c||!Array.isArray(d.detail?.value))return;d.stopPropagation();let f={...i()};Te(f,"visibility",d.detail.value.length?d.detail.value:void 0),r(f)}),s.append(c),this._conditionEditors.push({editor:c,read:i}),this._refreshConditions()};s.addEventListener("toggle",l),l();let u=this._details(t,a("activity_information"),n+"information");if(this._form(u,["activity_information_mode"],i,r),mi(i())==="custom"){let c=()=>fi(i()),d=f=>{let m={...i(),information:f};delete m.secondary,r(m)};for(let[f,m]of c().entries()){let g=m?.entity||i().entity,b=this._hass.states?.[g]?.attributes.friendly_name||g||a("activity_information"),h=this._details(u,b,n+"information"+f),x=()=>c()[f]||{};this._form(h,["entity","attribute","format","prefix","text"],x,k=>{d(c().map((S,E)=>E===f?k:S))}),this._button(h,a("remove"),()=>d(c().filter((k,S)=>S!==f)),{icon:"mdi:delete-outline"})}this._button(u,a("add_information"),()=>{let f=c().length;d([...c(),i().entity?{entity:i().entity}:{}]);let m=this.shadowRoot.querySelector('details[data-key="'+n+"information"+f+'"]');m&&(m.open=!0)})}i().control==="action"&&this._form(this._details(t,a("activity_command"),n+"command"),["name","icon","tap_action"],()=>i().command||{},c=>r({...i(),command:c}))}_refreshConditions(){for(let{editor:t,read:n}of this._conditionEditors??[]){t.hass=this._hass;let i=n().visibility,r=Array.isArray(i)?i:i?[i]:[];Xe(t.conditions,r)||(t.conditions=structuredClone(r))}}_list(t,n,i){let r=n==="items"&&ke(this._config)==="navigation",a=n==="items"&&!r,s=this._config[n]||[];if(!Array.isArray(s)||s.some(f=>f?.buttons||f?.group)||!a&&!this._config[n]&&this._config.sub_button)return;let o=f=>gt[f][this._language],l=document.createElement("section"),u=document.createElement("h3");u.textContent=o(r?"links":n),l.append(u),t.append(l);let c=a&&this._draft,d=Array.from({length:s.length+ +!!c},(f,m)=>m).filter(f=>!i.has(f));for(let[f,m]of d.entries()){let g=m>=s.length,b=()=>di(g?this._draft:this._config[n]?.[m]),h=b(),x=o(r?"newLink":a?"newItem":"newSub"),k=this._details(l,h.name||this._hass.states?.[h.entity]?.attributes.friendly_name||h.entity||x,n+m);k.firstElementChild.dataset.row=String(m),g&&(k.open=!0);let S=p=>{if(a&&!p.entity){g&&(this._draft=p,this._render());return}let T=[...this._config[n]||[]];T[m]=p,g&&(this._draft=void 0),this._emit({...this._config,[n]:T})},E=ke(this._config)==="square"?["badge","Badge","Badge"]:["mode_badge","Badge de mode","Mode badge"],L=r?["name","icon",...!h.tap_action||h.tap_action.action==="navigate"?["path"]:[],"entity"]:a?["entity","name","control","icon","image_url"]:["entity","name",["type",[...Gr.type,E]],"icon","show_state"];this._form(k,L,b,S),a&&this._activitySettings(k,n+m,b,S),this._form(this._details(k,o("actions"),n+m+"actions"),Lt,b,S);let A=document.createElement("div");A.className="tools",k.append(A);let M=p=>{if(g){this._draft=void 0,this._render();return}let T=[...this._config[n]];if(p){let y=d[f+p];[T[m],T[y]]=[T[y],T[m]]}else T.splice(m,1);this._structure=void 0,this._emit({...this._config,[n]:T})};g||(this._button(A,o("up"),()=>M(-1),{icon:"mdi:arrow-up",disabled:f===0}),this._button(A,o("down"),()=>M(1),{icon:"mdi:arrow-down",disabled:f===d.length-1})),this._button(A,o("remove"),()=>M(0),{icon:"mdi:delete-outline"})}this._button(l,o(r?"addLink":a?"addItem":"addSub"),()=>{if(a)this._draft={},this._render();else{let f=[...this._config[n]||[],{}];this._emit({...this._config,[n]:f});let m=this.shadowRoot.querySelector('summary[data-row="'+(f.length-1)+'"]');m&&(m.parentElement.open=!0,m.focus())}},{disabled:!!c})}_component(t,n,i){let r=document.createElement(n),a=i&&"signature_"+i;r.addEventListener("value-changed",s=>{if(s.target!==r)return;if(s.stopPropagation(),!i){this._emit(s.detail.value);return}let o={...this._config};delete o[a],Te(o,i,s.detail.value),this._emit(o)}),this._custom.push({element:r,option:i,alias:a}),t.append(r)}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let t=this._config,n=ke(t),i=n==="activities",r=n==="navigation",a=i||r?"items":"sub_buttons",s=["compact","square"].includes(n),o=["weather","wind_rose","flow","energy_balance","daily_history"].includes(n);i||(this._draft=void 0);let l=t[a],u=new Map;if(n==="room"&&Array.isArray(l)&&!l.some(g=>g?.buttons||g?.group))for(let g of Mt(t)){let b=sn(g);b&&u.set(g.index-1,b)}let c=g=>i&&[pi(g?.visibility)==="custom",mi(g||{}),fi(g||{}).map(b=>b?.entity),g?.control==="action"],d=JSON.stringify([this._language,n,t.mode,t.role,i&&t.presentation,t.media_layout,t.entity?.startsWith("media_player."),Array.isArray(l)?l.map((g,b)=>[!!(g?.buttons||g?.group),c(g),r&&!!g?.tap_action&&g.tap_action.action!=="navigate",u.get(b)]):typeof l,!!t.sub_button,this._draft&&c(this._draft)]),f=()=>this._config,m=g=>this._emit(g);if(this._structure!==d){this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(E=>E.dataset.key)),this._structure=d,this._forms=[],this._custom=[],this._conditionEditors=[];let g=document.createElement("style");g.textContent=":host{display:block;color:var(--primary-text-color)}ha-form,section,details{display:block;margin-block:8px}details{border:1px solid var(--divider-color);border-radius:12px;padding:8px 12px}summary{cursor:pointer;min-height:32px;line-height:32px}h3{font-size:1rem;font-weight:600;margin:16px 0 4px}.tools{display:flex;gap:4px;justify-content:flex-end}button{min-height:40px;padding:4px 12px;border:0;border-radius:12px;background:var(--secondary-background-color);color:var(--primary-text-color);font:inherit;cursor:pointer}button:disabled{opacity:.42;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color)}button ha-icon{--mdc-icon-size:18px}";let b=document.createElement("div");this.shadowRoot.replaceChildren(g,b);let h=E=>gt[E][this._language],x=["name","icon","alert_badge"];i?this._form(b,["name","presentation","hide_empty","alert_badge"],f,m):r||["flow","energy_balance"].includes(n)?this._form(b,["name","alert_badge"],f,m):n==="irrigation"&&t.role!=="weekdays"?this._form(b,x,f,m):this._form(b,["entity",...x],f,m);let k=Pr(n,t);if(k.length&&this._form(b,k,f,m),n==="room"&&this._roomMeasurements(b,f,m,u),o&&this._component(b,"signature-data-editor"),s){let E=n==="square"?["square_mode","auto_height"]:["compact_mode","value_style","controls"];this._form(b,E,f,m);let L=this._details(b,h("appearance"),"appearance");this._form(L,["image_url","color","secondary_entity","secondary_attribute","secondary_text"],f,m),this._form(this._details(b,h("actions"),"actions"),Lt,f,m)}!s&&!i&&!r&&!o&&(this._form(this._details(b,h("appearance"),"appearance"),["image_url","color"],f,m),this._form(this._details(b,h("actions"),"actions"),Lt,f,m)),i&&t.presentation==="chips"&&this._form(this._details(b,h("actions"),"actions"),Lt,f,m),!o&&(n==="hue"?t.mode==="animation":n!=="irrigation"||t.role==="weekdays")&&this._list(b,a,u),this._form(this._details(b,h("styles"),"styles"),["styles"],f,m);for(let E of["pin","reactions"]){let L=this._details(b,h(E),E),A=()=>{!L.open||L.children.length>1||(this._component(L,"signature-"+E+"-editor",E),this._refreshCustom())};L.addEventListener("toggle",A),A()}}for(let{form:g,read:b}of this._forms){let h={},x=b();for(let{name:k}of g.schema){let S=hi(x,k);S!==void 0&&(h[k]=S)}Ze(g,h)}this._refreshCustom(),this._refreshConditions();for(let g of this.shadowRoot.querySelectorAll("summary[data-row]")){let b=di(l?.[Number(g.dataset.row)]||this._draft);g.textContent=b.name||this._hass.states?.[b.entity]?.attributes.friendly_name||b.entity||gt[r?"newLink":i?"newItem":"newSub"][this._language]}}_refreshCustom(){this._custom?.forEach(({element:t,option:n,alias:i})=>{t.hass=this._hass,n&&(t.cardConfig=this._config),t.value=n?this._config[n]??this._config[i]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",gi);var Xr=`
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
${at}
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
`;var pn=new WeakMap,bi=new WeakMap,Yr={action:"none"},Qr={action:"more-info"};function bt(e,t,n,i){let r=Number(e??t);return Number.isFinite(r)?Math.min(i,Math.max(n,r)):t}function ks(e){return{width:bt(e.footer_width,420,120,2400),bottom:bt(e.footer_bottom_offset,16,0,500),margin:bt(e.mobile_margin,24,0,48),blur:bt(e.blur,18,0,32),opacity:bt(e.opacity,45,0,100)}}function Ss(e){return e.tap_action!==void 0?e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0:e.path}function As(e,t){let n=new URL(t),i=s=>s.replace(/\/+$/,"")||"/",r=i(n.pathname),a=-1;for(let[s,o]of e.entries()){let l=Ss(o);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let u=i(new URL(l,n).pathname);if(u===r)return s;a<0&&u.split("/")[1]&&u.split("/")[1]===r.split("/")[1]&&(a=s)}return a}function ea(e){return Array.isArray(e)?e.flatMap(t=>typeof t=="string"?[{entity:t}]:!t||typeof t!="object"?[]:Array.isArray(t.group)?ea(t.group).map(n=>({...n,visibility:[...t.visibility||[],...n.visibility||[]]})):[t]):[]}function xi(e){let n=ke(e)==="navigation"?e.items??e.sub_button?.bottom:e.sub_buttons??e.sub_button?.main??e.sub_button,i=e.sub_button_styles||{};return ea(n).map((r,a)=>{let s={...i[r.css_class]??i[a+1],...r},o=s.tap_action??(s.path?{action:"navigate",navigation_path:s.path}:s.entity?Qr:Yr);return{...s,tap_action:o}})}function Cs(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function yi(e){let{page:t,card:n}=e;if(!t)return;let i=0,r=e.floating?n.getBoundingClientRect().height:0;if(r){let s=parseFloat(getComputedStyle(n).insetBlockEnd)||0,o=t.parentElement,l=o?.id==="view"&&parseFloat(getComputedStyle(o).paddingBlockEnd)||0;i=Math.max(0,r+s+12-l)}let a=bi.get(t);if(!a&&i){let s=_("div");s.setAttribute("aria-hidden","true"),s.style.cssText="display:block;flex:none;pointer-events:none",a={spacer:s,bars:new Map},bi.set(t,a)}if(a){if(i?a.bars.set(e,i):a.bars.delete(e),!a.bars.size){a.spacer.remove(),bi.delete(t);return}a.spacer.style.blockSize=Math.max(...a.bars.values())+"px",a.spacer.parentElement!==t&&t.append(a.spacer)}}function ta(e){if(!e.visible)return;let t=As(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let r=e.rows[i.index].control;n===t?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")}}function Es(e){let t=()=>ta(e),n=["location-changed","popstate","hashchange"];for(let s of n)window.addEventListener(s,t);let{panel:i,page:r}=Cs(e.root.host);e.page=r;let a=()=>{if(i){let s=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",s.left+"px"),e.card.style.setProperty("--panel-width",s.width+"px")}yi(e)};e.stopRoutes=()=>{for(let s of n)window.removeEventListener(s,t);r&&window.removeEventListener("resize",a),e.floating=!1,yi(e)},i&&(a(),e.observer=new ResizeObserver(a),e.observer.observe(i),r&&(e.observer.observe(e.card),window.addEventListener("resize",a)))}function zs(e,t,n){let i=_("style");i.textContent=Xr;let r=t==="navigation",a=_("ha-card",r?"structure-nav":"structure-header"),s=_(r?"nav":"div",r?"":n,a),o={root:e,card:a,frame:s,rows:[],rules:new Map,layout:t,variant:n};if(!r){let l=_(n==="section"?"h2":"h1","heading",s);o.heading=_("button","",l),o.headingArt=_("span","glyph",o.heading),o.headingText=_("span","label",o.heading),o.headingAlert=_("span","status",o.heading)}return o.group=_("div","group",s),r&&(o.empty=_("span","empty",s)),e.replaceChildren(i,a),pn.set(e,o),r&&Es(o),o}function Ms(e){let t=_("button","item",e.group),n=_("span","glyph",t),i=_("span","caption",t),r=_("span","status",t);return{control:t,art:n,caption:i,badge:r}}function Ls(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=$e(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function na(e,t,n,i){let r=t.states?.[n],a=i.icon??r?.attributes?.icon,s=i.show_icon!==!1&&!!(a||n);e.hidden=!s,s&&((e._icon!==a||e._entity!==n||!e.firstChild)&&(e._icon=a,e._entity=n,e.replaceChildren(a?de(a):Ie(t,n,{}))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=r))}function ia(e,t,n,i){let r=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],a=r.length&&ce(t,{alert_manager:n},r);e.hidden=!a,!a&&e.firstChild&&e.replaceChildren(),a&&e.replaceChildren(a)}function Ns(e,t,n,i,r){let{hass:a,root:s,config:o}=e,l=n.entity,u=a.states?.[l],c=!i&&/^(input_select|select)\./.test(l)&&(n.type==="select"||n.select_attribute==="options");Ls(e,t,c),t.item=n,t.control.dataset.pinIndex=String(r+1);let d=t.selector?.el||t.control;if(d.dataset.classes=n.css_class||"",n.feedback_entity){let h=Date.parse(a.states?.[n.feedback_entity]?.state),x=h+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let k=Number.isFinite(h)&&h<=Date.now()&&x>0;d.toggleAttribute("data-feedback",k),k&&(t.feedbackTimer=setTimeout(()=>d.removeAttribute("data-feedback"),x))}else d.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let f=n.name??u?.attributes?.friendly_name??"",m=n.show_state||n.show_attribute||n.attribute||c?Se(a,l,n.attribute):"",g=[n.show_name===!0||!i&&n.show_name!==!1&&n.name?f:"",m].filter(Boolean).join(" · ");W(t.caption,g),t.caption.hidden=!g;let b=[f||(i?n.path||n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",b),t.control.title=b,na(t.art,a,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),c&&t.selector.update(a,l,b),!i){ze(t.art,{...n,show_background:!1},a,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let h=n.color_thresholds?t.art.style.color:$(n.background||n.color,"");d.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:h?`color-mix(in srgb, ${h} 16%, var(--surface))`:"",d.style.opacity=n.opacity==null?"":String(bt(n.opacity,1,0,1))}c||(Q(t.control,a,s.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),ia(t.badge,a,vt(o.alert_manager,n.alert_manager),l)}function Ts(e,t){if(e.connection!==e.hass.connection){for(let a of e.rules.values())a.release();e.rules.clear(),e.connection=e.hass.connection}let n=new Map;function i(a,s){if(!a||a.enabled===!1)return;if(!it(a)){if(Array.isArray(a.conditions))for(let c of a.conditions)i(c,s);return}let o=rt(a,s),l=JSON.stringify(o);if(n.set(a,l),e.rules.has(l)||!e.connection?.subscribeMessage)return;let u={active:!0,release(){this.active=!1,this.stop?.()}};e.rules.set(l,u),Promise.resolve(e.connection.subscribeMessage(c=>{!u.active||c.result===u.result||(u.result=c.result,queueMicrotask(()=>{u.active&&e.root.host.isConnected&&ra(e)}))},{type:"subscribe_condition",condition:o})).then(c=>{u.active?u.stop=c:c()}).catch(()=>{})}for(let a of t)if(Array.isArray(a.visibility))for(let s of a.visibility)i(s,a.entity);let r=new Set(n.values());for(let[a,s]of e.rules)r.has(a)||(s.release(),e.rules.delete(a));return n}function ra(e){let{hass:t,config:n,card:i}=e,r=e.layout==="navigation";e.itemsConfig!==n&&(e.items=xi(n),e.itemsConfig=n);let a=e.items,s=Ts(e,a),o=[];for(a.forEach((l,u)=>{let c=e.rows[u]??(e.rows[u]=Ms(e)),d=we(t,l.visibility,l.entity,f=>e.rules.get(s.get(f))?.result);d&&Ns(e,c,l,r,u),(c.selector?.el||c.control).hidden=!d,d&&o.push({...l,index:u})});e.rows.length>a.length;){let l=e.rows.pop();clearTimeout(l.feedbackTimer),(l.selector?.el||l.control).remove()}if(e.group.hidden=!o.length,e.visible=o,r){e.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",l),i.hidden=!o.length&&!l,e.empty.hidden=!!o.length,!o.length&&l&&W(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let u=ks(n);for(let[d,f]of Object.entries(u))i.style.setProperty("--"+d,d==="opacity"?f+"%":f+"px");let c=!l&&!i.hidden;(e.floating!==c||e.bottom!==u.bottom)&&(e.floating=c,e.bottom=u.bottom,yi(e)),ta(e)}else{let l=n.entity,u=n.name??t.states?.[l]?.attributes?.friendly_name??l??"";W(e.headingText,String(u)),e.heading.setAttribute("aria-label",String(u)),na(e.headingArt,t,l,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.icon_opacity_unavailable!=null)&&ze(e.headingArt,{...n,show_background:!1},t,l);let c=n.tap_action??(l?Qr:Yr);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,Q(e.heading,t,e.root.host,l,{...n,tap_action:c}),ia(e.headingAlert,t,n.alert_manager,l)}}function aa(e,t,n,i){let r=i==="header"&&t.variant==="section"?"section":"page",a=pn.get(e);(!a||a.layout!==i||a.variant!==r||a.card.parentNode!==e)&&(mn(e),a=zs(e,i,r)),a.config=t,a.hass=n,ra(a)}var oa=(e,t,n)=>aa(e,t,n,"header"),sa=(e,t,n)=>aa(e,t,n,"navigation");function mn(e){let t=pn.get(e);if(t){pn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect();for(let n of t.rules.values())n.release()}}function O(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Z(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function F(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&O(i,"class",t),i}function fn(e,t){let n=F("style");n.textContent=t;let i=F("ha-card");return e.replaceChildren(n,i),i}function hn(e,t,n){let i=new Set(le(n));for(let s of Object.values(n.local||{})){let o=typeof s=="string"?s:s?.entity;o&&i.add(o)}let r=[...i],a=ce(t,n,r);a?(e.badge||(e.badge=F("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(a)):e.badge&&(e.badge.remove(),e.badge=void 0),ye(e.host,t,n,r)}var Tt=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en",Ps={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function gn(e,t){let n=e.locale?.number_format,i=n==="system"?void 0:Ps[n]??Tt(e);return new Intl.NumberFormat(i,{...t,useGrouping:n!=="none"})}var la=`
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
`;var bn=new WeakMap,vi=e=>e&&!["unknown","unavailable"].includes(e.state);function js(e,t,n,i,r,a=r(i)){let s=Math.floor(i.getTime()/36e5)*36e5,o=e.filter(u=>u&&u.datetime!=null).map(u=>({...u,date:new Date(u.datetime)})).filter(u=>Number.isFinite(u.date.getTime())&&(t==="hourly"?u.date.getTime()>=s:r(u.date)>=a)).sort((u,c)=>u.date-c.date).slice(0,n),l=o.flatMap(u=>[D(u.temperature),D(u.templow)]).filter(u=>u!==null);return{records:o,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function Is(e){let t=fn(e,la),n=F("div","sw-canvas"),i=F("div","sw-clock"),r=F("time"),a=F("span");i.append(r,a),i.hidden=!0;let s=F("div","sw-current"),o=F("ha-icon","sw-current-icon");o.setAttribute("aria-hidden","true");let l=F("div"),u=F("div","sw-name"),c=F("div","sw-condition");l.append(u,c);let d=F("button","sw-current-temperature");d.type="button";let f=F("span"),m=F("span","sw-current-unit");d.append(f,m),s.append(o,l,d);let g=F("div","sw-current-metrics"),b=F("div","sw-toolbar"),h=F("div","sw-tabs");O(h,"role","group"),b.appendChild(h);let x=F("div","sw-forecast"),k=F("div","sw-status");O(k,"role","status");let S=F("div","sw-message"),E=F("ha-icon"),L=F("span");O(S,"role","status"),O(E,"aria-hidden","true"),S.append(E,L),S.hidden=!0;let A=F("div","sw-detail");O(A,"aria-live","polite");let M=F("span","sw-detail-title");A.appendChild(M),n.append(i,s,g,b,x,k,S,A),t.appendChild(n);let p={host:t,canvas:n,current:s,currentIcon:o,name:u,condition:c,temperature:d,temperatureValue:f,temperatureUnit:m,metrics:g,toolbar:b,tabs:h,forecast:x,status:k,detail:A,detailTitle:M,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};p.moreInfo=(N,w)=>{N.stopPropagation(),w&&xe(p.hass,e.host,w,{action:"more-info"},N.currentTarget)},d.addEventListener("click",N=>p.moreInfo(N,p.temperatureEntity)),p.stopSubscription=()=>{let N=p.subscription;N&&(N.active=!1,N.unsubscribe&&Promise.resolve(N.unsubscribe()).catch(()=>{}),p.subscription=null)},p.dispose=()=>{p.disposed=!0,p.stopSubscription(),p.connection?.removeEventListener?.("ready",p.retryForecast),clearTimeout(p.clockTimer),document.removeEventListener("visibilitychange",p.visibility),t.remove()},p.scheduleClock=()=>{if(clearTimeout(p.clockTimer),p.disposed||document.hidden)return;let N=p.layout==="strip"&&p.options.show_clock!==!1?6e4:36e5;p.clockTimer=setTimeout(()=>{p.render(!0),p.scheduleClock()},N-Date.now()%N+20)},p.visibility=()=>{document.hidden||p.render(!0),p.scheduleClock()},document.addEventListener("visibilitychange",p.visibility),p.retryForecast=()=>{p.phase!=="error"||p.disposed||(p.subscriptionKey=null,p.subscribe(),p.render())},p.subscribe=()=>{p.phase==="error"&&p.weather!==p.failedWeather&&(p.subscriptionKey=null);let N=[p.connection,p.entity,p.period,!!vi(p.weather),p.types.includes(p.period)];if(p.subscriptionKey&&N.every((C,z)=>C===p.subscriptionKey[z]))return;if(p.stopSubscription(),p.subscriptionKey=N,p.phase=vi(p.weather)?p.types.includes(p.period)?"loading":"unsupported":"unavailable",p.phase==="unavailable"?p.forecasts={}:p.phase==="unsupported"&&delete p.forecasts[p.period],p.phase!=="loading"||!p.connection?.subscribeMessage){p.phase==="loading"&&(p.phase="unavailable");return}let w=p.subscription={active:!0};p.connection.subscribeMessage(C=>{!w.active||p.disposed||(p.forecasts[p.period]=Array.isArray(C.forecast)?C.forecast:[],p.recordInputs=null,p.phase="ready",p.render(!0))},{type:"weather/subscribe_forecast",forecast_type:p.period,entity_id:p.entity}).then(C=>{w.active?w.unsubscribe=C:Promise.resolve(C()).catch(()=>{})}).catch(()=>{!w.active||p.disposed||(p.forecasts[p.period]=[],p.failedWeather=p.weather,p.phase="error",p.render(!0))})},p.readCurrent=N=>{let w=p.options.local?.[N],C=typeof w=="string"?{entity:w}:w||{},z=w!==void 0?p.hass.states[C.entity]:p.weather,j=vi(z)?w!==void 0?C.attribute?z.attributes?.[C.attribute]:z.state:N==="condition"?z.state:z.attributes?.[N]:null,q=N==="temperature"||N==="apparent_temperature"?"temperature_unit":N==="wind_speed"||N==="wind_gust_speed"?"wind_speed_unit":N==="precipitation"?"precipitation_unit":N==="pressure"?"pressure_unit":"",X={humidity:"%",uv_index:"",wind_bearing:"°"},G=C.unit??(w!==void 0&&!C.attribute?z?.attributes?.unit_of_measurement:null)??z?.attributes?.[q]??X[N]??p.weather?.attributes?.[q]??"",K=N==="condition"?j==null?null:String(j):N==="wind_bearing"&&D(j)===null&&j!=null&&String(j).trim()?String(j):D(j);return{value:K===null||typeof K=="string"?K:K*(D(C.scale)??1),unit:G,entity:w!==void 0?C.entity:p.entity,precision:C.precision}},p.format=(N,w=0)=>{if(N===null)return"—";w=Math.floor(Math.max(0,Math.min(2,D(w)??0)));let C="number|"+w;return p.formatters.has(C)||p.formatters.set(C,gn(p.hass,{minimumFractionDigits:w,maximumFractionDigits:w})),p.formatters.get(C).format(Object.is(N,-0)?0:N)},p.date=(N,w)=>{let C="date|"+w;return p.formatters.has(C)||p.formatters.set(C,new Intl.DateTimeFormat(w==="key"?"en-CA":p.language,{timeZone:p.timeZone,...w==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:w==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(p.hass.locale?.time_format)?{hourCycle:p.hass.locale.time_format==="12"?"h12":"h23"}:{}}:w==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:w==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),p.formatters.get(C).format(N)},p.conditionName=N=>N?p.hass.localize?.("component.weather.entity_component._.state."+N)||p.labels.conditions[N]||N:p.labels.unavailable;let T={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};p.icon=(N,w)=>{O(N,"icon","mdi:"+(T[w]||"weather-cloudy")),N.style.color=["sunny","partlycloudy","clear-night"].includes(w)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(w)?"var(--sw-rain)":"var(--sw-cloud)"};let y={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return p.render=(N=!1)=>{if(p.disposed)return;let w=Object.values(p.options.local||{}).map(P=>p.hass.states[typeof P=="string"?P:P?.entity]),C=new Date,z=p.layout==="strip"&&p.options.message_entity?p.hass.states[p.options.message_entity]?.state?.trim():"",j=z&&z!=="unknown"&&z!=="unavailable"?z:"",q=[j,p.optionsKey,p.weather,p.language,p.numberFormat,p.timeZone,p.hass.locale?.time_format,p.hass.config?.unit_system?.temperature,p.forecasts[p.period],p.period,p.phase,p.selected,Math.floor(C.getTime()/36e5),...w];if(!N&&p.inputs&&q.length===p.inputs.length&&q.every((P,B)=>P===p.inputs[B]))return;if(p.inputs=q,n.classList.toggle("message-slot",p.layout==="strip"&&!!p.options.message_entity),S.hidden=!j,Z(L,j),j){S.title=j;let B=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(j)?"mdi:cake-variant-outline":"mdi:message-text-outline";E.icon!==B&&(E.icon=B)}i.hidden=p.layout!=="strip"||p.options.show_clock===!1,i.hidden||(Z(r,p.date(C,"hour")),r.dateTime=C.toISOString(),Z(a,p.date(C,"shortdate")));let X=p.layout!=="strip"&&(p.options.show_current??(p.layout==="summary"||Object.keys(p.options.local||{}).length>0));if(p.current.hidden=!X,O(n,"data-layout",p.layout),O(n,"aria-label",p.options.name||p.configName||p.labels.weather),X){let P=p.readCurrent("temperature"),B=p.readCurrent("condition");Z(p.name,p.options.name||p.configName||p.weather?.attributes?.friendly_name||p.labels.weather),Z(p.condition,p.conditionName(B.value)),p.icon(p.currentIcon,B.value),Z(p.temperatureValue,p.format(P.value,P.precision??p.options.current_precision??1)),Z(p.temperatureUnit,P.value===null?"":P.unit),p.temperatureEntity=P.entity,O(p.temperature,"aria-label",p.labels.temperature+" · "+p.temperatureValue.textContent+" "+p.temperatureUnit.textContent)}let G=Array.isArray(p.options.current_metrics)?p.options.current_metrics:Object.keys(p.options.local||{}).filter(P=>y[P]);!G.length&&!Array.isArray(p.options.current_metrics)&&G.push("humidity","wind_speed");let K=new Set(G.filter(P=>y[P])),J=[...K].join("|");Object.entries(p.metricNodes).forEach(([P,B])=>{B.el.hidden=!X||!K.has(P)});for(let P of K){let B=p.metricNodes[P];if(!B){let Y=F("button","sw-metric");Y.type="button";let ae=F("ha-icon");O(ae,"icon","mdi:"+y[P]),O(ae,"aria-hidden","true");let Ae=F("span");Y.append(ae,Ae),p.metrics.appendChild(Y),B=p.metricNodes[P]={el:Y,value:Ae},Y.addEventListener("click",Me=>p.moreInfo(Me,B.entity))}let U=p.readCurrent(P);B.el.hidden=!X||p.options.local?.[P]===void 0&&U.value===null,B.entity=U.entity,Z(B.value,typeof U.value=="string"?U.value:p.format(U.value,U.precision??(P==="precipitation"?1:0))+(U.value===null||!U.unit?"":" "+U.unit)),O(B.el,"aria-label",p.labels[P]+" · "+B.value.textContent),O(B.el,"title",p.labels[P]),p.metricOrder!==J&&p.metrics.appendChild(B.el)}p.metricOrder=J,p.metrics.hidden=!X||!Object.values(p.metricNodes).some(P=>!P.el.hidden);for(let[P,B]of Object.entries(p.tabNodes))B.hidden=p.layout!=="summary"||!p.types.includes(P);for(let P of p.types){if(!p.tabNodes[P]){let U=F("button","sw-tab");U.type="button",p.tabs.appendChild(U),p.tabNodes[P]=U,U.addEventListener("click",Y=>{Y.stopPropagation(),p.period!==P&&(p.period=P,p.selected=0,p.selectedDate=null,p.subscribe(),p.render(!0))})}let B=p.tabNodes[P];Z(B,p.labels[P]),O(B,"aria-pressed",p.period===P),B.hidden=p.layout!=="summary"}p.tabs.hidden=p.layout!=="summary"||p.types.length<2,p.toolbar.hidden=p.tabs.hidden,O(p.tabs,"aria-label",p.labels.forecast);let re=p.weather?.attributes?.temperature_unit||p.hass.config?.unit_system?.temperature||"",Ee=p.date(C,"key"),ne=j?Math.min(p.count,2):p.count,oe=[p.forecasts[p.period],p.period,p.timeZone,ne,Math.floor(C.getTime()/36e5),["loading","ready"].includes(p.phase)];if(!p.recordInputs||oe.some((P,B)=>P!==p.recordInputs[B])){let P=oe[5]?p.forecasts[p.period]||[]:[];p.recordCache=js(P,p.period,ne,C,B=>p.date(B,"key"),Ee),p.recordInputs=oe}let{records:se,minimum:te,maximum:fe}=p.recordCache;if(p.selectedDate){let P=se.findIndex(B=>B.datetime===p.selectedDate);p.selected=P<0?0:P}p.selected=Math.min(p.selected,Math.max(0,se.length-1)),p.selectedDate=se[p.selected]?.datetime||null,p.records=se;let De=fe-te;if(se.forEach((P,B)=>{let U=p.entries[B];if(!U){let v=F("button","sw-entry");v.type="button";let I=F("span","sw-entry-label"),H=F("ha-icon","sw-entry-icon");O(H,"aria-hidden","true");let V=F("span","sw-high"),ie=F("span","sw-low"),he=F("span","sw-range"),Pe=F("span","sw-range-fill"),He=F("span","sw-range-point");O(he,"aria-hidden","true"),he.append(Pe,He),v.append(I,H,V,ie,he),p.forecast.appendChild(v),U=p.entries[B]={el:v,label:I,icon:H,high:V,low:ie,range:he,fill:Pe,point:He},v.addEventListener("click",ve=>{ve.stopPropagation(),p.selected=B,p.selectedDate=p.records[B]?.datetime,p.render(!0),p.layout==="strip"&&p.moreInfo(ve,p.entity)})}let Y=D(P.temperature),ae=D(P.templow),Ae=p.date(P.date,"key")===Ee?p.labels.today:p.date(P.date,"day"),Me=p.period==="hourly"?p.date(P.date,"hour"):Ae+(p.period==="twice_daily"?`
`+(P.is_daytime===!1?p.labels.night:p.labels.day):"");Z(U.label,Me),p.icon(U.icon,P.condition),Z(U.high,p.format(Y,p.precision)+(Y===null?"":"°")),Z(U.low,p.period==="hourly"?"":p.format(ae,p.precision)+(ae===null?"":"°")),U.low.hidden=p.period==="hourly"&&p.layout!=="ranges",U.el.hidden=!1;let Re=Y!==null&&ae!==null&&Y!==ae;U.fill.hidden=!Re,U.point.hidden=Re||Y===null,U.fill.style.left=(Math.min(Y??0,ae??0)-te)/De*100+"%",U.fill.style.width=Math.abs((Y??0)-(ae??0))/De*100+"%",U.point.style.left=((Y??0)-te)/De*100+"%",O(U.el,"aria-pressed",B===p.selected),O(U.el,"aria-label",p.date(P.date,"full")+(p.period==="hourly"?" "+p.date(P.date,"hour"):p.period==="twice_daily"?" "+(P.is_daytime===!1?p.labels.night:p.labels.day):"")+" · "+p.conditionName(P.condition)+" · "+p.labels.maximum+" "+U.high.textContent+(p.period==="hourly"?"":" · "+p.labels.minimum+" "+U.low.textContent)+" "+re)}),p.entries.slice(se.length).forEach(P=>{P.el.hidden=!0}),p.forecast.hidden=!se.length,p.status.hidden=!!se.length,Z(p.status,p.labels[p.phase]||p.labels.empty),p.detail.hidden=p.layout==="strip"||p.options.show_details===!1||!se.length,se.length){let P=se[p.selected];Z(p.detailTitle,(p.period==="hourly"?p.date(P.date,"hour"):p.date(P.date,"full"))+(p.period==="twice_daily"?" · "+(P.is_daytime===!1?p.labels.night:p.labels.day):"")+" · "+p.conditionName(P.condition));let B={precipitation_probability:{icon:"water-outline",unit:"%",name:p.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:p.weather?.attributes?.precipitation_unit||"",name:p.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:p.weather?.attributes?.wind_speed_unit||"",name:p.labels.wind_speed}};for(let[U,Y]of Object.entries(B)){let ae=p.detailNodes[U];if(!ae){let Me=F("span","sw-detail-metric"),Re=F("ha-icon"),v=F("span");O(Re,"icon","mdi:"+Y.icon),O(Re,"aria-hidden","true"),Me.append(Re,v),A.appendChild(Me),ae=p.detailNodes[U]={el:Me,value:v}}let Ae=D(P[U]);ae.el.hidden=Ae===null,Z(ae.value,p.format(Ae,Y.precision)+(Ae===null||!Y.unit?"":" "+Y.unit)),O(ae.el,"aria-label",Y.name+" · "+ae.value.textContent),O(ae.el,"title",Y.name)}}},p}function ca(e){bn.get(e)?.dispose(),bn.delete(e)}function da(e,t,n){let i=bn.get(e),r=!i;i||(i=Is(e),bn.set(e,i));let a=i.layout,s=i.options?.show_clock;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,D(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,D(i.options.precision)??0)));let o=Tt(n),l=n.locale?.number_format,u=n.config?.time_zone||"UTC",c=[o,l,u,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=o,i.numberFormat=l,i.timeZone=u;let d=o.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let f=i.options.entity||t.entity,m=n.connection;(i.entity!==f||i.connection!==m)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=f,i.connection=m,i.period=null,m?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[f];let g=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,b])=>g&b).map(([b])=>b),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),hn(i,n,t),(r||a!==i.layout||s!==t.show_clock)&&i.scheduleClock()}var ua=`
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

`;var yn=new WeakMap;function Fs(e,t){let n=D(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function pa(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let r of e){let a=D(r.lu??r.lc),s=a===null?Date.parse(r.last_updated||r.last_changed):a*1e3;Number.isFinite(s)&&(n.length&&n[n.length-1].time>s&&(i=!1),n.push({time:s,value:t(r.s??r.state)}))}return i?n:n.sort((r,a)=>r.time-a.time)}function Os(e,t,n,{directionEntity:i,speedEntity:r,offset:a=0,speedFactor:s=null,calmThreshold:o=0}){let l=pa(e?.[i],A=>Fs(A,a)),u=r?pa(e?.[r],D):[],c=Array(16).fill(0),d=Array.from({length:16},()=>Array(4).fill(0)),f=Array(16).fill(0),m=Array(16).fill(null),g=0,b=0,h=t,x=null,k=null,S=0,E=0;for(;h<n;){for(;g<l.length&&l[g].time<=h;)x=l[g++].value;for(;b<u.length&&u[b].time<=h;)k=u[b++].value;let A=Math.min(n,l[g]?.time??n,u[b]?.time??n),M=A-h;if(!r||k!==null&&k>=0){if(r&&k<=o)S+=M;else if(x!==null){let p=Math.round(x/22.5)%16;if(c[p]+=M,E+=M,r&&M>0&&(f[p]+=k*M,m[p]=Math.max(m[p]??k,k),s!==null)){let T=k*s;d[p][T<5?0:T<10?1:T<20?2:3]+=M}}}h=A}let L=E?c.indexOf(Math.max(...c)):null;return{bins:c,speedBins:d,speedTotals:f,speedMaxima:m,wind:E,calm:S,covered:E+S,dominant:L,start:t,end:n}}function Ds(e){let t=fn(e,ua),n=F("div","swr-card"),i=F("div","swr-toolbar"),r=F("div","swr-tabs");O(r,"role","group"),i.append(r);let a=F("div","swr-chart"),s=F("svg","swr-svg",!0);O(s,"viewBox","0 0 320 320"),O(s,"role","group");for(let w of[39,79,118]){let C=F("circle","swr-grid",!0);O(C,"cx",160),O(C,"cy",160),O(C,"r",w),s.append(C)}let o=F("path","swr-grid",!0);O(o,"d","M 160 42 V 278 M 42 160 H 278"),s.append(o);let l=Array.from({length:16},()=>Array.from({length:4},(w,C)=>{let z=F("path","swr-band swr-band-"+C,!0);return O(z,"aria-hidden",!0),s.append(z),z})),u=Array.from({length:16},()=>{let w=F("path","swr-sector",!0);return O(w,"role","button"),s.append(w),w}),c=[[160,22],[298,160],[160,298],[22,160]].map(([w,C])=>{let z=F("text","swr-cardinal",!0);return O(z,"x",w),O(z,"y",C),s.append(z),z}),d=F("div","swr-tooltip");O(d,"role","status"),d.hidden=!0,a.append(s,d);let f=F("div","swr-legend");O(f,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((w,C)=>{let z=F("div","swr-legend-item"),j=F("span","swr-swatch swr-band-"+C),q=F("span");return O(j,"aria-hidden",!0),Z(q,w),z.append(j,q),f.append(z),q}),g=F("div","swr-legend-unit");Z(g,"km/h"),f.append(g);let b=F("div","swr-status");O(b,"role","status");let h=F("div","swr-footer"),x=F("div"),k=F("div","swr-frequency"),S=F("div","swr-calm"),E=F("div","swr-label"),L=F("div","swr-value");x.append(E,L);let A=F("div","swr-label"),M=F("div","swr-value");k.append(A,M);let p=F("div","swr-label"),T=F("div","swr-value");S.append(p,T),h.append(x,k,S),n.append(i,a,f,b,h),t.append(n);let y={host:t,canvas:n,toolbar:i,tabs:r,chart:a,svg:s,sectors:u,bands:l,cardinals:c,tooltip:d,legend:f,legendLabels:m,status:b,footer:h,dominantLabel:E,dominantValue:L,frequencyLabel:A,frequencyValue:M,calm:S,calmLabel:p,calmValue:T,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};y.clearTimer=()=>{clearTimeout(y.timer),y.timer=null},y.active=()=>!y.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let N=y.active();return y.resize=new ResizeObserver(()=>{let w=y.active();N!==w&&(N=w,w?y.load():y.clearTimer())}),y.resize.observe(t),y.schedule=()=>{if(y.clearTimer(),y.active()&&y.directionEntity&&typeof y.hass.callWS=="function"){let w=y.cache.get(y.period),C=y.retryAt||(w?.loadedAt||Date.now())+y.refresh*1e3,z=y.inFlight?y.refresh*1e3:Math.max(1e3,C-Date.now());y.timer=setTimeout(()=>{y.active()&&y.load()},z)}},y.dispose=()=>{y.disposed=!0,y.generation++,y.clearTimer(),y.cache.clear(),y.resize.disconnect(),y.connection?.removeEventListener?.("ready",y.retryHistory),document.removeEventListener("visibilitychange",y.visibility),t.remove()},y.retryHistory=()=>{y.phase!=="error"||y.disposed||(y.retryAt=0,y.load())},y.visibility=()=>{document.hidden?y.clearTimer():y.active()&&y.load()},document.addEventListener("visibilitychange",y.visibility),n.addEventListener("click",w=>{w.stopPropagation()}),a.addEventListener("click",w=>{u.includes(w.target)||(y.selected=null,y.hovered=null,y.render())}),u.forEach((w,C)=>{let z=()=>{y.hovered=null,y.selected=y.selected===C?null:C,y.render()};w.addEventListener("pointerenter",j=>{j.pointerType!=="touch"&&(y.hovered=C,y.render())}),w.addEventListener("pointerleave",()=>{y.hovered=null,y.render()}),w.addEventListener("click",j=>{j.stopPropagation(),z()}),w.addEventListener("keydown",j=>{j.key==="Enter"||j.key===" "?(j.preventDefault(),j.stopPropagation(),z()):j.key==="Escape"&&(y.selected=null,y.hovered=null,y.render())})}),y.load=async()=>{if(y.clearTimer(),!y.active())return;if(!y.directionEntity||typeof y.hass.callWS!="function"){y.phase="configuration",y.render();return}let w=y.period,C=y.cache.get(w);if(C&&Date.now()-C.loadedAt<y.refresh*1e3){y.phase="ready",y.render(),y.schedule();return}if(y.retryAt>Date.now()){y.render(),y.schedule();return}if(y.inFlight){y.schedule();return}let z=++y.generation,j=Date.now(),q=j-w*36e5;y.inFlight=!0,y.phase=C?"ready":"loading",y.render();try{let X=await y.hass.callWS({type:"history/history_during_period",start_time:new Date(q).toISOString(),end_time:new Date(j).toISOString(),entity_ids:[...new Set([y.directionEntity,y.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(y.disposed||z!==y.generation)return;y.cache.set(w,{data:Os(X,q,j,y),loadedAt:Date.now()}),y.retryAt=0,y.phase="ready"}catch{if(y.disposed||z!==y.generation)return;y.phase="error",y.retryAt=Date.now()+y.refresh*1e3}finally{!y.disposed&&z===y.generation&&(y.inFlight=!1,y.render(),y.schedule())}},y.format=w=>y.number.format(w),y.duration=(w,C=!1)=>{let z=Math.round(w/6e4);return z<60?y.format(z)+" min":y.format(Math.floor(z/60))+" h"+(z%60?" "+(C?y.format(z%60).padStart(2,y.format(0)):y.format(z%60)+" min"):"")},y.sectorPath=(w,C,z=6)=>{let j=(G,K)=>{let J=(K-90)*Math.PI/180;return[160+G*Math.cos(J),160+G*Math.sin(J)].map(re=>re.toFixed(2)).join(" ")},q=w*22.5-9.5,X=w*22.5+9.5;return"M "+j(z,q)+" L "+j(C,q)+" A "+C.toFixed(2)+" "+C.toFixed(2)+" 0 0 1 "+j(C,X)+" L "+j(z,X)+" A "+z.toFixed(2)+" "+z.toFixed(2)+" 0 0 0 "+j(z,q)+" Z"},y.render=()=>{if(y.disposed)return;let w=[y.phase,y.period,y.cache.get(y.period)?.loadedAt,y.selected,y.hovered,y.formatKey,y.inFlight,y.showPeriodButtons].join("|");if(y.renderKey===w)return;y.renderKey=w,i.hidden=!y.showPeriodButtons,Z(E,y.labels.dominant),Z(A,y.labels.frequency),Z(p,y.labels.calmShort),S.hidden=!y.speedEntity,O(h,"data-has-calm",!!y.speedEntity),O(r,"aria-label",y.labels.period),O(s,"aria-label",y.labels.rose),[1,24,168].forEach((G,K)=>{let J=y.tabNodes[K];J||(J=F("button","swr-tab"),J.type="button",r.append(J),y.tabNodes[K]=J,J.addEventListener("click",re=>{re.stopPropagation(),y.period!==G&&(y.period=G,y.selected=null,y.hovered=null,y.generation++,y.inFlight=!1,y.retryAt=0,y.load())})),Z(J,y.labels.tabs[K]),O(J,"aria-pressed",y.period===G)}),c.forEach((G,K)=>Z(G,y.labels.cardinals[K]));let C=y.cache.get(y.period),z=C?.data,j=y.phase==="ready"&&z?.wind>0;a.hidden=!j,b.hidden=j,d.hidden=!0;let q=j&&y.speedEntity&&y.speedFactor!==null;if(f.hidden=!q,O(s,"data-speed-bands",!!q),O(f,"aria-label",y.labels.speedBands),O(n,"aria-busy",!!y.inFlight),Z(b,y.phase==="ready"?z?.calm>0?y.labels.calm:y.labels.empty:y.labels[y.phase]||y.labels.loading),Z(L,j?y.labels.directions[z.dominant]:y.phase==="ready"&&z?.calm>0?y.labels.calmShort:"—"),Z(M,j?y.format(z.bins[z.dominant]/z.wind*100)+" %":"—"),Z(T,y.speedEntity&&y.phase==="ready"&&z?.covered>0?y.duration(z.calm,!0):"—"),O(h,"title",z&&y.phase==="ready"?y.labels.coverage+" "+y.duration(z.covered)+" / "+y.duration(z.end-z.start)+(y.speedEntity?" · "+y.labels.calmShort+" "+(z.covered>0?y.duration(z.calm):"—"):""):""),O(h,"aria-description",h.getAttribute("title")),!j)return;let X=y.formatKey+"|"+y.speedUnit+"|"+!!q;if(y.chartData!==z||y.chartKey!==X){y.chartData=z,y.chartKey=X;let G=Math.max(...z.bins);y.sectorDetails=u.map((K,J)=>{let re=z.bins[J],Ee=re/z.wind*100,ne=y.labels.directions[J]+" · "+y.format(Ee)+" %",oe=y.speedEntity&&re?`
`+y.labels.mean+" : "+y.format(z.speedTotals[J]/re)+(y.speedUnit?" "+y.speedUnit:"")+`
`+y.labels.maximum+" : "+y.format(z.speedMaxima[J])+(y.speedUnit?" "+y.speedUnit:""):"",se=ne+" · "+y.duration(re)+oe,te=0,fe=De=>Math.sqrt(36+13888*De/G);return l[J].forEach((De,P)=>{let B=q?z.speedBins[J][P]:0;O(De,"d",B?y.sectorPath(J,fe(te+B),fe(te)):""),te+=B}),O(K,"d",re?y.sectorPath(J,Math.sqrt(36+13888*re/G)):""),O(K,"tabindex",re?0:-1),O(K,"aria-hidden",!re),O(K,"aria-label",se),oe?ne+`
`+y.labels.duration+" : "+y.duration(re)+oe:se})}u.forEach((G,K)=>{O(G,"aria-pressed",y.selected===K),(y.hovered??y.selected)===K&&z.bins[K]&&(Z(d,y.sectorDetails[K]),d.hidden=!1)})},y}function ma(e){yn.get(e)?.dispose(),yn.delete(e)}function fa(e,t,n){let i=yn.get(e);i||(i=Ds(e),yn.set(e,i)),i.hass=n;let r=t,a=r.direction_entity||t.entity,s=r.speed_entity||null,o=String(n.states[s]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[o.toLowerCase()]??null,u=D(r.direction_offset)??0,c=Math.max(0,D(r.calm_threshold)??0),d=Math.max(60,D(r.refresh_interval)??300),f=[1,24,168].includes(Number(r.hours))?Number(r.hours):24,m=r.show_period_buttons!==!1,g=[a,s,o,u,c].join("|"),b=i.connection!==n.connection;b&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==g||b)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=g,i.connection=n.connection,i.loadKey=null),i.directionEntity=a,i.speedEntity=s,i.speedUnit=o,i.speedFactor=l,i.offset=u,i.calmThreshold=c,i.refresh=d,(!i.period||i.defaultPeriod!==f||!m&&i.period!==f)&&(i.period=f,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=f,i.showPeriodButtons=m;let h=Tt(n),x=h.toLowerCase().startsWith("fr"),k=n.locale?.number_format,S=h+"|"+k;i.formatKey!==S&&(i.number=gn(n,{maximumFractionDigits:1}),i.formatKey=S),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"});let E=r.color;if(i.colorInput!==E){i.colorInput=E;let A=$(E,null);A?i.canvas.style.setProperty("--swr-accent",A):i.canvas.style.removeProperty("--swr-accent")}let L=g+"|"+f+"|"+d;i.active()?i.loadKey!==L||!i.timer&&!i.inFlight?(i.loadKey=L,i.load()):i.render():i.clearTimer(),hn(i,n,t)}var Rs={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},Pt=new Map,jt=(e,t,n)=>Math.min(n,Math.max(t,e));function It(e,t,n){let i=Math.floor(jt(D(n)??0,0,6)),r=e.locale?.number_format,a=r==="system"?void 0:Rs[r]??e.locale?.language??e.language,s=JSON.stringify([a,r,i]);return Pt.has(s)||(Pt.size>=48&&Pt.clear(),Pt.set(s,new Intl.NumberFormat(a,{useGrouping:r!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),Pt.get(s).format(Object.is(t,-0)?0:t)}var ha=`:host {display:block; min-width:0}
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
`,ga=`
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
`;var xn=[1,2,3,4,5,6];function ee(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Ft(e,t){e.textContent!==t&&(e.textContent=t)}function ue(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&ee(i,"class",t),i}function ba(e){let t=ue("style");t.textContent=ha;let n=ue("ha-card"),i=ue("div","sf-canvas");ee(i,"role","group");let r=ue("svg","sf-wires",!0);ee(r,"aria-hidden",!0),i.append(r),n.append(i),e.replaceChildren(t,n);let a={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},s=d=>{d.key==="Tab"&&ee(i,"data-sf-keyboard","")},o=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",o,!0),a.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let l=typeof IntersectionObserver!="function",u=d=>{let f=(d.animation?.currentTime??0)%1e3/1e3;return d.motionDirection<0?1-f:f},c=(d,f)=>{d.animation.currentTime=Math.min((d.motionDirection<0?1-f:f)*1e3,999.9999)};a.updateMotion=d=>{if(!d.direction||d.hidden||!d.length||!d.speed){d.particles.forEach(x=>{ee(x.flow,"display","none"),a.motionPreference?.matches?(x.animation?.cancel(),x.animation=null):x.animation&&x.animation.playState!=="paused"&&x.animation.pause()});return}if(!a.motionPreference?.matches&&(!l||document.hidden)){for(let{animation:x}of d.particles)x&&x.playState!=="paused"&&x.pause();return}let f=Math.min(d.demand,Math.max(1,Math.floor(d.length/14))),m=d.count!==f||d.spacedLength!==d.length,g=d.particles[0]?.animation?u(d.particles[0]):0;for(;d.particles.length<f;){let x=ue("g","sf-flow",!0),k=ue("path","sf-arrow",!0);ee(k,"d","M-3 -3 L0 0 L-3 3"),x.appendChild(k),x.style.setProperty("offset-path",d.motion),d.group.appendChild(x),d.particles.push({flow:x})}let b=d.direction<0?"reverse":"normal",h=d.speed/d.length;d.particles.forEach((x,k)=>{if(ee(x.flow,"display",k<f?"inline":"none"),a.motionPreference?.matches){x.animation?.cancel(),x.animation=null;let E=(k+.5)/f*100+"%";x.flow.style.getPropertyValue("offset-distance")!==E&&x.flow.style.setProperty("offset-distance",E);return}if(k>=f){x.animation&&x.animation.playState!=="paused"&&x.animation.pause();return}x.flow.style.getPropertyValue("offset-distance")!=="0%"&&x.flow.style.setProperty("offset-distance","0%");let S=m||!x.animation?(g+k/f)%1:u(x);x.animation?(x.motionDirection!==d.direction||m)&&(x.motionDirection!==d.direction&&x.animation.effect.updateTiming({direction:b}),x.motionDirection=d.direction,c(x,S)):(x.animation=x.flow.animate([{offsetDistance:"0%"},{offsetDistance:"100%"}],{duration:1e3,iterations:1/0,easing:"linear",direction:b}),x.motionDirection=d.direction,x.rate=null,c(x,S)),x.rate!==h&&(x.animation.updatePlaybackRate(h),x.rate=h),x.animation.playState==="paused"&&x.animation.play()}),d.count=f,d.spacedLength=d.length},a.motionChanged=()=>Object.values(a.edges).forEach(a.updateMotion),a.motionPreference?.addEventListener("change",a.motionChanged),a.fitValues=d=>{typeof requestAnimationFrame=="function"&&((d===void 0?xn:[d]).forEach(f=>a.fitTargets.add(f)),a.fitFrame===void 0&&(a.fitFrame=requestAnimationFrame(()=>{delete a.fitFrame;let f=[...a.fitTargets].filter(b=>!a.nodes[b].el.hidden),m=f.map(b=>a.nodes[b]);a.fitTargets.clear(),m.forEach(b=>{b.number.style.fontSize=""});let g=m.map(b=>{let h=b.number.getBoundingClientRect().width,x=b.value.parentElement.getBoundingClientRect().width-b.unit.getBoundingClientRect().width-2;return h>x&&x>0?parseFloat(getComputedStyle(b.value).fontSize)*x/h:null});m.forEach((b,h)=>{g[h]!==null&&(b.number.style.fontSize=g[h]+"px")}),a.updateLeftConnections(f)})))},a.updateLeftConnections=(d=[1,2,3])=>{if(!a.center)return;let f=d.filter(x=>[1,2,3].includes(x)&&!a.edges[x].hidden&&(x===2||i.classList.contains("sf-narrow")));if(!f.length)return;let{x:m,y:g}=a.center,b=i.getBoundingClientRect().left;f.map(x=>{let k=a.nodes[x],S=x===2?g:a.center[x],E=(k.unit.textContent?k.unit:k.number).getBoundingClientRect().right,L=Math.min(m-10,E-b+12);return[x,x===2?[[L,g],[m,g]]:[[L,S],[m,S],[m,g]]]}).forEach(([x,k])=>a.route(x,k))},a.draw=()=>{let d=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",d);let f=i.getBoundingClientRect();if(!f.width||!f.height)return;let m=f.width-(d?8:0);i.classList.toggle("sf-narrow",m<460),i.classList.toggle("sf-small",m<352);let g=A=>{let M=a.nodes[A].el.getBoundingClientRect();return{left:M.left-f.left,right:M.right-f.left,top:M.top-f.top,bottom:M.bottom-f.top,cx:(M.left+M.right)/2-f.left,cy:(M.top+M.bottom)/2-f.top}},b=g(1),h=g(3),x=g(5),k=f.width/2,S=f.height*a.middlePosition/100;a.center={x:k,y:S,1:b.cy,3:h.cy},ee(r,"viewBox","0 0 "+f.width+" "+f.height);let E=a.route=(A,M)=>{let p=a.edges[A],T=M.map((z,j)=>(j?"L":"M")+z.join(" ")).join(" ");if(p.line.getAttribute("d")===T)return;let y=p.length&&p.points?.length===M.length&&p.points.slice(1).every((z,j)=>z[0]===M[j+1][0]&&z[1]===M[j+1][1]),N=p.particles[0],w=y&&N?.animation?(1-u(N))*p.length:null;ee(p.line,"d",T);let C='path("'+T+'")';p.motion=C,p.particles.forEach(z=>z.flow.style.setProperty("offset-path",C)),p.length=M.slice(1).reduce((z,j,q)=>z+Math.hypot(j[0]-M[q][0],j[1]-M[q][1]),0),p.points=M,p.start=M[0][0],w!==null&&p.length&&c(N,Math.max(0,Math.min(1,1-w/p.length))),a.updateMotion(p)},L=i.classList.contains("sf-narrow");!a.edges[1].hidden&&!L&&E(1,[[k,b.bottom],[k,S]]),a.updateLeftConnections(),a.edges[5].hidden||E(5,[[k,S],[x.left,S]]),!a.edges[3].hidden&&!L&&E(3,[[k,h.top],[k,S]]);for(let A of[4,6]){if(a.edges[A].hidden)continue;let M=g(A);if(A===4){let p=a.nodes[A],T=Math.max(0,p.label.getBoundingClientRect().top-f.top-M.top),y=Math.max(p.number.getBoundingClientRect().bottom,p.unit.textContent.trim()?p.unit.getBoundingClientRect().bottom:-1/0,p.secondary.textContent.trim()?p.secondary.getBoundingClientRect().bottom:-1/0)-f.top,N=Math.max(0,M.bottom-y-T);E(A,[[M.cx,M.bottom-N],[M.cx,x.top-N]])}else E(A,[[M.cx,M.top],[M.cx,x.bottom]])}a.fitValues(),ee(a.junction,"cx",k),ee(a.junction,"cy",S)};for(let d of xn){let f=ue("div","sf-node sf-slot-"+d),m=ue("span","sf-icon"),g=ue("ha-icon");g.setAttribute("aria-hidden","true"),m.appendChild(g),m.appendChild(ue("ha-ripple"));let b=ue("span","sf-content"),h=ue("span","sf-label"),x=ue("span","sf-value"),k=ue("span"),S=ue("span","sf-unit");x.append(k,S);let E=ue("span","sf-secondary");for(let M of[f,x,E])M.dataset.pinIndex=String(d);b.append(h,x,E),f.append(m,b),i.appendChild(f),a.nodes[d]={el:f,icon:g,label:h,value:x,number:k,unit:S,secondary:E,iconBox:m};let L=ue("path","sf-line",!0),A=ue("g","sf-edge",!0);A.appendChild(L),r.appendChild(A),a.edges[d]={group:A,line:L,particles:[]}}return a.junction=ue("circle","sf-junction",!0),ee(a.junction,"r",3),r.appendChild(a.junction),typeof ResizeObserver=="function"&&(a.observer=new ResizeObserver(a.draw),a.observer.observe(i)),typeof IntersectionObserver=="function"&&(a.visibilityObserver=new IntersectionObserver(d=>{let{intersectionRect:f}=d.at(-1),m=f.width>0&&f.height>0;l!==m&&(l=m,a.motionChanged())},{threshold:Number.EPSILON}),a.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",a.motionChanged),a.dispose=()=>{a.observer?.disconnect(),a.visibilityObserver?.disconnect(),a.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",a.motionChanged),a.fitFrame!==void 0&&cancelAnimationFrame(a.fitFrame),a.motionPreference?.removeEventListener("change",a.motionChanged),document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",o,!0),Object.values(a.edges).forEach(d=>d.particles.forEach(f=>f.animation?.cancel()))},a}var vn=new WeakMap,Ws=["imports","solar","discharges","exports","charges"],Bs=["#4F91C5","#D29A36","#246B50"],qs=/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/;function Vs(e){let t={};for(let i of Ws){let r=e[i]??[];if(!Array.isArray(r)||r.some(a=>typeof a!="string"||a.length>200||!qs.test(a)))return null;t[i]=[...new Set(r)]}let n=Object.values(t).flat();return!n.length||n.length>16||new Set(n).size!==n.length?null:{groups:t,ids:n}}function Hs(e,t){if(!e||!t||e.ids.some(c=>!Number.isFinite(t.get(c))||t.get(c)<0))return null;let n=c=>e.groups[c].reduce((d,f)=>d+t.get(f),0),i=n("imports"),r=n("discharges"),a=i+n("solar")+r-n("exports")-n("charges");if(!(a>0)||!Number.isFinite(a))return null;let s=Math.min(i,a),o=Math.max(0,a-s),l=Math.min(r,o),u=Math.max(0,o-l);return{total:a,values:[s,u,l],selfSufficiency:100*o/a}}function Us(e){let t=_("style");t.textContent=ga;let n=_("ha-card"),i=_("div","seb-bar"),r=_("div","seb-tooltip"),a=_("span","seb-empty");i.setAttribute("role","group"),r.setAttribute("role","tooltip"),r.id="seb-tooltip",a.textContent="—";let s=_("span","seb-alert");n.append(i,r,a,s),e.replaceChildren(t,n);let o={card:n,bar:i,tooltip:r,empty:a,alert:s,buttons:[],active:null,timer:null},l=()=>{r.hidden=!0,o.active=null};o.show=d=>{let f=o.buttons[d];if(!o.balance||f.hidden)return l();o.active=d,r.textContent=f.getAttribute("aria-label"),r.hidden=!1};for(let d=0;d<3;d++){let f=_("button","seb-segment"),m=_("span","seb-label");f.setAttribute("aria-describedby",r.id),f.append(m),i.append(f),f.addEventListener("pointerenter",g=>{g.pointerType!=="touch"&&o.show(d)}),f.addEventListener("pointerleave",g=>{g.pointerType!=="touch"&&e.activeElement!==f&&l()}),f.addEventListener("focus",()=>o.show(d)),f.addEventListener("blur",l),f.addEventListener("click",g=>{g.stopPropagation(),o.show(d)}),o.buttons.push(f)}let u=d=>{d.composedPath().includes(n)||l()},c=()=>{clearTimeout(o.timer),document.hidden||wn(o)};return document.addEventListener("pointerdown",u),document.addEventListener("visibilitychange",c),n.addEventListener("keydown",d=>{d.key==="Escape"&&l()}),o.dispose=()=>{o.disposed=!0,clearTimeout(o.timer),document.removeEventListener("pointerdown",u),document.removeEventListener("visibilitychange",c)},l(),o}function ya(e){let{hass:t,config:n,balance:i}=e,r=(t.locale?.language||t.language||"").startsWith("fr"),a=r?["Réseau","Solaire","Batterie"]:["Grid","Solar","Battery"];if(e.bar.setAttribute("aria-label",n.name||(r?"Répartition de la consommation maison":"House energy balance")),e.empty.hidden=!!i,e.bar.hidden=!i,!i){e.tooltip.hidden=!0,e.active=null;return}for(let[s,o]of i.values.entries()){let l=It(t,100*o/i.total,1)+" %",u=n.segments?.[s]||{},c=e.buttons[s];c.hidden=o<=0,c.style.flexGrow=String(100*o/i.total),c.style.setProperty("--seb-color",u.color||Bs[s]),c.setAttribute("aria-label",(u.name||a[s])+" · "+It(t,o,1)+" "+(n.unit||"kWh")+" · "+l),c.firstElementChild.textContent=l}e.active!==null&&e.show(e.active)}function wn(e){clearTimeout(e.timer);let{hass:t,sources:n,config:i}=e,r=i.time_zone||t.config?.time_zone||"UTC",a=Date.now(),s;try{s=_e(a,r)}catch{s=null}let o=JSON.stringify([n?.groups,r,s,t.user?.id]),l=t.connection||t;if((e.key!==o||e.connection!==l)&&Object.assign(e,{key:o,connection:l,request:null,balance:null}),ya(e),!n||s===null||document.hidden||typeof t.callWS!="function")return;let u=rn(t,n.ids,r,a);e.request!==u&&(e.request=u,u.then(c=>{if(!(e.disposed||e.request!==u||e.key!==o)){if(_e(Date.now(),r)!==s)return wn(e);e.balance=Hs(n,c),ya(e)}})),e.timer=setTimeout(()=>wn(e),6e4-a%6e4+10)}function wi(e,t,n){let i=vn.get(e);(!i||i.card.parentNode!==e)&&(_i(e),i=Us(e),vn.set(e,i)),i.config=t,i.hass=n,i.sources=Vs(t);let r=[...new Set([t.entity,...i.sources?.ids??[],...Object.keys(t.alert_manager?.entities||{})].filter(Boolean))],a=ce(n,t,r);i.alert.replaceChildren(...a?[a]:[]),ye(i.card,n,t,r),wn(i)}function _i(e){vn.get(e)?.dispose(),vn.delete(e)}var _n=new WeakMap,wa=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function $s(e,t){if(typeof e!="string")return;if(wa.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function xa(e,t,n,i,r){let a=n[i],s=$s(a,r),o=s&&e.states?.[s],l=typeof a=="string"&&wa.test(a.trim()),u=t[i+"_unit"],c,d="";if(l){let f=D(o?.state),m=f===null?null:D(f*(D(t[i+"_scale"])??1));if(m!==null){let g=t[i+"_precision"]??e.entities?.[s]?.display_precision??o.attributes?.suggested_display_precision??o.attributes?.display_precision;c=It(e,m,g),d=String(u??o.attributes?.unit_of_measurement??"")}else{let g=!o||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(o.state),b=(e.locale?.language||e.language||"").startsWith("fr");c=g?i==="primary"?"—":b?"Indisponible":"Unavailable":o.state}}else{let f=t[i];c=String((f&&typeof f=="object"?f.text:f)??"").trim(),c?d=String(u??""):i==="primary"&&(c="—")}return{entity:s,state:o,direct:l,value:c,unit:d}}function Ks(e,t,n,i,r){let a=t.flow_entity?e.states?.[t.flow_entity]:i.direct?i.state:void 0,s=D(a?.state),o=D(t.flow_scale)??(t.flow_entity?1:D(t.primary_scale)??1),l=s===null?null:D(s*o*(t.invert_flow===!0?-1:1)),u=String(t.flow_unit??(t.flow_entity?a?.attributes?.unit_of_measurement:t.primary_unit??i.state?.attributes?.unit_of_measurement)??"").trim(),c=Math.max(0,D(t.deadband??n.deadband)??0),d=t.animate===!1||l===null||Math.abs(l)<=c?0:Math.sign(l),f=(k,S)=>D(t.animation?.[k])??D(n.animation?.[k])??S,m=jt(Math.floor(f("max_arrows",5)),1,12),g=Math.max(1,f("reference",1e4)),b=u==="kW"?1e3:u==="MW"?1e6:1,h=1+(m-1)*Math.min(1,Math.abs(l??0)*b/g),x=r===void 0||Math.abs(h-r)>.6?Math.round(h):r;return{direction:d,demand:jt(x,1,m),speed:Math.max(1,f("speed",24))}}function ki(e,t,n,i,r,a){let s=i?{action:"more-info"}:{action:"none"},o={tap_action:r[a+"tap_action"]??s,hold_action:r[a+"hold_action"]??s,double_tap_action:r[a+"double_tap_action"]??{action:"none"}};Q(e,t,n,i,o);let l=Object.values(o).some(u=>(u?.action??u)!=="none");return ee(e,"aria-disabled",!l),ee(e,"tabindex",(o.tap_action.action??o.tap_action)==="none"?-1:0),l}function va(e,t,n,i){let r=n.alert_manager?.show_badge===!1?null:qt(t,n,i),a=r?JSON.stringify([r.id,r.state,r.icon,r.color,r.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==a&&(e.badgeKey=a,e.badge?.remove(),e.badge=r&&ce(t,n,i),e.badge&&e.iconBox.append(e.badge))}function _a(e,t,n,i=t){let r=_n.get(e);(!r||r.host.parentNode!==e)&&(kn(e),r=ba(e),_n.set(e,r));let a=r.hass,s=r.config===t&&r.original===i&&a&&a.language===n.language&&a.locale===n.locale&&a.entities===n.entities&&a.user===n.user&&a.connection===n.connection;r.config=t,r.original=i,r.hass=n;let o=t.slots||{},l=b=>!!(o[b]&&o[b].enabled!==!1),u=(n.locale?.language||n.language||"").startsWith("fr"),c=l(1)||l(4),d=l(3)||l(6),f=c===d?50:c?75:25,m=jt(D(t.height)??310,280,600),g=!r.drawn||f!==r.middlePosition||m!==r.height;r.middlePosition=f,r.height=m,r.host.style.setProperty("--sf-full-height",m+"px"),ee(r.host,"data-sf-rows",1+Number(c)+Number(d)),r.canvas.style.setProperty("--sf-middle-position",f+"%"),ee(r.canvas,"aria-label",t.name||(u?"Flux":"Flows"));for(let b of xn){let h=r.nodes[b],x=r.edges[b],k=o[b]||{},S=i.slots?.[b]||k,E=!l(b),L=E||[4,6].includes(b)&&!l(5);if((h.el.hidden!==E||x.hidden!==L)&&(g=!0),h.el.hidden=E,x.hidden=L,ee(x.group,"display",L?"none":"inline"),E){x.wasHidden=!0,r.updateMotion(x);continue}if(s&&h.sourceIds&&h.sourceIds.every((q,X)=>n.states?.[q]===h.sourceStates[X])){va(h,n,t,h.sourceIds);continue}let A=xa(n,k,S,"primary",t.entity),M=xa(n,k,S,"secondary",t.entity),p=M.value+(M.unit?" "+M.unit:""),T=String(k.name??A.state?.attributes?.friendly_name??(u?"Emplacement ":"Slot ")+b),y=$(k.color,"var(--secondary-text-color, #676767)"),N=k.icon||A.state?.attributes?.icon||"mdi:flash",w=Ks(n,k,t,A,x.demand),C=x.wasHidden!==L||x.direction!==w.direction||x.speed!==w.speed||x.demand!==w.demand;Object.assign(x,w,{wasHidden:L}),h.el.style.getPropertyValue("--sf-color")!==y&&(h.el.style.setProperty("--sf-color",y),x.group.style.setProperty("--sf-color",y)),(h.number.textContent!==A.value||h.unit.textContent!==(A.unit?" "+A.unit:""))&&r.fitValues(b),b===4&&h.secondary.textContent!==p&&(g=!0),Ft(h.label,T),Ft(h.number,A.value),Ft(h.unit,A.unit?" "+A.unit:""),Ft(h.secondary,p),ee(h.secondary,"title",p),ee(h.icon,"icon",N),ee(x.group,"data-direction",w.direction),C&&r.updateMotion(x);let z=[...new Set([A.entity,M.entity,k.flow_entity].filter(Boolean))];h.sourceIds=z,h.sourceStates=z.map(q=>n.states?.[q]),va(h,n,t,z),ee(h.el,"aria-label",[T,A.value+(A.unit?" "+A.unit:""),p].filter(Boolean).join(" · ")),ee(h.value,"aria-label",(u?"Ouvrir les détails":"Show details")+" · "+T),ki(h.el,n,e.host,A.entity,k,""),ki(h.value,n,e.host,A.entity,k,"primary_");let j=ki(h.secondary,n,e.host,M.entity,k,"secondary_");h.secondary.classList.toggle("sf-detail",!!p&&j),p||ee(h.secondary,"tabindex",-1)}ye(r.host,n,t,le(i)),ee(r.junction,"display",[1,2,3,5].some(l)?"inline":"none"),g&&r.draw(),r.drawn=!0}function kn(e){_n.get(e)?.dispose(),_n.delete(e),_i(e)}var nt=new WeakMap,Sn={action:"more-info"},Sa=$t+`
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
`;function pe(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function Si(e){e.reader?.remove(e.refresh),e.reader=void 0}function Ot(e){let t=nt.get(e);if(t){nt.delete(e),Si(t),t.delegated&&Gt(e);for(let n of t.routeEvents??[])window.removeEventListener(n,t.refresh);je(t,!0)}}function Aa(e,t){let n=nt.get(e);if(n&&n.kind===t)return n;Ot(e);let i=_("style");i.textContent=Sa;let r=_("ha-card","equipment "+t);return e.replaceChildren(i,r),n={kind:t,card:r,root:e},nt.set(e,n),n}function Ca(e,t,n){let i=[...new Set([...le(t),t.calendar,...[...Array.isArray(t.lights)?t.lights:[],...Array.isArray(t.scenes)?t.scenes:[]].map(a=>Ai(a).entity)].filter(Boolean))];e.badge??=_("span","badge-slot",e.card);let r=ce(n,t,i);e.badge.replaceChildren(...r?[r]:[]),ye(e.card,n,t,i)}function Ea(e,t,n,i){let r=nt.get(e);if(r?.kind!==i&&(Ot(e),r={kind:i,delegated:!0,root:e},nt.set(e,r)),r.raw!==t){r.raw=t;let a=t.sub_buttons??t.sub_button,o=(Array.isArray(a)?a:[...a?.main??[],...a?.bottom??[]]).flatMap(l=>l?.buttons??[l]).map(Ai);i==="weekdays"&&o.forEach((l,u)=>{o[u]={...l,show_icon:l.show_icon??!!l.entity}}),i==="animation"&&!o.length&&t.entity?.startsWith("switch.")&&o.push({entity:t.entity,type:"switch"}),i==="animation"&&(r.animations=o.map(l=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(l.css_class)?l.css_class:null),o.forEach((l,u)=>{r.animations[u]&&(o[u]={...l,type:"switch",tap_action:l.tap_action??{action:"none"}})})),r.compact={...t,controls:"none",sub_buttons:o,show_icon:i==="weekdays"?!1:t.show_icon,show_state:i==="weekdays"?!1:t.show_state}}if(i==="animation"&&t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(r.compact.state=Ma(n,t)),Zt(e,r.compact,n),(!r.style?.isConnected||r.style.parentNode!==e)&&(r.style=_("style","",e),r.style.textContent=Sa),e.querySelector("ha-card")?.classList.add(i),i==="weekdays")for(let a of e.querySelectorAll(".subs .sub[data-pin-index]")){let s=r.compact.sub_buttons[Number(a.dataset.pinIndex)-1],o=n.states?.[s?.entity??t.entity]?.state;o==="on"||o==="off"?a.setAttribute("aria-pressed",String(o==="on")):a.removeAttribute("aria-pressed")}r.animations&&r.animations.forEach((a,s)=>{if(!a)return;let o=e.querySelector('[data-pin-index="'+(s+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function za(e,t){let n=e.available==null?!0:Qe(e.available),i=Qe(e.selected);if(e.status!=null)try{let r=typeof e.status=="string"?JSON.parse(e.status):e.status;n=Qe(r?.available),i=Qe(r?.selected)}catch{n=i=!1}return{available:n&&!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||String(e.entity).startsWith("scene.")),selected:i}}function Js(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function Zs(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function Ma(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return Se(e,n,i);let r=e.states?.[n],a=r?.attributes?.brightness;return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(r?.state)||!Number.isFinite(a)||a<=0?Se(e,n):e.formatEntityAttributeValue?.(r,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(a,255)/255)}function Gs(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function La(e,t,n){let i=_("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let r=t==="light"?de("mdi:lightbulb"):null;r&&i.append(r);let a=_("span","name",i),s=t==="light"?_("span","state",i):null;return{button:i,name:a,state:s,icon:r,mode:t}}function Na(e,t,n,i){let r=i.states?.[n.entity],{available:a,selected:s}=za(n,r),o=n.name??r?.attributes?.friendly_name??n.entity??"";W(e.name,o),e.button.disabled=!a,e.button.setAttribute("aria-label",o);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",Js(n.palette)),e.button.setAttribute("aria-pressed",String(s)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:Sn;else{e.state.hidden=n.show_state===!1,W(e.state,Ma(i,n));let u=r?.attributes?.rgb_color;e.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb",e.icon.style.color=r?.state==="on"&&Array.isArray(u)&&u.length===3&&u.every(c=>Number.isFinite(c)&&c>=0&&c<=255)?"rgb("+u.join(",")+")":"",e.button.setAttribute("aria-pressed",String(r?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:Sn}Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function Ta(e,t){let n=_("div","brightness",e),i=_("button","preset-main",n),r=de("mdi:lightbulb");_("span","icon",i).append(r);let a=_("span","name",i),s=_("output","",i),o=_("input","",n);o.type="range",o.min="0",o.max="100",o.step="1",o.dataset.pinIndex="1";let l={wrap:n,button:i,name:a,out:s,input:o,icon:r};return o.addEventListener("pointerdown",()=>{l.dragging=!0}),o.addEventListener("pointercancel",()=>{l.dragging=!1,An(l,t,l.config,l.hass)}),o.addEventListener("input",()=>{o.style.setProperty("--brightness",o.value+"%"),W(s,o.value+" %")}),o.addEventListener("change",()=>{l.dragging=!1;let u=Gs(l.config.entity,o.value);!o.disabled&&u&&xe(l.hass,t,l.config.entity,u,o)===!1&&An(l,t,l.config,l.hass)}),o.addEventListener("pointerup",()=>{l.dragging=!1}),o.addEventListener("blur",()=>{l.dragging=!1}),l}function An(e,t,n,i){e.hass=i,e.config=n;let r=i.states?.[n.entity],a=Zs(r),{available:s}=za(n,r),o=r?.attributes?.supported_color_modes;e.input.disabled=!s||!String(n.entity).startsWith("light.")||Array.isArray(o)&&o.length>0&&o.every(u=>u==="onoff"||u==="unknown"),e.wrap.style.setProperty("--accent",$(n.color)),e.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb";let l=n.name??r?.attributes?.friendly_name??n.entity??"";W(e.name,l),e.dragging||(e.input.value=String(a??0),e.input.style.setProperty("--brightness",e.input.value+"%"),W(e.out,a==null?"—":a+" %")),e.input.setAttribute("aria-label",pe(i,"Luminosité","Brightness")+" · "+l),Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??Sn})}function Ai(e){return typeof e=="string"?{entity:e}:e??{}}function Xs(e,t,n){let i=e.root.host;e.group||(e.group=_("div","group",e.card),e.cells=new Map),t.entity?(e.brightness??=Ta(e.group,i),e.group.prepend(e.brightness.wrap),An(e.brightness,i,t,n)):e.brightness&&(e.brightness.wrap.remove(),e.brightness=void 0);let r=t.entity?1:0;for(let[a,s]of[["lights","light"],["scenes","scene"]]){let o=Array.isArray(t[a])?t[a].map(Ai):[];e[a]||(e[a]=_("div","grid "+a,e.group));let l=e[a];l.hidden=!o.length,o.forEach((u,c)=>{let d=a+c,f=e.cells.get(d);f?f.button.dataset.pinIndex=String(++r):(f=La(l,s,++r),e.cells.set(d,f)),f.button.hidden=!we(n,u.visibility,u.entity),Na(f,i,u,n)});for(let[u,c]of e.cells)u.startsWith(a)&&Number(u.slice(a.length))>=o.length&&(c.button.remove(),e.cells.delete(u))}}function Pa(e,t,n){let i=t.mode||"light";if(i==="animation"){Ea(e,t,n,"animation");return}let r=Aa(e,"hue-"+i),a=e.host;i==="brightness"?(r.control??=Ta(r.card,a),An(r.control,a,t,n)):i==="popup"?Xs(r,t,n):(r.tile??=La(r.card,i==="scene"?"scene":"light"),Na(r.tile,a,t,n)),Ca(r,t,n)}function Ys(e,t){let n=e.root.host;return!t.popup||n.editMode||n.preview?!0:window.location.hash===t.popup}function Qs(e,t){if(!!t.popup==!!e.routeEvents)return;let n=["hashchange","popstate","location-changed"];if(t.popup){for(let i of n)window.addEventListener(i,e.refresh);e.routeEvents=n}else{for(let i of e.routeEvents)window.removeEventListener(i,e.refresh);e.routeEvents=void 0}}function ka(e,t,n){return Ye(n,{timeZone:t,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e)}function el(e,t,n,i,r){let a=Date.now(),s=i.config?.time_zone||"UTC",o=i.language??i.locale?.language??"fr",l=Qe(i.states?.[n.logging_entity]?.attributes?.[n.logging_attribute||"logging_enabled"]),{next:u,history:c,today:d,tomorrow:f}=r.view(n.stations,a,s,l),m=r.status,g=m==="ready";if(t==="history"){if(e.data!==c||e.locale!==o||e.tz!==s){e.table??=_("table","table-card",e.card),e.table.setAttribute("aria-label",pe(i,"Historique des arrosages","Irrigation history"));let b=_("tbody");for(let h of c){let x=_("tr","",b);for(let k of[Un(h.start,a,s,o),ka(h.start,s,o),h.manual?pe(i,"Manuel / commande HA","Manual / HA command"):pe(i,"Programme automatique","Scheduled program"),er(h.seconds)])W(_("td","",x),k)}e.table.replaceChildren(b),e.data=c,e.locale=o,e.tz=s}}else{e.button||(e.button=_("button","preset-main frame",e.card),t==="next"&&(e.icon=de("mdi:calendar-clock"),_("span","icon",e.button).append(e.icon)),e.title=_("span","name",e.button),e.reading=_("span","reading",e.button),e.sub=_("span","state",e.reading),e.value=_("strong","",e.reading));let b=n.calendar||n.entity;if(Q(e.button,i,e.root.host,b,{...n,tap_action:n.tap_action??(b?Sn:{action:"none"})}),t==="next"){e.button.style.setProperty("--accent",$(n.color,g?"#29958a":"#818181")),W(e.title,pe(i,"Prochain arrosage prévu","Next irrigation"));let h=g&&u?en(u.start,s):null;W(e.sub,h===null?"":h===d?pe(i,"Aujourd’hui","Today"):h===f?pe(i,"Demain","Tomorrow"):Un(u.start,a,s,o)),W(e.value,g?u?ka(u.start,s,o):pe(i,"Aucun prévu","None scheduled"):m==="loading"?pe(i,"Chargement…","Loading…"):pe(i,"Indisponible","Unavailable"))}else{let h=g?l?pe(i,"Aucun arrosage sur les 7 derniers jours","No irrigation in the last 7 days"):pe(i,"Journalisation désactivée","Logging disabled"):m==="loading"?pe(i,"Chargement de l’historique…","Loading history…"):m==="missing"?pe(i,"Calendrier introuvable","Calendar not found"):pe(i,"Calendrier indisponible","Calendar unavailable"),x=g?l?pe(i,"Les commandes manuelles apparaissent le lendemain","Manual commands appear the following day"):pe(i,"Activer les logs dans OpenSprinkler","Enable logging in OpenSprinkler"):m==="loading"?pe(i,"Lecture du calendrier","Reading calendar"):m==="missing"?b:pe(i,"Historique temporairement indisponible","History temporarily unavailable");W(e.title,h),W(e.sub,x),W(e.value,"")}}je(e,t==="history"?g&&!!c.length:t==="empty"?!g||!c.length:!0),Ca(e,n,i)}function Ci(e,t,n){let i=t.role||"next";if(i==="weekdays"){Ea(e,t,n,"weekdays");return}let r=Aa(e,"irrigation-"+i);if(r.hass=n,r.config=t,r.refresh??=()=>{e.host.isConnected&&nt.get(e)===r&&Ci(e,r.config,e.host.hass??r.hass)},Qs(r,t),!Ys(r,t)){Si(r),je(r,!1);return}let a=Qi(n,t);r.reader!==a&&(Si(r),r.reader=a,a.add(r.refresh)),r.reader.read(n),el(r,i,t,n,r.reader)}var ja=Symbol("signature-reaction-dispatched"),Ei=Symbol("signature-reaction-is-current"),Ia=e=>/\{[\{%#]/.test(e);function Fa(e,t,n,i,r){let a=i,s=i.Date,o=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),u=new Set,c=[],d=[],f=new Map,m=new Set,g=v=>{let I=Number(v);return Number.isFinite(I)&&I>0?Math.min(I,86400)*1e3:0},b=()=>a.location.pathname+a.location.search+a.location.hash,h=v=>v===!0||v===1||["true","on","yes","1"].includes(String(v).trim().toLowerCase()),x=v=>typeof v=="string"?v.trim()||null:Number.isFinite(v)?v:null,k=(v,I)=>!I||Object.entries(I).every(([H,V])=>V&&typeof V=="object"&&!Array.isArray(V)?k(v?.[H],V):JSON.stringify(v?.[H])===JSON.stringify(V)),S={capture:!0,passive:!0},E=!1,L,A=s.now(),M=!1,p,T,y=!1,N=v=>{let I=v.host,H=I.hass??v.hass,V=I._config??v.config;return I.isConnected&&!I.editMode&&!I.preview&&H?.connection===e&&H?.user?.id===t&&!!H?.user?.is_admin===v.admin&&V?.reactions===v.options},w=()=>{if(T&&N(T))return T;T=void 0;for(let v of u)if(N(v)){T=v;break}return T},C=()=>!E&&!M&&e.connected!==!1&&!!w(),z=(v,I)=>{v.warning!==I&&(v.warning=I,i.console.warn("Signature Reactions [règle "+v.number+"]: "+I))},j=v=>{if(v)try{Promise.resolve(v()).catch(()=>{})}catch{}},q=v=>{l(v.delayTimer),v.delayTimer=void 0,v.generation++;for(let I of[...m])I.entry===v&&I.cancel()},X=(v,I,H)=>{let V=f.get(v);V||(V={active:!0,callbacks:new Set([H])},f.set(v,V),Promise.resolve(e.subscribeMessage(ie=>{if(V.active&&!E)for(let he of V.callbacks)he(ie)},I)).then(ie=>{V.active?V.unsubscribe=ie:j(ie)}).catch(()=>{if(!(!V.active||E))for(let ie of c)ie.subscription===v&&z(ie,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),V.callbacks.add(H)},G=v=>{v.defaultPrevented||v.detail?.[ja]?.()},K=(v,I,H)=>{let V=w();if(!C()||!V||!v?.action||v.action==="none"||v.action==="navigate"&&!se(v.navigation_path))return;let ie={action:"tap",config:{entity:V.config.entity,tap_action:v}},he=b();ie[Ei]=()=>C()&&N(V)&&b()===he&&(!H||H()),I&&(ie[ja]=I),V.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:ie}))},J=v=>typeof v=="string"?Ia(v):v&&typeof v=="object"&&Object.values(v).some(J),re=async(v,I,H,V)=>{if(!V)return I;let ie=!1,he=v.data,Pe=async ve=>Array.isArray(ve)?Promise.all(ve.map(Pe)):ve&&typeof ve=="object"?Object.fromEntries(await Promise.all(Object.entries(ve).map(async([Ue,me])=>[Ue,await Pe(me)]))):typeof ve!="string"||!Ia(ve)?ve:new Promise(Ue=>{let me={active:!0,entry:v};m.add(me);let yt=We=>{me.active&&(me.active=!1,l(me.timer),m.delete(me),j(me.unsubscribe),Ue(We))};me.cancel=()=>{ie=!0,yt(void 0)},me.timer=o(me.cancel,1e4),Promise.resolve(e.subscribeMessage(We=>{We?.error||!C()||H!==v.generation?me.cancel():yt(We?.result)},{type:"render_template",template:ve,variables:{event:{data:he},user_id:t},report_errors:!0})).then(We=>{me.active?me.unsubscribe=We:j(We)}).catch(me.cancel)}),He=await Pe(I);return ie?(C()&&H===v.generation&&z(v,"paramètre Jinja invalide ou indisponible ; action annulée."),null):He},Ee=()=>{p&&(l(p.timer),p=null)},ne=()=>{for(let v of d)p&&(l(v.idleTimer),v.idleTimer=void 0),!v.idleTimer&&!v.idleFired&&!p&&!E&&(v.idleTimer=o(()=>{if(v.idleTimer=void 0,s.now()<A+v.idleAfter){ne();return}C()&&(v.idleFired=!0,y=!0,fe(v,{}))},Math.max(0,A+v.idleAfter-s.now())))},oe=()=>{let v=p;if(!(!v||!C())){if(Ee(),!v.expected||b()===v.expected){let I=v.entry.generation;K(v.action,void 0,()=>v.entry.generation===I)}A=s.now(),ne()}},se=v=>{if(typeof v!="string"||!v||!/^(\/|\?|#)/.test(v)||v.startsWith("//"))return null;try{let I=new URL(v,a.location.href);return I.origin===a.location.origin?I.pathname+I.search+I.hash:null}catch{return null}},te=async v=>{if(!C())return;let{rule:I}=v,H=v.generation,V=await re(v,I.action,H,v.actionTemplate),ie=v.returnAfter||I.return_on_false,he=ie&&(I.return_mode==="action"||!!I.return_action),Pe=he?await re(v,I.return_action,H,v.returnTemplate):null;if(!C()||H!==v.generation||!V||he&&!Pe)return;let He=V.action==="navigate"?se(V.navigation_path):null;if(V.action==="navigate"&&!He){z(v,"destination interne invalide.");return}let ve=ie?p?.entry===v?p.origin:b():void 0,Ue=v.returnAfter,me=()=>H===v.generation;if(!ie){K(V,void 0,me),A=s.now(),ne();return}let yt=!1;K(V,()=>{if(yt||!C()||H!==v.generation)return;if(yt=!0,!He&&!he){z(v,"le retour précédent nécessite une action de navigation.");return}let We=he?Pe:{action:"navigate",navigation_path:ve,navigation_replace:!0};Ee(),p={entry:v,origin:ve,expected:He,action:We,deadline:Ue?s.now()+Ue:0},Ue&&(p.timer=o(oe,Ue)),A=s.now(),ne()},me)},fe=(v,I)=>{if(!C())return;q(v),v.data=I;let H=v.generation,V=v.delay;V?v.delayTimer=o(()=>{v.generation===H&&te(v)},V):te(v)},De=(v,I)=>{if(I?.error){q(v),v.seeded=!1,v.initial=!1,z(v,"template invalide ; aucune action exécutée.");return}let H=v.onChange?x(I?.result):h(I?.result),V=H!==null&&H!==!1,ie=v.value,he=v.seeded,Pe=v.initial!==!1;v.initial=!1,(V||!v.onChange)&&(v.value=H),v.seeded=!0,C()&&(V&&(he?H!==ie:Pe&&v.rule.fire_on_load===!0)&&fe(v,{}),V||(q(v),v.rule.return_on_false&&p?.entry===v&&oe()))},P=()=>{C()&&p?.expected&&b()!==p.expected&&(Ee(),A=s.now(),ne())},B=v=>{if(!(v.isTrusted===!1||!C())&&(A=s.now(),y)){y=!1;for(let I of d)I.idleFired=!1;ne()}},U=()=>{M=!0;for(let v of c)v.seeded=!1,v.initial=!1,q(v)},Y=()=>{M=!1;for(let v of c)v.seeded=!1;p?.deadline&&(l(p.timer),p.timer=o(oe,Math.max(0,p.deadline-s.now()))),A=s.now(),ne()},ae=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],Ae={add(v){l(L),u.add(v),Me&&v.host.addEventListener("hass-action",G),p?.deadline&&p.deadline<=s.now()&&(l(p.timer),p.timer=o(oe,0)),p||ne()},remove(v,I){u.delete(v),Me&&v.host.removeEventListener("hass-action",G),T===v&&(T=void 0),u.size||(l(L),I?Ae.dispose():L=o(()=>Ae.dispose(),2e4))},dispose(){if(!E){E=!0,l(L),Ee();for(let v of c)q(v),l(v.idleTimer);for(let v of f.values())v.active=!1,j(v.unsubscribe);for(let v of[...m])v.cancel();if(d.length)for(let v of ae)a.removeEventListener(v,B,S);Me&&(a.removeEventListener("location-changed",P),a.removeEventListener("popstate",P),a.removeEventListener("hashchange",P)),e.removeEventListener?.("disconnected",U),e.removeEventListener?.("ready",Y);for(let v of u)v.host.removeEventListener("hass-action",G);u.clear(),T=void 0,r()}}};for(let v of n){let I=v.trigger==="idle"?g(v.seconds):0,H={rule:v,number:c.length+1,generation:0,seeded:!1,onChange:v.on_change===!0,delay:g(v.delay),returnAfter:g(v.return_after),idleAfter:I,actionTemplate:J(v.action),returnTemplate:J(v.return_action)};c.push(H),v.trigger==="idle"&&d.push(H)}let Me=c.some(v=>v.returnAfter||v.rule.return_on_false),Re=!1;if(Ae.start=v=>{if(!(E||Re)){if(v.hass.user?.id!==t){Ae.dispose();return}Re=!0;for(let I of c)if(I.rule.trigger!=="idle"){if(I.rule.trigger==="template"){if(typeof I.rule.template!="string"||!I.rule.template.trim())continue;I.subscription="template:"+I.rule.template,X(I.subscription,{type:"render_template",template:I.rule.template,variables:{user_id:t},report_errors:!0},H=>De(I,H));continue}v.hass.user?.is_admin&&(I.subscription="event:"+I.rule.event_type,X(I.subscription,{type:"subscribe_events",event_type:I.rule.event_type},H=>{C()&&w()?.hass.user?.is_admin&&k(H?.data,I.rule.event_data)&&fe(I,H.data||{})}))}}},d.length)for(let v of ae)a.addEventListener(v,B,S);return Me&&(a.addEventListener("location-changed",P),a.addEventListener("popstate",P),a.addEventListener("hashchange",P)),e.addEventListener?.("disconnected",U),e.addEventListener?.("ready",Y),Ae}var Oa=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:r=()=>{}})=>{let a=t.startsWith("fr"),s=a?"Code requis":"PIN required",o=a?"Code PIN":"PIN",l=a?"Valider":"Confirm",u=a?"Afficher le code":"Show PIN",c=document.createElement("dialog");c.className="signature-pin-dialog",c.setAttribute("aria-label",s),c.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(w=>'<button type="button" data-digit="'+w+'">'+w+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let d=c.querySelector("form"),f=c.querySelector("input"),m=c.querySelector(".signature-pin-error"),g=c.querySelector("[data-reveal]"),b=c.querySelector("[data-clear]"),h=[...c.querySelectorAll("[data-digit]")],x=c.querySelector('button[type="submit"]');c.querySelector("h2").textContent=s,f.setAttribute("aria-label",o),f.placeholder=o,c.querySelector("[data-close]").setAttribute("aria-label",a?"Annuler":"Cancel"),b.setAttribute("aria-label",a?"Effacer le code":"Clear PIN"),g.setAttribute("aria-label",u),x.setAttribute("aria-label",l),f.inputMode="none",f.readOnly=!0;let k=!1,S=!1,E=!1,L=()=>/^[0-9]+$/.test(f.value),A=()=>{f.disabled=g.disabled=k||S,h.forEach(w=>{w.disabled=k||S}),b.disabled=k||S||!f.value,x.disabled=k||S||!L()},M=()=>{f.type="password",g.setAttribute("aria-pressed","false"),g.setAttribute("aria-label",u)},p=()=>{E||(E=!0,f.value="",M(),c.open&&c.close(),c.remove(),r())},T=w=>{!k&&!S&&!E&&(f.value+=w,A(),f.focus())};h.forEach(w=>w.addEventListener("click",()=>T(w.dataset.digit))),b.addEventListener("click",()=>{f.value="",A(),f.focus()}),f.addEventListener("input",A),g.addEventListener("click",()=>{let w=f.type==="password";f.type=w?"text":"password",g.setAttribute("aria-pressed",String(w)),g.setAttribute("aria-label",w?a?"Masquer le code":"Hide PIN":u),f.focus()}),c.addEventListener("keydown",w=>{if(w.key==="Escape"){w.preventDefault(),w.stopPropagation(),p();return}k||S||w.ctrlKey||w.metaKey||w.altKey||(/^[0-9]$/.test(w.key)?(w.preventDefault(),T(w.key)):["Backspace","Delete"].includes(w.key)?(w.preventDefault(),f.value=w.key==="Delete"?"":f.value.slice(0,-1),A()):w.key==="Enter"&&w.target===f&&(w.preventDefault(),x.disabled||d.requestSubmit()))}),c.querySelector("[data-close]").addEventListener("click",p);let y=w=>{let{left:C,right:z,top:j,bottom:q}=c.getBoundingClientRect();return w.target===c&&(w.clientX<C||w.clientX>z||w.clientY<j||w.clientY>q)},N=!1;c.addEventListener("pointerdown",w=>{N=y(w)}),c.addEventListener("pointercancel",()=>{N=!1}),c.addEventListener("click",w=>{let C=N&&y(w);N=!1,C&&(w.preventDefault(),w.stopPropagation(),p())}),c.addEventListener("cancel",w=>{w.preventDefault(),p()}),c.addEventListener("close",p),d.addEventListener("submit",async w=>{if(w.preventDefault(),E||k||S||!L()||!d.reportValidity())return;if(!n()){f.value="",m.textContent=a?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,S=!0,A();return}k=!0,m.hidden=!0;let C=f.value;f.value="",M(),A();try{let z=await i(C);if(E)return;z?(m.textContent=z,m.hidden=!1):p()}catch{if(E)return;m.textContent=a?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{k=!1,E||(A(),f.focus())}}),A(),e.append(c);try{c.showModal(),f.focus()}catch{p()}return{dialog:c,dismiss:p}},zi=`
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
`;var Dt=new WeakMap,Da=["hass-action","hass-more-info"];function Ra(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function Mi(e,t){let n=0,i=!0;for(let r=t;r;r=r.parentNode??r.host)if(!n&&r.dataset?.pinIndex&&(n=Number(r.dataset.pinIndex)||0),(r.hidden||r.disabled||r.getAttribute?.("aria-disabled")==="true")&&(i=!1),r===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var tl=[...new Set([...zi.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function nl(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let a of tl)t.style.setProperty(a,n.getPropertyValue(a));let i=t.attachShadow({mode:"open"}),r=document.createElement("style");return r.textContent=zi,i.append(r),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function il(e,t,n,i){let{host:r,options:a,user:s}=e,{index:o,available:l}=Mi(r,t);if(!l)return;if(!Ra(a,s,o))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:u,wrapper:c}=nl(r),d=e.hass.language||e.hass.locale?.language||"en",f=d.startsWith("fr"),m=a.code_hash??(/^[0-9]+$/.test(String(a.code??""))?pt(String(a.code)):null),g={};return e.pending=g,new Promise((b,h)=>{let x=()=>{let E=Mi(r,t);return Dt.get(r)===e&&e.pending===g&&E.available&&E.index===o&&(!i||i())&&(!r.hass||r.hass.user?.id===s&&r.hass.connection===e.connection)};g.current=x;let S=Oa({root:u,lang:d,available:x,onDismiss:()=>{e.pending===g&&(e.pending=void 0),c.remove(),b()},onSubmit:E=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return f?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(pt(E)!==m.toLowerCase())return f?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!x())return f?"Commande expirée.":"Action expired.";try{b(n())}catch(L){h(L)}}});g.dismiss=S.dismiss})}function Li(e){let t=Dt.get(e);if(t){Dt.delete(e),t.pending?.dismiss();for(let n of Da)e.removeEventListener(n,t.intercept,!0)}}function Wa(e,t,n){let i=t.pin??t.signature_pin,r=Dt.get(e);if(r&&r.config===t&&r.user===n.user?.id&&r.connection===n.connection){r.hass=n;return}if(Li(e),!i||i.enabled===!1)return;let a=new WeakSet,s={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};s.intercept=o=>{if(a.delete(o))return;let l=o.composedPath()[0],{index:u}=Mi(e,l);if(!Ra(i,s.user,u))return;o.preventDefault(),o.stopImmediatePropagation();let c=structuredClone(o.detail);if(c&&typeof c=="object")for(let d of Object.getOwnPropertySymbols(o.detail))c[d]=o.detail[d];il(s,l,()=>{let d=new CustomEvent(o.type,{detail:c,bubbles:!0,composed:!0,cancelable:!0});a.add(d),l.dispatchEvent(d)},c?.[Ei])},Dt.set(e,s);for(let o of Da)e.addEventListener(o,s.intercept,!0)}var Cn=new WeakMap,Ba=new WeakMap,qa=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function Ni(e){return Array.isArray(e)?e.map(Ni):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,Ni(e[t])])):e}function rl(e,t,n){let i=new Map;for(let r of Array.isArray(e.rules)?e.rules:[]){if(!r||r.enabled===!1||!qa(r.users,t)||r.trigger==="event"&&(!n||typeof r.event_type!="string"||!r.event_type.trim())||!["event","template","idle"].includes(r.trigger)||!r.action?.action||r.trigger==="template"&&(typeof r.template!="string"||!r.template.trim())||r.trigger==="idle"&&!(Number(r.seconds)>0&&Number.isFinite(Number(r.seconds))))continue;let{id:a,name:s,users:o,enabled:l,...u}=r;u.return_mode==="previous"&&delete u.return_action,(u.return_mode==="previous"||u.return_action)&&delete u.return_mode;let c=JSON.stringify(Ni(u));i.has(c)||i.set(c,u)}return i}function Ti(e,t){let n=Cn.get(e);n&&(Cn.delete(e),n.session?.remove(n,t))}function Va(e){Ti(e,!1)}function Ha(e,t,n){let i=t?.reactions,r=n?.user?.id,a=!!n?.user?.is_admin,s=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!r||!s||!qa(i.users,r)){Ti(e,!0);return}let o=Cn.get(e);if(o&&o.connection===s&&o.user===r&&o.admin===a&&o.options===i){o.config=t,o.hass=n;return}let l=rl(i,r,a),u=JSON.stringify([...l.keys()]);if(o&&o.connection===s&&o.user===r&&o.admin===a&&o.signature===u){Object.assign(o,{config:t,options:i,hass:n});return}Ti(e,!0);let c={host:e,hass:n,config:t,options:i,user:r,admin:a,connection:s,signature:u};if(Cn.set(e,c),!l.size)return;let d=Ba.get(s);d||Ba.set(s,d=new Map);let f=JSON.stringify([r,u]),m=d.get(f);if(!m){let g=e.ownerDocument?.defaultView||window;m=Fa(s,r,[...l.values()],g,()=>{d.get(f)===m&&d.delete(f)}),d.set(f,m)}c.session=m,m.add(c),m.start(c)}var al={daily_history:Fi,compact:Zt,square:Zi,activities:Kn,room:Er,panel:zr,header:oa,navigation:sa,weather:da,wind_rose:fa,flow:_a,energy_balance:wi,hue:Pa,irrigation:Ci},ol={daily_history:Nn,compact:Gt,activities:dr,room:ln,panel:ln,header:mn,navigation:mn,weather:ca,wind_rose:ma,flow:kn,energy_balance:kn,hue:Ot,irrigation:Ot},sl=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function ll(e,t){let n=["header","navigation"].includes(t)?xi(e):void 0,i=new Set([...le(e),...Bt(e,n)]),r=new Set,a=!1;function s(o){if(!(!o||typeof o!="object")){o.condition==="location"&&(a=!0),o.condition==="screen"&&typeof o.media_query=="string"&&r.add(o.media_query);for(let[l,u]of Object.entries(o))["pin","reactions","signature_pin","signature_reactions"].includes(l)||(sl(u)?i.add(u):typeof u=="object"&&s(u))}}return s(e),{ids:[...i],queries:r,location:a}}var Pi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return Oi(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;Di(t,n),this._stop(),this._config=t,this._fields=pr(t),this._watch=ll(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){return{square:2,room:2,panel:3,wind_rose:4,flow:5}[this.constructor.kind]??1}getGridOptions(){return Ri(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Va(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],ol[this.constructor.kind]?.(this.shadowRoot),Li(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,r=this._dirty;this._dirty=!1;let a=!this._templates||this._connection!==t.connection;if(a){if(this._stop(),this._connection=t.connection,this._templates=mr(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,!["activities","header","navigation"].includes(n)){let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(ji(this._config,t.connection,o))}if(n!=="activities")for(let o of this._watch.queries){let l=matchMedia(o),u=()=>{this._dirty=!0,this._schedule()};l.addEventListener("change",u),this._listeners.push(()=>l.removeEventListener("change",u))}}if(Wa(this,this._config,t),Ha(this,this._config,t),!a&&!r&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(o=>t.states[o]===i.states[o]))return;this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&Wn(this._config,this._renderConfig));let s=this._renderConfig.styles||"";s!==this._styles&&(this._styles=s,(s||this._sheet)&&(this._sheet??=new CSSStyleSheet,this._sheet.replaceSync(s),this.shadowRoot.adoptedStyleSheets=s?[this._sheet]:[])),this._last=t,al[n](this.shadowRoot,this._renderConfig,t,this._config)}},Ua=window.customCards??=[],$a=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,r]]of Object.entries(Tn)){let a=Pn(e);customElements.get(a)||customElements.define(a,class extends Pi{static kind=e}),Ua.some(s=>s.type===a)||Ua.push({type:a,get name(){return"Signature "+($a()?t:n)},get description(){return $a()?i:r},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
