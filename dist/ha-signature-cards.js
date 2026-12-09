/*! Signature Cards v6.21.0 | GPL-3.0-only */
var sa={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function U(t,e="var(--blue-color, #2196f3)"){if(typeof t!="string"||!t.trim())return e;let n=t.trim(),i=n.toLowerCase();return Object.hasOwn(sa,i)?`var(--${i}-color, ${sa[i]})`:globalThis.CSS?.supports("color",n)?n:e}function V(t){if(typeof t!="number"&&(typeof t!="string"||!t.trim()))return null;let e=Number(t);return Number.isFinite(e)?e:null}function ns(t){if(typeof t!="string")return null;let e=t.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(e)return e.length===3&&(e=Array.from(e,a=>a+a).join("")),e.match(/../g).map(a=>Number.parseInt(a,16));let n=t.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}function is(t,e){if(t?.enabled===!1||!Array.isArray(t?.values))return null;let n=[];for(let o of t.values){let s=V(o?.value),l=ns(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=V(e);if(i===null)return"var(--secondary-text-color, #888)";let a=o=>`rgb(${o.join(", ")})`,r=n[0];for(let o of n.slice(1)){if(i<=o.at){if(t.transition==="hard"||i<=r.at)return a(r.rgb);let s=(i-r.at)/(o.at-r.at);return a(r.rgb.map((l,c)=>Math.round(l+s*(o.rgb[c]-l))))}r=o}return a(r.rgb)}function Kt(t,e){let n=e==="compact"||e==="hue"&&t.mode==="animation",i=t.icon_opacity_unavailable,a=i===.4||i==="0.4",r=n&&t.value_style==="button"&&t.value_background===!1,o=n&&t.secondary_swatch_attribute==="color"&&t.secondary_swatch_empty_attribute==="empty";if(!a&&!r&&!o&&!(n&&Object.hasOwn(t,"icon_rgb_outline")))return t;let s={...t};return a&&(s.dim_unavailable_icon??=!0,delete s.icon_opacity_unavailable),r&&(s.value_style="button_flat",delete s.value_background),o&&(s.show_spool_color??=!0,delete s.secondary_swatch_attribute,delete s.secondary_swatch_empty_attribute),n&&delete s.icon_rgb_outline,s}function je(t,e,n,i){let a=n.states?.[i],r=e.color_thresholds,s=n.states?.[r?.entity||i]?.state,l=is(r,s),c=U(e.color),d=l||U(e.background||e.color);t.style.color=l||U(e.icon_color,c),t.style.backgroundColor=l&&r.background===!1||e.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let h=!a||["unknown","unavailable"].includes(a.state),p=V(e.icon_opacity);i&&h&&(e.dim_unavailable_icon===!0?p=.4:e.dim_unavailable_icon==null&&(p=V(e.icon_opacity_unavailable)??p)),t.style.opacity=p===null?"":String(Math.max(0,Math.min(1,p)))}function Ut(t){let e=t?.attributes?.supported_color_modes;return Array.isArray(e)&&e.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function st(t,e=!0){let n=t?.attributes?.rgb_color;return t?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!e||Ut(t))?n:void 0}function la(t){let e=i=>i.reduce((a,r,o)=>{let s=r/255,l=s<=.04045?s/12.92:((s+.055)/1.055)**2.4;return a+l*[.2126,.7152,.0722][o]},0),n=e(t);return[255,28].some(i=>{let a=e(t.map(r=>r*.16+i*.84));return(Math.max(n,a)+.05)/(Math.min(n,a)+.05)<3.05})}function as(t,e){return(Array.isArray(e)?e:[e]).flatMap(i=>{let a=typeof i=="string"&&t.states?.[i];return a?[i,a.state]:[i]})}function Hn(t,e){let n=t.states?.[e]?.state??e;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var rs=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function lt(t){return typeof t?.condition=="string"&&(!rs.has(t.condition)||t.condition==="numeric_state"&&typeof t.value_template=="string")}function ct(t,e){if(t.condition==="time"&&Array.isArray(t.weekdays)){let{weekdays:d,...h}=t;return d.length&&(h.weekday=d),h}if(t.condition!=="numeric_state"||typeof t.value_template!="string")return t;let{entity:n,entity_id:i,value_template:a,...r}=t,o=i??n??e,l="{% set value = "+(t.attribute?"state.attributes.get("+JSON.stringify(t.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=d=>({...r,entity_id:d,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function os(t){return t.includes(!1)?!1:t.includes(void 0)?void 0:!0}function ss(t){return t.includes(!0)?!0:t.includes(void 0)?void 0:!1}function Kn(t,e,n,i){if(!e||typeof e!="object")return;if(e.enabled===!1)return!0;let a=e.condition??"state";if(lt(e))return i?i(e):ls(t.connection,e,n);if(["and","or","not"].includes(a)){if(!Array.isArray(e.conditions))return;let o=e.conditions.filter(l=>l?.enabled!==!1).map(l=>Kn(t,l,n,i));if(a==="and")return os(o);let s=ss(o);return a==="not"&&s!==void 0?!s:s}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(e.users)&&e.users.includes(t.user?.id);if(a==="screen")return typeof e.media_query=="string"&&!!globalThis.matchMedia?.(e.media_query).matches;if(a==="location"){let o=t.user?.id,s=o&&Object.values(t.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(e.locations)&&e.locations.includes(s.state)}let r=e.entity??e.entity_id??n;if(a==="state"){if(typeof r!="string")return;let o=t.states?.[r],s=o&&e.attribute?o.attributes?.[e.attribute]:o?.state??"unavailable";if(e.state==null&&e.state_not==null)return;let l=as(t,e.state??e.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return e.state!=null?l:!l}if(a==="numeric_state"){if(e.above==null&&e.below==null)return;let o=e.below==null?1/0:Hn(t,e.below),s=e.above==null?-1/0:Hn(t,e.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=t.states?.[l],d=Hn(t,e.attribute?c?.attributes?.[e.attribute]:c?.state);return Number.isFinite(d)&&d>s&&d<o})}}function Fe(t,e,n,i){return e==null?!0:Array.isArray(e)?e.every(a=>Kn(t,a,n,i)===!0):typeof e=="object"&&Kn(t,e,n,i)===!0}var Un=new WeakMap;function ls(t,e,n){return Un.get(t)?.get(JSON.stringify(ct(e,n)))?.result}function ca(t,e,n){if(!e?.subscribeMessage)return()=>{};let i=Un.get(e);i||Un.set(e,i=new Map);let a=new Set;function r(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(p=>r(p,l));return}if(!lt(s)){r(s.conditions,l);return}let c=ct(s,l),d=JSON.stringify(c);if(a.has(d))return;a.add(d);let h=i.get(d);h||(h={listeners:new Set},i.set(d,h),h.subscription=Promise.resolve().then(()=>e.subscribeMessage(p=>{if(!(typeof p.result!="boolean"||h.result===p.result)){h.result=p.result;for(let m of h.listeners)m()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),h.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(d=>o(d,l));return}let c=s.entity||l;r(s.visibility,c)}for(let s of["sub_buttons","information"])o(t[s],t.entity);return()=>{for(let s of a){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function f(t,e,n){let i=document.createElement(t);return e&&(i.className=e),t==="button"&&(i.type="button"),n?.append(i),i}function P(t,e){let n=String(e??"");t.textContent!==n&&(t.textContent=n)}function nt(t,e){let n=t.root.host;(e?!t.ownsHidden:n.hidden)||(t.ownsHidden=!e,n.hidden=!e,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:e},bubbles:!0,composed:!0})))}var Lt={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],printer:["Imprimante 3D","3D Printer","Caméra, progression, températures et filaments AMS.","Camera, progress, temperatures, and AMS filaments."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},Jn=t=>"signature-"+t.replaceAll("_","-"),cs=new Map(Object.keys(Lt).map(t=>["custom:"+Jn(t),t])),Se=t=>cs.get(t?.type),Mt={thermostat:"climate",cover:"cover",humidifier:"humidifier",printer:"sensor"},Be=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t);function da(t,e,n=[],i=[]){let a=e?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(Be),o=c=>r.find(d=>d.startsWith(c+".")),s=c=>r.find(d=>a[d]?.attributes?.device_class===c),l=(c,d="entity")=>c?{[d]:c}:{};if(t==="printer")return l(r.find(c=>c.startsWith("sensor.")&&/_print_status$/.test(c)));if(Mt[t])return l(o(Mt[t]));switch(t){case"compact":return l(n.find(Be)??o("sensor")??r[0]);case"gauge":return l(r.find(c=>{let d=a[c]?.state;return typeof d=="string"&&d.trim()&&Number.isFinite(Number(d))})??o("sensor")??r[0]);case"details":{let c=o("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(o("sensor")??r[0]);case"room":return{...l(s("temperature"),"temperature_entity"),...l(s("humidity"),"humidity_entity")};case"activities":{let c=o("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:e?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(o("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(o("light"))}}function Gn(t){return t?.entity?Be(t.entity):!!(t?.name&&t.tap_action)}function Jt(t,e=Se(t)){let n=Se(t);if(!n||n!==e)throw Error("Signature Cards: invalid card type.");if(t.entity&&!Be(t.entity))throw Error("Signature Cards: invalid entity.");let i=Mt[n];if(i&&t.entity&&!t.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="humidifier"&&t.light_entity&&(!Be(t.light_entity)||!t.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(n==="printer"){for(let[a,r]of[["camera_entity",/^(camera|image)\.[a-z0-9_]+$/],["light_entity",/^light\.[a-z0-9_]+$/]])if(t[a]&&!r.test(t[a]))throw Error(`Signature Cards: invalid printer ${a}.`);if(t.ams_tray_entities!=null&&(!Array.isArray(t.ams_tray_entities)||!t.ams_tray_entities.every(Be)))throw Error("Signature Cards: AMS trays must be a list of entities.")}if(["thermostat","cover"].includes(n)&&t.automation_entity&&!Be(t.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(n==="thermostat"){if(t.mode_entity&&!Be(t.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(t.climate_controls!=null&&typeof t.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(t.mode_buttons!=null&&(!Array.isArray(t.mode_buttons)||t.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:o,badge:s}=t;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(o!=null&&(!Array.isArray(o)||o.length>3||o.some(l=>!Be(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(s?.entity&&!Be(s.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details","printer"].includes(n)&&t.sections!=null&&(!Array.isArray(t.sections)||t.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!Gn(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(t.range){let{entity:a,min:r,max:o,step:s=1,end_value:l}=t.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,o,s].every(Number.isFinite)||s<=0||r>=o||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((o-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="activities"&&(!Array.isArray(t.items)||t.items.some(a=>!Be(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&t.items&&!Array.isArray(t.items))throw Error("Signature Cards: navigation items must be a list.")}function ua(t,e={}){return t==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(t)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details","printer"].includes(t)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:t==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:t==="panel"&&e.variant==="room_header"&&!e.entity?.startsWith("media_player.")?{columns:"full",rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:t==="compact"&&!(e.compact_mode==="metrics"||e.commands_only||e.range||e.multiline||e.control_layout==="stacked"||e.sub_button_layout==="below"||Array.isArray(e.sub_buttons)&&e.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||t==="activities"||t==="weather"&&(e.presentation??"strip")==="strip"?1:"auto",min_columns:t==="activities"?4:3,min_rows:1}}var ds=/^[a-z0-9_]+\.[a-z0-9_]+$/,us=/^(entity|entity_id|entities|entity_ids|primary|secondary|value_secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,ps={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},ms={active:"mdi:exclamation",pending:"mdi:clock-outline"},hs={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},Zn="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",Qn=new WeakMap,pa=new WeakMap,Yn=new WeakMap;function ti(t){return typeof t=="string"&&ds.test(t)}function fe(t){if(!t||typeof t!="object")return[];let e=Qn.get(t);if(e)return e;let n=new Set;function i(r){ti(r)&&n.add(r)}function a(r,o){if(typeof r=="string"){if(us.test(o)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let s of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(r))for(let s of r)a(s,o);else if(r&&typeof r=="object")for(let[s,l]of Object.entries(r))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(s)||a(l,s)}return i(t.entity),a(t,""),e=Object.freeze([...n]),Qn.set(t,e),e}function ei(t,e){let n=t?.sensors?.[e];return ti(n)?n:ps[e]}function Nt(t,e){if(e===void 0)return t;if(!e||typeof e!="object")return e;let n={...t,...e};for(let i of["sensors","colors","icons","entities"])t?.[i]&&e[i]&&(n[i]={...t[i],...e[i]});return n}function Gt(t,e){let n=t?.alert_manager,i=Se(t),a=e??(i==="activities"&&Array.isArray(t.items)?t.items:void 0),r=a?a.map(s=>Nt(n,s?.alert_manager)):[];(!a||i==="header")&&r.push(n);let o=new Set;for(let s of r)s!==!1&&(o.add(ei(s,"active")),o.add(ei(s,"pending")));return[...o]}var ma={records:new Map,truncated:!1};function fs(t,e,n){let i=e.states?.[n],a=t.get(n);if(!i)return t.delete(n),ma;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return t.delete(n),ma;let o=i.attributes?.alerts_revision;if(o!=null&&a?.revision===o&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let h of l){if(typeof h?.id!="string"||!ti(h.entity_id))continue;let[p,m]=h.id.split(":");if(!p||!m)continue;let x=p==="rule"?null:p,y={id:h.id,pack:x,rule:x?null:m},g=s.get(h.entity_id);g?g.push(y):s.set(h.entity_id,[y])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:s,truncated:c};return t.set(n,{source:i,revision:o,count:r,index:d}),d}function Xn(t,e){return t!=null&&Object.hasOwn(t,e)?t[e]:void 0}function gs(t,e,n,i){let a=Xn(n?.entities,e);if(a?.exclude===!0)return null;let r=null;for(let l of t){if(Array.isArray(a?.exclude)&&a.exclude.includes(l.pack??l.rule))continue;let c,d;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(a?.packs||{},l.pack))continue;c=Xn(n?.packs,l.pack),d=Xn(a?.packs,l.pack)}let h=[d,a,c,n];i==="pending"&&h.find(p=>p?.ignore_pending!=null)?.ignore_pending===!0||(!r||l.id<r.record.id)&&(r={record:l,policies:h})}if(!r)return null;let o=hs[i],s=ms[i];for(let l of r.policies.reverse()){o=U(l?.colors?.[i],o);let c=l?.icons?.[i];typeof c=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(c)&&(s=c)}return{id:r.record.id,entity:e,state:i,icon:s,color:o}}function Yt(t,e,n=fe(e)){let i=e?.alert_manager;if(i===!1||!n.length||!t)return null;let a=t.connection||t,r=pa.get(a);r||pa.set(a,r=new Map);let o=!1;for(let s of["active","pending"]){let l=fs(r,t,ei(i,s));o||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let h=gs(d,c,i,s);if(h)return{...h,truncated:o}}}return null}function me(t,e,n){if(e?.alert_manager?.show_badge===!1)return null;let i=Yt(t,e,n);if(!i)return null;let a=(t.locale?.language||t.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",r),o.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${Zn})`,o.style.boxShadow=`0 0 0 2px ${Zn}`,o.style.color=e?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function ke(t,e,n,i){let a=n?.alert_manager?.color_card===!0?Yt(e,n,i):null,r=Yn.get(t);if(!a){r&&t.style.backgroundColor===r.applied&&(t.style.backgroundColor=r.original),Yn.delete(t);return}let o=r&&t.style.backgroundColor===r.applied?r.original:t.style.backgroundColor;t.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${Zn})`,Yn.set(t,{original:o,applied:t.style.backgroundColor})}function ni(t,e){!t||!e||typeof t!="object"||typeof e!="object"||(Qn.set(e,Object.freeze([...new Set([...fe(t),...fe(e)])])),Array.isArray(t.items)&&t.items.forEach((n,i)=>ni(n,e.items?.[i])))}function Me(t,e,n){let i=t?.states?.[e];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":t.formatEntityAttributeValue?.(i,n)??String(a)}return typeof t.formatEntityState=="function"?t.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function K(t){let e=document.createElement("ha-icon");return e.icon=t,e.setAttribute("aria-hidden","true"),e}function dt(t){if(typeof t!="string"||!t.trim()||/[\u0000-\u001f]/.test(t))return null;try{let e=new URL(t,document.baseURI);return/^(https?:)$/.test(e.protocol)?e.href:null}catch{return null}}function ha(t,e,n){let i=t?.states?.[e];if(n.icon||i?.attributes.icon||!i)return K(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=t,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}function qe(t,e,n={}){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=t?.themes?.darkMode,o=r==null?null:r?a.image_dark:a.image_light,s=t?.states?.[e]?.attributes.entity_picture,l=a.media_artwork===!0&&dt(s),c=l||dt(o)||dt(a.image)||!i&&!n.icon&&dt(s);if(!c)return ha(t,e,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),h=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),p=r?a.index_dark??a.index:a.index,m=Number(p??0),x=!l&&(d>1||h>1);if(x&&(!Number.isInteger(m)||m<0||m>=h*d||p==="")){let v=document.createElement("span");return v.dataset.artwork="empty",v.setAttribute("aria-hidden","true"),v}let y=document.createElement("img");y.alt="",y.draggable=!1,y.decoding="async";let g=document.createElement("span");if(g.dataset.artwork=x?"atlas":"image",g.setAttribute("aria-hidden","true"),g.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",y.addEventListener("error",()=>g.replaceChildren(ha(t,e,n)),{once:!0}),x){let v=(k,A)=>A===1?0:Math.max(-50,Math.min(50,Number(k)||0));y.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(y.style,{width:d*100+"%",height:h*100+"%",left:-(m%d*100+v(a.offset_x,d))+"%",top:-(Math.floor(m/d)*100+v(r?a.offset_y_dark??a.offset_y:a.offset_y,h))+"%"})}else y.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return y.src=c,g.append(y),g}function xe(t,e,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===e?a:e).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var ii=new WeakMap;function Z(t,e,n,i,a={}){let r=ii.get(t);if(r){Object.assign(r,{hass:e,host:n,entityId:i,config:a});return}let o={hass:e,host:n,entityId:i,config:a};ii.set(t,o);let s,l,c,d=!1,h=!1,p=g=>{let v=o.config[g+"_action"];return v&&v!=="none"&&v.action!=="none"},m=g=>{t.isConnected&&xe(o.hass,o.host,o.entityId,o.config[g+"_action"],t)},x=g=>{for(let v of g.composedPath()){if(v===t)break;if(v?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||ii.has(v))return!0}return!1},y=()=>{clearTimeout(s),c=null};t.addEventListener("pointerdown",g=>{x(g)||g.button!==0||g.isPrimary===!1||(y(),h=d=!1,c=[g.clientX,g.clientY],p("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,d=!0,m("hold")},500)))}),t.addEventListener("pointermove",g=>{c&&Math.hypot(g.clientX-c[0],g.clientY-c[1])>8&&(h=!0,y())});for(let g of["pointercancel","pointerleave"])t.addEventListener(g,()=>{c&&(h=!0),y()});t.addEventListener("pointerup",y),t.addEventListener("contextmenu",g=>{!x(g)&&p("hold")&&g.preventDefault()}),t.addEventListener("click",g=>{if(!x(g)){if(g.stopPropagation(),d||h){d=h=!1;return}if(!p("double_tap")||g.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),t.tagName!=="BUTTON"&&t.tagName!=="A"&&(t.hasAttribute("role")||t.setAttribute("role","button"),t.hasAttribute("tabindex")||(t.tabIndex=0),t.addEventListener("keydown",g=>{!x(g)&&!g.repeat&&(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),g.stopPropagation(),m("tap"))}))}var ut=`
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
`,bs=t=>t;function xs(t,e=f("button","select-face")){let n=!e.firstChild,i=n?f("span","selector-icon",e):null,a=n?f("span","caption",e):null,r=K("mdi:chevron-down");r.className="chevron",e.append(r),e.slot="trigger";let o=f("div","sub selector"),s=f("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(e);let l=f("select","selector-fallback",o),c=[],d,h,p,m=[],x;function y(v,k){l.disabled||v===p||!c.includes(v)||t(v,k)}s.addEventListener("wa-select",v=>y(v.detail?.item?.value,e)),l.addEventListener("change",()=>{let v=l.value;l.value=p,y(v,l)});function g({values:v,value:k,label:A,caption:M,glyph:S,disabled:C=!1,optionLabel:E=bs}){c=v;let u=JSON.stringify(c);if(u!==d||E!==h){for(let N of m)N.remove();m=c.map(N=>{let b=f("ha-dropdown-item");return b.setAttribute("value",N),P(b,E(N)),b}),s.append(...m),l.replaceChildren(...c.map(N=>new Option(E(N),N))),d=u,h=E}p=k,l.value=p;for(let N of m)N.toggleAttribute("selected",N.getAttribute("value")===p);l.disabled=e.disabled=C||!c.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",A),e.setAttribute("aria-label",A),e.title=A,e.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(P(a,M),S!==x&&(i.replaceChildren(...S?[K(S)]:[]),x=S),i.hidden=!S)}return{el:o,face:e,chevron:r,select:l,update:g}}function Ge(t,e,n){let i,a=xs((r,o)=>{let{hass:s,id:l,domain:c,media:d}=i;xe(s,t,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:r}:{option:r}},o)},e);return{...a,update(r,o,s,l=!1,c={}){let d=o?.split(".")[0],h=d==="media_player",p=r.states?.[o],m=p?.attributes?.[h?"source_list":"options"],x=Array.isArray(m)?m:[],y=(h?p?.attributes?.source:p?.state)??"",g=s||p?.attributes?.friendly_name||o||"—",v=n?x.includes(y)?n(y):"—":h?y:p&&Me(r,o);i={hass:r,id:o,domain:d,media:h},a.update({values:x,value:y,label:g,optionLabel:n,caption:c.show_state===!1?c.name:v||c.name||g,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(p?.state)})}}}var ys=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function Ce(t,e,n,i,a=!1){let r=t.states?.[e],o=n?r?.attributes?.[n]:r?.state,s=V(o),l=s!==null,c=l&&!n?String(r?.attributes?.unit_of_measurement??""):"";if(l&&Number.isInteger(i)&&i>=0&&i<=6){let m=new Intl.NumberFormat(t.locale?.language||t.language,{maximumFractionDigits:i,minimumFractionDigits:a?i:0}).format(s);return{value:m,unit:c,text:c?`${m} ${c}`:m,numeric:l}}let d=String(Me(t,e,n)??"—"),h=c&&d.endsWith(c)?d.slice(0,-c.length).trimEnd():d,p=c&&!d.endsWith(c)?`${d} ${c}`:d;return{value:h,unit:c,text:p,numeric:l}}function Ye(t,e,n){let i=Ce(t,e,n.attribute,n.precision,n.fixed_precision);return n.numeric_only&&!i.numeric?"—":i.text}function De(t,e,n){if(e==null)return{text:"",entity:void 0};if(typeof e!="object"){let r=String(e);return ys.test(r)?{text:Ce(t,r).text,entity:r}:{text:r}}let i=e.entity||n;return{text:e.text==null?Ce(t,i).text:String(e.text),entity:i}}var vs=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),ws={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Xt(t){let e=t.entity?.split(".")[0],n=ws[e]||(vs.has(e)?"toggle":"none");return t.controls===!1?"none":e==="humidifier"&&t.controls==="humidity"?"humidity":t.controls?t.controls===n?n:"none":n}function ri(t,e="°C"){if(!Zt(t))return null;let n=t.attributes;return si(t,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(e==="°F"?1:.5))}function _s(t,e=!1,n="°C"){let i=t?.attributes||{},a=e?ri(t,n):si(t,t?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function oi(t){let e=t?.attributes||{};return si(t,e.humidity,e.min_humidity??0,e.max_humidity??100,e.target_humidity_step??1)}function si(t,e,n,i,a){let[r,o,s,l]=[e,n,i,a].map(V);if([r,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(t?.state))return null;let c=d=>Math.min(s,Math.max(o,Number((r+d*l).toFixed(10))));return{value:r,min:o,max:s,step:l,down:c(-1),up:c(1)}}function Zt(t){let e=t?.attributes?.supported_features;return e==null?t?.attributes?.temperature!=null:e&1?!(t?.state==="heat_cool"&&e&2):!1}function Tt(t,e,n){return(t.locale?.language||t.language||"").startsWith("fr")?e:n}function pt(t,e){t.setAttribute("aria-label",e),t.title=e}function ai(t,e="control"){let n=document.createElement("button");return n.type="button",n.className=e,t.append(n),n}function Oe(t,e){return!!((t?.attributes?.supported_features||0)&e)}function Qt(t,e,n){let i=e.entity,a=i?.split(".")[0],r=Xt(e),o=[],s,l,c,d,h,p=()=>xe(s,n,i,{action:"more-info"}),m=(g,v={})=>xe(s,n,i,{action:"perform-action",perform_action:`${a}.${g}`,target:{entity_id:i},data:v}),x=g=>{s=g,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let v of o)v();t.hidden=![...t.children].some(v=>!v.hidden)};function y(g,v,k,A,M,S){let C=ai(t);return C.append(K(g)),C.addEventListener("click",A),o.push(()=>{pt(C,Tt(s,v,k)),C.hidden=S?!S():!1,C.disabled=c||(M?!M():!1)}),C}if(r==="toggle"){let g=ai(t,"switch");g.setAttribute("role","switch"),g.addEventListener("click",()=>xe(s,n,i,{action:"toggle"})),o.push(()=>{pt(g,l?.attributes?.friendly_name||e.name||i),g.setAttribute("aria-checked",String(l?.state==="on")),g.disabled=c})}else if(["number","climate","humidity"].includes(r)){let M=function(E){if(d||!h||h[E]===h.value)return;d={before:h.value,timer:setTimeout(()=>{d=void 0,x(s)},5e3)};let u=h[E];x(s),m(`set_${k}`,{[k]:u})},g=r==="climate",v=r==="humidity",k=g?"temperature":v?"humidity":"value",A=()=>v?"%":g?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{h=v?oi(l):_s(l,g,A()),d&&d.before!==h?.value&&(clearTimeout(d.timer),d=void 0)});let S=()=>v?l?.attributes?.humidity!=null:!g||Zt(l);y("mdi:minus","Diminuer","Decrease",()=>M("down"),()=>h&&h.down!==h.value&&!d,S);let C=ai(t);C.addEventListener("click",p),o.push(()=>{C.hidden=!S();let E=h?.value;C.textContent=E==null?"—":`${new Intl.NumberFormat(s.locale?.language||s.language,{maximumFractionDigits:10}).format(E)}${A()?` ${A()}`:""}`,pt(C,`${Tt(s,"Détails","Details")} · ${C.textContent}`)}),y("mdi:plus","Augmenter","Increase",()=>M("up"),()=>h&&h.up!==h.value&&!d,S)}else if(r==="cover"){let v=function(k){if(l?.attributes?.assumed_state)return!0;let A=V(l?.attributes?.current_position);return k?l?.state!=="opening"&&(A===null?l?.state!=="open":A<100):l?.state!=="closing"&&(A===null?l?.state!=="closed":A>0)},g=k=>Oe(l,k);y("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>v(!0),()=>g(1)),y("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>g(8)),y("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>v(!1),()=>g(2))}else if(r==="media"){let g=()=>l?.state==="playing",v=()=>["off","standby"].includes(l?.state),k=e.hide||{},A=()=>v()?"turn_on":"turn_off";y("mdi:power","Marche / arrêt","Power",()=>m(A()),null,()=>!k.power_button&&Oe(l,v()?128:256)),y("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!v(),()=>!k.previous_button&&Oe(l,16)),y("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!v(),()=>!k.next_button&&Oe(l,32));let M=()=>g()?Oe(l,1)?"media_pause":"media_stop":"media_play",S=y("mdi:play","Lecture","Play",()=>m(M()),()=>!v(),()=>!k.play_pause_button&&Oe(l,g()?4097:16384));o.push(()=>{let N=M(),b={media_pause:"pause",media_stop:"stop",media_play:"play"}[N];S.firstChild.icon=`mdi:${b}`;let T=N==="media_stop"?Tt(s,"Arrêter","Stop"):g()?"Pause":Tt(s,"Lecture","Play");pt(S,T)});let C=y("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!v(),()=>!k.volume_button&&Oe(l,8));o.push(()=>{let N=l?.attributes?.is_volume_muted===!0;C.firstChild.icon=N?"mdi:volume-off":"mdi:volume-high",C.setAttribute("aria-pressed",String(N)),N&&pt(C,Tt(s,"Rétablir le son","Unmute"))});let E=()=>!k.volume_button&&Oe(l,1024)&&!Oe(l,4);y("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!v(),E),y("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!v(),E);let u=document.createElement("input");u.type="range",u.min="0",u.max="100",u.step="1",t.append(u),u.addEventListener("change",()=>{m("volume_set",{volume_level:Number(u.value)/100})===!1&&(u.value=String(Math.round((V(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let N=V(l?.attributes?.volume_level);u.hidden=k.volume_button===!0||!Oe(l,4),u.disabled=c||v()||N===null,u.matches(":active")||(u.value=String(Math.round((N??0)*100))),pt(u,"Volume"),u.setAttribute("aria-valuetext",`${u.value} %`)})}else if(r==="select"){let g=Ge(n);t.append(g.el),o.push(()=>g.update(s,i,e.name,c,{...e,show_state:!0}))}return{update:x,dispose(){clearTimeout(d?.timer)}}}function fa(t,e,n){let{entity:i,min:a,max:r,step:o=1,end_value:s,unit:l=""}=e,c=f("div","range",t),d=U(e.color,"");d&&c.style.setProperty("--range-accent",d);let h=f("output","range-value",c),p=f("input","range-input",c),m=f("span","range-error",c);m.hidden=!0,m.setAttribute("role","alert"),p.type="range",p.min=a,p.max=s==null?r:r+o,p.step=o;let x,y,g=!1,v;function k(S){let C=S==null?"—":S===s?s:[S,l].filter(E=>E!=="").join(" ");c.style.setProperty("--range-fill",(Number(p.value)-a)/(Number(p.max)-a)*100+"%"),P(h,C),p.setAttribute("aria-valuetext",C)}let A=()=>s!=null&&Number(p.value)>r?s:p.value;function M(S){x=S;let C=x.states?.[i],E=C?.state;if(y!==void 0&&E===y&&(clearTimeout(v),y=void 0),p.disabled=!C||["unknown","unavailable"].includes(E)||y!==void 0,p.setAttribute("aria-label",e.label||C?.attributes?.friendly_name||i),y!==void 0||g)return;let u=E!=null&&E!==""&&Number.isFinite(Number(E));p.value=s!=null&&E===s?p.max:u?Math.min(Number(E),r):a,k(s!=null&&E===s||u?E:null)}p.addEventListener("input",()=>{g=!0,m.hidden=!0,k(A())});for(let S of["blur","pointercancel"])p.addEventListener(S,()=>{g=!1,M(x)});return p.addEventListener("change",()=>{g=!1;let S=A();if(S===x.states[i]?.state){M(x);return}let C=i.split(".")[0];if(xe(x,n,i,{action:"perform-action",perform_action:C+".set_value",target:{entity_id:i},data:{value:C==="input_text"?S:Number(S)}},p)===!1){M(x);return}y=S,p.disabled=!0,v=setTimeout(()=>{y=void 0,P(m,(x.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),m.hidden=!1,M(x)},8e3)}),{update:M,dispose(){clearTimeout(v)}}}var en=`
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
${ut}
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
`;var tn=new WeakMap,Pt={action:"more-info"},ga={action:"none"},ks=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function As(t,e,n){if(typeof t.icon_color=="string"&&t.icon_color.trim()||n==="media")return t;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[e?.attributes?.hvac_action];return{...t,icon_color:r||(e?.state==="off"?"var(--secondary-text-color)":t.color)}}let i=e?.state??"";return!(/\d/.test(i)||String(e?.attributes?.unit_of_measurement??"").includes("°"))&&ks.has(i)?t:{...t,icon_color:"var(--primary-text-color, #202124)"}}function Ss(t,e){let{fill:n,entity:i}=e;if(!n||n.enabled===!1||!["none","toggle"].includes(Xt(e)))return null;let a=t.states?.[i],r=V(a?.state),o=n.reference_entity&&t.states?.[n.reference_entity],s=V(n.reference_entity?o?.state:n.max);return n.reference_entity&&(a?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||r===null||s===null||s<=0?null:Math.min(100,Math.max(0,r/s*100))}function Cs(t,e,n){if(!n||!e.includes("**")){P(t,e);return}if(t.dataset.boldText===e&&t.querySelector("strong"))return;t.dataset.boldText=e;let i=e.split(/(\*\*[^*]+\*\*)/g);t.replaceChildren(...i.map(a=>{if(!a.startsWith("**")||!a.endsWith("**"))return document.createTextNode(a);let r=f("strong");return r.textContent=a.slice(2,-2),r}))}function zs(t,e,n,i,a,r){let o=n.entity||a.entity;if(n.type==="select"){let k=Ge(i);return t.append(k.el),k.el.dataset.pinIndex=String(r+1),k.el.dataset.classes=n.css_class||"",Number.isFinite(n.width)&&(k.el.style.maxWidth=n.width+"px"),k.el.classList.toggle("flat",n.show_background===!1),n.subtitle&&(k.face.classList.toggle("inline-subtitle",n.subtitle_position==="inline"),P(f("span","sub-detail",k.face),n.subtitle)),A=>{k.el.hidden=!Fe(A,n.visibility,o),k.update(A,o,n.name,!1,n)}}let s=n.type==="mode_badge"&&a.show_icon!==!1,l=n.type==="switch",c=a.compact_mode==="metrics"&&!s&&!l&&!!n.entity&&n.show_state!==!1,d=f("button",s?"mode-badge":l?"switch":"sub",s?e:t);d.dataset.classes=n.css_class||"",d.dataset.pinIndex=String(r+1),Number.isFinite(n.width)&&(d.style.width=n.width+"px");let h=!l&&!s&&n.show_icon!==!1&&(n.icon||n.image||n.illustration||n.show_icon===!0||!n.show_state&&!n.name)?f("span","sub-icon",d):null,p=l?null:f("span",c?"measurement-label":"caption",d),m=c?f("span","measurement-reading",d):null,x=m&&f("span",null,m),y=m&&f("span","measurement-unit",m);d.classList.toggle("measurement",c);let g=!l&&!s&&n.subtitle?f("span","sub-detail",d):null;g&&P(g,n.subtitle);let v;return d.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&d.setAttribute("role","switch"),k=>{if(d.hidden=!Fe(k,n.visibility,o),d.hidden)return;let A=k.states?.[o],M=n.name??(n.show_name||s||c?A?.attributes?.friendly_name:"");s&&!n.name&&(M=A?.state==="on"?"Auto":A?.state==="off"?(k.language||"").startsWith("fr")?"Manuel":"Manual":"—");let S=n.show_state??(!h&&!M&&!l),C=n.show_name===!1?"":M,E;if(c){let w=Ce(k,o,n.attribute,n.precision,n.fixed_precision),z=n.numeric_only&&!w.numeric;E=z?"—":w.text,P(p,C),p.hidden=!C,P(x,z?"—":w.value),P(y,w.unit),y.hidden=!w.unit||z}else E=S?Ye(k,o,n):"";let u=[C,E].filter(Boolean).join(" "),N=String(u||M||A?.attributes?.friendly_name||o||"—"),b=V(n.opacity);if(d.style.opacity=b===null?"":String(Math.max(0,Math.min(1,b))),l&&n.color&&d.style.setProperty("--switch-accent",U(n.color,"var(--accent)")),!l&&!s&&n.color&&(d.style.color=U(n.color,"")),!s&&!l&&n.show_background!==!1&&n.background&&(d.style.backgroundColor=U(n.background,"")),d.style.setProperty("--sub-border",U(n.border_color,"transparent")),d.setAttribute("aria-label",[N,n.subtitle].filter(Boolean).join(" · ")),d.title=N,p&&!c&&P(p,s?N.charAt(0):u),l&&d.setAttribute("aria-checked",String(A?.state==="on"||A?.state==="locked")),h){let w=[n.image,n.illustration,k.themes?.darkMode,n.icon||A?.attributes?.icon,A?.attributes?.entity_picture,!!A];(!v||w.some((z,L)=>z!==v[L]))&&(h.replaceChildren(qe(k,o,n)),v=w),h.firstChild?.localName==="ha-state-icon"&&(h.firstChild.hass=k,h.firstChild.stateObj=A),(n.color||n.icon_color||n.color_thresholds)&&(je(h,{...n,show_background:!1},k,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(d.style.backgroundColor=`color-mix(in srgb, ${h.style.color} 16%, var(--surface))`))}s&&n.background&&(d.style.backgroundColor=U(n.background,"")),s&&n.color&&(d.style.color=U(n.color,""));let T=l||s?{action:"toggle"}:o?Pt:ga;Z(d,k,i,o,{...n,tap_action:n.tap_action??T})}}function Es(t,e){let n=f("style");n.textContent=en;let i=f("ha-card"),a=e.compact_mode==="metrics";i.classList.toggle("compact-metrics",a),i.classList.toggle("commands-only",e.commands_only===!0),i.classList.toggle("presence-indicators",e.presence_indicators===!0),i.classList.toggle("controls-stacked",e.control_layout==="stacked"),i.classList.toggle("subs-below",e.sub_button_layout==="below"),i.classList.toggle("subs-responsive",e.sub_button_layout==="responsive"),Number.isInteger(e.sub_button_columns)&&e.sub_button_columns>0&&(i.classList.add("subs-columns"),i.style.setProperty("--sub-columns",Math.min(12,e.sub_button_columns))),Number.isFinite(e.text_value_size)&&i.style.setProperty("--text-value-size",e.text_value_size+"px"),t.replaceChildren(n,i);let r=f("div","gauge",i),o=f("button","main",i),s=f("div","identity",i),l=f("span","icon-box",s),c=f(e.icon_actions?"button":"span","icon",l),d=f("span","words",s),h=f("span","name",d),p=f("button","secondary",d),m=e.tap_action?.action??e.tap_action??(e.entity?"more-info":"none");if(a&&["navigate","more-info"].includes(m)){let B=K("mdi:chevron-right");B.className="compact-chevron",s.append(B)}let x=e.value_style==="button_flat",y=(e.value_style==="button"||x)&&!!e.entity,g=e.value_secondary!=null?f("div","value-stack",i):null,v=f(e.entity?"button":"span","value",g??i),k=f("span","reading",v),A=f("span","unit",v),M=g&&f("button","value-detail",g),S=f("div","subs",i),C=f("div","controls",i);e.sub_buttons_position==="end"&&i.append(S);let E=e.range&&fa(i,e.range,t.host);i.classList.toggle("has-range",!!E);let u=Qt(C,e,t.host),N=(e.sub_buttons??[]).filter(Boolean),b=new Map;function T(B){if(!B)return S;if(!b.has(B)){let F=f("div","lane",S);F.dataset.group=B,b.set(B,F)}return b.get(B)}let w=N.map((B,F)=>zs(T(B.group_name),l,B,t.host,e,F)),z=fe(e),L,j,O={root:t,config:e,card:i,update:te,dispose(){u.dispose(),E?.dispose()}};function te(B){let F=e.entity,q=B.states?.[F],Y=Xt(e),ue=e.compact_mode==="value",ee=e.name??q?.attributes?.friendly_name??F??"—",J=!!F||[e.tap_action,e.hold_action,e.double_tap_action].some(Boolean),le=e.tap_action??(F?Pt:ga);o.hidden=!J||e.presence_indicators===!0,o.setAttribute("aria-label",String(ee)),Z(o,B,t.host,F,{...e,tap_action:le}),i.style.setProperty("--accent",U(e.color)),i.dataset.controlKind=Y,i.classList.toggle("no-hover",e.hover===!1),i.classList.toggle("tinted",String(e.color_background).toLowerCase()==="true"),i.style.borderColor=U(e.border_color,"");let oe=V(e.flat_button_padding);oe!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,oe))}px`);let I=Ss(B,e);r.hidden=I===null,I!==null&&i.style.setProperty("--fill",`${I}%`),h.hidden=e.show_name===!1,h.classList.toggle("two-lines",e.name_lines===2||!ue),P(h,String(ee));let W=Ce(B,F,e.attribute,e.precision);if(e.state!=null){let Q=String(e.state),_=Q.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);W={text:Q,value:_?_[1].trim():Q,unit:_?.[2]||"",numeric:V(Q)!==null||!!_}}if(v.hidden=!ue||e.show_state===!1||["number","climate","humidity"].includes(Y)||!F&&e.state==null,v.classList.toggle("button",y),v.classList.toggle("flat",x||e.value_background===!1),v.classList.toggle("textual",!W.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(W.value)),F&&(Z(v,B,t.host,F,{tap_action:Pt}),v.setAttribute("aria-label",`${ee} · ${W.text}`)),P(k,W.value),P(A,W.unit),A.hidden=!W.unit,g){let{text:Q,entity:_}=De(B,e.value_secondary,F);g.hidden=v.hidden,M.hidden=!Q,M.classList.toggle("action",!!_),M.tabIndex=_?0:-1,_&&Z(M,B,t.host,_,{tap_action:Pt}),P(M,Q)}let $=De(B,e.secondary,F);e.secondary==null&&!ue&&e.show_state!==!1&&(F||e.state!=null)&&($.text=Y==="media"&&q?.attributes?.media_title?[q.attributes.media_title,q.attributes.media_artist].filter(Boolean).join(" · "):W.text),p.hidden=!$.text,p.classList.toggle("multiline",e.multiline===!0||ue&&e.secondary!=null&&e.multiline!==!1),p.classList.toggle("action",!!$.entity),p.tabIndex=$.entity?0:-1,$.entity&&Z(p,B,t.host,$.entity,{tap_action:Pt}),Cs(p,$.text,e.secondary_bold);let ie=e.show_spool_color?"color":e.secondary_swatch_attribute,be=e.show_spool_color?"empty":e.secondary_swatch_empty_attribute,re=q?.attributes?.[ie];if(e.show_spool_color!==!1&&ie&&$.text&&!["unknown","unavailable"].includes(q?.state)&&q?.attributes?.[be]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(re)&&!(re.length===9&&re.endsWith("00"))){let Q=f("span","secondary-swatch");Q.style.backgroundColor=re.slice(0,7),p.querySelector(".secondary-swatch")?.remove(),p.prepend(Q)}else p.querySelector(".secondary-swatch")?.remove();s.hidden=!!e.commands_only||e.presence_indicators===!0,e.icon_actions&&(c.setAttribute("aria-label",e.icon_actions.label||ee),Z(c,B,t.host,F,e.icon_actions));let se=[!!q,q?.attributes?.entity_picture,q?.attributes?.icon,B.themes?.darkMode];(!L||se.some((Q,_)=>Q!==L[_]))&&(c.replaceChildren(qe(B,F,e)),L=se),c.firstChild?.localName==="ha-state-icon"&&(c.firstChild.hass=B,c.firstChild.stateObj=q);let ae=e.icon_rgb&&st(q),pe=ae?"rgb("+ae.join(", ")+")":void 0;je(c,pe?{...e,color:pe,icon_color:pe}:As(e,q,Y),B,F),c.style.stroke=ae&&la(ae)?"var(--primary-text-color)":"",c.style.strokeWidth=c.style.stroke?"1.5px":"",c.hidden=e.show_icon===!1,j?.remove(),j=me(B,e,z),j?(l.append(j),l.style.minWidth=c.hidden?"16px":""):l.style.minWidth="",l.hidden=c.hidden&&!j;for(let Q of w)Q(B);for(let Q of b.values())Q.hidden=![...Q.children].some(_=>!_.hidden);S.hidden=![...S.children].some(Q=>!Q.hidden),E?.update(B),u.update(B),ke(i,B,e,z),e.commands_only&&nt(O,!S.hidden||t.host.editMode||t.host.preview)}return O}function nn(t,e,n){let i=tn.get(t);if(!i||i.config!==e||i.card.parentNode!==t){let a=i?.ownsHidden;i?.dispose(),i=Es(t,e),i.ownsHidden=a,tn.set(t,i),a&&!e.commands_only&&nt(i,!0)}i.update(n)}function an(t){let e=tn.get(t);e&&nt(e,!0),e?.dispose(),tn.delete(t)}var rn=10;function mt(t){let e=f("div","scale",t),n=f("div","ticks",e);n.setAttribute("aria-hidden","true");let i=f("div","graduations",n),a=Array.from({length:rn+1},(o,s)=>{let l=f("span","mark",i);return l.style.setProperty("--mark",s/rn*100+"%"),l.toggleAttribute("data-major",s%(rn/2)===0),l});f("span","knob",n);let r=f("input","ruler",e);return r.type="range",{scale:e,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o));let c=Number(r.min),d=Number(r.max),h=Math.min(1,Math.max(0,(o-c)/(d-c)));e.style.setProperty("--position",h*100+"%"),a.forEach((p,m)=>p.toggleAttribute("data-reached",m/rn<=h)),r.setAttribute("aria-valuetext",s)}}}function on(t,e,n,i){let a=i.mode_badge,r=a?.tap_action,o=typeof r=="string"?r:r?.action,s=f("span","mode-badge",e),l=o&&o!=="none"?f("button","mode-toggle",t):null;return s.setAttribute("role","img"),l&&s.setAttribute("aria-hidden","true"),(c,d,h=!1)=>{let p=String(a?.state??c.states?.[i.automation_entity]?.state??"").trim().toLowerCase(),m=p==="on"||p==="auto",x=["off","manuel","manual"].includes(p);if(s.hidden=!m&&!x||h&&!a,l&&(l.hidden=s.hidden),s.hidden)return;let y=m?d?"Automatique":"Automatic":d?"Manuel":"Manual";if(s.dataset.auto=String(m),P(s,m?"A":"M"),s.setAttribute("aria-label",y),l){let g=d?"Basculer le mode":"Switch mode";l.setAttribute("aria-label",`${y} · ${g}`),l.title=l.getAttribute("aria-label"),Z(l,c,n,i.automation_entity||i.entity,{tap_action:r})}}}var Ms=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],ya=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),ba=new Map([...ya.keys()].map((t,e)=>[t,e])),xa=t=>ba.get(t.toLowerCase())??ba.size;function Ls(t){return Array.isArray(t)?[...new Set(t.filter(e=>typeof e=="string"&&e.trim()))].sort((e,n)=>xa(e)-xa(n)):[]}function va(t,e,n){let i=f("div","climate-footer",t),a=f("div","hvac-modes",i);a.setAttribute("role","group");let r=Ms.map(([T,w,z,L])=>{let j=f("button","hvac-mode-button",a);j.dataset.mode=T,j.append(K(L));let O=f("span",null,j);return j.addEventListener("click",()=>N("hvac_mode",T,j)),{mode:T,fr:w,en:z,button:j,label:O}}),o=f("div","fan-footer",i);o.setAttribute("role","group");let s=f("span","fan-label",o);s.append(K("mdi:fan"));let l=f("span",null,s),c=f("div","fan-stepper",o),d=f("button","fan-step",c);d.append(K("mdi:minus"));let h=f("output","fan-level",c),p=f("span","fan-value",h),m=f("span","fan-bars",h);m.setAttribute("aria-hidden","true");let x=Array.from({length:3},()=>f("span",null,m)),y=f("button","fan-step",c);y.append(K("mdi:plus"));let g,v,k,A,M,S,C,E=T=>T==="hvac_mode"?v?.state:v?.attributes?.fan_mode;function u(){clearTimeout(C),S=void 0}function N(T,w,z){let L=E(T);if(z.disabled||!w||w===L||S)return;S={key:T,previous:L},C=setTimeout(()=>{u(),b()},5e3),xe(g,e,n,{action:"perform-action",perform_action:`climate.set_${T}`,target:{entity_id:n},data:{[T]:w}},z)===!1&&u(),b()}function b(){let T=E("hvac_mode"),w=v?.attributes?.hvac_modes;a.setAttribute("aria-label",A?"Mode de la climatisation":"HVAC mode");for(let{mode:q,fr:Y,en:ue,button:ee,label:J}of r)ee.hidden=!Array.isArray(w)||!w.includes(q),ee.disabled=!k||!!S||ee.hidden,ee.setAttribute("aria-pressed",String(T===q)),P(J,A?Y:ue);a.hidden=r.every(({button:q})=>q.hidden);let z=A?"Ventilation":"Fan speed",L=E("fan_mode"),j=M.indexOf(L),O=ya.get(String(L).toLowerCase()),te=M.filter(q=>q.toLowerCase()!=="auto"),B=Math.round((te.indexOf(L)+1)/Math.max(1,te.length)*x.length),F=!k||T==="off"||!!S;o.hidden=!M.length,o.setAttribute("aria-label",z),o.toggleAttribute("data-disabled",!k||T==="off"),P(l,z),P(p,k?O?.[A?0:1]??L??"—":"—"),x.forEach((q,Y)=>q.toggleAttribute("data-filled",k&&Y<B)),d.setAttribute("aria-label",A?"Réduire la ventilation":"Decrease fan speed"),y.setAttribute("aria-label",A?"Augmenter la ventilation":"Increase fan speed"),d.disabled=F||j<=0,y.disabled=F||j>=M.length-1,i.hidden=a.hidden&&o.hidden}return d.addEventListener("click",()=>N("fan_mode",M[M.indexOf(E("fan_mode"))-1],d)),y.addEventListener("click",()=>N("fan_mode",M[M.indexOf(E("fan_mode"))+1],y)),{update(T,w,z,L){g=T,v=w,k=z,A=L,M=Ls(v?.attributes?.fan_modes),S&&(!k||E(S.key)!==S.previous)&&u(),b()},dispose:u}}var li=135,ht=36;function sn(t){let e=f("div","scale dial-scale",t),n=f("div","ticks dial-ticks",e);n.setAttribute("aria-hidden","true");let i=Array.from({length:ht+1},(a,r)=>{let o=f("span","dial-mark",n);return o.style.setProperty("--dial-rotation",String(2*r/ht-1)),o.toggleAttribute("data-major",r%6===0),o});return{scale:e,ticks:n,paintDial(a){i.forEach((r,o)=>r.toggleAttribute("data-reached",a!==null&&o/ht<=a))}}}var ln=`
.dial-scale { position:absolute; inset:0; height:auto; margin:0; z-index:1; border-radius:50% }
.dial-ticks { position:absolute; inset:0; pointer-events:none; direction:ltr }
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit {
  position:absolute; inset:0; transform:rotate(calc(var(--dial-rotation,0) * var(--dial-sweep,${li}deg)));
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
`;var wa=(t,e)=>Math.max(-e,Math.min(e,t)),_a=t=>Array.from({length:ht+1},(e,n)=>{let i=2*Math.PI*n/ht;return`${50+t*Math.cos(i)}% ${50+t*Math.sin(i)}%`}),Ns=`polygon(evenodd,${[..._a(50),..._a(27.5)].join(",")})`;function ka(t,e){let n=f("div","dial-meter",t),i=f("div","dial-face",n),{scale:a,ticks:r,paintDial:o}=sn(i),s=f("span","dial-orbit",r);f("span","dial-knob",s);let l=f("input","ruler dial-input",a);l.type="range";let c=f("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=Ns,c.addEventListener("click",x=>x.stopPropagation());let d;function h(){let x=d?.id;d=void 0,x!=null&&c.hasPointerCapture(x)&&c.releasePointerCapture(x)}function p(x){let y=i.getBoundingClientRect(),g=x.clientX-y.left-y.width/2,v=x.clientY-y.top-y.height/2;return{angle:Math.atan2(g,-v)*180/Math.PI,distance:Math.hypot(g,v)/(y.width/2)}}function m(){let x=Number(l.min),y=Number(l.max),{rotation:g,sweep:v}=d;l.valueAsNumber=x+(g+v)/(2*v)*(y-x),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",x=>{if(l.disabled||!x.isPrimary||x.button!==0)return;x.preventDefault();let{angle:y,distance:g}=p(x);if(g<.55||g>1.16)return;l.focus({preventScroll:!0}),c.setPointerCapture(x.pointerId);let v=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||li;d={id:x.pointerId,angle:y,sweep:v,rotation:wa(y,v)},m()}),c.addEventListener("pointermove",x=>{if(l.disabled||d?.id!==x.pointerId)return;let{angle:y,distance:g}=p(x);if(g<.35)return;let v=(y-d.angle+540)%360-180;d.rotation=wa(d.rotation+v,d.sweep),d.angle=y,m()}),c.addEventListener("pointerup",x=>{d?.id===x.pointerId&&(h(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",h);for(let x of["pointercancel","lostpointercapture"])c.addEventListener(x,y=>{d?.id===y.pointerId&&(h(),e())});return{face:i,scale:a,input:l,setBounds(x,y,g){h(),l.min=String(x),l.max=String(y),l.step=String(g)},paint(x,y,g){g||(l.value=String(x));let v=Number(l.min),k=Number(l.max),A=Math.max(0,Math.min(1,(x-v)/(k-v)));s.style.setProperty("--dial-rotation",String(2*A-1)),o(A),l.setAttribute("aria-valuetext",y)}}}var ft=`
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
`;var gt="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",Aa=ft+ln+`
ha-card {
  --heating-tone:light-dark(#a64239,#ec9382); --cooling-tone:light-dark(#26679d,#8fbfe4);
  --control-surface:color-mix(in srgb,var(--ink) 4%,var(--surface));
}
ha-card[data-state=heating] { --device-tone:var(--heating-tone) }
ha-card[data-state=cooling] { --device-tone:var(--cooling-tone) }
ha-card[data-state=idle] { --device-tone:light-dark(#267060,#75b9a7) }
.current { color:var(--quiet); font-size:var(--signature-caption-font-size,11px); font-weight:400; line-height:1; white-space:nowrap }
.step ha-icon { transform:translateY(-5px) }
${gt} { position:relative; isolation:isolate; --mdc-icon-size:16px }
${gt}::before {
  content:""; position:absolute; inset:0 4px; z-index:-1;
  box-sizing:border-box; max-width:36px; height:32px; margin:auto;
  border-radius:var(--climate-control-radius,9px); background:var(--control-surface);
}
${gt}:active { background:transparent }
${gt}:active::before { background:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
${gt} ha-icon { transform:none }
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
  .hvac-mode-button[aria-pressed=true]::before { border:1px solid Highlight }
  .dial-scale .dial-input { opacity:0 }
  .dial-knob { border-color:Highlight; background:Canvas; box-shadow:none }
  ${gt}::before { border:1px solid ButtonText }
}
`;var cn=new WeakMap,Sa=new Set(["unavailable","unknown"]),Ts=new Set(["heating","preheating"]);function Ps(t,e){let n=t.host,i=e.entity,a=fe(e),r=f("style");r.textContent=Aa;let o=f("ha-card","thermostat");t.replaceChildren(r,o);let s=f("div","heading-row",o),l=f("button","heading",s),c=f("span","icon-box",l),d=K("mdi:radiator");f("span","icon",c).append(d);let h=on(s,c,n,e),p=e.variant==="dial",m=p?f("div","dial-controls",o):o,x=p?ka(m,ie):null;o.toggleAttribute("data-dial",p);let y=f("span","name",l),g=p?m:f("div","controls",o),v=f("button","step decrease",g);v.append(K("mdi:minus"));let k=f("div","readings",x?.face??g),A=f("output","setpoint",k),M=f("span","reading",A),S=f("span","unit",A),C=f("span","current",k),E=f("button","step increase",g);E.append(K("mdi:plus"));let u=x??mt(o),{scale:N,input:b}=u,T=e.climate_controls?va(o,n,i):null,w,z,L,j,O,te,B,F,q,Y,ue=(e.mode_buttons??[]).flatMap(({name:re,state:se,tap_action:ae},pe)=>{let Q=String(re??"").trim(),_=String(se??"").trim(),R=typeof ae=="string"?ae:ae?.action;return!Q||!_||!R||R==="none"?[]:[{label:Q,state:_,action:ae,index:pe}]}),ee=ue.length?f("div","mode-footer",o):null,J=ee&&f("div","mode-controls",ee);J?.setAttribute("role","group");let le=ue.map(({label:re,state:se,action:ae,index:pe})=>{let Q=f("button","mode-button",J);return Q.dataset.pinIndex=pe+1,P(f("span",null,Q),re),Q.addEventListener("click",()=>{Q.disabled||Q.getAttribute("aria-pressed")==="true"||xe(w,n,i,ae,Q)}),{button:Q,state:se}}),oe;function I(){let re=Y??F??L,se=re==null?"—":te(re);P(M,se),P(S,re==null?"":j),A.setAttribute("aria-label",re==null?"—":`${se} ${j}`);let ae=F!=null;v.disabled=!z||ae||z.down===z.value,E.disabled=!z||ae||z.up===z.value,N.hidden=!z||z.min===z.max,b.disabled=N.hidden||ae,!N.hidden&&u.paint(re,`${se} ${j}`,Y!=null)}function W(){clearTimeout(q),F=void 0}function $(re,se){if(Y=void 0,!z||F!=null||!Number.isFinite(re)||re===z.value||re<z.min||re>z.max){I();return}xe(w,n,i,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:i},data:{temperature:re}},se)!==!1&&(F=re,q=setTimeout(()=>{W(),I()},5e3)),I()}v.addEventListener("click",()=>$(z?.down,v)),E.addEventListener("click",()=>$(z?.up,E)),b.addEventListener("input",()=>{!z||F!=null||!Number.isFinite(b.valueAsNumber)||(Y=b.valueAsNumber,I())}),b.addEventListener("change",()=>$(b.valueAsNumber,b));function ie(){Y=void 0,I()}b.addEventListener("blur",ie),b.addEventListener("pointercancel",ie);function be(re){w=re;let se=w.states?.[i],ae=se?.attributes??{},pe=!!se&&!Sa.has(se.state),Q=w.locale?.language||w.language||"en",_=Q.startsWith("fr"),R=j;j=w.config?.unit_system?.temperature||"°C",(!O||oe!==Q||j!==R)&&(O=new Intl.NumberFormat(Q,{maximumFractionDigits:2}).format,te=x&&j==="°C"?new Intl.NumberFormat(Q,{minimumFractionDigits:1,maximumFractionDigits:2}).format:O,oe=Q);let X=z;z=ri(se,j),!z||R!==j||X?.min!==z.min||X?.max!==z.max||X?.step!==z.step?(Y=void 0,W(),z&&u.setBounds(z.min,z.max,z.step)):X.value!==z.value&&W(),L=pe&&Zt(se)?V(ae.temperature):null;let G=String(e.name||ae.friendly_name||i||"Thermostat");P(y,G),l.disabled=!i,l.setAttribute("aria-label",G),Z(l,w,n,i,{...e,tap_action:e.tap_action??{action:"more-info"}}),b.setAttribute("aria-label",(_?"Consigne":"Setpoint")+" · "+G),v.setAttribute("aria-label",_?"Diminuer la consigne":"Decrease setpoint"),E.setAttribute("aria-label",_?"Augmenter la consigne":"Increase setpoint");let he=!pe||se.state==="off"?"off":Ts.has(ae.hvac_action)?"heating":ae.hvac_action==="cooling"?"cooling":"idle";o.dataset.state=he,typeof w.themes?.darkMode=="boolean"&&(o.style.colorScheme=w.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",U(e.color,"")),d.style.color=U(e.icon_color,""),d.icon=e.icon||ae.icon||(he==="heating"?"mdi:fire":he==="cooling"?"mdi:snowflake":"mdi:radiator");let we=pe?V(ae.current_temperature):null;if(C.hidden=we==null,we!=null){P(C,`${O(we)}°`);let Ne=_?"Température actuelle":"Current temperature";C.setAttribute("aria-label",`${Ne} · ${O(we)} ${j}`),C.title=C.getAttribute("aria-label")}if(h(w,_,!!J),T?.update(w,se,pe,_),J){let Ne=w.states?.[e.mode_entity||e.automation_entity||i],Ve=String(e.mode_state??Ne?.state??"").trim(),Te=Ve!==""&&!Sa.has(Ve);J.setAttribute("aria-label",_?"Mode du thermostat":"Thermostat mode");for(let{button:Re,state:_e}of le)Re.disabled=!pe||!Te,Re.setAttribute("aria-pressed",String(pe&&Te&&_e===Ve))}B?.remove(),B=me(w,e,a),B&&c.append(B),ke(o,w,e,a),I()}return{config:e,card:o,update:be,dispose(){W(),T?.dispose()}}}function Ca(t,e,n){let i=cn.get(t);(!i||i.config!==e||i.card.parentNode!==t)&&(i?.dispose(),i=Ps(t,e),cn.set(t,i)),i.update(n)}function za(t){cn.get(t)?.dispose(),cn.delete(t)}var Ea=ft+`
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
`;var dn=new WeakMap,js=1,Fs=2,Is=4,Rs=8,Bs=new Set(["unavailable","unknown"]),ci={open_cover:{direction:"opening",state:"open",end:100,feature:js},close_cover:{direction:"closing",state:"closed",end:0,feature:Fs}};function qs(t){let e=t?.state??"unavailable",n=!!t&&!Bs.has(e),i=t?.attributes,a=V(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,o=n?i?.supported_features??0:0;return{state:e,available:n,position:r,features:o,assumed:i?.assumed_state===!0,moving:e==="opening"||e==="closing",positionControl:r!=null&&!!(o&Is)}}function di(t,e){return!(t.features&e.feature)&&!t.positionControl?!1:t.assumed?!0:t.moving?t.state!==e.direction:t.position==null?t.state!==e.state:t.position!==e.end}var Ds={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function Os(t){let e=f("div","illustrated-cover",t),n=f("div","window-frame",e),i=f("div","window-glass",n);i.setAttribute("aria-hidden","true"),f("span","window-bar",i),f("span","window-slats",i);let a=f("div","scale window-scale",n),r=f("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o)),r.setAttribute("aria-valuetext",s)}}}function Ws(t,e){let n=t.host,i=e.entity,a=fe(e),r=f("style");r.textContent=Ea;let o=f("ha-card","cover");t.replaceChildren(r,o);let s=f("div","heading-row",o),l=f("button","heading",s),c=f("span","icon-box",l),d=K("mdi:window-shutter");f("span","icon",c).append(d);let h=on(s,c,n,e),p=f("span","words",l),m=f("span","name",p),x=f("span","subtitle",p),y=e.variant==="illustrated"?Os(o):null;o.toggleAttribute("data-illustrated",!!y);let g=f("div","controls",o),v=f("button","step",g);v.append(K("mdi:chevron-down"));let k=f("button","position",g),A=f("span","setpoint",k),M=f("span","reading",A),S=f("span","unit",A),C=K("mdi:stop");C.classList.add("stop"),k.append(C);let E=f("button","step",g);E.append(K("mdi:chevron-up"));let u=y??mt(o),{scale:N,input:b}=u;u.setBounds(0,100,1);let T,w,z,L,j,O,te;function B(){let J=te??j?.position??w.position,le=J!=null?`${J} %`:Ds[w.state]?.[z?0:1]??"—";if(P(M,J??le),P(S,J==null?"":"%"),A.toggleAttribute("data-text",J==null),o.toggleAttribute("data-open",J>0||w.moving||w.state==="open"),o.toggleAttribute("data-moving",w.moving),o.toggleAttribute("data-ruler",w.positionControl),y){let I=J??(w.state==="open"?100:w.state==="closed"?0:null);y.frame.toggleAttribute("data-position-known",I!=null),y.frame.style.setProperty("--opening",`${I??100}%`)}E.disabled=!!j||!di(w,ci.open_cover),v.disabled=!!j||!di(w,ci.close_cover);let oe=w.moving&&!!(w.features&Rs);C.hidden=!oe,k.disabled=!oe||j?.service==="stop_cover",k.setAttribute("aria-label",oe?`${z?"Arrêter":"Stop"} · ${le}`:le),N.hidden=!w.positionControl,b.disabled=N.hidden||!!j,N.hidden||u.paint(J,le,te!=null)}function F(){clearTimeout(O),j=void 0}function q(J,le,oe){te=void 0,xe(T,n,i,{action:"perform-action",perform_action:`cover.${J}`,target:{entity_id:i},...oe==null?{}:{data:{position:oe}}},le)!==!1&&(F(),j={service:J,position:oe,before:w},O=setTimeout(()=>{F(),B()},5e3)),B()}function Y(J,le){let oe=ci[J];j||!di(w,oe)||(w.features&oe.feature?q(J,le):q("set_cover_position",le,oe.end))}v.addEventListener("click",()=>Y("close_cover",v)),E.addEventListener("click",()=>Y("open_cover",E)),k.addEventListener("click",()=>{k.disabled||q("stop_cover",k)}),b.addEventListener("input",()=>{b.disabled||!Number.isInteger(b.valueAsNumber)||(te=b.valueAsNumber,B())}),b.addEventListener("change",()=>{let J=b.valueAsNumber;!b.disabled&&Number.isInteger(J)&&J>=0&&J<=100&&(J!==w.position||w.moving)?q("set_cover_position",b,J):ue()});function ue(){te=void 0,B()}b.addEventListener("blur",ue),b.addEventListener("pointercancel",ue);function ee(J){T=J;let le=T.states?.[i];if(w=qs(le),w.positionControl||(te=void 0),j){let{service:I,before:W}=j;(!w.available||w.features!==W.features||w.state!==W.state||I!=="stop_cover"&&w.position!==W.position)&&F()}z=(T.locale?.language||T.language||"").startsWith("fr");let oe=String(e.name||le?.attributes?.friendly_name||i||(z?"Volet":"Cover"));P(m,oe),P(x,e.subtitle),x.hidden=!e.subtitle,l.disabled=!i,l.setAttribute("aria-label",[oe,e.subtitle].filter(Boolean).join(" · ")),Z(l,T,n,i,{...e,tap_action:e.tap_action??{action:"more-info"}}),b.setAttribute("aria-label",`Position · ${oe}`),v.setAttribute("aria-label",z?"Fermer":"Close"),E.setAttribute("aria-label",z?"Ouvrir":"Open"),typeof T.themes?.darkMode=="boolean"&&(o.style.colorScheme=T.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",U(e.color,"")),d.style.color=U(e.icon_color,""),d.icon=e.icon||le?.attributes?.icon||(w.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),h(T,z),L?.remove(),L=me(T,e,a),L&&c.append(L),ke(o,T,e,a),B()}return{config:e,card:o,update:ee,dispose:F}}function Ma(t,e,n){let i=dn.get(t);(!i||i.config!==e||i.card.parentNode!==t)&&(i?.dispose(),i=Ws(t,e),dn.set(t,i)),i.update(n)}function La(t){dn.get(t)?.dispose(),dn.delete(t)}var Na=ft+`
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
`;var pn=new WeakMap,pi={action:"more-info"},Vs={tap_action:{action:"toggle"},hold_action:pi},Ta=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],un=t=>!!t&&!["unknown","unavailable"].includes(t.state),ui=t=>"#"+t.map(e=>Math.round(e).toString(16).padStart(2,"0")).join("");function Pa(t){let e=f("button","switch",t);return e.setAttribute("role","switch"),(n,i,a,r,o)=>{e.disabled=!un(r),e.setAttribute("aria-label",o),e.setAttribute("aria-checked",String(r?.state==="on")),Z(e,n,i,a,Vs)}}function $s(t,e,n){let i=f("section","light",t),a=f("div","device-row",i),r=f("button","heading",a),o=K("mdi:lightbulb-outline");f("span","icon",r).append(o);let s=f("span","name",r),l=f("div","palette",a),c=Pa(a);l.setAttribute("role","group");let d,h,p=ui(Ta[2][2]);function m(g,v){!un(h)||!Ut(h)||xe(d,e,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:g}},v)}let x=Ta.map(([g,v,k])=>{let A=f("button","swatch",l),M=ui(k);return A.style.setProperty("--swatch",M),A.addEventListener("click",()=>m(k,A)),{button:A,hex:M,fr:g,en:v}}),y=f("input","color-picker",f("label","swatch custom-color",l));return y.type="color",y.value=p,y.addEventListener("change",()=>{let g=y.value.slice(1).match(/../g).map(v=>Number.parseInt(v,16));m(g,y),y.value=p}),(g,v)=>{d=g;let k=h;h=d.states?.[n];let A=v?"Lumière":"Light",M=st(h),S=M&&ui(M);h!==k&&S&&(p=S,y.value=S);let C=h?.state==="on";i.style.setProperty("--tone",C?S||"var(--yellow-color,#d89a43)":"var(--quiet)"),o.icon=C?"mdi:lightbulb-on":"mdi:lightbulb-outline",P(s,A),Z(r,d,e,n,{tap_action:pi}),c(d,e,n,h,A),l.hidden=!Ut(h),l.setAttribute("aria-label",v?"Couleurs de la lumière":"Light colors");for(let{button:E,hex:u,fr:N,en:b}of x)E.disabled=!un(h),E.setAttribute("aria-label",v?N:b),E.setAttribute("aria-pressed",String(S===u));y.disabled=!un(h),y.setAttribute("aria-label",v?"Choisir une autre couleur":"Choose another color")}}function Hs(t,e){let n=t.host,i=e.entity,a=fe(e),r=f("style");r.textContent=Na;let o=f("ha-card","humidifier");t.replaceChildren(r,o);let s=f("div","device-row",o),l=f("button","heading",s),c=f("span","icon-box",l),d=K("mdi:air-humidifier");f("span","icon",c).append(d);let h=f("span","name",l),p=Pa(s),m=f("output","setpoint",o),x=f("span","",m);P(f("span","unit",m),"%");let y=mt(o),{scale:g,input:v}=y,k=f("div","bounds",o);k.setAttribute("aria-hidden","true");let A=f("span","",k),M=f("span","",k),S=e.light_entity&&$s(o,n,e.light_entity),C,E,u,N,b,T,w,z,L=F=>`${T(F)} %`;function j(){let F=u??N??E?.value;m.hidden=F==null,F!=null&&P(x,T(F));let q=!!E&&E.min<E.max;g.hidden=k.hidden=!q,v.disabled=!q||N!=null,q&&(P(A,L(E.min)),P(M,L(E.max)),y.paint(F,L(F),u!=null))}function O(){clearTimeout(b),N=void 0}v.addEventListener("input",()=>{v.disabled||!Number.isFinite(v.valueAsNumber)||(u=v.valueAsNumber,j())}),v.addEventListener("change",()=>{let F=v.valueAsNumber;u=void 0,!v.disabled&&Number.isFinite(F)&&F!==E.value&&F>=E.min&&F<=E.max&&xe(C,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:F}},v)!==!1&&(N=F,b=setTimeout(()=>{O(),j()},5e3)),j()});let te=()=>{u=void 0,j()};v.addEventListener("blur",te),v.addEventListener("pointercancel",te);function B(F){C=F;let q=C.states?.[i],Y=C.locale?.language||C.language||"en",ue=Y.startsWith("fr");w!==Y&&(w=Y,T=new Intl.NumberFormat(w,{maximumFractionDigits:2}).format);let ee=e.name||q?.attributes?.friendly_name||i||(ue?"Humidificateur":"Humidifier");P(h,ee),l.disabled=!i,Z(l,C,n,i,{...e,tap_action:e.tap_action??pi}),p(C,n,i,q,ee);let J=ue?"Consigne d’humidité":"Target humidity";m.setAttribute("aria-label",J),v.setAttribute("aria-label",J),d.icon=e.icon||q?.attributes?.icon||(q?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),o.toggleAttribute("data-on",q?.state==="on"),typeof C.themes?.darkMode=="boolean"&&(o.style.colorScheme=C.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",U(e.color,"")),d.style.color=U(e.icon_color,"");let le=E;E=oi(q),!E||le?.min!==E.min||le?.max!==E.max||le?.step!==E.step?(u=void 0,O(),E&&y.setBounds(E.min,E.max,E.step)):le.value!==E.value&&O(),S?.(C,ue),z?.remove(),z=me(C,e,a),z&&c.append(z),ke(o,C,e,a),j()}return{config:e,card:o,update:B,dispose:O}}function ja(t,e,n){let i=pn.get(t);(!i||i.config!==e||i.card.parentNode!==t)&&(i?.dispose(),i=Hs(t,e),pn.set(t,i)),i.update(n)}function Fa(t){pn.get(t)?.dispose(),pn.delete(t)}var bt=`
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
`;function xt(t,e){if(!e.length)return[];let n=f("div","reading-sections",t);return e.map(i=>{let a=f(i.collapsible?"details":"section","reading-section",n);a.classList.toggle("section-inline",i.layout==="inline");let r=f(i.collapsible?"summary":"h3","section-title",a),o=f("span",null,r);i.collapsible?(r.classList.add("section-summary"),r.append(K("mdi:chevron-right"))):r.hidden=!i.name;let s=f("div","section-items",a),l=i.items.map(c=>{let d=f(c.tap_action?"button":"div","section-reading",s),h=f("span","reading-dot",d);h.setAttribute("aria-hidden","true");let p=f("span","reading-name",d),m=f("span","reading-state",d);return c.tap_action&&!c.entity&&(d.classList.add("reading-action"),d.append(K("mdi:chevron-right"))),{row:d,dot:h,name:p,value:m}});return{title:o,rows:l}})}function Ks(t,e,n){if(e.state!=null)return e.state;if(!e.entity)return"";let i=t.states[e.entity],a=e.attribute?i?.attributes[e.attribute]:i?.state;if(a==null||["unknown","unavailable"].includes(a))return"—";let r=Ce(t,e.entity,e.attribute,e.precision??n,e.fixed_precision);return r.numeric?[r.value,e.unit??r.unit].filter(Boolean).join(" "):r.text}function yt(t,e,n,i){t.forEach(({title:a,rows:r},o)=>{let s=e.sections[o];P(a,s.name),r.forEach(({row:l,dot:c,name:d,value:h},p)=>{let m=s.items[p],x=n.states[m.entity],y=m.name??(m.state==null?x?.attributes.friendly_name??m.entity:""),g=Ks(n,m,e.precision??1);P(d,y),d.hidden=!y,P(h,g),h.hidden=g==null||g==="",c.hidden=!m.color,m.color&&l.style.setProperty("--reading-tone",U(m.color,"var(--quiet)")),m.tap_action&&Z(l,n,i,m.entity,m)})})}var Ia=bt+`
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
.printer :where(h2,h3,p,dl,dd,ul) { margin:0 }
.printer-header { display:flex; align-items:center; gap:9px; min-width:0 }
.device-icon {
  display:grid; place-items:center; flex:0 0 42px; height:42px;
  border-radius:var(--signature-icon-border-radius,13px);
  color:var(--tone); background:var(--accent-surface); --mdc-icon-size:21px;
}
.device { flex:1; min-width:0; overflow-wrap:anywhere }
.device h2 { font-size:var(--signature-name-font-size,16px); font-weight:var(--signature-font-weight-semibold,650) }
.device p { font-size:13px; color:var(--quiet) }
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
.printer button { appearance:none; padding:0; border:0; font:inherit; color:inherit; cursor:pointer }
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
.progress-values > div { display:grid; gap:3px }
.label,.timings,.ams-header > span,.slot { color:var(--quiet); font-size:12px }
.percent { font-size:42px; line-height:1; letter-spacing:-.03em; font-weight:670 }
.percent small { font-size:18px; font-weight:560; color:var(--quiet); letter-spacing:normal }
.remaining { margin-inline-start:auto; text-align:end; padding-bottom:2px }
.remaining strong { font-size:21px; line-height:1.15; font-weight:635 }
.progress progress { appearance:none; width:100%; height:6px; border:0; border-radius:99px; overflow:hidden; background:var(--line) }
.progress progress::-webkit-progress-bar { background:var(--line) }
.progress progress::-webkit-progress-value { background:var(--tone); border-radius:99px }
.progress progress::-moz-progress-bar { background:var(--tone); border-radius:99px }
.timings { display:flex; flex-wrap:wrap; justify-content:space-between; gap:3px 9px }
.measures { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:0 12px; padding-block:4px; border-block:1px solid var(--line) }
.measures > div { display:grid; gap:1px; min-width:0; padding-block:6px }
.measures > div:nth-child(even) { padding-inline-start:8px }
.measures dd { font-size:23px; font-weight:640; overflow-wrap:anywhere }
.measures small { color:var(--quiet); font-size:13px; font-weight:540 }
.ams { display:grid; gap:8px }
.ams-header { display:flex; justify-content:space-between; align-items:center; gap:8px }
.ams-header h3 { font-size:14px; font-weight:640 }
.spools { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:7px; padding:0; list-style:none }
.spool {
  display:flex; align-items:center; flex-wrap:wrap; gap:4px 6px; min-height:39px; min-width:0;
  padding:3px 7px; border:1px solid var(--line); border-radius:10px; font-size:12px;
}
.slot,.in-use { font-size:11px }
.spool[data-active] { border-color:var(--tone) }
.in-use { margin-inline-start:auto; color:var(--tone) }
.material { overflow-wrap:anywhere; min-width:0 }
.swatch { flex:0 0 10px; height:10px; border-radius:50%; background:var(--spool,var(--line)); border:1px solid var(--line) }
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
.printer .light[aria-pressed=true] { color:var(--warning) }
@container (max-width:275px) {
  .printer-header { gap:6px }
  .device-icon { flex-basis:34px; height:34px; --mdc-icon-size:18px }
  .status { padding-inline:6px }
  .percent { font-size:34px }
  .remaining strong { font-size:18px }
  .spool { gap:4px; padding-inline:5px }
}
`;var mi=new WeakMap,Da=new Set(["unknown","unavailable","offline"]),Ra={running:["Impression","Printing"],pause:["En pause","Paused"],prepare:["Préparation","Preparing"],slicing:["Tranchage","Slicing"],init:["Initialisation","Starting"],idle:["Au repos","Idle"],finish:["Terminée","Complete"],failed:["Échec","Failed"],canceled:["Arrêtée","Stopped"],offline:["Hors ligne","Offline"],unavailable:["Indisponible","Unavailable"],unknown:["Inconnu","Unknown"]},Ba={printing:"running",paused:"pause",preparing:"prepare",completed:"finish",finished:"finish",cancelled:"canceled",stopped:"canceled",error:"failed"},Us=[["nozzle_entity","Buse","Nozzle"],["bed_entity","Plateau","Bed"],["chamber_entity","Enceinte","Chamber"],["layer_entity","Couche","Layer"]],Js={s:1/60,min:1,h:60,d:1440},Gs={action:"more-info"},Ys={action:"toggle"},mn=t=>!!t&&!Da.has(t.state),jt=t=>!!t&&t!=="none"&&t.action!=="none";function qa(t,e){let n=V(t?.state),i=Js[t?.attributes?.unit_of_measurement??"min"];if(n===null||n<0||!Number.isFinite(i))return null;let a=Math.round(n*i),r=Math.floor(a/60),o=new Intl.NumberFormat(e),s=a%60;return[r&&o.format(r)+" h",(s||!r)&&o.format(s)+" min"].filter(Boolean).join(" ")}function Xs(t,e,n){let i=t?.state;if(/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(i))return i;let a=Date.parse(i);if(!Number.isFinite(a))return null;let r=e.locale?.time_zone==="local"?void 0:e.config?.time_zone,o=e.locale?.time_format,s=o==="12"?!0:o==="24"?!1:void 0;return new Intl.DateTimeFormat(n,{hour:"numeric",minute:"2-digit",timeZone:r,hour12:s}).format(a)}function Zs(t){let e=t?.attributes;if(!mn(t))return{kind:"unavailable"};if(e?.empty===!0||t.state.toLowerCase()==="empty")return{kind:"empty"};let n=e?.color,i=/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(n)&&!(n.length===9&&n.endsWith("00"))?n.slice(0,7):null;return{kind:"spool",material:e?.unknown===!0?"?":e?.type||t.state,color:i,active:e?.active===!0}}function Qs(t,e,n){let i=f("button","camera",e),a=f("img","",i);a.alt="",a.decoding="async",a.referrerPolicy="no-referrer";let r=f("span","camera-empty",i);r.append(K("mdi:video-off-outline"));let o=f("span","",r),s=f("span","camera-zoom",i);s.append(K("mdi:arrow-expand"));let l=f("span","",s),c,d,h,p,m=!1,x=!1;function y(){P(o,!c||m?p?"Caméra indisponible":"Camera unavailable":p?"Chargement de la caméra…":"Loading camera…")}function g(){if(!c||!x||document.visibilityState==="hidden")return;let A=new URL(c);A.pathname.startsWith("/api/camera_proxy/")&&A.origin===location.origin&&A.searchParams.set("_",Date.now()),a.src=A.href}function v(){clearInterval(d),d=void 0}function k(){v(),g(),x&&c&&n.startsWith("camera.")&&(d=setInterval(g,1e4))}return a.addEventListener("load",()=>{a.hidden=!1,r.hidden=!0}),a.addEventListener("error",()=>{m=!0,a.hidden=!0,r.hidden=!1,y()}),a.hidden=!0,{connect(){h||x||(globalThis.IntersectionObserver?(h=new IntersectionObserver(([A])=>{!h||x===A.isIntersecting||(x=A.isIntersecting,k())}),h.observe(i)):(x=!0,k()))},disconnect(){h?.disconnect(),h=void 0,x=!1,v()},update(A,M){p=M;let S=A.states?.[n],C=mn(S)?dt(S.attributes?.entity_picture):null;c!==C&&(c=C,m=!1,c||(a.removeAttribute("src"),a.hidden=!0,r.hidden=!1),k()),i.disabled=!S;let E=p?"Agrandir la caméra":"Enlarge camera";i.setAttribute("aria-label",E),P(l,p?"Agrandir":"Enlarge"),y(),Z(i,A,t,n,{tap_action:Gs})}}}function el(t,e){let n=f("section","ams",t),i=f("header","ams-header",n);P(f("h3","",i),"AMS");let a=f("span","",i),r=f("ul","spools",n),o=e.map((s,l)=>{let c=f("li","spool",r),d=f("span","slot",c);P(d,`A${l+1}`);let h=f("span","swatch",c);h.setAttribute("aria-hidden","true");let p=f("strong","material",c),m=f("span","in-use",c);return{id:s,row:c,swatch:h,material:p,active:m}});return{humidity:a,rows:o}}function tl(t,e){let n=f("style");n.textContent=Ia;let i=f("ha-card","printer");t.replaceChildren(n,i);let a=f("header","printer-header",i),r=K("mdi:printer-3d");f("span","device-icon",a).append(r);let o=f("div","device",a),s=f("h2","",o),l=f("p","",o),c=f("span","status",a);c.setAttribute("aria-live","polite");let d=e.camera_entity?Qs(t.host,i,e.camera_entity):null,h=f("section","progress",i),p=f("div","progress-values",h),m=f("div","completion",p),x=f("span","label",m),y=f("strong","percent",m),g=f("span","",y);P(f("small","",y)," %");let v=f("div","remaining",p),k=f("span","label",v),A=f("strong","",v),M=f("progress","",h);M.max=100;let S=f("div","timings",h),C=f("span","",S),E=f("span","",S),u=f("dl","measures",i),N=Us.filter(([L])=>e[L]||L==="layer_entity"&&e.total_layers_entity).map(([L,j,O])=>{let te=f("div","",u),B=f("dt","label",te),F=f("dd","",te),q=f("span","",F),Y=f("small","",F);return{id:e[L],fr:j,en:O,label:B,main:q,unit:Y,layer:L==="layer_entity"}});u.hidden=!N.length;let b=e.ams_humidity_entity||e.ams_tray_entities?.length?el(i,e.ams_tray_entities??[]):null,T=f("footer","controls",i),w=[["pause","mdi:pause","Pause","Pause"],["stop","mdi:stop","Arrêter","Stop"],["light","mdi:lightbulb-outline","Lumière","Light"]].map(([L,j,O,te])=>{let B=f("button",`command ${L}`,T),F=K(j);return B.append(F),{key:L,button:B,icon:F,label:f("span","",B),fr:O,en:te}}),z=xt(i,e.sections??[]);return{config:e,card:i,icon:r,name:s,job:l,status:c,camera:d,sections:z,progress:h,values:p,completion:m,progressLabel:x,percentage:g,remaining:v,remainingLabel:k,time:A,bar:M,timings:S,eta:C,elapsed:E,rows:N,ams:b,controls:T,actions:w}}function nl(t,e,n,i,a,r){let o=!e.entity||r!=="idle"&&!Da.has(r),s=y=>n.states?.[e[y]],l=V(s("progress_entity")?.state),c=l===null?null:Math.max(0,Math.min(100,l)),d=qa(s("remaining_time_entity"),i),h=Xs(s("end_time_entity"),n,i),p=qa(s("elapsed_time_entity"),i),m=!e.entity||r==="running"||r==="prepare";t.progress.hidden=!o,t.completion.hidden=!e.progress_entity||c===null,t.remaining.hidden=!e.remaining_time_entity||d===null||!m&&r!=="pause",t.bar.hidden=t.completion.hidden,t.eta.hidden=!h||!m,t.elapsed.hidden=p===null,t.values.hidden=t.completion.hidden&&t.remaining.hidden,t.timings.hidden=t.eta.hidden&&t.elapsed.hidden,t.progress.hidden||=t.values.hidden&&t.timings.hidden;let x=a?"Progression":"Progress";P(t.progressLabel,x),P(t.remainingLabel,a?"Temps restant":"Time remaining"),P(t.percentage,c===null?"":new Intl.NumberFormat(i,{maximumFractionDigits:0}).format(c)),t.bar.setAttribute("aria-label",x),t.bar.value=c??0,P(t.time,d),P(t.eta,(a?"Fin estimée à ":"Estimated finish at ")+(h??"")),P(t.elapsed,(a?"Écoulé ":"Elapsed ")+(p??""))}function il(t,e,n,i,a,r){let o=n.states?.[e.light_entity],s=r==="pause",l=s?e.resume_action:e.pause_action,c=typeof e.stop_action=="string"?{action:e.stop_action}:e.stop_action;jt(c)&&c.confirmation==null&&(c={...c,confirmation:{text:a?"Arrêter cette impression ?":"Stop this print?"}});for(let{key:d,button:h,icon:p,label:m,fr:x,en:y}of t.actions){let g=d==="pause",v=d==="light",k=g?l:v?Ys:c;h.hidden=g?!jt(e.pause_action)&&!jt(e.resume_action):v?!e.light_entity:!jt(c);let A=r==="running"||s||!g&&r==="prepare";if(h.disabled=v?!mn(o):!jt(k)||!A,v){let M=o?.state==="on";h.setAttribute("aria-pressed",String(M)),p.icon=M?"mdi:lightbulb-on":"mdi:lightbulb-outline"}g&&(p.icon=s?"mdi:play":"mdi:pause"),P(m,g&&s?a?"Reprendre":"Resume":a?x:y),Z(h,n,i,v?e.light_entity:e.entity,{tap_action:k})}t.controls.hidden=t.actions.every(({button:d})=>d.hidden)}function Oa(t,e,n,i){let a=mi.get(t);(!a||a.config!==i)&&(a?.camera?.disconnect(),a=tl(t,i),mi.set(t,a));let r=n.locale?.language||n.language||"en",o=(n.language||r).startsWith("fr"),s=n.states?.[e.entity]?.state?.toLowerCase()??"unavailable",l=Object.hasOwn(Ba,s)?Ba[s]:s,c=n.states?.[e.job_entity];P(a.name,e.name||(o?"Imprimante 3D":"3D printer")),a.icon.icon=e.icon||"mdi:printer-3d",a.job.hidden=!mn(c)||l==="idle",P(a.job,c?.state),a.card.dataset.status=l,a.status.hidden=!e.entity;let d=Object.hasOwn(Ra,l)&&Ra[l][o?0:1];P(a.status,d||Me(n,e.entity)),a.camera?.connect(),a.camera?.update(n,o),nl(a,e,n,r,o,l);for(let h of a.rows){P(h.label,o?h.fr:h.en);let p=Ce(n,h.id,void 0,h.layer?0:1),m=h.layer&&e.total_layers_entity?" / "+Ce(n,e.total_layers_entity,void 0,0).value:p.unit?" "+p.unit:"";P(h.main,p.numeric?p.value:"—"),P(h.unit,m)}if(a.ams){let h=Ce(n,e.ams_humidity_entity,void 0,0);a.ams.humidity.hidden=!e.ams_humidity_entity||!h.numeric,P(a.ams.humidity,(o?"Humidité ":"Humidity ")+h.text);for(let p of a.ams.rows){let m=Zs(n.states?.[p.id]),x=m.active&&["running","prepare","pause"].includes(l);p.row.dataset.kind=m.kind,p.row.toggleAttribute("data-active",!!x),p.swatch.style.setProperty("--spool",m.color??""),P(p.material,m.kind==="empty"?o?"Vide":"Empty":m.material||"—"),P(p.active,o?"Utilisé":"In use"),p.active.hidden=!x}}il(a,e,n,t.host,o,l),yt(a.sections,e,n,t.host)}function Wa(t){mi.get(t)?.camera?.disconnect()}var al=ln+bt+`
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
`,Va=new WeakMap,hi=t=>t&&(t.action??t)!=="none";function $a(t,e){if(hi(e))return f("button","measure-action",t)}function Ha(t,e,n,i,a,r,o){t&&(t.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),Z(t,e,n,i,{tap_action:a}))}function rl(t,e){let n=f("style");n.textContent=al;let i=f("ha-card");t.replaceChildren(n,i);let a=f("div","heading",i),r=[e.tap_action,e.hold_action,e.double_tap_action].some(hi),o=f(r?"button":"div","identity",a),s=f("span","icon",o),l=K("mdi:gauge");s.append(l);let c=f("span",null,o),d=f("span","name",c),h=f("span","subtitle",c),p=f(hi(e.badge?.tap_action)?"button":"span","badge",a),m=f("div","gauge-area",i),x=f("div","gauge",m),y=$a(m,e.value_tap_action),g=f("div","face",x),{paintDial:v}=sn(g),k=f("div","reading",g),A=f("span","label",k),M=f("div","number",k),S=f("span",null,M),C=f("span","unit",M),E=f("div","bounds",x),u=f("span",null,E),N=f("span",null,E),b=f("dl","measurements",i),T=(e.information??[]).map(z=>{let L=f("div",null,b),j=f("dt","measurement-name",L),O=f("dd","measurement-value",L);return{description:j,value:f("span",null,O),unit:f("span","unit",O),action:$a(L,z.tap_action)}});b.hidden=!T.length;let w=xt(i,e.sections??[]);return{config:e,card:i,identity:o,icon:s,glyph:l,name:d,subtitle:h,badge:p,gauge:x,paintDial:v,label:A,value:S,unit:C,lower:u,upper:N,gaugeAction:y,measurements:T,sections:w}}function Ka(t,e,n,i){let a=Ce(e,n.entity,n.attribute,i,n.fixed_precision);P(t.value,a.numeric?a.value:"—");let r=a.numeric?n.unit??a.unit:"";return P(t.unit,r),r}function Ua(t,e,n,i){let a=Va.get(t);(!a||a.config!==i)&&(a=rl(t,i),Va.set(t,a));let r=n.states[e.entity],o=r?.attributes.friendly_name??e.entity,s=(n.language||n.locale?.language||"").startsWith("fr"),l=e.name||o||(s?"Jauge":"Gauge"),c=e.label||o||l;a.card.style.setProperty("--tone",U(e.color)),a.glyph.icon=e.icon||r?.attributes.icon||"mdi:gauge",P(a.name,l),P(a.subtitle,e.subtitle),a.subtitle.hidden=!e.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let d=me(n,e);d&&a.icon.append(d),a.identity.localName==="button"&&Z(a.identity,n,t.host,e.entity,e);let h=e.badge,p=h?.name||(h?.entity?Me(n,h.entity):"");P(a.badge,p),a.badge.hidden=!p,a.badge.style.setProperty("--badge-tone",U(h?.color,"var(--quiet)")),a.badge.localName==="button"&&Z(a.badge,n,t.host,h.entity??e.entity,h);let{min:m=0,max:x=100,precision:y=1}=e,g=e.attribute?r?.attributes[e.attribute]:r?.state,v=V(g),k=v===null?null:Math.max(0,Math.min(1,(v-m)/(x-m)));a.paintDial(k||null),P(a.label,c);let A=Ka(a,n,e,y),M=[a.value.textContent,A].filter(Boolean).join(" ");Ha(a.gaugeAction,n,t.host,e.entity,e.value_tap_action,c,M);let S=e.unit??(e.attribute?"":r?.attributes.unit_of_measurement??""),C=new Intl.NumberFormat(n.locale?.language||n.language,{maximumFractionDigits:6}),E=u=>[C.format(u),S].filter(Boolean).join(" ");if(P(a.lower,E(m)),P(a.upper,E(x)),v===null)for(let u of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(u);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",m),a.gauge.setAttribute("aria-valuemax",x),a.gauge.setAttribute("aria-valuenow",Math.max(m,Math.min(x,v))),a.gauge.setAttribute("aria-valuetext",M);a.measurements.forEach((u,N)=>{let b=e.information[N],T=b.name||n.states[b.entity]?.attributes.friendly_name||b.entity;P(u.description,T);let w=Ka(u,n,b,b.precision??y),z=[u.value.textContent,w].filter(Boolean).join(" ");Ha(u.action,n,t.host,b.entity,b.tap_action,T,z)}),yt(a.sections,e,n,t.host)}var ol=bt+`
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
`,Ja=new WeakMap,Ga="mdi:format-list-bulleted";function sl(t,e){let n=f("style");n.textContent=ol;let i=f("ha-card");t.replaceChildren(n,i);let a=f("header","details-heading",i),r=f("span","details-icon",a),o=K(Ga);r.append(o);let s=f("h2","details-name",a),l=xt(i,e.sections??[]);return{config:e,card:i,icon:r,glyph:o,name:s,sections:l}}function Ya(t,e,n,i){let a=Ja.get(t);(!a||a.config!==i)&&(a=sl(t,i),Ja.set(t,a));let r=(n.language||n.locale?.language||"").startsWith("fr");P(a.name,e.name||(r?"Détails":"Details")),a.glyph.icon=e.icon||Ga,a.card.style.setProperty("--tone",U(e.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let o=me(n,e);o&&a.icon.append(o),yt(a.sections,e,n,t.host)}var ll=`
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
`,Xa=new WeakMap;function ze(t,e){let n=document.createElement(t);return n.className=e,t==="button"&&(n.type="button"),n}function cl(t){let e=Xa.get(t);if(e?.card.parentNode===t)return e;let n=document.createElement("style");n.textContent=ll;let i=ze("ha-card","square"),a=ze("button","surface"),r=ze("div","body"),o=ze("span","main-icon"),s=ze("div","title"),l=ze("button","value"),c=ze("span","number"),d=ze("span","unit");l.append(c,d);let h=ze("button","secondary"),p=ze("span","art");p.setAttribute("aria-hidden","true");let m=ze("div","footer"),x=ze("div","buttons"),y=ze("span","alert");m.append(h,x),r.append(o,s,l,p,m),i.append(a,r,y),t.replaceChildren(n,i);let g={card:i,body:r,surface:a,icon:o,title:s,value:l,number:c,unit:d,secondary:h,art:p,buttons:x,alert:y,subViews:new Map};return Xa.set(t,g),g}function hn(t,e){let n=e==null?"":String(e);t.textContent!==n&&(t.textContent=n)}function dl(t,e,n){if(t._signatureText===e&&t._signatureBold===n)return;t._signatureText=e,t._signatureBold=n;let a=(n?String(e).split(/(\*\*[^*\n]+\*\*)/g):[String(e)]).map((r,o)=>{if(o%2===0)return document.createTextNode(r);let s=document.createElement("strong");return s.textContent=r.slice(2,-2),s});t.replaceChildren(...a)}function fi(t,e,n,i){let a=JSON.stringify([n,i.icon,i.image,i.illustration,e.themes?.darkMode,e.states?.[n]?.attributes?.entity_picture,e.states?.[n]?.attributes?.icon,!!e.states?.[n]]);t._signatureArt!==a&&(t.replaceChildren(qe(e,n,i)),t._signatureArt=a);let r=t.firstElementChild;return r?.localName==="ha-state-icon"&&(r.hass=e,r.stateObj=e.states?.[n]),r}function ul(t){return(t.sub_buttons??[]).flatMap((e,n)=>e?[{...e,entity:e.entity||t.entity,index:n}]:[])}function pl(t,e){if(t.auto_height||t.controls==="measure"||e.length!==1)return!1;let[n]=e,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function ml(t){return t.type==="switch"&&!t.tap_action?{...t,tap_action:{action:"toggle"}}:t}function hl(t,e,n,i){let{buttons:a,card:r,subViews:o}=t,s=ul(n),l=s.filter(m=>Fe(i,m.visibility,m.entity)),c=new Set(l.map(m=>m.index));for(let[m,x]of o)c.has(m)||(x.element.remove(),o.delete(m));let d=null;for(let m of l){let x=o.get(m.index);if(!x){let N=ze("button","sub"),b=ze("span","sub-icon"),T=ze("span","sub-label"),w=ze("span","sub-alert");N.append(b,T,w),x={element:N,icon:b,label:T,badge:w},o.set(m.index,x)}let{element:y,icon:g,label:v,badge:k}=x;y.dataset.position=String(m.index+1),y.dataset.pinIndex=String(m.index+1),(y.previousElementSibling!==d||y.parentNode!==a)&&a.insertBefore(y,d?d.nextElementSibling:a.firstElementChild),d=y;let A=i.states?.[m.entity],M=m.type==="switch",S=m.name??A?.attributes?.friendly_name??m.entity??"",C=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&C.push(S),(m.show_state||m.attribute)&&C.push(Ye(i,m.entity,m));let E=C.join(" · ");hn(v,E),v.hidden=!E||M,y.setAttribute("aria-label",[S,...C.filter(N=>N!==S)].filter(Boolean).join(" · ")),y.title=y.getAttribute("aria-label"),y.classList.toggle("switch",M),M?(y.setAttribute("role","switch"),y.setAttribute("aria-checked",["on","locked","open"].includes(A?.state)?"true":"false")):(y.removeAttribute("role"),y.removeAttribute("aria-checked")),g.hidden=m.show_icon===!1||M,g.hidden||fi(g,i,m.entity,{icon:m.icon}),je(y,{...m,color:m.color??n.color},i,m.entity);let u=me(i,n,m.entity?[m.entity]:[]);k.replaceChildren(...u?[u]:[]),Z(y,i,e.host,m.entity,ml(m))}a.toggleAttribute("hidden",l.length===0);let h=n.controls==="measure",p=pl(n,s);a.classList.toggle("measure",h),a.classList.toggle("corner",p),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",p&&l.length>0)}var Za={tap_action:{action:"more-info"}};function Qa(t,e,n){let i=cl(t),{card:a,surface:r,icon:o,title:s,value:l,number:c,unit:d,secondary:h,art:p,alert:m}=i,x=e.entity,y=n.states?.[x],g=e.name??y?.attributes?.friendly_name??x??"",v=De(n,e.secondary,x),k=v.text.trim()!=="",A=e.state==null?Ce(n,x,e.attribute,e.precision):{value:String(e.state),unit:"",text:String(e.state)},M=A.unit,S=e.illustration||e.image,C=!1;if(S){let z=fi(p,n,x,e);C=!!z&&(z.localName==="img"||!!z.querySelector("img"))}p.toggleAttribute("hidden",!C),o.toggleAttribute("hidden",e.show_icon===!1||e.show_icon!==!0&&!!S),o.hidden||(fi(o,n,x,{icon:e.icon}),je(o,e,n,x)),a.classList.toggle("no-icon",o.hidden),a.classList.toggle("illustrated",C),a.classList.toggle("art-centered",C&&e.art_align==="center"),a.classList.toggle("card-action-only",e.card_only_action===!0);let E=V(e.progress_max);a.toggleAttribute("data-progress",E>0),E>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(V(y?.state)??0)*100/E))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",e.auto_height===!0),a.classList.toggle("no-hover",e.hover===!1),a.classList.toggle("multiline",e.multiline===!0),a.classList.toggle("tint",String(e.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",e.center_value_without_secondary===!0&&!k&&!e.auto_height&&!C&&e.controls!=="measure"),a.style.setProperty("--dp-accent",U(e.color));let u=U(e.border_color,"");a.style.boxShadow=u?"inset 0 0 0 2px "+u:"",hn(s,g),s.toggleAttribute("hidden",e.show_name===!1),s.title!==g&&(s.title=g),hn(c,A.value),hn(d,M),l.toggleAttribute("hidden",e.show_state===!1||A.value==="");let N=[A.value,M].filter(Boolean).join(" ");l.title!==N&&(l.title=N);let b=[g,N].filter(Boolean).join(" · ");l.ariaLabel!==b&&(l.ariaLabel=b),l.disabled=e.card_only_action===!0,Z(l,n,t.host,x,Za),h.toggleAttribute("hidden",!k),dl(h,v.text,e.secondary_bold===!0),h.title!==v.text&&(h.title=v.text),h.toggleAttribute("disabled",!v.entity||e.card_only_action===!0),h.style.pointerEvents=v.entity?"":"none",v.entity&&Z(h,n,t.host,v.entity,Za),r.ariaLabel!==g&&(r.ariaLabel=g),Z(r,n,t.host,x,e),hl(i,t,e,n);let T=fe(e),w=me(n,e,T);m.classList.toggle("on-icon",!o.hidden),m.replaceChildren(...w?[w]:[]),ke(a,n,e,T)}function fn(t,e=Date.now()){let n=t?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=t.state==="playing"&&Number.isFinite(a),o=Math.min(i??1/0,n.media_position+(r?Math.max(0,e-a)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||o<i)}}function He(t){let e=Math.floor(t/3600),n=Math.floor(t/60)%60;return(e?e+":"+String(n).padStart(2,"0"):String(n))+":"+String(t%60).padStart(2,"0")}var Ft=new WeakMap,Ie={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},gn=new Set(["off","standby"]),ir=new Set(["switch","light","input_boolean","fan","remote"]),er={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},fl=`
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
`;function bn(t){return!!t&&!["unknown","unavailable"].includes(t.state)}function Xe(t,e){return(Number(t?.attributes?.supported_features)&e)!==0}function gl(t,e){if(t.control&&t.control!=="auto")return t.control;let n=t.entity.split(".")[0];if(ir.has(n))return"power";if(n!=="media_player")return"none";let i=e?.attributes?.device_class;return i==="receiver"&&Xe(e,Ie.volume)?"volume":["tv","projector"].includes(i)&&Xe(e,Ie.turn_on|Ie.turn_off)?"power":Xe(e,Ie.play|Ie.pause)?"play_pause":Xe(e,Ie.volume)?"volume":Xe(e,Ie.turn_on|Ie.turn_off)?"power":"none"}function ar(t,e,n){if(!bn(e))return;let i=t.entity.split(".")[0],a=gn.has(e.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(ir.has(i)||i==="media_player"&&Xe(e,Ie[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&Xe(e,Ie.volume))return"media_player.volume_set";if(n==="play_pause"){let r=e.state==="playing"||e.state==="buffering";if(Xe(e,r?Ie.pause:Ie.play))return r?"media_player.media_pause":"media_player.media_play"}}}function rr(t,e,n){return t.secondary!=null||!t.entity.startsWith("media_player.")||!bn(e)||gn.has(e.state)||!e.attributes.media_title||n==="volume"&&e.attributes.source?null:fn(e)}function bl(t,e,n,i,a=rr(e,n,i)){if(e.secondary===!1)return"";if(e.secondary!=null)return De(t,e.secondary,e.entity).text;if(!bn(n))return Me(t,e.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:e.entity.startsWith("media_player.")&&!gn.has(n.state)&&r.media_title?a?r.media_title+" · "+He(a.position):r.media_title:Me(t,e.entity)}function or(t){let{hass:e,item:n,entity:i,mode:a}=t.current,r=rr(n,i,a);t.ticking=!!r?.ticking;let o=bl(e,n,i,a,null),s=r?" · "+He(r.position):"";if(t.detail.classList.toggle("with-clock",!!r),t.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),d=" · "+He(c);t.clock.dataset.reserve!==d&&(t.clock.dataset.reserve=d)}P(t.detailLabel,o),P(t.clockValue,s);let l=[t.name.textContent,o+s].filter(Boolean).join(" · ");t.main.title!==l&&(t.main.title=l)}function sr(t){let e=!document.hidden&&Array.from(t.rows.values()).some(n=>n.ticking);e&&!t.clock?t.clock=setInterval(t.tick,1e3):!e&&t.clock&&(clearInterval(t.clock),t.clock=void 0)}var gi=t=>t==null||t==="none"||t.action==="none";function tr(t,e){let{current:n,host:i}=t,a=ar(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:e/100}),xe(n.hass,i,n.item.entity,r,e==null?t.command:t.input)}function xl(t){let e=f("article","activity"),n=f("button","main"),i=f("span","art"),a=f("span","copy"),r=f("span","name"),o=f("span","detail"),s=f("span","detail-label",o),l=f("span","detail-clock",o),c=f("span","clock-value",l);a.append(r,o),n.append(i,a);let d=f("button","command"),h=K("mdi:power");d.append(h);let p=f("label","volume"),m=f("input","level"),x=f("output","percentage");m.type="range",m.min=0,m.max=100,m.step=1,x.setAttribute("aria-hidden","true"),p.append(m,x),e.append(n,d,p);let y={el:e,host:t,main:n,art:i,name:r,detail:o,detailLabel:s,clock:l,clockValue:c,command:d,glyph:h,volume:p,input:m,output:x};d.addEventListener("click",()=>tr(y)),m.addEventListener("pointerdown",()=>{clearTimeout(y.reconcile),y.dragging=!0});for(let g of["pointerup","pointercancel","lostpointercapture","blur"])m.addEventListener(g,()=>{y.dragging=!1});return m.addEventListener("input",()=>{x.textContent=m.value+" %"}),m.addEventListener("change",()=>{tr(y,Number(m.value)),clearTimeout(y.reconcile),y.reconcile=setTimeout(()=>{!y.dragging&&y.el.isConnected&&y.serverLevel!=null&&(m.value=String(y.serverLevel),x.textContent=y.serverLevel+" %")},2e3)}),y}function yl(t,e,n,i,a){let r=t.current?.hass,o=t.policyParent!==n||t.policyItem!==e;if(!o&&r&&r.connection===i.connection&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&t.ids.every(m=>r.states?.[m]===i.states?.[m])&&t.alertSensors.every(m=>r.states?.[m]===i.states?.[m]))return;let s=i.states?.[e.entity],l=gl(e,s);t.current={hass:i,item:e,entity:s,mode:l};let c=e.name??s?.attributes?.friendly_name??e.entity;t.el.classList.toggle("media",e.entity.startsWith("media_player.")),t.el.setAttribute("aria-label",c),t.name.textContent=c,or(t),t.main.disabled=e.tap_action!=null&&gi(e.tap_action)&&gi(e.hold_action)&&gi(e.double_tap_action),Z(t.main,i,t.host,e.entity,e);let d=JSON.stringify([e.entity,e.illustration||e.image,e.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(t.artKey!==d){let m=qe(i,e.entity,e);t.artwork?t.artwork.replaceWith(m):t.art.append(m),t.artwork=m,t.artKey=d}else t.artwork.localName==="ha-state-icon"&&(t.artwork.hass=i,t.artwork.stateObj=s);o&&(t.policyParent=n,t.policyItem=e,t.policy={alert_manager:Nt(n.alert_manager,e.alert_manager)},t.alertSensors=Gt(t.policy),t.ids=fe(e));let h=t.alertSensors.map(m=>i.states?.[m]);if(o||t.lang!==a||h.some((m,x)=>t.sources[x]!==m)){let m=me(i,t.policy,t.ids);t.badge?.remove(),m&&t.art.append(m),t.badge=m,t.sources=h,t.lang=a,ke(t.el,i,t.policy,t.ids)}let p=ar(e,s,l);if(t.command.hidden=!["power","play_pause"].includes(l),t.volume.hidden=l!=="volume",!t.command.hidden){let m=["playing","buffering"].includes(s?.state),x=bn(s)&&!gn.has(s.state);t.glyph.icon=l==="power"?"mdi:power":m?"mdi:pause":"mdi:play",t.command.dataset.mode=l,t.command.disabled=!p;let y=l==="power"?a[x?5:4]:a[m?7:6];t.command.title=y+" · "+c,t.command.setAttribute("aria-label",t.command.title),l==="power"?t.command.setAttribute("aria-pressed",String(x)):t.command.removeAttribute("aria-pressed")}if(l==="volume"){let m=s?.attributes?.volume_level,x=typeof m=="number"&&Number.isFinite(m),y=x?Math.round(Math.max(0,Math.min(1,m))*100):null;t.input.disabled=!p||!x,t.input.setAttribute("aria-label",a[8]+" · "+c);let g=y!==t.serverLevel;t.serverLevel=y,!t.dragging&&g&&(t.input.value=String(y??0),t.output.textContent=x?y+" %":"—")}}function bi(t){let{rail:e,prev:n,next:i}=t,a=e.scrollWidth>t.frame.clientWidth+1,r=Math.abs(e.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=e.scrollWidth-e.clientWidth-1}function nr(t,e){let{rail:n}=t,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),o=e>0?r.find(s=>s>1):r.findLast(s=>s<-1);n.scrollBy({left:(o??e*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function vl(t){let e=document.createElement("style");e.textContent=fl;let n=f("div","carousel"),i=f("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=f("button","step"),r=f("button","step"),o=f("div","empty");a.append(K("mdi:chevron-left")),r.append(K("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,o),t.replaceChildren(e,n);let s={root:t,frame:n,rail:i,prev:a,next:r,empty:o,rows:new Map,subscriptions:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),s.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",s.onTab,!0),a.addEventListener("click",()=>nr(s,-1)),r.addEventListener("click",()=>nr(s,1)),i.addEventListener("scroll",()=>bi(s),{passive:!0}),s.tick=()=>{if(!document.hidden)for(let l of s.rows.values())l.ticking&&or(l);sr(s)},document.addEventListener("visibilitychange",s.tick),s.observer=new ResizeObserver(()=>{s.navigationFrame=requestAnimationFrame(()=>bi(s))}),s.observer.observe(i),Ft.set(t,s),s}function lr(t){for(let e of t.subscriptions.values())e.disposed=!0,e.stop?.();t.subscriptions.clear()}function wl(t,e,n){if(t.config===e&&t.connection===n.connection)return;t.connection!==n.connection&&lr(t);let i=new Map;t.itemRules=new WeakMap,t.config=e,t.connection=n.connection;function a(){t.refreshPending||(t.refreshPending=!0,queueMicrotask(()=>{t.refreshPending=!1,Ft.get(t.root)===t&&xi(t.root,t.config,t.hass)}))}function r(o,s,l){if(!o||o.enabled===!1)return;let c=o.condition==="screen"&&typeof o.media_query=="string",d=lt(o)&&n.connection?.subscribeMessage;if(!c&&!d){Array.isArray(o.conditions)&&o.conditions.forEach(y=>r(y,s,l));return}let h=c?o:ct(o,s.entity),p=JSON.stringify(h),m=i.get(p)??t.subscriptions.get(p),x=m??{};if(i.set(p,x),l.set(o,x),!m)if(c){let y=matchMedia(o.media_query);y.addEventListener("change",a),x.stop=()=>y.removeEventListener("change",a)}else n.connection.subscribeMessage(y=>{if(x.disposed)return;let g=typeof y.result=="boolean"?y.result:void 0;x.result!==g&&(x.result=g,a())},{type:"subscribe_condition",condition:h}).then(y=>{if(x.disposed)return y();x.stop=y}).catch(()=>{})}for(let o of e.items??[])if(Array.isArray(o?.visibility)){let s=new Map;t.itemRules.set(o,s),o.visibility.forEach(l=>r(l,o,s))}for(let[o,s]of t.subscriptions)i.has(o)||(s.disposed=!0,s.stop?.());t.subscriptions=i}function cr(t){let e=Ft.get(t);if(e){Ft.delete(t),lr(e),e.observer.disconnect(),cancelAnimationFrame(e.navigationFrame),document.removeEventListener("keydown",e.onTab,!0),document.removeEventListener("visibilitychange",e.tick),clearInterval(e.clock);for(let n of e.rows.values())clearTimeout(n.reconcile);nt(e,!0)}}function xi(t,e,n){let i=Ft.get(t)??vl(t);i.hass=n,wl(i,e,n);let a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=er[a]??er.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",e.name??r[0]);let o=new Map;for(let[c,d]of(e.items??[]).entries())typeof d?.entity=="string"&&Fe(n,d.visibility,d.entity,h=>i.itemRules.get(d)?.get(h)?.result)&&o.set(c,d);for(let[c,d]of i.rows)o.has(c)||(clearTimeout(d.reconcile),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let s=null;for(let[c,d]of o){let h=i.rows.get(c);h||(h=xl(t.host),h.el.dataset.pinIndex=String(c+1),i.rows.set(c,h),i.observer.observe(h.el),i.rail.insertBefore(h.el,s?s.nextElementSibling:i.rail.firstElementChild)),yl(h,d,e,n,r),s=h.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=r[1];let l=!o.size&&e.hide_empty===!0&&!t.host.editMode&&!t.host.preview;nt(i,!l),bi(i),sr(i)}var dr=new WeakMap,xn=new WeakMap,_l=6e4,kl=1024,Al=new Set(["tap_action","hold_action","double_tap_action","pause_action","resume_action","stop_action","visibility","alert_manager","pin","reactions"]),Sl=t=>typeof t=="string"&&/{[{%#]/.test(t);function ur(t){let e=Se(t)==="flow",n=[];function i(a,r,o){if(Sl(a))n.push({path:r,template:a,entity:o});else if(a&&typeof a=="object"){let s=e&&r.at(-2)==="slots"?a.primary:null,l=typeof s=="string"&&s.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],c=a.entity||l||o;for(let[d,h]of Object.entries(a))d!=="entity"&&!Al.has(d)&&i(h,[...r,d],c)}}return i(t,[],t.entity),n}function Cl(t,e,n){let i=dr.get(t);i||dr.set(t,i=new Map);let a=JSON.stringify([e.template,e.entity||""]),r=i.get(a);if(!r){let o=xn.get(t)?.get(a);xn.get(t)?.delete(a),r={listeners:new Set,value:o?.expires>Date.now()?o.value:""},i.set(a,r);let s={type:"render_template",template:e.template,strict:!1,report_errors:!0};e.entity&&(s.variables={entity:e.entity,config:{entity:e.entity}}),r.subscription=Promise.resolve().then(()=>t.subscribeMessage(l=>{if(!r.listeners.size)return;r.received=!l.error;let c=l.error?"":l.result??"";if(c!==r.value){r.value=c;for(let d of r.listeners)d(c)}},s)).catch(()=>{})}return r.listeners.add(n),n(r.value),()=>{if(r.listeners.delete(n),!r.listeners.size){if(i.delete(a),r.received){let o=xn.get(t);o||xn.set(t,o=new Map),o.set(a,{value:r.value,expires:Date.now()+_l}),o.size>kl&&o.delete(o.keys().next().value)}r.subscription.then(o=>o?.()).catch(()=>{})}}}function pr(t,e,n,i){if(!e.length)return{config:t,dispose(){}};let a=structuredClone(t),r=[];for(let o of e){let s=o.path.slice(0,-1).reduce((h,p)=>h[p],a),l=o.path.at(-1),c=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),h=>h[1]||h[2]))],d=["secondary","value_secondary"].includes(l)&&c.length===1;s[l]=d?{text:"",entity:c[0]}:"",n?.subscribeMessage&&r.push(Cl(n,o,h=>{(d?s[l].text:s[l])!==h&&(s[l]=d?{text:h,entity:c[0]}:h,i())}))}return{config:a,dispose(){for(let o of r)o()}}}var yn=new Map,yi=36e5,zl=24*yi;function It(t,e,n=0){let i=yn.get(e);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},yn.size>=32&&yn.clear(),yn.set(e,i));let a=l=>{let c=i.formatter.formatToParts(l),d=h=>Number(c.find(p=>p.type===h).value);return Date.UTC(d("year"),d("month")-1,d("day"))},r=a(t)+n*zl;if(i.dates.has(r))return i.dates.get(r);let o=(r-36*yi)/1e3,s=(r+36*yi)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);a(l*1e3)<r?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,s*1e3),s*1e3}var mr=new WeakMap;function hr(t,e,n,i=Date.now()){let a=[...new Set(e)].sort();if(!a.length||a.length>16||typeof t?.callWS!="function")return Promise.resolve(null);let r;try{r=It(i,n)}catch{return Promise.resolve(null)}let o=t.connection||t,s=mr.get(o);s||mr.set(o,s=new Map);let l=JSON.stringify([t.user?.id,n,r,a]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let d={at:i,pending:!0},h={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>t.callWS(h)).then(p=>{let m=new Map;for(let x of a){let y=null;for(let g of Array.isArray(p?.[x])?p[x]:[]){let v=new Date(g.start).getTime();v>=r&&v<i&&Number.isFinite(g.change)&&(y=(y??0)+g.change)}m.set(x,y)}return m}).catch(()=>null).finally(()=>{d.pending=!1}),s.set(l,d),d.promise}function vi(t){return!Array.isArray(t)||!t.every(e=>typeof e=="string"&&e.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(e))?null:[...new Set(t)]}function vt(t){if(!t)return null;let e=vi(t.statistic_ids),n=vi(t.subtract_statistic_ids??[]),i=vi(t.part_statistic_ids??[]),a=t.operation??"sum",r=t.factor??1;if(!e?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(s=>e.includes(s))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(s=>!e.includes(s)):i.length))return null;let o=[...new Set([...e,...n,...i])];return o.length>16?null:{total:e,subtract:n,part:i,operation:a,ids:o,factor:t.negate===!0?-r:r}}function wi(t,e){if(!t||!e||t.ids.some(r=>!Number.isFinite(e.get(r))))return null;let n=r=>r.reduce((o,s)=>o+e.get(s),0),i=n(t.total)-n(t.subtract);if(t.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(t.part)/i)))}let a=i*t.factor;return Number.isFinite(a)?a:null}var fr=`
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
${ut}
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

`;var Rt=new WeakMap,it={action:"more-info"},Ke={action:"none"},_i=t=>t===!0||t==="true",El=t=>["off","idle","standby","closed","unknown","unavailable"].includes(t),vn=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t);function br(t,e,n){if(e=String(e??""),!(t._value===e&&t._bold===n)){if(t._value=e,t._bold=n,!n){P(t,e);return}t.replaceChildren(...e.split(/\*\*(.+?)\*\*/g).map((i,a)=>{if(!(a%2))return document.createTextNode(i);let r=f("strong");return r.textContent=i,r}))}}function _t(t,e,n,i,a){let r=i?.tap_action??a;t.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,Z(t,e.hass,e.root.host,n,{...i,tap_action:r||Ke})}function ki(t){return(t.sub_buttons??[]).flatMap((e,n)=>e?[{...e,entity:We(e)?e.entity:e.entity||t.entity,index:n+1}]:[])}function at(t,e){return String(t?.css_class||"").split(/\s+/).includes(e)}var wn={temperature_entity:"room-temperature",humidity_entity:"room-humidity"},Ml=Object.keys(wn);function We(t){return Ml.find(e=>at(t,wn[e]))}function xr(t,e){return ki(t).find(n=>at(n,wn[e]))?.entity}function Ll(t,e){let n=ki(t),i=n.filter(h=>Fe(e,h.visibility,h.entity)),a=!!(t.illustration||t.image);function r(h){let p=wn[h],m=i.find(y=>at(y,p)),x=m?.entity;return x&&m?.show_state!==!1?{...m,entity:x,label:"",cls:p}:null}let o=r("temperature_entity"),s=a?null:r("humidity_entity"),l=n.some(h=>at(h,"room-temperature")),d=(t.state!=null||t.entity&&(t.show_state??!l))&&t.show_state!==!1?{...t,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:d?[d]:[o,s].filter(Boolean),buttons:i.filter(h=>!We(h))}}function Nl(t,e){let n=[];if(t.show_state!==!1&&(t.entity||t.state!=null)){let i=t.name??e.states[t.entity]?.attributes.friendly_name,a=t.show_name!==!1&&(t.variant==="strip"||t.title&&t.title!==i);n.push({...t,label:a?i:"",icon:t.metric_icon,primary:!0,slot:1,tap_action:t.value_tap_action})}for(let[i,a]of(Array.isArray(t.information)?t.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||_i(a.enabled))&&Fe(e,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function yr(t,e){let n=t.states[e.entity],i=n?.attributes||{},a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=e.state??(a&&(i.media_title||i.app_name)||Me(t,e.entity)),o=[a&&(i.media_artist||i.media_series_title),i.source,De(t,e.secondary,e.entity).text],s=new Set([String(r).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||s.has(d)?!1:(s.add(d),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function Ai(t,e,n,i){let a=e.states[n],r=JSON.stringify([n,i.icon,i.image,i.illustration,e.themes?.darkMode,a?.attributes?.icon,a?.attributes?.entity_picture]);r!==t._artKey&&(t._artKey=r,t.replaceChildren(qe(e,n,i))),t.firstChild?.localName==="ha-state-icon"&&(t.firstChild.hass=e,t.firstChild.stateObj=a)}function Tl(t){let e=f("style");e.textContent=fr;let n=f("ha-card"),i=f("button","surface",n),a=f("div","body",n),r=f("div","header",a),o=f("div","glyph",r),s=f("div","name",r),l=f("span","title-detail",r),c=f("div","metrics",a),d=f("button","detail",a),h=f("div","art",a),p=f("div","art-inner",h),m=f("button","art-trigger",h),x=f("div","badges",r),y=f("div","alert",a),g=f("div","footer",n),v=f("div","commands",g),k=f("div","native",g),A=f("div","progress",n),M=f("span","elapsed",A),S=f("progress","",A),C=f("span","total",A),E={root:t,card:n,surface:i,body:a,header:r,glyph:o,name:s,titleDetail:l,metrics:c,detail:d,artwork:h,artInner:p,artButton:m,badges:x,alert:y,footer:g,commands:v,native:k,progress:A,elapsed:M,bar:S,total:C,rows:new Map,subs:new Map};return t.replaceChildren(e,n),Rt.set(t,E),E}function vr(t,e,n,i){let a=Rt.get(t);(!a||a.card.parentNode!==t)&&(_n(t),a=Tl(t)),a.config=e,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!e.multiline),r.classList.toggle("no-hover",e.hover===!1),r.style.setProperty("--accent",U(e.color));let o=U(e.border_color,"");r.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";_i(e.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",s||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=fe(e),c=me(n,e,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),ke(r,n,e,l),_t(a.surface,a,e.entity,e,vn(e.entity)?it:Ke),a.surface.setAttribute("aria-label",e.title||e.name||n.states[e.entity]?.attributes.friendly_name||e.entity||"Signature"),a}function wr(t,e,n){let{config:i,hass:a}=t;P(t.name,e),P(t.titleDetail,i.title_detail??""),t.titleDetail.hidden=!i.title_detail,t.glyph.hidden=!n,n&&(Ai(t.glyph,a,i.entity,{icon:i.icon}),je(t.glyph,i,a,i.entity)),t.header.hidden=!e&&!n&&t.badges.hidden}function _r(t,e,n){let{hass:i,config:a}=t;if(n){Ai(t.artInner,i,a.entity,e);let s=t.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}t.artwork.hidden=!n,t.body.classList.toggle("has-art",!!n);let r=V(e?.illustration?.width_ratio);t.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let o=n?t.body:t.header;return t.badges.parentNode!==o&&o.append(t.badges),!!n}function Pl(t){let e=f("div","metric"),n=f("div","label",e),i=f("button","value",e),a=f("span","metric-icon",i),r=t.cls==="room-temperature"?f("span","temperature-reading",i):i,o=f("span","number",r),s=f("span","unit",r),l=f("button","detail",e),c=f("div","inline-commands",e);return{el:e,label:n,value:i,glyph:a,number:o,unit:s,detail:l,inline:c}}function jl(t,e){let n=String(t??"").trim();if(e)return{value:n,unit:e};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function gr(t,e,n){if(n===null)return{value:"—",unit:""};let i=Math.max(0,Math.min(6,Math.trunc(V(e.decimals)??2))),a=Math.abs(n)<.5/10**i?0:n;return{value:new Intl.NumberFormat(t.locale?.language||t.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(a),unit:e.unit||""}}function wt(t,e,n,i){let{hass:a}=e,r;n.statistics?r=gr(a,n.statistics,wi(vt(n.statistics),i)):r=n.state!=null?jl(n.state,n.unit):Ce(a,n.entity,n.attribute,n.precision);let o=n.unit??r.unit,s=o;if(n.cls==="room-temperature"){let d=r.text??n.state;o&&(s=typeof d=="string"&&d.startsWith(r.value)&&d.endsWith(o)?d.slice(r.value.length):" "+o),t.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}P(t.number,r.value),P(t.unit,s),t.unit.hidden=!s;let l=n.tap_action??(vn(n.entity)?it:Ke);_t(t.value,e,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(vn(n.entity)?it:Ke)},l),t.value.setAttribute("aria-label",[n.label,r.value,o].filter(Boolean).join(" "));let c=De(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=gr(a,n.secondary_statistics,wi(vt(n.secondary_statistics),t.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}br(t.detail,c.text,e.config.secondary_bold),t.detail.hidden=!c.text,_t(t.detail,e,c.entity||n.entity,{},c.entity?it:l),n.index?(t.value.dataset.pinIndex=n.index,t.detail.dataset.pinIndex=n.index):(delete t.value.dataset.pinIndex,delete t.detail.dataset.pinIndex)}function Si(t,e,n){let{hass:i}=e;if(t.el.className="metric "+(n.cls||""),P(t.label,n.label),t.label.hidden=!n.label,t.glyph.hidden=!n.icon,n.icon&&(t.glyph._icon!==n.icon&&(t.glyph._icon=n.icon,t.glyph.replaceChildren(K(n.icon))),je(t.glyph,{...n,show_background:!1},i,n.entity)),t.item=n,!n.statistics){t.request=null,wt(t,e,n,null);return}let a=vt(n.statistics),r=vt(n.secondary_statistics);if(!a){t.request=null,wt(t,e,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...a.ids,...r?.ids||[]])];t.secondaryValid=!!r&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=t.secondaryValid?s:a.ids,c=Date.now(),d;try{d=It(c,o)}catch{t.request=null,wt(t,e,n,null);return}let h=JSON.stringify([i.user?.id,o,d,l]),p=i.connection||i;if((t.statisticsKey!==h||t.connection!==p)&&(t.statisticsKey=h,t.connection=p,t.changes=null),document.hidden){wt(t,e,n,t.changes);return}let m=hr(i,l,o,c);t.request!==m&&(t.request=m,m.then(x=>{if(!(t.request!==m||!t.el.isConnected||Rt.get(e.root)!==e)){if(It(Date.now(),o)!==d){Si(t,e,t.item);return}t.changes=x,wt(t,e,t.item,x)}})),wt(t,e,n,t.changes)}function Fl(t){let e=[...t.rows.values()].some(n=>vt(n.item?.statistics));e!==!!t.refreshStatistics&&(e?(t.refreshStatistics=()=>{if(clearTimeout(t.statisticsTimer),!document.hidden){for(let n of t.rows.values())n.item.statistics&&Si(n,t,n.item);t.statisticsTimer=setTimeout(t.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",t.refreshStatistics),document.hidden||(t.statisticsTimer=setTimeout(t.refreshStatistics,6e4-Date.now()%6e4+10))):kr(t))}function kr(t){clearTimeout(t.statisticsTimer),t.refreshStatistics&&document.removeEventListener("visibilitychange",t.refreshStatistics),t.refreshStatistics=null}function Ar(t,e,n){t.children[n]!==e&&t.insertBefore(e,t.children[n]||null)}function Sr(t,e){let n=new Set;e.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let o=t.rows.get(r);o||t.rows.set(r,o=Pl(i)),Ar(t.metrics,o.el,a),Si(o,t,i)});for(let[i,a]of t.rows)n.has(i)||(a.request=null,a.el.remove(),t.rows.delete(i));Fl(t),t.metrics.hidden=e.length===0}function Il(t,e){let n=e.type==="select";if(n)return{...Ge(t.root.host),selector:n};let i=f("button","sub"),a=f("span","glyph",i),r=f("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function Rl(t,e,n){let{hass:i}=e,a=t.el,r=i.states[n.entity],o=n.name??r?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(t.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",o||"Commande"),a.title=o,t.selector){t.update(i,n.entity,o,s,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!El(r.state):_i(n.active),c=n.type==="badge"||at(n,"room-status"),d=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",d),d==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let h=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&h.push(o),!c&&(n.show_state||n.attribute)&&h.push(Ye(i,n.entity,n)),P(t.caption,h.join(" ")),t.caption.hidden=!h.length,t.glyph.hidden=n.show_icon===!1,Ai(t.glyph,i,n.entity,{icon:n.icon});let p=l&&r?.attributes?.rgb_color,m=Array.isArray(p)&&p.length===3&&p.every(Number.isFinite)?"rgb("+p.join(",")+")":void 0,x=n.color||m||(l?e.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",U(x)),je(t.glyph,{...n,color:x,show_background:!c&&n.show_background!==!1},i,n.entity);let y=U(n.icon_outline_color,"");t.glyph.style.webkitTextStroke=y?"1.5px "+y:"";let g=d==="switch"?{action:"toggle"}:vn(n.entity)?it:Ke;_t(a,e,n.entity,n,g),s&&(a.disabled=!0),a.dataset.disabled=String(s),s&&Z(a,i,e.root.host,n.entity,{tap_action:Ke,hold_action:Ke,double_tap_action:Ke})}function Cr(t,e,n){let i=new Set,a=new Map;for(let r of e){let o=n(r,a);if(!o)continue;let s=r.index;i.add(s);let l=t.subs.get(s),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=Il(t,r),t.subs.set(s,l));let d=a.get(o)||0;Ar(o,l.el,d),Rl(l,t,r),a.set(o,d+1)}for(let[r,o]of t.subs)i.has(r)||(o.el.remove(),t.subs.delete(r));return t.commands.hidden=!a.get(t.commands),t.badges.hidden=!a.get(t.badges),a}function zr(t,e){let n=t.config,i=e?JSON.stringify([n.entity,n.hide]):"";t.controlKey!==i&&(t.nativeControls?.dispose(),t.nativeControls=null,t.native.replaceChildren(),t.controlKey=i,e&&(t.nativeControls=Qt(t.native,{entity:n.entity,controls:"media",hide:n.hide},t.root.host))),t.nativeControls?.update(t.hass),e||(t.native.hidden=!0)}function Ci(t,e){let n=t.config,a=e&&n.media_layout==="aligned"&&n.media_progress===!0&&yr(t.hass,n).active?fn(t.hass.states[n.entity]):null,r=a?.duration!=null?a:null,o=e?null:V(n.progress?.value);t.progress.hidden=!r&&o===null,t.elapsed.hidden=t.total.hidden=!r,r?(P(t.elapsed,He(r.position)),P(t.total,He(r.duration)),t.bar.max=Math.max(1,r.duration),t.bar.value=r.position,t.bar.setAttribute("aria-label",He(r.position)+" / "+He(r.duration))):o!==null&&(t.bar.max=100,t.bar.value=Math.max(0,Math.min(100,o)),t.bar.setAttribute("aria-label",t.bar.value+" %")),t.bar.style.accentColor=U(n.progress?.color,"var(--accent)"),r?.ticking&&!t.tick?t.tick=setInterval(()=>{t.root.host.isConnected?Ci(t,!0):(clearInterval(t.tick),t.tick=null)},1e3):!r?.ticking&&t.tick&&(clearInterval(t.tick),t.tick=null)}function Er(t,e,n){let i=vr(t,e,n,"room"),a=Ll(e,n),r=Math.max(1,Math.min(6,Math.round(V(e.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),_r(i,e,a.illustrated&&!!(e.illustration||e.image)),i.artButton.hidden=!0,Sr(i,a.metrics);let o=De(n,e.secondary,e.entity);br(i.detail,o.text,e.secondary_bold),i.detail.hidden=!o.text,_t(i.detail,i,o.entity,{},o.entity?it:Ke);let s=e.room_measures_position==="header"&&!a.illustrated&&!o.text&&!a.metrics.some(h=>h.cls==="state");i.metrics.classList.toggle("in-header",s),i.header.classList.toggle("with-metrics",s);let l=Cr(i,a.buttons,h=>h.type==="badge"||at(h,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(s?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(o.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,wr(i,e.name??n.states[e.entity]?.attributes.friendly_name??"",!a.illustrated&&e.show_icon!==!1),zr(i,!1),Ci(i,!1)}function Mr(t,e,n){let i=vr(t,e,n,"panel"),a=e.entity?.startsWith("media_player."),r=!a&&e.variant==="strip"?"strip":"classic";i.card.classList.add(r),i.card.classList.toggle("room-banner",!a&&e.variant==="room_header"),!a&&r==="classic"&&e.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",e.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=e,s;if(a){let p=["expanded","aligned"].includes(e.media_layout)?e.media_layout:"classic";i.card.classList.add(p);let m=yr(n,e),x=n.states[e.entity]?.attributes.entity_picture,y=p==="classic"||m.active;y?p==="expanded"&&(o={...e,illustration:{...typeof e.illustration=="object"?e.illustration:{image:e.illustration||e.image},media_artwork:!0}}):o={...e,icon:"mdi:speaker",illustration:{...typeof e.illustration=="object"?e.illustration:{image:e.illustration||e.image},media_artwork:!1}};let g=y&&o.illustration?.media_artwork===!0&&typeof x=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(x)&&!/[\x00-\x1f\x7f]/.test(x)?x:"";i.card.classList.toggle("art-tint",!!g),i.card.style.setProperty("--media-image",g?"url("+JSON.stringify(g)+")":"none"),s=[{entity:e.entity,state:m.title,secondary:m.detail,tap_action:e.value_tap_action,slot:1}]}else s=Nl(e,n);let l=!!(o.illustration||o.image);_r(i,o,r!=="strip"&&l),i.artButton.hidden=!0,Sr(i,s);let c=ki(e).filter(p=>Fe(n,p.visibility,p.entity)),d=a&&c.find(p=>at(p,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),_t(i.artButton,i,d.entity,d,it)):delete i.artButton.dataset.pinIndex,Cr(i,c,(p,m)=>p===d&&!i.artwork.hidden?null:p.type==="badge"?i.badges:(m.get(i.commands)||0)<3?i.commands:null);let h=e.show_name!==!1?e.name??n.states[e.entity]?.attributes.friendly_name:"";wr(i,e.title||(r==="classic"?h:""),!1),zr(i,a),Ci(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function _n(t){let e=Rt.get(t);if(e){Rt.delete(t),kr(e);for(let n of e.rows.values())n.request=null;clearInterval(e.tick),e.nativeControls?.dispose()}}var Lr=new WeakMap;function Ze(t,e){Lr.set(t,e),JSON.stringify(t.data)!==JSON.stringify(e)&&(t.data=structuredClone(e))}function kt(t){return Lr.get(t)??{}}var ge=(t,e,n={text:{}})=>({fr:t,en:e,selector:n}),Ae=(t,e)=>ge(t,e,{boolean:{}}),Pe=(t,e,n,i,a=1)=>ge(t,e,{number:{mode:"box",...n==null?{}:{min:n},...i==null?{}:{max:i},step:a}}),Bt=(t,e)=>ge(t,e,{object:{}}),Le=(t,e)=>ge(t,e,{entity:{}}),Qe=(t,e)=>ge(t,e,{text:{multiline:!0}}),Ue=(t,e,n)=>({fr:t,en:e,options:n}),Tr={show_name:Ae("Afficher le nom","Show name"),show_icon:Ae("Afficher l’icône","Show icon"),show_background:Ae("Afficher le fond","Show background"),hover:Ae("Effet au survol","Hover effect"),state:Qe("Valeur personnalisée ou Jinja","Custom value or Jinja"),precision:Pe("Décimales","Decimal places",0,6),fixed_precision:Ae("Garder les zéros après la virgule","Keep trailing zeros"),numeric_only:Ae("Afficher un tiret si la valeur est indisponible","Use a dash for unavailable readings"),icon_color:ge("Couleur de l’icône","Icon color"),background:ge("Couleur du fond","Background color"),border_color:ge("Couleur de bordure","Border color"),icon_opacity:Pe("Opacité de l’icône","Icon opacity",0,1,.05),dim_unavailable_icon:Ae("Atténuer l’icône si l’entité est indisponible","Dim icon when entity is unavailable"),opacity:Pe("Opacité","Opacity",0,1,.05),color_background:Ae("Teinter le fond","Tint the background"),multiline:Ae("Texte sur plusieurs lignes","Wrap text"),secondary_bold:Ae("Autoriser le gras dans le texte secondaire","Allow bold secondary text"),name_lines:Pe("Lignes du nom","Name lines",1,2),flat_button_padding:Pe("Marge des commandes sans fond (px)","Flat control padding (px)",0,8),layout:ge("Disposition","Layout"),collapsible:Ae("Section repliable","Collapsible section"),subtitle:Qe("Libellé secondaire","Subtitle"),value_secondary_text:Qe("Texte sous la valeur","Text below the value"),subtitle_position:Ue("Position du libellé secondaire","Subtitle position",[["below","Sous la valeur","Below"],["inline","Sur la même ligne","Inline"]]),presence_indicators:Ae("Afficher les avatars et leur point de présence","Show avatars and presence indicators"),commands_only:Ae("Afficher uniquement les commandes","Show commands only"),sub_button_columns:Pe("Colonnes de commandes","Control columns",1,12),sub_button_layout:Ue("Disposition des boutons","Button layout",[["inline","En ligne","Inline"],["below","Sous la valeur","Below"],["responsive","Sous la valeur sur petit écran","Below on narrow screens"]]),control_layout:Ue("Disposition des commandes intégrées","Built-in control layout",[["inline","En ligne","Inline"],["stacked","Sous le titre","Below the title"]]),sub_buttons_position:Ue("Ordre des commandes","Control order",[["start","Avant les commandes intégrées","Before built-in controls"],["end","Après les commandes intégrées","After built-in controls"]]),art_align:Ue("Cadrage de l’illustration","Artwork alignment",[["default","Par défaut","Default"],["center","Centrée","Centered"]]),card_only_action:Ae("Utiliser l’action de la carte entière","Use only the card action"),progress_max:Pe("Maximum de la progression","Progress maximum",.01,null,"any"),icon_rgb:Ae("Reprendre la couleur de la lumière","Use the light color"),text_value_size:Pe("Taille de la valeur textuelle (px)","Text value size (px)",10,32),show_spool_color:Ae("Afficher la couleur de la bobine","Show spool color"),title:ge("Titre","Title"),title_detail:ge("Texte à côté du titre","Text next to title"),title_size:Ue("Taille du titre","Title size",[["standard","Standard","Standard"],["large","Grand adaptatif","Large adaptive"]]),light_entity:ge("Lumière (facultative)","Light (optional)",{entity:{filter:[{domain:"light"}]}}),job_entity:Le("Nom du fichier ou de la tâche","Print name or filename"),camera_entity:ge("Caméra","Camera",{entity:{filter:[{domain:["camera","image"]}]}}),progress_entity:Le("Progression (%)","Progress (%)"),remaining_time_entity:Le("Temps restant","Remaining time"),end_time_entity:Le("Heure de fin estimée","Estimated end time"),elapsed_time_entity:Le("Temps écoulé","Elapsed time"),nozzle_entity:Le("Température de la buse","Nozzle temperature"),bed_entity:Le("Température du plateau","Bed temperature"),chamber_entity:Le("Température de l’enceinte","Chamber temperature"),layer_entity:Le("Couche en cours","Current layer"),total_layers_entity:Le("Nombre total de couches","Total layers"),ams_humidity_entity:Le("Humidité AMS","AMS humidity"),ams_tray_entities:ge("Bobines dans l’ordre des emplacements","Spools in slot order",{entity:{multiple:!0,filter:[{domain:"sensor"}]}}),pause_action:ge("Mettre en pause","Pause",{ui_action:{}}),resume_action:ge("Reprendre","Resume",{ui_action:{}}),stop_action:ge("Arrêter","Stop",{ui_action:{}}),mode_entity:Le("Entité indiquant le mode actif","Entity indicating the active mode"),mode_state:Qe("État du mode calculé en Jinja (facultatif)","Mode state computed with Jinja (optional)"),climate_controls:Ae("Commandes de climatisation","Air conditioning controls"),muted:Ae("Masquer le fond du panneau","Hide panel background"),metric_icon:ge("Icône de la valeur","Reading icon",{icon:{}}),value_tap_action:ge("Appui sur la valeur","Value tap",{ui_action:{}}),header_buttons:Ue("Style des boutons","Button style",[["standard","Pastilles","Pills"],["tiles","Tuiles","Tiles"]]),feedback_entity:Le("Horodatage du retour visuel","Feedback timestamp"),feedback_seconds:Pe("Durée du retour visuel (s)","Feedback duration (s)",1),feedback_color:ge("Couleur du retour visuel","Feedback color"),badge_start:Qe("Compteur à gauche","Badge at start"),badge_end:Qe("Compteur à droite","Badge at end"),badge_start_color:ge("Couleur du compteur à gauche","Start badge color"),badge_end_color:ge("Couleur du compteur à droite","End badge color"),group_name:ge("Groupe de commandes","Control group"),width:Pe("Largeur (px)","Width (px)",1),active:Qe("État actif ou Jinja","Active state or Jinja"),disabled:Qe("Désactivation ou Jinja","Disabled state or Jinja"),selection_entity:Le("Entité indiquant la scène active","Active scene entity"),selection_light:Le("Lumière associée","Associated light"),light_reading:Ue("Valeur de la lumière","Light reading",[["default","État de la lumière","Light state"],["brightness","Luminosité en %","Brightness percentage"]]),enabled:Ae("Activer","Enabled"),range:Bt("Curseur","Slider"),fill:Bt("Remplissage proportionnel","Proportional fill"),color_thresholds:Bt("Seuils de couleur","Color thresholds"),icon_actions:Bt("Actions de l’icône","Icon actions"),hide:Bt("Commandes multimédias masquées","Hidden media controls"),min:Pe("Minimum","Minimum",null,null,"any"),max:Pe("Maximum","Maximum",null,null,"any"),step:Pe("Pas","Step",1e-6,null,"any"),unit:ge("Unité","Unit"),label:ge("Libellé accessible","Accessible label"),end_value:ge("Libellé du dernier cran","Final step label"),reference_entity:Le("Entité de référence","Reference entity"),value:Pe("Valeur","Value",null,null,"any"),threshold_mode:Ue("Rendu des seuils","Threshold mode",[["smooth","Progressif","Smooth"],["hard","Par paliers","Stepped"],["off","Désactivé","Disabled"]]),threshold_background:Ae("Teinter le fond","Tint the background")},zi=["show_icon","color","icon_color","icon_opacity","dim_unavailable_icon"],Nr=["show_name","show_state","state","image_url","hover"],Bl=["attribute","precision","color_thresholds"],kn=["secondary_entity","secondary_text"];function Pr(t,e){switch(t){case"compact":return[...Nr,...zi,...Bl,...kn,"icon_rgb","color_background","name_lines","multiline","secondary_bold","text_value_size","show_spool_color",...e.compact_mode==="value"?["value_secondary_entity","value_secondary_text"]:[]];case"square":return[...Nr,...zi,"color_thresholds",...kn,"art_align","card_only_action","progress_max"];case"thermostat":case"cover":case"humidifier":return["color","icon_color"];case"room":return["image_url","border_color",...!e.illustration&&!e.image?zi:["color"]];case"panel":return e.entity?.startsWith("media_player.")?["show_name","image_url","title","color","icon_color","icon_opacity","hover",...kn,"hide"]:["show_name","show_state","state","image_url","hover","color","icon_color","icon_opacity","precision","color_thresholds","title",...e.variant!=="strip"?["title_size"]:[],"title_detail","metric_icon","muted",...kn];case"header":return["show_icon","color","icon_color","icon_opacity","header_buttons"];case"hue":return e.mode==="scene"?[]:e.mode==="brightness"?["color"]:e.mode==="animation"?["show_state","show_icon","color","icon_color"]:["show_state","color","icon_color"];default:return[]}}var et=`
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
`,jr=`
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
`;var At={content:["Contenu","Content"],section:["Section","Section"],row:["Ligne","Row"],setpoint:["Consigne","Setpoint"],modes:["Modes","Modes"],mode:["Mode","Mode"],headerActions:["Appui sur l’en-tête","Header actions"],format:["Format de la valeur","Value format"],backAppearance:["Retour à l’apparence","Back to appearance"],defaultPrecision:["Décimales par défaut","Default decimal places"],back:["Retour au contenu","Back to content"],inline:["Sur une ligne","Inline"],stacked:["En liste","List"],dial:["Cadran circulaire","Circular dial"],ruler:["Réglette","Ruler"],computed:["Calculé","Computed"],toggle:["Basculer","Toggle"],"more-info":["Plus d’informations","More info"],navigate:["Navigation","Navigate"],"perform-action":["Action personnalisée","Custom action"]},ql={compact:"view-agenda-outline",thermostat:"thermostat",cover:"window-shutter",gauge:"gauge",details:"format-list-bulleted",humidifier:"air-humidifier",printer:"printer-3d",square:"square-outline",room:"floor-plan",panel:"view-dashboard-outline",activities:"play-circle-outline",header:"page-layout-header",navigation:"navigation-outline",weather:"weather-partly-cloudy",wind_rose:"compass-outline",flow:"transit-connection-variant",hue:"lightbulb-outline"},Dl=["layout",[["stacked",...At.stacked],["inline",...At.inline]]],Ol=["variant",[["ruler",...At.ruler],["dial",...At.dial]]],Ei=(t,e,n)=>{let i=[...t];return i[e]=n,i},An=class{constructor(e){this.host=e,this.route={page:"content"},this.updates=[]}get config(){return this.host._config}get sections(){return this.config.sections??[]}get modes(){return this.config.mode_buttons??[]}structureParts(e){let{page:n}=this.route,i=n==="content"?[["details","gauge","printer"].includes(e)&&this.sections.map(a=>a.items.length),e==="thermostat"&&this.modes.length,this.config.pin!=null,this.config.reactions!=null]:null;return[e,this.host._language,this.route,i]}open(e,n,i){this.route=e,this.draft=this.host._rangeDraft=this.host._gaugeBoundsDraft=void 0,(!i||!this.host._emit(i))&&this.host._render();let a=this.host.shadowRoot;(Array.from(a.querySelectorAll("[data-focus]")).find(o=>o.dataset.focus===n)??a.querySelector('.content-back, .content-tabs [aria-pressed="true"]'))?.focus()}bind(e,n){let i=()=>P(e,n());this.updates.push(i)}refresh(){for(let e of this.updates)e()}build(e,n,i,a){this.updates=[],this.kind=n,this.t=d=>At[d]?.[this.host._language]??i(d),this.itemTitle=a;let{page:r}=this.route;e.className="content-editor",P(f("style","",e),jr);let o=f("header","content-header",e);o.append(K("mdi:"+ql[n])),P(f("h2","",o),"Signature "+Lt[n][this.host._language]);let s=f("div","content-panel",e);if(r==="appearance"||r==="content"){let d=f("div","content-tabs");s.before(d);for(let h of["content","appearance"]){let p=this.host._button(d,this.t(h),()=>this.open({page:h},h));p.dataset.focus=h,p.setAttribute("aria-pressed",String(r===h))}if(r==="appearance")this.appearance(s);else{this.overview(s);let h=["compact","header","panel","thermostat","cover","humidifier"].includes(n)||this.config.pin!=null,p=["header","navigation"].includes(n)||this.config.reactions!=null,m=!["details","navigation","activities"].includes(n);if(m||h||p){let x=f("div","content-list",s);if(m){let y=n==="thermostat"?"headerActions":"actions";this.link(x,this.t(y),{page:y})}h&&this.link(x,this.t("pin"),{page:"pin"}),p&&this.link(x,this.t("reactions"),{page:"reactions"})}}return}let l=this.route.from??"content",c=this.host._button(s,l==="appearance"?this.t("backAppearance"):this.t("back"),()=>this.open({page:l},this.routeKey()));c.className="content-back",c.prepend(K("mdi:arrow-left")),(r==="row"||r==="mode")&&this.bind(f("span","content-path",s),()=>r==="row"?this.sectionName(this.route.section):this.t("modes")),this.bind(f("h3","content-title",s),()=>this.pageTitle()),this.pageForm(s,r)}appearance(e){let n=this.kind==="details"?["name","icon","color","precision","alert_badge"]:["name","icon","color","icon_color","alert_badge"];this.rootForm(e,n,{precision:this.t("defaultPrecision")})}overview(e){this.kind==="details"?this.detailsList(e):this.thermostatList(e)}pageForm(e,n){switch(n){case"section":this.sectionForm(e);break;case"row":this.rowForm(e);break;case"mode":this.modeForm(e);break;case"modes":this.rootForm(e,["mode_entity","mode_state"]);break;case"setpoint":this.rootForm(e,["entity",Ol,"climate_controls"],{entity:"Thermostat"});break;case"actions":case"headerActions":this.rootForm(e,["tap_action","hold_action","double_tap_action",...["panel","gauge"].includes(this.kind)?["value_tap_action"]:[]]);break;case"mode_badge":{this.rootForm(e,["automation_entity"]);let i=()=>this.config.mode_badge??{};this.host._form(e,["state","tap_action"],i,a=>{let r={...this.config,mode_badge:a};Object.keys(a).length||delete r.mode_badge,this.host._emit(r)});break}case"pin":case"reactions":this.host._component(e,"signature-"+n+"-editor",n);break}}rootForm(e,n,i){this.host._form(e,n,()=>this.config,a=>this.host._emit(a),i)}routeKey({page:e,section:n,index:i}=this.route){return[e,n,i].filter(a=>a!=null).join("-")}sectionName(e){return this.itemTitle(this.sections[e],this.t("section")+" "+(e+1))}pageTitle(){let{page:e,section:n,index:i}=this.route;return e==="section"?this.sectionName(n):e==="row"?this.itemTitle(this.draft??this.sections[n].items[i]??{},this.t("newReadingRow")):e==="mode"?this.itemTitle(this.draft??this.modes[i]??{},this.t("newMode")):this.t(e)}link(e,n,i,a){let r=f("button","content-link",e);r.dataset.focus=this.routeKey(i),r.onclick=()=>this.open(i);let o=f("span","content-label",r);typeof n=="function"?this.bind(o,n):P(o,n),a&&this.bind(f("small","",r),a),r.append(K("mdi:chevron-right"))}group(e,n,i){let a=f("section","content-group",e),r=f("div","content-group-heading",a);if(this.bind(f("h3","",r),n),!i)return f("div","content-list",a);let o=f("button","content-edit-group",r);return o.dataset.focus=this.routeKey(i),o.append(K("mdi:tune-variant")),this.updates.push(()=>{let s=(this.host._language?"Edit ":"Modifier ")+n();o.title=s,o.setAttribute("aria-label",s)}),o.onclick=()=>this.open(i),f("div","content-list",a)}add(e,n,i,a){let r=this.host._button(e,this.t(n),i);r.prepend(K("mdi:plus")),r.className="content-add",r.dataset.focus=a}detailsList(e){this.sections.forEach((n,i)=>{let a=this.group(e,()=>this.sectionName(i),{page:"section",section:i});n.items.forEach((r,o)=>{this.link(a,()=>this.itemTitle(r,this.t("row")+" "+(o+1)),{page:"row",section:i,index:o},()=>{let s=this.host._hass.states?.[r.entity],l=r.unit??(!r.attribute&&s?.attributes.unit_of_measurement),c=r.precision??(l?this.config.precision??1:void 0);return[l,c==null?"":c+(this.host._language?" dp":" déc."),!l&&c==null?r.entity?r.attribute||this.t("state"):this.actionSummary(r.tap_action):""].filter(Boolean).join(" · ")})}),this.add(a,"addReadingRow",()=>this.open({page:"row",section:i,index:n.items.length}),"add-row-"+i)}),this.add(e,"addReadingSection",()=>this.open({page:"section",section:this.sections.length},void 0,{...this.config,sections:[...this.sections,{items:[]}]}),"add-section")}actionSummary(e){let n=typeof e=="string"?e:e?.action;return!n||n==="none"?"":At[n]?this.t(n):this.t("actions")}thermostatList(e){let n=f("div","content-list",e);this.link(n,this.t("setpoint"),{page:"setpoint"},()=>this.t(this.config.variant==="dial"?"dial":"ruler")),this.link(n,this.t("mode_badge"),{page:"mode_badge"},()=>this.actionSummary(this.config.mode_badge?.tap_action)||this.itemTitle({entity:this.config.automation_entity},this.config.mode_badge?.state?this.t("computed"):""));let i=this.group(e,()=>this.t("modes"),{page:"modes"});this.modes.forEach((a,r)=>this.link(i,()=>this.itemTitle(a,this.t("mode")+" "+(r+1)),{page:"mode",index:r},()=>a.state)),this.add(i,"addMode",()=>this.open({page:"mode",index:this.modes.length}),"add-mode")}withSection(e){return{...this.config,sections:Ei(this.sections,this.route.section,e)}}sectionForm(e){let{section:n}=this.route,i=()=>this.sections[n],a=o=>{o.name||delete o.collapsible,this.host._emit(this.withSection(o))};this.host._form(e,["name",Dl],i,a,{name:this.t("sectionName")});let r=f("div","",e);this.host._form(r,["collapsible"],i,a),this.updates.push(()=>{r.hidden=!i().name}),this.controls(e,()=>this.sections,n,o=>({...this.config,sections:o}),"add-section")}rowForm(e){let{section:n,index:i}=this.route,a=()=>this.sections[n],r=()=>this.draft??a().items[i]??{},o=d=>this.withSection({...a(),items:d}),s=d=>{if(!Gn(d)){this.draft=d,this.host._render();return}this.draft=void 0,this.host._emit(o(Ei(a().items,i,d)))};this.host._form(e,["entity","name"],r,s);let l=f("div","",e);P(f("h4","",l),this.t("format")),this.host._form(l,["attribute","state","color"],r,s);let c=f("div","",l);this.host._form(c,["unit","precision","fixed_precision"],r,s),this.updates.push(()=>{let d=r();l.hidden=!d.entity&&!d.tap_action&&d.state==null&&!d.color&&!d.attribute,c.hidden=d.entity?.startsWith("binary_sensor.")&&!d.attribute&&d.unit==null&&d.precision==null&&!d.fixed_precision}),this.host._form(e,["tap_action"],r,s),this.controls(e,()=>a().items,i,o,"add-row-"+n)}modeForm(e){let{index:n}=this.route,i=()=>this.draft??this.modes[n]??{},a=r=>({...this.config,mode_buttons:r});this.host._form(e,["name","state","tap_action"],i,r=>{if(n===this.modes.length&&!(r.name&&r.state!=null&&r.tap_action)){this.draft=r,this.host._render();return}this.draft=void 0,this.host._emit(a(Ei(this.modes,n,r)))},{state:this.t("mode_value")}),this.controls(e,()=>this.modes,n,a,"add-mode")}controls(e,n,i,a,r,o=()=>n().map((s,l)=>l)){let s=f("div","content-tools",e),l=m=>{let x=[...n()],y={...this.route};if(m){let g=o(),v=g[g.indexOf(i)+m];[x[i],x[v]]=[x[v],x[i]],y.page==="section"?y.section=v:y.index=v}else x.splice(i,1);this.open({page:"content"},m?this.routeKey(y):r,a(x))},c=this.host._button(s,this.t("up"),()=>l(-1),{disabled:i===0}),d=this.host._button(s,this.t("down"),()=>l(1)),h=this.host._button(s,this.t("remove"),()=>l(0)),p=this.host._button(s,this.t("cancelReading"),()=>this.open({page:"content"},r));this.updates.push(()=>{let m=n().length;c.hidden=d.hidden=h.hidden=i===m;let x=o();c.disabled=i===x[0],d.disabled=i===x.at(-1),p.hidden=i!==m})}};var Ir={path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],mode:["Mode éclairage","Light mode"],palette:["Palette","Palette"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},Fr=(t,e,n)=>[t,e,n],Sn=(...t)=>t.map(e=>Array.isArray(e)?Fr(...e):Fr(e,e,e)),Rr={media_layout:Sn(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:Sn(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"])};function Mi(t,e){switch(t){case"room":return["room_control_columns"];case"panel":return e.entity?.startsWith("media_player.")?e.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",Sn(["classic","Classique","Classic"],["strip","Bandeau","Strip"],["room_header","En-tête de pièce","Room header"])],"information"];case"header":return[["variant",Sn(["page","Page","Page"],["section","Section","Section"])]];case"hue":return["mode",...e.mode==="scene"?["palette","selection_entity","selection_light"]:e.mode==="light"?["light_reading"]:[]];default:return[]}}var Br=(t,e)=>t===e||JSON.stringify(t)===JSON.stringify(e),Ti=t=>!!(t&&typeof t=="object"&&!Array.isArray(t)),zn=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t),Wl=(t,e)=>Object.hasOwn(t??{},e),Li=t=>t==null||t==="",Pi={text:{}},ji={entity:{}},Dt={boolean:{}},Ni={ui_action:{}},rt=(t,e,n=1)=>({number:{mode:"box",...t==null?{}:{min:t},...e==null?{}:{max:e},step:n}}),Cn=(t,e=!1)=>({choices:t,multiple:e}),ce=(t,e,n,i=Pi,a={})=>({name:t,fr:e,en:n,selector:i,...a});function St(t,e,n,i,a){return{id:t,fr:e,en:n,scope:i,fields:a}}var qt=[],Vl=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],qr=[ce("enabled","Afficher cet emplacement","Show this slot",Dt,{kind:"slot_enabled"}),ce("primary_entity","Entité principale","Primary entity",ji,{key:"primary",kind:"entity_src"}),ce("secondary_entity","Entité secondaire","Secondary entity",ji,{key:"secondary",kind:"entity_src"})],Dr=[ce("name","Nom","Name"),ce("icon","Icône","Icon",{icon:{}}),ce("color","Couleur","Color"),ce("primary_unit","Unité principale","Primary unit"),ce("primary_precision","Décimales de la valeur principale","Primary decimals",rt(0,6))],Or=[ce("primary_text","Valeur principale en texte ou modèle","Primary text or template",Pi,{key:"primary",kind:"text_src"}),ce("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",Pi,{key:"secondary",kind:"text_src"}),ce("invert_flow","Inverser le sens du flux","Reverse flow direction",Dt,{fallback:!1}),ce("animate","Animer les reflets","Animate reflections",Dt,{fallback:!0}),ce("deadband","Seuil minimal d’animation","Animation deadband",rt(0,null,"any")),ce("tap_action","Appui sur le bloc","Slot tap action",Ni),ce("primary_tap_action","Appui sur la valeur principale","Primary tap action",Ni),ce("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",Ni)];function En(t){switch(t){case"flow":return[St("appearance","","",qt,[ce("height","Hauteur à trois rangées (px)","Three-row height (px)",rt(280,600))]),...Vl.map(([e,n],i)=>St("slot"+(i+1),i+1+" · "+e,i+1+" · "+n,["slots",String(i+1)],[...qr,...Dr,...Or]))];case"weather":return[St("main","","",qt,[ce("presentation","Présentation météo","Forecast display",Cn([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),ce("forecast_type","Période","Forecast type",Cn([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),ce("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:e=>(e.presentation??"strip")==="strip"})]),St("appearance","","",qt,[ce("count","Nombre de prévisions","Number of forecasts",rt(1,12)),ce("precision","Décimales des prévisions","Forecast decimals",rt(0,1)),ce("strip_height","Hauteur du bandeau (px)","Strip height (px)",rt(40,140),{when:e=>(e.presentation??"strip")==="strip"}),ce("show_current","Conditions actuelles","Current conditions",Cn([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:e=>(e.presentation??"strip")!=="strip"}),ce("show_details","Afficher le détail sélectionné","Show selected forecast detail",Dt,{fallback:!0,when:e=>(e.presentation??"strip")!=="strip"})])];case"wind_rose":return[St("main","","",qt,[ce("speed_entity","Entité de vitesse du vent","Wind speed entity",ji),ce("hours","Période initiale","Initial period",Cn([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24})]),St("appearance","","",qt,[ce("show_period_buttons","Afficher les boutons de période","Show period buttons",Dt,{fallback:!0}),ce("max_size","Diamètre maximal (px)","Maximum diameter (px)",rt(120,720))])];default:return[]}}function Wr(t,e){return e.reduce((n,i)=>n?.[i],t)}function Vr(t,e){return Wr(t,e)??{}}function $r(t,e,n){if(!e.length)return n;let[i,...a]=e,r=$r(t?.[i],a,n),o=Array.isArray(t)||typeof i=="number"?[...Array.isArray(t)?t:[]]:{...t};return r===void 0&&!Array.isArray(o)?delete o[i]:o[i]=r,o}function $l(t,e,n){let i=t[e.key??e.name];switch(e.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return zn(i)?i:void 0;case"text_src":return zn(i)?void 0:i;case"numeric_choice":return String(i??e.fallback);default:return i??e.auto??e.fallback}}function Hr(t,e){let n={},i=Vr(t,e.scope);for(let a of e.fields){if(a.when&&!a.when(t))continue;let r=$l(i,a,Wr(t,e.scope)!=null);r!==void 0&&(n[a.name]=r)}return n}function Hl(t,e,n){let i=Hr(t,e),a={...Vr(t,e.scope)},r=!1;for(let s of e.fields){if(s.when&&!s.when(t))continue;let l=s.key??s.name,c=n[s.name];if(Br(i[s.name],c)||!Wl(n,s.name)&&(s.fallback!==void 0||s.auto||["tri","slot_enabled"].includes(s.kind)))continue;let d=c;s.kind==="tri"?d=c==="yes"?!0:c==="no"?!1:void 0:s.kind==="numeric_choice"?d=Li(c)?void 0:Number(c):s.auto&&c===s.auto&&(d=void 0),s.kind==="entity_src"&&!zn(d)&&(d=void 0),!(s.kind==="text_src"&&Li(d)&&zn(a[l]))&&(Li(d)?delete a[l]:a[l]=d,r=!0)}if(!r)return t;Ti(a)&&!Object.keys(a).length&&(a=void 0);let o=$r(t,e.scope,a);return e.scope.length&&Ti(o[e.scope[0]])&&!Object.keys(o[e.scope[0]]).length&&delete o[e.scope[0]],Br(t,o)?t:o}function Kl(t,e){let n=t.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,a,r])=>({value:i,label:e==="fr"?a:r}))}}),{name:t.name,label:t[e],selector:n}}var Fi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(e){this._value=e,this.render()}get value(){return this._value}set hass(e){this._hass=e,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let e=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=Se(this._value);if(this.layout!==n||this.language!==e){this.layout=n,this.language=e,this.groups=[];let i=document.createElement("style");i.textContent=et,this.shadowRoot.replaceChildren(i);let a=this.getAttribute("section")??"main",r=En(n).find(o=>o.id===a);if(r&&n==="flow"&&a!=="appearance"){let o=document.createElement("section");this.shadowRoot.append(o),this.groups.push({sec:{...r,fields:qr},parent:o});for(let[s,l]of[[["Apparence","Appearance"],Dr],[["Flux et actions","Flow and actions"],Or]]){let c=document.createElement("details"),d=document.createElement("summary");d.textContent=s[e==="fr"?0:1],c.append(d),this.shadowRoot.append(c),this.groups.push({sec:{...r,fields:l},parent:c})}}else r&&this.groups.push({sec:r,parent:this.shadowRoot})}for(let i of this.groups)this.refreshSection(i)}refreshSection(e){let{sec:n,parent:i}=e;if(!e.form){let l=document.createElement("ha-form");l.computeLabel=c=>c.label,l.addEventListener("value-changed",c=>{if(c.target!==l||(c.stopPropagation(),!Ti(c.detail?.value)))return;let d=Hl(this._value,n,c.detail.value);d!==this._value&&(this._value=d,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:d},bubbles:!0,composed:!0})))}),i.append(l),e.form=l}let a=e.form,r=n.fields.filter(l=>!l.when||l.when(this._value)),o=r.map(l=>l.name).join("|");o!==e.schemaKey&&(a.schema=r.map(l=>Kl(l,this.language)),e.schemaKey=o);let s=Hr(this._value,n);a.hass=this._hass,Ze(a,s)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",Fi);var Kr=["weather","wind_rose","flow"],Ul=["compact","square","header","room","panel","navigation","activities"],Jl={gaugeSource:["Mesure et échelle","Reading and scale"],valueFormat:["Valeurs et libellés","Values and labels"],colors:["Couleurs et icône","Colors and icon"],buttonLayout:["Disposition des commandes","Control layout"],reading:["Mesure","Reading"],slots:["Emplacements","Slots"],emptySlot:["Inactif","Inactive"],printerProgress:["Suivi de l’impression","Print progress"],printerReadings:["Températures et couche","Temperatures and layer"],printerAms:["Filaments AMS","AMS filaments"]},Ur={cover:["Volet","Cover"],humidifier:["Humidificateur","Humidifier"],weather:["Entité météo","Weather entity"],wind_rose:["Entité de direction du vent","Wind direction entity"],printer:["État de l’impression","Print status"]},Ii={range:["entity","min","max","step","unit","label","end_value","color"],fill:["enabled","reference_entity","max"],icon_actions:["label","tap_action","hold_action","double_tap_action"]},Jr=new Set(["show_icon","icon_color","icon_opacity","dim_unavailable_icon","color","icon_rgb","color_background","border_color","metric_icon"]),Mn=t=>typeof t=="string"?{entity:t}:t??{},Ln=class extends An{build(e,n,i,a){super.build(e,n,r=>Jl[r]?.[this.host._language]??i(r),a)}get listKey(){return["navigation","activities"].includes(this.kind)?"items":"sub_buttons"}get items(){return this.config[this.listKey]??[]}indices(){return this.items.map((e,n)=>n).filter(e=>this.kind!=="room"||!We(this.items[e]))}get item(){return this.draft??Mn(this.items[this.route.index])}itemLabels(){return this.kind==="activities"?["items","addItem","newItem"]:this.kind==="navigation"?["links","addLink","newLink"]:["sub_buttons","addSub","newSub"]}structure(e){let n=this.structureParts(e);if(["thermostat","details"].includes(e))return JSON.stringify(n);let i=this.config,{page:a,index:r}=this.route,o=a==="content",s=e==="room"&&(o||a==="measurements")?(i.sub_buttons??[]).map(We):null,l=a==="item"?this.draft??Mn((i.items??i.sub_buttons)?.[r]):{};return JSON.stringify([...n,o&&(i.items??i.sub_buttons)?.length,o&&e==="gauge"&&i.information?.length,s,i.mode,i.media_layout,i.entity?.startsWith("media_player."),e==="header"&&!!i.entity,i.variant==="strip",!!(i.image||i.illustration),/\{[{%#]/.test(i.icon),/\{[{%#]/.test(l.icon),a==="item"&&e==="navigation"&&!!l.tap_action&&l.tap_action.action!=="navigate"])}overview(e){let n=this.kind,i=this.config;if(["details","thermostat"].includes(n)){super.overview(e);return}if(n==="printer"){this.rootForm(e,["entity","job_entity","camera_entity"],{entity:Ur.printer[this.host._language]});let r=[["printerProgress",["progress_entity","remaining_time_entity","end_time_entity","elapsed_time_entity"]],["printerReadings",["nozzle_entity","bed_entity","chamber_entity","layer_entity","total_layers_entity"]],["printerAms",["ams_humidity_entity","ams_tray_entities"]]];for(let[o,s]of r)this.rootForm(this.host._details(e,this.t(o),o),s);this.detailsList(e);return}let a=[];if(!["activities","navigation","flow","gauge"].includes(n)&&(n!=="header"||i.entity)&&a.push("entity"),n==="header"&&a.push("name"),n==="cover"&&a.push(["variant",[["ruler","Réglette","Ruler"],["illustrated","Volet illustré","Illustrated cover"]]]),n==="humidifier"&&a.push("light_entity"),n==="compact"&&a.push("compact_mode","controls"),n==="square"&&a.push("square_mode"),n!=="room"&&a.push(...Mi(n,i)),a.length&&this.rootForm(e,a,{entity:Ur[n]?.[this.host._language]}),(n==="weather"||n==="wind_rose")&&this.dataForm(e,"main"),n==="flow"){let r=this.group(e,()=>this.t("slots"));for(let o of En(n).filter(s=>s.scope.length)){let s=o[this.host._language?"en":"fr"],l=()=>this.config.slots?.[o.scope[1]];this.link(r,()=>this.itemTitle({name:l()?.name},s),{page:"slot",index:Number(o.scope[1])},()=>!l()||l().enabled===!1?this.t("emptySlot"):l().name?s:l().primary)}}if(n==="gauge"){let r=f("div","content-list",e);this.link(r,this.t("gaugeSource"),{page:"gaugeSource"},()=>i.entity),this.link(r,this.t("badge"),{page:"badge"},()=>i.badge?.entity);let o=this.group(e,()=>this.t("gaugeReadings")),s=i.information??[];s.forEach((l,c)=>this.link(o,()=>this.itemTitle(l,this.t("reading")+" "+(c+1)),{page:"reading",index:c})),s.length<3&&this.add(o,"addReading",()=>this.open({page:"reading",index:s.length}),"add-reading"),this.detailsList(e)}if(n==="room"||n==="cover"||n==="compact"){let r=f("div","content-list",e),o=n==="room"?["measurements"]:n==="cover"?["mode_badge"]:["buttonLayout",...Object.keys(Ii)];for(let s of o)this.link(r,this.t(s),{page:s})}if(Ul.includes(n)||n==="hue"&&i.mode==="animation"){let[r,o,s]=this.itemLabels(),l=this.group(e,()=>this.t(r));for(let c of this.indices()){let d=()=>Mn(this.items[c]);this.link(l,()=>this.itemTitle(d(),this.t(s)),{page:"item",index:c},()=>this.kind==="navigation"&&d().tap_action?.action==="navigate"?d().tap_action.navigation_path:this.actionSummary(d().tap_action))}this.add(l,o,()=>this.open({page:"item",index:this.items.length}),"add-item")}}appearance(e){let n=this.kind,i=this.config;if(["details","thermostat"].includes(n)){super.appearance(e);return}if(n==="printer"){this.rootForm(e,["name","icon"]);return}let a=Pr(n,i),r=[];n!=="header"&&r.push("name"),!Kr.includes(n)&&!["activities","navigation"].includes(n)&&!(n==="hue"&&i.mode==="scene")&&r.push("icon"),["cover","gauge"].includes(n)&&r.push("subtitle"),n==="activities"&&r.push("hide_empty"),n==="room"&&r.push(...Mi(n,i)),n==="square"&&r.push("auto_height"),n==="compact"&&r.push("value_style"),n==="gauge"&&r.push("color"),r.push("alert_badge");let o=a.filter(s=>s!=="color_thresholds");if(o.length<=8)this.rootForm(e,[...r,...o]);else{this.rootForm(e,r);for(let[s,l]of[["colors",o.filter(c=>Jr.has(c))],["valueFormat",o.filter(c=>!Jr.has(c))]])l.length&&this.rootForm(this.host._details(e,this.t(s),s),l)}if(a.includes("color_thresholds")){let s=f("div","content-list",e);this.link(s,this.t("color_thresholds"),{page:"color_thresholds",from:"appearance"})}Kr.includes(n)&&this.dataForm(e,"appearance")}dataForm(e,n){this.host._component(e,"signature-data-editor").setAttribute("section",n)}pageTitle(){let{page:e,index:n}=this.route;if(e==="item")return this.itemTitle(this.item,this.t(this.itemLabels()[2]));if(e==="reading")return this.itemTitle(this.draft??this.config.information?.[n]??{},this.t("newReading"));if(e==="slot"){let i=En("flow").find(a=>a.id==="slot"+n);return this.itemTitle({name:this.config.slots?.[n]?.name},i[this.host._language?"en":"fr"])}return super.pageTitle()}pageForm(e,n){let i=()=>this.config,a=r=>this.host._emit(r);if(Object.hasOwn(Ii,n)){this.host._nested(e,n,i,a,Ii[n]);return}if(n==="actions"&&this.kind==="printer"){this.rootForm(e,["pause_action","resume_action","stop_action","light_entity"]);return}switch(n){case"slot":this.dataForm(e,"slot"+this.route.index);break;case"measurements":this.measurementsForm(e);break;case"item":this.itemForm(e);break;case"reading":this.readingForm(e);break;case"gaugeSource":this.rootForm(e,["entity","attribute","unit","precision","label"]),this.host._gaugeBounds(e,i,a);break;case"badge":this.host._nested(e,"badge",i,a,["entity","name","color","tap_action"]);break;case"buttonLayout":this.rootForm(e,["commands_only","presence_indicators","control_layout","sub_button_layout","sub_button_columns","sub_buttons_position","flat_button_padding"]);break;case"color_thresholds":this.host._thresholds(e,i,a);break;default:super.pageForm(e,n)}}measurementsForm(e){for(let n of["temperature_entity","humidity_entity"]){let i=f("section","content-group",e);this.rootForm(i,[n]),this.items.forEach((a,r)=>{if(We(a)!==n)return;let o=()=>Mn(this.items[r]);this.items.filter(s=>We(s)===n).length>1&&P(f("h4","",i),this.itemTitle(a,this.t(n)+" "+(r+1))),this.host._form(i,["show_state","icon","tap_action","hold_action","double_tap_action"],o,s=>{let l=[...this.items];l[r]=s,this.host._emit({...this.config,sub_buttons:l})})})}}itemForm(e){let{index:n}=this.route,i=a=>({...this.config,[this.listKey]:a});this.host._itemFields(e,this.kind,()=>this.item,a=>{if(this.kind==="activities"&&!a.entity){this.draft=a,this.host._render();return}this.draft=void 0;let r=[...this.items];r[n]=a,this.host._emit(i(r))}),this.controls(e,()=>this.items,n,i,"add-item",()=>this.indices())}readingForm(e){let{index:n}=this.route,i=()=>this.config.information??[],a=()=>this.draft??i()[n]??{},r=o=>({...this.config,information:o});this.host._form(e,["entity","name","attribute","unit","precision","fixed_precision","tap_action"],a,o=>{if(!/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(o.entity??"")){this.draft=o,this.host._render();return}this.draft=void 0;let s=[...i()];s[n]=o,this.host._emit(r(s))}),this.controls(e,i,n,r,"add-reading")}};function Ct(t){if(typeof t!="string"||!/^[0-9]*$/.test(t))throw new Error("Invalid numeric PIN");let e=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(t,o=>o.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(a/2**(8*o))&255);let r=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let g=0;g<16;g++){let v=o+g*4;s[g]=i[v]<<24|i[v+1]<<16|i[v+2]<<8|i[v+3]}for(let g=16;g<64;g++){let v=s[g-15],k=s[g-2],A=r(v,7)^r(v,18)^v>>>3,M=r(k,17)^r(k,19)^k>>>10;s[g]=s[g-16]+A+s[g-7]+M>>>0}let[l,c,d,h,p,m,x,y]=n;for(let g=0;g<64;g++){let v=r(p,6)^r(p,11)^r(p,25),k=p&m^~p&x,A=y+v+k+e[g]+s[g]>>>0,M=r(l,2)^r(l,13)^r(l,22),S=l&c^l&d^c&d,C=M+S>>>0;y=x,x=m,m=p,p=h+A>>>0,h=d,d=c,c=l,l=A+C>>>0}[l,c,d,h,p,m,x,y].forEach((g,v)=>{n[v]=n[v]+g>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var Gl={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function Yl(t,e){let n={...t&&typeof t=="object"?t:{},...e};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=Ct(String(n.code))),delete n.code,delete n.new_code,n}function Gr(t,e){let n=new Map(t.map(i=>[i.value,i]));for(let i of e)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var Yr=t=>Array.isArray(t)?t.map(String):[],Ri=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(e){this._input&&this._value?.code_hash!==e?.code_hash&&(this._input.value=""),this._value=e,this._render()}set cardConfig(e){this._cardConfig=e,this._render()}set hass(e){this._hass=e,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let e=document.createElement("ha-form");e.computeLabel=c=>c.label,e.addEventListener("value-changed",c=>{if(c.stopPropagation(),c.target!==e)return;let d={},h=kt(e);for(let p of e.schema){let m=p.name,x=c.detail.value[m]??(p.selector.select?.multiple?[]:h[m]);JSON.stringify(x)!==JSON.stringify(h[m])&&(d[m]=x)}Object.keys(d).length&&this._emit(d)}),this._form=e;let n=document.createElement("label"),i=document.createElement("span"),a=document.createElement("input");a.type="password",a.autocomplete="new-password",a.inputMode="numeric",a.addEventListener("input",()=>this._updateCode()),n.append(i,a);let r=document.createElement("button");r.type="button",r.addEventListener("click",()=>{if(!/^[0-9]+$/.test(a.value))return;let c=Ct(a.value);a.value="",this._emit({code_hash:c})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,r,o);let l=document.createElement("style");l.textContent=et+`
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
    `,this.shadowRoot.append(l,e,s),Object.assign(this,{_controls:s,_input:a,_inputLabel:i,_save:r,_status:o})}_emit(e){this._value=Yl(this._value,e),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let e=this._hass,n=e.user?.id;if(this._connection===e.connection&&this._user===n&&this._admin===e.user?.is_admin||(this._connection=e.connection,this._user=n,this._admin=e.user?.is_admin,this._users=[],!this._admin||!e.callWS))return;let i=e.connection;e.callWS({type:"config/auth/list"}).then(a=>{this._connection!==i||this._user!==n||!this._admin||(this._users=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{})}_updateCode(){let e=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=e?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:e?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let e=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",a=this._words=Gl[i],r=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:a.enabled,selector:{boolean:{}}}],s={enabled:r};if(r){this._loadUsers();let c=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:a.scope,selector:{select:{options:[{value:"card",label:a.card},{value:"sub_buttons",label:a.buttons}]}}}),s.scope=c,c==="sub_buttons"){let p=this._cardConfig||{},m=p.type==="custom:signature-thermostat"?p.mode_buttons:p.sub_buttons??p.items,y=(Array.isArray(m)?m:[...m?.main||[],...m?.bottom||[]]).flatMap(g=>g?.buttons??g?.group??[g]).map((g,v)=>{let k=typeof g=="string"?g:g?.entity,A=g?.name||this._hass.states?.[k]?.attributes?.friendly_name||k||a.button;return{value:String(v+1),label:v+1+" · "+A}});s.sub_buttons=Yr(n.sub_buttons),o.push({name:"sub_buttons",label:a.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:Gr(y,s.sub_buttons)}}})}let d=this._hass.user,h=this._users?.length?this._users:d?.id?[{value:d.id,label:d.name||d.id}]:[];s.users=Yr(n.users),o.push({name:"users",label:a.users,selector:{select:{multiple:!0,custom_value:!0,options:Gr(h,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,e.schema=o),Ze(e,s),e.hass=this._hass,this._controls.hidden=!r,r||(this._input.value=""),this._inputLabel.textContent=a.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",Ri);var Xl={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},Di=(t,e)=>JSON.stringify(t)===JSON.stringify(e);function Ee(t,e,n){return{name:t,label:e,selector:n}}var Xr=t=>({select:{options:t}}),Zr={ui_action:{default_action:"none"}},Bi=t=>({number:{min:t,max:86400,mode:"box",unit_of_measurement:"s"}});function no(t,e,n){let i=new Map(e.map(a=>[a.value,a]));for(let a of Array.isArray(n)?n:[])i.has(a)||i.set(a,{value:a,label:a});return Ee("users",t.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function Zl(t,e,n){let i=[Ee("enabled",e.rule_enabled,{boolean:{}}),Ee("name",e.name,{text:{}}),no(e,n,t.users),Ee("trigger",e.trigger,Xr(["template","event","idle"].map(a=>({value:a,label:e[a]}))))];return t.trigger==="template"&&i.push(Ee("template",e.template,{template:{}}),Ee("on_change",e.on_change,{boolean:{}}),Ee("fire_on_load",e.fire_on_load,{boolean:{}})),t.trigger==="event"&&i.push(Ee("event_type",e.event_type,{text:{}}),Ee("event_data",e.event_data,{object:{}})),t.trigger==="idle"&&i.push(Ee("seconds",e.seconds,Bi(1))),i.push(Ee("action",e.action,Zr),Ee("delay",e.delay,Bi(0)),Ee("return_after",e.return_after,Bi(0))),t.trigger==="template"&&i.push(Ee("return_on_false",e.return_on_false,{boolean:{}})),(Number(t.return_after)>0||t.return_on_false||t.return_action||t.return_mode==="action")&&(i.push(Ee("return_mode",e.return_mode,Xr([{value:"previous",label:e.previous},{value:"action",label:e.custom}]))),io(t)==="action"&&i.push(Ee("return_action",e.return_action,Zr))),i}function io(t){return t.return_mode==="previous"?"previous":t.return_mode==="action"||t.return_action?"action":"previous"}function Qr(t,e,n,i){Di(t.schema,n)||(t.schema=n);let a={};for(let{name:r}of n)i[r]!==void 0&&(a[r]=i[r]);Ze(t,a),t.hass=e}function eo(t){let e=document.createElement("ha-form");return e.computeLabel=n=>n.label,e.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==e||!n.detail?.value)return;let i={},a=kt(e);for(let{name:r}of e.schema){let o=n.detail.value[r];Di(o,a[r])||(i[r]=o)}Object.keys(i).length&&t(i)}),e}function to(t,e){let n={...t};for(let[i,a]of Object.entries(e))a===void 0||a===""||a===null?delete n[i]:n[i]=a;return n}var qi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(e){this._value=e,this._render()}set hass(e){this._hass=e,this._render()}connectedCallback(){this._render()}_emit(e){Di(this._value,e)||(this._value=e,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:e},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(e){this._emit({...this._value,rules:e})}_build(){let e=document.createElement("style");e.textContent=et,this._global=eo(n=>this._emit(to(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(e,this._global,this._list,this._add)}_createRow(){let e=document.createElement("details"),n=document.createElement("summary"),i={row:e,summary:n};i.form=eo(r=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=to(o[s],r),this._updateRules(o))});let a=document.createElement("div");a.className="tools";for(let r of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let c=l+(r==="up"?-1:1);r==="remove"?s.splice(l,1):c>=0&&c<s.length&&([s[l],s[c]]=[s[c],s[l]]),this._updateRules(s),r!=="remove"&&(i.row.open=!1,this._rows[c].row.open=!0,this._rows[c].summary.focus())}),a.append(o),i[r]=o}e.append(n,i.form,a),this._list.append(e),this._rows.push(i)}_loadAccounts(){let{user:e,connection:n,callWS:i}=this._hass;this._identity===e?.id&&this._admin===e?.is_admin&&this._connection===n||(Object.assign(this,{_identity:e?.id,_admin:e?.is_admin,_connection:n}),this._accounts=e?.id?[{value:e.id,label:e.name||e.id}]:[],!(!e?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(a=>{this._identity!==e.id||this._connection!==n||!this._admin||(this._accounts=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let e=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=Xl[e],i=!!this._value&&this._value.enabled!==!1,a=[Ee("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),a.push(no(n,this._accounts,this._value.users))),Qr(this._global,this._hass,a,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let r=this._rules();for(;this._rows.length<r.length;)this._createRow();for(;this._rows.length>r.length;)this._rows.pop().row.remove();r.forEach((o,s)=>{let l=o||{},c=this._rows[s];c.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let d of["up","down","remove"])c[d].textContent=n[d];c.up.disabled=s===0,c.down.disabled=s===r.length-1,Qr(c.form,this._hass,Zl(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:io(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",qi);var Je=(t,e)=>t===e||JSON.stringify(t)===JSON.stringify(e),tt=t=>t!==null&&typeof t=="object"&&!Array.isArray(t),$i=t=>typeof t=="string"&&/\{[{%#]/.test(t);function Ql(t,e,n){return typeof t.name=="string"&&t.name.trim()&&!$i(t.name)?t.name:e.states?.[t.entity]?.attributes.friendly_name||t.entity||n}var Wi=t=>typeof t=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(t),so=/^(secondary|value_secondary)_(entity|text)$/,lo=["off","idle","standby","unknown","unavailable"],ec=[{condition:"state",state_not:lo}];function co(t){return t?.length?Je(t,ec)?"active":Je(t,[{condition:"state",state:"on"}])?"on":Je(t,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function uo(t){return t.illustration!==void 0?"illustration":"image"}function Pn(t,e){let n=e.match(so);if(n){let i=t[n[1]];return tt(i)?i[n[2]]:n[2]==="entity"===Wi(i)?i:void 0}switch(e){case"alert_badge":return t.alert_manager!==!1&&t.alert_manager?.show_badge!==!1;case"image_url":{let i=t[uo(t)];return tt(i)?i.image:i}case"destination_mode":return t.tap_action&&t.tap_action.action!=="navigate"?"action":"navigate";case"path":return t.tap_action?.action==="navigate"?t.tap_action.navigation_path:void 0;case"temperature_entity":case"humidity_entity":return xr(t,e);case"show_state":return t.show_state??(We(t)?!0:void 0);case"variant":{let i=Se(t);return i==="thermostat"?t.variant==="dial"?"dial":"ruler":i==="cover"?t.variant==="illustrated"?"illustrated":"ruler":i==="panel"?["strip","room_header"].includes(t.variant)?t.variant:"classic":t.variant??(i==="header"?"page":"classic")}case"layout":return t.layout??"stacked";case"media_layout":return t.media_layout??"classic";case"mode":return t.mode??"light";case"precision":return t.precision??(["gauge","details"].includes(Se(t))?1:void 0);case"min":case"max":return t[e]??(Se(t)==="gauge"?{min:0,max:100}[e]:void 0);case"threshold_background":return t.background!==!1;case"threshold_mode":return t.enabled===!1?"off":t.transition??"smooth";case"header_buttons":case"title_size":return t[e]??"standard";case"control_layout":case"sub_button_layout":return t[e]??"inline";case"art_align":case"light_reading":return t[e]??"default";case"visibility_preset":return co(t.visibility);case"square_mode":return t.controls==="measure"?"measure":"default";case"controls":return t.controls===!1?"none":t.controls??"auto";case"type":case"compact_mode":return t[e]??"default";case"value_style":return t[e]??"text";case"dim_unavailable_icon":return t.dim_unavailable_icon??t.icon_opacity_unavailable!=null;case"show_spool_color":return t.show_spool_color??!!t.secondary_swatch_attribute;case"control":return t[e]??"auto";default:return t[e]}}function ve(t,e,n){n==null||n===""?delete t[e]:t[e]=n}function tc(t,e,n){if(Je(Pn(t,e),n))return t;let i={...t};switch(e){case"alert_badge":{n===!0&&t.alert_manager===!1?delete i.alert_manager:i.alert_manager={...tt(t.alert_manager)?t.alert_manager:{},show_badge:n};break}case"image_url":{let a=uo(t);tt(t[a])?(i[a]={...t[a]},ve(i[a],"image",n)):ve(i,a,n);break}case"destination_mode":n==="action"?i.tap_action={action:"more-info"}:delete i.tap_action;break;case"path":n?i.tap_action={...t.tap_action,action:"navigate",navigation_path:n}:delete i.tap_action;break;case"secondary_entity":case"secondary_text":case"value_secondary_entity":case"value_secondary_text":{let[,a,r]=e.match(so),o=t[a];if(!tt(o)&&r==="text"&&!Wi(o))ve(i,a,n);else{let s=tt(o)?{...o}:{};Wi(o)?s.entity=o:o!=null&&!tt(o)&&(s.text=o),ve(s,r,n),ve(i,a,Object.keys(s).length?s:void 0)}break}case"temperature_entity":case"humidity_entity":{let a=t.sub_buttons??[],r=a.findIndex(s=>We(s)===e),o=r<0?{css_class:e==="temperature_entity"?"room-temperature":"room-humidity"}:{...a[r]};ve(o,"entity",n),i.sub_buttons=[...a],r>=0?i.sub_buttons[r]=o:n&&i.sub_buttons.push(o);break}case"threshold_mode":ve(i,"enabled",n==="off"?!1:void 0),n!=="off"&&ve(i,"transition",n==="hard"?"hard":void 0);break;case"threshold_background":ve(i,"background",n===!1?!1:void 0);break;case"value_style":delete i.value_background,ve(i,e,n==="text"?void 0:n);break;case"dim_unavailable_icon":delete i.icon_opacity_unavailable,ve(i,e,n||void 0);break;case"show_spool_color":delete i.secondary_swatch_attribute,delete i.secondary_swatch_empty_attribute,ve(i,e,n||void 0);break;case"layout":ve(i,e,n==="stacked"?void 0:n);break;case"title_size":ve(i,e,n==="large"?n:void 0);break;case"controls":ve(i,e,n==="auto"?void 0:n==="none"?!1:n);break;case"square_mode":ve(i,"controls",n==="measure"?"measure":void 0);break;case"visibility_preset":n==="always"?delete i.visibility:n==="active"?i.visibility=[{condition:"state",state_not:[...lo]}]:(n==="on"||n==="playing")&&(i.visibility=[{condition:"state",state:n}]);break;default:ve(i,e,n)}return i}function ao(t){let e=t?.color_thresholds;if(e?.enabled!==!0&&e?.transition!=="smooth")return t;let n={...e};return n.enabled===!0&&delete n.enabled,n.transition==="smooth"&&delete n.transition,{...t,color_thresholds:n}}function nc(t){let e={...ao(t)};for(let i of["sub_buttons","information"]){let a=e[i];if(!Array.isArray(a))continue;let r=a.map(ao);r.some((o,s)=>o!==a[s])&&(e[i]=r)}let n=Se(t);return n==="hue"&&t.mode==="scene"&&delete e.color,(n==="square"&&t.show_icon===!1||n==="room"&&t.room_measures_position==="header")&&[t.illustration,t.image].some(a=>tt(a)||typeof a=="string"&&a.length>0&&!$i(a))&&(n==="square"?delete e.show_icon:delete e.room_measures_position),e}var ot={...Ir,formatValue:["Format de la valeur","Value format"],indicators:["Indicateurs et retour visuel","Indicators and feedback"],badge:["Pastille d’état","Status badge"],gaugeReadings:["Mesures sous la jauge","Readings below the gauge"],readingSections:["Sections","Sections"],readingRows:["Lignes","Rows"],sectionName:["Titre de la section (facultatif)","Section title (optional)"],addReading:["Ajouter une mesure","Add a reading"],addReadingRow:["Ajouter une ligne","Add a row"],addReadingSection:["Ajouter une section","Add a section"],newReading:["Nouvelle mesure","New reading"],newReadingRow:["Nouvelle ligne","New row"],readingSection:["Section","Section"],cancelReading:["Annuler l’ajout","Cancel adding"],gaugeBoundsError:["Le minimum doit être inférieur au maximum.","The minimum must be lower than the maximum."],destination_mode:["Comportement du bouton","Button behavior"],presentation:["Présentation","Presentation"],entity:["Entité","Entity"],automation_entity:["Entité du mode automatique","Automatic mode entity"],name:["Nom","Name"],icon:["Icône","Icon"],variant:["Variante","Variant"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],value_secondary_text:["Texte sous la valeur","Text below the value"],value_secondary_entity:["Entité sous la valeur","Entity below the value"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Bouton dans la tuile","Inline button"],activity_visibility:["Visibilité","Visibility"],attribute:["Attribut (facultatif)","Attribute (optional)"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],advanced:["Options avancées","Advanced options"],measurements:["Mesures","Measurements"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"],mode_buttons:["Boutons de mode","Mode buttons"],addMode:["Ajouter un mode","Add mode"],newMode:["Nouveau mode","New mode"],mode_value:["État correspondant à ce mode","State matching this mode"],mode_badge:["Badge Auto / Manuel","Auto / Manual badge"],state:["État","State"]},po={...Rr,destination_mode:[["navigate","Ouvrir une destination","Open a destination"],["action","Exécuter une action","Perform an action"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["humidity","Consigne d’humidité","Target humidity"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"],["metrics","Mesures","Measurements"]],value_style:[["text","Texte","Text"],["button","Pastille avec fond","Pill with background"],["button_flat","Pastille sans fond","Pill without background"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function Nn(t,e,n){let i=Tr[t],a=n??po[t]??i?.options,r;return a?r={select:{mode:"dropdown",options:a.map(([o,s,l])=>({value:o,label:e?l:s}))}}:i?.selector?r=i.selector:t==="text"?r={text:{multiline:!0}}:t==="path"?r={navigation:{}}:t==="entity"||t.endsWith("_entity")?r={entity:{}}:t==="room_control_columns"?r={number:{mode:"box",min:1,max:6,step:1}}:["information","palette"].includes(t)?r={object:{}}:t==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(t)?r={boolean:{}}:t.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:t,label:ot[t]?.[e]??(e?i?.en:i?.fr)??t,selector:r}}var ro=["tap_action","hold_action","double_tap_action"],ic=new Set(["show_background","hover","enabled"]);function oo(t,e){let n=Pn(t,e);if(n!==void 0)return n;let i=Se(t);return e==="show_name"?i?!0:!!t.name:e==="show_icon"?i==="square"?!(t.illustration||t.image):void 0:e==="show_state"&&["compact","square","panel"].includes(i)||ic.has(e)?!0:void 0}var Tn;function ac(){return customElements.get("ha-form")?Promise.resolve():(Tn||(Tn=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{Tn=void 0})),Tn)}var Oi;function rc(){return customElements.get("ha-card-conditions-editor")?Promise.resolve():(Oi??=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"conditional",conditions:[],card:{type:"markdown",content:""}})).constructor.getConfigElement(),!customElements.get("ha-card-conditions-editor"))throw new Error("Conditions editor unavailable")})().finally(()=>{Oi=void 0}),Oi)}var Vi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[]}setConfig(e){e=Kt(e,Se(e)),Je(this._config,e)||(this._contentEditor&&(this._structure=void 0),this._contentEditor=void 0,this._rangeDraft=this._gaugeBoundsDraft=void 0),this._config=e,this._render()}set hass(e){let n=(e?.language||e?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=e,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{this._contentEditor?.refresh();for(let{form:i}of this._forms)i.hass=e;this._custom?.forEach(({element:i})=>{i.hass=e}),this._conditionEditors?.forEach(({editor:i})=>{i.hass=e})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,ac().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let e=document.createElement("p");e.setAttribute("role","alert"),e.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(e),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(e){return Je(this._config,e)||(e=nc(e),Je(this._config,e))?!1:(this._config=e,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0})),!0)}_details(e,n,i,a){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let o=document.createElement("summary");if(a){let s=document.createElement("ha-icon");s.icon=a,s.setAttribute("aria-hidden","true"),o.append(s)}return o.append(n),r.append(o),e.append(r),r}_form(e,n,i,a,r={}){let o=document.createElement("ha-form");o.hass=this._hass,o.schema=n.map(c=>Array.isArray(c)?Nn(c[0],this._language,c[1]):Nn(c,this._language));let s=i(),l=Mt[Se(s)];for(let c of o.schema)c.name==="entity"&&l&&(c.selector={entity:{filter:[{domain:l}]}}),c.selector.icon&&$i(s[c.name])&&(c.selector={text:{multiline:!0}});o.computeLabel=c=>r[c.name]??c.label,o.addEventListener("value-changed",c=>{if(c.stopPropagation(),!o.isConnected||c.target!==o||!c.detail?.value)return;let d=i(),h=d;for(let{name:p}of o.schema){let m=oo(d,p),x=c.detail.value[p];x===void 0&&(m===void 0||!Object.hasOwn(kt(o),p))||m==null&&(x===""||x===!1)||Je(m,x)||(h=tc(h,p,x))}h!==d&&a(h)}),this._forms.push({form:o,read:i}),e.append(o)}_nested(e,n,i,a,r){let o=()=>i()[n]||{},s=l=>{let c={...i()};ve(c,n,Object.keys(l).length?l:void 0),a(c)};if(n==="range"){let l=()=>this._rangeDraft??o();this._form(e,r,l,c=>{let d=!!c.entity;try{Jt({...i(),range:c})}catch{d=!1}d?(this._rangeDraft=void 0,s(c)):(this._rangeDraft=c,this._render())}),this._button(e,ot.remove[this._language],()=>{this._rangeDraft=void 0,s({}),this._render()})}else this._form(e,r,o,s);return{get:o,update:s}}_thresholds(e,n,i){let{get:a,update:r}=this._nested(e,"color_thresholds",n,i,["threshold_mode","entity","threshold_background"]),o=()=>Array.isArray(a().values)?a().values:[],s=l=>{this._structure=void 0,r({...a(),values:l})};for(let l of o().keys()){let c=document.createElement("section");e.append(c),this._form(c,["value","color"],()=>o()[l],d=>r({...a(),values:o().map((h,p)=>p===l?d:h)})),this._button(c,ot.remove[this._language],()=>s(o().filter((d,h)=>h!==l)),{icon:"mdi:delete-outline"})}this._button(e,this._language?"Add threshold":"Ajouter un seuil",()=>{s([...o(),{}])})}_button(e,n,i,{icon:a,disabled:r}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!r,o.title=n,a){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=a,o.append(s)}else o.textContent=n;return o.addEventListener("click",i),e.append(o),o}_visibility(e,n,i,a,r=!1){let o=this._details(e,ot.activity_visibility[this._language],n+"visibility");if(r){let c=document.createElement("div");o.append(c),this._form(c,["visibility_preset"],i,a),this._contentEditor.updates.push(()=>{c.hidden=co(i().visibility)==="custom"})}let s=!1,l=async()=>{if(!o.open||s)return;s=!0;try{await rc()}catch{if(o.isConnected){let d=document.createElement("p");d.textContent=this._language?"The conditions editor is unavailable.":"L’éditeur de conditions est indisponible.",o.append(d)}return}if(!o.isConnected)return;let c=document.createElement("ha-card-conditions-editor");c.addEventListener("value-changed",d=>{if(d.target!==c||!Array.isArray(d.detail?.value))return;d.stopPropagation();let h={...i()},p=h.visibility,m=[...d.detail.value];for(let[x,y]of(Array.isArray(p)?p:[p]).entries())y?.condition==="template"&&m.splice(x,0,y);ve(h,"visibility",m.length?m:void 0),a(h)}),o.append(c),this._conditionEditors.push({editor:c,read:i}),this._refreshConditions()};o.addEventListener("toggle",l),l()}_refreshConditions(){for(let{editor:e,read:n}of this._conditionEditors??[]){e.hass=this._hass;let i=n().visibility??n().conditions,a=(Array.isArray(i)?i:i?[i]:[]).filter(r=>r?.condition!=="template");Je(e.conditions,a)||(e.conditions=structuredClone(a))}}_itemFields(e,n,i,a){let r=i(),o=n==="navigation",s=n==="activities",l=m=>ot[m][this._language],c="item-",d={compact:[["switch","Interrupteur","Switch"],["mode_badge","Badge de mode","Mode badge"],["select","Liste","Select"]],square:[["switch","Interrupteur","Switch"],["badge","Badge","Badge"]],header:[["metric","Mesure","Reading"],["select","Liste","Select"]],room:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]],panel:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]]},h=o?["name","destination_mode",...Pn(r,"destination_mode")==="navigate"?["path"]:[],"entity"]:s?["entity","name","control"]:["entity","name",["type",[po.type[0],...d[n]||[]]],"show_state"];this._form(e,h,i,a);let p=this._details(e,l("appearance"),c+"appearance");if((o||s)&&this._form(p,s?["icon","image_url","secondary_text"]:["icon"],i,a),s&&this._visibility(e,c,i,a,!0),!o&&!s){this._form(p,["icon","show_name","show_icon","show_background","color","icon_color","background",...["compact","header"].includes(n)?["opacity"]:[],...n==="compact"?["group_name","image_url","width","subtitle","border_color",...r.type==="select"?["subtitle_position"]:[]]:[],...n==="panel"?["active","disabled"]:[]],i,a),this._form(this._details(e,l("formatValue"),c+"format"),["attribute","precision","fixed_precision","numeric_only"],i,a),n==="header"&&this._form(this._details(e,l("indicators"),c+"indicators"),["badge_start","badge_end","badge_start_color","badge_end_color","feedback_entity","feedback_seconds","feedback_color"],i,a);let m=this._details(e,Nn("color_thresholds",this._language).label,c+"thresholds");this._thresholds(m,i,a),this._visibility(e,c,i,a)}this._form(this._details(e,l("actions"),c+"actions"),o&&Pn(r,"destination_mode")==="navigate"?ro.slice(1):ro,i,a)}_gaugeBounds(e,n,i){let a=document.createElement("div"),r=()=>({...n(),...this._gaugeBoundsDraft});this._form(a,["min","max"],r,o=>{let{min:s=0,max:l=100}=o;if(!Number.isFinite(s)||!Number.isFinite(l)||l<=s||!Number.isFinite(l-s))this._gaugeBoundsDraft={min:o.min,max:o.max},this._render();else{this._gaugeBoundsDraft=void 0;let c={...n()};ve(c,"min",o.min),ve(c,"max",o.max),i(c)}}),this._gaugeBoundsError=document.createElement("p"),this._gaugeBoundsError.setAttribute("role","alert"),this._gaugeBoundsError.className="reading-error",this._gaugeBoundsError.textContent=ot.gaugeBoundsError[this._language],a.append(this._gaugeBoundsError),e.append(a)}_component(e,n,i){let a=document.createElement(n);return a.addEventListener("value-changed",r=>{if(r.target!==a)return;if(r.stopPropagation(),!i){this._emit(r.detail.value);return}let o={...this._config};ve(o,i,r.detail.value),this._emit(o)}),this._custom.push({element:a,option:i}),e.append(a),a}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let e=this._config,n=Se(e);if(!n)return;this._contentEditor??=new Ln(this);let i=this._contentEditor,a=this._editorBody(i.structure(n));a&&i.build(a,n,r=>ot[r]?.[this._language]??Nn(r,this._language).label,(r,o)=>Ql(r,this._hass,o)),this._refreshForms(),this._refreshConditions(),this._gaugeBoundsError&&(this._gaugeBoundsError.hidden=!this._gaugeBoundsDraft),i.refresh()}_editorBody(e){if(this._structure===e)return;this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(a=>a.dataset.key)),this._structure=e,this._forms=[],this._custom=[],this._conditionEditors=[],this._gaugeBoundsError=void 0;let n=document.createElement("style");n.textContent=et;let i=document.createElement("div");return this.shadowRoot.replaceChildren(n,i),i}_refreshForms(){for(let{form:e,read:n}of this._forms){let i={},a=n();for(let{name:r}of e.schema){let o=oo(a,r);o!==void 0&&(i[r]=o)}Ze(e,i)}this._refreshCustom()}_refreshCustom(){this._custom?.forEach(({element:e,option:n})=>{e.hass=this._hass,n&&(e.cardConfig=this._config),e.value=n?this._config[n]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",Vi);var mo=`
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
${ut}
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

`;var jn=new WeakMap,Hi=new WeakMap,ho={action:"none"},fo={action:"more-info"};function oc(t,e,n,i){let a=Number(t??e);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):e}function sc(t){return t.tap_action?.action==="navigate"?t.tap_action.navigation_path:void 0}function lc(t,e){let n=new URL(e),i=o=>o.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[o,s]of t.entries()){let l=sc(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return o;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=o)}return r}function Ui(t){return((Se(t)==="navigation"?t.items:t.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?fo:ho)}))}function cc(t){let e;for(let n=t;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(e=null),n.localName==="hui-view"&&e===void 0&&(e=n),n.localName==="ha-panel-lovelace")return{panel:n,page:e};return{}}function Ki(t){let{page:e,card:n}=t;if(!e)return;let i=0,a=t.floating?n.getBoundingClientRect().height:0;if(a){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=e.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,a+o+12-l)}let r=Hi.get(e);if(!r&&i){let o=f("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:o,bars:new Map},Hi.set(e,r)}if(r){if(i?r.bars.set(t,i):r.bars.delete(t),!r.bars.size){r.spacer.remove(),Hi.delete(e);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==e&&e.append(r.spacer)}}function go(t){if(!t.visible)return;let e=lc(t.visible,window.location.href);for(let[n,i]of t.visible.entries()){let a=t.rows[i.index].control;n===e?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function dc(t){let e=()=>go(t),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,e);let{panel:i,page:a}=cc(t.root.host);t.page=a;let r=()=>{if(i){let o=i.getBoundingClientRect();t.card.style.setProperty("--panel-left",o.left+"px"),t.card.style.setProperty("--panel-width",o.width+"px")}Ki(t)};t.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,e);a&&window.removeEventListener("resize",r),t.floating=!1,Ki(t)},i&&(r(),t.observer=new ResizeObserver(r),t.observer.observe(i),a&&(t.observer.observe(t.card),window.addEventListener("resize",r)))}function uc(t,e,n){let i=f("style");i.textContent=mo;let a=e==="navigation",r=f("ha-card",a?"structure-nav":"structure-header"),o=f(a?"nav":"div",a?"":n,r),s={root:t,card:r,frame:o,rows:[],rules:new Map,layout:e,variant:n};if(!a){let l=f(n==="section"?"h2":"h1","heading",o);s.heading=f("button","",l),s.headingArt=f("span","glyph",s.heading),s.headingText=f("span","label",s.heading),s.headingAlert=f("span","status",s.heading)}return s.group=f("div","group",o),a&&(s.empty=f("span","empty",o)),t.replaceChildren(i,r),jn.set(t,s),a&&dc(s),s}function pc(t){let e=f("button","item",t.group),n=f("span","glyph",e),i=f("span","caption",e),a=f("span","status",e);return{control:e,art:n,caption:i,badge:a}}function mc(t,e,n){if(!n){e.selector&&(e.selector.el.replaceWith(e.control),e.selector.chevron.remove(),e.selector=void 0,e.control.classList.remove("select-face"),e.control.removeAttribute("slot"),e.control.removeAttribute("tabindex"));return}if(e.selector)return;let i=document.createComment("");e.control.replaceWith(i),e.selector=Ge(t.root.host,e.control),e.selector.el.className="item select-item selector",e.control.classList.add("select-face"),i.replaceWith(e.selector.el)}function bo(t,e,n,i){let a=e.states?.[n],r=i.icon??a?.attributes?.icon,o=i.show_icon!==!1&&!!(r||n);t.hidden=!o,o&&((t._icon!==r||t._entity!==n||!t.firstChild)&&(t._icon=r,t._entity=n,t.replaceChildren(r?K(r):qe(e,n,{}))),t.firstChild?.localName==="ha-state-icon"&&(t.firstChild.hass=e,t.firstChild.stateObj=a))}function xo(t,e,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&me(e,{alert_manager:n},a);t.hidden=!r,!r&&t.firstChild&&t.replaceChildren(),r&&t.replaceChildren(r)}function hc(t,e,n,i,a){let{hass:r,root:o,config:s}=t,l=n.entity,c=r.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";mc(t,e,d),e.item=n,e.control.dataset.pinIndex=String(a+1);let h=e.selector?.el||e.control;h.dataset.classes=n.css_class||"",n.feedback_color?h.style.setProperty("--feedback-color",U(n.feedback_color)):h.style.removeProperty("--feedback-color");for(let g of["start","end"]){let v=n["badge_"+g];v!==void 0&&String(v).trim()?h.setAttribute("data-badge-"+g,String(v).trim()):h.removeAttribute("data-badge-"+g),h.style.setProperty("--badge-"+g,U(n["badge_"+g+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let g=Date.parse(r.states?.[n.feedback_entity]?.state),v=g+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(e.feedbackTimer);let k=Number.isFinite(g)&&g<=Date.now()&&v>0;h.toggleAttribute("data-feedback",k),k&&(e.feedbackTimer=setTimeout(()=>h.removeAttribute("data-feedback"),v))}else h.removeAttribute("data-feedback");e.selector&&(e.selector.el.dataset.pinIndex=e.control.dataset.pinIndex);let p=n.name??c?.attributes?.friendly_name??"",m=n.show_state||n.attribute||d?Ye(r,l,n):"",x=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?p:"",m].filter(Boolean).join(" · ");P(e.caption,x),e.caption.hidden=!x;let y=[p||(i?n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(e.control.setAttribute("aria-label",y),e.control.title=y,bo(e.art,r,l,n),e.control.classList.toggle("metric",t.variant==="section"&&n.type==="metric"),d&&e.selector.update(r,l,y),!i){je(e.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(e.art.style.color="");let g=n.color_thresholds?e.art.style.color:U(n.background||n.color,"");h.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:g?`color-mix(in srgb, ${g} 16%, var(--surface))`:"",h.style.opacity=n.opacity==null?"":String(oc(n.opacity,1,0,1))}d||(Z(e.control,r,o.host,l,n),e.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),xo(e.badge,r,Nt(s.alert_manager,n.alert_manager),l)}function fc(t,e){if(t.connection!==t.hass.connection){for(let r of t.rules.values())r.release();t.rules.clear(),t.connection=t.hass.connection}let n=new Map;function i(r,o){if(!r||r.enabled===!1)return;if(!lt(r)){if(Array.isArray(r.conditions))for(let d of r.conditions)i(d,o);return}let s=ct(r,o),l=JSON.stringify(s);if(n.set(r,l),t.rules.has(l)||!t.connection?.subscribeMessage)return;let c={active:!0,release(){this.active=!1,this.stop?.()}};t.rules.set(l,c),Promise.resolve(t.connection.subscribeMessage(d=>{!c.active||d.result===c.result||(c.result=d.result,queueMicrotask(()=>{c.active&&t.root.host.isConnected&&yo(t)}))},{type:"subscribe_condition",condition:s})).then(d=>{c.active?c.stop=d:d()}).catch(()=>{})}for(let r of e)if(Array.isArray(r.visibility))for(let o of r.visibility)i(o,r.entity);let a=new Set(n.values());for(let[r,o]of t.rules)a.has(r)||(o.release(),t.rules.delete(r));return n}function yo(t){let{hass:e,config:n,card:i}=t,a=t.layout==="navigation";t.itemsConfig!==n&&(t.items=Ui(n),t.itemsConfig=n);let r=t.items,o=fc(t,r),s=[];for(r.forEach((l,c)=>{let d=t.rows[c]??(t.rows[c]=pc(t)),h=Fe(e,l.visibility,l.entity,p=>t.rules.get(o.get(p))?.result);h&&hc(t,d,l,a,c),(d.selector?.el||d.control).hidden=!h,h&&s.push({...l,index:c})});t.rows.length>r.length;){let l=t.rows.pop();clearTimeout(l.feedbackTimer),(l.selector?.el||l.control).remove()}if(t.group.hidden=!s.length,t.visible=s,a){t.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(t.root.host.editMode||t.root.host.preview);i.classList.toggle("inline",l),i.hidden=!s.length&&!l,t.empty.hidden=!!s.length,!s.length&&l&&P(t.empty,(e.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let c=!l&&!i.hidden;t.floating!==c&&(t.floating=c,Ki(t)),go(t)}else{let l=n.entity,c=n.name??e.states?.[l]?.attributes?.friendly_name??l??"";P(t.headingText,String(c)),t.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),t.heading.setAttribute("aria-label",String(c)),bo(t.headingArt,e,l,n),!n.icon&&n.show_icon!==!0&&t.variant==="page"&&(t.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.dim_unavailable_icon||n.icon_opacity_unavailable!=null)&&je(t.headingArt,{...n,show_background:!1},e,l);let d=n.tap_action??(l?fo:ho);t.heading.disabled=d.action==="none"&&!n.hold_action&&!n.double_tap_action,Z(t.heading,e,t.root.host,l,{...n,tap_action:d}),xo(t.headingAlert,e,n.alert_manager,l)}}function vo(t,e,n,i){let a=i==="header"&&e.variant==="section"?"section":"page",r=jn.get(t);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==t)&&(Fn(t),r=uc(t,i,a)),r.config=e,r.hass=n,yo(r)}var wo=(t,e,n)=>vo(t,e,n,"header"),_o=(t,e,n)=>vo(t,e,n,"navigation");function Fn(t){let e=jn.get(t);if(e){jn.delete(t);for(let n of e.rows)clearTimeout(n.feedbackTimer);e.stopRoutes?.(),e.observer?.disconnect();for(let n of e.rules.values())n.release()}}function H(t,e,n){let i=String(n);t.getAttribute(e)!==i&&t.setAttribute(e,i)}function de(t,e){let n=String(e);t.textContent!==n&&(t.textContent=n)}function D(t,e,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",t):document.createElement(t);return e&&H(i,"class",e),i}function In(t,e){let n=D("style");n.textContent=e;let i=D("ha-card");return t.replaceChildren(n,i),i}function Rn(t,e,n){let i=new Set(fe(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let a=[...i],r=me(e,n,a);r?(t.badge||(t.badge=D("span","signature-weather-badge"),t.host.append(t.badge)),t.badge.replaceChildren(r)):t.badge&&(t.badge.remove(),t.badge=void 0),ke(t.host,e,n,a)}var Ot=t=>t.locale?.language||t.language||globalThis.navigator?.language||"en",gc={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function Bn(t,e){let n=t.locale?.number_format,i=n==="system"?void 0:gc[n]??Ot(t);return new Intl.NumberFormat(i,{...e,useGrouping:n!=="none"})}var ko=`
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
`;var qn=new WeakMap,Ji=t=>t&&!["unknown","unavailable"].includes(t.state);function bc(t,e,n,i,a,r=a(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=t.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(e==="hourly"?c.date.getTime()>=o:a(c.date)>=r)).sort((c,d)=>c.date-d.date).slice(0,n),l=s.flatMap(c=>[V(c.temperature),V(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function xc(t){let e=In(t,ko),n=D("div","sw-canvas"),i=D("div","sw-clock"),a=D("time"),r=D("span");i.append(a,r),i.hidden=!0;let o=D("div","sw-current"),s=D("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=D("div"),c=D("div","sw-name"),d=D("div","sw-condition");l.append(c,d);let h=D("button","sw-current-temperature");h.type="button";let p=D("span"),m=D("span","sw-current-unit");h.append(p,m),o.append(s,l,h);let x=D("div","sw-current-metrics"),y=D("div","sw-toolbar"),g=D("div","sw-tabs");H(g,"role","group"),y.appendChild(g);let v=D("div","sw-forecast"),k=D("div","sw-status");H(k,"role","status");let A=D("div","sw-message"),M=D("ha-icon"),S=D("span");H(A,"role","status"),H(M,"aria-hidden","true"),A.append(M,S),A.hidden=!0;let C=D("div","sw-detail");H(C,"aria-live","polite");let E=D("span","sw-detail-title");C.appendChild(E),n.append(i,o,x,y,v,k,A,C),e.appendChild(n);let u={host:e,canvas:n,current:o,currentIcon:s,name:c,condition:d,temperature:h,temperatureValue:p,temperatureUnit:m,metrics:x,toolbar:y,tabs:g,forecast:v,status:k,detail:C,detailTitle:E,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};u.moreInfo=(T,w)=>{T.stopPropagation(),w&&xe(u.hass,t.host,w,{action:"more-info"},T.currentTarget)},h.addEventListener("click",T=>u.moreInfo(T,u.temperatureEntity)),u.stopSubscription=()=>{let T=u.subscription;T&&(T.active=!1,T.unsubscribe&&Promise.resolve(T.unsubscribe()).catch(()=>{}),u.subscription=null)},u.dispose=()=>{u.disposed=!0,u.stopSubscription(),u.connection?.removeEventListener?.("ready",u.retryForecast),clearTimeout(u.clockTimer),document.removeEventListener("visibilitychange",u.visibility),e.remove()},u.scheduleClock=()=>{if(clearTimeout(u.clockTimer),u.disposed||document.hidden)return;let T=u.layout==="strip"?6e4:36e5;u.clockTimer=setTimeout(()=>{u.render(!0),u.scheduleClock()},T-Date.now()%T+20)},u.visibility=()=>{document.hidden||u.render(!0),u.scheduleClock()},document.addEventListener("visibilitychange",u.visibility),u.retryForecast=()=>{u.phase!=="error"||u.disposed||(u.subscriptionKey=null,u.subscribe(),u.render())},u.subscribe=()=>{u.phase==="error"&&u.weather!==u.failedWeather&&(u.subscriptionKey=null);let T=[u.connection,u.entity,u.period,!!Ji(u.weather),u.types.includes(u.period)];if(u.subscriptionKey&&T.every((z,L)=>z===u.subscriptionKey[L]))return;if(u.stopSubscription(),u.subscriptionKey=T,u.phase=Ji(u.weather)?u.types.includes(u.period)?"loading":"unsupported":"unavailable",u.phase==="unavailable"?u.forecasts={}:u.phase==="unsupported"&&delete u.forecasts[u.period],u.phase!=="loading"||!u.connection?.subscribeMessage){u.phase==="loading"&&(u.phase="unavailable");return}let w=u.subscription={active:!0};u.connection.subscribeMessage(z=>{!w.active||u.disposed||(u.forecasts[u.period]=Array.isArray(z.forecast)?z.forecast:[],u.recordInputs=null,u.phase="ready",u.render(!0))},{type:"weather/subscribe_forecast",forecast_type:u.period,entity_id:u.entity}).then(z=>{w.active?w.unsubscribe=z:Promise.resolve(z()).catch(()=>{})}).catch(()=>{!w.active||u.disposed||(u.forecasts[u.period]=[],u.failedWeather=u.weather,u.phase="error",u.render(!0))})},u.readCurrent=T=>{let w=u.weather,z=Ji(w)?T==="condition"?w.state:w.attributes?.[T]:null,L={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[T],j=w?.attributes?.[L]??(T==="humidity"?"%":"");return{value:T==="condition"?z:V(z),unit:j,entity:u.entity}},u.format=(T,w=0)=>{if(T===null)return"—";w=Math.floor(Math.max(0,Math.min(2,V(w)??0)));let z="number|"+w;return u.formatters.has(z)||u.formatters.set(z,Bn(u.hass,{minimumFractionDigits:w,maximumFractionDigits:w})),u.formatters.get(z).format(Object.is(T,-0)?0:T)},u.date=(T,w)=>{let z="date|"+w;return u.formatters.has(z)||u.formatters.set(z,new Intl.DateTimeFormat(w==="key"?"en-CA":u.language,{timeZone:u.timeZone,...w==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:w==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(u.hass.locale?.time_format)?{hourCycle:u.hass.locale.time_format==="12"?"h12":"h23"}:{}}:w==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:w==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),u.formatters.get(z).format(T)},u.conditionName=T=>T?u.hass.localize?.("component.weather.entity_component._.state."+T)||u.labels.conditions[T]||T:u.labels.unavailable;let N={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};u.icon=(T,w)=>{H(T,"icon","mdi:"+(N[w]||"weather-cloudy")),T.style.color=["sunny","partlycloudy","clear-night"].includes(w)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(w)?"var(--sw-rain)":"var(--sw-cloud)"};let b={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return u.render=(T=!1)=>{if(u.disposed)return;let w=new Date,z=u.layout==="strip"&&u.options.message_entity?u.hass.states[u.options.message_entity]?.state?.trim():"",L=z&&z!=="unknown"&&z!=="unavailable"?z:"",j=[L,u.optionsKey,u.weather,u.language,u.numberFormat,u.timeZone,u.hass.locale?.time_format,u.hass.config?.unit_system?.temperature,u.forecasts[u.period],u.period,u.phase,u.selected,Math.floor(w.getTime()/36e5)];if(!T&&u.inputs&&j.length===u.inputs.length&&j.every((I,W)=>I===u.inputs[W]))return;if(u.inputs=j,n.classList.toggle("message-slot",u.layout==="strip"&&!!u.options.message_entity),A.hidden=!L,de(S,L),L){A.title=L;let W=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(L)?"mdi:cake-variant-outline":"mdi:message-text-outline";M.icon!==W&&(M.icon=W)}i.hidden=u.layout!=="strip",i.hidden||(de(a,u.date(w,"hour")),a.dateTime=w.toISOString(),de(r,u.date(w,"shortdate")));let O=u.layout!=="strip"&&(u.options.show_current??u.layout==="summary");if(u.current.hidden=!O,n.style.height=u.layout==="strip"&&Number.isFinite(u.options.strip_height)?u.options.strip_height+"px":"",H(n,"data-layout",u.layout),H(n,"aria-label",u.options.name||u.configName||u.labels.weather),O){let I=u.readCurrent("temperature"),W=u.readCurrent("condition");de(u.name,u.options.name||u.configName||u.weather?.attributes?.friendly_name||u.labels.weather),de(u.condition,u.conditionName(W.value)),u.icon(u.currentIcon,W.value),de(u.temperatureValue,u.format(I.value,1)),de(u.temperatureUnit,I.value===null?"":I.unit),u.temperatureEntity=I.entity,H(u.temperature,"aria-label",u.labels.temperature+" · "+u.temperatureValue.textContent+" "+u.temperatureUnit.textContent)}let te=new Set(["humidity","wind_speed"]),B=[...te].join("|");Object.entries(u.metricNodes).forEach(([I,W])=>{W.el.hidden=!O||!te.has(I)});for(let I of te){let W=u.metricNodes[I];if(!W){let ie=D("button","sw-metric");ie.type="button";let be=D("ha-icon");H(be,"icon","mdi:"+b[I]),H(be,"aria-hidden","true");let re=D("span");ie.append(be,re),u.metrics.appendChild(ie),W=u.metricNodes[I]={el:ie,value:re},ie.addEventListener("click",se=>u.moreInfo(se,W.entity))}let $=u.readCurrent(I);W.el.hidden=!O||$.value===null,W.entity=$.entity,de(W.value,typeof $.value=="string"?$.value:u.format($.value,0)+($.value===null||!$.unit?"":" "+$.unit)),H(W.el,"aria-label",u.labels[I]+" · "+W.value.textContent),H(W.el,"title",u.labels[I]),u.metricOrder!==B&&u.metrics.appendChild(W.el)}u.metricOrder=B,u.metrics.hidden=!O||!Object.values(u.metricNodes).some(I=>!I.el.hidden);for(let[I,W]of Object.entries(u.tabNodes))W.hidden=u.layout!=="summary"||!u.types.includes(I);for(let I of u.types){if(!u.tabNodes[I]){let $=D("button","sw-tab");$.type="button",u.tabs.appendChild($),u.tabNodes[I]=$,$.addEventListener("click",ie=>{ie.stopPropagation(),u.period!==I&&(u.period=I,u.selected=0,u.selectedDate=null,u.subscribe(),u.render(!0))})}let W=u.tabNodes[I];de(W,u.labels[I]),H(W,"aria-pressed",u.period===I),W.hidden=u.layout!=="summary"}u.tabs.hidden=u.layout!=="summary"||u.types.length<2,u.toolbar.hidden=u.tabs.hidden,H(u.tabs,"aria-label",u.labels.forecast);let F=u.weather?.attributes?.temperature_unit||u.hass.config?.unit_system?.temperature||"",q=u.date(w,"key"),Y=L?Math.min(u.count,2):u.count,ue=[u.forecasts[u.period],u.period,u.timeZone,Y,Math.floor(w.getTime()/36e5),["loading","ready"].includes(u.phase)];if(!u.recordInputs||ue.some((I,W)=>I!==u.recordInputs[W])){let I=ue[5]?u.forecasts[u.period]||[]:[];u.recordCache=bc(I,u.period,Y,w,W=>u.date(W,"key"),q),u.recordInputs=ue}let{records:ee,minimum:J,maximum:le}=u.recordCache;if(u.selectedDate){let I=ee.findIndex(W=>W.datetime===u.selectedDate);u.selected=I<0?0:I}u.selected=Math.min(u.selected,Math.max(0,ee.length-1)),u.selectedDate=ee[u.selected]?.datetime||null,u.records=ee;let oe=le-J;if(ee.forEach((I,W)=>{let $=u.entries[W];if(!$){let pe=D("button","sw-entry");pe.type="button";let Q=D("span","sw-entry-label"),_=D("ha-icon","sw-entry-icon");H(_,"aria-hidden","true");let R=D("span","sw-high"),X=D("span","sw-low"),G=D("span","sw-range"),he=D("span","sw-range-fill"),we=D("span","sw-range-point");H(G,"aria-hidden","true"),G.append(he,we),pe.append(Q,_,R,X,G),u.forecast.appendChild(pe),$=u.entries[W]={el:pe,label:Q,icon:_,high:R,low:X,range:G,fill:he,point:we},pe.addEventListener("click",Ne=>{Ne.stopPropagation(),u.selected=W,u.selectedDate=u.records[W]?.datetime,u.render(!0),u.layout==="strip"&&u.moreInfo(Ne,u.entity)})}let ie=V(I.temperature),be=V(I.templow),re=u.date(I.date,"key")===q?u.labels.today:u.date(I.date,"day"),se=u.period==="hourly"?u.date(I.date,"hour"):re+(u.period==="twice_daily"?`
`+(I.is_daytime===!1?u.labels.night:u.labels.day):"");de($.label,se),u.icon($.icon,I.condition),de($.high,u.format(ie,u.precision)+(ie===null?"":"°")),de($.low,u.period==="hourly"?"":u.format(be,u.precision)+(be===null?"":"°")),$.low.hidden=u.period==="hourly"&&u.layout!=="ranges",$.el.hidden=!1;let ae=ie!==null&&be!==null&&ie!==be;$.fill.hidden=!ae,$.point.hidden=ae||ie===null,$.fill.style.left=(Math.min(ie??0,be??0)-J)/oe*100+"%",$.fill.style.width=Math.abs((ie??0)-(be??0))/oe*100+"%",$.point.style.left=((ie??0)-J)/oe*100+"%",H($.el,"aria-pressed",W===u.selected),H($.el,"aria-label",u.date(I.date,"full")+(u.period==="hourly"?" "+u.date(I.date,"hour"):u.period==="twice_daily"?" "+(I.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(I.condition)+" · "+u.labels.maximum+" "+$.high.textContent+(u.period==="hourly"?"":" · "+u.labels.minimum+" "+$.low.textContent)+" "+F)}),u.entries.slice(ee.length).forEach(I=>{I.el.hidden=!0}),u.forecast.hidden=!ee.length,u.status.hidden=!!ee.length,de(u.status,u.labels[u.phase]||u.labels.empty),u.detail.hidden=u.layout==="strip"||u.options.show_details===!1||!ee.length,ee.length){let I=ee[u.selected];de(u.detailTitle,(u.period==="hourly"?u.date(I.date,"hour"):u.date(I.date,"full"))+(u.period==="twice_daily"?" · "+(I.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(I.condition));let W={precipitation_probability:{icon:"water-outline",unit:"%",name:u.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:u.weather?.attributes?.precipitation_unit||"",name:u.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:u.weather?.attributes?.wind_speed_unit||"",name:u.labels.wind_speed}};for(let[$,ie]of Object.entries(W)){let be=u.detailNodes[$];if(!be){let se=D("span","sw-detail-metric"),ae=D("ha-icon"),pe=D("span");H(ae,"icon","mdi:"+ie.icon),H(ae,"aria-hidden","true"),se.append(ae,pe),C.appendChild(se),be=u.detailNodes[$]={el:se,value:pe}}let re=V(I[$]);be.el.hidden=re===null,de(be.value,u.format(re,ie.precision)+(re===null||!ie.unit?"":" "+ie.unit)),H(be.el,"aria-label",ie.name+" · "+be.value.textContent),H(be.el,"title",ie.name)}}},u}function Ao(t){qn.get(t)?.dispose(),qn.delete(t)}function So(t,e,n){let i=qn.get(t),a=!i;i||(i=xc(t),qn.set(t,i));let r=i.layout;i.hass=n,i.options=e,i.configName=e.name,i.layout=["strip","ribbon","ranges","summary"].includes(e.presentation)?e.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,V(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,V(i.options.precision)??0)));let o=Ot(n),s=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[o,s,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=o,i.numberFormat=s,i.timeZone=l;let d=o.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let h=i.options.entity||e.entity,p=n.connection;(i.entity!==h||i.connection!==p)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=h,i.connection=p,i.period=null,p?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[h];let m=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,x])=>m&x).map(([x])=>x),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=e,i.subscribe(),i.render(),Rn(i,n,e),(a||r!==i.layout)&&i.scheduleClock()}var Co=`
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

`;var Dn=new WeakMap;function yc(t,e){let n=V(t);if(n===null&&typeof t=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(t.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+e)%360+360)%360}function zo(t,e){if(!Array.isArray(t))return[];let n=[],i=!0;for(let a of t){let r=V(a.lu??a.lc),o=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:e(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function vc(t,e,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:o=null,calmThreshold:s=0}){let l=zo(t?.[i],C=>yc(C,r)),c=a?zo(t?.[a],V):[],d=Array(16).fill(0),h=Array.from({length:16},()=>Array(4).fill(0)),p=Array(16).fill(0),m=Array(16).fill(null),x=0,y=0,g=e,v=null,k=null,A=0,M=0;for(;g<n;){for(;x<l.length&&l[x].time<=g;)v=l[x++].value;for(;y<c.length&&c[y].time<=g;)k=c[y++].value;let C=Math.min(n,l[x]?.time??n,c[y]?.time??n),E=C-g;if(!a||k!==null&&k>=0){if(a&&k<=s)A+=E;else if(v!==null){let u=Math.round(v/22.5)%16;if(d[u]+=E,M+=E,a&&E>0&&(p[u]+=k*E,m[u]=Math.max(m[u]??k,k),o!==null)){let N=k*o;h[u][N<5?0:N<10?1:N<20?2:3]+=E}}}g=C}let S=M?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:h,speedTotals:p,speedMaxima:m,wind:M,calm:A,covered:M+A,dominant:S,start:e,end:n}}function wc(t){let e=In(t,Co),n=D("div","swr-card"),i=D("div","swr-toolbar"),a=D("div","swr-tabs");H(a,"role","group"),i.append(a);let r=D("div","swr-chart"),o=D("svg","swr-svg",!0);H(o,"viewBox","0 0 320 320"),H(o,"role","group");for(let w of[39,79,118]){let z=D("circle","swr-grid",!0);H(z,"cx",160),H(z,"cy",160),H(z,"r",w),o.append(z)}let s=D("path","swr-grid",!0);H(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(w,z)=>{let L=D("path","swr-band swr-band-"+z,!0);return H(L,"aria-hidden",!0),o.append(L),L})),c=Array.from({length:16},()=>{let w=D("path","swr-sector",!0);return H(w,"role","button"),o.append(w),w}),d=[[160,22],[298,160],[160,298],[22,160]].map(([w,z])=>{let L=D("text","swr-cardinal",!0);return H(L,"x",w),H(L,"y",z),o.append(L),L}),h=D("div","swr-tooltip");H(h,"role","status"),h.hidden=!0,r.append(o,h);let p=D("div","swr-legend");H(p,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((w,z)=>{let L=D("div","swr-legend-item"),j=D("span","swr-swatch swr-band-"+z),O=D("span");return H(j,"aria-hidden",!0),de(O,w),L.append(j,O),p.append(L),O}),x=D("div","swr-legend-unit");de(x,"km/h"),p.append(x);let y=D("div","swr-status");H(y,"role","status");let g=D("div","swr-footer"),v=D("div"),k=D("div","swr-frequency"),A=D("div","swr-calm"),M=D("div","swr-label"),S=D("div","swr-value");v.append(M,S);let C=D("div","swr-label"),E=D("div","swr-value");k.append(C,E);let u=D("div","swr-label"),N=D("div","swr-value");A.append(u,N),g.append(v,k,A),n.append(i,r,p,y,g),e.append(n);let b={host:e,canvas:n,toolbar:i,tabs:a,chart:r,svg:o,sectors:c,bands:l,cardinals:d,tooltip:h,legend:p,legendLabels:m,status:y,footer:g,dominantLabel:M,dominantValue:S,frequencyLabel:C,frequencyValue:E,calm:A,calmLabel:u,calmValue:N,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};b.clearTimer=()=>{clearTimeout(b.timer),b.timer=null},b.active=()=>!b.disposed&&e.isConnected&&!document.hidden&&e.getClientRects().length>0;let T=b.active();return b.resize=new ResizeObserver(()=>{let w=b.active();T!==w&&(T=w,w?b.load():b.clearTimer())}),b.resize.observe(e),b.schedule=()=>{if(b.clearTimer(),b.active()&&b.directionEntity&&typeof b.hass.callWS=="function"){let w=b.cache.get(b.period),z=b.retryAt||(w?.loadedAt||Date.now())+b.refresh*1e3,L=b.inFlight?b.refresh*1e3:Math.max(1e3,z-Date.now());b.timer=setTimeout(()=>{b.active()&&b.load()},L)}},b.dispose=()=>{b.disposed=!0,b.generation++,b.clearTimer(),b.cache.clear(),b.resize.disconnect(),b.connection?.removeEventListener?.("ready",b.retryHistory),document.removeEventListener("visibilitychange",b.visibility),e.remove()},b.retryHistory=()=>{b.phase!=="error"||b.disposed||(b.retryAt=0,b.load())},b.visibility=()=>{document.hidden?b.clearTimer():b.active()&&b.load()},document.addEventListener("visibilitychange",b.visibility),n.addEventListener("click",w=>{w.stopPropagation()}),r.addEventListener("click",w=>{c.includes(w.target)||(b.selected=null,b.hovered=null,b.render())}),c.forEach((w,z)=>{let L=()=>{b.hovered=null,b.selected=b.selected===z?null:z,b.render()};w.addEventListener("pointerenter",j=>{j.pointerType!=="touch"&&(b.hovered=z,b.render())}),w.addEventListener("pointerleave",()=>{b.hovered=null,b.render()}),w.addEventListener("click",j=>{j.stopPropagation(),L()}),w.addEventListener("keydown",j=>{j.key==="Enter"||j.key===" "?(j.preventDefault(),j.stopPropagation(),L()):j.key==="Escape"&&(b.selected=null,b.hovered=null,b.render())})}),b.load=async()=>{if(b.clearTimer(),!b.active())return;if(!b.directionEntity||typeof b.hass.callWS!="function"){b.phase="configuration",b.render();return}let w=b.period,z=b.cache.get(w);if(z&&Date.now()-z.loadedAt<b.refresh*1e3){b.phase="ready",b.render(),b.schedule();return}if(b.retryAt>Date.now()){b.render(),b.schedule();return}if(b.inFlight){b.schedule();return}let L=++b.generation,j=Date.now(),O=j-w*36e5;b.inFlight=!0,b.phase=z?"ready":"loading",b.render();try{let te=await b.hass.callWS({type:"history/history_during_period",start_time:new Date(O).toISOString(),end_time:new Date(j).toISOString(),entity_ids:[...new Set([b.directionEntity,b.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(b.disposed||L!==b.generation)return;b.cache.set(w,{data:vc(te,O,j,b),loadedAt:Date.now()}),b.retryAt=0,b.phase="ready"}catch{if(b.disposed||L!==b.generation)return;b.phase="error",b.retryAt=Date.now()+b.refresh*1e3}finally{!b.disposed&&L===b.generation&&(b.inFlight=!1,b.render(),b.schedule())}},b.format=w=>b.number.format(w),b.duration=(w,z=!1)=>{let L=Math.round(w/6e4);return L<60?b.format(L)+" min":b.format(Math.floor(L/60))+" h"+(L%60?" "+(z?b.format(L%60).padStart(2,b.format(0)):b.format(L%60)+" min"):"")},b.sectorPath=(w,z,L=6)=>{let j=(B,F)=>{let q=(F-90)*Math.PI/180;return[160+B*Math.cos(q),160+B*Math.sin(q)].map(Y=>Y.toFixed(2)).join(" ")},O=w*22.5-9.5,te=w*22.5+9.5;return"M "+j(L,O)+" L "+j(z,O)+" A "+z.toFixed(2)+" "+z.toFixed(2)+" 0 0 1 "+j(z,te)+" L "+j(L,te)+" A "+L.toFixed(2)+" "+L.toFixed(2)+" 0 0 0 "+j(L,O)+" Z"},b.render=()=>{if(b.disposed)return;let w=[b.phase,b.period,b.cache.get(b.period)?.loadedAt,b.selected,b.hovered,b.formatKey,b.inFlight,b.showPeriodButtons].join("|");if(b.renderKey===w)return;b.renderKey=w,i.hidden=!b.showPeriodButtons,de(M,b.labels.dominant),de(C,b.labels.frequency),de(u,b.labels.calmShort),A.hidden=!b.speedEntity,H(g,"data-has-calm",!!b.speedEntity),H(a,"aria-label",b.labels.period),H(o,"aria-label",b.labels.rose),[1,24,168].forEach((B,F)=>{let q=b.tabNodes[F];q||(q=D("button","swr-tab"),q.type="button",a.append(q),b.tabNodes[F]=q,q.addEventListener("click",Y=>{Y.stopPropagation(),b.period!==B&&(b.period=B,b.selected=null,b.hovered=null,b.generation++,b.inFlight=!1,b.retryAt=0,b.load())})),de(q,b.labels.tabs[F]),H(q,"aria-pressed",b.period===B)}),d.forEach((B,F)=>de(B,b.labels.cardinals[F]));let z=b.cache.get(b.period),L=z?.data,j=b.phase==="ready"&&L?.wind>0;r.hidden=!j,y.hidden=j,h.hidden=!0;let O=j&&b.speedEntity&&b.speedFactor!==null;if(p.hidden=!O,H(o,"data-speed-bands",!!O),H(p,"aria-label",b.labels.speedBands),H(n,"aria-busy",!!b.inFlight),de(y,b.phase==="ready"?L?.calm>0?b.labels.calm:b.labels.empty:b.labels[b.phase]||b.labels.loading),de(S,j?b.labels.directions[L.dominant]:b.phase==="ready"&&L?.calm>0?b.labels.calmShort:"—"),de(E,j?b.format(L.bins[L.dominant]/L.wind*100)+" %":"—"),de(N,b.speedEntity&&b.phase==="ready"&&L?.covered>0?b.duration(L.calm,!0):"—"),H(g,"title",L&&b.phase==="ready"?b.labels.coverage+" "+b.duration(L.covered)+" / "+b.duration(L.end-L.start)+(b.speedEntity?" · "+b.labels.calmShort+" "+(L.covered>0?b.duration(L.calm):"—"):""):""),H(g,"aria-description",g.getAttribute("title")),!j)return;let te=b.formatKey+"|"+b.speedUnit+"|"+!!O;if(b.chartData!==L||b.chartKey!==te){b.chartData=L,b.chartKey=te;let B=Math.max(...L.bins);b.sectorDetails=c.map((F,q)=>{let Y=L.bins[q],ue=Y/L.wind*100,ee=b.labels.directions[q]+" · "+b.format(ue)+" %",J=b.speedEntity&&Y?`
`+b.labels.mean+" : "+b.format(L.speedTotals[q]/Y)+(b.speedUnit?" "+b.speedUnit:"")+`
`+b.labels.maximum+" : "+b.format(L.speedMaxima[q])+(b.speedUnit?" "+b.speedUnit:""):"",le=ee+" · "+b.duration(Y)+J,oe=0,I=W=>Math.sqrt(36+13888*W/B);return l[q].forEach((W,$)=>{let ie=O?L.speedBins[q][$]:0;H(W,"d",ie?b.sectorPath(q,I(oe+ie),I(oe)):""),oe+=ie}),H(F,"d",Y?b.sectorPath(q,Math.sqrt(36+13888*Y/B)):""),H(F,"tabindex",Y?0:-1),H(F,"aria-hidden",!Y),H(F,"aria-label",le),J?ee+`
`+b.labels.duration+" : "+b.duration(Y)+J:le})}c.forEach((B,F)=>{H(B,"aria-pressed",b.selected===F),(b.hovered??b.selected)===F&&L.bins[F]&&(de(h,b.sectorDetails[F]),h.hidden=!1)})},b}function Eo(t){Dn.get(t)?.dispose(),Dn.delete(t)}function Mo(t,e,n){let i=Dn.get(t);i||(i=wc(t),Dn.set(t,i)),i.hass=n;let a=e,r=e.entity,o=a.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,d=a.show_period_buttons!==!1,h=[r,o,s].join("|"),p=i.connection!==n.connection;p&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==h||p)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=h,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let m=Ot(n),x=m.toLowerCase().startsWith("fr"),y=n.locale?.number_format,g=m+"|"+y;i.formatKey!==g&&(i.number=Bn(n,{maximumFractionDigits:1}),i.formatKey=g),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let v=h+"|"+c;i.active()?i.loadKey!==v||!i.timer&&!i.inFlight?(i.loadKey=v,i.load()):i.render():i.clearTimer(),Rn(i,n,e)}var _c={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},Wt=new Map,Vt=(t,e,n)=>Math.min(n,Math.max(e,t));function Lo(t,e,n){let i=Math.floor(Vt(V(n)??0,0,6)),a=t.locale?.number_format,r=a==="system"?void 0:_c[a]??t.locale?.language??t.language,o=JSON.stringify([r,a,i]);return Wt.has(o)||(Wt.size>=48&&Wt.clear(),Wt.set(o,new Intl.NumberFormat(r,{useGrouping:a!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),Wt.get(o).format(Object.is(e,-0)?0:e)}var No=`:host {display:block; min-width:0}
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
`;var On=[1,2,3,4,5,6],kc=0;function ne(t,e,n){let i=String(n);t.getAttribute(e)!==i&&t.setAttribute(e,i)}function $t(t,e){t.textContent!==e&&(t.textContent=e)}function ye(t,e,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",t):document.createElement(t);return e&&ne(i,"class",e),i}var Gi=(t,e)=>Math.hypot(e[0]-t[0],e[1]-t[1]);function To(t,e,n){let i=n/(Gi(t,e)||1);return[t[0]+(e[0]-t[0])*i,t[1]+(e[1]-t[1])*i]}function Ac(t){let e=t[0],n=t.at(-1),i=`M${e.join(" ")}`;if(t.length===3){let a=t[1],r=Math.min(26,Gi(e,a)*.78,Gi(a,n)*.56),o=To(a,e,r),s=To(a,n,r);i+=` L${o.join(" ")} Q${a.join(" ")} ${s.join(" ")}`}return`${i} L${n.join(" ")}`}function Sc(t,e){let n=ye("g","sf-edge",!0),i=ye("defs",void 0,!0),a=ye("linearGradient",void 0,!0);ne(a,"id",e+"-light");for(let[c,d]of[["0%","0"],["66%",".88"],["100%","1"]]){let h=ye("stop","sf-reflection-color",!0);ne(h,"offset",c),ne(h,"stop-opacity",d),a.appendChild(h)}let r=ye("mask",void 0,!0);ne(r,"id",e+"-mask"),ne(r,"maskUnits","userSpaceOnUse");for(let[c,d]of[["x",0],["y",0],["width","100%"],["height","100%"]])ne(r,c,d);let o=ye("path","sf-mask-stroke",!0);r.appendChild(o),i.append(a,r);let s=ye("path","sf-line",!0),l=ye("g","sf-reflections",!0);return ne(l,"mask",`url(#${e}-mask)`),n.append(i,s,l),t.appendChild(n),{group:n,line:s,maskStroke:o,pulses:l,gradient:e+"-light",particles:[]}}function Po(t){let e=ye("style");e.textContent=No;let n=ye("ha-card"),i=ye("div","sf-canvas");ne(i,"role","group");let a=ye("svg","sf-wires",!0);ne(a,"aria-hidden",!0),i.append(a),n.append(i),t.replaceChildren(e,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o="signature-flow-"+ ++kc,s=p=>{p.key==="Tab"&&ne(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",d=p=>{let m=(p.animation?.currentTime??0)%1e3/1e3;return p.motionDirection<0?1-m:m},h=(p,m)=>{p.animation.currentTime=Math.min((p.motionDirection<0?1-m:m)*1e3,999.9999)};r.updateMotion=p=>{let m=!!(p.direction&&!p.hidden&&p.length&&p.speed),x=r.motionPreference?.matches;if(!m||x){p.particles.forEach(S=>{ne(S.flow,"display","none"),x?(S.animation?.cancel(),S.animation=null):S.animation&&S.animation.playState!=="paused"&&S.animation.pause()});return}if(!c||document.hidden){for(let{animation:S}of p.particles)S&&S.playState!=="paused"&&S.pause();return}let y=Math.min(24,Math.max(8,p.length*.6)),g=Math.min(p.demand,Math.max(1,Math.floor(p.length/(y+12)))),v=p.count!==g||p.spacedLength!==p.length,k=p.particles[0]?.animation?d(p.particles[0]):0;for(;p.particles.length<g;){let S=ye("g","sf-flow",!0),C=ye("rect","sf-reflection",!0);ne(C,"fill",`url(#${p.gradient})`),ne(C,"y",-2.7),ne(C,"height",5.4),ne(C,"rx",2.7),S.appendChild(C),S.style.setProperty("offset-path",p.motion),p.pulses.appendChild(S),p.particles.push({flow:S,reflection:C})}let A=p.direction<0?"reverse":"normal",M=p.speed/p.length;p.particles.forEach((S,C)=>{if(ne(S.flow,"display",C<g?"inline":"none"),C>=g){S.animation&&S.animation.playState!=="paused"&&S.animation.pause();return}ne(S.reflection,"width",y),ne(S.reflection,"x",2.7-y);let E=v||!S.animation?(k+C/g)%1:d(S);S.animation?(S.motionDirection!==p.direction||v)&&(S.motionDirection!==p.direction&&S.animation.effect.updateTiming({direction:A}),S.motionDirection=p.direction,h(S,E)):(S.animation=S.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:A}),S.motionDirection=p.direction,S.rate=null,h(S,E)),S.rate!==M&&(S.animation.updatePlaybackRate(M),S.rate=M),S.animation.playState==="paused"&&S.animation.play()}),p.count=g,p.spacedLength=p.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=p=>{typeof requestAnimationFrame=="function"&&((p===void 0?On:[p]).forEach(m=>r.fitTargets.add(m)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let m=[...r.fitTargets].filter(g=>!r.nodes[g].el.hidden),x=m.map(g=>r.nodes[g]);r.fitTargets.clear(),x.forEach(g=>{g.number.style.fontSize=""});let y=x.map(g=>{let v=g.number.getBoundingClientRect().width,k=g.value.parentElement.getBoundingClientRect().width-g.unit.getBoundingClientRect().width-2;return v>k&&k>0?parseFloat(getComputedStyle(g.value).fontSize)*k/v:null});x.forEach((g,v)=>{y[v]!==null&&(g.number.style.fontSize=y[v]+"px")}),r.updateLeftConnections(m)})))},r.updateLeftConnections=(p=[1,2,3])=>{if(!r.center)return;let m=p.filter(k=>[1,2,3].includes(k)&&!r.edges[k].hidden&&(k===2||i.classList.contains("sf-narrow")));if(!m.length)return;let{x,y}=r.center,g=i.getBoundingClientRect().left;m.map(k=>{let A=r.nodes[k],M=k===2?y:r.center[k],S=(A.unit.textContent?A.unit:A.number).getBoundingClientRect().right,C=Math.min(x-10,S-g+12);return[k,k===2?[[C,y],[x,y]]:[[C,M],[x,M],[x,y]]]}).forEach(([k,A])=>r.route(k,A))},r.draw=()=>{let p=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",p);let m=i.getBoundingClientRect();if(!m.width||!m.height)return;let x=m.width-(p?8:0);i.classList.toggle("sf-narrow",x<460),i.classList.toggle("sf-small",x<352);let y=E=>{let u=r.nodes[E].el.getBoundingClientRect();return{left:u.left-m.left,right:u.right-m.left,top:u.top-m.top,bottom:u.bottom-m.top,cx:(u.left+u.right)/2-m.left,cy:(u.top+u.bottom)/2-m.top}},g=y(1),v=y(3),k=y(5),A=m.width/2,M=m.height*r.middlePosition/100;r.center={x:A,y:M,1:g.cy,3:v.cy},ne(a,"viewBox","0 0 "+m.width+" "+m.height);let S=r.route=(E,u)=>{let N=r.edges[E],b=Ac(u);if(N.line.getAttribute("d")===b)return;let T=N.length&&N.points?.length===u.length&&N.points.slice(1).every((j,O)=>j[0]===u[O+1][0]&&j[1]===u[O+1][1]),w=N.particles[0],z=T&&w?.animation?(1-d(w))*N.length:null;ne(N.line,"d",b),ne(N.maskStroke,"d",b);let L='path("'+b+'")';N.motion=L,N.particles.forEach(j=>j.flow.style.setProperty("offset-path",L)),N.length=N.line.getTotalLength(),N.points=u,z!==null&&N.length&&h(w,Math.max(0,Math.min(1,1-z/N.length))),r.updateMotion(N)},C=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!C&&S(1,[[A,g.bottom],[A,M]]),r.updateLeftConnections(),r.edges[5].hidden||S(5,[[A,M],[k.left,M]]),!r.edges[3].hidden&&!C&&S(3,[[A,v.top],[A,M]]);for(let E of[4,6]){if(r.edges[E].hidden)continue;let u=y(E);if(E===4){let N=r.nodes[E],b=Math.max(0,N.label.getBoundingClientRect().top-m.top-u.top),T=Math.max(N.number.getBoundingClientRect().bottom,N.unit.textContent.trim()?N.unit.getBoundingClientRect().bottom:-1/0,N.secondary.textContent.trim()?N.secondary.getBoundingClientRect().bottom:-1/0)-m.top,w=Math.max(0,u.bottom-T-b);S(E,[[u.cx,u.bottom-w],[u.cx,k.top-w]])}else S(E,[[u.cx,u.top],[u.cx,k.bottom]])}r.fitValues(),ne(r.junction,"cx",A),ne(r.junction,"cy",M)};for(let p of On){let m=ye("div","sf-node sf-slot-"+p),x=ye("span","sf-icon"),y=ye("ha-icon");y.setAttribute("aria-hidden","true"),x.appendChild(y),x.appendChild(ye("ha-ripple"));let g=ye("span","sf-content"),v=ye("span","sf-label"),k=ye("span","sf-value"),A=ye("span"),M=ye("span","sf-unit");k.append(A,M);let S=ye("span","sf-secondary");for(let C of[m,k,S])C.dataset.pinIndex=String(p);g.append(v,k,S),m.append(x,g),i.appendChild(m),r.nodes[p]={el:m,icon:y,label:v,value:k,number:A,unit:M,secondary:S,iconBox:x},r.edges[p]=Sc(a,o+"-"+p)}return r.junction=ye("circle","sf-junction",!0),ne(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(p=>{let{intersectionRect:m}=p.at(-1),x=m.width>0&&m.height>0;c!==x&&(c=x,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(p=>p.particles.forEach(m=>m.animation?.cancel()))},r}var Wn=new WeakMap,Io=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function Cc(t,e){if(typeof t!="string")return;if(Io.test(t.trim()))return t.trim();if(!/{[{%#]/.test(t))return;let n=t.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&e}function jo(t,e,n,i,a){let r=n[i],o=Cc(r,a),s=o&&t.states?.[o],l=typeof r=="string"&&Io.test(r.trim()),c=i==="primary"?e.primary_unit:void 0,d,h="";if(l){let p=V(s?.state),m=p===null?null:V(p*(V(i==="primary"?e.primary_scale:1)??1));if(m!==null){let x=(i==="primary"?e.primary_precision:void 0)??t.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision;d=Lo(t,m,x),h=String(c??s.attributes?.unit_of_measurement??"")}else{let x=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),y=(t.locale?.language||t.language||"").startsWith("fr");d=x?i==="primary"?"—":y?"Indisponible":"Unavailable":s.state}}else{let p=e[i];d=String((p&&typeof p=="object"?p.text:p)??"").trim(),d?h=String(c??""):i==="primary"&&(d="—")}return{entity:o,state:s,direct:l,value:d,unit:h}}function zc(t,e,n,i){let a=n.direct?n.state:void 0,r=V(a?.state),o=V(t.primary_scale)??1,s=r===null?null:V(r*o*(t.invert_flow===!0?-1:1)),l=String(t.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,V(t.deadband)??0),d=t.animate===!1||s===null||Math.abs(s)<=c?0:Math.sign(s),h=(M,S)=>V(t.animation?.[M])??V(e.animation?.[M])??S,p=Vt(Math.floor(h("max_arrows",5)),1,12),m=Math.max(1,h("reference",1e4)),x=l==="kW"?1e3:l==="MW"?1e6:1,y=Math.min(1,Math.abs(s??0)*x/m),g=1+(p-1)*y,v=i===void 0||Math.abs(g-i)>.6?Math.round(g):i,k=Math.max(1,h("speed",24)),A=d?Math.round(k*(1+1.6*Math.sqrt(y))):k;return{direction:d,demand:Vt(v,1,p),speed:A}}function Yi(t,e,n,i,a,r){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:a[r+"tap_action"]??o,hold_action:a[r+"hold_action"]??o,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};Z(t,e,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return ne(t,"aria-disabled",!l),ne(t,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function Fo(t,e,n,i){let a=n.alert_manager?.show_badge===!1?null:Yt(e,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,e.locale?.language,e.language]):null;t.badgeKey!==r&&(t.badgeKey=r,t.badge?.remove(),t.badge=a&&me(e,n,i),t.badge&&t.iconBox.append(t.badge))}function Ro(t,e,n,i=e){let a=Wn.get(t);(!a||a.host.parentNode!==t)&&(Xi(t),a=Po(t),Wn.set(t,a));let r=a.hass,o=a.config===e&&a.original===i&&r&&r.language===n.language&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=e,a.original=i,a.hass=n;let s=e.slots||{},l=y=>!!(s[y]&&s[y].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),h=l(3)||l(6),p=d===h?50:d?75:25,m=Vt(V(e.height)??310,280,600),x=!a.drawn||p!==a.middlePosition||m!==a.height;a.middlePosition=p,a.height=m,a.host.style.setProperty("--sf-full-height",m+"px"),ne(a.host,"data-sf-rows",1+Number(d)+Number(h)),a.canvas.style.setProperty("--sf-middle-position",p+"%"),ne(a.canvas,"aria-label",e.name||(c?"Flux":"Flows"));for(let y of On){let g=a.nodes[y],v=a.edges[y],k=s[y]||{},A=i.slots?.[y]||k,M=!l(y),S=M||[4,6].includes(y)&&!l(5);if((g.el.hidden!==M||v.hidden!==S)&&(x=!0),g.el.hidden=M,v.hidden=S,ne(v.group,"display",S?"none":"inline"),M){v.wasHidden=!0,a.updateMotion(v);continue}if(o&&g.sourceIds&&g.sourceIds.every((O,te)=>n.states?.[O]===g.sourceStates[te])){Fo(g,n,e,g.sourceIds);continue}let C=jo(n,k,A,"primary",e.entity),E=jo(n,k,A,"secondary",e.entity),u=E.value+(E.unit?" "+E.unit:""),N=String(k.name??C.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+y),b=U(k.color,"var(--secondary-text-color, #676767)"),T=k.icon||C.state?.attributes?.icon||"mdi:flash",w=zc(k,e,C,v.demand),z=v.wasHidden!==S||v.direction!==w.direction||v.speed!==w.speed||v.demand!==w.demand;Object.assign(v,w,{wasHidden:S}),g.el.style.getPropertyValue("--sf-color")!==b&&(g.el.style.setProperty("--sf-color",b),v.group.style.setProperty("--sf-color",b)),(g.number.textContent!==C.value||g.unit.textContent!==(C.unit?" "+C.unit:""))&&a.fitValues(y),y===4&&g.secondary.textContent!==u&&(x=!0),$t(g.label,N),$t(g.number,C.value),$t(g.unit,C.unit?" "+C.unit:""),$t(g.secondary,u),ne(g.secondary,"title",u),ne(g.icon,"icon",T),ne(v.group,"data-direction",w.direction),z&&a.updateMotion(v);let L=[...new Set([C.entity,E.entity].filter(Boolean))];g.sourceIds=L,g.sourceStates=L.map(O=>n.states?.[O]),Fo(g,n,e,L),ne(g.el,"aria-label",[N,C.value+(C.unit?" "+C.unit:""),u].filter(Boolean).join(" · ")),ne(g.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+N),Yi(g.el,n,t.host,C.entity,k,""),Yi(g.value,n,t.host,C.entity,k,"primary_");let j=Yi(g.secondary,n,t.host,E.entity,k,"secondary_");g.secondary.classList.toggle("sf-detail",!!u&&j),u||ne(g.secondary,"tabindex",-1)}ke(a.host,n,e,fe(i)),ne(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),x&&a.draw(),a.drawn=!0}function Xi(t){Wn.get(t)?.dispose(),Wn.delete(t)}var zt=new WeakMap,Zi={action:"more-info"},Bo=en+`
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
`;function Ec(t,e,n){return String(t.language??t.locale?.language??"fr").startsWith("fr")?e:n}function Vn(t){let e=zt.get(t);e&&(zt.delete(t),e.delegated&&an(t))}function Mc(t,e){let n=zt.get(t);if(n&&n.kind===e)return n;Vn(t);let i=f("style");i.textContent=Bo;let a=f("ha-card","equipment "+e);return t.replaceChildren(i,a),n={kind:e,card:a,root:t},zt.set(t,n),n}function Lc(t,e,n){let i=fe(e);t.badge??=f("span","badge-slot",t.card);let a=me(n,e,i);t.badge.replaceChildren(...a?[a]:[]),ke(t.card,n,e,i)}function Nc(t,e,n){let i=zt.get(t);if(i?.kind!=="animation"&&(Vn(t),i={kind:"animation",delegated:!0,root:t},zt.set(t,i)),i.raw!==e){i.raw=e;let a=[...e.sub_buttons??[]];!a.length&&e.entity?.startsWith("switch.")&&a.push({entity:e.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,o)=>{i.animations[o]&&(a[o]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...e,controls:!1,sub_buttons:a}}e.entity?.startsWith("light.")&&e.state==null&&!e.attribute&&(i.compact.state=Oo(n,e)),nn(t,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==t)&&(i.style=f("style","",t),i.style.textContent=Bo),t.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let o=t.querySelector('[data-pin-index="'+(r+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function qo(t,e,n){let i=!!e&&e.state!=="unavailable"&&(e.state!=="unknown"||t.entity?.startsWith("scene.")),a=!!t.selection_entity&&n?.states?.[t.selection_entity]?.state===t.name&&(!t.selection_light||n?.states?.[t.selection_light]?.state==="on");return{available:i,selected:a}}function Tc(t){let e=(Array.isArray(t)?t:String(t??"").split(",")).map(n=>String(n).trim());return e.length===3&&e.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+e.join(",")+")":"none"}function Do(t){if(!t||["unknown","unavailable"].includes(t.state))return null;if(t.state==="off")return 0;let e=t.attributes.brightness;return typeof e=="number"&&Number.isFinite(e)?Math.round(Math.max(0,Math.min(255,e))*100/255):null}function Oo(t,e){let{entity:n,attribute:i}=e;if(e.state!=null)return String(e.state);if(i)return Me(t,n,i);let a=t.states?.[n],r=a?.attributes?.brightness;if(e.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let o=(t.language||t.locale?.language||"").startsWith("fr");return a.state==="off"?o?"Éteinte":"Off":Number.isFinite(r)?Do(a)+" %":o?"Allumée":"On"}return!n?.startsWith("light.")||e.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?Me(t,n):t.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(t.locale?.language??t.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function Pc(t,e){let n=Number(e);if(!/^light\.[a-z0-9_]+$/.test(t)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:t};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function jc(t,e,n){let i=f("button","hue-tile "+e,t);n&&(i.dataset.pinIndex=String(n));let a=e==="light"?K("mdi:lightbulb"):null;a&&i.append(a);let r=f("span","name",i),o=e==="light"?f("span","state",i):null;return{button:i,name:r,state:o,icon:a,mode:e}}function Fc(t,e,n,i){let a=i.states?.[n.entity],{available:r,selected:o}=qo(n,a,i),s=n.name??a?.attributes?.friendly_name??n.entity??"";P(t.name,s),t.button.disabled=!r,t.button.setAttribute("aria-label",s);let l;if(t.mode==="scene")t.button.style.setProperty("--palette",Tc(n.palette)),t.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:Zi;else{t.state.hidden=n.show_state===!1,P(t.state,Oo(i,n));let c=st(a,!1);t.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?a?.state==="on"?U(n.color,""):"var(--secondary-text-color)":"";t.icon.style.color=U(n.icon_color,c?"rgb("+c.join(",")+")":d),t.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:Zi}Z(t.button,i,e,n.entity,{...n,tap_action:n.tap_action??l})}function Ic(t,e){let n=f("div","brightness",t),i=f("button","preset-main",n),a=K("mdi:lightbulb");f("span","icon",i).append(a);let r=f("span","name",i),o=f("output","",i),s=f("input","",n);s.type="range",s.min="0",s.max="100",s.step="1",s.dataset.pinIndex="1";let l={wrap:n,button:i,name:r,out:o,input:s,icon:a};return s.addEventListener("pointerdown",()=>{l.dragging=!0}),s.addEventListener("pointercancel",()=>{l.dragging=!1,Qi(l,e,l.config,l.hass)}),s.addEventListener("input",()=>{s.style.setProperty("--brightness",s.value+"%"),P(o,s.value+" %")}),s.addEventListener("change",()=>{l.dragging=!1;let c=Pc(l.config.entity,s.value);!s.disabled&&c&&xe(l.hass,e,l.config.entity,c,s)===!1&&Qi(l,e,l.config,l.hass)}),s.addEventListener("pointerup",()=>{l.dragging=!1}),s.addEventListener("blur",()=>{l.dragging=!1}),l}function Qi(t,e,n,i){t.hass=i,t.config=n;let a=i.states?.[n.entity],r=Do(a),{available:o}=qo(n,a,i),s=a?.attributes?.supported_color_modes;t.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(c=>c==="onoff"||c==="unknown"),t.wrap.style.setProperty("--accent",U(n.color)),t.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let l=n.name??a?.attributes?.friendly_name??n.entity??"";P(t.name,l),t.dragging||(t.input.value=String(r??0),t.input.style.setProperty("--brightness",t.input.value+"%"),P(t.out,r==null?"—":r+" %")),t.input.setAttribute("aria-label",Ec(i,"Luminosité","Brightness")+" · "+l),Z(t.button,i,e,n.entity,{...n,tap_action:n.tap_action??Zi})}function Wo(t,e,n){let i=e.mode||"light";if(i==="animation"){Nc(t,e,n);return}let a=Mc(t,"hue-"+i),r=t.host;i==="brightness"?(a.control??=Ic(a.card,r),Qi(a.control,r,e,n)):(a.tile??=jc(a.card,i==="scene"?"scene":"light"),Fc(a.tile,r,e,n)),Lc(a,e,n)}var Vo=Symbol("signature-reaction-dispatched"),ea=Symbol("signature-reaction-is-current"),$o=t=>/\{[\{%#]/.test(t);function Ho(t,e,n,i,a){let r=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],h=[],p=new Map,m=new Set,x=_=>{let R=Number(_);return Number.isFinite(R)&&R>0?Math.min(R,86400)*1e3:0},y=()=>r.location.pathname+r.location.search+r.location.hash,g=_=>_===!0||_===1||["true","on","yes","1"].includes(String(_).trim().toLowerCase()),v=_=>typeof _=="string"?_.trim()||null:Number.isFinite(_)?_:null,k=(_,R)=>!R||Object.entries(R).every(([X,G])=>G&&typeof G=="object"&&!Array.isArray(G)?k(_?.[X],G):JSON.stringify(_?.[X])===JSON.stringify(G)),A={capture:!0,passive:!0},M=!1,S,C=o.now(),E=!1,u,N,b=!1,T=_=>{let R=_.host,X=R.hass??_.hass,G=R._config??_.config;return R.isConnected&&!R.editMode&&!R.preview&&X?.connection===t&&X?.user?.id===e&&!!X?.user?.is_admin===_.admin&&G?.reactions===_.options},w=()=>{if(N&&T(N))return N;N=void 0;for(let _ of c)if(T(_)){N=_;break}return N},z=()=>!M&&!E&&t.connected!==!1&&!!w(),L=(_,R)=>{_.warning!==R&&(_.warning=R,i.console.warn("Signature Reactions [règle "+_.number+"]: "+R))},j=_=>{if(_)try{Promise.resolve(_()).catch(()=>{})}catch{}},O=_=>{l(_.delayTimer),_.delayTimer=void 0,_.generation++;for(let R of[...m])R.entry===_&&R.cancel()},te=(_,R,X)=>{let G=p.get(_);G||(G={active:!0,callbacks:new Set([X])},p.set(_,G),Promise.resolve(t.subscribeMessage(he=>{if(G.active&&!M)for(let we of G.callbacks)we(he)},R)).then(he=>{G.active?G.unsubscribe=he:j(he)}).catch(()=>{if(!(!G.active||M))for(let he of d)he.subscription===_&&L(he,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),G.callbacks.add(X)},B=_=>{_.defaultPrevented||_.detail?.[Vo]?.()},F=(_,R,X)=>{let G=w();if(!z()||!G||!_?.action||_.action==="none"||_.action==="navigate"&&!le(_.navigation_path))return;let he={action:"tap",config:{entity:G.config.entity,tap_action:_}},we=y();he[ea]=()=>z()&&T(G)&&y()===we&&(!X||X()),R&&(he[Vo]=R),G.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:he}))},q=_=>typeof _=="string"?$o(_):_&&typeof _=="object"&&Object.values(_).some(q),Y=async(_,R,X,G)=>{if(!G)return R;let he=!1,we=_.data,Ne=async Te=>Array.isArray(Te)?Promise.all(Te.map(Ne)):Te&&typeof Te=="object"?Object.fromEntries(await Promise.all(Object.entries(Te).map(async([Re,_e])=>[Re,await Ne(_e)]))):typeof Te!="string"||!$o(Te)?Te:new Promise(Re=>{let _e={active:!0,entry:_};m.add(_e);let Et=$e=>{_e.active&&(_e.active=!1,l(_e.timer),m.delete(_e),j(_e.unsubscribe),Re($e))};_e.cancel=()=>{he=!0,Et(void 0)},_e.timer=s(_e.cancel,1e4),Promise.resolve(t.subscribeMessage($e=>{$e?.error||!z()||X!==_.generation?_e.cancel():Et($e?.result)},{type:"render_template",template:Te,variables:{event:{data:we},user_id:e},report_errors:!0})).then($e=>{_e.active?_e.unsubscribe=$e:j($e)}).catch(_e.cancel)}),Ve=await Ne(R);return he?(z()&&X===_.generation&&L(_,"paramètre Jinja invalide ou indisponible ; action annulée."),null):Ve},ue=()=>{u&&(l(u.timer),u=null)},ee=()=>{for(let _ of h)u&&(l(_.idleTimer),_.idleTimer=void 0),!_.idleTimer&&!_.idleFired&&!u&&!M&&(_.idleTimer=s(()=>{if(_.idleTimer=void 0,o.now()<C+_.idleAfter){ee();return}z()&&(_.idleFired=!0,b=!0,I(_,{}))},Math.max(0,C+_.idleAfter-o.now())))},J=()=>{let _=u;if(!(!_||!z())){if(ue(),!_.expected||y()===_.expected){let R=_.entry.generation;F(_.action,void 0,()=>_.entry.generation===R)}C=o.now(),ee()}},le=_=>{if(typeof _!="string"||!_||!/^(\/|\?|#)/.test(_)||_.startsWith("//"))return null;try{let R=new URL(_,r.location.href);return R.origin===r.location.origin?R.pathname+R.search+R.hash:null}catch{return null}},oe=async _=>{if(!z())return;let{rule:R}=_,X=_.generation,G=await Y(_,R.action,X,_.actionTemplate),he=_.returnAfter||R.return_on_false,we=he&&(R.return_mode==="action"||!!R.return_action),Ne=we?await Y(_,R.return_action,X,_.returnTemplate):null;if(!z()||X!==_.generation||!G||we&&!Ne)return;let Ve=G.action==="navigate"?le(G.navigation_path):null;if(G.action==="navigate"&&!Ve){L(_,"destination interne invalide.");return}let Te=he?u?.entry===_?u.origin:y():void 0,Re=_.returnAfter,_e=()=>X===_.generation;if(!he){F(G,void 0,_e),C=o.now(),ee();return}let Et=!1;F(G,()=>{if(Et||!z()||X!==_.generation)return;if(Et=!0,!Ve&&!we){L(_,"le retour précédent nécessite une action de navigation.");return}let $e=we?Ne:{action:"navigate",navigation_path:Te,navigation_replace:!0};ue(),u={entry:_,origin:Te,expected:Ve,action:$e,deadline:Re?o.now()+Re:0},Re&&(u.timer=s(J,Re)),C=o.now(),ee()},_e)},I=(_,R)=>{if(!z())return;O(_),_.data=R;let X=_.generation,G=_.delay;G?_.delayTimer=s(()=>{_.generation===X&&oe(_)},G):oe(_)},W=(_,R)=>{if(R?.error){O(_),_.seeded=!1,_.initial=!1,L(_,"template invalide ; aucune action exécutée.");return}let X=_.onChange?v(R?.result):g(R?.result),G=X!==null&&X!==!1,he=_.value,we=_.seeded,Ne=_.initial!==!1;_.initial=!1,(G||!_.onChange)&&(_.value=X),_.seeded=!0,z()&&(G&&(we?X!==he:Ne&&_.rule.fire_on_load===!0)&&I(_,{}),G||(O(_),_.rule.return_on_false&&u?.entry===_&&J()))},$=()=>{z()&&u?.expected&&y()!==u.expected&&(ue(),C=o.now(),ee())},ie=_=>{if(!(_.isTrusted===!1||!z())&&(C=o.now(),b)){b=!1;for(let R of h)R.idleFired=!1;ee()}},be=()=>{E=!0;for(let _ of d)_.seeded=!1,_.initial=!1,O(_)},re=()=>{E=!1;for(let _ of d)_.seeded=!1;u?.deadline&&(l(u.timer),u.timer=s(J,Math.max(0,u.deadline-o.now()))),C=o.now(),ee()},se=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],ae={add(_){l(S),c.add(_),pe&&_.host.addEventListener("hass-action",B),u?.deadline&&u.deadline<=o.now()&&(l(u.timer),u.timer=s(J,0)),u||ee()},remove(_,R){c.delete(_),pe&&_.host.removeEventListener("hass-action",B),N===_&&(N=void 0),c.size||(l(S),R?ae.dispose():S=s(()=>ae.dispose(),2e4))},dispose(){if(!M){M=!0,l(S),ue();for(let _ of d)O(_),l(_.idleTimer);for(let _ of p.values())_.active=!1,j(_.unsubscribe);for(let _ of[...m])_.cancel();if(h.length)for(let _ of se)r.removeEventListener(_,ie,A);pe&&(r.removeEventListener("location-changed",$),r.removeEventListener("popstate",$),r.removeEventListener("hashchange",$)),t.removeEventListener?.("disconnected",be),t.removeEventListener?.("ready",re);for(let _ of c)_.host.removeEventListener("hass-action",B);c.clear(),N=void 0,a()}}};for(let _ of n){let R=_.trigger==="idle"?x(_.seconds):0,X={rule:_,number:d.length+1,generation:0,seeded:!1,onChange:_.on_change===!0,delay:x(_.delay),returnAfter:x(_.return_after),idleAfter:R,actionTemplate:q(_.action),returnTemplate:q(_.return_action)};d.push(X),_.trigger==="idle"&&h.push(X)}let pe=d.some(_=>_.returnAfter||_.rule.return_on_false),Q=!1;if(ae.start=_=>{if(!(M||Q)){if(_.hass.user?.id!==e){ae.dispose();return}Q=!0;for(let R of d)if(R.rule.trigger!=="idle"){if(R.rule.trigger==="template"){if(typeof R.rule.template!="string"||!R.rule.template.trim())continue;R.subscription="template:"+R.rule.template,te(R.subscription,{type:"render_template",template:R.rule.template,variables:{user_id:e},report_errors:!0},X=>W(R,X));continue}_.hass.user?.is_admin&&(R.subscription="event:"+R.rule.event_type,te(R.subscription,{type:"subscribe_events",event_type:R.rule.event_type},X=>{z()&&w()?.hass.user?.is_admin&&k(X?.data,R.rule.event_data)&&I(R,X.data||{})}))}}},h.length)for(let _ of se)r.addEventListener(_,ie,A);return pe&&(r.addEventListener("location-changed",$),r.addEventListener("popstate",$),r.addEventListener("hashchange",$)),t.addEventListener?.("disconnected",be),t.addEventListener?.("ready",re),ae}var Ko=({root:t,lang:e,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=e.startsWith("fr"),o=r?"Code requis":"PIN required",s=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",o),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(w=>'<button type="button" data-digit="'+w+'">'+w+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let h=d.querySelector("form"),p=d.querySelector("input"),m=d.querySelector(".signature-pin-error"),x=d.querySelector("[data-reveal]"),y=d.querySelector("[data-clear]"),g=[...d.querySelectorAll("[data-digit]")],v=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=o,p.setAttribute("aria-label",s),p.placeholder=s,d.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),y.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),x.setAttribute("aria-label",c),v.setAttribute("aria-label",l),p.inputMode="none",p.readOnly=!0;let k=!1,A=!1,M=!1,S=()=>/^[0-9]+$/.test(p.value),C=()=>{p.disabled=x.disabled=k||A,g.forEach(w=>{w.disabled=k||A}),y.disabled=k||A||!p.value,v.disabled=k||A||!S()},E=()=>{p.type="password",x.setAttribute("aria-pressed","false"),x.setAttribute("aria-label",c)},u=()=>{M||(M=!0,p.value="",E(),d.open&&d.close(),d.remove(),a())},N=w=>{!k&&!A&&!M&&(p.value+=w,C(),p.focus())};g.forEach(w=>w.addEventListener("click",()=>N(w.dataset.digit))),y.addEventListener("click",()=>{p.value="",C(),p.focus()}),p.addEventListener("input",C),x.addEventListener("click",()=>{let w=p.type==="password";p.type=w?"text":"password",x.setAttribute("aria-pressed",String(w)),x.setAttribute("aria-label",w?r?"Masquer le code":"Hide PIN":c),p.focus()}),d.addEventListener("keydown",w=>{if(w.key==="Escape"){w.preventDefault(),w.stopPropagation(),u();return}k||A||w.ctrlKey||w.metaKey||w.altKey||(/^[0-9]$/.test(w.key)?(w.preventDefault(),N(w.key)):["Backspace","Delete"].includes(w.key)?(w.preventDefault(),p.value=w.key==="Delete"?"":p.value.slice(0,-1),C()):w.key==="Enter"&&w.target===p&&(w.preventDefault(),v.disabled||h.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",u);let b=w=>{let{left:z,right:L,top:j,bottom:O}=d.getBoundingClientRect();return w.target===d&&(w.clientX<z||w.clientX>L||w.clientY<j||w.clientY>O)},T=!1;d.addEventListener("pointerdown",w=>{T=b(w)}),d.addEventListener("pointercancel",()=>{T=!1}),d.addEventListener("click",w=>{let z=T&&b(w);T=!1,z&&(w.preventDefault(),w.stopPropagation(),u())}),d.addEventListener("cancel",w=>{w.preventDefault(),u()}),d.addEventListener("close",u),h.addEventListener("submit",async w=>{if(w.preventDefault(),M||k||A||!S()||!h.reportValidity())return;if(!n()){p.value="",m.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,A=!0,C();return}k=!0,m.hidden=!0;let z=p.value;p.value="",E(),C();try{let L=await i(z);if(M)return;L?(m.textContent=L,m.hidden=!1):u()}catch{if(M)return;m.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{k=!1,M||(C(),p.focus())}}),C(),t.append(d);try{d.showModal(),p.focus()}catch{u()}return{dialog:d,dismiss:u}},ta=`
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
`;var Ht=new WeakMap,Uo=["hass-action","hass-more-info"];function Jo(t,e,n){return!t||t.enabled===!1||Array.isArray(t.users)&&t.users.length&&e&&!t.users.includes(e)?!1:t.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(t.sub_buttons)||!t.sub_buttons.length||t.sub_buttons.some(i=>String(i)===String(n)))}function na(t,e){let n=0,i=!0;for(let a=e;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===t)return{index:n,available:i&&t.isConnected};return{index:0,available:!1}}var Rc=[...new Set([...ta.matchAll(/var\((--[\w-]+)/g)].map(t=>t[1]))];function Bc(t){let e=document.createElement("div");e.style.display="contents";let n=getComputedStyle(t);for(let r of Rc)e.style.setProperty(r,n.getPropertyValue(r));let i=e.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=ta,i.append(a),t.ownerDocument.body.append(e),{root:i,wrapper:e}}function qc(t,e,n,i){let{host:a,options:r,user:o}=t,{index:s,available:l}=na(a,e);if(!l)return;if(!Jo(r,o,s))return n();if(t.pending){if(!t.pending.current||t.pending.current())return;t.pending.dismiss()}let{root:c,wrapper:d}=Bc(a),h=t.hass.language||t.hass.locale?.language||"en",p=h.startsWith("fr"),m=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?Ct(String(r.code)):null),x={};return t.pending=x,new Promise((y,g)=>{let v=()=>{let M=na(a,e);return Ht.get(a)===t&&t.pending===x&&M.available&&M.index===s&&(!i||i())&&(!a.hass||a.hass.user?.id===o&&a.hass.connection===t.connection)};x.current=v;let A=Ko({root:c,lang:h,available:v,onDismiss:()=>{t.pending===x&&(t.pending=void 0),d.remove(),y()},onSubmit:M=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return p?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(Ct(M)!==m.toLowerCase())return p?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!v())return p?"Commande expirée.":"Action expired.";try{y(n())}catch(S){g(S)}}});x.dismiss=A.dismiss})}function ia(t){let e=Ht.get(t);if(e){Ht.delete(t),e.pending?.dismiss();for(let n of Uo)t.removeEventListener(n,e.intercept,!0)}}function Go(t,e,n){let i=e.pin,a=Ht.get(t);if(a&&a.config===e&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(ia(t),!i||i.enabled===!1)return;let r=new WeakSet,o={host:t,options:i,config:e,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(r.delete(s))return;let l=s.composedPath()[0],{index:c}=na(t,l);if(!Jo(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let d=structuredClone(s.detail);if(d&&typeof d=="object")for(let h of Object.getOwnPropertySymbols(s.detail))d[h]=s.detail[h];qc(o,l,()=>{let h=new CustomEvent(s.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});r.add(h),l.dispatchEvent(h)},d?.[ea])},Ht.set(t,o);for(let s of Uo)t.addEventListener(s,o.intercept,!0)}var $n=new WeakMap,Yo=new WeakMap,Xo=(t,e)=>!Array.isArray(t)||!t.length||t.includes(e);function aa(t){return Array.isArray(t)?t.map(aa):t&&typeof t=="object"?Object.fromEntries(Object.keys(t).sort().map(e=>[e,aa(t[e])])):t}function Dc(t,e,n){let i=new Map;for(let a of Array.isArray(t.rules)?t.rules:[]){if(!a||a.enabled===!1||!Xo(a.users,e)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:o,users:s,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(aa(c));i.has(d)||i.set(d,c)}return i}function ra(t,e){let n=$n.get(t);n&&($n.delete(t),n.session?.remove(n,e))}function Zo(t){ra(t,!1)}function Qo(t,e,n){let i=e?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,o=n?.connection;if(!t.isConnected||t.editMode||t.preview||!i||i.enabled===!1||!a||!o||!Xo(i.users,a)){ra(t,!0);return}let s=$n.get(t);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.options===i){s.config=e,s.hass=n;return}let l=Dc(i,a,r),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.signature===c){Object.assign(s,{config:e,options:i,hass:n});return}ra(t,!0);let d={host:t,hass:n,config:e,options:i,user:a,admin:r,connection:o,signature:c};if($n.set(t,d),!l.size)return;let h=Yo.get(o);h||Yo.set(o,h=new Map);let p=JSON.stringify([a,c]),m=h.get(p);if(!m){let x=t.ownerDocument?.defaultView||window;m=Ho(o,a,[...l.values()],x,()=>{h.get(p)===m&&h.delete(p)}),h.set(p,m)}d.session=m,m.add(d),m.start(d)}var Oc={compact:nn,square:Qa,thermostat:Ca,cover:Ma,humidifier:ja,printer:Oa,gauge:Ua,details:Ya,activities:xi,room:Er,panel:Mr,header:wo,navigation:_o,weather:So,wind_rose:Mo,flow:Ro,hue:Wo},Wc={compact:an,thermostat:za,cover:La,humidifier:Fa,printer:Wa,activities:cr,room:_n,panel:_n,header:Fn,navigation:Fn,weather:Ao,wind_rose:Eo,flow:Xi,hue:Vn},Vc=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t);function $c(t,e){let n=["header","navigation"].includes(e)?Ui(t):void 0,i=new Set([...fe(t),...Gt(t,n)]),a=new Set,r=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(r=!0),s.condition==="screen"&&typeof s.media_query=="string"&&a.add(s.media_query);for(let[l,c]of Object.entries(s))["pin","reactions"].includes(l)||(Vc(c)?i.add(c):typeof c=="object"&&o(c))}}return o(t),{ids:[...i],queries:a,location:r}}var oa=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(e,n=[],i=[]){return da(this.kind,e,n,i)}setConfig(e){let n=this.constructor.kind;Jt(e,n),e=Kt(e,n),this._stop(),this._config=e,this._fields=ur(e),this._watch=$c(e,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(e){this._editMode!==e&&(this._editMode=e,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(e){this._preview!==e&&(this._preview=e,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(e){this._hass=e,this._schedule()}getCardSize(){let e=this.constructor.kind;if(e==="compact"&&this._config?.compact_mode==="metrics")return 2;if(e==="humidifier")return this._config?.light_entity?4:2;if(e==="printer"){let n=this._config??{};return 2+(n.camera_entity?4:0)+(n.progress_entity||n.remaining_time_entity?2:0)+(n.nozzle_entity||n.bed_entity||n.chamber_entity||n.layer_entity||n.total_layers_entity?2:0)+Math.ceil((n.ams_tray_entities?.length??0)/2)+(n.pause_action||n.resume_action||n.stop_action||n.light_entity?1:0)+(n.sections?.length??0)}return e==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):e==="gauge"?4+(this._config?.sections?.length??0):e==="details"?1+(this._config?.sections?.length??0):e==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[e]??1}getGridOptions(){return ua(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Zo(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let e of this._listeners)e();this._listeners=[],Wc[this.constructor.kind]?.(this.shadowRoot),ia(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let e=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==e.connection;if(r){if(this._stop(),this._connection=e.connection,this._templates=pr(this._config,this._fields,e.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,!["activities","header","navigation"].includes(n)){let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(ca(this._config,e.connection,o))}if(n!=="activities")for(let o of this._watch.queries){let s=matchMedia(o),l=()=>{this._dirty=!0,this._schedule()};s.addEventListener("change",l),this._listeners.push(()=>s.removeEventListener("change",l))}}Go(this,this._config,e),Qo(this,this._config,e),!(!r&&!a&&i&&e.connection===i.connection&&e.language===i.language&&e.locale===i.locale&&e.themes===i.themes&&e.user===i.user&&e.entities===i.entities&&e.config===i.config&&e.localize===i.localize&&(!this._watch.location||e.states===i.states)&&this._watch.ids.every(o=>e.states[o]===i.states[o]))&&(this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&ni(this._config,this._renderConfig)),this._last=e,Oc[n](this.shadowRoot,this._renderConfig,e,this._config))}},es=window.customCards??=[],ts=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[t,[e,n,i,a]]of Object.entries(Lt)){let r=Jn(t);customElements.get(r)||customElements.define(r,class extends oa{static kind=t}),es.some(o=>o.type===r)||es.push({type:r,get name(){return"Signature "+(ts()?e:n)},get description(){return ts()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
