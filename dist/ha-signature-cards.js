/*! Signature Cards v6.16.0 | GPL-3.0-only */
function Po(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function qn(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var jo=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function rt(e){return typeof e?.condition=="string"&&(!jo.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function ot(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:d,...h}=e;return d.length&&(h.weekday=d),h}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=d=>({...r,entity_id:d,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function Io(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function Fo(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function On(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(rt(t))return i?i(t):Ro(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>On(e,l,n,i));if(a==="and")return Io(o);let s=Fo(o);return a==="not"&&s!==void 0?!s:s}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let o=e.states?.[r],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=Po(e,t.state??t.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:qn(e,t.below),s=t.above==null?-1/0:qn(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],d=qn(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(d)&&d>s&&d<o})}}function Pe(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>On(e,a,n,i)===!0):typeof t=="object"&&On(e,t,n,i)===!0}var Wn=new WeakMap;function Ro(e,t,n){return Wn.get(e)?.get(JSON.stringify(ot(t,n)))?.result}function Zi(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=Wn.get(t);i||Wn.set(t,i=new Map);let a=new Set;function r(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(p=>r(p,l));return}if(!rt(s)){r(s.conditions,l);return}let c=ot(s,l),d=JSON.stringify(c);if(a.has(d))return;a.add(d);let h=i.get(d);h||(h={listeners:new Set},i.set(d,h),h.subscription=Promise.resolve().then(()=>t.subscribeMessage(p=>{if(!(typeof p.result!="boolean"||h.result===p.result)){h.result=p.result;for(let m of h.listeners)m()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),h.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(d=>o(d,l));return}let c=s.entity||l;r(s.visibility,c)}for(let s of["sub_buttons","information"])o(e[s],e.entity);return()=>{for(let s of a){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function y(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function I(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function Qe(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var Vn={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},$n=e=>"signature-"+e.replaceAll("_","-"),Bo=new Map(Object.keys(Vn).map(e=>["custom:"+$n(e),e])),Ae=e=>Bo.get(e?.type),At={thermostat:"climate",cover:"cover",humidifier:"humidifier"},De=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Qi(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(De),o=c=>r.find(d=>d.startsWith(c+".")),s=c=>r.find(d=>a[d]?.attributes?.device_class===c),l=(c,d="entity")=>c?{[d]:c}:{};if(At[e])return l(o(At[e]));switch(e){case"compact":return l(n.find(De)??o("sensor")??r[0]);case"gauge":return l(r.find(c=>{let d=a[c]?.state;return typeof d=="string"&&d.trim()&&Number.isFinite(Number(d))})??o("sensor")??r[0]);case"details":{let c=o("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(o("sensor")??r[0]);case"room":return{...l(s("temperature"),"temperature_entity"),...l(s("humidity"),"humidity_entity")};case"activities":{let c=o("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(o("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(o("light"))}}function Wt(e,t=Ae(e)){let n=Ae(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!De(e.entity))throw Error("Signature Cards: invalid entity.");let i=At[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="humidifier"&&e.light_entity&&(!De(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(["thermostat","cover"].includes(n)&&e.automation_entity&&!De(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(n==="thermostat"){if(e.mode_entity&&!De(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.climate_controls!=null&&typeof e.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:o,badge:s}=e;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(o!=null&&(!Array.isArray(o)||o.length>3||o.some(l=>!De(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(s?.entity&&!De(s.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details"].includes(n)&&e.sections!=null&&(!Array.isArray(e.sections)||e.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!(r?.entity?De(r.entity):r?.name&&r.tap_action)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(e.range){let{entity:a,min:r,max:o,step:s=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,o,s].every(Number.isFinite)||s<=0||r>=o||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((o-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!De(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function ea(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details"].includes(e)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.compact_mode==="metrics"||t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var ta={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function H(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(ta,i)?`var(--${i}-color, ${ta[i]})`:globalThis.CSS?.supports("color",n)?n:t}function O(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Do(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}function qo(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=[];for(let o of e.values){let s=O(o?.value),l=Do(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=O(t);if(i===null)return"var(--secondary-text-color, #888)";let a=o=>`rgb(${o.join(", ")})`,r=n[0];for(let o of n.slice(1)){if(i<=o.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let s=(i-r.at)/(o.at-r.at);return a(r.rgb.map((l,c)=>Math.round(l+s*(o.rgb[c]-l))))}r=o}return a(r.rgb)}function je(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,s=n.states?.[r?.entity||i]?.state,l=qo(r,s),c=H(t.color),d=l||H(t.background||t.color);e.style.color=l||H(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let h=!a||["unknown","unavailable"].includes(a.state),p=O(t.icon_opacity);i&&h&&(p=O(t.icon_opacity_unavailable)??p),e.style.opacity=p===null?"":String(Math.max(0,Math.min(1,p)))}function Vt(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function st(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||Vt(e))?n:void 0}function na(e){let t=i=>i.reduce((a,r,o)=>{let s=r/255,l=s<=.04045?s/12.92:((s+.055)/1.055)**2.4;return a+l*[.2126,.7152,.0722][o]},0),n=t(e);return[255,28].some(i=>{let a=t(e.map(r=>r*.16+i*.84));return(Math.max(n,a)+.05)/(Math.min(n,a)+.05)<3.05})}var Oo=/^[a-z0-9_]+\.[a-z0-9_]+$/,Wo=/^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Vo={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},$o={active:"mdi:exclamation",pending:"mdi:clock-outline"},Ho={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},Un="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",Jn=new WeakMap,ia=new WeakMap,Hn=new WeakMap;function Yn(e){return typeof e=="string"&&Oo.test(e)}function me(e){if(!e||typeof e!="object")return[];let t=Jn.get(e);if(t)return t;let n=new Set;function i(r){Yn(r)&&n.add(r)}function a(r,o){if(typeof r=="string"){if(Wo.test(o)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let s of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(r))for(let s of r)a(s,o);else if(r&&typeof r=="object")for(let[s,l]of Object.entries(r))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(s)||a(l,s)}return i(e.entity),a(e,""),t=Object.freeze([...n]),Jn.set(e,t),t}function Gn(e,t){let n=e?.sensors?.[t];return Yn(n)?n:Vo[t]}function St(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function $t(e,t){let n=e?.alert_manager,i=Ae(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(s=>St(n,s?.alert_manager)):[];(!a||i==="header")&&r.push(n);let o=new Set;for(let s of r)s!==!1&&(o.add(Gn(s,"active")),o.add(Gn(s,"pending")));return[...o]}var aa={records:new Map,truncated:!1};function Ko(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),aa;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),aa;let o=i.attributes?.alerts_revision;if(o!=null&&a?.revision===o&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let h of l){if(typeof h?.id!="string"||!Yn(h.entity_id))continue;let[p,m]=h.id.split(":");if(!p||!m)continue;let x=p==="rule"?null:p,g={id:h.id,pack:x,rule:x?null:m},f=s.get(h.entity_id);f?f.push(g):s.set(h.entity_id,[g])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:s,truncated:c};return e.set(n,{source:i,revision:o,count:r,index:d}),d}function Kn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function Uo(e,t,n,i){let a=Kn(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let l of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(l.pack??l.rule))continue;let c,d;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(a?.packs||{},l.pack))continue;c=Kn(n?.packs,l.pack),d=Kn(a?.packs,l.pack)}let h=[d,a,c,n];i==="pending"&&h.find(p=>p?.ignore_pending!=null)?.ignore_pending===!0||(!r||l.id<r.record.id)&&(r={record:l,policies:h})}if(!r)return null;let o=Ho[i],s=$o[i];for(let l of r.policies.reverse()){o=H(l?.colors?.[i],o);let c=l?.icons?.[i];typeof c=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(c)&&(s=c)}return{id:r.record.id,entity:t,state:i,icon:s,color:o}}function Ht(e,t,n=me(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=ia.get(a);r||ia.set(a,r=new Map);let o=!1;for(let s of["active","pending"]){let l=Ko(r,e,Gn(i,s));o||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let h=Uo(d,c,i,s);if(h)return{...h,truncated:o}}}return null}function ue(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Ht(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",r),o.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${Un})`,o.style.boxShadow=`0 0 0 2px ${Un}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function _e(e,t,n,i){let a=n?.alert_manager?.color_card===!0?Ht(t,n,i):null,r=Hn.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),Hn.delete(e);return}let o=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${Un})`,Hn.set(e,{original:o,applied:e.style.backgroundColor})}function Xn(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(Jn.set(t,Object.freeze([...new Set([...me(e),...me(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>Xn(n,t.items?.[i])))}function Ne(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function Y(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function Kt(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function ra(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return Y(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}function Be(e,t,n={}){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,o=r==null?null:r?a.image_dark:a.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&Kt(s),c=l||Kt(o)||Kt(a.image)||!i&&!n.icon&&Kt(s);if(!c)return ra(e,t,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),h=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),p=r?a.index_dark??a.index:a.index,m=Number(p??0),x=!l&&(d>1||h>1);if(x&&(!Number.isInteger(m)||m<0||m>=h*d||p==="")){let v=document.createElement("span");return v.dataset.artwork="empty",v.setAttribute("aria-hidden","true"),v}let g=document.createElement("img");g.alt="",g.draggable=!1,g.decoding="async";let f=document.createElement("span");if(f.dataset.artwork=x?"atlas":"image",f.setAttribute("aria-hidden","true"),f.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",g.addEventListener("error",()=>f.replaceChildren(ra(e,t,n)),{once:!0}),x){let v=(_,S)=>S===1?0:Math.max(-50,Math.min(50,Number(_)||0));g.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(g.style,{width:d*100+"%",height:h*100+"%",left:-(m%d*100+v(a.offset_x,d))+"%",top:-(Math.floor(m/d)*100+v(r?a.offset_y_dark??a.offset_y:a.offset_y,h))+"%"})}else g.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return g.src=c,f.append(g),f}function fe(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Zn=new WeakMap;function Q(e,t,n,i,a={}){let r=Zn.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let o={hass:t,host:n,entityId:i,config:a};Zn.set(e,o);let s,l,c,d=!1,h=!1,p=f=>{let v=o.config[f+"_action"];return v&&v!=="none"&&v.action!=="none"},m=f=>{e.isConnected&&fe(o.hass,o.host,o.entityId,o.config[f+"_action"],e)},x=f=>{for(let v of f.composedPath()){if(v===e)break;if(v?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Zn.has(v))return!0}return!1},g=()=>{clearTimeout(s),c=null};e.addEventListener("pointerdown",f=>{x(f)||f.button!==0||f.isPrimary===!1||(g(),h=d=!1,c=[f.clientX,f.clientY],p("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,d=!0,m("hold")},500)))}),e.addEventListener("pointermove",f=>{c&&Math.hypot(f.clientX-c[0],f.clientY-c[1])>8&&(h=!0,g())});for(let f of["pointercancel","pointerleave"])e.addEventListener(f,()=>{c&&(h=!0),g()});e.addEventListener("pointerup",g),e.addEventListener("contextmenu",f=>{!x(f)&&p("hold")&&f.preventDefault()}),e.addEventListener("click",f=>{if(!x(f)){if(f.stopPropagation(),d||h){d=h=!1;return}if(!p("double_tap")||f.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",f=>{!x(f)&&!f.repeat&&(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),f.stopPropagation(),m("tap"))}))}var lt=`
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
`,Jo=e=>e;function Go(e,t=y("button","select-face")){let n=!t.firstChild,i=n?y("span","selector-icon",t):null,a=n?y("span","caption",t):null,r=Y("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let o=y("div","sub selector"),s=y("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(t);let l=y("select","selector-fallback",o),c=[],d,h,p,m=[],x;function g(v,_){l.disabled||v===p||!c.includes(v)||e(v,_)}s.addEventListener("wa-select",v=>g(v.detail?.item?.value,t)),l.addEventListener("change",()=>{let v=l.value;l.value=p,g(v,l)});function f({values:v,value:_,label:S,caption:M,glyph:C,disabled:A=!1,optionLabel:z=Jo}){c=v;let u=JSON.stringify(c);if(u!==d||z!==h){for(let P of m)P.remove();m=c.map(P=>{let b=y("ha-dropdown-item");return b.setAttribute("value",P),I(b,z(P)),b}),s.append(...m),l.replaceChildren(...c.map(P=>new Option(z(P),P))),d=u,h=z}p=_,l.value=p;for(let P of m)P.toggleAttribute("selected",P.getAttribute("value")===p);l.disabled=t.disabled=A||!c.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",S),t.setAttribute("aria-label",S),t.title=S,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(I(a,M),C!==x&&(i.replaceChildren(...C?[Y(C)]:[]),x=C),i.hidden=!C)}return{el:o,face:t,chevron:r,select:l,update:f}}function Ke(e,t,n){let i,a=Go((r,o)=>{let{hass:s,id:l,domain:c,media:d}=i;fe(s,e,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:r}:{option:r}},o)},t);return{...a,update(r,o,s,l=!1,c={}){let d=o?.split(".")[0],h=d==="media_player",p=r.states?.[o],m=p?.attributes?.[h?"source_list":"options"],x=Array.isArray(m)?m:[],g=(h?p?.attributes?.source:p?.state)??"",f=s||p?.attributes?.friendly_name||o||"—",v=n?x.includes(g)?n(g):"—":h?g:p&&Ne(r,o);i={hass:r,id:o,domain:d,media:h},a.update({values:x,value:g,label:f,optionLabel:n,caption:c.show_state===!1?c.name:v||c.name||f,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(p?.state)})}}}var Yo=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function Te(e,t,n,i,a=!1){let r=e.states?.[t],o=n?r?.attributes?.[n]:r?.state,s=O(o),l=s!==null,c=l&&!n?String(r?.attributes?.unit_of_measurement??""):"";if(l&&Number.isInteger(i)&&i>=0&&i<=6){let m=new Intl.NumberFormat(e.locale?.language||e.language,{maximumFractionDigits:i,minimumFractionDigits:a?i:0}).format(s);return{value:m,unit:c,text:c?`${m} ${c}`:m,numeric:l}}let d=String(Ne(e,t,n)??"—"),h=c&&d.endsWith(c)?d.slice(0,-c.length).trimEnd():d,p=c&&!d.endsWith(c)?`${d} ${c}`:d;return{value:h,unit:c,text:p,numeric:l}}function Ue(e,t,n){let i=Te(e,t,n.attribute,n.precision,n.fixed_precision);return n.numeric_only&&!i.numeric?"—":i.text}function qe(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return Yo.test(r)?{text:Te(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?Te(e,i).text:String(t.text),entity:i}}var Xo=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),Zo={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Ut(e){let t=e.entity?.split(".")[0],n=Zo[t]||(Xo.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function ei(e,t="°C"){if(!Jt(e))return null;let n=e.attributes;return ni(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function Qo(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?ei(e,n):ni(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function ti(e){let t=e?.attributes||{};return ni(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function ni(e,t,n,i,a){let[r,o,s,l]=[t,n,i,a].map(O);if([r,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(e?.state))return null;let c=d=>Math.min(s,Math.max(o,Number((r+d*l).toFixed(10))));return{value:r,min:o,max:s,step:l,down:c(-1),up:c(1)}}function Jt(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function Ct(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function ct(e,t){e.setAttribute("aria-label",t),e.title=t}function Qn(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Oe(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Gt(e,t,n){let i=t.entity,a=i?.split(".")[0],r=Ut(t),o=[],s,l,c,d,h,p=()=>fe(s,n,i,{action:"more-info"}),m=(f,v={})=>fe(s,n,i,{action:"perform-action",perform_action:`${a}.${f}`,target:{entity_id:i},data:v}),x=f=>{s=f,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let v of o)v();e.hidden=![...e.children].some(v=>!v.hidden)};function g(f,v,_,S,M,C){let A=Qn(e);return A.append(Y(f)),A.addEventListener("click",S),o.push(()=>{ct(A,Ct(s,v,_)),A.hidden=C?!C():!1,A.disabled=c||(M?!M():!1)}),A}if(r==="toggle"){let f=Qn(e,"switch");f.setAttribute("role","switch"),f.addEventListener("click",()=>fe(s,n,i,{action:"toggle"})),o.push(()=>{ct(f,l?.attributes?.friendly_name||t.name||i),f.setAttribute("aria-checked",String(l?.state==="on")),f.disabled=c})}else if(["number","climate","humidity"].includes(r)){let M=function(z){if(d||!h||h[z]===h.value)return;d={before:h.value,timer:setTimeout(()=>{d=void 0,x(s)},5e3)};let u=h[z];x(s),m(`set_${_}`,{[_]:u})},f=r==="climate",v=r==="humidity",_=f?"temperature":v?"humidity":"value",S=()=>v?"%":f?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{h=v?ti(l):Qo(l,f,S()),d&&d.before!==h?.value&&(clearTimeout(d.timer),d=void 0)});let C=()=>v?l?.attributes?.humidity!=null:!f||Jt(l);g("mdi:minus","Diminuer","Decrease",()=>M("down"),()=>h&&h.down!==h.value&&!d,C);let A=Qn(e);A.addEventListener("click",p),o.push(()=>{A.hidden=!C();let z=h?.value;A.textContent=z==null?"—":`${new Intl.NumberFormat(s.locale?.language||s.language,{maximumFractionDigits:10}).format(z)}${S()?` ${S()}`:""}`,ct(A,`${Ct(s,"Détails","Details")} · ${A.textContent}`)}),g("mdi:plus","Augmenter","Increase",()=>M("up"),()=>h&&h.up!==h.value&&!d,C)}else if(r==="cover"){let v=function(_){if(l?.attributes?.assumed_state)return!0;let S=O(l?.attributes?.current_position);return _?l?.state!=="opening"&&(S===null?l?.state!=="open":S<100):l?.state!=="closing"&&(S===null?l?.state!=="closed":S>0)},f=_=>Oe(l,_);g("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>v(!0),()=>f(1)),g("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>f(8)),g("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>v(!1),()=>f(2))}else if(r==="media"){let f=()=>l?.state==="playing",v=()=>["off","standby"].includes(l?.state),_=t.hide||{},S=()=>v()?"turn_on":"turn_off";g("mdi:power","Marche / arrêt","Power",()=>m(S()),null,()=>!_.power_button&&Oe(l,v()?128:256)),g("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!v(),()=>!_.previous_button&&Oe(l,16)),g("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!v(),()=>!_.next_button&&Oe(l,32));let M=()=>f()?Oe(l,1)?"media_pause":"media_stop":"media_play",C=g("mdi:play","Lecture","Play",()=>m(M()),()=>!v(),()=>!_.play_pause_button&&Oe(l,f()?4097:16384));o.push(()=>{let P=M(),b={media_pause:"pause",media_stop:"stop",media_play:"play"}[P];C.firstChild.icon=`mdi:${b}`;let T=P==="media_stop"?Ct(s,"Arrêter","Stop"):f()?"Pause":Ct(s,"Lecture","Play");ct(C,T)});let A=g("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!v(),()=>!_.volume_button&&Oe(l,8));o.push(()=>{let P=l?.attributes?.is_volume_muted===!0;A.firstChild.icon=P?"mdi:volume-off":"mdi:volume-high",A.setAttribute("aria-pressed",String(P)),P&&ct(A,Ct(s,"Rétablir le son","Unmute"))});let z=()=>!_.volume_button&&Oe(l,1024)&&!Oe(l,4);g("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!v(),z),g("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!v(),z);let u=document.createElement("input");u.type="range",u.min="0",u.max="100",u.step="1",e.append(u),u.addEventListener("change",()=>{m("volume_set",{volume_level:Number(u.value)/100})===!1&&(u.value=String(Math.round((O(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let P=O(l?.attributes?.volume_level);u.hidden=_.volume_button===!0||!Oe(l,4),u.disabled=c||v()||P===null,u.matches(":active")||(u.value=String(Math.round((P??0)*100))),ct(u,"Volume"),u.setAttribute("aria-valuetext",`${u.value} %`)})}else if(r==="select"){let f=Ke(n);e.append(f.el),o.push(()=>f.update(s,i,t.name,c,{...t,show_state:!0}))}return{update:x,dispose(){clearTimeout(d?.timer)}}}function oa(e,t,n){let{entity:i,min:a,max:r,step:o=1,end_value:s,unit:l=""}=t,c=y("div","range",e),d=H(t.color,"");d&&c.style.setProperty("--range-accent",d);let h=y("output","range-value",c),p=y("input","range-input",c),m=y("span","range-error",c);m.hidden=!0,m.setAttribute("role","alert"),p.type="range",p.min=a,p.max=s==null?r:r+o,p.step=o;let x,g,f=!1,v;function _(C){let A=C==null?"—":C===s?s:[C,l].filter(z=>z!=="").join(" ");c.style.setProperty("--range-fill",(Number(p.value)-a)/(Number(p.max)-a)*100+"%"),I(h,A),p.setAttribute("aria-valuetext",A)}let S=()=>s!=null&&Number(p.value)>r?s:p.value;function M(C){x=C;let A=x.states?.[i],z=A?.state;if(g!==void 0&&z===g&&(clearTimeout(v),g=void 0),p.disabled=!A||["unknown","unavailable"].includes(z)||g!==void 0,p.setAttribute("aria-label",t.label||A?.attributes?.friendly_name||i),g!==void 0||f)return;let u=z!=null&&z!==""&&Number.isFinite(Number(z));p.value=s!=null&&z===s?p.max:u?Math.min(Number(z),r):a,_(s!=null&&z===s||u?z:null)}p.addEventListener("input",()=>{f=!0,m.hidden=!0,_(S())});for(let C of["blur","pointercancel"])p.addEventListener(C,()=>{f=!1,M(x)});return p.addEventListener("change",()=>{f=!1;let C=S();if(C===x.states[i]?.state){M(x);return}let A=i.split(".")[0];if(fe(x,n,i,{action:"perform-action",perform_action:A+".set_value",target:{entity_id:i},data:{value:A==="input_text"?C:Number(C)}},p)===!1){M(x);return}g=C,p.disabled=!0,v=setTimeout(()=>{g=void 0,I(m,(x.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),m.hidden=!1,M(x)},8e3)}),{update:M,dispose(){clearTimeout(v)}}}var Yt=`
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
${lt}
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
`;var Zt=new WeakMap,Xt={action:"more-info"},sa={action:"none"},es=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function ts(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&es.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function ns(e,t){let{fill:n,entity:i}=t;if(!n||n.enabled===!1||!["none","toggle"].includes(Ut(t)))return null;let a=e.states?.[i],r=O(a?.state),o=n.reference_entity&&e.states?.[n.reference_entity],s=O(n.reference_entity?o?.state:n.max);return n.reference_entity&&(a?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||r===null||s===null||s<=0?null:Math.min(100,Math.max(0,r/s*100))}function is(e,t,n){if(!n||!t.includes("**")){I(e,t);return}if(e.dataset.boldText===t&&e.querySelector("strong"))return;e.dataset.boldText=t;let i=t.split(/(\*\*[^*]+\*\*)/g);e.replaceChildren(...i.map(a=>{if(!a.startsWith("**")||!a.endsWith("**"))return document.createTextNode(a);let r=y("strong");return r.textContent=a.slice(2,-2),r}))}function as(e,t,n,i,a,r){let o=n.entity||a.entity;if(n.type==="select"){let _=Ke(i);return e.append(_.el),_.el.dataset.pinIndex=String(r+1),_.el.dataset.classes=n.css_class||"",Number.isFinite(n.width)&&(_.el.style.maxWidth=n.width+"px"),_.el.classList.toggle("flat",n.show_background===!1),n.subtitle&&I(y("span","sub-detail",_.face),n.subtitle),S=>{_.el.hidden=!Pe(S,n.visibility,o),_.update(S,o,n.name,!1,n)}}let s=n.type==="mode_badge"&&a.show_icon!==!1,l=n.type==="switch",c=a.compact_mode==="metrics"&&!s&&!l&&!!n.entity&&n.show_state!==!1,d=y("button",s?"mode-badge":l?"switch":"sub",s?t:e);d.dataset.classes=n.css_class||"",d.dataset.pinIndex=String(r+1),Number.isFinite(n.width)&&(d.style.width=n.width+"px");let h=!l&&!s&&n.show_icon!==!1&&(n.icon||n.image||n.illustration||n.show_icon===!0||!n.show_state&&!n.name)?y("span","sub-icon",d):null,p=l?null:y("span",c?"measurement-label":"caption",d),m=c?y("span","measurement-reading",d):null,x=m&&y("span",null,m),g=m&&y("span","measurement-unit",m);d.classList.toggle("measurement",c);let f=!l&&!s&&n.subtitle?y("span","sub-detail",d):null;f&&I(f,n.subtitle);let v;return d.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&d.setAttribute("role","switch"),_=>{if(d.hidden=!Pe(_,n.visibility,o),d.hidden)return;let S=_.states?.[o],M=n.name??(n.show_name||s||c?S?.attributes?.friendly_name:"");s&&!n.name&&(M=S?.state==="on"?"Auto":S?.state==="off"?(_.language||"").startsWith("fr")?"Manuel":"Manual":"—");let C=n.show_state??(!h&&!M&&!l),A=n.show_name===!1?"":M,z;if(c){let w=Te(_,o,n.attribute,n.precision,n.fixed_precision),E=n.numeric_only&&!w.numeric;z=E?"—":w.text,I(p,A),p.hidden=!A,I(x,E?"—":w.value),I(g,w.unit),g.hidden=!w.unit||E}else z=C?Ue(_,o,n):"";let u=[A,z].filter(Boolean).join(" "),P=String(u||M||S?.attributes?.friendly_name||o||"—"),b=O(n.opacity);if(d.style.opacity=b===null?"":String(Math.max(0,Math.min(1,b))),l&&n.color&&d.style.setProperty("--switch-accent",H(n.color,"var(--accent)")),!l&&!s&&n.color&&(d.style.color=H(n.color,"")),!s&&!l&&n.show_background!==!1&&n.background&&(d.style.backgroundColor=H(n.background,"")),d.style.setProperty("--sub-border",H(n.border_color,"transparent")),d.setAttribute("aria-label",[P,n.subtitle].filter(Boolean).join(" · ")),d.title=P,p&&!c&&I(p,s?P.charAt(0):u),l&&d.setAttribute("aria-checked",String(S?.state==="on"||S?.state==="locked")),h){let w=[n.image,n.illustration,_.themes?.darkMode,n.icon||S?.attributes?.icon,S?.attributes?.entity_picture,!!S];(!v||w.some((E,L)=>E!==v[L]))&&(h.replaceChildren(Be(_,o,n)),v=w),h.firstChild?.localName==="ha-state-icon"&&(h.firstChild.hass=_,h.firstChild.stateObj=S),(n.color||n.icon_color||n.color_thresholds)&&(je(h,{...n,show_background:!1},_,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(d.style.backgroundColor=`color-mix(in srgb, ${h.style.color} 16%, var(--surface))`))}s&&n.background&&(d.style.backgroundColor=H(n.background,"")),s&&n.color&&(d.style.color=H(n.color,""));let T=l||s?{action:"toggle"}:o?Xt:sa;Q(d,_,i,o,{...n,tap_action:n.tap_action??T})}}function rs(e,t){let n=y("style");n.textContent=Yt;let i=y("ha-card"),a=t.compact_mode==="metrics";i.classList.toggle("compact-metrics",a),i.classList.toggle("commands-only",t.commands_only===!0),i.classList.toggle("presence-indicators",t.presence_indicators===!0),i.classList.toggle("controls-stacked",t.control_layout==="stacked"),i.classList.toggle("subs-below",t.sub_button_layout==="below"),i.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(i.classList.add("subs-columns"),i.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&i.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(n,i);let r=y("div","gauge",i),o=y("button","main",i),s=y("div","identity",i),l=y("span","icon-box",s),c=y(t.icon_actions?"button":"span","icon",l),d=y("span","words",s),h=y("span","name",d),p=y("button","secondary",d),m=t.tap_action?.action??t.tap_action??(t.entity?"more-info":"none");if(a&&["navigate","more-info"].includes(m)){let N=Y("mdi:chevron-right");N.className="compact-chevron",s.append(N)}let x=t.value_style==="button"&&!!t.entity,g=y(t.entity?"button":"span","value",i),f=y("span","reading",g),v=y("span","unit",g),_=y("div","subs",i),S=y("div","controls",i);t.sub_buttons_position==="end"&&i.append(_);let M=t.range&&oa(i,t.range,e.host);i.classList.toggle("has-range",!!M);let C=Gt(S,t,e.host),A=(t.sub_buttons??[]).filter(Boolean),z=new Map;function u(N){if(!N)return _;if(!z.has(N)){let F=y("div","lane",_);F.dataset.group=N,z.set(N,F)}return z.get(N)}let P=A.map((N,F)=>as(u(N.group_name),l,N,e.host,t,F)),b=me(t),T,w,E={root:e,config:t,card:i,update:L,dispose(){C.dispose(),M?.dispose()}};function L(N){let F=t.entity,U=N.states?.[F],X=Ut(t),q=t.compact_mode==="value",D=t.name??U?.attributes?.friendly_name??F??"—",ee=!!F||[t.tap_action,t.hold_action,t.double_tap_action].some(Boolean),he=t.tap_action??(F?Xt:sa);o.hidden=!ee||t.presence_indicators===!0,o.setAttribute("aria-label",String(D)),Q(o,N,e.host,F,{...t,tap_action:he}),i.style.setProperty("--accent",H(t.color)),i.dataset.controlKind=X,i.classList.toggle("no-hover",t.hover===!1),i.classList.toggle("tinted",String(t.color_background).toLowerCase()==="true"),i.style.borderColor=H(t.border_color,"");let te=O(t.flat_button_padding);te!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,te))}px`);let K=ns(N,t);r.hidden=K===null,K!==null&&i.style.setProperty("--fill",`${K}%`),h.hidden=t.show_name===!1,h.classList.toggle("two-lines",t.name_lines===2||!q),I(h,String(D));let oe=Te(N,F,t.attribute,t.precision);if(t.state!=null){let Z=String(t.state),ne=Z.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);oe={text:Z,value:ne?ne[1].trim():Z,unit:ne?.[2]||"",numeric:O(Z)!==null||!!ne}}g.hidden=!q||t.show_state===!1||["number","climate","humidity"].includes(X)||!F&&t.state==null,g.classList.toggle("button",x),g.classList.toggle("flat",t.value_background===!1),g.classList.toggle("textual",!oe.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(oe.value)),F&&(Q(g,N,e.host,F,{tap_action:Xt}),g.setAttribute("aria-label",`${D} · ${oe.text}`)),I(f,oe.value),I(v,oe.unit),v.hidden=!oe.unit;let ie=qe(N,t.secondary,F);t.secondary==null&&!q&&t.show_state!==!1&&(F||t.state!=null)&&(ie.text=X==="media"&&U?.attributes?.media_title?[U.attributes.media_title,U.attributes.media_artist].filter(Boolean).join(" · "):oe.text),p.hidden=!ie.text,p.classList.toggle("multiline",t.multiline===!0||q&&t.secondary!=null&&t.multiline!==!1),p.classList.toggle("action",!!ie.entity),p.tabIndex=ie.entity?0:-1,ie.entity&&Q(p,N,e.host,ie.entity,{tap_action:Xt}),is(p,ie.text,t.secondary_bold);let j=U?.attributes?.[t.secondary_swatch_attribute];if(t.secondary_swatch_attribute&&ie.text&&!["unknown","unavailable"].includes(U?.state)&&U?.attributes?.[t.secondary_swatch_empty_attribute]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(j)&&!(j.length===9&&j.endsWith("00"))){let Z=y("span","secondary-swatch");Z.style.backgroundColor=j.slice(0,7),p.querySelector(".secondary-swatch")?.remove(),p.prepend(Z)}else p.querySelector(".secondary-swatch")?.remove();s.hidden=!!t.commands_only||t.presence_indicators===!0,t.icon_actions&&(c.setAttribute("aria-label",t.icon_actions.label||D),Q(c,N,e.host,F,t.icon_actions));let W=[!!U,U?.attributes?.entity_picture,U?.attributes?.icon,N.themes?.darkMode];(!T||W.some((Z,ne)=>Z!==T[ne]))&&(c.replaceChildren(Be(N,F,t)),T=W),c.firstChild?.localName==="ha-state-icon"&&(c.firstChild.hass=N,c.firstChild.stateObj=U);let $=t.icon_rgb&&st(U),ae=$?"rgb("+$.join(", ")+")":void 0;je(c,ae?{...t,color:ae,icon_color:ae}:ts(t,U,X),N,F),c.style.stroke=t.icon_rgb_outline&&$&&na($)?"var(--primary-text-color)":"",c.style.strokeWidth=c.style.stroke?"1.5px":"",c.hidden=t.show_icon===!1,w?.remove(),w=ue(N,t,b),w?(l.append(w),l.style.minWidth=c.hidden?"16px":""):l.style.minWidth="",l.hidden=c.hidden&&!w;for(let Z of P)Z(N);for(let Z of z.values())Z.hidden=![...Z.children].some(ne=>!ne.hidden);_.hidden=![..._.children].some(Z=>!Z.hidden),M?.update(N),C.update(N),_e(i,N,t,b),t.commands_only&&Qe(E,!_.hidden||e.host.editMode||e.host.preview)}return E}function Qt(e,t,n){let i=Zt.get(e);if(!i||i.config!==t||i.card.parentNode!==e){let a=i?.ownsHidden;i?.dispose(),i=rs(e,t),i.ownsHidden=a,Zt.set(e,i),a&&!t.commands_only&&Qe(i,!0)}i.update(n)}function en(e){let t=Zt.get(e);t&&Qe(t,!0),t?.dispose(),Zt.delete(e)}var tn=10;function dt(e){let t=y("div","scale",e),n=y("div","ticks",t);n.setAttribute("aria-hidden","true");let i=y("div","graduations",n),a=Array.from({length:tn+1},(o,s)=>{let l=y("span","mark",i);return l.style.setProperty("--mark",s/tn*100+"%"),l.toggleAttribute("data-major",s%(tn/2)===0),l});y("span","knob",n);let r=y("input","ruler",t);return r.type="range",{scale:t,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o));let c=Number(r.min),d=Number(r.max),h=Math.min(1,Math.max(0,(o-c)/(d-c)));t.style.setProperty("--position",h*100+"%"),a.forEach((p,m)=>p.toggleAttribute("data-reached",m/tn<=h)),r.setAttribute("aria-valuetext",s)}}}function nn(e,t,n,i){let a=i.mode_badge,r=a?.tap_action,o=typeof r=="string"?r:r?.action,s=y("span","mode-badge",t),l=o&&o!=="none"?y("button","mode-toggle",e):null;return s.setAttribute("role","img"),l&&s.setAttribute("aria-hidden","true"),(c,d,h=!1)=>{let p=String(a?.state??c.states?.[i.automation_entity]?.state??"").trim().toLowerCase(),m=p==="on"||p==="auto",x=["off","manuel","manual"].includes(p);if(s.hidden=!m&&!x||h&&!a,l&&(l.hidden=s.hidden),s.hidden)return;let g=m?d?"Automatique":"Automatic":d?"Manuel":"Manual";if(s.dataset.auto=String(m),I(s,m?"A":"M"),s.setAttribute("aria-label",g),l){let f=d?"Basculer le mode":"Switch mode";l.setAttribute("aria-label",`${g} · ${f}`),l.title=l.getAttribute("aria-label"),Q(l,c,n,i.automation_entity||i.entity,{tap_action:r})}}}var os=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],da=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),la=new Map([...da.keys()].map((e,t)=>[e,t])),ca=e=>la.get(e.toLowerCase())??la.size;function ss(e){return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.trim()))].sort((t,n)=>ca(t)-ca(n)):[]}function ua(e,t,n){let i=y("div","climate-footer",e),a=y("div","hvac-modes",i);a.setAttribute("role","group");let r=os.map(([T,w,E,L])=>{let N=y("button","hvac-mode-button",a);N.dataset.mode=T,N.append(Y(L));let F=y("span",null,N);return N.addEventListener("click",()=>P("hvac_mode",T,N)),{mode:T,fr:w,en:E,button:N,label:F}}),o=y("div","fan-footer",i);o.setAttribute("role","group");let s=y("span","fan-label",o);s.append(Y("mdi:fan"));let l=y("span",null,s),c=y("div","fan-stepper",o),d=y("button","fan-step",c);d.append(Y("mdi:minus"));let h=y("output","fan-level",c),p=y("span","fan-value",h),m=y("span","fan-bars",h);m.setAttribute("aria-hidden","true");let x=Array.from({length:3},()=>y("span",null,m)),g=y("button","fan-step",c);g.append(Y("mdi:plus"));let f,v,_,S,M,C,A,z=T=>T==="hvac_mode"?v?.state:v?.attributes?.fan_mode;function u(){clearTimeout(A),C=void 0}function P(T,w,E){let L=z(T);if(E.disabled||!w||w===L||C)return;C={key:T,previous:L},A=setTimeout(()=>{u(),b()},5e3),fe(f,t,n,{action:"perform-action",perform_action:`climate.set_${T}`,target:{entity_id:n},data:{[T]:w}},E)===!1&&u(),b()}function b(){let T=z("hvac_mode"),w=v?.attributes?.hvac_modes;a.setAttribute("aria-label",S?"Mode de la climatisation":"HVAC mode");for(let{mode:D,fr:ee,en:he,button:te,label:K}of r)te.hidden=!Array.isArray(w)||!w.includes(D),te.disabled=!_||!!C||te.hidden,te.setAttribute("aria-pressed",String(T===D)),I(K,S?ee:he);a.hidden=r.every(({button:D})=>D.hidden);let E=S?"Ventilation":"Fan speed",L=z("fan_mode"),N=M.indexOf(L),F=da.get(String(L).toLowerCase()),U=M.filter(D=>D.toLowerCase()!=="auto"),X=Math.round((U.indexOf(L)+1)/Math.max(1,U.length)*x.length),q=!_||T==="off"||!!C;o.hidden=!M.length,o.setAttribute("aria-label",E),o.toggleAttribute("data-disabled",!_||T==="off"),I(l,E),I(p,_?F?.[S?0:1]??L??"—":"—"),x.forEach((D,ee)=>D.toggleAttribute("data-filled",_&&ee<X)),d.setAttribute("aria-label",S?"Réduire la ventilation":"Decrease fan speed"),g.setAttribute("aria-label",S?"Augmenter la ventilation":"Increase fan speed"),d.disabled=q||N<=0,g.disabled=q||N>=M.length-1,i.hidden=a.hidden&&o.hidden}return d.addEventListener("click",()=>P("fan_mode",M[M.indexOf(z("fan_mode"))-1],d)),g.addEventListener("click",()=>P("fan_mode",M[M.indexOf(z("fan_mode"))+1],g)),{update(T,w,E,L){f=T,v=w,_=E,S=L,M=ss(v?.attributes?.fan_modes),C&&(!_||z(C.key)!==C.previous)&&u(),b()},dispose:u}}var ii=135,ut=36;function an(e){let t=y("div","scale dial-scale",e),n=y("div","ticks dial-ticks",t);n.setAttribute("aria-hidden","true");let i=Array.from({length:ut+1},(a,r)=>{let o=y("span","dial-mark",n);return o.style.setProperty("--dial-rotation",String(2*r/ut-1)),o.toggleAttribute("data-major",r%6===0),o});return{scale:t,ticks:n,paintDial(a){i.forEach((r,o)=>r.toggleAttribute("data-reached",a!==null&&o/ut<=a))}}}var rn=`
.dial-scale { position:absolute; inset:0; height:auto; margin:0; z-index:1; border-radius:50% }
.dial-ticks { position:absolute; inset:0; pointer-events:none; direction:ltr }
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit {
  position:absolute; inset:0; transform:rotate(calc(var(--dial-rotation,0) * var(--dial-sweep,${ii}deg)));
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
`;var pa=(e,t)=>Math.max(-t,Math.min(t,e)),ma=e=>Array.from({length:ut+1},(t,n)=>{let i=2*Math.PI*n/ut;return`${50+e*Math.cos(i)}% ${50+e*Math.sin(i)}%`}),ls=`polygon(evenodd,${[...ma(50),...ma(27.5)].join(",")})`;function ha(e,t){let n=y("div","dial-meter",e),i=y("div","dial-face",n),{scale:a,ticks:r,paintDial:o}=an(i),s=y("span","dial-orbit",r);y("span","dial-knob",s);let l=y("input","ruler dial-input",a);l.type="range";let c=y("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=ls,c.addEventListener("click",x=>x.stopPropagation());let d;function h(){let x=d?.id;d=void 0,x!=null&&c.hasPointerCapture(x)&&c.releasePointerCapture(x)}function p(x){let g=i.getBoundingClientRect(),f=x.clientX-g.left-g.width/2,v=x.clientY-g.top-g.height/2;return{angle:Math.atan2(f,-v)*180/Math.PI,distance:Math.hypot(f,v)/(g.width/2)}}function m(){let x=Number(l.min),g=Number(l.max),{rotation:f,sweep:v}=d;l.valueAsNumber=x+(f+v)/(2*v)*(g-x),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",x=>{if(l.disabled||!x.isPrimary||x.button!==0)return;x.preventDefault();let{angle:g,distance:f}=p(x);if(f<.55||f>1.16)return;l.focus({preventScroll:!0}),c.setPointerCapture(x.pointerId);let v=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||ii;d={id:x.pointerId,angle:g,sweep:v,rotation:pa(g,v)},m()}),c.addEventListener("pointermove",x=>{if(l.disabled||d?.id!==x.pointerId)return;let{angle:g,distance:f}=p(x);if(f<.35)return;let v=(g-d.angle+540)%360-180;d.rotation=pa(d.rotation+v,d.sweep),d.angle=g,m()}),c.addEventListener("pointerup",x=>{d?.id===x.pointerId&&(h(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",h);for(let x of["pointercancel","lostpointercapture"])c.addEventListener(x,g=>{d?.id===g.pointerId&&(h(),t())});return{face:i,scale:a,input:l,setBounds(x,g,f){h(),l.min=String(x),l.max=String(g),l.step=String(f)},paint(x,g,f){f||(l.value=String(x));let v=Number(l.min),_=Number(l.max),S=Math.max(0,Math.min(1,(x-v)/(_-v)));s.style.setProperty("--dial-rotation",String(2*S-1)),o(S),l.setAttribute("aria-valuetext",g)}}}var pt=`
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
`;var mt="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",fa=pt+rn+`
ha-card {
  --heating-tone:light-dark(#a64239,#ec9382); --cooling-tone:light-dark(#26679d,#8fbfe4);
  --control-surface:color-mix(in srgb,var(--ink) 4%,var(--surface));
}
ha-card[data-state=heating] { --device-tone:var(--heating-tone) }
ha-card[data-state=cooling] { --device-tone:var(--cooling-tone) }
ha-card[data-state=idle] { --device-tone:light-dark(#267060,#75b9a7) }
.current { color:var(--quiet); font-size:var(--signature-caption-font-size,11px); font-weight:400; line-height:1; white-space:nowrap }
.step ha-icon { transform:translateY(-5px) }
${mt} { position:relative; isolation:isolate; --mdc-icon-size:16px }
${mt}::before {
  content:""; position:absolute; inset:0 4px; z-index:-1;
  box-sizing:border-box; max-width:36px; height:32px; margin:auto; border-radius:9px; background:var(--control-surface);
}
${mt}:active { background:transparent }
${mt}:active::before { background:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
${mt} ha-icon { transform:none }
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
  ${mt}::before { border:1px solid ButtonText }
}
`;var on=new WeakMap,ga=new Set(["unavailable","unknown"]),cs=new Set(["heating","preheating"]);function ds(e,t){let n=e.host,i=t.entity,a=me(t),r=y("style");r.textContent=fa;let o=y("ha-card","thermostat");e.replaceChildren(r,o);let s=y("div","heading-row",o),l=y("button","heading",s),c=y("span","icon-box",l),d=Y("mdi:radiator");y("span","icon",c).append(d);let h=nn(s,c,n,t),p=t.variant==="dial",m=p?y("div","dial-controls",o):o,x=p?ha(m,ae):null;o.toggleAttribute("data-dial",p);let g=y("span","name",l),f=p?m:y("div","controls",o),v=y("button","step decrease",f);v.append(Y("mdi:minus"));let _=y("div","readings",x?.face??f),S=y("output","setpoint",_),M=y("span","reading",S),C=y("span","unit",S),A=y("span","current",_),z=y("button","step increase",f);z.append(Y("mdi:plus"));let u=x??dt(o),{scale:P,input:b}=u,T=t.climate_controls?ua(o,n,i):null,w,E,L,N,F,U,X,q,D,ee,he=(t.mode_buttons??[]).flatMap(({name:ne,state:de,tap_action:se},be)=>{let ye=String(ne??"").trim(),k=String(de??"").trim(),R=typeof se=="string"?se:se?.action;return!ye||!k||!R||R==="none"?[]:[{label:ye,state:k,action:se,index:be}]}),te=he.length?y("div","mode-footer",o):null,K=te&&y("div","mode-controls",te);K?.setAttribute("role","group");let oe=he.map(({label:ne,state:de,action:se,index:be})=>{let ye=y("button","mode-button",K);return ye.dataset.pinIndex=be+1,I(y("span",null,ye),ne),ye.addEventListener("click",()=>{ye.disabled||ye.getAttribute("aria-pressed")==="true"||fe(w,n,i,se,ye)}),{button:ye,state:de}}),ie;function j(){let ne=ee??q??L,de=ne==null?"—":U(ne);I(M,de),I(C,ne==null?"":N),S.setAttribute("aria-label",ne==null?"—":`${de} ${N}`);let se=q!=null;v.disabled=!E||se||E.down===E.value,z.disabled=!E||se||E.up===E.value,P.hidden=!E||E.min===E.max,b.disabled=P.hidden||se,!P.hidden&&u.paint(ne,`${de} ${N}`,ee!=null)}function W(){clearTimeout(D),q=void 0}function $(ne,de){if(ee=void 0,!E||q!=null||!Number.isFinite(ne)||ne===E.value||ne<E.min||ne>E.max){j();return}fe(w,n,i,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:i},data:{temperature:ne}},de)!==!1&&(q=ne,D=setTimeout(()=>{W(),j()},5e3)),j()}v.addEventListener("click",()=>$(E?.down,v)),z.addEventListener("click",()=>$(E?.up,z)),b.addEventListener("input",()=>{!E||q!=null||!Number.isFinite(b.valueAsNumber)||(ee=b.valueAsNumber,j())}),b.addEventListener("change",()=>$(b.valueAsNumber,b));function ae(){ee=void 0,j()}b.addEventListener("blur",ae),b.addEventListener("pointercancel",ae);function Z(ne){w=ne;let de=w.states?.[i],se=de?.attributes??{},be=!!de&&!ga.has(de.state),ye=w.locale?.language||w.language||"en",k=ye.startsWith("fr"),R=N;N=w.config?.unit_system?.temperature||"°C",(!F||ie!==ye||N!==R)&&(F=new Intl.NumberFormat(ye,{maximumFractionDigits:2}).format,U=x&&N==="°C"?new Intl.NumberFormat(ye,{minimumFractionDigits:1,maximumFractionDigits:2}).format:F,ie=ye);let G=E;E=ei(de,N),!E||R!==N||G?.min!==E.min||G?.max!==E.max||G?.step!==E.step?(ee=void 0,W(),E&&u.setBounds(E.min,E.max,E.step)):G.value!==E.value&&W(),L=be&&Jt(de)?O(se.temperature):null;let J=String(t.name||se.friendly_name||i||"Thermostat");I(g,J),l.disabled=!i,l.setAttribute("aria-label",J),Q(l,w,n,i,{...t,tap_action:t.tap_action??{action:"more-info"}}),b.setAttribute("aria-label",(k?"Consigne":"Setpoint")+" · "+J),v.setAttribute("aria-label",k?"Diminuer la consigne":"Decrease setpoint"),z.setAttribute("aria-label",k?"Augmenter la consigne":"Increase setpoint");let pe=!be||de.state==="off"?"off":cs.has(se.hvac_action)?"heating":se.hvac_action==="cooling"?"cooling":"idle";o.dataset.state=pe,typeof w.themes?.darkMode=="boolean"&&(o.style.colorScheme=w.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",H(t.color,"")),d.style.color=H(t.icon_color,""),d.icon=t.icon||se.icon||(pe==="heating"?"mdi:fire":pe==="cooling"?"mdi:snowflake":"mdi:radiator");let ve=be?O(se.current_temperature):null;if(A.hidden=ve==null,ve!=null){I(A,`${F(ve)}°`);let Ee=k?"Température actuelle":"Current temperature";A.setAttribute("aria-label",`${Ee} · ${F(ve)} ${N}`),A.title=A.getAttribute("aria-label")}if(h(w,k,!!K),T?.update(w,de,be,k),K){let Ee=w.states?.[t.mode_entity||t.automation_entity||i],We=String(t.mode_state??Ee?.state??"").trim(),Me=We!==""&&!ga.has(We);K.setAttribute("aria-label",k?"Mode du thermostat":"Thermostat mode");for(let{button:Re,state:we}of oe)Re.disabled=!be||!Me,Re.setAttribute("aria-pressed",String(be&&Me&&we===We))}X?.remove(),X=ue(w,t,a),X&&c.append(X),_e(o,w,t,a),j()}return{config:t,card:o,update:Z,dispose(){W(),T?.dispose()}}}function ba(e,t,n){let i=on.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=ds(e,t),on.set(e,i)),i.update(n)}function xa(e){on.get(e)?.dispose(),on.delete(e)}var ya=pt+`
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
`;var sn=new WeakMap,us=1,ps=2,ms=4,hs=8,fs=new Set(["unavailable","unknown"]),ai={open_cover:{direction:"opening",state:"open",end:100,feature:us},close_cover:{direction:"closing",state:"closed",end:0,feature:ps}};function gs(e){let t=e?.state??"unavailable",n=!!e&&!fs.has(t),i=e?.attributes,a=O(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,o=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:o,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(o&ms)}}function ri(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var bs={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function xs(e){let t=y("div","illustrated-cover",e),n=y("div","window-frame",t),i=y("div","window-glass",n);i.setAttribute("aria-hidden","true"),y("span","window-bar",i),y("span","window-slats",i);let a=y("div","scale window-scale",n),r=y("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o)),r.setAttribute("aria-valuetext",s)}}}function ys(e,t){let n=e.host,i=t.entity,a=me(t),r=y("style");r.textContent=ya;let o=y("ha-card","cover");e.replaceChildren(r,o);let s=y("div","heading-row",o),l=y("button","heading",s),c=y("span","icon-box",l),d=Y("mdi:window-shutter");y("span","icon",c).append(d);let h=nn(s,c,n,t),p=y("span","words",l),m=y("span","name",p),x=y("span","subtitle",p),g=t.variant==="illustrated"?xs(o):null;o.toggleAttribute("data-illustrated",!!g);let f=y("div","controls",o),v=y("button","step",f);v.append(Y("mdi:chevron-down"));let _=y("button","position",f),S=y("span","setpoint",_),M=y("span","reading",S),C=y("span","unit",S),A=Y("mdi:stop");A.classList.add("stop"),_.append(A);let z=y("button","step",f);z.append(Y("mdi:chevron-up"));let u=g??dt(o),{scale:P,input:b}=u;u.setBounds(0,100,1);let T,w,E,L,N,F,U;function X(){let K=U??N?.position??w.position,oe=K!=null?`${K} %`:bs[w.state]?.[E?0:1]??"—";if(I(M,K??oe),I(C,K==null?"":"%"),S.toggleAttribute("data-text",K==null),o.toggleAttribute("data-open",K>0||w.moving||w.state==="open"),o.toggleAttribute("data-moving",w.moving),o.toggleAttribute("data-ruler",w.positionControl),g){let j=K??(w.state==="open"?100:w.state==="closed"?0:null);g.frame.toggleAttribute("data-position-known",j!=null),g.frame.style.setProperty("--opening",`${j??100}%`)}z.disabled=!!N||!ri(w,ai.open_cover),v.disabled=!!N||!ri(w,ai.close_cover);let ie=w.moving&&!!(w.features&hs);A.hidden=!ie,_.disabled=!ie||N?.service==="stop_cover",_.setAttribute("aria-label",ie?`${E?"Arrêter":"Stop"} · ${oe}`:oe),P.hidden=!w.positionControl,b.disabled=P.hidden||!!N,P.hidden||u.paint(K,oe,U!=null)}function q(){clearTimeout(F),N=void 0}function D(K,oe,ie){U=void 0,fe(T,n,i,{action:"perform-action",perform_action:`cover.${K}`,target:{entity_id:i},...ie==null?{}:{data:{position:ie}}},oe)!==!1&&(q(),N={service:K,position:ie,before:w},F=setTimeout(()=>{q(),X()},5e3)),X()}function ee(K,oe){let ie=ai[K];N||!ri(w,ie)||(w.features&ie.feature?D(K,oe):D("set_cover_position",oe,ie.end))}v.addEventListener("click",()=>ee("close_cover",v)),z.addEventListener("click",()=>ee("open_cover",z)),_.addEventListener("click",()=>{_.disabled||D("stop_cover",_)}),b.addEventListener("input",()=>{b.disabled||!Number.isInteger(b.valueAsNumber)||(U=b.valueAsNumber,X())}),b.addEventListener("change",()=>{let K=b.valueAsNumber;!b.disabled&&Number.isInteger(K)&&K>=0&&K<=100&&(K!==w.position||w.moving)?D("set_cover_position",b,K):he()});function he(){U=void 0,X()}b.addEventListener("blur",he),b.addEventListener("pointercancel",he);function te(K){T=K;let oe=T.states?.[i];if(w=gs(oe),w.positionControl||(U=void 0),N){let{service:j,before:W}=N;(!w.available||w.features!==W.features||w.state!==W.state||j!=="stop_cover"&&w.position!==W.position)&&q()}E=(T.locale?.language||T.language||"").startsWith("fr");let ie=String(t.name||oe?.attributes?.friendly_name||i||(E?"Volet":"Cover"));I(m,ie),I(x,t.subtitle),x.hidden=!t.subtitle,l.disabled=!i,l.setAttribute("aria-label",[ie,t.subtitle].filter(Boolean).join(" · ")),Q(l,T,n,i,{...t,tap_action:t.tap_action??{action:"more-info"}}),b.setAttribute("aria-label",`Position · ${ie}`),v.setAttribute("aria-label",E?"Fermer":"Close"),z.setAttribute("aria-label",E?"Ouvrir":"Open"),typeof T.themes?.darkMode=="boolean"&&(o.style.colorScheme=T.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",H(t.color,"")),d.style.color=H(t.icon_color,""),d.icon=t.icon||oe?.attributes?.icon||(w.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),h(T,E),L?.remove(),L=ue(T,t,a),L&&c.append(L),_e(o,T,t,a),X()}return{config:t,card:o,update:te,dispose:q}}function va(e,t,n){let i=sn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=ys(e,t),sn.set(e,i)),i.update(n)}function wa(e){sn.get(e)?.dispose(),sn.delete(e)}var _a=pt+`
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
`;var cn=new WeakMap,si={action:"more-info"},vs={tap_action:{action:"toggle"},hold_action:si},ka=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],ln=e=>!!e&&!["unknown","unavailable"].includes(e.state),oi=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function Aa(e){let t=y("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,o)=>{t.disabled=!ln(r),t.setAttribute("aria-label",o),t.setAttribute("aria-checked",String(r?.state==="on")),Q(t,n,i,a,vs)}}function ws(e,t,n){let i=y("section","light",e),a=y("div","device-row",i),r=y("button","heading",a),o=Y("mdi:lightbulb-outline");y("span","icon",r).append(o);let s=y("span","name",r),l=y("div","palette",a),c=Aa(a);l.setAttribute("role","group");let d,h,p=oi(ka[2][2]);function m(f,v){!ln(h)||!Vt(h)||fe(d,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:f}},v)}let x=ka.map(([f,v,_])=>{let S=y("button","swatch",l),M=oi(_);return S.style.setProperty("--swatch",M),S.addEventListener("click",()=>m(_,S)),{button:S,hex:M,fr:f,en:v}}),g=y("input","color-picker",y("label","swatch custom-color",l));return g.type="color",g.value=p,g.addEventListener("change",()=>{let f=g.value.slice(1).match(/../g).map(v=>Number.parseInt(v,16));m(f,g),g.value=p}),(f,v)=>{d=f;let _=h;h=d.states?.[n];let S=v?"Lumière":"Light",M=st(h),C=M&&oi(M);h!==_&&C&&(p=C,g.value=C);let A=h?.state==="on";i.style.setProperty("--tone",A?C||"var(--yellow-color,#d89a43)":"var(--quiet)"),o.icon=A?"mdi:lightbulb-on":"mdi:lightbulb-outline",I(s,S),Q(r,d,t,n,{tap_action:si}),c(d,t,n,h,S),l.hidden=!Vt(h),l.setAttribute("aria-label",v?"Couleurs de la lumière":"Light colors");for(let{button:z,hex:u,fr:P,en:b}of x)z.disabled=!ln(h),z.setAttribute("aria-label",v?P:b),z.setAttribute("aria-pressed",String(C===u));g.disabled=!ln(h),g.setAttribute("aria-label",v?"Choisir une autre couleur":"Choose another color")}}function _s(e,t){let n=e.host,i=t.entity,a=me(t),r=y("style");r.textContent=_a;let o=y("ha-card","humidifier");e.replaceChildren(r,o);let s=y("div","device-row",o),l=y("button","heading",s),c=y("span","icon-box",l),d=Y("mdi:air-humidifier");y("span","icon",c).append(d);let h=y("span","name",l),p=Aa(s),m=y("output","setpoint",o),x=y("span","",m);I(y("span","unit",m),"%");let g=dt(o),{scale:f,input:v}=g,_=y("div","bounds",o);_.setAttribute("aria-hidden","true");let S=y("span","",_),M=y("span","",_),C=t.light_entity&&ws(o,n,t.light_entity),A,z,u,P,b,T,w,E,L=q=>`${T(q)} %`;function N(){let q=u??P??z?.value;m.hidden=q==null,q!=null&&I(x,T(q));let D=!!z&&z.min<z.max;f.hidden=_.hidden=!D,v.disabled=!D||P!=null,D&&(I(S,L(z.min)),I(M,L(z.max)),g.paint(q,L(q),u!=null))}function F(){clearTimeout(b),P=void 0}v.addEventListener("input",()=>{v.disabled||!Number.isFinite(v.valueAsNumber)||(u=v.valueAsNumber,N())}),v.addEventListener("change",()=>{let q=v.valueAsNumber;u=void 0,!v.disabled&&Number.isFinite(q)&&q!==z.value&&q>=z.min&&q<=z.max&&fe(A,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:q}},v)!==!1&&(P=q,b=setTimeout(()=>{F(),N()},5e3)),N()});let U=()=>{u=void 0,N()};v.addEventListener("blur",U),v.addEventListener("pointercancel",U);function X(q){A=q;let D=A.states?.[i],ee=A.locale?.language||A.language||"en",he=ee.startsWith("fr");w!==ee&&(w=ee,T=new Intl.NumberFormat(w,{maximumFractionDigits:2}).format);let te=t.name||D?.attributes?.friendly_name||i||(he?"Humidificateur":"Humidifier");I(h,te),l.disabled=!i,Q(l,A,n,i,{...t,tap_action:t.tap_action??si}),p(A,n,i,D,te);let K=he?"Consigne d’humidité":"Target humidity";m.setAttribute("aria-label",K),v.setAttribute("aria-label",K),d.icon=t.icon||D?.attributes?.icon||(D?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),o.toggleAttribute("data-on",D?.state==="on"),typeof A.themes?.darkMode=="boolean"&&(o.style.colorScheme=A.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",H(t.color,"")),d.style.color=H(t.icon_color,"");let oe=z;z=ti(D),!z||oe?.min!==z.min||oe?.max!==z.max||oe?.step!==z.step?(u=void 0,F(),z&&g.setBounds(z.min,z.max,z.step)):oe.value!==z.value&&F(),C?.(A,he),E?.remove(),E=ue(A,t,a),E&&c.append(E),_e(o,A,t,a),N()}return{config:t,card:o,update:X,dispose:F}}function Sa(e,t,n){let i=cn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=_s(e,t),cn.set(e,i)),i.update(n)}function Ca(e){cn.get(e)?.dispose(),cn.delete(e)}var dn=`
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
`;function un(e,t){if(!t.length)return[];let n=y("div","reading-sections",e);return t.map(i=>{let a=y(i.collapsible?"details":"section","reading-section",n);a.classList.toggle("section-inline",i.layout==="inline");let r=y(i.collapsible?"summary":"h3","section-title",a),o=y("span",null,r);i.collapsible?(r.classList.add("section-summary"),r.append(Y("mdi:chevron-right"))):r.hidden=!i.name;let s=y("div","section-items",a),l=i.items.map(c=>{let d=y(c.tap_action?"button":"div","section-reading",s),h=y("span","reading-dot",d);h.setAttribute("aria-hidden","true");let p=y("span","reading-name",d),m=y("span","reading-state",d);return c.tap_action&&!c.entity&&(d.classList.add("reading-action"),d.append(Y("mdi:chevron-right"))),{row:d,dot:h,name:p,value:m}});return{title:o,rows:l}})}function ks(e,t,n){if(t.state!=null)return t.state;if(!t.entity)return"";let i=e.states[t.entity],a=t.attribute?i?.attributes[t.attribute]:i?.state;if(a==null||["unknown","unavailable"].includes(a))return"—";let r=Te(e,t.entity,t.attribute,t.precision??n,t.fixed_precision);return r.numeric?[r.value,t.unit??r.unit].filter(Boolean).join(" "):r.text}function pn(e,t,n,i){e.forEach(({title:a,rows:r},o)=>{let s=t.sections[o];I(a,s.name),r.forEach(({row:l,dot:c,name:d,value:h},p)=>{let m=s.items[p],x=n.states[m.entity],g=m.name??(m.state==null?x?.attributes.friendly_name??m.entity:""),f=ks(n,m,t.precision??1);I(d,g),d.hidden=!g,I(h,f),h.hidden=f==null||f==="",c.hidden=!m.color,m.color&&l.style.setProperty("--reading-tone",H(m.color,"var(--quiet)")),m.tap_action&&Q(l,n,i,m.entity,m)})})}var As=rn+dn+`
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
`,za=new WeakMap,li=e=>e&&(e.action??e)!=="none";function Ea(e,t){if(li(t))return y("button","measure-action",e)}function Ma(e,t,n,i,a,r,o){e&&(e.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),Q(e,t,n,i,{tap_action:a}))}function Ss(e,t){let n=y("style");n.textContent=As;let i=y("ha-card");e.replaceChildren(n,i);let a=y("div","heading",i),r=[t.tap_action,t.hold_action,t.double_tap_action].some(li),o=y(r?"button":"div","identity",a),s=y("span","icon",o),l=Y("mdi:gauge");s.append(l);let c=y("span",null,o),d=y("span","name",c),h=y("span","subtitle",c),p=y(li(t.badge?.tap_action)?"button":"span","badge",a),m=y("div","gauge-area",i),x=y("div","gauge",m),g=Ea(m,t.value_tap_action),f=y("div","face",x),{paintDial:v}=an(f),_=y("div","reading",f),S=y("span","label",_),M=y("div","number",_),C=y("span",null,M),A=y("span","unit",M),z=y("div","bounds",x),u=y("span",null,z),P=y("span",null,z),b=y("dl","measurements",i),T=(t.information??[]).map(E=>{let L=y("div",null,b),N=y("dt","measurement-name",L),F=y("dd","measurement-value",L);return{description:N,value:y("span",null,F),unit:y("span","unit",F),action:Ea(L,E.tap_action)}});b.hidden=!T.length;let w=un(i,t.sections??[]);return{config:t,card:i,identity:o,icon:s,glyph:l,name:d,subtitle:h,badge:p,gauge:x,paintDial:v,label:S,value:C,unit:A,lower:u,upper:P,gaugeAction:g,measurements:T,sections:w}}function La(e,t,n,i){let a=Te(t,n.entity,n.attribute,i,n.fixed_precision);I(e.value,a.numeric?a.value:"—");let r=a.numeric?n.unit??a.unit:"";return I(e.unit,r),r}function Na(e,t,n,i){let a=za.get(e);(!a||a.config!==i)&&(a=Ss(e,i),za.set(e,a));let r=n.states[t.entity],o=r?.attributes.friendly_name??t.entity,s=(n.language||n.locale?.language||"").startsWith("fr"),l=t.name||o||(s?"Jauge":"Gauge"),c=t.label||o||l;a.card.style.setProperty("--tone",H(t.color)),a.glyph.icon=t.icon||r?.attributes.icon||"mdi:gauge",I(a.name,l),I(a.subtitle,t.subtitle),a.subtitle.hidden=!t.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let d=ue(n,t);d&&a.icon.append(d),a.identity.localName==="button"&&Q(a.identity,n,e.host,t.entity,t);let h=t.badge,p=h?.name||(h?.entity?Ne(n,h.entity):"");I(a.badge,p),a.badge.hidden=!p,a.badge.style.setProperty("--badge-tone",H(h?.color,"var(--quiet)")),a.badge.localName==="button"&&Q(a.badge,n,e.host,h.entity??t.entity,h);let{min:m=0,max:x=100,precision:g=1}=t,f=t.attribute?r?.attributes[t.attribute]:r?.state,v=O(f),_=v===null?null:Math.max(0,Math.min(1,(v-m)/(x-m)));a.paintDial(_||null),I(a.label,c);let S=La(a,n,t,g),M=[a.value.textContent,S].filter(Boolean).join(" ");Ma(a.gaugeAction,n,e.host,t.entity,t.value_tap_action,c,M);let C=t.unit??(t.attribute?"":r?.attributes.unit_of_measurement??""),A=new Intl.NumberFormat(n.locale?.language||n.language,{maximumFractionDigits:6}),z=u=>[A.format(u),C].filter(Boolean).join(" ");if(I(a.lower,z(m)),I(a.upper,z(x)),v===null)for(let u of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(u);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",m),a.gauge.setAttribute("aria-valuemax",x),a.gauge.setAttribute("aria-valuenow",Math.max(m,Math.min(x,v))),a.gauge.setAttribute("aria-valuetext",M);a.measurements.forEach((u,P)=>{let b=t.information[P],T=b.name||n.states[b.entity]?.attributes.friendly_name||b.entity;I(u.description,T);let w=La(u,n,b,b.precision??g),E=[u.value.textContent,w].filter(Boolean).join(" ");Ma(u.action,n,e.host,b.entity,b.tap_action,T,E)}),pn(a.sections,t,n,e.host)}var Cs=dn+`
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
`,Ta=new WeakMap,Pa="mdi:format-list-bulleted";function zs(e,t){let n=y("style");n.textContent=Cs;let i=y("ha-card");e.replaceChildren(n,i);let a=y("header","details-heading",i),r=y("span","details-icon",a),o=Y(Pa);r.append(o);let s=y("h2","details-name",a),l=un(i,t.sections??[]);return{config:t,card:i,icon:r,glyph:o,name:s,sections:l}}function ja(e,t,n,i){let a=Ta.get(e);(!a||a.config!==i)&&(a=zs(e,i),Ta.set(e,a));let r=(n.language||n.locale?.language||"").startsWith("fr");I(a.name,t.name||(r?"Détails":"Details")),a.glyph.icon=t.icon||Pa,a.card.style.setProperty("--tone",H(t.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let o=ue(n,t);o&&a.icon.append(o),pn(a.sections,t,n,e.host)}var Es=`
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
`,Ia=new WeakMap;function Se(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function Ms(e){let t=Ia.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=Es;let i=Se("ha-card","square"),a=Se("button","surface"),r=Se("div","body"),o=Se("span","main-icon"),s=Se("div","title"),l=Se("button","value"),c=Se("span","number"),d=Se("span","unit");l.append(c,d);let h=Se("button","secondary"),p=Se("span","art");p.setAttribute("aria-hidden","true");let m=Se("div","footer"),x=Se("div","buttons"),g=Se("span","alert");m.append(h,x),r.append(o,s,l,p,m),i.append(a,r,g),e.replaceChildren(n,i);let f={card:i,body:r,surface:a,icon:o,title:s,value:l,number:c,unit:d,secondary:h,art:p,buttons:x,alert:g,subViews:new Map};return Ia.set(e,f),f}function mn(e,t){let n=t==null?"":String(t);e.textContent!==n&&(e.textContent=n)}function Ls(e,t,n){if(e._signatureText===t&&e._signatureBold===n)return;e._signatureText=t,e._signatureBold=n;let a=(n?String(t).split(/(\*\*[^*\n]+\*\*)/g):[String(t)]).map((r,o)=>{if(o%2===0)return document.createTextNode(r);let s=document.createElement("strong");return s.textContent=r.slice(2,-2),s});e.replaceChildren(...a)}function ci(e,t,n,i){let a=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,t.states?.[n]?.attributes?.entity_picture,t.states?.[n]?.attributes?.icon,!!t.states?.[n]]);e._signatureArt!==a&&(e.replaceChildren(Be(t,n,i)),e._signatureArt=a);let r=e.firstElementChild;return r?.localName==="ha-state-icon"&&(r.hass=t,r.stateObj=t.states?.[n]),r}function Ns(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function Ts(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function Ps(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function js(e,t,n,i){let{buttons:a,card:r,subViews:o}=e,s=Ns(n),l=s.filter(m=>Pe(i,m.visibility,m.entity)),c=new Set(l.map(m=>m.index));for(let[m,x]of o)c.has(m)||(x.element.remove(),o.delete(m));let d=null;for(let m of l){let x=o.get(m.index);if(!x){let P=Se("button","sub"),b=Se("span","sub-icon"),T=Se("span","sub-label"),w=Se("span","sub-alert");P.append(b,T,w),x={element:P,icon:b,label:T,badge:w},o.set(m.index,x)}let{element:g,icon:f,label:v,badge:_}=x;g.dataset.position=String(m.index+1),g.dataset.pinIndex=String(m.index+1),(g.previousElementSibling!==d||g.parentNode!==a)&&a.insertBefore(g,d?d.nextElementSibling:a.firstElementChild),d=g;let S=i.states?.[m.entity],M=m.type==="switch",C=m.name??S?.attributes?.friendly_name??m.entity??"",A=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&A.push(C),(m.show_state||m.attribute)&&A.push(Ue(i,m.entity,m));let z=A.join(" · ");mn(v,z),v.hidden=!z||M,g.setAttribute("aria-label",[C,...A.filter(P=>P!==C)].filter(Boolean).join(" · ")),g.title=g.getAttribute("aria-label"),g.classList.toggle("switch",M),M?(g.setAttribute("role","switch"),g.setAttribute("aria-checked",["on","locked","open"].includes(S?.state)?"true":"false")):(g.removeAttribute("role"),g.removeAttribute("aria-checked")),f.hidden=m.show_icon===!1||M,f.hidden||ci(f,i,m.entity,{icon:m.icon}),je(g,{...m,color:m.color??n.color},i,m.entity);let u=ue(i,n,m.entity?[m.entity]:[]);_.replaceChildren(...u?[u]:[]),Q(g,i,t.host,m.entity,Ps(m))}a.toggleAttribute("hidden",l.length===0);let h=n.controls==="measure",p=Ts(n,s);a.classList.toggle("measure",h),a.classList.toggle("corner",p),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",p&&l.length>0)}var Fa={tap_action:{action:"more-info"}};function Ra(e,t,n){let i=Ms(e),{card:a,surface:r,icon:o,title:s,value:l,number:c,unit:d,secondary:h,art:p,alert:m}=i,x=t.entity,g=n.states?.[x],f=t.name??g?.attributes?.friendly_name??x??"",v=qe(n,t.secondary,x),_=v.text.trim()!=="",S=t.state==null?Te(n,x,t.attribute,t.precision):{value:String(t.state),unit:"",text:String(t.state)},M=S.unit,C=t.illustration||t.image,A=!1;if(C){let E=ci(p,n,x,t);A=!!E&&(E.localName==="img"||!!E.querySelector("img"))}p.toggleAttribute("hidden",!A),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!C),o.hidden||(ci(o,n,x,{icon:t.icon}),je(o,t,n,x)),a.classList.toggle("no-icon",o.hidden),a.classList.toggle("illustrated",A),a.classList.toggle("art-centered",A&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let z=O(t.progress_max);a.toggleAttribute("data-progress",z>0),z>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(O(g?.state)??0)*100/z))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!_&&!t.auto_height&&!A&&t.controls!=="measure"),a.style.setProperty("--dp-accent",H(t.color));let u=H(t.border_color,"");a.style.boxShadow=u?"inset 0 0 0 2px "+u:"",mn(s,f),s.toggleAttribute("hidden",t.show_name===!1),s.title!==f&&(s.title=f),mn(c,S.value),mn(d,M),l.toggleAttribute("hidden",t.show_state===!1||S.value==="");let P=[S.value,M].filter(Boolean).join(" ");l.title!==P&&(l.title=P);let b=[f,P].filter(Boolean).join(" · ");l.ariaLabel!==b&&(l.ariaLabel=b),l.disabled=t.card_only_action===!0,Q(l,n,e.host,x,Fa),h.toggleAttribute("hidden",!_),Ls(h,v.text,t.secondary_bold===!0),h.title!==v.text&&(h.title=v.text),h.toggleAttribute("disabled",!v.entity||t.card_only_action===!0),h.style.pointerEvents=v.entity?"":"none",v.entity&&Q(h,n,e.host,v.entity,Fa),r.ariaLabel!==f&&(r.ariaLabel=f),Q(r,n,e.host,x,t),js(i,e,t,n);let T=me(t),w=ue(n,t,T);m.classList.toggle("on-icon",!o.hidden),m.replaceChildren(...w?[w]:[]),_e(a,n,t,T)}function hn(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),o=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||o<i)}}function $e(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var zt=new WeakMap,Ie={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},fn=new Set(["off","standby"]),Oa=new Set(["switch","light","input_boolean","fan","remote"]),Ba={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},Is=`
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
`;function gn(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function Je(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function Fs(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(Oa.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&Je(t,Ie.volume)?"volume":["tv","projector"].includes(i)&&Je(t,Ie.turn_on|Ie.turn_off)?"power":Je(t,Ie.play|Ie.pause)?"play_pause":Je(t,Ie.volume)?"volume":Je(t,Ie.turn_on|Ie.turn_off)?"power":"none"}function Wa(e,t,n){if(!gn(t))return;let i=e.entity.split(".")[0],a=fn.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(Oa.has(i)||i==="media_player"&&Je(t,Ie[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&Je(t,Ie.volume))return"media_player.volume_set";if(n==="play_pause"){let r=t.state==="playing"||t.state==="buffering";if(Je(t,r?Ie.pause:Ie.play))return r?"media_player.media_pause":"media_player.media_play"}}}function Va(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!gn(t)||fn.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:hn(t)}function Rs(e,t,n,i,a=Va(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return qe(e,t.secondary,t.entity).text;if(!gn(n))return Ne(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!fn.has(n.state)&&r.media_title?a?r.media_title+" · "+$e(a.position):r.media_title:Ne(e,t.entity)}function $a(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=Va(n,i,a);e.ticking=!!r?.ticking;let o=Rs(t,n,i,a,null),s=r?" · "+$e(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),d=" · "+$e(c);e.clock.dataset.reserve!==d&&(e.clock.dataset.reserve=d)}I(e.detailLabel,o),I(e.clockValue,s);let l=[e.name.textContent,o+s].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}function Ha(e){let t=!document.hidden&&Array.from(e.rows.values()).some(n=>n.ticking);t&&!e.clock?e.clock=setInterval(e.tick,1e3):!t&&e.clock&&(clearInterval(e.clock),e.clock=void 0)}var di=e=>e==null||e==="none"||e.action==="none";function Da(e,t){let{current:n,host:i}=e,a=Wa(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),fe(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function Bs(e){let t=y("article","activity"),n=y("button","main"),i=y("span","art"),a=y("span","copy"),r=y("span","name"),o=y("span","detail"),s=y("span","detail-label",o),l=y("span","detail-clock",o),c=y("span","clock-value",l);a.append(r,o),n.append(i,a);let d=y("button","command"),h=Y("mdi:power");d.append(h);let p=y("label","volume"),m=y("input","level"),x=y("output","percentage");m.type="range",m.min=0,m.max=100,m.step=1,x.setAttribute("aria-hidden","true"),p.append(m,x),t.append(n,d,p);let g={el:t,host:e,main:n,art:i,name:r,detail:o,detailLabel:s,clock:l,clockValue:c,command:d,glyph:h,volume:p,input:m,output:x};d.addEventListener("click",()=>Da(g)),m.addEventListener("pointerdown",()=>{clearTimeout(g.reconcile),g.dragging=!0});for(let f of["pointerup","pointercancel","lostpointercapture","blur"])m.addEventListener(f,()=>{g.dragging=!1});return m.addEventListener("input",()=>{x.textContent=m.value+" %"}),m.addEventListener("change",()=>{Da(g,Number(m.value)),clearTimeout(g.reconcile),g.reconcile=setTimeout(()=>{!g.dragging&&g.el.isConnected&&g.serverLevel!=null&&(m.value=String(g.serverLevel),x.textContent=g.serverLevel+" %")},2e3)}),g}function Ds(e,t,n,i,a){let r=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&r&&r.connection===i.connection&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(m=>r.states?.[m]===i.states?.[m])&&e.alertSensors.every(m=>r.states?.[m]===i.states?.[m]))return;let s=i.states?.[t.entity],l=Fs(t,s);e.current={hass:i,item:t,entity:s,mode:l};let c=t.name??s?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,$a(e),e.main.disabled=t.tap_action!=null&&di(t.tap_action)&&di(t.hold_action)&&di(t.double_tap_action),Q(e.main,i,e.host,t.entity,t);let d=JSON.stringify([t.entity,t.illustration||t.image,t.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(e.artKey!==d){let m=Be(i,t.entity,t);e.artwork?e.artwork.replaceWith(m):e.art.append(m),e.artwork=m,e.artKey=d}else e.artwork.localName==="ha-state-icon"&&(e.artwork.hass=i,e.artwork.stateObj=s);o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:St(n.alert_manager,t.alert_manager)},e.alertSensors=$t(e.policy),e.ids=me(t));let h=e.alertSensors.map(m=>i.states?.[m]);if(o||e.lang!==a||h.some((m,x)=>e.sources[x]!==m)){let m=ue(i,e.policy,e.ids);e.badge?.remove(),m&&e.art.append(m),e.badge=m,e.sources=h,e.lang=a,_e(e.el,i,e.policy,e.ids)}let p=Wa(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let m=["playing","buffering"].includes(s?.state),x=gn(s)&&!fn.has(s.state);e.glyph.icon=l==="power"?"mdi:power":m?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!p;let g=l==="power"?a[x?5:4]:a[m?7:6];e.command.title=g+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(x)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let m=s?.attributes?.volume_level,x=typeof m=="number"&&Number.isFinite(m),g=x?Math.round(Math.max(0,Math.min(1,m))*100):null;e.input.disabled=!p||!x,e.input.setAttribute("aria-label",a[8]+" · "+c);let f=g!==e.serverLevel;e.serverLevel=g,!e.dragging&&f&&(e.input.value=String(g??0),e.output.textContent=x?g+" %":"—")}}function ui(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function qa(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),o=t>0?r.find(s=>s>1):r.findLast(s=>s<-1);n.scrollBy({left:(o??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function qs(e){let t=document.createElement("style");t.textContent=Is;let n=y("div","carousel"),i=y("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=y("button","step"),r=y("button","step"),o=y("div","empty");a.append(Y("mdi:chevron-left")),r.append(Y("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,o),e.replaceChildren(t,n);let s={root:e,frame:n,rail:i,prev:a,next:r,empty:o,rows:new Map,subscriptions:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),s.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",s.onTab,!0),a.addEventListener("click",()=>qa(s,-1)),r.addEventListener("click",()=>qa(s,1)),i.addEventListener("scroll",()=>ui(s),{passive:!0}),s.tick=()=>{if(!document.hidden)for(let l of s.rows.values())l.ticking&&$a(l);Ha(s)},document.addEventListener("visibilitychange",s.tick),s.observer=new ResizeObserver(()=>{s.navigationFrame=requestAnimationFrame(()=>ui(s))}),s.observer.observe(i),zt.set(e,s),s}function Ka(e){for(let t of e.subscriptions.values())t.disposed=!0,t.stop?.();e.subscriptions.clear()}function Os(e,t,n){if(e.config===t&&e.connection===n.connection)return;e.connection!==n.connection&&Ka(e);let i=new Map;e.itemRules=new WeakMap,e.config=t,e.connection=n.connection;function a(){e.refreshPending||(e.refreshPending=!0,queueMicrotask(()=>{e.refreshPending=!1,zt.get(e.root)===e&&pi(e.root,e.config,e.hass)}))}function r(o,s,l){if(!o||o.enabled===!1)return;let c=o.condition==="screen"&&typeof o.media_query=="string",d=rt(o)&&n.connection?.subscribeMessage;if(!c&&!d){Array.isArray(o.conditions)&&o.conditions.forEach(g=>r(g,s,l));return}let h=c?o:ot(o,s.entity),p=JSON.stringify(h),m=i.get(p)??e.subscriptions.get(p),x=m??{};if(i.set(p,x),l.set(o,x),!m)if(c){let g=matchMedia(o.media_query);g.addEventListener("change",a),x.stop=()=>g.removeEventListener("change",a)}else n.connection.subscribeMessage(g=>{if(x.disposed)return;let f=typeof g.result=="boolean"?g.result:void 0;x.result!==f&&(x.result=f,a())},{type:"subscribe_condition",condition:h}).then(g=>{if(x.disposed)return g();x.stop=g}).catch(()=>{})}for(let o of t.items??[])if(Array.isArray(o?.visibility)){let s=new Map;e.itemRules.set(o,s),o.visibility.forEach(l=>r(l,o,s))}for(let[o,s]of e.subscriptions)i.has(o)||(s.disposed=!0,s.stop?.());e.subscriptions=i}function Ua(e){let t=zt.get(e);if(t){zt.delete(e),Ka(t),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0),document.removeEventListener("visibilitychange",t.tick),clearInterval(t.clock);for(let n of t.rows.values())clearTimeout(n.reconcile);Qe(t,!0)}}function pi(e,t,n){let i=zt.get(e)??qs(e);i.hass=n,Os(i,t,n);let a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=Ba[a]??Ba.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let o=new Map;for(let[c,d]of(t.items??[]).entries())typeof d?.entity=="string"&&Pe(n,d.visibility,d.entity,h=>i.itemRules.get(d)?.get(h)?.result)&&o.set(c,d);for(let[c,d]of i.rows)o.has(c)||(clearTimeout(d.reconcile),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let s=null;for(let[c,d]of o){let h=i.rows.get(c);h||(h=Bs(e.host),h.el.dataset.pinIndex=String(c+1),i.rows.set(c,h),i.observer.observe(h.el),i.rail.insertBefore(h.el,s?s.nextElementSibling:i.rail.firstElementChild)),Ds(h,d,t,n,r),s=h.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=r[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;Qe(i,!l),ui(i),Ha(i)}var Ja=new WeakMap,bn=new WeakMap,Ws=6e4,Vs=1024,$s=new Set(["tap_action","hold_action","double_tap_action","visibility","alert_manager","pin","reactions"]),Hs=e=>typeof e=="string"&&/{[{%#]/.test(e);function Ga(e){let t=Ae(e)==="flow",n=[];function i(a,r,o){if(Hs(a))n.push({path:r,template:a,entity:o});else if(a&&typeof a=="object"){let s=t&&r.at(-2)==="slots"?a.primary:null,l=typeof s=="string"&&s.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],c=a.entity||l||o;for(let[d,h]of Object.entries(a))d!=="entity"&&!$s.has(d)&&i(h,[...r,d],c)}}return i(e,[],e.entity),n}function Ks(e,t,n){let i=Ja.get(e);i||Ja.set(e,i=new Map);let a=JSON.stringify([t.template,t.entity||""]),r=i.get(a);if(!r){let o=bn.get(e)?.get(a);bn.get(e)?.delete(a),r={listeners:new Set,value:o?.expires>Date.now()?o.value:""},i.set(a,r);let s={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(s.variables={entity:t.entity,config:{entity:t.entity}}),r.subscription=Promise.resolve().then(()=>e.subscribeMessage(l=>{if(!r.listeners.size)return;r.received=!l.error;let c=l.error?"":l.result??"";if(c!==r.value){r.value=c;for(let d of r.listeners)d(c)}},s)).catch(()=>{})}return r.listeners.add(n),n(r.value),()=>{if(r.listeners.delete(n),!r.listeners.size){if(i.delete(a),r.received){let o=bn.get(e);o||bn.set(e,o=new Map),o.set(a,{value:r.value,expires:Date.now()+Ws}),o.size>Vs&&o.delete(o.keys().next().value)}r.subscription.then(o=>o?.()).catch(()=>{})}}}function Ya(e,t,n,i){if(!t.length)return{config:e,dispose(){}};let a=structuredClone(e),r=[];for(let o of t){let s=o.path.slice(0,-1).reduce((h,p)=>h[p],a),l=o.path.at(-1),c=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),h=>h[1]||h[2]))],d=l==="secondary"&&c.length===1;s[l]=d?{text:"",entity:c[0]}:"",n?.subscribeMessage&&r.push(Ks(n,o,h=>{(d?s[l].text:s[l])!==h&&(s[l]=d?{text:h,entity:c[0]}:h,i())}))}return{config:a,dispose(){for(let o of r)o()}}}var xn=new Map,mi=36e5,Us=24*mi;function Et(e,t,n=0){let i=xn.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},xn.size>=32&&xn.clear(),xn.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),d=h=>Number(c.find(p=>p.type===h).value);return Date.UTC(d("year"),d("month")-1,d("day"))},r=a(e)+n*Us;if(i.dates.has(r))return i.dates.get(r);let o=(r-36*mi)/1e3,s=(r+36*mi)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);a(l*1e3)<r?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,s*1e3),s*1e3}var Xa=new WeakMap;function Za(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=Et(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=Xa.get(o);s||Xa.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let d={at:i,pending:!0},h={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>e.callWS(h)).then(p=>{let m=new Map;for(let x of a){let g=null;for(let f of Array.isArray(p?.[x])?p[x]:[]){let v=new Date(f.start).getTime();v>=r&&v<i&&Number.isFinite(f.change)&&(g=(g??0)+f.change)}m.set(x,g)}return m}).catch(()=>null).finally(()=>{d.pending=!1}),s.set(l,d),d.promise}function hi(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function ht(e){if(!e)return null;let t=hi(e.statistic_ids),n=hi(e.subtract_statistic_ids??[]),i=hi(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:o,factor:e.negate===!0?-r:r}}function fi(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var Qa=`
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
${lt}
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

`;var Mt=new WeakMap,et={action:"more-info"},He={action:"none"},gi=e=>e===!0||e==="true",Js=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),yn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function tr(e,t,n){if(t=String(t??""),!(e._value===t&&e._bold===n)){if(e._value=t,e._bold=n,!n){I(e,t);return}e.replaceChildren(...t.split(/\*\*(.+?)\*\*/g).map((i,a)=>{if(!(a%2))return document.createTextNode(i);let r=y("strong");return r.textContent=i,r}))}}function gt(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,Q(e,t.hass,t.root.host,n,{...i,tap_action:r||He})}function Lt(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:bt(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function tt(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var vn={temperature_entity:"room-temperature",humidity_entity:"room-humidity"},Gs=Object.keys(vn);function bt(e){return Gs.find(t=>tt(e,vn[t]))}function nr(e,t){return Lt(e).find(n=>tt(n,vn[t]))?.entity}function Ys(e,t){let n=Lt(e),i=n.filter(h=>Pe(t,h.visibility,h.entity)),a=!!(e.illustration||e.image);function r(h){let p=vn[h],m=i.find(g=>tt(g,p)),x=m?.entity;return x&&m?.show_state!==!1?{...m,entity:x,label:"",cls:p}:null}let o=r("temperature_entity"),s=a?null:r("humidity_entity"),l=n.some(h=>tt(h,"room-temperature")),d=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:d?[d]:[o,s].filter(Boolean),buttons:i.filter(h=>!bt(h))}}function Xs(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||gi(a.enabled))&&Pe(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function ir(e,t){let n=e.states[t.entity],i=n?.attributes||{},a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||Ne(e,t.entity)),o=[a&&(i.media_artist||i.media_series_title),i.source,qe(e,t.secondary,t.entity).text],s=new Set([String(r).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||s.has(d)?!1:(s.add(d),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function bi(e,t,n,i){let a=t.states[n],r=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,a?.attributes?.icon,a?.attributes?.entity_picture]);r!==e._artKey&&(e._artKey=r,e.replaceChildren(Be(t,n,i))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=a)}function Zs(e){let t=y("style");t.textContent=Qa;let n=y("ha-card"),i=y("button","surface",n),a=y("div","body",n),r=y("div","header",a),o=y("div","glyph",r),s=y("div","name",r),l=y("span","title-detail",r),c=y("div","metrics",a),d=y("button","detail",a),h=y("div","art",a),p=y("div","art-inner",h),m=y("button","art-trigger",h),x=y("div","badges",r),g=y("div","alert",a),f=y("div","footer",n),v=y("div","commands",f),_=y("div","native",f),S=y("div","progress",n),M=y("span","elapsed",S),C=y("progress","",S),A=y("span","total",S),z={root:e,card:n,surface:i,body:a,header:r,glyph:o,name:s,titleDetail:l,metrics:c,detail:d,artwork:h,artInner:p,artButton:m,badges:x,alert:g,footer:f,commands:v,native:_,progress:S,elapsed:M,bar:C,total:A,rows:new Map,subs:new Map};return e.replaceChildren(t,n),Mt.set(e,z),z}function ar(e,t,n,i){let a=Mt.get(e);(!a||a.card.parentNode!==e)&&(wn(e),a=Zs(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",H(t.color));let o=H(t.border_color,"");r.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";gi(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",s||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=me(t),c=ue(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),_e(r,n,t,l),gt(a.surface,a,t.entity,t,yn(t.entity)?et:He),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function rr(e,t,n){let{config:i,hass:a}=e;I(e.name,t),I(e.titleDetail,i.title_detail??""),e.titleDetail.hidden=!i.title_detail,e.glyph.hidden=!n,n&&(bi(e.glyph,a,i.entity,{icon:i.icon}),je(e.glyph,i,a,i.entity)),e.header.hidden=!t&&!n&&e.badges.hidden}function or(e,t,n){let{hass:i,config:a}=e;if(n){bi(e.artInner,i,a.entity,t);let s=e.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=O(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function Qs(e){let t=y("div","metric"),n=y("div","label",t),i=y("button","value",t),a=y("span","metric-icon",i),r=e.cls==="room-temperature"?y("span","temperature-reading",i):i,o=y("span","number",r),s=y("span","unit",r),l=y("button","detail",t),c=y("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:o,unit:s,detail:l,inline:c}}function el(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function er(e,t,n){if(n===null)return{value:"—",unit:""};let i=Math.max(0,Math.min(6,Math.trunc(O(t.decimals)??2))),a=Math.abs(n)<.5/10**i?0:n;return{value:new Intl.NumberFormat(e.locale?.language||e.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(a),unit:t.unit||""}}function ft(e,t,n,i){let{hass:a}=t,r;n.statistics?r=er(a,n.statistics,fi(ht(n.statistics),i)):r=n.state!=null?el(n.state,n.unit):Te(a,n.entity,n.attribute,n.precision);let o=n.unit??r.unit,s=o;if(n.cls==="room-temperature"){let d=r.text??n.state;o&&(s=typeof d=="string"&&d.startsWith(r.value)&&d.endsWith(o)?d.slice(r.value.length):" "+o),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}I(e.number,r.value),I(e.unit,s),e.unit.hidden=!s;let l=n.tap_action??(yn(n.entity)?et:He);gt(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(yn(n.entity)?et:He)},l),e.value.setAttribute("aria-label",[n.label,r.value,o].filter(Boolean).join(" "));let c=qe(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=er(a,n.secondary_statistics,fi(ht(n.secondary_statistics),e.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}tr(e.detail,c.text,t.config.secondary_bold),e.detail.hidden=!c.text,gt(e.detail,t,c.entity||n.entity,{},c.entity?et:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function xi(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),I(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(Y(n.icon))),je(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,ft(e,t,n,null);return}let a=ht(n.statistics),r=ht(n.secondary_statistics);if(!a){e.request=null,ft(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:a.ids,c=Date.now(),d;try{d=Et(c,o)}catch{e.request=null,ft(e,t,n,null);return}let h=JSON.stringify([i.user?.id,o,d,l]),p=i.connection||i;if((e.statisticsKey!==h||e.connection!==p)&&(e.statisticsKey=h,e.connection=p,e.changes=null),document.hidden){ft(e,t,n,e.changes);return}let m=Za(i,l,o,c);e.request!==m&&(e.request=m,m.then(x=>{if(!(e.request!==m||!e.el.isConnected||Mt.get(t.root)!==t)){if(Et(Date.now(),o)!==d){xi(e,t,e.item);return}e.changes=x,ft(e,t,e.item,x)}})),ft(e,t,n,e.changes)}function tl(e){let t=[...e.rows.values()].some(n=>ht(n.item?.statistics));t!==!!e.refreshStatistics&&(t?(e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!document.hidden){for(let n of e.rows.values())n.item.statistics&&xi(n,e,n.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics),document.hidden||(e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10))):sr(e))}function sr(e){clearTimeout(e.statisticsTimer),e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function lr(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function cr(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let o=e.rows.get(r);o||e.rows.set(r,o=Qs(i)),lr(e.metrics,o.el,a),xi(o,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));tl(e),e.metrics.hidden=t.length===0}function nl(e,t){let n=t.type==="select";if(n)return{...Ke(e.root.host),selector:n};let i=y("button","sub"),a=y("span","glyph",i),r=y("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function il(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],o=n.name??r?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",o||"Commande"),a.title=o,e.selector){e.update(i,n.entity,o,s,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!Js(r.state):gi(n.active),c=n.type==="badge"||tt(n,"room-status"),d=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",d),d==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let h=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&h.push(o),!c&&(n.show_state||n.attribute)&&h.push(Ue(i,n.entity,n)),I(e.caption,h.join(" ")),e.caption.hidden=!h.length,e.glyph.hidden=n.show_icon===!1,bi(e.glyph,i,n.entity,{icon:n.icon});let p=l&&r?.attributes?.rgb_color,m=Array.isArray(p)&&p.length===3&&p.every(Number.isFinite)?"rgb("+p.join(",")+")":void 0,x=n.color||m||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",H(x)),je(e.glyph,{...n,color:x,show_background:!c&&n.show_background!==!1},i,n.entity);let g=H(n.icon_outline_color,"");e.glyph.style.webkitTextStroke=g?"1.5px "+g:"";let f=d==="switch"?{action:"toggle"}:yn(n.entity)?et:He;gt(a,t,n.entity,n,f),s&&(a.disabled=!0),a.dataset.disabled=String(s),s&&Q(a,i,t.root.host,n.entity,{tap_action:He,hold_action:He,double_tap_action:He})}function dr(e,t,n){let i=new Set,a=new Map;for(let r of t){let o=n(r,a);if(!o)continue;let s=r.index;i.add(s);let l=e.subs.get(s),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=nl(e,r),e.subs.set(s,l));let d=a.get(o)||0;lr(o,l.el,d),il(l,e,r),a.set(o,d+1)}for(let[r,o]of e.subs)i.has(r)||(o.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function ur(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=Gt(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function yi(e,t){let n=e.config,a=t&&n.media_layout==="aligned"&&n.media_progress===!0&&ir(e.hass,n).active?hn(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,o=t?null:O(n.progress?.value);e.progress.hidden=!r&&o===null,e.elapsed.hidden=e.total.hidden=!r,r?(I(e.elapsed,$e(r.position)),I(e.total,$e(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",$e(r.position)+" / "+$e(r.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=H(n.progress?.color,"var(--accent)"),r?.ticking&&!e.tick?e.tick=setInterval(()=>{e.root.host.isConnected?yi(e,!0):(clearInterval(e.tick),e.tick=null)},1e3):!r?.ticking&&e.tick&&(clearInterval(e.tick),e.tick=null)}function pr(e,t,n){let i=ar(e,t,n,"room"),a=Ys(t,n),r=Math.max(1,Math.min(6,Math.round(O(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),or(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,cr(i,a.metrics);let o=qe(n,t.secondary,t.entity);tr(i.detail,o.text,t.secondary_bold),i.detail.hidden=!o.text,gt(i.detail,i,o.entity,{},o.entity?et:He);let s=t.room_measures_position==="header"&&!a.illustrated&&!o.text&&!a.metrics.some(h=>h.cls==="state");i.metrics.classList.toggle("in-header",s),i.header.classList.toggle("with-metrics",s);let l=dr(i,a.buttons,h=>h.type==="badge"||tt(h,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(s?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(o.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,rr(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),ur(i,!1),yi(i,!1)}function mr(e,t,n){let i=ar(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&t.variant==="strip"?"strip":"classic";i.card.classList.add(r),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(a){let p=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(p);let m=ir(n,t),x=n.states[t.entity]?.attributes.entity_picture,g=p==="classic"||m.active;g?p==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):o={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let f=g&&o.illustration?.media_artwork===!0&&typeof x=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(x)&&!/[\x00-\x1f\x7f]/.test(x)?x:"";i.card.classList.toggle("art-tint",!!f),i.card.style.setProperty("--media-image",f?"url("+JSON.stringify(f)+")":"none"),s=[{entity:t.entity,state:m.title,secondary:m.detail,tap_action:t.value_tap_action,slot:1}]}else s=Xs(t,n);let l=!!(o.illustration||o.image);or(i,o,r!=="strip"&&l),i.artButton.hidden=!0,cr(i,s);let c=Lt(t).filter(p=>Pe(n,p.visibility,p.entity)),d=a&&c.find(p=>tt(p,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),gt(i.artButton,i,d.entity,d,et)):delete i.artButton.dataset.pinIndex,dr(i,c,(p,m)=>p===d&&!i.artwork.hidden?null:p.type==="badge"?i.badges:(m.get(i.commands)||0)<3?i.commands:null);let h=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"";rr(i,t.title||(r==="classic"?h:""),!1),ur(i,a),yi(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function wn(e){let t=Mt.get(e);if(t){Mt.delete(e),sr(t);for(let n of t.rows.values())n.request=null;clearInterval(t.tick),t.nativeControls?.dispose()}}var hr=new WeakMap;function Ge(e,t){hr.set(e,t),JSON.stringify(e.data)!==JSON.stringify(t)&&(e.data=structuredClone(t))}function xt(e){return hr.get(e)??{}}var xe=(e,t,n={text:{}})=>({fr:e,en:t,selector:n}),ke=(e,t)=>xe(e,t,{boolean:{}}),Le=(e,t,n,i,a=1)=>xe(e,t,{number:{mode:"box",...n==null?{}:{min:n},...i==null?{}:{max:i},step:a}}),Nt=(e,t)=>xe(e,t,{object:{}}),Tt=(e,t)=>xe(e,t,{entity:{}}),nt=(e,t)=>xe(e,t,{text:{multiline:!0}}),Ye=(e,t,n)=>({fr:e,en:t,options:n}),gr={show_name:ke("Afficher le nom","Show name"),show_icon:ke("Afficher l’icône","Show icon"),show_background:ke("Afficher le fond","Show background"),hover:ke("Effet au survol","Hover effect"),state:nt("Valeur personnalisée ou Jinja","Custom value or Jinja"),precision:Le("Décimales","Decimal places",0,6),fixed_precision:ke("Garder les zéros après la virgule","Keep trailing zeros"),numeric_only:ke("Afficher un tiret si la valeur est indisponible","Use a dash for unavailable readings"),icon_color:xe("Couleur de l’icône","Icon color"),background:xe("Couleur du fond","Background color"),border_color:xe("Couleur de bordure","Border color"),icon_opacity:Le("Opacité de l’icône","Icon opacity",0,1,.05),icon_opacity_unavailable:Le("Opacité si indisponible","Unavailable opacity",0,1,.05),opacity:Le("Opacité","Opacity",0,1,.05),color_background:ke("Teinter le fond","Tint the background"),multiline:ke("Texte sur plusieurs lignes","Wrap text"),secondary_bold:ke("Autoriser le gras dans le texte secondaire","Allow bold secondary text"),value_background:ke("Afficher le fond de la valeur","Show value background"),name_lines:Le("Lignes du nom","Name lines",1,2),flat_button_padding:Le("Marge des commandes sans fond (px)","Flat control padding (px)",0,8),layout:xe("Disposition","Layout"),collapsible:ke("Section repliable","Collapsible section"),subtitle:nt("Libellé secondaire","Subtitle"),presence_indicators:ke("Afficher les avatars et leur point de présence","Show avatars and presence indicators"),commands_only:ke("Afficher uniquement les commandes","Show commands only"),sub_button_columns:Le("Colonnes de commandes","Control columns",1,12),sub_button_layout:Ye("Disposition des boutons","Button layout",[["inline","En ligne","Inline"],["below","Sous la valeur","Below"],["responsive","Sous la valeur sur petit écran","Below on narrow screens"]]),control_layout:Ye("Disposition des commandes intégrées","Built-in control layout",[["inline","En ligne","Inline"],["stacked","Sous le titre","Below the title"]]),sub_buttons_position:Ye("Ordre des commandes","Control order",[["start","Avant les commandes intégrées","Before built-in controls"],["end","Après les commandes intégrées","After built-in controls"]]),art_align:Ye("Cadrage de l’illustration","Artwork alignment",[["default","Par défaut","Default"],["center","Centrée","Centered"]]),card_only_action:ke("Utiliser l’action de la carte entière","Use only the card action"),progress_max:Le("Maximum de la progression","Progress maximum",.01,null,"any"),icon_rgb:ke("Reprendre la couleur de la lumière","Use the light color"),icon_rgb_outline:ke("Contour pour les couleurs peu contrastées","Outline low-contrast colors"),text_value_size:Le("Taille de la valeur textuelle (px)","Text value size (px)",10,32),secondary_swatch_attribute:xe("Attribut de couleur du texte secondaire","Secondary color attribute"),secondary_swatch_empty_attribute:xe("Attribut signalant l’absence de couleur","Attribute signaling that the color is absent"),title:xe("Titre","Title"),title_detail:xe("Texte à côté du titre","Text next to title"),title_size:Ye("Taille du titre","Title size",[["standard","Standard","Standard"],["large","Grand adaptatif","Large adaptive"]]),light_entity:xe("Lumière (facultative)","Light (optional)",{entity:{filter:[{domain:"light"}]}}),mode_entity:Tt("Entité indiquant le mode actif","Entity indicating the active mode"),mode_state:nt("État du mode calculé en Jinja (facultatif)","Mode state computed with Jinja (optional)"),climate_controls:ke("Commandes de climatisation","Air conditioning controls"),muted:ke("Masquer le fond du panneau","Hide panel background"),metric_icon:xe("Icône de la valeur","Reading icon",{icon:{}}),value_tap_action:xe("Appui sur la valeur","Value tap",{ui_action:{}}),header_buttons:Ye("Style des boutons","Button style",[["standard","Pastilles","Pills"],["tiles","Tuiles","Tiles"]]),feedback_entity:Tt("Horodatage du retour visuel","Feedback timestamp"),feedback_seconds:Le("Durée du retour visuel (s)","Feedback duration (s)",1),feedback_color:xe("Couleur du retour visuel","Feedback color"),badge_start:nt("Compteur à gauche","Badge at start"),badge_end:nt("Compteur à droite","Badge at end"),badge_start_color:xe("Couleur du compteur à gauche","Start badge color"),badge_end_color:xe("Couleur du compteur à droite","End badge color"),group_name:xe("Groupe de commandes","Control group"),width:Le("Largeur (px)","Width (px)",1),active:nt("État actif ou Jinja","Active state or Jinja"),disabled:nt("Désactivation ou Jinja","Disabled state or Jinja"),selection_entity:Tt("Entité indiquant la scène active","Active scene entity"),selection_light:Tt("Lumière associée","Associated light"),light_reading:Ye("Valeur de la lumière","Light reading",[["default","État de la lumière","Light state"],["brightness","Luminosité en %","Brightness percentage"]]),enabled:ke("Activer","Enabled"),range:Nt("Curseur","Slider"),fill:Nt("Remplissage proportionnel","Proportional fill"),color_thresholds:Nt("Seuils de couleur","Color thresholds"),icon_actions:Nt("Actions de l’icône","Icon actions"),hide:Nt("Commandes multimédias masquées","Hidden media controls"),min:Le("Minimum","Minimum",null,null,"any"),max:Le("Maximum","Maximum",null,null,"any"),step:Le("Pas","Step",1e-6,null,"any"),unit:xe("Unité","Unit"),label:xe("Libellé accessible","Accessible label"),end_value:xe("Libellé du dernier cran","Final step label"),reference_entity:Tt("Entité de référence","Reference entity"),value:Le("Valeur","Value",null,null,"any"),transition:Ye("Transition","Transition",[["smooth","Progressive","Smooth"],["hard","Par paliers","Stepped"]]),threshold_background:ke("Teinter le fond","Tint the background")},vi=["show_icon","color","icon_color","icon_opacity","icon_opacity_unavailable"],fr=["show_name","show_state","state","image_url","hover"],al=["attribute","precision","color_thresholds"],_n=["secondary_entity","secondary_text"];function br(e,t){switch(e){case"compact":return[...fr,...vi,...al,..._n,"icon_rgb","icon_rgb_outline","color_background","name_lines","multiline","secondary_bold","value_background","text_value_size","secondary_swatch_attribute","secondary_swatch_empty_attribute"];case"square":return[...fr,...vi,"color_thresholds",..._n,"art_align","card_only_action","progress_max"];case"thermostat":case"cover":case"humidifier":return["color","icon_color"];case"room":return["image_url","border_color",...!t.illustration&&!t.image?vi:["color"]];case"panel":return t.entity?.startsWith("media_player.")?["show_name","image_url","title","color","icon_color","icon_opacity","hover",..._n,"hide"]:["show_name","show_state","state","image_url","hover","color","icon_color","icon_opacity","precision","color_thresholds","title",...t.variant!=="strip"?["title_size"]:[],"title_detail","metric_icon","muted",..._n];case"header":return["show_icon","color","icon_color","icon_opacity","header_buttons"];case"hue":return t.mode==="scene"?[]:t.mode==="brightness"?["color"]:t.mode==="animation"?["show_state","show_icon","color","icon_color"]:["show_state","color","icon_color"];default:return[]}}var Xe=`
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
    min-width: 0;
    margin: 0;
    border-block-end: 1px solid var(--divider-color);
  }
  summary {
    display: flex;
    align-items: center;
    gap: 8px;
    box-sizing: border-box;
    min-height: 44px;
    padding-block: 8px;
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
  .editor-options {
    margin-block-start: 14px;
    border-block-start: 1px solid var(--divider-color);
  }
  .editor-options > details > summary { font-weight: 600; }
  details[open] { padding-block-end: 8px; }
  details > details { margin-inline-start: 10px; }
  details > details:last-child { border-block-end: 0; }
  section > details:first-of-type { border-block-start: 1px solid var(--divider-color); }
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
`;var yr={path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],mode:["Mode éclairage","Light mode"],palette:["Palette","Palette"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},xr=(e,t,n)=>[e,t,n],kn=(...e)=>e.map(t=>Array.isArray(t)?xr(...t):xr(t,t,t)),vr={media_layout:kn(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:kn(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"])};function wr(e,t){switch(e){case"room":return["room_control_columns"];case"panel":return t.entity?.startsWith("media_player.")?t.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",kn(["classic","Classique","Classic"],["strip","Bandeau","Strip"])],"information"];case"header":return[["variant",kn(["page","Page","Page"],["section","Section","Section"])]];case"hue":return["mode",...t.mode==="scene"?["palette","selection_entity","selection_light"]:t.mode==="light"?["light_reading"]:[]];default:return[]}}function yt(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(a/2**(8*o))&255);let r=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let f=0;f<16;f++){let v=o+f*4;s[f]=i[v]<<24|i[v+1]<<16|i[v+2]<<8|i[v+3]}for(let f=16;f<64;f++){let v=s[f-15],_=s[f-2],S=r(v,7)^r(v,18)^v>>>3,M=r(_,17)^r(_,19)^_>>>10;s[f]=s[f-16]+S+s[f-7]+M>>>0}let[l,c,d,h,p,m,x,g]=n;for(let f=0;f<64;f++){let v=r(p,6)^r(p,11)^r(p,25),_=p&m^~p&x,S=g+v+_+t[f]+s[f]>>>0,M=r(l,2)^r(l,13)^r(l,22),C=l&c^l&d^c&d,A=M+C>>>0;g=x,x=m,m=p,p=h+S>>>0,h=d,d=c,c=l,l=S+A>>>0}[l,c,d,h,p,m,x,g].forEach((f,v)=>{n[v]=n[v]+f>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var rl={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function ol(e,t){let n={...e&&typeof e=="object"?e:{},...t};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=yt(String(n.code))),delete n.code,delete n.new_code,n}function _r(e,t){let n=new Map(e.map(i=>[i.value,i]));for(let i of t)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var kr=e=>Array.isArray(e)?e.map(String):[],wi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._input&&this._value?.code_hash!==t?.code_hash&&(this._input.value=""),this._value=t,this._render()}set cardConfig(t){this._cardConfig=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let t=document.createElement("ha-form");t.computeLabel=c=>c.label,t.addEventListener("value-changed",c=>{if(c.stopPropagation(),c.target!==t)return;let d={},h=xt(t);for(let p of t.schema){let m=p.name,x=c.detail.value[m]??(p.selector.select?.multiple?[]:h[m]);JSON.stringify(x)!==JSON.stringify(h[m])&&(d[m]=x)}Object.keys(d).length&&this._emit(d)}),this._form=t;let n=document.createElement("label"),i=document.createElement("span"),a=document.createElement("input");a.type="password",a.autocomplete="new-password",a.inputMode="numeric",a.addEventListener("input",()=>this._updateCode()),n.append(i,a);let r=document.createElement("button");r.type="button",r.addEventListener("click",()=>{if(!/^[0-9]+$/.test(a.value))return;let c=yt(a.value);a.value="",this._emit({code_hash:c})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,r,o);let l=document.createElement("style");l.textContent=Xe+`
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
    `,this.shadowRoot.append(l,t,s),Object.assign(this,{_controls:s,_input:a,_inputLabel:i,_save:r,_status:o})}_emit(t){this._value=ol(this._value,t),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let t=this._hass,n=t.user?.id;if(this._connection===t.connection&&this._user===n&&this._admin===t.user?.is_admin||(this._connection=t.connection,this._user=n,this._admin=t.user?.is_admin,this._users=[],!this._admin||!t.callWS))return;let i=t.connection;t.callWS({type:"config/auth/list"}).then(a=>{this._connection!==i||this._user!==n||!this._admin||(this._users=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{})}_updateCode(){let t=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=t?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:t?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let t=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",a=this._words=rl[i],r=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:a.enabled,selector:{boolean:{}}}],s={enabled:r};if(r){this._loadUsers();let c=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:a.scope,selector:{select:{options:[{value:"card",label:a.card},{value:"sub_buttons",label:a.buttons}]}}}),s.scope=c,c==="sub_buttons"){let p=this._cardConfig||{},m=p.type==="custom:signature-thermostat"?p.mode_buttons:p.sub_buttons??p.items,g=(Array.isArray(m)?m:[...m?.main||[],...m?.bottom||[]]).flatMap(f=>f?.buttons??f?.group??[f]).map((f,v)=>{let _=typeof f=="string"?f:f?.entity,S=f?.name||this._hass.states?.[_]?.attributes?.friendly_name||_||a.button;return{value:String(v+1),label:v+1+" · "+S}});s.sub_buttons=kr(n.sub_buttons),o.push({name:"sub_buttons",label:a.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:_r(g,s.sub_buttons)}}})}let d=this._hass.user,h=this._users?.length?this._users:d?.id?[{value:d.id,label:d.name||d.id}]:[];s.users=kr(n.users),o.push({name:"users",label:a.users,selector:{select:{multiple:!0,custom_value:!0,options:_r(h,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,t.schema=o),Ge(t,s),t.hass=this._hass,this._controls.hidden=!r,r||(this._input.value=""),this._inputLabel.textContent=a.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",wi);var sl={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},Ai=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function Ce(e,t,n){return{name:e,label:t,selector:n}}var Ar=e=>({select:{options:e}}),Sr={ui_action:{default_action:"none"}},_i=e=>({number:{min:e,max:86400,mode:"box",unit_of_measurement:"s"}});function Mr(e,t,n){let i=new Map(t.map(a=>[a.value,a]));for(let a of Array.isArray(n)?n:[])i.has(a)||i.set(a,{value:a,label:a});return Ce("users",e.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function ll(e,t,n){let i=[Ce("enabled",t.rule_enabled,{boolean:{}}),Ce("name",t.name,{text:{}}),Mr(t,n,e.users),Ce("trigger",t.trigger,Ar(["template","event","idle"].map(a=>({value:a,label:t[a]}))))];return e.trigger==="template"&&i.push(Ce("template",t.template,{template:{}}),Ce("on_change",t.on_change,{boolean:{}}),Ce("fire_on_load",t.fire_on_load,{boolean:{}})),e.trigger==="event"&&i.push(Ce("event_type",t.event_type,{text:{}}),Ce("event_data",t.event_data,{object:{}})),e.trigger==="idle"&&i.push(Ce("seconds",t.seconds,_i(1))),i.push(Ce("action",t.action,Sr),Ce("delay",t.delay,_i(0)),Ce("return_after",t.return_after,_i(0))),e.trigger==="template"&&i.push(Ce("return_on_false",t.return_on_false,{boolean:{}})),(Number(e.return_after)>0||e.return_on_false||e.return_action||e.return_mode==="action")&&(i.push(Ce("return_mode",t.return_mode,Ar([{value:"previous",label:t.previous},{value:"action",label:t.custom}]))),Lr(e)==="action"&&i.push(Ce("return_action",t.return_action,Sr))),i}function Lr(e){return e.return_mode==="previous"?"previous":e.return_mode==="action"||e.return_action?"action":"previous"}function Cr(e,t,n,i){Ai(e.schema,n)||(e.schema=n);let a={};for(let{name:r}of n)i[r]!==void 0&&(a[r]=i[r]);Ge(e,a),e.hass=t}function zr(e){let t=document.createElement("ha-form");return t.computeLabel=n=>n.label,t.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==t||!n.detail?.value)return;let i={},a=xt(t);for(let{name:r}of t.schema){let o=n.detail.value[r];Ai(o,a[r])||(i[r]=o)}Object.keys(i).length&&e(i)}),t}function Er(e,t){let n={...e};for(let[i,a]of Object.entries(t))a===void 0||a===""||a===null?delete n[i]:n[i]=a;return n}var ki=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(t){this._value=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}_emit(t){Ai(this._value,t)||(this._value=t,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(t){this._emit({...this._value,rules:t})}_build(){let t=document.createElement("style");t.textContent=Xe,this._global=zr(n=>this._emit(Er(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(t,this._global,this._list,this._add)}_createRow(){let t=document.createElement("details"),n=document.createElement("summary"),i={row:t,summary:n};i.form=zr(r=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=Er(o[s],r),this._updateRules(o))});let a=document.createElement("div");a.className="tools";for(let r of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let c=l+(r==="up"?-1:1);r==="remove"?s.splice(l,1):c>=0&&c<s.length&&([s[l],s[c]]=[s[c],s[l]]),this._updateRules(s),r!=="remove"&&(i.row.open=!1,this._rows[c].row.open=!0,this._rows[c].summary.focus())}),a.append(o),i[r]=o}t.append(n,i.form,a),this._list.append(t),this._rows.push(i)}_loadAccounts(){let{user:t,connection:n,callWS:i}=this._hass;this._identity===t?.id&&this._admin===t?.is_admin&&this._connection===n||(Object.assign(this,{_identity:t?.id,_admin:t?.is_admin,_connection:n}),this._accounts=t?.id?[{value:t.id,label:t.name||t.id}]:[],!(!t?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(a=>{this._identity!==t.id||this._connection!==n||!this._admin||(this._accounts=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let t=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=sl[t],i=!!this._value&&this._value.enabled!==!1,a=[Ce("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),a.push(Mr(n,this._accounts,this._value.users))),Cr(this._global,this._hass,a,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let r=this._rules();for(;this._rows.length<r.length;)this._createRow();for(;this._rows.length>r.length;)this._rows.pop().row.remove();r.forEach((o,s)=>{let l=o||{},c=this._rows[s];c.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let d of["up","down","remove"])c[d].textContent=n[d];c.up.disabled=s===0,c.down.disabled=s===r.length-1,Cr(c.form,this._hass,ll(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:Lr(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",ki);var Nr=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),zi=e=>!!(e&&typeof e=="object"&&!Array.isArray(e)),Sn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),cl=(e,t)=>Object.hasOwn(e??{},t),Si=e=>e==null||e==="",Ei={text:{}},Mi={entity:{}},jt={boolean:{}},Ci={ui_action:{}},it=(e,t,n=1)=>({number:{mode:"box",...e==null?{}:{min:e},...t==null?{}:{max:t},step:n}}),An=(e,t=!1)=>({choices:e,multiple:t}),le=(e,t,n,i=Ei,a={})=>({name:e,fr:t,en:n,selector:i,...a});function vt(e,t,n,i,a){return{id:e,fr:t,en:n,scope:i,fields:a}}var Pt=[],dl=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],Tr=[le("enabled","Afficher cet emplacement","Show this slot",jt,{kind:"slot_enabled"}),le("primary_entity","Entité principale","Primary entity",Mi,{key:"primary",kind:"entity_src"}),le("secondary_entity","Entité secondaire","Secondary entity",Mi,{key:"secondary",kind:"entity_src"})],Pr=[le("name","Nom","Name"),le("icon","Icône","Icon",{icon:{}}),le("color","Couleur","Color"),le("primary_unit","Unité principale","Primary unit"),le("primary_precision","Décimales de la valeur principale","Primary decimals",it(0,6))],jr=[le("primary_text","Valeur principale en texte ou modèle","Primary text or template",Ei,{key:"primary",kind:"text_src"}),le("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",Ei,{key:"secondary",kind:"text_src"}),le("invert_flow","Inverser le sens du flux","Reverse flow direction",jt,{fallback:!1}),le("animate","Animer les reflets","Animate reflections",jt,{fallback:!0}),le("deadband","Seuil minimal d’animation","Animation deadband",it(0,null,"any")),le("tap_action","Appui sur le bloc","Slot tap action",Ci),le("primary_tap_action","Appui sur la valeur principale","Primary tap action",Ci),le("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",Ci)];function ul(e){switch(e){case"flow":return[vt("appearance","","",Pt,[le("height","Hauteur à trois rangées (px)","Three-row height (px)",it(280,600))]),...dl.map(([t,n],i)=>vt("slot"+(i+1),i+1+" · "+t,i+1+" · "+n,["slots",String(i+1)],[...Tr,...Pr,...jr]))];case"weather":return[vt("main","","",Pt,[le("presentation","Présentation météo","Forecast display",An([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),le("forecast_type","Période","Forecast type",An([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),le("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:t=>(t.presentation??"strip")==="strip"})]),vt("appearance","","",Pt,[le("count","Nombre de prévisions","Number of forecasts",it(1,12)),le("precision","Décimales des prévisions","Forecast decimals",it(0,1)),le("strip_height","Hauteur du bandeau (px)","Strip height (px)",it(40,140),{when:t=>(t.presentation??"strip")==="strip"}),le("show_current","Conditions actuelles","Current conditions",An([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:t=>(t.presentation??"strip")!=="strip"}),le("show_details","Afficher le détail sélectionné","Show selected forecast detail",jt,{fallback:!0,when:t=>(t.presentation??"strip")!=="strip"})])];case"wind_rose":return[vt("main","","",Pt,[le("speed_entity","Entité de vitesse du vent","Wind speed entity",Mi),le("hours","Période initiale","Initial period",An([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24})]),vt("appearance","","",Pt,[le("show_period_buttons","Afficher les boutons de période","Show period buttons",jt,{fallback:!0}),le("max_size","Diamètre maximal (px)","Maximum diameter (px)",it(120,720))])];default:return[]}}function Ir(e,t){return t.reduce((n,i)=>n?.[i],e)}function Fr(e,t){return Ir(e,t)??{}}function Rr(e,t,n){if(!t.length)return n;let[i,...a]=t,r=Rr(e?.[i],a,n),o=Array.isArray(e)||typeof i=="number"?[...Array.isArray(e)?e:[]]:{...e};return r===void 0&&!Array.isArray(o)?delete o[i]:o[i]=r,o}function pl(e,t,n){let i=e[t.key??t.name];switch(t.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return Sn(i)?i:void 0;case"text_src":return Sn(i)?void 0:i;case"numeric_choice":return String(i??t.fallback);default:return i??t.auto??t.fallback}}function Br(e,t){let n={},i=Fr(e,t.scope);for(let a of t.fields){if(a.when&&!a.when(e))continue;let r=pl(i,a,Ir(e,t.scope)!=null);r!==void 0&&(n[a.name]=r)}return n}function ml(e,t,n){let i=Br(e,t),a={...Fr(e,t.scope)},r=!1;for(let s of t.fields){if(s.when&&!s.when(e))continue;let l=s.key??s.name,c=n[s.name];if(Nr(i[s.name],c)||!cl(n,s.name)&&(s.fallback!==void 0||s.auto||["tri","slot_enabled"].includes(s.kind)))continue;let d=c;s.kind==="tri"?d=c==="yes"?!0:c==="no"?!1:void 0:s.kind==="numeric_choice"?d=Si(c)?void 0:Number(c):s.auto&&c===s.auto&&(d=void 0),s.kind==="entity_src"&&!Sn(d)&&(d=void 0),!(s.kind==="text_src"&&Si(d)&&Sn(a[l]))&&(Si(d)?delete a[l]:a[l]=d,r=!0)}if(!r)return e;zi(a)&&!Object.keys(a).length&&(a=void 0);let o=Rr(e,t.scope,a);return t.scope.length&&zi(o[t.scope[0]])&&!Object.keys(o[t.scope[0]]).length&&delete o[t.scope[0]],Nr(e,o)?e:o}function hl(e,t){let n=e.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,a,r])=>({value:i,label:t==="fr"?a:r}))}}),{name:e.name,label:e[t],selector:n}}var Li=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._value=t,this.render()}get value(){return this._value}set hass(t){this._hass=t,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let t=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=Ae(this._value);if(this.layout!==n||this.language!==t){this.layout=n,this.language=t,this.groups=[];let i=document.createElement("style");i.textContent=Xe,this.shadowRoot.replaceChildren(i);let a=this.hasAttribute("appearance"),r=ul(n).filter(o=>o.id==="appearance"===a);if(n==="flow"&&!a){let o=document.createElement("section"),s=document.createElement("h3");s.textContent=t==="fr"?"Emplacements":"Slots",o.append(s),this.shadowRoot.append(o);for(let l of r){let c=this.addDetails(o,l[t]);this.addForm({...l,fields:Tr},c);let d=this.addDetails(c,t==="fr"?"Apparence":"Appearance");this.addForm({...l,fields:Pr},d);let h=this.addDetails(c,t==="fr"?"Options avancées":"Advanced options");this.addForm({...l,fields:jr},h)}}else for(let o of r)this.addForm(o,this.shadowRoot)}for(let i of this.groups)this.refreshSection(i)}addDetails(t,n){let i=document.createElement("details"),a=document.createElement("summary");return a.textContent=n,i.append(a),t.append(i),i}addForm(t,n){let i=n.localName==="details"?n:void 0,a={sec:t,parent:n,details:i};i?.addEventListener("toggle",()=>this.refreshSection(a)),this.groups.push(a)}refreshSection(t){let{sec:n,parent:i,details:a}=t;if(a&&!a.open)return;if(!t.form){let c=document.createElement("ha-form");c.computeLabel=d=>d.label,c.addEventListener("value-changed",d=>{if(d.target!==c||(d.stopPropagation(),!zi(d.detail?.value)))return;let h=ml(this._value,n,d.detail.value);h!==this._value&&(this._value=h,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:h},bubbles:!0,composed:!0})))}),i.append(c),t.form=c}let r=t.form,o=n.fields.filter(c=>!c.when||c.when(this._value)),s=o.map(c=>c.name).join("|");s!==t.schemaKey&&(r.schema=o.map(c=>hl(c,this.language)),t.schemaKey=s);let l=Br(this._value,n);r.hass=this._hass,Ge(r,l)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",Li);var Ze=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),at=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),zn=e=>typeof e=="string"&&/\{[{%#]/.test(e);function It(e,t,n){return typeof e.name=="string"&&e.name.trim()&&!zn(e.name)?e.name:t.states?.[e.entity]?.attributes.friendly_name||e.entity||n}var Ft=e=>typeof e=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(e),qr=["off","idle","standby","unknown","unavailable"],fl=[{condition:"state",state_not:qr}];function ji(e){return e?.length?Ze(e,fl)?"active":Ze(e,[{condition:"state",state:"on"}])?"on":Ze(e,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function Or(e){return e.illustration!==void 0?"illustration":"image"}function En(e,t){switch(t){case"alert_badge":return e.alert_manager!==!1&&e.alert_manager?.show_badge!==!1;case"image_url":{let n=e[Or(e)];return at(n)?n.image:n}case"secondary_text":return at(e.secondary)?e.secondary.text:Ft(e.secondary)?void 0:e.secondary;case"secondary_entity":return Ft(e.secondary)?e.secondary:e.secondary?.entity;case"destination_mode":return e.tap_action&&e.tap_action.action!=="navigate"?"action":"navigate";case"path":return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0;case"temperature_entity":case"humidity_entity":return nr(e,t);case"show_state":return e.show_state??(bt(e)?!0:void 0);case"variant":{let n=Ae(e);return n==="thermostat"?e.variant==="dial"?"dial":"ruler":n==="cover"?e.variant==="illustrated"?"illustrated":"ruler":n==="panel"?e.variant==="strip"?"strip":"classic":e.variant??(n==="header"?"page":"classic")}case"layout":return e.layout??"stacked";case"media_layout":return e.media_layout??"classic";case"mode":return e.mode??"light";case"min":case"max":case"precision":return e[t]??(Ae(e)==="gauge"?{min:0,max:100,precision:1}[t]:void 0);case"threshold_background":return e.background!==!1;case"transition":return e.transition??"smooth";case"header_buttons":case"title_size":return e[t]??"standard";case"control_layout":case"sub_button_layout":return e[t]??"inline";case"art_align":case"light_reading":return e[t]??"default";case"visibility_preset":return ji(e.visibility);case"square_mode":return e.controls==="measure"?"measure":"default";case"controls":return e.controls===!1?"none":e.controls??"auto";case"type":case"compact_mode":return e[t]??"default";case"value_style":return e[t]??"text";case"control":return e[t]??"auto";default:return e[t]}}function ze(e,t,n){n==null||n===""?delete e[t]:e[t]=n}function gl(e,t,n){if(Ze(En(e,t),n))return e;let i={...e};switch(t){case"alert_badge":{n===!0&&e.alert_manager===!1?delete i.alert_manager:i.alert_manager={...at(e.alert_manager)?e.alert_manager:{},show_badge:n};break}case"image_url":{let a=Or(e);at(e[a])?(i[a]={...e[a]},ze(i[a],"image",n)):ze(i,a,n);break}case"destination_mode":n==="action"?i.tap_action={action:"more-info"}:delete i.tap_action;break;case"path":n?i.tap_action={...e.tap_action,action:"navigate",navigation_path:n}:delete i.tap_action;break;case"secondary_entity":case"secondary_text":{if(!at(e.secondary)&&t==="secondary_text"&&!Ft(e.secondary))ze(i,"secondary",n);else{let a=at(e.secondary)?{...e.secondary}:{};Ft(e.secondary)?a.entity=e.secondary:e.secondary!=null&&!at(e.secondary)&&(a.text=e.secondary),ze(a,t.slice(10),n),Object.keys(a).length?i.secondary=a:delete i.secondary}break}case"temperature_entity":case"humidity_entity":{let a=e.sub_buttons??[],r=a.findIndex(s=>bt(s)===t),o=r<0?{css_class:t==="temperature_entity"?"room-temperature":"room-humidity"}:{...a[r]};ze(o,"entity",n),i.sub_buttons=[...a],r>=0?i.sub_buttons[r]=o:n&&i.sub_buttons.push(o);break}case"threshold_background":ze(i,"background",n===!1?!1:void 0);break;case"layout":ze(i,t,n==="stacked"?void 0:n);break;case"title_size":ze(i,t,n==="large"?n:void 0);break;case"controls":ze(i,t,n==="auto"?void 0:n==="none"?!1:n);break;case"square_mode":ze(i,"controls",n==="measure"?"measure":void 0);break;case"visibility_preset":n==="always"?delete i.visibility:n==="active"?i.visibility=[{condition:"state",state_not:[...qr]}]:(n==="on"||n==="playing")&&(i.visibility=[{condition:"state",state:n}]);break;default:ze(i,t,n)}return i}var Fe={...yr,badge:["Pastille d’état","Status badge"],gaugeReadings:["Mesures sous la jauge","Readings below the gauge"],readingSections:["Sections","Sections"],readingRows:["Lignes","Rows"],sectionName:["Titre de la section (facultatif)","Section title (optional)"],addReading:["Ajouter une mesure","Add a reading"],addReadingRow:["Ajouter une ligne","Add a row"],addReadingSection:["Ajouter une section","Add a section"],newReading:["Nouvelle mesure","New reading"],newReadingRow:["Nouvelle ligne","New row"],readingSection:["Section","Section"],cancelReading:["Annuler l’ajout","Cancel adding"],gaugeBoundsError:["Le minimum doit être inférieur au maximum.","The minimum must be lower than the maximum."],destination_mode:["Comportement du bouton","Button behavior"],presentation:["Présentation","Presentation"],entity:["Entité","Entity"],automation_entity:["Entité du mode automatique","Automatic mode entity"],name:["Nom","Name"],icon:["Icône","Icon"],variant:["Variante","Variant"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Bouton dans la tuile","Inline button"],activity_visibility:["Visibilité","Visibility"],attribute:["Attribut (facultatif)","Attribute (optional)"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],advanced:["Options avancées","Advanced options"],measurements:["Mesures","Measurements"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"],mode_buttons:["Boutons de mode","Mode buttons"],addMode:["Ajouter un mode","Add mode"],newMode:["Nouveau mode","New mode"],mode_value:["État correspondant à ce mode","State matching this mode"],mode_badge:["Badge Auto / Manuel","Auto / Manual badge"],state:["État","State"]},bl={thermostat:["Thermostat","Thermostat"],cover:["Volet","Cover"],humidifier:["Humidificateur","Humidifier"],weather:["Entité météo","Weather entity"],wind_rose:["Entité de direction du vent","Wind direction entity"]},Wr={...vr,destination_mode:[["navigate","Ouvrir une destination","Open a destination"],["action","Exécuter une action","Perform an action"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["humidity","Consigne d’humidité","Target humidity"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"],["metrics","Mesures","Measurements"]],value_style:[["text","Texte","Text"],["button","Bouton","Button"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function Ni(e,t,n){let i=gr[e],a=n??Wr[e]??i?.options,r;return a?r={select:{mode:"dropdown",options:a.map(([o,s,l])=>({value:o,label:t?l:s}))}}:i?.selector?r=i.selector:e==="text"?r={text:{multiline:!0}}:e==="path"?r={navigation:{}}:e==="entity"||e.endsWith("_entity")?r={entity:{}}:e==="room_control_columns"?r={number:{mode:"box",min:1,max:6,step:1}}:["information","palette"].includes(e)?r={object:{}}:e==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(e)?r={boolean:{}}:e.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:e,label:Fe[e]?.[t]??(t?i?.en:i?.fr)??e,selector:r}}var Ti=e=>typeof e=="string"?{entity:e}:e||{},wt=["tap_action","hold_action","double_tap_action"],xl=new Set(["show_background","hover","value_background","enabled"]);function Dr(e,t){let n=En(e,t);if(n!==void 0)return n;let i=Ae(e);return t==="show_name"?i?!0:!!e.name:t==="show_icon"?i==="square"?!(e.illustration||e.image):void 0:t==="show_state"&&["compact","square","panel"].includes(i)||xl.has(t)?!0:void 0}var Cn;function yl(){return customElements.get("ha-form")?Promise.resolve():(Cn||(Cn=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{Cn=void 0})),Cn)}var Pi;function vl(){return customElements.get("ha-card-conditions-editor")?Promise.resolve():(Pi??=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"conditional",conditions:[],card:{type:"markdown",content:""}})).constructor.getConfigElement(),!customElements.get("ha-card-conditions-editor"))throw new Error("Conditions editor unavailable")})().finally(()=>{Pi=void 0}),Pi)}var Ii=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[]}setConfig(t){Ze(this._config,t)||(this._draft=this._rangeDraft=this._readingDraft=this._gaugeBoundsDraft=void 0),this._config=t,this._render()}set hass(t){let n=(t?.language||t?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=t,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{for(let{form:i}of this._forms)i.hass=t;this._custom?.forEach(({element:i})=>{i.hass=t}),this._conditionEditors?.forEach(({editor:i})=>{i.hass=t})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,yl().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let t=document.createElement("p");t.setAttribute("role","alert"),t.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(t),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(t){Ze(this._config,t)||(this._config=t,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0})))}_details(t,n,i,a){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let o=document.createElement("summary");if(a){let s=document.createElement("ha-icon");s.icon=a,s.setAttribute("aria-hidden","true"),o.append(s)}return o.append(n),r.append(o),t.append(r),r}_form(t,n,i,a,r={}){let o=document.createElement("ha-form");o.hass=this._hass,o.schema=n.map(c=>Array.isArray(c)?Ni(c[0],this._language,c[1]):Ni(c,this._language));let s=i(),l=At[Ae(s)];for(let c of o.schema)c.name==="entity"&&l&&(c.selector={entity:{filter:[{domain:l}]}}),c.selector.icon&&zn(s[c.name])&&(c.selector={text:{multiline:!0}});o.computeLabel=c=>r[c.name]??c.label,o.addEventListener("value-changed",c=>{if(c.stopPropagation(),c.target!==o||!c.detail?.value)return;let d=i(),h=d;for(let{name:p}of o.schema){let m=Dr(d,p),x=c.detail.value[p];x===void 0&&(m===void 0||!Object.hasOwn(xt(o),p))||m==null&&(x===""||x===!1)||Ze(m,x)||(h=gl(h,p,x))}h!==d&&a(h)}),this._forms.push({form:o,read:i}),t.append(o)}_nested(t,n,i,a,r,o){let s=this._details(t,Ni(n,this._language).label,i+n),l=()=>a()[n]||{},c=d=>{let h={...a()};ze(h,n,Object.keys(d).length?d:void 0),r(h)};if(n==="range"){let d=()=>this._rangeDraft??l();this._form(s,o,d,h=>{let p=!!h.entity;try{Wt({...a(),range:h})}catch{p=!1}p?(this._rangeDraft=void 0,c(h)):(this._rangeDraft=h,this._render())}),this._button(s,Fe.remove[this._language],()=>{this._rangeDraft=void 0,c({}),this._render()})}else this._form(s,o,l,c);return{group:s,get:l,update:c}}_thresholds(t,n,i,a){let{group:r,get:o,update:s}=this._nested(t,"color_thresholds",n,i,a,["enabled","entity","transition","threshold_background"]),l=()=>Array.isArray(o().values)?o().values:[],c=d=>{this._structure=void 0,s({...o(),values:d})};for(let[d,h]of l().entries()){let p=this._details(r,String(h.value??d+1),n+"threshold"+d);this._form(p,["value","color"],()=>l()[d],m=>s({...o(),values:l().map((x,g)=>g===d?m:x)})),this._button(p,Fe.remove[this._language],()=>c(l().filter((m,x)=>x!==d)),{icon:"mdi:delete-outline"})}this._button(r,this._language?"Add threshold":"Ajouter un seuil",()=>{let d=l().length;c([...l(),{}]);let h=this.shadowRoot.querySelector('details[data-key="'+n+"threshold"+d+'"]');h&&(h.open=!0)})}_button(t,n,i,{icon:a,disabled:r}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!r,o.title=n,a){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=a,o.append(s)}else o.textContent=n;o.addEventListener("click",i),t.append(o)}_roomMeasurements(t,n,i,a){let r=l=>Fe[l][this._language],o=document.createElement("section"),s=document.createElement("h3");s.textContent=r("measurements"),o.append(s),t.append(o);for(let l of["temperature_entity","humidity_entity"]){let c=document.createElement("div");o.append(c),this._form(c,[l],n,i);let d=[...a].filter(([,p])=>p===l);if(!d.length)continue;let h=this._details(c,r(l)+" · "+r("appearance"),l);for(let[p]of d){let m=()=>Ti(this._config.sub_buttons[p]),x=m(),g=d.length===1?h:this._details(h,It(x,this._hass,r(l)),l+p),f=v=>{let _=[...this._config.sub_buttons];_[p]=v,i({...this._config,sub_buttons:_})};this._form(g,["show_state","icon"],m,f),this._form(this._details(g,r("actions"),l+p+"actions"),wt,m,f)}}}_visibility(t,n,i,a,r=!1){let o=this._details(t,Fe.activity_visibility[this._language],n+"visibility");r&&ji(i().visibility)!=="custom"&&this._form(o,["visibility_preset"],i,a);let s=!1,l=async()=>{if(!o.open||s)return;s=!0;try{await vl()}catch{if(o.isConnected){let d=document.createElement("p");d.textContent=this._language?"The conditions editor is unavailable.":"L’éditeur de conditions est indisponible.",o.append(d)}return}if(!o.isConnected)return;let c=document.createElement("ha-card-conditions-editor");c.addEventListener("value-changed",d=>{if(d.target!==c||!Array.isArray(d.detail?.value))return;d.stopPropagation();let h={...i()},p=h.visibility,m=[...d.detail.value];for(let[x,g]of(Array.isArray(p)?p:[p]).entries())g?.condition==="template"&&m.splice(x,0,g);ze(h,"visibility",m.length?m:void 0),a(h)}),o.append(c),this._conditionEditors.push({editor:c,read:i}),this._refreshConditions()};o.addEventListener("toggle",l),l()}_refreshConditions(){for(let{editor:t,read:n}of this._conditionEditors??[]){t.hass=this._hass;let i=n().visibility??n().conditions,a=(Array.isArray(i)?i:i?[i]:[]).filter(r=>r?.condition!=="template");Ze(t.conditions,a)||(t.conditions=structuredClone(a))}}_list(t,n,i){let a=n==="items"&&Ae(this._config)==="navigation",r=n==="items"&&!a,o=n==="mode_buttons",s=this._config[n]||[];if(!Array.isArray(s))return;let l=p=>Fe[p][this._language],c=o?this._details(t,l(n),n):document.createElement("section");if(o)this._form(c,["mode_entity","mode_state"],()=>this._config,p=>this._emit(p));else{let p=document.createElement("h3");p.textContent=l(a?"links":n),c.append(p),t.append(c)}let d=r&&this._draft,h=Array.from({length:s.length+ +!!d},(p,m)=>m).filter(p=>!i.has(p));for(let[p,m]of h.entries()){let x=m>=s.length,g=()=>Ti(x?this._draft:this._config[n]?.[m]),f=g(),v=l(o?"newMode":a?"newLink":r?"newItem":"newSub"),_=this._details(c,It(f,this._hass,v),n+m);_.firstElementChild.dataset.row=String(m),x&&(_.open=!0);let S=A=>{if(r&&!A.entity){x&&(this._draft=A,this._render());return}let z=[...this._config[n]||[]];z[m]=A,x&&(this._draft=void 0),this._emit({...this._config,[n]:z})};if(o)this._form(_,["name","state","tap_action"],g,S,{state:l("mode_value")});else{let A=Ae(this._config),z={compact:[["switch","Interrupteur","Switch"],["mode_badge","Badge de mode","Mode badge"],["select","Liste","Select"]],square:[["switch","Interrupteur","Switch"],["badge","Badge","Badge"]],header:[["metric","Mesure","Reading"],["select","Liste","Select"]],room:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]],panel:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]]},u=a?["destination_mode",...En(f,"destination_mode")==="navigate"?["path"]:[],"entity"]:r?["entity","control"]:["entity",["type",[Wr.type[0],...z[A]||[]]],"show_state"];this._form(_,u,g,S);let P=this._details(_,l("appearance"),n+m+"appearance");(a||r)&&this._form(P,r?["name","icon","image_url","secondary_text"]:["name","icon"],g,S),r&&this._visibility(_,n+m,g,S,!0),!a&&!r&&(this._form(P,["name","icon","show_name","show_icon","show_background","color","icon_color","background",...["compact","header"].includes(A)?["opacity"]:[],"attribute","precision","fixed_precision","numeric_only",...A==="header"?["badge_start","badge_end","badge_start_color","badge_end_color","feedback_entity","feedback_seconds","feedback_color"]:[],...A==="compact"?["group_name","image_url","width","subtitle","border_color"]:[],...A==="panel"?["active","disabled"]:[]],g,S),this._thresholds(P,n+m,g,S),this._visibility(_,n+m,g,S)),this._form(this._details(_,l("actions"),n+m+"actions"),a&&En(f,"destination_mode")==="navigate"?wt.slice(1):wt,g,S)}let M=document.createElement("div");M.className="tools",_.append(M);let C=A=>{if(x){this._draft=void 0,this._render();return}let z=[...this._config[n]];if(A){let u=h[p+A];[z[m],z[u]]=[z[u],z[m]]}else z.splice(m,1);this._structure=void 0,this._emit({...this._config,[n]:z})};x||(this._button(M,l("up"),()=>C(-1),{icon:"mdi:arrow-up",disabled:p===0}),this._button(M,l("down"),()=>C(1),{icon:"mdi:arrow-down",disabled:p===h.length-1})),this._button(M,l("remove"),()=>C(0),{icon:"mdi:delete-outline"})}this._button(c,l(o?"addMode":a?"addLink":r?"addItem":"addSub"),()=>{if(r)this._draft={},this._render();else{let p=[...this._config[n]||[],{}];this._emit({...this._config,[n]:p});let m=this.shadowRoot.querySelector('summary[data-row="'+(p.length-1)+'"]');m&&(m.parentElement.open=!0,m.focus())}},{disabled:!!d})}_readingControls(t,n,i,a){let r=document.createElement("div");r.className="tools",t.append(r);let o=s=>Fe[s][this._language];this._button(r,o("up"),()=>a(-1),{icon:"mdi:arrow-up",disabled:n===0}),this._button(r,o("down"),()=>a(1),{icon:"mdi:arrow-down",disabled:n===i-1}),this._button(r,o("remove"),()=>a(0),{icon:"mdi:delete-outline"})}_openReading(t){let n=this.shadowRoot.querySelector(`details[data-key="${t}"] > summary`);n&&(n.parentElement.open=!0,n.focus())}_readingTitle(t,n){this._readingTitles.push({summary:t.firstElementChild,title:n})}_readingList(t,n,i,a,r=!1){let o=d=>Fe[d][this._language],s=this._readingDraft?.key===n,l=i().length,c=o(r?"newReading":"newReadingRow");for(let d=0;d<l+Number(s);d++){let h=d===l,p=()=>h?this._readingDraft?.item??{}:i()[d],m=()=>It(p(),this._hass,c),x=this._details(t,m(),n+"-"+d);this._readingTitle(x,m),h&&(x.open=!0),this._form(x,["entity","name",...r?[]:["state","color"],"attribute","unit","precision","fixed_precision","tap_action"],p,g=>{if(!Ft(g.entity)&&(r||g.entity||!String(g.name??"").trim()||!g.tap_action)){h&&(this._readingDraft.item=g),this._render();return}let f=[...i()];f[d]=g,h&&(this._readingDraft=void 0),a(f)}),h?this._button(x,o("cancelReading"),()=>{this._readingDraft=void 0,this._render()}):this._readingControls(x,d,l,g=>{let f=[...i()],[v]=f.splice(d,1);g&&f.splice(d+g,0,v),a(f)})}!s&&(!r||l<3)&&this._button(t,o(r?"addReading":"addReadingRow"),()=>{this._readingDraft={key:n,item:{}},this._render(),this._openReading(n+"-"+l)},{disabled:!!this._readingDraft})}_readingSections(t,n,i){let a=l=>Fe[l][this._language],r=()=>n().sections??[],o=this._details(t,a("readingSections"),"reading-sections"),s=l=>i({...n(),sections:l});for(let[l,c]of r().entries()){let d="reading-section-"+l,h=()=>r()[l],p=()=>It(h(),this._hass,`${a("readingSection")} ${l+1}`),m=this._details(o,p(),d);this._readingTitle(m,p);let x=v=>{let _=[...r()];_[l]=v,s(_)};this._form(m,["name",["layout",[["stacked","En liste","List"],["inline","Sur une ligne","Inline"]]],...c.name?["collapsible"]:[]],h,v=>{v.name||delete v.collapsible,x(v)},{name:a("sectionName")});let g=document.createElement("section"),f=document.createElement("h3");f.textContent=a("readingRows"),g.append(f),m.append(g),this._readingList(g,d,()=>h().items,v=>x({...h(),items:v})),this._readingControls(m,l,r().length,v=>{let _=[...r()],[S]=_.splice(l,1);v&&_.splice(l+v,0,S),this._readingDraft=void 0,s(_)})}this._button(o,a("addReadingSection"),()=>{let l=r().length;s([...r(),{items:[]}]),this._openReading("reading-section-"+l)})}_gaugeBounds(t,n,i){let a=document.createElement("div"),r=()=>({...n(),...this._gaugeBoundsDraft});this._form(a,["min","max"],r,o=>{let{min:s=0,max:l=100}=o;if(!Number.isFinite(s)||!Number.isFinite(l)||l<=s||!Number.isFinite(l-s))this._gaugeBoundsDraft={min:o.min,max:o.max},this._render();else{this._gaugeBoundsDraft=void 0;let c={...n()};ze(c,"min",o.min),ze(c,"max",o.max),i(c)}}),this._gaugeBoundsError=document.createElement("p"),this._gaugeBoundsError.setAttribute("role","alert"),this._gaugeBoundsError.className="reading-error",this._gaugeBoundsError.textContent=Fe.gaugeBoundsError[this._language],a.append(this._gaugeBoundsError),t.append(a)}_component(t,n,i){let a=document.createElement(n);return a.addEventListener("value-changed",r=>{if(r.target!==a)return;if(r.stopPropagation(),!i){this._emit(r.detail.value);return}let o={...this._config};ze(o,i,r.detail.value),this._emit(o)}),this._custom.push({element:a,option:i}),t.append(a),a}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let t=this._config,n=Ae(t),i=n==="activities",a=n==="navigation",r=n==="thermostat",o=r?"mode_buttons":i||a?"items":"sub_buttons",s=["weather","wind_rose","flow"].includes(n);i||(this._draft=void 0),["details","gauge"].includes(n)||(this._readingDraft=void 0);let l=t[o],c=new Map;if(n==="room"&&Array.isArray(l))for(let v of Lt(t)){let _=bt(v);_&&c.set(v.index-1,_)}let d=v=>i&&ji(v?.visibility)==="custom",h=br(n,t),p=["compact","header","panel","thermostat","cover","humidifier"].includes(n)||t.pin!=null,m=["header","navigation"].includes(n)||t.reactions!=null,x=JSON.stringify([this._language,n,t.mode,h,p,m,n==="header"&&!!t.entity,t.media_layout,t.entity?.startsWith("media_player."),t.color_thresholds?.values?.length,zn(t.icon),Array.isArray(l)?l.map((v,_)=>[d(v),a&&!!v?.tap_action&&v.tap_action.action!=="navigate",zn(v?.icon),v?.color_thresholds?.values?.length,c.get(_)]):typeof l,this._draft&&d(this._draft),n==="gauge"&&t.information?.length,["details","gauge"].includes(n)&&t.sections?.map(v=>[v.items.length,!!v.name]),this._readingDraft?.key]),g=()=>this._config,f=v=>this._emit(v);if(this._structure!==x){this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(w=>w.dataset.key)),this._structure=x,this._forms=[],this._custom=[],this._conditionEditors=[],this._readingTitles=[],this._gaugeBoundsError=void 0;let v=document.createElement("style");v.textContent=Xe;let _=document.createElement("div");this.shadowRoot.replaceChildren(v,_);let S=w=>Fe[w][this._language],M=[];!i&&!a&&!["flow","details"].includes(n)&&(n!=="header"||t.entity)&&M.push("entity"),n==="header"&&M.push("name"),(n==="thermostat"||n==="cover")&&M.push("automation_entity"),r&&M.push(["variant",[["ruler","Réglette","Ruler"],["dial","Cadran circulaire","Circular dial"]]],"climate_controls"),n==="cover"&&M.push(["variant",[["ruler","Réglette","Ruler"],["illustrated","Volet illustré","Illustrated cover"]]]),n==="humidifier"&&M.push("light_entity"),n==="gauge"&&M.push("precision","unit","label"),n==="details"&&M.push("name","precision"),n==="compact"&&M.push("compact_mode","controls"),n==="square"&&M.push("square_mode");let C=wr(n,t);if(n!=="room"&&M.push(...C),M.length&&this._form(_,M,g,f,{entity:bl[n]?.[this._language]}),n==="gauge"){this._gaugeBounds(_,g,f);let w=this._details(_,S("gaugeReadings"),"gauge-readings");this._readingList(w,"information",()=>g().information??[],E=>f({...g(),information:E}),!0)}n==="details"&&this._readingSections(_,g,f),n==="room"&&this._roomMeasurements(_,g,f,c),s&&this._component(_,"signature-data-editor"),!s&&!["thermostat","cover","humidifier","gauge","details"].includes(n)&&(n!=="hue"||t.mode==="animation")&&this._list(_,o,c);let z=document.createElement("div");z.className="editor-options",_.append(z),r&&this._list(z,o,c);let u=this._details(z,S("appearance"),"appearance","mdi:palette-outline"),P=["header","details"].includes(n)?[]:["name"];!s&&!i&&!a&&!(n==="hue"&&t.mode==="scene")&&P.push("icon"),n==="cover"&&P.push("subtitle");let b=[...P,...h.filter(w=>w!=="color_thresholds")];n==="room"&&b.push(...C),n==="compact"&&b.push("value_style"),n==="gauge"&&b.push("subtitle","color","attribute"),n==="details"&&b.push("color"),n==="square"&&b.push("auto_height"),this._form(u,b,g,f,{name:this._language?"Display name (optional)":"Nom affiché (facultatif)"}),h.includes("color_thresholds")&&this._thresholds(u,n,g,f),s&&this._component(u,"signature-data-editor").setAttribute("appearance","");let T=this._details(z,S("advanced"),"advanced","mdi:tune-variant");if(this._form(T,i?["hide_empty","alert_badge"]:["alert_badge"],g,f),!i&&!a&&n!=="details"&&this._form(this._details(T,S("actions"),"actions"),["panel","gauge"].includes(n)?[...wt,"value_tap_action"]:wt,g,f),(n==="thermostat"||n==="cover")&&this._nested(T,"mode_badge",n,g,f,["state","tap_action"]),n==="gauge"&&(this._nested(T,"badge",n,g,f,["entity","name","color","tap_action"]),this._readingSections(T,g,f)),n==="compact"){let w=this._details(T,S("controls"),"compact-controls");this._form(w,["commands_only","presence_indicators","control_layout","sub_button_layout","sub_button_columns","sub_buttons_position","flat_button_padding"],g,f),this._nested(w,"range",n,g,f,["entity","min","max","step","unit","label","end_value","color"]),this._nested(w,"fill",n,g,f,["enabled","reference_entity","max"]),this._nested(w,"icon_actions",n,g,f,["label",...wt])}for(let w of[...p?["pin"]:[],...m?["reactions"]:[]]){let E=this._details(T,S(w),w),L=()=>{!E.open||E.children.length>1||(this._component(E,"signature-"+w+"-editor",w),this._refreshCustom())};E.addEventListener("toggle",L),L()}}for(let{form:v,read:_}of this._forms){let S={},M=_();for(let{name:C}of v.schema){let A=Dr(M,C);A!==void 0&&(S[C]=A)}Ge(v,S)}this._refreshCustom(),this._refreshConditions(),this._gaugeBoundsError&&(this._gaugeBoundsError.hidden=!this._gaugeBoundsDraft);for(let{summary:v,title:_}of this._readingTitles)v.textContent=_();for(let v of this.shadowRoot.querySelectorAll("summary[data-row]")){let _=Ti(l?.[Number(v.dataset.row)]||this._draft);v.textContent=It(_,this._hass,Fe[r?"newMode":a?"newLink":i?"newItem":"newSub"][this._language]),v.title=v.textContent}}_refreshCustom(){this._custom?.forEach(({element:t,option:n})=>{t.hass=this._hass,n&&(t.cardConfig=this._config),t.value=n?this._config[n]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",Ii);var Vr=`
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
${lt}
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

`;var Mn=new WeakMap,Fi=new WeakMap,$r={action:"none"},Hr={action:"more-info"};function wl(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function _l(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function kl(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[o,s]of e.entries()){let l=_l(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return o;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=o)}return r}function Bi(e){return((Ae(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?Hr:$r)}))}function Al(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function Ri(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=t.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,a+o+12-l)}let r=Fi.get(t);if(!r&&i){let o=y("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:o,bars:new Map},Fi.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),Fi.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function Kr(e){if(!e.visible)return;let t=kl(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function Sl(e){let t=()=>Kr(e),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,t);let{panel:i,page:a}=Al(e.root.host);e.page=a;let r=()=>{if(i){let o=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",o.left+"px"),e.card.style.setProperty("--panel-width",o.width+"px")}Ri(e)};e.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,t);a&&window.removeEventListener("resize",r),e.floating=!1,Ri(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function Cl(e,t,n){let i=y("style");i.textContent=Vr;let a=t==="navigation",r=y("ha-card",a?"structure-nav":"structure-header"),o=y(a?"nav":"div",a?"":n,r),s={root:e,card:r,frame:o,rows:[],rules:new Map,layout:t,variant:n};if(!a){let l=y(n==="section"?"h2":"h1","heading",o);s.heading=y("button","",l),s.headingArt=y("span","glyph",s.heading),s.headingText=y("span","label",s.heading),s.headingAlert=y("span","status",s.heading)}return s.group=y("div","group",o),a&&(s.empty=y("span","empty",o)),e.replaceChildren(i,r),Mn.set(e,s),a&&Sl(s),s}function zl(e){let t=y("button","item",e.group),n=y("span","glyph",t),i=y("span","caption",t),a=y("span","status",t);return{control:t,art:n,caption:i,badge:a}}function El(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=Ke(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function Ur(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,o=i.show_icon!==!1&&!!(r||n);e.hidden=!o,o&&((e._icon!==r||e._entity!==n||!e.firstChild)&&(e._icon=r,e._entity=n,e.replaceChildren(r?Y(r):Be(t,n,{}))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=a))}function Jr(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&ue(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function Ml(e,t,n,i,a){let{hass:r,root:o,config:s}=e,l=n.entity,c=r.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";El(e,t,d),t.item=n,t.control.dataset.pinIndex=String(a+1);let h=t.selector?.el||t.control;h.dataset.classes=n.css_class||"",n.feedback_color?h.style.setProperty("--feedback-color",H(n.feedback_color)):h.style.removeProperty("--feedback-color");for(let f of["start","end"]){let v=n["badge_"+f];v!==void 0&&String(v).trim()?h.setAttribute("data-badge-"+f,String(v).trim()):h.removeAttribute("data-badge-"+f),h.style.setProperty("--badge-"+f,H(n["badge_"+f+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let f=Date.parse(r.states?.[n.feedback_entity]?.state),v=f+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let _=Number.isFinite(f)&&f<=Date.now()&&v>0;h.toggleAttribute("data-feedback",_),_&&(t.feedbackTimer=setTimeout(()=>h.removeAttribute("data-feedback"),v))}else h.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let p=n.name??c?.attributes?.friendly_name??"",m=n.show_state||n.attribute||d?Ue(r,l,n):"",x=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?p:"",m].filter(Boolean).join(" · ");I(t.caption,x),t.caption.hidden=!x;let g=[p||(i?n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",g),t.control.title=g,Ur(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),d&&t.selector.update(r,l,g),!i){je(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let f=n.color_thresholds?t.art.style.color:H(n.background||n.color,"");h.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:f?`color-mix(in srgb, ${f} 16%, var(--surface))`:"",h.style.opacity=n.opacity==null?"":String(wl(n.opacity,1,0,1))}d||(Q(t.control,r,o.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),Jr(t.badge,r,St(s.alert_manager,n.alert_manager),l)}function Ll(e,t){if(e.connection!==e.hass.connection){for(let r of e.rules.values())r.release();e.rules.clear(),e.connection=e.hass.connection}let n=new Map;function i(r,o){if(!r||r.enabled===!1)return;if(!rt(r)){if(Array.isArray(r.conditions))for(let d of r.conditions)i(d,o);return}let s=ot(r,o),l=JSON.stringify(s);if(n.set(r,l),e.rules.has(l)||!e.connection?.subscribeMessage)return;let c={active:!0,release(){this.active=!1,this.stop?.()}};e.rules.set(l,c),Promise.resolve(e.connection.subscribeMessage(d=>{!c.active||d.result===c.result||(c.result=d.result,queueMicrotask(()=>{c.active&&e.root.host.isConnected&&Gr(e)}))},{type:"subscribe_condition",condition:s})).then(d=>{c.active?c.stop=d:d()}).catch(()=>{})}for(let r of t)if(Array.isArray(r.visibility))for(let o of r.visibility)i(o,r.entity);let a=new Set(n.values());for(let[r,o]of e.rules)a.has(r)||(o.release(),e.rules.delete(r));return n}function Gr(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=Bi(n),e.itemsConfig=n);let r=e.items,o=Ll(e,r),s=[];for(r.forEach((l,c)=>{let d=e.rows[c]??(e.rows[c]=zl(e)),h=Pe(t,l.visibility,l.entity,p=>e.rules.get(o.get(p))?.result);h&&Ml(e,d,l,a,c),(d.selector?.el||d.control).hidden=!h,h&&s.push({...l,index:c})});e.rows.length>r.length;){let l=e.rows.pop();clearTimeout(l.feedbackTimer),(l.selector?.el||l.control).remove()}if(e.group.hidden=!s.length,e.visible=s,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",l),i.hidden=!s.length&&!l,e.empty.hidden=!!s.length,!s.length&&l&&I(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let c=!l&&!i.hidden;e.floating!==c&&(e.floating=c,Ri(e)),Kr(e)}else{let l=n.entity,c=n.name??t.states?.[l]?.attributes?.friendly_name??l??"";I(e.headingText,String(c)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(c)),Ur(e.headingArt,t,l,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.icon_opacity_unavailable!=null)&&je(e.headingArt,{...n,show_background:!1},t,l);let d=n.tap_action??(l?Hr:$r);e.heading.disabled=d.action==="none"&&!n.hold_action&&!n.double_tap_action,Q(e.heading,t,e.root.host,l,{...n,tap_action:d}),Jr(e.headingAlert,t,n.alert_manager,l)}}function Yr(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=Mn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(Ln(e),r=Cl(e,i,a)),r.config=t,r.hass=n,Gr(r)}var Xr=(e,t,n)=>Yr(e,t,n,"header"),Zr=(e,t,n)=>Yr(e,t,n,"navigation");function Ln(e){let t=Mn.get(e);if(t){Mn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect();for(let n of t.rules.values())n.release()}}function V(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function ce(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function B(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&V(i,"class",t),i}function Nn(e,t){let n=B("style");n.textContent=t;let i=B("ha-card");return e.replaceChildren(n,i),i}function Tn(e,t,n){let i=new Set(me(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let a=[...i],r=ue(t,n,a);r?(e.badge||(e.badge=B("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),_e(e.host,t,n,a)}var Rt=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en",Nl={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function Pn(e,t){let n=e.locale?.number_format,i=n==="system"?void 0:Nl[n]??Rt(e);return new Intl.NumberFormat(i,{...t,useGrouping:n!=="none"})}var Qr=`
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
`;var jn=new WeakMap,Di=e=>e&&!["unknown","unavailable"].includes(e.state);function Tl(e,t,n,i,a,r=a(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=o:a(c.date)>=r)).sort((c,d)=>c.date-d.date).slice(0,n),l=s.flatMap(c=>[O(c.temperature),O(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function Pl(e){let t=Nn(e,Qr),n=B("div","sw-canvas"),i=B("div","sw-clock"),a=B("time"),r=B("span");i.append(a,r),i.hidden=!0;let o=B("div","sw-current"),s=B("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=B("div"),c=B("div","sw-name"),d=B("div","sw-condition");l.append(c,d);let h=B("button","sw-current-temperature");h.type="button";let p=B("span"),m=B("span","sw-current-unit");h.append(p,m),o.append(s,l,h);let x=B("div","sw-current-metrics"),g=B("div","sw-toolbar"),f=B("div","sw-tabs");V(f,"role","group"),g.appendChild(f);let v=B("div","sw-forecast"),_=B("div","sw-status");V(_,"role","status");let S=B("div","sw-message"),M=B("ha-icon"),C=B("span");V(S,"role","status"),V(M,"aria-hidden","true"),S.append(M,C),S.hidden=!0;let A=B("div","sw-detail");V(A,"aria-live","polite");let z=B("span","sw-detail-title");A.appendChild(z),n.append(i,o,x,g,v,_,S,A),t.appendChild(n);let u={host:t,canvas:n,current:o,currentIcon:s,name:c,condition:d,temperature:h,temperatureValue:p,temperatureUnit:m,metrics:x,toolbar:g,tabs:f,forecast:v,status:_,detail:A,detailTitle:z,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};u.moreInfo=(T,w)=>{T.stopPropagation(),w&&fe(u.hass,e.host,w,{action:"more-info"},T.currentTarget)},h.addEventListener("click",T=>u.moreInfo(T,u.temperatureEntity)),u.stopSubscription=()=>{let T=u.subscription;T&&(T.active=!1,T.unsubscribe&&Promise.resolve(T.unsubscribe()).catch(()=>{}),u.subscription=null)},u.dispose=()=>{u.disposed=!0,u.stopSubscription(),u.connection?.removeEventListener?.("ready",u.retryForecast),clearTimeout(u.clockTimer),document.removeEventListener("visibilitychange",u.visibility),t.remove()},u.scheduleClock=()=>{if(clearTimeout(u.clockTimer),u.disposed||document.hidden)return;let T=u.layout==="strip"?6e4:36e5;u.clockTimer=setTimeout(()=>{u.render(!0),u.scheduleClock()},T-Date.now()%T+20)},u.visibility=()=>{document.hidden||u.render(!0),u.scheduleClock()},document.addEventListener("visibilitychange",u.visibility),u.retryForecast=()=>{u.phase!=="error"||u.disposed||(u.subscriptionKey=null,u.subscribe(),u.render())},u.subscribe=()=>{u.phase==="error"&&u.weather!==u.failedWeather&&(u.subscriptionKey=null);let T=[u.connection,u.entity,u.period,!!Di(u.weather),u.types.includes(u.period)];if(u.subscriptionKey&&T.every((E,L)=>E===u.subscriptionKey[L]))return;if(u.stopSubscription(),u.subscriptionKey=T,u.phase=Di(u.weather)?u.types.includes(u.period)?"loading":"unsupported":"unavailable",u.phase==="unavailable"?u.forecasts={}:u.phase==="unsupported"&&delete u.forecasts[u.period],u.phase!=="loading"||!u.connection?.subscribeMessage){u.phase==="loading"&&(u.phase="unavailable");return}let w=u.subscription={active:!0};u.connection.subscribeMessage(E=>{!w.active||u.disposed||(u.forecasts[u.period]=Array.isArray(E.forecast)?E.forecast:[],u.recordInputs=null,u.phase="ready",u.render(!0))},{type:"weather/subscribe_forecast",forecast_type:u.period,entity_id:u.entity}).then(E=>{w.active?w.unsubscribe=E:Promise.resolve(E()).catch(()=>{})}).catch(()=>{!w.active||u.disposed||(u.forecasts[u.period]=[],u.failedWeather=u.weather,u.phase="error",u.render(!0))})},u.readCurrent=T=>{let w=u.weather,E=Di(w)?T==="condition"?w.state:w.attributes?.[T]:null,L={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[T],N=w?.attributes?.[L]??(T==="humidity"?"%":"");return{value:T==="condition"?E:O(E),unit:N,entity:u.entity}},u.format=(T,w=0)=>{if(T===null)return"—";w=Math.floor(Math.max(0,Math.min(2,O(w)??0)));let E="number|"+w;return u.formatters.has(E)||u.formatters.set(E,Pn(u.hass,{minimumFractionDigits:w,maximumFractionDigits:w})),u.formatters.get(E).format(Object.is(T,-0)?0:T)},u.date=(T,w)=>{let E="date|"+w;return u.formatters.has(E)||u.formatters.set(E,new Intl.DateTimeFormat(w==="key"?"en-CA":u.language,{timeZone:u.timeZone,...w==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:w==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(u.hass.locale?.time_format)?{hourCycle:u.hass.locale.time_format==="12"?"h12":"h23"}:{}}:w==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:w==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),u.formatters.get(E).format(T)},u.conditionName=T=>T?u.hass.localize?.("component.weather.entity_component._.state."+T)||u.labels.conditions[T]||T:u.labels.unavailable;let P={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};u.icon=(T,w)=>{V(T,"icon","mdi:"+(P[w]||"weather-cloudy")),T.style.color=["sunny","partlycloudy","clear-night"].includes(w)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(w)?"var(--sw-rain)":"var(--sw-cloud)"};let b={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return u.render=(T=!1)=>{if(u.disposed)return;let w=new Date,E=u.layout==="strip"&&u.options.message_entity?u.hass.states[u.options.message_entity]?.state?.trim():"",L=E&&E!=="unknown"&&E!=="unavailable"?E:"",N=[L,u.optionsKey,u.weather,u.language,u.numberFormat,u.timeZone,u.hass.locale?.time_format,u.hass.config?.unit_system?.temperature,u.forecasts[u.period],u.period,u.phase,u.selected,Math.floor(w.getTime()/36e5)];if(!T&&u.inputs&&N.length===u.inputs.length&&N.every((j,W)=>j===u.inputs[W]))return;if(u.inputs=N,n.classList.toggle("message-slot",u.layout==="strip"&&!!u.options.message_entity),S.hidden=!L,ce(C,L),L){S.title=L;let W=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(L)?"mdi:cake-variant-outline":"mdi:message-text-outline";M.icon!==W&&(M.icon=W)}i.hidden=u.layout!=="strip",i.hidden||(ce(a,u.date(w,"hour")),a.dateTime=w.toISOString(),ce(r,u.date(w,"shortdate")));let F=u.layout!=="strip"&&(u.options.show_current??u.layout==="summary");if(u.current.hidden=!F,n.style.height=u.layout==="strip"&&Number.isFinite(u.options.strip_height)?u.options.strip_height+"px":"",V(n,"data-layout",u.layout),V(n,"aria-label",u.options.name||u.configName||u.labels.weather),F){let j=u.readCurrent("temperature"),W=u.readCurrent("condition");ce(u.name,u.options.name||u.configName||u.weather?.attributes?.friendly_name||u.labels.weather),ce(u.condition,u.conditionName(W.value)),u.icon(u.currentIcon,W.value),ce(u.temperatureValue,u.format(j.value,1)),ce(u.temperatureUnit,j.value===null?"":j.unit),u.temperatureEntity=j.entity,V(u.temperature,"aria-label",u.labels.temperature+" · "+u.temperatureValue.textContent+" "+u.temperatureUnit.textContent)}let U=new Set(["humidity","wind_speed"]),X=[...U].join("|");Object.entries(u.metricNodes).forEach(([j,W])=>{W.el.hidden=!F||!U.has(j)});for(let j of U){let W=u.metricNodes[j];if(!W){let ae=B("button","sw-metric");ae.type="button";let Z=B("ha-icon");V(Z,"icon","mdi:"+b[j]),V(Z,"aria-hidden","true");let ne=B("span");ae.append(Z,ne),u.metrics.appendChild(ae),W=u.metricNodes[j]={el:ae,value:ne},ae.addEventListener("click",de=>u.moreInfo(de,W.entity))}let $=u.readCurrent(j);W.el.hidden=!F||$.value===null,W.entity=$.entity,ce(W.value,typeof $.value=="string"?$.value:u.format($.value,0)+($.value===null||!$.unit?"":" "+$.unit)),V(W.el,"aria-label",u.labels[j]+" · "+W.value.textContent),V(W.el,"title",u.labels[j]),u.metricOrder!==X&&u.metrics.appendChild(W.el)}u.metricOrder=X,u.metrics.hidden=!F||!Object.values(u.metricNodes).some(j=>!j.el.hidden);for(let[j,W]of Object.entries(u.tabNodes))W.hidden=u.layout!=="summary"||!u.types.includes(j);for(let j of u.types){if(!u.tabNodes[j]){let $=B("button","sw-tab");$.type="button",u.tabs.appendChild($),u.tabNodes[j]=$,$.addEventListener("click",ae=>{ae.stopPropagation(),u.period!==j&&(u.period=j,u.selected=0,u.selectedDate=null,u.subscribe(),u.render(!0))})}let W=u.tabNodes[j];ce(W,u.labels[j]),V(W,"aria-pressed",u.period===j),W.hidden=u.layout!=="summary"}u.tabs.hidden=u.layout!=="summary"||u.types.length<2,u.toolbar.hidden=u.tabs.hidden,V(u.tabs,"aria-label",u.labels.forecast);let q=u.weather?.attributes?.temperature_unit||u.hass.config?.unit_system?.temperature||"",D=u.date(w,"key"),ee=L?Math.min(u.count,2):u.count,he=[u.forecasts[u.period],u.period,u.timeZone,ee,Math.floor(w.getTime()/36e5),["loading","ready"].includes(u.phase)];if(!u.recordInputs||he.some((j,W)=>j!==u.recordInputs[W])){let j=he[5]?u.forecasts[u.period]||[]:[];u.recordCache=Tl(j,u.period,ee,w,W=>u.date(W,"key"),D),u.recordInputs=he}let{records:te,minimum:K,maximum:oe}=u.recordCache;if(u.selectedDate){let j=te.findIndex(W=>W.datetime===u.selectedDate);u.selected=j<0?0:j}u.selected=Math.min(u.selected,Math.max(0,te.length-1)),u.selectedDate=te[u.selected]?.datetime||null,u.records=te;let ie=oe-K;if(te.forEach((j,W)=>{let $=u.entries[W];if(!$){let be=B("button","sw-entry");be.type="button";let ye=B("span","sw-entry-label"),k=B("ha-icon","sw-entry-icon");V(k,"aria-hidden","true");let R=B("span","sw-high"),G=B("span","sw-low"),J=B("span","sw-range"),pe=B("span","sw-range-fill"),ve=B("span","sw-range-point");V(J,"aria-hidden","true"),J.append(pe,ve),be.append(ye,k,R,G,J),u.forecast.appendChild(be),$=u.entries[W]={el:be,label:ye,icon:k,high:R,low:G,range:J,fill:pe,point:ve},be.addEventListener("click",Ee=>{Ee.stopPropagation(),u.selected=W,u.selectedDate=u.records[W]?.datetime,u.render(!0),u.layout==="strip"&&u.moreInfo(Ee,u.entity)})}let ae=O(j.temperature),Z=O(j.templow),ne=u.date(j.date,"key")===D?u.labels.today:u.date(j.date,"day"),de=u.period==="hourly"?u.date(j.date,"hour"):ne+(u.period==="twice_daily"?`
`+(j.is_daytime===!1?u.labels.night:u.labels.day):"");ce($.label,de),u.icon($.icon,j.condition),ce($.high,u.format(ae,u.precision)+(ae===null?"":"°")),ce($.low,u.period==="hourly"?"":u.format(Z,u.precision)+(Z===null?"":"°")),$.low.hidden=u.period==="hourly"&&u.layout!=="ranges",$.el.hidden=!1;let se=ae!==null&&Z!==null&&ae!==Z;$.fill.hidden=!se,$.point.hidden=se||ae===null,$.fill.style.left=(Math.min(ae??0,Z??0)-K)/ie*100+"%",$.fill.style.width=Math.abs((ae??0)-(Z??0))/ie*100+"%",$.point.style.left=((ae??0)-K)/ie*100+"%",V($.el,"aria-pressed",W===u.selected),V($.el,"aria-label",u.date(j.date,"full")+(u.period==="hourly"?" "+u.date(j.date,"hour"):u.period==="twice_daily"?" "+(j.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(j.condition)+" · "+u.labels.maximum+" "+$.high.textContent+(u.period==="hourly"?"":" · "+u.labels.minimum+" "+$.low.textContent)+" "+q)}),u.entries.slice(te.length).forEach(j=>{j.el.hidden=!0}),u.forecast.hidden=!te.length,u.status.hidden=!!te.length,ce(u.status,u.labels[u.phase]||u.labels.empty),u.detail.hidden=u.layout==="strip"||u.options.show_details===!1||!te.length,te.length){let j=te[u.selected];ce(u.detailTitle,(u.period==="hourly"?u.date(j.date,"hour"):u.date(j.date,"full"))+(u.period==="twice_daily"?" · "+(j.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(j.condition));let W={precipitation_probability:{icon:"water-outline",unit:"%",name:u.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:u.weather?.attributes?.precipitation_unit||"",name:u.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:u.weather?.attributes?.wind_speed_unit||"",name:u.labels.wind_speed}};for(let[$,ae]of Object.entries(W)){let Z=u.detailNodes[$];if(!Z){let de=B("span","sw-detail-metric"),se=B("ha-icon"),be=B("span");V(se,"icon","mdi:"+ae.icon),V(se,"aria-hidden","true"),de.append(se,be),A.appendChild(de),Z=u.detailNodes[$]={el:de,value:be}}let ne=O(j[$]);Z.el.hidden=ne===null,ce(Z.value,u.format(ne,ae.precision)+(ne===null||!ae.unit?"":" "+ae.unit)),V(Z.el,"aria-label",ae.name+" · "+Z.value.textContent),V(Z.el,"title",ae.name)}}},u}function eo(e){jn.get(e)?.dispose(),jn.delete(e)}function to(e,t,n){let i=jn.get(e),a=!i;i||(i=Pl(e),jn.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,O(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,O(i.options.precision)??0)));let o=Rt(n),s=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[o,s,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=o,i.numberFormat=s,i.timeZone=l;let d=o.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let h=i.options.entity||t.entity,p=n.connection;(i.entity!==h||i.connection!==p)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=h,i.connection=p,i.period=null,p?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[h];let m=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,x])=>m&x).map(([x])=>x),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),Tn(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var no=`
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

`;var In=new WeakMap;function jl(e,t){let n=O(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function io(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=O(a.lu??a.lc),o=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function Il(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:o=null,calmThreshold:s=0}){let l=io(e?.[i],A=>jl(A,r)),c=a?io(e?.[a],O):[],d=Array(16).fill(0),h=Array.from({length:16},()=>Array(4).fill(0)),p=Array(16).fill(0),m=Array(16).fill(null),x=0,g=0,f=t,v=null,_=null,S=0,M=0;for(;f<n;){for(;x<l.length&&l[x].time<=f;)v=l[x++].value;for(;g<c.length&&c[g].time<=f;)_=c[g++].value;let A=Math.min(n,l[x]?.time??n,c[g]?.time??n),z=A-f;if(!a||_!==null&&_>=0){if(a&&_<=s)S+=z;else if(v!==null){let u=Math.round(v/22.5)%16;if(d[u]+=z,M+=z,a&&z>0&&(p[u]+=_*z,m[u]=Math.max(m[u]??_,_),o!==null)){let P=_*o;h[u][P<5?0:P<10?1:P<20?2:3]+=z}}}f=A}let C=M?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:h,speedTotals:p,speedMaxima:m,wind:M,calm:S,covered:M+S,dominant:C,start:t,end:n}}function Fl(e){let t=Nn(e,no),n=B("div","swr-card"),i=B("div","swr-toolbar"),a=B("div","swr-tabs");V(a,"role","group"),i.append(a);let r=B("div","swr-chart"),o=B("svg","swr-svg",!0);V(o,"viewBox","0 0 320 320"),V(o,"role","group");for(let w of[39,79,118]){let E=B("circle","swr-grid",!0);V(E,"cx",160),V(E,"cy",160),V(E,"r",w),o.append(E)}let s=B("path","swr-grid",!0);V(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(w,E)=>{let L=B("path","swr-band swr-band-"+E,!0);return V(L,"aria-hidden",!0),o.append(L),L})),c=Array.from({length:16},()=>{let w=B("path","swr-sector",!0);return V(w,"role","button"),o.append(w),w}),d=[[160,22],[298,160],[160,298],[22,160]].map(([w,E])=>{let L=B("text","swr-cardinal",!0);return V(L,"x",w),V(L,"y",E),o.append(L),L}),h=B("div","swr-tooltip");V(h,"role","status"),h.hidden=!0,r.append(o,h);let p=B("div","swr-legend");V(p,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((w,E)=>{let L=B("div","swr-legend-item"),N=B("span","swr-swatch swr-band-"+E),F=B("span");return V(N,"aria-hidden",!0),ce(F,w),L.append(N,F),p.append(L),F}),x=B("div","swr-legend-unit");ce(x,"km/h"),p.append(x);let g=B("div","swr-status");V(g,"role","status");let f=B("div","swr-footer"),v=B("div"),_=B("div","swr-frequency"),S=B("div","swr-calm"),M=B("div","swr-label"),C=B("div","swr-value");v.append(M,C);let A=B("div","swr-label"),z=B("div","swr-value");_.append(A,z);let u=B("div","swr-label"),P=B("div","swr-value");S.append(u,P),f.append(v,_,S),n.append(i,r,p,g,f),t.append(n);let b={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:o,sectors:c,bands:l,cardinals:d,tooltip:h,legend:p,legendLabels:m,status:g,footer:f,dominantLabel:M,dominantValue:C,frequencyLabel:A,frequencyValue:z,calm:S,calmLabel:u,calmValue:P,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};b.clearTimer=()=>{clearTimeout(b.timer),b.timer=null},b.active=()=>!b.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let T=b.active();return b.resize=new ResizeObserver(()=>{let w=b.active();T!==w&&(T=w,w?b.load():b.clearTimer())}),b.resize.observe(t),b.schedule=()=>{if(b.clearTimer(),b.active()&&b.directionEntity&&typeof b.hass.callWS=="function"){let w=b.cache.get(b.period),E=b.retryAt||(w?.loadedAt||Date.now())+b.refresh*1e3,L=b.inFlight?b.refresh*1e3:Math.max(1e3,E-Date.now());b.timer=setTimeout(()=>{b.active()&&b.load()},L)}},b.dispose=()=>{b.disposed=!0,b.generation++,b.clearTimer(),b.cache.clear(),b.resize.disconnect(),b.connection?.removeEventListener?.("ready",b.retryHistory),document.removeEventListener("visibilitychange",b.visibility),t.remove()},b.retryHistory=()=>{b.phase!=="error"||b.disposed||(b.retryAt=0,b.load())},b.visibility=()=>{document.hidden?b.clearTimer():b.active()&&b.load()},document.addEventListener("visibilitychange",b.visibility),n.addEventListener("click",w=>{w.stopPropagation()}),r.addEventListener("click",w=>{c.includes(w.target)||(b.selected=null,b.hovered=null,b.render())}),c.forEach((w,E)=>{let L=()=>{b.hovered=null,b.selected=b.selected===E?null:E,b.render()};w.addEventListener("pointerenter",N=>{N.pointerType!=="touch"&&(b.hovered=E,b.render())}),w.addEventListener("pointerleave",()=>{b.hovered=null,b.render()}),w.addEventListener("click",N=>{N.stopPropagation(),L()}),w.addEventListener("keydown",N=>{N.key==="Enter"||N.key===" "?(N.preventDefault(),N.stopPropagation(),L()):N.key==="Escape"&&(b.selected=null,b.hovered=null,b.render())})}),b.load=async()=>{if(b.clearTimer(),!b.active())return;if(!b.directionEntity||typeof b.hass.callWS!="function"){b.phase="configuration",b.render();return}let w=b.period,E=b.cache.get(w);if(E&&Date.now()-E.loadedAt<b.refresh*1e3){b.phase="ready",b.render(),b.schedule();return}if(b.retryAt>Date.now()){b.render(),b.schedule();return}if(b.inFlight){b.schedule();return}let L=++b.generation,N=Date.now(),F=N-w*36e5;b.inFlight=!0,b.phase=E?"ready":"loading",b.render();try{let U=await b.hass.callWS({type:"history/history_during_period",start_time:new Date(F).toISOString(),end_time:new Date(N).toISOString(),entity_ids:[...new Set([b.directionEntity,b.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(b.disposed||L!==b.generation)return;b.cache.set(w,{data:Il(U,F,N,b),loadedAt:Date.now()}),b.retryAt=0,b.phase="ready"}catch{if(b.disposed||L!==b.generation)return;b.phase="error",b.retryAt=Date.now()+b.refresh*1e3}finally{!b.disposed&&L===b.generation&&(b.inFlight=!1,b.render(),b.schedule())}},b.format=w=>b.number.format(w),b.duration=(w,E=!1)=>{let L=Math.round(w/6e4);return L<60?b.format(L)+" min":b.format(Math.floor(L/60))+" h"+(L%60?" "+(E?b.format(L%60).padStart(2,b.format(0)):b.format(L%60)+" min"):"")},b.sectorPath=(w,E,L=6)=>{let N=(X,q)=>{let D=(q-90)*Math.PI/180;return[160+X*Math.cos(D),160+X*Math.sin(D)].map(ee=>ee.toFixed(2)).join(" ")},F=w*22.5-9.5,U=w*22.5+9.5;return"M "+N(L,F)+" L "+N(E,F)+" A "+E.toFixed(2)+" "+E.toFixed(2)+" 0 0 1 "+N(E,U)+" L "+N(L,U)+" A "+L.toFixed(2)+" "+L.toFixed(2)+" 0 0 0 "+N(L,F)+" Z"},b.render=()=>{if(b.disposed)return;let w=[b.phase,b.period,b.cache.get(b.period)?.loadedAt,b.selected,b.hovered,b.formatKey,b.inFlight,b.showPeriodButtons].join("|");if(b.renderKey===w)return;b.renderKey=w,i.hidden=!b.showPeriodButtons,ce(M,b.labels.dominant),ce(A,b.labels.frequency),ce(u,b.labels.calmShort),S.hidden=!b.speedEntity,V(f,"data-has-calm",!!b.speedEntity),V(a,"aria-label",b.labels.period),V(o,"aria-label",b.labels.rose),[1,24,168].forEach((X,q)=>{let D=b.tabNodes[q];D||(D=B("button","swr-tab"),D.type="button",a.append(D),b.tabNodes[q]=D,D.addEventListener("click",ee=>{ee.stopPropagation(),b.period!==X&&(b.period=X,b.selected=null,b.hovered=null,b.generation++,b.inFlight=!1,b.retryAt=0,b.load())})),ce(D,b.labels.tabs[q]),V(D,"aria-pressed",b.period===X)}),d.forEach((X,q)=>ce(X,b.labels.cardinals[q]));let E=b.cache.get(b.period),L=E?.data,N=b.phase==="ready"&&L?.wind>0;r.hidden=!N,g.hidden=N,h.hidden=!0;let F=N&&b.speedEntity&&b.speedFactor!==null;if(p.hidden=!F,V(o,"data-speed-bands",!!F),V(p,"aria-label",b.labels.speedBands),V(n,"aria-busy",!!b.inFlight),ce(g,b.phase==="ready"?L?.calm>0?b.labels.calm:b.labels.empty:b.labels[b.phase]||b.labels.loading),ce(C,N?b.labels.directions[L.dominant]:b.phase==="ready"&&L?.calm>0?b.labels.calmShort:"—"),ce(z,N?b.format(L.bins[L.dominant]/L.wind*100)+" %":"—"),ce(P,b.speedEntity&&b.phase==="ready"&&L?.covered>0?b.duration(L.calm,!0):"—"),V(f,"title",L&&b.phase==="ready"?b.labels.coverage+" "+b.duration(L.covered)+" / "+b.duration(L.end-L.start)+(b.speedEntity?" · "+b.labels.calmShort+" "+(L.covered>0?b.duration(L.calm):"—"):""):""),V(f,"aria-description",f.getAttribute("title")),!N)return;let U=b.formatKey+"|"+b.speedUnit+"|"+!!F;if(b.chartData!==L||b.chartKey!==U){b.chartData=L,b.chartKey=U;let X=Math.max(...L.bins);b.sectorDetails=c.map((q,D)=>{let ee=L.bins[D],he=ee/L.wind*100,te=b.labels.directions[D]+" · "+b.format(he)+" %",K=b.speedEntity&&ee?`
`+b.labels.mean+" : "+b.format(L.speedTotals[D]/ee)+(b.speedUnit?" "+b.speedUnit:"")+`
`+b.labels.maximum+" : "+b.format(L.speedMaxima[D])+(b.speedUnit?" "+b.speedUnit:""):"",oe=te+" · "+b.duration(ee)+K,ie=0,j=W=>Math.sqrt(36+13888*W/X);return l[D].forEach((W,$)=>{let ae=F?L.speedBins[D][$]:0;V(W,"d",ae?b.sectorPath(D,j(ie+ae),j(ie)):""),ie+=ae}),V(q,"d",ee?b.sectorPath(D,Math.sqrt(36+13888*ee/X)):""),V(q,"tabindex",ee?0:-1),V(q,"aria-hidden",!ee),V(q,"aria-label",oe),K?te+`
`+b.labels.duration+" : "+b.duration(ee)+K:oe})}c.forEach((X,q)=>{V(X,"aria-pressed",b.selected===q),(b.hovered??b.selected)===q&&L.bins[q]&&(ce(h,b.sectorDetails[q]),h.hidden=!1)})},b}function ao(e){In.get(e)?.dispose(),In.delete(e)}function ro(e,t,n){let i=In.get(e);i||(i=Fl(e),In.set(e,i)),i.hass=n;let a=t,r=t.entity,o=a.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,d=a.show_period_buttons!==!1,h=[r,o,s].join("|"),p=i.connection!==n.connection;p&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==h||p)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=h,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let m=Rt(n),x=m.toLowerCase().startsWith("fr"),g=n.locale?.number_format,f=m+"|"+g;i.formatKey!==f&&(i.number=Pn(n,{maximumFractionDigits:1}),i.formatKey=f),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let v=h+"|"+c;i.active()?i.loadKey!==v||!i.timer&&!i.inFlight?(i.loadKey=v,i.load()):i.render():i.clearTimer(),Tn(i,n,t)}var Rl={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},Bt=new Map,Dt=(e,t,n)=>Math.min(n,Math.max(t,e));function oo(e,t,n){let i=Math.floor(Dt(O(n)??0,0,6)),a=e.locale?.number_format,r=a==="system"?void 0:Rl[a]??e.locale?.language??e.language,o=JSON.stringify([r,a,i]);return Bt.has(o)||(Bt.size>=48&&Bt.clear(),Bt.set(o,new Intl.NumberFormat(r,{useGrouping:a!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),Bt.get(o).format(Object.is(t,-0)?0:t)}var so=`:host {display:block; min-width:0}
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
`;var Fn=[1,2,3,4,5,6],Bl=0;function re(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function qt(e,t){e.textContent!==t&&(e.textContent=t)}function ge(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&re(i,"class",t),i}var qi=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function lo(e,t,n){let i=n/(qi(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function Dl(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,qi(t,a)*.78,qi(a,n)*.56),o=lo(a,t,r),s=lo(a,n,r);i+=` L${o.join(" ")} Q${a.join(" ")} ${s.join(" ")}`}return`${i} L${n.join(" ")}`}function ql(e,t){let n=ge("g","sf-edge",!0),i=ge("defs",void 0,!0),a=ge("linearGradient",void 0,!0);re(a,"id",t+"-light");for(let[c,d]of[["0%","0"],["66%",".88"],["100%","1"]]){let h=ge("stop","sf-reflection-color",!0);re(h,"offset",c),re(h,"stop-opacity",d),a.appendChild(h)}let r=ge("mask",void 0,!0);re(r,"id",t+"-mask"),re(r,"maskUnits","userSpaceOnUse");for(let[c,d]of[["x",0],["y",0],["width","100%"],["height","100%"]])re(r,c,d);let o=ge("path","sf-mask-stroke",!0);r.appendChild(o),i.append(a,r);let s=ge("path","sf-line",!0),l=ge("g","sf-reflections",!0);return re(l,"mask",`url(#${t}-mask)`),n.append(i,s,l),e.appendChild(n),{group:n,line:s,maskStroke:o,pulses:l,gradient:t+"-light",particles:[]}}function co(e){let t=ge("style");t.textContent=so;let n=ge("ha-card"),i=ge("div","sf-canvas");re(i,"role","group");let a=ge("svg","sf-wires",!0);re(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o="signature-flow-"+ ++Bl,s=p=>{p.key==="Tab"&&re(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",d=p=>{let m=(p.animation?.currentTime??0)%1e3/1e3;return p.motionDirection<0?1-m:m},h=(p,m)=>{p.animation.currentTime=Math.min((p.motionDirection<0?1-m:m)*1e3,999.9999)};r.updateMotion=p=>{let m=!!(p.direction&&!p.hidden&&p.length&&p.speed),x=r.motionPreference?.matches;if(!m||x){p.particles.forEach(C=>{re(C.flow,"display","none"),x?(C.animation?.cancel(),C.animation=null):C.animation&&C.animation.playState!=="paused"&&C.animation.pause()});return}if(!c||document.hidden){for(let{animation:C}of p.particles)C&&C.playState!=="paused"&&C.pause();return}let g=Math.min(24,Math.max(8,p.length*.6)),f=Math.min(p.demand,Math.max(1,Math.floor(p.length/(g+12)))),v=p.count!==f||p.spacedLength!==p.length,_=p.particles[0]?.animation?d(p.particles[0]):0;for(;p.particles.length<f;){let C=ge("g","sf-flow",!0),A=ge("rect","sf-reflection",!0);re(A,"fill",`url(#${p.gradient})`),re(A,"y",-2.7),re(A,"height",5.4),re(A,"rx",2.7),C.appendChild(A),C.style.setProperty("offset-path",p.motion),p.pulses.appendChild(C),p.particles.push({flow:C,reflection:A})}let S=p.direction<0?"reverse":"normal",M=p.speed/p.length;p.particles.forEach((C,A)=>{if(re(C.flow,"display",A<f?"inline":"none"),A>=f){C.animation&&C.animation.playState!=="paused"&&C.animation.pause();return}re(C.reflection,"width",g),re(C.reflection,"x",2.7-g);let z=v||!C.animation?(_+A/f)%1:d(C);C.animation?(C.motionDirection!==p.direction||v)&&(C.motionDirection!==p.direction&&C.animation.effect.updateTiming({direction:S}),C.motionDirection=p.direction,h(C,z)):(C.animation=C.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:S}),C.motionDirection=p.direction,C.rate=null,h(C,z)),C.rate!==M&&(C.animation.updatePlaybackRate(M),C.rate=M),C.animation.playState==="paused"&&C.animation.play()}),p.count=f,p.spacedLength=p.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=p=>{typeof requestAnimationFrame=="function"&&((p===void 0?Fn:[p]).forEach(m=>r.fitTargets.add(m)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let m=[...r.fitTargets].filter(f=>!r.nodes[f].el.hidden),x=m.map(f=>r.nodes[f]);r.fitTargets.clear(),x.forEach(f=>{f.number.style.fontSize=""});let g=x.map(f=>{let v=f.number.getBoundingClientRect().width,_=f.value.parentElement.getBoundingClientRect().width-f.unit.getBoundingClientRect().width-2;return v>_&&_>0?parseFloat(getComputedStyle(f.value).fontSize)*_/v:null});x.forEach((f,v)=>{g[v]!==null&&(f.number.style.fontSize=g[v]+"px")}),r.updateLeftConnections(m)})))},r.updateLeftConnections=(p=[1,2,3])=>{if(!r.center)return;let m=p.filter(_=>[1,2,3].includes(_)&&!r.edges[_].hidden&&(_===2||i.classList.contains("sf-narrow")));if(!m.length)return;let{x,y:g}=r.center,f=i.getBoundingClientRect().left;m.map(_=>{let S=r.nodes[_],M=_===2?g:r.center[_],C=(S.unit.textContent?S.unit:S.number).getBoundingClientRect().right,A=Math.min(x-10,C-f+12);return[_,_===2?[[A,g],[x,g]]:[[A,M],[x,M],[x,g]]]}).forEach(([_,S])=>r.route(_,S))},r.draw=()=>{let p=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",p);let m=i.getBoundingClientRect();if(!m.width||!m.height)return;let x=m.width-(p?8:0);i.classList.toggle("sf-narrow",x<460),i.classList.toggle("sf-small",x<352);let g=z=>{let u=r.nodes[z].el.getBoundingClientRect();return{left:u.left-m.left,right:u.right-m.left,top:u.top-m.top,bottom:u.bottom-m.top,cx:(u.left+u.right)/2-m.left,cy:(u.top+u.bottom)/2-m.top}},f=g(1),v=g(3),_=g(5),S=m.width/2,M=m.height*r.middlePosition/100;r.center={x:S,y:M,1:f.cy,3:v.cy},re(a,"viewBox","0 0 "+m.width+" "+m.height);let C=r.route=(z,u)=>{let P=r.edges[z],b=Dl(u);if(P.line.getAttribute("d")===b)return;let T=P.length&&P.points?.length===u.length&&P.points.slice(1).every((N,F)=>N[0]===u[F+1][0]&&N[1]===u[F+1][1]),w=P.particles[0],E=T&&w?.animation?(1-d(w))*P.length:null;re(P.line,"d",b),re(P.maskStroke,"d",b);let L='path("'+b+'")';P.motion=L,P.particles.forEach(N=>N.flow.style.setProperty("offset-path",L)),P.length=P.line.getTotalLength(),P.points=u,E!==null&&P.length&&h(w,Math.max(0,Math.min(1,1-E/P.length))),r.updateMotion(P)},A=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!A&&C(1,[[S,f.bottom],[S,M]]),r.updateLeftConnections(),r.edges[5].hidden||C(5,[[S,M],[_.left,M]]),!r.edges[3].hidden&&!A&&C(3,[[S,v.top],[S,M]]);for(let z of[4,6]){if(r.edges[z].hidden)continue;let u=g(z);if(z===4){let P=r.nodes[z],b=Math.max(0,P.label.getBoundingClientRect().top-m.top-u.top),T=Math.max(P.number.getBoundingClientRect().bottom,P.unit.textContent.trim()?P.unit.getBoundingClientRect().bottom:-1/0,P.secondary.textContent.trim()?P.secondary.getBoundingClientRect().bottom:-1/0)-m.top,w=Math.max(0,u.bottom-T-b);C(z,[[u.cx,u.bottom-w],[u.cx,_.top-w]])}else C(z,[[u.cx,u.top],[u.cx,_.bottom]])}r.fitValues(),re(r.junction,"cx",S),re(r.junction,"cy",M)};for(let p of Fn){let m=ge("div","sf-node sf-slot-"+p),x=ge("span","sf-icon"),g=ge("ha-icon");g.setAttribute("aria-hidden","true"),x.appendChild(g),x.appendChild(ge("ha-ripple"));let f=ge("span","sf-content"),v=ge("span","sf-label"),_=ge("span","sf-value"),S=ge("span"),M=ge("span","sf-unit");_.append(S,M);let C=ge("span","sf-secondary");for(let A of[m,_,C])A.dataset.pinIndex=String(p);f.append(v,_,C),m.append(x,f),i.appendChild(m),r.nodes[p]={el:m,icon:g,label:v,value:_,number:S,unit:M,secondary:C,iconBox:x},r.edges[p]=ql(a,o+"-"+p)}return r.junction=ge("circle","sf-junction",!0),re(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(p=>{let{intersectionRect:m}=p.at(-1),x=m.width>0&&m.height>0;c!==x&&(c=x,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(p=>p.particles.forEach(m=>m.animation?.cancel()))},r}var Rn=new WeakMap,mo=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function Ol(e,t){if(typeof e!="string")return;if(mo.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function uo(e,t,n,i,a){let r=n[i],o=Ol(r,a),s=o&&e.states?.[o],l=typeof r=="string"&&mo.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,d,h="";if(l){let p=O(s?.state),m=p===null?null:O(p*(O(i==="primary"?t.primary_scale:1)??1));if(m!==null){let x=(i==="primary"?t.primary_precision:void 0)??e.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision;d=oo(e,m,x),h=String(c??s.attributes?.unit_of_measurement??"")}else{let x=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),g=(e.locale?.language||e.language||"").startsWith("fr");d=x?i==="primary"?"—":g?"Indisponible":"Unavailable":s.state}}else{let p=t[i];d=String((p&&typeof p=="object"?p.text:p)??"").trim(),d?h=String(c??""):i==="primary"&&(d="—")}return{entity:o,state:s,direct:l,value:d,unit:h}}function Wl(e,t,n,i){let a=n.direct?n.state:void 0,r=O(a?.state),o=O(e.primary_scale)??1,s=r===null?null:O(r*o*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,O(e.deadband)??0),d=e.animate===!1||s===null||Math.abs(s)<=c?0:Math.sign(s),h=(M,C)=>O(e.animation?.[M])??O(t.animation?.[M])??C,p=Dt(Math.floor(h("max_arrows",5)),1,12),m=Math.max(1,h("reference",1e4)),x=l==="kW"?1e3:l==="MW"?1e6:1,g=Math.min(1,Math.abs(s??0)*x/m),f=1+(p-1)*g,v=i===void 0||Math.abs(f-i)>.6?Math.round(f):i,_=Math.max(1,h("speed",24)),S=d?Math.round(_*(1+1.6*Math.sqrt(g))):_;return{direction:d,demand:Dt(v,1,p),speed:S}}function Oi(e,t,n,i,a,r){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:a[r+"tap_action"]??o,hold_action:a[r+"hold_action"]??o,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};Q(e,t,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return re(e,"aria-disabled",!l),re(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function po(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:Ht(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&ue(t,n,i),e.badge&&e.iconBox.append(e.badge))}function ho(e,t,n,i=t){let a=Rn.get(e);(!a||a.host.parentNode!==e)&&(Wi(e),a=co(e),Rn.set(e,a));let r=a.hass,o=a.config===t&&a.original===i&&r&&r.language===n.language&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let s=t.slots||{},l=g=>!!(s[g]&&s[g].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),h=l(3)||l(6),p=d===h?50:d?75:25,m=Dt(O(t.height)??310,280,600),x=!a.drawn||p!==a.middlePosition||m!==a.height;a.middlePosition=p,a.height=m,a.host.style.setProperty("--sf-full-height",m+"px"),re(a.host,"data-sf-rows",1+Number(d)+Number(h)),a.canvas.style.setProperty("--sf-middle-position",p+"%"),re(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let g of Fn){let f=a.nodes[g],v=a.edges[g],_=s[g]||{},S=i.slots?.[g]||_,M=!l(g),C=M||[4,6].includes(g)&&!l(5);if((f.el.hidden!==M||v.hidden!==C)&&(x=!0),f.el.hidden=M,v.hidden=C,re(v.group,"display",C?"none":"inline"),M){v.wasHidden=!0,a.updateMotion(v);continue}if(o&&f.sourceIds&&f.sourceIds.every((F,U)=>n.states?.[F]===f.sourceStates[U])){po(f,n,t,f.sourceIds);continue}let A=uo(n,_,S,"primary",t.entity),z=uo(n,_,S,"secondary",t.entity),u=z.value+(z.unit?" "+z.unit:""),P=String(_.name??A.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+g),b=H(_.color,"var(--secondary-text-color, #676767)"),T=_.icon||A.state?.attributes?.icon||"mdi:flash",w=Wl(_,t,A,v.demand),E=v.wasHidden!==C||v.direction!==w.direction||v.speed!==w.speed||v.demand!==w.demand;Object.assign(v,w,{wasHidden:C}),f.el.style.getPropertyValue("--sf-color")!==b&&(f.el.style.setProperty("--sf-color",b),v.group.style.setProperty("--sf-color",b)),(f.number.textContent!==A.value||f.unit.textContent!==(A.unit?" "+A.unit:""))&&a.fitValues(g),g===4&&f.secondary.textContent!==u&&(x=!0),qt(f.label,P),qt(f.number,A.value),qt(f.unit,A.unit?" "+A.unit:""),qt(f.secondary,u),re(f.secondary,"title",u),re(f.icon,"icon",T),re(v.group,"data-direction",w.direction),E&&a.updateMotion(v);let L=[...new Set([A.entity,z.entity].filter(Boolean))];f.sourceIds=L,f.sourceStates=L.map(F=>n.states?.[F]),po(f,n,t,L),re(f.el,"aria-label",[P,A.value+(A.unit?" "+A.unit:""),u].filter(Boolean).join(" · ")),re(f.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+P),Oi(f.el,n,e.host,A.entity,_,""),Oi(f.value,n,e.host,A.entity,_,"primary_");let N=Oi(f.secondary,n,e.host,z.entity,_,"secondary_");f.secondary.classList.toggle("sf-detail",!!u&&N),u||re(f.secondary,"tabindex",-1)}_e(a.host,n,t,me(i)),re(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),x&&a.draw(),a.drawn=!0}function Wi(e){Rn.get(e)?.dispose(),Rn.delete(e)}var _t=new WeakMap,Vi={action:"more-info"},fo=Yt+`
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
`;function Vl(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function Bn(e){let t=_t.get(e);t&&(_t.delete(e),t.delegated&&en(e))}function $l(e,t){let n=_t.get(e);if(n&&n.kind===t)return n;Bn(e);let i=y("style");i.textContent=fo;let a=y("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},_t.set(e,n),n}function Hl(e,t,n){let i=me(t);e.badge??=y("span","badge-slot",e.card);let a=ue(n,t,i);e.badge.replaceChildren(...a?[a]:[]),_e(e.card,n,t,i)}function Kl(e,t,n){let i=_t.get(e);if(i?.kind!=="animation"&&(Bn(e),i={kind:"animation",delegated:!0,root:e},_t.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,o)=>{i.animations[o]&&(a[o]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=xo(n,t)),Qt(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=y("style","",e),i.style.textContent=fo),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let o=e.querySelector('[data-pin-index="'+(r+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function go(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&n?.states?.[e.selection_entity]?.state===e.name&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function Ul(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function bo(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function xo(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return Ne(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let o=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?o?"Éteinte":"Off":Number.isFinite(r)?bo(a)+" %":o?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?Ne(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function Jl(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function Gl(e,t,n){let i=y("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?Y("mdi:lightbulb"):null;a&&i.append(a);let r=y("span","name",i),o=t==="light"?y("span","state",i):null;return{button:i,name:r,state:o,icon:a,mode:t}}function Yl(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:o}=go(n,a,i),s=n.name??a?.attributes?.friendly_name??n.entity??"";I(e.name,s),e.button.disabled=!r,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",Ul(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:Vi;else{e.state.hidden=n.show_state===!1,I(e.state,xo(i,n));let c=st(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?a?.state==="on"?H(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=H(n.icon_color,c?"rgb("+c.join(",")+")":d),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:Vi}Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function Xl(e,t){let n=y("div","brightness",e),i=y("button","preset-main",n),a=Y("mdi:lightbulb");y("span","icon",i).append(a);let r=y("span","name",i),o=y("output","",i),s=y("input","",n);s.type="range",s.min="0",s.max="100",s.step="1",s.dataset.pinIndex="1";let l={wrap:n,button:i,name:r,out:o,input:s,icon:a};return s.addEventListener("pointerdown",()=>{l.dragging=!0}),s.addEventListener("pointercancel",()=>{l.dragging=!1,$i(l,t,l.config,l.hass)}),s.addEventListener("input",()=>{s.style.setProperty("--brightness",s.value+"%"),I(o,s.value+" %")}),s.addEventListener("change",()=>{l.dragging=!1;let c=Jl(l.config.entity,s.value);!s.disabled&&c&&fe(l.hass,t,l.config.entity,c,s)===!1&&$i(l,t,l.config,l.hass)}),s.addEventListener("pointerup",()=>{l.dragging=!1}),s.addEventListener("blur",()=>{l.dragging=!1}),l}function $i(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=bo(a),{available:o}=go(n,a,i),s=a?.attributes?.supported_color_modes;e.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(c=>c==="onoff"||c==="unknown"),e.wrap.style.setProperty("--accent",H(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let l=n.name??a?.attributes?.friendly_name??n.entity??"";I(e.name,l),e.dragging||(e.input.value=String(r??0),e.input.style.setProperty("--brightness",e.input.value+"%"),I(e.out,r==null?"—":r+" %")),e.input.setAttribute("aria-label",Vl(i,"Luminosité","Brightness")+" · "+l),Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??Vi})}function yo(e,t,n){let i=t.mode||"light";if(i==="animation"){Kl(e,t,n);return}let a=$l(e,"hue-"+i),r=e.host;i==="brightness"?(a.control??=Xl(a.card,r),$i(a.control,r,t,n)):(a.tile??=Gl(a.card,i==="scene"?"scene":"light"),Yl(a.tile,r,t,n)),Hl(a,t,n)}var vo=Symbol("signature-reaction-dispatched"),Hi=Symbol("signature-reaction-is-current"),wo=e=>/\{[\{%#]/.test(e);function _o(e,t,n,i,a){let r=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],h=[],p=new Map,m=new Set,x=k=>{let R=Number(k);return Number.isFinite(R)&&R>0?Math.min(R,86400)*1e3:0},g=()=>r.location.pathname+r.location.search+r.location.hash,f=k=>k===!0||k===1||["true","on","yes","1"].includes(String(k).trim().toLowerCase()),v=k=>typeof k=="string"?k.trim()||null:Number.isFinite(k)?k:null,_=(k,R)=>!R||Object.entries(R).every(([G,J])=>J&&typeof J=="object"&&!Array.isArray(J)?_(k?.[G],J):JSON.stringify(k?.[G])===JSON.stringify(J)),S={capture:!0,passive:!0},M=!1,C,A=o.now(),z=!1,u,P,b=!1,T=k=>{let R=k.host,G=R.hass??k.hass,J=R._config??k.config;return R.isConnected&&!R.editMode&&!R.preview&&G?.connection===e&&G?.user?.id===t&&!!G?.user?.is_admin===k.admin&&J?.reactions===k.options},w=()=>{if(P&&T(P))return P;P=void 0;for(let k of c)if(T(k)){P=k;break}return P},E=()=>!M&&!z&&e.connected!==!1&&!!w(),L=(k,R)=>{k.warning!==R&&(k.warning=R,i.console.warn("Signature Reactions [règle "+k.number+"]: "+R))},N=k=>{if(k)try{Promise.resolve(k()).catch(()=>{})}catch{}},F=k=>{l(k.delayTimer),k.delayTimer=void 0,k.generation++;for(let R of[...m])R.entry===k&&R.cancel()},U=(k,R,G)=>{let J=p.get(k);J||(J={active:!0,callbacks:new Set([G])},p.set(k,J),Promise.resolve(e.subscribeMessage(pe=>{if(J.active&&!M)for(let ve of J.callbacks)ve(pe)},R)).then(pe=>{J.active?J.unsubscribe=pe:N(pe)}).catch(()=>{if(!(!J.active||M))for(let pe of d)pe.subscription===k&&L(pe,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),J.callbacks.add(G)},X=k=>{k.defaultPrevented||k.detail?.[vo]?.()},q=(k,R,G)=>{let J=w();if(!E()||!J||!k?.action||k.action==="none"||k.action==="navigate"&&!oe(k.navigation_path))return;let pe={action:"tap",config:{entity:J.config.entity,tap_action:k}},ve=g();pe[Hi]=()=>E()&&T(J)&&g()===ve&&(!G||G()),R&&(pe[vo]=R),J.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:pe}))},D=k=>typeof k=="string"?wo(k):k&&typeof k=="object"&&Object.values(k).some(D),ee=async(k,R,G,J)=>{if(!J)return R;let pe=!1,ve=k.data,Ee=async Me=>Array.isArray(Me)?Promise.all(Me.map(Ee)):Me&&typeof Me=="object"?Object.fromEntries(await Promise.all(Object.entries(Me).map(async([Re,we])=>[Re,await Ee(we)]))):typeof Me!="string"||!wo(Me)?Me:new Promise(Re=>{let we={active:!0,entry:k};m.add(we);let kt=Ve=>{we.active&&(we.active=!1,l(we.timer),m.delete(we),N(we.unsubscribe),Re(Ve))};we.cancel=()=>{pe=!0,kt(void 0)},we.timer=s(we.cancel,1e4),Promise.resolve(e.subscribeMessage(Ve=>{Ve?.error||!E()||G!==k.generation?we.cancel():kt(Ve?.result)},{type:"render_template",template:Me,variables:{event:{data:ve},user_id:t},report_errors:!0})).then(Ve=>{we.active?we.unsubscribe=Ve:N(Ve)}).catch(we.cancel)}),We=await Ee(R);return pe?(E()&&G===k.generation&&L(k,"paramètre Jinja invalide ou indisponible ; action annulée."),null):We},he=()=>{u&&(l(u.timer),u=null)},te=()=>{for(let k of h)u&&(l(k.idleTimer),k.idleTimer=void 0),!k.idleTimer&&!k.idleFired&&!u&&!M&&(k.idleTimer=s(()=>{if(k.idleTimer=void 0,o.now()<A+k.idleAfter){te();return}E()&&(k.idleFired=!0,b=!0,j(k,{}))},Math.max(0,A+k.idleAfter-o.now())))},K=()=>{let k=u;if(!(!k||!E())){if(he(),!k.expected||g()===k.expected){let R=k.entry.generation;q(k.action,void 0,()=>k.entry.generation===R)}A=o.now(),te()}},oe=k=>{if(typeof k!="string"||!k||!/^(\/|\?|#)/.test(k)||k.startsWith("//"))return null;try{let R=new URL(k,r.location.href);return R.origin===r.location.origin?R.pathname+R.search+R.hash:null}catch{return null}},ie=async k=>{if(!E())return;let{rule:R}=k,G=k.generation,J=await ee(k,R.action,G,k.actionTemplate),pe=k.returnAfter||R.return_on_false,ve=pe&&(R.return_mode==="action"||!!R.return_action),Ee=ve?await ee(k,R.return_action,G,k.returnTemplate):null;if(!E()||G!==k.generation||!J||ve&&!Ee)return;let We=J.action==="navigate"?oe(J.navigation_path):null;if(J.action==="navigate"&&!We){L(k,"destination interne invalide.");return}let Me=pe?u?.entry===k?u.origin:g():void 0,Re=k.returnAfter,we=()=>G===k.generation;if(!pe){q(J,void 0,we),A=o.now(),te();return}let kt=!1;q(J,()=>{if(kt||!E()||G!==k.generation)return;if(kt=!0,!We&&!ve){L(k,"le retour précédent nécessite une action de navigation.");return}let Ve=ve?Ee:{action:"navigate",navigation_path:Me,navigation_replace:!0};he(),u={entry:k,origin:Me,expected:We,action:Ve,deadline:Re?o.now()+Re:0},Re&&(u.timer=s(K,Re)),A=o.now(),te()},we)},j=(k,R)=>{if(!E())return;F(k),k.data=R;let G=k.generation,J=k.delay;J?k.delayTimer=s(()=>{k.generation===G&&ie(k)},J):ie(k)},W=(k,R)=>{if(R?.error){F(k),k.seeded=!1,k.initial=!1,L(k,"template invalide ; aucune action exécutée.");return}let G=k.onChange?v(R?.result):f(R?.result),J=G!==null&&G!==!1,pe=k.value,ve=k.seeded,Ee=k.initial!==!1;k.initial=!1,(J||!k.onChange)&&(k.value=G),k.seeded=!0,E()&&(J&&(ve?G!==pe:Ee&&k.rule.fire_on_load===!0)&&j(k,{}),J||(F(k),k.rule.return_on_false&&u?.entry===k&&K()))},$=()=>{E()&&u?.expected&&g()!==u.expected&&(he(),A=o.now(),te())},ae=k=>{if(!(k.isTrusted===!1||!E())&&(A=o.now(),b)){b=!1;for(let R of h)R.idleFired=!1;te()}},Z=()=>{z=!0;for(let k of d)k.seeded=!1,k.initial=!1,F(k)},ne=()=>{z=!1;for(let k of d)k.seeded=!1;u?.deadline&&(l(u.timer),u.timer=s(K,Math.max(0,u.deadline-o.now()))),A=o.now(),te()},de=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],se={add(k){l(C),c.add(k),be&&k.host.addEventListener("hass-action",X),u?.deadline&&u.deadline<=o.now()&&(l(u.timer),u.timer=s(K,0)),u||te()},remove(k,R){c.delete(k),be&&k.host.removeEventListener("hass-action",X),P===k&&(P=void 0),c.size||(l(C),R?se.dispose():C=s(()=>se.dispose(),2e4))},dispose(){if(!M){M=!0,l(C),he();for(let k of d)F(k),l(k.idleTimer);for(let k of p.values())k.active=!1,N(k.unsubscribe);for(let k of[...m])k.cancel();if(h.length)for(let k of de)r.removeEventListener(k,ae,S);be&&(r.removeEventListener("location-changed",$),r.removeEventListener("popstate",$),r.removeEventListener("hashchange",$)),e.removeEventListener?.("disconnected",Z),e.removeEventListener?.("ready",ne);for(let k of c)k.host.removeEventListener("hass-action",X);c.clear(),P=void 0,a()}}};for(let k of n){let R=k.trigger==="idle"?x(k.seconds):0,G={rule:k,number:d.length+1,generation:0,seeded:!1,onChange:k.on_change===!0,delay:x(k.delay),returnAfter:x(k.return_after),idleAfter:R,actionTemplate:D(k.action),returnTemplate:D(k.return_action)};d.push(G),k.trigger==="idle"&&h.push(G)}let be=d.some(k=>k.returnAfter||k.rule.return_on_false),ye=!1;if(se.start=k=>{if(!(M||ye)){if(k.hass.user?.id!==t){se.dispose();return}ye=!0;for(let R of d)if(R.rule.trigger!=="idle"){if(R.rule.trigger==="template"){if(typeof R.rule.template!="string"||!R.rule.template.trim())continue;R.subscription="template:"+R.rule.template,U(R.subscription,{type:"render_template",template:R.rule.template,variables:{user_id:t},report_errors:!0},G=>W(R,G));continue}k.hass.user?.is_admin&&(R.subscription="event:"+R.rule.event_type,U(R.subscription,{type:"subscribe_events",event_type:R.rule.event_type},G=>{E()&&w()?.hass.user?.is_admin&&_(G?.data,R.rule.event_data)&&j(R,G.data||{})}))}}},h.length)for(let k of de)r.addEventListener(k,ae,S);return be&&(r.addEventListener("location-changed",$),r.addEventListener("popstate",$),r.addEventListener("hashchange",$)),e.addEventListener?.("disconnected",Z),e.addEventListener?.("ready",ne),se}var ko=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),o=r?"Code requis":"PIN required",s=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",o),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(w=>'<button type="button" data-digit="'+w+'">'+w+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let h=d.querySelector("form"),p=d.querySelector("input"),m=d.querySelector(".signature-pin-error"),x=d.querySelector("[data-reveal]"),g=d.querySelector("[data-clear]"),f=[...d.querySelectorAll("[data-digit]")],v=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=o,p.setAttribute("aria-label",s),p.placeholder=s,d.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),g.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),x.setAttribute("aria-label",c),v.setAttribute("aria-label",l),p.inputMode="none",p.readOnly=!0;let _=!1,S=!1,M=!1,C=()=>/^[0-9]+$/.test(p.value),A=()=>{p.disabled=x.disabled=_||S,f.forEach(w=>{w.disabled=_||S}),g.disabled=_||S||!p.value,v.disabled=_||S||!C()},z=()=>{p.type="password",x.setAttribute("aria-pressed","false"),x.setAttribute("aria-label",c)},u=()=>{M||(M=!0,p.value="",z(),d.open&&d.close(),d.remove(),a())},P=w=>{!_&&!S&&!M&&(p.value+=w,A(),p.focus())};f.forEach(w=>w.addEventListener("click",()=>P(w.dataset.digit))),g.addEventListener("click",()=>{p.value="",A(),p.focus()}),p.addEventListener("input",A),x.addEventListener("click",()=>{let w=p.type==="password";p.type=w?"text":"password",x.setAttribute("aria-pressed",String(w)),x.setAttribute("aria-label",w?r?"Masquer le code":"Hide PIN":c),p.focus()}),d.addEventListener("keydown",w=>{if(w.key==="Escape"){w.preventDefault(),w.stopPropagation(),u();return}_||S||w.ctrlKey||w.metaKey||w.altKey||(/^[0-9]$/.test(w.key)?(w.preventDefault(),P(w.key)):["Backspace","Delete"].includes(w.key)?(w.preventDefault(),p.value=w.key==="Delete"?"":p.value.slice(0,-1),A()):w.key==="Enter"&&w.target===p&&(w.preventDefault(),v.disabled||h.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",u);let b=w=>{let{left:E,right:L,top:N,bottom:F}=d.getBoundingClientRect();return w.target===d&&(w.clientX<E||w.clientX>L||w.clientY<N||w.clientY>F)},T=!1;d.addEventListener("pointerdown",w=>{T=b(w)}),d.addEventListener("pointercancel",()=>{T=!1}),d.addEventListener("click",w=>{let E=T&&b(w);T=!1,E&&(w.preventDefault(),w.stopPropagation(),u())}),d.addEventListener("cancel",w=>{w.preventDefault(),u()}),d.addEventListener("close",u),h.addEventListener("submit",async w=>{if(w.preventDefault(),M||_||S||!C()||!h.reportValidity())return;if(!n()){p.value="",m.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,S=!0,A();return}_=!0,m.hidden=!0;let E=p.value;p.value="",z(),A();try{let L=await i(E);if(M)return;L?(m.textContent=L,m.hidden=!1):u()}catch{if(M)return;m.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{_=!1,M||(A(),p.focus())}}),A(),e.append(d);try{d.showModal(),p.focus()}catch{u()}return{dialog:d,dismiss:u}},Ki=`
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
`;var Ot=new WeakMap,Ao=["hass-action","hass-more-info"];function So(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function Ui(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var Zl=[...new Set([...Ki.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function Ql(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of Zl)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=Ki,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function ec(e,t,n,i){let{host:a,options:r,user:o}=e,{index:s,available:l}=Ui(a,t);if(!l)return;if(!So(r,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:d}=Ql(a),h=e.hass.language||e.hass.locale?.language||"en",p=h.startsWith("fr"),m=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?yt(String(r.code)):null),x={};return e.pending=x,new Promise((g,f)=>{let v=()=>{let M=Ui(a,t);return Ot.get(a)===e&&e.pending===x&&M.available&&M.index===s&&(!i||i())&&(!a.hass||a.hass.user?.id===o&&a.hass.connection===e.connection)};x.current=v;let S=ko({root:c,lang:h,available:v,onDismiss:()=>{e.pending===x&&(e.pending=void 0),d.remove(),g()},onSubmit:M=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return p?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(yt(M)!==m.toLowerCase())return p?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!v())return p?"Commande expirée.":"Action expired.";try{g(n())}catch(C){f(C)}}});x.dismiss=S.dismiss})}function Ji(e){let t=Ot.get(e);if(t){Ot.delete(e),t.pending?.dismiss();for(let n of Ao)e.removeEventListener(n,t.intercept,!0)}}function Co(e,t,n){let i=t.pin,a=Ot.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(Ji(e),!i||i.enabled===!1)return;let r=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(r.delete(s))return;let l=s.composedPath()[0],{index:c}=Ui(e,l);if(!So(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let d=structuredClone(s.detail);if(d&&typeof d=="object")for(let h of Object.getOwnPropertySymbols(s.detail))d[h]=s.detail[h];ec(o,l,()=>{let h=new CustomEvent(s.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});r.add(h),l.dispatchEvent(h)},d?.[Hi])},Ot.set(e,o);for(let s of Ao)e.addEventListener(s,o.intercept,!0)}var Dn=new WeakMap,zo=new WeakMap,Eo=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function Gi(e){return Array.isArray(e)?e.map(Gi):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,Gi(e[t])])):e}function tc(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!Eo(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:o,users:s,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(Gi(c));i.has(d)||i.set(d,c)}return i}function Yi(e,t){let n=Dn.get(e);n&&(Dn.delete(e),n.session?.remove(n,t))}function Mo(e){Yi(e,!1)}function Lo(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!o||!Eo(i.users,a)){Yi(e,!0);return}let s=Dn.get(e);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.options===i){s.config=t,s.hass=n;return}let l=tc(i,a,r),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.signature===c){Object.assign(s,{config:t,options:i,hass:n});return}Yi(e,!0);let d={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:o,signature:c};if(Dn.set(e,d),!l.size)return;let h=zo.get(o);h||zo.set(o,h=new Map);let p=JSON.stringify([a,c]),m=h.get(p);if(!m){let x=e.ownerDocument?.defaultView||window;m=_o(o,a,[...l.values()],x,()=>{h.get(p)===m&&h.delete(p)}),h.set(p,m)}d.session=m,m.add(d),m.start(d)}var nc={compact:Qt,square:Ra,thermostat:ba,cover:va,humidifier:Sa,gauge:Na,details:ja,activities:pi,room:pr,panel:mr,header:Xr,navigation:Zr,weather:to,wind_rose:ro,flow:ho,hue:yo},ic={compact:en,thermostat:xa,cover:wa,humidifier:Ca,activities:Ua,room:wn,panel:wn,header:Ln,navigation:Ln,weather:eo,wind_rose:ao,flow:Wi,hue:Bn},ac=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function rc(e,t){let n=["header","navigation"].includes(t)?Bi(e):void 0,i=new Set([...me(e),...$t(e,n)]),a=new Set,r=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(r=!0),s.condition==="screen"&&typeof s.media_query=="string"&&a.add(s.media_query);for(let[l,c]of Object.entries(s))["pin","reactions"].includes(l)||(ac(c)?i.add(c):typeof c=="object"&&o(c))}}return o(e),{ids:[...i],queries:a,location:r}}var Xi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return Qi(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;Wt(t,n),this._stop(),this._config=t,this._fields=Ga(t),this._watch=rc(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;return t==="compact"&&this._config?.compact_mode==="metrics"?2:t==="humidifier"?this._config?.light_entity?4:2:t==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):t==="gauge"?4+(this._config?.sections?.length??0):t==="details"?1+(this._config?.sections?.length??0):t==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return ea(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Mo(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],ic[this.constructor.kind]?.(this.shadowRoot),Ji(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){if(this._stop(),this._connection=t.connection,this._templates=Ya(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,!["activities","header","navigation"].includes(n)){let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(Zi(this._config,t.connection,o))}if(n!=="activities")for(let o of this._watch.queries){let s=matchMedia(o),l=()=>{this._dirty=!0,this._schedule()};s.addEventListener("change",l),this._listeners.push(()=>s.removeEventListener("change",l))}}Co(this,this._config,t),Lo(this,this._config,t),!(!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(o=>t.states[o]===i.states[o]))&&(this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&Xn(this._config,this._renderConfig)),this._last=t,nc[n](this.shadowRoot,this._renderConfig,t,this._config))}},No=window.customCards??=[],To=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(Vn)){let r=$n(e);customElements.get(r)||customElements.define(r,class extends Xi{static kind=e}),No.some(o=>o.type===r)||No.push({type:r,get name(){return"Signature "+(To()?t:n)},get description(){return To()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
