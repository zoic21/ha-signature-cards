/*! Signature Cards v3.0.0 | GPL-3.0-only */
function La(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let r=typeof i=="string"&&e.states?.[i];return r?[i,r.state]:[i]})}function wn(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var Na=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function Qe(e){return typeof e?.condition=="string"&&(!Na.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function et(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:c,...d}=e;return c.length&&(d.weekday=c),d}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:r,...a}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+r,u=c=>({...a,entity_id:c,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(u)}:u(o)}function Ta(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function Pa(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function _n(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let r=t.condition??"state";if(Qe(t))return i?i(t):ja(e.connection,t,n);if(["and","or","not"].includes(r)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>_n(e,l,n,i));if(r==="and")return Ta(o);let s=Pa(o);return r==="not"&&s!==void 0?!s:s}if(r==="view_columns")return!0;if(r==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(r==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(r==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let a=t.entity??t.entity_id??n;if(r==="state"){if(typeof a!="string")return;let o=e.states?.[a],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=La(e,t.state??t.state_not).some(u=>s!=null&&u!=null&&String(s)===String(u));return t.state!=null?l:!l}if(r==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:wn(e,t.below),s=t.above==null?-1/0:wn(e,t.above);return(Array.isArray(a)?a:[a]).some(l=>{let u=e.states?.[l],c=wn(e,t.attribute?u?.attributes?.[t.attribute]:u?.state);return Number.isFinite(c)&&c>s&&c<o})}}function ve(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(r=>_n(e,r,n,i)===!0):typeof t=="object"&&_n(e,t,n,i)===!0}var kn=new WeakMap;function ja(e,t,n){return kn.get(e)?.get(JSON.stringify(et(t,n)))?.result}function Ci(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=kn.get(t);i||kn.set(t,i=new Map);let r=new Set;function a(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(f=>a(f,l));return}if(!Qe(s)){a(s.conditions,l);return}let u=et(s,l),c=JSON.stringify(u);if(r.has(c))return;r.add(c);let d=i.get(c);d||(d={listeners:new Set},i.set(c,d),d.subscription=Promise.resolve().then(()=>t.subscribeMessage(f=>{if(!(typeof f.result!="boolean"||d.result===f.result)){d.result=f.result;for(let m of d.listeners)m()}},{type:"subscribe_condition",condition:u})).catch(()=>{})),d.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(c=>o(c,l));return}let u=s.entity||l;a(s.visibility??s.conditions,u);for(let c of["main","bottom","group","buttons","sub_buttons","sub_button","information"])o(s[c],u)}for(let s of["sub_buttons","sub_button","information"])o(e[s],e.entity);return()=>{for(let s of r){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(u=>u?.()).catch(()=>{})))}}}function _(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function V(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function Ze(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var jt=new Map,An=36e5,Ia=24*An;function Ce(e,t,n=0){let i=jt.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},jt.size>=32&&jt.clear(),jt.set(t,i));let r=l=>{let u=i.formatter.formatToParts(l),c=d=>Number(u.find(f=>f.type===d).value);return Date.UTC(c("year"),c("month")-1,c("day"))},a=r(e)+n*Ia;if(i.dates.has(a))return i.dates.get(a);let o=(a-36*An)/1e3,s=(a+36*An)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);r(l*1e3)<a?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(a,s*1e3),s*1e3}var ht=new WeakMap,Ei=new WeakMap,Fa=`
:host{display:block;color:var(--primary-text-color)}
table{width:100%;border-spacing:0;font:inherit;font-size:13px;font-variant-numeric:tabular-nums}
caption{text-align:start;font-weight:600;font-size:14px}
.heading{display:flex;align-items:center;justify-content:space-between;min-height:34px}
th,td{padding:5px 6px;text-align:start}th:last-child,td:last-child{text-align:end}
button{color:inherit;background:var(--secondary-background-color);border:0;border-radius:50%;min-width:34px;min-height:34px;cursor:pointer}
[hidden]{display:none!important}.message{text-align:center!important}
`;async function Oa(e,t,n){let i=e.config?.time_zone||"UTC",r=Math.min(366,Math.max(1,Math.trunc(Number(t.days)||30))),a=Ce(n,i),o=Ce(n,i,1-r),s=m=>new Date(m).toISOString(),l={types:["change"]};t.units&&(l.units=t.units);let[u,c]=await Promise.all([o===a?{}:e.callWS({type:"recorder/statistics_during_period",statistic_ids:[t.entity],period:"day",start_time:s(o),end_time:s(a-1),...l}),e.callWS({type:"recorder/statistic_during_period",statistic_id:t.entity,fixed_period:{start_time:s(a),end_time:s(n)},...l})]);if(!u||typeof u!="object"||Array.isArray(u)||!c||typeof c!="object"||Array.isArray(c))throw Error("Invalid recorder response");let d=u[t.entity]??[];if(!Array.isArray(d))throw Error("Invalid daily statistics");let f=d.map(({start:m,change:g})=>({start:typeof m=="number"?m:Date.parse(m),change:g})).filter(m=>m.start>=o&&m.start<a);return f.push({start:a,change:c.change}),f.filter(m=>Number.isFinite(m.change)&&(!t.positive_only||m.change>0)).sort((m,g)=>g.start-m.start)}function Wa(e,t,n,i){let r=e.connection||e,a=Ei.get(r);a||Ei.set(r,a=new Map);let o=JSON.stringify([t.entity,t.days,t.units,t.positive_only,e.config?.time_zone,i]),s=a.get(o);if(s&&n-s.at<3e4)return s.result;a.size>=64&&a.delete(a.keys().next().value);let l=Oa(e,t,n);return a.set(o,{at:n,result:l}),l}function Ba(e){let t=_("style");t.textContent=Fa;let n=_("table","history"),i=_("caption","",n),r=_("div","heading",i),a=_("span","title",r),o=_("button","toggle",r),s=_("tr","",_("thead","",n)),l=_("th","",s),u=_("th","",s);l.scope=u.scope="col";let c=_("tbody","",n);e.replaceChildren(t,n);let d={root:e,expanded:!1};function f(){let{hass:g,config:b,rows:h}=d,x=g.locale?.language||g.language||"en",w=x.startsWith("fr");V(a,b.name||g.states?.[b.entity]?.attributes.friendly_name||b.entity),V(l,b.date_label||"Date"),V(u,b.value_label||(w?"Variation":"Change"));let S=Math.max(1,Math.trunc(+b.visible_rows||5));if(o.hidden=!h||h.length<=S,o.textContent=d.expanded?"⌃":"⌄",o.setAttribute("aria-expanded",String(d.expanded)),o.setAttribute("aria-label",d.expanded?w?"Replier":"Collapse":w?"Tout afficher":"Show all"),c.replaceChildren(),!h?.length){let M=_("td","message",_("tr","",c));M.colSpan=2,V(M,d.failed?w?"Historique indisponible":"History unavailable":h?w?"Aucun historique":"No history":w?"Chargement de l’historique…":"Loading history…");return}let C=new Intl.DateTimeFormat(x,{timeZone:g.config?.time_zone||"UTC",day:"numeric",month:"short",year:"numeric"}),L=new Intl.NumberFormat(x,{minimumFractionDigits:2,maximumFractionDigits:2}),A=b.unit??g.states?.[b.entity]?.attributes.unit_of_measurement??"";for(let M of d.expanded?h:h.slice(0,S)){let p=_("tr","",c);V(_("td","",p),C.format(M.start));let N=M.change>0&&M.change<.005?"<"+L.format(.01):L.format(M.change);V(_("td","",p),[N,A].filter(Boolean).join(" "))}}async function m(){if(clearTimeout(d.timer),!d.config?.entity||d.config.popup&&!e.host.preview&&!e.host.editMode&&location.hash!==d.config.popup||d.pending)return;let g=Date.now(),b=g-(d.lastRead||0),h=d.hass.states?.[d.config.entity]?.last_updated,x=d.failed?6e4:h!==d.stamp?3e4:3e5,w=d.hass.config?.time_zone||"UTC",S=Ce(g,w);if(d.today===S&&b<x){d.timer=setTimeout(m,Math.min(x-b,Ce(g,w,1)-g));return}d.today=S,d.pending=!0,d.lastRead=g,d.stamp=h;try{d.rows=await Wa(d.hass,d.config,g,S),d.failed=!1}catch{d.rows=[],d.failed=!0}ht.get(e)===d&&(d.pending=!1,f(),m())}o.addEventListener("click",()=>{d.expanded=!d.expanded,f()});for(let g of["hashchange","location-changed","popstate"])window.addEventListener(g,m);return d.paint=f,d.refresh=m,d.dispose=()=>{clearTimeout(d.timer);for(let g of["hashchange","location-changed","popstate"])window.removeEventListener(g,m)},ht.set(e,d),d}function Sn(e){ht.get(e)?.dispose(),ht.delete(e)}function zi(e,t,n){let i=ht.get(e);(!i||i.config!==t)&&(Sn(e),i=Ba(e)),i.config=t,i.hass=n,t.entity||(i.rows=[]),i.paint(),i.refresh()}var Cn={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],energy_balance:["Bilan énergétique","Energy Balance","Répartition de la consommation du jour.","Breakdown of today’s energy consumption."],daily_history:["Historique journalier","Daily History","Variations quotidiennes d’un compteur.","Daily changes of a cumulative sensor."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},En=e=>"signature-"+e.replaceAll("_","-"),Ra=new Map(Object.keys(Cn).map(e=>["custom:"+En(e),e])),we=e=>Ra.get(e?.type),It=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Mi(e,t,n=[],i=[]){let r=t?.states??{},a=[...new Set([...n,...i,...Object.keys(r)])].filter(It),o=c=>a.find(d=>d.startsWith(c+".")),s=c=>a.find(d=>r[d]?.attributes?.device_class===c),l=(c,d="entity")=>c?{[d]:c}:{},u=c=>c.startsWith("sensor.")&&["total","total_increasing"].includes(r[c]?.attributes?.state_class);switch(e){case"compact":return l(n.find(It)??o("sensor")??a[0]);case"square":case"panel":return l(o("sensor")??a[0]);case"room":return{...l(s("temperature"),"temperature_entity"),...l(s("humidity"),"humidity_entity")};case"activities":{let c=o("media_player")??a[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",path:c&&c!=="/"?c:"/lovelace/0"}]}}case"weather":return l(o("weather"));case"wind_rose":return l(a.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"energy_balance":{let c=a.find(d=>u(d)&&r[d].attributes.device_class==="energy");return c?{imports:[c]}:{}}case"daily_history":return l(a.find(u));case"hue":return l(o("light"))}}function Li(e,t=we(e)){let n=we(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!It(e.entity))throw Error("Signature Cards: invalid entity.");if(e.styles!=null&&typeof e.styles!="string")throw Error("Signature Cards: styles must be CSS text.");if(e.range){let{entity:i,min:r,max:a,step:o=1,end_value:s}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(i)||![r,a,o].every(Number.isFinite)||o<=0||r>=a||s!=null&&(!i.startsWith("input_text.")||typeof s!="string"||!s.length||!Number.isInteger((a-r)/o)))throw Error("Signature Cards: invalid range control.")}if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(i=>!It(i?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function Ni(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.commands_only||t.range||t.multiline||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(r=>/^bottom-/.test(r?.group_name??"")))||["activities","energy_balance"].includes(e)||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var Ti={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function U(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Ti,i)?`var(--${i}-color, ${Ti[i]})`:globalThis.CSS?.supports("color",n)?n:t}function W(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Da(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,r=>r+r).join("")),t.match(/../g).map(r=>Number.parseInt(r,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(r=>r<=255)?i.map(Math.round):null}function qa(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=[];for(let o of e.values){let s=W(o?.value),l=Da(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=W(t);if(i===null)return"var(--secondary-text-color, #888)";let r=o=>`rgb(${o.join(", ")})`,a=n[0];for(let o of n.slice(1)){if(i<=o.at){if(e.transition==="hard"||i<=a.at)return r(a.rgb);let s=(i-a.at)/(o.at-a.at);return r(a.rgb.map((l,u)=>Math.round(l+s*(o.rgb[u]-l))))}a=o}return r(a.rgb)}function Ee(e,t,n,i){let r=n.states?.[i],a=t.color_thresholds,o=n.states?.[a?.entity||i],s=a?.attribute?o?.attributes?.[a.attribute]:o?.state,l=qa(a,s),u=U(t.color),c=l||U(t.background||t.color);e.style.color=l||U(t.icon_color,u),e.style.backgroundColor=l&&a.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${c} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let d=!r||["unknown","unavailable"].includes(r.state),f=W(t.icon_opacity);i&&d&&(f=W(t.icon_opacity_unavailable)??f),e.style.opacity=f===null?"":String(Math.max(0,Math.min(1,f)));let m=U(t.icon_border_color,"");e.style.boxShadow=m?`inset 0 0 0 2px ${m}`:""}var Va=/^[a-z0-9_]+\.[a-z0-9_]+$/,Ha=/^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,$a={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},Ka={active:"mdi:exclamation",pending:"mdi:clock-outline"},Ua={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},Ln="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",Nn=new WeakMap,Pi=new WeakMap,zn=new WeakMap;function Pn(e){return typeof e=="string"&&Va.test(e)}function le(e){if(!e||typeof e!="object")return[];let t=Nn.get(e);if(t)return t;let n=new Set;function i(a){Pn(a)&&n.add(a)}function r(a,o){if(typeof a=="string"){if(Ha.test(o)&&i(a),/\{[\{%]|\$\{/.test(a)){for(let s of a.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of a.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(a))for(let s of a)r(s,o);else if(a&&typeof a=="object")for(let[s,l]of Object.entries(a))if(s==="alert_manager")for(let u of Object.keys(l?.entities||{}))i(u);else["cards","card","pin","signature_pin","reactions","signature_reactions"].includes(s)||r(l,s)}return i(e.entity),r(e,""),t=Object.freeze([...n]),Nn.set(e,t),t}function Tn(e,t){let n=e?.sensors?.[t];return Pn(n)?n:$a[t]}function gt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function Ft(e,t){let n=e?.alert_manager,i=we(e),r=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),a=r?r.map(s=>gt(n,s?.alert_manager)):[];(!r||i==="header")&&a.push(n);let o=new Set;for(let s of a)s!==!1&&(o.add(Tn(s,"active")),o.add(Tn(s,"pending")));return[...o]}var ji={records:new Map,truncated:!1};function Ja(e,t,n){let i=t.states?.[n],r=e.get(n);if(!i)return e.delete(n),ji;if(r?.source===i)return r.index;let a=Number(i.state);if(!Number.isInteger(a)||a<=0)return e.delete(n),ji;let o=i.attributes?.alerts_revision;if(o!=null&&r?.revision===o&&r.count===a&&r.source.last_changed===i.last_changed)return r.source=i,r.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let d of l){if(typeof d?.id!="string"||!Pn(d.entity_id))continue;let[f,m]=d.id.split(":");if(!f||!m)continue;let g=f==="rule"?null:f,b={id:d.id,pack:g,rule:g?null:m},h=s.get(d.entity_id);h?h.push(b):s.set(d.entity_id,[b])}let u=Number(i.attributes?.alerts_omitted)>0,c={records:s,truncated:u};return e.set(n,{source:i,revision:o,count:a,index:c}),c}function Mn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function Ga(e,t,n,i){let r=Mn(n?.entities,t);if(r?.exclude===!0)return null;let a=null;for(let l of e){if(Array.isArray(r?.exclude)&&r.exclude.includes(l.pack??l.rule))continue;let u,c;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(r?.packs||{},l.pack))continue;u=Mn(n?.packs,l.pack),c=Mn(r?.packs,l.pack)}let d=[c,r,u,n];i==="pending"&&d.find(f=>f?.ignore_pending!=null)?.ignore_pending===!0||(!a||l.id<a.record.id)&&(a={record:l,policies:d})}if(!a)return null;let o=Ua[i],s=Ka[i];for(let l of a.policies.reverse()){o=U(l?.colors?.[i],o);let u=l?.icons?.[i];typeof u=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(u)&&(s=u)}return{id:a.record.id,entity:t,state:i,icon:s,color:o}}function Ot(e,t,n=le(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let r=e.connection||e,a=Pi.get(r);a||Pi.set(r,a=new Map);let o=!1;for(let s of["active","pending"]){let l=Ja(a,e,Tn(i,s));o||=l.truncated;for(let u of n){let c=l.records.get(u);if(!c)continue;let d=Ga(c,u,i,s);if(d)return{...d,truncated:o}}}return null}function ce(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Ot(e,t,n);if(!i)return null;let r=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),a=i.state==="active"?r?"Alerte active":"Active alert":r?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",a),o.title=i.truncated?a+(r?" · Liste des alertes partielle":" · Partial alert list"):a,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${Ln})`,o.style.boxShadow=`0 0 0 2px ${Ln}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function be(e,t,n,i){let r=n?.alert_manager?.color_card===!0?Ot(t,n,i):null,a=zn.get(e);if(!r){a&&e.style.backgroundColor===a.applied&&(e.style.backgroundColor=a.original),zn.delete(e);return}let o=a&&e.style.backgroundColor===a.applied?a.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${r.color} 16%, ${Ln})`,zn.set(e,{original:o,applied:e.style.backgroundColor})}function jn(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(Nn.set(t,Object.freeze([...new Set([...le(e),...le(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>jn(n,t.items?.[i])))}function _e(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let r=i.attributes[n];return r==null?"—":e.formatEntityAttributeValue?.(i,n)??String(r)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(r=>r!=null&&r!=="").join(" ")}function pe(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function Wt(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function Ii(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return pe(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let r=document.createElement("ha-state-icon");return r.hass=e,r.stateObj=i,r.setAttribute("aria-hidden","true"),r}function Te(e,t,n={}){let i=n.illustration||n.image,r=typeof i=="object"&&i?i:{image:i},a=e?.themes?.darkMode,o=a==null?null:a?r.image_dark:r.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=r.media_artwork===!0&&Wt(s),u=l||Wt(o)||Wt(r.image)||!i&&!n.icon&&Wt(s);if(!u)return Ii(e,t,n);let c=Math.min(16,Math.max(1,Math.trunc(Number(r.columns))||1)),d=Math.min(16,Math.max(1,Math.trunc(Number(r.rows))||1)),f=a?r.index_dark??r.index:r.index,m=Number(f??0),g=!l&&(c>1||d>1);if(g&&(!Number.isInteger(m)||m<0||m>=d*c||f==="")){let x=document.createElement("span");return x.dataset.artwork="empty",x.setAttribute("aria-hidden","true"),x}let b=document.createElement("img");b.alt="",b.draggable=!1,b.decoding="async";let h=document.createElement("span");if(h.dataset.artwork=g?"atlas":"image",h.setAttribute("aria-hidden","true"),h.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",b.addEventListener("error",()=>h.replaceChildren(Ii(e,t,n)),{once:!0}),g){let x=(w,S)=>S===1?0:Math.max(-50,Math.min(50,Number(w)||0));b.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(b.style,{width:c*100+"%",height:d*100+"%",left:-(m%c*100+x(a?r.offset_x_dark??r.offset_x:r.offset_x,c))+"%",top:-(Math.floor(m/c)*100+x(a?r.offset_y_dark??r.offset_y:r.offset_y,d))+"%"})}else b.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return b.src=u,h.append(b),h}function ye(e,t,n,i={action:"more-info"},r){let a=typeof i=="string"?{action:i}:i;return!a||a.action==="none"?void 0:(r?.getRootNode?.().host===t?r:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:a},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var In=new WeakMap;function Q(e,t,n,i,r={}){let a=In.get(e);if(a){Object.assign(a,{hass:t,host:n,entityId:i,config:r});return}let o={hass:t,host:n,entityId:i,config:r};In.set(e,o);let s,l,u,c=!1,d=!1,f=h=>{let x=o.config[h+"_action"];return x&&x!=="none"&&x.action!=="none"},m=h=>{e.isConnected&&ye(o.hass,o.host,o.entityId,o.config[h+"_action"],e)},g=h=>{for(let x of h.composedPath()){if(x===e)break;if(x?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||In.has(x))return!0}return!1},b=()=>{clearTimeout(s),u=null};e.addEventListener("pointerdown",h=>{g(h)||h.button!==0||h.isPrimary===!1||(b(),d=c=!1,u=[h.clientX,h.clientY],f("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,c=!0,m("hold")},500)))}),e.addEventListener("pointermove",h=>{u&&Math.hypot(h.clientX-u[0],h.clientY-u[1])>8&&(d=!0,b())});for(let h of["pointercancel","pointerleave"])e.addEventListener(h,()=>{u&&(d=!0),b()});e.addEventListener("pointerup",b),e.addEventListener("contextmenu",h=>{!g(h)&&f("hold")&&h.preventDefault()}),e.addEventListener("click",h=>{if(!g(h)){if(h.stopPropagation(),c||d){c=d=!1;return}if(!f("double_tap")||h.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",h=>{!g(h)&&!h.repeat&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),h.stopPropagation(),m("tap"))}))}var tt=`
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
`,Za=e=>e;function Xa(e,t=_("button","select-face")){let n=!t.firstChild,i=n?_("span","selector-icon",t):null,r=n?_("span","caption",t):null,a=pe("mdi:chevron-down");a.className="chevron",t.append(a),t.slot="trigger";let o=_("div","sub selector"),s=_("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(t);let l=_("select","selector-fallback",o),u=[],c,d,f,m=[],g;function b(x,w){l.disabled||x===f||!u.includes(x)||e(x,w)}s.addEventListener("wa-select",x=>b(x.detail?.item?.value,t)),l.addEventListener("change",()=>{let x=l.value;l.value=f,b(x,l)});function h({values:x,value:w,label:S,caption:C,glyph:L,disabled:A=!1,optionLabel:M=Za}){u=x;let p=JSON.stringify(u);if(p!==c||M!==d){for(let N of m)N.remove();m=u.map(N=>{let y=_("ha-dropdown-item");return y.setAttribute("value",N),V(y,M(N)),y}),s.append(...m),l.replaceChildren(...u.map(N=>new Option(M(N),N))),c=p,d=M}f=w,l.value=f;for(let N of m)N.toggleAttribute("selected",N.getAttribute("value")===f);l.disabled=t.disabled=A||!u.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",S),t.setAttribute("aria-label",S),t.title=S,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(V(r,C),L!==g&&(i.replaceChildren(...L?[pe(L)]:[]),g=L),i.hidden=!L)}return{el:o,face:t,chevron:a,select:l,update:h}}function He(e,t,n){let i,r=Xa((a,o)=>{let{hass:s,id:l,domain:u,media:c}=i;ye(s,e,l,{action:"perform-action",perform_action:u+(c?".select_source":".select_option"),target:{entity_id:l},data:c?{source:a}:{option:a}},o)},t);return{...r,update(a,o,s,l=!1,u={}){let c=o?.split(".")[0],d=c==="media_player",f=a.states?.[o],m=f?.attributes?.[d?"source_list":"options"],g=Array.isArray(m)?m:[],b=(d?f?.attributes?.source:f?.state)??"",h=s||f?.attributes?.friendly_name||o||"—",x=n?g.includes(b)?n(b):"—":d?b:f&&_e(a,o);i={hass:a,id:o,domain:c,media:d},r.update({values:g,value:b,label:h,optionLabel:n,caption:u.show_state===!1?u.name:x||u.name||h,glyph:u.show_icon===!1?void 0:u.icon,disabled:l||!["select","input_select","media_player"].includes(c)||["unknown","unavailable"].includes(f?.state)})}}}var Ya=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function je(e,t,n,i){let r=e.states?.[t],a=n?r?.attributes?.[n]:r?.state,o=W(a),s=o!==null,l=s&&!n?String(r?.attributes?.unit_of_measurement??""):"";if(s&&!n&&Number.isInteger(i)&&i>=0&&i<=6){let f=new Intl.NumberFormat(e.locale?.language||e.language,{maximumFractionDigits:i}).format(o);return{value:f,unit:l,text:l?`${f} ${l}`:f,numeric:s}}let u=String(_e(e,t,n)??"—"),c=l&&u.endsWith(l)?u.slice(0,-l.length).trimEnd():u,d=l&&!u.endsWith(l)?`${u} ${l}`:u;return{value:c,unit:l,text:d,numeric:s}}function Me(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let a=String(t);return Ya.test(a)?{text:je(e,a).text,entity:a}:{text:a}}let i=t.entity||n,r=t.text==null?je(e,i,t.attribute).text:String(t.text);return t.name&&(r=`${t.name} · ${r}`),{text:`${t.prefix??""}${r}${t.suffix??""}`,entity:i}}var Qa=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),eo={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Bt(e){let t=e.entity?.split(".")[0],n=eo[t]||(Qa.has(t)?"toggle":"none");return e.controls===!1||e.controls==="none"?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":!e.controls||["auto","native"].includes(e.controls)||e.controls===n?n:"none"}function to(e,t=!1,n="°C"){let i=e?.attributes||{};return t&&!Fi(e)?null:t?On(e,i.temperature,i.min_temp,i.max_temp,i.target_temp_step??(n==="°F"?1:.5)):On(e,e?.state,i.min,i.max,i.step)}function no(e){let t=e?.attributes||{};return On(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function On(e,t,n,i,r){let[a,o,s,l]=[t,n,i,r].map(W);if([a,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(e?.state))return null;let u=c=>Math.min(s,Math.max(o,Number((a+c*l).toFixed(10))));return{value:a,down:u(-1),up:u(1)}}function Fi(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function bt(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function nt(e,t){e.setAttribute("aria-label",t),e.title=t}function Fn(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Ie(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Rt(e,t,n){let i=t.entity,r=i?.split(".")[0],a=Bt(t),o=[],s,l,u,c,d,f=()=>ye(s,n,i,{action:"more-info"}),m=(h,x={})=>ye(s,n,i,{action:"perform-action",perform_action:`${r}.${h}`,target:{entity_id:i},data:x}),g=h=>{s=h,l=s.states?.[i],u=!l||["unknown","unavailable"].includes(l.state);for(let x of o)x();e.hidden=![...e.children].some(x=>!x.hidden)};function b(h,x,w,S,C,L){let A=Fn(e);return A.append(pe(h)),A.addEventListener("click",S),o.push(()=>{nt(A,bt(s,x,w)),A.hidden=L?!L():!1,A.disabled=u||(C?!C():!1)}),A}if(a==="toggle"){let h=Fn(e,"switch");h.setAttribute("role","switch"),h.addEventListener("click",()=>ye(s,n,i,{action:"toggle"})),o.push(()=>{nt(h,l?.attributes?.friendly_name||t.name||i),h.setAttribute("aria-checked",String(l?.state==="on")),h.disabled=u})}else if(["number","climate","humidity"].includes(a)){let C=function(M){if(c||!d||d[M]===d.value)return;c={before:d.value,timer:setTimeout(()=>{c=void 0,g(s)},5e3)};let p=d[M];g(s),m(`set_${w}`,{[w]:p})},h=a==="climate",x=a==="humidity",w=h?"temperature":x?"humidity":"value",S=()=>x?"%":h?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{d=x?no(l):to(l,h,S()),c&&c.before!==d?.value&&(clearTimeout(c.timer),c=void 0)});let L=()=>x?l?.attributes?.humidity!=null:!h||Fi(l);b("mdi:minus","Diminuer","Decrease",()=>C("down"),()=>d&&d.down!==d.value&&!c,L);let A=Fn(e);A.addEventListener("click",f),o.push(()=>{A.hidden=!L();let M=d?.value;A.textContent=M==null?"—":`${new Intl.NumberFormat(s.locale?.language||s.language,{maximumFractionDigits:10}).format(M)}${S()?` ${S()}`:""}`,nt(A,`${bt(s,"Détails","Details")} · ${A.textContent}`)}),b("mdi:plus","Augmenter","Increase",()=>C("up"),()=>d&&d.up!==d.value&&!c,L)}else if(a==="cover"){let x=function(w){if(l?.attributes?.assumed_state)return!0;let S=W(l?.attributes?.current_position);return w?l?.state!=="opening"&&(S===null?l?.state!=="open":S<100):l?.state!=="closing"&&(S===null?l?.state!=="closed":S>0)},h=w=>Ie(l,w);b("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>x(!0),()=>h(1)),b("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>h(8)),b("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>x(!1),()=>h(2))}else if(a==="media"){let h=()=>l?.state==="playing",x=()=>["off","standby"].includes(l?.state),w=t.hide||{},S=()=>x()?"turn_on":"turn_off";b("mdi:power","Marche / arrêt","Power",()=>m(S()),null,()=>!w.power_button&&Ie(l,x()?128:256)),b("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!x(),()=>!w.previous_button&&Ie(l,16)),b("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!x(),()=>!w.next_button&&Ie(l,32));let C=()=>h()?Ie(l,1)?"media_pause":"media_stop":"media_play",L=b("mdi:play","Lecture","Play",()=>m(C()),()=>!x(),()=>!w.play_pause_button&&Ie(l,h()?4097:16384));o.push(()=>{let N=C(),y={media_pause:"pause",media_stop:"stop",media_play:"play"}[N];L.firstChild.icon=`mdi:${y}`;let T=N==="media_stop"?bt(s,"Arrêter","Stop"):h()?"Pause":bt(s,"Lecture","Play");nt(L,T)});let A=b("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!x(),()=>!w.volume_button&&Ie(l,8));o.push(()=>{let N=l?.attributes?.is_volume_muted===!0;A.firstChild.icon=N?"mdi:volume-off":"mdi:volume-high",A.setAttribute("aria-pressed",String(N)),N&&nt(A,bt(s,"Rétablir le son","Unmute"))});let M=()=>!w.volume_button&&Ie(l,1024)&&!Ie(l,4);b("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!x(),M),b("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!x(),M);let p=document.createElement("input");p.type="range",p.min="0",p.max="100",p.step="1",e.append(p),p.addEventListener("change",()=>{m("volume_set",{volume_level:Number(p.value)/100})===!1&&(p.value=String(Math.round((W(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let N=W(l?.attributes?.volume_level);p.hidden=w.volume_button===!0||!Ie(l,4),p.disabled=u||x()||N===null,p.matches(":active")||(p.value=String(Math.round((N??0)*100))),nt(p,"Volume"),p.setAttribute("aria-valuetext",`${p.value} %`)})}else if(a==="select"){let h=He(n);e.append(h.el),o.push(()=>h.update(s,i,t.name,u,{...t,show_state:!0}))}return{update:g,dispose(){clearTimeout(c?.timer)}}}function Oi(e,t,n){let{entity:i,min:r,max:a,step:o=1,end_value:s,unit:l=""}=t,u=_("div","range",e),c=_("output","range-value",u),d=_("input","range-input",u),f=_("span","range-error",u);f.hidden=!0,f.setAttribute("role","alert"),d.type="range",d.min=r,d.max=s==null?a:a+o,d.step=o;let m,g,b=!1,h;function x(C){let L=C==null?"—":C===s?s:[C,l].filter(A=>A!=="").join(" ");u.style.setProperty("--range-fill",(Number(d.value)-r)/(Number(d.max)-r)*100+"%"),V(c,L),d.setAttribute("aria-valuetext",L)}let w=()=>s!=null&&Number(d.value)>a?s:d.value;function S(C){m=C;let L=m.states?.[i],A=L?.state;if(g!==void 0&&A===g&&(clearTimeout(h),g=void 0),d.disabled=!L||["unknown","unavailable"].includes(A)||g!==void 0,d.setAttribute("aria-label",t.label||L?.attributes?.friendly_name||i),g!==void 0||b)return;let M=A!=null&&A!==""&&Number.isFinite(Number(A));d.value=s!=null&&A===s?d.max:M?Math.min(Number(A),a):r,x(s!=null&&A===s||M?A:null)}d.addEventListener("input",()=>{b=!0,f.hidden=!0,x(w())});for(let C of["blur","pointercancel"])d.addEventListener(C,()=>{b=!1,S(m)});return d.addEventListener("change",()=>{b=!1;let C=w();if(C===m.states[i]?.state){S(m);return}let L=i.split(".")[0];if(ye(m,n,i,{action:"perform-action",perform_action:L+".set_value",target:{entity_id:i},data:{value:L==="input_text"?C:Number(C)}},d)===!1){S(m);return}g=C,d.disabled=!0,h=setTimeout(()=>{g=void 0,V(f,(m.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),f.hidden=!1,S(m)},8e3)}),{update:S,dispose(){clearTimeout(h)}}}var Dt=`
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
${tt}
input[type=range] { width:clamp(50px,15vw,80px); margin:0; accent-color:var(--accent); }
.mode-badge { position:absolute; display:grid; place-items:center; z-index:2; inset-inline-start:-4px; bottom:-4px; width:14px; height:14px; background:var(--surface); color:var(--primary-text-color); border:1px solid currentColor; border-radius:50%; font-size:9px; font-weight:700; line-height:1; pointer-events:auto; }
.mode-badge::after { content:''; position:absolute; inset:-15px; border-radius:50%; }
`;var Vt=new WeakMap,qt={action:"more-info"},Wi={action:"none"},io=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function ro(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let a={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:a||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&io.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function ao(e,t){let{fill:n,entity:i}=t;if(!n||n.enabled===!1||!["none","toggle"].includes(Bt(t)))return null;let r=e.states?.[i],a=W(r?.state),o=n.reference_entity&&e.states?.[n.reference_entity],s=W(n.reference_entity?o?.state:n.max);return n.reference_entity&&(r?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||a===null||s===null||s<=0?null:Math.min(100,Math.max(0,a/s*100))}function oo(e,t,n){if(!n||!t.includes("**")){V(e,t);return}if(e.dataset.boldText===t&&e.querySelector("strong"))return;e.dataset.boldText=t;let i=t.split(/(\*\*[^*]+\*\*)/g);e.replaceChildren(...i.map(r=>{if(!r.startsWith("**")||!r.endsWith("**"))return document.createTextNode(r);let a=_("strong");return a.textContent=r.slice(2,-2),a}))}function so(e){let t=e.sub_buttons??e.sub_button;return(Array.isArray(t)?t:[...t?.main||[],...t?.bottom||[]]).flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).filter(Boolean).map((r,a)=>{let o=typeof r=="string"?{entity:r}:r,s=e.sub_button_styles?.[o.css_class]??e.sub_button_styles?.[a+1];return{...o,...s}})}function lo(e,t,n,i,r,a){let o=n.entity||r.entity;if(n.type==="select"||n.sub_button_type==="select"){let m=He(i);return e.append(m.el),m.el.dataset.pinIndex=String(a+1),m.el.dataset.classes=n.css_class||"",m.el.classList.toggle("flat",n.show_background===!1),g=>{m.el.hidden=!ve(g,n.visibility??n.conditions,o),m.update(g,o,n.name,!1,n)}}let s=n.type==="mode_badge"&&r.show_icon!==!1,l=n.type==="switch"||n.type==="toggle",u=_("button",s?"mode-badge":l?"switch":"sub",s?t:e);u.dataset.classes=n.css_class||"",u.dataset.pinIndex=String(a+1);let c=!l&&!s&&n.show_icon!==!1&&(n.icon||n.show_icon===!0||!n.show_state&&!n.name)?_("span","sub-icon",u):null,d=l?null:_("span","caption",u),f;return u.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&u.setAttribute("role","switch"),m=>{if(u.hidden=!ve(m,n.visibility??n.conditions,o),u.hidden)return;let g=m.states?.[o],b=je(m,o,n.attribute),h=n.name??(n.show_name||s?g?.attributes?.friendly_name:"");s&&!n.name&&(h=g?.state==="on"?"Auto":g?.state==="off"?(m.language||"").startsWith("fr")?"Manuel":"Manual":"—");let x=n.show_state??(!c&&!h&&!l),w=[n.show_name===!1?"":h,x?b.text:""].filter(Boolean).join(" "),S=String(w||h||g?.attributes?.friendly_name||o||"—"),C=W(n.opacity);if(u.style.opacity=C===null?"":String(Math.max(0,Math.min(1,C))),l&&n.color&&u.style.setProperty("--switch-accent",U(n.color,"var(--accent)")),!l&&!s&&n.color&&!c&&(u.style.color=U(n.color,"")),!s&&!l&&n.show_background!==!1&&n.background&&(u.style.backgroundColor=U(n.background,"")),u.setAttribute("aria-label",S),u.title=S,d&&V(d,s?S.charAt(0):w),l&&u.setAttribute("aria-checked",String(g?.state==="on"||g?.state==="locked")),c){let A=[n.icon||g?.attributes?.icon,g?.attributes?.entity_picture,!!g];(!f||A.some((M,p)=>M!==f[p]))&&(c.replaceChildren(Te(m,o,{icon:n.icon})),f=A),c.firstChild?.localName==="ha-state-icon"&&(c.firstChild.hass=m,c.firstChild.stateObj=g),(n.color||n.icon_color||n.color_thresholds)&&(Ee(c,{...n,show_background:!1},m,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(u.style.backgroundColor=`color-mix(in srgb, ${c.style.color} 16%, var(--surface))`))}s&&n.background&&(u.style.backgroundColor=U(n.background,"")),s&&n.color&&(u.style.color=U(n.color,""));let L=l||s?{action:"toggle"}:o?qt:Wi;Q(u,m,i,o,{...n,tap_action:n.tap_action??L})}}function co(e,t){let n=_("style");n.textContent=Dt;let i=_("ha-card");i.classList.toggle("commands-only",t.commands_only===!0),e.replaceChildren(n,i);let r=_("div","gauge",i),a=_("button","main",i),o=_("div","identity",i),s=_("span","icon-box",o),l=_(t.icon_actions?"button":"span","icon",s),u=_("span","words",o),c=_("span","name",u),d=_("button","secondary",u),f=t.value_style==="button"&&!!t.entity,m=_(t.entity?"button":"span","value",i),g=_("span","reading",m),b=_("span","unit",m),h=_("div","subs",i),x=_("div","controls",i);t.sub_buttons_position==="end"&&i.append(h);let w=t.range&&Oi(i,t.range,e.host),S=Rt(x,t,e.host),C=so(t),L=new Map;function A(z){if(!z)return h;if(!L.has(z)){let E=_("div","lane",h);E.dataset.group=z,L.set(z,E)}return L.get(z)}let M=C.map((z,E)=>lo(A(z.group_name),s,z,e.host,t,E)),p=le(t),N,y,T={root:e,config:t,card:i,update:k,dispose(){S.dispose(),w?.dispose()}};function k(z){let E=t.entity,j=z.states?.[E],D=Bt(t),X=t.compact_mode==="value",Z=t.name??j?.attributes?.friendly_name??E??"—",K=!!E||[t.tap_action,t.hold_action,t.double_tap_action].some(Boolean),J=t.tap_action??(E?qt:Wi);a.hidden=!K,a.setAttribute("aria-label",String(Z)),Q(a,z,e.host,E,{...t,tap_action:J}),i.style.setProperty("--accent",U(t.color)),i.dataset.controlKind=D,i.classList.toggle("no-hover",t.hover===!1),i.classList.toggle("tinted",String(t.color_background).toLowerCase()==="true"),i.style.borderColor=U(t.border_color,"");let re=W(t.flat_button_padding);re!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,re))}px`);let Se=ao(z,t);r.hidden=Se===null,Se!==null&&i.style.setProperty("--fill",`${Se}%`),c.hidden=t.show_name===!1,c.classList.toggle("two-lines",t.name_lines===2||!X),V(c,String(Z));let ne=je(z,E,t.attribute,t.precision);if(t.state!=null){let te=String(t.state),me=te.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);ne={text:te,value:me?me[1].trim():te,unit:me?.[2]||"",numeric:W(te)!==null||!!me}}m.hidden=!X||t.show_state===!1||["number","climate","humidity"].includes(D)||!E&&t.state==null,m.classList.toggle("button",f),m.classList.toggle("flat",t.value_background===!1),m.classList.toggle("textual",!ne.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(ne.value)),E&&(Q(m,z,e.host,E,{tap_action:qt}),m.setAttribute("aria-label",`${Z} · ${ne.text}`)),V(g,ne.value),V(b,ne.unit),b.hidden=!ne.unit;let oe=Me(z,t.secondary,E);t.secondary==null&&!X&&t.show_state!==!1&&(E||t.state!=null)&&(oe.text=D==="media"&&j?.attributes?.media_title?[j.attributes.media_title,j.attributes.media_artist].filter(Boolean).join(" · "):ne.text),d.hidden=!oe.text,d.classList.toggle("multiline",t.multiline===!0||X&&t.secondary!=null&&t.multiline!==!1),d.classList.toggle("action",!!oe.entity),d.tabIndex=oe.entity?0:-1,oe.entity&&Q(d,z,e.host,oe.entity,{tap_action:qt}),oo(d,oe.text,t.secondary_bold),o.hidden=!!t.commands_only,t.icon_actions&&(l.setAttribute("aria-label",t.icon_actions.label||Z),Q(l,z,e.host,E,t.icon_actions));let se=[!!j,j?.attributes?.entity_picture,j?.attributes?.icon,z.themes?.darkMode];(!N||se.some((te,me)=>te!==N[me]))&&(l.replaceChildren(Te(z,E,t)),N=se),l.firstChild?.localName==="ha-state-icon"&&(l.firstChild.hass=z,l.firstChild.stateObj=j),Ee(l,ro(t,j,D),z,E),l.hidden=t.show_icon===!1,y?.remove(),y=ce(z,t,p),y?(s.append(y),s.style.minWidth=l.hidden?"16px":""):s.style.minWidth="",s.hidden=l.hidden&&!y;for(let te of M)te(z);for(let te of L.values())te.hidden=![...te.children].some(me=>!me.hidden);h.hidden=![...h.children].some(te=>!te.hidden),w?.update(z),S.update(z),be(i,z,t,p),t.commands_only&&Ze(T,!h.hidden||e.host.editMode||e.host.preview)}return T}function Ht(e,t,n){let i=Vt.get(e);if(!i||i.config!==t||i.card.parentNode!==e){let r=i?.ownsHidden;i?.dispose(),i=co(e,t),i.ownsHidden=r,Vt.set(e,i),r&&!t.commands_only&&Ze(i,!0)}i.update(n)}function $t(e){let t=Vt.get(e);t&&Ze(t,!0),t?.dispose(),Vt.delete(e)}var uo=`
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
`,Bi=new WeakMap;function he(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function po(e){let t=Bi.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=uo;let i=he("ha-card","square"),r=he("button","surface"),a=he("div","body"),o=he("span","main-icon"),s=he("div","title"),l=he("button","value"),u=he("span","number"),c=he("span","unit");l.append(u,c);let d=he("button","secondary"),f=he("span","art");f.setAttribute("aria-hidden","true");let m=he("div","footer"),g=he("div","buttons"),b=he("span","alert");m.append(d,g),a.append(o,s,l,f,m),i.append(r,a,b),e.replaceChildren(n,i);let h={card:i,body:a,surface:r,icon:o,title:s,value:l,number:u,unit:c,secondary:d,art:f,buttons:g,alert:b,subViews:new Map};return Bi.set(e,h),h}function Kt(e,t){let n=t==null?"":String(t);e.textContent!==n&&(e.textContent=n)}function mo(e,t,n){if(e._signatureText===t&&e._signatureBold===n)return;e._signatureText=t,e._signatureBold=n;let r=(n?String(t).split(/(\*\*[^*\n]+\*\*)/g):[String(t)]).map((a,o)=>{if(o%2===0)return document.createTextNode(a);let s=document.createElement("strong");return s.textContent=a.slice(2,-2),s});e.replaceChildren(...r)}function Wn(e,t,n,i){let r=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,t.states?.[n]?.attributes?.entity_picture,t.states?.[n]?.attributes?.icon,!!t.states?.[n]]);e._signatureArt!==r&&(e.replaceChildren(Te(t,n,i)),e._signatureArt=r);let a=e.firstElementChild;return a?.localName==="ha-state-icon"&&(a.hass=t,a.stateObj=t.states?.[n]),a}function fo(e){let t=e.sub_buttons;return Array.isArray(t)?t.map((n,i)=>{let r=typeof n=="string"?{entity:n}:n;if(!r||typeof r!="object")return null;let a=e.sub_button_styles||{};return{...a[r.css_class]??a[i+1]??{},...r,entity:r.entity||e.entity,index:i}}).filter(Boolean):[]}function ho(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.show_attribute&&!n.attribute}function go(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function bo(e,t,n,i){let{buttons:r,card:a,subViews:o}=e,s=fo(n),l=s.filter(m=>ve(i,m.visibility??m.conditions,m.entity)),u=new Set(l.map(m=>m.index));for(let[m,g]of o)u.has(m)||(g.element.remove(),o.delete(m));let c=null;for(let m of l){let g=o.get(m.index);if(!g){let N=he("button","sub"),y=he("span","sub-icon"),T=he("span","sub-label"),k=he("span","sub-alert");N.append(y,T,k),g={element:N,icon:y,label:T,badge:k},o.set(m.index,g)}let{element:b,icon:h,label:x,badge:w}=g;b.dataset.position=String(m.index+1),b.dataset.pinIndex=String(m.index+1),(b.previousElementSibling!==c||b.parentNode!==r)&&r.insertBefore(b,c?c.nextElementSibling:r.firstElementChild),c=b;let S=i.states?.[m.entity],C=m.type==="switch",L=m.name??S?.attributes?.friendly_name??m.entity??"",A=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&A.push(L),(m.show_state||m.attribute||m.show_attribute)&&A.push(je(i,m.entity,m.attribute).text);let M=A.join(" · ");Kt(x,M),x.hidden=!M||C,b.setAttribute("aria-label",[L,...A.filter(N=>N!==L)].filter(Boolean).join(" · ")),b.title=b.getAttribute("aria-label"),b.classList.toggle("switch",C),C?(b.setAttribute("role","switch"),b.setAttribute("aria-checked",["on","locked","open"].includes(S?.state)?"true":"false")):(b.removeAttribute("role"),b.removeAttribute("aria-checked")),h.hidden=m.show_icon===!1||C,h.hidden||Wn(h,i,m.entity,{icon:m.icon}),Ee(b,{...m,color:m.color??n.color},i,m.entity);let p=ce(i,n,m.entity?[m.entity]:[]);w.replaceChildren(...p?[p]:[]),Q(b,i,t.host,m.entity,go(m))}r.toggleAttribute("hidden",l.length===0);let d=n.controls==="measure",f=ho(n,s);r.classList.toggle("measure",d),r.classList.toggle("corner",f),a.classList.toggle("has-buttons",l.length>0),a.classList.toggle("has-corner",f&&l.length>0),a.classList.toggle("reserve-detail",d&&n.reserve_measure_detail===!0)}var Ri={tap_action:{action:"more-info"}};function Di(e,t,n){let i=po(e),{card:r,surface:a,icon:o,title:s,value:l,number:u,unit:c,secondary:d,art:f,alert:m}=i,g=t.entity,b=n.states?.[g],h=t.name??b?.attributes?.friendly_name??g??"",x=Me(n,t.secondary,g),w=x.text.trim()!=="",S=t.state==null?je(n,g,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},C=t.unit??S.unit,L=t.illustration||t.image,A=!1;if(L){let k=Wn(f,n,g,t);A=!!k&&(k.localName==="img"||!!k.querySelector("img"))}f.toggleAttribute("hidden",!A),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!L),o.hidden||(Wn(o,n,g,{icon:t.icon}),Ee(o,t,n,g)),r.classList.toggle("no-icon",o.hidden),r.classList.toggle("illustrated",A),r.classList.toggle("auto",t.auto_height===!0),r.classList.toggle("no-hover",t.hover===!1),r.classList.toggle("multiline",t.multiline===!0),r.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),r.classList.toggle("center-value",t.center_value_without_secondary===!0&&!w&&!t.auto_height&&!A&&t.controls!=="measure"),r.style.setProperty("--dp-accent",U(t.color));let M=U(t.border_color,"");r.style.boxShadow=M?"inset 0 0 0 2px "+M:"",Kt(s,h),s.toggleAttribute("hidden",t.show_name===!1),s.title!==h&&(s.title=h),Kt(u,S.value),Kt(c,C),l.toggleAttribute("hidden",t.show_state===!1||S.value==="");let p=[S.value,C].filter(Boolean).join(" ");l.title!==p&&(l.title=p);let N=[h,p].filter(Boolean).join(" · ");l.ariaLabel!==N&&(l.ariaLabel=N),Q(l,n,e.host,g,Ri),d.toggleAttribute("hidden",!w),mo(d,x.text,t.secondary_bold===!0),d.title!==x.text&&(d.title=x.text),d.toggleAttribute("disabled",!x.entity),d.style.pointerEvents=x.entity?"":"none",x.entity&&Q(d,n,e.host,x.entity,Ri),a.ariaLabel!==h&&(a.ariaLabel=h),Q(a,n,e.host,g,t),bo(i,e,t,n);let y=le(t),T=ce(n,t,y);m.classList.toggle("on-icon",!o.hidden),m.replaceChildren(...T?[T]:[]),be(r,n,t,y)}function Ut(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,r=Date.parse(n.media_position_updated_at),a=e.state==="playing"&&Number.isFinite(r),o=Math.min(i??1/0,n.media_position+(a?Math.max(0,t-r)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:a&&(i===null||o<i)}}function Be(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var yt=new Map;function yo(e,t){let n=JSON.stringify([e,t]);return yt.has(n)||(yt.size>=32&&yt.clear(),yt.set(n,new Intl.DateTimeFormat(e,t))),yt.get(n)}var vt=new WeakMap,Le={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},Jt=new Set(["off","standby"]),$i=new Set(["switch","light","input_boolean","fan","remote"]),qi={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},xo=`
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
`;function wt(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function $e(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function vo(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if($i.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&$e(t,Le.volume)?"volume":["tv","projector"].includes(i)&&$e(t,Le.turn_on|Le.turn_off)?"power":$e(t,Le.play|Le.pause)?"play_pause":$e(t,Le.volume)?"volume":$e(t,Le.turn_on|Le.turn_off)?"power":"none"}function Ki(e,t,n){if(!wt(t))return;let i=e.entity.split(".")[0],r=Jt.has(t.state);if(n==="power"){let a=r?"turn_on":"turn_off";if($i.has(i)||i==="media_player"&&$e(t,Le[a]))return i+"."+a}if(i==="media_player"){if(n==="volume"&&$e(t,Le.volume))return"media_player.volume_set";if(n==="play_pause"){let a=t.state==="playing"||t.state==="buffering";if($e(t,a?Le.pause:Le.play))return a?"media_player.media_pause":"media_player.media_play"}}}function Ui(e,t,n){return Array.isArray(e.information)||e.secondary!=null||!e.entity.startsWith("media_player.")||!wt(t)||Jt.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:Ut(t)}function wo(e,t,n){if(!t||typeof t!="object")return"";let i=e.states?.[t.entity||n],r=t.attribute?i?.attributes?.[t.attribute]:i?.state;if(t.text==null&&(!wt(i)||r==null||r===""))return"";if(t.format!=="time"||t.text!=null)return Me(e,t,n).text;let a=Date.parse(r);if(!Number.isFinite(a))return"";let o=yo(e.locale?.language||e.language||"en",{hour:"2-digit",minute:"2-digit",timeZone:e.config?.time_zone}).format(a);return Me(e,{...t,text:o},n).text}function _o(e,t,n,i,r=Ui(t,n,i)){if(Array.isArray(t.information))return t.information.map(o=>wo(e,o,t.entity)).filter(Boolean).join(" · ");if(t.secondary===!1)return"";if(t.secondary!=null)return Me(e,t.secondary,t.entity).text;if(!wt(n))return _e(e,t.entity);let a=n.attributes;return i==="volume"&&a.source?a.source:t.entity.startsWith("media_player.")&&!Jt.has(n.state)&&a.media_title?r?a.media_title+" · "+Be(r.position):a.media_title:_e(e,t.entity)}function Ji(e){let{hass:t,item:n,entity:i,mode:r}=e.current,a=Ui(n,i,r);e.ticking=!!a?.ticking;let o=_o(t,n,i,r,null),s=a?" · "+Be(a.position):"";if(e.detail.classList.toggle("with-clock",!!a),e.clock.hidden=!a,a){let u=Math.max(a.position,a.duration??35999),c=" · "+Be(u);e.clock.dataset.reserve!==c&&(e.clock.dataset.reserve=c)}V(e.detailLabel,o),V(e.clockValue,s);let l=[e.name.textContent,o+s].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}function Gi(e){let t=!document.hidden&&Array.from(e.rows.values()).some(n=>n.ticking);t&&!e.clock?e.clock=setInterval(e.tick,1e3):!t&&e.clock&&(clearInterval(e.clock),e.clock=void 0)}var xt=e=>e==null||e==="none"||e.action==="none";function Vi(e,t){let{current:n,host:i}=e;if(n.mode==="action"){let o=n.item.command?.tap_action;xt(o)||ye(n.hass,i,n.item.entity,o,e.command);return}let r=Ki(n.item,n.entity,n.mode);if(!r)return;let a={action:"perform-action",perform_action:r,target:{entity_id:n.item.entity}};r.endsWith(".volume_set")&&(a.data={volume_level:t/100}),ye(n.hass,i,n.item.entity,a,t==null?e.command:e.input)}function ko(e){let t=_("article","activity"),n=_("button","main"),i=_("span","art"),r=_("span","copy"),a=_("span","name"),o=_("span","detail"),s=_("span","detail-label",o),l=_("span","detail-clock",o),u=_("span","clock-value",l);r.append(a,o),n.append(i,r);let c=_("button","command"),d=pe("mdi:power");c.append(d);let f=_("label","volume"),m=_("input","level"),g=_("output","percentage");m.type="range",m.min=0,m.max=100,m.step=1,g.setAttribute("aria-hidden","true"),f.append(m,g),t.append(n,c,f);let b={el:t,host:e,main:n,art:i,name:a,detail:o,detailLabel:s,clock:l,clockValue:u,command:c,glyph:d,volume:f,input:m,output:g};c.addEventListener("click",()=>Vi(b)),m.addEventListener("pointerdown",()=>{clearTimeout(b.reconcile),b.dragging=!0});for(let h of["pointerup","pointercancel","lostpointercapture","blur"])m.addEventListener(h,()=>{b.dragging=!1});return m.addEventListener("input",()=>{g.textContent=m.value+" %"}),m.addEventListener("change",()=>{Vi(b,Number(m.value)),clearTimeout(b.reconcile),b.reconcile=setTimeout(()=>{!b.dragging&&b.el.isConnected&&b.serverLevel!=null&&(m.value=String(b.serverLevel),g.textContent=b.serverLevel+" %")},2e3)}),b}function Ao(e,t,n,i,r){let a=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&a&&a.connection===i.connection&&a.locale===i.locale&&a.themes===i.themes&&a.entities===i.entities&&a.config===i.config&&a.localize===i.localize&&a.language===i.language&&e.ids.every(m=>a.states?.[m]===i.states?.[m])&&e.alertSensors.every(m=>a.states?.[m]===i.states?.[m]))return;let s=i.states?.[t.entity],l=vo(t,s);e.current={hass:i,item:t,entity:s,mode:l};let u=t.name??s?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",u),e.name.textContent=u,Ji(e),e.main.disabled=t.tap_action!=null&&xt(t.tap_action)&&xt(t.hold_action)&&xt(t.double_tap_action),Q(e.main,i,e.host,t.entity,t);let c=JSON.stringify([t.entity,t.illustration||t.image,t.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(e.artKey!==c){let m=Te(i,t.entity,t);e.artwork?e.artwork.replaceWith(m):e.art.append(m),e.artwork=m,e.artKey=c}else e.artwork.localName==="ha-state-icon"&&(e.artwork.hass=i,e.artwork.stateObj=s);o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:gt(n.alert_manager,t.alert_manager)},e.alertSensors=Ft(e.policy),e.ids=le(t));let d=e.alertSensors.map(m=>i.states?.[m]);if(o||e.lang!==r||d.some((m,g)=>e.sources[g]!==m)){let m=ce(i,e.policy,e.ids);e.badge?.remove(),m&&e.art.append(m),e.badge=m,e.sources=d,e.lang=r,be(e.el,i,e.policy,e.ids)}let f=Ki(t,s,l);if(e.command.hidden=!["power","play_pause","action"].includes(l),e.volume.hidden=l!=="volume",l==="action"){let m=t.command,g=m?.name||u;e.glyph.icon=m?.icon||"mdi:gesture-tap-button",e.command.dataset.mode=l,e.command.disabled=xt(m?.tap_action),e.command.title=g,e.command.setAttribute("aria-label",g),e.command.removeAttribute("aria-pressed")}else if(!e.command.hidden){let m=["playing","buffering"].includes(s?.state),g=wt(s)&&!Jt.has(s.state);e.glyph.icon=l==="power"?"mdi:power":m?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!f;let b=l==="power"?r[g?5:4]:r[m?7:6];e.command.title=b+" · "+u,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(g)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let m=s?.attributes?.volume_level,g=typeof m=="number"&&Number.isFinite(m),b=g?Math.round(Math.max(0,Math.min(1,m))*100):null;e.input.disabled=!f||!g,e.input.setAttribute("aria-label",r[8]+" · "+u);let h=b!==e.serverLevel;e.serverLevel=b,!e.dragging&&h&&(e.input.value=String(b??0),e.output.textContent=g?b+" %":"—")}}function So(e,t){e.hidden=!t,e.textContent=t?"+"+t:""}function Bn(e){let{rail:t,prev:n,next:i}=e;if(e.chips){let o=[...t.children],s=o.map(m=>m.getBoundingClientRect().width),l=s.reduce((m,g)=>m+g,0)+Math.max(0,s.length-1)*8,u=e.frame.clientWidth-18-28,c=l>u?Math.max(36,e.count.offsetWidth)+8:0,d=0,f=0;s.forEach((m,g)=>{d+=m+(g?8:0);let b=d>u-c;o[g].style.visibility=b?"hidden":"",b&&f++}),So(e.count,f),n.hidden=i.hidden=!0;return}let r=t.scrollWidth>e.frame.clientWidth+1,a=Math.abs(t.scrollLeft);n.hidden=!r||a<=1,i.hidden=!r||a>=t.scrollWidth-t.clientWidth-1}function Hi(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",r=n.getBoundingClientRect(),a=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?r.right-l.right:l.left-r.left}),o=t>0?a.find(s=>s>1):a.findLast(s=>s<-1);n.scrollBy({left:(o??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Co(e){let t=document.createElement("style");t.textContent=xo;let n=_("div","carousel"),i=_("div","rail");i.tabIndex=0,i.setAttribute("role","region");let r=_("button","step"),a=_("button","step"),o=_("div","empty");r.append(pe("mdi:chevron-left")),a.append(pe("mdi:chevron-right")),r.hidden=a.hidden=!0,n.append(r,i,a,o);let s=_("span","chip-tail",n),l=_("span","chip-count",s);s.append(pe("mdi:chevron-right"));let u=_("button","chip-link",n);e.replaceChildren(t,n);let c={root:e,frame:n,rail:i,prev:r,next:a,empty:o,tail:s,count:l,link:u,rows:new Map,subscriptions:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),c.onTab=d=>{d.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",c.onTab,!0),r.addEventListener("click",()=>Hi(c,-1)),a.addEventListener("click",()=>Hi(c,1)),i.addEventListener("scroll",()=>Bn(c),{passive:!0}),c.tick=()=>{if(!document.hidden)for(let d of c.rows.values())d.ticking&&Ji(d);Gi(c)},document.addEventListener("visibilitychange",c.tick),c.observer=new ResizeObserver(()=>{c.navigationFrame=requestAnimationFrame(()=>Bn(c))}),c.observer.observe(i),vt.set(e,c),c}function Zi(e){for(let t of e.subscriptions.values())t.disposed=!0,t.stop?.();e.subscriptions.clear()}function Eo(e,t,n){if(e.config===t&&e.connection===n.connection)return;e.connection!==n.connection&&Zi(e);let i=new Map;e.itemRules=new WeakMap,e.config=t,e.connection=n.connection;function r(){e.refreshPending||(e.refreshPending=!0,queueMicrotask(()=>{e.refreshPending=!1,vt.get(e.root)===e&&Rn(e.root,e.config,e.hass)}))}function a(o,s,l){if(!o||o.enabled===!1)return;let u=o.condition==="screen"&&typeof o.media_query=="string",c=Qe(o)&&n.connection?.subscribeMessage;if(!u&&!c){Array.isArray(o.conditions)&&o.conditions.forEach(b=>a(b,s,l));return}let d=u?o:et(o,s.entity),f=JSON.stringify(d),m=i.get(f)??e.subscriptions.get(f),g=m??{};if(i.set(f,g),l.set(o,g),!m)if(u){let b=matchMedia(o.media_query);b.addEventListener("change",r),g.stop=()=>b.removeEventListener("change",r)}else n.connection.subscribeMessage(b=>{if(g.disposed)return;let h=typeof b.result=="boolean"?b.result:void 0;g.result!==h&&(g.result=h,r())},{type:"subscribe_condition",condition:d}).then(b=>{if(g.disposed)return b();g.stop=b}).catch(()=>{})}for(let o of t.items??[])if(Array.isArray(o?.visibility)){let s=new Map;e.itemRules.set(o,s),o.visibility.forEach(l=>a(l,o,s))}for(let[o,s]of e.subscriptions)i.has(o)||(s.disposed=!0,s.stop?.());e.subscriptions=i}function Xi(e){let t=vt.get(e);if(t){vt.delete(e),Zi(t),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0),document.removeEventListener("visibilitychange",t.tick),clearInterval(t.clock);for(let n of t.rows.values())clearTimeout(n.reconcile);Ze(t,!0)}}function Rn(e,t,n){let i=vt.get(e)??Co(e);i.hass=n,Eo(i,t,n);let r=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],a=qi[r]??qi.en;i.prev.setAttribute("aria-label",a[2]),i.next.setAttribute("aria-label",a[3]),i.rail.setAttribute("aria-label",t.name??a[0]),i.chips=t.presentation==="chips",i.frame.classList.toggle("chips",i.chips),i.link.hidden=i.tail.hidden=!i.chips,i.rail.inert=i.chips,i.chips&&(i.link.setAttribute("aria-label",t.name||a[0]),Q(i.link,n,e.host,t.entity,t));let o=new Map;for(let[u,c]of(t.items??[]).entries())typeof c?.entity=="string"&&ve(n,c.visibility,c.entity,d=>i.itemRules.get(c)?.get(d)?.result)&&o.set(u,c);for(let[u,c]of i.rows)o.has(u)||(clearTimeout(c.reconcile),i.observer.unobserve(c.el),c.el.remove(),i.rows.delete(u));let s=null;for(let[u,c]of o){let d=i.rows.get(u);d||(d=ko(e.host),d.el.dataset.pinIndex=String(u+1),i.rows.set(u,d),i.observer.observe(d.el),i.rail.insertBefore(d.el,s?s.nextElementSibling:i.rail.firstElementChild)),i.chips||(d.el.style.visibility=""),Ao(d,c,t,n,a),s=d.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=a[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;Ze(i,!l),Bn(i),Gi(i)}var Yi=new WeakMap,Gt=new WeakMap,zo=6e4,Mo=1024,Lo=new Set(["tap_action","hold_action","double_tap_action","visibility","alert_manager","pin","signature_pin","reactions","signature_reactions"]),No=e=>typeof e=="string"&&/{[{%#]/.test(e);function Qi(e){let t=we(e)==="flow",n=[];function i(r,a,o){if(No(r))n.push({path:a,template:r,entity:o});else if(r&&typeof r=="object"){let s=t&&a.at(-2)==="slots"?r.primary:null,l=typeof s=="string"&&s.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],u=r.entity||l||o;for(let[c,d]of Object.entries(r))c!=="entity"&&!Lo.has(c)&&i(d,[...a,c],u)}}return i(e,[],e.entity),n}function To(e,t,n){let i=Yi.get(e);i||Yi.set(e,i=new Map);let r=JSON.stringify([t.template,t.entity||""]),a=i.get(r);if(!a){let o=Gt.get(e)?.get(r);Gt.get(e)?.delete(r),a={listeners:new Set,value:o?.expires>Date.now()?o.value:""},i.set(r,a);let s={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(s.variables={entity:t.entity,config:{entity:t.entity}}),a.subscription=Promise.resolve().then(()=>e.subscribeMessage(l=>{if(!a.listeners.size)return;a.received=!l.error;let u=l.error?"":l.result??"";if(u!==a.value){a.value=u;for(let c of a.listeners)c(u)}},s)).catch(()=>{})}return a.listeners.add(n),n(a.value),()=>{if(a.listeners.delete(n),!a.listeners.size){if(i.delete(r),a.received){let o=Gt.get(e);o||Gt.set(e,o=new Map),o.set(r,{value:a.value,expires:Date.now()+zo}),o.size>Mo&&o.delete(o.keys().next().value)}a.subscription.then(o=>o?.()).catch(()=>{})}}}function er(e,t,n,i){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),a=[];for(let o of t){let s=o.path.slice(0,-1).reduce((d,f)=>d[f],r),l=o.path.at(-1),u=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),d=>d[1]||d[2]))],c=l==="secondary"&&u.length===1;s[l]=c?{text:"",entity:u[0]}:"",n?.subscribeMessage&&a.push(To(n,o,d=>{(c?s[l].text:s[l])!==d&&(s[l]=c?{text:d,entity:u[0]}:d,i())}))}return{config:r,dispose(){for(let o of a)o()}}}var tr=new WeakMap;function Zt(e,t,n,i=Date.now()){let r=[...new Set(t)].sort();if(!r.length||r.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let a;try{a=Ce(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=tr.get(o);s||tr.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,a,r]),u=s.get(l);if(u&&(u.pending||i-u.at<6e4))return u.promise;s.size>=128&&s.delete(s.keys().next().value);let c={at:i,pending:!0},d={type:"recorder/statistics_during_period",start_time:new Date(a).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:r,period:"5minute",types:["change"]};return c.promise=Promise.resolve().then(()=>e.callWS(d)).then(f=>{let m=new Map;for(let g of r){let b=null;for(let h of Array.isArray(f?.[g])?f[g]:[]){let x=new Date(h.start).getTime();x>=a&&x<i&&Number.isFinite(h.change)&&(b=(b??0)+h.change)}m.set(g,b)}return m}).catch(()=>null).finally(()=>{c.pending=!1}),s.set(l,c),c.promise}function Dn(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function it(e){if(!e)return null;let t=Dn(e.statistic_ids),n=Dn(e.subtract_statistic_ids??[]),i=Dn(e.part_statistic_ids??[]),r=e.operation??"sum",a=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(a)||a<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(r)||(r==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:r,ids:o,factor:e.negate===!0?-a:a}}function qn(e,t){if(!e||!t||e.ids.some(a=>!Number.isFinite(t.get(a))))return null;let n=a=>a.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let r=i*e.factor;return Number.isFinite(r)?r:null}var nr=`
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
${tt}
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
`;var _t=new WeakMap,Xe={action:"more-info"},Re={action:"none"},kt=e=>e===!0||e==="true",Po=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),Xt=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function rr(e,t,n){if(t=String(t??""),!(e._value===t&&e._bold===n)){if(e._value=t,e._bold=n,!n){V(e,t);return}e.replaceChildren(...t.split(/\*\*(.+?)\*\*/g).map((i,r)=>{if(!(r%2))return document.createTextNode(i);let a=_("strong");return a.textContent=i,a}))}}function at(e,t,n,i,r){let a=i?.tap_action??r;e.disabled=(!a||a.action==="none")&&!i?.hold_action&&!i?.double_tap_action,Q(e,t.hass,t.root.host,n,{...i,tap_action:a||Re})}function At(e){let t=e.sub_button||{},n=e.sub_buttons??(Array.isArray(t)?t:[...t.main||[],...t.bottom||[]]);return Array.isArray(n)?n.flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).map((r,a)=>{let o=typeof r=="string"?{entity:r}:r;if(!o||typeof o!="object")return null;let s=e.sub_button_styles?.[o.css_class]??e.sub_button_styles?.[a+1];return{...o,...s,entity:o.entity||e.entity,index:a+1}}).filter(Boolean):[]}function Ke(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var Yt={temperature_entity:"room-temperature",humidity_entity:"room-humidity"},jo=Object.keys(Yt);function Qt(e){return jo.find(t=>Ke(e,Yt[t]))}function Vn(e,t){return Object.hasOwn(e,t)?e[t]||void 0:At(e).find(n=>Ke(n,Yt[t]))?.entity}function Io(e,t){let n=At(e),i=n.filter(d=>ve(t,d.visibility??d.conditions,d.entity)),r=e.room_mode==="illustrated"||!e.room_mode&&!!(e.illustration||e.image);function a(d){let f=Yt[d],m=i.find(b=>Ke(b,f));if(!m&&n.some(b=>Ke(b,f)))return null;let g=Object.hasOwn(e,d)?e[d]:m?.entity;return g&&m?.show_state!==!1?{...m,entity:g,label:"",cls:f}:null}let o=a("temperature_entity"),s=r?null:a("humidity_entity"),l=Object.hasOwn(e,"temperature_entity")||n.some(d=>Ke(d,"room-temperature")),c=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:r,metrics:c?[c]:[o,s].filter(Boolean),buttons:i.filter(d=>!Qt(d))}}function Fo(e,t){let n=e.primary_enabled==null||kt(e.primary_enabled),i=[];if(n&&e.show_state!==!1&&(e.entity||e.state!=null||e.statistics)){let r=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.variant==="heading"&&!e.title||e.title&&e.title!==r);i.push({...e,label:a?r:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[r,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||kt(a.enabled))&&ve(t,a.visibility,a.entity)&&i.push({...a,label:a.name,slot:r+2}),i.filter(o=>!o.primary).length===2)break;return i}function ar(e,t){let n=e.states[t.entity],i=n?.attributes||{},r=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,a=t.state??(r&&(i.media_title||i.app_name)||_e(e,t.entity)),o=[r&&(i.media_artist||i.media_series_title),i.source,Me(e,t.secondary,t.entity).text],s=new Set([String(a).trim().toLowerCase()]),l=o.flatMap(u=>u?String(u).split("·"):[]).map(u=>u.trim()).filter(u=>{let c=u.toLowerCase();return!u||s.has(c)?!1:(s.add(c),!0)}).join(" · ");return{active:!!r,title:a,detail:l}}function Hn(e,t,n,i){let r=t.states[n],a=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,r?.attributes?.icon,r?.attributes?.entity_picture]);a!==e._artKey&&(e._artKey=a,e.replaceChildren(Te(t,n,i))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=r)}function Oo(e){let t=_("style");t.textContent=nr;let n=_("ha-card"),i=_("button","surface",n),r=_("div","body",n),a=_("div","header",r),o=_("div","glyph",a),s=_("div","name",a),l=_("div","metrics",r),u=_("button","detail",r),c=_("div","art",r),d=_("div","art-inner",c),f=_("button","art-trigger",c),m=_("div","badges",a),g=_("div","alert",r),b=_("div","footer",n),h=_("div","commands",b),x=_("div","native",b),w=_("div","progress",n),S=_("span","elapsed",w),C=_("progress","",w),L=_("span","total",w),A={root:e,card:n,surface:i,body:r,header:a,glyph:o,name:s,metrics:l,detail:u,artwork:c,artInner:d,artButton:f,badges:m,alert:g,footer:b,commands:h,native:x,progress:w,elapsed:S,bar:C,total:L,rows:new Map,subs:new Map};return e.replaceChildren(t,n),_t.set(e,A),A}function or(e,t,n,i){let r=_t.get(e);(!r||r.card.parentNode!==e)&&(en(e),r=Oo(e)),r.config=t,r.hass=n;let a=r.card;a.className=i,a.classList.toggle("multiline",!!t.multiline),a.classList.toggle("no-hover",t.hover===!1||t.room_hover===!1),a.style.setProperty("--accent",U(t.color));let o=U(t.border_color,"");a.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";kt(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),a.style.setProperty("--base-background",s||"var(--surface)"),a.style.backgroundColor="var(--base-background)";let l=le(t),u=ce(n,t,l);return r.alert.replaceChildren(...u?[u]:[]),r.badges.classList.toggle("with-alert",!!u),be(a,n,t,l),at(r.surface,r,t.entity,t,Xt(t.entity)?Xe:Re),r.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),r}function sr(e,t,n){let{config:i,hass:r}=e;V(e.name,t),e.glyph.hidden=!n,n&&(Hn(e.glyph,r,i.entity,{icon:i.icon}),Ee(e.glyph,i,r,i.entity)),e.header.hidden=!t&&!n&&e.badges.hidden}function lr(e,t,n){let{hass:i,config:r}=e;if(n){Hn(e.artInner,i,r.entity,t);let s=e.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let a=W(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",a>0&&a<=1?a:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function Wo(e){let t=_("div","metric"),n=_("div","label",t),i=_("button","value",t),r=_("span","metric-icon",i),a=e.cls==="room-temperature"?_("span","temperature-reading",i):i,o=_("span","number",a),s=_("span","unit",a),l=_("button","detail",t),u=_("div","inline-commands",t);return{el:t,label:n,value:i,glyph:r,number:o,unit:s,detail:l,inline:u}}function Bo(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function ir(e,t,n){let i=Math.max(0,Math.min(6,Math.trunc(W(t.decimals)??2)));return{value:n===null?"—":new Intl.NumberFormat(e.locale?.language||e.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(n),unit:n===null?"":t.unit||""}}function rt(e,t,n,i){let{hass:r}=t,a;n.statistics?a=ir(r,n.statistics,qn(it(n.statistics),i)):a=n.state!=null?Bo(n.state,n.unit):je(r,n.entity,n.attribute,n.precision);let o=n.unit??a.unit,s=o;if(n.cls==="room-temperature"){let c=a.text??n.state;o&&(s=typeof c=="string"&&c.startsWith(a.value)&&c.endsWith(o)?c.slice(a.value.length):" "+o),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(a.value))}V(e.number,a.value),V(e.unit,s),e.unit.hidden=!s;let l=n.tap_action??(Xt(n.entity)?Xe:Re);at(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(Xt(n.entity)?Xe:Re)},l),e.value.setAttribute("aria-label",[n.label,a.value,o].filter(Boolean).join(" "));let u=Me(r,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let c=ir(r,n.secondary_statistics,qn(it(n.secondary_statistics),e.secondaryValid?i:null));u.text=[c.value,c.unit].filter(Boolean).join(" ")}rr(e.detail,u.text,t.config.secondary_bold),e.detail.hidden=!u.text,at(e.detail,t,u.entity||n.entity,{},u.entity?Xe:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function $n(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),V(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(pe(n.icon))),Ee(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,rt(e,t,n,null);return}let r=it(n.statistics),a=it(n.secondary_statistics);if(!r){e.request=null,rt(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...r.ids,...a?.ids||[]])];e.secondaryValid=!!a&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:r.ids,u=Date.now(),c;try{c=Ce(u,o)}catch{e.request=null,rt(e,t,n,null);return}let d=JSON.stringify([i.user?.id,o,c,l]),f=i.connection||i;if((e.statisticsKey!==d||e.connection!==f)&&(e.statisticsKey=d,e.connection=f,e.changes=null),document.hidden){rt(e,t,n,e.changes);return}let m=Zt(i,l,o,u);e.request!==m&&(e.request=m,m.then(g=>{if(!(e.request!==m||!e.el.isConnected||_t.get(t.root)!==t)){if(Ce(Date.now(),o)!==c){$n(e,t,e.item);return}e.changes=g,rt(e,t,e.item,g)}})),rt(e,t,n,e.changes)}function Ro(e){let t=[...e.rows.values()].some(n=>it(n.item?.statistics));t!==!!e.refreshStatistics&&(t?(e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!document.hidden){for(let n of e.rows.values())n.item.statistics&&$n(n,e,n.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics),document.hidden||(e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10))):cr(e))}function cr(e){clearTimeout(e.statisticsTimer),e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function dr(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function ur(e,t){let n=new Set;t.forEach((i,r)=>{let a=i.slot??i.cls??r;n.add(a);let o=e.rows.get(a);o||e.rows.set(a,o=Wo(i)),dr(e.metrics,o.el,r),$n(o,e,i)});for(let[i,r]of e.rows)n.has(i)||(r.request=null,r.el.remove(),e.rows.delete(i));Ro(e),e.metrics.hidden=t.length===0}function Do(e,t){let n=t.sub_button_type==="select"||t.type==="select";if(n)return{...He(e.root.host),selector:n};let i=_("button","sub"),r=_("span","glyph",i),a=_("span","caption",i);return{el:i,glyph:r,caption:a,selector:!1}}function qo(e,t,n){let{hass:i}=t,r=e.el,a=i.states[n.entity],o=n.name??a?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,r.dataset.classes=n.css_class||"",r.dataset.pinIndex=n.index,r.setAttribute("aria-label",o||"Commande"),r.title=o,e.selector){e.update(i,n.entity,o,s,n),r.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!a&&!Po(a.state):kt(n.active),u=n.type==="badge"||Ke(n,"room-status"),c=n.type==="switch"?"switch":"button";r.className=["sub",n.type||"",l?"active":""].join(" "),r.classList.toggle("flat",n.show_background===!1),r.setAttribute("role",c),c==="switch"?r.setAttribute("aria-checked",String(l)):r.removeAttribute("aria-checked");let d=[];!u&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&d.push(o),!u&&(n.show_state||n.show_attribute||n.attribute)&&d.push(_e(i,n.entity,n.attribute)),V(e.caption,d.join(" ")),e.caption.hidden=!d.length,e.glyph.hidden=n.show_icon===!1,Hn(e.glyph,i,n.entity,{icon:n.icon});let f=t.config.room_auto_colors!==!1&&l&&a?.attributes?.rgb_color,m=Array.isArray(f)&&f.length===3&&f.every(Number.isFinite)?"rgb("+f.join(",")+")":void 0,g=n.color||m||(l?t.config.color:"var(--secondary-text-color)");r.style.setProperty("--accent",U(g)),Ee(e.glyph,{...n,color:g,show_background:!u&&n.show_background!==!1},i,n.entity);let b=U(n.icon_outline_color,"");e.glyph.style.webkitTextStroke=b?"1.5px "+b:"";let h=c==="switch"?{action:"toggle"}:Xt(n.entity)?Xe:Re;at(r,t,n.entity,n,h),s&&(r.disabled=!0),r.dataset.disabled=String(s),s&&Q(r,i,t.root.host,n.entity,{tap_action:Re,hold_action:Re,double_tap_action:Re})}function pr(e,t,n){let i=new Set,r=new Map;for(let a of t){let o=n(a,r);if(!o)continue;let s=a.index;i.add(s);let l=e.subs.get(s),u=a.sub_button_type==="select"||a.type==="select";(!l||l.selector!==u)&&(l?.el.remove(),l=Do(e,a),e.subs.set(s,l));let c=r.get(o)||0;dr(o,l.el,c),qo(l,e,a),r.set(o,c+1)}for(let[a,o]of e.subs)i.has(a)||(o.el.remove(),e.subs.delete(a));return e.commands.hidden=!r.get(e.commands),e.badges.hidden=!r.get(e.badges),r}function mr(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=Rt(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function Kn(e,t){let n=e.config,r=t&&n.media_layout==="aligned"&&n.media_progress===!0&&ar(e.hass,n).active?Ut(e.hass.states[n.entity]):null,a=r?.duration!=null?r:null,o=t?null:W(n.progress?.value);e.progress.hidden=!a&&o===null,e.elapsed.hidden=e.total.hidden=!a,a?(V(e.elapsed,Be(a.position)),V(e.total,Be(a.duration)),e.bar.max=Math.max(1,a.duration),e.bar.value=a.position,e.bar.setAttribute("aria-label",Be(a.position)+" / "+Be(a.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=U(n.progress?.color,"var(--accent)"),a?.ticking&&!e.tick?e.tick=setInterval(()=>{e.root.host.isConnected?Kn(e,!0):(clearInterval(e.tick),e.tick=null)},1e3):!a?.ticking&&e.tick&&(clearInterval(e.tick),e.tick=null)}function fr(e,t,n){let i=or(e,t,n,"room"),r=Io(t,n),a=Math.max(1,Math.min(6,Math.round(W(t.room_control_columns)??4)));i.card.style.setProperty("--columns",a),i.card.classList.toggle("illustrated",r.illustrated),i.card.classList.toggle("state-value",kt(t.room_state_as_value)),lr(i,t,r.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0;let o=U(t.icon_border_color,"");i.artInner.style.boxShadow=o?"inset 0 0 0 2px "+o:"",ur(i,r.metrics);let s=Me(n,t.secondary,t.entity);rr(i.detail,s.text,t.secondary_bold),i.detail.hidden=!s.text,at(i.detail,i,s.entity,{},s.entity?Xe:Re);let l=t.room_measures_position==="header"&&!r.illustrated&&!s.text&&!r.metrics.some(f=>f.cls==="state");i.metrics.classList.toggle("in-header",l),i.header.classList.toggle("with-metrics",l);let u=pr(i,r.buttons,f=>f.type==="badge"||Ke(f,"room-status")?i.badges:i.commands),c=Math.ceil((u.get(i.commands)||0)/a);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(l?2:1))*48;i.card.style.minHeight=r.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(s.text?180:156)+d+"px",i.footer.classList.toggle("divider",t.room_show_divider!==!1),i.footer.hidden=i.commands.hidden,sr(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!r.illustrated&&t.show_icon!==!1),mr(i,!1),Kn(i,!1)}function hr(e,t,n){let i=or(e,t,n,"panel"),r=t.entity?.startsWith("media_player."),a=!r&&["heading","strip"].includes(t.variant)?t.variant:"classic";i.card.classList.add(a),i.card.style.minHeight="",i.card.classList.toggle("media",!!r),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(r){let m=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(m);let g=ar(n,t),b=n.states[t.entity]?.attributes.entity_picture,h=m==="classic"||g.active;h?m==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):o={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let x=h&&o.illustration?.media_artwork===!0&&typeof b=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(b)&&!/[\x00-\x1f\x7f]/.test(b)?b:"";i.card.classList.toggle("art-tint",!!x),i.card.style.setProperty("--media-image",x?"url("+JSON.stringify(x)+")":"none"),s=[{entity:t.entity,state:g.title,secondary:g.detail,tap_action:t.value_tap_action,slot:1}]}else s=Fo(t,n);let l=!!(o.illustration||o.image);lr(i,o,a!=="strip"&&l),i.artButton.hidden=!0,ur(i,s);let u=At(t).filter(m=>ve(n,m.visibility??m.conditions,m.entity)),c=r&&u.find(m=>Ke(m,"signature-media-open"));c&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=c.index,i.artButton.setAttribute("aria-label",c.name||"Détails"),at(i.artButton,i,c.entity,c,Xe)):delete i.artButton.dataset.pinIndex,pr(i,u,(m,g)=>m===c&&!i.artwork.hidden?null:m.type==="badge"?i.badges:a==="strip"&&m.column?i.rows.get(Number(m.column))?.inline:(g.get(i.commands)||0)<3?i.commands:null);let d=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",f=a==="classic"||a==="heading"&&!s.some(m=>m.primary);sr(i,t.title||(f?d:""),!1),mr(i,r),Kn(i,r),i.footer.hidden=i.commands.hidden&&i.native.hidden}function en(e){let t=_t.get(e);if(t){_t.delete(e),cr(t);for(let n of t.rows.values())n.request=null;clearInterval(t.tick),t.nativeControls?.dispose()}}var gr=new WeakMap;function Ue(e,t){gr.set(e,t),JSON.stringify(e.data)!==JSON.stringify(t)&&(e.data=structuredClone(t))}function ot(e){return gr.get(e)??{}}var yr={path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_mode:["Disposition","Arrangement"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],footer_width:["Largeur de la barre (px)","Bar width (px)"],footer_bottom_offset:["Marge inférieure (px)","Bottom offset (px)"],mobile_margin:["Marge mobile (px)","Mobile margin (px)"],mode:["Mode éclairage","Light mode"],selected:["Sélection","Selected"],palette:["Palette","Palette"],lights:["Lumières","Lights"],scenes:["Scènes","Scenes"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},br=(e,t,n)=>[e,t,n],St=(...e)=>e.map(t=>Array.isArray(t)?br(...t):br(t,t,t)),xr={room_mode:St(["classic","Classique","Classic"],["illustrated","Illustrée","Illustrated"]),media_layout:St(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:St(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"],["popup","Groupe de lumières","Light group"])};function vr(e,t){switch(e){case"room":return["room_mode","room_control_columns"];case"panel":return t.entity?.startsWith("media_player.")?t.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",St(["classic","Classique","Classic"],["heading","Titre","Heading"],["strip","Bandeau","Strip"])],"information"];case"header":return[["variant",St(["page","Page","Page"],["section","Section","Section"])]];case"navigation":return["footer_width","footer_bottom_offset","mobile_margin"];case"hue":return["mode",...t.mode==="popup"?["lights","scenes"]:t.mode==="scene"?["palette","selected"]:[]];default:return[]}}function st(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),r=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(r/2**(8*o))&255);let a=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let h=0;h<16;h++){let x=o+h*4;s[h]=i[x]<<24|i[x+1]<<16|i[x+2]<<8|i[x+3]}for(let h=16;h<64;h++){let x=s[h-15],w=s[h-2],S=a(x,7)^a(x,18)^x>>>3,C=a(w,17)^a(w,19)^w>>>10;s[h]=s[h-16]+S+s[h-7]+C>>>0}let[l,u,c,d,f,m,g,b]=n;for(let h=0;h<64;h++){let x=a(f,6)^a(f,11)^a(f,25),w=f&m^~f&g,S=b+x+w+t[h]+s[h]>>>0,C=a(l,2)^a(l,13)^a(l,22),L=l&u^l&c^u&c,A=C+L>>>0;b=g,g=m,m=f,f=d+S>>>0,d=c,c=u,u=l,l=S+A>>>0}[l,u,c,d,f,m,g,b].forEach((h,x)=>{n[x]=n[x]+h>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var Vo={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function Ho(e,t){let n={...e&&typeof e=="object"?e:{},...t};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=st(String(n.code))),delete n.code,delete n.new_code,n}function wr(e,t){let n=new Map(e.map(i=>[i.value,i]));for(let i of t)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var _r=e=>Array.isArray(e)?e.map(String):[],Un=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._input&&this._value?.code_hash!==t?.code_hash&&(this._input.value=""),this._value=t,this._render()}set cardConfig(t){this._cardConfig=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let t=document.createElement("ha-form");t.computeLabel=u=>u.label,t.addEventListener("value-changed",u=>{if(u.stopPropagation(),u.target!==t)return;let c={},d=ot(t);for(let f of t.schema){let m=f.name,g=u.detail.value[m]??(f.selector.select?.multiple?[]:d[m]);JSON.stringify(g)!==JSON.stringify(d[m])&&(c[m]=g)}Object.keys(c).length&&this._emit(c)}),this._form=t;let n=document.createElement("label"),i=document.createElement("span"),r=document.createElement("input");r.type="password",r.autocomplete="new-password",r.inputMode="numeric",r.addEventListener("input",()=>this._updateCode()),n.append(i,r);let a=document.createElement("button");a.type="button",a.addEventListener("click",()=>{if(!/^[0-9]+$/.test(r.value))return;let u=st(r.value);r.value="",this._emit({code_hash:u})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,a,o);let l=document.createElement("style");l.textContent=":host{display:block}div{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end}div[hidden]{display:none}label{display:grid;gap:4px}input,button{box-sizing:border-box;min-height:44px;border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;color:var(--primary-text-color);background:var(--secondary-background-color);font:inherit}input{width:100%}button{cursor:pointer}button:disabled{opacity:.55}span[role=status]{grid-column:1/-1;color:var(--secondary-text-color);font-size:.875em}",this.shadowRoot.append(l,t,s),Object.assign(this,{_controls:s,_input:r,_inputLabel:i,_save:a,_status:o})}_emit(t){this._value=Ho(this._value,t),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let t=this._hass,n=t.user?.id;if(this._connection===t.connection&&this._user===n&&this._admin===t.user?.is_admin||(this._connection=t.connection,this._user=n,this._admin=t.user?.is_admin,this._users=[],!this._admin||!t.callWS))return;let i=t.connection;t.callWS({type:"config/auth/list"}).then(r=>{this._connection!==i||this._user!==n||!this._admin||(this._users=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{})}_updateCode(){let t=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=t?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:t?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let t=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",r=this._words=Vo[i],a=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:r.enabled,selector:{boolean:{}}}],s={enabled:a};if(a){this._loadUsers();let u=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:r.scope,selector:{select:{options:[{value:"card",label:r.card},{value:"sub_buttons",label:r.buttons}]}}}),s.scope=u,u==="sub_buttons"){let f=this._cardConfig||{},m=f.sub_buttons??f.items??f.sub_button,b=(Array.isArray(m)?m:[...m?.main||[],...m?.bottom||[]]).flatMap(h=>h?.buttons??h?.group??[h]).map((h,x)=>{let w=typeof h=="string"?h:h?.entity,S=h?.name||this._hass.states?.[w]?.attributes?.friendly_name||w||r.button;return{value:String(x+1),label:x+1+" · "+S}});s.sub_buttons=_r(n.sub_buttons),o.push({name:"sub_buttons",label:r.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:wr(b,s.sub_buttons)}}})}let c=this._hass.user,d=this._users?.length?this._users:c?.id?[{value:c.id,label:c.name||c.id}]:[];s.users=_r(n.users),o.push({name:"users",label:r.users,selector:{select:{multiple:!0,custom_value:!0,options:wr(d,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,t.schema=o),Ue(t,s),t.hass=this._hass,this._controls.hidden=!a,a||(this._input.value=""),this._inputLabel.textContent=r.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",Un);var $o={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},Zn=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function ge(e,t,n){return{name:e,label:t,selector:n}}var kr=e=>({select:{options:e}}),Ar={ui_action:{default_action:"none"}},Jn=e=>({number:{min:e,max:86400,mode:"box",unit_of_measurement:"s"}});function zr(e,t,n){let i=new Map(t.map(r=>[r.value,r]));for(let r of Array.isArray(n)?n:[])i.has(r)||i.set(r,{value:r,label:r});return ge("users",e.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function Ko(e,t,n){let i=[ge("enabled",t.rule_enabled,{boolean:{}}),ge("name",t.name,{text:{}}),zr(t,n,e.users),ge("trigger",t.trigger,kr(["template","event","idle"].map(r=>({value:r,label:t[r]}))))];return e.trigger==="template"&&i.push(ge("template",t.template,{template:{}}),ge("on_change",t.on_change,{boolean:{}}),ge("fire_on_load",t.fire_on_load,{boolean:{}})),e.trigger==="event"&&i.push(ge("event_type",t.event_type,{text:{}}),ge("event_data",t.event_data,{object:{}})),e.trigger==="idle"&&i.push(ge("seconds",t.seconds,Jn(1))),i.push(ge("action",t.action,Ar),ge("delay",t.delay,Jn(0)),ge("return_after",t.return_after,Jn(0))),e.trigger==="template"&&i.push(ge("return_on_false",t.return_on_false,{boolean:{}})),(Number(e.return_after)>0||e.return_on_false||e.return_action||e.return_mode==="action")&&(i.push(ge("return_mode",t.return_mode,kr([{value:"previous",label:t.previous},{value:"action",label:t.custom}]))),Mr(e)==="action"&&i.push(ge("return_action",t.return_action,Ar))),i}function Mr(e){return e.return_mode==="previous"?"previous":e.return_mode==="action"||e.return_action?"action":"previous"}function Sr(e,t,n,i){Zn(e.schema,n)||(e.schema=n);let r={};for(let{name:a}of n)i[a]!==void 0&&(r[a]=i[a]);Ue(e,r),e.hass=t}function Cr(e){let t=document.createElement("ha-form");return t.computeLabel=n=>n.label,t.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==t||!n.detail?.value)return;let i={},r=ot(t);for(let{name:a}of t.schema){let o=n.detail.value[a];Zn(o,r[a])||(i[a]=o)}Object.keys(i).length&&e(i)}),t}function Er(e,t){let n={...e};for(let[i,r]of Object.entries(t))r===void 0||r===""||r===null?delete n[i]:n[i]=r;return n}var Gn=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(t){this._value=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}_emit(t){Zn(this._value,t)||(this._value=t,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(t){this._emit({...this._value,rules:t})}_build(){let t=document.createElement("style");t.textContent=":host{display:block}details{margin:8px 0;padding:8px;border:1px solid var(--divider-color,#888);border-radius:8px}summary{cursor:pointer;min-height:32px;line-height:32px}button{cursor:pointer;font:inherit;color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;min-height:40px}button:disabled{opacity:.5}.actions{display:flex;flex-wrap:wrap;gap:4px;margin-block:8px}",this._global=Cr(n=>this._emit(Er(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(t,this._global,this._list,this._add)}_createRow(){let t=document.createElement("details"),n=document.createElement("summary"),i={row:t,summary:n};i.form=Cr(a=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=Er(o[s],a),this._updateRules(o))});let r=document.createElement("div");r.className="actions";for(let a of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let u=l+(a==="up"?-1:1);a==="remove"?s.splice(l,1):u>=0&&u<s.length&&([s[l],s[u]]=[s[u],s[l]]),this._updateRules(s),a!=="remove"&&(i.row.open=!1,this._rows[u].row.open=!0,this._rows[u].summary.focus())}),r.append(o),i[a]=o}t.append(n,i.form,r),this._list.append(t),this._rows.push(i)}_loadAccounts(){let{user:t,connection:n,callWS:i}=this._hass;this._identity===t?.id&&this._admin===t?.is_admin&&this._connection===n||(Object.assign(this,{_identity:t?.id,_admin:t?.is_admin,_connection:n}),this._accounts=t?.id?[{value:t.id,label:t.name||t.id}]:[],!(!t?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(r=>{this._identity!==t.id||this._connection!==n||!this._admin||(this._accounts=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let t=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=$o[t],i=!!this._value&&this._value.enabled!==!1,r=[ge("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),r.push(zr(n,this._accounts,this._value.users))),Sr(this._global,this._hass,r,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let a=this._rules();for(;this._rows.length<a.length;)this._createRow();for(;this._rows.length>a.length;)this._rows.pop().row.remove();a.forEach((o,s)=>{let l=o||{},u=this._rows[s];u.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let c of["up","down","remove"])u[c].textContent=n[c];u.up.disabled=s===0,u.down.disabled=s===a.length-1,Sr(u.form,this._hass,Ko(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:Mr(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",Gn);var Lr=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),tn=e=>!!(e&&typeof e=="object"&&!Array.isArray(e)),nn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),Uo=(e,t)=>Object.hasOwn(e??{},t),Xn=e=>e==null||e==="",Qn={text:{}},dt={entity:{}},Jo={entity:{multiple:!0}},Ye={boolean:{}},Yn={ui_action:{}},Ae=(e,t,n=1)=>({number:{mode:"box",...e==null?{}:{min:e},...t==null?{}:{max:t},step:n}}),lt=(e,t=!1)=>({choices:e,multiple:t}),B=(e,t,n,i=Qn,r={})=>({name:e,fr:t,en:n,selector:i,...r}),ei=[["apparent_temperature","Ressenti","Feels like"],["humidity","Humidité","Humidity"],["pressure","Pression","Pressure"],["wind_speed","Vent","Wind speed"],["wind_gust_speed","Rafales","Wind gusts"],["wind_bearing","Direction du vent","Wind direction"],["precipitation","Précipitations","Precipitation"],["uv_index","Indice UV","UV index"]],Go=new Set(ei.map(([e])=>e));function De(e,t,n,i,r){return{id:e,fr:t,en:n,scope:i,fields:r}}var ct=[],Zo=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],Xo=[B("enabled","Afficher cet emplacement","Show this slot",Ye,{kind:"slot_enabled"}),B("name","Nom","Name"),B("icon","Icône","Icon",{icon:{}}),B("color","Couleur","Color"),B("primary_entity","Entité principale","Primary entity",dt,{key:"primary",kind:"entity_src"}),B("primary_text","Valeur principale en texte ou modèle","Primary text or template",Qn,{key:"primary",kind:"text_src"}),B("primary_unit","Unité principale","Primary unit"),B("primary_precision","Décimales de la valeur principale","Primary decimals",Ae(0,6)),B("secondary_entity","Entité secondaire","Secondary entity",dt,{key:"secondary",kind:"entity_src"}),B("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",Qn,{key:"secondary",kind:"text_src"}),B("secondary_unit","Unité secondaire","Secondary unit"),B("secondary_precision","Décimales de la valeur secondaire","Secondary decimals",Ae(0,6)),B("flow_entity","Entité contrôlant les flèches","Entity controlling arrows",dt),B("flow_unit","Unité du flux","Flow unit"),B("invert_flow","Inverser le sens du flux","Reverse flow direction",Ye,{fallback:!1}),B("animate","Animer les flèches","Animate arrows",Ye,{fallback:!0}),B("tap_action","Appui sur le bloc","Slot tap action",Yn),B("primary_tap_action","Appui sur la valeur principale","Primary tap action",Yn),B("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",Yn)],Yo=[["imports","Import depuis le réseau","Grid imports"],["solar","Production solaire","Solar generation"],["discharges","Décharge des batteries","Battery discharge"],["charges","Charge des batteries","Battery charging"],["exports","Injection vers le réseau","Grid exports"]];function Qo(e){switch(e){case"flow":return[De("main","","",ct,[B("height","Hauteur à trois rangées (px)","Three-row height (px)",Ae(280,600)),B("deadband","Seuil minimal d’animation","Animation deadband",Ae(0,null,"any"))]),...Zo.map(([t,n],i)=>De("slot"+(i+1),i+1+" · "+t,i+1+" · "+n,["slots",String(i+1)],Xo))];case"daily_history":return[De("main","","",ct,[B("days","Nombre de jours","Days",Ae(1,366)),B("visible_rows","Lignes visibles","Visible rows",Ae(1,366)),B("positive_only","Valeurs positives uniquement","Positive values only",Ye),B("value_label","Titre de la colonne","Value column title"),B("unit","Unité","Unit")])];case"energy_balance":return[De("main","","",ct,[...Yo.map(([t,n,i])=>B(t,n,i,Jo)),B("unit","Unité des compteurs","Counter unit"),B("time_zone","Fuseau horaire","Time zone")]),...[["Réseau","Grid"],["Solaire","Solar"],["Batterie","Battery"]].map(([t,n],i)=>De("segment"+i,t,n,["segments",i],[B("name","Libellé","Label"),B("color","Couleur","Color")]))];case"weather":return[De("main","","",ct,[B("presentation","Présentation météo","Forecast display",lt([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),B("forecast_type","Période","Forecast type",lt([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),B("count","Nombre de prévisions","Number of forecasts",Ae(1,12)),B("precision","Décimales des prévisions","Forecast decimals",Ae(0,1)),B("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:t=>(t.presentation??"strip")==="strip"}),B("show_clock","Afficher l’heure et la date","Show clock and date",Ye,{fallback:!0,when:t=>(t.presentation??"strip")==="strip"}),B("show_current","Conditions actuelles","Current conditions",lt([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:t=>(t.presentation??"strip")!=="strip"}),B("show_details","Afficher le détail sélectionné","Show selected forecast detail",Ye,{fallback:!0,when:t=>(t.presentation??"strip")!=="strip"})]),De("metrics","Mesures actuelles","Current measurements",ct,[B("current_precision","Décimales de la température actuelle","Current temperature decimals",Ae(0,2)),B("metric_mode","Sélection des mesures","Metric selection",lt([["auto","Automatique","Automatic"],["list","Liste personnalisée","Custom list"]]),{key:"current_metrics",kind:"metric_mode"}),B("current_metrics","Mesures affichées","Visible measurements",lt(ei,!0),{when:t=>Array.isArray(t.current_metrics)})]),...[["temperature","Température","Temperature"],["condition","Conditions météo","Weather condition"],...ei].map(([t,n,i])=>De("local"+t,"Source locale · "+n,"Local source · "+i,["local",t],[B("entity","Entité","Entity",dt),B("attribute","Attribut","Attribute"),B("unit","Unité","Unit"),B("scale","Multiplicateur","Multiplier",Ae(null,null,"any")),B("precision","Décimales","Decimal places",Ae(0,2))]))];case"wind_rose":return[De("main","","",ct,[B("direction_entity","Autre entité de direction (facultatif)","Override direction entity (optional)",dt),B("speed_entity","Entité de vitesse du vent","Wind speed entity",dt),B("hours","Période initiale","Initial period",lt([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24}),B("show_period_buttons","Afficher les boutons de période","Show period buttons",Ye,{fallback:!0}),B("direction_offset","Correction de direction (°)","Direction offset (°)",Ae(null,null,"any")),B("calm_threshold","Seuil de calme","Calm threshold",Ae(0,null,"any"),{when:t=>!!t.speed_entity}),B("refresh_interval","Actualisation de l’historique (secondes)","History refresh (seconds)",Ae(60,null)),B("color","Couleur des secteurs","Sector color")])];default:return[]}}function ni(e,t){return t.reduce((n,i)=>n?.[i],e)}function Nr(e,t){let n=ni(e,t);return t[0]==="local"&&typeof n=="string"?{entity:n}:n??{}}function Tr(e,t,n){if(!t.length)return n;let[i,...r]=t,a=Tr(e?.[i],r,n),o=Array.isArray(e)||typeof i=="number"?[...Array.isArray(e)?e:[]]:{...e};return a===void 0&&!Array.isArray(o)?delete o[i]:o[i]=a,o}function es(e,t,n){let i=e[t.key??t.name];switch(t.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return nn(i)?i:void 0;case"text_src":return nn(i)?void 0:i;case"metric_mode":return Array.isArray(i)?"list":"auto";case"numeric_choice":return String(i??t.fallback);default:return i??t.auto??t.fallback}}function Pr(e,t){let n={},i=Nr(e,t.scope);for(let r of t.fields){if(r.when&&!r.when(e))continue;let a=es(i,r,ni(e,t.scope)!=null);a!==void 0&&(n[r.name]=a)}return n}function ts(e,t,n){let i=ni(e,t.scope),r=Pr(e,t),a={...Nr(e,t.scope)},o=!1;for(let l of t.fields){if(l.when&&!l.when(e))continue;let u=l.key??l.name,c=n[l.name];if(Lr(r[l.name],c)||!Uo(n,l.name)&&(l.fallback!==void 0||l.auto||["metric_mode","tri","slot_enabled"].includes(l.kind)))continue;let d=c;l.kind==="tri"?d=c==="yes"?!0:c==="no"?!1:void 0:l.kind==="metric_mode"?d=c==="list"?[]:void 0:l.kind==="numeric_choice"?d=Xn(c)?void 0:Number(c):l.auto&&c===l.auto&&(d=void 0),l.kind==="entity_src"&&!nn(d)&&(d=void 0),!(l.kind==="text_src"&&Xn(d)&&nn(a[u]))&&(u==="current_metrics"&&l.name==="current_metrics"&&Array.isArray(c)&&(d=[...c,...(e.current_metrics??[]).filter(f=>!Go.has(f)&&!c.includes(f))]),Xn(d)?delete a[u]:a[u]=d,o=!0)}if(!o)return e;t.scope[0]==="local"&&!tn(i)&&Object.keys(a).every(l=>l==="entity")&&(a=a.entity),tn(a)&&!Object.keys(a).length&&(a=void 0);let s=Tr(e,t.scope,a);return t.scope.length&&tn(s[t.scope[0]])&&!Object.keys(s[t.scope[0]]).length&&delete s[t.scope[0]],Lr(e,s)?e:s}var ns=":host { display:block } details { margin:6px 0; border:1px solid var(--divider-color); border-radius:12px; padding:0 12px } summary { min-height:42px; display:list-item; align-content:center; cursor:pointer; font:inherit } ha-form { display:block; margin:4px 0 10px } summary:focus-visible { outline:2px solid var(--primary-color) }";function is(e,t){let n=e.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,r,a])=>({value:i,label:t==="fr"?r:a}))}}),{name:e.name,label:e[t],selector:n}}var ti=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._value=t,this.render()}get value(){return this._value}set hass(t){this._hass=t,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let t=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=we(this._value);if(this.layout!==n||this.language!==t){this.layout=n,this.language=t,this.groups=[];let i=document.createElement("style");i.textContent=ns,this.shadowRoot.replaceChildren(i);for(let r of Qo(n))this.addSection(r)}for(let i of this.groups)this.refreshSection(i)}addSection(t){let n=this.shadowRoot,i={sec:t};if(t.id!=="main"){n=document.createElement("details");let r=document.createElement("summary");r.textContent=t[this.language],n.append(r),this.shadowRoot.append(n),n.addEventListener("toggle",()=>this.refreshSection(i)),i.details=n}i.parent=n,this.groups.push(i)}refreshSection(t){let{sec:n,parent:i,details:r}=t;if(r&&(r.hidden=this.layout==="weather"&&(this._value.presentation??"strip")==="strip",r.hidden||!r.open))return;if(!t.form){let u=document.createElement("ha-form");u.computeLabel=c=>c.label,u.addEventListener("value-changed",c=>{if(c.target!==u||(c.stopPropagation(),!tn(c.detail?.value)))return;let d=ts(this._value,n,c.detail.value);d!==this._value&&(this._value=d,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:d},bubbles:!0,composed:!0})))}),i.append(u),t.form=u}let a=t.form,o=n.fields.filter(u=>!u.when||u.when(this._value)),s=o.map(u=>u.name).join("|");s!==t.schemaKey&&(a.schema=o.map(u=>is(u,this.language)),t.schemaKey=s);let l=Pr(this._value,n);a.hass=this._hass,Ue(a,l)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",ti);var Ge=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),Je=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),Et=e=>typeof e=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(e),Ir=["off","idle","standby","unknown","unavailable"],rs=[{condition:"state",state_not:Ir}];function ai(e){return e?.length?Ge(e,rs)?"active":Ge(e,[{condition:"state",state:"on"}])?"on":Ge(e,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function oi(e){return Array.isArray(e.information)?"custom":e.secondary===!1?"none":e.secondary==null?"auto":"custom"}function si(e){if(Array.isArray(e.information))return e.information;let t=e.secondary;return t==null||t===!1?[]:[Je(t)?t:Et(t)?{entity:t}:{text:t}]}function Fr(e){return e.illustration!==void 0?"illustration":"image"}function li(e,t){switch(t){case"alert_badge":return e.alert_manager!==!1&&e.alert_manager?.show_badge!==!1;case"image_url":{let n=e[Fr(e)];return Je(n)?n.image:n}case"secondary_text":return Je(e.secondary)?e.secondary.text:Et(e.secondary)?void 0:e.secondary;case"secondary_entity":return Et(e.secondary)?e.secondary:e.secondary?.entity;case"path":return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:e.path;case"temperature_entity":case"humidity_entity":return Vn(e,t);case"show_state":return e.show_state??(Qt(e)?!0:void 0);case"room_mode":return e.room_mode??(e.illustration||e.image?"illustrated":"classic");case"variant":return e.variant??(we(e)==="header"?"page":"classic");case"media_layout":return e.media_layout??"classic";case"presentation":return e.presentation??"carousel";case"mode":return e.mode??"light";case"secondary_attribute":return e.secondary?.attribute;case"activity_information_mode":return oi(e);case"visibility_preset":return ai(e.visibility);case"square_mode":return e.controls==="measure"?"measure":"default";case"controls":return e.controls===!1?"none":["native",void 0].includes(e.controls)?"auto":e.controls;case"type":case"compact_mode":return e[t]??"default";case"value_style":return e[t]??"text";case"control":return e[t]??"auto";case"format":return e[t]??"state";default:return e[t]}}function Pe(e,t,n){n==null||n===""?delete e[t]:e[t]=n}function as(e,t,n){if(Ge(li(e,t),n))return e;let i={...e};switch(t){case"alert_badge":{n===!0&&e.alert_manager===!1?delete i.alert_manager:i.alert_manager={...Je(e.alert_manager)?e.alert_manager:{},show_badge:n};break}case"image_url":{let r=Fr(e);Je(e[r])?(i[r]={...e[r]},Pe(i[r],"image",n)):Pe(i,r,n);break}case"path":e.tap_action?.action==="navigate"?(i.tap_action={...e.tap_action},Pe(i.tap_action,"navigation_path",n),Object.hasOwn(e,"path")&&Pe(i,"path",n)):Pe(i,"path",n);break;case"secondary_entity":case"secondary_attribute":case"secondary_text":{if(!Je(e.secondary)&&t==="secondary_text"&&!Et(e.secondary))Pe(i,"secondary",n);else{let r=Je(e.secondary)?{...e.secondary}:{};Et(e.secondary)?r.entity=e.secondary:e.secondary!=null&&!Je(e.secondary)&&(r.text=e.secondary),Pe(r,t.slice(10),n),Object.keys(r).length?i.secondary=r:delete i.secondary}break}case"temperature_entity":case"humidity_entity":{n?i[t]=n:(delete i[t],Vn(i,t)&&(i[t]=null));break}case"square_mode":Pe(i,"controls",n==="measure"?"measure":void 0);break;case"activity_information_mode":{delete i.secondary,delete i.information,n==="custom"&&(i.information=si(e)),n==="none"&&(i.secondary=!1);break}case"visibility_preset":n==="always"?delete i.visibility:n==="active"?i.visibility=[{condition:"state",state_not:[...Ir]}]:(n==="on"||n==="playing")&&(i.visibility=[{condition:"state",state:n}]);break;default:Pe(i,t,n)}return i}var ut={...yr,styles:["CSS personnalisé","Custom CSS"],presentation:["Présentation","Presentation"],entity:["Entité","Entity"],name:["Nom","Name"],icon:["Icône","Icon"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],secondary_attribute:["Attribut secondaire","Secondary attribute"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Bouton dans la tuile","Inline button"],activity_visibility:["Visibilité","Visibility"],activity_information:["Informations","Information"],activity_information_mode:["Informations affichées","Displayed information"],activity_command:["Action du bouton","Button action"],add_information:["Ajouter une information","Add information"],attribute:["Attribut (facultatif)","Attribute (optional)"],prefix:["Préfixe","Prefix"],text:["Texte ou modèle Jinja","Text or Jinja template"],format:["Format","Format"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"]},Or={...xr,presentation:[["carousel","Carrousel","Carousel"],["chips","Résumé compact","Compact summary"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["humidity","Consigne d’humidité","Target humidity"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"]],value_style:[["text","Texte","Text"],["button","Bouton","Button"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"],["action","Action personnalisée","Custom action"]],activity_information_mode:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["custom","Personnalisées","Custom"]],format:[["state","Valeur","Value"],["time","Heure","Time"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function jr(e,t,n){let i=n??Or[e],r;return i?r={select:{mode:"dropdown",options:i.map(([a,o,s])=>({value:a,label:t?s:o}))}}:e==="styles"||e==="text"?r={text:{multiline:!0}}:e==="path"?r={navigation:{}}:e==="entity"||e.endsWith("_entity")?r={entity:{}}:e==="room_control_columns"?r={number:{mode:"box",min:1,max:6,step:1}}:["footer_width","footer_bottom_offset","mobile_margin"].includes(e)?r={number:{mode:"box",min:0}}:e==="lights"?r={entity:{domain:"light",multiple:!0}}:["information","scenes","palette"].includes(e)?r={object:{}}:e==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(e)?r={boolean:{}}:e.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:e,label:ut[e][t],selector:r}}var ii=e=>typeof e=="string"?{entity:e}:e||{},Ct=["tap_action","hold_action","double_tap_action"],rn;function os(){return customElements.get("ha-form")?Promise.resolve():(rn||(rn=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{rn=void 0})),rn)}var ri;function ss(){return customElements.get("ha-card-conditions-editor")?Promise.resolve():(ri??=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"conditional",conditions:[],card:{type:"markdown",content:""}})).constructor.getConfigElement(),!customElements.get("ha-card-conditions-editor"))throw new Error("Conditions editor unavailable")})().finally(()=>{ri=void 0}),ri)}var ci=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[]}setConfig(t){Ge(this._config,t)||(this._draft=void 0),this._config=t,this._render()}set hass(t){let n=(t?.language||t?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=t,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{for(let{form:i}of this._forms)i.hass=t;this._custom?.forEach(({element:i})=>{i.hass=t}),this._conditionEditors?.forEach(({editor:i})=>{i.hass=t})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,os().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let t=document.createElement("p");t.setAttribute("role","alert"),t.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(t),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(t){Ge(this._config,t)||(this._config=t,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0})))}_details(t,n,i){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let a=document.createElement("summary");return a.textContent=n,r.append(a),t.append(r),r}_form(t,n,i,r,a={}){let o=document.createElement("ha-form");o.hass=this._hass,o.schema=n.map(s=>Array.isArray(s)?jr(s[0],this._language,s[1]):jr(s,this._language)),o.computeLabel=s=>a[s.name]??s.label,o.addEventListener("value-changed",s=>{if(s.stopPropagation(),s.target!==o||!s.detail?.value)return;let l=i(),u=l;for(let{name:c}of o.schema){let d=li(l,c),f=s.detail.value[c];f===void 0&&(d===void 0||!Object.hasOwn(ot(o),c))||d==null&&(f===""||f===!1)||Ge(d,f)||(u=as(u,c,f))}u!==l&&r(u)}),this._forms.push({form:o,read:i}),t.append(o)}_button(t,n,i,{icon:r,disabled:a}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!a,o.title=n,r){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=r,o.append(s)}else o.textContent=n;o.addEventListener("click",i),t.append(o)}_roomMeasurements(t,n,i,r){let a=o=>ut[o][this._language];for(let o of["temperature_entity","humidity_entity"]){let s=this._details(t,a(o),o);this._form(s,[o],n,i,{[o]:this._language?"Sensor":"Capteur"});let l=[...r].filter(([,u])=>u===o);for(let[u]of l){let c=()=>ii(this._config.sub_buttons[u]),d=c(),f=l.length===1?s:this._details(s,d.name||this._hass.states?.[d.entity]?.attributes.friendly_name||d.entity||a(o),o+u),m=g=>{let b=[...this._config.sub_buttons];b[u]=g,i({...this._config,sub_buttons:b})};this._form(f,["show_state","icon"],c,m),this._form(this._details(f,a("actions"),o+u+"actions"),Ct,c,m)}}}_activitySettings(t,n,i,r){let a=c=>ut[c][this._language],o=this._details(t,a("activity_visibility"),n+"visibility");ai(i().visibility)!=="custom"&&this._form(o,["visibility_preset"],i,r);let s=!1,l=async()=>{if(!o.open||s)return;s=!0;try{await ss()}catch{if(o.isConnected){let d=document.createElement("p");d.textContent=this._language?"The conditions editor is unavailable.":"L’éditeur de conditions est indisponible.",o.append(d)}return}if(!o.isConnected)return;let c=document.createElement("ha-card-conditions-editor");c.addEventListener("value-changed",d=>{if(d.target!==c||!Array.isArray(d.detail?.value))return;d.stopPropagation();let f={...i()};Pe(f,"visibility",d.detail.value.length?d.detail.value:void 0),r(f)}),o.append(c),this._conditionEditors.push({editor:c,read:i}),this._refreshConditions()};o.addEventListener("toggle",l),l();let u=this._details(t,a("activity_information"),n+"information");if(this._form(u,["activity_information_mode"],i,r),oi(i())==="custom"){let c=()=>si(i()),d=f=>{let m={...i(),information:f};delete m.secondary,r(m)};for(let[f,m]of c().entries()){let g=m?.entity||i().entity,b=this._hass.states?.[g]?.attributes.friendly_name||g||a("activity_information"),h=this._details(u,b,n+"information"+f),x=()=>c()[f]||{};this._form(h,["entity","attribute","format","prefix","text"],x,w=>{d(c().map((S,C)=>C===f?w:S))}),this._button(h,a("remove"),()=>d(c().filter((w,S)=>S!==f)),{icon:"mdi:delete-outline"})}this._button(u,a("add_information"),()=>{let f=c().length;d([...c(),i().entity?{entity:i().entity}:{}]);let m=this.shadowRoot.querySelector('details[data-key="'+n+"information"+f+'"]');m&&(m.open=!0)})}i().control==="action"&&this._form(this._details(t,a("activity_command"),n+"command"),["name","icon","tap_action"],()=>i().command||{},c=>r({...i(),command:c}))}_refreshConditions(){for(let{editor:t,read:n}of this._conditionEditors??[]){t.hass=this._hass;let i=n().visibility,r=Array.isArray(i)?i:i?[i]:[];Ge(t.conditions,r)||(t.conditions=structuredClone(r))}}_list(t,n,i){let r=n==="items"&&we(this._config)==="navigation",a=n==="items"&&!r,o=this._config[n]||[];if(!Array.isArray(o)||o.some(f=>f?.buttons||f?.group)||!a&&!this._config[n]&&this._config.sub_button)return;let s=f=>ut[f][this._language],l=document.createElement("section"),u=document.createElement("h3");u.textContent=s(r?"links":n),l.append(u),t.append(l);let c=a&&this._draft,d=Array.from({length:o.length+ +!!c},(f,m)=>m).filter(f=>!i.has(f));for(let[f,m]of d.entries()){let g=m>=o.length,b=()=>ii(g?this._draft:this._config[n]?.[m]),h=b(),x=s(r?"newLink":a?"newItem":"newSub"),w=this._details(l,h.name||this._hass.states?.[h.entity]?.attributes.friendly_name||h.entity||x,n+m);w.firstElementChild.dataset.row=String(m),g&&(w.open=!0);let S=p=>{if(a&&!p.entity){g&&(this._draft=p,this._render());return}let N=[...this._config[n]||[]];N[m]=p,g&&(this._draft=void 0),this._emit({...this._config,[n]:N})},C=we(this._config)==="square"?["badge","Badge","Badge"]:["mode_badge","Badge de mode","Mode badge"],L=r?["name","icon",...!h.tap_action||h.tap_action.action==="navigate"?["path"]:[],"entity"]:a?["entity","name","control","icon","image_url"]:["entity","name",["type",[...Or.type,C]],"icon","show_state"];this._form(w,L,b,S),a&&this._activitySettings(w,n+m,b,S),this._form(this._details(w,s("actions"),n+m+"actions"),Ct,b,S);let A=document.createElement("div");A.className="tools",w.append(A);let M=p=>{if(g){this._draft=void 0,this._render();return}let N=[...this._config[n]];if(p){let y=d[f+p];[N[m],N[y]]=[N[y],N[m]]}else N.splice(m,1);this._structure=void 0,this._emit({...this._config,[n]:N})};g||(this._button(A,s("up"),()=>M(-1),{icon:"mdi:arrow-up",disabled:f===0}),this._button(A,s("down"),()=>M(1),{icon:"mdi:arrow-down",disabled:f===d.length-1})),this._button(A,s("remove"),()=>M(0),{icon:"mdi:delete-outline"})}this._button(l,s(r?"addLink":a?"addItem":"addSub"),()=>{if(a)this._draft={},this._render();else{let f=[...this._config[n]||[],{}];this._emit({...this._config,[n]:f});let m=this.shadowRoot.querySelector('summary[data-row="'+(f.length-1)+'"]');m&&(m.parentElement.open=!0,m.focus())}},{disabled:!!c})}_component(t,n,i){let r=document.createElement(n),a=i&&"signature_"+i;r.addEventListener("value-changed",o=>{if(o.target!==r)return;if(o.stopPropagation(),!i){this._emit(o.detail.value);return}let s={...this._config};delete s[a],Pe(s,i,o.detail.value),this._emit(s)}),this._custom.push({element:r,option:i,alias:a}),t.append(r)}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let t=this._config,n=we(t),i=n==="activities",r=n==="navigation",a=i||r?"items":"sub_buttons",o=["compact","square"].includes(n),s=["weather","wind_rose","flow","energy_balance","daily_history"].includes(n);i||(this._draft=void 0);let l=t[a],u=new Map;if(n==="room"&&Array.isArray(l)&&!l.some(g=>g?.buttons||g?.group))for(let g of At(t)){let b=Qt(g);b&&u.set(g.index-1,b)}let c=g=>i&&[ai(g?.visibility)==="custom",oi(g||{}),si(g||{}).map(b=>b?.entity),g?.control==="action"],d=JSON.stringify([this._language,n,t.mode,i&&t.presentation,t.media_layout,t.entity?.startsWith("media_player."),Array.isArray(l)?l.map((g,b)=>[!!(g?.buttons||g?.group),c(g),r&&!!g?.tap_action&&g.tap_action.action!=="navigate",u.get(b)]):typeof l,!!t.sub_button,this._draft&&c(this._draft)]),f=()=>this._config,m=g=>this._emit(g);if(this._structure!==d){this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(C=>C.dataset.key)),this._structure=d,this._forms=[],this._custom=[],this._conditionEditors=[];let g=document.createElement("style");g.textContent=":host{display:block;color:var(--primary-text-color)}ha-form,section,details{display:block;margin-block:8px}details{border:1px solid var(--divider-color);border-radius:12px;padding:8px 12px}summary{cursor:pointer;min-height:32px;line-height:32px}h3{font-size:1rem;font-weight:600;margin:16px 0 4px}.tools{display:flex;gap:4px;justify-content:flex-end}button{min-height:40px;padding:4px 12px;border:0;border-radius:12px;background:var(--secondary-background-color);color:var(--primary-text-color);font:inherit;cursor:pointer}button:disabled{opacity:.42;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color)}button ha-icon{--mdc-icon-size:18px}";let b=document.createElement("div");this.shadowRoot.replaceChildren(g,b);let h=C=>ut[C][this._language],x=["name","icon","alert_badge"];i?this._form(b,["name","presentation","hide_empty","alert_badge"],f,m):r||["flow","energy_balance"].includes(n)?this._form(b,["name","alert_badge"],f,m):this._form(b,["entity",...x],f,m);let w=vr(n,t);if(w.length&&this._form(b,w,f,m),n==="room"&&this._roomMeasurements(b,f,m,u),s&&this._component(b,"signature-data-editor"),o){let C=n==="square"?["square_mode","auto_height"]:["compact_mode","value_style","controls"];this._form(b,C,f,m);let L=this._details(b,h("appearance"),"appearance");this._form(L,["image_url","color","secondary_entity","secondary_attribute","secondary_text"],f,m),this._form(this._details(b,h("actions"),"actions"),Ct,f,m)}!o&&!i&&!r&&!s&&(this._form(this._details(b,h("appearance"),"appearance"),["image_url","color"],f,m),this._form(this._details(b,h("actions"),"actions"),Ct,f,m)),i&&t.presentation==="chips"&&this._form(this._details(b,h("actions"),"actions"),Ct,f,m),!s&&(n!=="hue"||t.mode==="animation")&&this._list(b,a,u),this._form(this._details(b,h("styles"),"styles"),["styles"],f,m);for(let C of["pin","reactions"]){let L=this._details(b,h(C),C),A=()=>{!L.open||L.children.length>1||(this._component(L,"signature-"+C+"-editor",C),this._refreshCustom())};L.addEventListener("toggle",A),A()}}for(let{form:g,read:b}of this._forms){let h={},x=b();for(let{name:w}of g.schema){let S=li(x,w);S!==void 0&&(h[w]=S)}Ue(g,h)}this._refreshCustom(),this._refreshConditions();for(let g of this.shadowRoot.querySelectorAll("summary[data-row]")){let b=ii(l?.[Number(g.dataset.row)]||this._draft);g.textContent=b.name||this._hass.states?.[b.entity]?.attributes.friendly_name||b.entity||ut[r?"newLink":i?"newItem":"newSub"][this._language]}}_refreshCustom(){this._custom?.forEach(({element:t,option:n,alias:i})=>{t.hass=this._hass,n&&(t.cardConfig=this._config),t.value=n?this._config[n]??this._config[i]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",ci);var Wr=`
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
${tt}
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
`;var an=new WeakMap,di=new WeakMap,Br={action:"none"},Rr={action:"more-info"};function pt(e,t,n,i){let r=Number(e??t);return Number.isFinite(r)?Math.min(i,Math.max(n,r)):t}function ls(e){return{width:pt(e.footer_width,420,120,2400),bottom:pt(e.footer_bottom_offset,16,0,500),margin:pt(e.mobile_margin,24,0,48),blur:pt(e.blur,18,0,32),opacity:pt(e.opacity,45,0,100)}}function cs(e){return e.tap_action!==void 0?e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0:e.path}function ds(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",r=i(n.pathname),a=-1;for(let[o,s]of e.entries()){let l=cs(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let u=i(new URL(l,n).pathname);if(u===r)return o;a<0&&u.split("/")[1]&&u.split("/")[1]===r.split("/")[1]&&(a=o)}return a}function Dr(e){return Array.isArray(e)?e.flatMap(t=>typeof t=="string"?[{entity:t}]:!t||typeof t!="object"?[]:Array.isArray(t.group)?Dr(t.group).map(n=>({...n,visibility:[...t.visibility||[],...n.visibility||[]]})):[t]):[]}function pi(e){let n=we(e)==="navigation"?e.items??e.sub_button?.bottom:e.sub_buttons??e.sub_button?.main??e.sub_button,i=e.sub_button_styles||{};return Dr(n).map((r,a)=>{let o={...i[r.css_class]??i[a+1],...r},s=o.tap_action??(o.path?{action:"navigate",navigation_path:o.path}:o.entity?Rr:Br);return{...o,tap_action:s}})}function us(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function ui(e){let{page:t,card:n}=e;if(!t)return;let i=0,r=e.floating?n.getBoundingClientRect().height:0;if(r){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=t.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,r+o+12-l)}let a=di.get(t);if(!a&&i){let o=_("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",a={spacer:o,bars:new Map},di.set(t,a)}if(a){if(i?a.bars.set(e,i):a.bars.delete(e),!a.bars.size){a.spacer.remove(),di.delete(t);return}a.spacer.style.blockSize=Math.max(...a.bars.values())+"px",a.spacer.parentElement!==t&&t.append(a.spacer)}}function qr(e){if(!e.visible)return;let t=ds(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let r=e.rows[i.index].control;n===t?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")}}function ps(e){let t=()=>qr(e),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,t);let{panel:i,page:r}=us(e.root.host);e.page=r;let a=()=>{if(i){let o=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",o.left+"px"),e.card.style.setProperty("--panel-width",o.width+"px")}ui(e)};e.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,t);r&&window.removeEventListener("resize",a),e.floating=!1,ui(e)},i&&(a(),e.observer=new ResizeObserver(a),e.observer.observe(i),r&&(e.observer.observe(e.card),window.addEventListener("resize",a)))}function ms(e,t,n){let i=_("style");i.textContent=Wr;let r=t==="navigation",a=_("ha-card",r?"structure-nav":"structure-header"),o=_(r?"nav":"div",r?"":n,a),s={root:e,card:a,frame:o,rows:[],rules:new Map,layout:t,variant:n};if(!r){let l=_(n==="section"?"h2":"h1","heading",o);s.heading=_("button","",l),s.headingArt=_("span","glyph",s.heading),s.headingText=_("span","label",s.heading),s.headingAlert=_("span","status",s.heading)}return s.group=_("div","group",o),r&&(s.empty=_("span","empty",o)),e.replaceChildren(i,a),an.set(e,s),r&&ps(s),s}function fs(e){let t=_("button","item",e.group),n=_("span","glyph",t),i=_("span","caption",t),r=_("span","status",t);return{control:t,art:n,caption:i,badge:r}}function hs(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=He(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function Vr(e,t,n,i){let r=t.states?.[n],a=i.icon??r?.attributes?.icon,o=i.show_icon!==!1&&!!(a||n);e.hidden=!o,o&&((e._icon!==a||e._entity!==n||!e.firstChild)&&(e._icon=a,e._entity=n,e.replaceChildren(a?pe(a):Te(t,n,{}))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=r))}function Hr(e,t,n,i){let r=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],a=r.length&&ce(t,{alert_manager:n},r);e.hidden=!a,!a&&e.firstChild&&e.replaceChildren(),a&&e.replaceChildren(a)}function gs(e,t,n,i,r){let{hass:a,root:o,config:s}=e,l=n.entity,u=a.states?.[l],c=!i&&/^(input_select|select)\./.test(l)&&(n.type==="select"||n.select_attribute==="options");hs(e,t,c),t.item=n,t.control.dataset.pinIndex=String(r+1);let d=t.selector?.el||t.control;if(d.dataset.classes=n.css_class||"",n.feedback_entity){let h=Date.parse(a.states?.[n.feedback_entity]?.state),x=h+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let w=Number.isFinite(h)&&h<=Date.now()&&x>0;d.toggleAttribute("data-feedback",w),w&&(t.feedbackTimer=setTimeout(()=>d.removeAttribute("data-feedback"),x))}else d.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let f=n.name??u?.attributes?.friendly_name??"",m=n.show_state||n.show_attribute||n.attribute||c?_e(a,l,n.attribute):"",g=[n.show_name===!0||!i&&n.show_name!==!1&&n.name?f:"",m].filter(Boolean).join(" · ");V(t.caption,g),t.caption.hidden=!g;let b=[f||(i?n.path||n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",b),t.control.title=b,Vr(t.art,a,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),c&&t.selector.update(a,l,b),!i){Ee(t.art,{...n,show_background:!1},a,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let h=n.color_thresholds?t.art.style.color:U(n.background||n.color,"");d.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:h?`color-mix(in srgb, ${h} 16%, var(--surface))`:"",d.style.opacity=n.opacity==null?"":String(pt(n.opacity,1,0,1))}c||(Q(t.control,a,o.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),Hr(t.badge,a,gt(s.alert_manager,n.alert_manager),l)}function bs(e,t){if(e.connection!==e.hass.connection){for(let a of e.rules.values())a.release();e.rules.clear(),e.connection=e.hass.connection}let n=new Map;function i(a,o){if(!a||a.enabled===!1)return;if(!Qe(a)){if(Array.isArray(a.conditions))for(let c of a.conditions)i(c,o);return}let s=et(a,o),l=JSON.stringify(s);if(n.set(a,l),e.rules.has(l)||!e.connection?.subscribeMessage)return;let u={active:!0,release(){this.active=!1,this.stop?.()}};e.rules.set(l,u),Promise.resolve(e.connection.subscribeMessage(c=>{!u.active||c.result===u.result||(u.result=c.result,queueMicrotask(()=>{u.active&&e.root.host.isConnected&&$r(e)}))},{type:"subscribe_condition",condition:s})).then(c=>{u.active?u.stop=c:c()}).catch(()=>{})}for(let a of t)if(Array.isArray(a.visibility))for(let o of a.visibility)i(o,a.entity);let r=new Set(n.values());for(let[a,o]of e.rules)r.has(a)||(o.release(),e.rules.delete(a));return n}function $r(e){let{hass:t,config:n,card:i}=e,r=e.layout==="navigation";e.itemsConfig!==n&&(e.items=pi(n),e.itemsConfig=n);let a=e.items,o=bs(e,a),s=[];for(a.forEach((l,u)=>{let c=e.rows[u]??(e.rows[u]=fs(e)),d=ve(t,l.visibility,l.entity,f=>e.rules.get(o.get(f))?.result);d&&gs(e,c,l,r,u),(c.selector?.el||c.control).hidden=!d,d&&s.push({...l,index:u})});e.rows.length>a.length;){let l=e.rows.pop();clearTimeout(l.feedbackTimer),(l.selector?.el||l.control).remove()}if(e.group.hidden=!s.length,e.visible=s,r){e.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",l),i.hidden=!s.length&&!l,e.empty.hidden=!!s.length,!s.length&&l&&V(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let u=ls(n);for(let[d,f]of Object.entries(u))i.style.setProperty("--"+d,d==="opacity"?f+"%":f+"px");let c=!l&&!i.hidden;(e.floating!==c||e.bottom!==u.bottom)&&(e.floating=c,e.bottom=u.bottom,ui(e)),qr(e)}else{let l=n.entity,u=n.name??t.states?.[l]?.attributes?.friendly_name??l??"";V(e.headingText,String(u)),e.heading.setAttribute("aria-label",String(u)),Vr(e.headingArt,t,l,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.icon_opacity_unavailable!=null)&&Ee(e.headingArt,{...n,show_background:!1},t,l);let c=n.tap_action??(l?Rr:Br);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,Q(e.heading,t,e.root.host,l,{...n,tap_action:c}),Hr(e.headingAlert,t,n.alert_manager,l)}}function Kr(e,t,n,i){let r=i==="header"&&t.variant==="section"?"section":"page",a=an.get(e);(!a||a.layout!==i||a.variant!==r||a.card.parentNode!==e)&&(on(e),a=ms(e,i,r)),a.config=t,a.hass=n,$r(a)}var Ur=(e,t,n)=>Kr(e,t,n,"header"),Jr=(e,t,n)=>Kr(e,t,n,"navigation");function on(e){let t=an.get(e);if(t){an.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect();for(let n of t.rules.values())n.release()}}function O(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function G(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function F(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&O(i,"class",t),i}function sn(e,t){let n=F("style");n.textContent=t;let i=F("ha-card");return e.replaceChildren(n,i),i}function ln(e,t,n){let i=new Set(le(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let r=[...i],a=ce(t,n,r);a?(e.badge||(e.badge=F("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(a)):e.badge&&(e.badge.remove(),e.badge=void 0),be(e.host,t,n,r)}var zt=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en",ys={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function cn(e,t){let n=e.locale?.number_format,i=n==="system"?void 0:ys[n]??zt(e);return new Intl.NumberFormat(i,{...t,useGrouping:n!=="none"})}var Gr=`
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
`;var dn=new WeakMap,mi=e=>e&&!["unknown","unavailable"].includes(e.state);function xs(e,t,n,i,r,a=r(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(u=>u&&u.datetime!=null).map(u=>({...u,date:new Date(u.datetime)})).filter(u=>Number.isFinite(u.date.getTime())&&(t==="hourly"?u.date.getTime()>=o:r(u.date)>=a)).sort((u,c)=>u.date-c.date).slice(0,n),l=s.flatMap(u=>[W(u.temperature),W(u.templow)]).filter(u=>u!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function vs(e){let t=sn(e,Gr),n=F("div","sw-canvas"),i=F("div","sw-clock"),r=F("time"),a=F("span");i.append(r,a),i.hidden=!0;let o=F("div","sw-current"),s=F("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=F("div"),u=F("div","sw-name"),c=F("div","sw-condition");l.append(u,c);let d=F("button","sw-current-temperature");d.type="button";let f=F("span"),m=F("span","sw-current-unit");d.append(f,m),o.append(s,l,d);let g=F("div","sw-current-metrics"),b=F("div","sw-toolbar"),h=F("div","sw-tabs");O(h,"role","group"),b.appendChild(h);let x=F("div","sw-forecast"),w=F("div","sw-status");O(w,"role","status");let S=F("div","sw-message"),C=F("ha-icon"),L=F("span");O(S,"role","status"),O(C,"aria-hidden","true"),S.append(C,L),S.hidden=!0;let A=F("div","sw-detail");O(A,"aria-live","polite");let M=F("span","sw-detail-title");A.appendChild(M),n.append(i,o,g,b,x,w,S,A),t.appendChild(n);let p={host:t,canvas:n,current:o,currentIcon:s,name:u,condition:c,temperature:d,temperatureValue:f,temperatureUnit:m,metrics:g,toolbar:b,tabs:h,forecast:x,status:w,detail:A,detailTitle:M,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};p.moreInfo=(T,k)=>{T.stopPropagation(),k&&ye(p.hass,e.host,k,{action:"more-info"},T.currentTarget)},d.addEventListener("click",T=>p.moreInfo(T,p.temperatureEntity)),p.stopSubscription=()=>{let T=p.subscription;T&&(T.active=!1,T.unsubscribe&&Promise.resolve(T.unsubscribe()).catch(()=>{}),p.subscription=null)},p.dispose=()=>{p.disposed=!0,p.stopSubscription(),p.connection?.removeEventListener?.("ready",p.retryForecast),clearTimeout(p.clockTimer),document.removeEventListener("visibilitychange",p.visibility),t.remove()},p.scheduleClock=()=>{if(clearTimeout(p.clockTimer),p.disposed||document.hidden)return;let T=p.layout==="strip"&&p.options.show_clock!==!1?6e4:36e5;p.clockTimer=setTimeout(()=>{p.render(!0),p.scheduleClock()},T-Date.now()%T+20)},p.visibility=()=>{document.hidden||p.render(!0),p.scheduleClock()},document.addEventListener("visibilitychange",p.visibility),p.retryForecast=()=>{p.phase!=="error"||p.disposed||(p.subscriptionKey=null,p.subscribe(),p.render())},p.subscribe=()=>{p.phase==="error"&&p.weather!==p.failedWeather&&(p.subscriptionKey=null);let T=[p.connection,p.entity,p.period,!!mi(p.weather),p.types.includes(p.period)];if(p.subscriptionKey&&T.every((z,E)=>z===p.subscriptionKey[E]))return;if(p.stopSubscription(),p.subscriptionKey=T,p.phase=mi(p.weather)?p.types.includes(p.period)?"loading":"unsupported":"unavailable",p.phase==="unavailable"?p.forecasts={}:p.phase==="unsupported"&&delete p.forecasts[p.period],p.phase!=="loading"||!p.connection?.subscribeMessage){p.phase==="loading"&&(p.phase="unavailable");return}let k=p.subscription={active:!0};p.connection.subscribeMessage(z=>{!k.active||p.disposed||(p.forecasts[p.period]=Array.isArray(z.forecast)?z.forecast:[],p.recordInputs=null,p.phase="ready",p.render(!0))},{type:"weather/subscribe_forecast",forecast_type:p.period,entity_id:p.entity}).then(z=>{k.active?k.unsubscribe=z:Promise.resolve(z()).catch(()=>{})}).catch(()=>{!k.active||p.disposed||(p.forecasts[p.period]=[],p.failedWeather=p.weather,p.phase="error",p.render(!0))})},p.readCurrent=T=>{let k=p.options.local?.[T],z=typeof k=="string"?{entity:k}:k||{},E=k!==void 0?p.hass.states[z.entity]:p.weather,j=mi(E)?k!==void 0?z.attribute?E.attributes?.[z.attribute]:E.state:T==="condition"?E.state:E.attributes?.[T]:null,D=T==="temperature"||T==="apparent_temperature"?"temperature_unit":T==="wind_speed"||T==="wind_gust_speed"?"wind_speed_unit":T==="precipitation"?"precipitation_unit":T==="pressure"?"pressure_unit":"",X={humidity:"%",uv_index:"",wind_bearing:"°"},Z=z.unit??(k!==void 0&&!z.attribute?E?.attributes?.unit_of_measurement:null)??E?.attributes?.[D]??X[T]??p.weather?.attributes?.[D]??"",K=T==="condition"?j==null?null:String(j):T==="wind_bearing"&&W(j)===null&&j!=null&&String(j).trim()?String(j):W(j);return{value:K===null||typeof K=="string"?K:K*(W(z.scale)??1),unit:Z,entity:k!==void 0?z.entity:p.entity,precision:z.precision}},p.format=(T,k=0)=>{if(T===null)return"—";k=Math.floor(Math.max(0,Math.min(2,W(k)??0)));let z="number|"+k;return p.formatters.has(z)||p.formatters.set(z,cn(p.hass,{minimumFractionDigits:k,maximumFractionDigits:k})),p.formatters.get(z).format(Object.is(T,-0)?0:T)},p.date=(T,k)=>{let z="date|"+k;return p.formatters.has(z)||p.formatters.set(z,new Intl.DateTimeFormat(k==="key"?"en-CA":p.language,{timeZone:p.timeZone,...k==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:k==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(p.hass.locale?.time_format)?{hourCycle:p.hass.locale.time_format==="12"?"h12":"h23"}:{}}:k==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:k==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),p.formatters.get(z).format(T)},p.conditionName=T=>T?p.hass.localize?.("component.weather.entity_component._.state."+T)||p.labels.conditions[T]||T:p.labels.unavailable;let N={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};p.icon=(T,k)=>{O(T,"icon","mdi:"+(N[k]||"weather-cloudy")),T.style.color=["sunny","partlycloudy","clear-night"].includes(k)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(k)?"var(--sw-rain)":"var(--sw-cloud)"};let y={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return p.render=(T=!1)=>{if(p.disposed)return;let k=Object.values(p.options.local||{}).map(P=>p.hass.states[typeof P=="string"?P:P?.entity]),z=new Date,E=p.layout==="strip"&&p.options.message_entity?p.hass.states[p.options.message_entity]?.state?.trim():"",j=E&&E!=="unknown"&&E!=="unavailable"?E:"",D=[j,p.optionsKey,p.weather,p.language,p.numberFormat,p.timeZone,p.hass.locale?.time_format,p.hass.config?.unit_system?.temperature,p.forecasts[p.period],p.period,p.phase,p.selected,Math.floor(z.getTime()/36e5),...k];if(!T&&p.inputs&&D.length===p.inputs.length&&D.every((P,R)=>P===p.inputs[R]))return;if(p.inputs=D,n.classList.toggle("message-slot",p.layout==="strip"&&!!p.options.message_entity),S.hidden=!j,G(L,j),j){S.title=j;let R=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(j)?"mdi:cake-variant-outline":"mdi:message-text-outline";C.icon!==R&&(C.icon=R)}i.hidden=p.layout!=="strip"||p.options.show_clock===!1,i.hidden||(G(r,p.date(z,"hour")),r.dateTime=z.toISOString(),G(a,p.date(z,"shortdate")));let X=p.layout!=="strip"&&(p.options.show_current??(p.layout==="summary"||Object.keys(p.options.local||{}).length>0));if(p.current.hidden=!X,O(n,"data-layout",p.layout),O(n,"aria-label",p.options.name||p.configName||p.labels.weather),X){let P=p.readCurrent("temperature"),R=p.readCurrent("condition");G(p.name,p.options.name||p.configName||p.weather?.attributes?.friendly_name||p.labels.weather),G(p.condition,p.conditionName(R.value)),p.icon(p.currentIcon,R.value),G(p.temperatureValue,p.format(P.value,P.precision??p.options.current_precision??1)),G(p.temperatureUnit,P.value===null?"":P.unit),p.temperatureEntity=P.entity,O(p.temperature,"aria-label",p.labels.temperature+" · "+p.temperatureValue.textContent+" "+p.temperatureUnit.textContent)}let Z=Array.isArray(p.options.current_metrics)?p.options.current_metrics:Object.keys(p.options.local||{}).filter(P=>y[P]);!Z.length&&!Array.isArray(p.options.current_metrics)&&Z.push("humidity","wind_speed");let K=new Set(Z.filter(P=>y[P])),J=[...K].join("|");Object.entries(p.metricNodes).forEach(([P,R])=>{R.el.hidden=!X||!K.has(P)});for(let P of K){let R=p.metricNodes[P];if(!R){let Y=F("button","sw-metric");Y.type="button";let ae=F("ha-icon");O(ae,"icon","mdi:"+y[P]),O(ae,"aria-hidden","true");let ke=F("span");Y.append(ae,ke),p.metrics.appendChild(Y),R=p.metricNodes[P]={el:Y,value:ke},Y.addEventListener("click",ze=>p.moreInfo(ze,R.entity))}let $=p.readCurrent(P);R.el.hidden=!X||p.options.local?.[P]===void 0&&$.value===null,R.entity=$.entity,G(R.value,typeof $.value=="string"?$.value:p.format($.value,$.precision??(P==="precipitation"?1:0))+($.value===null||!$.unit?"":" "+$.unit)),O(R.el,"aria-label",p.labels[P]+" · "+R.value.textContent),O(R.el,"title",p.labels[P]),p.metricOrder!==J&&p.metrics.appendChild(R.el)}p.metricOrder=J,p.metrics.hidden=!X||!Object.values(p.metricNodes).some(P=>!P.el.hidden);for(let[P,R]of Object.entries(p.tabNodes))R.hidden=p.layout!=="summary"||!p.types.includes(P);for(let P of p.types){if(!p.tabNodes[P]){let $=F("button","sw-tab");$.type="button",p.tabs.appendChild($),p.tabNodes[P]=$,$.addEventListener("click",Y=>{Y.stopPropagation(),p.period!==P&&(p.period=P,p.selected=0,p.selectedDate=null,p.subscribe(),p.render(!0))})}let R=p.tabNodes[P];G(R,p.labels[P]),O(R,"aria-pressed",p.period===P),R.hidden=p.layout!=="summary"}p.tabs.hidden=p.layout!=="summary"||p.types.length<2,p.toolbar.hidden=p.tabs.hidden,O(p.tabs,"aria-label",p.labels.forecast);let re=p.weather?.attributes?.temperature_unit||p.hass.config?.unit_system?.temperature||"",Se=p.date(z,"key"),ne=j?Math.min(p.count,2):p.count,oe=[p.forecasts[p.period],p.period,p.timeZone,ne,Math.floor(z.getTime()/36e5),["loading","ready"].includes(p.phase)];if(!p.recordInputs||oe.some((P,R)=>P!==p.recordInputs[R])){let P=oe[5]?p.forecasts[p.period]||[]:[];p.recordCache=xs(P,p.period,ne,z,R=>p.date(R,"key"),Se),p.recordInputs=oe}let{records:se,minimum:te,maximum:me}=p.recordCache;if(p.selectedDate){let P=se.findIndex(R=>R.datetime===p.selectedDate);p.selected=P<0?0:P}p.selected=Math.min(p.selected,Math.max(0,se.length-1)),p.selectedDate=se[p.selected]?.datetime||null,p.records=se;let Fe=me-te;if(se.forEach((P,R)=>{let $=p.entries[R];if(!$){let v=F("button","sw-entry");v.type="button";let I=F("span","sw-entry-label"),H=F("ha-icon","sw-entry-icon");O(H,"aria-hidden","true");let q=F("span","sw-high"),ie=F("span","sw-low"),fe=F("span","sw-range"),Ne=F("span","sw-range-fill"),qe=F("span","sw-range-point");O(fe,"aria-hidden","true"),fe.append(Ne,qe),v.append(I,H,q,ie,fe),p.forecast.appendChild(v),$=p.entries[R]={el:v,label:I,icon:H,high:q,low:ie,range:fe,fill:Ne,point:qe},v.addEventListener("click",xe=>{xe.stopPropagation(),p.selected=R,p.selectedDate=p.records[R]?.datetime,p.render(!0),p.layout==="strip"&&p.moreInfo(xe,p.entity)})}let Y=W(P.temperature),ae=W(P.templow),ke=p.date(P.date,"key")===Se?p.labels.today:p.date(P.date,"day"),ze=p.period==="hourly"?p.date(P.date,"hour"):ke+(p.period==="twice_daily"?`
`+(P.is_daytime===!1?p.labels.night:p.labels.day):"");G($.label,ze),p.icon($.icon,P.condition),G($.high,p.format(Y,p.precision)+(Y===null?"":"°")),G($.low,p.period==="hourly"?"":p.format(ae,p.precision)+(ae===null?"":"°")),$.low.hidden=p.period==="hourly"&&p.layout!=="ranges",$.el.hidden=!1;let Oe=Y!==null&&ae!==null&&Y!==ae;$.fill.hidden=!Oe,$.point.hidden=Oe||Y===null,$.fill.style.left=(Math.min(Y??0,ae??0)-te)/Fe*100+"%",$.fill.style.width=Math.abs((Y??0)-(ae??0))/Fe*100+"%",$.point.style.left=((Y??0)-te)/Fe*100+"%",O($.el,"aria-pressed",R===p.selected),O($.el,"aria-label",p.date(P.date,"full")+(p.period==="hourly"?" "+p.date(P.date,"hour"):p.period==="twice_daily"?" "+(P.is_daytime===!1?p.labels.night:p.labels.day):"")+" · "+p.conditionName(P.condition)+" · "+p.labels.maximum+" "+$.high.textContent+(p.period==="hourly"?"":" · "+p.labels.minimum+" "+$.low.textContent)+" "+re)}),p.entries.slice(se.length).forEach(P=>{P.el.hidden=!0}),p.forecast.hidden=!se.length,p.status.hidden=!!se.length,G(p.status,p.labels[p.phase]||p.labels.empty),p.detail.hidden=p.layout==="strip"||p.options.show_details===!1||!se.length,se.length){let P=se[p.selected];G(p.detailTitle,(p.period==="hourly"?p.date(P.date,"hour"):p.date(P.date,"full"))+(p.period==="twice_daily"?" · "+(P.is_daytime===!1?p.labels.night:p.labels.day):"")+" · "+p.conditionName(P.condition));let R={precipitation_probability:{icon:"water-outline",unit:"%",name:p.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:p.weather?.attributes?.precipitation_unit||"",name:p.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:p.weather?.attributes?.wind_speed_unit||"",name:p.labels.wind_speed}};for(let[$,Y]of Object.entries(R)){let ae=p.detailNodes[$];if(!ae){let ze=F("span","sw-detail-metric"),Oe=F("ha-icon"),v=F("span");O(Oe,"icon","mdi:"+Y.icon),O(Oe,"aria-hidden","true"),ze.append(Oe,v),A.appendChild(ze),ae=p.detailNodes[$]={el:ze,value:v}}let ke=W(P[$]);ae.el.hidden=ke===null,G(ae.value,p.format(ke,Y.precision)+(ke===null||!Y.unit?"":" "+Y.unit)),O(ae.el,"aria-label",Y.name+" · "+ae.value.textContent),O(ae.el,"title",Y.name)}}},p}function Zr(e){dn.get(e)?.dispose(),dn.delete(e)}function Xr(e,t,n){let i=dn.get(e),r=!i;i||(i=vs(e),dn.set(e,i));let a=i.layout,o=i.options?.show_clock;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,W(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,W(i.options.precision)??0)));let s=zt(n),l=n.locale?.number_format,u=n.config?.time_zone||"UTC",c=[s,l,u,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=s,i.numberFormat=l,i.timeZone=u;let d=s.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let f=i.options.entity||t.entity,m=n.connection;(i.entity!==f||i.connection!==m)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=f,i.connection=m,i.period=null,m?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[f];let g=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,b])=>g&b).map(([b])=>b),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),ln(i,n,t),(r||a!==i.layout||o!==t.show_clock)&&i.scheduleClock()}var Yr=`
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

`;var un=new WeakMap;function ws(e,t){let n=W(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function Qr(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let r of e){let a=W(r.lu??r.lc),o=a===null?Date.parse(r.last_updated||r.last_changed):a*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(r.s??r.state)}))}return i?n:n.sort((r,a)=>r.time-a.time)}function _s(e,t,n,{directionEntity:i,speedEntity:r,offset:a=0,speedFactor:o=null,calmThreshold:s=0}){let l=Qr(e?.[i],A=>ws(A,a)),u=r?Qr(e?.[r],W):[],c=Array(16).fill(0),d=Array.from({length:16},()=>Array(4).fill(0)),f=Array(16).fill(0),m=Array(16).fill(null),g=0,b=0,h=t,x=null,w=null,S=0,C=0;for(;h<n;){for(;g<l.length&&l[g].time<=h;)x=l[g++].value;for(;b<u.length&&u[b].time<=h;)w=u[b++].value;let A=Math.min(n,l[g]?.time??n,u[b]?.time??n),M=A-h;if(!r||w!==null&&w>=0){if(r&&w<=s)S+=M;else if(x!==null){let p=Math.round(x/22.5)%16;if(c[p]+=M,C+=M,r&&M>0&&(f[p]+=w*M,m[p]=Math.max(m[p]??w,w),o!==null)){let N=w*o;d[p][N<5?0:N<10?1:N<20?2:3]+=M}}}h=A}let L=C?c.indexOf(Math.max(...c)):null;return{bins:c,speedBins:d,speedTotals:f,speedMaxima:m,wind:C,calm:S,covered:C+S,dominant:L,start:t,end:n}}function ks(e){let t=sn(e,Yr),n=F("div","swr-card"),i=F("div","swr-toolbar"),r=F("div","swr-tabs");O(r,"role","group"),i.append(r);let a=F("div","swr-chart"),o=F("svg","swr-svg",!0);O(o,"viewBox","0 0 320 320"),O(o,"role","group");for(let k of[39,79,118]){let z=F("circle","swr-grid",!0);O(z,"cx",160),O(z,"cy",160),O(z,"r",k),o.append(z)}let s=F("path","swr-grid",!0);O(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(k,z)=>{let E=F("path","swr-band swr-band-"+z,!0);return O(E,"aria-hidden",!0),o.append(E),E})),u=Array.from({length:16},()=>{let k=F("path","swr-sector",!0);return O(k,"role","button"),o.append(k),k}),c=[[160,22],[298,160],[160,298],[22,160]].map(([k,z])=>{let E=F("text","swr-cardinal",!0);return O(E,"x",k),O(E,"y",z),o.append(E),E}),d=F("div","swr-tooltip");O(d,"role","status"),d.hidden=!0,a.append(o,d);let f=F("div","swr-legend");O(f,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((k,z)=>{let E=F("div","swr-legend-item"),j=F("span","swr-swatch swr-band-"+z),D=F("span");return O(j,"aria-hidden",!0),G(D,k),E.append(j,D),f.append(E),D}),g=F("div","swr-legend-unit");G(g,"km/h"),f.append(g);let b=F("div","swr-status");O(b,"role","status");let h=F("div","swr-footer"),x=F("div"),w=F("div","swr-frequency"),S=F("div","swr-calm"),C=F("div","swr-label"),L=F("div","swr-value");x.append(C,L);let A=F("div","swr-label"),M=F("div","swr-value");w.append(A,M);let p=F("div","swr-label"),N=F("div","swr-value");S.append(p,N),h.append(x,w,S),n.append(i,a,f,b,h),t.append(n);let y={host:t,canvas:n,toolbar:i,tabs:r,chart:a,svg:o,sectors:u,bands:l,cardinals:c,tooltip:d,legend:f,legendLabels:m,status:b,footer:h,dominantLabel:C,dominantValue:L,frequencyLabel:A,frequencyValue:M,calm:S,calmLabel:p,calmValue:N,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};y.clearTimer=()=>{clearTimeout(y.timer),y.timer=null},y.active=()=>!y.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let T=y.active();return y.resize=new ResizeObserver(()=>{let k=y.active();T!==k&&(T=k,k?y.load():y.clearTimer())}),y.resize.observe(t),y.schedule=()=>{if(y.clearTimer(),y.active()&&y.directionEntity&&typeof y.hass.callWS=="function"){let k=y.cache.get(y.period),z=y.retryAt||(k?.loadedAt||Date.now())+y.refresh*1e3,E=y.inFlight?y.refresh*1e3:Math.max(1e3,z-Date.now());y.timer=setTimeout(()=>{y.active()&&y.load()},E)}},y.dispose=()=>{y.disposed=!0,y.generation++,y.clearTimer(),y.cache.clear(),y.resize.disconnect(),y.connection?.removeEventListener?.("ready",y.retryHistory),document.removeEventListener("visibilitychange",y.visibility),t.remove()},y.retryHistory=()=>{y.phase!=="error"||y.disposed||(y.retryAt=0,y.load())},y.visibility=()=>{document.hidden?y.clearTimer():y.active()&&y.load()},document.addEventListener("visibilitychange",y.visibility),n.addEventListener("click",k=>{k.stopPropagation()}),a.addEventListener("click",k=>{u.includes(k.target)||(y.selected=null,y.hovered=null,y.render())}),u.forEach((k,z)=>{let E=()=>{y.hovered=null,y.selected=y.selected===z?null:z,y.render()};k.addEventListener("pointerenter",j=>{j.pointerType!=="touch"&&(y.hovered=z,y.render())}),k.addEventListener("pointerleave",()=>{y.hovered=null,y.render()}),k.addEventListener("click",j=>{j.stopPropagation(),E()}),k.addEventListener("keydown",j=>{j.key==="Enter"||j.key===" "?(j.preventDefault(),j.stopPropagation(),E()):j.key==="Escape"&&(y.selected=null,y.hovered=null,y.render())})}),y.load=async()=>{if(y.clearTimer(),!y.active())return;if(!y.directionEntity||typeof y.hass.callWS!="function"){y.phase="configuration",y.render();return}let k=y.period,z=y.cache.get(k);if(z&&Date.now()-z.loadedAt<y.refresh*1e3){y.phase="ready",y.render(),y.schedule();return}if(y.retryAt>Date.now()){y.render(),y.schedule();return}if(y.inFlight){y.schedule();return}let E=++y.generation,j=Date.now(),D=j-k*36e5;y.inFlight=!0,y.phase=z?"ready":"loading",y.render();try{let X=await y.hass.callWS({type:"history/history_during_period",start_time:new Date(D).toISOString(),end_time:new Date(j).toISOString(),entity_ids:[...new Set([y.directionEntity,y.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(y.disposed||E!==y.generation)return;y.cache.set(k,{data:_s(X,D,j,y),loadedAt:Date.now()}),y.retryAt=0,y.phase="ready"}catch{if(y.disposed||E!==y.generation)return;y.phase="error",y.retryAt=Date.now()+y.refresh*1e3}finally{!y.disposed&&E===y.generation&&(y.inFlight=!1,y.render(),y.schedule())}},y.format=k=>y.number.format(k),y.duration=(k,z=!1)=>{let E=Math.round(k/6e4);return E<60?y.format(E)+" min":y.format(Math.floor(E/60))+" h"+(E%60?" "+(z?y.format(E%60).padStart(2,y.format(0)):y.format(E%60)+" min"):"")},y.sectorPath=(k,z,E=6)=>{let j=(Z,K)=>{let J=(K-90)*Math.PI/180;return[160+Z*Math.cos(J),160+Z*Math.sin(J)].map(re=>re.toFixed(2)).join(" ")},D=k*22.5-9.5,X=k*22.5+9.5;return"M "+j(E,D)+" L "+j(z,D)+" A "+z.toFixed(2)+" "+z.toFixed(2)+" 0 0 1 "+j(z,X)+" L "+j(E,X)+" A "+E.toFixed(2)+" "+E.toFixed(2)+" 0 0 0 "+j(E,D)+" Z"},y.render=()=>{if(y.disposed)return;let k=[y.phase,y.period,y.cache.get(y.period)?.loadedAt,y.selected,y.hovered,y.formatKey,y.inFlight,y.showPeriodButtons].join("|");if(y.renderKey===k)return;y.renderKey=k,i.hidden=!y.showPeriodButtons,G(C,y.labels.dominant),G(A,y.labels.frequency),G(p,y.labels.calmShort),S.hidden=!y.speedEntity,O(h,"data-has-calm",!!y.speedEntity),O(r,"aria-label",y.labels.period),O(o,"aria-label",y.labels.rose),[1,24,168].forEach((Z,K)=>{let J=y.tabNodes[K];J||(J=F("button","swr-tab"),J.type="button",r.append(J),y.tabNodes[K]=J,J.addEventListener("click",re=>{re.stopPropagation(),y.period!==Z&&(y.period=Z,y.selected=null,y.hovered=null,y.generation++,y.inFlight=!1,y.retryAt=0,y.load())})),G(J,y.labels.tabs[K]),O(J,"aria-pressed",y.period===Z)}),c.forEach((Z,K)=>G(Z,y.labels.cardinals[K]));let z=y.cache.get(y.period),E=z?.data,j=y.phase==="ready"&&E?.wind>0;a.hidden=!j,b.hidden=j,d.hidden=!0;let D=j&&y.speedEntity&&y.speedFactor!==null;if(f.hidden=!D,O(o,"data-speed-bands",!!D),O(f,"aria-label",y.labels.speedBands),O(n,"aria-busy",!!y.inFlight),G(b,y.phase==="ready"?E?.calm>0?y.labels.calm:y.labels.empty:y.labels[y.phase]||y.labels.loading),G(L,j?y.labels.directions[E.dominant]:y.phase==="ready"&&E?.calm>0?y.labels.calmShort:"—"),G(M,j?y.format(E.bins[E.dominant]/E.wind*100)+" %":"—"),G(N,y.speedEntity&&y.phase==="ready"&&E?.covered>0?y.duration(E.calm,!0):"—"),O(h,"title",E&&y.phase==="ready"?y.labels.coverage+" "+y.duration(E.covered)+" / "+y.duration(E.end-E.start)+(y.speedEntity?" · "+y.labels.calmShort+" "+(E.covered>0?y.duration(E.calm):"—"):""):""),O(h,"aria-description",h.getAttribute("title")),!j)return;let X=y.formatKey+"|"+y.speedUnit+"|"+!!D;if(y.chartData!==E||y.chartKey!==X){y.chartData=E,y.chartKey=X;let Z=Math.max(...E.bins);y.sectorDetails=u.map((K,J)=>{let re=E.bins[J],Se=re/E.wind*100,ne=y.labels.directions[J]+" · "+y.format(Se)+" %",oe=y.speedEntity&&re?`
`+y.labels.mean+" : "+y.format(E.speedTotals[J]/re)+(y.speedUnit?" "+y.speedUnit:"")+`
`+y.labels.maximum+" : "+y.format(E.speedMaxima[J])+(y.speedUnit?" "+y.speedUnit:""):"",se=ne+" · "+y.duration(re)+oe,te=0,me=Fe=>Math.sqrt(36+13888*Fe/Z);return l[J].forEach((Fe,P)=>{let R=D?E.speedBins[J][P]:0;O(Fe,"d",R?y.sectorPath(J,me(te+R),me(te)):""),te+=R}),O(K,"d",re?y.sectorPath(J,Math.sqrt(36+13888*re/Z)):""),O(K,"tabindex",re?0:-1),O(K,"aria-hidden",!re),O(K,"aria-label",se),oe?ne+`
`+y.labels.duration+" : "+y.duration(re)+oe:se})}u.forEach((Z,K)=>{O(Z,"aria-pressed",y.selected===K),(y.hovered??y.selected)===K&&E.bins[K]&&(G(d,y.sectorDetails[K]),d.hidden=!1)})},y}function ea(e){un.get(e)?.dispose(),un.delete(e)}function ta(e,t,n){let i=un.get(e);i||(i=ks(e),un.set(e,i)),i.hass=n;let r=t,a=r.direction_entity||t.entity,o=r.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,u=W(r.direction_offset)??0,c=Math.max(0,W(r.calm_threshold)??0),d=Math.max(60,W(r.refresh_interval)??300),f=[1,24,168].includes(Number(r.hours))?Number(r.hours):24,m=r.show_period_buttons!==!1,g=[a,o,s,u,c].join("|"),b=i.connection!==n.connection;b&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==g||b)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=g,i.connection=n.connection,i.loadKey=null),i.directionEntity=a,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.offset=u,i.calmThreshold=c,i.refresh=d,(!i.period||i.defaultPeriod!==f||!m&&i.period!==f)&&(i.period=f,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=f,i.showPeriodButtons=m;let h=zt(n),x=h.toLowerCase().startsWith("fr"),w=n.locale?.number_format,S=h+"|"+w;i.formatKey!==S&&(i.number=cn(n,{maximumFractionDigits:1}),i.formatKey=S),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"});let C=r.color;if(i.colorInput!==C){i.colorInput=C;let A=U(C,null);A?i.canvas.style.setProperty("--swr-accent",A):i.canvas.style.removeProperty("--swr-accent")}let L=g+"|"+f+"|"+d;i.active()?i.loadKey!==L||!i.timer&&!i.inFlight?(i.loadKey=L,i.load()):i.render():i.clearTimer(),ln(i,n,t)}var As={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},Mt=new Map,Lt=(e,t,n)=>Math.min(n,Math.max(t,e));function Nt(e,t,n){let i=Math.floor(Lt(W(n)??0,0,6)),r=e.locale?.number_format,a=r==="system"?void 0:As[r]??e.locale?.language??e.language,o=JSON.stringify([a,r,i]);return Mt.has(o)||(Mt.size>=48&&Mt.clear(),Mt.set(o,new Intl.NumberFormat(a,{useGrouping:r!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),Mt.get(o).format(Object.is(t,-0)?0:t)}var na=`:host {display:block; min-width:0}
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
`,ia=`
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
`;var pn=[1,2,3,4,5,6];function ee(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Tt(e,t){e.textContent!==t&&(e.textContent=t)}function de(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&ee(i,"class",t),i}function ra(e){let t=de("style");t.textContent=na;let n=de("ha-card"),i=de("div","sf-canvas");ee(i,"role","group");let r=de("svg","sf-wires",!0);ee(r,"aria-hidden",!0),i.append(r),n.append(i),e.replaceChildren(t,n);let a={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o=d=>{d.key==="Tab"&&ee(i,"data-sf-keyboard","")},s=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",o,!0),document.addEventListener("pointerdown",s,!0),a.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let l=typeof IntersectionObserver!="function",u=d=>{let f=(d.animation?.currentTime??0)%1e3/1e3;return d.motionDirection<0?1-f:f},c=(d,f)=>{d.animation.currentTime=Math.min((d.motionDirection<0?1-f:f)*1e3,999.9999)};a.updateMotion=d=>{if(!d.direction||d.hidden||!d.length||!d.speed){d.particles.forEach(x=>{ee(x.flow,"display","none"),a.motionPreference?.matches?(x.animation?.cancel(),x.animation=null):x.animation&&x.animation.playState!=="paused"&&x.animation.pause()});return}if(!a.motionPreference?.matches&&(!l||document.hidden)){for(let{animation:x}of d.particles)x&&x.playState!=="paused"&&x.pause();return}let f=Math.min(d.demand,Math.max(1,Math.floor(d.length/14))),m=d.count!==f||d.spacedLength!==d.length,g=d.particles[0]?.animation?u(d.particles[0]):0;for(;d.particles.length<f;){let x=de("g","sf-flow",!0),w=de("path","sf-arrow",!0);ee(w,"d","M-3 -3 L0 0 L-3 3"),x.appendChild(w),x.style.setProperty("offset-path",d.motion),d.group.appendChild(x),d.particles.push({flow:x})}let b=d.direction<0?"reverse":"normal",h=d.speed/d.length;d.particles.forEach((x,w)=>{if(ee(x.flow,"display",w<f?"inline":"none"),a.motionPreference?.matches){x.animation?.cancel(),x.animation=null;let C=(w+.5)/f*100+"%";x.flow.style.getPropertyValue("offset-distance")!==C&&x.flow.style.setProperty("offset-distance",C);return}if(w>=f){x.animation&&x.animation.playState!=="paused"&&x.animation.pause();return}x.flow.style.getPropertyValue("offset-distance")!=="0%"&&x.flow.style.setProperty("offset-distance","0%");let S=m||!x.animation?(g+w/f)%1:u(x);x.animation?(x.motionDirection!==d.direction||m)&&(x.motionDirection!==d.direction&&x.animation.effect.updateTiming({direction:b}),x.motionDirection=d.direction,c(x,S)):(x.animation=x.flow.animate([{offsetDistance:"0%"},{offsetDistance:"100%"}],{duration:1e3,iterations:1/0,easing:"linear",direction:b}),x.motionDirection=d.direction,x.rate=null,c(x,S)),x.rate!==h&&(x.animation.updatePlaybackRate(h),x.rate=h),x.animation.playState==="paused"&&x.animation.play()}),d.count=f,d.spacedLength=d.length},a.motionChanged=()=>Object.values(a.edges).forEach(a.updateMotion),a.motionPreference?.addEventListener("change",a.motionChanged),a.fitValues=d=>{typeof requestAnimationFrame=="function"&&((d===void 0?pn:[d]).forEach(f=>a.fitTargets.add(f)),a.fitFrame===void 0&&(a.fitFrame=requestAnimationFrame(()=>{delete a.fitFrame;let f=[...a.fitTargets].filter(b=>!a.nodes[b].el.hidden),m=f.map(b=>a.nodes[b]);a.fitTargets.clear(),m.forEach(b=>{b.number.style.fontSize=""});let g=m.map(b=>{let h=b.number.getBoundingClientRect().width,x=b.value.parentElement.getBoundingClientRect().width-b.unit.getBoundingClientRect().width-2;return h>x&&x>0?parseFloat(getComputedStyle(b.value).fontSize)*x/h:null});m.forEach((b,h)=>{g[h]!==null&&(b.number.style.fontSize=g[h]+"px")}),a.updateLeftConnections(f)})))},a.updateLeftConnections=(d=[1,2,3])=>{if(!a.center)return;let f=d.filter(x=>[1,2,3].includes(x)&&!a.edges[x].hidden&&(x===2||i.classList.contains("sf-narrow")));if(!f.length)return;let{x:m,y:g}=a.center,b=i.getBoundingClientRect().left;f.map(x=>{let w=a.nodes[x],S=x===2?g:a.center[x],C=(w.unit.textContent?w.unit:w.number).getBoundingClientRect().right,L=Math.min(m-10,C-b+12);return[x,x===2?[[L,g],[m,g]]:[[L,S],[m,S],[m,g]]]}).forEach(([x,w])=>a.route(x,w))},a.draw=()=>{let d=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",d);let f=i.getBoundingClientRect();if(!f.width||!f.height)return;let m=f.width-(d?8:0);i.classList.toggle("sf-narrow",m<460),i.classList.toggle("sf-small",m<352);let g=A=>{let M=a.nodes[A].el.getBoundingClientRect();return{left:M.left-f.left,right:M.right-f.left,top:M.top-f.top,bottom:M.bottom-f.top,cx:(M.left+M.right)/2-f.left,cy:(M.top+M.bottom)/2-f.top}},b=g(1),h=g(3),x=g(5),w=f.width/2,S=f.height*a.middlePosition/100;a.center={x:w,y:S,1:b.cy,3:h.cy},ee(r,"viewBox","0 0 "+f.width+" "+f.height);let C=a.route=(A,M)=>{let p=a.edges[A],N=M.map((E,j)=>(j?"L":"M")+E.join(" ")).join(" ");if(p.line.getAttribute("d")===N)return;let y=p.length&&p.points?.length===M.length&&p.points.slice(1).every((E,j)=>E[0]===M[j+1][0]&&E[1]===M[j+1][1]),T=p.particles[0],k=y&&T?.animation?(1-u(T))*p.length:null;ee(p.line,"d",N);let z='path("'+N+'")';p.motion=z,p.particles.forEach(E=>E.flow.style.setProperty("offset-path",z)),p.length=M.slice(1).reduce((E,j,D)=>E+Math.hypot(j[0]-M[D][0],j[1]-M[D][1]),0),p.points=M,p.start=M[0][0],k!==null&&p.length&&c(T,Math.max(0,Math.min(1,1-k/p.length))),a.updateMotion(p)},L=i.classList.contains("sf-narrow");!a.edges[1].hidden&&!L&&C(1,[[w,b.bottom],[w,S]]),a.updateLeftConnections(),a.edges[5].hidden||C(5,[[w,S],[x.left,S]]),!a.edges[3].hidden&&!L&&C(3,[[w,h.top],[w,S]]);for(let A of[4,6]){if(a.edges[A].hidden)continue;let M=g(A);if(A===4){let p=a.nodes[A],N=Math.max(0,p.label.getBoundingClientRect().top-f.top-M.top),y=Math.max(p.number.getBoundingClientRect().bottom,p.unit.textContent.trim()?p.unit.getBoundingClientRect().bottom:-1/0,p.secondary.textContent.trim()?p.secondary.getBoundingClientRect().bottom:-1/0)-f.top,T=Math.max(0,M.bottom-y-N);C(A,[[M.cx,M.bottom-T],[M.cx,x.top-T]])}else C(A,[[M.cx,M.top],[M.cx,x.bottom]])}a.fitValues(),ee(a.junction,"cx",w),ee(a.junction,"cy",S)};for(let d of pn){let f=de("div","sf-node sf-slot-"+d),m=de("span","sf-icon"),g=de("ha-icon");g.setAttribute("aria-hidden","true"),m.appendChild(g),m.appendChild(de("ha-ripple"));let b=de("span","sf-content"),h=de("span","sf-label"),x=de("span","sf-value"),w=de("span"),S=de("span","sf-unit");x.append(w,S);let C=de("span","sf-secondary");for(let M of[f,x,C])M.dataset.pinIndex=String(d);b.append(h,x,C),f.append(m,b),i.appendChild(f),a.nodes[d]={el:f,icon:g,label:h,value:x,number:w,unit:S,secondary:C,iconBox:m};let L=de("path","sf-line",!0),A=de("g","sf-edge",!0);A.appendChild(L),r.appendChild(A),a.edges[d]={group:A,line:L,particles:[]}}return a.junction=de("circle","sf-junction",!0),ee(a.junction,"r",3),r.appendChild(a.junction),typeof ResizeObserver=="function"&&(a.observer=new ResizeObserver(a.draw),a.observer.observe(i)),typeof IntersectionObserver=="function"&&(a.visibilityObserver=new IntersectionObserver(d=>{let{intersectionRect:f}=d.at(-1),m=f.width>0&&f.height>0;l!==m&&(l=m,a.motionChanged())},{threshold:Number.EPSILON}),a.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",a.motionChanged),a.dispose=()=>{a.observer?.disconnect(),a.visibilityObserver?.disconnect(),a.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",a.motionChanged),a.fitFrame!==void 0&&cancelAnimationFrame(a.fitFrame),a.motionPreference?.removeEventListener("change",a.motionChanged),document.removeEventListener("keydown",o,!0),document.removeEventListener("pointerdown",s,!0),Object.values(a.edges).forEach(d=>d.particles.forEach(f=>f.animation?.cancel()))},a}var mn=new WeakMap,Ss=["imports","solar","discharges","exports","charges"],Cs=["#4F91C5","#D29A36","#246B50"],Es=/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/;function zs(e){let t={};for(let i of Ss){let r=e[i]??[];if(!Array.isArray(r)||r.some(a=>typeof a!="string"||a.length>200||!Es.test(a)))return null;t[i]=[...new Set(r)]}let n=Object.values(t).flat();return!n.length||n.length>16||new Set(n).size!==n.length?null:{groups:t,ids:n}}function Ms(e,t){if(!e||!t||e.ids.some(c=>!Number.isFinite(t.get(c))||t.get(c)<0))return null;let n=c=>e.groups[c].reduce((d,f)=>d+t.get(f),0),i=n("imports"),r=n("discharges"),a=i+n("solar")+r-n("exports")-n("charges");if(!(a>0)||!Number.isFinite(a))return null;let o=Math.min(i,a),s=Math.max(0,a-o),l=Math.min(r,s),u=Math.max(0,s-l);return{total:a,values:[o,u,l],selfSufficiency:100*s/a}}function Ls(e){let t=_("style");t.textContent=ia;let n=_("ha-card"),i=_("div","seb-bar"),r=_("div","seb-tooltip"),a=_("span","seb-empty");i.setAttribute("role","group"),r.setAttribute("role","tooltip"),r.id="seb-tooltip",a.textContent="—";let o=_("span","seb-alert");n.append(i,r,a,o),e.replaceChildren(t,n);let s={card:n,bar:i,tooltip:r,empty:a,alert:o,buttons:[],active:null,timer:null},l=()=>{r.hidden=!0,s.active=null};s.show=d=>{let f=s.buttons[d];if(!s.balance||f.hidden)return l();s.active=d,r.textContent=f.getAttribute("aria-label"),r.hidden=!1};for(let d=0;d<3;d++){let f=_("button","seb-segment"),m=_("span","seb-label");f.setAttribute("aria-describedby",r.id),f.append(m),i.append(f),f.addEventListener("pointerenter",g=>{g.pointerType!=="touch"&&s.show(d)}),f.addEventListener("pointerleave",g=>{g.pointerType!=="touch"&&e.activeElement!==f&&l()}),f.addEventListener("focus",()=>s.show(d)),f.addEventListener("blur",l),f.addEventListener("click",g=>{g.stopPropagation(),s.show(d)}),s.buttons.push(f)}let u=d=>{d.composedPath().includes(n)||l()},c=()=>{clearTimeout(s.timer),document.hidden||fn(s)};return document.addEventListener("pointerdown",u),document.addEventListener("visibilitychange",c),n.addEventListener("keydown",d=>{d.key==="Escape"&&l()}),s.dispose=()=>{s.disposed=!0,clearTimeout(s.timer),document.removeEventListener("pointerdown",u),document.removeEventListener("visibilitychange",c)},l(),s}function aa(e){let{hass:t,config:n,balance:i}=e,r=(t.locale?.language||t.language||"").startsWith("fr"),a=r?["Réseau","Solaire","Batterie"]:["Grid","Solar","Battery"];if(e.bar.setAttribute("aria-label",n.name||(r?"Répartition de la consommation maison":"House energy balance")),e.empty.hidden=!!i,e.bar.hidden=!i,!i){e.tooltip.hidden=!0,e.active=null;return}for(let[o,s]of i.values.entries()){let l=Nt(t,100*s/i.total,1)+" %",u=n.segments?.[o]||{},c=e.buttons[o];c.hidden=s<=0,c.style.flexGrow=String(100*s/i.total),c.style.setProperty("--seb-color",u.color||Cs[o]),c.setAttribute("aria-label",(u.name||a[o])+" · "+Nt(t,s,1)+" "+(n.unit||"kWh")+" · "+l),c.firstElementChild.textContent=l}e.active!==null&&e.show(e.active)}function fn(e){clearTimeout(e.timer);let{hass:t,sources:n,config:i}=e,r=i.time_zone||t.config?.time_zone||"UTC",a=Date.now(),o;try{o=Ce(a,r)}catch{o=null}let s=JSON.stringify([n?.groups,r,o,t.user?.id]),l=t.connection||t;if((e.key!==s||e.connection!==l)&&Object.assign(e,{key:s,connection:l,request:null,balance:null}),aa(e),!n||o===null||document.hidden||typeof t.callWS!="function")return;let u=Zt(t,n.ids,r,a);e.request!==u&&(e.request=u,u.then(c=>{if(!(e.disposed||e.request!==u||e.key!==s)){if(Ce(Date.now(),r)!==o)return fn(e);e.balance=Ms(n,c),aa(e)}})),e.timer=setTimeout(()=>fn(e),6e4-a%6e4+10)}function fi(e,t,n){let i=mn.get(e);(!i||i.card.parentNode!==e)&&(hi(e),i=Ls(e),mn.set(e,i)),i.config=t,i.hass=n,i.sources=zs(t);let r=[...new Set([t.entity,...i.sources?.ids??[],...Object.keys(t.alert_manager?.entities||{})].filter(Boolean))],a=ce(n,t,r);i.alert.replaceChildren(...a?[a]:[]),be(i.card,n,t,r),fn(i)}function hi(e){mn.get(e)?.dispose(),mn.delete(e)}var hn=new WeakMap,la=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function Ns(e,t){if(typeof e!="string")return;if(la.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function oa(e,t,n,i,r){let a=n[i],o=Ns(a,r),s=o&&e.states?.[o],l=typeof a=="string"&&la.test(a.trim()),u=t[i+"_unit"],c,d="";if(l){let f=W(s?.state),m=f===null?null:W(f*(W(t[i+"_scale"])??1));if(m!==null){let g=t[i+"_precision"]??e.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision;c=Nt(e,m,g),d=String(u??s.attributes?.unit_of_measurement??"")}else{let g=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),b=(e.locale?.language||e.language||"").startsWith("fr");c=g?i==="primary"?"—":b?"Indisponible":"Unavailable":s.state}}else{let f=t[i];c=String((f&&typeof f=="object"?f.text:f)??"").trim(),c?d=String(u??""):i==="primary"&&(c="—")}return{entity:o,state:s,direct:l,value:c,unit:d}}function Ts(e,t,n,i,r){let a=t.flow_entity?e.states?.[t.flow_entity]:i.direct?i.state:void 0,o=W(a?.state),s=W(t.flow_scale)??(t.flow_entity?1:W(t.primary_scale)??1),l=o===null?null:W(o*s*(t.invert_flow===!0?-1:1)),u=String(t.flow_unit??(t.flow_entity?a?.attributes?.unit_of_measurement:t.primary_unit??i.state?.attributes?.unit_of_measurement)??"").trim(),c=Math.max(0,W(t.deadband??n.deadband)??0),d=t.animate===!1||l===null||Math.abs(l)<=c?0:Math.sign(l),f=(w,S)=>W(t.animation?.[w])??W(n.animation?.[w])??S,m=Lt(Math.floor(f("max_arrows",5)),1,12),g=Math.max(1,f("reference",1e4)),b=u==="kW"?1e3:u==="MW"?1e6:1,h=1+(m-1)*Math.min(1,Math.abs(l??0)*b/g),x=r===void 0||Math.abs(h-r)>.6?Math.round(h):r;return{direction:d,demand:Lt(x,1,m),speed:Math.max(1,f("speed",24))}}function gi(e,t,n,i,r,a){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:r[a+"tap_action"]??o,hold_action:r[a+"hold_action"]??o,double_tap_action:r[a+"double_tap_action"]??{action:"none"}};Q(e,t,n,i,s);let l=Object.values(s).some(u=>(u?.action??u)!=="none");return ee(e,"aria-disabled",!l),ee(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function sa(e,t,n,i){let r=n.alert_manager?.show_badge===!1?null:Ot(t,n,i),a=r?JSON.stringify([r.id,r.state,r.icon,r.color,r.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==a&&(e.badgeKey=a,e.badge?.remove(),e.badge=r&&ce(t,n,i),e.badge&&e.iconBox.append(e.badge))}function ca(e,t,n,i=t){let r=hn.get(e);(!r||r.host.parentNode!==e)&&(gn(e),r=ra(e),hn.set(e,r));let a=r.hass,o=r.config===t&&r.original===i&&a&&a.language===n.language&&a.locale===n.locale&&a.entities===n.entities&&a.user===n.user&&a.connection===n.connection;r.config=t,r.original=i,r.hass=n;let s=t.slots||{},l=b=>!!(s[b]&&s[b].enabled!==!1),u=(n.locale?.language||n.language||"").startsWith("fr"),c=l(1)||l(4),d=l(3)||l(6),f=c===d?50:c?75:25,m=Lt(W(t.height)??310,280,600),g=!r.drawn||f!==r.middlePosition||m!==r.height;r.middlePosition=f,r.height=m,r.host.style.setProperty("--sf-full-height",m+"px"),ee(r.host,"data-sf-rows",1+Number(c)+Number(d)),r.canvas.style.setProperty("--sf-middle-position",f+"%"),ee(r.canvas,"aria-label",t.name||(u?"Flux":"Flows"));for(let b of pn){let h=r.nodes[b],x=r.edges[b],w=s[b]||{},S=i.slots?.[b]||w,C=!l(b),L=C||[4,6].includes(b)&&!l(5);if((h.el.hidden!==C||x.hidden!==L)&&(g=!0),h.el.hidden=C,x.hidden=L,ee(x.group,"display",L?"none":"inline"),C){x.wasHidden=!0,r.updateMotion(x);continue}if(o&&h.sourceIds&&h.sourceIds.every((D,X)=>n.states?.[D]===h.sourceStates[X])){sa(h,n,t,h.sourceIds);continue}let A=oa(n,w,S,"primary",t.entity),M=oa(n,w,S,"secondary",t.entity),p=M.value+(M.unit?" "+M.unit:""),N=String(w.name??A.state?.attributes?.friendly_name??(u?"Emplacement ":"Slot ")+b),y=U(w.color,"var(--secondary-text-color, #676767)"),T=w.icon||A.state?.attributes?.icon||"mdi:flash",k=Ts(n,w,t,A,x.demand),z=x.wasHidden!==L||x.direction!==k.direction||x.speed!==k.speed||x.demand!==k.demand;Object.assign(x,k,{wasHidden:L}),h.el.style.getPropertyValue("--sf-color")!==y&&(h.el.style.setProperty("--sf-color",y),x.group.style.setProperty("--sf-color",y)),(h.number.textContent!==A.value||h.unit.textContent!==(A.unit?" "+A.unit:""))&&r.fitValues(b),b===4&&h.secondary.textContent!==p&&(g=!0),Tt(h.label,N),Tt(h.number,A.value),Tt(h.unit,A.unit?" "+A.unit:""),Tt(h.secondary,p),ee(h.secondary,"title",p),ee(h.icon,"icon",T),ee(x.group,"data-direction",k.direction),z&&r.updateMotion(x);let E=[...new Set([A.entity,M.entity,w.flow_entity].filter(Boolean))];h.sourceIds=E,h.sourceStates=E.map(D=>n.states?.[D]),sa(h,n,t,E),ee(h.el,"aria-label",[N,A.value+(A.unit?" "+A.unit:""),p].filter(Boolean).join(" · ")),ee(h.value,"aria-label",(u?"Ouvrir les détails":"Show details")+" · "+N),gi(h.el,n,e.host,A.entity,w,""),gi(h.value,n,e.host,A.entity,w,"primary_");let j=gi(h.secondary,n,e.host,M.entity,w,"secondary_");h.secondary.classList.toggle("sf-detail",!!p&&j),p||ee(h.secondary,"tabindex",-1)}be(r.host,n,t,le(i)),ee(r.junction,"display",[1,2,3,5].some(l)?"inline":"none"),g&&r.draw(),r.drawn=!0}function gn(e){hn.get(e)?.dispose(),hn.delete(e),hi(e)}var mt=new WeakMap,bn=e=>["true","yes","on","1"].includes(String(e).trim().toLowerCase()),bi={action:"more-info"},da=Dt+`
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
.grid{display:grid;gap:6px;min-width:0}
.grid.lights{grid-template-columns:repeat(4,minmax(0,1fr))}
.grid.scenes{grid-template-columns:repeat(2,minmax(0,1fr))}
@container(max-width:320px){.grid.lights{grid-template-columns:repeat(3,minmax(0,1fr))}}
.grid .hue-tile{border:1px solid var(--divider-color)}
`;function Ps(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function xn(e){let t=mt.get(e);t&&(mt.delete(e),t.delegated&&$t(e))}function js(e,t){let n=mt.get(e);if(n&&n.kind===t)return n;xn(e);let i=_("style");i.textContent=da;let r=_("ha-card","equipment "+t);return e.replaceChildren(i,r),n={kind:t,card:r,root:e},mt.set(e,n),n}function Is(e,t,n){let i=[...new Set([...le(t),...[...Array.isArray(t.lights)?t.lights:[],...Array.isArray(t.scenes)?t.scenes:[]].map(a=>yi(a).entity)].filter(Boolean))];e.badge??=_("span","badge-slot",e.card);let r=ce(n,t,i);e.badge.replaceChildren(...r?[r]:[]),be(e.card,n,t,i)}function Fs(e,t,n){let i=mt.get(e);if(i?.kind!=="animation"&&(xn(e),i={kind:"animation",delegated:!0,root:e},mt.set(e,i)),i.raw!==t){i.raw=t;let r=t.sub_buttons??t.sub_button,o=(Array.isArray(r)?r:[...r?.main??[],...r?.bottom??[]]).flatMap(s=>s?.buttons??[s]).map(yi);!o.length&&t.entity?.startsWith("switch.")&&o.push({entity:t.entity,type:"switch"}),i.animations=o.map(s=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(s.css_class)?s.css_class:null),o.forEach((s,l)=>{i.animations[l]&&(o[l]={...s,type:"switch",tap_action:s.tap_action??{action:"none"}})}),i.compact={...t,controls:"none",sub_buttons:o}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=pa(n,t)),Ht(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=_("style","",e),i.style.textContent=da),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((r,a)=>{if(!r)return;let o=e.querySelector('[data-pin-index="'+(a+1)+'"]');o&&(o.setAttribute("aria-checked",String(r==="hue-animation-stop")),o.disabled=r==="hue-animation-disabled")})}function ua(e,t){let n=e.available==null?!0:bn(e.available),i=bn(e.selected);if(e.status!=null)try{let r=typeof e.status=="string"?JSON.parse(e.status):e.status;n=bn(r?.available),i=bn(r?.selected)}catch{n=i=!1}return{available:n&&!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||String(e.entity).startsWith("scene.")),selected:i}}function Os(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function Ws(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function pa(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return _e(e,n,i);let r=e.states?.[n],a=r?.attributes?.brightness;return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(r?.state)||!Number.isFinite(a)||a<=0?_e(e,n):e.formatEntityAttributeValue?.(r,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(a,255)/255)}function Bs(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function ma(e,t,n){let i=_("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let r=t==="light"?pe("mdi:lightbulb"):null;r&&i.append(r);let a=_("span","name",i),o=t==="light"?_("span","state",i):null;return{button:i,name:a,state:o,icon:r,mode:t}}function fa(e,t,n,i){let r=i.states?.[n.entity],{available:a,selected:o}=ua(n,r),s=n.name??r?.attributes?.friendly_name??n.entity??"";V(e.name,s),e.button.disabled=!a,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",Os(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:bi;else{e.state.hidden=n.show_state===!1,V(e.state,pa(i,n));let u=r?.attributes?.rgb_color;e.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb",e.icon.style.color=r?.state==="on"&&Array.isArray(u)&&u.length===3&&u.every(c=>Number.isFinite(c)&&c>=0&&c<=255)?"rgb("+u.join(",")+")":"",e.button.setAttribute("aria-pressed",String(r?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:bi}Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function ha(e,t){let n=_("div","brightness",e),i=_("button","preset-main",n),r=pe("mdi:lightbulb");_("span","icon",i).append(r);let a=_("span","name",i),o=_("output","",i),s=_("input","",n);s.type="range",s.min="0",s.max="100",s.step="1",s.dataset.pinIndex="1";let l={wrap:n,button:i,name:a,out:o,input:s,icon:r};return s.addEventListener("pointerdown",()=>{l.dragging=!0}),s.addEventListener("pointercancel",()=>{l.dragging=!1,yn(l,t,l.config,l.hass)}),s.addEventListener("input",()=>{s.style.setProperty("--brightness",s.value+"%"),V(o,s.value+" %")}),s.addEventListener("change",()=>{l.dragging=!1;let u=Bs(l.config.entity,s.value);!s.disabled&&u&&ye(l.hass,t,l.config.entity,u,s)===!1&&yn(l,t,l.config,l.hass)}),s.addEventListener("pointerup",()=>{l.dragging=!1}),s.addEventListener("blur",()=>{l.dragging=!1}),l}function yn(e,t,n,i){e.hass=i,e.config=n;let r=i.states?.[n.entity],a=Ws(r),{available:o}=ua(n,r),s=r?.attributes?.supported_color_modes;e.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(u=>u==="onoff"||u==="unknown"),e.wrap.style.setProperty("--accent",U(n.color)),e.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb";let l=n.name??r?.attributes?.friendly_name??n.entity??"";V(e.name,l),e.dragging||(e.input.value=String(a??0),e.input.style.setProperty("--brightness",e.input.value+"%"),V(e.out,a==null?"—":a+" %")),e.input.setAttribute("aria-label",Ps(i,"Luminosité","Brightness")+" · "+l),Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??bi})}function yi(e){return typeof e=="string"?{entity:e}:e??{}}function Rs(e,t,n){let i=e.root.host;e.group||(e.group=_("div","group",e.card),e.cells=new Map),t.entity?(e.brightness??=ha(e.group,i),e.group.prepend(e.brightness.wrap),yn(e.brightness,i,t,n)):e.brightness&&(e.brightness.wrap.remove(),e.brightness=void 0);let r=t.entity?1:0;for(let[a,o]of[["lights","light"],["scenes","scene"]]){let s=Array.isArray(t[a])?t[a].map(yi):[];e[a]||(e[a]=_("div","grid "+a,e.group));let l=e[a];l.hidden=!s.length,s.forEach((u,c)=>{let d=a+c,f=e.cells.get(d);f?f.button.dataset.pinIndex=String(++r):(f=ma(l,o,++r),e.cells.set(d,f)),f.button.hidden=!ve(n,u.visibility,u.entity),fa(f,i,u,n)});for(let[u,c]of e.cells)u.startsWith(a)&&Number(u.slice(a.length))>=s.length&&(c.button.remove(),e.cells.delete(u))}}function ga(e,t,n){let i=t.mode||"light";if(i==="animation"){Fs(e,t,n);return}let r=js(e,"hue-"+i),a=e.host;i==="brightness"?(r.control??=ha(r.card,a),yn(r.control,a,t,n)):i==="popup"?Rs(r,t,n):(r.tile??=ma(r.card,i==="scene"?"scene":"light"),fa(r.tile,a,t,n)),Is(r,t,n)}var ba=Symbol("signature-reaction-dispatched"),xi=Symbol("signature-reaction-is-current"),ya=e=>/\{[\{%#]/.test(e);function xa(e,t,n,i,r){let a=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),u=new Set,c=[],d=[],f=new Map,m=new Set,g=v=>{let I=Number(v);return Number.isFinite(I)&&I>0?Math.min(I,86400)*1e3:0},b=()=>a.location.pathname+a.location.search+a.location.hash,h=v=>v===!0||v===1||["true","on","yes","1"].includes(String(v).trim().toLowerCase()),x=v=>typeof v=="string"?v.trim()||null:Number.isFinite(v)?v:null,w=(v,I)=>!I||Object.entries(I).every(([H,q])=>q&&typeof q=="object"&&!Array.isArray(q)?w(v?.[H],q):JSON.stringify(v?.[H])===JSON.stringify(q)),S={capture:!0,passive:!0},C=!1,L,A=o.now(),M=!1,p,N,y=!1,T=v=>{let I=v.host,H=I.hass??v.hass,q=I._config??v.config;return I.isConnected&&!I.editMode&&!I.preview&&H?.connection===e&&H?.user?.id===t&&!!H?.user?.is_admin===v.admin&&q?.reactions===v.options},k=()=>{if(N&&T(N))return N;N=void 0;for(let v of u)if(T(v)){N=v;break}return N},z=()=>!C&&!M&&e.connected!==!1&&!!k(),E=(v,I)=>{v.warning!==I&&(v.warning=I,i.console.warn("Signature Reactions [règle "+v.number+"]: "+I))},j=v=>{if(v)try{Promise.resolve(v()).catch(()=>{})}catch{}},D=v=>{l(v.delayTimer),v.delayTimer=void 0,v.generation++;for(let I of[...m])I.entry===v&&I.cancel()},X=(v,I,H)=>{let q=f.get(v);q||(q={active:!0,callbacks:new Set([H])},f.set(v,q),Promise.resolve(e.subscribeMessage(ie=>{if(q.active&&!C)for(let fe of q.callbacks)fe(ie)},I)).then(ie=>{q.active?q.unsubscribe=ie:j(ie)}).catch(()=>{if(!(!q.active||C))for(let ie of c)ie.subscription===v&&E(ie,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),q.callbacks.add(H)},Z=v=>{v.defaultPrevented||v.detail?.[ba]?.()},K=(v,I,H)=>{let q=k();if(!z()||!q||!v?.action||v.action==="none"||v.action==="navigate"&&!se(v.navigation_path))return;let ie={action:"tap",config:{entity:q.config.entity,tap_action:v}},fe=b();ie[xi]=()=>z()&&T(q)&&b()===fe&&(!H||H()),I&&(ie[ba]=I),q.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:ie}))},J=v=>typeof v=="string"?ya(v):v&&typeof v=="object"&&Object.values(v).some(J),re=async(v,I,H,q)=>{if(!q)return I;let ie=!1,fe=v.data,Ne=async xe=>Array.isArray(xe)?Promise.all(xe.map(Ne)):xe&&typeof xe=="object"?Object.fromEntries(await Promise.all(Object.entries(xe).map(async([Ve,ue])=>[Ve,await Ne(ue)]))):typeof xe!="string"||!ya(xe)?xe:new Promise(Ve=>{let ue={active:!0,entry:v};m.add(ue);let ft=We=>{ue.active&&(ue.active=!1,l(ue.timer),m.delete(ue),j(ue.unsubscribe),Ve(We))};ue.cancel=()=>{ie=!0,ft(void 0)},ue.timer=s(ue.cancel,1e4),Promise.resolve(e.subscribeMessage(We=>{We?.error||!z()||H!==v.generation?ue.cancel():ft(We?.result)},{type:"render_template",template:xe,variables:{event:{data:fe},user_id:t},report_errors:!0})).then(We=>{ue.active?ue.unsubscribe=We:j(We)}).catch(ue.cancel)}),qe=await Ne(I);return ie?(z()&&H===v.generation&&E(v,"paramètre Jinja invalide ou indisponible ; action annulée."),null):qe},Se=()=>{p&&(l(p.timer),p=null)},ne=()=>{for(let v of d)p&&(l(v.idleTimer),v.idleTimer=void 0),!v.idleTimer&&!v.idleFired&&!p&&!C&&(v.idleTimer=s(()=>{if(v.idleTimer=void 0,o.now()<A+v.idleAfter){ne();return}z()&&(v.idleFired=!0,y=!0,me(v,{}))},Math.max(0,A+v.idleAfter-o.now())))},oe=()=>{let v=p;if(!(!v||!z())){if(Se(),!v.expected||b()===v.expected){let I=v.entry.generation;K(v.action,void 0,()=>v.entry.generation===I)}A=o.now(),ne()}},se=v=>{if(typeof v!="string"||!v||!/^(\/|\?|#)/.test(v)||v.startsWith("//"))return null;try{let I=new URL(v,a.location.href);return I.origin===a.location.origin?I.pathname+I.search+I.hash:null}catch{return null}},te=async v=>{if(!z())return;let{rule:I}=v,H=v.generation,q=await re(v,I.action,H,v.actionTemplate),ie=v.returnAfter||I.return_on_false,fe=ie&&(I.return_mode==="action"||!!I.return_action),Ne=fe?await re(v,I.return_action,H,v.returnTemplate):null;if(!z()||H!==v.generation||!q||fe&&!Ne)return;let qe=q.action==="navigate"?se(q.navigation_path):null;if(q.action==="navigate"&&!qe){E(v,"destination interne invalide.");return}let xe=ie?p?.entry===v?p.origin:b():void 0,Ve=v.returnAfter,ue=()=>H===v.generation;if(!ie){K(q,void 0,ue),A=o.now(),ne();return}let ft=!1;K(q,()=>{if(ft||!z()||H!==v.generation)return;if(ft=!0,!qe&&!fe){E(v,"le retour précédent nécessite une action de navigation.");return}let We=fe?Ne:{action:"navigate",navigation_path:xe,navigation_replace:!0};Se(),p={entry:v,origin:xe,expected:qe,action:We,deadline:Ve?o.now()+Ve:0},Ve&&(p.timer=s(oe,Ve)),A=o.now(),ne()},ue)},me=(v,I)=>{if(!z())return;D(v),v.data=I;let H=v.generation,q=v.delay;q?v.delayTimer=s(()=>{v.generation===H&&te(v)},q):te(v)},Fe=(v,I)=>{if(I?.error){D(v),v.seeded=!1,v.initial=!1,E(v,"template invalide ; aucune action exécutée.");return}let H=v.onChange?x(I?.result):h(I?.result),q=H!==null&&H!==!1,ie=v.value,fe=v.seeded,Ne=v.initial!==!1;v.initial=!1,(q||!v.onChange)&&(v.value=H),v.seeded=!0,z()&&(q&&(fe?H!==ie:Ne&&v.rule.fire_on_load===!0)&&me(v,{}),q||(D(v),v.rule.return_on_false&&p?.entry===v&&oe()))},P=()=>{z()&&p?.expected&&b()!==p.expected&&(Se(),A=o.now(),ne())},R=v=>{if(!(v.isTrusted===!1||!z())&&(A=o.now(),y)){y=!1;for(let I of d)I.idleFired=!1;ne()}},$=()=>{M=!0;for(let v of c)v.seeded=!1,v.initial=!1,D(v)},Y=()=>{M=!1;for(let v of c)v.seeded=!1;p?.deadline&&(l(p.timer),p.timer=s(oe,Math.max(0,p.deadline-o.now()))),A=o.now(),ne()},ae=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],ke={add(v){l(L),u.add(v),ze&&v.host.addEventListener("hass-action",Z),p?.deadline&&p.deadline<=o.now()&&(l(p.timer),p.timer=s(oe,0)),p||ne()},remove(v,I){u.delete(v),ze&&v.host.removeEventListener("hass-action",Z),N===v&&(N=void 0),u.size||(l(L),I?ke.dispose():L=s(()=>ke.dispose(),2e4))},dispose(){if(!C){C=!0,l(L),Se();for(let v of c)D(v),l(v.idleTimer);for(let v of f.values())v.active=!1,j(v.unsubscribe);for(let v of[...m])v.cancel();if(d.length)for(let v of ae)a.removeEventListener(v,R,S);ze&&(a.removeEventListener("location-changed",P),a.removeEventListener("popstate",P),a.removeEventListener("hashchange",P)),e.removeEventListener?.("disconnected",$),e.removeEventListener?.("ready",Y);for(let v of u)v.host.removeEventListener("hass-action",Z);u.clear(),N=void 0,r()}}};for(let v of n){let I=v.trigger==="idle"?g(v.seconds):0,H={rule:v,number:c.length+1,generation:0,seeded:!1,onChange:v.on_change===!0,delay:g(v.delay),returnAfter:g(v.return_after),idleAfter:I,actionTemplate:J(v.action),returnTemplate:J(v.return_action)};c.push(H),v.trigger==="idle"&&d.push(H)}let ze=c.some(v=>v.returnAfter||v.rule.return_on_false),Oe=!1;if(ke.start=v=>{if(!(C||Oe)){if(v.hass.user?.id!==t){ke.dispose();return}Oe=!0;for(let I of c)if(I.rule.trigger!=="idle"){if(I.rule.trigger==="template"){if(typeof I.rule.template!="string"||!I.rule.template.trim())continue;I.subscription="template:"+I.rule.template,X(I.subscription,{type:"render_template",template:I.rule.template,variables:{user_id:t},report_errors:!0},H=>Fe(I,H));continue}v.hass.user?.is_admin&&(I.subscription="event:"+I.rule.event_type,X(I.subscription,{type:"subscribe_events",event_type:I.rule.event_type},H=>{z()&&k()?.hass.user?.is_admin&&w(H?.data,I.rule.event_data)&&me(I,H.data||{})}))}}},d.length)for(let v of ae)a.addEventListener(v,R,S);return ze&&(a.addEventListener("location-changed",P),a.addEventListener("popstate",P),a.addEventListener("hashchange",P)),e.addEventListener?.("disconnected",$),e.addEventListener?.("ready",Y),ke}var va=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:r=()=>{}})=>{let a=t.startsWith("fr"),o=a?"Code requis":"PIN required",s=a?"Code PIN":"PIN",l=a?"Valider":"Confirm",u=a?"Afficher le code":"Show PIN",c=document.createElement("dialog");c.className="signature-pin-dialog",c.setAttribute("aria-label",o),c.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(k=>'<button type="button" data-digit="'+k+'">'+k+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let d=c.querySelector("form"),f=c.querySelector("input"),m=c.querySelector(".signature-pin-error"),g=c.querySelector("[data-reveal]"),b=c.querySelector("[data-clear]"),h=[...c.querySelectorAll("[data-digit]")],x=c.querySelector('button[type="submit"]');c.querySelector("h2").textContent=o,f.setAttribute("aria-label",s),f.placeholder=s,c.querySelector("[data-close]").setAttribute("aria-label",a?"Annuler":"Cancel"),b.setAttribute("aria-label",a?"Effacer le code":"Clear PIN"),g.setAttribute("aria-label",u),x.setAttribute("aria-label",l),f.inputMode="none",f.readOnly=!0;let w=!1,S=!1,C=!1,L=()=>/^[0-9]+$/.test(f.value),A=()=>{f.disabled=g.disabled=w||S,h.forEach(k=>{k.disabled=w||S}),b.disabled=w||S||!f.value,x.disabled=w||S||!L()},M=()=>{f.type="password",g.setAttribute("aria-pressed","false"),g.setAttribute("aria-label",u)},p=()=>{C||(C=!0,f.value="",M(),c.open&&c.close(),c.remove(),r())},N=k=>{!w&&!S&&!C&&(f.value+=k,A(),f.focus())};h.forEach(k=>k.addEventListener("click",()=>N(k.dataset.digit))),b.addEventListener("click",()=>{f.value="",A(),f.focus()}),f.addEventListener("input",A),g.addEventListener("click",()=>{let k=f.type==="password";f.type=k?"text":"password",g.setAttribute("aria-pressed",String(k)),g.setAttribute("aria-label",k?a?"Masquer le code":"Hide PIN":u),f.focus()}),c.addEventListener("keydown",k=>{if(k.key==="Escape"){k.preventDefault(),k.stopPropagation(),p();return}w||S||k.ctrlKey||k.metaKey||k.altKey||(/^[0-9]$/.test(k.key)?(k.preventDefault(),N(k.key)):["Backspace","Delete"].includes(k.key)?(k.preventDefault(),f.value=k.key==="Delete"?"":f.value.slice(0,-1),A()):k.key==="Enter"&&k.target===f&&(k.preventDefault(),x.disabled||d.requestSubmit()))}),c.querySelector("[data-close]").addEventListener("click",p);let y=k=>{let{left:z,right:E,top:j,bottom:D}=c.getBoundingClientRect();return k.target===c&&(k.clientX<z||k.clientX>E||k.clientY<j||k.clientY>D)},T=!1;c.addEventListener("pointerdown",k=>{T=y(k)}),c.addEventListener("pointercancel",()=>{T=!1}),c.addEventListener("click",k=>{let z=T&&y(k);T=!1,z&&(k.preventDefault(),k.stopPropagation(),p())}),c.addEventListener("cancel",k=>{k.preventDefault(),p()}),c.addEventListener("close",p),d.addEventListener("submit",async k=>{if(k.preventDefault(),C||w||S||!L()||!d.reportValidity())return;if(!n()){f.value="",m.textContent=a?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,S=!0,A();return}w=!0,m.hidden=!0;let z=f.value;f.value="",M(),A();try{let E=await i(z);if(C)return;E?(m.textContent=E,m.hidden=!1):p()}catch{if(C)return;m.textContent=a?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{w=!1,C||(A(),f.focus())}}),A(),e.append(c);try{c.showModal(),f.focus()}catch{p()}return{dialog:c,dismiss:p}},vi=`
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
`;var Pt=new WeakMap,wa=["hass-action","hass-more-info"];function _a(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function wi(e,t){let n=0,i=!0;for(let r=t;r;r=r.parentNode??r.host)if(!n&&r.dataset?.pinIndex&&(n=Number(r.dataset.pinIndex)||0),(r.hidden||r.disabled||r.getAttribute?.("aria-disabled")==="true")&&(i=!1),r===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var Ds=[...new Set([...vi.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function qs(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let a of Ds)t.style.setProperty(a,n.getPropertyValue(a));let i=t.attachShadow({mode:"open"}),r=document.createElement("style");return r.textContent=vi,i.append(r),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function Vs(e,t,n,i){let{host:r,options:a,user:o}=e,{index:s,available:l}=wi(r,t);if(!l)return;if(!_a(a,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:u,wrapper:c}=qs(r),d=e.hass.language||e.hass.locale?.language||"en",f=d.startsWith("fr"),m=a.code_hash??(/^[0-9]+$/.test(String(a.code??""))?st(String(a.code)):null),g={};return e.pending=g,new Promise((b,h)=>{let x=()=>{let C=wi(r,t);return Pt.get(r)===e&&e.pending===g&&C.available&&C.index===s&&(!i||i())&&(!r.hass||r.hass.user?.id===o&&r.hass.connection===e.connection)};g.current=x;let S=va({root:u,lang:d,available:x,onDismiss:()=>{e.pending===g&&(e.pending=void 0),c.remove(),b()},onSubmit:C=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return f?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(st(C)!==m.toLowerCase())return f?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!x())return f?"Commande expirée.":"Action expired.";try{b(n())}catch(L){h(L)}}});g.dismiss=S.dismiss})}function _i(e){let t=Pt.get(e);if(t){Pt.delete(e),t.pending?.dismiss();for(let n of wa)e.removeEventListener(n,t.intercept,!0)}}function ka(e,t,n){let i=t.pin??t.signature_pin,r=Pt.get(e);if(r&&r.config===t&&r.user===n.user?.id&&r.connection===n.connection){r.hass=n;return}if(_i(e),!i||i.enabled===!1)return;let a=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(a.delete(s))return;let l=s.composedPath()[0],{index:u}=wi(e,l);if(!_a(i,o.user,u))return;s.preventDefault(),s.stopImmediatePropagation();let c=structuredClone(s.detail);if(c&&typeof c=="object")for(let d of Object.getOwnPropertySymbols(s.detail))c[d]=s.detail[d];Vs(o,l,()=>{let d=new CustomEvent(s.type,{detail:c,bubbles:!0,composed:!0,cancelable:!0});a.add(d),l.dispatchEvent(d)},c?.[xi])},Pt.set(e,o);for(let s of wa)e.addEventListener(s,o.intercept,!0)}var vn=new WeakMap,Aa=new WeakMap,Sa=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function ki(e){return Array.isArray(e)?e.map(ki):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,ki(e[t])])):e}function Hs(e,t,n){let i=new Map;for(let r of Array.isArray(e.rules)?e.rules:[]){if(!r||r.enabled===!1||!Sa(r.users,t)||r.trigger==="event"&&(!n||typeof r.event_type!="string"||!r.event_type.trim())||!["event","template","idle"].includes(r.trigger)||!r.action?.action||r.trigger==="template"&&(typeof r.template!="string"||!r.template.trim())||r.trigger==="idle"&&!(Number(r.seconds)>0&&Number.isFinite(Number(r.seconds))))continue;let{id:a,name:o,users:s,enabled:l,...u}=r;u.return_mode==="previous"&&delete u.return_action,(u.return_mode==="previous"||u.return_action)&&delete u.return_mode;let c=JSON.stringify(ki(u));i.has(c)||i.set(c,u)}return i}function Ai(e,t){let n=vn.get(e);n&&(vn.delete(e),n.session?.remove(n,t))}function Ca(e){Ai(e,!1)}function Ea(e,t,n){let i=t?.reactions,r=n?.user?.id,a=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!r||!o||!Sa(i.users,r)){Ai(e,!0);return}let s=vn.get(e);if(s&&s.connection===o&&s.user===r&&s.admin===a&&s.options===i){s.config=t,s.hass=n;return}let l=Hs(i,r,a),u=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===r&&s.admin===a&&s.signature===u){Object.assign(s,{config:t,options:i,hass:n});return}Ai(e,!0);let c={host:e,hass:n,config:t,options:i,user:r,admin:a,connection:o,signature:u};if(vn.set(e,c),!l.size)return;let d=Aa.get(o);d||Aa.set(o,d=new Map);let f=JSON.stringify([r,u]),m=d.get(f);if(!m){let g=e.ownerDocument?.defaultView||window;m=xa(o,r,[...l.values()],g,()=>{d.get(f)===m&&d.delete(f)}),d.set(f,m)}c.session=m,m.add(c),m.start(c)}var $s={daily_history:zi,compact:Ht,square:Di,activities:Rn,room:fr,panel:hr,header:Ur,navigation:Jr,weather:Xr,wind_rose:ta,flow:ca,energy_balance:fi,hue:ga},Ks={daily_history:Sn,compact:$t,activities:Xi,room:en,panel:en,header:on,navigation:on,weather:Zr,wind_rose:ea,flow:gn,energy_balance:gn,hue:xn},Us=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Js(e,t){let n=["header","navigation"].includes(t)?pi(e):void 0,i=new Set([...le(e),...Ft(e,n)]),r=new Set,a=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(a=!0),s.condition==="screen"&&typeof s.media_query=="string"&&r.add(s.media_query);for(let[l,u]of Object.entries(s))["pin","reactions","signature_pin","signature_reactions"].includes(l)||(Us(u)?i.add(u):typeof u=="object"&&o(u))}}return o(e),{ids:[...i],queries:r,location:a}}var Si=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return Mi(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;Li(t,n),this._stop(),this._config=t,this._fields=Qi(t),this._watch=Js(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;return{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return Ni(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Ca(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],Ks[this.constructor.kind]?.(this.shadowRoot),_i(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,r=this._dirty;this._dirty=!1;let a=!this._templates||this._connection!==t.connection;if(a){if(this._stop(),this._connection=t.connection,this._templates=er(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,!["activities","header","navigation"].includes(n)){let s=()=>{this._dirty=!0,this._schedule()};this._listeners.push(Ci(this._config,t.connection,s))}if(n!=="activities")for(let s of this._watch.queries){let l=matchMedia(s),u=()=>{this._dirty=!0,this._schedule()};l.addEventListener("change",u),this._listeners.push(()=>l.removeEventListener("change",u))}}if(ka(this,this._config,t),Ea(this,this._config,t),!a&&!r&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(s=>t.states[s]===i.states[s]))return;this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&jn(this._config,this._renderConfig));let o=this._renderConfig.styles||"";o!==this._styles&&(this._styles=o,(o||this._sheet)&&(this._sheet??=new CSSStyleSheet,this._sheet.replaceSync(o),this.shadowRoot.adoptedStyleSheets=o?[this._sheet]:[])),this._last=t,$s[n](this.shadowRoot,this._renderConfig,t,this._config)}},za=window.customCards??=[],Ma=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,r]]of Object.entries(Cn)){let a=En(e);customElements.get(a)||customElements.define(a,class extends Si{static kind=e}),za.some(o=>o.type===a)||za.push({type:a,get name(){return"Signature "+(Ma()?t:n)},get description(){return Ma()?i:r},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
