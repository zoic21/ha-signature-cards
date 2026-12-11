/*! Signature Cards v6.29.1 | GPL-3.0-only */
function _s(t,e){return(Array.isArray(e)?e:[e]).flatMap(i=>{let a=typeof i=="string"&&t.states?.[i];return a?[i,a.state]:[i]})}function Yn(t,e){let n=t.states?.[e]?.state??e;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var ks=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function xa(t){return typeof t?.condition=="string"&&(!ks.has(t.condition)||t.condition==="numeric_state"&&typeof t.value_template=="string")}function va(t,e){if(t.condition==="time"&&Array.isArray(t.weekdays)){let{weekdays:d,...h}=t;return d.length&&(h.weekday=d),h}if(t.condition!=="numeric_state"||typeof t.value_template!="string")return t;let{entity:n,entity_id:i,value_template:a,...r}=t,o=i??n??e,l="{% set value = "+(t.attribute?"state.attributes.get("+JSON.stringify(t.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=d=>({...r,entity_id:d,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function As(t){return t.includes(!1)?!1:t.includes(void 0)?void 0:!0}function Ss(t){return t.includes(!0)?!0:t.includes(void 0)?void 0:!1}function Xn(t,e,n,i){if(!e||typeof e!="object")return;if(e.enabled===!1)return!0;let a=e.condition??"state";if(xa(e))return i?i(e):zs(t.connection,e,n);if(["and","or","not"].includes(a)){if(!Array.isArray(e.conditions))return;let o=e.conditions.filter(l=>l?.enabled!==!1).map(l=>Xn(t,l,n,i));if(a==="and")return As(o);let s=Ss(o);return a==="not"&&s!==void 0?!s:s}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(e.users)&&e.users.includes(t.user?.id);if(a==="screen")return typeof e.media_query=="string"&&!!globalThis.matchMedia?.(e.media_query).matches;if(a==="location"){let o=t.user?.id,s=o&&Object.values(t.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(e.locations)&&e.locations.includes(s.state)}let r=e.entity??e.entity_id??n;if(a==="state"){if(typeof r!="string")return;let o=t.states?.[r],s=o&&e.attribute?o.attributes?.[e.attribute]:o?.state??"unavailable";if(e.state==null&&e.state_not==null)return;let l=_s(t,e.state??e.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return e.state!=null?l:!l}if(a==="numeric_state"){if(e.above==null&&e.below==null)return;let o=e.below==null?1/0:Yn(t,e.below),s=e.above==null?-1/0:Yn(t,e.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=t.states?.[l],d=Yn(t,e.attribute?c?.attributes?.[e.attribute]:c?.state);return Number.isFinite(d)&&d>s&&d<o})}}function Re(t,e,n,i){return e==null?!0:Array.isArray(e)?e.every(a=>Xn(t,a,n,i)===!0):typeof e=="object"&&Xn(t,e,n,i)===!0}var Zn=new WeakMap;function zs(t,e,n){return Zn.get(t)?.get(JSON.stringify(va(e,n)))?.result}function wa(t,e,n){if(!e?.subscribeMessage)return()=>{};let i=Zn.get(e);i||Zn.set(e,i=new Map);let a=new Set;function r(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(m=>r(m,l));return}if(!xa(s)){r(s.conditions,l);return}let c=va(s,l),d=JSON.stringify(c);if(a.has(d))return;a.add(d);let h=i.get(d);h||(h={listeners:new Set},i.set(d,h),h.subscription=Promise.resolve().then(()=>e.subscribeMessage(m=>{let p=typeof m.result=="boolean"?m.result:void 0;if(h.result!==p){h.result=p;for(let y of h.listeners)y()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),h.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(d=>o(d,l));return}let c=s.entity||l;r(s.visibility,c)}for(let s of["sub_buttons","information","items"])o(t[s],t.entity);return()=>{for(let s of a){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function f(t,e,n){let i=document.createElement(t);return e&&(i.className=e),t==="button"&&(i.type="button"),n?.append(i),i}function T(t,e){let n=String(e??"");t.textContent!==n&&(t.textContent=n)}function lt(t,e){let n=t.root.host;(e?!t.ownsHidden:n.hidden)||(t.ownsHidden=!e,n.hidden=!e,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:e},bubbles:!0,composed:!0})))}var _a={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function G(t,e="var(--blue-color, #2196f3)"){if(typeof t!="string"||!t.trim())return e;let n=t.trim(),i=n.toLowerCase();return Object.hasOwn(_a,i)?`var(--${i}-color, ${_a[i]})`:globalThis.CSS?.supports("color",n)?n:e}function W(t){if(typeof t!="number"&&(typeof t!="string"||!t.trim()))return null;let e=Number(t);return Number.isFinite(e)?e:null}function ka(t){if(typeof t!="string")return null;let e=t.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(e)return e.length===3&&(e=Array.from(e,a=>a+a).join("")),e.match(/../g).map(a=>Number.parseInt(a,16));let n=t.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}function Cs(t,e){if(t?.enabled===!1||!Array.isArray(t?.values))return null;let n=[];for(let o of t.values){let s=W(o?.value),l=ka(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=W(e);if(i===null)return"var(--secondary-text-color, #888)";let a=o=>`rgb(${o.join(", ")})`,r=n[0];for(let o of n.slice(1)){if(i<=o.at){if(t.transition==="hard"||i<=r.at)return a(r.rgb);let s=(i-r.at)/(o.at-r.at);return a(r.rgb.map((l,c)=>Math.round(l+s*(o.rgb[c]-l))))}r=o}return a(r.rgb)}function Aa(t,e){let n=e==="compact"||e==="hue"&&t.mode==="animation",i=t.icon_opacity_unavailable,a=i===.4||i==="0.4",r=n&&t.value_style==="button"&&t.value_background===!1,o=n&&t.secondary_swatch_attribute==="color"&&t.secondary_swatch_empty_attribute==="empty";if(!a&&!r&&!o&&!(n&&Object.hasOwn(t,"icon_rgb_outline")))return t;let s={...t};return a&&(s.dim_unavailable_icon??=!0,delete s.icon_opacity_unavailable),r&&(s.value_style="button_flat",delete s.value_background),o&&(s.show_spool_color??=!0,delete s.secondary_swatch_attribute,delete s.secondary_swatch_empty_attribute),n&&delete s.icon_rgb_outline,s}function qe(t,e,n,i){let a=n.states?.[i],r=e.color_thresholds,s=n.states?.[r?.entity||i]?.state,l=Cs(r,s),c=G(e.color),d=l||G(e.background||e.color);t.style.color=l||G(e.icon_color,c),t.style.backgroundColor=l&&r.background===!1||e.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let h=!a||["unknown","unavailable"].includes(a.state),m=W(e.icon_opacity);i&&h&&(e.dim_unavailable_icon===!0?m=.4:e.dim_unavailable_icon==null&&(m=W(e.icon_opacity_unavailable)??m)),t.style.opacity=m===null?"":String(Math.max(0,Math.min(1,m)))}function Gt(t){let e=t?.attributes?.supported_color_modes;return Array.isArray(e)&&e.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function ht(t,e=!0){let n=t?.attributes?.rgb_color;return t?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!e||Gt(t))?n:void 0}function Qn(t,e){let n=r=>r.reduce((o,s,l)=>{let c=s/255,d=c<=.04045?c/12.92:((c+.055)/1.055)**2.4;return o+d*[.2126,.7152,.0722][l]},0),i=n(t);return(e==null?[255,28]:[e?28:255]).some(r=>{let o=n(t.map(s=>s*.16+r*.84));return(Math.max(i,o)+.05)/(Math.min(i,o)+.05)<3.05})}function Yt(t,e,n,i){let a=e&&ka(t.style.color),r=!!(a&&Qn(a,n)),o=G(i,r?"var(--secondary-text-color,#5f6368)":"");t.style.stroke=o,t.style.strokeWidth=o?"1.5px":"",t.style.paintOrder=o?"stroke fill":"",t.toggleAttribute("data-low-contrast",r)}var Pt={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],printer:["Imprimante 3D","3D Printer","Caméra, progression, températures et filaments AMS.","Camera, progress, temperatures, and AMS filaments."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},ei=t=>"signature-"+t.replaceAll("_","-"),Es=new Map(Object.keys(Pt).map(t=>["custom:"+ei(t),t])),Ee=t=>Es.get(t?.type),Tt={thermostat:"climate",cover:"cover",humidifier:"humidifier",printer:"sensor"},Be=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t),Ke={temperature_entity:"room-temperature",humidity_entity:"room-humidity"};function Xt(t,e){if(t=Aa(t,e),e!=="room"||!Object.keys(Ke).some(i=>Object.hasOwn(t,i)))return t;let n={...t,sub_buttons:[...t.sub_buttons??[]]};for(let[i,a]of Object.entries(Ke))Be(t[i])&&!n.sub_buttons.some(r=>String(r?.css_class??"").split(/\s+/).includes(a))&&n.sub_buttons.push({entity:t[i],css_class:a}),delete n[i];return n}function Sa(t,e,n=[],i=[]){let a=e?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(Be),o=c=>r.find(d=>d.startsWith(c+".")),s=c=>r.find(d=>a[d]?.attributes?.device_class===c),l=c=>c?{entity:c}:{};if(t==="printer")return l(r.find(c=>c.startsWith("sensor.")&&/_print_status$/.test(c)));if(Tt[t])return l(o(Tt[t]));switch(t){case"compact":return l(n.find(Be)??o("sensor")??r[0]);case"gauge":return l(r.find(c=>{let d=a[c]?.state;return typeof d=="string"&&d.trim()&&Number.isFinite(Number(d))})??o("sensor")??r[0]);case"details":{let c=o("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(o("sensor")??r[0]);case"room":{let c=[];for(let d of["temperature","humidity"]){let h=s(d);h&&c.push({entity:h,css_class:Ke[d+"_entity"]})}return{sub_buttons:c}}case"activities":{let c=o("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:e?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(o("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(o("light"))}}function ti(t){return t?.entity?Be(t.entity):!!(t?.name&&t.tap_action)}function Zt(t,e=Ee(t)){let n=Ee(t);if(!n||n!==e)throw Error("Signature Cards: invalid card type.");if(t.entity&&!Be(t.entity))throw Error("Signature Cards: invalid entity.");let i=Tt[n];if(i&&t.entity&&!t.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="humidifier"&&t.light_entity&&(!Be(t.light_entity)||!t.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(n==="printer"){for(let[a,r]of[["camera_entity",/^(camera|image)\.[a-z0-9_]+$/],["light_entity",/^light\.[a-z0-9_]+$/]])if(t[a]&&!r.test(t[a]))throw Error(`Signature Cards: invalid printer ${a}.`);if(t.ams_tray_entities!=null&&(!Array.isArray(t.ams_tray_entities)||!t.ams_tray_entities.every(Be)))throw Error("Signature Cards: AMS trays must be a list of entities.")}if(["thermostat","cover"].includes(n)&&t.automation_entity&&!Be(t.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(n==="thermostat"){if(t.mode_entity&&!Be(t.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(t.climate_controls!=null&&typeof t.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(t.mode_buttons!=null&&(!Array.isArray(t.mode_buttons)||t.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:o,badge:s}=t;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(o!=null&&(!Array.isArray(o)||o.length>3||o.some(l=>!Be(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(s?.entity&&!Be(s.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details","printer"].includes(n)&&t.sections!=null&&(!Array.isArray(t.sections)||t.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!ti(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(t.range){let{entity:a,min:r,max:o,step:s=1,end_value:l}=t.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,o,s].every(Number.isFinite)||s<=0||r>=o||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((o-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="hue"&&t.mode==="scene_grid"&&t.items!=null&&(!Array.isArray(t.items)||t.items.some(a=>!/^scene\.[a-z0-9_]+$/.test(a?.entity))))throw Error("Signature Cards: each Hue grid item needs a scene entity.");if(n==="activities"&&(!Array.isArray(t.items)||t.items.some(a=>!Be(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&t.items&&!Array.isArray(t.items))throw Error("Signature Cards: navigation items must be a list.")}function za(t,e={}){return t==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(t)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details","printer"].includes(t)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:t==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:t==="panel"&&e.variant==="room_header"&&!e.entity?.startsWith("media_player.")?{columns:"full",rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:t==="compact"&&!(e.compact_mode==="metrics"||e.commands_only||e.range||e.multiline||e.control_layout==="stacked"||e.sub_button_layout==="below"||Array.isArray(e.sub_buttons)&&e.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||t==="activities"||t==="weather"&&(e.presentation??"strip")==="strip"?1:"auto",min_columns:t==="activities"?4:3,min_rows:1}}var Ms=/^[a-z0-9_]+\.[a-z0-9_]+$/,Ls=/^(entity|entity_id|entities|entity_ids|primary|secondary|value_secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Ns={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},Ts={active:"mdi:exclamation",pending:"mdi:clock-outline"},Ps={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},ai="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",ri=new WeakMap,Ca=new WeakMap,ni=new WeakMap;function si(t){return typeof t=="string"&&Ms.test(t)}function ge(t){if(!t||typeof t!="object")return[];let e=ri.get(t);if(e)return e;let n=new Set;function i(r){si(r)&&n.add(r)}function a(r,o){if(typeof r=="string"){if(Ls.test(o)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let s of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(r))for(let s of r)a(s,o);else if(r&&typeof r=="object")for(let[s,l]of Object.entries(r))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(s)||a(l,s)}return i(t.entity),a(t,""),e=Object.freeze([...n]),ri.set(t,e),e}function oi(t,e){let n=t?.sensors?.[e];return si(n)?n:Ns[e]}function jt(t,e){if(e===void 0)return t;if(!e||typeof e!="object")return e;let n={...t,...e};for(let i of["sensors","colors","icons","entities"])t?.[i]&&e[i]&&(n[i]={...t[i],...e[i]});return n}function Qt(t,e){let n=t?.alert_manager,i=Ee(t),a=e??(i==="activities"&&Array.isArray(t.items)?t.items:void 0),r=a?a.map(s=>jt(n,s?.alert_manager)):[];(!a||i==="header")&&r.push(n);let o=new Set;for(let s of r)s!==!1&&(o.add(oi(s,"active")),o.add(oi(s,"pending")));return[...o]}var Ea={records:new Map,truncated:!1};function js(t,e,n){let i=e.states?.[n],a=t.get(n);if(!i)return t.delete(n),Ea;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return t.delete(n),Ea;let o=i.attributes?.alerts_revision;if(o!=null&&a?.revision===o&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let h of l){if(typeof h?.id!="string"||!si(h.entity_id))continue;let[m,p]=h.id.split(":");if(!m||!p)continue;let y=m==="rule"?null:m,b={id:h.id,pack:y,rule:y?null:p},g=s.get(h.entity_id);g?g.push(b):s.set(h.entity_id,[b])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:s,truncated:c};return t.set(n,{source:i,revision:o,count:r,index:d}),d}function ii(t,e){return t!=null&&Object.hasOwn(t,e)?t[e]:void 0}function Fs(t,e,n,i){let a=ii(n?.entities,e);if(a?.exclude===!0)return null;let r=null;for(let l of t){if(Array.isArray(a?.exclude)&&a.exclude.includes(l.pack??l.rule))continue;let c,d;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(a?.packs||{},l.pack))continue;c=ii(n?.packs,l.pack),d=ii(a?.packs,l.pack)}let h=[d,a,c,n];i==="pending"&&h.find(m=>m?.ignore_pending!=null)?.ignore_pending===!0||(!r||l.id<r.record.id)&&(r={record:l,policies:h})}if(!r)return null;let o=Ps[i],s=Ts[i];for(let l of r.policies.reverse()){o=G(l?.colors?.[i],o);let c=l?.icons?.[i];typeof c=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(c)&&(s=c)}return{id:r.record.id,entity:e,state:i,icon:s,color:o}}function en(t,e,n=ge(e)){let i=e?.alert_manager;if(i===!1||!n.length||!t)return null;let a=t.connection||t,r=Ca.get(a);r||Ca.set(a,r=new Map);let o=!1;for(let s of["active","pending"]){let l=js(r,t,oi(i,s));o||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let h=Fs(d,c,i,s);if(h)return{...h,truncated:o}}}return null}function ue(t,e,n){if(e?.alert_manager?.show_badge===!1)return null;let i=en(t,e,n);if(!i)return null;let a=(t.locale?.language||t.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",r),o.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${ai})`,o.style.boxShadow=`0 0 0 2px ${ai}`,o.style.color=e?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function Ce(t,e,n,i){let a=n?.alert_manager?.color_card===!0?en(e,n,i):null,r=ni.get(t);if(!a){r&&t.style.backgroundColor===r.applied&&(t.style.backgroundColor=r.original),ni.delete(t);return}let o=r&&t.style.backgroundColor===r.applied?r.original:t.style.backgroundColor;t.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${ai})`,ni.set(t,{original:o,applied:t.style.backgroundColor})}function li(t,e){!t||!e||typeof t!="object"||typeof e!="object"||(ri.set(e,Object.freeze([...new Set([...ge(t),...ge(e)])])),Array.isArray(t.items)&&t.items.forEach((n,i)=>li(n,e.items?.[i])))}function Le(t,e,n){let i=t?.states?.[e];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":t.formatEntityAttributeValue?.(i,n)??String(a)}return typeof t.formatEntityState=="function"?t.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function K(t){let e=document.createElement("ha-icon");return e.icon=t,e.setAttribute("aria-hidden","true"),e}function ct(t){if(typeof t!="string"||!t.trim()||/[\u0000-\u001f]/.test(t))return null;try{let e=new URL(t,document.baseURI);return/^(https?:)$/.test(e.protocol)?e.href:null}catch{return null}}function Ma(t,e,n){let i=t?.states?.[e];if(n.icon||i?.attributes.icon||!i)return K(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=t,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}function Ve(t,e,n={}){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=t?.themes?.darkMode,o=r==null?null:r?a.image_dark:a.image_light,s=t?.states?.[e]?.attributes.entity_picture,l=a.media_artwork===!0&&ct(s),c=l||ct(o)||ct(a.image)||!i&&!n.icon&&ct(s);if(!c)return Ma(t,e,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),h=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),m=r?a.index_dark??a.index:a.index,p=Number(m??0),y=!l&&(d>1||h>1);if(y&&(!Number.isInteger(p)||p<0||p>=h*d||m==="")){let v=document.createElement("span");return v.dataset.artwork="empty",v.setAttribute("aria-hidden","true"),v}let b=document.createElement("img");b.alt="",b.draggable=!1,b.decoding="async";let g=document.createElement("span");if(g.dataset.artwork=y?"atlas":"image",g.setAttribute("aria-hidden","true"),g.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",b.addEventListener("error",()=>g.replaceChildren(Ma(t,e,n)),{once:!0}),y){let v=(_,S)=>S===1?0:Math.max(-50,Math.min(50,Number(_)||0));b.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(b.style,{width:d*100+"%",height:h*100+"%",left:-(p%d*100+v(a.offset_x,d))+"%",top:-(Math.floor(p/d)*100+v(r?a.offset_y_dark??a.offset_y:a.offset_y,h))+"%"})}else b.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return b.src=c,g.append(b),g}function be(t,e,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===e?a:e).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var ci=new WeakMap;function Q(t,e,n,i,a={}){let r=ci.get(t);if(r){Object.assign(r,{hass:e,host:n,entityId:i,config:a});return}let o={hass:e,host:n,entityId:i,config:a};ci.set(t,o);let s,l,c,d=!1,h=!1,m=g=>{let v=o.config[g+"_action"];return v&&v!=="none"&&v.action!=="none"},p=g=>{t.isConnected&&be(o.hass,o.host,o.entityId,o.config[g+"_action"],t)},y=g=>{for(let v of g.composedPath()){if(v===t)break;if(v?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||ci.has(v))return!0}return!1},b=()=>{clearTimeout(s),c=null};t.addEventListener("pointerdown",g=>{y(g)||g.button!==0||g.isPrimary===!1||(b(),h=d=!1,c=[g.clientX,g.clientY],m("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,d=!0,p("hold")},500)))}),t.addEventListener("pointermove",g=>{c&&Math.hypot(g.clientX-c[0],g.clientY-c[1])>8&&(h=!0,b())});for(let g of["pointercancel","pointerleave"])t.addEventListener(g,()=>{c&&(h=!0),b()});t.addEventListener("pointerup",b),t.addEventListener("contextmenu",g=>{!y(g)&&m("hold")&&g.preventDefault()}),t.addEventListener("click",g=>{if(!y(g)){if(g.stopPropagation(),d||h){d=h=!1;return}if(!m("double_tap")||g.detail===0){p("tap");return}l!=null?(clearTimeout(l),l=null,p("double_tap")):l=setTimeout(()=>{l=null,p("tap")},260)}}),t.tagName!=="BUTTON"&&t.tagName!=="A"&&(t.hasAttribute("role")||t.setAttribute("role","button"),t.hasAttribute("tabindex")||(t.tabIndex=0),t.addEventListener("keydown",g=>{!y(g)&&!g.repeat&&(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),g.stopPropagation(),p("tap"))}))}var ft=`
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
`,Is=t=>t;function Rs(t,e=f("button","select-face")){let n=!e.firstChild,i=n?f("span","selector-icon",e):null,a=n?f("span","caption",e):null,r=K("mdi:chevron-down");r.className="chevron",e.append(r),e.slot="trigger";let o=f("div","sub selector"),s=f("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(e);let l=f("select","selector-fallback",o),c=[],d,h,m,p=[],y;function b(v,_){l.disabled||v===m||!c.includes(v)||t(v,_)}s.addEventListener("wa-select",v=>b(v.detail?.item?.value,e)),l.addEventListener("change",()=>{let v=l.value;l.value=m,b(v,l)});function g({values:v,value:_,label:S,caption:E,glyph:A,disabled:z=!1,optionLabel:C=Is}){c=v;let u=JSON.stringify(c);if(u!==d||C!==h){for(let L of p)L.remove();p=c.map(L=>{let x=f("ha-dropdown-item");return x.setAttribute("value",L),T(x,C(L)),x}),s.append(...p),l.replaceChildren(...c.map(L=>new Option(C(L),L))),d=u,h=C}m=_,l.value=m;for(let L of p)L.toggleAttribute("selected",L.getAttribute("value")===m);l.disabled=e.disabled=z||!c.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",S),e.setAttribute("aria-label",S),e.title=S,e.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(T(a,E),A!==y&&(i.replaceChildren(...A?[K(A)]:[]),y=A),i.hidden=!A)}return{el:o,face:e,chevron:r,select:l,update:g}}function Qe(t,e,n){let i,a=Rs((r,o)=>{let{hass:s,id:l,domain:c,media:d}=i;be(s,t,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:r}:{option:r}},o)},e);return{...a,update(r,o,s,l=!1,c={}){let d=o?.split(".")[0],h=d==="media_player",m=r.states?.[o],p=m?.attributes?.[h?"source_list":"options"],y=Array.isArray(p)?p:[],b=(h?m?.attributes?.source:m?.state)??"",g=s||m?.attributes?.friendly_name||o||"—",v=n?y.includes(b)?n(b):"—":h?b:m&&Le(r,o);i={hass:r,id:o,domain:d,media:h},a.update({values:y,value:b,label:g,optionLabel:n,caption:c.show_state===!1?c.name:v||c.name||g,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(m?.state)})}}}var qs={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},tn=new Map;function ke(t,e,n=0){let i=t.locale?.number_format,a=i==="system"?void 0:qs[i]??t.locale?.language??t.language,r=i!=="none",o=[a,r,n,e].join("|"),s=tn.get(o);return s||(s=new Intl.NumberFormat(a,{minimumFractionDigits:n,maximumFractionDigits:e,useGrouping:r,signDisplay:"negative"}),tn.size>=48&&tn.clear(),tn.set(o,s)),s}var Bs=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function Me(t,e,n,i,a=!1){let r=t.states?.[e],o=n?r?.attributes?.[n]:r?.state,s=W(o),l=s!==null,c=l&&!n?String(r?.attributes?.unit_of_measurement??""):"";if(l&&Number.isInteger(i)&&i>=0&&i<=6){let p=ke(t,i,a?i:0).format(s);return{value:p,unit:c,text:c?`${p} ${c}`:p,numeric:l}}let d=String(Le(t,e,n)??"—"),h=c&&d.endsWith(c)?d.slice(0,-c.length).trimEnd():d,m=c&&!d.endsWith(c)?`${d} ${c}`:d;return{value:h,unit:c,text:m,numeric:l}}function et(t,e,n){let i=Me(t,e,n.attribute,n.precision,n.fixed_precision);return n.numeric_only&&!i.numeric?"—":i.text}function He(t,e,n){if(e==null)return{text:"",entity:void 0};if(typeof e!="object"){let r=String(e);return Bs.test(r)?{text:Me(t,r).text,entity:r}:{text:r}}let i=e.entity||n;return{text:e.text==null?Me(t,i).text:String(e.text),entity:i}}function Ft(t){return t==="playing"||t==="buffering"}function nn(t,e=Date.now()){let n=t?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=t.state==="playing"&&Number.isFinite(a),o=Math.min(i??1/0,n.media_position+(r?Math.max(0,e-a)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||o<i)}}function Ye(t){let e=Math.floor(t/3600),n=Math.floor(t/60)%60;return(e?e+":"+String(n).padStart(2,"0"):String(n))+":"+String(t%60).padStart(2,"0")}var Os=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),Ds={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function an(t){let e=t.entity?.split(".")[0],n=Ds[e]||(Os.has(e)?"toggle":"none");return t.controls===!1?"none":e==="humidifier"&&t.controls==="humidity"?"humidity":t.controls?t.controls===n?n:"none":n}function ui(t,e="°C"){if(!rn(t))return null;let n=t.attributes;return mi(t,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(e==="°F"?1:.5))}function Ws(t,e=!1,n="°C"){let i=t?.attributes||{},a=e?ui(t,n):mi(t,t?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function pi(t){let e=t?.attributes||{};return mi(t,e.humidity,e.min_humidity??0,e.max_humidity??100,e.target_humidity_step??1)}function mi(t,e,n,i,a){let[r,o,s,l]=[e,n,i,a].map(W);if([r,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(t?.state))return null;let c=d=>Math.min(s,Math.max(o,Number((r+d*l).toFixed(10))));return{value:r,min:o,max:s,step:l,down:c(-1),up:c(1)}}function rn(t){let e=t?.attributes?.supported_features;return e==null?t?.attributes?.temperature!=null:e&1?!(t?.state==="heat_cool"&&e&2):!1}function It(t,e,n){return(t.locale?.language||t.language||"").startsWith("fr")?e:n}function gt(t,e){t.setAttribute("aria-label",e),t.title=e}function di(t,e="control"){let n=document.createElement("button");return n.type="button",n.className=e,t.append(n),n}function Ue(t,e){return!!((t?.attributes?.supported_features||0)&e)}function on(t,e,n){let i=e.entity,a=i?.split(".")[0],r=an(e),o=[],s,l,c,d,h,m=()=>be(s,n,i,{action:"more-info"}),p=(g,v={})=>be(s,n,i,{action:"perform-action",perform_action:`${a}.${g}`,target:{entity_id:i},data:v}),y=g=>{s=g,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let v of o)v();t.hidden=![...t.children].some(v=>!v.hidden)};function b(g,v,_,S,E,A){let z=di(t);return z.append(K(g)),z.addEventListener("click",S),o.push(()=>{gt(z,It(s,v,_)),z.hidden=A?!A():!1,z.disabled=c||(E?!E():!1)}),z}if(r==="toggle"){let g=di(t,"switch");g.setAttribute("role","switch"),g.addEventListener("click",()=>be(s,n,i,{action:"toggle"})),o.push(()=>{gt(g,l?.attributes?.friendly_name||e.name||i),g.setAttribute("aria-checked",String(l?.state==="on")),g.disabled=c})}else if(["number","climate","humidity"].includes(r)){let E=function(C){if(d||!h||h[C]===h.value)return;d={before:h.value,timer:setTimeout(()=>{d=void 0,y(s)},5e3)};let u=h[C];y(s),p(`set_${_}`,{[_]:u})},g=r==="climate",v=r==="humidity",_=g?"temperature":v?"humidity":"value",S=()=>v?"%":g?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{h=v?pi(l):Ws(l,g,S()),d&&d.before!==h?.value&&(clearTimeout(d.timer),d=void 0)});let A=()=>v?l?.attributes?.humidity!=null:!g||rn(l);b("mdi:minus","Diminuer","Decrease",()=>E("down"),()=>h&&h.down!==h.value&&!d,A);let z=di(t);z.addEventListener("click",m),o.push(()=>{z.hidden=!A();let C=h?.value;z.textContent=C==null?"—":`${ke(s,10).format(C)}${S()?` ${S()}`:""}`,gt(z,`${It(s,"Détails","Details")} · ${z.textContent}`)}),b("mdi:plus","Augmenter","Increase",()=>E("up"),()=>h&&h.up!==h.value&&!d,A)}else if(r==="cover"){let v=function(_){if(l?.attributes?.assumed_state)return!0;let S=W(l?.attributes?.current_position);return _?l?.state!=="opening"&&(S===null?l?.state!=="open":S<100):l?.state!=="closing"&&(S===null?l?.state!=="closed":S>0)},g=_=>Ue(l,_);b("mdi:chevron-up","Ouvrir","Open",()=>p("open_cover"),()=>v(!0),()=>g(1)),b("mdi:stop","Arrêter","Stop",()=>p("stop_cover"),null,()=>g(8)),b("mdi:chevron-down","Fermer","Close",()=>p("close_cover"),()=>v(!1),()=>g(2))}else if(r==="media"){let g=()=>Ft(l?.state),v=()=>["off","standby"].includes(l?.state),_=e.hide||{},S=()=>v()?"turn_on":"turn_off";b("mdi:power","Marche / arrêt","Power",()=>p(S()),null,()=>!_.power_button&&Ue(l,v()?128:256)),b("mdi:skip-previous","Précédent","Previous",()=>p("media_previous_track"),()=>!v(),()=>!_.previous_button&&Ue(l,16)),b("mdi:skip-next","Suivant","Next",()=>p("media_next_track"),()=>!v(),()=>!_.next_button&&Ue(l,32));let E=()=>g()?Ue(l,1)?"media_pause":"media_stop":"media_play",A=b("mdi:play","Lecture","Play",()=>p(E()),()=>!v(),()=>!_.play_pause_button&&Ue(l,g()?4097:16384));o.push(()=>{let L=E(),x={media_pause:"pause",media_stop:"stop",media_play:"play"}[L];A.firstChild.icon=`mdi:${x}`;let P=L==="media_stop"?It(s,"Arrêter","Stop"):g()?"Pause":It(s,"Lecture","Play");gt(A,P)});let z=b("mdi:volume-high","Couper le son","Mute",()=>p("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!v(),()=>!_.volume_button&&Ue(l,8));o.push(()=>{let L=l?.attributes?.is_volume_muted===!0;z.firstChild.icon=L?"mdi:volume-off":"mdi:volume-high",z.setAttribute("aria-pressed",String(L)),L&&gt(z,It(s,"Rétablir le son","Unmute"))});let C=()=>!_.volume_button&&Ue(l,1024)&&!Ue(l,4);b("mdi:volume-minus","Baisser le volume","Volume down",()=>p("volume_down"),()=>!v(),C),b("mdi:volume-plus","Monter le volume","Volume up",()=>p("volume_up"),()=>!v(),C);let u=document.createElement("input");u.type="range",u.min="0",u.max="100",u.step="1",t.append(u),u.addEventListener("change",()=>{p("volume_set",{volume_level:Number(u.value)/100})===!1&&(u.value=String(Math.round((W(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let L=W(l?.attributes?.volume_level);u.hidden=_.volume_button===!0||!Ue(l,4),u.disabled=c||v()||L===null,u.matches(":active")||(u.value=String(Math.round((L??0)*100))),gt(u,"Volume"),u.setAttribute("aria-valuetext",`${u.value} %`)})}else if(r==="select"){let g=Qe(n);t.append(g.el),o.push(()=>g.update(s,i,e.name,c,{...e,show_state:!0}))}return{update:y,dispose(){clearTimeout(d?.timer)}}}function La(t,e,n){let{entity:i,min:a,max:r,step:o=1,end_value:s,unit:l=""}=e,c=f("div","range",t),d=G(e.color,"");d&&c.style.setProperty("--range-accent",d);let h=f("output","range-value",c),m=f("input","range-input",c),p=f("span","range-error",c);p.hidden=!0,p.setAttribute("role","alert"),m.type="range",m.min=a,m.max=s==null?r:r+o,m.step=o;let y,b,g=!1,v;function _(C){let u=C==null?"—":C===s?s:[C,l].filter(L=>L!=="").join(" ");c.style.setProperty("--range-fill",(Number(m.value)-a)/(Number(m.max)-a)*100+"%"),T(h,u),m.setAttribute("aria-valuetext",u)}let S=i.split(".")[0],E=(C,u)=>S==="input_text"?C===u:Number(C)===W(u),A=()=>s!=null&&Number(m.value)>r?s:m.value;function z(C){y=C;let u=y.states?.[i],L=u?.state;if(b!==void 0&&E(b,L)&&(clearTimeout(v),b=void 0),m.disabled=!u||["unknown","unavailable"].includes(L)||b!==void 0,m.setAttribute("aria-label",e.label||u?.attributes?.friendly_name||i),b!==void 0||g)return;let x=L!=null&&L!==""&&Number.isFinite(Number(L));m.value=s!=null&&L===s?m.max:x?Math.min(Number(L),r):a,_(s!=null&&L===s||x?L:null)}m.addEventListener("input",()=>{g=!0,p.hidden=!0,_(A())});for(let C of["blur","pointercancel"])m.addEventListener(C,()=>{g=!1,z(y)});return m.addEventListener("change",()=>{g=!1;let C=A();if(E(C,y.states[i]?.state)){z(y);return}if(be(y,n,i,{action:"perform-action",perform_action:S+".set_value",target:{entity_id:i},data:{value:S==="input_text"?C:Number(C)}},m)===!1){z(y);return}b=C,m.disabled=!0,v=setTimeout(()=>{b=void 0,T(p,(y.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),p.hidden=!1,z(y)},8e3)}),{update:z,dispose(){clearTimeout(v)}}}var R={fontFamily:'var(--signature-font-family, var(--ha-font-family-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif))',background:"var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",radius:"var(--signature-card-border-radius, 22px)",border:"1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color, #202124) 5%, transparent))",shadow:"var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / 3.5%)))",hoverOpacity:"var(--signature-card-hover-opacity, .03)"};var sn=`
:host { display:block; min-width:0; container-type:inline-size; }
* { box-sizing:border-box; }
:host([hidden]),[hidden] { display:none !important; }
ha-card {
  --radius:${R.radius};
  --inner-radius:max(0px,calc(var(--radius) - 1px));
  --surface:${R.background};
  --command:var(--signature-control-background,color-mix(in srgb,var(--primary-text-color,#202124) 5%,var(--surface)));
  --pill:max(0px,calc(var(--radius) - 10px));
  display:flex; flex-wrap:wrap; align-items:center; gap:4px; position:relative; isolation:isolate;
  min-width:0; min-height:56px; padding:5px 9px; border-radius:var(--radius);
  background:var(--surface); color:var(--primary-text-color,#202124);
  border:${R.border};
  box-shadow:${R.shadow};
  font-family:${R.fontFamily};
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
@media (hover:hover) { .no-hover .main:hover { background:transparent; } ha-card:not(.no-hover) .main:hover { background:color-mix(in srgb,currentColor calc(${R.hoverOpacity}*100%),transparent); } }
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
${ft}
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
`;var ln=new WeakMap,Rt={action:"more-info"},Na={action:"none"},$s=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function Vs(t,e,n){if(typeof t.icon_color=="string"&&t.icon_color.trim()||n==="media")return t;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[e?.attributes?.hvac_action];return{...t,icon_color:r||(e?.state==="off"?"var(--secondary-text-color)":t.color)}}let i=e?.state??"";return!(/\d/.test(i)||String(e?.attributes?.unit_of_measurement??"").includes("°"))&&$s.has(i)?t:{...t,icon_color:"var(--primary-text-color, #202124)"}}function Hs(t,e){let{fill:n,entity:i}=e;if(!n||n.enabled===!1||!["none","toggle"].includes(an(e)))return null;let a=t.states?.[i],r=W(a?.state),o=n.reference_entity&&t.states?.[n.reference_entity],s=W(n.reference_entity?o?.state:n.max);return n.reference_entity&&(a?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||r===null||s===null||s<=0?null:Math.min(100,Math.max(0,r/s*100))}function Ks(t,e,n){if(!n||!e.includes("**")){T(t,e);return}if(t.dataset.boldText===e&&t.querySelector("strong"))return;t.dataset.boldText=e;let i=e.split(/(\*\*[^*]+\*\*)/g);t.replaceChildren(...i.map(a=>{if(!a.startsWith("**")||!a.endsWith("**"))return document.createTextNode(a);let r=f("strong");return r.textContent=a.slice(2,-2),r}))}function Us(t,e,n,i,a,r){let o=n.entity||a.entity;if(n.type==="select"){let _=Qe(i);return t.append(_.el),_.el.dataset.pinIndex=String(r+1),_.el.dataset.classes=n.css_class||"",Number.isFinite(n.width)&&(_.el.style.maxWidth=n.width+"px"),_.el.classList.toggle("flat",n.show_background===!1),n.subtitle&&(_.face.classList.toggle("inline-subtitle",n.subtitle_position==="inline"),T(f("span","sub-detail",_.face),n.subtitle)),S=>{_.el.hidden=!Re(S,n.visibility,o),_.update(S,o,n.name,!1,n)}}let s=n.type==="mode_badge"&&a.show_icon!==!1,l=n.type==="switch",c=a.compact_mode==="metrics"&&!s&&!l&&!!n.entity&&n.show_state!==!1,d=f("button",s?"mode-badge":l?"switch":"sub",s?e:t);d.dataset.classes=n.css_class||"",d.dataset.pinIndex=String(r+1),Number.isFinite(n.width)&&(d.style.width=n.width+"px");let h=!l&&!s&&n.show_icon!==!1&&(n.icon||n.image||n.illustration||n.show_icon===!0||!n.show_state&&!n.name)?f("span","sub-icon",d):null,m=l?null:f("span",c?"measurement-label":"caption",d),p=c?f("span","measurement-reading",d):null,y=p&&f("span",null,p),b=p&&f("span","measurement-unit",p);d.classList.toggle("measurement",c);let g=!l&&!s&&n.subtitle?f("span","sub-detail",d):null;g&&T(g,n.subtitle);let v;return d.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&d.setAttribute("role","switch"),_=>{if(d.hidden=!Re(_,n.visibility,o),d.hidden)return;let S=_.states?.[o],E=n.name??(n.show_name||s||c?S?.attributes?.friendly_name:"");s&&!n.name&&(E=S?.state==="on"?"Auto":S?.state==="off"?(_.language||"").startsWith("fr")?"Manuel":"Manual":"—");let A=n.show_state??(!h&&!E&&!l),z=n.show_name===!1?"":E,C;if(c){let w=Me(_,o,n.attribute,n.precision,n.fixed_precision),M=n.numeric_only&&!w.numeric;C=M?"—":w.text,T(m,z),m.hidden=!z,T(y,M?"—":w.value),T(b,w.unit),b.hidden=!w.unit||M}else C=A?et(_,o,n):"";let u=[z,C].filter(Boolean).join(" "),L=String(u||E||S?.attributes?.friendly_name||o||"—"),x=W(n.opacity);if(d.style.opacity=x===null?"":String(Math.max(0,Math.min(1,x))),l&&n.color&&d.style.setProperty("--switch-accent",G(n.color,"var(--accent)")),!l&&!s&&n.color&&(d.style.color=G(n.color,"")),!s&&!l&&n.show_background!==!1&&n.background&&(d.style.backgroundColor=G(n.background,"")),d.style.setProperty("--sub-border",G(n.border_color,"transparent")),d.setAttribute("aria-label",[L,n.subtitle].filter(Boolean).join(" · ")),d.title=L,m&&!c&&T(m,s?L.charAt(0):u),l&&d.setAttribute("aria-checked",String(S?.state==="on"||S?.state==="locked")),h){let w=[n.image,n.illustration,_.themes?.darkMode,n.icon||S?.attributes?.icon,S?.attributes?.entity_picture,!!S];(!v||w.some((M,N)=>M!==v[N]))&&(h.replaceChildren(Ve(_,o,n)),v=w),h.firstChild?.localName==="ha-state-icon"&&(h.firstChild.hass=_,h.firstChild.stateObj=S),(n.color||n.icon_color||n.color_thresholds)&&(qe(h,{...n,show_background:!1},_,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(d.style.backgroundColor=`color-mix(in srgb, ${h.style.color} 16%, var(--surface))`))}s&&n.background&&(d.style.backgroundColor=G(n.background,"")),s&&n.color&&(d.style.color=G(n.color,""));let P=l||s?{action:"toggle"}:o?Rt:Na;Q(d,_,i,o,{...n,tap_action:n.tap_action??P})}}function Js(t,e){let n=f("style");n.textContent=sn;let i=f("ha-card"),a=e.compact_mode==="metrics";i.classList.toggle("compact-metrics",a),i.classList.toggle("commands-only",e.commands_only===!0),i.classList.toggle("presence-indicators",e.presence_indicators===!0),i.classList.toggle("controls-stacked",e.control_layout==="stacked"),i.classList.toggle("subs-below",e.sub_button_layout==="below"),i.classList.toggle("subs-responsive",e.sub_button_layout==="responsive"),Number.isInteger(e.sub_button_columns)&&e.sub_button_columns>0&&(i.classList.add("subs-columns"),i.style.setProperty("--sub-columns",Math.min(12,e.sub_button_columns))),Number.isFinite(e.text_value_size)&&i.style.setProperty("--text-value-size",e.text_value_size+"px"),t.replaceChildren(n,i);let r=f("div","gauge",i),o=f("button","main",i),s=f("div","identity",i),l=f("span","icon-box",s),c=f(e.icon_actions?"button":"span","icon",l),d=f("span","words",s),h=f("span","name",d),m=f("button","secondary",d),p=e.tap_action?.action??e.tap_action??(e.entity?"more-info":"none");if(a&&["navigate","more-info"].includes(p)){let F=K("mdi:chevron-right");F.className="compact-chevron",s.append(F)}let y=e.value_style==="button_flat",b=(e.value_style==="button"||y)&&!!e.entity,g=e.value_secondary!=null?f("div","value-stack",i):null,v=f(e.entity?"button":"span","value",g??i),_=f("span","reading",v),S=f("span","unit",v),E=g&&f("button","value-detail",g),A=f("div","subs",i),z=f("div","controls",i);e.sub_buttons_position==="end"&&i.append(A);let C=e.range&&La(i,e.range,t.host);i.classList.toggle("has-range",!!C);let u=on(z,e,t.host),L=(e.sub_buttons??[]).filter(Boolean),x=new Map;function P(F){if(!F)return A;if(!x.has(F)){let q=f("div","lane",A);q.dataset.group=F,x.set(F,q)}return x.get(F)}let w=L.map((F,q)=>Us(P(F.group_name),l,F,t.host,e,q)),M=ge(e),N,j,V={root:t,config:e,card:i,update:ae,dispose(){u.dispose(),C?.dispose()}};function ae(F){let q=e.entity,D=F.states?.[q],X=an(e),se=e.compact_mode==="value",J=e.name??D?.attributes?.friendly_name??q??"—",Y=!!q||[e.tap_action,e.hold_action,e.double_tap_action].some(Boolean),le=e.tap_action??(q?Rt:Na);o.hidden=!Y||e.presence_indicators===!0,o.setAttribute("aria-label",String(J)),Q(o,F,t.host,q,{...e,tap_action:le}),i.style.setProperty("--accent",G(e.color)),i.dataset.controlKind=X,i.classList.toggle("no-hover",e.hover===!1),i.classList.toggle("tinted",String(e.color_background).toLowerCase()==="true"),i.style.borderColor=G(e.border_color,"");let te=W(e.flat_button_padding);te!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,te))}px`);let I=Hs(F,e);r.hidden=I===null,I!==null&&i.style.setProperty("--fill",`${I}%`),h.hidden=e.show_name===!1,h.classList.toggle("two-lines",e.name_lines===2||!se),T(h,String(J));let $=Me(F,q,e.attribute,e.precision);if(e.state!=null){let fe=String(e.state),k=fe.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);$={text:fe,value:k?k[1].trim():fe,unit:k?.[2]||"",numeric:W(fe)!==null||!!k}}if(v.hidden=!se||e.show_state===!1||["number","climate","humidity"].includes(X)||!q&&e.state==null,v.classList.toggle("button",b),v.classList.toggle("flat",y||e.value_background===!1),v.classList.toggle("textual",!$.numeric&&!/^\d+:\d\d(:\d\d)?$/.test($.value)),q&&(Q(v,F,t.host,q,{tap_action:Rt}),v.setAttribute("aria-label",`${J} · ${$.text}`)),T(_,$.value),T(S,$.unit),S.hidden=!$.unit,g){let{text:fe,entity:k}=He(F,e.value_secondary,q);g.hidden=v.hidden,E.hidden=!fe,E.classList.toggle("action",!!k),E.tabIndex=k?0:-1,k&&Q(E,F,t.host,k,{tap_action:Rt}),T(E,fe)}let H=He(F,e.secondary,q);e.secondary==null&&!se&&e.show_state!==!1&&(q||e.state!=null)&&(H.text=X==="media"&&D?.attributes?.media_title?[D.attributes.media_title,D.attributes.media_artist].filter(Boolean).join(" · "):$.text),m.hidden=!H.text,m.classList.toggle("multiline",e.multiline===!0||se&&e.secondary!=null&&e.multiline!==!1),m.classList.toggle("action",!!H.entity),m.tabIndex=H.entity?0:-1,H.entity&&Q(m,F,t.host,H.entity,{tap_action:Rt}),Ks(m,H.text,e.secondary_bold);let re=e.show_spool_color?"color":e.secondary_swatch_attribute,ne=e.show_spool_color?"empty":e.secondary_swatch_empty_attribute,pe=D?.attributes?.[re];if(e.show_spool_color!==!1&&re&&H.text&&!["unknown","unavailable"].includes(D?.state)&&D?.attributes?.[ne]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(pe)&&!(pe.length===9&&pe.endsWith("00"))){let fe=f("span","secondary-swatch");fe.style.backgroundColor=pe.slice(0,7),m.querySelector(".secondary-swatch")?.remove(),m.prepend(fe)}else m.querySelector(".secondary-swatch")?.remove();s.hidden=!!e.commands_only||e.presence_indicators===!0,e.icon_actions&&(c.setAttribute("aria-label",e.icon_actions.label||J),Q(c,F,t.host,q,e.icon_actions));let oe=[!!D,D?.attributes?.entity_picture,D?.attributes?.icon,F.themes?.darkMode];(!N||oe.some((fe,k)=>fe!==N[k]))&&(c.replaceChildren(Ve(F,q,e)),N=oe),c.firstChild?.localName==="ha-state-icon"&&(c.firstChild.hass=F,c.firstChild.stateObj=D);let he=e.icon_rgb&&ht(D),we=he?"rgb("+he.join(", ")+")":void 0;qe(c,we?{...e,color:we,icon_color:we}:Vs(e,D,X),F,q),c.style.stroke=he&&Qn(he)?"var(--primary-text-color)":"",c.style.strokeWidth=c.style.stroke?"1.5px":"",c.hidden=e.show_icon===!1,j?.remove(),j=ue(F,e,M),j?(l.append(j),l.style.minWidth=c.hidden?"16px":""):l.style.minWidth="",l.hidden=c.hidden&&!j;for(let fe of w)fe(F);for(let fe of x.values())fe.hidden=![...fe.children].some(k=>!k.hidden);A.hidden=![...A.children].some(fe=>!fe.hidden),C?.update(F),u.update(F),Ce(i,F,e,M),e.commands_only&&lt(V,!A.hidden||t.host.editMode||t.host.preview)}return V}function cn(t,e,n){let i=ln.get(t);if(!i||i.config!==e||i.card.parentNode!==t){let a=i?.ownsHidden;i?.dispose(),i=Js(t,e),i.ownsHidden=a,ln.set(t,i),a&&!e.commands_only&&lt(i,!0)}i.update(n)}function dn(t){let e=ln.get(t);e&&lt(e,!0),e?.dispose(),ln.delete(t)}function tt(t,{intervals:e=10,majorEvery:n=5,labels:i=!1}={}){let a=f("div","scale",t),r=f("div","ticks",a);r.setAttribute("aria-hidden","true");let o=f("div","graduations",r),s=Array.from({length:e+1},(c,d)=>{let h=f("span","mark",o);return h.style.setProperty("--mark",d/e*100+"%"),h.toggleAttribute("data-major",d%n===0),h});f("span","knob",r);let l=f("input","ruler",a);if(l.type="range",i){let c=f("div","ruler-labels",a);c.setAttribute("aria-hidden","true");for(let d=0;d<=e;d+=n)f("span","",c).textContent=String(d/e*100)}return{scale:a,input:l,setBounds(c,d,h){l.min=String(c),l.max=String(d),l.step=String(h)},paint(c,d,h){h||(l.value=String(c));let m=Number(l.min),p=Number(l.max),y=Math.min(1,Math.max(0,(c-m)/(p-m)));a.style.setProperty("--position",y*100+"%"),s.forEach((b,g)=>b.toggleAttribute("data-reached",g/e<=y)),l.setAttribute("aria-valuetext",d)}}}function un(t,e,n,i){let a=typeof i=="string"?i:i?.action,r=f("span","mode-badge",e),o=a&&a!=="none"?f("button","mode-toggle",t):null;return r.setAttribute("role","img"),o&&r.setAttribute("aria-hidden","true"),(s,l,c,d=!1)=>{let h=l.mode_badge,m=String(h?.state??s.states?.[l.automation_entity]?.state??"").trim().toLowerCase(),p=m==="on"||m==="auto",y=["off","manuel","manual"].includes(m);if(r.hidden=!p&&!y||d&&!h,o&&(o.hidden=r.hidden),r.hidden)return;let b=p?c?"Automatique":"Automatic":c?"Manuel":"Manual";if(r.dataset.auto=String(p),T(r,p?"A":"M"),r.setAttribute("aria-label",b),o){let g=c?"Basculer le mode":"Switch mode";o.setAttribute("aria-label",`${b} · ${g}`),o.title=o.getAttribute("aria-label"),Q(o,s,n,l.automation_entity||l.entity,{tap_action:i})}}}var Gs=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],ja=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),Ta=new Map([...ja.keys()].map((t,e)=>[t,e])),Pa=t=>Ta.get(t.toLowerCase())??Ta.size;function Ys(t){return Array.isArray(t)?[...new Set(t.filter(e=>typeof e=="string"&&e.trim()))].sort((e,n)=>Pa(e)-Pa(n)):[]}function Fa(t,e,n){let i=f("div","climate-footer",t),a=f("div","hvac-modes",i);a.setAttribute("role","group");let r=Gs.map(([P,w,M,N])=>{let j=f("button","hvac-mode-button",a);j.dataset.mode=P,j.append(K(N));let V=f("span",null,j);return j.addEventListener("click",()=>L("hvac_mode",P,j)),{mode:P,fr:w,en:M,button:j,label:V}}),o=f("div","fan-footer",i);o.setAttribute("role","group");let s=f("span","fan-label",o);s.append(K("mdi:fan"));let l=f("span",null,s),c=f("div","fan-stepper",o),d=f("button","fan-step",c);d.append(K("mdi:minus"));let h=f("output","fan-level",c),m=f("span","fan-value",h),p=f("span","fan-bars",h);p.setAttribute("aria-hidden","true");let y=Array.from({length:3},()=>f("span",null,p)),b=f("button","fan-step",c);b.append(K("mdi:plus"));let g,v,_,S,E,A,z,C=P=>P==="hvac_mode"?v?.state:v?.attributes?.fan_mode;function u(){clearTimeout(z),A=void 0}function L(P,w,M){let N=C(P);if(M.disabled||!w||w===N||A)return;A={key:P,previous:N},z=setTimeout(()=>{u(),x()},5e3),be(g,e,n,{action:"perform-action",perform_action:`climate.set_${P}`,target:{entity_id:n},data:{[P]:w}},M)===!1&&u(),x()}function x(){let P=C("hvac_mode"),w=v?.attributes?.hvac_modes;a.setAttribute("aria-label",S?"Mode de la climatisation":"HVAC mode");for(let{mode:D,fr:X,en:se,button:J,label:Y}of r)J.hidden=!Array.isArray(w)||!w.includes(D),J.disabled=!_||!!A||J.hidden,J.setAttribute("aria-pressed",String(P===D)),T(Y,S?X:se);a.hidden=r.every(({button:D})=>D.hidden);let M=S?"Ventilation":"Fan speed",N=C("fan_mode"),j=E.indexOf(N),V=ja.get(String(N).toLowerCase()),ae=E.filter(D=>D.toLowerCase()!=="auto"),F=Math.round((ae.indexOf(N)+1)/Math.max(1,ae.length)*y.length),q=!_||P==="off"||!!A;o.hidden=!E.length,o.setAttribute("aria-label",M),o.toggleAttribute("data-disabled",!_||P==="off"),T(l,M),T(m,_?V?.[S?0:1]??N??"—":"—"),y.forEach((D,X)=>D.toggleAttribute("data-filled",_&&X<F)),d.setAttribute("aria-label",S?"Réduire la ventilation":"Decrease fan speed"),b.setAttribute("aria-label",S?"Augmenter la ventilation":"Increase fan speed"),d.disabled=q||j<=0,b.disabled=q||j>=E.length-1,i.hidden=a.hidden&&o.hidden}return d.addEventListener("click",()=>L("fan_mode",E[E.indexOf(C("fan_mode"))-1],d)),b.addEventListener("click",()=>L("fan_mode",E[E.indexOf(C("fan_mode"))+1],b)),{update(P,w,M,N){g=P,v=w,_=M,S=N,E=Ys(v?.attributes?.fan_modes),A&&(!_||C(A.key)!==A.previous)&&u(),x()},dispose:u}}var hi=135,bt=36;function pn(t){let e=f("div","scale dial-scale",t),n=f("div","ticks dial-ticks",e);n.setAttribute("aria-hidden","true");let i=Array.from({length:bt+1},(a,r)=>{let o=f("span","dial-mark",n);return o.style.setProperty("--dial-rotation",String(2*r/bt-1)),o.toggleAttribute("data-major",r%6===0),o});return{scale:e,ticks:n,paintDial(a){i.forEach((r,o)=>r.toggleAttribute("data-reached",a!==null&&o/bt<=a))}}}var mn=`
.dial-scale { position:absolute; inset:0; height:auto; margin:0; z-index:1; border-radius:50% }
.dial-ticks { position:absolute; inset:0; pointer-events:none; direction:ltr }
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit {
  position:absolute; inset:0; transform:rotate(calc(var(--dial-rotation,0) * var(--dial-sweep,${hi}deg)));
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
`;var Ia=(t,e)=>Math.max(-e,Math.min(e,t)),Ra=t=>Array.from({length:bt+1},(e,n)=>{let i=2*Math.PI*n/bt;return`${50+t*Math.cos(i)}% ${50+t*Math.sin(i)}%`}),Xs=`polygon(evenodd,${[...Ra(50),...Ra(27.5)].join(",")})`;function qa(t,e){let n=f("div","dial-meter",t),i=f("div","dial-face",n),{scale:a,ticks:r,paintDial:o}=pn(i),s=f("span","dial-orbit",r);f("span","dial-knob",s);let l=f("input","ruler dial-input",a);l.type="range";let c=f("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=Xs,c.addEventListener("click",y=>y.stopPropagation());let d;function h(){let y=d?.id;d=void 0,y!=null&&c.hasPointerCapture(y)&&c.releasePointerCapture(y)}function m(y){let b=i.getBoundingClientRect(),g=y.clientX-b.left-b.width/2,v=y.clientY-b.top-b.height/2;return{angle:Math.atan2(g,-v)*180/Math.PI,distance:Math.hypot(g,v)/(b.width/2)}}function p(){let y=Number(l.min),b=Number(l.max),{rotation:g,sweep:v}=d;l.valueAsNumber=y+(g+v)/(2*v)*(b-y),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",y=>{if(l.disabled||!y.isPrimary||y.button!==0)return;y.preventDefault();let{angle:b,distance:g}=m(y);if(g<.55||g>1.16)return;l.focus({preventScroll:!0}),c.setPointerCapture(y.pointerId);let v=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||hi;d={id:y.pointerId,angle:b,sweep:v,rotation:Ia(b,v)},p()}),c.addEventListener("pointermove",y=>{if(l.disabled||d?.id!==y.pointerId)return;let{angle:b,distance:g}=m(y);if(g<.35)return;let v=(b-d.angle+540)%360-180;d.rotation=Ia(d.rotation+v,d.sweep),d.angle=b,p()}),c.addEventListener("pointerup",y=>{d?.id===y.pointerId&&(h(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",h);for(let y of["pointercancel","lostpointercapture"])c.addEventListener(y,b=>{d?.id===b.pointerId&&(h(),e())});return{face:i,scale:a,input:l,setBounds(y,b,g){h(),l.min=String(y),l.max=String(b),l.step=String(g)},paint(y,b,g){g||(l.value=String(y));let v=Number(l.min),_=Number(l.max),S=Math.max(0,Math.min(1,(y-v)/(_-v)));s.style.setProperty("--dial-rotation",String(2*S-1)),o(S),l.setAttribute("aria-valuetext",b)}}}var fi=`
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
`,yt=`
:host { display:block; min-width:0; height:100%; container-type:inline-size }
* { box-sizing:border-box }
:host([hidden]),[hidden] { display:none !important }
ha-card {
  --surface:${R.background};
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --tone:var(--accent-override,var(--device-tone,var(--quiet)));
  display:grid; grid-template-rows:1fr auto auto; row-gap:2px; min-height:128px; height:100%;
  padding:7px 7px 1px; border-radius:${R.radius};
  background:var(--surface); color:var(--ink);
  border:${R.border};
  box-shadow:${R.shadow};
  font-family:${R.fontFamily};
  font-variant-numeric:tabular-nums;
}
button,input { font:inherit; color:inherit }
button { min-width:0; border:0; background:transparent; padding:0; cursor:pointer }
button:disabled { opacity:.42; cursor:default }
button:focus-visible,.scale:has(input:focus-visible) { outline:2px solid var(--primary-color,#2196f3); outline-offset:-2px; border-radius:8px }
.heading-row { display:grid; position:relative; min-width:0 }
.heading { display:flex; align-items:center; gap:7px; padding-inline:3px; min-height:25px; text-align:start }
.name { min-width:0; white-space:normal; overflow-wrap:anywhere; line-height:1.15; font-size:var(--signature-name-font-size,14px); font-weight:var(--signature-font-weight-semibold,600) }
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
${fi}
`;var xt="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",Ba=yt+mn+`
ha-card {
  --heating-tone:light-dark(#a64239,#ec9382); --cooling-tone:light-dark(#26679d,#8fbfe4);
  --control-surface:color-mix(in srgb,var(--ink) 4%,var(--surface));
}
ha-card[data-state=heating] { --device-tone:var(--heating-tone) }
ha-card[data-state=cooling] { --device-tone:var(--cooling-tone) }
ha-card[data-state=idle] { --device-tone:light-dark(#267060,#75b9a7) }
.current { color:var(--quiet); font-size:var(--signature-caption-font-size,12px); font-weight:400; line-height:1; white-space:nowrap }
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
`;var hn=new WeakMap,Oa=new Set(["unavailable","unknown"]),Zs=new Set(["heating","preheating"]);function Qs(t,e,n){let i=t.host,a=e.entity,r=f("style");r.textContent=Ba;let o=f("ha-card","thermostat");t.replaceChildren(r,o);let s=f("div","heading-row",o),l=f("button","heading",s),c=f("span","icon-box",l),d=K("mdi:radiator");f("span","icon",c).append(d);let h=un(s,c,i,e.mode_badge?.tap_action),m=e.variant==="dial",p=m?f("div","dial-controls",o):o,y=m?qa(p,H):null;o.toggleAttribute("data-dial",m);let b=f("span","name",l),g=m?p:f("div","controls",o),v=f("button","step decrease",g);v.append(K("mdi:minus"));let _=f("div","readings",y?.face??g),S=f("output","setpoint",_),E=f("span","reading",S),A=f("span","unit",S),z=f("span","current",_),C=f("button","step increase",g);C.append(K("mdi:plus"));let u=y??tt(o),{scale:L,input:x}=u,P=e.climate_controls?Fa(o,i,a):null,w,M,N,j,V,ae,F,q,D,X,se=e.mode_buttons??[],J=se.length?f("div","mode-footer",o):null,Y=J&&f("div","mode-controls",J);Y?.setAttribute("role","group");let le=se.map((ne,pe)=>{let oe=f("button","mode-button",Y);oe.dataset.pinIndex=pe+1;let he=f("span",null,oe);return oe.addEventListener("click",()=>{oe.disabled||oe.hidden||oe.getAttribute("aria-pressed")==="true"||be(w,i,a,e.mode_buttons[pe].tap_action,oe)}),{button:oe,label:he}});function te(){let ne=X??q??N,pe=ne==null?"—":ae(ne);T(E,pe),T(A,ne==null?"":j),S.setAttribute("aria-label",ne==null?"—":`${pe} ${j}`);let oe=q!=null;v.disabled=!M||oe||M.down===M.value,C.disabled=!M||oe||M.up===M.value,L.hidden=!M||M.min===M.max,x.disabled=L.hidden||oe,!L.hidden&&u.paint(ne,`${pe} ${j}`,X!=null)}function I(){clearTimeout(D),q=void 0}function $(ne,pe){if(X=void 0,!M||q!=null||!Number.isFinite(ne)||ne===M.value||ne<M.min||ne>M.max){te();return}be(w,i,a,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:a},data:{temperature:ne}},pe)!==!1&&(q=ne,D=setTimeout(()=>{I(),te()},5e3)),te()}v.addEventListener("click",()=>$(M?.down,v)),C.addEventListener("click",()=>$(M?.up,C)),x.addEventListener("input",()=>{!M||q!=null||!Number.isFinite(x.valueAsNumber)||(X=x.valueAsNumber,te())}),x.addEventListener("change",()=>$(x.valueAsNumber,x));function H(){X=void 0,te()}x.addEventListener("blur",H),x.addEventListener("pointercancel",H);function re(ne,pe){w=ne,e=pe;let oe=w.states?.[a],he=oe?.attributes??{},we=!!oe&&!Oa.has(oe.state),k=(w.locale?.language||w.language||"en").startsWith("fr"),B=j;j=w.config?.unit_system?.temperature||"°C",V=ke(w,2).format,ae=y&&j==="°C"?ke(w,2,1).format:V;let ee=M;M=ui(oe,j),!M||B!==j||ee?.min!==M.min||ee?.max!==M.max||ee?.step!==M.step?(X=void 0,I(),M&&u.setBounds(M.min,M.max,M.step)):ee.value!==M.value&&I(),N=we&&rn(oe)?W(he.temperature):null;let Z=String(e.name||he.friendly_name||a||"Thermostat");T(b,Z),l.disabled=!a,l.setAttribute("aria-label",Z),Q(l,w,i,a,{...e,tap_action:e.tap_action??{action:"more-info"}}),x.setAttribute("aria-label",(k?"Consigne":"Setpoint")+" · "+Z),v.setAttribute("aria-label",k?"Diminuer la consigne":"Decrease setpoint"),C.setAttribute("aria-label",k?"Augmenter la consigne":"Increase setpoint");let me=!we||oe.state==="off"?"off":Zs.has(he.hvac_action)?"heating":he.hvac_action==="cooling"?"cooling":"idle";o.dataset.state=me,typeof w.themes?.darkMode=="boolean"&&(o.style.colorScheme=w.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",G(e.color,"")),d.style.color=G(e.icon_color,""),d.icon=e.icon||he.icon||(me==="heating"?"mdi:fire":me==="cooling"?"mdi:snowflake":"mdi:radiator");let ze=we?W(he.current_temperature):null;if(z.hidden=ze==null,ze!=null){T(z,`${V(ze)}°`);let Ge=k?"Température actuelle":"Current temperature";z.setAttribute("aria-label",`${Ge} · ${V(ze)} ${j}`),z.title=z.getAttribute("aria-label")}if(P?.update(w,oe,we,k),Y){let Ge=w.states?.[e.mode_entity||e.automation_entity||a],Pe=String(e.mode_state??Ge?.state??"").trim(),We=Pe!==""&&!Oa.has(Pe);Y.setAttribute("aria-label",k?"Mode du thermostat":"Thermostat mode"),le.forEach(({button:_e,label:st},$e)=>{let Jt=e.mode_buttons[$e],ga=String(Jt.name??"").trim(),ba=String(Jt.state??"").trim(),ya=Jt.tap_action?.action??Jt.tap_action;T(st,ga),_e.hidden=!ga||!ba||!ya||ya==="none",_e.disabled=!we||!We,_e.setAttribute("aria-pressed",String(we&&We&&ba===Pe))}),J.hidden=le.every(({button:_e})=>_e.hidden)}h(w,e,k,!!J&&!J.hidden);let je=ge(e);F?.remove(),F=ue(w,e,je),F&&c.append(F),Ce(o,w,e,je),te()}return{rawConfig:n,isDial:m,card:o,update:re,dispose(){I(),P?.dispose()}}}function Da(t,e,n,i=e){let a=hn.get(t);(!a||a.rawConfig!==i||a.isDial!==(e.variant==="dial")||a.card.parentNode!==t)&&(a?.dispose(),a=Qs(t,e,i),hn.set(t,a)),a.update(n,e)}function Wa(t){hn.get(t)?.dispose(),hn.delete(t)}var $a=yt+`
ha-card[data-open] { --device-tone:light-dark(#2d6597,#87b7e5) }
ha-card[data-moving] .setpoint { color:var(--tone) }
ha-card:not([data-ruler],[data-illustrated]) { grid-template-rows:1fr auto; min-height:76px; padding:6px 6px 3px }
.heading { min-height:28px; padding-inline:2px }
.words { display:grid; gap:1px; min-width:0 }
.subtitle {
  color:var(--quiet); font-size:var(--signature-caption-font-size,12px);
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
`;var fn=new WeakMap,el=1,tl=2,nl=4,il=8,al=new Set(["unavailable","unknown"]),gi={open_cover:{direction:"opening",state:"open",end:100,feature:el},close_cover:{direction:"closing",state:"closed",end:0,feature:tl}};function rl(t){let e=t?.state??"unavailable",n=!!t&&!al.has(e),i=t?.attributes,a=W(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,o=n?i?.supported_features??0:0;return{state:e,available:n,position:r,features:o,assumed:i?.assumed_state===!0,moving:e==="opening"||e==="closing",positionControl:r!=null&&!!(o&nl)}}function bi(t,e){return!(t.features&e.feature)&&!t.positionControl?!1:t.assumed?!0:t.moving?t.state!==e.direction:t.position==null?t.state!==e.state:t.position!==e.end}var ol={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function sl(t){let e=f("div","illustrated-cover",t),n=f("div","window-frame",e),i=f("div","window-glass",n);i.setAttribute("aria-hidden","true"),f("span","window-bar",i),f("span","window-slats",i);let a=f("div","scale window-scale",n),r=f("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o)),r.setAttribute("aria-valuetext",s)}}}function ll(t,e){let n=t.host,i=e.entity,a=ge(e),r=f("style");r.textContent=$a;let o=f("ha-card","cover");t.replaceChildren(r,o);let s=f("div","heading-row",o),l=f("button","heading",s),c=f("span","icon-box",l),d=K("mdi:window-shutter");f("span","icon",c).append(d);let h=un(s,c,n,e.mode_badge?.tap_action),m=f("span","words",l),p=f("span","name",m),y=f("span","subtitle",m),b=e.variant==="illustrated"?sl(o):null;o.toggleAttribute("data-illustrated",!!b);let g=f("div","controls",o),v=f("button","step",g);v.append(K("mdi:chevron-down"));let _=f("button","position",g),S=f("span","setpoint",_),E=f("span","reading",S),A=f("span","unit",S),z=K("mdi:stop");z.classList.add("stop"),_.append(z);let C=f("button","step",g);C.append(K("mdi:chevron-up"));let u=b??tt(o),{scale:L,input:x}=u;u.setBounds(0,100,1);let P,w,M,N,j,V,ae;function F(){let Y=ae??j?.position??w.position,le=Y!=null?`${Y} %`:ol[w.state]?.[M?0:1]??"—";if(T(E,Y??le),T(A,Y==null?"":"%"),S.toggleAttribute("data-text",Y==null),o.toggleAttribute("data-open",Y>0||w.moving||w.state==="open"),o.toggleAttribute("data-moving",w.moving),o.toggleAttribute("data-ruler",w.positionControl),b){let I=Y??(w.state==="open"?100:w.state==="closed"?0:null);b.frame.toggleAttribute("data-position-known",I!=null),b.frame.style.setProperty("--opening",`${I??100}%`)}C.disabled=!!j||!bi(w,gi.open_cover),v.disabled=!!j||!bi(w,gi.close_cover);let te=w.moving&&!!(w.features&il);z.hidden=!te,_.disabled=!te||j?.service==="stop_cover",_.setAttribute("aria-label",te?`${M?"Arrêter":"Stop"} · ${le}`:le),L.hidden=!w.positionControl,x.disabled=L.hidden||!!j,L.hidden||u.paint(Y,le,ae!=null)}function q(){clearTimeout(V),j=void 0}function D(Y,le,te){ae=void 0,be(P,n,i,{action:"perform-action",perform_action:`cover.${Y}`,target:{entity_id:i},...te==null?{}:{data:{position:te}}},le)!==!1&&(q(),j={service:Y,position:te,before:w},V=setTimeout(()=>{q(),F()},5e3)),F()}function X(Y,le){let te=gi[Y];j||!bi(w,te)||(w.features&te.feature?D(Y,le):D("set_cover_position",le,te.end))}v.addEventListener("click",()=>X("close_cover",v)),C.addEventListener("click",()=>X("open_cover",C)),_.addEventListener("click",()=>{_.disabled||D("stop_cover",_)}),x.addEventListener("input",()=>{x.disabled||!Number.isInteger(x.valueAsNumber)||(ae=x.valueAsNumber,F())}),x.addEventListener("change",()=>{let Y=x.valueAsNumber;!x.disabled&&Number.isInteger(Y)&&Y>=0&&Y<=100&&(Y!==w.position||w.moving)?D("set_cover_position",x,Y):se()});function se(){ae=void 0,F()}x.addEventListener("blur",se),x.addEventListener("pointercancel",se);function J(Y){P=Y;let le=P.states?.[i];if(w=rl(le),w.positionControl||(ae=void 0),j){let{service:I,before:$}=j;(!w.available||w.features!==$.features||w.state!==$.state||I!=="stop_cover"&&w.position!==$.position)&&q()}M=(P.locale?.language||P.language||"").startsWith("fr");let te=String(e.name||le?.attributes?.friendly_name||i||(M?"Volet":"Cover"));T(p,te),T(y,e.subtitle),y.hidden=!e.subtitle,l.disabled=!i,l.setAttribute("aria-label",[te,e.subtitle].filter(Boolean).join(" · ")),Q(l,P,n,i,{...e,tap_action:e.tap_action??{action:"more-info"}}),x.setAttribute("aria-label",`Position · ${te}`),v.setAttribute("aria-label",M?"Fermer":"Close"),C.setAttribute("aria-label",M?"Ouvrir":"Open"),typeof P.themes?.darkMode=="boolean"&&(o.style.colorScheme=P.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",G(e.color,"")),d.style.color=G(e.icon_color,""),d.icon=e.icon||le?.attributes?.icon||(w.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),h(P,e,M),N?.remove(),N=ue(P,e,a),N&&c.append(N),Ce(o,P,e,a),F()}return{config:e,card:o,update:J,dispose:q}}function Va(t,e,n){let i=fn.get(t);(!i||i.config!==e||i.card.parentNode!==t)&&(i?.dispose(),i=ll(t,e),fn.set(t,i)),i.update(n)}function Ha(t){fn.get(t)?.dispose(),fn.delete(t)}var Ka=yt+`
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
  font-size:var(--signature-caption-font-size,12px); direction:ltr }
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
`;var bn=new WeakMap,xi={action:"more-info"},cl={tap_action:{action:"toggle"},hold_action:xi},Ua=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],gn=t=>!!t&&!["unknown","unavailable"].includes(t.state),yi=t=>"#"+t.map(e=>Math.round(e).toString(16).padStart(2,"0")).join("");function Ja(t){let e=f("button","switch",t);return e.setAttribute("role","switch"),(n,i,a,r,o)=>{e.disabled=!gn(r),e.setAttribute("aria-label",o),e.setAttribute("aria-checked",String(r?.state==="on")),Q(e,n,i,a,cl)}}function dl(t,e,n){let i=f("section","light",t),a=f("div","device-row",i),r=f("button","heading",a),o=K("mdi:lightbulb-outline");f("span","icon",r).append(o);let s=f("span","name",r),l=f("div","palette",a),c=Ja(a);l.setAttribute("role","group");let d,h,m=yi(Ua[2][2]);function p(g,v){!gn(h)||!Gt(h)||be(d,e,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:g}},v)}let y=Ua.map(([g,v,_])=>{let S=f("button","swatch",l),E=yi(_);return S.style.setProperty("--swatch",E),S.addEventListener("click",()=>p(_,S)),{button:S,hex:E,fr:g,en:v}}),b=f("input","color-picker",f("label","swatch custom-color",l));return b.type="color",b.value=m,b.addEventListener("change",()=>{let g=b.value.slice(1).match(/../g).map(v=>Number.parseInt(v,16));p(g,b),b.value=m}),(g,v)=>{d=g;let _=h;h=d.states?.[n];let S=v?"Lumière":"Light",E=ht(h),A=E&&yi(E);h!==_&&A&&(m=A,b.value=A);let z=h?.state==="on";i.style.setProperty("--tone",z?A||"var(--yellow-color,#d89a43)":"var(--quiet)"),o.icon=z?"mdi:lightbulb-on":"mdi:lightbulb-outline",T(s,S),Q(r,d,e,n,{tap_action:xi}),c(d,e,n,h,S),l.hidden=!Gt(h),l.setAttribute("aria-label",v?"Couleurs de la lumière":"Light colors");for(let{button:C,hex:u,fr:L,en:x}of y)C.disabled=!gn(h),C.setAttribute("aria-label",v?L:x),C.setAttribute("aria-pressed",String(A===u));b.disabled=!gn(h),b.setAttribute("aria-label",v?"Choisir une autre couleur":"Choose another color")}}function ul(t,e){let n=t.host,i=e.entity,a=ge(e),r=f("style");r.textContent=Ka;let o=f("ha-card","humidifier");t.replaceChildren(r,o);let s=f("div","device-row",o),l=f("button","heading",s),c=f("span","icon-box",l),d=K("mdi:air-humidifier");f("span","icon",c).append(d);let h=f("span","name",l),m=Ja(s),p=f("output","setpoint",o),y=f("span","",p);T(f("span","unit",p),"%");let b=tt(o),{scale:g,input:v}=b,_=f("div","bounds",o);_.setAttribute("aria-hidden","true");let S=f("span","",_),E=f("span","",_),A=e.light_entity&&dl(o,n,e.light_entity),z,C,u,L,x,P,w,M=F=>`${P(F)} %`;function N(){let F=u??L??C?.value;p.hidden=F==null,F!=null&&T(y,P(F));let q=!!C&&C.min<C.max;g.hidden=_.hidden=!q,v.disabled=!q||L!=null,q&&(T(S,M(C.min)),T(E,M(C.max)),b.paint(F,M(F),u!=null))}function j(){clearTimeout(x),L=void 0}v.addEventListener("input",()=>{v.disabled||!Number.isFinite(v.valueAsNumber)||(u=v.valueAsNumber,N())}),v.addEventListener("change",()=>{let F=v.valueAsNumber;u=void 0,!v.disabled&&Number.isFinite(F)&&F!==C.value&&F>=C.min&&F<=C.max&&be(z,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:F}},v)!==!1&&(L=F,x=setTimeout(()=>{j(),N()},5e3)),N()});let V=()=>{u=void 0,N()};v.addEventListener("blur",V),v.addEventListener("pointercancel",V);function ae(F){z=F;let q=z.states?.[i],X=(z.locale?.language||z.language||"en").startsWith("fr");P=ke(z,2).format;let se=e.name||q?.attributes?.friendly_name||i||(X?"Humidificateur":"Humidifier");T(h,se),l.disabled=!i,Q(l,z,n,i,{...e,tap_action:e.tap_action??xi}),m(z,n,i,q,se);let J=X?"Consigne d’humidité":"Target humidity";p.setAttribute("aria-label",J),v.setAttribute("aria-label",J),d.icon=e.icon||q?.attributes?.icon||(q?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),o.toggleAttribute("data-on",q?.state==="on"),typeof z.themes?.darkMode=="boolean"&&(o.style.colorScheme=z.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",G(e.color,"")),d.style.color=G(e.icon_color,"");let Y=C;C=pi(q),!C||Y?.min!==C.min||Y?.max!==C.max||Y?.step!==C.step?(u=void 0,j(),C&&b.setBounds(C.min,C.max,C.step)):Y.value!==C.value&&j(),A?.(z,X),w?.remove(),w=ue(z,e,a),w&&c.append(w),Ce(o,z,e,a),N()}return{config:e,card:o,update:ae,dispose:j}}function Ga(t,e,n){let i=bn.get(t);(!i||i.config!==e||i.card.parentNode!==t)&&(i?.dispose(),i=ul(t,e),bn.set(t,i)),i.update(n)}function Ya(t){bn.get(t)?.dispose(),bn.delete(t)}var vt=`
:host { display:block; min-width:0 }
* { box-sizing:border-box }
:host([hidden]),[hidden] { display:none !important }
ha-card {
  --surface:${R.background};
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --reading-section-gap:9px;
  display:grid; gap:var(--reading-section-gap); min-width:0; padding:13px;
  color:var(--ink); background:var(--surface);
  border:${R.border};
  border-radius:${R.radius};
  box-shadow:${R.shadow};
  font-family:${R.fontFamily};
  font-variant-numeric:tabular-nums;
}
.reading-section { min-width:0; border-top:1px solid color-mix(in srgb,var(--ink) 10%,var(--surface)) }
.reading-section:not(:last-child) { padding-block-end:var(--reading-section-gap) }
.reading-section.section-inline { padding-block:calc(var(--reading-section-gap) / 2) }
.section-title { margin:8px 0 2px; color:var(--ink); font-size:var(--signature-secondary-font-size,13px); font-weight:var(--signature-font-weight-semibold,600) }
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
`;function wt(t,e,n){if(!e.length)return[];let i=f("div","reading-sections",t);return e.map(a=>{let r=f(a.collapsible?"details":"section","reading-section",i),o=a.layout==="tile"&&!a.collapsible&&!!a.name;r.classList.toggle("section-tile",o),r.classList.toggle("section-inline",a.layout==="inline");let s=f(a.collapsible?"summary":"h3","section-title",r),l=f("span","section-caption",s);if(a.icon){let m=f("span","section-icon",l);m.append(K(a.icon)),r.style.setProperty("--section-tone",G(a.color,"var(--quiet)")),r.classList.add("with-icon"),o&&r.prepend(m)}let c=f("span",null,l);a.collapsible?(s.classList.add("section-summary"),s.append(K("mdi:chevron-right"))):s.hidden=!a.name;let d=f("div","section-items",r),h=a.items.map(m=>{let p=f(m.tap_action||m.entity&&n?"button":"div","section-reading",d),y=f("span","reading-dot",p);y.setAttribute("aria-hidden","true");let b=f("span","reading-name",p),g=f("span","reading-state",p);return m.tap_action&&!m.entity&&(p.classList.add("reading-action"),p.append(K("mdi:chevron-right"))),{row:p,dot:y,name:b,value:g}});return{title:c,rows:h,defaultAction:n,tile:o}})}function pl(t,e,n){if(e.state!=null)return e.state;if(!e.entity)return"";let i=t.states[e.entity],a=e.attribute?i?.attributes[e.attribute]:i?.state;if(a==null||["unknown","unavailable"].includes(a))return"—";let r=Me(t,e.entity,e.attribute,e.precision??n,e.fixed_precision);return r.numeric?[r.value,e.unit??r.unit].filter(Boolean).join(" "):r.text}function _t(t,e,n,i){t.forEach(({title:a,rows:r,defaultAction:o,tile:s},l)=>{let c=e.sections[l];T(a,c.name),r.forEach(({row:d,dot:h,name:m,value:p},y)=>{let b=c.items[y],g=n.states[b.entity],v=b.name??(b.state==null?g?.attributes.friendly_name??b.entity:""),_=pl(n,b,e.precision??1);T(m,v),m.hidden=s||!v,T(p,_),p.hidden=_==null||_==="",s&&d.localName==="button"&&d.setAttribute("aria-label",[v||c.name,_].filter(Boolean).join(" · ")),h.hidden=!b.color,b.color&&d.style.setProperty("--reading-tone",G(b.color,"var(--quiet)")),b.tap_action?Q(d,n,i,b.entity,b):b.entity&&o&&Q(d,n,i,b.entity,{...b,tap_action:o})})})}var Xa=vt+`
.printer {
  --surface:${R.background};
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --tone:var(--blue-color,light-dark(#1f678e,#8fc9ed));
  --line:color-mix(in srgb,var(--ink) 12%,var(--surface));
  --control:color-mix(in srgb,var(--ink) 7%,var(--surface));
  --accent-surface:color-mix(in srgb,var(--tone) 16%,var(--surface));
  --warning:var(--warning-color,light-dark(#805410,#efbe73));
  --destructive:var(--error-color,light-dark(#9e3737,#ffaeae));
  container-type:inline-size;
  display:grid; align-content:start; gap:var(--vertical-stack-card-gap,8px);
  color:var(--ink); font-family:${R.fontFamily}; font-variant-numeric:tabular-nums; line-height:1.35;
}
.printer :where(h2,h3,ul) { margin:0 }
:where(.printer) button { appearance:none; padding:0; border:0; font:inherit; color:inherit; cursor:pointer }
:where(.printer button.entity-info) { background:none; text-align:start; border-radius:4px }
.printer button:disabled { cursor:default; opacity:.5 }
.printer button:focus-visible { outline:2px solid var(--primary-color,#2196f3); outline-offset:2px }
.printer-header { grid-template-columns:minmax(0,1fr) auto; align-items:start; gap:8px }
.device { grid-column:1; min-width:0; overflow-wrap:anywhere }
.device h2,.temperatures h3,.ams-header h3 {
  font-size:var(--signature-name-font-size,14px); font-weight:var(--signature-font-weight-semibold,600);
}
.status::before { content:'·'; margin:0 .28em }
[data-status=pause] .status { color:var(--warning) }
[data-status=failed] .status { color:var(--destructive) }
.device .job { max-width:100%; overflow-wrap:anywhere; font-size:var(--signature-secondary-font-size,13px); color:var(--quiet) }
.device-icon {
  grid-column:2; grid-row:1 / span 2; align-self:center;
  display:grid; place-items:center; position:relative; width:clamp(34px,11cqi,64px); aspect-ratio:1;
  color:var(--quiet); --mdc-icon-size:24px;
}
.device-icon .model-preview { position:absolute; inset:0 }
.model-preview img { display:block; width:100%; height:100%; object-fit:contain }
.summary-values,.measures,.print-result {
  display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); align-items:start; gap:8px;
}
.summary-values { grid-column:1 }
.printer-header:has(.summary-values[hidden]) .device-icon { grid-row:1 }
.completion,.remaining,.print-result > button { display:grid; min-width:0 }
.label,.eta,.timings,.humidity,.slot { color:var(--quiet); font-size:var(--signature-caption-font-size,12px) }
.summary-values strong,.summary-values .measured,.result-value {
  font-size:var(--signature-compact-value-font-size,20px); font-weight:var(--signature-font-weight-medium,500); line-height:1.2;
}
.summary-values small,.measures small {
  color:var(--quiet); font-size:var(--signature-secondary-font-size,13px); font-weight:var(--signature-font-weight-normal,400);
}
.schedule { min-width:0 }
.timings,.print-result { grid-column:1 / -1 }
.timings { display:flex; flex-wrap:wrap; gap:4px 10px }
.result-value,.schedule,.timings { overflow-wrap:anywhere }
.camera-frame { position:relative; min-width:0 }
.printer .camera {
  display:grid; place-items:center; position:relative; overflow:hidden; width:100%;
  aspect-ratio:16 / 9; border-radius:${R.radius}; background:var(--control);
}
.camera img { display:block; width:100%; height:100%; object-fit:cover; position:absolute; inset:0 }
.camera-empty { display:grid; justify-items:center; gap:5px; color:var(--quiet); font-size:var(--signature-caption-font-size,12px) }
.camera-empty ha-icon { --mdc-icon-size:24px }
.camera-tools {
  display:flex; align-items:center; gap:6px; position:absolute; inset:auto 8px 8px auto; pointer-events:none;
}
.camera-tools .command.light,.camera-zoom {
  display:flex; align-items:center; justify-content:center; gap:4px;
  min-height:32px; border-radius:99px; background:#14191de8; color:#f7fafc;
}
.camera-tools .command.light { order:-1; pointer-events:auto; width:32px; padding:0; border-radius:50% }
.camera-tools .light[aria-pressed=true] ha-icon { color:#ffca58 }
.camera-tools .command.light span { display:none }
.camera-zoom { padding-inline:9px; font-size:var(--signature-legend-font-size,11px) }
.camera-zoom ha-icon { --mdc-icon-size:14px }
.camera:disabled + .camera-tools .camera-zoom { display:none }
.temperatures { gap:6px }
.measure-value { display:flex; align-items:baseline; flex-wrap:wrap; column-gap:3px }
.measures .measured { font-size:var(--signature-compact-value-font-size,20px); font-weight:var(--signature-font-weight-medium,500) }
.measure-value > * { white-space:nowrap }
.ams { display:grid; gap:6px }
.ams-header { display:flex; justify-content:space-between; align-items:center; gap:8px; padding:2px 3px; color:var(--quiet) }
.ams-header h3 { display:flex; align-items:center; gap:6px; --mdc-icon-size:16px }
.spools { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:7px; padding:0; list-style:none }
.spools:empty { display:none }
.spool {
  display:grid; min-width:0; border:${R.border}; border-radius:${R.radius};
  background:var(--surface); box-shadow:${R.shadow}; font-size:var(--signature-caption-font-size,12px);
}
.spool-info { display:grid; align-content:start; gap:4px; padding:8px 11px; border-radius:inherit }
.spool-heading { display:grid; grid-template-columns:auto auto minmax(0,1fr); align-items:baseline; gap:4px }
.slot { font-size:var(--signature-legend-font-size,11px) }
.slot::after { content:' ·' }
.spool[data-active] { border-color:var(--tone) }
.material { overflow-wrap:anywhere; min-width:0 }
.spool-amounts { display:flex; align-items:baseline; flex-wrap:wrap; justify-content:space-between; gap:1px 5px }
.spool-percent { font-size:var(--signature-name-font-size,14px); font-weight:var(--signature-font-weight-semibold,600) }
.spool-weight { margin-inline-start:auto; color:var(--quiet); font-size:var(--signature-legend-font-size,11px); white-space:nowrap }
.swatch { width:10px; height:10px; border-radius:50%; align-self:center; background:var(--spool,var(--line)); border:1px solid var(--line) }
.spool:not([data-kind=spool]) .swatch { background:transparent; color:var(--quiet); border:1px dashed currentColor }
.spool:not([data-kind=spool]) .material { color:var(--quiet) }
.controls { display:flex; flex-wrap:wrap; gap:7px }
.controls .command {
  display:inline-flex; flex:1 1 74px; align-items:center; justify-content:center; gap:4px;
  min-height:44px; padding:5px; border-radius:var(--signature-control-border-radius,14px); background:var(--control);
  font-size:var(--signature-caption-font-size,12px); font-weight:var(--signature-font-weight-semibold,600);
}
.command ha-icon { --mdc-icon-size:16px }
.controls .pause { background:var(--accent-surface); color:var(--tone) }
.controls .stop { color:var(--destructive) }
.controls .light[aria-pressed=true] { background:color-mix(in srgb,var(--warning) 22%,var(--surface)) }
.controls .light[aria-pressed=true] ha-icon { color:color-mix(in srgb,var(--warning) 46%,var(--ink)) }
@container (max-width:320px) {
  .printer-header,.temperatures { padding:10px }
  .summary-values,.measures { gap:6px }
  .measures { grid-auto-columns:auto }
  .summary-values strong,.summary-values .measured,.measures .measured { font-size:var(--signature-value-unit-font-size,16px) }
  .spool-info { padding:7px 8px }
}
@container (max-width:255px) {
  .device-icon { grid-row:1 }
  .summary-values { grid-column:1 / -1 }
  .measures { grid-auto-flow:row; grid-template-columns:repeat(auto-fit,minmax(min(88px,100%),1fr)) }
}
@media (pointer:coarse) {
  .camera-tools .command.light { width:44px; height:44px }
  .camera-zoom { min-height:44px }
}
`;var vi=new WeakMap,Za=new WeakMap,ml=new Set(["pause","resume","stop"]),Qa=Object.freeze({}),ar=new Set(["unknown","unavailable","offline"]),er={running:["Impression","Printing"],pause:["En pause","Paused"],prepare:["Préparation","Preparing"],slicing:["Tranchage","Slicing"],init:["Initialisation","Starting"],idle:["Au repos","Idle"],finish:["Terminée","Complete"],failed:["Échec","Failed"],canceled:["Arrêtée","Stopped"],offline:["Hors ligne","Offline"],unavailable:["Indisponible","Unavailable"],unknown:["Inconnu","Unknown"]},wi={printing:"running",paused:"pause",preparing:"prepare",completed:"finish",finished:"finish",cancelled:"canceled",stopped:"canceled",error:"failed"},hl=[["nozzle_entity","Buse","Nozzle","nozzle_target_entity"],["bed_entity","Plateau","Bed","bed_target_entity"],["chamber_entity","Enceinte","Chamber","chamber_target_entity"]],fl=[["finish","Fin","Finished"],["duration","Durée","Duration"],["weight","Filament prévu","Planned filament"]],_i=new Set(["running","prepare","slicing","init","pause"]),tr=/^(?:unknown|unavailable|empty|none|\?)$/i,gl={s:1/60,min:1,h:60,d:1440},yn={action:"more-info"},bl={tap_action:yn},yl={action:"toggle"},kt=t=>!!t&&!ar.has(t.state),qt=t=>!!t&&t!=="none"&&t.action!=="none";function Fe(t,e=""){return f("button",("entity-info "+e).trim(),t)}function Bt(t,e){let n=t?.[e];if(n?.platform!=="bambu_lab"||!n.device_id)return Qa;let i=Za.get(t);if(!i){i=new Map;for(let[a,r]of Object.entries(t)){let{device_id:o,platform:s,translation_key:l}=r;if(!o||s!=="bambu_lab")continue;let c=a.startsWith("button.")&&ml.has(l),d=a.startsWith("image.")&&l==="cover_image";!c&&!d||(i.has(o)||i.set(o,{}),i.get(o)[l]??=a)}Za.set(t,i)}return i.get(n.device_id)??Qa}function ki(t,e){let n=W(t?.state),i=gl[t?.attributes?.unit_of_measurement??"min"];return n===null||n<0||!Number.isFinite(i)?null:rr(Math.round(n*i),e)}function rr(t,e){let n=Math.floor(t/60),i=new Intl.NumberFormat(e),a=t%60;return[n&&i.format(n)+" h",(a||!n)&&i.format(a)+" min"].filter(Boolean).join(" ")}function or(t,e,n){let i=t?.state;if(/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(i))return i;let a=Date.parse(i);if(!Number.isFinite(a))return null;let r=e.locale?.time_zone==="local"?void 0:e.config?.time_zone,o=e.locale?.time_format,s=o==="12"?!0:o==="24"?!1:void 0;return new Intl.DateTimeFormat(n,{hour:s===!1?"2-digit":"numeric",minute:"2-digit",timeZone:r,hour12:s}).format(a)}function nr(t){let e=t?.state;return/^\d{4}-\d{2}-\d{2}[T ]/.test(e)?Date.parse(e):NaN}function xl(t){let e=t?.attributes;if(!kt(t))return{kind:"unavailable"};if(e?.empty===!0||t.state.toLowerCase()==="empty")return{kind:"empty"};let n=e?.color,i=/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(n)&&!(n.length===9&&n.endsWith("00"))?n.slice(0,7):null,a=[e?.name,t.state,e?.type].find(m=>typeof m=="string"&&m.trim()&&!tr.test(m.trim()))?.trim()??"?",r=typeof e?.color_name=="string"?e.color_name.trim():"",o=e?.unknown===!0?"?":r&&!tr.test(r)&&!a.toLowerCase().includes(r.toLowerCase())?a+" · "+r:a,s=W(e?.remain),l=e?.remain_enabled!==!1&&s!==null&&s>=0&&s<=100?s:null,c=W(e?.remaining_weight_g),d=W(e?.tray_weight),h=c!==null&&c>=0?c:l!==null&&d>0?d*(l/100):null;return{kind:"spool",material:o,color:i,active:e?.active===!0,percent:l,weight:h}}function vl(t){let e=f("span","device-icon",t),n=K("mdi:printer-3d");e.append(n);let i=Fe(e,"model-preview"),a=f("img","",i);a.alt="",a.decoding="async",a.referrerPolicy="no-referrer";let r;function o(s){i.hidden=!s,n.hidden=s}return o(!1),a.addEventListener("load",()=>o(!!r)),a.addEventListener("error",()=>o(!1)),{icon:n,update(s,l,c,d){let h=kt(s)?ct(s.attributes?.entity_picture):null,m=h?new URL(h):null;m?.origin===location.origin&&m.pathname.startsWith("/api/image_proxy/")&&m.searchParams.set("state",s.state);let p=m?.href;r!==p&&(r=p,o(!1),r?a.src=r:a.removeAttribute("src"));let y=c?"Agrandir l’image du modèle":"Enlarge model image";i.title!==y&&(i.title=y,i.setAttribute("aria-label",y)),d(i,l)}}}function wl(t,e,n){let i=f("div","camera-frame",e),a=f("button","camera",i),r=f("img","",a);r.alt="",r.decoding="async",r.referrerPolicy="no-referrer";let o=f("span","camera-empty",a);o.append(K("mdi:video-off-outline"));let s=f("span","",o),l=f("div","camera-tools",i),c=f("span","camera-zoom",l);c.setAttribute("aria-hidden","true"),c.append(K("mdi:arrow-expand"));let d=f("span","",c),h,m,p,y,b=!1,g=!1;function v(){T(s,!h||b?y?"Caméra indisponible":"Camera unavailable":y?"Chargement de la caméra…":"Loading camera…")}function _(){if(!h||!g||document.visibilityState==="hidden")return;let A=new URL(h);A.pathname.startsWith("/api/camera_proxy/")&&A.origin===location.origin&&A.searchParams.set("_",Date.now()),r.src=A.href}function S(){clearInterval(m),m=void 0}function E(){S(),_(),g&&h&&n.startsWith("camera.")&&(m=setInterval(_,1e4))}return r.addEventListener("load",()=>{r.hidden=!1,o.hidden=!0}),r.addEventListener("error",()=>{b=!0,r.hidden=!0,o.hidden=!1,v()}),r.hidden=!0,{tools:l,connect(){p||g||(globalThis.IntersectionObserver?(p=new IntersectionObserver(([A])=>{!p||g===A.isIntersecting||(g=A.isIntersecting,E())}),p.observe(a)):(g=!0,E()))},disconnect(){p?.disconnect(),p=void 0,g=!1,S()},update(A,z){y=z;let C=A.states?.[n],u=kt(C)?ct(C.attributes?.entity_picture):null;h!==u&&(h=u,b=!1,h||(r.removeAttribute("src"),r.hidden=!0,o.hidden=!1),E()),a.disabled=!C;let L=y?"Agrandir la caméra":"Enlarge camera";a.setAttribute("aria-label",L),T(d,y?"Agrandir":"Enlarge"),v(),Q(a,A,t,n,{tap_action:yn})}}}function _l(t,e){let n=f("section","ams",t),i=f("header","ams-header",n);f("h3","",i).append(K("mdi:printer-3d-nozzle-outline"),"AMS");let r=Fe(i,"humidity"),o=f("ul","spools",n),s=e.map((l,c)=>{let d=f("li","spool",o),h=Fe(d,"spool-info"),m=f("span","spool-heading",h),p=f("span","swatch",m);p.setAttribute("aria-hidden","true"),T(f("span","slot",m),`A${c+1}`);let y=f("strong","material",m),b=f("span","spool-amounts",h),g=f("strong","spool-percent",b),v=f("span","spool-weight",b);return{id:l,row:d,button:h,swatch:p,material:y,amounts:b,percent:g,weight:v}});return{humidity:r,rows:s}}function ir(t,e,n,i,a,r=!1){let o=f("div",r?"layer":"temperature",t),s=Fe(o,"label");s.tabIndex=-1;let l=f("div","measure-value",o),c=e?Fe(l,"measured"):f("span","measured",l),d=f("span","",c),h=f("small","",c),m=n?Fe(l,r?"total":"target"):null,p=m?f("small","",m):null;return{group:o,id:e,targetId:n,fr:i,en:a,layer:r,label:s,measured:c,main:d,unit:h,target:m,targetValue:p}}function kl(t,e){let n=f("style");n.textContent=Xa;let i=f("div","printer");t.replaceChildren(n,i);let a=f("ha-card","printer-header",i),r=f("header","device",a),o=f("h2","",r),s=f("span","",o),l=Fe(o,"status");l.setAttribute("aria-live","polite");let c=Fe(r,"job"),d=vl(a),h=f("div","summary-values",a),m=Fe(h,"completion"),p=f("span","label",m),y=f("strong","",m),b=f("span","",y);T(f("small","",y)," %");let g=f("div","schedule",h),v=Fe(g,"remaining"),_=f("span","label",v),S=f("strong","",v),E=Fe(g,"eta"),A=e.layer_entity||e.total_layers_entity?ir(h,e.layer_entity,e.total_layers_entity,"Couche","Layer",!0):null,z=f("div","timings",a),C=Fe(z,"stage"),u=Fe(z,"elapsed"),L=f("div","print-result",a),x=fl.map(([D,X,se])=>{let J=Fe(L);return{key:D,fr:X,en:se,row:J,label:f("span","label",J),value:f("strong","result-value",J)}}),P=e.camera_entity?wl(t.host,i,e.camera_entity):null,w=f("ha-card","temperatures",i),M=f("h3","",w),N=f("div","measures",w),j=hl.filter(([D])=>e[D]).map(([D,X,se,J])=>ir(N,e[D],e[J],X,se));w.hidden=!j.length,A&&j.push(A);let V=e.ams_humidity_entity||e.ams_tray_entities?.length?_l(i,e.ams_tray_entities??[]):null,ae=f("footer","controls",i),F=[["pause","mdi:pause","Pause","Pause"],["stop","mdi:stop","Arrêter","Stop"],["light","mdi:lightbulb-outline","Lumière","Light"]].map(([D,X,se,J])=>{let Y=D==="light"&&P,le=f("button",`command ${D}`,Y?P.tools:ae),te=K(X);return le.append(te),{key:D,button:le,icon:te,label:f("span","",le),fr:se,en:J}}),q=e.sections?.length?wt(f("ha-card","",i),e.sections,yn):[];return{config:e,card:i,modelPreview:d,name:s,job:c,status:l,camera:P,sections:q,values:h,completion:m,progressLabel:p,percentage:b,remaining:v,remainingLabel:_,time:S,schedule:g,timings:z,eta:E,elapsed:u,stage:C,result:L,resultRows:x,readingsTitle:M,layer:A,rows:j,ams:V,controls:ae,actions:F}}function Al(t,e,n,i,a,r,o){if(r!=="finish"){t.result.hidden=!0;return}let s=n.states?.[e.end_time_entity],l=nr(s),c=nr(n.states?.[e.start_time_entity]),d=l<=Date.now(),h=Number.isFinite(l)&&!d?null:or(s,n,i),m=d&&l>=c?Math.round((l-c)/6e4):null,p=ki(n.states?.[e.elapsed_time_entity],i),y=Me(n,e.filament_weight_entity,void 0,1),b={finish:[h,e.end_time_entity],duration:[p??(m===null?null:"≈ "+rr(m,i)),p===null?e.start_time_entity:e.elapsed_time_entity],weight:[y.numeric?y.text:null,e.filament_weight_entity]};for(let{key:g,fr:v,en:_,row:S,label:E,value:A}of t.resultRows){let[z,C]=b[g];S.hidden=z===null,T(E,a?v:_),T(A,z),o(S,C)}t.result.hidden=t.resultRows.every(({row:g})=>g.hidden)}function Sl(t,e,n,i,a,r,o){let s=!e.entity||r!=="idle"&&!ar.has(r),l=E=>n.states?.[e[E]],c=W(l("progress_entity")?.state),d=c===null?null:Math.max(0,Math.min(100,c)),h=ki(l("remaining_time_entity"),i),m=or(l("end_time_entity"),n,i),p=ki(l("elapsed_time_entity"),i),y=!e.entity||_i.has(r),b=l("stage_entity"),g=s&&t.result.hidden;t.completion.hidden=!g||d===null,t.remaining.hidden=!g||h===null||!y,t.eta.hidden=!g||!m||!y||r==="pause",t.schedule.hidden=t.remaining.hidden&&t.eta.hidden,t.layer&&(t.layer.group.hidden=!s),t.values.hidden=t.completion.hidden&&t.schedule.hidden&&(!t.layer||t.layer.group.hidden),t.elapsed.hidden=!g||p===null;let v=kt(b)?Le(n,e.stage_entity):"",_=b?.state?.toLowerCase(),S=v===t.status.textContent||(wi[_]??_)===r;t.stage.hidden=!g||!y||!v||S,t.timings.hidden=t.elapsed.hidden&&t.stage.hidden,T(t.progressLabel,a?"Progression":"Progress"),T(t.remainingLabel,a?"Restant":"Remaining"),T(t.percentage,d===null?"":ke(n,0).format(d)),T(t.time,h),T(t.eta,(a?"Fin à ":"Ends at ")+(m??"")),T(t.elapsed,(a?"Écoulé ":"Elapsed ")+(p??"")),T(t.stage,v),o(t.completion,e.progress_entity),o(t.remaining,e.remaining_time_entity),o(t.eta,e.end_time_entity),o(t.elapsed,e.elapsed_time_entity),o(t.stage,e.stage_entity)}function zl(t,e,n,i,a,r){let o=n.states?.[e.light_entity],s=r==="pause",l=Bt(n.entities,e.entity),c=p=>e[`${p}_action`]??(l[p]?{action:"perform-action",perform_action:"button.press",target:{entity_id:l[p]}}:void 0),d=c("pause"),h=c("resume"),m=c("stop");typeof m=="string"&&(m={action:m}),qt(m)&&m.confirmation==null&&(m={...m,confirmation:{text:a?"Arrêter cette impression ?":"Stop this print?"}});for(let{key:p,button:y,icon:b,label:g,fr:v,en:_}of t.actions){let S=p==="pause",E=p==="light",A=S&&s?"resume":p,z=S?s?h:d:E?yl:m;y.hidden=S?!qt(d)&&!qt(h):E?!e.light_entity:!qt(m);let C=r==="running"||s||!S&&r==="prepare",u=e[`${A}_action`]==null&&l[A],L=u?n.states?.[u]?.state:void 0;if(y.disabled=E?!kt(o):!qt(z)||!C||!!u&&(!L||L==="unavailable"),E){let x=o?.state==="on";y.setAttribute("aria-pressed",String(x)),y.setAttribute("aria-label",a?v:_),y.title=a?v:_,b.icon=x?"mdi:lightbulb-on":"mdi:lightbulb-outline"}S&&(b.icon=s?"mdi:play":"mdi:pause"),T(g,S&&s?a?"Reprendre":"Resume":a?v:_),Q(y,n,i,E?e.light_entity:e.entity,E?{tap_action:z,hold_action:yn}:{tap_action:z})}t.controls.hidden=t.actions.every(({button:p})=>p.hidden||p.parentElement!==t.controls)}function sr(t,e,n,i){let a=vi.get(t);(!a||a.config!==i)&&(a?.camera?.disconnect(),a=kl(t,i),vi.set(t,a));let r=n.locale?.language||n.language||"en",o=(n.language||r).startsWith("fr"),s=(p,y)=>{y&&Q(p,n,t.host,y,bl)},l=n.states?.[e.entity]?.state?.toLowerCase()??"unavailable",c=Object.hasOwn(wi,l)?wi[l]:l,d=n.states?.[e.job_entity];T(a.name,e.name||(o?"Imprimante 3D":"3D printer"));let h=Bt(n.entities,e.entity).cover_image;a.modelPreview.icon.icon=e.icon||"mdi:printer-3d",a.modelPreview.update(c==="idle"?void 0:n.states?.[h],h,o,s),a.job.hidden=!kt(d)||c==="idle",T(a.job,d?.state),a.card.dataset.status=c,a.status.hidden=!e.entity;let m=Object.hasOwn(er,c)&&er[c][o?0:1];T(a.status,m||Le(n,e.entity)),s(a.status,e.entity),s(a.job,e.job_entity),a.camera?.connect(),a.camera?.update(n,o),Al(a,e,n,r,o,c,s),Sl(a,e,n,r,o,c,s),T(a.readingsTitle,o?"Températures":"Temperatures");for(let p of a.rows){let y=o?p.fr:p.en;T(p.label,y);let b=Me(n,p.id,void 0,p.layer?0:1),g=b.numeric?b.value:"—",v=!p.layer&&b.unit?" "+b.unit:"";if(T(p.main,g),T(p.unit,v),p.id&&p.measured.setAttribute("aria-label",y+" "+g+v),s(p.label,p.id??p.targetId),s(p.measured,p.id),p.target){let _=Me(n,p.targetId,void 0,p.layer?0:1),S=W(n.states?.[p.targetId]?.state),E=p.targetId===e.chamber_target_entity&&S===(_.unit==="°F"?32:0);if(p.target.hidden=!p.layer&&(!_i.has(c)||!_.numeric||E),!p.target.hidden){let A=p.layer?_.value:_.text,z=p.layer?o?"Nombre total de couches":"Total layers":y+" · "+(o?"Cible":"Target");T(p.targetValue," / "+A),p.target.setAttribute("aria-label",z+" "+A),p.layer||(p.target.title=(o?"Cible ":"Target ")+A),s(p.target,p.targetId)}}}if(a.ams){let p=Me(n,e.ams_humidity_entity,void 0,0);a.ams.humidity.hidden=!e.ams_humidity_entity||!p.numeric,T(a.ams.humidity,(o?"Humidité ":"Humidity ")+p.text),s(a.ams.humidity,e.ams_humidity_entity);let y=ke(n,0);for(let b of a.ams.rows){let g=xl(n.states?.[b.id]),v=g.active&&_i.has(c);b.row.dataset.kind=g.kind,b.row.toggleAttribute("data-active",!!v),b.swatch.style.setProperty("--spool",g.color??""),T(b.material,g.kind==="empty"?o?"Vide":"Empty":g.material||"—"),b.percent.hidden=g.percent==null,b.weight.hidden=g.weight==null,b.amounts.hidden=b.percent.hidden&&b.weight.hidden,b.percent.hidden||T(b.percent,y.format(g.percent)+" %"),b.weight.hidden||T(b.weight,"≈ "+y.format(g.weight)+" g"),s(b.button,b.id)}}zl(a,e,n,t.host,o,c),_t(a.sections,e,n,t.host)}function lr(t){vi.get(t)?.camera?.disconnect()}var Cl=mn+vt+`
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
`,cr=new WeakMap,Ai=t=>t&&(t.action??t)!=="none";function dr(t,e){if(Ai(e))return f("button","measure-action",t)}function ur(t,e,n,i,a,r,o){t&&(t.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),Q(t,e,n,i,{tap_action:a}))}function El(t,e){let n=f("style");n.textContent=Cl;let i=f("ha-card");i.classList.toggle("side-sections",e.sections_position==="side"&&!!e.sections?.length),t.replaceChildren(n,i);let a=f("div","heading",i),r=[e.tap_action,e.hold_action,e.double_tap_action].some(Ai),o=f(r?"button":"div","identity",a),s=f("span","icon",o),l=K("mdi:gauge");s.append(l);let c=f("span",null,o),d=f("span","name",c),h=f("span","subtitle",c),m=f(Ai(e.badge?.tap_action)?"button":"span","badge",a),p=f("div","gauge-area",i),y=f("div","gauge",p),b=dr(p,e.value_tap_action),g=f("div","face",y),{paintDial:v}=pn(g),_=f("div","reading",g),S=f("span","label",_),E=f("div","number",_),A=f("span",null,E),z=f("span","unit",E),C=f("div","bounds",y),u=f("span",null,C),L=f("span",null,C),x=f("dl","measurements",i),P=(e.information??[]).map(M=>{let N=f("div",null,x),j=f("dt","measurement-name",N),V=f("dd","measurement-value",N);return{description:j,value:f("span",null,V),unit:f("span","unit",V),action:dr(N,M.tap_action)}});x.hidden=!P.length;let w=wt(i,e.sections??[]);return{config:e,card:i,heading:a,identity:o,icon:s,glyph:l,name:d,subtitle:h,badge:m,gauge:y,paintDial:v,label:S,value:A,unit:z,lower:u,upper:L,gaugeAction:b,measurements:P,sections:w}}function pr(t,e,n,i){let a=Me(e,n.entity,n.attribute,i,n.fixed_precision);T(t.value,a.numeric?a.value:"—");let r=a.numeric?n.unit??a.unit:"";return T(t.unit,r),r}function mr(t,e,n,i){let a=cr.get(t);(!a||a.config!==i)&&(a=El(t,i),cr.set(t,a));let r=n.states[e.entity],o=r?.attributes.friendly_name??e.entity,s=(n.language||n.locale?.language||"").startsWith("fr"),l=e.name||o||(s?"Jauge":"Gauge"),c=e.label||o||l;a.card.style.setProperty("--tone",G(e.color)),a.glyph.icon=e.icon||r?.attributes.icon||"mdi:gauge",T(a.name,l),a.name.hidden=e.show_name===!1,T(a.subtitle,e.subtitle),a.subtitle.hidden=!e.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let d=ue(n,e);d&&a.icon.append(d),a.icon.hidden=e.show_name===!1&&!d,a.identity.hidden=a.name.hidden&&a.subtitle.hidden&&a.icon.hidden,a.identity.localName==="button"&&Q(a.identity,n,t.host,e.entity,e);let h=e.badge,m=h?.name||(h?.entity?Le(n,h.entity):"");T(a.badge,m),a.badge.hidden=!m,a.heading.hidden=a.identity.hidden&&a.badge.hidden,a.badge.style.setProperty("--badge-tone",G(h?.color,"var(--quiet)")),a.badge.localName==="button"&&Q(a.badge,n,t.host,h.entity??e.entity,h);let{min:p=0,max:y=100,precision:b=1}=e,g=e.attribute?r?.attributes[e.attribute]:r?.state,v=W(g),_=v===null?null:Math.max(0,Math.min(1,(v-p)/(y-p)));a.paintDial(_||null),T(a.label,c);let S=pr(a,n,e,b),E=[a.value.textContent,S].filter(Boolean).join(" ");ur(a.gaugeAction,n,t.host,e.entity,e.value_tap_action,c,E);let A=e.unit??(e.attribute?"":r?.attributes.unit_of_measurement??""),z=ke(n,6),C=u=>[z.format(u),A].filter(Boolean).join(" ");if(T(a.lower,C(p)),T(a.upper,C(y)),v===null)for(let u of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(u);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",p),a.gauge.setAttribute("aria-valuemax",y),a.gauge.setAttribute("aria-valuenow",Math.max(p,Math.min(y,v))),a.gauge.setAttribute("aria-valuetext",E);a.measurements.forEach((u,L)=>{let x=e.information[L],P=x.name||n.states[x.entity]?.attributes.friendly_name||x.entity;T(u.description,P);let w=pr(u,n,x,x.precision??b),M=[u.value.textContent,w].filter(Boolean).join(" ");ur(u.action,n,t.host,x.entity,x.tap_action,P,M)}),_t(a.sections,e,n,t.host)}var Ml=vt+`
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
`,hr=new WeakMap,fr="mdi:format-list-bulleted";function Ll(t,e){let n=f("style");n.textContent=Ml;let i=f("ha-card");t.replaceChildren(n,i);let a=f("header","details-heading",i);a.hidden=e.show_name===!1,i.classList.toggle("headingless-details",a.hidden);let r=f("span","details-icon",a),o=K(fr);r.append(o);let s=f("h2","details-name",a),l=wt(i,e.sections??[]);return{config:e,card:i,icon:r,glyph:o,name:s,sections:l}}function gr(t,e,n,i){let a=hr.get(t);(!a||a.config!==i)&&(a=Ll(t,i),hr.set(t,a));let r=(n.language||n.locale?.language||"").startsWith("fr");T(a.name,e.name||(r?"Détails":"Details")),a.glyph.icon=e.icon||fr,a.card.style.setProperty("--tone",G(e.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let o=ue(n,e);o&&a.icon.append(o),_t(a.sections,e,n,t.host)}var Nl=`
:host { display:block; min-width:0; height:100% }
* { box-sizing:border-box }
ha-card {
  --radius:${R.radius};
  --square-surface:${R.background};
  display:block; position:relative; isolation:isolate; height:100%; min-height:120px;
  background:var(--square-surface); color:var(--primary-text-color);
  border:${R.border};
  border-radius:var(--radius);
  box-shadow:${R.shadow};
  font-family:${R.fontFamily};
}
ha-card.tint { background:color-mix(in srgb,var(--dp-accent) 16%,var(--square-surface)) }
button { margin:0; padding:0; border:0; font:inherit; color:inherit; background:none; cursor:pointer; text-align:start; touch-action:manipulation }
button:focus-visible { outline:2px solid var(--primary-color,#03a9f4); outline-offset:-2px }
.surface { position:absolute; inset:0; width:100%; height:100%; border-radius:max(0px,calc(var(--radius) - 1px)) }
@media (hover:hover) { .square:not(.no-hover) .surface:hover { background:color-mix(in srgb,currentColor calc(${R.hoverOpacity} * 100%),transparent) } }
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
.auto .body { position:relative; inset:auto; padding:9px;
  grid-template-rows:var(--square-header-row,36px) var(--square-value-row,auto) auto }
.auto.no-icon .body { padding-inline:11px }
.auto .body:has(.secondary[hidden]):has(.buttons[hidden]) {
  grid-template-rows:var(--square-header-row,36px) var(--square-value-row,auto) }
:is(.compact-header,.icon-bottom-right) { container-type:inline-size }
.compact-header { --square-header-row:minmax(36px,auto);
  --square-value-row:minmax(calc(var(--signature-value-font-size,28px) * 1.1),auto) }
.compact-header .body { grid-template-columns:24px minmax(0,1fr); column-gap:5px }
.compact-header .main-icon { width:24px; height:24px; align-self:center;
  border-radius:8px; --mdc-icon-size:16px }
:is(.compact-header,.icon-bottom-right) .title {
  white-space:normal; overflow-wrap:anywhere; text-overflow:clip; line-height:1.15 }
:is(.compact-header,.icon-bottom-right) .value {
  display:flex; flex-wrap:wrap; align-items:baseline; align-self:end; gap:0 3px }
:is(.compact-header,.icon-bottom-right) .number { min-width:0; white-space:normal; overflow-wrap:anywhere }
:is(.compact-header,.icon-bottom-right) .unit { margin-inline-start:0; white-space:nowrap }
.compact-header .value { font-size:min(var(--signature-value-font-size,28px),clamp(20px,calc(31cqw - 10px),28px)) }
.compact-header .unit { font-size:min(var(--signature-value-unit-font-size,16px),clamp(12px,13cqw,16px)) }
.icon-bottom-right { --square-header-row:auto; --square-value-row:minmax(min-content,1fr);
  --square-corner-icon-size:clamp(22px,18cqw,28px) }
.icon-bottom-right .body { min-height:91px; grid-template-columns:minmax(0,1fr) var(--square-corner-icon-size); column-gap:4px }
.icon-bottom-right .title { grid-area:1/1/2/-1; align-self:start }
.icon-bottom-right .main-icon { grid-area:2/2; align-self:end; justify-self:end;
  width:var(--square-corner-icon-size); height:var(--square-corner-icon-size); border-radius:8px; --mdc-icon-size:20px }
.icon-bottom-right .value { grid-area:2/1; --reading-size:clamp(20px,calc(26cqw - 9px),28px);
  font-size:min(var(--signature-value-font-size,28px),var(--reading-size)) }
.icon-bottom-right .value.textual { --reading-size:clamp(20px,calc(19cqw - 5px),28px) }
.icon-bottom-right .unit { font-size:min(var(--signature-value-unit-font-size,16px),clamp(12px,11cqw,16px)) }
.value-right .value { justify-self:right; justify-content:right; text-align:right }
[hidden] { display:none!important }
`,br=new WeakMap;function Ne(t,e){let n=document.createElement(t);return n.className=e,t==="button"&&(n.type="button"),n}function Tl(t){let e=br.get(t);if(e?.card.parentNode===t)return e;let n=document.createElement("style");n.textContent=Nl;let i=Ne("ha-card","square"),a=Ne("button","surface"),r=Ne("div","body"),o=Ne("span","main-icon"),s=Ne("div","title"),l=Ne("button","value"),c=Ne("span","number"),d=Ne("span","unit");l.append(c,d);let h=Ne("button","secondary"),m=Ne("span","art");m.setAttribute("aria-hidden","true");let p=Ne("div","footer"),y=Ne("div","buttons"),b=Ne("span","alert");p.append(h,y),r.append(o,s,l,m,p),i.append(a,r,b),t.replaceChildren(n,i);let g={card:i,body:r,surface:a,icon:o,title:s,value:l,number:c,unit:d,secondary:h,art:m,buttons:y,alert:b,subViews:new Map};return br.set(t,g),g}function xn(t,e){let n=e==null?"":String(e);t.textContent!==n&&(t.textContent=n)}function Pl(t,e,n){if(t._signatureText===e&&t._signatureBold===n)return;t._signatureText=e,t._signatureBold=n;let a=(n?String(e).split(/(\*\*[^*\n]+\*\*)/g):[String(e)]).map((r,o)=>{if(o%2===0)return document.createTextNode(r);let s=document.createElement("strong");return s.textContent=r.slice(2,-2),s});t.replaceChildren(...a)}function Si(t,e,n,i){let a=JSON.stringify([n,i.icon,i.image,i.illustration,e.themes?.darkMode,e.states?.[n]?.attributes?.entity_picture,e.states?.[n]?.attributes?.icon,!!e.states?.[n]]);t._signatureArt!==a&&(t.replaceChildren(Ve(e,n,i)),t._signatureArt=a);let r=t.firstElementChild;return r?.localName==="ha-state-icon"&&(r.hass=e,r.stateObj=e.states?.[n]),r}function jl(t){return(t.sub_buttons??[]).flatMap((e,n)=>e?[{...e,entity:e.entity||t.entity,index:n}]:[])}function Fl(t,e){if(t.auto_height||t.controls==="measure"||e.length!==1)return!1;let[n]=e,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function Il(t){return t.type==="switch"&&!t.tap_action?{...t,tap_action:{action:"toggle"}}:t}function Rl(t,e,n,i){let{buttons:a,card:r,subViews:o}=t,s=jl(n),l=s.filter(p=>Re(i,p.visibility,p.entity)),c=new Set(l.map(p=>p.index));for(let[p,y]of o)c.has(p)||(y.element.remove(),o.delete(p));let d=null;for(let p of l){let y=o.get(p.index);if(!y){let L=Ne("button","sub"),x=Ne("span","sub-icon"),P=Ne("span","sub-label"),w=Ne("span","sub-alert");L.append(x,P,w),y={element:L,icon:x,label:P,badge:w},o.set(p.index,y)}let{element:b,icon:g,label:v,badge:_}=y;b.dataset.position=String(p.index+1),b.dataset.pinIndex=String(p.index+1),(b.previousElementSibling!==d||b.parentNode!==a)&&a.insertBefore(b,d?d.nextElementSibling:a.firstElementChild),d=b;let S=i.states?.[p.entity],E=p.type==="switch",A=p.name??S?.attributes?.friendly_name??p.entity??"",z=[];(p.show_name===!0||p.name&&p.show_name!==!1)&&z.push(A),(p.show_state||p.attribute)&&z.push(et(i,p.entity,p));let C=z.join(" · ");xn(v,C),v.hidden=!C||E,b.setAttribute("aria-label",[A,...z.filter(L=>L!==A)].filter(Boolean).join(" · ")),b.title=b.getAttribute("aria-label"),b.classList.toggle("switch",E),E?(b.setAttribute("role","switch"),b.setAttribute("aria-checked",["on","locked","open"].includes(S?.state)?"true":"false")):(b.removeAttribute("role"),b.removeAttribute("aria-checked")),g.hidden=p.show_icon===!1||E,g.hidden||Si(g,i,p.entity,{icon:p.icon}),qe(b,{...p,color:p.color??n.color},i,p.entity);let u=ue(i,n,p.entity?[p.entity]:[]);_.replaceChildren(...u?[u]:[]),Q(b,i,e.host,p.entity,Il(p))}a.toggleAttribute("hidden",l.length===0);let h=n.controls==="measure",m=Fl(n,s);a.classList.toggle("measure",h),a.classList.toggle("corner",m),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",m&&l.length>0)}var yr={tap_action:{action:"more-info"}};function xr(t,e,n){let i=Tl(t),{card:a,surface:r,icon:o,title:s,value:l,number:c,unit:d,secondary:h,art:m,alert:p}=i,y=e.entity,b=n.states?.[y],g=e.name??b?.attributes?.friendly_name??y??"",v=He(n,e.secondary,y),_=v.text.trim()!=="",S=e.state==null?Me(n,y,e.attribute,e.precision):{value:String(e.state),unit:"",text:String(e.state)},E=S.unit,A=e.illustration||e.image,z=!1;if(A){let j=Si(m,n,y,e);z=!!j&&(j.localName==="img"||!!j.querySelector("img"))}m.toggleAttribute("hidden",!z),o.toggleAttribute("hidden",e.show_icon===!1||e.show_icon!==!0&&!!A),o.hidden||(Si(o,n,y,{icon:e.icon}),qe(o,e,n,y)),a.classList.toggle("no-icon",o.hidden),a.classList.toggle("illustrated",z),a.classList.toggle("art-centered",z&&e.art_align==="center"),a.classList.toggle("card-action-only",e.card_only_action===!0);let C=W(e.progress_max);a.toggleAttribute("data-progress",C>0),C>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(W(b?.state)??0)*100/C))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",e.auto_height===!0);let u=e.auto_height===!0&&!z&&e.controls!=="measure",L=u&&!o.hidden&&e.icon_position==="bottom_right";a.classList.toggle("compact-header",u&&!L&&e.compact_header===!0),a.classList.toggle("icon-bottom-right",L),a.classList.toggle("value-right",e.value_alignment==="right"),a.classList.toggle("no-hover",e.hover===!1),a.classList.toggle("multiline",e.multiline===!0),a.classList.toggle("tint",String(e.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",e.center_value_without_secondary===!0&&!_&&!e.auto_height&&!z&&e.controls!=="measure"),a.style.setProperty("--dp-accent",G(e.color));let x=G(e.border_color,"");a.style.boxShadow=x?"inset 0 0 0 2px "+x:"",xn(s,g),s.toggleAttribute("hidden",e.show_name===!1),s.title!==g&&(s.title=g),xn(c,S.value),xn(d,E),l.classList.toggle("textual",L&&!S.numeric),l.toggleAttribute("hidden",e.show_state===!1||S.value==="");let P=[S.value,E].filter(Boolean).join(" ");l.title!==P&&(l.title=P);let w=[g,P].filter(Boolean).join(" · ");l.ariaLabel!==w&&(l.ariaLabel=w),l.disabled=e.card_only_action===!0,Q(l,n,t.host,y,yr),h.toggleAttribute("hidden",!_),Pl(h,v.text,e.secondary_bold===!0),h.title!==v.text&&(h.title=v.text),h.toggleAttribute("disabled",!v.entity||e.card_only_action===!0),h.style.pointerEvents=v.entity?"":"none",v.entity&&Q(h,n,t.host,v.entity,yr),r.ariaLabel!==g&&(r.ariaLabel=g),Q(r,n,t.host,y,e),Rl(i,t,e,n);let M=ge(e),N=ue(n,e,M);p.classList.toggle("on-icon",!o.hidden),p.replaceChildren(...N?[N]:[]),Ce(a,n,e,M)}var vn=new WeakMap,Oe={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},wn=new Set(["off","standby"]),kr=new Set(["switch","light","input_boolean","fan","remote"]),vr={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},ql=`
:host {display:block;min-width:0;-webkit-tap-highlight-color:transparent}
:host([hidden]),[hidden] {display:none!important}
* {box-sizing:border-box}
.carousel {container-type:inline-size;display:flex;align-items:center;gap:3px;height:52px;color:var(--primary-text-color);font-family:${R.fontFamily}}
.rail {display:flex;gap:7px;min-width:0;flex:1;height:52px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;scroll-snap-type:x mandatory;overscroll-behavior-inline:contain}
.rail::-webkit-scrollbar {display:none}
.activity,.empty {height:52px;min-width:0;display:flex;gap:5px;align-items:center;padding:2px 6px;border-radius:${R.radius};background:${R.background};border:${R.border};box-shadow:${R.shadow};scroll-snap-align:start}
.rail>.activity {flex:0 0 auto;width:max-content;max-width:100%}
@media (hover:hover) {
  .activity:hover {
    --activity-hover-tint:color-mix(in srgb,currentColor calc(${R.hoverOpacity}*100%),transparent);
    background-image:linear-gradient(var(--activity-hover-tint),var(--activity-hover-tint));
  }
}
.empty {width:100%;padding-inline:14px;color:var(--secondary-text-color);font-size:var(--signature-secondary-font-size,13px)}
button,input {font:inherit;color:inherit}
button {border:0;cursor:pointer;background:transparent;padding:0}
button,input,.rail {outline:none}
button:disabled,input:disabled {opacity:.42;cursor:default}
.carousel:not([data-pointer]) :is(button,input,.rail):focus-visible {
  outline:2px solid color-mix(in srgb,var(--primary-text-color) 38%,transparent);outline-offset:-2px
}
.rail {border-radius:${R.radius}}
/* A dedicated artwork column keeps image pixels out of the intrinsic tile width. */
.main {--art-size:clamp(28px,5.3cqi,45px);flex:0 1 auto;min-width:0;min-height:44px;display:grid;grid-template-columns:var(--art-size) minmax(0,max-content);align-items:center;gap:6px;border-radius:12px;text-align:start}
.main:disabled {opacity:1;pointer-events:none}
.art {height:34px;position:relative;display:grid;grid-template:minmax(0,1fr) / minmax(0,1fr);place-items:center}
.copy {display:grid;align-content:center;min-width:0;gap:1px}
.name,.detail {display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.2}
.name {font-size:var(--signature-name-font-size,14px);font-weight:var(--signature-font-weight-semibold,600)}
.detail {font-size:var(--signature-caption-font-size,12px);color:var(--secondary-text-color)}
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
.volume output {min-width:26px;text-align:end;font-size:var(--signature-legend-font-size,11px);font-variant-numeric:tabular-nums}
.step {--mdc-icon-size:20px}
:host(:dir(rtl)) .step ha-icon {transform:scaleX(-1)}
@media(pointer:coarse){.step {display:none}}
`;function _n(t){return!!t&&!["unknown","unavailable"].includes(t.state)}function nt(t,e){return(Number(t?.attributes?.supported_features)&e)!==0}function Bl(t,e){if(t.control&&t.control!=="auto")return t.control;let n=t.entity.split(".")[0];if(kr.has(n))return"power";if(n!=="media_player")return"none";let i=e?.attributes?.device_class;return i==="receiver"&&nt(e,Oe.volume)?"volume":["tv","projector"].includes(i)&&nt(e,Oe.turn_on|Oe.turn_off)?"power":nt(e,Oe.play|Oe.pause)?"play_pause":nt(e,Oe.volume)?"volume":nt(e,Oe.turn_on|Oe.turn_off)?"power":"none"}function Ar(t,e,n){if(!_n(e))return;let i=t.entity.split(".")[0],a=wn.has(e.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(kr.has(i)||i==="media_player"&&nt(e,Oe[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&nt(e,Oe.volume))return"media_player.volume_set";if(n==="play_pause"){let r=Ft(e.state);if(nt(e,r?Oe.pause:Oe.play))return r?"media_player.media_pause":"media_player.media_play"}}}function Sr(t,e,n){return t.secondary!=null||!t.entity.startsWith("media_player.")||!_n(e)||wn.has(e.state)||!e.attributes.media_title||n==="volume"&&e.attributes.source?null:nn(e)}function Ol(t,e,n,i,a=Sr(e,n,i)){if(e.secondary===!1)return"";if(e.secondary!=null)return He(t,e.secondary,e.entity).text;if(!_n(n))return Le(t,e.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:e.entity.startsWith("media_player.")&&!wn.has(n.state)&&r.media_title?a?r.media_title+" · "+Ye(a.position):r.media_title:Le(t,e.entity)}function zr(t){let{hass:e,item:n,entity:i,mode:a}=t.current,r=Sr(n,i,a);t.ticking=!!r?.ticking;let o=Ol(e,n,i,a,null),s=r?" · "+Ye(r.position):"";if(t.detail.classList.toggle("with-clock",!!r),t.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),d=" · "+Ye(c);t.clock.dataset.reserve!==d&&(t.clock.dataset.reserve=d)}T(t.detailLabel,o),T(t.clockValue,s);let l=[t.name.textContent,o+s].filter(Boolean).join(" · ");t.main.title!==l&&(t.main.title=l)}function Cr(t){let e=!document.hidden&&Array.from(t.rows.values()).some(n=>n.ticking);e&&!t.clock?t.clock=setInterval(t.tick,1e3):!e&&t.clock&&(clearInterval(t.clock),t.clock=void 0)}var zi=t=>t==null||t==="none"||t.action==="none";function wr(t,e){let{current:n,host:i}=t,a=Ar(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:e/100}),be(n.hass,i,n.item.entity,r,e==null?t.command:t.input)}function Dl(t){let e=f("article","activity"),n=f("button","main"),i=f("span","art"),a=f("span","copy"),r=f("span","name"),o=f("span","detail"),s=f("span","detail-label",o),l=f("span","detail-clock",o),c=f("span","clock-value",l);a.append(r,o),n.append(i,a);let d=f("button","command"),h=K("mdi:power");d.append(h);let m=f("label","volume"),p=f("input","level"),y=f("output","percentage");p.type="range",p.min=0,p.max=100,p.step=1,y.setAttribute("aria-hidden","true"),m.append(p,y),e.append(n,d,m);let b={el:e,host:t,main:n,art:i,name:r,detail:o,detailLabel:s,clock:l,clockValue:c,command:d,glyph:h,volume:m,input:p,output:y};d.addEventListener("click",()=>wr(b)),p.addEventListener("pointerdown",()=>{clearTimeout(b.reconcile),b.dragging=!0});for(let g of["pointerup","pointercancel","lostpointercapture","blur"])p.addEventListener(g,()=>{b.dragging=!1});return p.addEventListener("input",()=>{y.textContent=p.value+" %"}),p.addEventListener("change",()=>{wr(b,Number(p.value)),clearTimeout(b.reconcile),b.reconcile=setTimeout(()=>{!b.dragging&&b.el.isConnected&&b.serverLevel!=null&&(p.value=String(b.serverLevel),y.textContent=b.serverLevel+" %")},2e3)}),b}function Wl(t,e,n,i,a){let r=t.current?.hass,o=t.policyParent!==n||t.policyItem!==e;if(!o&&r&&r.connection===i.connection&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&t.ids.every(p=>r.states?.[p]===i.states?.[p])&&t.alertSensors.every(p=>r.states?.[p]===i.states?.[p]))return;let s=i.states?.[e.entity],l=Bl(e,s);t.current={hass:i,item:e,entity:s,mode:l};let c=e.name??s?.attributes?.friendly_name??e.entity;t.el.classList.toggle("media",e.entity.startsWith("media_player.")),t.el.setAttribute("aria-label",c),t.name.textContent=c,zr(t),t.main.disabled=e.tap_action!=null&&zi(e.tap_action)&&zi(e.hold_action)&&zi(e.double_tap_action),Q(t.main,i,t.host,e.entity,e);let d=JSON.stringify([e.entity,e.illustration||e.image,e.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(t.artKey!==d){let p=Ve(i,e.entity,e);t.artwork?t.artwork.replaceWith(p):t.art.append(p),t.artwork=p,t.artKey=d}else t.artwork.localName==="ha-state-icon"&&(t.artwork.hass=i,t.artwork.stateObj=s);o&&(t.policyParent=n,t.policyItem=e,t.policy={alert_manager:jt(n.alert_manager,e.alert_manager)},t.alertSensors=Qt(t.policy),t.ids=ge(e));let h=t.alertSensors.map(p=>i.states?.[p]);if(o||t.lang!==a||h.some((p,y)=>t.sources[y]!==p)){let p=ue(i,t.policy,t.ids);t.badge?.remove(),p&&t.art.append(p),t.badge=p,t.sources=h,t.lang=a,Ce(t.el,i,t.policy,t.ids)}let m=Ar(e,s,l);if(t.command.hidden=!["power","play_pause"].includes(l),t.volume.hidden=l!=="volume",!t.command.hidden){let p=Ft(s?.state),y=_n(s)&&!wn.has(s.state);t.glyph.icon=l==="power"?"mdi:power":p?"mdi:pause":"mdi:play",t.command.dataset.mode=l,t.command.disabled=!m;let b=l==="power"?a[y?5:4]:a[p?7:6];t.command.title=b+" · "+c,t.command.setAttribute("aria-label",t.command.title),l==="power"?t.command.setAttribute("aria-pressed",String(y)):t.command.removeAttribute("aria-pressed")}if(l==="volume"){let p=s?.attributes?.volume_level,y=typeof p=="number"&&Number.isFinite(p),b=y?Math.round(Math.max(0,Math.min(1,p))*100):null;t.input.disabled=!m||!y,t.input.setAttribute("aria-label",a[8]+" · "+c);let g=b!==t.serverLevel;t.serverLevel=b,!t.dragging&&g&&(t.input.value=String(b??0),t.output.textContent=y?b+" %":"—")}}function Ci(t){let{rail:e,prev:n,next:i}=t,a=e.scrollWidth>t.frame.clientWidth+1,r=Math.abs(e.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=e.scrollWidth-e.clientWidth-1}function _r(t,e){let{rail:n}=t,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),o=e>0?r.find(s=>s>1):r.findLast(s=>s<-1);n.scrollBy({left:(o??e*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function $l(t){let e=document.createElement("style");e.textContent=ql;let n=f("div","carousel"),i=f("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=f("button","step"),r=f("button","step"),o=f("div","empty");a.append(K("mdi:chevron-left")),r.append(K("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,o),t.replaceChildren(e,n);let s={root:t,frame:n,rail:i,prev:a,next:r,empty:o,rows:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),s.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",s.onTab,!0),a.addEventListener("click",()=>_r(s,-1)),r.addEventListener("click",()=>_r(s,1)),i.addEventListener("scroll",()=>Ci(s),{passive:!0}),s.tick=()=>{if(!document.hidden)for(let l of s.rows.values())l.ticking&&zr(l);Cr(s)},document.addEventListener("visibilitychange",s.tick),s.observer=new ResizeObserver(()=>{s.navigationFrame=requestAnimationFrame(()=>Ci(s))}),s.observer.observe(i),vn.set(t,s),s}function Er(t){let e=vn.get(t);if(e){vn.delete(t),e.observer.disconnect(),cancelAnimationFrame(e.navigationFrame),document.removeEventListener("keydown",e.onTab,!0),document.removeEventListener("visibilitychange",e.tick),clearInterval(e.clock);for(let n of e.rows.values())clearTimeout(n.reconcile);lt(e,!0)}}function Mr(t,e,n){let i=vn.get(t)??$l(t),a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=vr[a]??vr.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",e.name??r[0]);let o=new Map;for(let[c,d]of(e.items??[]).entries())typeof d?.entity=="string"&&Re(n,d.visibility,d.entity)&&o.set(c,d);for(let[c,d]of i.rows)o.has(c)||(clearTimeout(d.reconcile),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let s=null;for(let[c,d]of o){let h=i.rows.get(c);h||(h=Dl(t.host),h.el.dataset.pinIndex=String(c+1),i.rows.set(c,h),i.observer.observe(h.el),i.rail.insertBefore(h.el,s?s.nextElementSibling:i.rail.firstElementChild)),Wl(h,d,e,n,r),s=h.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=r[1];let l=!o.size&&e.hide_empty===!0&&!t.host.editMode&&!t.host.preview;lt(i,!l),Ci(i),Cr(i)}var Lr=new WeakMap,kn=new WeakMap,Vl=6e4,Hl=1024,Kl=new Set(["tap_action","hold_action","double_tap_action","pause_action","resume_action","stop_action","visibility","alert_manager","pin","reactions"]),Ul=t=>typeof t=="string"&&/{[{%#]/.test(t);function Nr(t){let e=Ee(t)==="flow",n=[];function i(a,r,o){if(Ul(a))n.push({path:r,template:a,entity:o});else if(a&&typeof a=="object"){let s=e&&r.at(-2)==="slots"?a.primary:null,l=typeof s=="string"&&s.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],c=a.entity||l||o;for(let[d,h]of Object.entries(a))d!=="entity"&&!Kl.has(d)&&i(h,[...r,d],c)}}return i(t,[],t.entity),n}function Jl(t,e,n){let i=Lr.get(t);i||Lr.set(t,i=new Map);let a=JSON.stringify([e.template,e.entity||""]),r=i.get(a);if(!r){let o=kn.get(t)?.get(a);kn.get(t)?.delete(a),r={listeners:new Set,value:o?.expires>Date.now()?o.value:""},i.set(a,r);let s={type:"render_template",template:e.template,strict:!1,report_errors:!0};e.entity&&(s.variables={entity:e.entity,config:{entity:e.entity}}),r.subscription=Promise.resolve().then(()=>t.subscribeMessage(l=>{if(!r.listeners.size)return;r.received=!l.error;let c=l.error?"":l.result??"";if(c!==r.value){r.value=c;for(let d of r.listeners)d(c)}},s)).catch(()=>{})}return r.listeners.add(n),n(r.value),()=>{if(r.listeners.delete(n),!r.listeners.size){if(i.delete(a),r.received){let o=kn.get(t);o||kn.set(t,o=new Map),o.set(a,{value:r.value,expires:Date.now()+Vl}),o.size>Hl&&o.delete(o.keys().next().value)}r.subscription.then(o=>o?.()).catch(()=>{})}}}function Tr(t,e,n,i){if(!e.length)return{config:t,dispose(){}};let a=structuredClone(t),r=[];for(let o of e){let s=o.path.slice(0,-1).reduce((h,m)=>h[m],a),l=o.path.at(-1),c=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),h=>h[1]||h[2]))],d=["secondary","value_secondary"].includes(l)&&c.length===1;s[l]=d?{text:"",entity:c[0]}:"",n?.subscribeMessage&&r.push(Jl(n,o,h=>{(d?s[l].text:s[l])!==h&&(s[l]=d?{text:h,entity:c[0]}:h,i())}))}return{config:a,dispose(){for(let o of r)o()}}}var An=new Map,Ei=36e5,Gl=24*Ei;function Ot(t,e,n=0){let i=An.get(e);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},An.size>=32&&An.clear(),An.set(e,i));let a=l=>{let c=i.formatter.formatToParts(l),d=h=>Number(c.find(m=>m.type===h).value);return Date.UTC(d("year"),d("month")-1,d("day"))},r=a(t)+n*Gl;if(i.dates.has(r))return i.dates.get(r);let o=(r-36*Ei)/1e3,s=(r+36*Ei)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);a(l*1e3)<r?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,s*1e3),s*1e3}var Pr=new WeakMap;function jr(t,e,n,i=Date.now()){let a=[...new Set(e)].sort();if(!a.length||a.length>16||typeof t?.callWS!="function")return Promise.resolve(null);let r;try{r=Ot(i,n)}catch{return Promise.resolve(null)}let o=t.connection||t,s=Pr.get(o);s||Pr.set(o,s=new Map);let l=JSON.stringify([t.user?.id,n,r,a]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let d={at:i,pending:!0},h={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>t.callWS(h)).then(m=>{let p=new Map;for(let y of a){let b=null;for(let g of Array.isArray(m?.[y])?m[y]:[]){let v=new Date(g.start).getTime();v>=r&&v<i&&Number.isFinite(g.change)&&(b=(b??0)+g.change)}p.set(y,b)}return p}).catch(()=>null).finally(()=>{d.pending=!1}),s.set(l,d),d.promise}function Mi(t){return!Array.isArray(t)||!t.every(e=>typeof e=="string"&&e.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(e))?null:[...new Set(t)]}function At(t){if(!t)return null;let e=Mi(t.statistic_ids),n=Mi(t.subtract_statistic_ids??[]),i=Mi(t.part_statistic_ids??[]),a=t.operation??"sum",r=t.factor??1;if(!e?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(s=>e.includes(s))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(s=>!e.includes(s)):i.length))return null;let o=[...new Set([...e,...n,...i])];return o.length>16?null:{total:e,subtract:n,part:i,operation:a,ids:o,factor:t.negate===!0?-r:r}}function Li(t,e){if(!t||!e||t.ids.some(r=>!Number.isFinite(e.get(r))))return null;let n=r=>r.reduce((o,s)=>o+e.get(s),0),i=n(t.total)-n(t.subtract);if(t.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(t.part)/i)))}let a=i*t.factor;return Number.isFinite(a)?a:null}var Fr=`
:host {display:block;min-width:0;container-type:inline-size}
* {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --radius:${R.radius};
  --surface:${R.background};
  --ink:var(--primary-text-color,#202124);
  --muted:var(--secondary-text-color,#72777c);
  --control-surface:var(--signature-control-background,color-mix(in srgb,var(--ink) 6%,var(--surface)));
  --art:var(--signature-illustration-size,80px);
  display:grid;position:relative;min-width:0;isolation:isolate;color:var(--ink);
  background:var(--surface);border:${R.border};
  border-radius:var(--radius);box-shadow:${R.shadow};
  font-family:${R.fontFamily};
}
button,select,input {font:inherit;color:inherit}
button {border:0;background:transparent;padding:0;cursor:pointer;touch-action:manipulation}
button:focus-visible,select:focus-visible,input:focus-visible {outline:2px solid var(--primary-color,#2196f3);outline-offset:-2px}
.surface {position:absolute;inset:0;border-radius:max(0px,calc(var(--radius) - 1px));width:100%;height:100%;z-index:0}
@media (hover:hover){ha-card:not(.no-hover) .surface:hover {background:color-mix(in srgb,var(--ink) calc(100% * ${R.hoverOpacity}),transparent)}}
.body,.footer,.progress {position:relative;pointer-events:none;min-width:0}
.body button,.body select,.body input,.footer button,.footer input,.footer select {pointer-events:auto}
.body {display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto 1fr auto;align-content:center;align-items:center;gap:3px 8px}
.header {display:flex;align-items:center;gap:6px;min-width:0;grid-column:1;grid-row:1}
.heading-text:not(.has-subtitle) {display:contents}
.heading-text.has-subtitle {display:grid;gap:2px;min-width:0}
.heading-text.has-subtitle .name:empty {display:none}
.panel .subtitle {color:var(--muted);font-size:var(--signature-caption-font-size,12px);line-height:1.25;overflow-wrap:anywhere}
@container(min-width:330px) {
  .panel .heading-text.inline-subtitle {display:block}
  .panel .heading-text.inline-subtitle .name {display:inline;white-space:normal;overflow-wrap:anywhere}
  .inline-subtitle .name:not(:empty) + .subtitle::before {content:' · '}
}
.glyph {width:36px;height:36px;border-radius:var(--signature-icon-border-radius,12px);display:grid;place-items:center;flex:none;--mdc-icon-size:22px}
.name,.label,.detail,.number,.caption {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.name {font-size:var(--signature-name-font-size,14px);font-weight:var(--signature-font-weight-semibold,600);line-height:1.2}
.metrics {display:flex;align-items:center;min-width:0;gap:8px;grid-column:1;grid-row:2}
.metric {min-width:0;flex:1}
.label {font-size:var(--signature-secondary-font-size,13px);font-weight:var(--signature-font-weight-medium,500);line-height:max(16px,1.2em)}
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
.sub,.native button,.native select {position:relative;display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:30px;min-height:30px;border-radius:12px;font-size:var(--signature-caption-font-size,12px);font-weight:var(--signature-font-weight-medium,500);background:var(--control-surface)}
.sub .glyph {--mdc-icon-size:18px;width:28px;height:28px;background:transparent}
.sub .caption {max-width:100%;line-height:1.1}
.sub.command {min-height:44px;min-width:44px;flex-direction:column;gap:1px}
.sub:disabled,.native button:disabled,.native input:disabled {opacity:.55;cursor:default}
.sub.active {background:color-mix(in srgb,var(--accent) 15%,var(--surface))}
.sub.flat {background:transparent}
${ft}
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
.room .commands .sub:not(.flat) .glyph[data-low-contrast] {box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ink) 12%,transparent)}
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
  &.large-title .body,& .body:has(.has-subtitle) {grid-template-rows:auto minmax(0,1fr) auto}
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

`;var Dt=new WeakMap,dt={action:"more-info"},Xe={action:"none"},Ni=t=>t===!0||t==="true",Yl=t=>["off","idle","standby","closed","unknown","unavailable"].includes(t),Sn=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t);function Rr(t,e,n){if(e=String(e??""),!(t._value===e&&t._bold===n)){if(t._value=e,t._bold=n,!n){T(t,e);return}t.replaceChildren(...e.split(/\*\*(.+?)\*\*/g).map((i,a)=>{if(!(a%2))return document.createTextNode(i);let r=f("strong");return r.textContent=i,r}))}}function zt(t,e,n,i,a){let r=i?.tap_action??a;t.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,Q(t,e.hass,e.root.host,n,{...i,tap_action:r||Xe})}function Ti(t){return(t.sub_buttons??[]).flatMap((e,n)=>e?[{...e,entity:Je(e)?e.entity:e.entity||t.entity,index:n+1}]:[])}function ut(t,e){return String(t?.css_class||"").split(/\s+/).includes(e)}var Xl=Object.keys(Ke);function Je(t){return Xl.find(e=>ut(t,Ke[e]))}function qr(t,e){return Ti(t).find(n=>ut(n,Ke[e]))?.entity}function Zl(t,e){let n=Ti(t),i=n.filter(h=>Re(e,h.visibility,h.entity)),a=!!(t.illustration||t.image);function r(h){let m=Ke[h],p=i.find(b=>ut(b,m)),y=p?.entity;return y&&p?.show_state!==!1?{...p,entity:y,label:"",cls:m}:null}let o=r("temperature_entity"),s=a?null:r("humidity_entity"),l=n.some(h=>ut(h,"room-temperature")),d=(t.state!=null||t.entity&&(t.show_state??!l))&&t.show_state!==!1?{...t,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:d?[d]:[o,s].filter(Boolean),buttons:i.filter(h=>!Je(h))}}function Ql(t,e){let n=[];if(t.show_state!==!1&&(t.entity||t.state!=null)){let i=t.name??e.states[t.entity]?.attributes.friendly_name,a=t.show_name!==!1&&(t.variant==="strip"||t.title&&t.title!==i);n.push({...t,label:a?i:"",icon:t.metric_icon,primary:!0,slot:1,tap_action:t.value_tap_action})}for(let[i,a]of(Array.isArray(t.information)?t.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||Ni(a.enabled))&&Re(e,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function Br(t,e){let n=t.states[e.entity],i=n?.attributes||{},a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=e.state??(a&&(i.media_title||i.app_name)||Le(t,e.entity)),o=[a&&(i.media_artist||i.media_series_title),i.source,He(t,e.secondary,e.entity).text],s=new Set([String(r).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||s.has(d)?!1:(s.add(d),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function Pi(t,e,n,i){let a=e.states[n],r=JSON.stringify([n,i.icon,i.image,i.illustration,e.themes?.darkMode,a?.attributes?.icon,a?.attributes?.entity_picture]);r!==t._artKey&&(t._artKey=r,t.replaceChildren(Ve(e,n,i))),t.firstChild?.localName==="ha-state-icon"&&(t.firstChild.hass=e,t.firstChild.stateObj=a)}function ec(t){let e=f("style");e.textContent=Fr;let n=f("ha-card"),i=f("button","surface",n),a=f("div","body",n),r=f("div","header",a),o=f("div","glyph",r),s=f("div","heading-text",r),l=f("div","name",s),c=f("span","subtitle",s),d=f("span","title-detail",r),h=f("div","metrics",a),m=f("button","detail",a),p=f("div","art",a),y=f("div","art-inner",p),b=f("button","art-trigger",p),g=f("div","badges",r),v=f("div","alert",a),_=f("div","footer",n),S=f("div","commands",_),E=f("div","native",_),A=f("div","progress",n),z=f("span","elapsed",A),C=f("progress","",A),u=f("span","total",A),L={root:t,card:n,surface:i,body:a,header:r,glyph:o,headingText:s,name:l,subtitle:c,titleDetail:d,metrics:h,detail:m,artwork:p,artInner:y,artButton:b,badges:g,alert:v,footer:_,commands:S,native:E,progress:A,elapsed:z,bar:C,total:u,rows:new Map,subs:new Map};return t.replaceChildren(e,n),Dt.set(t,L),L}function Or(t,e,n,i){let a=Dt.get(t);(!a||a.card.parentNode!==t)&&(zn(t),a=ec(t)),a.config=e,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!e.multiline),r.classList.toggle("no-hover",e.hover===!1),r.style.setProperty("--accent",G(e.color));let o=G(e.border_color,"");r.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";Ni(e.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",s||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=ge(e),c=ue(n,e,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),Ce(r,n,e,l),zt(a.surface,a,e.entity,e,Sn(e.entity)?dt:Xe),a.surface.setAttribute("aria-label",e.title||e.name||n.states[e.entity]?.attributes.friendly_name||e.entity||"Signature"),a}function Dr(t,e,n,i){let{config:a,hass:r}=t;T(t.name,e),T(t.subtitle,i),t.subtitle.hidden=!i,t.headingText.classList.toggle("has-subtitle",!!i),t.headingText.classList.toggle("inline-subtitle",!!i&&a.subtitle_position==="inline"),T(t.titleDetail,a.title_detail??""),t.titleDetail.hidden=!a.title_detail,t.glyph.hidden=!n,n&&(Pi(t.glyph,r,a.entity,{icon:a.icon}),qe(t.glyph,a,r,a.entity)),t.header.hidden=!e&&!i&&!n&&t.badges.hidden}function Wr(t,e,n){let{hass:i,config:a}=t;if(n){Pi(t.artInner,i,a.entity,e);let s=t.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}t.artwork.hidden=!n,t.body.classList.toggle("has-art",!!n);let r=W(e?.illustration?.width_ratio);t.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let o=n?t.body:t.header;return t.badges.parentNode!==o&&o.append(t.badges),!!n}function tc(t){let e=f("div","metric"),n=f("div","label",e),i=f("button","value",e),a=f("span","metric-icon",i),r=t.cls==="room-temperature"?f("span","temperature-reading",i):i,o=f("span","number",r),s=f("span","unit",r),l=f("button","detail",e),c=f("div","inline-commands",e);return{el:e,label:n,value:i,glyph:a,number:o,unit:s,detail:l,inline:c}}function nc(t,e){let n=String(t??"").trim();if(e)return{value:n,unit:e};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function Ir(t,e,n){if(n===null)return{value:"—",unit:""};let i=Math.max(0,Math.min(6,Math.trunc(W(e.decimals)??2)));return{value:ke(t,i,i).format(n),unit:e.unit||""}}function St(t,e,n,i){let{hass:a}=e,r;n.statistics?r=Ir(a,n.statistics,Li(At(n.statistics),i)):r=n.state!=null?nc(n.state,n.unit):Me(a,n.entity,n.attribute,n.precision);let o=n.unit??r.unit,s=o;if(n.cls==="room-temperature"){let d=r.text??n.state;o&&(s=typeof d=="string"&&d.startsWith(r.value)&&d.endsWith(o)?d.slice(r.value.length):" "+o),t.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}T(t.number,r.value),T(t.unit,s),t.unit.hidden=!s;let l=n.tap_action??(Sn(n.entity)?dt:Xe);zt(t.value,e,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(Sn(n.entity)?dt:Xe)},l),t.value.setAttribute("aria-label",[n.label,r.value,o].filter(Boolean).join(" "));let c=He(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=Ir(a,n.secondary_statistics,Li(At(n.secondary_statistics),t.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}Rr(t.detail,c.text,e.config.secondary_bold),t.detail.hidden=!c.text,zt(t.detail,e,c.entity||n.entity,{},c.entity?dt:l),n.index?(t.value.dataset.pinIndex=n.index,t.detail.dataset.pinIndex=n.index):(delete t.value.dataset.pinIndex,delete t.detail.dataset.pinIndex)}function ji(t,e,n){let{hass:i}=e;if(t.el.className="metric "+(n.cls||""),T(t.label,n.label),t.label.hidden=!n.label,t.glyph.hidden=!n.icon,n.icon&&(t.glyph._icon!==n.icon&&(t.glyph._icon=n.icon,t.glyph.replaceChildren(K(n.icon))),qe(t.glyph,{...n,show_background:!1},i,n.entity)),t.item=n,!n.statistics){t.request=null,St(t,e,n,null);return}let a=At(n.statistics),r=At(n.secondary_statistics);if(!a){t.request=null,St(t,e,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...a.ids,...r?.ids||[]])];t.secondaryValid=!!r&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=t.secondaryValid?s:a.ids,c=Date.now(),d;try{d=Ot(c,o)}catch{t.request=null,St(t,e,n,null);return}let h=JSON.stringify([i.user?.id,o,d,l]),m=i.connection||i;if((t.statisticsKey!==h||t.connection!==m)&&(t.statisticsKey=h,t.connection=m,t.changes=null,t.request=null),!e.statisticsVisible||document.hidden){St(t,e,n,t.changes);return}let p=jr(i,l,o,c);t.request!==p&&(t.request=p,p.then(y=>{if(!(t.request!==p||!t.el.isConnected||Dt.get(e.root)!==e)){if(Ot(Date.now(),o)!==d){ji(t,e,t.item);return}t.changes=y,St(t,e,t.item,y)}})),St(t,e,n,t.changes)}function ic(t){let e=[...t.rows.values()].some(i=>At(i.item?.statistics));if(e===!!t.refreshStatistics)return;if(!e){$r(t);return}t.refreshStatistics=()=>{if(clearTimeout(t.statisticsTimer),!(!t.statisticsVisible||document.hidden)){for(let i of t.rows.values())i.item.statistics&&ji(i,t,i.item);t.statisticsTimer=setTimeout(t.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",t.refreshStatistics);let n=new IntersectionObserver(i=>{if(t.statisticsObserver!==n)return;let{intersectionRect:a}=i.at(-1),r=a.width>0&&a.height>0;t.statisticsVisible!==r&&(t.statisticsVisible=r,t.refreshStatistics())},{threshold:Number.EPSILON});t.statisticsObserver=n,n.observe(t.card)}function $r(t){clearTimeout(t.statisticsTimer),t.statisticsObserver?.disconnect(),t.statisticsObserver=null,t.statisticsVisible=!1,t.refreshStatistics&&document.removeEventListener("visibilitychange",t.refreshStatistics),t.refreshStatistics=null}function Vr(t,e,n){t.children[n]!==e&&t.insertBefore(e,t.children[n]||null)}function Hr(t,e){let n=new Set;e.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let o=t.rows.get(r);o||t.rows.set(r,o=tc(i)),Vr(t.metrics,o.el,a),ji(o,t,i)});for(let[i,a]of t.rows)n.has(i)||(a.request=null,a.el.remove(),t.rows.delete(i));ic(t),t.metrics.hidden=e.length===0}function ac(t,e){let n=e.type==="select";if(n)return{...Qe(t.root.host),selector:n};let i=f("button","sub"),a=f("span","glyph",i),r=f("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function rc(t,e,n){let{hass:i}=e,a=t.el,r=i.states[n.entity],o=n.name??r?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(t.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",o||"Commande"),a.title=o,t.selector){t.update(i,n.entity,o,s,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!Yl(r.state):Ni(n.active),c=n.type==="badge"||ut(n,"room-status"),d=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",d),d==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let h=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&h.push(o),!c&&(n.show_state||n.attribute)&&h.push(et(i,n.entity,n)),T(t.caption,h.join(" ")),t.caption.hidden=!h.length,t.glyph.hidden=n.show_icon===!1,Pi(t.glyph,i,n.entity,{icon:n.icon});let m=l&&r?.attributes?.rgb_color,p=Array.isArray(m)&&m.length===3&&m.every(Number.isFinite)?"rgb("+m.join(",")+")":void 0,y=n.color||p||(l?e.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",G(y)),qe(t.glyph,{...n,color:y,show_background:!c&&n.show_background!==!1},i,n.entity);let b=e.card.classList.contains("room")&&n.entity?.startsWith("light.")&&r?.state==="on";Yt(t.glyph,b&&!!p,i.themes?.darkMode,n.icon_outline_color);let g=d==="switch"?{action:"toggle"}:Sn(n.entity)?dt:Xe;zt(a,e,n.entity,n,g),s&&(a.disabled=!0),a.dataset.disabled=String(s),s&&Q(a,i,e.root.host,n.entity,{tap_action:Xe,hold_action:Xe,double_tap_action:Xe})}function Kr(t,e,n){let i=new Set,a=new Map;for(let r of e){let o=n(r,a);if(!o)continue;let s=r.index;i.add(s);let l=t.subs.get(s),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=ac(t,r),t.subs.set(s,l));let d=a.get(o)||0;Vr(o,l.el,d),rc(l,t,r),a.set(o,d+1)}for(let[r,o]of t.subs)i.has(r)||(o.el.remove(),t.subs.delete(r));return t.commands.hidden=!a.get(t.commands),t.badges.hidden=!a.get(t.badges),a}function Ur(t,e){let n=t.config,i=e?JSON.stringify([n.entity,n.hide]):"";t.controlKey!==i&&(t.nativeControls?.dispose(),t.nativeControls=null,t.native.replaceChildren(),t.controlKey=i,e&&(t.nativeControls=on(t.native,{entity:n.entity,controls:"media",hide:n.hide},t.root.host))),t.nativeControls?.update(t.hass),e||(t.native.hidden=!0)}function Fi(t,e){let n=t.config,a=e&&n.media_layout==="aligned"&&n.media_progress===!0&&Br(t.hass,n).active?nn(t.hass.states[n.entity]):null,r=a?.duration!=null?a:null,o=e?null:W(n.progress?.value);t.progress.hidden=!r&&o===null,t.elapsed.hidden=t.total.hidden=!r,r?(T(t.elapsed,Ye(r.position)),T(t.total,Ye(r.duration)),t.bar.max=Math.max(1,r.duration),t.bar.value=r.position,t.bar.setAttribute("aria-label",Ye(r.position)+" / "+Ye(r.duration))):o!==null&&(t.bar.max=100,t.bar.value=Math.max(0,Math.min(100,o)),t.bar.setAttribute("aria-label",t.bar.value+" %")),t.bar.style.accentColor=G(n.progress?.color,"var(--accent)"),r?.ticking&&!t.tick?t.tick=setInterval(()=>{t.root.host.isConnected?Fi(t,!0):(clearInterval(t.tick),t.tick=null)},1e3):!r?.ticking&&t.tick&&(clearInterval(t.tick),t.tick=null)}function Jr(t,e,n){let i=Or(t,e,n,"room"),a=Zl(e,n),r=Math.max(1,Math.min(6,Math.round(W(e.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),Wr(i,e,a.illustrated&&!!(e.illustration||e.image)),i.artButton.hidden=!0,Hr(i,a.metrics);let o=He(n,e.secondary,e.entity);Rr(i.detail,o.text,e.secondary_bold),i.detail.hidden=!o.text,zt(i.detail,i,o.entity,{},o.entity?dt:Xe);let s=e.room_measures_position==="header"&&!a.illustrated&&!o.text&&!a.metrics.some(h=>h.cls==="state");i.metrics.classList.toggle("in-header",s),i.header.classList.toggle("with-metrics",s);let l=Kr(i,a.buttons,h=>h.type==="badge"||ut(h,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(s?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(o.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,Dr(i,e.name??n.states[e.entity]?.attributes.friendly_name??"",!a.illustrated&&e.show_icon!==!1),Ur(i,!1),Fi(i,!1)}function Gr(t,e,n){let i=Or(t,e,n,"panel"),a=e.entity?.startsWith("media_player."),r=!a&&e.variant==="strip"?"strip":"classic";i.card.classList.add(r),i.card.classList.toggle("room-banner",!a&&e.variant==="room_header"),!a&&r==="classic"&&e.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",e.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=e,s;if(a){let p=["expanded","aligned"].includes(e.media_layout)?e.media_layout:"classic";i.card.classList.add(p);let y=Br(n,e),b=n.states[e.entity]?.attributes.entity_picture,g=p==="classic"||y.active;g?p==="expanded"&&(o={...e,illustration:{...typeof e.illustration=="object"?e.illustration:{image:e.illustration||e.image},media_artwork:!0}}):o={...e,icon:"mdi:speaker",illustration:{...typeof e.illustration=="object"?e.illustration:{image:e.illustration||e.image},media_artwork:!1}};let v=g&&o.illustration?.media_artwork===!0&&typeof b=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(b)&&!/[\x00-\x1f\x7f]/.test(b)?b:"";i.card.classList.toggle("art-tint",!!v),i.card.style.setProperty("--media-image",v?"url("+JSON.stringify(v)+")":"none"),s=[{entity:e.entity,state:y.title,secondary:y.detail,tap_action:e.value_tap_action,slot:1}]}else s=Ql(e,n);let l=!!(o.illustration||o.image);Wr(i,o,r!=="strip"&&l),i.artButton.hidden=!0,Hr(i,s);let c=Ti(e).filter(p=>Re(n,p.visibility,p.entity)),d=a&&c.find(p=>ut(p,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),zt(i.artButton,i,d.entity,d,dt)):delete i.artButton.dataset.pinIndex,Kr(i,c,(p,y)=>p===d&&!i.artwork.hidden?null:p.type==="badge"?i.badges:(y.get(i.commands)||0)<3?i.commands:null);let h=e.show_name!==!1?e.name??n.states[e.entity]?.attributes.friendly_name:"",m=!a&&r==="classic"&&e.variant!=="room_header"?e.subtitle:void 0;Dr(i,e.title||(r==="classic"?h:""),!1,m),Ur(i,a),Fi(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function zn(t){let e=Dt.get(t);if(e){Dt.delete(t),$r(e);for(let n of e.rows.values())n.request=null;clearInterval(e.tick),e.nativeControls?.dispose()}}var Yr=new WeakMap;function it(t,e){Yr.set(t,e),JSON.stringify(t.data)!==JSON.stringify(e)&&(t.data=structuredClone(e))}function Ct(t){return Yr.get(t)??{}}var ye=(t,e,n={text:{}})=>({fr:t,en:e,selector:n}),Se=(t,e)=>ye(t,e,{boolean:{}}),Ie=(t,e,n,i,a=1)=>ye(t,e,{number:{mode:"box",...n==null?{}:{min:n},...i==null?{}:{max:i},step:a}}),Wt=(t,e)=>ye(t,e,{object:{}}),Ae=(t,e)=>ye(t,e,{entity:{}}),at=(t,e)=>ye(t,e,{text:{multiline:!0}}),De=(t,e,n)=>({fr:t,en:e,options:n}),Zr={show_name:Se("Afficher le nom","Show name"),show_icon:Se("Afficher l’icône","Show icon"),show_background:Se("Afficher le fond","Show background"),hover:Se("Effet au survol","Hover effect"),state:at("Valeur personnalisée ou Jinja","Custom value or Jinja"),precision:Ie("Décimales","Decimal places",0,6),fixed_precision:Se("Garder les zéros après la virgule","Keep trailing zeros"),numeric_only:Se("Afficher un tiret si la valeur est indisponible","Use a dash for unavailable readings"),icon_color:ye("Couleur de l’icône","Icon color"),background:ye("Couleur du fond","Background color"),border_color:ye("Couleur de bordure","Border color"),icon_opacity:Ie("Opacité de l’icône","Icon opacity",0,1,.05),dim_unavailable_icon:Se("Atténuer l’icône si l’entité est indisponible","Dim icon when entity is unavailable"),opacity:Ie("Opacité","Opacity",0,1,.05),color_background:Se("Teinter le fond","Tint the background"),multiline:Se("Texte sur plusieurs lignes","Wrap text"),compact_header:Se("En-tête compact","Compact header"),icon_position:De("Position de l’icône","Icon position",[["top_left","En haut à gauche","Top left"],["bottom_right","En bas à droite","Bottom right"]]),value_alignment:De("Alignement de la valeur","Value alignment",[["left","À gauche","Left"],["right","À droite","Right"]]),secondary_bold:Se("Autoriser le gras dans le texte secondaire","Allow bold secondary text"),name_lines:Ie("Lignes du nom","Name lines",1,2),flat_button_padding:Ie("Marge des commandes sans fond (px)","Flat control padding (px)",0,8),layout:ye("Disposition","Layout"),sections_position:De("Position des sections","Section position",[["below","Sous la jauge","Below the gauge"],["side","À côté de la jauge","Beside the gauge"]]),collapsible:Se("Section repliable","Collapsible section"),subtitle:at("Libellé secondaire","Subtitle"),value_secondary_text:at("Texte sous la valeur","Text below the value"),subtitle_position:De("Position du libellé secondaire","Subtitle position",[["below","En dessous","Below"],["inline","Sur la même ligne","Inline"]]),presence_indicators:Se("Afficher les avatars et leur point de présence","Show avatars and presence indicators"),commands_only:Se("Afficher uniquement les commandes","Show commands only"),sub_button_columns:Ie("Colonnes de commandes","Control columns",1,12),sub_button_layout:De("Disposition des boutons","Button layout",[["inline","En ligne","Inline"],["below","Sous la valeur","Below"],["responsive","Sous la valeur sur petit écran","Below on narrow screens"]]),control_layout:De("Disposition des commandes intégrées","Built-in control layout",[["inline","En ligne","Inline"],["stacked","Sous le titre","Below the title"]]),sub_buttons_position:De("Ordre des commandes","Control order",[["start","Avant les commandes intégrées","Before built-in controls"],["end","Après les commandes intégrées","After built-in controls"]]),art_align:De("Cadrage de l’illustration","Artwork alignment",[["default","Par défaut","Default"],["center","Centrée","Centered"]]),card_only_action:Se("Utiliser l’action de la carte entière","Use only the card action"),progress_max:Ie("Maximum de la progression","Progress maximum",.01,null,"any"),icon_rgb:Se("Reprendre la couleur de la lumière","Use the light color"),text_value_size:Ie("Taille de la valeur textuelle (px)","Text value size (px)",10,32),show_spool_color:Se("Afficher la couleur de la bobine","Show spool color"),title:ye("Titre","Title"),title_detail:ye("Texte à côté du titre","Text next to title"),title_size:De("Taille du titre","Title size",[["standard","Standard","Standard"],["large","Grand adaptatif","Large adaptive"]]),light_entity:ye("Lumière (facultative)","Light (optional)",{entity:{filter:[{domain:"light"}]}}),job_entity:Ae("Nom du fichier ou de la tâche","Print name or filename"),camera_entity:ye("Caméra","Camera",{entity:{filter:[{domain:["camera","image"]}]}}),stage_entity:Ae("Étape actuelle","Current stage"),start_time_entity:Ae("Heure de début","Start time"),filament_weight_entity:Ae("Poids de filament prévu","Planned filament weight"),progress_entity:Ae("Progression (%)","Progress (%)"),remaining_time_entity:Ae("Temps restant","Remaining time"),end_time_entity:Ae("Heure de fin estimée","Estimated end time"),elapsed_time_entity:Ae("Temps écoulé","Elapsed time"),nozzle_entity:Ae("Température de la buse","Nozzle temperature"),bed_entity:Ae("Température du plateau","Bed temperature"),chamber_entity:Ae("Température de l’enceinte","Chamber temperature"),nozzle_target_entity:Ae("Température cible de la buse","Nozzle target temperature"),bed_target_entity:Ae("Température cible du plateau","Bed target temperature"),chamber_target_entity:Ae("Température cible de l’enceinte","Chamber target temperature"),layer_entity:Ae("Couche en cours","Current layer"),total_layers_entity:Ae("Nombre total de couches","Total layers"),ams_humidity_entity:Ae("Humidité AMS","AMS humidity"),ams_tray_entities:ye("Bobines dans l’ordre des emplacements","Spools in slot order",{entity:{multiple:!0,filter:[{domain:"sensor"}]}}),pause_action:ye("Mettre en pause","Pause",{ui_action:{}}),resume_action:ye("Reprendre","Resume",{ui_action:{}}),stop_action:ye("Arrêter","Stop",{ui_action:{}}),mode_entity:Ae("Entité indiquant le mode actif","Entity indicating the active mode"),mode_state:at("État du mode calculé en Jinja (facultatif)","Mode state computed with Jinja (optional)"),climate_controls:Se("Commandes de climatisation","Air conditioning controls"),muted:Se("Masquer le fond du panneau","Hide panel background"),metric_icon:ye("Icône de la valeur","Reading icon",{icon:{}}),value_tap_action:ye("Appui sur la valeur","Value tap",{ui_action:{}}),header_buttons:De("Style des boutons","Button style",[["standard","Pastilles","Pills"],["tiles","Tuiles","Tiles"]]),feedback_entity:Ae("Horodatage du retour visuel","Feedback timestamp"),feedback_seconds:Ie("Durée du retour visuel (s)","Feedback duration (s)",1),feedback_color:ye("Couleur du retour visuel","Feedback color"),badge_start:at("Compteur à gauche","Badge at start"),badge_end:at("Compteur à droite","Badge at end"),badge_start_color:ye("Couleur du compteur à gauche","Start badge color"),badge_end_color:ye("Couleur du compteur à droite","End badge color"),group_name:ye("Groupe de commandes","Control group"),width:Ie("Largeur (px)","Width (px)",1),active:at("État actif ou Jinja","Active state or Jinja"),disabled:at("Désactivation ou Jinja","Disabled state or Jinja"),selection_entity:Ae("Entité indiquant la scène active","Active scene entity"),selection_light:Ae("Lumière associée","Associated light"),light_reading:De("Valeur de la lumière","Light reading",[["default","État de la lumière","Light state"],["brightness","Luminosité en %","Brightness percentage"]]),enabled:Se("Activer","Enabled"),range:Wt("Curseur","Slider"),fill:Wt("Remplissage proportionnel","Proportional fill"),color_thresholds:Wt("Seuils de couleur","Color thresholds"),icon_actions:Wt("Actions de l’icône","Icon actions"),hide:Wt("Commandes multimédias masquées","Hidden media controls"),min:Ie("Minimum","Minimum",null,null,"any"),max:Ie("Maximum","Maximum",null,null,"any"),step:Ie("Pas","Step",1e-6,null,"any"),unit:ye("Unité","Unit"),label:ye("Libellé accessible","Accessible label"),end_value:ye("Libellé du dernier cran","Final step label"),reference_entity:Ae("Entité de référence","Reference entity"),value:Ie("Valeur","Value",null,null,"any"),threshold_mode:De("Rendu des seuils","Threshold mode",[["smooth","Progressif","Smooth"],["hard","Par paliers","Stepped"],["off","Désactivé","Disabled"]]),threshold_background:Se("Teinter le fond","Tint the background")},Ii=["show_icon","color","icon_color","icon_opacity","dim_unavailable_icon"],Xr=["show_name","show_state","state","image_url","hover"],oc=["attribute","precision","color_thresholds"],Cn=["secondary_entity","secondary_text"];function Qr(t,e){switch(t){case"compact":return[...Xr,...Ii,...oc,...Cn,"icon_rgb","color_background","name_lines","multiline","secondary_bold","text_value_size","show_spool_color",...e.compact_mode==="value"?["value_secondary_entity","value_secondary_text"]:[]];case"square":{let n=e.auto_height===!0&&e.controls!=="measure"&&!e.illustration&&!e.image,i=e.show_icon!==!1&&e.icon_position==="bottom_right";return[...Xr,...Ii,"color_thresholds",...Cn,"art_align","card_only_action","progress_max","value_alignment",...n&&e.show_icon!==!1?["icon_position"]:[],...n&&!i?["compact_header"]:[]]}case"thermostat":case"cover":case"humidifier":return["color","icon_color"];case"room":return["image_url","border_color",...!e.illustration&&!e.image?Ii:["color"]];case"panel":return e.entity?.startsWith("media_player.")?["show_name","image_url","title","color","icon_color","icon_opacity","hover",...Cn,"hide"]:["show_name","show_state","state","image_url","hover","color","icon_color","icon_opacity","precision","color_thresholds","title",...["strip","room_header"].includes(e.variant)?[]:["subtitle","subtitle_position"],...e.variant!=="strip"?["title_size"]:[],"title_detail","metric_icon","muted",...Cn];case"header":return["show_icon","color","icon_color","icon_opacity","header_buttons"];case"hue":return["scene","scene_grid"].includes(e.mode)?[]:e.mode==="brightness"?["color"]:e.mode==="animation"?["show_state","show_icon","color","icon_color"]:["show_state","color","icon_color"];default:return[]}}var rt=`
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
`,eo=`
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
`;var Et={content:["Contenu","Content"],section:["Section","Section"],row:["Ligne","Row"],setpoint:["Consigne","Setpoint"],modes:["Modes","Modes"],mode:["Mode","Mode"],headerActions:["Appui sur l’en-tête","Header actions"],format:["Format de la valeur","Value format"],backAppearance:["Retour à l’apparence","Back to appearance"],defaultPrecision:["Décimales par défaut","Default decimal places"],back:["Retour au contenu","Back to content"],inline:["Sur une ligne","Inline"],stacked:["En liste","List"],dial:["Cadran circulaire","Circular dial"],ruler:["Réglette","Ruler"],computed:["Calculé","Computed"],toggle:["Basculer","Toggle"],"more-info":["Plus d’informations","More info"],navigate:["Navigation","Navigate"],"perform-action":["Action personnalisée","Custom action"]},sc={compact:"view-agenda-outline",thermostat:"thermostat",cover:"window-shutter",gauge:"gauge",details:"format-list-bulleted",humidifier:"air-humidifier",printer:"printer-3d",square:"square-outline",room:"floor-plan",panel:"view-dashboard-outline",activities:"play-circle-outline",header:"page-layout-header",navigation:"navigation-outline",weather:"weather-partly-cloudy",wind_rose:"compass-outline",flow:"transit-connection-variant",hue:"lightbulb-outline"},lc=["layout",[["stacked",...Et.stacked],["inline",...Et.inline],["tile","Tuile","Tile"]]],cc=["variant",[["ruler",...Et.ruler],["dial",...Et.dial]]],Ri=(t,e,n)=>{let i=[...t];return i[e]=n,i},En=class{constructor(e){this.host=e,this.route={page:"content"},this.updates=[]}get config(){return this.host._config}get sections(){return this.config.sections??[]}get modes(){return this.config.mode_buttons??[]}structureParts(e){let{page:n}=this.route,i=n==="content"?[["details","gauge","printer"].includes(e)&&this.sections.map(a=>a.items.length),e==="thermostat"&&this.modes.length,this.config.pin!=null,this.config.reactions!=null]:null;return[e,this.host._language,this.route,i]}open(e,n,i){this.route=e,this.draft=this.host._rangeDraft=this.host._gaugeBoundsDraft=void 0,(!i||!this.host._emit(i))&&this.host._render();let a=this.host.shadowRoot;(Array.from(a.querySelectorAll("[data-focus]")).find(o=>o.dataset.focus===n)??a.querySelector('.content-back, .content-tabs [aria-pressed="true"]'))?.focus()}bind(e,n){let i=()=>T(e,n());this.updates.push(i)}refresh(){for(let e of this.updates)e()}build(e,n,i,a){this.updates=[],this.kind=n,this.t=d=>Et[d]?.[this.host._language]??i(d),this.itemTitle=a;let{page:r}=this.route;e.className="content-editor",T(f("style","",e),eo);let o=f("header","content-header",e);o.append(K("mdi:"+sc[n])),T(f("h2","",o),"Signature "+Pt[n][this.host._language]);let s=f("div","content-panel",e);if(r==="appearance"||r==="content"){let d=f("div","content-tabs");s.before(d);for(let h of["content","appearance"]){let m=this.host._button(d,this.t(h),()=>this.open({page:h},h));m.dataset.focus=h,m.setAttribute("aria-pressed",String(r===h))}if(r==="appearance")this.appearance(s);else{this.overview(s);let h=["compact","header","panel","thermostat","cover","humidifier"].includes(n)||this.config.pin!=null,m=["header","navigation"].includes(n)||this.config.reactions!=null,p=!["details","navigation","activities"].includes(n);if(p||h||m){let y=f("div","content-list",s);if(p){let b=n==="thermostat"?"headerActions":"actions";this.link(y,this.t(b),{page:b})}h&&this.link(y,this.t("pin"),{page:"pin"}),m&&this.link(y,this.t("reactions"),{page:"reactions"})}}return}let l=this.route.from??"content",c=this.host._button(s,l==="appearance"?this.t("backAppearance"):this.t("back"),()=>this.open({page:l},this.routeKey()));c.className="content-back",c.prepend(K("mdi:arrow-left")),(r==="row"||r==="mode")&&this.bind(f("span","content-path",s),()=>r==="row"?this.sectionName(this.route.section):this.t("modes")),this.bind(f("h3","content-title",s),()=>this.pageTitle()),this.pageForm(s,r)}appearance(e){let n=this.kind==="details"?["name","show_name","icon","color","precision","alert_badge"]:["name","icon","color","icon_color","alert_badge"];this.rootForm(e,n,{precision:this.t("defaultPrecision")})}overview(e){this.kind==="details"?this.detailsList(e):this.thermostatList(e)}pageForm(e,n){switch(n){case"section":this.sectionForm(e);break;case"row":this.rowForm(e);break;case"mode":this.modeForm(e);break;case"modes":this.rootForm(e,["mode_entity","mode_state"]);break;case"setpoint":this.rootForm(e,["entity",cc,"climate_controls"],{entity:"Thermostat"});break;case"actions":case"headerActions":this.rootForm(e,["tap_action","hold_action","double_tap_action",...["panel","gauge"].includes(this.kind)?["value_tap_action"]:[]]);break;case"mode_badge":{this.rootForm(e,["automation_entity"]);let i=()=>this.config.mode_badge??{};this.host._form(e,["state","tap_action"],i,a=>{let r={...this.config,mode_badge:a};Object.keys(a).length||delete r.mode_badge,this.host._emit(r)});break}case"pin":case"reactions":this.host._component(e,"signature-"+n+"-editor",n);break}}rootForm(e,n,i){this.host._form(e,n,()=>this.config,a=>this.host._emit(a),i)}routeKey({page:e,section:n,index:i}=this.route){return[e,n,i].filter(a=>a!=null).join("-")}sectionName(e){return this.itemTitle(this.sections[e],this.t("section")+" "+(e+1))}pageTitle(){let{page:e,section:n,index:i}=this.route;return e==="section"?this.sectionName(n):e==="row"?this.itemTitle(this.draft??this.sections[n].items[i]??{},this.t("newReadingRow")):e==="mode"?this.itemTitle(this.draft??this.modes[i]??{},this.t("newMode")):this.t(e)}link(e,n,i,a){let r=f("button","content-link",e);r.dataset.focus=this.routeKey(i),r.onclick=()=>this.open(i);let o=f("span","content-label",r);typeof n=="function"?this.bind(o,n):T(o,n),a&&this.bind(f("small","",r),a),r.append(K("mdi:chevron-right"))}group(e,n,i){let a=f("section","content-group",e),r=f("div","content-group-heading",a);if(this.bind(f("h3","",r),n),!i)return f("div","content-list",a);let o=f("button","content-edit-group",r);return o.dataset.focus=this.routeKey(i),o.append(K("mdi:tune-variant")),this.updates.push(()=>{let s=(this.host._language?"Edit ":"Modifier ")+n();o.title=s,o.setAttribute("aria-label",s)}),o.onclick=()=>this.open(i),f("div","content-list",a)}add(e,n,i,a){let r=this.host._button(e,this.t(n),i);r.prepend(K("mdi:plus")),r.className="content-add",r.dataset.focus=a}detailsList(e){this.sections.forEach((n,i)=>{let a=this.group(e,()=>this.sectionName(i),{page:"section",section:i});n.items.forEach((r,o)=>{this.link(a,()=>this.itemTitle(r,this.t("row")+" "+(o+1)),{page:"row",section:i,index:o},()=>{let s=this.host._hass.states?.[r.entity],l=r.unit??(!r.attribute&&s?.attributes.unit_of_measurement),c=r.precision??(l?this.config.precision??1:void 0);return[l,c==null?"":c+(this.host._language?" dp":" déc."),!l&&c==null?r.entity?r.attribute||this.t("state"):this.actionSummary(r.tap_action):""].filter(Boolean).join(" · ")})}),this.add(a,"addReadingRow",()=>this.open({page:"row",section:i,index:n.items.length}),"add-row-"+i)}),this.add(e,"addReadingSection",()=>this.open({page:"section",section:this.sections.length},void 0,{...this.config,sections:[...this.sections,{items:[]}]}),"add-section")}actionSummary(e){let n=typeof e=="string"?e:e?.action;return!n||n==="none"?"":Et[n]?this.t(n):this.t("actions")}thermostatList(e){let n=f("div","content-list",e);this.link(n,this.t("setpoint"),{page:"setpoint"},()=>this.t(this.config.variant==="dial"?"dial":"ruler")),this.link(n,this.t("mode_badge"),{page:"mode_badge"},()=>this.actionSummary(this.config.mode_badge?.tap_action)||this.itemTitle({entity:this.config.automation_entity},this.config.mode_badge?.state?this.t("computed"):""));let i=this.group(e,()=>this.t("modes"),{page:"modes"});this.modes.forEach((a,r)=>this.link(i,()=>this.itemTitle(a,this.t("mode")+" "+(r+1)),{page:"mode",index:r},()=>a.state)),this.add(i,"addMode",()=>this.open({page:"mode",index:this.modes.length}),"add-mode")}withSection(e){return{...this.config,sections:Ri(this.sections,this.route.section,e)}}sectionForm(e){let{section:n}=this.route,i=()=>this.sections[n],a=o=>{o.name||delete o.collapsible,this.host._emit(this.withSection(o))};this.host._form(e,["name",lc,"icon","color"],i,a,{name:this.t("sectionName")});let r=f("div","",e);this.host._form(r,["collapsible"],i,a),this.updates.push(()=>{r.hidden=!i().name}),this.controls(e,()=>this.sections,n,o=>({...this.config,sections:o}),"add-section")}rowForm(e){let{section:n,index:i}=this.route,a=()=>this.sections[n],r=()=>this.draft??a().items[i]??{},o=d=>this.withSection({...a(),items:d}),s=d=>{if(!ti(d)){this.draft=d,this.host._render();return}this.draft=void 0,this.host._emit(o(Ri(a().items,i,d)))};this.host._form(e,["entity","name"],r,s);let l=f("div","",e);T(f("h4","",l),this.t("format")),this.host._form(l,["attribute","state","color"],r,s);let c=f("div","",l);this.host._form(c,["unit","precision","fixed_precision"],r,s),this.updates.push(()=>{let d=r();l.hidden=!d.entity&&!d.tap_action&&d.state==null&&!d.color&&!d.attribute,c.hidden=d.entity?.startsWith("binary_sensor.")&&!d.attribute&&d.unit==null&&d.precision==null&&!d.fixed_precision}),this.host._form(e,["tap_action"],r,s),this.controls(e,()=>a().items,i,o,"add-row-"+n)}modeForm(e){let{index:n}=this.route,i=()=>this.draft??this.modes[n]??{},a=r=>({...this.config,mode_buttons:r});this.host._form(e,["name","state","tap_action"],i,r=>{if(n===this.modes.length&&!(r.name&&r.state!=null&&r.tap_action)){this.draft=r,this.host._render();return}this.draft=void 0,this.host._emit(a(Ri(this.modes,n,r)))},{state:this.t("mode_value")}),this.controls(e,()=>this.modes,n,a,"add-mode")}controls(e,n,i,a,r,o=()=>n().map((s,l)=>l)){let s=f("div","content-tools",e),l=p=>{let y=[...n()],b={...this.route};if(p){let g=o(),v=g[g.indexOf(i)+p];[y[i],y[v]]=[y[v],y[i]],b.page==="section"?b.section=v:b.index=v}else y.splice(i,1);this.open({page:"content"},p?this.routeKey(b):r,a(y))},c=this.host._button(s,this.t("up"),()=>l(-1),{disabled:i===0}),d=this.host._button(s,this.t("down"),()=>l(1)),h=this.host._button(s,this.t("remove"),()=>l(0)),m=this.host._button(s,this.t("cancelReading"),()=>this.open({page:"content"},r));this.updates.push(()=>{let p=n().length;c.hidden=d.hidden=h.hidden=i===p;let y=o();c.disabled=i===y[0],d.disabled=i===y.at(-1),m.hidden=i!==p})}};var no={path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],mode:["Mode éclairage","Light mode"],palette:["Palette","Palette"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],scenes:["Scènes","Scenes"],addScene:["Ajouter une scène","Add a scene"],newScene:["Nouvelle scène","New scene"],brightness_style:["Style du curseur","Slider style"],show_power_switch:["Afficher l’interrupteur marche/arrêt","Show power switch"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},to=(t,e,n)=>[t,e,n],$t=(...t)=>t.map(e=>Array.isArray(e)?to(...e):to(e,e,e)),io={media_layout:$t(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),brightness_style:$t(["solid","Barre pleine","Filled bar"],["graduated","Réglette graduée","Graduated ruler"]),mode:$t(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["scene_grid","Grille de scènes à pastilles","Scene swatch grid"],["animation","Animation","Animation"])};function qi(t,e){switch(t){case"room":return["room_control_columns"];case"panel":return e.entity?.startsWith("media_player.")?e.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",$t(["classic","Classique","Classic"],["strip","Bandeau","Strip"],["room_header","En-tête de pièce","Room header"])],"information"];case"header":return[["variant",$t(["page","Page","Page"],["section","Section","Section"])]];case"hue":return["mode",...{light:["light_reading"],brightness:["brightness_style","show_power_switch"],scene:["palette","selection_entity","selection_light"],scene_grid:["selection_entity","selection_light"]}[e.mode??"light"]??[]];default:return[]}}var ao=(t,e)=>t===e||JSON.stringify(t)===JSON.stringify(e),Di=t=>!!(t&&typeof t=="object"&&!Array.isArray(t)),Ln=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t),dc=(t,e)=>Object.hasOwn(t??{},e),Bi=t=>t==null||t==="",Wi={text:{}},$i={entity:{}},Ht={boolean:{}},Oi={ui_action:{}},pt=(t,e,n=1)=>({number:{mode:"box",...t==null?{}:{min:t},...e==null?{}:{max:e},step:n}}),Mn=(t,e=!1)=>({choices:t,multiple:e}),ce=(t,e,n,i=Wi,a={})=>({name:t,fr:e,en:n,selector:i,...a});function Mt(t,e,n,i,a){return{id:t,fr:e,en:n,scope:i,fields:a}}var Vt=[],uc=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],ro=[ce("enabled","Afficher cet emplacement","Show this slot",Ht,{kind:"slot_enabled"}),ce("primary_entity","Entité principale","Primary entity",$i,{key:"primary",kind:"entity_src"}),ce("secondary_entity","Entité secondaire","Secondary entity",$i,{key:"secondary",kind:"entity_src"})],oo=[ce("name","Nom","Name"),ce("icon","Icône","Icon",{icon:{}}),ce("color","Couleur","Color"),ce("primary_unit","Unité principale","Primary unit"),ce("primary_precision","Décimales de la valeur principale","Primary decimals",pt(0,6))],so=[ce("primary_text","Valeur principale en texte ou modèle","Primary text or template",Wi,{key:"primary",kind:"text_src"}),ce("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",Wi,{key:"secondary",kind:"text_src"}),ce("invert_flow","Inverser le sens du flux","Reverse flow direction",Ht,{fallback:!1}),ce("animate","Animer les reflets","Animate reflections",Ht,{fallback:!0}),ce("deadband","Seuil minimal d’animation","Animation deadband",pt(0,null,"any")),ce("tap_action","Appui sur le bloc","Slot tap action",Oi),ce("primary_tap_action","Appui sur la valeur principale","Primary tap action",Oi),ce("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",Oi)];function Nn(t){switch(t){case"flow":return[Mt("appearance","","",Vt,[ce("height","Hauteur à trois rangées (px)","Three-row height (px)",pt(280,600))]),...uc.map(([e,n],i)=>Mt("slot"+(i+1),i+1+" · "+e,i+1+" · "+n,["slots",String(i+1)],[...ro,...oo,...so]))];case"weather":return[Mt("main","","",Vt,[ce("presentation","Présentation météo","Forecast display",Mn([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),ce("forecast_type","Période","Forecast type",Mn([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),ce("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:e=>(e.presentation??"strip")==="strip"})]),Mt("appearance","","",Vt,[ce("count","Nombre de prévisions","Number of forecasts",pt(1,12)),ce("precision","Décimales des prévisions","Forecast decimals",pt(0,1)),ce("strip_height","Hauteur du bandeau (px)","Strip height (px)",pt(40,140),{when:e=>(e.presentation??"strip")==="strip"}),ce("show_current","Conditions actuelles","Current conditions",Mn([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:e=>(e.presentation??"strip")!=="strip"}),ce("show_details","Afficher le détail sélectionné","Show selected forecast detail",Ht,{fallback:!0,when:e=>(e.presentation??"strip")!=="strip"})])];case"wind_rose":return[Mt("main","","",Vt,[ce("speed_entity","Entité de vitesse du vent","Wind speed entity",$i),ce("hours","Période initiale","Initial period",Mn([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24})]),Mt("appearance","","",Vt,[ce("show_period_buttons","Afficher les boutons de période","Show period buttons",Ht,{fallback:!0}),ce("max_size","Diamètre maximal (px)","Maximum diameter (px)",pt(120,720))])];default:return[]}}function lo(t,e){return e.reduce((n,i)=>n?.[i],t)}function co(t,e){return lo(t,e)??{}}function uo(t,e,n){if(!e.length)return n;let[i,...a]=e,r=uo(t?.[i],a,n),o=Array.isArray(t)||typeof i=="number"?[...Array.isArray(t)?t:[]]:{...t};return r===void 0&&!Array.isArray(o)?delete o[i]:o[i]=r,o}function pc(t,e,n){let i=t[e.key??e.name];switch(e.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return Ln(i)?i:void 0;case"text_src":return Ln(i)?void 0:i;case"numeric_choice":return String(i??e.fallback);default:return i??e.auto??e.fallback}}function po(t,e){let n={},i=co(t,e.scope);for(let a of e.fields){if(a.when&&!a.when(t))continue;let r=pc(i,a,lo(t,e.scope)!=null);r!==void 0&&(n[a.name]=r)}return n}function mc(t,e,n){let i=po(t,e),a={...co(t,e.scope)},r=!1;for(let s of e.fields){if(s.when&&!s.when(t))continue;let l=s.key??s.name,c=n[s.name];if(ao(i[s.name],c)||!dc(n,s.name)&&(s.fallback!==void 0||s.auto||["tri","slot_enabled"].includes(s.kind)))continue;let d=c;s.kind==="tri"?d=c==="yes"?!0:c==="no"?!1:void 0:s.kind==="numeric_choice"?d=Bi(c)?void 0:Number(c):s.auto&&c===s.auto&&(d=void 0),s.kind==="entity_src"&&!Ln(d)&&(d=void 0),!(s.kind==="text_src"&&Bi(d)&&Ln(a[l]))&&(Bi(d)?delete a[l]:a[l]=d,r=!0)}if(!r)return t;Di(a)&&!Object.keys(a).length&&(a=void 0);let o=uo(t,e.scope,a);return e.scope.length&&Di(o[e.scope[0]])&&!Object.keys(o[e.scope[0]]).length&&delete o[e.scope[0]],ao(t,o)?t:o}function hc(t,e){let n=t.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,a,r])=>({value:i,label:e==="fr"?a:r}))}}),{name:t.name,label:t[e],selector:n}}var Vi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(e){this._value=e,this.render()}get value(){return this._value}set hass(e){this._hass=e,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let e=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=Ee(this._value);if(this.layout!==n||this.language!==e){this.layout=n,this.language=e,this.groups=[];let i=document.createElement("style");i.textContent=rt,this.shadowRoot.replaceChildren(i);let a=this.getAttribute("section")??"main",r=Nn(n).find(o=>o.id===a);if(r&&n==="flow"&&a!=="appearance"){let o=document.createElement("section");this.shadowRoot.append(o),this.groups.push({sec:{...r,fields:ro},parent:o});for(let[s,l]of[[["Apparence","Appearance"],oo],[["Flux et actions","Flow and actions"],so]]){let c=document.createElement("details"),d=document.createElement("summary");d.textContent=s[e==="fr"?0:1],c.append(d),this.shadowRoot.append(c),this.groups.push({sec:{...r,fields:l},parent:c})}}else r&&this.groups.push({sec:r,parent:this.shadowRoot})}for(let i of this.groups)this.refreshSection(i)}refreshSection(e){let{sec:n,parent:i}=e;if(!e.form){let l=document.createElement("ha-form");l.computeLabel=c=>c.label,l.addEventListener("value-changed",c=>{if(c.target!==l||(c.stopPropagation(),!Di(c.detail?.value)))return;let d=mc(this._value,n,c.detail.value);d!==this._value&&(this._value=d,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:d},bubbles:!0,composed:!0})))}),i.append(l),e.form=l}let a=e.form,r=n.fields.filter(l=>!l.when||l.when(this._value)),o=r.map(l=>l.name).join("|");o!==e.schemaKey&&(a.schema=r.map(l=>hc(l,this.language)),e.schemaKey=o);let s=po(this._value,n);a.hass=this._hass,it(a,s)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",Vi);var mo=["weather","wind_rose","flow"],fc=["compact","square","header","room","panel","navigation","activities"],gc={gaugeSource:["Mesure et échelle","Reading and scale"],valueFormat:["Valeurs et libellés","Values and labels"],colors:["Couleurs et icône","Colors and icon"],buttonLayout:["Disposition des commandes","Control layout"],reading:["Mesure","Reading"],slots:["Emplacements","Slots"],emptySlot:["Inactif","Inactive"],printerProgress:["Suivi de l’impression","Print progress"],printerReadings:["Températures et couche","Temperatures and layer"],printerAms:["Filaments AMS","AMS filaments"]},ho={cover:["Volet","Cover"],humidifier:["Humidificateur","Humidifier"],weather:["Entité météo","Weather entity"],wind_rose:["Entité de direction du vent","Wind direction entity"],printer:["État de l’impression","Print status"]},Hi={range:["entity","min","max","step","unit","label","end_value","color"],fill:["enabled","reference_entity","max"],icon_actions:["label","tap_action","hold_action","double_tap_action"]},fo=new Set(["show_icon","icon_color","icon_opacity","dim_unavailable_icon","color","icon_rgb","color_background","border_color","metric_icon"]),Tn=t=>typeof t=="string"?{entity:t}:t??{},Pn=class extends En{build(e,n,i,a){super.build(e,n,r=>gc[r]?.[this.host._language]??i(r),a)}get sceneGrid(){return this.kind==="hue"&&this.config.mode==="scene_grid"}get listKey(){return this.sceneGrid||["navigation","activities"].includes(this.kind)?"items":"sub_buttons"}get items(){return this.config[this.listKey]??[]}indices(){return this.items.map((e,n)=>n).filter(e=>this.kind!=="room"||!Je(this.items[e]))}get item(){return this.draft??Tn(this.items[this.route.index])}itemLabels(){return this.sceneGrid?["scenes","addScene","newScene"]:this.kind==="activities"?["items","addItem","newItem"]:this.kind==="navigation"?["links","addLink","newLink"]:["sub_buttons","addSub","newSub"]}structure(e){let n=this.structureParts(e);if(["thermostat","details"].includes(e))return JSON.stringify(n);let i=this.config,{page:a,index:r}=this.route,o=a==="content",s=e==="room"&&(o||a==="measurements")?(i.sub_buttons??[]).map(Je):null,l=a==="item"?this.draft??Tn((i.items??i.sub_buttons)?.[r]):{};return JSON.stringify([...n,o&&(i.items??i.sub_buttons)?.length,o&&e==="gauge"&&i.information?.length,s,i.mode,i.media_layout,i.entity?.startsWith("media_player."),e==="header"&&!!i.entity,i.variant==="strip",!!(i.image||i.illustration),/\{[{%#]/.test(i.icon),/\{[{%#]/.test(l.icon),a==="item"&&e==="navigation"&&!!l.tap_action&&l.tap_action.action!=="navigate"])}overview(e){let n=this.kind,i=this.config;if(["details","thermostat"].includes(n)){super.overview(e);return}if(n==="printer"){this.rootForm(e,["entity","job_entity","camera_entity"],{entity:ho.printer[this.host._language]});let r=[["printerProgress",["stage_entity","progress_entity","remaining_time_entity","end_time_entity","elapsed_time_entity","start_time_entity","filament_weight_entity"]],["printerReadings",["nozzle_entity","nozzle_target_entity","bed_entity","bed_target_entity","chamber_entity","chamber_target_entity","layer_entity","total_layers_entity"]],["printerAms",["ams_humidity_entity","ams_tray_entities"]]];for(let[o,s]of r)this.rootForm(this.host._details(e,this.t(o),o),s);this.detailsList(e);return}let a=[];if(!this.sceneGrid&&!["activities","navigation","flow","gauge"].includes(n)&&(n!=="header"||i.entity)&&a.push("entity"),n==="header"&&a.push("name"),n==="cover"&&a.push(["variant",[["ruler","Réglette","Ruler"],["illustrated","Volet illustré","Illustrated cover"]]]),n==="humidifier"&&a.push("light_entity"),n==="compact"&&a.push("compact_mode","controls"),n==="square"&&a.push("square_mode"),n!=="room"&&a.push(...qi(n,i)),a.length&&this.rootForm(e,a,{entity:ho[n]?.[this.host._language]}),(n==="weather"||n==="wind_rose")&&this.dataForm(e,"main"),n==="flow"){let r=this.group(e,()=>this.t("slots"));for(let o of Nn(n).filter(s=>s.scope.length)){let s=o[this.host._language?"en":"fr"],l=()=>this.config.slots?.[o.scope[1]];this.link(r,()=>this.itemTitle({name:l()?.name},s),{page:"slot",index:Number(o.scope[1])},()=>!l()||l().enabled===!1?this.t("emptySlot"):l().name?s:l().primary)}}if(n==="gauge"){let r=f("div","content-list",e);this.link(r,this.t("gaugeSource"),{page:"gaugeSource"},()=>i.entity),this.link(r,this.t("badge"),{page:"badge"},()=>i.badge?.entity);let o=this.group(e,()=>this.t("gaugeReadings")),s=i.information??[];s.forEach((l,c)=>this.link(o,()=>this.itemTitle(l,this.t("reading")+" "+(c+1)),{page:"reading",index:c})),s.length<3&&this.add(o,"addReading",()=>this.open({page:"reading",index:s.length}),"add-reading"),this.detailsList(e)}if(n==="room"||n==="cover"||n==="compact"){let r=f("div","content-list",e),o=n==="room"?["measurements"]:n==="cover"?["mode_badge"]:["buttonLayout",...Object.keys(Hi)];for(let s of o)this.link(r,this.t(s),{page:s})}if(fc.includes(n)||this.sceneGrid||n==="hue"&&i.mode==="animation"){let[r,o,s]=this.itemLabels(),l=this.group(e,()=>this.t(r));for(let c of this.indices()){let d=()=>Tn(this.items[c]);this.link(l,()=>this.itemTitle(d(),this.t(s)),{page:"item",index:c},()=>this.kind==="navigation"&&d().tap_action?.action==="navigate"?d().tap_action.navigation_path:this.actionSummary(d().tap_action))}this.add(l,o,()=>this.open({page:"item",index:this.items.length}),"add-item")}}appearance(e){let n=this.kind,i=this.config;if(["details","thermostat"].includes(n)){super.appearance(e);return}if(n==="printer"){this.rootForm(e,["name","icon"]);return}let a=Qr(n,i),r=[];n!=="header"&&r.push("name"),!mo.includes(n)&&!["activities","navigation"].includes(n)&&!this.sceneGrid&&!(n==="hue"&&i.mode==="scene")&&r.push("icon"),["cover","gauge"].includes(n)&&r.push("subtitle"),n==="activities"&&r.push("hide_empty"),n==="room"&&r.push(...qi(n,i)),n==="square"&&r.push("auto_height"),n==="compact"&&r.push("value_style"),n==="gauge"&&r.push("show_name","color","sections_position"),r.push("alert_badge");let o=a.filter(s=>s!=="color_thresholds");if(o.length<=8)this.rootForm(e,[...r,...o]);else{this.rootForm(e,r);for(let[s,l]of[["colors",o.filter(c=>fo.has(c))],["valueFormat",o.filter(c=>!fo.has(c))]])l.length&&this.rootForm(this.host._details(e,this.t(s),s),l)}if(a.includes("color_thresholds")){let s=f("div","content-list",e);this.link(s,this.t("color_thresholds"),{page:"color_thresholds",from:"appearance"})}mo.includes(n)&&this.dataForm(e,"appearance")}dataForm(e,n){this.host._component(e,"signature-data-editor").setAttribute("section",n)}pageTitle(){let{page:e,index:n}=this.route;if(e==="item")return this.itemTitle(this.item,this.t(this.itemLabels()[2]));if(e==="reading")return this.itemTitle(this.draft??this.config.information?.[n]??{},this.t("newReading"));if(e==="slot"){let i=Nn("flow").find(a=>a.id==="slot"+n);return this.itemTitle({name:this.config.slots?.[n]?.name},i[this.host._language?"en":"fr"])}return super.pageTitle()}pageForm(e,n){let i=()=>this.config,a=r=>this.host._emit(r);if(Object.hasOwn(Hi,n)){this.host._nested(e,n,i,a,Hi[n]);return}if(n==="actions"&&this.kind==="printer"){this.rootForm(e,["pause_action","resume_action","stop_action","light_entity"]);return}switch(n){case"slot":this.dataForm(e,"slot"+this.route.index);break;case"measurements":this.measurementsForm(e);break;case"item":this.itemForm(e);break;case"reading":this.readingForm(e);break;case"gaugeSource":this.rootForm(e,["entity","attribute","unit","precision","label"]),this.host._gaugeBounds(e,i,a);break;case"badge":this.host._nested(e,"badge",i,a,["entity","name","color","tap_action"]);break;case"buttonLayout":this.rootForm(e,["commands_only","presence_indicators","control_layout","sub_button_layout","sub_button_columns","sub_buttons_position","flat_button_padding"]);break;case"color_thresholds":this.host._thresholds(e,i,a);break;default:super.pageForm(e,n)}}measurementsForm(e){for(let n of["temperature_entity","humidity_entity"]){let i=f("section","content-group",e);this.rootForm(i,[n]),this.items.forEach((a,r)=>{if(Je(a)!==n)return;let o=()=>Tn(this.items[r]);this.items.filter(s=>Je(s)===n).length>1&&T(f("h4","",i),this.itemTitle(a,this.t(n)+" "+(r+1))),this.host._form(i,["show_state","icon","tap_action","hold_action","double_tap_action"],o,s=>{let l=[...this.items];l[r]=s,this.host._emit({...this.config,sub_buttons:l})})})}}itemForm(e){let{index:n}=this.route,i=r=>({...this.config,[this.listKey]:r}),a=r=>{if(this.kind==="activities"&&!r.entity||this.sceneGrid&&!/^scene\.[a-z0-9_]+$/.test(r.entity)){this.draft=r,this.host._render();return}this.draft=void 0;let o=[...this.items];o[n]=r,this.host._emit(i(o))};this.sceneGrid?this.host._form(e,["entity","name","palette","tap_action","hold_action","double_tap_action"],()=>this.item,a):this.host._itemFields(e,this.kind,()=>this.item,a),this.controls(e,()=>this.items,n,i,"add-item",()=>this.indices())}readingForm(e){let{index:n}=this.route,i=()=>this.config.information??[],a=()=>this.draft??i()[n]??{},r=o=>({...this.config,information:o});this.host._form(e,["entity","name","attribute","unit","precision","fixed_precision","tap_action"],a,o=>{if(!/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(o.entity??"")){this.draft=o,this.host._render();return}this.draft=void 0;let s=[...i()];s[n]=o,this.host._emit(r(s))}),this.controls(e,i,n,r,"add-reading")}};function Lt(t){if(typeof t!="string"||!/^[0-9]*$/.test(t))throw new Error("Invalid numeric PIN");let e=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(t,o=>o.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(a/2**(8*o))&255);let r=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let g=0;g<16;g++){let v=o+g*4;s[g]=i[v]<<24|i[v+1]<<16|i[v+2]<<8|i[v+3]}for(let g=16;g<64;g++){let v=s[g-15],_=s[g-2],S=r(v,7)^r(v,18)^v>>>3,E=r(_,17)^r(_,19)^_>>>10;s[g]=s[g-16]+S+s[g-7]+E>>>0}let[l,c,d,h,m,p,y,b]=n;for(let g=0;g<64;g++){let v=r(m,6)^r(m,11)^r(m,25),_=m&p^~m&y,S=b+v+_+e[g]+s[g]>>>0,E=r(l,2)^r(l,13)^r(l,22),A=l&c^l&d^c&d,z=E+A>>>0;b=y,y=p,p=m,m=h+S>>>0,h=d,d=c,c=l,l=S+z>>>0}[l,c,d,h,m,p,y,b].forEach((g,v)=>{n[v]=n[v]+g>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var bc={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function yc(t,e){let n={...t&&typeof t=="object"?t:{},...e};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=Lt(String(n.code))),delete n.code,delete n.new_code,n}function go(t,e){let n=new Map(t.map(i=>[i.value,i]));for(let i of e)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var bo=t=>Array.isArray(t)?t.map(String):[],Ki=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(e){this._input&&this._value?.code_hash!==e?.code_hash&&(this._input.value=""),this._value=e,this._render()}set cardConfig(e){this._cardConfig=e,this._render()}set hass(e){this._hass=e,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let e=document.createElement("ha-form");e.computeLabel=c=>c.label,e.addEventListener("value-changed",c=>{if(c.stopPropagation(),c.target!==e)return;let d={},h=Ct(e);for(let m of e.schema){let p=m.name,y=c.detail.value[p]??(m.selector.select?.multiple?[]:h[p]);JSON.stringify(y)!==JSON.stringify(h[p])&&(d[p]=y)}Object.keys(d).length&&this._emit(d)}),this._form=e;let n=document.createElement("label"),i=document.createElement("span"),a=document.createElement("input");a.type="password",a.autocomplete="new-password",a.inputMode="numeric",a.addEventListener("input",()=>this._updateCode()),n.append(i,a);let r=document.createElement("button");r.type="button",r.addEventListener("click",()=>{if(!/^[0-9]+$/.test(a.value))return;let c=Lt(a.value);a.value="",this._emit({code_hash:c})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,r,o);let l=document.createElement("style");l.textContent=rt+`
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
    `,this.shadowRoot.append(l,e,s),Object.assign(this,{_controls:s,_input:a,_inputLabel:i,_save:r,_status:o})}_emit(e){this._value=yc(this._value,e),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let e=this._hass,n=e.user?.id;if(this._connection===e.connection&&this._user===n&&this._admin===e.user?.is_admin||(this._connection=e.connection,this._user=n,this._admin=e.user?.is_admin,this._users=[],!this._admin||!e.callWS))return;let i=e.connection;e.callWS({type:"config/auth/list"}).then(a=>{this._connection!==i||this._user!==n||!this._admin||(this._users=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{})}_updateCode(){let e=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=e?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:e?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let e=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",a=this._words=bc[i],r=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:a.enabled,selector:{boolean:{}}}],s={enabled:r};if(r){this._loadUsers();let c=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:a.scope,selector:{select:{options:[{value:"card",label:a.card},{value:"sub_buttons",label:a.buttons}]}}}),s.scope=c,c==="sub_buttons"){let m=this._cardConfig||{},p=m.type==="custom:signature-thermostat"?m.mode_buttons:m.sub_buttons??m.items,b=(Array.isArray(p)?p:[...p?.main||[],...p?.bottom||[]]).flatMap(g=>g?.buttons??g?.group??[g]).map((g,v)=>{let _=typeof g=="string"?g:g?.entity,S=g?.name||this._hass.states?.[_]?.attributes?.friendly_name||_||a.button;return{value:String(v+1),label:v+1+" · "+S}});s.sub_buttons=bo(n.sub_buttons),o.push({name:"sub_buttons",label:a.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:go(b,s.sub_buttons)}}})}let d=this._hass.user,h=this._users?.length?this._users:d?.id?[{value:d.id,label:d.name||d.id}]:[];s.users=bo(n.users),o.push({name:"users",label:a.users,selector:{select:{multiple:!0,custom_value:!0,options:go(h,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,e.schema=o),it(e,s),e.hass=this._hass,this._controls.hidden=!r,r||(this._input.value=""),this._inputLabel.textContent=a.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",Ki);var xc={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},Gi=(t,e)=>JSON.stringify(t)===JSON.stringify(e);function Te(t,e,n){return{name:t,label:e,selector:n}}var yo=t=>({select:{options:t}}),xo={ui_action:{default_action:"none"}},Ui=t=>({number:{min:t,max:86400,mode:"box",unit_of_measurement:"s"}});function ko(t,e,n){let i=new Map(e.map(a=>[a.value,a]));for(let a of Array.isArray(n)?n:[])i.has(a)||i.set(a,{value:a,label:a});return Te("users",t.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function vc(t,e,n){let i=[Te("enabled",e.rule_enabled,{boolean:{}}),Te("name",e.name,{text:{}}),ko(e,n,t.users),Te("trigger",e.trigger,yo(["template","event","idle"].map(a=>({value:a,label:e[a]}))))];return t.trigger==="template"&&i.push(Te("template",e.template,{template:{}}),Te("on_change",e.on_change,{boolean:{}}),Te("fire_on_load",e.fire_on_load,{boolean:{}})),t.trigger==="event"&&i.push(Te("event_type",e.event_type,{text:{}}),Te("event_data",e.event_data,{object:{}})),t.trigger==="idle"&&i.push(Te("seconds",e.seconds,Ui(1))),i.push(Te("action",e.action,xo),Te("delay",e.delay,Ui(0)),Te("return_after",e.return_after,Ui(0))),t.trigger==="template"&&i.push(Te("return_on_false",e.return_on_false,{boolean:{}})),(Number(t.return_after)>0||t.return_on_false||t.return_action||t.return_mode==="action")&&(i.push(Te("return_mode",e.return_mode,yo([{value:"previous",label:e.previous},{value:"action",label:e.custom}]))),Ao(t)==="action"&&i.push(Te("return_action",e.return_action,xo))),i}function Ao(t){return t.return_mode==="previous"?"previous":t.return_mode==="action"||t.return_action?"action":"previous"}function vo(t,e,n,i){Gi(t.schema,n)||(t.schema=n);let a={};for(let{name:r}of n)i[r]!==void 0&&(a[r]=i[r]);it(t,a),t.hass=e}function wo(t){let e=document.createElement("ha-form");return e.computeLabel=n=>n.label,e.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==e||!n.detail?.value)return;let i={},a=Ct(e);for(let{name:r}of e.schema){let o=n.detail.value[r];Gi(o,a[r])||(i[r]=o)}Object.keys(i).length&&t(i)}),e}function _o(t,e){let n={...t};for(let[i,a]of Object.entries(e))a===void 0||a===""||a===null?delete n[i]:n[i]=a;return n}var Ji=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(e){this._value=e,this._render()}set hass(e){this._hass=e,this._render()}connectedCallback(){this._render()}_emit(e){Gi(this._value,e)||(this._value=e,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:e},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(e){this._emit({...this._value,rules:e})}_build(){let e=document.createElement("style");e.textContent=rt,this._global=wo(n=>this._emit(_o(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(e,this._global,this._list,this._add)}_createRow(){let e=document.createElement("details"),n=document.createElement("summary"),i={row:e,summary:n};i.form=wo(r=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=_o(o[s],r),this._updateRules(o))});let a=document.createElement("div");a.className="tools";for(let r of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let c=l+(r==="up"?-1:1);r==="remove"?s.splice(l,1):c>=0&&c<s.length&&([s[l],s[c]]=[s[c],s[l]]),this._updateRules(s),r!=="remove"&&(i.row.open=!1,this._rows[c].row.open=!0,this._rows[c].summary.focus())}),a.append(o),i[r]=o}e.append(n,i.form,a),this._list.append(e),this._rows.push(i)}_loadAccounts(){let{user:e,connection:n,callWS:i}=this._hass;this._identity===e?.id&&this._admin===e?.is_admin&&this._connection===n||(Object.assign(this,{_identity:e?.id,_admin:e?.is_admin,_connection:n}),this._accounts=e?.id?[{value:e.id,label:e.name||e.id}]:[],!(!e?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(a=>{this._identity!==e.id||this._connection!==n||!this._admin||(this._accounts=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let e=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=xc[e],i=!!this._value&&this._value.enabled!==!1,a=[Te("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),a.push(ko(n,this._accounts,this._value.users))),vo(this._global,this._hass,a,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let r=this._rules();for(;this._rows.length<r.length;)this._createRow();for(;this._rows.length>r.length;)this._rows.pop().row.remove();r.forEach((o,s)=>{let l=o||{},c=this._rows[s];c.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let d of["up","down","remove"])c[d].textContent=n[d];c.up.disabled=s===0,c.down.disabled=s===r.length-1,vo(c.form,this._hass,vc(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:Ao(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",Ji);var Ze=(t,e)=>t===e||JSON.stringify(t)===JSON.stringify(e),ot=t=>t!==null&&typeof t=="object"&&!Array.isArray(t),Qi=t=>typeof t=="string"&&/\{[{%#]/.test(t);function wc(t,e,n){return typeof t.name=="string"&&t.name.trim()&&!Qi(t.name)?t.name:e.states?.[t.entity]?.attributes.friendly_name||t.entity||n}var Xi=t=>typeof t=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(t),Eo=/^(secondary|value_secondary)_(entity|text)$/,Mo=["off","idle","standby","unknown","unavailable"],_c=[{condition:"state",state_not:Mo}];function Lo(t){return t?.length?Ze(t,_c)?"active":Ze(t,[{condition:"state",state:"on"}])?"on":Ze(t,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function No(t){return t.illustration!==void 0?"illustration":"image"}function In(t,e){let n=e.match(Eo);if(n){let i=t[n[1]];return ot(i)?i[n[2]]:n[2]==="entity"===Xi(i)?i:void 0}switch(e){case"alert_badge":return t.alert_manager!==!1&&t.alert_manager?.show_badge!==!1;case"image_url":{let i=t[No(t)];return ot(i)?i.image:i}case"destination_mode":return t.tap_action&&t.tap_action.action!=="navigate"?"action":"navigate";case"path":return t.tap_action?.action==="navigate"?t.tap_action.navigation_path:void 0;case"temperature_entity":case"humidity_entity":return qr(t,e);case"show_state":return t.show_state??(Je(t)?!0:void 0);case"variant":{let i=Ee(t);return i==="thermostat"?t.variant==="dial"?"dial":"ruler":i==="cover"?t.variant==="illustrated"?"illustrated":"ruler":i==="panel"?["strip","room_header"].includes(t.variant)?t.variant:"classic":t.variant??(i==="header"?"page":"classic")}case"layout":return t.layout??"stacked";case"media_layout":return t.media_layout??"classic";case"mode":return t.mode??"light";case"brightness_style":return t.brightness_style??"solid";case"precision":return t.precision??(["gauge","details"].includes(Ee(t))?1:void 0);case"min":case"max":return t[e]??(Ee(t)==="gauge"?{min:0,max:100}[e]:void 0);case"threshold_background":return t.background!==!1;case"threshold_mode":return t.enabled===!1?"off":t.transition??"smooth";case"header_buttons":case"title_size":return t[e]??"standard";case"control_layout":case"sub_button_layout":return t[e]??"inline";case"subtitle_position":return t[e]??"below";case"art_align":case"light_reading":return t[e]??"default";case"visibility_preset":return Lo(t.visibility);case"square_mode":return t.controls==="measure"?"measure":"default";case"controls":return t.controls===!1?"none":t.controls??"auto";case"type":case"compact_mode":return t[e]??"default";case"value_style":return t[e]??"text";case"value_alignment":return t[e]??"left";case"icon_position":return t[e]??"top_left";case"dim_unavailable_icon":return t.dim_unavailable_icon??t.icon_opacity_unavailable!=null;case"show_spool_color":return t.show_spool_color??!!t.secondary_swatch_attribute;case"control":return t[e]??"auto";default:return t[e]}}function xe(t,e,n){n==null||n===""?delete t[e]:t[e]=n}function kc(t,e,n){if(Ze(In(t,e),n))return t;let i={...t};switch(e){case"alert_badge":{n===!0&&t.alert_manager===!1?delete i.alert_manager:i.alert_manager={...ot(t.alert_manager)?t.alert_manager:{},show_badge:n};break}case"image_url":{let a=No(t);ot(t[a])?(i[a]={...t[a]},xe(i[a],"image",n)):xe(i,a,n);break}case"destination_mode":n==="action"?i.tap_action={action:"more-info"}:delete i.tap_action;break;case"path":n?i.tap_action={...t.tap_action,action:"navigate",navigation_path:n}:delete i.tap_action;break;case"secondary_entity":case"secondary_text":case"value_secondary_entity":case"value_secondary_text":{let[,a,r]=e.match(Eo),o=t[a];if(!ot(o)&&r==="text"&&!Xi(o))xe(i,a,n);else{let s=ot(o)?{...o}:{};Xi(o)?s.entity=o:o!=null&&!ot(o)&&(s.text=o),xe(s,r,n),xe(i,a,Object.keys(s).length?s:void 0)}break}case"temperature_entity":case"humidity_entity":{let a=t.sub_buttons??[],r=a.findIndex(s=>Je(s)===e),o=r<0?{css_class:Ke[e]}:{...a[r]};xe(o,"entity",n),i.sub_buttons=[...a],r>=0?i.sub_buttons[r]=o:n&&i.sub_buttons.push(o);break}case"threshold_mode":xe(i,"enabled",n==="off"?!1:void 0),n!=="off"&&xe(i,"transition",n==="hard"?"hard":void 0);break;case"threshold_background":xe(i,"background",n===!1?!1:void 0);break;case"value_style":delete i.value_background,xe(i,e,n==="text"?void 0:n);break;case"dim_unavailable_icon":delete i.icon_opacity_unavailable,xe(i,e,n||void 0);break;case"show_spool_color":delete i.secondary_swatch_attribute,delete i.secondary_swatch_empty_attribute,xe(i,e,n||void 0);break;case"layout":xe(i,e,n==="stacked"?void 0:n);break;case"title_size":xe(i,e,n==="large"?n:void 0);break;case"value_alignment":xe(i,e,n==="right"?n:void 0);break;case"icon_position":xe(i,e,n==="bottom_right"?n:void 0);break;case"compact_header":xe(i,e,n===!0?!0:void 0);break;case"subtitle_position":xe(i,e,n==="inline"?n:void 0);break;case"controls":xe(i,e,n==="auto"?void 0:n==="none"?!1:n);break;case"square_mode":xe(i,"controls",n==="measure"?"measure":void 0);break;case"visibility_preset":n==="always"?delete i.visibility:n==="active"?i.visibility=[{condition:"state",state_not:[...Mo]}]:(n==="on"||n==="playing")&&(i.visibility=[{condition:"state",state:n}]);break;default:xe(i,e,n)}return i}function So(t){let e=t?.color_thresholds;if(e?.enabled!==!0&&e?.transition!=="smooth")return t;let n={...e};return n.enabled===!0&&delete n.enabled,n.transition==="smooth"&&delete n.transition,{...t,color_thresholds:n}}function Ac(t){let e={...So(t)};for(let i of["sub_buttons","information"]){let a=e[i];if(!Array.isArray(a))continue;let r=a.map(So);r.some((o,s)=>o!==a[s])&&(e[i]=r)}let n=Ee(t);return n==="hue"&&t.mode==="scene"&&delete e.color,(n==="square"&&t.show_icon===!1||n==="room"&&t.room_measures_position==="header")&&[t.illustration,t.image].some(a=>ot(a)||typeof a=="string"&&a.length>0&&!Qi(a))&&(n==="square"?delete e.show_icon:delete e.room_measures_position),e}var mt={...no,formatValue:["Format de la valeur","Value format"],indicators:["Indicateurs et retour visuel","Indicators and feedback"],badge:["Pastille d’état","Status badge"],gaugeReadings:["Mesures sous la jauge","Readings below the gauge"],readingSections:["Sections","Sections"],readingRows:["Lignes","Rows"],sectionName:["Titre de la section (facultatif)","Section title (optional)"],addReading:["Ajouter une mesure","Add a reading"],addReadingRow:["Ajouter une ligne","Add a row"],addReadingSection:["Ajouter une section","Add a section"],newReading:["Nouvelle mesure","New reading"],newReadingRow:["Nouvelle ligne","New row"],readingSection:["Section","Section"],cancelReading:["Annuler l’ajout","Cancel adding"],gaugeBoundsError:["Le minimum doit être inférieur au maximum.","The minimum must be lower than the maximum."],destination_mode:["Comportement du bouton","Button behavior"],presentation:["Présentation","Presentation"],entity:["Entité","Entity"],automation_entity:["Entité du mode automatique","Automatic mode entity"],name:["Nom","Name"],icon:["Icône","Icon"],variant:["Variante","Variant"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],value_secondary_text:["Texte sous la valeur","Text below the value"],value_secondary_entity:["Entité sous la valeur","Entity below the value"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Bouton dans la tuile","Inline button"],activity_visibility:["Visibilité","Visibility"],attribute:["Attribut (facultatif)","Attribute (optional)"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],advanced:["Options avancées","Advanced options"],measurements:["Mesures","Measurements"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"],mode_buttons:["Boutons de mode","Mode buttons"],addMode:["Ajouter un mode","Add mode"],newMode:["Nouveau mode","New mode"],mode_value:["État correspondant à ce mode","State matching this mode"],mode_badge:["Badge Auto / Manuel","Auto / Manual badge"],state:["État","State"]},To={...io,destination_mode:[["navigate","Ouvrir une destination","Open a destination"],["action","Exécuter une action","Perform an action"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["humidity","Consigne d’humidité","Target humidity"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"],["metrics","Mesures","Measurements"]],value_style:[["text","Texte","Text"],["button","Pastille avec fond","Pill with background"],["button_flat","Pastille sans fond","Pill without background"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function jn(t,e,n){let i=Zr[t],a=n??To[t]??i?.options,r;return a?r={select:{mode:"dropdown",options:a.map(([o,s,l])=>({value:o,label:e?l:s}))}}:i?.selector?r=i.selector:t==="text"?r={text:{multiline:!0}}:t==="path"?r={navigation:{}}:t==="entity"||t.endsWith("_entity")?r={entity:{}}:t==="room_control_columns"?r={number:{mode:"box",min:1,max:6,step:1}}:["information","palette"].includes(t)?r={object:{}}:t==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress","show_power_switch"].includes(t)?r={boolean:{}}:t.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:t,label:mt[t]?.[e]??(e?i?.en:i?.fr)??t,selector:r}}var zo=["tap_action","hold_action","double_tap_action"],Sc=new Set(["show_background","hover","enabled"]);function Co(t,e){let n=In(t,e);if(n!==void 0)return n;let i=Ee(t);return e==="show_name"?i?!0:!!t.name:e==="show_icon"?i==="square"?!(t.illustration||t.image):void 0:e==="show_state"&&["compact","square","panel"].includes(i)||Sc.has(e)?!0:void 0}var Fn;function zc(){return customElements.get("ha-form")?Promise.resolve():(Fn||(Fn=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{Fn=void 0})),Fn)}var Yi;function Cc(){return customElements.get("ha-card-conditions-editor")?Promise.resolve():(Yi??=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"conditional",conditions:[],card:{type:"markdown",content:""}})).constructor.getConfigElement(),!customElements.get("ha-card-conditions-editor"))throw new Error("Conditions editor unavailable")})().finally(()=>{Yi=void 0}),Yi)}var Zi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[]}setConfig(e){e=Xt(e,Ee(e)),Ze(this._config,e)||(this._contentEditor&&(this._structure=void 0),this._contentEditor=void 0,this._rangeDraft=this._gaugeBoundsDraft=void 0),this._config=e,this._render()}set hass(e){let n=(e?.language||e?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=e,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{this._contentEditor?.refresh();for(let{form:i}of this._forms)i.hass=e;this._custom?.forEach(({element:i})=>{i.hass=e}),this._conditionEditors?.forEach(({editor:i})=>{i.hass=e})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,zc().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let e=document.createElement("p");e.setAttribute("role","alert"),e.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(e),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(e){return Ze(this._config,e)||(e=Ac(e),Ze(this._config,e))?!1:(this._config=e,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0})),!0)}_details(e,n,i,a){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let o=document.createElement("summary");if(a){let s=document.createElement("ha-icon");s.icon=a,s.setAttribute("aria-hidden","true"),o.append(s)}return o.append(n),r.append(o),e.append(r),r}_form(e,n,i,a,r={}){let o=document.createElement("ha-form");o.hass=this._hass,o.schema=n.map(c=>Array.isArray(c)?jn(c[0],this._language,c[1]):jn(c,this._language));let s=i(),l=Tt[Ee(s)];for(let c of o.schema)c.name==="entity"&&l&&(c.selector={entity:{filter:[{domain:l}]}}),c.selector.icon&&Qi(s[c.name])&&(c.selector={text:{multiline:!0}});o.computeLabel=c=>r[c.name]??c.label,o.addEventListener("value-changed",c=>{if(c.stopPropagation(),!o.isConnected||c.target!==o||!c.detail?.value)return;let d=i(),h=d;for(let{name:m}of o.schema){let p=Co(d,m),y=c.detail.value[m];y===void 0&&(p===void 0||!Object.hasOwn(Ct(o),m))||p==null&&(y===""||y===!1)||Ze(p,y)||(h=kc(h,m,y))}h!==d&&a(h)}),this._forms.push({form:o,read:i}),e.append(o)}_nested(e,n,i,a,r){let o=()=>i()[n]||{},s=l=>{let c={...i()};xe(c,n,Object.keys(l).length?l:void 0),a(c)};if(n==="range"){let l=()=>this._rangeDraft??o();this._form(e,r,l,c=>{let d=!!c.entity;try{Zt({...i(),range:c})}catch{d=!1}d?(this._rangeDraft=void 0,s(c)):(this._rangeDraft=c,this._render())}),this._button(e,mt.remove[this._language],()=>{this._rangeDraft=void 0,s({}),this._render()})}else this._form(e,r,o,s);return{get:o,update:s}}_thresholds(e,n,i){let{get:a,update:r}=this._nested(e,"color_thresholds",n,i,["threshold_mode","entity","threshold_background"]),o=()=>Array.isArray(a().values)?a().values:[],s=l=>{this._structure=void 0,r({...a(),values:l})};for(let l of o().keys()){let c=document.createElement("section");e.append(c),this._form(c,["value","color"],()=>o()[l],d=>r({...a(),values:o().map((h,m)=>m===l?d:h)})),this._button(c,mt.remove[this._language],()=>s(o().filter((d,h)=>h!==l)),{icon:"mdi:delete-outline"})}this._button(e,this._language?"Add threshold":"Ajouter un seuil",()=>{s([...o(),{}])})}_button(e,n,i,{icon:a,disabled:r}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!r,o.title=n,a){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=a,o.append(s)}else o.textContent=n;return o.addEventListener("click",i),e.append(o),o}_visibility(e,n,i,a,r=!1){let o=this._details(e,mt.activity_visibility[this._language],n+"visibility");if(r){let c=document.createElement("div");o.append(c),this._form(c,["visibility_preset"],i,a),this._contentEditor.updates.push(()=>{c.hidden=Lo(i().visibility)==="custom"})}let s=!1,l=async()=>{if(!o.open||s)return;s=!0;try{await Cc()}catch{if(o.isConnected){let d=document.createElement("p");d.textContent=this._language?"The conditions editor is unavailable.":"L’éditeur de conditions est indisponible.",o.append(d)}return}if(!o.isConnected)return;let c=document.createElement("ha-card-conditions-editor");c.addEventListener("value-changed",d=>{if(d.target!==c||!Array.isArray(d.detail?.value))return;d.stopPropagation();let h={...i()},m=h.visibility,p=[...d.detail.value];for(let[y,b]of(Array.isArray(m)?m:[m]).entries())b?.condition==="template"&&p.splice(y,0,b);xe(h,"visibility",p.length?p:void 0),a(h)}),o.append(c),this._conditionEditors.push({editor:c,read:i}),this._refreshConditions()};o.addEventListener("toggle",l),l()}_refreshConditions(){for(let{editor:e,read:n}of this._conditionEditors??[]){e.hass=this._hass;let i=n().visibility??n().conditions,a=(Array.isArray(i)?i:i?[i]:[]).filter(r=>r?.condition!=="template");Ze(e.conditions,a)||(e.conditions=structuredClone(a))}}_itemFields(e,n,i,a){let r=i(),o=n==="navigation",s=n==="activities",l=p=>mt[p][this._language],c="item-",d={compact:[["switch","Interrupteur","Switch"],["mode_badge","Badge de mode","Mode badge"],["select","Liste","Select"]],square:[["switch","Interrupteur","Switch"],["badge","Badge","Badge"]],header:[["metric","Mesure","Reading"],["select","Liste","Select"]],room:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]],panel:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]]},h=o?["name","destination_mode",...In(r,"destination_mode")==="navigate"?["path"]:[],"entity"]:s?["entity","name","control"]:["entity","name",["type",[To.type[0],...d[n]||[]]],"show_state"];this._form(e,h,i,a);let m=this._details(e,l("appearance"),c+"appearance");if((o||s)&&this._form(m,s?["icon","image_url","secondary_text"]:["icon"],i,a),s&&this._visibility(e,c,i,a,!0),!o&&!s){this._form(m,["icon","show_name","show_icon","show_background","color","icon_color","background",...["compact","header"].includes(n)?["opacity"]:[],...n==="compact"?["group_name","image_url","width","subtitle","border_color",...r.type==="select"?["subtitle_position"]:[]]:[],...n==="panel"?["active","disabled"]:[]],i,a),this._form(this._details(e,l("formatValue"),c+"format"),["attribute","precision","fixed_precision","numeric_only"],i,a),n==="header"&&this._form(this._details(e,l("indicators"),c+"indicators"),["badge_start","badge_end","badge_start_color","badge_end_color","feedback_entity","feedback_seconds","feedback_color"],i,a);let p=this._details(e,jn("color_thresholds",this._language).label,c+"thresholds");this._thresholds(p,i,a),this._visibility(e,c,i,a)}this._form(this._details(e,l("actions"),c+"actions"),o&&In(r,"destination_mode")==="navigate"?zo.slice(1):zo,i,a)}_gaugeBounds(e,n,i){let a=document.createElement("div"),r=()=>({...n(),...this._gaugeBoundsDraft});this._form(a,["min","max"],r,o=>{let{min:s=0,max:l=100}=o;if(!Number.isFinite(s)||!Number.isFinite(l)||l<=s||!Number.isFinite(l-s))this._gaugeBoundsDraft={min:o.min,max:o.max},this._render();else{this._gaugeBoundsDraft=void 0;let c={...n()};xe(c,"min",o.min),xe(c,"max",o.max),i(c)}}),this._gaugeBoundsError=document.createElement("p"),this._gaugeBoundsError.setAttribute("role","alert"),this._gaugeBoundsError.className="reading-error",this._gaugeBoundsError.textContent=mt.gaugeBoundsError[this._language],a.append(this._gaugeBoundsError),e.append(a)}_component(e,n,i){let a=document.createElement(n);return a.addEventListener("value-changed",r=>{if(r.target!==a)return;if(r.stopPropagation(),!i){this._emit(r.detail.value);return}let o={...this._config};xe(o,i,r.detail.value),this._emit(o)}),this._custom.push({element:a,option:i}),e.append(a),a}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let e=this._config,n=Ee(e);if(!n)return;this._contentEditor??=new Pn(this);let i=this._contentEditor,a=this._editorBody(i.structure(n));a&&i.build(a,n,r=>mt[r]?.[this._language]??jn(r,this._language).label,(r,o)=>wc(r,this._hass,o)),this._refreshForms(),this._refreshConditions(),this._gaugeBoundsError&&(this._gaugeBoundsError.hidden=!this._gaugeBoundsDraft),i.refresh()}_editorBody(e){if(this._structure===e)return;this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(a=>a.dataset.key)),this._structure=e,this._forms=[],this._custom=[],this._conditionEditors=[],this._gaugeBoundsError=void 0;let n=document.createElement("style");n.textContent=rt;let i=document.createElement("div");return this.shadowRoot.replaceChildren(n,i),i}_refreshForms(){for(let{form:e,read:n}of this._forms){let i={},a=n();for(let{name:r}of e.schema){let o=Co(a,r);o!==void 0&&(i[r]=o)}it(e,i)}this._refreshCustom()}_refreshCustom(){this._custom?.forEach(({element:e,option:n})=>{e.hass=this._hass,n&&(e.cardConfig=this._config),e.value=n?this._config[n]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",Zi);var Po=`
:host {display:block;min-width:0}
*,*::before,*::after {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --surface:${R.background};
  display:block;color:var(--primary-text-color);background:none;border:0;box-shadow:none;
  font-family:${R.fontFamily};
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
${ft}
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
  --radius:${R.radius};--rim:color-mix(in srgb,var(--surface) 90%,#fff);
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
.tile-buttons .item { height:48px;min-width:48px;border-radius:${R.radius} }
.tile-buttons .item:has(>.caption[hidden]):not(.select-item) { width:48px;padding:0 }
.tile-buttons .item:has(>.caption[hidden]):not(.select-item)>.glyph { width:100%;height:100%;border-radius:inherit }
.tile-buttons .item[data-badge-start]::before,.tile-buttons .item[data-badge-end]::after {
  position:absolute;bottom:0;min-width:17px;height:17px;padding:0 3px;border-radius:9px;color:var(--primary-text-color);
  border:1px solid var(--badge-color);background:var(--surface);font-size:10px;font-weight:var(--signature-font-weight-semibold,600);line-height:15px;text-align:center;pointer-events:none
}
.tile-buttons .item[data-badge-start]::before { content:attr(data-badge-start);inset-inline-start:0;--badge-color:var(--badge-start) }
.tile-buttons .item[data-badge-end]::after { content:attr(data-badge-end);inset-inline-end:0;--badge-color:var(--badge-end) }
@container(max-width:600px){
  .page.tile-buttons .group {display:flex;justify-content:flex-start;gap:clamp(2px,2cqw,6px)}
  .page.tile-buttons .group>.item {flex:0 0 auto;min-width:0}
  .page.tile-buttons .item:has(>.caption[hidden]):not(.select-item) {width:clamp(34px,12cqw,44px);height:clamp(34px,12cqw,44px)}
  .page.tile-buttons .group>.select-item {flex:1 0 auto;min-width:68px}
}

`;var Rn=new WeakMap,ea=new WeakMap,jo={action:"none"},Fo={action:"more-info"};function Ec(t,e,n,i){let a=Number(t??e);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):e}function Mc(t){return t.tap_action?.action==="navigate"?t.tap_action.navigation_path:void 0}function Lc(t,e){let n=new URL(e),i=o=>o.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[o,s]of t.entries()){let l=Mc(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return o;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=o)}return r}function na(t){return((Ee(t)==="navigation"?t.items:t.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?Fo:jo)}))}function Nc(t){let e;for(let n=t;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(e=null),n.localName==="hui-view"&&e===void 0&&(e=n),n.localName==="ha-panel-lovelace")return{panel:n,page:e};return{}}function ta(t){let{page:e,card:n}=t;if(!e)return;let i=0,a=t.floating?n.getBoundingClientRect().height:0;if(a){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=e.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,a+o+12-l)}let r=ea.get(e);if(!r&&i){let o=f("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:o,bars:new Map},ea.set(e,r)}if(r){if(i?r.bars.set(t,i):r.bars.delete(t),!r.bars.size){r.spacer.remove(),ea.delete(e);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==e&&e.append(r.spacer)}}function Io(t){if(!t.visible)return;let e=Lc(t.visible,window.location.href);for(let[n,i]of t.visible.entries()){let a=t.rows[i.index].control;n===e?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function Tc(t){let e=()=>Io(t),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,e);let{panel:i,page:a}=Nc(t.root.host);t.page=a;let r=()=>{if(i){let o=i.getBoundingClientRect();t.card.style.setProperty("--panel-left",o.left+"px"),t.card.style.setProperty("--panel-width",o.width+"px")}ta(t)};t.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,e);a&&window.removeEventListener("resize",r),t.floating=!1,ta(t)},i&&(r(),t.observer=new ResizeObserver(r),t.observer.observe(i),a&&(t.observer.observe(t.card),window.addEventListener("resize",r)))}function Pc(t,e,n){let i=f("style");i.textContent=Po;let a=e==="navigation",r=f("ha-card",a?"structure-nav":"structure-header"),o=f(a?"nav":"div",a?"":n,r),s={root:t,card:r,frame:o,rows:[],layout:e,variant:n};if(!a){let l=f(n==="section"?"h2":"h1","heading",o);s.heading=f("button","",l),s.headingArt=f("span","glyph",s.heading),s.headingText=f("span","label",s.heading),s.headingAlert=f("span","status",s.heading)}return s.group=f("div","group",o),a&&(s.empty=f("span","empty",o)),t.replaceChildren(i,r),Rn.set(t,s),a&&Tc(s),s}function jc(t){let e=f("button","item",t.group),n=f("span","glyph",e),i=f("span","caption",e),a=f("span","status",e);return{control:e,art:n,caption:i,badge:a}}function Fc(t,e,n){if(!n){e.selector&&(e.selector.el.replaceWith(e.control),e.selector.chevron.remove(),e.selector=void 0,e.control.classList.remove("select-face"),e.control.removeAttribute("slot"),e.control.removeAttribute("tabindex"));return}if(e.selector)return;let i=document.createComment("");e.control.replaceWith(i),e.selector=Qe(t.root.host,e.control),e.selector.el.className="item select-item selector",e.control.classList.add("select-face"),i.replaceWith(e.selector.el)}function Ro(t,e,n,i){let a=e.states?.[n],r=i.icon??a?.attributes?.icon,o=i.show_icon!==!1&&!!(r||n);t.hidden=!o,o&&((t._icon!==r||t._entity!==n||!t.firstChild)&&(t._icon=r,t._entity=n,t.replaceChildren(r?K(r):Ve(e,n,{}))),t.firstChild?.localName==="ha-state-icon"&&(t.firstChild.hass=e,t.firstChild.stateObj=a))}function qo(t,e,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&ue(e,{alert_manager:n},a);t.hidden=!r,!r&&t.firstChild&&t.replaceChildren(),r&&t.replaceChildren(r)}function Ic(t,e,n,i,a){let{hass:r,root:o,config:s}=t,l=n.entity,c=r.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";Fc(t,e,d),e.item=n,e.control.dataset.pinIndex=String(a+1);let h=e.selector?.el||e.control;h.dataset.classes=n.css_class||"",n.feedback_color?h.style.setProperty("--feedback-color",G(n.feedback_color)):h.style.removeProperty("--feedback-color");for(let g of["start","end"]){let v=n["badge_"+g];v!==void 0&&String(v).trim()?h.setAttribute("data-badge-"+g,String(v).trim()):h.removeAttribute("data-badge-"+g),h.style.setProperty("--badge-"+g,G(n["badge_"+g+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let g=Date.parse(r.states?.[n.feedback_entity]?.state),v=g+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(e.feedbackTimer);let _=Number.isFinite(g)&&g<=Date.now()&&v>0;h.toggleAttribute("data-feedback",_),_&&(e.feedbackTimer=setTimeout(()=>h.removeAttribute("data-feedback"),v))}else h.removeAttribute("data-feedback");e.selector&&(e.selector.el.dataset.pinIndex=e.control.dataset.pinIndex);let m=n.name??c?.attributes?.friendly_name??"",p=n.show_state||n.attribute||d?et(r,l,n):"",y=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?m:"",p].filter(Boolean).join(" · ");T(e.caption,y),e.caption.hidden=!y;let b=[m||(i?n.tap_action?.navigation_path:l)||"",p].filter(Boolean).join(" · ")||n.icon||"—";if(e.control.setAttribute("aria-label",b),e.control.title=b,Ro(e.art,r,l,n),e.control.classList.toggle("metric",t.variant==="section"&&n.type==="metric"),d&&e.selector.update(r,l,b),!i){qe(e.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(e.art.style.color="");let g=n.color_thresholds?e.art.style.color:G(n.background||n.color,"");h.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:g?`color-mix(in srgb, ${g} 16%, var(--surface))`:"",h.style.opacity=n.opacity==null?"":String(Ec(n.opacity,1,0,1))}d||(Q(e.control,r,o.host,l,n),e.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),qo(e.badge,r,jt(s.alert_manager,n.alert_manager),l)}function Rc(t){let{hass:e,config:n,card:i}=t,a=t.layout==="navigation";t.itemsConfig!==n&&(t.items=na(n),t.itemsConfig=n);let r=t.items,o=[];for(r.forEach((s,l)=>{let c=t.rows[l]??(t.rows[l]=jc(t)),d=Re(e,s.visibility,s.entity||n.entity);d&&Ic(t,c,s,a,l),(c.selector?.el||c.control).hidden=!d,d&&o.push({...s,index:l})});t.rows.length>r.length;){let s=t.rows.pop();clearTimeout(s.feedbackTimer),(s.selector?.el||s.control).remove()}if(t.group.hidden=!o.length,t.visible=o,a){t.frame.setAttribute("aria-label",n.name||"Navigation");let s=!!(t.root.host.editMode||t.root.host.preview);i.classList.toggle("inline",s),i.hidden=!o.length&&!s,t.empty.hidden=!!o.length,!o.length&&s&&T(t.empty,(e.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let l=!s&&!i.hidden;t.floating!==l&&(t.floating=l,ta(t)),Io(t)}else{let s=n.entity,l=n.name??e.states?.[s]?.attributes?.friendly_name??s??"";T(t.headingText,String(l)),t.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),t.heading.setAttribute("aria-label",String(l)),Ro(t.headingArt,e,s,n),!n.icon&&n.show_icon!==!0&&t.variant==="page"&&(t.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.dim_unavailable_icon||n.icon_opacity_unavailable!=null)&&qe(t.headingArt,{...n,show_background:!1},e,s);let c=n.tap_action??(s?Fo:jo);t.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,Q(t.heading,e,t.root.host,s,{...n,tap_action:c}),qo(t.headingAlert,e,n.alert_manager,s)}}function Bo(t,e,n,i){let a=i==="header"&&e.variant==="section"?"section":"page",r=Rn.get(t);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==t)&&(qn(t),r=Pc(t,i,a)),r.config=e,r.hass=n,Rc(r)}var Oo=(t,e,n)=>Bo(t,e,n,"header"),Do=(t,e,n)=>Bo(t,e,n,"navigation");function qn(t){let e=Rn.get(t);if(e){Rn.delete(t);for(let n of e.rows)clearTimeout(n.feedbackTimer);e.stopRoutes?.(),e.observer?.disconnect()}}function U(t,e,n){let i=String(n);t.getAttribute(e)!==i&&t.setAttribute(e,i)}function de(t,e){let n=String(e);t.textContent!==n&&(t.textContent=n)}function O(t,e,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",t):document.createElement(t);return e&&U(i,"class",e),i}function Bn(t,e){let n=O("style");n.textContent=e;let i=O("ha-card");return t.replaceChildren(n,i),i}function On(t,e,n){let i=new Set(ge(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let a=[...i],r=ue(e,n,a);r?(t.badge||(t.badge=O("span","signature-weather-badge"),t.host.append(t.badge)),t.badge.replaceChildren(r)):t.badge&&(t.badge.remove(),t.badge=void 0),Ce(t.host,e,n,a)}var Dn=t=>t.locale?.language||t.language||globalThis.navigator?.language||"en";var Wo=`
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --sw-surface: ${R.background};
  --sw-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --sw-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--sw-surface)));
  --sw-sun: var(--weather-icon-sun-color,#e7ad14);
  --sw-cloud: var(--weather-icon-cloud-back-color,#8c959d);
  --sw-rain: var(--weather-icon-rain-color,#269bbd);
  --sw-cool: var(--signature-weather-cool-color,#8bc3d2);
  --sw-warm: var(--signature-weather-warm-color,#e9ac70);
  font-family: ${R.fontFamily};
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: ${R.radius};
  border: ${R.border};
  box-shadow: ${R.shadow};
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
.sw-canvas:is([data-layout="summary"],[data-layout="ribbon"]) .sw-entry[aria-pressed="true"]::after {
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
`;var Wn=new WeakMap,ia=t=>t&&!["unknown","unavailable"].includes(t.state);function qc(t,e,n,i,a,r=a(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=t.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(e==="hourly"?c.date.getTime()>=o:a(c.date)>=r)).sort((c,d)=>c.date-d.date).slice(0,n),l=s.flatMap(c=>[W(c.temperature),W(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function Bc(t){let e=Bn(t,Wo),n=O("div","sw-canvas"),i=O("div","sw-clock"),a=O("time"),r=O("span");i.append(a,r),i.hidden=!0;let o=O("div","sw-current"),s=O("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=O("div"),c=O("div","sw-name"),d=O("div","sw-condition");l.append(c,d);let h=O("button","sw-current-temperature");h.type="button";let m=O("span"),p=O("span","sw-current-unit");h.append(m,p),o.append(s,l,h);let y=O("div","sw-current-metrics"),b=O("div","sw-toolbar"),g=O("div","sw-tabs");U(g,"role","group"),b.appendChild(g);let v=O("div","sw-forecast"),_=O("div","sw-status");U(_,"role","status");let S=O("div","sw-message"),E=O("ha-icon"),A=O("span");U(S,"role","status"),U(E,"aria-hidden","true"),S.append(E,A),S.hidden=!0;let z=O("div","sw-detail");U(z,"aria-live","polite");let C=O("span","sw-detail-title");z.appendChild(C),n.append(i,o,y,b,v,_,S,z),e.appendChild(n);let u={host:e,canvas:n,current:o,currentIcon:s,name:c,condition:d,temperature:h,temperatureValue:m,temperatureUnit:p,metrics:y,toolbar:b,tabs:g,forecast:v,status:_,detail:z,detailTitle:C,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};u.moreInfo=(P,w)=>{P.stopPropagation(),w&&be(u.hass,t.host,w,{action:"more-info"},P.currentTarget)},h.addEventListener("click",P=>u.moreInfo(P,u.temperatureEntity)),u.stopSubscription=()=>{let P=u.subscription;P&&(P.active=!1,P.unsubscribe&&Promise.resolve(P.unsubscribe()).catch(()=>{}),u.subscription=null)},u.dispose=()=>{u.disposed=!0,u.stopSubscription(),u.connection?.removeEventListener?.("ready",u.retryForecast),clearTimeout(u.clockTimer),document.removeEventListener("visibilitychange",u.visibility),e.remove()},u.scheduleClock=()=>{if(clearTimeout(u.clockTimer),u.disposed||document.hidden)return;let P=u.layout==="strip"?6e4:36e5;u.clockTimer=setTimeout(()=>{u.render(!0),u.scheduleClock()},P-Date.now()%P+20)},u.visibility=()=>{document.hidden||u.render(!0),u.scheduleClock()},document.addEventListener("visibilitychange",u.visibility),u.retryForecast=()=>{u.phase!=="error"||u.disposed||(u.subscriptionKey=null,u.subscribe(),u.render())},u.subscribe=()=>{u.phase==="error"&&u.weather!==u.failedWeather&&(u.subscriptionKey=null);let P=[u.connection,u.entity,u.period,!!ia(u.weather),u.types.includes(u.period)];if(u.subscriptionKey&&P.every((M,N)=>M===u.subscriptionKey[N]))return;if(u.stopSubscription(),u.subscriptionKey=P,u.phase=ia(u.weather)?u.types.includes(u.period)?"loading":"unsupported":"unavailable",u.phase==="unavailable"?u.forecasts={}:u.phase==="unsupported"&&delete u.forecasts[u.period],u.phase!=="loading"||!u.connection?.subscribeMessage){u.phase==="loading"&&(u.phase="unavailable");return}let w=u.subscription={active:!0};u.connection.subscribeMessage(M=>{!w.active||u.disposed||(u.forecasts[u.period]=Array.isArray(M.forecast)?M.forecast:[],u.recordInputs=null,u.phase="ready",u.render(!0))},{type:"weather/subscribe_forecast",forecast_type:u.period,entity_id:u.entity}).then(M=>{w.active?w.unsubscribe=M:Promise.resolve(M()).catch(()=>{})}).catch(()=>{!w.active||u.disposed||(u.forecasts[u.period]=[],u.failedWeather=u.weather,u.phase="error",u.render(!0))})},u.readCurrent=P=>{let w=u.weather,M=ia(w)?P==="condition"?w.state:w.attributes?.[P]:null,N={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[P],j=w?.attributes?.[N]??(P==="humidity"?"%":"");return{value:P==="condition"?M:W(M),unit:j,entity:u.entity}},u.format=(P,w=0)=>P===null?"—":(w=Math.floor(Math.max(0,Math.min(2,W(w)??0))),ke(u.hass,w,w).format(P)),u.date=(P,w)=>{let M="date|"+w;return u.formatters.has(M)||u.formatters.set(M,new Intl.DateTimeFormat(w==="key"?"en-CA":u.language,{timeZone:u.timeZone,...w==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:w==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(u.hass.locale?.time_format)?{hourCycle:u.hass.locale.time_format==="12"?"h12":"h23"}:{}}:w==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:w==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),u.formatters.get(M).format(P)},u.conditionName=P=>P?u.hass.localize?.("component.weather.entity_component._.state."+P)||u.labels.conditions[P]||P:u.labels.unavailable;let L={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};u.icon=(P,w)=>{U(P,"icon","mdi:"+(L[w]||"weather-cloudy")),P.style.color=["sunny","partlycloudy","clear-night"].includes(w)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(w)?"var(--sw-rain)":"var(--sw-cloud)"};let x={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return u.render=(P=!1)=>{if(u.disposed)return;let w=new Date,M=u.layout==="strip"&&u.options.message_entity?u.hass.states[u.options.message_entity]?.state?.trim():"",N=M&&M!=="unknown"&&M!=="unavailable"?M:"",j=[N,u.optionsKey,u.weather,u.language,u.numberFormat,u.timeZone,u.hass.locale?.time_format,u.hass.config?.unit_system?.temperature,u.forecasts[u.period],u.period,u.phase,u.selected,Math.floor(w.getTime()/36e5)];if(!P&&u.inputs&&j.length===u.inputs.length&&j.every((I,$)=>I===u.inputs[$]))return;if(u.inputs=j,n.classList.toggle("message-slot",u.layout==="strip"&&!!u.options.message_entity),S.hidden=!N,de(A,N),N){S.title=N;let $=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(N)?"mdi:cake-variant-outline":"mdi:message-text-outline";E.icon!==$&&(E.icon=$)}i.hidden=u.layout!=="strip",i.hidden||(de(a,u.date(w,"hour")),a.dateTime=w.toISOString(),de(r,u.date(w,"shortdate")));let V=u.layout!=="strip"&&(u.options.show_current??u.layout==="summary");if(u.current.hidden=!V,n.style.height=u.layout==="strip"&&Number.isFinite(u.options.strip_height)?u.options.strip_height+"px":"",U(n,"data-layout",u.layout),U(n,"aria-label",u.options.name||u.configName||u.labels.weather),V){let I=u.readCurrent("temperature"),$=u.readCurrent("condition");de(u.name,u.options.name||u.configName||u.weather?.attributes?.friendly_name||u.labels.weather),de(u.condition,u.conditionName($.value)),u.icon(u.currentIcon,$.value),de(u.temperatureValue,u.format(I.value,1)),de(u.temperatureUnit,I.value===null?"":I.unit),u.temperatureEntity=I.entity,U(u.temperature,"aria-label",u.labels.temperature+" · "+u.temperatureValue.textContent+" "+u.temperatureUnit.textContent)}let ae=new Set(["humidity","wind_speed"]),F=[...ae].join("|");Object.entries(u.metricNodes).forEach(([I,$])=>{$.el.hidden=!V||!ae.has(I)});for(let I of ae){let $=u.metricNodes[I];if(!$){let re=O("button","sw-metric");re.type="button";let ne=O("ha-icon");U(ne,"icon","mdi:"+x[I]),U(ne,"aria-hidden","true");let pe=O("span");re.append(ne,pe),u.metrics.appendChild(re),$=u.metricNodes[I]={el:re,value:pe},re.addEventListener("click",oe=>u.moreInfo(oe,$.entity))}let H=u.readCurrent(I);$.el.hidden=!V||H.value===null,$.entity=H.entity,de($.value,typeof H.value=="string"?H.value:u.format(H.value,0)+(H.value===null||!H.unit?"":" "+H.unit)),U($.el,"aria-label",u.labels[I]+" · "+$.value.textContent),U($.el,"title",u.labels[I]),u.metricOrder!==F&&u.metrics.appendChild($.el)}u.metricOrder=F,u.metrics.hidden=!V||!Object.values(u.metricNodes).some(I=>!I.el.hidden);for(let[I,$]of Object.entries(u.tabNodes))$.hidden=u.layout!=="summary"||!u.types.includes(I);for(let I of u.types){if(!u.tabNodes[I]){let H=O("button","sw-tab");H.type="button",u.tabs.appendChild(H),u.tabNodes[I]=H,H.addEventListener("click",re=>{re.stopPropagation(),u.period!==I&&(u.period=I,u.selected=0,u.selectedDate=null,u.subscribe(),u.render(!0))})}let $=u.tabNodes[I];de($,u.labels[I]),U($,"aria-pressed",u.period===I),$.hidden=u.layout!=="summary"}u.tabs.hidden=u.layout!=="summary"||u.types.length<2,u.toolbar.hidden=u.tabs.hidden,U(u.tabs,"aria-label",u.labels.forecast);let q=u.weather?.attributes?.temperature_unit||u.hass.config?.unit_system?.temperature||"",D=u.date(w,"key"),X=N?Math.min(u.count,2):u.count,se=[u.forecasts[u.period],u.period,u.timeZone,X,Math.floor(w.getTime()/36e5),["loading","ready"].includes(u.phase)];if(!u.recordInputs||se.some((I,$)=>I!==u.recordInputs[$])){let I=se[5]?u.forecasts[u.period]||[]:[];u.recordCache=qc(I,u.period,X,w,$=>u.date($,"key"),D),u.recordInputs=se}let{records:J,minimum:Y,maximum:le}=u.recordCache;if(u.selectedDate){let I=J.findIndex($=>$.datetime===u.selectedDate);u.selected=I<0?0:I}u.selected=Math.min(u.selected,Math.max(0,J.length-1)),u.selectedDate=J[u.selected]?.datetime||null,u.records=J;let te=le-Y;if(J.forEach((I,$)=>{let H=u.entries[$];if(!H){let we=O("button","sw-entry");we.type="button";let fe=O("span","sw-entry-label"),k=O("ha-icon","sw-entry-icon");U(k,"aria-hidden","true");let B=O("span","sw-high"),ee=O("span","sw-low"),Z=O("span","sw-range"),me=O("span","sw-range-fill"),ze=O("span","sw-range-point");U(Z,"aria-hidden","true"),Z.append(me,ze),we.append(fe,k,B,ee,Z),u.forecast.appendChild(we),H=u.entries[$]={el:we,label:fe,icon:k,high:B,low:ee,range:Z,fill:me,point:ze},we.addEventListener("click",je=>{je.stopPropagation(),u.selected=$,u.selectedDate=u.records[$]?.datetime,u.render(!0),u.layout==="strip"&&u.moreInfo(je,u.entity)})}let re=W(I.temperature),ne=W(I.templow),pe=u.date(I.date,"key")===D?u.labels.today:u.date(I.date,"day"),oe=u.period==="hourly"?u.date(I.date,"hour"):pe+(u.period==="twice_daily"?`
`+(I.is_daytime===!1?u.labels.night:u.labels.day):"");de(H.label,oe),u.icon(H.icon,I.condition),de(H.high,u.format(re,u.precision)+(re===null?"":"°")),de(H.low,u.period==="hourly"?"":u.format(ne,u.precision)+(ne===null?"":"°")),H.low.hidden=u.period==="hourly"&&u.layout!=="ranges",H.el.hidden=!1;let he=re!==null&&ne!==null&&re!==ne;H.fill.hidden=!he,H.point.hidden=he||re===null,H.fill.style.left=(Math.min(re??0,ne??0)-Y)/te*100+"%",H.fill.style.width=Math.abs((re??0)-(ne??0))/te*100+"%",H.point.style.left=((re??0)-Y)/te*100+"%",U(H.el,"aria-pressed",$===u.selected),U(H.el,"aria-label",u.date(I.date,"full")+(u.period==="hourly"?" "+u.date(I.date,"hour"):u.period==="twice_daily"?" "+(I.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(I.condition)+" · "+u.labels.maximum+" "+H.high.textContent+(u.period==="hourly"?"":" · "+u.labels.minimum+" "+H.low.textContent)+" "+q)}),u.entries.slice(J.length).forEach(I=>{I.el.hidden=!0}),u.forecast.hidden=!J.length,u.status.hidden=!!J.length,de(u.status,u.labels[u.phase]||u.labels.empty),u.detail.hidden=u.layout==="strip"||u.options.show_details===!1||!J.length,J.length){let I=J[u.selected];de(u.detailTitle,(u.period==="hourly"?u.date(I.date,"hour"):u.date(I.date,"full"))+(u.period==="twice_daily"?" · "+(I.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(I.condition));let $={precipitation_probability:{icon:"water-outline",unit:"%",name:u.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:u.weather?.attributes?.precipitation_unit||"",name:u.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:u.weather?.attributes?.wind_speed_unit||"",name:u.labels.wind_speed}};for(let[H,re]of Object.entries($)){let ne=u.detailNodes[H];if(!ne){let oe=O("span","sw-detail-metric"),he=O("ha-icon"),we=O("span");U(he,"icon","mdi:"+re.icon),U(he,"aria-hidden","true"),oe.append(he,we),z.appendChild(oe),ne=u.detailNodes[H]={el:oe,value:we}}let pe=W(I[H]);ne.el.hidden=pe===null,de(ne.value,u.format(pe,re.precision)+(pe===null||!re.unit?"":" "+re.unit)),U(ne.el,"aria-label",re.name+" · "+ne.value.textContent),U(ne.el,"title",re.name)}}},u}function $o(t){Wn.get(t)?.dispose(),Wn.delete(t)}function Vo(t,e,n){let i=Wn.get(t),a=!i;i||(i=Bc(t),Wn.set(t,i));let r=i.layout;i.hass=n,i.options=e,i.configName=e.name,i.layout=["strip","ribbon","ranges","summary"].includes(e.presentation)?e.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,W(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,W(i.options.precision)??0)));let o=Dn(n),s=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[o,s,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=o,i.numberFormat=s,i.timeZone=l;let d=o.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let h=i.options.entity||e.entity,m=n.connection;(i.entity!==h||i.connection!==m)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=h,i.connection=m,i.period=null,m?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[h];let p=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,y])=>p&y).map(([y])=>y),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=e,i.subscribe(),i.render(),On(i,n,e),(a||r!==i.layout)&&i.scheduleClock()}var Ho=`
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --swr-surface: ${R.background};
  --swr-accent: var(--signature-wind-rose-color,#4db6ac);
  --swr-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --swr-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--swr-surface)));
  font-family: ${R.fontFamily};
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: ${R.radius};
  border: ${R.border};
  box-shadow: ${R.shadow};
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

`;var $n=new WeakMap;function Oc(t,e){let n=W(t);if(n===null&&typeof t=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(t.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+e)%360+360)%360}function Ko(t,e){if(!Array.isArray(t))return[];let n=[],i=!0;for(let a of t){let r=W(a.lu??a.lc),o=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:e(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function Dc(t,e,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:o=null,calmThreshold:s=0}){let l=Ko(t?.[i],z=>Oc(z,r)),c=a?Ko(t?.[a],W):[],d=Array(16).fill(0),h=Array.from({length:16},()=>Array(4).fill(0)),m=Array(16).fill(0),p=Array(16).fill(null),y=0,b=0,g=e,v=null,_=null,S=0,E=0;for(;g<n;){for(;y<l.length&&l[y].time<=g;)v=l[y++].value;for(;b<c.length&&c[b].time<=g;)_=c[b++].value;let z=Math.min(n,l[y]?.time??n,c[b]?.time??n),C=z-g;if(!a||_!==null&&_>=0){if(a&&_<=s)S+=C;else if(v!==null){let u=Math.round(v/22.5)%16;if(d[u]+=C,E+=C,a&&C>0&&(m[u]+=_*C,p[u]=Math.max(p[u]??_,_),o!==null)){let L=_*o;h[u][L<5?0:L<10?1:L<20?2:3]+=C}}}g=z}let A=E?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:h,speedTotals:m,speedMaxima:p,wind:E,calm:S,covered:E+S,dominant:A,start:e,end:n}}function Wc(t){let e=Bn(t,Ho),n=O("div","swr-card"),i=O("div","swr-toolbar"),a=O("div","swr-tabs");U(a,"role","group"),i.append(a);let r=O("div","swr-chart"),o=O("svg","swr-svg",!0);U(o,"viewBox","0 0 320 320"),U(o,"role","group");for(let w of[39,79,118]){let M=O("circle","swr-grid",!0);U(M,"cx",160),U(M,"cy",160),U(M,"r",w),o.append(M)}let s=O("path","swr-grid",!0);U(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(w,M)=>{let N=O("path","swr-band swr-band-"+M,!0);return U(N,"aria-hidden",!0),o.append(N),N})),c=Array.from({length:16},()=>{let w=O("path","swr-sector",!0);return U(w,"role","button"),o.append(w),w}),d=[[160,22],[298,160],[160,298],[22,160]].map(([w,M])=>{let N=O("text","swr-cardinal",!0);return U(N,"x",w),U(N,"y",M),o.append(N),N}),h=O("div","swr-tooltip");U(h,"role","status"),h.hidden=!0,r.append(o,h);let m=O("div","swr-legend");U(m,"role","img");let p=["< 5","5–10","10–20","≥ 20"].map((w,M)=>{let N=O("div","swr-legend-item"),j=O("span","swr-swatch swr-band-"+M),V=O("span");return U(j,"aria-hidden",!0),de(V,w),N.append(j,V),m.append(N),V}),y=O("div","swr-legend-unit");de(y,"km/h"),m.append(y);let b=O("div","swr-status");U(b,"role","status");let g=O("div","swr-footer"),v=O("div"),_=O("div","swr-frequency"),S=O("div","swr-calm"),E=O("div","swr-label"),A=O("div","swr-value");v.append(E,A);let z=O("div","swr-label"),C=O("div","swr-value");_.append(z,C);let u=O("div","swr-label"),L=O("div","swr-value");S.append(u,L),g.append(v,_,S),n.append(i,r,m,b,g),e.append(n);let x={host:e,canvas:n,toolbar:i,tabs:a,chart:r,svg:o,sectors:c,bands:l,cardinals:d,tooltip:h,legend:m,legendLabels:p,status:b,footer:g,dominantLabel:E,dominantValue:A,frequencyLabel:z,frequencyValue:C,calm:S,calmLabel:u,calmValue:L,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};x.clearTimer=()=>{clearTimeout(x.timer),x.timer=null},x.active=()=>!x.disposed&&e.isConnected&&!document.hidden&&e.getClientRects().length>0;let P=x.active();return x.resize=new ResizeObserver(()=>{let w=x.active();P!==w&&(P=w,w?x.load():x.clearTimer())}),x.resize.observe(e),x.schedule=()=>{if(x.clearTimer(),x.active()&&x.directionEntity&&typeof x.hass.callWS=="function"){let w=x.cache.get(x.period),M=x.retryAt||(w?.loadedAt||Date.now())+x.refresh*1e3,N=x.inFlight?x.refresh*1e3:Math.max(1e3,M-Date.now());x.timer=setTimeout(()=>{x.active()&&x.load()},N)}},x.dispose=()=>{x.disposed=!0,x.generation++,x.clearTimer(),x.cache.clear(),x.resize.disconnect(),x.connection?.removeEventListener?.("ready",x.retryHistory),document.removeEventListener("visibilitychange",x.visibility),e.remove()},x.retryHistory=()=>{x.phase!=="error"||x.disposed||(x.retryAt=0,x.load())},x.visibility=()=>{document.hidden?x.clearTimer():x.active()&&x.load()},document.addEventListener("visibilitychange",x.visibility),n.addEventListener("click",w=>{w.stopPropagation()}),r.addEventListener("click",w=>{c.includes(w.target)||(x.selected=null,x.hovered=null,x.render())}),c.forEach((w,M)=>{let N=()=>{x.hovered=null,x.selected=x.selected===M?null:M,x.render()};w.addEventListener("pointerenter",j=>{j.pointerType!=="touch"&&(x.hovered=M,x.render())}),w.addEventListener("pointerleave",()=>{x.hovered=null,x.render()}),w.addEventListener("click",j=>{j.stopPropagation(),N()}),w.addEventListener("keydown",j=>{j.key==="Enter"||j.key===" "?(j.preventDefault(),j.stopPropagation(),N()):j.key==="Escape"&&(x.selected=null,x.hovered=null,x.render())})}),x.load=async()=>{if(x.clearTimer(),!x.active())return;if(!x.directionEntity||typeof x.hass.callWS!="function"){x.phase="configuration",x.render();return}let w=x.period,M=x.cache.get(w);if(M&&Date.now()-M.loadedAt<x.refresh*1e3){x.phase="ready",x.render(),x.schedule();return}if(x.retryAt>Date.now()){x.render(),x.schedule();return}if(x.inFlight){x.schedule();return}let N=++x.generation,j=Date.now(),V=j-w*36e5;x.inFlight=!0,x.phase=M?"ready":"loading",x.render();try{let ae=await x.hass.callWS({type:"history/history_during_period",start_time:new Date(V).toISOString(),end_time:new Date(j).toISOString(),entity_ids:[...new Set([x.directionEntity,x.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(x.disposed||N!==x.generation)return;x.cache.set(w,{data:Dc(ae,V,j,x),loadedAt:Date.now()}),x.retryAt=0,x.phase="ready"}catch{if(x.disposed||N!==x.generation)return;x.phase="error",x.retryAt=Date.now()+x.refresh*1e3}finally{!x.disposed&&N===x.generation&&(x.inFlight=!1,x.render(),x.schedule())}},x.format=w=>x.number.format(w),x.duration=(w,M=!1)=>{let N=Math.round(w/6e4);return N<60?x.format(N)+" min":x.format(Math.floor(N/60))+" h"+(N%60?" "+(M?x.format(N%60).padStart(2,x.format(0)):x.format(N%60)+" min"):"")},x.sectorPath=(w,M,N=6)=>{let j=(F,q)=>{let D=(q-90)*Math.PI/180;return[160+F*Math.cos(D),160+F*Math.sin(D)].map(X=>X.toFixed(2)).join(" ")},V=w*22.5-9.5,ae=w*22.5+9.5;return"M "+j(N,V)+" L "+j(M,V)+" A "+M.toFixed(2)+" "+M.toFixed(2)+" 0 0 1 "+j(M,ae)+" L "+j(N,ae)+" A "+N.toFixed(2)+" "+N.toFixed(2)+" 0 0 0 "+j(N,V)+" Z"},x.render=()=>{if(x.disposed)return;let w=[x.phase,x.period,x.cache.get(x.period)?.loadedAt,x.selected,x.hovered,x.formatKey,x.inFlight,x.showPeriodButtons].join("|");if(x.renderKey===w)return;x.renderKey=w,i.hidden=!x.showPeriodButtons,de(E,x.labels.dominant),de(z,x.labels.frequency),de(u,x.labels.calmShort),S.hidden=!x.speedEntity,U(g,"data-has-calm",!!x.speedEntity),U(a,"aria-label",x.labels.period),U(o,"aria-label",x.labels.rose),[1,24,168].forEach((F,q)=>{let D=x.tabNodes[q];D||(D=O("button","swr-tab"),D.type="button",a.append(D),x.tabNodes[q]=D,D.addEventListener("click",X=>{X.stopPropagation(),x.period!==F&&(x.period=F,x.selected=null,x.hovered=null,x.generation++,x.inFlight=!1,x.retryAt=0,x.load())})),de(D,x.labels.tabs[q]),U(D,"aria-pressed",x.period===F)}),d.forEach((F,q)=>de(F,x.labels.cardinals[q]));let M=x.cache.get(x.period),N=M?.data,j=x.phase==="ready"&&N?.wind>0;r.hidden=!j,b.hidden=j,h.hidden=!0;let V=j&&x.speedEntity&&x.speedFactor!==null;if(m.hidden=!V,U(o,"data-speed-bands",!!V),U(m,"aria-label",x.labels.speedBands),U(n,"aria-busy",!!x.inFlight),de(b,x.phase==="ready"?N?.calm>0?x.labels.calm:x.labels.empty:x.labels[x.phase]||x.labels.loading),de(A,j?x.labels.directions[N.dominant]:x.phase==="ready"&&N?.calm>0?x.labels.calmShort:"—"),de(C,j?x.format(N.bins[N.dominant]/N.wind*100)+" %":"—"),de(L,x.speedEntity&&x.phase==="ready"&&N?.covered>0?x.duration(N.calm,!0):"—"),U(g,"title",N&&x.phase==="ready"?x.labels.coverage+" "+x.duration(N.covered)+" / "+x.duration(N.end-N.start)+(x.speedEntity?" · "+x.labels.calmShort+" "+(N.covered>0?x.duration(N.calm):"—"):""):""),U(g,"aria-description",g.getAttribute("title")),!j)return;let ae=x.formatKey+"|"+x.speedUnit+"|"+!!V;if(x.chartData!==N||x.chartKey!==ae){x.chartData=N,x.chartKey=ae;let F=Math.max(...N.bins);x.sectorDetails=c.map((q,D)=>{let X=N.bins[D],se=X/N.wind*100,J=x.labels.directions[D]+" · "+x.format(se)+" %",Y=x.speedEntity&&X?`
`+x.labels.mean+" : "+x.format(N.speedTotals[D]/X)+(x.speedUnit?" "+x.speedUnit:"")+`
`+x.labels.maximum+" : "+x.format(N.speedMaxima[D])+(x.speedUnit?" "+x.speedUnit:""):"",le=J+" · "+x.duration(X)+Y,te=0,I=$=>Math.sqrt(36+13888*$/F);return l[D].forEach(($,H)=>{let re=V?N.speedBins[D][H]:0;U($,"d",re?x.sectorPath(D,I(te+re),I(te)):""),te+=re}),U(q,"d",X?x.sectorPath(D,Math.sqrt(36+13888*X/F)):""),U(q,"tabindex",X?0:-1),U(q,"aria-hidden",!X),U(q,"aria-label",le),Y?J+`
`+x.labels.duration+" : "+x.duration(X)+Y:le})}c.forEach((F,q)=>{U(F,"aria-pressed",x.selected===q),(x.hovered??x.selected)===q&&N.bins[q]&&(de(h,x.sectorDetails[q]),h.hidden=!1)})},x}function Uo(t){$n.get(t)?.dispose(),$n.delete(t)}function Jo(t,e,n){let i=$n.get(t);i||(i=Wc(t),$n.set(t,i)),i.hass=n;let a=e,r=e.entity,o=a.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,d=a.show_period_buttons!==!1,h=[r,o,s].join("|"),m=i.connection!==n.connection;m&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==h||m)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=h,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let p=Dn(n),y=p.toLowerCase().startsWith("fr"),b=n.locale?.number_format,g=p+"|"+b;i.formatKey!==g&&(i.number=ke(n,1),i.formatKey=g),(!i.labels||i.french!==y)&&(i.french=y,i.labels=y?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let v=h+"|"+c;i.active()?i.loadKey!==v||!i.timer&&!i.inFlight?(i.loadKey=v,i.load()):i.render():i.clearTimer(),On(i,n,e)}var Go=`:host {display:block; min-width:0}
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
  border-radius: ${R.radius} !important;
  border: ${R.border} !important;
  box-shadow: ${R.shadow};
  background: ${R.background};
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
  font-family: ${R.fontFamily};
  color:var(--primary-text-color);
  font-weight:var(--signature-font-weight-normal,400);
  --sf-surface: ${R.background};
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
`;var Vn=[1,2,3,4,5,6],$c=0;function ie(t,e,n){let i=String(n);t.getAttribute(e)!==i&&t.setAttribute(e,i)}function Kt(t,e){t.textContent!==e&&(t.textContent=e)}function ve(t,e,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",t):document.createElement(t);return e&&ie(i,"class",e),i}var aa=(t,e)=>Math.hypot(e[0]-t[0],e[1]-t[1]);function Yo(t,e,n){let i=n/(aa(t,e)||1);return[t[0]+(e[0]-t[0])*i,t[1]+(e[1]-t[1])*i]}function Vc(t){let e=t[0],n=t.at(-1),i=`M${e.join(" ")}`;if(t.length===3){let a=t[1],r=Math.min(26,aa(e,a)*.78,aa(a,n)*.56),o=Yo(a,e,r),s=Yo(a,n,r);i+=` L${o.join(" ")} Q${a.join(" ")} ${s.join(" ")}`}return`${i} L${n.join(" ")}`}function Hc(t,e){let n=ve("g","sf-edge",!0),i=ve("defs",void 0,!0),a=ve("linearGradient",void 0,!0);ie(a,"id",e+"-light");for(let[c,d]of[["0%","0"],["66%",".88"],["100%","1"]]){let h=ve("stop","sf-reflection-color",!0);ie(h,"offset",c),ie(h,"stop-opacity",d),a.appendChild(h)}let r=ve("mask",void 0,!0);ie(r,"id",e+"-mask"),ie(r,"maskUnits","userSpaceOnUse");for(let[c,d]of[["x",0],["y",0],["width","100%"],["height","100%"]])ie(r,c,d);let o=ve("path","sf-mask-stroke",!0);r.appendChild(o),i.append(a,r);let s=ve("path","sf-line",!0),l=ve("g","sf-reflections",!0);return ie(l,"mask",`url(#${e}-mask)`),n.append(i,s,l),t.appendChild(n),{group:n,line:s,maskStroke:o,pulses:l,gradient:e+"-light",particles:[]}}function Xo(t){let e=ve("style");e.textContent=Go;let n=ve("ha-card"),i=ve("div","sf-canvas");ie(i,"role","group");let a=ve("svg","sf-wires",!0);ie(a,"aria-hidden",!0),i.append(a),n.append(i),t.replaceChildren(e,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o="signature-flow-"+ ++$c,s=m=>{m.key==="Tab"&&ie(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",d=m=>{let p=(m.animation?.currentTime??0)%1e3/1e3;return m.motionDirection<0?1-p:p},h=(m,p)=>{m.animation.currentTime=Math.min((m.motionDirection<0?1-p:p)*1e3,999.9999)};r.updateMotion=m=>{let p=!!(m.direction&&!m.hidden&&m.length&&m.speed),y=r.motionPreference?.matches;if(!p||y){m.particles.forEach(A=>{ie(A.flow,"display","none"),y?(A.animation?.cancel(),A.animation=null):A.animation&&A.animation.playState!=="paused"&&A.animation.pause()});return}if(!c||document.hidden){for(let{animation:A}of m.particles)A&&A.playState!=="paused"&&A.pause();return}let b=Math.min(24,Math.max(8,m.length*.6)),g=Math.min(m.demand,Math.max(1,Math.floor(m.length/(b+12)))),v=m.count!==g||m.spacedLength!==m.length,_=m.particles[0]?.animation?d(m.particles[0]):0;for(;m.particles.length<g;){let A=ve("g","sf-flow",!0),z=ve("rect","sf-reflection",!0);ie(z,"fill",`url(#${m.gradient})`),ie(z,"y",-2.7),ie(z,"height",5.4),ie(z,"rx",2.7),A.appendChild(z),A.style.setProperty("offset-path",m.motion),m.pulses.appendChild(A),m.particles.push({flow:A,reflection:z})}let S=m.direction<0?"reverse":"normal",E=m.speed/m.length;m.particles.forEach((A,z)=>{if(ie(A.flow,"display",z<g?"inline":"none"),z>=g){A.animation&&A.animation.playState!=="paused"&&A.animation.pause();return}ie(A.reflection,"width",b),ie(A.reflection,"x",2.7-b);let C=v||!A.animation?(_+z/g)%1:d(A);A.animation?(A.motionDirection!==m.direction||v)&&(A.motionDirection!==m.direction&&A.animation.effect.updateTiming({direction:S}),A.motionDirection=m.direction,h(A,C)):(A.animation=A.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:S}),A.motionDirection=m.direction,A.rate=null,h(A,C)),A.rate!==E&&(A.animation.updatePlaybackRate(E),A.rate=E),A.animation.playState==="paused"&&A.animation.play()}),m.count=g,m.spacedLength=m.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=m=>{typeof requestAnimationFrame=="function"&&((m===void 0?Vn:[m]).forEach(p=>r.fitTargets.add(p)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let p=[...r.fitTargets].filter(g=>!r.nodes[g].el.hidden),y=p.map(g=>r.nodes[g]);r.fitTargets.clear(),y.forEach(g=>{g.number.style.fontSize=""});let b=y.map(g=>{let v=g.number.getBoundingClientRect().width,_=g.value.parentElement.getBoundingClientRect().width-g.unit.getBoundingClientRect().width-2;return v>_&&_>0?parseFloat(getComputedStyle(g.value).fontSize)*_/v:null});y.forEach((g,v)=>{b[v]!==null&&(g.number.style.fontSize=b[v]+"px")}),r.updateLeftConnections(p)})))},r.updateLeftConnections=(m=[1,2,3])=>{if(!r.center)return;let p=m.filter(_=>[1,2,3].includes(_)&&!r.edges[_].hidden&&(_===2||i.classList.contains("sf-narrow")));if(!p.length)return;let{x:y,y:b}=r.center,g=i.getBoundingClientRect().left;p.map(_=>{let S=r.nodes[_],E=_===2?b:r.center[_],A=(S.unit.textContent?S.unit:S.number).getBoundingClientRect().right,z=Math.min(y-10,A-g+12);return[_,_===2?[[z,b],[y,b]]:[[z,E],[y,E],[y,b]]]}).forEach(([_,S])=>r.route(_,S))},r.draw=()=>{let m=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",m);let p=i.getBoundingClientRect();if(!p.width||!p.height)return;let y=p.width-(m?8:0);i.classList.toggle("sf-narrow",y<460),i.classList.toggle("sf-small",y<352);let b=C=>{let u=r.nodes[C].el.getBoundingClientRect();return{left:u.left-p.left,right:u.right-p.left,top:u.top-p.top,bottom:u.bottom-p.top,cx:(u.left+u.right)/2-p.left,cy:(u.top+u.bottom)/2-p.top}},g=b(1),v=b(3),_=b(5),S=p.width/2,E=p.height*r.middlePosition/100;r.center={x:S,y:E,1:g.cy,3:v.cy},ie(a,"viewBox","0 0 "+p.width+" "+p.height);let A=r.route=(C,u)=>{let L=r.edges[C],x=Vc(u);if(L.line.getAttribute("d")===x)return;let P=L.length&&L.points?.length===u.length&&L.points.slice(1).every((j,V)=>j[0]===u[V+1][0]&&j[1]===u[V+1][1]),w=L.particles[0],M=P&&w?.animation?(1-d(w))*L.length:null;ie(L.line,"d",x),ie(L.maskStroke,"d",x);let N='path("'+x+'")';L.motion=N,L.particles.forEach(j=>j.flow.style.setProperty("offset-path",N)),L.length=L.line.getTotalLength(),L.points=u,M!==null&&L.length&&h(w,Math.max(0,Math.min(1,1-M/L.length))),r.updateMotion(L)},z=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!z&&A(1,[[S,g.bottom],[S,E]]),r.updateLeftConnections(),r.edges[5].hidden||A(5,[[S,E],[_.left,E]]),!r.edges[3].hidden&&!z&&A(3,[[S,v.top],[S,E]]);for(let C of[4,6]){if(r.edges[C].hidden)continue;let u=b(C);if(C===4){let L=r.nodes[C],x=Math.max(0,L.label.getBoundingClientRect().top-p.top-u.top),P=Math.max(L.number.getBoundingClientRect().bottom,L.unit.textContent.trim()?L.unit.getBoundingClientRect().bottom:-1/0,L.secondary.textContent.trim()?L.secondary.getBoundingClientRect().bottom:-1/0)-p.top,w=Math.max(0,u.bottom-P-x);A(C,[[u.cx,u.bottom-w],[u.cx,_.top-w]])}else A(C,[[u.cx,u.top],[u.cx,_.bottom]])}r.fitValues(),ie(r.junction,"cx",S),ie(r.junction,"cy",E)};for(let m of Vn){let p=ve("div","sf-node sf-slot-"+m),y=ve("span","sf-icon"),b=ve("ha-icon");b.setAttribute("aria-hidden","true"),y.appendChild(b),y.appendChild(ve("ha-ripple"));let g=ve("span","sf-content"),v=ve("span","sf-label"),_=ve("span","sf-value"),S=ve("span"),E=ve("span","sf-unit");_.append(S,E);let A=ve("span","sf-secondary");for(let z of[p,_,A])z.dataset.pinIndex=String(m);g.append(v,_,A),p.append(y,g),i.appendChild(p),r.nodes[m]={el:p,icon:b,label:v,value:_,number:S,unit:E,secondary:A,iconBox:y},r.edges[m]=Hc(a,o+"-"+m)}return r.junction=ve("circle","sf-junction",!0),ie(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(m=>{let{intersectionRect:p}=m.at(-1),y=p.width>0&&p.height>0;c!==y&&(c=y,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(m=>m.particles.forEach(p=>p.animation?.cancel()))},r}var Hn=(t,e,n)=>Math.min(n,Math.max(e,t)),Kn=new WeakMap,es=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function Kc(t,e){if(typeof t!="string")return;if(es.test(t.trim()))return t.trim();if(!/{[{%#]/.test(t))return;let n=t.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&e}function Zo(t,e,n,i,a){let r=n[i],o=Kc(r,a),s=o&&t.states?.[o],l=typeof r=="string"&&es.test(r.trim()),c=i==="primary"?e.primary_unit:void 0,d,h="";if(l){let m=W(s?.state),p=m===null?null:W(m*(W(i==="primary"?e.primary_scale:1)??1));if(p!==null){let y=(i==="primary"?e.primary_precision:void 0)??t.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision,b=Math.floor(Hn(W(y)??0,0,6));d=ke(t,b,b).format(p),h=String(c??s.attributes?.unit_of_measurement??"")}else{let y=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),b=(t.locale?.language||t.language||"").startsWith("fr");d=y?i==="primary"?"—":b?"Indisponible":"Unavailable":s.state}}else{let m=e[i];d=String((m&&typeof m=="object"?m.text:m)??"").trim(),d?h=String(c??""):i==="primary"&&(d="—")}return{entity:o,state:s,direct:l,value:d,unit:h}}function Uc(t,e,n,i){let a=n.direct?n.state:void 0,r=W(a?.state),o=W(t.primary_scale)??1,s=r===null?null:W(r*o*(t.invert_flow===!0?-1:1)),l=String(t.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,W(t.deadband)??0),d=t.animate===!1||s===null||Math.abs(s)<=c?0:Math.sign(s),h=(E,A)=>W(t.animation?.[E])??W(e.animation?.[E])??A,m=Hn(Math.floor(h("max_arrows",5)),1,12),p=Math.max(1,h("reference",1e4)),y=l==="kW"?1e3:l==="MW"?1e6:1,b=Math.min(1,Math.abs(s??0)*y/p),g=1+(m-1)*b,v=i===void 0||Math.abs(g-i)>.6?Math.round(g):i,_=Math.max(1,h("speed",24)),S=d?Math.round(_*(1+1.6*Math.sqrt(b))):_;return{direction:d,demand:Hn(v,1,m),speed:S}}function ra(t,e,n,i,a,r){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:a[r+"tap_action"]??o,hold_action:a[r+"hold_action"]??o,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};Q(t,e,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return ie(t,"aria-disabled",!l),ie(t,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function Qo(t,e,n,i){let a=n.alert_manager?.show_badge===!1?null:en(e,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,e.locale?.language,e.language]):null;t.badgeKey!==r&&(t.badgeKey=r,t.badge?.remove(),t.badge=a&&ue(e,n,i),t.badge&&t.iconBox.append(t.badge))}function ts(t,e,n,i=e){let a=Kn.get(t);(!a||a.host.parentNode!==t)&&(oa(t),a=Xo(t),Kn.set(t,a));let r=a.hass,o=a.config===e&&a.original===i&&r&&r.language===n.language&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=e,a.original=i,a.hass=n;let s=e.slots||{},l=b=>!!(s[b]&&s[b].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),h=l(3)||l(6),m=d===h?50:d?75:25,p=Hn(W(e.height)??310,280,600),y=!a.drawn||m!==a.middlePosition||p!==a.height;a.middlePosition=m,a.height=p,a.host.style.setProperty("--sf-full-height",p+"px"),ie(a.host,"data-sf-rows",1+Number(d)+Number(h)),a.canvas.style.setProperty("--sf-middle-position",m+"%"),ie(a.canvas,"aria-label",e.name||(c?"Flux":"Flows"));for(let b of Vn){let g=a.nodes[b],v=a.edges[b],_=s[b]||{},S=i.slots?.[b]||_,E=!l(b),A=E||[4,6].includes(b)&&!l(5);if((g.el.hidden!==E||v.hidden!==A)&&(y=!0),g.el.hidden=E,v.hidden=A,ie(v.group,"display",A?"none":"inline"),E){v.wasHidden=!0,a.updateMotion(v);continue}if(o&&g.sourceIds&&g.sourceIds.every((V,ae)=>n.states?.[V]===g.sourceStates[ae])){Qo(g,n,e,g.sourceIds);continue}let z=Zo(n,_,S,"primary",e.entity),C=Zo(n,_,S,"secondary",e.entity),u=C.value+(C.unit?" "+C.unit:""),L=String(_.name??z.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+b),x=G(_.color,"var(--secondary-text-color, #676767)"),P=_.icon||z.state?.attributes?.icon||"mdi:flash",w=Uc(_,e,z,v.demand),M=v.wasHidden!==A||v.direction!==w.direction||v.speed!==w.speed||v.demand!==w.demand;Object.assign(v,w,{wasHidden:A}),g.el.style.getPropertyValue("--sf-color")!==x&&(g.el.style.setProperty("--sf-color",x),v.group.style.setProperty("--sf-color",x)),(g.number.textContent!==z.value||g.unit.textContent!==(z.unit?" "+z.unit:""))&&a.fitValues(b),b===4&&g.secondary.textContent!==u&&(y=!0),Kt(g.label,L),Kt(g.number,z.value),Kt(g.unit,z.unit?" "+z.unit:""),Kt(g.secondary,u),ie(g.secondary,"title",u),ie(g.icon,"icon",P),ie(v.group,"data-direction",w.direction),M&&a.updateMotion(v);let N=[...new Set([z.entity,C.entity].filter(Boolean))];g.sourceIds=N,g.sourceStates=N.map(V=>n.states?.[V]),Qo(g,n,e,N),ie(g.el,"aria-label",[L,z.value+(z.unit?" "+z.unit:""),u].filter(Boolean).join(" · ")),ie(g.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+L),ra(g.el,n,t.host,z.entity,_,""),ra(g.value,n,t.host,z.entity,_,"primary_");let j=ra(g.secondary,n,t.host,C.entity,_,"secondary_");g.secondary.classList.toggle("sf-detail",!!u&&j),u||ie(g.secondary,"tabindex",-1)}Ce(a.host,n,e,ge(i)),ie(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),y&&a.draw(),a.drawn=!0}function oa(t){Kn.get(t)?.dispose(),Kn.delete(t)}var Nt=new WeakMap,Un={action:"more-info"},ns=sn+fi+`
:host([hidden]),[hidden]{display:none!important}
ha-card.equipment{display:block;position:relative;padding:0;min-height:0}
ha-card.hue-scene,ha-card.hue-brightness{border:0}
ha-card:is(.hue-scene,.hue-brightness)::after{content:'';position:absolute;inset:0;border:${R.border};border-radius:inherit;pointer-events:none}
.preset-main{width:100%;min-width:0;min-height:44px;text-align:start}
.name{white-space:normal;overflow-wrap:anywhere;font-weight:var(--signature-font-weight-semibold,600)}
.state{font-size:var(--signature-secondary-font-size,13px);color:var(--secondary-text-color);white-space:pre-line}
.hue-tile{width:100%;position:relative;display:grid;justify-items:center;align-content:center;overflow:hidden;border-radius:${R.radius};box-sizing:border-box}
.hue-tile.light{min-height:88px;aspect-ratio:1;padding:4px;gap:2px;text-align:center}
.hue-tile.light ha-icon{--mdc-icon-size:22px}
.hue-tile .name{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.hue-tile.scene{height:112px;align-content:end;background-image:var(--palette);background-color:var(--surface);text-align:start}
.scene .name{width:100%;box-sizing:border-box;min-height:38px;padding:4px 8px;background:var(--surface);font-size:var(--signature-secondary-font-size,13px)}
.scene[aria-pressed=true]::after{content:'✓';position:absolute;inset-block-start:8px;inset-inline-end:8px;width:24px;height:24px;display:grid;place-items:center;border-radius:50%;background:#000b;color:#fff}
.badge-slot{position:absolute;inset-block-start:2px;inset-inline-start:2px;pointer-events:none}
.brightness{--track-color:color-mix(in srgb,var(--accent) 16%,var(--surface));display:grid;align-content:start;height:104px;padding:0 10px 10px;gap:2px}
.brightness-header{display:flex;align-items:center;gap:6px;min-width:0}
.brightness-header .preset-main{flex:1}
.brightness-header output{flex:none}
.brightness-header .switch{flex:none;height:44px}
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
`;function sa(t,e,n){return String(t.language??t.locale?.language??"fr").startsWith("fr")?e:n}function Jn(t){let e=Nt.get(t);e&&(Nt.delete(t),e.delegated&&dn(t))}function Jc(t,e){let n=Nt.get(t);if(n&&n.kind===e)return n;Jn(t);let i=f("style");i.textContent=ns;let a=f("ha-card","equipment "+e);return t.replaceChildren(i,a),n={kind:e,card:a,root:t},Nt.set(t,n),n}function Gc(t,e,n){let i=ge(e);t.badge??=f("span","badge-slot",t.card);let a=ue(n,e,i);t.badge.replaceChildren(...a?[a]:[]),Ce(t.card,n,e,i)}function Yc(t,e,n){let i=Nt.get(t);if(i?.kind!=="animation"&&(Jn(t),i={kind:"animation",delegated:!0,root:t},Nt.set(t,i)),i.raw!==e){i.raw=e;let a=[...e.sub_buttons??[]];!a.length&&e.entity?.startsWith("switch.")&&a.push({entity:e.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,o)=>{i.animations[o]&&(a[o]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...e,controls:!1,sub_buttons:a}}e.entity?.startsWith("light.")&&e.state==null&&!e.attribute&&(i.compact.state=rs(n,e)),cn(t,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==t)&&(i.style=f("style","",t),i.style.textContent=ns),t.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let o=t.querySelector('[data-pin-index="'+(r+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function is(t,e,n){let i=!!e&&e.state!=="unavailable"&&(e.state!=="unknown"||t.entity?.startsWith("scene.")),a=!!t.selection_entity&&!!n?.states?.[t.selection_entity]&&n.states[t.selection_entity].state===(t.name??e?.attributes?.friendly_name)&&(!t.selection_light||n?.states?.[t.selection_light]?.state==="on");return{available:i,selected:a}}function Xc(t){let e=(Array.isArray(t)?t:String(t??"").split(",")).map(n=>String(n).trim());return e.length===3&&e.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+e.join(",")+")":"none"}function as(t){if(!t||["unknown","unavailable"].includes(t.state))return null;if(t.state==="off")return 0;let e=t.attributes.brightness;return typeof e=="number"&&Number.isFinite(e)?Math.round(Math.max(0,Math.min(255,e))*100/255):null}function rs(t,e){let{entity:n,attribute:i}=e;if(e.state!=null)return String(e.state);if(i)return Le(t,n,i);let a=t.states?.[n],r=a?.attributes?.brightness;if(e.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let o=(t.language||t.locale?.language||"").startsWith("fr");return a.state==="off"?o?"Éteinte":"Off":Number.isFinite(r)?as(a)+" %":o?"Allumée":"On"}return!n?.startsWith("light.")||e.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?Le(t,n):t.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(t.locale?.language??t.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function Zc(t,e){let n=Number(e);if(!/^light\.[a-z0-9_]+$/.test(t)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:t};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function os(t,e,n){let i=f("button","hue-tile "+e,t);n&&(i.dataset.pinIndex=String(n));let a=e==="light"?K("mdi:lightbulb"):null;a&&i.append(a);let r=f("span","name",i),o=e==="light"?f("span","state",i):null;return{button:i,name:r,state:o,icon:a,mode:e}}function ss(t,e,n,i){let a=i.states?.[n.entity],{available:r,selected:o}=is(n,a,i),s=n.name??a?.attributes?.friendly_name??n.entity??"";T(t.name,s),t.button.disabled=!r,t.button.setAttribute("aria-label",s);let l;if(t.mode==="scene")t.button.style.setProperty("--palette",Xc(n.palette)),t.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:Un;else{t.state.hidden=n.show_state===!1,T(t.state,rs(i,n));let c=ht(a,!1);t.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?a?.state==="on"?G(n.color,""):"var(--secondary-text-color)":"";t.icon.style.color=G(n.icon_color,c?"rgb("+c.join(",")+")":d),Yt(t.icon,!!c,i.themes?.darkMode),t.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:Un}Q(t.button,i,e,n.entity,{...n,tap_action:n.tap_action??l})}function Qc(t,e,n,i){t.card.setAttribute("role","group"),t.card.setAttribute("aria-label",n.name??sa(i,"Scènes","Scenes"));let a=n.items??[],r=t.rows??=[];for(;r.length>a.length;)r.pop().button.remove();a.forEach((o,s)=>{let l=r[s];if(!l){l=r[s]=os(t.card,"scene",s+1),l.button.className="scene-choice";let c=f("span","swatch");c.setAttribute("aria-hidden","true"),l.button.prepend(c)}ss(l,e,{selection_entity:n.selection_entity,selection_light:n.selection_light,tap_action:n.tap_action,double_tap_action:n.double_tap_action,hold_action:n.hold_action??Un,...o},i)})}function ed(t,e,n){let i=f("div","brightness",t),a=f("div","brightness-header",i),r=f("button","preset-main",a),o=K("mdi:lightbulb");f("span","icon",r).append(o);let s=f("span","name",r),l=f("output","",r),c=f("button","switch",a);c.setAttribute("role","switch"),c.dataset.pinIndex="2",i.classList.toggle("graduated",n);let d=n?tt(i,{intervals:20,majorEvery:5,labels:!0}):null,h=d?.input??f("input","solid",i);h.type="range",h.min="0",h.max="100",h.step="1",h.dataset.pinIndex="1";function m(y,b=!1){let g=y==null?"—":y+" %";d?d.paint(y??0,g,b):(b||(h.value=String(y??0)),h.style.setProperty("--brightness",h.value+"%"),h.setAttribute("aria-valuetext",g)),T(l,g)}let p={wrap:i,button:r,name:s,out:l,input:h,icon:o,power:c,paint:m};return c.addEventListener("click",()=>{let y=p.config.entity,b=p.hass.states[y]?.state==="on";be(p.hass,e,y,{action:"perform-action",perform_action:b?"light.turn_off":"light.turn_on",target:{entity_id:y}},c)}),h.addEventListener("pointerdown",()=>{p.dragging=!0}),h.addEventListener("pointercancel",()=>{p.dragging=!1,la(p,e,p.config,p.hass)}),h.addEventListener("input",()=>{m(Number(h.value),!0)}),h.addEventListener("change",()=>{p.dragging=!1;let y=Zc(p.config.entity,h.value);!h.disabled&&y&&be(p.hass,e,p.config.entity,y,h)===!1&&la(p,e,p.config,p.hass)}),h.addEventListener("pointerup",()=>{p.dragging=!1}),h.addEventListener("blur",()=>{p.dragging=!1}),p}function la(t,e,n,i){t.hass=i,t.config=n;let a=i.states?.[n.entity],r=as(a),{available:o}=is(n,a,i),s=a?.attributes?.supported_color_modes;t.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(c=>c==="onoff"||c==="unknown"),t.wrap.style.setProperty("--accent",G(n.color)),t.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let l=n.name??a?.attributes?.friendly_name??n.entity??"";T(t.name,l),t.power.hidden=n.show_power_switch!==!0,t.power.hidden||(t.power.disabled=!n.entity?.startsWith("light.")||!["on","off"].includes(a?.state),t.power.setAttribute("aria-checked",String(a?.state==="on")),t.power.setAttribute("aria-label",sa(i,"Marche/arrêt","Power")+" · "+(a?.attributes?.friendly_name||l))),(!t.dragging||t.input.disabled)&&t.paint(r),t.input.setAttribute("aria-label",sa(i,"Luminosité","Brightness")+" · "+l),Q(t.button,i,e,n.entity,{...n,tap_action:n.tap_action??Un})}function ls(t,e,n){let i=e.mode||"light";if(i==="animation"){Yc(t,e,n);return}let a=i==="brightness"&&e.brightness_style==="graduated",r=Jc(t,"hue-"+i+(a?" graduated-control":"")),o=t.host;i==="brightness"?(r.control??=ed(r.card,o,a),la(r.control,o,e,n)):i==="scene_grid"?Qc(r,o,e,n):(r.tile??=os(r.card,i==="scene"?"scene":"light"),ss(r.tile,o,e,n)),Gc(r,e,n)}var cs=Symbol("signature-reaction-dispatched"),ca=Symbol("signature-reaction-is-current"),ds=t=>/\{[\{%#]/.test(t);function us(t,e,n,i,a){let r=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],h=[],m=new Map,p=new Set,y=k=>{let B=Number(k);return Number.isFinite(B)&&B>0?Math.min(B,86400)*1e3:0},b=()=>r.location.pathname+r.location.search+r.location.hash,g=k=>k===!0||k===1||["true","on","yes","1"].includes(String(k).trim().toLowerCase()),v=k=>typeof k=="string"?k.trim()||null:Number.isFinite(k)?k:null,_=(k,B)=>!B||Object.entries(B).every(([ee,Z])=>Z&&typeof Z=="object"&&!Array.isArray(Z)?_(k?.[ee],Z):JSON.stringify(k?.[ee])===JSON.stringify(Z)),S={capture:!0,passive:!0},E=!1,A,z=o.now(),C=!1,u,L,x=!1,P=k=>{let B=k.host,ee=B.hass??k.hass,Z=B._config??k.config;return B.isConnected&&!B.editMode&&!B.preview&&ee?.connection===t&&ee?.user?.id===e&&!!ee?.user?.is_admin===k.admin&&Z?.reactions===k.options},w=()=>{if(L&&P(L))return L;L=void 0;for(let k of c)if(P(k)){L=k;break}return L},M=()=>!E&&!C&&t.connected!==!1&&!!w(),N=(k,B)=>{k.warning!==B&&(k.warning=B,i.console.warn("Signature Reactions [règle "+k.number+"]: "+B))},j=k=>{if(k)try{Promise.resolve(k()).catch(()=>{})}catch{}},V=k=>{l(k.delayTimer),k.delayTimer=void 0,k.generation++;for(let B of[...p])B.entry===k&&B.cancel()},ae=(k,B,ee)=>{let Z=m.get(k);Z||(Z={active:!0,callbacks:new Set([ee])},m.set(k,Z),Promise.resolve(t.subscribeMessage(me=>{if(Z.active&&!E)for(let ze of Z.callbacks)ze(me)},B)).then(me=>{Z.active?Z.unsubscribe=me:j(me)}).catch(()=>{if(!(!Z.active||E))for(let me of d)me.subscription===k&&N(me,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),Z.callbacks.add(ee)},F=k=>{k.defaultPrevented||k.detail?.[cs]?.()},q=(k,B,ee)=>{let Z=w();if(!M()||!Z||!k?.action||k.action==="none"||k.action==="navigate"&&!le(k.navigation_path))return;let me={action:"tap",config:{entity:Z.config.entity,tap_action:k}},ze=b();me[ca]=()=>M()&&P(Z)&&b()===ze&&(!ee||ee()),B&&(me[cs]=B),Z.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:me}))},D=k=>typeof k=="string"?ds(k):k&&typeof k=="object"&&Object.values(k).some(D),X=async(k,B,ee,Z)=>{if(!Z)return B;let me=!1,ze=k.data,je=async Pe=>Array.isArray(Pe)?Promise.all(Pe.map(je)):Pe&&typeof Pe=="object"?Object.fromEntries(await Promise.all(Object.entries(Pe).map(async([We,_e])=>[We,await je(_e)]))):typeof Pe!="string"||!ds(Pe)?Pe:new Promise(We=>{let _e={active:!0,entry:k};p.add(_e);let st=$e=>{_e.active&&(_e.active=!1,l(_e.timer),p.delete(_e),j(_e.unsubscribe),We($e))};_e.cancel=()=>{me=!0,st(void 0)},_e.timer=s(_e.cancel,1e4),Promise.resolve(t.subscribeMessage($e=>{$e?.error||!M()||ee!==k.generation?_e.cancel():st($e?.result)},{type:"render_template",template:Pe,variables:{event:{data:ze},user_id:e},report_errors:!0})).then($e=>{_e.active?_e.unsubscribe=$e:j($e)}).catch(_e.cancel)}),Ge=await je(B);return me?(M()&&ee===k.generation&&N(k,"paramètre Jinja invalide ou indisponible ; action annulée."),null):Ge},se=()=>{u&&(l(u.timer),u=null)},J=()=>{for(let k of h)u&&(l(k.idleTimer),k.idleTimer=void 0),!k.idleTimer&&!k.idleFired&&!u&&!E&&(k.idleTimer=s(()=>{if(k.idleTimer=void 0,o.now()<z+k.idleAfter){J();return}M()&&(k.idleFired=!0,x=!0,I(k,{}))},Math.max(0,z+k.idleAfter-o.now())))},Y=()=>{let k=u;if(!(!k||!M())){if(se(),!k.expected||b()===k.expected){let B=k.entry.generation;q(k.action,void 0,()=>k.entry.generation===B)}z=o.now(),J()}},le=k=>{if(typeof k!="string"||!k||!/^(\/|\?|#)/.test(k)||k.startsWith("//"))return null;try{let B=new URL(k,r.location.href);return B.origin===r.location.origin?B.pathname+B.search+B.hash:null}catch{return null}},te=async k=>{if(!M())return;let{rule:B}=k,ee=k.generation,Z=await X(k,B.action,ee,k.actionTemplate),me=k.returnAfter||B.return_on_false,ze=me&&(B.return_mode==="action"||!!B.return_action),je=ze?await X(k,B.return_action,ee,k.returnTemplate):null;if(!M()||ee!==k.generation||!Z||ze&&!je)return;let Ge=Z.action==="navigate"?le(Z.navigation_path):null;if(Z.action==="navigate"&&!Ge){N(k,"destination interne invalide.");return}let Pe=me?u?.entry===k?u.origin:b():void 0,We=k.returnAfter,_e=()=>ee===k.generation;if(!me){q(Z,void 0,_e),z=o.now(),J();return}let st=!1;q(Z,()=>{if(st||!M()||ee!==k.generation)return;if(st=!0,!Ge&&!ze){N(k,"le retour précédent nécessite une action de navigation.");return}let $e=ze?je:{action:"navigate",navigation_path:Pe,navigation_replace:!0};se(),u={entry:k,origin:Pe,expected:Ge,action:$e,deadline:We?o.now()+We:0},We&&(u.timer=s(Y,We)),z=o.now(),J()},_e)},I=(k,B)=>{if(!M())return;V(k),k.data=B;let ee=k.generation,Z=k.delay;Z?k.delayTimer=s(()=>{k.generation===ee&&te(k)},Z):te(k)},$=(k,B)=>{if(B?.error){V(k),k.seeded=!1,k.initial=!1,N(k,"template invalide ; aucune action exécutée.");return}let ee=k.onChange?v(B?.result):g(B?.result),Z=ee!==null&&ee!==!1,me=k.value,ze=k.seeded,je=k.initial!==!1;k.initial=!1,(Z||!k.onChange)&&(k.value=ee),k.seeded=!0,M()&&(Z&&(ze?ee!==me:je&&k.rule.fire_on_load===!0)&&I(k,{}),Z||(V(k),k.rule.return_on_false&&u?.entry===k&&Y()))},H=()=>{M()&&u?.expected&&b()!==u.expected&&(se(),z=o.now(),J())},re=k=>{if(!(k.isTrusted===!1||!M())&&(z=o.now(),x)){x=!1;for(let B of h)B.idleFired=!1;J()}},ne=()=>{C=!0;for(let k of d)k.seeded=!1,k.initial=!1,V(k)},pe=()=>{C=!1;for(let k of d)k.seeded=!1;u?.deadline&&(l(u.timer),u.timer=s(Y,Math.max(0,u.deadline-o.now()))),z=o.now(),J()},oe=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],he={add(k){l(A),c.add(k),we&&k.host.addEventListener("hass-action",F),u?.deadline&&u.deadline<=o.now()&&(l(u.timer),u.timer=s(Y,0)),u||J()},remove(k,B){c.delete(k),we&&k.host.removeEventListener("hass-action",F),L===k&&(L=void 0),c.size||(l(A),B?he.dispose():A=s(()=>he.dispose(),2e4))},dispose(){if(!E){E=!0,l(A),se();for(let k of d)V(k),l(k.idleTimer);for(let k of m.values())k.active=!1,j(k.unsubscribe);for(let k of[...p])k.cancel();if(h.length)for(let k of oe)r.removeEventListener(k,re,S);we&&(r.removeEventListener("location-changed",H),r.removeEventListener("popstate",H),r.removeEventListener("hashchange",H)),t.removeEventListener?.("disconnected",ne),t.removeEventListener?.("ready",pe);for(let k of c)k.host.removeEventListener("hass-action",F);c.clear(),L=void 0,a()}}};for(let k of n){let B=k.trigger==="idle"?y(k.seconds):0,ee={rule:k,number:d.length+1,generation:0,seeded:!1,onChange:k.on_change===!0,delay:y(k.delay),returnAfter:y(k.return_after),idleAfter:B,actionTemplate:D(k.action),returnTemplate:D(k.return_action)};d.push(ee),k.trigger==="idle"&&h.push(ee)}let we=d.some(k=>k.returnAfter||k.rule.return_on_false),fe=!1;if(he.start=k=>{if(!(E||fe)){if(k.hass.user?.id!==e){he.dispose();return}fe=!0;for(let B of d)if(B.rule.trigger!=="idle"){if(B.rule.trigger==="template"){if(typeof B.rule.template!="string"||!B.rule.template.trim())continue;B.subscription="template:"+B.rule.template,ae(B.subscription,{type:"render_template",template:B.rule.template,variables:{user_id:e},report_errors:!0},ee=>$(B,ee));continue}k.hass.user?.is_admin&&(B.subscription="event:"+B.rule.event_type,ae(B.subscription,{type:"subscribe_events",event_type:B.rule.event_type},ee=>{M()&&w()?.hass.user?.is_admin&&_(ee?.data,B.rule.event_data)&&I(B,ee.data||{})}))}}},h.length)for(let k of oe)r.addEventListener(k,re,S);return we&&(r.addEventListener("location-changed",H),r.addEventListener("popstate",H),r.addEventListener("hashchange",H)),t.addEventListener?.("disconnected",ne),t.addEventListener?.("ready",pe),he}var ps=({root:t,lang:e,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=e.startsWith("fr"),o=r?"Code requis":"PIN required",s=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",o),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(w=>'<button type="button" data-digit="'+w+'">'+w+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let h=d.querySelector("form"),m=d.querySelector("input"),p=d.querySelector(".signature-pin-error"),y=d.querySelector("[data-reveal]"),b=d.querySelector("[data-clear]"),g=[...d.querySelectorAll("[data-digit]")],v=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=o,m.setAttribute("aria-label",s),m.placeholder=s,d.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),b.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),y.setAttribute("aria-label",c),v.setAttribute("aria-label",l),m.inputMode="none",m.readOnly=!0;let _=!1,S=!1,E=!1,A=()=>/^[0-9]+$/.test(m.value),z=()=>{m.disabled=y.disabled=_||S,g.forEach(w=>{w.disabled=_||S}),b.disabled=_||S||!m.value,v.disabled=_||S||!A()},C=()=>{m.type="password",y.setAttribute("aria-pressed","false"),y.setAttribute("aria-label",c)},u=()=>{E||(E=!0,m.value="",C(),d.open&&d.close(),d.remove(),a())},L=w=>{!_&&!S&&!E&&(m.value+=w,z(),m.focus())};g.forEach(w=>w.addEventListener("click",()=>L(w.dataset.digit))),b.addEventListener("click",()=>{m.value="",z(),m.focus()}),m.addEventListener("input",z),y.addEventListener("click",()=>{let w=m.type==="password";m.type=w?"text":"password",y.setAttribute("aria-pressed",String(w)),y.setAttribute("aria-label",w?r?"Masquer le code":"Hide PIN":c),m.focus()}),d.addEventListener("keydown",w=>{if(w.key==="Escape"){w.preventDefault(),w.stopPropagation(),u();return}_||S||w.ctrlKey||w.metaKey||w.altKey||(/^[0-9]$/.test(w.key)?(w.preventDefault(),L(w.key)):["Backspace","Delete"].includes(w.key)?(w.preventDefault(),m.value=w.key==="Delete"?"":m.value.slice(0,-1),z()):w.key==="Enter"&&w.target===m&&(w.preventDefault(),v.disabled||h.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",u);let x=w=>{let{left:M,right:N,top:j,bottom:V}=d.getBoundingClientRect();return w.target===d&&(w.clientX<M||w.clientX>N||w.clientY<j||w.clientY>V)},P=!1;d.addEventListener("pointerdown",w=>{P=x(w)}),d.addEventListener("pointercancel",()=>{P=!1}),d.addEventListener("click",w=>{let M=P&&x(w);P=!1,M&&(w.preventDefault(),w.stopPropagation(),u())}),d.addEventListener("cancel",w=>{w.preventDefault(),u()}),d.addEventListener("close",u),h.addEventListener("submit",async w=>{if(w.preventDefault(),E||_||S||!A()||!h.reportValidity())return;if(!n()){m.value="",p.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",p.hidden=!1,S=!0,z();return}_=!0,p.hidden=!0;let M=m.value;m.value="",C(),z();try{let N=await i(M);if(E)return;N?(p.textContent=N,p.hidden=!1):u()}catch{if(E)return;p.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",p.hidden=!1}finally{_=!1,E||(z(),m.focus())}}),z(),t.append(d);try{d.showModal(),m.focus()}catch{u()}return{dialog:d,dismiss:u}},da=`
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
`;var Ut=new WeakMap,ms=["hass-action","hass-more-info"];function hs(t,e,n){return!t||t.enabled===!1||Array.isArray(t.users)&&t.users.length&&e&&!t.users.includes(e)?!1:t.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(t.sub_buttons)||!t.sub_buttons.length||t.sub_buttons.some(i=>String(i)===String(n)))}function ua(t,e){let n=0,i=!0;for(let a=e;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===t)return{index:n,available:i&&t.isConnected};return{index:0,available:!1}}var td=[...new Set([...da.matchAll(/var\((--[\w-]+)/g)].map(t=>t[1]))];function nd(t){let e=document.createElement("div");e.style.display="contents";let n=getComputedStyle(t);for(let r of td)e.style.setProperty(r,n.getPropertyValue(r));let i=e.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=da,i.append(a),t.ownerDocument.body.append(e),{root:i,wrapper:e}}function id(t,e,n,i){let{host:a,options:r,user:o}=t,{index:s,available:l}=ua(a,e);if(!l)return;if(!hs(r,o,s))return n();if(t.pending){if(!t.pending.current||t.pending.current())return;t.pending.dismiss()}let{root:c,wrapper:d}=nd(a),h=t.hass.language||t.hass.locale?.language||"en",m=h.startsWith("fr"),p=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?Lt(String(r.code)):null),y={};return t.pending=y,new Promise((b,g)=>{let v=()=>{let E=ua(a,e);return Ut.get(a)===t&&t.pending===y&&E.available&&E.index===s&&(!i||i())&&(!a.hass||a.hass.user?.id===o&&a.hass.connection===t.connection)};y.current=v;let S=ps({root:c,lang:h,available:v,onDismiss:()=>{t.pending===y&&(t.pending=void 0),d.remove(),b()},onSubmit:E=>{if(typeof p!="string"||!/^[a-f0-9]{64}$/i.test(p))return m?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(Lt(E)!==p.toLowerCase())return m?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!v())return m?"Commande expirée.":"Action expired.";try{b(n())}catch(A){g(A)}}});y.dismiss=S.dismiss})}function pa(t){let e=Ut.get(t);if(e){Ut.delete(t),e.pending?.dismiss();for(let n of ms)t.removeEventListener(n,e.intercept,!0)}}function fs(t,e,n){let i=e.pin,a=Ut.get(t);if(a&&a.config===e&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(pa(t),!i||i.enabled===!1)return;let r=new WeakSet,o={host:t,options:i,config:e,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(r.delete(s))return;let l=s.composedPath()[0],{index:c}=ua(t,l);if(!hs(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let d=structuredClone(s.detail);if(d&&typeof d=="object")for(let h of Object.getOwnPropertySymbols(s.detail))d[h]=s.detail[h];id(o,l,()=>{let h=new CustomEvent(s.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});r.add(h),l.dispatchEvent(h)},d?.[ca])},Ut.set(t,o);for(let s of ms)t.addEventListener(s,o.intercept,!0)}var Gn=new WeakMap,gs=new WeakMap,bs=(t,e)=>!Array.isArray(t)||!t.length||t.includes(e);function ma(t){return Array.isArray(t)?t.map(ma):t&&typeof t=="object"?Object.fromEntries(Object.keys(t).sort().map(e=>[e,ma(t[e])])):t}function ad(t,e,n){let i=new Map;for(let a of Array.isArray(t.rules)?t.rules:[]){if(!a||a.enabled===!1||!bs(a.users,e)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:o,users:s,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(ma(c));i.has(d)||i.set(d,c)}return i}function ha(t,e){let n=Gn.get(t);n&&(Gn.delete(t),n.session?.remove(n,e))}function ys(t){ha(t,!1)}function xs(t,e,n){let i=e?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,o=n?.connection;if(!t.isConnected||t.editMode||t.preview||!i||i.enabled===!1||!a||!o||!bs(i.users,a)){ha(t,!0);return}let s=Gn.get(t);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.options===i){s.config=e,s.hass=n;return}let l=ad(i,a,r),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.signature===c){Object.assign(s,{config:e,options:i,hass:n});return}ha(t,!0);let d={host:t,hass:n,config:e,options:i,user:a,admin:r,connection:o,signature:c};if(Gn.set(t,d),!l.size)return;let h=gs.get(o);h||gs.set(o,h=new Map);let m=JSON.stringify([a,c]),p=h.get(m);if(!p){let y=t.ownerDocument?.defaultView||window;p=us(o,a,[...l.values()],y,()=>{h.get(m)===p&&h.delete(m)}),h.set(m,p)}d.session=p,p.add(d),p.start(d)}var rd={compact:cn,square:xr,thermostat:Da,cover:Va,humidifier:Ga,printer:sr,gauge:mr,details:gr,activities:Mr,room:Jr,panel:Gr,header:Oo,navigation:Do,weather:Vo,wind_rose:Jo,flow:ts,hue:ls},od={compact:dn,thermostat:Wa,cover:Ha,humidifier:Ya,printer:lr,activities:Er,room:zn,panel:zn,header:qn,navigation:qn,weather:$o,wind_rose:Uo,flow:oa,hue:Jn},sd=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t);function ld(t,e){let n=["header","navigation"].includes(e)?na(t):void 0,i=new Set([...ge(t),...Qt(t,n)]),a=new Set,r=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(r=!0),s.condition==="screen"&&typeof s.media_query=="string"&&a.add(s.media_query);for(let[l,c]of Object.entries(s))["pin","reactions"].includes(l)||(sd(c)?i.add(c):typeof c=="object"&&o(c))}}return o(t),{ids:[...i],queries:a,location:r}}var fa=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(e,n=[],i=[]){return Sa(this.kind,e,n,i)}setConfig(e){let n=this.constructor.kind;Zt(e,n),e=Xt(e,n),this._stop(),this._config=e,this._fields=Nr(e),this._watch=ld(e,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(e){this._editMode!==e&&(this._editMode=e,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(e){this._preview!==e&&(this._preview=e,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(e){this._hass=e,this._schedule()}getCardSize(){let e=this.constructor.kind;if(e==="compact"&&this._config?.compact_mode==="metrics")return 2;if(e==="humidifier")return this._config?.light_entity?4:2;if(e==="hue"&&this._config?.mode==="scene_grid")return Math.max(1,Math.ceil((this._config.items?.length??0)/2));if(e==="printer"){let n=this._config??{},{pause:i,resume:a,stop:r}=Bt(this._hass?.entities,n.entity);return 1+(n.camera_entity?4:0)+(n.progress_entity||n.remaining_time_entity||n.end_time_entity||n.layer_entity||n.total_layers_entity||n.stage_entity||n.filament_weight_entity?1:0)+(n.nozzle_entity||n.bed_entity||n.chamber_entity?2:0)+Math.ceil((n.ams_tray_entities?.length??0)/2)+(n.pause_action||n.resume_action||n.stop_action||!n.camera_entity&&n.light_entity||i||a||r?1:0)+(n.sections?.length??0)}return e==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):e==="gauge"?4+(this._config?.sections?.length??0):e==="details"?1+(this._config?.sections?.length??0):e==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[e]??1}getGridOptions(){return za(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),ys(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let e of this._listeners)e();this._listeners=[],od[this.constructor.kind]?.(this.shadowRoot),pa(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let e=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==e.connection;if(r){this._stop(),this._connection=e.connection,this._templates=Tr(this._config,this._fields,e.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0;let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(wa(this._config,e.connection,o));for(let s of this._watch.queries){let l=matchMedia(s);l.addEventListener("change",o),this._listeners.push(()=>l.removeEventListener("change",o))}}fs(this,this._config,e),xs(this,this._config,e),!(!r&&!a&&i&&e.connection===i.connection&&e.language===i.language&&e.locale===i.locale&&e.themes===i.themes&&e.user===i.user&&e.entities===i.entities&&e.config===i.config&&e.localize===i.localize&&(!this._watch.location||e.states===i.states)&&this._watch.ids.every(o=>e.states[o]===i.states[o])&&(n!=="printer"||Object.values(Bt(e.entities,this._renderConfig?.entity)).every(o=>e.states[o]===i.states[o])))&&(this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&li(this._config,this._renderConfig)),this._last=e,rd[n](this.shadowRoot,this._renderConfig,e,this._config))}},vs=window.customCards??=[],ws=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[t,[e,n,i,a]]of Object.entries(Pt)){let r=ei(t);customElements.get(r)||customElements.define(r,class extends fa{static kind=t}),vs.some(o=>o.type===r)||vs.push({type:r,get name(){return"Signature "+(ws()?e:n)},get description(){return ws()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
