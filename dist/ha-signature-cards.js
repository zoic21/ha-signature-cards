/*! Signature Cards v6.23.1 | GPL-3.0-only */
function xs(t,e){return(Array.isArray(e)?e:[e]).flatMap(i=>{let a=typeof i=="string"&&t.states?.[i];return a?[i,a.state]:[i]})}function Jn(t,e){let n=t.states?.[e]?.state??e;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var ys=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function ha(t){return typeof t?.condition=="string"&&(!ys.has(t.condition)||t.condition==="numeric_state"&&typeof t.value_template=="string")}function fa(t,e){if(t.condition==="time"&&Array.isArray(t.weekdays)){let{weekdays:d,...h}=t;return d.length&&(h.weekday=d),h}if(t.condition!=="numeric_state"||typeof t.value_template!="string")return t;let{entity:n,entity_id:i,value_template:a,...r}=t,o=i??n??e,l="{% set value = "+(t.attribute?"state.attributes.get("+JSON.stringify(t.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=d=>({...r,entity_id:d,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function vs(t){return t.includes(!1)?!1:t.includes(void 0)?void 0:!0}function ws(t){return t.includes(!0)?!0:t.includes(void 0)?void 0:!1}function Gn(t,e,n,i){if(!e||typeof e!="object")return;if(e.enabled===!1)return!0;let a=e.condition??"state";if(ha(e))return i?i(e):_s(t.connection,e,n);if(["and","or","not"].includes(a)){if(!Array.isArray(e.conditions))return;let o=e.conditions.filter(l=>l?.enabled!==!1).map(l=>Gn(t,l,n,i));if(a==="and")return vs(o);let s=ws(o);return a==="not"&&s!==void 0?!s:s}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(e.users)&&e.users.includes(t.user?.id);if(a==="screen")return typeof e.media_query=="string"&&!!globalThis.matchMedia?.(e.media_query).matches;if(a==="location"){let o=t.user?.id,s=o&&Object.values(t.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(e.locations)&&e.locations.includes(s.state)}let r=e.entity??e.entity_id??n;if(a==="state"){if(typeof r!="string")return;let o=t.states?.[r],s=o&&e.attribute?o.attributes?.[e.attribute]:o?.state??"unavailable";if(e.state==null&&e.state_not==null)return;let l=xs(t,e.state??e.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return e.state!=null?l:!l}if(a==="numeric_state"){if(e.above==null&&e.below==null)return;let o=e.below==null?1/0:Jn(t,e.below),s=e.above==null?-1/0:Jn(t,e.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=t.states?.[l],d=Jn(t,e.attribute?c?.attributes?.[e.attribute]:c?.state);return Number.isFinite(d)&&d>s&&d<o})}}function Ie(t,e,n,i){return e==null?!0:Array.isArray(e)?e.every(a=>Gn(t,a,n,i)===!0):typeof e=="object"&&Gn(t,e,n,i)===!0}var Yn=new WeakMap;function _s(t,e,n){return Yn.get(t)?.get(JSON.stringify(fa(e,n)))?.result}function ga(t,e,n){if(!e?.subscribeMessage)return()=>{};let i=Yn.get(e);i||Yn.set(e,i=new Map);let a=new Set;function r(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(m=>r(m,l));return}if(!ha(s)){r(s.conditions,l);return}let c=fa(s,l),d=JSON.stringify(c);if(a.has(d))return;a.add(d);let h=i.get(d);h||(h={listeners:new Set},i.set(d,h),h.subscription=Promise.resolve().then(()=>e.subscribeMessage(m=>{let p=typeof m.result=="boolean"?m.result:void 0;if(h.result!==p){h.result=p;for(let x of h.listeners)x()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),h.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(d=>o(d,l));return}let c=s.entity||l;r(s.visibility,c)}for(let s of["sub_buttons","information","items"])o(t[s],t.entity);return()=>{for(let s of a){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function f(t,e,n){let i=document.createElement(t);return e&&(i.className=e),t==="button"&&(i.type="button"),n?.append(i),i}function T(t,e){let n=String(e??"");t.textContent!==n&&(t.textContent=n)}function st(t,e){let n=t.root.host;(e?!t.ownsHidden:n.hidden)||(t.ownsHidden=!e,n.hidden=!e,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:e},bubbles:!0,composed:!0})))}var ba={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function J(t,e="var(--blue-color, #2196f3)"){if(typeof t!="string"||!t.trim())return e;let n=t.trim(),i=n.toLowerCase();return Object.hasOwn(ba,i)?`var(--${i}-color, ${ba[i]})`:globalThis.CSS?.supports("color",n)?n:e}function q(t){if(typeof t!="number"&&(typeof t!="string"||!t.trim()))return null;let e=Number(t);return Number.isFinite(e)?e:null}function ks(t){if(typeof t!="string")return null;let e=t.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(e)return e.length===3&&(e=Array.from(e,a=>a+a).join("")),e.match(/../g).map(a=>Number.parseInt(a,16));let n=t.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}function As(t,e){if(t?.enabled===!1||!Array.isArray(t?.values))return null;let n=[];for(let o of t.values){let s=q(o?.value),l=ks(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=q(e);if(i===null)return"var(--secondary-text-color, #888)";let a=o=>`rgb(${o.join(", ")})`,r=n[0];for(let o of n.slice(1)){if(i<=o.at){if(t.transition==="hard"||i<=r.at)return a(r.rgb);let s=(i-r.at)/(o.at-r.at);return a(r.rgb.map((l,c)=>Math.round(l+s*(o.rgb[c]-l))))}r=o}return a(r.rgb)}function xa(t,e){let n=e==="compact"||e==="hue"&&t.mode==="animation",i=t.icon_opacity_unavailable,a=i===.4||i==="0.4",r=n&&t.value_style==="button"&&t.value_background===!1,o=n&&t.secondary_swatch_attribute==="color"&&t.secondary_swatch_empty_attribute==="empty";if(!a&&!r&&!o&&!(n&&Object.hasOwn(t,"icon_rgb_outline")))return t;let s={...t};return a&&(s.dim_unavailable_icon??=!0,delete s.icon_opacity_unavailable),r&&(s.value_style="button_flat",delete s.value_background),o&&(s.show_spool_color??=!0,delete s.secondary_swatch_attribute,delete s.secondary_swatch_empty_attribute),n&&delete s.icon_rgb_outline,s}function Re(t,e,n,i){let a=n.states?.[i],r=e.color_thresholds,s=n.states?.[r?.entity||i]?.state,l=As(r,s),c=J(e.color),d=l||J(e.background||e.color);t.style.color=l||J(e.icon_color,c),t.style.backgroundColor=l&&r.background===!1||e.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let h=!a||["unknown","unavailable"].includes(a.state),m=q(e.icon_opacity);i&&h&&(e.dim_unavailable_icon===!0?m=.4:e.dim_unavailable_icon==null&&(m=q(e.icon_opacity_unavailable)??m)),t.style.opacity=m===null?"":String(Math.max(0,Math.min(1,m)))}function Jt(t){let e=t?.attributes?.supported_color_modes;return Array.isArray(e)&&e.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function mt(t,e=!0){let n=t?.attributes?.rgb_color;return t?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!e||Jt(t))?n:void 0}function ya(t){let e=i=>i.reduce((a,r,o)=>{let s=r/255,l=s<=.04045?s/12.92:((s+.055)/1.055)**2.4;return a+l*[.2126,.7152,.0722][o]},0),n=e(t);return[255,28].some(i=>{let a=e(t.map(r=>r*.16+i*.84));return(Math.max(n,a)+.05)/(Math.min(n,a)+.05)<3.05})}var Tt={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],printer:["Imprimante 3D","3D Printer","Caméra, progression, températures et filaments AMS.","Camera, progress, temperatures, and AMS filaments."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},Xn=t=>"signature-"+t.replaceAll("_","-"),Ss=new Map(Object.keys(Tt).map(t=>["custom:"+Xn(t),t])),ze=t=>Ss.get(t?.type),Nt={thermostat:"climate",cover:"cover",humidifier:"humidifier",printer:"sensor"},Be=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t),$e={temperature_entity:"room-temperature",humidity_entity:"room-humidity"};function Gt(t,e){if(t=xa(t,e),e!=="room"||!Object.keys($e).some(i=>Object.hasOwn(t,i)))return t;let n={...t,sub_buttons:[...t.sub_buttons??[]]};for(let[i,a]of Object.entries($e))Be(t[i])&&!n.sub_buttons.some(r=>String(r?.css_class??"").split(/\s+/).includes(a))&&n.sub_buttons.push({entity:t[i],css_class:a}),delete n[i];return n}function va(t,e,n=[],i=[]){let a=e?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(Be),o=c=>r.find(d=>d.startsWith(c+".")),s=c=>r.find(d=>a[d]?.attributes?.device_class===c),l=c=>c?{entity:c}:{};if(t==="printer")return l(r.find(c=>c.startsWith("sensor.")&&/_print_status$/.test(c)));if(Nt[t])return l(o(Nt[t]));switch(t){case"compact":return l(n.find(Be)??o("sensor")??r[0]);case"gauge":return l(r.find(c=>{let d=a[c]?.state;return typeof d=="string"&&d.trim()&&Number.isFinite(Number(d))})??o("sensor")??r[0]);case"details":{let c=o("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(o("sensor")??r[0]);case"room":{let c=[];for(let d of["temperature","humidity"]){let h=s(d);h&&c.push({entity:h,css_class:$e[d+"_entity"]})}return{sub_buttons:c}}case"activities":{let c=o("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:e?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(o("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(o("light"))}}function Zn(t){return t?.entity?Be(t.entity):!!(t?.name&&t.tap_action)}function Yt(t,e=ze(t)){let n=ze(t);if(!n||n!==e)throw Error("Signature Cards: invalid card type.");if(t.entity&&!Be(t.entity))throw Error("Signature Cards: invalid entity.");let i=Nt[n];if(i&&t.entity&&!t.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="humidifier"&&t.light_entity&&(!Be(t.light_entity)||!t.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(n==="printer"){for(let[a,r]of[["camera_entity",/^(camera|image)\.[a-z0-9_]+$/],["light_entity",/^light\.[a-z0-9_]+$/]])if(t[a]&&!r.test(t[a]))throw Error(`Signature Cards: invalid printer ${a}.`);if(t.ams_tray_entities!=null&&(!Array.isArray(t.ams_tray_entities)||!t.ams_tray_entities.every(Be)))throw Error("Signature Cards: AMS trays must be a list of entities.")}if(["thermostat","cover"].includes(n)&&t.automation_entity&&!Be(t.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(n==="thermostat"){if(t.mode_entity&&!Be(t.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(t.climate_controls!=null&&typeof t.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(t.mode_buttons!=null&&(!Array.isArray(t.mode_buttons)||t.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:o,badge:s}=t;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(o!=null&&(!Array.isArray(o)||o.length>3||o.some(l=>!Be(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(s?.entity&&!Be(s.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details","printer"].includes(n)&&t.sections!=null&&(!Array.isArray(t.sections)||t.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!Zn(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(t.range){let{entity:a,min:r,max:o,step:s=1,end_value:l}=t.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,o,s].every(Number.isFinite)||s<=0||r>=o||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((o-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="hue"&&t.mode==="scene_grid"&&t.items!=null&&(!Array.isArray(t.items)||t.items.some(a=>!/^scene\.[a-z0-9_]+$/.test(a?.entity))))throw Error("Signature Cards: each Hue grid item needs a scene entity.");if(n==="activities"&&(!Array.isArray(t.items)||t.items.some(a=>!Be(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&t.items&&!Array.isArray(t.items))throw Error("Signature Cards: navigation items must be a list.")}function wa(t,e={}){return t==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(t)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details","printer"].includes(t)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:t==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:t==="panel"&&e.variant==="room_header"&&!e.entity?.startsWith("media_player.")?{columns:"full",rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:t==="compact"&&!(e.compact_mode==="metrics"||e.commands_only||e.range||e.multiline||e.control_layout==="stacked"||e.sub_button_layout==="below"||Array.isArray(e.sub_buttons)&&e.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||t==="activities"||t==="weather"&&(e.presentation??"strip")==="strip"?1:"auto",min_columns:t==="activities"?4:3,min_rows:1}}var Cs=/^[a-z0-9_]+\.[a-z0-9_]+$/,zs=/^(entity|entity_id|entities|entity_ids|primary|secondary|value_secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Es={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},Ms={active:"mdi:exclamation",pending:"mdi:clock-outline"},Ls={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},ti="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",ni=new WeakMap,_a=new WeakMap,Qn=new WeakMap;function ai(t){return typeof t=="string"&&Cs.test(t)}function fe(t){if(!t||typeof t!="object")return[];let e=ni.get(t);if(e)return e;let n=new Set;function i(r){ai(r)&&n.add(r)}function a(r,o){if(typeof r=="string"){if(zs.test(o)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let s of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(r))for(let s of r)a(s,o);else if(r&&typeof r=="object")for(let[s,l]of Object.entries(r))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(s)||a(l,s)}return i(t.entity),a(t,""),e=Object.freeze([...n]),ni.set(t,e),e}function ii(t,e){let n=t?.sensors?.[e];return ai(n)?n:Es[e]}function Pt(t,e){if(e===void 0)return t;if(!e||typeof e!="object")return e;let n={...t,...e};for(let i of["sensors","colors","icons","entities"])t?.[i]&&e[i]&&(n[i]={...t[i],...e[i]});return n}function Xt(t,e){let n=t?.alert_manager,i=ze(t),a=e??(i==="activities"&&Array.isArray(t.items)?t.items:void 0),r=a?a.map(s=>Pt(n,s?.alert_manager)):[];(!a||i==="header")&&r.push(n);let o=new Set;for(let s of r)s!==!1&&(o.add(ii(s,"active")),o.add(ii(s,"pending")));return[...o]}var ka={records:new Map,truncated:!1};function Ns(t,e,n){let i=e.states?.[n],a=t.get(n);if(!i)return t.delete(n),ka;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return t.delete(n),ka;let o=i.attributes?.alerts_revision;if(o!=null&&a?.revision===o&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let h of l){if(typeof h?.id!="string"||!ai(h.entity_id))continue;let[m,p]=h.id.split(":");if(!m||!p)continue;let x=m==="rule"?null:m,b={id:h.id,pack:x,rule:x?null:p},g=s.get(h.entity_id);g?g.push(b):s.set(h.entity_id,[b])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:s,truncated:c};return t.set(n,{source:i,revision:o,count:r,index:d}),d}function ei(t,e){return t!=null&&Object.hasOwn(t,e)?t[e]:void 0}function Ts(t,e,n,i){let a=ei(n?.entities,e);if(a?.exclude===!0)return null;let r=null;for(let l of t){if(Array.isArray(a?.exclude)&&a.exclude.includes(l.pack??l.rule))continue;let c,d;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(a?.packs||{},l.pack))continue;c=ei(n?.packs,l.pack),d=ei(a?.packs,l.pack)}let h=[d,a,c,n];i==="pending"&&h.find(m=>m?.ignore_pending!=null)?.ignore_pending===!0||(!r||l.id<r.record.id)&&(r={record:l,policies:h})}if(!r)return null;let o=Ls[i],s=Ms[i];for(let l of r.policies.reverse()){o=J(l?.colors?.[i],o);let c=l?.icons?.[i];typeof c=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(c)&&(s=c)}return{id:r.record.id,entity:e,state:i,icon:s,color:o}}function Zt(t,e,n=fe(e)){let i=e?.alert_manager;if(i===!1||!n.length||!t)return null;let a=t.connection||t,r=_a.get(a);r||_a.set(a,r=new Map);let o=!1;for(let s of["active","pending"]){let l=Ns(r,t,ii(i,s));o||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let h=Ts(d,c,i,s);if(h)return{...h,truncated:o}}}return null}function ue(t,e,n){if(e?.alert_manager?.show_badge===!1)return null;let i=Zt(t,e,n);if(!i)return null;let a=(t.locale?.language||t.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",r),o.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${ti})`,o.style.boxShadow=`0 0 0 2px ${ti}`,o.style.color=e?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function Se(t,e,n,i){let a=n?.alert_manager?.color_card===!0?Zt(e,n,i):null,r=Qn.get(t);if(!a){r&&t.style.backgroundColor===r.applied&&(t.style.backgroundColor=r.original),Qn.delete(t);return}let o=r&&t.style.backgroundColor===r.applied?r.original:t.style.backgroundColor;t.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${ti})`,Qn.set(t,{original:o,applied:t.style.backgroundColor})}function ri(t,e){!t||!e||typeof t!="object"||typeof e!="object"||(ni.set(e,Object.freeze([...new Set([...fe(t),...fe(e)])])),Array.isArray(t.items)&&t.items.forEach((n,i)=>ri(n,e.items?.[i])))}function Me(t,e,n){let i=t?.states?.[e];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":t.formatEntityAttributeValue?.(i,n)??String(a)}return typeof t.formatEntityState=="function"?t.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function K(t){let e=document.createElement("ha-icon");return e.icon=t,e.setAttribute("aria-hidden","true"),e}function lt(t){if(typeof t!="string"||!t.trim()||/[\u0000-\u001f]/.test(t))return null;try{let e=new URL(t,document.baseURI);return/^(https?:)$/.test(e.protocol)?e.href:null}catch{return null}}function Aa(t,e,n){let i=t?.states?.[e];if(n.icon||i?.attributes.icon||!i)return K(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=t,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}function We(t,e,n={}){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=t?.themes?.darkMode,o=r==null?null:r?a.image_dark:a.image_light,s=t?.states?.[e]?.attributes.entity_picture,l=a.media_artwork===!0&&lt(s),c=l||lt(o)||lt(a.image)||!i&&!n.icon&&lt(s);if(!c)return Aa(t,e,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),h=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),m=r?a.index_dark??a.index:a.index,p=Number(m??0),x=!l&&(d>1||h>1);if(x&&(!Number.isInteger(p)||p<0||p>=h*d||m==="")){let v=document.createElement("span");return v.dataset.artwork="empty",v.setAttribute("aria-hidden","true"),v}let b=document.createElement("img");b.alt="",b.draggable=!1,b.decoding="async";let g=document.createElement("span");if(g.dataset.artwork=x?"atlas":"image",g.setAttribute("aria-hidden","true"),g.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",b.addEventListener("error",()=>g.replaceChildren(Aa(t,e,n)),{once:!0}),x){let v=(k,A)=>A===1?0:Math.max(-50,Math.min(50,Number(k)||0));b.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(b.style,{width:d*100+"%",height:h*100+"%",left:-(p%d*100+v(a.offset_x,d))+"%",top:-(Math.floor(p/d)*100+v(r?a.offset_y_dark??a.offset_y:a.offset_y,h))+"%"})}else b.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return b.src=c,g.append(b),g}function be(t,e,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===e?a:e).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var oi=new WeakMap;function Z(t,e,n,i,a={}){let r=oi.get(t);if(r){Object.assign(r,{hass:e,host:n,entityId:i,config:a});return}let o={hass:e,host:n,entityId:i,config:a};oi.set(t,o);let s,l,c,d=!1,h=!1,m=g=>{let v=o.config[g+"_action"];return v&&v!=="none"&&v.action!=="none"},p=g=>{t.isConnected&&be(o.hass,o.host,o.entityId,o.config[g+"_action"],t)},x=g=>{for(let v of g.composedPath()){if(v===t)break;if(v?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||oi.has(v))return!0}return!1},b=()=>{clearTimeout(s),c=null};t.addEventListener("pointerdown",g=>{x(g)||g.button!==0||g.isPrimary===!1||(b(),h=d=!1,c=[g.clientX,g.clientY],m("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,d=!0,p("hold")},500)))}),t.addEventListener("pointermove",g=>{c&&Math.hypot(g.clientX-c[0],g.clientY-c[1])>8&&(h=!0,b())});for(let g of["pointercancel","pointerleave"])t.addEventListener(g,()=>{c&&(h=!0),b()});t.addEventListener("pointerup",b),t.addEventListener("contextmenu",g=>{!x(g)&&m("hold")&&g.preventDefault()}),t.addEventListener("click",g=>{if(!x(g)){if(g.stopPropagation(),d||h){d=h=!1;return}if(!m("double_tap")||g.detail===0){p("tap");return}l!=null?(clearTimeout(l),l=null,p("double_tap")):l=setTimeout(()=>{l=null,p("tap")},260)}}),t.tagName!=="BUTTON"&&t.tagName!=="A"&&(t.hasAttribute("role")||t.setAttribute("role","button"),t.hasAttribute("tabindex")||(t.tabIndex=0),t.addEventListener("keydown",g=>{!x(g)&&!g.repeat&&(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),g.stopPropagation(),p("tap"))}))}var ht=`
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
`,Ps=t=>t;function js(t,e=f("button","select-face")){let n=!e.firstChild,i=n?f("span","selector-icon",e):null,a=n?f("span","caption",e):null,r=K("mdi:chevron-down");r.className="chevron",e.append(r),e.slot="trigger";let o=f("div","sub selector"),s=f("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(e);let l=f("select","selector-fallback",o),c=[],d,h,m,p=[],x;function b(v,k){l.disabled||v===m||!c.includes(v)||t(v,k)}s.addEventListener("wa-select",v=>b(v.detail?.item?.value,e)),l.addEventListener("change",()=>{let v=l.value;l.value=m,b(v,l)});function g({values:v,value:k,label:A,caption:M,glyph:C,disabled:S=!1,optionLabel:z=Ps}){c=v;let u=JSON.stringify(c);if(u!==d||z!==h){for(let L of p)L.remove();p=c.map(L=>{let y=f("ha-dropdown-item");return y.setAttribute("value",L),T(y,z(L)),y}),s.append(...p),l.replaceChildren(...c.map(L=>new Option(z(L),L))),d=u,h=z}m=k,l.value=m;for(let L of p)L.toggleAttribute("selected",L.getAttribute("value")===m);l.disabled=e.disabled=S||!c.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",A),e.setAttribute("aria-label",A),e.title=A,e.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(T(a,M),C!==x&&(i.replaceChildren(...C?[K(C)]:[]),x=C),i.hidden=!C)}return{el:o,face:e,chevron:r,select:l,update:g}}function Ze(t,e,n){let i,a=js((r,o)=>{let{hass:s,id:l,domain:c,media:d}=i;be(s,t,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:r}:{option:r}},o)},e);return{...a,update(r,o,s,l=!1,c={}){let d=o?.split(".")[0],h=d==="media_player",m=r.states?.[o],p=m?.attributes?.[h?"source_list":"options"],x=Array.isArray(p)?p:[],b=(h?m?.attributes?.source:m?.state)??"",g=s||m?.attributes?.friendly_name||o||"—",v=n?x.includes(b)?n(b):"—":h?b:m&&Me(r,o);i={hass:r,id:o,domain:d,media:h},a.update({values:x,value:b,label:g,optionLabel:n,caption:c.show_state===!1?c.name:v||c.name||g,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(m?.state)})}}}var Fs={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},Qt=new Map;function we(t,e,n=0){let i=t.locale?.number_format,a=i==="system"?void 0:Fs[i]??t.locale?.language??t.language,r=i!=="none",o=[a,r,n,e].join("|"),s=Qt.get(o);return s||(s=new Intl.NumberFormat(a,{minimumFractionDigits:n,maximumFractionDigits:e,useGrouping:r,signDisplay:"negative"}),Qt.size>=48&&Qt.clear(),Qt.set(o,s)),s}var Is=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function Ee(t,e,n,i,a=!1){let r=t.states?.[e],o=n?r?.attributes?.[n]:r?.state,s=q(o),l=s!==null,c=l&&!n?String(r?.attributes?.unit_of_measurement??""):"";if(l&&Number.isInteger(i)&&i>=0&&i<=6){let p=we(t,i,a?i:0).format(s);return{value:p,unit:c,text:c?`${p} ${c}`:p,numeric:l}}let d=String(Me(t,e,n)??"—"),h=c&&d.endsWith(c)?d.slice(0,-c.length).trimEnd():d,m=c&&!d.endsWith(c)?`${d} ${c}`:d;return{value:h,unit:c,text:m,numeric:l}}function Qe(t,e,n){let i=Ee(t,e,n.attribute,n.precision,n.fixed_precision);return n.numeric_only&&!i.numeric?"—":i.text}function Ve(t,e,n){if(e==null)return{text:"",entity:void 0};if(typeof e!="object"){let r=String(e);return Is.test(r)?{text:Ee(t,r).text,entity:r}:{text:r}}let i=e.entity||n;return{text:e.text==null?Ee(t,i).text:String(e.text),entity:i}}function jt(t){return t==="playing"||t==="buffering"}function en(t,e=Date.now()){let n=t?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=t.state==="playing"&&Number.isFinite(a),o=Math.min(i??1/0,n.media_position+(r?Math.max(0,e-a)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||o<i)}}function Ge(t){let e=Math.floor(t/3600),n=Math.floor(t/60)%60;return(e?e+":"+String(n).padStart(2,"0"):String(n))+":"+String(t%60).padStart(2,"0")}var Rs=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),Bs={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function tn(t){let e=t.entity?.split(".")[0],n=Bs[e]||(Rs.has(e)?"toggle":"none");return t.controls===!1?"none":e==="humidifier"&&t.controls==="humidity"?"humidity":t.controls?t.controls===n?n:"none":n}function li(t,e="°C"){if(!nn(t))return null;let n=t.attributes;return di(t,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(e==="°F"?1:.5))}function Os(t,e=!1,n="°C"){let i=t?.attributes||{},a=e?li(t,n):di(t,t?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function ci(t){let e=t?.attributes||{};return di(t,e.humidity,e.min_humidity??0,e.max_humidity??100,e.target_humidity_step??1)}function di(t,e,n,i,a){let[r,o,s,l]=[e,n,i,a].map(q);if([r,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(t?.state))return null;let c=d=>Math.min(s,Math.max(o,Number((r+d*l).toFixed(10))));return{value:r,min:o,max:s,step:l,down:c(-1),up:c(1)}}function nn(t){let e=t?.attributes?.supported_features;return e==null?t?.attributes?.temperature!=null:e&1?!(t?.state==="heat_cool"&&e&2):!1}function Ft(t,e,n){return(t.locale?.language||t.language||"").startsWith("fr")?e:n}function ft(t,e){t.setAttribute("aria-label",e),t.title=e}function si(t,e="control"){let n=document.createElement("button");return n.type="button",n.className=e,t.append(n),n}function He(t,e){return!!((t?.attributes?.supported_features||0)&e)}function an(t,e,n){let i=e.entity,a=i?.split(".")[0],r=tn(e),o=[],s,l,c,d,h,m=()=>be(s,n,i,{action:"more-info"}),p=(g,v={})=>be(s,n,i,{action:"perform-action",perform_action:`${a}.${g}`,target:{entity_id:i},data:v}),x=g=>{s=g,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let v of o)v();t.hidden=![...t.children].some(v=>!v.hidden)};function b(g,v,k,A,M,C){let S=si(t);return S.append(K(g)),S.addEventListener("click",A),o.push(()=>{ft(S,Ft(s,v,k)),S.hidden=C?!C():!1,S.disabled=c||(M?!M():!1)}),S}if(r==="toggle"){let g=si(t,"switch");g.setAttribute("role","switch"),g.addEventListener("click",()=>be(s,n,i,{action:"toggle"})),o.push(()=>{ft(g,l?.attributes?.friendly_name||e.name||i),g.setAttribute("aria-checked",String(l?.state==="on")),g.disabled=c})}else if(["number","climate","humidity"].includes(r)){let M=function(z){if(d||!h||h[z]===h.value)return;d={before:h.value,timer:setTimeout(()=>{d=void 0,x(s)},5e3)};let u=h[z];x(s),p(`set_${k}`,{[k]:u})},g=r==="climate",v=r==="humidity",k=g?"temperature":v?"humidity":"value",A=()=>v?"%":g?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{h=v?ci(l):Os(l,g,A()),d&&d.before!==h?.value&&(clearTimeout(d.timer),d=void 0)});let C=()=>v?l?.attributes?.humidity!=null:!g||nn(l);b("mdi:minus","Diminuer","Decrease",()=>M("down"),()=>h&&h.down!==h.value&&!d,C);let S=si(t);S.addEventListener("click",m),o.push(()=>{S.hidden=!C();let z=h?.value;S.textContent=z==null?"—":`${we(s,10).format(z)}${A()?` ${A()}`:""}`,ft(S,`${Ft(s,"Détails","Details")} · ${S.textContent}`)}),b("mdi:plus","Augmenter","Increase",()=>M("up"),()=>h&&h.up!==h.value&&!d,C)}else if(r==="cover"){let v=function(k){if(l?.attributes?.assumed_state)return!0;let A=q(l?.attributes?.current_position);return k?l?.state!=="opening"&&(A===null?l?.state!=="open":A<100):l?.state!=="closing"&&(A===null?l?.state!=="closed":A>0)},g=k=>He(l,k);b("mdi:chevron-up","Ouvrir","Open",()=>p("open_cover"),()=>v(!0),()=>g(1)),b("mdi:stop","Arrêter","Stop",()=>p("stop_cover"),null,()=>g(8)),b("mdi:chevron-down","Fermer","Close",()=>p("close_cover"),()=>v(!1),()=>g(2))}else if(r==="media"){let g=()=>jt(l?.state),v=()=>["off","standby"].includes(l?.state),k=e.hide||{},A=()=>v()?"turn_on":"turn_off";b("mdi:power","Marche / arrêt","Power",()=>p(A()),null,()=>!k.power_button&&He(l,v()?128:256)),b("mdi:skip-previous","Précédent","Previous",()=>p("media_previous_track"),()=>!v(),()=>!k.previous_button&&He(l,16)),b("mdi:skip-next","Suivant","Next",()=>p("media_next_track"),()=>!v(),()=>!k.next_button&&He(l,32));let M=()=>g()?He(l,1)?"media_pause":"media_stop":"media_play",C=b("mdi:play","Lecture","Play",()=>p(M()),()=>!v(),()=>!k.play_pause_button&&He(l,g()?4097:16384));o.push(()=>{let L=M(),y={media_pause:"pause",media_stop:"stop",media_play:"play"}[L];C.firstChild.icon=`mdi:${y}`;let P=L==="media_stop"?Ft(s,"Arrêter","Stop"):g()?"Pause":Ft(s,"Lecture","Play");ft(C,P)});let S=b("mdi:volume-high","Couper le son","Mute",()=>p("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!v(),()=>!k.volume_button&&He(l,8));o.push(()=>{let L=l?.attributes?.is_volume_muted===!0;S.firstChild.icon=L?"mdi:volume-off":"mdi:volume-high",S.setAttribute("aria-pressed",String(L)),L&&ft(S,Ft(s,"Rétablir le son","Unmute"))});let z=()=>!k.volume_button&&He(l,1024)&&!He(l,4);b("mdi:volume-minus","Baisser le volume","Volume down",()=>p("volume_down"),()=>!v(),z),b("mdi:volume-plus","Monter le volume","Volume up",()=>p("volume_up"),()=>!v(),z);let u=document.createElement("input");u.type="range",u.min="0",u.max="100",u.step="1",t.append(u),u.addEventListener("change",()=>{p("volume_set",{volume_level:Number(u.value)/100})===!1&&(u.value=String(Math.round((q(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let L=q(l?.attributes?.volume_level);u.hidden=k.volume_button===!0||!He(l,4),u.disabled=c||v()||L===null,u.matches(":active")||(u.value=String(Math.round((L??0)*100))),ft(u,"Volume"),u.setAttribute("aria-valuetext",`${u.value} %`)})}else if(r==="select"){let g=Ze(n);t.append(g.el),o.push(()=>g.update(s,i,e.name,c,{...e,show_state:!0}))}return{update:x,dispose(){clearTimeout(d?.timer)}}}function Sa(t,e,n){let{entity:i,min:a,max:r,step:o=1,end_value:s,unit:l=""}=e,c=f("div","range",t),d=J(e.color,"");d&&c.style.setProperty("--range-accent",d);let h=f("output","range-value",c),m=f("input","range-input",c),p=f("span","range-error",c);p.hidden=!0,p.setAttribute("role","alert"),m.type="range",m.min=a,m.max=s==null?r:r+o,m.step=o;let x,b,g=!1,v;function k(z){let u=z==null?"—":z===s?s:[z,l].filter(L=>L!=="").join(" ");c.style.setProperty("--range-fill",(Number(m.value)-a)/(Number(m.max)-a)*100+"%"),T(h,u),m.setAttribute("aria-valuetext",u)}let A=i.split(".")[0],M=(z,u)=>A==="input_text"?z===u:Number(z)===q(u),C=()=>s!=null&&Number(m.value)>r?s:m.value;function S(z){x=z;let u=x.states?.[i],L=u?.state;if(b!==void 0&&M(b,L)&&(clearTimeout(v),b=void 0),m.disabled=!u||["unknown","unavailable"].includes(L)||b!==void 0,m.setAttribute("aria-label",e.label||u?.attributes?.friendly_name||i),b!==void 0||g)return;let y=L!=null&&L!==""&&Number.isFinite(Number(L));m.value=s!=null&&L===s?m.max:y?Math.min(Number(L),r):a,k(s!=null&&L===s||y?L:null)}m.addEventListener("input",()=>{g=!0,p.hidden=!0,k(C())});for(let z of["blur","pointercancel"])m.addEventListener(z,()=>{g=!1,S(x)});return m.addEventListener("change",()=>{g=!1;let z=C();if(M(z,x.states[i]?.state)){S(x);return}if(be(x,n,i,{action:"perform-action",perform_action:A+".set_value",target:{entity_id:i},data:{value:A==="input_text"?z:Number(z)}},m)===!1){S(x);return}b=z,m.disabled=!0,v=setTimeout(()=>{b=void 0,T(p,(x.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),p.hidden=!1,S(x)},8e3)}),{update:S,dispose(){clearTimeout(v)}}}var rn=`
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
.value-stack { display:grid; justify-items:end; gap:3px; margin-inline-start:auto; min-width:0 }
.value-detail {
  max-width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; cursor:inherit; pointer-events:none;
  color:var(--secondary-text-color,#777); font-size:var(--signature-caption-font-size,12px); line-height:1.2;
  font-variant-numeric:tabular-nums;
}
.value-detail.action { position:relative; cursor:pointer; pointer-events:auto }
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
${ht}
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
.subs-columns { --sub-button-min-height:44px }
.subs-columns .sub { min-height:var(--sub-button-min-height) }
.subs-columns .sub:not(.selector) { padding-inline:2px }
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
.selector .select-face.inline-subtitle { flex-direction:row; gap:4px; padding-inline:9px; white-space:nowrap }
.inline-subtitle .sub-detail { order:-1; margin-inline-end:auto; overflow:hidden; text-overflow:ellipsis }
.inline-subtitle .caption { flex-shrink:0; max-width:60% }
.subs-columns .select-face,.subs-columns .selector-dropdown { width:100%;height:100% }
.subs-columns .select-face { min-height:var(--sub-button-min-height) }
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
`;var on=new WeakMap,It={action:"more-info"},Ca={action:"none"},qs=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function Ds(t,e,n){if(typeof t.icon_color=="string"&&t.icon_color.trim()||n==="media")return t;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[e?.attributes?.hvac_action];return{...t,icon_color:r||(e?.state==="off"?"var(--secondary-text-color)":t.color)}}let i=e?.state??"";return!(/\d/.test(i)||String(e?.attributes?.unit_of_measurement??"").includes("°"))&&qs.has(i)?t:{...t,icon_color:"var(--primary-text-color, #202124)"}}function Ws(t,e){let{fill:n,entity:i}=e;if(!n||n.enabled===!1||!["none","toggle"].includes(tn(e)))return null;let a=t.states?.[i],r=q(a?.state),o=n.reference_entity&&t.states?.[n.reference_entity],s=q(n.reference_entity?o?.state:n.max);return n.reference_entity&&(a?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||r===null||s===null||s<=0?null:Math.min(100,Math.max(0,r/s*100))}function Vs(t,e,n){if(!n||!e.includes("**")){T(t,e);return}if(t.dataset.boldText===e&&t.querySelector("strong"))return;t.dataset.boldText=e;let i=e.split(/(\*\*[^*]+\*\*)/g);t.replaceChildren(...i.map(a=>{if(!a.startsWith("**")||!a.endsWith("**"))return document.createTextNode(a);let r=f("strong");return r.textContent=a.slice(2,-2),r}))}function $s(t,e,n,i,a,r){let o=n.entity||a.entity;if(n.type==="select"){let k=Ze(i);return t.append(k.el),k.el.dataset.pinIndex=String(r+1),k.el.dataset.classes=n.css_class||"",Number.isFinite(n.width)&&(k.el.style.maxWidth=n.width+"px"),k.el.classList.toggle("flat",n.show_background===!1),n.subtitle&&(k.face.classList.toggle("inline-subtitle",n.subtitle_position==="inline"),T(f("span","sub-detail",k.face),n.subtitle)),A=>{k.el.hidden=!Ie(A,n.visibility,o),k.update(A,o,n.name,!1,n)}}let s=n.type==="mode_badge"&&a.show_icon!==!1,l=n.type==="switch",c=a.compact_mode==="metrics"&&!s&&!l&&!!n.entity&&n.show_state!==!1,d=f("button",s?"mode-badge":l?"switch":"sub",s?e:t);d.dataset.classes=n.css_class||"",d.dataset.pinIndex=String(r+1),Number.isFinite(n.width)&&(d.style.width=n.width+"px");let h=!l&&!s&&n.show_icon!==!1&&(n.icon||n.image||n.illustration||n.show_icon===!0||!n.show_state&&!n.name)?f("span","sub-icon",d):null,m=l?null:f("span",c?"measurement-label":"caption",d),p=c?f("span","measurement-reading",d):null,x=p&&f("span",null,p),b=p&&f("span","measurement-unit",p);d.classList.toggle("measurement",c);let g=!l&&!s&&n.subtitle?f("span","sub-detail",d):null;g&&T(g,n.subtitle);let v;return d.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&d.setAttribute("role","switch"),k=>{if(d.hidden=!Ie(k,n.visibility,o),d.hidden)return;let A=k.states?.[o],M=n.name??(n.show_name||s||c?A?.attributes?.friendly_name:"");s&&!n.name&&(M=A?.state==="on"?"Auto":A?.state==="off"?(k.language||"").startsWith("fr")?"Manuel":"Manual":"—");let C=n.show_state??(!h&&!M&&!l),S=n.show_name===!1?"":M,z;if(c){let w=Ee(k,o,n.attribute,n.precision,n.fixed_precision),E=n.numeric_only&&!w.numeric;z=E?"—":w.text,T(m,S),m.hidden=!S,T(x,E?"—":w.value),T(b,w.unit),b.hidden=!w.unit||E}else z=C?Qe(k,o,n):"";let u=[S,z].filter(Boolean).join(" "),L=String(u||M||A?.attributes?.friendly_name||o||"—"),y=q(n.opacity);if(d.style.opacity=y===null?"":String(Math.max(0,Math.min(1,y))),l&&n.color&&d.style.setProperty("--switch-accent",J(n.color,"var(--accent)")),!l&&!s&&n.color&&(d.style.color=J(n.color,"")),!s&&!l&&n.show_background!==!1&&n.background&&(d.style.backgroundColor=J(n.background,"")),d.style.setProperty("--sub-border",J(n.border_color,"transparent")),d.setAttribute("aria-label",[L,n.subtitle].filter(Boolean).join(" · ")),d.title=L,m&&!c&&T(m,s?L.charAt(0):u),l&&d.setAttribute("aria-checked",String(A?.state==="on"||A?.state==="locked")),h){let w=[n.image,n.illustration,k.themes?.darkMode,n.icon||A?.attributes?.icon,A?.attributes?.entity_picture,!!A];(!v||w.some((E,N)=>E!==v[N]))&&(h.replaceChildren(We(k,o,n)),v=w),h.firstChild?.localName==="ha-state-icon"&&(h.firstChild.hass=k,h.firstChild.stateObj=A),(n.color||n.icon_color||n.color_thresholds)&&(Re(h,{...n,show_background:!1},k,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(d.style.backgroundColor=`color-mix(in srgb, ${h.style.color} 16%, var(--surface))`))}s&&n.background&&(d.style.backgroundColor=J(n.background,"")),s&&n.color&&(d.style.color=J(n.color,""));let P=l||s?{action:"toggle"}:o?It:Ca;Z(d,k,i,o,{...n,tap_action:n.tap_action??P})}}function Hs(t,e){let n=f("style");n.textContent=rn;let i=f("ha-card"),a=e.compact_mode==="metrics";i.classList.toggle("compact-metrics",a),i.classList.toggle("commands-only",e.commands_only===!0),i.classList.toggle("presence-indicators",e.presence_indicators===!0),i.classList.toggle("controls-stacked",e.control_layout==="stacked"),i.classList.toggle("subs-below",e.sub_button_layout==="below"),i.classList.toggle("subs-responsive",e.sub_button_layout==="responsive"),Number.isInteger(e.sub_button_columns)&&e.sub_button_columns>0&&(i.classList.add("subs-columns"),i.style.setProperty("--sub-columns",Math.min(12,e.sub_button_columns))),Number.isFinite(e.text_value_size)&&i.style.setProperty("--text-value-size",e.text_value_size+"px"),t.replaceChildren(n,i);let r=f("div","gauge",i),o=f("button","main",i),s=f("div","identity",i),l=f("span","icon-box",s),c=f(e.icon_actions?"button":"span","icon",l),d=f("span","words",s),h=f("span","name",d),m=f("button","secondary",d),p=e.tap_action?.action??e.tap_action??(e.entity?"more-info":"none");if(a&&["navigate","more-info"].includes(p)){let F=K("mdi:chevron-right");F.className="compact-chevron",s.append(F)}let x=e.value_style==="button_flat",b=(e.value_style==="button"||x)&&!!e.entity,g=e.value_secondary!=null?f("div","value-stack",i):null,v=f(e.entity?"button":"span","value",g??i),k=f("span","reading",v),A=f("span","unit",v),M=g&&f("button","value-detail",g),C=f("div","subs",i),S=f("div","controls",i);e.sub_buttons_position==="end"&&i.append(C);let z=e.range&&Sa(i,e.range,t.host);i.classList.toggle("has-range",!!z);let u=an(S,e,t.host),L=(e.sub_buttons??[]).filter(Boolean),y=new Map;function P(F){if(!F)return C;if(!y.has(F)){let R=f("div","lane",C);R.dataset.group=F,y.set(F,R)}return y.get(F)}let w=L.map((F,R)=>$s(P(F.group_name),l,F,t.host,e,R)),E=fe(e),N,j,$={root:t,config:e,card:i,update:ae,dispose(){u.dispose(),z?.dispose()}};function ae(F){let R=e.entity,D=F.states?.[R],G=tn(e),oe=e.compact_mode==="value",Y=e.name??D?.attributes?.friendly_name??R??"—",U=!!R||[e.tap_action,e.hold_action,e.double_tap_action].some(Boolean),se=e.tap_action??(R?It:Ca);o.hidden=!U||e.presence_indicators===!0,o.setAttribute("aria-label",String(Y)),Z(o,F,t.host,R,{...e,tap_action:se}),i.style.setProperty("--accent",J(e.color)),i.dataset.controlKind=G,i.classList.toggle("no-hover",e.hover===!1),i.classList.toggle("tinted",String(e.color_background).toLowerCase()==="true"),i.style.borderColor=J(e.border_color,"");let te=q(e.flat_button_padding);te!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,te))}px`);let I=Ws(F,e);r.hidden=I===null,I!==null&&i.style.setProperty("--fill",`${I}%`),h.hidden=e.show_name===!1,h.classList.toggle("two-lines",e.name_lines===2||!oe),T(h,String(Y));let W=Ee(F,R,e.attribute,e.precision);if(e.state!=null){let he=String(e.state),_=he.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);W={text:he,value:_?_[1].trim():he,unit:_?.[2]||"",numeric:q(he)!==null||!!_}}if(v.hidden=!oe||e.show_state===!1||["number","climate","humidity"].includes(G)||!R&&e.state==null,v.classList.toggle("button",b),v.classList.toggle("flat",x||e.value_background===!1),v.classList.toggle("textual",!W.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(W.value)),R&&(Z(v,F,t.host,R,{tap_action:It}),v.setAttribute("aria-label",`${Y} · ${W.text}`)),T(k,W.value),T(A,W.unit),A.hidden=!W.unit,g){let{text:he,entity:_}=Ve(F,e.value_secondary,R);g.hidden=v.hidden,M.hidden=!he,M.classList.toggle("action",!!_),M.tabIndex=_?0:-1,_&&Z(M,F,t.host,_,{tap_action:It}),T(M,he)}let V=Ve(F,e.secondary,R);e.secondary==null&&!oe&&e.show_state!==!1&&(R||e.state!=null)&&(V.text=G==="media"&&D?.attributes?.media_title?[D.attributes.media_title,D.attributes.media_artist].filter(Boolean).join(" · "):W.text),m.hidden=!V.text,m.classList.toggle("multiline",e.multiline===!0||oe&&e.secondary!=null&&e.multiline!==!1),m.classList.toggle("action",!!V.entity),m.tabIndex=V.entity?0:-1,V.entity&&Z(m,F,t.host,V.entity,{tap_action:It}),Vs(m,V.text,e.secondary_bold);let ne=e.show_spool_color?"color":e.secondary_swatch_attribute,ee=e.show_spool_color?"empty":e.secondary_swatch_empty_attribute,le=D?.attributes?.[ne];if(e.show_spool_color!==!1&&ne&&V.text&&!["unknown","unavailable"].includes(D?.state)&&D?.attributes?.[ee]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(le)&&!(le.length===9&&le.endsWith("00"))){let he=f("span","secondary-swatch");he.style.backgroundColor=le.slice(0,7),m.querySelector(".secondary-swatch")?.remove(),m.prepend(he)}else m.querySelector(".secondary-swatch")?.remove();s.hidden=!!e.commands_only||e.presence_indicators===!0,e.icon_actions&&(c.setAttribute("aria-label",e.icon_actions.label||Y),Z(c,F,t.host,R,e.icon_actions));let re=[!!D,D?.attributes?.entity_picture,D?.attributes?.icon,F.themes?.darkMode];(!N||re.some((he,_)=>he!==N[_]))&&(c.replaceChildren(We(F,R,e)),N=re),c.firstChild?.localName==="ha-state-icon"&&(c.firstChild.hass=F,c.firstChild.stateObj=D);let me=e.icon_rgb&&mt(D),ye=me?"rgb("+me.join(", ")+")":void 0;Re(c,ye?{...e,color:ye,icon_color:ye}:Ds(e,D,G),F,R),c.style.stroke=me&&ya(me)?"var(--primary-text-color)":"",c.style.strokeWidth=c.style.stroke?"1.5px":"",c.hidden=e.show_icon===!1,j?.remove(),j=ue(F,e,E),j?(l.append(j),l.style.minWidth=c.hidden?"16px":""):l.style.minWidth="",l.hidden=c.hidden&&!j;for(let he of w)he(F);for(let he of y.values())he.hidden=![...he.children].some(_=>!_.hidden);C.hidden=![...C.children].some(he=>!he.hidden),z?.update(F),u.update(F),Se(i,F,e,E),e.commands_only&&st($,!C.hidden||t.host.editMode||t.host.preview)}return $}function sn(t,e,n){let i=on.get(t);if(!i||i.config!==e||i.card.parentNode!==t){let a=i?.ownsHidden;i?.dispose(),i=Hs(t,e),i.ownsHidden=a,on.set(t,i),a&&!e.commands_only&&st(i,!0)}i.update(n)}function ln(t){let e=on.get(t);e&&st(e,!0),e?.dispose(),on.delete(t)}function et(t,{intervals:e=10,majorEvery:n=5,labels:i=!1}={}){let a=f("div","scale",t),r=f("div","ticks",a);r.setAttribute("aria-hidden","true");let o=f("div","graduations",r),s=Array.from({length:e+1},(c,d)=>{let h=f("span","mark",o);return h.style.setProperty("--mark",d/e*100+"%"),h.toggleAttribute("data-major",d%n===0),h});f("span","knob",r);let l=f("input","ruler",a);if(l.type="range",i){let c=f("div","ruler-labels",a);c.setAttribute("aria-hidden","true");for(let d=0;d<=e;d+=n)f("span","",c).textContent=String(d/e*100)}return{scale:a,input:l,setBounds(c,d,h){l.min=String(c),l.max=String(d),l.step=String(h)},paint(c,d,h){h||(l.value=String(c));let m=Number(l.min),p=Number(l.max),x=Math.min(1,Math.max(0,(c-m)/(p-m)));a.style.setProperty("--position",x*100+"%"),s.forEach((b,g)=>b.toggleAttribute("data-reached",g/e<=x)),l.setAttribute("aria-valuetext",d)}}}function cn(t,e,n,i){let a=typeof i=="string"?i:i?.action,r=f("span","mode-badge",e),o=a&&a!=="none"?f("button","mode-toggle",t):null;return r.setAttribute("role","img"),o&&r.setAttribute("aria-hidden","true"),(s,l,c,d=!1)=>{let h=l.mode_badge,m=String(h?.state??s.states?.[l.automation_entity]?.state??"").trim().toLowerCase(),p=m==="on"||m==="auto",x=["off","manuel","manual"].includes(m);if(r.hidden=!p&&!x||d&&!h,o&&(o.hidden=r.hidden),r.hidden)return;let b=p?c?"Automatique":"Automatic":c?"Manuel":"Manual";if(r.dataset.auto=String(p),T(r,p?"A":"M"),r.setAttribute("aria-label",b),o){let g=c?"Basculer le mode":"Switch mode";o.setAttribute("aria-label",`${b} · ${g}`),o.title=o.getAttribute("aria-label"),Z(o,s,n,l.automation_entity||l.entity,{tap_action:i})}}}var Ks=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],Ma=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),za=new Map([...Ma.keys()].map((t,e)=>[t,e])),Ea=t=>za.get(t.toLowerCase())??za.size;function Us(t){return Array.isArray(t)?[...new Set(t.filter(e=>typeof e=="string"&&e.trim()))].sort((e,n)=>Ea(e)-Ea(n)):[]}function La(t,e,n){let i=f("div","climate-footer",t),a=f("div","hvac-modes",i);a.setAttribute("role","group");let r=Ks.map(([P,w,E,N])=>{let j=f("button","hvac-mode-button",a);j.dataset.mode=P,j.append(K(N));let $=f("span",null,j);return j.addEventListener("click",()=>L("hvac_mode",P,j)),{mode:P,fr:w,en:E,button:j,label:$}}),o=f("div","fan-footer",i);o.setAttribute("role","group");let s=f("span","fan-label",o);s.append(K("mdi:fan"));let l=f("span",null,s),c=f("div","fan-stepper",o),d=f("button","fan-step",c);d.append(K("mdi:minus"));let h=f("output","fan-level",c),m=f("span","fan-value",h),p=f("span","fan-bars",h);p.setAttribute("aria-hidden","true");let x=Array.from({length:3},()=>f("span",null,p)),b=f("button","fan-step",c);b.append(K("mdi:plus"));let g,v,k,A,M,C,S,z=P=>P==="hvac_mode"?v?.state:v?.attributes?.fan_mode;function u(){clearTimeout(S),C=void 0}function L(P,w,E){let N=z(P);if(E.disabled||!w||w===N||C)return;C={key:P,previous:N},S=setTimeout(()=>{u(),y()},5e3),be(g,e,n,{action:"perform-action",perform_action:`climate.set_${P}`,target:{entity_id:n},data:{[P]:w}},E)===!1&&u(),y()}function y(){let P=z("hvac_mode"),w=v?.attributes?.hvac_modes;a.setAttribute("aria-label",A?"Mode de la climatisation":"HVAC mode");for(let{mode:D,fr:G,en:oe,button:Y,label:U}of r)Y.hidden=!Array.isArray(w)||!w.includes(D),Y.disabled=!k||!!C||Y.hidden,Y.setAttribute("aria-pressed",String(P===D)),T(U,A?G:oe);a.hidden=r.every(({button:D})=>D.hidden);let E=A?"Ventilation":"Fan speed",N=z("fan_mode"),j=M.indexOf(N),$=Ma.get(String(N).toLowerCase()),ae=M.filter(D=>D.toLowerCase()!=="auto"),F=Math.round((ae.indexOf(N)+1)/Math.max(1,ae.length)*x.length),R=!k||P==="off"||!!C;o.hidden=!M.length,o.setAttribute("aria-label",E),o.toggleAttribute("data-disabled",!k||P==="off"),T(l,E),T(m,k?$?.[A?0:1]??N??"—":"—"),x.forEach((D,G)=>D.toggleAttribute("data-filled",k&&G<F)),d.setAttribute("aria-label",A?"Réduire la ventilation":"Decrease fan speed"),b.setAttribute("aria-label",A?"Augmenter la ventilation":"Increase fan speed"),d.disabled=R||j<=0,b.disabled=R||j>=M.length-1,i.hidden=a.hidden&&o.hidden}return d.addEventListener("click",()=>L("fan_mode",M[M.indexOf(z("fan_mode"))-1],d)),b.addEventListener("click",()=>L("fan_mode",M[M.indexOf(z("fan_mode"))+1],b)),{update(P,w,E,N){g=P,v=w,k=E,A=N,M=Us(v?.attributes?.fan_modes),C&&(!k||z(C.key)!==C.previous)&&u(),y()},dispose:u}}var ui=135,gt=36;function dn(t){let e=f("div","scale dial-scale",t),n=f("div","ticks dial-ticks",e);n.setAttribute("aria-hidden","true");let i=Array.from({length:gt+1},(a,r)=>{let o=f("span","dial-mark",n);return o.style.setProperty("--dial-rotation",String(2*r/gt-1)),o.toggleAttribute("data-major",r%6===0),o});return{scale:e,ticks:n,paintDial(a){i.forEach((r,o)=>r.toggleAttribute("data-reached",a!==null&&o/gt<=a))}}}var un=`
.dial-scale { position:absolute; inset:0; height:auto; margin:0; z-index:1; border-radius:50% }
.dial-ticks { position:absolute; inset:0; pointer-events:none; direction:ltr }
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit {
  position:absolute; inset:0; transform:rotate(calc(var(--dial-rotation,0) * var(--dial-sweep,${ui}deg)));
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
`;var Na=(t,e)=>Math.max(-e,Math.min(e,t)),Ta=t=>Array.from({length:gt+1},(e,n)=>{let i=2*Math.PI*n/gt;return`${50+t*Math.cos(i)}% ${50+t*Math.sin(i)}%`}),Js=`polygon(evenodd,${[...Ta(50),...Ta(27.5)].join(",")})`;function Pa(t,e){let n=f("div","dial-meter",t),i=f("div","dial-face",n),{scale:a,ticks:r,paintDial:o}=dn(i),s=f("span","dial-orbit",r);f("span","dial-knob",s);let l=f("input","ruler dial-input",a);l.type="range";let c=f("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=Js,c.addEventListener("click",x=>x.stopPropagation());let d;function h(){let x=d?.id;d=void 0,x!=null&&c.hasPointerCapture(x)&&c.releasePointerCapture(x)}function m(x){let b=i.getBoundingClientRect(),g=x.clientX-b.left-b.width/2,v=x.clientY-b.top-b.height/2;return{angle:Math.atan2(g,-v)*180/Math.PI,distance:Math.hypot(g,v)/(b.width/2)}}function p(){let x=Number(l.min),b=Number(l.max),{rotation:g,sweep:v}=d;l.valueAsNumber=x+(g+v)/(2*v)*(b-x),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",x=>{if(l.disabled||!x.isPrimary||x.button!==0)return;x.preventDefault();let{angle:b,distance:g}=m(x);if(g<.55||g>1.16)return;l.focus({preventScroll:!0}),c.setPointerCapture(x.pointerId);let v=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||ui;d={id:x.pointerId,angle:b,sweep:v,rotation:Na(b,v)},p()}),c.addEventListener("pointermove",x=>{if(l.disabled||d?.id!==x.pointerId)return;let{angle:b,distance:g}=m(x);if(g<.35)return;let v=(b-d.angle+540)%360-180;d.rotation=Na(d.rotation+v,d.sweep),d.angle=b,p()}),c.addEventListener("pointerup",x=>{d?.id===x.pointerId&&(h(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",h);for(let x of["pointercancel","lostpointercapture"])c.addEventListener(x,b=>{d?.id===b.pointerId&&(h(),e())});return{face:i,scale:a,input:l,setBounds(x,b,g){h(),l.min=String(x),l.max=String(b),l.step=String(g)},paint(x,b,g){g||(l.value=String(x));let v=Number(l.min),k=Number(l.max),A=Math.max(0,Math.min(1,(x-v)/(k-v)));s.style.setProperty("--dial-rotation",String(2*A-1)),o(A),l.setAttribute("aria-valuetext",b)}}}var pi=`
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
`,bt=`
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
${pi}
`;var xt="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",ja=bt+un+`
ha-card {
  --heating-tone:light-dark(#a64239,#ec9382); --cooling-tone:light-dark(#26679d,#8fbfe4);
  --control-surface:color-mix(in srgb,var(--ink) 4%,var(--surface));
}
ha-card[data-state=heating] { --device-tone:var(--heating-tone) }
ha-card[data-state=cooling] { --device-tone:var(--cooling-tone) }
ha-card[data-state=idle] { --device-tone:light-dark(#267060,#75b9a7) }
.current { color:var(--quiet); font-size:var(--signature-caption-font-size,11px); font-weight:400; line-height:1; white-space:nowrap }
.step ha-icon { transform:translateY(-5px) }
${xt} { position:relative; isolation:isolate; --mdc-icon-size:16px }
${xt}::before {
  content:""; position:absolute; inset:0 4px; z-index:-1;
  box-sizing:border-box; max-width:36px; height:32px; margin:auto;
  border-radius:var(--climate-control-radius,9px); background:var(--control-surface);
}
${xt}:active { background:transparent }
${xt}:active::before { background:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
${xt} ha-icon { transform:none }
ha-card:has(.climate-footer:not([hidden])) {
  --climate-control-size:38px;
  --climate-control-radius:var(--signature-control-border-radius,11px);
  --control-surface:var(--signature-control-background,color-mix(in srgb,var(--ink) 5%,var(--surface)));
  padding-bottom:6px;
}
ha-card:not([data-dial]):has(.climate-footer:not([hidden])) :is(.controls,.step) {
  min-height:var(--climate-control-size);
}
ha-card:not([data-dial]):has(.climate-footer:not([hidden])) .scale { height:32px }
.climate-footer { margin-inline:4px; --climate-line:color-mix(in srgb,var(--ink) 10%,var(--surface)) }
.hvac-modes { display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); gap:4px }
.hvac-mode-button {
  position:relative; isolation:isolate; display:flex; flex-wrap:wrap; align-content:center; align-items:center;
  justify-content:center; gap:0 5px; min-height:var(--climate-control-size); padding:3px 1px;
  color:var(--quiet); border-radius:var(--climate-control-radius);
  font-size:var(--signature-caption-font-size,12px); font-weight:var(--signature-font-weight-semibold,600);
  overflow-wrap:anywhere; --mdc-icon-size:15px; --hvac-tone:var(--quiet);
}
.hvac-mode-button::before {
  content:""; position:absolute; inset:3px 0; z-index:-1;
  border-radius:inherit; background:var(--control-surface);
}
.hvac-mode-button[data-mode=cool] { --hvac-tone:var(--cooling-tone) }
.hvac-mode-button[data-mode=heat] { --hvac-tone:var(--heating-tone) }
.hvac-mode-button[aria-pressed=true] { color:var(--hvac-tone) }
.hvac-mode-button[aria-pressed=true]::before {
  background:color-mix(in srgb,var(--hvac-tone) 17%,var(--surface));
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
  border-radius:var(--climate-control-radius); background:var(--control-surface);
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
ha-card:has(.mode-footer:not([hidden])) { grid-template-rows:1fr auto auto auto; padding-bottom:7px }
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
  .hvac-mode-button[aria-pressed=true]::before { border:1px solid Highlight }
  .dial-scale .dial-input { opacity:0 }
  .dial-knob { border-color:Highlight; background:Canvas; box-shadow:none }
  ${xt}::before { border:1px solid ButtonText }
}
`;var pn=new WeakMap,Fa=new Set(["unavailable","unknown"]),Gs=new Set(["heating","preheating"]);function Ys(t,e,n){let i=t.host,a=e.entity,r=f("style");r.textContent=ja;let o=f("ha-card","thermostat");t.replaceChildren(r,o);let s=f("div","heading-row",o),l=f("button","heading",s),c=f("span","icon-box",l),d=K("mdi:radiator");f("span","icon",c).append(d);let h=cn(s,c,i,e.mode_badge?.tap_action),m=e.variant==="dial",p=m?f("div","dial-controls",o):o,x=m?Pa(p,V):null;o.toggleAttribute("data-dial",m);let b=f("span","name",l),g=m?p:f("div","controls",o),v=f("button","step decrease",g);v.append(K("mdi:minus"));let k=f("div","readings",x?.face??g),A=f("output","setpoint",k),M=f("span","reading",A),C=f("span","unit",A),S=f("span","current",k),z=f("button","step increase",g);z.append(K("mdi:plus"));let u=x??et(o),{scale:L,input:y}=u,P=e.climate_controls?La(o,i,a):null,w,E,N,j,$,ae,F,R,D,G,oe=e.mode_buttons??[],Y=oe.length?f("div","mode-footer",o):null,U=Y&&f("div","mode-controls",Y);U?.setAttribute("role","group");let se=oe.map((ee,le)=>{let re=f("button","mode-button",U);re.dataset.pinIndex=le+1;let me=f("span",null,re);return re.addEventListener("click",()=>{re.disabled||re.hidden||re.getAttribute("aria-pressed")==="true"||be(w,i,a,e.mode_buttons[le].tap_action,re)}),{button:re,label:me}});function te(){let ee=G??R??N,le=ee==null?"—":ae(ee);T(M,le),T(C,ee==null?"":j),A.setAttribute("aria-label",ee==null?"—":`${le} ${j}`);let re=R!=null;v.disabled=!E||re||E.down===E.value,z.disabled=!E||re||E.up===E.value,L.hidden=!E||E.min===E.max,y.disabled=L.hidden||re,!L.hidden&&u.paint(ee,`${le} ${j}`,G!=null)}function I(){clearTimeout(D),R=void 0}function W(ee,le){if(G=void 0,!E||R!=null||!Number.isFinite(ee)||ee===E.value||ee<E.min||ee>E.max){te();return}be(w,i,a,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:a},data:{temperature:ee}},le)!==!1&&(R=ee,D=setTimeout(()=>{I(),te()},5e3)),te()}v.addEventListener("click",()=>W(E?.down,v)),z.addEventListener("click",()=>W(E?.up,z)),y.addEventListener("input",()=>{!E||R!=null||!Number.isFinite(y.valueAsNumber)||(G=y.valueAsNumber,te())}),y.addEventListener("change",()=>W(y.valueAsNumber,y));function V(){G=void 0,te()}y.addEventListener("blur",V),y.addEventListener("pointercancel",V);function ne(ee,le){w=ee,e=le;let re=w.states?.[a],me=re?.attributes??{},ye=!!re&&!Fa.has(re.state),_=(w.locale?.language||w.language||"en").startsWith("fr"),B=j;j=w.config?.unit_system?.temperature||"°C",$=we(w,2).format,ae=x&&j==="°C"?we(w,2,1).format:$;let Q=E;E=li(re,j),!E||B!==j||Q?.min!==E.min||Q?.max!==E.max||Q?.step!==E.step?(G=void 0,I(),E&&u.setBounds(E.min,E.max,E.step)):Q.value!==E.value&&I(),N=ye&&nn(re)?q(me.temperature):null;let X=String(e.name||me.friendly_name||a||"Thermostat");T(b,X),l.disabled=!a,l.setAttribute("aria-label",X),Z(l,w,i,a,{...e,tap_action:e.tap_action??{action:"more-info"}}),y.setAttribute("aria-label",(_?"Consigne":"Setpoint")+" · "+X),v.setAttribute("aria-label",_?"Diminuer la consigne":"Decrease setpoint"),z.setAttribute("aria-label",_?"Augmenter la consigne":"Increase setpoint");let pe=!ye||re.state==="off"?"off":Gs.has(me.hvac_action)?"heating":me.hvac_action==="cooling"?"cooling":"idle";o.dataset.state=pe,typeof w.themes?.darkMode=="boolean"&&(o.style.colorScheme=w.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",J(e.color,"")),d.style.color=J(e.icon_color,""),d.icon=e.icon||me.icon||(pe==="heating"?"mdi:fire":pe==="cooling"?"mdi:snowflake":"mdi:radiator");let Ae=ye?q(me.current_temperature):null;if(S.hidden=Ae==null,Ae!=null){T(S,`${$(Ae)}°`);let Je=_?"Température actuelle":"Current temperature";S.setAttribute("aria-label",`${Je} · ${$(Ae)} ${j}`),S.title=S.getAttribute("aria-label")}if(P?.update(w,re,ye,_),U){let Je=w.states?.[e.mode_entity||e.automation_entity||a],Te=String(e.mode_state??Je?.state??"").trim(),qe=Te!==""&&!Fa.has(Te);U.setAttribute("aria-label",_?"Mode du thermostat":"Thermostat mode"),se.forEach(({button:ve,label:ot},De)=>{let Ut=e.mode_buttons[De],ua=String(Ut.name??"").trim(),pa=String(Ut.state??"").trim(),ma=Ut.tap_action?.action??Ut.tap_action;T(ot,ua),ve.hidden=!ua||!pa||!ma||ma==="none",ve.disabled=!ye||!qe,ve.setAttribute("aria-pressed",String(ye&&qe&&pa===Te))}),Y.hidden=se.every(({button:ve})=>ve.hidden)}h(w,e,_,!!Y&&!Y.hidden);let je=fe(e);F?.remove(),F=ue(w,e,je),F&&c.append(F),Se(o,w,e,je),te()}return{rawConfig:n,isDial:m,card:o,update:ne,dispose(){I(),P?.dispose()}}}function Ia(t,e,n,i=e){let a=pn.get(t);(!a||a.rawConfig!==i||a.isDial!==(e.variant==="dial")||a.card.parentNode!==t)&&(a?.dispose(),a=Ys(t,e,i),pn.set(t,a)),a.update(n,e)}function Ra(t){pn.get(t)?.dispose(),pn.delete(t)}var Ba=bt+`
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
`;var mn=new WeakMap,Xs=1,Zs=2,Qs=4,el=8,tl=new Set(["unavailable","unknown"]),mi={open_cover:{direction:"opening",state:"open",end:100,feature:Xs},close_cover:{direction:"closing",state:"closed",end:0,feature:Zs}};function nl(t){let e=t?.state??"unavailable",n=!!t&&!tl.has(e),i=t?.attributes,a=q(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,o=n?i?.supported_features??0:0;return{state:e,available:n,position:r,features:o,assumed:i?.assumed_state===!0,moving:e==="opening"||e==="closing",positionControl:r!=null&&!!(o&Qs)}}function hi(t,e){return!(t.features&e.feature)&&!t.positionControl?!1:t.assumed?!0:t.moving?t.state!==e.direction:t.position==null?t.state!==e.state:t.position!==e.end}var il={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function al(t){let e=f("div","illustrated-cover",t),n=f("div","window-frame",e),i=f("div","window-glass",n);i.setAttribute("aria-hidden","true"),f("span","window-bar",i),f("span","window-slats",i);let a=f("div","scale window-scale",n),r=f("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o)),r.setAttribute("aria-valuetext",s)}}}function rl(t,e){let n=t.host,i=e.entity,a=fe(e),r=f("style");r.textContent=Ba;let o=f("ha-card","cover");t.replaceChildren(r,o);let s=f("div","heading-row",o),l=f("button","heading",s),c=f("span","icon-box",l),d=K("mdi:window-shutter");f("span","icon",c).append(d);let h=cn(s,c,n,e.mode_badge?.tap_action),m=f("span","words",l),p=f("span","name",m),x=f("span","subtitle",m),b=e.variant==="illustrated"?al(o):null;o.toggleAttribute("data-illustrated",!!b);let g=f("div","controls",o),v=f("button","step",g);v.append(K("mdi:chevron-down"));let k=f("button","position",g),A=f("span","setpoint",k),M=f("span","reading",A),C=f("span","unit",A),S=K("mdi:stop");S.classList.add("stop"),k.append(S);let z=f("button","step",g);z.append(K("mdi:chevron-up"));let u=b??et(o),{scale:L,input:y}=u;u.setBounds(0,100,1);let P,w,E,N,j,$,ae;function F(){let U=ae??j?.position??w.position,se=U!=null?`${U} %`:il[w.state]?.[E?0:1]??"—";if(T(M,U??se),T(C,U==null?"":"%"),A.toggleAttribute("data-text",U==null),o.toggleAttribute("data-open",U>0||w.moving||w.state==="open"),o.toggleAttribute("data-moving",w.moving),o.toggleAttribute("data-ruler",w.positionControl),b){let I=U??(w.state==="open"?100:w.state==="closed"?0:null);b.frame.toggleAttribute("data-position-known",I!=null),b.frame.style.setProperty("--opening",`${I??100}%`)}z.disabled=!!j||!hi(w,mi.open_cover),v.disabled=!!j||!hi(w,mi.close_cover);let te=w.moving&&!!(w.features&el);S.hidden=!te,k.disabled=!te||j?.service==="stop_cover",k.setAttribute("aria-label",te?`${E?"Arrêter":"Stop"} · ${se}`:se),L.hidden=!w.positionControl,y.disabled=L.hidden||!!j,L.hidden||u.paint(U,se,ae!=null)}function R(){clearTimeout($),j=void 0}function D(U,se,te){ae=void 0,be(P,n,i,{action:"perform-action",perform_action:`cover.${U}`,target:{entity_id:i},...te==null?{}:{data:{position:te}}},se)!==!1&&(R(),j={service:U,position:te,before:w},$=setTimeout(()=>{R(),F()},5e3)),F()}function G(U,se){let te=mi[U];j||!hi(w,te)||(w.features&te.feature?D(U,se):D("set_cover_position",se,te.end))}v.addEventListener("click",()=>G("close_cover",v)),z.addEventListener("click",()=>G("open_cover",z)),k.addEventListener("click",()=>{k.disabled||D("stop_cover",k)}),y.addEventListener("input",()=>{y.disabled||!Number.isInteger(y.valueAsNumber)||(ae=y.valueAsNumber,F())}),y.addEventListener("change",()=>{let U=y.valueAsNumber;!y.disabled&&Number.isInteger(U)&&U>=0&&U<=100&&(U!==w.position||w.moving)?D("set_cover_position",y,U):oe()});function oe(){ae=void 0,F()}y.addEventListener("blur",oe),y.addEventListener("pointercancel",oe);function Y(U){P=U;let se=P.states?.[i];if(w=nl(se),w.positionControl||(ae=void 0),j){let{service:I,before:W}=j;(!w.available||w.features!==W.features||w.state!==W.state||I!=="stop_cover"&&w.position!==W.position)&&R()}E=(P.locale?.language||P.language||"").startsWith("fr");let te=String(e.name||se?.attributes?.friendly_name||i||(E?"Volet":"Cover"));T(p,te),T(x,e.subtitle),x.hidden=!e.subtitle,l.disabled=!i,l.setAttribute("aria-label",[te,e.subtitle].filter(Boolean).join(" · ")),Z(l,P,n,i,{...e,tap_action:e.tap_action??{action:"more-info"}}),y.setAttribute("aria-label",`Position · ${te}`),v.setAttribute("aria-label",E?"Fermer":"Close"),z.setAttribute("aria-label",E?"Ouvrir":"Open"),typeof P.themes?.darkMode=="boolean"&&(o.style.colorScheme=P.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",J(e.color,"")),d.style.color=J(e.icon_color,""),d.icon=e.icon||se?.attributes?.icon||(w.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),h(P,e,E),N?.remove(),N=ue(P,e,a),N&&c.append(N),Se(o,P,e,a),F()}return{config:e,card:o,update:Y,dispose:R}}function Oa(t,e,n){let i=mn.get(t);(!i||i.config!==e||i.card.parentNode!==t)&&(i?.dispose(),i=rl(t,e),mn.set(t,i)),i.update(n)}function qa(t){mn.get(t)?.dispose(),mn.delete(t)}var Da=bt+`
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
`;var fn=new WeakMap,gi={action:"more-info"},ol={tap_action:{action:"toggle"},hold_action:gi},Wa=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],hn=t=>!!t&&!["unknown","unavailable"].includes(t.state),fi=t=>"#"+t.map(e=>Math.round(e).toString(16).padStart(2,"0")).join("");function Va(t){let e=f("button","switch",t);return e.setAttribute("role","switch"),(n,i,a,r,o)=>{e.disabled=!hn(r),e.setAttribute("aria-label",o),e.setAttribute("aria-checked",String(r?.state==="on")),Z(e,n,i,a,ol)}}function sl(t,e,n){let i=f("section","light",t),a=f("div","device-row",i),r=f("button","heading",a),o=K("mdi:lightbulb-outline");f("span","icon",r).append(o);let s=f("span","name",r),l=f("div","palette",a),c=Va(a);l.setAttribute("role","group");let d,h,m=fi(Wa[2][2]);function p(g,v){!hn(h)||!Jt(h)||be(d,e,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:g}},v)}let x=Wa.map(([g,v,k])=>{let A=f("button","swatch",l),M=fi(k);return A.style.setProperty("--swatch",M),A.addEventListener("click",()=>p(k,A)),{button:A,hex:M,fr:g,en:v}}),b=f("input","color-picker",f("label","swatch custom-color",l));return b.type="color",b.value=m,b.addEventListener("change",()=>{let g=b.value.slice(1).match(/../g).map(v=>Number.parseInt(v,16));p(g,b),b.value=m}),(g,v)=>{d=g;let k=h;h=d.states?.[n];let A=v?"Lumière":"Light",M=mt(h),C=M&&fi(M);h!==k&&C&&(m=C,b.value=C);let S=h?.state==="on";i.style.setProperty("--tone",S?C||"var(--yellow-color,#d89a43)":"var(--quiet)"),o.icon=S?"mdi:lightbulb-on":"mdi:lightbulb-outline",T(s,A),Z(r,d,e,n,{tap_action:gi}),c(d,e,n,h,A),l.hidden=!Jt(h),l.setAttribute("aria-label",v?"Couleurs de la lumière":"Light colors");for(let{button:z,hex:u,fr:L,en:y}of x)z.disabled=!hn(h),z.setAttribute("aria-label",v?L:y),z.setAttribute("aria-pressed",String(C===u));b.disabled=!hn(h),b.setAttribute("aria-label",v?"Choisir une autre couleur":"Choose another color")}}function ll(t,e){let n=t.host,i=e.entity,a=fe(e),r=f("style");r.textContent=Da;let o=f("ha-card","humidifier");t.replaceChildren(r,o);let s=f("div","device-row",o),l=f("button","heading",s),c=f("span","icon-box",l),d=K("mdi:air-humidifier");f("span","icon",c).append(d);let h=f("span","name",l),m=Va(s),p=f("output","setpoint",o),x=f("span","",p);T(f("span","unit",p),"%");let b=et(o),{scale:g,input:v}=b,k=f("div","bounds",o);k.setAttribute("aria-hidden","true");let A=f("span","",k),M=f("span","",k),C=e.light_entity&&sl(o,n,e.light_entity),S,z,u,L,y,P,w,E=F=>`${P(F)} %`;function N(){let F=u??L??z?.value;p.hidden=F==null,F!=null&&T(x,P(F));let R=!!z&&z.min<z.max;g.hidden=k.hidden=!R,v.disabled=!R||L!=null,R&&(T(A,E(z.min)),T(M,E(z.max)),b.paint(F,E(F),u!=null))}function j(){clearTimeout(y),L=void 0}v.addEventListener("input",()=>{v.disabled||!Number.isFinite(v.valueAsNumber)||(u=v.valueAsNumber,N())}),v.addEventListener("change",()=>{let F=v.valueAsNumber;u=void 0,!v.disabled&&Number.isFinite(F)&&F!==z.value&&F>=z.min&&F<=z.max&&be(S,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:F}},v)!==!1&&(L=F,y=setTimeout(()=>{j(),N()},5e3)),N()});let $=()=>{u=void 0,N()};v.addEventListener("blur",$),v.addEventListener("pointercancel",$);function ae(F){S=F;let R=S.states?.[i],G=(S.locale?.language||S.language||"en").startsWith("fr");P=we(S,2).format;let oe=e.name||R?.attributes?.friendly_name||i||(G?"Humidificateur":"Humidifier");T(h,oe),l.disabled=!i,Z(l,S,n,i,{...e,tap_action:e.tap_action??gi}),m(S,n,i,R,oe);let Y=G?"Consigne d’humidité":"Target humidity";p.setAttribute("aria-label",Y),v.setAttribute("aria-label",Y),d.icon=e.icon||R?.attributes?.icon||(R?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),o.toggleAttribute("data-on",R?.state==="on"),typeof S.themes?.darkMode=="boolean"&&(o.style.colorScheme=S.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",J(e.color,"")),d.style.color=J(e.icon_color,"");let U=z;z=ci(R),!z||U?.min!==z.min||U?.max!==z.max||U?.step!==z.step?(u=void 0,j(),z&&b.setBounds(z.min,z.max,z.step)):U.value!==z.value&&j(),C?.(S,G),w?.remove(),w=ue(S,e,a),w&&c.append(w),Se(o,S,e,a),N()}return{config:e,card:o,update:ae,dispose:j}}function $a(t,e,n){let i=fn.get(t);(!i||i.config!==e||i.card.parentNode!==t)&&(i?.dispose(),i=ll(t,e),fn.set(t,i)),i.update(n)}function Ha(t){fn.get(t)?.dispose(),fn.delete(t)}var yt=`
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
.section-caption { display:flex; align-items:center; gap:8px; min-width:0; overflow-wrap:anywhere }
.section-summary > ha-icon,.reading-action > ha-icon { color:var(--quiet); --mdc-icon-size:16px }
details[open] .section-summary > ha-icon { transform:rotate(90deg) }
.section-icon {
  display:grid; place-items:center; flex:none; width:var(--section-icon-size,28px); height:var(--section-icon-size,28px);
  border-radius:var(--signature-icon-border-radius,10px); color:var(--section-tone);
  background:color-mix(in srgb,var(--section-tone) 15%,var(--surface)); --mdc-icon-size:16px;
}
.section-tile {
  display:grid; grid-template-columns:minmax(0,1fr); align-items:center;
  gap:0 8px; padding-block:4px; border-top:0;
}
.section-tile:not(:last-child) { padding-block-end:4px }
.section-tile.with-icon { grid-template-columns:auto minmax(0,1fr) }
.section-tile > .section-icon { grid-row:1 / span 2 }
.section-tile .section-title {
  margin:0; color:var(--quiet); font-size:var(--signature-caption-font-size,12px); font-weight:400;
}
.section-tile .section-items { display:flex; flex-wrap:wrap; align-items:baseline; gap:0 5px }
.section-tile .section-reading { width:auto; gap:4px; }
.section-tile .reading-state { text-align:start; font-size:var(--signature-value-unit-font-size,16px) }
.section-tile .section-reading + .section-reading .reading-state {
  color:var(--quiet); font-size:var(--signature-caption-font-size,12px); font-weight:400;
}
.section-tile .section-reading + .section-reading .reading-state::before { content:"· " }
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
`;function vt(t,e,n){if(!e.length)return[];let i=f("div","reading-sections",t);return e.map(a=>{let r=f(a.collapsible?"details":"section","reading-section",i),o=a.layout==="tile"&&!a.collapsible&&!!a.name;r.classList.toggle("section-tile",o),r.classList.toggle("section-inline",a.layout==="inline");let s=f(a.collapsible?"summary":"h3","section-title",r),l=f("span","section-caption",s);if(a.icon){let m=f("span","section-icon",l);m.append(K(a.icon)),r.style.setProperty("--section-tone",J(a.color,"var(--quiet)")),r.classList.add("with-icon"),o&&r.prepend(m)}let c=f("span",null,l);a.collapsible?(s.classList.add("section-summary"),s.append(K("mdi:chevron-right"))):s.hidden=!a.name;let d=f("div","section-items",r),h=a.items.map(m=>{let p=f(m.tap_action||m.entity&&n?"button":"div","section-reading",d),x=f("span","reading-dot",p);x.setAttribute("aria-hidden","true");let b=f("span","reading-name",p),g=f("span","reading-state",p);return m.tap_action&&!m.entity&&(p.classList.add("reading-action"),p.append(K("mdi:chevron-right"))),{row:p,dot:x,name:b,value:g}});return{title:c,rows:h,defaultAction:n,tile:o}})}function cl(t,e,n){if(e.state!=null)return e.state;if(!e.entity)return"";let i=t.states[e.entity],a=e.attribute?i?.attributes[e.attribute]:i?.state;if(a==null||["unknown","unavailable"].includes(a))return"—";let r=Ee(t,e.entity,e.attribute,e.precision??n,e.fixed_precision);return r.numeric?[r.value,e.unit??r.unit].filter(Boolean).join(" "):r.text}function wt(t,e,n,i){t.forEach(({title:a,rows:r,defaultAction:o,tile:s},l)=>{let c=e.sections[l];T(a,c.name),r.forEach(({row:d,dot:h,name:m,value:p},x)=>{let b=c.items[x],g=n.states[b.entity],v=b.name??(b.state==null?g?.attributes.friendly_name??b.entity:""),k=cl(n,b,e.precision??1);T(m,v),m.hidden=s||!v,T(p,k),p.hidden=k==null||k==="",s&&d.localName==="button"&&d.setAttribute("aria-label",[v||c.name,k].filter(Boolean).join(" · ")),h.hidden=!b.color,b.color&&d.style.setProperty("--reading-tone",J(b.color,"var(--quiet)")),b.tap_action?Z(d,n,i,b.entity,b):b.entity&&o&&Z(d,n,i,b.entity,{...b,tap_action:o})})})}var Ka=yt+`
.printer {
  --tone:var(--blue-color,light-dark(#1f678e,#8fc9ed));
  --line:color-mix(in srgb,var(--ink) 12%,var(--surface));
  --control:color-mix(in srgb,var(--ink) 7%,var(--surface));
  --accent-surface:color-mix(in srgb,var(--tone) 16%,var(--surface));
  --warning:var(--warning-color,light-dark(#805410,#efbe73));
  --destructive:var(--error-color,light-dark(#9e3737,#ffaeae));
  container-type:inline-size;
  align-content:start;
  gap:15px;
  padding:15px;
  line-height:1.35;
}
.printer :where(h2,h3,dl,dd,ul) { margin:0 }
:where(.printer) button { appearance:none; padding:0; border:0; font:inherit; color:inherit; cursor:pointer }
:where(.printer button.entity-info) { background:none; text-align:start; border-radius:4px }
.printer-header { display:flex; align-items:center; gap:9px; min-width:0 }
.device-icon {
  position:relative; display:grid; place-items:center; flex:0 0 42px; height:42px;
  border-radius:var(--signature-icon-border-radius,13px);
  color:var(--tone); background:var(--accent-surface); --mdc-icon-size:21px;
}
.device-icon .model-preview { position:absolute; inset:0; border-radius:inherit; background:var(--control) }
.model-preview img { display:block; width:100%; height:100%; object-fit:contain; border-radius:inherit }
.device { flex:1; min-width:0; overflow-wrap:anywhere }
.device h2 { font-size:var(--signature-name-font-size,16px); font-weight:var(--signature-font-weight-semibold,650) }
.device .job { max-width:100%; overflow-wrap:anywhere; font-size:13px; color:var(--quiet) }
.status {
  display:inline-flex; align-items:center; gap:5px; padding:5px 8px; border-radius:99px;
  background:var(--accent-surface); color:var(--tone); font-size:12px; font-weight:600;
}
.status::before { content:''; flex:0 0 6px; height:6px; border-radius:50%; background:currentColor }
[data-status=pause] .status { background:var(--control); color:var(--warning) }
:is([data-status=idle],[data-status=offline],[data-status=unavailable],[data-status=unknown]) .status {
  color:var(--quiet); background:var(--control);
}
[data-status=failed] .status { color:var(--destructive); background:var(--control) }
.printer button:disabled { cursor:default; opacity:.5 }
.printer button:focus-visible { outline:2px solid var(--primary-color,#2196f3); outline-offset:2px }
.printer .camera {
  display:grid; place-items:center; position:relative; overflow:hidden; width:100%;
  aspect-ratio:16 / 9; border-radius:14px; background:var(--control);
}
.camera img { display:block; width:100%; height:100%; object-fit:cover; position:absolute; inset:0 }
.camera-empty { display:grid; justify-items:center; gap:5px; color:var(--quiet); font-size:12px }
.camera-empty ha-icon { --mdc-icon-size:24px }
.camera-zoom {
  display:flex; align-items:center; gap:4px; position:absolute; inset:auto 8px 8px auto;
  padding:5px 7px; border-radius:7px; background:#14191de8; color:#f7fafc; font-size:11px;
}
.camera-zoom ha-icon { --mdc-icon-size:13px }
.camera:disabled .camera-zoom { display:none }
.progress { display:grid; gap:8px; min-width:0 }
.progress-values { display:flex; align-items:flex-end; justify-content:space-between; flex-wrap:wrap; gap:6px 12px }
.progress-values > button { display:grid; gap:3px }
.label,.timings,.humidity,.slot { color:var(--quiet); font-size:12px }
.percent { font-size:42px; line-height:1; letter-spacing:-.03em; font-weight:670 }
.percent small { font-size:18px; font-weight:560; color:var(--quiet); letter-spacing:normal }
.remaining { margin-inline-start:auto; text-align:end; padding-bottom:2px }
.remaining strong { font-size:21px; line-height:1.15; font-weight:635 }
.progress progress { display:block; appearance:none; width:100%; height:6px; border:0; border-radius:99px; overflow:hidden; background:var(--line) }
.progress progress::-webkit-progress-bar { background:var(--line) }
.progress progress::-webkit-progress-value { background:var(--tone); border-radius:99px }
.progress progress::-moz-progress-bar { background:var(--tone); border-radius:99px }
.timings { display:flex; flex-wrap:wrap; justify-content:flex-end; gap:3px 9px }
.stage { order:-1; color:var(--tone); margin-inline-end:auto; font-size:11px; font-weight:700; overflow-wrap:anywhere }
.print-result {
  display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr);
  padding-block:9px; border-radius:12px; background:var(--control);
}
.print-result > button { display:grid; align-content:space-between; gap:2px; min-width:0; padding-inline:8px; border-radius:0 }
.print-result > button:not([hidden]) ~ button:not([hidden]) { border-inline-start:1px solid var(--line) }
.result-value { font-size:19px; font-weight:640; overflow-wrap:anywhere }
.measures { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:0 12px; padding-block:4px; border-block:1px solid var(--line) }
.measures > div { display:grid; gap:1px; min-width:0; padding-block:6px }
.measures > div:nth-child(even) { padding-inline-start:8px }
.measures dd { font-size:23px; font-weight:640; overflow-wrap:anywhere }
.measures small { color:var(--quiet); font-size:13px; font-weight:540 }
.measures :is(.measured,.target,.total) { white-space:nowrap }
.measures :is(.target,.total) { margin-inline-start:3px }
.ams { display:grid; gap:8px }
.ams-header { display:flex; justify-content:space-between; align-items:center; gap:8px }
.ams-header h3 { font-size:14px; font-weight:640 }
.spools { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:7px; padding:0; list-style:none }
.spool { display:grid; min-height:39px; min-width:0; border:1px solid var(--line); border-radius:10px; font-size:12px }
.spool-info { display:grid; align-content:start; gap:4px; padding:6px 7px; border-radius:inherit }
.spool-heading { display:grid; grid-template-columns:auto auto minmax(0,1fr); align-items:baseline; gap:5px }
.slot { font-size:11px }
.spool[data-active] { border-color:var(--tone) }
.material { overflow-wrap:anywhere; min-width:0 }
.spool-amounts { display:flex; align-items:baseline; flex-wrap:wrap; justify-content:space-between; gap:1px 5px }
.spool-percent { font-size:14px; font-weight:650 }
.spool-weight { margin-inline-start:auto; color:var(--quiet); font-size:11px; white-space:nowrap }
.swatch { width:10px; height:10px; border-radius:50%; align-self:center; background:var(--spool,var(--line)); border:1px solid var(--line) }
.spool:not([data-kind=spool]) .swatch { background:transparent; color:var(--quiet); border:1px dashed currentColor }
.spool:not([data-kind=spool]) .material { color:var(--quiet) }
.controls { display:flex; flex-wrap:wrap; gap:7px }
.printer .command {
  display:inline-flex; flex:1 1 74px; align-items:center; justify-content:center; gap:4px;
  min-height:46px; padding:5px; border-radius:11px; background:var(--control); font-size:12px; font-weight:630;
}
.command ha-icon { --mdc-icon-size:15px }
.printer .pause { background:var(--accent-surface); color:var(--tone) }
.printer .stop { color:var(--destructive) }
.printer .light[aria-pressed=true] { background:color-mix(in srgb,var(--warning) 22%,var(--surface)) }
.light[aria-pressed=true] ha-icon { color:color-mix(in srgb,var(--warning) 46%,var(--ink)) }
@container (max-width:275px) {
  .printer-header { gap:6px }
  .device-icon { flex-basis:34px; height:34px; --mdc-icon-size:18px }
  .status { padding-inline:6px }
  .percent { font-size:34px }
  .remaining strong { font-size:18px }
  .spool-info { padding-inline:5px }
}
`;var bi=new WeakMap,Ua=new WeakMap,dl=new Set(["pause","resume","stop"]),Ja=Object.freeze({}),Qa=new Set(["unknown","unavailable","offline"]),Ga={running:["Impression","Printing"],pause:["En pause","Paused"],prepare:["Préparation","Preparing"],slicing:["Tranchage","Slicing"],init:["Initialisation","Starting"],idle:["Au repos","Idle"],finish:["Terminée","Complete"],failed:["Échec","Failed"],canceled:["Arrêtée","Stopped"],offline:["Hors ligne","Offline"],unavailable:["Indisponible","Unavailable"],unknown:["Inconnu","Unknown"]},Ya={printing:"running",paused:"pause",preparing:"prepare",completed:"finish",finished:"finish",cancelled:"canceled",stopped:"canceled",error:"failed"},ul=[["nozzle_entity","Buse","Nozzle","nozzle_target_entity"],["bed_entity","Plateau","Bed","bed_target_entity"],["chamber_entity","Enceinte","Chamber","chamber_target_entity"],["layer_entity","Couche","Layer"]],pl=[["finish","Fin","Finished"],["duration","Durée","Duration"],["weight","Filament prévu","Planned filament"]],xi=new Set(["running","prepare","slicing","init","pause"]),Xa=/^(?:unknown|unavailable|empty|none|\?)$/i,ml={s:1/60,min:1,h:60,d:1440},gn={action:"more-info"},hl={tap_action:gn},fl={action:"toggle"},_t=t=>!!t&&!Qa.has(t.state),Rt=t=>!!t&&t!=="none"&&t.action!=="none";function Pe(t,e=""){return f("button",("entity-info "+e).trim(),t)}function Bt(t,e){let n=t?.[e];if(n?.platform!=="bambu_lab"||!n.device_id)return Ja;let i=Ua.get(t);if(!i){i=new Map;for(let[a,r]of Object.entries(t)){let{device_id:o,platform:s,translation_key:l}=r;if(!o||s!=="bambu_lab")continue;let c=a.startsWith("button.")&&dl.has(l),d=a.startsWith("image.")&&l==="cover_image";!c&&!d||(i.has(o)||i.set(o,{}),i.get(o)[l]??=a)}Ua.set(t,i)}return i.get(n.device_id)??Ja}function yi(t,e){let n=q(t?.state),i=ml[t?.attributes?.unit_of_measurement??"min"];return n===null||n<0||!Number.isFinite(i)?null:er(Math.round(n*i),e)}function er(t,e){let n=Math.floor(t/60),i=new Intl.NumberFormat(e),a=t%60;return[n&&i.format(n)+" h",(a||!n)&&i.format(a)+" min"].filter(Boolean).join(" ")}function tr(t,e,n){let i=t?.state;if(/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(i))return i;let a=Date.parse(i);if(!Number.isFinite(a))return null;let r=e.locale?.time_zone==="local"?void 0:e.config?.time_zone,o=e.locale?.time_format,s=o==="12"?!0:o==="24"?!1:void 0;return new Intl.DateTimeFormat(n,{hour:s===!1?"2-digit":"numeric",minute:"2-digit",timeZone:r,hour12:s}).format(a)}function Za(t){let e=t?.state;return/^\d{4}-\d{2}-\d{2}[T ]/.test(e)?Date.parse(e):NaN}function gl(t){let e=t?.attributes;if(!_t(t))return{kind:"unavailable"};if(e?.empty===!0||t.state.toLowerCase()==="empty")return{kind:"empty"};let n=e?.color,i=/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(n)&&!(n.length===9&&n.endsWith("00"))?n.slice(0,7):null,a=[e?.name,t.state,e?.type].find(m=>typeof m=="string"&&m.trim()&&!Xa.test(m.trim()))?.trim()??"?",r=typeof e?.color_name=="string"?e.color_name.trim():"",o=e?.unknown===!0?"?":r&&!Xa.test(r)&&!a.toLowerCase().includes(r.toLowerCase())?a+" · "+r:a,s=q(e?.remain),l=e?.remain_enabled!==!1&&s!==null&&s>=0&&s<=100?s:null,c=q(e?.remaining_weight_g),d=q(e?.tray_weight),h=c!==null&&c>=0?c:l!==null&&d>0?d*(l/100):null;return{kind:"spool",material:o,color:i,active:e?.active===!0,percent:l,weight:h}}function bl(t){let e=f("span","device-icon",t),n=K("mdi:printer-3d");e.append(n);let i=Pe(e,"model-preview"),a=f("img","",i);a.alt="",a.decoding="async",a.referrerPolicy="no-referrer";let r;function o(s){i.hidden=!s,n.hidden=s}return o(!1),a.addEventListener("load",()=>o(!!r)),a.addEventListener("error",()=>o(!1)),{icon:n,update(s,l,c,d){let h=_t(s)?lt(s.attributes?.entity_picture):null,m=h?new URL(h):null;m?.origin===location.origin&&m.pathname.startsWith("/api/image_proxy/")&&m.searchParams.set("state",s.state);let p=m?.href;r!==p&&(r=p,o(!1),r?a.src=r:a.removeAttribute("src"));let x=c?"Agrandir l’image du modèle":"Enlarge model image";i.title!==x&&(i.title=x,i.setAttribute("aria-label",x)),d(i,l)}}}function xl(t,e,n){let i=f("button","camera",e),a=f("img","",i);a.alt="",a.decoding="async",a.referrerPolicy="no-referrer";let r=f("span","camera-empty",i);r.append(K("mdi:video-off-outline"));let o=f("span","",r),s=f("span","camera-zoom",i);s.append(K("mdi:arrow-expand"));let l=f("span","",s),c,d,h,m,p=!1,x=!1;function b(){T(o,!c||p?m?"Caméra indisponible":"Camera unavailable":m?"Chargement de la caméra…":"Loading camera…")}function g(){if(!c||!x||document.visibilityState==="hidden")return;let A=new URL(c);A.pathname.startsWith("/api/camera_proxy/")&&A.origin===location.origin&&A.searchParams.set("_",Date.now()),a.src=A.href}function v(){clearInterval(d),d=void 0}function k(){v(),g(),x&&c&&n.startsWith("camera.")&&(d=setInterval(g,1e4))}return a.addEventListener("load",()=>{a.hidden=!1,r.hidden=!0}),a.addEventListener("error",()=>{p=!0,a.hidden=!0,r.hidden=!1,b()}),a.hidden=!0,{connect(){h||x||(globalThis.IntersectionObserver?(h=new IntersectionObserver(([A])=>{!h||x===A.isIntersecting||(x=A.isIntersecting,k())}),h.observe(i)):(x=!0,k()))},disconnect(){h?.disconnect(),h=void 0,x=!1,v()},update(A,M){m=M;let C=A.states?.[n],S=_t(C)?lt(C.attributes?.entity_picture):null;c!==S&&(c=S,p=!1,c||(a.removeAttribute("src"),a.hidden=!0,r.hidden=!1),k()),i.disabled=!C;let z=m?"Agrandir la caméra":"Enlarge camera";i.setAttribute("aria-label",z),T(l,m?"Agrandir":"Enlarge"),b(),Z(i,A,t,n,{tap_action:gn})}}}function yl(t,e){let n=f("section","ams",t),i=f("header","ams-header",n);T(f("h3","",i),"AMS");let a=Pe(i,"humidity"),r=f("ul","spools",n),o=e.map((s,l)=>{let c=f("li","spool",r),d=Pe(c,"spool-info"),h=f("span","spool-heading",d);T(f("span","slot",h),`A${l+1}`);let m=f("span","swatch",h);m.setAttribute("aria-hidden","true");let p=f("strong","material",h),x=f("span","spool-amounts",d),b=f("strong","spool-percent",x),g=f("span","spool-weight",x);return{id:s,row:c,button:d,swatch:m,material:p,amounts:x,percent:b,weight:g}});return{humidity:a,rows:o}}function vl(t,e){let n=f("style");n.textContent=Ka;let i=f("ha-card","printer");t.replaceChildren(n,i);let a=f("header","printer-header",i),r=bl(a),o=f("div","device",a),s=f("h2","",o),l=Pe(o,"job"),c=Pe(a,"status");c.setAttribute("aria-live","polite");let d=e.camera_entity?xl(t.host,i,e.camera_entity):null,h=f("section","progress",i),m=f("div","progress-values",h),p=Pe(m,"completion"),x=f("span","label",p),b=f("strong","percent",p),g=f("span","",b);T(f("small","",b)," %");let v=Pe(m,"remaining"),k=f("span","label",v),A=f("strong","",v),M=Pe(h,"progress-bar");M.tabIndex=-1;let C=f("progress","",M);C.max=100;let S=f("div","timings",h),z=Pe(S,"eta"),u=Pe(S,"elapsed"),L=Pe(S,"stage"),y=f("div","print-result",i),P=pl.map(([F,R,D])=>{let G=Pe(y);return{key:F,fr:R,en:D,row:G,label:f("span","label",G),value:f("strong","result-value",G)}}),w=f("dl","measures",i),E=ul.filter(([F])=>e[F]||F==="layer_entity"&&e.total_layers_entity).map(([F,R,D,G])=>{let oe=f("div","",w),Y=Pe(f("dt","",oe),"label");Y.tabIndex=-1;let U=f("dd","",oe),se=e[F],te=se?Pe(U,"measured"):f("span","measured",U),I=f("span","",te),W=f("small","",te),V=F==="layer_entity",ne=V?e.total_layers_entity:e[G],ee=ne?Pe(U,V?"total":"target"):null,le=ee?f("small","",ee):null;return{id:se,fr:R,en:D,label:Y,measured:te,main:I,unit:W,target:ee,targetValue:le,targetId:ne,layer:V}});w.hidden=!E.length;let N=e.ams_humidity_entity||e.ams_tray_entities?.length?yl(i,e.ams_tray_entities??[]):null,j=f("footer","controls",i),$=[["pause","mdi:pause","Pause","Pause"],["stop","mdi:stop","Arrêter","Stop"],["light","mdi:lightbulb-outline","Lumière","Light"]].map(([F,R,D,G])=>{let oe=f("button",`command ${F}`,j),Y=K(R);return oe.append(Y),{key:F,button:oe,icon:Y,label:f("span","",oe),fr:D,en:G}}),ae=vt(i,e.sections??[],gn);return{config:e,card:i,modelPreview:r,name:s,job:l,status:c,camera:d,sections:ae,progress:h,values:m,completion:p,progressLabel:x,percentage:g,remaining:v,remainingLabel:k,time:A,bar:C,barButton:M,timings:S,eta:z,elapsed:u,stage:L,result:y,resultRows:P,rows:E,ams:N,controls:j,actions:$}}function wl(t,e,n,i,a,r,o){if(r!=="finish"){t.result.hidden=!0;return}let s=n.states?.[e.end_time_entity],l=Za(s),c=Za(n.states?.[e.start_time_entity]),d=l<=Date.now(),h=Number.isFinite(l)&&!d?null:tr(s,n,i),m=d&&l>=c?Math.round((l-c)/6e4):null,p=yi(n.states?.[e.elapsed_time_entity],i),x=Ee(n,e.filament_weight_entity,void 0,1),b={finish:[h,e.end_time_entity],duration:[p??(m===null?null:"≈ "+er(m,i)),p===null?e.start_time_entity:e.elapsed_time_entity],weight:[x.numeric?x.text:null,e.filament_weight_entity]};for(let{key:g,fr:v,en:k,row:A,label:M,value:C}of t.resultRows){let[S,z]=b[g];A.hidden=S===null,T(M,a?v:k),T(C,S),o(A,z)}t.result.hidden=t.resultRows.every(({row:g})=>g.hidden)}function _l(t,e,n,i,a,r,o){let s=!e.entity||r!=="idle"&&!Qa.has(r),l=v=>n.states?.[e[v]],c=q(l("progress_entity")?.state),d=c===null?null:Math.max(0,Math.min(100,c)),h=yi(l("remaining_time_entity"),i),m=tr(l("end_time_entity"),n,i),p=yi(l("elapsed_time_entity"),i),x=!e.entity||xi.has(r),b=l("stage_entity");t.progress.hidden=!s||!t.result.hidden,t.completion.hidden=!e.progress_entity||d===null,t.remaining.hidden=!e.remaining_time_entity||h===null||!x,t.barButton.hidden=t.completion.hidden,t.eta.hidden=!m||!x||r==="pause",t.elapsed.hidden=p===null,t.stage.hidden=!x||!_t(b),t.values.hidden=t.completion.hidden&&t.remaining.hidden,t.timings.hidden=t.eta.hidden&&t.elapsed.hidden&&t.stage.hidden,t.progress.hidden||=t.values.hidden&&t.timings.hidden;let g=a?"Progression":"Progress";T(t.progressLabel,g),T(t.remainingLabel,a?"Temps restant":"Time remaining"),T(t.percentage,d===null?"":we(n,0).format(d)),t.bar.setAttribute("aria-label",g),t.barButton.setAttribute("aria-label",g),t.bar.value=d??0,T(t.time,h),T(t.eta,(a?"Fin estimée à ":"Estimated finish at ")+(m??"")),T(t.elapsed,(a?"Écoulé ":"Elapsed ")+(p??"")),T(t.stage,t.stage.hidden?"":Me(n,e.stage_entity)),o(t.completion,e.progress_entity),o(t.barButton,e.progress_entity),o(t.remaining,e.remaining_time_entity),o(t.eta,e.end_time_entity),o(t.elapsed,e.elapsed_time_entity),o(t.stage,e.stage_entity)}function kl(t,e,n,i,a,r){let o=n.states?.[e.light_entity],s=r==="pause",l=Bt(n.entities,e.entity),c=p=>e[`${p}_action`]??(l[p]?{action:"perform-action",perform_action:"button.press",target:{entity_id:l[p]}}:void 0),d=c("pause"),h=c("resume"),m=c("stop");typeof m=="string"&&(m={action:m}),Rt(m)&&m.confirmation==null&&(m={...m,confirmation:{text:a?"Arrêter cette impression ?":"Stop this print?"}});for(let{key:p,button:x,icon:b,label:g,fr:v,en:k}of t.actions){let A=p==="pause",M=p==="light",C=A&&s?"resume":p,S=A?s?h:d:M?fl:m;x.hidden=A?!Rt(d)&&!Rt(h):M?!e.light_entity:!Rt(m);let z=r==="running"||s||!A&&r==="prepare",u=e[`${C}_action`]==null&&l[C],L=u?n.states?.[u]?.state:void 0;if(x.disabled=M?!_t(o):!Rt(S)||!z||!!u&&(!L||L==="unavailable"),M){let y=o?.state==="on";x.setAttribute("aria-pressed",String(y)),b.icon=y?"mdi:lightbulb-on":"mdi:lightbulb-outline"}A&&(b.icon=s?"mdi:play":"mdi:pause"),T(g,A&&s?a?"Reprendre":"Resume":a?v:k),Z(x,n,i,M?e.light_entity:e.entity,M?{tap_action:S,hold_action:gn}:{tap_action:S})}t.controls.hidden=t.actions.every(({button:p})=>p.hidden)}function nr(t,e,n,i){let a=bi.get(t);(!a||a.config!==i)&&(a?.camera?.disconnect(),a=vl(t,i),bi.set(t,a));let r=n.locale?.language||n.language||"en",o=(n.language||r).startsWith("fr"),s=(p,x)=>{x&&Z(p,n,t.host,x,hl)},l=n.states?.[e.entity]?.state?.toLowerCase()??"unavailable",c=Object.hasOwn(Ya,l)?Ya[l]:l,d=n.states?.[e.job_entity];T(a.name,e.name||(o?"Imprimante 3D":"3D printer"));let h=Bt(n.entities,e.entity).cover_image;a.modelPreview.icon.icon=e.icon||"mdi:printer-3d",a.modelPreview.update(c==="idle"?void 0:n.states?.[h],h,o,s),a.job.hidden=!_t(d)||c==="idle",T(a.job,d?.state),a.card.dataset.status=c,a.status.hidden=!e.entity;let m=Object.hasOwn(Ga,c)&&Ga[c][o?0:1];T(a.status,m||Me(n,e.entity)),s(a.status,e.entity),s(a.job,e.job_entity),a.camera?.connect(),a.camera?.update(n,o),wl(a,e,n,r,o,c,s),_l(a,e,n,r,o,c,s);for(let p of a.rows){let x=o?p.fr:p.en;T(p.label,x);let b=Ee(n,p.id,void 0,p.layer?0:1),g=b.numeric?b.value:"—",v=!p.layer&&b.unit?" "+b.unit:"";if(T(p.main,g),T(p.unit,v),p.id&&p.measured.setAttribute("aria-label",x+" "+g+v),s(p.label,p.id??p.targetId),s(p.measured,p.id),p.target){let k=Ee(n,p.targetId,void 0,p.layer?0:1);if(p.target.hidden=!p.layer&&(!xi.has(c)||!k.numeric),!p.target.hidden){let A=p.layer?k.value:k.text,M=p.layer?o?"Nombre total de couches":"Total layers":x+" · "+(o?"Cible":"Target");T(p.targetValue," / "+A),p.target.setAttribute("aria-label",M+" "+A),p.layer||(p.target.title=(o?"Cible ":"Target ")+A),s(p.target,p.targetId)}}}if(a.ams){let p=Ee(n,e.ams_humidity_entity,void 0,0);a.ams.humidity.hidden=!e.ams_humidity_entity||!p.numeric,T(a.ams.humidity,(o?"Humidité ":"Humidity ")+p.text),s(a.ams.humidity,e.ams_humidity_entity);let x=we(n,0);for(let b of a.ams.rows){let g=gl(n.states?.[b.id]),v=g.active&&xi.has(c);b.row.dataset.kind=g.kind,b.row.toggleAttribute("data-active",!!v),b.swatch.style.setProperty("--spool",g.color??""),T(b.material,g.kind==="empty"?o?"Vide":"Empty":g.material||"—"),b.percent.hidden=g.percent==null,b.weight.hidden=g.weight==null,b.amounts.hidden=b.percent.hidden&&b.weight.hidden,b.percent.hidden||T(b.percent,x.format(g.percent)+" %"),b.weight.hidden||T(b.weight,"≈ "+x.format(g.weight)+" g"),s(b.button,b.id)}}kl(a,e,n,t.host,o,c),wt(a.sections,e,n,t.host)}function ir(t){bi.get(t)?.camera?.disconnect()}var Al=un+yt+`
:host { container-type:inline-size }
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
.heading:has(.name[hidden]) .subtitle { display:block }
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
  display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); grid-template-rows:auto auto;
  margin:2px 0 0; padding:7px 4px; gap:3px 4px; text-align:center;
  border-radius:var(--signature-icon-border-radius,11px);
  background:color-mix(in srgb,var(--ink) 5%,var(--surface));
}
.measurements > div { position:relative; display:grid; grid-row:span 2; grid-template-rows:subgrid; min-width:0 }
.measurement-name,.measurement-value { margin:0; line-height:1.2 }
.measurement-name { align-self:end }
.measurement-value {
  font-size:var(--signature-value-unit-font-size,16px);
  font-weight:var(--signature-font-weight-semibold,600); overflow-wrap:anywhere;
}
.measurement-value .unit { font-size:var(--signature-caption-font-size,12px) }
@container (min-width:270px) {
  .side-sections {
    grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);
    align-items:center;
  }
  .side-sections > .heading,.side-sections > .measurements { grid-column:1 / -1 }
  .side-sections > .reading-sections { grid-column:2; grid-row:2 }
  .side-sections .reading-section:first-child { border-top:0 }
  .side-sections .section-reading { flex-wrap:wrap }
}
`,ar=new WeakMap,vi=t=>t&&(t.action??t)!=="none";function rr(t,e){if(vi(e))return f("button","measure-action",t)}function or(t,e,n,i,a,r,o){t&&(t.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),Z(t,e,n,i,{tap_action:a}))}function Sl(t,e){let n=f("style");n.textContent=Al;let i=f("ha-card");i.classList.toggle("side-sections",e.sections_position==="side"&&!!e.sections?.length),t.replaceChildren(n,i);let a=f("div","heading",i),r=[e.tap_action,e.hold_action,e.double_tap_action].some(vi),o=f(r?"button":"div","identity",a),s=f("span","icon",o),l=K("mdi:gauge");s.append(l);let c=f("span",null,o),d=f("span","name",c),h=f("span","subtitle",c),m=f(vi(e.badge?.tap_action)?"button":"span","badge",a),p=f("div","gauge-area",i),x=f("div","gauge",p),b=rr(p,e.value_tap_action),g=f("div","face",x),{paintDial:v}=dn(g),k=f("div","reading",g),A=f("span","label",k),M=f("div","number",k),C=f("span",null,M),S=f("span","unit",M),z=f("div","bounds",x),u=f("span",null,z),L=f("span",null,z),y=f("dl","measurements",i),P=(e.information??[]).map(E=>{let N=f("div",null,y),j=f("dt","measurement-name",N),$=f("dd","measurement-value",N);return{description:j,value:f("span",null,$),unit:f("span","unit",$),action:rr(N,E.tap_action)}});y.hidden=!P.length;let w=vt(i,e.sections??[]);return{config:e,card:i,heading:a,identity:o,icon:s,glyph:l,name:d,subtitle:h,badge:m,gauge:x,paintDial:v,label:A,value:C,unit:S,lower:u,upper:L,gaugeAction:b,measurements:P,sections:w}}function sr(t,e,n,i){let a=Ee(e,n.entity,n.attribute,i,n.fixed_precision);T(t.value,a.numeric?a.value:"—");let r=a.numeric?n.unit??a.unit:"";return T(t.unit,r),r}function lr(t,e,n,i){let a=ar.get(t);(!a||a.config!==i)&&(a=Sl(t,i),ar.set(t,a));let r=n.states[e.entity],o=r?.attributes.friendly_name??e.entity,s=(n.language||n.locale?.language||"").startsWith("fr"),l=e.name||o||(s?"Jauge":"Gauge"),c=e.label||o||l;a.card.style.setProperty("--tone",J(e.color)),a.glyph.icon=e.icon||r?.attributes.icon||"mdi:gauge",T(a.name,l),a.name.hidden=e.show_name===!1,T(a.subtitle,e.subtitle),a.subtitle.hidden=!e.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let d=ue(n,e);d&&a.icon.append(d),a.icon.hidden=e.show_name===!1&&!d,a.identity.hidden=a.name.hidden&&a.subtitle.hidden&&a.icon.hidden,a.identity.localName==="button"&&Z(a.identity,n,t.host,e.entity,e);let h=e.badge,m=h?.name||(h?.entity?Me(n,h.entity):"");T(a.badge,m),a.badge.hidden=!m,a.heading.hidden=a.identity.hidden&&a.badge.hidden,a.badge.style.setProperty("--badge-tone",J(h?.color,"var(--quiet)")),a.badge.localName==="button"&&Z(a.badge,n,t.host,h.entity??e.entity,h);let{min:p=0,max:x=100,precision:b=1}=e,g=e.attribute?r?.attributes[e.attribute]:r?.state,v=q(g),k=v===null?null:Math.max(0,Math.min(1,(v-p)/(x-p)));a.paintDial(k||null),T(a.label,c);let A=sr(a,n,e,b),M=[a.value.textContent,A].filter(Boolean).join(" ");or(a.gaugeAction,n,t.host,e.entity,e.value_tap_action,c,M);let C=e.unit??(e.attribute?"":r?.attributes.unit_of_measurement??""),S=we(n,6),z=u=>[S.format(u),C].filter(Boolean).join(" ");if(T(a.lower,z(p)),T(a.upper,z(x)),v===null)for(let u of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(u);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",p),a.gauge.setAttribute("aria-valuemax",x),a.gauge.setAttribute("aria-valuenow",Math.max(p,Math.min(x,v))),a.gauge.setAttribute("aria-valuetext",M);a.measurements.forEach((u,L)=>{let y=e.information[L],P=y.name||n.states[y.entity]?.attributes.friendly_name||y.entity;T(u.description,P);let w=sr(u,n,y,y.precision??b),E=[u.value.textContent,w].filter(Boolean).join(" ");or(u.action,n,t.host,y.entity,y.tap_action,P,E)}),wt(a.sections,e,n,t.host)}var Cl=yt+`
.details-heading { display:flex; align-items:center; gap:8px; min-width:0 }
.headingless-details { padding-block:7px }
.headingless-details .reading-section:first-child { border-top:0 }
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
`,cr=new WeakMap,dr="mdi:format-list-bulleted";function zl(t,e){let n=f("style");n.textContent=Cl;let i=f("ha-card");t.replaceChildren(n,i);let a=f("header","details-heading",i);a.hidden=e.show_name===!1,i.classList.toggle("headingless-details",a.hidden);let r=f("span","details-icon",a),o=K(dr);r.append(o);let s=f("h2","details-name",a),l=vt(i,e.sections??[]);return{config:e,card:i,icon:r,glyph:o,name:s,sections:l}}function ur(t,e,n,i){let a=cr.get(t);(!a||a.config!==i)&&(a=zl(t,i),cr.set(t,a));let r=(n.language||n.locale?.language||"").startsWith("fr");T(a.name,e.name||(r?"Détails":"Details")),a.glyph.icon=e.icon||dr,a.card.style.setProperty("--tone",J(e.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let o=ue(n,e);o&&a.icon.append(o),wt(a.sections,e,n,t.host)}var El=`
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
`,pr=new WeakMap;function Le(t,e){let n=document.createElement(t);return n.className=e,t==="button"&&(n.type="button"),n}function Ml(t){let e=pr.get(t);if(e?.card.parentNode===t)return e;let n=document.createElement("style");n.textContent=El;let i=Le("ha-card","square"),a=Le("button","surface"),r=Le("div","body"),o=Le("span","main-icon"),s=Le("div","title"),l=Le("button","value"),c=Le("span","number"),d=Le("span","unit");l.append(c,d);let h=Le("button","secondary"),m=Le("span","art");m.setAttribute("aria-hidden","true");let p=Le("div","footer"),x=Le("div","buttons"),b=Le("span","alert");p.append(h,x),r.append(o,s,l,m,p),i.append(a,r,b),t.replaceChildren(n,i);let g={card:i,body:r,surface:a,icon:o,title:s,value:l,number:c,unit:d,secondary:h,art:m,buttons:x,alert:b,subViews:new Map};return pr.set(t,g),g}function bn(t,e){let n=e==null?"":String(e);t.textContent!==n&&(t.textContent=n)}function Ll(t,e,n){if(t._signatureText===e&&t._signatureBold===n)return;t._signatureText=e,t._signatureBold=n;let a=(n?String(e).split(/(\*\*[^*\n]+\*\*)/g):[String(e)]).map((r,o)=>{if(o%2===0)return document.createTextNode(r);let s=document.createElement("strong");return s.textContent=r.slice(2,-2),s});t.replaceChildren(...a)}function wi(t,e,n,i){let a=JSON.stringify([n,i.icon,i.image,i.illustration,e.themes?.darkMode,e.states?.[n]?.attributes?.entity_picture,e.states?.[n]?.attributes?.icon,!!e.states?.[n]]);t._signatureArt!==a&&(t.replaceChildren(We(e,n,i)),t._signatureArt=a);let r=t.firstElementChild;return r?.localName==="ha-state-icon"&&(r.hass=e,r.stateObj=e.states?.[n]),r}function Nl(t){return(t.sub_buttons??[]).flatMap((e,n)=>e?[{...e,entity:e.entity||t.entity,index:n}]:[])}function Tl(t,e){if(t.auto_height||t.controls==="measure"||e.length!==1)return!1;let[n]=e,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function Pl(t){return t.type==="switch"&&!t.tap_action?{...t,tap_action:{action:"toggle"}}:t}function jl(t,e,n,i){let{buttons:a,card:r,subViews:o}=t,s=Nl(n),l=s.filter(p=>Ie(i,p.visibility,p.entity)),c=new Set(l.map(p=>p.index));for(let[p,x]of o)c.has(p)||(x.element.remove(),o.delete(p));let d=null;for(let p of l){let x=o.get(p.index);if(!x){let L=Le("button","sub"),y=Le("span","sub-icon"),P=Le("span","sub-label"),w=Le("span","sub-alert");L.append(y,P,w),x={element:L,icon:y,label:P,badge:w},o.set(p.index,x)}let{element:b,icon:g,label:v,badge:k}=x;b.dataset.position=String(p.index+1),b.dataset.pinIndex=String(p.index+1),(b.previousElementSibling!==d||b.parentNode!==a)&&a.insertBefore(b,d?d.nextElementSibling:a.firstElementChild),d=b;let A=i.states?.[p.entity],M=p.type==="switch",C=p.name??A?.attributes?.friendly_name??p.entity??"",S=[];(p.show_name===!0||p.name&&p.show_name!==!1)&&S.push(C),(p.show_state||p.attribute)&&S.push(Qe(i,p.entity,p));let z=S.join(" · ");bn(v,z),v.hidden=!z||M,b.setAttribute("aria-label",[C,...S.filter(L=>L!==C)].filter(Boolean).join(" · ")),b.title=b.getAttribute("aria-label"),b.classList.toggle("switch",M),M?(b.setAttribute("role","switch"),b.setAttribute("aria-checked",["on","locked","open"].includes(A?.state)?"true":"false")):(b.removeAttribute("role"),b.removeAttribute("aria-checked")),g.hidden=p.show_icon===!1||M,g.hidden||wi(g,i,p.entity,{icon:p.icon}),Re(b,{...p,color:p.color??n.color},i,p.entity);let u=ue(i,n,p.entity?[p.entity]:[]);k.replaceChildren(...u?[u]:[]),Z(b,i,e.host,p.entity,Pl(p))}a.toggleAttribute("hidden",l.length===0);let h=n.controls==="measure",m=Tl(n,s);a.classList.toggle("measure",h),a.classList.toggle("corner",m),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",m&&l.length>0)}var mr={tap_action:{action:"more-info"}};function hr(t,e,n){let i=Ml(t),{card:a,surface:r,icon:o,title:s,value:l,number:c,unit:d,secondary:h,art:m,alert:p}=i,x=e.entity,b=n.states?.[x],g=e.name??b?.attributes?.friendly_name??x??"",v=Ve(n,e.secondary,x),k=v.text.trim()!=="",A=e.state==null?Ee(n,x,e.attribute,e.precision):{value:String(e.state),unit:"",text:String(e.state)},M=A.unit,C=e.illustration||e.image,S=!1;if(C){let E=wi(m,n,x,e);S=!!E&&(E.localName==="img"||!!E.querySelector("img"))}m.toggleAttribute("hidden",!S),o.toggleAttribute("hidden",e.show_icon===!1||e.show_icon!==!0&&!!C),o.hidden||(wi(o,n,x,{icon:e.icon}),Re(o,e,n,x)),a.classList.toggle("no-icon",o.hidden),a.classList.toggle("illustrated",S),a.classList.toggle("art-centered",S&&e.art_align==="center"),a.classList.toggle("card-action-only",e.card_only_action===!0);let z=q(e.progress_max);a.toggleAttribute("data-progress",z>0),z>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(q(b?.state)??0)*100/z))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",e.auto_height===!0),a.classList.toggle("no-hover",e.hover===!1),a.classList.toggle("multiline",e.multiline===!0),a.classList.toggle("tint",String(e.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",e.center_value_without_secondary===!0&&!k&&!e.auto_height&&!S&&e.controls!=="measure"),a.style.setProperty("--dp-accent",J(e.color));let u=J(e.border_color,"");a.style.boxShadow=u?"inset 0 0 0 2px "+u:"",bn(s,g),s.toggleAttribute("hidden",e.show_name===!1),s.title!==g&&(s.title=g),bn(c,A.value),bn(d,M),l.toggleAttribute("hidden",e.show_state===!1||A.value==="");let L=[A.value,M].filter(Boolean).join(" ");l.title!==L&&(l.title=L);let y=[g,L].filter(Boolean).join(" · ");l.ariaLabel!==y&&(l.ariaLabel=y),l.disabled=e.card_only_action===!0,Z(l,n,t.host,x,mr),h.toggleAttribute("hidden",!k),Ll(h,v.text,e.secondary_bold===!0),h.title!==v.text&&(h.title=v.text),h.toggleAttribute("disabled",!v.entity||e.card_only_action===!0),h.style.pointerEvents=v.entity?"":"none",v.entity&&Z(h,n,t.host,v.entity,mr),r.ariaLabel!==g&&(r.ariaLabel=g),Z(r,n,t.host,x,e),jl(i,t,e,n);let P=fe(e),w=ue(n,e,P);p.classList.toggle("on-icon",!o.hidden),p.replaceChildren(...w?[w]:[]),Se(a,n,e,P)}var xn=new WeakMap,Oe={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},yn=new Set(["off","standby"]),xr=new Set(["switch","light","input_boolean","fan","remote"]),fr={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},Fl=`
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
`;function vn(t){return!!t&&!["unknown","unavailable"].includes(t.state)}function tt(t,e){return(Number(t?.attributes?.supported_features)&e)!==0}function Il(t,e){if(t.control&&t.control!=="auto")return t.control;let n=t.entity.split(".")[0];if(xr.has(n))return"power";if(n!=="media_player")return"none";let i=e?.attributes?.device_class;return i==="receiver"&&tt(e,Oe.volume)?"volume":["tv","projector"].includes(i)&&tt(e,Oe.turn_on|Oe.turn_off)?"power":tt(e,Oe.play|Oe.pause)?"play_pause":tt(e,Oe.volume)?"volume":tt(e,Oe.turn_on|Oe.turn_off)?"power":"none"}function yr(t,e,n){if(!vn(e))return;let i=t.entity.split(".")[0],a=yn.has(e.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(xr.has(i)||i==="media_player"&&tt(e,Oe[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&tt(e,Oe.volume))return"media_player.volume_set";if(n==="play_pause"){let r=jt(e.state);if(tt(e,r?Oe.pause:Oe.play))return r?"media_player.media_pause":"media_player.media_play"}}}function vr(t,e,n){return t.secondary!=null||!t.entity.startsWith("media_player.")||!vn(e)||yn.has(e.state)||!e.attributes.media_title||n==="volume"&&e.attributes.source?null:en(e)}function Rl(t,e,n,i,a=vr(e,n,i)){if(e.secondary===!1)return"";if(e.secondary!=null)return Ve(t,e.secondary,e.entity).text;if(!vn(n))return Me(t,e.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:e.entity.startsWith("media_player.")&&!yn.has(n.state)&&r.media_title?a?r.media_title+" · "+Ge(a.position):r.media_title:Me(t,e.entity)}function wr(t){let{hass:e,item:n,entity:i,mode:a}=t.current,r=vr(n,i,a);t.ticking=!!r?.ticking;let o=Rl(e,n,i,a,null),s=r?" · "+Ge(r.position):"";if(t.detail.classList.toggle("with-clock",!!r),t.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),d=" · "+Ge(c);t.clock.dataset.reserve!==d&&(t.clock.dataset.reserve=d)}T(t.detailLabel,o),T(t.clockValue,s);let l=[t.name.textContent,o+s].filter(Boolean).join(" · ");t.main.title!==l&&(t.main.title=l)}function _r(t){let e=!document.hidden&&Array.from(t.rows.values()).some(n=>n.ticking);e&&!t.clock?t.clock=setInterval(t.tick,1e3):!e&&t.clock&&(clearInterval(t.clock),t.clock=void 0)}var _i=t=>t==null||t==="none"||t.action==="none";function gr(t,e){let{current:n,host:i}=t,a=yr(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:e/100}),be(n.hass,i,n.item.entity,r,e==null?t.command:t.input)}function Bl(t){let e=f("article","activity"),n=f("button","main"),i=f("span","art"),a=f("span","copy"),r=f("span","name"),o=f("span","detail"),s=f("span","detail-label",o),l=f("span","detail-clock",o),c=f("span","clock-value",l);a.append(r,o),n.append(i,a);let d=f("button","command"),h=K("mdi:power");d.append(h);let m=f("label","volume"),p=f("input","level"),x=f("output","percentage");p.type="range",p.min=0,p.max=100,p.step=1,x.setAttribute("aria-hidden","true"),m.append(p,x),e.append(n,d,m);let b={el:e,host:t,main:n,art:i,name:r,detail:o,detailLabel:s,clock:l,clockValue:c,command:d,glyph:h,volume:m,input:p,output:x};d.addEventListener("click",()=>gr(b)),p.addEventListener("pointerdown",()=>{clearTimeout(b.reconcile),b.dragging=!0});for(let g of["pointerup","pointercancel","lostpointercapture","blur"])p.addEventListener(g,()=>{b.dragging=!1});return p.addEventListener("input",()=>{x.textContent=p.value+" %"}),p.addEventListener("change",()=>{gr(b,Number(p.value)),clearTimeout(b.reconcile),b.reconcile=setTimeout(()=>{!b.dragging&&b.el.isConnected&&b.serverLevel!=null&&(p.value=String(b.serverLevel),x.textContent=b.serverLevel+" %")},2e3)}),b}function Ol(t,e,n,i,a){let r=t.current?.hass,o=t.policyParent!==n||t.policyItem!==e;if(!o&&r&&r.connection===i.connection&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&t.ids.every(p=>r.states?.[p]===i.states?.[p])&&t.alertSensors.every(p=>r.states?.[p]===i.states?.[p]))return;let s=i.states?.[e.entity],l=Il(e,s);t.current={hass:i,item:e,entity:s,mode:l};let c=e.name??s?.attributes?.friendly_name??e.entity;t.el.classList.toggle("media",e.entity.startsWith("media_player.")),t.el.setAttribute("aria-label",c),t.name.textContent=c,wr(t),t.main.disabled=e.tap_action!=null&&_i(e.tap_action)&&_i(e.hold_action)&&_i(e.double_tap_action),Z(t.main,i,t.host,e.entity,e);let d=JSON.stringify([e.entity,e.illustration||e.image,e.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(t.artKey!==d){let p=We(i,e.entity,e);t.artwork?t.artwork.replaceWith(p):t.art.append(p),t.artwork=p,t.artKey=d}else t.artwork.localName==="ha-state-icon"&&(t.artwork.hass=i,t.artwork.stateObj=s);o&&(t.policyParent=n,t.policyItem=e,t.policy={alert_manager:Pt(n.alert_manager,e.alert_manager)},t.alertSensors=Xt(t.policy),t.ids=fe(e));let h=t.alertSensors.map(p=>i.states?.[p]);if(o||t.lang!==a||h.some((p,x)=>t.sources[x]!==p)){let p=ue(i,t.policy,t.ids);t.badge?.remove(),p&&t.art.append(p),t.badge=p,t.sources=h,t.lang=a,Se(t.el,i,t.policy,t.ids)}let m=yr(e,s,l);if(t.command.hidden=!["power","play_pause"].includes(l),t.volume.hidden=l!=="volume",!t.command.hidden){let p=jt(s?.state),x=vn(s)&&!yn.has(s.state);t.glyph.icon=l==="power"?"mdi:power":p?"mdi:pause":"mdi:play",t.command.dataset.mode=l,t.command.disabled=!m;let b=l==="power"?a[x?5:4]:a[p?7:6];t.command.title=b+" · "+c,t.command.setAttribute("aria-label",t.command.title),l==="power"?t.command.setAttribute("aria-pressed",String(x)):t.command.removeAttribute("aria-pressed")}if(l==="volume"){let p=s?.attributes?.volume_level,x=typeof p=="number"&&Number.isFinite(p),b=x?Math.round(Math.max(0,Math.min(1,p))*100):null;t.input.disabled=!m||!x,t.input.setAttribute("aria-label",a[8]+" · "+c);let g=b!==t.serverLevel;t.serverLevel=b,!t.dragging&&g&&(t.input.value=String(b??0),t.output.textContent=x?b+" %":"—")}}function ki(t){let{rail:e,prev:n,next:i}=t,a=e.scrollWidth>t.frame.clientWidth+1,r=Math.abs(e.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=e.scrollWidth-e.clientWidth-1}function br(t,e){let{rail:n}=t,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),o=e>0?r.find(s=>s>1):r.findLast(s=>s<-1);n.scrollBy({left:(o??e*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function ql(t){let e=document.createElement("style");e.textContent=Fl;let n=f("div","carousel"),i=f("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=f("button","step"),r=f("button","step"),o=f("div","empty");a.append(K("mdi:chevron-left")),r.append(K("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,o),t.replaceChildren(e,n);let s={root:t,frame:n,rail:i,prev:a,next:r,empty:o,rows:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),s.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",s.onTab,!0),a.addEventListener("click",()=>br(s,-1)),r.addEventListener("click",()=>br(s,1)),i.addEventListener("scroll",()=>ki(s),{passive:!0}),s.tick=()=>{if(!document.hidden)for(let l of s.rows.values())l.ticking&&wr(l);_r(s)},document.addEventListener("visibilitychange",s.tick),s.observer=new ResizeObserver(()=>{s.navigationFrame=requestAnimationFrame(()=>ki(s))}),s.observer.observe(i),xn.set(t,s),s}function kr(t){let e=xn.get(t);if(e){xn.delete(t),e.observer.disconnect(),cancelAnimationFrame(e.navigationFrame),document.removeEventListener("keydown",e.onTab,!0),document.removeEventListener("visibilitychange",e.tick),clearInterval(e.clock);for(let n of e.rows.values())clearTimeout(n.reconcile);st(e,!0)}}function Ar(t,e,n){let i=xn.get(t)??ql(t),a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=fr[a]??fr.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",e.name??r[0]);let o=new Map;for(let[c,d]of(e.items??[]).entries())typeof d?.entity=="string"&&Ie(n,d.visibility,d.entity)&&o.set(c,d);for(let[c,d]of i.rows)o.has(c)||(clearTimeout(d.reconcile),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let s=null;for(let[c,d]of o){let h=i.rows.get(c);h||(h=Bl(t.host),h.el.dataset.pinIndex=String(c+1),i.rows.set(c,h),i.observer.observe(h.el),i.rail.insertBefore(h.el,s?s.nextElementSibling:i.rail.firstElementChild)),Ol(h,d,e,n,r),s=h.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=r[1];let l=!o.size&&e.hide_empty===!0&&!t.host.editMode&&!t.host.preview;st(i,!l),ki(i),_r(i)}var Sr=new WeakMap,wn=new WeakMap,Dl=6e4,Wl=1024,Vl=new Set(["tap_action","hold_action","double_tap_action","pause_action","resume_action","stop_action","visibility","alert_manager","pin","reactions"]),$l=t=>typeof t=="string"&&/{[{%#]/.test(t);function Cr(t){let e=ze(t)==="flow",n=[];function i(a,r,o){if($l(a))n.push({path:r,template:a,entity:o});else if(a&&typeof a=="object"){let s=e&&r.at(-2)==="slots"?a.primary:null,l=typeof s=="string"&&s.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],c=a.entity||l||o;for(let[d,h]of Object.entries(a))d!=="entity"&&!Vl.has(d)&&i(h,[...r,d],c)}}return i(t,[],t.entity),n}function Hl(t,e,n){let i=Sr.get(t);i||Sr.set(t,i=new Map);let a=JSON.stringify([e.template,e.entity||""]),r=i.get(a);if(!r){let o=wn.get(t)?.get(a);wn.get(t)?.delete(a),r={listeners:new Set,value:o?.expires>Date.now()?o.value:""},i.set(a,r);let s={type:"render_template",template:e.template,strict:!1,report_errors:!0};e.entity&&(s.variables={entity:e.entity,config:{entity:e.entity}}),r.subscription=Promise.resolve().then(()=>t.subscribeMessage(l=>{if(!r.listeners.size)return;r.received=!l.error;let c=l.error?"":l.result??"";if(c!==r.value){r.value=c;for(let d of r.listeners)d(c)}},s)).catch(()=>{})}return r.listeners.add(n),n(r.value),()=>{if(r.listeners.delete(n),!r.listeners.size){if(i.delete(a),r.received){let o=wn.get(t);o||wn.set(t,o=new Map),o.set(a,{value:r.value,expires:Date.now()+Dl}),o.size>Wl&&o.delete(o.keys().next().value)}r.subscription.then(o=>o?.()).catch(()=>{})}}}function zr(t,e,n,i){if(!e.length)return{config:t,dispose(){}};let a=structuredClone(t),r=[];for(let o of e){let s=o.path.slice(0,-1).reduce((h,m)=>h[m],a),l=o.path.at(-1),c=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),h=>h[1]||h[2]))],d=["secondary","value_secondary"].includes(l)&&c.length===1;s[l]=d?{text:"",entity:c[0]}:"",n?.subscribeMessage&&r.push(Hl(n,o,h=>{(d?s[l].text:s[l])!==h&&(s[l]=d?{text:h,entity:c[0]}:h,i())}))}return{config:a,dispose(){for(let o of r)o()}}}var _n=new Map,Ai=36e5,Kl=24*Ai;function Ot(t,e,n=0){let i=_n.get(e);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},_n.size>=32&&_n.clear(),_n.set(e,i));let a=l=>{let c=i.formatter.formatToParts(l),d=h=>Number(c.find(m=>m.type===h).value);return Date.UTC(d("year"),d("month")-1,d("day"))},r=a(t)+n*Kl;if(i.dates.has(r))return i.dates.get(r);let o=(r-36*Ai)/1e3,s=(r+36*Ai)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);a(l*1e3)<r?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,s*1e3),s*1e3}var Er=new WeakMap;function Mr(t,e,n,i=Date.now()){let a=[...new Set(e)].sort();if(!a.length||a.length>16||typeof t?.callWS!="function")return Promise.resolve(null);let r;try{r=Ot(i,n)}catch{return Promise.resolve(null)}let o=t.connection||t,s=Er.get(o);s||Er.set(o,s=new Map);let l=JSON.stringify([t.user?.id,n,r,a]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let d={at:i,pending:!0},h={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>t.callWS(h)).then(m=>{let p=new Map;for(let x of a){let b=null;for(let g of Array.isArray(m?.[x])?m[x]:[]){let v=new Date(g.start).getTime();v>=r&&v<i&&Number.isFinite(g.change)&&(b=(b??0)+g.change)}p.set(x,b)}return p}).catch(()=>null).finally(()=>{d.pending=!1}),s.set(l,d),d.promise}function Si(t){return!Array.isArray(t)||!t.every(e=>typeof e=="string"&&e.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(e))?null:[...new Set(t)]}function kt(t){if(!t)return null;let e=Si(t.statistic_ids),n=Si(t.subtract_statistic_ids??[]),i=Si(t.part_statistic_ids??[]),a=t.operation??"sum",r=t.factor??1;if(!e?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(s=>e.includes(s))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(s=>!e.includes(s)):i.length))return null;let o=[...new Set([...e,...n,...i])];return o.length>16?null:{total:e,subtract:n,part:i,operation:a,ids:o,factor:t.negate===!0?-r:r}}function Ci(t,e){if(!t||!e||t.ids.some(r=>!Number.isFinite(e.get(r))))return null;let n=r=>r.reduce((o,s)=>o+e.get(s),0),i=n(t.total)-n(t.subtract);if(t.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(t.part)/i)))}let a=i*t.factor;return Number.isFinite(a)?a:null}var Lr=`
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
${ht}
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
.panel.classic:not(.media,.room-banner):has(.commands .command) {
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
.panel.room-banner {transition-property:background-color,border-color,box-shadow,color}
.panel.room-banner .badges .glyph {--ha-icon-display:flex}
@container(min-width:600px) {
  .panel.room-banner {
    --art:min(var(--signature-illustration-size,80px),56px);
    min-height:76px;padding:8px 16px;
  }
  .room-banner .body {display:flex;align-items:center;gap:clamp(10px,2cqw,20px)}
  .room-banner .header {display:contents}
  .room-banner .art {order:-2;flex:none}
  .room-banner .name {order:-1;flex:1}
  .panel.room-banner .metrics {
    order:1;flex:0 1 auto;margin-inline-start:auto;grid-auto-columns:minmax(0,max-content);
    column-gap:clamp(10px,2.4cqw,28px);
  }
  .room-banner .number {font-size:min(24px,var(--signature-value-font-size,28px))}
  .room-banner .body .badges,.room-banner .alert {position:static;order:2}
  .room-banner .alert:empty {display:none}
  .room-banner .badges,.room-banner .badges .sub {height:32px}
  .room-banner .badges .sub {width:36px;max-width:none}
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

`;var qt=new WeakMap,ct={action:"more-info"},Ye={action:"none"},zi=t=>t===!0||t==="true",Ul=t=>["off","idle","standby","closed","unknown","unavailable"].includes(t),kn=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t);function Tr(t,e,n){if(e=String(e??""),!(t._value===e&&t._bold===n)){if(t._value=e,t._bold=n,!n){T(t,e);return}t.replaceChildren(...e.split(/\*\*(.+?)\*\*/g).map((i,a)=>{if(!(a%2))return document.createTextNode(i);let r=f("strong");return r.textContent=i,r}))}}function St(t,e,n,i,a){let r=i?.tap_action??a;t.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,Z(t,e.hass,e.root.host,n,{...i,tap_action:r||Ye})}function Ei(t){return(t.sub_buttons??[]).flatMap((e,n)=>e?[{...e,entity:Ke(e)?e.entity:e.entity||t.entity,index:n+1}]:[])}function dt(t,e){return String(t?.css_class||"").split(/\s+/).includes(e)}var Jl=Object.keys($e);function Ke(t){return Jl.find(e=>dt(t,$e[e]))}function Pr(t,e){return Ei(t).find(n=>dt(n,$e[e]))?.entity}function Gl(t,e){let n=Ei(t),i=n.filter(h=>Ie(e,h.visibility,h.entity)),a=!!(t.illustration||t.image);function r(h){let m=$e[h],p=i.find(b=>dt(b,m)),x=p?.entity;return x&&p?.show_state!==!1?{...p,entity:x,label:"",cls:m}:null}let o=r("temperature_entity"),s=a?null:r("humidity_entity"),l=n.some(h=>dt(h,"room-temperature")),d=(t.state!=null||t.entity&&(t.show_state??!l))&&t.show_state!==!1?{...t,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:d?[d]:[o,s].filter(Boolean),buttons:i.filter(h=>!Ke(h))}}function Yl(t,e){let n=[];if(t.show_state!==!1&&(t.entity||t.state!=null)){let i=t.name??e.states[t.entity]?.attributes.friendly_name,a=t.show_name!==!1&&(t.variant==="strip"||t.title&&t.title!==i);n.push({...t,label:a?i:"",icon:t.metric_icon,primary:!0,slot:1,tap_action:t.value_tap_action})}for(let[i,a]of(Array.isArray(t.information)?t.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||zi(a.enabled))&&Ie(e,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function jr(t,e){let n=t.states[e.entity],i=n?.attributes||{},a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=e.state??(a&&(i.media_title||i.app_name)||Me(t,e.entity)),o=[a&&(i.media_artist||i.media_series_title),i.source,Ve(t,e.secondary,e.entity).text],s=new Set([String(r).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||s.has(d)?!1:(s.add(d),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function Mi(t,e,n,i){let a=e.states[n],r=JSON.stringify([n,i.icon,i.image,i.illustration,e.themes?.darkMode,a?.attributes?.icon,a?.attributes?.entity_picture]);r!==t._artKey&&(t._artKey=r,t.replaceChildren(We(e,n,i))),t.firstChild?.localName==="ha-state-icon"&&(t.firstChild.hass=e,t.firstChild.stateObj=a)}function Xl(t){let e=f("style");e.textContent=Lr;let n=f("ha-card"),i=f("button","surface",n),a=f("div","body",n),r=f("div","header",a),o=f("div","glyph",r),s=f("div","name",r),l=f("span","title-detail",r),c=f("div","metrics",a),d=f("button","detail",a),h=f("div","art",a),m=f("div","art-inner",h),p=f("button","art-trigger",h),x=f("div","badges",r),b=f("div","alert",a),g=f("div","footer",n),v=f("div","commands",g),k=f("div","native",g),A=f("div","progress",n),M=f("span","elapsed",A),C=f("progress","",A),S=f("span","total",A),z={root:t,card:n,surface:i,body:a,header:r,glyph:o,name:s,titleDetail:l,metrics:c,detail:d,artwork:h,artInner:m,artButton:p,badges:x,alert:b,footer:g,commands:v,native:k,progress:A,elapsed:M,bar:C,total:S,rows:new Map,subs:new Map};return t.replaceChildren(e,n),qt.set(t,z),z}function Fr(t,e,n,i){let a=qt.get(t);(!a||a.card.parentNode!==t)&&(An(t),a=Xl(t)),a.config=e,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!e.multiline),r.classList.toggle("no-hover",e.hover===!1),r.style.setProperty("--accent",J(e.color));let o=J(e.border_color,"");r.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";zi(e.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",s||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=fe(e),c=ue(n,e,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),Se(r,n,e,l),St(a.surface,a,e.entity,e,kn(e.entity)?ct:Ye),a.surface.setAttribute("aria-label",e.title||e.name||n.states[e.entity]?.attributes.friendly_name||e.entity||"Signature"),a}function Ir(t,e,n){let{config:i,hass:a}=t;T(t.name,e),T(t.titleDetail,i.title_detail??""),t.titleDetail.hidden=!i.title_detail,t.glyph.hidden=!n,n&&(Mi(t.glyph,a,i.entity,{icon:i.icon}),Re(t.glyph,i,a,i.entity)),t.header.hidden=!e&&!n&&t.badges.hidden}function Rr(t,e,n){let{hass:i,config:a}=t;if(n){Mi(t.artInner,i,a.entity,e);let s=t.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}t.artwork.hidden=!n,t.body.classList.toggle("has-art",!!n);let r=q(e?.illustration?.width_ratio);t.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let o=n?t.body:t.header;return t.badges.parentNode!==o&&o.append(t.badges),!!n}function Zl(t){let e=f("div","metric"),n=f("div","label",e),i=f("button","value",e),a=f("span","metric-icon",i),r=t.cls==="room-temperature"?f("span","temperature-reading",i):i,o=f("span","number",r),s=f("span","unit",r),l=f("button","detail",e),c=f("div","inline-commands",e);return{el:e,label:n,value:i,glyph:a,number:o,unit:s,detail:l,inline:c}}function Ql(t,e){let n=String(t??"").trim();if(e)return{value:n,unit:e};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function Nr(t,e,n){if(n===null)return{value:"—",unit:""};let i=Math.max(0,Math.min(6,Math.trunc(q(e.decimals)??2)));return{value:we(t,i,i).format(n),unit:e.unit||""}}function At(t,e,n,i){let{hass:a}=e,r;n.statistics?r=Nr(a,n.statistics,Ci(kt(n.statistics),i)):r=n.state!=null?Ql(n.state,n.unit):Ee(a,n.entity,n.attribute,n.precision);let o=n.unit??r.unit,s=o;if(n.cls==="room-temperature"){let d=r.text??n.state;o&&(s=typeof d=="string"&&d.startsWith(r.value)&&d.endsWith(o)?d.slice(r.value.length):" "+o),t.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}T(t.number,r.value),T(t.unit,s),t.unit.hidden=!s;let l=n.tap_action??(kn(n.entity)?ct:Ye);St(t.value,e,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(kn(n.entity)?ct:Ye)},l),t.value.setAttribute("aria-label",[n.label,r.value,o].filter(Boolean).join(" "));let c=Ve(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=Nr(a,n.secondary_statistics,Ci(kt(n.secondary_statistics),t.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}Tr(t.detail,c.text,e.config.secondary_bold),t.detail.hidden=!c.text,St(t.detail,e,c.entity||n.entity,{},c.entity?ct:l),n.index?(t.value.dataset.pinIndex=n.index,t.detail.dataset.pinIndex=n.index):(delete t.value.dataset.pinIndex,delete t.detail.dataset.pinIndex)}function Li(t,e,n){let{hass:i}=e;if(t.el.className="metric "+(n.cls||""),T(t.label,n.label),t.label.hidden=!n.label,t.glyph.hidden=!n.icon,n.icon&&(t.glyph._icon!==n.icon&&(t.glyph._icon=n.icon,t.glyph.replaceChildren(K(n.icon))),Re(t.glyph,{...n,show_background:!1},i,n.entity)),t.item=n,!n.statistics){t.request=null,At(t,e,n,null);return}let a=kt(n.statistics),r=kt(n.secondary_statistics);if(!a){t.request=null,At(t,e,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...a.ids,...r?.ids||[]])];t.secondaryValid=!!r&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=t.secondaryValid?s:a.ids,c=Date.now(),d;try{d=Ot(c,o)}catch{t.request=null,At(t,e,n,null);return}let h=JSON.stringify([i.user?.id,o,d,l]),m=i.connection||i;if((t.statisticsKey!==h||t.connection!==m)&&(t.statisticsKey=h,t.connection=m,t.changes=null,t.request=null),!e.statisticsVisible||document.hidden){At(t,e,n,t.changes);return}let p=Mr(i,l,o,c);t.request!==p&&(t.request=p,p.then(x=>{if(!(t.request!==p||!t.el.isConnected||qt.get(e.root)!==e)){if(Ot(Date.now(),o)!==d){Li(t,e,t.item);return}t.changes=x,At(t,e,t.item,x)}})),At(t,e,n,t.changes)}function ec(t){let e=[...t.rows.values()].some(i=>kt(i.item?.statistics));if(e===!!t.refreshStatistics)return;if(!e){Br(t);return}t.refreshStatistics=()=>{if(clearTimeout(t.statisticsTimer),!(!t.statisticsVisible||document.hidden)){for(let i of t.rows.values())i.item.statistics&&Li(i,t,i.item);t.statisticsTimer=setTimeout(t.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",t.refreshStatistics);let n=new IntersectionObserver(i=>{if(t.statisticsObserver!==n)return;let{intersectionRect:a}=i.at(-1),r=a.width>0&&a.height>0;t.statisticsVisible!==r&&(t.statisticsVisible=r,t.refreshStatistics())},{threshold:Number.EPSILON});t.statisticsObserver=n,n.observe(t.card)}function Br(t){clearTimeout(t.statisticsTimer),t.statisticsObserver?.disconnect(),t.statisticsObserver=null,t.statisticsVisible=!1,t.refreshStatistics&&document.removeEventListener("visibilitychange",t.refreshStatistics),t.refreshStatistics=null}function Or(t,e,n){t.children[n]!==e&&t.insertBefore(e,t.children[n]||null)}function qr(t,e){let n=new Set;e.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let o=t.rows.get(r);o||t.rows.set(r,o=Zl(i)),Or(t.metrics,o.el,a),Li(o,t,i)});for(let[i,a]of t.rows)n.has(i)||(a.request=null,a.el.remove(),t.rows.delete(i));ec(t),t.metrics.hidden=e.length===0}function tc(t,e){let n=e.type==="select";if(n)return{...Ze(t.root.host),selector:n};let i=f("button","sub"),a=f("span","glyph",i),r=f("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function nc(t,e,n){let{hass:i}=e,a=t.el,r=i.states[n.entity],o=n.name??r?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(t.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",o||"Commande"),a.title=o,t.selector){t.update(i,n.entity,o,s,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!Ul(r.state):zi(n.active),c=n.type==="badge"||dt(n,"room-status"),d=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",d),d==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let h=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&h.push(o),!c&&(n.show_state||n.attribute)&&h.push(Qe(i,n.entity,n)),T(t.caption,h.join(" ")),t.caption.hidden=!h.length,t.glyph.hidden=n.show_icon===!1,Mi(t.glyph,i,n.entity,{icon:n.icon});let m=l&&r?.attributes?.rgb_color,p=Array.isArray(m)&&m.length===3&&m.every(Number.isFinite)?"rgb("+m.join(",")+")":void 0,x=n.color||p||(l?e.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",J(x)),Re(t.glyph,{...n,color:x,show_background:!c&&n.show_background!==!1},i,n.entity);let b=J(n.icon_outline_color,"");t.glyph.style.webkitTextStroke=b?"1.5px "+b:"";let g=d==="switch"?{action:"toggle"}:kn(n.entity)?ct:Ye;St(a,e,n.entity,n,g),s&&(a.disabled=!0),a.dataset.disabled=String(s),s&&Z(a,i,e.root.host,n.entity,{tap_action:Ye,hold_action:Ye,double_tap_action:Ye})}function Dr(t,e,n){let i=new Set,a=new Map;for(let r of e){let o=n(r,a);if(!o)continue;let s=r.index;i.add(s);let l=t.subs.get(s),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=tc(t,r),t.subs.set(s,l));let d=a.get(o)||0;Or(o,l.el,d),nc(l,t,r),a.set(o,d+1)}for(let[r,o]of t.subs)i.has(r)||(o.el.remove(),t.subs.delete(r));return t.commands.hidden=!a.get(t.commands),t.badges.hidden=!a.get(t.badges),a}function Wr(t,e){let n=t.config,i=e?JSON.stringify([n.entity,n.hide]):"";t.controlKey!==i&&(t.nativeControls?.dispose(),t.nativeControls=null,t.native.replaceChildren(),t.controlKey=i,e&&(t.nativeControls=an(t.native,{entity:n.entity,controls:"media",hide:n.hide},t.root.host))),t.nativeControls?.update(t.hass),e||(t.native.hidden=!0)}function Ni(t,e){let n=t.config,a=e&&n.media_layout==="aligned"&&n.media_progress===!0&&jr(t.hass,n).active?en(t.hass.states[n.entity]):null,r=a?.duration!=null?a:null,o=e?null:q(n.progress?.value);t.progress.hidden=!r&&o===null,t.elapsed.hidden=t.total.hidden=!r,r?(T(t.elapsed,Ge(r.position)),T(t.total,Ge(r.duration)),t.bar.max=Math.max(1,r.duration),t.bar.value=r.position,t.bar.setAttribute("aria-label",Ge(r.position)+" / "+Ge(r.duration))):o!==null&&(t.bar.max=100,t.bar.value=Math.max(0,Math.min(100,o)),t.bar.setAttribute("aria-label",t.bar.value+" %")),t.bar.style.accentColor=J(n.progress?.color,"var(--accent)"),r?.ticking&&!t.tick?t.tick=setInterval(()=>{t.root.host.isConnected?Ni(t,!0):(clearInterval(t.tick),t.tick=null)},1e3):!r?.ticking&&t.tick&&(clearInterval(t.tick),t.tick=null)}function Vr(t,e,n){let i=Fr(t,e,n,"room"),a=Gl(e,n),r=Math.max(1,Math.min(6,Math.round(q(e.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),Rr(i,e,a.illustrated&&!!(e.illustration||e.image)),i.artButton.hidden=!0,qr(i,a.metrics);let o=Ve(n,e.secondary,e.entity);Tr(i.detail,o.text,e.secondary_bold),i.detail.hidden=!o.text,St(i.detail,i,o.entity,{},o.entity?ct:Ye);let s=e.room_measures_position==="header"&&!a.illustrated&&!o.text&&!a.metrics.some(h=>h.cls==="state");i.metrics.classList.toggle("in-header",s),i.header.classList.toggle("with-metrics",s);let l=Dr(i,a.buttons,h=>h.type==="badge"||dt(h,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(s?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(o.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,Ir(i,e.name??n.states[e.entity]?.attributes.friendly_name??"",!a.illustrated&&e.show_icon!==!1),Wr(i,!1),Ni(i,!1)}function $r(t,e,n){let i=Fr(t,e,n,"panel"),a=e.entity?.startsWith("media_player."),r=!a&&e.variant==="strip"?"strip":"classic";i.card.classList.add(r),i.card.classList.toggle("room-banner",!a&&e.variant==="room_header"),!a&&r==="classic"&&e.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",e.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=e,s;if(a){let m=["expanded","aligned"].includes(e.media_layout)?e.media_layout:"classic";i.card.classList.add(m);let p=jr(n,e),x=n.states[e.entity]?.attributes.entity_picture,b=m==="classic"||p.active;b?m==="expanded"&&(o={...e,illustration:{...typeof e.illustration=="object"?e.illustration:{image:e.illustration||e.image},media_artwork:!0}}):o={...e,icon:"mdi:speaker",illustration:{...typeof e.illustration=="object"?e.illustration:{image:e.illustration||e.image},media_artwork:!1}};let g=b&&o.illustration?.media_artwork===!0&&typeof x=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(x)&&!/[\x00-\x1f\x7f]/.test(x)?x:"";i.card.classList.toggle("art-tint",!!g),i.card.style.setProperty("--media-image",g?"url("+JSON.stringify(g)+")":"none"),s=[{entity:e.entity,state:p.title,secondary:p.detail,tap_action:e.value_tap_action,slot:1}]}else s=Yl(e,n);let l=!!(o.illustration||o.image);Rr(i,o,r!=="strip"&&l),i.artButton.hidden=!0,qr(i,s);let c=Ei(e).filter(m=>Ie(n,m.visibility,m.entity)),d=a&&c.find(m=>dt(m,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),St(i.artButton,i,d.entity,d,ct)):delete i.artButton.dataset.pinIndex,Dr(i,c,(m,p)=>m===d&&!i.artwork.hidden?null:m.type==="badge"?i.badges:(p.get(i.commands)||0)<3?i.commands:null);let h=e.show_name!==!1?e.name??n.states[e.entity]?.attributes.friendly_name:"";Ir(i,e.title||(r==="classic"?h:""),!1),Wr(i,a),Ni(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function An(t){let e=qt.get(t);if(e){qt.delete(t),Br(e);for(let n of e.rows.values())n.request=null;clearInterval(e.tick),e.nativeControls?.dispose()}}var Hr=new WeakMap;function nt(t,e){Hr.set(t,e),JSON.stringify(t.data)!==JSON.stringify(e)&&(t.data=structuredClone(e))}function Ct(t){return Hr.get(t)??{}}var ge=(t,e,n={text:{}})=>({fr:t,en:e,selector:n}),Ce=(t,e)=>ge(t,e,{boolean:{}}),Fe=(t,e,n,i,a=1)=>ge(t,e,{number:{mode:"box",...n==null?{}:{min:n},...i==null?{}:{max:i},step:a}}),Dt=(t,e)=>ge(t,e,{object:{}}),_e=(t,e)=>ge(t,e,{entity:{}}),it=(t,e)=>ge(t,e,{text:{multiline:!0}}),Ue=(t,e,n)=>({fr:t,en:e,options:n}),Ur={show_name:Ce("Afficher le nom","Show name"),show_icon:Ce("Afficher l’icône","Show icon"),show_background:Ce("Afficher le fond","Show background"),hover:Ce("Effet au survol","Hover effect"),state:it("Valeur personnalisée ou Jinja","Custom value or Jinja"),precision:Fe("Décimales","Decimal places",0,6),fixed_precision:Ce("Garder les zéros après la virgule","Keep trailing zeros"),numeric_only:Ce("Afficher un tiret si la valeur est indisponible","Use a dash for unavailable readings"),icon_color:ge("Couleur de l’icône","Icon color"),background:ge("Couleur du fond","Background color"),border_color:ge("Couleur de bordure","Border color"),icon_opacity:Fe("Opacité de l’icône","Icon opacity",0,1,.05),dim_unavailable_icon:Ce("Atténuer l’icône si l’entité est indisponible","Dim icon when entity is unavailable"),opacity:Fe("Opacité","Opacity",0,1,.05),color_background:Ce("Teinter le fond","Tint the background"),multiline:Ce("Texte sur plusieurs lignes","Wrap text"),secondary_bold:Ce("Autoriser le gras dans le texte secondaire","Allow bold secondary text"),name_lines:Fe("Lignes du nom","Name lines",1,2),flat_button_padding:Fe("Marge des commandes sans fond (px)","Flat control padding (px)",0,8),layout:ge("Disposition","Layout"),sections_position:Ue("Position des sections","Section position",[["below","Sous la jauge","Below the gauge"],["side","À côté de la jauge","Beside the gauge"]]),collapsible:Ce("Section repliable","Collapsible section"),subtitle:it("Libellé secondaire","Subtitle"),value_secondary_text:it("Texte sous la valeur","Text below the value"),subtitle_position:Ue("Position du libellé secondaire","Subtitle position",[["below","Sous la valeur","Below"],["inline","Sur la même ligne","Inline"]]),presence_indicators:Ce("Afficher les avatars et leur point de présence","Show avatars and presence indicators"),commands_only:Ce("Afficher uniquement les commandes","Show commands only"),sub_button_columns:Fe("Colonnes de commandes","Control columns",1,12),sub_button_layout:Ue("Disposition des boutons","Button layout",[["inline","En ligne","Inline"],["below","Sous la valeur","Below"],["responsive","Sous la valeur sur petit écran","Below on narrow screens"]]),control_layout:Ue("Disposition des commandes intégrées","Built-in control layout",[["inline","En ligne","Inline"],["stacked","Sous le titre","Below the title"]]),sub_buttons_position:Ue("Ordre des commandes","Control order",[["start","Avant les commandes intégrées","Before built-in controls"],["end","Après les commandes intégrées","After built-in controls"]]),art_align:Ue("Cadrage de l’illustration","Artwork alignment",[["default","Par défaut","Default"],["center","Centrée","Centered"]]),card_only_action:Ce("Utiliser l’action de la carte entière","Use only the card action"),progress_max:Fe("Maximum de la progression","Progress maximum",.01,null,"any"),icon_rgb:Ce("Reprendre la couleur de la lumière","Use the light color"),text_value_size:Fe("Taille de la valeur textuelle (px)","Text value size (px)",10,32),show_spool_color:Ce("Afficher la couleur de la bobine","Show spool color"),title:ge("Titre","Title"),title_detail:ge("Texte à côté du titre","Text next to title"),title_size:Ue("Taille du titre","Title size",[["standard","Standard","Standard"],["large","Grand adaptatif","Large adaptive"]]),light_entity:ge("Lumière (facultative)","Light (optional)",{entity:{filter:[{domain:"light"}]}}),job_entity:_e("Nom du fichier ou de la tâche","Print name or filename"),camera_entity:ge("Caméra","Camera",{entity:{filter:[{domain:["camera","image"]}]}}),stage_entity:_e("Étape actuelle","Current stage"),start_time_entity:_e("Heure de début","Start time"),filament_weight_entity:_e("Poids de filament prévu","Planned filament weight"),progress_entity:_e("Progression (%)","Progress (%)"),remaining_time_entity:_e("Temps restant","Remaining time"),end_time_entity:_e("Heure de fin estimée","Estimated end time"),elapsed_time_entity:_e("Temps écoulé","Elapsed time"),nozzle_entity:_e("Température de la buse","Nozzle temperature"),bed_entity:_e("Température du plateau","Bed temperature"),chamber_entity:_e("Température de l’enceinte","Chamber temperature"),nozzle_target_entity:_e("Température cible de la buse","Nozzle target temperature"),bed_target_entity:_e("Température cible du plateau","Bed target temperature"),chamber_target_entity:_e("Température cible de l’enceinte","Chamber target temperature"),layer_entity:_e("Couche en cours","Current layer"),total_layers_entity:_e("Nombre total de couches","Total layers"),ams_humidity_entity:_e("Humidité AMS","AMS humidity"),ams_tray_entities:ge("Bobines dans l’ordre des emplacements","Spools in slot order",{entity:{multiple:!0,filter:[{domain:"sensor"}]}}),pause_action:ge("Mettre en pause","Pause",{ui_action:{}}),resume_action:ge("Reprendre","Resume",{ui_action:{}}),stop_action:ge("Arrêter","Stop",{ui_action:{}}),mode_entity:_e("Entité indiquant le mode actif","Entity indicating the active mode"),mode_state:it("État du mode calculé en Jinja (facultatif)","Mode state computed with Jinja (optional)"),climate_controls:Ce("Commandes de climatisation","Air conditioning controls"),muted:Ce("Masquer le fond du panneau","Hide panel background"),metric_icon:ge("Icône de la valeur","Reading icon",{icon:{}}),value_tap_action:ge("Appui sur la valeur","Value tap",{ui_action:{}}),header_buttons:Ue("Style des boutons","Button style",[["standard","Pastilles","Pills"],["tiles","Tuiles","Tiles"]]),feedback_entity:_e("Horodatage du retour visuel","Feedback timestamp"),feedback_seconds:Fe("Durée du retour visuel (s)","Feedback duration (s)",1),feedback_color:ge("Couleur du retour visuel","Feedback color"),badge_start:it("Compteur à gauche","Badge at start"),badge_end:it("Compteur à droite","Badge at end"),badge_start_color:ge("Couleur du compteur à gauche","Start badge color"),badge_end_color:ge("Couleur du compteur à droite","End badge color"),group_name:ge("Groupe de commandes","Control group"),width:Fe("Largeur (px)","Width (px)",1),active:it("État actif ou Jinja","Active state or Jinja"),disabled:it("Désactivation ou Jinja","Disabled state or Jinja"),selection_entity:_e("Entité indiquant la scène active","Active scene entity"),selection_light:_e("Lumière associée","Associated light"),light_reading:Ue("Valeur de la lumière","Light reading",[["default","État de la lumière","Light state"],["brightness","Luminosité en %","Brightness percentage"]]),enabled:Ce("Activer","Enabled"),range:Dt("Curseur","Slider"),fill:Dt("Remplissage proportionnel","Proportional fill"),color_thresholds:Dt("Seuils de couleur","Color thresholds"),icon_actions:Dt("Actions de l’icône","Icon actions"),hide:Dt("Commandes multimédias masquées","Hidden media controls"),min:Fe("Minimum","Minimum",null,null,"any"),max:Fe("Maximum","Maximum",null,null,"any"),step:Fe("Pas","Step",1e-6,null,"any"),unit:ge("Unité","Unit"),label:ge("Libellé accessible","Accessible label"),end_value:ge("Libellé du dernier cran","Final step label"),reference_entity:_e("Entité de référence","Reference entity"),value:Fe("Valeur","Value",null,null,"any"),threshold_mode:Ue("Rendu des seuils","Threshold mode",[["smooth","Progressif","Smooth"],["hard","Par paliers","Stepped"],["off","Désactivé","Disabled"]]),threshold_background:Ce("Teinter le fond","Tint the background")},Ti=["show_icon","color","icon_color","icon_opacity","dim_unavailable_icon"],Kr=["show_name","show_state","state","image_url","hover"],ic=["attribute","precision","color_thresholds"],Sn=["secondary_entity","secondary_text"];function Jr(t,e){switch(t){case"compact":return[...Kr,...Ti,...ic,...Sn,"icon_rgb","color_background","name_lines","multiline","secondary_bold","text_value_size","show_spool_color",...e.compact_mode==="value"?["value_secondary_entity","value_secondary_text"]:[]];case"square":return[...Kr,...Ti,"color_thresholds",...Sn,"art_align","card_only_action","progress_max"];case"thermostat":case"cover":case"humidifier":return["color","icon_color"];case"room":return["image_url","border_color",...!e.illustration&&!e.image?Ti:["color"]];case"panel":return e.entity?.startsWith("media_player.")?["show_name","image_url","title","color","icon_color","icon_opacity","hover",...Sn,"hide"]:["show_name","show_state","state","image_url","hover","color","icon_color","icon_opacity","precision","color_thresholds","title",...e.variant!=="strip"?["title_size"]:[],"title_detail","metric_icon","muted",...Sn];case"header":return["show_icon","color","icon_color","icon_opacity","header_buttons"];case"hue":return["scene","scene_grid"].includes(e.mode)?[]:e.mode==="brightness"?["color"]:e.mode==="animation"?["show_state","show_icon","color","icon_color"]:["show_state","color","icon_color"];default:return[]}}var at=`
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
`,Gr=`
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
`;var zt={content:["Contenu","Content"],section:["Section","Section"],row:["Ligne","Row"],setpoint:["Consigne","Setpoint"],modes:["Modes","Modes"],mode:["Mode","Mode"],headerActions:["Appui sur l’en-tête","Header actions"],format:["Format de la valeur","Value format"],backAppearance:["Retour à l’apparence","Back to appearance"],defaultPrecision:["Décimales par défaut","Default decimal places"],back:["Retour au contenu","Back to content"],inline:["Sur une ligne","Inline"],stacked:["En liste","List"],dial:["Cadran circulaire","Circular dial"],ruler:["Réglette","Ruler"],computed:["Calculé","Computed"],toggle:["Basculer","Toggle"],"more-info":["Plus d’informations","More info"],navigate:["Navigation","Navigate"],"perform-action":["Action personnalisée","Custom action"]},ac={compact:"view-agenda-outline",thermostat:"thermostat",cover:"window-shutter",gauge:"gauge",details:"format-list-bulleted",humidifier:"air-humidifier",printer:"printer-3d",square:"square-outline",room:"floor-plan",panel:"view-dashboard-outline",activities:"play-circle-outline",header:"page-layout-header",navigation:"navigation-outline",weather:"weather-partly-cloudy",wind_rose:"compass-outline",flow:"transit-connection-variant",hue:"lightbulb-outline"},rc=["layout",[["stacked",...zt.stacked],["inline",...zt.inline],["tile","Tuile","Tile"]]],oc=["variant",[["ruler",...zt.ruler],["dial",...zt.dial]]],Pi=(t,e,n)=>{let i=[...t];return i[e]=n,i},Cn=class{constructor(e){this.host=e,this.route={page:"content"},this.updates=[]}get config(){return this.host._config}get sections(){return this.config.sections??[]}get modes(){return this.config.mode_buttons??[]}structureParts(e){let{page:n}=this.route,i=n==="content"?[["details","gauge","printer"].includes(e)&&this.sections.map(a=>a.items.length),e==="thermostat"&&this.modes.length,this.config.pin!=null,this.config.reactions!=null]:null;return[e,this.host._language,this.route,i]}open(e,n,i){this.route=e,this.draft=this.host._rangeDraft=this.host._gaugeBoundsDraft=void 0,(!i||!this.host._emit(i))&&this.host._render();let a=this.host.shadowRoot;(Array.from(a.querySelectorAll("[data-focus]")).find(o=>o.dataset.focus===n)??a.querySelector('.content-back, .content-tabs [aria-pressed="true"]'))?.focus()}bind(e,n){let i=()=>T(e,n());this.updates.push(i)}refresh(){for(let e of this.updates)e()}build(e,n,i,a){this.updates=[],this.kind=n,this.t=d=>zt[d]?.[this.host._language]??i(d),this.itemTitle=a;let{page:r}=this.route;e.className="content-editor",T(f("style","",e),Gr);let o=f("header","content-header",e);o.append(K("mdi:"+ac[n])),T(f("h2","",o),"Signature "+Tt[n][this.host._language]);let s=f("div","content-panel",e);if(r==="appearance"||r==="content"){let d=f("div","content-tabs");s.before(d);for(let h of["content","appearance"]){let m=this.host._button(d,this.t(h),()=>this.open({page:h},h));m.dataset.focus=h,m.setAttribute("aria-pressed",String(r===h))}if(r==="appearance")this.appearance(s);else{this.overview(s);let h=["compact","header","panel","thermostat","cover","humidifier"].includes(n)||this.config.pin!=null,m=["header","navigation"].includes(n)||this.config.reactions!=null,p=!["details","navigation","activities"].includes(n);if(p||h||m){let x=f("div","content-list",s);if(p){let b=n==="thermostat"?"headerActions":"actions";this.link(x,this.t(b),{page:b})}h&&this.link(x,this.t("pin"),{page:"pin"}),m&&this.link(x,this.t("reactions"),{page:"reactions"})}}return}let l=this.route.from??"content",c=this.host._button(s,l==="appearance"?this.t("backAppearance"):this.t("back"),()=>this.open({page:l},this.routeKey()));c.className="content-back",c.prepend(K("mdi:arrow-left")),(r==="row"||r==="mode")&&this.bind(f("span","content-path",s),()=>r==="row"?this.sectionName(this.route.section):this.t("modes")),this.bind(f("h3","content-title",s),()=>this.pageTitle()),this.pageForm(s,r)}appearance(e){let n=this.kind==="details"?["name","show_name","icon","color","precision","alert_badge"]:["name","icon","color","icon_color","alert_badge"];this.rootForm(e,n,{precision:this.t("defaultPrecision")})}overview(e){this.kind==="details"?this.detailsList(e):this.thermostatList(e)}pageForm(e,n){switch(n){case"section":this.sectionForm(e);break;case"row":this.rowForm(e);break;case"mode":this.modeForm(e);break;case"modes":this.rootForm(e,["mode_entity","mode_state"]);break;case"setpoint":this.rootForm(e,["entity",oc,"climate_controls"],{entity:"Thermostat"});break;case"actions":case"headerActions":this.rootForm(e,["tap_action","hold_action","double_tap_action",...["panel","gauge"].includes(this.kind)?["value_tap_action"]:[]]);break;case"mode_badge":{this.rootForm(e,["automation_entity"]);let i=()=>this.config.mode_badge??{};this.host._form(e,["state","tap_action"],i,a=>{let r={...this.config,mode_badge:a};Object.keys(a).length||delete r.mode_badge,this.host._emit(r)});break}case"pin":case"reactions":this.host._component(e,"signature-"+n+"-editor",n);break}}rootForm(e,n,i){this.host._form(e,n,()=>this.config,a=>this.host._emit(a),i)}routeKey({page:e,section:n,index:i}=this.route){return[e,n,i].filter(a=>a!=null).join("-")}sectionName(e){return this.itemTitle(this.sections[e],this.t("section")+" "+(e+1))}pageTitle(){let{page:e,section:n,index:i}=this.route;return e==="section"?this.sectionName(n):e==="row"?this.itemTitle(this.draft??this.sections[n].items[i]??{},this.t("newReadingRow")):e==="mode"?this.itemTitle(this.draft??this.modes[i]??{},this.t("newMode")):this.t(e)}link(e,n,i,a){let r=f("button","content-link",e);r.dataset.focus=this.routeKey(i),r.onclick=()=>this.open(i);let o=f("span","content-label",r);typeof n=="function"?this.bind(o,n):T(o,n),a&&this.bind(f("small","",r),a),r.append(K("mdi:chevron-right"))}group(e,n,i){let a=f("section","content-group",e),r=f("div","content-group-heading",a);if(this.bind(f("h3","",r),n),!i)return f("div","content-list",a);let o=f("button","content-edit-group",r);return o.dataset.focus=this.routeKey(i),o.append(K("mdi:tune-variant")),this.updates.push(()=>{let s=(this.host._language?"Edit ":"Modifier ")+n();o.title=s,o.setAttribute("aria-label",s)}),o.onclick=()=>this.open(i),f("div","content-list",a)}add(e,n,i,a){let r=this.host._button(e,this.t(n),i);r.prepend(K("mdi:plus")),r.className="content-add",r.dataset.focus=a}detailsList(e){this.sections.forEach((n,i)=>{let a=this.group(e,()=>this.sectionName(i),{page:"section",section:i});n.items.forEach((r,o)=>{this.link(a,()=>this.itemTitle(r,this.t("row")+" "+(o+1)),{page:"row",section:i,index:o},()=>{let s=this.host._hass.states?.[r.entity],l=r.unit??(!r.attribute&&s?.attributes.unit_of_measurement),c=r.precision??(l?this.config.precision??1:void 0);return[l,c==null?"":c+(this.host._language?" dp":" déc."),!l&&c==null?r.entity?r.attribute||this.t("state"):this.actionSummary(r.tap_action):""].filter(Boolean).join(" · ")})}),this.add(a,"addReadingRow",()=>this.open({page:"row",section:i,index:n.items.length}),"add-row-"+i)}),this.add(e,"addReadingSection",()=>this.open({page:"section",section:this.sections.length},void 0,{...this.config,sections:[...this.sections,{items:[]}]}),"add-section")}actionSummary(e){let n=typeof e=="string"?e:e?.action;return!n||n==="none"?"":zt[n]?this.t(n):this.t("actions")}thermostatList(e){let n=f("div","content-list",e);this.link(n,this.t("setpoint"),{page:"setpoint"},()=>this.t(this.config.variant==="dial"?"dial":"ruler")),this.link(n,this.t("mode_badge"),{page:"mode_badge"},()=>this.actionSummary(this.config.mode_badge?.tap_action)||this.itemTitle({entity:this.config.automation_entity},this.config.mode_badge?.state?this.t("computed"):""));let i=this.group(e,()=>this.t("modes"),{page:"modes"});this.modes.forEach((a,r)=>this.link(i,()=>this.itemTitle(a,this.t("mode")+" "+(r+1)),{page:"mode",index:r},()=>a.state)),this.add(i,"addMode",()=>this.open({page:"mode",index:this.modes.length}),"add-mode")}withSection(e){return{...this.config,sections:Pi(this.sections,this.route.section,e)}}sectionForm(e){let{section:n}=this.route,i=()=>this.sections[n],a=o=>{o.name||delete o.collapsible,this.host._emit(this.withSection(o))};this.host._form(e,["name",rc,"icon","color"],i,a,{name:this.t("sectionName")});let r=f("div","",e);this.host._form(r,["collapsible"],i,a),this.updates.push(()=>{r.hidden=!i().name}),this.controls(e,()=>this.sections,n,o=>({...this.config,sections:o}),"add-section")}rowForm(e){let{section:n,index:i}=this.route,a=()=>this.sections[n],r=()=>this.draft??a().items[i]??{},o=d=>this.withSection({...a(),items:d}),s=d=>{if(!Zn(d)){this.draft=d,this.host._render();return}this.draft=void 0,this.host._emit(o(Pi(a().items,i,d)))};this.host._form(e,["entity","name"],r,s);let l=f("div","",e);T(f("h4","",l),this.t("format")),this.host._form(l,["attribute","state","color"],r,s);let c=f("div","",l);this.host._form(c,["unit","precision","fixed_precision"],r,s),this.updates.push(()=>{let d=r();l.hidden=!d.entity&&!d.tap_action&&d.state==null&&!d.color&&!d.attribute,c.hidden=d.entity?.startsWith("binary_sensor.")&&!d.attribute&&d.unit==null&&d.precision==null&&!d.fixed_precision}),this.host._form(e,["tap_action"],r,s),this.controls(e,()=>a().items,i,o,"add-row-"+n)}modeForm(e){let{index:n}=this.route,i=()=>this.draft??this.modes[n]??{},a=r=>({...this.config,mode_buttons:r});this.host._form(e,["name","state","tap_action"],i,r=>{if(n===this.modes.length&&!(r.name&&r.state!=null&&r.tap_action)){this.draft=r,this.host._render();return}this.draft=void 0,this.host._emit(a(Pi(this.modes,n,r)))},{state:this.t("mode_value")}),this.controls(e,()=>this.modes,n,a,"add-mode")}controls(e,n,i,a,r,o=()=>n().map((s,l)=>l)){let s=f("div","content-tools",e),l=p=>{let x=[...n()],b={...this.route};if(p){let g=o(),v=g[g.indexOf(i)+p];[x[i],x[v]]=[x[v],x[i]],b.page==="section"?b.section=v:b.index=v}else x.splice(i,1);this.open({page:"content"},p?this.routeKey(b):r,a(x))},c=this.host._button(s,this.t("up"),()=>l(-1),{disabled:i===0}),d=this.host._button(s,this.t("down"),()=>l(1)),h=this.host._button(s,this.t("remove"),()=>l(0)),m=this.host._button(s,this.t("cancelReading"),()=>this.open({page:"content"},r));this.updates.push(()=>{let p=n().length;c.hidden=d.hidden=h.hidden=i===p;let x=o();c.disabled=i===x[0],d.disabled=i===x.at(-1),m.hidden=i!==p})}};var Xr={path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],mode:["Mode éclairage","Light mode"],palette:["Palette","Palette"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],scenes:["Scènes","Scenes"],addScene:["Ajouter une scène","Add a scene"],newScene:["Nouvelle scène","New scene"],brightness_style:["Style du curseur","Slider style"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},Yr=(t,e,n)=>[t,e,n],Wt=(...t)=>t.map(e=>Array.isArray(e)?Yr(...e):Yr(e,e,e)),Zr={media_layout:Wt(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),brightness_style:Wt(["solid","Barre pleine","Filled bar"],["graduated","Réglette graduée","Graduated ruler"]),mode:Wt(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["scene_grid","Grille de scènes à pastilles","Scene swatch grid"],["animation","Animation","Animation"])};function ji(t,e){switch(t){case"room":return["room_control_columns"];case"panel":return e.entity?.startsWith("media_player.")?e.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",Wt(["classic","Classique","Classic"],["strip","Bandeau","Strip"],["room_header","En-tête de pièce","Room header"])],"information"];case"header":return[["variant",Wt(["page","Page","Page"],["section","Section","Section"])]];case"hue":return["mode",...{light:["light_reading"],brightness:["brightness_style"],scene:["palette","selection_entity","selection_light"],scene_grid:["selection_entity","selection_light"]}[e.mode??"light"]??[]];default:return[]}}var Qr=(t,e)=>t===e||JSON.stringify(t)===JSON.stringify(e),Ri=t=>!!(t&&typeof t=="object"&&!Array.isArray(t)),En=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t),sc=(t,e)=>Object.hasOwn(t??{},e),Fi=t=>t==null||t==="",Bi={text:{}},Oi={entity:{}},$t={boolean:{}},Ii={ui_action:{}},ut=(t,e,n=1)=>({number:{mode:"box",...t==null?{}:{min:t},...e==null?{}:{max:e},step:n}}),zn=(t,e=!1)=>({choices:t,multiple:e}),ce=(t,e,n,i=Bi,a={})=>({name:t,fr:e,en:n,selector:i,...a});function Et(t,e,n,i,a){return{id:t,fr:e,en:n,scope:i,fields:a}}var Vt=[],lc=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],eo=[ce("enabled","Afficher cet emplacement","Show this slot",$t,{kind:"slot_enabled"}),ce("primary_entity","Entité principale","Primary entity",Oi,{key:"primary",kind:"entity_src"}),ce("secondary_entity","Entité secondaire","Secondary entity",Oi,{key:"secondary",kind:"entity_src"})],to=[ce("name","Nom","Name"),ce("icon","Icône","Icon",{icon:{}}),ce("color","Couleur","Color"),ce("primary_unit","Unité principale","Primary unit"),ce("primary_precision","Décimales de la valeur principale","Primary decimals",ut(0,6))],no=[ce("primary_text","Valeur principale en texte ou modèle","Primary text or template",Bi,{key:"primary",kind:"text_src"}),ce("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",Bi,{key:"secondary",kind:"text_src"}),ce("invert_flow","Inverser le sens du flux","Reverse flow direction",$t,{fallback:!1}),ce("animate","Animer les reflets","Animate reflections",$t,{fallback:!0}),ce("deadband","Seuil minimal d’animation","Animation deadband",ut(0,null,"any")),ce("tap_action","Appui sur le bloc","Slot tap action",Ii),ce("primary_tap_action","Appui sur la valeur principale","Primary tap action",Ii),ce("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",Ii)];function Mn(t){switch(t){case"flow":return[Et("appearance","","",Vt,[ce("height","Hauteur à trois rangées (px)","Three-row height (px)",ut(280,600))]),...lc.map(([e,n],i)=>Et("slot"+(i+1),i+1+" · "+e,i+1+" · "+n,["slots",String(i+1)],[...eo,...to,...no]))];case"weather":return[Et("main","","",Vt,[ce("presentation","Présentation météo","Forecast display",zn([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),ce("forecast_type","Période","Forecast type",zn([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),ce("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:e=>(e.presentation??"strip")==="strip"})]),Et("appearance","","",Vt,[ce("count","Nombre de prévisions","Number of forecasts",ut(1,12)),ce("precision","Décimales des prévisions","Forecast decimals",ut(0,1)),ce("strip_height","Hauteur du bandeau (px)","Strip height (px)",ut(40,140),{when:e=>(e.presentation??"strip")==="strip"}),ce("show_current","Conditions actuelles","Current conditions",zn([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:e=>(e.presentation??"strip")!=="strip"}),ce("show_details","Afficher le détail sélectionné","Show selected forecast detail",$t,{fallback:!0,when:e=>(e.presentation??"strip")!=="strip"})])];case"wind_rose":return[Et("main","","",Vt,[ce("speed_entity","Entité de vitesse du vent","Wind speed entity",Oi),ce("hours","Période initiale","Initial period",zn([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24})]),Et("appearance","","",Vt,[ce("show_period_buttons","Afficher les boutons de période","Show period buttons",$t,{fallback:!0}),ce("max_size","Diamètre maximal (px)","Maximum diameter (px)",ut(120,720))])];default:return[]}}function io(t,e){return e.reduce((n,i)=>n?.[i],t)}function ao(t,e){return io(t,e)??{}}function ro(t,e,n){if(!e.length)return n;let[i,...a]=e,r=ro(t?.[i],a,n),o=Array.isArray(t)||typeof i=="number"?[...Array.isArray(t)?t:[]]:{...t};return r===void 0&&!Array.isArray(o)?delete o[i]:o[i]=r,o}function cc(t,e,n){let i=t[e.key??e.name];switch(e.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return En(i)?i:void 0;case"text_src":return En(i)?void 0:i;case"numeric_choice":return String(i??e.fallback);default:return i??e.auto??e.fallback}}function oo(t,e){let n={},i=ao(t,e.scope);for(let a of e.fields){if(a.when&&!a.when(t))continue;let r=cc(i,a,io(t,e.scope)!=null);r!==void 0&&(n[a.name]=r)}return n}function dc(t,e,n){let i=oo(t,e),a={...ao(t,e.scope)},r=!1;for(let s of e.fields){if(s.when&&!s.when(t))continue;let l=s.key??s.name,c=n[s.name];if(Qr(i[s.name],c)||!sc(n,s.name)&&(s.fallback!==void 0||s.auto||["tri","slot_enabled"].includes(s.kind)))continue;let d=c;s.kind==="tri"?d=c==="yes"?!0:c==="no"?!1:void 0:s.kind==="numeric_choice"?d=Fi(c)?void 0:Number(c):s.auto&&c===s.auto&&(d=void 0),s.kind==="entity_src"&&!En(d)&&(d=void 0),!(s.kind==="text_src"&&Fi(d)&&En(a[l]))&&(Fi(d)?delete a[l]:a[l]=d,r=!0)}if(!r)return t;Ri(a)&&!Object.keys(a).length&&(a=void 0);let o=ro(t,e.scope,a);return e.scope.length&&Ri(o[e.scope[0]])&&!Object.keys(o[e.scope[0]]).length&&delete o[e.scope[0]],Qr(t,o)?t:o}function uc(t,e){let n=t.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,a,r])=>({value:i,label:e==="fr"?a:r}))}}),{name:t.name,label:t[e],selector:n}}var qi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(e){this._value=e,this.render()}get value(){return this._value}set hass(e){this._hass=e,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let e=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=ze(this._value);if(this.layout!==n||this.language!==e){this.layout=n,this.language=e,this.groups=[];let i=document.createElement("style");i.textContent=at,this.shadowRoot.replaceChildren(i);let a=this.getAttribute("section")??"main",r=Mn(n).find(o=>o.id===a);if(r&&n==="flow"&&a!=="appearance"){let o=document.createElement("section");this.shadowRoot.append(o),this.groups.push({sec:{...r,fields:eo},parent:o});for(let[s,l]of[[["Apparence","Appearance"],to],[["Flux et actions","Flow and actions"],no]]){let c=document.createElement("details"),d=document.createElement("summary");d.textContent=s[e==="fr"?0:1],c.append(d),this.shadowRoot.append(c),this.groups.push({sec:{...r,fields:l},parent:c})}}else r&&this.groups.push({sec:r,parent:this.shadowRoot})}for(let i of this.groups)this.refreshSection(i)}refreshSection(e){let{sec:n,parent:i}=e;if(!e.form){let l=document.createElement("ha-form");l.computeLabel=c=>c.label,l.addEventListener("value-changed",c=>{if(c.target!==l||(c.stopPropagation(),!Ri(c.detail?.value)))return;let d=dc(this._value,n,c.detail.value);d!==this._value&&(this._value=d,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:d},bubbles:!0,composed:!0})))}),i.append(l),e.form=l}let a=e.form,r=n.fields.filter(l=>!l.when||l.when(this._value)),o=r.map(l=>l.name).join("|");o!==e.schemaKey&&(a.schema=r.map(l=>uc(l,this.language)),e.schemaKey=o);let s=oo(this._value,n);a.hass=this._hass,nt(a,s)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",qi);var so=["weather","wind_rose","flow"],pc=["compact","square","header","room","panel","navigation","activities"],mc={gaugeSource:["Mesure et échelle","Reading and scale"],valueFormat:["Valeurs et libellés","Values and labels"],colors:["Couleurs et icône","Colors and icon"],buttonLayout:["Disposition des commandes","Control layout"],reading:["Mesure","Reading"],slots:["Emplacements","Slots"],emptySlot:["Inactif","Inactive"],printerProgress:["Suivi de l’impression","Print progress"],printerReadings:["Températures et couche","Temperatures and layer"],printerAms:["Filaments AMS","AMS filaments"]},lo={cover:["Volet","Cover"],humidifier:["Humidificateur","Humidifier"],weather:["Entité météo","Weather entity"],wind_rose:["Entité de direction du vent","Wind direction entity"],printer:["État de l’impression","Print status"]},Di={range:["entity","min","max","step","unit","label","end_value","color"],fill:["enabled","reference_entity","max"],icon_actions:["label","tap_action","hold_action","double_tap_action"]},co=new Set(["show_icon","icon_color","icon_opacity","dim_unavailable_icon","color","icon_rgb","color_background","border_color","metric_icon"]),Ln=t=>typeof t=="string"?{entity:t}:t??{},Nn=class extends Cn{build(e,n,i,a){super.build(e,n,r=>mc[r]?.[this.host._language]??i(r),a)}get sceneGrid(){return this.kind==="hue"&&this.config.mode==="scene_grid"}get listKey(){return this.sceneGrid||["navigation","activities"].includes(this.kind)?"items":"sub_buttons"}get items(){return this.config[this.listKey]??[]}indices(){return this.items.map((e,n)=>n).filter(e=>this.kind!=="room"||!Ke(this.items[e]))}get item(){return this.draft??Ln(this.items[this.route.index])}itemLabels(){return this.sceneGrid?["scenes","addScene","newScene"]:this.kind==="activities"?["items","addItem","newItem"]:this.kind==="navigation"?["links","addLink","newLink"]:["sub_buttons","addSub","newSub"]}structure(e){let n=this.structureParts(e);if(["thermostat","details"].includes(e))return JSON.stringify(n);let i=this.config,{page:a,index:r}=this.route,o=a==="content",s=e==="room"&&(o||a==="measurements")?(i.sub_buttons??[]).map(Ke):null,l=a==="item"?this.draft??Ln((i.items??i.sub_buttons)?.[r]):{};return JSON.stringify([...n,o&&(i.items??i.sub_buttons)?.length,o&&e==="gauge"&&i.information?.length,s,i.mode,i.media_layout,i.entity?.startsWith("media_player."),e==="header"&&!!i.entity,i.variant==="strip",!!(i.image||i.illustration),/\{[{%#]/.test(i.icon),/\{[{%#]/.test(l.icon),a==="item"&&e==="navigation"&&!!l.tap_action&&l.tap_action.action!=="navigate"])}overview(e){let n=this.kind,i=this.config;if(["details","thermostat"].includes(n)){super.overview(e);return}if(n==="printer"){this.rootForm(e,["entity","job_entity","camera_entity"],{entity:lo.printer[this.host._language]});let r=[["printerProgress",["stage_entity","progress_entity","remaining_time_entity","end_time_entity","elapsed_time_entity","start_time_entity","filament_weight_entity"]],["printerReadings",["nozzle_entity","nozzle_target_entity","bed_entity","bed_target_entity","chamber_entity","chamber_target_entity","layer_entity","total_layers_entity"]],["printerAms",["ams_humidity_entity","ams_tray_entities"]]];for(let[o,s]of r)this.rootForm(this.host._details(e,this.t(o),o),s);this.detailsList(e);return}let a=[];if(!this.sceneGrid&&!["activities","navigation","flow","gauge"].includes(n)&&(n!=="header"||i.entity)&&a.push("entity"),n==="header"&&a.push("name"),n==="cover"&&a.push(["variant",[["ruler","Réglette","Ruler"],["illustrated","Volet illustré","Illustrated cover"]]]),n==="humidifier"&&a.push("light_entity"),n==="compact"&&a.push("compact_mode","controls"),n==="square"&&a.push("square_mode"),n!=="room"&&a.push(...ji(n,i)),a.length&&this.rootForm(e,a,{entity:lo[n]?.[this.host._language]}),(n==="weather"||n==="wind_rose")&&this.dataForm(e,"main"),n==="flow"){let r=this.group(e,()=>this.t("slots"));for(let o of Mn(n).filter(s=>s.scope.length)){let s=o[this.host._language?"en":"fr"],l=()=>this.config.slots?.[o.scope[1]];this.link(r,()=>this.itemTitle({name:l()?.name},s),{page:"slot",index:Number(o.scope[1])},()=>!l()||l().enabled===!1?this.t("emptySlot"):l().name?s:l().primary)}}if(n==="gauge"){let r=f("div","content-list",e);this.link(r,this.t("gaugeSource"),{page:"gaugeSource"},()=>i.entity),this.link(r,this.t("badge"),{page:"badge"},()=>i.badge?.entity);let o=this.group(e,()=>this.t("gaugeReadings")),s=i.information??[];s.forEach((l,c)=>this.link(o,()=>this.itemTitle(l,this.t("reading")+" "+(c+1)),{page:"reading",index:c})),s.length<3&&this.add(o,"addReading",()=>this.open({page:"reading",index:s.length}),"add-reading"),this.detailsList(e)}if(n==="room"||n==="cover"||n==="compact"){let r=f("div","content-list",e),o=n==="room"?["measurements"]:n==="cover"?["mode_badge"]:["buttonLayout",...Object.keys(Di)];for(let s of o)this.link(r,this.t(s),{page:s})}if(pc.includes(n)||this.sceneGrid||n==="hue"&&i.mode==="animation"){let[r,o,s]=this.itemLabels(),l=this.group(e,()=>this.t(r));for(let c of this.indices()){let d=()=>Ln(this.items[c]);this.link(l,()=>this.itemTitle(d(),this.t(s)),{page:"item",index:c},()=>this.kind==="navigation"&&d().tap_action?.action==="navigate"?d().tap_action.navigation_path:this.actionSummary(d().tap_action))}this.add(l,o,()=>this.open({page:"item",index:this.items.length}),"add-item")}}appearance(e){let n=this.kind,i=this.config;if(["details","thermostat"].includes(n)){super.appearance(e);return}if(n==="printer"){this.rootForm(e,["name","icon"]);return}let a=Jr(n,i),r=[];n!=="header"&&r.push("name"),!so.includes(n)&&!["activities","navigation"].includes(n)&&!this.sceneGrid&&!(n==="hue"&&i.mode==="scene")&&r.push("icon"),["cover","gauge"].includes(n)&&r.push("subtitle"),n==="activities"&&r.push("hide_empty"),n==="room"&&r.push(...ji(n,i)),n==="square"&&r.push("auto_height"),n==="compact"&&r.push("value_style"),n==="gauge"&&r.push("show_name","color","sections_position"),r.push("alert_badge");let o=a.filter(s=>s!=="color_thresholds");if(o.length<=8)this.rootForm(e,[...r,...o]);else{this.rootForm(e,r);for(let[s,l]of[["colors",o.filter(c=>co.has(c))],["valueFormat",o.filter(c=>!co.has(c))]])l.length&&this.rootForm(this.host._details(e,this.t(s),s),l)}if(a.includes("color_thresholds")){let s=f("div","content-list",e);this.link(s,this.t("color_thresholds"),{page:"color_thresholds",from:"appearance"})}so.includes(n)&&this.dataForm(e,"appearance")}dataForm(e,n){this.host._component(e,"signature-data-editor").setAttribute("section",n)}pageTitle(){let{page:e,index:n}=this.route;if(e==="item")return this.itemTitle(this.item,this.t(this.itemLabels()[2]));if(e==="reading")return this.itemTitle(this.draft??this.config.information?.[n]??{},this.t("newReading"));if(e==="slot"){let i=Mn("flow").find(a=>a.id==="slot"+n);return this.itemTitle({name:this.config.slots?.[n]?.name},i[this.host._language?"en":"fr"])}return super.pageTitle()}pageForm(e,n){let i=()=>this.config,a=r=>this.host._emit(r);if(Object.hasOwn(Di,n)){this.host._nested(e,n,i,a,Di[n]);return}if(n==="actions"&&this.kind==="printer"){this.rootForm(e,["pause_action","resume_action","stop_action","light_entity"]);return}switch(n){case"slot":this.dataForm(e,"slot"+this.route.index);break;case"measurements":this.measurementsForm(e);break;case"item":this.itemForm(e);break;case"reading":this.readingForm(e);break;case"gaugeSource":this.rootForm(e,["entity","attribute","unit","precision","label"]),this.host._gaugeBounds(e,i,a);break;case"badge":this.host._nested(e,"badge",i,a,["entity","name","color","tap_action"]);break;case"buttonLayout":this.rootForm(e,["commands_only","presence_indicators","control_layout","sub_button_layout","sub_button_columns","sub_buttons_position","flat_button_padding"]);break;case"color_thresholds":this.host._thresholds(e,i,a);break;default:super.pageForm(e,n)}}measurementsForm(e){for(let n of["temperature_entity","humidity_entity"]){let i=f("section","content-group",e);this.rootForm(i,[n]),this.items.forEach((a,r)=>{if(Ke(a)!==n)return;let o=()=>Ln(this.items[r]);this.items.filter(s=>Ke(s)===n).length>1&&T(f("h4","",i),this.itemTitle(a,this.t(n)+" "+(r+1))),this.host._form(i,["show_state","icon","tap_action","hold_action","double_tap_action"],o,s=>{let l=[...this.items];l[r]=s,this.host._emit({...this.config,sub_buttons:l})})})}}itemForm(e){let{index:n}=this.route,i=r=>({...this.config,[this.listKey]:r}),a=r=>{if(this.kind==="activities"&&!r.entity||this.sceneGrid&&!/^scene\.[a-z0-9_]+$/.test(r.entity)){this.draft=r,this.host._render();return}this.draft=void 0;let o=[...this.items];o[n]=r,this.host._emit(i(o))};this.sceneGrid?this.host._form(e,["entity","name","palette","tap_action","hold_action","double_tap_action"],()=>this.item,a):this.host._itemFields(e,this.kind,()=>this.item,a),this.controls(e,()=>this.items,n,i,"add-item",()=>this.indices())}readingForm(e){let{index:n}=this.route,i=()=>this.config.information??[],a=()=>this.draft??i()[n]??{},r=o=>({...this.config,information:o});this.host._form(e,["entity","name","attribute","unit","precision","fixed_precision","tap_action"],a,o=>{if(!/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(o.entity??"")){this.draft=o,this.host._render();return}this.draft=void 0;let s=[...i()];s[n]=o,this.host._emit(r(s))}),this.controls(e,i,n,r,"add-reading")}};function Mt(t){if(typeof t!="string"||!/^[0-9]*$/.test(t))throw new Error("Invalid numeric PIN");let e=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(t,o=>o.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(a/2**(8*o))&255);let r=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let g=0;g<16;g++){let v=o+g*4;s[g]=i[v]<<24|i[v+1]<<16|i[v+2]<<8|i[v+3]}for(let g=16;g<64;g++){let v=s[g-15],k=s[g-2],A=r(v,7)^r(v,18)^v>>>3,M=r(k,17)^r(k,19)^k>>>10;s[g]=s[g-16]+A+s[g-7]+M>>>0}let[l,c,d,h,m,p,x,b]=n;for(let g=0;g<64;g++){let v=r(m,6)^r(m,11)^r(m,25),k=m&p^~m&x,A=b+v+k+e[g]+s[g]>>>0,M=r(l,2)^r(l,13)^r(l,22),C=l&c^l&d^c&d,S=M+C>>>0;b=x,x=p,p=m,m=h+A>>>0,h=d,d=c,c=l,l=A+S>>>0}[l,c,d,h,m,p,x,b].forEach((g,v)=>{n[v]=n[v]+g>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var hc={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function fc(t,e){let n={...t&&typeof t=="object"?t:{},...e};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=Mt(String(n.code))),delete n.code,delete n.new_code,n}function uo(t,e){let n=new Map(t.map(i=>[i.value,i]));for(let i of e)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var po=t=>Array.isArray(t)?t.map(String):[],Wi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(e){this._input&&this._value?.code_hash!==e?.code_hash&&(this._input.value=""),this._value=e,this._render()}set cardConfig(e){this._cardConfig=e,this._render()}set hass(e){this._hass=e,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let e=document.createElement("ha-form");e.computeLabel=c=>c.label,e.addEventListener("value-changed",c=>{if(c.stopPropagation(),c.target!==e)return;let d={},h=Ct(e);for(let m of e.schema){let p=m.name,x=c.detail.value[p]??(m.selector.select?.multiple?[]:h[p]);JSON.stringify(x)!==JSON.stringify(h[p])&&(d[p]=x)}Object.keys(d).length&&this._emit(d)}),this._form=e;let n=document.createElement("label"),i=document.createElement("span"),a=document.createElement("input");a.type="password",a.autocomplete="new-password",a.inputMode="numeric",a.addEventListener("input",()=>this._updateCode()),n.append(i,a);let r=document.createElement("button");r.type="button",r.addEventListener("click",()=>{if(!/^[0-9]+$/.test(a.value))return;let c=Mt(a.value);a.value="",this._emit({code_hash:c})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,r,o);let l=document.createElement("style");l.textContent=at+`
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
    `,this.shadowRoot.append(l,e,s),Object.assign(this,{_controls:s,_input:a,_inputLabel:i,_save:r,_status:o})}_emit(e){this._value=fc(this._value,e),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let e=this._hass,n=e.user?.id;if(this._connection===e.connection&&this._user===n&&this._admin===e.user?.is_admin||(this._connection=e.connection,this._user=n,this._admin=e.user?.is_admin,this._users=[],!this._admin||!e.callWS))return;let i=e.connection;e.callWS({type:"config/auth/list"}).then(a=>{this._connection!==i||this._user!==n||!this._admin||(this._users=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{})}_updateCode(){let e=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=e?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:e?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let e=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",a=this._words=hc[i],r=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:a.enabled,selector:{boolean:{}}}],s={enabled:r};if(r){this._loadUsers();let c=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:a.scope,selector:{select:{options:[{value:"card",label:a.card},{value:"sub_buttons",label:a.buttons}]}}}),s.scope=c,c==="sub_buttons"){let m=this._cardConfig||{},p=m.type==="custom:signature-thermostat"?m.mode_buttons:m.sub_buttons??m.items,b=(Array.isArray(p)?p:[...p?.main||[],...p?.bottom||[]]).flatMap(g=>g?.buttons??g?.group??[g]).map((g,v)=>{let k=typeof g=="string"?g:g?.entity,A=g?.name||this._hass.states?.[k]?.attributes?.friendly_name||k||a.button;return{value:String(v+1),label:v+1+" · "+A}});s.sub_buttons=po(n.sub_buttons),o.push({name:"sub_buttons",label:a.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:uo(b,s.sub_buttons)}}})}let d=this._hass.user,h=this._users?.length?this._users:d?.id?[{value:d.id,label:d.name||d.id}]:[];s.users=po(n.users),o.push({name:"users",label:a.users,selector:{select:{multiple:!0,custom_value:!0,options:uo(h,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,e.schema=o),nt(e,s),e.hass=this._hass,this._controls.hidden=!r,r||(this._input.value=""),this._inputLabel.textContent=a.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",Wi);var gc={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},Hi=(t,e)=>JSON.stringify(t)===JSON.stringify(e);function Ne(t,e,n){return{name:t,label:e,selector:n}}var mo=t=>({select:{options:t}}),ho={ui_action:{default_action:"none"}},Vi=t=>({number:{min:t,max:86400,mode:"box",unit_of_measurement:"s"}});function xo(t,e,n){let i=new Map(e.map(a=>[a.value,a]));for(let a of Array.isArray(n)?n:[])i.has(a)||i.set(a,{value:a,label:a});return Ne("users",t.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function bc(t,e,n){let i=[Ne("enabled",e.rule_enabled,{boolean:{}}),Ne("name",e.name,{text:{}}),xo(e,n,t.users),Ne("trigger",e.trigger,mo(["template","event","idle"].map(a=>({value:a,label:e[a]}))))];return t.trigger==="template"&&i.push(Ne("template",e.template,{template:{}}),Ne("on_change",e.on_change,{boolean:{}}),Ne("fire_on_load",e.fire_on_load,{boolean:{}})),t.trigger==="event"&&i.push(Ne("event_type",e.event_type,{text:{}}),Ne("event_data",e.event_data,{object:{}})),t.trigger==="idle"&&i.push(Ne("seconds",e.seconds,Vi(1))),i.push(Ne("action",e.action,ho),Ne("delay",e.delay,Vi(0)),Ne("return_after",e.return_after,Vi(0))),t.trigger==="template"&&i.push(Ne("return_on_false",e.return_on_false,{boolean:{}})),(Number(t.return_after)>0||t.return_on_false||t.return_action||t.return_mode==="action")&&(i.push(Ne("return_mode",e.return_mode,mo([{value:"previous",label:e.previous},{value:"action",label:e.custom}]))),yo(t)==="action"&&i.push(Ne("return_action",e.return_action,ho))),i}function yo(t){return t.return_mode==="previous"?"previous":t.return_mode==="action"||t.return_action?"action":"previous"}function fo(t,e,n,i){Hi(t.schema,n)||(t.schema=n);let a={};for(let{name:r}of n)i[r]!==void 0&&(a[r]=i[r]);nt(t,a),t.hass=e}function go(t){let e=document.createElement("ha-form");return e.computeLabel=n=>n.label,e.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==e||!n.detail?.value)return;let i={},a=Ct(e);for(let{name:r}of e.schema){let o=n.detail.value[r];Hi(o,a[r])||(i[r]=o)}Object.keys(i).length&&t(i)}),e}function bo(t,e){let n={...t};for(let[i,a]of Object.entries(e))a===void 0||a===""||a===null?delete n[i]:n[i]=a;return n}var $i=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(e){this._value=e,this._render()}set hass(e){this._hass=e,this._render()}connectedCallback(){this._render()}_emit(e){Hi(this._value,e)||(this._value=e,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:e},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(e){this._emit({...this._value,rules:e})}_build(){let e=document.createElement("style");e.textContent=at,this._global=go(n=>this._emit(bo(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(e,this._global,this._list,this._add)}_createRow(){let e=document.createElement("details"),n=document.createElement("summary"),i={row:e,summary:n};i.form=go(r=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=bo(o[s],r),this._updateRules(o))});let a=document.createElement("div");a.className="tools";for(let r of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let c=l+(r==="up"?-1:1);r==="remove"?s.splice(l,1):c>=0&&c<s.length&&([s[l],s[c]]=[s[c],s[l]]),this._updateRules(s),r!=="remove"&&(i.row.open=!1,this._rows[c].row.open=!0,this._rows[c].summary.focus())}),a.append(o),i[r]=o}e.append(n,i.form,a),this._list.append(e),this._rows.push(i)}_loadAccounts(){let{user:e,connection:n,callWS:i}=this._hass;this._identity===e?.id&&this._admin===e?.is_admin&&this._connection===n||(Object.assign(this,{_identity:e?.id,_admin:e?.is_admin,_connection:n}),this._accounts=e?.id?[{value:e.id,label:e.name||e.id}]:[],!(!e?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(a=>{this._identity!==e.id||this._connection!==n||!this._admin||(this._accounts=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let e=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=gc[e],i=!!this._value&&this._value.enabled!==!1,a=[Ne("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),a.push(xo(n,this._accounts,this._value.users))),fo(this._global,this._hass,a,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let r=this._rules();for(;this._rows.length<r.length;)this._createRow();for(;this._rows.length>r.length;)this._rows.pop().row.remove();r.forEach((o,s)=>{let l=o||{},c=this._rows[s];c.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let d of["up","down","remove"])c[d].textContent=n[d];c.up.disabled=s===0,c.down.disabled=s===r.length-1,fo(c.form,this._hass,bc(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:yo(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",$i);var Xe=(t,e)=>t===e||JSON.stringify(t)===JSON.stringify(e),rt=t=>t!==null&&typeof t=="object"&&!Array.isArray(t),Gi=t=>typeof t=="string"&&/\{[{%#]/.test(t);function xc(t,e,n){return typeof t.name=="string"&&t.name.trim()&&!Gi(t.name)?t.name:e.states?.[t.entity]?.attributes.friendly_name||t.entity||n}var Ui=t=>typeof t=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(t),ko=/^(secondary|value_secondary)_(entity|text)$/,Ao=["off","idle","standby","unknown","unavailable"],yc=[{condition:"state",state_not:Ao}];function So(t){return t?.length?Xe(t,yc)?"active":Xe(t,[{condition:"state",state:"on"}])?"on":Xe(t,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function Co(t){return t.illustration!==void 0?"illustration":"image"}function jn(t,e){let n=e.match(ko);if(n){let i=t[n[1]];return rt(i)?i[n[2]]:n[2]==="entity"===Ui(i)?i:void 0}switch(e){case"alert_badge":return t.alert_manager!==!1&&t.alert_manager?.show_badge!==!1;case"image_url":{let i=t[Co(t)];return rt(i)?i.image:i}case"destination_mode":return t.tap_action&&t.tap_action.action!=="navigate"?"action":"navigate";case"path":return t.tap_action?.action==="navigate"?t.tap_action.navigation_path:void 0;case"temperature_entity":case"humidity_entity":return Pr(t,e);case"show_state":return t.show_state??(Ke(t)?!0:void 0);case"variant":{let i=ze(t);return i==="thermostat"?t.variant==="dial"?"dial":"ruler":i==="cover"?t.variant==="illustrated"?"illustrated":"ruler":i==="panel"?["strip","room_header"].includes(t.variant)?t.variant:"classic":t.variant??(i==="header"?"page":"classic")}case"layout":return t.layout??"stacked";case"media_layout":return t.media_layout??"classic";case"mode":return t.mode??"light";case"brightness_style":return t.brightness_style??"solid";case"precision":return t.precision??(["gauge","details"].includes(ze(t))?1:void 0);case"min":case"max":return t[e]??(ze(t)==="gauge"?{min:0,max:100}[e]:void 0);case"threshold_background":return t.background!==!1;case"threshold_mode":return t.enabled===!1?"off":t.transition??"smooth";case"header_buttons":case"title_size":return t[e]??"standard";case"control_layout":case"sub_button_layout":return t[e]??"inline";case"art_align":case"light_reading":return t[e]??"default";case"visibility_preset":return So(t.visibility);case"square_mode":return t.controls==="measure"?"measure":"default";case"controls":return t.controls===!1?"none":t.controls??"auto";case"type":case"compact_mode":return t[e]??"default";case"value_style":return t[e]??"text";case"dim_unavailable_icon":return t.dim_unavailable_icon??t.icon_opacity_unavailable!=null;case"show_spool_color":return t.show_spool_color??!!t.secondary_swatch_attribute;case"control":return t[e]??"auto";default:return t[e]}}function ke(t,e,n){n==null||n===""?delete t[e]:t[e]=n}function vc(t,e,n){if(Xe(jn(t,e),n))return t;let i={...t};switch(e){case"alert_badge":{n===!0&&t.alert_manager===!1?delete i.alert_manager:i.alert_manager={...rt(t.alert_manager)?t.alert_manager:{},show_badge:n};break}case"image_url":{let a=Co(t);rt(t[a])?(i[a]={...t[a]},ke(i[a],"image",n)):ke(i,a,n);break}case"destination_mode":n==="action"?i.tap_action={action:"more-info"}:delete i.tap_action;break;case"path":n?i.tap_action={...t.tap_action,action:"navigate",navigation_path:n}:delete i.tap_action;break;case"secondary_entity":case"secondary_text":case"value_secondary_entity":case"value_secondary_text":{let[,a,r]=e.match(ko),o=t[a];if(!rt(o)&&r==="text"&&!Ui(o))ke(i,a,n);else{let s=rt(o)?{...o}:{};Ui(o)?s.entity=o:o!=null&&!rt(o)&&(s.text=o),ke(s,r,n),ke(i,a,Object.keys(s).length?s:void 0)}break}case"temperature_entity":case"humidity_entity":{let a=t.sub_buttons??[],r=a.findIndex(s=>Ke(s)===e),o=r<0?{css_class:$e[e]}:{...a[r]};ke(o,"entity",n),i.sub_buttons=[...a],r>=0?i.sub_buttons[r]=o:n&&i.sub_buttons.push(o);break}case"threshold_mode":ke(i,"enabled",n==="off"?!1:void 0),n!=="off"&&ke(i,"transition",n==="hard"?"hard":void 0);break;case"threshold_background":ke(i,"background",n===!1?!1:void 0);break;case"value_style":delete i.value_background,ke(i,e,n==="text"?void 0:n);break;case"dim_unavailable_icon":delete i.icon_opacity_unavailable,ke(i,e,n||void 0);break;case"show_spool_color":delete i.secondary_swatch_attribute,delete i.secondary_swatch_empty_attribute,ke(i,e,n||void 0);break;case"layout":ke(i,e,n==="stacked"?void 0:n);break;case"title_size":ke(i,e,n==="large"?n:void 0);break;case"controls":ke(i,e,n==="auto"?void 0:n==="none"?!1:n);break;case"square_mode":ke(i,"controls",n==="measure"?"measure":void 0);break;case"visibility_preset":n==="always"?delete i.visibility:n==="active"?i.visibility=[{condition:"state",state_not:[...Ao]}]:(n==="on"||n==="playing")&&(i.visibility=[{condition:"state",state:n}]);break;default:ke(i,e,n)}return i}function vo(t){let e=t?.color_thresholds;if(e?.enabled!==!0&&e?.transition!=="smooth")return t;let n={...e};return n.enabled===!0&&delete n.enabled,n.transition==="smooth"&&delete n.transition,{...t,color_thresholds:n}}function wc(t){let e={...vo(t)};for(let i of["sub_buttons","information"]){let a=e[i];if(!Array.isArray(a))continue;let r=a.map(vo);r.some((o,s)=>o!==a[s])&&(e[i]=r)}let n=ze(t);return n==="hue"&&t.mode==="scene"&&delete e.color,(n==="square"&&t.show_icon===!1||n==="room"&&t.room_measures_position==="header")&&[t.illustration,t.image].some(a=>rt(a)||typeof a=="string"&&a.length>0&&!Gi(a))&&(n==="square"?delete e.show_icon:delete e.room_measures_position),e}var pt={...Xr,formatValue:["Format de la valeur","Value format"],indicators:["Indicateurs et retour visuel","Indicators and feedback"],badge:["Pastille d’état","Status badge"],gaugeReadings:["Mesures sous la jauge","Readings below the gauge"],readingSections:["Sections","Sections"],readingRows:["Lignes","Rows"],sectionName:["Titre de la section (facultatif)","Section title (optional)"],addReading:["Ajouter une mesure","Add a reading"],addReadingRow:["Ajouter une ligne","Add a row"],addReadingSection:["Ajouter une section","Add a section"],newReading:["Nouvelle mesure","New reading"],newReadingRow:["Nouvelle ligne","New row"],readingSection:["Section","Section"],cancelReading:["Annuler l’ajout","Cancel adding"],gaugeBoundsError:["Le minimum doit être inférieur au maximum.","The minimum must be lower than the maximum."],destination_mode:["Comportement du bouton","Button behavior"],presentation:["Présentation","Presentation"],entity:["Entité","Entity"],automation_entity:["Entité du mode automatique","Automatic mode entity"],name:["Nom","Name"],icon:["Icône","Icon"],variant:["Variante","Variant"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],value_secondary_text:["Texte sous la valeur","Text below the value"],value_secondary_entity:["Entité sous la valeur","Entity below the value"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Bouton dans la tuile","Inline button"],activity_visibility:["Visibilité","Visibility"],attribute:["Attribut (facultatif)","Attribute (optional)"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],advanced:["Options avancées","Advanced options"],measurements:["Mesures","Measurements"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"],mode_buttons:["Boutons de mode","Mode buttons"],addMode:["Ajouter un mode","Add mode"],newMode:["Nouveau mode","New mode"],mode_value:["État correspondant à ce mode","State matching this mode"],mode_badge:["Badge Auto / Manuel","Auto / Manual badge"],state:["État","State"]},zo={...Zr,destination_mode:[["navigate","Ouvrir une destination","Open a destination"],["action","Exécuter une action","Perform an action"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["humidity","Consigne d’humidité","Target humidity"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"],["metrics","Mesures","Measurements"]],value_style:[["text","Texte","Text"],["button","Pastille avec fond","Pill with background"],["button_flat","Pastille sans fond","Pill without background"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function Tn(t,e,n){let i=Ur[t],a=n??zo[t]??i?.options,r;return a?r={select:{mode:"dropdown",options:a.map(([o,s,l])=>({value:o,label:e?l:s}))}}:i?.selector?r=i.selector:t==="text"?r={text:{multiline:!0}}:t==="path"?r={navigation:{}}:t==="entity"||t.endsWith("_entity")?r={entity:{}}:t==="room_control_columns"?r={number:{mode:"box",min:1,max:6,step:1}}:["information","palette"].includes(t)?r={object:{}}:t==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(t)?r={boolean:{}}:t.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:t,label:pt[t]?.[e]??(e?i?.en:i?.fr)??t,selector:r}}var wo=["tap_action","hold_action","double_tap_action"],_c=new Set(["show_background","hover","enabled"]);function _o(t,e){let n=jn(t,e);if(n!==void 0)return n;let i=ze(t);return e==="show_name"?i?!0:!!t.name:e==="show_icon"?i==="square"?!(t.illustration||t.image):void 0:e==="show_state"&&["compact","square","panel"].includes(i)||_c.has(e)?!0:void 0}var Pn;function kc(){return customElements.get("ha-form")?Promise.resolve():(Pn||(Pn=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{Pn=void 0})),Pn)}var Ki;function Ac(){return customElements.get("ha-card-conditions-editor")?Promise.resolve():(Ki??=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"conditional",conditions:[],card:{type:"markdown",content:""}})).constructor.getConfigElement(),!customElements.get("ha-card-conditions-editor"))throw new Error("Conditions editor unavailable")})().finally(()=>{Ki=void 0}),Ki)}var Ji=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[]}setConfig(e){e=Gt(e,ze(e)),Xe(this._config,e)||(this._contentEditor&&(this._structure=void 0),this._contentEditor=void 0,this._rangeDraft=this._gaugeBoundsDraft=void 0),this._config=e,this._render()}set hass(e){let n=(e?.language||e?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=e,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{this._contentEditor?.refresh();for(let{form:i}of this._forms)i.hass=e;this._custom?.forEach(({element:i})=>{i.hass=e}),this._conditionEditors?.forEach(({editor:i})=>{i.hass=e})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,kc().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let e=document.createElement("p");e.setAttribute("role","alert"),e.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(e),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(e){return Xe(this._config,e)||(e=wc(e),Xe(this._config,e))?!1:(this._config=e,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0})),!0)}_details(e,n,i,a){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let o=document.createElement("summary");if(a){let s=document.createElement("ha-icon");s.icon=a,s.setAttribute("aria-hidden","true"),o.append(s)}return o.append(n),r.append(o),e.append(r),r}_form(e,n,i,a,r={}){let o=document.createElement("ha-form");o.hass=this._hass,o.schema=n.map(c=>Array.isArray(c)?Tn(c[0],this._language,c[1]):Tn(c,this._language));let s=i(),l=Nt[ze(s)];for(let c of o.schema)c.name==="entity"&&l&&(c.selector={entity:{filter:[{domain:l}]}}),c.selector.icon&&Gi(s[c.name])&&(c.selector={text:{multiline:!0}});o.computeLabel=c=>r[c.name]??c.label,o.addEventListener("value-changed",c=>{if(c.stopPropagation(),!o.isConnected||c.target!==o||!c.detail?.value)return;let d=i(),h=d;for(let{name:m}of o.schema){let p=_o(d,m),x=c.detail.value[m];x===void 0&&(p===void 0||!Object.hasOwn(Ct(o),m))||p==null&&(x===""||x===!1)||Xe(p,x)||(h=vc(h,m,x))}h!==d&&a(h)}),this._forms.push({form:o,read:i}),e.append(o)}_nested(e,n,i,a,r){let o=()=>i()[n]||{},s=l=>{let c={...i()};ke(c,n,Object.keys(l).length?l:void 0),a(c)};if(n==="range"){let l=()=>this._rangeDraft??o();this._form(e,r,l,c=>{let d=!!c.entity;try{Yt({...i(),range:c})}catch{d=!1}d?(this._rangeDraft=void 0,s(c)):(this._rangeDraft=c,this._render())}),this._button(e,pt.remove[this._language],()=>{this._rangeDraft=void 0,s({}),this._render()})}else this._form(e,r,o,s);return{get:o,update:s}}_thresholds(e,n,i){let{get:a,update:r}=this._nested(e,"color_thresholds",n,i,["threshold_mode","entity","threshold_background"]),o=()=>Array.isArray(a().values)?a().values:[],s=l=>{this._structure=void 0,r({...a(),values:l})};for(let l of o().keys()){let c=document.createElement("section");e.append(c),this._form(c,["value","color"],()=>o()[l],d=>r({...a(),values:o().map((h,m)=>m===l?d:h)})),this._button(c,pt.remove[this._language],()=>s(o().filter((d,h)=>h!==l)),{icon:"mdi:delete-outline"})}this._button(e,this._language?"Add threshold":"Ajouter un seuil",()=>{s([...o(),{}])})}_button(e,n,i,{icon:a,disabled:r}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!r,o.title=n,a){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=a,o.append(s)}else o.textContent=n;return o.addEventListener("click",i),e.append(o),o}_visibility(e,n,i,a,r=!1){let o=this._details(e,pt.activity_visibility[this._language],n+"visibility");if(r){let c=document.createElement("div");o.append(c),this._form(c,["visibility_preset"],i,a),this._contentEditor.updates.push(()=>{c.hidden=So(i().visibility)==="custom"})}let s=!1,l=async()=>{if(!o.open||s)return;s=!0;try{await Ac()}catch{if(o.isConnected){let d=document.createElement("p");d.textContent=this._language?"The conditions editor is unavailable.":"L’éditeur de conditions est indisponible.",o.append(d)}return}if(!o.isConnected)return;let c=document.createElement("ha-card-conditions-editor");c.addEventListener("value-changed",d=>{if(d.target!==c||!Array.isArray(d.detail?.value))return;d.stopPropagation();let h={...i()},m=h.visibility,p=[...d.detail.value];for(let[x,b]of(Array.isArray(m)?m:[m]).entries())b?.condition==="template"&&p.splice(x,0,b);ke(h,"visibility",p.length?p:void 0),a(h)}),o.append(c),this._conditionEditors.push({editor:c,read:i}),this._refreshConditions()};o.addEventListener("toggle",l),l()}_refreshConditions(){for(let{editor:e,read:n}of this._conditionEditors??[]){e.hass=this._hass;let i=n().visibility??n().conditions,a=(Array.isArray(i)?i:i?[i]:[]).filter(r=>r?.condition!=="template");Xe(e.conditions,a)||(e.conditions=structuredClone(a))}}_itemFields(e,n,i,a){let r=i(),o=n==="navigation",s=n==="activities",l=p=>pt[p][this._language],c="item-",d={compact:[["switch","Interrupteur","Switch"],["mode_badge","Badge de mode","Mode badge"],["select","Liste","Select"]],square:[["switch","Interrupteur","Switch"],["badge","Badge","Badge"]],header:[["metric","Mesure","Reading"],["select","Liste","Select"]],room:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]],panel:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]]},h=o?["name","destination_mode",...jn(r,"destination_mode")==="navigate"?["path"]:[],"entity"]:s?["entity","name","control"]:["entity","name",["type",[zo.type[0],...d[n]||[]]],"show_state"];this._form(e,h,i,a);let m=this._details(e,l("appearance"),c+"appearance");if((o||s)&&this._form(m,s?["icon","image_url","secondary_text"]:["icon"],i,a),s&&this._visibility(e,c,i,a,!0),!o&&!s){this._form(m,["icon","show_name","show_icon","show_background","color","icon_color","background",...["compact","header"].includes(n)?["opacity"]:[],...n==="compact"?["group_name","image_url","width","subtitle","border_color",...r.type==="select"?["subtitle_position"]:[]]:[],...n==="panel"?["active","disabled"]:[]],i,a),this._form(this._details(e,l("formatValue"),c+"format"),["attribute","precision","fixed_precision","numeric_only"],i,a),n==="header"&&this._form(this._details(e,l("indicators"),c+"indicators"),["badge_start","badge_end","badge_start_color","badge_end_color","feedback_entity","feedback_seconds","feedback_color"],i,a);let p=this._details(e,Tn("color_thresholds",this._language).label,c+"thresholds");this._thresholds(p,i,a),this._visibility(e,c,i,a)}this._form(this._details(e,l("actions"),c+"actions"),o&&jn(r,"destination_mode")==="navigate"?wo.slice(1):wo,i,a)}_gaugeBounds(e,n,i){let a=document.createElement("div"),r=()=>({...n(),...this._gaugeBoundsDraft});this._form(a,["min","max"],r,o=>{let{min:s=0,max:l=100}=o;if(!Number.isFinite(s)||!Number.isFinite(l)||l<=s||!Number.isFinite(l-s))this._gaugeBoundsDraft={min:o.min,max:o.max},this._render();else{this._gaugeBoundsDraft=void 0;let c={...n()};ke(c,"min",o.min),ke(c,"max",o.max),i(c)}}),this._gaugeBoundsError=document.createElement("p"),this._gaugeBoundsError.setAttribute("role","alert"),this._gaugeBoundsError.className="reading-error",this._gaugeBoundsError.textContent=pt.gaugeBoundsError[this._language],a.append(this._gaugeBoundsError),e.append(a)}_component(e,n,i){let a=document.createElement(n);return a.addEventListener("value-changed",r=>{if(r.target!==a)return;if(r.stopPropagation(),!i){this._emit(r.detail.value);return}let o={...this._config};ke(o,i,r.detail.value),this._emit(o)}),this._custom.push({element:a,option:i}),e.append(a),a}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let e=this._config,n=ze(e);if(!n)return;this._contentEditor??=new Nn(this);let i=this._contentEditor,a=this._editorBody(i.structure(n));a&&i.build(a,n,r=>pt[r]?.[this._language]??Tn(r,this._language).label,(r,o)=>xc(r,this._hass,o)),this._refreshForms(),this._refreshConditions(),this._gaugeBoundsError&&(this._gaugeBoundsError.hidden=!this._gaugeBoundsDraft),i.refresh()}_editorBody(e){if(this._structure===e)return;this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(a=>a.dataset.key)),this._structure=e,this._forms=[],this._custom=[],this._conditionEditors=[],this._gaugeBoundsError=void 0;let n=document.createElement("style");n.textContent=at;let i=document.createElement("div");return this.shadowRoot.replaceChildren(n,i),i}_refreshForms(){for(let{form:e,read:n}of this._forms){let i={},a=n();for(let{name:r}of e.schema){let o=_o(a,r);o!==void 0&&(i[r]=o)}nt(e,i)}this._refreshCustom()}_refreshCustom(){this._custom?.forEach(({element:e,option:n})=>{e.hass=this._hass,n&&(e.cardConfig=this._config),e.value=n?this._config[n]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",Ji);var Eo=`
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
${ht}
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

`;var Fn=new WeakMap,Yi=new WeakMap,Mo={action:"none"},Lo={action:"more-info"};function Sc(t,e,n,i){let a=Number(t??e);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):e}function Cc(t){return t.tap_action?.action==="navigate"?t.tap_action.navigation_path:void 0}function zc(t,e){let n=new URL(e),i=o=>o.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[o,s]of t.entries()){let l=Cc(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return o;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=o)}return r}function Zi(t){return((ze(t)==="navigation"?t.items:t.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?Lo:Mo)}))}function Ec(t){let e;for(let n=t;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(e=null),n.localName==="hui-view"&&e===void 0&&(e=n),n.localName==="ha-panel-lovelace")return{panel:n,page:e};return{}}function Xi(t){let{page:e,card:n}=t;if(!e)return;let i=0,a=t.floating?n.getBoundingClientRect().height:0;if(a){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=e.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,a+o+12-l)}let r=Yi.get(e);if(!r&&i){let o=f("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:o,bars:new Map},Yi.set(e,r)}if(r){if(i?r.bars.set(t,i):r.bars.delete(t),!r.bars.size){r.spacer.remove(),Yi.delete(e);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==e&&e.append(r.spacer)}}function No(t){if(!t.visible)return;let e=zc(t.visible,window.location.href);for(let[n,i]of t.visible.entries()){let a=t.rows[i.index].control;n===e?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function Mc(t){let e=()=>No(t),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,e);let{panel:i,page:a}=Ec(t.root.host);t.page=a;let r=()=>{if(i){let o=i.getBoundingClientRect();t.card.style.setProperty("--panel-left",o.left+"px"),t.card.style.setProperty("--panel-width",o.width+"px")}Xi(t)};t.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,e);a&&window.removeEventListener("resize",r),t.floating=!1,Xi(t)},i&&(r(),t.observer=new ResizeObserver(r),t.observer.observe(i),a&&(t.observer.observe(t.card),window.addEventListener("resize",r)))}function Lc(t,e,n){let i=f("style");i.textContent=Eo;let a=e==="navigation",r=f("ha-card",a?"structure-nav":"structure-header"),o=f(a?"nav":"div",a?"":n,r),s={root:t,card:r,frame:o,rows:[],layout:e,variant:n};if(!a){let l=f(n==="section"?"h2":"h1","heading",o);s.heading=f("button","",l),s.headingArt=f("span","glyph",s.heading),s.headingText=f("span","label",s.heading),s.headingAlert=f("span","status",s.heading)}return s.group=f("div","group",o),a&&(s.empty=f("span","empty",o)),t.replaceChildren(i,r),Fn.set(t,s),a&&Mc(s),s}function Nc(t){let e=f("button","item",t.group),n=f("span","glyph",e),i=f("span","caption",e),a=f("span","status",e);return{control:e,art:n,caption:i,badge:a}}function Tc(t,e,n){if(!n){e.selector&&(e.selector.el.replaceWith(e.control),e.selector.chevron.remove(),e.selector=void 0,e.control.classList.remove("select-face"),e.control.removeAttribute("slot"),e.control.removeAttribute("tabindex"));return}if(e.selector)return;let i=document.createComment("");e.control.replaceWith(i),e.selector=Ze(t.root.host,e.control),e.selector.el.className="item select-item selector",e.control.classList.add("select-face"),i.replaceWith(e.selector.el)}function To(t,e,n,i){let a=e.states?.[n],r=i.icon??a?.attributes?.icon,o=i.show_icon!==!1&&!!(r||n);t.hidden=!o,o&&((t._icon!==r||t._entity!==n||!t.firstChild)&&(t._icon=r,t._entity=n,t.replaceChildren(r?K(r):We(e,n,{}))),t.firstChild?.localName==="ha-state-icon"&&(t.firstChild.hass=e,t.firstChild.stateObj=a))}function Po(t,e,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&ue(e,{alert_manager:n},a);t.hidden=!r,!r&&t.firstChild&&t.replaceChildren(),r&&t.replaceChildren(r)}function Pc(t,e,n,i,a){let{hass:r,root:o,config:s}=t,l=n.entity,c=r.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";Tc(t,e,d),e.item=n,e.control.dataset.pinIndex=String(a+1);let h=e.selector?.el||e.control;h.dataset.classes=n.css_class||"",n.feedback_color?h.style.setProperty("--feedback-color",J(n.feedback_color)):h.style.removeProperty("--feedback-color");for(let g of["start","end"]){let v=n["badge_"+g];v!==void 0&&String(v).trim()?h.setAttribute("data-badge-"+g,String(v).trim()):h.removeAttribute("data-badge-"+g),h.style.setProperty("--badge-"+g,J(n["badge_"+g+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let g=Date.parse(r.states?.[n.feedback_entity]?.state),v=g+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(e.feedbackTimer);let k=Number.isFinite(g)&&g<=Date.now()&&v>0;h.toggleAttribute("data-feedback",k),k&&(e.feedbackTimer=setTimeout(()=>h.removeAttribute("data-feedback"),v))}else h.removeAttribute("data-feedback");e.selector&&(e.selector.el.dataset.pinIndex=e.control.dataset.pinIndex);let m=n.name??c?.attributes?.friendly_name??"",p=n.show_state||n.attribute||d?Qe(r,l,n):"",x=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?m:"",p].filter(Boolean).join(" · ");T(e.caption,x),e.caption.hidden=!x;let b=[m||(i?n.tap_action?.navigation_path:l)||"",p].filter(Boolean).join(" · ")||n.icon||"—";if(e.control.setAttribute("aria-label",b),e.control.title=b,To(e.art,r,l,n),e.control.classList.toggle("metric",t.variant==="section"&&n.type==="metric"),d&&e.selector.update(r,l,b),!i){Re(e.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(e.art.style.color="");let g=n.color_thresholds?e.art.style.color:J(n.background||n.color,"");h.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:g?`color-mix(in srgb, ${g} 16%, var(--surface))`:"",h.style.opacity=n.opacity==null?"":String(Sc(n.opacity,1,0,1))}d||(Z(e.control,r,o.host,l,n),e.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),Po(e.badge,r,Pt(s.alert_manager,n.alert_manager),l)}function jc(t){let{hass:e,config:n,card:i}=t,a=t.layout==="navigation";t.itemsConfig!==n&&(t.items=Zi(n),t.itemsConfig=n);let r=t.items,o=[];for(r.forEach((s,l)=>{let c=t.rows[l]??(t.rows[l]=Nc(t)),d=Ie(e,s.visibility,s.entity||n.entity);d&&Pc(t,c,s,a,l),(c.selector?.el||c.control).hidden=!d,d&&o.push({...s,index:l})});t.rows.length>r.length;){let s=t.rows.pop();clearTimeout(s.feedbackTimer),(s.selector?.el||s.control).remove()}if(t.group.hidden=!o.length,t.visible=o,a){t.frame.setAttribute("aria-label",n.name||"Navigation");let s=!!(t.root.host.editMode||t.root.host.preview);i.classList.toggle("inline",s),i.hidden=!o.length&&!s,t.empty.hidden=!!o.length,!o.length&&s&&T(t.empty,(e.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let l=!s&&!i.hidden;t.floating!==l&&(t.floating=l,Xi(t)),No(t)}else{let s=n.entity,l=n.name??e.states?.[s]?.attributes?.friendly_name??s??"";T(t.headingText,String(l)),t.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),t.heading.setAttribute("aria-label",String(l)),To(t.headingArt,e,s,n),!n.icon&&n.show_icon!==!0&&t.variant==="page"&&(t.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.dim_unavailable_icon||n.icon_opacity_unavailable!=null)&&Re(t.headingArt,{...n,show_background:!1},e,s);let c=n.tap_action??(s?Lo:Mo);t.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,Z(t.heading,e,t.root.host,s,{...n,tap_action:c}),Po(t.headingAlert,e,n.alert_manager,s)}}function jo(t,e,n,i){let a=i==="header"&&e.variant==="section"?"section":"page",r=Fn.get(t);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==t)&&(In(t),r=Lc(t,i,a)),r.config=e,r.hass=n,jc(r)}var Fo=(t,e,n)=>jo(t,e,n,"header"),Io=(t,e,n)=>jo(t,e,n,"navigation");function In(t){let e=Fn.get(t);if(e){Fn.delete(t);for(let n of e.rows)clearTimeout(n.feedbackTimer);e.stopRoutes?.(),e.observer?.disconnect()}}function H(t,e,n){let i=String(n);t.getAttribute(e)!==i&&t.setAttribute(e,i)}function de(t,e){let n=String(e);t.textContent!==n&&(t.textContent=n)}function O(t,e,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",t):document.createElement(t);return e&&H(i,"class",e),i}function Rn(t,e){let n=O("style");n.textContent=e;let i=O("ha-card");return t.replaceChildren(n,i),i}function Bn(t,e,n){let i=new Set(fe(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let a=[...i],r=ue(e,n,a);r?(t.badge||(t.badge=O("span","signature-weather-badge"),t.host.append(t.badge)),t.badge.replaceChildren(r)):t.badge&&(t.badge.remove(),t.badge=void 0),Se(t.host,e,n,a)}var On=t=>t.locale?.language||t.language||globalThis.navigator?.language||"en";var Ro=`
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
`;var qn=new WeakMap,Qi=t=>t&&!["unknown","unavailable"].includes(t.state);function Fc(t,e,n,i,a,r=a(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=t.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(e==="hourly"?c.date.getTime()>=o:a(c.date)>=r)).sort((c,d)=>c.date-d.date).slice(0,n),l=s.flatMap(c=>[q(c.temperature),q(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function Ic(t){let e=Rn(t,Ro),n=O("div","sw-canvas"),i=O("div","sw-clock"),a=O("time"),r=O("span");i.append(a,r),i.hidden=!0;let o=O("div","sw-current"),s=O("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=O("div"),c=O("div","sw-name"),d=O("div","sw-condition");l.append(c,d);let h=O("button","sw-current-temperature");h.type="button";let m=O("span"),p=O("span","sw-current-unit");h.append(m,p),o.append(s,l,h);let x=O("div","sw-current-metrics"),b=O("div","sw-toolbar"),g=O("div","sw-tabs");H(g,"role","group"),b.appendChild(g);let v=O("div","sw-forecast"),k=O("div","sw-status");H(k,"role","status");let A=O("div","sw-message"),M=O("ha-icon"),C=O("span");H(A,"role","status"),H(M,"aria-hidden","true"),A.append(M,C),A.hidden=!0;let S=O("div","sw-detail");H(S,"aria-live","polite");let z=O("span","sw-detail-title");S.appendChild(z),n.append(i,o,x,b,v,k,A,S),e.appendChild(n);let u={host:e,canvas:n,current:o,currentIcon:s,name:c,condition:d,temperature:h,temperatureValue:m,temperatureUnit:p,metrics:x,toolbar:b,tabs:g,forecast:v,status:k,detail:S,detailTitle:z,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};u.moreInfo=(P,w)=>{P.stopPropagation(),w&&be(u.hass,t.host,w,{action:"more-info"},P.currentTarget)},h.addEventListener("click",P=>u.moreInfo(P,u.temperatureEntity)),u.stopSubscription=()=>{let P=u.subscription;P&&(P.active=!1,P.unsubscribe&&Promise.resolve(P.unsubscribe()).catch(()=>{}),u.subscription=null)},u.dispose=()=>{u.disposed=!0,u.stopSubscription(),u.connection?.removeEventListener?.("ready",u.retryForecast),clearTimeout(u.clockTimer),document.removeEventListener("visibilitychange",u.visibility),e.remove()},u.scheduleClock=()=>{if(clearTimeout(u.clockTimer),u.disposed||document.hidden)return;let P=u.layout==="strip"?6e4:36e5;u.clockTimer=setTimeout(()=>{u.render(!0),u.scheduleClock()},P-Date.now()%P+20)},u.visibility=()=>{document.hidden||u.render(!0),u.scheduleClock()},document.addEventListener("visibilitychange",u.visibility),u.retryForecast=()=>{u.phase!=="error"||u.disposed||(u.subscriptionKey=null,u.subscribe(),u.render())},u.subscribe=()=>{u.phase==="error"&&u.weather!==u.failedWeather&&(u.subscriptionKey=null);let P=[u.connection,u.entity,u.period,!!Qi(u.weather),u.types.includes(u.period)];if(u.subscriptionKey&&P.every((E,N)=>E===u.subscriptionKey[N]))return;if(u.stopSubscription(),u.subscriptionKey=P,u.phase=Qi(u.weather)?u.types.includes(u.period)?"loading":"unsupported":"unavailable",u.phase==="unavailable"?u.forecasts={}:u.phase==="unsupported"&&delete u.forecasts[u.period],u.phase!=="loading"||!u.connection?.subscribeMessage){u.phase==="loading"&&(u.phase="unavailable");return}let w=u.subscription={active:!0};u.connection.subscribeMessage(E=>{!w.active||u.disposed||(u.forecasts[u.period]=Array.isArray(E.forecast)?E.forecast:[],u.recordInputs=null,u.phase="ready",u.render(!0))},{type:"weather/subscribe_forecast",forecast_type:u.period,entity_id:u.entity}).then(E=>{w.active?w.unsubscribe=E:Promise.resolve(E()).catch(()=>{})}).catch(()=>{!w.active||u.disposed||(u.forecasts[u.period]=[],u.failedWeather=u.weather,u.phase="error",u.render(!0))})},u.readCurrent=P=>{let w=u.weather,E=Qi(w)?P==="condition"?w.state:w.attributes?.[P]:null,N={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[P],j=w?.attributes?.[N]??(P==="humidity"?"%":"");return{value:P==="condition"?E:q(E),unit:j,entity:u.entity}},u.format=(P,w=0)=>P===null?"—":(w=Math.floor(Math.max(0,Math.min(2,q(w)??0))),we(u.hass,w,w).format(P)),u.date=(P,w)=>{let E="date|"+w;return u.formatters.has(E)||u.formatters.set(E,new Intl.DateTimeFormat(w==="key"?"en-CA":u.language,{timeZone:u.timeZone,...w==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:w==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(u.hass.locale?.time_format)?{hourCycle:u.hass.locale.time_format==="12"?"h12":"h23"}:{}}:w==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:w==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),u.formatters.get(E).format(P)},u.conditionName=P=>P?u.hass.localize?.("component.weather.entity_component._.state."+P)||u.labels.conditions[P]||P:u.labels.unavailable;let L={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};u.icon=(P,w)=>{H(P,"icon","mdi:"+(L[w]||"weather-cloudy")),P.style.color=["sunny","partlycloudy","clear-night"].includes(w)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(w)?"var(--sw-rain)":"var(--sw-cloud)"};let y={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return u.render=(P=!1)=>{if(u.disposed)return;let w=new Date,E=u.layout==="strip"&&u.options.message_entity?u.hass.states[u.options.message_entity]?.state?.trim():"",N=E&&E!=="unknown"&&E!=="unavailable"?E:"",j=[N,u.optionsKey,u.weather,u.language,u.numberFormat,u.timeZone,u.hass.locale?.time_format,u.hass.config?.unit_system?.temperature,u.forecasts[u.period],u.period,u.phase,u.selected,Math.floor(w.getTime()/36e5)];if(!P&&u.inputs&&j.length===u.inputs.length&&j.every((I,W)=>I===u.inputs[W]))return;if(u.inputs=j,n.classList.toggle("message-slot",u.layout==="strip"&&!!u.options.message_entity),A.hidden=!N,de(C,N),N){A.title=N;let W=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(N)?"mdi:cake-variant-outline":"mdi:message-text-outline";M.icon!==W&&(M.icon=W)}i.hidden=u.layout!=="strip",i.hidden||(de(a,u.date(w,"hour")),a.dateTime=w.toISOString(),de(r,u.date(w,"shortdate")));let $=u.layout!=="strip"&&(u.options.show_current??u.layout==="summary");if(u.current.hidden=!$,n.style.height=u.layout==="strip"&&Number.isFinite(u.options.strip_height)?u.options.strip_height+"px":"",H(n,"data-layout",u.layout),H(n,"aria-label",u.options.name||u.configName||u.labels.weather),$){let I=u.readCurrent("temperature"),W=u.readCurrent("condition");de(u.name,u.options.name||u.configName||u.weather?.attributes?.friendly_name||u.labels.weather),de(u.condition,u.conditionName(W.value)),u.icon(u.currentIcon,W.value),de(u.temperatureValue,u.format(I.value,1)),de(u.temperatureUnit,I.value===null?"":I.unit),u.temperatureEntity=I.entity,H(u.temperature,"aria-label",u.labels.temperature+" · "+u.temperatureValue.textContent+" "+u.temperatureUnit.textContent)}let ae=new Set(["humidity","wind_speed"]),F=[...ae].join("|");Object.entries(u.metricNodes).forEach(([I,W])=>{W.el.hidden=!$||!ae.has(I)});for(let I of ae){let W=u.metricNodes[I];if(!W){let ne=O("button","sw-metric");ne.type="button";let ee=O("ha-icon");H(ee,"icon","mdi:"+y[I]),H(ee,"aria-hidden","true");let le=O("span");ne.append(ee,le),u.metrics.appendChild(ne),W=u.metricNodes[I]={el:ne,value:le},ne.addEventListener("click",re=>u.moreInfo(re,W.entity))}let V=u.readCurrent(I);W.el.hidden=!$||V.value===null,W.entity=V.entity,de(W.value,typeof V.value=="string"?V.value:u.format(V.value,0)+(V.value===null||!V.unit?"":" "+V.unit)),H(W.el,"aria-label",u.labels[I]+" · "+W.value.textContent),H(W.el,"title",u.labels[I]),u.metricOrder!==F&&u.metrics.appendChild(W.el)}u.metricOrder=F,u.metrics.hidden=!$||!Object.values(u.metricNodes).some(I=>!I.el.hidden);for(let[I,W]of Object.entries(u.tabNodes))W.hidden=u.layout!=="summary"||!u.types.includes(I);for(let I of u.types){if(!u.tabNodes[I]){let V=O("button","sw-tab");V.type="button",u.tabs.appendChild(V),u.tabNodes[I]=V,V.addEventListener("click",ne=>{ne.stopPropagation(),u.period!==I&&(u.period=I,u.selected=0,u.selectedDate=null,u.subscribe(),u.render(!0))})}let W=u.tabNodes[I];de(W,u.labels[I]),H(W,"aria-pressed",u.period===I),W.hidden=u.layout!=="summary"}u.tabs.hidden=u.layout!=="summary"||u.types.length<2,u.toolbar.hidden=u.tabs.hidden,H(u.tabs,"aria-label",u.labels.forecast);let R=u.weather?.attributes?.temperature_unit||u.hass.config?.unit_system?.temperature||"",D=u.date(w,"key"),G=N?Math.min(u.count,2):u.count,oe=[u.forecasts[u.period],u.period,u.timeZone,G,Math.floor(w.getTime()/36e5),["loading","ready"].includes(u.phase)];if(!u.recordInputs||oe.some((I,W)=>I!==u.recordInputs[W])){let I=oe[5]?u.forecasts[u.period]||[]:[];u.recordCache=Fc(I,u.period,G,w,W=>u.date(W,"key"),D),u.recordInputs=oe}let{records:Y,minimum:U,maximum:se}=u.recordCache;if(u.selectedDate){let I=Y.findIndex(W=>W.datetime===u.selectedDate);u.selected=I<0?0:I}u.selected=Math.min(u.selected,Math.max(0,Y.length-1)),u.selectedDate=Y[u.selected]?.datetime||null,u.records=Y;let te=se-U;if(Y.forEach((I,W)=>{let V=u.entries[W];if(!V){let ye=O("button","sw-entry");ye.type="button";let he=O("span","sw-entry-label"),_=O("ha-icon","sw-entry-icon");H(_,"aria-hidden","true");let B=O("span","sw-high"),Q=O("span","sw-low"),X=O("span","sw-range"),pe=O("span","sw-range-fill"),Ae=O("span","sw-range-point");H(X,"aria-hidden","true"),X.append(pe,Ae),ye.append(he,_,B,Q,X),u.forecast.appendChild(ye),V=u.entries[W]={el:ye,label:he,icon:_,high:B,low:Q,range:X,fill:pe,point:Ae},ye.addEventListener("click",je=>{je.stopPropagation(),u.selected=W,u.selectedDate=u.records[W]?.datetime,u.render(!0),u.layout==="strip"&&u.moreInfo(je,u.entity)})}let ne=q(I.temperature),ee=q(I.templow),le=u.date(I.date,"key")===D?u.labels.today:u.date(I.date,"day"),re=u.period==="hourly"?u.date(I.date,"hour"):le+(u.period==="twice_daily"?`
`+(I.is_daytime===!1?u.labels.night:u.labels.day):"");de(V.label,re),u.icon(V.icon,I.condition),de(V.high,u.format(ne,u.precision)+(ne===null?"":"°")),de(V.low,u.period==="hourly"?"":u.format(ee,u.precision)+(ee===null?"":"°")),V.low.hidden=u.period==="hourly"&&u.layout!=="ranges",V.el.hidden=!1;let me=ne!==null&&ee!==null&&ne!==ee;V.fill.hidden=!me,V.point.hidden=me||ne===null,V.fill.style.left=(Math.min(ne??0,ee??0)-U)/te*100+"%",V.fill.style.width=Math.abs((ne??0)-(ee??0))/te*100+"%",V.point.style.left=((ne??0)-U)/te*100+"%",H(V.el,"aria-pressed",W===u.selected),H(V.el,"aria-label",u.date(I.date,"full")+(u.period==="hourly"?" "+u.date(I.date,"hour"):u.period==="twice_daily"?" "+(I.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(I.condition)+" · "+u.labels.maximum+" "+V.high.textContent+(u.period==="hourly"?"":" · "+u.labels.minimum+" "+V.low.textContent)+" "+R)}),u.entries.slice(Y.length).forEach(I=>{I.el.hidden=!0}),u.forecast.hidden=!Y.length,u.status.hidden=!!Y.length,de(u.status,u.labels[u.phase]||u.labels.empty),u.detail.hidden=u.layout==="strip"||u.options.show_details===!1||!Y.length,Y.length){let I=Y[u.selected];de(u.detailTitle,(u.period==="hourly"?u.date(I.date,"hour"):u.date(I.date,"full"))+(u.period==="twice_daily"?" · "+(I.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(I.condition));let W={precipitation_probability:{icon:"water-outline",unit:"%",name:u.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:u.weather?.attributes?.precipitation_unit||"",name:u.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:u.weather?.attributes?.wind_speed_unit||"",name:u.labels.wind_speed}};for(let[V,ne]of Object.entries(W)){let ee=u.detailNodes[V];if(!ee){let re=O("span","sw-detail-metric"),me=O("ha-icon"),ye=O("span");H(me,"icon","mdi:"+ne.icon),H(me,"aria-hidden","true"),re.append(me,ye),S.appendChild(re),ee=u.detailNodes[V]={el:re,value:ye}}let le=q(I[V]);ee.el.hidden=le===null,de(ee.value,u.format(le,ne.precision)+(le===null||!ne.unit?"":" "+ne.unit)),H(ee.el,"aria-label",ne.name+" · "+ee.value.textContent),H(ee.el,"title",ne.name)}}},u}function Bo(t){qn.get(t)?.dispose(),qn.delete(t)}function Oo(t,e,n){let i=qn.get(t),a=!i;i||(i=Ic(t),qn.set(t,i));let r=i.layout;i.hass=n,i.options=e,i.configName=e.name,i.layout=["strip","ribbon","ranges","summary"].includes(e.presentation)?e.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,q(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,q(i.options.precision)??0)));let o=On(n),s=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[o,s,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=o,i.numberFormat=s,i.timeZone=l;let d=o.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let h=i.options.entity||e.entity,m=n.connection;(i.entity!==h||i.connection!==m)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=h,i.connection=m,i.period=null,m?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[h];let p=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,x])=>p&x).map(([x])=>x),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=e,i.subscribe(),i.render(),Bn(i,n,e),(a||r!==i.layout)&&i.scheduleClock()}var qo=`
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

`;var Dn=new WeakMap;function Rc(t,e){let n=q(t);if(n===null&&typeof t=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(t.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+e)%360+360)%360}function Do(t,e){if(!Array.isArray(t))return[];let n=[],i=!0;for(let a of t){let r=q(a.lu??a.lc),o=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:e(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function Bc(t,e,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:o=null,calmThreshold:s=0}){let l=Do(t?.[i],S=>Rc(S,r)),c=a?Do(t?.[a],q):[],d=Array(16).fill(0),h=Array.from({length:16},()=>Array(4).fill(0)),m=Array(16).fill(0),p=Array(16).fill(null),x=0,b=0,g=e,v=null,k=null,A=0,M=0;for(;g<n;){for(;x<l.length&&l[x].time<=g;)v=l[x++].value;for(;b<c.length&&c[b].time<=g;)k=c[b++].value;let S=Math.min(n,l[x]?.time??n,c[b]?.time??n),z=S-g;if(!a||k!==null&&k>=0){if(a&&k<=s)A+=z;else if(v!==null){let u=Math.round(v/22.5)%16;if(d[u]+=z,M+=z,a&&z>0&&(m[u]+=k*z,p[u]=Math.max(p[u]??k,k),o!==null)){let L=k*o;h[u][L<5?0:L<10?1:L<20?2:3]+=z}}}g=S}let C=M?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:h,speedTotals:m,speedMaxima:p,wind:M,calm:A,covered:M+A,dominant:C,start:e,end:n}}function Oc(t){let e=Rn(t,qo),n=O("div","swr-card"),i=O("div","swr-toolbar"),a=O("div","swr-tabs");H(a,"role","group"),i.append(a);let r=O("div","swr-chart"),o=O("svg","swr-svg",!0);H(o,"viewBox","0 0 320 320"),H(o,"role","group");for(let w of[39,79,118]){let E=O("circle","swr-grid",!0);H(E,"cx",160),H(E,"cy",160),H(E,"r",w),o.append(E)}let s=O("path","swr-grid",!0);H(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(w,E)=>{let N=O("path","swr-band swr-band-"+E,!0);return H(N,"aria-hidden",!0),o.append(N),N})),c=Array.from({length:16},()=>{let w=O("path","swr-sector",!0);return H(w,"role","button"),o.append(w),w}),d=[[160,22],[298,160],[160,298],[22,160]].map(([w,E])=>{let N=O("text","swr-cardinal",!0);return H(N,"x",w),H(N,"y",E),o.append(N),N}),h=O("div","swr-tooltip");H(h,"role","status"),h.hidden=!0,r.append(o,h);let m=O("div","swr-legend");H(m,"role","img");let p=["< 5","5–10","10–20","≥ 20"].map((w,E)=>{let N=O("div","swr-legend-item"),j=O("span","swr-swatch swr-band-"+E),$=O("span");return H(j,"aria-hidden",!0),de($,w),N.append(j,$),m.append(N),$}),x=O("div","swr-legend-unit");de(x,"km/h"),m.append(x);let b=O("div","swr-status");H(b,"role","status");let g=O("div","swr-footer"),v=O("div"),k=O("div","swr-frequency"),A=O("div","swr-calm"),M=O("div","swr-label"),C=O("div","swr-value");v.append(M,C);let S=O("div","swr-label"),z=O("div","swr-value");k.append(S,z);let u=O("div","swr-label"),L=O("div","swr-value");A.append(u,L),g.append(v,k,A),n.append(i,r,m,b,g),e.append(n);let y={host:e,canvas:n,toolbar:i,tabs:a,chart:r,svg:o,sectors:c,bands:l,cardinals:d,tooltip:h,legend:m,legendLabels:p,status:b,footer:g,dominantLabel:M,dominantValue:C,frequencyLabel:S,frequencyValue:z,calm:A,calmLabel:u,calmValue:L,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};y.clearTimer=()=>{clearTimeout(y.timer),y.timer=null},y.active=()=>!y.disposed&&e.isConnected&&!document.hidden&&e.getClientRects().length>0;let P=y.active();return y.resize=new ResizeObserver(()=>{let w=y.active();P!==w&&(P=w,w?y.load():y.clearTimer())}),y.resize.observe(e),y.schedule=()=>{if(y.clearTimer(),y.active()&&y.directionEntity&&typeof y.hass.callWS=="function"){let w=y.cache.get(y.period),E=y.retryAt||(w?.loadedAt||Date.now())+y.refresh*1e3,N=y.inFlight?y.refresh*1e3:Math.max(1e3,E-Date.now());y.timer=setTimeout(()=>{y.active()&&y.load()},N)}},y.dispose=()=>{y.disposed=!0,y.generation++,y.clearTimer(),y.cache.clear(),y.resize.disconnect(),y.connection?.removeEventListener?.("ready",y.retryHistory),document.removeEventListener("visibilitychange",y.visibility),e.remove()},y.retryHistory=()=>{y.phase!=="error"||y.disposed||(y.retryAt=0,y.load())},y.visibility=()=>{document.hidden?y.clearTimer():y.active()&&y.load()},document.addEventListener("visibilitychange",y.visibility),n.addEventListener("click",w=>{w.stopPropagation()}),r.addEventListener("click",w=>{c.includes(w.target)||(y.selected=null,y.hovered=null,y.render())}),c.forEach((w,E)=>{let N=()=>{y.hovered=null,y.selected=y.selected===E?null:E,y.render()};w.addEventListener("pointerenter",j=>{j.pointerType!=="touch"&&(y.hovered=E,y.render())}),w.addEventListener("pointerleave",()=>{y.hovered=null,y.render()}),w.addEventListener("click",j=>{j.stopPropagation(),N()}),w.addEventListener("keydown",j=>{j.key==="Enter"||j.key===" "?(j.preventDefault(),j.stopPropagation(),N()):j.key==="Escape"&&(y.selected=null,y.hovered=null,y.render())})}),y.load=async()=>{if(y.clearTimer(),!y.active())return;if(!y.directionEntity||typeof y.hass.callWS!="function"){y.phase="configuration",y.render();return}let w=y.period,E=y.cache.get(w);if(E&&Date.now()-E.loadedAt<y.refresh*1e3){y.phase="ready",y.render(),y.schedule();return}if(y.retryAt>Date.now()){y.render(),y.schedule();return}if(y.inFlight){y.schedule();return}let N=++y.generation,j=Date.now(),$=j-w*36e5;y.inFlight=!0,y.phase=E?"ready":"loading",y.render();try{let ae=await y.hass.callWS({type:"history/history_during_period",start_time:new Date($).toISOString(),end_time:new Date(j).toISOString(),entity_ids:[...new Set([y.directionEntity,y.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(y.disposed||N!==y.generation)return;y.cache.set(w,{data:Bc(ae,$,j,y),loadedAt:Date.now()}),y.retryAt=0,y.phase="ready"}catch{if(y.disposed||N!==y.generation)return;y.phase="error",y.retryAt=Date.now()+y.refresh*1e3}finally{!y.disposed&&N===y.generation&&(y.inFlight=!1,y.render(),y.schedule())}},y.format=w=>y.number.format(w),y.duration=(w,E=!1)=>{let N=Math.round(w/6e4);return N<60?y.format(N)+" min":y.format(Math.floor(N/60))+" h"+(N%60?" "+(E?y.format(N%60).padStart(2,y.format(0)):y.format(N%60)+" min"):"")},y.sectorPath=(w,E,N=6)=>{let j=(F,R)=>{let D=(R-90)*Math.PI/180;return[160+F*Math.cos(D),160+F*Math.sin(D)].map(G=>G.toFixed(2)).join(" ")},$=w*22.5-9.5,ae=w*22.5+9.5;return"M "+j(N,$)+" L "+j(E,$)+" A "+E.toFixed(2)+" "+E.toFixed(2)+" 0 0 1 "+j(E,ae)+" L "+j(N,ae)+" A "+N.toFixed(2)+" "+N.toFixed(2)+" 0 0 0 "+j(N,$)+" Z"},y.render=()=>{if(y.disposed)return;let w=[y.phase,y.period,y.cache.get(y.period)?.loadedAt,y.selected,y.hovered,y.formatKey,y.inFlight,y.showPeriodButtons].join("|");if(y.renderKey===w)return;y.renderKey=w,i.hidden=!y.showPeriodButtons,de(M,y.labels.dominant),de(S,y.labels.frequency),de(u,y.labels.calmShort),A.hidden=!y.speedEntity,H(g,"data-has-calm",!!y.speedEntity),H(a,"aria-label",y.labels.period),H(o,"aria-label",y.labels.rose),[1,24,168].forEach((F,R)=>{let D=y.tabNodes[R];D||(D=O("button","swr-tab"),D.type="button",a.append(D),y.tabNodes[R]=D,D.addEventListener("click",G=>{G.stopPropagation(),y.period!==F&&(y.period=F,y.selected=null,y.hovered=null,y.generation++,y.inFlight=!1,y.retryAt=0,y.load())})),de(D,y.labels.tabs[R]),H(D,"aria-pressed",y.period===F)}),d.forEach((F,R)=>de(F,y.labels.cardinals[R]));let E=y.cache.get(y.period),N=E?.data,j=y.phase==="ready"&&N?.wind>0;r.hidden=!j,b.hidden=j,h.hidden=!0;let $=j&&y.speedEntity&&y.speedFactor!==null;if(m.hidden=!$,H(o,"data-speed-bands",!!$),H(m,"aria-label",y.labels.speedBands),H(n,"aria-busy",!!y.inFlight),de(b,y.phase==="ready"?N?.calm>0?y.labels.calm:y.labels.empty:y.labels[y.phase]||y.labels.loading),de(C,j?y.labels.directions[N.dominant]:y.phase==="ready"&&N?.calm>0?y.labels.calmShort:"—"),de(z,j?y.format(N.bins[N.dominant]/N.wind*100)+" %":"—"),de(L,y.speedEntity&&y.phase==="ready"&&N?.covered>0?y.duration(N.calm,!0):"—"),H(g,"title",N&&y.phase==="ready"?y.labels.coverage+" "+y.duration(N.covered)+" / "+y.duration(N.end-N.start)+(y.speedEntity?" · "+y.labels.calmShort+" "+(N.covered>0?y.duration(N.calm):"—"):""):""),H(g,"aria-description",g.getAttribute("title")),!j)return;let ae=y.formatKey+"|"+y.speedUnit+"|"+!!$;if(y.chartData!==N||y.chartKey!==ae){y.chartData=N,y.chartKey=ae;let F=Math.max(...N.bins);y.sectorDetails=c.map((R,D)=>{let G=N.bins[D],oe=G/N.wind*100,Y=y.labels.directions[D]+" · "+y.format(oe)+" %",U=y.speedEntity&&G?`
`+y.labels.mean+" : "+y.format(N.speedTotals[D]/G)+(y.speedUnit?" "+y.speedUnit:"")+`
`+y.labels.maximum+" : "+y.format(N.speedMaxima[D])+(y.speedUnit?" "+y.speedUnit:""):"",se=Y+" · "+y.duration(G)+U,te=0,I=W=>Math.sqrt(36+13888*W/F);return l[D].forEach((W,V)=>{let ne=$?N.speedBins[D][V]:0;H(W,"d",ne?y.sectorPath(D,I(te+ne),I(te)):""),te+=ne}),H(R,"d",G?y.sectorPath(D,Math.sqrt(36+13888*G/F)):""),H(R,"tabindex",G?0:-1),H(R,"aria-hidden",!G),H(R,"aria-label",se),U?Y+`
`+y.labels.duration+" : "+y.duration(G)+U:se})}c.forEach((F,R)=>{H(F,"aria-pressed",y.selected===R),(y.hovered??y.selected)===R&&N.bins[R]&&(de(h,y.sectorDetails[R]),h.hidden=!1)})},y}function Wo(t){Dn.get(t)?.dispose(),Dn.delete(t)}function Vo(t,e,n){let i=Dn.get(t);i||(i=Oc(t),Dn.set(t,i)),i.hass=n;let a=e,r=e.entity,o=a.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,d=a.show_period_buttons!==!1,h=[r,o,s].join("|"),m=i.connection!==n.connection;m&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==h||m)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=h,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let p=On(n),x=p.toLowerCase().startsWith("fr"),b=n.locale?.number_format,g=p+"|"+b;i.formatKey!==g&&(i.number=we(n,1),i.formatKey=g),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let v=h+"|"+c;i.active()?i.loadKey!==v||!i.timer&&!i.inFlight?(i.loadKey=v,i.load()):i.render():i.clearTimer(),Bn(i,n,e)}var $o=`:host {display:block; min-width:0}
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
`;var Wn=[1,2,3,4,5,6],qc=0;function ie(t,e,n){let i=String(n);t.getAttribute(e)!==i&&t.setAttribute(e,i)}function Ht(t,e){t.textContent!==e&&(t.textContent=e)}function xe(t,e,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",t):document.createElement(t);return e&&ie(i,"class",e),i}var ea=(t,e)=>Math.hypot(e[0]-t[0],e[1]-t[1]);function Ho(t,e,n){let i=n/(ea(t,e)||1);return[t[0]+(e[0]-t[0])*i,t[1]+(e[1]-t[1])*i]}function Dc(t){let e=t[0],n=t.at(-1),i=`M${e.join(" ")}`;if(t.length===3){let a=t[1],r=Math.min(26,ea(e,a)*.78,ea(a,n)*.56),o=Ho(a,e,r),s=Ho(a,n,r);i+=` L${o.join(" ")} Q${a.join(" ")} ${s.join(" ")}`}return`${i} L${n.join(" ")}`}function Wc(t,e){let n=xe("g","sf-edge",!0),i=xe("defs",void 0,!0),a=xe("linearGradient",void 0,!0);ie(a,"id",e+"-light");for(let[c,d]of[["0%","0"],["66%",".88"],["100%","1"]]){let h=xe("stop","sf-reflection-color",!0);ie(h,"offset",c),ie(h,"stop-opacity",d),a.appendChild(h)}let r=xe("mask",void 0,!0);ie(r,"id",e+"-mask"),ie(r,"maskUnits","userSpaceOnUse");for(let[c,d]of[["x",0],["y",0],["width","100%"],["height","100%"]])ie(r,c,d);let o=xe("path","sf-mask-stroke",!0);r.appendChild(o),i.append(a,r);let s=xe("path","sf-line",!0),l=xe("g","sf-reflections",!0);return ie(l,"mask",`url(#${e}-mask)`),n.append(i,s,l),t.appendChild(n),{group:n,line:s,maskStroke:o,pulses:l,gradient:e+"-light",particles:[]}}function Ko(t){let e=xe("style");e.textContent=$o;let n=xe("ha-card"),i=xe("div","sf-canvas");ie(i,"role","group");let a=xe("svg","sf-wires",!0);ie(a,"aria-hidden",!0),i.append(a),n.append(i),t.replaceChildren(e,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o="signature-flow-"+ ++qc,s=m=>{m.key==="Tab"&&ie(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",d=m=>{let p=(m.animation?.currentTime??0)%1e3/1e3;return m.motionDirection<0?1-p:p},h=(m,p)=>{m.animation.currentTime=Math.min((m.motionDirection<0?1-p:p)*1e3,999.9999)};r.updateMotion=m=>{let p=!!(m.direction&&!m.hidden&&m.length&&m.speed),x=r.motionPreference?.matches;if(!p||x){m.particles.forEach(C=>{ie(C.flow,"display","none"),x?(C.animation?.cancel(),C.animation=null):C.animation&&C.animation.playState!=="paused"&&C.animation.pause()});return}if(!c||document.hidden){for(let{animation:C}of m.particles)C&&C.playState!=="paused"&&C.pause();return}let b=Math.min(24,Math.max(8,m.length*.6)),g=Math.min(m.demand,Math.max(1,Math.floor(m.length/(b+12)))),v=m.count!==g||m.spacedLength!==m.length,k=m.particles[0]?.animation?d(m.particles[0]):0;for(;m.particles.length<g;){let C=xe("g","sf-flow",!0),S=xe("rect","sf-reflection",!0);ie(S,"fill",`url(#${m.gradient})`),ie(S,"y",-2.7),ie(S,"height",5.4),ie(S,"rx",2.7),C.appendChild(S),C.style.setProperty("offset-path",m.motion),m.pulses.appendChild(C),m.particles.push({flow:C,reflection:S})}let A=m.direction<0?"reverse":"normal",M=m.speed/m.length;m.particles.forEach((C,S)=>{if(ie(C.flow,"display",S<g?"inline":"none"),S>=g){C.animation&&C.animation.playState!=="paused"&&C.animation.pause();return}ie(C.reflection,"width",b),ie(C.reflection,"x",2.7-b);let z=v||!C.animation?(k+S/g)%1:d(C);C.animation?(C.motionDirection!==m.direction||v)&&(C.motionDirection!==m.direction&&C.animation.effect.updateTiming({direction:A}),C.motionDirection=m.direction,h(C,z)):(C.animation=C.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:A}),C.motionDirection=m.direction,C.rate=null,h(C,z)),C.rate!==M&&(C.animation.updatePlaybackRate(M),C.rate=M),C.animation.playState==="paused"&&C.animation.play()}),m.count=g,m.spacedLength=m.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=m=>{typeof requestAnimationFrame=="function"&&((m===void 0?Wn:[m]).forEach(p=>r.fitTargets.add(p)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let p=[...r.fitTargets].filter(g=>!r.nodes[g].el.hidden),x=p.map(g=>r.nodes[g]);r.fitTargets.clear(),x.forEach(g=>{g.number.style.fontSize=""});let b=x.map(g=>{let v=g.number.getBoundingClientRect().width,k=g.value.parentElement.getBoundingClientRect().width-g.unit.getBoundingClientRect().width-2;return v>k&&k>0?parseFloat(getComputedStyle(g.value).fontSize)*k/v:null});x.forEach((g,v)=>{b[v]!==null&&(g.number.style.fontSize=b[v]+"px")}),r.updateLeftConnections(p)})))},r.updateLeftConnections=(m=[1,2,3])=>{if(!r.center)return;let p=m.filter(k=>[1,2,3].includes(k)&&!r.edges[k].hidden&&(k===2||i.classList.contains("sf-narrow")));if(!p.length)return;let{x,y:b}=r.center,g=i.getBoundingClientRect().left;p.map(k=>{let A=r.nodes[k],M=k===2?b:r.center[k],C=(A.unit.textContent?A.unit:A.number).getBoundingClientRect().right,S=Math.min(x-10,C-g+12);return[k,k===2?[[S,b],[x,b]]:[[S,M],[x,M],[x,b]]]}).forEach(([k,A])=>r.route(k,A))},r.draw=()=>{let m=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",m);let p=i.getBoundingClientRect();if(!p.width||!p.height)return;let x=p.width-(m?8:0);i.classList.toggle("sf-narrow",x<460),i.classList.toggle("sf-small",x<352);let b=z=>{let u=r.nodes[z].el.getBoundingClientRect();return{left:u.left-p.left,right:u.right-p.left,top:u.top-p.top,bottom:u.bottom-p.top,cx:(u.left+u.right)/2-p.left,cy:(u.top+u.bottom)/2-p.top}},g=b(1),v=b(3),k=b(5),A=p.width/2,M=p.height*r.middlePosition/100;r.center={x:A,y:M,1:g.cy,3:v.cy},ie(a,"viewBox","0 0 "+p.width+" "+p.height);let C=r.route=(z,u)=>{let L=r.edges[z],y=Dc(u);if(L.line.getAttribute("d")===y)return;let P=L.length&&L.points?.length===u.length&&L.points.slice(1).every((j,$)=>j[0]===u[$+1][0]&&j[1]===u[$+1][1]),w=L.particles[0],E=P&&w?.animation?(1-d(w))*L.length:null;ie(L.line,"d",y),ie(L.maskStroke,"d",y);let N='path("'+y+'")';L.motion=N,L.particles.forEach(j=>j.flow.style.setProperty("offset-path",N)),L.length=L.line.getTotalLength(),L.points=u,E!==null&&L.length&&h(w,Math.max(0,Math.min(1,1-E/L.length))),r.updateMotion(L)},S=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!S&&C(1,[[A,g.bottom],[A,M]]),r.updateLeftConnections(),r.edges[5].hidden||C(5,[[A,M],[k.left,M]]),!r.edges[3].hidden&&!S&&C(3,[[A,v.top],[A,M]]);for(let z of[4,6]){if(r.edges[z].hidden)continue;let u=b(z);if(z===4){let L=r.nodes[z],y=Math.max(0,L.label.getBoundingClientRect().top-p.top-u.top),P=Math.max(L.number.getBoundingClientRect().bottom,L.unit.textContent.trim()?L.unit.getBoundingClientRect().bottom:-1/0,L.secondary.textContent.trim()?L.secondary.getBoundingClientRect().bottom:-1/0)-p.top,w=Math.max(0,u.bottom-P-y);C(z,[[u.cx,u.bottom-w],[u.cx,k.top-w]])}else C(z,[[u.cx,u.top],[u.cx,k.bottom]])}r.fitValues(),ie(r.junction,"cx",A),ie(r.junction,"cy",M)};for(let m of Wn){let p=xe("div","sf-node sf-slot-"+m),x=xe("span","sf-icon"),b=xe("ha-icon");b.setAttribute("aria-hidden","true"),x.appendChild(b),x.appendChild(xe("ha-ripple"));let g=xe("span","sf-content"),v=xe("span","sf-label"),k=xe("span","sf-value"),A=xe("span"),M=xe("span","sf-unit");k.append(A,M);let C=xe("span","sf-secondary");for(let S of[p,k,C])S.dataset.pinIndex=String(m);g.append(v,k,C),p.append(x,g),i.appendChild(p),r.nodes[m]={el:p,icon:b,label:v,value:k,number:A,unit:M,secondary:C,iconBox:x},r.edges[m]=Wc(a,o+"-"+m)}return r.junction=xe("circle","sf-junction",!0),ie(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(m=>{let{intersectionRect:p}=m.at(-1),x=p.width>0&&p.height>0;c!==x&&(c=x,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(m=>m.particles.forEach(p=>p.animation?.cancel()))},r}var Vn=(t,e,n)=>Math.min(n,Math.max(e,t)),$n=new WeakMap,Go=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function Vc(t,e){if(typeof t!="string")return;if(Go.test(t.trim()))return t.trim();if(!/{[{%#]/.test(t))return;let n=t.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&e}function Uo(t,e,n,i,a){let r=n[i],o=Vc(r,a),s=o&&t.states?.[o],l=typeof r=="string"&&Go.test(r.trim()),c=i==="primary"?e.primary_unit:void 0,d,h="";if(l){let m=q(s?.state),p=m===null?null:q(m*(q(i==="primary"?e.primary_scale:1)??1));if(p!==null){let x=(i==="primary"?e.primary_precision:void 0)??t.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision,b=Math.floor(Vn(q(x)??0,0,6));d=we(t,b,b).format(p),h=String(c??s.attributes?.unit_of_measurement??"")}else{let x=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),b=(t.locale?.language||t.language||"").startsWith("fr");d=x?i==="primary"?"—":b?"Indisponible":"Unavailable":s.state}}else{let m=e[i];d=String((m&&typeof m=="object"?m.text:m)??"").trim(),d?h=String(c??""):i==="primary"&&(d="—")}return{entity:o,state:s,direct:l,value:d,unit:h}}function $c(t,e,n,i){let a=n.direct?n.state:void 0,r=q(a?.state),o=q(t.primary_scale)??1,s=r===null?null:q(r*o*(t.invert_flow===!0?-1:1)),l=String(t.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,q(t.deadband)??0),d=t.animate===!1||s===null||Math.abs(s)<=c?0:Math.sign(s),h=(M,C)=>q(t.animation?.[M])??q(e.animation?.[M])??C,m=Vn(Math.floor(h("max_arrows",5)),1,12),p=Math.max(1,h("reference",1e4)),x=l==="kW"?1e3:l==="MW"?1e6:1,b=Math.min(1,Math.abs(s??0)*x/p),g=1+(m-1)*b,v=i===void 0||Math.abs(g-i)>.6?Math.round(g):i,k=Math.max(1,h("speed",24)),A=d?Math.round(k*(1+1.6*Math.sqrt(b))):k;return{direction:d,demand:Vn(v,1,m),speed:A}}function ta(t,e,n,i,a,r){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:a[r+"tap_action"]??o,hold_action:a[r+"hold_action"]??o,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};Z(t,e,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return ie(t,"aria-disabled",!l),ie(t,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function Jo(t,e,n,i){let a=n.alert_manager?.show_badge===!1?null:Zt(e,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,e.locale?.language,e.language]):null;t.badgeKey!==r&&(t.badgeKey=r,t.badge?.remove(),t.badge=a&&ue(e,n,i),t.badge&&t.iconBox.append(t.badge))}function Yo(t,e,n,i=e){let a=$n.get(t);(!a||a.host.parentNode!==t)&&(na(t),a=Ko(t),$n.set(t,a));let r=a.hass,o=a.config===e&&a.original===i&&r&&r.language===n.language&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=e,a.original=i,a.hass=n;let s=e.slots||{},l=b=>!!(s[b]&&s[b].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),h=l(3)||l(6),m=d===h?50:d?75:25,p=Vn(q(e.height)??310,280,600),x=!a.drawn||m!==a.middlePosition||p!==a.height;a.middlePosition=m,a.height=p,a.host.style.setProperty("--sf-full-height",p+"px"),ie(a.host,"data-sf-rows",1+Number(d)+Number(h)),a.canvas.style.setProperty("--sf-middle-position",m+"%"),ie(a.canvas,"aria-label",e.name||(c?"Flux":"Flows"));for(let b of Wn){let g=a.nodes[b],v=a.edges[b],k=s[b]||{},A=i.slots?.[b]||k,M=!l(b),C=M||[4,6].includes(b)&&!l(5);if((g.el.hidden!==M||v.hidden!==C)&&(x=!0),g.el.hidden=M,v.hidden=C,ie(v.group,"display",C?"none":"inline"),M){v.wasHidden=!0,a.updateMotion(v);continue}if(o&&g.sourceIds&&g.sourceIds.every(($,ae)=>n.states?.[$]===g.sourceStates[ae])){Jo(g,n,e,g.sourceIds);continue}let S=Uo(n,k,A,"primary",e.entity),z=Uo(n,k,A,"secondary",e.entity),u=z.value+(z.unit?" "+z.unit:""),L=String(k.name??S.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+b),y=J(k.color,"var(--secondary-text-color, #676767)"),P=k.icon||S.state?.attributes?.icon||"mdi:flash",w=$c(k,e,S,v.demand),E=v.wasHidden!==C||v.direction!==w.direction||v.speed!==w.speed||v.demand!==w.demand;Object.assign(v,w,{wasHidden:C}),g.el.style.getPropertyValue("--sf-color")!==y&&(g.el.style.setProperty("--sf-color",y),v.group.style.setProperty("--sf-color",y)),(g.number.textContent!==S.value||g.unit.textContent!==(S.unit?" "+S.unit:""))&&a.fitValues(b),b===4&&g.secondary.textContent!==u&&(x=!0),Ht(g.label,L),Ht(g.number,S.value),Ht(g.unit,S.unit?" "+S.unit:""),Ht(g.secondary,u),ie(g.secondary,"title",u),ie(g.icon,"icon",P),ie(v.group,"data-direction",w.direction),E&&a.updateMotion(v);let N=[...new Set([S.entity,z.entity].filter(Boolean))];g.sourceIds=N,g.sourceStates=N.map($=>n.states?.[$]),Jo(g,n,e,N),ie(g.el,"aria-label",[L,S.value+(S.unit?" "+S.unit:""),u].filter(Boolean).join(" · ")),ie(g.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+L),ta(g.el,n,t.host,S.entity,k,""),ta(g.value,n,t.host,S.entity,k,"primary_");let j=ta(g.secondary,n,t.host,z.entity,k,"secondary_");g.secondary.classList.toggle("sf-detail",!!u&&j),u||ie(g.secondary,"tabindex",-1)}Se(a.host,n,e,fe(i)),ie(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),x&&a.draw(),a.drawn=!0}function na(t){$n.get(t)?.dispose(),$n.delete(t)}var Lt=new WeakMap,Hn={action:"more-info"},Xo=rn+pi+`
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
.brightness input.solid{appearance:none;display:block;width:100%;height:36px;margin:0;padding:0;border:0;border-radius:var(--signature-control-border-radius,14px);background:linear-gradient(to right,var(--accent) var(--brightness),var(--track-color) var(--brightness));cursor:pointer}
.brightness input.solid:dir(rtl){background:linear-gradient(to left,var(--accent) var(--brightness),var(--track-color) var(--brightness))}
.brightness input.solid::-webkit-slider-thumb{appearance:none;width:4px;height:24px;border:0;border-radius:4px;background:var(--primary-text-color)}
.brightness input.solid::-moz-range-thumb{width:4px;height:24px;border:0;border-radius:4px;background:var(--primary-text-color)}
@media(forced-colors:active){.brightness input.solid,.brightness input.solid::-webkit-slider-thumb{appearance:auto}}
ha-card.hue-scene_grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px;padding:2px 10px}
.scene-choice{display:flex;align-items:center;gap:8px;min-width:0;min-height:44px;text-align:start;border-radius:0}
.scene-choice:nth-of-type(n+3){border-block-start:1px solid color-mix(in srgb,currentColor 8%,transparent)}
.scene-choice .name{font-size:var(--signature-secondary-font-size,13px);line-height:1.2}
.swatch{flex:none;display:grid;place-items:center;width:27px;height:27px;border-radius:50%;background:var(--palette) var(--command);box-shadow:inset 0 0 0 1px rgb(0 0 0 / 4%)}
.scene-choice[aria-pressed=true] .swatch::after{content:'✓';display:grid;place-items:center;width:17px;height:17px;border-radius:50%;background:#423b31;color:white;font-size:12px}
.brightness.graduated{height:auto;gap:0;padding:5px 9px 16px;--tone:var(--accent);--ink:var(--primary-text-color,#202124)}
.graduated .preset-main{min-height:44px}
.graduated output{align-self:center;margin-block-start:0}
.graduated .scale{--knob:28px;margin:0 0 6px}
.graduated .mark{height:9px}
.graduated .mark[data-major]{height:17px}
.graduated .mark[data-reached]{background:var(--tone)}
.graduated .knob{border-width:2px}
.graduated .ruler{width:100%;touch-action:pan-y}
.graduated .ruler:not(:disabled){cursor:pointer}
.graduated .scale:has(input:focus-visible){outline:2px solid var(--primary-color,#2196f3);outline-offset:-2px;border-radius:8px}
.graduated .scale:has(input:disabled){opacity:.45}
.graduated:dir(rtl) .ticks{transform:scaleX(-1)}
.graduated:dir(rtl) .ruler{direction:rtl}
.ruler-labels{position:absolute;inset:calc(100% - 3px) calc(var(--knob) / 2) auto;display:flex;justify-content:space-between;font-size:var(--signature-caption-font-size,12px);line-height:1;color:var(--secondary-text-color);font-variant-numeric:tabular-nums;pointer-events:none}
.ruler-labels span{width:0;display:flex;justify-content:center}
.group{padding:10px;display:grid;gap:8px;container-type:inline-size}
`;function Zo(t,e,n){return String(t.language??t.locale?.language??"fr").startsWith("fr")?e:n}function Kn(t){let e=Lt.get(t);e&&(Lt.delete(t),e.delegated&&ln(t))}function Hc(t,e){let n=Lt.get(t);if(n&&n.kind===e)return n;Kn(t);let i=f("style");i.textContent=Xo;let a=f("ha-card","equipment "+e);return t.replaceChildren(i,a),n={kind:e,card:a,root:t},Lt.set(t,n),n}function Kc(t,e,n){let i=fe(e);t.badge??=f("span","badge-slot",t.card);let a=ue(n,e,i);t.badge.replaceChildren(...a?[a]:[]),Se(t.card,n,e,i)}function Uc(t,e,n){let i=Lt.get(t);if(i?.kind!=="animation"&&(Kn(t),i={kind:"animation",delegated:!0,root:t},Lt.set(t,i)),i.raw!==e){i.raw=e;let a=[...e.sub_buttons??[]];!a.length&&e.entity?.startsWith("switch.")&&a.push({entity:e.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,o)=>{i.animations[o]&&(a[o]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...e,controls:!1,sub_buttons:a}}e.entity?.startsWith("light.")&&e.state==null&&!e.attribute&&(i.compact.state=ts(n,e)),sn(t,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==t)&&(i.style=f("style","",t),i.style.textContent=Xo),t.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let o=t.querySelector('[data-pin-index="'+(r+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function Qo(t,e,n){let i=!!e&&e.state!=="unavailable"&&(e.state!=="unknown"||t.entity?.startsWith("scene.")),a=!!t.selection_entity&&!!n?.states?.[t.selection_entity]&&n.states[t.selection_entity].state===(t.name??e?.attributes?.friendly_name)&&(!t.selection_light||n?.states?.[t.selection_light]?.state==="on");return{available:i,selected:a}}function Jc(t){let e=(Array.isArray(t)?t:String(t??"").split(",")).map(n=>String(n).trim());return e.length===3&&e.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+e.join(",")+")":"none"}function es(t){if(!t||["unknown","unavailable"].includes(t.state))return null;if(t.state==="off")return 0;let e=t.attributes.brightness;return typeof e=="number"&&Number.isFinite(e)?Math.round(Math.max(0,Math.min(255,e))*100/255):null}function ts(t,e){let{entity:n,attribute:i}=e;if(e.state!=null)return String(e.state);if(i)return Me(t,n,i);let a=t.states?.[n],r=a?.attributes?.brightness;if(e.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let o=(t.language||t.locale?.language||"").startsWith("fr");return a.state==="off"?o?"Éteinte":"Off":Number.isFinite(r)?es(a)+" %":o?"Allumée":"On"}return!n?.startsWith("light.")||e.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?Me(t,n):t.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(t.locale?.language??t.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function Gc(t,e){let n=Number(e);if(!/^light\.[a-z0-9_]+$/.test(t)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:t};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function ns(t,e,n){let i=f("button","hue-tile "+e,t);n&&(i.dataset.pinIndex=String(n));let a=e==="light"?K("mdi:lightbulb"):null;a&&i.append(a);let r=f("span","name",i),o=e==="light"?f("span","state",i):null;return{button:i,name:r,state:o,icon:a,mode:e}}function is(t,e,n,i){let a=i.states?.[n.entity],{available:r,selected:o}=Qo(n,a,i),s=n.name??a?.attributes?.friendly_name??n.entity??"";T(t.name,s),t.button.disabled=!r,t.button.setAttribute("aria-label",s);let l;if(t.mode==="scene")t.button.style.setProperty("--palette",Jc(n.palette)),t.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:Hn;else{t.state.hidden=n.show_state===!1,T(t.state,ts(i,n));let c=mt(a,!1);t.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?a?.state==="on"?J(n.color,""):"var(--secondary-text-color)":"";t.icon.style.color=J(n.icon_color,c?"rgb("+c.join(",")+")":d),t.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:Hn}Z(t.button,i,e,n.entity,{...n,tap_action:n.tap_action??l})}function Yc(t,e,n,i){t.card.setAttribute("role","group"),t.card.setAttribute("aria-label",n.name??Zo(i,"Scènes","Scenes"));let a=n.items??[],r=t.rows??=[];for(;r.length>a.length;)r.pop().button.remove();a.forEach((o,s)=>{let l=r[s];if(!l){l=r[s]=ns(t.card,"scene",s+1),l.button.className="scene-choice";let c=f("span","swatch");c.setAttribute("aria-hidden","true"),l.button.prepend(c)}is(l,e,{selection_entity:n.selection_entity,selection_light:n.selection_light,tap_action:n.tap_action,double_tap_action:n.double_tap_action,hold_action:n.hold_action??Hn,...o},i)})}function Xc(t,e,n){let i=f("div","brightness",t),a=f("button","preset-main",i),r=K("mdi:lightbulb");f("span","icon",a).append(r);let o=f("span","name",a),s=f("output","",a);i.classList.toggle("graduated",n);let l=n?et(i,{intervals:20,majorEvery:5,labels:!0}):null,c=l?.input??f("input","solid",i);c.type="range",c.min="0",c.max="100",c.step="1",c.dataset.pinIndex="1";function d(m,p=!1){let x=m==null?"—":m+" %";l?l.paint(m??0,x,p):(p||(c.value=String(m??0)),c.style.setProperty("--brightness",c.value+"%"),c.setAttribute("aria-valuetext",x)),T(s,x)}let h={wrap:i,button:a,name:o,out:s,input:c,icon:r,paint:d};return c.addEventListener("pointerdown",()=>{h.dragging=!0}),c.addEventListener("pointercancel",()=>{h.dragging=!1,ia(h,e,h.config,h.hass)}),c.addEventListener("input",()=>{d(Number(c.value),!0)}),c.addEventListener("change",()=>{h.dragging=!1;let m=Gc(h.config.entity,c.value);!c.disabled&&m&&be(h.hass,e,h.config.entity,m,c)===!1&&ia(h,e,h.config,h.hass)}),c.addEventListener("pointerup",()=>{h.dragging=!1}),c.addEventListener("blur",()=>{h.dragging=!1}),h}function ia(t,e,n,i){t.hass=i,t.config=n;let a=i.states?.[n.entity],r=es(a),{available:o}=Qo(n,a,i),s=a?.attributes?.supported_color_modes;t.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(c=>c==="onoff"||c==="unknown"),t.wrap.style.setProperty("--accent",J(n.color)),t.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let l=n.name??a?.attributes?.friendly_name??n.entity??"";T(t.name,l),(!t.dragging||t.input.disabled)&&t.paint(r),t.input.setAttribute("aria-label",Zo(i,"Luminosité","Brightness")+" · "+l),Z(t.button,i,e,n.entity,{...n,tap_action:n.tap_action??Hn})}function as(t,e,n){let i=e.mode||"light";if(i==="animation"){Uc(t,e,n);return}let a=i==="brightness"&&e.brightness_style==="graduated",r=Hc(t,"hue-"+i+(a?" graduated-control":"")),o=t.host;i==="brightness"?(r.control??=Xc(r.card,o,a),ia(r.control,o,e,n)):i==="scene_grid"?Yc(r,o,e,n):(r.tile??=ns(r.card,i==="scene"?"scene":"light"),is(r.tile,o,e,n)),Kc(r,e,n)}var rs=Symbol("signature-reaction-dispatched"),aa=Symbol("signature-reaction-is-current"),os=t=>/\{[\{%#]/.test(t);function ss(t,e,n,i,a){let r=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],h=[],m=new Map,p=new Set,x=_=>{let B=Number(_);return Number.isFinite(B)&&B>0?Math.min(B,86400)*1e3:0},b=()=>r.location.pathname+r.location.search+r.location.hash,g=_=>_===!0||_===1||["true","on","yes","1"].includes(String(_).trim().toLowerCase()),v=_=>typeof _=="string"?_.trim()||null:Number.isFinite(_)?_:null,k=(_,B)=>!B||Object.entries(B).every(([Q,X])=>X&&typeof X=="object"&&!Array.isArray(X)?k(_?.[Q],X):JSON.stringify(_?.[Q])===JSON.stringify(X)),A={capture:!0,passive:!0},M=!1,C,S=o.now(),z=!1,u,L,y=!1,P=_=>{let B=_.host,Q=B.hass??_.hass,X=B._config??_.config;return B.isConnected&&!B.editMode&&!B.preview&&Q?.connection===t&&Q?.user?.id===e&&!!Q?.user?.is_admin===_.admin&&X?.reactions===_.options},w=()=>{if(L&&P(L))return L;L=void 0;for(let _ of c)if(P(_)){L=_;break}return L},E=()=>!M&&!z&&t.connected!==!1&&!!w(),N=(_,B)=>{_.warning!==B&&(_.warning=B,i.console.warn("Signature Reactions [règle "+_.number+"]: "+B))},j=_=>{if(_)try{Promise.resolve(_()).catch(()=>{})}catch{}},$=_=>{l(_.delayTimer),_.delayTimer=void 0,_.generation++;for(let B of[...p])B.entry===_&&B.cancel()},ae=(_,B,Q)=>{let X=m.get(_);X||(X={active:!0,callbacks:new Set([Q])},m.set(_,X),Promise.resolve(t.subscribeMessage(pe=>{if(X.active&&!M)for(let Ae of X.callbacks)Ae(pe)},B)).then(pe=>{X.active?X.unsubscribe=pe:j(pe)}).catch(()=>{if(!(!X.active||M))for(let pe of d)pe.subscription===_&&N(pe,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),X.callbacks.add(Q)},F=_=>{_.defaultPrevented||_.detail?.[rs]?.()},R=(_,B,Q)=>{let X=w();if(!E()||!X||!_?.action||_.action==="none"||_.action==="navigate"&&!se(_.navigation_path))return;let pe={action:"tap",config:{entity:X.config.entity,tap_action:_}},Ae=b();pe[aa]=()=>E()&&P(X)&&b()===Ae&&(!Q||Q()),B&&(pe[rs]=B),X.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:pe}))},D=_=>typeof _=="string"?os(_):_&&typeof _=="object"&&Object.values(_).some(D),G=async(_,B,Q,X)=>{if(!X)return B;let pe=!1,Ae=_.data,je=async Te=>Array.isArray(Te)?Promise.all(Te.map(je)):Te&&typeof Te=="object"?Object.fromEntries(await Promise.all(Object.entries(Te).map(async([qe,ve])=>[qe,await je(ve)]))):typeof Te!="string"||!os(Te)?Te:new Promise(qe=>{let ve={active:!0,entry:_};p.add(ve);let ot=De=>{ve.active&&(ve.active=!1,l(ve.timer),p.delete(ve),j(ve.unsubscribe),qe(De))};ve.cancel=()=>{pe=!0,ot(void 0)},ve.timer=s(ve.cancel,1e4),Promise.resolve(t.subscribeMessage(De=>{De?.error||!E()||Q!==_.generation?ve.cancel():ot(De?.result)},{type:"render_template",template:Te,variables:{event:{data:Ae},user_id:e},report_errors:!0})).then(De=>{ve.active?ve.unsubscribe=De:j(De)}).catch(ve.cancel)}),Je=await je(B);return pe?(E()&&Q===_.generation&&N(_,"paramètre Jinja invalide ou indisponible ; action annulée."),null):Je},oe=()=>{u&&(l(u.timer),u=null)},Y=()=>{for(let _ of h)u&&(l(_.idleTimer),_.idleTimer=void 0),!_.idleTimer&&!_.idleFired&&!u&&!M&&(_.idleTimer=s(()=>{if(_.idleTimer=void 0,o.now()<S+_.idleAfter){Y();return}E()&&(_.idleFired=!0,y=!0,I(_,{}))},Math.max(0,S+_.idleAfter-o.now())))},U=()=>{let _=u;if(!(!_||!E())){if(oe(),!_.expected||b()===_.expected){let B=_.entry.generation;R(_.action,void 0,()=>_.entry.generation===B)}S=o.now(),Y()}},se=_=>{if(typeof _!="string"||!_||!/^(\/|\?|#)/.test(_)||_.startsWith("//"))return null;try{let B=new URL(_,r.location.href);return B.origin===r.location.origin?B.pathname+B.search+B.hash:null}catch{return null}},te=async _=>{if(!E())return;let{rule:B}=_,Q=_.generation,X=await G(_,B.action,Q,_.actionTemplate),pe=_.returnAfter||B.return_on_false,Ae=pe&&(B.return_mode==="action"||!!B.return_action),je=Ae?await G(_,B.return_action,Q,_.returnTemplate):null;if(!E()||Q!==_.generation||!X||Ae&&!je)return;let Je=X.action==="navigate"?se(X.navigation_path):null;if(X.action==="navigate"&&!Je){N(_,"destination interne invalide.");return}let Te=pe?u?.entry===_?u.origin:b():void 0,qe=_.returnAfter,ve=()=>Q===_.generation;if(!pe){R(X,void 0,ve),S=o.now(),Y();return}let ot=!1;R(X,()=>{if(ot||!E()||Q!==_.generation)return;if(ot=!0,!Je&&!Ae){N(_,"le retour précédent nécessite une action de navigation.");return}let De=Ae?je:{action:"navigate",navigation_path:Te,navigation_replace:!0};oe(),u={entry:_,origin:Te,expected:Je,action:De,deadline:qe?o.now()+qe:0},qe&&(u.timer=s(U,qe)),S=o.now(),Y()},ve)},I=(_,B)=>{if(!E())return;$(_),_.data=B;let Q=_.generation,X=_.delay;X?_.delayTimer=s(()=>{_.generation===Q&&te(_)},X):te(_)},W=(_,B)=>{if(B?.error){$(_),_.seeded=!1,_.initial=!1,N(_,"template invalide ; aucune action exécutée.");return}let Q=_.onChange?v(B?.result):g(B?.result),X=Q!==null&&Q!==!1,pe=_.value,Ae=_.seeded,je=_.initial!==!1;_.initial=!1,(X||!_.onChange)&&(_.value=Q),_.seeded=!0,E()&&(X&&(Ae?Q!==pe:je&&_.rule.fire_on_load===!0)&&I(_,{}),X||($(_),_.rule.return_on_false&&u?.entry===_&&U()))},V=()=>{E()&&u?.expected&&b()!==u.expected&&(oe(),S=o.now(),Y())},ne=_=>{if(!(_.isTrusted===!1||!E())&&(S=o.now(),y)){y=!1;for(let B of h)B.idleFired=!1;Y()}},ee=()=>{z=!0;for(let _ of d)_.seeded=!1,_.initial=!1,$(_)},le=()=>{z=!1;for(let _ of d)_.seeded=!1;u?.deadline&&(l(u.timer),u.timer=s(U,Math.max(0,u.deadline-o.now()))),S=o.now(),Y()},re=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],me={add(_){l(C),c.add(_),ye&&_.host.addEventListener("hass-action",F),u?.deadline&&u.deadline<=o.now()&&(l(u.timer),u.timer=s(U,0)),u||Y()},remove(_,B){c.delete(_),ye&&_.host.removeEventListener("hass-action",F),L===_&&(L=void 0),c.size||(l(C),B?me.dispose():C=s(()=>me.dispose(),2e4))},dispose(){if(!M){M=!0,l(C),oe();for(let _ of d)$(_),l(_.idleTimer);for(let _ of m.values())_.active=!1,j(_.unsubscribe);for(let _ of[...p])_.cancel();if(h.length)for(let _ of re)r.removeEventListener(_,ne,A);ye&&(r.removeEventListener("location-changed",V),r.removeEventListener("popstate",V),r.removeEventListener("hashchange",V)),t.removeEventListener?.("disconnected",ee),t.removeEventListener?.("ready",le);for(let _ of c)_.host.removeEventListener("hass-action",F);c.clear(),L=void 0,a()}}};for(let _ of n){let B=_.trigger==="idle"?x(_.seconds):0,Q={rule:_,number:d.length+1,generation:0,seeded:!1,onChange:_.on_change===!0,delay:x(_.delay),returnAfter:x(_.return_after),idleAfter:B,actionTemplate:D(_.action),returnTemplate:D(_.return_action)};d.push(Q),_.trigger==="idle"&&h.push(Q)}let ye=d.some(_=>_.returnAfter||_.rule.return_on_false),he=!1;if(me.start=_=>{if(!(M||he)){if(_.hass.user?.id!==e){me.dispose();return}he=!0;for(let B of d)if(B.rule.trigger!=="idle"){if(B.rule.trigger==="template"){if(typeof B.rule.template!="string"||!B.rule.template.trim())continue;B.subscription="template:"+B.rule.template,ae(B.subscription,{type:"render_template",template:B.rule.template,variables:{user_id:e},report_errors:!0},Q=>W(B,Q));continue}_.hass.user?.is_admin&&(B.subscription="event:"+B.rule.event_type,ae(B.subscription,{type:"subscribe_events",event_type:B.rule.event_type},Q=>{E()&&w()?.hass.user?.is_admin&&k(Q?.data,B.rule.event_data)&&I(B,Q.data||{})}))}}},h.length)for(let _ of re)r.addEventListener(_,ne,A);return ye&&(r.addEventListener("location-changed",V),r.addEventListener("popstate",V),r.addEventListener("hashchange",V)),t.addEventListener?.("disconnected",ee),t.addEventListener?.("ready",le),me}var ls=({root:t,lang:e,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=e.startsWith("fr"),o=r?"Code requis":"PIN required",s=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",o),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(w=>'<button type="button" data-digit="'+w+'">'+w+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let h=d.querySelector("form"),m=d.querySelector("input"),p=d.querySelector(".signature-pin-error"),x=d.querySelector("[data-reveal]"),b=d.querySelector("[data-clear]"),g=[...d.querySelectorAll("[data-digit]")],v=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=o,m.setAttribute("aria-label",s),m.placeholder=s,d.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),b.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),x.setAttribute("aria-label",c),v.setAttribute("aria-label",l),m.inputMode="none",m.readOnly=!0;let k=!1,A=!1,M=!1,C=()=>/^[0-9]+$/.test(m.value),S=()=>{m.disabled=x.disabled=k||A,g.forEach(w=>{w.disabled=k||A}),b.disabled=k||A||!m.value,v.disabled=k||A||!C()},z=()=>{m.type="password",x.setAttribute("aria-pressed","false"),x.setAttribute("aria-label",c)},u=()=>{M||(M=!0,m.value="",z(),d.open&&d.close(),d.remove(),a())},L=w=>{!k&&!A&&!M&&(m.value+=w,S(),m.focus())};g.forEach(w=>w.addEventListener("click",()=>L(w.dataset.digit))),b.addEventListener("click",()=>{m.value="",S(),m.focus()}),m.addEventListener("input",S),x.addEventListener("click",()=>{let w=m.type==="password";m.type=w?"text":"password",x.setAttribute("aria-pressed",String(w)),x.setAttribute("aria-label",w?r?"Masquer le code":"Hide PIN":c),m.focus()}),d.addEventListener("keydown",w=>{if(w.key==="Escape"){w.preventDefault(),w.stopPropagation(),u();return}k||A||w.ctrlKey||w.metaKey||w.altKey||(/^[0-9]$/.test(w.key)?(w.preventDefault(),L(w.key)):["Backspace","Delete"].includes(w.key)?(w.preventDefault(),m.value=w.key==="Delete"?"":m.value.slice(0,-1),S()):w.key==="Enter"&&w.target===m&&(w.preventDefault(),v.disabled||h.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",u);let y=w=>{let{left:E,right:N,top:j,bottom:$}=d.getBoundingClientRect();return w.target===d&&(w.clientX<E||w.clientX>N||w.clientY<j||w.clientY>$)},P=!1;d.addEventListener("pointerdown",w=>{P=y(w)}),d.addEventListener("pointercancel",()=>{P=!1}),d.addEventListener("click",w=>{let E=P&&y(w);P=!1,E&&(w.preventDefault(),w.stopPropagation(),u())}),d.addEventListener("cancel",w=>{w.preventDefault(),u()}),d.addEventListener("close",u),h.addEventListener("submit",async w=>{if(w.preventDefault(),M||k||A||!C()||!h.reportValidity())return;if(!n()){m.value="",p.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",p.hidden=!1,A=!0,S();return}k=!0,p.hidden=!0;let E=m.value;m.value="",z(),S();try{let N=await i(E);if(M)return;N?(p.textContent=N,p.hidden=!1):u()}catch{if(M)return;p.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",p.hidden=!1}finally{k=!1,M||(S(),m.focus())}}),S(),t.append(d);try{d.showModal(),m.focus()}catch{u()}return{dialog:d,dismiss:u}},ra=`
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
`;var Kt=new WeakMap,cs=["hass-action","hass-more-info"];function ds(t,e,n){return!t||t.enabled===!1||Array.isArray(t.users)&&t.users.length&&e&&!t.users.includes(e)?!1:t.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(t.sub_buttons)||!t.sub_buttons.length||t.sub_buttons.some(i=>String(i)===String(n)))}function oa(t,e){let n=0,i=!0;for(let a=e;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===t)return{index:n,available:i&&t.isConnected};return{index:0,available:!1}}var Zc=[...new Set([...ra.matchAll(/var\((--[\w-]+)/g)].map(t=>t[1]))];function Qc(t){let e=document.createElement("div");e.style.display="contents";let n=getComputedStyle(t);for(let r of Zc)e.style.setProperty(r,n.getPropertyValue(r));let i=e.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=ra,i.append(a),t.ownerDocument.body.append(e),{root:i,wrapper:e}}function ed(t,e,n,i){let{host:a,options:r,user:o}=t,{index:s,available:l}=oa(a,e);if(!l)return;if(!ds(r,o,s))return n();if(t.pending){if(!t.pending.current||t.pending.current())return;t.pending.dismiss()}let{root:c,wrapper:d}=Qc(a),h=t.hass.language||t.hass.locale?.language||"en",m=h.startsWith("fr"),p=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?Mt(String(r.code)):null),x={};return t.pending=x,new Promise((b,g)=>{let v=()=>{let M=oa(a,e);return Kt.get(a)===t&&t.pending===x&&M.available&&M.index===s&&(!i||i())&&(!a.hass||a.hass.user?.id===o&&a.hass.connection===t.connection)};x.current=v;let A=ls({root:c,lang:h,available:v,onDismiss:()=>{t.pending===x&&(t.pending=void 0),d.remove(),b()},onSubmit:M=>{if(typeof p!="string"||!/^[a-f0-9]{64}$/i.test(p))return m?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(Mt(M)!==p.toLowerCase())return m?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!v())return m?"Commande expirée.":"Action expired.";try{b(n())}catch(C){g(C)}}});x.dismiss=A.dismiss})}function sa(t){let e=Kt.get(t);if(e){Kt.delete(t),e.pending?.dismiss();for(let n of cs)t.removeEventListener(n,e.intercept,!0)}}function us(t,e,n){let i=e.pin,a=Kt.get(t);if(a&&a.config===e&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(sa(t),!i||i.enabled===!1)return;let r=new WeakSet,o={host:t,options:i,config:e,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(r.delete(s))return;let l=s.composedPath()[0],{index:c}=oa(t,l);if(!ds(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let d=structuredClone(s.detail);if(d&&typeof d=="object")for(let h of Object.getOwnPropertySymbols(s.detail))d[h]=s.detail[h];ed(o,l,()=>{let h=new CustomEvent(s.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});r.add(h),l.dispatchEvent(h)},d?.[aa])},Kt.set(t,o);for(let s of cs)t.addEventListener(s,o.intercept,!0)}var Un=new WeakMap,ps=new WeakMap,ms=(t,e)=>!Array.isArray(t)||!t.length||t.includes(e);function la(t){return Array.isArray(t)?t.map(la):t&&typeof t=="object"?Object.fromEntries(Object.keys(t).sort().map(e=>[e,la(t[e])])):t}function td(t,e,n){let i=new Map;for(let a of Array.isArray(t.rules)?t.rules:[]){if(!a||a.enabled===!1||!ms(a.users,e)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:o,users:s,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(la(c));i.has(d)||i.set(d,c)}return i}function ca(t,e){let n=Un.get(t);n&&(Un.delete(t),n.session?.remove(n,e))}function hs(t){ca(t,!1)}function fs(t,e,n){let i=e?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,o=n?.connection;if(!t.isConnected||t.editMode||t.preview||!i||i.enabled===!1||!a||!o||!ms(i.users,a)){ca(t,!0);return}let s=Un.get(t);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.options===i){s.config=e,s.hass=n;return}let l=td(i,a,r),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.signature===c){Object.assign(s,{config:e,options:i,hass:n});return}ca(t,!0);let d={host:t,hass:n,config:e,options:i,user:a,admin:r,connection:o,signature:c};if(Un.set(t,d),!l.size)return;let h=ps.get(o);h||ps.set(o,h=new Map);let m=JSON.stringify([a,c]),p=h.get(m);if(!p){let x=t.ownerDocument?.defaultView||window;p=ss(o,a,[...l.values()],x,()=>{h.get(m)===p&&h.delete(m)}),h.set(m,p)}d.session=p,p.add(d),p.start(d)}var nd={compact:sn,square:hr,thermostat:Ia,cover:Oa,humidifier:$a,printer:nr,gauge:lr,details:ur,activities:Ar,room:Vr,panel:$r,header:Fo,navigation:Io,weather:Oo,wind_rose:Vo,flow:Yo,hue:as},id={compact:ln,thermostat:Ra,cover:qa,humidifier:Ha,printer:ir,activities:kr,room:An,panel:An,header:In,navigation:In,weather:Bo,wind_rose:Wo,flow:na,hue:Kn},ad=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t);function rd(t,e){let n=["header","navigation"].includes(e)?Zi(t):void 0,i=new Set([...fe(t),...Xt(t,n)]),a=new Set,r=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(r=!0),s.condition==="screen"&&typeof s.media_query=="string"&&a.add(s.media_query);for(let[l,c]of Object.entries(s))["pin","reactions"].includes(l)||(ad(c)?i.add(c):typeof c=="object"&&o(c))}}return o(t),{ids:[...i],queries:a,location:r}}var da=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(e,n=[],i=[]){return va(this.kind,e,n,i)}setConfig(e){let n=this.constructor.kind;Yt(e,n),e=Gt(e,n),this._stop(),this._config=e,this._fields=Cr(e),this._watch=rd(e,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(e){this._editMode!==e&&(this._editMode=e,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(e){this._preview!==e&&(this._preview=e,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(e){this._hass=e,this._schedule()}getCardSize(){let e=this.constructor.kind;if(e==="compact"&&this._config?.compact_mode==="metrics")return 2;if(e==="humidifier")return this._config?.light_entity?4:2;if(e==="hue"&&this._config?.mode==="scene_grid")return Math.max(1,Math.ceil((this._config.items?.length??0)/2));if(e==="printer"){let n=this._config??{},{pause:i,resume:a,stop:r}=Bt(this._hass?.entities,n.entity);return 2+(n.camera_entity?4:0)+(n.progress_entity||n.remaining_time_entity||n.end_time_entity||n.stage_entity||n.filament_weight_entity?2:0)+(n.nozzle_entity||n.bed_entity||n.chamber_entity||n.layer_entity||n.total_layers_entity?2:0)+Math.ceil((n.ams_tray_entities?.length??0)/2)+(n.pause_action||n.resume_action||n.stop_action||n.light_entity||i||a||r?1:0)+(n.sections?.length??0)}return e==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):e==="gauge"?4+(this._config?.sections?.length??0):e==="details"?1+(this._config?.sections?.length??0):e==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[e]??1}getGridOptions(){return wa(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),hs(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let e of this._listeners)e();this._listeners=[],id[this.constructor.kind]?.(this.shadowRoot),sa(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let e=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==e.connection;if(r){this._stop(),this._connection=e.connection,this._templates=zr(this._config,this._fields,e.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0;let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(ga(this._config,e.connection,o));for(let s of this._watch.queries){let l=matchMedia(s);l.addEventListener("change",o),this._listeners.push(()=>l.removeEventListener("change",o))}}us(this,this._config,e),fs(this,this._config,e),!(!r&&!a&&i&&e.connection===i.connection&&e.language===i.language&&e.locale===i.locale&&e.themes===i.themes&&e.user===i.user&&e.entities===i.entities&&e.config===i.config&&e.localize===i.localize&&(!this._watch.location||e.states===i.states)&&this._watch.ids.every(o=>e.states[o]===i.states[o])&&(n!=="printer"||Object.values(Bt(e.entities,this._renderConfig?.entity)).every(o=>e.states[o]===i.states[o])))&&(this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&ri(this._config,this._renderConfig)),this._last=e,nd[n](this.shadowRoot,this._renderConfig,e,this._config))}},gs=window.customCards??=[],bs=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[t,[e,n,i,a]]of Object.entries(Tt)){let r=Xn(t);customElements.get(r)||customElements.define(r,class extends da{static kind=t}),gs.some(o=>o.type===r)||gs.push({type:r,get name(){return"Signature "+(bs()?e:n)},get description(){return bs()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
