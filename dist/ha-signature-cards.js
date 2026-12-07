/*! Signature Cards v4.0.0 | GPL-3.0-only */
function Oa(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let r=typeof i=="string"&&e.states?.[i];return r?[i,r.state]:[i]})}function Cn(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var Ra=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function nt(e){return typeof e?.condition=="string"&&(!Ra.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function it(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:d,...p}=e;return d.length&&(p.weekday=d),p}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:r,...a}=e,s=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+r,c=d=>({...a,entity_id:d,value_template:l});return Array.isArray(s)?{condition:"or",conditions:s.map(c)}:c(s)}function Da(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function Wa(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function zn(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let r=t.condition??"state";if(nt(t))return i?i(t):qa(e.connection,t,n);if(["and","or","not"].includes(r)){if(!Array.isArray(t.conditions))return;let s=t.conditions.filter(l=>l?.enabled!==!1).map(l=>zn(e,l,n,i));if(r==="and")return Da(s);let o=Wa(s);return r==="not"&&o!==void 0?!o:o}if(r==="view_columns")return!0;if(r==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(r==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(r==="location"){let s=e.user?.id,o=s&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===s);return!!o&&Array.isArray(t.locations)&&t.locations.includes(o.state)}let a=t.entity??t.entity_id??n;if(r==="state"){if(typeof a!="string")return;let s=e.states?.[a],o=s&&t.attribute?s.attributes?.[t.attribute]:s?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=Oa(e,t.state??t.state_not).some(c=>o!=null&&c!=null&&String(o)===String(c));return t.state!=null?l:!l}if(r==="numeric_state"){if(t.above==null&&t.below==null)return;let s=t.below==null?1/0:Cn(e,t.below),o=t.above==null?-1/0:Cn(e,t.above);return(Array.isArray(a)?a:[a]).some(l=>{let c=e.states?.[l],d=Cn(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(d)&&d>o&&d<s})}}function ke(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(r=>zn(e,r,n,i)===!0):typeof t=="object"&&zn(e,t,n,i)===!0}var En=new WeakMap;function qa(e,t,n){return En.get(e)?.get(JSON.stringify(it(t,n)))?.result}function Ti(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=En.get(t);i||En.set(t,i=new Map);let r=new Set;function a(o,l){if(!o||typeof o!="object"||o.enabled===!1)return;if(Array.isArray(o)){o.forEach(h=>a(h,l));return}if(!nt(o)){a(o.conditions,l);return}let c=it(o,l),d=JSON.stringify(c);if(r.has(d))return;r.add(d);let p=i.get(d);p||(p={listeners:new Set},i.set(d,p),p.subscription=Promise.resolve().then(()=>t.subscribeMessage(h=>{if(!(typeof h.result!="boolean"||p.result===h.result)){p.result=h.result;for(let m of p.listeners)m()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),p.listeners.add(n)}function s(o,l){if(!o||typeof o!="object")return;if(Array.isArray(o)){o.forEach(d=>s(d,l));return}let c=o.entity||l;a(o.visibility,c)}for(let o of["sub_buttons","information"])s(e[o],e.entity);return()=>{for(let o of r){let l=i.get(o);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(o),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function _(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function W(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function Ze(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var Pt=new Map,Mn=36e5,Va=24*Mn;function Se(e,t,n=0){let i=Pt.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},Pt.size>=32&&Pt.clear(),Pt.set(t,i));let r=l=>{let c=i.formatter.formatToParts(l),d=p=>Number(c.find(h=>h.type===p).value);return Date.UTC(d("year"),d("month")-1,d("day"))},a=r(e)+n*Va;if(i.dates.has(a))return i.dates.get(a);let s=(a-36*Mn)/1e3,o=(a+36*Mn)/1e3;for(;s+1<o;){let l=Math.floor((s+o)/2);r(l*1e3)<a?s=l:o=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(a,o*1e3),o*1e3}var xt=new WeakMap,Pi=new WeakMap,Ha=`
:host{display:block;color:var(--primary-text-color)}
table{width:100%;border-spacing:0;font:inherit;font-size:13px;font-variant-numeric:tabular-nums}
caption{padding:0 6px 8px;text-align:start;font-weight:var(--signature-font-weight-semibold,600);font-size:var(--signature-name-font-size,14px)}
.heading{display:flex;align-items:center;justify-content:space-between;min-height:34px}
th,td{padding:8px 6px;text-align:start}th{color:var(--secondary-text-color);font-weight:400}td{border-top:1px solid var(--divider-color)}th:last-child,td:last-child{text-align:end}
button{color:inherit;background:var(--secondary-background-color);border:0;border-radius:50%;min-width:34px;min-height:34px;cursor:pointer}
[hidden]{display:none!important}.message{text-align:center!important}
`;async function Ua(e,t,n){let i=e.config?.time_zone||"UTC",r=Math.min(366,Math.max(1,Math.trunc(Number(t.days)||30))),a=Se(n,i),s=Se(n,i,1-r),o=m=>new Date(m).toISOString(),l={types:["change"]};t.units&&(l.units=t.units);let[c,d]=await Promise.all([s===a?{}:e.callWS({type:"recorder/statistics_during_period",statistic_ids:[t.entity],period:"day",start_time:o(s),end_time:o(a-1),...l}),e.callWS({type:"recorder/statistic_during_period",statistic_id:t.entity,fixed_period:{start_time:o(a),end_time:o(n)},...l})]);if(!c||typeof c!="object"||Array.isArray(c)||!d||typeof d!="object"||Array.isArray(d))throw Error("Invalid recorder response");let p=c[t.entity]??[];if(!Array.isArray(p))throw Error("Invalid daily statistics");let h=p.map(({start:m,change:y})=>({start:typeof m=="number"?m:Date.parse(m),change:y})).filter(m=>m.start>=s&&m.start<a);return h.push({start:a,change:d.change}),h.filter(m=>Number.isFinite(m.change)&&(!t.positive_only||m.change>0)).sort((m,y)=>y.start-m.start)}function Ka(e,t,n,i){let r=e.connection||e,a=Pi.get(r);a||Pi.set(r,a=new Map);let s=JSON.stringify([t.entity,t.days,t.units,t.positive_only,e.config?.time_zone,i]),o=a.get(s);if(o&&n-o.at<3e4)return o.result;a.size>=64&&a.delete(a.keys().next().value);let l=Ua(e,t,n);return a.set(s,{at:n,result:l}),l}function $a(e){let t=_("style");t.textContent=Ha;let n=_("table","history"),i=_("caption","",n),r=_("div","heading",i),a=_("span","title",r),s=_("button","toggle",r),o=_("tr","",_("thead","",n)),l=_("th","",o),c=_("th","",o);l.scope=c.scope="col";let d=_("tbody","",n);e.replaceChildren(t,n);let p={root:e,expanded:!1};function h(){let{hass:y,config:g,rows:f}=p,b=y.locale?.language||y.language||"en",w=b.startsWith("fr");W(a,g.name||y.states?.[g.entity]?.attributes.friendly_name||g.entity),W(l,"Date"),W(c,g.value_label||(w?"Variation":"Change"));let A=Math.max(1,Math.trunc(+g.visible_rows||5));if(s.hidden=!f||f.length<=A,s.textContent=p.expanded?"⌃":"⌄",s.setAttribute("aria-expanded",String(p.expanded)),s.setAttribute("aria-label",p.expanded?w?"Replier":"Collapse":w?"Tout afficher":"Show all"),d.replaceChildren(),!f?.length){let C=_("td","message",_("tr","",d));C.colSpan=2,W(C,p.failed?w?"Historique indisponible":"History unavailable":f?w?"Aucun historique":"No history":w?"Chargement de l’historique…":"Loading history…");return}let M=new Intl.DateTimeFormat(b,{timeZone:y.config?.time_zone||"UTC",day:"numeric",month:"short",year:"numeric"}),L=new Intl.NumberFormat(b,{minimumFractionDigits:2,maximumFractionDigits:2}),S=g.unit??y.states?.[g.entity]?.attributes.unit_of_measurement??"";for(let C of p.expanded?f:f.slice(0,A)){let u=_("tr","",d);W(_("td","",u),M.format(C.start));let N=C.change>0&&C.change<.005?"<"+L.format(.01):L.format(C.change);W(_("td","",u),[N,S].filter(Boolean).join(" "))}}async function m(){if(clearTimeout(p.timer),!p.config?.entity||p.config.popup&&!e.host.preview&&!e.host.editMode&&location.hash!==p.config.popup||p.pending)return;let y=Date.now(),g=y-(p.lastRead||0),f=p.hass.states?.[p.config.entity]?.last_updated,b=p.failed?6e4:f!==p.stamp?3e4:3e5,w=p.hass.config?.time_zone||"UTC",A=Se(y,w);if(p.today===A&&g<b){p.timer=setTimeout(m,Math.min(b-g,Se(y,w,1)-y));return}p.today=A,p.pending=!0,p.lastRead=y,p.stamp=f;try{p.rows=await Ka(p.hass,p.config,y,A),p.failed=!1}catch{p.rows=[],p.failed=!0}xt.get(e)===p&&(p.pending=!1,h(),m())}s.addEventListener("click",()=>{p.expanded=!p.expanded,h()});for(let y of["hashchange","location-changed","popstate"])window.addEventListener(y,m);return p.paint=h,p.refresh=m,p.dispose=()=>{clearTimeout(p.timer);for(let y of["hashchange","location-changed","popstate"])window.removeEventListener(y,m)},xt.set(e,p),p}function Ln(e){xt.get(e)?.dispose(),xt.delete(e)}function ji(e,t,n){let i=xt.get(e);(!i||i.config!==t)&&(Ln(e),i=$a(e)),i.config=t,i.hass=n,t.entity||(i.rows=[]),i.paint(),i.refresh()}var Nn={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],energy_balance:["Bilan énergétique","Energy Balance","Répartition de la consommation du jour.","Breakdown of today’s energy consumption."],daily_history:["Historique journalier","Daily History","Variations quotidiennes d’un compteur.","Daily changes of a cumulative sensor."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},Tn=e=>"signature-"+e.replaceAll("_","-"),Ja=new Map(Object.keys(Nn).map(e=>["custom:"+Tn(e),e])),fe=e=>Ja.get(e?.type),jt=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Ii(e,t,n=[],i=[]){let r=t?.states??{},a=[...new Set([...n,...i,...Object.keys(r)])].filter(jt),s=d=>a.find(p=>p.startsWith(d+".")),o=d=>a.find(p=>r[p]?.attributes?.device_class===d),l=(d,p="entity")=>d?{[p]:d}:{},c=d=>d.startsWith("sensor.")&&["total","total_increasing"].includes(r[d]?.attributes?.state_class);switch(e){case"compact":return l(n.find(jt)??s("sensor")??a[0]);case"square":case"panel":return l(s("sensor")??a[0]);case"room":return{...l(o("temperature"),"temperature_entity"),...l(o("humidity"),"humidity_entity")};case"activities":{let d=s("media_player")??a[0];return{items:d?[{entity:d}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let d=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:d&&d!=="/"?d:"/lovelace/0"}}]}}case"weather":return l(s("weather"));case"wind_rose":return l(a.find(d=>d.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(d)));case"flow":{let d=o("power");return d?{slots:{2:{primary:d}}}:{}}case"energy_balance":{let d=a.find(p=>c(p)&&r[p].attributes.device_class==="energy");return d?{imports:[d]}:{}}case"daily_history":return l(a.find(c));case"hue":return l(s("light"))}}function It(e,t=fe(e)){let n=fe(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!jt(e.entity))throw Error("Signature Cards: invalid entity.");if(e.range){let{entity:i,min:r,max:a,step:s=1,end_value:o}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(i)||![r,a,s].every(Number.isFinite)||s<=0||r>=a||o!=null&&(!i.startsWith("input_text.")||typeof o!="string"||!o.length||!Number.isInteger((a-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(i=>!jt(i?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function Fi(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(r=>/^bottom-/.test(r?.group_name??"")))||["activities","energy_balance"].includes(e)||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var Bi={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function $(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Bi,i)?`var(--${i}-color, ${Bi[i]})`:globalThis.CSS?.supports("color",n)?n:t}function R(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Ga(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,r=>r+r).join("")),t.match(/../g).map(r=>Number.parseInt(r,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(r=>r<=255)?i.map(Math.round):null}function Za(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=[];for(let s of e.values){let o=R(s?.value),l=Ga(s?.color);o!==null&&l&&n.push({at:o,rgb:l})}if(!n.length)return null;n.sort((s,o)=>s.at-o.at);let i=R(t);if(i===null)return"var(--secondary-text-color, #888)";let r=s=>`rgb(${s.join(", ")})`,a=n[0];for(let s of n.slice(1)){if(i<=s.at){if(e.transition==="hard"||i<=a.at)return r(a.rgb);let o=(i-a.at)/(s.at-a.at);return r(a.rgb.map((l,c)=>Math.round(l+o*(s.rgb[c]-l))))}a=s}return r(a.rgb)}function Ae(e,t,n,i){let r=n.states?.[i],a=t.color_thresholds,o=n.states?.[a?.entity||i]?.state,l=Za(a,o),c=$(t.color),d=l||$(t.background||t.color);e.style.color=l||$(t.icon_color,c),e.style.backgroundColor=l&&a.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let p=!r||["unknown","unavailable"].includes(r.state),h=R(t.icon_opacity);i&&p&&(h=R(t.icon_opacity_unavailable)??h),e.style.opacity=h===null?"":String(Math.max(0,Math.min(1,h)))}function Ft(e,t=!0){let{rgb_color:n,supported_color_modes:i}=e?.attributes??{};return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(r=>Number.isFinite(r)&&r>=0&&r<=255)&&(!t||i?.some(r=>["rgb","rgbw","rgbww","xy","hs"].includes(r)))?n:void 0}function Oi(e){let t=i=>i.reduce((r,a,s)=>{let o=a/255,l=o<=.04045?o/12.92:((o+.055)/1.055)**2.4;return r+l*[.2126,.7152,.0722][s]},0),n=t(e);return[255,28].some(i=>{let r=t(e.map(a=>a*.16+i*.84));return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)<3.05})}var Xa=/^[a-z0-9_]+\.[a-z0-9_]+$/,Ya=/^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Qa={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},eo={active:"mdi:exclamation",pending:"mdi:clock-outline"},to={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},In="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",Fn=new WeakMap,Ri=new WeakMap,Pn=new WeakMap;function On(e){return typeof e=="string"&&Xa.test(e)}function se(e){if(!e||typeof e!="object")return[];let t=Fn.get(e);if(t)return t;let n=new Set;function i(a){On(a)&&n.add(a)}function r(a,s){if(typeof a=="string"){if(Ya.test(s)&&i(a),/\{[\{%]|\$\{/.test(a)){for(let o of a.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(o[1]);for(let o of a.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(o[1])}}else if(Array.isArray(a))for(let o of a)r(o,s);else if(a&&typeof a=="object")for(let[o,l]of Object.entries(a))if(o==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(o)||r(l,o)}return i(e.entity),r(e,""),t=Object.freeze([...n]),Fn.set(e,t),t}function Bn(e,t){let n=e?.sensors?.[t];return On(n)?n:Qa[t]}function vt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function Bt(e,t){let n=e?.alert_manager,i=fe(e),r=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),a=r?r.map(o=>vt(n,o?.alert_manager)):[];(!r||i==="header")&&a.push(n);let s=new Set;for(let o of a)o!==!1&&(s.add(Bn(o,"active")),s.add(Bn(o,"pending")));return[...s]}var Di={records:new Map,truncated:!1};function no(e,t,n){let i=t.states?.[n],r=e.get(n);if(!i)return e.delete(n),Di;if(r?.source===i)return r.index;let a=Number(i.state);if(!Number.isInteger(a)||a<=0)return e.delete(n),Di;let s=i.attributes?.alerts_revision;if(s!=null&&r?.revision===s&&r.count===a&&r.source.last_changed===i.last_changed)return r.source=i,r.index;let o=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let p of l){if(typeof p?.id!="string"||!On(p.entity_id))continue;let[h,m]=p.id.split(":");if(!h||!m)continue;let y=h==="rule"?null:h,g={id:p.id,pack:y,rule:y?null:m},f=o.get(p.entity_id);f?f.push(g):o.set(p.entity_id,[g])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:o,truncated:c};return e.set(n,{source:i,revision:s,count:a,index:d}),d}function jn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function io(e,t,n,i){let r=jn(n?.entities,t);if(r?.exclude===!0)return null;let a=null;for(let l of e){if(Array.isArray(r?.exclude)&&r.exclude.includes(l.pack??l.rule))continue;let c,d;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(r?.packs||{},l.pack))continue;c=jn(n?.packs,l.pack),d=jn(r?.packs,l.pack)}let p=[d,r,c,n];i==="pending"&&p.find(h=>h?.ignore_pending!=null)?.ignore_pending===!0||(!a||l.id<a.record.id)&&(a={record:l,policies:p})}if(!a)return null;let s=to[i],o=eo[i];for(let l of a.policies.reverse()){s=$(l?.colors?.[i],s);let c=l?.icons?.[i];typeof c=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(c)&&(o=c)}return{id:a.record.id,entity:t,state:i,icon:o,color:s}}function Ot(e,t,n=se(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let r=e.connection||e,a=Ri.get(r);a||Ri.set(r,a=new Map);let s=!1;for(let o of["active","pending"]){let l=no(a,e,Bn(i,o));s||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let p=io(d,c,i,o);if(p)return{...p,truncated:s}}}return null}function le(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Ot(e,t,n);if(!i)return null;let r=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),a=i.state==="active"?r?"Alerte active":"Active alert":r?"Alerte en attente":"Pending alert",s=document.createElement("span");s.className="signature-alert-badge",s.setAttribute("data-am-state",i.state),s.setAttribute("role","img"),s.setAttribute("aria-label",a),s.title=i.truncated?a+(r?" · Liste des alertes partielle":" · Partial alert list"):a,s.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",s.style.background=`var(--signature-alert-badge-background, ${In})`,s.style.boxShadow=`0 0 0 2px ${In}`,s.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let o=document.createElement("ha-icon");return o.setAttribute("icon",i.icon),o.setAttribute("aria-hidden","true"),o.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",s.append(o),s}function ge(e,t,n,i){let r=n?.alert_manager?.color_card===!0?Ot(t,n,i):null,a=Pn.get(e);if(!r){a&&e.style.backgroundColor===a.applied&&(e.style.backgroundColor=a.original),Pn.delete(e);return}let s=a&&e.style.backgroundColor===a.applied?a.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${r.color} 16%, ${In})`,Pn.set(e,{original:s,applied:e.style.backgroundColor})}function Rn(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(Fn.set(t,Object.freeze([...new Set([...se(e),...se(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>Rn(n,t.items?.[i])))}function Me(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let r=i.attributes[n];return r==null?"—":e.formatEntityAttributeValue?.(i,n)??String(r)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(r=>r!=null&&r!=="").join(" ")}function pe(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function Rt(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function Wi(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return pe(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let r=document.createElement("ha-state-icon");return r.hass=e,r.stateObj=i,r.setAttribute("aria-hidden","true"),r}function je(e,t,n={}){let i=n.illustration||n.image,r=typeof i=="object"&&i?i:{image:i},a=e?.themes?.darkMode,s=a==null?null:a?r.image_dark:r.image_light,o=e?.states?.[t]?.attributes.entity_picture,l=r.media_artwork===!0&&Rt(o),c=l||Rt(s)||Rt(r.image)||!i&&!n.icon&&Rt(o);if(!c)return Wi(e,t,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(r.columns))||1)),p=Math.min(16,Math.max(1,Math.trunc(Number(r.rows))||1)),h=a?r.index_dark??r.index:r.index,m=Number(h??0),y=!l&&(d>1||p>1);if(y&&(!Number.isInteger(m)||m<0||m>=p*d||h==="")){let b=document.createElement("span");return b.dataset.artwork="empty",b.setAttribute("aria-hidden","true"),b}let g=document.createElement("img");g.alt="",g.draggable=!1,g.decoding="async";let f=document.createElement("span");if(f.dataset.artwork=y?"atlas":"image",f.setAttribute("aria-hidden","true"),f.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",g.addEventListener("error",()=>f.replaceChildren(Wi(e,t,n)),{once:!0}),y){let b=(w,A)=>A===1?0:Math.max(-50,Math.min(50,Number(w)||0));g.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(g.style,{width:d*100+"%",height:p*100+"%",left:-(m%d*100+b(r.offset_x,d))+"%",top:-(Math.floor(m/d)*100+b(a?r.offset_y_dark??r.offset_y:r.offset_y,p))+"%"})}else g.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return g.src=c,f.append(g),f}function ye(e,t,n,i={action:"more-info"},r){let a=typeof i=="string"?{action:i}:i;return!a||a.action==="none"?void 0:(r?.getRootNode?.().host===t?r:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:a},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Dn=new WeakMap;function ee(e,t,n,i,r={}){let a=Dn.get(e);if(a){Object.assign(a,{hass:t,host:n,entityId:i,config:r});return}let s={hass:t,host:n,entityId:i,config:r};Dn.set(e,s);let o,l,c,d=!1,p=!1,h=f=>{let b=s.config[f+"_action"];return b&&b!=="none"&&b.action!=="none"},m=f=>{e.isConnected&&ye(s.hass,s.host,s.entityId,s.config[f+"_action"],e)},y=f=>{for(let b of f.composedPath()){if(b===e)break;if(b?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Dn.has(b))return!0}return!1},g=()=>{clearTimeout(o),c=null};e.addEventListener("pointerdown",f=>{y(f)||f.button!==0||f.isPrimary===!1||(g(),p=d=!1,c=[f.clientX,f.clientY],h("hold")&&(o=setTimeout(()=>{clearTimeout(l),l=null,d=!0,m("hold")},500)))}),e.addEventListener("pointermove",f=>{c&&Math.hypot(f.clientX-c[0],f.clientY-c[1])>8&&(p=!0,g())});for(let f of["pointercancel","pointerleave"])e.addEventListener(f,()=>{c&&(p=!0),g()});e.addEventListener("pointerup",g),e.addEventListener("contextmenu",f=>{!y(f)&&h("hold")&&f.preventDefault()}),e.addEventListener("click",f=>{if(!y(f)){if(f.stopPropagation(),d||p){d=p=!1;return}if(!h("double_tap")||f.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",f=>{!y(f)&&!f.repeat&&(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),f.stopPropagation(),m("tap"))}))}var rt=`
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
`,ro=e=>e;function ao(e,t=_("button","select-face")){let n=!t.firstChild,i=n?_("span","selector-icon",t):null,r=n?_("span","caption",t):null,a=pe("mdi:chevron-down");a.className="chevron",t.append(a),t.slot="trigger";let s=_("div","sub selector"),o=_("ha-dropdown","selector-dropdown",s);o.setAttribute("placement","bottom-end"),o.append(t);let l=_("select","selector-fallback",s),c=[],d,p,h,m=[],y;function g(b,w){l.disabled||b===h||!c.includes(b)||e(b,w)}o.addEventListener("wa-select",b=>g(b.detail?.item?.value,t)),l.addEventListener("change",()=>{let b=l.value;l.value=h,g(b,l)});function f({values:b,value:w,label:A,caption:M,glyph:L,disabled:S=!1,optionLabel:C=ro}){c=b;let u=JSON.stringify(c);if(u!==d||C!==p){for(let N of m)N.remove();m=c.map(N=>{let x=_("ha-dropdown-item");return x.setAttribute("value",N),W(x,C(N)),x}),o.append(...m),l.replaceChildren(...c.map(N=>new Option(C(N),N))),d=u,p=C}h=w,l.value=h;for(let N of m)N.toggleAttribute("selected",N.getAttribute("value")===h);l.disabled=t.disabled=S||!c.length,l.disabled&&o.open&&(o.open=!1),l.setAttribute("aria-label",A),t.setAttribute("aria-label",A),t.title=A,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(W(r,M),L!==y&&(i.replaceChildren(...L?[pe(L)]:[]),y=L),i.hidden=!L)}return{el:s,face:t,chevron:a,select:l,update:f}}function He(e,t,n){let i,r=ao((a,s)=>{let{hass:o,id:l,domain:c,media:d}=i;ye(o,e,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:a}:{option:a}},s)},t);return{...r,update(a,s,o,l=!1,c={}){let d=s?.split(".")[0],p=d==="media_player",h=a.states?.[s],m=h?.attributes?.[p?"source_list":"options"],y=Array.isArray(m)?m:[],g=(p?h?.attributes?.source:h?.state)??"",f=o||h?.attributes?.friendly_name||s||"—",b=n?y.includes(g)?n(g):"—":p?g:h&&Me(a,s);i={hass:a,id:s,domain:d,media:p},r.update({values:y,value:g,label:f,optionLabel:n,caption:c.show_state===!1?c.name:b||c.name||f,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(h?.state)})}}}var oo=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function Re(e,t,n,i,r=!1){let a=e.states?.[t],s=n?a?.attributes?.[n]:a?.state,o=R(s),l=o!==null,c=l&&!n?String(a?.attributes?.unit_of_measurement??""):"";if(l&&Number.isInteger(i)&&i>=0&&i<=6){let m=new Intl.NumberFormat(e.locale?.language||e.language,{maximumFractionDigits:i,minimumFractionDigits:r?i:0}).format(o);return{value:m,unit:c,text:c?`${m} ${c}`:m,numeric:l}}let d=String(Me(e,t,n)??"—"),p=c&&d.endsWith(c)?d.slice(0,-c.length).trimEnd():d,h=c&&!d.endsWith(c)?`${d} ${c}`:d;return{value:p,unit:c,text:h,numeric:l}}function Ue(e,t,n){let i=Re(e,t,n.attribute,n.precision,n.fixed_precision);return n.numeric_only&&!i.numeric?"—":i.text}function Fe(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let a=String(t);return oo.test(a)?{text:Re(e,a).text,entity:a}:{text:a}}let i=t.entity||n;return{text:t.text==null?Re(e,i).text:String(t.text),entity:i}}var so=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),lo={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Dt(e){let t=e.entity?.split(".")[0],n=lo[t]||(so.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function co(e,t=!1,n="°C"){let i=e?.attributes||{};return t&&!qi(e)?null:t?qn(e,i.temperature,i.min_temp,i.max_temp,i.target_temp_step??(n==="°F"?1:.5)):qn(e,e?.state,i.min,i.max,i.step)}function uo(e){let t=e?.attributes||{};return qn(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function qn(e,t,n,i,r){let[a,s,o,l]=[t,n,i,r].map(R);if([a,s,o,l].includes(null)||l<=0||s>o||["unavailable","unknown"].includes(e?.state))return null;let c=d=>Math.min(o,Math.max(s,Number((a+d*l).toFixed(10))));return{value:a,down:c(-1),up:c(1)}}function qi(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function wt(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function at(e,t){e.setAttribute("aria-label",t),e.title=t}function Wn(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Be(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Wt(e,t,n){let i=t.entity,r=i?.split(".")[0],a=Dt(t),s=[],o,l,c,d,p,h=()=>ye(o,n,i,{action:"more-info"}),m=(f,b={})=>ye(o,n,i,{action:"perform-action",perform_action:`${r}.${f}`,target:{entity_id:i},data:b}),y=f=>{o=f,l=o.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let b of s)b();e.hidden=![...e.children].some(b=>!b.hidden)};function g(f,b,w,A,M,L){let S=Wn(e);return S.append(pe(f)),S.addEventListener("click",A),s.push(()=>{at(S,wt(o,b,w)),S.hidden=L?!L():!1,S.disabled=c||(M?!M():!1)}),S}if(a==="toggle"){let f=Wn(e,"switch");f.setAttribute("role","switch"),f.addEventListener("click",()=>ye(o,n,i,{action:"toggle"})),s.push(()=>{at(f,l?.attributes?.friendly_name||t.name||i),f.setAttribute("aria-checked",String(l?.state==="on")),f.disabled=c})}else if(["number","climate","humidity"].includes(a)){let M=function(C){if(d||!p||p[C]===p.value)return;d={before:p.value,timer:setTimeout(()=>{d=void 0,y(o)},5e3)};let u=p[C];y(o),m(`set_${w}`,{[w]:u})},f=a==="climate",b=a==="humidity",w=f?"temperature":b?"humidity":"value",A=()=>b?"%":f?o.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;s.push(()=>{p=b?uo(l):co(l,f,A()),d&&d.before!==p?.value&&(clearTimeout(d.timer),d=void 0)});let L=()=>b?l?.attributes?.humidity!=null:!f||qi(l);g("mdi:minus","Diminuer","Decrease",()=>M("down"),()=>p&&p.down!==p.value&&!d,L);let S=Wn(e);S.addEventListener("click",h),s.push(()=>{S.hidden=!L();let C=p?.value;S.textContent=C==null?"—":`${new Intl.NumberFormat(o.locale?.language||o.language,{maximumFractionDigits:10}).format(C)}${A()?` ${A()}`:""}`,at(S,`${wt(o,"Détails","Details")} · ${S.textContent}`)}),g("mdi:plus","Augmenter","Increase",()=>M("up"),()=>p&&p.up!==p.value&&!d,L)}else if(a==="cover"){let b=function(w){if(l?.attributes?.assumed_state)return!0;let A=R(l?.attributes?.current_position);return w?l?.state!=="opening"&&(A===null?l?.state!=="open":A<100):l?.state!=="closing"&&(A===null?l?.state!=="closed":A>0)},f=w=>Be(l,w);g("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>b(!0),()=>f(1)),g("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>f(8)),g("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>b(!1),()=>f(2))}else if(a==="media"){let f=()=>l?.state==="playing",b=()=>["off","standby"].includes(l?.state),w=t.hide||{},A=()=>b()?"turn_on":"turn_off";g("mdi:power","Marche / arrêt","Power",()=>m(A()),null,()=>!w.power_button&&Be(l,b()?128:256)),g("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!b(),()=>!w.previous_button&&Be(l,16)),g("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!b(),()=>!w.next_button&&Be(l,32));let M=()=>f()?Be(l,1)?"media_pause":"media_stop":"media_play",L=g("mdi:play","Lecture","Play",()=>m(M()),()=>!b(),()=>!w.play_pause_button&&Be(l,f()?4097:16384));s.push(()=>{let N=M(),x={media_pause:"pause",media_stop:"stop",media_play:"play"}[N];L.firstChild.icon=`mdi:${x}`;let T=N==="media_stop"?wt(o,"Arrêter","Stop"):f()?"Pause":wt(o,"Lecture","Play");at(L,T)});let S=g("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!b(),()=>!w.volume_button&&Be(l,8));s.push(()=>{let N=l?.attributes?.is_volume_muted===!0;S.firstChild.icon=N?"mdi:volume-off":"mdi:volume-high",S.setAttribute("aria-pressed",String(N)),N&&at(S,wt(o,"Rétablir le son","Unmute"))});let C=()=>!w.volume_button&&Be(l,1024)&&!Be(l,4);g("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!b(),C),g("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!b(),C);let u=document.createElement("input");u.type="range",u.min="0",u.max="100",u.step="1",e.append(u),u.addEventListener("change",()=>{m("volume_set",{volume_level:Number(u.value)/100})===!1&&(u.value=String(Math.round((R(l?.attributes.volume_level)??0)*100)))}),s.push(()=>{let N=R(l?.attributes?.volume_level);u.hidden=w.volume_button===!0||!Be(l,4),u.disabled=c||b()||N===null,u.matches(":active")||(u.value=String(Math.round((N??0)*100))),at(u,"Volume"),u.setAttribute("aria-valuetext",`${u.value} %`)})}else if(a==="select"){let f=He(n);e.append(f.el),s.push(()=>f.update(o,i,t.name,c,{...t,show_state:!0}))}return{update:y,dispose(){clearTimeout(d?.timer)}}}function Vi(e,t,n){let{entity:i,min:r,max:a,step:s=1,end_value:o,unit:l=""}=t,c=_("div","range",e),d=$(t.color,"");d&&c.style.setProperty("--range-accent",d);let p=_("output","range-value",c),h=_("input","range-input",c),m=_("span","range-error",c);m.hidden=!0,m.setAttribute("role","alert"),h.type="range",h.min=r,h.max=o==null?a:a+s,h.step=s;let y,g,f=!1,b;function w(L){let S=L==null?"—":L===o?o:[L,l].filter(C=>C!=="").join(" ");c.style.setProperty("--range-fill",(Number(h.value)-r)/(Number(h.max)-r)*100+"%"),W(p,S),h.setAttribute("aria-valuetext",S)}let A=()=>o!=null&&Number(h.value)>a?o:h.value;function M(L){y=L;let S=y.states?.[i],C=S?.state;if(g!==void 0&&C===g&&(clearTimeout(b),g=void 0),h.disabled=!S||["unknown","unavailable"].includes(C)||g!==void 0,h.setAttribute("aria-label",t.label||S?.attributes?.friendly_name||i),g!==void 0||f)return;let u=C!=null&&C!==""&&Number.isFinite(Number(C));h.value=o!=null&&C===o?h.max:u?Math.min(Number(C),a):r,w(o!=null&&C===o||u?C:null)}h.addEventListener("input",()=>{f=!0,m.hidden=!0,w(A())});for(let L of["blur","pointercancel"])h.addEventListener(L,()=>{f=!1,M(y)});return h.addEventListener("change",()=>{f=!1;let L=A();if(L===y.states[i]?.state){M(y);return}let S=i.split(".")[0];if(ye(y,n,i,{action:"perform-action",perform_action:S+".set_value",target:{entity_id:i},data:{value:S==="input_text"?L:Number(L)}},h)===!1){M(y);return}g=L,h.disabled=!0,b=setTimeout(()=>{g=void 0,W(m,(y.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),m.hidden=!1,M(y)},8e3)}),{update:M,dispose(){clearTimeout(b)}}}var qt=`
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
.secondary.multiline { white-space:pre-line; overflow-wrap:anywhere; }
.value { position:relative; display:inline-flex; gap:4px; align-items:baseline; font-size:var(--signature-compact-value-font-size,20px); font-weight:var(--signature-font-weight-medium,500); line-height:1.1; font-variant-numeric:tabular-nums; min-width:0; }
.value:not(.textual) { overflow:visible; }
.value .reading { min-width:0; overflow:hidden; text-overflow:ellipsis; }
.value.textual { font-size:var(--text-value-size,16px); font-weight:400; color:var(--secondary-text-color,#777); }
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
${rt}
input[type=range] { width:clamp(50px,15vw,80px); margin:0; accent-color:var(--accent); }
.mode-badge { position:absolute; display:grid; place-items:center; z-index:2; inset-inline-start:-4px; bottom:-4px; width:14px; height:14px; background:var(--surface); color:var(--primary-text-color); border:1px solid currentColor; border-radius:50%; font-size:9px; font-weight:700; line-height:1; pointer-events:auto; }
.mode-badge::after { content:''; position:absolute; inset:-15px; border-radius:50%; }

.icon { stroke-linejoin:round;paint-order:stroke fill }
.secondary-swatch { display:inline-block;width:18px;height:18px;border:2px solid #818181;border-radius:50%;margin-inline-end:8px;vertical-align:middle }
.subs-below .identity { flex-basis:100% }
.subs-below .subs,.subs-columns .subs { flex:1 0 100%;width:100%;margin-inline:0;justify-content:flex-start }
.subs-below .lane { width:100% }
.subs-columns .subs,.subs-columns .lane { display:grid;grid-template-columns:repeat(var(--sub-columns),minmax(0,1fr));gap:4px }
.subs-columns .lane { grid-column:1/-1 }
.subs-columns .sub { min-height:44px;padding-inline:2px }
.controls-stacked[data-control-kind=number]:has(.subs[hidden]) { display:grid;grid-template-columns:minmax(0,1fr);align-content:space-between;min-height:84px;padding:10px 10px 6px }
.controls-stacked[data-control-kind=number] .controls { display:grid;grid-template-columns:minmax(26px,1fr) max-content minmax(26px,1fr);width:100%;margin:0 }
.controls-stacked[data-control-kind=number] .control:nth-child(2) { font-size:clamp(14px,11cqi,var(--signature-compact-value-font-size,20px)) }
@container (max-width: 154px) { .controls-stacked[data-control-kind=number]:has(.subs[hidden]) { padding-inline:5px } }
@container (max-width: 360px) {
  .subs-responsive .identity { flex-basis:100% }
  .subs-responsive .subs { flex:1 0 100%;margin-inline:0;justify-content:flex-start }
}


.sub { border:1px solid var(--sub-border,transparent) }
.sub:has(.sub-detail),.select-face:has(.sub-detail) { flex-direction:column;gap:2px;white-space:normal }
.sub-detail { color:var(--secondary-text-color);font-size:var(--signature-caption-font-size,12px);line-height:1.15 }
.subs-columns .select-face,.subs-columns .selector-dropdown { width:100%;height:100% }
.presence-indicators { padding:0;gap:0 }
.presence-indicators .subs { gap:0 }
.presence-indicators .sub { position:relative;min-height:54px;padding-inline:4px;gap:8px }
.presence-indicators .sub+.sub::before { content:'';position:absolute;inset-inline-start:0;height:28px;border-inline-start:1px solid var(--divider-color) }
.presence-indicators .sub-icon { width:28px;height:28px;border-radius:50%;background:var(--command)!important }
.presence-indicators .sub-icon img { width:100%;height:100%;object-fit:cover }
.presence-indicators .sub-icon::after { content:'';position:absolute;inset-inline-end:0;bottom:0;width:9px;height:9px;border:1.5px solid var(--surface);border-radius:50%;background:currentColor }
.presence-indicators .caption { color:var(--secondary-text-color);font-size:var(--signature-secondary-font-size,13px) }
.has-range { display:grid;grid-template-columns:minmax(0,1fr) max-content;gap:8px;padding:9px }
.has-range .identity { grid-column:1;grid-row:1 }
.has-range .range { display:contents }
.has-range .range-value { grid-column:2;grid-row:1;font-size:16px;font-variant-numeric:tabular-nums }
.has-range .range-input,.has-range .range-error,.has-range .subs { grid-column:1/-1 }
.has-range .range-input { grid-row:2;height:36px;color:var(--range-accent,var(--accent));appearance:none;background:transparent;touch-action:pan-y }
.has-range .range-error { color:var(--error-color);font-size:var(--signature-caption-font-size,12px) }
.has-range .subs { display:flex;flex-direction:column;align-items:stretch;width:100%;margin:0 }
.has-range .lane:not([hidden]) { width:100% }
.has-range .lane:first-child:not([hidden]) { display:flex;justify-content:flex-end }
.has-range .range-input::-webkit-slider-runnable-track { height:6px;border-radius:6px;background:linear-gradient(to right,currentColor var(--range-fill),var(--divider-color) var(--range-fill)) }
.has-range .range-input::-webkit-slider-thumb { appearance:none;width:20px;height:20px;margin-top:-7px;border-radius:50%;background:var(--signature-switch-thumb-color,#fff);box-shadow:0 1px 5px #0003 }
.has-range .range-input::-moz-range-track { height:6px;border-radius:6px;background:var(--divider-color) }
.has-range .range-input::-moz-range-progress { height:6px;border-radius:6px;background:currentColor }
.has-range .range-input::-moz-range-thumb { width:20px;height:20px;border:0;border-radius:50%;background:var(--signature-switch-thumb-color,#fff);box-shadow:0 1px 5px #0003 }
`;var Ht=new WeakMap,Vt={action:"more-info"},Hi={action:"none"},po=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function mo(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let a={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:a||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&po.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function ho(e,t){let{fill:n,entity:i}=t;if(!n||n.enabled===!1||!["none","toggle"].includes(Dt(t)))return null;let r=e.states?.[i],a=R(r?.state),s=n.reference_entity&&e.states?.[n.reference_entity],o=R(n.reference_entity?s?.state:n.max);return n.reference_entity&&(r?.attributes?.unit_of_measurement??"")!==(s?.attributes?.unit_of_measurement??"")||a===null||o===null||o<=0?null:Math.min(100,Math.max(0,a/o*100))}function fo(e,t,n){if(!n||!t.includes("**")){W(e,t);return}if(e.dataset.boldText===t&&e.querySelector("strong"))return;e.dataset.boldText=t;let i=t.split(/(\*\*[^*]+\*\*)/g);e.replaceChildren(...i.map(r=>{if(!r.startsWith("**")||!r.endsWith("**"))return document.createTextNode(r);let a=_("strong");return a.textContent=r.slice(2,-2),a}))}function go(e,t,n,i,r,a){let s=n.entity||r.entity;if(n.type==="select"){let y=He(i);return e.append(y.el),y.el.dataset.pinIndex=String(a+1),y.el.dataset.classes=n.css_class||"",Number.isFinite(n.width)&&(y.el.style.maxWidth=n.width+"px"),y.el.classList.toggle("flat",n.show_background===!1),n.subtitle&&W(_("span","sub-detail",y.face),n.subtitle),g=>{y.el.hidden=!ke(g,n.visibility,s),y.update(g,s,n.name,!1,n)}}let o=n.type==="mode_badge"&&r.show_icon!==!1,l=n.type==="switch",c=_("button",o?"mode-badge":l?"switch":"sub",o?t:e);c.dataset.classes=n.css_class||"",c.dataset.pinIndex=String(a+1),Number.isFinite(n.width)&&(c.style.width=n.width+"px");let d=!l&&!o&&n.show_icon!==!1&&(n.icon||n.image||n.illustration||n.show_icon===!0||!n.show_state&&!n.name)?_("span","sub-icon",c):null,p=l?null:_("span","caption",c),h=!l&&!o&&n.subtitle?_("span","sub-detail",c):null;h&&W(h,n.subtitle);let m;return c.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&c.setAttribute("role","switch"),y=>{if(c.hidden=!ke(y,n.visibility,s),c.hidden)return;let g=y.states?.[s],f=n.name??(n.show_name||o?g?.attributes?.friendly_name:"");o&&!n.name&&(f=g?.state==="on"?"Auto":g?.state==="off"?(y.language||"").startsWith("fr")?"Manuel":"Manual":"—");let b=n.show_state??(!d&&!f&&!l),w=[n.show_name===!1?"":f,b?Ue(y,s,n):""].filter(Boolean).join(" "),A=String(w||f||g?.attributes?.friendly_name||s||"—"),M=R(n.opacity);if(c.style.opacity=M===null?"":String(Math.max(0,Math.min(1,M))),l&&n.color&&c.style.setProperty("--switch-accent",$(n.color,"var(--accent)")),!l&&!o&&n.color&&(c.style.color=$(n.color,"")),!o&&!l&&n.show_background!==!1&&n.background&&(c.style.backgroundColor=$(n.background,"")),c.style.setProperty("--sub-border",$(n.border_color,"transparent")),c.setAttribute("aria-label",[A,n.subtitle].filter(Boolean).join(" · ")),c.title=A,p&&W(p,o?A.charAt(0):w),l&&c.setAttribute("aria-checked",String(g?.state==="on"||g?.state==="locked")),d){let S=[n.image,n.illustration,y.themes?.darkMode,n.icon||g?.attributes?.icon,g?.attributes?.entity_picture,!!g];(!m||S.some((C,u)=>C!==m[u]))&&(d.replaceChildren(je(y,s,n)),m=S),d.firstChild?.localName==="ha-state-icon"&&(d.firstChild.hass=y,d.firstChild.stateObj=g),(n.color||n.icon_color||n.color_thresholds)&&(Ae(d,{...n,show_background:!1},y,s),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(c.style.backgroundColor=`color-mix(in srgb, ${d.style.color} 16%, var(--surface))`))}o&&n.background&&(c.style.backgroundColor=$(n.background,"")),o&&n.color&&(c.style.color=$(n.color,""));let L=l||o?{action:"toggle"}:s?Vt:Hi;ee(c,y,i,s,{...n,tap_action:n.tap_action??L})}}function bo(e,t){let n=_("style");n.textContent=qt;let i=_("ha-card");i.classList.toggle("commands-only",t.commands_only===!0),i.classList.toggle("presence-indicators",t.presence_indicators===!0),i.classList.toggle("controls-stacked",t.control_layout==="stacked"),i.classList.toggle("subs-below",t.sub_button_layout==="below"),i.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(i.classList.add("subs-columns"),i.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&i.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(n,i);let r=_("div","gauge",i),a=_("button","main",i),s=_("div","identity",i),o=_("span","icon-box",s),l=_(t.icon_actions?"button":"span","icon",o),c=_("span","words",s),d=_("span","name",c),p=_("button","secondary",c),h=t.value_style==="button"&&!!t.entity,m=_(t.entity?"button":"span","value",i),y=_("span","reading",m),g=_("span","unit",m),f=_("div","subs",i),b=_("div","controls",i);t.sub_buttons_position==="end"&&i.append(f);let w=t.range&&Vi(i,t.range,e.host);i.classList.toggle("has-range",!!w);let A=Wt(b,t,e.host),M=(t.sub_buttons??[]).filter(Boolean),L=new Map;function S(E){if(!E)return f;if(!L.has(E)){let z=_("div","lane",f);z.dataset.group=E,L.set(E,z)}return L.get(E)}let C=M.map((E,z)=>go(S(E.group_name),o,E,e.host,t,z)),u=se(t),N,x,T={root:e,config:t,card:i,update:k,dispose(){A.dispose(),w?.dispose()}};function k(E){let z=t.entity,F=E.states?.[z],V=Dt(t),ne=t.compact_mode==="value",X=t.name??F?.attributes?.friendly_name??z??"—",Y=!!z||[t.tap_action,t.hold_action,t.double_tap_action].some(Boolean),G=t.tap_action??(z?Vt:Hi);a.hidden=!Y||t.presence_indicators===!0,a.setAttribute("aria-label",String(X)),ee(a,E,e.host,z,{...t,tap_action:G}),i.style.setProperty("--accent",$(t.color)),i.dataset.controlKind=V,i.classList.toggle("no-hover",t.hover===!1),i.classList.toggle("tinted",String(t.color_background).toLowerCase()==="true"),i.style.borderColor=$(t.border_color,"");let ie=R(t.flat_button_padding);ie!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,ie))}px`);let ve=ho(E,t);r.hidden=ve===null,ve!==null&&i.style.setProperty("--fill",`${ve}%`),d.hidden=t.show_name===!1,d.classList.toggle("two-lines",t.name_lines===2||!ne),W(d,String(X));let J=Re(E,z,t.attribute,t.precision);if(t.state!=null){let B=String(t.state),U=B.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);J={text:B,value:U?U[1].trim():B,unit:U?.[2]||"",numeric:R(B)!==null||!!U}}m.hidden=!ne||t.show_state===!1||["number","climate","humidity"].includes(V)||!z&&t.state==null,m.classList.toggle("button",h),m.classList.toggle("flat",t.value_background===!1),m.classList.toggle("textual",!J.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(J.value)),z&&(ee(m,E,e.host,z,{tap_action:Vt}),m.setAttribute("aria-label",`${X} · ${J.text}`)),W(y,J.value),W(g,J.unit),g.hidden=!J.unit;let re=Fe(E,t.secondary,z);t.secondary==null&&!ne&&t.show_state!==!1&&(z||t.state!=null)&&(re.text=V==="media"&&F?.attributes?.media_title?[F.attributes.media_title,F.attributes.media_artist].filter(Boolean).join(" · "):J.text),p.hidden=!re.text,p.classList.toggle("multiline",t.multiline===!0||ne&&t.secondary!=null&&t.multiline!==!1),p.classList.toggle("action",!!re.entity),p.tabIndex=re.entity?0:-1,re.entity&&ee(p,E,e.host,re.entity,{tap_action:Vt}),fo(p,re.text,t.secondary_bold);let Ce=F?.attributes?.[t.secondary_swatch_attribute];if(t.secondary_swatch_attribute&&re.text&&!["unknown","unavailable"].includes(F?.state)&&F?.attributes?.[t.secondary_swatch_empty_attribute]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(Ce)&&!(Ce.length===9&&Ce.endsWith("00"))){let B=_("span","secondary-swatch");B.style.backgroundColor=Ce.slice(0,7),p.querySelector(".secondary-swatch")?.remove(),p.prepend(B)}else p.querySelector(".secondary-swatch")?.remove();s.hidden=!!t.commands_only||t.presence_indicators===!0,t.icon_actions&&(l.setAttribute("aria-label",t.icon_actions.label||X),ee(l,E,e.host,z,t.icon_actions));let we=[!!F,F?.attributes?.entity_picture,F?.attributes?.icon,E.themes?.darkMode];(!N||we.some((B,U)=>B!==N[U]))&&(l.replaceChildren(je(E,z,t)),N=we),l.firstChild?.localName==="ha-state-icon"&&(l.firstChild.hass=E,l.firstChild.stateObj=F);let I=t.icon_rgb&&Ft(F),D=I?"rgb("+I.join(", ")+")":void 0;Ae(l,D?{...t,color:D,icon_color:D}:mo(t,F,V),E,z),l.style.stroke=t.icon_rgb_outline&&I&&Oi(I)?"var(--primary-text-color)":"",l.style.strokeWidth=l.style.stroke?"1.5px":"",l.hidden=t.show_icon===!1,x?.remove(),x=le(E,t,u),x?(o.append(x),o.style.minWidth=l.hidden?"16px":""):o.style.minWidth="",o.hidden=l.hidden&&!x;for(let B of C)B(E);for(let B of L.values())B.hidden=![...B.children].some(U=>!U.hidden);f.hidden=![...f.children].some(B=>!B.hidden),w?.update(E),A.update(E),ge(i,E,t,u),t.commands_only&&Ze(T,!f.hidden||e.host.editMode||e.host.preview)}return T}function Ut(e,t,n){let i=Ht.get(e);if(!i||i.config!==t||i.card.parentNode!==e){let r=i?.ownsHidden;i?.dispose(),i=bo(e,t),i.ownsHidden=r,Ht.set(e,i),r&&!t.commands_only&&Ze(i,!0)}i.update(n)}function Kt(e){let t=Ht.get(e);t&&Ze(t,!0),t?.dispose(),Ht.delete(e)}var yo=`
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
.art-centered .art { grid-row:1/-1;align-self:center }
.square.card-action-only .body :is(.value,.secondary) { pointer-events:none }
.square[data-progress] { overflow:hidden }
.square[data-progress]::after { content:'';position:absolute;inset:auto auto 0 0;width:var(--progress);height:4px;background:var(--dp-accent);pointer-events:none }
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
.auto { min-height:0; height:100% }
.auto .body { position:relative; inset:auto; padding:9px; grid-template-rows:36px auto auto }
.auto.no-icon .body { padding-inline:11px }
.auto .body:has(.secondary[hidden]):has(.buttons[hidden]) { grid-template-rows:36px auto }
[hidden] { display:none!important }
`,Ui=new WeakMap;function me(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function xo(e){let t=Ui.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=yo;let i=me("ha-card","square"),r=me("button","surface"),a=me("div","body"),s=me("span","main-icon"),o=me("div","title"),l=me("button","value"),c=me("span","number"),d=me("span","unit");l.append(c,d);let p=me("button","secondary"),h=me("span","art");h.setAttribute("aria-hidden","true");let m=me("div","footer"),y=me("div","buttons"),g=me("span","alert");m.append(p,y),a.append(s,o,l,h,m),i.append(r,a,g),e.replaceChildren(n,i);let f={card:i,body:a,surface:r,icon:s,title:o,value:l,number:c,unit:d,secondary:p,art:h,buttons:y,alert:g,subViews:new Map};return Ui.set(e,f),f}function $t(e,t){let n=t==null?"":String(t);e.textContent!==n&&(e.textContent=n)}function vo(e,t,n){if(e._signatureText===t&&e._signatureBold===n)return;e._signatureText=t,e._signatureBold=n;let r=(n?String(t).split(/(\*\*[^*\n]+\*\*)/g):[String(t)]).map((a,s)=>{if(s%2===0)return document.createTextNode(a);let o=document.createElement("strong");return o.textContent=a.slice(2,-2),o});e.replaceChildren(...r)}function Vn(e,t,n,i){let r=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,t.states?.[n]?.attributes?.entity_picture,t.states?.[n]?.attributes?.icon,!!t.states?.[n]]);e._signatureArt!==r&&(e.replaceChildren(je(t,n,i)),e._signatureArt=r);let a=e.firstElementChild;return a?.localName==="ha-state-icon"&&(a.hass=t,a.stateObj=t.states?.[n]),a}function wo(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function _o(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function ko(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function So(e,t,n,i){let{buttons:r,card:a,subViews:s}=e,o=wo(n),l=o.filter(m=>ke(i,m.visibility,m.entity)),c=new Set(l.map(m=>m.index));for(let[m,y]of s)c.has(m)||(y.element.remove(),s.delete(m));let d=null;for(let m of l){let y=s.get(m.index);if(!y){let N=me("button","sub"),x=me("span","sub-icon"),T=me("span","sub-label"),k=me("span","sub-alert");N.append(x,T,k),y={element:N,icon:x,label:T,badge:k},s.set(m.index,y)}let{element:g,icon:f,label:b,badge:w}=y;g.dataset.position=String(m.index+1),g.dataset.pinIndex=String(m.index+1),(g.previousElementSibling!==d||g.parentNode!==r)&&r.insertBefore(g,d?d.nextElementSibling:r.firstElementChild),d=g;let A=i.states?.[m.entity],M=m.type==="switch",L=m.name??A?.attributes?.friendly_name??m.entity??"",S=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&S.push(L),(m.show_state||m.attribute)&&S.push(Ue(i,m.entity,m));let C=S.join(" · ");$t(b,C),b.hidden=!C||M,g.setAttribute("aria-label",[L,...S.filter(N=>N!==L)].filter(Boolean).join(" · ")),g.title=g.getAttribute("aria-label"),g.classList.toggle("switch",M),M?(g.setAttribute("role","switch"),g.setAttribute("aria-checked",["on","locked","open"].includes(A?.state)?"true":"false")):(g.removeAttribute("role"),g.removeAttribute("aria-checked")),f.hidden=m.show_icon===!1||M,f.hidden||Vn(f,i,m.entity,{icon:m.icon}),Ae(g,{...m,color:m.color??n.color},i,m.entity);let u=le(i,n,m.entity?[m.entity]:[]);w.replaceChildren(...u?[u]:[]),ee(g,i,t.host,m.entity,ko(m))}r.toggleAttribute("hidden",l.length===0);let p=n.controls==="measure",h=_o(n,o);r.classList.toggle("measure",p),r.classList.toggle("corner",h),a.classList.toggle("has-buttons",l.length>0),a.classList.toggle("has-corner",h&&l.length>0)}var Ki={tap_action:{action:"more-info"}};function $i(e,t,n){let i=xo(e),{card:r,surface:a,icon:s,title:o,value:l,number:c,unit:d,secondary:p,art:h,alert:m}=i,y=t.entity,g=n.states?.[y],f=t.name??g?.attributes?.friendly_name??y??"",b=Fe(n,t.secondary,y),w=b.text.trim()!=="",A=t.state==null?Re(n,y,t.attribute,t.precision):{value:String(t.state),unit:"",text:String(t.state)},M=A.unit,L=t.illustration||t.image,S=!1;if(L){let E=Vn(h,n,y,t);S=!!E&&(E.localName==="img"||!!E.querySelector("img"))}h.toggleAttribute("hidden",!S),s.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!L),s.hidden||(Vn(s,n,y,{icon:t.icon}),Ae(s,t,n,y)),r.classList.toggle("no-icon",s.hidden),r.classList.toggle("illustrated",S),r.classList.toggle("art-centered",S&&t.art_align==="center"),r.classList.toggle("card-action-only",t.card_only_action===!0);let C=R(t.progress_max);r.toggleAttribute("data-progress",C>0),C>0?r.style.setProperty("--progress",Math.max(0,Math.min(100,(R(g?.state)??0)*100/C))+"%"):r.style.removeProperty("--progress"),r.classList.toggle("auto",t.auto_height===!0),r.classList.toggle("no-hover",t.hover===!1),r.classList.toggle("multiline",t.multiline===!0),r.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),r.classList.toggle("center-value",t.center_value_without_secondary===!0&&!w&&!t.auto_height&&!S&&t.controls!=="measure"),r.style.setProperty("--dp-accent",$(t.color));let u=$(t.border_color,"");r.style.boxShadow=u?"inset 0 0 0 2px "+u:"",$t(o,f),o.toggleAttribute("hidden",t.show_name===!1),o.title!==f&&(o.title=f),$t(c,A.value),$t(d,M),l.toggleAttribute("hidden",t.show_state===!1||A.value==="");let N=[A.value,M].filter(Boolean).join(" ");l.title!==N&&(l.title=N);let x=[f,N].filter(Boolean).join(" · ");l.ariaLabel!==x&&(l.ariaLabel=x),l.disabled=t.card_only_action===!0,ee(l,n,e.host,y,Ki),p.toggleAttribute("hidden",!w),vo(p,b.text,t.secondary_bold===!0),p.title!==b.text&&(p.title=b.text),p.toggleAttribute("disabled",!b.entity||t.card_only_action===!0),p.style.pointerEvents=b.entity?"":"none",b.entity&&ee(p,n,e.host,b.entity,Ki),a.ariaLabel!==f&&(a.ariaLabel=f),ee(a,n,e.host,y,t),So(i,e,t,n);let T=se(t),k=le(n,t,T);m.classList.toggle("on-icon",!s.hidden),m.replaceChildren(...k?[k]:[]),ge(r,n,t,T)}function Jt(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,r=Date.parse(n.media_position_updated_at),a=e.state==="playing"&&Number.isFinite(r),s=Math.min(i??1/0,n.media_position+(a?Math.max(0,t-r)/1e3:0));return{position:Math.floor(s),duration:i===null?null:Math.floor(i),ticking:a&&(i===null||s<i)}}function De(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var _t=new WeakMap,Le={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},Gt=new Set(["off","standby"]),Xi=new Set(["switch","light","input_boolean","fan","remote"]),Ji={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},Ao=`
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
.command[aria-pressed=true],.command[data-mode=play_pause],.step {background:color-mix(in srgb,var(--primary-text-color) 7%,transparent)}
.carousel .activity.media {
  --media-gutter:8px;--play-pause-inset:4px;padding-inline:var(--media-gutter);gap:8px;
}
.carousel .activity.media:has(>.command[data-mode=play_pause]:not([hidden])) {
  padding-inline-end:calc(var(--media-gutter) - var(--play-pause-inset));
}
.carousel .activity.media .main {--art-size:34px;gap:8px}
.activity.media .art [data-artwork=image] {border-radius:8px}
.carousel .command[data-mode=play_pause] {position:relative;isolation:isolate;background:none}
.carousel .command[data-mode=play_pause]::before {
  content:"";position:absolute;inset:var(--play-pause-inset,4px);z-index:-1;border-radius:10px;
  background:color-mix(in srgb,var(--primary-text-color) 7%,transparent);
}
.volume {display:flex;align-items:center;gap:3px;flex:0 1 92px;min-width:74px}
.volume input {flex:1;min-width:44px;width:0;height:44px;margin:0;accent-color:var(--primary-color)}
.volume output {min-width:26px;text-align:end;font-size:11px;font-variant-numeric:tabular-nums}
.step {--mdc-icon-size:20px}
:host(:dir(rtl)) .step ha-icon {transform:scaleX(-1)}
@media(pointer:coarse){.step {display:none}}
`;function Zt(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function Ke(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function Co(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(Xi.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&Ke(t,Le.volume)?"volume":["tv","projector"].includes(i)&&Ke(t,Le.turn_on|Le.turn_off)?"power":Ke(t,Le.play|Le.pause)?"play_pause":Ke(t,Le.volume)?"volume":Ke(t,Le.turn_on|Le.turn_off)?"power":"none"}function Yi(e,t,n){if(!Zt(t))return;let i=e.entity.split(".")[0],r=Gt.has(t.state);if(n==="power"){let a=r?"turn_on":"turn_off";if(Xi.has(i)||i==="media_player"&&Ke(t,Le[a]))return i+"."+a}if(i==="media_player"){if(n==="volume"&&Ke(t,Le.volume))return"media_player.volume_set";if(n==="play_pause"){let a=t.state==="playing"||t.state==="buffering";if(Ke(t,a?Le.pause:Le.play))return a?"media_player.media_pause":"media_player.media_play"}}}function Qi(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!Zt(t)||Gt.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:Jt(t)}function zo(e,t,n,i,r=Qi(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Fe(e,t.secondary,t.entity).text;if(!Zt(n))return Me(e,t.entity);let a=n.attributes;return i==="volume"&&a.source?a.source:t.entity.startsWith("media_player.")&&!Gt.has(n.state)&&a.media_title?r?a.media_title+" · "+De(r.position):a.media_title:Me(e,t.entity)}function er(e){let{hass:t,item:n,entity:i,mode:r}=e.current,a=Qi(n,i,r);e.ticking=!!a?.ticking;let s=zo(t,n,i,r,null),o=a?" · "+De(a.position):"";if(e.detail.classList.toggle("with-clock",!!a),e.clock.hidden=!a,a){let c=Math.max(a.position,a.duration??35999),d=" · "+De(c);e.clock.dataset.reserve!==d&&(e.clock.dataset.reserve=d)}W(e.detailLabel,s),W(e.clockValue,o);let l=[e.name.textContent,s+o].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}function tr(e){let t=!document.hidden&&Array.from(e.rows.values()).some(n=>n.ticking);t&&!e.clock?e.clock=setInterval(e.tick,1e3):!t&&e.clock&&(clearInterval(e.clock),e.clock=void 0)}var Hn=e=>e==null||e==="none"||e.action==="none";function Gi(e,t){let{current:n,host:i}=e,r=Yi(n.item,n.entity,n.mode);if(!r)return;let a={action:"perform-action",perform_action:r,target:{entity_id:n.item.entity}};r.endsWith(".volume_set")&&(a.data={volume_level:t/100}),ye(n.hass,i,n.item.entity,a,t==null?e.command:e.input)}function Eo(e){let t=_("article","activity"),n=_("button","main"),i=_("span","art"),r=_("span","copy"),a=_("span","name"),s=_("span","detail"),o=_("span","detail-label",s),l=_("span","detail-clock",s),c=_("span","clock-value",l);r.append(a,s),n.append(i,r);let d=_("button","command"),p=pe("mdi:power");d.append(p);let h=_("label","volume"),m=_("input","level"),y=_("output","percentage");m.type="range",m.min=0,m.max=100,m.step=1,y.setAttribute("aria-hidden","true"),h.append(m,y),t.append(n,d,h);let g={el:t,host:e,main:n,art:i,name:a,detail:s,detailLabel:o,clock:l,clockValue:c,command:d,glyph:p,volume:h,input:m,output:y};d.addEventListener("click",()=>Gi(g)),m.addEventListener("pointerdown",()=>{clearTimeout(g.reconcile),g.dragging=!0});for(let f of["pointerup","pointercancel","lostpointercapture","blur"])m.addEventListener(f,()=>{g.dragging=!1});return m.addEventListener("input",()=>{y.textContent=m.value+" %"}),m.addEventListener("change",()=>{Gi(g,Number(m.value)),clearTimeout(g.reconcile),g.reconcile=setTimeout(()=>{!g.dragging&&g.el.isConnected&&g.serverLevel!=null&&(m.value=String(g.serverLevel),y.textContent=g.serverLevel+" %")},2e3)}),g}function Mo(e,t,n,i,r){let a=e.current?.hass,s=e.policyParent!==n||e.policyItem!==t;if(!s&&a&&a.connection===i.connection&&a.locale===i.locale&&a.themes===i.themes&&a.entities===i.entities&&a.config===i.config&&a.localize===i.localize&&a.language===i.language&&e.ids.every(m=>a.states?.[m]===i.states?.[m])&&e.alertSensors.every(m=>a.states?.[m]===i.states?.[m]))return;let o=i.states?.[t.entity],l=Co(t,o);e.current={hass:i,item:t,entity:o,mode:l};let c=t.name??o?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,er(e),e.main.disabled=t.tap_action!=null&&Hn(t.tap_action)&&Hn(t.hold_action)&&Hn(t.double_tap_action),ee(e.main,i,e.host,t.entity,t);let d=JSON.stringify([t.entity,t.illustration||t.image,t.icon,o?.attributes?.entity_picture,o?.attributes?.icon,i.themes?.darkMode,!!o]);if(e.artKey!==d){let m=je(i,t.entity,t);e.artwork?e.artwork.replaceWith(m):e.art.append(m),e.artwork=m,e.artKey=d}else e.artwork.localName==="ha-state-icon"&&(e.artwork.hass=i,e.artwork.stateObj=o);s&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:vt(n.alert_manager,t.alert_manager)},e.alertSensors=Bt(e.policy),e.ids=se(t));let p=e.alertSensors.map(m=>i.states?.[m]);if(s||e.lang!==r||p.some((m,y)=>e.sources[y]!==m)){let m=le(i,e.policy,e.ids);e.badge?.remove(),m&&e.art.append(m),e.badge=m,e.sources=p,e.lang=r,ge(e.el,i,e.policy,e.ids)}let h=Yi(t,o,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let m=["playing","buffering"].includes(o?.state),y=Zt(o)&&!Gt.has(o.state);e.glyph.icon=l==="power"?"mdi:power":m?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!h;let g=l==="power"?r[y?5:4]:r[m?7:6];e.command.title=g+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(y)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let m=o?.attributes?.volume_level,y=typeof m=="number"&&Number.isFinite(m),g=y?Math.round(Math.max(0,Math.min(1,m))*100):null;e.input.disabled=!h||!y,e.input.setAttribute("aria-label",r[8]+" · "+c);let f=g!==e.serverLevel;e.serverLevel=g,!e.dragging&&f&&(e.input.value=String(g??0),e.output.textContent=y?g+" %":"—")}}function Un(e){let{rail:t,prev:n,next:i}=e,r=t.scrollWidth>e.frame.clientWidth+1,a=Math.abs(t.scrollLeft);n.hidden=!r||a<=1,i.hidden=!r||a>=t.scrollWidth-t.clientWidth-1}function Zi(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",r=n.getBoundingClientRect(),a=Array.from(n.children,o=>{let l=o.getBoundingClientRect();return i?r.right-l.right:l.left-r.left}),s=t>0?a.find(o=>o>1):a.findLast(o=>o<-1);n.scrollBy({left:(s??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Lo(e){let t=document.createElement("style");t.textContent=Ao;let n=_("div","carousel"),i=_("div","rail");i.tabIndex=0,i.setAttribute("role","region");let r=_("button","step"),a=_("button","step"),s=_("div","empty");r.append(pe("mdi:chevron-left")),a.append(pe("mdi:chevron-right")),r.hidden=a.hidden=!0,n.append(r,i,a,s),e.replaceChildren(t,n);let o={root:e,frame:n,rail:i,prev:r,next:a,empty:s,rows:new Map,subscriptions:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),o.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",o.onTab,!0),r.addEventListener("click",()=>Zi(o,-1)),a.addEventListener("click",()=>Zi(o,1)),i.addEventListener("scroll",()=>Un(o),{passive:!0}),o.tick=()=>{if(!document.hidden)for(let l of o.rows.values())l.ticking&&er(l);tr(o)},document.addEventListener("visibilitychange",o.tick),o.observer=new ResizeObserver(()=>{o.navigationFrame=requestAnimationFrame(()=>Un(o))}),o.observer.observe(i),_t.set(e,o),o}function nr(e){for(let t of e.subscriptions.values())t.disposed=!0,t.stop?.();e.subscriptions.clear()}function No(e,t,n){if(e.config===t&&e.connection===n.connection)return;e.connection!==n.connection&&nr(e);let i=new Map;e.itemRules=new WeakMap,e.config=t,e.connection=n.connection;function r(){e.refreshPending||(e.refreshPending=!0,queueMicrotask(()=>{e.refreshPending=!1,_t.get(e.root)===e&&Kn(e.root,e.config,e.hass)}))}function a(s,o,l){if(!s||s.enabled===!1)return;let c=s.condition==="screen"&&typeof s.media_query=="string",d=nt(s)&&n.connection?.subscribeMessage;if(!c&&!d){Array.isArray(s.conditions)&&s.conditions.forEach(g=>a(g,o,l));return}let p=c?s:it(s,o.entity),h=JSON.stringify(p),m=i.get(h)??e.subscriptions.get(h),y=m??{};if(i.set(h,y),l.set(s,y),!m)if(c){let g=matchMedia(s.media_query);g.addEventListener("change",r),y.stop=()=>g.removeEventListener("change",r)}else n.connection.subscribeMessage(g=>{if(y.disposed)return;let f=typeof g.result=="boolean"?g.result:void 0;y.result!==f&&(y.result=f,r())},{type:"subscribe_condition",condition:p}).then(g=>{if(y.disposed)return g();y.stop=g}).catch(()=>{})}for(let s of t.items??[])if(Array.isArray(s?.visibility)){let o=new Map;e.itemRules.set(s,o),s.visibility.forEach(l=>a(l,s,o))}for(let[s,o]of e.subscriptions)i.has(s)||(o.disposed=!0,o.stop?.());e.subscriptions=i}function ir(e){let t=_t.get(e);if(t){_t.delete(e),nr(t),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0),document.removeEventListener("visibilitychange",t.tick),clearInterval(t.clock);for(let n of t.rows.values())clearTimeout(n.reconcile);Ze(t,!0)}}function Kn(e,t,n){let i=_t.get(e)??Lo(e);i.hass=n,No(i,t,n);let r=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],a=Ji[r]??Ji.en;i.prev.setAttribute("aria-label",a[2]),i.next.setAttribute("aria-label",a[3]),i.rail.setAttribute("aria-label",t.name??a[0]);let s=new Map;for(let[c,d]of(t.items??[]).entries())typeof d?.entity=="string"&&ke(n,d.visibility,d.entity,p=>i.itemRules.get(d)?.get(p)?.result)&&s.set(c,d);for(let[c,d]of i.rows)s.has(c)||(clearTimeout(d.reconcile),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let o=null;for(let[c,d]of s){let p=i.rows.get(c);p||(p=Eo(e.host),p.el.dataset.pinIndex=String(c+1),i.rows.set(c,p),i.observer.observe(p.el),i.rail.insertBefore(p.el,o?o.nextElementSibling:i.rail.firstElementChild)),Mo(p,d,t,n,a),o=p.el}i.rail.hidden=!s.size,i.empty.hidden=!!s.size,i.empty.textContent=a[1];let l=!s.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;Ze(i,!l),Un(i),tr(i)}var rr=new WeakMap,Xt=new WeakMap,To=6e4,Po=1024,jo=new Set(["tap_action","hold_action","double_tap_action","visibility","alert_manager","pin","reactions"]),Io=e=>typeof e=="string"&&/{[{%#]/.test(e);function ar(e){let t=fe(e)==="flow",n=[];function i(r,a,s){if(Io(r))n.push({path:a,template:r,entity:s});else if(r&&typeof r=="object"){let o=t&&a.at(-2)==="slots"?r.primary:null,l=typeof o=="string"&&o.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],c=r.entity||l||s;for(let[d,p]of Object.entries(r))d!=="entity"&&!jo.has(d)&&i(p,[...a,d],c)}}return i(e,[],e.entity),n}function Fo(e,t,n){let i=rr.get(e);i||rr.set(e,i=new Map);let r=JSON.stringify([t.template,t.entity||""]),a=i.get(r);if(!a){let s=Xt.get(e)?.get(r);Xt.get(e)?.delete(r),a={listeners:new Set,value:s?.expires>Date.now()?s.value:""},i.set(r,a);let o={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(o.variables={entity:t.entity,config:{entity:t.entity}}),a.subscription=Promise.resolve().then(()=>e.subscribeMessage(l=>{if(!a.listeners.size)return;a.received=!l.error;let c=l.error?"":l.result??"";if(c!==a.value){a.value=c;for(let d of a.listeners)d(c)}},o)).catch(()=>{})}return a.listeners.add(n),n(a.value),()=>{if(a.listeners.delete(n),!a.listeners.size){if(i.delete(r),a.received){let s=Xt.get(e);s||Xt.set(e,s=new Map),s.set(r,{value:a.value,expires:Date.now()+To}),s.size>Po&&s.delete(s.keys().next().value)}a.subscription.then(s=>s?.()).catch(()=>{})}}}function or(e,t,n,i){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),a=[];for(let s of t){let o=s.path.slice(0,-1).reduce((p,h)=>p[h],r),l=s.path.at(-1),c=[...new Set(Array.from(s.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),p=>p[1]||p[2]))],d=l==="secondary"&&c.length===1;o[l]=d?{text:"",entity:c[0]}:"",n?.subscribeMessage&&a.push(Fo(n,s,p=>{(d?o[l].text:o[l])!==p&&(o[l]=d?{text:p,entity:c[0]}:p,i())}))}return{config:r,dispose(){for(let s of a)s()}}}var sr=new WeakMap;function Yt(e,t,n,i=Date.now()){let r=[...new Set(t)].sort();if(!r.length||r.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let a;try{a=Se(i,n)}catch{return Promise.resolve(null)}let s=e.connection||e,o=sr.get(s);o||sr.set(s,o=new Map);let l=JSON.stringify([e.user?.id,n,a,r]),c=o.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;o.size>=128&&o.delete(o.keys().next().value);let d={at:i,pending:!0},p={type:"recorder/statistics_during_period",start_time:new Date(a).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:r,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>e.callWS(p)).then(h=>{let m=new Map;for(let y of r){let g=null;for(let f of Array.isArray(h?.[y])?h[y]:[]){let b=new Date(f.start).getTime();b>=a&&b<i&&Number.isFinite(f.change)&&(g=(g??0)+f.change)}m.set(y,g)}return m}).catch(()=>null).finally(()=>{d.pending=!1}),o.set(l,d),d.promise}function $n(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function ot(e){if(!e)return null;let t=$n(e.statistic_ids),n=$n(e.subtract_statistic_ids??[]),i=$n(e.part_statistic_ids??[]),r=e.operation??"sum",a=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(a)||a<=0||n.some(o=>t.includes(o))||!["sum","remaining_percentage"].includes(r)||(r==="remaining_percentage"?!i.length||i.some(o=>!t.includes(o)):i.length))return null;let s=[...new Set([...t,...n,...i])];return s.length>16?null:{total:t,subtract:n,part:i,operation:r,ids:s,factor:e.negate===!0?-a:a}}function Jn(e,t){if(!e||!t||e.ids.some(a=>!Number.isFinite(t.get(a))))return null;let n=a=>a.reduce((s,o)=>s+t.get(o),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let r=i*e.factor;return Number.isFinite(r)?r:null}var lr=`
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
${rt}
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

.title-detail { margin-inline-start:auto;white-space:nowrap;color:var(--secondary-text-color);font-size:var(--signature-caption-font-size,12px) }
ha-card.panel.muted { min-height:0;padding:0 0 9px;background:transparent!important;border:0;box-shadow:none }
.panel.muted.heading .body { grid-template-rows:auto auto;row-gap:8px }
.panel.muted.heading .name { font-size:var(--signature-name-font-size,14px) }
.panel.muted.heading .metric { display:flex;flex-direction:column;align-items:flex-start;gap:2px }
.panel.muted.heading .value { order:-1;min-height:0;color:var(--primary-text-color);white-space:nowrap }
.panel.muted.heading .number { font-size:var(--signature-value-unit-font-size,16px);font-weight:var(--signature-font-weight-semibold,600) }
.panel.muted.heading :is(.unit,.label) { color:var(--secondary-text-color);font-size:var(--signature-caption-font-size,12px) }
.panel.muted.heading .label { white-space:normal }

`;var kt=new WeakMap,Xe={action:"more-info"},We={action:"none"},Gn=e=>e===!0||e==="true",Bo=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),Qt=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function dr(e,t,n){if(t=String(t??""),!(e._value===t&&e._bold===n)){if(e._value=t,e._bold=n,!n){W(e,t);return}e.replaceChildren(...t.split(/\*\*(.+?)\*\*/g).map((i,r)=>{if(!(r%2))return document.createTextNode(i);let a=_("strong");return a.textContent=i,a}))}}function lt(e,t,n,i,r){let a=i?.tap_action??r;e.disabled=(!a||a.action==="none")&&!i?.hold_action&&!i?.double_tap_action,ee(e,t.hass,t.root.host,n,{...i,tap_action:a||We})}function St(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:ct(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function Ye(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var en={temperature_entity:"room-temperature",humidity_entity:"room-humidity"},Oo=Object.keys(en);function ct(e){return Oo.find(t=>Ye(e,en[t]))}function ur(e,t){return St(e).find(n=>Ye(n,en[t]))?.entity}function Ro(e,t){let n=St(e),i=n.filter(p=>ke(t,p.visibility,p.entity)),r=!!(e.illustration||e.image);function a(p){let h=en[p],m=i.find(g=>Ye(g,h)),y=m?.entity;return y&&m?.show_state!==!1?{...m,entity:y,label:"",cls:h}:null}let s=a("temperature_entity"),o=r?null:a("humidity_entity"),l=n.some(p=>Ye(p,"room-temperature")),d=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:r,metrics:d?[d]:[s,o].filter(Boolean),buttons:i.filter(p=>!ct(p))}}function Do(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,r=e.show_name!==!1&&(e.variant==="strip"||e.variant==="heading"&&!e.title||e.title&&e.title!==i);n.push({...e,label:r?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,r]of(Array.isArray(e.information)?e.information:[]).entries())if(r&&typeof r=="object"&&(r.enabled==null||Gn(r.enabled))&&ke(t,r.visibility,r.entity)&&n.push({...r,label:r.name,slot:i+2}),n.filter(a=>!a.primary).length===2)break;return n}function pr(e,t){let n=e.states[t.entity],i=n?.attributes||{},r=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,a=t.state??(r&&(i.media_title||i.app_name)||Me(e,t.entity)),s=[r&&(i.media_artist||i.media_series_title),i.source,Fe(e,t.secondary,t.entity).text],o=new Set([String(a).trim().toLowerCase()]),l=s.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||o.has(d)?!1:(o.add(d),!0)}).join(" · ");return{active:!!r,title:a,detail:l}}function Zn(e,t,n,i){let r=t.states[n],a=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,r?.attributes?.icon,r?.attributes?.entity_picture]);a!==e._artKey&&(e._artKey=a,e.replaceChildren(je(t,n,i))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=r)}function Wo(e){let t=_("style");t.textContent=lr;let n=_("ha-card"),i=_("button","surface",n),r=_("div","body",n),a=_("div","header",r),s=_("div","glyph",a),o=_("div","name",a),l=_("span","title-detail",a),c=_("div","metrics",r),d=_("button","detail",r),p=_("div","art",r),h=_("div","art-inner",p),m=_("button","art-trigger",p),y=_("div","badges",a),g=_("div","alert",r),f=_("div","footer",n),b=_("div","commands",f),w=_("div","native",f),A=_("div","progress",n),M=_("span","elapsed",A),L=_("progress","",A),S=_("span","total",A),C={root:e,card:n,surface:i,body:r,header:a,glyph:s,name:o,titleDetail:l,metrics:c,detail:d,artwork:p,artInner:h,artButton:m,badges:y,alert:g,footer:f,commands:b,native:w,progress:A,elapsed:M,bar:L,total:S,rows:new Map,subs:new Map};return e.replaceChildren(t,n),kt.set(e,C),C}function mr(e,t,n,i){let r=kt.get(e);(!r||r.card.parentNode!==e)&&(tn(e),r=Wo(e)),r.config=t,r.hass=n;let a=r.card;a.className=i,a.classList.toggle("multiline",!!t.multiline),a.classList.toggle("no-hover",t.hover===!1),a.style.setProperty("--accent",$(t.color));let s=$(t.border_color,"");a.style.boxShadow=s?"inset 0 0 0 2px "+s:"";let o="";Gn(t.color_background)&&(o="color-mix(in srgb,var(--accent) 16%,var(--surface))"),a.style.setProperty("--base-background",o||"var(--surface)"),a.style.backgroundColor="var(--base-background)";let l=se(t),c=le(n,t,l);return r.alert.replaceChildren(...c?[c]:[]),r.badges.classList.toggle("with-alert",!!c),ge(a,n,t,l),lt(r.surface,r,t.entity,t,Qt(t.entity)?Xe:We),r.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),r}function hr(e,t,n){let{config:i,hass:r}=e;W(e.name,t),W(e.titleDetail,i.title_detail??""),e.titleDetail.hidden=!i.title_detail,e.glyph.hidden=!n,n&&(Zn(e.glyph,r,i.entity,{icon:i.icon}),Ae(e.glyph,i,r,i.entity)),e.header.hidden=!t&&!n&&e.badges.hidden}function fr(e,t,n){let{hass:i,config:r}=e;if(n){Zn(e.artInner,i,r.entity,t);let o=e.artInner.firstChild;n=o?.dataset.artwork&&o.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let a=R(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",a>0&&a<=1?a:1);let s=n?e.body:e.header;return e.badges.parentNode!==s&&s.append(e.badges),!!n}function qo(e){let t=_("div","metric"),n=_("div","label",t),i=_("button","value",t),r=_("span","metric-icon",i),a=e.cls==="room-temperature"?_("span","temperature-reading",i):i,s=_("span","number",a),o=_("span","unit",a),l=_("button","detail",t),c=_("div","inline-commands",t);return{el:t,label:n,value:i,glyph:r,number:s,unit:o,detail:l,inline:c}}function Vo(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function cr(e,t,n){let i=Math.max(0,Math.min(6,Math.trunc(R(t.decimals)??2)));return{value:n===null?"—":new Intl.NumberFormat(e.locale?.language||e.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(n),unit:n===null?"":t.unit||""}}function st(e,t,n,i){let{hass:r}=t,a;n.statistics?a=cr(r,n.statistics,Jn(ot(n.statistics),i)):a=n.state!=null?Vo(n.state,n.unit):Re(r,n.entity,n.attribute,n.precision);let s=n.unit??a.unit,o=s;if(n.cls==="room-temperature"){let d=a.text??n.state;s&&(o=typeof d=="string"&&d.startsWith(a.value)&&d.endsWith(s)?d.slice(a.value.length):" "+s),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(a.value))}W(e.number,a.value),W(e.unit,o),e.unit.hidden=!o;let l=n.tap_action??(Qt(n.entity)?Xe:We);lt(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(Qt(n.entity)?Xe:We)},l),e.value.setAttribute("aria-label",[n.label,a.value,s].filter(Boolean).join(" "));let c=Fe(r,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=cr(r,n.secondary_statistics,Jn(ot(n.secondary_statistics),e.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}dr(e.detail,c.text,t.config.secondary_bold),e.detail.hidden=!c.text,lt(e.detail,t,c.entity||n.entity,{},c.entity?Xe:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function Xn(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),W(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(pe(n.icon))),Ae(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,st(e,t,n,null);return}let r=ot(n.statistics),a=ot(n.secondary_statistics);if(!r){e.request=null,st(e,t,n,null);return}let s=n.statistics.time_zone||i.config?.time_zone||"UTC",o=[...new Set([...r.ids,...a?.ids||[]])];e.secondaryValid=!!a&&o.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===s);let l=e.secondaryValid?o:r.ids,c=Date.now(),d;try{d=Se(c,s)}catch{e.request=null,st(e,t,n,null);return}let p=JSON.stringify([i.user?.id,s,d,l]),h=i.connection||i;if((e.statisticsKey!==p||e.connection!==h)&&(e.statisticsKey=p,e.connection=h,e.changes=null),document.hidden){st(e,t,n,e.changes);return}let m=Yt(i,l,s,c);e.request!==m&&(e.request=m,m.then(y=>{if(!(e.request!==m||!e.el.isConnected||kt.get(t.root)!==t)){if(Se(Date.now(),s)!==d){Xn(e,t,e.item);return}e.changes=y,st(e,t,e.item,y)}})),st(e,t,n,e.changes)}function Ho(e){let t=[...e.rows.values()].some(n=>ot(n.item?.statistics));t!==!!e.refreshStatistics&&(t?(e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!document.hidden){for(let n of e.rows.values())n.item.statistics&&Xn(n,e,n.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics),document.hidden||(e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10))):gr(e))}function gr(e){clearTimeout(e.statisticsTimer),e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function br(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function yr(e,t){let n=new Set;t.forEach((i,r)=>{let a=i.slot??i.cls??r;n.add(a);let s=e.rows.get(a);s||e.rows.set(a,s=qo(i)),br(e.metrics,s.el,r),Xn(s,e,i)});for(let[i,r]of e.rows)n.has(i)||(r.request=null,r.el.remove(),e.rows.delete(i));Ho(e),e.metrics.hidden=t.length===0}function Uo(e,t){let n=t.type==="select";if(n)return{...He(e.root.host),selector:n};let i=_("button","sub"),r=_("span","glyph",i),a=_("span","caption",i);return{el:i,glyph:r,caption:a,selector:!1}}function Ko(e,t,n){let{hass:i}=t,r=e.el,a=i.states[n.entity],s=n.name??a?.attributes.friendly_name??n.entity??"",o=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,r.dataset.classes=n.css_class||"",r.dataset.pinIndex=n.index,r.setAttribute("aria-label",s||"Commande"),r.title=s,e.selector){e.update(i,n.entity,s,o,n),r.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!a&&!Bo(a.state):Gn(n.active),c=n.type==="badge"||Ye(n,"room-status"),d=n.type==="switch"?"switch":"button";r.className=["sub",n.type||"",l?"active":""].join(" "),r.classList.toggle("flat",n.show_background===!1),r.setAttribute("role",d),d==="switch"?r.setAttribute("aria-checked",String(l)):r.removeAttribute("aria-checked");let p=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&p.push(s),!c&&(n.show_state||n.attribute)&&p.push(Ue(i,n.entity,n)),W(e.caption,p.join(" ")),e.caption.hidden=!p.length,e.glyph.hidden=n.show_icon===!1,Zn(e.glyph,i,n.entity,{icon:n.icon});let h=l&&a?.attributes?.rgb_color,m=Array.isArray(h)&&h.length===3&&h.every(Number.isFinite)?"rgb("+h.join(",")+")":void 0,y=n.color||m||(l?t.config.color:"var(--secondary-text-color)");r.style.setProperty("--accent",$(y)),Ae(e.glyph,{...n,color:y,show_background:!c&&n.show_background!==!1},i,n.entity);let g=$(n.icon_outline_color,"");e.glyph.style.webkitTextStroke=g?"1.5px "+g:"";let f=d==="switch"?{action:"toggle"}:Qt(n.entity)?Xe:We;lt(r,t,n.entity,n,f),o&&(r.disabled=!0),r.dataset.disabled=String(o),o&&ee(r,i,t.root.host,n.entity,{tap_action:We,hold_action:We,double_tap_action:We})}function xr(e,t,n){let i=new Set,r=new Map;for(let a of t){let s=n(a,r);if(!s)continue;let o=a.index;i.add(o);let l=e.subs.get(o),c=a.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=Uo(e,a),e.subs.set(o,l));let d=r.get(s)||0;br(s,l.el,d),Ko(l,e,a),r.set(s,d+1)}for(let[a,s]of e.subs)i.has(a)||(s.el.remove(),e.subs.delete(a));return e.commands.hidden=!r.get(e.commands),e.badges.hidden=!r.get(e.badges),r}function vr(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=Wt(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function Yn(e,t){let n=e.config,r=t&&n.media_layout==="aligned"&&n.media_progress===!0&&pr(e.hass,n).active?Jt(e.hass.states[n.entity]):null,a=r?.duration!=null?r:null,s=t?null:R(n.progress?.value);e.progress.hidden=!a&&s===null,e.elapsed.hidden=e.total.hidden=!a,a?(W(e.elapsed,De(a.position)),W(e.total,De(a.duration)),e.bar.max=Math.max(1,a.duration),e.bar.value=a.position,e.bar.setAttribute("aria-label",De(a.position)+" / "+De(a.duration))):s!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,s)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=$(n.progress?.color,"var(--accent)"),a?.ticking&&!e.tick?e.tick=setInterval(()=>{e.root.host.isConnected?Yn(e,!0):(clearInterval(e.tick),e.tick=null)},1e3):!a?.ticking&&e.tick&&(clearInterval(e.tick),e.tick=null)}function wr(e,t,n){let i=mr(e,t,n,"room"),r=Ro(t,n),a=Math.max(1,Math.min(6,Math.round(R(t.room_control_columns)??4)));i.card.style.setProperty("--columns",a),i.card.classList.toggle("illustrated",r.illustrated),fr(i,t,r.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,yr(i,r.metrics);let s=Fe(n,t.secondary,t.entity);dr(i.detail,s.text,t.secondary_bold),i.detail.hidden=!s.text,lt(i.detail,i,s.entity,{},s.entity?Xe:We);let o=t.room_measures_position==="header"&&!r.illustrated&&!s.text&&!r.metrics.some(p=>p.cls==="state");i.metrics.classList.toggle("in-header",o),i.header.classList.toggle("with-metrics",o);let l=xr(i,r.buttons,p=>p.type==="badge"||Ye(p,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/a);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(o?2:1))*48;i.card.style.minHeight=r.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(s.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,hr(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!r.illustrated&&t.show_icon!==!1),vr(i,!1),Yn(i,!1)}function _r(e,t,n){let i=mr(e,t,n,"panel"),r=t.entity?.startsWith("media_player."),a=!r&&["heading","strip"].includes(t.variant)?t.variant:"classic";i.card.classList.add(a),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!r),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let s=t,o;if(r){let m=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(m);let y=pr(n,t),g=n.states[t.entity]?.attributes.entity_picture,f=m==="classic"||y.active;f?m==="expanded"&&(s={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):s={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let b=f&&s.illustration?.media_artwork===!0&&typeof g=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(g)&&!/[\x00-\x1f\x7f]/.test(g)?g:"";i.card.classList.toggle("art-tint",!!b),i.card.style.setProperty("--media-image",b?"url("+JSON.stringify(b)+")":"none"),o=[{entity:t.entity,state:y.title,secondary:y.detail,tap_action:t.value_tap_action,slot:1}]}else o=Do(t,n);let l=!!(s.illustration||s.image);fr(i,s,a!=="strip"&&l),i.artButton.hidden=!0,yr(i,o);let c=St(t).filter(m=>ke(n,m.visibility,m.entity)),d=r&&c.find(m=>Ye(m,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),lt(i.artButton,i,d.entity,d,Xe)):delete i.artButton.dataset.pinIndex,xr(i,c,(m,y)=>m===d&&!i.artwork.hidden?null:m.type==="badge"?i.badges:(y.get(i.commands)||0)<3?i.commands:null);let p=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",h=a==="classic"||a==="heading"&&!o.some(m=>m.primary);hr(i,t.title||(h?p:""),!1),vr(i,r),Yn(i,r),i.footer.hidden=i.commands.hidden&&i.native.hidden}function tn(e){let t=kt.get(e);if(t){kt.delete(e),gr(t);for(let n of t.rows.values())n.request=null;clearInterval(t.tick),t.nativeControls?.dispose()}}var kr=new WeakMap;function $e(e,t){kr.set(e,t),JSON.stringify(e.data)!==JSON.stringify(t)&&(e.data=structuredClone(t))}function dt(e){return kr.get(e)??{}}var oe=(e,t,n={text:{}})=>({fr:e,en:t,selector:n}),ue=(e,t)=>oe(e,t,{boolean:{}}),xe=(e,t,n,i,r=1)=>oe(e,t,{number:{mode:"box",...n==null?{}:{min:n},...i==null?{}:{max:i},step:r}}),At=(e,t)=>oe(e,t,{object:{}}),nn=(e,t)=>oe(e,t,{entity:{}}),ut=(e,t)=>oe(e,t,{text:{multiline:!0}}),Qe=(e,t,n)=>({fr:e,en:t,options:n}),Ar={show_name:ue("Afficher le nom","Show name"),show_icon:ue("Afficher l’icône","Show icon"),show_background:ue("Afficher le fond","Show background"),hover:ue("Effet au survol","Hover effect"),state:ut("Valeur personnalisée ou Jinja","Custom value or Jinja"),precision:xe("Décimales","Decimal places",0,6),fixed_precision:ue("Garder les zéros après la virgule","Keep trailing zeros"),numeric_only:ue("Afficher un tiret si la valeur est indisponible","Use a dash for unavailable readings"),icon_color:oe("Couleur de l’icône","Icon color"),background:oe("Couleur du fond","Background color"),border_color:oe("Couleur de bordure","Border color"),icon_opacity:xe("Opacité de l’icône","Icon opacity",0,1,.05),icon_opacity_unavailable:xe("Opacité si indisponible","Unavailable opacity",0,1,.05),opacity:xe("Opacité","Opacity",0,1,.05),color_background:ue("Teinter le fond","Tint the background"),multiline:ue("Texte sur plusieurs lignes","Wrap text"),secondary_bold:ue("Autoriser le gras dans le texte secondaire","Allow bold secondary text"),value_background:ue("Afficher le fond de la valeur","Show value background"),name_lines:xe("Lignes du nom","Name lines",1,2),flat_button_padding:xe("Marge des commandes sans fond (px)","Flat control padding (px)",0,8),subtitle:ut("Libellé secondaire","Subtitle"),presence_indicators:ue("Afficher les avatars et leur point de présence","Show avatars and presence indicators"),commands_only:ue("Afficher uniquement les commandes","Show commands only"),sub_button_columns:xe("Colonnes de commandes","Control columns",1,12),sub_button_layout:Qe("Disposition des boutons","Button layout",[["inline","En ligne","Inline"],["below","Sous la valeur","Below"],["responsive","Sous la valeur sur petit écran","Below on narrow screens"]]),control_layout:Qe("Disposition des commandes intégrées","Built-in control layout",[["inline","En ligne","Inline"],["stacked","Sous le titre","Below the title"]]),sub_buttons_position:Qe("Ordre des commandes","Control order",[["start","Avant les commandes intégrées","Before built-in controls"],["end","Après les commandes intégrées","After built-in controls"]]),art_align:Qe("Cadrage de l’illustration","Artwork alignment",[["default","Par défaut","Default"],["center","Centrée","Centered"]]),card_only_action:ue("Utiliser l’action de la carte entière","Use only the card action"),progress_max:xe("Maximum de la progression","Progress maximum",.01,null,"any"),icon_rgb:ue("Reprendre la couleur de la lumière","Use the light color"),icon_rgb_outline:ue("Contour pour les couleurs peu contrastées","Outline low-contrast colors"),text_value_size:xe("Taille de la valeur textuelle (px)","Text value size (px)",10,32),secondary_swatch_attribute:oe("Attribut de couleur du texte secondaire","Secondary color attribute"),secondary_swatch_empty_attribute:oe("Attribut signalant l’absence de couleur","Attribute signaling that the color is absent"),title:oe("Titre","Title"),title_detail:oe("Texte à côté du titre","Text next to title"),muted:ue("Masquer le fond du panneau","Hide panel background"),metric_icon:oe("Icône de la valeur","Reading icon",{icon:{}}),value_tap_action:oe("Appui sur la valeur","Value tap",{ui_action:{}}),header_buttons:Qe("Style des boutons","Button style",[["standard","Pastilles","Pills"],["tiles","Tuiles","Tiles"]]),feedback_entity:nn("Horodatage du retour visuel","Feedback timestamp"),feedback_seconds:xe("Durée du retour visuel (s)","Feedback duration (s)",1),feedback_color:oe("Couleur du retour visuel","Feedback color"),badge_start:ut("Compteur à gauche","Badge at start"),badge_end:ut("Compteur à droite","Badge at end"),badge_start_color:oe("Couleur du compteur à gauche","Start badge color"),badge_end_color:oe("Couleur du compteur à droite","End badge color"),group_name:oe("Groupe de commandes","Control group"),width:xe("Largeur (px)","Width (px)",1),active:ut("État actif ou Jinja","Active state or Jinja"),disabled:ut("Désactivation ou Jinja","Disabled state or Jinja"),selection_entity:nn("Entité indiquant la scène active","Active scene entity"),selection_light:nn("Lumière associée","Associated light"),light_reading:Qe("Valeur de la lumière","Light reading",[["default","État de la lumière","Light state"],["brightness","Luminosité en %","Brightness percentage"]]),enabled:ue("Activer","Enabled"),range:At("Curseur","Slider"),fill:At("Remplissage proportionnel","Proportional fill"),color_thresholds:At("Seuils de couleur","Color thresholds"),icon_actions:At("Actions de l’icône","Icon actions"),hide:At("Commandes multimédias masquées","Hidden media controls"),min:xe("Minimum","Minimum",null,null,"any"),max:xe("Maximum","Maximum",null,null,"any"),step:xe("Pas","Step",1e-6,null,"any"),unit:oe("Unité","Unit"),label:oe("Libellé accessible","Accessible label"),end_value:oe("Libellé du dernier cran","Final step label"),reference_entity:nn("Entité de référence","Reference entity"),value:xe("Valeur","Value",null,null,"any"),transition:Qe("Transition","Transition",[["smooth","Progressive","Smooth"],["hard","Par paliers","Stepped"]]),threshold_background:ue("Teinter le fond","Tint the background")},Qn=["show_icon","color","icon_color","icon_opacity","icon_opacity_unavailable"],Sr=["show_name","show_state","state","image_url","hover"],$o=["attribute","precision","color_thresholds"],rn=["secondary_entity","secondary_text"];function Cr(e,t){switch(e){case"compact":return[...Sr,...Qn,...$o,...rn,"icon_rgb","icon_rgb_outline","color_background","name_lines","multiline","secondary_bold","value_background","text_value_size","secondary_swatch_attribute","secondary_swatch_empty_attribute"];case"square":return[...Sr,...Qn,"color_thresholds",...rn,"art_align","card_only_action","progress_max"];case"room":return["image_url","border_color",...!t.illustration&&!t.image?Qn:["color"]];case"panel":return t.entity?.startsWith("media_player.")?["show_name","image_url","title","color","icon_color","icon_opacity","hover",...rn,"hide"]:["show_name","show_state","state","image_url","hover","color","icon_color","icon_opacity","precision","color_thresholds","title","title_detail","metric_icon","muted",...rn];case"header":return["show_icon","color","icon_color","icon_opacity","header_buttons"];case"hue":return t.mode==="scene"?[]:t.mode==="brightness"?["color"]:t.mode==="animation"?["show_state","show_icon","color","icon_color"]:["show_state","color","icon_color"];default:return[]}}var Er={path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],mode:["Mode éclairage","Light mode"],palette:["Palette","Palette"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},zr=(e,t,n)=>[e,t,n],an=(...e)=>e.map(t=>Array.isArray(t)?zr(...t):zr(t,t,t)),Mr={media_layout:an(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:an(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"])};function Lr(e,t){switch(e){case"room":return["room_control_columns"];case"panel":return t.entity?.startsWith("media_player.")?t.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",an(["classic","Classique","Classic"],["heading","Titre","Heading"],["strip","Bandeau","Strip"])],"information"];case"header":return[["variant",an(["page","Page","Page"],["section","Section","Section"])]];case"hue":return["mode",...t.mode==="scene"?["palette","selection_entity","selection_light"]:t.mode==="light"?["light_reading"]:[]];default:return[]}}function pt(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,s=>s.charCodeAt(0)),r=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let s=7;s>=0;s--)i.push(Math.floor(r/2**(8*s))&255);let a=(s,o)=>s>>>o|s<<32-o;for(let s=0;s<i.length;s+=64){let o=new Uint32Array(64);for(let f=0;f<16;f++){let b=s+f*4;o[f]=i[b]<<24|i[b+1]<<16|i[b+2]<<8|i[b+3]}for(let f=16;f<64;f++){let b=o[f-15],w=o[f-2],A=a(b,7)^a(b,18)^b>>>3,M=a(w,17)^a(w,19)^w>>>10;o[f]=o[f-16]+A+o[f-7]+M>>>0}let[l,c,d,p,h,m,y,g]=n;for(let f=0;f<64;f++){let b=a(h,6)^a(h,11)^a(h,25),w=h&m^~h&y,A=g+b+w+t[f]+o[f]>>>0,M=a(l,2)^a(l,13)^a(l,22),L=l&c^l&d^c&d,S=M+L>>>0;g=y,y=m,m=h,h=p+A>>>0,p=d,d=c,c=l,l=A+S>>>0}[l,c,d,p,h,m,y,g].forEach((f,b)=>{n[b]=n[b]+f>>>0})}return n.map(s=>s.toString(16).padStart(8,"0")).join("")}var Jo={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function Go(e,t){let n={...e&&typeof e=="object"?e:{},...t};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=pt(String(n.code))),delete n.code,delete n.new_code,n}function Nr(e,t){let n=new Map(e.map(i=>[i.value,i]));for(let i of t)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var Tr=e=>Array.isArray(e)?e.map(String):[],ei=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._input&&this._value?.code_hash!==t?.code_hash&&(this._input.value=""),this._value=t,this._render()}set cardConfig(t){this._cardConfig=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let t=document.createElement("ha-form");t.computeLabel=c=>c.label,t.addEventListener("value-changed",c=>{if(c.stopPropagation(),c.target!==t)return;let d={},p=dt(t);for(let h of t.schema){let m=h.name,y=c.detail.value[m]??(h.selector.select?.multiple?[]:p[m]);JSON.stringify(y)!==JSON.stringify(p[m])&&(d[m]=y)}Object.keys(d).length&&this._emit(d)}),this._form=t;let n=document.createElement("label"),i=document.createElement("span"),r=document.createElement("input");r.type="password",r.autocomplete="new-password",r.inputMode="numeric",r.addEventListener("input",()=>this._updateCode()),n.append(i,r);let a=document.createElement("button");a.type="button",a.addEventListener("click",()=>{if(!/^[0-9]+$/.test(r.value))return;let c=pt(r.value);r.value="",this._emit({code_hash:c})});let s=document.createElement("span");s.setAttribute("role","status");let o=document.createElement("div");o.append(n,a,s);let l=document.createElement("style");l.textContent=":host{display:block}div{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end}div[hidden]{display:none}label{display:grid;gap:4px}input,button{box-sizing:border-box;min-height:44px;border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;color:var(--primary-text-color);background:var(--secondary-background-color);font:inherit}input{width:100%}button{cursor:pointer}button:disabled{opacity:.55}span[role=status]{grid-column:1/-1;color:var(--secondary-text-color);font-size:.875em}",this.shadowRoot.append(l,t,o),Object.assign(this,{_controls:o,_input:r,_inputLabel:i,_save:a,_status:s})}_emit(t){this._value=Go(this._value,t),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let t=this._hass,n=t.user?.id;if(this._connection===t.connection&&this._user===n&&this._admin===t.user?.is_admin||(this._connection=t.connection,this._user=n,this._admin=t.user?.is_admin,this._users=[],!this._admin||!t.callWS))return;let i=t.connection;t.callWS({type:"config/auth/list"}).then(r=>{this._connection!==i||this._user!==n||!this._admin||(this._users=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{})}_updateCode(){let t=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=t?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:t?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let t=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",r=this._words=Jo[i],a=!!this._value&&n.enabled!==!1,s=[{name:"enabled",label:r.enabled,selector:{boolean:{}}}],o={enabled:a};if(a){this._loadUsers();let c=n.scope==="sub_buttons"?"sub_buttons":"card";if(s.push({name:"scope",label:r.scope,selector:{select:{options:[{value:"card",label:r.card},{value:"sub_buttons",label:r.buttons}]}}}),o.scope=c,c==="sub_buttons"){let h=this._cardConfig||{},m=h.sub_buttons??h.items,g=(Array.isArray(m)?m:[...m?.main||[],...m?.bottom||[]]).flatMap(f=>f?.buttons??f?.group??[f]).map((f,b)=>{let w=typeof f=="string"?f:f?.entity,A=f?.name||this._hass.states?.[w]?.attributes?.friendly_name||w||r.button;return{value:String(b+1),label:b+1+" · "+A}});o.sub_buttons=Tr(n.sub_buttons),s.push({name:"sub_buttons",label:r.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:Nr(g,o.sub_buttons)}}})}let d=this._hass.user,p=this._users?.length?this._users:d?.id?[{value:d.id,label:d.name||d.id}]:[];o.users=Tr(n.users),s.push({name:"users",label:r.users,selector:{select:{multiple:!0,custom_value:!0,options:Nr(p,o.users)}}})}let l=JSON.stringify(s);l!==this._signature&&(this._signature=l,t.schema=s),$e(t,o),t.hass=this._hass,this._controls.hidden=!a,a||(this._input.value=""),this._inputLabel.textContent=r.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",ei);var Zo={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},ii=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function he(e,t,n){return{name:e,label:t,selector:n}}var Pr=e=>({select:{options:e}}),jr={ui_action:{default_action:"none"}},ti=e=>({number:{min:e,max:86400,mode:"box",unit_of_measurement:"s"}});function Or(e,t,n){let i=new Map(t.map(r=>[r.value,r]));for(let r of Array.isArray(n)?n:[])i.has(r)||i.set(r,{value:r,label:r});return he("users",e.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function Xo(e,t,n){let i=[he("enabled",t.rule_enabled,{boolean:{}}),he("name",t.name,{text:{}}),Or(t,n,e.users),he("trigger",t.trigger,Pr(["template","event","idle"].map(r=>({value:r,label:t[r]}))))];return e.trigger==="template"&&i.push(he("template",t.template,{template:{}}),he("on_change",t.on_change,{boolean:{}}),he("fire_on_load",t.fire_on_load,{boolean:{}})),e.trigger==="event"&&i.push(he("event_type",t.event_type,{text:{}}),he("event_data",t.event_data,{object:{}})),e.trigger==="idle"&&i.push(he("seconds",t.seconds,ti(1))),i.push(he("action",t.action,jr),he("delay",t.delay,ti(0)),he("return_after",t.return_after,ti(0))),e.trigger==="template"&&i.push(he("return_on_false",t.return_on_false,{boolean:{}})),(Number(e.return_after)>0||e.return_on_false||e.return_action||e.return_mode==="action")&&(i.push(he("return_mode",t.return_mode,Pr([{value:"previous",label:t.previous},{value:"action",label:t.custom}]))),Rr(e)==="action"&&i.push(he("return_action",t.return_action,jr))),i}function Rr(e){return e.return_mode==="previous"?"previous":e.return_mode==="action"||e.return_action?"action":"previous"}function Ir(e,t,n,i){ii(e.schema,n)||(e.schema=n);let r={};for(let{name:a}of n)i[a]!==void 0&&(r[a]=i[a]);$e(e,r),e.hass=t}function Fr(e){let t=document.createElement("ha-form");return t.computeLabel=n=>n.label,t.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==t||!n.detail?.value)return;let i={},r=dt(t);for(let{name:a}of t.schema){let s=n.detail.value[a];ii(s,r[a])||(i[a]=s)}Object.keys(i).length&&e(i)}),t}function Br(e,t){let n={...e};for(let[i,r]of Object.entries(t))r===void 0||r===""||r===null?delete n[i]:n[i]=r;return n}var ni=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(t){this._value=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}_emit(t){ii(this._value,t)||(this._value=t,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(t){this._emit({...this._value,rules:t})}_build(){let t=document.createElement("style");t.textContent=":host{display:block}details{margin:8px 0;padding:8px;border:1px solid var(--divider-color,#888);border-radius:8px}summary{cursor:pointer;min-height:32px;line-height:32px}button{cursor:pointer;font:inherit;color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;min-height:40px}button:disabled{opacity:.5}.actions{display:flex;flex-wrap:wrap;gap:4px;margin-block:8px}",this._global=Fr(n=>this._emit(Br(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(t,this._global,this._list,this._add)}_createRow(){let t=document.createElement("details"),n=document.createElement("summary"),i={row:t,summary:n};i.form=Fr(a=>{let s=[...this._rules()],o=this._rows.indexOf(i);o<0||(s[o]=Br(s[o],a),this._updateRules(s))});let r=document.createElement("div");r.className="actions";for(let a of["up","down","remove"]){let s=document.createElement("button");s.type="button",s.addEventListener("click",()=>{let o=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let c=l+(a==="up"?-1:1);a==="remove"?o.splice(l,1):c>=0&&c<o.length&&([o[l],o[c]]=[o[c],o[l]]),this._updateRules(o),a!=="remove"&&(i.row.open=!1,this._rows[c].row.open=!0,this._rows[c].summary.focus())}),r.append(s),i[a]=s}t.append(n,i.form,r),this._list.append(t),this._rows.push(i)}_loadAccounts(){let{user:t,connection:n,callWS:i}=this._hass;this._identity===t?.id&&this._admin===t?.is_admin&&this._connection===n||(Object.assign(this,{_identity:t?.id,_admin:t?.is_admin,_connection:n}),this._accounts=t?.id?[{value:t.id,label:t.name||t.id}]:[],!(!t?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(r=>{this._identity!==t.id||this._connection!==n||!this._admin||(this._accounts=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let t=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=Zo[t],i=!!this._value&&this._value.enabled!==!1,r=[he("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),r.push(Or(n,this._accounts,this._value.users))),Ir(this._global,this._hass,r,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let a=this._rules();for(;this._rows.length<a.length;)this._createRow();for(;this._rows.length>a.length;)this._rows.pop().row.remove();a.forEach((s,o)=>{let l=s||{},c=this._rows[o];c.summary.textContent=l.name||n.rule+" "+(o+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let d of["up","down","remove"])c[d].textContent=n[d];c.up.disabled=o===0,c.down.disabled=o===a.length-1,Ir(c.form,this._hass,Xo(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:Rr(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",ni);var Dr=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),oi=e=>!!(e&&typeof e=="object"&&!Array.isArray(e)),sn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),Yo=(e,t)=>Object.hasOwn(e??{},t),ri=e=>e==null||e==="",si={text:{}},li={entity:{}},Qo={entity:{multiple:!0}},mt={boolean:{}},ai={ui_action:{}},qe=(e,t,n=1)=>({number:{mode:"box",...e==null?{}:{min:e},...t==null?{}:{max:t},step:n}}),on=(e,t=!1)=>({choices:e,multiple:t}),H=(e,t,n,i=si,r={})=>({name:e,fr:t,en:n,selector:i,...r});function et(e,t,n,i,r){return{id:e,fr:t,en:n,scope:i,fields:r}}var Ct=[],es=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],ts=[H("enabled","Afficher cet emplacement","Show this slot",mt,{kind:"slot_enabled"}),H("name","Nom","Name"),H("icon","Icône","Icon",{icon:{}}),H("color","Couleur","Color"),H("primary_entity","Entité principale","Primary entity",li,{key:"primary",kind:"entity_src"}),H("primary_text","Valeur principale en texte ou modèle","Primary text or template",si,{key:"primary",kind:"text_src"}),H("primary_unit","Unité principale","Primary unit"),H("primary_precision","Décimales de la valeur principale","Primary decimals",qe(0,6)),H("secondary_entity","Entité secondaire","Secondary entity",li,{key:"secondary",kind:"entity_src"}),H("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",si,{key:"secondary",kind:"text_src"}),H("invert_flow","Inverser le sens du flux","Reverse flow direction",mt,{fallback:!1}),H("animate","Animer les flèches","Animate arrows",mt,{fallback:!0}),H("deadband","Seuil minimal d’animation","Animation deadband",qe(0,null,"any")),H("tap_action","Appui sur le bloc","Slot tap action",ai),H("primary_tap_action","Appui sur la valeur principale","Primary tap action",ai),H("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",ai)],ns=[["imports","Import depuis le réseau","Grid imports"],["solar","Production solaire","Solar generation"],["discharges","Décharge des batteries","Battery discharge"],["charges","Charge des batteries","Battery charging"],["exports","Injection vers le réseau","Grid exports"]];function is(e){switch(e){case"flow":return[et("main","","",Ct,[H("height","Hauteur à trois rangées (px)","Three-row height (px)",qe(280,600))]),...es.map(([t,n],i)=>et("slot"+(i+1),i+1+" · "+t,i+1+" · "+n,["slots",String(i+1)],ts))];case"daily_history":return[et("main","","",Ct,[H("days","Nombre de jours","Days",qe(1,366)),H("visible_rows","Lignes visibles","Visible rows",qe(1,366)),H("positive_only","Valeurs positives uniquement","Positive values only",mt),H("value_label","Titre de la colonne de valeur","Value column title"),H("unit","Unité","Unit"),H("units","Conversion des unités Recorder","Recorder unit conversion",{object:{}}),H("popup","Fragment de la popup","Popup hash")])];case"energy_balance":return[et("main","","",Ct,[...ns.map(([t,n,i])=>H(t,n,i,Qo)),H("unit","Unité des compteurs","Counter unit"),H("time_zone","Fuseau horaire","Time zone")]),...[["Réseau","Grid"],["Solaire","Solar"],["Batterie","Battery"]].map(([t,n],i)=>et("segment"+i,t,n,["segments",i],[H("name","Libellé","Label"),H("color","Couleur","Color")]))];case"weather":return[et("main","","",Ct,[H("presentation","Présentation météo","Forecast display",on([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),H("forecast_type","Période","Forecast type",on([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),H("count","Nombre de prévisions","Number of forecasts",qe(1,12)),H("precision","Décimales des prévisions","Forecast decimals",qe(0,1)),H("strip_height","Hauteur du bandeau (px)","Strip height (px)",qe(40,140),{when:t=>(t.presentation??"strip")==="strip"}),H("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:t=>(t.presentation??"strip")==="strip"}),H("show_current","Conditions actuelles","Current conditions",on([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:t=>(t.presentation??"strip")!=="strip"}),H("show_details","Afficher le détail sélectionné","Show selected forecast detail",mt,{fallback:!0,when:t=>(t.presentation??"strip")!=="strip"})])];case"wind_rose":return[et("main","","",Ct,[H("speed_entity","Entité de vitesse du vent","Wind speed entity",li),H("hours","Période initiale","Initial period",on([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24}),H("show_period_buttons","Afficher les boutons de période","Show period buttons",mt,{fallback:!0}),H("max_size","Diamètre maximal (px)","Maximum diameter (px)",qe(120,720))])];default:return[]}}function Wr(e,t){return t.reduce((n,i)=>n?.[i],e)}function qr(e,t){return Wr(e,t)??{}}function Vr(e,t,n){if(!t.length)return n;let[i,...r]=t,a=Vr(e?.[i],r,n),s=Array.isArray(e)||typeof i=="number"?[...Array.isArray(e)?e:[]]:{...e};return a===void 0&&!Array.isArray(s)?delete s[i]:s[i]=a,s}function rs(e,t,n){let i=e[t.key??t.name];switch(t.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return sn(i)?i:void 0;case"text_src":return sn(i)?void 0:i;case"numeric_choice":return String(i??t.fallback);default:return i??t.auto??t.fallback}}function Hr(e,t){let n={},i=qr(e,t.scope);for(let r of t.fields){if(r.when&&!r.when(e))continue;let a=rs(i,r,Wr(e,t.scope)!=null);a!==void 0&&(n[r.name]=a)}return n}function as(e,t,n){let i=Hr(e,t),r={...qr(e,t.scope)},a=!1;for(let o of t.fields){if(o.when&&!o.when(e))continue;let l=o.key??o.name,c=n[o.name];if(Dr(i[o.name],c)||!Yo(n,o.name)&&(o.fallback!==void 0||o.auto||["tri","slot_enabled"].includes(o.kind)))continue;let d=c;o.kind==="tri"?d=c==="yes"?!0:c==="no"?!1:void 0:o.kind==="numeric_choice"?d=ri(c)?void 0:Number(c):o.auto&&c===o.auto&&(d=void 0),o.kind==="entity_src"&&!sn(d)&&(d=void 0),!(o.kind==="text_src"&&ri(d)&&sn(r[l]))&&(ri(d)?delete r[l]:r[l]=d,a=!0)}if(!a)return e;oi(r)&&!Object.keys(r).length&&(r=void 0);let s=Vr(e,t.scope,r);return t.scope.length&&oi(s[t.scope[0]])&&!Object.keys(s[t.scope[0]]).length&&delete s[t.scope[0]],Dr(e,s)?e:s}var os=":host { display:block } details { margin:6px 0; border:1px solid var(--divider-color); border-radius:12px; padding:0 12px } summary { min-height:42px; display:list-item; align-content:center; cursor:pointer; font:inherit } ha-form { display:block; margin:4px 0 10px } summary:focus-visible { outline:2px solid var(--primary-color) }";function ss(e,t){let n=e.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,r,a])=>({value:i,label:t==="fr"?r:a}))}}),{name:e.name,label:e[t],selector:n}}var ci=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._value=t,this.render()}get value(){return this._value}set hass(t){this._hass=t,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let t=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=fe(this._value);if(this.layout!==n||this.language!==t){this.layout=n,this.language=t,this.groups=[];let i=document.createElement("style");i.textContent=os,this.shadowRoot.replaceChildren(i);for(let r of is(n))this.addSection(r)}for(let i of this.groups)this.refreshSection(i)}addSection(t){let n=this.shadowRoot,i={sec:t};if(t.id!=="main"){n=document.createElement("details");let r=document.createElement("summary");r.textContent=t[this.language],n.append(r),this.shadowRoot.append(n),n.addEventListener("toggle",()=>this.refreshSection(i)),i.details=n}i.parent=n,this.groups.push(i)}refreshSection(t){let{sec:n,parent:i,details:r}=t;if(r&&!r.open)return;if(!t.form){let c=document.createElement("ha-form");c.computeLabel=d=>d.label,c.addEventListener("value-changed",d=>{if(d.target!==c||(d.stopPropagation(),!oi(d.detail?.value)))return;let p=as(this._value,n,d.detail.value);p!==this._value&&(this._value=p,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:p},bubbles:!0,composed:!0})))}),i.append(c),t.form=c}let a=t.form,s=n.fields.filter(c=>!c.when||c.when(this._value)),o=s.map(c=>c.name).join("|");o!==t.schemaKey&&(a.schema=s.map(c=>ss(c,this.language)),t.schemaKey=o);let l=Hr(this._value,n);a.hass=this._hass,$e(a,l)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",ci);var Ge=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),tt=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),cn=e=>typeof e=="string"&&/\{[{%#]/.test(e);function di(e,t,n){return typeof e.name=="string"&&e.name.trim()&&!cn(e.name)?e.name:t.states?.[e.entity]?.attributes.friendly_name||e.entity||n}var dn=e=>typeof e=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(e),Kr=["off","idle","standby","unknown","unavailable"],ls=[{condition:"state",state_not:Kr}];function hi(e){return e?.length?Ge(e,ls)?"active":Ge(e,[{condition:"state",state:"on"}])?"on":Ge(e,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function $r(e){return e.illustration!==void 0?"illustration":"image"}function un(e,t){switch(t){case"alert_badge":return e.alert_manager!==!1&&e.alert_manager?.show_badge!==!1;case"image_url":{let n=e[$r(e)];return tt(n)?n.image:n}case"secondary_text":return tt(e.secondary)?e.secondary.text:dn(e.secondary)?void 0:e.secondary;case"secondary_entity":return dn(e.secondary)?e.secondary:e.secondary?.entity;case"destination_mode":return e.tap_action&&e.tap_action.action!=="navigate"?"action":"navigate";case"path":return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0;case"temperature_entity":case"humidity_entity":return ur(e,t);case"show_state":return e.show_state??(ct(e)?!0:void 0);case"variant":return e.variant??(fe(e)==="header"?"page":"classic");case"media_layout":return e.media_layout??"classic";case"mode":return e.mode??"light";case"threshold_background":return e.background!==!1;case"transition":return e.transition??"smooth";case"header_buttons":return e[t]??"standard";case"control_layout":case"sub_button_layout":return e[t]??"inline";case"art_align":case"light_reading":return e[t]??"default";case"visibility_preset":return hi(e.visibility);case"square_mode":return e.controls==="measure"?"measure":"default";case"controls":return e.controls===!1?"none":e.controls??"auto";case"type":case"compact_mode":return e[t]??"default";case"value_style":return e[t]??"text";case"control":return e[t]??"auto";default:return e[t]}}function Ne(e,t,n){n==null||n===""?delete e[t]:e[t]=n}function cs(e,t,n){if(Ge(un(e,t),n))return e;let i={...e};switch(t){case"alert_badge":{n===!0&&e.alert_manager===!1?delete i.alert_manager:i.alert_manager={...tt(e.alert_manager)?e.alert_manager:{},show_badge:n};break}case"image_url":{let r=$r(e);tt(e[r])?(i[r]={...e[r]},Ne(i[r],"image",n)):Ne(i,r,n);break}case"destination_mode":n==="action"?i.tap_action={action:"more-info"}:delete i.tap_action;break;case"path":n?i.tap_action={...e.tap_action,action:"navigate",navigation_path:n}:delete i.tap_action;break;case"secondary_entity":case"secondary_text":{if(!tt(e.secondary)&&t==="secondary_text"&&!dn(e.secondary))Ne(i,"secondary",n);else{let r=tt(e.secondary)?{...e.secondary}:{};dn(e.secondary)?r.entity=e.secondary:e.secondary!=null&&!tt(e.secondary)&&(r.text=e.secondary),Ne(r,t.slice(10),n),Object.keys(r).length?i.secondary=r:delete i.secondary}break}case"temperature_entity":case"humidity_entity":{let r=e.sub_buttons??[],a=r.findIndex(o=>ct(o)===t),s=a<0?{css_class:t==="temperature_entity"?"room-temperature":"room-humidity"}:{...r[a]};Ne(s,"entity",n),i.sub_buttons=[...r],a>=0?i.sub_buttons[a]=s:n&&i.sub_buttons.push(s);break}case"threshold_background":Ne(i,"background",n===!1?!1:void 0);break;case"controls":Ne(i,t,n==="auto"?void 0:n==="none"?!1:n);break;case"square_mode":Ne(i,"controls",n==="measure"?"measure":void 0);break;case"visibility_preset":n==="always"?delete i.visibility:n==="active"?i.visibility=[{condition:"state",state_not:[...Kr]}]:(n==="on"||n==="playing")&&(i.visibility=[{condition:"state",state:n}]);break;default:Ne(i,t,n)}return i}var Je={...Er,destination_mode:["Comportement du bouton","Button behavior"],presentation:["Présentation","Presentation"],entity:["Entité","Entity"],name:["Nom","Name"],icon:["Icône","Icon"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Bouton dans la tuile","Inline button"],activity_visibility:["Visibilité","Visibility"],attribute:["Attribut (facultatif)","Attribute (optional)"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"]},Jr={...Mr,destination_mode:[["navigate","Ouvrir une destination","Open a destination"],["action","Exécuter une action","Perform an action"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["humidity","Consigne d’humidité","Target humidity"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"]],value_style:[["text","Texte","Text"],["button","Bouton","Button"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function ui(e,t,n){let i=Ar[e],r=n??Jr[e]??i?.options,a;return r?a={select:{mode:"dropdown",options:r.map(([s,o,l])=>({value:s,label:t?l:o}))}}:i?.selector?a=i.selector:e==="text"?a={text:{multiline:!0}}:e==="path"?a={navigation:{}}:e==="entity"||e.endsWith("_entity")?a={entity:{}}:e==="room_control_columns"?a={number:{mode:"box",min:1,max:6,step:1}}:["information","palette"].includes(e)?a={object:{}}:e==="icon"?a={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(e)?a={boolean:{}}:e.endsWith("_action")?a={ui_action:{}}:a={text:{}},{name:e,label:Je[e]?.[t]??(t?i?.en:i?.fr)??e,selector:a}}var pi=e=>typeof e=="string"?{entity:e}:e||{},ht=["tap_action","hold_action","double_tap_action"],ds=new Set(["show_background","hover","value_background","enabled"]);function Ur(e,t){let n=un(e,t);if(n!==void 0)return n;let i=fe(e);return t==="show_name"?i?!0:!!e.name:t==="show_icon"?i==="square"?!(e.illustration||e.image):void 0:t==="show_state"&&["compact","square","panel"].includes(i)||ds.has(t)?!0:void 0}var ln;function us(){return customElements.get("ha-form")?Promise.resolve():(ln||(ln=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{ln=void 0})),ln)}var mi;function ps(){return customElements.get("ha-card-conditions-editor")?Promise.resolve():(mi??=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"conditional",conditions:[],card:{type:"markdown",content:""}})).constructor.getConfigElement(),!customElements.get("ha-card-conditions-editor"))throw new Error("Conditions editor unavailable")})().finally(()=>{mi=void 0}),mi)}var fi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[]}setConfig(t){Ge(this._config,t)||(this._draft=void 0,this._rangeDraft=void 0),this._config=t,this._render()}set hass(t){let n=(t?.language||t?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=t,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{for(let{form:i}of this._forms)i.hass=t;this._custom?.forEach(({element:i})=>{i.hass=t}),this._conditionEditors?.forEach(({editor:i})=>{i.hass=t})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,us().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let t=document.createElement("p");t.setAttribute("role","alert"),t.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(t),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(t){Ge(this._config,t)||(this._config=t,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0})))}_details(t,n,i){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let a=document.createElement("summary");return a.textContent=n,r.append(a),t.append(r),r}_form(t,n,i,r,a={}){let s=document.createElement("ha-form");s.hass=this._hass,s.schema=n.map(o=>Array.isArray(o)?ui(o[0],this._language,o[1]):ui(o,this._language));for(let o of s.schema)o.selector.icon&&cn(i()[o.name])&&(o.selector={text:{multiline:!0}});s.computeLabel=o=>a[o.name]??o.label,s.addEventListener("value-changed",o=>{if(o.stopPropagation(),o.target!==s||!o.detail?.value)return;let l=i(),c=l;for(let{name:d}of s.schema){let p=Ur(l,d),h=o.detail.value[d];h===void 0&&(p===void 0||!Object.hasOwn(dt(s),d))||p==null&&(h===""||h===!1)||Ge(p,h)||(c=cs(c,d,h))}c!==l&&r(c)}),this._forms.push({form:s,read:i}),t.append(s)}_nested(t,n,i,r,a,s){let o=this._details(t,ui(n,this._language).label,i+n),l=()=>r()[n]||{},c=d=>{let p={...r()};Ne(p,n,Object.keys(d).length?d:void 0),a(p)};if(n==="range"){let d=()=>this._rangeDraft??l();this._form(o,s,d,p=>{let h=!!p.entity;try{It({...r(),range:p})}catch{h=!1}h?(this._rangeDraft=void 0,c(p)):(this._rangeDraft=p,this._render())}),this._button(o,Je.remove[this._language],()=>{this._rangeDraft=void 0,c({}),this._render()})}else this._form(o,s,l,c);return{group:o,get:l,update:c}}_thresholds(t,n,i,r){let{group:a,get:s,update:o}=this._nested(t,"color_thresholds",n,i,r,["enabled","entity","transition","threshold_background"]),l=()=>Array.isArray(s().values)?s().values:[],c=d=>{this._structure=void 0,o({...s(),values:d})};for(let[d,p]of l().entries()){let h=this._details(a,String(p.value??d+1),n+"threshold"+d);this._form(h,["value","color"],()=>l()[d],m=>o({...s(),values:l().map((y,g)=>g===d?m:y)})),this._button(h,Je.remove[this._language],()=>c(l().filter((m,y)=>y!==d)),{icon:"mdi:delete-outline"})}this._button(a,this._language?"Add threshold":"Ajouter un seuil",()=>{let d=l().length;c([...l(),{}]);let p=this.shadowRoot.querySelector('details[data-key="'+n+"threshold"+d+'"]');p&&(p.open=!0)})}_button(t,n,i,{icon:r,disabled:a}={}){let s=document.createElement("button");if(s.type="button",s.disabled=!!a,s.title=n,r){s.setAttribute("aria-label",n);let o=document.createElement("ha-icon");o.icon=r,s.append(o)}else s.textContent=n;s.addEventListener("click",i),t.append(s)}_roomMeasurements(t,n,i,r){let a=s=>Je[s][this._language];for(let s of["temperature_entity","humidity_entity"]){let o=this._details(t,a(s),s);this._form(o,[s],n,i,{[s]:this._language?"Sensor":"Capteur"});let l=[...r].filter(([,c])=>c===s);for(let[c]of l){let d=()=>pi(this._config.sub_buttons[c]),p=d(),h=l.length===1?o:this._details(o,di(p,this._hass,a(s)),s+c),m=y=>{let g=[...this._config.sub_buttons];g[c]=y,i({...this._config,sub_buttons:g})};this._form(h,["show_state","icon"],d,m),this._form(this._details(h,a("actions"),s+c+"actions"),ht,d,m)}}}_visibility(t,n,i,r,a=!1){let s=this._details(t,Je.activity_visibility[this._language],n+"visibility");a&&hi(i().visibility)!=="custom"&&this._form(s,["visibility_preset"],i,r);let o=!1,l=async()=>{if(!s.open||o)return;o=!0;try{await ps()}catch{if(s.isConnected){let d=document.createElement("p");d.textContent=this._language?"The conditions editor is unavailable.":"L’éditeur de conditions est indisponible.",s.append(d)}return}if(!s.isConnected)return;let c=document.createElement("ha-card-conditions-editor");c.addEventListener("value-changed",d=>{if(d.target!==c||!Array.isArray(d.detail?.value))return;d.stopPropagation();let p={...i()},h=p.visibility,m=[...d.detail.value];for(let[y,g]of(Array.isArray(h)?h:[h]).entries())g?.condition==="template"&&m.splice(y,0,g);Ne(p,"visibility",m.length?m:void 0),r(p)}),s.append(c),this._conditionEditors.push({editor:c,read:i}),this._refreshConditions()};s.addEventListener("toggle",l),l()}_refreshConditions(){for(let{editor:t,read:n}of this._conditionEditors??[]){t.hass=this._hass;let i=n().visibility??n().conditions,r=(Array.isArray(i)?i:i?[i]:[]).filter(a=>a?.condition!=="template");Ge(t.conditions,r)||(t.conditions=structuredClone(r))}}_list(t,n,i){let r=n==="items"&&fe(this._config)==="navigation",a=n==="items"&&!r,s=this._config[n]||[];if(!Array.isArray(s))return;let o=h=>Je[h][this._language],l=document.createElement("section"),c=document.createElement("h3");c.textContent=o(r?"links":n),l.append(c),t.append(l);let d=a&&this._draft,p=Array.from({length:s.length+ +!!d},(h,m)=>m).filter(h=>!i.has(h));for(let[h,m]of p.entries()){let y=m>=s.length,g=()=>pi(y?this._draft:this._config[n]?.[m]),f=g(),b=o(r?"newLink":a?"newItem":"newSub"),w=this._details(l,di(f,this._hass,b),n+m);w.firstElementChild.dataset.row=String(m),y&&(w.open=!0);let A=N=>{if(a&&!N.entity){y&&(this._draft=N,this._render());return}let x=[...this._config[n]||[]];x[m]=N,y&&(this._draft=void 0),this._emit({...this._config,[n]:x})},M=fe(this._config),L={compact:[["switch","Interrupteur","Switch"],["mode_badge","Badge de mode","Mode badge"],["select","Liste","Select"]],square:[["switch","Interrupteur","Switch"],["badge","Badge","Badge"]],header:[["metric","Mesure","Reading"],["select","Liste","Select"]],room:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]],panel:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]]},S=r?["name","icon","entity","destination_mode",...un(f,"destination_mode")==="navigate"?["path"]:[]]:a?["entity","name","control","icon","image_url","secondary_text"]:["entity","name",["type",[Jr.type[0],...L[M]||[]]],"icon","show_state"];if(this._form(w,S,g,A),a&&this._visibility(w,n+m,g,A,!0),!r&&!a){let N=this._details(w,o("appearance"),n+m+"appearance");this._form(N,["show_name","show_icon","show_background","color","icon_color","background",...["compact","header"].includes(M)?["opacity"]:[],"attribute","precision","fixed_precision","numeric_only",...M==="header"?["badge_start","badge_end","badge_start_color","badge_end_color","feedback_entity","feedback_seconds","feedback_color"]:[],...M==="compact"?["group_name","image_url","width","subtitle","border_color"]:[],...M==="panel"?["active","disabled"]:[]],g,A),this._thresholds(N,n+m,g,A),this._visibility(w,n+m,g,A)}this._form(this._details(w,o("actions"),n+m+"actions"),r&&un(f,"destination_mode")==="navigate"?ht.slice(1):ht,g,A);let C=document.createElement("div");C.className="tools",w.append(C);let u=N=>{if(y){this._draft=void 0,this._render();return}let x=[...this._config[n]];if(N){let T=p[h+N];[x[m],x[T]]=[x[T],x[m]]}else x.splice(m,1);this._structure=void 0,this._emit({...this._config,[n]:x})};y||(this._button(C,o("up"),()=>u(-1),{icon:"mdi:arrow-up",disabled:h===0}),this._button(C,o("down"),()=>u(1),{icon:"mdi:arrow-down",disabled:h===p.length-1})),this._button(C,o("remove"),()=>u(0),{icon:"mdi:delete-outline"})}this._button(l,o(r?"addLink":a?"addItem":"addSub"),()=>{if(a)this._draft={},this._render();else{let h=[...this._config[n]||[],{}];this._emit({...this._config,[n]:h});let m=this.shadowRoot.querySelector('summary[data-row="'+(h.length-1)+'"]');m&&(m.parentElement.open=!0,m.focus())}},{disabled:!!d})}_component(t,n,i){let r=document.createElement(n);r.addEventListener("value-changed",a=>{if(a.target!==r)return;if(a.stopPropagation(),!i){this._emit(a.detail.value);return}let s={...this._config};Ne(s,i,a.detail.value),this._emit(s)}),this._custom.push({element:r,option:i}),t.append(r)}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let t=this._config,n=fe(t),i=n==="activities",r=n==="navigation",a=i||r?"items":"sub_buttons",s=["compact","square"].includes(n),o=["weather","wind_rose","flow","energy_balance","daily_history"].includes(n);i||(this._draft=void 0);let l=t[a],c=new Map;if(n==="room"&&Array.isArray(l))for(let b of St(t)){let w=ct(b);w&&c.set(b.index-1,w)}let d=b=>i&&hi(b?.visibility)==="custom",p=Cr(n,t),h=["compact","header","panel"].includes(n)||t.pin!=null,m=["header","navigation"].includes(n)||t.reactions!=null,y=JSON.stringify([this._language,n,t.mode,p,h,m,n==="header"&&!!t.entity,t.media_layout,t.entity?.startsWith("media_player."),t.color_thresholds?.values?.length,cn(t.icon),Array.isArray(l)?l.map((b,w)=>[d(b),r&&!!b?.tap_action&&b.tap_action.action!=="navigate",cn(b?.icon),b?.color_thresholds?.values?.length,c.get(w)]):typeof l,this._draft&&d(this._draft)]),g=()=>this._config,f=b=>this._emit(b);if(this._structure!==y){this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(S=>S.dataset.key)),this._structure=y,this._forms=[],this._custom=[],this._conditionEditors=[];let b=document.createElement("style");b.textContent=":host{display:block;color:var(--primary-text-color)}ha-form,section,details{display:block;margin-block:8px}details{border:1px solid var(--divider-color);border-radius:12px;padding:8px 12px}summary{cursor:pointer;min-height:32px;line-height:32px}summary[data-row]{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}h3{font-size:1rem;font-weight:600;margin:16px 0 4px}.tools{display:flex;gap:4px;justify-content:flex-end}button{min-height:40px;padding:4px 12px;border:0;border-radius:12px;background:var(--secondary-background-color);color:var(--primary-text-color);font:inherit;cursor:pointer}button:disabled{opacity:.42;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color)}button ha-icon{--mdc-icon-size:18px}";let w=document.createElement("div");this.shadowRoot.replaceChildren(b,w);let A=S=>Je[S][this._language];i?this._form(w,["name","hide_empty"],g,f):r||["flow","energy_balance"].includes(n)?this._form(w,["name"],g,f):["daily_history","weather","wind_rose"].includes(n)?this._form(w,["entity","name"],g,f):n==="header"&&!t.entity?this._form(w,["name","icon"],g,f):n==="hue"&&t.mode==="scene"?this._form(w,["entity","name"],g,f):this._form(w,["entity","name","icon"],g,f);let M=Lr(n,t);if(M.length&&this._form(w,M,g,f),n==="room"&&this._roomMeasurements(w,g,f,c),o&&this._component(w,"signature-data-editor"),s){let S=n==="square"?["square_mode","auto_height"]:["compact_mode","value_style","controls"];this._form(w,S,g,f)}if(p.length){let S=this._details(w,A("appearance"),"appearance");this._form(S,p.filter(C=>C!=="color_thresholds"),g,f),p.includes("color_thresholds")&&this._thresholds(S,n,g,f)}if(!i&&!r&&n!=="daily_history"&&this._form(this._details(w,A("actions"),"actions"),n==="panel"?[...ht,"value_tap_action"]:ht,g,f),n==="compact"){let S=this._details(w,A("controls"),"compact-controls");this._form(S,["commands_only","presence_indicators","control_layout","sub_button_layout","sub_button_columns","sub_buttons_position","flat_button_padding"],g,f),this._nested(S,"range",n,g,f,["entity","min","max","step","unit","label","end_value","color"]),this._nested(S,"fill",n,g,f,["enabled","reference_entity","max"]),this._nested(S,"icon_actions",n,g,f,["label",...ht])}if(n!=="daily_history"){let S=this._details(w,this._language?"Alerts":"Alertes","alert-manager");this._form(S,["alert_badge"],g,f)}!o&&(n!=="hue"||t.mode==="animation")&&this._list(w,a,c);for(let S of[...h?["pin"]:[],...m?["reactions"]:[]]){let C=this._details(w,A(S),S),u=()=>{!C.open||C.children.length>1||(this._component(C,"signature-"+S+"-editor",S),this._refreshCustom())};C.addEventListener("toggle",u),u()}}for(let{form:b,read:w}of this._forms){let A={},M=w();for(let{name:L}of b.schema){let S=Ur(M,L);S!==void 0&&(A[L]=S)}$e(b,A)}this._refreshCustom(),this._refreshConditions();for(let b of this.shadowRoot.querySelectorAll("summary[data-row]")){let w=pi(l?.[Number(b.dataset.row)]||this._draft);b.textContent=di(w,this._hass,Je[r?"newLink":i?"newItem":"newSub"][this._language]),b.title=b.textContent}}_refreshCustom(){this._custom?.forEach(({element:t,option:n})=>{t.hass=this._hass,n&&(t.cardConfig=this._config),t.value=n?this._config[n]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",fi);var Gr=`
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
${rt}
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
  --width:420px;--bottom:16px;--margin:24px;--blur:18px;--opacity:45%;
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

.structure-header .item[data-feedback] { background:color-mix(in srgb,var(--feedback-color,var(--primary-color)) 36%,var(--surface))!important }
.tile-buttons .item { height:48px;min-width:48px;border-radius:var(--signature-card-border-radius,22px) }
.tile-buttons .item:has(>.caption[hidden]):not(.select-item) { width:48px;padding:0 }
.tile-buttons .item:has(>.caption[hidden]):not(.select-item)>.glyph { width:100%;height:100%;border-radius:inherit }
.tile-buttons .item[data-badge-start]::before,.tile-buttons .item[data-badge-end]::after {
  position:absolute;bottom:0;min-width:17px;height:17px;padding:0 3px;border-radius:9px;color:var(--primary-text-color);
  border:1px solid var(--badge-color);background:var(--surface);font:600 10px/15px sans-serif;text-align:center;pointer-events:none
}
.tile-buttons .item[data-badge-start]::before { content:attr(data-badge-start);inset-inline-start:0;--badge-color:var(--badge-start) }
.tile-buttons .item[data-badge-end]::after { content:attr(data-badge-end);inset-inline-end:0;--badge-color:var(--badge-end) }
@container(max-width:600px){
  .page.tile-buttons .group {display:flex;justify-content:flex-start;gap:clamp(2px,2cqw,6px)}
  .page.tile-buttons .group>.item {flex:0 0 auto;min-width:0}
  .page.tile-buttons .item:has(>.caption[hidden]):not(.select-item) {width:clamp(34px,12cqw,44px);height:clamp(34px,12cqw,44px)}
  .page.tile-buttons .group>.select-item {flex:1 0 auto;min-width:68px}
}

`;var pn=new WeakMap,gi=new WeakMap,Zr={action:"none"},Xr={action:"more-info"};function ms(e,t,n,i){let r=Number(e??t);return Number.isFinite(r)?Math.min(i,Math.max(n,r)):t}function hs(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function fs(e,t){let n=new URL(t),i=s=>s.replace(/\/+$/,"")||"/",r=i(n.pathname),a=-1;for(let[s,o]of e.entries()){let l=hs(o);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===r)return s;a<0&&c.split("/")[1]&&c.split("/")[1]===r.split("/")[1]&&(a=s)}return a}function yi(e){return((fe(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?Xr:Zr)}))}function gs(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function bi(e){let{page:t,card:n}=e;if(!t)return;let i=0,r=e.floating?n.getBoundingClientRect().height:0;if(r){let s=parseFloat(getComputedStyle(n).insetBlockEnd)||0,o=t.parentElement,l=o?.id==="view"&&parseFloat(getComputedStyle(o).paddingBlockEnd)||0;i=Math.max(0,r+s+12-l)}let a=gi.get(t);if(!a&&i){let s=_("div");s.setAttribute("aria-hidden","true"),s.style.cssText="display:block;flex:none;pointer-events:none",a={spacer:s,bars:new Map},gi.set(t,a)}if(a){if(i?a.bars.set(e,i):a.bars.delete(e),!a.bars.size){a.spacer.remove(),gi.delete(t);return}a.spacer.style.blockSize=Math.max(...a.bars.values())+"px",a.spacer.parentElement!==t&&t.append(a.spacer)}}function Yr(e){if(!e.visible)return;let t=fs(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let r=e.rows[i.index].control;n===t?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")}}function bs(e){let t=()=>Yr(e),n=["location-changed","popstate","hashchange"];for(let s of n)window.addEventListener(s,t);let{panel:i,page:r}=gs(e.root.host);e.page=r;let a=()=>{if(i){let s=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",s.left+"px"),e.card.style.setProperty("--panel-width",s.width+"px")}bi(e)};e.stopRoutes=()=>{for(let s of n)window.removeEventListener(s,t);r&&window.removeEventListener("resize",a),e.floating=!1,bi(e)},i&&(a(),e.observer=new ResizeObserver(a),e.observer.observe(i),r&&(e.observer.observe(e.card),window.addEventListener("resize",a)))}function ys(e,t,n){let i=_("style");i.textContent=Gr;let r=t==="navigation",a=_("ha-card",r?"structure-nav":"structure-header"),s=_(r?"nav":"div",r?"":n,a),o={root:e,card:a,frame:s,rows:[],rules:new Map,layout:t,variant:n};if(!r){let l=_(n==="section"?"h2":"h1","heading",s);o.heading=_("button","",l),o.headingArt=_("span","glyph",o.heading),o.headingText=_("span","label",o.heading),o.headingAlert=_("span","status",o.heading)}return o.group=_("div","group",s),r&&(o.empty=_("span","empty",s)),e.replaceChildren(i,a),pn.set(e,o),r&&bs(o),o}function xs(e){let t=_("button","item",e.group),n=_("span","glyph",t),i=_("span","caption",t),r=_("span","status",t);return{control:t,art:n,caption:i,badge:r}}function vs(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=He(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function Qr(e,t,n,i){let r=t.states?.[n],a=i.icon??r?.attributes?.icon,s=i.show_icon!==!1&&!!(a||n);e.hidden=!s,s&&((e._icon!==a||e._entity!==n||!e.firstChild)&&(e._icon=a,e._entity=n,e.replaceChildren(a?pe(a):je(t,n,{}))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=r))}function ea(e,t,n,i){let r=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],a=r.length&&le(t,{alert_manager:n},r);e.hidden=!a,!a&&e.firstChild&&e.replaceChildren(),a&&e.replaceChildren(a)}function ws(e,t,n,i,r){let{hass:a,root:s,config:o}=e,l=n.entity,c=a.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";vs(e,t,d),t.item=n,t.control.dataset.pinIndex=String(r+1);let p=t.selector?.el||t.control;p.dataset.classes=n.css_class||"",n.feedback_color?p.style.setProperty("--feedback-color",$(n.feedback_color)):p.style.removeProperty("--feedback-color");for(let f of["start","end"]){let b=n["badge_"+f];b!==void 0&&String(b).trim()?p.setAttribute("data-badge-"+f,String(b).trim()):p.removeAttribute("data-badge-"+f),p.style.setProperty("--badge-"+f,$(n["badge_"+f+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let f=Date.parse(a.states?.[n.feedback_entity]?.state),b=f+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let w=Number.isFinite(f)&&f<=Date.now()&&b>0;p.toggleAttribute("data-feedback",w),w&&(t.feedbackTimer=setTimeout(()=>p.removeAttribute("data-feedback"),b))}else p.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let h=n.name??c?.attributes?.friendly_name??"",m=n.show_state||n.attribute||d?Ue(a,l,n):"",y=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?h:"",m].filter(Boolean).join(" · ");W(t.caption,y),t.caption.hidden=!y;let g=[h||(i?n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",g),t.control.title=g,Qr(t.art,a,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),d&&t.selector.update(a,l,g),!i){Ae(t.art,{...n,show_background:!1},a,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let f=n.color_thresholds?t.art.style.color:$(n.background||n.color,"");p.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:f?`color-mix(in srgb, ${f} 16%, var(--surface))`:"",p.style.opacity=n.opacity==null?"":String(ms(n.opacity,1,0,1))}d||(ee(t.control,a,s.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),ea(t.badge,a,vt(o.alert_manager,n.alert_manager),l)}function _s(e,t){if(e.connection!==e.hass.connection){for(let a of e.rules.values())a.release();e.rules.clear(),e.connection=e.hass.connection}let n=new Map;function i(a,s){if(!a||a.enabled===!1)return;if(!nt(a)){if(Array.isArray(a.conditions))for(let d of a.conditions)i(d,s);return}let o=it(a,s),l=JSON.stringify(o);if(n.set(a,l),e.rules.has(l)||!e.connection?.subscribeMessage)return;let c={active:!0,release(){this.active=!1,this.stop?.()}};e.rules.set(l,c),Promise.resolve(e.connection.subscribeMessage(d=>{!c.active||d.result===c.result||(c.result=d.result,queueMicrotask(()=>{c.active&&e.root.host.isConnected&&ta(e)}))},{type:"subscribe_condition",condition:o})).then(d=>{c.active?c.stop=d:d()}).catch(()=>{})}for(let a of t)if(Array.isArray(a.visibility))for(let s of a.visibility)i(s,a.entity);let r=new Set(n.values());for(let[a,s]of e.rules)r.has(a)||(s.release(),e.rules.delete(a));return n}function ta(e){let{hass:t,config:n,card:i}=e,r=e.layout==="navigation";e.itemsConfig!==n&&(e.items=yi(n),e.itemsConfig=n);let a=e.items,s=_s(e,a),o=[];for(a.forEach((l,c)=>{let d=e.rows[c]??(e.rows[c]=xs(e)),p=ke(t,l.visibility,l.entity,h=>e.rules.get(s.get(h))?.result);p&&ws(e,d,l,r,c),(d.selector?.el||d.control).hidden=!p,p&&o.push({...l,index:c})});e.rows.length>a.length;){let l=e.rows.pop();clearTimeout(l.feedbackTimer),(l.selector?.el||l.control).remove()}if(e.group.hidden=!o.length,e.visible=o,r){e.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",l),i.hidden=!o.length&&!l,e.empty.hidden=!!o.length,!o.length&&l&&W(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let c=!l&&!i.hidden;e.floating!==c&&(e.floating=c,bi(e)),Yr(e)}else{let l=n.entity,c=n.name??t.states?.[l]?.attributes?.friendly_name??l??"";W(e.headingText,String(c)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(c)),Qr(e.headingArt,t,l,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.icon_opacity_unavailable!=null)&&Ae(e.headingArt,{...n,show_background:!1},t,l);let d=n.tap_action??(l?Xr:Zr);e.heading.disabled=d.action==="none"&&!n.hold_action&&!n.double_tap_action,ee(e.heading,t,e.root.host,l,{...n,tap_action:d}),ea(e.headingAlert,t,n.alert_manager,l)}}function na(e,t,n,i){let r=i==="header"&&t.variant==="section"?"section":"page",a=pn.get(e);(!a||a.layout!==i||a.variant!==r||a.card.parentNode!==e)&&(mn(e),a=ys(e,i,r)),a.config=t,a.hass=n,ta(a)}var ia=(e,t,n)=>na(e,t,n,"header"),ra=(e,t,n)=>na(e,t,n,"navigation");function mn(e){let t=pn.get(e);if(t){pn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect();for(let n of t.rules.values())n.release()}}function O(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Z(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function j(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&O(i,"class",t),i}function hn(e,t){let n=j("style");n.textContent=t;let i=j("ha-card");return e.replaceChildren(n,i),i}function fn(e,t,n){let i=new Set(se(n));for(let s of Object.values(n.local||{})){let o=typeof s=="string"?s:s?.entity;o&&i.add(o)}let r=[...i],a=le(t,n,r);a?(e.badge||(e.badge=j("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(a)):e.badge&&(e.badge.remove(),e.badge=void 0),ge(e.host,t,n,r)}var zt=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en",ks={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function gn(e,t){let n=e.locale?.number_format,i=n==="system"?void 0:ks[n]??zt(e);return new Intl.NumberFormat(i,{...t,useGrouping:n!=="none"})}var aa=`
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
`;var bn=new WeakMap,xi=e=>e&&!["unknown","unavailable"].includes(e.state);function Ss(e,t,n,i,r,a=r(i)){let s=Math.floor(i.getTime()/36e5)*36e5,o=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=s:r(c.date)>=a)).sort((c,d)=>c.date-d.date).slice(0,n),l=o.flatMap(c=>[R(c.temperature),R(c.templow)]).filter(c=>c!==null);return{records:o,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function As(e){let t=hn(e,aa),n=j("div","sw-canvas"),i=j("div","sw-clock"),r=j("time"),a=j("span");i.append(r,a),i.hidden=!0;let s=j("div","sw-current"),o=j("ha-icon","sw-current-icon");o.setAttribute("aria-hidden","true");let l=j("div"),c=j("div","sw-name"),d=j("div","sw-condition");l.append(c,d);let p=j("button","sw-current-temperature");p.type="button";let h=j("span"),m=j("span","sw-current-unit");p.append(h,m),s.append(o,l,p);let y=j("div","sw-current-metrics"),g=j("div","sw-toolbar"),f=j("div","sw-tabs");O(f,"role","group"),g.appendChild(f);let b=j("div","sw-forecast"),w=j("div","sw-status");O(w,"role","status");let A=j("div","sw-message"),M=j("ha-icon"),L=j("span");O(A,"role","status"),O(M,"aria-hidden","true"),A.append(M,L),A.hidden=!0;let S=j("div","sw-detail");O(S,"aria-live","polite");let C=j("span","sw-detail-title");S.appendChild(C),n.append(i,s,y,g,b,w,A,S),t.appendChild(n);let u={host:t,canvas:n,current:s,currentIcon:o,name:c,condition:d,temperature:p,temperatureValue:h,temperatureUnit:m,metrics:y,toolbar:g,tabs:f,forecast:b,status:w,detail:S,detailTitle:C,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};u.moreInfo=(T,k)=>{T.stopPropagation(),k&&ye(u.hass,e.host,k,{action:"more-info"},T.currentTarget)},p.addEventListener("click",T=>u.moreInfo(T,u.temperatureEntity)),u.stopSubscription=()=>{let T=u.subscription;T&&(T.active=!1,T.unsubscribe&&Promise.resolve(T.unsubscribe()).catch(()=>{}),u.subscription=null)},u.dispose=()=>{u.disposed=!0,u.stopSubscription(),u.connection?.removeEventListener?.("ready",u.retryForecast),clearTimeout(u.clockTimer),document.removeEventListener("visibilitychange",u.visibility),t.remove()},u.scheduleClock=()=>{if(clearTimeout(u.clockTimer),u.disposed||document.hidden)return;let T=u.layout==="strip"?6e4:36e5;u.clockTimer=setTimeout(()=>{u.render(!0),u.scheduleClock()},T-Date.now()%T+20)},u.visibility=()=>{document.hidden||u.render(!0),u.scheduleClock()},document.addEventListener("visibilitychange",u.visibility),u.retryForecast=()=>{u.phase!=="error"||u.disposed||(u.subscriptionKey=null,u.subscribe(),u.render())},u.subscribe=()=>{u.phase==="error"&&u.weather!==u.failedWeather&&(u.subscriptionKey=null);let T=[u.connection,u.entity,u.period,!!xi(u.weather),u.types.includes(u.period)];if(u.subscriptionKey&&T.every((E,z)=>E===u.subscriptionKey[z]))return;if(u.stopSubscription(),u.subscriptionKey=T,u.phase=xi(u.weather)?u.types.includes(u.period)?"loading":"unsupported":"unavailable",u.phase==="unavailable"?u.forecasts={}:u.phase==="unsupported"&&delete u.forecasts[u.period],u.phase!=="loading"||!u.connection?.subscribeMessage){u.phase==="loading"&&(u.phase="unavailable");return}let k=u.subscription={active:!0};u.connection.subscribeMessage(E=>{!k.active||u.disposed||(u.forecasts[u.period]=Array.isArray(E.forecast)?E.forecast:[],u.recordInputs=null,u.phase="ready",u.render(!0))},{type:"weather/subscribe_forecast",forecast_type:u.period,entity_id:u.entity}).then(E=>{k.active?k.unsubscribe=E:Promise.resolve(E()).catch(()=>{})}).catch(()=>{!k.active||u.disposed||(u.forecasts[u.period]=[],u.failedWeather=u.weather,u.phase="error",u.render(!0))})},u.readCurrent=T=>{let k=u.weather,E=xi(k)?T==="condition"?k.state:k.attributes?.[T]:null,z={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[T],F=k?.attributes?.[z]??(T==="humidity"?"%":"");return{value:T==="condition"?E:R(E),unit:F,entity:u.entity}},u.format=(T,k=0)=>{if(T===null)return"—";k=Math.floor(Math.max(0,Math.min(2,R(k)??0)));let E="number|"+k;return u.formatters.has(E)||u.formatters.set(E,gn(u.hass,{minimumFractionDigits:k,maximumFractionDigits:k})),u.formatters.get(E).format(Object.is(T,-0)?0:T)},u.date=(T,k)=>{let E="date|"+k;return u.formatters.has(E)||u.formatters.set(E,new Intl.DateTimeFormat(k==="key"?"en-CA":u.language,{timeZone:u.timeZone,...k==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:k==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(u.hass.locale?.time_format)?{hourCycle:u.hass.locale.time_format==="12"?"h12":"h23"}:{}}:k==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:k==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),u.formatters.get(E).format(T)},u.conditionName=T=>T?u.hass.localize?.("component.weather.entity_component._.state."+T)||u.labels.conditions[T]||T:u.labels.unavailable;let N={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};u.icon=(T,k)=>{O(T,"icon","mdi:"+(N[k]||"weather-cloudy")),T.style.color=["sunny","partlycloudy","clear-night"].includes(k)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(k)?"var(--sw-rain)":"var(--sw-cloud)"};let x={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return u.render=(T=!1)=>{if(u.disposed)return;let k=new Date,E=u.layout==="strip"&&u.options.message_entity?u.hass.states[u.options.message_entity]?.state?.trim():"",z=E&&E!=="unknown"&&E!=="unavailable"?E:"",F=[z,u.optionsKey,u.weather,u.language,u.numberFormat,u.timeZone,u.hass.locale?.time_format,u.hass.config?.unit_system?.temperature,u.forecasts[u.period],u.period,u.phase,u.selected,Math.floor(k.getTime()/36e5)];if(!T&&u.inputs&&F.length===u.inputs.length&&F.every((I,D)=>I===u.inputs[D]))return;if(u.inputs=F,n.classList.toggle("message-slot",u.layout==="strip"&&!!u.options.message_entity),A.hidden=!z,Z(L,z),z){A.title=z;let D=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(z)?"mdi:cake-variant-outline":"mdi:message-text-outline";M.icon!==D&&(M.icon=D)}i.hidden=u.layout!=="strip",i.hidden||(Z(r,u.date(k,"hour")),r.dateTime=k.toISOString(),Z(a,u.date(k,"shortdate")));let V=u.layout!=="strip"&&(u.options.show_current??u.layout==="summary");if(u.current.hidden=!V,n.style.height=u.layout==="strip"&&Number.isFinite(u.options.strip_height)?u.options.strip_height+"px":"",O(n,"data-layout",u.layout),O(n,"aria-label",u.options.name||u.configName||u.labels.weather),V){let I=u.readCurrent("temperature"),D=u.readCurrent("condition");Z(u.name,u.options.name||u.configName||u.weather?.attributes?.friendly_name||u.labels.weather),Z(u.condition,u.conditionName(D.value)),u.icon(u.currentIcon,D.value),Z(u.temperatureValue,u.format(I.value,1)),Z(u.temperatureUnit,I.value===null?"":I.unit),u.temperatureEntity=I.entity,O(u.temperature,"aria-label",u.labels.temperature+" · "+u.temperatureValue.textContent+" "+u.temperatureUnit.textContent)}let ne=new Set(["humidity","wind_speed"]),X=[...ne].join("|");Object.entries(u.metricNodes).forEach(([I,D])=>{D.el.hidden=!V||!ne.has(I)});for(let I of ne){let D=u.metricNodes[I];if(!D){let U=j("button","sw-metric");U.type="button";let ae=j("ha-icon");O(ae,"icon","mdi:"+x[I]),O(ae,"aria-hidden","true");let Te=j("span");U.append(ae,Te),u.metrics.appendChild(U),D=u.metricNodes[I]={el:U,value:Te},U.addEventListener("click",Ie=>u.moreInfo(Ie,D.entity))}let B=u.readCurrent(I);D.el.hidden=!V||B.value===null,D.entity=B.entity,Z(D.value,typeof B.value=="string"?B.value:u.format(B.value,0)+(B.value===null||!B.unit?"":" "+B.unit)),O(D.el,"aria-label",u.labels[I]+" · "+D.value.textContent),O(D.el,"title",u.labels[I]),u.metricOrder!==X&&u.metrics.appendChild(D.el)}u.metricOrder=X,u.metrics.hidden=!V||!Object.values(u.metricNodes).some(I=>!I.el.hidden);for(let[I,D]of Object.entries(u.tabNodes))D.hidden=u.layout!=="summary"||!u.types.includes(I);for(let I of u.types){if(!u.tabNodes[I]){let B=j("button","sw-tab");B.type="button",u.tabs.appendChild(B),u.tabNodes[I]=B,B.addEventListener("click",U=>{U.stopPropagation(),u.period!==I&&(u.period=I,u.selected=0,u.selectedDate=null,u.subscribe(),u.render(!0))})}let D=u.tabNodes[I];Z(D,u.labels[I]),O(D,"aria-pressed",u.period===I),D.hidden=u.layout!=="summary"}u.tabs.hidden=u.layout!=="summary"||u.types.length<2,u.toolbar.hidden=u.tabs.hidden,O(u.tabs,"aria-label",u.labels.forecast);let Y=u.weather?.attributes?.temperature_unit||u.hass.config?.unit_system?.temperature||"",G=u.date(k,"key"),ie=z?Math.min(u.count,2):u.count,ve=[u.forecasts[u.period],u.period,u.timeZone,ie,Math.floor(k.getTime()/36e5),["loading","ready"].includes(u.phase)];if(!u.recordInputs||ve.some((I,D)=>I!==u.recordInputs[D])){let I=ve[5]?u.forecasts[u.period]||[]:[];u.recordCache=Ss(I,u.period,ie,k,D=>u.date(D,"key"),G),u.recordInputs=ve}let{records:J,minimum:re,maximum:Ce}=u.recordCache;if(u.selectedDate){let I=J.findIndex(D=>D.datetime===u.selectedDate);u.selected=I<0?0:I}u.selected=Math.min(u.selected,Math.max(0,J.length-1)),u.selectedDate=J[u.selected]?.datetime||null,u.records=J;let we=Ce-re;if(J.forEach((I,D)=>{let B=u.entries[D];if(!B){let _e=j("button","sw-entry");_e.type="button";let gt=j("span","sw-entry-label"),v=j("ha-icon","sw-entry-icon");O(v,"aria-hidden","true");let P=j("span","sw-high"),K=j("span","sw-low"),q=j("span","sw-range"),te=j("span","sw-range-fill"),be=j("span","sw-range-point");O(q,"aria-hidden","true"),q.append(te,be),_e.append(gt,v,P,K,q),u.forecast.appendChild(_e),B=u.entries[D]={el:_e,label:gt,icon:v,high:P,low:K,range:q,fill:te,point:be},_e.addEventListener("click",Pe=>{Pe.stopPropagation(),u.selected=D,u.selectedDate=u.records[D]?.datetime,u.render(!0),u.layout==="strip"&&u.moreInfo(Pe,u.entity)})}let U=R(I.temperature),ae=R(I.templow),Te=u.date(I.date,"key")===G?u.labels.today:u.date(I.date,"day"),Ie=u.period==="hourly"?u.date(I.date,"hour"):Te+(u.period==="twice_daily"?`
`+(I.is_daytime===!1?u.labels.night:u.labels.day):"");Z(B.label,Ie),u.icon(B.icon,I.condition),Z(B.high,u.format(U,u.precision)+(U===null?"":"°")),Z(B.low,u.period==="hourly"?"":u.format(ae,u.precision)+(ae===null?"":"°")),B.low.hidden=u.period==="hourly"&&u.layout!=="ranges",B.el.hidden=!1;let ze=U!==null&&ae!==null&&U!==ae;B.fill.hidden=!ze,B.point.hidden=ze||U===null,B.fill.style.left=(Math.min(U??0,ae??0)-re)/we*100+"%",B.fill.style.width=Math.abs((U??0)-(ae??0))/we*100+"%",B.point.style.left=((U??0)-re)/we*100+"%",O(B.el,"aria-pressed",D===u.selected),O(B.el,"aria-label",u.date(I.date,"full")+(u.period==="hourly"?" "+u.date(I.date,"hour"):u.period==="twice_daily"?" "+(I.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(I.condition)+" · "+u.labels.maximum+" "+B.high.textContent+(u.period==="hourly"?"":" · "+u.labels.minimum+" "+B.low.textContent)+" "+Y)}),u.entries.slice(J.length).forEach(I=>{I.el.hidden=!0}),u.forecast.hidden=!J.length,u.status.hidden=!!J.length,Z(u.status,u.labels[u.phase]||u.labels.empty),u.detail.hidden=u.layout==="strip"||u.options.show_details===!1||!J.length,J.length){let I=J[u.selected];Z(u.detailTitle,(u.period==="hourly"?u.date(I.date,"hour"):u.date(I.date,"full"))+(u.period==="twice_daily"?" · "+(I.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(I.condition));let D={precipitation_probability:{icon:"water-outline",unit:"%",name:u.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:u.weather?.attributes?.precipitation_unit||"",name:u.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:u.weather?.attributes?.wind_speed_unit||"",name:u.labels.wind_speed}};for(let[B,U]of Object.entries(D)){let ae=u.detailNodes[B];if(!ae){let Ie=j("span","sw-detail-metric"),ze=j("ha-icon"),_e=j("span");O(ze,"icon","mdi:"+U.icon),O(ze,"aria-hidden","true"),Ie.append(ze,_e),S.appendChild(Ie),ae=u.detailNodes[B]={el:Ie,value:_e}}let Te=R(I[B]);ae.el.hidden=Te===null,Z(ae.value,u.format(Te,U.precision)+(Te===null||!U.unit?"":" "+U.unit)),O(ae.el,"aria-label",U.name+" · "+ae.value.textContent),O(ae.el,"title",U.name)}}},u}function oa(e){bn.get(e)?.dispose(),bn.delete(e)}function sa(e,t,n){let i=bn.get(e),r=!i;i||(i=As(e),bn.set(e,i));let a=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,R(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,R(i.options.precision)??0)));let s=zt(n),o=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[s,o,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=s,i.numberFormat=o,i.timeZone=l;let d=s.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let p=i.options.entity||t.entity,h=n.connection;(i.entity!==p||i.connection!==h)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=p,i.connection=h,i.period=null,h?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[p];let m=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,y])=>m&y).map(([y])=>y),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),fn(i,n,t),(r||a!==i.layout)&&i.scheduleClock()}var la=`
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

`;var yn=new WeakMap;function Cs(e,t){let n=R(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function ca(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let r of e){let a=R(r.lu??r.lc),s=a===null?Date.parse(r.last_updated||r.last_changed):a*1e3;Number.isFinite(s)&&(n.length&&n[n.length-1].time>s&&(i=!1),n.push({time:s,value:t(r.s??r.state)}))}return i?n:n.sort((r,a)=>r.time-a.time)}function zs(e,t,n,{directionEntity:i,speedEntity:r,offset:a=0,speedFactor:s=null,calmThreshold:o=0}){let l=ca(e?.[i],S=>Cs(S,a)),c=r?ca(e?.[r],R):[],d=Array(16).fill(0),p=Array.from({length:16},()=>Array(4).fill(0)),h=Array(16).fill(0),m=Array(16).fill(null),y=0,g=0,f=t,b=null,w=null,A=0,M=0;for(;f<n;){for(;y<l.length&&l[y].time<=f;)b=l[y++].value;for(;g<c.length&&c[g].time<=f;)w=c[g++].value;let S=Math.min(n,l[y]?.time??n,c[g]?.time??n),C=S-f;if(!r||w!==null&&w>=0){if(r&&w<=o)A+=C;else if(b!==null){let u=Math.round(b/22.5)%16;if(d[u]+=C,M+=C,r&&C>0&&(h[u]+=w*C,m[u]=Math.max(m[u]??w,w),s!==null)){let N=w*s;p[u][N<5?0:N<10?1:N<20?2:3]+=C}}}f=S}let L=M?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:p,speedTotals:h,speedMaxima:m,wind:M,calm:A,covered:M+A,dominant:L,start:t,end:n}}function Es(e){let t=hn(e,la),n=j("div","swr-card"),i=j("div","swr-toolbar"),r=j("div","swr-tabs");O(r,"role","group"),i.append(r);let a=j("div","swr-chart"),s=j("svg","swr-svg",!0);O(s,"viewBox","0 0 320 320"),O(s,"role","group");for(let k of[39,79,118]){let E=j("circle","swr-grid",!0);O(E,"cx",160),O(E,"cy",160),O(E,"r",k),s.append(E)}let o=j("path","swr-grid",!0);O(o,"d","M 160 42 V 278 M 42 160 H 278"),s.append(o);let l=Array.from({length:16},()=>Array.from({length:4},(k,E)=>{let z=j("path","swr-band swr-band-"+E,!0);return O(z,"aria-hidden",!0),s.append(z),z})),c=Array.from({length:16},()=>{let k=j("path","swr-sector",!0);return O(k,"role","button"),s.append(k),k}),d=[[160,22],[298,160],[160,298],[22,160]].map(([k,E])=>{let z=j("text","swr-cardinal",!0);return O(z,"x",k),O(z,"y",E),s.append(z),z}),p=j("div","swr-tooltip");O(p,"role","status"),p.hidden=!0,a.append(s,p);let h=j("div","swr-legend");O(h,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((k,E)=>{let z=j("div","swr-legend-item"),F=j("span","swr-swatch swr-band-"+E),V=j("span");return O(F,"aria-hidden",!0),Z(V,k),z.append(F,V),h.append(z),V}),y=j("div","swr-legend-unit");Z(y,"km/h"),h.append(y);let g=j("div","swr-status");O(g,"role","status");let f=j("div","swr-footer"),b=j("div"),w=j("div","swr-frequency"),A=j("div","swr-calm"),M=j("div","swr-label"),L=j("div","swr-value");b.append(M,L);let S=j("div","swr-label"),C=j("div","swr-value");w.append(S,C);let u=j("div","swr-label"),N=j("div","swr-value");A.append(u,N),f.append(b,w,A),n.append(i,a,h,g,f),t.append(n);let x={host:t,canvas:n,toolbar:i,tabs:r,chart:a,svg:s,sectors:c,bands:l,cardinals:d,tooltip:p,legend:h,legendLabels:m,status:g,footer:f,dominantLabel:M,dominantValue:L,frequencyLabel:S,frequencyValue:C,calm:A,calmLabel:u,calmValue:N,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};x.clearTimer=()=>{clearTimeout(x.timer),x.timer=null},x.active=()=>!x.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let T=x.active();return x.resize=new ResizeObserver(()=>{let k=x.active();T!==k&&(T=k,k?x.load():x.clearTimer())}),x.resize.observe(t),x.schedule=()=>{if(x.clearTimer(),x.active()&&x.directionEntity&&typeof x.hass.callWS=="function"){let k=x.cache.get(x.period),E=x.retryAt||(k?.loadedAt||Date.now())+x.refresh*1e3,z=x.inFlight?x.refresh*1e3:Math.max(1e3,E-Date.now());x.timer=setTimeout(()=>{x.active()&&x.load()},z)}},x.dispose=()=>{x.disposed=!0,x.generation++,x.clearTimer(),x.cache.clear(),x.resize.disconnect(),x.connection?.removeEventListener?.("ready",x.retryHistory),document.removeEventListener("visibilitychange",x.visibility),t.remove()},x.retryHistory=()=>{x.phase!=="error"||x.disposed||(x.retryAt=0,x.load())},x.visibility=()=>{document.hidden?x.clearTimer():x.active()&&x.load()},document.addEventListener("visibilitychange",x.visibility),n.addEventListener("click",k=>{k.stopPropagation()}),a.addEventListener("click",k=>{c.includes(k.target)||(x.selected=null,x.hovered=null,x.render())}),c.forEach((k,E)=>{let z=()=>{x.hovered=null,x.selected=x.selected===E?null:E,x.render()};k.addEventListener("pointerenter",F=>{F.pointerType!=="touch"&&(x.hovered=E,x.render())}),k.addEventListener("pointerleave",()=>{x.hovered=null,x.render()}),k.addEventListener("click",F=>{F.stopPropagation(),z()}),k.addEventListener("keydown",F=>{F.key==="Enter"||F.key===" "?(F.preventDefault(),F.stopPropagation(),z()):F.key==="Escape"&&(x.selected=null,x.hovered=null,x.render())})}),x.load=async()=>{if(x.clearTimer(),!x.active())return;if(!x.directionEntity||typeof x.hass.callWS!="function"){x.phase="configuration",x.render();return}let k=x.period,E=x.cache.get(k);if(E&&Date.now()-E.loadedAt<x.refresh*1e3){x.phase="ready",x.render(),x.schedule();return}if(x.retryAt>Date.now()){x.render(),x.schedule();return}if(x.inFlight){x.schedule();return}let z=++x.generation,F=Date.now(),V=F-k*36e5;x.inFlight=!0,x.phase=E?"ready":"loading",x.render();try{let ne=await x.hass.callWS({type:"history/history_during_period",start_time:new Date(V).toISOString(),end_time:new Date(F).toISOString(),entity_ids:[...new Set([x.directionEntity,x.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(x.disposed||z!==x.generation)return;x.cache.set(k,{data:zs(ne,V,F,x),loadedAt:Date.now()}),x.retryAt=0,x.phase="ready"}catch{if(x.disposed||z!==x.generation)return;x.phase="error",x.retryAt=Date.now()+x.refresh*1e3}finally{!x.disposed&&z===x.generation&&(x.inFlight=!1,x.render(),x.schedule())}},x.format=k=>x.number.format(k),x.duration=(k,E=!1)=>{let z=Math.round(k/6e4);return z<60?x.format(z)+" min":x.format(Math.floor(z/60))+" h"+(z%60?" "+(E?x.format(z%60).padStart(2,x.format(0)):x.format(z%60)+" min"):"")},x.sectorPath=(k,E,z=6)=>{let F=(X,Y)=>{let G=(Y-90)*Math.PI/180;return[160+X*Math.cos(G),160+X*Math.sin(G)].map(ie=>ie.toFixed(2)).join(" ")},V=k*22.5-9.5,ne=k*22.5+9.5;return"M "+F(z,V)+" L "+F(E,V)+" A "+E.toFixed(2)+" "+E.toFixed(2)+" 0 0 1 "+F(E,ne)+" L "+F(z,ne)+" A "+z.toFixed(2)+" "+z.toFixed(2)+" 0 0 0 "+F(z,V)+" Z"},x.render=()=>{if(x.disposed)return;let k=[x.phase,x.period,x.cache.get(x.period)?.loadedAt,x.selected,x.hovered,x.formatKey,x.inFlight,x.showPeriodButtons].join("|");if(x.renderKey===k)return;x.renderKey=k,i.hidden=!x.showPeriodButtons,Z(M,x.labels.dominant),Z(S,x.labels.frequency),Z(u,x.labels.calmShort),A.hidden=!x.speedEntity,O(f,"data-has-calm",!!x.speedEntity),O(r,"aria-label",x.labels.period),O(s,"aria-label",x.labels.rose),[1,24,168].forEach((X,Y)=>{let G=x.tabNodes[Y];G||(G=j("button","swr-tab"),G.type="button",r.append(G),x.tabNodes[Y]=G,G.addEventListener("click",ie=>{ie.stopPropagation(),x.period!==X&&(x.period=X,x.selected=null,x.hovered=null,x.generation++,x.inFlight=!1,x.retryAt=0,x.load())})),Z(G,x.labels.tabs[Y]),O(G,"aria-pressed",x.period===X)}),d.forEach((X,Y)=>Z(X,x.labels.cardinals[Y]));let E=x.cache.get(x.period),z=E?.data,F=x.phase==="ready"&&z?.wind>0;a.hidden=!F,g.hidden=F,p.hidden=!0;let V=F&&x.speedEntity&&x.speedFactor!==null;if(h.hidden=!V,O(s,"data-speed-bands",!!V),O(h,"aria-label",x.labels.speedBands),O(n,"aria-busy",!!x.inFlight),Z(g,x.phase==="ready"?z?.calm>0?x.labels.calm:x.labels.empty:x.labels[x.phase]||x.labels.loading),Z(L,F?x.labels.directions[z.dominant]:x.phase==="ready"&&z?.calm>0?x.labels.calmShort:"—"),Z(C,F?x.format(z.bins[z.dominant]/z.wind*100)+" %":"—"),Z(N,x.speedEntity&&x.phase==="ready"&&z?.covered>0?x.duration(z.calm,!0):"—"),O(f,"title",z&&x.phase==="ready"?x.labels.coverage+" "+x.duration(z.covered)+" / "+x.duration(z.end-z.start)+(x.speedEntity?" · "+x.labels.calmShort+" "+(z.covered>0?x.duration(z.calm):"—"):""):""),O(f,"aria-description",f.getAttribute("title")),!F)return;let ne=x.formatKey+"|"+x.speedUnit+"|"+!!V;if(x.chartData!==z||x.chartKey!==ne){x.chartData=z,x.chartKey=ne;let X=Math.max(...z.bins);x.sectorDetails=c.map((Y,G)=>{let ie=z.bins[G],ve=ie/z.wind*100,J=x.labels.directions[G]+" · "+x.format(ve)+" %",re=x.speedEntity&&ie?`
`+x.labels.mean+" : "+x.format(z.speedTotals[G]/ie)+(x.speedUnit?" "+x.speedUnit:"")+`
`+x.labels.maximum+" : "+x.format(z.speedMaxima[G])+(x.speedUnit?" "+x.speedUnit:""):"",Ce=J+" · "+x.duration(ie)+re,we=0,I=D=>Math.sqrt(36+13888*D/X);return l[G].forEach((D,B)=>{let U=V?z.speedBins[G][B]:0;O(D,"d",U?x.sectorPath(G,I(we+U),I(we)):""),we+=U}),O(Y,"d",ie?x.sectorPath(G,Math.sqrt(36+13888*ie/X)):""),O(Y,"tabindex",ie?0:-1),O(Y,"aria-hidden",!ie),O(Y,"aria-label",Ce),re?J+`
`+x.labels.duration+" : "+x.duration(ie)+re:Ce})}c.forEach((X,Y)=>{O(X,"aria-pressed",x.selected===Y),(x.hovered??x.selected)===Y&&z.bins[Y]&&(Z(p,x.sectorDetails[Y]),p.hidden=!1)})},x}function da(e){yn.get(e)?.dispose(),yn.delete(e)}function ua(e,t,n){let i=yn.get(e);i||(i=Es(e),yn.set(e,i)),i.hass=n;let r=t,a=t.entity,s=r.speed_entity||null,o=String(n.states[s]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[o.toLowerCase()]??null,c=[1,24,168].includes(Number(r.hours))?Number(r.hours):24,d=r.show_period_buttons!==!1,p=[a,s,o].join("|"),h=i.connection!==n.connection;h&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==p||h)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=p,i.connection=n.connection,i.loadKey=null),i.directionEntity=a,i.speedEntity=s,i.speedUnit=o,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let m=zt(n),y=m.toLowerCase().startsWith("fr"),g=n.locale?.number_format,f=m+"|"+g;i.formatKey!==f&&(i.number=gn(n,{maximumFractionDigits:1}),i.formatKey=f),(!i.labels||i.french!==y)&&(i.french=y,i.labels=y?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(r.max_size)&&r.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",r.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let b=p+"|"+c;i.active()?i.loadKey!==b||!i.timer&&!i.inFlight?(i.loadKey=b,i.load()):i.render():i.clearTimer(),fn(i,n,t)}var Ms={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},Et=new Map,Mt=(e,t,n)=>Math.min(n,Math.max(t,e));function Lt(e,t,n){let i=Math.floor(Mt(R(n)??0,0,6)),r=e.locale?.number_format,a=r==="system"?void 0:Ms[r]??e.locale?.language??e.language,s=JSON.stringify([a,r,i]);return Et.has(s)||(Et.size>=48&&Et.clear(),Et.set(s,new Intl.NumberFormat(a,{useGrouping:r!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),Et.get(s).format(Object.is(t,-0)?0:t)}var pa=`:host {display:block; min-width:0}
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
`,ma=`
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
`;var xn=[1,2,3,4,5,6];function Q(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Nt(e,t){e.textContent!==t&&(e.textContent=t)}function ce(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&Q(i,"class",t),i}function ha(e){let t=ce("style");t.textContent=pa;let n=ce("ha-card"),i=ce("div","sf-canvas");Q(i,"role","group");let r=ce("svg","sf-wires",!0);Q(r,"aria-hidden",!0),i.append(r),n.append(i),e.replaceChildren(t,n);let a={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},s=p=>{p.key==="Tab"&&Q(i,"data-sf-keyboard","")},o=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",o,!0),a.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let l=typeof IntersectionObserver!="function",c=p=>{let h=(p.animation?.currentTime??0)%1e3/1e3;return p.motionDirection<0?1-h:h},d=(p,h)=>{p.animation.currentTime=Math.min((p.motionDirection<0?1-h:h)*1e3,999.9999)};a.updateMotion=p=>{if(!p.direction||p.hidden||!p.length||!p.speed){p.particles.forEach(b=>{Q(b.flow,"display","none"),a.motionPreference?.matches?(b.animation?.cancel(),b.animation=null):b.animation&&b.animation.playState!=="paused"&&b.animation.pause()});return}if(!a.motionPreference?.matches&&(!l||document.hidden)){for(let{animation:b}of p.particles)b&&b.playState!=="paused"&&b.pause();return}let h=Math.min(p.demand,Math.max(1,Math.floor(p.length/14))),m=p.count!==h||p.spacedLength!==p.length,y=p.particles[0]?.animation?c(p.particles[0]):0;for(;p.particles.length<h;){let b=ce("g","sf-flow",!0),w=ce("path","sf-arrow",!0);Q(w,"d","M-3 -3 L0 0 L-3 3"),b.appendChild(w),b.style.setProperty("offset-path",p.motion),p.group.appendChild(b),p.particles.push({flow:b})}let g=p.direction<0?"reverse":"normal",f=p.speed/p.length;p.particles.forEach((b,w)=>{if(Q(b.flow,"display",w<h?"inline":"none"),a.motionPreference?.matches){b.animation?.cancel(),b.animation=null;let M=(w+.5)/h*100+"%";b.flow.style.getPropertyValue("offset-distance")!==M&&b.flow.style.setProperty("offset-distance",M);return}if(w>=h){b.animation&&b.animation.playState!=="paused"&&b.animation.pause();return}b.flow.style.getPropertyValue("offset-distance")!=="0%"&&b.flow.style.setProperty("offset-distance","0%");let A=m||!b.animation?(y+w/h)%1:c(b);b.animation?(b.motionDirection!==p.direction||m)&&(b.motionDirection!==p.direction&&b.animation.effect.updateTiming({direction:g}),b.motionDirection=p.direction,d(b,A)):(b.animation=b.flow.animate([{offsetDistance:"0%"},{offsetDistance:"100%"}],{duration:1e3,iterations:1/0,easing:"linear",direction:g}),b.motionDirection=p.direction,b.rate=null,d(b,A)),b.rate!==f&&(b.animation.updatePlaybackRate(f),b.rate=f),b.animation.playState==="paused"&&b.animation.play()}),p.count=h,p.spacedLength=p.length},a.motionChanged=()=>Object.values(a.edges).forEach(a.updateMotion),a.motionPreference?.addEventListener("change",a.motionChanged),a.fitValues=p=>{typeof requestAnimationFrame=="function"&&((p===void 0?xn:[p]).forEach(h=>a.fitTargets.add(h)),a.fitFrame===void 0&&(a.fitFrame=requestAnimationFrame(()=>{delete a.fitFrame;let h=[...a.fitTargets].filter(g=>!a.nodes[g].el.hidden),m=h.map(g=>a.nodes[g]);a.fitTargets.clear(),m.forEach(g=>{g.number.style.fontSize=""});let y=m.map(g=>{let f=g.number.getBoundingClientRect().width,b=g.value.parentElement.getBoundingClientRect().width-g.unit.getBoundingClientRect().width-2;return f>b&&b>0?parseFloat(getComputedStyle(g.value).fontSize)*b/f:null});m.forEach((g,f)=>{y[f]!==null&&(g.number.style.fontSize=y[f]+"px")}),a.updateLeftConnections(h)})))},a.updateLeftConnections=(p=[1,2,3])=>{if(!a.center)return;let h=p.filter(b=>[1,2,3].includes(b)&&!a.edges[b].hidden&&(b===2||i.classList.contains("sf-narrow")));if(!h.length)return;let{x:m,y}=a.center,g=i.getBoundingClientRect().left;h.map(b=>{let w=a.nodes[b],A=b===2?y:a.center[b],M=(w.unit.textContent?w.unit:w.number).getBoundingClientRect().right,L=Math.min(m-10,M-g+12);return[b,b===2?[[L,y],[m,y]]:[[L,A],[m,A],[m,y]]]}).forEach(([b,w])=>a.route(b,w))},a.draw=()=>{let p=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",p);let h=i.getBoundingClientRect();if(!h.width||!h.height)return;let m=h.width-(p?8:0);i.classList.toggle("sf-narrow",m<460),i.classList.toggle("sf-small",m<352);let y=S=>{let C=a.nodes[S].el.getBoundingClientRect();return{left:C.left-h.left,right:C.right-h.left,top:C.top-h.top,bottom:C.bottom-h.top,cx:(C.left+C.right)/2-h.left,cy:(C.top+C.bottom)/2-h.top}},g=y(1),f=y(3),b=y(5),w=h.width/2,A=h.height*a.middlePosition/100;a.center={x:w,y:A,1:g.cy,3:f.cy},Q(r,"viewBox","0 0 "+h.width+" "+h.height);let M=a.route=(S,C)=>{let u=a.edges[S],N=C.map((z,F)=>(F?"L":"M")+z.join(" ")).join(" ");if(u.line.getAttribute("d")===N)return;let x=u.length&&u.points?.length===C.length&&u.points.slice(1).every((z,F)=>z[0]===C[F+1][0]&&z[1]===C[F+1][1]),T=u.particles[0],k=x&&T?.animation?(1-c(T))*u.length:null;Q(u.line,"d",N);let E='path("'+N+'")';u.motion=E,u.particles.forEach(z=>z.flow.style.setProperty("offset-path",E)),u.length=C.slice(1).reduce((z,F,V)=>z+Math.hypot(F[0]-C[V][0],F[1]-C[V][1]),0),u.points=C,u.start=C[0][0],k!==null&&u.length&&d(T,Math.max(0,Math.min(1,1-k/u.length))),a.updateMotion(u)},L=i.classList.contains("sf-narrow");!a.edges[1].hidden&&!L&&M(1,[[w,g.bottom],[w,A]]),a.updateLeftConnections(),a.edges[5].hidden||M(5,[[w,A],[b.left,A]]),!a.edges[3].hidden&&!L&&M(3,[[w,f.top],[w,A]]);for(let S of[4,6]){if(a.edges[S].hidden)continue;let C=y(S);if(S===4){let u=a.nodes[S],N=Math.max(0,u.label.getBoundingClientRect().top-h.top-C.top),x=Math.max(u.number.getBoundingClientRect().bottom,u.unit.textContent.trim()?u.unit.getBoundingClientRect().bottom:-1/0,u.secondary.textContent.trim()?u.secondary.getBoundingClientRect().bottom:-1/0)-h.top,T=Math.max(0,C.bottom-x-N);M(S,[[C.cx,C.bottom-T],[C.cx,b.top-T]])}else M(S,[[C.cx,C.top],[C.cx,b.bottom]])}a.fitValues(),Q(a.junction,"cx",w),Q(a.junction,"cy",A)};for(let p of xn){let h=ce("div","sf-node sf-slot-"+p),m=ce("span","sf-icon"),y=ce("ha-icon");y.setAttribute("aria-hidden","true"),m.appendChild(y),m.appendChild(ce("ha-ripple"));let g=ce("span","sf-content"),f=ce("span","sf-label"),b=ce("span","sf-value"),w=ce("span"),A=ce("span","sf-unit");b.append(w,A);let M=ce("span","sf-secondary");for(let C of[h,b,M])C.dataset.pinIndex=String(p);g.append(f,b,M),h.append(m,g),i.appendChild(h),a.nodes[p]={el:h,icon:y,label:f,value:b,number:w,unit:A,secondary:M,iconBox:m};let L=ce("path","sf-line",!0),S=ce("g","sf-edge",!0);S.appendChild(L),r.appendChild(S),a.edges[p]={group:S,line:L,particles:[]}}return a.junction=ce("circle","sf-junction",!0),Q(a.junction,"r",3),r.appendChild(a.junction),typeof ResizeObserver=="function"&&(a.observer=new ResizeObserver(a.draw),a.observer.observe(i)),typeof IntersectionObserver=="function"&&(a.visibilityObserver=new IntersectionObserver(p=>{let{intersectionRect:h}=p.at(-1),m=h.width>0&&h.height>0;l!==m&&(l=m,a.motionChanged())},{threshold:Number.EPSILON}),a.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",a.motionChanged),a.dispose=()=>{a.observer?.disconnect(),a.visibilityObserver?.disconnect(),a.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",a.motionChanged),a.fitFrame!==void 0&&cancelAnimationFrame(a.fitFrame),a.motionPreference?.removeEventListener("change",a.motionChanged),document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",o,!0),Object.values(a.edges).forEach(p=>p.particles.forEach(h=>h.animation?.cancel()))},a}var vn=new WeakMap,Ls=["imports","solar","discharges","exports","charges"],Ns=["#4F91C5","#D29A36","#246B50"],Ts=/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/;function Ps(e){let t={};for(let i of Ls){let r=e[i]??[];if(!Array.isArray(r)||r.some(a=>typeof a!="string"||a.length>200||!Ts.test(a)))return null;t[i]=[...new Set(r)]}let n=Object.values(t).flat();return!n.length||n.length>16||new Set(n).size!==n.length?null:{groups:t,ids:n}}function js(e,t){if(!e||!t||e.ids.some(d=>!Number.isFinite(t.get(d))||t.get(d)<0))return null;let n=d=>e.groups[d].reduce((p,h)=>p+t.get(h),0),i=n("imports"),r=n("discharges"),a=i+n("solar")+r-n("exports")-n("charges");if(!(a>0)||!Number.isFinite(a))return null;let s=Math.min(i,a),o=Math.max(0,a-s),l=Math.min(r,o),c=Math.max(0,o-l);return{total:a,values:[s,c,l],selfSufficiency:100*o/a}}function Is(e){let t=_("style");t.textContent=ma;let n=_("ha-card"),i=_("div","seb-bar"),r=_("div","seb-tooltip"),a=_("span","seb-empty");i.setAttribute("role","group"),r.setAttribute("role","tooltip"),r.id="seb-tooltip",a.textContent="—";let s=_("span","seb-alert");n.append(i,r,a,s),e.replaceChildren(t,n);let o={card:n,bar:i,tooltip:r,empty:a,alert:s,buttons:[],active:null,timer:null},l=()=>{r.hidden=!0,o.active=null};o.show=p=>{let h=o.buttons[p];if(!o.balance||h.hidden)return l();o.active=p,r.textContent=h.getAttribute("aria-label"),r.hidden=!1};for(let p=0;p<3;p++){let h=_("button","seb-segment"),m=_("span","seb-label");h.setAttribute("aria-describedby",r.id),h.append(m),i.append(h),h.addEventListener("pointerenter",y=>{y.pointerType!=="touch"&&o.show(p)}),h.addEventListener("pointerleave",y=>{y.pointerType!=="touch"&&e.activeElement!==h&&l()}),h.addEventListener("focus",()=>o.show(p)),h.addEventListener("blur",l),h.addEventListener("click",y=>{y.stopPropagation(),o.show(p)}),o.buttons.push(h)}let c=p=>{p.composedPath().includes(n)||l()},d=()=>{clearTimeout(o.timer),document.hidden||wn(o)};return document.addEventListener("pointerdown",c),document.addEventListener("visibilitychange",d),n.addEventListener("keydown",p=>{p.key==="Escape"&&l()}),o.dispose=()=>{o.disposed=!0,clearTimeout(o.timer),document.removeEventListener("pointerdown",c),document.removeEventListener("visibilitychange",d)},l(),o}function fa(e){let{hass:t,config:n,balance:i}=e,r=(t.locale?.language||t.language||"").startsWith("fr"),a=r?["Réseau","Solaire","Batterie"]:["Grid","Solar","Battery"];if(e.bar.setAttribute("aria-label",n.name||(r?"Répartition de la consommation maison":"House energy balance")),e.empty.hidden=!!i,e.bar.hidden=!i,!i){e.tooltip.hidden=!0,e.active=null;return}for(let[s,o]of i.values.entries()){let l=Lt(t,100*o/i.total,1)+" %",c=n.segments?.[s]||{},d=e.buttons[s];d.hidden=o<=0,d.style.flexGrow=String(100*o/i.total),d.style.setProperty("--seb-color",c.color||Ns[s]),d.setAttribute("aria-label",(c.name||a[s])+" · "+Lt(t,o,1)+" "+(n.unit||"kWh")+" · "+l),d.firstElementChild.textContent=l}e.active!==null&&e.show(e.active)}function wn(e){clearTimeout(e.timer);let{hass:t,sources:n,config:i}=e,r=i.time_zone||t.config?.time_zone||"UTC",a=Date.now(),s;try{s=Se(a,r)}catch{s=null}let o=JSON.stringify([n?.groups,r,s,t.user?.id]),l=t.connection||t;if((e.key!==o||e.connection!==l)&&Object.assign(e,{key:o,connection:l,request:null,balance:null}),fa(e),!n||s===null||document.hidden||typeof t.callWS!="function")return;let c=Yt(t,n.ids,r,a);e.request!==c&&(e.request=c,c.then(d=>{if(!(e.disposed||e.request!==c||e.key!==o)){if(Se(Date.now(),r)!==s)return wn(e);e.balance=js(n,d),fa(e)}})),e.timer=setTimeout(()=>wn(e),6e4-a%6e4+10)}function vi(e,t,n){let i=vn.get(e);(!i||i.card.parentNode!==e)&&(wi(e),i=Is(e),vn.set(e,i)),i.config=t,i.hass=n,i.sources=Ps(t);let r=[...new Set([t.entity,...i.sources?.ids??[],...Object.keys(t.alert_manager?.entities||{})].filter(Boolean))],a=le(n,t,r);i.alert.replaceChildren(...a?[a]:[]),ge(i.card,n,t,r),wn(i)}function wi(e){vn.get(e)?.dispose(),vn.delete(e)}var _n=new WeakMap,ya=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function Fs(e,t){if(typeof e!="string")return;if(ya.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function ga(e,t,n,i,r){let a=n[i],s=Fs(a,r),o=s&&e.states?.[s],l=typeof a=="string"&&ya.test(a.trim()),c=i==="primary"?t.primary_unit:void 0,d,p="";if(l){let h=R(o?.state),m=h===null?null:R(h*(R(i==="primary"?t.primary_scale:1)??1));if(m!==null){let y=(i==="primary"?t.primary_precision:void 0)??e.entities?.[s]?.display_precision??o.attributes?.suggested_display_precision??o.attributes?.display_precision;d=Lt(e,m,y),p=String(c??o.attributes?.unit_of_measurement??"")}else{let y=!o||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(o.state),g=(e.locale?.language||e.language||"").startsWith("fr");d=y?i==="primary"?"—":g?"Indisponible":"Unavailable":o.state}}else{let h=t[i];d=String((h&&typeof h=="object"?h.text:h)??"").trim(),d?p=String(c??""):i==="primary"&&(d="—")}return{entity:s,state:o,direct:l,value:d,unit:p}}function Bs(e,t,n,i){let r=n.direct?n.state:void 0,a=R(r?.state),s=R(e.primary_scale)??1,o=a===null?null:R(a*s*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,R(e.deadband)??0),d=e.animate===!1||o===null||Math.abs(o)<=c?0:Math.sign(o),p=(b,w)=>R(e.animation?.[b])??R(t.animation?.[b])??w,h=Mt(Math.floor(p("max_arrows",5)),1,12),m=Math.max(1,p("reference",1e4)),y=l==="kW"?1e3:l==="MW"?1e6:1,g=1+(h-1)*Math.min(1,Math.abs(o??0)*y/m),f=i===void 0||Math.abs(g-i)>.6?Math.round(g):i;return{direction:d,demand:Mt(f,1,h),speed:Math.max(1,p("speed",24))}}function _i(e,t,n,i,r,a){let s=i?{action:"more-info"}:{action:"none"},o={tap_action:r[a+"tap_action"]??s,hold_action:r[a+"hold_action"]??s,double_tap_action:r[a+"double_tap_action"]??{action:"none"}};ee(e,t,n,i,o);let l=Object.values(o).some(c=>(c?.action??c)!=="none");return Q(e,"aria-disabled",!l),Q(e,"tabindex",(o.tap_action.action??o.tap_action)==="none"?-1:0),l}function ba(e,t,n,i){let r=n.alert_manager?.show_badge===!1?null:Ot(t,n,i),a=r?JSON.stringify([r.id,r.state,r.icon,r.color,r.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==a&&(e.badgeKey=a,e.badge?.remove(),e.badge=r&&le(t,n,i),e.badge&&e.iconBox.append(e.badge))}function xa(e,t,n,i=t){let r=_n.get(e);(!r||r.host.parentNode!==e)&&(kn(e),r=ha(e),_n.set(e,r));let a=r.hass,s=r.config===t&&r.original===i&&a&&a.language===n.language&&a.locale===n.locale&&a.entities===n.entities&&a.user===n.user&&a.connection===n.connection;r.config=t,r.original=i,r.hass=n;let o=t.slots||{},l=g=>!!(o[g]&&o[g].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),p=l(3)||l(6),h=d===p?50:d?75:25,m=Mt(R(t.height)??310,280,600),y=!r.drawn||h!==r.middlePosition||m!==r.height;r.middlePosition=h,r.height=m,r.host.style.setProperty("--sf-full-height",m+"px"),Q(r.host,"data-sf-rows",1+Number(d)+Number(p)),r.canvas.style.setProperty("--sf-middle-position",h+"%"),Q(r.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let g of xn){let f=r.nodes[g],b=r.edges[g],w=o[g]||{},A=i.slots?.[g]||w,M=!l(g),L=M||[4,6].includes(g)&&!l(5);if((f.el.hidden!==M||b.hidden!==L)&&(y=!0),f.el.hidden=M,b.hidden=L,Q(b.group,"display",L?"none":"inline"),M){b.wasHidden=!0,r.updateMotion(b);continue}if(s&&f.sourceIds&&f.sourceIds.every((V,ne)=>n.states?.[V]===f.sourceStates[ne])){ba(f,n,t,f.sourceIds);continue}let S=ga(n,w,A,"primary",t.entity),C=ga(n,w,A,"secondary",t.entity),u=C.value+(C.unit?" "+C.unit:""),N=String(w.name??S.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+g),x=$(w.color,"var(--secondary-text-color, #676767)"),T=w.icon||S.state?.attributes?.icon||"mdi:flash",k=Bs(w,t,S,b.demand),E=b.wasHidden!==L||b.direction!==k.direction||b.speed!==k.speed||b.demand!==k.demand;Object.assign(b,k,{wasHidden:L}),f.el.style.getPropertyValue("--sf-color")!==x&&(f.el.style.setProperty("--sf-color",x),b.group.style.setProperty("--sf-color",x)),(f.number.textContent!==S.value||f.unit.textContent!==(S.unit?" "+S.unit:""))&&r.fitValues(g),g===4&&f.secondary.textContent!==u&&(y=!0),Nt(f.label,N),Nt(f.number,S.value),Nt(f.unit,S.unit?" "+S.unit:""),Nt(f.secondary,u),Q(f.secondary,"title",u),Q(f.icon,"icon",T),Q(b.group,"data-direction",k.direction),E&&r.updateMotion(b);let z=[...new Set([S.entity,C.entity].filter(Boolean))];f.sourceIds=z,f.sourceStates=z.map(V=>n.states?.[V]),ba(f,n,t,z),Q(f.el,"aria-label",[N,S.value+(S.unit?" "+S.unit:""),u].filter(Boolean).join(" · ")),Q(f.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+N),_i(f.el,n,e.host,S.entity,w,""),_i(f.value,n,e.host,S.entity,w,"primary_");let F=_i(f.secondary,n,e.host,C.entity,w,"secondary_");f.secondary.classList.toggle("sf-detail",!!u&&F),u||Q(f.secondary,"tabindex",-1)}ge(r.host,n,t,se(i)),Q(r.junction,"display",[1,2,3,5].some(l)?"inline":"none"),y&&r.draw(),r.drawn=!0}function kn(e){_n.get(e)?.dispose(),_n.delete(e),wi(e)}var ft=new WeakMap,ki={action:"more-info"},va=qt+`
:host([hidden]),[hidden]{display:none!important}
ha-card.equipment{display:block;position:relative;padding:0;min-height:0}
ha-card.hue-scene,ha-card.hue-brightness{border:0}
ha-card:is(.hue-scene,.hue-brightness)::after{content:'';position:absolute;inset:0;border:1px solid var(--signature-card-border-color,color-mix(in srgb,currentColor 5%,transparent));border-radius:inherit;pointer-events:none}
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
`;function Os(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function Sn(e){let t=ft.get(e);t&&(ft.delete(e),t.delegated&&Kt(e))}function Rs(e,t){let n=ft.get(e);if(n&&n.kind===t)return n;Sn(e);let i=_("style");i.textContent=va;let r=_("ha-card","equipment "+t);return e.replaceChildren(i,r),n={kind:t,card:r,root:e},ft.set(e,n),n}function Ds(e,t,n){let i=se(t);e.badge??=_("span","badge-slot",e.card);let r=le(n,t,i);e.badge.replaceChildren(...r?[r]:[]),ge(e.card,n,t,i)}function Ws(e,t,n){let i=ft.get(e);if(i?.kind!=="animation"&&(Sn(e),i={kind:"animation",delegated:!0,root:e},ft.set(e,i)),i.raw!==t){i.raw=t;let r=[...t.sub_buttons??[]];!r.length&&t.entity?.startsWith("switch.")&&r.push({entity:t.entity,type:"switch"}),i.animations=r.map(a=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(a.css_class)?a.css_class:null),r.forEach((a,s)=>{i.animations[s]&&(r[s]={...a,type:"switch",tap_action:a.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:r}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=ka(n,t)),Ut(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=_("style","",e),i.style.textContent=va),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((r,a)=>{if(!r)return;let s=e.querySelector('[data-pin-index="'+(a+1)+'"]');s&&(s.setAttribute("aria-checked",String(r==="hue-animation-stop")),s.disabled=r==="hue-animation-disabled")})}function wa(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),r=!!e.selection_entity&&n?.states?.[e.selection_entity]?.state===e.name&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:r}}function qs(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function _a(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function ka(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return Me(e,n,i);let r=e.states?.[n],a=r?.attributes?.brightness;if(t.light_reading==="brightness"){if(!r||["unknown","unavailable"].includes(r.state))return"—";let s=(e.language||e.locale?.language||"").startsWith("fr");return r.state==="off"?s?"Éteinte":"Off":Number.isFinite(a)?_a(r)+" %":s?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(r?.state)||!Number.isFinite(a)||a<=0?Me(e,n):e.formatEntityAttributeValue?.(r,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(a,255)/255)}function Vs(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function Hs(e,t,n){let i=_("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let r=t==="light"?pe("mdi:lightbulb"):null;r&&i.append(r);let a=_("span","name",i),s=t==="light"?_("span","state",i):null;return{button:i,name:a,state:s,icon:r,mode:t}}function Us(e,t,n,i){let r=i.states?.[n.entity],{available:a,selected:s}=wa(n,r,i),o=n.name??r?.attributes?.friendly_name??n.entity??"";W(e.name,o),e.button.disabled=!a,e.button.setAttribute("aria-label",o);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",qs(n.palette)),e.button.setAttribute("aria-pressed",String(s)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:ki;else{e.state.hidden=n.show_state===!1,W(e.state,ka(i,n));let c=Ft(r,!1);e.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?r?.state==="on"?$(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=$(n.icon_color,c?"rgb("+c.join(",")+")":d),e.button.setAttribute("aria-pressed",String(r?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:ki}ee(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function Ks(e,t){let n=_("div","brightness",e),i=_("button","preset-main",n),r=pe("mdi:lightbulb");_("span","icon",i).append(r);let a=_("span","name",i),s=_("output","",i),o=_("input","",n);o.type="range",o.min="0",o.max="100",o.step="1",o.dataset.pinIndex="1";let l={wrap:n,button:i,name:a,out:s,input:o,icon:r};return o.addEventListener("pointerdown",()=>{l.dragging=!0}),o.addEventListener("pointercancel",()=>{l.dragging=!1,Si(l,t,l.config,l.hass)}),o.addEventListener("input",()=>{o.style.setProperty("--brightness",o.value+"%"),W(s,o.value+" %")}),o.addEventListener("change",()=>{l.dragging=!1;let c=Vs(l.config.entity,o.value);!o.disabled&&c&&ye(l.hass,t,l.config.entity,c,o)===!1&&Si(l,t,l.config,l.hass)}),o.addEventListener("pointerup",()=>{l.dragging=!1}),o.addEventListener("blur",()=>{l.dragging=!1}),l}function Si(e,t,n,i){e.hass=i,e.config=n;let r=i.states?.[n.entity],a=_a(r),{available:s}=wa(n,r,i),o=r?.attributes?.supported_color_modes;e.input.disabled=!s||!String(n.entity).startsWith("light.")||Array.isArray(o)&&o.length>0&&o.every(c=>c==="onoff"||c==="unknown"),e.wrap.style.setProperty("--accent",$(n.color)),e.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb";let l=n.name??r?.attributes?.friendly_name??n.entity??"";W(e.name,l),e.dragging||(e.input.value=String(a??0),e.input.style.setProperty("--brightness",e.input.value+"%"),W(e.out,a==null?"—":a+" %")),e.input.setAttribute("aria-label",Os(i,"Luminosité","Brightness")+" · "+l),ee(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??ki})}function Sa(e,t,n){let i=t.mode||"light";if(i==="animation"){Ws(e,t,n);return}let r=Rs(e,"hue-"+i),a=e.host;i==="brightness"?(r.control??=Ks(r.card,a),Si(r.control,a,t,n)):(r.tile??=Hs(r.card,i==="scene"?"scene":"light"),Us(r.tile,a,t,n)),Ds(r,t,n)}var Aa=Symbol("signature-reaction-dispatched"),Ai=Symbol("signature-reaction-is-current"),Ca=e=>/\{[\{%#]/.test(e);function za(e,t,n,i,r){let a=i,s=i.Date,o=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],p=[],h=new Map,m=new Set,y=v=>{let P=Number(v);return Number.isFinite(P)&&P>0?Math.min(P,86400)*1e3:0},g=()=>a.location.pathname+a.location.search+a.location.hash,f=v=>v===!0||v===1||["true","on","yes","1"].includes(String(v).trim().toLowerCase()),b=v=>typeof v=="string"?v.trim()||null:Number.isFinite(v)?v:null,w=(v,P)=>!P||Object.entries(P).every(([K,q])=>q&&typeof q=="object"&&!Array.isArray(q)?w(v?.[K],q):JSON.stringify(v?.[K])===JSON.stringify(q)),A={capture:!0,passive:!0},M=!1,L,S=s.now(),C=!1,u,N,x=!1,T=v=>{let P=v.host,K=P.hass??v.hass,q=P._config??v.config;return P.isConnected&&!P.editMode&&!P.preview&&K?.connection===e&&K?.user?.id===t&&!!K?.user?.is_admin===v.admin&&q?.reactions===v.options},k=()=>{if(N&&T(N))return N;N=void 0;for(let v of c)if(T(v)){N=v;break}return N},E=()=>!M&&!C&&e.connected!==!1&&!!k(),z=(v,P)=>{v.warning!==P&&(v.warning=P,i.console.warn("Signature Reactions [règle "+v.number+"]: "+P))},F=v=>{if(v)try{Promise.resolve(v()).catch(()=>{})}catch{}},V=v=>{l(v.delayTimer),v.delayTimer=void 0,v.generation++;for(let P of[...m])P.entry===v&&P.cancel()},ne=(v,P,K)=>{let q=h.get(v);q||(q={active:!0,callbacks:new Set([K])},h.set(v,q),Promise.resolve(e.subscribeMessage(te=>{if(q.active&&!M)for(let be of q.callbacks)be(te)},P)).then(te=>{q.active?q.unsubscribe=te:F(te)}).catch(()=>{if(!(!q.active||M))for(let te of d)te.subscription===v&&z(te,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),q.callbacks.add(K)},X=v=>{v.defaultPrevented||v.detail?.[Aa]?.()},Y=(v,P,K)=>{let q=k();if(!E()||!q||!v?.action||v.action==="none"||v.action==="navigate"&&!Ce(v.navigation_path))return;let te={action:"tap",config:{entity:q.config.entity,tap_action:v}},be=g();te[Ai]=()=>E()&&T(q)&&g()===be&&(!K||K()),P&&(te[Aa]=P),q.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:te}))},G=v=>typeof v=="string"?Ca(v):v&&typeof v=="object"&&Object.values(v).some(G),ie=async(v,P,K,q)=>{if(!q)return P;let te=!1,be=v.data,Pe=async Ee=>Array.isArray(Ee)?Promise.all(Ee.map(Pe)):Ee&&typeof Ee=="object"?Object.fromEntries(await Promise.all(Object.entries(Ee).map(async([Ve,de])=>[Ve,await Pe(de)]))):typeof Ee!="string"||!Ca(Ee)?Ee:new Promise(Ve=>{let de={active:!0,entry:v};m.add(de);let yt=Oe=>{de.active&&(de.active=!1,l(de.timer),m.delete(de),F(de.unsubscribe),Ve(Oe))};de.cancel=()=>{te=!0,yt(void 0)},de.timer=o(de.cancel,1e4),Promise.resolve(e.subscribeMessage(Oe=>{Oe?.error||!E()||K!==v.generation?de.cancel():yt(Oe?.result)},{type:"render_template",template:Ee,variables:{event:{data:be},user_id:t},report_errors:!0})).then(Oe=>{de.active?de.unsubscribe=Oe:F(Oe)}).catch(de.cancel)}),bt=await Pe(P);return te?(E()&&K===v.generation&&z(v,"paramètre Jinja invalide ou indisponible ; action annulée."),null):bt},ve=()=>{u&&(l(u.timer),u=null)},J=()=>{for(let v of p)u&&(l(v.idleTimer),v.idleTimer=void 0),!v.idleTimer&&!v.idleFired&&!u&&!M&&(v.idleTimer=o(()=>{if(v.idleTimer=void 0,s.now()<S+v.idleAfter){J();return}E()&&(v.idleFired=!0,x=!0,I(v,{}))},Math.max(0,S+v.idleAfter-s.now())))},re=()=>{let v=u;if(!(!v||!E())){if(ve(),!v.expected||g()===v.expected){let P=v.entry.generation;Y(v.action,void 0,()=>v.entry.generation===P)}S=s.now(),J()}},Ce=v=>{if(typeof v!="string"||!v||!/^(\/|\?|#)/.test(v)||v.startsWith("//"))return null;try{let P=new URL(v,a.location.href);return P.origin===a.location.origin?P.pathname+P.search+P.hash:null}catch{return null}},we=async v=>{if(!E())return;let{rule:P}=v,K=v.generation,q=await ie(v,P.action,K,v.actionTemplate),te=v.returnAfter||P.return_on_false,be=te&&(P.return_mode==="action"||!!P.return_action),Pe=be?await ie(v,P.return_action,K,v.returnTemplate):null;if(!E()||K!==v.generation||!q||be&&!Pe)return;let bt=q.action==="navigate"?Ce(q.navigation_path):null;if(q.action==="navigate"&&!bt){z(v,"destination interne invalide.");return}let Ee=te?u?.entry===v?u.origin:g():void 0,Ve=v.returnAfter,de=()=>K===v.generation;if(!te){Y(q,void 0,de),S=s.now(),J();return}let yt=!1;Y(q,()=>{if(yt||!E()||K!==v.generation)return;if(yt=!0,!bt&&!be){z(v,"le retour précédent nécessite une action de navigation.");return}let Oe=be?Pe:{action:"navigate",navigation_path:Ee,navigation_replace:!0};ve(),u={entry:v,origin:Ee,expected:bt,action:Oe,deadline:Ve?s.now()+Ve:0},Ve&&(u.timer=o(re,Ve)),S=s.now(),J()},de)},I=(v,P)=>{if(!E())return;V(v),v.data=P;let K=v.generation,q=v.delay;q?v.delayTimer=o(()=>{v.generation===K&&we(v)},q):we(v)},D=(v,P)=>{if(P?.error){V(v),v.seeded=!1,v.initial=!1,z(v,"template invalide ; aucune action exécutée.");return}let K=v.onChange?b(P?.result):f(P?.result),q=K!==null&&K!==!1,te=v.value,be=v.seeded,Pe=v.initial!==!1;v.initial=!1,(q||!v.onChange)&&(v.value=K),v.seeded=!0,E()&&(q&&(be?K!==te:Pe&&v.rule.fire_on_load===!0)&&I(v,{}),q||(V(v),v.rule.return_on_false&&u?.entry===v&&re()))},B=()=>{E()&&u?.expected&&g()!==u.expected&&(ve(),S=s.now(),J())},U=v=>{if(!(v.isTrusted===!1||!E())&&(S=s.now(),x)){x=!1;for(let P of p)P.idleFired=!1;J()}},ae=()=>{C=!0;for(let v of d)v.seeded=!1,v.initial=!1,V(v)},Te=()=>{C=!1;for(let v of d)v.seeded=!1;u?.deadline&&(l(u.timer),u.timer=o(re,Math.max(0,u.deadline-s.now()))),S=s.now(),J()},Ie=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],ze={add(v){l(L),c.add(v),_e&&v.host.addEventListener("hass-action",X),u?.deadline&&u.deadline<=s.now()&&(l(u.timer),u.timer=o(re,0)),u||J()},remove(v,P){c.delete(v),_e&&v.host.removeEventListener("hass-action",X),N===v&&(N=void 0),c.size||(l(L),P?ze.dispose():L=o(()=>ze.dispose(),2e4))},dispose(){if(!M){M=!0,l(L),ve();for(let v of d)V(v),l(v.idleTimer);for(let v of h.values())v.active=!1,F(v.unsubscribe);for(let v of[...m])v.cancel();if(p.length)for(let v of Ie)a.removeEventListener(v,U,A);_e&&(a.removeEventListener("location-changed",B),a.removeEventListener("popstate",B),a.removeEventListener("hashchange",B)),e.removeEventListener?.("disconnected",ae),e.removeEventListener?.("ready",Te);for(let v of c)v.host.removeEventListener("hass-action",X);c.clear(),N=void 0,r()}}};for(let v of n){let P=v.trigger==="idle"?y(v.seconds):0,K={rule:v,number:d.length+1,generation:0,seeded:!1,onChange:v.on_change===!0,delay:y(v.delay),returnAfter:y(v.return_after),idleAfter:P,actionTemplate:G(v.action),returnTemplate:G(v.return_action)};d.push(K),v.trigger==="idle"&&p.push(K)}let _e=d.some(v=>v.returnAfter||v.rule.return_on_false),gt=!1;if(ze.start=v=>{if(!(M||gt)){if(v.hass.user?.id!==t){ze.dispose();return}gt=!0;for(let P of d)if(P.rule.trigger!=="idle"){if(P.rule.trigger==="template"){if(typeof P.rule.template!="string"||!P.rule.template.trim())continue;P.subscription="template:"+P.rule.template,ne(P.subscription,{type:"render_template",template:P.rule.template,variables:{user_id:t},report_errors:!0},K=>D(P,K));continue}v.hass.user?.is_admin&&(P.subscription="event:"+P.rule.event_type,ne(P.subscription,{type:"subscribe_events",event_type:P.rule.event_type},K=>{E()&&k()?.hass.user?.is_admin&&w(K?.data,P.rule.event_data)&&I(P,K.data||{})}))}}},p.length)for(let v of Ie)a.addEventListener(v,U,A);return _e&&(a.addEventListener("location-changed",B),a.addEventListener("popstate",B),a.addEventListener("hashchange",B)),e.addEventListener?.("disconnected",ae),e.addEventListener?.("ready",Te),ze}var Ea=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:r=()=>{}})=>{let a=t.startsWith("fr"),s=a?"Code requis":"PIN required",o=a?"Code PIN":"PIN",l=a?"Valider":"Confirm",c=a?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",s),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(k=>'<button type="button" data-digit="'+k+'">'+k+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let p=d.querySelector("form"),h=d.querySelector("input"),m=d.querySelector(".signature-pin-error"),y=d.querySelector("[data-reveal]"),g=d.querySelector("[data-clear]"),f=[...d.querySelectorAll("[data-digit]")],b=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=s,h.setAttribute("aria-label",o),h.placeholder=o,d.querySelector("[data-close]").setAttribute("aria-label",a?"Annuler":"Cancel"),g.setAttribute("aria-label",a?"Effacer le code":"Clear PIN"),y.setAttribute("aria-label",c),b.setAttribute("aria-label",l),h.inputMode="none",h.readOnly=!0;let w=!1,A=!1,M=!1,L=()=>/^[0-9]+$/.test(h.value),S=()=>{h.disabled=y.disabled=w||A,f.forEach(k=>{k.disabled=w||A}),g.disabled=w||A||!h.value,b.disabled=w||A||!L()},C=()=>{h.type="password",y.setAttribute("aria-pressed","false"),y.setAttribute("aria-label",c)},u=()=>{M||(M=!0,h.value="",C(),d.open&&d.close(),d.remove(),r())},N=k=>{!w&&!A&&!M&&(h.value+=k,S(),h.focus())};f.forEach(k=>k.addEventListener("click",()=>N(k.dataset.digit))),g.addEventListener("click",()=>{h.value="",S(),h.focus()}),h.addEventListener("input",S),y.addEventListener("click",()=>{let k=h.type==="password";h.type=k?"text":"password",y.setAttribute("aria-pressed",String(k)),y.setAttribute("aria-label",k?a?"Masquer le code":"Hide PIN":c),h.focus()}),d.addEventListener("keydown",k=>{if(k.key==="Escape"){k.preventDefault(),k.stopPropagation(),u();return}w||A||k.ctrlKey||k.metaKey||k.altKey||(/^[0-9]$/.test(k.key)?(k.preventDefault(),N(k.key)):["Backspace","Delete"].includes(k.key)?(k.preventDefault(),h.value=k.key==="Delete"?"":h.value.slice(0,-1),S()):k.key==="Enter"&&k.target===h&&(k.preventDefault(),b.disabled||p.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",u);let x=k=>{let{left:E,right:z,top:F,bottom:V}=d.getBoundingClientRect();return k.target===d&&(k.clientX<E||k.clientX>z||k.clientY<F||k.clientY>V)},T=!1;d.addEventListener("pointerdown",k=>{T=x(k)}),d.addEventListener("pointercancel",()=>{T=!1}),d.addEventListener("click",k=>{let E=T&&x(k);T=!1,E&&(k.preventDefault(),k.stopPropagation(),u())}),d.addEventListener("cancel",k=>{k.preventDefault(),u()}),d.addEventListener("close",u),p.addEventListener("submit",async k=>{if(k.preventDefault(),M||w||A||!L()||!p.reportValidity())return;if(!n()){h.value="",m.textContent=a?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,A=!0,S();return}w=!0,m.hidden=!0;let E=h.value;h.value="",C(),S();try{let z=await i(E);if(M)return;z?(m.textContent=z,m.hidden=!1):u()}catch{if(M)return;m.textContent=a?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{w=!1,M||(S(),h.focus())}}),S(),e.append(d);try{d.showModal(),h.focus()}catch{u()}return{dialog:d,dismiss:u}},Ci=`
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
`;var Tt=new WeakMap,Ma=["hass-action","hass-more-info"];function La(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function zi(e,t){let n=0,i=!0;for(let r=t;r;r=r.parentNode??r.host)if(!n&&r.dataset?.pinIndex&&(n=Number(r.dataset.pinIndex)||0),(r.hidden||r.disabled||r.getAttribute?.("aria-disabled")==="true")&&(i=!1),r===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var $s=[...new Set([...Ci.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function Js(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let a of $s)t.style.setProperty(a,n.getPropertyValue(a));let i=t.attachShadow({mode:"open"}),r=document.createElement("style");return r.textContent=Ci,i.append(r),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function Gs(e,t,n,i){let{host:r,options:a,user:s}=e,{index:o,available:l}=zi(r,t);if(!l)return;if(!La(a,s,o))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:d}=Js(r),p=e.hass.language||e.hass.locale?.language||"en",h=p.startsWith("fr"),m=a.code_hash??(/^[0-9]+$/.test(String(a.code??""))?pt(String(a.code)):null),y={};return e.pending=y,new Promise((g,f)=>{let b=()=>{let M=zi(r,t);return Tt.get(r)===e&&e.pending===y&&M.available&&M.index===o&&(!i||i())&&(!r.hass||r.hass.user?.id===s&&r.hass.connection===e.connection)};y.current=b;let A=Ea({root:c,lang:p,available:b,onDismiss:()=>{e.pending===y&&(e.pending=void 0),d.remove(),g()},onSubmit:M=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return h?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(pt(M)!==m.toLowerCase())return h?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!b())return h?"Commande expirée.":"Action expired.";try{g(n())}catch(L){f(L)}}});y.dismiss=A.dismiss})}function Ei(e){let t=Tt.get(e);if(t){Tt.delete(e),t.pending?.dismiss();for(let n of Ma)e.removeEventListener(n,t.intercept,!0)}}function Na(e,t,n){let i=t.pin,r=Tt.get(e);if(r&&r.config===t&&r.user===n.user?.id&&r.connection===n.connection){r.hass=n;return}if(Ei(e),!i||i.enabled===!1)return;let a=new WeakSet,s={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};s.intercept=o=>{if(a.delete(o))return;let l=o.composedPath()[0],{index:c}=zi(e,l);if(!La(i,s.user,c))return;o.preventDefault(),o.stopImmediatePropagation();let d=structuredClone(o.detail);if(d&&typeof d=="object")for(let p of Object.getOwnPropertySymbols(o.detail))d[p]=o.detail[p];Gs(s,l,()=>{let p=new CustomEvent(o.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});a.add(p),l.dispatchEvent(p)},d?.[Ai])},Tt.set(e,s);for(let o of Ma)e.addEventListener(o,s.intercept,!0)}var An=new WeakMap,Ta=new WeakMap,Pa=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function Mi(e){return Array.isArray(e)?e.map(Mi):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,Mi(e[t])])):e}function Zs(e,t,n){let i=new Map;for(let r of Array.isArray(e.rules)?e.rules:[]){if(!r||r.enabled===!1||!Pa(r.users,t)||r.trigger==="event"&&(!n||typeof r.event_type!="string"||!r.event_type.trim())||!["event","template","idle"].includes(r.trigger)||!r.action?.action||r.trigger==="template"&&(typeof r.template!="string"||!r.template.trim())||r.trigger==="idle"&&!(Number(r.seconds)>0&&Number.isFinite(Number(r.seconds))))continue;let{id:a,name:s,users:o,enabled:l,...c}=r;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(Mi(c));i.has(d)||i.set(d,c)}return i}function Li(e,t){let n=An.get(e);n&&(An.delete(e),n.session?.remove(n,t))}function ja(e){Li(e,!1)}function Ia(e,t,n){let i=t?.reactions,r=n?.user?.id,a=!!n?.user?.is_admin,s=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!r||!s||!Pa(i.users,r)){Li(e,!0);return}let o=An.get(e);if(o&&o.connection===s&&o.user===r&&o.admin===a&&o.options===i){o.config=t,o.hass=n;return}let l=Zs(i,r,a),c=JSON.stringify([...l.keys()]);if(o&&o.connection===s&&o.user===r&&o.admin===a&&o.signature===c){Object.assign(o,{config:t,options:i,hass:n});return}Li(e,!0);let d={host:e,hass:n,config:t,options:i,user:r,admin:a,connection:s,signature:c};if(An.set(e,d),!l.size)return;let p=Ta.get(s);p||Ta.set(s,p=new Map);let h=JSON.stringify([r,c]),m=p.get(h);if(!m){let y=e.ownerDocument?.defaultView||window;m=za(s,r,[...l.values()],y,()=>{p.get(h)===m&&p.delete(h)}),p.set(h,m)}d.session=m,m.add(d),m.start(d)}var Xs={daily_history:ji,compact:Ut,square:$i,activities:Kn,room:wr,panel:_r,header:ia,navigation:ra,weather:sa,wind_rose:ua,flow:xa,energy_balance:vi,hue:Sa},Ys={daily_history:Ln,compact:Kt,activities:ir,room:tn,panel:tn,header:mn,navigation:mn,weather:oa,wind_rose:da,flow:kn,energy_balance:kn,hue:Sn},Qs=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function el(e,t){let n=["header","navigation"].includes(t)?yi(e):void 0,i=new Set([...se(e),...Bt(e,n)]),r=new Set,a=!1;function s(o){if(!(!o||typeof o!="object")){o.condition==="location"&&(a=!0),o.condition==="screen"&&typeof o.media_query=="string"&&r.add(o.media_query);for(let[l,c]of Object.entries(o))["pin","reactions"].includes(l)||(Qs(c)?i.add(c):typeof c=="object"&&s(c))}}return s(e),{ids:[...i],queries:r,location:a}}var Ni=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return Ii(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;It(t,n),this._stop(),this._config=t,this._fields=ar(t),this._watch=el(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;return{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return Fi(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),ja(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],Ys[this.constructor.kind]?.(this.shadowRoot),Ei(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,r=this._dirty;this._dirty=!1;let a=!this._templates||this._connection!==t.connection;if(a){if(this._stop(),this._connection=t.connection,this._templates=or(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,!["activities","header","navigation"].includes(n)){let s=()=>{this._dirty=!0,this._schedule()};this._listeners.push(Ti(this._config,t.connection,s))}if(n!=="activities")for(let s of this._watch.queries){let o=matchMedia(s),l=()=>{this._dirty=!0,this._schedule()};o.addEventListener("change",l),this._listeners.push(()=>o.removeEventListener("change",l))}}Na(this,this._config,t),Ia(this,this._config,t),!(!a&&!r&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(s=>t.states[s]===i.states[s]))&&(this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&Rn(this._config,this._renderConfig)),this._last=t,Xs[n](this.shadowRoot,this._renderConfig,t,this._config))}},Fa=window.customCards??=[],Ba=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,r]]of Object.entries(Nn)){let a=Tn(e);customElements.get(a)||customElements.define(a,class extends Ni{static kind=e}),Fa.some(s=>s.type===a)||Fa.push({type:a,get name(){return"Signature "+(Ba()?t:n)},get description(){return Ba()?i:r},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
