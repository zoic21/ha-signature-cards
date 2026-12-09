/*! Signature Cards v6.17.0 | GPL-3.0-only */
function Vo(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function Vn(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var $o=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function oe(e){return typeof e?.condition=="string"&&(!$o.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function se(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:d,...h}=e;return d.length&&(h.weekday=d),h}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=d=>({...r,entity_id:d,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function Ho(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function Ko(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function $n(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(oe(t))return i?i(t):Uo(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>$n(e,l,n,i));if(a==="and")return Ho(o);let s=Ko(o);return a==="not"&&s!==void 0?!s:s}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let o=e.states?.[r],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=Vo(e,t.state??t.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:Vn(e,t.below),s=t.above==null?-1/0:Vn(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],d=Vn(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(d)&&d>s&&d<o})}}function Pt(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>$n(e,a,n,i)===!0):typeof t=="object"&&$n(e,t,n,i)===!0}var Hn=new WeakMap;function Uo(e,t,n){return Hn.get(e)?.get(JSON.stringify(se(t,n)))?.result}function ia(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=Hn.get(t);i||Hn.set(t,i=new Map);let a=new Set;function r(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(p=>r(p,l));return}if(!oe(s)){r(s.conditions,l);return}let c=se(s,l),d=JSON.stringify(c);if(a.has(d))return;a.add(d);let h=i.get(d);h||(h={listeners:new Set},i.set(d,h),h.subscription=Promise.resolve().then(()=>t.subscribeMessage(p=>{if(!(typeof p.result!="boolean"||h.result===p.result)){h.result=p.result;for(let m of h.listeners)m()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),h.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(d=>o(d,l));return}let c=s.entity||l;r(s.visibility,c)}for(let s of["sub_buttons","information"])o(e[s],e.entity);return()=>{for(let s of a){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function f(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function F(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function te(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var Se={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},Kn=e=>"signature-"+e.replaceAll("_","-"),Jo=new Map(Object.keys(Se).map(e=>["custom:"+Kn(e),e])),At=e=>Jo.get(e?.type),Ae={thermostat:"climate",cover:"cover",humidifier:"humidifier"},Bt=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function aa(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(Bt),o=c=>r.find(d=>d.startsWith(c+".")),s=c=>r.find(d=>a[d]?.attributes?.device_class===c),l=(c,d="entity")=>c?{[d]:c}:{};if(Ae[e])return l(o(Ae[e]));switch(e){case"compact":return l(n.find(Bt)??o("sensor")??r[0]);case"gauge":return l(r.find(c=>{let d=a[c]?.state;return typeof d=="string"&&d.trim()&&Number.isFinite(Number(d))})??o("sensor")??r[0]);case"details":{let c=o("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(o("sensor")??r[0]);case"room":return{...l(s("temperature"),"temperature_entity"),...l(s("humidity"),"humidity_entity")};case"activities":{let c=o("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(o("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(o("light"))}}function Un(e){return e?.entity?Bt(e.entity):!!(e?.name&&e.tap_action)}function qe(e,t=At(e)){let n=At(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!Bt(e.entity))throw Error("Signature Cards: invalid entity.");let i=Ae[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="humidifier"&&e.light_entity&&(!Bt(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(["thermostat","cover"].includes(n)&&e.automation_entity&&!Bt(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(n==="thermostat"){if(e.mode_entity&&!Bt(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.climate_controls!=null&&typeof e.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:o,badge:s}=e;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(o!=null&&(!Array.isArray(o)||o.length>3||o.some(l=>!Bt(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(s?.entity&&!Bt(s.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details"].includes(n)&&e.sections!=null&&(!Array.isArray(e.sections)||e.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!Un(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(e.range){let{entity:a,min:r,max:o,step:s=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,o,s].every(Number.isFinite)||s<=0||r>=o||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((o-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!Bt(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function ra(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details"].includes(e)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.compact_mode==="metrics"||t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var oa={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function H(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(oa,i)?`var(--${i}-color, ${oa[i]})`:globalThis.CSS?.supports("color",n)?n:t}function O(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Go(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}function Yo(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=[];for(let o of e.values){let s=O(o?.value),l=Go(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=O(t);if(i===null)return"var(--secondary-text-color, #888)";let a=o=>`rgb(${o.join(", ")})`,r=n[0];for(let o of n.slice(1)){if(i<=o.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let s=(i-r.at)/(o.at-r.at);return a(r.rgb.map((l,c)=>Math.round(l+s*(o.rgb[c]-l))))}r=o}return a(r.rgb)}function Ft(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,s=n.states?.[r?.entity||i]?.state,l=Yo(r,s),c=H(t.color),d=l||H(t.background||t.color);e.style.color=l||H(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let h=!a||["unknown","unavailable"].includes(a.state),p=O(t.icon_opacity);i&&h&&(p=O(t.icon_opacity_unavailable)??p),e.style.opacity=p===null?"":String(Math.max(0,Math.min(1,p)))}function Oe(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function le(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||Oe(e))?n:void 0}function sa(e){let t=i=>i.reduce((a,r,o)=>{let s=r/255,l=s<=.04045?s/12.92:((s+.055)/1.055)**2.4;return a+l*[.2126,.7152,.0722][o]},0),n=t(e);return[255,28].some(i=>{let a=t(e.map(r=>r*.16+i*.84));return(Math.max(n,a)+.05)/(Math.min(n,a)+.05)<3.05})}var Xo=/^[a-z0-9_]+\.[a-z0-9_]+$/,Zo=/^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Qo={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},ts={active:"mdi:exclamation",pending:"mdi:clock-outline"},es={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},Yn="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",Xn=new WeakMap,la=new WeakMap,Jn=new WeakMap;function Qn(e){return typeof e=="string"&&Xo.test(e)}function mt(e){if(!e||typeof e!="object")return[];let t=Xn.get(e);if(t)return t;let n=new Set;function i(r){Qn(r)&&n.add(r)}function a(r,o){if(typeof r=="string"){if(Zo.test(o)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let s of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(r))for(let s of r)a(s,o);else if(r&&typeof r=="object")for(let[s,l]of Object.entries(r))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(s)||a(l,s)}return i(e.entity),a(e,""),t=Object.freeze([...n]),Xn.set(e,t),t}function Zn(e,t){let n=e?.sensors?.[t];return Qn(n)?n:Qo[t]}function Ce(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function We(e,t){let n=e?.alert_manager,i=At(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(s=>Ce(n,s?.alert_manager)):[];(!a||i==="header")&&r.push(n);let o=new Set;for(let s of r)s!==!1&&(o.add(Zn(s,"active")),o.add(Zn(s,"pending")));return[...o]}var ca={records:new Map,truncated:!1};function ns(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),ca;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),ca;let o=i.attributes?.alerts_revision;if(o!=null&&a?.revision===o&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let h of l){if(typeof h?.id!="string"||!Qn(h.entity_id))continue;let[p,m]=h.id.split(":");if(!p||!m)continue;let y=p==="rule"?null:p,x={id:h.id,pack:y,rule:y?null:m},g=s.get(h.entity_id);g?g.push(x):s.set(h.entity_id,[x])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:s,truncated:c};return e.set(n,{source:i,revision:o,count:r,index:d}),d}function Gn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function is(e,t,n,i){let a=Gn(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let l of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(l.pack??l.rule))continue;let c,d;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(a?.packs||{},l.pack))continue;c=Gn(n?.packs,l.pack),d=Gn(a?.packs,l.pack)}let h=[d,a,c,n];i==="pending"&&h.find(p=>p?.ignore_pending!=null)?.ignore_pending===!0||(!r||l.id<r.record.id)&&(r={record:l,policies:h})}if(!r)return null;let o=es[i],s=ts[i];for(let l of r.policies.reverse()){o=H(l?.colors?.[i],o);let c=l?.icons?.[i];typeof c=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(c)&&(s=c)}return{id:r.record.id,entity:t,state:i,icon:s,color:o}}function Ve(e,t,n=mt(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=la.get(a);r||la.set(a,r=new Map);let o=!1;for(let s of["active","pending"]){let l=ns(r,e,Zn(i,s));o||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let h=is(d,c,i,s);if(h)return{...h,truncated:o}}}return null}function ut(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Ve(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",r),o.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${Yn})`,o.style.boxShadow=`0 0 0 2px ${Yn}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function _t(e,t,n,i){let a=n?.alert_manager?.color_card===!0?Ve(t,n,i):null,r=Jn.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),Jn.delete(e);return}let o=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${Yn})`,Jn.set(e,{original:o,applied:e.style.backgroundColor})}function ti(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(Xn.set(t,Object.freeze([...new Set([...mt(e),...mt(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>ti(n,t.items?.[i])))}function Nt(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function U(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function $e(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function da(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return U(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}function Rt(e,t,n={}){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,o=r==null?null:r?a.image_dark:a.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&$e(s),c=l||$e(o)||$e(a.image)||!i&&!n.icon&&$e(s);if(!c)return da(e,t,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),h=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),p=r?a.index_dark??a.index:a.index,m=Number(p??0),y=!l&&(d>1||h>1);if(y&&(!Number.isInteger(m)||m<0||m>=h*d||p==="")){let v=document.createElement("span");return v.dataset.artwork="empty",v.setAttribute("aria-hidden","true"),v}let x=document.createElement("img");x.alt="",x.draggable=!1,x.decoding="async";let g=document.createElement("span");if(g.dataset.artwork=y?"atlas":"image",g.setAttribute("aria-hidden","true"),g.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",x.addEventListener("error",()=>g.replaceChildren(da(e,t,n)),{once:!0}),y){let v=(k,z)=>z===1?0:Math.max(-50,Math.min(50,Number(k)||0));x.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(x.style,{width:d*100+"%",height:h*100+"%",left:-(m%d*100+v(a.offset_x,d))+"%",top:-(Math.floor(m/d)*100+v(r?a.offset_y_dark??a.offset_y:a.offset_y,h))+"%"})}else x.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return x.src=c,g.append(x),g}function ft(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var ei=new WeakMap;function Q(e,t,n,i,a={}){let r=ei.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let o={hass:t,host:n,entityId:i,config:a};ei.set(e,o);let s,l,c,d=!1,h=!1,p=g=>{let v=o.config[g+"_action"];return v&&v!=="none"&&v.action!=="none"},m=g=>{e.isConnected&&ft(o.hass,o.host,o.entityId,o.config[g+"_action"],e)},y=g=>{for(let v of g.composedPath()){if(v===e)break;if(v?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||ei.has(v))return!0}return!1},x=()=>{clearTimeout(s),c=null};e.addEventListener("pointerdown",g=>{y(g)||g.button!==0||g.isPrimary===!1||(x(),h=d=!1,c=[g.clientX,g.clientY],p("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,d=!0,m("hold")},500)))}),e.addEventListener("pointermove",g=>{c&&Math.hypot(g.clientX-c[0],g.clientY-c[1])>8&&(h=!0,x())});for(let g of["pointercancel","pointerleave"])e.addEventListener(g,()=>{c&&(h=!0),x()});e.addEventListener("pointerup",x),e.addEventListener("contextmenu",g=>{!y(g)&&p("hold")&&g.preventDefault()}),e.addEventListener("click",g=>{if(!y(g)){if(g.stopPropagation(),d||h){d=h=!1;return}if(!p("double_tap")||g.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",g=>{!y(g)&&!g.repeat&&(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),g.stopPropagation(),m("tap"))}))}var ce=`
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
`,as=e=>e;function rs(e,t=f("button","select-face")){let n=!t.firstChild,i=n?f("span","selector-icon",t):null,a=n?f("span","caption",t):null,r=U("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let o=f("div","sub selector"),s=f("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(t);let l=f("select","selector-fallback",o),c=[],d,h,p,m=[],y;function x(v,k){l.disabled||v===p||!c.includes(v)||e(v,k)}s.addEventListener("wa-select",v=>x(v.detail?.item?.value,t)),l.addEventListener("change",()=>{let v=l.value;l.value=p,x(v,l)});function g({values:v,value:k,label:z,caption:M,glyph:S,disabled:A=!1,optionLabel:E=as}){c=v;let u=JSON.stringify(c);if(u!==d||E!==h){for(let P of m)P.remove();m=c.map(P=>{let b=f("ha-dropdown-item");return b.setAttribute("value",P),F(b,E(P)),b}),s.append(...m),l.replaceChildren(...c.map(P=>new Option(E(P),P))),d=u,h=E}p=k,l.value=p;for(let P of m)P.toggleAttribute("selected",P.getAttribute("value")===p);l.disabled=t.disabled=A||!c.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",z),t.setAttribute("aria-label",z),t.title=z,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(F(a,M),S!==y&&(i.replaceChildren(...S?[U(S)]:[]),y=S),i.hidden=!S)}return{el:o,face:t,chevron:r,select:l,update:g}}function Ut(e,t,n){let i,a=rs((r,o)=>{let{hass:s,id:l,domain:c,media:d}=i;ft(s,e,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:r}:{option:r}},o)},t);return{...a,update(r,o,s,l=!1,c={}){let d=o?.split(".")[0],h=d==="media_player",p=r.states?.[o],m=p?.attributes?.[h?"source_list":"options"],y=Array.isArray(m)?m:[],x=(h?p?.attributes?.source:p?.state)??"",g=s||p?.attributes?.friendly_name||o||"—",v=n?y.includes(x)?n(x):"—":h?x:p&&Nt(r,o);i={hass:r,id:o,domain:d,media:h},a.update({values:y,value:x,label:g,optionLabel:n,caption:c.show_state===!1?c.name:v||c.name||g,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(p?.state)})}}}var os=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function Tt(e,t,n,i,a=!1){let r=e.states?.[t],o=n?r?.attributes?.[n]:r?.state,s=O(o),l=s!==null,c=l&&!n?String(r?.attributes?.unit_of_measurement??""):"";if(l&&Number.isInteger(i)&&i>=0&&i<=6){let m=new Intl.NumberFormat(e.locale?.language||e.language,{maximumFractionDigits:i,minimumFractionDigits:a?i:0}).format(s);return{value:m,unit:c,text:c?`${m} ${c}`:m,numeric:l}}let d=String(Nt(e,t,n)??"—"),h=c&&d.endsWith(c)?d.slice(0,-c.length).trimEnd():d,p=c&&!d.endsWith(c)?`${d} ${c}`:d;return{value:h,unit:c,text:p,numeric:l}}function Jt(e,t,n){let i=Tt(e,t,n.attribute,n.precision,n.fixed_precision);return n.numeric_only&&!i.numeric?"—":i.text}function Dt(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return os.test(r)?{text:Tt(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?Tt(e,i).text:String(t.text),entity:i}}var ss=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),ls={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function He(e){let t=e.entity?.split(".")[0],n=ls[t]||(ss.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function ii(e,t="°C"){if(!Ke(e))return null;let n=e.attributes;return ri(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function cs(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?ii(e,n):ri(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function ai(e){let t=e?.attributes||{};return ri(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function ri(e,t,n,i,a){let[r,o,s,l]=[t,n,i,a].map(O);if([r,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(e?.state))return null;let c=d=>Math.min(s,Math.max(o,Number((r+d*l).toFixed(10))));return{value:r,min:o,max:s,step:l,down:c(-1),up:c(1)}}function Ke(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function ze(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function de(e,t){e.setAttribute("aria-label",t),e.title=t}function ni(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function qt(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Ue(e,t,n){let i=t.entity,a=i?.split(".")[0],r=He(t),o=[],s,l,c,d,h,p=()=>ft(s,n,i,{action:"more-info"}),m=(g,v={})=>ft(s,n,i,{action:"perform-action",perform_action:`${a}.${g}`,target:{entity_id:i},data:v}),y=g=>{s=g,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let v of o)v();e.hidden=![...e.children].some(v=>!v.hidden)};function x(g,v,k,z,M,S){let A=ni(e);return A.append(U(g)),A.addEventListener("click",z),o.push(()=>{de(A,ze(s,v,k)),A.hidden=S?!S():!1,A.disabled=c||(M?!M():!1)}),A}if(r==="toggle"){let g=ni(e,"switch");g.setAttribute("role","switch"),g.addEventListener("click",()=>ft(s,n,i,{action:"toggle"})),o.push(()=>{de(g,l?.attributes?.friendly_name||t.name||i),g.setAttribute("aria-checked",String(l?.state==="on")),g.disabled=c})}else if(["number","climate","humidity"].includes(r)){let M=function(E){if(d||!h||h[E]===h.value)return;d={before:h.value,timer:setTimeout(()=>{d=void 0,y(s)},5e3)};let u=h[E];y(s),m(`set_${k}`,{[k]:u})},g=r==="climate",v=r==="humidity",k=g?"temperature":v?"humidity":"value",z=()=>v?"%":g?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{h=v?ai(l):cs(l,g,z()),d&&d.before!==h?.value&&(clearTimeout(d.timer),d=void 0)});let S=()=>v?l?.attributes?.humidity!=null:!g||Ke(l);x("mdi:minus","Diminuer","Decrease",()=>M("down"),()=>h&&h.down!==h.value&&!d,S);let A=ni(e);A.addEventListener("click",p),o.push(()=>{A.hidden=!S();let E=h?.value;A.textContent=E==null?"—":`${new Intl.NumberFormat(s.locale?.language||s.language,{maximumFractionDigits:10}).format(E)}${z()?` ${z()}`:""}`,de(A,`${ze(s,"Détails","Details")} · ${A.textContent}`)}),x("mdi:plus","Augmenter","Increase",()=>M("up"),()=>h&&h.up!==h.value&&!d,S)}else if(r==="cover"){let v=function(k){if(l?.attributes?.assumed_state)return!0;let z=O(l?.attributes?.current_position);return k?l?.state!=="opening"&&(z===null?l?.state!=="open":z<100):l?.state!=="closing"&&(z===null?l?.state!=="closed":z>0)},g=k=>qt(l,k);x("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>v(!0),()=>g(1)),x("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>g(8)),x("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>v(!1),()=>g(2))}else if(r==="media"){let g=()=>l?.state==="playing",v=()=>["off","standby"].includes(l?.state),k=t.hide||{},z=()=>v()?"turn_on":"turn_off";x("mdi:power","Marche / arrêt","Power",()=>m(z()),null,()=>!k.power_button&&qt(l,v()?128:256)),x("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!v(),()=>!k.previous_button&&qt(l,16)),x("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!v(),()=>!k.next_button&&qt(l,32));let M=()=>g()?qt(l,1)?"media_pause":"media_stop":"media_play",S=x("mdi:play","Lecture","Play",()=>m(M()),()=>!v(),()=>!k.play_pause_button&&qt(l,g()?4097:16384));o.push(()=>{let P=M(),b={media_pause:"pause",media_stop:"stop",media_play:"play"}[P];S.firstChild.icon=`mdi:${b}`;let T=P==="media_stop"?ze(s,"Arrêter","Stop"):g()?"Pause":ze(s,"Lecture","Play");de(S,T)});let A=x("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!v(),()=>!k.volume_button&&qt(l,8));o.push(()=>{let P=l?.attributes?.is_volume_muted===!0;A.firstChild.icon=P?"mdi:volume-off":"mdi:volume-high",A.setAttribute("aria-pressed",String(P)),P&&de(A,ze(s,"Rétablir le son","Unmute"))});let E=()=>!k.volume_button&&qt(l,1024)&&!qt(l,4);x("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!v(),E),x("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!v(),E);let u=document.createElement("input");u.type="range",u.min="0",u.max="100",u.step="1",e.append(u),u.addEventListener("change",()=>{m("volume_set",{volume_level:Number(u.value)/100})===!1&&(u.value=String(Math.round((O(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let P=O(l?.attributes?.volume_level);u.hidden=k.volume_button===!0||!qt(l,4),u.disabled=c||v()||P===null,u.matches(":active")||(u.value=String(Math.round((P??0)*100))),de(u,"Volume"),u.setAttribute("aria-valuetext",`${u.value} %`)})}else if(r==="select"){let g=Ut(n);e.append(g.el),o.push(()=>g.update(s,i,t.name,c,{...t,show_state:!0}))}return{update:y,dispose(){clearTimeout(d?.timer)}}}function ua(e,t,n){let{entity:i,min:a,max:r,step:o=1,end_value:s,unit:l=""}=t,c=f("div","range",e),d=H(t.color,"");d&&c.style.setProperty("--range-accent",d);let h=f("output","range-value",c),p=f("input","range-input",c),m=f("span","range-error",c);m.hidden=!0,m.setAttribute("role","alert"),p.type="range",p.min=a,p.max=s==null?r:r+o,p.step=o;let y,x,g=!1,v;function k(S){let A=S==null?"—":S===s?s:[S,l].filter(E=>E!=="").join(" ");c.style.setProperty("--range-fill",(Number(p.value)-a)/(Number(p.max)-a)*100+"%"),F(h,A),p.setAttribute("aria-valuetext",A)}let z=()=>s!=null&&Number(p.value)>r?s:p.value;function M(S){y=S;let A=y.states?.[i],E=A?.state;if(x!==void 0&&E===x&&(clearTimeout(v),x=void 0),p.disabled=!A||["unknown","unavailable"].includes(E)||x!==void 0,p.setAttribute("aria-label",t.label||A?.attributes?.friendly_name||i),x!==void 0||g)return;let u=E!=null&&E!==""&&Number.isFinite(Number(E));p.value=s!=null&&E===s?p.max:u?Math.min(Number(E),r):a,k(s!=null&&E===s||u?E:null)}p.addEventListener("input",()=>{g=!0,m.hidden=!0,k(z())});for(let S of["blur","pointercancel"])p.addEventListener(S,()=>{g=!1,M(y)});return p.addEventListener("change",()=>{g=!1;let S=z();if(S===y.states[i]?.state){M(y);return}let A=i.split(".")[0];if(ft(y,n,i,{action:"perform-action",perform_action:A+".set_value",target:{entity_id:i},data:{value:A==="input_text"?S:Number(S)}},p)===!1){M(y);return}x=S,p.disabled=!0,v=setTimeout(()=>{x=void 0,F(m,(y.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),m.hidden=!1,M(y)},8e3)}),{update:M,dispose(){clearTimeout(v)}}}var Je=`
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
.name { font-weight:var(--signature-font-weight-semibold,600); letter-spacing:-.2px; line-height:1.35; }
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
${ce}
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
.compact-metrics { padding:9px 12px; gap:7px }
.compact-metrics .identity { flex:1 0 100% }
.compact-chevron { flex:none; margin-inline-start:auto; color:var(--secondary-text-color); --mdc-icon-size:16px }
.compact-metrics .subs,.compact-metrics .lane {
  display:grid; grid-template-columns:repeat(var(--sub-columns,2),minmax(0,1fr)); gap:5px 12px;
}
.compact-metrics .subs {
  flex:1 0 100%; width:100%; margin-inline:0; padding-block-start:5px;
  border-block-start:1px solid var(--divider-color,color-mix(in srgb,currentColor 10%,transparent));
}
.compact-metrics .lane { grid-column:1/-1; min-width:0 }
.compact-metrics .sub.measurement {
  min-height:36px; padding:2px 6px; flex-direction:column; align-items:flex-start;
  justify-content:center; gap:2px; text-align:start; white-space:normal;
}
.compact-metrics .sub.measurement.flat { padding-inline:0 }
.measurement-label,.measurement-reading { max-width:100%; overflow-wrap:anywhere; line-height:1.2 }
.measurement-label { color:var(--secondary-text-color,#777); font-size:var(--signature-caption-font-size,12px) }
.measurement-reading {
  font-size:var(--signature-value-unit-font-size,16px);
  font-weight:var(--signature-font-weight-semibold,600); font-variant-numeric:tabular-nums;
}
.measurement-unit {
  margin-inline-start:.26em; font-weight:400;
  font-size:var(--signature-caption-font-size,12px); color:var(--secondary-text-color,#777);
}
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
.has-range .lane:first-child:not([hidden]) { justify-content:flex-end }
.has-range .lane:first-child:not([hidden]):has(> :only-child) { display:flex }
.has-range .range-input::-webkit-slider-runnable-track { height:6px;border-radius:6px;background:linear-gradient(to right,currentColor var(--range-fill),var(--divider-color) var(--range-fill)) }
.has-range .range-input::-webkit-slider-thumb { appearance:none;width:20px;height:20px;margin-top:-7px;border-radius:50%;background:var(--signature-switch-thumb-color,#fff);box-shadow:0 1px 5px #0003 }
.has-range .range-input::-moz-range-track { height:6px;border-radius:6px;background:var(--divider-color) }
.has-range .range-input::-moz-range-progress { height:6px;border-radius:6px;background:currentColor }
.has-range .range-input::-moz-range-thumb { width:20px;height:20px;border:0;border-radius:50%;background:var(--signature-switch-thumb-color,#fff);box-shadow:0 1px 5px #0003 }
`;var Ye=new WeakMap,Ge={action:"more-info"},pa={action:"none"},ds=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function us(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&ds.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function ps(e,t){let{fill:n,entity:i}=t;if(!n||n.enabled===!1||!["none","toggle"].includes(He(t)))return null;let a=e.states?.[i],r=O(a?.state),o=n.reference_entity&&e.states?.[n.reference_entity],s=O(n.reference_entity?o?.state:n.max);return n.reference_entity&&(a?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||r===null||s===null||s<=0?null:Math.min(100,Math.max(0,r/s*100))}function ms(e,t,n){if(!n||!t.includes("**")){F(e,t);return}if(e.dataset.boldText===t&&e.querySelector("strong"))return;e.dataset.boldText=t;let i=t.split(/(\*\*[^*]+\*\*)/g);e.replaceChildren(...i.map(a=>{if(!a.startsWith("**")||!a.endsWith("**"))return document.createTextNode(a);let r=f("strong");return r.textContent=a.slice(2,-2),r}))}function hs(e,t,n,i,a,r){let o=n.entity||a.entity;if(n.type==="select"){let k=Ut(i);return e.append(k.el),k.el.dataset.pinIndex=String(r+1),k.el.dataset.classes=n.css_class||"",Number.isFinite(n.width)&&(k.el.style.maxWidth=n.width+"px"),k.el.classList.toggle("flat",n.show_background===!1),n.subtitle&&F(f("span","sub-detail",k.face),n.subtitle),z=>{k.el.hidden=!Pt(z,n.visibility,o),k.update(z,o,n.name,!1,n)}}let s=n.type==="mode_badge"&&a.show_icon!==!1,l=n.type==="switch",c=a.compact_mode==="metrics"&&!s&&!l&&!!n.entity&&n.show_state!==!1,d=f("button",s?"mode-badge":l?"switch":"sub",s?t:e);d.dataset.classes=n.css_class||"",d.dataset.pinIndex=String(r+1),Number.isFinite(n.width)&&(d.style.width=n.width+"px");let h=!l&&!s&&n.show_icon!==!1&&(n.icon||n.image||n.illustration||n.show_icon===!0||!n.show_state&&!n.name)?f("span","sub-icon",d):null,p=l?null:f("span",c?"measurement-label":"caption",d),m=c?f("span","measurement-reading",d):null,y=m&&f("span",null,m),x=m&&f("span","measurement-unit",m);d.classList.toggle("measurement",c);let g=!l&&!s&&n.subtitle?f("span","sub-detail",d):null;g&&F(g,n.subtitle);let v;return d.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&d.setAttribute("role","switch"),k=>{if(d.hidden=!Pt(k,n.visibility,o),d.hidden)return;let z=k.states?.[o],M=n.name??(n.show_name||s||c?z?.attributes?.friendly_name:"");s&&!n.name&&(M=z?.state==="on"?"Auto":z?.state==="off"?(k.language||"").startsWith("fr")?"Manuel":"Manual":"—");let S=n.show_state??(!h&&!M&&!l),A=n.show_name===!1?"":M,E;if(c){let w=Tt(k,o,n.attribute,n.precision,n.fixed_precision),C=n.numeric_only&&!w.numeric;E=C?"—":w.text,F(p,A),p.hidden=!A,F(y,C?"—":w.value),F(x,w.unit),x.hidden=!w.unit||C}else E=S?Jt(k,o,n):"";let u=[A,E].filter(Boolean).join(" "),P=String(u||M||z?.attributes?.friendly_name||o||"—"),b=O(n.opacity);if(d.style.opacity=b===null?"":String(Math.max(0,Math.min(1,b))),l&&n.color&&d.style.setProperty("--switch-accent",H(n.color,"var(--accent)")),!l&&!s&&n.color&&(d.style.color=H(n.color,"")),!s&&!l&&n.show_background!==!1&&n.background&&(d.style.backgroundColor=H(n.background,"")),d.style.setProperty("--sub-border",H(n.border_color,"transparent")),d.setAttribute("aria-label",[P,n.subtitle].filter(Boolean).join(" · ")),d.title=P,p&&!c&&F(p,s?P.charAt(0):u),l&&d.setAttribute("aria-checked",String(z?.state==="on"||z?.state==="locked")),h){let w=[n.image,n.illustration,k.themes?.darkMode,n.icon||z?.attributes?.icon,z?.attributes?.entity_picture,!!z];(!v||w.some((C,L)=>C!==v[L]))&&(h.replaceChildren(Rt(k,o,n)),v=w),h.firstChild?.localName==="ha-state-icon"&&(h.firstChild.hass=k,h.firstChild.stateObj=z),(n.color||n.icon_color||n.color_thresholds)&&(Ft(h,{...n,show_background:!1},k,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(d.style.backgroundColor=`color-mix(in srgb, ${h.style.color} 16%, var(--surface))`))}s&&n.background&&(d.style.backgroundColor=H(n.background,"")),s&&n.color&&(d.style.color=H(n.color,""));let T=l||s?{action:"toggle"}:o?Ge:pa;Q(d,k,i,o,{...n,tap_action:n.tap_action??T})}}function fs(e,t){let n=f("style");n.textContent=Je;let i=f("ha-card"),a=t.compact_mode==="metrics";i.classList.toggle("compact-metrics",a),i.classList.toggle("commands-only",t.commands_only===!0),i.classList.toggle("presence-indicators",t.presence_indicators===!0),i.classList.toggle("controls-stacked",t.control_layout==="stacked"),i.classList.toggle("subs-below",t.sub_button_layout==="below"),i.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(i.classList.add("subs-columns"),i.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&i.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(n,i);let r=f("div","gauge",i),o=f("button","main",i),s=f("div","identity",i),l=f("span","icon-box",s),c=f(t.icon_actions?"button":"span","icon",l),d=f("span","words",s),h=f("span","name",d),p=f("button","secondary",d),m=t.tap_action?.action??t.tap_action??(t.entity?"more-info":"none");if(a&&["navigate","more-info"].includes(m)){let N=U("mdi:chevron-right");N.className="compact-chevron",s.append(N)}let y=t.value_style==="button"&&!!t.entity,x=f(t.entity?"button":"span","value",i),g=f("span","reading",x),v=f("span","unit",x),k=f("div","subs",i),z=f("div","controls",i);t.sub_buttons_position==="end"&&i.append(k);let M=t.range&&ua(i,t.range,e.host);i.classList.toggle("has-range",!!M);let S=Ue(z,t,e.host),A=(t.sub_buttons??[]).filter(Boolean),E=new Map;function u(N){if(!N)return k;if(!E.has(N)){let I=f("div","lane",k);I.dataset.group=N,E.set(N,I)}return E.get(N)}let P=A.map((N,I)=>hs(u(N.group_name),l,N,e.host,t,I)),b=mt(t),T,w,C={root:e,config:t,card:i,update:L,dispose(){S.dispose(),M?.dispose()}};function L(N){let I=t.entity,J=N.states?.[I],X=He(t),q=t.compact_mode==="value",D=t.name??J?.attributes?.friendly_name??I??"—",tt=!!I||[t.tap_action,t.hold_action,t.double_tap_action].some(Boolean),ht=t.tap_action??(I?Ge:pa);o.hidden=!tt||t.presence_indicators===!0,o.setAttribute("aria-label",String(D)),Q(o,N,e.host,I,{...t,tap_action:ht}),i.style.setProperty("--accent",H(t.color)),i.dataset.controlKind=X,i.classList.toggle("no-hover",t.hover===!1),i.classList.toggle("tinted",String(t.color_background).toLowerCase()==="true"),i.style.borderColor=H(t.border_color,"");let et=O(t.flat_button_padding);et!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,et))}px`);let K=ps(N,t);r.hidden=K===null,K!==null&&i.style.setProperty("--fill",`${K}%`),h.hidden=t.show_name===!1,h.classList.toggle("two-lines",t.name_lines===2||!q),F(h,String(D));let ot=Tt(N,I,t.attribute,t.precision);if(t.state!=null){let Z=String(t.state),nt=Z.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);ot={text:Z,value:nt?nt[1].trim():Z,unit:nt?.[2]||"",numeric:O(Z)!==null||!!nt}}x.hidden=!q||t.show_state===!1||["number","climate","humidity"].includes(X)||!I&&t.state==null,x.classList.toggle("button",y),x.classList.toggle("flat",t.value_background===!1),x.classList.toggle("textual",!ot.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(ot.value)),I&&(Q(x,N,e.host,I,{tap_action:Ge}),x.setAttribute("aria-label",`${D} · ${ot.text}`)),F(g,ot.value),F(v,ot.unit),v.hidden=!ot.unit;let it=Dt(N,t.secondary,I);t.secondary==null&&!q&&t.show_state!==!1&&(I||t.state!=null)&&(it.text=X==="media"&&J?.attributes?.media_title?[J.attributes.media_title,J.attributes.media_artist].filter(Boolean).join(" · "):ot.text),p.hidden=!it.text,p.classList.toggle("multiline",t.multiline===!0||q&&t.secondary!=null&&t.multiline!==!1),p.classList.toggle("action",!!it.entity),p.tabIndex=it.entity?0:-1,it.entity&&Q(p,N,e.host,it.entity,{tap_action:Ge}),ms(p,it.text,t.secondary_bold);let j=J?.attributes?.[t.secondary_swatch_attribute];if(t.secondary_swatch_attribute&&it.text&&!["unknown","unavailable"].includes(J?.state)&&J?.attributes?.[t.secondary_swatch_empty_attribute]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(j)&&!(j.length===9&&j.endsWith("00"))){let Z=f("span","secondary-swatch");Z.style.backgroundColor=j.slice(0,7),p.querySelector(".secondary-swatch")?.remove(),p.prepend(Z)}else p.querySelector(".secondary-swatch")?.remove();s.hidden=!!t.commands_only||t.presence_indicators===!0,t.icon_actions&&(c.setAttribute("aria-label",t.icon_actions.label||D),Q(c,N,e.host,I,t.icon_actions));let W=[!!J,J?.attributes?.entity_picture,J?.attributes?.icon,N.themes?.darkMode];(!T||W.some((Z,nt)=>Z!==T[nt]))&&(c.replaceChildren(Rt(N,I,t)),T=W),c.firstChild?.localName==="ha-state-icon"&&(c.firstChild.hass=N,c.firstChild.stateObj=J);let $=t.icon_rgb&&le(J),at=$?"rgb("+$.join(", ")+")":void 0;Ft(c,at?{...t,color:at,icon_color:at}:us(t,J,X),N,I),c.style.stroke=t.icon_rgb_outline&&$&&sa($)?"var(--primary-text-color)":"",c.style.strokeWidth=c.style.stroke?"1.5px":"",c.hidden=t.show_icon===!1,w?.remove(),w=ut(N,t,b),w?(l.append(w),l.style.minWidth=c.hidden?"16px":""):l.style.minWidth="",l.hidden=c.hidden&&!w;for(let Z of P)Z(N);for(let Z of E.values())Z.hidden=![...Z.children].some(nt=>!nt.hidden);k.hidden=![...k.children].some(Z=>!Z.hidden),M?.update(N),S.update(N),_t(i,N,t,b),t.commands_only&&te(C,!k.hidden||e.host.editMode||e.host.preview)}return C}function Xe(e,t,n){let i=Ye.get(e);if(!i||i.config!==t||i.card.parentNode!==e){let a=i?.ownsHidden;i?.dispose(),i=fs(e,t),i.ownsHidden=a,Ye.set(e,i),a&&!t.commands_only&&te(i,!0)}i.update(n)}function Ze(e){let t=Ye.get(e);t&&te(t,!0),t?.dispose(),Ye.delete(e)}var Qe=10;function ue(e){let t=f("div","scale",e),n=f("div","ticks",t);n.setAttribute("aria-hidden","true");let i=f("div","graduations",n),a=Array.from({length:Qe+1},(o,s)=>{let l=f("span","mark",i);return l.style.setProperty("--mark",s/Qe*100+"%"),l.toggleAttribute("data-major",s%(Qe/2)===0),l});f("span","knob",n);let r=f("input","ruler",t);return r.type="range",{scale:t,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o));let c=Number(r.min),d=Number(r.max),h=Math.min(1,Math.max(0,(o-c)/(d-c)));t.style.setProperty("--position",h*100+"%"),a.forEach((p,m)=>p.toggleAttribute("data-reached",m/Qe<=h)),r.setAttribute("aria-valuetext",s)}}}function tn(e,t,n,i){let a=i.mode_badge,r=a?.tap_action,o=typeof r=="string"?r:r?.action,s=f("span","mode-badge",t),l=o&&o!=="none"?f("button","mode-toggle",e):null;return s.setAttribute("role","img"),l&&s.setAttribute("aria-hidden","true"),(c,d,h=!1)=>{let p=String(a?.state??c.states?.[i.automation_entity]?.state??"").trim().toLowerCase(),m=p==="on"||p==="auto",y=["off","manuel","manual"].includes(p);if(s.hidden=!m&&!y||h&&!a,l&&(l.hidden=s.hidden),s.hidden)return;let x=m?d?"Automatique":"Automatic":d?"Manuel":"Manual";if(s.dataset.auto=String(m),F(s,m?"A":"M"),s.setAttribute("aria-label",x),l){let g=d?"Basculer le mode":"Switch mode";l.setAttribute("aria-label",`${x} · ${g}`),l.title=l.getAttribute("aria-label"),Q(l,c,n,i.automation_entity||i.entity,{tap_action:r})}}}var gs=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],fa=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),ma=new Map([...fa.keys()].map((e,t)=>[e,t])),ha=e=>ma.get(e.toLowerCase())??ma.size;function bs(e){return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.trim()))].sort((t,n)=>ha(t)-ha(n)):[]}function ga(e,t,n){let i=f("div","climate-footer",e),a=f("div","hvac-modes",i);a.setAttribute("role","group");let r=gs.map(([T,w,C,L])=>{let N=f("button","hvac-mode-button",a);N.dataset.mode=T,N.append(U(L));let I=f("span",null,N);return N.addEventListener("click",()=>P("hvac_mode",T,N)),{mode:T,fr:w,en:C,button:N,label:I}}),o=f("div","fan-footer",i);o.setAttribute("role","group");let s=f("span","fan-label",o);s.append(U("mdi:fan"));let l=f("span",null,s),c=f("div","fan-stepper",o),d=f("button","fan-step",c);d.append(U("mdi:minus"));let h=f("output","fan-level",c),p=f("span","fan-value",h),m=f("span","fan-bars",h);m.setAttribute("aria-hidden","true");let y=Array.from({length:3},()=>f("span",null,m)),x=f("button","fan-step",c);x.append(U("mdi:plus"));let g,v,k,z,M,S,A,E=T=>T==="hvac_mode"?v?.state:v?.attributes?.fan_mode;function u(){clearTimeout(A),S=void 0}function P(T,w,C){let L=E(T);if(C.disabled||!w||w===L||S)return;S={key:T,previous:L},A=setTimeout(()=>{u(),b()},5e3),ft(g,t,n,{action:"perform-action",perform_action:`climate.set_${T}`,target:{entity_id:n},data:{[T]:w}},C)===!1&&u(),b()}function b(){let T=E("hvac_mode"),w=v?.attributes?.hvac_modes;a.setAttribute("aria-label",z?"Mode de la climatisation":"HVAC mode");for(let{mode:D,fr:tt,en:ht,button:et,label:K}of r)et.hidden=!Array.isArray(w)||!w.includes(D),et.disabled=!k||!!S||et.hidden,et.setAttribute("aria-pressed",String(T===D)),F(K,z?tt:ht);a.hidden=r.every(({button:D})=>D.hidden);let C=z?"Ventilation":"Fan speed",L=E("fan_mode"),N=M.indexOf(L),I=fa.get(String(L).toLowerCase()),J=M.filter(D=>D.toLowerCase()!=="auto"),X=Math.round((J.indexOf(L)+1)/Math.max(1,J.length)*y.length),q=!k||T==="off"||!!S;o.hidden=!M.length,o.setAttribute("aria-label",C),o.toggleAttribute("data-disabled",!k||T==="off"),F(l,C),F(p,k?I?.[z?0:1]??L??"—":"—"),y.forEach((D,tt)=>D.toggleAttribute("data-filled",k&&tt<X)),d.setAttribute("aria-label",z?"Réduire la ventilation":"Decrease fan speed"),x.setAttribute("aria-label",z?"Augmenter la ventilation":"Increase fan speed"),d.disabled=q||N<=0,x.disabled=q||N>=M.length-1,i.hidden=a.hidden&&o.hidden}return d.addEventListener("click",()=>P("fan_mode",M[M.indexOf(E("fan_mode"))-1],d)),x.addEventListener("click",()=>P("fan_mode",M[M.indexOf(E("fan_mode"))+1],x)),{update(T,w,C,L){g=T,v=w,k=C,z=L,M=bs(v?.attributes?.fan_modes),S&&(!k||E(S.key)!==S.previous)&&u(),b()},dispose:u}}var oi=135,pe=36;function en(e){let t=f("div","scale dial-scale",e),n=f("div","ticks dial-ticks",t);n.setAttribute("aria-hidden","true");let i=Array.from({length:pe+1},(a,r)=>{let o=f("span","dial-mark",n);return o.style.setProperty("--dial-rotation",String(2*r/pe-1)),o.toggleAttribute("data-major",r%6===0),o});return{scale:t,ticks:n,paintDial(a){i.forEach((r,o)=>r.toggleAttribute("data-reached",a!==null&&o/pe<=a))}}}var nn=`
.dial-scale { position:absolute; inset:0; height:auto; margin:0; z-index:1; border-radius:50% }
.dial-ticks { position:absolute; inset:0; pointer-events:none; direction:ltr }
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit {
  position:absolute; inset:0; transform:rotate(calc(var(--dial-rotation,0) * var(--dial-sweep,${oi}deg)));
}
.dial-mark::before {
  content:""; position:absolute; left:50%; top:8px; transform:translateX(-50%);
  width:2px; height:6px; border-radius:2px; background:var(--dial-tick);
}
.dial-mark[data-major]::before { top:6px; height:9px }
.dial-mark[data-reached]::before { background:var(--tone) }
@media(forced-colors:active) {
  .dial-ticks { display:block; forced-color-adjust:none }
  .dial-mark::before { background:GrayText }
  .dial-mark[data-reached]::before { background:Highlight }
}
`;var ba=(e,t)=>Math.max(-t,Math.min(t,e)),xa=e=>Array.from({length:pe+1},(t,n)=>{let i=2*Math.PI*n/pe;return`${50+e*Math.cos(i)}% ${50+e*Math.sin(i)}%`}),xs=`polygon(evenodd,${[...xa(50),...xa(27.5)].join(",")})`;function ya(e,t){let n=f("div","dial-meter",e),i=f("div","dial-face",n),{scale:a,ticks:r,paintDial:o}=en(i),s=f("span","dial-orbit",r);f("span","dial-knob",s);let l=f("input","ruler dial-input",a);l.type="range";let c=f("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=xs,c.addEventListener("click",y=>y.stopPropagation());let d;function h(){let y=d?.id;d=void 0,y!=null&&c.hasPointerCapture(y)&&c.releasePointerCapture(y)}function p(y){let x=i.getBoundingClientRect(),g=y.clientX-x.left-x.width/2,v=y.clientY-x.top-x.height/2;return{angle:Math.atan2(g,-v)*180/Math.PI,distance:Math.hypot(g,v)/(x.width/2)}}function m(){let y=Number(l.min),x=Number(l.max),{rotation:g,sweep:v}=d;l.valueAsNumber=y+(g+v)/(2*v)*(x-y),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",y=>{if(l.disabled||!y.isPrimary||y.button!==0)return;y.preventDefault();let{angle:x,distance:g}=p(y);if(g<.55||g>1.16)return;l.focus({preventScroll:!0}),c.setPointerCapture(y.pointerId);let v=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||oi;d={id:y.pointerId,angle:x,sweep:v,rotation:ba(x,v)},m()}),c.addEventListener("pointermove",y=>{if(l.disabled||d?.id!==y.pointerId)return;let{angle:x,distance:g}=p(y);if(g<.35)return;let v=(x-d.angle+540)%360-180;d.rotation=ba(d.rotation+v,d.sweep),d.angle=x,m()}),c.addEventListener("pointerup",y=>{d?.id===y.pointerId&&(h(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",h);for(let y of["pointercancel","lostpointercapture"])c.addEventListener(y,x=>{d?.id===x.pointerId&&(h(),t())});return{face:i,scale:a,input:l,setBounds(y,x,g){h(),l.min=String(y),l.max=String(x),l.step=String(g)},paint(y,x,g){g||(l.value=String(y));let v=Number(l.min),k=Number(l.max),z=Math.max(0,Math.min(1,(y-v)/(k-v)));s.style.setProperty("--dial-rotation",String(2*z-1)),o(z),l.setAttribute("aria-valuetext",x)}}}var me=`
:host { display:block; min-width:0; height:100%; container-type:inline-size }
* { box-sizing:border-box }
:host([hidden]),[hidden] { display:none !important }
ha-card {
  --surface:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --tone:var(--accent-override,var(--device-tone,var(--quiet)));
  display:grid; grid-template-rows:1fr auto auto; row-gap:2px; min-height:128px; height:100%;
  padding:7px 7px 1px; border-radius:var(--signature-card-border-radius,22px);
  background:var(--surface); color:var(--ink);
  border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--ink) 5%,transparent));
  box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0 / 6%)));
  font-family:var(--signature-font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif);
  font-variant-numeric:tabular-nums;
}
button,input { font:inherit; color:inherit }
button { min-width:0; border:0; background:transparent; padding:0; cursor:pointer }
button:disabled { opacity:.42; cursor:default }
button:focus-visible,.scale:has(input:focus-visible) { outline:2px solid var(--primary-color,#2196f3); outline-offset:-2px; border-radius:8px }
.heading-row { display:grid; position:relative; min-width:0 }
.heading { display:flex; align-items:center; gap:7px; padding-inline:3px; min-height:25px; text-align:start }
.name { min-width:0; white-space:normal; overflow-wrap:anywhere; line-height:1.15; font-size:var(--signature-name-font-size,13px); font-weight:var(--signature-font-weight-semibold,600) }
.icon-box { position:relative; flex:none }
.icon {
  width:25px; height:25px; border-radius:var(--signature-icon-border-radius,9px);
  display:grid; place-items:center; --mdc-icon-size:15px;
  color:var(--tone); background:color-mix(in srgb,var(--tone) 15%,var(--surface));
}
.mode-badge {
  position:absolute; inset:auto -3px -3px auto; width:15px; height:15px; display:grid; place-items:center;
  border:1.5px solid var(--surface); border-radius:50%; font-size:8px; line-height:1; font-weight:700;
  background:var(--surface); color:var(--quiet); box-shadow:0 0 0 1px var(--quiet);
}
.mode-badge[data-auto=true] { background:#76bf89; color:#14251a; box-shadow:none }
.mode-toggle {
  position:absolute; z-index:1; inset-inline-start:0; top:50%; transform:translateY(-50%);
  width:34px; height:min(38px, 100%); border-radius:8px;
}
.controls { display:grid; align-items:center; grid-template-columns:minmax(0,1fr) auto minmax(0,1fr); min-height:44px }
.step { min-height:44px; display:grid; place-items:center; border-radius:10px; color:var(--quiet); --mdc-icon-size:13px }
.step:active { background:color-mix(in srgb,var(--ink) 7%,transparent) }
.readings { display:grid; gap:2px; text-align:center }
.setpoint { font-size:clamp(16px,16cqi,25px); line-height:1; font-weight:var(--signature-font-weight-semibold,600); letter-spacing:-.04em; white-space:nowrap }
.unit { margin-inline-start:2px; color:var(--quiet); font-size:.62em; font-weight:400; letter-spacing:0; vertical-align:2px }
.unit:empty { display:none }
.scale { --knob:20px; position:relative; height:44px; margin-inline:5px }
.ticks { position:absolute; inset:0 calc(var(--knob) / 2); pointer-events:none; direction:ltr }
.graduations { position:absolute; inset:0 }
.mark,.knob { position:absolute; top:50%; transform:translate(-50%,-50%) }
.mark { left:var(--mark); width:2px; height:7px; border-radius:2px; background:color-mix(in srgb,var(--ink) 33%,var(--surface)) }
.mark[data-major] { height:13px }
.mark[data-reached] { background:color-mix(in srgb,var(--tone) 81%,var(--surface)) }
.knob {
  left:var(--position); width:var(--knob); height:var(--knob); border:1.5px solid var(--tone); border-radius:50%;
  background:radial-gradient(circle,var(--tone) 0 2.4px,var(--surface) 3.1px); box-shadow:0 2px 6px rgb(0 0 0 / .25);
}
.ruler {
  direction:ltr; position:absolute; inset:0; margin:0; width:100%; height:100%; min-width:0;
  appearance:none; -webkit-appearance:none; padding:0; border:0; opacity:0;
}
.ruler::-webkit-slider-runnable-track { height:var(--knob) }
.ruler::-moz-range-track { height:var(--knob) }
.ruler::-webkit-slider-thumb { appearance:none; -webkit-appearance:none; width:var(--knob); height:var(--knob); border:0 }
.ruler::-moz-range-thumb { box-sizing:border-box; width:var(--knob); height:var(--knob); border:0 }
.scale:has(.ruler:disabled) .knob { opacity:.7 }
@media(forced-colors:active) {
  .ticks { display:none }
  .ruler { appearance:auto; opacity:1 }
  .ruler::-webkit-slider-thumb { appearance:auto }
}
`;var he="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",va=me+nn+`
ha-card {
  --heating-tone:light-dark(#a64239,#ec9382); --cooling-tone:light-dark(#26679d,#8fbfe4);
  --control-surface:color-mix(in srgb,var(--ink) 4%,var(--surface));
}
ha-card[data-state=heating] { --device-tone:var(--heating-tone) }
ha-card[data-state=cooling] { --device-tone:var(--cooling-tone) }
ha-card[data-state=idle] { --device-tone:light-dark(#267060,#75b9a7) }
.current { color:var(--quiet); font-size:var(--signature-caption-font-size,11px); font-weight:400; line-height:1; white-space:nowrap }
.step ha-icon { transform:translateY(-5px) }
${he} { position:relative; isolation:isolate; --mdc-icon-size:16px }
${he}::before {
  content:""; position:absolute; inset:0 4px; z-index:-1;
  box-sizing:border-box; max-width:36px; height:32px; margin:auto; border-radius:9px; background:var(--control-surface);
}
${he}:active { background:transparent }
${he}:active::before { background:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
${he} ha-icon { transform:none }
ha-card:has(.climate-footer:not([hidden])) { --climate-control-size:38px; padding-bottom:6px }
ha-card:not([data-dial]):has(.climate-footer:not([hidden])) :is(.controls,.step) {
  min-height:var(--climate-control-size);
}
ha-card:not([data-dial]):has(.climate-footer:not([hidden])) .scale { height:32px }
.climate-footer { margin-inline:4px; --climate-line:color-mix(in srgb,var(--ink) 10%,var(--surface)) }
.hvac-modes { display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); border-bottom:1px solid var(--climate-line) }
.hvac-mode-button {
  position:relative; display:flex; flex-wrap:wrap; align-content:center; align-items:center;
  justify-content:center; gap:0 5px; min-height:var(--climate-control-size); padding:3px 1px; border-radius:8px;
  font-size:var(--signature-caption-font-size,12px); font-weight:var(--signature-font-weight-semibold,600);
  overflow-wrap:anywhere; --mdc-icon-size:15px; --hvac-tone:var(--quiet);
}
.hvac-mode-button[data-mode=cool] { --hvac-tone:var(--cooling-tone) }
.hvac-mode-button[data-mode=heat] { --hvac-tone:var(--heating-tone) }
.hvac-mode-button[aria-pressed=true] { color:var(--hvac-tone) }
.hvac-mode-button[aria-pressed=true]::after {
  content:""; position:absolute; inset:auto 17% -1px; height:2px; border-radius:2px; background:currentColor;
}
.fan-footer { display:flex; align-items:center; justify-content:space-between; gap:5px 8px; margin-top:4px }
.fan-footer[data-disabled] { opacity:.55 }
.fan-label {
  display:flex; align-items:center; gap:5px; color:var(--quiet);
  font-size:var(--signature-caption-font-size,12px); --mdc-icon-size:15px;
}
.fan-stepper {
  display:grid; grid-template-columns:var(--climate-control-size) minmax(0,1fr) var(--climate-control-size);
  align-items:center; min-width:0;
  border-radius:11px; background:color-mix(in srgb,var(--ink) 5%,var(--surface));
}
.fan-step { min-height:var(--climate-control-size); border-radius:8px; color:var(--quiet); --mdc-icon-size:15px }
.fan-level {
  display:grid; justify-items:center; gap:3px; min-width:0; line-height:1.15; text-align:center;
  font-size:var(--signature-caption-font-size,12px); font-weight:var(--signature-font-weight-semibold,600);
}
.fan-value { min-width:min(100%,59px); overflow-wrap:anywhere }
.fan-bars { display:flex; gap:3px }
.fan-bars > span { width:8px; height:3px; border-radius:2px; background:var(--climate-line) }
.fan-bars > span[data-filled] { background:var(--quiet) }
@container (max-width:245px) {
  .fan-footer { flex-wrap:wrap }
  .fan-stepper { flex:1 1 100% }
}
ha-card:has(.mode-footer) { grid-template-rows:1fr auto auto auto; padding-bottom:7px }
.mode-footer {
  margin-inline:4px; padding-top:3px;
  border-top:1px solid color-mix(in srgb,var(--ink) 9%,transparent);
}
.mode-controls { display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); position:relative }
.mode-controls::before {
  content:""; position:absolute; inset:6px 0; border-radius:11px;
  background:color-mix(in srgb,var(--ink) 5%,var(--surface)); pointer-events:none;
}
.mode-button {
  position:relative; display:grid; place-items:center stretch; min-height:44px; padding:9px 3px;
  border-radius:10px; color:var(--quiet); font-size:var(--signature-caption-font-size,12px); line-height:1.15;
}
.mode-button span {
  display:grid; place-items:center; min-height:26px; padding:4px; border-radius:8px; overflow-wrap:anywhere;
}
.mode-controls:has(> :nth-child(3)) {
  grid-auto-flow:row; grid-template-columns:repeat(auto-fit,minmax(min(100%,55px),1fr)); gap:0 4px;
}
.mode-button[aria-pressed=true] span {
  background:color-mix(in srgb,var(--ink) 14%,var(--surface));
  color:var(--ink); font-weight:var(--signature-font-weight-semibold,600);
}
ha-card[data-dial] {
  --dial-tick:color-mix(in srgb,var(--ink) 22%,var(--surface));
  --dial-heading-height:32px;
  grid-template-rows:minmax(var(--dial-heading-height),1fr) auto; padding:6px 10px 7px;
}
[data-dial] .heading { min-height:var(--dial-heading-height); padding-inline:5px; gap:9px }
[data-dial] .icon { width:30px; height:30px; --mdc-icon-size:16px }
[data-dial] .mode-toggle { width:44px; height:44px }
.dial-controls {
  --dial-sweep:112deg;
  --step-offset:14px;
  display:grid; grid-template-columns:minmax(0,1fr); grid-template-areas:"dial"; align-items:end;
  width:min(100%,160px); margin:3px auto 0; padding-bottom:var(--step-offset);
}
.dial-meter { grid-area:dial; justify-self:center; width:min(100%,130px) }
.dial-controls .decrease { grid-area:dial; justify-self:start }
.dial-controls .increase { grid-area:dial; justify-self:end }
.dial-face { position:relative; isolation:isolate; aspect-ratio:1 }
.dial-face .readings {
  position:absolute; inset:14%; align-content:center; justify-items:center; gap:3px;
  border:1px solid color-mix(in srgb,var(--ink) 10%,var(--surface));
  border-radius:50%; background:var(--control-surface); pointer-events:none;
}
.dial-face .setpoint { font-size:22px; letter-spacing:-.05em }
.dial-face .unit { font-size:.45em; vertical-align:baseline }
.dial-face .current { font-size:var(--signature-caption-font-size,12px) }
.dial-scale:has(input:focus-visible) { border-radius:50% }
.dial-input { pointer-events:none }
.dial-hit { position:absolute; inset:0; touch-action:none; cursor:pointer }
.dial-scale:has(input:disabled) .dial-hit { pointer-events:none }
.dial-knob {
  position:absolute; left:50%; top:1px; transform:translateX(-50%);
  width:16px; height:16px; border:1.5px solid var(--tone); border-radius:50%;
  background:radial-gradient(circle,var(--tone) 0 2.4px,var(--surface) 3.1px);
  box-shadow:0 0 0 3px var(--surface),0 2px 6px rgb(0 0 0 / 19%);
}
[data-dial] .step {
  width:min(50%,44px); transform:translateY(var(--step-offset));
}
@container (min-width:210px) {
  .dial-controls {
    --dial-sweep:initial;
    --step-offset:0px;
    width:min(100%,208px); grid-template-columns:44px minmax(0,1fr) 44px;
    grid-template-areas:"decrease dial increase"; align-items:center;
  }
  .dial-controls .decrease { grid-area:decrease }
  .dial-controls .increase { grid-area:increase }
  [data-dial] .step { width:100% }
  .dial-face .setpoint { font-size:25px }
}
@container (max-width:130px) {
  .dial-controls { --step-offset:24px }
}
@container (max-width:120px) {
  ha-card[data-dial] { padding-inline:6px }
  [data-dial] .heading { padding-inline:1px; gap:7px }
  [data-dial] .icon { width:25px; height:25px }
  [data-dial] .mode-toggle { width:32px }
}
@media(forced-colors:active) {
  .mode-button[aria-pressed=true] span { border:1px solid ButtonText }
  .dial-scale .dial-input { opacity:0 }
  .dial-knob { border-color:Highlight; background:Canvas; box-shadow:none }
  ${he}::before { border:1px solid ButtonText }
}
`;var an=new WeakMap,wa=new Set(["unavailable","unknown"]),ys=new Set(["heating","preheating"]);function vs(e,t){let n=e.host,i=t.entity,a=mt(t),r=f("style");r.textContent=va;let o=f("ha-card","thermostat");e.replaceChildren(r,o);let s=f("div","heading-row",o),l=f("button","heading",s),c=f("span","icon-box",l),d=U("mdi:radiator");f("span","icon",c).append(d);let h=tn(s,c,n,t),p=t.variant==="dial",m=p?f("div","dial-controls",o):o,y=p?ya(m,at):null;o.toggleAttribute("data-dial",p);let x=f("span","name",l),g=p?m:f("div","controls",o),v=f("button","step decrease",g);v.append(U("mdi:minus"));let k=f("div","readings",y?.face??g),z=f("output","setpoint",k),M=f("span","reading",z),S=f("span","unit",z),A=f("span","current",k),E=f("button","step increase",g);E.append(U("mdi:plus"));let u=y??ue(o),{scale:P,input:b}=u,T=t.climate_controls?ga(o,n,i):null,w,C,L,N,I,J,X,q,D,tt,ht=(t.mode_buttons??[]).flatMap(({name:nt,state:dt,tap_action:st},bt)=>{let yt=String(nt??"").trim(),_=String(dt??"").trim(),R=typeof st=="string"?st:st?.action;return!yt||!_||!R||R==="none"?[]:[{label:yt,state:_,action:st,index:bt}]}),et=ht.length?f("div","mode-footer",o):null,K=et&&f("div","mode-controls",et);K?.setAttribute("role","group");let ot=ht.map(({label:nt,state:dt,action:st,index:bt})=>{let yt=f("button","mode-button",K);return yt.dataset.pinIndex=bt+1,F(f("span",null,yt),nt),yt.addEventListener("click",()=>{yt.disabled||yt.getAttribute("aria-pressed")==="true"||ft(w,n,i,st,yt)}),{button:yt,state:dt}}),it;function j(){let nt=tt??q??L,dt=nt==null?"—":J(nt);F(M,dt),F(S,nt==null?"":N),z.setAttribute("aria-label",nt==null?"—":`${dt} ${N}`);let st=q!=null;v.disabled=!C||st||C.down===C.value,E.disabled=!C||st||C.up===C.value,P.hidden=!C||C.min===C.max,b.disabled=P.hidden||st,!P.hidden&&u.paint(nt,`${dt} ${N}`,tt!=null)}function W(){clearTimeout(D),q=void 0}function $(nt,dt){if(tt=void 0,!C||q!=null||!Number.isFinite(nt)||nt===C.value||nt<C.min||nt>C.max){j();return}ft(w,n,i,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:i},data:{temperature:nt}},dt)!==!1&&(q=nt,D=setTimeout(()=>{W(),j()},5e3)),j()}v.addEventListener("click",()=>$(C?.down,v)),E.addEventListener("click",()=>$(C?.up,E)),b.addEventListener("input",()=>{!C||q!=null||!Number.isFinite(b.valueAsNumber)||(tt=b.valueAsNumber,j())}),b.addEventListener("change",()=>$(b.valueAsNumber,b));function at(){tt=void 0,j()}b.addEventListener("blur",at),b.addEventListener("pointercancel",at);function Z(nt){w=nt;let dt=w.states?.[i],st=dt?.attributes??{},bt=!!dt&&!wa.has(dt.state),yt=w.locale?.language||w.language||"en",_=yt.startsWith("fr"),R=N;N=w.config?.unit_system?.temperature||"°C",(!I||it!==yt||N!==R)&&(I=new Intl.NumberFormat(yt,{maximumFractionDigits:2}).format,J=y&&N==="°C"?new Intl.NumberFormat(yt,{minimumFractionDigits:1,maximumFractionDigits:2}).format:I,it=yt);let Y=C;C=ii(dt,N),!C||R!==N||Y?.min!==C.min||Y?.max!==C.max||Y?.step!==C.step?(tt=void 0,W(),C&&u.setBounds(C.min,C.max,C.step)):Y.value!==C.value&&W(),L=bt&&Ke(dt)?O(st.temperature):null;let G=String(t.name||st.friendly_name||i||"Thermostat");F(x,G),l.disabled=!i,l.setAttribute("aria-label",G),Q(l,w,n,i,{...t,tap_action:t.tap_action??{action:"more-info"}}),b.setAttribute("aria-label",(_?"Consigne":"Setpoint")+" · "+G),v.setAttribute("aria-label",_?"Diminuer la consigne":"Decrease setpoint"),E.setAttribute("aria-label",_?"Augmenter la consigne":"Increase setpoint");let pt=!bt||dt.state==="off"?"off":ys.has(st.hvac_action)?"heating":st.hvac_action==="cooling"?"cooling":"idle";o.dataset.state=pt,typeof w.themes?.darkMode=="boolean"&&(o.style.colorScheme=w.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",H(t.color,"")),d.style.color=H(t.icon_color,""),d.icon=t.icon||st.icon||(pt==="heating"?"mdi:fire":pt==="cooling"?"mdi:snowflake":"mdi:radiator");let vt=bt?O(st.current_temperature):null;if(A.hidden=vt==null,vt!=null){F(A,`${I(vt)}°`);let Et=_?"Température actuelle":"Current temperature";A.setAttribute("aria-label",`${Et} · ${I(vt)} ${N}`),A.title=A.getAttribute("aria-label")}if(h(w,_,!!K),T?.update(w,dt,bt,_),K){let Et=w.states?.[t.mode_entity||t.automation_entity||i],Wt=String(t.mode_state??Et?.state??"").trim(),Mt=Wt!==""&&!wa.has(Wt);K.setAttribute("aria-label",_?"Mode du thermostat":"Thermostat mode");for(let{button:It,state:wt}of ot)It.disabled=!bt||!Mt,It.setAttribute("aria-pressed",String(bt&&Mt&&wt===Wt))}X?.remove(),X=ut(w,t,a),X&&c.append(X),_t(o,w,t,a),j()}return{config:t,card:o,update:Z,dispose(){W(),T?.dispose()}}}function _a(e,t,n){let i=an.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=vs(e,t),an.set(e,i)),i.update(n)}function ka(e){an.get(e)?.dispose(),an.delete(e)}var Aa=me+`
ha-card[data-open] { --device-tone:light-dark(#2d6597,#87b7e5) }
ha-card[data-moving] .setpoint { color:var(--tone) }
ha-card:not([data-ruler],[data-illustrated]) { grid-template-rows:1fr auto; min-height:76px; padding:6px 6px 3px }
.heading { min-height:28px; padding-inline:2px }
.words { display:grid; gap:1px; min-width:0 }
.subtitle {
  color:var(--quiet); font-size:var(--signature-caption-font-size,11px);
  text-overflow:ellipsis; white-space:nowrap; overflow:hidden;
}
.position {
  position:relative; display:grid; place-items:center; min-height:44px; min-width:50px;
  padding-inline:2px; border-radius:8px;
}
.position:disabled { opacity:1 }
.position:not(:disabled):active { background:color-mix(in srgb,var(--ink) 7%,transparent) }
.position:has(.stop:not([hidden])) .setpoint { transform:translateY(-3px) }
.position .stop {
  position:absolute; inset:auto auto 0; color:var(--tone); line-height:0;
  width:9px; height:9px; --mdc-icon-size:9px;
}
.setpoint[data-text] { font-size:clamp(11px,9cqi,14px); letter-spacing:0; white-space:normal; overflow-wrap:anywhere }
.mark[data-reached] { background:var(--tone) }
ha-card[data-illustrated] {
  --cover-control:color-mix(in srgb,var(--ink) 4%,var(--surface));
  --cover-line:color-mix(in srgb,var(--ink) 10%,var(--surface));
  grid-template-rows:minmax(32px,1fr) auto auto;
  padding:6px 10px 7px;
}
[data-illustrated] .heading { min-height:32px; padding-inline:5px; gap:9px }
[data-illustrated] .icon { width:30px; height:30px; --mdc-icon-size:16px }
[data-illustrated] .mode-toggle { width:44px; height:44px }
.illustrated-cover {
  display:grid; width:min(100%,96px); aspect-ratio:96 / 83; margin:4px auto 0;
}
.window-frame {
  position:relative; min-height:0; padding:4px;
  border:1px solid var(--cover-line); border-radius:12px; background:var(--cover-control);
}
.window-glass {
  --glass:color-mix(in srgb,var(--tone) 10%,var(--surface));
  --reflection:color-mix(in srgb,var(--tone) 4%,var(--surface));
  position:relative; height:100%; overflow:hidden; border:1px solid var(--cover-line); border-radius:7px;
  background:linear-gradient(128deg,var(--glass) 36%,var(--reflection) 36% 48%,var(--glass) 48% 58%,var(--reflection) 58% 64%,var(--glass) 64%);
}
.window-bar { position:absolute; inset:0 auto 0 50%; width:1px; background:var(--surface) }
.window-slats {
  --slat:color-mix(in srgb,var(--tone) 30%,var(--surface));
  --slat-line:color-mix(in srgb,var(--tone) 47%,var(--surface));
  position:absolute; inset:0 0 auto; height:calc(100% - var(--opening,100%)); border-radius:4px 4px 3px 3px;
  background:repeating-linear-gradient(to bottom,var(--slat) 0 7px,var(--slat-line) 7px 8px);
}
.window-slats::after {
  position:absolute; bottom:0; left:50%; transform:translate(-50%,50%);
  content:""; width:25px; height:7px; border:1px solid var(--slat-line); border-radius:6px; background:var(--surface);
}
.window-frame:not([data-position-known]) .window-slats { visibility:hidden }
.window-scale { position:absolute; inset:0; height:auto; margin:0; border-radius:11px }
.window-ruler {
  position:absolute; inset:0; width:100%; height:100%; margin:0; padding:0; border:0; opacity:0;
  writing-mode:vertical-lr; direction:rtl; appearance:none; -webkit-appearance:none; touch-action:none;
}
.window-ruler::-webkit-slider-thumb { appearance:none; -webkit-appearance:none; width:18px; height:18px }
.window-ruler::-moz-range-thumb { width:18px; height:18px; border:0 }
[data-illustrated] .position { min-width:0 }
[data-illustrated] .setpoint:not([data-text]) { font-size:22px }
[data-illustrated] .controls {
  width:min(100%,144px); margin-inline:auto; grid-template-columns:44px minmax(0,1fr) 44px;
}
[data-illustrated] .step { position:relative; isolation:isolate; --mdc-icon-size:16px }
[data-illustrated] .step::before {
  content:""; position:absolute; inset:6px 4px; z-index:-1;
  border-radius:9px; background:var(--cover-control);
}
[data-illustrated] .step:active { background:transparent }
[data-illustrated] .step:active::before { background:var(--cover-line) }
@container (max-width:155px) {
  ha-card[data-illustrated] { padding-inline:6px }
  [data-illustrated] .controls { grid-template-columns:minmax(0,1fr) minmax(0,1.3fr) minmax(0,1fr) }
  [data-illustrated] .setpoint:not([data-text]) { font-size:clamp(15px,13cqi,20px) }
}
@container (max-width:120px) {
  [data-illustrated] .heading { padding-inline:1px; gap:7px }
  [data-illustrated] .icon { width:25px; height:25px }
  [data-illustrated] .mode-toggle { width:32px }
}
@media(forced-colors:active) {
  .window-glass { border-color:CanvasText }
  .window-slats { border-bottom:2px solid Highlight }
  [data-illustrated] .step::before { border:1px solid ButtonText }
}
`;var rn=new WeakMap,ws=1,_s=2,ks=4,As=8,Ss=new Set(["unavailable","unknown"]),si={open_cover:{direction:"opening",state:"open",end:100,feature:ws},close_cover:{direction:"closing",state:"closed",end:0,feature:_s}};function Cs(e){let t=e?.state??"unavailable",n=!!e&&!Ss.has(t),i=e?.attributes,a=O(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,o=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:o,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(o&ks)}}function li(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var zs={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function Es(e){let t=f("div","illustrated-cover",e),n=f("div","window-frame",t),i=f("div","window-glass",n);i.setAttribute("aria-hidden","true"),f("span","window-bar",i),f("span","window-slats",i);let a=f("div","scale window-scale",n),r=f("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o)),r.setAttribute("aria-valuetext",s)}}}function Ms(e,t){let n=e.host,i=t.entity,a=mt(t),r=f("style");r.textContent=Aa;let o=f("ha-card","cover");e.replaceChildren(r,o);let s=f("div","heading-row",o),l=f("button","heading",s),c=f("span","icon-box",l),d=U("mdi:window-shutter");f("span","icon",c).append(d);let h=tn(s,c,n,t),p=f("span","words",l),m=f("span","name",p),y=f("span","subtitle",p),x=t.variant==="illustrated"?Es(o):null;o.toggleAttribute("data-illustrated",!!x);let g=f("div","controls",o),v=f("button","step",g);v.append(U("mdi:chevron-down"));let k=f("button","position",g),z=f("span","setpoint",k),M=f("span","reading",z),S=f("span","unit",z),A=U("mdi:stop");A.classList.add("stop"),k.append(A);let E=f("button","step",g);E.append(U("mdi:chevron-up"));let u=x??ue(o),{scale:P,input:b}=u;u.setBounds(0,100,1);let T,w,C,L,N,I,J;function X(){let K=J??N?.position??w.position,ot=K!=null?`${K} %`:zs[w.state]?.[C?0:1]??"—";if(F(M,K??ot),F(S,K==null?"":"%"),z.toggleAttribute("data-text",K==null),o.toggleAttribute("data-open",K>0||w.moving||w.state==="open"),o.toggleAttribute("data-moving",w.moving),o.toggleAttribute("data-ruler",w.positionControl),x){let j=K??(w.state==="open"?100:w.state==="closed"?0:null);x.frame.toggleAttribute("data-position-known",j!=null),x.frame.style.setProperty("--opening",`${j??100}%`)}E.disabled=!!N||!li(w,si.open_cover),v.disabled=!!N||!li(w,si.close_cover);let it=w.moving&&!!(w.features&As);A.hidden=!it,k.disabled=!it||N?.service==="stop_cover",k.setAttribute("aria-label",it?`${C?"Arrêter":"Stop"} · ${ot}`:ot),P.hidden=!w.positionControl,b.disabled=P.hidden||!!N,P.hidden||u.paint(K,ot,J!=null)}function q(){clearTimeout(I),N=void 0}function D(K,ot,it){J=void 0,ft(T,n,i,{action:"perform-action",perform_action:`cover.${K}`,target:{entity_id:i},...it==null?{}:{data:{position:it}}},ot)!==!1&&(q(),N={service:K,position:it,before:w},I=setTimeout(()=>{q(),X()},5e3)),X()}function tt(K,ot){let it=si[K];N||!li(w,it)||(w.features&it.feature?D(K,ot):D("set_cover_position",ot,it.end))}v.addEventListener("click",()=>tt("close_cover",v)),E.addEventListener("click",()=>tt("open_cover",E)),k.addEventListener("click",()=>{k.disabled||D("stop_cover",k)}),b.addEventListener("input",()=>{b.disabled||!Number.isInteger(b.valueAsNumber)||(J=b.valueAsNumber,X())}),b.addEventListener("change",()=>{let K=b.valueAsNumber;!b.disabled&&Number.isInteger(K)&&K>=0&&K<=100&&(K!==w.position||w.moving)?D("set_cover_position",b,K):ht()});function ht(){J=void 0,X()}b.addEventListener("blur",ht),b.addEventListener("pointercancel",ht);function et(K){T=K;let ot=T.states?.[i];if(w=Cs(ot),w.positionControl||(J=void 0),N){let{service:j,before:W}=N;(!w.available||w.features!==W.features||w.state!==W.state||j!=="stop_cover"&&w.position!==W.position)&&q()}C=(T.locale?.language||T.language||"").startsWith("fr");let it=String(t.name||ot?.attributes?.friendly_name||i||(C?"Volet":"Cover"));F(m,it),F(y,t.subtitle),y.hidden=!t.subtitle,l.disabled=!i,l.setAttribute("aria-label",[it,t.subtitle].filter(Boolean).join(" · ")),Q(l,T,n,i,{...t,tap_action:t.tap_action??{action:"more-info"}}),b.setAttribute("aria-label",`Position · ${it}`),v.setAttribute("aria-label",C?"Fermer":"Close"),E.setAttribute("aria-label",C?"Ouvrir":"Open"),typeof T.themes?.darkMode=="boolean"&&(o.style.colorScheme=T.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",H(t.color,"")),d.style.color=H(t.icon_color,""),d.icon=t.icon||ot?.attributes?.icon||(w.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),h(T,C),L?.remove(),L=ut(T,t,a),L&&c.append(L),_t(o,T,t,a),X()}return{config:t,card:o,update:et,dispose:q}}function Sa(e,t,n){let i=rn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Ms(e,t),rn.set(e,i)),i.update(n)}function Ca(e){rn.get(e)?.dispose(),rn.delete(e)}var za=me+`
.humidifier { grid-template-rows:none; align-content:start; row-gap:0; min-height:0; padding:9px 13px 10px }
.humidifier[data-on] { --device-tone:light-dark(#267060,#79c8bb) }
.device-row { display:flex; align-items:center; justify-content:space-between; gap:6px; min-width:0 }
.heading { min-height:44px; flex:1; min-width:0; padding-inline:0 }
.icon { width:29px; height:29px; --mdc-icon-size:16px }
.setpoint { text-align:center; font-size:24px; line-height:1.15 }
.scale { --knob:18px; height:40px; margin-inline:0 }
.scale .graduations {
  --knob-start:max(0%,calc(var(--position,0%) - var(--knob) / 2));
  --knob-end:min(100%,calc(var(--position,0%) + var(--knob) / 2));
  mask-image:linear-gradient(to right,#000 var(--knob-start),transparent var(--knob-start) var(--knob-end),#000 var(--knob-end));
}
.scale .knob { border-width:1px; background:radial-gradient(circle,var(--tone) 0 2.4px,transparent 3.1px); box-shadow:none }
.bounds { display:flex; justify-content:space-between; margin-inline:9px; color:var(--quiet);
  font-size:var(--signature-caption-font-size,11px); direction:ltr }
.switch { width:44px; height:44px; flex:none; display:grid; place-items:center }
.switch::before,.switch::after { content:''; grid-area:1/1 }
.switch::before { width:38px; height:22px; border-radius:20px; background:color-mix(in srgb,var(--ink) 24%,var(--surface)) }
.switch::after { width:16px; height:16px; border-radius:50%; transform:translateX(-8px);
  background:var(--signature-switch-thumb-color,#fff); box-shadow:0 1px 3px #0003 }
.switch[aria-checked=true]::before { background:var(--tone) }
.switch[aria-checked=true]::after { transform:translateX(8px) }
.light { margin-top:9px; padding-top:5px; border-top:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--ink) 9%,transparent)) }
.light .device-row { display:grid; grid-template-columns:minmax(0,1fr) auto auto; row-gap:0 }
.light .palette { display:flex; flex-wrap:wrap; grid-column:2 }
.light .switch { grid-column:-2; grid-row:1 }
@container (max-width:348px) {
  .light .device-row { grid-template-columns:minmax(0,1fr) auto }
  .light .palette { grid-column:1/-1; grid-row:2 }
}
.swatch { display:grid; position:relative; flex:0 0 44px; width:44px; height:44px; place-items:center; border-radius:9px }
.swatch::before { content:''; width:18px; height:18px; border-radius:50%; background:var(--swatch); pointer-events:none;
  box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 16%,var(--surface)) }
.swatch[aria-pressed=true]::before { outline:2px solid var(--swatch); outline-offset:3px }
.custom-color { --swatch:conic-gradient(#84bfb6,#a0a9ef,#c7a6dd,#e1ae79,#84bfb6) }
.color-picker { position:absolute; inset:0; width:100%; height:100%; margin:0; opacity:0 }
.custom-color:has(:focus-visible) { outline:2px solid var(--primary-color,#2196f3); outline-offset:-2px }
.custom-color:has(:disabled) { opacity:.42 }
`;var sn=new WeakMap,di={action:"more-info"},Ls={tap_action:{action:"toggle"},hold_action:di},Ea=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],on=e=>!!e&&!["unknown","unavailable"].includes(e.state),ci=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function Ma(e){let t=f("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,o)=>{t.disabled=!on(r),t.setAttribute("aria-label",o),t.setAttribute("aria-checked",String(r?.state==="on")),Q(t,n,i,a,Ls)}}function Ns(e,t,n){let i=f("section","light",e),a=f("div","device-row",i),r=f("button","heading",a),o=U("mdi:lightbulb-outline");f("span","icon",r).append(o);let s=f("span","name",r),l=f("div","palette",a),c=Ma(a);l.setAttribute("role","group");let d,h,p=ci(Ea[2][2]);function m(g,v){!on(h)||!Oe(h)||ft(d,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:g}},v)}let y=Ea.map(([g,v,k])=>{let z=f("button","swatch",l),M=ci(k);return z.style.setProperty("--swatch",M),z.addEventListener("click",()=>m(k,z)),{button:z,hex:M,fr:g,en:v}}),x=f("input","color-picker",f("label","swatch custom-color",l));return x.type="color",x.value=p,x.addEventListener("change",()=>{let g=x.value.slice(1).match(/../g).map(v=>Number.parseInt(v,16));m(g,x),x.value=p}),(g,v)=>{d=g;let k=h;h=d.states?.[n];let z=v?"Lumière":"Light",M=le(h),S=M&&ci(M);h!==k&&S&&(p=S,x.value=S);let A=h?.state==="on";i.style.setProperty("--tone",A?S||"var(--yellow-color,#d89a43)":"var(--quiet)"),o.icon=A?"mdi:lightbulb-on":"mdi:lightbulb-outline",F(s,z),Q(r,d,t,n,{tap_action:di}),c(d,t,n,h,z),l.hidden=!Oe(h),l.setAttribute("aria-label",v?"Couleurs de la lumière":"Light colors");for(let{button:E,hex:u,fr:P,en:b}of y)E.disabled=!on(h),E.setAttribute("aria-label",v?P:b),E.setAttribute("aria-pressed",String(S===u));x.disabled=!on(h),x.setAttribute("aria-label",v?"Choisir une autre couleur":"Choose another color")}}function Ts(e,t){let n=e.host,i=t.entity,a=mt(t),r=f("style");r.textContent=za;let o=f("ha-card","humidifier");e.replaceChildren(r,o);let s=f("div","device-row",o),l=f("button","heading",s),c=f("span","icon-box",l),d=U("mdi:air-humidifier");f("span","icon",c).append(d);let h=f("span","name",l),p=Ma(s),m=f("output","setpoint",o),y=f("span","",m);F(f("span","unit",m),"%");let x=ue(o),{scale:g,input:v}=x,k=f("div","bounds",o);k.setAttribute("aria-hidden","true");let z=f("span","",k),M=f("span","",k),S=t.light_entity&&Ns(o,n,t.light_entity),A,E,u,P,b,T,w,C,L=q=>`${T(q)} %`;function N(){let q=u??P??E?.value;m.hidden=q==null,q!=null&&F(y,T(q));let D=!!E&&E.min<E.max;g.hidden=k.hidden=!D,v.disabled=!D||P!=null,D&&(F(z,L(E.min)),F(M,L(E.max)),x.paint(q,L(q),u!=null))}function I(){clearTimeout(b),P=void 0}v.addEventListener("input",()=>{v.disabled||!Number.isFinite(v.valueAsNumber)||(u=v.valueAsNumber,N())}),v.addEventListener("change",()=>{let q=v.valueAsNumber;u=void 0,!v.disabled&&Number.isFinite(q)&&q!==E.value&&q>=E.min&&q<=E.max&&ft(A,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:q}},v)!==!1&&(P=q,b=setTimeout(()=>{I(),N()},5e3)),N()});let J=()=>{u=void 0,N()};v.addEventListener("blur",J),v.addEventListener("pointercancel",J);function X(q){A=q;let D=A.states?.[i],tt=A.locale?.language||A.language||"en",ht=tt.startsWith("fr");w!==tt&&(w=tt,T=new Intl.NumberFormat(w,{maximumFractionDigits:2}).format);let et=t.name||D?.attributes?.friendly_name||i||(ht?"Humidificateur":"Humidifier");F(h,et),l.disabled=!i,Q(l,A,n,i,{...t,tap_action:t.tap_action??di}),p(A,n,i,D,et);let K=ht?"Consigne d’humidité":"Target humidity";m.setAttribute("aria-label",K),v.setAttribute("aria-label",K),d.icon=t.icon||D?.attributes?.icon||(D?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),o.toggleAttribute("data-on",D?.state==="on"),typeof A.themes?.darkMode=="boolean"&&(o.style.colorScheme=A.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",H(t.color,"")),d.style.color=H(t.icon_color,"");let ot=E;E=ai(D),!E||ot?.min!==E.min||ot?.max!==E.max||ot?.step!==E.step?(u=void 0,I(),E&&x.setBounds(E.min,E.max,E.step)):ot.value!==E.value&&I(),S?.(A,ht),C?.remove(),C=ut(A,t,a),C&&c.append(C),_t(o,A,t,a),N()}return{config:t,card:o,update:X,dispose:I}}function La(e,t,n){let i=sn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Ts(e,t),sn.set(e,i)),i.update(n)}function Na(e){sn.get(e)?.dispose(),sn.delete(e)}var ln=`
:host { display:block; min-width:0 }
* { box-sizing:border-box }
:host([hidden]),[hidden] { display:none !important }
ha-card {
  --surface:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --reading-section-gap:9px;
  display:grid; gap:var(--reading-section-gap); min-width:0; padding:13px;
  color:var(--ink); background:var(--surface);
  border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--ink) 5%,transparent));
  border-radius:var(--signature-card-border-radius,22px);
  box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0 / 6%)));
  font-family:var(--signature-font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif);
  font-variant-numeric:tabular-nums;
}
.reading-section { min-width:0; border-top:1px solid color-mix(in srgb,var(--ink) 10%,var(--surface)) }
.reading-section:not(:last-child) { padding-block-end:var(--reading-section-gap) }
.reading-section.section-inline { padding-block:calc(var(--reading-section-gap) / 2) }
.section-title { margin:8px 0 2px; color:var(--ink); font-size:13px; font-weight:var(--signature-font-weight-semibold,600) }
.section-summary { display:flex; align-items:center; justify-content:space-between; gap:6px; min-height:36px; margin:0; cursor:pointer; list-style:none }
.section-summary::-webkit-details-marker { display:none }
.section-summary ha-icon,.reading-action ha-icon { color:var(--quiet); --mdc-icon-size:16px }
details[open] .section-summary ha-icon { transform:rotate(90deg) }
.section-items { display:grid; gap:1px; min-width:0; padding-top:5px }
.section-title + .section-items { padding-top:0 }
details .section-items { padding:0 0 4px }
.section-inline .section-items { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:2px 12px; padding:0 }
.section-reading {
  display:flex; align-items:baseline; gap:3px 8px; justify-content:space-between; min-width:0;
  width:100%; min-height:22px; background:none; border:0; padding:2px 0;
  color:var(--ink); font:inherit; font-size:var(--signature-caption-font-size,12px); line-height:1.35; text-align:start;
}
.section-inline .section-reading { width:auto; flex-wrap:wrap; align-items:center; justify-content:flex-start; column-gap:5px }
.section-reading .reading-name { color:var(--quiet); min-width:0; overflow-wrap:anywhere }
.section-reading .reading-state { font-weight:var(--signature-font-weight-semibold,600); text-align:end; overflow-wrap:anywhere }
.section-reading:has(.reading-dot:not([hidden])) { justify-content:flex-start }
.section-reading:is(button) { cursor:pointer }
.section-reading:is(button),.reading-action { align-items:center }
.section-reading:focus-visible,.section-summary:focus-visible { outline:2px solid var(--primary-color,#2196f3); border-radius:5px }
.reading-action .reading-name { color:var(--ink) }
.reading-dot { flex:0 0 6px; width:6px; height:6px; border-radius:50%; background:var(--reading-tone,var(--quiet)); align-self:center }
@media (pointer:coarse) {
  .section-summary,.section-reading:is(button) { min-height:34px }
  details .section-reading:is(button),details .section-summary { min-height:40px }
}
`;function cn(e,t){if(!t.length)return[];let n=f("div","reading-sections",e);return t.map(i=>{let a=f(i.collapsible?"details":"section","reading-section",n);a.classList.toggle("section-inline",i.layout==="inline");let r=f(i.collapsible?"summary":"h3","section-title",a),o=f("span",null,r);i.collapsible?(r.classList.add("section-summary"),r.append(U("mdi:chevron-right"))):r.hidden=!i.name;let s=f("div","section-items",a),l=i.items.map(c=>{let d=f(c.tap_action?"button":"div","section-reading",s),h=f("span","reading-dot",d);h.setAttribute("aria-hidden","true");let p=f("span","reading-name",d),m=f("span","reading-state",d);return c.tap_action&&!c.entity&&(d.classList.add("reading-action"),d.append(U("mdi:chevron-right"))),{row:d,dot:h,name:p,value:m}});return{title:o,rows:l}})}function Ps(e,t,n){if(t.state!=null)return t.state;if(!t.entity)return"";let i=e.states[t.entity],a=t.attribute?i?.attributes[t.attribute]:i?.state;if(a==null||["unknown","unavailable"].includes(a))return"—";let r=Tt(e,t.entity,t.attribute,t.precision??n,t.fixed_precision);return r.numeric?[r.value,t.unit??r.unit].filter(Boolean).join(" "):r.text}function dn(e,t,n,i){e.forEach(({title:a,rows:r},o)=>{let s=t.sections[o];F(a,s.name),r.forEach(({row:l,dot:c,name:d,value:h},p)=>{let m=s.items[p],y=n.states[m.entity],x=m.name??(m.state==null?y?.attributes.friendly_name??m.entity:""),g=Ps(n,m,t.precision??1);F(d,x),d.hidden=!x,F(h,g),h.hidden=g==null||g==="",c.hidden=!m.color,m.color&&l.style.setProperty("--reading-tone",H(m.color,"var(--quiet)")),m.tap_action&&Q(l,n,i,m.entity,m)})})}var Fs=nn+ln+`
ha-card { --dial-tick:color-mix(in srgb,var(--ink) 28%,var(--surface)) }
.heading { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:6px }
.identity { display:flex; align-items:center; min-width:0; gap:8px; flex:1 1 112px }
button.identity {
  border:0; padding:0; color:inherit; background:none; font:inherit; text-align:start; cursor:pointer;
}
button.identity:focus-visible { outline:2px solid var(--primary-color,#2196f3); border-radius:8px }
.icon {
  display:grid; position:relative; flex:none; place-items:center; width:34px; height:34px; --mdc-icon-size:17px;
  border-radius:var(--signature-icon-border-radius,11px); color:var(--tone);
  background:color-mix(in srgb,var(--tone) 15%,var(--surface));
}
.name { display:block; font-size:var(--signature-name-font-size,14px); font-weight:var(--signature-font-weight-semibold,600) }
.name,.subtitle,.badge,.label,.measurement-name { overflow-wrap:anywhere }
.subtitle,.label,.bounds,.measurement-name { color:var(--quiet); font-size:var(--signature-caption-font-size,12px) }
.badge {
  max-width:100%; padding:3px 8px; border-radius:12px;
  background:color-mix(in srgb,var(--badge-tone,var(--quiet)) 15%,var(--surface));
  font-size:var(--signature-caption-font-size,12px); font-weight:var(--signature-font-weight-semibold,600);
}
button.badge { position:relative; border:0; color:inherit; font-family:inherit; cursor:pointer }
button.badge:focus-visible { outline:2px solid var(--primary-color,#2196f3) }
@media (pointer:coarse) {
  button.badge::before { content:""; position:absolute; inset:50% 0 auto; height:44px; transform:translateY(-50%) }
}
.gauge-area { position:relative; width:min(100%,174px); margin-inline:auto }
.gauge { text-align:center; container-type:inline-size }
.measure-action {
  position:absolute; inset:0; z-index:3; border:0; border-radius:8px;
  padding:0; background:none; cursor:pointer;
}
.measure-action:focus-visible { outline:2px solid var(--primary-color,#2196f3) }
.face { position:relative; isolation:isolate; aspect-ratio:1 }
.reading { position:absolute; inset:23% 14%; display:grid; align-content:center; gap:4px; line-height:1.12 }
.number { font-size:clamp(16px,19cqi,31px); font-weight:var(--signature-font-weight-semibold,600); overflow-wrap:anywhere; letter-spacing:-.04em }
.unit { margin-inline-start:.26em; font-size:.55em; color:var(--quiet); font-weight:400; letter-spacing:0 }
.unit:empty { display:none }
.bounds {
  position:relative; z-index:2; justify-content:space-between; display:flex; gap:6px;
  width:74%; margin:-23px auto 0; overflow-wrap:anywhere;
}
.measurements {
  display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr);
  margin:2px 0 0; padding:7px 4px; gap:4px; text-align:center;
  border-radius:var(--signature-icon-border-radius,11px);
  background:color-mix(in srgb,var(--ink) 5%,var(--surface));
}
.measurements > div { position:relative; min-width:0 }
.measurement-name,.measurement-value { margin:0; line-height:1.2 }
.measurement-value { margin-top:3px; font-size:14px; font-weight:var(--signature-font-weight-semibold,600); overflow-wrap:anywhere }
.measurement-value .unit { font-size:.78em }
`,Ta=new WeakMap,ui=e=>e&&(e.action??e)!=="none";function Pa(e,t){if(ui(t))return f("button","measure-action",e)}function Fa(e,t,n,i,a,r,o){e&&(e.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),Q(e,t,n,i,{tap_action:a}))}function js(e,t){let n=f("style");n.textContent=Fs;let i=f("ha-card");e.replaceChildren(n,i);let a=f("div","heading",i),r=[t.tap_action,t.hold_action,t.double_tap_action].some(ui),o=f(r?"button":"div","identity",a),s=f("span","icon",o),l=U("mdi:gauge");s.append(l);let c=f("span",null,o),d=f("span","name",c),h=f("span","subtitle",c),p=f(ui(t.badge?.tap_action)?"button":"span","badge",a),m=f("div","gauge-area",i),y=f("div","gauge",m),x=Pa(m,t.value_tap_action),g=f("div","face",y),{paintDial:v}=en(g),k=f("div","reading",g),z=f("span","label",k),M=f("div","number",k),S=f("span",null,M),A=f("span","unit",M),E=f("div","bounds",y),u=f("span",null,E),P=f("span",null,E),b=f("dl","measurements",i),T=(t.information??[]).map(C=>{let L=f("div",null,b),N=f("dt","measurement-name",L),I=f("dd","measurement-value",L);return{description:N,value:f("span",null,I),unit:f("span","unit",I),action:Pa(L,C.tap_action)}});b.hidden=!T.length;let w=cn(i,t.sections??[]);return{config:t,card:i,identity:o,icon:s,glyph:l,name:d,subtitle:h,badge:p,gauge:y,paintDial:v,label:z,value:S,unit:A,lower:u,upper:P,gaugeAction:x,measurements:T,sections:w}}function ja(e,t,n,i){let a=Tt(t,n.entity,n.attribute,i,n.fixed_precision);F(e.value,a.numeric?a.value:"—");let r=a.numeric?n.unit??a.unit:"";return F(e.unit,r),r}function Ia(e,t,n,i){let a=Ta.get(e);(!a||a.config!==i)&&(a=js(e,i),Ta.set(e,a));let r=n.states[t.entity],o=r?.attributes.friendly_name??t.entity,s=(n.language||n.locale?.language||"").startsWith("fr"),l=t.name||o||(s?"Jauge":"Gauge"),c=t.label||o||l;a.card.style.setProperty("--tone",H(t.color)),a.glyph.icon=t.icon||r?.attributes.icon||"mdi:gauge",F(a.name,l),F(a.subtitle,t.subtitle),a.subtitle.hidden=!t.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let d=ut(n,t);d&&a.icon.append(d),a.identity.localName==="button"&&Q(a.identity,n,e.host,t.entity,t);let h=t.badge,p=h?.name||(h?.entity?Nt(n,h.entity):"");F(a.badge,p),a.badge.hidden=!p,a.badge.style.setProperty("--badge-tone",H(h?.color,"var(--quiet)")),a.badge.localName==="button"&&Q(a.badge,n,e.host,h.entity??t.entity,h);let{min:m=0,max:y=100,precision:x=1}=t,g=t.attribute?r?.attributes[t.attribute]:r?.state,v=O(g),k=v===null?null:Math.max(0,Math.min(1,(v-m)/(y-m)));a.paintDial(k||null),F(a.label,c);let z=ja(a,n,t,x),M=[a.value.textContent,z].filter(Boolean).join(" ");Fa(a.gaugeAction,n,e.host,t.entity,t.value_tap_action,c,M);let S=t.unit??(t.attribute?"":r?.attributes.unit_of_measurement??""),A=new Intl.NumberFormat(n.locale?.language||n.language,{maximumFractionDigits:6}),E=u=>[A.format(u),S].filter(Boolean).join(" ");if(F(a.lower,E(m)),F(a.upper,E(y)),v===null)for(let u of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(u);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",m),a.gauge.setAttribute("aria-valuemax",y),a.gauge.setAttribute("aria-valuenow",Math.max(m,Math.min(y,v))),a.gauge.setAttribute("aria-valuetext",M);a.measurements.forEach((u,P)=>{let b=t.information[P],T=b.name||n.states[b.entity]?.attributes.friendly_name||b.entity;F(u.description,T);let w=ja(u,n,b,b.precision??x),C=[u.value.textContent,w].filter(Boolean).join(" ");Fa(u.action,n,e.host,b.entity,b.tap_action,T,C)}),dn(a.sections,t,n,e.host)}var Is=ln+`
.details-heading { display:flex; align-items:center; gap:8px; min-width:0 }
.details-name {
  margin:0; overflow-wrap:anywhere; font-size:var(--signature-name-font-size,14px);
  font-weight:var(--signature-font-weight-semibold,600);
}
.details-icon {
  display:grid; position:relative; flex:none; place-items:center; width:34px; height:34px; --mdc-icon-size:17px;
  border-radius:var(--signature-icon-border-radius,11px); color:var(--tone);
  background:color-mix(in srgb,var(--tone) 15%,var(--surface));
}
@media (pointer:coarse) {
  .section-reading:is(button) { min-height:28px }
  details .section-reading:is(button) { min-height:32px }
}
`,Ra=new WeakMap,Ba="mdi:format-list-bulleted";function Rs(e,t){let n=f("style");n.textContent=Is;let i=f("ha-card");e.replaceChildren(n,i);let a=f("header","details-heading",i),r=f("span","details-icon",a),o=U(Ba);r.append(o);let s=f("h2","details-name",a),l=cn(i,t.sections??[]);return{config:t,card:i,icon:r,glyph:o,name:s,sections:l}}function Da(e,t,n,i){let a=Ra.get(e);(!a||a.config!==i)&&(a=Rs(e,i),Ra.set(e,a));let r=(n.language||n.locale?.language||"").startsWith("fr");F(a.name,t.name||(r?"Détails":"Details")),a.glyph.icon=t.icon||Ba,a.card.style.setProperty("--tone",H(t.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let o=ut(n,t);o&&a.icon.append(o),dn(a.sections,t,n,e.host)}var Bs=`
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
`,qa=new WeakMap;function Ct(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function Ds(e){let t=qa.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=Bs;let i=Ct("ha-card","square"),a=Ct("button","surface"),r=Ct("div","body"),o=Ct("span","main-icon"),s=Ct("div","title"),l=Ct("button","value"),c=Ct("span","number"),d=Ct("span","unit");l.append(c,d);let h=Ct("button","secondary"),p=Ct("span","art");p.setAttribute("aria-hidden","true");let m=Ct("div","footer"),y=Ct("div","buttons"),x=Ct("span","alert");m.append(h,y),r.append(o,s,l,p,m),i.append(a,r,x),e.replaceChildren(n,i);let g={card:i,body:r,surface:a,icon:o,title:s,value:l,number:c,unit:d,secondary:h,art:p,buttons:y,alert:x,subViews:new Map};return qa.set(e,g),g}function un(e,t){let n=t==null?"":String(t);e.textContent!==n&&(e.textContent=n)}function qs(e,t,n){if(e._signatureText===t&&e._signatureBold===n)return;e._signatureText=t,e._signatureBold=n;let a=(n?String(t).split(/(\*\*[^*\n]+\*\*)/g):[String(t)]).map((r,o)=>{if(o%2===0)return document.createTextNode(r);let s=document.createElement("strong");return s.textContent=r.slice(2,-2),s});e.replaceChildren(...a)}function pi(e,t,n,i){let a=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,t.states?.[n]?.attributes?.entity_picture,t.states?.[n]?.attributes?.icon,!!t.states?.[n]]);e._signatureArt!==a&&(e.replaceChildren(Rt(t,n,i)),e._signatureArt=a);let r=e.firstElementChild;return r?.localName==="ha-state-icon"&&(r.hass=t,r.stateObj=t.states?.[n]),r}function Os(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function Ws(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function Vs(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function $s(e,t,n,i){let{buttons:a,card:r,subViews:o}=e,s=Os(n),l=s.filter(m=>Pt(i,m.visibility,m.entity)),c=new Set(l.map(m=>m.index));for(let[m,y]of o)c.has(m)||(y.element.remove(),o.delete(m));let d=null;for(let m of l){let y=o.get(m.index);if(!y){let P=Ct("button","sub"),b=Ct("span","sub-icon"),T=Ct("span","sub-label"),w=Ct("span","sub-alert");P.append(b,T,w),y={element:P,icon:b,label:T,badge:w},o.set(m.index,y)}let{element:x,icon:g,label:v,badge:k}=y;x.dataset.position=String(m.index+1),x.dataset.pinIndex=String(m.index+1),(x.previousElementSibling!==d||x.parentNode!==a)&&a.insertBefore(x,d?d.nextElementSibling:a.firstElementChild),d=x;let z=i.states?.[m.entity],M=m.type==="switch",S=m.name??z?.attributes?.friendly_name??m.entity??"",A=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&A.push(S),(m.show_state||m.attribute)&&A.push(Jt(i,m.entity,m));let E=A.join(" · ");un(v,E),v.hidden=!E||M,x.setAttribute("aria-label",[S,...A.filter(P=>P!==S)].filter(Boolean).join(" · ")),x.title=x.getAttribute("aria-label"),x.classList.toggle("switch",M),M?(x.setAttribute("role","switch"),x.setAttribute("aria-checked",["on","locked","open"].includes(z?.state)?"true":"false")):(x.removeAttribute("role"),x.removeAttribute("aria-checked")),g.hidden=m.show_icon===!1||M,g.hidden||pi(g,i,m.entity,{icon:m.icon}),Ft(x,{...m,color:m.color??n.color},i,m.entity);let u=ut(i,n,m.entity?[m.entity]:[]);k.replaceChildren(...u?[u]:[]),Q(x,i,t.host,m.entity,Vs(m))}a.toggleAttribute("hidden",l.length===0);let h=n.controls==="measure",p=Ws(n,s);a.classList.toggle("measure",h),a.classList.toggle("corner",p),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",p&&l.length>0)}var Oa={tap_action:{action:"more-info"}};function Wa(e,t,n){let i=Ds(e),{card:a,surface:r,icon:o,title:s,value:l,number:c,unit:d,secondary:h,art:p,alert:m}=i,y=t.entity,x=n.states?.[y],g=t.name??x?.attributes?.friendly_name??y??"",v=Dt(n,t.secondary,y),k=v.text.trim()!=="",z=t.state==null?Tt(n,y,t.attribute,t.precision):{value:String(t.state),unit:"",text:String(t.state)},M=z.unit,S=t.illustration||t.image,A=!1;if(S){let C=pi(p,n,y,t);A=!!C&&(C.localName==="img"||!!C.querySelector("img"))}p.toggleAttribute("hidden",!A),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!S),o.hidden||(pi(o,n,y,{icon:t.icon}),Ft(o,t,n,y)),a.classList.toggle("no-icon",o.hidden),a.classList.toggle("illustrated",A),a.classList.toggle("art-centered",A&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let E=O(t.progress_max);a.toggleAttribute("data-progress",E>0),E>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(O(x?.state)??0)*100/E))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!k&&!t.auto_height&&!A&&t.controls!=="measure"),a.style.setProperty("--dp-accent",H(t.color));let u=H(t.border_color,"");a.style.boxShadow=u?"inset 0 0 0 2px "+u:"",un(s,g),s.toggleAttribute("hidden",t.show_name===!1),s.title!==g&&(s.title=g),un(c,z.value),un(d,M),l.toggleAttribute("hidden",t.show_state===!1||z.value==="");let P=[z.value,M].filter(Boolean).join(" ");l.title!==P&&(l.title=P);let b=[g,P].filter(Boolean).join(" · ");l.ariaLabel!==b&&(l.ariaLabel=b),l.disabled=t.card_only_action===!0,Q(l,n,e.host,y,Oa),h.toggleAttribute("hidden",!k),qs(h,v.text,t.secondary_bold===!0),h.title!==v.text&&(h.title=v.text),h.toggleAttribute("disabled",!v.entity||t.card_only_action===!0),h.style.pointerEvents=v.entity?"":"none",v.entity&&Q(h,n,e.host,v.entity,Oa),r.ariaLabel!==g&&(r.ariaLabel=g),Q(r,n,e.host,y,t),$s(i,e,t,n);let T=mt(t),w=ut(n,t,T);m.classList.toggle("on-icon",!o.hidden),m.replaceChildren(...w?[w]:[]),_t(a,n,t,T)}function pn(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),o=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||o<i)}}function $t(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var Ee=new WeakMap,jt={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},mn=new Set(["off","standby"]),Ka=new Set(["switch","light","input_boolean","fan","remote"]),Va={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},Hs=`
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
`;function hn(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function Gt(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function Ks(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(Ka.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&Gt(t,jt.volume)?"volume":["tv","projector"].includes(i)&&Gt(t,jt.turn_on|jt.turn_off)?"power":Gt(t,jt.play|jt.pause)?"play_pause":Gt(t,jt.volume)?"volume":Gt(t,jt.turn_on|jt.turn_off)?"power":"none"}function Ua(e,t,n){if(!hn(t))return;let i=e.entity.split(".")[0],a=mn.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(Ka.has(i)||i==="media_player"&&Gt(t,jt[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&Gt(t,jt.volume))return"media_player.volume_set";if(n==="play_pause"){let r=t.state==="playing"||t.state==="buffering";if(Gt(t,r?jt.pause:jt.play))return r?"media_player.media_pause":"media_player.media_play"}}}function Ja(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!hn(t)||mn.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:pn(t)}function Us(e,t,n,i,a=Ja(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Dt(e,t.secondary,t.entity).text;if(!hn(n))return Nt(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!mn.has(n.state)&&r.media_title?a?r.media_title+" · "+$t(a.position):r.media_title:Nt(e,t.entity)}function Ga(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=Ja(n,i,a);e.ticking=!!r?.ticking;let o=Us(t,n,i,a,null),s=r?" · "+$t(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),d=" · "+$t(c);e.clock.dataset.reserve!==d&&(e.clock.dataset.reserve=d)}F(e.detailLabel,o),F(e.clockValue,s);let l=[e.name.textContent,o+s].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}function Ya(e){let t=!document.hidden&&Array.from(e.rows.values()).some(n=>n.ticking);t&&!e.clock?e.clock=setInterval(e.tick,1e3):!t&&e.clock&&(clearInterval(e.clock),e.clock=void 0)}var mi=e=>e==null||e==="none"||e.action==="none";function $a(e,t){let{current:n,host:i}=e,a=Ua(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),ft(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function Js(e){let t=f("article","activity"),n=f("button","main"),i=f("span","art"),a=f("span","copy"),r=f("span","name"),o=f("span","detail"),s=f("span","detail-label",o),l=f("span","detail-clock",o),c=f("span","clock-value",l);a.append(r,o),n.append(i,a);let d=f("button","command"),h=U("mdi:power");d.append(h);let p=f("label","volume"),m=f("input","level"),y=f("output","percentage");m.type="range",m.min=0,m.max=100,m.step=1,y.setAttribute("aria-hidden","true"),p.append(m,y),t.append(n,d,p);let x={el:t,host:e,main:n,art:i,name:r,detail:o,detailLabel:s,clock:l,clockValue:c,command:d,glyph:h,volume:p,input:m,output:y};d.addEventListener("click",()=>$a(x)),m.addEventListener("pointerdown",()=>{clearTimeout(x.reconcile),x.dragging=!0});for(let g of["pointerup","pointercancel","lostpointercapture","blur"])m.addEventListener(g,()=>{x.dragging=!1});return m.addEventListener("input",()=>{y.textContent=m.value+" %"}),m.addEventListener("change",()=>{$a(x,Number(m.value)),clearTimeout(x.reconcile),x.reconcile=setTimeout(()=>{!x.dragging&&x.el.isConnected&&x.serverLevel!=null&&(m.value=String(x.serverLevel),y.textContent=x.serverLevel+" %")},2e3)}),x}function Gs(e,t,n,i,a){let r=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&r&&r.connection===i.connection&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(m=>r.states?.[m]===i.states?.[m])&&e.alertSensors.every(m=>r.states?.[m]===i.states?.[m]))return;let s=i.states?.[t.entity],l=Ks(t,s);e.current={hass:i,item:t,entity:s,mode:l};let c=t.name??s?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,Ga(e),e.main.disabled=t.tap_action!=null&&mi(t.tap_action)&&mi(t.hold_action)&&mi(t.double_tap_action),Q(e.main,i,e.host,t.entity,t);let d=JSON.stringify([t.entity,t.illustration||t.image,t.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(e.artKey!==d){let m=Rt(i,t.entity,t);e.artwork?e.artwork.replaceWith(m):e.art.append(m),e.artwork=m,e.artKey=d}else e.artwork.localName==="ha-state-icon"&&(e.artwork.hass=i,e.artwork.stateObj=s);o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:Ce(n.alert_manager,t.alert_manager)},e.alertSensors=We(e.policy),e.ids=mt(t));let h=e.alertSensors.map(m=>i.states?.[m]);if(o||e.lang!==a||h.some((m,y)=>e.sources[y]!==m)){let m=ut(i,e.policy,e.ids);e.badge?.remove(),m&&e.art.append(m),e.badge=m,e.sources=h,e.lang=a,_t(e.el,i,e.policy,e.ids)}let p=Ua(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let m=["playing","buffering"].includes(s?.state),y=hn(s)&&!mn.has(s.state);e.glyph.icon=l==="power"?"mdi:power":m?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!p;let x=l==="power"?a[y?5:4]:a[m?7:6];e.command.title=x+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(y)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let m=s?.attributes?.volume_level,y=typeof m=="number"&&Number.isFinite(m),x=y?Math.round(Math.max(0,Math.min(1,m))*100):null;e.input.disabled=!p||!y,e.input.setAttribute("aria-label",a[8]+" · "+c);let g=x!==e.serverLevel;e.serverLevel=x,!e.dragging&&g&&(e.input.value=String(x??0),e.output.textContent=y?x+" %":"—")}}function hi(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function Ha(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),o=t>0?r.find(s=>s>1):r.findLast(s=>s<-1);n.scrollBy({left:(o??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Ys(e){let t=document.createElement("style");t.textContent=Hs;let n=f("div","carousel"),i=f("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=f("button","step"),r=f("button","step"),o=f("div","empty");a.append(U("mdi:chevron-left")),r.append(U("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,o),e.replaceChildren(t,n);let s={root:e,frame:n,rail:i,prev:a,next:r,empty:o,rows:new Map,subscriptions:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),s.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",s.onTab,!0),a.addEventListener("click",()=>Ha(s,-1)),r.addEventListener("click",()=>Ha(s,1)),i.addEventListener("scroll",()=>hi(s),{passive:!0}),s.tick=()=>{if(!document.hidden)for(let l of s.rows.values())l.ticking&&Ga(l);Ya(s)},document.addEventListener("visibilitychange",s.tick),s.observer=new ResizeObserver(()=>{s.navigationFrame=requestAnimationFrame(()=>hi(s))}),s.observer.observe(i),Ee.set(e,s),s}function Xa(e){for(let t of e.subscriptions.values())t.disposed=!0,t.stop?.();e.subscriptions.clear()}function Xs(e,t,n){if(e.config===t&&e.connection===n.connection)return;e.connection!==n.connection&&Xa(e);let i=new Map;e.itemRules=new WeakMap,e.config=t,e.connection=n.connection;function a(){e.refreshPending||(e.refreshPending=!0,queueMicrotask(()=>{e.refreshPending=!1,Ee.get(e.root)===e&&fi(e.root,e.config,e.hass)}))}function r(o,s,l){if(!o||o.enabled===!1)return;let c=o.condition==="screen"&&typeof o.media_query=="string",d=oe(o)&&n.connection?.subscribeMessage;if(!c&&!d){Array.isArray(o.conditions)&&o.conditions.forEach(x=>r(x,s,l));return}let h=c?o:se(o,s.entity),p=JSON.stringify(h),m=i.get(p)??e.subscriptions.get(p),y=m??{};if(i.set(p,y),l.set(o,y),!m)if(c){let x=matchMedia(o.media_query);x.addEventListener("change",a),y.stop=()=>x.removeEventListener("change",a)}else n.connection.subscribeMessage(x=>{if(y.disposed)return;let g=typeof x.result=="boolean"?x.result:void 0;y.result!==g&&(y.result=g,a())},{type:"subscribe_condition",condition:h}).then(x=>{if(y.disposed)return x();y.stop=x}).catch(()=>{})}for(let o of t.items??[])if(Array.isArray(o?.visibility)){let s=new Map;e.itemRules.set(o,s),o.visibility.forEach(l=>r(l,o,s))}for(let[o,s]of e.subscriptions)i.has(o)||(s.disposed=!0,s.stop?.());e.subscriptions=i}function Za(e){let t=Ee.get(e);if(t){Ee.delete(e),Xa(t),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0),document.removeEventListener("visibilitychange",t.tick),clearInterval(t.clock);for(let n of t.rows.values())clearTimeout(n.reconcile);te(t,!0)}}function fi(e,t,n){let i=Ee.get(e)??Ys(e);i.hass=n,Xs(i,t,n);let a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=Va[a]??Va.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let o=new Map;for(let[c,d]of(t.items??[]).entries())typeof d?.entity=="string"&&Pt(n,d.visibility,d.entity,h=>i.itemRules.get(d)?.get(h)?.result)&&o.set(c,d);for(let[c,d]of i.rows)o.has(c)||(clearTimeout(d.reconcile),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let s=null;for(let[c,d]of o){let h=i.rows.get(c);h||(h=Js(e.host),h.el.dataset.pinIndex=String(c+1),i.rows.set(c,h),i.observer.observe(h.el),i.rail.insertBefore(h.el,s?s.nextElementSibling:i.rail.firstElementChild)),Gs(h,d,t,n,r),s=h.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=r[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;te(i,!l),hi(i),Ya(i)}var Qa=new WeakMap,fn=new WeakMap,Zs=6e4,Qs=1024,tl=new Set(["tap_action","hold_action","double_tap_action","visibility","alert_manager","pin","reactions"]),el=e=>typeof e=="string"&&/{[{%#]/.test(e);function tr(e){let t=At(e)==="flow",n=[];function i(a,r,o){if(el(a))n.push({path:r,template:a,entity:o});else if(a&&typeof a=="object"){let s=t&&r.at(-2)==="slots"?a.primary:null,l=typeof s=="string"&&s.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],c=a.entity||l||o;for(let[d,h]of Object.entries(a))d!=="entity"&&!tl.has(d)&&i(h,[...r,d],c)}}return i(e,[],e.entity),n}function nl(e,t,n){let i=Qa.get(e);i||Qa.set(e,i=new Map);let a=JSON.stringify([t.template,t.entity||""]),r=i.get(a);if(!r){let o=fn.get(e)?.get(a);fn.get(e)?.delete(a),r={listeners:new Set,value:o?.expires>Date.now()?o.value:""},i.set(a,r);let s={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(s.variables={entity:t.entity,config:{entity:t.entity}}),r.subscription=Promise.resolve().then(()=>e.subscribeMessage(l=>{if(!r.listeners.size)return;r.received=!l.error;let c=l.error?"":l.result??"";if(c!==r.value){r.value=c;for(let d of r.listeners)d(c)}},s)).catch(()=>{})}return r.listeners.add(n),n(r.value),()=>{if(r.listeners.delete(n),!r.listeners.size){if(i.delete(a),r.received){let o=fn.get(e);o||fn.set(e,o=new Map),o.set(a,{value:r.value,expires:Date.now()+Zs}),o.size>Qs&&o.delete(o.keys().next().value)}r.subscription.then(o=>o?.()).catch(()=>{})}}}function er(e,t,n,i){if(!t.length)return{config:e,dispose(){}};let a=structuredClone(e),r=[];for(let o of t){let s=o.path.slice(0,-1).reduce((h,p)=>h[p],a),l=o.path.at(-1),c=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),h=>h[1]||h[2]))],d=l==="secondary"&&c.length===1;s[l]=d?{text:"",entity:c[0]}:"",n?.subscribeMessage&&r.push(nl(n,o,h=>{(d?s[l].text:s[l])!==h&&(s[l]=d?{text:h,entity:c[0]}:h,i())}))}return{config:a,dispose(){for(let o of r)o()}}}var gn=new Map,gi=36e5,il=24*gi;function Me(e,t,n=0){let i=gn.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},gn.size>=32&&gn.clear(),gn.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),d=h=>Number(c.find(p=>p.type===h).value);return Date.UTC(d("year"),d("month")-1,d("day"))},r=a(e)+n*il;if(i.dates.has(r))return i.dates.get(r);let o=(r-36*gi)/1e3,s=(r+36*gi)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);a(l*1e3)<r?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,s*1e3),s*1e3}var nr=new WeakMap;function ir(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=Me(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=nr.get(o);s||nr.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let d={at:i,pending:!0},h={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>e.callWS(h)).then(p=>{let m=new Map;for(let y of a){let x=null;for(let g of Array.isArray(p?.[y])?p[y]:[]){let v=new Date(g.start).getTime();v>=r&&v<i&&Number.isFinite(g.change)&&(x=(x??0)+g.change)}m.set(y,x)}return m}).catch(()=>null).finally(()=>{d.pending=!1}),s.set(l,d),d.promise}function bi(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function fe(e){if(!e)return null;let t=bi(e.statistic_ids),n=bi(e.subtract_statistic_ids??[]),i=bi(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:o,factor:e.negate===!0?-r:r}}function xi(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var ar=`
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
${ce}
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
.panel.large-title .name {
  font-size:clamp(18px,6cqw,24px);white-space:normal;overflow-wrap:anywhere;
  display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;
}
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
  &.large-title .body {grid-template-rows:auto minmax(0,1fr) auto}
  & .body.has-art {grid-template-columns:minmax(0,1fr) var(--art-width)}
  & .art {position:absolute;grid-area:auto;inset-inline-end:0;top:calc(50% + 22px);transform:translateY(-50%)}
  &:not(.large-title) .name {font-size:calc(var(--signature-caption-font-size,12px) + 1px);line-height:16px;font-weight:var(--signature-font-weight-medium,500);letter-spacing:-.2px}
  & .number {font-size:var(--signature-compact-value-font-size,20px);line-height:1.15;font-weight:var(--signature-font-weight-medium,500);letter-spacing:-.7px}
  & .metrics:not(:has(.detail:not([hidden]))) {padding-block-end:6px}
  &:has(.body.has-art) .footer {margin-inline-end:calc(var(--art-width) + 8px)}
  & .commands {flex:1;flex-wrap:wrap}
  & .commands .command {flex:1 1 44px;min-height:44px;gap:2px;font-weight:var(--signature-font-weight-normal,400)}
  & .commands .command .glyph {width:18px;height:18px}
  & .commands .command .caption {font-size:var(--signature-legend-font-size,11px);line-height:16px}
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
  .panel.strip {padding-block:13px}
  .panel.strip .metrics {display:grid;gap:4px}
  .strip .metric {grid-template-columns:minmax(0,1fr) auto;grid-template-rows:16px minmax(36px,max-content);gap:4px}
  .strip .label,.strip .value {grid-column:1}
  .strip .detail {grid-row:1;grid-column:2;justify-self:end}
  .strip .inline-commands {grid-row:2}
}
@container(max-width:300px){.room:not(.illustrated),.panel:not(.expanded){--art:min(var(--signature-illustration-size,80px),25cqw)}.metrics{gap:4px}}

.title-detail { margin-inline-start:auto;white-space:nowrap;color:var(--secondary-text-color);font-size:var(--signature-caption-font-size,12px) }
ha-card.panel.muted { min-height:0;padding:0 0 9px;background:transparent!important;border:0;box-shadow:none }

`;var Le=new WeakMap,ee={action:"more-info"},Ht={action:"none"},yi=e=>e===!0||e==="true",al=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),bn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function or(e,t,n){if(t=String(t??""),!(e._value===t&&e._bold===n)){if(e._value=t,e._bold=n,!n){F(e,t);return}e.replaceChildren(...t.split(/\*\*(.+?)\*\*/g).map((i,a)=>{if(!(a%2))return document.createTextNode(i);let r=f("strong");return r.textContent=i,r}))}}function be(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,Q(e,t.hass,t.root.host,n,{...i,tap_action:r||Ht})}function vi(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:Ot(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function ne(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var xn={temperature_entity:"room-temperature",humidity_entity:"room-humidity"},rl=Object.keys(xn);function Ot(e){return rl.find(t=>ne(e,xn[t]))}function sr(e,t){return vi(e).find(n=>ne(n,xn[t]))?.entity}function ol(e,t){let n=vi(e),i=n.filter(h=>Pt(t,h.visibility,h.entity)),a=!!(e.illustration||e.image);function r(h){let p=xn[h],m=i.find(x=>ne(x,p)),y=m?.entity;return y&&m?.show_state!==!1?{...m,entity:y,label:"",cls:p}:null}let o=r("temperature_entity"),s=a?null:r("humidity_entity"),l=n.some(h=>ne(h,"room-temperature")),d=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:d?[d]:[o,s].filter(Boolean),buttons:i.filter(h=>!Ot(h))}}function sl(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||yi(a.enabled))&&Pt(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function lr(e,t){let n=e.states[t.entity],i=n?.attributes||{},a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||Nt(e,t.entity)),o=[a&&(i.media_artist||i.media_series_title),i.source,Dt(e,t.secondary,t.entity).text],s=new Set([String(r).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||s.has(d)?!1:(s.add(d),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function wi(e,t,n,i){let a=t.states[n],r=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,a?.attributes?.icon,a?.attributes?.entity_picture]);r!==e._artKey&&(e._artKey=r,e.replaceChildren(Rt(t,n,i))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=a)}function ll(e){let t=f("style");t.textContent=ar;let n=f("ha-card"),i=f("button","surface",n),a=f("div","body",n),r=f("div","header",a),o=f("div","glyph",r),s=f("div","name",r),l=f("span","title-detail",r),c=f("div","metrics",a),d=f("button","detail",a),h=f("div","art",a),p=f("div","art-inner",h),m=f("button","art-trigger",h),y=f("div","badges",r),x=f("div","alert",a),g=f("div","footer",n),v=f("div","commands",g),k=f("div","native",g),z=f("div","progress",n),M=f("span","elapsed",z),S=f("progress","",z),A=f("span","total",z),E={root:e,card:n,surface:i,body:a,header:r,glyph:o,name:s,titleDetail:l,metrics:c,detail:d,artwork:h,artInner:p,artButton:m,badges:y,alert:x,footer:g,commands:v,native:k,progress:z,elapsed:M,bar:S,total:A,rows:new Map,subs:new Map};return e.replaceChildren(t,n),Le.set(e,E),E}function cr(e,t,n,i){let a=Le.get(e);(!a||a.card.parentNode!==e)&&(yn(e),a=ll(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",H(t.color));let o=H(t.border_color,"");r.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";yi(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",s||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=mt(t),c=ut(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),_t(r,n,t,l),be(a.surface,a,t.entity,t,bn(t.entity)?ee:Ht),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function dr(e,t,n){let{config:i,hass:a}=e;F(e.name,t),F(e.titleDetail,i.title_detail??""),e.titleDetail.hidden=!i.title_detail,e.glyph.hidden=!n,n&&(wi(e.glyph,a,i.entity,{icon:i.icon}),Ft(e.glyph,i,a,i.entity)),e.header.hidden=!t&&!n&&e.badges.hidden}function ur(e,t,n){let{hass:i,config:a}=e;if(n){wi(e.artInner,i,a.entity,t);let s=e.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=O(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function cl(e){let t=f("div","metric"),n=f("div","label",t),i=f("button","value",t),a=f("span","metric-icon",i),r=e.cls==="room-temperature"?f("span","temperature-reading",i):i,o=f("span","number",r),s=f("span","unit",r),l=f("button","detail",t),c=f("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:o,unit:s,detail:l,inline:c}}function dl(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function rr(e,t,n){if(n===null)return{value:"—",unit:""};let i=Math.max(0,Math.min(6,Math.trunc(O(t.decimals)??2))),a=Math.abs(n)<.5/10**i?0:n;return{value:new Intl.NumberFormat(e.locale?.language||e.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(a),unit:t.unit||""}}function ge(e,t,n,i){let{hass:a}=t,r;n.statistics?r=rr(a,n.statistics,xi(fe(n.statistics),i)):r=n.state!=null?dl(n.state,n.unit):Tt(a,n.entity,n.attribute,n.precision);let o=n.unit??r.unit,s=o;if(n.cls==="room-temperature"){let d=r.text??n.state;o&&(s=typeof d=="string"&&d.startsWith(r.value)&&d.endsWith(o)?d.slice(r.value.length):" "+o),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}F(e.number,r.value),F(e.unit,s),e.unit.hidden=!s;let l=n.tap_action??(bn(n.entity)?ee:Ht);be(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(bn(n.entity)?ee:Ht)},l),e.value.setAttribute("aria-label",[n.label,r.value,o].filter(Boolean).join(" "));let c=Dt(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=rr(a,n.secondary_statistics,xi(fe(n.secondary_statistics),e.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}or(e.detail,c.text,t.config.secondary_bold),e.detail.hidden=!c.text,be(e.detail,t,c.entity||n.entity,{},c.entity?ee:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function _i(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),F(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(U(n.icon))),Ft(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,ge(e,t,n,null);return}let a=fe(n.statistics),r=fe(n.secondary_statistics);if(!a){e.request=null,ge(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:a.ids,c=Date.now(),d;try{d=Me(c,o)}catch{e.request=null,ge(e,t,n,null);return}let h=JSON.stringify([i.user?.id,o,d,l]),p=i.connection||i;if((e.statisticsKey!==h||e.connection!==p)&&(e.statisticsKey=h,e.connection=p,e.changes=null),document.hidden){ge(e,t,n,e.changes);return}let m=ir(i,l,o,c);e.request!==m&&(e.request=m,m.then(y=>{if(!(e.request!==m||!e.el.isConnected||Le.get(t.root)!==t)){if(Me(Date.now(),o)!==d){_i(e,t,e.item);return}e.changes=y,ge(e,t,e.item,y)}})),ge(e,t,n,e.changes)}function ul(e){let t=[...e.rows.values()].some(n=>fe(n.item?.statistics));t!==!!e.refreshStatistics&&(t?(e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!document.hidden){for(let n of e.rows.values())n.item.statistics&&_i(n,e,n.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics),document.hidden||(e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10))):pr(e))}function pr(e){clearTimeout(e.statisticsTimer),e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function mr(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function hr(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let o=e.rows.get(r);o||e.rows.set(r,o=cl(i)),mr(e.metrics,o.el,a),_i(o,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));ul(e),e.metrics.hidden=t.length===0}function pl(e,t){let n=t.type==="select";if(n)return{...Ut(e.root.host),selector:n};let i=f("button","sub"),a=f("span","glyph",i),r=f("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function ml(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],o=n.name??r?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",o||"Commande"),a.title=o,e.selector){e.update(i,n.entity,o,s,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!al(r.state):yi(n.active),c=n.type==="badge"||ne(n,"room-status"),d=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",d),d==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let h=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&h.push(o),!c&&(n.show_state||n.attribute)&&h.push(Jt(i,n.entity,n)),F(e.caption,h.join(" ")),e.caption.hidden=!h.length,e.glyph.hidden=n.show_icon===!1,wi(e.glyph,i,n.entity,{icon:n.icon});let p=l&&r?.attributes?.rgb_color,m=Array.isArray(p)&&p.length===3&&p.every(Number.isFinite)?"rgb("+p.join(",")+")":void 0,y=n.color||m||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",H(y)),Ft(e.glyph,{...n,color:y,show_background:!c&&n.show_background!==!1},i,n.entity);let x=H(n.icon_outline_color,"");e.glyph.style.webkitTextStroke=x?"1.5px "+x:"";let g=d==="switch"?{action:"toggle"}:bn(n.entity)?ee:Ht;be(a,t,n.entity,n,g),s&&(a.disabled=!0),a.dataset.disabled=String(s),s&&Q(a,i,t.root.host,n.entity,{tap_action:Ht,hold_action:Ht,double_tap_action:Ht})}function fr(e,t,n){let i=new Set,a=new Map;for(let r of t){let o=n(r,a);if(!o)continue;let s=r.index;i.add(s);let l=e.subs.get(s),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=pl(e,r),e.subs.set(s,l));let d=a.get(o)||0;mr(o,l.el,d),ml(l,e,r),a.set(o,d+1)}for(let[r,o]of e.subs)i.has(r)||(o.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function gr(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=Ue(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function ki(e,t){let n=e.config,a=t&&n.media_layout==="aligned"&&n.media_progress===!0&&lr(e.hass,n).active?pn(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,o=t?null:O(n.progress?.value);e.progress.hidden=!r&&o===null,e.elapsed.hidden=e.total.hidden=!r,r?(F(e.elapsed,$t(r.position)),F(e.total,$t(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",$t(r.position)+" / "+$t(r.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=H(n.progress?.color,"var(--accent)"),r?.ticking&&!e.tick?e.tick=setInterval(()=>{e.root.host.isConnected?ki(e,!0):(clearInterval(e.tick),e.tick=null)},1e3):!r?.ticking&&e.tick&&(clearInterval(e.tick),e.tick=null)}function br(e,t,n){let i=cr(e,t,n,"room"),a=ol(t,n),r=Math.max(1,Math.min(6,Math.round(O(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),ur(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,hr(i,a.metrics);let o=Dt(n,t.secondary,t.entity);or(i.detail,o.text,t.secondary_bold),i.detail.hidden=!o.text,be(i.detail,i,o.entity,{},o.entity?ee:Ht);let s=t.room_measures_position==="header"&&!a.illustrated&&!o.text&&!a.metrics.some(h=>h.cls==="state");i.metrics.classList.toggle("in-header",s),i.header.classList.toggle("with-metrics",s);let l=fr(i,a.buttons,h=>h.type==="badge"||ne(h,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(s?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(o.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,dr(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),gr(i,!1),ki(i,!1)}function xr(e,t,n){let i=cr(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&t.variant==="strip"?"strip":"classic";i.card.classList.add(r),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(a){let p=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(p);let m=lr(n,t),y=n.states[t.entity]?.attributes.entity_picture,x=p==="classic"||m.active;x?p==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):o={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let g=x&&o.illustration?.media_artwork===!0&&typeof y=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(y)&&!/[\x00-\x1f\x7f]/.test(y)?y:"";i.card.classList.toggle("art-tint",!!g),i.card.style.setProperty("--media-image",g?"url("+JSON.stringify(g)+")":"none"),s=[{entity:t.entity,state:m.title,secondary:m.detail,tap_action:t.value_tap_action,slot:1}]}else s=sl(t,n);let l=!!(o.illustration||o.image);ur(i,o,r!=="strip"&&l),i.artButton.hidden=!0,hr(i,s);let c=vi(t).filter(p=>Pt(n,p.visibility,p.entity)),d=a&&c.find(p=>ne(p,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),be(i.artButton,i,d.entity,d,ee)):delete i.artButton.dataset.pinIndex,fr(i,c,(p,m)=>p===d&&!i.artwork.hidden?null:p.type==="badge"?i.badges:(m.get(i.commands)||0)<3?i.commands:null);let h=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"";dr(i,t.title||(r==="classic"?h:""),!1),gr(i,a),ki(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function yn(e){let t=Le.get(e);if(t){Le.delete(e),pr(t);for(let n of t.rows.values())n.request=null;clearInterval(t.tick),t.nativeControls?.dispose()}}var yr=new WeakMap;function Yt(e,t){yr.set(e,t),JSON.stringify(e.data)!==JSON.stringify(t)&&(e.data=structuredClone(t))}function xe(e){return yr.get(e)??{}}var xt=(e,t,n={text:{}})=>({fr:e,en:t,selector:n}),kt=(e,t)=>xt(e,t,{boolean:{}}),Lt=(e,t,n,i,a=1)=>xt(e,t,{number:{mode:"box",...n==null?{}:{min:n},...i==null?{}:{max:i},step:a}}),Ne=(e,t)=>xt(e,t,{object:{}}),Te=(e,t)=>xt(e,t,{entity:{}}),ie=(e,t)=>xt(e,t,{text:{multiline:!0}}),Xt=(e,t,n)=>({fr:e,en:t,options:n}),wr={show_name:kt("Afficher le nom","Show name"),show_icon:kt("Afficher l’icône","Show icon"),show_background:kt("Afficher le fond","Show background"),hover:kt("Effet au survol","Hover effect"),state:ie("Valeur personnalisée ou Jinja","Custom value or Jinja"),precision:Lt("Décimales","Decimal places",0,6),fixed_precision:kt("Garder les zéros après la virgule","Keep trailing zeros"),numeric_only:kt("Afficher un tiret si la valeur est indisponible","Use a dash for unavailable readings"),icon_color:xt("Couleur de l’icône","Icon color"),background:xt("Couleur du fond","Background color"),border_color:xt("Couleur de bordure","Border color"),icon_opacity:Lt("Opacité de l’icône","Icon opacity",0,1,.05),icon_opacity_unavailable:Lt("Opacité si indisponible","Unavailable opacity",0,1,.05),opacity:Lt("Opacité","Opacity",0,1,.05),color_background:kt("Teinter le fond","Tint the background"),multiline:kt("Texte sur plusieurs lignes","Wrap text"),secondary_bold:kt("Autoriser le gras dans le texte secondaire","Allow bold secondary text"),value_background:kt("Afficher le fond de la valeur","Show value background"),name_lines:Lt("Lignes du nom","Name lines",1,2),flat_button_padding:Lt("Marge des commandes sans fond (px)","Flat control padding (px)",0,8),layout:xt("Disposition","Layout"),collapsible:kt("Section repliable","Collapsible section"),subtitle:ie("Libellé secondaire","Subtitle"),presence_indicators:kt("Afficher les avatars et leur point de présence","Show avatars and presence indicators"),commands_only:kt("Afficher uniquement les commandes","Show commands only"),sub_button_columns:Lt("Colonnes de commandes","Control columns",1,12),sub_button_layout:Xt("Disposition des boutons","Button layout",[["inline","En ligne","Inline"],["below","Sous la valeur","Below"],["responsive","Sous la valeur sur petit écran","Below on narrow screens"]]),control_layout:Xt("Disposition des commandes intégrées","Built-in control layout",[["inline","En ligne","Inline"],["stacked","Sous le titre","Below the title"]]),sub_buttons_position:Xt("Ordre des commandes","Control order",[["start","Avant les commandes intégrées","Before built-in controls"],["end","Après les commandes intégrées","After built-in controls"]]),art_align:Xt("Cadrage de l’illustration","Artwork alignment",[["default","Par défaut","Default"],["center","Centrée","Centered"]]),card_only_action:kt("Utiliser l’action de la carte entière","Use only the card action"),progress_max:Lt("Maximum de la progression","Progress maximum",.01,null,"any"),icon_rgb:kt("Reprendre la couleur de la lumière","Use the light color"),icon_rgb_outline:kt("Contour pour les couleurs peu contrastées","Outline low-contrast colors"),text_value_size:Lt("Taille de la valeur textuelle (px)","Text value size (px)",10,32),secondary_swatch_attribute:xt("Attribut de couleur du texte secondaire","Secondary color attribute"),secondary_swatch_empty_attribute:xt("Attribut signalant l’absence de couleur","Attribute signaling that the color is absent"),title:xt("Titre","Title"),title_detail:xt("Texte à côté du titre","Text next to title"),title_size:Xt("Taille du titre","Title size",[["standard","Standard","Standard"],["large","Grand adaptatif","Large adaptive"]]),light_entity:xt("Lumière (facultative)","Light (optional)",{entity:{filter:[{domain:"light"}]}}),mode_entity:Te("Entité indiquant le mode actif","Entity indicating the active mode"),mode_state:ie("État du mode calculé en Jinja (facultatif)","Mode state computed with Jinja (optional)"),climate_controls:kt("Commandes de climatisation","Air conditioning controls"),muted:kt("Masquer le fond du panneau","Hide panel background"),metric_icon:xt("Icône de la valeur","Reading icon",{icon:{}}),value_tap_action:xt("Appui sur la valeur","Value tap",{ui_action:{}}),header_buttons:Xt("Style des boutons","Button style",[["standard","Pastilles","Pills"],["tiles","Tuiles","Tiles"]]),feedback_entity:Te("Horodatage du retour visuel","Feedback timestamp"),feedback_seconds:Lt("Durée du retour visuel (s)","Feedback duration (s)",1),feedback_color:xt("Couleur du retour visuel","Feedback color"),badge_start:ie("Compteur à gauche","Badge at start"),badge_end:ie("Compteur à droite","Badge at end"),badge_start_color:xt("Couleur du compteur à gauche","Start badge color"),badge_end_color:xt("Couleur du compteur à droite","End badge color"),group_name:xt("Groupe de commandes","Control group"),width:Lt("Largeur (px)","Width (px)",1),active:ie("État actif ou Jinja","Active state or Jinja"),disabled:ie("Désactivation ou Jinja","Disabled state or Jinja"),selection_entity:Te("Entité indiquant la scène active","Active scene entity"),selection_light:Te("Lumière associée","Associated light"),light_reading:Xt("Valeur de la lumière","Light reading",[["default","État de la lumière","Light state"],["brightness","Luminosité en %","Brightness percentage"]]),enabled:kt("Activer","Enabled"),range:Ne("Curseur","Slider"),fill:Ne("Remplissage proportionnel","Proportional fill"),color_thresholds:Ne("Seuils de couleur","Color thresholds"),icon_actions:Ne("Actions de l’icône","Icon actions"),hide:Ne("Commandes multimédias masquées","Hidden media controls"),min:Lt("Minimum","Minimum",null,null,"any"),max:Lt("Maximum","Maximum",null,null,"any"),step:Lt("Pas","Step",1e-6,null,"any"),unit:xt("Unité","Unit"),label:xt("Libellé accessible","Accessible label"),end_value:xt("Libellé du dernier cran","Final step label"),reference_entity:Te("Entité de référence","Reference entity"),value:Lt("Valeur","Value",null,null,"any"),threshold_mode:Xt("Rendu des seuils","Threshold mode",[["smooth","Progressif","Smooth"],["hard","Par paliers","Stepped"],["off","Désactivé","Disabled"]]),threshold_background:kt("Teinter le fond","Tint the background")},Ai=["show_icon","color","icon_color","icon_opacity","icon_opacity_unavailable"],vr=["show_name","show_state","state","image_url","hover"],hl=["attribute","precision","color_thresholds"],vn=["secondary_entity","secondary_text"];function _r(e,t){switch(e){case"compact":return[...vr,...Ai,...hl,...vn,"icon_rgb","icon_rgb_outline","color_background","name_lines","multiline","secondary_bold","value_background","text_value_size","secondary_swatch_attribute","secondary_swatch_empty_attribute"];case"square":return[...vr,...Ai,"color_thresholds",...vn,"art_align","card_only_action","progress_max"];case"thermostat":case"cover":case"humidifier":return["color","icon_color"];case"room":return["image_url","border_color",...!t.illustration&&!t.image?Ai:["color"]];case"panel":return t.entity?.startsWith("media_player.")?["show_name","image_url","title","color","icon_color","icon_opacity","hover",...vn,"hide"]:["show_name","show_state","state","image_url","hover","color","icon_color","icon_opacity","precision","color_thresholds","title",...t.variant!=="strip"?["title_size"]:[],"title_detail","metric_icon","muted",...vn];case"header":return["show_icon","color","icon_color","icon_opacity","header_buttons"];case"hue":return t.mode==="scene"?[]:t.mode==="brightness"?["color"]:t.mode==="animation"?["show_state","show_icon","color","icon_color"]:["show_state","color","icon_color"];default:return[]}}var Zt=`
  :host {
    display: block;
    min-width: 0;
    color: var(--primary-text-color);
  }
  ha-form, section, signature-data-editor {
    display: block;
    margin-block: 0 12px;
  }
  h3 {
    margin: 0 0 6px;
    font-size: .9rem;
    font-weight: 600;
  }
  details {
    position: relative;
    min-width: 0;
    margin: 0;
    padding-inline: 12px;
    border: 1px solid var(--divider-color);
    border-radius: 16px;
  }
  details + details { margin-block-start: 8px; }
  details[open] {
    padding-block-end: 10px;
    border-color: color-mix(in srgb, var(--primary-color) 45%, var(--divider-color));
  }
  details[open]::before {
    content: "";
    position: absolute;
    inset-block: 12px;
    inset-inline-start: -1px;
    border-inline-start: 3px solid var(--primary-color);
    border-radius: 3px;
    pointer-events: none;
  }
  summary {
    display: flex;
    align-items: center;
    gap: 8px;
    box-sizing: border-box;
    min-height: 44px;
    margin-inline: -12px;
    padding: 8px 12px;
    border-radius: inherit;
    list-style: none;
    overflow-wrap: anywhere;
    cursor: pointer;
  }
  summary::-webkit-details-marker { display: none; }
  summary::after {
    content: "";
    flex: none;
    width: 7px;
    height: 7px;
    margin-inline: auto 5px;
    border-inline-end: 2px solid currentColor;
    border-block-end: 2px solid currentColor;
    color: var(--secondary-text-color);
    transform: translateY(-2px) rotate(45deg);
  }
  details[open] > summary::after { transform: translateY(2px) rotate(225deg); }
  summary ha-icon {
    --mdc-icon-size: 18px;
    flex: none;
    color: var(--secondary-text-color);
  }
  details > :last-child { margin-block-end: 0; }
  section > button { margin-block-start: 8px; }
  .reading-error { margin: -4px 0 12px; color: var(--error-color); }
  .tools {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 4px;
    margin-block: 6px;
  }
  button {
    min-height: 44px;
    padding: 5px 12px;
    border: 0;
    border-radius: 9px;
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
    font: inherit;
    cursor: pointer;
  }
  button:disabled { opacity: .42; cursor: default; }
  button:focus-visible, summary:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: -2px;
  }
  button ha-icon { --mdc-icon-size: 18px; }
`,kr=`
  .content-editor { min-width: 0; }
  .content-editor [hidden] { display: none; }
  .content-header, .content-tabs, .content-group-heading, .content-link, .content-back,
  .content-add, .content-tools { display: flex; align-items: center; gap: 8px; }
  .content-header { padding-block: 4px 10px; }
  .content-header ha-icon {
    color: var(--primary-color); background: color-mix(in srgb,var(--primary-color) 10%,transparent);
    padding: 7px; border-radius: 9px; --mdc-icon-size: 19px;
  }
  .content-header h2, .content-title { margin: 0; font-size: 1.1rem; font-weight: 600; }
  .content-tabs { gap: 12px; border-block-end: 1px solid var(--divider-color); }
  .content-tabs button {
    background: transparent; padding-inline: 5px; border-radius: 0;
    border-block-end: 2px solid transparent; color: var(--secondary-text-color);
  }
  .content-tabs button[aria-pressed=true] { border-color: var(--primary-color); color: var(--primary-color); }
  .content-panel { padding-block: 10px; display: grid; gap: 12px; }
  .content-panel > details + details { margin-block-start: 0; }
  .content-group, .content-panel ha-form, .content-panel h3, .content-panel h4 { margin: 0; }
  .content-group-heading { justify-content: space-between; }
  .content-group-heading h3, .content-title, .content-label, .content-path { overflow-wrap: anywhere; min-width: 0; }
  .content-edit-group, .content-link, .content-back, .content-add { background: transparent; }
  .content-edit-group { min-width: 44px; color: var(--secondary-text-color); }
  .content-list { border: 1px solid var(--divider-color); border-radius: 12px; overflow: hidden; min-width: 0; }
  .content-list > button + button { border-block-start: 1px solid var(--divider-color); }
  .content-list > button { border-radius: 0; }
  .content-link { width: 100%; text-align: start; padding: 7px 10px; }
  .content-link .content-label { flex: 1; }
  .content-link small { max-width: 48%; overflow-wrap: anywhere; text-align: end; }
  .content-link small, .content-link ha-icon, .content-path { color: var(--secondary-text-color); }
  .content-link ha-icon { flex: none; }
  .content-back, .content-add { color: var(--primary-color); font-weight: 500; }
  .content-back { justify-self: start; padding-inline: 0 8px; }
  .content-list .content-add { width: 100%; }
  .content-panel > .content-add { justify-content: center; border: 1px dashed var(--divider-color); }
  .content-path { font-size: .85rem; margin-block-end: -8px; }
  .content-panel h4 { margin-block-end: 6px; font-size: .9rem; }
  .content-tools { flex-wrap: wrap; border-block-start: 1px solid var(--divider-color); padding-block-start: 10px; }
`;var ye={content:["Contenu","Content"],section:["Section","Section"],row:["Ligne","Row"],setpoint:["Consigne","Setpoint"],modes:["Modes","Modes"],mode:["Mode","Mode"],headerActions:["Appui sur l’en-tête","Header actions"],format:["Format de la valeur","Value format"],backAppearance:["Retour à l’apparence","Back to appearance"],defaultPrecision:["Décimales par défaut","Default decimal places"],back:["Retour au contenu","Back to content"],inline:["Sur une ligne","Inline"],stacked:["En liste","List"],dial:["Cadran circulaire","Circular dial"],ruler:["Réglette","Ruler"],computed:["Calculé","Computed"],toggle:["Basculer","Toggle"],"more-info":["Plus d’informations","More info"],navigate:["Navigation","Navigate"],"perform-action":["Action personnalisée","Custom action"]},fl={compact:"view-agenda-outline",thermostat:"thermostat",cover:"window-shutter",gauge:"gauge",details:"format-list-bulleted",humidifier:"air-humidifier",square:"square-outline",room:"floor-plan",panel:"view-dashboard-outline",activities:"play-circle-outline",header:"page-layout-header",navigation:"navigation-outline",weather:"weather-partly-cloudy",wind_rose:"compass-outline",flow:"transit-connection-variant",hue:"lightbulb-outline"},gl=["layout",[["stacked",...ye.stacked],["inline",...ye.inline]]],bl=["variant",[["ruler",...ye.ruler],["dial",...ye.dial]]],Si=(e,t,n)=>{let i=[...e];return i[t]=n,i},wn=class{constructor(t){this.host=t,this.route={page:"content"},this.updates=[]}get config(){return this.host._config}get sections(){return this.config.sections??[]}get modes(){return this.config.mode_buttons??[]}structureParts(t){let{page:n}=this.route,i=n==="content"?[["details","gauge"].includes(t)&&this.sections.map(a=>a.items.length),t==="thermostat"&&this.modes.length,this.config.pin!=null,this.config.reactions!=null]:null;return[t,this.host._language,this.route,i]}open(t,n,i){this.route=t,this.draft=this.host._rangeDraft=this.host._gaugeBoundsDraft=void 0,(!i||!this.host._emit(i))&&this.host._render();let a=this.host.shadowRoot;(Array.from(a.querySelectorAll("[data-focus]")).find(o=>o.dataset.focus===n)??a.querySelector('.content-back, .content-tabs [aria-pressed="true"]'))?.focus()}bind(t,n){let i=()=>F(t,n());this.updates.push(i)}refresh(){for(let t of this.updates)t()}build(t,n,i,a){this.updates=[],this.kind=n,this.t=d=>ye[d]?.[this.host._language]??i(d),this.itemTitle=a;let{page:r}=this.route;t.className="content-editor",F(f("style","",t),kr);let o=f("header","content-header",t);o.append(U("mdi:"+fl[n])),F(f("h2","",o),"Signature "+Se[n][this.host._language]);let s=f("div","content-panel",t);if(r==="appearance"||r==="content"){let d=f("div","content-tabs");s.before(d);for(let h of["content","appearance"]){let p=this.host._button(d,this.t(h),()=>this.open({page:h},h));p.dataset.focus=h,p.setAttribute("aria-pressed",String(r===h))}if(r==="appearance")this.appearance(s);else{this.overview(s);let h=["compact","header","panel","thermostat","cover","humidifier"].includes(n)||this.config.pin!=null,p=["header","navigation"].includes(n)||this.config.reactions!=null,m=!["details","navigation","activities"].includes(n);if(m||h||p){let y=f("div","content-list",s);if(m){let x=n==="thermostat"?"headerActions":"actions";this.link(y,this.t(x),{page:x})}h&&this.link(y,this.t("pin"),{page:"pin"}),p&&this.link(y,this.t("reactions"),{page:"reactions"})}}return}let l=this.route.from??"content",c=this.host._button(s,l==="appearance"?this.t("backAppearance"):this.t("back"),()=>this.open({page:l},this.routeKey()));c.className="content-back",c.prepend(U("mdi:arrow-left")),(r==="row"||r==="mode")&&this.bind(f("span","content-path",s),()=>r==="row"?this.sectionName(this.route.section):this.t("modes")),this.bind(f("h3","content-title",s),()=>this.pageTitle()),this.pageForm(s,r)}appearance(t){let n=this.kind==="details"?["name","icon","color","precision","alert_badge"]:["name","icon","color","icon_color","alert_badge"];this.rootForm(t,n,{precision:this.t("defaultPrecision")})}overview(t){this.kind==="details"?this.detailsList(t):this.thermostatList(t)}pageForm(t,n){switch(n){case"section":this.sectionForm(t);break;case"row":this.rowForm(t);break;case"mode":this.modeForm(t);break;case"modes":this.rootForm(t,["mode_entity","mode_state"]);break;case"setpoint":this.rootForm(t,["entity",bl,"climate_controls"],{entity:"Thermostat"});break;case"actions":case"headerActions":this.rootForm(t,["tap_action","hold_action","double_tap_action",...["panel","gauge"].includes(this.kind)?["value_tap_action"]:[]]);break;case"mode_badge":{this.rootForm(t,["automation_entity"]);let i=()=>this.config.mode_badge??{};this.host._form(t,["state","tap_action"],i,a=>{let r={...this.config,mode_badge:a};Object.keys(a).length||delete r.mode_badge,this.host._emit(r)});break}case"pin":case"reactions":this.host._component(t,"signature-"+n+"-editor",n);break}}rootForm(t,n,i){this.host._form(t,n,()=>this.config,a=>this.host._emit(a),i)}routeKey({page:t,section:n,index:i}=this.route){return[t,n,i].filter(a=>a!=null).join("-")}sectionName(t){return this.itemTitle(this.sections[t],this.t("section")+" "+(t+1))}pageTitle(){let{page:t,section:n,index:i}=this.route;return t==="section"?this.sectionName(n):t==="row"?this.itemTitle(this.draft??this.sections[n].items[i]??{},this.t("newReadingRow")):t==="mode"?this.itemTitle(this.draft??this.modes[i]??{},this.t("newMode")):this.t(t)}link(t,n,i,a){let r=f("button","content-link",t);r.dataset.focus=this.routeKey(i),r.onclick=()=>this.open(i);let o=f("span","content-label",r);typeof n=="function"?this.bind(o,n):F(o,n),a&&this.bind(f("small","",r),a),r.append(U("mdi:chevron-right"))}group(t,n,i){let a=f("section","content-group",t),r=f("div","content-group-heading",a);if(this.bind(f("h3","",r),n),!i)return f("div","content-list",a);let o=f("button","content-edit-group",r);return o.dataset.focus=this.routeKey(i),o.append(U("mdi:tune-variant")),this.updates.push(()=>{let s=(this.host._language?"Edit ":"Modifier ")+n();o.title=s,o.setAttribute("aria-label",s)}),o.onclick=()=>this.open(i),f("div","content-list",a)}add(t,n,i,a){let r=this.host._button(t,this.t(n),i);r.prepend(U("mdi:plus")),r.className="content-add",r.dataset.focus=a}detailsList(t){this.sections.forEach((n,i)=>{let a=this.group(t,()=>this.sectionName(i),{page:"section",section:i});n.items.forEach((r,o)=>{this.link(a,()=>this.itemTitle(r,this.t("row")+" "+(o+1)),{page:"row",section:i,index:o},()=>{let s=this.host._hass.states?.[r.entity],l=r.unit??(!r.attribute&&s?.attributes.unit_of_measurement),c=r.precision??(l?this.config.precision??1:void 0);return[l,c==null?"":c+(this.host._language?" dp":" déc."),!l&&c==null?r.entity?r.attribute||this.t("state"):this.actionSummary(r.tap_action):""].filter(Boolean).join(" · ")})}),this.add(a,"addReadingRow",()=>this.open({page:"row",section:i,index:n.items.length}),"add-row-"+i)}),this.add(t,"addReadingSection",()=>this.open({page:"section",section:this.sections.length},void 0,{...this.config,sections:[...this.sections,{items:[]}]}),"add-section")}actionSummary(t){let n=typeof t=="string"?t:t?.action;return!n||n==="none"?"":ye[n]?this.t(n):this.t("actions")}thermostatList(t){let n=f("div","content-list",t);this.link(n,this.t("setpoint"),{page:"setpoint"},()=>this.t(this.config.variant==="dial"?"dial":"ruler")),this.link(n,this.t("mode_badge"),{page:"mode_badge"},()=>this.actionSummary(this.config.mode_badge?.tap_action)||this.itemTitle({entity:this.config.automation_entity},this.config.mode_badge?.state?this.t("computed"):""));let i=this.group(t,()=>this.t("modes"),{page:"modes"});this.modes.forEach((a,r)=>this.link(i,()=>this.itemTitle(a,this.t("mode")+" "+(r+1)),{page:"mode",index:r},()=>a.state)),this.add(i,"addMode",()=>this.open({page:"mode",index:this.modes.length}),"add-mode")}withSection(t){return{...this.config,sections:Si(this.sections,this.route.section,t)}}sectionForm(t){let{section:n}=this.route,i=()=>this.sections[n],a=o=>{o.name||delete o.collapsible,this.host._emit(this.withSection(o))};this.host._form(t,["name",gl],i,a,{name:this.t("sectionName")});let r=f("div","",t);this.host._form(r,["collapsible"],i,a),this.updates.push(()=>{r.hidden=!i().name}),this.controls(t,()=>this.sections,n,o=>({...this.config,sections:o}),"add-section")}rowForm(t){let{section:n,index:i}=this.route,a=()=>this.sections[n],r=()=>this.draft??a().items[i]??{},o=d=>this.withSection({...a(),items:d}),s=d=>{if(!Un(d)){this.draft=d,this.host._render();return}this.draft=void 0,this.host._emit(o(Si(a().items,i,d)))};this.host._form(t,["entity","name"],r,s);let l=f("div","",t);F(f("h4","",l),this.t("format")),this.host._form(l,["attribute","state","color"],r,s);let c=f("div","",l);this.host._form(c,["unit","precision","fixed_precision"],r,s),this.updates.push(()=>{let d=r();l.hidden=!d.entity&&!d.tap_action&&d.state==null&&!d.color&&!d.attribute,c.hidden=d.entity?.startsWith("binary_sensor.")&&!d.attribute&&d.unit==null&&d.precision==null&&!d.fixed_precision}),this.host._form(t,["tap_action"],r,s),this.controls(t,()=>a().items,i,o,"add-row-"+n)}modeForm(t){let{index:n}=this.route,i=()=>this.draft??this.modes[n]??{},a=r=>({...this.config,mode_buttons:r});this.host._form(t,["name","state","tap_action"],i,r=>{if(n===this.modes.length&&!(r.name&&r.state!=null&&r.tap_action)){this.draft=r,this.host._render();return}this.draft=void 0,this.host._emit(a(Si(this.modes,n,r)))},{state:this.t("mode_value")}),this.controls(t,()=>this.modes,n,a,"add-mode")}controls(t,n,i,a,r,o=()=>n().map((s,l)=>l)){let s=f("div","content-tools",t),l=m=>{let y=[...n()],x={...this.route};if(m){let g=o(),v=g[g.indexOf(i)+m];[y[i],y[v]]=[y[v],y[i]],x.page==="section"?x.section=v:x.index=v}else y.splice(i,1);this.open({page:"content"},m?this.routeKey(x):r,a(y))},c=this.host._button(s,this.t("up"),()=>l(-1),{disabled:i===0}),d=this.host._button(s,this.t("down"),()=>l(1)),h=this.host._button(s,this.t("remove"),()=>l(0)),p=this.host._button(s,this.t("cancelReading"),()=>this.open({page:"content"},r));this.updates.push(()=>{let m=n().length;c.hidden=d.hidden=h.hidden=i===m;let y=o();c.disabled=i===y[0],d.disabled=i===y.at(-1),p.hidden=i!==m})}};var Sr={path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],mode:["Mode éclairage","Light mode"],palette:["Palette","Palette"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},Ar=(e,t,n)=>[e,t,n],_n=(...e)=>e.map(t=>Array.isArray(t)?Ar(...t):Ar(t,t,t)),Cr={media_layout:_n(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:_n(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"])};function Ci(e,t){switch(e){case"room":return["room_control_columns"];case"panel":return t.entity?.startsWith("media_player.")?t.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",_n(["classic","Classique","Classic"],["strip","Bandeau","Strip"])],"information"];case"header":return[["variant",_n(["page","Page","Page"],["section","Section","Section"])]];case"hue":return["mode",...t.mode==="scene"?["palette","selection_entity","selection_light"]:t.mode==="light"?["light_reading"]:[]];default:return[]}}var zr=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),Mi=e=>!!(e&&typeof e=="object"&&!Array.isArray(e)),An=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),xl=(e,t)=>Object.hasOwn(e??{},t),zi=e=>e==null||e==="",Li={text:{}},Ni={entity:{}},Fe={boolean:{}},Ei={ui_action:{}},ae=(e,t,n=1)=>({number:{mode:"box",...e==null?{}:{min:e},...t==null?{}:{max:t},step:n}}),kn=(e,t=!1)=>({choices:e,multiple:t}),lt=(e,t,n,i=Li,a={})=>({name:e,fr:t,en:n,selector:i,...a});function ve(e,t,n,i,a){return{id:e,fr:t,en:n,scope:i,fields:a}}var Pe=[],yl=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],Er=[lt("enabled","Afficher cet emplacement","Show this slot",Fe,{kind:"slot_enabled"}),lt("primary_entity","Entité principale","Primary entity",Ni,{key:"primary",kind:"entity_src"}),lt("secondary_entity","Entité secondaire","Secondary entity",Ni,{key:"secondary",kind:"entity_src"})],Mr=[lt("name","Nom","Name"),lt("icon","Icône","Icon",{icon:{}}),lt("color","Couleur","Color"),lt("primary_unit","Unité principale","Primary unit"),lt("primary_precision","Décimales de la valeur principale","Primary decimals",ae(0,6))],Lr=[lt("primary_text","Valeur principale en texte ou modèle","Primary text or template",Li,{key:"primary",kind:"text_src"}),lt("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",Li,{key:"secondary",kind:"text_src"}),lt("invert_flow","Inverser le sens du flux","Reverse flow direction",Fe,{fallback:!1}),lt("animate","Animer les reflets","Animate reflections",Fe,{fallback:!0}),lt("deadband","Seuil minimal d’animation","Animation deadband",ae(0,null,"any")),lt("tap_action","Appui sur le bloc","Slot tap action",Ei),lt("primary_tap_action","Appui sur la valeur principale","Primary tap action",Ei),lt("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",Ei)];function Sn(e){switch(e){case"flow":return[ve("appearance","","",Pe,[lt("height","Hauteur à trois rangées (px)","Three-row height (px)",ae(280,600))]),...yl.map(([t,n],i)=>ve("slot"+(i+1),i+1+" · "+t,i+1+" · "+n,["slots",String(i+1)],[...Er,...Mr,...Lr]))];case"weather":return[ve("main","","",Pe,[lt("presentation","Présentation météo","Forecast display",kn([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),lt("forecast_type","Période","Forecast type",kn([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),lt("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:t=>(t.presentation??"strip")==="strip"})]),ve("appearance","","",Pe,[lt("count","Nombre de prévisions","Number of forecasts",ae(1,12)),lt("precision","Décimales des prévisions","Forecast decimals",ae(0,1)),lt("strip_height","Hauteur du bandeau (px)","Strip height (px)",ae(40,140),{when:t=>(t.presentation??"strip")==="strip"}),lt("show_current","Conditions actuelles","Current conditions",kn([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:t=>(t.presentation??"strip")!=="strip"}),lt("show_details","Afficher le détail sélectionné","Show selected forecast detail",Fe,{fallback:!0,when:t=>(t.presentation??"strip")!=="strip"})])];case"wind_rose":return[ve("main","","",Pe,[lt("speed_entity","Entité de vitesse du vent","Wind speed entity",Ni),lt("hours","Période initiale","Initial period",kn([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24})]),ve("appearance","","",Pe,[lt("show_period_buttons","Afficher les boutons de période","Show period buttons",Fe,{fallback:!0}),lt("max_size","Diamètre maximal (px)","Maximum diameter (px)",ae(120,720))])];default:return[]}}function Nr(e,t){return t.reduce((n,i)=>n?.[i],e)}function Tr(e,t){return Nr(e,t)??{}}function Pr(e,t,n){if(!t.length)return n;let[i,...a]=t,r=Pr(e?.[i],a,n),o=Array.isArray(e)||typeof i=="number"?[...Array.isArray(e)?e:[]]:{...e};return r===void 0&&!Array.isArray(o)?delete o[i]:o[i]=r,o}function vl(e,t,n){let i=e[t.key??t.name];switch(t.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return An(i)?i:void 0;case"text_src":return An(i)?void 0:i;case"numeric_choice":return String(i??t.fallback);default:return i??t.auto??t.fallback}}function Fr(e,t){let n={},i=Tr(e,t.scope);for(let a of t.fields){if(a.when&&!a.when(e))continue;let r=vl(i,a,Nr(e,t.scope)!=null);r!==void 0&&(n[a.name]=r)}return n}function wl(e,t,n){let i=Fr(e,t),a={...Tr(e,t.scope)},r=!1;for(let s of t.fields){if(s.when&&!s.when(e))continue;let l=s.key??s.name,c=n[s.name];if(zr(i[s.name],c)||!xl(n,s.name)&&(s.fallback!==void 0||s.auto||["tri","slot_enabled"].includes(s.kind)))continue;let d=c;s.kind==="tri"?d=c==="yes"?!0:c==="no"?!1:void 0:s.kind==="numeric_choice"?d=zi(c)?void 0:Number(c):s.auto&&c===s.auto&&(d=void 0),s.kind==="entity_src"&&!An(d)&&(d=void 0),!(s.kind==="text_src"&&zi(d)&&An(a[l]))&&(zi(d)?delete a[l]:a[l]=d,r=!0)}if(!r)return e;Mi(a)&&!Object.keys(a).length&&(a=void 0);let o=Pr(e,t.scope,a);return t.scope.length&&Mi(o[t.scope[0]])&&!Object.keys(o[t.scope[0]]).length&&delete o[t.scope[0]],zr(e,o)?e:o}function _l(e,t){let n=e.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,a,r])=>({value:i,label:t==="fr"?a:r}))}}),{name:e.name,label:e[t],selector:n}}var Ti=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._value=t,this.render()}get value(){return this._value}set hass(t){this._hass=t,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let t=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=At(this._value);if(this.layout!==n||this.language!==t){this.layout=n,this.language=t,this.groups=[];let i=document.createElement("style");i.textContent=Zt,this.shadowRoot.replaceChildren(i);let a=this.getAttribute("section")??"main",r=Sn(n).find(o=>o.id===a);if(r&&n==="flow"&&a!=="appearance"){let o=document.createElement("section");this.shadowRoot.append(o),this.groups.push({sec:{...r,fields:Er},parent:o});for(let[s,l]of[[["Apparence","Appearance"],Mr],[["Flux et actions","Flow and actions"],Lr]]){let c=document.createElement("details"),d=document.createElement("summary");d.textContent=s[t==="fr"?0:1],c.append(d),this.shadowRoot.append(c),this.groups.push({sec:{...r,fields:l},parent:c})}}else r&&this.groups.push({sec:r,parent:this.shadowRoot})}for(let i of this.groups)this.refreshSection(i)}refreshSection(t){let{sec:n,parent:i}=t;if(!t.form){let l=document.createElement("ha-form");l.computeLabel=c=>c.label,l.addEventListener("value-changed",c=>{if(c.target!==l||(c.stopPropagation(),!Mi(c.detail?.value)))return;let d=wl(this._value,n,c.detail.value);d!==this._value&&(this._value=d,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:d},bubbles:!0,composed:!0})))}),i.append(l),t.form=l}let a=t.form,r=n.fields.filter(l=>!l.when||l.when(this._value)),o=r.map(l=>l.name).join("|");o!==t.schemaKey&&(a.schema=r.map(l=>_l(l,this.language)),t.schemaKey=o);let s=Fr(this._value,n);a.hass=this._hass,Yt(a,s)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",Ti);var jr=["weather","wind_rose","flow"],kl=["compact","square","header","room","panel","navigation","activities"],Al={gaugeSource:["Mesure et échelle","Reading and scale"],valueFormat:["Valeurs et libellés","Values and labels"],colors:["Couleurs et icône","Colors and icon"],buttonLayout:["Disposition des commandes","Control layout"],reading:["Mesure","Reading"],slots:["Emplacements","Slots"],emptySlot:["Inactif","Inactive"]},Sl={cover:["Volet","Cover"],humidifier:["Humidificateur","Humidifier"],weather:["Entité météo","Weather entity"],wind_rose:["Entité de direction du vent","Wind direction entity"]},Pi={range:["entity","min","max","step","unit","label","end_value","color"],fill:["enabled","reference_entity","max"],icon_actions:["label","tap_action","hold_action","double_tap_action"]},Ir=new Set(["show_icon","icon_color","icon_opacity","icon_opacity_unavailable","color","icon_rgb","icon_rgb_outline","color_background","border_color","metric_icon"]),Cn=e=>typeof e=="string"?{entity:e}:e??{},zn=class extends wn{build(t,n,i,a){super.build(t,n,r=>Al[r]?.[this.host._language]??i(r),a)}get listKey(){return["navigation","activities"].includes(this.kind)?"items":"sub_buttons"}get items(){return this.config[this.listKey]??[]}indices(){return this.items.map((t,n)=>n).filter(t=>this.kind!=="room"||!Ot(this.items[t]))}get item(){return this.draft??Cn(this.items[this.route.index])}itemLabels(){return this.kind==="activities"?["items","addItem","newItem"]:this.kind==="navigation"?["links","addLink","newLink"]:["sub_buttons","addSub","newSub"]}structure(t){let n=this.structureParts(t);if(["thermostat","details"].includes(t))return JSON.stringify(n);let i=this.config,{page:a,index:r}=this.route,o=a==="content",s=t==="room"&&(o||a==="measurements")?(i.sub_buttons??[]).map(Ot):null,l=a==="item"?this.draft??Cn((i.items??i.sub_buttons)?.[r]):{};return JSON.stringify([...n,o&&(i.items??i.sub_buttons)?.length,o&&t==="gauge"&&i.information?.length,s,i.mode,i.media_layout,i.entity?.startsWith("media_player."),t==="header"&&!!i.entity,i.variant==="strip",!!(i.image||i.illustration),/\{[{%#]/.test(i.icon),/\{[{%#]/.test(l.icon),a==="item"&&t==="navigation"&&!!l.tap_action&&l.tap_action.action!=="navigate"])}overview(t){let n=this.kind,i=this.config;if(["details","thermostat"].includes(n)){super.overview(t);return}let a=[];if(!["activities","navigation","flow","gauge"].includes(n)&&(n!=="header"||i.entity)&&a.push("entity"),n==="header"&&a.push("name"),n==="cover"&&a.push(["variant",[["ruler","Réglette","Ruler"],["illustrated","Volet illustré","Illustrated cover"]]]),n==="humidifier"&&a.push("light_entity"),n==="compact"&&a.push("compact_mode","controls"),n==="square"&&a.push("square_mode"),n!=="room"&&a.push(...Ci(n,i)),a.length&&this.rootForm(t,a,{entity:Sl[n]?.[this.host._language]}),(n==="weather"||n==="wind_rose")&&this.dataForm(t,"main"),n==="flow"){let r=this.group(t,()=>this.t("slots"));for(let o of Sn(n).filter(s=>s.scope.length)){let s=o[this.host._language?"en":"fr"],l=()=>this.config.slots?.[o.scope[1]];this.link(r,()=>this.itemTitle({name:l()?.name},s),{page:"slot",index:Number(o.scope[1])},()=>!l()||l().enabled===!1?this.t("emptySlot"):l().name?s:l().primary)}}if(n==="gauge"){let r=f("div","content-list",t);this.link(r,this.t("gaugeSource"),{page:"gaugeSource"},()=>i.entity),this.link(r,this.t("badge"),{page:"badge"},()=>i.badge?.entity);let o=this.group(t,()=>this.t("gaugeReadings")),s=i.information??[];s.forEach((l,c)=>this.link(o,()=>this.itemTitle(l,this.t("reading")+" "+(c+1)),{page:"reading",index:c})),s.length<3&&this.add(o,"addReading",()=>this.open({page:"reading",index:s.length}),"add-reading"),this.detailsList(t)}if(n==="room"||n==="cover"||n==="compact"){let r=f("div","content-list",t),o=n==="room"?["measurements"]:n==="cover"?["mode_badge"]:["buttonLayout",...Object.keys(Pi)];for(let s of o)this.link(r,this.t(s),{page:s})}if(kl.includes(n)||n==="hue"&&i.mode==="animation"){let[r,o,s]=this.itemLabels(),l=this.group(t,()=>this.t(r));for(let c of this.indices()){let d=()=>Cn(this.items[c]);this.link(l,()=>this.itemTitle(d(),this.t(s)),{page:"item",index:c},()=>this.kind==="navigation"&&d().tap_action?.action==="navigate"?d().tap_action.navigation_path:this.actionSummary(d().tap_action))}this.add(l,o,()=>this.open({page:"item",index:this.items.length}),"add-item")}}appearance(t){let n=this.kind,i=this.config;if(["details","thermostat"].includes(n)){super.appearance(t);return}let a=_r(n,i),r=[];n!=="header"&&r.push("name"),!jr.includes(n)&&!["activities","navigation"].includes(n)&&!(n==="hue"&&i.mode==="scene")&&r.push("icon"),["cover","gauge"].includes(n)&&r.push("subtitle"),n==="activities"&&r.push("hide_empty"),n==="room"&&r.push(...Ci(n,i)),n==="square"&&r.push("auto_height"),n==="compact"&&r.push("value_style"),n==="gauge"&&r.push("color"),r.push("alert_badge");let o=a.filter(s=>s!=="color_thresholds");if(o.length<=8)this.rootForm(t,[...r,...o]);else{this.rootForm(t,r);for(let[s,l]of[["colors",o.filter(c=>Ir.has(c))],["valueFormat",o.filter(c=>!Ir.has(c))]])l.length&&this.rootForm(this.host._details(t,this.t(s),s),l)}if(a.includes("color_thresholds")){let s=f("div","content-list",t);this.link(s,this.t("color_thresholds"),{page:"color_thresholds",from:"appearance"})}jr.includes(n)&&this.dataForm(t,"appearance")}dataForm(t,n){this.host._component(t,"signature-data-editor").setAttribute("section",n)}pageTitle(){let{page:t,index:n}=this.route;if(t==="item")return this.itemTitle(this.item,this.t(this.itemLabels()[2]));if(t==="reading")return this.itemTitle(this.draft??this.config.information?.[n]??{},this.t("newReading"));if(t==="slot"){let i=Sn("flow").find(a=>a.id==="slot"+n);return this.itemTitle({name:this.config.slots?.[n]?.name},i[this.host._language?"en":"fr"])}return super.pageTitle()}pageForm(t,n){let i=()=>this.config,a=r=>this.host._emit(r);if(Object.hasOwn(Pi,n)){this.host._nested(t,n,i,a,Pi[n]);return}switch(n){case"slot":this.dataForm(t,"slot"+this.route.index);break;case"measurements":this.measurementsForm(t);break;case"item":this.itemForm(t);break;case"reading":this.readingForm(t);break;case"gaugeSource":this.rootForm(t,["entity","attribute","unit","precision","label"]),this.host._gaugeBounds(t,i,a);break;case"badge":this.host._nested(t,"badge",i,a,["entity","name","color","tap_action"]);break;case"buttonLayout":this.rootForm(t,["commands_only","presence_indicators","control_layout","sub_button_layout","sub_button_columns","sub_buttons_position","flat_button_padding"]);break;case"color_thresholds":this.host._thresholds(t,i,a);break;default:super.pageForm(t,n)}}measurementsForm(t){for(let n of["temperature_entity","humidity_entity"]){let i=f("section","content-group",t);this.rootForm(i,[n]),this.items.forEach((a,r)=>{if(Ot(a)!==n)return;let o=()=>Cn(this.items[r]);this.items.filter(s=>Ot(s)===n).length>1&&F(f("h4","",i),this.itemTitle(a,this.t(n)+" "+(r+1))),this.host._form(i,["show_state","icon","tap_action","hold_action","double_tap_action"],o,s=>{let l=[...this.items];l[r]=s,this.host._emit({...this.config,sub_buttons:l})})})}}itemForm(t){let{index:n}=this.route,i=a=>({...this.config,[this.listKey]:a});this.host._itemFields(t,this.kind,()=>this.item,a=>{if(this.kind==="activities"&&!a.entity){this.draft=a,this.host._render();return}this.draft=void 0;let r=[...this.items];r[n]=a,this.host._emit(i(r))}),this.controls(t,()=>this.items,n,i,"add-item",()=>this.indices())}readingForm(t){let{index:n}=this.route,i=()=>this.config.information??[],a=()=>this.draft??i()[n]??{},r=o=>({...this.config,information:o});this.host._form(t,["entity","name","attribute","unit","precision","fixed_precision","tap_action"],a,o=>{if(!/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(o.entity??"")){this.draft=o,this.host._render();return}this.draft=void 0;let s=[...i()];s[n]=o,this.host._emit(r(s))}),this.controls(t,i,n,r,"add-reading")}};function we(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(a/2**(8*o))&255);let r=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let g=0;g<16;g++){let v=o+g*4;s[g]=i[v]<<24|i[v+1]<<16|i[v+2]<<8|i[v+3]}for(let g=16;g<64;g++){let v=s[g-15],k=s[g-2],z=r(v,7)^r(v,18)^v>>>3,M=r(k,17)^r(k,19)^k>>>10;s[g]=s[g-16]+z+s[g-7]+M>>>0}let[l,c,d,h,p,m,y,x]=n;for(let g=0;g<64;g++){let v=r(p,6)^r(p,11)^r(p,25),k=p&m^~p&y,z=x+v+k+t[g]+s[g]>>>0,M=r(l,2)^r(l,13)^r(l,22),S=l&c^l&d^c&d,A=M+S>>>0;x=y,y=m,m=p,p=h+z>>>0,h=d,d=c,c=l,l=z+A>>>0}[l,c,d,h,p,m,y,x].forEach((g,v)=>{n[v]=n[v]+g>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var Cl={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function zl(e,t){let n={...e&&typeof e=="object"?e:{},...t};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=we(String(n.code))),delete n.code,delete n.new_code,n}function Rr(e,t){let n=new Map(e.map(i=>[i.value,i]));for(let i of t)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var Br=e=>Array.isArray(e)?e.map(String):[],Fi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._input&&this._value?.code_hash!==t?.code_hash&&(this._input.value=""),this._value=t,this._render()}set cardConfig(t){this._cardConfig=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let t=document.createElement("ha-form");t.computeLabel=c=>c.label,t.addEventListener("value-changed",c=>{if(c.stopPropagation(),c.target!==t)return;let d={},h=xe(t);for(let p of t.schema){let m=p.name,y=c.detail.value[m]??(p.selector.select?.multiple?[]:h[m]);JSON.stringify(y)!==JSON.stringify(h[m])&&(d[m]=y)}Object.keys(d).length&&this._emit(d)}),this._form=t;let n=document.createElement("label"),i=document.createElement("span"),a=document.createElement("input");a.type="password",a.autocomplete="new-password",a.inputMode="numeric",a.addEventListener("input",()=>this._updateCode()),n.append(i,a);let r=document.createElement("button");r.type="button",r.addEventListener("click",()=>{if(!/^[0-9]+$/.test(a.value))return;let c=we(a.value);a.value="",this._emit({code_hash:c})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,r,o);let l=document.createElement("style");l.textContent=Zt+`
      div { display: flex; flex-wrap: wrap; align-items: end; gap: 8px; }
      div[hidden] { display: none; }
      label { display: grid; flex: 1 1 140px; min-width: 0; gap: 4px; }
      input {
        box-sizing: border-box;
        width: 100%;
        min-height: 44px;
        padding: 4px 12px;
        border: 1px solid var(--divider-color);
        border-radius: 9px;
        color: var(--primary-text-color);
        background: var(--secondary-background-color);
        font: inherit;
      }
      span[role=status] { flex-basis: 100%; color: var(--secondary-text-color); font-size: .875em; }
    `,this.shadowRoot.append(l,t,s),Object.assign(this,{_controls:s,_input:a,_inputLabel:i,_save:r,_status:o})}_emit(t){this._value=zl(this._value,t),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let t=this._hass,n=t.user?.id;if(this._connection===t.connection&&this._user===n&&this._admin===t.user?.is_admin||(this._connection=t.connection,this._user=n,this._admin=t.user?.is_admin,this._users=[],!this._admin||!t.callWS))return;let i=t.connection;t.callWS({type:"config/auth/list"}).then(a=>{this._connection!==i||this._user!==n||!this._admin||(this._users=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{})}_updateCode(){let t=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=t?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:t?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let t=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",a=this._words=Cl[i],r=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:a.enabled,selector:{boolean:{}}}],s={enabled:r};if(r){this._loadUsers();let c=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:a.scope,selector:{select:{options:[{value:"card",label:a.card},{value:"sub_buttons",label:a.buttons}]}}}),s.scope=c,c==="sub_buttons"){let p=this._cardConfig||{},m=p.type==="custom:signature-thermostat"?p.mode_buttons:p.sub_buttons??p.items,x=(Array.isArray(m)?m:[...m?.main||[],...m?.bottom||[]]).flatMap(g=>g?.buttons??g?.group??[g]).map((g,v)=>{let k=typeof g=="string"?g:g?.entity,z=g?.name||this._hass.states?.[k]?.attributes?.friendly_name||k||a.button;return{value:String(v+1),label:v+1+" · "+z}});s.sub_buttons=Br(n.sub_buttons),o.push({name:"sub_buttons",label:a.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:Rr(x,s.sub_buttons)}}})}let d=this._hass.user,h=this._users?.length?this._users:d?.id?[{value:d.id,label:d.name||d.id}]:[];s.users=Br(n.users),o.push({name:"users",label:a.users,selector:{select:{multiple:!0,custom_value:!0,options:Rr(h,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,t.schema=o),Yt(t,s),t.hass=this._hass,this._controls.hidden=!r,r||(this._input.value=""),this._inputLabel.textContent=a.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",Fi);var El={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},Ri=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function zt(e,t,n){return{name:e,label:t,selector:n}}var Dr=e=>({select:{options:e}}),qr={ui_action:{default_action:"none"}},ji=e=>({number:{min:e,max:86400,mode:"box",unit_of_measurement:"s"}});function $r(e,t,n){let i=new Map(t.map(a=>[a.value,a]));for(let a of Array.isArray(n)?n:[])i.has(a)||i.set(a,{value:a,label:a});return zt("users",e.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function Ml(e,t,n){let i=[zt("enabled",t.rule_enabled,{boolean:{}}),zt("name",t.name,{text:{}}),$r(t,n,e.users),zt("trigger",t.trigger,Dr(["template","event","idle"].map(a=>({value:a,label:t[a]}))))];return e.trigger==="template"&&i.push(zt("template",t.template,{template:{}}),zt("on_change",t.on_change,{boolean:{}}),zt("fire_on_load",t.fire_on_load,{boolean:{}})),e.trigger==="event"&&i.push(zt("event_type",t.event_type,{text:{}}),zt("event_data",t.event_data,{object:{}})),e.trigger==="idle"&&i.push(zt("seconds",t.seconds,ji(1))),i.push(zt("action",t.action,qr),zt("delay",t.delay,ji(0)),zt("return_after",t.return_after,ji(0))),e.trigger==="template"&&i.push(zt("return_on_false",t.return_on_false,{boolean:{}})),(Number(e.return_after)>0||e.return_on_false||e.return_action||e.return_mode==="action")&&(i.push(zt("return_mode",t.return_mode,Dr([{value:"previous",label:t.previous},{value:"action",label:t.custom}]))),Hr(e)==="action"&&i.push(zt("return_action",t.return_action,qr))),i}function Hr(e){return e.return_mode==="previous"?"previous":e.return_mode==="action"||e.return_action?"action":"previous"}function Or(e,t,n,i){Ri(e.schema,n)||(e.schema=n);let a={};for(let{name:r}of n)i[r]!==void 0&&(a[r]=i[r]);Yt(e,a),e.hass=t}function Wr(e){let t=document.createElement("ha-form");return t.computeLabel=n=>n.label,t.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==t||!n.detail?.value)return;let i={},a=xe(t);for(let{name:r}of t.schema){let o=n.detail.value[r];Ri(o,a[r])||(i[r]=o)}Object.keys(i).length&&e(i)}),t}function Vr(e,t){let n={...e};for(let[i,a]of Object.entries(t))a===void 0||a===""||a===null?delete n[i]:n[i]=a;return n}var Ii=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(t){this._value=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}_emit(t){Ri(this._value,t)||(this._value=t,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(t){this._emit({...this._value,rules:t})}_build(){let t=document.createElement("style");t.textContent=Zt,this._global=Wr(n=>this._emit(Vr(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(t,this._global,this._list,this._add)}_createRow(){let t=document.createElement("details"),n=document.createElement("summary"),i={row:t,summary:n};i.form=Wr(r=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=Vr(o[s],r),this._updateRules(o))});let a=document.createElement("div");a.className="tools";for(let r of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let c=l+(r==="up"?-1:1);r==="remove"?s.splice(l,1):c>=0&&c<s.length&&([s[l],s[c]]=[s[c],s[l]]),this._updateRules(s),r!=="remove"&&(i.row.open=!1,this._rows[c].row.open=!0,this._rows[c].summary.focus())}),a.append(o),i[r]=o}t.append(n,i.form,a),this._list.append(t),this._rows.push(i)}_loadAccounts(){let{user:t,connection:n,callWS:i}=this._hass;this._identity===t?.id&&this._admin===t?.is_admin&&this._connection===n||(Object.assign(this,{_identity:t?.id,_admin:t?.is_admin,_connection:n}),this._accounts=t?.id?[{value:t.id,label:t.name||t.id}]:[],!(!t?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(a=>{this._identity!==t.id||this._connection!==n||!this._admin||(this._accounts=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let t=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=El[t],i=!!this._value&&this._value.enabled!==!1,a=[zt("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),a.push($r(n,this._accounts,this._value.users))),Or(this._global,this._hass,a,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let r=this._rules();for(;this._rows.length<r.length;)this._createRow();for(;this._rows.length>r.length;)this._rows.pop().row.remove();r.forEach((o,s)=>{let l=o||{},c=this._rows[s];c.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let d of["up","down","remove"])c[d].textContent=n[d];c.up.disabled=s===0,c.down.disabled=s===r.length-1,Or(c.form,this._hass,Ml(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:Hr(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",Ii);var Kt=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),Qt=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),qi=e=>typeof e=="string"&&/\{[{%#]/.test(e);function Ll(e,t,n){return typeof e.name=="string"&&e.name.trim()&&!qi(e.name)?e.name:t.states?.[e.entity]?.attributes.friendly_name||e.entity||n}var Ln=e=>typeof e=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(e),Gr=["off","idle","standby","unknown","unavailable"],Nl=[{condition:"state",state_not:Gr}];function Yr(e){return e?.length?Kt(e,Nl)?"active":Kt(e,[{condition:"state",state:"on"}])?"on":Kt(e,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function Xr(e){return e.illustration!==void 0?"illustration":"image"}function Nn(e,t){switch(t){case"alert_badge":return e.alert_manager!==!1&&e.alert_manager?.show_badge!==!1;case"image_url":{let n=e[Xr(e)];return Qt(n)?n.image:n}case"secondary_text":return Qt(e.secondary)?e.secondary.text:Ln(e.secondary)?void 0:e.secondary;case"secondary_entity":return Ln(e.secondary)?e.secondary:e.secondary?.entity;case"destination_mode":return e.tap_action&&e.tap_action.action!=="navigate"?"action":"navigate";case"path":return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0;case"temperature_entity":case"humidity_entity":return sr(e,t);case"show_state":return e.show_state??(Ot(e)?!0:void 0);case"variant":{let n=At(e);return n==="thermostat"?e.variant==="dial"?"dial":"ruler":n==="cover"?e.variant==="illustrated"?"illustrated":"ruler":n==="panel"?e.variant==="strip"?"strip":"classic":e.variant??(n==="header"?"page":"classic")}case"layout":return e.layout??"stacked";case"media_layout":return e.media_layout??"classic";case"mode":return e.mode??"light";case"precision":return e.precision??(["gauge","details"].includes(At(e))?1:void 0);case"min":case"max":return e[t]??(At(e)==="gauge"?{min:0,max:100}[t]:void 0);case"threshold_background":return e.background!==!1;case"threshold_mode":return e.enabled===!1?"off":e.transition??"smooth";case"header_buttons":case"title_size":return e[t]??"standard";case"control_layout":case"sub_button_layout":return e[t]??"inline";case"art_align":case"light_reading":return e[t]??"default";case"visibility_preset":return Yr(e.visibility);case"square_mode":return e.controls==="measure"?"measure":"default";case"controls":return e.controls===!1?"none":e.controls??"auto";case"type":case"compact_mode":return e[t]??"default";case"value_style":return e[t]??"text";case"control":return e[t]??"auto";default:return e[t]}}function St(e,t,n){n==null||n===""?delete e[t]:e[t]=n}function Tl(e,t,n){if(Kt(Nn(e,t),n))return e;let i={...e};switch(t){case"alert_badge":{n===!0&&e.alert_manager===!1?delete i.alert_manager:i.alert_manager={...Qt(e.alert_manager)?e.alert_manager:{},show_badge:n};break}case"image_url":{let a=Xr(e);Qt(e[a])?(i[a]={...e[a]},St(i[a],"image",n)):St(i,a,n);break}case"destination_mode":n==="action"?i.tap_action={action:"more-info"}:delete i.tap_action;break;case"path":n?i.tap_action={...e.tap_action,action:"navigate",navigation_path:n}:delete i.tap_action;break;case"secondary_entity":case"secondary_text":{if(!Qt(e.secondary)&&t==="secondary_text"&&!Ln(e.secondary))St(i,"secondary",n);else{let a=Qt(e.secondary)?{...e.secondary}:{};Ln(e.secondary)?a.entity=e.secondary:e.secondary!=null&&!Qt(e.secondary)&&(a.text=e.secondary),St(a,t.slice(10),n),Object.keys(a).length?i.secondary=a:delete i.secondary}break}case"temperature_entity":case"humidity_entity":{let a=e.sub_buttons??[],r=a.findIndex(s=>Ot(s)===t),o=r<0?{css_class:t==="temperature_entity"?"room-temperature":"room-humidity"}:{...a[r]};St(o,"entity",n),i.sub_buttons=[...a],r>=0?i.sub_buttons[r]=o:n&&i.sub_buttons.push(o);break}case"threshold_mode":St(i,"enabled",n==="off"?!1:void 0),n!=="off"&&St(i,"transition",n==="hard"?"hard":void 0);break;case"threshold_background":St(i,"background",n===!1?!1:void 0);break;case"layout":St(i,t,n==="stacked"?void 0:n);break;case"title_size":St(i,t,n==="large"?n:void 0);break;case"controls":St(i,t,n==="auto"?void 0:n==="none"?!1:n);break;case"square_mode":St(i,"controls",n==="measure"?"measure":void 0);break;case"visibility_preset":n==="always"?delete i.visibility:n==="active"?i.visibility=[{condition:"state",state_not:[...Gr]}]:(n==="on"||n==="playing")&&(i.visibility=[{condition:"state",state:n}]);break;default:St(i,t,n)}return i}function Kr(e){let t=e?.color_thresholds;if(t?.enabled!==!0&&t?.transition!=="smooth")return e;let n={...t};return n.enabled===!0&&delete n.enabled,n.transition==="smooth"&&delete n.transition,{...e,color_thresholds:n}}function Pl(e){let t={...Kr(e)};for(let i of["sub_buttons","information"]){let a=t[i];if(!Array.isArray(a))continue;let r=a.map(Kr);r.some((o,s)=>o!==a[s])&&(t[i]=r)}let n=At(e);return n==="hue"&&e.mode==="scene"&&delete t.color,n==="square"&&e.show_icon===!1&&[e.illustration,e.image].some(a=>Qt(a)||typeof a=="string"&&a.length>0&&!qi(a))&&delete t.show_icon,t}var re={...Sr,formatValue:["Format de la valeur","Value format"],indicators:["Indicateurs et retour visuel","Indicators and feedback"],badge:["Pastille d’état","Status badge"],gaugeReadings:["Mesures sous la jauge","Readings below the gauge"],readingSections:["Sections","Sections"],readingRows:["Lignes","Rows"],sectionName:["Titre de la section (facultatif)","Section title (optional)"],addReading:["Ajouter une mesure","Add a reading"],addReadingRow:["Ajouter une ligne","Add a row"],addReadingSection:["Ajouter une section","Add a section"],newReading:["Nouvelle mesure","New reading"],newReadingRow:["Nouvelle ligne","New row"],readingSection:["Section","Section"],cancelReading:["Annuler l’ajout","Cancel adding"],gaugeBoundsError:["Le minimum doit être inférieur au maximum.","The minimum must be lower than the maximum."],destination_mode:["Comportement du bouton","Button behavior"],presentation:["Présentation","Presentation"],entity:["Entité","Entity"],automation_entity:["Entité du mode automatique","Automatic mode entity"],name:["Nom","Name"],icon:["Icône","Icon"],variant:["Variante","Variant"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Bouton dans la tuile","Inline button"],activity_visibility:["Visibilité","Visibility"],attribute:["Attribut (facultatif)","Attribute (optional)"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],advanced:["Options avancées","Advanced options"],measurements:["Mesures","Measurements"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"],mode_buttons:["Boutons de mode","Mode buttons"],addMode:["Ajouter un mode","Add mode"],newMode:["Nouveau mode","New mode"],mode_value:["État correspondant à ce mode","State matching this mode"],mode_badge:["Badge Auto / Manuel","Auto / Manual badge"],state:["État","State"]},Zr={...Cr,destination_mode:[["navigate","Ouvrir une destination","Open a destination"],["action","Exécuter une action","Perform an action"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["humidity","Consigne d’humidité","Target humidity"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"],["metrics","Mesures","Measurements"]],value_style:[["text","Texte","Text"],["button","Bouton","Button"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function En(e,t,n){let i=wr[e],a=n??Zr[e]??i?.options,r;return a?r={select:{mode:"dropdown",options:a.map(([o,s,l])=>({value:o,label:t?l:s}))}}:i?.selector?r=i.selector:e==="text"?r={text:{multiline:!0}}:e==="path"?r={navigation:{}}:e==="entity"||e.endsWith("_entity")?r={entity:{}}:e==="room_control_columns"?r={number:{mode:"box",min:1,max:6,step:1}}:["information","palette"].includes(e)?r={object:{}}:e==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(e)?r={boolean:{}}:e.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:e,label:re[e]?.[t]??(t?i?.en:i?.fr)??e,selector:r}}var Ur=["tap_action","hold_action","double_tap_action"],Fl=new Set(["show_background","hover","value_background","enabled"]);function Jr(e,t){let n=Nn(e,t);if(n!==void 0)return n;let i=At(e);return t==="show_name"?i?!0:!!e.name:t==="show_icon"?i==="square"?!(e.illustration||e.image):void 0:t==="show_state"&&["compact","square","panel"].includes(i)||Fl.has(t)?!0:void 0}var Mn;function jl(){return customElements.get("ha-form")?Promise.resolve():(Mn||(Mn=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{Mn=void 0})),Mn)}var Bi;function Il(){return customElements.get("ha-card-conditions-editor")?Promise.resolve():(Bi??=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"conditional",conditions:[],card:{type:"markdown",content:""}})).constructor.getConfigElement(),!customElements.get("ha-card-conditions-editor"))throw new Error("Conditions editor unavailable")})().finally(()=>{Bi=void 0}),Bi)}var Di=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[]}setConfig(t){Kt(this._config,t)||(this._contentEditor&&(this._structure=void 0),this._contentEditor=void 0,this._rangeDraft=this._gaugeBoundsDraft=void 0),this._config=t,this._render()}set hass(t){let n=(t?.language||t?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=t,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{this._contentEditor?.refresh();for(let{form:i}of this._forms)i.hass=t;this._custom?.forEach(({element:i})=>{i.hass=t}),this._conditionEditors?.forEach(({editor:i})=>{i.hass=t})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,jl().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let t=document.createElement("p");t.setAttribute("role","alert"),t.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(t),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(t){return Kt(this._config,t)||(t=Pl(t),Kt(this._config,t))?!1:(this._config=t,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0})),!0)}_details(t,n,i,a){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let o=document.createElement("summary");if(a){let s=document.createElement("ha-icon");s.icon=a,s.setAttribute("aria-hidden","true"),o.append(s)}return o.append(n),r.append(o),t.append(r),r}_form(t,n,i,a,r={}){let o=document.createElement("ha-form");o.hass=this._hass,o.schema=n.map(c=>Array.isArray(c)?En(c[0],this._language,c[1]):En(c,this._language));let s=i(),l=Ae[At(s)];for(let c of o.schema)c.name==="entity"&&l&&(c.selector={entity:{filter:[{domain:l}]}}),c.selector.icon&&qi(s[c.name])&&(c.selector={text:{multiline:!0}});o.computeLabel=c=>r[c.name]??c.label,o.addEventListener("value-changed",c=>{if(c.stopPropagation(),!o.isConnected||c.target!==o||!c.detail?.value)return;let d=i(),h=d;for(let{name:p}of o.schema){let m=Jr(d,p),y=c.detail.value[p];y===void 0&&(m===void 0||!Object.hasOwn(xe(o),p))||m==null&&(y===""||y===!1)||Kt(m,y)||(h=Tl(h,p,y))}h!==d&&a(h)}),this._forms.push({form:o,read:i}),t.append(o)}_nested(t,n,i,a,r){let o=()=>i()[n]||{},s=l=>{let c={...i()};St(c,n,Object.keys(l).length?l:void 0),a(c)};if(n==="range"){let l=()=>this._rangeDraft??o();this._form(t,r,l,c=>{let d=!!c.entity;try{qe({...i(),range:c})}catch{d=!1}d?(this._rangeDraft=void 0,s(c)):(this._rangeDraft=c,this._render())}),this._button(t,re.remove[this._language],()=>{this._rangeDraft=void 0,s({}),this._render()})}else this._form(t,r,o,s);return{get:o,update:s}}_thresholds(t,n,i){let{get:a,update:r}=this._nested(t,"color_thresholds",n,i,["threshold_mode","entity","threshold_background"]),o=()=>Array.isArray(a().values)?a().values:[],s=l=>{this._structure=void 0,r({...a(),values:l})};for(let l of o().keys()){let c=document.createElement("section");t.append(c),this._form(c,["value","color"],()=>o()[l],d=>r({...a(),values:o().map((h,p)=>p===l?d:h)})),this._button(c,re.remove[this._language],()=>s(o().filter((d,h)=>h!==l)),{icon:"mdi:delete-outline"})}this._button(t,this._language?"Add threshold":"Ajouter un seuil",()=>{s([...o(),{}])})}_button(t,n,i,{icon:a,disabled:r}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!r,o.title=n,a){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=a,o.append(s)}else o.textContent=n;return o.addEventListener("click",i),t.append(o),o}_visibility(t,n,i,a,r=!1){let o=this._details(t,re.activity_visibility[this._language],n+"visibility");if(r){let c=document.createElement("div");o.append(c),this._form(c,["visibility_preset"],i,a),this._contentEditor.updates.push(()=>{c.hidden=Yr(i().visibility)==="custom"})}let s=!1,l=async()=>{if(!o.open||s)return;s=!0;try{await Il()}catch{if(o.isConnected){let d=document.createElement("p");d.textContent=this._language?"The conditions editor is unavailable.":"L’éditeur de conditions est indisponible.",o.append(d)}return}if(!o.isConnected)return;let c=document.createElement("ha-card-conditions-editor");c.addEventListener("value-changed",d=>{if(d.target!==c||!Array.isArray(d.detail?.value))return;d.stopPropagation();let h={...i()},p=h.visibility,m=[...d.detail.value];for(let[y,x]of(Array.isArray(p)?p:[p]).entries())x?.condition==="template"&&m.splice(y,0,x);St(h,"visibility",m.length?m:void 0),a(h)}),o.append(c),this._conditionEditors.push({editor:c,read:i}),this._refreshConditions()};o.addEventListener("toggle",l),l()}_refreshConditions(){for(let{editor:t,read:n}of this._conditionEditors??[]){t.hass=this._hass;let i=n().visibility??n().conditions,a=(Array.isArray(i)?i:i?[i]:[]).filter(r=>r?.condition!=="template");Kt(t.conditions,a)||(t.conditions=structuredClone(a))}}_itemFields(t,n,i,a){let r=i(),o=n==="navigation",s=n==="activities",l=m=>re[m][this._language],c="item-",d={compact:[["switch","Interrupteur","Switch"],["mode_badge","Badge de mode","Mode badge"],["select","Liste","Select"]],square:[["switch","Interrupteur","Switch"],["badge","Badge","Badge"]],header:[["metric","Mesure","Reading"],["select","Liste","Select"]],room:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]],panel:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]]},h=o?["name","destination_mode",...Nn(r,"destination_mode")==="navigate"?["path"]:[],"entity"]:s?["entity","name","control"]:["entity","name",["type",[Zr.type[0],...d[n]||[]]],"show_state"];this._form(t,h,i,a);let p=this._details(t,l("appearance"),c+"appearance");if((o||s)&&this._form(p,s?["icon","image_url","secondary_text"]:["icon"],i,a),s&&this._visibility(t,c,i,a,!0),!o&&!s){this._form(p,["icon","show_name","show_icon","show_background","color","icon_color","background",...["compact","header"].includes(n)?["opacity"]:[],...n==="compact"?["group_name","image_url","width","subtitle","border_color"]:[],...n==="panel"?["active","disabled"]:[]],i,a),this._form(this._details(t,l("formatValue"),c+"format"),["attribute","precision","fixed_precision","numeric_only"],i,a),n==="header"&&this._form(this._details(t,l("indicators"),c+"indicators"),["badge_start","badge_end","badge_start_color","badge_end_color","feedback_entity","feedback_seconds","feedback_color"],i,a);let m=this._details(t,En("color_thresholds",this._language).label,c+"thresholds");this._thresholds(m,i,a),this._visibility(t,c,i,a)}this._form(this._details(t,l("actions"),c+"actions"),o&&Nn(r,"destination_mode")==="navigate"?Ur.slice(1):Ur,i,a)}_gaugeBounds(t,n,i){let a=document.createElement("div"),r=()=>({...n(),...this._gaugeBoundsDraft});this._form(a,["min","max"],r,o=>{let{min:s=0,max:l=100}=o;if(!Number.isFinite(s)||!Number.isFinite(l)||l<=s||!Number.isFinite(l-s))this._gaugeBoundsDraft={min:o.min,max:o.max},this._render();else{this._gaugeBoundsDraft=void 0;let c={...n()};St(c,"min",o.min),St(c,"max",o.max),i(c)}}),this._gaugeBoundsError=document.createElement("p"),this._gaugeBoundsError.setAttribute("role","alert"),this._gaugeBoundsError.className="reading-error",this._gaugeBoundsError.textContent=re.gaugeBoundsError[this._language],a.append(this._gaugeBoundsError),t.append(a)}_component(t,n,i){let a=document.createElement(n);return a.addEventListener("value-changed",r=>{if(r.target!==a)return;if(r.stopPropagation(),!i){this._emit(r.detail.value);return}let o={...this._config};St(o,i,r.detail.value),this._emit(o)}),this._custom.push({element:a,option:i}),t.append(a),a}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let t=this._config,n=At(t);if(!n)return;this._contentEditor??=new zn(this);let i=this._contentEditor,a=this._editorBody(i.structure(n));a&&i.build(a,n,r=>re[r]?.[this._language]??En(r,this._language).label,(r,o)=>Ll(r,this._hass,o)),this._refreshForms(),this._refreshConditions(),this._gaugeBoundsError&&(this._gaugeBoundsError.hidden=!this._gaugeBoundsDraft),i.refresh()}_editorBody(t){if(this._structure===t)return;this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(a=>a.dataset.key)),this._structure=t,this._forms=[],this._custom=[],this._conditionEditors=[],this._gaugeBoundsError=void 0;let n=document.createElement("style");n.textContent=Zt;let i=document.createElement("div");return this.shadowRoot.replaceChildren(n,i),i}_refreshForms(){for(let{form:t,read:n}of this._forms){let i={},a=n();for(let{name:r}of t.schema){let o=Jr(a,r);o!==void 0&&(i[r]=o)}Yt(t,i)}this._refreshCustom()}_refreshCustom(){this._custom?.forEach(({element:t,option:n})=>{t.hass=this._hass,n&&(t.cardConfig=this._config),t.value=n?this._config[n]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",Di);var Qr=`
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
${ce}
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

`;var Tn=new WeakMap,Oi=new WeakMap,to={action:"none"},eo={action:"more-info"};function Rl(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function Bl(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function Dl(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[o,s]of e.entries()){let l=Bl(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return o;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=o)}return r}function Vi(e){return((At(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?eo:to)}))}function ql(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function Wi(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=t.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,a+o+12-l)}let r=Oi.get(t);if(!r&&i){let o=f("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:o,bars:new Map},Oi.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),Oi.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function no(e){if(!e.visible)return;let t=Dl(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function Ol(e){let t=()=>no(e),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,t);let{panel:i,page:a}=ql(e.root.host);e.page=a;let r=()=>{if(i){let o=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",o.left+"px"),e.card.style.setProperty("--panel-width",o.width+"px")}Wi(e)};e.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,t);a&&window.removeEventListener("resize",r),e.floating=!1,Wi(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function Wl(e,t,n){let i=f("style");i.textContent=Qr;let a=t==="navigation",r=f("ha-card",a?"structure-nav":"structure-header"),o=f(a?"nav":"div",a?"":n,r),s={root:e,card:r,frame:o,rows:[],rules:new Map,layout:t,variant:n};if(!a){let l=f(n==="section"?"h2":"h1","heading",o);s.heading=f("button","",l),s.headingArt=f("span","glyph",s.heading),s.headingText=f("span","label",s.heading),s.headingAlert=f("span","status",s.heading)}return s.group=f("div","group",o),a&&(s.empty=f("span","empty",o)),e.replaceChildren(i,r),Tn.set(e,s),a&&Ol(s),s}function Vl(e){let t=f("button","item",e.group),n=f("span","glyph",t),i=f("span","caption",t),a=f("span","status",t);return{control:t,art:n,caption:i,badge:a}}function $l(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=Ut(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function io(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,o=i.show_icon!==!1&&!!(r||n);e.hidden=!o,o&&((e._icon!==r||e._entity!==n||!e.firstChild)&&(e._icon=r,e._entity=n,e.replaceChildren(r?U(r):Rt(t,n,{}))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=a))}function ao(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&ut(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function Hl(e,t,n,i,a){let{hass:r,root:o,config:s}=e,l=n.entity,c=r.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";$l(e,t,d),t.item=n,t.control.dataset.pinIndex=String(a+1);let h=t.selector?.el||t.control;h.dataset.classes=n.css_class||"",n.feedback_color?h.style.setProperty("--feedback-color",H(n.feedback_color)):h.style.removeProperty("--feedback-color");for(let g of["start","end"]){let v=n["badge_"+g];v!==void 0&&String(v).trim()?h.setAttribute("data-badge-"+g,String(v).trim()):h.removeAttribute("data-badge-"+g),h.style.setProperty("--badge-"+g,H(n["badge_"+g+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let g=Date.parse(r.states?.[n.feedback_entity]?.state),v=g+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let k=Number.isFinite(g)&&g<=Date.now()&&v>0;h.toggleAttribute("data-feedback",k),k&&(t.feedbackTimer=setTimeout(()=>h.removeAttribute("data-feedback"),v))}else h.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let p=n.name??c?.attributes?.friendly_name??"",m=n.show_state||n.attribute||d?Jt(r,l,n):"",y=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?p:"",m].filter(Boolean).join(" · ");F(t.caption,y),t.caption.hidden=!y;let x=[p||(i?n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",x),t.control.title=x,io(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),d&&t.selector.update(r,l,x),!i){Ft(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let g=n.color_thresholds?t.art.style.color:H(n.background||n.color,"");h.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:g?`color-mix(in srgb, ${g} 16%, var(--surface))`:"",h.style.opacity=n.opacity==null?"":String(Rl(n.opacity,1,0,1))}d||(Q(t.control,r,o.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),ao(t.badge,r,Ce(s.alert_manager,n.alert_manager),l)}function Kl(e,t){if(e.connection!==e.hass.connection){for(let r of e.rules.values())r.release();e.rules.clear(),e.connection=e.hass.connection}let n=new Map;function i(r,o){if(!r||r.enabled===!1)return;if(!oe(r)){if(Array.isArray(r.conditions))for(let d of r.conditions)i(d,o);return}let s=se(r,o),l=JSON.stringify(s);if(n.set(r,l),e.rules.has(l)||!e.connection?.subscribeMessage)return;let c={active:!0,release(){this.active=!1,this.stop?.()}};e.rules.set(l,c),Promise.resolve(e.connection.subscribeMessage(d=>{!c.active||d.result===c.result||(c.result=d.result,queueMicrotask(()=>{c.active&&e.root.host.isConnected&&ro(e)}))},{type:"subscribe_condition",condition:s})).then(d=>{c.active?c.stop=d:d()}).catch(()=>{})}for(let r of t)if(Array.isArray(r.visibility))for(let o of r.visibility)i(o,r.entity);let a=new Set(n.values());for(let[r,o]of e.rules)a.has(r)||(o.release(),e.rules.delete(r));return n}function ro(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=Vi(n),e.itemsConfig=n);let r=e.items,o=Kl(e,r),s=[];for(r.forEach((l,c)=>{let d=e.rows[c]??(e.rows[c]=Vl(e)),h=Pt(t,l.visibility,l.entity,p=>e.rules.get(o.get(p))?.result);h&&Hl(e,d,l,a,c),(d.selector?.el||d.control).hidden=!h,h&&s.push({...l,index:c})});e.rows.length>r.length;){let l=e.rows.pop();clearTimeout(l.feedbackTimer),(l.selector?.el||l.control).remove()}if(e.group.hidden=!s.length,e.visible=s,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",l),i.hidden=!s.length&&!l,e.empty.hidden=!!s.length,!s.length&&l&&F(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let c=!l&&!i.hidden;e.floating!==c&&(e.floating=c,Wi(e)),no(e)}else{let l=n.entity,c=n.name??t.states?.[l]?.attributes?.friendly_name??l??"";F(e.headingText,String(c)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(c)),io(e.headingArt,t,l,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.icon_opacity_unavailable!=null)&&Ft(e.headingArt,{...n,show_background:!1},t,l);let d=n.tap_action??(l?eo:to);e.heading.disabled=d.action==="none"&&!n.hold_action&&!n.double_tap_action,Q(e.heading,t,e.root.host,l,{...n,tap_action:d}),ao(e.headingAlert,t,n.alert_manager,l)}}function oo(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=Tn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(Pn(e),r=Wl(e,i,a)),r.config=t,r.hass=n,ro(r)}var so=(e,t,n)=>oo(e,t,n,"header"),lo=(e,t,n)=>oo(e,t,n,"navigation");function Pn(e){let t=Tn.get(e);if(t){Tn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect();for(let n of t.rules.values())n.release()}}function V(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function ct(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function B(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&V(i,"class",t),i}function Fn(e,t){let n=B("style");n.textContent=t;let i=B("ha-card");return e.replaceChildren(n,i),i}function jn(e,t,n){let i=new Set(mt(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let a=[...i],r=ut(t,n,a);r?(e.badge||(e.badge=B("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),_t(e.host,t,n,a)}var je=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en",Ul={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function In(e,t){let n=e.locale?.number_format,i=n==="system"?void 0:Ul[n]??je(e);return new Intl.NumberFormat(i,{...t,useGrouping:n!=="none"})}var co=`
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
`;var Rn=new WeakMap,$i=e=>e&&!["unknown","unavailable"].includes(e.state);function Jl(e,t,n,i,a,r=a(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=o:a(c.date)>=r)).sort((c,d)=>c.date-d.date).slice(0,n),l=s.flatMap(c=>[O(c.temperature),O(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function Gl(e){let t=Fn(e,co),n=B("div","sw-canvas"),i=B("div","sw-clock"),a=B("time"),r=B("span");i.append(a,r),i.hidden=!0;let o=B("div","sw-current"),s=B("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=B("div"),c=B("div","sw-name"),d=B("div","sw-condition");l.append(c,d);let h=B("button","sw-current-temperature");h.type="button";let p=B("span"),m=B("span","sw-current-unit");h.append(p,m),o.append(s,l,h);let y=B("div","sw-current-metrics"),x=B("div","sw-toolbar"),g=B("div","sw-tabs");V(g,"role","group"),x.appendChild(g);let v=B("div","sw-forecast"),k=B("div","sw-status");V(k,"role","status");let z=B("div","sw-message"),M=B("ha-icon"),S=B("span");V(z,"role","status"),V(M,"aria-hidden","true"),z.append(M,S),z.hidden=!0;let A=B("div","sw-detail");V(A,"aria-live","polite");let E=B("span","sw-detail-title");A.appendChild(E),n.append(i,o,y,x,v,k,z,A),t.appendChild(n);let u={host:t,canvas:n,current:o,currentIcon:s,name:c,condition:d,temperature:h,temperatureValue:p,temperatureUnit:m,metrics:y,toolbar:x,tabs:g,forecast:v,status:k,detail:A,detailTitle:E,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};u.moreInfo=(T,w)=>{T.stopPropagation(),w&&ft(u.hass,e.host,w,{action:"more-info"},T.currentTarget)},h.addEventListener("click",T=>u.moreInfo(T,u.temperatureEntity)),u.stopSubscription=()=>{let T=u.subscription;T&&(T.active=!1,T.unsubscribe&&Promise.resolve(T.unsubscribe()).catch(()=>{}),u.subscription=null)},u.dispose=()=>{u.disposed=!0,u.stopSubscription(),u.connection?.removeEventListener?.("ready",u.retryForecast),clearTimeout(u.clockTimer),document.removeEventListener("visibilitychange",u.visibility),t.remove()},u.scheduleClock=()=>{if(clearTimeout(u.clockTimer),u.disposed||document.hidden)return;let T=u.layout==="strip"?6e4:36e5;u.clockTimer=setTimeout(()=>{u.render(!0),u.scheduleClock()},T-Date.now()%T+20)},u.visibility=()=>{document.hidden||u.render(!0),u.scheduleClock()},document.addEventListener("visibilitychange",u.visibility),u.retryForecast=()=>{u.phase!=="error"||u.disposed||(u.subscriptionKey=null,u.subscribe(),u.render())},u.subscribe=()=>{u.phase==="error"&&u.weather!==u.failedWeather&&(u.subscriptionKey=null);let T=[u.connection,u.entity,u.period,!!$i(u.weather),u.types.includes(u.period)];if(u.subscriptionKey&&T.every((C,L)=>C===u.subscriptionKey[L]))return;if(u.stopSubscription(),u.subscriptionKey=T,u.phase=$i(u.weather)?u.types.includes(u.period)?"loading":"unsupported":"unavailable",u.phase==="unavailable"?u.forecasts={}:u.phase==="unsupported"&&delete u.forecasts[u.period],u.phase!=="loading"||!u.connection?.subscribeMessage){u.phase==="loading"&&(u.phase="unavailable");return}let w=u.subscription={active:!0};u.connection.subscribeMessage(C=>{!w.active||u.disposed||(u.forecasts[u.period]=Array.isArray(C.forecast)?C.forecast:[],u.recordInputs=null,u.phase="ready",u.render(!0))},{type:"weather/subscribe_forecast",forecast_type:u.period,entity_id:u.entity}).then(C=>{w.active?w.unsubscribe=C:Promise.resolve(C()).catch(()=>{})}).catch(()=>{!w.active||u.disposed||(u.forecasts[u.period]=[],u.failedWeather=u.weather,u.phase="error",u.render(!0))})},u.readCurrent=T=>{let w=u.weather,C=$i(w)?T==="condition"?w.state:w.attributes?.[T]:null,L={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[T],N=w?.attributes?.[L]??(T==="humidity"?"%":"");return{value:T==="condition"?C:O(C),unit:N,entity:u.entity}},u.format=(T,w=0)=>{if(T===null)return"—";w=Math.floor(Math.max(0,Math.min(2,O(w)??0)));let C="number|"+w;return u.formatters.has(C)||u.formatters.set(C,In(u.hass,{minimumFractionDigits:w,maximumFractionDigits:w})),u.formatters.get(C).format(Object.is(T,-0)?0:T)},u.date=(T,w)=>{let C="date|"+w;return u.formatters.has(C)||u.formatters.set(C,new Intl.DateTimeFormat(w==="key"?"en-CA":u.language,{timeZone:u.timeZone,...w==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:w==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(u.hass.locale?.time_format)?{hourCycle:u.hass.locale.time_format==="12"?"h12":"h23"}:{}}:w==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:w==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),u.formatters.get(C).format(T)},u.conditionName=T=>T?u.hass.localize?.("component.weather.entity_component._.state."+T)||u.labels.conditions[T]||T:u.labels.unavailable;let P={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};u.icon=(T,w)=>{V(T,"icon","mdi:"+(P[w]||"weather-cloudy")),T.style.color=["sunny","partlycloudy","clear-night"].includes(w)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(w)?"var(--sw-rain)":"var(--sw-cloud)"};let b={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return u.render=(T=!1)=>{if(u.disposed)return;let w=new Date,C=u.layout==="strip"&&u.options.message_entity?u.hass.states[u.options.message_entity]?.state?.trim():"",L=C&&C!=="unknown"&&C!=="unavailable"?C:"",N=[L,u.optionsKey,u.weather,u.language,u.numberFormat,u.timeZone,u.hass.locale?.time_format,u.hass.config?.unit_system?.temperature,u.forecasts[u.period],u.period,u.phase,u.selected,Math.floor(w.getTime()/36e5)];if(!T&&u.inputs&&N.length===u.inputs.length&&N.every((j,W)=>j===u.inputs[W]))return;if(u.inputs=N,n.classList.toggle("message-slot",u.layout==="strip"&&!!u.options.message_entity),z.hidden=!L,ct(S,L),L){z.title=L;let W=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(L)?"mdi:cake-variant-outline":"mdi:message-text-outline";M.icon!==W&&(M.icon=W)}i.hidden=u.layout!=="strip",i.hidden||(ct(a,u.date(w,"hour")),a.dateTime=w.toISOString(),ct(r,u.date(w,"shortdate")));let I=u.layout!=="strip"&&(u.options.show_current??u.layout==="summary");if(u.current.hidden=!I,n.style.height=u.layout==="strip"&&Number.isFinite(u.options.strip_height)?u.options.strip_height+"px":"",V(n,"data-layout",u.layout),V(n,"aria-label",u.options.name||u.configName||u.labels.weather),I){let j=u.readCurrent("temperature"),W=u.readCurrent("condition");ct(u.name,u.options.name||u.configName||u.weather?.attributes?.friendly_name||u.labels.weather),ct(u.condition,u.conditionName(W.value)),u.icon(u.currentIcon,W.value),ct(u.temperatureValue,u.format(j.value,1)),ct(u.temperatureUnit,j.value===null?"":j.unit),u.temperatureEntity=j.entity,V(u.temperature,"aria-label",u.labels.temperature+" · "+u.temperatureValue.textContent+" "+u.temperatureUnit.textContent)}let J=new Set(["humidity","wind_speed"]),X=[...J].join("|");Object.entries(u.metricNodes).forEach(([j,W])=>{W.el.hidden=!I||!J.has(j)});for(let j of J){let W=u.metricNodes[j];if(!W){let at=B("button","sw-metric");at.type="button";let Z=B("ha-icon");V(Z,"icon","mdi:"+b[j]),V(Z,"aria-hidden","true");let nt=B("span");at.append(Z,nt),u.metrics.appendChild(at),W=u.metricNodes[j]={el:at,value:nt},at.addEventListener("click",dt=>u.moreInfo(dt,W.entity))}let $=u.readCurrent(j);W.el.hidden=!I||$.value===null,W.entity=$.entity,ct(W.value,typeof $.value=="string"?$.value:u.format($.value,0)+($.value===null||!$.unit?"":" "+$.unit)),V(W.el,"aria-label",u.labels[j]+" · "+W.value.textContent),V(W.el,"title",u.labels[j]),u.metricOrder!==X&&u.metrics.appendChild(W.el)}u.metricOrder=X,u.metrics.hidden=!I||!Object.values(u.metricNodes).some(j=>!j.el.hidden);for(let[j,W]of Object.entries(u.tabNodes))W.hidden=u.layout!=="summary"||!u.types.includes(j);for(let j of u.types){if(!u.tabNodes[j]){let $=B("button","sw-tab");$.type="button",u.tabs.appendChild($),u.tabNodes[j]=$,$.addEventListener("click",at=>{at.stopPropagation(),u.period!==j&&(u.period=j,u.selected=0,u.selectedDate=null,u.subscribe(),u.render(!0))})}let W=u.tabNodes[j];ct(W,u.labels[j]),V(W,"aria-pressed",u.period===j),W.hidden=u.layout!=="summary"}u.tabs.hidden=u.layout!=="summary"||u.types.length<2,u.toolbar.hidden=u.tabs.hidden,V(u.tabs,"aria-label",u.labels.forecast);let q=u.weather?.attributes?.temperature_unit||u.hass.config?.unit_system?.temperature||"",D=u.date(w,"key"),tt=L?Math.min(u.count,2):u.count,ht=[u.forecasts[u.period],u.period,u.timeZone,tt,Math.floor(w.getTime()/36e5),["loading","ready"].includes(u.phase)];if(!u.recordInputs||ht.some((j,W)=>j!==u.recordInputs[W])){let j=ht[5]?u.forecasts[u.period]||[]:[];u.recordCache=Jl(j,u.period,tt,w,W=>u.date(W,"key"),D),u.recordInputs=ht}let{records:et,minimum:K,maximum:ot}=u.recordCache;if(u.selectedDate){let j=et.findIndex(W=>W.datetime===u.selectedDate);u.selected=j<0?0:j}u.selected=Math.min(u.selected,Math.max(0,et.length-1)),u.selectedDate=et[u.selected]?.datetime||null,u.records=et;let it=ot-K;if(et.forEach((j,W)=>{let $=u.entries[W];if(!$){let bt=B("button","sw-entry");bt.type="button";let yt=B("span","sw-entry-label"),_=B("ha-icon","sw-entry-icon");V(_,"aria-hidden","true");let R=B("span","sw-high"),Y=B("span","sw-low"),G=B("span","sw-range"),pt=B("span","sw-range-fill"),vt=B("span","sw-range-point");V(G,"aria-hidden","true"),G.append(pt,vt),bt.append(yt,_,R,Y,G),u.forecast.appendChild(bt),$=u.entries[W]={el:bt,label:yt,icon:_,high:R,low:Y,range:G,fill:pt,point:vt},bt.addEventListener("click",Et=>{Et.stopPropagation(),u.selected=W,u.selectedDate=u.records[W]?.datetime,u.render(!0),u.layout==="strip"&&u.moreInfo(Et,u.entity)})}let at=O(j.temperature),Z=O(j.templow),nt=u.date(j.date,"key")===D?u.labels.today:u.date(j.date,"day"),dt=u.period==="hourly"?u.date(j.date,"hour"):nt+(u.period==="twice_daily"?`
`+(j.is_daytime===!1?u.labels.night:u.labels.day):"");ct($.label,dt),u.icon($.icon,j.condition),ct($.high,u.format(at,u.precision)+(at===null?"":"°")),ct($.low,u.period==="hourly"?"":u.format(Z,u.precision)+(Z===null?"":"°")),$.low.hidden=u.period==="hourly"&&u.layout!=="ranges",$.el.hidden=!1;let st=at!==null&&Z!==null&&at!==Z;$.fill.hidden=!st,$.point.hidden=st||at===null,$.fill.style.left=(Math.min(at??0,Z??0)-K)/it*100+"%",$.fill.style.width=Math.abs((at??0)-(Z??0))/it*100+"%",$.point.style.left=((at??0)-K)/it*100+"%",V($.el,"aria-pressed",W===u.selected),V($.el,"aria-label",u.date(j.date,"full")+(u.period==="hourly"?" "+u.date(j.date,"hour"):u.period==="twice_daily"?" "+(j.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(j.condition)+" · "+u.labels.maximum+" "+$.high.textContent+(u.period==="hourly"?"":" · "+u.labels.minimum+" "+$.low.textContent)+" "+q)}),u.entries.slice(et.length).forEach(j=>{j.el.hidden=!0}),u.forecast.hidden=!et.length,u.status.hidden=!!et.length,ct(u.status,u.labels[u.phase]||u.labels.empty),u.detail.hidden=u.layout==="strip"||u.options.show_details===!1||!et.length,et.length){let j=et[u.selected];ct(u.detailTitle,(u.period==="hourly"?u.date(j.date,"hour"):u.date(j.date,"full"))+(u.period==="twice_daily"?" · "+(j.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(j.condition));let W={precipitation_probability:{icon:"water-outline",unit:"%",name:u.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:u.weather?.attributes?.precipitation_unit||"",name:u.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:u.weather?.attributes?.wind_speed_unit||"",name:u.labels.wind_speed}};for(let[$,at]of Object.entries(W)){let Z=u.detailNodes[$];if(!Z){let dt=B("span","sw-detail-metric"),st=B("ha-icon"),bt=B("span");V(st,"icon","mdi:"+at.icon),V(st,"aria-hidden","true"),dt.append(st,bt),A.appendChild(dt),Z=u.detailNodes[$]={el:dt,value:bt}}let nt=O(j[$]);Z.el.hidden=nt===null,ct(Z.value,u.format(nt,at.precision)+(nt===null||!at.unit?"":" "+at.unit)),V(Z.el,"aria-label",at.name+" · "+Z.value.textContent),V(Z.el,"title",at.name)}}},u}function uo(e){Rn.get(e)?.dispose(),Rn.delete(e)}function po(e,t,n){let i=Rn.get(e),a=!i;i||(i=Gl(e),Rn.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,O(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,O(i.options.precision)??0)));let o=je(n),s=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[o,s,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=o,i.numberFormat=s,i.timeZone=l;let d=o.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let h=i.options.entity||t.entity,p=n.connection;(i.entity!==h||i.connection!==p)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=h,i.connection=p,i.period=null,p?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[h];let m=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,y])=>m&y).map(([y])=>y),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),jn(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var mo=`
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

`;var Bn=new WeakMap;function Yl(e,t){let n=O(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function ho(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=O(a.lu??a.lc),o=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function Xl(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:o=null,calmThreshold:s=0}){let l=ho(e?.[i],A=>Yl(A,r)),c=a?ho(e?.[a],O):[],d=Array(16).fill(0),h=Array.from({length:16},()=>Array(4).fill(0)),p=Array(16).fill(0),m=Array(16).fill(null),y=0,x=0,g=t,v=null,k=null,z=0,M=0;for(;g<n;){for(;y<l.length&&l[y].time<=g;)v=l[y++].value;for(;x<c.length&&c[x].time<=g;)k=c[x++].value;let A=Math.min(n,l[y]?.time??n,c[x]?.time??n),E=A-g;if(!a||k!==null&&k>=0){if(a&&k<=s)z+=E;else if(v!==null){let u=Math.round(v/22.5)%16;if(d[u]+=E,M+=E,a&&E>0&&(p[u]+=k*E,m[u]=Math.max(m[u]??k,k),o!==null)){let P=k*o;h[u][P<5?0:P<10?1:P<20?2:3]+=E}}}g=A}let S=M?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:h,speedTotals:p,speedMaxima:m,wind:M,calm:z,covered:M+z,dominant:S,start:t,end:n}}function Zl(e){let t=Fn(e,mo),n=B("div","swr-card"),i=B("div","swr-toolbar"),a=B("div","swr-tabs");V(a,"role","group"),i.append(a);let r=B("div","swr-chart"),o=B("svg","swr-svg",!0);V(o,"viewBox","0 0 320 320"),V(o,"role","group");for(let w of[39,79,118]){let C=B("circle","swr-grid",!0);V(C,"cx",160),V(C,"cy",160),V(C,"r",w),o.append(C)}let s=B("path","swr-grid",!0);V(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(w,C)=>{let L=B("path","swr-band swr-band-"+C,!0);return V(L,"aria-hidden",!0),o.append(L),L})),c=Array.from({length:16},()=>{let w=B("path","swr-sector",!0);return V(w,"role","button"),o.append(w),w}),d=[[160,22],[298,160],[160,298],[22,160]].map(([w,C])=>{let L=B("text","swr-cardinal",!0);return V(L,"x",w),V(L,"y",C),o.append(L),L}),h=B("div","swr-tooltip");V(h,"role","status"),h.hidden=!0,r.append(o,h);let p=B("div","swr-legend");V(p,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((w,C)=>{let L=B("div","swr-legend-item"),N=B("span","swr-swatch swr-band-"+C),I=B("span");return V(N,"aria-hidden",!0),ct(I,w),L.append(N,I),p.append(L),I}),y=B("div","swr-legend-unit");ct(y,"km/h"),p.append(y);let x=B("div","swr-status");V(x,"role","status");let g=B("div","swr-footer"),v=B("div"),k=B("div","swr-frequency"),z=B("div","swr-calm"),M=B("div","swr-label"),S=B("div","swr-value");v.append(M,S);let A=B("div","swr-label"),E=B("div","swr-value");k.append(A,E);let u=B("div","swr-label"),P=B("div","swr-value");z.append(u,P),g.append(v,k,z),n.append(i,r,p,x,g),t.append(n);let b={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:o,sectors:c,bands:l,cardinals:d,tooltip:h,legend:p,legendLabels:m,status:x,footer:g,dominantLabel:M,dominantValue:S,frequencyLabel:A,frequencyValue:E,calm:z,calmLabel:u,calmValue:P,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};b.clearTimer=()=>{clearTimeout(b.timer),b.timer=null},b.active=()=>!b.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let T=b.active();return b.resize=new ResizeObserver(()=>{let w=b.active();T!==w&&(T=w,w?b.load():b.clearTimer())}),b.resize.observe(t),b.schedule=()=>{if(b.clearTimer(),b.active()&&b.directionEntity&&typeof b.hass.callWS=="function"){let w=b.cache.get(b.period),C=b.retryAt||(w?.loadedAt||Date.now())+b.refresh*1e3,L=b.inFlight?b.refresh*1e3:Math.max(1e3,C-Date.now());b.timer=setTimeout(()=>{b.active()&&b.load()},L)}},b.dispose=()=>{b.disposed=!0,b.generation++,b.clearTimer(),b.cache.clear(),b.resize.disconnect(),b.connection?.removeEventListener?.("ready",b.retryHistory),document.removeEventListener("visibilitychange",b.visibility),t.remove()},b.retryHistory=()=>{b.phase!=="error"||b.disposed||(b.retryAt=0,b.load())},b.visibility=()=>{document.hidden?b.clearTimer():b.active()&&b.load()},document.addEventListener("visibilitychange",b.visibility),n.addEventListener("click",w=>{w.stopPropagation()}),r.addEventListener("click",w=>{c.includes(w.target)||(b.selected=null,b.hovered=null,b.render())}),c.forEach((w,C)=>{let L=()=>{b.hovered=null,b.selected=b.selected===C?null:C,b.render()};w.addEventListener("pointerenter",N=>{N.pointerType!=="touch"&&(b.hovered=C,b.render())}),w.addEventListener("pointerleave",()=>{b.hovered=null,b.render()}),w.addEventListener("click",N=>{N.stopPropagation(),L()}),w.addEventListener("keydown",N=>{N.key==="Enter"||N.key===" "?(N.preventDefault(),N.stopPropagation(),L()):N.key==="Escape"&&(b.selected=null,b.hovered=null,b.render())})}),b.load=async()=>{if(b.clearTimer(),!b.active())return;if(!b.directionEntity||typeof b.hass.callWS!="function"){b.phase="configuration",b.render();return}let w=b.period,C=b.cache.get(w);if(C&&Date.now()-C.loadedAt<b.refresh*1e3){b.phase="ready",b.render(),b.schedule();return}if(b.retryAt>Date.now()){b.render(),b.schedule();return}if(b.inFlight){b.schedule();return}let L=++b.generation,N=Date.now(),I=N-w*36e5;b.inFlight=!0,b.phase=C?"ready":"loading",b.render();try{let J=await b.hass.callWS({type:"history/history_during_period",start_time:new Date(I).toISOString(),end_time:new Date(N).toISOString(),entity_ids:[...new Set([b.directionEntity,b.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(b.disposed||L!==b.generation)return;b.cache.set(w,{data:Xl(J,I,N,b),loadedAt:Date.now()}),b.retryAt=0,b.phase="ready"}catch{if(b.disposed||L!==b.generation)return;b.phase="error",b.retryAt=Date.now()+b.refresh*1e3}finally{!b.disposed&&L===b.generation&&(b.inFlight=!1,b.render(),b.schedule())}},b.format=w=>b.number.format(w),b.duration=(w,C=!1)=>{let L=Math.round(w/6e4);return L<60?b.format(L)+" min":b.format(Math.floor(L/60))+" h"+(L%60?" "+(C?b.format(L%60).padStart(2,b.format(0)):b.format(L%60)+" min"):"")},b.sectorPath=(w,C,L=6)=>{let N=(X,q)=>{let D=(q-90)*Math.PI/180;return[160+X*Math.cos(D),160+X*Math.sin(D)].map(tt=>tt.toFixed(2)).join(" ")},I=w*22.5-9.5,J=w*22.5+9.5;return"M "+N(L,I)+" L "+N(C,I)+" A "+C.toFixed(2)+" "+C.toFixed(2)+" 0 0 1 "+N(C,J)+" L "+N(L,J)+" A "+L.toFixed(2)+" "+L.toFixed(2)+" 0 0 0 "+N(L,I)+" Z"},b.render=()=>{if(b.disposed)return;let w=[b.phase,b.period,b.cache.get(b.period)?.loadedAt,b.selected,b.hovered,b.formatKey,b.inFlight,b.showPeriodButtons].join("|");if(b.renderKey===w)return;b.renderKey=w,i.hidden=!b.showPeriodButtons,ct(M,b.labels.dominant),ct(A,b.labels.frequency),ct(u,b.labels.calmShort),z.hidden=!b.speedEntity,V(g,"data-has-calm",!!b.speedEntity),V(a,"aria-label",b.labels.period),V(o,"aria-label",b.labels.rose),[1,24,168].forEach((X,q)=>{let D=b.tabNodes[q];D||(D=B("button","swr-tab"),D.type="button",a.append(D),b.tabNodes[q]=D,D.addEventListener("click",tt=>{tt.stopPropagation(),b.period!==X&&(b.period=X,b.selected=null,b.hovered=null,b.generation++,b.inFlight=!1,b.retryAt=0,b.load())})),ct(D,b.labels.tabs[q]),V(D,"aria-pressed",b.period===X)}),d.forEach((X,q)=>ct(X,b.labels.cardinals[q]));let C=b.cache.get(b.period),L=C?.data,N=b.phase==="ready"&&L?.wind>0;r.hidden=!N,x.hidden=N,h.hidden=!0;let I=N&&b.speedEntity&&b.speedFactor!==null;if(p.hidden=!I,V(o,"data-speed-bands",!!I),V(p,"aria-label",b.labels.speedBands),V(n,"aria-busy",!!b.inFlight),ct(x,b.phase==="ready"?L?.calm>0?b.labels.calm:b.labels.empty:b.labels[b.phase]||b.labels.loading),ct(S,N?b.labels.directions[L.dominant]:b.phase==="ready"&&L?.calm>0?b.labels.calmShort:"—"),ct(E,N?b.format(L.bins[L.dominant]/L.wind*100)+" %":"—"),ct(P,b.speedEntity&&b.phase==="ready"&&L?.covered>0?b.duration(L.calm,!0):"—"),V(g,"title",L&&b.phase==="ready"?b.labels.coverage+" "+b.duration(L.covered)+" / "+b.duration(L.end-L.start)+(b.speedEntity?" · "+b.labels.calmShort+" "+(L.covered>0?b.duration(L.calm):"—"):""):""),V(g,"aria-description",g.getAttribute("title")),!N)return;let J=b.formatKey+"|"+b.speedUnit+"|"+!!I;if(b.chartData!==L||b.chartKey!==J){b.chartData=L,b.chartKey=J;let X=Math.max(...L.bins);b.sectorDetails=c.map((q,D)=>{let tt=L.bins[D],ht=tt/L.wind*100,et=b.labels.directions[D]+" · "+b.format(ht)+" %",K=b.speedEntity&&tt?`
`+b.labels.mean+" : "+b.format(L.speedTotals[D]/tt)+(b.speedUnit?" "+b.speedUnit:"")+`
`+b.labels.maximum+" : "+b.format(L.speedMaxima[D])+(b.speedUnit?" "+b.speedUnit:""):"",ot=et+" · "+b.duration(tt)+K,it=0,j=W=>Math.sqrt(36+13888*W/X);return l[D].forEach((W,$)=>{let at=I?L.speedBins[D][$]:0;V(W,"d",at?b.sectorPath(D,j(it+at),j(it)):""),it+=at}),V(q,"d",tt?b.sectorPath(D,Math.sqrt(36+13888*tt/X)):""),V(q,"tabindex",tt?0:-1),V(q,"aria-hidden",!tt),V(q,"aria-label",ot),K?et+`
`+b.labels.duration+" : "+b.duration(tt)+K:ot})}c.forEach((X,q)=>{V(X,"aria-pressed",b.selected===q),(b.hovered??b.selected)===q&&L.bins[q]&&(ct(h,b.sectorDetails[q]),h.hidden=!1)})},b}function fo(e){Bn.get(e)?.dispose(),Bn.delete(e)}function go(e,t,n){let i=Bn.get(e);i||(i=Zl(e),Bn.set(e,i)),i.hass=n;let a=t,r=t.entity,o=a.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,d=a.show_period_buttons!==!1,h=[r,o,s].join("|"),p=i.connection!==n.connection;p&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==h||p)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=h,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let m=je(n),y=m.toLowerCase().startsWith("fr"),x=n.locale?.number_format,g=m+"|"+x;i.formatKey!==g&&(i.number=In(n,{maximumFractionDigits:1}),i.formatKey=g),(!i.labels||i.french!==y)&&(i.french=y,i.labels=y?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let v=h+"|"+c;i.active()?i.loadKey!==v||!i.timer&&!i.inFlight?(i.loadKey=v,i.load()):i.render():i.clearTimer(),jn(i,n,t)}var Ql={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},Ie=new Map,Re=(e,t,n)=>Math.min(n,Math.max(t,e));function bo(e,t,n){let i=Math.floor(Re(O(n)??0,0,6)),a=e.locale?.number_format,r=a==="system"?void 0:Ql[a]??e.locale?.language??e.language,o=JSON.stringify([r,a,i]);return Ie.has(o)||(Ie.size>=48&&Ie.clear(),Ie.set(o,new Intl.NumberFormat(r,{useGrouping:a!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),Ie.get(o).format(Object.is(t,-0)?0:t)}var xo=`:host {display:block; min-width:0}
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
.sf-edge {
  --sf-stream-width:5.4px;
  --sf-glint:color-mix(in srgb,var(--sf-color),var(--primary-text-color,#eee) 42%)
}
.sf-line,.sf-mask-stroke {
  fill:none;
  stroke-linejoin:round;
  stroke-linecap:round
}
.sf-line {
  stroke:var(--sf-color);
  stroke-width:1.7;
  opacity:.35
}
.sf-edge:is([data-direction="1"],[data-direction="-1"]) .sf-line {
  stroke-width:var(--sf-stream-width);
  opacity:.64
}
.sf-mask-stroke {
  stroke:white;
  stroke-width:var(--sf-stream-width)
}
.sf-reflection-color { stop-color:var(--sf-glint) }
.sf-flow {
  offset-distance:0%;
  offset-rotate:auto 0deg;
  offset-anchor:0px 0px;
  transform-box:view-box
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
.sf-alert{position:absolute;top:-3px;right:-3px;pointer-events:none}
.sf-icon:has(.signature-alert-badge){overflow:visible}
`;var Dn=[1,2,3,4,5,6],tc=0;function rt(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Be(e,t){e.textContent!==t&&(e.textContent=t)}function gt(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&rt(i,"class",t),i}var Hi=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function yo(e,t,n){let i=n/(Hi(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function ec(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,Hi(t,a)*.78,Hi(a,n)*.56),o=yo(a,t,r),s=yo(a,n,r);i+=` L${o.join(" ")} Q${a.join(" ")} ${s.join(" ")}`}return`${i} L${n.join(" ")}`}function nc(e,t){let n=gt("g","sf-edge",!0),i=gt("defs",void 0,!0),a=gt("linearGradient",void 0,!0);rt(a,"id",t+"-light");for(let[c,d]of[["0%","0"],["66%",".88"],["100%","1"]]){let h=gt("stop","sf-reflection-color",!0);rt(h,"offset",c),rt(h,"stop-opacity",d),a.appendChild(h)}let r=gt("mask",void 0,!0);rt(r,"id",t+"-mask"),rt(r,"maskUnits","userSpaceOnUse");for(let[c,d]of[["x",0],["y",0],["width","100%"],["height","100%"]])rt(r,c,d);let o=gt("path","sf-mask-stroke",!0);r.appendChild(o),i.append(a,r);let s=gt("path","sf-line",!0),l=gt("g","sf-reflections",!0);return rt(l,"mask",`url(#${t}-mask)`),n.append(i,s,l),e.appendChild(n),{group:n,line:s,maskStroke:o,pulses:l,gradient:t+"-light",particles:[]}}function vo(e){let t=gt("style");t.textContent=xo;let n=gt("ha-card"),i=gt("div","sf-canvas");rt(i,"role","group");let a=gt("svg","sf-wires",!0);rt(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o="signature-flow-"+ ++tc,s=p=>{p.key==="Tab"&&rt(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",d=p=>{let m=(p.animation?.currentTime??0)%1e3/1e3;return p.motionDirection<0?1-m:m},h=(p,m)=>{p.animation.currentTime=Math.min((p.motionDirection<0?1-m:m)*1e3,999.9999)};r.updateMotion=p=>{let m=!!(p.direction&&!p.hidden&&p.length&&p.speed),y=r.motionPreference?.matches;if(!m||y){p.particles.forEach(S=>{rt(S.flow,"display","none"),y?(S.animation?.cancel(),S.animation=null):S.animation&&S.animation.playState!=="paused"&&S.animation.pause()});return}if(!c||document.hidden){for(let{animation:S}of p.particles)S&&S.playState!=="paused"&&S.pause();return}let x=Math.min(24,Math.max(8,p.length*.6)),g=Math.min(p.demand,Math.max(1,Math.floor(p.length/(x+12)))),v=p.count!==g||p.spacedLength!==p.length,k=p.particles[0]?.animation?d(p.particles[0]):0;for(;p.particles.length<g;){let S=gt("g","sf-flow",!0),A=gt("rect","sf-reflection",!0);rt(A,"fill",`url(#${p.gradient})`),rt(A,"y",-2.7),rt(A,"height",5.4),rt(A,"rx",2.7),S.appendChild(A),S.style.setProperty("offset-path",p.motion),p.pulses.appendChild(S),p.particles.push({flow:S,reflection:A})}let z=p.direction<0?"reverse":"normal",M=p.speed/p.length;p.particles.forEach((S,A)=>{if(rt(S.flow,"display",A<g?"inline":"none"),A>=g){S.animation&&S.animation.playState!=="paused"&&S.animation.pause();return}rt(S.reflection,"width",x),rt(S.reflection,"x",2.7-x);let E=v||!S.animation?(k+A/g)%1:d(S);S.animation?(S.motionDirection!==p.direction||v)&&(S.motionDirection!==p.direction&&S.animation.effect.updateTiming({direction:z}),S.motionDirection=p.direction,h(S,E)):(S.animation=S.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:z}),S.motionDirection=p.direction,S.rate=null,h(S,E)),S.rate!==M&&(S.animation.updatePlaybackRate(M),S.rate=M),S.animation.playState==="paused"&&S.animation.play()}),p.count=g,p.spacedLength=p.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=p=>{typeof requestAnimationFrame=="function"&&((p===void 0?Dn:[p]).forEach(m=>r.fitTargets.add(m)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let m=[...r.fitTargets].filter(g=>!r.nodes[g].el.hidden),y=m.map(g=>r.nodes[g]);r.fitTargets.clear(),y.forEach(g=>{g.number.style.fontSize=""});let x=y.map(g=>{let v=g.number.getBoundingClientRect().width,k=g.value.parentElement.getBoundingClientRect().width-g.unit.getBoundingClientRect().width-2;return v>k&&k>0?parseFloat(getComputedStyle(g.value).fontSize)*k/v:null});y.forEach((g,v)=>{x[v]!==null&&(g.number.style.fontSize=x[v]+"px")}),r.updateLeftConnections(m)})))},r.updateLeftConnections=(p=[1,2,3])=>{if(!r.center)return;let m=p.filter(k=>[1,2,3].includes(k)&&!r.edges[k].hidden&&(k===2||i.classList.contains("sf-narrow")));if(!m.length)return;let{x:y,y:x}=r.center,g=i.getBoundingClientRect().left;m.map(k=>{let z=r.nodes[k],M=k===2?x:r.center[k],S=(z.unit.textContent?z.unit:z.number).getBoundingClientRect().right,A=Math.min(y-10,S-g+12);return[k,k===2?[[A,x],[y,x]]:[[A,M],[y,M],[y,x]]]}).forEach(([k,z])=>r.route(k,z))},r.draw=()=>{let p=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",p);let m=i.getBoundingClientRect();if(!m.width||!m.height)return;let y=m.width-(p?8:0);i.classList.toggle("sf-narrow",y<460),i.classList.toggle("sf-small",y<352);let x=E=>{let u=r.nodes[E].el.getBoundingClientRect();return{left:u.left-m.left,right:u.right-m.left,top:u.top-m.top,bottom:u.bottom-m.top,cx:(u.left+u.right)/2-m.left,cy:(u.top+u.bottom)/2-m.top}},g=x(1),v=x(3),k=x(5),z=m.width/2,M=m.height*r.middlePosition/100;r.center={x:z,y:M,1:g.cy,3:v.cy},rt(a,"viewBox","0 0 "+m.width+" "+m.height);let S=r.route=(E,u)=>{let P=r.edges[E],b=ec(u);if(P.line.getAttribute("d")===b)return;let T=P.length&&P.points?.length===u.length&&P.points.slice(1).every((N,I)=>N[0]===u[I+1][0]&&N[1]===u[I+1][1]),w=P.particles[0],C=T&&w?.animation?(1-d(w))*P.length:null;rt(P.line,"d",b),rt(P.maskStroke,"d",b);let L='path("'+b+'")';P.motion=L,P.particles.forEach(N=>N.flow.style.setProperty("offset-path",L)),P.length=P.line.getTotalLength(),P.points=u,C!==null&&P.length&&h(w,Math.max(0,Math.min(1,1-C/P.length))),r.updateMotion(P)},A=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!A&&S(1,[[z,g.bottom],[z,M]]),r.updateLeftConnections(),r.edges[5].hidden||S(5,[[z,M],[k.left,M]]),!r.edges[3].hidden&&!A&&S(3,[[z,v.top],[z,M]]);for(let E of[4,6]){if(r.edges[E].hidden)continue;let u=x(E);if(E===4){let P=r.nodes[E],b=Math.max(0,P.label.getBoundingClientRect().top-m.top-u.top),T=Math.max(P.number.getBoundingClientRect().bottom,P.unit.textContent.trim()?P.unit.getBoundingClientRect().bottom:-1/0,P.secondary.textContent.trim()?P.secondary.getBoundingClientRect().bottom:-1/0)-m.top,w=Math.max(0,u.bottom-T-b);S(E,[[u.cx,u.bottom-w],[u.cx,k.top-w]])}else S(E,[[u.cx,u.top],[u.cx,k.bottom]])}r.fitValues(),rt(r.junction,"cx",z),rt(r.junction,"cy",M)};for(let p of Dn){let m=gt("div","sf-node sf-slot-"+p),y=gt("span","sf-icon"),x=gt("ha-icon");x.setAttribute("aria-hidden","true"),y.appendChild(x),y.appendChild(gt("ha-ripple"));let g=gt("span","sf-content"),v=gt("span","sf-label"),k=gt("span","sf-value"),z=gt("span"),M=gt("span","sf-unit");k.append(z,M);let S=gt("span","sf-secondary");for(let A of[m,k,S])A.dataset.pinIndex=String(p);g.append(v,k,S),m.append(y,g),i.appendChild(m),r.nodes[p]={el:m,icon:x,label:v,value:k,number:z,unit:M,secondary:S,iconBox:y},r.edges[p]=nc(a,o+"-"+p)}return r.junction=gt("circle","sf-junction",!0),rt(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(p=>{let{intersectionRect:m}=p.at(-1),y=m.width>0&&m.height>0;c!==y&&(c=y,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(p=>p.particles.forEach(m=>m.animation?.cancel()))},r}var qn=new WeakMap,ko=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function ic(e,t){if(typeof e!="string")return;if(ko.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function wo(e,t,n,i,a){let r=n[i],o=ic(r,a),s=o&&e.states?.[o],l=typeof r=="string"&&ko.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,d,h="";if(l){let p=O(s?.state),m=p===null?null:O(p*(O(i==="primary"?t.primary_scale:1)??1));if(m!==null){let y=(i==="primary"?t.primary_precision:void 0)??e.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision;d=bo(e,m,y),h=String(c??s.attributes?.unit_of_measurement??"")}else{let y=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),x=(e.locale?.language||e.language||"").startsWith("fr");d=y?i==="primary"?"—":x?"Indisponible":"Unavailable":s.state}}else{let p=t[i];d=String((p&&typeof p=="object"?p.text:p)??"").trim(),d?h=String(c??""):i==="primary"&&(d="—")}return{entity:o,state:s,direct:l,value:d,unit:h}}function ac(e,t,n,i){let a=n.direct?n.state:void 0,r=O(a?.state),o=O(e.primary_scale)??1,s=r===null?null:O(r*o*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,O(e.deadband)??0),d=e.animate===!1||s===null||Math.abs(s)<=c?0:Math.sign(s),h=(M,S)=>O(e.animation?.[M])??O(t.animation?.[M])??S,p=Re(Math.floor(h("max_arrows",5)),1,12),m=Math.max(1,h("reference",1e4)),y=l==="kW"?1e3:l==="MW"?1e6:1,x=Math.min(1,Math.abs(s??0)*y/m),g=1+(p-1)*x,v=i===void 0||Math.abs(g-i)>.6?Math.round(g):i,k=Math.max(1,h("speed",24)),z=d?Math.round(k*(1+1.6*Math.sqrt(x))):k;return{direction:d,demand:Re(v,1,p),speed:z}}function Ki(e,t,n,i,a,r){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:a[r+"tap_action"]??o,hold_action:a[r+"hold_action"]??o,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};Q(e,t,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return rt(e,"aria-disabled",!l),rt(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function _o(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:Ve(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&ut(t,n,i),e.badge&&e.iconBox.append(e.badge))}function Ao(e,t,n,i=t){let a=qn.get(e);(!a||a.host.parentNode!==e)&&(Ui(e),a=vo(e),qn.set(e,a));let r=a.hass,o=a.config===t&&a.original===i&&r&&r.language===n.language&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let s=t.slots||{},l=x=>!!(s[x]&&s[x].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),h=l(3)||l(6),p=d===h?50:d?75:25,m=Re(O(t.height)??310,280,600),y=!a.drawn||p!==a.middlePosition||m!==a.height;a.middlePosition=p,a.height=m,a.host.style.setProperty("--sf-full-height",m+"px"),rt(a.host,"data-sf-rows",1+Number(d)+Number(h)),a.canvas.style.setProperty("--sf-middle-position",p+"%"),rt(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let x of Dn){let g=a.nodes[x],v=a.edges[x],k=s[x]||{},z=i.slots?.[x]||k,M=!l(x),S=M||[4,6].includes(x)&&!l(5);if((g.el.hidden!==M||v.hidden!==S)&&(y=!0),g.el.hidden=M,v.hidden=S,rt(v.group,"display",S?"none":"inline"),M){v.wasHidden=!0,a.updateMotion(v);continue}if(o&&g.sourceIds&&g.sourceIds.every((I,J)=>n.states?.[I]===g.sourceStates[J])){_o(g,n,t,g.sourceIds);continue}let A=wo(n,k,z,"primary",t.entity),E=wo(n,k,z,"secondary",t.entity),u=E.value+(E.unit?" "+E.unit:""),P=String(k.name??A.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+x),b=H(k.color,"var(--secondary-text-color, #676767)"),T=k.icon||A.state?.attributes?.icon||"mdi:flash",w=ac(k,t,A,v.demand),C=v.wasHidden!==S||v.direction!==w.direction||v.speed!==w.speed||v.demand!==w.demand;Object.assign(v,w,{wasHidden:S}),g.el.style.getPropertyValue("--sf-color")!==b&&(g.el.style.setProperty("--sf-color",b),v.group.style.setProperty("--sf-color",b)),(g.number.textContent!==A.value||g.unit.textContent!==(A.unit?" "+A.unit:""))&&a.fitValues(x),x===4&&g.secondary.textContent!==u&&(y=!0),Be(g.label,P),Be(g.number,A.value),Be(g.unit,A.unit?" "+A.unit:""),Be(g.secondary,u),rt(g.secondary,"title",u),rt(g.icon,"icon",T),rt(v.group,"data-direction",w.direction),C&&a.updateMotion(v);let L=[...new Set([A.entity,E.entity].filter(Boolean))];g.sourceIds=L,g.sourceStates=L.map(I=>n.states?.[I]),_o(g,n,t,L),rt(g.el,"aria-label",[P,A.value+(A.unit?" "+A.unit:""),u].filter(Boolean).join(" · ")),rt(g.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+P),Ki(g.el,n,e.host,A.entity,k,""),Ki(g.value,n,e.host,A.entity,k,"primary_");let N=Ki(g.secondary,n,e.host,E.entity,k,"secondary_");g.secondary.classList.toggle("sf-detail",!!u&&N),u||rt(g.secondary,"tabindex",-1)}_t(a.host,n,t,mt(i)),rt(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),y&&a.draw(),a.drawn=!0}function Ui(e){qn.get(e)?.dispose(),qn.delete(e)}var _e=new WeakMap,Ji={action:"more-info"},So=Je+`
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
`;function rc(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function On(e){let t=_e.get(e);t&&(_e.delete(e),t.delegated&&Ze(e))}function oc(e,t){let n=_e.get(e);if(n&&n.kind===t)return n;On(e);let i=f("style");i.textContent=So;let a=f("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},_e.set(e,n),n}function sc(e,t,n){let i=mt(t);e.badge??=f("span","badge-slot",e.card);let a=ut(n,t,i);e.badge.replaceChildren(...a?[a]:[]),_t(e.card,n,t,i)}function lc(e,t,n){let i=_e.get(e);if(i?.kind!=="animation"&&(On(e),i={kind:"animation",delegated:!0,root:e},_e.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,o)=>{i.animations[o]&&(a[o]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=Eo(n,t)),Xe(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=f("style","",e),i.style.textContent=So),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let o=e.querySelector('[data-pin-index="'+(r+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function Co(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&n?.states?.[e.selection_entity]?.state===e.name&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function cc(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function zo(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function Eo(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return Nt(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let o=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?o?"Éteinte":"Off":Number.isFinite(r)?zo(a)+" %":o?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?Nt(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function dc(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function uc(e,t,n){let i=f("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?U("mdi:lightbulb"):null;a&&i.append(a);let r=f("span","name",i),o=t==="light"?f("span","state",i):null;return{button:i,name:r,state:o,icon:a,mode:t}}function pc(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:o}=Co(n,a,i),s=n.name??a?.attributes?.friendly_name??n.entity??"";F(e.name,s),e.button.disabled=!r,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",cc(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:Ji;else{e.state.hidden=n.show_state===!1,F(e.state,Eo(i,n));let c=le(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?a?.state==="on"?H(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=H(n.icon_color,c?"rgb("+c.join(",")+")":d),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:Ji}Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function mc(e,t){let n=f("div","brightness",e),i=f("button","preset-main",n),a=U("mdi:lightbulb");f("span","icon",i).append(a);let r=f("span","name",i),o=f("output","",i),s=f("input","",n);s.type="range",s.min="0",s.max="100",s.step="1",s.dataset.pinIndex="1";let l={wrap:n,button:i,name:r,out:o,input:s,icon:a};return s.addEventListener("pointerdown",()=>{l.dragging=!0}),s.addEventListener("pointercancel",()=>{l.dragging=!1,Gi(l,t,l.config,l.hass)}),s.addEventListener("input",()=>{s.style.setProperty("--brightness",s.value+"%"),F(o,s.value+" %")}),s.addEventListener("change",()=>{l.dragging=!1;let c=dc(l.config.entity,s.value);!s.disabled&&c&&ft(l.hass,t,l.config.entity,c,s)===!1&&Gi(l,t,l.config,l.hass)}),s.addEventListener("pointerup",()=>{l.dragging=!1}),s.addEventListener("blur",()=>{l.dragging=!1}),l}function Gi(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=zo(a),{available:o}=Co(n,a,i),s=a?.attributes?.supported_color_modes;e.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(c=>c==="onoff"||c==="unknown"),e.wrap.style.setProperty("--accent",H(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let l=n.name??a?.attributes?.friendly_name??n.entity??"";F(e.name,l),e.dragging||(e.input.value=String(r??0),e.input.style.setProperty("--brightness",e.input.value+"%"),F(e.out,r==null?"—":r+" %")),e.input.setAttribute("aria-label",rc(i,"Luminosité","Brightness")+" · "+l),Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??Ji})}function Mo(e,t,n){let i=t.mode||"light";if(i==="animation"){lc(e,t,n);return}let a=oc(e,"hue-"+i),r=e.host;i==="brightness"?(a.control??=mc(a.card,r),Gi(a.control,r,t,n)):(a.tile??=uc(a.card,i==="scene"?"scene":"light"),pc(a.tile,r,t,n)),sc(a,t,n)}var Lo=Symbol("signature-reaction-dispatched"),Yi=Symbol("signature-reaction-is-current"),No=e=>/\{[\{%#]/.test(e);function To(e,t,n,i,a){let r=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],h=[],p=new Map,m=new Set,y=_=>{let R=Number(_);return Number.isFinite(R)&&R>0?Math.min(R,86400)*1e3:0},x=()=>r.location.pathname+r.location.search+r.location.hash,g=_=>_===!0||_===1||["true","on","yes","1"].includes(String(_).trim().toLowerCase()),v=_=>typeof _=="string"?_.trim()||null:Number.isFinite(_)?_:null,k=(_,R)=>!R||Object.entries(R).every(([Y,G])=>G&&typeof G=="object"&&!Array.isArray(G)?k(_?.[Y],G):JSON.stringify(_?.[Y])===JSON.stringify(G)),z={capture:!0,passive:!0},M=!1,S,A=o.now(),E=!1,u,P,b=!1,T=_=>{let R=_.host,Y=R.hass??_.hass,G=R._config??_.config;return R.isConnected&&!R.editMode&&!R.preview&&Y?.connection===e&&Y?.user?.id===t&&!!Y?.user?.is_admin===_.admin&&G?.reactions===_.options},w=()=>{if(P&&T(P))return P;P=void 0;for(let _ of c)if(T(_)){P=_;break}return P},C=()=>!M&&!E&&e.connected!==!1&&!!w(),L=(_,R)=>{_.warning!==R&&(_.warning=R,i.console.warn("Signature Reactions [règle "+_.number+"]: "+R))},N=_=>{if(_)try{Promise.resolve(_()).catch(()=>{})}catch{}},I=_=>{l(_.delayTimer),_.delayTimer=void 0,_.generation++;for(let R of[...m])R.entry===_&&R.cancel()},J=(_,R,Y)=>{let G=p.get(_);G||(G={active:!0,callbacks:new Set([Y])},p.set(_,G),Promise.resolve(e.subscribeMessage(pt=>{if(G.active&&!M)for(let vt of G.callbacks)vt(pt)},R)).then(pt=>{G.active?G.unsubscribe=pt:N(pt)}).catch(()=>{if(!(!G.active||M))for(let pt of d)pt.subscription===_&&L(pt,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),G.callbacks.add(Y)},X=_=>{_.defaultPrevented||_.detail?.[Lo]?.()},q=(_,R,Y)=>{let G=w();if(!C()||!G||!_?.action||_.action==="none"||_.action==="navigate"&&!ot(_.navigation_path))return;let pt={action:"tap",config:{entity:G.config.entity,tap_action:_}},vt=x();pt[Yi]=()=>C()&&T(G)&&x()===vt&&(!Y||Y()),R&&(pt[Lo]=R),G.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:pt}))},D=_=>typeof _=="string"?No(_):_&&typeof _=="object"&&Object.values(_).some(D),tt=async(_,R,Y,G)=>{if(!G)return R;let pt=!1,vt=_.data,Et=async Mt=>Array.isArray(Mt)?Promise.all(Mt.map(Et)):Mt&&typeof Mt=="object"?Object.fromEntries(await Promise.all(Object.entries(Mt).map(async([It,wt])=>[It,await Et(wt)]))):typeof Mt!="string"||!No(Mt)?Mt:new Promise(It=>{let wt={active:!0,entry:_};m.add(wt);let ke=Vt=>{wt.active&&(wt.active=!1,l(wt.timer),m.delete(wt),N(wt.unsubscribe),It(Vt))};wt.cancel=()=>{pt=!0,ke(void 0)},wt.timer=s(wt.cancel,1e4),Promise.resolve(e.subscribeMessage(Vt=>{Vt?.error||!C()||Y!==_.generation?wt.cancel():ke(Vt?.result)},{type:"render_template",template:Mt,variables:{event:{data:vt},user_id:t},report_errors:!0})).then(Vt=>{wt.active?wt.unsubscribe=Vt:N(Vt)}).catch(wt.cancel)}),Wt=await Et(R);return pt?(C()&&Y===_.generation&&L(_,"paramètre Jinja invalide ou indisponible ; action annulée."),null):Wt},ht=()=>{u&&(l(u.timer),u=null)},et=()=>{for(let _ of h)u&&(l(_.idleTimer),_.idleTimer=void 0),!_.idleTimer&&!_.idleFired&&!u&&!M&&(_.idleTimer=s(()=>{if(_.idleTimer=void 0,o.now()<A+_.idleAfter){et();return}C()&&(_.idleFired=!0,b=!0,j(_,{}))},Math.max(0,A+_.idleAfter-o.now())))},K=()=>{let _=u;if(!(!_||!C())){if(ht(),!_.expected||x()===_.expected){let R=_.entry.generation;q(_.action,void 0,()=>_.entry.generation===R)}A=o.now(),et()}},ot=_=>{if(typeof _!="string"||!_||!/^(\/|\?|#)/.test(_)||_.startsWith("//"))return null;try{let R=new URL(_,r.location.href);return R.origin===r.location.origin?R.pathname+R.search+R.hash:null}catch{return null}},it=async _=>{if(!C())return;let{rule:R}=_,Y=_.generation,G=await tt(_,R.action,Y,_.actionTemplate),pt=_.returnAfter||R.return_on_false,vt=pt&&(R.return_mode==="action"||!!R.return_action),Et=vt?await tt(_,R.return_action,Y,_.returnTemplate):null;if(!C()||Y!==_.generation||!G||vt&&!Et)return;let Wt=G.action==="navigate"?ot(G.navigation_path):null;if(G.action==="navigate"&&!Wt){L(_,"destination interne invalide.");return}let Mt=pt?u?.entry===_?u.origin:x():void 0,It=_.returnAfter,wt=()=>Y===_.generation;if(!pt){q(G,void 0,wt),A=o.now(),et();return}let ke=!1;q(G,()=>{if(ke||!C()||Y!==_.generation)return;if(ke=!0,!Wt&&!vt){L(_,"le retour précédent nécessite une action de navigation.");return}let Vt=vt?Et:{action:"navigate",navigation_path:Mt,navigation_replace:!0};ht(),u={entry:_,origin:Mt,expected:Wt,action:Vt,deadline:It?o.now()+It:0},It&&(u.timer=s(K,It)),A=o.now(),et()},wt)},j=(_,R)=>{if(!C())return;I(_),_.data=R;let Y=_.generation,G=_.delay;G?_.delayTimer=s(()=>{_.generation===Y&&it(_)},G):it(_)},W=(_,R)=>{if(R?.error){I(_),_.seeded=!1,_.initial=!1,L(_,"template invalide ; aucune action exécutée.");return}let Y=_.onChange?v(R?.result):g(R?.result),G=Y!==null&&Y!==!1,pt=_.value,vt=_.seeded,Et=_.initial!==!1;_.initial=!1,(G||!_.onChange)&&(_.value=Y),_.seeded=!0,C()&&(G&&(vt?Y!==pt:Et&&_.rule.fire_on_load===!0)&&j(_,{}),G||(I(_),_.rule.return_on_false&&u?.entry===_&&K()))},$=()=>{C()&&u?.expected&&x()!==u.expected&&(ht(),A=o.now(),et())},at=_=>{if(!(_.isTrusted===!1||!C())&&(A=o.now(),b)){b=!1;for(let R of h)R.idleFired=!1;et()}},Z=()=>{E=!0;for(let _ of d)_.seeded=!1,_.initial=!1,I(_)},nt=()=>{E=!1;for(let _ of d)_.seeded=!1;u?.deadline&&(l(u.timer),u.timer=s(K,Math.max(0,u.deadline-o.now()))),A=o.now(),et()},dt=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],st={add(_){l(S),c.add(_),bt&&_.host.addEventListener("hass-action",X),u?.deadline&&u.deadline<=o.now()&&(l(u.timer),u.timer=s(K,0)),u||et()},remove(_,R){c.delete(_),bt&&_.host.removeEventListener("hass-action",X),P===_&&(P=void 0),c.size||(l(S),R?st.dispose():S=s(()=>st.dispose(),2e4))},dispose(){if(!M){M=!0,l(S),ht();for(let _ of d)I(_),l(_.idleTimer);for(let _ of p.values())_.active=!1,N(_.unsubscribe);for(let _ of[...m])_.cancel();if(h.length)for(let _ of dt)r.removeEventListener(_,at,z);bt&&(r.removeEventListener("location-changed",$),r.removeEventListener("popstate",$),r.removeEventListener("hashchange",$)),e.removeEventListener?.("disconnected",Z),e.removeEventListener?.("ready",nt);for(let _ of c)_.host.removeEventListener("hass-action",X);c.clear(),P=void 0,a()}}};for(let _ of n){let R=_.trigger==="idle"?y(_.seconds):0,Y={rule:_,number:d.length+1,generation:0,seeded:!1,onChange:_.on_change===!0,delay:y(_.delay),returnAfter:y(_.return_after),idleAfter:R,actionTemplate:D(_.action),returnTemplate:D(_.return_action)};d.push(Y),_.trigger==="idle"&&h.push(Y)}let bt=d.some(_=>_.returnAfter||_.rule.return_on_false),yt=!1;if(st.start=_=>{if(!(M||yt)){if(_.hass.user?.id!==t){st.dispose();return}yt=!0;for(let R of d)if(R.rule.trigger!=="idle"){if(R.rule.trigger==="template"){if(typeof R.rule.template!="string"||!R.rule.template.trim())continue;R.subscription="template:"+R.rule.template,J(R.subscription,{type:"render_template",template:R.rule.template,variables:{user_id:t},report_errors:!0},Y=>W(R,Y));continue}_.hass.user?.is_admin&&(R.subscription="event:"+R.rule.event_type,J(R.subscription,{type:"subscribe_events",event_type:R.rule.event_type},Y=>{C()&&w()?.hass.user?.is_admin&&k(Y?.data,R.rule.event_data)&&j(R,Y.data||{})}))}}},h.length)for(let _ of dt)r.addEventListener(_,at,z);return bt&&(r.addEventListener("location-changed",$),r.addEventListener("popstate",$),r.addEventListener("hashchange",$)),e.addEventListener?.("disconnected",Z),e.addEventListener?.("ready",nt),st}var Po=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),o=r?"Code requis":"PIN required",s=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",o),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(w=>'<button type="button" data-digit="'+w+'">'+w+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let h=d.querySelector("form"),p=d.querySelector("input"),m=d.querySelector(".signature-pin-error"),y=d.querySelector("[data-reveal]"),x=d.querySelector("[data-clear]"),g=[...d.querySelectorAll("[data-digit]")],v=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=o,p.setAttribute("aria-label",s),p.placeholder=s,d.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),x.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),y.setAttribute("aria-label",c),v.setAttribute("aria-label",l),p.inputMode="none",p.readOnly=!0;let k=!1,z=!1,M=!1,S=()=>/^[0-9]+$/.test(p.value),A=()=>{p.disabled=y.disabled=k||z,g.forEach(w=>{w.disabled=k||z}),x.disabled=k||z||!p.value,v.disabled=k||z||!S()},E=()=>{p.type="password",y.setAttribute("aria-pressed","false"),y.setAttribute("aria-label",c)},u=()=>{M||(M=!0,p.value="",E(),d.open&&d.close(),d.remove(),a())},P=w=>{!k&&!z&&!M&&(p.value+=w,A(),p.focus())};g.forEach(w=>w.addEventListener("click",()=>P(w.dataset.digit))),x.addEventListener("click",()=>{p.value="",A(),p.focus()}),p.addEventListener("input",A),y.addEventListener("click",()=>{let w=p.type==="password";p.type=w?"text":"password",y.setAttribute("aria-pressed",String(w)),y.setAttribute("aria-label",w?r?"Masquer le code":"Hide PIN":c),p.focus()}),d.addEventListener("keydown",w=>{if(w.key==="Escape"){w.preventDefault(),w.stopPropagation(),u();return}k||z||w.ctrlKey||w.metaKey||w.altKey||(/^[0-9]$/.test(w.key)?(w.preventDefault(),P(w.key)):["Backspace","Delete"].includes(w.key)?(w.preventDefault(),p.value=w.key==="Delete"?"":p.value.slice(0,-1),A()):w.key==="Enter"&&w.target===p&&(w.preventDefault(),v.disabled||h.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",u);let b=w=>{let{left:C,right:L,top:N,bottom:I}=d.getBoundingClientRect();return w.target===d&&(w.clientX<C||w.clientX>L||w.clientY<N||w.clientY>I)},T=!1;d.addEventListener("pointerdown",w=>{T=b(w)}),d.addEventListener("pointercancel",()=>{T=!1}),d.addEventListener("click",w=>{let C=T&&b(w);T=!1,C&&(w.preventDefault(),w.stopPropagation(),u())}),d.addEventListener("cancel",w=>{w.preventDefault(),u()}),d.addEventListener("close",u),h.addEventListener("submit",async w=>{if(w.preventDefault(),M||k||z||!S()||!h.reportValidity())return;if(!n()){p.value="",m.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,z=!0,A();return}k=!0,m.hidden=!0;let C=p.value;p.value="",E(),A();try{let L=await i(C);if(M)return;L?(m.textContent=L,m.hidden=!1):u()}catch{if(M)return;m.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{k=!1,M||(A(),p.focus())}}),A(),e.append(d);try{d.showModal(),p.focus()}catch{u()}return{dialog:d,dismiss:u}},Xi=`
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
`;var De=new WeakMap,Fo=["hass-action","hass-more-info"];function jo(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function Zi(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var hc=[...new Set([...Xi.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function fc(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of hc)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=Xi,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function gc(e,t,n,i){let{host:a,options:r,user:o}=e,{index:s,available:l}=Zi(a,t);if(!l)return;if(!jo(r,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:d}=fc(a),h=e.hass.language||e.hass.locale?.language||"en",p=h.startsWith("fr"),m=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?we(String(r.code)):null),y={};return e.pending=y,new Promise((x,g)=>{let v=()=>{let M=Zi(a,t);return De.get(a)===e&&e.pending===y&&M.available&&M.index===s&&(!i||i())&&(!a.hass||a.hass.user?.id===o&&a.hass.connection===e.connection)};y.current=v;let z=Po({root:c,lang:h,available:v,onDismiss:()=>{e.pending===y&&(e.pending=void 0),d.remove(),x()},onSubmit:M=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return p?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(we(M)!==m.toLowerCase())return p?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!v())return p?"Commande expirée.":"Action expired.";try{x(n())}catch(S){g(S)}}});y.dismiss=z.dismiss})}function Qi(e){let t=De.get(e);if(t){De.delete(e),t.pending?.dismiss();for(let n of Fo)e.removeEventListener(n,t.intercept,!0)}}function Io(e,t,n){let i=t.pin,a=De.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(Qi(e),!i||i.enabled===!1)return;let r=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(r.delete(s))return;let l=s.composedPath()[0],{index:c}=Zi(e,l);if(!jo(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let d=structuredClone(s.detail);if(d&&typeof d=="object")for(let h of Object.getOwnPropertySymbols(s.detail))d[h]=s.detail[h];gc(o,l,()=>{let h=new CustomEvent(s.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});r.add(h),l.dispatchEvent(h)},d?.[Yi])},De.set(e,o);for(let s of Fo)e.addEventListener(s,o.intercept,!0)}var Wn=new WeakMap,Ro=new WeakMap,Bo=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function ta(e){return Array.isArray(e)?e.map(ta):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,ta(e[t])])):e}function bc(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!Bo(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:o,users:s,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(ta(c));i.has(d)||i.set(d,c)}return i}function ea(e,t){let n=Wn.get(e);n&&(Wn.delete(e),n.session?.remove(n,t))}function Do(e){ea(e,!1)}function qo(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!o||!Bo(i.users,a)){ea(e,!0);return}let s=Wn.get(e);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.options===i){s.config=t,s.hass=n;return}let l=bc(i,a,r),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.signature===c){Object.assign(s,{config:t,options:i,hass:n});return}ea(e,!0);let d={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:o,signature:c};if(Wn.set(e,d),!l.size)return;let h=Ro.get(o);h||Ro.set(o,h=new Map);let p=JSON.stringify([a,c]),m=h.get(p);if(!m){let y=e.ownerDocument?.defaultView||window;m=To(o,a,[...l.values()],y,()=>{h.get(p)===m&&h.delete(p)}),h.set(p,m)}d.session=m,m.add(d),m.start(d)}var xc={compact:Xe,square:Wa,thermostat:_a,cover:Sa,humidifier:La,gauge:Ia,details:Da,activities:fi,room:br,panel:xr,header:so,navigation:lo,weather:po,wind_rose:go,flow:Ao,hue:Mo},yc={compact:Ze,thermostat:ka,cover:Ca,humidifier:Na,activities:Za,room:yn,panel:yn,header:Pn,navigation:Pn,weather:uo,wind_rose:fo,flow:Ui,hue:On},vc=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function wc(e,t){let n=["header","navigation"].includes(t)?Vi(e):void 0,i=new Set([...mt(e),...We(e,n)]),a=new Set,r=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(r=!0),s.condition==="screen"&&typeof s.media_query=="string"&&a.add(s.media_query);for(let[l,c]of Object.entries(s))["pin","reactions"].includes(l)||(vc(c)?i.add(c):typeof c=="object"&&o(c))}}return o(e),{ids:[...i],queries:a,location:r}}var na=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return aa(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;qe(t,n),this._stop(),this._config=t,this._fields=tr(t),this._watch=wc(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;return t==="compact"&&this._config?.compact_mode==="metrics"?2:t==="humidifier"?this._config?.light_entity?4:2:t==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):t==="gauge"?4+(this._config?.sections?.length??0):t==="details"?1+(this._config?.sections?.length??0):t==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return ra(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Do(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],yc[this.constructor.kind]?.(this.shadowRoot),Qi(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){if(this._stop(),this._connection=t.connection,this._templates=er(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,!["activities","header","navigation"].includes(n)){let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(ia(this._config,t.connection,o))}if(n!=="activities")for(let o of this._watch.queries){let s=matchMedia(o),l=()=>{this._dirty=!0,this._schedule()};s.addEventListener("change",l),this._listeners.push(()=>s.removeEventListener("change",l))}}Io(this,this._config,t),qo(this,this._config,t),!(!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(o=>t.states[o]===i.states[o]))&&(this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&ti(this._config,this._renderConfig)),this._last=t,xc[n](this.shadowRoot,this._renderConfig,t,this._config))}},Oo=window.customCards??=[],Wo=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(Se)){let r=Kn(e);customElements.get(r)||customElements.define(r,class extends na{static kind=e}),Oo.some(o=>o.type===r)||Oo.push({type:r,get name(){return"Signature "+(Wo()?t:n)},get description(){return Wo()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
