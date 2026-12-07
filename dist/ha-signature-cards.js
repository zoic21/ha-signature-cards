/*! Signature Cards v3.1.0 | GPL-3.0-only */
function Ga(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function jn(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var Za=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function st(e){return typeof e?.condition=="string"&&(!Za.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function lt(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:c,...u}=e;return c.length&&(u.weekday=c),u}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,d=c=>({...r,entity_id:c,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(d)}:d(o)}function Xa(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function Ya(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function In(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(st(t))return i?i(t):Qa(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>In(e,l,n,i));if(a==="and")return Xa(o);let s=Ya(o);return a==="not"&&s!==void 0?!s:s}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let o=e.states?.[r],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=Ga(e,t.state??t.state_not).some(d=>s!=null&&d!=null&&String(s)===String(d));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:jn(e,t.below),s=t.above==null?-1/0:jn(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let d=e.states?.[l],c=jn(e,t.attribute?d?.attributes?.[t.attribute]:d?.state);return Number.isFinite(c)&&c>s&&c<o})}}function ke(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>In(e,a,n,i)===!0):typeof t=="object"&&In(e,t,n,i)===!0}var Fn=new WeakMap;function Qa(e,t,n){return Fn.get(e)?.get(JSON.stringify(lt(t,n)))?.result}function qi(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=Fn.get(t);i||Fn.set(t,i=new Map);let a=new Set;function r(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(h=>r(h,l));return}if(!st(s)){r(s.conditions,l);return}let d=lt(s,l),c=JSON.stringify(d);if(a.has(c))return;a.add(c);let u=i.get(c);u||(u={listeners:new Set},i.set(c,u),u.subscription=Promise.resolve().then(()=>t.subscribeMessage(h=>{if(!(typeof h.result!="boolean"||u.result===h.result)){u.result=h.result;for(let m of u.listeners)m()}},{type:"subscribe_condition",condition:d})).catch(()=>{})),u.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(c=>o(c,l));return}let d=s.entity||l;r(s.visibility??s.conditions,d);for(let c of["main","bottom","group","buttons","sub_buttons","sub_button","information"])o(s[c],d)}for(let s of["sub_buttons","sub_button","information"])o(e[s],e.entity);return()=>{for(let s of a){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(d=>d?.()).catch(()=>{})))}}}function _(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function W(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function nt(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var Wt=new Map,On=36e5,eo=24*On;function Me(e,t,n=0){let i=Wt.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},Wt.size>=32&&Wt.clear(),Wt.set(t,i));let a=l=>{let d=i.formatter.formatToParts(l),c=u=>Number(d.find(h=>h.type===u).value);return Date.UTC(c("year"),c("month")-1,c("day"))},r=a(e)+n*eo;if(i.dates.has(r))return i.dates.get(r);let o=(r-36*On)/1e3,s=(r+36*On)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);a(l*1e3)<r?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,s*1e3),s*1e3}var kt=new WeakMap,Vi=new WeakMap,to=`
:host{display:block;color:var(--primary-text-color)}
table{width:100%;border-spacing:0;font:inherit;font-size:13px;font-variant-numeric:tabular-nums}
caption{padding:0 6px 8px;text-align:start;font-weight:var(--signature-font-weight-semibold,600);font-size:var(--signature-name-font-size,14px)}
.heading{display:flex;align-items:center;justify-content:space-between;min-height:34px}
th,td{padding:8px 6px;text-align:start}th{color:var(--secondary-text-color);font-weight:400}td{border-top:1px solid var(--divider-color)}th:last-child,td:last-child{text-align:end}
button{color:inherit;background:var(--secondary-background-color);border:0;border-radius:50%;min-width:34px;min-height:34px;cursor:pointer}
[hidden]{display:none!important}.message{text-align:center!important}
`;async function no(e,t,n){let i=e.config?.time_zone||"UTC",a=Math.min(366,Math.max(1,Math.trunc(Number(t.days)||30))),r=Me(n,i),o=Me(n,i,1-a),s=m=>new Date(m).toISOString(),l={types:["change"]};t.units&&(l.units=t.units);let[d,c]=await Promise.all([o===r?{}:e.callWS({type:"recorder/statistics_during_period",statistic_ids:[t.entity],period:"day",start_time:s(o),end_time:s(r-1),...l}),e.callWS({type:"recorder/statistic_during_period",statistic_id:t.entity,fixed_period:{start_time:s(r),end_time:s(n)},...l})]);if(!d||typeof d!="object"||Array.isArray(d)||!c||typeof c!="object"||Array.isArray(c))throw Error("Invalid recorder response");let u=d[t.entity]??[];if(!Array.isArray(u))throw Error("Invalid daily statistics");let h=u.map(({start:m,change:g})=>({start:typeof m=="number"?m:Date.parse(m),change:g})).filter(m=>m.start>=o&&m.start<r);return h.push({start:r,change:c.change}),h.filter(m=>Number.isFinite(m.change)&&(!t.positive_only||m.change>0)).sort((m,g)=>g.start-m.start)}function io(e,t,n,i){let a=e.connection||e,r=Vi.get(a);r||Vi.set(a,r=new Map);let o=JSON.stringify([t.entity,t.days,t.units,t.positive_only,e.config?.time_zone,i]),s=r.get(o);if(s&&n-s.at<3e4)return s.result;r.size>=64&&r.delete(r.keys().next().value);let l=no(e,t,n);return r.set(o,{at:n,result:l}),l}function ro(e){let t=_("style");t.textContent=to;let n=_("table","history"),i=_("caption","",n),a=_("div","heading",i),r=_("span","title",a),o=_("button","toggle",a),s=_("tr","",_("thead","",n)),l=_("th","",s),d=_("th","",s);l.scope=d.scope="col";let c=_("tbody","",n);e.replaceChildren(t,n);let u={root:e,expanded:!1};function h(){let{hass:g,config:f,rows:b}=u,x=g.locale?.language||g.language||"en",w=x.startsWith("fr");W(r,f.name||g.states?.[f.entity]?.attributes.friendly_name||f.entity),W(l,f.date_label||"Date"),W(d,f.value_label||(w?"Variation":"Change"));let A=Math.max(1,Math.trunc(+f.visible_rows||5));if(o.hidden=!b||b.length<=A,o.textContent=u.expanded?"⌃":"⌄",o.setAttribute("aria-expanded",String(u.expanded)),o.setAttribute("aria-label",u.expanded?w?"Replier":"Collapse":w?"Tout afficher":"Show all"),c.replaceChildren(),!b?.length){let z=_("td","message",_("tr","",c));z.colSpan=2,W(z,u.failed?w?"Historique indisponible":"History unavailable":b?w?"Aucun historique":"No history":w?"Chargement de l’historique…":"Loading history…");return}let M=new Intl.DateTimeFormat(x,{timeZone:g.config?.time_zone||"UTC",day:"numeric",month:"short",year:"numeric"}),N=new Intl.NumberFormat(x,{minimumFractionDigits:2,maximumFractionDigits:2}),S=f.unit??g.states?.[f.entity]?.attributes.unit_of_measurement??"";for(let z of u.expanded?b:b.slice(0,A)){let p=_("tr","",c);W(_("td","",p),M.format(z.start));let T=z.change>0&&z.change<.005?"<"+N.format(.01):N.format(z.change);W(_("td","",p),[T,S].filter(Boolean).join(" "))}}async function m(){if(clearTimeout(u.timer),!u.config?.entity||u.config.popup&&!e.host.preview&&!e.host.editMode&&location.hash!==u.config.popup||u.pending)return;let g=Date.now(),f=g-(u.lastRead||0),b=u.hass.states?.[u.config.entity]?.last_updated,x=u.failed?6e4:b!==u.stamp?3e4:3e5,w=u.hass.config?.time_zone||"UTC",A=Me(g,w);if(u.today===A&&f<x){u.timer=setTimeout(m,Math.min(x-f,Me(g,w,1)-g));return}u.today=A,u.pending=!0,u.lastRead=g,u.stamp=b;try{u.rows=await io(u.hass,u.config,g,A),u.failed=!1}catch{u.rows=[],u.failed=!0}kt.get(e)===u&&(u.pending=!1,h(),m())}o.addEventListener("click",()=>{u.expanded=!u.expanded,h()});for(let g of["hashchange","location-changed","popstate"])window.addEventListener(g,m);return u.paint=h,u.refresh=m,u.dispose=()=>{clearTimeout(u.timer);for(let g of["hashchange","location-changed","popstate"])window.removeEventListener(g,m)},kt.set(e,u),u}function Bn(e){kt.get(e)?.dispose(),kt.delete(e)}function Hi(e,t,n){let i=kt.get(e);(!i||i.config!==t)&&(Bn(e),i=ro(e)),i.config=t,i.hass=n,t.entity||(i.rows=[]),i.paint(),i.refresh()}var Rn={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],energy_balance:["Bilan énergétique","Energy Balance","Répartition de la consommation du jour.","Breakdown of today’s energy consumption."],daily_history:["Historique journalier","Daily History","Variations quotidiennes d’un compteur.","Daily changes of a cumulative sensor."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},Dn=e=>"signature-"+e.replaceAll("_","-"),ao=new Map(Object.keys(Rn).map(e=>["custom:"+Dn(e),e])),be=e=>ao.get(e?.type),qt=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Ui(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(qt),o=c=>r.find(u=>u.startsWith(c+".")),s=c=>r.find(u=>a[u]?.attributes?.device_class===c),l=(c,u="entity")=>c?{[u]:c}:{},d=c=>c.startsWith("sensor.")&&["total","total_increasing"].includes(a[c]?.attributes?.state_class);switch(e){case"compact":return l(n.find(qt)??o("sensor")??r[0]);case"square":case"panel":return l(o("sensor")??r[0]);case"room":return{...l(s("temperature"),"temperature_entity"),...l(s("humidity"),"humidity_entity")};case"activities":{let c=o("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",path:c&&c!=="/"?c:"/lovelace/0"}]}}case"weather":return l(o("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"energy_balance":{let c=r.find(u=>d(u)&&a[u].attributes.device_class==="energy");return c?{imports:[c]}:{}}case"daily_history":return l(r.find(d));case"hue":return l(o("light"))}}function Vt(e,t=be(e)){let n=be(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!qt(e.entity))throw Error("Signature Cards: invalid entity.");if(e.styles!=null&&typeof e.styles!="string")throw Error("Signature Cards: styles must be CSS text.");if(e.range){let{entity:i,min:a,max:r,step:o=1,end_value:s}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(i)||![a,r,o].every(Number.isFinite)||o<=0||a>=r||s!=null&&(!i.startsWith("input_text.")||typeof s!="string"||!s.length||!Number.isInteger((r-a)/o)))throw Error("Signature Cards: invalid range control.")}if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(i=>!qt(i?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function $i(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||["activities","energy_balance"].includes(e)||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var Ki={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function $(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Ki,i)?`var(--${i}-color, ${Ki[i]})`:globalThis.CSS?.supports("color",n)?n:t}function B(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function oo(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}function so(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=[];for(let o of e.values){let s=B(o?.value),l=oo(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=B(t);if(i===null)return"var(--secondary-text-color, #888)";let a=o=>`rgb(${o.join(", ")})`,r=n[0];for(let o of n.slice(1)){if(i<=o.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let s=(i-r.at)/(o.at-r.at);return a(r.rgb.map((l,d)=>Math.round(l+s*(o.rgb[d]-l))))}r=o}return a(r.rgb)}function Le(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,o=n.states?.[r?.entity||i],s=r?.attribute?o?.attributes?.[r.attribute]:o?.state,l=so(r,s),d=$(t.color),c=l||$(t.background||t.color);e.style.color=l||$(t.icon_color,d),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${c} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let u=!a||["unknown","unavailable"].includes(a.state),h=B(t.icon_opacity);i&&u&&(h=B(t.icon_opacity_unavailable)??h),e.style.opacity=h===null?"":String(Math.max(0,Math.min(1,h)));let m=$(t.icon_border_color,"");e.style.boxShadow=m?`inset 0 0 0 2px ${m}`:""}function Ht(e,t=!0){let{rgb_color:n,supported_color_modes:i}=e?.attributes??{};return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(a=>Number.isFinite(a)&&a>=0&&a<=255)&&(!t||i?.some(a=>["rgb","rgbw","rgbww","xy","hs"].includes(a)))?n:void 0}function Ji(e){let t=i=>i.reduce((a,r,o)=>{let s=r/255,l=s<=.04045?s/12.92:((s+.055)/1.055)**2.4;return a+l*[.2126,.7152,.0722][o]},0),n=t(e);return[255,28].some(i=>{let a=t(e.map(r=>r*.16+i*.84));return(Math.max(n,a)+.05)/(Math.min(n,a)+.05)<3.05})}var lo=/^[a-z0-9_]+\.[a-z0-9_]+$/,co=/^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,uo={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},po={active:"mdi:exclamation",pending:"mdi:clock-outline"},mo={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},Vn="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",Hn=new WeakMap,Gi=new WeakMap,Wn=new WeakMap;function $n(e){return typeof e=="string"&&lo.test(e)}function le(e){if(!e||typeof e!="object")return[];let t=Hn.get(e);if(t)return t;let n=new Set;function i(r){$n(r)&&n.add(r)}function a(r,o){if(typeof r=="string"){if(co.test(o)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let s of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(r))for(let s of r)a(s,o);else if(r&&typeof r=="object")for(let[s,l]of Object.entries(r))if(s==="alert_manager")for(let d of Object.keys(l?.entities||{}))i(d);else["cards","card","pin","signature_pin","reactions","signature_reactions"].includes(s)||a(l,s)}return i(e.entity),a(e,""),t=Object.freeze([...n]),Hn.set(e,t),t}function Un(e,t){let n=e?.sensors?.[t];return $n(n)?n:uo[t]}function St(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function Ut(e,t){let n=e?.alert_manager,i=be(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(s=>St(n,s?.alert_manager)):[];(!a||i==="header")&&r.push(n);let o=new Set;for(let s of r)s!==!1&&(o.add(Un(s,"active")),o.add(Un(s,"pending")));return[...o]}var Zi={records:new Map,truncated:!1};function ho(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),Zi;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),Zi;let o=i.attributes?.alerts_revision;if(o!=null&&a?.revision===o&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let u of l){if(typeof u?.id!="string"||!$n(u.entity_id))continue;let[h,m]=u.id.split(":");if(!h||!m)continue;let g=h==="rule"?null:h,f={id:u.id,pack:g,rule:g?null:m},b=s.get(u.entity_id);b?b.push(f):s.set(u.entity_id,[f])}let d=Number(i.attributes?.alerts_omitted)>0,c={records:s,truncated:d};return e.set(n,{source:i,revision:o,count:r,index:c}),c}function qn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function fo(e,t,n,i){let a=qn(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let l of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(l.pack??l.rule))continue;let d,c;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(a?.packs||{},l.pack))continue;d=qn(n?.packs,l.pack),c=qn(a?.packs,l.pack)}let u=[c,a,d,n];i==="pending"&&u.find(h=>h?.ignore_pending!=null)?.ignore_pending===!0||(!r||l.id<r.record.id)&&(r={record:l,policies:u})}if(!r)return null;let o=mo[i],s=po[i];for(let l of r.policies.reverse()){o=$(l?.colors?.[i],o);let d=l?.icons?.[i];typeof d=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(d)&&(s=d)}return{id:r.record.id,entity:t,state:i,icon:s,color:o}}function $t(e,t,n=le(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=Gi.get(a);r||Gi.set(a,r=new Map);let o=!1;for(let s of["active","pending"]){let l=ho(r,e,Un(i,s));o||=l.truncated;for(let d of n){let c=l.records.get(d);if(!c)continue;let u=fo(c,d,i,s);if(u)return{...u,truncated:o}}}return null}function ce(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=$t(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",r),o.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${Vn})`,o.style.boxShadow=`0 0 0 2px ${Vn}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function ye(e,t,n,i){let a=n?.alert_manager?.color_card===!0?$t(t,n,i):null,r=Wn.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),Wn.delete(e);return}let o=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${Vn})`,Wn.set(e,{original:o,applied:e.style.backgroundColor})}function Kn(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(Hn.set(t,Object.freeze([...new Set([...le(e),...le(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>Kn(n,t.items?.[i])))}function Te(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function pe(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function Kt(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function Xi(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return pe(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}function Fe(e,t,n={}){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,o=r==null?null:r?a.image_dark:a.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&Kt(s),d=l||Kt(o)||Kt(a.image)||!i&&!n.icon&&Kt(s);if(!d)return Xi(e,t,n);let c=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),u=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),h=r?a.index_dark??a.index:a.index,m=Number(h??0),g=!l&&(c>1||u>1);if(g&&(!Number.isInteger(m)||m<0||m>=u*c||h==="")){let x=document.createElement("span");return x.dataset.artwork="empty",x.setAttribute("aria-hidden","true"),x}let f=document.createElement("img");f.alt="",f.draggable=!1,f.decoding="async";let b=document.createElement("span");if(b.dataset.artwork=g?"atlas":"image",b.setAttribute("aria-hidden","true"),b.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",f.addEventListener("error",()=>b.replaceChildren(Xi(e,t,n)),{once:!0}),g){let x=(w,A)=>A===1?0:Math.max(-50,Math.min(50,Number(w)||0));f.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(f.style,{width:c*100+"%",height:u*100+"%",left:-(m%c*100+x(r?a.offset_x_dark??a.offset_x:a.offset_x,c))+"%",top:-(Math.floor(m/c)*100+x(r?a.offset_y_dark??a.offset_y:a.offset_y,u))+"%"})}else f.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return f.src=d,b.append(f),b}function xe(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Jn=new WeakMap;function Q(e,t,n,i,a={}){let r=Jn.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let o={hass:t,host:n,entityId:i,config:a};Jn.set(e,o);let s,l,d,c=!1,u=!1,h=b=>{let x=o.config[b+"_action"];return x&&x!=="none"&&x.action!=="none"},m=b=>{e.isConnected&&xe(o.hass,o.host,o.entityId,o.config[b+"_action"],e)},g=b=>{for(let x of b.composedPath()){if(x===e)break;if(x?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Jn.has(x))return!0}return!1},f=()=>{clearTimeout(s),d=null};e.addEventListener("pointerdown",b=>{g(b)||b.button!==0||b.isPrimary===!1||(f(),u=c=!1,d=[b.clientX,b.clientY],h("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,c=!0,m("hold")},500)))}),e.addEventListener("pointermove",b=>{d&&Math.hypot(b.clientX-d[0],b.clientY-d[1])>8&&(u=!0,f())});for(let b of["pointercancel","pointerleave"])e.addEventListener(b,()=>{d&&(u=!0),f()});e.addEventListener("pointerup",f),e.addEventListener("contextmenu",b=>{!g(b)&&h("hold")&&b.preventDefault()}),e.addEventListener("click",b=>{if(!g(b)){if(b.stopPropagation(),c||u){c=u=!1;return}if(!h("double_tap")||b.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",b=>{!g(b)&&!b.repeat&&(b.key==="Enter"||b.key===" ")&&(b.preventDefault(),b.stopPropagation(),m("tap"))}))}var ct=`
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
`,go=e=>e;function bo(e,t=_("button","select-face")){let n=!t.firstChild,i=n?_("span","selector-icon",t):null,a=n?_("span","caption",t):null,r=pe("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let o=_("div","sub selector"),s=_("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(t);let l=_("select","selector-fallback",o),d=[],c,u,h,m=[],g;function f(x,w){l.disabled||x===h||!d.includes(x)||e(x,w)}s.addEventListener("wa-select",x=>f(x.detail?.item?.value,t)),l.addEventListener("change",()=>{let x=l.value;l.value=h,f(x,l)});function b({values:x,value:w,label:A,caption:M,glyph:N,disabled:S=!1,optionLabel:z=go}){d=x;let p=JSON.stringify(d);if(p!==c||z!==u){for(let T of m)T.remove();m=d.map(T=>{let y=_("ha-dropdown-item");return y.setAttribute("value",T),W(y,z(T)),y}),s.append(...m),l.replaceChildren(...d.map(T=>new Option(z(T),T))),c=p,u=z}h=w,l.value=h;for(let T of m)T.toggleAttribute("selected",T.getAttribute("value")===h);l.disabled=t.disabled=S||!d.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",A),t.setAttribute("aria-label",A),t.title=A,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(W(a,M),N!==g&&(i.replaceChildren(...N?[pe(N)]:[]),g=N),i.hidden=!N)}return{el:o,face:t,chevron:r,select:l,update:b}}function Ge(e,t,n){let i,a=bo((r,o)=>{let{hass:s,id:l,domain:d,media:c}=i;xe(s,e,l,{action:"perform-action",perform_action:d+(c?".select_source":".select_option"),target:{entity_id:l},data:c?{source:r}:{option:r}},o)},t);return{...a,update(r,o,s,l=!1,d={}){let c=o?.split(".")[0],u=c==="media_player",h=r.states?.[o],m=h?.attributes?.[u?"source_list":"options"],g=Array.isArray(m)?m:[],f=(u?h?.attributes?.source:h?.state)??"",b=s||h?.attributes?.friendly_name||o||"—",x=n?g.includes(f)?n(f):"—":u?f:h&&Te(r,o);i={hass:r,id:o,domain:c,media:u},a.update({values:g,value:f,label:b,optionLabel:n,caption:d.show_state===!1?d.name:x||d.name||b,glyph:d.show_icon===!1?void 0:d.icon,disabled:l||!["select","input_select","media_player"].includes(c)||["unknown","unavailable"].includes(h?.state)})}}}var yo=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function We(e,t,n,i,a=!1){let r=e.states?.[t],o=n?r?.attributes?.[n]:r?.state,s=B(o),l=s!==null,d=l&&!n?String(r?.attributes?.unit_of_measurement??""):"";if(l&&Number.isInteger(i)&&i>=0&&i<=6){let m=new Intl.NumberFormat(e.locale?.language||e.language,{maximumFractionDigits:i,minimumFractionDigits:a?i:0}).format(s);return{value:m,unit:d,text:d?`${m} ${d}`:m,numeric:l}}let c=String(Te(e,t,n)??"—"),u=d&&c.endsWith(d)?c.slice(0,-d.length).trimEnd():c,h=d&&!c.endsWith(d)?`${c} ${d}`:c;return{value:u,unit:d,text:h,numeric:l}}function Ze(e,t,n){let i=We(e,t,n.attribute,n.precision,n.fixed_precision);return n.numeric_only&&!i.numeric?"—":i.text}function Pe(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return yo.test(r)?{text:We(e,r).text,entity:r}:{text:r}}let i=t.entity||n,a=t.text==null?We(e,i,t.attribute).text:String(t.text);return t.name&&(a=`${t.name} · ${a}`),{text:`${t.prefix??""}${a}${t.suffix??""}`,entity:i}}var xo=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),vo={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Jt(e){let t=e.entity?.split(".")[0],n=vo[t]||(xo.has(t)?"toggle":"none");return e.controls===!1||e.controls==="none"?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":!e.controls||["auto","native"].includes(e.controls)||e.controls===n?n:"none"}function _o(e,t=!1,n="°C"){let i=e?.attributes||{};return t&&!Yi(e)?null:t?Zn(e,i.temperature,i.min_temp,i.max_temp,i.target_temp_step??(n==="°F"?1:.5)):Zn(e,e?.state,i.min,i.max,i.step)}function wo(e){let t=e?.attributes||{};return Zn(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function Zn(e,t,n,i,a){let[r,o,s,l]=[t,n,i,a].map(B);if([r,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(e?.state))return null;let d=c=>Math.min(s,Math.max(o,Number((r+c*l).toFixed(10))));return{value:r,down:d(-1),up:d(1)}}function Yi(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function At(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function dt(e,t){e.setAttribute("aria-label",t),e.title=t}function Gn(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Be(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Gt(e,t,n){let i=t.entity,a=i?.split(".")[0],r=Jt(t),o=[],s,l,d,c,u,h=()=>xe(s,n,i,{action:"more-info"}),m=(b,x={})=>xe(s,n,i,{action:"perform-action",perform_action:`${a}.${b}`,target:{entity_id:i},data:x}),g=b=>{s=b,l=s.states?.[i],d=!l||["unknown","unavailable"].includes(l.state);for(let x of o)x();e.hidden=![...e.children].some(x=>!x.hidden)};function f(b,x,w,A,M,N){let S=Gn(e);return S.append(pe(b)),S.addEventListener("click",A),o.push(()=>{dt(S,At(s,x,w)),S.hidden=N?!N():!1,S.disabled=d||(M?!M():!1)}),S}if(r==="toggle"){let b=Gn(e,"switch");b.setAttribute("role","switch"),b.addEventListener("click",()=>xe(s,n,i,{action:"toggle"})),o.push(()=>{dt(b,l?.attributes?.friendly_name||t.name||i),b.setAttribute("aria-checked",String(l?.state==="on")),b.disabled=d})}else if(["number","climate","humidity"].includes(r)){let M=function(z){if(c||!u||u[z]===u.value)return;c={before:u.value,timer:setTimeout(()=>{c=void 0,g(s)},5e3)};let p=u[z];g(s),m(`set_${w}`,{[w]:p})},b=r==="climate",x=r==="humidity",w=b?"temperature":x?"humidity":"value",A=()=>x?"%":b?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{u=x?wo(l):_o(l,b,A()),c&&c.before!==u?.value&&(clearTimeout(c.timer),c=void 0)});let N=()=>x?l?.attributes?.humidity!=null:!b||Yi(l);f("mdi:minus","Diminuer","Decrease",()=>M("down"),()=>u&&u.down!==u.value&&!c,N);let S=Gn(e);S.addEventListener("click",h),o.push(()=>{S.hidden=!N();let z=u?.value;S.textContent=z==null?"—":`${new Intl.NumberFormat(s.locale?.language||s.language,{maximumFractionDigits:10}).format(z)}${A()?` ${A()}`:""}`,dt(S,`${At(s,"Détails","Details")} · ${S.textContent}`)}),f("mdi:plus","Augmenter","Increase",()=>M("up"),()=>u&&u.up!==u.value&&!c,N)}else if(r==="cover"){let x=function(w){if(l?.attributes?.assumed_state)return!0;let A=B(l?.attributes?.current_position);return w?l?.state!=="opening"&&(A===null?l?.state!=="open":A<100):l?.state!=="closing"&&(A===null?l?.state!=="closed":A>0)},b=w=>Be(l,w);f("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>x(!0),()=>b(1)),f("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>b(8)),f("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>x(!1),()=>b(2))}else if(r==="media"){let b=()=>l?.state==="playing",x=()=>["off","standby"].includes(l?.state),w=t.hide||{},A=()=>x()?"turn_on":"turn_off";f("mdi:power","Marche / arrêt","Power",()=>m(A()),null,()=>!w.power_button&&Be(l,x()?128:256)),f("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!x(),()=>!w.previous_button&&Be(l,16)),f("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!x(),()=>!w.next_button&&Be(l,32));let M=()=>b()?Be(l,1)?"media_pause":"media_stop":"media_play",N=f("mdi:play","Lecture","Play",()=>m(M()),()=>!x(),()=>!w.play_pause_button&&Be(l,b()?4097:16384));o.push(()=>{let T=M(),y={media_pause:"pause",media_stop:"stop",media_play:"play"}[T];N.firstChild.icon=`mdi:${y}`;let P=T==="media_stop"?At(s,"Arrêter","Stop"):b()?"Pause":At(s,"Lecture","Play");dt(N,P)});let S=f("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!x(),()=>!w.volume_button&&Be(l,8));o.push(()=>{let T=l?.attributes?.is_volume_muted===!0;S.firstChild.icon=T?"mdi:volume-off":"mdi:volume-high",S.setAttribute("aria-pressed",String(T)),T&&dt(S,At(s,"Rétablir le son","Unmute"))});let z=()=>!w.volume_button&&Be(l,1024)&&!Be(l,4);f("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!x(),z),f("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!x(),z);let p=document.createElement("input");p.type="range",p.min="0",p.max="100",p.step="1",e.append(p),p.addEventListener("change",()=>{m("volume_set",{volume_level:Number(p.value)/100})===!1&&(p.value=String(Math.round((B(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let T=B(l?.attributes?.volume_level);p.hidden=w.volume_button===!0||!Be(l,4),p.disabled=d||x()||T===null,p.matches(":active")||(p.value=String(Math.round((T??0)*100))),dt(p,"Volume"),p.setAttribute("aria-valuetext",`${p.value} %`)})}else if(r==="select"){let b=Ge(n);e.append(b.el),o.push(()=>b.update(s,i,t.name,d,{...t,show_state:!0}))}return{update:g,dispose(){clearTimeout(c?.timer)}}}function Qi(e,t,n){let{entity:i,min:a,max:r,step:o=1,end_value:s,unit:l=""}=t,d=_("div","range",e),c=$(t.color,"");c&&d.style.setProperty("--range-accent",c);let u=_("output","range-value",d),h=_("input","range-input",d),m=_("span","range-error",d);m.hidden=!0,m.setAttribute("role","alert"),h.type="range",h.min=a,h.max=s==null?r:r+o,h.step=o;let g,f,b=!1,x;function w(N){let S=N==null?"—":N===s?s:[N,l].filter(z=>z!=="").join(" ");d.style.setProperty("--range-fill",(Number(h.value)-a)/(Number(h.max)-a)*100+"%"),W(u,S),h.setAttribute("aria-valuetext",S)}let A=()=>s!=null&&Number(h.value)>r?s:h.value;function M(N){g=N;let S=g.states?.[i],z=S?.state;if(f!==void 0&&z===f&&(clearTimeout(x),f=void 0),h.disabled=!S||["unknown","unavailable"].includes(z)||f!==void 0,h.setAttribute("aria-label",t.label||S?.attributes?.friendly_name||i),f!==void 0||b)return;let p=z!=null&&z!==""&&Number.isFinite(Number(z));h.value=s!=null&&z===s?h.max:p?Math.min(Number(z),r):a,w(s!=null&&z===s||p?z:null)}h.addEventListener("input",()=>{b=!0,m.hidden=!0,w(A())});for(let N of["blur","pointercancel"])h.addEventListener(N,()=>{b=!1,M(g)});return h.addEventListener("change",()=>{b=!1;let N=A();if(N===g.states[i]?.state){M(g);return}let S=i.split(".")[0];if(xe(g,n,i,{action:"perform-action",perform_action:S+".set_value",target:{entity_id:i},data:{value:S==="input_text"?N:Number(N)}},h)===!1){M(g);return}f=N,h.disabled=!0,x=setTimeout(()=>{f=void 0,W(m,(g.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),m.hidden=!1,M(g)},8e3)}),{update:M,dispose(){clearTimeout(x)}}}var Zt=`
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
${ct}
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
`;var Yt=new WeakMap,Xt={action:"more-info"},er={action:"none"},ko=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function So(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&ko.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function Ao(e,t){let{fill:n,entity:i}=t;if(!n||n.enabled===!1||!["none","toggle"].includes(Jt(t)))return null;let a=e.states?.[i],r=B(a?.state),o=n.reference_entity&&e.states?.[n.reference_entity],s=B(n.reference_entity?o?.state:n.max);return n.reference_entity&&(a?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||r===null||s===null||s<=0?null:Math.min(100,Math.max(0,r/s*100))}function Co(e,t,n){if(!n||!t.includes("**")){W(e,t);return}if(e.dataset.boldText===t&&e.querySelector("strong"))return;e.dataset.boldText=t;let i=t.split(/(\*\*[^*]+\*\*)/g);e.replaceChildren(...i.map(a=>{if(!a.startsWith("**")||!a.endsWith("**"))return document.createTextNode(a);let r=_("strong");return r.textContent=a.slice(2,-2),r}))}function zo(e){let t=e.sub_buttons??e.sub_button;return(Array.isArray(t)?t:[...t?.main||[],...t?.bottom||[]]).flatMap(a=>Array.isArray(a?.buttons)?a.buttons:[a]).filter(Boolean).map((a,r)=>{let o=typeof a=="string"?{entity:a}:a,s=e.sub_button_styles?.[o.css_class]??e.sub_button_styles?.[r+1];return{...o,...s}})}function Eo(e,t,n,i,a,r){let o=n.entity||a.entity;if(n.type==="select"||n.sub_button_type==="select"){let g=Ge(i);return e.append(g.el),g.el.dataset.pinIndex=String(r+1),g.el.dataset.classes=n.css_class||"",Number.isFinite(n.width)&&(g.el.style.maxWidth=n.width+"px"),g.el.classList.toggle("flat",n.show_background===!1),n.subtitle&&W(_("span","sub-detail",g.face),n.subtitle),f=>{g.el.hidden=!ke(f,n.visibility??n.conditions,o),g.update(f,o,n.name,!1,n)}}let s=n.type==="mode_badge"&&a.show_icon!==!1,l=n.type==="switch"||n.type==="toggle",d=_("button",s?"mode-badge":l?"switch":"sub",s?t:e);d.dataset.classes=n.css_class||"",d.dataset.pinIndex=String(r+1),Number.isFinite(n.width)&&(d.style.width=n.width+"px");let c=!l&&!s&&n.show_icon!==!1&&(n.icon||n.image||n.illustration||n.show_icon===!0||!n.show_state&&!n.name)?_("span","sub-icon",d):null,u=l?null:_("span","caption",d),h=!l&&!s&&n.subtitle?_("span","sub-detail",d):null;h&&W(h,n.subtitle);let m;return d.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&d.setAttribute("role","switch"),g=>{if(d.hidden=!ke(g,n.visibility??n.conditions,o),d.hidden)return;let f=g.states?.[o],b=n.name??(n.show_name||s?f?.attributes?.friendly_name:"");s&&!n.name&&(b=f?.state==="on"?"Auto":f?.state==="off"?(g.language||"").startsWith("fr")?"Manuel":"Manual":"—");let x=n.show_state??(!c&&!b&&!l),w=[n.show_name===!1?"":b,x?Ze(g,o,n):""].filter(Boolean).join(" "),A=String(w||b||f?.attributes?.friendly_name||o||"—"),M=B(n.opacity);if(d.style.opacity=M===null?"":String(Math.max(0,Math.min(1,M))),l&&n.color&&d.style.setProperty("--switch-accent",$(n.color,"var(--accent)")),!l&&!s&&n.color&&(d.style.color=$(n.color,"")),!s&&!l&&n.show_background!==!1&&n.background&&(d.style.backgroundColor=$(n.background,"")),d.style.setProperty("--sub-border",$(n.border_color,"transparent")),d.setAttribute("aria-label",[A,n.subtitle].filter(Boolean).join(" · ")),d.title=A,u&&W(u,s?A.charAt(0):w),l&&d.setAttribute("aria-checked",String(f?.state==="on"||f?.state==="locked")),c){let S=[n.image,n.illustration,g.themes?.darkMode,n.icon||f?.attributes?.icon,f?.attributes?.entity_picture,!!f];(!m||S.some((z,p)=>z!==m[p]))&&(c.replaceChildren(Fe(g,o,n)),m=S),c.firstChild?.localName==="ha-state-icon"&&(c.firstChild.hass=g,c.firstChild.stateObj=f),(n.color||n.icon_color||n.color_thresholds)&&(Le(c,{...n,show_background:!1},g,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(d.style.backgroundColor=`color-mix(in srgb, ${c.style.color} 16%, var(--surface))`))}s&&n.background&&(d.style.backgroundColor=$(n.background,"")),s&&n.color&&(d.style.color=$(n.color,""));let N=l||s?{action:"toggle"}:o?Xt:er;Q(d,g,i,o,{...n,tap_action:n.tap_action??N})}}function Mo(e,t){let n=_("style");n.textContent=Zt;let i=_("ha-card");i.classList.toggle("commands-only",t.commands_only===!0),i.classList.toggle("presence-indicators",t.presence_indicators===!0),i.classList.toggle("controls-stacked",t.control_layout==="stacked"),i.classList.toggle("subs-below",t.sub_button_layout==="below"),i.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(i.classList.add("subs-columns"),i.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&i.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(n,i);let a=_("div","gauge",i),r=_("button","main",i),o=_("div","identity",i),s=_("span","icon-box",o),l=_(t.icon_actions?"button":"span","icon",s),d=_("span","words",o),c=_("span","name",d),u=_("button","secondary",d),h=t.value_style==="button"&&!!t.entity,m=_(t.entity?"button":"span","value",i),g=_("span","reading",m),f=_("span","unit",m),b=_("div","subs",i),x=_("div","controls",i);t.sub_buttons_position==="end"&&i.append(b);let w=t.range&&Qi(i,t.range,e.host);i.classList.toggle("has-range",!!w);let A=Gt(x,t,e.host),M=zo(t),N=new Map;function S(C){if(!C)return b;if(!N.has(C)){let E=_("div","lane",b);E.dataset.group=C,N.set(C,E)}return N.get(C)}let z=M.map((C,E)=>Eo(S(C.group_name),s,C,e.host,t,E)),p=le(t),T,y,P={root:e,config:t,card:i,update:k,dispose(){A.dispose(),w?.dispose()}};function k(C){let E=t.entity,j=C.states?.[E],q=Jt(t),X=t.compact_mode==="value",Z=t.name??j?.attributes?.friendly_name??E??"—",K=!!E||[t.tap_action,t.hold_action,t.double_tap_action].some(Boolean),J=t.tap_action??(E?Xt:er);r.hidden=!K||t.presence_indicators===!0,r.setAttribute("aria-label",String(Z)),Q(r,C,e.host,E,{...t,tap_action:J}),i.style.setProperty("--accent",$(t.color)),i.dataset.controlKind=q,i.classList.toggle("no-hover",t.hover===!1),i.classList.toggle("tinted",String(t.color_background).toLowerCase()==="true"),i.style.borderColor=$(t.border_color,"");let ae=B(t.flat_button_padding);ae!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,ae))}px`);let Ae=Ao(C,t);a.hidden=Ae===null,Ae!==null&&i.style.setProperty("--fill",`${Ae}%`),c.hidden=t.show_name===!1,c.classList.toggle("two-lines",t.name_lines===2||!X),W(c,String(Z));let ne=We(C,E,t.attribute,t.precision);if(t.state!=null){let L=String(t.state),R=L.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);ne={text:L,value:R?R[1].trim():L,unit:R?.[2]||"",numeric:B(L)!==null||!!R}}m.hidden=!X||t.show_state===!1||["number","climate","humidity"].includes(q)||!E&&t.state==null,m.classList.toggle("button",h),m.classList.toggle("flat",t.value_background===!1),m.classList.toggle("textual",!ne.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(ne.value)),E&&(Q(m,C,e.host,E,{tap_action:Xt}),m.setAttribute("aria-label",`${Z} · ${ne.text}`)),W(g,ne.value),W(f,ne.unit),f.hidden=!ne.unit;let oe=Pe(C,t.secondary,E);t.secondary==null&&!X&&t.show_state!==!1&&(E||t.state!=null)&&(oe.text=q==="media"&&j?.attributes?.media_title?[j.attributes.media_title,j.attributes.media_artist].filter(Boolean).join(" · "):ne.text),u.hidden=!oe.text,u.classList.toggle("multiline",t.multiline===!0||X&&t.secondary!=null&&t.multiline!==!1),u.classList.toggle("action",!!oe.entity),u.tabIndex=oe.entity?0:-1,oe.entity&&Q(u,C,e.host,oe.entity,{tap_action:Xt}),Co(u,oe.text,t.secondary_bold);let re=j?.attributes?.[t.secondary_swatch_attribute];if(t.secondary_swatch_attribute&&oe.text&&!["unknown","unavailable"].includes(j?.state)&&j?.attributes?.[t.secondary_swatch_empty_attribute]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(re)&&!(re.length===9&&re.endsWith("00"))){let L=_("span","secondary-swatch");L.style.backgroundColor=re.slice(0,7),u.querySelector(".secondary-swatch")?.remove(),u.prepend(L)}else u.querySelector(".secondary-swatch")?.remove();o.hidden=!!t.commands_only||t.presence_indicators===!0,t.icon_actions&&(l.setAttribute("aria-label",t.icon_actions.label||Z),Q(l,C,e.host,E,t.icon_actions));let Ce=[!!j,j?.attributes?.entity_picture,j?.attributes?.icon,C.themes?.darkMode];(!T||Ce.some((L,R)=>L!==T[R]))&&(l.replaceChildren(Fe(C,E,t)),T=Ce),l.firstChild?.localName==="ha-state-icon"&&(l.firstChild.hass=C,l.firstChild.stateObj=j);let ze=t.icon_rgb&&Ht(j),Ee=ze?"rgb("+ze.join(", ")+")":void 0;Le(l,Ee?{...t,color:Ee,icon_color:Ee}:So(t,j,q),C,E),l.style.stroke=t.icon_rgb_outline&&ze&&Ji(ze)?"var(--primary-text-color)":"",l.style.strokeWidth=l.style.stroke?"1.5px":"",l.hidden=t.show_icon===!1,y?.remove(),y=ce(C,t,p),y?(s.append(y),s.style.minWidth=l.hidden?"16px":""):s.style.minWidth="",s.hidden=l.hidden&&!y;for(let L of z)L(C);for(let L of N.values())L.hidden=![...L.children].some(R=>!R.hidden);b.hidden=![...b.children].some(L=>!L.hidden),w?.update(C),A.update(C),ye(i,C,t,p),t.commands_only&&nt(P,!b.hidden||e.host.editMode||e.host.preview)}return P}function Qt(e,t,n){let i=Yt.get(e);if(!i||i.config!==t||i.card.parentNode!==e){let a=i?.ownsHidden;i?.dispose(),i=Mo(e,t),i.ownsHidden=a,Yt.set(e,i),a&&!t.commands_only&&nt(i,!0)}i.update(n)}function en(e){let t=Yt.get(e);t&&nt(t,!0),t?.dispose(),Yt.delete(e)}var Lo=`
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
.reserve-detail .body { padding-bottom:17px }
.auto { min-height:0; height:100% }
.auto .body { position:relative; inset:auto; padding:9px; grid-template-rows:36px auto auto }
.auto.no-icon .body { padding-inline:11px }
.auto .body:has(.secondary[hidden]):has(.buttons[hidden]) { grid-template-rows:36px auto }
[hidden] { display:none!important }
`,tr=new WeakMap;function fe(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function No(e){let t=tr.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=Lo;let i=fe("ha-card","square"),a=fe("button","surface"),r=fe("div","body"),o=fe("span","main-icon"),s=fe("div","title"),l=fe("button","value"),d=fe("span","number"),c=fe("span","unit");l.append(d,c);let u=fe("button","secondary"),h=fe("span","art");h.setAttribute("aria-hidden","true");let m=fe("div","footer"),g=fe("div","buttons"),f=fe("span","alert");m.append(u,g),r.append(o,s,l,h,m),i.append(a,r,f),e.replaceChildren(n,i);let b={card:i,body:r,surface:a,icon:o,title:s,value:l,number:d,unit:c,secondary:u,art:h,buttons:g,alert:f,subViews:new Map};return tr.set(e,b),b}function tn(e,t){let n=t==null?"":String(t);e.textContent!==n&&(e.textContent=n)}function To(e,t,n){if(e._signatureText===t&&e._signatureBold===n)return;e._signatureText=t,e._signatureBold=n;let a=(n?String(t).split(/(\*\*[^*\n]+\*\*)/g):[String(t)]).map((r,o)=>{if(o%2===0)return document.createTextNode(r);let s=document.createElement("strong");return s.textContent=r.slice(2,-2),s});e.replaceChildren(...a)}function Xn(e,t,n,i){let a=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,t.states?.[n]?.attributes?.entity_picture,t.states?.[n]?.attributes?.icon,!!t.states?.[n]]);e._signatureArt!==a&&(e.replaceChildren(Fe(t,n,i)),e._signatureArt=a);let r=e.firstElementChild;return r?.localName==="ha-state-icon"&&(r.hass=t,r.stateObj=t.states?.[n]),r}function Po(e){let t=e.sub_buttons;return Array.isArray(t)?t.map((n,i)=>{let a=typeof n=="string"?{entity:n}:n;if(!a||typeof a!="object")return null;let r=e.sub_button_styles||{};return{...r[a.css_class]??r[i+1]??{},...a,entity:a.entity||e.entity,index:i}}).filter(Boolean):[]}function jo(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.show_attribute&&!n.attribute}function Io(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function Fo(e,t,n,i){let{buttons:a,card:r,subViews:o}=e,s=Po(n),l=s.filter(m=>ke(i,m.visibility??m.conditions,m.entity)),d=new Set(l.map(m=>m.index));for(let[m,g]of o)d.has(m)||(g.element.remove(),o.delete(m));let c=null;for(let m of l){let g=o.get(m.index);if(!g){let T=fe("button","sub"),y=fe("span","sub-icon"),P=fe("span","sub-label"),k=fe("span","sub-alert");T.append(y,P,k),g={element:T,icon:y,label:P,badge:k},o.set(m.index,g)}let{element:f,icon:b,label:x,badge:w}=g;f.dataset.position=String(m.index+1),f.dataset.pinIndex=String(m.index+1),(f.previousElementSibling!==c||f.parentNode!==a)&&a.insertBefore(f,c?c.nextElementSibling:a.firstElementChild),c=f;let A=i.states?.[m.entity],M=m.type==="switch",N=m.name??A?.attributes?.friendly_name??m.entity??"",S=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&S.push(N),(m.show_state||m.attribute||m.show_attribute)&&S.push(Ze(i,m.entity,m));let z=S.join(" · ");tn(x,z),x.hidden=!z||M,f.setAttribute("aria-label",[N,...S.filter(T=>T!==N)].filter(Boolean).join(" · ")),f.title=f.getAttribute("aria-label"),f.classList.toggle("switch",M),M?(f.setAttribute("role","switch"),f.setAttribute("aria-checked",["on","locked","open"].includes(A?.state)?"true":"false")):(f.removeAttribute("role"),f.removeAttribute("aria-checked")),b.hidden=m.show_icon===!1||M,b.hidden||Xn(b,i,m.entity,{icon:m.icon}),Le(f,{...m,color:m.color??n.color},i,m.entity);let p=ce(i,n,m.entity?[m.entity]:[]);w.replaceChildren(...p?[p]:[]),Q(f,i,t.host,m.entity,Io(m))}a.toggleAttribute("hidden",l.length===0);let u=n.controls==="measure",h=jo(n,s);a.classList.toggle("measure",u),a.classList.toggle("corner",h),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",h&&l.length>0),r.classList.toggle("reserve-detail",u&&n.reserve_measure_detail===!0)}var nr={tap_action:{action:"more-info"}};function ir(e,t,n){let i=No(e),{card:a,surface:r,icon:o,title:s,value:l,number:d,unit:c,secondary:u,art:h,alert:m}=i,g=t.entity,f=n.states?.[g],b=t.name??f?.attributes?.friendly_name??g??"",x=Pe(n,t.secondary,g),w=x.text.trim()!=="",A=t.state==null?We(n,g,t.attribute,t.precision):{value:String(t.state),unit:"",text:String(t.state)},M=t.unit??A.unit,N=t.illustration||t.image,S=!1;if(N){let C=Xn(h,n,g,t);S=!!C&&(C.localName==="img"||!!C.querySelector("img"))}h.toggleAttribute("hidden",!S),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!N),o.hidden||(Xn(o,n,g,{icon:t.icon}),Le(o,t,n,g)),a.classList.toggle("no-icon",o.hidden),a.classList.toggle("illustrated",S),a.classList.toggle("art-centered",S&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let z=B(t.progress_max);a.toggleAttribute("data-progress",z>0),z>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(B(f?.state)??0)*100/z))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!w&&!t.auto_height&&!S&&t.controls!=="measure"),a.style.setProperty("--dp-accent",$(t.color));let p=$(t.border_color,"");a.style.boxShadow=p?"inset 0 0 0 2px "+p:"",tn(s,b),s.toggleAttribute("hidden",t.show_name===!1),s.title!==b&&(s.title=b),tn(d,A.value),tn(c,M),l.toggleAttribute("hidden",t.show_state===!1||A.value==="");let T=[A.value,M].filter(Boolean).join(" ");l.title!==T&&(l.title=T);let y=[b,T].filter(Boolean).join(" · ");l.ariaLabel!==y&&(l.ariaLabel=y),l.disabled=t.card_only_action===!0,Q(l,n,e.host,g,nr),u.toggleAttribute("hidden",!w),To(u,x.text,t.secondary_bold===!0),u.title!==x.text&&(u.title=x.text),u.toggleAttribute("disabled",!x.entity||t.card_only_action===!0),u.style.pointerEvents=x.entity?"":"none",x.entity&&Q(u,n,e.host,x.entity,nr),r.ariaLabel!==b&&(r.ariaLabel=b),Q(r,n,e.host,g,t),Fo(i,e,t,n);let P=le(t),k=ce(n,t,P);m.classList.toggle("on-icon",!o.hidden),m.replaceChildren(...k?[k]:[]),ye(a,n,t,P)}function nn(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),o=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||o<i)}}function qe(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var Ct=new Map;function Oo(e,t){let n=JSON.stringify([e,t]);return Ct.has(n)||(Ct.size>=32&&Ct.clear(),Ct.set(n,new Intl.DateTimeFormat(e,t))),Ct.get(n)}var Et=new WeakMap,je={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},rn=new Set(["off","standby"]),sr=new Set(["switch","light","input_boolean","fan","remote"]),rr={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},Bo=`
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
`;function Mt(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function Xe(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function Ro(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(sr.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&Xe(t,je.volume)?"volume":["tv","projector"].includes(i)&&Xe(t,je.turn_on|je.turn_off)?"power":Xe(t,je.play|je.pause)?"play_pause":Xe(t,je.volume)?"volume":Xe(t,je.turn_on|je.turn_off)?"power":"none"}function lr(e,t,n){if(!Mt(t))return;let i=e.entity.split(".")[0],a=rn.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(sr.has(i)||i==="media_player"&&Xe(t,je[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&Xe(t,je.volume))return"media_player.volume_set";if(n==="play_pause"){let r=t.state==="playing"||t.state==="buffering";if(Xe(t,r?je.pause:je.play))return r?"media_player.media_pause":"media_player.media_play"}}}function cr(e,t,n){return Array.isArray(e.information)||e.secondary!=null||!e.entity.startsWith("media_player.")||!Mt(t)||rn.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:nn(t)}function Do(e,t,n){if(!t||typeof t!="object")return"";let i=e.states?.[t.entity||n],a=t.attribute?i?.attributes?.[t.attribute]:i?.state;if(t.text==null&&(!Mt(i)||a==null||a===""))return"";if(t.format!=="time"||t.text!=null)return Pe(e,t,n).text;let r=Date.parse(a);if(!Number.isFinite(r))return"";let o=Oo(e.locale?.language||e.language||"en",{hour:"2-digit",minute:"2-digit",timeZone:e.config?.time_zone}).format(r);return Pe(e,{...t,text:o},n).text}function Wo(e,t,n,i,a=cr(t,n,i)){if(Array.isArray(t.information))return t.information.map(o=>Do(e,o,t.entity)).filter(Boolean).join(" · ");if(t.secondary===!1)return"";if(t.secondary!=null)return Pe(e,t.secondary,t.entity).text;if(!Mt(n))return Te(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!rn.has(n.state)&&r.media_title?a?r.media_title+" · "+qe(a.position):r.media_title:Te(e,t.entity)}function dr(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=cr(n,i,a);e.ticking=!!r?.ticking;let o=Wo(t,n,i,a,null),s=r?" · "+qe(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let d=Math.max(r.position,r.duration??35999),c=" · "+qe(d);e.clock.dataset.reserve!==c&&(e.clock.dataset.reserve=c)}W(e.detailLabel,o),W(e.clockValue,s);let l=[e.name.textContent,o+s].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}function ur(e){let t=!document.hidden&&Array.from(e.rows.values()).some(n=>n.ticking);t&&!e.clock?e.clock=setInterval(e.tick,1e3):!t&&e.clock&&(clearInterval(e.clock),e.clock=void 0)}var zt=e=>e==null||e==="none"||e.action==="none";function ar(e,t){let{current:n,host:i}=e;if(n.mode==="action"){let o=n.item.command?.tap_action;zt(o)||xe(n.hass,i,n.item.entity,o,e.command);return}let a=lr(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),xe(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function qo(e){let t=_("article","activity"),n=_("button","main"),i=_("span","art"),a=_("span","copy"),r=_("span","name"),o=_("span","detail"),s=_("span","detail-label",o),l=_("span","detail-clock",o),d=_("span","clock-value",l);a.append(r,o),n.append(i,a);let c=_("button","command"),u=pe("mdi:power");c.append(u);let h=_("label","volume"),m=_("input","level"),g=_("output","percentage");m.type="range",m.min=0,m.max=100,m.step=1,g.setAttribute("aria-hidden","true"),h.append(m,g),t.append(n,c,h);let f={el:t,host:e,main:n,art:i,name:r,detail:o,detailLabel:s,clock:l,clockValue:d,command:c,glyph:u,volume:h,input:m,output:g};c.addEventListener("click",()=>ar(f)),m.addEventListener("pointerdown",()=>{clearTimeout(f.reconcile),f.dragging=!0});for(let b of["pointerup","pointercancel","lostpointercapture","blur"])m.addEventListener(b,()=>{f.dragging=!1});return m.addEventListener("input",()=>{g.textContent=m.value+" %"}),m.addEventListener("change",()=>{ar(f,Number(m.value)),clearTimeout(f.reconcile),f.reconcile=setTimeout(()=>{!f.dragging&&f.el.isConnected&&f.serverLevel!=null&&(m.value=String(f.serverLevel),g.textContent=f.serverLevel+" %")},2e3)}),f}function Vo(e,t,n,i,a){let r=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&r&&r.connection===i.connection&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(m=>r.states?.[m]===i.states?.[m])&&e.alertSensors.every(m=>r.states?.[m]===i.states?.[m]))return;let s=i.states?.[t.entity],l=Ro(t,s);e.current={hass:i,item:t,entity:s,mode:l};let d=t.name??s?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",d),e.name.textContent=d,dr(e),e.main.disabled=t.tap_action!=null&&zt(t.tap_action)&&zt(t.hold_action)&&zt(t.double_tap_action),Q(e.main,i,e.host,t.entity,t);let c=JSON.stringify([t.entity,t.illustration||t.image,t.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(e.artKey!==c){let m=Fe(i,t.entity,t);e.artwork?e.artwork.replaceWith(m):e.art.append(m),e.artwork=m,e.artKey=c}else e.artwork.localName==="ha-state-icon"&&(e.artwork.hass=i,e.artwork.stateObj=s);o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:St(n.alert_manager,t.alert_manager)},e.alertSensors=Ut(e.policy),e.ids=le(t));let u=e.alertSensors.map(m=>i.states?.[m]);if(o||e.lang!==a||u.some((m,g)=>e.sources[g]!==m)){let m=ce(i,e.policy,e.ids);e.badge?.remove(),m&&e.art.append(m),e.badge=m,e.sources=u,e.lang=a,ye(e.el,i,e.policy,e.ids)}let h=lr(t,s,l);if(e.command.hidden=!["power","play_pause","action"].includes(l),e.volume.hidden=l!=="volume",l==="action"){let m=t.command,g=m?.name||d;e.glyph.icon=m?.icon||"mdi:gesture-tap-button",e.command.dataset.mode=l,e.command.disabled=zt(m?.tap_action),e.command.title=g,e.command.setAttribute("aria-label",g),e.command.removeAttribute("aria-pressed")}else if(!e.command.hidden){let m=["playing","buffering"].includes(s?.state),g=Mt(s)&&!rn.has(s.state);e.glyph.icon=l==="power"?"mdi:power":m?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!h;let f=l==="power"?a[g?5:4]:a[m?7:6];e.command.title=f+" · "+d,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(g)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let m=s?.attributes?.volume_level,g=typeof m=="number"&&Number.isFinite(m),f=g?Math.round(Math.max(0,Math.min(1,m))*100):null;e.input.disabled=!h||!g,e.input.setAttribute("aria-label",a[8]+" · "+d);let b=f!==e.serverLevel;e.serverLevel=f,!e.dragging&&b&&(e.input.value=String(f??0),e.output.textContent=g?f+" %":"—")}}function Ho(e,t){e.hidden=!t,e.textContent=t?"+"+t:""}function Yn(e){let{rail:t,prev:n,next:i}=e;if(e.chips){let o=[...t.children],s=o.map(m=>m.getBoundingClientRect().width),l=s.reduce((m,g)=>m+g,0)+Math.max(0,s.length-1)*8,d=e.frame.clientWidth-18-28,c=l>d?Math.max(36,e.count.offsetWidth)+8:0,u=0,h=0;s.forEach((m,g)=>{u+=m+(g?8:0);let f=u>d-c;o[g].style.visibility=f?"hidden":"",f&&h++}),Ho(e.count,h),n.hidden=i.hidden=!0;return}let a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function or(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),o=t>0?r.find(s=>s>1):r.findLast(s=>s<-1);n.scrollBy({left:(o??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Uo(e){let t=document.createElement("style");t.textContent=Bo;let n=_("div","carousel"),i=_("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=_("button","step"),r=_("button","step"),o=_("div","empty");a.append(pe("mdi:chevron-left")),r.append(pe("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,o);let s=_("span","chip-tail",n),l=_("span","chip-count",s);s.append(pe("mdi:chevron-right"));let d=_("button","chip-link",n);e.replaceChildren(t,n);let c={root:e,frame:n,rail:i,prev:a,next:r,empty:o,tail:s,count:l,link:d,rows:new Map,subscriptions:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),c.onTab=u=>{u.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",c.onTab,!0),a.addEventListener("click",()=>or(c,-1)),r.addEventListener("click",()=>or(c,1)),i.addEventListener("scroll",()=>Yn(c),{passive:!0}),c.tick=()=>{if(!document.hidden)for(let u of c.rows.values())u.ticking&&dr(u);ur(c)},document.addEventListener("visibilitychange",c.tick),c.observer=new ResizeObserver(()=>{c.navigationFrame=requestAnimationFrame(()=>Yn(c))}),c.observer.observe(i),Et.set(e,c),c}function pr(e){for(let t of e.subscriptions.values())t.disposed=!0,t.stop?.();e.subscriptions.clear()}function $o(e,t,n){if(e.config===t&&e.connection===n.connection)return;e.connection!==n.connection&&pr(e);let i=new Map;e.itemRules=new WeakMap,e.config=t,e.connection=n.connection;function a(){e.refreshPending||(e.refreshPending=!0,queueMicrotask(()=>{e.refreshPending=!1,Et.get(e.root)===e&&Qn(e.root,e.config,e.hass)}))}function r(o,s,l){if(!o||o.enabled===!1)return;let d=o.condition==="screen"&&typeof o.media_query=="string",c=st(o)&&n.connection?.subscribeMessage;if(!d&&!c){Array.isArray(o.conditions)&&o.conditions.forEach(f=>r(f,s,l));return}let u=d?o:lt(o,s.entity),h=JSON.stringify(u),m=i.get(h)??e.subscriptions.get(h),g=m??{};if(i.set(h,g),l.set(o,g),!m)if(d){let f=matchMedia(o.media_query);f.addEventListener("change",a),g.stop=()=>f.removeEventListener("change",a)}else n.connection.subscribeMessage(f=>{if(g.disposed)return;let b=typeof f.result=="boolean"?f.result:void 0;g.result!==b&&(g.result=b,a())},{type:"subscribe_condition",condition:u}).then(f=>{if(g.disposed)return f();g.stop=f}).catch(()=>{})}for(let o of t.items??[])if(Array.isArray(o?.visibility)){let s=new Map;e.itemRules.set(o,s),o.visibility.forEach(l=>r(l,o,s))}for(let[o,s]of e.subscriptions)i.has(o)||(s.disposed=!0,s.stop?.());e.subscriptions=i}function mr(e){let t=Et.get(e);if(t){Et.delete(e),pr(t),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0),document.removeEventListener("visibilitychange",t.tick),clearInterval(t.clock);for(let n of t.rows.values())clearTimeout(n.reconcile);nt(t,!0)}}function Qn(e,t,n){let i=Et.get(e)??Uo(e);i.hass=n,$o(i,t,n);let a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=rr[a]??rr.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]),i.chips=t.presentation==="chips",i.frame.classList.toggle("chips",i.chips),i.link.hidden=i.tail.hidden=!i.chips,i.rail.inert=i.chips,i.chips&&(i.link.setAttribute("aria-label",t.name||r[0]),Q(i.link,n,e.host,t.entity,t));let o=new Map;for(let[d,c]of(t.items??[]).entries())typeof c?.entity=="string"&&ke(n,c.visibility,c.entity,u=>i.itemRules.get(c)?.get(u)?.result)&&o.set(d,c);for(let[d,c]of i.rows)o.has(d)||(clearTimeout(c.reconcile),i.observer.unobserve(c.el),c.el.remove(),i.rows.delete(d));let s=null;for(let[d,c]of o){let u=i.rows.get(d);u||(u=qo(e.host),u.el.dataset.pinIndex=String(d+1),i.rows.set(d,u),i.observer.observe(u.el),i.rail.insertBefore(u.el,s?s.nextElementSibling:i.rail.firstElementChild)),i.chips||(u.el.style.visibility=""),Vo(u,c,t,n,r),s=u.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=r[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;nt(i,!l),Yn(i),ur(i)}var hr=new WeakMap,an=new WeakMap,Ko=6e4,Jo=1024,Go=new Set(["tap_action","hold_action","double_tap_action","visibility","alert_manager","pin","signature_pin","reactions","signature_reactions"]),Zo=e=>typeof e=="string"&&/{[{%#]/.test(e);function fr(e){let t=be(e)==="flow",n=[];function i(a,r,o){if(Zo(a))n.push({path:r,template:a,entity:o});else if(a&&typeof a=="object"){let s=t&&r.at(-2)==="slots"?a.primary:null,l=typeof s=="string"&&s.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],d=a.entity||l||o;for(let[c,u]of Object.entries(a))c!=="entity"&&!Go.has(c)&&i(u,[...r,c],d)}}return i(e,[],e.entity),n}function Xo(e,t,n){let i=hr.get(e);i||hr.set(e,i=new Map);let a=JSON.stringify([t.template,t.entity||""]),r=i.get(a);if(!r){let o=an.get(e)?.get(a);an.get(e)?.delete(a),r={listeners:new Set,value:o?.expires>Date.now()?o.value:""},i.set(a,r);let s={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(s.variables={entity:t.entity,config:{entity:t.entity}}),r.subscription=Promise.resolve().then(()=>e.subscribeMessage(l=>{if(!r.listeners.size)return;r.received=!l.error;let d=l.error?"":l.result??"";if(d!==r.value){r.value=d;for(let c of r.listeners)c(d)}},s)).catch(()=>{})}return r.listeners.add(n),n(r.value),()=>{if(r.listeners.delete(n),!r.listeners.size){if(i.delete(a),r.received){let o=an.get(e);o||an.set(e,o=new Map),o.set(a,{value:r.value,expires:Date.now()+Ko}),o.size>Jo&&o.delete(o.keys().next().value)}r.subscription.then(o=>o?.()).catch(()=>{})}}}function gr(e,t,n,i){if(!t.length)return{config:e,dispose(){}};let a=structuredClone(e),r=[];for(let o of t){let s=o.path.slice(0,-1).reduce((u,h)=>u[h],a),l=o.path.at(-1),d=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),u=>u[1]||u[2]))],c=l==="secondary"&&d.length===1;s[l]=c?{text:"",entity:d[0]}:"",n?.subscribeMessage&&r.push(Xo(n,o,u=>{(c?s[l].text:s[l])!==u&&(s[l]=c?{text:u,entity:d[0]}:u,i())}))}return{config:a,dispose(){for(let o of r)o()}}}var br=new WeakMap;function on(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=Me(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=br.get(o);s||br.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),d=s.get(l);if(d&&(d.pending||i-d.at<6e4))return d.promise;s.size>=128&&s.delete(s.keys().next().value);let c={at:i,pending:!0},u={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return c.promise=Promise.resolve().then(()=>e.callWS(u)).then(h=>{let m=new Map;for(let g of a){let f=null;for(let b of Array.isArray(h?.[g])?h[g]:[]){let x=new Date(b.start).getTime();x>=r&&x<i&&Number.isFinite(b.change)&&(f=(f??0)+b.change)}m.set(g,f)}return m}).catch(()=>null).finally(()=>{c.pending=!1}),s.set(l,c),c.promise}function ei(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function ut(e){if(!e)return null;let t=ei(e.statistic_ids),n=ei(e.subtract_statistic_ids??[]),i=ei(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:o,factor:e.negate===!0?-r:r}}function ti(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var yr=`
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
${ct}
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

.title-detail { margin-inline-start:auto;white-space:nowrap;color:var(--secondary-text-color);font-size:var(--signature-caption-font-size,12px) }
ha-card.panel.muted { min-height:0;padding:0 0 9px;background:transparent!important;border:0;box-shadow:none }
.panel.muted.heading .body { grid-template-rows:auto auto;row-gap:8px }
.panel.muted.heading .name { font-size:var(--signature-name-font-size,14px) }
.panel.muted.heading .metric { display:flex;flex-direction:column;align-items:flex-start;gap:2px }
.panel.muted.heading .value { order:-1;min-height:0;color:var(--primary-text-color);white-space:nowrap }
.panel.muted.heading .number { font-size:var(--signature-value-unit-font-size,16px);font-weight:var(--signature-font-weight-semibold,600) }
.panel.muted.heading :is(.unit,.label) { color:var(--secondary-text-color);font-size:var(--signature-caption-font-size,12px) }
.panel.muted.heading .label { white-space:normal }

`;var Lt=new WeakMap,it={action:"more-info"},Ve={action:"none"},Nt=e=>e===!0||e==="true",Yo=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),sn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function vr(e,t,n){if(t=String(t??""),!(e._value===t&&e._bold===n)){if(e._value=t,e._bold=n,!n){W(e,t);return}e.replaceChildren(...t.split(/\*\*(.+?)\*\*/g).map((i,a)=>{if(!(a%2))return document.createTextNode(i);let r=_("strong");return r.textContent=i,r}))}}function mt(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,Q(e,t.hass,t.root.host,n,{...i,tap_action:r||Ve})}function Tt(e){let t=e.sub_button||{},n=e.sub_buttons??(Array.isArray(t)?t:[...t.main||[],...t.bottom||[]]);return Array.isArray(n)?n.flatMap(a=>Array.isArray(a?.buttons)?a.buttons:[a]).map((a,r)=>{let o=typeof a=="string"?{entity:a}:a;if(!o||typeof o!="object")return null;let s=e.sub_button_styles?.[o.css_class]??e.sub_button_styles?.[r+1];return{...o,...s,entity:o.entity||e.entity,index:r+1}}).filter(Boolean):[]}function Ye(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var ln={temperature_entity:"room-temperature",humidity_entity:"room-humidity"},Qo=Object.keys(ln);function cn(e){return Qo.find(t=>Ye(e,ln[t]))}function ni(e,t){return Object.hasOwn(e,t)?e[t]||void 0:Tt(e).find(n=>Ye(n,ln[t]))?.entity}function es(e,t){let n=Tt(e),i=n.filter(u=>ke(t,u.visibility??u.conditions,u.entity)),a=e.room_mode==="illustrated"||!e.room_mode&&!!(e.illustration||e.image);function r(u){let h=ln[u],m=i.find(f=>Ye(f,h));if(!m&&n.some(f=>Ye(f,h)))return null;let g=Object.hasOwn(e,u)?e[u]:m?.entity;return g&&m?.show_state!==!1?{...m,entity:g,label:"",cls:h}:null}let o=r("temperature_entity"),s=a?null:r("humidity_entity"),l=Object.hasOwn(e,"temperature_entity")||n.some(u=>Ye(u,"room-temperature")),c=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:c?[c]:[o,s].filter(Boolean),buttons:i.filter(u=>!cn(u))}}function ts(e,t){let n=e.primary_enabled==null||Nt(e.primary_enabled),i=[];if(n&&e.show_state!==!1&&(e.entity||e.state!=null||e.statistics)){let a=e.name??t.states[e.entity]?.attributes.friendly_name,r=e.show_name!==!1&&(e.variant==="strip"||e.variant==="heading"&&!e.title||e.title&&e.title!==a);i.push({...e,label:r?a:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[a,r]of(Array.isArray(e.information)?e.information:[]).entries())if(r&&typeof r=="object"&&(r.enabled==null||Nt(r.enabled))&&ke(t,r.visibility,r.entity)&&i.push({...r,label:r.name,slot:a+2}),i.filter(o=>!o.primary).length===2)break;return i}function _r(e,t){let n=e.states[t.entity],i=n?.attributes||{},a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||Te(e,t.entity)),o=[a&&(i.media_artist||i.media_series_title),i.source,Pe(e,t.secondary,t.entity).text],s=new Set([String(r).trim().toLowerCase()]),l=o.flatMap(d=>d?String(d).split("·"):[]).map(d=>d.trim()).filter(d=>{let c=d.toLowerCase();return!d||s.has(c)?!1:(s.add(c),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function ii(e,t,n,i){let a=t.states[n],r=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,a?.attributes?.icon,a?.attributes?.entity_picture]);r!==e._artKey&&(e._artKey=r,e.replaceChildren(Fe(t,n,i))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=a)}function ns(e){let t=_("style");t.textContent=yr;let n=_("ha-card"),i=_("button","surface",n),a=_("div","body",n),r=_("div","header",a),o=_("div","glyph",r),s=_("div","name",r),l=_("span","title-detail",r),d=_("div","metrics",a),c=_("button","detail",a),u=_("div","art",a),h=_("div","art-inner",u),m=_("button","art-trigger",u),g=_("div","badges",r),f=_("div","alert",a),b=_("div","footer",n),x=_("div","commands",b),w=_("div","native",b),A=_("div","progress",n),M=_("span","elapsed",A),N=_("progress","",A),S=_("span","total",A),z={root:e,card:n,surface:i,body:a,header:r,glyph:o,name:s,titleDetail:l,metrics:d,detail:c,artwork:u,artInner:h,artButton:m,badges:g,alert:f,footer:b,commands:x,native:w,progress:A,elapsed:M,bar:N,total:S,rows:new Map,subs:new Map};return e.replaceChildren(t,n),Lt.set(e,z),z}function wr(e,t,n,i){let a=Lt.get(e);(!a||a.card.parentNode!==e)&&(dn(e),a=ns(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1||t.room_hover===!1),r.style.setProperty("--accent",$(t.color));let o=$(t.border_color,"");r.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";Nt(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",s||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=le(t),d=ce(n,t,l);return a.alert.replaceChildren(...d?[d]:[]),a.badges.classList.toggle("with-alert",!!d),ye(r,n,t,l),mt(a.surface,a,t.entity,t,sn(t.entity)?it:Ve),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function kr(e,t,n){let{config:i,hass:a}=e;W(e.name,t),W(e.titleDetail,i.title_detail??""),e.titleDetail.hidden=!i.title_detail,e.glyph.hidden=!n,n&&(ii(e.glyph,a,i.entity,{icon:i.icon}),Le(e.glyph,i,a,i.entity)),e.header.hidden=!t&&!n&&e.badges.hidden}function Sr(e,t,n){let{hass:i,config:a}=e;if(n){ii(e.artInner,i,a.entity,t);let s=e.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=B(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function is(e){let t=_("div","metric"),n=_("div","label",t),i=_("button","value",t),a=_("span","metric-icon",i),r=e.cls==="room-temperature"?_("span","temperature-reading",i):i,o=_("span","number",r),s=_("span","unit",r),l=_("button","detail",t),d=_("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:o,unit:s,detail:l,inline:d}}function rs(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function xr(e,t,n){let i=Math.max(0,Math.min(6,Math.trunc(B(t.decimals)??2)));return{value:n===null?"—":new Intl.NumberFormat(e.locale?.language||e.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(n),unit:n===null?"":t.unit||""}}function pt(e,t,n,i){let{hass:a}=t,r;n.statistics?r=xr(a,n.statistics,ti(ut(n.statistics),i)):r=n.state!=null?rs(n.state,n.unit):We(a,n.entity,n.attribute,n.precision);let o=n.unit??r.unit,s=o;if(n.cls==="room-temperature"){let c=r.text??n.state;o&&(s=typeof c=="string"&&c.startsWith(r.value)&&c.endsWith(o)?c.slice(r.value.length):" "+o),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}W(e.number,r.value),W(e.unit,s),e.unit.hidden=!s;let l=n.tap_action??(sn(n.entity)?it:Ve);mt(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(sn(n.entity)?it:Ve)},l),e.value.setAttribute("aria-label",[n.label,r.value,o].filter(Boolean).join(" "));let d=Pe(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let c=xr(a,n.secondary_statistics,ti(ut(n.secondary_statistics),e.secondaryValid?i:null));d.text=[c.value,c.unit].filter(Boolean).join(" ")}vr(e.detail,d.text,t.config.secondary_bold),e.detail.hidden=!d.text,mt(e.detail,t,d.entity||n.entity,{},d.entity?it:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function ri(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),W(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(pe(n.icon))),Le(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,pt(e,t,n,null);return}let a=ut(n.statistics),r=ut(n.secondary_statistics);if(!a){e.request=null,pt(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:a.ids,d=Date.now(),c;try{c=Me(d,o)}catch{e.request=null,pt(e,t,n,null);return}let u=JSON.stringify([i.user?.id,o,c,l]),h=i.connection||i;if((e.statisticsKey!==u||e.connection!==h)&&(e.statisticsKey=u,e.connection=h,e.changes=null),document.hidden){pt(e,t,n,e.changes);return}let m=on(i,l,o,d);e.request!==m&&(e.request=m,m.then(g=>{if(!(e.request!==m||!e.el.isConnected||Lt.get(t.root)!==t)){if(Me(Date.now(),o)!==c){ri(e,t,e.item);return}e.changes=g,pt(e,t,e.item,g)}})),pt(e,t,n,e.changes)}function as(e){let t=[...e.rows.values()].some(n=>ut(n.item?.statistics));t!==!!e.refreshStatistics&&(t?(e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!document.hidden){for(let n of e.rows.values())n.item.statistics&&ri(n,e,n.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics),document.hidden||(e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10))):Ar(e))}function Ar(e){clearTimeout(e.statisticsTimer),e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function Cr(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function zr(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let o=e.rows.get(r);o||e.rows.set(r,o=is(i)),Cr(e.metrics,o.el,a),ri(o,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));as(e),e.metrics.hidden=t.length===0}function os(e,t){let n=t.sub_button_type==="select"||t.type==="select";if(n)return{...Ge(e.root.host),selector:n};let i=_("button","sub"),a=_("span","glyph",i),r=_("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function ss(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],o=n.name??r?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",o||"Commande"),a.title=o,e.selector){e.update(i,n.entity,o,s,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!Yo(r.state):Nt(n.active),d=n.type==="badge"||Ye(n,"room-status"),c=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",c),c==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let u=[];!d&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&u.push(o),!d&&(n.show_state||n.show_attribute||n.attribute)&&u.push(Ze(i,n.entity,n)),W(e.caption,u.join(" ")),e.caption.hidden=!u.length,e.glyph.hidden=n.show_icon===!1,ii(e.glyph,i,n.entity,{icon:n.icon});let h=t.config.room_auto_colors!==!1&&l&&r?.attributes?.rgb_color,m=Array.isArray(h)&&h.length===3&&h.every(Number.isFinite)?"rgb("+h.join(",")+")":void 0,g=n.color||m||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",$(g)),Le(e.glyph,{...n,color:g,show_background:!d&&n.show_background!==!1},i,n.entity);let f=$(n.icon_outline_color,"");e.glyph.style.webkitTextStroke=f?"1.5px "+f:"";let b=c==="switch"?{action:"toggle"}:sn(n.entity)?it:Ve;mt(a,t,n.entity,n,b),s&&(a.disabled=!0),a.dataset.disabled=String(s),s&&Q(a,i,t.root.host,n.entity,{tap_action:Ve,hold_action:Ve,double_tap_action:Ve})}function Er(e,t,n){let i=new Set,a=new Map;for(let r of t){let o=n(r,a);if(!o)continue;let s=r.index;i.add(s);let l=e.subs.get(s),d=r.sub_button_type==="select"||r.type==="select";(!l||l.selector!==d)&&(l?.el.remove(),l=os(e,r),e.subs.set(s,l));let c=a.get(o)||0;Cr(o,l.el,c),ss(l,e,r),a.set(o,c+1)}for(let[r,o]of e.subs)i.has(r)||(o.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function Mr(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=Gt(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function ai(e,t){let n=e.config,a=t&&n.media_layout==="aligned"&&n.media_progress===!0&&_r(e.hass,n).active?nn(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,o=t?null:B(n.progress?.value);e.progress.hidden=!r&&o===null,e.elapsed.hidden=e.total.hidden=!r,r?(W(e.elapsed,qe(r.position)),W(e.total,qe(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",qe(r.position)+" / "+qe(r.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=$(n.progress?.color,"var(--accent)"),r?.ticking&&!e.tick?e.tick=setInterval(()=>{e.root.host.isConnected?ai(e,!0):(clearInterval(e.tick),e.tick=null)},1e3):!r?.ticking&&e.tick&&(clearInterval(e.tick),e.tick=null)}function Lr(e,t,n){let i=wr(e,t,n,"room"),a=es(t,n),r=Math.max(1,Math.min(6,Math.round(B(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),i.card.classList.toggle("state-value",Nt(t.room_state_as_value)),Sr(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0;let o=$(t.icon_border_color,"");i.artInner.style.boxShadow=o?"inset 0 0 0 2px "+o:"",zr(i,a.metrics);let s=Pe(n,t.secondary,t.entity);vr(i.detail,s.text,t.secondary_bold),i.detail.hidden=!s.text,mt(i.detail,i,s.entity,{},s.entity?it:Ve);let l=t.room_measures_position==="header"&&!a.illustrated&&!s.text&&!a.metrics.some(h=>h.cls==="state");i.metrics.classList.toggle("in-header",l),i.header.classList.toggle("with-metrics",l);let d=Er(i,a.buttons,h=>h.type==="badge"||Ye(h,"room-status")?i.badges:i.commands),c=Math.ceil((d.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let u=Math.max(0,c-(l?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+u+"px)":(s.text?180:156)+u+"px",i.footer.classList.toggle("divider",t.room_show_divider!==!1),i.footer.hidden=i.commands.hidden,kr(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),Mr(i,!1),ai(i,!1)}function Nr(e,t,n){let i=wr(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&["heading","strip"].includes(t.variant)?t.variant:"classic";i.card.classList.add(r),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(a){let m=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(m);let g=_r(n,t),f=n.states[t.entity]?.attributes.entity_picture,b=m==="classic"||g.active;b?m==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):o={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let x=b&&o.illustration?.media_artwork===!0&&typeof f=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(f)&&!/[\x00-\x1f\x7f]/.test(f)?f:"";i.card.classList.toggle("art-tint",!!x),i.card.style.setProperty("--media-image",x?"url("+JSON.stringify(x)+")":"none"),s=[{entity:t.entity,state:g.title,secondary:g.detail,tap_action:t.value_tap_action,slot:1}]}else s=ts(t,n);let l=!!(o.illustration||o.image);Sr(i,o,r!=="strip"&&l),i.artButton.hidden=!0,zr(i,s);let d=Tt(t).filter(m=>ke(n,m.visibility??m.conditions,m.entity)),c=a&&d.find(m=>Ye(m,"signature-media-open"));c&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=c.index,i.artButton.setAttribute("aria-label",c.name||"Détails"),mt(i.artButton,i,c.entity,c,it)):delete i.artButton.dataset.pinIndex,Er(i,d,(m,g)=>m===c&&!i.artwork.hidden?null:m.type==="badge"?i.badges:r==="strip"&&m.column?i.rows.get(Number(m.column))?.inline:(g.get(i.commands)||0)<3?i.commands:null);let u=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",h=r==="classic"||r==="heading"&&!s.some(m=>m.primary);kr(i,t.title||(h?u:""),!1),Mr(i,a),ai(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function dn(e){let t=Lt.get(e);if(t){Lt.delete(e),Ar(t);for(let n of t.rows.values())n.request=null;clearInterval(t.tick),t.nativeControls?.dispose()}}var Tr=new WeakMap;function Qe(e,t){Tr.set(e,t),JSON.stringify(e.data)!==JSON.stringify(t)&&(e.data=structuredClone(t))}function ht(e){return Tr.get(e)??{}}var ee=(e,t,n={text:{}})=>({fr:e,en:t,selector:n}),me=(e,t)=>ee(e,t,{boolean:{}}),ve=(e,t,n,i,a=1)=>ee(e,t,{number:{mode:"box",...n==null?{}:{min:n},...i==null?{}:{max:i},step:a}}),He=(e,t)=>ee(e,t,{object:{}}),un=(e,t)=>ee(e,t,{entity:{}}),ft=(e,t)=>ee(e,t,{text:{multiline:!0}}),rt=(e,t,n)=>({fr:e,en:t,options:n}),Pr={show_name:me("Afficher le nom","Show name"),show_icon:me("Afficher l’icône","Show icon"),show_background:me("Afficher le fond","Show background"),hover:me("Effet au survol","Hover effect"),state:ft("Valeur personnalisée ou Jinja","Custom value or Jinja"),precision:ve("Décimales","Decimal places",0,6),fixed_precision:me("Garder les zéros après la virgule","Keep trailing zeros"),numeric_only:me("Afficher un tiret si la valeur est indisponible","Use a dash for unavailable readings"),icon_color:ee("Couleur de l’icône","Icon color"),background:ee("Couleur du fond","Background color"),border_color:ee("Couleur de bordure","Border color"),icon_border_color:ee("Couleur de bordure de l’icône","Icon border color"),icon_opacity:ve("Opacité de l’icône","Icon opacity",0,1,.05),icon_opacity_unavailable:ve("Opacité si indisponible","Unavailable opacity",0,1,.05),opacity:ve("Opacité","Opacity",0,1,.05),color_background:me("Teinter le fond","Tint the background"),multiline:me("Texte sur plusieurs lignes","Wrap text"),secondary_bold:me("Autoriser le gras dans le texte secondaire","Allow bold secondary text"),value_background:me("Afficher le fond de la valeur","Show value background"),name_lines:ve("Lignes du nom","Name lines",1,2),flat_button_padding:ve("Marge des commandes sans fond (px)","Flat control padding (px)",0,8),subtitle:ft("Libellé secondaire","Subtitle"),presence_indicators:me("Afficher les avatars et leur point de présence","Show avatars and presence indicators"),commands_only:me("Afficher uniquement les commandes","Show commands only"),sub_button_columns:ve("Colonnes de commandes","Control columns",1,12),sub_button_layout:rt("Disposition des boutons","Button layout",[["inline","En ligne","Inline"],["below","Sous la valeur","Below"],["responsive","Sous la valeur sur petit écran","Below on narrow screens"]]),control_layout:rt("Disposition des commandes intégrées","Built-in control layout",[["inline","En ligne","Inline"],["stacked","Sous le titre","Below the title"]]),sub_buttons_position:rt("Ordre des commandes","Control order",[["start","Avant les commandes intégrées","Before built-in controls"],["end","Après les commandes intégrées","After built-in controls"]]),art_align:rt("Cadrage de l’illustration","Artwork alignment",[["default","Par défaut","Default"],["center","Centrée","Centered"]]),card_only_action:me("Utiliser l’action de la carte entière","Use only the card action"),progress_max:ve("Maximum de la progression","Progress maximum",.01,null,"any"),icon_rgb:me("Reprendre la couleur de la lumière","Use the light color"),icon_rgb_outline:me("Contour pour les couleurs peu contrastées","Outline low-contrast colors"),text_value_size:ve("Taille de la valeur textuelle (px)","Text value size (px)",10,32),secondary_swatch_attribute:ee("Attribut de couleur du texte secondaire","Secondary color attribute"),secondary_swatch_empty_attribute:ee("Attribut signalant l’absence de couleur","Attribute signaling that the color is absent"),secondary_prefix:ee("Préfixe secondaire","Secondary prefix"),secondary_suffix:ee("Suffixe secondaire","Secondary suffix"),title:ee("Titre","Title"),title_detail:ee("Texte à côté du titre","Text next to title"),muted:me("Masquer le fond du panneau","Hide panel background"),metric_icon:ee("Icône de la valeur","Reading icon",{icon:{}}),value_tap_action:ee("Appui sur la valeur","Value tap",{ui_action:{}}),header_buttons:rt("Style des boutons","Button style",[["standard","Pastilles","Pills"],["tiles","Tuiles","Tiles"]]),feedback_entity:un("Horodatage du retour visuel","Feedback timestamp"),feedback_seconds:ve("Durée du retour visuel (s)","Feedback duration (s)",1),feedback_color:ee("Couleur du retour visuel","Feedback color"),badge_start:ft("Compteur à gauche","Badge at start"),badge_end:ft("Compteur à droite","Badge at end"),badge_start_color:ee("Couleur du compteur à gauche","Start badge color"),badge_end_color:ee("Couleur du compteur à droite","End badge color"),group_name:ee("Groupe de commandes","Control group"),width:ve("Largeur (px)","Width (px)",1),column:ve("Colonne","Column",1,6),active:ft("État actif ou Jinja","Active state or Jinja"),disabled:ft("Désactivation ou Jinja","Disabled state or Jinja"),selection_entity:un("Entité indiquant la scène active","Active scene entity"),selection_light:un("Lumière associée","Associated light"),selection_value:ee("État attendu pour cette scène","Expected value for this scene"),light_reading:rt("Valeur de la lumière","Light reading",[["default","État de la lumière","Light state"],["brightness","Luminosité en %","Brightness percentage"]]),enabled:me("Activer","Enabled"),range:He("Curseur","Slider"),fill:He("Remplissage proportionnel","Proportional fill"),color_thresholds:He("Seuils de couleur","Color thresholds"),icon_actions:He("Actions de l’icône","Icon actions"),illustration:He("Illustration avancée","Advanced artwork"),statistics:He("Statistiques","Statistics"),secondary_statistics:He("Statistiques secondaires","Secondary statistics"),hide:He("Commandes multimédias masquées","Hidden media controls"),alert_manager:He("Sources, style et exceptions des alertes","Alert sources, appearance and overrides"),min:ve("Minimum","Minimum",null,null,"any"),max:ve("Maximum","Maximum",null,null,"any"),step:ve("Pas","Step",1e-6,null,"any"),unit:ee("Unité","Unit"),label:ee("Libellé accessible","Accessible label"),end_value:ee("Libellé du dernier cran","Final step label"),reference_entity:un("Entité de référence","Reference entity"),value:ve("Valeur","Value",null,null,"any"),transition:rt("Transition","Transition",[["smooth","Progressive","Smooth"],["hard","Par paliers","Stepped"]]),threshold_background:me("Teinter le fond","Tint the background")},pn=["show_name","show_icon","show_state","state","image_url","color","icon_color","icon_opacity","icon_opacity_unavailable","hover"],oi=["attribute","precision","color_thresholds"],si=["secondary_entity","secondary_attribute","secondary_text","secondary_prefix","secondary_suffix"],jr={compact:[...pn,...oi,...si,"icon_rgb","icon_rgb_outline","icon_border_color","border_color","color_background","name_lines","multiline","secondary_bold","value_background","text_value_size","secondary_swatch_attribute","secondary_swatch_empty_attribute"],square:[...pn,...oi,...si,"art_align","card_only_action","border_color","color_background","progress_max"],room:[...pn,"border_color"],panel:[...pn,...oi,...si,"title","title_detail","metric_icon","muted","statistics","secondary_statistics","hide"],header:["show_icon","color","icon_color","icon_opacity","header_buttons"],hue:["show_name","show_icon","show_state","state","color","icon_color"]};var Fr={path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_mode:["Disposition","Arrangement"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],footer_width:["Largeur de la barre (px)","Bar width (px)"],footer_bottom_offset:["Marge inférieure (px)","Bottom offset (px)"],mobile_margin:["Marge mobile (px)","Mobile margin (px)"],mode:["Mode éclairage","Light mode"],selected:["Sélection","Selected"],palette:["Palette","Palette"],lights:["Lumières","Lights"],scenes:["Scènes","Scenes"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},Ir=(e,t,n)=>[e,t,n],Pt=(...e)=>e.map(t=>Array.isArray(t)?Ir(...t):Ir(t,t,t)),Or={room_mode:Pt(["classic","Classique","Classic"],["illustrated","Illustrée","Illustrated"]),media_layout:Pt(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:Pt(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"],["popup","Groupe de lumières","Light group"])};function Br(e,t){switch(e){case"room":return["room_mode","room_control_columns"];case"panel":return t.entity?.startsWith("media_player.")?t.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",Pt(["classic","Classique","Classic"],["heading","Titre","Heading"],["strip","Bandeau","Strip"])],"information"];case"header":return[["variant",Pt(["page","Page","Page"],["section","Section","Section"])]];case"navigation":return["footer_width","footer_bottom_offset","mobile_margin"];case"hue":return["mode",...t.mode==="popup"?["lights","scenes"]:t.mode==="scene"?["palette","selected","selection_entity","selection_value","selection_light"]:t.mode==="light"?["light_reading"]:[]];default:return[]}}function gt(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(a/2**(8*o))&255);let r=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let b=0;b<16;b++){let x=o+b*4;s[b]=i[x]<<24|i[x+1]<<16|i[x+2]<<8|i[x+3]}for(let b=16;b<64;b++){let x=s[b-15],w=s[b-2],A=r(x,7)^r(x,18)^x>>>3,M=r(w,17)^r(w,19)^w>>>10;s[b]=s[b-16]+A+s[b-7]+M>>>0}let[l,d,c,u,h,m,g,f]=n;for(let b=0;b<64;b++){let x=r(h,6)^r(h,11)^r(h,25),w=h&m^~h&g,A=f+x+w+t[b]+s[b]>>>0,M=r(l,2)^r(l,13)^r(l,22),N=l&d^l&c^d&c,S=M+N>>>0;f=g,g=m,m=h,h=u+A>>>0,u=c,c=d,d=l,l=A+S>>>0}[l,d,c,u,h,m,g,f].forEach((b,x)=>{n[x]=n[x]+b>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var ls={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function cs(e,t){let n={...e&&typeof e=="object"?e:{},...t};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=gt(String(n.code))),delete n.code,delete n.new_code,n}function Rr(e,t){let n=new Map(e.map(i=>[i.value,i]));for(let i of t)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var Dr=e=>Array.isArray(e)?e.map(String):[],li=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._input&&this._value?.code_hash!==t?.code_hash&&(this._input.value=""),this._value=t,this._render()}set cardConfig(t){this._cardConfig=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let t=document.createElement("ha-form");t.computeLabel=d=>d.label,t.addEventListener("value-changed",d=>{if(d.stopPropagation(),d.target!==t)return;let c={},u=ht(t);for(let h of t.schema){let m=h.name,g=d.detail.value[m]??(h.selector.select?.multiple?[]:u[m]);JSON.stringify(g)!==JSON.stringify(u[m])&&(c[m]=g)}Object.keys(c).length&&this._emit(c)}),this._form=t;let n=document.createElement("label"),i=document.createElement("span"),a=document.createElement("input");a.type="password",a.autocomplete="new-password",a.inputMode="numeric",a.addEventListener("input",()=>this._updateCode()),n.append(i,a);let r=document.createElement("button");r.type="button",r.addEventListener("click",()=>{if(!/^[0-9]+$/.test(a.value))return;let d=gt(a.value);a.value="",this._emit({code_hash:d})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,r,o);let l=document.createElement("style");l.textContent=":host{display:block}div{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end}div[hidden]{display:none}label{display:grid;gap:4px}input,button{box-sizing:border-box;min-height:44px;border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;color:var(--primary-text-color);background:var(--secondary-background-color);font:inherit}input{width:100%}button{cursor:pointer}button:disabled{opacity:.55}span[role=status]{grid-column:1/-1;color:var(--secondary-text-color);font-size:.875em}",this.shadowRoot.append(l,t,s),Object.assign(this,{_controls:s,_input:a,_inputLabel:i,_save:r,_status:o})}_emit(t){this._value=cs(this._value,t),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let t=this._hass,n=t.user?.id;if(this._connection===t.connection&&this._user===n&&this._admin===t.user?.is_admin||(this._connection=t.connection,this._user=n,this._admin=t.user?.is_admin,this._users=[],!this._admin||!t.callWS))return;let i=t.connection;t.callWS({type:"config/auth/list"}).then(a=>{this._connection!==i||this._user!==n||!this._admin||(this._users=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{})}_updateCode(){let t=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=t?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:t?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let t=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",a=this._words=ls[i],r=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:a.enabled,selector:{boolean:{}}}],s={enabled:r};if(r){this._loadUsers();let d=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:a.scope,selector:{select:{options:[{value:"card",label:a.card},{value:"sub_buttons",label:a.buttons}]}}}),s.scope=d,d==="sub_buttons"){let h=this._cardConfig||{},m=h.sub_buttons??h.items??h.sub_button,f=(Array.isArray(m)?m:[...m?.main||[],...m?.bottom||[]]).flatMap(b=>b?.buttons??b?.group??[b]).map((b,x)=>{let w=typeof b=="string"?b:b?.entity,A=b?.name||this._hass.states?.[w]?.attributes?.friendly_name||w||a.button;return{value:String(x+1),label:x+1+" · "+A}});s.sub_buttons=Dr(n.sub_buttons),o.push({name:"sub_buttons",label:a.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:Rr(f,s.sub_buttons)}}})}let c=this._hass.user,u=this._users?.length?this._users:c?.id?[{value:c.id,label:c.name||c.id}]:[];s.users=Dr(n.users),o.push({name:"users",label:a.users,selector:{select:{multiple:!0,custom_value:!0,options:Rr(u,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,t.schema=o),Qe(t,s),t.hass=this._hass,this._controls.hidden=!r,r||(this._input.value=""),this._inputLabel.textContent=a.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",li);var ds={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},ui=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function ge(e,t,n){return{name:e,label:t,selector:n}}var Wr=e=>({select:{options:e}}),qr={ui_action:{default_action:"none"}},ci=e=>({number:{min:e,max:86400,mode:"box",unit_of_measurement:"s"}});function $r(e,t,n){let i=new Map(t.map(a=>[a.value,a]));for(let a of Array.isArray(n)?n:[])i.has(a)||i.set(a,{value:a,label:a});return ge("users",e.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function us(e,t,n){let i=[ge("enabled",t.rule_enabled,{boolean:{}}),ge("name",t.name,{text:{}}),$r(t,n,e.users),ge("trigger",t.trigger,Wr(["template","event","idle"].map(a=>({value:a,label:t[a]}))))];return e.trigger==="template"&&i.push(ge("template",t.template,{template:{}}),ge("on_change",t.on_change,{boolean:{}}),ge("fire_on_load",t.fire_on_load,{boolean:{}})),e.trigger==="event"&&i.push(ge("event_type",t.event_type,{text:{}}),ge("event_data",t.event_data,{object:{}})),e.trigger==="idle"&&i.push(ge("seconds",t.seconds,ci(1))),i.push(ge("action",t.action,qr),ge("delay",t.delay,ci(0)),ge("return_after",t.return_after,ci(0))),e.trigger==="template"&&i.push(ge("return_on_false",t.return_on_false,{boolean:{}})),(Number(e.return_after)>0||e.return_on_false||e.return_action||e.return_mode==="action")&&(i.push(ge("return_mode",t.return_mode,Wr([{value:"previous",label:t.previous},{value:"action",label:t.custom}]))),Kr(e)==="action"&&i.push(ge("return_action",t.return_action,qr))),i}function Kr(e){return e.return_mode==="previous"?"previous":e.return_mode==="action"||e.return_action?"action":"previous"}function Vr(e,t,n,i){ui(e.schema,n)||(e.schema=n);let a={};for(let{name:r}of n)i[r]!==void 0&&(a[r]=i[r]);Qe(e,a),e.hass=t}function Hr(e){let t=document.createElement("ha-form");return t.computeLabel=n=>n.label,t.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==t||!n.detail?.value)return;let i={},a=ht(t);for(let{name:r}of t.schema){let o=n.detail.value[r];ui(o,a[r])||(i[r]=o)}Object.keys(i).length&&e(i)}),t}function Ur(e,t){let n={...e};for(let[i,a]of Object.entries(t))a===void 0||a===""||a===null?delete n[i]:n[i]=a;return n}var di=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(t){this._value=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}_emit(t){ui(this._value,t)||(this._value=t,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(t){this._emit({...this._value,rules:t})}_build(){let t=document.createElement("style");t.textContent=":host{display:block}details{margin:8px 0;padding:8px;border:1px solid var(--divider-color,#888);border-radius:8px}summary{cursor:pointer;min-height:32px;line-height:32px}button{cursor:pointer;font:inherit;color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;min-height:40px}button:disabled{opacity:.5}.actions{display:flex;flex-wrap:wrap;gap:4px;margin-block:8px}",this._global=Hr(n=>this._emit(Ur(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(t,this._global,this._list,this._add)}_createRow(){let t=document.createElement("details"),n=document.createElement("summary"),i={row:t,summary:n};i.form=Hr(r=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=Ur(o[s],r),this._updateRules(o))});let a=document.createElement("div");a.className="actions";for(let r of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let d=l+(r==="up"?-1:1);r==="remove"?s.splice(l,1):d>=0&&d<s.length&&([s[l],s[d]]=[s[d],s[l]]),this._updateRules(s),r!=="remove"&&(i.row.open=!1,this._rows[d].row.open=!0,this._rows[d].summary.focus())}),a.append(o),i[r]=o}t.append(n,i.form,a),this._list.append(t),this._rows.push(i)}_loadAccounts(){let{user:t,connection:n,callWS:i}=this._hass;this._identity===t?.id&&this._admin===t?.is_admin&&this._connection===n||(Object.assign(this,{_identity:t?.id,_admin:t?.is_admin,_connection:n}),this._accounts=t?.id?[{value:t.id,label:t.name||t.id}]:[],!(!t?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(a=>{this._identity!==t.id||this._connection!==n||!this._admin||(this._accounts=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let t=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=ds[t],i=!!this._value&&this._value.enabled!==!1,a=[ge("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),a.push($r(n,this._accounts,this._value.users))),Vr(this._global,this._hass,a,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let r=this._rules();for(;this._rows.length<r.length;)this._createRow();for(;this._rows.length>r.length;)this._rows.pop().row.remove();r.forEach((o,s)=>{let l=o||{},d=this._rows[s];d.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let c of["up","down","remove"])d[c].textContent=n[c];d.up.disabled=s===0,d.down.disabled=s===r.length-1,Vr(d.form,this._hass,us(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:Kr(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",di);var Jr=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),mn=e=>!!(e&&typeof e=="object"&&!Array.isArray(e)),hn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),ps=(e,t)=>Object.hasOwn(e??{},t),pi=e=>e==null||e==="",hi={text:{}},xt={entity:{}},ms={entity:{multiple:!0}},at={boolean:{}},mi={ui_action:{}},_e=(e,t,n=1)=>({number:{mode:"box",...e==null?{}:{min:e},...t==null?{}:{max:t},step:n}}),bt=(e,t=!1)=>({choices:e,multiple:t}),O=(e,t,n,i=hi,a={})=>({name:e,fr:t,en:n,selector:i,...a}),fi=[["apparent_temperature","Ressenti","Feels like"],["humidity","Humidité","Humidity"],["pressure","Pression","Pressure"],["wind_speed","Vent","Wind speed"],["wind_gust_speed","Rafales","Wind gusts"],["wind_bearing","Direction du vent","Wind direction"],["precipitation","Précipitations","Precipitation"],["uv_index","Indice UV","UV index"]],hs=new Set(fi.map(([e])=>e));function Ue(e,t,n,i,a){return{id:e,fr:t,en:n,scope:i,fields:a}}var yt=[],fs=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],gs=[O("enabled","Afficher cet emplacement","Show this slot",at,{kind:"slot_enabled"}),O("name","Nom","Name"),O("icon","Icône","Icon",{icon:{}}),O("color","Couleur","Color"),O("primary_entity","Entité principale","Primary entity",xt,{key:"primary",kind:"entity_src"}),O("primary_text","Valeur principale en texte ou modèle","Primary text or template",hi,{key:"primary",kind:"text_src"}),O("primary_unit","Unité principale","Primary unit"),O("primary_precision","Décimales de la valeur principale","Primary decimals",_e(0,6)),O("secondary_entity","Entité secondaire","Secondary entity",xt,{key:"secondary",kind:"entity_src"}),O("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",hi,{key:"secondary",kind:"text_src"}),O("secondary_unit","Unité secondaire","Secondary unit"),O("secondary_precision","Décimales de la valeur secondaire","Secondary decimals",_e(0,6)),O("flow_entity","Entité contrôlant les flèches","Entity controlling arrows",xt),O("flow_unit","Unité du flux","Flow unit"),O("invert_flow","Inverser le sens du flux","Reverse flow direction",at,{fallback:!1}),O("animate","Animer les flèches","Animate arrows",at,{fallback:!0}),O("tap_action","Appui sur le bloc","Slot tap action",mi),O("primary_tap_action","Appui sur la valeur principale","Primary tap action",mi),O("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",mi)],bs=[["imports","Import depuis le réseau","Grid imports"],["solar","Production solaire","Solar generation"],["discharges","Décharge des batteries","Battery discharge"],["charges","Charge des batteries","Battery charging"],["exports","Injection vers le réseau","Grid exports"]];function ys(e){switch(e){case"flow":return[Ue("main","","",yt,[O("height","Hauteur à trois rangées (px)","Three-row height (px)",_e(280,600)),O("deadband","Seuil minimal d’animation","Animation deadband",_e(0,null,"any"))]),...fs.map(([t,n],i)=>Ue("slot"+(i+1),i+1+" · "+t,i+1+" · "+n,["slots",String(i+1)],gs))];case"daily_history":return[Ue("main","","",yt,[O("days","Nombre de jours","Days",_e(1,366)),O("visible_rows","Lignes visibles","Visible rows",_e(1,366)),O("positive_only","Valeurs positives uniquement","Positive values only",at),O("date_label","Titre de la colonne de date","Date column title"),O("value_label","Titre de la colonne de valeur","Value column title"),O("unit","Unité","Unit"),O("units","Conversion des unités Recorder","Recorder unit conversion",{object:{}}),O("popup","Fragment de la popup","Popup hash")])];case"energy_balance":return[Ue("main","","",yt,[...bs.map(([t,n,i])=>O(t,n,i,ms)),O("unit","Unité des compteurs","Counter unit"),O("time_zone","Fuseau horaire","Time zone")]),...[["Réseau","Grid"],["Solaire","Solar"],["Batterie","Battery"]].map(([t,n],i)=>Ue("segment"+i,t,n,["segments",i],[O("name","Libellé","Label"),O("color","Couleur","Color")]))];case"weather":return[Ue("main","","",yt,[O("presentation","Présentation météo","Forecast display",bt([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),O("forecast_type","Période","Forecast type",bt([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),O("count","Nombre de prévisions","Number of forecasts",_e(1,12)),O("precision","Décimales des prévisions","Forecast decimals",_e(0,1)),O("strip_height","Hauteur du bandeau (px)","Strip height (px)",_e(40,140),{when:t=>(t.presentation??"strip")==="strip"}),O("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:t=>(t.presentation??"strip")==="strip"}),O("show_clock","Afficher l’heure et la date","Show clock and date",at,{fallback:!0,when:t=>(t.presentation??"strip")==="strip"}),O("show_current","Conditions actuelles","Current conditions",bt([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:t=>(t.presentation??"strip")!=="strip"}),O("show_details","Afficher le détail sélectionné","Show selected forecast detail",at,{fallback:!0,when:t=>(t.presentation??"strip")!=="strip"})]),Ue("metrics","Mesures actuelles","Current measurements",yt,[O("current_precision","Décimales de la température actuelle","Current temperature decimals",_e(0,2)),O("metric_mode","Sélection des mesures","Metric selection",bt([["auto","Automatique","Automatic"],["list","Liste personnalisée","Custom list"]]),{key:"current_metrics",kind:"metric_mode"}),O("current_metrics","Mesures affichées","Visible measurements",bt(fi,!0),{when:t=>Array.isArray(t.current_metrics)})]),...[["temperature","Température","Temperature"],["condition","Conditions météo","Weather condition"],...fi].map(([t,n,i])=>Ue("local"+t,"Source locale · "+n,"Local source · "+i,["local",t],[O("entity","Entité","Entity",xt),O("attribute","Attribut","Attribute"),O("unit","Unité","Unit"),O("scale","Multiplicateur","Multiplier",_e(null,null,"any")),O("precision","Décimales","Decimal places",_e(0,2))]))];case"wind_rose":return[Ue("main","","",yt,[O("direction_entity","Autre entité de direction (facultatif)","Override direction entity (optional)",xt),O("speed_entity","Entité de vitesse du vent","Wind speed entity",xt),O("hours","Période initiale","Initial period",bt([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24}),O("show_period_buttons","Afficher les boutons de période","Show period buttons",at,{fallback:!0}),O("direction_offset","Correction de direction (°)","Direction offset (°)",_e(null,null,"any")),O("calm_threshold","Seuil de calme","Calm threshold",_e(0,null,"any"),{when:t=>!!t.speed_entity}),O("refresh_interval","Actualisation de l’historique (secondes)","History refresh (seconds)",_e(60,null)),O("color","Couleur des secteurs","Sector color"),O("max_size","Diamètre maximal (px)","Maximum diameter (px)",_e(120,720))])];default:return[]}}function bi(e,t){return t.reduce((n,i)=>n?.[i],e)}function Gr(e,t){let n=bi(e,t);return t[0]==="local"&&typeof n=="string"?{entity:n}:n??{}}function Zr(e,t,n){if(!t.length)return n;let[i,...a]=t,r=Zr(e?.[i],a,n),o=Array.isArray(e)||typeof i=="number"?[...Array.isArray(e)?e:[]]:{...e};return r===void 0&&!Array.isArray(o)?delete o[i]:o[i]=r,o}function xs(e,t,n){let i=e[t.key??t.name];switch(t.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return hn(i)?i:void 0;case"text_src":return hn(i)?void 0:i;case"metric_mode":return Array.isArray(i)?"list":"auto";case"numeric_choice":return String(i??t.fallback);default:return i??t.auto??t.fallback}}function Xr(e,t){let n={},i=Gr(e,t.scope);for(let a of t.fields){if(a.when&&!a.when(e))continue;let r=xs(i,a,bi(e,t.scope)!=null);r!==void 0&&(n[a.name]=r)}return n}function vs(e,t,n){let i=bi(e,t.scope),a=Xr(e,t),r={...Gr(e,t.scope)},o=!1;for(let l of t.fields){if(l.when&&!l.when(e))continue;let d=l.key??l.name,c=n[l.name];if(Jr(a[l.name],c)||!ps(n,l.name)&&(l.fallback!==void 0||l.auto||["metric_mode","tri","slot_enabled"].includes(l.kind)))continue;let u=c;l.kind==="tri"?u=c==="yes"?!0:c==="no"?!1:void 0:l.kind==="metric_mode"?u=c==="list"?[]:void 0:l.kind==="numeric_choice"?u=pi(c)?void 0:Number(c):l.auto&&c===l.auto&&(u=void 0),l.kind==="entity_src"&&!hn(u)&&(u=void 0),!(l.kind==="text_src"&&pi(u)&&hn(r[d]))&&(d==="current_metrics"&&l.name==="current_metrics"&&Array.isArray(c)&&(u=[...c,...(e.current_metrics??[]).filter(h=>!hs.has(h)&&!c.includes(h))]),pi(u)?delete r[d]:r[d]=u,o=!0)}if(!o)return e;t.scope[0]==="local"&&!mn(i)&&Object.keys(r).every(l=>l==="entity")&&(r=r.entity),mn(r)&&!Object.keys(r).length&&(r=void 0);let s=Zr(e,t.scope,r);return t.scope.length&&mn(s[t.scope[0]])&&!Object.keys(s[t.scope[0]]).length&&delete s[t.scope[0]],Jr(e,s)?e:s}var _s=":host { display:block } details { margin:6px 0; border:1px solid var(--divider-color); border-radius:12px; padding:0 12px } summary { min-height:42px; display:list-item; align-content:center; cursor:pointer; font:inherit } ha-form { display:block; margin:4px 0 10px } summary:focus-visible { outline:2px solid var(--primary-color) }";function ws(e,t){let n=e.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,a,r])=>({value:i,label:t==="fr"?a:r}))}}),{name:e.name,label:e[t],selector:n}}var gi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._value=t,this.render()}get value(){return this._value}set hass(t){this._hass=t,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let t=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=be(this._value);if(this.layout!==n||this.language!==t){this.layout=n,this.language=t,this.groups=[];let i=document.createElement("style");i.textContent=_s,this.shadowRoot.replaceChildren(i);for(let a of ys(n))this.addSection(a)}for(let i of this.groups)this.refreshSection(i)}addSection(t){let n=this.shadowRoot,i={sec:t};if(t.id!=="main"){n=document.createElement("details");let a=document.createElement("summary");a.textContent=t[this.language],n.append(a),this.shadowRoot.append(n),n.addEventListener("toggle",()=>this.refreshSection(i)),i.details=n}i.parent=n,this.groups.push(i)}refreshSection(t){let{sec:n,parent:i,details:a}=t;if(a&&(a.hidden=this.layout==="weather"&&(this._value.presentation??"strip")==="strip",a.hidden||!a.open))return;if(!t.form){let d=document.createElement("ha-form");d.computeLabel=c=>c.label,d.addEventListener("value-changed",c=>{if(c.target!==d||(c.stopPropagation(),!mn(c.detail?.value)))return;let u=vs(this._value,n,c.detail.value);u!==this._value&&(this._value=u,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:u},bubbles:!0,composed:!0})))}),i.append(d),t.form=d}let r=t.form,o=n.fields.filter(d=>!d.when||d.when(this._value)),s=o.map(d=>d.name).join("|");s!==t.schemaKey&&(r.schema=o.map(d=>ws(d,this.language)),t.schemaKey=s);let l=Xr(this._value,n);r.hass=this._hass,Qe(r,l)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",gi);var tt=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),et=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),gn=e=>typeof e=="string"&&/\{[{%#]/.test(e);function yi(e,t,n){return typeof e.name=="string"&&e.name.trim()&&!gn(e.name)?e.name:t.states?.[e.entity]?.attributes.friendly_name||e.entity||n}var jt=e=>typeof e=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(e),Qr=["off","idle","standby","unknown","unavailable"],ks=[{condition:"state",state_not:Qr}];function wi(e){return e?.length?tt(e,ks)?"active":tt(e,[{condition:"state",state:"on"}])?"on":tt(e,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function ki(e){return Array.isArray(e.information)?"custom":e.secondary===!1?"none":e.secondary==null?"auto":"custom"}function Si(e){if(Array.isArray(e.information))return e.information;let t=e.secondary;return t==null||t===!1?[]:[et(t)?t:jt(t)?{entity:t}:{text:t}]}function ea(e){return e.illustration!==void 0?"illustration":"image"}function bn(e,t){switch(t){case"alert_badge":return e.alert_manager!==!1&&e.alert_manager?.show_badge!==!1;case"image_url":{let n=e[ea(e)];return et(n)?n.image:n}case"secondary_text":return et(e.secondary)?e.secondary.text:jt(e.secondary)?void 0:e.secondary;case"secondary_entity":return jt(e.secondary)?e.secondary:e.secondary?.entity;case"destination_mode":return e.tap_action&&e.tap_action.action!=="navigate"?"action":"navigate";case"path":return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:e.path;case"temperature_entity":case"humidity_entity":return ni(e,t);case"show_state":return e.show_state??(cn(e)?!0:void 0);case"room_mode":return e.room_mode??(e.illustration||e.image?"illustrated":"classic");case"variant":return e.variant??(be(e)==="header"?"page":"classic");case"media_layout":return e.media_layout??"classic";case"presentation":return e.presentation??"carousel";case"mode":return e.mode??"light";case"secondary_attribute":case"secondary_prefix":case"secondary_suffix":return e.secondary?.[t.slice(10)];case"threshold_background":return e.background!==!1;case"transition":return e.transition??"smooth";case"header_buttons":return e[t]??"standard";case"control_layout":case"sub_button_layout":return e[t]??"inline";case"art_align":case"light_reading":return e[t]??"default";case"activity_information_mode":return ki(e);case"visibility_preset":return wi(e.visibility);case"square_mode":return e.controls==="measure"?"measure":"default";case"controls":return e.controls===!1?"none":["native",void 0].includes(e.controls)?"auto":e.controls;case"type":case"compact_mode":return e[t]??"default";case"value_style":return e[t]??"text";case"control":return e[t]??"auto";case"format":return e[t]??"state";default:return e[t]}}function Oe(e,t,n){n==null||n===""?delete e[t]:e[t]=n}function Ss(e,t,n){if(tt(bn(e,t),n))return e;let i={...e};switch(t){case"alert_badge":{n===!0&&e.alert_manager===!1?delete i.alert_manager:i.alert_manager={...et(e.alert_manager)?e.alert_manager:{},show_badge:n};break}case"image_url":{let a=ea(e);et(e[a])?(i[a]={...e[a]},Oe(i[a],"image",n)):Oe(i,a,n);break}case"destination_mode":n==="action"?(i.tap_action={action:"more-info"},delete i.path):(delete i.tap_action,delete i.path);break;case"path":delete i.path,n?i.tap_action={...e.tap_action,action:"navigate",navigation_path:n}:delete i.tap_action;break;case"secondary_entity":case"secondary_attribute":case"secondary_text":case"secondary_prefix":case"secondary_suffix":{if(!et(e.secondary)&&t==="secondary_text"&&!jt(e.secondary))Oe(i,"secondary",n);else{let a=et(e.secondary)?{...e.secondary}:{};jt(e.secondary)?a.entity=e.secondary:e.secondary!=null&&!et(e.secondary)&&(a.text=e.secondary),Oe(a,t.slice(10),n),Object.keys(a).length?i.secondary=a:delete i.secondary}break}case"temperature_entity":case"humidity_entity":{n?i[t]=n:(delete i[t],ni(i,t)&&(i[t]=null));break}case"threshold_background":Oe(i,"background",n===!1?!1:void 0);break;case"controls":Oe(i,t,n==="auto"?void 0:n==="none"?!1:n);break;case"square_mode":Oe(i,"controls",n==="measure"?"measure":void 0);break;case"activity_information_mode":{delete i.secondary,delete i.information,n==="custom"&&(i.information=Si(e)),n==="none"&&(i.secondary=!1);break}case"visibility_preset":n==="always"?delete i.visibility:n==="active"?i.visibility=[{condition:"state",state_not:[...Qr]}]:(n==="on"||n==="playing")&&(i.visibility=[{condition:"state",state:n}]);break;default:Oe(i,t,n)}return i}var $e={...Fr,destination_mode:["Comportement du bouton","Button behavior"],styles:["CSS personnalisé","Custom CSS"],presentation:["Présentation","Presentation"],entity:["Entité","Entity"],name:["Nom","Name"],icon:["Icône","Icon"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],secondary_attribute:["Attribut secondaire","Secondary attribute"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Bouton dans la tuile","Inline button"],activity_visibility:["Visibilité","Visibility"],activity_information:["Informations","Information"],activity_information_mode:["Informations affichées","Displayed information"],activity_command:["Action du bouton","Button action"],add_information:["Ajouter une information","Add information"],attribute:["Attribut (facultatif)","Attribute (optional)"],prefix:["Préfixe","Prefix"],text:["Texte ou modèle Jinja","Text or Jinja template"],format:["Format","Format"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"]},ta={...Or,destination_mode:[["navigate","Ouvrir une destination","Open a destination"],["action","Exécuter une action","Perform an action"]],presentation:[["carousel","Carrousel","Carousel"],["chips","Résumé compact","Compact summary"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["humidity","Consigne d’humidité","Target humidity"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"]],value_style:[["text","Texte","Text"],["button","Bouton","Button"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"],["action","Action personnalisée","Custom action"]],activity_information_mode:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["custom","Personnalisées","Custom"]],format:[["state","Valeur","Value"],["time","Heure","Time"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function xi(e,t,n){let i=Pr[e],a=n??ta[e]??i?.options,r;return a?r={select:{mode:"dropdown",options:a.map(([o,s,l])=>({value:o,label:t?l:s}))}}:i?.selector?r=i.selector:e==="styles"||e==="text"?r={text:{multiline:!0}}:e==="path"?r={navigation:{}}:e==="entity"||e.endsWith("_entity")?r={entity:{}}:e==="room_control_columns"?r={number:{mode:"box",min:1,max:6,step:1}}:["footer_width","footer_bottom_offset","mobile_margin"].includes(e)?r={number:{mode:"box",min:0}}:e==="lights"?r={entity:{domain:"light",multiple:!0}}:["information","scenes","palette"].includes(e)?r={object:{}}:e==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(e)?r={boolean:{}}:e.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:e,label:$e[e]?.[t]??(t?i?.en:i?.fr)??e,selector:r}}var vi=e=>typeof e=="string"?{entity:e}:e||{},ot=["tap_action","hold_action","double_tap_action"],As=new Set(["show_background","hover","value_background","enabled"]);function Yr(e,t){let n=bn(e,t);if(n!==void 0)return n;let i=be(e);return t==="show_name"?i?!0:!!e.name:t==="show_icon"?i==="square"?!(e.illustration||e.image):void 0:t==="show_state"&&["compact","square","panel"].includes(i)||As.has(t)?!0:void 0}var fn;function Cs(){return customElements.get("ha-form")?Promise.resolve():(fn||(fn=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{fn=void 0})),fn)}var _i;function zs(){return customElements.get("ha-card-conditions-editor")?Promise.resolve():(_i??=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"conditional",conditions:[],card:{type:"markdown",content:""}})).constructor.getConfigElement(),!customElements.get("ha-card-conditions-editor"))throw new Error("Conditions editor unavailable")})().finally(()=>{_i=void 0}),_i)}var Ai=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[]}setConfig(t){tt(this._config,t)||(this._draft=void 0,this._rangeDraft=void 0),this._config=t,this._render()}set hass(t){let n=(t?.language||t?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=t,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{for(let{form:i}of this._forms)i.hass=t;this._custom?.forEach(({element:i})=>{i.hass=t}),this._conditionEditors?.forEach(({editor:i})=>{i.hass=t})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,Cs().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let t=document.createElement("p");t.setAttribute("role","alert"),t.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(t),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(t){tt(this._config,t)||(this._config=t,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0})))}_details(t,n,i){let a=document.createElement("details");a.dataset.key=i,a.open=this._open.has(i);let r=document.createElement("summary");return r.textContent=n,a.append(r),t.append(a),a}_form(t,n,i,a,r={}){let o=document.createElement("ha-form");o.hass=this._hass,o.schema=n.map(s=>Array.isArray(s)?xi(s[0],this._language,s[1]):xi(s,this._language));for(let s of o.schema)s.selector.icon&&gn(i()[s.name])&&(s.selector={text:{multiline:!0}});o.computeLabel=s=>r[s.name]??s.label,o.addEventListener("value-changed",s=>{if(s.stopPropagation(),s.target!==o||!s.detail?.value)return;let l=i(),d=l;for(let{name:c}of o.schema){let u=Yr(l,c),h=s.detail.value[c];h===void 0&&(u===void 0||!Object.hasOwn(ht(o),c))||u==null&&(h===""||h===!1)||tt(u,h)||(d=Ss(d,c,h))}d!==l&&a(d)}),this._forms.push({form:o,read:i}),t.append(o)}_nested(t,n,i,a,r,o){let s=this._details(t,xi(n,this._language).label,i+n),l=()=>a()[n]||{},d=c=>{let u={...a()};Oe(u,n,Object.keys(c).length?c:void 0),r(u)};if(n==="range"){let c=()=>this._rangeDraft??l();this._form(s,o,c,u=>{let h=!!u.entity;try{Vt({...a(),range:u})}catch{h=!1}h?(this._rangeDraft=void 0,d(u)):(this._rangeDraft=u,this._render())}),this._button(s,$e.remove[this._language],()=>{this._rangeDraft=void 0,d({}),this._render()})}else this._form(s,o,l,d);return{group:s,get:l,update:d}}_thresholds(t,n,i,a){let{group:r,get:o,update:s}=this._nested(t,"color_thresholds",n,i,a,["enabled","entity","attribute","transition","threshold_background"]),l=()=>Array.isArray(o().values)?o().values:[],d=c=>{this._structure=void 0,s({...o(),values:c})};for(let[c,u]of l().entries()){let h=this._details(r,String(u.value??c+1),n+"threshold"+c);this._form(h,["value","color"],()=>l()[c],m=>s({...o(),values:l().map((g,f)=>f===c?m:g)})),this._button(h,$e.remove[this._language],()=>d(l().filter((m,g)=>g!==c)),{icon:"mdi:delete-outline"})}this._button(r,this._language?"Add threshold":"Ajouter un seuil",()=>{let c=l().length;d([...l(),{}]);let u=this.shadowRoot.querySelector('details[data-key="'+n+"threshold"+c+'"]');u&&(u.open=!0)})}_button(t,n,i,{icon:a,disabled:r}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!r,o.title=n,a){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=a,o.append(s)}else o.textContent=n;o.addEventListener("click",i),t.append(o)}_roomMeasurements(t,n,i,a){let r=o=>$e[o][this._language];for(let o of["temperature_entity","humidity_entity"]){let s=this._details(t,r(o),o);this._form(s,[o],n,i,{[o]:this._language?"Sensor":"Capteur"});let l=[...a].filter(([,d])=>d===o);for(let[d]of l){let c=()=>vi(this._config.sub_buttons[d]),u=c(),h=l.length===1?s:this._details(s,yi(u,this._hass,r(o)),o+d),m=g=>{let f=[...this._config.sub_buttons];f[d]=g,i({...this._config,sub_buttons:f})};this._form(h,["show_state","icon"],c,m),this._form(this._details(h,r("actions"),o+d+"actions"),ot,c,m)}}}_visibility(t,n,i,a,r=!1){let o=this._details(t,$e.activity_visibility[this._language],n+"visibility");r&&wi(i().visibility)!=="custom"&&this._form(o,["visibility_preset"],i,a);let s=!1,l=async()=>{if(!o.open||s)return;s=!0;try{await zs()}catch{if(o.isConnected){let c=document.createElement("p");c.textContent=this._language?"The conditions editor is unavailable.":"L’éditeur de conditions est indisponible.",o.append(c)}return}if(!o.isConnected)return;let d=document.createElement("ha-card-conditions-editor");d.addEventListener("value-changed",c=>{if(c.target!==d||!Array.isArray(c.detail?.value))return;c.stopPropagation();let u={...i()},h=u.visibility??u.conditions,m=[...c.detail.value];for(let[g,f]of(Array.isArray(h)?h:[h]).entries())f?.condition==="template"&&m.splice(g,0,f);delete u.conditions,Oe(u,"visibility",m.length?m:void 0),a(u)}),o.append(d),this._conditionEditors.push({editor:d,read:i}),this._refreshConditions()};o.addEventListener("toggle",l),l()}_activitySettings(t,n,i,a){let r=s=>$e[s][this._language];this._visibility(t,n,i,a,!0);let o=this._details(t,r("activity_information"),n+"information");if(this._form(o,["activity_information_mode"],i,a),ki(i())==="custom"){let s=()=>Si(i()),l=d=>{let c={...i(),information:d};delete c.secondary,a(c)};for(let[d,c]of s().entries()){let u=c?.entity||i().entity,h=this._hass.states?.[u]?.attributes.friendly_name||u||r("activity_information"),m=this._details(o,h,n+"information"+d),g=()=>s()[d]||{};this._form(m,["entity","attribute","format","prefix","text"],g,f=>{l(s().map((b,x)=>x===d?f:b))}),this._button(m,r("remove"),()=>l(s().filter((f,b)=>b!==d)),{icon:"mdi:delete-outline"})}this._button(o,r("add_information"),()=>{let d=s().length;l([...s(),i().entity?{entity:i().entity}:{}]);let c=this.shadowRoot.querySelector('details[data-key="'+n+"information"+d+'"]');c&&(c.open=!0)})}i().control==="action"&&this._form(this._details(t,r("activity_command"),n+"command"),["name","icon","tap_action"],()=>i().command||{},s=>a({...i(),command:s}))}_refreshConditions(){for(let{editor:t,read:n}of this._conditionEditors??[]){t.hass=this._hass;let i=n().visibility??n().conditions,a=(Array.isArray(i)?i:i?[i]:[]).filter(r=>r?.condition!=="template");tt(t.conditions,a)||(t.conditions=structuredClone(a))}}_list(t,n,i){let a=n==="items"&&be(this._config)==="navigation",r=n==="items"&&!a,o=this._config[n]||[];if(!Array.isArray(o)||o.some(h=>h?.buttons||h?.group)||!r&&!this._config[n]&&this._config.sub_button)return;let s=h=>$e[h][this._language],l=document.createElement("section"),d=document.createElement("h3");d.textContent=s(a?"links":n),l.append(d),t.append(l);let c=r&&this._draft,u=Array.from({length:o.length+ +!!c},(h,m)=>m).filter(h=>!i.has(h));for(let[h,m]of u.entries()){let g=m>=o.length,f=()=>vi(g?this._draft:this._config[n]?.[m]),b=f(),x=s(a?"newLink":r?"newItem":"newSub"),w=this._details(l,yi(b,this._hass,x),n+m);w.firstElementChild.dataset.row=String(m),g&&(w.open=!0);let A=T=>{if(r&&!T.entity){g&&(this._draft=T,this._render());return}let y=[...this._config[n]||[]];y[m]=T,g&&(this._draft=void 0),this._emit({...this._config,[n]:y})},M=be(this._config),N={compact:[["switch","Interrupteur","Switch"],["mode_badge","Badge de mode","Mode badge"],["select","Liste","Select"]],square:[["switch","Interrupteur","Switch"],["badge","Badge","Badge"]],header:[["metric","Mesure","Reading"],["select","Liste","Select"]],room:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]],panel:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]]},S=a?["name","icon","entity","destination_mode",...bn(b,"destination_mode")==="navigate"?["path"]:[]]:r?["entity","name","control","icon","image_url"]:["entity","name",["type",[ta.type[0],...N[M]||[]]],"icon","show_state"];if(this._form(w,S,f,A),r&&this._activitySettings(w,n+m,f,A),!a&&!r){let T=this._details(w,s("appearance"),n+m+"appearance");this._form(T,["show_name","show_icon","show_background","color","icon_color","background","opacity","attribute","precision","fixed_precision","numeric_only",...M==="header"?["badge_start","badge_end","badge_start_color","badge_end_color","feedback_entity","feedback_seconds","feedback_color"]:[],...M==="compact"?["group_name","image_url","width","subtitle","border_color"]:[],...M==="room"||M==="panel"?["active","disabled","column"]:[]],f,A),this._thresholds(T,n+m,f,A),this._visibility(w,n+m,f,A)}this._form(this._details(w,s("actions"),n+m+"actions"),a&&bn(b,"destination_mode")==="navigate"?ot.slice(1):ot,f,A);let z=document.createElement("div");z.className="tools",w.append(z);let p=T=>{if(g){this._draft=void 0,this._render();return}let y=[...this._config[n]];if(T){let P=u[h+T];[y[m],y[P]]=[y[P],y[m]]}else y.splice(m,1);this._structure=void 0,this._emit({...this._config,[n]:y})};g||(this._button(z,s("up"),()=>p(-1),{icon:"mdi:arrow-up",disabled:h===0}),this._button(z,s("down"),()=>p(1),{icon:"mdi:arrow-down",disabled:h===u.length-1})),this._button(z,s("remove"),()=>p(0),{icon:"mdi:delete-outline"})}this._button(l,s(a?"addLink":r?"addItem":"addSub"),()=>{if(r)this._draft={},this._render();else{let h=[...this._config[n]||[],{}];this._emit({...this._config,[n]:h});let m=this.shadowRoot.querySelector('summary[data-row="'+(h.length-1)+'"]');m&&(m.parentElement.open=!0,m.focus())}},{disabled:!!c})}_component(t,n,i){let a=document.createElement(n),r=i&&"signature_"+i;a.addEventListener("value-changed",o=>{if(o.target!==a)return;if(o.stopPropagation(),!i){this._emit(o.detail.value);return}let s={...this._config};delete s[r],Oe(s,i,o.detail.value),this._emit(s)}),this._custom.push({element:a,option:i,alias:r}),t.append(a)}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let t=this._config,n=be(t),i=n==="activities",a=n==="navigation",r=i||a?"items":"sub_buttons",o=["compact","square"].includes(n),s=["weather","wind_rose","flow","energy_balance","daily_history"].includes(n);i||(this._draft=void 0);let l=t[r],d=new Map;if(n==="room"&&Array.isArray(l)&&!l.some(g=>g?.buttons||g?.group))for(let g of Tt(t)){let f=cn(g);f&&d.set(g.index-1,f)}let c=g=>i&&[wi(g?.visibility)==="custom",ki(g||{}),Si(g||{}).map(f=>f?.entity),g?.control==="action"],u=JSON.stringify([this._language,n,t.mode,i&&t.presentation,t.media_layout,t.entity?.startsWith("media_player."),t.color_thresholds?.values?.length,gn(t.icon),Array.isArray(l)?l.map((g,f)=>[!!(g?.buttons||g?.group),c(g),a&&!!g?.tap_action&&g.tap_action.action!=="navigate",gn(g?.icon),g?.color_thresholds?.values?.length,d.get(f)]):typeof l,!!t.sub_button,this._draft&&c(this._draft)]),h=()=>this._config,m=g=>this._emit(g);if(this._structure!==u){this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(S=>S.dataset.key)),this._structure=u,this._forms=[],this._custom=[],this._conditionEditors=[];let g=document.createElement("style");g.textContent=":host{display:block;color:var(--primary-text-color)}ha-form,section,details{display:block;margin-block:8px}details{border:1px solid var(--divider-color);border-radius:12px;padding:8px 12px}summary{cursor:pointer;min-height:32px;line-height:32px}summary[data-row]{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}h3{font-size:1rem;font-weight:600;margin:16px 0 4px}.tools{display:flex;gap:4px;justify-content:flex-end}button{min-height:40px;padding:4px 12px;border:0;border-radius:12px;background:var(--secondary-background-color);color:var(--primary-text-color);font:inherit;cursor:pointer}button:disabled{opacity:.42;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color)}button ha-icon{--mdc-icon-size:18px}";let f=document.createElement("div");this.shadowRoot.replaceChildren(g,f);let b=S=>$e[S][this._language],x=["name","icon"];i?this._form(f,["name","presentation","hide_empty"],h,m):a||["flow","energy_balance"].includes(n)?this._form(f,["name"],h,m):this._form(f,["entity",...x],h,m);let w=Br(n,t);if(w.length&&this._form(f,w,h,m),n==="room"&&this._roomMeasurements(f,h,m,d),s&&this._component(f,"signature-data-editor"),o){let S=n==="square"?["square_mode","auto_height"]:["compact_mode","value_style","controls"];this._form(f,S,h,m)}let A=jr[n];if(A){let S=this._details(f,b("appearance"),"appearance");this._form(S,A.filter(z=>z!=="color_thresholds"),h,m),A.includes("color_thresholds")&&this._thresholds(S,n,h,m)}if(!i&&!a&&this._form(this._details(f,b("actions"),"actions"),n==="panel"?[...ot,"value_tap_action"]:ot,h,m),n==="compact"){let S=this._details(f,b("controls"),"compact-controls");this._form(S,["commands_only","presence_indicators","control_layout","sub_button_layout","sub_button_columns","sub_buttons_position","flat_button_padding"],h,m),this._nested(S,"range",n,h,m,["entity","min","max","step","unit","label","end_value","color"]),this._nested(S,"fill",n,h,m,["enabled","reference_entity","max"]),this._nested(S,"icon_actions",n,h,m,["label",...ot])}let M=this._details(f,this._language?"Alerts":"Alertes","alert-manager");this._form(M,["alert_badge"],h,m),i&&t.presentation==="chips"&&this._form(this._details(f,b("actions"),"actions"),ot,h,m),!s&&(n!=="hue"||t.mode==="animation")&&this._list(f,r,d),this._form(this._details(f,b("styles"),"styles"),["styles"],h,m);for(let S of["pin","reactions"]){let z=this._details(f,b(S),S),p=()=>{!z.open||z.children.length>1||(this._component(z,"signature-"+S+"-editor",S),this._refreshCustom())};z.addEventListener("toggle",p),p()}}for(let{form:g,read:f}of this._forms){let b={},x=f();for(let{name:w}of g.schema){let A=Yr(x,w);A!==void 0&&(b[w]=A)}Qe(g,b)}this._refreshCustom(),this._refreshConditions();for(let g of this.shadowRoot.querySelectorAll("summary[data-row]")){let f=vi(l?.[Number(g.dataset.row)]||this._draft);g.textContent=yi(f,this._hass,$e[a?"newLink":i?"newItem":"newSub"][this._language]),g.title=g.textContent}}_refreshCustom(){this._custom?.forEach(({element:t,option:n,alias:i})=>{t.hass=this._hass,n&&(t.cardConfig=this._config),t.value=n?this._config[n]??this._config[i]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",Ai);var na=`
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
${ct}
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

`;var yn=new WeakMap,Ci=new WeakMap,ia={action:"none"},ra={action:"more-info"};function vt(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function Es(e){return{width:vt(e.footer_width,420,120,2400),bottom:vt(e.footer_bottom_offset,16,0,500),margin:vt(e.mobile_margin,24,0,48),blur:vt(e.blur,18,0,32),opacity:vt(e.opacity,45,0,100)}}function Ms(e){return e.tap_action!==void 0?e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0:e.path}function Ls(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[o,s]of e.entries()){let l=Ms(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let d=i(new URL(l,n).pathname);if(d===a)return o;r<0&&d.split("/")[1]&&d.split("/")[1]===a.split("/")[1]&&(r=o)}return r}function aa(e){return Array.isArray(e)?e.flatMap(t=>typeof t=="string"?[{entity:t}]:!t||typeof t!="object"?[]:Array.isArray(t.group)?aa(t.group).map(n=>({...n,visibility:[...t.visibility||[],...n.visibility||[]]})):[t]):[]}function Ei(e){let n=be(e)==="navigation"?e.items??e.sub_button?.bottom:e.sub_buttons??e.sub_button?.main??e.sub_button,i=e.sub_button_styles||{};return aa(n).map((a,r)=>{let o={...i[a.css_class]??i[r+1],...a},s=o.tap_action??(o.path?{action:"navigate",navigation_path:o.path}:o.entity?ra:ia);return{...o,tap_action:s}})}function Ns(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function zi(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=t.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,a+o+12-l)}let r=Ci.get(t);if(!r&&i){let o=_("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:o,bars:new Map},Ci.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),Ci.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function oa(e){if(!e.visible)return;let t=Ls(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function Ts(e){let t=()=>oa(e),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,t);let{panel:i,page:a}=Ns(e.root.host);e.page=a;let r=()=>{if(i){let o=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",o.left+"px"),e.card.style.setProperty("--panel-width",o.width+"px")}zi(e)};e.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,t);a&&window.removeEventListener("resize",r),e.floating=!1,zi(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function Ps(e,t,n){let i=_("style");i.textContent=na;let a=t==="navigation",r=_("ha-card",a?"structure-nav":"structure-header"),o=_(a?"nav":"div",a?"":n,r),s={root:e,card:r,frame:o,rows:[],rules:new Map,layout:t,variant:n};if(!a){let l=_(n==="section"?"h2":"h1","heading",o);s.heading=_("button","",l),s.headingArt=_("span","glyph",s.heading),s.headingText=_("span","label",s.heading),s.headingAlert=_("span","status",s.heading)}return s.group=_("div","group",o),a&&(s.empty=_("span","empty",o)),e.replaceChildren(i,r),yn.set(e,s),a&&Ts(s),s}function js(e){let t=_("button","item",e.group),n=_("span","glyph",t),i=_("span","caption",t),a=_("span","status",t);return{control:t,art:n,caption:i,badge:a}}function Is(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=Ge(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function sa(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,o=i.show_icon!==!1&&!!(r||n);e.hidden=!o,o&&((e._icon!==r||e._entity!==n||!e.firstChild)&&(e._icon=r,e._entity=n,e.replaceChildren(r?pe(r):Fe(t,n,{}))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=a))}function la(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&ce(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function Fs(e,t,n,i,a){let{hass:r,root:o,config:s}=e,l=n.entity,d=r.states?.[l],c=!i&&/^(input_select|select)\./.test(l)&&(n.type==="select"||n.select_attribute==="options");Is(e,t,c),t.item=n,t.control.dataset.pinIndex=String(a+1);let u=t.selector?.el||t.control;u.dataset.classes=n.css_class||"",n.feedback_color?u.style.setProperty("--feedback-color",$(n.feedback_color)):u.style.removeProperty("--feedback-color");for(let b of["start","end"]){let x=n["badge_"+b];x!==void 0&&String(x).trim()?u.setAttribute("data-badge-"+b,String(x).trim()):u.removeAttribute("data-badge-"+b),u.style.setProperty("--badge-"+b,$(n["badge_"+b+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let b=Date.parse(r.states?.[n.feedback_entity]?.state),x=b+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let w=Number.isFinite(b)&&b<=Date.now()&&x>0;u.toggleAttribute("data-feedback",w),w&&(t.feedbackTimer=setTimeout(()=>u.removeAttribute("data-feedback"),x))}else u.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let h=n.name??d?.attributes?.friendly_name??"",m=n.show_state||n.show_attribute||n.attribute||c?Ze(r,l,n):"",g=[n.show_name===!0||!i&&n.show_name!==!1&&n.name?h:"",m].filter(Boolean).join(" · ");W(t.caption,g),t.caption.hidden=!g;let f=[h||(i?n.path||n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",f),t.control.title=f,sa(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),c&&t.selector.update(r,l,f),!i){Le(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let b=n.color_thresholds?t.art.style.color:$(n.background||n.color,"");u.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:b?`color-mix(in srgb, ${b} 16%, var(--surface))`:"",u.style.opacity=n.opacity==null?"":String(vt(n.opacity,1,0,1))}c||(Q(t.control,r,o.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),la(t.badge,r,St(s.alert_manager,n.alert_manager),l)}function Os(e,t){if(e.connection!==e.hass.connection){for(let r of e.rules.values())r.release();e.rules.clear(),e.connection=e.hass.connection}let n=new Map;function i(r,o){if(!r||r.enabled===!1)return;if(!st(r)){if(Array.isArray(r.conditions))for(let c of r.conditions)i(c,o);return}let s=lt(r,o),l=JSON.stringify(s);if(n.set(r,l),e.rules.has(l)||!e.connection?.subscribeMessage)return;let d={active:!0,release(){this.active=!1,this.stop?.()}};e.rules.set(l,d),Promise.resolve(e.connection.subscribeMessage(c=>{!d.active||c.result===d.result||(d.result=c.result,queueMicrotask(()=>{d.active&&e.root.host.isConnected&&ca(e)}))},{type:"subscribe_condition",condition:s})).then(c=>{d.active?d.stop=c:c()}).catch(()=>{})}for(let r of t)if(Array.isArray(r.visibility))for(let o of r.visibility)i(o,r.entity);let a=new Set(n.values());for(let[r,o]of e.rules)a.has(r)||(o.release(),e.rules.delete(r));return n}function ca(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=Ei(n),e.itemsConfig=n);let r=e.items,o=Os(e,r),s=[];for(r.forEach((l,d)=>{let c=e.rows[d]??(e.rows[d]=js(e)),u=ke(t,l.visibility,l.entity,h=>e.rules.get(o.get(h))?.result);u&&Fs(e,c,l,a,d),(c.selector?.el||c.control).hidden=!u,u&&s.push({...l,index:d})});e.rows.length>r.length;){let l=e.rows.pop();clearTimeout(l.feedbackTimer),(l.selector?.el||l.control).remove()}if(e.group.hidden=!s.length,e.visible=s,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",l),i.hidden=!s.length&&!l,e.empty.hidden=!!s.length,!s.length&&l&&W(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let d=Es(n);for(let[u,h]of Object.entries(d))i.style.setProperty("--"+u,u==="opacity"?h+"%":h+"px");let c=!l&&!i.hidden;(e.floating!==c||e.bottom!==d.bottom)&&(e.floating=c,e.bottom=d.bottom,zi(e)),oa(e)}else{let l=n.entity,d=n.name??t.states?.[l]?.attributes?.friendly_name??l??"";W(e.headingText,String(d)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(d)),sa(e.headingArt,t,l,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.icon_opacity_unavailable!=null)&&Le(e.headingArt,{...n,show_background:!1},t,l);let c=n.tap_action??(l?ra:ia);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,Q(e.heading,t,e.root.host,l,{...n,tap_action:c}),la(e.headingAlert,t,n.alert_manager,l)}}function da(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=yn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(xn(e),r=Ps(e,i,a)),r.config=t,r.hass=n,ca(r)}var ua=(e,t,n)=>da(e,t,n,"header"),pa=(e,t,n)=>da(e,t,n,"navigation");function xn(e){let t=yn.get(e);if(t){yn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect();for(let n of t.rules.values())n.release()}}function D(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function G(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function F(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&D(i,"class",t),i}function vn(e,t){let n=F("style");n.textContent=t;let i=F("ha-card");return e.replaceChildren(n,i),i}function _n(e,t,n){let i=new Set(le(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let a=[...i],r=ce(t,n,a);r?(e.badge||(e.badge=F("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),ye(e.host,t,n,a)}var It=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en",Bs={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function wn(e,t){let n=e.locale?.number_format,i=n==="system"?void 0:Bs[n]??It(e);return new Intl.NumberFormat(i,{...t,useGrouping:n!=="none"})}var ma=`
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
`;var kn=new WeakMap,Mi=e=>e&&!["unknown","unavailable"].includes(e.state);function Rs(e,t,n,i,a,r=a(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(d=>d&&d.datetime!=null).map(d=>({...d,date:new Date(d.datetime)})).filter(d=>Number.isFinite(d.date.getTime())&&(t==="hourly"?d.date.getTime()>=o:a(d.date)>=r)).sort((d,c)=>d.date-c.date).slice(0,n),l=s.flatMap(d=>[B(d.temperature),B(d.templow)]).filter(d=>d!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function Ds(e){let t=vn(e,ma),n=F("div","sw-canvas"),i=F("div","sw-clock"),a=F("time"),r=F("span");i.append(a,r),i.hidden=!0;let o=F("div","sw-current"),s=F("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=F("div"),d=F("div","sw-name"),c=F("div","sw-condition");l.append(d,c);let u=F("button","sw-current-temperature");u.type="button";let h=F("span"),m=F("span","sw-current-unit");u.append(h,m),o.append(s,l,u);let g=F("div","sw-current-metrics"),f=F("div","sw-toolbar"),b=F("div","sw-tabs");D(b,"role","group"),f.appendChild(b);let x=F("div","sw-forecast"),w=F("div","sw-status");D(w,"role","status");let A=F("div","sw-message"),M=F("ha-icon"),N=F("span");D(A,"role","status"),D(M,"aria-hidden","true"),A.append(M,N),A.hidden=!0;let S=F("div","sw-detail");D(S,"aria-live","polite");let z=F("span","sw-detail-title");S.appendChild(z),n.append(i,o,g,f,x,w,A,S),t.appendChild(n);let p={host:t,canvas:n,current:o,currentIcon:s,name:d,condition:c,temperature:u,temperatureValue:h,temperatureUnit:m,metrics:g,toolbar:f,tabs:b,forecast:x,status:w,detail:S,detailTitle:z,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};p.moreInfo=(P,k)=>{P.stopPropagation(),k&&xe(p.hass,e.host,k,{action:"more-info"},P.currentTarget)},u.addEventListener("click",P=>p.moreInfo(P,p.temperatureEntity)),p.stopSubscription=()=>{let P=p.subscription;P&&(P.active=!1,P.unsubscribe&&Promise.resolve(P.unsubscribe()).catch(()=>{}),p.subscription=null)},p.dispose=()=>{p.disposed=!0,p.stopSubscription(),p.connection?.removeEventListener?.("ready",p.retryForecast),clearTimeout(p.clockTimer),document.removeEventListener("visibilitychange",p.visibility),t.remove()},p.scheduleClock=()=>{if(clearTimeout(p.clockTimer),p.disposed||document.hidden)return;let P=p.layout==="strip"&&p.options.show_clock!==!1?6e4:36e5;p.clockTimer=setTimeout(()=>{p.render(!0),p.scheduleClock()},P-Date.now()%P+20)},p.visibility=()=>{document.hidden||p.render(!0),p.scheduleClock()},document.addEventListener("visibilitychange",p.visibility),p.retryForecast=()=>{p.phase!=="error"||p.disposed||(p.subscriptionKey=null,p.subscribe(),p.render())},p.subscribe=()=>{p.phase==="error"&&p.weather!==p.failedWeather&&(p.subscriptionKey=null);let P=[p.connection,p.entity,p.period,!!Mi(p.weather),p.types.includes(p.period)];if(p.subscriptionKey&&P.every((C,E)=>C===p.subscriptionKey[E]))return;if(p.stopSubscription(),p.subscriptionKey=P,p.phase=Mi(p.weather)?p.types.includes(p.period)?"loading":"unsupported":"unavailable",p.phase==="unavailable"?p.forecasts={}:p.phase==="unsupported"&&delete p.forecasts[p.period],p.phase!=="loading"||!p.connection?.subscribeMessage){p.phase==="loading"&&(p.phase="unavailable");return}let k=p.subscription={active:!0};p.connection.subscribeMessage(C=>{!k.active||p.disposed||(p.forecasts[p.period]=Array.isArray(C.forecast)?C.forecast:[],p.recordInputs=null,p.phase="ready",p.render(!0))},{type:"weather/subscribe_forecast",forecast_type:p.period,entity_id:p.entity}).then(C=>{k.active?k.unsubscribe=C:Promise.resolve(C()).catch(()=>{})}).catch(()=>{!k.active||p.disposed||(p.forecasts[p.period]=[],p.failedWeather=p.weather,p.phase="error",p.render(!0))})},p.readCurrent=P=>{let k=p.options.local?.[P],C=typeof k=="string"?{entity:k}:k||{},E=k!==void 0?p.hass.states[C.entity]:p.weather,j=Mi(E)?k!==void 0?C.attribute?E.attributes?.[C.attribute]:E.state:P==="condition"?E.state:E.attributes?.[P]:null,q=P==="temperature"||P==="apparent_temperature"?"temperature_unit":P==="wind_speed"||P==="wind_gust_speed"?"wind_speed_unit":P==="precipitation"?"precipitation_unit":P==="pressure"?"pressure_unit":"",X={humidity:"%",uv_index:"",wind_bearing:"°"},Z=C.unit??(k!==void 0&&!C.attribute?E?.attributes?.unit_of_measurement:null)??E?.attributes?.[q]??X[P]??p.weather?.attributes?.[q]??"",K=P==="condition"?j==null?null:String(j):P==="wind_bearing"&&B(j)===null&&j!=null&&String(j).trim()?String(j):B(j);return{value:K===null||typeof K=="string"?K:K*(B(C.scale)??1),unit:Z,entity:k!==void 0?C.entity:p.entity,precision:C.precision}},p.format=(P,k=0)=>{if(P===null)return"—";k=Math.floor(Math.max(0,Math.min(2,B(k)??0)));let C="number|"+k;return p.formatters.has(C)||p.formatters.set(C,wn(p.hass,{minimumFractionDigits:k,maximumFractionDigits:k})),p.formatters.get(C).format(Object.is(P,-0)?0:P)},p.date=(P,k)=>{let C="date|"+k;return p.formatters.has(C)||p.formatters.set(C,new Intl.DateTimeFormat(k==="key"?"en-CA":p.language,{timeZone:p.timeZone,...k==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:k==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(p.hass.locale?.time_format)?{hourCycle:p.hass.locale.time_format==="12"?"h12":"h23"}:{}}:k==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:k==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),p.formatters.get(C).format(P)},p.conditionName=P=>P?p.hass.localize?.("component.weather.entity_component._.state."+P)||p.labels.conditions[P]||P:p.labels.unavailable;let T={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};p.icon=(P,k)=>{D(P,"icon","mdi:"+(T[k]||"weather-cloudy")),P.style.color=["sunny","partlycloudy","clear-night"].includes(k)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(k)?"var(--sw-rain)":"var(--sw-cloud)"};let y={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return p.render=(P=!1)=>{if(p.disposed)return;let k=Object.values(p.options.local||{}).map(L=>p.hass.states[typeof L=="string"?L:L?.entity]),C=new Date,E=p.layout==="strip"&&p.options.message_entity?p.hass.states[p.options.message_entity]?.state?.trim():"",j=E&&E!=="unknown"&&E!=="unavailable"?E:"",q=[j,p.optionsKey,p.weather,p.language,p.numberFormat,p.timeZone,p.hass.locale?.time_format,p.hass.config?.unit_system?.temperature,p.forecasts[p.period],p.period,p.phase,p.selected,Math.floor(C.getTime()/36e5),...k];if(!P&&p.inputs&&q.length===p.inputs.length&&q.every((L,R)=>L===p.inputs[R]))return;if(p.inputs=q,n.classList.toggle("message-slot",p.layout==="strip"&&!!p.options.message_entity),A.hidden=!j,G(N,j),j){A.title=j;let R=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(j)?"mdi:cake-variant-outline":"mdi:message-text-outline";M.icon!==R&&(M.icon=R)}i.hidden=p.layout!=="strip"||p.options.show_clock===!1,i.hidden||(G(a,p.date(C,"hour")),a.dateTime=C.toISOString(),G(r,p.date(C,"shortdate")));let X=p.layout!=="strip"&&(p.options.show_current??(p.layout==="summary"||Object.keys(p.options.local||{}).length>0));if(p.current.hidden=!X,n.style.height=p.layout==="strip"&&Number.isFinite(p.options.strip_height)?p.options.strip_height+"px":"",D(n,"data-layout",p.layout),D(n,"aria-label",p.options.name||p.configName||p.labels.weather),X){let L=p.readCurrent("temperature"),R=p.readCurrent("condition");G(p.name,p.options.name||p.configName||p.weather?.attributes?.friendly_name||p.labels.weather),G(p.condition,p.conditionName(R.value)),p.icon(p.currentIcon,R.value),G(p.temperatureValue,p.format(L.value,L.precision??p.options.current_precision??1)),G(p.temperatureUnit,L.value===null?"":L.unit),p.temperatureEntity=L.entity,D(p.temperature,"aria-label",p.labels.temperature+" · "+p.temperatureValue.textContent+" "+p.temperatureUnit.textContent)}let Z=Array.isArray(p.options.current_metrics)?p.options.current_metrics:Object.keys(p.options.local||{}).filter(L=>y[L]);!Z.length&&!Array.isArray(p.options.current_metrics)&&Z.push("humidity","wind_speed");let K=new Set(Z.filter(L=>y[L])),J=[...K].join("|");Object.entries(p.metricNodes).forEach(([L,R])=>{R.el.hidden=!X||!K.has(L)});for(let L of K){let R=p.metricNodes[L];if(!R){let Y=F("button","sw-metric");Y.type="button";let se=F("ha-icon");D(se,"icon","mdi:"+y[L]),D(se,"aria-hidden","true");let Se=F("span");Y.append(se,Se),p.metrics.appendChild(Y),R=p.metricNodes[L]={el:Y,value:Se},Y.addEventListener("click",Ne=>p.moreInfo(Ne,R.entity))}let U=p.readCurrent(L);R.el.hidden=!X||p.options.local?.[L]===void 0&&U.value===null,R.entity=U.entity,G(R.value,typeof U.value=="string"?U.value:p.format(U.value,U.precision??(L==="precipitation"?1:0))+(U.value===null||!U.unit?"":" "+U.unit)),D(R.el,"aria-label",p.labels[L]+" · "+R.value.textContent),D(R.el,"title",p.labels[L]),p.metricOrder!==J&&p.metrics.appendChild(R.el)}p.metricOrder=J,p.metrics.hidden=!X||!Object.values(p.metricNodes).some(L=>!L.el.hidden);for(let[L,R]of Object.entries(p.tabNodes))R.hidden=p.layout!=="summary"||!p.types.includes(L);for(let L of p.types){if(!p.tabNodes[L]){let U=F("button","sw-tab");U.type="button",p.tabs.appendChild(U),p.tabNodes[L]=U,U.addEventListener("click",Y=>{Y.stopPropagation(),p.period!==L&&(p.period=L,p.selected=0,p.selectedDate=null,p.subscribe(),p.render(!0))})}let R=p.tabNodes[L];G(R,p.labels[L]),D(R,"aria-pressed",p.period===L),R.hidden=p.layout!=="summary"}p.tabs.hidden=p.layout!=="summary"||p.types.length<2,p.toolbar.hidden=p.tabs.hidden,D(p.tabs,"aria-label",p.labels.forecast);let ae=p.weather?.attributes?.temperature_unit||p.hass.config?.unit_system?.temperature||"",Ae=p.date(C,"key"),ne=j?Math.min(p.count,2):p.count,oe=[p.forecasts[p.period],p.period,p.timeZone,ne,Math.floor(C.getTime()/36e5),["loading","ready"].includes(p.phase)];if(!p.recordInputs||oe.some((L,R)=>L!==p.recordInputs[R])){let L=oe[5]?p.forecasts[p.period]||[]:[];p.recordCache=Rs(L,p.period,ne,C,R=>p.date(R,"key"),Ae),p.recordInputs=oe}let{records:re,minimum:Ce,maximum:ze}=p.recordCache;if(p.selectedDate){let L=re.findIndex(R=>R.datetime===p.selectedDate);p.selected=L<0?0:L}p.selected=Math.min(p.selected,Math.max(0,re.length-1)),p.selectedDate=re[p.selected]?.datetime||null,p.records=re;let Ee=ze-Ce;if(re.forEach((L,R)=>{let U=p.entries[R];if(!U){let v=F("button","sw-entry");v.type="button";let I=F("span","sw-entry-label"),H=F("ha-icon","sw-entry-icon");D(H,"aria-hidden","true");let V=F("span","sw-high"),ie=F("span","sw-low"),he=F("span","sw-range"),Ie=F("span","sw-range-fill"),Ke=F("span","sw-range-point");D(he,"aria-hidden","true"),he.append(Ie,Ke),v.append(I,H,V,ie,he),p.forecast.appendChild(v),U=p.entries[R]={el:v,label:I,icon:H,high:V,low:ie,range:he,fill:Ie,point:Ke},v.addEventListener("click",we=>{we.stopPropagation(),p.selected=R,p.selectedDate=p.records[R]?.datetime,p.render(!0),p.layout==="strip"&&p.moreInfo(we,p.entity)})}let Y=B(L.temperature),se=B(L.templow),Se=p.date(L.date,"key")===Ae?p.labels.today:p.date(L.date,"day"),Ne=p.period==="hourly"?p.date(L.date,"hour"):Se+(p.period==="twice_daily"?`
`+(L.is_daytime===!1?p.labels.night:p.labels.day):"");G(U.label,Ne),p.icon(U.icon,L.condition),G(U.high,p.format(Y,p.precision)+(Y===null?"":"°")),G(U.low,p.period==="hourly"?"":p.format(se,p.precision)+(se===null?"":"°")),U.low.hidden=p.period==="hourly"&&p.layout!=="ranges",U.el.hidden=!1;let Re=Y!==null&&se!==null&&Y!==se;U.fill.hidden=!Re,U.point.hidden=Re||Y===null,U.fill.style.left=(Math.min(Y??0,se??0)-Ce)/Ee*100+"%",U.fill.style.width=Math.abs((Y??0)-(se??0))/Ee*100+"%",U.point.style.left=((Y??0)-Ce)/Ee*100+"%",D(U.el,"aria-pressed",R===p.selected),D(U.el,"aria-label",p.date(L.date,"full")+(p.period==="hourly"?" "+p.date(L.date,"hour"):p.period==="twice_daily"?" "+(L.is_daytime===!1?p.labels.night:p.labels.day):"")+" · "+p.conditionName(L.condition)+" · "+p.labels.maximum+" "+U.high.textContent+(p.period==="hourly"?"":" · "+p.labels.minimum+" "+U.low.textContent)+" "+ae)}),p.entries.slice(re.length).forEach(L=>{L.el.hidden=!0}),p.forecast.hidden=!re.length,p.status.hidden=!!re.length,G(p.status,p.labels[p.phase]||p.labels.empty),p.detail.hidden=p.layout==="strip"||p.options.show_details===!1||!re.length,re.length){let L=re[p.selected];G(p.detailTitle,(p.period==="hourly"?p.date(L.date,"hour"):p.date(L.date,"full"))+(p.period==="twice_daily"?" · "+(L.is_daytime===!1?p.labels.night:p.labels.day):"")+" · "+p.conditionName(L.condition));let R={precipitation_probability:{icon:"water-outline",unit:"%",name:p.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:p.weather?.attributes?.precipitation_unit||"",name:p.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:p.weather?.attributes?.wind_speed_unit||"",name:p.labels.wind_speed}};for(let[U,Y]of Object.entries(R)){let se=p.detailNodes[U];if(!se){let Ne=F("span","sw-detail-metric"),Re=F("ha-icon"),v=F("span");D(Re,"icon","mdi:"+Y.icon),D(Re,"aria-hidden","true"),Ne.append(Re,v),S.appendChild(Ne),se=p.detailNodes[U]={el:Ne,value:v}}let Se=B(L[U]);se.el.hidden=Se===null,G(se.value,p.format(Se,Y.precision)+(Se===null||!Y.unit?"":" "+Y.unit)),D(se.el,"aria-label",Y.name+" · "+se.value.textContent),D(se.el,"title",Y.name)}}},p}function ha(e){kn.get(e)?.dispose(),kn.delete(e)}function fa(e,t,n){let i=kn.get(e),a=!i;i||(i=Ds(e),kn.set(e,i));let r=i.layout,o=i.options?.show_clock;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,B(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,B(i.options.precision)??0)));let s=It(n),l=n.locale?.number_format,d=n.config?.time_zone||"UTC",c=[s,l,d,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=s,i.numberFormat=l,i.timeZone=d;let u=s.toLowerCase().startsWith("fr");(!i.labels||i.french!==u)&&(i.french=u,i.labels=u?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let h=i.options.entity||t.entity,m=n.connection;(i.entity!==h||i.connection!==m)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=h,i.connection=m,i.period=null,m?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[h];let g=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,f])=>g&f).map(([f])=>f),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),_n(i,n,t),(a||r!==i.layout||o!==t.show_clock)&&i.scheduleClock()}var ga=`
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

`;var Sn=new WeakMap;function Ws(e,t){let n=B(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function ba(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=B(a.lu??a.lc),o=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function qs(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:o=null,calmThreshold:s=0}){let l=ba(e?.[i],S=>Ws(S,r)),d=a?ba(e?.[a],B):[],c=Array(16).fill(0),u=Array.from({length:16},()=>Array(4).fill(0)),h=Array(16).fill(0),m=Array(16).fill(null),g=0,f=0,b=t,x=null,w=null,A=0,M=0;for(;b<n;){for(;g<l.length&&l[g].time<=b;)x=l[g++].value;for(;f<d.length&&d[f].time<=b;)w=d[f++].value;let S=Math.min(n,l[g]?.time??n,d[f]?.time??n),z=S-b;if(!a||w!==null&&w>=0){if(a&&w<=s)A+=z;else if(x!==null){let p=Math.round(x/22.5)%16;if(c[p]+=z,M+=z,a&&z>0&&(h[p]+=w*z,m[p]=Math.max(m[p]??w,w),o!==null)){let T=w*o;u[p][T<5?0:T<10?1:T<20?2:3]+=z}}}b=S}let N=M?c.indexOf(Math.max(...c)):null;return{bins:c,speedBins:u,speedTotals:h,speedMaxima:m,wind:M,calm:A,covered:M+A,dominant:N,start:t,end:n}}function Vs(e){let t=vn(e,ga),n=F("div","swr-card"),i=F("div","swr-toolbar"),a=F("div","swr-tabs");D(a,"role","group"),i.append(a);let r=F("div","swr-chart"),o=F("svg","swr-svg",!0);D(o,"viewBox","0 0 320 320"),D(o,"role","group");for(let k of[39,79,118]){let C=F("circle","swr-grid",!0);D(C,"cx",160),D(C,"cy",160),D(C,"r",k),o.append(C)}let s=F("path","swr-grid",!0);D(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(k,C)=>{let E=F("path","swr-band swr-band-"+C,!0);return D(E,"aria-hidden",!0),o.append(E),E})),d=Array.from({length:16},()=>{let k=F("path","swr-sector",!0);return D(k,"role","button"),o.append(k),k}),c=[[160,22],[298,160],[160,298],[22,160]].map(([k,C])=>{let E=F("text","swr-cardinal",!0);return D(E,"x",k),D(E,"y",C),o.append(E),E}),u=F("div","swr-tooltip");D(u,"role","status"),u.hidden=!0,r.append(o,u);let h=F("div","swr-legend");D(h,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((k,C)=>{let E=F("div","swr-legend-item"),j=F("span","swr-swatch swr-band-"+C),q=F("span");return D(j,"aria-hidden",!0),G(q,k),E.append(j,q),h.append(E),q}),g=F("div","swr-legend-unit");G(g,"km/h"),h.append(g);let f=F("div","swr-status");D(f,"role","status");let b=F("div","swr-footer"),x=F("div"),w=F("div","swr-frequency"),A=F("div","swr-calm"),M=F("div","swr-label"),N=F("div","swr-value");x.append(M,N);let S=F("div","swr-label"),z=F("div","swr-value");w.append(S,z);let p=F("div","swr-label"),T=F("div","swr-value");A.append(p,T),b.append(x,w,A),n.append(i,r,h,f,b),t.append(n);let y={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:o,sectors:d,bands:l,cardinals:c,tooltip:u,legend:h,legendLabels:m,status:f,footer:b,dominantLabel:M,dominantValue:N,frequencyLabel:S,frequencyValue:z,calm:A,calmLabel:p,calmValue:T,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};y.clearTimer=()=>{clearTimeout(y.timer),y.timer=null},y.active=()=>!y.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let P=y.active();return y.resize=new ResizeObserver(()=>{let k=y.active();P!==k&&(P=k,k?y.load():y.clearTimer())}),y.resize.observe(t),y.schedule=()=>{if(y.clearTimer(),y.active()&&y.directionEntity&&typeof y.hass.callWS=="function"){let k=y.cache.get(y.period),C=y.retryAt||(k?.loadedAt||Date.now())+y.refresh*1e3,E=y.inFlight?y.refresh*1e3:Math.max(1e3,C-Date.now());y.timer=setTimeout(()=>{y.active()&&y.load()},E)}},y.dispose=()=>{y.disposed=!0,y.generation++,y.clearTimer(),y.cache.clear(),y.resize.disconnect(),y.connection?.removeEventListener?.("ready",y.retryHistory),document.removeEventListener("visibilitychange",y.visibility),t.remove()},y.retryHistory=()=>{y.phase!=="error"||y.disposed||(y.retryAt=0,y.load())},y.visibility=()=>{document.hidden?y.clearTimer():y.active()&&y.load()},document.addEventListener("visibilitychange",y.visibility),n.addEventListener("click",k=>{k.stopPropagation()}),r.addEventListener("click",k=>{d.includes(k.target)||(y.selected=null,y.hovered=null,y.render())}),d.forEach((k,C)=>{let E=()=>{y.hovered=null,y.selected=y.selected===C?null:C,y.render()};k.addEventListener("pointerenter",j=>{j.pointerType!=="touch"&&(y.hovered=C,y.render())}),k.addEventListener("pointerleave",()=>{y.hovered=null,y.render()}),k.addEventListener("click",j=>{j.stopPropagation(),E()}),k.addEventListener("keydown",j=>{j.key==="Enter"||j.key===" "?(j.preventDefault(),j.stopPropagation(),E()):j.key==="Escape"&&(y.selected=null,y.hovered=null,y.render())})}),y.load=async()=>{if(y.clearTimer(),!y.active())return;if(!y.directionEntity||typeof y.hass.callWS!="function"){y.phase="configuration",y.render();return}let k=y.period,C=y.cache.get(k);if(C&&Date.now()-C.loadedAt<y.refresh*1e3){y.phase="ready",y.render(),y.schedule();return}if(y.retryAt>Date.now()){y.render(),y.schedule();return}if(y.inFlight){y.schedule();return}let E=++y.generation,j=Date.now(),q=j-k*36e5;y.inFlight=!0,y.phase=C?"ready":"loading",y.render();try{let X=await y.hass.callWS({type:"history/history_during_period",start_time:new Date(q).toISOString(),end_time:new Date(j).toISOString(),entity_ids:[...new Set([y.directionEntity,y.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(y.disposed||E!==y.generation)return;y.cache.set(k,{data:qs(X,q,j,y),loadedAt:Date.now()}),y.retryAt=0,y.phase="ready"}catch{if(y.disposed||E!==y.generation)return;y.phase="error",y.retryAt=Date.now()+y.refresh*1e3}finally{!y.disposed&&E===y.generation&&(y.inFlight=!1,y.render(),y.schedule())}},y.format=k=>y.number.format(k),y.duration=(k,C=!1)=>{let E=Math.round(k/6e4);return E<60?y.format(E)+" min":y.format(Math.floor(E/60))+" h"+(E%60?" "+(C?y.format(E%60).padStart(2,y.format(0)):y.format(E%60)+" min"):"")},y.sectorPath=(k,C,E=6)=>{let j=(Z,K)=>{let J=(K-90)*Math.PI/180;return[160+Z*Math.cos(J),160+Z*Math.sin(J)].map(ae=>ae.toFixed(2)).join(" ")},q=k*22.5-9.5,X=k*22.5+9.5;return"M "+j(E,q)+" L "+j(C,q)+" A "+C.toFixed(2)+" "+C.toFixed(2)+" 0 0 1 "+j(C,X)+" L "+j(E,X)+" A "+E.toFixed(2)+" "+E.toFixed(2)+" 0 0 0 "+j(E,q)+" Z"},y.render=()=>{if(y.disposed)return;let k=[y.phase,y.period,y.cache.get(y.period)?.loadedAt,y.selected,y.hovered,y.formatKey,y.inFlight,y.showPeriodButtons].join("|");if(y.renderKey===k)return;y.renderKey=k,i.hidden=!y.showPeriodButtons,G(M,y.labels.dominant),G(S,y.labels.frequency),G(p,y.labels.calmShort),A.hidden=!y.speedEntity,D(b,"data-has-calm",!!y.speedEntity),D(a,"aria-label",y.labels.period),D(o,"aria-label",y.labels.rose),[1,24,168].forEach((Z,K)=>{let J=y.tabNodes[K];J||(J=F("button","swr-tab"),J.type="button",a.append(J),y.tabNodes[K]=J,J.addEventListener("click",ae=>{ae.stopPropagation(),y.period!==Z&&(y.period=Z,y.selected=null,y.hovered=null,y.generation++,y.inFlight=!1,y.retryAt=0,y.load())})),G(J,y.labels.tabs[K]),D(J,"aria-pressed",y.period===Z)}),c.forEach((Z,K)=>G(Z,y.labels.cardinals[K]));let C=y.cache.get(y.period),E=C?.data,j=y.phase==="ready"&&E?.wind>0;r.hidden=!j,f.hidden=j,u.hidden=!0;let q=j&&y.speedEntity&&y.speedFactor!==null;if(h.hidden=!q,D(o,"data-speed-bands",!!q),D(h,"aria-label",y.labels.speedBands),D(n,"aria-busy",!!y.inFlight),G(f,y.phase==="ready"?E?.calm>0?y.labels.calm:y.labels.empty:y.labels[y.phase]||y.labels.loading),G(N,j?y.labels.directions[E.dominant]:y.phase==="ready"&&E?.calm>0?y.labels.calmShort:"—"),G(z,j?y.format(E.bins[E.dominant]/E.wind*100)+" %":"—"),G(T,y.speedEntity&&y.phase==="ready"&&E?.covered>0?y.duration(E.calm,!0):"—"),D(b,"title",E&&y.phase==="ready"?y.labels.coverage+" "+y.duration(E.covered)+" / "+y.duration(E.end-E.start)+(y.speedEntity?" · "+y.labels.calmShort+" "+(E.covered>0?y.duration(E.calm):"—"):""):""),D(b,"aria-description",b.getAttribute("title")),!j)return;let X=y.formatKey+"|"+y.speedUnit+"|"+!!q;if(y.chartData!==E||y.chartKey!==X){y.chartData=E,y.chartKey=X;let Z=Math.max(...E.bins);y.sectorDetails=d.map((K,J)=>{let ae=E.bins[J],Ae=ae/E.wind*100,ne=y.labels.directions[J]+" · "+y.format(Ae)+" %",oe=y.speedEntity&&ae?`
`+y.labels.mean+" : "+y.format(E.speedTotals[J]/ae)+(y.speedUnit?" "+y.speedUnit:"")+`
`+y.labels.maximum+" : "+y.format(E.speedMaxima[J])+(y.speedUnit?" "+y.speedUnit:""):"",re=ne+" · "+y.duration(ae)+oe,Ce=0,ze=Ee=>Math.sqrt(36+13888*Ee/Z);return l[J].forEach((Ee,L)=>{let R=q?E.speedBins[J][L]:0;D(Ee,"d",R?y.sectorPath(J,ze(Ce+R),ze(Ce)):""),Ce+=R}),D(K,"d",ae?y.sectorPath(J,Math.sqrt(36+13888*ae/Z)):""),D(K,"tabindex",ae?0:-1),D(K,"aria-hidden",!ae),D(K,"aria-label",re),oe?ne+`
`+y.labels.duration+" : "+y.duration(ae)+oe:re})}d.forEach((Z,K)=>{D(Z,"aria-pressed",y.selected===K),(y.hovered??y.selected)===K&&E.bins[K]&&(G(u,y.sectorDetails[K]),u.hidden=!1)})},y}function ya(e){Sn.get(e)?.dispose(),Sn.delete(e)}function xa(e,t,n){let i=Sn.get(e);i||(i=Vs(e),Sn.set(e,i)),i.hass=n;let a=t,r=a.direction_entity||t.entity,o=a.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,d=B(a.direction_offset)??0,c=Math.max(0,B(a.calm_threshold)??0),u=Math.max(60,B(a.refresh_interval)??300),h=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,m=a.show_period_buttons!==!1,g=[r,o,s,d,c].join("|"),f=i.connection!==n.connection;f&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==g||f)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=g,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.offset=d,i.calmThreshold=c,i.refresh=u,(!i.period||i.defaultPeriod!==h||!m&&i.period!==h)&&(i.period=h,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=h,i.showPeriodButtons=m;let b=It(n),x=b.toLowerCase().startsWith("fr"),w=n.locale?.number_format,A=b+"|"+w;i.formatKey!==A&&(i.number=wn(n,{maximumFractionDigits:1}),i.formatKey=A),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"});let M=a.color;if(i.colorInput!==M){i.colorInput=M;let S=$(M,null);S?i.canvas.style.setProperty("--swr-accent",S):i.canvas.style.removeProperty("--swr-accent")}Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let N=g+"|"+h+"|"+u;i.active()?i.loadKey!==N||!i.timer&&!i.inFlight?(i.loadKey=N,i.load()):i.render():i.clearTimer(),_n(i,n,t)}var Hs={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},Ft=new Map,Ot=(e,t,n)=>Math.min(n,Math.max(t,e));function Bt(e,t,n){let i=Math.floor(Ot(B(n)??0,0,6)),a=e.locale?.number_format,r=a==="system"?void 0:Hs[a]??e.locale?.language??e.language,o=JSON.stringify([r,a,i]);return Ft.has(o)||(Ft.size>=48&&Ft.clear(),Ft.set(o,new Intl.NumberFormat(r,{useGrouping:a!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),Ft.get(o).format(Object.is(t,-0)?0:t)}var va=`:host {display:block; min-width:0}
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
`,_a=`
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
`;var An=[1,2,3,4,5,6];function te(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Rt(e,t){e.textContent!==t&&(e.textContent=t)}function de(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&te(i,"class",t),i}function wa(e){let t=de("style");t.textContent=va;let n=de("ha-card"),i=de("div","sf-canvas");te(i,"role","group");let a=de("svg","sf-wires",!0);te(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o=u=>{u.key==="Tab"&&te(i,"data-sf-keyboard","")},s=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",o,!0),document.addEventListener("pointerdown",s,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let l=typeof IntersectionObserver!="function",d=u=>{let h=(u.animation?.currentTime??0)%1e3/1e3;return u.motionDirection<0?1-h:h},c=(u,h)=>{u.animation.currentTime=Math.min((u.motionDirection<0?1-h:h)*1e3,999.9999)};r.updateMotion=u=>{if(!u.direction||u.hidden||!u.length||!u.speed){u.particles.forEach(x=>{te(x.flow,"display","none"),r.motionPreference?.matches?(x.animation?.cancel(),x.animation=null):x.animation&&x.animation.playState!=="paused"&&x.animation.pause()});return}if(!r.motionPreference?.matches&&(!l||document.hidden)){for(let{animation:x}of u.particles)x&&x.playState!=="paused"&&x.pause();return}let h=Math.min(u.demand,Math.max(1,Math.floor(u.length/14))),m=u.count!==h||u.spacedLength!==u.length,g=u.particles[0]?.animation?d(u.particles[0]):0;for(;u.particles.length<h;){let x=de("g","sf-flow",!0),w=de("path","sf-arrow",!0);te(w,"d","M-3 -3 L0 0 L-3 3"),x.appendChild(w),x.style.setProperty("offset-path",u.motion),u.group.appendChild(x),u.particles.push({flow:x})}let f=u.direction<0?"reverse":"normal",b=u.speed/u.length;u.particles.forEach((x,w)=>{if(te(x.flow,"display",w<h?"inline":"none"),r.motionPreference?.matches){x.animation?.cancel(),x.animation=null;let M=(w+.5)/h*100+"%";x.flow.style.getPropertyValue("offset-distance")!==M&&x.flow.style.setProperty("offset-distance",M);return}if(w>=h){x.animation&&x.animation.playState!=="paused"&&x.animation.pause();return}x.flow.style.getPropertyValue("offset-distance")!=="0%"&&x.flow.style.setProperty("offset-distance","0%");let A=m||!x.animation?(g+w/h)%1:d(x);x.animation?(x.motionDirection!==u.direction||m)&&(x.motionDirection!==u.direction&&x.animation.effect.updateTiming({direction:f}),x.motionDirection=u.direction,c(x,A)):(x.animation=x.flow.animate([{offsetDistance:"0%"},{offsetDistance:"100%"}],{duration:1e3,iterations:1/0,easing:"linear",direction:f}),x.motionDirection=u.direction,x.rate=null,c(x,A)),x.rate!==b&&(x.animation.updatePlaybackRate(b),x.rate=b),x.animation.playState==="paused"&&x.animation.play()}),u.count=h,u.spacedLength=u.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=u=>{typeof requestAnimationFrame=="function"&&((u===void 0?An:[u]).forEach(h=>r.fitTargets.add(h)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let h=[...r.fitTargets].filter(f=>!r.nodes[f].el.hidden),m=h.map(f=>r.nodes[f]);r.fitTargets.clear(),m.forEach(f=>{f.number.style.fontSize=""});let g=m.map(f=>{let b=f.number.getBoundingClientRect().width,x=f.value.parentElement.getBoundingClientRect().width-f.unit.getBoundingClientRect().width-2;return b>x&&x>0?parseFloat(getComputedStyle(f.value).fontSize)*x/b:null});m.forEach((f,b)=>{g[b]!==null&&(f.number.style.fontSize=g[b]+"px")}),r.updateLeftConnections(h)})))},r.updateLeftConnections=(u=[1,2,3])=>{if(!r.center)return;let h=u.filter(x=>[1,2,3].includes(x)&&!r.edges[x].hidden&&(x===2||i.classList.contains("sf-narrow")));if(!h.length)return;let{x:m,y:g}=r.center,f=i.getBoundingClientRect().left;h.map(x=>{let w=r.nodes[x],A=x===2?g:r.center[x],M=(w.unit.textContent?w.unit:w.number).getBoundingClientRect().right,N=Math.min(m-10,M-f+12);return[x,x===2?[[N,g],[m,g]]:[[N,A],[m,A],[m,g]]]}).forEach(([x,w])=>r.route(x,w))},r.draw=()=>{let u=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",u);let h=i.getBoundingClientRect();if(!h.width||!h.height)return;let m=h.width-(u?8:0);i.classList.toggle("sf-narrow",m<460),i.classList.toggle("sf-small",m<352);let g=S=>{let z=r.nodes[S].el.getBoundingClientRect();return{left:z.left-h.left,right:z.right-h.left,top:z.top-h.top,bottom:z.bottom-h.top,cx:(z.left+z.right)/2-h.left,cy:(z.top+z.bottom)/2-h.top}},f=g(1),b=g(3),x=g(5),w=h.width/2,A=h.height*r.middlePosition/100;r.center={x:w,y:A,1:f.cy,3:b.cy},te(a,"viewBox","0 0 "+h.width+" "+h.height);let M=r.route=(S,z)=>{let p=r.edges[S],T=z.map((E,j)=>(j?"L":"M")+E.join(" ")).join(" ");if(p.line.getAttribute("d")===T)return;let y=p.length&&p.points?.length===z.length&&p.points.slice(1).every((E,j)=>E[0]===z[j+1][0]&&E[1]===z[j+1][1]),P=p.particles[0],k=y&&P?.animation?(1-d(P))*p.length:null;te(p.line,"d",T);let C='path("'+T+'")';p.motion=C,p.particles.forEach(E=>E.flow.style.setProperty("offset-path",C)),p.length=z.slice(1).reduce((E,j,q)=>E+Math.hypot(j[0]-z[q][0],j[1]-z[q][1]),0),p.points=z,p.start=z[0][0],k!==null&&p.length&&c(P,Math.max(0,Math.min(1,1-k/p.length))),r.updateMotion(p)},N=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!N&&M(1,[[w,f.bottom],[w,A]]),r.updateLeftConnections(),r.edges[5].hidden||M(5,[[w,A],[x.left,A]]),!r.edges[3].hidden&&!N&&M(3,[[w,b.top],[w,A]]);for(let S of[4,6]){if(r.edges[S].hidden)continue;let z=g(S);if(S===4){let p=r.nodes[S],T=Math.max(0,p.label.getBoundingClientRect().top-h.top-z.top),y=Math.max(p.number.getBoundingClientRect().bottom,p.unit.textContent.trim()?p.unit.getBoundingClientRect().bottom:-1/0,p.secondary.textContent.trim()?p.secondary.getBoundingClientRect().bottom:-1/0)-h.top,P=Math.max(0,z.bottom-y-T);M(S,[[z.cx,z.bottom-P],[z.cx,x.top-P]])}else M(S,[[z.cx,z.top],[z.cx,x.bottom]])}r.fitValues(),te(r.junction,"cx",w),te(r.junction,"cy",A)};for(let u of An){let h=de("div","sf-node sf-slot-"+u),m=de("span","sf-icon"),g=de("ha-icon");g.setAttribute("aria-hidden","true"),m.appendChild(g),m.appendChild(de("ha-ripple"));let f=de("span","sf-content"),b=de("span","sf-label"),x=de("span","sf-value"),w=de("span"),A=de("span","sf-unit");x.append(w,A);let M=de("span","sf-secondary");for(let z of[h,x,M])z.dataset.pinIndex=String(u);f.append(b,x,M),h.append(m,f),i.appendChild(h),r.nodes[u]={el:h,icon:g,label:b,value:x,number:w,unit:A,secondary:M,iconBox:m};let N=de("path","sf-line",!0),S=de("g","sf-edge",!0);S.appendChild(N),a.appendChild(S),r.edges[u]={group:S,line:N,particles:[]}}return r.junction=de("circle","sf-junction",!0),te(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(u=>{let{intersectionRect:h}=u.at(-1),m=h.width>0&&h.height>0;l!==m&&(l=m,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",o,!0),document.removeEventListener("pointerdown",s,!0),Object.values(r.edges).forEach(u=>u.particles.forEach(h=>h.animation?.cancel()))},r}var Cn=new WeakMap,Us=["imports","solar","discharges","exports","charges"],$s=["#4F91C5","#D29A36","#246B50"],Ks=/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/;function Js(e){let t={};for(let i of Us){let a=e[i]??[];if(!Array.isArray(a)||a.some(r=>typeof r!="string"||r.length>200||!Ks.test(r)))return null;t[i]=[...new Set(a)]}let n=Object.values(t).flat();return!n.length||n.length>16||new Set(n).size!==n.length?null:{groups:t,ids:n}}function Gs(e,t){if(!e||!t||e.ids.some(c=>!Number.isFinite(t.get(c))||t.get(c)<0))return null;let n=c=>e.groups[c].reduce((u,h)=>u+t.get(h),0),i=n("imports"),a=n("discharges"),r=i+n("solar")+a-n("exports")-n("charges");if(!(r>0)||!Number.isFinite(r))return null;let o=Math.min(i,r),s=Math.max(0,r-o),l=Math.min(a,s),d=Math.max(0,s-l);return{total:r,values:[o,d,l],selfSufficiency:100*s/r}}function Zs(e){let t=_("style");t.textContent=_a;let n=_("ha-card"),i=_("div","seb-bar"),a=_("div","seb-tooltip"),r=_("span","seb-empty");i.setAttribute("role","group"),a.setAttribute("role","tooltip"),a.id="seb-tooltip",r.textContent="—";let o=_("span","seb-alert");n.append(i,a,r,o),e.replaceChildren(t,n);let s={card:n,bar:i,tooltip:a,empty:r,alert:o,buttons:[],active:null,timer:null},l=()=>{a.hidden=!0,s.active=null};s.show=u=>{let h=s.buttons[u];if(!s.balance||h.hidden)return l();s.active=u,a.textContent=h.getAttribute("aria-label"),a.hidden=!1};for(let u=0;u<3;u++){let h=_("button","seb-segment"),m=_("span","seb-label");h.setAttribute("aria-describedby",a.id),h.append(m),i.append(h),h.addEventListener("pointerenter",g=>{g.pointerType!=="touch"&&s.show(u)}),h.addEventListener("pointerleave",g=>{g.pointerType!=="touch"&&e.activeElement!==h&&l()}),h.addEventListener("focus",()=>s.show(u)),h.addEventListener("blur",l),h.addEventListener("click",g=>{g.stopPropagation(),s.show(u)}),s.buttons.push(h)}let d=u=>{u.composedPath().includes(n)||l()},c=()=>{clearTimeout(s.timer),document.hidden||zn(s)};return document.addEventListener("pointerdown",d),document.addEventListener("visibilitychange",c),n.addEventListener("keydown",u=>{u.key==="Escape"&&l()}),s.dispose=()=>{s.disposed=!0,clearTimeout(s.timer),document.removeEventListener("pointerdown",d),document.removeEventListener("visibilitychange",c)},l(),s}function ka(e){let{hass:t,config:n,balance:i}=e,a=(t.locale?.language||t.language||"").startsWith("fr"),r=a?["Réseau","Solaire","Batterie"]:["Grid","Solar","Battery"];if(e.bar.setAttribute("aria-label",n.name||(a?"Répartition de la consommation maison":"House energy balance")),e.empty.hidden=!!i,e.bar.hidden=!i,!i){e.tooltip.hidden=!0,e.active=null;return}for(let[o,s]of i.values.entries()){let l=Bt(t,100*s/i.total,1)+" %",d=n.segments?.[o]||{},c=e.buttons[o];c.hidden=s<=0,c.style.flexGrow=String(100*s/i.total),c.style.setProperty("--seb-color",d.color||$s[o]),c.setAttribute("aria-label",(d.name||r[o])+" · "+Bt(t,s,1)+" "+(n.unit||"kWh")+" · "+l),c.firstElementChild.textContent=l}e.active!==null&&e.show(e.active)}function zn(e){clearTimeout(e.timer);let{hass:t,sources:n,config:i}=e,a=i.time_zone||t.config?.time_zone||"UTC",r=Date.now(),o;try{o=Me(r,a)}catch{o=null}let s=JSON.stringify([n?.groups,a,o,t.user?.id]),l=t.connection||t;if((e.key!==s||e.connection!==l)&&Object.assign(e,{key:s,connection:l,request:null,balance:null}),ka(e),!n||o===null||document.hidden||typeof t.callWS!="function")return;let d=on(t,n.ids,a,r);e.request!==d&&(e.request=d,d.then(c=>{if(!(e.disposed||e.request!==d||e.key!==s)){if(Me(Date.now(),a)!==o)return zn(e);e.balance=Gs(n,c),ka(e)}})),e.timer=setTimeout(()=>zn(e),6e4-r%6e4+10)}function Li(e,t,n){let i=Cn.get(e);(!i||i.card.parentNode!==e)&&(Ni(e),i=Zs(e),Cn.set(e,i)),i.config=t,i.hass=n,i.sources=Js(t);let a=[...new Set([t.entity,...i.sources?.ids??[],...Object.keys(t.alert_manager?.entities||{})].filter(Boolean))],r=ce(n,t,a);i.alert.replaceChildren(...r?[r]:[]),ye(i.card,n,t,a),zn(i)}function Ni(e){Cn.get(e)?.dispose(),Cn.delete(e)}var En=new WeakMap,Ca=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function Xs(e,t){if(typeof e!="string")return;if(Ca.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function Sa(e,t,n,i,a){let r=n[i],o=Xs(r,a),s=o&&e.states?.[o],l=typeof r=="string"&&Ca.test(r.trim()),d=t[i+"_unit"],c,u="";if(l){let h=B(s?.state),m=h===null?null:B(h*(B(t[i+"_scale"])??1));if(m!==null){let g=t[i+"_precision"]??e.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision;c=Bt(e,m,g),u=String(d??s.attributes?.unit_of_measurement??"")}else{let g=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),f=(e.locale?.language||e.language||"").startsWith("fr");c=g?i==="primary"?"—":f?"Indisponible":"Unavailable":s.state}}else{let h=t[i];c=String((h&&typeof h=="object"?h.text:h)??"").trim(),c?u=String(d??""):i==="primary"&&(c="—")}return{entity:o,state:s,direct:l,value:c,unit:u}}function Ys(e,t,n,i,a){let r=t.flow_entity?e.states?.[t.flow_entity]:i.direct?i.state:void 0,o=B(r?.state),s=B(t.flow_scale)??(t.flow_entity?1:B(t.primary_scale)??1),l=o===null?null:B(o*s*(t.invert_flow===!0?-1:1)),d=String(t.flow_unit??(t.flow_entity?r?.attributes?.unit_of_measurement:t.primary_unit??i.state?.attributes?.unit_of_measurement)??"").trim(),c=Math.max(0,B(t.deadband??n.deadband)??0),u=t.animate===!1||l===null||Math.abs(l)<=c?0:Math.sign(l),h=(w,A)=>B(t.animation?.[w])??B(n.animation?.[w])??A,m=Ot(Math.floor(h("max_arrows",5)),1,12),g=Math.max(1,h("reference",1e4)),f=d==="kW"?1e3:d==="MW"?1e6:1,b=1+(m-1)*Math.min(1,Math.abs(l??0)*f/g),x=a===void 0||Math.abs(b-a)>.6?Math.round(b):a;return{direction:u,demand:Ot(x,1,m),speed:Math.max(1,h("speed",24))}}function Ti(e,t,n,i,a,r){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:a[r+"tap_action"]??o,hold_action:a[r+"hold_action"]??o,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};Q(e,t,n,i,s);let l=Object.values(s).some(d=>(d?.action??d)!=="none");return te(e,"aria-disabled",!l),te(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function Aa(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:$t(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&ce(t,n,i),e.badge&&e.iconBox.append(e.badge))}function za(e,t,n,i=t){let a=En.get(e);(!a||a.host.parentNode!==e)&&(Mn(e),a=wa(e),En.set(e,a));let r=a.hass,o=a.config===t&&a.original===i&&r&&r.language===n.language&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let s=t.slots||{},l=f=>!!(s[f]&&s[f].enabled!==!1),d=(n.locale?.language||n.language||"").startsWith("fr"),c=l(1)||l(4),u=l(3)||l(6),h=c===u?50:c?75:25,m=Ot(B(t.height)??310,280,600),g=!a.drawn||h!==a.middlePosition||m!==a.height;a.middlePosition=h,a.height=m,a.host.style.setProperty("--sf-full-height",m+"px"),te(a.host,"data-sf-rows",1+Number(c)+Number(u)),a.canvas.style.setProperty("--sf-middle-position",h+"%"),te(a.canvas,"aria-label",t.name||(d?"Flux":"Flows"));for(let f of An){let b=a.nodes[f],x=a.edges[f],w=s[f]||{},A=i.slots?.[f]||w,M=!l(f),N=M||[4,6].includes(f)&&!l(5);if((b.el.hidden!==M||x.hidden!==N)&&(g=!0),b.el.hidden=M,x.hidden=N,te(x.group,"display",N?"none":"inline"),M){x.wasHidden=!0,a.updateMotion(x);continue}if(o&&b.sourceIds&&b.sourceIds.every((q,X)=>n.states?.[q]===b.sourceStates[X])){Aa(b,n,t,b.sourceIds);continue}let S=Sa(n,w,A,"primary",t.entity),z=Sa(n,w,A,"secondary",t.entity),p=z.value+(z.unit?" "+z.unit:""),T=String(w.name??S.state?.attributes?.friendly_name??(d?"Emplacement ":"Slot ")+f),y=$(w.color,"var(--secondary-text-color, #676767)"),P=w.icon||S.state?.attributes?.icon||"mdi:flash",k=Ys(n,w,t,S,x.demand),C=x.wasHidden!==N||x.direction!==k.direction||x.speed!==k.speed||x.demand!==k.demand;Object.assign(x,k,{wasHidden:N}),b.el.style.getPropertyValue("--sf-color")!==y&&(b.el.style.setProperty("--sf-color",y),x.group.style.setProperty("--sf-color",y)),(b.number.textContent!==S.value||b.unit.textContent!==(S.unit?" "+S.unit:""))&&a.fitValues(f),f===4&&b.secondary.textContent!==p&&(g=!0),Rt(b.label,T),Rt(b.number,S.value),Rt(b.unit,S.unit?" "+S.unit:""),Rt(b.secondary,p),te(b.secondary,"title",p),te(b.icon,"icon",P),te(x.group,"data-direction",k.direction),C&&a.updateMotion(x);let E=[...new Set([S.entity,z.entity,w.flow_entity].filter(Boolean))];b.sourceIds=E,b.sourceStates=E.map(q=>n.states?.[q]),Aa(b,n,t,E),te(b.el,"aria-label",[T,S.value+(S.unit?" "+S.unit:""),p].filter(Boolean).join(" · ")),te(b.value,"aria-label",(d?"Ouvrir les détails":"Show details")+" · "+T),Ti(b.el,n,e.host,S.entity,w,""),Ti(b.value,n,e.host,S.entity,w,"primary_");let j=Ti(b.secondary,n,e.host,z.entity,w,"secondary_");b.secondary.classList.toggle("sf-detail",!!p&&j),p||te(b.secondary,"tabindex",-1)}ye(a.host,n,t,le(i)),te(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),g&&a.draw(),a.drawn=!0}function Mn(e){En.get(e)?.dispose(),En.delete(e),Ni(e)}var _t=new WeakMap,Ln=e=>["true","yes","on","1"].includes(String(e).trim().toLowerCase()),Pi={action:"more-info"},Ea=Zt+`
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
`;function Qs(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function Tn(e){let t=_t.get(e);t&&(_t.delete(e),t.delegated&&en(e))}function el(e,t){let n=_t.get(e);if(n&&n.kind===t)return n;Tn(e);let i=_("style");i.textContent=Ea;let a=_("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},_t.set(e,n),n}function tl(e,t,n){let i=[...new Set([...le(t),...[...Array.isArray(t.lights)?t.lights:[],...Array.isArray(t.scenes)?t.scenes:[]].map(r=>ji(r).entity)].filter(Boolean))];e.badge??=_("span","badge-slot",e.card);let a=ce(n,t,i);e.badge.replaceChildren(...a?[a]:[]),ye(e.card,n,t,i)}function nl(e,t,n){let i=_t.get(e);if(i?.kind!=="animation"&&(Tn(e),i={kind:"animation",delegated:!0,root:e},_t.set(e,i)),i.raw!==t){i.raw=t;let a=t.sub_buttons??t.sub_button,o=(Array.isArray(a)?a:[...a?.main??[],...a?.bottom??[]]).flatMap(s=>s?.buttons??[s]).map(ji);!o.length&&t.entity?.startsWith("switch.")&&o.push({entity:t.entity,type:"switch"}),i.animations=o.map(s=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(s.css_class)?s.css_class:null),o.forEach((s,l)=>{i.animations[l]&&(o[l]={...s,type:"switch",tap_action:s.tap_action??{action:"none"}})}),i.compact={...t,controls:"none",sub_buttons:o}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=Na(n,t)),Qt(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=_("style","",e),i.style.textContent=Ea),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let o=e.querySelector('[data-pin-index="'+(r+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function Ma(e,t,n){let i=e.available==null?!0:Ln(e.available),a=e.selection_entity?n?.states?.[e.selection_entity]?.state===String(e.selection_value??e.name??"")&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on"):Ln(e.selected);if(e.status!=null)try{let r=typeof e.status=="string"?JSON.parse(e.status):e.status;i=Ln(r?.available),a=Ln(r?.selected)}catch{i=a=!1}return{available:i&&!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||String(e.entity).startsWith("scene.")),selected:a}}function il(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function La(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function Na(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return Te(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let o=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?o?"Éteinte":"Off":Number.isFinite(r)?La(a)+" %":o?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?Te(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function rl(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function Ta(e,t,n){let i=_("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?pe("mdi:lightbulb"):null;a&&i.append(a);let r=_("span","name",i),o=t==="light"?_("span","state",i):null;return{button:i,name:r,state:o,icon:a,mode:t}}function Pa(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:o}=Ma(n,a,i),s=n.name??a?.attributes?.friendly_name??n.entity??"";W(e.name,s),e.button.disabled=!r,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",il(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:Pi;else{e.state.hidden=n.show_state===!1,W(e.state,Na(i,n));let d=Ht(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let c=n.light_reading==="brightness"?a?.state==="on"?$(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=$(n.icon_color,d?"rgb("+d.join(",")+")":c),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:Pi}Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function ja(e,t){let n=_("div","brightness",e),i=_("button","preset-main",n),a=pe("mdi:lightbulb");_("span","icon",i).append(a);let r=_("span","name",i),o=_("output","",i),s=_("input","",n);s.type="range",s.min="0",s.max="100",s.step="1",s.dataset.pinIndex="1";let l={wrap:n,button:i,name:r,out:o,input:s,icon:a};return s.addEventListener("pointerdown",()=>{l.dragging=!0}),s.addEventListener("pointercancel",()=>{l.dragging=!1,Nn(l,t,l.config,l.hass)}),s.addEventListener("input",()=>{s.style.setProperty("--brightness",s.value+"%"),W(o,s.value+" %")}),s.addEventListener("change",()=>{l.dragging=!1;let d=rl(l.config.entity,s.value);!s.disabled&&d&&xe(l.hass,t,l.config.entity,d,s)===!1&&Nn(l,t,l.config,l.hass)}),s.addEventListener("pointerup",()=>{l.dragging=!1}),s.addEventListener("blur",()=>{l.dragging=!1}),l}function Nn(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=La(a),{available:o}=Ma(n,a,i),s=a?.attributes?.supported_color_modes;e.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(d=>d==="onoff"||d==="unknown"),e.wrap.style.setProperty("--accent",$(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let l=n.name??a?.attributes?.friendly_name??n.entity??"";W(e.name,l),e.dragging||(e.input.value=String(r??0),e.input.style.setProperty("--brightness",e.input.value+"%"),W(e.out,r==null?"—":r+" %")),e.input.setAttribute("aria-label",Qs(i,"Luminosité","Brightness")+" · "+l),Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??Pi})}function ji(e){return typeof e=="string"?{entity:e}:e??{}}function al(e,t,n){let i=e.root.host;e.group||(e.group=_("div","group",e.card),e.cells=new Map),t.entity?(e.brightness??=ja(e.group,i),e.group.prepend(e.brightness.wrap),Nn(e.brightness,i,t,n)):e.brightness&&(e.brightness.wrap.remove(),e.brightness=void 0);let a=t.entity?1:0;for(let[r,o]of[["lights","light"],["scenes","scene"]]){let s=Array.isArray(t[r])?t[r].map(ji):[];e[r]||(e[r]=_("div","grid "+r,e.group));let l=e[r];l.hidden=!s.length,s.forEach((d,c)=>{let u=r+c,h=e.cells.get(u);h?h.button.dataset.pinIndex=String(++a):(h=Ta(l,o,++a),e.cells.set(u,h)),h.button.hidden=!ke(n,d.visibility,d.entity),Pa(h,i,d,n)});for(let[d,c]of e.cells)d.startsWith(r)&&Number(d.slice(r.length))>=s.length&&(c.button.remove(),e.cells.delete(d))}}function Ia(e,t,n){let i=t.mode||"light";if(i==="animation"){nl(e,t,n);return}let a=el(e,"hue-"+i),r=e.host;i==="brightness"?(a.control??=ja(a.card,r),Nn(a.control,r,t,n)):i==="popup"?al(a,t,n):(a.tile??=Ta(a.card,i==="scene"?"scene":"light"),Pa(a.tile,r,t,n)),tl(a,t,n)}var Fa=Symbol("signature-reaction-dispatched"),Ii=Symbol("signature-reaction-is-current"),Oa=e=>/\{[\{%#]/.test(e);function Ba(e,t,n,i,a){let r=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),d=new Set,c=[],u=[],h=new Map,m=new Set,g=v=>{let I=Number(v);return Number.isFinite(I)&&I>0?Math.min(I,86400)*1e3:0},f=()=>r.location.pathname+r.location.search+r.location.hash,b=v=>v===!0||v===1||["true","on","yes","1"].includes(String(v).trim().toLowerCase()),x=v=>typeof v=="string"?v.trim()||null:Number.isFinite(v)?v:null,w=(v,I)=>!I||Object.entries(I).every(([H,V])=>V&&typeof V=="object"&&!Array.isArray(V)?w(v?.[H],V):JSON.stringify(v?.[H])===JSON.stringify(V)),A={capture:!0,passive:!0},M=!1,N,S=o.now(),z=!1,p,T,y=!1,P=v=>{let I=v.host,H=I.hass??v.hass,V=I._config??v.config;return I.isConnected&&!I.editMode&&!I.preview&&H?.connection===e&&H?.user?.id===t&&!!H?.user?.is_admin===v.admin&&V?.reactions===v.options},k=()=>{if(T&&P(T))return T;T=void 0;for(let v of d)if(P(v)){T=v;break}return T},C=()=>!M&&!z&&e.connected!==!1&&!!k(),E=(v,I)=>{v.warning!==I&&(v.warning=I,i.console.warn("Signature Reactions [règle "+v.number+"]: "+I))},j=v=>{if(v)try{Promise.resolve(v()).catch(()=>{})}catch{}},q=v=>{l(v.delayTimer),v.delayTimer=void 0,v.generation++;for(let I of[...m])I.entry===v&&I.cancel()},X=(v,I,H)=>{let V=h.get(v);V||(V={active:!0,callbacks:new Set([H])},h.set(v,V),Promise.resolve(e.subscribeMessage(ie=>{if(V.active&&!M)for(let he of V.callbacks)he(ie)},I)).then(ie=>{V.active?V.unsubscribe=ie:j(ie)}).catch(()=>{if(!(!V.active||M))for(let ie of c)ie.subscription===v&&E(ie,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),V.callbacks.add(H)},Z=v=>{v.defaultPrevented||v.detail?.[Fa]?.()},K=(v,I,H)=>{let V=k();if(!C()||!V||!v?.action||v.action==="none"||v.action==="navigate"&&!re(v.navigation_path))return;let ie={action:"tap",config:{entity:V.config.entity,tap_action:v}},he=f();ie[Ii]=()=>C()&&P(V)&&f()===he&&(!H||H()),I&&(ie[Fa]=I),V.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:ie}))},J=v=>typeof v=="string"?Oa(v):v&&typeof v=="object"&&Object.values(v).some(J),ae=async(v,I,H,V)=>{if(!V)return I;let ie=!1,he=v.data,Ie=async we=>Array.isArray(we)?Promise.all(we.map(Ie)):we&&typeof we=="object"?Object.fromEntries(await Promise.all(Object.entries(we).map(async([Je,ue])=>[Je,await Ie(ue)]))):typeof we!="string"||!Oa(we)?we:new Promise(Je=>{let ue={active:!0,entry:v};m.add(ue);let wt=De=>{ue.active&&(ue.active=!1,l(ue.timer),m.delete(ue),j(ue.unsubscribe),Je(De))};ue.cancel=()=>{ie=!0,wt(void 0)},ue.timer=s(ue.cancel,1e4),Promise.resolve(e.subscribeMessage(De=>{De?.error||!C()||H!==v.generation?ue.cancel():wt(De?.result)},{type:"render_template",template:we,variables:{event:{data:he},user_id:t},report_errors:!0})).then(De=>{ue.active?ue.unsubscribe=De:j(De)}).catch(ue.cancel)}),Ke=await Ie(I);return ie?(C()&&H===v.generation&&E(v,"paramètre Jinja invalide ou indisponible ; action annulée."),null):Ke},Ae=()=>{p&&(l(p.timer),p=null)},ne=()=>{for(let v of u)p&&(l(v.idleTimer),v.idleTimer=void 0),!v.idleTimer&&!v.idleFired&&!p&&!M&&(v.idleTimer=s(()=>{if(v.idleTimer=void 0,o.now()<S+v.idleAfter){ne();return}C()&&(v.idleFired=!0,y=!0,ze(v,{}))},Math.max(0,S+v.idleAfter-o.now())))},oe=()=>{let v=p;if(!(!v||!C())){if(Ae(),!v.expected||f()===v.expected){let I=v.entry.generation;K(v.action,void 0,()=>v.entry.generation===I)}S=o.now(),ne()}},re=v=>{if(typeof v!="string"||!v||!/^(\/|\?|#)/.test(v)||v.startsWith("//"))return null;try{let I=new URL(v,r.location.href);return I.origin===r.location.origin?I.pathname+I.search+I.hash:null}catch{return null}},Ce=async v=>{if(!C())return;let{rule:I}=v,H=v.generation,V=await ae(v,I.action,H,v.actionTemplate),ie=v.returnAfter||I.return_on_false,he=ie&&(I.return_mode==="action"||!!I.return_action),Ie=he?await ae(v,I.return_action,H,v.returnTemplate):null;if(!C()||H!==v.generation||!V||he&&!Ie)return;let Ke=V.action==="navigate"?re(V.navigation_path):null;if(V.action==="navigate"&&!Ke){E(v,"destination interne invalide.");return}let we=ie?p?.entry===v?p.origin:f():void 0,Je=v.returnAfter,ue=()=>H===v.generation;if(!ie){K(V,void 0,ue),S=o.now(),ne();return}let wt=!1;K(V,()=>{if(wt||!C()||H!==v.generation)return;if(wt=!0,!Ke&&!he){E(v,"le retour précédent nécessite une action de navigation.");return}let De=he?Ie:{action:"navigate",navigation_path:we,navigation_replace:!0};Ae(),p={entry:v,origin:we,expected:Ke,action:De,deadline:Je?o.now()+Je:0},Je&&(p.timer=s(oe,Je)),S=o.now(),ne()},ue)},ze=(v,I)=>{if(!C())return;q(v),v.data=I;let H=v.generation,V=v.delay;V?v.delayTimer=s(()=>{v.generation===H&&Ce(v)},V):Ce(v)},Ee=(v,I)=>{if(I?.error){q(v),v.seeded=!1,v.initial=!1,E(v,"template invalide ; aucune action exécutée.");return}let H=v.onChange?x(I?.result):b(I?.result),V=H!==null&&H!==!1,ie=v.value,he=v.seeded,Ie=v.initial!==!1;v.initial=!1,(V||!v.onChange)&&(v.value=H),v.seeded=!0,C()&&(V&&(he?H!==ie:Ie&&v.rule.fire_on_load===!0)&&ze(v,{}),V||(q(v),v.rule.return_on_false&&p?.entry===v&&oe()))},L=()=>{C()&&p?.expected&&f()!==p.expected&&(Ae(),S=o.now(),ne())},R=v=>{if(!(v.isTrusted===!1||!C())&&(S=o.now(),y)){y=!1;for(let I of u)I.idleFired=!1;ne()}},U=()=>{z=!0;for(let v of c)v.seeded=!1,v.initial=!1,q(v)},Y=()=>{z=!1;for(let v of c)v.seeded=!1;p?.deadline&&(l(p.timer),p.timer=s(oe,Math.max(0,p.deadline-o.now()))),S=o.now(),ne()},se=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],Se={add(v){l(N),d.add(v),Ne&&v.host.addEventListener("hass-action",Z),p?.deadline&&p.deadline<=o.now()&&(l(p.timer),p.timer=s(oe,0)),p||ne()},remove(v,I){d.delete(v),Ne&&v.host.removeEventListener("hass-action",Z),T===v&&(T=void 0),d.size||(l(N),I?Se.dispose():N=s(()=>Se.dispose(),2e4))},dispose(){if(!M){M=!0,l(N),Ae();for(let v of c)q(v),l(v.idleTimer);for(let v of h.values())v.active=!1,j(v.unsubscribe);for(let v of[...m])v.cancel();if(u.length)for(let v of se)r.removeEventListener(v,R,A);Ne&&(r.removeEventListener("location-changed",L),r.removeEventListener("popstate",L),r.removeEventListener("hashchange",L)),e.removeEventListener?.("disconnected",U),e.removeEventListener?.("ready",Y);for(let v of d)v.host.removeEventListener("hass-action",Z);d.clear(),T=void 0,a()}}};for(let v of n){let I=v.trigger==="idle"?g(v.seconds):0,H={rule:v,number:c.length+1,generation:0,seeded:!1,onChange:v.on_change===!0,delay:g(v.delay),returnAfter:g(v.return_after),idleAfter:I,actionTemplate:J(v.action),returnTemplate:J(v.return_action)};c.push(H),v.trigger==="idle"&&u.push(H)}let Ne=c.some(v=>v.returnAfter||v.rule.return_on_false),Re=!1;if(Se.start=v=>{if(!(M||Re)){if(v.hass.user?.id!==t){Se.dispose();return}Re=!0;for(let I of c)if(I.rule.trigger!=="idle"){if(I.rule.trigger==="template"){if(typeof I.rule.template!="string"||!I.rule.template.trim())continue;I.subscription="template:"+I.rule.template,X(I.subscription,{type:"render_template",template:I.rule.template,variables:{user_id:t},report_errors:!0},H=>Ee(I,H));continue}v.hass.user?.is_admin&&(I.subscription="event:"+I.rule.event_type,X(I.subscription,{type:"subscribe_events",event_type:I.rule.event_type},H=>{C()&&k()?.hass.user?.is_admin&&w(H?.data,I.rule.event_data)&&ze(I,H.data||{})}))}}},u.length)for(let v of se)r.addEventListener(v,R,A);return Ne&&(r.addEventListener("location-changed",L),r.addEventListener("popstate",L),r.addEventListener("hashchange",L)),e.addEventListener?.("disconnected",U),e.addEventListener?.("ready",Y),Se}var Ra=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),o=r?"Code requis":"PIN required",s=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",d=r?"Afficher le code":"Show PIN",c=document.createElement("dialog");c.className="signature-pin-dialog",c.setAttribute("aria-label",o),c.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(k=>'<button type="button" data-digit="'+k+'">'+k+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let u=c.querySelector("form"),h=c.querySelector("input"),m=c.querySelector(".signature-pin-error"),g=c.querySelector("[data-reveal]"),f=c.querySelector("[data-clear]"),b=[...c.querySelectorAll("[data-digit]")],x=c.querySelector('button[type="submit"]');c.querySelector("h2").textContent=o,h.setAttribute("aria-label",s),h.placeholder=s,c.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),f.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),g.setAttribute("aria-label",d),x.setAttribute("aria-label",l),h.inputMode="none",h.readOnly=!0;let w=!1,A=!1,M=!1,N=()=>/^[0-9]+$/.test(h.value),S=()=>{h.disabled=g.disabled=w||A,b.forEach(k=>{k.disabled=w||A}),f.disabled=w||A||!h.value,x.disabled=w||A||!N()},z=()=>{h.type="password",g.setAttribute("aria-pressed","false"),g.setAttribute("aria-label",d)},p=()=>{M||(M=!0,h.value="",z(),c.open&&c.close(),c.remove(),a())},T=k=>{!w&&!A&&!M&&(h.value+=k,S(),h.focus())};b.forEach(k=>k.addEventListener("click",()=>T(k.dataset.digit))),f.addEventListener("click",()=>{h.value="",S(),h.focus()}),h.addEventListener("input",S),g.addEventListener("click",()=>{let k=h.type==="password";h.type=k?"text":"password",g.setAttribute("aria-pressed",String(k)),g.setAttribute("aria-label",k?r?"Masquer le code":"Hide PIN":d),h.focus()}),c.addEventListener("keydown",k=>{if(k.key==="Escape"){k.preventDefault(),k.stopPropagation(),p();return}w||A||k.ctrlKey||k.metaKey||k.altKey||(/^[0-9]$/.test(k.key)?(k.preventDefault(),T(k.key)):["Backspace","Delete"].includes(k.key)?(k.preventDefault(),h.value=k.key==="Delete"?"":h.value.slice(0,-1),S()):k.key==="Enter"&&k.target===h&&(k.preventDefault(),x.disabled||u.requestSubmit()))}),c.querySelector("[data-close]").addEventListener("click",p);let y=k=>{let{left:C,right:E,top:j,bottom:q}=c.getBoundingClientRect();return k.target===c&&(k.clientX<C||k.clientX>E||k.clientY<j||k.clientY>q)},P=!1;c.addEventListener("pointerdown",k=>{P=y(k)}),c.addEventListener("pointercancel",()=>{P=!1}),c.addEventListener("click",k=>{let C=P&&y(k);P=!1,C&&(k.preventDefault(),k.stopPropagation(),p())}),c.addEventListener("cancel",k=>{k.preventDefault(),p()}),c.addEventListener("close",p),u.addEventListener("submit",async k=>{if(k.preventDefault(),M||w||A||!N()||!u.reportValidity())return;if(!n()){h.value="",m.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,A=!0,S();return}w=!0,m.hidden=!0;let C=h.value;h.value="",z(),S();try{let E=await i(C);if(M)return;E?(m.textContent=E,m.hidden=!1):p()}catch{if(M)return;m.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{w=!1,M||(S(),h.focus())}}),S(),e.append(c);try{c.showModal(),h.focus()}catch{p()}return{dialog:c,dismiss:p}},Fi=`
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
`;var Dt=new WeakMap,Da=["hass-action","hass-more-info"];function Wa(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function Oi(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var ol=[...new Set([...Fi.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function sl(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of ol)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=Fi,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function ll(e,t,n,i){let{host:a,options:r,user:o}=e,{index:s,available:l}=Oi(a,t);if(!l)return;if(!Wa(r,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:d,wrapper:c}=sl(a),u=e.hass.language||e.hass.locale?.language||"en",h=u.startsWith("fr"),m=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?gt(String(r.code)):null),g={};return e.pending=g,new Promise((f,b)=>{let x=()=>{let M=Oi(a,t);return Dt.get(a)===e&&e.pending===g&&M.available&&M.index===s&&(!i||i())&&(!a.hass||a.hass.user?.id===o&&a.hass.connection===e.connection)};g.current=x;let A=Ra({root:d,lang:u,available:x,onDismiss:()=>{e.pending===g&&(e.pending=void 0),c.remove(),f()},onSubmit:M=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return h?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(gt(M)!==m.toLowerCase())return h?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!x())return h?"Commande expirée.":"Action expired.";try{f(n())}catch(N){b(N)}}});g.dismiss=A.dismiss})}function Bi(e){let t=Dt.get(e);if(t){Dt.delete(e),t.pending?.dismiss();for(let n of Da)e.removeEventListener(n,t.intercept,!0)}}function qa(e,t,n){let i=t.pin??t.signature_pin,a=Dt.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(Bi(e),!i||i.enabled===!1)return;let r=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(r.delete(s))return;let l=s.composedPath()[0],{index:d}=Oi(e,l);if(!Wa(i,o.user,d))return;s.preventDefault(),s.stopImmediatePropagation();let c=structuredClone(s.detail);if(c&&typeof c=="object")for(let u of Object.getOwnPropertySymbols(s.detail))c[u]=s.detail[u];ll(o,l,()=>{let u=new CustomEvent(s.type,{detail:c,bubbles:!0,composed:!0,cancelable:!0});r.add(u),l.dispatchEvent(u)},c?.[Ii])},Dt.set(e,o);for(let s of Da)e.addEventListener(s,o.intercept,!0)}var Pn=new WeakMap,Va=new WeakMap,Ha=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function Ri(e){return Array.isArray(e)?e.map(Ri):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,Ri(e[t])])):e}function cl(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!Ha(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:o,users:s,enabled:l,...d}=a;d.return_mode==="previous"&&delete d.return_action,(d.return_mode==="previous"||d.return_action)&&delete d.return_mode;let c=JSON.stringify(Ri(d));i.has(c)||i.set(c,d)}return i}function Di(e,t){let n=Pn.get(e);n&&(Pn.delete(e),n.session?.remove(n,t))}function Ua(e){Di(e,!1)}function $a(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!o||!Ha(i.users,a)){Di(e,!0);return}let s=Pn.get(e);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.options===i){s.config=t,s.hass=n;return}let l=cl(i,a,r),d=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.signature===d){Object.assign(s,{config:t,options:i,hass:n});return}Di(e,!0);let c={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:o,signature:d};if(Pn.set(e,c),!l.size)return;let u=Va.get(o);u||Va.set(o,u=new Map);let h=JSON.stringify([a,d]),m=u.get(h);if(!m){let g=e.ownerDocument?.defaultView||window;m=Ba(o,a,[...l.values()],g,()=>{u.get(h)===m&&u.delete(h)}),u.set(h,m)}c.session=m,m.add(c),m.start(c)}var dl={daily_history:Hi,compact:Qt,square:ir,activities:Qn,room:Lr,panel:Nr,header:ua,navigation:pa,weather:fa,wind_rose:xa,flow:za,energy_balance:Li,hue:Ia},ul={daily_history:Bn,compact:en,activities:mr,room:dn,panel:dn,header:xn,navigation:xn,weather:ha,wind_rose:ya,flow:Mn,energy_balance:Mn,hue:Tn},pl=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function ml(e,t){let n=["header","navigation"].includes(t)?Ei(e):void 0,i=new Set([...le(e),...Ut(e,n)]),a=new Set,r=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(r=!0),s.condition==="screen"&&typeof s.media_query=="string"&&a.add(s.media_query);for(let[l,d]of Object.entries(s))["pin","reactions","signature_pin","signature_reactions"].includes(l)||(pl(d)?i.add(d):typeof d=="object"&&o(d))}}return o(e),{ids:[...i],queries:a,location:r}}var Wi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return Ui(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;Vt(t,n),this._stop(),this._config=t,this._fields=fr(t),this._watch=ml(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;return{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return $i(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Ua(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],ul[this.constructor.kind]?.(this.shadowRoot),Bi(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){if(this._stop(),this._connection=t.connection,this._templates=gr(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,!["activities","header","navigation"].includes(n)){let s=()=>{this._dirty=!0,this._schedule()};this._listeners.push(qi(this._config,t.connection,s))}if(n!=="activities")for(let s of this._watch.queries){let l=matchMedia(s),d=()=>{this._dirty=!0,this._schedule()};l.addEventListener("change",d),this._listeners.push(()=>l.removeEventListener("change",d))}}if(qa(this,this._config,t),$a(this,this._config,t),!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(s=>t.states[s]===i.states[s]))return;this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&Kn(this._config,this._renderConfig));let o=this._renderConfig.styles||"";o!==this._styles&&(this._styles=o,(o||this._sheet)&&(this._sheet??=new CSSStyleSheet,this._sheet.replaceSync(o),this.shadowRoot.adoptedStyleSheets=o?[this._sheet]:[])),this._last=t,dl[n](this.shadowRoot,this._renderConfig,t,this._config)}},Ka=window.customCards??=[],Ja=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(Rn)){let r=Dn(e);customElements.get(r)||customElements.define(r,class extends Wi{static kind=e}),Ka.some(o=>o.type===r)||Ka.push({type:r,get name(){return"Signature "+(Ja()?t:n)},get description(){return Ja()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
