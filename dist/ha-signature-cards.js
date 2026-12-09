/*! Signature Cards v6.16.1 | GPL-3.0-only */
function Bo(t,e){return(Array.isArray(e)?e:[e]).flatMap(i=>{let a=typeof i=="string"&&t.states?.[i];return a?[i,a.state]:[i]})}function Vn(t,e){let n=t.states?.[e]?.state??e;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var Do=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function re(t){return typeof t?.condition=="string"&&(!Do.has(t.condition)||t.condition==="numeric_state"&&typeof t.value_template=="string")}function oe(t,e){if(t.condition==="time"&&Array.isArray(t.weekdays)){let{weekdays:d,...h}=t;return d.length&&(h.weekday=d),h}if(t.condition!=="numeric_state"||typeof t.value_template!="string")return t;let{entity:n,entity_id:i,value_template:a,...r}=t,o=i??n??e,l="{% set value = "+(t.attribute?"state.attributes.get("+JSON.stringify(t.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=d=>({...r,entity_id:d,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function qo(t){return t.includes(!1)?!1:t.includes(void 0)?void 0:!0}function Oo(t){return t.includes(!0)?!0:t.includes(void 0)?void 0:!1}function $n(t,e,n,i){if(!e||typeof e!="object")return;if(e.enabled===!1)return!0;let a=e.condition??"state";if(re(e))return i?i(e):Wo(t.connection,e,n);if(["and","or","not"].includes(a)){if(!Array.isArray(e.conditions))return;let o=e.conditions.filter(l=>l?.enabled!==!1).map(l=>$n(t,l,n,i));if(a==="and")return qo(o);let s=Oo(o);return a==="not"&&s!==void 0?!s:s}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(e.users)&&e.users.includes(t.user?.id);if(a==="screen")return typeof e.media_query=="string"&&!!globalThis.matchMedia?.(e.media_query).matches;if(a==="location"){let o=t.user?.id,s=o&&Object.values(t.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(e.locations)&&e.locations.includes(s.state)}let r=e.entity??e.entity_id??n;if(a==="state"){if(typeof r!="string")return;let o=t.states?.[r],s=o&&e.attribute?o.attributes?.[e.attribute]:o?.state??"unavailable";if(e.state==null&&e.state_not==null)return;let l=Bo(t,e.state??e.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return e.state!=null?l:!l}if(a==="numeric_state"){if(e.above==null&&e.below==null)return;let o=e.below==null?1/0:Vn(t,e.below),s=e.above==null?-1/0:Vn(t,e.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=t.states?.[l],d=Vn(t,e.attribute?c?.attributes?.[e.attribute]:c?.state);return Number.isFinite(d)&&d>s&&d<o})}}function Pt(t,e,n,i){return e==null?!0:Array.isArray(e)?e.every(a=>$n(t,a,n,i)===!0):typeof e=="object"&&$n(t,e,n,i)===!0}var Hn=new WeakMap;function Wo(t,e,n){return Hn.get(t)?.get(JSON.stringify(oe(e,n)))?.result}function na(t,e,n){if(!e?.subscribeMessage)return()=>{};let i=Hn.get(e);i||Hn.set(e,i=new Map);let a=new Set;function r(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(p=>r(p,l));return}if(!re(s)){r(s.conditions,l);return}let c=oe(s,l),d=JSON.stringify(c);if(a.has(d))return;a.add(d);let h=i.get(d);h||(h={listeners:new Set},i.set(d,h),h.subscription=Promise.resolve().then(()=>e.subscribeMessage(p=>{if(!(typeof p.result!="boolean"||h.result===p.result)){h.result=p.result;for(let m of h.listeners)m()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),h.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(d=>o(d,l));return}let c=s.entity||l;r(s.visibility,c)}for(let s of["sub_buttons","information"])o(t[s],t.entity);return()=>{for(let s of a){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function x(t,e,n){let i=document.createElement(t);return e&&(i.className=e),t==="button"&&(i.type="button"),n?.append(i),i}function j(t,e){let n=String(e??"");t.textContent!==n&&(t.textContent=n)}function Qt(t,e){let n=t.root.host;(e?!t.ownsHidden:n.hidden)||(t.ownsHidden=!e,n.hidden=!e,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:e},bubbles:!0,composed:!0})))}var Ee={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},Kn=t=>"signature-"+t.replaceAll("_","-"),Vo=new Map(Object.keys(Ee).map(t=>["custom:"+Kn(t),t])),At=t=>Vo.get(t?.type),Ce={thermostat:"climate",cover:"cover",humidifier:"humidifier"},Dt=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t);function ia(t,e,n=[],i=[]){let a=e?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(Dt),o=c=>r.find(d=>d.startsWith(c+".")),s=c=>r.find(d=>a[d]?.attributes?.device_class===c),l=(c,d="entity")=>c?{[d]:c}:{};if(Ce[t])return l(o(Ce[t]));switch(t){case"compact":return l(n.find(Dt)??o("sensor")??r[0]);case"gauge":return l(r.find(c=>{let d=a[c]?.state;return typeof d=="string"&&d.trim()&&Number.isFinite(Number(d))})??o("sensor")??r[0]);case"details":{let c=o("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(o("sensor")??r[0]);case"room":return{...l(s("temperature"),"temperature_entity"),...l(s("humidity"),"humidity_entity")};case"activities":{let c=o("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:e?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(o("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(o("light"))}}function Un(t){return t?.entity?Dt(t.entity):!!(t?.name&&t.tap_action)}function $e(t,e=At(t)){let n=At(t);if(!n||n!==e)throw Error("Signature Cards: invalid card type.");if(t.entity&&!Dt(t.entity))throw Error("Signature Cards: invalid entity.");let i=Ce[n];if(i&&t.entity&&!t.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="humidifier"&&t.light_entity&&(!Dt(t.light_entity)||!t.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(["thermostat","cover"].includes(n)&&t.automation_entity&&!Dt(t.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(n==="thermostat"){if(t.mode_entity&&!Dt(t.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(t.climate_controls!=null&&typeof t.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(t.mode_buttons!=null&&(!Array.isArray(t.mode_buttons)||t.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:o,badge:s}=t;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(o!=null&&(!Array.isArray(o)||o.length>3||o.some(l=>!Dt(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(s?.entity&&!Dt(s.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details"].includes(n)&&t.sections!=null&&(!Array.isArray(t.sections)||t.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!Un(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(t.range){let{entity:a,min:r,max:o,step:s=1,end_value:l}=t.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,o,s].every(Number.isFinite)||s<=0||r>=o||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((o-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="activities"&&(!Array.isArray(t.items)||t.items.some(a=>!Dt(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&t.items&&!Array.isArray(t.items))throw Error("Signature Cards: navigation items must be a list.")}function aa(t,e={}){return t==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(t)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details"].includes(t)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:t==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:t==="compact"&&!(e.compact_mode==="metrics"||e.commands_only||e.range||e.multiline||e.control_layout==="stacked"||e.sub_button_layout==="below"||Array.isArray(e.sub_buttons)&&e.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||t==="activities"||t==="weather"&&(e.presentation??"strip")==="strip"?1:"auto",min_columns:t==="activities"?4:3,min_rows:1}}var ra={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function H(t,e="var(--blue-color, #2196f3)"){if(typeof t!="string"||!t.trim())return e;let n=t.trim(),i=n.toLowerCase();return Object.hasOwn(ra,i)?`var(--${i}-color, ${ra[i]})`:globalThis.CSS?.supports("color",n)?n:e}function O(t){if(typeof t!="number"&&(typeof t!="string"||!t.trim()))return null;let e=Number(t);return Number.isFinite(e)?e:null}function $o(t){if(typeof t!="string")return null;let e=t.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(e)return e.length===3&&(e=Array.from(e,a=>a+a).join("")),e.match(/../g).map(a=>Number.parseInt(a,16));let n=t.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}function Ho(t,e){if(t?.enabled===!1||!Array.isArray(t?.values))return null;let n=[];for(let o of t.values){let s=O(o?.value),l=$o(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=O(e);if(i===null)return"var(--secondary-text-color, #888)";let a=o=>`rgb(${o.join(", ")})`,r=n[0];for(let o of n.slice(1)){if(i<=o.at){if(t.transition==="hard"||i<=r.at)return a(r.rgb);let s=(i-r.at)/(o.at-r.at);return a(r.rgb.map((l,c)=>Math.round(l+s*(o.rgb[c]-l))))}r=o}return a(r.rgb)}function jt(t,e,n,i){let a=n.states?.[i],r=e.color_thresholds,s=n.states?.[r?.entity||i]?.state,l=Ho(r,s),c=H(e.color),d=l||H(e.background||e.color);t.style.color=l||H(e.icon_color,c),t.style.backgroundColor=l&&r.background===!1||e.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let h=!a||["unknown","unavailable"].includes(a.state),p=O(e.icon_opacity);i&&h&&(p=O(e.icon_opacity_unavailable)??p),t.style.opacity=p===null?"":String(Math.max(0,Math.min(1,p)))}function He(t){let e=t?.attributes?.supported_color_modes;return Array.isArray(e)&&e.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function se(t,e=!0){let n=t?.attributes?.rgb_color;return t?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!e||He(t))?n:void 0}function oa(t){let e=i=>i.reduce((a,r,o)=>{let s=r/255,l=s<=.04045?s/12.92:((s+.055)/1.055)**2.4;return a+l*[.2126,.7152,.0722][o]},0),n=e(t);return[255,28].some(i=>{let a=e(t.map(r=>r*.16+i*.84));return(Math.max(n,a)+.05)/(Math.min(n,a)+.05)<3.05})}var Ko=/^[a-z0-9_]+\.[a-z0-9_]+$/,Uo=/^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Jo={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},Go={active:"mdi:exclamation",pending:"mdi:clock-outline"},Yo={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},Yn="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",Xn=new WeakMap,sa=new WeakMap,Jn=new WeakMap;function Qn(t){return typeof t=="string"&&Ko.test(t)}function mt(t){if(!t||typeof t!="object")return[];let e=Xn.get(t);if(e)return e;let n=new Set;function i(r){Qn(r)&&n.add(r)}function a(r,o){if(typeof r=="string"){if(Uo.test(o)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let s of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(r))for(let s of r)a(s,o);else if(r&&typeof r=="object")for(let[s,l]of Object.entries(r))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(s)||a(l,s)}return i(t.entity),a(t,""),e=Object.freeze([...n]),Xn.set(t,e),e}function Zn(t,e){let n=t?.sensors?.[e];return Qn(n)?n:Jo[e]}function ze(t,e){if(e===void 0)return t;if(!e||typeof e!="object")return e;let n={...t,...e};for(let i of["sensors","colors","icons","entities"])t?.[i]&&e[i]&&(n[i]={...t[i],...e[i]});return n}function Ke(t,e){let n=t?.alert_manager,i=At(t),a=e??(i==="activities"&&Array.isArray(t.items)?t.items:void 0),r=a?a.map(s=>ze(n,s?.alert_manager)):[];(!a||i==="header")&&r.push(n);let o=new Set;for(let s of r)s!==!1&&(o.add(Zn(s,"active")),o.add(Zn(s,"pending")));return[...o]}var la={records:new Map,truncated:!1};function Xo(t,e,n){let i=e.states?.[n],a=t.get(n);if(!i)return t.delete(n),la;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return t.delete(n),la;let o=i.attributes?.alerts_revision;if(o!=null&&a?.revision===o&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let h of l){if(typeof h?.id!="string"||!Qn(h.entity_id))continue;let[p,m]=h.id.split(":");if(!p||!m)continue;let y=p==="rule"?null:p,g={id:h.id,pack:y,rule:y?null:m},f=s.get(h.entity_id);f?f.push(g):s.set(h.entity_id,[g])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:s,truncated:c};return t.set(n,{source:i,revision:o,count:r,index:d}),d}function Gn(t,e){return t!=null&&Object.hasOwn(t,e)?t[e]:void 0}function Zo(t,e,n,i){let a=Gn(n?.entities,e);if(a?.exclude===!0)return null;let r=null;for(let l of t){if(Array.isArray(a?.exclude)&&a.exclude.includes(l.pack??l.rule))continue;let c,d;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(a?.packs||{},l.pack))continue;c=Gn(n?.packs,l.pack),d=Gn(a?.packs,l.pack)}let h=[d,a,c,n];i==="pending"&&h.find(p=>p?.ignore_pending!=null)?.ignore_pending===!0||(!r||l.id<r.record.id)&&(r={record:l,policies:h})}if(!r)return null;let o=Yo[i],s=Go[i];for(let l of r.policies.reverse()){o=H(l?.colors?.[i],o);let c=l?.icons?.[i];typeof c=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(c)&&(s=c)}return{id:r.record.id,entity:e,state:i,icon:s,color:o}}function Ue(t,e,n=mt(e)){let i=e?.alert_manager;if(i===!1||!n.length||!t)return null;let a=t.connection||t,r=sa.get(a);r||sa.set(a,r=new Map);let o=!1;for(let s of["active","pending"]){let l=Xo(r,t,Zn(i,s));o||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let h=Zo(d,c,i,s);if(h)return{...h,truncated:o}}}return null}function ut(t,e,n){if(e?.alert_manager?.show_badge===!1)return null;let i=Ue(t,e,n);if(!i)return null;let a=(t.locale?.language||t.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",r),o.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${Yn})`,o.style.boxShadow=`0 0 0 2px ${Yn}`,o.style.color=e?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function _t(t,e,n,i){let a=n?.alert_manager?.color_card===!0?Ue(e,n,i):null,r=Jn.get(t);if(!a){r&&t.style.backgroundColor===r.applied&&(t.style.backgroundColor=r.original),Jn.delete(t);return}let o=r&&t.style.backgroundColor===r.applied?r.original:t.style.backgroundColor;t.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${Yn})`,Jn.set(t,{original:o,applied:t.style.backgroundColor})}function ti(t,e){!t||!e||typeof t!="object"||typeof e!="object"||(Xn.set(e,Object.freeze([...new Set([...mt(t),...mt(e)])])),Array.isArray(t.items)&&t.items.forEach((n,i)=>ti(n,e.items?.[i])))}function Nt(t,e,n){let i=t?.states?.[e];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":t.formatEntityAttributeValue?.(i,n)??String(a)}return typeof t.formatEntityState=="function"?t.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function U(t){let e=document.createElement("ha-icon");return e.icon=t,e.setAttribute("aria-hidden","true"),e}function Je(t){if(typeof t!="string"||!t.trim()||/[\u0000-\u001f]/.test(t))return null;try{let e=new URL(t,document.baseURI);return/^(https?:)$/.test(e.protocol)?e.href:null}catch{return null}}function ca(t,e,n){let i=t?.states?.[e];if(n.icon||i?.attributes.icon||!i)return U(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=t,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}function Bt(t,e,n={}){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=t?.themes?.darkMode,o=r==null?null:r?a.image_dark:a.image_light,s=t?.states?.[e]?.attributes.entity_picture,l=a.media_artwork===!0&&Je(s),c=l||Je(o)||Je(a.image)||!i&&!n.icon&&Je(s);if(!c)return ca(t,e,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),h=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),p=r?a.index_dark??a.index:a.index,m=Number(p??0),y=!l&&(d>1||h>1);if(y&&(!Number.isInteger(m)||m<0||m>=h*d||p==="")){let v=document.createElement("span");return v.dataset.artwork="empty",v.setAttribute("aria-hidden","true"),v}let g=document.createElement("img");g.alt="",g.draggable=!1,g.decoding="async";let f=document.createElement("span");if(f.dataset.artwork=y?"atlas":"image",f.setAttribute("aria-hidden","true"),f.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",g.addEventListener("error",()=>f.replaceChildren(ca(t,e,n)),{once:!0}),y){let v=(_,A)=>A===1?0:Math.max(-50,Math.min(50,Number(_)||0));g.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(g.style,{width:d*100+"%",height:h*100+"%",left:-(m%d*100+v(a.offset_x,d))+"%",top:-(Math.floor(m/d)*100+v(r?a.offset_y_dark??a.offset_y:a.offset_y,h))+"%"})}else g.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return g.src=c,f.append(g),f}function ft(t,e,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===e?a:e).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var ei=new WeakMap;function Q(t,e,n,i,a={}){let r=ei.get(t);if(r){Object.assign(r,{hass:e,host:n,entityId:i,config:a});return}let o={hass:e,host:n,entityId:i,config:a};ei.set(t,o);let s,l,c,d=!1,h=!1,p=f=>{let v=o.config[f+"_action"];return v&&v!=="none"&&v.action!=="none"},m=f=>{t.isConnected&&ft(o.hass,o.host,o.entityId,o.config[f+"_action"],t)},y=f=>{for(let v of f.composedPath()){if(v===t)break;if(v?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||ei.has(v))return!0}return!1},g=()=>{clearTimeout(s),c=null};t.addEventListener("pointerdown",f=>{y(f)||f.button!==0||f.isPrimary===!1||(g(),h=d=!1,c=[f.clientX,f.clientY],p("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,d=!0,m("hold")},500)))}),t.addEventListener("pointermove",f=>{c&&Math.hypot(f.clientX-c[0],f.clientY-c[1])>8&&(h=!0,g())});for(let f of["pointercancel","pointerleave"])t.addEventListener(f,()=>{c&&(h=!0),g()});t.addEventListener("pointerup",g),t.addEventListener("contextmenu",f=>{!y(f)&&p("hold")&&f.preventDefault()}),t.addEventListener("click",f=>{if(!y(f)){if(f.stopPropagation(),d||h){d=h=!1;return}if(!p("double_tap")||f.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),t.tagName!=="BUTTON"&&t.tagName!=="A"&&(t.hasAttribute("role")||t.setAttribute("role","button"),t.hasAttribute("tabindex")||(t.tabIndex=0),t.addEventListener("keydown",f=>{!y(f)&&!f.repeat&&(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),f.stopPropagation(),m("tap"))}))}var le=`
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
`,Qo=t=>t;function ts(t,e=x("button","select-face")){let n=!e.firstChild,i=n?x("span","selector-icon",e):null,a=n?x("span","caption",e):null,r=U("mdi:chevron-down");r.className="chevron",e.append(r),e.slot="trigger";let o=x("div","sub selector"),s=x("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(e);let l=x("select","selector-fallback",o),c=[],d,h,p,m=[],y;function g(v,_){l.disabled||v===p||!c.includes(v)||t(v,_)}s.addEventListener("wa-select",v=>g(v.detail?.item?.value,e)),l.addEventListener("change",()=>{let v=l.value;l.value=p,g(v,l)});function f({values:v,value:_,label:A,caption:M,glyph:S,disabled:C=!1,optionLabel:z=Qo}){c=v;let u=JSON.stringify(c);if(u!==d||z!==h){for(let N of m)N.remove();m=c.map(N=>{let b=x("ha-dropdown-item");return b.setAttribute("value",N),j(b,z(N)),b}),s.append(...m),l.replaceChildren(...c.map(N=>new Option(z(N),N))),d=u,h=z}p=_,l.value=p;for(let N of m)N.toggleAttribute("selected",N.getAttribute("value")===p);l.disabled=e.disabled=C||!c.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",A),e.setAttribute("aria-label",A),e.title=A,e.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(j(a,M),S!==y&&(i.replaceChildren(...S?[U(S)]:[]),y=S),i.hidden=!S)}return{el:o,face:e,chevron:r,select:l,update:f}}function Kt(t,e,n){let i,a=ts((r,o)=>{let{hass:s,id:l,domain:c,media:d}=i;ft(s,t,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:r}:{option:r}},o)},e);return{...a,update(r,o,s,l=!1,c={}){let d=o?.split(".")[0],h=d==="media_player",p=r.states?.[o],m=p?.attributes?.[h?"source_list":"options"],y=Array.isArray(m)?m:[],g=(h?p?.attributes?.source:p?.state)??"",f=s||p?.attributes?.friendly_name||o||"—",v=n?y.includes(g)?n(g):"—":h?g:p&&Nt(r,o);i={hass:r,id:o,domain:d,media:h},a.update({values:y,value:g,label:f,optionLabel:n,caption:c.show_state===!1?c.name:v||c.name||f,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(p?.state)})}}}var es=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function Tt(t,e,n,i,a=!1){let r=t.states?.[e],o=n?r?.attributes?.[n]:r?.state,s=O(o),l=s!==null,c=l&&!n?String(r?.attributes?.unit_of_measurement??""):"";if(l&&Number.isInteger(i)&&i>=0&&i<=6){let m=new Intl.NumberFormat(t.locale?.language||t.language,{maximumFractionDigits:i,minimumFractionDigits:a?i:0}).format(s);return{value:m,unit:c,text:c?`${m} ${c}`:m,numeric:l}}let d=String(Nt(t,e,n)??"—"),h=c&&d.endsWith(c)?d.slice(0,-c.length).trimEnd():d,p=c&&!d.endsWith(c)?`${d} ${c}`:d;return{value:h,unit:c,text:p,numeric:l}}function Ut(t,e,n){let i=Tt(t,e,n.attribute,n.precision,n.fixed_precision);return n.numeric_only&&!i.numeric?"—":i.text}function qt(t,e,n){if(e==null)return{text:"",entity:void 0};if(typeof e!="object"){let r=String(e);return es.test(r)?{text:Tt(t,r).text,entity:r}:{text:r}}let i=e.entity||n;return{text:e.text==null?Tt(t,i).text:String(e.text),entity:i}}var ns=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),is={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Ge(t){let e=t.entity?.split(".")[0],n=is[e]||(ns.has(e)?"toggle":"none");return t.controls===!1?"none":e==="humidifier"&&t.controls==="humidity"?"humidity":t.controls?t.controls===n?n:"none":n}function ii(t,e="°C"){if(!Ye(t))return null;let n=t.attributes;return ri(t,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(e==="°F"?1:.5))}function as(t,e=!1,n="°C"){let i=t?.attributes||{},a=e?ii(t,n):ri(t,t?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function ai(t){let e=t?.attributes||{};return ri(t,e.humidity,e.min_humidity??0,e.max_humidity??100,e.target_humidity_step??1)}function ri(t,e,n,i,a){let[r,o,s,l]=[e,n,i,a].map(O);if([r,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(t?.state))return null;let c=d=>Math.min(s,Math.max(o,Number((r+d*l).toFixed(10))));return{value:r,min:o,max:s,step:l,down:c(-1),up:c(1)}}function Ye(t){let e=t?.attributes?.supported_features;return e==null?t?.attributes?.temperature!=null:e&1?!(t?.state==="heat_cool"&&e&2):!1}function Me(t,e,n){return(t.locale?.language||t.language||"").startsWith("fr")?e:n}function ce(t,e){t.setAttribute("aria-label",e),t.title=e}function ni(t,e="control"){let n=document.createElement("button");return n.type="button",n.className=e,t.append(n),n}function Ot(t,e){return!!((t?.attributes?.supported_features||0)&e)}function Xe(t,e,n){let i=e.entity,a=i?.split(".")[0],r=Ge(e),o=[],s,l,c,d,h,p=()=>ft(s,n,i,{action:"more-info"}),m=(f,v={})=>ft(s,n,i,{action:"perform-action",perform_action:`${a}.${f}`,target:{entity_id:i},data:v}),y=f=>{s=f,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let v of o)v();t.hidden=![...t.children].some(v=>!v.hidden)};function g(f,v,_,A,M,S){let C=ni(t);return C.append(U(f)),C.addEventListener("click",A),o.push(()=>{ce(C,Me(s,v,_)),C.hidden=S?!S():!1,C.disabled=c||(M?!M():!1)}),C}if(r==="toggle"){let f=ni(t,"switch");f.setAttribute("role","switch"),f.addEventListener("click",()=>ft(s,n,i,{action:"toggle"})),o.push(()=>{ce(f,l?.attributes?.friendly_name||e.name||i),f.setAttribute("aria-checked",String(l?.state==="on")),f.disabled=c})}else if(["number","climate","humidity"].includes(r)){let M=function(z){if(d||!h||h[z]===h.value)return;d={before:h.value,timer:setTimeout(()=>{d=void 0,y(s)},5e3)};let u=h[z];y(s),m(`set_${_}`,{[_]:u})},f=r==="climate",v=r==="humidity",_=f?"temperature":v?"humidity":"value",A=()=>v?"%":f?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{h=v?ai(l):as(l,f,A()),d&&d.before!==h?.value&&(clearTimeout(d.timer),d=void 0)});let S=()=>v?l?.attributes?.humidity!=null:!f||Ye(l);g("mdi:minus","Diminuer","Decrease",()=>M("down"),()=>h&&h.down!==h.value&&!d,S);let C=ni(t);C.addEventListener("click",p),o.push(()=>{C.hidden=!S();let z=h?.value;C.textContent=z==null?"—":`${new Intl.NumberFormat(s.locale?.language||s.language,{maximumFractionDigits:10}).format(z)}${A()?` ${A()}`:""}`,ce(C,`${Me(s,"Détails","Details")} · ${C.textContent}`)}),g("mdi:plus","Augmenter","Increase",()=>M("up"),()=>h&&h.up!==h.value&&!d,S)}else if(r==="cover"){let v=function(_){if(l?.attributes?.assumed_state)return!0;let A=O(l?.attributes?.current_position);return _?l?.state!=="opening"&&(A===null?l?.state!=="open":A<100):l?.state!=="closing"&&(A===null?l?.state!=="closed":A>0)},f=_=>Ot(l,_);g("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>v(!0),()=>f(1)),g("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>f(8)),g("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>v(!1),()=>f(2))}else if(r==="media"){let f=()=>l?.state==="playing",v=()=>["off","standby"].includes(l?.state),_=e.hide||{},A=()=>v()?"turn_on":"turn_off";g("mdi:power","Marche / arrêt","Power",()=>m(A()),null,()=>!_.power_button&&Ot(l,v()?128:256)),g("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!v(),()=>!_.previous_button&&Ot(l,16)),g("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!v(),()=>!_.next_button&&Ot(l,32));let M=()=>f()?Ot(l,1)?"media_pause":"media_stop":"media_play",S=g("mdi:play","Lecture","Play",()=>m(M()),()=>!v(),()=>!_.play_pause_button&&Ot(l,f()?4097:16384));o.push(()=>{let N=M(),b={media_pause:"pause",media_stop:"stop",media_play:"play"}[N];S.firstChild.icon=`mdi:${b}`;let L=N==="media_stop"?Me(s,"Arrêter","Stop"):f()?"Pause":Me(s,"Lecture","Play");ce(S,L)});let C=g("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!v(),()=>!_.volume_button&&Ot(l,8));o.push(()=>{let N=l?.attributes?.is_volume_muted===!0;C.firstChild.icon=N?"mdi:volume-off":"mdi:volume-high",C.setAttribute("aria-pressed",String(N)),N&&ce(C,Me(s,"Rétablir le son","Unmute"))});let z=()=>!_.volume_button&&Ot(l,1024)&&!Ot(l,4);g("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!v(),z),g("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!v(),z);let u=document.createElement("input");u.type="range",u.min="0",u.max="100",u.step="1",t.append(u),u.addEventListener("change",()=>{m("volume_set",{volume_level:Number(u.value)/100})===!1&&(u.value=String(Math.round((O(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let N=O(l?.attributes?.volume_level);u.hidden=_.volume_button===!0||!Ot(l,4),u.disabled=c||v()||N===null,u.matches(":active")||(u.value=String(Math.round((N??0)*100))),ce(u,"Volume"),u.setAttribute("aria-valuetext",`${u.value} %`)})}else if(r==="select"){let f=Kt(n);t.append(f.el),o.push(()=>f.update(s,i,e.name,c,{...e,show_state:!0}))}return{update:y,dispose(){clearTimeout(d?.timer)}}}function da(t,e,n){let{entity:i,min:a,max:r,step:o=1,end_value:s,unit:l=""}=e,c=x("div","range",t),d=H(e.color,"");d&&c.style.setProperty("--range-accent",d);let h=x("output","range-value",c),p=x("input","range-input",c),m=x("span","range-error",c);m.hidden=!0,m.setAttribute("role","alert"),p.type="range",p.min=a,p.max=s==null?r:r+o,p.step=o;let y,g,f=!1,v;function _(S){let C=S==null?"—":S===s?s:[S,l].filter(z=>z!=="").join(" ");c.style.setProperty("--range-fill",(Number(p.value)-a)/(Number(p.max)-a)*100+"%"),j(h,C),p.setAttribute("aria-valuetext",C)}let A=()=>s!=null&&Number(p.value)>r?s:p.value;function M(S){y=S;let C=y.states?.[i],z=C?.state;if(g!==void 0&&z===g&&(clearTimeout(v),g=void 0),p.disabled=!C||["unknown","unavailable"].includes(z)||g!==void 0,p.setAttribute("aria-label",e.label||C?.attributes?.friendly_name||i),g!==void 0||f)return;let u=z!=null&&z!==""&&Number.isFinite(Number(z));p.value=s!=null&&z===s?p.max:u?Math.min(Number(z),r):a,_(s!=null&&z===s||u?z:null)}p.addEventListener("input",()=>{f=!0,m.hidden=!0,_(A())});for(let S of["blur","pointercancel"])p.addEventListener(S,()=>{f=!1,M(y)});return p.addEventListener("change",()=>{f=!1;let S=A();if(S===y.states[i]?.state){M(y);return}let C=i.split(".")[0];if(ft(y,n,i,{action:"perform-action",perform_action:C+".set_value",target:{entity_id:i},data:{value:C==="input_text"?S:Number(S)}},p)===!1){M(y);return}g=S,p.disabled=!0,v=setTimeout(()=>{g=void 0,j(m,(y.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),m.hidden=!1,M(y)},8e3)}),{update:M,dispose(){clearTimeout(v)}}}var Ze=`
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
${le}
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
`;var tn=new WeakMap,Qe={action:"more-info"},ua={action:"none"},rs=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function os(t,e,n){if(typeof t.icon_color=="string"&&t.icon_color.trim()||n==="media")return t;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[e?.attributes?.hvac_action];return{...t,icon_color:r||(e?.state==="off"?"var(--secondary-text-color)":t.color)}}let i=e?.state??"";return!(/\d/.test(i)||String(e?.attributes?.unit_of_measurement??"").includes("°"))&&rs.has(i)?t:{...t,icon_color:"var(--primary-text-color, #202124)"}}function ss(t,e){let{fill:n,entity:i}=e;if(!n||n.enabled===!1||!["none","toggle"].includes(Ge(e)))return null;let a=t.states?.[i],r=O(a?.state),o=n.reference_entity&&t.states?.[n.reference_entity],s=O(n.reference_entity?o?.state:n.max);return n.reference_entity&&(a?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||r===null||s===null||s<=0?null:Math.min(100,Math.max(0,r/s*100))}function ls(t,e,n){if(!n||!e.includes("**")){j(t,e);return}if(t.dataset.boldText===e&&t.querySelector("strong"))return;t.dataset.boldText=e;let i=e.split(/(\*\*[^*]+\*\*)/g);t.replaceChildren(...i.map(a=>{if(!a.startsWith("**")||!a.endsWith("**"))return document.createTextNode(a);let r=x("strong");return r.textContent=a.slice(2,-2),r}))}function cs(t,e,n,i,a,r){let o=n.entity||a.entity;if(n.type==="select"){let _=Kt(i);return t.append(_.el),_.el.dataset.pinIndex=String(r+1),_.el.dataset.classes=n.css_class||"",Number.isFinite(n.width)&&(_.el.style.maxWidth=n.width+"px"),_.el.classList.toggle("flat",n.show_background===!1),n.subtitle&&j(x("span","sub-detail",_.face),n.subtitle),A=>{_.el.hidden=!Pt(A,n.visibility,o),_.update(A,o,n.name,!1,n)}}let s=n.type==="mode_badge"&&a.show_icon!==!1,l=n.type==="switch",c=a.compact_mode==="metrics"&&!s&&!l&&!!n.entity&&n.show_state!==!1,d=x("button",s?"mode-badge":l?"switch":"sub",s?e:t);d.dataset.classes=n.css_class||"",d.dataset.pinIndex=String(r+1),Number.isFinite(n.width)&&(d.style.width=n.width+"px");let h=!l&&!s&&n.show_icon!==!1&&(n.icon||n.image||n.illustration||n.show_icon===!0||!n.show_state&&!n.name)?x("span","sub-icon",d):null,p=l?null:x("span",c?"measurement-label":"caption",d),m=c?x("span","measurement-reading",d):null,y=m&&x("span",null,m),g=m&&x("span","measurement-unit",m);d.classList.toggle("measurement",c);let f=!l&&!s&&n.subtitle?x("span","sub-detail",d):null;f&&j(f,n.subtitle);let v;return d.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&d.setAttribute("role","switch"),_=>{if(d.hidden=!Pt(_,n.visibility,o),d.hidden)return;let A=_.states?.[o],M=n.name??(n.show_name||s||c?A?.attributes?.friendly_name:"");s&&!n.name&&(M=A?.state==="on"?"Auto":A?.state==="off"?(_.language||"").startsWith("fr")?"Manuel":"Manual":"—");let S=n.show_state??(!h&&!M&&!l),C=n.show_name===!1?"":M,z;if(c){let w=Tt(_,o,n.attribute,n.precision,n.fixed_precision),E=n.numeric_only&&!w.numeric;z=E?"—":w.text,j(p,C),p.hidden=!C,j(y,E?"—":w.value),j(g,w.unit),g.hidden=!w.unit||E}else z=S?Ut(_,o,n):"";let u=[C,z].filter(Boolean).join(" "),N=String(u||M||A?.attributes?.friendly_name||o||"—"),b=O(n.opacity);if(d.style.opacity=b===null?"":String(Math.max(0,Math.min(1,b))),l&&n.color&&d.style.setProperty("--switch-accent",H(n.color,"var(--accent)")),!l&&!s&&n.color&&(d.style.color=H(n.color,"")),!s&&!l&&n.show_background!==!1&&n.background&&(d.style.backgroundColor=H(n.background,"")),d.style.setProperty("--sub-border",H(n.border_color,"transparent")),d.setAttribute("aria-label",[N,n.subtitle].filter(Boolean).join(" · ")),d.title=N,p&&!c&&j(p,s?N.charAt(0):u),l&&d.setAttribute("aria-checked",String(A?.state==="on"||A?.state==="locked")),h){let w=[n.image,n.illustration,_.themes?.darkMode,n.icon||A?.attributes?.icon,A?.attributes?.entity_picture,!!A];(!v||w.some((E,T)=>E!==v[T]))&&(h.replaceChildren(Bt(_,o,n)),v=w),h.firstChild?.localName==="ha-state-icon"&&(h.firstChild.hass=_,h.firstChild.stateObj=A),(n.color||n.icon_color||n.color_thresholds)&&(jt(h,{...n,show_background:!1},_,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(d.style.backgroundColor=`color-mix(in srgb, ${h.style.color} 16%, var(--surface))`))}s&&n.background&&(d.style.backgroundColor=H(n.background,"")),s&&n.color&&(d.style.color=H(n.color,""));let L=l||s?{action:"toggle"}:o?Qe:ua;Q(d,_,i,o,{...n,tap_action:n.tap_action??L})}}function ds(t,e){let n=x("style");n.textContent=Ze;let i=x("ha-card"),a=e.compact_mode==="metrics";i.classList.toggle("compact-metrics",a),i.classList.toggle("commands-only",e.commands_only===!0),i.classList.toggle("presence-indicators",e.presence_indicators===!0),i.classList.toggle("controls-stacked",e.control_layout==="stacked"),i.classList.toggle("subs-below",e.sub_button_layout==="below"),i.classList.toggle("subs-responsive",e.sub_button_layout==="responsive"),Number.isInteger(e.sub_button_columns)&&e.sub_button_columns>0&&(i.classList.add("subs-columns"),i.style.setProperty("--sub-columns",Math.min(12,e.sub_button_columns))),Number.isFinite(e.text_value_size)&&i.style.setProperty("--text-value-size",e.text_value_size+"px"),t.replaceChildren(n,i);let r=x("div","gauge",i),o=x("button","main",i),s=x("div","identity",i),l=x("span","icon-box",s),c=x(e.icon_actions?"button":"span","icon",l),d=x("span","words",s),h=x("span","name",d),p=x("button","secondary",d),m=e.tap_action?.action??e.tap_action??(e.entity?"more-info":"none");if(a&&["navigate","more-info"].includes(m)){let P=U("mdi:chevron-right");P.className="compact-chevron",s.append(P)}let y=e.value_style==="button"&&!!e.entity,g=x(e.entity?"button":"span","value",i),f=x("span","reading",g),v=x("span","unit",g),_=x("div","subs",i),A=x("div","controls",i);e.sub_buttons_position==="end"&&i.append(_);let M=e.range&&da(i,e.range,t.host);i.classList.toggle("has-range",!!M);let S=Xe(A,e,t.host),C=(e.sub_buttons??[]).filter(Boolean),z=new Map;function u(P){if(!P)return _;if(!z.has(P)){let I=x("div","lane",_);I.dataset.group=P,z.set(P,I)}return z.get(P)}let N=C.map((P,I)=>cs(u(P.group_name),l,P,t.host,e,I)),b=mt(e),L,w,E={root:t,config:e,card:i,update:T,dispose(){S.dispose(),M?.dispose()}};function T(P){let I=e.entity,J=P.states?.[I],X=Ge(e),q=e.compact_mode==="value",D=e.name??J?.attributes?.friendly_name??I??"—",tt=!!I||[e.tap_action,e.hold_action,e.double_tap_action].some(Boolean),ht=e.tap_action??(I?Qe:ua);o.hidden=!tt||e.presence_indicators===!0,o.setAttribute("aria-label",String(D)),Q(o,P,t.host,I,{...e,tap_action:ht}),i.style.setProperty("--accent",H(e.color)),i.dataset.controlKind=X,i.classList.toggle("no-hover",e.hover===!1),i.classList.toggle("tinted",String(e.color_background).toLowerCase()==="true"),i.style.borderColor=H(e.border_color,"");let et=O(e.flat_button_padding);et!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,et))}px`);let K=ss(P,e);r.hidden=K===null,K!==null&&i.style.setProperty("--fill",`${K}%`),h.hidden=e.show_name===!1,h.classList.toggle("two-lines",e.name_lines===2||!q),j(h,String(D));let ot=Tt(P,I,e.attribute,e.precision);if(e.state!=null){let Z=String(e.state),nt=Z.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);ot={text:Z,value:nt?nt[1].trim():Z,unit:nt?.[2]||"",numeric:O(Z)!==null||!!nt}}g.hidden=!q||e.show_state===!1||["number","climate","humidity"].includes(X)||!I&&e.state==null,g.classList.toggle("button",y),g.classList.toggle("flat",e.value_background===!1),g.classList.toggle("textual",!ot.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(ot.value)),I&&(Q(g,P,t.host,I,{tap_action:Qe}),g.setAttribute("aria-label",`${D} · ${ot.text}`)),j(f,ot.value),j(v,ot.unit),v.hidden=!ot.unit;let it=qt(P,e.secondary,I);e.secondary==null&&!q&&e.show_state!==!1&&(I||e.state!=null)&&(it.text=X==="media"&&J?.attributes?.media_title?[J.attributes.media_title,J.attributes.media_artist].filter(Boolean).join(" · "):ot.text),p.hidden=!it.text,p.classList.toggle("multiline",e.multiline===!0||q&&e.secondary!=null&&e.multiline!==!1),p.classList.toggle("action",!!it.entity),p.tabIndex=it.entity?0:-1,it.entity&&Q(p,P,t.host,it.entity,{tap_action:Qe}),ls(p,it.text,e.secondary_bold);let F=J?.attributes?.[e.secondary_swatch_attribute];if(e.secondary_swatch_attribute&&it.text&&!["unknown","unavailable"].includes(J?.state)&&J?.attributes?.[e.secondary_swatch_empty_attribute]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(F)&&!(F.length===9&&F.endsWith("00"))){let Z=x("span","secondary-swatch");Z.style.backgroundColor=F.slice(0,7),p.querySelector(".secondary-swatch")?.remove(),p.prepend(Z)}else p.querySelector(".secondary-swatch")?.remove();s.hidden=!!e.commands_only||e.presence_indicators===!0,e.icon_actions&&(c.setAttribute("aria-label",e.icon_actions.label||D),Q(c,P,t.host,I,e.icon_actions));let W=[!!J,J?.attributes?.entity_picture,J?.attributes?.icon,P.themes?.darkMode];(!L||W.some((Z,nt)=>Z!==L[nt]))&&(c.replaceChildren(Bt(P,I,e)),L=W),c.firstChild?.localName==="ha-state-icon"&&(c.firstChild.hass=P,c.firstChild.stateObj=J);let $=e.icon_rgb&&se(J),at=$?"rgb("+$.join(", ")+")":void 0;jt(c,at?{...e,color:at,icon_color:at}:os(e,J,X),P,I),c.style.stroke=e.icon_rgb_outline&&$&&oa($)?"var(--primary-text-color)":"",c.style.strokeWidth=c.style.stroke?"1.5px":"",c.hidden=e.show_icon===!1,w?.remove(),w=ut(P,e,b),w?(l.append(w),l.style.minWidth=c.hidden?"16px":""):l.style.minWidth="",l.hidden=c.hidden&&!w;for(let Z of N)Z(P);for(let Z of z.values())Z.hidden=![...Z.children].some(nt=>!nt.hidden);_.hidden=![..._.children].some(Z=>!Z.hidden),M?.update(P),S.update(P),_t(i,P,e,b),e.commands_only&&Qt(E,!_.hidden||t.host.editMode||t.host.preview)}return E}function en(t,e,n){let i=tn.get(t);if(!i||i.config!==e||i.card.parentNode!==t){let a=i?.ownsHidden;i?.dispose(),i=ds(t,e),i.ownsHidden=a,tn.set(t,i),a&&!e.commands_only&&Qt(i,!0)}i.update(n)}function nn(t){let e=tn.get(t);e&&Qt(e,!0),e?.dispose(),tn.delete(t)}var an=10;function de(t){let e=x("div","scale",t),n=x("div","ticks",e);n.setAttribute("aria-hidden","true");let i=x("div","graduations",n),a=Array.from({length:an+1},(o,s)=>{let l=x("span","mark",i);return l.style.setProperty("--mark",s/an*100+"%"),l.toggleAttribute("data-major",s%(an/2)===0),l});x("span","knob",n);let r=x("input","ruler",e);return r.type="range",{scale:e,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o));let c=Number(r.min),d=Number(r.max),h=Math.min(1,Math.max(0,(o-c)/(d-c)));e.style.setProperty("--position",h*100+"%"),a.forEach((p,m)=>p.toggleAttribute("data-reached",m/an<=h)),r.setAttribute("aria-valuetext",s)}}}function rn(t,e,n,i){let a=i.mode_badge,r=a?.tap_action,o=typeof r=="string"?r:r?.action,s=x("span","mode-badge",e),l=o&&o!=="none"?x("button","mode-toggle",t):null;return s.setAttribute("role","img"),l&&s.setAttribute("aria-hidden","true"),(c,d,h=!1)=>{let p=String(a?.state??c.states?.[i.automation_entity]?.state??"").trim().toLowerCase(),m=p==="on"||p==="auto",y=["off","manuel","manual"].includes(p);if(s.hidden=!m&&!y||h&&!a,l&&(l.hidden=s.hidden),s.hidden)return;let g=m?d?"Automatique":"Automatic":d?"Manuel":"Manual";if(s.dataset.auto=String(m),j(s,m?"A":"M"),s.setAttribute("aria-label",g),l){let f=d?"Basculer le mode":"Switch mode";l.setAttribute("aria-label",`${g} · ${f}`),l.title=l.getAttribute("aria-label"),Q(l,c,n,i.automation_entity||i.entity,{tap_action:r})}}}var us=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],ha=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),pa=new Map([...ha.keys()].map((t,e)=>[t,e])),ma=t=>pa.get(t.toLowerCase())??pa.size;function ps(t){return Array.isArray(t)?[...new Set(t.filter(e=>typeof e=="string"&&e.trim()))].sort((e,n)=>ma(e)-ma(n)):[]}function fa(t,e,n){let i=x("div","climate-footer",t),a=x("div","hvac-modes",i);a.setAttribute("role","group");let r=us.map(([L,w,E,T])=>{let P=x("button","hvac-mode-button",a);P.dataset.mode=L,P.append(U(T));let I=x("span",null,P);return P.addEventListener("click",()=>N("hvac_mode",L,P)),{mode:L,fr:w,en:E,button:P,label:I}}),o=x("div","fan-footer",i);o.setAttribute("role","group");let s=x("span","fan-label",o);s.append(U("mdi:fan"));let l=x("span",null,s),c=x("div","fan-stepper",o),d=x("button","fan-step",c);d.append(U("mdi:minus"));let h=x("output","fan-level",c),p=x("span","fan-value",h),m=x("span","fan-bars",h);m.setAttribute("aria-hidden","true");let y=Array.from({length:3},()=>x("span",null,m)),g=x("button","fan-step",c);g.append(U("mdi:plus"));let f,v,_,A,M,S,C,z=L=>L==="hvac_mode"?v?.state:v?.attributes?.fan_mode;function u(){clearTimeout(C),S=void 0}function N(L,w,E){let T=z(L);if(E.disabled||!w||w===T||S)return;S={key:L,previous:T},C=setTimeout(()=>{u(),b()},5e3),ft(f,e,n,{action:"perform-action",perform_action:`climate.set_${L}`,target:{entity_id:n},data:{[L]:w}},E)===!1&&u(),b()}function b(){let L=z("hvac_mode"),w=v?.attributes?.hvac_modes;a.setAttribute("aria-label",A?"Mode de la climatisation":"HVAC mode");for(let{mode:D,fr:tt,en:ht,button:et,label:K}of r)et.hidden=!Array.isArray(w)||!w.includes(D),et.disabled=!_||!!S||et.hidden,et.setAttribute("aria-pressed",String(L===D)),j(K,A?tt:ht);a.hidden=r.every(({button:D})=>D.hidden);let E=A?"Ventilation":"Fan speed",T=z("fan_mode"),P=M.indexOf(T),I=ha.get(String(T).toLowerCase()),J=M.filter(D=>D.toLowerCase()!=="auto"),X=Math.round((J.indexOf(T)+1)/Math.max(1,J.length)*y.length),q=!_||L==="off"||!!S;o.hidden=!M.length,o.setAttribute("aria-label",E),o.toggleAttribute("data-disabled",!_||L==="off"),j(l,E),j(p,_?I?.[A?0:1]??T??"—":"—"),y.forEach((D,tt)=>D.toggleAttribute("data-filled",_&&tt<X)),d.setAttribute("aria-label",A?"Réduire la ventilation":"Decrease fan speed"),g.setAttribute("aria-label",A?"Augmenter la ventilation":"Increase fan speed"),d.disabled=q||P<=0,g.disabled=q||P>=M.length-1,i.hidden=a.hidden&&o.hidden}return d.addEventListener("click",()=>N("fan_mode",M[M.indexOf(z("fan_mode"))-1],d)),g.addEventListener("click",()=>N("fan_mode",M[M.indexOf(z("fan_mode"))+1],g)),{update(L,w,E,T){f=L,v=w,_=E,A=T,M=ps(v?.attributes?.fan_modes),S&&(!_||z(S.key)!==S.previous)&&u(),b()},dispose:u}}var oi=135,ue=36;function on(t){let e=x("div","scale dial-scale",t),n=x("div","ticks dial-ticks",e);n.setAttribute("aria-hidden","true");let i=Array.from({length:ue+1},(a,r)=>{let o=x("span","dial-mark",n);return o.style.setProperty("--dial-rotation",String(2*r/ue-1)),o.toggleAttribute("data-major",r%6===0),o});return{scale:e,ticks:n,paintDial(a){i.forEach((r,o)=>r.toggleAttribute("data-reached",a!==null&&o/ue<=a))}}}var sn=`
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
`;var ga=(t,e)=>Math.max(-e,Math.min(e,t)),ba=t=>Array.from({length:ue+1},(e,n)=>{let i=2*Math.PI*n/ue;return`${50+t*Math.cos(i)}% ${50+t*Math.sin(i)}%`}),ms=`polygon(evenodd,${[...ba(50),...ba(27.5)].join(",")})`;function xa(t,e){let n=x("div","dial-meter",t),i=x("div","dial-face",n),{scale:a,ticks:r,paintDial:o}=on(i),s=x("span","dial-orbit",r);x("span","dial-knob",s);let l=x("input","ruler dial-input",a);l.type="range";let c=x("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=ms,c.addEventListener("click",y=>y.stopPropagation());let d;function h(){let y=d?.id;d=void 0,y!=null&&c.hasPointerCapture(y)&&c.releasePointerCapture(y)}function p(y){let g=i.getBoundingClientRect(),f=y.clientX-g.left-g.width/2,v=y.clientY-g.top-g.height/2;return{angle:Math.atan2(f,-v)*180/Math.PI,distance:Math.hypot(f,v)/(g.width/2)}}function m(){let y=Number(l.min),g=Number(l.max),{rotation:f,sweep:v}=d;l.valueAsNumber=y+(f+v)/(2*v)*(g-y),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",y=>{if(l.disabled||!y.isPrimary||y.button!==0)return;y.preventDefault();let{angle:g,distance:f}=p(y);if(f<.55||f>1.16)return;l.focus({preventScroll:!0}),c.setPointerCapture(y.pointerId);let v=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||oi;d={id:y.pointerId,angle:g,sweep:v,rotation:ga(g,v)},m()}),c.addEventListener("pointermove",y=>{if(l.disabled||d?.id!==y.pointerId)return;let{angle:g,distance:f}=p(y);if(f<.35)return;let v=(g-d.angle+540)%360-180;d.rotation=ga(d.rotation+v,d.sweep),d.angle=g,m()}),c.addEventListener("pointerup",y=>{d?.id===y.pointerId&&(h(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",h);for(let y of["pointercancel","lostpointercapture"])c.addEventListener(y,g=>{d?.id===g.pointerId&&(h(),e())});return{face:i,scale:a,input:l,setBounds(y,g,f){h(),l.min=String(y),l.max=String(g),l.step=String(f)},paint(y,g,f){f||(l.value=String(y));let v=Number(l.min),_=Number(l.max),A=Math.max(0,Math.min(1,(y-v)/(_-v)));s.style.setProperty("--dial-rotation",String(2*A-1)),o(A),l.setAttribute("aria-valuetext",g)}}}var pe=`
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
`;var me="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",ya=pe+sn+`
ha-card {
  --heating-tone:light-dark(#a64239,#ec9382); --cooling-tone:light-dark(#26679d,#8fbfe4);
  --control-surface:color-mix(in srgb,var(--ink) 4%,var(--surface));
}
ha-card[data-state=heating] { --device-tone:var(--heating-tone) }
ha-card[data-state=cooling] { --device-tone:var(--cooling-tone) }
ha-card[data-state=idle] { --device-tone:light-dark(#267060,#75b9a7) }
.current { color:var(--quiet); font-size:var(--signature-caption-font-size,11px); font-weight:400; line-height:1; white-space:nowrap }
.step ha-icon { transform:translateY(-5px) }
${me} { position:relative; isolation:isolate; --mdc-icon-size:16px }
${me}::before {
  content:""; position:absolute; inset:0 4px; z-index:-1;
  box-sizing:border-box; max-width:36px; height:32px; margin:auto; border-radius:9px; background:var(--control-surface);
}
${me}:active { background:transparent }
${me}:active::before { background:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
${me} ha-icon { transform:none }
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
  ${me}::before { border:1px solid ButtonText }
}
`;var ln=new WeakMap,va=new Set(["unavailable","unknown"]),hs=new Set(["heating","preheating"]);function fs(t,e){let n=t.host,i=e.entity,a=mt(e),r=x("style");r.textContent=ya;let o=x("ha-card","thermostat");t.replaceChildren(r,o);let s=x("div","heading-row",o),l=x("button","heading",s),c=x("span","icon-box",l),d=U("mdi:radiator");x("span","icon",c).append(d);let h=rn(s,c,n,e),p=e.variant==="dial",m=p?x("div","dial-controls",o):o,y=p?xa(m,at):null;o.toggleAttribute("data-dial",p);let g=x("span","name",l),f=p?m:x("div","controls",o),v=x("button","step decrease",f);v.append(U("mdi:minus"));let _=x("div","readings",y?.face??f),A=x("output","setpoint",_),M=x("span","reading",A),S=x("span","unit",A),C=x("span","current",_),z=x("button","step increase",f);z.append(U("mdi:plus"));let u=y??de(o),{scale:N,input:b}=u,L=e.climate_controls?fa(o,n,i):null,w,E,T,P,I,J,X,q,D,tt,ht=(e.mode_buttons??[]).flatMap(({name:nt,state:dt,tap_action:st},bt)=>{let yt=String(nt??"").trim(),k=String(dt??"").trim(),R=typeof st=="string"?st:st?.action;return!yt||!k||!R||R==="none"?[]:[{label:yt,state:k,action:st,index:bt}]}),et=ht.length?x("div","mode-footer",o):null,K=et&&x("div","mode-controls",et);K?.setAttribute("role","group");let ot=ht.map(({label:nt,state:dt,action:st,index:bt})=>{let yt=x("button","mode-button",K);return yt.dataset.pinIndex=bt+1,j(x("span",null,yt),nt),yt.addEventListener("click",()=>{yt.disabled||yt.getAttribute("aria-pressed")==="true"||ft(w,n,i,st,yt)}),{button:yt,state:dt}}),it;function F(){let nt=tt??q??T,dt=nt==null?"—":J(nt);j(M,dt),j(S,nt==null?"":P),A.setAttribute("aria-label",nt==null?"—":`${dt} ${P}`);let st=q!=null;v.disabled=!E||st||E.down===E.value,z.disabled=!E||st||E.up===E.value,N.hidden=!E||E.min===E.max,b.disabled=N.hidden||st,!N.hidden&&u.paint(nt,`${dt} ${P}`,tt!=null)}function W(){clearTimeout(D),q=void 0}function $(nt,dt){if(tt=void 0,!E||q!=null||!Number.isFinite(nt)||nt===E.value||nt<E.min||nt>E.max){F();return}ft(w,n,i,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:i},data:{temperature:nt}},dt)!==!1&&(q=nt,D=setTimeout(()=>{W(),F()},5e3)),F()}v.addEventListener("click",()=>$(E?.down,v)),z.addEventListener("click",()=>$(E?.up,z)),b.addEventListener("input",()=>{!E||q!=null||!Number.isFinite(b.valueAsNumber)||(tt=b.valueAsNumber,F())}),b.addEventListener("change",()=>$(b.valueAsNumber,b));function at(){tt=void 0,F()}b.addEventListener("blur",at),b.addEventListener("pointercancel",at);function Z(nt){w=nt;let dt=w.states?.[i],st=dt?.attributes??{},bt=!!dt&&!va.has(dt.state),yt=w.locale?.language||w.language||"en",k=yt.startsWith("fr"),R=P;P=w.config?.unit_system?.temperature||"°C",(!I||it!==yt||P!==R)&&(I=new Intl.NumberFormat(yt,{maximumFractionDigits:2}).format,J=y&&P==="°C"?new Intl.NumberFormat(yt,{minimumFractionDigits:1,maximumFractionDigits:2}).format:I,it=yt);let Y=E;E=ii(dt,P),!E||R!==P||Y?.min!==E.min||Y?.max!==E.max||Y?.step!==E.step?(tt=void 0,W(),E&&u.setBounds(E.min,E.max,E.step)):Y.value!==E.value&&W(),T=bt&&Ye(dt)?O(st.temperature):null;let G=String(e.name||st.friendly_name||i||"Thermostat");j(g,G),l.disabled=!i,l.setAttribute("aria-label",G),Q(l,w,n,i,{...e,tap_action:e.tap_action??{action:"more-info"}}),b.setAttribute("aria-label",(k?"Consigne":"Setpoint")+" · "+G),v.setAttribute("aria-label",k?"Diminuer la consigne":"Decrease setpoint"),z.setAttribute("aria-label",k?"Augmenter la consigne":"Increase setpoint");let pt=!bt||dt.state==="off"?"off":hs.has(st.hvac_action)?"heating":st.hvac_action==="cooling"?"cooling":"idle";o.dataset.state=pt,typeof w.themes?.darkMode=="boolean"&&(o.style.colorScheme=w.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",H(e.color,"")),d.style.color=H(e.icon_color,""),d.icon=e.icon||st.icon||(pt==="heating"?"mdi:fire":pt==="cooling"?"mdi:snowflake":"mdi:radiator");let vt=bt?O(st.current_temperature):null;if(C.hidden=vt==null,vt!=null){j(C,`${I(vt)}°`);let zt=k?"Température actuelle":"Current temperature";C.setAttribute("aria-label",`${zt} · ${I(vt)} ${P}`),C.title=C.getAttribute("aria-label")}if(h(w,k,!!K),L?.update(w,dt,bt,k),K){let zt=w.states?.[e.mode_entity||e.automation_entity||i],Wt=String(e.mode_state??zt?.state??"").trim(),Mt=Wt!==""&&!va.has(Wt);K.setAttribute("aria-label",k?"Mode du thermostat":"Thermostat mode");for(let{button:Rt,state:wt}of ot)Rt.disabled=!bt||!Mt,Rt.setAttribute("aria-pressed",String(bt&&Mt&&wt===Wt))}X?.remove(),X=ut(w,e,a),X&&c.append(X),_t(o,w,e,a),F()}return{config:e,card:o,update:Z,dispose(){W(),L?.dispose()}}}function wa(t,e,n){let i=ln.get(t);(!i||i.config!==e||i.card.parentNode!==t)&&(i?.dispose(),i=fs(t,e),ln.set(t,i)),i.update(n)}function _a(t){ln.get(t)?.dispose(),ln.delete(t)}var ka=pe+`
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
`;var cn=new WeakMap,gs=1,bs=2,xs=4,ys=8,vs=new Set(["unavailable","unknown"]),si={open_cover:{direction:"opening",state:"open",end:100,feature:gs},close_cover:{direction:"closing",state:"closed",end:0,feature:bs}};function ws(t){let e=t?.state??"unavailable",n=!!t&&!vs.has(e),i=t?.attributes,a=O(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,o=n?i?.supported_features??0:0;return{state:e,available:n,position:r,features:o,assumed:i?.assumed_state===!0,moving:e==="opening"||e==="closing",positionControl:r!=null&&!!(o&xs)}}function li(t,e){return!(t.features&e.feature)&&!t.positionControl?!1:t.assumed?!0:t.moving?t.state!==e.direction:t.position==null?t.state!==e.state:t.position!==e.end}var _s={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function ks(t){let e=x("div","illustrated-cover",t),n=x("div","window-frame",e),i=x("div","window-glass",n);i.setAttribute("aria-hidden","true"),x("span","window-bar",i),x("span","window-slats",i);let a=x("div","scale window-scale",n),r=x("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o)),r.setAttribute("aria-valuetext",s)}}}function As(t,e){let n=t.host,i=e.entity,a=mt(e),r=x("style");r.textContent=ka;let o=x("ha-card","cover");t.replaceChildren(r,o);let s=x("div","heading-row",o),l=x("button","heading",s),c=x("span","icon-box",l),d=U("mdi:window-shutter");x("span","icon",c).append(d);let h=rn(s,c,n,e),p=x("span","words",l),m=x("span","name",p),y=x("span","subtitle",p),g=e.variant==="illustrated"?ks(o):null;o.toggleAttribute("data-illustrated",!!g);let f=x("div","controls",o),v=x("button","step",f);v.append(U("mdi:chevron-down"));let _=x("button","position",f),A=x("span","setpoint",_),M=x("span","reading",A),S=x("span","unit",A),C=U("mdi:stop");C.classList.add("stop"),_.append(C);let z=x("button","step",f);z.append(U("mdi:chevron-up"));let u=g??de(o),{scale:N,input:b}=u;u.setBounds(0,100,1);let L,w,E,T,P,I,J;function X(){let K=J??P?.position??w.position,ot=K!=null?`${K} %`:_s[w.state]?.[E?0:1]??"—";if(j(M,K??ot),j(S,K==null?"":"%"),A.toggleAttribute("data-text",K==null),o.toggleAttribute("data-open",K>0||w.moving||w.state==="open"),o.toggleAttribute("data-moving",w.moving),o.toggleAttribute("data-ruler",w.positionControl),g){let F=K??(w.state==="open"?100:w.state==="closed"?0:null);g.frame.toggleAttribute("data-position-known",F!=null),g.frame.style.setProperty("--opening",`${F??100}%`)}z.disabled=!!P||!li(w,si.open_cover),v.disabled=!!P||!li(w,si.close_cover);let it=w.moving&&!!(w.features&ys);C.hidden=!it,_.disabled=!it||P?.service==="stop_cover",_.setAttribute("aria-label",it?`${E?"Arrêter":"Stop"} · ${ot}`:ot),N.hidden=!w.positionControl,b.disabled=N.hidden||!!P,N.hidden||u.paint(K,ot,J!=null)}function q(){clearTimeout(I),P=void 0}function D(K,ot,it){J=void 0,ft(L,n,i,{action:"perform-action",perform_action:`cover.${K}`,target:{entity_id:i},...it==null?{}:{data:{position:it}}},ot)!==!1&&(q(),P={service:K,position:it,before:w},I=setTimeout(()=>{q(),X()},5e3)),X()}function tt(K,ot){let it=si[K];P||!li(w,it)||(w.features&it.feature?D(K,ot):D("set_cover_position",ot,it.end))}v.addEventListener("click",()=>tt("close_cover",v)),z.addEventListener("click",()=>tt("open_cover",z)),_.addEventListener("click",()=>{_.disabled||D("stop_cover",_)}),b.addEventListener("input",()=>{b.disabled||!Number.isInteger(b.valueAsNumber)||(J=b.valueAsNumber,X())}),b.addEventListener("change",()=>{let K=b.valueAsNumber;!b.disabled&&Number.isInteger(K)&&K>=0&&K<=100&&(K!==w.position||w.moving)?D("set_cover_position",b,K):ht()});function ht(){J=void 0,X()}b.addEventListener("blur",ht),b.addEventListener("pointercancel",ht);function et(K){L=K;let ot=L.states?.[i];if(w=ws(ot),w.positionControl||(J=void 0),P){let{service:F,before:W}=P;(!w.available||w.features!==W.features||w.state!==W.state||F!=="stop_cover"&&w.position!==W.position)&&q()}E=(L.locale?.language||L.language||"").startsWith("fr");let it=String(e.name||ot?.attributes?.friendly_name||i||(E?"Volet":"Cover"));j(m,it),j(y,e.subtitle),y.hidden=!e.subtitle,l.disabled=!i,l.setAttribute("aria-label",[it,e.subtitle].filter(Boolean).join(" · ")),Q(l,L,n,i,{...e,tap_action:e.tap_action??{action:"more-info"}}),b.setAttribute("aria-label",`Position · ${it}`),v.setAttribute("aria-label",E?"Fermer":"Close"),z.setAttribute("aria-label",E?"Ouvrir":"Open"),typeof L.themes?.darkMode=="boolean"&&(o.style.colorScheme=L.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",H(e.color,"")),d.style.color=H(e.icon_color,""),d.icon=e.icon||ot?.attributes?.icon||(w.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),h(L,E),T?.remove(),T=ut(L,e,a),T&&c.append(T),_t(o,L,e,a),X()}return{config:e,card:o,update:et,dispose:q}}function Aa(t,e,n){let i=cn.get(t);(!i||i.config!==e||i.card.parentNode!==t)&&(i?.dispose(),i=As(t,e),cn.set(t,i)),i.update(n)}function Sa(t){cn.get(t)?.dispose(),cn.delete(t)}var Ca=pe+`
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
`;var un=new WeakMap,di={action:"more-info"},Ss={tap_action:{action:"toggle"},hold_action:di},Ea=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],dn=t=>!!t&&!["unknown","unavailable"].includes(t.state),ci=t=>"#"+t.map(e=>Math.round(e).toString(16).padStart(2,"0")).join("");function za(t){let e=x("button","switch",t);return e.setAttribute("role","switch"),(n,i,a,r,o)=>{e.disabled=!dn(r),e.setAttribute("aria-label",o),e.setAttribute("aria-checked",String(r?.state==="on")),Q(e,n,i,a,Ss)}}function Cs(t,e,n){let i=x("section","light",t),a=x("div","device-row",i),r=x("button","heading",a),o=U("mdi:lightbulb-outline");x("span","icon",r).append(o);let s=x("span","name",r),l=x("div","palette",a),c=za(a);l.setAttribute("role","group");let d,h,p=ci(Ea[2][2]);function m(f,v){!dn(h)||!He(h)||ft(d,e,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:f}},v)}let y=Ea.map(([f,v,_])=>{let A=x("button","swatch",l),M=ci(_);return A.style.setProperty("--swatch",M),A.addEventListener("click",()=>m(_,A)),{button:A,hex:M,fr:f,en:v}}),g=x("input","color-picker",x("label","swatch custom-color",l));return g.type="color",g.value=p,g.addEventListener("change",()=>{let f=g.value.slice(1).match(/../g).map(v=>Number.parseInt(v,16));m(f,g),g.value=p}),(f,v)=>{d=f;let _=h;h=d.states?.[n];let A=v?"Lumière":"Light",M=se(h),S=M&&ci(M);h!==_&&S&&(p=S,g.value=S);let C=h?.state==="on";i.style.setProperty("--tone",C?S||"var(--yellow-color,#d89a43)":"var(--quiet)"),o.icon=C?"mdi:lightbulb-on":"mdi:lightbulb-outline",j(s,A),Q(r,d,e,n,{tap_action:di}),c(d,e,n,h,A),l.hidden=!He(h),l.setAttribute("aria-label",v?"Couleurs de la lumière":"Light colors");for(let{button:z,hex:u,fr:N,en:b}of y)z.disabled=!dn(h),z.setAttribute("aria-label",v?N:b),z.setAttribute("aria-pressed",String(S===u));g.disabled=!dn(h),g.setAttribute("aria-label",v?"Choisir une autre couleur":"Choose another color")}}function Es(t,e){let n=t.host,i=e.entity,a=mt(e),r=x("style");r.textContent=Ca;let o=x("ha-card","humidifier");t.replaceChildren(r,o);let s=x("div","device-row",o),l=x("button","heading",s),c=x("span","icon-box",l),d=U("mdi:air-humidifier");x("span","icon",c).append(d);let h=x("span","name",l),p=za(s),m=x("output","setpoint",o),y=x("span","",m);j(x("span","unit",m),"%");let g=de(o),{scale:f,input:v}=g,_=x("div","bounds",o);_.setAttribute("aria-hidden","true");let A=x("span","",_),M=x("span","",_),S=e.light_entity&&Cs(o,n,e.light_entity),C,z,u,N,b,L,w,E,T=q=>`${L(q)} %`;function P(){let q=u??N??z?.value;m.hidden=q==null,q!=null&&j(y,L(q));let D=!!z&&z.min<z.max;f.hidden=_.hidden=!D,v.disabled=!D||N!=null,D&&(j(A,T(z.min)),j(M,T(z.max)),g.paint(q,T(q),u!=null))}function I(){clearTimeout(b),N=void 0}v.addEventListener("input",()=>{v.disabled||!Number.isFinite(v.valueAsNumber)||(u=v.valueAsNumber,P())}),v.addEventListener("change",()=>{let q=v.valueAsNumber;u=void 0,!v.disabled&&Number.isFinite(q)&&q!==z.value&&q>=z.min&&q<=z.max&&ft(C,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:q}},v)!==!1&&(N=q,b=setTimeout(()=>{I(),P()},5e3)),P()});let J=()=>{u=void 0,P()};v.addEventListener("blur",J),v.addEventListener("pointercancel",J);function X(q){C=q;let D=C.states?.[i],tt=C.locale?.language||C.language||"en",ht=tt.startsWith("fr");w!==tt&&(w=tt,L=new Intl.NumberFormat(w,{maximumFractionDigits:2}).format);let et=e.name||D?.attributes?.friendly_name||i||(ht?"Humidificateur":"Humidifier");j(h,et),l.disabled=!i,Q(l,C,n,i,{...e,tap_action:e.tap_action??di}),p(C,n,i,D,et);let K=ht?"Consigne d’humidité":"Target humidity";m.setAttribute("aria-label",K),v.setAttribute("aria-label",K),d.icon=e.icon||D?.attributes?.icon||(D?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),o.toggleAttribute("data-on",D?.state==="on"),typeof C.themes?.darkMode=="boolean"&&(o.style.colorScheme=C.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",H(e.color,"")),d.style.color=H(e.icon_color,"");let ot=z;z=ai(D),!z||ot?.min!==z.min||ot?.max!==z.max||ot?.step!==z.step?(u=void 0,I(),z&&g.setBounds(z.min,z.max,z.step)):ot.value!==z.value&&I(),S?.(C,ht),E?.remove(),E=ut(C,e,a),E&&c.append(E),_t(o,C,e,a),P()}return{config:e,card:o,update:X,dispose:I}}function Ma(t,e,n){let i=un.get(t);(!i||i.config!==e||i.card.parentNode!==t)&&(i?.dispose(),i=Es(t,e),un.set(t,i)),i.update(n)}function La(t){un.get(t)?.dispose(),un.delete(t)}var pn=`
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
`;function mn(t,e){if(!e.length)return[];let n=x("div","reading-sections",t);return e.map(i=>{let a=x(i.collapsible?"details":"section","reading-section",n);a.classList.toggle("section-inline",i.layout==="inline");let r=x(i.collapsible?"summary":"h3","section-title",a),o=x("span",null,r);i.collapsible?(r.classList.add("section-summary"),r.append(U("mdi:chevron-right"))):r.hidden=!i.name;let s=x("div","section-items",a),l=i.items.map(c=>{let d=x(c.tap_action?"button":"div","section-reading",s),h=x("span","reading-dot",d);h.setAttribute("aria-hidden","true");let p=x("span","reading-name",d),m=x("span","reading-state",d);return c.tap_action&&!c.entity&&(d.classList.add("reading-action"),d.append(U("mdi:chevron-right"))),{row:d,dot:h,name:p,value:m}});return{title:o,rows:l}})}function zs(t,e,n){if(e.state!=null)return e.state;if(!e.entity)return"";let i=t.states[e.entity],a=e.attribute?i?.attributes[e.attribute]:i?.state;if(a==null||["unknown","unavailable"].includes(a))return"—";let r=Tt(t,e.entity,e.attribute,e.precision??n,e.fixed_precision);return r.numeric?[r.value,e.unit??r.unit].filter(Boolean).join(" "):r.text}function hn(t,e,n,i){t.forEach(({title:a,rows:r},o)=>{let s=e.sections[o];j(a,s.name),r.forEach(({row:l,dot:c,name:d,value:h},p)=>{let m=s.items[p],y=n.states[m.entity],g=m.name??(m.state==null?y?.attributes.friendly_name??m.entity:""),f=zs(n,m,e.precision??1);j(d,g),d.hidden=!g,j(h,f),h.hidden=f==null||f==="",c.hidden=!m.color,m.color&&l.style.setProperty("--reading-tone",H(m.color,"var(--quiet)")),m.tap_action&&Q(l,n,i,m.entity,m)})})}var Ms=sn+pn+`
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
`,Na=new WeakMap,ui=t=>t&&(t.action??t)!=="none";function Ta(t,e){if(ui(e))return x("button","measure-action",t)}function Pa(t,e,n,i,a,r,o){t&&(t.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),Q(t,e,n,i,{tap_action:a}))}function Ls(t,e){let n=x("style");n.textContent=Ms;let i=x("ha-card");t.replaceChildren(n,i);let a=x("div","heading",i),r=[e.tap_action,e.hold_action,e.double_tap_action].some(ui),o=x(r?"button":"div","identity",a),s=x("span","icon",o),l=U("mdi:gauge");s.append(l);let c=x("span",null,o),d=x("span","name",c),h=x("span","subtitle",c),p=x(ui(e.badge?.tap_action)?"button":"span","badge",a),m=x("div","gauge-area",i),y=x("div","gauge",m),g=Ta(m,e.value_tap_action),f=x("div","face",y),{paintDial:v}=on(f),_=x("div","reading",f),A=x("span","label",_),M=x("div","number",_),S=x("span",null,M),C=x("span","unit",M),z=x("div","bounds",y),u=x("span",null,z),N=x("span",null,z),b=x("dl","measurements",i),L=(e.information??[]).map(E=>{let T=x("div",null,b),P=x("dt","measurement-name",T),I=x("dd","measurement-value",T);return{description:P,value:x("span",null,I),unit:x("span","unit",I),action:Ta(T,E.tap_action)}});b.hidden=!L.length;let w=mn(i,e.sections??[]);return{config:e,card:i,identity:o,icon:s,glyph:l,name:d,subtitle:h,badge:p,gauge:y,paintDial:v,label:A,value:S,unit:C,lower:u,upper:N,gaugeAction:g,measurements:L,sections:w}}function ja(t,e,n,i){let a=Tt(e,n.entity,n.attribute,i,n.fixed_precision);j(t.value,a.numeric?a.value:"—");let r=a.numeric?n.unit??a.unit:"";return j(t.unit,r),r}function Fa(t,e,n,i){let a=Na.get(t);(!a||a.config!==i)&&(a=Ls(t,i),Na.set(t,a));let r=n.states[e.entity],o=r?.attributes.friendly_name??e.entity,s=(n.language||n.locale?.language||"").startsWith("fr"),l=e.name||o||(s?"Jauge":"Gauge"),c=e.label||o||l;a.card.style.setProperty("--tone",H(e.color)),a.glyph.icon=e.icon||r?.attributes.icon||"mdi:gauge",j(a.name,l),j(a.subtitle,e.subtitle),a.subtitle.hidden=!e.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let d=ut(n,e);d&&a.icon.append(d),a.identity.localName==="button"&&Q(a.identity,n,t.host,e.entity,e);let h=e.badge,p=h?.name||(h?.entity?Nt(n,h.entity):"");j(a.badge,p),a.badge.hidden=!p,a.badge.style.setProperty("--badge-tone",H(h?.color,"var(--quiet)")),a.badge.localName==="button"&&Q(a.badge,n,t.host,h.entity??e.entity,h);let{min:m=0,max:y=100,precision:g=1}=e,f=e.attribute?r?.attributes[e.attribute]:r?.state,v=O(f),_=v===null?null:Math.max(0,Math.min(1,(v-m)/(y-m)));a.paintDial(_||null),j(a.label,c);let A=ja(a,n,e,g),M=[a.value.textContent,A].filter(Boolean).join(" ");Pa(a.gaugeAction,n,t.host,e.entity,e.value_tap_action,c,M);let S=e.unit??(e.attribute?"":r?.attributes.unit_of_measurement??""),C=new Intl.NumberFormat(n.locale?.language||n.language,{maximumFractionDigits:6}),z=u=>[C.format(u),S].filter(Boolean).join(" ");if(j(a.lower,z(m)),j(a.upper,z(y)),v===null)for(let u of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(u);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",m),a.gauge.setAttribute("aria-valuemax",y),a.gauge.setAttribute("aria-valuenow",Math.max(m,Math.min(y,v))),a.gauge.setAttribute("aria-valuetext",M);a.measurements.forEach((u,N)=>{let b=e.information[N],L=b.name||n.states[b.entity]?.attributes.friendly_name||b.entity;j(u.description,L);let w=ja(u,n,b,b.precision??g),E=[u.value.textContent,w].filter(Boolean).join(" ");Pa(u.action,n,t.host,b.entity,b.tap_action,L,E)}),hn(a.sections,e,n,t.host)}var Ns=pn+`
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
`,Ia=new WeakMap,Ra="mdi:format-list-bulleted";function Ts(t,e){let n=x("style");n.textContent=Ns;let i=x("ha-card");t.replaceChildren(n,i);let a=x("header","details-heading",i),r=x("span","details-icon",a),o=U(Ra);r.append(o);let s=x("h2","details-name",a),l=mn(i,e.sections??[]);return{config:e,card:i,icon:r,glyph:o,name:s,sections:l}}function Ba(t,e,n,i){let a=Ia.get(t);(!a||a.config!==i)&&(a=Ts(t,i),Ia.set(t,a));let r=(n.language||n.locale?.language||"").startsWith("fr");j(a.name,e.name||(r?"Détails":"Details")),a.glyph.icon=e.icon||Ra,a.card.style.setProperty("--tone",H(e.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let o=ut(n,e);o&&a.icon.append(o),hn(a.sections,e,n,t.host)}var Ps=`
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
`,Da=new WeakMap;function St(t,e){let n=document.createElement(t);return n.className=e,t==="button"&&(n.type="button"),n}function js(t){let e=Da.get(t);if(e?.card.parentNode===t)return e;let n=document.createElement("style");n.textContent=Ps;let i=St("ha-card","square"),a=St("button","surface"),r=St("div","body"),o=St("span","main-icon"),s=St("div","title"),l=St("button","value"),c=St("span","number"),d=St("span","unit");l.append(c,d);let h=St("button","secondary"),p=St("span","art");p.setAttribute("aria-hidden","true");let m=St("div","footer"),y=St("div","buttons"),g=St("span","alert");m.append(h,y),r.append(o,s,l,p,m),i.append(a,r,g),t.replaceChildren(n,i);let f={card:i,body:r,surface:a,icon:o,title:s,value:l,number:c,unit:d,secondary:h,art:p,buttons:y,alert:g,subViews:new Map};return Da.set(t,f),f}function fn(t,e){let n=e==null?"":String(e);t.textContent!==n&&(t.textContent=n)}function Fs(t,e,n){if(t._signatureText===e&&t._signatureBold===n)return;t._signatureText=e,t._signatureBold=n;let a=(n?String(e).split(/(\*\*[^*\n]+\*\*)/g):[String(e)]).map((r,o)=>{if(o%2===0)return document.createTextNode(r);let s=document.createElement("strong");return s.textContent=r.slice(2,-2),s});t.replaceChildren(...a)}function pi(t,e,n,i){let a=JSON.stringify([n,i.icon,i.image,i.illustration,e.themes?.darkMode,e.states?.[n]?.attributes?.entity_picture,e.states?.[n]?.attributes?.icon,!!e.states?.[n]]);t._signatureArt!==a&&(t.replaceChildren(Bt(e,n,i)),t._signatureArt=a);let r=t.firstElementChild;return r?.localName==="ha-state-icon"&&(r.hass=e,r.stateObj=e.states?.[n]),r}function Is(t){return(t.sub_buttons??[]).flatMap((e,n)=>e?[{...e,entity:e.entity||t.entity,index:n}]:[])}function Rs(t,e){if(t.auto_height||t.controls==="measure"||e.length!==1)return!1;let[n]=e,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function Bs(t){return t.type==="switch"&&!t.tap_action?{...t,tap_action:{action:"toggle"}}:t}function Ds(t,e,n,i){let{buttons:a,card:r,subViews:o}=t,s=Is(n),l=s.filter(m=>Pt(i,m.visibility,m.entity)),c=new Set(l.map(m=>m.index));for(let[m,y]of o)c.has(m)||(y.element.remove(),o.delete(m));let d=null;for(let m of l){let y=o.get(m.index);if(!y){let N=St("button","sub"),b=St("span","sub-icon"),L=St("span","sub-label"),w=St("span","sub-alert");N.append(b,L,w),y={element:N,icon:b,label:L,badge:w},o.set(m.index,y)}let{element:g,icon:f,label:v,badge:_}=y;g.dataset.position=String(m.index+1),g.dataset.pinIndex=String(m.index+1),(g.previousElementSibling!==d||g.parentNode!==a)&&a.insertBefore(g,d?d.nextElementSibling:a.firstElementChild),d=g;let A=i.states?.[m.entity],M=m.type==="switch",S=m.name??A?.attributes?.friendly_name??m.entity??"",C=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&C.push(S),(m.show_state||m.attribute)&&C.push(Ut(i,m.entity,m));let z=C.join(" · ");fn(v,z),v.hidden=!z||M,g.setAttribute("aria-label",[S,...C.filter(N=>N!==S)].filter(Boolean).join(" · ")),g.title=g.getAttribute("aria-label"),g.classList.toggle("switch",M),M?(g.setAttribute("role","switch"),g.setAttribute("aria-checked",["on","locked","open"].includes(A?.state)?"true":"false")):(g.removeAttribute("role"),g.removeAttribute("aria-checked")),f.hidden=m.show_icon===!1||M,f.hidden||pi(f,i,m.entity,{icon:m.icon}),jt(g,{...m,color:m.color??n.color},i,m.entity);let u=ut(i,n,m.entity?[m.entity]:[]);_.replaceChildren(...u?[u]:[]),Q(g,i,e.host,m.entity,Bs(m))}a.toggleAttribute("hidden",l.length===0);let h=n.controls==="measure",p=Rs(n,s);a.classList.toggle("measure",h),a.classList.toggle("corner",p),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",p&&l.length>0)}var qa={tap_action:{action:"more-info"}};function Oa(t,e,n){let i=js(t),{card:a,surface:r,icon:o,title:s,value:l,number:c,unit:d,secondary:h,art:p,alert:m}=i,y=e.entity,g=n.states?.[y],f=e.name??g?.attributes?.friendly_name??y??"",v=qt(n,e.secondary,y),_=v.text.trim()!=="",A=e.state==null?Tt(n,y,e.attribute,e.precision):{value:String(e.state),unit:"",text:String(e.state)},M=A.unit,S=e.illustration||e.image,C=!1;if(S){let E=pi(p,n,y,e);C=!!E&&(E.localName==="img"||!!E.querySelector("img"))}p.toggleAttribute("hidden",!C),o.toggleAttribute("hidden",e.show_icon===!1||e.show_icon!==!0&&!!S),o.hidden||(pi(o,n,y,{icon:e.icon}),jt(o,e,n,y)),a.classList.toggle("no-icon",o.hidden),a.classList.toggle("illustrated",C),a.classList.toggle("art-centered",C&&e.art_align==="center"),a.classList.toggle("card-action-only",e.card_only_action===!0);let z=O(e.progress_max);a.toggleAttribute("data-progress",z>0),z>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(O(g?.state)??0)*100/z))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",e.auto_height===!0),a.classList.toggle("no-hover",e.hover===!1),a.classList.toggle("multiline",e.multiline===!0),a.classList.toggle("tint",String(e.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",e.center_value_without_secondary===!0&&!_&&!e.auto_height&&!C&&e.controls!=="measure"),a.style.setProperty("--dp-accent",H(e.color));let u=H(e.border_color,"");a.style.boxShadow=u?"inset 0 0 0 2px "+u:"",fn(s,f),s.toggleAttribute("hidden",e.show_name===!1),s.title!==f&&(s.title=f),fn(c,A.value),fn(d,M),l.toggleAttribute("hidden",e.show_state===!1||A.value==="");let N=[A.value,M].filter(Boolean).join(" ");l.title!==N&&(l.title=N);let b=[f,N].filter(Boolean).join(" · ");l.ariaLabel!==b&&(l.ariaLabel=b),l.disabled=e.card_only_action===!0,Q(l,n,t.host,y,qa),h.toggleAttribute("hidden",!_),Fs(h,v.text,e.secondary_bold===!0),h.title!==v.text&&(h.title=v.text),h.toggleAttribute("disabled",!v.entity||e.card_only_action===!0),h.style.pointerEvents=v.entity?"":"none",v.entity&&Q(h,n,t.host,v.entity,qa),r.ariaLabel!==f&&(r.ariaLabel=f),Q(r,n,t.host,y,e),Ds(i,t,e,n);let L=mt(e),w=ut(n,e,L);m.classList.toggle("on-icon",!o.hidden),m.replaceChildren(...w?[w]:[]),_t(a,n,e,L)}function gn(t,e=Date.now()){let n=t?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=t.state==="playing"&&Number.isFinite(a),o=Math.min(i??1/0,n.media_position+(r?Math.max(0,e-a)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||o<i)}}function $t(t){let e=Math.floor(t/3600),n=Math.floor(t/60)%60;return(e?e+":"+String(n).padStart(2,"0"):String(n))+":"+String(t%60).padStart(2,"0")}var Le=new WeakMap,It={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},bn=new Set(["off","standby"]),Ha=new Set(["switch","light","input_boolean","fan","remote"]),Wa={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},qs=`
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
`;function xn(t){return!!t&&!["unknown","unavailable"].includes(t.state)}function Jt(t,e){return(Number(t?.attributes?.supported_features)&e)!==0}function Os(t,e){if(t.control&&t.control!=="auto")return t.control;let n=t.entity.split(".")[0];if(Ha.has(n))return"power";if(n!=="media_player")return"none";let i=e?.attributes?.device_class;return i==="receiver"&&Jt(e,It.volume)?"volume":["tv","projector"].includes(i)&&Jt(e,It.turn_on|It.turn_off)?"power":Jt(e,It.play|It.pause)?"play_pause":Jt(e,It.volume)?"volume":Jt(e,It.turn_on|It.turn_off)?"power":"none"}function Ka(t,e,n){if(!xn(e))return;let i=t.entity.split(".")[0],a=bn.has(e.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(Ha.has(i)||i==="media_player"&&Jt(e,It[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&Jt(e,It.volume))return"media_player.volume_set";if(n==="play_pause"){let r=e.state==="playing"||e.state==="buffering";if(Jt(e,r?It.pause:It.play))return r?"media_player.media_pause":"media_player.media_play"}}}function Ua(t,e,n){return t.secondary!=null||!t.entity.startsWith("media_player.")||!xn(e)||bn.has(e.state)||!e.attributes.media_title||n==="volume"&&e.attributes.source?null:gn(e)}function Ws(t,e,n,i,a=Ua(e,n,i)){if(e.secondary===!1)return"";if(e.secondary!=null)return qt(t,e.secondary,e.entity).text;if(!xn(n))return Nt(t,e.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:e.entity.startsWith("media_player.")&&!bn.has(n.state)&&r.media_title?a?r.media_title+" · "+$t(a.position):r.media_title:Nt(t,e.entity)}function Ja(t){let{hass:e,item:n,entity:i,mode:a}=t.current,r=Ua(n,i,a);t.ticking=!!r?.ticking;let o=Ws(e,n,i,a,null),s=r?" · "+$t(r.position):"";if(t.detail.classList.toggle("with-clock",!!r),t.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),d=" · "+$t(c);t.clock.dataset.reserve!==d&&(t.clock.dataset.reserve=d)}j(t.detailLabel,o),j(t.clockValue,s);let l=[t.name.textContent,o+s].filter(Boolean).join(" · ");t.main.title!==l&&(t.main.title=l)}function Ga(t){let e=!document.hidden&&Array.from(t.rows.values()).some(n=>n.ticking);e&&!t.clock?t.clock=setInterval(t.tick,1e3):!e&&t.clock&&(clearInterval(t.clock),t.clock=void 0)}var mi=t=>t==null||t==="none"||t.action==="none";function Va(t,e){let{current:n,host:i}=t,a=Ka(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:e/100}),ft(n.hass,i,n.item.entity,r,e==null?t.command:t.input)}function Vs(t){let e=x("article","activity"),n=x("button","main"),i=x("span","art"),a=x("span","copy"),r=x("span","name"),o=x("span","detail"),s=x("span","detail-label",o),l=x("span","detail-clock",o),c=x("span","clock-value",l);a.append(r,o),n.append(i,a);let d=x("button","command"),h=U("mdi:power");d.append(h);let p=x("label","volume"),m=x("input","level"),y=x("output","percentage");m.type="range",m.min=0,m.max=100,m.step=1,y.setAttribute("aria-hidden","true"),p.append(m,y),e.append(n,d,p);let g={el:e,host:t,main:n,art:i,name:r,detail:o,detailLabel:s,clock:l,clockValue:c,command:d,glyph:h,volume:p,input:m,output:y};d.addEventListener("click",()=>Va(g)),m.addEventListener("pointerdown",()=>{clearTimeout(g.reconcile),g.dragging=!0});for(let f of["pointerup","pointercancel","lostpointercapture","blur"])m.addEventListener(f,()=>{g.dragging=!1});return m.addEventListener("input",()=>{y.textContent=m.value+" %"}),m.addEventListener("change",()=>{Va(g,Number(m.value)),clearTimeout(g.reconcile),g.reconcile=setTimeout(()=>{!g.dragging&&g.el.isConnected&&g.serverLevel!=null&&(m.value=String(g.serverLevel),y.textContent=g.serverLevel+" %")},2e3)}),g}function $s(t,e,n,i,a){let r=t.current?.hass,o=t.policyParent!==n||t.policyItem!==e;if(!o&&r&&r.connection===i.connection&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&t.ids.every(m=>r.states?.[m]===i.states?.[m])&&t.alertSensors.every(m=>r.states?.[m]===i.states?.[m]))return;let s=i.states?.[e.entity],l=Os(e,s);t.current={hass:i,item:e,entity:s,mode:l};let c=e.name??s?.attributes?.friendly_name??e.entity;t.el.classList.toggle("media",e.entity.startsWith("media_player.")),t.el.setAttribute("aria-label",c),t.name.textContent=c,Ja(t),t.main.disabled=e.tap_action!=null&&mi(e.tap_action)&&mi(e.hold_action)&&mi(e.double_tap_action),Q(t.main,i,t.host,e.entity,e);let d=JSON.stringify([e.entity,e.illustration||e.image,e.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(t.artKey!==d){let m=Bt(i,e.entity,e);t.artwork?t.artwork.replaceWith(m):t.art.append(m),t.artwork=m,t.artKey=d}else t.artwork.localName==="ha-state-icon"&&(t.artwork.hass=i,t.artwork.stateObj=s);o&&(t.policyParent=n,t.policyItem=e,t.policy={alert_manager:ze(n.alert_manager,e.alert_manager)},t.alertSensors=Ke(t.policy),t.ids=mt(e));let h=t.alertSensors.map(m=>i.states?.[m]);if(o||t.lang!==a||h.some((m,y)=>t.sources[y]!==m)){let m=ut(i,t.policy,t.ids);t.badge?.remove(),m&&t.art.append(m),t.badge=m,t.sources=h,t.lang=a,_t(t.el,i,t.policy,t.ids)}let p=Ka(e,s,l);if(t.command.hidden=!["power","play_pause"].includes(l),t.volume.hidden=l!=="volume",!t.command.hidden){let m=["playing","buffering"].includes(s?.state),y=xn(s)&&!bn.has(s.state);t.glyph.icon=l==="power"?"mdi:power":m?"mdi:pause":"mdi:play",t.command.dataset.mode=l,t.command.disabled=!p;let g=l==="power"?a[y?5:4]:a[m?7:6];t.command.title=g+" · "+c,t.command.setAttribute("aria-label",t.command.title),l==="power"?t.command.setAttribute("aria-pressed",String(y)):t.command.removeAttribute("aria-pressed")}if(l==="volume"){let m=s?.attributes?.volume_level,y=typeof m=="number"&&Number.isFinite(m),g=y?Math.round(Math.max(0,Math.min(1,m))*100):null;t.input.disabled=!p||!y,t.input.setAttribute("aria-label",a[8]+" · "+c);let f=g!==t.serverLevel;t.serverLevel=g,!t.dragging&&f&&(t.input.value=String(g??0),t.output.textContent=y?g+" %":"—")}}function hi(t){let{rail:e,prev:n,next:i}=t,a=e.scrollWidth>t.frame.clientWidth+1,r=Math.abs(e.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=e.scrollWidth-e.clientWidth-1}function $a(t,e){let{rail:n}=t,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),o=e>0?r.find(s=>s>1):r.findLast(s=>s<-1);n.scrollBy({left:(o??e*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Hs(t){let e=document.createElement("style");e.textContent=qs;let n=x("div","carousel"),i=x("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=x("button","step"),r=x("button","step"),o=x("div","empty");a.append(U("mdi:chevron-left")),r.append(U("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,o),t.replaceChildren(e,n);let s={root:t,frame:n,rail:i,prev:a,next:r,empty:o,rows:new Map,subscriptions:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),s.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",s.onTab,!0),a.addEventListener("click",()=>$a(s,-1)),r.addEventListener("click",()=>$a(s,1)),i.addEventListener("scroll",()=>hi(s),{passive:!0}),s.tick=()=>{if(!document.hidden)for(let l of s.rows.values())l.ticking&&Ja(l);Ga(s)},document.addEventListener("visibilitychange",s.tick),s.observer=new ResizeObserver(()=>{s.navigationFrame=requestAnimationFrame(()=>hi(s))}),s.observer.observe(i),Le.set(t,s),s}function Ya(t){for(let e of t.subscriptions.values())e.disposed=!0,e.stop?.();t.subscriptions.clear()}function Ks(t,e,n){if(t.config===e&&t.connection===n.connection)return;t.connection!==n.connection&&Ya(t);let i=new Map;t.itemRules=new WeakMap,t.config=e,t.connection=n.connection;function a(){t.refreshPending||(t.refreshPending=!0,queueMicrotask(()=>{t.refreshPending=!1,Le.get(t.root)===t&&fi(t.root,t.config,t.hass)}))}function r(o,s,l){if(!o||o.enabled===!1)return;let c=o.condition==="screen"&&typeof o.media_query=="string",d=re(o)&&n.connection?.subscribeMessage;if(!c&&!d){Array.isArray(o.conditions)&&o.conditions.forEach(g=>r(g,s,l));return}let h=c?o:oe(o,s.entity),p=JSON.stringify(h),m=i.get(p)??t.subscriptions.get(p),y=m??{};if(i.set(p,y),l.set(o,y),!m)if(c){let g=matchMedia(o.media_query);g.addEventListener("change",a),y.stop=()=>g.removeEventListener("change",a)}else n.connection.subscribeMessage(g=>{if(y.disposed)return;let f=typeof g.result=="boolean"?g.result:void 0;y.result!==f&&(y.result=f,a())},{type:"subscribe_condition",condition:h}).then(g=>{if(y.disposed)return g();y.stop=g}).catch(()=>{})}for(let o of e.items??[])if(Array.isArray(o?.visibility)){let s=new Map;t.itemRules.set(o,s),o.visibility.forEach(l=>r(l,o,s))}for(let[o,s]of t.subscriptions)i.has(o)||(s.disposed=!0,s.stop?.());t.subscriptions=i}function Xa(t){let e=Le.get(t);if(e){Le.delete(t),Ya(e),e.observer.disconnect(),cancelAnimationFrame(e.navigationFrame),document.removeEventListener("keydown",e.onTab,!0),document.removeEventListener("visibilitychange",e.tick),clearInterval(e.clock);for(let n of e.rows.values())clearTimeout(n.reconcile);Qt(e,!0)}}function fi(t,e,n){let i=Le.get(t)??Hs(t);i.hass=n,Ks(i,e,n);let a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=Wa[a]??Wa.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",e.name??r[0]);let o=new Map;for(let[c,d]of(e.items??[]).entries())typeof d?.entity=="string"&&Pt(n,d.visibility,d.entity,h=>i.itemRules.get(d)?.get(h)?.result)&&o.set(c,d);for(let[c,d]of i.rows)o.has(c)||(clearTimeout(d.reconcile),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let s=null;for(let[c,d]of o){let h=i.rows.get(c);h||(h=Vs(t.host),h.el.dataset.pinIndex=String(c+1),i.rows.set(c,h),i.observer.observe(h.el),i.rail.insertBefore(h.el,s?s.nextElementSibling:i.rail.firstElementChild)),$s(h,d,e,n,r),s=h.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=r[1];let l=!o.size&&e.hide_empty===!0&&!t.host.editMode&&!t.host.preview;Qt(i,!l),hi(i),Ga(i)}var Za=new WeakMap,yn=new WeakMap,Us=6e4,Js=1024,Gs=new Set(["tap_action","hold_action","double_tap_action","visibility","alert_manager","pin","reactions"]),Ys=t=>typeof t=="string"&&/{[{%#]/.test(t);function Qa(t){let e=At(t)==="flow",n=[];function i(a,r,o){if(Ys(a))n.push({path:r,template:a,entity:o});else if(a&&typeof a=="object"){let s=e&&r.at(-2)==="slots"?a.primary:null,l=typeof s=="string"&&s.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],c=a.entity||l||o;for(let[d,h]of Object.entries(a))d!=="entity"&&!Gs.has(d)&&i(h,[...r,d],c)}}return i(t,[],t.entity),n}function Xs(t,e,n){let i=Za.get(t);i||Za.set(t,i=new Map);let a=JSON.stringify([e.template,e.entity||""]),r=i.get(a);if(!r){let o=yn.get(t)?.get(a);yn.get(t)?.delete(a),r={listeners:new Set,value:o?.expires>Date.now()?o.value:""},i.set(a,r);let s={type:"render_template",template:e.template,strict:!1,report_errors:!0};e.entity&&(s.variables={entity:e.entity,config:{entity:e.entity}}),r.subscription=Promise.resolve().then(()=>t.subscribeMessage(l=>{if(!r.listeners.size)return;r.received=!l.error;let c=l.error?"":l.result??"";if(c!==r.value){r.value=c;for(let d of r.listeners)d(c)}},s)).catch(()=>{})}return r.listeners.add(n),n(r.value),()=>{if(r.listeners.delete(n),!r.listeners.size){if(i.delete(a),r.received){let o=yn.get(t);o||yn.set(t,o=new Map),o.set(a,{value:r.value,expires:Date.now()+Us}),o.size>Js&&o.delete(o.keys().next().value)}r.subscription.then(o=>o?.()).catch(()=>{})}}}function tr(t,e,n,i){if(!e.length)return{config:t,dispose(){}};let a=structuredClone(t),r=[];for(let o of e){let s=o.path.slice(0,-1).reduce((h,p)=>h[p],a),l=o.path.at(-1),c=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),h=>h[1]||h[2]))],d=l==="secondary"&&c.length===1;s[l]=d?{text:"",entity:c[0]}:"",n?.subscribeMessage&&r.push(Xs(n,o,h=>{(d?s[l].text:s[l])!==h&&(s[l]=d?{text:h,entity:c[0]}:h,i())}))}return{config:a,dispose(){for(let o of r)o()}}}var vn=new Map,gi=36e5,Zs=24*gi;function Ne(t,e,n=0){let i=vn.get(e);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},vn.size>=32&&vn.clear(),vn.set(e,i));let a=l=>{let c=i.formatter.formatToParts(l),d=h=>Number(c.find(p=>p.type===h).value);return Date.UTC(d("year"),d("month")-1,d("day"))},r=a(t)+n*Zs;if(i.dates.has(r))return i.dates.get(r);let o=(r-36*gi)/1e3,s=(r+36*gi)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);a(l*1e3)<r?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,s*1e3),s*1e3}var er=new WeakMap;function nr(t,e,n,i=Date.now()){let a=[...new Set(e)].sort();if(!a.length||a.length>16||typeof t?.callWS!="function")return Promise.resolve(null);let r;try{r=Ne(i,n)}catch{return Promise.resolve(null)}let o=t.connection||t,s=er.get(o);s||er.set(o,s=new Map);let l=JSON.stringify([t.user?.id,n,r,a]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let d={at:i,pending:!0},h={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>t.callWS(h)).then(p=>{let m=new Map;for(let y of a){let g=null;for(let f of Array.isArray(p?.[y])?p[y]:[]){let v=new Date(f.start).getTime();v>=r&&v<i&&Number.isFinite(f.change)&&(g=(g??0)+f.change)}m.set(y,g)}return m}).catch(()=>null).finally(()=>{d.pending=!1}),s.set(l,d),d.promise}function bi(t){return!Array.isArray(t)||!t.every(e=>typeof e=="string"&&e.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(e))?null:[...new Set(t)]}function he(t){if(!t)return null;let e=bi(t.statistic_ids),n=bi(t.subtract_statistic_ids??[]),i=bi(t.part_statistic_ids??[]),a=t.operation??"sum",r=t.factor??1;if(!e?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(s=>e.includes(s))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(s=>!e.includes(s)):i.length))return null;let o=[...new Set([...e,...n,...i])];return o.length>16?null:{total:e,subtract:n,part:i,operation:a,ids:o,factor:t.negate===!0?-r:r}}function xi(t,e){if(!t||!e||t.ids.some(r=>!Number.isFinite(e.get(r))))return null;let n=r=>r.reduce((o,s)=>o+e.get(s),0),i=n(t.total)-n(t.subtract);if(t.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(t.part)/i)))}let a=i*t.factor;return Number.isFinite(a)?a:null}var ir=`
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
${le}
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

`;var Te=new WeakMap,te={action:"more-info"},Ht={action:"none"},yi=t=>t===!0||t==="true",Qs=t=>["off","idle","standby","closed","unknown","unavailable"].includes(t),wn=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t);function rr(t,e,n){if(e=String(e??""),!(t._value===e&&t._bold===n)){if(t._value=e,t._bold=n,!n){j(t,e);return}t.replaceChildren(...e.split(/\*\*(.+?)\*\*/g).map((i,a)=>{if(!(a%2))return document.createTextNode(i);let r=x("strong");return r.textContent=i,r}))}}function ge(t,e,n,i,a){let r=i?.tap_action??a;t.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,Q(t,e.hass,e.root.host,n,{...i,tap_action:r||Ht})}function Pe(t){return(t.sub_buttons??[]).flatMap((e,n)=>e?[{...e,entity:be(e)?e.entity:e.entity||t.entity,index:n+1}]:[])}function ee(t,e){return String(t?.css_class||"").split(/\s+/).includes(e)}var _n={temperature_entity:"room-temperature",humidity_entity:"room-humidity"},tl=Object.keys(_n);function be(t){return tl.find(e=>ee(t,_n[e]))}function or(t,e){return Pe(t).find(n=>ee(n,_n[e]))?.entity}function el(t,e){let n=Pe(t),i=n.filter(h=>Pt(e,h.visibility,h.entity)),a=!!(t.illustration||t.image);function r(h){let p=_n[h],m=i.find(g=>ee(g,p)),y=m?.entity;return y&&m?.show_state!==!1?{...m,entity:y,label:"",cls:p}:null}let o=r("temperature_entity"),s=a?null:r("humidity_entity"),l=n.some(h=>ee(h,"room-temperature")),d=(t.state!=null||t.entity&&(t.show_state??!l))&&t.show_state!==!1?{...t,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:d?[d]:[o,s].filter(Boolean),buttons:i.filter(h=>!be(h))}}function nl(t,e){let n=[];if(t.show_state!==!1&&(t.entity||t.state!=null)){let i=t.name??e.states[t.entity]?.attributes.friendly_name,a=t.show_name!==!1&&(t.variant==="strip"||t.title&&t.title!==i);n.push({...t,label:a?i:"",icon:t.metric_icon,primary:!0,slot:1,tap_action:t.value_tap_action})}for(let[i,a]of(Array.isArray(t.information)?t.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||yi(a.enabled))&&Pt(e,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function sr(t,e){let n=t.states[e.entity],i=n?.attributes||{},a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=e.state??(a&&(i.media_title||i.app_name)||Nt(t,e.entity)),o=[a&&(i.media_artist||i.media_series_title),i.source,qt(t,e.secondary,e.entity).text],s=new Set([String(r).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||s.has(d)?!1:(s.add(d),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function vi(t,e,n,i){let a=e.states[n],r=JSON.stringify([n,i.icon,i.image,i.illustration,e.themes?.darkMode,a?.attributes?.icon,a?.attributes?.entity_picture]);r!==t._artKey&&(t._artKey=r,t.replaceChildren(Bt(e,n,i))),t.firstChild?.localName==="ha-state-icon"&&(t.firstChild.hass=e,t.firstChild.stateObj=a)}function il(t){let e=x("style");e.textContent=ir;let n=x("ha-card"),i=x("button","surface",n),a=x("div","body",n),r=x("div","header",a),o=x("div","glyph",r),s=x("div","name",r),l=x("span","title-detail",r),c=x("div","metrics",a),d=x("button","detail",a),h=x("div","art",a),p=x("div","art-inner",h),m=x("button","art-trigger",h),y=x("div","badges",r),g=x("div","alert",a),f=x("div","footer",n),v=x("div","commands",f),_=x("div","native",f),A=x("div","progress",n),M=x("span","elapsed",A),S=x("progress","",A),C=x("span","total",A),z={root:t,card:n,surface:i,body:a,header:r,glyph:o,name:s,titleDetail:l,metrics:c,detail:d,artwork:h,artInner:p,artButton:m,badges:y,alert:g,footer:f,commands:v,native:_,progress:A,elapsed:M,bar:S,total:C,rows:new Map,subs:new Map};return t.replaceChildren(e,n),Te.set(t,z),z}function lr(t,e,n,i){let a=Te.get(t);(!a||a.card.parentNode!==t)&&(kn(t),a=il(t)),a.config=e,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!e.multiline),r.classList.toggle("no-hover",e.hover===!1),r.style.setProperty("--accent",H(e.color));let o=H(e.border_color,"");r.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";yi(e.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",s||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=mt(e),c=ut(n,e,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),_t(r,n,e,l),ge(a.surface,a,e.entity,e,wn(e.entity)?te:Ht),a.surface.setAttribute("aria-label",e.title||e.name||n.states[e.entity]?.attributes.friendly_name||e.entity||"Signature"),a}function cr(t,e,n){let{config:i,hass:a}=t;j(t.name,e),j(t.titleDetail,i.title_detail??""),t.titleDetail.hidden=!i.title_detail,t.glyph.hidden=!n,n&&(vi(t.glyph,a,i.entity,{icon:i.icon}),jt(t.glyph,i,a,i.entity)),t.header.hidden=!e&&!n&&t.badges.hidden}function dr(t,e,n){let{hass:i,config:a}=t;if(n){vi(t.artInner,i,a.entity,e);let s=t.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}t.artwork.hidden=!n,t.body.classList.toggle("has-art",!!n);let r=O(e?.illustration?.width_ratio);t.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let o=n?t.body:t.header;return t.badges.parentNode!==o&&o.append(t.badges),!!n}function al(t){let e=x("div","metric"),n=x("div","label",e),i=x("button","value",e),a=x("span","metric-icon",i),r=t.cls==="room-temperature"?x("span","temperature-reading",i):i,o=x("span","number",r),s=x("span","unit",r),l=x("button","detail",e),c=x("div","inline-commands",e);return{el:e,label:n,value:i,glyph:a,number:o,unit:s,detail:l,inline:c}}function rl(t,e){let n=String(t??"").trim();if(e)return{value:n,unit:e};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function ar(t,e,n){if(n===null)return{value:"—",unit:""};let i=Math.max(0,Math.min(6,Math.trunc(O(e.decimals)??2))),a=Math.abs(n)<.5/10**i?0:n;return{value:new Intl.NumberFormat(t.locale?.language||t.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(a),unit:e.unit||""}}function fe(t,e,n,i){let{hass:a}=e,r;n.statistics?r=ar(a,n.statistics,xi(he(n.statistics),i)):r=n.state!=null?rl(n.state,n.unit):Tt(a,n.entity,n.attribute,n.precision);let o=n.unit??r.unit,s=o;if(n.cls==="room-temperature"){let d=r.text??n.state;o&&(s=typeof d=="string"&&d.startsWith(r.value)&&d.endsWith(o)?d.slice(r.value.length):" "+o),t.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}j(t.number,r.value),j(t.unit,s),t.unit.hidden=!s;let l=n.tap_action??(wn(n.entity)?te:Ht);ge(t.value,e,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(wn(n.entity)?te:Ht)},l),t.value.setAttribute("aria-label",[n.label,r.value,o].filter(Boolean).join(" "));let c=qt(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=ar(a,n.secondary_statistics,xi(he(n.secondary_statistics),t.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}rr(t.detail,c.text,e.config.secondary_bold),t.detail.hidden=!c.text,ge(t.detail,e,c.entity||n.entity,{},c.entity?te:l),n.index?(t.value.dataset.pinIndex=n.index,t.detail.dataset.pinIndex=n.index):(delete t.value.dataset.pinIndex,delete t.detail.dataset.pinIndex)}function wi(t,e,n){let{hass:i}=e;if(t.el.className="metric "+(n.cls||""),j(t.label,n.label),t.label.hidden=!n.label,t.glyph.hidden=!n.icon,n.icon&&(t.glyph._icon!==n.icon&&(t.glyph._icon=n.icon,t.glyph.replaceChildren(U(n.icon))),jt(t.glyph,{...n,show_background:!1},i,n.entity)),t.item=n,!n.statistics){t.request=null,fe(t,e,n,null);return}let a=he(n.statistics),r=he(n.secondary_statistics);if(!a){t.request=null,fe(t,e,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...a.ids,...r?.ids||[]])];t.secondaryValid=!!r&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=t.secondaryValid?s:a.ids,c=Date.now(),d;try{d=Ne(c,o)}catch{t.request=null,fe(t,e,n,null);return}let h=JSON.stringify([i.user?.id,o,d,l]),p=i.connection||i;if((t.statisticsKey!==h||t.connection!==p)&&(t.statisticsKey=h,t.connection=p,t.changes=null),document.hidden){fe(t,e,n,t.changes);return}let m=nr(i,l,o,c);t.request!==m&&(t.request=m,m.then(y=>{if(!(t.request!==m||!t.el.isConnected||Te.get(e.root)!==e)){if(Ne(Date.now(),o)!==d){wi(t,e,t.item);return}t.changes=y,fe(t,e,t.item,y)}})),fe(t,e,n,t.changes)}function ol(t){let e=[...t.rows.values()].some(n=>he(n.item?.statistics));e!==!!t.refreshStatistics&&(e?(t.refreshStatistics=()=>{if(clearTimeout(t.statisticsTimer),!document.hidden){for(let n of t.rows.values())n.item.statistics&&wi(n,t,n.item);t.statisticsTimer=setTimeout(t.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",t.refreshStatistics),document.hidden||(t.statisticsTimer=setTimeout(t.refreshStatistics,6e4-Date.now()%6e4+10))):ur(t))}function ur(t){clearTimeout(t.statisticsTimer),t.refreshStatistics&&document.removeEventListener("visibilitychange",t.refreshStatistics),t.refreshStatistics=null}function pr(t,e,n){t.children[n]!==e&&t.insertBefore(e,t.children[n]||null)}function mr(t,e){let n=new Set;e.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let o=t.rows.get(r);o||t.rows.set(r,o=al(i)),pr(t.metrics,o.el,a),wi(o,t,i)});for(let[i,a]of t.rows)n.has(i)||(a.request=null,a.el.remove(),t.rows.delete(i));ol(t),t.metrics.hidden=e.length===0}function sl(t,e){let n=e.type==="select";if(n)return{...Kt(t.root.host),selector:n};let i=x("button","sub"),a=x("span","glyph",i),r=x("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function ll(t,e,n){let{hass:i}=e,a=t.el,r=i.states[n.entity],o=n.name??r?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(t.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",o||"Commande"),a.title=o,t.selector){t.update(i,n.entity,o,s,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!Qs(r.state):yi(n.active),c=n.type==="badge"||ee(n,"room-status"),d=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",d),d==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let h=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&h.push(o),!c&&(n.show_state||n.attribute)&&h.push(Ut(i,n.entity,n)),j(t.caption,h.join(" ")),t.caption.hidden=!h.length,t.glyph.hidden=n.show_icon===!1,vi(t.glyph,i,n.entity,{icon:n.icon});let p=l&&r?.attributes?.rgb_color,m=Array.isArray(p)&&p.length===3&&p.every(Number.isFinite)?"rgb("+p.join(",")+")":void 0,y=n.color||m||(l?e.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",H(y)),jt(t.glyph,{...n,color:y,show_background:!c&&n.show_background!==!1},i,n.entity);let g=H(n.icon_outline_color,"");t.glyph.style.webkitTextStroke=g?"1.5px "+g:"";let f=d==="switch"?{action:"toggle"}:wn(n.entity)?te:Ht;ge(a,e,n.entity,n,f),s&&(a.disabled=!0),a.dataset.disabled=String(s),s&&Q(a,i,e.root.host,n.entity,{tap_action:Ht,hold_action:Ht,double_tap_action:Ht})}function hr(t,e,n){let i=new Set,a=new Map;for(let r of e){let o=n(r,a);if(!o)continue;let s=r.index;i.add(s);let l=t.subs.get(s),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=sl(t,r),t.subs.set(s,l));let d=a.get(o)||0;pr(o,l.el,d),ll(l,t,r),a.set(o,d+1)}for(let[r,o]of t.subs)i.has(r)||(o.el.remove(),t.subs.delete(r));return t.commands.hidden=!a.get(t.commands),t.badges.hidden=!a.get(t.badges),a}function fr(t,e){let n=t.config,i=e?JSON.stringify([n.entity,n.hide]):"";t.controlKey!==i&&(t.nativeControls?.dispose(),t.nativeControls=null,t.native.replaceChildren(),t.controlKey=i,e&&(t.nativeControls=Xe(t.native,{entity:n.entity,controls:"media",hide:n.hide},t.root.host))),t.nativeControls?.update(t.hass),e||(t.native.hidden=!0)}function _i(t,e){let n=t.config,a=e&&n.media_layout==="aligned"&&n.media_progress===!0&&sr(t.hass,n).active?gn(t.hass.states[n.entity]):null,r=a?.duration!=null?a:null,o=e?null:O(n.progress?.value);t.progress.hidden=!r&&o===null,t.elapsed.hidden=t.total.hidden=!r,r?(j(t.elapsed,$t(r.position)),j(t.total,$t(r.duration)),t.bar.max=Math.max(1,r.duration),t.bar.value=r.position,t.bar.setAttribute("aria-label",$t(r.position)+" / "+$t(r.duration))):o!==null&&(t.bar.max=100,t.bar.value=Math.max(0,Math.min(100,o)),t.bar.setAttribute("aria-label",t.bar.value+" %")),t.bar.style.accentColor=H(n.progress?.color,"var(--accent)"),r?.ticking&&!t.tick?t.tick=setInterval(()=>{t.root.host.isConnected?_i(t,!0):(clearInterval(t.tick),t.tick=null)},1e3):!r?.ticking&&t.tick&&(clearInterval(t.tick),t.tick=null)}function gr(t,e,n){let i=lr(t,e,n,"room"),a=el(e,n),r=Math.max(1,Math.min(6,Math.round(O(e.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),dr(i,e,a.illustrated&&!!(e.illustration||e.image)),i.artButton.hidden=!0,mr(i,a.metrics);let o=qt(n,e.secondary,e.entity);rr(i.detail,o.text,e.secondary_bold),i.detail.hidden=!o.text,ge(i.detail,i,o.entity,{},o.entity?te:Ht);let s=e.room_measures_position==="header"&&!a.illustrated&&!o.text&&!a.metrics.some(h=>h.cls==="state");i.metrics.classList.toggle("in-header",s),i.header.classList.toggle("with-metrics",s);let l=hr(i,a.buttons,h=>h.type==="badge"||ee(h,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(s?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(o.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,cr(i,e.name??n.states[e.entity]?.attributes.friendly_name??"",!a.illustrated&&e.show_icon!==!1),fr(i,!1),_i(i,!1)}function br(t,e,n){let i=lr(t,e,n,"panel"),a=e.entity?.startsWith("media_player."),r=!a&&e.variant==="strip"?"strip":"classic";i.card.classList.add(r),!a&&r==="classic"&&e.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",e.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=e,s;if(a){let p=["expanded","aligned"].includes(e.media_layout)?e.media_layout:"classic";i.card.classList.add(p);let m=sr(n,e),y=n.states[e.entity]?.attributes.entity_picture,g=p==="classic"||m.active;g?p==="expanded"&&(o={...e,illustration:{...typeof e.illustration=="object"?e.illustration:{image:e.illustration||e.image},media_artwork:!0}}):o={...e,icon:"mdi:speaker",illustration:{...typeof e.illustration=="object"?e.illustration:{image:e.illustration||e.image},media_artwork:!1}};let f=g&&o.illustration?.media_artwork===!0&&typeof y=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(y)&&!/[\x00-\x1f\x7f]/.test(y)?y:"";i.card.classList.toggle("art-tint",!!f),i.card.style.setProperty("--media-image",f?"url("+JSON.stringify(f)+")":"none"),s=[{entity:e.entity,state:m.title,secondary:m.detail,tap_action:e.value_tap_action,slot:1}]}else s=nl(e,n);let l=!!(o.illustration||o.image);dr(i,o,r!=="strip"&&l),i.artButton.hidden=!0,mr(i,s);let c=Pe(e).filter(p=>Pt(n,p.visibility,p.entity)),d=a&&c.find(p=>ee(p,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),ge(i.artButton,i,d.entity,d,te)):delete i.artButton.dataset.pinIndex,hr(i,c,(p,m)=>p===d&&!i.artwork.hidden?null:p.type==="badge"?i.badges:(m.get(i.commands)||0)<3?i.commands:null);let h=e.show_name!==!1?e.name??n.states[e.entity]?.attributes.friendly_name:"";cr(i,e.title||(r==="classic"?h:""),!1),fr(i,a),_i(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function kn(t){let e=Te.get(t);if(e){Te.delete(t),ur(e);for(let n of e.rows.values())n.request=null;clearInterval(e.tick),e.nativeControls?.dispose()}}var xr=new WeakMap;function Gt(t,e){xr.set(t,e),JSON.stringify(t.data)!==JSON.stringify(e)&&(t.data=structuredClone(e))}function xe(t){return xr.get(t)??{}}var xt=(t,e,n={text:{}})=>({fr:t,en:e,selector:n}),kt=(t,e)=>xt(t,e,{boolean:{}}),Lt=(t,e,n,i,a=1)=>xt(t,e,{number:{mode:"box",...n==null?{}:{min:n},...i==null?{}:{max:i},step:a}}),je=(t,e)=>xt(t,e,{object:{}}),Fe=(t,e)=>xt(t,e,{entity:{}}),ne=(t,e)=>xt(t,e,{text:{multiline:!0}}),Yt=(t,e,n)=>({fr:t,en:e,options:n}),vr={show_name:kt("Afficher le nom","Show name"),show_icon:kt("Afficher l’icône","Show icon"),show_background:kt("Afficher le fond","Show background"),hover:kt("Effet au survol","Hover effect"),state:ne("Valeur personnalisée ou Jinja","Custom value or Jinja"),precision:Lt("Décimales","Decimal places",0,6),fixed_precision:kt("Garder les zéros après la virgule","Keep trailing zeros"),numeric_only:kt("Afficher un tiret si la valeur est indisponible","Use a dash for unavailable readings"),icon_color:xt("Couleur de l’icône","Icon color"),background:xt("Couleur du fond","Background color"),border_color:xt("Couleur de bordure","Border color"),icon_opacity:Lt("Opacité de l’icône","Icon opacity",0,1,.05),icon_opacity_unavailable:Lt("Opacité si indisponible","Unavailable opacity",0,1,.05),opacity:Lt("Opacité","Opacity",0,1,.05),color_background:kt("Teinter le fond","Tint the background"),multiline:kt("Texte sur plusieurs lignes","Wrap text"),secondary_bold:kt("Autoriser le gras dans le texte secondaire","Allow bold secondary text"),value_background:kt("Afficher le fond de la valeur","Show value background"),name_lines:Lt("Lignes du nom","Name lines",1,2),flat_button_padding:Lt("Marge des commandes sans fond (px)","Flat control padding (px)",0,8),layout:xt("Disposition","Layout"),collapsible:kt("Section repliable","Collapsible section"),subtitle:ne("Libellé secondaire","Subtitle"),presence_indicators:kt("Afficher les avatars et leur point de présence","Show avatars and presence indicators"),commands_only:kt("Afficher uniquement les commandes","Show commands only"),sub_button_columns:Lt("Colonnes de commandes","Control columns",1,12),sub_button_layout:Yt("Disposition des boutons","Button layout",[["inline","En ligne","Inline"],["below","Sous la valeur","Below"],["responsive","Sous la valeur sur petit écran","Below on narrow screens"]]),control_layout:Yt("Disposition des commandes intégrées","Built-in control layout",[["inline","En ligne","Inline"],["stacked","Sous le titre","Below the title"]]),sub_buttons_position:Yt("Ordre des commandes","Control order",[["start","Avant les commandes intégrées","Before built-in controls"],["end","Après les commandes intégrées","After built-in controls"]]),art_align:Yt("Cadrage de l’illustration","Artwork alignment",[["default","Par défaut","Default"],["center","Centrée","Centered"]]),card_only_action:kt("Utiliser l’action de la carte entière","Use only the card action"),progress_max:Lt("Maximum de la progression","Progress maximum",.01,null,"any"),icon_rgb:kt("Reprendre la couleur de la lumière","Use the light color"),icon_rgb_outline:kt("Contour pour les couleurs peu contrastées","Outline low-contrast colors"),text_value_size:Lt("Taille de la valeur textuelle (px)","Text value size (px)",10,32),secondary_swatch_attribute:xt("Attribut de couleur du texte secondaire","Secondary color attribute"),secondary_swatch_empty_attribute:xt("Attribut signalant l’absence de couleur","Attribute signaling that the color is absent"),title:xt("Titre","Title"),title_detail:xt("Texte à côté du titre","Text next to title"),title_size:Yt("Taille du titre","Title size",[["standard","Standard","Standard"],["large","Grand adaptatif","Large adaptive"]]),light_entity:xt("Lumière (facultative)","Light (optional)",{entity:{filter:[{domain:"light"}]}}),mode_entity:Fe("Entité indiquant le mode actif","Entity indicating the active mode"),mode_state:ne("État du mode calculé en Jinja (facultatif)","Mode state computed with Jinja (optional)"),climate_controls:kt("Commandes de climatisation","Air conditioning controls"),muted:kt("Masquer le fond du panneau","Hide panel background"),metric_icon:xt("Icône de la valeur","Reading icon",{icon:{}}),value_tap_action:xt("Appui sur la valeur","Value tap",{ui_action:{}}),header_buttons:Yt("Style des boutons","Button style",[["standard","Pastilles","Pills"],["tiles","Tuiles","Tiles"]]),feedback_entity:Fe("Horodatage du retour visuel","Feedback timestamp"),feedback_seconds:Lt("Durée du retour visuel (s)","Feedback duration (s)",1),feedback_color:xt("Couleur du retour visuel","Feedback color"),badge_start:ne("Compteur à gauche","Badge at start"),badge_end:ne("Compteur à droite","Badge at end"),badge_start_color:xt("Couleur du compteur à gauche","Start badge color"),badge_end_color:xt("Couleur du compteur à droite","End badge color"),group_name:xt("Groupe de commandes","Control group"),width:Lt("Largeur (px)","Width (px)",1),active:ne("État actif ou Jinja","Active state or Jinja"),disabled:ne("Désactivation ou Jinja","Disabled state or Jinja"),selection_entity:Fe("Entité indiquant la scène active","Active scene entity"),selection_light:Fe("Lumière associée","Associated light"),light_reading:Yt("Valeur de la lumière","Light reading",[["default","État de la lumière","Light state"],["brightness","Luminosité en %","Brightness percentage"]]),enabled:kt("Activer","Enabled"),range:je("Curseur","Slider"),fill:je("Remplissage proportionnel","Proportional fill"),color_thresholds:je("Seuils de couleur","Color thresholds"),icon_actions:je("Actions de l’icône","Icon actions"),hide:je("Commandes multimédias masquées","Hidden media controls"),min:Lt("Minimum","Minimum",null,null,"any"),max:Lt("Maximum","Maximum",null,null,"any"),step:Lt("Pas","Step",1e-6,null,"any"),unit:xt("Unité","Unit"),label:xt("Libellé accessible","Accessible label"),end_value:xt("Libellé du dernier cran","Final step label"),reference_entity:Fe("Entité de référence","Reference entity"),value:Lt("Valeur","Value",null,null,"any"),transition:Yt("Transition","Transition",[["smooth","Progressive","Smooth"],["hard","Par paliers","Stepped"]]),threshold_background:kt("Teinter le fond","Tint the background")},ki=["show_icon","color","icon_color","icon_opacity","icon_opacity_unavailable"],yr=["show_name","show_state","state","image_url","hover"],cl=["attribute","precision","color_thresholds"],An=["secondary_entity","secondary_text"];function wr(t,e){switch(t){case"compact":return[...yr,...ki,...cl,...An,"icon_rgb","icon_rgb_outline","color_background","name_lines","multiline","secondary_bold","value_background","text_value_size","secondary_swatch_attribute","secondary_swatch_empty_attribute"];case"square":return[...yr,...ki,"color_thresholds",...An,"art_align","card_only_action","progress_max"];case"thermostat":case"cover":case"humidifier":return["color","icon_color"];case"room":return["image_url","border_color",...!e.illustration&&!e.image?ki:["color"]];case"panel":return e.entity?.startsWith("media_player.")?["show_name","image_url","title","color","icon_color","icon_opacity","hover",...An,"hide"]:["show_name","show_state","state","image_url","hover","color","icon_color","icon_opacity","precision","color_thresholds","title",...e.variant!=="strip"?["title_size"]:[],"title_detail","metric_icon","muted",...An];case"header":return["show_icon","color","icon_color","icon_opacity","header_buttons"];case"hue":return e.mode==="scene"?[]:e.mode==="brightness"?["color"]:e.mode==="animation"?["show_state","show_icon","color","icon_color"]:["show_state","color","icon_color"];default:return[]}}var Xt=`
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
`,_r=`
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
`;var ye={content:["Contenu","Content"],section:["Section","Section"],row:["Ligne","Row"],setpoint:["Consigne","Setpoint"],modes:["Modes","Modes"],mode:["Mode","Mode"],headerActions:["Appui sur l’en-tête","Header actions"],format:["Format de la valeur","Value format"],defaultPrecision:["Décimales par défaut","Default decimal places"],back:["Retour au contenu","Back to content"],inline:["Sur une ligne","Inline"],stacked:["En liste","List"],dial:["Cadran circulaire","Circular dial"],ruler:["Réglette","Ruler"],computed:["Calculé","Computed"],toggle:["Basculer","Toggle"],"more-info":["Plus d’informations","More info"],navigate:["Navigation","Navigate"],"perform-action":["Action personnalisée","Custom action"]},dl=["layout",[["stacked",...ye.stacked],["inline",...ye.inline]]],ul=["variant",[["ruler",...ye.ruler],["dial",...ye.dial]]],Ai=(t,e,n)=>{let i=[...t];return i[e]=n,i},Sn=class{constructor(e){this.host=e,this.route={page:"content"},this.updates=[]}get config(){return this.host._config}get sections(){return this.config.sections??[]}get modes(){return this.config.mode_buttons??[]}structure(e){let{page:n}=this.route,i=n==="content"?[this.sections.map(a=>a.items.length),this.modes.length,this.config.pin!=null,this.config.reactions!=null]:null;return JSON.stringify(["content-editor",e,this.host._language,this.route,i])}open(e,n,i){this.route=e,this.draft=void 0,i?this.host._emit(i):this.host._render();let a=this.host.shadowRoot;(Array.from(a.querySelectorAll("[data-focus]")).find(o=>o.dataset.focus===n)??a.querySelector('.content-back, .content-tabs [aria-pressed="true"]'))?.focus()}bind(e,n){let i=()=>j(e,n());this.updates.push(i)}refresh(){for(let e of this.updates)e()}build(e,n,i,a){this.updates=[],this.t=c=>ye[c]?.[this.host._language]??i(c),this.itemTitle=a;let{page:r}=this.route;e.className="content-editor",j(x("style","",e),_r);let o=x("header","content-header",e);o.append(U(n==="details"?"mdi:format-list-bulleted":"mdi:thermostat")),j(x("h2","",o),"Signature "+Ee[n][this.host._language]);let s=x("div","content-panel",e);if(r==="appearance"||r==="content"){let c=x("div","content-tabs");s.before(c);for(let d of["content","appearance"]){let h=this.host._button(c,this.t(d),()=>this.open({page:d},d));h.dataset.focus=d,h.setAttribute("aria-pressed",String(r===d))}if(r==="appearance"){let d=n==="details"?["name","icon","color","precision","alert_badge"]:["name","icon","color","icon_color","alert_badge"];this.rootForm(s,d,{precision:this.t("defaultPrecision")})}else if(n==="details"?this.detailsList(s):this.thermostatList(s),n==="thermostat"||this.config.pin!=null||this.config.reactions!=null){let d=x("div","content-list",s);n==="thermostat"&&this.link(d,this.t("headerActions"),{page:"headerActions"}),(n==="thermostat"||this.config.pin!=null)&&this.link(d,this.t("pin"),{page:"pin"}),this.config.reactions!=null&&this.link(d,this.t("reactions"),{page:"reactions"})}return}let l=this.host._button(s,this.t("back"),()=>this.open({page:"content"},this.routeKey()));switch(l.className="content-back",l.prepend(U("mdi:arrow-left")),(r==="row"||r==="mode")&&this.bind(x("span","content-path",s),()=>r==="row"?this.sectionName(this.route.section):this.t("modes")),this.bind(x("h3","content-title",s),()=>this.pageTitle()),r){case"section":this.sectionForm(s);break;case"row":this.rowForm(s);break;case"mode":this.modeForm(s);break;case"modes":this.rootForm(s,["mode_entity","mode_state"]);break;case"setpoint":this.rootForm(s,["entity",ul,"climate_controls"],{entity:"Thermostat"});break;case"headerActions":this.rootForm(s,["tap_action","hold_action","double_tap_action"]);break;case"mode_badge":{this.rootForm(s,["automation_entity"]);let c=()=>this.config.mode_badge??{};this.host._form(s,["state","tap_action"],c,d=>{let h={...this.config,mode_badge:d};Object.keys(d).length||delete h.mode_badge,this.host._emit(h)});break}case"pin":case"reactions":this.host._component(s,"signature-"+r+"-editor",r);break}}rootForm(e,n,i){this.host._form(e,n,()=>this.config,a=>this.host._emit(a),i)}routeKey({page:e,section:n,index:i}=this.route){return[e,n,i].filter(a=>a!=null).join("-")}sectionName(e){return this.itemTitle(this.sections[e],this.t("section")+" "+(e+1))}pageTitle(){let{page:e,section:n,index:i}=this.route;return e==="section"?this.sectionName(n):e==="row"?this.itemTitle(this.draft??this.sections[n].items[i]??{},this.t("newReadingRow")):e==="mode"?this.itemTitle(this.draft??this.modes[i]??{},this.t("newMode")):this.t(e)}link(e,n,i,a){let r=x("button","content-link",e);r.dataset.focus=this.routeKey(i),r.onclick=()=>this.open(i);let o=x("span","content-label",r);typeof n=="function"?this.bind(o,n):j(o,n),a&&this.bind(x("small","",r),a),r.append(U("mdi:chevron-right"))}group(e,n,i){let a=x("section","content-group",e),r=x("div","content-group-heading",a);this.bind(x("h3","",r),n);let o=x("button","content-edit-group",r);return o.dataset.focus=this.routeKey(i),o.append(U("mdi:tune-variant")),this.updates.push(()=>{let s=(this.host._language?"Edit ":"Modifier ")+n();o.title=s,o.setAttribute("aria-label",s)}),o.onclick=()=>this.open(i),x("div","content-list",a)}add(e,n,i,a){let r=this.host._button(e,this.t(n),i);r.prepend(U("mdi:plus")),r.className="content-add",r.dataset.focus=a}detailsList(e){this.sections.forEach((n,i)=>{let a=this.group(e,()=>this.sectionName(i),{page:"section",section:i});n.items.forEach((r,o)=>{this.link(a,()=>this.itemTitle(r,this.t("row")+" "+(o+1)),{page:"row",section:i,index:o},()=>{let s=this.host._hass.states?.[r.entity],l=r.unit??(!r.attribute&&s?.attributes.unit_of_measurement),c=r.precision??(l?this.config.precision??1:void 0);return[l,c==null?"":c+(this.host._language?" dp":" déc."),!l&&c==null?r.entity?r.attribute||this.t("state"):this.actionSummary(r.tap_action):""].filter(Boolean).join(" · ")})}),this.add(a,"addReadingRow",()=>this.open({page:"row",section:i,index:n.items.length}),"add-row-"+i)}),this.add(e,"addReadingSection",()=>this.open({page:"section",section:this.sections.length},void 0,{...this.config,sections:[...this.sections,{items:[]}]}),"add-section")}actionSummary(e){let n=typeof e=="string"?e:e?.action;return!n||n==="none"?"":ye[n]?this.t(n):this.t("actions")}thermostatList(e){let n=x("div","content-list",e);this.link(n,this.t("setpoint"),{page:"setpoint"},()=>this.t(this.config.variant==="dial"?"dial":"ruler")),this.link(n,this.t("mode_badge"),{page:"mode_badge"},()=>this.actionSummary(this.config.mode_badge?.tap_action)||this.itemTitle({entity:this.config.automation_entity},this.config.mode_badge?.state?this.t("computed"):""));let i=this.group(e,()=>this.t("modes"),{page:"modes"});this.modes.forEach((a,r)=>this.link(i,()=>this.itemTitle(a,this.t("mode")+" "+(r+1)),{page:"mode",index:r},()=>a.state)),this.add(i,"addMode",()=>this.open({page:"mode",index:this.modes.length}),"add-mode")}withSection(e){return{...this.config,sections:Ai(this.sections,this.route.section,e)}}sectionForm(e){let{section:n}=this.route,i=()=>this.sections[n],a=o=>{o.name||delete o.collapsible,this.host._emit(this.withSection(o))};this.host._form(e,["name",dl],i,a,{name:this.t("sectionName")});let r=x("div","",e);this.host._form(r,["collapsible"],i,a),this.updates.push(()=>{r.hidden=!i().name}),this.controls(e,()=>this.sections,n,o=>({...this.config,sections:o}),"add-section")}rowForm(e){let{section:n,index:i}=this.route,a=()=>this.sections[n],r=()=>this.draft??a().items[i]??{},o=d=>this.withSection({...a(),items:d}),s=d=>{if(!Un(d)){this.draft=d,this.host._render();return}this.draft=void 0,this.host._emit(o(Ai(a().items,i,d)))};this.host._form(e,["entity","name"],r,s);let l=x("div","",e);j(x("h4","",l),this.t("format")),this.host._form(l,["attribute","state","color"],r,s);let c=x("div","",l);this.host._form(c,["unit","precision","fixed_precision"],r,s),this.updates.push(()=>{let d=r();l.hidden=!d.entity&&!d.tap_action&&d.state==null&&!d.color&&!d.attribute,c.hidden=d.entity?.startsWith("binary_sensor.")&&!d.attribute&&d.unit==null&&d.precision==null&&!d.fixed_precision}),this.host._form(e,["tap_action"],r,s),this.controls(e,()=>a().items,i,o,"add-row-"+n)}modeForm(e){let{index:n}=this.route,i=()=>this.draft??this.modes[n]??{},a=r=>({...this.config,mode_buttons:r});this.host._form(e,["name","state","tap_action"],i,r=>{if(n===this.modes.length&&!(r.name&&r.state!=null&&r.tap_action)){this.draft=r,this.host._render();return}this.draft=void 0,this.host._emit(a(Ai(this.modes,n,r)))},{state:this.t("mode_value")}),this.controls(e,()=>this.modes,n,a,"add-mode")}controls(e,n,i,a,r){let o=x("div","content-tools",e),s=p=>{let m=[...n()],[y]=m.splice(i,1),g={...this.route};p&&(m.splice(i+p,0,y),g.page==="section"?g.section+=p:g.index+=p),this.open({page:"content"},p?this.routeKey(g):r,a(m))},l=this.host._button(o,this.t("up"),()=>s(-1),{disabled:i===0}),c=this.host._button(o,this.t("down"),()=>s(1)),d=this.host._button(o,this.t("remove"),()=>s(0)),h=this.host._button(o,this.t("cancelReading"),()=>this.open({page:"content"},r));this.updates.push(()=>{let p=n().length;l.hidden=c.hidden=d.hidden=i===p,c.disabled=i>=p-1,h.hidden=i!==p})}};var Ar={path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],mode:["Mode éclairage","Light mode"],palette:["Palette","Palette"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},kr=(t,e,n)=>[t,e,n],Cn=(...t)=>t.map(e=>Array.isArray(e)?kr(...e):kr(e,e,e)),Sr={media_layout:Cn(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:Cn(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"])};function Cr(t,e){switch(t){case"room":return["room_control_columns"];case"panel":return e.entity?.startsWith("media_player.")?e.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",Cn(["classic","Classique","Classic"],["strip","Bandeau","Strip"])],"information"];case"header":return[["variant",Cn(["page","Page","Page"],["section","Section","Section"])]];case"hue":return["mode",...e.mode==="scene"?["palette","selection_entity","selection_light"]:e.mode==="light"?["light_reading"]:[]];default:return[]}}function ve(t){if(typeof t!="string"||!/^[0-9]*$/.test(t))throw new Error("Invalid numeric PIN");let e=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(t,o=>o.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(a/2**(8*o))&255);let r=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let f=0;f<16;f++){let v=o+f*4;s[f]=i[v]<<24|i[v+1]<<16|i[v+2]<<8|i[v+3]}for(let f=16;f<64;f++){let v=s[f-15],_=s[f-2],A=r(v,7)^r(v,18)^v>>>3,M=r(_,17)^r(_,19)^_>>>10;s[f]=s[f-16]+A+s[f-7]+M>>>0}let[l,c,d,h,p,m,y,g]=n;for(let f=0;f<64;f++){let v=r(p,6)^r(p,11)^r(p,25),_=p&m^~p&y,A=g+v+_+e[f]+s[f]>>>0,M=r(l,2)^r(l,13)^r(l,22),S=l&c^l&d^c&d,C=M+S>>>0;g=y,y=m,m=p,p=h+A>>>0,h=d,d=c,c=l,l=A+C>>>0}[l,c,d,h,p,m,y,g].forEach((f,v)=>{n[v]=n[v]+f>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var pl={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function ml(t,e){let n={...t&&typeof t=="object"?t:{},...e};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=ve(String(n.code))),delete n.code,delete n.new_code,n}function Er(t,e){let n=new Map(t.map(i=>[i.value,i]));for(let i of e)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var zr=t=>Array.isArray(t)?t.map(String):[],Si=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(e){this._input&&this._value?.code_hash!==e?.code_hash&&(this._input.value=""),this._value=e,this._render()}set cardConfig(e){this._cardConfig=e,this._render()}set hass(e){this._hass=e,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let e=document.createElement("ha-form");e.computeLabel=c=>c.label,e.addEventListener("value-changed",c=>{if(c.stopPropagation(),c.target!==e)return;let d={},h=xe(e);for(let p of e.schema){let m=p.name,y=c.detail.value[m]??(p.selector.select?.multiple?[]:h[m]);JSON.stringify(y)!==JSON.stringify(h[m])&&(d[m]=y)}Object.keys(d).length&&this._emit(d)}),this._form=e;let n=document.createElement("label"),i=document.createElement("span"),a=document.createElement("input");a.type="password",a.autocomplete="new-password",a.inputMode="numeric",a.addEventListener("input",()=>this._updateCode()),n.append(i,a);let r=document.createElement("button");r.type="button",r.addEventListener("click",()=>{if(!/^[0-9]+$/.test(a.value))return;let c=ve(a.value);a.value="",this._emit({code_hash:c})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,r,o);let l=document.createElement("style");l.textContent=Xt+`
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
    `,this.shadowRoot.append(l,e,s),Object.assign(this,{_controls:s,_input:a,_inputLabel:i,_save:r,_status:o})}_emit(e){this._value=ml(this._value,e),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let e=this._hass,n=e.user?.id;if(this._connection===e.connection&&this._user===n&&this._admin===e.user?.is_admin||(this._connection=e.connection,this._user=n,this._admin=e.user?.is_admin,this._users=[],!this._admin||!e.callWS))return;let i=e.connection;e.callWS({type:"config/auth/list"}).then(a=>{this._connection!==i||this._user!==n||!this._admin||(this._users=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{})}_updateCode(){let e=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=e?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:e?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let e=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",a=this._words=pl[i],r=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:a.enabled,selector:{boolean:{}}}],s={enabled:r};if(r){this._loadUsers();let c=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:a.scope,selector:{select:{options:[{value:"card",label:a.card},{value:"sub_buttons",label:a.buttons}]}}}),s.scope=c,c==="sub_buttons"){let p=this._cardConfig||{},m=p.type==="custom:signature-thermostat"?p.mode_buttons:p.sub_buttons??p.items,g=(Array.isArray(m)?m:[...m?.main||[],...m?.bottom||[]]).flatMap(f=>f?.buttons??f?.group??[f]).map((f,v)=>{let _=typeof f=="string"?f:f?.entity,A=f?.name||this._hass.states?.[_]?.attributes?.friendly_name||_||a.button;return{value:String(v+1),label:v+1+" · "+A}});s.sub_buttons=zr(n.sub_buttons),o.push({name:"sub_buttons",label:a.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:Er(g,s.sub_buttons)}}})}let d=this._hass.user,h=this._users?.length?this._users:d?.id?[{value:d.id,label:d.name||d.id}]:[];s.users=zr(n.users),o.push({name:"users",label:a.users,selector:{select:{multiple:!0,custom_value:!0,options:Er(h,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,e.schema=o),Gt(e,s),e.hass=this._hass,this._controls.hidden=!r,r||(this._input.value=""),this._inputLabel.textContent=a.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",Si);var hl={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},zi=(t,e)=>JSON.stringify(t)===JSON.stringify(e);function Ct(t,e,n){return{name:t,label:e,selector:n}}var Mr=t=>({select:{options:t}}),Lr={ui_action:{default_action:"none"}},Ci=t=>({number:{min:t,max:86400,mode:"box",unit_of_measurement:"s"}});function jr(t,e,n){let i=new Map(e.map(a=>[a.value,a]));for(let a of Array.isArray(n)?n:[])i.has(a)||i.set(a,{value:a,label:a});return Ct("users",t.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function fl(t,e,n){let i=[Ct("enabled",e.rule_enabled,{boolean:{}}),Ct("name",e.name,{text:{}}),jr(e,n,t.users),Ct("trigger",e.trigger,Mr(["template","event","idle"].map(a=>({value:a,label:e[a]}))))];return t.trigger==="template"&&i.push(Ct("template",e.template,{template:{}}),Ct("on_change",e.on_change,{boolean:{}}),Ct("fire_on_load",e.fire_on_load,{boolean:{}})),t.trigger==="event"&&i.push(Ct("event_type",e.event_type,{text:{}}),Ct("event_data",e.event_data,{object:{}})),t.trigger==="idle"&&i.push(Ct("seconds",e.seconds,Ci(1))),i.push(Ct("action",e.action,Lr),Ct("delay",e.delay,Ci(0)),Ct("return_after",e.return_after,Ci(0))),t.trigger==="template"&&i.push(Ct("return_on_false",e.return_on_false,{boolean:{}})),(Number(t.return_after)>0||t.return_on_false||t.return_action||t.return_mode==="action")&&(i.push(Ct("return_mode",e.return_mode,Mr([{value:"previous",label:e.previous},{value:"action",label:e.custom}]))),Fr(t)==="action"&&i.push(Ct("return_action",e.return_action,Lr))),i}function Fr(t){return t.return_mode==="previous"?"previous":t.return_mode==="action"||t.return_action?"action":"previous"}function Nr(t,e,n,i){zi(t.schema,n)||(t.schema=n);let a={};for(let{name:r}of n)i[r]!==void 0&&(a[r]=i[r]);Gt(t,a),t.hass=e}function Tr(t){let e=document.createElement("ha-form");return e.computeLabel=n=>n.label,e.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==e||!n.detail?.value)return;let i={},a=xe(e);for(let{name:r}of e.schema){let o=n.detail.value[r];zi(o,a[r])||(i[r]=o)}Object.keys(i).length&&t(i)}),e}function Pr(t,e){let n={...t};for(let[i,a]of Object.entries(e))a===void 0||a===""||a===null?delete n[i]:n[i]=a;return n}var Ei=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(e){this._value=e,this._render()}set hass(e){this._hass=e,this._render()}connectedCallback(){this._render()}_emit(e){zi(this._value,e)||(this._value=e,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:e},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(e){this._emit({...this._value,rules:e})}_build(){let e=document.createElement("style");e.textContent=Xt,this._global=Tr(n=>this._emit(Pr(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(e,this._global,this._list,this._add)}_createRow(){let e=document.createElement("details"),n=document.createElement("summary"),i={row:e,summary:n};i.form=Tr(r=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=Pr(o[s],r),this._updateRules(o))});let a=document.createElement("div");a.className="tools";for(let r of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let c=l+(r==="up"?-1:1);r==="remove"?s.splice(l,1):c>=0&&c<s.length&&([s[l],s[c]]=[s[c],s[l]]),this._updateRules(s),r!=="remove"&&(i.row.open=!1,this._rows[c].row.open=!0,this._rows[c].summary.focus())}),a.append(o),i[r]=o}e.append(n,i.form,a),this._list.append(e),this._rows.push(i)}_loadAccounts(){let{user:e,connection:n,callWS:i}=this._hass;this._identity===e?.id&&this._admin===e?.is_admin&&this._connection===n||(Object.assign(this,{_identity:e?.id,_admin:e?.is_admin,_connection:n}),this._accounts=e?.id?[{value:e.id,label:e.name||e.id}]:[],!(!e?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(a=>{this._identity!==e.id||this._connection!==n||!this._admin||(this._accounts=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let e=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=hl[e],i=!!this._value&&this._value.enabled!==!1,a=[Ct("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),a.push(jr(n,this._accounts,this._value.users))),Nr(this._global,this._hass,a,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let r=this._rules();for(;this._rows.length<r.length;)this._createRow();for(;this._rows.length>r.length;)this._rows.pop().row.remove();r.forEach((o,s)=>{let l=o||{},c=this._rows[s];c.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let d of["up","down","remove"])c[d].textContent=n[d];c.up.disabled=s===0,c.down.disabled=s===r.length-1,Nr(c.form,this._hass,fl(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:Fr(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",Ei);var Ir=(t,e)=>t===e||JSON.stringify(t)===JSON.stringify(e),Ni=t=>!!(t&&typeof t=="object"&&!Array.isArray(t)),zn=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t),gl=(t,e)=>Object.hasOwn(t??{},e),Mi=t=>t==null||t==="",Ti={text:{}},Pi={entity:{}},Re={boolean:{}},Li={ui_action:{}},ie=(t,e,n=1)=>({number:{mode:"box",...t==null?{}:{min:t},...e==null?{}:{max:e},step:n}}),En=(t,e=!1)=>({choices:t,multiple:e}),lt=(t,e,n,i=Ti,a={})=>({name:t,fr:e,en:n,selector:i,...a});function we(t,e,n,i,a){return{id:t,fr:e,en:n,scope:i,fields:a}}var Ie=[],bl=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],Rr=[lt("enabled","Afficher cet emplacement","Show this slot",Re,{kind:"slot_enabled"}),lt("primary_entity","Entité principale","Primary entity",Pi,{key:"primary",kind:"entity_src"}),lt("secondary_entity","Entité secondaire","Secondary entity",Pi,{key:"secondary",kind:"entity_src"})],Br=[lt("name","Nom","Name"),lt("icon","Icône","Icon",{icon:{}}),lt("color","Couleur","Color"),lt("primary_unit","Unité principale","Primary unit"),lt("primary_precision","Décimales de la valeur principale","Primary decimals",ie(0,6))],Dr=[lt("primary_text","Valeur principale en texte ou modèle","Primary text or template",Ti,{key:"primary",kind:"text_src"}),lt("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",Ti,{key:"secondary",kind:"text_src"}),lt("invert_flow","Inverser le sens du flux","Reverse flow direction",Re,{fallback:!1}),lt("animate","Animer les reflets","Animate reflections",Re,{fallback:!0}),lt("deadband","Seuil minimal d’animation","Animation deadband",ie(0,null,"any")),lt("tap_action","Appui sur le bloc","Slot tap action",Li),lt("primary_tap_action","Appui sur la valeur principale","Primary tap action",Li),lt("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",Li)];function xl(t){switch(t){case"flow":return[we("appearance","","",Ie,[lt("height","Hauteur à trois rangées (px)","Three-row height (px)",ie(280,600))]),...bl.map(([e,n],i)=>we("slot"+(i+1),i+1+" · "+e,i+1+" · "+n,["slots",String(i+1)],[...Rr,...Br,...Dr]))];case"weather":return[we("main","","",Ie,[lt("presentation","Présentation météo","Forecast display",En([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),lt("forecast_type","Période","Forecast type",En([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),lt("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:e=>(e.presentation??"strip")==="strip"})]),we("appearance","","",Ie,[lt("count","Nombre de prévisions","Number of forecasts",ie(1,12)),lt("precision","Décimales des prévisions","Forecast decimals",ie(0,1)),lt("strip_height","Hauteur du bandeau (px)","Strip height (px)",ie(40,140),{when:e=>(e.presentation??"strip")==="strip"}),lt("show_current","Conditions actuelles","Current conditions",En([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:e=>(e.presentation??"strip")!=="strip"}),lt("show_details","Afficher le détail sélectionné","Show selected forecast detail",Re,{fallback:!0,when:e=>(e.presentation??"strip")!=="strip"})])];case"wind_rose":return[we("main","","",Ie,[lt("speed_entity","Entité de vitesse du vent","Wind speed entity",Pi),lt("hours","Période initiale","Initial period",En([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24})]),we("appearance","","",Ie,[lt("show_period_buttons","Afficher les boutons de période","Show period buttons",Re,{fallback:!0}),lt("max_size","Diamètre maximal (px)","Maximum diameter (px)",ie(120,720))])];default:return[]}}function qr(t,e){return e.reduce((n,i)=>n?.[i],t)}function Or(t,e){return qr(t,e)??{}}function Wr(t,e,n){if(!e.length)return n;let[i,...a]=e,r=Wr(t?.[i],a,n),o=Array.isArray(t)||typeof i=="number"?[...Array.isArray(t)?t:[]]:{...t};return r===void 0&&!Array.isArray(o)?delete o[i]:o[i]=r,o}function yl(t,e,n){let i=t[e.key??e.name];switch(e.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return zn(i)?i:void 0;case"text_src":return zn(i)?void 0:i;case"numeric_choice":return String(i??e.fallback);default:return i??e.auto??e.fallback}}function Vr(t,e){let n={},i=Or(t,e.scope);for(let a of e.fields){if(a.when&&!a.when(t))continue;let r=yl(i,a,qr(t,e.scope)!=null);r!==void 0&&(n[a.name]=r)}return n}function vl(t,e,n){let i=Vr(t,e),a={...Or(t,e.scope)},r=!1;for(let s of e.fields){if(s.when&&!s.when(t))continue;let l=s.key??s.name,c=n[s.name];if(Ir(i[s.name],c)||!gl(n,s.name)&&(s.fallback!==void 0||s.auto||["tri","slot_enabled"].includes(s.kind)))continue;let d=c;s.kind==="tri"?d=c==="yes"?!0:c==="no"?!1:void 0:s.kind==="numeric_choice"?d=Mi(c)?void 0:Number(c):s.auto&&c===s.auto&&(d=void 0),s.kind==="entity_src"&&!zn(d)&&(d=void 0),!(s.kind==="text_src"&&Mi(d)&&zn(a[l]))&&(Mi(d)?delete a[l]:a[l]=d,r=!0)}if(!r)return t;Ni(a)&&!Object.keys(a).length&&(a=void 0);let o=Wr(t,e.scope,a);return e.scope.length&&Ni(o[e.scope[0]])&&!Object.keys(o[e.scope[0]]).length&&delete o[e.scope[0]],Ir(t,o)?t:o}function wl(t,e){let n=t.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,a,r])=>({value:i,label:e==="fr"?a:r}))}}),{name:t.name,label:t[e],selector:n}}var ji=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(e){this._value=e,this.render()}get value(){return this._value}set hass(e){this._hass=e,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let e=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=At(this._value);if(this.layout!==n||this.language!==e){this.layout=n,this.language=e,this.groups=[];let i=document.createElement("style");i.textContent=Xt,this.shadowRoot.replaceChildren(i);let a=this.hasAttribute("appearance"),r=xl(n).filter(o=>o.id==="appearance"===a);if(n==="flow"&&!a){let o=document.createElement("section"),s=document.createElement("h3");s.textContent=e==="fr"?"Emplacements":"Slots",o.append(s),this.shadowRoot.append(o);for(let l of r){let c=this.addDetails(o,l[e]);this.addForm({...l,fields:Rr},c);let d=this.addDetails(c,e==="fr"?"Apparence":"Appearance");this.addForm({...l,fields:Br},d);let h=this.addDetails(c,e==="fr"?"Options avancées":"Advanced options");this.addForm({...l,fields:Dr},h)}}else for(let o of r)this.addForm(o,this.shadowRoot)}for(let i of this.groups)this.refreshSection(i)}addDetails(e,n){let i=document.createElement("details"),a=document.createElement("summary");return a.textContent=n,i.append(a),e.append(i),i}addForm(e,n){let i=n.localName==="details"?n:void 0,a={sec:e,parent:n,details:i};i?.addEventListener("toggle",()=>this.refreshSection(a)),this.groups.push(a)}refreshSection(e){let{sec:n,parent:i,details:a}=e;if(a&&!a.open)return;if(!e.form){let c=document.createElement("ha-form");c.computeLabel=d=>d.label,c.addEventListener("value-changed",d=>{if(d.target!==c||(d.stopPropagation(),!Ni(d.detail?.value)))return;let h=vl(this._value,n,d.detail.value);h!==this._value&&(this._value=h,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:h},bubbles:!0,composed:!0})))}),i.append(c),e.form=c}let r=e.form,o=n.fields.filter(c=>!c.when||c.when(this._value)),s=o.map(c=>c.name).join("|");s!==e.schemaKey&&(r.schema=o.map(c=>wl(c,this.language)),e.schemaKey=s);let l=Vr(this._value,n);r.hass=this._hass,Gt(r,l)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",ji);var Zt=(t,e)=>t===e||JSON.stringify(t)===JSON.stringify(e),ae=t=>t!==null&&typeof t=="object"&&!Array.isArray(t),Ln=t=>typeof t=="string"&&/\{[{%#]/.test(t);function _e(t,e,n){return typeof t.name=="string"&&t.name.trim()&&!Ln(t.name)?t.name:e.states?.[t.entity]?.attributes.friendly_name||t.entity||n}var Be=t=>typeof t=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(t),Hr=["off","idle","standby","unknown","unavailable"],_l=[{condition:"state",state_not:Hr}];function Bi(t){return t?.length?Zt(t,_l)?"active":Zt(t,[{condition:"state",state:"on"}])?"on":Zt(t,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function Kr(t){return t.illustration!==void 0?"illustration":"image"}function Nn(t,e){switch(e){case"alert_badge":return t.alert_manager!==!1&&t.alert_manager?.show_badge!==!1;case"image_url":{let n=t[Kr(t)];return ae(n)?n.image:n}case"secondary_text":return ae(t.secondary)?t.secondary.text:Be(t.secondary)?void 0:t.secondary;case"secondary_entity":return Be(t.secondary)?t.secondary:t.secondary?.entity;case"destination_mode":return t.tap_action&&t.tap_action.action!=="navigate"?"action":"navigate";case"path":return t.tap_action?.action==="navigate"?t.tap_action.navigation_path:void 0;case"temperature_entity":case"humidity_entity":return or(t,e);case"show_state":return t.show_state??(be(t)?!0:void 0);case"variant":{let n=At(t);return n==="thermostat"?t.variant==="dial"?"dial":"ruler":n==="cover"?t.variant==="illustrated"?"illustrated":"ruler":n==="panel"?t.variant==="strip"?"strip":"classic":t.variant??(n==="header"?"page":"classic")}case"layout":return t.layout??"stacked";case"media_layout":return t.media_layout??"classic";case"mode":return t.mode??"light";case"precision":return t.precision??(["gauge","details"].includes(At(t))?1:void 0);case"min":case"max":return t[e]??(At(t)==="gauge"?{min:0,max:100}[e]:void 0);case"threshold_background":return t.background!==!1;case"transition":return t.transition??"smooth";case"header_buttons":case"title_size":return t[e]??"standard";case"control_layout":case"sub_button_layout":return t[e]??"inline";case"art_align":case"light_reading":return t[e]??"default";case"visibility_preset":return Bi(t.visibility);case"square_mode":return t.controls==="measure"?"measure":"default";case"controls":return t.controls===!1?"none":t.controls??"auto";case"type":case"compact_mode":return t[e]??"default";case"value_style":return t[e]??"text";case"control":return t[e]??"auto";default:return t[e]}}function Et(t,e,n){n==null||n===""?delete t[e]:t[e]=n}function kl(t,e,n){if(Zt(Nn(t,e),n))return t;let i={...t};switch(e){case"alert_badge":{n===!0&&t.alert_manager===!1?delete i.alert_manager:i.alert_manager={...ae(t.alert_manager)?t.alert_manager:{},show_badge:n};break}case"image_url":{let a=Kr(t);ae(t[a])?(i[a]={...t[a]},Et(i[a],"image",n)):Et(i,a,n);break}case"destination_mode":n==="action"?i.tap_action={action:"more-info"}:delete i.tap_action;break;case"path":n?i.tap_action={...t.tap_action,action:"navigate",navigation_path:n}:delete i.tap_action;break;case"secondary_entity":case"secondary_text":{if(!ae(t.secondary)&&e==="secondary_text"&&!Be(t.secondary))Et(i,"secondary",n);else{let a=ae(t.secondary)?{...t.secondary}:{};Be(t.secondary)?a.entity=t.secondary:t.secondary!=null&&!ae(t.secondary)&&(a.text=t.secondary),Et(a,e.slice(10),n),Object.keys(a).length?i.secondary=a:delete i.secondary}break}case"temperature_entity":case"humidity_entity":{let a=t.sub_buttons??[],r=a.findIndex(s=>be(s)===e),o=r<0?{css_class:e==="temperature_entity"?"room-temperature":"room-humidity"}:{...a[r]};Et(o,"entity",n),i.sub_buttons=[...a],r>=0?i.sub_buttons[r]=o:n&&i.sub_buttons.push(o);break}case"threshold_background":Et(i,"background",n===!1?!1:void 0);break;case"layout":Et(i,e,n==="stacked"?void 0:n);break;case"title_size":Et(i,e,n==="large"?n:void 0);break;case"controls":Et(i,e,n==="auto"?void 0:n==="none"?!1:n);break;case"square_mode":Et(i,"controls",n==="measure"?"measure":void 0);break;case"visibility_preset":n==="always"?delete i.visibility:n==="active"?i.visibility=[{condition:"state",state_not:[...Hr]}]:(n==="on"||n==="playing")&&(i.visibility=[{condition:"state",state:n}]);break;default:Et(i,e,n)}return i}var Ft={...Ar,badge:["Pastille d’état","Status badge"],gaugeReadings:["Mesures sous la jauge","Readings below the gauge"],readingSections:["Sections","Sections"],readingRows:["Lignes","Rows"],sectionName:["Titre de la section (facultatif)","Section title (optional)"],addReading:["Ajouter une mesure","Add a reading"],addReadingRow:["Ajouter une ligne","Add a row"],addReadingSection:["Ajouter une section","Add a section"],newReading:["Nouvelle mesure","New reading"],newReadingRow:["Nouvelle ligne","New row"],readingSection:["Section","Section"],cancelReading:["Annuler l’ajout","Cancel adding"],gaugeBoundsError:["Le minimum doit être inférieur au maximum.","The minimum must be lower than the maximum."],destination_mode:["Comportement du bouton","Button behavior"],presentation:["Présentation","Presentation"],entity:["Entité","Entity"],automation_entity:["Entité du mode automatique","Automatic mode entity"],name:["Nom","Name"],icon:["Icône","Icon"],variant:["Variante","Variant"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Bouton dans la tuile","Inline button"],activity_visibility:["Visibilité","Visibility"],attribute:["Attribut (facultatif)","Attribute (optional)"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],advanced:["Options avancées","Advanced options"],measurements:["Mesures","Measurements"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"],mode_buttons:["Boutons de mode","Mode buttons"],addMode:["Ajouter un mode","Add mode"],newMode:["Nouveau mode","New mode"],mode_value:["État correspondant à ce mode","State matching this mode"],mode_badge:["Badge Auto / Manuel","Auto / Manual badge"],state:["État","State"]},Al={thermostat:["Thermostat","Thermostat"],cover:["Volet","Cover"],humidifier:["Humidificateur","Humidifier"],weather:["Entité météo","Weather entity"],wind_rose:["Entité de direction du vent","Wind direction entity"]},Ur={...Sr,destination_mode:[["navigate","Ouvrir une destination","Open a destination"],["action","Exécuter une action","Perform an action"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["humidity","Consigne d’humidité","Target humidity"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"],["metrics","Mesures","Measurements"]],value_style:[["text","Texte","Text"],["button","Bouton","Button"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function Fi(t,e,n){let i=vr[t],a=n??Ur[t]??i?.options,r;return a?r={select:{mode:"dropdown",options:a.map(([o,s,l])=>({value:o,label:e?l:s}))}}:i?.selector?r=i.selector:t==="text"?r={text:{multiline:!0}}:t==="path"?r={navigation:{}}:t==="entity"||t.endsWith("_entity")?r={entity:{}}:t==="room_control_columns"?r={number:{mode:"box",min:1,max:6,step:1}}:["information","palette"].includes(t)?r={object:{}}:t==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(t)?r={boolean:{}}:t.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:t,label:Ft[t]?.[e]??(e?i?.en:i?.fr)??t,selector:r}}var Ii=t=>typeof t=="string"?{entity:t}:t||{},ke=["tap_action","hold_action","double_tap_action"],Sl=new Set(["show_background","hover","value_background","enabled"]);function $r(t,e){let n=Nn(t,e);if(n!==void 0)return n;let i=At(t);return e==="show_name"?i?!0:!!t.name:e==="show_icon"?i==="square"?!(t.illustration||t.image):void 0:e==="show_state"&&["compact","square","panel"].includes(i)||Sl.has(e)?!0:void 0}var Mn;function Cl(){return customElements.get("ha-form")?Promise.resolve():(Mn||(Mn=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{Mn=void 0})),Mn)}var Ri;function El(){return customElements.get("ha-card-conditions-editor")?Promise.resolve():(Ri??=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"conditional",conditions:[],card:{type:"markdown",content:""}})).constructor.getConfigElement(),!customElements.get("ha-card-conditions-editor"))throw new Error("Conditions editor unavailable")})().finally(()=>{Ri=void 0}),Ri)}var Di=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[]}setConfig(e){Zt(this._config,e)||(this._contentEditor&&(this._structure=void 0),this._contentEditor=void 0,this._draft=this._rangeDraft=this._readingDraft=this._gaugeBoundsDraft=void 0),this._config=e,this._render()}set hass(e){let n=(e?.language||e?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=e,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{this._contentEditor?.refresh();for(let{form:i}of this._forms)i.hass=e;this._custom?.forEach(({element:i})=>{i.hass=e}),this._conditionEditors?.forEach(({editor:i})=>{i.hass=e})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,Cl().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let e=document.createElement("p");e.setAttribute("role","alert"),e.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(e),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(e){Zt(this._config,e)||(this._config=e,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0})))}_details(e,n,i,a){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let o=document.createElement("summary");if(a){let s=document.createElement("ha-icon");s.icon=a,s.setAttribute("aria-hidden","true"),o.append(s)}return o.append(n),r.append(o),e.append(r),r}_form(e,n,i,a,r={}){let o=document.createElement("ha-form");o.hass=this._hass,o.schema=n.map(c=>Array.isArray(c)?Fi(c[0],this._language,c[1]):Fi(c,this._language));let s=i(),l=Ce[At(s)];for(let c of o.schema)c.name==="entity"&&l&&(c.selector={entity:{filter:[{domain:l}]}}),c.selector.icon&&Ln(s[c.name])&&(c.selector={text:{multiline:!0}});o.computeLabel=c=>r[c.name]??c.label,o.addEventListener("value-changed",c=>{if(c.stopPropagation(),!o.isConnected||c.target!==o||!c.detail?.value)return;let d=i(),h=d;for(let{name:p}of o.schema){let m=$r(d,p),y=c.detail.value[p];y===void 0&&(m===void 0||!Object.hasOwn(xe(o),p))||m==null&&(y===""||y===!1)||Zt(m,y)||(h=kl(h,p,y))}h!==d&&a(h)}),this._forms.push({form:o,read:i}),e.append(o)}_nested(e,n,i,a,r,o){let s=this._details(e,Fi(n,this._language).label,i+n),l=()=>a()[n]||{},c=d=>{let h={...a()};Et(h,n,Object.keys(d).length?d:void 0),r(h)};if(n==="range"){let d=()=>this._rangeDraft??l();this._form(s,o,d,h=>{let p=!!h.entity;try{$e({...a(),range:h})}catch{p=!1}p?(this._rangeDraft=void 0,c(h)):(this._rangeDraft=h,this._render())}),this._button(s,Ft.remove[this._language],()=>{this._rangeDraft=void 0,c({}),this._render()})}else this._form(s,o,l,c);return{group:s,get:l,update:c}}_thresholds(e,n,i,a){let{group:r,get:o,update:s}=this._nested(e,"color_thresholds",n,i,a,["enabled","entity","transition","threshold_background"]),l=()=>Array.isArray(o().values)?o().values:[],c=d=>{this._structure=void 0,s({...o(),values:d})};for(let[d,h]of l().entries()){let p=this._details(r,String(h.value??d+1),n+"threshold"+d);this._form(p,["value","color"],()=>l()[d],m=>s({...o(),values:l().map((y,g)=>g===d?m:y)})),this._button(p,Ft.remove[this._language],()=>c(l().filter((m,y)=>y!==d)),{icon:"mdi:delete-outline"})}this._button(r,this._language?"Add threshold":"Ajouter un seuil",()=>{let d=l().length;c([...l(),{}]);let h=this.shadowRoot.querySelector('details[data-key="'+n+"threshold"+d+'"]');h&&(h.open=!0)})}_button(e,n,i,{icon:a,disabled:r}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!r,o.title=n,a){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=a,o.append(s)}else o.textContent=n;return o.addEventListener("click",i),e.append(o),o}_roomMeasurements(e,n,i,a){let r=l=>Ft[l][this._language],o=document.createElement("section"),s=document.createElement("h3");s.textContent=r("measurements"),o.append(s),e.append(o);for(let l of["temperature_entity","humidity_entity"]){let c=document.createElement("div");o.append(c),this._form(c,[l],n,i);let d=[...a].filter(([,p])=>p===l);if(!d.length)continue;let h=this._details(c,r(l)+" · "+r("appearance"),l);for(let[p]of d){let m=()=>Ii(this._config.sub_buttons[p]),y=m(),g=d.length===1?h:this._details(h,_e(y,this._hass,r(l)),l+p),f=v=>{let _=[...this._config.sub_buttons];_[p]=v,i({...this._config,sub_buttons:_})};this._form(g,["show_state","icon"],m,f),this._form(this._details(g,r("actions"),l+p+"actions"),ke,m,f)}}}_visibility(e,n,i,a,r=!1){let o=this._details(e,Ft.activity_visibility[this._language],n+"visibility");r&&Bi(i().visibility)!=="custom"&&this._form(o,["visibility_preset"],i,a);let s=!1,l=async()=>{if(!o.open||s)return;s=!0;try{await El()}catch{if(o.isConnected){let d=document.createElement("p");d.textContent=this._language?"The conditions editor is unavailable.":"L’éditeur de conditions est indisponible.",o.append(d)}return}if(!o.isConnected)return;let c=document.createElement("ha-card-conditions-editor");c.addEventListener("value-changed",d=>{if(d.target!==c||!Array.isArray(d.detail?.value))return;d.stopPropagation();let h={...i()},p=h.visibility,m=[...d.detail.value];for(let[y,g]of(Array.isArray(p)?p:[p]).entries())g?.condition==="template"&&m.splice(y,0,g);Et(h,"visibility",m.length?m:void 0),a(h)}),o.append(c),this._conditionEditors.push({editor:c,read:i}),this._refreshConditions()};o.addEventListener("toggle",l),l()}_refreshConditions(){for(let{editor:e,read:n}of this._conditionEditors??[]){e.hass=this._hass;let i=n().visibility??n().conditions,a=(Array.isArray(i)?i:i?[i]:[]).filter(r=>r?.condition!=="template");Zt(e.conditions,a)||(e.conditions=structuredClone(a))}}_list(e,n,i){let a=n==="items"&&At(this._config)==="navigation",r=n==="items"&&!a,o=this._config[n]||[];if(!Array.isArray(o))return;let s=p=>Ft[p][this._language],l=document.createElement("section"),c=document.createElement("h3");c.textContent=s(a?"links":n),l.append(c),e.append(l);let d=r&&this._draft,h=Array.from({length:o.length+ +!!d},(p,m)=>m).filter(p=>!i.has(p));for(let[p,m]of h.entries()){let y=m>=o.length,g=()=>Ii(y?this._draft:this._config[n]?.[m]),f=g(),v=s(a?"newLink":r?"newItem":"newSub"),_=this._details(l,_e(f,this._hass,v),n+m);_.firstElementChild.dataset.row=String(m),y&&(_.open=!0);let A=b=>{if(r&&!b.entity){y&&(this._draft=b,this._render());return}let L=[...this._config[n]||[]];L[m]=b,y&&(this._draft=void 0),this._emit({...this._config,[n]:L})},M=At(this._config),S={compact:[["switch","Interrupteur","Switch"],["mode_badge","Badge de mode","Mode badge"],["select","Liste","Select"]],square:[["switch","Interrupteur","Switch"],["badge","Badge","Badge"]],header:[["metric","Mesure","Reading"],["select","Liste","Select"]],room:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]],panel:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]]},C=a?["destination_mode",...Nn(f,"destination_mode")==="navigate"?["path"]:[],"entity"]:r?["entity","control"]:["entity",["type",[Ur.type[0],...S[M]||[]]],"show_state"];this._form(_,C,g,A);let z=this._details(_,s("appearance"),n+m+"appearance");(a||r)&&this._form(z,r?["name","icon","image_url","secondary_text"]:["name","icon"],g,A),r&&this._visibility(_,n+m,g,A,!0),!a&&!r&&(this._form(z,["name","icon","show_name","show_icon","show_background","color","icon_color","background",...["compact","header"].includes(M)?["opacity"]:[],"attribute","precision","fixed_precision","numeric_only",...M==="header"?["badge_start","badge_end","badge_start_color","badge_end_color","feedback_entity","feedback_seconds","feedback_color"]:[],...M==="compact"?["group_name","image_url","width","subtitle","border_color"]:[],...M==="panel"?["active","disabled"]:[]],g,A),this._thresholds(z,n+m,g,A),this._visibility(_,n+m,g,A)),this._form(this._details(_,s("actions"),n+m+"actions"),a&&Nn(f,"destination_mode")==="navigate"?ke.slice(1):ke,g,A);let u=document.createElement("div");u.className="tools",_.append(u);let N=b=>{if(y){this._draft=void 0,this._render();return}let L=[...this._config[n]];if(b){let w=h[p+b];[L[m],L[w]]=[L[w],L[m]]}else L.splice(m,1);this._structure=void 0,this._emit({...this._config,[n]:L})};y||(this._button(u,s("up"),()=>N(-1),{icon:"mdi:arrow-up",disabled:p===0}),this._button(u,s("down"),()=>N(1),{icon:"mdi:arrow-down",disabled:p===h.length-1})),this._button(u,s("remove"),()=>N(0),{icon:"mdi:delete-outline"})}this._button(l,s(a?"addLink":r?"addItem":"addSub"),()=>{if(r)this._draft={},this._render();else{let p=[...this._config[n]||[],{}];this._emit({...this._config,[n]:p});let m=this.shadowRoot.querySelector('summary[data-row="'+(p.length-1)+'"]');m&&(m.parentElement.open=!0,m.focus())}},{disabled:!!d})}_readingControls(e,n,i,a){let r=document.createElement("div");r.className="tools",e.append(r);let o=s=>Ft[s][this._language];this._button(r,o("up"),()=>a(-1),{icon:"mdi:arrow-up",disabled:n===0}),this._button(r,o("down"),()=>a(1),{icon:"mdi:arrow-down",disabled:n===i-1}),this._button(r,o("remove"),()=>a(0),{icon:"mdi:delete-outline"})}_openReading(e){let n=this.shadowRoot.querySelector(`details[data-key="${e}"] > summary`);n&&(n.parentElement.open=!0,n.focus())}_readingTitle(e,n){this._readingTitles.push({summary:e.firstElementChild,title:n})}_readingList(e,n,i,a,r=!1){let o=d=>Ft[d][this._language],s=this._readingDraft?.key===n,l=i().length,c=o(r?"newReading":"newReadingRow");for(let d=0;d<l+Number(s);d++){let h=d===l,p=()=>h?this._readingDraft?.item??{}:i()[d],m=()=>_e(p(),this._hass,c),y=this._details(e,m(),n+"-"+d);this._readingTitle(y,m),h&&(y.open=!0),this._form(y,["entity","name",...r?[]:["state","color"],"attribute","unit","precision","fixed_precision","tap_action"],p,g=>{if(!Be(g.entity)&&(r||g.entity||!String(g.name??"").trim()||!g.tap_action)){h&&(this._readingDraft.item=g),this._render();return}let f=[...i()];f[d]=g,h&&(this._readingDraft=void 0),a(f)}),h?this._button(y,o("cancelReading"),()=>{this._readingDraft=void 0,this._render()}):this._readingControls(y,d,l,g=>{let f=[...i()],[v]=f.splice(d,1);g&&f.splice(d+g,0,v),a(f)})}!s&&(!r||l<3)&&this._button(e,o(r?"addReading":"addReadingRow"),()=>{this._readingDraft={key:n,item:{}},this._render(),this._openReading(n+"-"+l)},{disabled:!!this._readingDraft})}_readingSections(e,n,i){let a=l=>Ft[l][this._language],r=()=>n().sections??[],o=this._details(e,a("readingSections"),"reading-sections"),s=l=>i({...n(),sections:l});for(let[l,c]of r().entries()){let d="reading-section-"+l,h=()=>r()[l],p=()=>_e(h(),this._hass,`${a("readingSection")} ${l+1}`),m=this._details(o,p(),d);this._readingTitle(m,p);let y=v=>{let _=[...r()];_[l]=v,s(_)};this._form(m,["name",["layout",[["stacked","En liste","List"],["inline","Sur une ligne","Inline"]]],...c.name?["collapsible"]:[]],h,v=>{v.name||delete v.collapsible,y(v)},{name:a("sectionName")});let g=document.createElement("section"),f=document.createElement("h3");f.textContent=a("readingRows"),g.append(f),m.append(g),this._readingList(g,d,()=>h().items,v=>y({...h(),items:v})),this._readingControls(m,l,r().length,v=>{let _=[...r()],[A]=_.splice(l,1);v&&_.splice(l+v,0,A),this._readingDraft=void 0,s(_)})}this._button(o,a("addReadingSection"),()=>{let l=r().length;s([...r(),{items:[]}]),this._openReading("reading-section-"+l)})}_gaugeBounds(e,n,i){let a=document.createElement("div"),r=()=>({...n(),...this._gaugeBoundsDraft});this._form(a,["min","max"],r,o=>{let{min:s=0,max:l=100}=o;if(!Number.isFinite(s)||!Number.isFinite(l)||l<=s||!Number.isFinite(l-s))this._gaugeBoundsDraft={min:o.min,max:o.max},this._render();else{this._gaugeBoundsDraft=void 0;let c={...n()};Et(c,"min",o.min),Et(c,"max",o.max),i(c)}}),this._gaugeBoundsError=document.createElement("p"),this._gaugeBoundsError.setAttribute("role","alert"),this._gaugeBoundsError.className="reading-error",this._gaugeBoundsError.textContent=Ft.gaugeBoundsError[this._language],a.append(this._gaugeBoundsError),e.append(a)}_component(e,n,i){let a=document.createElement(n);return a.addEventListener("value-changed",r=>{if(r.target!==a)return;if(r.stopPropagation(),!i){this._emit(r.detail.value);return}let o={...this._config};Et(o,i,r.detail.value),this._emit(o)}),this._custom.push({element:a,option:i}),e.append(a),a}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let e=this._config,n=At(e);if(n==="details"||n==="thermostat"){this._contentEditor??=new Sn(this);let v=this._contentEditor,_=this._editorBody(v.structure(n));_&&v.build(_,n,A=>Ft[A][this._language],(A,M)=>_e(A,this._hass,M)),this._refreshForms(),v.refresh();return}let i=n==="activities",a=n==="navigation",r=i||a?"items":"sub_buttons",o=["weather","wind_rose","flow"].includes(n);i||(this._draft=void 0),n!=="gauge"&&(this._readingDraft=void 0);let s=e[r],l=new Map;if(n==="room"&&Array.isArray(s))for(let v of Pe(e)){let _=be(v);_&&l.set(v.index-1,_)}let c=v=>i&&Bi(v?.visibility)==="custom",d=wr(n,e),h=["compact","header","panel","cover","humidifier"].includes(n)||e.pin!=null,p=["header","navigation"].includes(n)||e.reactions!=null,m=JSON.stringify([this._language,n,e.mode,d,h,p,n==="header"&&!!e.entity,e.media_layout,e.entity?.startsWith("media_player."),e.color_thresholds?.values?.length,Ln(e.icon),Array.isArray(s)?s.map((v,_)=>[c(v),a&&!!v?.tap_action&&v.tap_action.action!=="navigate",Ln(v?.icon),v?.color_thresholds?.values?.length,l.get(_)]):typeof s,this._draft&&c(this._draft),n==="gauge"&&e.information?.length,n==="gauge"&&e.sections?.map(v=>[v.items.length,!!v.name]),this._readingDraft?.key]),y=()=>this._config,g=v=>this._emit(v),f=this._editorBody(m);if(f){let v=b=>Ft[b][this._language],_=[];!i&&!a&&n!=="flow"&&(n!=="header"||e.entity)&&_.push("entity"),n==="header"&&_.push("name"),n==="cover"&&_.push("automation_entity"),n==="cover"&&_.push(["variant",[["ruler","Réglette","Ruler"],["illustrated","Volet illustré","Illustrated cover"]]]),n==="humidifier"&&_.push("light_entity"),n==="gauge"&&_.push("precision","unit","label"),n==="compact"&&_.push("compact_mode","controls"),n==="square"&&_.push("square_mode");let A=Cr(n,e);if(n!=="room"&&_.push(...A),_.length&&this._form(f,_,y,g,{entity:Al[n]?.[this._language]}),n==="gauge"){this._gaugeBounds(f,y,g);let b=this._details(f,v("gaugeReadings"),"gauge-readings");this._readingList(b,"information",()=>y().information??[],L=>g({...y(),information:L}),!0)}n==="room"&&this._roomMeasurements(f,y,g,l),o&&this._component(f,"signature-data-editor"),!o&&!["cover","humidifier","gauge"].includes(n)&&(n!=="hue"||e.mode==="animation")&&this._list(f,r,l);let S=document.createElement("div");S.className="editor-options",f.append(S);let C=this._details(S,v("appearance"),"appearance","mdi:palette-outline"),z=n==="header"?[]:["name"];!o&&!i&&!a&&!(n==="hue"&&e.mode==="scene")&&z.push("icon"),n==="cover"&&z.push("subtitle");let u=[...z,...d.filter(b=>b!=="color_thresholds")];n==="room"&&u.push(...A),n==="compact"&&u.push("value_style"),n==="gauge"&&u.push("subtitle","color","attribute"),n==="square"&&u.push("auto_height"),this._form(C,u,y,g,{name:this._language?"Display name (optional)":"Nom affiché (facultatif)"}),d.includes("color_thresholds")&&this._thresholds(C,n,y,g),o&&this._component(C,"signature-data-editor").setAttribute("appearance","");let N=this._details(S,v("advanced"),"advanced","mdi:tune-variant");if(this._form(N,i?["hide_empty","alert_badge"]:["alert_badge"],y,g),!i&&!a&&this._form(this._details(N,v("actions"),"actions"),["panel","gauge"].includes(n)?[...ke,"value_tap_action"]:ke,y,g),n==="cover"&&this._nested(N,"mode_badge",n,y,g,["state","tap_action"]),n==="gauge"&&(this._nested(N,"badge",n,y,g,["entity","name","color","tap_action"]),this._readingSections(N,y,g)),n==="compact"){let b=this._details(N,v("controls"),"compact-controls");this._form(b,["commands_only","presence_indicators","control_layout","sub_button_layout","sub_button_columns","sub_buttons_position","flat_button_padding"],y,g),this._nested(b,"range",n,y,g,["entity","min","max","step","unit","label","end_value","color"]),this._nested(b,"fill",n,y,g,["enabled","reference_entity","max"]),this._nested(b,"icon_actions",n,y,g,["label",...ke])}for(let b of[...h?["pin"]:[],...p?["reactions"]:[]]){let L=this._details(N,v(b),b),w=()=>{!L.open||L.children.length>1||(this._component(L,"signature-"+b+"-editor",b),this._refreshCustom())};L.addEventListener("toggle",w),w()}}this._refreshForms(),this._refreshConditions(),this._gaugeBoundsError&&(this._gaugeBoundsError.hidden=!this._gaugeBoundsDraft);for(let{summary:v,title:_}of this._readingTitles)v.textContent=_();for(let v of this.shadowRoot.querySelectorAll("summary[data-row]")){let _=Ii(s?.[Number(v.dataset.row)]||this._draft);v.textContent=_e(_,this._hass,Ft[a?"newLink":i?"newItem":"newSub"][this._language]),v.title=v.textContent}}_editorBody(e){if(this._structure===e)return;this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(a=>a.dataset.key)),this._structure=e,this._forms=[],this._custom=[],this._conditionEditors=[],this._readingTitles=[],this._gaugeBoundsError=void 0;let n=document.createElement("style");n.textContent=Xt;let i=document.createElement("div");return this.shadowRoot.replaceChildren(n,i),i}_refreshForms(){for(let{form:e,read:n}of this._forms){let i={},a=n();for(let{name:r}of e.schema){let o=$r(a,r);o!==void 0&&(i[r]=o)}Gt(e,i)}this._refreshCustom()}_refreshCustom(){this._custom?.forEach(({element:e,option:n})=>{e.hass=this._hass,n&&(e.cardConfig=this._config),e.value=n?this._config[n]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",Di);var Jr=`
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
${le}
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

`;var Tn=new WeakMap,qi=new WeakMap,Gr={action:"none"},Yr={action:"more-info"};function zl(t,e,n,i){let a=Number(t??e);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):e}function Ml(t){return t.tap_action?.action==="navigate"?t.tap_action.navigation_path:void 0}function Ll(t,e){let n=new URL(e),i=o=>o.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[o,s]of t.entries()){let l=Ml(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return o;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=o)}return r}function Wi(t){return((At(t)==="navigation"?t.items:t.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?Yr:Gr)}))}function Nl(t){let e;for(let n=t;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(e=null),n.localName==="hui-view"&&e===void 0&&(e=n),n.localName==="ha-panel-lovelace")return{panel:n,page:e};return{}}function Oi(t){let{page:e,card:n}=t;if(!e)return;let i=0,a=t.floating?n.getBoundingClientRect().height:0;if(a){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=e.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,a+o+12-l)}let r=qi.get(e);if(!r&&i){let o=x("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:o,bars:new Map},qi.set(e,r)}if(r){if(i?r.bars.set(t,i):r.bars.delete(t),!r.bars.size){r.spacer.remove(),qi.delete(e);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==e&&e.append(r.spacer)}}function Xr(t){if(!t.visible)return;let e=Ll(t.visible,window.location.href);for(let[n,i]of t.visible.entries()){let a=t.rows[i.index].control;n===e?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function Tl(t){let e=()=>Xr(t),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,e);let{panel:i,page:a}=Nl(t.root.host);t.page=a;let r=()=>{if(i){let o=i.getBoundingClientRect();t.card.style.setProperty("--panel-left",o.left+"px"),t.card.style.setProperty("--panel-width",o.width+"px")}Oi(t)};t.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,e);a&&window.removeEventListener("resize",r),t.floating=!1,Oi(t)},i&&(r(),t.observer=new ResizeObserver(r),t.observer.observe(i),a&&(t.observer.observe(t.card),window.addEventListener("resize",r)))}function Pl(t,e,n){let i=x("style");i.textContent=Jr;let a=e==="navigation",r=x("ha-card",a?"structure-nav":"structure-header"),o=x(a?"nav":"div",a?"":n,r),s={root:t,card:r,frame:o,rows:[],rules:new Map,layout:e,variant:n};if(!a){let l=x(n==="section"?"h2":"h1","heading",o);s.heading=x("button","",l),s.headingArt=x("span","glyph",s.heading),s.headingText=x("span","label",s.heading),s.headingAlert=x("span","status",s.heading)}return s.group=x("div","group",o),a&&(s.empty=x("span","empty",o)),t.replaceChildren(i,r),Tn.set(t,s),a&&Tl(s),s}function jl(t){let e=x("button","item",t.group),n=x("span","glyph",e),i=x("span","caption",e),a=x("span","status",e);return{control:e,art:n,caption:i,badge:a}}function Fl(t,e,n){if(!n){e.selector&&(e.selector.el.replaceWith(e.control),e.selector.chevron.remove(),e.selector=void 0,e.control.classList.remove("select-face"),e.control.removeAttribute("slot"),e.control.removeAttribute("tabindex"));return}if(e.selector)return;let i=document.createComment("");e.control.replaceWith(i),e.selector=Kt(t.root.host,e.control),e.selector.el.className="item select-item selector",e.control.classList.add("select-face"),i.replaceWith(e.selector.el)}function Zr(t,e,n,i){let a=e.states?.[n],r=i.icon??a?.attributes?.icon,o=i.show_icon!==!1&&!!(r||n);t.hidden=!o,o&&((t._icon!==r||t._entity!==n||!t.firstChild)&&(t._icon=r,t._entity=n,t.replaceChildren(r?U(r):Bt(e,n,{}))),t.firstChild?.localName==="ha-state-icon"&&(t.firstChild.hass=e,t.firstChild.stateObj=a))}function Qr(t,e,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&ut(e,{alert_manager:n},a);t.hidden=!r,!r&&t.firstChild&&t.replaceChildren(),r&&t.replaceChildren(r)}function Il(t,e,n,i,a){let{hass:r,root:o,config:s}=t,l=n.entity,c=r.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";Fl(t,e,d),e.item=n,e.control.dataset.pinIndex=String(a+1);let h=e.selector?.el||e.control;h.dataset.classes=n.css_class||"",n.feedback_color?h.style.setProperty("--feedback-color",H(n.feedback_color)):h.style.removeProperty("--feedback-color");for(let f of["start","end"]){let v=n["badge_"+f];v!==void 0&&String(v).trim()?h.setAttribute("data-badge-"+f,String(v).trim()):h.removeAttribute("data-badge-"+f),h.style.setProperty("--badge-"+f,H(n["badge_"+f+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let f=Date.parse(r.states?.[n.feedback_entity]?.state),v=f+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(e.feedbackTimer);let _=Number.isFinite(f)&&f<=Date.now()&&v>0;h.toggleAttribute("data-feedback",_),_&&(e.feedbackTimer=setTimeout(()=>h.removeAttribute("data-feedback"),v))}else h.removeAttribute("data-feedback");e.selector&&(e.selector.el.dataset.pinIndex=e.control.dataset.pinIndex);let p=n.name??c?.attributes?.friendly_name??"",m=n.show_state||n.attribute||d?Ut(r,l,n):"",y=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?p:"",m].filter(Boolean).join(" · ");j(e.caption,y),e.caption.hidden=!y;let g=[p||(i?n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(e.control.setAttribute("aria-label",g),e.control.title=g,Zr(e.art,r,l,n),e.control.classList.toggle("metric",t.variant==="section"&&n.type==="metric"),d&&e.selector.update(r,l,g),!i){jt(e.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(e.art.style.color="");let f=n.color_thresholds?e.art.style.color:H(n.background||n.color,"");h.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:f?`color-mix(in srgb, ${f} 16%, var(--surface))`:"",h.style.opacity=n.opacity==null?"":String(zl(n.opacity,1,0,1))}d||(Q(e.control,r,o.host,l,n),e.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),Qr(e.badge,r,ze(s.alert_manager,n.alert_manager),l)}function Rl(t,e){if(t.connection!==t.hass.connection){for(let r of t.rules.values())r.release();t.rules.clear(),t.connection=t.hass.connection}let n=new Map;function i(r,o){if(!r||r.enabled===!1)return;if(!re(r)){if(Array.isArray(r.conditions))for(let d of r.conditions)i(d,o);return}let s=oe(r,o),l=JSON.stringify(s);if(n.set(r,l),t.rules.has(l)||!t.connection?.subscribeMessage)return;let c={active:!0,release(){this.active=!1,this.stop?.()}};t.rules.set(l,c),Promise.resolve(t.connection.subscribeMessage(d=>{!c.active||d.result===c.result||(c.result=d.result,queueMicrotask(()=>{c.active&&t.root.host.isConnected&&to(t)}))},{type:"subscribe_condition",condition:s})).then(d=>{c.active?c.stop=d:d()}).catch(()=>{})}for(let r of e)if(Array.isArray(r.visibility))for(let o of r.visibility)i(o,r.entity);let a=new Set(n.values());for(let[r,o]of t.rules)a.has(r)||(o.release(),t.rules.delete(r));return n}function to(t){let{hass:e,config:n,card:i}=t,a=t.layout==="navigation";t.itemsConfig!==n&&(t.items=Wi(n),t.itemsConfig=n);let r=t.items,o=Rl(t,r),s=[];for(r.forEach((l,c)=>{let d=t.rows[c]??(t.rows[c]=jl(t)),h=Pt(e,l.visibility,l.entity,p=>t.rules.get(o.get(p))?.result);h&&Il(t,d,l,a,c),(d.selector?.el||d.control).hidden=!h,h&&s.push({...l,index:c})});t.rows.length>r.length;){let l=t.rows.pop();clearTimeout(l.feedbackTimer),(l.selector?.el||l.control).remove()}if(t.group.hidden=!s.length,t.visible=s,a){t.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(t.root.host.editMode||t.root.host.preview);i.classList.toggle("inline",l),i.hidden=!s.length&&!l,t.empty.hidden=!!s.length,!s.length&&l&&j(t.empty,(e.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let c=!l&&!i.hidden;t.floating!==c&&(t.floating=c,Oi(t)),Xr(t)}else{let l=n.entity,c=n.name??e.states?.[l]?.attributes?.friendly_name??l??"";j(t.headingText,String(c)),t.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),t.heading.setAttribute("aria-label",String(c)),Zr(t.headingArt,e,l,n),!n.icon&&n.show_icon!==!0&&t.variant==="page"&&(t.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.icon_opacity_unavailable!=null)&&jt(t.headingArt,{...n,show_background:!1},e,l);let d=n.tap_action??(l?Yr:Gr);t.heading.disabled=d.action==="none"&&!n.hold_action&&!n.double_tap_action,Q(t.heading,e,t.root.host,l,{...n,tap_action:d}),Qr(t.headingAlert,e,n.alert_manager,l)}}function eo(t,e,n,i){let a=i==="header"&&e.variant==="section"?"section":"page",r=Tn.get(t);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==t)&&(Pn(t),r=Pl(t,i,a)),r.config=e,r.hass=n,to(r)}var no=(t,e,n)=>eo(t,e,n,"header"),io=(t,e,n)=>eo(t,e,n,"navigation");function Pn(t){let e=Tn.get(t);if(e){Tn.delete(t);for(let n of e.rows)clearTimeout(n.feedbackTimer);e.stopRoutes?.(),e.observer?.disconnect();for(let n of e.rules.values())n.release()}}function V(t,e,n){let i=String(n);t.getAttribute(e)!==i&&t.setAttribute(e,i)}function ct(t,e){let n=String(e);t.textContent!==n&&(t.textContent=n)}function B(t,e,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",t):document.createElement(t);return e&&V(i,"class",e),i}function jn(t,e){let n=B("style");n.textContent=e;let i=B("ha-card");return t.replaceChildren(n,i),i}function Fn(t,e,n){let i=new Set(mt(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let a=[...i],r=ut(e,n,a);r?(t.badge||(t.badge=B("span","signature-weather-badge"),t.host.append(t.badge)),t.badge.replaceChildren(r)):t.badge&&(t.badge.remove(),t.badge=void 0),_t(t.host,e,n,a)}var De=t=>t.locale?.language||t.language||globalThis.navigator?.language||"en",Bl={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function In(t,e){let n=t.locale?.number_format,i=n==="system"?void 0:Bl[n]??De(t);return new Intl.NumberFormat(i,{...e,useGrouping:n!=="none"})}var ao=`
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
`;var Rn=new WeakMap,Vi=t=>t&&!["unknown","unavailable"].includes(t.state);function Dl(t,e,n,i,a,r=a(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=t.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(e==="hourly"?c.date.getTime()>=o:a(c.date)>=r)).sort((c,d)=>c.date-d.date).slice(0,n),l=s.flatMap(c=>[O(c.temperature),O(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function ql(t){let e=jn(t,ao),n=B("div","sw-canvas"),i=B("div","sw-clock"),a=B("time"),r=B("span");i.append(a,r),i.hidden=!0;let o=B("div","sw-current"),s=B("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=B("div"),c=B("div","sw-name"),d=B("div","sw-condition");l.append(c,d);let h=B("button","sw-current-temperature");h.type="button";let p=B("span"),m=B("span","sw-current-unit");h.append(p,m),o.append(s,l,h);let y=B("div","sw-current-metrics"),g=B("div","sw-toolbar"),f=B("div","sw-tabs");V(f,"role","group"),g.appendChild(f);let v=B("div","sw-forecast"),_=B("div","sw-status");V(_,"role","status");let A=B("div","sw-message"),M=B("ha-icon"),S=B("span");V(A,"role","status"),V(M,"aria-hidden","true"),A.append(M,S),A.hidden=!0;let C=B("div","sw-detail");V(C,"aria-live","polite");let z=B("span","sw-detail-title");C.appendChild(z),n.append(i,o,y,g,v,_,A,C),e.appendChild(n);let u={host:e,canvas:n,current:o,currentIcon:s,name:c,condition:d,temperature:h,temperatureValue:p,temperatureUnit:m,metrics:y,toolbar:g,tabs:f,forecast:v,status:_,detail:C,detailTitle:z,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};u.moreInfo=(L,w)=>{L.stopPropagation(),w&&ft(u.hass,t.host,w,{action:"more-info"},L.currentTarget)},h.addEventListener("click",L=>u.moreInfo(L,u.temperatureEntity)),u.stopSubscription=()=>{let L=u.subscription;L&&(L.active=!1,L.unsubscribe&&Promise.resolve(L.unsubscribe()).catch(()=>{}),u.subscription=null)},u.dispose=()=>{u.disposed=!0,u.stopSubscription(),u.connection?.removeEventListener?.("ready",u.retryForecast),clearTimeout(u.clockTimer),document.removeEventListener("visibilitychange",u.visibility),e.remove()},u.scheduleClock=()=>{if(clearTimeout(u.clockTimer),u.disposed||document.hidden)return;let L=u.layout==="strip"?6e4:36e5;u.clockTimer=setTimeout(()=>{u.render(!0),u.scheduleClock()},L-Date.now()%L+20)},u.visibility=()=>{document.hidden||u.render(!0),u.scheduleClock()},document.addEventListener("visibilitychange",u.visibility),u.retryForecast=()=>{u.phase!=="error"||u.disposed||(u.subscriptionKey=null,u.subscribe(),u.render())},u.subscribe=()=>{u.phase==="error"&&u.weather!==u.failedWeather&&(u.subscriptionKey=null);let L=[u.connection,u.entity,u.period,!!Vi(u.weather),u.types.includes(u.period)];if(u.subscriptionKey&&L.every((E,T)=>E===u.subscriptionKey[T]))return;if(u.stopSubscription(),u.subscriptionKey=L,u.phase=Vi(u.weather)?u.types.includes(u.period)?"loading":"unsupported":"unavailable",u.phase==="unavailable"?u.forecasts={}:u.phase==="unsupported"&&delete u.forecasts[u.period],u.phase!=="loading"||!u.connection?.subscribeMessage){u.phase==="loading"&&(u.phase="unavailable");return}let w=u.subscription={active:!0};u.connection.subscribeMessage(E=>{!w.active||u.disposed||(u.forecasts[u.period]=Array.isArray(E.forecast)?E.forecast:[],u.recordInputs=null,u.phase="ready",u.render(!0))},{type:"weather/subscribe_forecast",forecast_type:u.period,entity_id:u.entity}).then(E=>{w.active?w.unsubscribe=E:Promise.resolve(E()).catch(()=>{})}).catch(()=>{!w.active||u.disposed||(u.forecasts[u.period]=[],u.failedWeather=u.weather,u.phase="error",u.render(!0))})},u.readCurrent=L=>{let w=u.weather,E=Vi(w)?L==="condition"?w.state:w.attributes?.[L]:null,T={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[L],P=w?.attributes?.[T]??(L==="humidity"?"%":"");return{value:L==="condition"?E:O(E),unit:P,entity:u.entity}},u.format=(L,w=0)=>{if(L===null)return"—";w=Math.floor(Math.max(0,Math.min(2,O(w)??0)));let E="number|"+w;return u.formatters.has(E)||u.formatters.set(E,In(u.hass,{minimumFractionDigits:w,maximumFractionDigits:w})),u.formatters.get(E).format(Object.is(L,-0)?0:L)},u.date=(L,w)=>{let E="date|"+w;return u.formatters.has(E)||u.formatters.set(E,new Intl.DateTimeFormat(w==="key"?"en-CA":u.language,{timeZone:u.timeZone,...w==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:w==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(u.hass.locale?.time_format)?{hourCycle:u.hass.locale.time_format==="12"?"h12":"h23"}:{}}:w==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:w==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),u.formatters.get(E).format(L)},u.conditionName=L=>L?u.hass.localize?.("component.weather.entity_component._.state."+L)||u.labels.conditions[L]||L:u.labels.unavailable;let N={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};u.icon=(L,w)=>{V(L,"icon","mdi:"+(N[w]||"weather-cloudy")),L.style.color=["sunny","partlycloudy","clear-night"].includes(w)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(w)?"var(--sw-rain)":"var(--sw-cloud)"};let b={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return u.render=(L=!1)=>{if(u.disposed)return;let w=new Date,E=u.layout==="strip"&&u.options.message_entity?u.hass.states[u.options.message_entity]?.state?.trim():"",T=E&&E!=="unknown"&&E!=="unavailable"?E:"",P=[T,u.optionsKey,u.weather,u.language,u.numberFormat,u.timeZone,u.hass.locale?.time_format,u.hass.config?.unit_system?.temperature,u.forecasts[u.period],u.period,u.phase,u.selected,Math.floor(w.getTime()/36e5)];if(!L&&u.inputs&&P.length===u.inputs.length&&P.every((F,W)=>F===u.inputs[W]))return;if(u.inputs=P,n.classList.toggle("message-slot",u.layout==="strip"&&!!u.options.message_entity),A.hidden=!T,ct(S,T),T){A.title=T;let W=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(T)?"mdi:cake-variant-outline":"mdi:message-text-outline";M.icon!==W&&(M.icon=W)}i.hidden=u.layout!=="strip",i.hidden||(ct(a,u.date(w,"hour")),a.dateTime=w.toISOString(),ct(r,u.date(w,"shortdate")));let I=u.layout!=="strip"&&(u.options.show_current??u.layout==="summary");if(u.current.hidden=!I,n.style.height=u.layout==="strip"&&Number.isFinite(u.options.strip_height)?u.options.strip_height+"px":"",V(n,"data-layout",u.layout),V(n,"aria-label",u.options.name||u.configName||u.labels.weather),I){let F=u.readCurrent("temperature"),W=u.readCurrent("condition");ct(u.name,u.options.name||u.configName||u.weather?.attributes?.friendly_name||u.labels.weather),ct(u.condition,u.conditionName(W.value)),u.icon(u.currentIcon,W.value),ct(u.temperatureValue,u.format(F.value,1)),ct(u.temperatureUnit,F.value===null?"":F.unit),u.temperatureEntity=F.entity,V(u.temperature,"aria-label",u.labels.temperature+" · "+u.temperatureValue.textContent+" "+u.temperatureUnit.textContent)}let J=new Set(["humidity","wind_speed"]),X=[...J].join("|");Object.entries(u.metricNodes).forEach(([F,W])=>{W.el.hidden=!I||!J.has(F)});for(let F of J){let W=u.metricNodes[F];if(!W){let at=B("button","sw-metric");at.type="button";let Z=B("ha-icon");V(Z,"icon","mdi:"+b[F]),V(Z,"aria-hidden","true");let nt=B("span");at.append(Z,nt),u.metrics.appendChild(at),W=u.metricNodes[F]={el:at,value:nt},at.addEventListener("click",dt=>u.moreInfo(dt,W.entity))}let $=u.readCurrent(F);W.el.hidden=!I||$.value===null,W.entity=$.entity,ct(W.value,typeof $.value=="string"?$.value:u.format($.value,0)+($.value===null||!$.unit?"":" "+$.unit)),V(W.el,"aria-label",u.labels[F]+" · "+W.value.textContent),V(W.el,"title",u.labels[F]),u.metricOrder!==X&&u.metrics.appendChild(W.el)}u.metricOrder=X,u.metrics.hidden=!I||!Object.values(u.metricNodes).some(F=>!F.el.hidden);for(let[F,W]of Object.entries(u.tabNodes))W.hidden=u.layout!=="summary"||!u.types.includes(F);for(let F of u.types){if(!u.tabNodes[F]){let $=B("button","sw-tab");$.type="button",u.tabs.appendChild($),u.tabNodes[F]=$,$.addEventListener("click",at=>{at.stopPropagation(),u.period!==F&&(u.period=F,u.selected=0,u.selectedDate=null,u.subscribe(),u.render(!0))})}let W=u.tabNodes[F];ct(W,u.labels[F]),V(W,"aria-pressed",u.period===F),W.hidden=u.layout!=="summary"}u.tabs.hidden=u.layout!=="summary"||u.types.length<2,u.toolbar.hidden=u.tabs.hidden,V(u.tabs,"aria-label",u.labels.forecast);let q=u.weather?.attributes?.temperature_unit||u.hass.config?.unit_system?.temperature||"",D=u.date(w,"key"),tt=T?Math.min(u.count,2):u.count,ht=[u.forecasts[u.period],u.period,u.timeZone,tt,Math.floor(w.getTime()/36e5),["loading","ready"].includes(u.phase)];if(!u.recordInputs||ht.some((F,W)=>F!==u.recordInputs[W])){let F=ht[5]?u.forecasts[u.period]||[]:[];u.recordCache=Dl(F,u.period,tt,w,W=>u.date(W,"key"),D),u.recordInputs=ht}let{records:et,minimum:K,maximum:ot}=u.recordCache;if(u.selectedDate){let F=et.findIndex(W=>W.datetime===u.selectedDate);u.selected=F<0?0:F}u.selected=Math.min(u.selected,Math.max(0,et.length-1)),u.selectedDate=et[u.selected]?.datetime||null,u.records=et;let it=ot-K;if(et.forEach((F,W)=>{let $=u.entries[W];if(!$){let bt=B("button","sw-entry");bt.type="button";let yt=B("span","sw-entry-label"),k=B("ha-icon","sw-entry-icon");V(k,"aria-hidden","true");let R=B("span","sw-high"),Y=B("span","sw-low"),G=B("span","sw-range"),pt=B("span","sw-range-fill"),vt=B("span","sw-range-point");V(G,"aria-hidden","true"),G.append(pt,vt),bt.append(yt,k,R,Y,G),u.forecast.appendChild(bt),$=u.entries[W]={el:bt,label:yt,icon:k,high:R,low:Y,range:G,fill:pt,point:vt},bt.addEventListener("click",zt=>{zt.stopPropagation(),u.selected=W,u.selectedDate=u.records[W]?.datetime,u.render(!0),u.layout==="strip"&&u.moreInfo(zt,u.entity)})}let at=O(F.temperature),Z=O(F.templow),nt=u.date(F.date,"key")===D?u.labels.today:u.date(F.date,"day"),dt=u.period==="hourly"?u.date(F.date,"hour"):nt+(u.period==="twice_daily"?`
`+(F.is_daytime===!1?u.labels.night:u.labels.day):"");ct($.label,dt),u.icon($.icon,F.condition),ct($.high,u.format(at,u.precision)+(at===null?"":"°")),ct($.low,u.period==="hourly"?"":u.format(Z,u.precision)+(Z===null?"":"°")),$.low.hidden=u.period==="hourly"&&u.layout!=="ranges",$.el.hidden=!1;let st=at!==null&&Z!==null&&at!==Z;$.fill.hidden=!st,$.point.hidden=st||at===null,$.fill.style.left=(Math.min(at??0,Z??0)-K)/it*100+"%",$.fill.style.width=Math.abs((at??0)-(Z??0))/it*100+"%",$.point.style.left=((at??0)-K)/it*100+"%",V($.el,"aria-pressed",W===u.selected),V($.el,"aria-label",u.date(F.date,"full")+(u.period==="hourly"?" "+u.date(F.date,"hour"):u.period==="twice_daily"?" "+(F.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(F.condition)+" · "+u.labels.maximum+" "+$.high.textContent+(u.period==="hourly"?"":" · "+u.labels.minimum+" "+$.low.textContent)+" "+q)}),u.entries.slice(et.length).forEach(F=>{F.el.hidden=!0}),u.forecast.hidden=!et.length,u.status.hidden=!!et.length,ct(u.status,u.labels[u.phase]||u.labels.empty),u.detail.hidden=u.layout==="strip"||u.options.show_details===!1||!et.length,et.length){let F=et[u.selected];ct(u.detailTitle,(u.period==="hourly"?u.date(F.date,"hour"):u.date(F.date,"full"))+(u.period==="twice_daily"?" · "+(F.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(F.condition));let W={precipitation_probability:{icon:"water-outline",unit:"%",name:u.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:u.weather?.attributes?.precipitation_unit||"",name:u.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:u.weather?.attributes?.wind_speed_unit||"",name:u.labels.wind_speed}};for(let[$,at]of Object.entries(W)){let Z=u.detailNodes[$];if(!Z){let dt=B("span","sw-detail-metric"),st=B("ha-icon"),bt=B("span");V(st,"icon","mdi:"+at.icon),V(st,"aria-hidden","true"),dt.append(st,bt),C.appendChild(dt),Z=u.detailNodes[$]={el:dt,value:bt}}let nt=O(F[$]);Z.el.hidden=nt===null,ct(Z.value,u.format(nt,at.precision)+(nt===null||!at.unit?"":" "+at.unit)),V(Z.el,"aria-label",at.name+" · "+Z.value.textContent),V(Z.el,"title",at.name)}}},u}function ro(t){Rn.get(t)?.dispose(),Rn.delete(t)}function oo(t,e,n){let i=Rn.get(t),a=!i;i||(i=ql(t),Rn.set(t,i));let r=i.layout;i.hass=n,i.options=e,i.configName=e.name,i.layout=["strip","ribbon","ranges","summary"].includes(e.presentation)?e.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,O(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,O(i.options.precision)??0)));let o=De(n),s=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[o,s,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=o,i.numberFormat=s,i.timeZone=l;let d=o.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let h=i.options.entity||e.entity,p=n.connection;(i.entity!==h||i.connection!==p)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=h,i.connection=p,i.period=null,p?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[h];let m=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,y])=>m&y).map(([y])=>y),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=e,i.subscribe(),i.render(),Fn(i,n,e),(a||r!==i.layout)&&i.scheduleClock()}var so=`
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

`;var Bn=new WeakMap;function Ol(t,e){let n=O(t);if(n===null&&typeof t=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(t.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+e)%360+360)%360}function lo(t,e){if(!Array.isArray(t))return[];let n=[],i=!0;for(let a of t){let r=O(a.lu??a.lc),o=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:e(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function Wl(t,e,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:o=null,calmThreshold:s=0}){let l=lo(t?.[i],C=>Ol(C,r)),c=a?lo(t?.[a],O):[],d=Array(16).fill(0),h=Array.from({length:16},()=>Array(4).fill(0)),p=Array(16).fill(0),m=Array(16).fill(null),y=0,g=0,f=e,v=null,_=null,A=0,M=0;for(;f<n;){for(;y<l.length&&l[y].time<=f;)v=l[y++].value;for(;g<c.length&&c[g].time<=f;)_=c[g++].value;let C=Math.min(n,l[y]?.time??n,c[g]?.time??n),z=C-f;if(!a||_!==null&&_>=0){if(a&&_<=s)A+=z;else if(v!==null){let u=Math.round(v/22.5)%16;if(d[u]+=z,M+=z,a&&z>0&&(p[u]+=_*z,m[u]=Math.max(m[u]??_,_),o!==null)){let N=_*o;h[u][N<5?0:N<10?1:N<20?2:3]+=z}}}f=C}let S=M?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:h,speedTotals:p,speedMaxima:m,wind:M,calm:A,covered:M+A,dominant:S,start:e,end:n}}function Vl(t){let e=jn(t,so),n=B("div","swr-card"),i=B("div","swr-toolbar"),a=B("div","swr-tabs");V(a,"role","group"),i.append(a);let r=B("div","swr-chart"),o=B("svg","swr-svg",!0);V(o,"viewBox","0 0 320 320"),V(o,"role","group");for(let w of[39,79,118]){let E=B("circle","swr-grid",!0);V(E,"cx",160),V(E,"cy",160),V(E,"r",w),o.append(E)}let s=B("path","swr-grid",!0);V(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(w,E)=>{let T=B("path","swr-band swr-band-"+E,!0);return V(T,"aria-hidden",!0),o.append(T),T})),c=Array.from({length:16},()=>{let w=B("path","swr-sector",!0);return V(w,"role","button"),o.append(w),w}),d=[[160,22],[298,160],[160,298],[22,160]].map(([w,E])=>{let T=B("text","swr-cardinal",!0);return V(T,"x",w),V(T,"y",E),o.append(T),T}),h=B("div","swr-tooltip");V(h,"role","status"),h.hidden=!0,r.append(o,h);let p=B("div","swr-legend");V(p,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((w,E)=>{let T=B("div","swr-legend-item"),P=B("span","swr-swatch swr-band-"+E),I=B("span");return V(P,"aria-hidden",!0),ct(I,w),T.append(P,I),p.append(T),I}),y=B("div","swr-legend-unit");ct(y,"km/h"),p.append(y);let g=B("div","swr-status");V(g,"role","status");let f=B("div","swr-footer"),v=B("div"),_=B("div","swr-frequency"),A=B("div","swr-calm"),M=B("div","swr-label"),S=B("div","swr-value");v.append(M,S);let C=B("div","swr-label"),z=B("div","swr-value");_.append(C,z);let u=B("div","swr-label"),N=B("div","swr-value");A.append(u,N),f.append(v,_,A),n.append(i,r,p,g,f),e.append(n);let b={host:e,canvas:n,toolbar:i,tabs:a,chart:r,svg:o,sectors:c,bands:l,cardinals:d,tooltip:h,legend:p,legendLabels:m,status:g,footer:f,dominantLabel:M,dominantValue:S,frequencyLabel:C,frequencyValue:z,calm:A,calmLabel:u,calmValue:N,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};b.clearTimer=()=>{clearTimeout(b.timer),b.timer=null},b.active=()=>!b.disposed&&e.isConnected&&!document.hidden&&e.getClientRects().length>0;let L=b.active();return b.resize=new ResizeObserver(()=>{let w=b.active();L!==w&&(L=w,w?b.load():b.clearTimer())}),b.resize.observe(e),b.schedule=()=>{if(b.clearTimer(),b.active()&&b.directionEntity&&typeof b.hass.callWS=="function"){let w=b.cache.get(b.period),E=b.retryAt||(w?.loadedAt||Date.now())+b.refresh*1e3,T=b.inFlight?b.refresh*1e3:Math.max(1e3,E-Date.now());b.timer=setTimeout(()=>{b.active()&&b.load()},T)}},b.dispose=()=>{b.disposed=!0,b.generation++,b.clearTimer(),b.cache.clear(),b.resize.disconnect(),b.connection?.removeEventListener?.("ready",b.retryHistory),document.removeEventListener("visibilitychange",b.visibility),e.remove()},b.retryHistory=()=>{b.phase!=="error"||b.disposed||(b.retryAt=0,b.load())},b.visibility=()=>{document.hidden?b.clearTimer():b.active()&&b.load()},document.addEventListener("visibilitychange",b.visibility),n.addEventListener("click",w=>{w.stopPropagation()}),r.addEventListener("click",w=>{c.includes(w.target)||(b.selected=null,b.hovered=null,b.render())}),c.forEach((w,E)=>{let T=()=>{b.hovered=null,b.selected=b.selected===E?null:E,b.render()};w.addEventListener("pointerenter",P=>{P.pointerType!=="touch"&&(b.hovered=E,b.render())}),w.addEventListener("pointerleave",()=>{b.hovered=null,b.render()}),w.addEventListener("click",P=>{P.stopPropagation(),T()}),w.addEventListener("keydown",P=>{P.key==="Enter"||P.key===" "?(P.preventDefault(),P.stopPropagation(),T()):P.key==="Escape"&&(b.selected=null,b.hovered=null,b.render())})}),b.load=async()=>{if(b.clearTimer(),!b.active())return;if(!b.directionEntity||typeof b.hass.callWS!="function"){b.phase="configuration",b.render();return}let w=b.period,E=b.cache.get(w);if(E&&Date.now()-E.loadedAt<b.refresh*1e3){b.phase="ready",b.render(),b.schedule();return}if(b.retryAt>Date.now()){b.render(),b.schedule();return}if(b.inFlight){b.schedule();return}let T=++b.generation,P=Date.now(),I=P-w*36e5;b.inFlight=!0,b.phase=E?"ready":"loading",b.render();try{let J=await b.hass.callWS({type:"history/history_during_period",start_time:new Date(I).toISOString(),end_time:new Date(P).toISOString(),entity_ids:[...new Set([b.directionEntity,b.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(b.disposed||T!==b.generation)return;b.cache.set(w,{data:Wl(J,I,P,b),loadedAt:Date.now()}),b.retryAt=0,b.phase="ready"}catch{if(b.disposed||T!==b.generation)return;b.phase="error",b.retryAt=Date.now()+b.refresh*1e3}finally{!b.disposed&&T===b.generation&&(b.inFlight=!1,b.render(),b.schedule())}},b.format=w=>b.number.format(w),b.duration=(w,E=!1)=>{let T=Math.round(w/6e4);return T<60?b.format(T)+" min":b.format(Math.floor(T/60))+" h"+(T%60?" "+(E?b.format(T%60).padStart(2,b.format(0)):b.format(T%60)+" min"):"")},b.sectorPath=(w,E,T=6)=>{let P=(X,q)=>{let D=(q-90)*Math.PI/180;return[160+X*Math.cos(D),160+X*Math.sin(D)].map(tt=>tt.toFixed(2)).join(" ")},I=w*22.5-9.5,J=w*22.5+9.5;return"M "+P(T,I)+" L "+P(E,I)+" A "+E.toFixed(2)+" "+E.toFixed(2)+" 0 0 1 "+P(E,J)+" L "+P(T,J)+" A "+T.toFixed(2)+" "+T.toFixed(2)+" 0 0 0 "+P(T,I)+" Z"},b.render=()=>{if(b.disposed)return;let w=[b.phase,b.period,b.cache.get(b.period)?.loadedAt,b.selected,b.hovered,b.formatKey,b.inFlight,b.showPeriodButtons].join("|");if(b.renderKey===w)return;b.renderKey=w,i.hidden=!b.showPeriodButtons,ct(M,b.labels.dominant),ct(C,b.labels.frequency),ct(u,b.labels.calmShort),A.hidden=!b.speedEntity,V(f,"data-has-calm",!!b.speedEntity),V(a,"aria-label",b.labels.period),V(o,"aria-label",b.labels.rose),[1,24,168].forEach((X,q)=>{let D=b.tabNodes[q];D||(D=B("button","swr-tab"),D.type="button",a.append(D),b.tabNodes[q]=D,D.addEventListener("click",tt=>{tt.stopPropagation(),b.period!==X&&(b.period=X,b.selected=null,b.hovered=null,b.generation++,b.inFlight=!1,b.retryAt=0,b.load())})),ct(D,b.labels.tabs[q]),V(D,"aria-pressed",b.period===X)}),d.forEach((X,q)=>ct(X,b.labels.cardinals[q]));let E=b.cache.get(b.period),T=E?.data,P=b.phase==="ready"&&T?.wind>0;r.hidden=!P,g.hidden=P,h.hidden=!0;let I=P&&b.speedEntity&&b.speedFactor!==null;if(p.hidden=!I,V(o,"data-speed-bands",!!I),V(p,"aria-label",b.labels.speedBands),V(n,"aria-busy",!!b.inFlight),ct(g,b.phase==="ready"?T?.calm>0?b.labels.calm:b.labels.empty:b.labels[b.phase]||b.labels.loading),ct(S,P?b.labels.directions[T.dominant]:b.phase==="ready"&&T?.calm>0?b.labels.calmShort:"—"),ct(z,P?b.format(T.bins[T.dominant]/T.wind*100)+" %":"—"),ct(N,b.speedEntity&&b.phase==="ready"&&T?.covered>0?b.duration(T.calm,!0):"—"),V(f,"title",T&&b.phase==="ready"?b.labels.coverage+" "+b.duration(T.covered)+" / "+b.duration(T.end-T.start)+(b.speedEntity?" · "+b.labels.calmShort+" "+(T.covered>0?b.duration(T.calm):"—"):""):""),V(f,"aria-description",f.getAttribute("title")),!P)return;let J=b.formatKey+"|"+b.speedUnit+"|"+!!I;if(b.chartData!==T||b.chartKey!==J){b.chartData=T,b.chartKey=J;let X=Math.max(...T.bins);b.sectorDetails=c.map((q,D)=>{let tt=T.bins[D],ht=tt/T.wind*100,et=b.labels.directions[D]+" · "+b.format(ht)+" %",K=b.speedEntity&&tt?`
`+b.labels.mean+" : "+b.format(T.speedTotals[D]/tt)+(b.speedUnit?" "+b.speedUnit:"")+`
`+b.labels.maximum+" : "+b.format(T.speedMaxima[D])+(b.speedUnit?" "+b.speedUnit:""):"",ot=et+" · "+b.duration(tt)+K,it=0,F=W=>Math.sqrt(36+13888*W/X);return l[D].forEach((W,$)=>{let at=I?T.speedBins[D][$]:0;V(W,"d",at?b.sectorPath(D,F(it+at),F(it)):""),it+=at}),V(q,"d",tt?b.sectorPath(D,Math.sqrt(36+13888*tt/X)):""),V(q,"tabindex",tt?0:-1),V(q,"aria-hidden",!tt),V(q,"aria-label",ot),K?et+`
`+b.labels.duration+" : "+b.duration(tt)+K:ot})}c.forEach((X,q)=>{V(X,"aria-pressed",b.selected===q),(b.hovered??b.selected)===q&&T.bins[q]&&(ct(h,b.sectorDetails[q]),h.hidden=!1)})},b}function co(t){Bn.get(t)?.dispose(),Bn.delete(t)}function uo(t,e,n){let i=Bn.get(t);i||(i=Vl(t),Bn.set(t,i)),i.hass=n;let a=e,r=e.entity,o=a.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,d=a.show_period_buttons!==!1,h=[r,o,s].join("|"),p=i.connection!==n.connection;p&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==h||p)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=h,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let m=De(n),y=m.toLowerCase().startsWith("fr"),g=n.locale?.number_format,f=m+"|"+g;i.formatKey!==f&&(i.number=In(n,{maximumFractionDigits:1}),i.formatKey=f),(!i.labels||i.french!==y)&&(i.french=y,i.labels=y?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let v=h+"|"+c;i.active()?i.loadKey!==v||!i.timer&&!i.inFlight?(i.loadKey=v,i.load()):i.render():i.clearTimer(),Fn(i,n,e)}var $l={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},qe=new Map,Oe=(t,e,n)=>Math.min(n,Math.max(e,t));function po(t,e,n){let i=Math.floor(Oe(O(n)??0,0,6)),a=t.locale?.number_format,r=a==="system"?void 0:$l[a]??t.locale?.language??t.language,o=JSON.stringify([r,a,i]);return qe.has(o)||(qe.size>=48&&qe.clear(),qe.set(o,new Intl.NumberFormat(r,{useGrouping:a!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),qe.get(o).format(Object.is(e,-0)?0:e)}var mo=`:host {display:block; min-width:0}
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
`;var Dn=[1,2,3,4,5,6],Hl=0;function rt(t,e,n){let i=String(n);t.getAttribute(e)!==i&&t.setAttribute(e,i)}function We(t,e){t.textContent!==e&&(t.textContent=e)}function gt(t,e,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",t):document.createElement(t);return e&&rt(i,"class",e),i}var $i=(t,e)=>Math.hypot(e[0]-t[0],e[1]-t[1]);function ho(t,e,n){let i=n/($i(t,e)||1);return[t[0]+(e[0]-t[0])*i,t[1]+(e[1]-t[1])*i]}function Kl(t){let e=t[0],n=t.at(-1),i=`M${e.join(" ")}`;if(t.length===3){let a=t[1],r=Math.min(26,$i(e,a)*.78,$i(a,n)*.56),o=ho(a,e,r),s=ho(a,n,r);i+=` L${o.join(" ")} Q${a.join(" ")} ${s.join(" ")}`}return`${i} L${n.join(" ")}`}function Ul(t,e){let n=gt("g","sf-edge",!0),i=gt("defs",void 0,!0),a=gt("linearGradient",void 0,!0);rt(a,"id",e+"-light");for(let[c,d]of[["0%","0"],["66%",".88"],["100%","1"]]){let h=gt("stop","sf-reflection-color",!0);rt(h,"offset",c),rt(h,"stop-opacity",d),a.appendChild(h)}let r=gt("mask",void 0,!0);rt(r,"id",e+"-mask"),rt(r,"maskUnits","userSpaceOnUse");for(let[c,d]of[["x",0],["y",0],["width","100%"],["height","100%"]])rt(r,c,d);let o=gt("path","sf-mask-stroke",!0);r.appendChild(o),i.append(a,r);let s=gt("path","sf-line",!0),l=gt("g","sf-reflections",!0);return rt(l,"mask",`url(#${e}-mask)`),n.append(i,s,l),t.appendChild(n),{group:n,line:s,maskStroke:o,pulses:l,gradient:e+"-light",particles:[]}}function fo(t){let e=gt("style");e.textContent=mo;let n=gt("ha-card"),i=gt("div","sf-canvas");rt(i,"role","group");let a=gt("svg","sf-wires",!0);rt(a,"aria-hidden",!0),i.append(a),n.append(i),t.replaceChildren(e,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o="signature-flow-"+ ++Hl,s=p=>{p.key==="Tab"&&rt(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",d=p=>{let m=(p.animation?.currentTime??0)%1e3/1e3;return p.motionDirection<0?1-m:m},h=(p,m)=>{p.animation.currentTime=Math.min((p.motionDirection<0?1-m:m)*1e3,999.9999)};r.updateMotion=p=>{let m=!!(p.direction&&!p.hidden&&p.length&&p.speed),y=r.motionPreference?.matches;if(!m||y){p.particles.forEach(S=>{rt(S.flow,"display","none"),y?(S.animation?.cancel(),S.animation=null):S.animation&&S.animation.playState!=="paused"&&S.animation.pause()});return}if(!c||document.hidden){for(let{animation:S}of p.particles)S&&S.playState!=="paused"&&S.pause();return}let g=Math.min(24,Math.max(8,p.length*.6)),f=Math.min(p.demand,Math.max(1,Math.floor(p.length/(g+12)))),v=p.count!==f||p.spacedLength!==p.length,_=p.particles[0]?.animation?d(p.particles[0]):0;for(;p.particles.length<f;){let S=gt("g","sf-flow",!0),C=gt("rect","sf-reflection",!0);rt(C,"fill",`url(#${p.gradient})`),rt(C,"y",-2.7),rt(C,"height",5.4),rt(C,"rx",2.7),S.appendChild(C),S.style.setProperty("offset-path",p.motion),p.pulses.appendChild(S),p.particles.push({flow:S,reflection:C})}let A=p.direction<0?"reverse":"normal",M=p.speed/p.length;p.particles.forEach((S,C)=>{if(rt(S.flow,"display",C<f?"inline":"none"),C>=f){S.animation&&S.animation.playState!=="paused"&&S.animation.pause();return}rt(S.reflection,"width",g),rt(S.reflection,"x",2.7-g);let z=v||!S.animation?(_+C/f)%1:d(S);S.animation?(S.motionDirection!==p.direction||v)&&(S.motionDirection!==p.direction&&S.animation.effect.updateTiming({direction:A}),S.motionDirection=p.direction,h(S,z)):(S.animation=S.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:A}),S.motionDirection=p.direction,S.rate=null,h(S,z)),S.rate!==M&&(S.animation.updatePlaybackRate(M),S.rate=M),S.animation.playState==="paused"&&S.animation.play()}),p.count=f,p.spacedLength=p.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=p=>{typeof requestAnimationFrame=="function"&&((p===void 0?Dn:[p]).forEach(m=>r.fitTargets.add(m)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let m=[...r.fitTargets].filter(f=>!r.nodes[f].el.hidden),y=m.map(f=>r.nodes[f]);r.fitTargets.clear(),y.forEach(f=>{f.number.style.fontSize=""});let g=y.map(f=>{let v=f.number.getBoundingClientRect().width,_=f.value.parentElement.getBoundingClientRect().width-f.unit.getBoundingClientRect().width-2;return v>_&&_>0?parseFloat(getComputedStyle(f.value).fontSize)*_/v:null});y.forEach((f,v)=>{g[v]!==null&&(f.number.style.fontSize=g[v]+"px")}),r.updateLeftConnections(m)})))},r.updateLeftConnections=(p=[1,2,3])=>{if(!r.center)return;let m=p.filter(_=>[1,2,3].includes(_)&&!r.edges[_].hidden&&(_===2||i.classList.contains("sf-narrow")));if(!m.length)return;let{x:y,y:g}=r.center,f=i.getBoundingClientRect().left;m.map(_=>{let A=r.nodes[_],M=_===2?g:r.center[_],S=(A.unit.textContent?A.unit:A.number).getBoundingClientRect().right,C=Math.min(y-10,S-f+12);return[_,_===2?[[C,g],[y,g]]:[[C,M],[y,M],[y,g]]]}).forEach(([_,A])=>r.route(_,A))},r.draw=()=>{let p=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",p);let m=i.getBoundingClientRect();if(!m.width||!m.height)return;let y=m.width-(p?8:0);i.classList.toggle("sf-narrow",y<460),i.classList.toggle("sf-small",y<352);let g=z=>{let u=r.nodes[z].el.getBoundingClientRect();return{left:u.left-m.left,right:u.right-m.left,top:u.top-m.top,bottom:u.bottom-m.top,cx:(u.left+u.right)/2-m.left,cy:(u.top+u.bottom)/2-m.top}},f=g(1),v=g(3),_=g(5),A=m.width/2,M=m.height*r.middlePosition/100;r.center={x:A,y:M,1:f.cy,3:v.cy},rt(a,"viewBox","0 0 "+m.width+" "+m.height);let S=r.route=(z,u)=>{let N=r.edges[z],b=Kl(u);if(N.line.getAttribute("d")===b)return;let L=N.length&&N.points?.length===u.length&&N.points.slice(1).every((P,I)=>P[0]===u[I+1][0]&&P[1]===u[I+1][1]),w=N.particles[0],E=L&&w?.animation?(1-d(w))*N.length:null;rt(N.line,"d",b),rt(N.maskStroke,"d",b);let T='path("'+b+'")';N.motion=T,N.particles.forEach(P=>P.flow.style.setProperty("offset-path",T)),N.length=N.line.getTotalLength(),N.points=u,E!==null&&N.length&&h(w,Math.max(0,Math.min(1,1-E/N.length))),r.updateMotion(N)},C=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!C&&S(1,[[A,f.bottom],[A,M]]),r.updateLeftConnections(),r.edges[5].hidden||S(5,[[A,M],[_.left,M]]),!r.edges[3].hidden&&!C&&S(3,[[A,v.top],[A,M]]);for(let z of[4,6]){if(r.edges[z].hidden)continue;let u=g(z);if(z===4){let N=r.nodes[z],b=Math.max(0,N.label.getBoundingClientRect().top-m.top-u.top),L=Math.max(N.number.getBoundingClientRect().bottom,N.unit.textContent.trim()?N.unit.getBoundingClientRect().bottom:-1/0,N.secondary.textContent.trim()?N.secondary.getBoundingClientRect().bottom:-1/0)-m.top,w=Math.max(0,u.bottom-L-b);S(z,[[u.cx,u.bottom-w],[u.cx,_.top-w]])}else S(z,[[u.cx,u.top],[u.cx,_.bottom]])}r.fitValues(),rt(r.junction,"cx",A),rt(r.junction,"cy",M)};for(let p of Dn){let m=gt("div","sf-node sf-slot-"+p),y=gt("span","sf-icon"),g=gt("ha-icon");g.setAttribute("aria-hidden","true"),y.appendChild(g),y.appendChild(gt("ha-ripple"));let f=gt("span","sf-content"),v=gt("span","sf-label"),_=gt("span","sf-value"),A=gt("span"),M=gt("span","sf-unit");_.append(A,M);let S=gt("span","sf-secondary");for(let C of[m,_,S])C.dataset.pinIndex=String(p);f.append(v,_,S),m.append(y,f),i.appendChild(m),r.nodes[p]={el:m,icon:g,label:v,value:_,number:A,unit:M,secondary:S,iconBox:y},r.edges[p]=Ul(a,o+"-"+p)}return r.junction=gt("circle","sf-junction",!0),rt(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(p=>{let{intersectionRect:m}=p.at(-1),y=m.width>0&&m.height>0;c!==y&&(c=y,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(p=>p.particles.forEach(m=>m.animation?.cancel()))},r}var qn=new WeakMap,xo=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function Jl(t,e){if(typeof t!="string")return;if(xo.test(t.trim()))return t.trim();if(!/{[{%#]/.test(t))return;let n=t.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&e}function go(t,e,n,i,a){let r=n[i],o=Jl(r,a),s=o&&t.states?.[o],l=typeof r=="string"&&xo.test(r.trim()),c=i==="primary"?e.primary_unit:void 0,d,h="";if(l){let p=O(s?.state),m=p===null?null:O(p*(O(i==="primary"?e.primary_scale:1)??1));if(m!==null){let y=(i==="primary"?e.primary_precision:void 0)??t.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision;d=po(t,m,y),h=String(c??s.attributes?.unit_of_measurement??"")}else{let y=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),g=(t.locale?.language||t.language||"").startsWith("fr");d=y?i==="primary"?"—":g?"Indisponible":"Unavailable":s.state}}else{let p=e[i];d=String((p&&typeof p=="object"?p.text:p)??"").trim(),d?h=String(c??""):i==="primary"&&(d="—")}return{entity:o,state:s,direct:l,value:d,unit:h}}function Gl(t,e,n,i){let a=n.direct?n.state:void 0,r=O(a?.state),o=O(t.primary_scale)??1,s=r===null?null:O(r*o*(t.invert_flow===!0?-1:1)),l=String(t.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,O(t.deadband)??0),d=t.animate===!1||s===null||Math.abs(s)<=c?0:Math.sign(s),h=(M,S)=>O(t.animation?.[M])??O(e.animation?.[M])??S,p=Oe(Math.floor(h("max_arrows",5)),1,12),m=Math.max(1,h("reference",1e4)),y=l==="kW"?1e3:l==="MW"?1e6:1,g=Math.min(1,Math.abs(s??0)*y/m),f=1+(p-1)*g,v=i===void 0||Math.abs(f-i)>.6?Math.round(f):i,_=Math.max(1,h("speed",24)),A=d?Math.round(_*(1+1.6*Math.sqrt(g))):_;return{direction:d,demand:Oe(v,1,p),speed:A}}function Hi(t,e,n,i,a,r){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:a[r+"tap_action"]??o,hold_action:a[r+"hold_action"]??o,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};Q(t,e,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return rt(t,"aria-disabled",!l),rt(t,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function bo(t,e,n,i){let a=n.alert_manager?.show_badge===!1?null:Ue(e,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,e.locale?.language,e.language]):null;t.badgeKey!==r&&(t.badgeKey=r,t.badge?.remove(),t.badge=a&&ut(e,n,i),t.badge&&t.iconBox.append(t.badge))}function yo(t,e,n,i=e){let a=qn.get(t);(!a||a.host.parentNode!==t)&&(Ki(t),a=fo(t),qn.set(t,a));let r=a.hass,o=a.config===e&&a.original===i&&r&&r.language===n.language&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=e,a.original=i,a.hass=n;let s=e.slots||{},l=g=>!!(s[g]&&s[g].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),h=l(3)||l(6),p=d===h?50:d?75:25,m=Oe(O(e.height)??310,280,600),y=!a.drawn||p!==a.middlePosition||m!==a.height;a.middlePosition=p,a.height=m,a.host.style.setProperty("--sf-full-height",m+"px"),rt(a.host,"data-sf-rows",1+Number(d)+Number(h)),a.canvas.style.setProperty("--sf-middle-position",p+"%"),rt(a.canvas,"aria-label",e.name||(c?"Flux":"Flows"));for(let g of Dn){let f=a.nodes[g],v=a.edges[g],_=s[g]||{},A=i.slots?.[g]||_,M=!l(g),S=M||[4,6].includes(g)&&!l(5);if((f.el.hidden!==M||v.hidden!==S)&&(y=!0),f.el.hidden=M,v.hidden=S,rt(v.group,"display",S?"none":"inline"),M){v.wasHidden=!0,a.updateMotion(v);continue}if(o&&f.sourceIds&&f.sourceIds.every((I,J)=>n.states?.[I]===f.sourceStates[J])){bo(f,n,e,f.sourceIds);continue}let C=go(n,_,A,"primary",e.entity),z=go(n,_,A,"secondary",e.entity),u=z.value+(z.unit?" "+z.unit:""),N=String(_.name??C.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+g),b=H(_.color,"var(--secondary-text-color, #676767)"),L=_.icon||C.state?.attributes?.icon||"mdi:flash",w=Gl(_,e,C,v.demand),E=v.wasHidden!==S||v.direction!==w.direction||v.speed!==w.speed||v.demand!==w.demand;Object.assign(v,w,{wasHidden:S}),f.el.style.getPropertyValue("--sf-color")!==b&&(f.el.style.setProperty("--sf-color",b),v.group.style.setProperty("--sf-color",b)),(f.number.textContent!==C.value||f.unit.textContent!==(C.unit?" "+C.unit:""))&&a.fitValues(g),g===4&&f.secondary.textContent!==u&&(y=!0),We(f.label,N),We(f.number,C.value),We(f.unit,C.unit?" "+C.unit:""),We(f.secondary,u),rt(f.secondary,"title",u),rt(f.icon,"icon",L),rt(v.group,"data-direction",w.direction),E&&a.updateMotion(v);let T=[...new Set([C.entity,z.entity].filter(Boolean))];f.sourceIds=T,f.sourceStates=T.map(I=>n.states?.[I]),bo(f,n,e,T),rt(f.el,"aria-label",[N,C.value+(C.unit?" "+C.unit:""),u].filter(Boolean).join(" · ")),rt(f.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+N),Hi(f.el,n,t.host,C.entity,_,""),Hi(f.value,n,t.host,C.entity,_,"primary_");let P=Hi(f.secondary,n,t.host,z.entity,_,"secondary_");f.secondary.classList.toggle("sf-detail",!!u&&P),u||rt(f.secondary,"tabindex",-1)}_t(a.host,n,e,mt(i)),rt(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),y&&a.draw(),a.drawn=!0}function Ki(t){qn.get(t)?.dispose(),qn.delete(t)}var Ae=new WeakMap,Ui={action:"more-info"},vo=Ze+`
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
`;function Yl(t,e,n){return String(t.language??t.locale?.language??"fr").startsWith("fr")?e:n}function On(t){let e=Ae.get(t);e&&(Ae.delete(t),e.delegated&&nn(t))}function Xl(t,e){let n=Ae.get(t);if(n&&n.kind===e)return n;On(t);let i=x("style");i.textContent=vo;let a=x("ha-card","equipment "+e);return t.replaceChildren(i,a),n={kind:e,card:a,root:t},Ae.set(t,n),n}function Zl(t,e,n){let i=mt(e);t.badge??=x("span","badge-slot",t.card);let a=ut(n,e,i);t.badge.replaceChildren(...a?[a]:[]),_t(t.card,n,e,i)}function Ql(t,e,n){let i=Ae.get(t);if(i?.kind!=="animation"&&(On(t),i={kind:"animation",delegated:!0,root:t},Ae.set(t,i)),i.raw!==e){i.raw=e;let a=[...e.sub_buttons??[]];!a.length&&e.entity?.startsWith("switch.")&&a.push({entity:e.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,o)=>{i.animations[o]&&(a[o]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...e,controls:!1,sub_buttons:a}}e.entity?.startsWith("light.")&&e.state==null&&!e.attribute&&(i.compact.state=ko(n,e)),en(t,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==t)&&(i.style=x("style","",t),i.style.textContent=vo),t.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let o=t.querySelector('[data-pin-index="'+(r+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function wo(t,e,n){let i=!!e&&e.state!=="unavailable"&&(e.state!=="unknown"||t.entity?.startsWith("scene.")),a=!!t.selection_entity&&n?.states?.[t.selection_entity]?.state===t.name&&(!t.selection_light||n?.states?.[t.selection_light]?.state==="on");return{available:i,selected:a}}function tc(t){let e=(Array.isArray(t)?t:String(t??"").split(",")).map(n=>String(n).trim());return e.length===3&&e.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+e.join(",")+")":"none"}function _o(t){if(!t||["unknown","unavailable"].includes(t.state))return null;if(t.state==="off")return 0;let e=t.attributes.brightness;return typeof e=="number"&&Number.isFinite(e)?Math.round(Math.max(0,Math.min(255,e))*100/255):null}function ko(t,e){let{entity:n,attribute:i}=e;if(e.state!=null)return String(e.state);if(i)return Nt(t,n,i);let a=t.states?.[n],r=a?.attributes?.brightness;if(e.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let o=(t.language||t.locale?.language||"").startsWith("fr");return a.state==="off"?o?"Éteinte":"Off":Number.isFinite(r)?_o(a)+" %":o?"Allumée":"On"}return!n?.startsWith("light.")||e.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?Nt(t,n):t.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(t.locale?.language??t.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function ec(t,e){let n=Number(e);if(!/^light\.[a-z0-9_]+$/.test(t)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:t};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function nc(t,e,n){let i=x("button","hue-tile "+e,t);n&&(i.dataset.pinIndex=String(n));let a=e==="light"?U("mdi:lightbulb"):null;a&&i.append(a);let r=x("span","name",i),o=e==="light"?x("span","state",i):null;return{button:i,name:r,state:o,icon:a,mode:e}}function ic(t,e,n,i){let a=i.states?.[n.entity],{available:r,selected:o}=wo(n,a,i),s=n.name??a?.attributes?.friendly_name??n.entity??"";j(t.name,s),t.button.disabled=!r,t.button.setAttribute("aria-label",s);let l;if(t.mode==="scene")t.button.style.setProperty("--palette",tc(n.palette)),t.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:Ui;else{t.state.hidden=n.show_state===!1,j(t.state,ko(i,n));let c=se(a,!1);t.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?a?.state==="on"?H(n.color,""):"var(--secondary-text-color)":"";t.icon.style.color=H(n.icon_color,c?"rgb("+c.join(",")+")":d),t.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:Ui}Q(t.button,i,e,n.entity,{...n,tap_action:n.tap_action??l})}function ac(t,e){let n=x("div","brightness",t),i=x("button","preset-main",n),a=U("mdi:lightbulb");x("span","icon",i).append(a);let r=x("span","name",i),o=x("output","",i),s=x("input","",n);s.type="range",s.min="0",s.max="100",s.step="1",s.dataset.pinIndex="1";let l={wrap:n,button:i,name:r,out:o,input:s,icon:a};return s.addEventListener("pointerdown",()=>{l.dragging=!0}),s.addEventListener("pointercancel",()=>{l.dragging=!1,Ji(l,e,l.config,l.hass)}),s.addEventListener("input",()=>{s.style.setProperty("--brightness",s.value+"%"),j(o,s.value+" %")}),s.addEventListener("change",()=>{l.dragging=!1;let c=ec(l.config.entity,s.value);!s.disabled&&c&&ft(l.hass,e,l.config.entity,c,s)===!1&&Ji(l,e,l.config,l.hass)}),s.addEventListener("pointerup",()=>{l.dragging=!1}),s.addEventListener("blur",()=>{l.dragging=!1}),l}function Ji(t,e,n,i){t.hass=i,t.config=n;let a=i.states?.[n.entity],r=_o(a),{available:o}=wo(n,a,i),s=a?.attributes?.supported_color_modes;t.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(c=>c==="onoff"||c==="unknown"),t.wrap.style.setProperty("--accent",H(n.color)),t.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let l=n.name??a?.attributes?.friendly_name??n.entity??"";j(t.name,l),t.dragging||(t.input.value=String(r??0),t.input.style.setProperty("--brightness",t.input.value+"%"),j(t.out,r==null?"—":r+" %")),t.input.setAttribute("aria-label",Yl(i,"Luminosité","Brightness")+" · "+l),Q(t.button,i,e,n.entity,{...n,tap_action:n.tap_action??Ui})}function Ao(t,e,n){let i=e.mode||"light";if(i==="animation"){Ql(t,e,n);return}let a=Xl(t,"hue-"+i),r=t.host;i==="brightness"?(a.control??=ac(a.card,r),Ji(a.control,r,e,n)):(a.tile??=nc(a.card,i==="scene"?"scene":"light"),ic(a.tile,r,e,n)),Zl(a,e,n)}var So=Symbol("signature-reaction-dispatched"),Gi=Symbol("signature-reaction-is-current"),Co=t=>/\{[\{%#]/.test(t);function Eo(t,e,n,i,a){let r=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],h=[],p=new Map,m=new Set,y=k=>{let R=Number(k);return Number.isFinite(R)&&R>0?Math.min(R,86400)*1e3:0},g=()=>r.location.pathname+r.location.search+r.location.hash,f=k=>k===!0||k===1||["true","on","yes","1"].includes(String(k).trim().toLowerCase()),v=k=>typeof k=="string"?k.trim()||null:Number.isFinite(k)?k:null,_=(k,R)=>!R||Object.entries(R).every(([Y,G])=>G&&typeof G=="object"&&!Array.isArray(G)?_(k?.[Y],G):JSON.stringify(k?.[Y])===JSON.stringify(G)),A={capture:!0,passive:!0},M=!1,S,C=o.now(),z=!1,u,N,b=!1,L=k=>{let R=k.host,Y=R.hass??k.hass,G=R._config??k.config;return R.isConnected&&!R.editMode&&!R.preview&&Y?.connection===t&&Y?.user?.id===e&&!!Y?.user?.is_admin===k.admin&&G?.reactions===k.options},w=()=>{if(N&&L(N))return N;N=void 0;for(let k of c)if(L(k)){N=k;break}return N},E=()=>!M&&!z&&t.connected!==!1&&!!w(),T=(k,R)=>{k.warning!==R&&(k.warning=R,i.console.warn("Signature Reactions [règle "+k.number+"]: "+R))},P=k=>{if(k)try{Promise.resolve(k()).catch(()=>{})}catch{}},I=k=>{l(k.delayTimer),k.delayTimer=void 0,k.generation++;for(let R of[...m])R.entry===k&&R.cancel()},J=(k,R,Y)=>{let G=p.get(k);G||(G={active:!0,callbacks:new Set([Y])},p.set(k,G),Promise.resolve(t.subscribeMessage(pt=>{if(G.active&&!M)for(let vt of G.callbacks)vt(pt)},R)).then(pt=>{G.active?G.unsubscribe=pt:P(pt)}).catch(()=>{if(!(!G.active||M))for(let pt of d)pt.subscription===k&&T(pt,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),G.callbacks.add(Y)},X=k=>{k.defaultPrevented||k.detail?.[So]?.()},q=(k,R,Y)=>{let G=w();if(!E()||!G||!k?.action||k.action==="none"||k.action==="navigate"&&!ot(k.navigation_path))return;let pt={action:"tap",config:{entity:G.config.entity,tap_action:k}},vt=g();pt[Gi]=()=>E()&&L(G)&&g()===vt&&(!Y||Y()),R&&(pt[So]=R),G.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:pt}))},D=k=>typeof k=="string"?Co(k):k&&typeof k=="object"&&Object.values(k).some(D),tt=async(k,R,Y,G)=>{if(!G)return R;let pt=!1,vt=k.data,zt=async Mt=>Array.isArray(Mt)?Promise.all(Mt.map(zt)):Mt&&typeof Mt=="object"?Object.fromEntries(await Promise.all(Object.entries(Mt).map(async([Rt,wt])=>[Rt,await zt(wt)]))):typeof Mt!="string"||!Co(Mt)?Mt:new Promise(Rt=>{let wt={active:!0,entry:k};m.add(wt);let Se=Vt=>{wt.active&&(wt.active=!1,l(wt.timer),m.delete(wt),P(wt.unsubscribe),Rt(Vt))};wt.cancel=()=>{pt=!0,Se(void 0)},wt.timer=s(wt.cancel,1e4),Promise.resolve(t.subscribeMessage(Vt=>{Vt?.error||!E()||Y!==k.generation?wt.cancel():Se(Vt?.result)},{type:"render_template",template:Mt,variables:{event:{data:vt},user_id:e},report_errors:!0})).then(Vt=>{wt.active?wt.unsubscribe=Vt:P(Vt)}).catch(wt.cancel)}),Wt=await zt(R);return pt?(E()&&Y===k.generation&&T(k,"paramètre Jinja invalide ou indisponible ; action annulée."),null):Wt},ht=()=>{u&&(l(u.timer),u=null)},et=()=>{for(let k of h)u&&(l(k.idleTimer),k.idleTimer=void 0),!k.idleTimer&&!k.idleFired&&!u&&!M&&(k.idleTimer=s(()=>{if(k.idleTimer=void 0,o.now()<C+k.idleAfter){et();return}E()&&(k.idleFired=!0,b=!0,F(k,{}))},Math.max(0,C+k.idleAfter-o.now())))},K=()=>{let k=u;if(!(!k||!E())){if(ht(),!k.expected||g()===k.expected){let R=k.entry.generation;q(k.action,void 0,()=>k.entry.generation===R)}C=o.now(),et()}},ot=k=>{if(typeof k!="string"||!k||!/^(\/|\?|#)/.test(k)||k.startsWith("//"))return null;try{let R=new URL(k,r.location.href);return R.origin===r.location.origin?R.pathname+R.search+R.hash:null}catch{return null}},it=async k=>{if(!E())return;let{rule:R}=k,Y=k.generation,G=await tt(k,R.action,Y,k.actionTemplate),pt=k.returnAfter||R.return_on_false,vt=pt&&(R.return_mode==="action"||!!R.return_action),zt=vt?await tt(k,R.return_action,Y,k.returnTemplate):null;if(!E()||Y!==k.generation||!G||vt&&!zt)return;let Wt=G.action==="navigate"?ot(G.navigation_path):null;if(G.action==="navigate"&&!Wt){T(k,"destination interne invalide.");return}let Mt=pt?u?.entry===k?u.origin:g():void 0,Rt=k.returnAfter,wt=()=>Y===k.generation;if(!pt){q(G,void 0,wt),C=o.now(),et();return}let Se=!1;q(G,()=>{if(Se||!E()||Y!==k.generation)return;if(Se=!0,!Wt&&!vt){T(k,"le retour précédent nécessite une action de navigation.");return}let Vt=vt?zt:{action:"navigate",navigation_path:Mt,navigation_replace:!0};ht(),u={entry:k,origin:Mt,expected:Wt,action:Vt,deadline:Rt?o.now()+Rt:0},Rt&&(u.timer=s(K,Rt)),C=o.now(),et()},wt)},F=(k,R)=>{if(!E())return;I(k),k.data=R;let Y=k.generation,G=k.delay;G?k.delayTimer=s(()=>{k.generation===Y&&it(k)},G):it(k)},W=(k,R)=>{if(R?.error){I(k),k.seeded=!1,k.initial=!1,T(k,"template invalide ; aucune action exécutée.");return}let Y=k.onChange?v(R?.result):f(R?.result),G=Y!==null&&Y!==!1,pt=k.value,vt=k.seeded,zt=k.initial!==!1;k.initial=!1,(G||!k.onChange)&&(k.value=Y),k.seeded=!0,E()&&(G&&(vt?Y!==pt:zt&&k.rule.fire_on_load===!0)&&F(k,{}),G||(I(k),k.rule.return_on_false&&u?.entry===k&&K()))},$=()=>{E()&&u?.expected&&g()!==u.expected&&(ht(),C=o.now(),et())},at=k=>{if(!(k.isTrusted===!1||!E())&&(C=o.now(),b)){b=!1;for(let R of h)R.idleFired=!1;et()}},Z=()=>{z=!0;for(let k of d)k.seeded=!1,k.initial=!1,I(k)},nt=()=>{z=!1;for(let k of d)k.seeded=!1;u?.deadline&&(l(u.timer),u.timer=s(K,Math.max(0,u.deadline-o.now()))),C=o.now(),et()},dt=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],st={add(k){l(S),c.add(k),bt&&k.host.addEventListener("hass-action",X),u?.deadline&&u.deadline<=o.now()&&(l(u.timer),u.timer=s(K,0)),u||et()},remove(k,R){c.delete(k),bt&&k.host.removeEventListener("hass-action",X),N===k&&(N=void 0),c.size||(l(S),R?st.dispose():S=s(()=>st.dispose(),2e4))},dispose(){if(!M){M=!0,l(S),ht();for(let k of d)I(k),l(k.idleTimer);for(let k of p.values())k.active=!1,P(k.unsubscribe);for(let k of[...m])k.cancel();if(h.length)for(let k of dt)r.removeEventListener(k,at,A);bt&&(r.removeEventListener("location-changed",$),r.removeEventListener("popstate",$),r.removeEventListener("hashchange",$)),t.removeEventListener?.("disconnected",Z),t.removeEventListener?.("ready",nt);for(let k of c)k.host.removeEventListener("hass-action",X);c.clear(),N=void 0,a()}}};for(let k of n){let R=k.trigger==="idle"?y(k.seconds):0,Y={rule:k,number:d.length+1,generation:0,seeded:!1,onChange:k.on_change===!0,delay:y(k.delay),returnAfter:y(k.return_after),idleAfter:R,actionTemplate:D(k.action),returnTemplate:D(k.return_action)};d.push(Y),k.trigger==="idle"&&h.push(Y)}let bt=d.some(k=>k.returnAfter||k.rule.return_on_false),yt=!1;if(st.start=k=>{if(!(M||yt)){if(k.hass.user?.id!==e){st.dispose();return}yt=!0;for(let R of d)if(R.rule.trigger!=="idle"){if(R.rule.trigger==="template"){if(typeof R.rule.template!="string"||!R.rule.template.trim())continue;R.subscription="template:"+R.rule.template,J(R.subscription,{type:"render_template",template:R.rule.template,variables:{user_id:e},report_errors:!0},Y=>W(R,Y));continue}k.hass.user?.is_admin&&(R.subscription="event:"+R.rule.event_type,J(R.subscription,{type:"subscribe_events",event_type:R.rule.event_type},Y=>{E()&&w()?.hass.user?.is_admin&&_(Y?.data,R.rule.event_data)&&F(R,Y.data||{})}))}}},h.length)for(let k of dt)r.addEventListener(k,at,A);return bt&&(r.addEventListener("location-changed",$),r.addEventListener("popstate",$),r.addEventListener("hashchange",$)),t.addEventListener?.("disconnected",Z),t.addEventListener?.("ready",nt),st}var zo=({root:t,lang:e,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=e.startsWith("fr"),o=r?"Code requis":"PIN required",s=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",o),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(w=>'<button type="button" data-digit="'+w+'">'+w+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let h=d.querySelector("form"),p=d.querySelector("input"),m=d.querySelector(".signature-pin-error"),y=d.querySelector("[data-reveal]"),g=d.querySelector("[data-clear]"),f=[...d.querySelectorAll("[data-digit]")],v=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=o,p.setAttribute("aria-label",s),p.placeholder=s,d.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),g.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),y.setAttribute("aria-label",c),v.setAttribute("aria-label",l),p.inputMode="none",p.readOnly=!0;let _=!1,A=!1,M=!1,S=()=>/^[0-9]+$/.test(p.value),C=()=>{p.disabled=y.disabled=_||A,f.forEach(w=>{w.disabled=_||A}),g.disabled=_||A||!p.value,v.disabled=_||A||!S()},z=()=>{p.type="password",y.setAttribute("aria-pressed","false"),y.setAttribute("aria-label",c)},u=()=>{M||(M=!0,p.value="",z(),d.open&&d.close(),d.remove(),a())},N=w=>{!_&&!A&&!M&&(p.value+=w,C(),p.focus())};f.forEach(w=>w.addEventListener("click",()=>N(w.dataset.digit))),g.addEventListener("click",()=>{p.value="",C(),p.focus()}),p.addEventListener("input",C),y.addEventListener("click",()=>{let w=p.type==="password";p.type=w?"text":"password",y.setAttribute("aria-pressed",String(w)),y.setAttribute("aria-label",w?r?"Masquer le code":"Hide PIN":c),p.focus()}),d.addEventListener("keydown",w=>{if(w.key==="Escape"){w.preventDefault(),w.stopPropagation(),u();return}_||A||w.ctrlKey||w.metaKey||w.altKey||(/^[0-9]$/.test(w.key)?(w.preventDefault(),N(w.key)):["Backspace","Delete"].includes(w.key)?(w.preventDefault(),p.value=w.key==="Delete"?"":p.value.slice(0,-1),C()):w.key==="Enter"&&w.target===p&&(w.preventDefault(),v.disabled||h.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",u);let b=w=>{let{left:E,right:T,top:P,bottom:I}=d.getBoundingClientRect();return w.target===d&&(w.clientX<E||w.clientX>T||w.clientY<P||w.clientY>I)},L=!1;d.addEventListener("pointerdown",w=>{L=b(w)}),d.addEventListener("pointercancel",()=>{L=!1}),d.addEventListener("click",w=>{let E=L&&b(w);L=!1,E&&(w.preventDefault(),w.stopPropagation(),u())}),d.addEventListener("cancel",w=>{w.preventDefault(),u()}),d.addEventListener("close",u),h.addEventListener("submit",async w=>{if(w.preventDefault(),M||_||A||!S()||!h.reportValidity())return;if(!n()){p.value="",m.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,A=!0,C();return}_=!0,m.hidden=!0;let E=p.value;p.value="",z(),C();try{let T=await i(E);if(M)return;T?(m.textContent=T,m.hidden=!1):u()}catch{if(M)return;m.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{_=!1,M||(C(),p.focus())}}),C(),t.append(d);try{d.showModal(),p.focus()}catch{u()}return{dialog:d,dismiss:u}},Yi=`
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
`;var Ve=new WeakMap,Mo=["hass-action","hass-more-info"];function Lo(t,e,n){return!t||t.enabled===!1||Array.isArray(t.users)&&t.users.length&&e&&!t.users.includes(e)?!1:t.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(t.sub_buttons)||!t.sub_buttons.length||t.sub_buttons.some(i=>String(i)===String(n)))}function Xi(t,e){let n=0,i=!0;for(let a=e;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===t)return{index:n,available:i&&t.isConnected};return{index:0,available:!1}}var rc=[...new Set([...Yi.matchAll(/var\((--[\w-]+)/g)].map(t=>t[1]))];function oc(t){let e=document.createElement("div");e.style.display="contents";let n=getComputedStyle(t);for(let r of rc)e.style.setProperty(r,n.getPropertyValue(r));let i=e.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=Yi,i.append(a),t.ownerDocument.body.append(e),{root:i,wrapper:e}}function sc(t,e,n,i){let{host:a,options:r,user:o}=t,{index:s,available:l}=Xi(a,e);if(!l)return;if(!Lo(r,o,s))return n();if(t.pending){if(!t.pending.current||t.pending.current())return;t.pending.dismiss()}let{root:c,wrapper:d}=oc(a),h=t.hass.language||t.hass.locale?.language||"en",p=h.startsWith("fr"),m=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?ve(String(r.code)):null),y={};return t.pending=y,new Promise((g,f)=>{let v=()=>{let M=Xi(a,e);return Ve.get(a)===t&&t.pending===y&&M.available&&M.index===s&&(!i||i())&&(!a.hass||a.hass.user?.id===o&&a.hass.connection===t.connection)};y.current=v;let A=zo({root:c,lang:h,available:v,onDismiss:()=>{t.pending===y&&(t.pending=void 0),d.remove(),g()},onSubmit:M=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return p?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(ve(M)!==m.toLowerCase())return p?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!v())return p?"Commande expirée.":"Action expired.";try{g(n())}catch(S){f(S)}}});y.dismiss=A.dismiss})}function Zi(t){let e=Ve.get(t);if(e){Ve.delete(t),e.pending?.dismiss();for(let n of Mo)t.removeEventListener(n,e.intercept,!0)}}function No(t,e,n){let i=e.pin,a=Ve.get(t);if(a&&a.config===e&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(Zi(t),!i||i.enabled===!1)return;let r=new WeakSet,o={host:t,options:i,config:e,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(r.delete(s))return;let l=s.composedPath()[0],{index:c}=Xi(t,l);if(!Lo(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let d=structuredClone(s.detail);if(d&&typeof d=="object")for(let h of Object.getOwnPropertySymbols(s.detail))d[h]=s.detail[h];sc(o,l,()=>{let h=new CustomEvent(s.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});r.add(h),l.dispatchEvent(h)},d?.[Gi])},Ve.set(t,o);for(let s of Mo)t.addEventListener(s,o.intercept,!0)}var Wn=new WeakMap,To=new WeakMap,Po=(t,e)=>!Array.isArray(t)||!t.length||t.includes(e);function Qi(t){return Array.isArray(t)?t.map(Qi):t&&typeof t=="object"?Object.fromEntries(Object.keys(t).sort().map(e=>[e,Qi(t[e])])):t}function lc(t,e,n){let i=new Map;for(let a of Array.isArray(t.rules)?t.rules:[]){if(!a||a.enabled===!1||!Po(a.users,e)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:o,users:s,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(Qi(c));i.has(d)||i.set(d,c)}return i}function ta(t,e){let n=Wn.get(t);n&&(Wn.delete(t),n.session?.remove(n,e))}function jo(t){ta(t,!1)}function Fo(t,e,n){let i=e?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,o=n?.connection;if(!t.isConnected||t.editMode||t.preview||!i||i.enabled===!1||!a||!o||!Po(i.users,a)){ta(t,!0);return}let s=Wn.get(t);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.options===i){s.config=e,s.hass=n;return}let l=lc(i,a,r),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.signature===c){Object.assign(s,{config:e,options:i,hass:n});return}ta(t,!0);let d={host:t,hass:n,config:e,options:i,user:a,admin:r,connection:o,signature:c};if(Wn.set(t,d),!l.size)return;let h=To.get(o);h||To.set(o,h=new Map);let p=JSON.stringify([a,c]),m=h.get(p);if(!m){let y=t.ownerDocument?.defaultView||window;m=Eo(o,a,[...l.values()],y,()=>{h.get(p)===m&&h.delete(p)}),h.set(p,m)}d.session=m,m.add(d),m.start(d)}var cc={compact:en,square:Oa,thermostat:wa,cover:Aa,humidifier:Ma,gauge:Fa,details:Ba,activities:fi,room:gr,panel:br,header:no,navigation:io,weather:oo,wind_rose:uo,flow:yo,hue:Ao},dc={compact:nn,thermostat:_a,cover:Sa,humidifier:La,activities:Xa,room:kn,panel:kn,header:Pn,navigation:Pn,weather:ro,wind_rose:co,flow:Ki,hue:On},uc=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t);function pc(t,e){let n=["header","navigation"].includes(e)?Wi(t):void 0,i=new Set([...mt(t),...Ke(t,n)]),a=new Set,r=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(r=!0),s.condition==="screen"&&typeof s.media_query=="string"&&a.add(s.media_query);for(let[l,c]of Object.entries(s))["pin","reactions"].includes(l)||(uc(c)?i.add(c):typeof c=="object"&&o(c))}}return o(t),{ids:[...i],queries:a,location:r}}var ea=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(e,n=[],i=[]){return ia(this.kind,e,n,i)}setConfig(e){let n=this.constructor.kind;$e(e,n),this._stop(),this._config=e,this._fields=Qa(e),this._watch=pc(e,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(e){this._editMode!==e&&(this._editMode=e,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(e){this._preview!==e&&(this._preview=e,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(e){this._hass=e,this._schedule()}getCardSize(){let e=this.constructor.kind;return e==="compact"&&this._config?.compact_mode==="metrics"?2:e==="humidifier"?this._config?.light_entity?4:2:e==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):e==="gauge"?4+(this._config?.sections?.length??0):e==="details"?1+(this._config?.sections?.length??0):e==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[e]??1}getGridOptions(){return aa(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),jo(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let e of this._listeners)e();this._listeners=[],dc[this.constructor.kind]?.(this.shadowRoot),Zi(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let e=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==e.connection;if(r){if(this._stop(),this._connection=e.connection,this._templates=tr(this._config,this._fields,e.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,!["activities","header","navigation"].includes(n)){let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(na(this._config,e.connection,o))}if(n!=="activities")for(let o of this._watch.queries){let s=matchMedia(o),l=()=>{this._dirty=!0,this._schedule()};s.addEventListener("change",l),this._listeners.push(()=>s.removeEventListener("change",l))}}No(this,this._config,e),Fo(this,this._config,e),!(!r&&!a&&i&&e.connection===i.connection&&e.language===i.language&&e.locale===i.locale&&e.themes===i.themes&&e.user===i.user&&e.entities===i.entities&&e.config===i.config&&e.localize===i.localize&&(!this._watch.location||e.states===i.states)&&this._watch.ids.every(o=>e.states[o]===i.states[o]))&&(this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&ti(this._config,this._renderConfig)),this._last=e,cc[n](this.shadowRoot,this._renderConfig,e,this._config))}},Io=window.customCards??=[],Ro=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[t,[e,n,i,a]]of Object.entries(Ee)){let r=Kn(t);customElements.get(r)||customElements.define(r,class extends ea{static kind=t}),Io.some(o=>o.type===r)||Io.push({type:r,get name(){return"Signature "+(Ro()?e:n)},get description(){return Ro()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
