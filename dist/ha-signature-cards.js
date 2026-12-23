/*! Signature Cards v6.41.0 | GPL-3.0-only */
var _s={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},rn=new Map;function Te(e,t,n=0){let i=e.locale?.number_format,a=i==="system"?void 0:_s[i]??e.locale?.language??e.language,r=i!=="none",o=[a,r,n,t].join("|"),s=rn.get(o);return s||(s=new Intl.NumberFormat(a,{minimumFractionDigits:n,maximumFractionDigits:t,useGrouping:r,signDisplay:"negative"}),rn.size>=48&&rn.clear(),rn.set(o,s)),s}function ii(e,t){let n=e.states?.[t]?.attributes,i=e.entities?.[t]?.display_precision??n?.display_precision??n?.suggested_display_precision;return Number.isInteger(i)&&i>=0&&i<=20?i:void 0}function We(e,t,n,i){let a=ii(e,n);if(a!=null)return Te(e,a,a).format(t);let r=Math.min(20,String(t).split(/[eE]/)[0].split(".")[1]?.length??0);return Te(e,i??20,i==null?r:0).format(t)}var ma={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function me(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(ma,i)?`var(--${i}-color, ${ma[i]})`:globalThis.CSS?.supports("color",n)?n:t}function ee(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function ga(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}var fa=new WeakMap;function ks(e){let t=fa.get(e);if(t&&t.source.length===e.length&&t.source.every((a,r)=>a.value===e[r]?.value&&a.color===e[r]?.color))return t.stops;let n=[],i=[];for(let a of e){let r=a?.value,o=a?.color;n.push({value:r,color:o});let s=ee(r),l=ga(o);s!==null&&l&&i.push({at:s,rgb:l})}return i.sort((a,r)=>a.at-r.at),fa.set(e,{source:n,stops:i}),i}function zs(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=ks(e.values);if(!n.length)return null;let i=ee(t);if(i===null)return"var(--secondary-text-color, #888)";let a=o=>`rgb(${o.join(", ")})`,r=n[0];for(let o=1;o<n.length;o++){let s=n[o];if(i<=s.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let l=(i-r.at)/(s.at-r.at);return a(r.rgb.map((c,d)=>Math.round(c+l*(s.rgb[d]-c))))}r=s}return a(r.rgb)}function ha(e,t){let n=t==="compact"||t==="hue"&&e.mode==="animation",i=e.icon_opacity_unavailable,a=i===.4||i==="0.4",r=n&&e.value_style==="button"&&e.value_background===!1,o=n&&e.secondary_swatch_attribute==="color"&&e.secondary_swatch_empty_attribute==="empty";if(!a&&!r&&!o&&!(n&&Object.hasOwn(e,"icon_rgb_outline")))return e;let s={...e};return a&&(s.dim_unavailable_icon??=!0,delete s.icon_opacity_unavailable),r&&(s.value_style="button_flat",delete s.value_background),o&&(s.show_spool_color??=!0,delete s.secondary_swatch_attribute,delete s.secondary_swatch_empty_attribute),n&&delete s.icon_rgb_outline,s}function Ve(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,s=n.states?.[r?.entity||i]?.state,l=zs(r,s),c=me(t.color),d=l||me(t.background||t.color);e.style.color=l||me(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let f=!a||["unknown","unavailable"].includes(a.state),g=ee(t.icon_opacity);i&&f&&(t.dim_unavailable_icon===!0?g=.4:t.dim_unavailable_icon==null&&(g=ee(t.icon_opacity_unavailable)??g)),e.style.opacity=g===null?"":String(Math.max(0,Math.min(1,g)))}function ht(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function bt(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||ht(e))?n:void 0}function ai(e,t){let n=r=>r.reduce((o,s,l)=>{let c=s/255,d=c<=.04045?c/12.92:((c+.055)/1.055)**2.4;return o+d*[.2126,.7152,.0722][l]},0),i=n(e);return(t==null?[255,28]:[t?28:255]).some(r=>{let o=n(e.map(s=>s*.16+r*.84));return(Math.max(i,o)+.05)/(Math.min(i,o)+.05)<3.05})}function on(e,t,n,i){let a=t&&ga(e.style.color),r=!!(a&&ai(a,n)),o=me(i,r?"var(--secondary-text-color,#5f6368)":"");e.style.stroke=o,e.style.strokeWidth=o?"1.5px":"",e.style.paintOrder=o?"stroke fill":"",e.toggleAttribute("data-low-contrast",r)}var oi={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],schedule:["Planning","Schedule","Semaine de chauffage et détail des créneaux par jour.","Weekly heating schedule with daily time slots."],heating:["Chauffage","Heating","Comparer et régler les consignes, plannings et profils par pièce.","Compare and edit setpoints, schedules and profiles by room."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],printer:["Imprimante 3D","3D Printer","Caméra, progression, températures et filaments AMS.","Camera, progress, temperatures, and AMS filaments."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},si=e=>"signature-"+e.replaceAll("_","-"),As=new Map(Object.keys(oi).map(e=>["custom:"+si(e),e])),at=e=>As.get(e?.type),ri={thermostat:"climate",schedule:"schedule",cover:"cover",humidifier:"humidifier",printer:"sensor"},De=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),dt={temperature_entity:"room-temperature",humidity_entity:"room-humidity"};function ba(e,t){if(e=ha(e,t),t!=="room"||!Object.keys(dt).some(i=>Object.hasOwn(e,i)))return e;let n={...e,sub_buttons:[...e.sub_buttons??[]]};for(let[i,a]of Object.entries(dt))De(e[i])&&!n.sub_buttons.some(r=>String(r?.css_class??"").split(/\s+/).includes(a))&&n.sub_buttons.push({entity:e[i],css_class:a}),delete n[i];return n}function xa(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(De),o=c=>r.find(d=>d.startsWith(c+".")),s=c=>r.find(d=>a[d]?.attributes?.device_class===c),l=c=>c?{entity:c}:{};if(e==="printer")return l(r.find(c=>c.startsWith("sensor.")&&/_print_status$/.test(c)));if(ri[e])return l(o(ri[e]));switch(e){case"compact":return l(n.find(De)??o("sensor")??r[0]);case"gauge":return l(r.find(c=>{let d=a[c]?.state;return typeof d=="string"&&d.trim()&&Number.isFinite(Number(d))})??o("sensor")??r[0]);case"details":{let c=o("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(o("sensor")??r[0]);case"room":{let c=[];for(let d of["temperature","humidity"]){let f=s(d);f&&c.push({entity:f,css_class:dt[d+"_entity"]})}return{sub_buttons:c}}case"heating":{let c=o("climate");return{items:c?[{entity:c}]:[]}}case"activities":{let c=o("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(o("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(o("light"))}}function Ss(e){return e?.entity?De(e.entity):!!(e?.name&&e.tap_action)}function ya(e,t=at(e)){let n=at(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!De(e.entity))throw Error("Signature Cards: invalid entity.");let i=ri[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="heating"){let a={entity:"climate",schedule_entity:"schedule",profiles_entity:"input_text",order_entity:"input_text",automation_entity:"automation"};if(!Array.isArray(e.items)||e.items.some(r=>!r?.entity||Object.entries(a).some(([o,s])=>r[o]!=null&&(!De(r[o])||!r[o].startsWith(s+".")))||r.profiles_entity&&r.profiles_entity===r.order_entity))throw Error("Signature Cards: each heating room needs a climate entity and distinct, valid optional helpers.")}if(n==="humidifier"&&e.light_entity&&(!De(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(n==="printer"){for(let[a,r]of[["camera_entity",/^(camera|image)\.[a-z0-9_]+$/],["light_entity",/^light\.[a-z0-9_]+$/]])if(e[a]&&!r.test(e[a]))throw Error(`Signature Cards: invalid printer ${a}.`);if(e.ams_tray_entities!=null&&(!Array.isArray(e.ams_tray_entities)||!e.ams_tray_entities.every(De)))throw Error("Signature Cards: AMS trays must be a list of entities.")}if(["thermostat","cover"].includes(n)&&e.automation_entity&&!De(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(["schedule","thermostat"].includes(n)&&e.profiles_entity&&(!De(e.profiles_entity)||!e.profiles_entity.startsWith("input_text.")))throw Error("Signature Cards: optional input_text profiles entity expected.");if(n==="schedule"&&e.climate_entity&&(!De(e.climate_entity)||!e.climate_entity.startsWith("climate.")))throw Error("Signature Cards: optional climate entity expected.");if(n==="thermostat"){if(e.schedule_entity&&(!De(e.schedule_entity)||!e.schedule_entity.startsWith("schedule.")))throw Error("Signature Cards: optional schedule entity expected.");if(e.mode_entity&&!De(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.climate_controls!=null&&typeof e.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:o,badge:s}=e;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(o!=null&&(!Array.isArray(o)||o.length>3||o.some(l=>!De(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(s?.entity&&!De(s.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details","printer"].includes(n)&&e.sections!=null&&(!Array.isArray(e.sections)||e.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!Ss(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(e.range){let{entity:a,min:r,max:o,step:s=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,o,s].every(Number.isFinite)||s<=0||r>=o||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((o-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="hue"&&e.mode==="scene_grid"&&e.items!=null&&(!Array.isArray(e.items)||e.items.some(a=>!/^scene\.[a-z0-9_]+$/.test(a?.entity))))throw Error("Signature Cards: each Hue grid item needs a scene entity.");if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!De(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function va(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details","printer"].includes(e)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:e==="panel"&&t.variant==="room_header"&&!t.entity?.startsWith("media_player.")?{columns:"full",rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.compact_mode==="metrics"||t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var Cs=/^[a-z0-9_]+\.[a-z0-9_]+$/,Es=/^(entity|entity_id|entities|entity_ids|primary|secondary|value_secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Ms={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},wa={unavailable:{icon:"mdi:help-network-outline",color:"red"},connectivity:{icon:"mdi:lan-disconnect",color:"orange"},unifi:{icon:"mdi:router-wireless",color:"teal"},battery:{icon:"mdi:battery-low",color:"amber"},execution_errors:{icon:"mdi:script-text-outline",color:"purple"},flapping:{icon:"mdi:pulse",color:"pink"},update_available:{icon:"mdi:update",color:"blue"},coherence:{icon:"mdi:check-network-outline",color:"red"},rule:{icon:"mdi:format-list-checks",color:"red"},alert:{icon:"mdi:alert-circle",color:"red"}},Ls={icon:"mdi:clock-outline",color:"orange"},ci="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",di=new WeakMap,_a=new WeakMap,li=new WeakMap;function pi(e){return typeof e=="string"&&Cs.test(e)}function ze(e){if(!e||typeof e!="object")return[];let t=di.get(e);if(t)return t;let n=new Set;function i(r){pi(r)&&n.add(r)}function a(r,o){if(typeof r=="string"){if(Es.test(o)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let s of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(r))for(let s of r)a(s,o);else if(r&&typeof r=="object")for(let[s,l]of Object.entries(r))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(s)||a(l,s)}return i(e.entity),a(e,""),t=Object.freeze([...n]),di.set(e,t),t}function ui(e,t){let n=e?.sensors?.[t];return pi(n)?n:Ms[t]}function Rt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function ln(e,t){let n=e?.alert_manager,i=at(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(s=>Rt(n,s?.alert_manager)):[];(!a||i==="header")&&r.push(n);let o=new Set;for(let s of r)s!==!1&&(o.add(ui(s,"active")),o.add(ui(s,"pending")));return[...o]}var ka={records:new Map,truncated:!1};function Ns(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),ka;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),ka;let o=i.attributes?.alerts_revision;if(o!=null&&a?.revision===o&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let f of l){if(typeof f?.id!="string"||!pi(f.entity_id))continue;let[g,m]=f.id.split(":");if(!g||!m)continue;let x=g==="rule"?null:g,b={id:f.id,pack:x,rule:x?null:m},h=s.get(f.entity_id);h?h.push(b):s.set(f.entity_id,[b])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:s,truncated:c};return e.set(n,{source:i,revision:o,count:r,index:d}),d}function sn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function Ps(e,t,n,i){let a=sn(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let c of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(c.pack??c.rule))continue;let d,f;if(c.pack){if(!Object.hasOwn(n?.packs||{},c.pack)&&!Object.hasOwn(a?.packs||{},c.pack))continue;d=sn(n?.packs,c.pack),f=sn(a?.packs,c.pack)}let g=[f,a,d,n];i==="pending"&&g.find(m=>m?.ignore_pending!=null)?.ignore_pending===!0||(!r||c.id<r.record.id)&&(r={record:c,policies:g})}if(!r)return null;let o=i==="pending"?Ls:sn(wa,r.record.pack??"rule")??wa.alert,s=o.icon,l=o.color==="red"?"var(--red-color, var(--error-color, #f44336))":me(o.color);for(let c of r.policies.reverse()){l=me(c?.colors?.[i],l);let d=c?.icons?.[i];typeof d=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(d)&&(s=d)}return{id:r.record.id,entity:t,state:i,icon:s,color:l}}function cn(e,t,n=ze(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=_a.get(a);r||_a.set(a,r=new Map);let o=!1;for(let s of["active","pending"]){let l=Ns(r,e,ui(i,s));o||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let f=Ps(d,c,i,s);if(f)return{...f,truncated:o}}}return null}function Ae(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=cn(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",r),o.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${ci})`,o.style.boxShadow=`0 0 0 2px ${ci}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function je(e,t,n,i){let a=n?.alert_manager?.color_card===!0?cn(t,n,i):null,r=li.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),li.delete(e);return}let o=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${ci})`,li.set(e,{original:o,applied:e.style.backgroundColor})}function mi(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(di.set(t,Object.freeze([...new Set([...ze(e),...ze(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>mi(n,t.items?.[i])))}function qe(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function J(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function ut(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function za(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return J(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}var Aa=new WeakMap;function Re(e,t,n,i){let a=t.states?.[n],r=i.illustration||i.image,o=Aa.get(e),s=[n,i.icon,!!a,a?.attributes?.icon,a?.attributes?.entity_picture,t.themes?.darkMode,typeof r=="object"?JSON.stringify(r):r];if(!o||s.some((c,d)=>c!==o.key[d])){let c=js(t,n,i);return o?o.element.replaceWith(c):e.append(c),Aa.set(e,{key:s,element:c}),c}let{element:l}=o;return l.localName==="ha-state-icon"&&(l.hass=t,l.stateObj=a),l}function js(e,t,n){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,o=r==null?null:r?a.image_dark:a.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&ut(s),c=l||ut(o)||ut(a.image)||!i&&!n.icon&&ut(s);if(!c)return za(e,t,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),f=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),g=r?a.index_dark??a.index:a.index,m=Number(g??0),x=!l&&(d>1||f>1);if(x&&(!Number.isInteger(m)||m<0||m>=f*d||g==="")){let v=document.createElement("span");return v.dataset.artwork="empty",v.setAttribute("aria-hidden","true"),v}let b=document.createElement("img");b.alt="",b.draggable=!1,b.decoding="async";let h=document.createElement("span");if(h.dataset.artwork=x?"atlas":"image",h.setAttribute("aria-hidden","true"),h.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",b.addEventListener("error",()=>h.replaceChildren(za(e,t,n)),{once:!0}),x){let v=(w,_)=>_===1?0:Math.max(-50,Math.min(50,Number(w)||0));b.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(b.style,{width:d*100+"%",height:f*100+"%",left:-(m%d*100+v(a.offset_x,d))+"%",top:-(Math.floor(m/d)*100+v(r?a.offset_y_dark??a.offset_y:a.offset_y,f))+"%"})}else b.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return b.src=c,h.append(b),h}function we(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var fi=new WeakMap;function be(e,t,n,i,a={}){let r=fi.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let o={hass:t,host:n,entityId:i,config:a};fi.set(e,o);let s,l,c,d=!1,f=!1,g=h=>{let v=o.config[h+"_action"];return v&&v!=="none"&&v.action!=="none"},m=h=>{e.isConnected&&!e.disabled&&we(o.hass,o.host,o.entityId,o.config[h+"_action"],e)},x=h=>{for(let v of h.composedPath()){if(v===e)break;if(v?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||fi.has(v))return!0}return!1},b=()=>{clearTimeout(s),c=null};e.addEventListener("pointerdown",h=>{x(h)||h.button!==0||h.isPrimary===!1||(b(),f=d=!1,c=[h.clientX,h.clientY],g("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,d=!0,m("hold")},500)))}),e.addEventListener("pointermove",h=>{c&&Math.hypot(h.clientX-c[0],h.clientY-c[1])>8&&(f=!0,b())});for(let h of["pointercancel","pointerleave"])e.addEventListener(h,()=>{c&&(f=!0),b()});e.addEventListener("pointerup",b),e.addEventListener("contextmenu",h=>{!x(h)&&g("hold")&&h.preventDefault()}),e.addEventListener("click",h=>{if(!x(h)){if(h.stopPropagation(),d||f){d=f=!1;return}if(!g("double_tap")||h.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",h=>{!x(h)&&!h.repeat&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),h.stopPropagation(),m("tap"))}))}var Ts=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function xt(e,t){return e.formatEntityStateToParts===t.formatEntityStateToParts&&e.formatEntityState===t.formatEntityState&&e.formatEntityAttributeValueToParts===t.formatEntityAttributeValueToParts&&e.formatEntityAttributeValue===t.formatEntityAttributeValue}function Ee(e,t,n){let i=e.states?.[t],a=n?i?.attributes?.[n]:i?.state,o=ee(a)!==null;if(o){let f=n?e.formatEntityAttributeValueToParts?.(i,n):e.formatEntityStateToParts?.(i);if(f){let g=f.map(b=>b.value).join(""),m=f.find(b=>b.type==="unit")?.value??"",x=m?f.filter(b=>b.type!=="unit").map(b=>b.value).join("").trim():g;return{text:g,value:x,unit:m,numeric:o}}}let s=o&&!n?String(i?.attributes?.unit_of_measurement??""):"";if(o&&!(n?e.formatEntityAttributeValue:e.formatEntityState)){let f=We(e,a,n?void 0:t);return{value:f,unit:s,text:s?`${f} ${s}`:f,numeric:o}}let l=String(qe(e,t,n)??"—"),c=s&&l.endsWith(s)?l.slice(0,-s.length).trimEnd():l,d=s&&!l.endsWith(s)?`${l} ${s}`:l;return{value:c,unit:s,text:d,numeric:o}}function rt(e,t,n){let i=Ee(e,t,n.attribute);return n.numeric_only&&!i.numeric?"—":i.text}function Je(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return Ts.test(r)?{text:Ee(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?Ee(e,i).text:String(t.text),entity:i}}function qs(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function gi(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var Fs=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function Sa(e){return typeof e?.condition=="string"&&(!Fs.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function Ca(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:d,...f}=e;return d.length&&(f.weekday=d),f}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=d=>({...r,entity_id:d,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function Is(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function Os(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function hi(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(Sa(t))return i?i(t):$s(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>hi(e,l,n,i));if(a==="and")return Is(o);let s=Os(o);return a==="not"&&s!==void 0?!s:s}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let o=e.states?.[r],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=qs(e,t.state??t.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:gi(e,t.below),s=t.above==null?-1/0:gi(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],d=gi(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(d)&&d>s&&d<o})}}function He(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>hi(e,a,n,i)===!0):typeof t=="object"&&hi(e,t,n,i)===!0}var bi=new WeakMap;function $s(e,t,n){return bi.get(e)?.get(JSON.stringify(Ca(t,n)))?.result}function Ea(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=bi.get(t);i||bi.set(t,i=new Map);let a=new Set;function r(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(g=>r(g,l));return}if(!Sa(s)){r(s.conditions,l);return}let c=Ca(s,l),d=JSON.stringify(c);if(a.has(d))return;a.add(d);let f=i.get(d);f||(f={listeners:new Set},i.set(d,f),f.subscription=Promise.resolve().then(()=>t.subscribeMessage(g=>{let m=typeof g.result=="boolean"?g.result:void 0;if(f.result!==m){f.result=m;for(let x of f.listeners)x()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),f.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(d=>o(d,l));return}let c=s.entity||l;r(s.visibility,c)}for(let s of["sub_buttons","information","items"])o(e[s],e.entity);return()=>{for(let s of a){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function u(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function L(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function pt(e,t,n,i=/\*\*([^*\n]+)\*\*/g){let a=String(t??"");if(!(e._secondaryText===a&&e._secondaryBold===n)){if(e._secondaryText=a,e._secondaryBold=n,!n||!a.includes("**")){e.textContent=a;return}e.replaceChildren(...a.split(i).map((r,o)=>{if(o%2===0)return document.createTextNode(r);let s=u("strong");return s.textContent=r,s}))}}function mt(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var yt=`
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
`,Ws=e=>e;function Ds(e,t=u("button","select-face")){let n=!t.firstChild,i=n?u("span","selector-icon",t):null,a=n?u("span","caption",t):null,r=J("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let o=u("div","sub selector"),s=u("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(t);let l=u("select","selector-fallback",o),c=[],d,f,g,m=[],x;function b(v,w){l.disabled||v===g||!c.includes(v)||e(v,w)}s.addEventListener("wa-select",v=>b(v.detail?.item?.value,t)),l.addEventListener("change",()=>{let v=l.value;l.value=g,b(v,l)});function h({values:v,value:w,label:_,caption:S,glyph:k,disabled:A=!1,optionLabel:E=Ws}){c=v;let p=JSON.stringify(c);if(p!==d||E!==f){for(let j of m)j.remove();m=c.map(j=>{let y=u("ha-dropdown-item");return y.setAttribute("value",j),L(y,E(j)),y}),s.append(...m),l.replaceChildren(...c.map(j=>new Option(E(j),j))),d=p,f=E}g=w,l.value=g;for(let j of m)j.toggleAttribute("selected",j.getAttribute("value")===g);l.disabled=t.disabled=A||!c.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",_),t.setAttribute("aria-label",_),t.title=_,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(L(a,S),k!==x&&(i.replaceChildren(...k?[J(k)]:[]),x=k),i.hidden=!k)}return{el:o,face:t,chevron:r,select:l,update:h}}function ot(e,t,n){let i,a=Ds((r,o)=>{let{hass:s,id:l,domain:c,media:d}=i;we(s,e,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:r}:{option:r}},o)},t);return{...a,update(r,o,s,l=!1,c={}){let d=o?.split(".")[0],f=d==="media_player",g=r.states?.[o],m=g?.attributes?.[f?"source_list":"options"],x=Array.isArray(m)?m:[],b=(f?g?.attributes?.source:g?.state)??"",h=s||g?.attributes?.friendly_name||o||"—",v=n?x.includes(b)?n(b):"—":f?b:g&&qe(r,o);i={hass:r,id:o,domain:d,media:f},a.update({values:x,value:b,label:h,optionLabel:n,caption:c.show_state===!1?c.name:v||c.name||h,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(g?.state)})}}}function Ke(e,{intervals:t=10,majorEvery:n=5,labels:i=!1,markColor:a}={}){let r=u("div","scale",e),o=u("div","ticks",r);o.setAttribute("aria-hidden","true");let s=u("div","graduations",o),l=i&&u("div","ruler-labels",r);l&&l.setAttribute("aria-hidden","true");let c=Array.from({length:t+1},(f,g)=>{let m=u("span","mark",s),x=g/t;m.style.setProperty("--mark",x*100+"%"),a&&(m.style.backgroundColor=a(x));let b=typeof i=="function"?i(g):g%n===0?x*100:null;if(m.toggleAttribute("data-major",b!=null),l&&b!=null){let h=u("span","",l);h.textContent=String(b),h.style.insetInlineStart=x*100+"%",x>0&&x<1&&Math.min(x,1-x)<.1&&(m.dataset.nearEdge=h.dataset.nearEdge="")}return m});u("span","knob",o);let d=u("input","ruler",r);return d.type="range",{scale:r,input:d,setBounds(f,g,m){d.min=String(f),d.max=String(g),d.step=String(m)},paint(f,g,m){m||(d.value=String(f));let x=Number(d.min),b=Number(d.max),h=Math.min(1,Math.max(0,(f-x)/(b-x)));r.style.setProperty("--position",h*100+"%"),a||c.forEach((v,w)=>v.toggleAttribute("data-reached",w/t<=h)),d.setAttribute("aria-valuetext",g)}}}function dn(e,t,n){let i=!1,a=!1,r,o=()=>{i&&(i=!1,a=!1,t(r))};return e.addEventListener("pointerdown",()=>{i=!0,a=!1}),e.addEventListener("pointercancel",o),e.addEventListener("blur",o),e.addEventListener("pointerup",()=>{i=!1}),e.addEventListener("input",()=>{e.disabled||(i=!0,a=!0,t(e.valueAsNumber,!0))}),e.addEventListener("change",()=>{i=!1,!(e.disabled||!a)&&(a=!1,n(e.valueAsNumber)===!1&&t(r))}),(s,l,c)=>{r=s,e.disabled=l,e.setAttribute("aria-label",c),l&&(i=a=!1),i||t(s)}}function Ma(e,t,n){let{powerButton:i,previous:a,play:r,next:o,mute:s,down:l,up:c}=t,d=u("div","media-keys",e),f=u("button","volume-toggle",d);f.type="button";let g=J("mdi:volume-high");f.append(g),r.classList.add("playback"),d.append(i,a,r,o);let m=u("div","media-volume graduated",e);m.id="media-volume",f.setAttribute("aria-controls",m.id);let x=J("mdi:volume-high");m.append(s,x,l,c);let b=Ke(m,{intervals:12,majorEvery:3});b.setBounds(0,100,1);let h=u("output","",m),v=dn(b.input,(A,E)=>{let p=A==null?"—":A+" %";b.paint(A??0,p,E),L(h,p)},A=>n("volume_set",{volume_level:A/100},b.input)),w=!1,_;function S(){let{active:A,slider:E,level:p,disabled:j,translate:y}=_;m.hidden=!A&&!w||!E&&l.hidden,f.setAttribute("aria-expanded",String(w)),f.title=w?y("Masquer le volume","Hide volume"):y("Afficher le volume","Show volume"),f.setAttribute("aria-label",f.title);let T=p==null?null:Math.max(0,Math.min(100,Math.round(p*100)));v(T,j||!E||p==null||m.hidden,"Volume")}f.addEventListener("click",()=>{w=!w,S()}),d.addEventListener("keydown",k),m.addEventListener("keydown",k);function k(A){A.key==="Escape"&&w&&(A.stopPropagation(),w=!1,S(),f.focus())}return{update(A){_=A;let{active:E,disabled:p,slider:j}=_,y=j||!l.hidden;!y&&!s.hidden&&s.parentNode!==d&&d.prepend(s),y&&s.parentNode!==m&&m.prepend(s),f.hidden=E||!y,f.disabled=p,(f.hidden||p)&&(w=!1),g.icon=!s.hidden&&s.getAttribute("aria-pressed")==="true"?"mdi:volume-off":"mdi:volume-high",x.hidden=!s.hidden||!j,b.scale.hidden=h.hidden=!j,d.hidden=![...d.children].some(T=>!T.hidden),S()}}}function Ht(e){return e==="playing"||e==="buffering"}function un(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),o=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||o<i)}}function Qe(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var Bt=new Map,Vt=new Set,ft,xi;function yi(){Vt.size&&!document.hidden?xi??=setInterval(Na,1e3):(clearInterval(xi),xi=void 0)}function Na(){if(!document.hidden)for(let e of Vt)Bt.get(e)?.()}function La(){Na(),yi()}function pn(e,t){return ft||(ft=new IntersectionObserver((n,i)=>{if(i===ft){for(let{target:a,isIntersecting:r,intersectionRect:o}of n){let s=Bt.get(a);s&&(r&&o.width>0&&o.height>0?(Vt.add(a),document.hidden||s()):Vt.delete(a))}yi()}},{threshold:Number.EPSILON}),document.addEventListener("visibilitychange",La)),Bt.set(e,t),ft.observe(e),()=>{Bt.delete(e),Vt.delete(e),ft.unobserve(e),Bt.size||(ft.disconnect(),ft=void 0,document.removeEventListener("visibilitychange",La)),yi()}}var Rs=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),Bs={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Kt(e){let t=e.entity?.split(".")[0],n=Bs[t]||(Rs.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function Ut(e,t="°C"){if(!mn(e))return null;let n=e.attributes;return _i(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function Vs(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?Ut(e,n):_i(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function wi(e){let t=e?.attributes||{};return _i(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function _i(e,t,n,i,a){let[r,o,s,l]=[t,n,i,a].map(ee);if([r,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(e?.state))return null;let c=d=>Math.min(s,Math.max(o,Number((r+d*l).toFixed(10))));return{value:r,min:o,max:s,step:l,down:c(-1),up:c(1)}}function mn(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function vt(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function wt(e,t){e.setAttribute("aria-label",t),e.title=t}function vi(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Xe(e,t){return!!((e?.attributes?.supported_features||0)&t)}function fn(e,t,n){let i=t.entity,a=i?.split(".")[0],r=Kt(t),o=[],s,l,c,d,f,g=()=>we(s,n,i,{action:"more-info"}),m=(h,v={},w)=>we(s,n,i,{action:"perform-action",perform_action:`${a}.${h}`,target:{entity_id:i},data:v},w),x=(h,v=t)=>{t=v,s=h,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let w of o)w();e.hidden=![...e.children].some(w=>!w.hidden)};function b(h,v,w,_,S,k){let A=vi(e);return A.append(J(h)),A.addEventListener("click",_),o.push(()=>{wt(A,vt(s,v,w)),A.hidden=k?!k():!1,A.disabled=c||(S?!S():!1)}),A}if(r==="toggle"){let h=vi(e,"switch");h.setAttribute("role","switch"),h.addEventListener("click",()=>we(s,n,i,{action:"toggle"})),o.push(()=>{wt(h,l?.attributes?.friendly_name||t.name||i),h.setAttribute("aria-checked",String(l?.state==="on")),h.disabled=c})}else if(["number","climate","humidity"].includes(r)){let S=function(E){if(d||!f||f[E]===f.value)return;d={before:f.value,timer:setTimeout(()=>{d=void 0,x(s)},5e3)};let p=f[E];x(s),m(`set_${w}`,{[w]:p})},h=r==="climate",v=r==="humidity",w=h?"temperature":v?"humidity":"value",_=()=>v?"%":h?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{f=v?wi(l):Vs(l,h,_()),d&&d.before!==f?.value&&(clearTimeout(d.timer),d=void 0)});let k=()=>v?l?.attributes?.humidity!=null:!h||mn(l);b("mdi:minus","Diminuer","Decrease",()=>S("down"),()=>f&&f.down!==f.value&&!d,k);let A=vi(e);A.addEventListener("click",g),o.push(()=>{A.hidden=!k();let E=f?.value;A.textContent=E==null?"—":!h&&!v?We(s,l.state,i)+(_()?" "+_():""):`${Te(s,10).format(E)}${_()?` ${_()}`:""}`,wt(A,`${vt(s,"Détails","Details")} · ${A.textContent}`)}),b("mdi:plus","Augmenter","Increase",()=>S("up"),()=>f&&f.up!==f.value&&!d,k)}else if(r==="cover"){let v=function(w){if(l?.attributes?.assumed_state)return!0;let _=ee(l?.attributes?.current_position);return w?l?.state!=="opening"&&(_===null?l?.state!=="open":_<100):l?.state!=="closing"&&(_===null?l?.state!=="closed":_>0)},h=w=>Xe(l,w);b("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>v(!0),()=>h(1)),b("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>h(8)),b("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>v(!1),()=>h(2))}else if(r==="media"){let h=()=>Ht(l?.state),v=()=>["off","standby"].includes(l?.state),w=()=>v()?"turn_on":"turn_off",_=b("mdi:power","Marche / arrêt","Power",()=>m(w()),null,()=>!t.hide?.power_button&&Xe(l,v()?128:256)),S=b("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!v(),()=>!t.hide?.previous_button&&Xe(l,16)),k=b("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!v(),()=>!t.hide?.next_button&&Xe(l,32)),A=()=>h()?Xe(l,1)?"media_pause":"media_stop":"media_play",E=b("mdi:play","Lecture","Play",()=>m(A()),()=>!v(),()=>!t.hide?.play_pause_button&&Xe(l,h()?4097:16384));o.push(()=>{let z=A(),N={media_pause:"pause",media_stop:"stop",media_play:"play"}[z];E.firstChild.icon=`mdi:${N}`;let M=z==="media_stop"?vt(s,"Arrêter","Stop"):h()?"Pause":vt(s,"Lecture","Play");wt(E,M)});let p=b("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!v(),()=>!t.hide?.volume_button&&Xe(l,8));o.push(()=>{let z=l?.attributes?.is_volume_muted===!0;p.firstChild.icon=z?"mdi:volume-off":"mdi:volume-high",p.setAttribute("aria-pressed",String(z)),z&&wt(p,vt(s,"Rétablir le son","Unmute"))});let j=()=>!t.hide?.volume_button&&Xe(l,1024)&&!Xe(l,4),y=b("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!v(),j),T=b("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!v(),j);if(t.adaptiveMedia){let z=Ma(e,{powerButton:_,previous:S,play:E,next:k,mute:p,down:y,up:T},m);o.push(()=>z.update({active:t.mediaActive,disabled:c||v(),slider:!t.hide?.volume_button&&Xe(l,4),level:ee(l?.attributes?.volume_level),translate:(N,M)=>vt(s,N,M)}))}else{let z=document.createElement("input");z.type="range",z.min="0",z.max="100",z.step="1",e.append(z),z.addEventListener("change",()=>{m("volume_set",{volume_level:Number(z.value)/100})===!1&&(z.value=String(Math.round((ee(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let N=ee(l?.attributes?.volume_level);z.hidden=t.hide?.volume_button===!0||!Xe(l,4),z.disabled=c||v()||N===null,z.matches(":active")||(z.value=String(Math.round((N??0)*100))),wt(z,"Volume"),z.setAttribute("aria-valuetext",`${z.value} %`)})}}else if(r==="select"){let h=ot(n);e.append(h.el),o.push(()=>h.update(s,i,t.name,c,{...t,show_state:!0}))}return{update:x,dispose(){clearTimeout(d?.timer)}}}function Hs(e,{min:t,max:n,step:i=1,end_value:a}){let r=a==null?n:n+i,o=(r-t)/i,s=Number.isInteger(o)&&o>0&&o<=40?o:20,l=(r-t)/s,c=Math.max(1,Math.round(s/4)),d=Math.round(t/l);return Ke(e,{intervals:s,labels(f){return f===0?t:f===s?a??n:(f+d)%c?null:Number((t+f*l).toPrecision(12))}})}function Pa(e,t,n){let{entity:i,min:a,max:r,step:o=1,end_value:s,unit:l=""}=t,c=u("div","range",e),d=u("output","range-value",c),f=t.graduated===!0?Hs(c,t):null;c.classList.toggle("graduated",!!f);let g=f?.input??u("input","range-input",c),m=u("span","range-error",c);m.hidden=!0,m.setAttribute("role","alert"),g.type="range",g.min=a,g.max=s==null?r:r+o,g.step=o;let x,b,h=!1,v;function w(E){let p=E==null?"—":E===s?s:[E,l].filter(j=>j!=="").join(" ");L(d,p),f?f.paint(g.valueAsNumber,p,!0):(c.style.setProperty("--range-fill",(Number(g.value)-a)/(Number(g.max)-a)*100+"%"),g.setAttribute("aria-valuetext",p))}let _=i.split(".")[0],S=(E,p)=>_==="input_text"?E===p:Number(E)===ee(p),k=()=>s!=null&&Number(g.value)>r?s:g.value;function A(E,p=t){t=p,c.style.setProperty("--range-accent",me(t.color,"")),x=E;let j=x.states?.[i],y=j?.state;if(b!==void 0&&S(b,y)&&(clearTimeout(v),b=void 0),g.disabled=!j||["unknown","unavailable"].includes(y)||b!==void 0,g.setAttribute("aria-label",t.label||j?.attributes?.friendly_name||i),b!==void 0||h)return;let T=y!=null&&y!==""&&Number.isFinite(Number(y));g.value=s!=null&&y===s?g.max:T?Math.min(Number(y),r):a,w(s!=null&&y===s||T?y:null)}g.addEventListener("input",()=>{h=!0,m.hidden=!0,w(k())});for(let E of["blur","pointercancel"])g.addEventListener(E,()=>{h=!1,A(x)});return g.addEventListener("change",()=>{h=!1;let E=k();if(S(E,x.states[i]?.state)){A(x);return}if(we(x,n,i,{action:"perform-action",perform_action:_+".set_value",target:{entity_id:i},data:{value:_==="input_text"?E:Number(E)}},g)===!1){A(x);return}b=E,g.disabled=!0,v=setTimeout(()=>{b=void 0,L(m,(x.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),m.hidden=!1,A(x)},8e3)}),{update:A,dispose(){clearTimeout(v)}}}var ki=135,gn=36;function _t(e,t=gn,n=6){let i=u("div","scale dial-scale",e),a=u("div","ticks dial-ticks",i);a.setAttribute("aria-hidden","true");let r=Array.from({length:t+1},(o,s)=>{let l=u("span","dial-mark",a);return l.style.setProperty("--dial-rotation",String(2*s/t-1)),l.toggleAttribute("data-major",s%n===0),l});return{scale:i,ticks:a,paintDial(o){r.forEach((s,l)=>s.toggleAttribute("data-reached",o!==null&&l/t<=o))}}}var kt=`
.dial-scale { position:absolute; inset:0; height:auto; margin:0; z-index:1; border-radius:50% }
.dial-ticks { position:absolute; inset:0; pointer-events:none; direction:ltr }
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit {
  position:absolute; inset:0; transform:rotate(calc(var(--dial-rotation,0) * var(--dial-sweep,${ki}deg)));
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
`;var zi=[[0,"#f2edf8","#b28fce","#74608b","#fdfcff"],[1,"#e8dff3","#aa87c9","#71598a","#fbf9fd"],[4,"#d3bdeb","#956cbd","#694b89","#f8f4fc"],[10,"#a984cd","#8051aa","#663c88","#f3edf9"],[15,"#875bb0","#6c4293","#5d347f","#ede4f6"],[25,"#61348b","#542979","#512676","#e7dcf3"],[50,"#482267","#421f62","#401a5f","#dac7ee"],[100,"#2e1149","#2e104b","#30144a","#c8a9e3"]];function Ks(e){if(!(e>0))return null;let t=Math.min(100,e),n=zi.findIndex(([s])=>s>=t),i=zi[n-1],a=zi[n],r=100*(t-i[0])/(a[0]-i[0]),o=s=>`color-mix(in srgb, ${i[s]}, ${a[s]} ${r}%)`;return{disc:o(1),marks:o(2),label:o(3),wash:o(4),symbol:t>=12?"#fff":t>=6?"#381557":"#664183"}}function zt(e){return e.fill?.dial===!0&&e.fill.enabled!==!1&&e.compact_mode!=="metrics"&&!e.range&&!e.commands_only&&!e.presence_indicators}function hn(e){return!e.type&&!e.group_name&&e.show_state===!0&&e.show_background===!1&&e.show_icon!==!0&&(!e.icon||e.show_icon===!1)}function ja(e,t,n){let i=_t(t,20,5);e.classList.add("compact-dial");let a;return(r,o)=>{if(e.classList.toggle("dark-dial",o===!0),r!=null&&(n.style.backgroundColor="var(--disc)",n.style.color="var(--symbol)"),a===r)return;a=r,i.paintDial(r>0?r/100:null);let s=Ks(r);e.style.setProperty("--dial-tint",s?Math.min(42,4+Math.sqrt(r)*4)+"%":"0%");for(let l of["disc","marks","label","wash","symbol"])s?e.style.setProperty("--"+l,s[l]):e.style.removeProperty("--"+l)}}var Ta=kt+`
ha-card.compact-dial {
  --disc:color-mix(in srgb,var(--accent) 12%,var(--surface));
  --symbol:var(--accent);
  --marks:var(--accent);
  --label:var(--secondary-text-color,#65636b);
  --wash:var(--surface);
  --dial-tick:color-mix(in srgb,currentColor 19%,var(--surface));
  --tone:var(--marks);
  min-height:62px; padding:5px 7px; gap:4px;
  border-radius:var(--signature-card-border-radius,20px);
}
.compact-dial.tinted { background:var(--wash) }
.compact-dial .identity { gap:6px; flex-basis:0 }
.compact-dial .icon-box { width:46px; height:46px; display:grid; place-items:center }
.compact-dial .dial-scale { pointer-events:none; overflow:hidden }
.compact-dial .dial-mark::before { top:4%; height:7.5%; width:1.6px }
.compact-dial .dial-mark[data-major]::before { top:1%; height:10.5% }
.compact-dial .icon { width:69%; height:69%; border-radius:50%; --mdc-icon-size:18px }
.compact-dial .words { gap:2px }
.compact-dial .name.two-lines { display:block; white-space:normal }
.compact-dial .name { font-size:13px; line-height:1.18; letter-spacing:-.2px; overflow-wrap:anywhere }
.dial-details { display:flex; flex-wrap:wrap; align-items:baseline; gap:1px 6px; max-width:100% }
.dial-details .sub {
  min-height:0; border:0; padding:0; border-radius:0; pointer-events:auto; position:relative;
  font-size:12px; color:var(--secondary-text-color,#65636b); line-height:1.2;
}
.dial-details .secondary { font-size:11.5px; line-height:1.2 }
.dial-details .percentage { color:var(--label); font-weight:500; white-space:nowrap }
.dial-details .measurement-reading { font-size:16px; line-height:1.1; color:var(--primary-text-color,#202124); letter-spacing:-.4px }
.dial-details .measurement-unit { font-size:11.5px; letter-spacing:0 }
.compact-dial .value { font-size:16px; font-weight:600; padding-inline:2px }
.compact-dial .subs { gap:5px }
.compact-dial .switch { min-width:42px; width:42px; height:42px; padding:0 }
.compact-dial .switch::before { width:36px; height:21px }
.compact-dial .switch::after { width:17px; height:17px; transform:translateX(-7.5px) }
.compact-dial .switch[aria-checked=true]::after { transform:translateX(7.5px) }
.compact-dial .switch:disabled::after { transform:none }
.compact-dial .selector { font-size:13px; min-height:34px; border-radius:11px }
.compact-dial .selector .select-face { padding-inline:8px; gap:4px }
.compact-dial .selector .chevron { --mdc-icon-size:14px }
.compact-dial .selector .sub-detail { font-size:12px }
.compact-dial.dark-dial.tinted { background:color-mix(in srgb,var(--marks) var(--dial-tint),var(--surface)) }
.compact-dial.dark-dial .percentage { color:color-mix(in srgb,var(--marks) 36%,white) }
.compact-dial.dark-dial .dial-mark[data-reached]::before { background:color-mix(in srgb,var(--marks) 55%,white) }
.compact-dial.dark-dial { --symbol:var(--secondary-text-color,#bcbac3) }
@container(max-width:215px) {
  ha-card.compact-dial { padding-inline:5px; gap:2px }
  .compact-dial .icon-box { width:42px; height:42px }
  .compact-dial .icon { --mdc-icon-size:16px }
  .compact-dial .name { font-size:12.5px }
  .dial-details { column-gap:5px }
  .dial-details .measurement-reading { font-size:15px }
  .compact-dial .switch { width:39px; min-width:39px }
  .compact-dial .switch::before { width:33px; height:20px }
  .compact-dial .switch::after { width:16px; height:16px; transform:translateX(-6.5px) }
  .compact-dial .switch[aria-checked=true]::after { transform:translateX(6.5px) }
}
@container(max-width:176px) {
  ha-card.compact-dial { padding-inline:4px }
  .compact-dial .identity { gap:4px }
  .compact-dial .icon-box { width:36px; height:36px }
  .compact-dial .icon { --mdc-icon-size:15px }
  .compact-dial .name { font-size:12px }
  .dial-details { column-gap:4px }
  .dial-details .secondary,.dial-details .measurement-unit { font-size:11px }
  .dial-details .measurement-reading { font-size:14px }
}
@container(max-width:155px) {
  ha-card.compact-dial { padding-inline:3px; gap:0 }
  .compact-dial .switch { min-width:33px; width:33px }
  .compact-dial .switch::before { width:29px; height:18px }
  .compact-dial .switch::after { width:14px; height:14px; transform:translateX(-5.5px) }
  .compact-dial .switch[aria-checked=true]::after { transform:translateX(5.5px) }
  .compact-dial .icon-box { width:33px; height:33px }
  .dial-details { column-gap:3px }
}
@container(min-width:216px) {
  .compact-dial .identity { flex-basis:92px }
  .compact-dial .name { font-size:14px }
}
@container(max-width:365px) {
  .compact-dial .selector .select-face { padding-inline:5px; gap:2px }
  .compact-dial .selector .sub-detail { font-size:11px }
}
@container(max-width:324px) {
  .compact-dial .selector .sub-detail { display:none }
  .compact-dial .selector { font-size:12px }
  .compact-dial .selector .select-face { padding-inline:4px }
}
`;var H={fontFamily:'var(--signature-font-family, var(--ha-font-family-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif))',background:"var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",radius:"var(--signature-card-border-radius, 22px)",border:"1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color, #202124) 5%, transparent))",shadow:"var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / 3.5%)))",hoverOpacity:"var(--signature-card-hover-opacity, .03)"};var bn=`
:host { display:block; min-width:0; container-type:inline-size; }
* { box-sizing:border-box; }
:host([hidden]),[hidden] { display:none !important; }
ha-card {
  --radius:${H.radius};
  --inner-radius:max(0px,calc(var(--radius) - 1px));
  --surface:${H.background};
  --command:var(--signature-control-background,color-mix(in srgb,var(--primary-text-color,#202124) 5%,var(--surface)));
  --pill:max(0px,calc(var(--radius) - 10px));
  display:flex; flex-wrap:wrap; align-items:center; gap:4px; position:relative; isolation:isolate;
  min-width:0; min-height:56px; padding:5px 9px; border-radius:var(--radius);
  background:var(--surface); color:var(--primary-text-color,#202124);
  border:${H.border};
  box-shadow:${H.shadow};
  font-family:${H.fontFamily};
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
@media (hover:hover) { .no-hover .main:hover { background:transparent; } ha-card:not(.no-hover) .main:hover { background:color-mix(in srgb,currentColor calc(${H.hoverOpacity}*100%),transparent); } }
.identity { display:flex; align-items:center; flex:1 1 4em; min-width:0; gap:10px; pointer-events:none; }
.icon-box { flex:0 0 auto; position:relative; }
.icon { display:grid; place-items:center; width:36px; height:36px; border-radius:var(--signature-icon-border-radius,12px); overflow:hidden; --mdc-icon-size:22px; }
.icon img { width:100%; height:100%; object-fit:contain; }
.words { flex:auto; display:flex; flex-direction:column; align-items:flex-start; min-width:0; }
/* Unpadded text reaches the corners of its button, especially after wrapping. */
.secondary,.value-detail,.value:not(.button) { border-radius:0; }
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
.switch:disabled::after { transform:none }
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
${yt}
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
.sub:has(> .sub-detail:not([hidden])),.select-face:has(> .sub-detail:not([hidden])) { flex-direction:column;gap:2px;white-space:normal }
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
.range.graduated { --tone:var(--range-accent,var(--accent)); --ink:var(--primary-text-color,#202124) }
.range.graduated .scale { grid-column:1/-1; grid-row:2; margin-bottom:calc(var(--signature-caption-font-size,12px) + 1px) }
.range.graduated .scale:has(input:focus-visible) { outline:none }
.range .scale:has(input:focus-visible) .knob { outline:2px solid var(--primary-color,#2196f3); outline-offset:3px }
.range .ruler-labels span { width:auto; max-width:min(4em,16%); transform:translateX(-50%); display:block; overflow:hidden; text-overflow:ellipsis }
.range:dir(rtl) .ruler-labels span { transform:translateX(50%) }
@media (forced-colors:none) { .range.graduated .ruler:disabled { opacity:0 } }
@container (max-width:500px) {
  .range .ruler-labels [data-near-edge] { display:none }
  .range.graduated .mark[data-near-edge] { height:9px }
}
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
`;var qa=`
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
`,At=qa+`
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
.ruler-labels{position:absolute;inset:calc(100% - 3px) calc(var(--knob) / 2) auto;font-size:var(--signature-caption-font-size,12px);line-height:1;color:var(--secondary-text-color);font-variant-numeric:tabular-nums;pointer-events:none}
.ruler-labels span{position:absolute;width:0;display:flex;justify-content:center;white-space:nowrap}
`,St=`
:host { display:block; min-width:0; height:100%; container-type:inline-size }
* { box-sizing:border-box }
:host([hidden]),[hidden] { display:none !important }
ha-card {
  --surface:${H.background};
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --tone:var(--accent-override,var(--device-tone,var(--quiet)));
  display:grid; grid-template-rows:1fr auto auto; row-gap:2px; min-height:128px; height:100%;
  padding:7px 7px 1px; border-radius:${H.radius};
  background:var(--surface); color:var(--ink);
  border:${H.border};
  box-shadow:${H.shadow};
  font-family:${H.fontFamily};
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
${qa}
`;var xn=new WeakMap,yn={action:"more-info"},Ia={action:"none"},Us=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function Js(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&Us.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function Gs(e){let t=Math.round(e);return(t-e===.5&&t%2===1?t-1:t)+" %"}function Xs(e,t,n=Kt(t)){let{fill:i,entity:a}=t;if(!i||i.enabled===!1||n!=="none"&&n!=="toggle")return null;let r=e.states?.[a],o=ee(r?.state),s=i.reference_entity&&e.states?.[i.reference_entity],l=ee(i.reference_entity?s?.state:i.max),d=(!i.reference_entity||(r?.attributes?.unit_of_measurement??"")===(s?.attributes?.unit_of_measurement??""))&&o!==null&&l>0?100*o/l:null,f=Number.isFinite(d),g=f?Math.min(100,Math.max(0,d)):null,m=o===null||o<=0?i.empty_color:void 0,x;if(i.show_percentage===!0&&t.secondary==null){let b=Math.max(0,ee(i.min_percentage)??0);x=f&&d>=b?Gs(d):""}return{width:g,text:x,emptyColor:m}}function Ys(e,t){if(t.state==null)return Ee(e,t.entity,t.attribute);let n=String(t.state),i=n.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);return{text:n,value:i?i[1].trim():n,unit:i?.[2]||"",numeric:ee(n)!==null||!!i}}function Fa(e,t,n,i,a=!1){e.hidden=!i.text,e.classList.toggle("action",!!i.entity),e.tabIndex=i.entity?0:-1,i.entity&&be(e,t,n,i.entity,{tap_action:yn}),pt(e,i.text,a,/\*\*([^*]+)\*\*/g)}function Zs(e,t,n,i,a,r,o=!1){let s=n.entity||a.entity;if(n.type==="select"){let w=ot(i);e.append(w.el),w.el.dataset.pinIndex=String(r+1);let _=u("span","sub-detail",w.face);return(S,k)=>{w.el.dataset.classes=k.css_class||"",w.el.style.maxWidth=Number.isFinite(k.width)?k.width+"px":"",w.el.classList.toggle("flat",k.show_background===!1),w.face.classList.toggle("inline-subtitle",!!k.subtitle&&k.subtitle_position==="inline"),_.hidden=!k.subtitle,L(_,k.subtitle),w.el.hidden=!He(S,k.visibility,s),w.update(S,s,k.name,!1,k)}}let l=n.type==="mode_badge"&&a.show_icon!==!1,c=n.type==="switch",d=(a.compact_mode==="metrics"||o&&s===a.entity)&&!l&&!c&&!!n.entity&&n.show_state!==!1,f=u("button",l?"mode-badge":c?"switch":"sub",l?t:e);f.dataset.pinIndex=String(r+1);let g=!c&&!l&&n.show_icon!==!1?u("span","sub-icon",f):null,m=c?null:u("span",d?"measurement-label":"caption",f),x=d?u("span","measurement-reading",f):null,b=x&&u("span",null,x),h=x&&u("span","measurement-unit",x);f.classList.toggle("measurement",d);let v=!c&&!l&&n.subtitle!=null?u("span","sub-detail",f):null;return c&&f.setAttribute("role","switch"),(w,_)=>{if(f.hidden=!He(w,_.visibility,s),f.hidden)return;let S=w.states?.[s];f.dataset.classes=_.css_class||"",f.style.width=Number.isFinite(_.width)?_.width+"px":"",f.classList.toggle("flat",_.show_background===!1||_.color_thresholds?.background===!1),v&&(v.hidden=!_.subtitle,L(v,_.subtitle));let k=g&&_.show_icon!==!1&&!!(_.icon||_.image||_.illustration||_.show_icon===!0||!_.show_state&&!_.name);g&&(g.hidden=!k);let A=_.name??(_.show_name||l||d?S?.attributes?.friendly_name:"");l&&!_.name&&(A=S?.state==="on"?"Auto":S?.state==="off"?(w.language||"").startsWith("fr")?"Manuel":"Manual":"—");let E=_.show_state??(!k&&!A&&!c),p=_.show_name===!1?"":A,j;if(d){let M=Ee(w,s,_.attribute),O=_.numeric_only&&!M.numeric;j=O?"—":M.text,L(m,p),m.hidden=!p,L(b,O?"—":M.value),L(h,M.unit),h.hidden=!M.unit||O}else j=E?rt(w,s,_):"";let y=[p,j].filter(Boolean).join(" "),T=String(y||A||S?.attributes?.friendly_name||s||"—"),z=ee(_.opacity);if(f.style.opacity=z===null?"":String(Math.max(0,Math.min(1,z))),c?f.style.setProperty("--switch-accent",me(_.color,"")):f.style.color=me(_.color,""),f.style.backgroundColor=!c&&(l||_.show_background!==!1)?me(_.background,""):"",f.style.setProperty("--sub-border",me(_.border_color,"transparent")),f.setAttribute("aria-label",[T,_.subtitle].filter(Boolean).join(" · ")),f.title=T,m&&!d&&L(m,l?T.charAt(0):y),c&&(f.disabled=!S||["unknown","unavailable"].includes(S.state),f.setAttribute("aria-checked",String(S?.state==="on"||S?.state==="locked")),f.disabled)){let M=(w.language||"").startsWith("fr")?"Indisponible":"Unavailable";f.title=T+" · "+M,f.setAttribute("aria-label",f.title)}k&&(Re(g,w,s,_),_.color||_.icon_color||_.color_thresholds?(Ve(g,{..._,show_background:!1},w,s),_.color_thresholds&&_.color_thresholds.background!==!1&&_.show_background!==!1&&(f.style.backgroundColor=`color-mix(in srgb, ${g.style.color} 16%, var(--surface))`)):g.hasAttribute("style")&&g.removeAttribute("style"));let N=c||l?{action:"toggle"}:s?yn:Ia;be(f,w,i,s,{..._,tap_action:_.tap_action??N})}}function Qs(e,t){return zt(e)!==zt(t)||zt(t)&&e.entity!==t.entity||["compact_mode","controls","control_layout","sub_button_layout","sub_buttons_position","sub_button_columns","text_value_size","show_icon","commands_only","presence_indicators","value_style","value_background"].some(n=>e[n]!==t[n])?!0:(e.sub_buttons??[]).some((n,i)=>{let a=t.sub_buttons[i];return zt(t)&&n&&a&&(hn(n)!==hn(a)||n.entity!==a.entity)?!0:n?.type!==a?.type||n?.group_name!==a?.group_name||n?.show_state!==a?.show_state||n?.show_icon!==a?.show_icon})}function el(e,t,n){let i=u("style"),a=zt(t)&&["none","toggle"].includes(Kt(t));i.textContent=bn+(a?Ta:"")+(t.range?.graduated===!0?At:"");let r=u("ha-card"),o=t.compact_mode==="metrics";r.classList.toggle("compact-metrics",o),r.classList.toggle("commands-only",t.commands_only===!0),r.classList.toggle("presence-indicators",t.presence_indicators===!0),r.classList.toggle("controls-stacked",t.control_layout==="stacked"),r.classList.toggle("subs-below",t.sub_button_layout==="below"),r.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(r.classList.add("subs-columns"),r.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&r.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(i,r);let s=u("div","gauge",r),l=u("button","main",r),c=u("div","identity",r),d=u("span","icon-box",c),f=u(t.icon_actions?"button":"span","icon",d),g=a&&ja(r,d,f),m=u("span","words",c),x=u("span","name",m),b=a?u("span","dial-details",m):m,h=u("button","secondary",b),v=t.tap_action?.action??t.tap_action??(t.entity?"more-info":"none");if(o&&["navigate","more-info"].includes(v)){let I=J("mdi:chevron-right");I.className="compact-chevron",c.append(I)}let w=t.value_style==="button_flat",_=(t.value_style==="button"||w)&&!!t.entity,S=t.value_secondary!=null?u("div","value-stack",r):null,k=u(t.entity?"button":"span","value",S??r),A=u("span","reading",k),E=u("span","unit",k),p=S&&u("button","value-detail",S),j=u("div","subs",r),y=u("div","controls",r);t.sub_buttons_position==="end"&&r.append(j);let T=t.range&&Pa(r,t.range,e.host);r.classList.toggle("has-range",!!T);let z=fn(y,t,e.host),N=new Map;function M(I){if(!I)return j;if(!N.has(I)){let q=u("div","lane",j);q.dataset.group=I,N.set(I,q)}return N.get(I)}let O=(t.sub_buttons??[]).map((I,q)=>{if(!I)return;let re=a&&hn(I);return Zs(re?b:M(I.group_name),d,I,e.host,t,q,re)});a&&b.append(h);let B,ge={root:e,config:t,rawConfig:n,card:r,update:te,dispose(){z.dispose(),T?.dispose()}};function te(I,q){ge.config=q;let re=ze(q),ne=q.entity,oe=I.states?.[ne],xe=Kt(q),ue=q.compact_mode==="value",se=q.name??oe?.attributes?.friendly_name??ne??"—",F=!!ne||[q.tap_action,q.hold_action,q.double_tap_action].some(Boolean),G=q.tap_action??(ne?yn:Ia);l.hidden=!F||q.presence_indicators===!0,l.setAttribute("aria-label",String(se)),be(l,I,e.host,ne,{...q,tap_action:G});let K=Xs(I,q,xe);r.style.setProperty("--accent",me(K?.emptyColor||q.color)),r.dataset.controlKind=xe,r.classList.toggle("no-hover",q.hover===!1),r.classList.toggle("tinted",String(q.color_background).toLowerCase()==="true"),r.style.borderColor=me(q.border_color,"");let le=ee(q.flat_button_padding);if(le!==null&&r.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,le))}px`),s.hidden=a||K?.width==null,s.hidden||r.style.setProperty("--fill",`${K.width}%`),x.hidden=q.show_name===!1,x.classList.toggle("two-lines",q.name_lines===2||!ue),L(x,String(se)),k.hidden=!ue||q.show_state===!1||["number","climate","humidity"].includes(xe)||!ne&&q.state==null,S&&(S.hidden=k.hidden),!k.hidden){let C=Ys(I,q);k.classList.toggle("button",_),k.classList.toggle("flat",w||q.value_background===!1),k.classList.toggle("textual",!C.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(C.value)),ne&&(be(k,I,e.host,ne,{tap_action:yn}),k.setAttribute("aria-label",`${se} · ${C.text}`)),L(A,C.value),L(E,C.unit),E.hidden=!C.unit,S&&Fa(p,I,e.host,Je(I,q.value_secondary,ne))}let de=Je(I,q.secondary,ne);K?.text!=null?de.text=K.text:q.secondary==null&&!ue&&q.show_state!==!1&&(ne||q.state!=null)&&(de.text=xe==="media"&&oe?.attributes?.media_title?[oe.attributes.media_title,oe.attributes.media_artist].filter(Boolean).join(" · "):String(q.state??Ee(I,ne,q.attribute).text)),h.classList.toggle("multiline",q.multiline===!0||ue&&(q.secondary!=null||K?.text!=null)&&q.multiline!==!1),a&&h.classList.toggle("percentage",K?.text!=null),Fa(h,I,e.host,de,q.secondary_bold);let ye=q.show_spool_color?"color":q.secondary_swatch_attribute,ke=q.show_spool_color?"empty":q.secondary_swatch_empty_attribute,pe=oe?.attributes?.[ye];if(q.show_spool_color!==!1&&ye&&de.text&&!["unknown","unavailable"].includes(oe?.state)&&oe?.attributes?.[ke]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(pe)&&!(pe.length===9&&pe.endsWith("00"))){let C=u("span","secondary-swatch");C.style.backgroundColor=pe.slice(0,7),h.querySelector(".secondary-swatch")?.remove(),h.prepend(C)}else h.querySelector(".secondary-swatch")?.remove();c.hidden=!!q.commands_only||q.presence_indicators===!0,q.icon_actions&&(f.setAttribute("aria-label",q.icon_actions.label||se),be(f,I,e.host,ne,q.icon_actions)),Re(f,I,ne,q);let he=q.icon_rgb&&bt(oe),Le=he?"rgb("+he.join(", ")+")":K?.emptyColor;Ve(f,Le?{...q,color:Le,icon_color:Le}:Js(q,oe,xe),I,ne),f.style.stroke=he&&ai(he)?"var(--primary-text-color)":"",f.style.strokeWidth=f.style.stroke?"1.5px":"",a&&g(K?.width,I.themes?.darkMode),f.hidden=q.show_icon===!1,B?.remove(),B=Ae(I,q,re),B?(d.append(B),d.style.minWidth=f.hidden?"16px":""):d.style.minWidth="",d.hidden=f.hidden&&!B,O.forEach((C,P)=>C?.(I,q.sub_buttons[P]));for(let C of N.values())C.hidden=![...C.children].some(P=>!P.hidden);j.hidden=![...j.children].some(C=>!C.hidden),T?.update(I,q.range),z.update(I,q),je(r,I,q,re),q.commands_only&&mt(ge,!j.hidden||e.host.editMode||e.host.preview)}return ge}function vn(e,t,n,i=t){let a=xn.get(e);if(!a||a.rawConfig!==i||a.card.parentNode!==e||a.config!==t&&Qs(a.config,t)){let r=a?.ownsHidden;a?.dispose(),a=el(e,t,i),a.ownsHidden=r,xn.set(e,a),r&&!t.commands_only&&mt(a,!0)}a.update(n,t)}function wn(e){let t=xn.get(e);t&&mt(t,!0),t?.dispose(),xn.delete(e)}function _n(e,t,n,i){let a=typeof i=="string"?i:i?.action,r=u("span","mode-badge",t),o=a&&a!=="none"?u("button","mode-toggle",e):null;return r.setAttribute("role","img"),o&&r.setAttribute("aria-hidden","true"),(s,l,c,d=!1)=>{let f=l.mode_badge,g=String(f?.state??s.states?.[l.automation_entity]?.state??"").trim().toLowerCase(),m=g==="on"||g==="auto",x=["off","manuel","manual"].includes(g);if(r.hidden=!m&&!x||d&&!f,o&&(o.hidden=r.hidden),r.hidden)return;let b=m?c?"Automatique":"Automatic":c?"Manuel":"Manual";if(r.dataset.auto=String(m),L(r,m?"A":"M"),r.setAttribute("aria-label",b),o){let h=c?"Basculer le mode":"Switch mode";o.setAttribute("aria-label",`${b} · ${h}`),o.title=o.getAttribute("aria-label"),be(o,s,n,l.automation_entity||l.entity,{tap_action:i})}}}var tl=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],Wa=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),Oa=new Map([...Wa.keys()].map((e,t)=>[e,t])),$a=e=>Oa.get(e.toLowerCase())??Oa.size;function nl(e){return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.trim()))].sort((t,n)=>$a(t)-$a(n)):[]}function Da(e,t,n){let i=u("div","climate-footer",e),a=u("div","hvac-modes",i);a.setAttribute("role","group");let r=tl.map(([T,z,N,M])=>{let O=u("button","hvac-mode-button",a);O.dataset.mode=T,O.append(J(M));let B=u("span",null,O);return O.addEventListener("click",()=>j("hvac_mode",T,O)),{mode:T,fr:z,en:N,button:O,label:B}}),o=u("div","fan-footer",i);o.setAttribute("role","group");let s=u("span","fan-label",o);s.append(J("mdi:fan"));let l=u("span",null,s),c=u("div","fan-stepper",o),d=u("button","fan-step",c);d.append(J("mdi:minus"));let f=u("output","fan-level",c),g=u("span","fan-value",f),m=u("span","fan-bars",f);m.setAttribute("aria-hidden","true");let x=Array.from({length:3},()=>u("span",null,m)),b=u("button","fan-step",c);b.append(J("mdi:plus"));let h,v,w,_,S,k,A,E=T=>T==="hvac_mode"?v?.state:v?.attributes?.fan_mode;function p(){clearTimeout(A),k=void 0}function j(T,z,N){let M=E(T);if(N.disabled||!z||z===M||k)return;k={key:T,previous:M},A=setTimeout(()=>{p(),y()},5e3),we(h,t,n,{action:"perform-action",perform_action:`climate.set_${T}`,target:{entity_id:n},data:{[T]:z}},N)===!1&&p(),y()}function y(){let T=E("hvac_mode"),z=v?.attributes?.hvac_modes;a.setAttribute("aria-label",_?"Mode de la climatisation":"HVAC mode");for(let{mode:q,fr:re,en:ne,button:oe,label:xe}of r)oe.hidden=!Array.isArray(z)||!z.includes(q),oe.disabled=!w||!!k||oe.hidden,oe.setAttribute("aria-pressed",String(T===q)),L(xe,_?re:ne);a.hidden=r.every(({button:q})=>q.hidden);let N=_?"Ventilation":"Fan speed",M=E("fan_mode"),O=S.indexOf(M),B=Wa.get(String(M).toLowerCase()),ge=S.filter(q=>q.toLowerCase()!=="auto"),te=Math.round((ge.indexOf(M)+1)/Math.max(1,ge.length)*x.length),I=!w||T==="off"||!!k;o.hidden=!S.length,o.setAttribute("aria-label",N),o.toggleAttribute("data-disabled",!w||T==="off"),L(l,N),L(g,w?B?.[_?0:1]??M??"—":"—"),x.forEach((q,re)=>q.toggleAttribute("data-filled",w&&re<te)),d.setAttribute("aria-label",_?"Réduire la ventilation":"Decrease fan speed"),b.setAttribute("aria-label",_?"Augmenter la ventilation":"Increase fan speed"),d.disabled=I||O<=0,b.disabled=I||O>=S.length-1,i.hidden=a.hidden&&o.hidden}return d.addEventListener("click",()=>j("fan_mode",S[S.indexOf(E("fan_mode"))-1],d)),b.addEventListener("click",()=>j("fan_mode",S[S.indexOf(E("fan_mode"))+1],b)),{update(T,z,N,M){h=T,v=z,w=N,_=M,S=nl(v?.attributes?.fan_modes),k&&(!w||E(k.key)!==k.previous)&&p(),y()},dispose:p}}var Ra=(e,t)=>Math.max(-t,Math.min(t,e)),Ba=e=>Array.from({length:gn+1},(t,n)=>{let i=2*Math.PI*n/gn;return`${50+e*Math.cos(i)}% ${50+e*Math.sin(i)}%`}),il=`polygon(evenodd,${[...Ba(50),...Ba(27.5)].join(",")})`;function Va(e,t){let n=u("div","dial-meter",e),i=u("div","dial-face",n),{scale:a,ticks:r,paintDial:o}=_t(i),s=u("span","dial-orbit",r);u("span","dial-knob",s);let l=u("input","ruler dial-input",a);l.type="range";let c=u("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=il,c.addEventListener("click",x=>x.stopPropagation());let d;function f(){let x=d?.id;d=void 0,x!=null&&c.hasPointerCapture(x)&&c.releasePointerCapture(x)}function g(x){let b=i.getBoundingClientRect(),h=x.clientX-b.left-b.width/2,v=x.clientY-b.top-b.height/2;return{angle:Math.atan2(h,-v)*180/Math.PI,distance:Math.hypot(h,v)/(b.width/2)}}function m(){let x=Number(l.min),b=Number(l.max),{rotation:h,sweep:v}=d;l.valueAsNumber=x+(h+v)/(2*v)*(b-x),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",x=>{if(l.disabled||!x.isPrimary||x.button!==0)return;let{angle:b,distance:h}=g(x);if(h<.55||h>1.16)return;let v=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||ki;Math.abs(b)>v+6||(x.preventDefault(),l.focus({preventScroll:!0}),c.setPointerCapture(x.pointerId),d={id:x.pointerId,angle:b,sweep:v,rotation:Ra(b,v)},m())}),c.addEventListener("pointermove",x=>{if(l.disabled||d?.id!==x.pointerId)return;let{angle:b,distance:h}=g(x);if(h<.35)return;let v=(b-d.angle+540)%360-180;d.rotation=Ra(d.rotation+v,d.sweep),d.angle=b,m()}),c.addEventListener("pointerup",x=>{d?.id===x.pointerId&&(f(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",f);for(let x of["pointercancel","lostpointercapture"])c.addEventListener(x,b=>{d?.id===b.pointerId&&(f(),t())});return{face:i,scale:a,input:l,setBounds(x,b,h){f(),l.min=String(x),l.max=String(b),l.step=String(h)},paint(x,b,h){h||(l.value=String(x));let v=Number(l.min),w=Number(l.max),_=Math.max(0,Math.min(1,(x-v)/(w-v)));s.style.setProperty("--dial-rotation",String(2*_-1)),o(_),l.setAttribute("aria-valuetext",b)}}}var Ai=`
:host { display:block; min-width:0; container-type:inline-size }
:host([hidden]),[hidden] { display:none !important }
* { box-sizing:border-box }
ha-card {
  --surface:${H.background}; --ink:var(--primary-text-color,light-dark(#202124,#e8ebee));
  --quiet:var(--secondary-text-color,light-dark(#60636b,#acb5bf));
  --control:var(--signature-control-background,color-mix(in srgb,var(--ink) 5%,var(--surface)));
  --line:var(--signature-divider-color,color-mix(in srgb,var(--ink) 8%,transparent));
  --radius:var(--signature-control-border-radius,14px);
  --emphasis:var(--signature-font-weight-semibold,600);
  --small:var(--signature-caption-font-size,12px);
  --name-size:var(--signature-name-font-size,14px);
  display:block; padding:12px; min-width:0; overflow-wrap:anywhere; color:var(--ink); background:var(--surface);
  border:${H.border}; border-radius:${H.radius}; box-shadow:${H.shadow};
  font:var(--signature-font-weight-normal,400) var(--signature-secondary-font-size,13px)/1.3 ${H.fontFamily};
  font-variant-numeric:tabular-nums;
}
button,input,select { color:inherit; font:inherit; padding:0; margin:0; min-width:0; border:0; background:none }
button { cursor:pointer; touch-action:manipulation }
button:disabled { cursor:default }
button:active:not(:disabled) { background:var(--control) }
:is(button,input,select):focus-visible { outline:2px solid var(--primary-color,#2196f3); outline-offset:-2px }
strong,.name,legend { font-size:var(--name-size); font-weight:var(--emphasis) }
.caption,.hours,.axis,.weekday { color:var(--quiet); font-size:var(--small) }
.caption,.setpoint strong { display:block }
.header,.bar,.edit-footer,.slot-actions,.check { display:flex; align-items:center; gap:8px }
.header { gap:6px; padding-inline-start:2px }
.title { flex:1; min-width:0; margin-inline-start:4px }
.icon,.icon-button { display:grid; place-items:center; width:36px; height:36px; border-radius:var(--signature-icon-border-radius,12px); flex:none }
.icon { --mdc-icon-size:22px; background:var(--control); color:var(--ink) }
.icon-button { color:var(--quiet); --mdc-icon-size:18px }
.close { background:var(--control) }
.track { display:flex; height:13px; position:relative; isolation:isolate; direction:ltr }
[data-tone=home] { --tone:var(--signature-weather-warm-color,#e9ac70) }
[data-tone=idle] { --tone:var(--signature-wind-rose-color,#4db6ac) }
[data-tone=night] { --tone:var(--indigo-color,#8297d2) }
[data-tone=away] { --tone:var(--blue-grey-color,#8397a1) }
[data-tone=humidite] { --tone:var(--signature-weather-cool-color,#8bc3d2) }
[data-tone=fixed] { --tone:var(--deep-purple-color,#b18bc4) }
[data-tone=custom] { --tone:var(--blue-color,#5497cd) }
[data-tone=gap] { --tone:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
.segment,.dot { background:var(--tone) }
.segment:first-child { border-radius:5px 0 0 5px }
.segment:has(+ .marker),.segment:last-child { border-radius:0 5px 5px 0 }
.segment:only-child,.segment:first-child:has(+ .marker) { border-radius:5px }
.segment + .segment { box-shadow:inset 1px 0 var(--surface) }
.marker { position:absolute; top:-3px; bottom:-3px; width:2px; margin-left:-1px; border-radius:2px; background:var(--ink); box-shadow:0 0 0 1px var(--surface) }
.marker::before { content:""; position:absolute; top:-1px; left:-2px; width:6px; height:6px; background:var(--ink); border-radius:50% }
`,Ha=`${Ai}

.setpoint { text-align:end; margin-inline:4px }
.setpoint strong { white-space:nowrap; font-size:var(--signature-compact-value-font-size,20px); font-weight:var(--signature-font-weight-medium,500) }
.summary { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); margin:13px 0 12px; padding:10px 0; border-radius:var(--radius); background:var(--control); text-align:center }
.summary > div { display:grid; gap:3px; align-content:start; padding:0 6px }
.next { border-inline-start:1px solid var(--line) }
.notice:not(:empty) { padding:14px 6px 6px; text-align:center; color:var(--quiet) }
.week { --day:45px }
.axis { display:flex; justify-content:space-between; margin-inline:calc(var(--day) + 8px) 8px; font-size:var(--signature-legend-font-size,11px); direction:ltr }
.day { display:grid; grid-template-columns:var(--day) minmax(0,1fr); align-items:center; min-height:32px; width:100%; padding-inline:8px; border-radius:calc(var(--radius) - 3px); text-align:start }
.day[aria-pressed=true],.slot[aria-current] { background:var(--control) }
.week[data-editing] .day[aria-pressed=false] { display:none }
.day[aria-pressed=true] .weekday,.slot[aria-current] .hours { color:var(--ink); font-weight:var(--emphasis) }
.detail { margin-top:9px; padding-top:6px; border-top:1px solid var(--line) }
.bar { justify-content:space-between; min-height:36px; padding-inline-start:8px; margin-bottom:2px }
.day-tools,.profiles { display:flex; align-items:center; gap:5px }
.profiles { width:auto; padding-inline:9px; font-size:var(--small); font-weight:var(--emphasis) }
.profile-editor legend { padding-bottom:3px }
.profile-editor > .caption { margin-bottom:5px }
.profile-row { display:grid; grid-template-columns:auto minmax(0,1fr) auto; align-items:center; gap:9px; min-height:48px; padding-inline-start:5px }
.profile-row > ha-icon { color:color-mix(in srgb,var(--tone) 75%,var(--ink)); --mdc-icon-size:20px }
.profile-row .adjust input { font-weight:var(--emphasis) }
.vacation { border-top:1px solid var(--line); padding-top:5px; --tone:var(--signature-wind-rose-color,#4db6ac) }
.vacation .check { flex-direction:row-reverse; justify-content:space-between; padding-inline:5px; font-size:var(--name-size); font-weight:var(--emphasis) }
.vacation-settings { display:grid; gap:8px; padding-block:4px }
.vacation-settings .caption { padding-inline:5px }
.slot { display:grid; width:100%; grid-template-columns:9px minmax(99px,auto) 1fr auto; align-items:center; gap:9px; min-height:40px; padding:5px 9px; text-align:start; border-radius:calc(var(--radius) - 3px) }
.dot { height:9px; width:9px; border-radius:50% }
.profile { justify-self:end; text-align:end; font-weight:var(--signature-font-weight-medium,500) }
.slot ha-icon { color:var(--quiet); --mdc-icon-size:15px }
.editing { padding:0 3px 3px }
fieldset,.slot-editor,.confirm { margin:0; padding:0; border:0; min-width:0; display:grid; grid-template-columns:minmax(0,1fr); gap:8px }
legend { padding:6px 0 12px }
.slot-heading,.fixed-value { display:flex; gap:7px; align-items:center; min-width:0 }
.slot-heading { min-height:40px }
.slot-heading .caption::before { content:'·'; padding-inline-end:7px }
.slot-actions { margin-inline-start:auto; gap:2px }
.slot-actions button { min-width:42px; min-height:42px; display:flex; align-items:center; justify-content:center; gap:6px; padding-inline:7px; color:var(--quiet); border-radius:var(--radius); --mdc-icon-size:17px }
.slot-actions .delete,.edit-footer .danger { color:var(--error-color,light-dark(#b43a32,#ff9489)) }
.times,.targets { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px }
.time-field,.choice,.adjust,.edit-footer button { min-width:0; border-radius:var(--radius); background:var(--control) }
.time-field { display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; padding:8px 12px 4px; cursor:pointer }
.time-field ha-icon { grid-column:2; grid-row:1/3; --mdc-icon-size:17px; color:var(--quiet) }
.digits { display:flex; align-items:center; justify-self:start; direction:ltr; font-size:var(--signature-compact-value-font-size,20px); font-weight:var(--signature-font-weight-medium,500) }
.digits select { appearance:none; -webkit-appearance:none; cursor:pointer; font-variant-numeric:tabular-nums; min-height:31px; border-radius:5px; width:2.2ch; text-align:center; text-align-last:center }
.digits select:first-child { width:calc(2.1ch + 9px); margin-left:-9px; text-align:right; text-align-last:right }
.digits select:last-child { width:calc(2.1ch + 9px); text-align:left; text-align-last:left }
.digits select:disabled { opacity:1; -webkit-text-fill-color:var(--ink); cursor:default }
.digits option { background:var(--surface); color:var(--ink) }
.profile-heading { margin-top:5px }
.fixed-value { justify-content:space-between }
.choice-name { color:var(--quiet); font-size:var(--small) }
.choice .tick { --mdc-icon-size:14px }
.choice[aria-pressed=false] .tick { display:none }
.choice[aria-pressed=true] .choice-name { color:var(--ink); font-weight:var(--emphasis) }
.profile-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:7px }
.profile-grid .choice {
  position:relative; padding:7px 10px; min-height:59px; display:grid; grid-template-columns:auto minmax(0,1fr);
  gap:1px 9px; align-items:center; align-content:center; text-align:start; --mdc-icon-size:19px;
  --accent-ink:color-mix(in srgb,var(--tone) 72%,var(--ink));
}
.profile-grid .choice[aria-pressed=true] { background:color-mix(in srgb,var(--tone) 20%,var(--surface)); box-shadow:inset 0 0 0 1.5px var(--tone) }
.profile-grid ha-icon { grid-row:1/3; color:var(--accent-ink) }
.profile-grid .tick { position:absolute; inset-block-start:6px; inset-inline-end:7px }
.profile-grid strong { font-size:var(--signature-secondary-value-font-size,15px) }
.profile-grid [data-tone=custom] { grid-column:1/-1; display:flex; justify-content:center; gap:6px; min-height:42px; padding-inline:26px }
.adjust { display:flex; align-items:center; gap:2px }
.adjust button { display:grid; place-items:center; width:42px; height:44px; border-radius:var(--radius); --mdc-icon-size:17px }
.adjust button:disabled { opacity:.4 }
.adjust input { width:5ch; font-size:16px; text-align:center; appearance:textfield }
.adjust input::-webkit-inner-spin-button,.adjust input::-webkit-outer-spin-button { appearance:none }
.check { min-height:36px; cursor:pointer }
.check input { width:17px; height:17px; flex:none; accent-color:var(--primary-color,#2196f3) }
:is(.slot-editor,.vacation) .check input { appearance:none; width:34px; height:20px; padding:3px; border-radius:20px; background:color-mix(in srgb,var(--quiet) 45%,var(--surface)) }
:is(.slot-editor,.vacation) .check input:checked { background:var(--signature-wind-rose-color,#4db6ac) }
:is(.slot-editor,.vacation) .check input::before { content:''; display:block; width:14px; height:14px; background:var(--surface); border-radius:50% }
:is(.slot-editor,.vacation) .check input:checked::before { margin-inline-start:auto }
.pending-action { color:var(--quiet) }
.validation { color:var(--primary-text-color,var(--ink)); font-weight:var(--emphasis) }
.confirm:empty,.validation:empty,.slot-actions:empty { display:none }
.edit-footer { margin-top:5px }
.edit-footer button { min-height:44px; flex:1; padding-inline:7px; font-size:var(--name-size); font-weight:var(--emphasis) }
.edit-footer .save { background:color-mix(in srgb,var(--signature-wind-rose-color,#4db6ac) 25%,var(--surface)) }
.edit-footer .save:not(:disabled,:active,.danger) { background:color-mix(in srgb,var(--signature-wind-rose-color,#4db6ac) 68%,light-dark(#00352e,#d0fff6)); color:light-dark(#fff,#112724) }
.edit-footer .danger { background:color-mix(in srgb,currentColor 11%,var(--surface)) }
.edit-footer button:disabled,.icon-button:disabled { opacity:.45 }
/* The thermostat dialog owns the frame. Only its contents can scroll. */
ha-card.modal { display:grid; height:100%; grid-template-rows:auto minmax(0,1fr) auto; grid-template-columns:minmax(0,1fr) }
.modal-body { min-height:0; overflow:auto; overscroll-behavior:contain }
.modal-body .notice:not(:empty) { margin-top:12px }
.modal-body .editing { padding-bottom:0 }
.modal-actions { padding:8px 3px 0 }
.modal-actions:empty { display:none }
.modal-actions .edit-footer { margin-top:0 }
.modal-actions .validation { max-height:20dvh; overflow:auto }
@container (min-width:320px) {
  .modal-body .targets { grid-template-columns:repeat(3,minmax(0,1fr)); gap:4px }
}
@media (pointer:coarse) {
  .day { min-height:38px }
  .slot,.check,.icon-button,.slot-actions button { min-height:var(--signature-control-touch-height,44px) }
}
@container (max-width:436px) {
  .profile-grid .choice { gap:1px 5px; padding:7px; --mdc-icon-size:16px }
  .profile-grid .tick { display:none }
  .time-field:has(select:nth-of-type(3)) ha-icon { display:none }
}
@container (max-width:370px) {
  .profile-grid { gap:6px }
  .profile-grid .choice { grid-template-columns:auto auto; justify-content:center; min-height:61px; gap:2px 4px; padding:6px 3px; --mdc-icon-size:14px }
  .profile-grid ha-icon { grid-row:auto }
  .profile-grid strong { grid-column:1/-1; text-align:center; font-size:var(--name-size) }
  .slot-actions .split span { display:none }
  .time-field { padding-inline:9px }
  .digits:has(select:nth-of-type(3)) { font-size:16px }
  .fixed-value { flex-wrap:wrap }
}
@container (max-width:359px) {
  ha-card { padding:10px 8px }
  .header { gap:3px }
  .setpoint strong { font-size:var(--name-size) }
  .title .caption { display:none }
  .slot { gap:6px; padding-inline:6px }
  .week { --day:36px }
}
@container (max-width:290px) {
  .bar,.day-tools { flex-wrap:wrap }
  .profile-row { grid-template-columns:minmax(0,1fr) auto; gap:4px; padding:0 }
  .profile-row > ha-icon { display:none }
  .profile-row .adjust button { width:32px }
  .profile-grid { grid-template-columns:repeat(2,minmax(0,1fr)) }
  .slot-heading { flex-wrap:wrap }
  .time-field ha-icon { display:none }
}
@container (max-width:270px) {
  .profile-row { grid-template-columns:minmax(0,1fr) }
  .profile-row .adjust { justify-content:space-between }
  .header { flex-wrap:wrap }
  .title { flex-basis:50% }
  .slot { grid-template-columns:9px 1fr auto }
  .profile { grid-column:2; justify-self:start; text-align:start }
  .slot ha-icon { grid-column:3; grid-row:1/3 }
  .summary,.targets,.times { grid-template-columns:1fr; gap:8px }
  .next { border:0 }
  .edit-footer { flex-direction:column; align-items:stretch }
}
`,kn=`
.schedule-dialog {
  position:fixed; inset:0; margin:auto; padding:0; border:0; background:transparent;
  width:min(520px,calc(100vw - 24px)); max-width:none;
  height:660px; max-height:calc(100dvh - 32px);
  border-radius:var(--signature-card-border-radius,22px); overflow:hidden;
}
.schedule-dialog > signature-schedule { height:100% }
.schedule-dialog::backdrop { background:rgb(0 0 0 / .42) }
`;var Ct="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",Ka=St+kt+`
.heading-row:has(.open-schedule) { grid-template-columns:minmax(0,1fr) auto; align-items:center }
.open-schedule {
  width:36px; align-self:stretch; min-height:30px; border-radius:var(--signature-icon-border-radius,10px);
  display:grid; place-items:center; color:var(--quiet); --mdc-icon-size:18px;
}
.open-schedule:active { background:var(--control-surface) }
${kn}
@container (max-width:180px) {
  .heading-row:has(.open-schedule) .heading { padding-inline:1px; gap:5px }
  .open-schedule { width:30px; --mdc-icon-size:16px }
  .heading-row:has(.open-schedule) .mode-toggle { width:34px }
}
@container (max-width:165px) {
  ha-card[data-dial]:has(.open-schedule) { padding-inline:7px }
  .heading-row:has(.open-schedule) .icon { width:25px; height:25px; --mdc-icon-size:15px }
  .heading-row:has(.open-schedule) .name { font-size:min(var(--signature-name-font-size,14px),clamp(12px,8.5cqi,14px)) }
  .heading-row:has(.open-schedule) .mode-toggle { width:30px }
}
ha-card {
  --heating-tone:light-dark(#a64239,#ec9382); --cooling-tone:light-dark(#26679d,#8fbfe4);
  --control-surface:color-mix(in srgb,var(--ink) 4%,var(--surface));
}
ha-card[data-state=heating] { --device-tone:var(--heating-tone) }
ha-card[data-state=cooling] { --device-tone:var(--cooling-tone) }
ha-card[data-state=idle] { --device-tone:light-dark(#267060,#75b9a7) }
.current { color:var(--quiet); font-size:var(--signature-caption-font-size,12px); font-weight:400; line-height:1; white-space:nowrap }
.step ha-icon { transform:translateY(-5px) }
${Ct} { position:relative; isolation:isolate; --mdc-icon-size:16px }
${Ct}::before {
  content:""; position:absolute; inset:0 4px; z-index:-1;
  box-sizing:border-box; max-width:36px; height:32px; margin:auto;
  border-radius:var(--climate-control-radius,9px); background:var(--control-surface);
}
${Ct}:active { background:transparent }
${Ct}:active::before { background:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
${Ct} ha-icon { transform:none }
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
  ${Ct}::before { border:1px solid ButtonText }
}
`;var Fe=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],Ie={home:["Confort","Comfort"],idle:["Éco","Eco"],night:["Nuit","Night"],away:["Absent","Away"],humidite:["Humidité","Humidity"]},Ua=e=>e==="humidite"?"temperature_humide":"temperature_"+e,Ja=Object.keys(Ie).map(Ua),Ye=86400;function Mt(e){if(typeof e!="string")return null;if(!e.trim()||e==="unknown")return{};try{let t=JSON.parse(e);return t&&typeof t=="object"&&!Array.isArray(t)?t:null}catch{return null}}function zn(e,t,n){let i=e?.[n];return typeof i=="number"&&i>=10&&i<=25&&Number.isInteger(i*2)?i:t[Ua(n)]}function Me(e){if(e==="23:59:59.999999")return Ye;let t=/^(\d{1,2}):([0-5]\d)(?::([0-5]\d)(?:\.\d+)?)?$/.exec(e);if(!t)return NaN;let n=Number(t[1])*3600+Number(t[2])*60+Number(t[3]||0);return n<=Ye?n:NaN}function Ne(e){let t=n=>String(Math.floor(n)).padStart(2,"0");return t(e/3600)+":"+t(e%3600/60)+(e%60?":"+t(e%60):"")}function Lt(e,t=new Date){let n=new Intl.DateTimeFormat("en-GB",{timeZone:e,weekday:"long",hourCycle:"h23",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(t),i=a=>n.find(r=>r.type===a).value;return{day:Fe.indexOf(i("weekday").toLowerCase()),time:Me([i("hour"),i("minute"),i("second")].join(":"))}}function et(e){let t=[],n=0;return e.forEach((i,a)=>{let r=Me(i.from),o=Me(i.to);if(!(r>=n&&o>r))throw Error("Invalid schedule");r>n&&t.push({start:n,end:r}),t.push({start:r,end:o,index:a,block:i}),n=o}),n<Ye&&t.push({start:n,end:Ye}),t}function Jt(e,t){let n=e[t.day].find(i=>i.start<=t.time&&t.time<i.end);for(let i=0;i<=7;i++){let a=(t.day+i)%7;for(let r of e[a])if(!(!i&&r.start<=t.time)&&(!!r.block!=!!n.block||r.block?.data?.target!==n.block?.data?.target))return{active:n,next:r,day:a,offset:i}}return{active:n}}function Et(e){if(!e||!Fe.some(n=>Array.isArray(e[n])))throw Error("Missing week");let t={};for(let n of Fe)t[n]=[...e[n]??[]].sort((i,a)=>Me(i.from)-Me(a.from)),et(t[n]);return t}var Nt=e=>Number.isFinite(e)||typeof e=="string"&&e.trim()!=="";function Ga(e,t,n,i,a,{link:r=!0,keep:o=!1}={}){if(!Nt(a))throw Error("Missing target");let s=e.slice(),l=s[t];if(o&&(!l||n<Me(l.from)||i>Me(l.to)))throw Error("Outside slot");if(l&&r&&!o){let d=s[t-1],f=s[t+1];d&&n!==Me(l.from)&&Me(d.to)===Me(l.from)&&(s[t-1]={...d,to:Ne(n)}),f&&i!==Me(l.to)&&Me(f.from)===Me(l.to)&&(s[t+1]={...f,from:Ne(i)})}let c={...l,from:l&&Me(l.from)===n?l.from:Ne(n),to:l&&Me(l.to)===i?l.to:Ne(i)};return c.data={...l?.data,target:a},l?s[t]=c:s.push(c),o&&n>Me(l.from)&&s.push({...l,to:c.from}),o&&i<Me(l.to)&&s.push({...l,from:c.to}),s.sort((d,f)=>Me(d.from)-Me(f.from)),et(s),s}function An(e,t){return e.user?.is_admin===!0&&e.states?.[t]?.attributes?.editable===!0}async function Xa(e,t){let[n,i]=await Promise.all([e.callWS({type:"config/entity_registry/get",entity_id:t}),e.callWS({type:"schedule/list"})]),a=i.find(r=>r.id&&r.id===n?.unique_id);if(!a||!a.name||n.entity_id!==t||n.platform!=="schedule"||!Fe.every(r=>Array.isArray(a[r])))throw Error("Schedule not found");return{source:a,week:Et(a)}}async function Sn(e,t){if(An(e,t))try{return await Xa(e,t)}catch{}let n=await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0});return{week:Et(n.response?.[t])}}async function Ya(e,t,n,i,a){if(!n||!An(e,t))throw Error("Read only");let r=await Xa(e,t);if(!a())return;if(JSON.stringify(r.source)!==JSON.stringify(n))return{conflict:!0};let{name:o,icon:s}=r.source,l=await e.callWS({type:"schedule/update",schedule_id:n.id,name:o,...s?{icon:s}:{},...Et(i)});return{source:l,week:Et(l)}}function Cn(e,t,n,i,a,{focus:r,onSaved:o,onClose:s}={}){let l=u("dialog","schedule-dialog",e);l.setAttribute("aria-label",a);let c=u("signature-schedule",null,l);function d(){l.parentNode&&(l.close(),l.remove(),s?.())}function f(g){c.preview=e.host.preview,c.editMode=e.host.editMode,c.hass=g}return c.closeSchedule=d,c.scheduleFocus=r,c.onWeekSaved=o,c.setConfig({type:"custom:signature-schedule",entity:t.schedule_entity,climate_entity:t.entity,profiles_entity:t.profiles_entity,name:i,pin:t.pin,...Object.fromEntries(Ja.map(g=>[g,t[g]]))}),f(n),l.addEventListener("close",d),l.addEventListener("click",g=>{if(g.stopPropagation(),g.target!==l)return;let m=l.getBoundingClientRect();(g.clientX<m.left||g.clientX>m.right||g.clientY<m.top||g.clientY>m.bottom)&&d()}),l.addEventListener("keydown",g=>g.stopPropagation()),l.showModal(),{close:d,update:f}}var En=new WeakMap,Za=new Set(["unavailable","unknown"]),al=new Set(["heating","preheating"]);function rl(e,t){let n=u("button","open-schedule",t);n.append(J("mdi:calendar-clock")),n.setAttribute("aria-haspopup","dialog");let i,a,r,o;function s(){i?.close()}return n.addEventListener("click",l=>{l.stopPropagation(),i||(i=Cn(e,a,r,o,n.title,{onClose:()=>{i=void 0}}))}),{close:s,update(l,c,d,f){r&&r.user?.id!==l.user?.id&&s(),r=l,a=c,o=d,n.title=(f?"Ouvrir le planning":"Open schedule")+" · "+o,n.setAttribute("aria-label",n.title),i?.update(r)}}}function ol(e,t,n){let i=e.host,a=t.entity,r=u("style");r.textContent=Ka;let o=u("ha-card","thermostat");e.replaceChildren(r,o);let s=u("div","heading-row",o),l=u("button","heading",s),c=u("span","icon-box",l),d=J("mdi:radiator");u("span","icon",c).append(d);let f=_n(s,c,i,t.mode_badge?.tap_action),g=t.schedule_entity?rl(e,s):null,m=t.variant==="dial",x=m?u("div","dial-controls",o):o,b=m?Va(x,le):null;o.toggleAttribute("data-dial",m);let h=u("span","name",l),v=m?x:u("div","controls",o),w=u("button","step decrease",v);w.append(J("mdi:minus"));let _=u("div","readings",b?.face??v),S=u("output","setpoint",_),k=u("span","reading",S),A=u("span","unit",S),E=u("span","current",_),p=u("button","step increase",v);p.append(J("mdi:plus"));let j=b??Ke(o),{scale:y,input:T}=j,z=t.climate_controls?Da(o,i,a):null,N,M,O,B,ge,te,I,q,re,ne,oe=t.mode_buttons??[],xe=oe.length?u("div","mode-footer",o):null,ue=xe&&u("div","mode-controls",xe);ue?.setAttribute("role","group");let se=oe.map((ye,ke)=>{let pe=u("button","mode-button",ue);pe.dataset.pinIndex=ke+1;let he=u("span",null,pe);return pe.addEventListener("click",()=>{pe.disabled||pe.hidden||pe.getAttribute("aria-pressed")==="true"||we(N,i,a,t.mode_buttons[ke].tap_action,pe)}),{button:pe,label:he}});function F(){let ye=ne??q??O,ke=ye==null?"—":te(ye);L(k,ke),L(A,ye==null?"":B),S.setAttribute("aria-label",ye==null?"—":`${ke} ${B}`);let pe=q!=null;w.disabled=!M||pe||M.down===M.value,p.disabled=!M||pe||M.up===M.value,y.hidden=!M||M.min===M.max,T.disabled=y.hidden||pe,!y.hidden&&j.paint(ye,`${ke} ${B}`,ne!=null)}function G(){clearTimeout(re),q=void 0}function K(ye,ke){if(ne=void 0,!M||q!=null||!Number.isFinite(ye)||ye===M.value||ye<M.min||ye>M.max){F();return}we(N,i,a,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:a},data:{temperature:ye}},ke)!==!1&&(q=ye,re=setTimeout(()=>{G(),F()},5e3)),F()}w.addEventListener("click",()=>K(M?.down,w)),p.addEventListener("click",()=>K(M?.up,p)),T.addEventListener("input",()=>{!M||q!=null||!Number.isFinite(T.valueAsNumber)||(ne=T.valueAsNumber,F())}),T.addEventListener("change",()=>K(T.valueAsNumber,T));function le(){ne=void 0,F()}T.addEventListener("blur",le),T.addEventListener("pointercancel",le);function de(ye,ke){N=ye,t=ke;let pe=N.states?.[a],he=pe?.attributes??{},Le=!!pe&&!Za.has(pe.state),P=(N.locale?.language||N.language||"en").startsWith("fr"),$=B;B=N.config?.unit_system?.temperature||"°C",ge=Te(N,2).format,te=b&&B==="°C"?Te(N,2,1).format:ge;let W=M;M=Ut(pe,B),!M||$!==B||W?.min!==M.min||W?.max!==M.max||W?.step!==M.step?(ne=void 0,G(),M&&j.setBounds(M.min,M.max,M.step)):W.value!==M.value&&G(),O=Le&&mn(pe)?ee(he.temperature):null;let X=String(t.name||he.friendly_name||a||"Thermostat");g?.update(N,t,X,P),L(h,X),l.disabled=!a,l.setAttribute("aria-label",X),be(l,N,i,a,{...t,tap_action:t.tap_action??{action:"more-info"}}),T.setAttribute("aria-label",(P?"Consigne":"Setpoint")+" · "+X),w.setAttribute("aria-label",P?"Diminuer la consigne":"Decrease setpoint"),p.setAttribute("aria-label",P?"Augmenter la consigne":"Increase setpoint");let Q=!Le||pe.state==="off"?"off":al.has(he.hvac_action)?"heating":he.hvac_action==="cooling"?"cooling":"idle";o.dataset.state=Q,typeof N.themes?.darkMode=="boolean"&&(o.style.colorScheme=N.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",me(t.color,"")),d.style.color=me(t.icon_color,""),d.icon=t.icon||he.icon||(Q==="heating"?"mdi:fire":Q==="cooling"?"mdi:snowflake":"mdi:radiator");let ie=Le?ee(he.current_temperature):null;if(E.hidden=ie==null,ie!=null){L(E,`${ge(ie)}°`);let D=P?"Température actuelle":"Current temperature";E.setAttribute("aria-label",`${D} · ${ge(ie)} ${B}`),E.title=E.getAttribute("aria-label")}if(z?.update(N,pe,Le,P),ue){let D=N.states?.[t.mode_entity||t.automation_entity||a],U=String(t.mode_state??D?.state??"").trim(),R=U!==""&&!Za.has(U);ue.setAttribute("aria-label",P?"Mode du thermostat":"Thermostat mode"),se.forEach(({button:Z,label:ae},fe)=>{let Ce=t.mode_buttons[fe],$e=String(Ce.name??"").trim(),ct=String(Ce.state??"").trim(),it=Ce.tap_action?.action??Ce.tap_action;L(ae,$e),Z.hidden=!$e||!ct||!it||it==="none",Z.disabled=!Le||!R,Z.setAttribute("aria-pressed",String(Le&&R&&ct===U))}),xe.hidden=se.every(({button:Z})=>Z.hidden)}f(N,t,P,!!xe&&!xe.hidden);let V=ze(t);I?.remove(),I=Ae(N,t,V),I&&c.append(I),je(o,N,t,V),F()}return{rawConfig:n,isDial:m,card:o,update:de,dispose(){g?.close(),G(),z?.dispose()}}}function Qa(e,t,n,i=t){let a=En.get(e);(!a||a.rawConfig!==i||a.isDial!==(t.variant==="dial")||a.card.parentNode!==e)&&(a?.dispose(),a=ol(e,t,i),En.set(e,a)),a.update(n,t)}function er(e){En.get(e)?.dispose(),En.delete(e)}function Si(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(a/2**(8*o))&255);let r=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let h=0;h<16;h++){let v=o+h*4;s[h]=i[v]<<24|i[v+1]<<16|i[v+2]<<8|i[v+3]}for(let h=16;h<64;h++){let v=s[h-15],w=s[h-2],_=r(v,7)^r(v,18)^v>>>3,S=r(w,17)^r(w,19)^w>>>10;s[h]=s[h-16]+_+s[h-7]+S>>>0}let[l,c,d,f,g,m,x,b]=n;for(let h=0;h<64;h++){let v=r(g,6)^r(g,11)^r(g,25),w=g&m^~g&x,_=b+v+w+t[h]+s[h]>>>0,S=r(l,2)^r(l,13)^r(l,22),k=l&c^l&d^c&d,A=S+k>>>0;b=x,x=m,m=g,g=f+_>>>0,f=d,d=c,c=l,l=_+A>>>0}[l,c,d,f,g,m,x,b].forEach((h,v)=>{n[v]=n[v]+h>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var tr=Symbol("signature-reaction-dispatched"),Ci=Symbol("signature-reaction-is-current"),nr=e=>/\{[\{%#]/.test(e);function ir(e,t,n,i,a){let r=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],f=[],g=new Map,m=new Set,x=C=>{let P=Number(C);return Number.isFinite(P)&&P>0?Math.min(P,86400)*1e3:0},b=()=>r.location.pathname+r.location.search+r.location.hash,h=C=>C===!0||C===1||["true","on","yes","1"].includes(String(C).trim().toLowerCase()),v=C=>typeof C=="string"?C.trim()||null:Number.isFinite(C)?C:null,w=(C,P)=>!P||Object.entries(P).every(([$,W])=>W&&typeof W=="object"&&!Array.isArray(W)?w(C?.[$],W):JSON.stringify(C?.[$])===JSON.stringify(W)),_={capture:!0,passive:!0},S=!1,k,A=o.now(),E=!1,p,j,y=!1,T=C=>{let P=C.host,$=P.hass??C.hass,W=P._config??C.config;return P.isConnected&&!P.editMode&&!P.preview&&$?.connection===e&&$?.user?.id===t&&!!$?.user?.is_admin===C.admin&&W?.reactions===C.options},z=()=>{if(j&&T(j))return j;j=void 0;for(let C of c)if(T(C)){j=C;break}return j},N=()=>!S&&!E&&e.connected!==!1&&!!z(),M=(C,P)=>{C.warning!==P&&(C.warning=P,i.console.warn("Signature Reactions [règle "+C.number+"]: "+P))},O=C=>{if(C)try{Promise.resolve(C()).catch(()=>{})}catch{}},B=C=>{l(C.delayTimer),C.delayTimer=void 0,C.generation++;for(let P of[...m])P.entry===C&&P.cancel()},ge=(C,P,$)=>{let W=g.get(C);W||(W={active:!0,callbacks:new Set([$])},g.set(C,W),Promise.resolve(e.subscribeMessage(X=>{if(W.active&&!S)for(let Q of W.callbacks)Q(X)},P)).then(X=>{W.active?W.unsubscribe=X:O(X)}).catch(()=>{if(!(!W.active||S))for(let X of d)X.subscription===C&&M(X,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),W.callbacks.add($)},te=C=>{C.defaultPrevented||C.detail?.[tr]?.()},I=(C,P,$)=>{let W=z();if(!N()||!W||!C?.action||C.action==="none"||C.action==="navigate"&&!ue(C.navigation_path))return;let X={action:"tap",config:{entity:W.config.entity,tap_action:C}},Q=b();X[Ci]=()=>N()&&T(W)&&b()===Q&&(!$||$()),P&&(X[tr]=P),W.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:X}))},q=C=>typeof C=="string"?nr(C):C&&typeof C=="object"&&Object.values(C).some(q),re=async(C,P,$,W)=>{if(!W)return P;let X=!1,Q=C.data,ie=async D=>Array.isArray(D)?Promise.all(D.map(ie)):D&&typeof D=="object"?Object.fromEntries(await Promise.all(Object.entries(D).map(async([U,R])=>[U,await ie(R)]))):typeof D!="string"||!nr(D)?D:new Promise(U=>{let R={active:!0,entry:C};m.add(R);let Z=ae=>{R.active&&(R.active=!1,l(R.timer),m.delete(R),O(R.unsubscribe),U(ae))};R.cancel=()=>{X=!0,Z(void 0)},R.timer=s(R.cancel,1e4),Promise.resolve(e.subscribeMessage(ae=>{ae?.error||!N()||$!==C.generation?R.cancel():Z(ae?.result)},{type:"render_template",template:D,variables:{event:{data:Q},user_id:t},report_errors:!0})).then(ae=>{R.active?R.unsubscribe=ae:O(ae)}).catch(R.cancel)}),V=await ie(P);return X?(N()&&$===C.generation&&M(C,"paramètre Jinja invalide ou indisponible ; action annulée."),null):V},ne=()=>{p&&(l(p.timer),p=null)},oe=()=>{for(let C of f)p&&(l(C.idleTimer),C.idleTimer=void 0),!C.idleTimer&&!C.idleFired&&!p&&!S&&(C.idleTimer=s(()=>{if(C.idleTimer=void 0,o.now()<A+C.idleAfter){oe();return}N()&&(C.idleFired=!0,y=!0,F(C,{}))},Math.max(0,A+C.idleAfter-o.now())))},xe=()=>{let C=p;if(!(!C||!N())){if(ne(),!C.expected||b()===C.expected){let P=C.entry.generation;I(C.action,void 0,()=>C.entry.generation===P)}A=o.now(),oe()}},ue=C=>{if(typeof C!="string"||!C||!/^(\/|\?|#)/.test(C)||C.startsWith("//"))return null;try{let P=new URL(C,r.location.href);return P.origin===r.location.origin?P.pathname+P.search+P.hash:null}catch{return null}},se=async C=>{if(!N())return;let{rule:P}=C,$=C.generation,W=await re(C,P.action,$,C.actionTemplate),X=C.returnAfter||P.return_on_false,Q=X&&(P.return_mode==="action"||!!P.return_action),ie=Q?await re(C,P.return_action,$,C.returnTemplate):null;if(!N()||$!==C.generation||!W||Q&&!ie)return;let V=W.action==="navigate"?ue(W.navigation_path):null;if(W.action==="navigate"&&!V){M(C,"destination interne invalide.");return}let D=X?p?.entry===C?p.origin:b():void 0,U=C.returnAfter,R=()=>$===C.generation;if(!X){I(W,void 0,R),A=o.now(),oe();return}let Z=!1;I(W,()=>{if(Z||!N()||$!==C.generation)return;if(Z=!0,!V&&!Q){M(C,"le retour précédent nécessite une action de navigation.");return}let ae=Q?ie:{action:"navigate",navigation_path:D,navigation_replace:!0};ne(),p={entry:C,origin:D,expected:V,action:ae,deadline:U?o.now()+U:0},U&&(p.timer=s(xe,U)),A=o.now(),oe()},R)},F=(C,P)=>{if(!N())return;B(C),C.data=P;let $=C.generation,W=C.delay;W?C.delayTimer=s(()=>{C.generation===$&&se(C)},W):se(C)},G=(C,P)=>{if(P?.error){B(C),C.seeded=!1,C.initial=!1,M(C,"template invalide ; aucune action exécutée.");return}let $=C.onChange?v(P?.result):h(P?.result),W=$!==null&&$!==!1,X=C.value,Q=C.seeded,ie=C.initial!==!1;C.initial=!1,(W||!C.onChange)&&(C.value=$),C.seeded=!0,N()&&(W&&(Q?$!==X:ie&&C.rule.fire_on_load===!0)&&F(C,{}),W||(B(C),C.rule.return_on_false&&p?.entry===C&&xe()))},K=()=>{N()&&p?.expected&&b()!==p.expected&&(ne(),A=o.now(),oe())},le=C=>{if(!(C.isTrusted===!1||!N())&&(A=o.now(),y)){y=!1;for(let P of f)P.idleFired=!1;oe()}},de=()=>{E=!0;for(let C of d)C.seeded=!1,C.initial=!1,B(C)},ye=()=>{E=!1;for(let C of d)C.seeded=!1;p?.deadline&&(l(p.timer),p.timer=s(xe,Math.max(0,p.deadline-o.now()))),A=o.now(),oe()},ke=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],pe={add(C){l(k),c.add(C),he&&C.host.addEventListener("hass-action",te),p?.deadline&&p.deadline<=o.now()&&(l(p.timer),p.timer=s(xe,0)),p||oe()},remove(C,P){c.delete(C),he&&C.host.removeEventListener("hass-action",te),j===C&&(j=void 0),c.size||(l(k),P?pe.dispose():k=s(()=>pe.dispose(),2e4))},dispose(){if(!S){S=!0,l(k),ne();for(let C of d)B(C),l(C.idleTimer);for(let C of g.values())C.active=!1,O(C.unsubscribe);for(let C of[...m])C.cancel();if(f.length)for(let C of ke)r.removeEventListener(C,le,_);he&&(r.removeEventListener("location-changed",K),r.removeEventListener("popstate",K),r.removeEventListener("hashchange",K)),e.removeEventListener?.("disconnected",de),e.removeEventListener?.("ready",ye);for(let C of c)C.host.removeEventListener("hass-action",te);c.clear(),j=void 0,a()}}};for(let C of n){let P=C.trigger==="idle"?x(C.seconds):0,$={rule:C,number:d.length+1,generation:0,seeded:!1,onChange:C.on_change===!0,delay:x(C.delay),returnAfter:x(C.return_after),idleAfter:P,actionTemplate:q(C.action),returnTemplate:q(C.return_action)};d.push($),C.trigger==="idle"&&f.push($)}let he=d.some(C=>C.returnAfter||C.rule.return_on_false),Le=!1;if(pe.start=C=>{if(!(S||Le)){if(C.hass.user?.id!==t){pe.dispose();return}Le=!0;for(let P of d)if(P.rule.trigger!=="idle"){if(P.rule.trigger==="template"){if(typeof P.rule.template!="string"||!P.rule.template.trim())continue;P.subscription="template:"+P.rule.template,ge(P.subscription,{type:"render_template",template:P.rule.template,variables:{user_id:t},report_errors:!0},$=>G(P,$));continue}C.hass.user?.is_admin&&(P.subscription="event:"+P.rule.event_type,ge(P.subscription,{type:"subscribe_events",event_type:P.rule.event_type},$=>{N()&&z()?.hass.user?.is_admin&&w($?.data,P.rule.event_data)&&F(P,$.data||{})}))}}},f.length)for(let C of ke)r.addEventListener(C,le,_);return he&&(r.addEventListener("location-changed",K),r.addEventListener("popstate",K),r.addEventListener("hashchange",K)),e.addEventListener?.("disconnected",de),e.addEventListener?.("ready",ye),pe}var ar=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),o=r?"Code requis":"PIN required",s=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",o),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(z=>'<button type="button" data-digit="'+z+'">'+z+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let f=d.querySelector("form"),g=d.querySelector("input"),m=d.querySelector(".signature-pin-error"),x=d.querySelector("[data-reveal]"),b=d.querySelector("[data-clear]"),h=[...d.querySelectorAll("[data-digit]")],v=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=o,g.setAttribute("aria-label",s),g.placeholder=s,d.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),b.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),x.setAttribute("aria-label",c),v.setAttribute("aria-label",l),g.inputMode="none",g.readOnly=!0;let w=!1,_=!1,S=!1,k=()=>/^[0-9]+$/.test(g.value),A=()=>{g.disabled=x.disabled=w||_,h.forEach(z=>{z.disabled=w||_}),b.disabled=w||_||!g.value,v.disabled=w||_||!k()},E=()=>{g.type="password",x.setAttribute("aria-pressed","false"),x.setAttribute("aria-label",c)},p=()=>{S||(S=!0,g.value="",E(),d.open&&d.close(),d.remove(),a())},j=z=>{!w&&!_&&!S&&(g.value+=z,A(),g.focus())};h.forEach(z=>z.addEventListener("click",()=>j(z.dataset.digit))),b.addEventListener("click",()=>{g.value="",A(),g.focus()}),g.addEventListener("input",A),x.addEventListener("click",()=>{let z=g.type==="password";g.type=z?"text":"password",x.setAttribute("aria-pressed",String(z)),x.setAttribute("aria-label",z?r?"Masquer le code":"Hide PIN":c),g.focus()}),d.addEventListener("keydown",z=>{if(z.key==="Escape"){z.preventDefault(),z.stopPropagation(),p();return}w||_||z.ctrlKey||z.metaKey||z.altKey||(/^[0-9]$/.test(z.key)?(z.preventDefault(),j(z.key)):["Backspace","Delete"].includes(z.key)?(z.preventDefault(),g.value=z.key==="Delete"?"":g.value.slice(0,-1),A()):z.key==="Enter"&&z.target===g&&(z.preventDefault(),v.disabled||f.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",p);let y=z=>{let{left:N,right:M,top:O,bottom:B}=d.getBoundingClientRect();return z.target===d&&(z.clientX<N||z.clientX>M||z.clientY<O||z.clientY>B)},T=!1;d.addEventListener("pointerdown",z=>{T=y(z)}),d.addEventListener("pointercancel",()=>{T=!1}),d.addEventListener("click",z=>{let N=T&&y(z);T=!1,N&&(z.preventDefault(),z.stopPropagation(),p())}),d.addEventListener("cancel",z=>{z.preventDefault(),p()}),d.addEventListener("close",p),f.addEventListener("submit",async z=>{if(z.preventDefault(),S||w||_||!k()||!f.reportValidity())return;if(!n()){g.value="",m.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,_=!0,A();return}w=!0,m.hidden=!0;let N=g.value;g.value="",E(),A();try{let M=await i(N);if(S)return;M?(m.textContent=M,m.hidden=!1):p()}catch{if(S)return;m.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{w=!1,S||(A(),g.focus())}}),A(),e.append(d);try{d.showModal(),g.focus()}catch{p()}return{dialog:d,dismiss:p}},Ei=`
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
`;var Pt=new WeakMap,rr=["hass-action","hass-more-info"];function or(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function Mi(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var sl=[...new Set([...Ei.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function ll(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of sl)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=Ei,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function sr(e,t,n,i){let{host:a,options:r,user:o}=e,{index:s,available:l}=Mi(a,t);if(!l)return;if(!or(r,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:d}=ll(a),f=e.hass.language||e.hass.locale?.language||"en",g=f.startsWith("fr"),m=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?Si(String(r.code)):null),x={};return e.pending=x,new Promise((b,h)=>{let v=()=>{let S=Mi(a,t);return Pt.get(a)===e&&e.pending===x&&S.available&&S.index===s&&(!i||i())&&(!a.hass||a.hass.user?.id===o&&a.hass.connection===e.connection)};x.current=v;let _=ar({root:c,lang:f,available:v,onDismiss:()=>{e.pending===x&&(e.pending=void 0),d.remove(),b()},onSubmit:S=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return g?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(Si(S)!==m.toLowerCase())return g?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!v())return g?"Commande expirée.":"Action expired.";try{b(n())}catch(k){h(k)}}});x.dismiss=_.dismiss})}function Li(e,t,n){let i=Pt.get(e);return i?sr(i,t??e,n):n()}function Ni(e){let t=Pt.get(e);if(t){Pt.delete(e),t.pending?.dismiss();for(let n of rr)e.removeEventListener(n,t.intercept,!0)}}function lr(e,t,n){let i=t.pin,a=Pt.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(Ni(e),!i||i.enabled===!1)return;let r=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(r.delete(s))return;let l=s.composedPath()[0],{index:c}=Mi(e,l);if(!or(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let d=structuredClone(s.detail);if(d&&typeof d=="object")for(let f of Object.getOwnPropertySymbols(s.detail))d[f]=s.detail[f];sr(o,l,()=>{let f=new CustomEvent(s.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});r.add(f),l.dispatchEvent(f)},d?.[Ci])},Pt.set(e,o);for(let s of rr)e.addEventListener(s,o.intercept,!0)}function tt(e,t,n,i,a){let r=u("button",t,e);return a?(r.setAttribute("aria-label",n),r.title=n,r.append(J("mdi:"+a))):L(r,n),r.onclick=i,r}function Pi(e,t,n,i,a=!1){let r=u("div","time-field",e);L(u("span","caption",r),t);let o=u("div","digits",r);function s(f,g,m){o.childElementCount&&L(u("span",null,o),":");let x=u("select",null,o);x.setAttribute("aria-label",t+" · "+f);for(let b=0;b<g;b++)x.add(new Option(String(b).padStart(2,"0"),b));return x.value=m,x}let l=s(i("heures","hours"),a?25:24,Math.floor(n/3600)),c=s(i("minutes","minutes"),60,Math.floor(n%3600/60)),d=n%60?s(i("secondes","seconds"),60,n%60):null;return r.append(J("mdi:clock-outline")),r.onclick=f=>{if(!f.target.closest("select")){l.focus();try{l.showPicker?.()}catch{}}},()=>{for(let f of d?[c,d]:[c])f.disabled=l.value==="24",f.disabled&&(f.value=0);return Number(l.value)*3600+Number(c.value)*60+Number(d?.value||0)}}function Mn(e,t,n=!1){let i=u("label","check",e),a=u("input",null,i);return a.type="checkbox",a.checked=n,L(u("span",null,i),t),a}function cr(e,t){if(e===Ye)return t("Journée entière","All day");if(e%60)return Ne(e);let n=e%3600/60;return e<3600?n+" min":Math.floor(e/3600)+" h"+(n?" "+String(n).padStart(2,"0"):"")}var ji={home:"home-outline",idle:"leaf",night:"weather-night",away:"door-open",humidite:"water-outline",fixed:"thermometer",vacances:"beach",avance_h:"clock-start"};function dr(e,t,n,i,a,r,o=!1){let s=o?" · "+t:"",l=u("div","adjust",e),c=tt(l,"decrease",a("Diminuer","Decrease")+s,()=>g(-1),"minus"),d=u("input",null,l);d.type="number",d.inputMode="decimal",d.step=o?i.step:"any",d.min=i.min,d.max=i.max,d.setAttribute("aria-label",t+" ("+i.unit+")"),d.value=n??"",L(u("span",null,l),i.unit);let f=tt(l,"increase",a("Augmenter","Increase")+s,()=>g(1),"plus");function g(m){let x=Number.isFinite(d.valueAsNumber)?d.valueAsNumber+m*i.step:i.min;d.value=Math.max(i.min,Math.min(i.max,Number(x.toFixed(3)))),r()}return()=>{let m=d.valueAsNumber;return c.disabled=m<=i.min,f.disabled=m>=i.max,d.validity.valid?m:NaN}}function Ti(e,t,n){for(let i of e.querySelectorAll(".profile-temp")){let a=t(i.parentElement.dataset.tone);L(i,Number.isFinite(a)?n(a):""),i.hidden=!Number.isFinite(a)}}function cl(e,{row:t,t:n,reading:i,temp:a,bounds:r},o){let s=t.block?.data?.target,l=typeof s=="string"&&Object.hasOwn(Ie,s),c=t.block?Nt(s)?l?s:typeof s=="number"?"fixed":"custom":null:"home",d=c,f=n("Profil","Profile");L(u("strong","profile-heading",e),f);let g=u("div","profile-grid",e);g.setAttribute("role","group"),g.setAttribute("aria-label",f);let m=[];function x(A,E){let p=tt(g,"choice","",()=>{d=A,o()});p.dataset.tone=A,ji[A]&&p.append(J("mdi:"+ji[A])),L(u("span","choice-name",p),E);let j=J("mdi:check");return j.className="tick",p.append(j),m.push(p),p}for(let[A,E]of Object.entries(Ie)){let p=x(A,n(...E));u("strong","profile-temp",p)}Ti(g,i,a);let b=x("fixed",n("Fixe","Fixed")),h=u("strong",null,b);c==="custom"&&x("custom",String(s));let v=u("div","fixed-value",e),w=n("Température fixe","Fixed temperature");L(u("span","caption",v),w);let _=[i(c),r.current,i("home")].find(A=>Number.isFinite(A)&&A>=r.min&&A<=r.max),S=dr(v,w,typeof s=="number"?s:_,r,n,o);return{originalName:l?n(...Ie[s]):c==="fixed"?a(s):s,read(){for(let E of m)E.setAttribute("aria-pressed",String(E.dataset.tone===d));v.hidden=d!=="fixed";let A=S();if(L(h,Number.isFinite(A)?a(A):"—"),d==="fixed"){if(!Number.isFinite(A))throw Error();return A}return d==="custom"?s:d}}}function dl(e,t,n){let{row:i,blocks:a,dayNames:r,day:o,t:s}=t,l=u("div","slot-heading",e);L(u("strong",null,l),r[o]);let c=u("span","caption",l),d=u("div","slot-actions",l),f=u("div","slot-editor",e),g=u("div","times",f),m=Pi(g,s("Début","Start"),i.start,s),x=Pi(g,s("Fin","End"),i.end,s,!0),b=cl(f,t,n),h=a[i.index-1],v=a[i.index+1],w=h&&Me(h.to)===i.start,_=v&&Me(v.from)===i.end,S=w||_?Mn(f,s("Ajuster les créneaux voisins","Adjust adjacent slots"),!0):null,k=Mn(f,""),A=!1;k.oninput=()=>{A=!0};let E=u("div","confirm",e),p="edit",j;function y(T){if(p=T,f.hidden=d.hidden=p!=="edit",E.replaceChildren(),p==="split"){let z=Math.floor((i.start+i.end)/120)*60;j=Pi(E,s("Heure de séparation","Split time"),z,s),L(u("div","pending-action",E),s("Les deux créneaux garderont le même profil.","Both slots will keep the same profile."))}p==="delete"&&L(u("strong",null,E),s("Supprimer ce créneau ?","Delete this slot?")),n()}if(i.block){if(Nt(i.block.data?.target)&&i.end-i.start>=120){let T=tt(d,"split",s("Diviser le créneau","Split slot"),()=>y("split"),"content-cut");L(u("span",null,T),s("Diviser","Split"))}tt(d,"delete",s("Supprimer le créneau","Delete slot"),()=>y("delete"),"trash-can-outline")}return{back:()=>p==="edit"?t.cancel():y("edit"),read(T){if(L(T,p==="delete"?s("Supprimer","Delete"):p==="split"?s("Diviser","Split"):s("Enregistrer","Save")),T.classList.toggle("danger",p==="delete"),p!=="edit"&&L(c,Ne(i.start)+" – "+Ne(i.end)),p==="delete")return a.filter((re,ne)=>ne!==i.index);if(p==="split"){let re=j();if(!(i.start<re&&re<i.end))throw Error();let ne=a.slice();return ne.splice(i.index,1,{...i.block,to:Ne(re)},{...i.block,from:Ne(re)}),ne}let z=m(),N=x();L(c,i.block?N>z?cr(N-z,s):"—":s("Nouveau créneau","New slot"));let M=b.read(),O=z>i.start,B=N<i.end,te=i.block&&z>=i.start&&N<=i.end&&z<N&&(O||B)&&Nt(i.block.data?.target)&&M!==i.block.data.target,I=w&&z!==i.start||_&&N!==i.end;if(k.parentElement.hidden=!te,te){A||(k.checked=!I||O&&B);let re=O&&B?s("avant et après","before and after"):O?s("avant","before"):s("après","after");L(k.nextElementSibling,s("Garder ","Keep ")+b.originalName+" "+re)}let q=te&&k.checked;return S&&(S.parentElement.hidden=q||!I),M===null?null:Ga(a,i.index,z,N,M,{link:!!S?.checked,keep:q})}}}function ur(e,t){let{week:n,day:i,row:a,dayNames:r,t:o,zone:s,preview:l,cancel:c,submit:d}=t,f=u("div","editing",e),g=u("fieldset",null,f),m=n[Fe[i]],x,b=c;if(a){g.setAttribute("aria-label",r[i]);let k=dl(g,{...t,blocks:m},S);x=()=>({[Fe[i]]:k.read(_)}),b=k.back}else{L(u("legend",null,g),r[i]+" · "+o("Copier la journée","Copy day")),L(u("div","pending-action",g),o("Remplacer les jours sélectionnés","Replace the selected days"));let k=u("div","targets",g),A=Fe.map((E,p)=>p!==i&&Mn(k,r[p]));x=()=>Object.fromEntries(Fe.filter((E,p)=>A[p]?.checked).map(E=>[E,m]))}let h=t.actions??g,v=u("div","validation",h);v.setAttribute("role","status");let w=u("div","edit-footer",h);tt(w,"cancel",o("Annuler","Cancel"),b);let _=tt(w,"save",o("Enregistrer","Save"),()=>{let k=S();!k||_.disabled||d(k,_,g,v)});function S(){try{let k=x();if(Object.entries(k).some(([z,N])=>!N||N.some(M=>!Nt(M.data?.target)&&!n[z].includes(M)))){l(n),_.disabled=!0,L(v,a?k[Fe[i]]?o("Attribue un profil au créneau voisin avant de l’ajuster.","Assign a profile to the adjacent slot before adjusting it."):o("Choisis un profil ou une température fixe.","Choose a profile or a fixed temperature."):o("Attribue un profil à chaque créneau avant de copier la journée.","Assign a profile to each slot before copying the day."));return}let A={...n,...k},E=Lt(s),p=z=>et(z[Fe[E.day]]).find(N=>N.start<=E.time&&N.end>E.time).block,j=p(n),y=p(A),T=!!j!=!!y||j?.data?.target!==y?.data?.target;return L(v,T?o("Le créneau actif change. Le chauffage peut repasser en Auto.","The current slot changes. Heating may switch back to Auto."):""),l(A),_.disabled=!Object.keys(k).length||JSON.stringify(A)===JSON.stringify(n),A}catch{l(n),_.disabled=!0,L(v,o("Vérifie les horaires, les chevauchements et la température.","Check the times, overlapping slots and temperature."))}}return g.oninput=g.onchange=S,S(),f}function pr(e,{data:t,attributes:n,reading:i,t:a,actions:r,cancel:o,submit:s}){let l=u("div","editing",e),c=u("fieldset","profile-editor",l);L(u("legend",null,c),a("Températures des profils","Profile temperatures")),L(u("span","caption",c),a("Pour tous les créneaux de cette pièce.","For every slot in this room."));let d={min:10,max:25,step:.5,unit:"°C"};function f(j,y,T,z,N=d){let M=u("div","profile-row",j);return M.dataset.tone=y,M.append(J("mdi:"+ji[y])),L(u("strong",null,M),T),dr(M,T,z,N,a,p,!0)}let g=Object.entries(Ie).map(([j,y])=>[j,f(c,j,a(...y),i(j))]),m=i("vacances"),x=Number.isFinite(m),b=u("div","vacation",c),h=Mn(b,a("Vacances","Vacation"),x),v=u("div","vacation-settings"),w=f(v,"vacances",a("Température","Temperature"),m??Math.min(17,i("away")??17)),_=f(v,"avance_h",a("Anticipation","Lead time"),Number.isFinite(t.avance_h)?t.avance_h:x?0:2,{min:0,max:24,step:.5,unit:"h"}),S=u("span","caption",v);h.onchange=()=>{h.checked?(b.append(v),v.scrollIntoView({block:"nearest"})):v.remove()},x&&b.append(v);let k=u("div","validation",r??c);k.setAttribute("role","status");let A=u("div","edit-footer",r??c);tt(A,"cancel",a("Annuler","Cancel"),o);let E=tt(A,"save",a("Enregistrer","Save"),()=>{let j=p();E.disabled||s(j,E,c,k)});function p(){let j=g.map(([M,O])=>[M,O()]),y={...t,...Object.fromEntries(j)};if(h.checked){y.vacances=w(),y.avance_h=_();let M=y.avance_h===24?"24 h":cr(y.avance_h*3600,a);L(S,y.avance_h>0?a("Reprise du planning "+M+" avant le retour.","Schedule resumes "+M+" before your return."):a("Aucune anticipation.","No early restart."))}else x&&(delete y.vacances,delete y.avance_h);let T=JSON.stringify(y),z=[...T].length,N=j.some(([,M])=>!Number.isFinite(M))||h.checked&&!Number.isFinite(y.vacances)?a("Saisis des températures de 10 à 25 °C par pas de 0,5 °C.","Enter temperatures from 10 to 25 °C in 0.5 °C steps."):h.checked&&!Number.isFinite(y.avance_h)?a("Choisis de 0 à 24 h par pas de 30 min.","Choose 0 to 24 h in 30-minute steps."):z>(n?.max??255)||z<(n?.min??0)?a("Vérifie la longueur autorisée par l’assistant Texte.","Check the text helper length limits."):"";return L(k,N),E.disabled=!!N||T===JSON.stringify(t),T}return c.oninput=c.onchange=p,p(),l}var Nn=new WeakMap,qi=[["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"],["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]],mr=e=>e/Ye*100+"%",Xt=e=>{let t=e?.data?.target;return e?typeof t=="number"?"fixed":Object.hasOwn(Ie,t)?t:"custom":"gap"},Gt=e=>!!e&&!["unknown","unavailable"].includes(e.state),fr=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function Ln(e,t,n,i,a){let r=u("button","icon-button "+t,e);return r.append(J("mdi:"+n)),r.setAttribute("aria-label",i),r.title=i,r.onclick=a,r}function ul(e,t,n,i){let a=e.host,r=t.entity,o=fr(i),s=(V,D)=>o?D:V,l=qi[o],c=i.config?.time_zone,d=i.config?.unit_system?.temperature||"°C",f=Te(i,2).format,g=V=>f(V)+" "+d,m,x,b=V=>zn(x,t,V),h=V=>{if(!V)return s("Hors plage","Outside schedule");let D=V.data?.target;if(typeof D=="number")return g(D);if(!Object.hasOwn(Ie,D))return String(D??s("Actif","Active"));let U=b(D);return Ie[D][o]+(Number.isFinite(U)?" · "+g(U):"")},v,w,_,S,k,A,E,p,j,y,T,z=a.scheduleFocus,N=u("style");L(N,Ha);let M=u("ha-card","schedule");M.classList.toggle("modal",!!a.closeSchedule),e.replaceChildren(N,M);let O=u("div","header",M),B=J("mdi:calendar-clock");u("span","icon",O).append(B);let ge=u("div","title",O),te=u("div","name",ge),I=u("div","caption",ge),q=u("div","setpoint",O),re=Ln(O,"refresh","refresh",s("Actualiser","Refresh"),P);a.closeSchedule&&Ln(O,"close","close",s("Fermer","Close"),a.closeSchedule);let ne=a.closeSchedule?u("div","modal-body",M):M,oe=u("div","summary",ne),xe=u("div","current",oe),ue=u("div","next",oe),se=u("div","notice",ne);se.setAttribute("role","status");let F=u("div","week",ne),G=u("div","axis",F);for(let V of[0,6,12,18,24])L(u("span",null,G),V+" h");let K=Fe.map((V,D)=>{let U=u("button","day",F);U.setAttribute("aria-label",l[D]),U.onclick=()=>{_=D,C()},L(u("span","weekday",U),l[D].slice(0,3));let R=u("span","track",U);return{button:U,track:R}}),le=u("div","detail",ne),de=a.closeSchedule?u("fieldset","modal-actions",M):null;function ye(V){v=V,w=V&&Fe.map(D=>et(V.week[D]))}function ke(V){V.forEach((D,U)=>{let{button:R,track:Z}=K[U];R.setAttribute("aria-pressed",String(U===_)),R.disabled=!!S,R.toggleAttribute("data-today",U===y.day),Z.replaceChildren();for(let{start:ae,end:fe,block:Ce}of D){let $e=u("span","segment",Z);$e.style.width=mr(fe-ae),$e.dataset.tone=Xt(Ce),$e.title=Ne(ae)+" – "+Ne(fe)+" · "+h(Ce)}U===y.day&&(u("span","marker",Z).style.left=mr(y.time))})}function pe(V){let{active:D,next:U,day:R,offset:Z}=Jt(V,y);if(xe.replaceChildren(),ue.replaceChildren(),L(u("span","caption",xe),s("Prévu maintenant","Scheduled now")),L(u("strong",null,xe),h(D.block)),U){let ae=Ne(U.start),fe=Z?(Z===1?s("Demain","Tomorrow"):l[R])+" · "+ae:s("À ","At ")+ae;L(u("span","caption",ue),fe),L(u("strong",null,ue),h(U.block))}else L(u("span","caption",ue),s("Prochain changement","Next change")),L(u("strong",null,ue),s("Aucun","None"))}function he(){return v?.source&&An(i,r)&&!a.preview&&!a.editMode}function Le(V){de?.childElementCount&&(de.replaceChildren(),ne.scrollTop=0),le.replaceChildren();let D=u("div","bar",le);if(L(u("strong",null,D),l[_]),he()){let U=u("div","day-tools",D);if(t.profiles_entity&&d==="°C"){let R=s("Profils","Profiles"),Z=Ln(U,"profiles","tune-variant",R,()=>W());L(u("span",null,Z),R),Z.disabled=!x}V.some(R=>R.block)&&Ln(U,"copy","content-copy",s("Copier la journée","Copy day"),()=>X())}else L(u("span","caption",D),s("Lecture seule","Read only"));for(let U of V){let{start:R,end:Z,block:ae}=U,fe=u(he()?"button":"div","slot",le);fe.dataset.tone=Xt(ae),y.day===_&&R<=y.time&&Z>y.time&&fe.setAttribute("aria-current","time"),u("span","dot",fe),L(u("span","hours",fe),Ne(R)+" – "+Ne(Z)),L(u("span","profile",fe),h(ae)),he()&&(fe.append(J(ae?"mdi:pencil-outline":"mdi:plus")),fe.onclick=()=>X(U))}}function C(){let V=!S&&_===y?.day;y=Lt(c);let D=i.states?.[r],U=i.states?.[t.climate_entity];if(B.icon=t.icon||"mdi:calendar-clock",typeof i.themes?.darkMode=="boolean"&&(M.style.colorScheme=i.themes.darkMode?"dark":"light"),L(te,t.name||D?.attributes?.friendly_name||r||s("Planning","Schedule")),L(I,s("Planning hebdomadaire","Weekly schedule")),q.hidden=!t.climate_entity,!q.hidden){let fe=U?.attributes?.temperature,Ce=Gt(U)?U.state==="off"?s("Arrêt","Off"):Number.isFinite(fe)?g(fe):"—":"—";q.replaceChildren(),L(u("span","caption",q),s("Consigne","Setpoint")),L(u("strong",null,q),Ce)}let R=i.states?.[t.profiles_entity];m!==R&&(m=R,x=d==="°C"?Mt(R?.state):null,S==="slot"&&Ti(le,b,g));let Z=Gt(D)&&!!v;if(F.toggleAttribute("data-editing",S==="slot"),F.hidden=!Z||S==="profiles",le.hidden=oe.hidden=!Z,de&&(de.hidden=!Z),re.disabled=E||!!S,L(se,r?Gt(D)?j?s("Lecture impossible. Réessaie avec Actualiser.","Cannot read the schedule. Try refreshing."):v?t.profiles_entity&&!x?s("Profils indisponibles. Valeurs de secours affichées.","Profiles unavailable. Showing fallback values."):"":s("Chargement…","Loading…"):s("Planning indisponible","Schedule unavailable"):s("Choisis une entité de planning.","Select a schedule entity.")),!Z)return;if((_==null||V)&&(_=y.day),z&&!E){let fe=z;if(z=void 0,Fe[fe.day]&&(_=fe.day),fe.profiles&&he()&&t.profiles_entity&&x){W();return}}let ae=[v,t,_,y.day,Math.floor(y.time/60),!!he(),D,R];T&&ae.every((fe,Ce)=>fe===T[Ce])||(T=ae,pe(w),!S&&(ke(w),Le(w[_])))}async function P(){if(!(A||S||E||!Gt(i.states?.[r]))){E=!0,j=!1,C();try{ye(await Sn(i,r))}catch{ye(void 0),j=!0}finally{E=!1,A||C()}}}function $(){S=!1,T=void 0,C()}function W(){if(!he()||k||E||!x)return;let V=t.profiles_entity,{state:D,attributes:U}=m;S="profiles",le.replaceChildren(),C();let R=pr(le,{data:x,attributes:U,reading:b,t:s,actions:de,cancel:$,submit:(Z,ae,fe,Ce)=>Li(a,ae,async()=>{if(!(k||A||!he()||!ae.isConnected)){if(t.profiles_entity!==V||i.states?.[V]?.state!==D){L(Ce,s("Profils modifiés ailleurs. Annule puis rouvre les profils.","Profiles changed elsewhere. Cancel and reopen profiles."));return}k=fe.disabled=!0,de&&(de.disabled=!0);try{await i.callService("input_text","set_value",{entity_id:V,value:Z}),A||$()}catch{A||L(Ce,s("Enregistrement impossible. Vérifie l’assistant Texte et tes droits.","Cannot save. Check the text helper and permissions."))}finally{k=fe.disabled=!1,de&&(de.disabled=!1)}}})});de?ne.scrollTop=0:R.scrollIntoView({block:"nearest"})}function X(V){if(!he()||k||E)return;S=V?"slot":"copy",T=void 0,F.toggleAttribute("data-editing",!!V),re.disabled=!0,le.replaceChildren();let D=i.states?.[t.climate_entity]?.attributes,U={unit:d,min:D?.min_temp??(d==="°F"?45:10),max:D?.max_temp??(d==="°F"?95:35),step:D?.target_temp_step>0?Number(D.target_temp_step):d==="°F"?1:.5,current:D?.temperature},R=ur(le,{week:v.week,day:_,row:V,dayNames:l,t:s,reading:b,temp:g,bounds:U,zone:c,actions:de,preview:Z=>ke(Fe.map(ae=>et(Z[ae]))),cancel:$,submit:(Z,ae,fe,Ce)=>Li(a,ae,async()=>{if(k||A||!he()||!ae.isConnected)return;let $e=it=>{k=fe.disabled=it,de&&(de.disabled=it)};$e(!0);let ct=()=>!A&&he()&&Gt(i.states?.[r])&&ae.isConnected;try{let it=await Ya(i,r,v.source,Z,ct);if(!ct())return;if(it.conflict){L(Ce,s("Planning modifié ailleurs. Annule puis actualise avant de réessayer.","Schedule changed elsewhere. Cancel and refresh before retrying."));return}ye(it),a.onWeekSaved?.(w),S=!1,C()}catch{A||L(Ce,s("Enregistrement impossible. Vérifie le planning et tes droits.","Could not save. Check the schedule and your permissions."))}finally{$e(!1)}})});de?ne.scrollTop=Math.max(0,ne.scrollHeight-Math.max(ne.clientHeight,le.offsetHeight)):R.scrollIntoView({block:"nearest"})}function Q(){A||(document.hidden||C(),p=setTimeout(Q,6e4-Date.now()%6e4+25))}function ie(){document.hidden||(C(),P())}return document.addEventListener("visibilitychange",ie),Q(),P(),{rawConfig:n,lang:o,zone:c,unit:d,user:i.user,update(V,D){let U=i.states?.[r];i=V,t=D,S&&!he()&&(S=!1,T=void 0),C(),U!==i.states?.[r]&&P()},dispose(){A=!0,clearTimeout(p),document.removeEventListener("visibilitychange",ie)}}}function gr(e,t,n,i=t){let a=Nn.get(e),r=fr(n);!a||a.rawConfig!==i||a.lang!==r||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin?(a?.dispose(),Nn.set(e,ul(e,t,i,n))):a.update(n,t)}function hr(e){Nn.get(e)?.dispose(),Nn.delete(e)}var st=e=>!!e&&!["unknown","unavailable"].includes(e.state);function Fi(e,t){let n=t[e.entity];if(!st(n))return{};let i=t[e.automation_entity];if(i?.state==="off")return{source:"manual"};if(e.automation_entity&&i?.state!=="on")return{};let a=Mt(t[e.order_entity]?.state);if(!a||typeof a.order!="string")return{};if(a.manual===!0)return{source:"manual"};if(a.resume===!0||a.pending===!0)return{source:"pending"};let r=n.attributes?.temperature,o=n.state==="off"?"off":Number.isFinite(r)?n.state+";"+r:"";if(!o||!a.order)return{};if(a.order!==o)return{source:"manual"};let{source:s,profile:l,entity:c}=a,d=s==="override"&&typeof c=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(c)?t[c]?.attributes?.friendly_name:void 0;return{source:s,profile:l,name:d}}var Pn=[...Object.keys(Ie),"vacances","avance_h"];function br(e){let t=e?.avance_h,n=e?.vacances;if(!(!Number.isFinite(n)||n<10||n>25||!Number.isInteger(2*n)))return Number.isFinite(t)&&t>=0&&t<=24&&Number.isInteger(2*t)?t:0}async function xr(e,t){let n;if(!t.length)return new Map;try{n=(await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0})).response}catch{n={},await Promise.all(t.map(async a=>{try{n[a]=(await Sn(e,a)).week}catch{}}))}let i=new Map;for(let a of t)if(n?.[a])try{let r=Et(n[a]);i.set(a,Fe.map(o=>et(r[o])))}catch{}return i}var yr=`${Ai}
${kn}
.heating { padding:16px; --warm:var(--signature-heating-color,light-dark(#b84a16,#ffad7a)); --blue:var(--primary-color,#2681bc) }
.header { gap:10px; padding:0 0 15px; flex-wrap:wrap }
.header .icon { color:var(--warm); background:color-mix(in srgb,var(--warm) 11%,var(--surface)); width:42px; height:42px }
.title { min-width:138px; margin:0 }
.title .name { letter-spacing:-.15px }
.tab ha-icon { flex:none }
.title .caption { margin-top:3px }
.icon-button { width:40px; height:40px; --mdc-icon-size:20px }
.tabs,.tab,.days,.tools,.identity,.disc,.legend,.legend > span,.controls,.step,.editor { display:flex; align-items:center }
.tabs { padding:4px; background:var(--control); border-radius:var(--radius); gap:3px }
.tab,.days button { border-radius:calc(var(--radius) - 3px); flex:1 0 auto; white-space:nowrap; justify-content:center; padding:0 12px; min-height:38px; gap:6px; color:var(--quiet); font-weight:var(--emphasis); --mdc-icon-size:17px }
.tab[aria-pressed=true] { color:var(--ink); background:var(--surface); box-shadow:0 1px 5px #0001 }
.body { border-top:1px solid var(--line) }
.empty { padding:14px 0 0; color:var(--quiet) }
.row { display:grid; width:100%; align-items:center; gap:10px; min-height:62px; padding:6px 8px; text-align:start; border-bottom:1px solid var(--line) }
.row:last-child { border-bottom:0 }
.row > ha-icon { color:var(--quiet); --mdc-icon-size:16px; justify-self:end }
.current { grid-template-columns:minmax(155px,1.05fr) 70px 84px minmax(110px,.78fr) minmax(142px,1.65fr) 16px }
.headings { min-height:42px; font-size:var(--small); color:var(--quiet); font-weight:var(--emphasis) }
.number { text-align:center; font-variant-numeric:tabular-nums }
.identity { min-width:0; gap:9px; font-weight:var(--emphasis); font-size:var(--name-size) }
.disc { width:32px; height:32px; flex:none; background:var(--control); color:var(--quiet); border-radius:11px; justify-content:center; --mdc-icon-size:18px }
.measured { font-size:15px }
.target { display:flex; align-items:center; gap:2px; justify-content:center; font-size:16px; font-weight:var(--emphasis); position:relative }
.flame { display:flex; color:var(--warm); --mdc-icon-size:16px }
.reason { display:grid; gap:3px; justify-items:start }
.reason .caption { font-size:var(--signature-legend-font-size,11px); padding-inline-start:5px }
.badge { padding:5px 8px; border-radius:10px; font-size:var(--small); font-weight:var(--emphasis); color:color-mix(in srgb,var(--tone,var(--quiet)) 50%,var(--ink)); background:color-mix(in srgb,var(--tone,var(--quiet)) 17%,var(--surface)) }
.badge[data-source=manual] { --tone:var(--pink-color,#c874a9) }
.badge[data-source=override],.badge[data-tone=home] { color:var(--warm) }
.axis { display:flex; justify-content:space-between; direction:ltr; font-size:var(--signature-legend-font-size,11px) }
.track { height:16px; align-items:stretch }
.segment { min-width:0; flex:none; overflow:hidden; display:grid; place-items:center; font-size:12px; color:var(--signature-schedule-label-color,#192430); font-weight:var(--emphasis); white-space:nowrap }
.legend { justify-content:flex-end; padding:14px 6px 0; gap:7px 15px; flex-wrap:wrap; color:var(--quiet); font-size:var(--small) }
.legend > span { gap:6px }
.today > span:first-child { margin-inline-end:auto }
.dot { height:11px; width:11px; border-radius:4px }
.tools { flex-wrap:wrap; padding:12px 0 2px; justify-content:space-between; gap:8px }
select,.step,.resume,.apply { min-height:40px; border-radius:11px; padding:0 10px; background:var(--control) }
select { max-width:100%; cursor:pointer }
option { color:var(--ink); background:var(--surface) }
.days { gap:2px }
.days button { padding:0 10px }
.days [aria-pressed=true],.apply { color:var(--ink); background:color-mix(in srgb,var(--blue) 17%,var(--surface)); font-weight:var(--emphasis) }
.program { grid-template-columns:minmax(150px,22%) 1fr 16px }
.program .track { height:28px }
.program .marker { bottom:auto; height:7px }
.program .marker::after { content:""; position:absolute; top:27px; width:2px; height:7px; background:var(--ink); box-shadow:0 0 0 1px var(--surface); border-radius:2px }
.matrix { grid-template-columns:minmax(166px,2.4fr) repeat(7,minmax(0,1fr)) 16px; gap:4px }
.matrix:not(.headings) .number { font-size:var(--name-size); font-weight:var(--signature-font-weight-medium,500) }
.profile-picker { display:none }
.editor { gap:12px; flex-wrap:wrap; padding:12px; background:var(--control); border-bottom:1px solid var(--line) }
.info { display:grid; gap:5px; flex:1; min-width:min(100%,225px) }
.controls { flex-wrap:wrap; gap:7px; max-width:100% }
.step,.resume { background:var(--surface); justify-content:center; --mdc-icon-size:18px }
.step { width:40px }
.controls button:disabled { opacity:.42 }
output { text-align:center; min-width:62px; font-size:15px; font-weight:var(--emphasis) }
@media(hover:hover) { button.row:hover:not(:disabled),.icon-button:hover { background:var(--control) } }
@container (max-width:780px) {
  .heating { padding:12px }
  .row { padding-inline:4px; gap:6px }
  .current { grid-template-columns:minmax(144px,1fr) 62px 76px minmax(95px,.75fr) minmax(120px,1.25fr) 14px }
  .matrix { gap:2px; grid-template-columns:154px repeat(7,minmax(0,1fr)) 14px }
  .identity { font-size:13px; gap:6px }
  .disc { width:28px; height:28px; --mdc-icon-size:16px }
  .tab { padding:0 8px }
  .days button { padding:0 8px }
}
@container (max-width:680px) {
  .tabs,.tools select,.days { width:100% }
  .tab,.days button { flex:1; padding:0 2px }
  .current { grid-template-columns:minmax(125px,1fr) 65px 76px minmax(88px,.75fr) 14px }
  .current .track,.current .axis,.today { display:none }
  .matrix { grid-template-columns:1fr 86px 16px }
  .other { display:none }
  .profile-picker { display:block; margin-top:12px; width:100% }
  .program { grid-template-columns:135px 1fr 14px }
  .program .disc { display:none }
  .program .segment { font-size:0 }
  .legend { justify-content:flex-start }
}
@container (max-width:470px) {
  .heating { padding:12px 9px }
  .current { grid-template-columns:minmax(0,1fr) 56px 68px 14px; gap:4px; padding-block:9px }
  .current .identity { grid-area:1/1 }
  .current .disc { display:none }
  .current .measured { grid-area:1/2/3/3 }
  .current .target { grid-area:1/3/3/4 }
  .current > ha-icon { grid-area:1/4/3/5 }
  .current .reason { grid-area:2/1; display:flex; align-items:center; flex-wrap:wrap; gap:4px }
  .current.headings .reason { display:none }
  .badge { padding:3px 6px; font-size:11px }
  .reason .caption { padding:0 }
  .measured,.target { font-size:14px }
  .flame { --mdc-icon-size:13px }
  .program { grid-template-columns:1fr 16px; gap:7px; padding-block:10px }
  .program .track { grid-area:2/1/3/3; height:19px }
  .program .marker::after { top:18px }
  .program.headings .axis { grid-area:1/1/2/3 }
  .program.headings > span:first-child { display:none }
  .editor { padding:10px 6px }
  .controls { gap:5px }
}
@container (max-width:365px) {
  .tab ha-icon { display:none }
  .tab,.headings,.days button { font-size:12px }
  .header { gap:6px }
  .current { grid-template-columns:minmax(0,1fr) 52px 63px 12px }
}
@media (pointer:coarse) {
  .tab,.days button,.icon-button,.step,.resume,.apply,select { min-height:44px }
  select { font-size:16px }
}
`;var jn=new WeakMap,Yt={...Ie,vacances:["Vacances","Vacation"],avance_h:["Avance","Lead time"],fixed:["Fixe","Fixed"],gap:["Hors plage","Outside schedule"],custom:["Autre","Other"]},vr={manual:["Manuel","Manual"],pending:["En attente","Pending"],window:["Fenêtre ouverte","Window open"],override:["Forçage","Override"],humidity:Ie.humidite,vacation:Yt.vacances,away:Ie.away,night:Ie.night,anticipation:["Retour anticipé","Preheating"],schedule:["Planning","Schedule"]},pl=["tune-variant","calendar-week","thermometer"],wr=e=>e/Ye*100+"%",_r=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function Pe(e,t,n){let i=u("span",t,e);return L(i,n),i}function Ze(e,t,n,i,a){let r=u("button",t,e);return i&&r.setAttribute("aria-label",i),r.dataset.key=n,r.onclick=a,r}function ml(e,t,n,i){let a=e.host,r=_r(i),o=(P,$)=>r?$:P,s=i.config?.time_zone,l=i.config?.unit_system?.temperature||"°C",c=qi[r],d=Te(i,2).format,f=P=>Number.isFinite(P)?d(P)+"°":"—",g=P=>Object.hasOwn(Yt,P)?Yt[P][r]:"—",m=[o("Consignes","Setpoints"),o("Plannings","Schedules"),o("Profils","Profiles")],x=0,b,h=-1,v="home",w,_,S=new Map,k=0,A=!1,E=!1,p,j=u("style");L(j,yr);let y=u("ha-card","heating");e.replaceChildren(j,y);let T=u("div","header",y);u("span","icon",T).append(J(t.icon||"mdi:radiator"));let N=u("div","title",T),M=u("div","name",N),O=u("div","caption",N),B=Ze(T,"icon-button","refresh",o("Actualiser","Refresh"),()=>he());B.append(J("mdi:refresh"));let ge=u("div","tabs",T),te=m.map((P,$)=>{let W=Ze(ge,"tab","tab"+$,P,()=>{x=$,w=void 0,pe()});return W.append(J("mdi:"+pl[$])),Pe(W,"",P),W}),I=u("div","body",y),q=P=>i.states?.[P],re=P=>P.name||q(P.entity)?.attributes?.friendly_name||P.entity,ne=()=>a.preview||a.editMode;function oe(P){let $=q(P.entity),W=st($)?$.attributes:{},X=l==="°C"?Mt(q(P.profiles_entity)?.state):null,Q=ae=>ae==="avance_h"?br(X):l==="°C"?zn(X,P,ae):void 0,ie=st(q(P.schedule_entity))&&S.get(P.schedule_entity),V=$?.state!=="off"&&["heating","preheating"].includes(W.hvac_action),{source:D,profile:U,name:R}=Fi(P,i.states),Z=D==="schedule"&&Object.hasOwn(Yt,U)?g(U):Object.hasOwn(vr,D)?vr[D][r]:"—";return{item:P,climate:$,attrs:W,week:ie,value:Q,heating:V,source:D,profile:U,rule:Z,origin:R||Z,name:re(P)}}function xe(P,$,W=!1){if(_||!st(q(P.item.schedule_entity)))return;let X=P.item.schedule_entity;_=Cn(e,{...P.item,pin:t.pin},i,P.name,P.name+" · "+m[W?2:1],{focus:{day:$,profiles:W},onSaved:Q=>{E||(S.set(X,Q),A?he():pe())},onClose:()=>{_=void 0}})}function ue(P,$){let W=u("span","identity",P);u("span","disc",W).append(J($.item.icon||"mdi:radiator")),Pe(W,"",$.name)}function se(P){let $=u("span","axis",P);for(let W of[0,6,12,18,24])Pe($,"",W+" h")}function F(P,$){let W=$?.data?.target;return Number.isFinite(W)?W:Object.hasOwn(Ie,W)?P.value(W):void 0}function G(P,$,W,X,Q){let ie=u("span","track",P);if(!$.week){L(ie,A&&$.item.schedule_entity?"…":"—");return}let V=[];for(let{start:D,end:U,block:R}of $.week[W]){let Z=u("span","segment",ie),ae=Xt(R);Z.dataset.tone=ae,Q.add(ae),Z.style.width=wr(U-D);let fe=F($,R);Z.title=Ne(D)+" – "+Ne(U)+" · "+g(ae)+(fe!=null?" "+f(fe):""),V.push(Z.title),x===1&&U-D>=3*3600&&fe!=null&&L(Z,f(fe))}ie.setAttribute("aria-label",V.join(", ")),ie.setAttribute("role","img"),W===X.day&&(u("span","marker",ie).style.left=wr(X.time))}function K(P,$,W){let X=u("div","editor",I),Q=u("div","info",X),ie=P.rule+(P.origin!==P.rule?" · "+P.origin:"");if(Pe(Q,"name",P.name+" · "+ie),P.week){let{active:U,next:R,day:Z,offset:ae}=Jt(P.week,W),fe=Ce=>{let $e=F(P,Ce.block);return g(Xt(Ce.block))+($e!=null?" "+f($e):"")};Pe(Q,"caption",o("Planning · ","Schedule · ")+fe(U)+(R?" → "+(ae?c[Z]+" ":"")+Ne(R.start)+" · "+fe(R):""))}let V=Ut(P.climate,l);if(ne())return;let D=u("div","controls",X);if(V&&P.climate.state!=="off"&&P.source!=="window"){let Ce=function($e){let ct=Number((w.value+$e*V.step).toFixed(10));w.value=Math.max(V.min,Math.min(V.max,ct)),L(Z,d(w.value)+" "+l),R.disabled=w.value<=V.min,ae.disabled=w.value>=V.max,fe.disabled=w.value===V.value},U=[P.item.entity,V.value,V.min,V.max,V.step].join("/");w.key!==U&&Object.assign(w,{key:U,value:V.value});let R=Ze(D,"step","down",o("Diminuer","Decrease"),()=>Ce(-1));R.append(J("mdi:minus"));let Z=u("output","",D),ae=Ze(D,"step","up",o("Augmenter","Increase"),()=>Ce(1));ae.append(J("mdi:plus"));let fe=Ze(D,"apply","apply",o("Appliquer","Apply"),()=>{if(ne()||fe.disabled||!fe.isConnected||w?.key!==U)return;let $e=w.value;we(i,a,P.item.entity,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:P.item.entity},data:{temperature:$e}},fe)});L(fe,o("Appliquer","Apply")),Ce(0)}if(P.source==="manual"&&P.item.resume_action){let U=o("Reprendre Auto","Resume auto"),R=Ze(D,"resume","resume"+$,U,()=>{!ne()&&R.isConnected&&Fi(P.item,i.states).source==="manual"&&we(i,a,P.item.entity,P.item.resume_action,R)});L(R,U)}D.children.length||D.remove()}function le(P,$,W){let X=u("div","row current headings",I);Pe(X,"",o("Pièce","Room")),Pe(X,"number",o("Mesurée","Actual")),Pe(X,"number",o("Consigne","Target")),Pe(X,"reason",o("Origine","Source")),se(X),P.forEach((Q,ie)=>{let V=w?.index===ie,D=Ze(I,"row current","room"+ie,null,()=>{w=V?void 0:{index:ie},pe()});D.setAttribute("aria-expanded",String(V)),ue(D,Q),Pe(D,"number measured",f(Q.attrs.current_temperature));let U=Pe(D,"number target",Q.climate?.state==="off"?o("Arrêt","Off"):f(Q.attrs.temperature));if(Q.heating){let fe=u("span","flame",U);fe.setAttribute("role","img"),fe.setAttribute("aria-label",o("En chauffe","Heating")),fe.append(J("mdi:fire"))}let R=u("span","reason",D),Z=Pe(R,"badge",Q.origin);Z.dataset.source=Q.source||"",Z.dataset.tone=Q.profile||"";let ae=Q.week?F(Q,Jt(Q.week,$).active.block):void 0;ae!=null&&(Q.climate?.state==="off"||ae!==Q.attrs.temperature)&&Pe(R,"caption",o("Prévu · ","Plan · ")+f(ae)),G(D,Q,$.day,$,W),D.append(J(V?"mdi:chevron-up":"mdi:chevron-right")),V&&K(Q,ie,$)})}function de(P,$,W,X,Q,ie){let V=u("select",$,P);V.dataset.key=$,V.setAttribute("aria-label",W);for(let[D,U]of X){let R=u("option","",V);R.value=D,L(R,U)}V.value=String(Q),V.onchange=()=>{ie(V.value),pe()}}function ye(P,$,W){let X=u("div","tools",I),Q=o("Toutes les pièces","All rooms");de(X,"room-picker",o("Pièce","Room"),[[-1,Q],...P.map((R,Z)=>[Z,R.name])],h,R=>{h=Number(R)});let ie=b??$.day,V=P[h];if(V)Pe(X,"name",o("Semaine","Week"));else{let R=u("div","days",X);c.forEach((Z,ae)=>{let fe=Ze(R,"","day"+ae,Z,()=>{b=ae,pe()});L(fe,Z.slice(0,3)),fe.setAttribute("aria-pressed",String(ie===ae))})}let D=u("div","row program headings",I);Pe(D,"",V?o("Jour","Day"):c[ie]),se(D);function U(R,Z){let ae=Ze(I,"row program","line"+Z,R.name+" · "+c[Z],()=>xe(R,Z));ae.dataset.key+="-"+R.item.entity,ae.disabled=!st(q(R.item.schedule_entity)),ae.setAttribute("aria-haspopup","dialog"),V?Pe(ae,"name",c[Z]):ue(ae,R),G(ae,R,Z,$,W),ae.disabled||ae.append(J("mdi:chevron-right"))}V?c.forEach((R,Z)=>U(V,Z)):P.forEach(R=>U(R,ie))}function ke(P,$){let W=Pn.map(ie=>[ie,g(ie)]);de(I,"profile-picker",o("Profil","Profile"),W,v,ie=>{v=ie});let X=u("div","row matrix headings",I);Pe(X,"",o("Pièce","Room"));let Q=ie=>"number"+(ie===v?"":" other");for(let ie of Pn)Pe(X,Q(ie),g(ie));P.forEach((ie,V)=>{let D=Ze(I,"row matrix","profiles"+V,null,()=>xe(ie,$.day,!0));D.disabled=!(l==="°C"&&ie.item.profiles_entity&&st(q(ie.item.schedule_entity))),D.disabled||D.setAttribute("aria-haspopup","dialog"),ue(D,ie);for(let U of Pn){let R=ie.value(U),Z=Pe(D,Q(U),U==="avance_h"&&R!=null?d(R)+" h":f(R));Z.setAttribute("aria-label",g(U)+" "+Z.textContent)}D.disabled||D.append(J("mdi:chevron-right"))})}function pe(){let P=e.activeElement?.dataset.key,$=Lt(s),W=t.items.map(oe);if(typeof i.themes?.darkMode=="boolean"&&(y.style.colorScheme=i.themes.darkMode?"dark":"light"),L(M,t.name||o("Chauffage","Heating")),L(O,c[$.day]+" · "+Ne($.time).slice(0,5)+" · "+W.filter(Q=>Q.heating).length+o(" en chauffe"," heating")),B.disabled=A,te.forEach((Q,ie)=>Q.setAttribute("aria-pressed",String(x===ie))),I.replaceChildren(),!W.length)return L(u("div","empty",I),o("Ajoutez une pièce dans Contenu.","Add a room under Content."));let X=new Set;if([le,ye,ke][x](W,$,X),X.size){let Q=u("div",x?"legend":"legend today",I);x||Pe(Q,"",o("Planning du jour","Today’s schedule"));for(let ie of Object.keys(Yt))if(X.has(ie)){let V=u("span","",Q);u("span","dot",V).dataset.tone=ie,Pe(V,"",g(ie))}}P&&!e.activeElement&&Array.from(I.querySelectorAll("[data-key]")).find(Q=>Q.dataset.key===P)?.focus({preventScroll:!0})}async function he(){let P=++k,$=[...new Set(t.items.map(X=>X.schedule_entity).filter(X=>st(q(X))))];if(A=$.length>0,A||S.clear(),pe(),!A)return;let W=await xr(i,$);E||P!==k||(S=W,A=!1,pe())}function Le(){E||(document.hidden||pe(),p=setTimeout(Le,6e4-Date.now()%6e4+25))}function C(){document.hidden||he()}return document.addEventListener("visibilitychange",C),he(),p=setTimeout(Le,6e4-Date.now()%6e4+25),{rawConfig:n,lang:r,zone:s,unit:l,user:i.user,locale:i.locale,update(P,$){let W=$.items.some((X,Q)=>X.schedule_entity!==t.items[Q]?.schedule_entity||X.schedule_entity&&q(X.schedule_entity)!==P.states?.[X.schedule_entity]);i=P,t=$,_?.update(i),W?he():pe()},dispose(){E=!0,_?.close(),clearTimeout(p),document.removeEventListener("visibilitychange",C)}}}function kr(e,t,n,i=t){let a=jn.get(e);!a||a.rawConfig!==i||a.lang!==_r(n)||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin||a.locale?.number_format!==n.locale?.number_format?(a?.dispose(),jn.set(e,ml(e,t,i,n))):a.update(n,t)}function zr(e){jn.get(e)?.dispose(),jn.delete(e)}var Ar=St+`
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
`;var Tn=new WeakMap,fl=1,gl=2,hl=4,bl=8,xl=new Set(["unavailable","unknown"]),Ii={open_cover:{direction:"opening",state:"open",end:100,feature:fl},close_cover:{direction:"closing",state:"closed",end:0,feature:gl}};function yl(e){let t=e?.state??"unavailable",n=!!e&&!xl.has(t),i=e?.attributes,a=ee(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,o=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:o,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(o&hl)}}function Oi(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var vl={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function wl(e){let t=u("div","illustrated-cover",e),n=u("div","window-frame",t),i=u("div","window-glass",n);i.setAttribute("aria-hidden","true"),u("span","window-bar",i),u("span","window-slats",i);let a=u("div","scale window-scale",n),r=u("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o)),r.setAttribute("aria-valuetext",s)}}}function _l(e,t,n){let i=e.host,a=t.entity,r=ze(n),o=u("style");o.textContent=Ar;let s=u("ha-card","cover");e.replaceChildren(o,s);let l=u("div","heading-row",s),c=u("button","heading",l),d=u("span","icon-box",c),f=J("mdi:window-shutter");u("span","icon",d).append(f);let g=_n(l,d,i,t.mode_badge?.tap_action),m=u("span","words",c),x=u("span","name",m),b=u("span","subtitle",m),h=t.variant==="illustrated"?wl(s):null;s.toggleAttribute("data-illustrated",!!h);let v=u("div","controls",s),w=u("button","step",v);w.append(J("mdi:chevron-down"));let _=u("button","position",v),S=u("span","setpoint",_),k=u("span","reading",S),A=u("span","unit",S),E=J("mdi:stop");E.classList.add("stop"),_.append(E);let p=u("button","step",v);p.append(J("mdi:chevron-up"));let j=h??Ke(s),{scale:y,input:T}=j;j.setBounds(0,100,1);let z,N,M,O,B,ge,te;function I(){let ue=te??B?.position??N.position,se=ue!=null?`${ue} %`:vl[N.state]?.[M?0:1]??"—";if(L(k,ue??se),L(A,ue==null?"":"%"),S.toggleAttribute("data-text",ue==null),s.toggleAttribute("data-open",ue>0||N.moving||N.state==="open"),s.toggleAttribute("data-moving",N.moving),s.toggleAttribute("data-ruler",N.positionControl),h){let G=ue??(N.state==="open"?100:N.state==="closed"?0:null);h.frame.toggleAttribute("data-position-known",G!=null),h.frame.style.setProperty("--opening",`${G??100}%`)}p.disabled=!!B||!Oi(N,Ii.open_cover),w.disabled=!!B||!Oi(N,Ii.close_cover);let F=N.moving&&!!(N.features&bl);E.hidden=!F,_.disabled=!F||B?.service==="stop_cover",_.setAttribute("aria-label",F?`${M?"Arrêter":"Stop"} · ${se}`:se),y.hidden=!N.positionControl,T.disabled=y.hidden||!!B,y.hidden||j.paint(ue,se,te!=null)}function q(){clearTimeout(ge),B=void 0}function re(ue,se,F){te=void 0,we(z,i,a,{action:"perform-action",perform_action:`cover.${ue}`,target:{entity_id:a},...F==null?{}:{data:{position:F}}},se)!==!1&&(q(),B={service:ue,position:F,before:N},ge=setTimeout(()=>{q(),I()},5e3)),I()}function ne(ue,se){let F=Ii[ue];B||!Oi(N,F)||(N.features&F.feature?re(ue,se):re("set_cover_position",se,F.end))}w.addEventListener("click",()=>ne("close_cover",w)),p.addEventListener("click",()=>ne("open_cover",p)),_.addEventListener("click",()=>{_.disabled||re("stop_cover",_)}),T.addEventListener("input",()=>{T.disabled||!Number.isInteger(T.valueAsNumber)||(te=T.valueAsNumber,I())}),T.addEventListener("change",()=>{let ue=T.valueAsNumber;!T.disabled&&Number.isInteger(ue)&&ue>=0&&ue<=100&&(ue!==N.position||N.moving)?re("set_cover_position",T,ue):oe()});function oe(){te=void 0,I()}T.addEventListener("blur",oe),T.addEventListener("pointercancel",oe);function xe(ue,se){z=ue;let F=z.states?.[a];if(N=yl(F),N.positionControl||(te=void 0),B){let{service:K,before:le}=B;(!N.available||N.features!==le.features||N.state!==le.state||K!=="stop_cover"&&N.position!==le.position)&&q()}M=(z.locale?.language||z.language||"").startsWith("fr");let G=String(se.name||F?.attributes?.friendly_name||a||(M?"Volet":"Cover"));L(x,G),L(b,se.subtitle),b.hidden=!se.subtitle,c.disabled=!a,c.setAttribute("aria-label",[G,se.subtitle].filter(Boolean).join(" · ")),be(c,z,i,a,{...se,tap_action:se.tap_action??{action:"more-info"}}),T.setAttribute("aria-label",`Position · ${G}`),w.setAttribute("aria-label",M?"Fermer":"Close"),p.setAttribute("aria-label",M?"Ouvrir":"Open"),typeof z.themes?.darkMode=="boolean"&&(s.style.colorScheme=z.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",me(se.color,"")),f.style.color=me(se.icon_color,""),f.icon=se.icon||F?.attributes?.icon||(N.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),g(z,se,M),O?.remove(),O=Ae(z,se,r),O&&d.append(O),je(s,z,se,r),I()}return{rawConfig:n,variant:t.variant,card:s,update:xe,dispose:q}}function Sr(e,t,n,i=t){let a=Tn.get(e);(!a||a.rawConfig!==i||a.variant!==t.variant||a.card.parentNode!==e)&&(a?.dispose(),a=_l(e,t,i),Tn.set(e,a)),a.update(n,t)}function Cr(e){Tn.get(e)?.dispose(),Tn.delete(e)}var Er=St+`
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
`;var Fn=new WeakMap,Wi={action:"more-info"},kl={tap_action:{action:"toggle"},hold_action:Wi},Mr=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],qn=e=>!!e&&!["unknown","unavailable"].includes(e.state),$i=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function Lr(e){let t=u("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,o)=>{t.disabled=!qn(r),t.setAttribute("aria-label",o),t.setAttribute("aria-checked",String(r?.state==="on")),be(t,n,i,a,kl)}}function zl(e,t,n){let i=u("section","light",e),a=u("div","device-row",i),r=u("button","heading",a),o=J("mdi:lightbulb-outline");u("span","icon",r).append(o);let s=u("span","name",r),l=u("div","palette",a),c=Lr(a);l.setAttribute("role","group");let d,f,g=$i(Mr[2][2]);function m(h,v){!qn(f)||!ht(f)||we(d,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:h}},v)}let x=Mr.map(([h,v,w])=>{let _=u("button","swatch",l),S=$i(w);return _.style.setProperty("--swatch",S),_.addEventListener("click",()=>m(w,_)),{button:_,hex:S,fr:h,en:v}}),b=u("input","color-picker",u("label","swatch custom-color",l));return b.type="color",b.value=g,b.addEventListener("change",()=>{let h=b.value.slice(1).match(/../g).map(v=>Number.parseInt(v,16));m(h,b),b.value=g}),(h,v)=>{d=h;let w=f;f=d.states?.[n];let _=v?"Lumière":"Light",S=bt(f),k=S&&$i(S);f!==w&&k&&(g=k,b.value=k);let A=f?.state==="on";i.style.setProperty("--tone",A?k||"var(--yellow-color,#d89a43)":"var(--quiet)"),o.icon=A?"mdi:lightbulb-on":"mdi:lightbulb-outline",L(s,_),be(r,d,t,n,{tap_action:Wi}),c(d,t,n,f,_),l.hidden=!ht(f),l.setAttribute("aria-label",v?"Couleurs de la lumière":"Light colors");for(let{button:E,hex:p,fr:j,en:y}of x)E.disabled=!qn(f),E.setAttribute("aria-label",v?j:y),E.setAttribute("aria-pressed",String(k===p));b.disabled=!qn(f),b.setAttribute("aria-label",v?"Choisir une autre couleur":"Choose another color")}}function Al(e,t){let n=e.host,i=t.entity,a=ze(t),r=u("style");r.textContent=Er;let o=u("ha-card","humidifier");e.replaceChildren(r,o);let s=u("div","device-row",o),l=u("button","heading",s),c=u("span","icon-box",l),d=J("mdi:air-humidifier");u("span","icon",c).append(d);let f=u("span","name",l),g=Lr(s),m=u("output","setpoint",o),x=u("span","",m);L(u("span","unit",m),"%");let b=Ke(o),{scale:h,input:v}=b,w=u("div","bounds",o);w.setAttribute("aria-hidden","true");let _=u("span","",w),S=u("span","",w),k=t.light_entity&&zl(o,n,t.light_entity),A,E,p,j,y,T,z,N=te=>`${T(te)} %`;function M(){let te=p??j??E?.value;m.hidden=te==null,te!=null&&L(x,T(te));let I=!!E&&E.min<E.max;h.hidden=w.hidden=!I,v.disabled=!I||j!=null,I&&(L(_,N(E.min)),L(S,N(E.max)),b.paint(te,N(te),p!=null))}function O(){clearTimeout(y),j=void 0}v.addEventListener("input",()=>{v.disabled||!Number.isFinite(v.valueAsNumber)||(p=v.valueAsNumber,M())}),v.addEventListener("change",()=>{let te=v.valueAsNumber;p=void 0,!v.disabled&&Number.isFinite(te)&&te!==E.value&&te>=E.min&&te<=E.max&&we(A,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:te}},v)!==!1&&(j=te,y=setTimeout(()=>{O(),M()},5e3)),M()});let B=()=>{p=void 0,M()};v.addEventListener("blur",B),v.addEventListener("pointercancel",B);function ge(te){A=te;let I=A.states?.[i],re=(A.locale?.language||A.language||"en").startsWith("fr");T=Te(A,2).format;let ne=t.name||I?.attributes?.friendly_name||i||(re?"Humidificateur":"Humidifier");L(f,ne),l.disabled=!i,be(l,A,n,i,{...t,tap_action:t.tap_action??Wi}),g(A,n,i,I,ne);let oe=re?"Consigne d’humidité":"Target humidity";m.setAttribute("aria-label",oe),v.setAttribute("aria-label",oe),d.icon=t.icon||I?.attributes?.icon||(I?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),o.toggleAttribute("data-on",I?.state==="on"),typeof A.themes?.darkMode=="boolean"&&(o.style.colorScheme=A.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",me(t.color,"")),d.style.color=me(t.icon_color,"");let xe=E;E=wi(I),!E||xe?.min!==E.min||xe?.max!==E.max||xe?.step!==E.step?(p=void 0,O(),E&&b.setBounds(E.min,E.max,E.step)):xe.value!==E.value&&O(),k?.(A,re),z?.remove(),z=Ae(A,t,a),z&&c.append(z),je(o,A,t,a),M()}return{config:t,card:o,update:ge,dispose:O}}function Nr(e,t,n){let i=Fn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Al(e,t),Fn.set(e,i)),i.update(n)}function Pr(e){Fn.get(e)?.dispose(),Fn.delete(e)}var jt=`
:host { display:block; min-width:0 }
* { box-sizing:border-box }
:host([hidden]),[hidden] { display:none !important }
ha-card {
  --surface:${H.background};
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --reading-section-gap:9px;
  display:grid; gap:var(--reading-section-gap); min-width:0; padding:13px;
  color:var(--ink); background:var(--surface);
  border:${H.border};
  border-radius:${H.radius};
  box-shadow:${H.shadow};
  font-family:${H.fontFamily};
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
`;function Tt(e,t,n){if(!t.length)return[];let i=u("div","reading-sections",e);return t.map(a=>{let r=u(a.collapsible?"details":"section","reading-section",i),o=a.layout==="tile"&&!a.collapsible&&!!a.name;r.classList.toggle("section-tile",o),r.classList.toggle("section-inline",a.layout==="inline");let s=u(a.collapsible?"summary":"h3","section-title",r),l=u("span","section-caption",s);if(a.icon){let g=u("span","section-icon",l);g.append(J(a.icon)),r.style.setProperty("--section-tone",me(a.color,"var(--quiet)")),r.classList.add("with-icon"),o&&r.prepend(g)}let c=u("span",null,l);a.collapsible?(s.classList.add("section-summary"),s.append(J("mdi:chevron-right"))):s.hidden=!a.name;let d=u("div","section-items",r),f=a.items.map(g=>{let m=u(g.tap_action||g.entity&&n?"button":"div","section-reading",d),x=u("span","reading-dot",m);x.setAttribute("aria-hidden","true");let b=u("span","reading-name",m),h=u("span","reading-state",m);return g.tap_action&&!g.entity&&(m.classList.add("reading-action"),m.append(J("mdi:chevron-right"))),{row:m,dot:x,name:b,value:h}});return{title:c,rows:f,defaultAction:n,tile:o}})}function Sl(e,t){if(t.state!=null)return t.state;if(!t.entity)return"";let n=e.states[t.entity],i=t.attribute?n?.attributes[t.attribute]:n?.state;if(i==null||["unknown","unavailable"].includes(i))return"—";let a=Ee(e,t.entity,t.attribute);return!a.numeric||t.unit==null?a.text:[a.value,t.unit].filter(Boolean).join(" ")}function qt(e,t,n,i){e.forEach(({title:a,rows:r,defaultAction:o,tile:s},l)=>{let c=t.sections[l];L(a,c.name),r.forEach(({row:d,dot:f,name:g,value:m},x)=>{let b=c.items[x],h=n.states[b.entity],v=b.name??(b.state==null?h?.attributes.friendly_name??b.entity:""),w=Sl(n,b);L(g,v),g.hidden=s||!v,L(m,w),m.hidden=w==null||w==="",s&&d.localName==="button"&&d.setAttribute("aria-label",[v||c.name,w].filter(Boolean).join(" · ")),f.hidden=!b.color,b.color&&d.style.setProperty("--reading-tone",me(b.color,"var(--quiet)")),b.tap_action?be(d,n,i,b.entity,b):b.entity&&o&&be(d,n,i,b.entity,{...b,tap_action:o})})})}var jr=jt+`
.printer {
  --surface:${H.background};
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
  color:var(--ink); font-family:${H.fontFamily}; font-variant-numeric:tabular-nums; line-height:1.35;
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
  aspect-ratio:16 / 9; border-radius:${H.radius}; background:var(--control);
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
  display:grid; min-width:0; border:${H.border}; border-radius:${H.radius};
  background:var(--surface); box-shadow:${H.shadow}; font-size:var(--signature-caption-font-size,12px);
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

/* Combined printer: status and live metrics, camera with readings, AMS in tray order. */
.combined { gap:var(--vertical-stack-card-gap,12px); grid-template-columns:minmax(0,1fr) }
.combined .printer-header { padding:clamp(11px,3.8cqi,18px); gap:clamp(10px,3cqi,15px) }
.combined .device { align-self:center }
.combined .device-icon { grid-row:1; width:clamp(40px,12cqi,60px) }
.combined .device h2 {
  display:flex; flex-wrap:wrap; align-items:center; gap:4px 10px;
  font-size:clamp(16px,4.7cqi,20px); letter-spacing:-.4px;
}
.combined .device .job {
  display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2;
  overflow:hidden; border-radius:0; margin-block-start:4px; font-size:clamp(12px,3.35cqi,14px);
}
.print-badge {
  --state-color:var(--tone);
  display:inline-flex; align-items:center; flex-wrap:wrap; padding:4px 9px;
  font-size:clamp(11px,3cqi,13px); letter-spacing:normal; line-height:1.35;
  border-radius:20px; color:color-mix(in srgb,var(--state-color) 72%,var(--ink));
  background:color-mix(in srgb,var(--state-color) 12%,var(--surface));
}
.print-badge:not(:has(> button:not([hidden]))) { display:none }
[data-status=finish] .print-badge { --state-color:var(--success-color,#199765) }
[data-status=pause] .print-badge { --state-color:var(--warning) }
:is([data-status=failed],[data-status=canceled]) .print-badge { --state-color:var(--destructive) }
:is([data-status=idle],[data-status=unavailable],[data-status=offline],[data-status=unknown]) .print-badge { --state-color:var(--quiet) }
.print-badge .status { color:inherit }
.print-badge .status::before { content:''; display:inline-block; background:currentColor; width:.55em; height:.55em; margin:0 .45em .08em 0; border-radius:50% }
[data-status=finish] .print-badge .status::before {
  width:.71em; height:.35em; border:solid currentColor; border-width:0 0 2px 2px;
  background:none; border-radius:0; transform:translateY(-.1em) rotate(-45deg);
}
.print-badge .completion { display:flex; align-items:center }
.print-badge .status:not([hidden]) + .completion::before { content:'·'; margin:0 .32em }
.print-badge .completion strong { font-weight:inherit }
.print-badge .label { display:none }
.combined .progress {
  grid-column:1 / -1; width:100%; height:5px; appearance:none; overflow:hidden;
  background:var(--line); color:var(--tone); border:0; border-radius:6px;
}
.combined .progress::-webkit-progress-bar { background:transparent }
.combined .progress::-webkit-progress-value { background:currentColor; border-radius:6px }
.combined .progress::-moz-progress-bar { background:currentColor; border-radius:6px }
.combined .summary-values {
  grid-column:1 / -1; grid-auto-columns:minmax(0,auto); gap:7px; justify-content:space-between;
}
.combined .progress[hidden] + .summary-values { border-top:1px solid var(--line); padding-block-start:11px }
.combined .schedule,.combined .print-result { display:contents }
.combined .eta { display:grid; order:-1; color:inherit }
.combined .layer { order:1; display:grid }
.combined .summary-values :is(.eta,.remaining,.layer,.print-result > button) { min-width:0; gap:3px; overflow-wrap:anywhere }
.combined .summary-values :is(strong,.measured) {
  font-size:clamp(14px,4cqi,18px); font-weight:var(--signature-font-weight-semibold,600); letter-spacing:-.25px;
}
.combined .summary-values .label { font-size:clamp(11px,3.05cqi,13px) }
.combined .camera-panel { padding:0; gap:0; overflow:hidden }
.combined .camera { border-radius:0; aspect-ratio:2.1 }
.combined .camera:focus-visible { outline-offset:-3px }
.combined .camera-tools { border-radius:32px; background:#14191def; gap:0; bottom:10px; right:10px }
.combined .camera-tools .light,.combined .camera-zoom { background:none; min-height:38px; min-width:38px }
.combined .camera-zoom { font-size:12px; font-weight:500; padding-inline:11px 14px; gap:7px; position:relative }
.combined .camera-zoom ha-icon { --mdc-icon-size:16px }
.combined .camera-tools:has(.light:not([hidden])) .camera-zoom::before {
  content:''; position:absolute; inset:24% auto 24% 0; width:1px; background:#ffffff55;
}
.combined .temperatures { padding:clamp(11px,3cqi,15px) 0 }
.combined .measures { gap:0; grid-auto-columns:minmax(0,1fr) }
.combined .temperature {
  padding:0 4px; display:grid; grid-template-columns:minmax(0,1fr);
  justify-items:center; row-gap:4px; position:relative;
}
.temperature-heading { display:flex; align-items:center; gap:5px; color:var(--quiet) }
.temperature-heading ha-icon { display:inline-flex; --mdc-icon-size:clamp(15px,3.8cqi,18px) }
.temperature-heading .label { font-size:clamp(12px,3cqi,13px); font-weight:500 }
.combined .temperature .measure-value {
  justify-content:center; column-gap:clamp(3px,1.05cqi,6px); font-variant-numeric:proportional-nums;
}
.combined .temperature .measured {
  font-size:clamp(16px,4.7cqi,20px); font-weight:var(--signature-font-weight-semibold,600);
  line-height:1.2; letter-spacing:-.3px;
}
.combined .temperature .measured small { font-size:clamp(11px,2.9cqi,13px); letter-spacing:normal }
.combined .temperature .target small {
  font-size:clamp(11px,3.2cqi,13px); color:color-mix(in srgb,var(--quiet) 90%,var(--surface));
}
.combined .temperature + .temperature::before,.combined .spool::before {
  position:absolute; content:''; inset:6% auto 6% 0; width:1px; background:var(--line);
}
.combined .ams { padding:clamp(10px,2.5cqi,13px) clamp(11px,3.8cqi,18px); gap:8px }
.combined .ams-header { padding:0; color:var(--ink) }
.combined .ams-header h3 { font-size:16px; --mdc-icon-size:19px }
.combined .humidity { display:flex; gap:5px; align-items:center; --mdc-icon-size:16px }
.combined .spools { grid-template-columns:repeat(var(--trays),minmax(0,1fr)); gap:14px 0; margin-inline:-6px }
.combined .spool { border:none; background:none; box-shadow:none; border-radius:6px; position:relative }
.combined .spool:nth-child(4n+1)::before { display:none }
.combined .spool-info {
  min-width:0; padding:0 clamp(3px,1cqi,6px); text-align:center; grid-template-rows:1fr auto; gap:3px;
}
.combined .spool-heading { grid-template-columns:minmax(0,1fr); align-content:start; gap:2px; position:relative }
.combined .slot { justify-self:center; font-size:13px; font-weight:600; color:var(--ink); padding:1px 6px; border-radius:20px }
.combined .slot::after { content:none }
.combined [data-active] .slot { background:var(--accent-surface); color:var(--tone) }
.combined [data-active] .slot::before { content:''; display:inline-block; width:6px; height:6px; border-radius:50%; margin:0 4px 1px 0; background:currentColor }
.reel { width:min(100%,clamp(50px,17.5cqi,86px)); display:block; justify-self:center; margin:2px 0 4px }
.spool:not([data-unknown]) .unknown-winding { display:none }
.spool[data-unknown] .slot::after { content:' ?' }
.combined .spool:not([data-kind=spool]) .reel { visibility:hidden }
.combined .spool:not([data-kind=spool]) .spool-heading::after {
  content:'—'; position:absolute; top:calc(22px + clamp(25px,8cqi,40px)); left:50%; transform:translate(-50%,-50%);
  width:40px; height:40px; border-radius:50%; border:1px dashed var(--line); display:grid; place-items:center; color:var(--quiet);
}
.combined .material,.combined .color-name { overflow-wrap:anywhere; line-height:1.22; text-wrap:balance }
.combined .material { font-size:clamp(11px,3.1cqi,14px); font-weight:600 }
.combined .color-name { font-size:clamp(10px,2.85cqi,12px); color:var(--quiet) }
.combined .spool-amounts {
  container-type:inline-size; gap:0 4px; justify-content:center;
  line-height:1.2; font-variant-numeric:proportional-nums;
}
.combined .spool-percent { font-size:clamp(13px,16cqi,18px); letter-spacing:-.25px; white-space:nowrap }
.combined .spool-weight { margin:0; font-size:clamp(10px,11cqi,12px) }
@container (min-width:100px) {
  .combined .spool-percent:not([hidden]) + .spool-weight::before { content:'·'; margin-inline-end:4px }
}
@container (max-width:76px) {
  .combined .spool-percent { flex-basis:100% }
}
.combined [data-low] .spool-percent { color:color-mix(in srgb,var(--warning-color,#ec810e) 72%,var(--ink)) }
@container (max-width:435px) {
  .measures:has([data-long-values]) [data-shared-unit] .measured small { display:none }
}
@container (max-width:360px) {
  .combined .device h2 { gap:4px 6px }
  .combined .camera-tools { bottom:7px; right:7px }
  .combined .camera-zoom { font-size:11px; padding-inline:8px; gap:4px }
  .combined .camera { aspect-ratio:1.9 }
}
@container (max-width:350px) {
  .temperature[data-shared-unit] .measured small { display:none }
}
@container (max-width:320px) {
  .combined .camera-zoom span { display:none }
  .combined .device h2 { font-size:15px }
  .print-badge { padding:4px 6px }
  .combined .temperature { padding-inline:1px }
}
@container (max-width:299px) {
  .combined .summary-values { grid-template-columns:repeat(2,minmax(0,1fr)); grid-auto-flow:row }
  .temperature-heading ha-icon { display:none }
  .combined .measures { grid-auto-flow:row; grid-template-columns:repeat(auto-fit,minmax(min(75px,100%),1fr)) }
}
@container (max-width:279px) {
  .combined .spools { grid-template-columns:repeat(2,minmax(0,1fr)) }
  .combined .spool:nth-child(odd)::before { display:none }
}
@media (pointer:coarse) {
  .combined .camera-zoom,.combined .camera-tools .light { min-height:44px; min-width:44px }
}
`;function Ue(e,t,n){let i=document.createElementNS("http://www.w3.org/2000/svg",t);for(let[a,r]of Object.entries(n))i.setAttribute(a,r);return e.append(i),i}function Tr(e,t){let n=Ue(e,"svg",{class:"reel",viewBox:"0 0 100 100","aria-hidden":!0,focusable:!1}),i=Ue(n,"defs",{});function a(w,_,S=!1){let k="ams-"+t+"-"+w,A=Ue(i,"linearGradient",{id:k,x2:S?0:1,y2:S?1:0});for(let[E,p,j=1]of _)Ue(A,"stop",{offset:E,"stop-color":p,"stop-opacity":j});return"url(#"+k+")"}let r=a("rim",[[0,"#9398a3"],[.22,"#f8f9fc"],[.6,"#e1e3e9"],[1,"#a5a9b5"]]),o=a("face",[[0,"#fafbff"],[.48,"#d7dae3"],[1,"#b8bdca"]],!0),s=a("shade",[[0,"#0a0c1a",.35],[.13,"white",.08],[.26,"white",.38],[.41,"white",0],[.74,"#121426",.1],[1,"#111324",.48]],!0),l=Ue(i,"pattern",{id:"ams-turns-"+t,width:2.7,height:100,patternUnits:"userSpaceOnUse"});Ue(l,"path",{d:"M1 0V100",stroke:"white","stroke-opacity":.32,"stroke-width":.7}),Ue(l,"path",{d:"M2 0V100",stroke:"black","stroke-opacity":.12,"stroke-width":.6});let c=Ue(n,"g",{transform:"rotate(6 50 50)"}),d=(w,_,S,k)=>Ue(c,"ellipse",{cx:w,cy:49,rx:_,ry:S,fill:k});d(25,17,42,r),d(28,16,41,o);let f=14,g=38,m=w=>`M29 ${49-w}H72V${49+w}H29A${w*.38} ${w} 0 0 1 29 ${49-w}Z`;Ue(c,"path",{d:m(f),fill:r});let x=Ue(c,"g",{class:"winding"}),b=["currentColor","url(#ams-turns-"+t+")",s].map(w=>Ue(x,"path",{fill:w}));Ue(c,"path",{class:"unknown-winding",d:"M36 35V63H53V35Z",fill:"currentColor"}),d(71,18,42,r),d(75,17,41,o);for(let w of[29,33,37]){let _=d(75,w*.395,w,"none");_.setAttribute("stroke","#9096a8"),_.setAttribute("stroke-width","1.2"),_.setAttribute("stroke-dasharray","1.3 2.8"),_.setAttribute("opacity",".55")}d(75,8.5,20,r),d(75.5,7.2,17.5,"#737986"),d(77,5.7,16,s);let h,v;return({percent:w,color:_})=>{if(_!==v&&(n.style.color=_||"var(--quiet)",v=_),w!==h&&(h=w,x.setAttribute("visibility",w>0?"visible":"hidden"),w>0)){let S=Math.sqrt(f**2+(g**2-f**2)*w/100),k=m(S);for(let A of b)A.setAttribute("d",k)}}}var Di=new WeakMap,qr=new WeakMap,Cl=new Set(["pause","resume","stop"]),Fr=Object.freeze({}),Dr=new Set(["unknown","unavailable","offline"]),Ir={running:["Impression","Printing"],pause:["En pause","Paused"],prepare:["Préparation","Preparing"],slicing:["Tranchage","Slicing"],init:["Initialisation","Starting"],idle:["Au repos","Idle"],finish:["Terminée","Complete"],failed:["Échec","Failed"],canceled:["Arrêtée","Stopped"],offline:["Hors ligne","Offline"],unavailable:["Indisponible","Unavailable"],unknown:["Inconnu","Unknown"]},Ri={printing:"running",paused:"pause",preparing:"prepare",completed:"finish",finished:"finish",cancelled:"canceled",stopped:"canceled",error:"failed"},El=[["nozzle_entity","Buse","Nozzle","nozzle_target_entity","mdi:printer-3d-nozzle-outline"],["bed_entity","Plateau","Bed","bed_target_entity","mdi:radiator"],["chamber_entity","Enceinte","Chamber","chamber_target_entity","mdi:cube-outline"]],Ml=[["finish","Fin","Finished"],["duration","Durée","Duration"],["weight","Filament prévu","Planned filament"]],Bi=new Set(["running","prepare","slicing","init","pause"]),Or=/^(?:unknown|unavailable|empty|none|\?)$/i,Ll={s:1/60,min:1,h:60,d:1440},In={action:"more-info"},Nl={tap_action:In},Pl={action:"toggle"},Ft=e=>!!e&&!Dr.has(e.state),Zt=e=>!!e&&e!=="none"&&e.action!=="none";function Be(e,t=""){return u("button",("entity-info "+t).trim(),e)}function Qt(e,t){let n=e?.[t];if(n?.platform!=="bambu_lab"||!n.device_id)return Fr;let i=qr.get(e);if(!i){i=new Map;for(let[a,r]of Object.entries(e)){let{device_id:o,platform:s,translation_key:l}=r;if(!o||s!=="bambu_lab")continue;let c=a.startsWith("button.")&&Cl.has(l),d=a.startsWith("image.")&&l==="cover_image";!c&&!d||(i.has(o)||i.set(o,{}),i.get(o)[l]??=a)}qr.set(e,i)}return i.get(n.device_id)??Fr}function Vi(e,t){let n=ee(e?.state),i=Ll[e?.attributes?.unit_of_measurement??"min"];return n===null||n<0||!Number.isFinite(i)?null:Rr(Math.round(n*i),t)}function Rr(e,t){let n=Math.floor(e/60),i=new Intl.NumberFormat(t),a=e%60;return[n&&i.format(n)+" h",(a||!n)&&i.format(a)+" min"].filter(Boolean).join(" ")}function Br(e,t,n){let i=e?.state;if(/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(i))return i;let a=Date.parse(i);if(!Number.isFinite(a))return null;let r=t.locale?.time_zone==="local"?void 0:t.config?.time_zone,o=t.locale?.time_format,s=o==="12"?!0:o==="24"?!1:void 0;return new Intl.DateTimeFormat(n,{hour:s===!1?"2-digit":"numeric",minute:"2-digit",timeZone:r,hour12:s}).format(a)}function $r(e){let t=e?.state;return/^\d{4}-\d{2}-\d{2}[T ]/.test(t)?Date.parse(t):NaN}function jl(e){let t=String(e??"").trim(),n=t.split(/_\d+(?:[.,]\d+)?-\d+(?:[.,]\d+)?mm_/i);if(n.length!==2)return t;let[i,a]=n.map(o=>o.replaceAll("_"," ").trim()),r=a.split(" ")[0];return r&&i.toLowerCase().startsWith(r.toLowerCase()+" ")?a.replace(" - "," · "):t}function Tl(e){let t=e?.attributes;if(!Ft(e))return{kind:"unavailable"};if(t?.empty===!0||e.state.toLowerCase()==="empty")return{kind:"empty"};let n=t?.color,i=/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(n)&&!(n.length===9&&n.endsWith("00"))?n.slice(0,7):null,a=[t?.name,e.state,t?.type].find(g=>typeof g=="string"&&g.trim()&&!Or.test(g.trim()))?.trim()??"?",r=typeof t?.color_name=="string"?t.color_name.trim():"",o=t?.unknown===!0?"?":r&&!Or.test(r)&&!a.toLowerCase().includes(r.toLowerCase())?a+" · "+r:a,s=ee(t?.remain),l=t?.remain_enabled!==!1&&s!==null&&s>=0&&s<=100?s:null,c=ee(t?.remaining_weight_g),d=ee(t?.tray_weight),f=c!==null&&c>=0?c:l!==null&&d>0?d*(l/100):null;return{kind:"spool",material:o,color:i,active:t?.active===!0,percent:l,weight:f}}function ql(e){let t=u("span","device-icon",e),n=J("mdi:printer-3d");t.append(n);let i=Be(t,"model-preview"),a=u("img","",i);a.alt="",a.decoding="async",a.referrerPolicy="no-referrer";let r;function o(s){i.hidden=!s,n.hidden=s}return o(!1),a.addEventListener("load",()=>o(!!r)),a.addEventListener("error",()=>o(!1)),{icon:n,update(s,l,c,d){let f=Ft(s)?ut(s.attributes?.entity_picture):null,g=f?new URL(f):null;g?.origin===location.origin&&g.pathname.startsWith("/api/image_proxy/")&&g.searchParams.set("state",s.state);let m=g?.href;r!==m&&(r=m,o(!1),r?a.src=r:a.removeAttribute("src"));let x=c?"Agrandir l’image du modèle":"Enlarge model image";i.title!==x&&(i.title=x,i.setAttribute("aria-label",x)),d(i,l)}}}function Fl(e,t,n){let i=u("div","camera-frame",t),a=u("button","camera",i),r=u("img","",a);r.alt="",r.decoding="async",r.referrerPolicy="no-referrer";let o=u("span","camera-empty",a);o.append(J("mdi:video-off-outline"));let s=u("span","",o),l=u("div","camera-tools",i),c=u("span","camera-zoom",l);c.setAttribute("aria-hidden","true"),c.append(J("mdi:arrow-expand"));let d=u("span","",c),f,g,m,x,b=!1,h=!1;function v(){L(s,!f||b?x?"Caméra indisponible":"Camera unavailable":x?"Chargement de la caméra…":"Loading camera…")}function w(){if(!f||!h||document.visibilityState==="hidden")return;let k=new URL(f);k.pathname.startsWith("/api/camera_proxy/")&&k.origin===location.origin&&k.searchParams.set("_",Date.now()),r.src=k.href}function _(){clearInterval(g),g=void 0}function S(){_(),w(),h&&f&&n.startsWith("camera.")&&(g=setInterval(w,1e4))}return r.addEventListener("load",()=>{r.hidden=!1,o.hidden=!0}),r.addEventListener("error",()=>{b=!0,r.hidden=!0,o.hidden=!1,v()}),r.hidden=!0,{tools:l,connect(){m||h||(globalThis.IntersectionObserver?(m=new IntersectionObserver(([k])=>{!m||h===k.isIntersecting||(h=k.isIntersecting,S())}),m.observe(a)):(h=!0,S()))},disconnect(){m?.disconnect(),m=void 0,h=!1,_()},update(k,A){x=A;let E=k.states?.[n],p=Ft(E)?ut(E.attributes?.entity_picture):null;f!==p&&(f=p,b=!1,f||(r.removeAttribute("src"),r.hidden=!0,o.hidden=!1),S()),a.disabled=!E;let j=x?"Agrandir la caméra":"Enlarge camera";a.setAttribute("aria-label",j),L(d,x?"Agrandir":"Enlarge"),v(),be(a,k,e,n,{tap_action:In})}}}function Il(e,t,n){let i=u(n?"ha-card":"section","ams",e),a=u("header","ams-header",i);u("h3","",a).append(J(n?"mdi:record-circle-outline":"mdi:printer-3d-nozzle-outline"),"AMS");let o=Be(a,"humidity");n&&o.append(J("mdi:water-outline"));let s=u("span","",o),l=u("ul","spools",i);n&&l.style.setProperty("--trays",Math.min(4,t.length));let c=t.map((d,f)=>{let g=u("li","spool",l),m=Be(g,"spool-info"),x=u("span","spool-heading",m),b=n?null:u("span","swatch",x);b?.setAttribute("aria-hidden","true"),L(u("span","slot",x),`A${f+1}`);let h=n?Tr(x,f):null,v=u("strong","material",x),w=n?u("span","color-name",x):null,_=u("span","spool-amounts",m),S=u("strong","spool-percent",_),k=u("span","spool-weight",_);return{id:d,row:g,button:m,swatch:b,paintSpool:h,material:v,colorName:w,amounts:_,percent:S,weight:k}});return{humidity:o,humidityText:s,rows:c}}function Wr(e,t,n,i,a,r=!1){let o=u("div",r?"layer":"temperature",e),s=Be(o,"label");s.tabIndex=-1;let l=u("div","measure-value",o),c=t?Be(l,"measured"):u("span","measured",l),d=u("span","",c),f=u("small","",c),g=n?Be(l,r?"total":"target"):null,m=g?u("small","",g):null;return{group:o,id:t,targetId:n,fr:i,en:a,layer:r,label:s,measured:c,main:d,unit:f,target:g,targetValue:m}}function Ol(e,t){let n=t.variant==="combined",i=u("style");i.textContent=jr;let a=u("div",n?"printer combined":"printer");e.replaceChildren(i,a);let r=u("ha-card","printer-header",a),o=u("header","device",r),s=u("h2","",o),l=u("span","",s),c=n?u("span","print-badge",s):null,d=Be(c??s,"status");d.setAttribute("aria-live","polite");let f=Be(o,"job"),g=ql(r),m=n?u("progress","progress",r):null;m&&(m.max=100);let x=u("div","summary-values",r),b=Be(c??x,"completion"),h=u("span","label",b),v=u("strong","",b),w=u("span","",v);L(u("small","",v)," %");let _=u("div","schedule",x),S=Be(_,"remaining"),k=u("span","label",S),A=u("strong","",S),E=Be(_,"eta"),p=n?u("span","label",E):null,j=n?u("strong","",E):E,y=t.layer_entity||t.total_layers_entity?Wr(x,t.layer_entity,t.total_layers_entity,"Couche","Layer",!0):null,T=u("div","timings",r),z=Be(T,"stage"),N=Be(T,"elapsed"),M=u("div","print-result",n?x:r),O=Ml.map(([se,F,G])=>{let K=Be(M);return{key:se,fr:F,en:G,row:K,label:u("span","label",K),value:u("strong","result-value",K)}}),B=n?u("ha-card","camera-panel",a):a,ge=t.camera_entity?Fl(e.host,B,t.camera_entity):null,te=u(n?"div":"ha-card","temperatures",B),I=n?null:u("h3","",te),q=u("div","measures",te),re=El.filter(([se])=>t[se]).map(([se,F,G,K,le])=>{let de=Wr(q,t[se],t[K],F,G);if(n){let ye=u("span","temperature-heading");ye.append(J(le),de.label),de.group.prepend(ye)}return de});te.hidden=!re.length,n&&(B.hidden=!ge&&te.hidden),y&&re.push(y);let ne=t.ams_humidity_entity||t.ams_tray_entities?.length?Il(a,t.ams_tray_entities??[],n):null,oe=u("footer","controls",a),xe=[["pause","mdi:pause","Pause","Pause"],["stop","mdi:stop","Arrêter","Stop"],["light","mdi:lightbulb-outline","Lumière","Light"]].map(([se,F,G,K])=>{let le=se==="light"&&ge,de=u("button",`command ${se}`,le?ge.tools:oe),ye=J(F);return de.append(ye),{key:se,button:de,icon:ye,label:u("span","",de),fr:G,en:K}}),ue=t.sections?.length?Tt(u("ha-card","",a),t.sections,In):[];return{config:t,card:a,modelPreview:g,name:l,job:f,status:d,camera:ge,sections:ue,values:x,completion:b,progressLabel:h,percentage:w,remaining:S,combined:n,bar:m,etaLabel:p,etaValue:j,remainingLabel:k,time:A,schedule:_,timings:T,eta:E,elapsed:N,stage:z,result:M,resultRows:O,readingsTitle:I,layer:y,rows:re,ams:ne,controls:oe,actions:xe}}function $l(e,t,n){let i=t.states?.[e.end_time_entity],a=$r(i),r=$r(t.states?.[e.start_time_entity]),o=a<=Date.now(),s=Number.isFinite(a)&&!o?null:Br(i,t,n),l=o&&a>=r?Math.round((a-r)/6e4):null,c=Vi(t.states?.[e.elapsed_time_entity],n);return{finish:[s,e.end_time_entity],duration:[c??(l===null?null:Rr(l,n)),c===null?e.start_time_entity:e.elapsed_time_entity]}}function Wl(e,t,n,i,a,r,o,s){if(r!=="finish"&&!(e.combined&&o)){e.result.hidden=!0;return}let l=Ee(n,t.filament_weight_entity),c=r==="finish"?$l(t,n,i):{};c.weight=[l.numeric?l.text:null,t.filament_weight_entity];for(let{key:d,fr:f,en:g,row:m,label:x,value:b}of e.resultRows){let[h,v]=c[d]??[null];m.hidden=h===null,L(x,a?f:g),L(b,h),s(m,v)}e.result.hidden=e.resultRows.every(({row:d})=>d.hidden)}function Dl(e,t,n,i,a,r,o){let s=!t.entity||r!=="idle"&&!Dr.has(r),l=k=>n.states?.[t[k]],c=ee(l("progress_entity")?.state),d=c===null?null:Math.max(0,Math.min(100,c)),f=Vi(l("remaining_time_entity"),i),g=Br(l("end_time_entity"),n,i),m=Vi(l("elapsed_time_entity"),i),x=!t.entity||Bi.has(r),b=l("stage_entity");Wl(e,t,n,i,a,r,x,o);let h=e.combined?x:s&&e.result.hidden;e.completion.hidden=!h||d===null,e.bar&&(e.bar.hidden=e.completion.hidden,e.bar.setAttribute("aria-label",a?"Progression":"Progress"),!e.bar.hidden&&e.bar.getAttribute("value")!==String(d)&&(e.bar.value=d)),e.remaining.hidden=!h||f===null||!x,e.eta.hidden=!h||!g||!x||r==="pause",e.schedule.hidden=e.remaining.hidden&&e.eta.hidden,e.layer&&(e.layer.group.hidden=!s),e.values.hidden=(e.combined?e.result.hidden:e.completion.hidden)&&e.schedule.hidden&&(!e.layer||e.layer.group.hidden),e.elapsed.hidden=!h||m===null;let v=Ft(b)?qe(n,t.stage_entity):"",w=b?.state?.toLowerCase(),_=v===e.status.textContent||(Ri[w]??w)===r;e.stage.hidden=!h||!x||!v||_,e.timings.hidden=e.elapsed.hidden&&e.stage.hidden,L(e.progressLabel,a?"Progression":"Progress"),L(e.remainingLabel,a?e.combined?"Temps restant":"Restant":"Remaining");let S="";d!==null&&(S=d===c?Ee(n,t.progress_entity).value:We(n,d,t.progress_entity)),L(e.percentage,S),L(e.time,f),e.etaLabel&&L(e.etaLabel,a?"Fin prévue":"ETA"),L(e.etaValue,e.combined?g:(a?"Fin à ":"Ends at ")+(g??"")),L(e.elapsed,(a?"Écoulé ":"Elapsed ")+(m??"")),L(e.stage,v),o(e.completion,t.progress_entity),o(e.remaining,t.remaining_time_entity),o(e.eta,t.end_time_entity),o(e.elapsed,t.elapsed_time_entity),o(e.stage,t.stage_entity)}function Rl(e,t,n,i,a,r){let o=n.states?.[t.light_entity],s=r==="pause",l=Qt(n.entities,t.entity),c=m=>t[`${m}_action`]??(l[m]?{action:"perform-action",perform_action:"button.press",target:{entity_id:l[m]}}:void 0),d=c("pause"),f=c("resume"),g=c("stop");typeof g=="string"&&(g={action:g}),Zt(g)&&g.confirmation==null&&(g={...g,confirmation:{text:a?"Arrêter cette impression ?":"Stop this print?"}});for(let{key:m,button:x,icon:b,label:h,fr:v,en:w}of e.actions){let _=m==="pause",S=m==="light",k=_&&s?"resume":m,A=_?s?f:d:S?Pl:g;x.hidden=_?!Zt(d)&&!Zt(f):S?!t.light_entity:!Zt(g);let E=r==="running"||s||!_&&r==="prepare";e.combined&&!S&&!E&&(x.hidden=!0);let p=t[`${k}_action`]==null&&l[k],j=p?n.states?.[p]?.state:void 0;if(x.disabled=S?!Ft(o):!Zt(A)||!E||!!p&&(!j||j==="unavailable"),S){let y=o?.state==="on";x.setAttribute("aria-pressed",String(y)),x.setAttribute("aria-label",a?v:w),x.title=a?v:w,b.icon=y?"mdi:lightbulb-on":"mdi:lightbulb-outline"}_&&(b.icon=s?"mdi:play":"mdi:pause"),L(h,_&&s?a?"Reprendre":"Resume":a?v:w),be(x,n,i,S?t.light_entity:t.entity,S?{tap_action:A,hold_action:In}:{tap_action:A})}e.controls.hidden=e.actions.every(({button:m})=>m.hidden||m.parentElement!==e.controls)}function Vr(e,t,n,i){let a=Di.get(e);(!a||a.config!==i)&&(a?.camera?.disconnect(),a=Ol(e,i),Di.set(e,a));let r=n.locale?.language||n.language||"en",o=(n.language||r).startsWith("fr"),s=(m,x)=>{x&&be(m,n,e.host,x,Nl)},l=n.states?.[t.entity]?.state?.toLowerCase()??"unavailable",c=Object.hasOwn(Ri,l)?Ri[l]:l,d=n.states?.[t.job_entity];L(a.name,t.name||(o?"Imprimante 3D":"3D printer"));let f=Qt(n.entities,t.entity).cover_image;a.modelPreview.icon.icon=t.icon||"mdi:printer-3d",a.modelPreview.update(c==="idle"?void 0:n.states?.[f],f,o,s),a.job.hidden=!Ft(d)||c==="idle",L(a.job,a.combined?jl(d?.state):d?.state),a.combined&&(a.job.title=d?.state??""),a.card.dataset.status=c,a.status.hidden=!t.entity;let g=Object.hasOwn(Ir,c)&&Ir[c][o?0:1];L(a.status,a.combined&&c==="running"?o?"En cours":"Printing":g||qe(n,t.entity)),s(a.status,t.entity),s(a.job,t.job_entity),a.camera?.connect(),a.camera?.update(n,o),Dl(a,t,n,r,o,c,s),a.readingsTitle&&L(a.readingsTitle,o?"Températures":"Temperatures");for(let m of a.rows){let x=a.combined&&m.layer?o?"Couches":"Layers":o?m.fr:m.en;L(m.label,x);let b=Ee(n,m.id),h=b.numeric?b.value:"—",v=!m.layer&&b.unit?" "+b.unit:"";if(L(m.main,h),L(m.unit,v),m.id&&m.measured.setAttribute("aria-label",x+" "+h+v),s(m.label,m.id??m.targetId),s(m.measured,m.id),m.target){let w=Ee(n,m.targetId),_=ee(n.states?.[m.targetId]?.state),S=!m.layer&&_===(w.unit==="°F"?32:0),k=!Bi.has(c)||S&&m.targetId===t.chamber_target_entity;m.target.hidden=!m.layer&&(!w.numeric||!a.combined&&k);let A=m.layer?w.value:w.text;if(a.combined&&!m.layer){S&&(A=o?"Arrêt":"Off");let E=w.numeric&&!S&&!!v&&b.unit===w.unit;m.group.toggleAttribute("data-shared-unit",E),m.group.toggleAttribute("data-long-values",E&&h.length+w.value.length>6)}if(!m.target.hidden){let E=m.layer?o?"Nombre total de couches":"Total layers":x+" · "+(o?"Cible":"Target");L(m.targetValue," / "+A),m.target.setAttribute("aria-label",E+" "+A),m.layer||(m.target.title=(o?"Cible ":"Target ")+A),s(m.target,m.targetId)}}}if(a.ams){let m=Ee(n,t.ams_humidity_entity);a.ams.humidity.hidden=!t.ams_humidity_entity||!m.numeric,L(a.ams.humidityText,(o?"Humidité ":"Humidity ")+m.text),s(a.ams.humidity,t.ams_humidity_entity);let x=Te(n,0);for(let b of a.ams.rows){let h=Tl(n.states?.[b.id]),v=h.active&&Bi.has(c);b.row.dataset.kind=h.kind,b.row.toggleAttribute("data-active",!!v);let w=h.kind==="empty"?o?"Vide":"Empty":h.material||"—";if(b.paintSpool){b.paintSpool(h);let[_,...S]=w.replace(/^Bambu(?: Lab)?\s+/i,"").split(" · ");L(b.material,_),L(b.colorName,S.join(" · ")),b.button.title=w,b.button.setAttribute("aria-current",v?"true":"false"),b.row.toggleAttribute("data-low",h.percent!=null&&h.percent<=5),b.row.toggleAttribute("data-unknown",h.kind==="spool"&&h.percent==null)}else b.swatch.style.setProperty("--spool",h.color??""),L(b.material,w);b.percent.hidden=h.percent==null,b.weight.hidden=h.weight==null,b.amounts.hidden=b.percent.hidden&&b.weight.hidden,b.percent.hidden||L(b.percent,x.format(h.percent)+" %"),b.weight.hidden||L(b.weight,x.format(h.weight)+" g"),s(b.button,b.id)}}Rl(a,t,n,e.host,o,c),qt(a.sections,t,n,e.host)}function Hr(e){Di.get(e)?.camera?.disconnect()}var Bl=kt+jt+`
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
`,Kr=new WeakMap,Hi=e=>e&&(e.action??e)!=="none";function Ur(e,t){if(Hi(t))return u("button","measure-action",e)}function Jr(e,t,n,i,a,r,o){e&&(e.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),be(e,t,n,i,{tap_action:a}))}function Vl(e,t){let n=u("style");n.textContent=Bl;let i=u("ha-card");i.classList.toggle("side-sections",t.sections_position==="side"&&!!t.sections?.length),e.replaceChildren(n,i);let a=u("div","heading",i),r=[t.tap_action,t.hold_action,t.double_tap_action].some(Hi),o=u(r?"button":"div","identity",a),s=u("span","icon",o),l=J("mdi:gauge");s.append(l);let c=u("span",null,o),d=u("span","name",c),f=u("span","subtitle",c),g=u(Hi(t.badge?.tap_action)?"button":"span","badge",a),m=u("div","gauge-area",i),x=u("div","gauge",m),b=Ur(m,t.value_tap_action),h=u("div","face",x),{paintDial:v}=_t(h),w=u("div","reading",h),_=u("span","label",w),S=u("div","number",w),k=u("span",null,S),A=u("span","unit",S),E=u("div","bounds",x),p=u("span",null,E),j=u("span",null,E),y=u("dl","measurements",i),T=(t.information??[]).map(N=>{let M=u("div",null,y),O=u("dt","measurement-name",M),B=u("dd","measurement-value",M);return{description:O,value:u("span",null,B),unit:u("span","unit",B),action:Ur(M,N.tap_action)}});y.hidden=!T.length;let z=Tt(i,t.sections??[]);return{config:t,card:i,heading:a,identity:o,icon:s,glyph:l,name:d,subtitle:f,badge:g,gauge:x,paintDial:v,label:_,value:k,unit:A,lower:p,upper:j,gaugeAction:b,measurements:T,sections:z}}function Gr(e,t,n){let i=Ee(t,n.entity,n.attribute);L(e.value,i.numeric?i.value:"—");let a=i.numeric?n.unit??i.unit:"";return L(e.unit,a),a}function Xr(e,t,n,i){let a=Kr.get(e);(!a||a.config!==i)&&(a=Vl(e,i),Kr.set(e,a));let r=n.states[t.entity],o=r?.attributes.friendly_name??t.entity,s=(n.language||n.locale?.language||"").startsWith("fr"),l=t.name||o||(s?"Jauge":"Gauge"),c=t.label||o||l;a.card.style.setProperty("--tone",me(t.color)),a.glyph.icon=t.icon||r?.attributes.icon||"mdi:gauge",L(a.name,l),a.name.hidden=t.show_name===!1,L(a.subtitle,t.subtitle),a.subtitle.hidden=!t.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let d=Ae(n,t);d&&a.icon.append(d),a.icon.hidden=t.show_name===!1&&!d,a.identity.hidden=a.name.hidden&&a.subtitle.hidden&&a.icon.hidden,a.identity.localName==="button"&&be(a.identity,n,e.host,t.entity,t);let f=t.badge,g=f?.name||(f?.entity?qe(n,f.entity):"");L(a.badge,g),a.badge.hidden=!g,a.heading.hidden=a.identity.hidden&&a.badge.hidden,a.badge.style.setProperty("--badge-tone",me(f?.color,"var(--quiet)")),a.badge.localName==="button"&&be(a.badge,n,e.host,f.entity??t.entity,f);let{min:m=0,max:x=100}=t,b=t.attribute?r?.attributes[t.attribute]:r?.state,h=ee(b),v=h===null?null:Math.max(0,Math.min(1,(h-m)/(x-m)));a.paintDial(v||null),L(a.label,c);let w=Gr(a,n,t),_=[a.value.textContent,w].filter(Boolean).join(" ");Jr(a.gaugeAction,n,e.host,t.entity,t.value_tap_action,c,_);let S=t.unit??(t.attribute?"":r?.attributes.unit_of_measurement??""),k=Te(n,6),A=E=>[k.format(E),S].filter(Boolean).join(" ");if(L(a.lower,A(m)),L(a.upper,A(x)),h===null)for(let E of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(E);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",m),a.gauge.setAttribute("aria-valuemax",x),a.gauge.setAttribute("aria-valuenow",Math.max(m,Math.min(x,h))),a.gauge.setAttribute("aria-valuetext",_);a.measurements.forEach((E,p)=>{let j=t.information[p],y=j.name||n.states[j.entity]?.attributes.friendly_name||j.entity;L(E.description,y);let T=Gr(E,n,j),z=[E.value.textContent,T].filter(Boolean).join(" ");Jr(E.action,n,e.host,j.entity,j.tap_action,y,z)}),qt(a.sections,t,n,e.host)}var Hl=jt+`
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
`,Yr=new WeakMap,Zr="mdi:format-list-bulleted";function Kl(e,t){let n=u("style");n.textContent=Hl;let i=u("ha-card");e.replaceChildren(n,i);let a=u("header","details-heading",i);a.hidden=t.show_name===!1,i.classList.toggle("headingless-details",a.hidden);let r=u("span","details-icon",a),o=J(Zr);r.append(o);let s=u("h2","details-name",a),l=Tt(i,t.sections??[]);return{config:t,card:i,icon:r,glyph:o,name:s,sections:l}}function Qr(e,t,n,i){let a=Yr.get(e);(!a||a.config!==i)&&(a=Kl(e,i),Yr.set(e,a));let r=(n.language||n.locale?.language||"").startsWith("fr");L(a.name,t.name||(r?"Détails":"Details")),a.glyph.icon=t.icon||Zr,a.card.style.setProperty("--tone",me(t.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let o=Ae(n,t);o&&a.icon.append(o),qt(a.sections,t,n,e.host)}var Ul=`
:host { display:block; min-width:0; height:100% }
* { box-sizing:border-box }
ha-card {
  --radius:${H.radius};
  --square-surface:${H.background};
  display:block; position:relative; isolation:isolate; height:100%; min-height:120px;
  background:var(--square-surface); color:var(--primary-text-color);
  border:${H.border};
  border-radius:var(--radius);
  box-shadow:${H.shadow};
  font-family:${H.fontFamily};
}
ha-card.tint { background:color-mix(in srgb,var(--dp-accent) 16%,var(--square-surface)) }
button { margin:0; padding:0; border:0; font:inherit; color:inherit; background:none; cursor:pointer; text-align:start; touch-action:manipulation }
button:focus-visible { outline:2px solid var(--primary-color,#03a9f4); outline-offset:-2px }
.surface { position:absolute; inset:0; width:100%; height:100%; border-radius:max(0px,calc(var(--radius) - 1px)) }
@media (hover:hover) { .square:not(.no-hover) .surface:hover { background:color-mix(in srgb,currentColor calc(${H.hoverOpacity} * 100%),transparent) } }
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
`,eo=new WeakMap;function Oe(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function Jl(e){let t=eo.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=Ul;let i=Oe("ha-card","square"),a=Oe("button","surface"),r=Oe("div","body"),o=Oe("span","main-icon"),s=Oe("div","title"),l=Oe("button","value"),c=Oe("span","number"),d=Oe("span","unit");l.append(c,d);let f=Oe("button","secondary"),g=Oe("span","art");g.setAttribute("aria-hidden","true");let m=Oe("div","footer"),x=Oe("div","buttons"),b=Oe("span","alert");m.append(f,x),r.append(o,s,l,g,m),i.append(a,r,b),e.replaceChildren(n,i);let h={card:i,body:r,surface:a,icon:o,title:s,value:l,number:c,unit:d,secondary:f,art:g,buttons:x,alert:b,subViews:new Map};return eo.set(e,h),h}function Gl(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function Xl(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function Yl(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function Zl(e,t,n,i){let{buttons:a,card:r,subViews:o}=e,s=Gl(n),l=s.filter(m=>He(i,m.visibility,m.entity)),c=new Set(l.map(m=>m.index));for(let[m,x]of o)c.has(m)||(x.element.remove(),o.delete(m));let d=null;for(let m of l){let x=o.get(m.index);if(!x){let j=Oe("button","sub"),y=Oe("span","sub-icon"),T=Oe("span","sub-label"),z=Oe("span","sub-alert");j.append(y,T,z),x={element:j,icon:y,label:T,badge:z},o.set(m.index,x)}let{element:b,icon:h,label:v,badge:w}=x;b.dataset.position=String(m.index+1),b.dataset.pinIndex=String(m.index+1),(b.previousElementSibling!==d||b.parentNode!==a)&&a.insertBefore(b,d?d.nextElementSibling:a.firstElementChild),d=b;let _=i.states?.[m.entity],S=m.type==="switch",k=m.name??_?.attributes?.friendly_name??m.entity??"",A=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&A.push(k),(m.show_state||m.attribute)&&A.push(rt(i,m.entity,m));let E=A.join(" · ");L(v,E),v.hidden=!E||S,b.setAttribute("aria-label",[k,...A.filter(j=>j!==k)].filter(Boolean).join(" · ")),b.title=b.getAttribute("aria-label"),b.classList.toggle("switch",S),S?(b.setAttribute("role","switch"),b.setAttribute("aria-checked",["on","locked","open"].includes(_?.state)?"true":"false")):(b.removeAttribute("role"),b.removeAttribute("aria-checked")),h.hidden=m.show_icon===!1||S,h.hidden||Re(h,i,m.entity,{icon:m.icon}),Ve(b,{...m,color:m.color??n.color},i,m.entity);let p=Ae(i,n,m.entity?[m.entity]:[]);w.replaceChildren(...p?[p]:[]),be(b,i,t.host,m.entity,Yl(m))}a.toggleAttribute("hidden",l.length===0);let f=n.controls==="measure",g=Xl(n,s);a.classList.toggle("measure",f),a.classList.toggle("corner",g),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",g&&l.length>0)}var to={tap_action:{action:"more-info"}};function no(e,t,n){let i=Jl(e),{card:a,surface:r,icon:o,title:s,value:l,number:c,unit:d,secondary:f,art:g,alert:m}=i,x=t.entity,b=n.states?.[x],h=t.name??b?.attributes?.friendly_name??x??"",v=Je(n,t.secondary,x),w=v.text.trim()!=="",_=t.state==null?Ee(n,x,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},S=_.unit,k=t.illustration||t.image,A=!1;if(k){let O=Re(g,n,x,t);A=!!O&&(O.localName==="img"||!!O.querySelector("img"))}g.toggleAttribute("hidden",!A),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!k),o.hidden||(Re(o,n,x,{icon:t.icon}),Ve(o,t,n,x)),a.classList.toggle("no-icon",o.hidden),a.classList.toggle("illustrated",A),a.classList.toggle("art-centered",A&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let E=ee(t.progress_max);a.toggleAttribute("data-progress",E>0),E>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(ee(b?.state)??0)*100/E))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0);let p=t.auto_height===!0&&!A&&t.controls!=="measure",j=p&&!o.hidden&&t.icon_position==="bottom_right";a.classList.toggle("compact-header",p&&!j&&t.compact_header===!0),a.classList.toggle("icon-bottom-right",j),a.classList.toggle("value-right",t.value_alignment==="right"),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!w&&!t.auto_height&&!A&&t.controls!=="measure"),a.style.setProperty("--dp-accent",me(t.color));let y=me(t.border_color,"");a.style.boxShadow=y?"inset 0 0 0 2px "+y:"",L(s,h),s.toggleAttribute("hidden",t.show_name===!1),s.title!==h&&(s.title=h),L(c,_.value),L(d,S),l.classList.toggle("textual",j&&!_.numeric),l.toggleAttribute("hidden",t.show_state===!1||_.value==="");let T=[_.value,S].filter(Boolean).join(" ");l.title!==T&&(l.title=T);let z=[h,T].filter(Boolean).join(" · ");l.ariaLabel!==z&&(l.ariaLabel=z),l.disabled=t.card_only_action===!0,be(l,n,e.host,x,to),f.toggleAttribute("hidden",!w),pt(f,v.text,t.secondary_bold===!0),f.title!==v.text&&(f.title=v.text),f.toggleAttribute("disabled",!v.entity||t.card_only_action===!0),f.style.pointerEvents=v.entity?"":"none",v.entity&&be(f,n,e.host,v.entity,to),r.ariaLabel!==h&&(r.ariaLabel=h),be(r,n,e.host,x,t),Zl(i,e,t,n);let N=ze(t),M=Ae(n,t,N);m.classList.toggle("on-icon",!o.hidden),m.replaceChildren(...M?[M]:[]),je(a,n,t,N)}var On=new WeakMap,Ge={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},$n=new Set(["off","standby"]),oo=new Set(["switch","light","input_boolean","fan","remote"]),io={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},Ql=`
:host {display:block;min-width:0;-webkit-tap-highlight-color:transparent}
:host([hidden]),[hidden] {display:none!important}
* {box-sizing:border-box}
.carousel {container-type:inline-size;display:flex;align-items:center;gap:3px;height:52px;color:var(--primary-text-color);font-family:${H.fontFamily}}
.rail {display:flex;gap:7px;min-width:0;flex:1;height:52px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;scroll-snap-type:x mandatory;overscroll-behavior-inline:contain}
.rail::-webkit-scrollbar {display:none}
.activity,.empty {height:52px;min-width:0;display:flex;gap:5px;align-items:center;padding:2px 6px;border-radius:${H.radius};background:${H.background};border:${H.border};box-shadow:${H.shadow};scroll-snap-align:start}
.rail>.activity {flex:0 0 auto;width:max-content;max-width:100%}
@media (hover:hover) {
  .activity:hover {
    --activity-hover-tint:color-mix(in srgb,currentColor calc(${H.hoverOpacity}*100%),transparent);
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
.rail {border-radius:${H.radius}}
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
`;function Wn(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function lt(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function ec(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(oo.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&lt(t,Ge.volume)?"volume":["tv","projector"].includes(i)&&lt(t,Ge.turn_on|Ge.turn_off)?"power":lt(t,Ge.play|Ge.pause)?"play_pause":lt(t,Ge.volume)?"volume":lt(t,Ge.turn_on|Ge.turn_off)?"power":"none"}function so(e,t,n){if(!Wn(t))return;let i=e.entity.split(".")[0],a=$n.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(oo.has(i)||i==="media_player"&&lt(t,Ge[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&lt(t,Ge.volume))return"media_player.volume_set";if(n==="play_pause"){let r=Ht(t.state);if(lt(t,r?Ge.pause:Ge.play))return r?"media_player.media_pause":"media_player.media_play"}}}function lo(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!Wn(t)||$n.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:un(t)}function tc(e,t,n,i,a=lo(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Je(e,t.secondary,t.entity).text;if(!Wn(n))return qe(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!$n.has(n.state)&&r.media_title?a?r.media_title+" · "+Qe(a.position):r.media_title:qe(e,t.entity)}function co(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=lo(n,i,a);r?.ticking?e.stopPlayback??=pn(e.el,()=>co(e)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null);let o=tc(t,n,i,a,null),s=r?" · "+Qe(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),d=" · "+Qe(c);e.clock.dataset.reserve!==d&&(e.clock.dataset.reserve=d)}L(e.detailLabel,o),L(e.clockValue,s);let l=[e.name.textContent,o+s].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}var Ki=e=>e==null||e==="none"||e.action==="none";function ao(e,t){let{current:n,host:i}=e,a=so(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),we(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function nc(e){let t=u("article","activity"),n=u("button","main"),i=u("span","art"),a=u("span","copy"),r=u("span","name"),o=u("span","detail"),s=u("span","detail-label",o),l=u("span","detail-clock",o),c=u("span","clock-value",l);a.append(r,o),n.append(i,a);let d=u("button","command"),f=J("mdi:power");d.append(f);let g=u("label","volume"),m=u("input","level"),x=u("output","percentage");m.type="range",m.min=0,m.max=100,m.step=1,x.setAttribute("aria-hidden","true"),g.append(m,x),t.append(n,d,g);let b={el:t,host:e,main:n,art:i,name:r,detail:o,detailLabel:s,clock:l,clockValue:c,command:d,glyph:f,volume:g,input:m,output:x};d.addEventListener("click",()=>ao(b)),m.addEventListener("pointerdown",()=>{clearTimeout(b.reconcile),b.dragging=!0});for(let h of["pointerup","pointercancel","lostpointercapture","blur"])m.addEventListener(h,()=>{b.dragging=!1});return m.addEventListener("input",()=>{x.textContent=m.value+" %"}),m.addEventListener("change",()=>{ao(b,Number(m.value)),clearTimeout(b.reconcile),b.reconcile=setTimeout(()=>{!b.dragging&&b.el.isConnected&&b.serverLevel!=null&&(m.value=String(b.serverLevel),x.textContent=b.serverLevel+" %")},2e3)}),b}function ic(e,t,n,i,a){let r=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&r&&r.connection===i.connection&&xt(r,i)&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(g=>r.states?.[g]===i.states?.[g])&&e.alertSensors.every(g=>r.states?.[g]===i.states?.[g]))return;let s=i.states?.[t.entity],l=ec(t,s);e.current={hass:i,item:t,entity:s,mode:l};let c=t.name??s?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,co(e),e.main.disabled=t.tap_action!=null&&Ki(t.tap_action)&&Ki(t.hold_action)&&Ki(t.double_tap_action),be(e.main,i,e.host,t.entity,t),Re(e.art,i,t.entity,t),o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:Rt(n.alert_manager,t.alert_manager)},e.alertSensors=ln(e.policy),e.ids=ze(t));let d=e.alertSensors.map(g=>i.states?.[g]);if(o||e.lang!==a||d.some((g,m)=>e.sources[m]!==g)){let g=Ae(i,e.policy,e.ids);e.badge?.remove(),g&&e.art.append(g),e.badge=g,e.sources=d,e.lang=a,je(e.el,i,e.policy,e.ids)}let f=so(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let g=Ht(s?.state),m=Wn(s)&&!$n.has(s.state);e.glyph.icon=l==="power"?"mdi:power":g?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!f;let x=l==="power"?a[m?5:4]:a[g?7:6];e.command.title=x+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(m)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let g=s?.attributes?.volume_level,m=typeof g=="number"&&Number.isFinite(g),x=m?Math.round(Math.max(0,Math.min(1,g))*100):null;e.input.disabled=!f||!m,e.input.setAttribute("aria-label",a[8]+" · "+c);let b=x!==e.serverLevel;e.serverLevel=x,!e.dragging&&b&&(e.input.value=String(x??0),e.output.textContent=m?x+" %":"—")}}function Ui(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function ro(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),o=t>0?r.find(s=>s>1):r.findLast(s=>s<-1);n.scrollBy({left:(o??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function ac(e){let t=document.createElement("style");t.textContent=Ql;let n=u("div","carousel"),i=u("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=u("button","step"),r=u("button","step"),o=u("div","empty");a.append(J("mdi:chevron-left")),r.append(J("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,o),e.replaceChildren(t,n);let s={root:e,frame:n,rail:i,prev:a,next:r,empty:o,rows:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),s.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",s.onTab,!0),a.addEventListener("click",()=>ro(s,-1)),r.addEventListener("click",()=>ro(s,1)),i.addEventListener("scroll",()=>Ui(s),{passive:!0}),s.observer=new ResizeObserver(()=>{s.navigationFrame=requestAnimationFrame(()=>Ui(s))}),s.observer.observe(i),On.set(e,s),s}function uo(e){let t=On.get(e);if(t){On.delete(e),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0);for(let n of t.rows.values())clearTimeout(n.reconcile),n.stopPlayback?.();mt(t,!0)}}function po(e,t,n){let i=On.get(e)??ac(e),a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=io[a]??io.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let o=new Map;for(let[c,d]of(t.items??[]).entries())typeof d?.entity=="string"&&He(n,d.visibility,d.entity)&&o.set(c,d);for(let[c,d]of i.rows)o.has(c)||(clearTimeout(d.reconcile),d.stopPlayback?.(),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let s=null;for(let[c,d]of o){let f=i.rows.get(c);f||(f=nc(e.host),f.el.dataset.pinIndex=String(c+1),i.rows.set(c,f),i.observer.observe(f.el),i.rail.insertBefore(f.el,s?s.nextElementSibling:i.rail.firstElementChild)),ic(f,d,t,n,r),s=f.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=r[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;mt(i,!l),Ui(i)}var rc=new Set(["color","icon_color","background","icon"]);function mo(e,t,n){if(!e?.states||!n&&!e.entity)return null;let i=new Map;for(let[a,r]of Object.entries(e.states)){if(!r||typeof r!="object")continue;let o=Object.entries(r).filter(([s,l])=>rc.has(s)&&typeof l=="string");o.length&&i.set(a,Object.fromEntries(o))}return i.size?{entity:e.entity||n,path:t,states:i}:null}function fo(e,t){let n=!1;for(let i of e){let a=t.states[i.entity]?.state??"unknown",r=i.states.get(a);r!==i.selected&&(i.selected=r,n=!0)}return n}function go(e,t){for(let{path:n,selected:i}of t)i&&Object.assign(n.reduce((a,r)=>a[r],e),i)}var ho=new WeakMap,Dn=new WeakMap,oc=6e4,sc=1024,lc=new Set(["tap_action","hold_action","double_tap_action","pause_action","resume_action","stop_action","visibility","alert_manager","pin","reactions"]),cc=e=>typeof e=="string"&&/{[{%#]/.test(e);function xo(e,t){let n=at(e)==="flow",i=[];function a(r,o,s){if(cc(r))i.push({path:o,template:r,entity:s});else if(r&&typeof r=="object"){let l=n&&o.at(-2)==="slots"?r.primary:null,c=typeof l=="string"&&l.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],d=r.entity||c||s;if(t&&r.state_styles){let f=mo(r.state_styles,o,d);f&&t.push(f)}for(let[f,g]of Object.entries(r))f!=="entity"&&f!=="state_styles"&&!lc.has(f)&&a(g,[...o,f],d)}}return a(e,[],e.entity),i}function bo(e,t,n,i=""){let a=ho.get(e);a||ho.set(e,a=new Map);let r=JSON.stringify([t.template,t.entity||"",i]),o=a.get(r);if(!o){let s=Dn.get(e)?.get(r);Dn.get(e)?.delete(r),o={listeners:new Set,value:s?.expires>Date.now()?s.value:""},a.set(r,o);let l={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(l.variables={entity:t.entity,config:{entity:t.entity}}),o.subscription=Promise.resolve().then(()=>e.subscribeMessage(c=>{if(!o.listeners.size)return;o.received=!c.error;let d=c.error?"":c.result??"";if(d!==o.value){o.value=d;for(let f of o.listeners)f(d)}},l)).catch(()=>{})}return o.listeners.add(n),(o.received||o.value!=="")&&n(o.value),()=>{if(o.listeners.delete(n),!o.listeners.size){if(a.delete(r),o.received){let s=Dn.get(e);s||Dn.set(e,s=new Map),s.set(r,{value:o.value,expires:Date.now()+oc}),s.size>sc&&s.delete(s.keys().next().value)}o.subscription.then(s=>s?.()).catch(()=>{})}}}function yo(e,t,n,i,a){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),o=[],s=[];for(let l of t){let c=l.path.slice(0,-1).reduce((x,b)=>x[b],r),d=l.path.at(-1),f=[...new Set(Array.from(l.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),x=>x[1]||x[2]))],g=["secondary","value_secondary"].includes(d)&&f.length===1;if(c[d]=g?{text:"",entity:f[0]}:"",!n?.subscribeMessage)continue;let m=x=>{(g?c[d].text:c[d])!==x&&(c[d]=g?{text:x,entity:f[0]}:x,i())};if(/\b(?:rounded|with_unit)\s*=\s*(?:true|True)\b/.test(l.template)){let x=ze({entity:l.entity,template:l.template}),b,h,v=w=>{let _=JSON.stringify(x.map(S=>w?.[S]?.display_precision));b!==_&&(b=_,h?.(),h=bo(n,l,m,_))};v(a),s.push(v),o.push(()=>h())}else o.push(bo(n,l,m))}return{config:r,refreshPrecision:s.length?l=>s.forEach(c=>c(l)):void 0,dispose(){for(let l of o)l()}}}var vo=`
:host {display:block;min-width:0}
*,*::before,*::after {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --surface:${H.background};
  display:block;color:var(--primary-text-color);background:none;border:0;box-shadow:none;
  font-family:${H.fontFamily};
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
${yt}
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
  --radius:${H.radius};--rim:color-mix(in srgb,var(--surface) 90%,#fff);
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
.tile-buttons .item { height:48px;min-width:48px;border-radius:${H.radius} }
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

`;var Rn=new WeakMap,Ji=new WeakMap,wo={action:"none"},_o={action:"more-info"};function dc(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function uc(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function pc(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[o,s]of e.entries()){let l=uc(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return o;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=o)}return r}function Xi(e){return((at(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?_o:wo)}))}function mc(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function Gi(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=t.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,a+o+12-l)}let r=Ji.get(t);if(!r&&i){let o=u("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:o,bars:new Map},Ji.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),Ji.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function ko(e){if(!e.visible)return;let t=pc(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function fc(e){let t=()=>ko(e),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,t);let{panel:i,page:a}=mc(e.root.host);e.page=a;let r=()=>{if(i){let o=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",o.left+"px"),e.card.style.setProperty("--panel-width",o.width+"px")}Gi(e)};e.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,t);a&&window.removeEventListener("resize",r),e.floating=!1,Gi(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function gc(e,t,n){let i=u("style");i.textContent=vo;let a=t==="navigation",r=u("ha-card",a?"structure-nav":"structure-header"),o=u(a?"nav":"div",a?"":n,r),s={root:e,card:r,frame:o,rows:[],layout:t,variant:n};if(!a){let l=u(n==="section"?"h2":"h1","heading",o);s.heading=u("button","",l),s.headingArt=u("span","glyph",s.heading),s.headingText=u("span","label",s.heading),s.headingAlert=u("span","status",s.heading)}return s.group=u("div","group",o),a&&(s.empty=u("span","empty",o)),e.replaceChildren(i,r),Rn.set(e,s),a&&fc(s),s}function hc(e){let t=u("button","item",e.group),n=u("span","glyph",t),i=u("span","caption",t),a=u("span","status",t);return{control:t,art:n,caption:i,badge:a}}function bc(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=ot(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function zo(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,o=i.show_icon!==!1&&!!(r||n);e.hidden=!o,o&&Re(e,t,n,{icon:r})}function Ao(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&Ae(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function xc(e,t,n,i,a){let{hass:r,root:o,config:s}=e,l=n.entity,c=r.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";bc(e,t,d),t.item=n,t.control.dataset.pinIndex=String(a+1);let f=t.selector?.el||t.control;f.dataset.classes=n.css_class||"",n.feedback_color?f.style.setProperty("--feedback-color",me(n.feedback_color)):f.style.removeProperty("--feedback-color");for(let h of["start","end"]){let v=n["badge_"+h];v!==void 0&&String(v).trim()?f.setAttribute("data-badge-"+h,String(v).trim()):f.removeAttribute("data-badge-"+h),f.style.setProperty("--badge-"+h,me(n["badge_"+h+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let h=Date.parse(r.states?.[n.feedback_entity]?.state),v=h+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let w=Number.isFinite(h)&&h<=Date.now()&&v>0;f.toggleAttribute("data-feedback",w),w&&(t.feedbackTimer=setTimeout(()=>f.removeAttribute("data-feedback"),v))}else f.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let g=n.name??c?.attributes?.friendly_name??"",m=n.show_state||n.attribute||d?rt(r,l,n):"",x=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?g:"",m].filter(Boolean).join(" · ");L(t.caption,x),t.caption.hidden=!x;let b=[g||(i?n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",b),t.control.title=b,zo(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),d&&t.selector.update(r,l,b),!i){Ve(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let h=n.color_thresholds?t.art.style.color:me(n.background||n.color,"");f.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:h?`color-mix(in srgb, ${h} 16%, var(--surface))`:"",f.style.opacity=n.opacity==null?"":String(dc(n.opacity,1,0,1))}d||(be(t.control,r,o.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),Ao(t.badge,r,Rt(s.alert_manager,n.alert_manager),l)}function yc(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=Xi(n),e.itemsConfig=n);let r=e.items,o=[];for(r.forEach((s,l)=>{let c=e.rows[l]??(e.rows[l]=hc(e)),d=He(t,s.visibility,s.entity||n.entity);d&&xc(e,c,s,a,l),(c.selector?.el||c.control).hidden=!d,d&&o.push({...s,index:l})});e.rows.length>r.length;){let s=e.rows.pop();clearTimeout(s.feedbackTimer),(s.selector?.el||s.control).remove()}if(e.group.hidden=!o.length,e.visible=o,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let s=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",s),i.hidden=!o.length&&!s,e.empty.hidden=!!o.length,!o.length&&s&&L(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let l=!s&&!i.hidden;e.floating!==l&&(e.floating=l,Gi(e)),ko(e)}else{let s=n.entity,l=n.name??t.states?.[s]?.attributes?.friendly_name??s??"";L(e.headingText,String(l)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(l)),zo(e.headingArt,t,s,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.dim_unavailable_icon||n.icon_opacity_unavailable!=null)&&Ve(e.headingArt,{...n,show_background:!1},t,s);let c=n.tap_action??(s?_o:wo);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,be(e.heading,t,e.root.host,s,{...n,tap_action:c}),Ao(e.headingAlert,t,n.alert_manager,s)}}function So(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=Rn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(Bn(e),r=gc(e,i,a)),r.config=t,r.hass=n,yc(r)}var Co=(e,t,n)=>So(e,t,n,"header"),Eo=(e,t,n)=>So(e,t,n,"navigation");function Bn(e){let t=Rn.get(e);if(t){Rn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect()}}var Vn=new Map,Yi=36e5,vc=24*Yi;function en(e,t,n=0){let i=Vn.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},Vn.size>=32&&Vn.clear(),Vn.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),d=f=>Number(c.find(g=>g.type===f).value);return Date.UTC(d("year"),d("month")-1,d("day"))},r=a(e)+n*vc;if(i.dates.has(r))return i.dates.get(r);let o=(r-36*Yi)/1e3,s=(r+36*Yi)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);a(l*1e3)<r?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,s*1e3),s*1e3}var Mo=new WeakMap;function Lo(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=en(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=Mo.get(o);s||Mo.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let d={at:i,pending:!0},f={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>e.callWS(f)).then(g=>{let m=new Map;for(let x of a){let b=null;for(let h of Array.isArray(g?.[x])?g[x]:[]){let v=new Date(h.start).getTime();v>=r&&v<i&&Number.isFinite(h.change)&&(b=(b??0)+h.change)}m.set(x,b)}return m}).catch(()=>null).finally(()=>{d.pending=!1}),s.set(l,d),d.promise}function Zi(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function It(e){if(!e)return null;let t=Zi(e.statistic_ids),n=Zi(e.subtract_statistic_ids??[]),i=Zi(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:o,factor:e.negate===!0?-r:r}}function Qi(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var No=`
:host {display:block;min-width:0;container-type:inline-size}
* {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --radius:${H.radius};
  --surface:${H.background};
  --ink:var(--primary-text-color,#202124);
  --muted:var(--secondary-text-color,#72777c);
  --control-surface:var(--signature-control-background,color-mix(in srgb,var(--ink) 6%,var(--surface)));
  --art:var(--signature-illustration-size,80px);
  display:grid;position:relative;min-width:0;isolation:isolate;color:var(--ink);
  background:var(--surface);border:${H.border};
  border-radius:var(--radius);box-shadow:${H.shadow};
  font-family:${H.fontFamily};
}
button,select,input {font:inherit;color:inherit}
button {border:0;background:transparent;padding:0;cursor:pointer;touch-action:manipulation}
button:focus-visible,select:focus-visible,input:focus-visible {outline:2px solid var(--primary-color,#2196f3);outline-offset:-2px}
.surface {position:absolute;inset:0;border-radius:max(0px,calc(var(--radius) - 1px));width:100%;height:100%;z-index:0}
@media (hover:hover){ha-card:not(.no-hover) .surface:hover {background:color-mix(in srgb,var(--ink) calc(100% * ${H.hoverOpacity}),transparent)}}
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
.value,.detail {display:flex;align-items:baseline;gap:3px;text-align:start;max-width:100%;border-radius:0}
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
${yt}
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
  .panel.classic.room-banner .metrics:has(>.metric:nth-child(3)) {
    column-gap:clamp(12px,10cqw - 48px,56px);
    margin-inline-end:clamp(0px,5cqw - 30px,20px);
    & .label {margin-block-end:3px}
    & .metric-icon {margin-inline-end:3px}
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

`;var Po=()=>At+`
.panel.media.adaptive {
  --art:56px;--key:36px;--space:5px;--tone:var(--accent);
  grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto auto;
  min-height:0;padding:9px 11px 3px;gap:0 8px;align-items:center;
}
.adaptive .body {
  grid-area:1/1/2/-1;min-height:56px;grid-template-rows:auto auto;gap:2px 11px;align-content:center;
}
.adaptive .name {font-size:var(--signature-caption-font-size,12px);color:var(--muted);line-height:16px;letter-spacing:-.08px}
.adaptive .art {grid-row:1/3;border-radius:11px}
.adaptive .art-inner {display:grid;place-items:center;--mdc-icon-size:32px}
.adaptive .metric .number {font-size:var(--signature-value-unit-font-size,16px);line-height:1.25;letter-spacing:-.42px}
.adaptive .metric .detail {line-height:max(16px,1.2em);letter-spacing:-.16px;margin-top:2px}
.adaptive .progress {grid-area:2/1/3/-1;gap:9px;min-height:16px;padding-top:4px;line-height:12px;font-variant-numeric:tabular-nums}
.adaptive .footer,.adaptive .native {display:contents}
.adaptive .commands {grid-area:4/1/5/-1;flex-wrap:wrap}
.media-keys,.media-volume {display:flex;align-items:center;gap:var(--space);min-width:0;min-height:40px}
.media-keys {grid-area:3/2;justify-content:end}
.media-keys button {width:var(--key);height:var(--key);border-radius:calc(var(--key) / 3);color:var(--muted);--mdc-icon-size:20px}
.media-keys .playback,.media-keys .volume-toggle[aria-expanded=true] {
  --mdc-icon-size:22px;color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,var(--surface))
}
.media-volume {grid-area:3/1;color:var(--muted);--mdc-icon-size:20px;gap:4px}
.media-volume>ha-icon,.media-volume button:first-child {width:32px;min-width:0;margin-inline-start:-4px;flex:none;display:grid;place-items:center;background:transparent}
.media-volume.graduated .scale {margin:0;flex:1;min-width:0;--knob:24px;height:40px}
.media-volume.graduated .mark {height:8px}
.media-volume.graduated .mark[data-major] {height:14px}
.media-volume.graduated .knob {box-shadow:0 2px 5px rgb(0 0 0 / .17)}
.media-volume .scale input.ruler {width:100%;min-width:0}
.media-volume output {font-size:var(--signature-caption-font-size,12px);text-align:end;min-width:35px;margin-inline-end:4px;white-space:nowrap;font-variant-numeric:tabular-nums}
@media (forced-colors:none) { .media-volume .ruler:disabled {opacity:0} }

/* Match the Compact row and its 36px icon column without moving the transport buttons. */
.panel.media.adaptive.media-idle {--art:44px;min-height:56px;padding-block:5px;padding-inline-start:9px;column-gap:6px}
.media-idle .body {grid-area:1/1;min-height:44px;grid-template-columns:36px minmax(0,1fr);gap:0 10px}
.media-idle .body:not(.has-art) {grid-template-columns:minmax(0,1fr)}
.media-idle .body.has-art :is(.header,.metrics) {grid-column:2}
.media-idle .art {grid-column:1}
.media-idle .header {container-type:inline-size;align-self:end}
.panel.media-idle .metrics {align-self:start}
.media-idle .name {font-size:var(--signature-name-font-size,14px);line-height:1.35;letter-spacing:-.2px;color:var(--ink)}
@container(max-width:102px) {
  .media-idle .name {font-size:clamp(12px,13.4cqw,14px)}
}
.media-idle .metric .number {font-size:var(--signature-secondary-font-size,13px);line-height:1.25;letter-spacing:-.16px;color:var(--muted);font-weight:400}
.media-idle .media-keys {grid-area:1/2}
.media-idle .media-volume {grid-area:2/1/3/-1;margin-top:4px;gap:7px}
.media-idle .media-volume .scale {--knob:26px}
.media-idle .media-volume output {margin:0}
.panel.media.adaptive.media-idle:not(.amplifier):has(.media-volume:not([hidden])) {padding-bottom:4px}
.panel.media.tv.media-idle .art:has([data-artwork="image"]) {--art:36px;border-radius:9px}
/* Keep the receiver's source, volume and power on one row, including when idle. */
.panel.media.amplifier:has(.media-volume:not([hidden])) {
  grid-template-columns:var(--receiver-label,min(154px,42cqw)) minmax(0,1fr) auto;
}
.amplifier .media-volume {grid-area:1/2;margin:0;gap:4px}
.amplifier .media-volume .scale {--knob:24px}
.amplifier .media-volume output {color:var(--ink);font-weight:500}
.amplifier:has(.media-volume:not([hidden])) .media-keys {grid-column:3}
.amplifier .short-name {display:var(--short-display,none)}
.amplifier .name:not(.short-name) {display:var(--full-display,block)}
@container(width < 400px) {
  .amplifier:has(.short-name) {--short-display:block;--full-display:none;--receiver-label:104px}
}
@container(max-width:365px) {
  .panel.media.adaptive {--art:50px;--key:34px;--space:3px;padding-inline:9px}
  .amplifier .media-volume {gap:2px}
  .amplifier .media-volume .scale {--knob:20px}
  .amplifier .media-volume .mark:nth-child(even) {display:none}
  .amplifier .media-volume output {font-size:11px;min-width:31px}
  .media-idle .metric .number {font-size:12px}
  .adaptive:not(.media-idle) .media-volume output {display:none}
}
@container(max-width:332px) {
  .panel.media.adaptive {--key:32px}
  .panel.media.adaptive.media-idle {column-gap:4px}
  .media-idle .metric .number {font-size:11.5px;letter-spacing:-.32px}
  .media-volume>ha-icon,.media-volume button:first-child {width:27px}
  .amplifier .media-volume button {width:30px}
}
@container(max-width:295px) {
  .panel.media.adaptive {--key:30px;--space:2px;padding-inline:7px}
  .panel.media.adaptive.media-idle {--art:35px;padding-inline-start:7px}
  .media-idle .body.has-art {grid-template-columns:35px minmax(0,1fr);column-gap:6px}
}
`;var tn=new WeakMap,To=/\*\*(.+?)\*\*/g,gt={action:"more-info"},nt={action:"none"},ea=e=>e===!0||e==="true",qo=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),ta=e=>e==="tv"||e==="amplifier",Hn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function $t(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,be(e,t.hass,t.root.host,n,{...i,tap_action:r||nt})}function Fo(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:Io(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function Wt(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var wc=Object.keys(dt);function Io(e){return wc.find(t=>Wt(e,dt[t]))}function _c(e,t){let n=Fo(e),i=n.filter(f=>He(t,f.visibility,f.entity)),a=!!(e.illustration||e.image);function r(f){let g=dt[f],m=i.find(b=>Wt(b,g)),x=m?.entity;return x&&m?.show_state!==!1?{...m,entity:x,label:"",cls:g}:null}let o=r("temperature_entity"),s=a?null:r("humidity_entity"),l=n.some(f=>Wt(f,"room-temperature")),d=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:d?[d]:[o,s].filter(Boolean),buttons:i.filter(f=>!Io(f))}}function kc(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||ea(a.enabled))&&He(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function zc(e,t){let n=e.states[t.entity],i=n?.attributes||{};if(ta(t.media_layout)){let c=!!n&&(!qo(n.state)||t.media_layout==="amplifier"&&n.state==="idle"),d=t.media_layout==="tv"&&c&&(i.media_title||i.media_channel||i.app_name||Je(e,t.secondary,t.entity).text),f=c&&(t.state||d||i.source);return{active:c,title:f||qe(e,t.entity),detail:""}}let a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||qe(e,t.entity)),o=[a&&(i.media_artist||i.media_series_title),a&&t.media_layout==="adaptive"&&i.media_album_name,i.source,Je(e,t.secondary,t.entity).text],s=new Set([String(r).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||s.has(d)?!1:(s.add(d),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function Ac(e){let t=u("style");t.textContent=No;let n=u("ha-card"),i=u("button","surface",n),a=u("div","body",n),r=u("div","header",a),o=u("div","glyph",r),s=u("div","heading-text",r),l=u("div","name",s),c=u("span","subtitle",s),d=u("span","title-detail",r),f=u("div","metrics",a),g=u("button","detail",a),m=u("div","art",a),x=u("div","art-inner",m),b=u("button","art-trigger",m),h=u("div","badges",r),v=u("div","alert",a),w=u("div","footer",n),_=u("div","commands",w),S=u("div","native",w),k=u("div","progress",n),A=u("span","elapsed",k),E=u("progress","",k),p=u("span","total",k),j={root:e,style:t,card:n,surface:i,body:a,header:r,glyph:o,headingText:s,name:l,subtitle:c,titleDetail:d,metrics:f,detail:g,artwork:m,artInner:x,artButton:b,badges:h,alert:v,footer:w,commands:_,native:S,progress:k,elapsed:A,bar:E,total:p,rows:new Map,subs:new Map};return e.replaceChildren(t,n),tn.set(e,j),j}function Oo(e,t,n,i){let a=tn.get(e);(!a||a.card.parentNode!==e)&&(Kn(e),a=Ac(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",me(t.color));let o=me(t.border_color,"");r.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";ea(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",s||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=ze(t),c=Ae(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),je(r,n,t,l),$t(a.surface,a,t.entity,t,Hn(t.entity)?gt:nt),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function $o(e,t,n,i){let{config:a,hass:r}=e;L(e.name,t),L(e.subtitle,i),e.subtitle.hidden=!i,e.headingText.classList.toggle("has-subtitle",!!i),e.headingText.classList.toggle("inline-subtitle",!!i&&a.subtitle_position==="inline"),L(e.titleDetail,a.title_detail??""),e.titleDetail.hidden=!a.title_detail,e.glyph.hidden=!n,n&&(Re(e.glyph,r,a.entity,{icon:a.icon}),Ve(e.glyph,a,r,a.entity)),e.header.hidden=!t&&!i&&!n&&e.badges.hidden}function Wo(e,t,n){let{hass:i,config:a}=e;if(n){let s=Re(e.artInner,i,a.entity,t);n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=ee(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function Sc(e){let t=u("div","metric"),n=u("div","label",t),i=u("button","value",t),a=u("span","metric-icon",i),r=e.cls==="room-temperature"?u("span","temperature-reading",i):i,o=u("span","number",r),s=u("span","unit",r),l=u("button","detail",t),c=u("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:o,unit:s,detail:l,inline:c}}function Cc(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function jo(e,t,n){if(n===null)return{value:"—",unit:""};let[i,a]=t.statistic_ids??[],r=!a&&!t.subtract_statistic_ids?.length&&(t.operation??"sum")==="sum"&&(t.factor??1)===1;return{value:We(e,n,r?i:void 0,2),unit:t.unit||""}}function Ot(e,t,n,i){let{hass:a}=t,r;n.statistics?r=jo(a,n.statistics,Qi(It(n.statistics),i)):r=n.state!=null?Cc(n.state,n.unit):Ee(a,n.entity,n.attribute);let o=n.unit??r.unit,s=o;if(n.cls==="room-temperature"){let d=r.text??n.state;o&&(s=typeof d=="string"&&d.startsWith(r.value)&&d.endsWith(o)?d.slice(r.value.length):" "+o),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}L(e.number,r.value),L(e.unit,s),e.unit.hidden=!s;let l=n.tap_action??(Hn(n.entity)?gt:nt);$t(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(Hn(n.entity)?gt:nt)},l),e.value.setAttribute("aria-label",[n.label,r.value,o].filter(Boolean).join(" "));let c=Je(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=jo(a,n.secondary_statistics,Qi(It(n.secondary_statistics),e.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}pt(e.detail,c.text,t.config.secondary_bold,To),e.detail.hidden=!c.text,$t(e.detail,t,c.entity||n.entity,{},c.entity?gt:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function na(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),L(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(J(n.icon))),Ve(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,Ot(e,t,n,null);return}let a=It(n.statistics),r=It(n.secondary_statistics);if(!a){e.request=null,Ot(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:a.ids,c=Date.now(),d;try{d=en(c,o)}catch{e.request=null,Ot(e,t,n,null);return}let f=JSON.stringify([i.user?.id,o,d,l]),g=i.connection||i;if((e.statisticsKey!==f||e.connection!==g)&&(e.statisticsKey=f,e.connection=g,e.changes=null,e.request=null),!t.statisticsVisible||document.hidden){Ot(e,t,n,e.changes);return}let m=Lo(i,l,o,c);e.request!==m&&(e.request=m,m.then(x=>{if(!(e.request!==m||!e.el.isConnected||tn.get(t.root)!==t)){if(en(Date.now(),o)!==d){na(e,t,e.item);return}e.changes=x,Ot(e,t,e.item,x)}})),Ot(e,t,n,e.changes)}function Ec(e){let t=[...e.rows.values()].some(i=>It(i.item?.statistics));if(t===!!e.refreshStatistics)return;if(!t){Do(e);return}e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!(!e.statisticsVisible||document.hidden)){for(let i of e.rows.values())i.item.statistics&&na(i,e,i.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics);let n=new IntersectionObserver(i=>{if(e.statisticsObserver!==n)return;let{intersectionRect:a}=i.at(-1),r=a.width>0&&a.height>0;e.statisticsVisible!==r&&(e.statisticsVisible=r,e.refreshStatistics())},{threshold:Number.EPSILON});e.statisticsObserver=n,n.observe(e.card)}function Do(e){clearTimeout(e.statisticsTimer),e.statisticsObserver?.disconnect(),e.statisticsObserver=null,e.statisticsVisible=!1,e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function Ro(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function Bo(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let o=e.rows.get(r);o||e.rows.set(r,o=Sc(i)),Ro(e.metrics,o.el,a),na(o,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));Ec(e),e.metrics.hidden=t.length===0}function Mc(e,t){let n=t.type==="select";if(n)return{...ot(e.root.host),selector:n};let i=u("button","sub"),a=u("span","glyph",i),r=u("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function Lc(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],o=n.name??r?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",o||"Commande"),a.title=o,e.selector){e.update(i,n.entity,o,s,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!qo(r.state):ea(n.active),c=n.type==="badge"||Wt(n,"room-status"),d=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",d),d==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let f=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&f.push(o),!c&&(n.show_state||n.attribute)&&f.push(rt(i,n.entity,n)),L(e.caption,f.join(" ")),e.caption.hidden=!f.length,e.glyph.hidden=n.show_icon===!1,Re(e.glyph,i,n.entity,{icon:n.icon});let g=l&&r?.attributes?.rgb_color,m=Array.isArray(g)&&g.length===3&&g.every(Number.isFinite)?"rgb("+g.join(",")+")":void 0,x=n.color||m||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",me(x)),Ve(e.glyph,{...n,color:x,show_background:!c&&n.show_background!==!1},i,n.entity);let b=t.card.classList.contains("room")&&n.entity?.startsWith("light.")&&r?.state==="on";on(e.glyph,b&&!!m,i.themes?.darkMode,n.icon_outline_color);let h=d==="switch"?{action:"toggle"}:Hn(n.entity)?gt:nt;$t(a,t,n.entity,n,h),s&&(a.disabled=!0),a.dataset.disabled=String(s),s&&be(a,i,t.root.host,n.entity,{tap_action:nt,hold_action:nt,double_tap_action:nt})}function Vo(e,t,n){let i=new Set,a=new Map;for(let r of t){let o=n(r,a);if(!o)continue;let s=r.index;i.add(s);let l=e.subs.get(s),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=Mc(e,r),e.subs.set(s,l));let d=a.get(o)||0;Ro(o,l.el,d),Lc(l,e,r),a.set(o,d+1)}for(let[r,o]of e.subs)i.has(r)||(o.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function Ho(e,t){let n=e.config,i=t&&(n.media_layout==="adaptive"||ta(n.media_layout)),a=t?JSON.stringify([n.entity,n.hide,i]):"",r=n.hide;n.media_layout==="tv"&&(r={...r,volume_button:!0}),n.media_layout==="amplifier"&&(r={...r,previous_button:!0,play_pause_button:!0,next_button:!0,volume_button:!e.mediaActive||r?.volume_button});let o={entity:n.entity,controls:"media",hide:r,adaptiveMedia:i,mediaActive:e.mediaActive};e.controlKey!==a&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=a,i&&!e.hasMediaStyles&&(e.style.textContent+=Po(),e.hasMediaStyles=!0),t&&(e.nativeControls=fn(e.native,o,e.root.host))),e.nativeControls?.update(e.hass,o),t||(e.native.hidden=!0)}function ia(e,t){let n=e.config,a=t&&["aligned","adaptive"].includes(n.media_layout)&&n.media_progress===!0&&e.mediaActive?un(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,o=t?null:ee(n.progress?.value);e.progress.hidden=!r&&o===null,e.elapsed.hidden=e.total.hidden=!r,r?(L(e.elapsed,Qe(r.position)),L(e.total,Qe(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",Qe(r.position)+" / "+Qe(r.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=me(n.progress?.color,"var(--accent)"),r?.ticking?e.stopPlayback??=pn(e.progress,()=>ia(e,!0)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null)}function Ko(e,t,n){let i=Oo(e,t,n,"room"),a=_c(t,n),r=Math.max(1,Math.min(6,Math.round(ee(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),Wo(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,Bo(i,a.metrics);let o=Je(n,t.secondary,t.entity);pt(i.detail,o.text,t.secondary_bold,To),i.detail.hidden=!o.text,$t(i.detail,i,o.entity,{},o.entity?gt:nt);let s=t.room_measures_position==="header"&&!a.illustrated&&!o.text&&!a.metrics.some(f=>f.cls==="state");i.metrics.classList.toggle("in-header",s),i.header.classList.toggle("with-metrics",s);let l=Vo(i,a.buttons,f=>f.type==="badge"||Wt(f,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(s?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(o.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,$o(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),Ho(i,!1),ia(i,!1)}function Uo(e,t,n){let i=Oo(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&t.variant==="strip"?"strip":"classic";i.card.classList.add(r),i.card.classList.toggle("room-banner",!a&&t.variant==="room_header"),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(a){let m=ta(t.media_layout),x=m||["expanded","aligned","adaptive"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(x),m&&i.card.classList.add("adaptive");let b=zc(n,t);i.mediaActive=b.active;let h=m||x==="adaptive"&&!b.active;i.card.classList.toggle("media-idle",h);let v=n.states[t.entity]?.attributes.entity_picture,w=x==="classic"||b.active&&x!=="amplifier";if(m||!w){let k=typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},A=m?t.icon||(x==="tv"?"mdi:television":"mdi:amplifier"):"mdi:speaker";o={...t,icon:A,illustration:{...k,media_artwork:w&&k?.media_artwork!==!1}}}else x==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}});let _=w&&o.illustration?.media_artwork===!0&&typeof v=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(v)&&!/[\x00-\x1f\x7f]/.test(v)?v:"";i.card.classList.toggle("art-tint",!!_&&x!=="adaptive"&&!m),i.card.style.setProperty("--media-image",_?"url("+JSON.stringify(_)+")":"none");let S=h?[b.title||qe(n,t.entity),b.detail].filter(Boolean).join(" · "):b.title;s=[{entity:t.entity,state:S,secondary:h?"":b.detail,tap_action:t.value_tap_action,slot:1}]}else s=kc(t,n);let l=!!(o.illustration||o.image);Wo(i,o,r!=="strip"&&l),i.artButton.hidden=!0,Bo(i,s);let c=Fo(t).filter(m=>He(n,m.visibility,m.entity)),d=a&&c.find(m=>Wt(m,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),$t(i.artButton,i,d.entity,d,gt)):delete i.artButton.dataset.pinIndex,Vo(i,c,(m,x)=>m===d&&!i.artwork.hidden?null:m.type==="badge"?i.badges:(x.get(i.commands)||0)<3?i.commands:null);let f=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",g=!a&&r==="classic"&&t.variant!=="room_header"?t.subtitle:void 0;$o(i,t.title||(r==="classic"?f:""),!1,g),a&&t.media_layout==="amplifier"&&t.media_short_name&&i.name.textContent?(i.shortName??=u("div","name short-name",i.headingText),L(i.shortName,t.media_short_name)):i.shortName&&(i.shortName.remove(),i.shortName=null),Ho(i,a),ia(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function Kn(e){let t=tn.get(e);if(t){tn.delete(e),Do(t);for(let n of t.rows.values())n.request=null;t.stopPlayback?.(),t.nativeControls?.dispose()}}function ce(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function _e(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function Y(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&ce(i,"class",t),i}function Un(e,t){let n=Y("style");n.textContent=t;let i=Y("ha-card");return e.replaceChildren(n,i),i}function Jn(e,t,n){let i=new Set(ze(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let a=[...i],r=Ae(t,n,a);r?(e.badge||(e.badge=Y("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),je(e.host,t,n,a)}var Gn=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en";var Jo=`
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --sw-surface: ${H.background};
  --sw-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --sw-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--sw-surface)));
  --sw-sun: var(--weather-icon-sun-color,#e7ad14);
  --sw-cloud: var(--weather-icon-cloud-back-color,#8c959d);
  --sw-rain: var(--weather-icon-rain-color,#269bbd);
  --sw-cool: var(--signature-weather-cool-color,#8bc3d2);
  --sw-warm: var(--signature-weather-warm-color,#e9ac70);
  font-family: ${H.fontFamily};
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: ${H.radius};
  border: ${H.border};
  box-shadow: ${H.shadow};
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
`;var Xn=new WeakMap,aa=e=>e&&!["unknown","unavailable"].includes(e.state);function Nc(e,t,n,i,a,r=a(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=o:a(c.date)>=r)).sort((c,d)=>c.date-d.date).slice(0,n),l=s.flatMap(c=>[ee(c.temperature),ee(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function Pc(e){let t=Un(e,Jo),n=Y("div","sw-canvas"),i=Y("div","sw-clock"),a=Y("time"),r=Y("span");i.append(a,r),i.hidden=!0;let o=Y("div","sw-current"),s=Y("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=Y("div"),c=Y("div","sw-name"),d=Y("div","sw-condition");l.append(c,d);let f=Y("button","sw-current-temperature");f.type="button";let g=Y("span"),m=Y("span","sw-current-unit");f.append(g,m),o.append(s,l,f);let x=Y("div","sw-current-metrics"),b=Y("div","sw-toolbar"),h=Y("div","sw-tabs");ce(h,"role","group"),b.appendChild(h);let v=Y("div","sw-forecast"),w=Y("div","sw-status");ce(w,"role","status");let _=Y("div","sw-message"),S=Y("ha-icon"),k=Y("span");ce(_,"role","status"),ce(S,"aria-hidden","true"),_.append(S,k),_.hidden=!0;let A=Y("div","sw-detail");ce(A,"aria-live","polite");let E=Y("span","sw-detail-title");A.appendChild(E),n.append(i,o,x,b,v,w,_,A),t.appendChild(n);let p={host:t,canvas:n,current:o,currentIcon:s,name:c,condition:d,temperature:f,temperatureValue:g,temperatureUnit:m,metrics:x,toolbar:b,tabs:h,forecast:v,status:w,detail:A,detailTitle:E,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};p.moreInfo=(T,z)=>{T.stopPropagation(),z&&we(p.hass,e.host,z,{action:"more-info"},T.currentTarget)},f.addEventListener("click",T=>p.moreInfo(T,p.temperatureEntity)),p.stopSubscription=()=>{let T=p.subscription;T&&(T.active=!1,T.unsubscribe&&Promise.resolve(T.unsubscribe()).catch(()=>{}),p.subscription=null)},p.dispose=()=>{p.disposed=!0,p.stopSubscription(),p.connection?.removeEventListener?.("ready",p.retryForecast),clearTimeout(p.clockTimer),document.removeEventListener("visibilitychange",p.visibility),t.remove()},p.scheduleClock=()=>{if(clearTimeout(p.clockTimer),p.disposed||document.hidden)return;let T=p.layout==="strip"?6e4:36e5;p.clockTimer=setTimeout(()=>{p.render(!0),p.scheduleClock()},T-Date.now()%T+20)},p.visibility=()=>{document.hidden||p.render(!0),p.scheduleClock()},document.addEventListener("visibilitychange",p.visibility),p.retryForecast=()=>{p.phase!=="error"||p.disposed||(p.subscriptionKey=null,p.subscribe(),p.render())},p.subscribe=()=>{p.phase==="error"&&p.weather!==p.failedWeather&&(p.subscriptionKey=null);let T=[p.connection,p.entity,p.period,!!aa(p.weather),p.types.includes(p.period)];if(p.subscriptionKey&&T.every((N,M)=>N===p.subscriptionKey[M]))return;if(p.stopSubscription(),p.subscriptionKey=T,p.phase=aa(p.weather)?p.types.includes(p.period)?"loading":"unsupported":"unavailable",p.phase==="unavailable"?p.forecasts={}:p.phase==="unsupported"&&delete p.forecasts[p.period],p.phase!=="loading"||!p.connection?.subscribeMessage){p.phase==="loading"&&(p.phase="unavailable");return}let z=p.subscription={active:!0};p.connection.subscribeMessage(N=>{!z.active||p.disposed||(p.forecasts[p.period]=Array.isArray(N.forecast)?N.forecast:[],p.recordInputs=null,p.phase="ready",p.render(!0))},{type:"weather/subscribe_forecast",forecast_type:p.period,entity_id:p.entity}).then(N=>{z.active?z.unsubscribe=N:Promise.resolve(N()).catch(()=>{})}).catch(()=>{!z.active||p.disposed||(p.forecasts[p.period]=[],p.failedWeather=p.weather,p.phase="error",p.render(!0))})},p.readCurrent=T=>{let z=p.weather,N=aa(z)?T==="condition"?z.state:z.attributes?.[T]:null,M={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[T],O=z?.attributes?.[M]??(T==="humidity"?"%":"");return{value:T==="condition"?N:ee(N),unit:O,entity:p.entity}},p.date=(T,z)=>{let N="date|"+z;return p.formatters.has(N)||p.formatters.set(N,new Intl.DateTimeFormat(z==="key"?"en-CA":p.language,{timeZone:p.timeZone,...z==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:z==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(p.hass.locale?.time_format)?{hourCycle:p.hass.locale.time_format==="12"?"h12":"h23"}:{}}:z==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:z==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),p.formatters.get(N).format(T)},p.conditionName=T=>T?p.hass.localize?.("component.weather.entity_component._.state."+T)||p.labels.conditions[T]||T:p.labels.unavailable;let j={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};p.icon=(T,z)=>{ce(T,"icon","mdi:"+(j[z]||"weather-cloudy")),T.style.color=["sunny","partlycloudy","clear-night"].includes(z)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(z)?"var(--sw-rain)":"var(--sw-cloud)"};let y={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return p.render=(T=!1)=>{if(p.disposed)return;let z=new Date,N=p.layout==="strip"&&p.options.message_entity?p.hass.states[p.options.message_entity]?.state?.trim():"",M=N&&N!=="unknown"&&N!=="unavailable"?N:"",O=[ii(p.hass,p.entity),M,p.optionsKey,p.weather,p.language,p.numberFormat,p.timeZone,p.hass.locale?.time_format,p.hass.config?.unit_system?.temperature,p.forecasts[p.period],p.period,p.phase,p.selected,Math.floor(z.getTime()/36e5)];if(!T&&p.inputs&&O.length===p.inputs.length&&O.every((F,G)=>F===p.inputs[G]))return;if(p.inputs=O,n.classList.toggle("message-slot",p.layout==="strip"&&!!p.options.message_entity),_.hidden=!M,_e(k,M),M){_.title=M;let G=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(M)?"mdi:cake-variant-outline":"mdi:message-text-outline";S.icon!==G&&(S.icon=G)}i.hidden=p.layout!=="strip",i.hidden||(_e(a,p.date(z,"hour")),a.dateTime=z.toISOString(),_e(r,p.date(z,"shortdate")));let B=p.layout!=="strip"&&(p.options.show_current??p.layout==="summary");if(p.current.hidden=!B,n.style.height=p.layout==="strip"&&Number.isFinite(p.options.strip_height)?p.options.strip_height+"px":"",ce(n,"data-layout",p.layout),ce(n,"aria-label",p.options.name||p.configName||p.labels.weather),B){let F=p.readCurrent("temperature"),G=p.readCurrent("condition");_e(p.name,p.options.name||p.configName||p.weather?.attributes?.friendly_name||p.labels.weather),_e(p.condition,p.conditionName(G.value)),p.icon(p.currentIcon,G.value),_e(p.temperatureValue,F.value===null?"—":We(p.hass,F.value,F.entity)),_e(p.temperatureUnit,F.value===null?"":F.unit),p.temperatureEntity=F.entity,ce(p.temperature,"aria-label",p.labels.temperature+" · "+p.temperatureValue.textContent+" "+p.temperatureUnit.textContent)}let ge=new Set(["humidity","wind_speed"]),te=[...ge].join("|");Object.entries(p.metricNodes).forEach(([F,G])=>{G.el.hidden=!B||!ge.has(F)});for(let F of ge){let G=p.metricNodes[F];if(!G){let le=Y("button","sw-metric");le.type="button";let de=Y("ha-icon");ce(de,"icon","mdi:"+y[F]),ce(de,"aria-hidden","true");let ye=Y("span");le.append(de,ye),p.metrics.appendChild(le),G=p.metricNodes[F]={el:le,value:ye},le.addEventListener("click",ke=>p.moreInfo(ke,G.entity))}let K=p.readCurrent(F);G.el.hidden=!B||K.value===null,G.entity=K.entity,_e(G.value,typeof K.value=="string"?K.value:(K.value===null?"—":We(p.hass,K.value,K.entity))+(K.value===null||!K.unit?"":" "+K.unit)),ce(G.el,"aria-label",p.labels[F]+" · "+G.value.textContent),ce(G.el,"title",p.labels[F]),p.metricOrder!==te&&p.metrics.appendChild(G.el)}p.metricOrder=te,p.metrics.hidden=!B||!Object.values(p.metricNodes).some(F=>!F.el.hidden);for(let[F,G]of Object.entries(p.tabNodes))G.hidden=p.layout!=="summary"||!p.types.includes(F);for(let F of p.types){if(!p.tabNodes[F]){let K=Y("button","sw-tab");K.type="button",p.tabs.appendChild(K),p.tabNodes[F]=K,K.addEventListener("click",le=>{le.stopPropagation(),p.period!==F&&(p.period=F,p.selected=0,p.selectedDate=null,p.subscribe(),p.render(!0))})}let G=p.tabNodes[F];_e(G,p.labels[F]),ce(G,"aria-pressed",p.period===F),G.hidden=p.layout!=="summary"}p.tabs.hidden=p.layout!=="summary"||p.types.length<2,p.toolbar.hidden=p.tabs.hidden,ce(p.tabs,"aria-label",p.labels.forecast);let I=p.weather?.attributes?.temperature_unit||p.hass.config?.unit_system?.temperature||"",q=p.date(z,"key"),re=M?Math.min(p.count,2):p.count,ne=[p.forecasts[p.period],p.period,p.timeZone,re,Math.floor(z.getTime()/36e5),["loading","ready"].includes(p.phase)];if(!p.recordInputs||ne.some((F,G)=>F!==p.recordInputs[G])){let F=ne[5]?p.forecasts[p.period]||[]:[];p.recordCache=Nc(F,p.period,re,z,G=>p.date(G,"key"),q),p.recordInputs=ne}let{records:oe,minimum:xe,maximum:ue}=p.recordCache;if(p.selectedDate){let F=oe.findIndex(G=>G.datetime===p.selectedDate);p.selected=F<0?0:F}p.selected=Math.min(p.selected,Math.max(0,oe.length-1)),p.selectedDate=oe[p.selected]?.datetime||null,p.records=oe;let se=ue-xe;if(oe.forEach((F,G)=>{let K=p.entries[G];if(!K){let he=Y("button","sw-entry");he.type="button";let Le=Y("span","sw-entry-label"),C=Y("ha-icon","sw-entry-icon");ce(C,"aria-hidden","true");let P=Y("span","sw-high"),$=Y("span","sw-low"),W=Y("span","sw-range"),X=Y("span","sw-range-fill"),Q=Y("span","sw-range-point");ce(W,"aria-hidden","true"),W.append(X,Q),he.append(Le,C,P,$,W),p.forecast.appendChild(he),K=p.entries[G]={el:he,label:Le,icon:C,high:P,low:$,range:W,fill:X,point:Q},he.addEventListener("click",ie=>{ie.stopPropagation(),p.selected=G,p.selectedDate=p.records[G]?.datetime,p.render(!0),p.layout==="strip"&&p.moreInfo(ie,p.entity)})}let le=ee(F.temperature),de=ee(F.templow),ye=p.date(F.date,"key")===q?p.labels.today:p.date(F.date,"day"),ke=p.period==="hourly"?p.date(F.date,"hour"):ye+(p.period==="twice_daily"?`
`+(F.is_daytime===!1?p.labels.night:p.labels.day):"");_e(K.label,ke),p.icon(K.icon,F.condition),_e(K.high,le===null?"—":We(p.hass,le,p.entity)+"°"),_e(K.low,p.period==="hourly"?"":de===null?"—":We(p.hass,de,p.entity)+"°"),K.low.hidden=p.period==="hourly"&&p.layout!=="ranges",K.el.hidden=!1;let pe=le!==null&&de!==null&&le!==de;K.fill.hidden=!pe,K.point.hidden=pe||le===null,K.fill.style.left=(Math.min(le??0,de??0)-xe)/se*100+"%",K.fill.style.width=Math.abs((le??0)-(de??0))/se*100+"%",K.point.style.left=((le??0)-xe)/se*100+"%",ce(K.el,"aria-pressed",G===p.selected),ce(K.el,"aria-label",p.date(F.date,"full")+(p.period==="hourly"?" "+p.date(F.date,"hour"):p.period==="twice_daily"?" "+(F.is_daytime===!1?p.labels.night:p.labels.day):"")+" · "+p.conditionName(F.condition)+" · "+p.labels.maximum+" "+K.high.textContent+(p.period==="hourly"?"":" · "+p.labels.minimum+" "+K.low.textContent)+" "+I)}),p.entries.slice(oe.length).forEach(F=>{F.el.hidden=!0}),p.forecast.hidden=!oe.length,p.status.hidden=!!oe.length,_e(p.status,p.labels[p.phase]||p.labels.empty),p.detail.hidden=p.layout==="strip"||p.options.show_details===!1||!oe.length,oe.length){let F=oe[p.selected];_e(p.detailTitle,(p.period==="hourly"?p.date(F.date,"hour"):p.date(F.date,"full"))+(p.period==="twice_daily"?" · "+(F.is_daytime===!1?p.labels.night:p.labels.day):"")+" · "+p.conditionName(F.condition));let G={precipitation_probability:{icon:"water-outline",unit:"%",name:p.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:p.weather?.attributes?.precipitation_unit||"",name:p.labels.precipitation},wind_speed:{icon:"weather-windy",unit:p.weather?.attributes?.wind_speed_unit||"",name:p.labels.wind_speed}};for(let[K,le]of Object.entries(G)){let de=p.detailNodes[K];if(!de){let ke=Y("span","sw-detail-metric"),pe=Y("ha-icon"),he=Y("span");ce(pe,"icon","mdi:"+le.icon),ce(pe,"aria-hidden","true"),ke.append(pe,he),A.appendChild(ke),de=p.detailNodes[K]={el:ke,value:he}}let ye=ee(F[K]);de.el.hidden=ye===null,_e(de.value,(ye===null?"—":We(p.hass,F[K]))+(ye===null||!le.unit?"":" "+le.unit)),ce(de.el,"aria-label",le.name+" · "+de.value.textContent),ce(de.el,"title",le.name)}}},p}function Go(e){Xn.get(e)?.dispose(),Xn.delete(e)}function Xo(e,t,n){let i=Xn.get(e),a=!i;i||(i=Pc(e),Xn.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,ee(i.options.count)??(i.layout==="strip"?3:6))));let o=Gn(n),s=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[o,s,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=o,i.numberFormat=s,i.timeZone=l;let d=o.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let f=i.options.entity||t.entity,g=n.connection;(i.entity!==f||i.connection!==g)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=f,i.connection=g,i.period=null,g?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[f];let m=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,x])=>m&x).map(([x])=>x),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),Jn(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var Yo=`
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --swr-surface: ${H.background};
  --swr-accent: var(--signature-wind-rose-color,#4db6ac);
  --swr-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --swr-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--swr-surface)));
  font-family: ${H.fontFamily};
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: ${H.radius};
  border: ${H.border};
  box-shadow: ${H.shadow};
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

`;var Yn=new WeakMap;function jc(e,t){let n=ee(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function Zo(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=ee(a.lu??a.lc),o=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function Tc(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:o=null,calmThreshold:s=0}){let l=Zo(e?.[i],A=>jc(A,r)),c=a?Zo(e?.[a],ee):[],d=Array(16).fill(0),f=Array.from({length:16},()=>Array(4).fill(0)),g=Array(16).fill(0),m=Array(16).fill(null),x=0,b=0,h=t,v=null,w=null,_=0,S=0;for(;h<n;){for(;x<l.length&&l[x].time<=h;)v=l[x++].value;for(;b<c.length&&c[b].time<=h;)w=c[b++].value;let A=Math.min(n,l[x]?.time??n,c[b]?.time??n),E=A-h;if(!a||w!==null&&w>=0){if(a&&w<=s)_+=E;else if(v!==null){let p=Math.round(v/22.5)%16;if(d[p]+=E,S+=E,a&&E>0&&(g[p]+=w*E,m[p]=Math.max(m[p]??w,w),o!==null)){let j=w*o;f[p][j<5?0:j<10?1:j<20?2:3]+=E}}}h=A}let k=S?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:f,speedTotals:g,speedMaxima:m,wind:S,calm:_,covered:S+_,dominant:k,start:t,end:n}}function qc(e){let t=Un(e,Yo),n=Y("div","swr-card"),i=Y("div","swr-toolbar"),a=Y("div","swr-tabs");ce(a,"role","group"),i.append(a);let r=Y("div","swr-chart"),o=Y("svg","swr-svg",!0);ce(o,"viewBox","0 0 320 320"),ce(o,"role","group");for(let z of[39,79,118]){let N=Y("circle","swr-grid",!0);ce(N,"cx",160),ce(N,"cy",160),ce(N,"r",z),o.append(N)}let s=Y("path","swr-grid",!0);ce(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(z,N)=>{let M=Y("path","swr-band swr-band-"+N,!0);return ce(M,"aria-hidden",!0),o.append(M),M})),c=Array.from({length:16},()=>{let z=Y("path","swr-sector",!0);return ce(z,"role","button"),o.append(z),z}),d=[[160,22],[298,160],[160,298],[22,160]].map(([z,N])=>{let M=Y("text","swr-cardinal",!0);return ce(M,"x",z),ce(M,"y",N),o.append(M),M}),f=Y("div","swr-tooltip");ce(f,"role","status"),f.hidden=!0,r.append(o,f);let g=Y("div","swr-legend");ce(g,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((z,N)=>{let M=Y("div","swr-legend-item"),O=Y("span","swr-swatch swr-band-"+N),B=Y("span");return ce(O,"aria-hidden",!0),_e(B,z),M.append(O,B),g.append(M),B}),x=Y("div","swr-legend-unit");_e(x,"km/h"),g.append(x);let b=Y("div","swr-status");ce(b,"role","status");let h=Y("div","swr-footer"),v=Y("div"),w=Y("div","swr-frequency"),_=Y("div","swr-calm"),S=Y("div","swr-label"),k=Y("div","swr-value");v.append(S,k);let A=Y("div","swr-label"),E=Y("div","swr-value");w.append(A,E);let p=Y("div","swr-label"),j=Y("div","swr-value");_.append(p,j),h.append(v,w,_),n.append(i,r,g,b,h),t.append(n);let y={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:o,sectors:c,bands:l,cardinals:d,tooltip:f,legend:g,legendLabels:m,status:b,footer:h,dominantLabel:S,dominantValue:k,frequencyLabel:A,frequencyValue:E,calm:_,calmLabel:p,calmValue:j,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};y.clearTimer=()=>{clearTimeout(y.timer),y.timer=null},y.active=()=>!y.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let T=y.active();return y.resize=new ResizeObserver(()=>{let z=y.active();T!==z&&(T=z,z?y.load():y.clearTimer())}),y.resize.observe(t),y.schedule=()=>{if(y.clearTimer(),y.active()&&y.directionEntity&&typeof y.hass.callWS=="function"){let z=y.cache.get(y.period),N=y.retryAt||(z?.loadedAt||Date.now())+y.refresh*1e3,M=y.inFlight?y.refresh*1e3:Math.max(1e3,N-Date.now());y.timer=setTimeout(()=>{y.active()&&y.load()},M)}},y.dispose=()=>{y.disposed=!0,y.generation++,y.clearTimer(),y.cache.clear(),y.resize.disconnect(),y.connection?.removeEventListener?.("ready",y.retryHistory),document.removeEventListener("visibilitychange",y.visibility),t.remove()},y.retryHistory=()=>{y.phase!=="error"||y.disposed||(y.retryAt=0,y.load())},y.visibility=()=>{document.hidden?y.clearTimer():y.active()&&y.load()},document.addEventListener("visibilitychange",y.visibility),n.addEventListener("click",z=>{z.stopPropagation()}),r.addEventListener("click",z=>{c.includes(z.target)||(y.selected=null,y.hovered=null,y.render())}),c.forEach((z,N)=>{let M=()=>{y.hovered=null,y.selected=y.selected===N?null:N,y.render()};z.addEventListener("pointerenter",O=>{O.pointerType!=="touch"&&(y.hovered=N,y.render())}),z.addEventListener("pointerleave",()=>{y.hovered=null,y.render()}),z.addEventListener("click",O=>{O.stopPropagation(),M()}),z.addEventListener("keydown",O=>{O.key==="Enter"||O.key===" "?(O.preventDefault(),O.stopPropagation(),M()):O.key==="Escape"&&(y.selected=null,y.hovered=null,y.render())})}),y.load=async()=>{if(y.clearTimer(),!y.active())return;if(!y.directionEntity||typeof y.hass.callWS!="function"){y.phase="configuration",y.render();return}let z=y.period,N=y.cache.get(z);if(N&&Date.now()-N.loadedAt<y.refresh*1e3){y.phase="ready",y.render(),y.schedule();return}if(y.retryAt>Date.now()){y.render(),y.schedule();return}if(y.inFlight){y.schedule();return}let M=++y.generation,O=Date.now(),B=O-z*36e5;y.inFlight=!0,y.phase=N?"ready":"loading",y.render();try{let ge=await y.hass.callWS({type:"history/history_during_period",start_time:new Date(B).toISOString(),end_time:new Date(O).toISOString(),entity_ids:[...new Set([y.directionEntity,y.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(y.disposed||M!==y.generation)return;y.cache.set(z,{data:Tc(ge,B,O,y),loadedAt:Date.now()}),y.retryAt=0,y.phase="ready"}catch{if(y.disposed||M!==y.generation)return;y.phase="error",y.retryAt=Date.now()+y.refresh*1e3}finally{!y.disposed&&M===y.generation&&(y.inFlight=!1,y.render(),y.schedule())}},y.format=z=>y.number.format(z),y.duration=(z,N=!1)=>{let M=Math.round(z/6e4);return M<60?y.format(M)+" min":y.format(Math.floor(M/60))+" h"+(M%60?" "+(N?y.format(M%60).padStart(2,y.format(0)):y.format(M%60)+" min"):"")},y.sectorPath=(z,N,M=6)=>{let O=(te,I)=>{let q=(I-90)*Math.PI/180;return[160+te*Math.cos(q),160+te*Math.sin(q)].map(re=>re.toFixed(2)).join(" ")},B=z*22.5-9.5,ge=z*22.5+9.5;return"M "+O(M,B)+" L "+O(N,B)+" A "+N.toFixed(2)+" "+N.toFixed(2)+" 0 0 1 "+O(N,ge)+" L "+O(M,ge)+" A "+M.toFixed(2)+" "+M.toFixed(2)+" 0 0 0 "+O(M,B)+" Z"},y.render=()=>{if(y.disposed)return;let z=[y.phase,y.period,y.cache.get(y.period)?.loadedAt,y.selected,y.hovered,y.formatKey,y.inFlight,y.showPeriodButtons].join("|");if(y.renderKey===z)return;y.renderKey=z,i.hidden=!y.showPeriodButtons,_e(S,y.labels.dominant),_e(A,y.labels.frequency),_e(p,y.labels.calmShort),_.hidden=!y.speedEntity,ce(h,"data-has-calm",!!y.speedEntity),ce(a,"aria-label",y.labels.period),ce(o,"aria-label",y.labels.rose),[1,24,168].forEach((te,I)=>{let q=y.tabNodes[I];q||(q=Y("button","swr-tab"),q.type="button",a.append(q),y.tabNodes[I]=q,q.addEventListener("click",re=>{re.stopPropagation(),y.period!==te&&(y.period=te,y.selected=null,y.hovered=null,y.generation++,y.inFlight=!1,y.retryAt=0,y.load())})),_e(q,y.labels.tabs[I]),ce(q,"aria-pressed",y.period===te)}),d.forEach((te,I)=>_e(te,y.labels.cardinals[I]));let N=y.cache.get(y.period),M=N?.data,O=y.phase==="ready"&&M?.wind>0;r.hidden=!O,b.hidden=O,f.hidden=!0;let B=O&&y.speedEntity&&y.speedFactor!==null;if(g.hidden=!B,ce(o,"data-speed-bands",!!B),ce(g,"aria-label",y.labels.speedBands),ce(n,"aria-busy",!!y.inFlight),_e(b,y.phase==="ready"?M?.calm>0?y.labels.calm:y.labels.empty:y.labels[y.phase]||y.labels.loading),_e(k,O?y.labels.directions[M.dominant]:y.phase==="ready"&&M?.calm>0?y.labels.calmShort:"—"),_e(E,O?y.format(M.bins[M.dominant]/M.wind*100)+" %":"—"),_e(j,y.speedEntity&&y.phase==="ready"&&M?.covered>0?y.duration(M.calm,!0):"—"),ce(h,"title",M&&y.phase==="ready"?y.labels.coverage+" "+y.duration(M.covered)+" / "+y.duration(M.end-M.start)+(y.speedEntity?" · "+y.labels.calmShort+" "+(M.covered>0?y.duration(M.calm):"—"):""):""),ce(h,"aria-description",h.getAttribute("title")),!O)return;let ge=y.formatKey+"|"+y.speedUnit+"|"+!!B;if(y.chartData!==M||y.chartKey!==ge){y.chartData=M,y.chartKey=ge;let te=Math.max(...M.bins);y.sectorDetails=c.map((I,q)=>{let re=M.bins[q],ne=re/M.wind*100,oe=y.labels.directions[q]+" · "+y.format(ne)+" %",xe=y.speedEntity&&re?`
`+y.labels.mean+" : "+y.format(M.speedTotals[q]/re)+(y.speedUnit?" "+y.speedUnit:"")+`
`+y.labels.maximum+" : "+y.format(M.speedMaxima[q])+(y.speedUnit?" "+y.speedUnit:""):"",ue=oe+" · "+y.duration(re)+xe,se=0,F=G=>Math.sqrt(36+13888*G/te);return l[q].forEach((G,K)=>{let le=B?M.speedBins[q][K]:0;ce(G,"d",le?y.sectorPath(q,F(se+le),F(se)):""),se+=le}),ce(I,"d",re?y.sectorPath(q,Math.sqrt(36+13888*re/te)):""),ce(I,"tabindex",re?0:-1),ce(I,"aria-hidden",!re),ce(I,"aria-label",ue),xe?oe+`
`+y.labels.duration+" : "+y.duration(re)+xe:ue})}c.forEach((te,I)=>{ce(te,"aria-pressed",y.selected===I),(y.hovered??y.selected)===I&&M.bins[I]&&(_e(f,y.sectorDetails[I]),f.hidden=!1)})},y}function Qo(e){Yn.get(e)?.dispose(),Yn.delete(e)}function es(e,t,n){let i=Yn.get(e);i||(i=qc(e),Yn.set(e,i)),i.hass=n;let a=t,r=t.entity,o=a.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,d=a.show_period_buttons!==!1,f=[r,o,s].join("|"),g=i.connection!==n.connection;g&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==f||g)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=f,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let m=Gn(n),x=m.toLowerCase().startsWith("fr"),b=n.locale?.number_format,h=m+"|"+b;i.formatKey!==h&&(i.number=Te(n,1),i.formatKey=h),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let v=f+"|"+c;i.active()?i.loadKey!==v||!i.timer&&!i.inFlight?(i.loadKey=v,i.load()):i.render():i.clearTimer(),Jn(i,n,t)}var ts=`:host {display:block; min-width:0}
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
  border-radius: ${H.radius} !important;
  border: ${H.border} !important;
  box-shadow: ${H.shadow};
  background: ${H.background};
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
  font-family: ${H.fontFamily};
  color:var(--primary-text-color);
  font-weight:var(--signature-font-weight-normal,400);
  --sf-surface: ${H.background};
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
`;var Zn=[1,2,3,4,5,6],Fc=0;function ve(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function nn(e,t){e.textContent!==t&&(e.textContent=t)}function Se(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&ve(i,"class",t),i}var ra=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function ns(e,t,n){let i=n/(ra(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function Ic(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,ra(t,a)*.78,ra(a,n)*.56),o=ns(a,t,r),s=ns(a,n,r);i+=` L${o.join(" ")} Q${a.join(" ")} ${s.join(" ")}`}return`${i} L${n.join(" ")}`}function Oc(e,t){let n=Se("g","sf-edge",!0),i=Se("defs",void 0,!0),a=Se("linearGradient",void 0,!0);ve(a,"id",t+"-light");for(let[c,d]of[["0%","0"],["66%",".88"],["100%","1"]]){let f=Se("stop","sf-reflection-color",!0);ve(f,"offset",c),ve(f,"stop-opacity",d),a.appendChild(f)}let r=Se("mask",void 0,!0);ve(r,"id",t+"-mask"),ve(r,"maskUnits","userSpaceOnUse");for(let[c,d]of[["x",0],["y",0],["width","100%"],["height","100%"]])ve(r,c,d);let o=Se("path","sf-mask-stroke",!0);r.appendChild(o),i.append(a,r);let s=Se("path","sf-line",!0),l=Se("g","sf-reflections",!0);return ve(l,"mask",`url(#${t}-mask)`),n.append(i,s,l),e.appendChild(n),{group:n,line:s,maskStroke:o,pulses:l,gradient:t+"-light",particles:[]}}function is(e){let t=Se("style");t.textContent=ts;let n=Se("ha-card"),i=Se("div","sf-canvas");ve(i,"role","group");let a=Se("svg","sf-wires",!0);ve(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o="signature-flow-"+ ++Fc,s=g=>{g.key==="Tab"&&ve(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",d=g=>{let m=(g.animation?.currentTime??0)%1e3/1e3;return g.motionDirection<0?1-m:m},f=(g,m)=>{g.animation.currentTime=Math.min((g.motionDirection<0?1-m:m)*1e3,999.9999)};r.updateMotion=g=>{let m=!!(g.direction&&!g.hidden&&g.length&&g.speed),x=r.motionPreference?.matches;if(!m||x){g.particles.forEach(k=>{ve(k.flow,"display","none"),x?(k.animation?.cancel(),k.animation=null):k.animation&&k.animation.playState!=="paused"&&k.animation.pause()});return}if(!c||document.hidden){for(let{animation:k}of g.particles)k&&k.playState!=="paused"&&k.pause();return}let b=Math.min(24,Math.max(8,g.length*.6)),h=Math.min(g.demand,Math.max(1,Math.floor(g.length/(b+12)))),v=g.count!==h||g.spacedLength!==g.length,w=g.particles[0]?.animation?d(g.particles[0]):0;for(;g.particles.length<h;){let k=Se("g","sf-flow",!0),A=Se("rect","sf-reflection",!0);ve(A,"fill",`url(#${g.gradient})`),ve(A,"y",-2.7),ve(A,"height",5.4),ve(A,"rx",2.7),k.appendChild(A),k.style.setProperty("offset-path",g.motion),g.pulses.appendChild(k),g.particles.push({flow:k,reflection:A})}let _=g.direction<0?"reverse":"normal",S=g.speed/g.length;g.particles.forEach((k,A)=>{if(ve(k.flow,"display",A<h?"inline":"none"),A>=h){k.animation&&k.animation.playState!=="paused"&&k.animation.pause();return}ve(k.reflection,"width",b),ve(k.reflection,"x",2.7-b);let E=v||!k.animation?(w+A/h)%1:d(k);k.animation?(k.motionDirection!==g.direction||v)&&(k.motionDirection!==g.direction&&k.animation.effect.updateTiming({direction:_}),k.motionDirection=g.direction,f(k,E)):(k.animation=k.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:_}),k.motionDirection=g.direction,k.rate=null,f(k,E)),k.rate!==S&&(k.animation.updatePlaybackRate(S),k.rate=S),k.animation.playState==="paused"&&k.animation.play()}),g.count=h,g.spacedLength=g.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=g=>{typeof requestAnimationFrame=="function"&&((g===void 0?Zn:[g]).forEach(m=>r.fitTargets.add(m)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let m=[...r.fitTargets].filter(h=>!r.nodes[h].el.hidden),x=m.map(h=>r.nodes[h]);r.fitTargets.clear(),x.forEach(h=>{h.number.style.fontSize=""});let b=x.map(h=>{let v=h.number.getBoundingClientRect().width,w=h.value.parentElement.getBoundingClientRect().width-h.unit.getBoundingClientRect().width-2;return v>w&&w>0?parseFloat(getComputedStyle(h.value).fontSize)*w/v:null});x.forEach((h,v)=>{b[v]!==null&&(h.number.style.fontSize=b[v]+"px")}),r.updateLeftConnections(m)})))},r.updateLeftConnections=(g=[1,2,3])=>{if(!r.center)return;let m=g.filter(w=>[1,2,3].includes(w)&&!r.edges[w].hidden&&(w===2||i.classList.contains("sf-narrow")));if(!m.length)return;let{x,y:b}=r.center,h=i.getBoundingClientRect().left;m.map(w=>{let _=r.nodes[w],S=w===2?b:r.center[w],k=(_.unit.textContent?_.unit:_.number).getBoundingClientRect().right,A=Math.min(x-10,k-h+12);return[w,w===2?[[A,b],[x,b]]:[[A,S],[x,S],[x,b]]]}).forEach(([w,_])=>r.route(w,_))},r.draw=()=>{let g=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",g);let m=i.getBoundingClientRect();if(!m.width||!m.height)return;let x=m.width-(g?8:0);i.classList.toggle("sf-narrow",x<460),i.classList.toggle("sf-small",x<352);let b=E=>{let p=r.nodes[E].el.getBoundingClientRect();return{left:p.left-m.left,right:p.right-m.left,top:p.top-m.top,bottom:p.bottom-m.top,cx:(p.left+p.right)/2-m.left,cy:(p.top+p.bottom)/2-m.top}},h=b(1),v=b(3),w=b(5),_=m.width/2,S=m.height*r.middlePosition/100;r.center={x:_,y:S,1:h.cy,3:v.cy},ve(a,"viewBox","0 0 "+m.width+" "+m.height);let k=r.route=(E,p)=>{let j=r.edges[E],y=Ic(p);if(j.line.getAttribute("d")===y)return;let T=j.length&&j.points?.length===p.length&&j.points.slice(1).every((O,B)=>O[0]===p[B+1][0]&&O[1]===p[B+1][1]),z=j.particles[0],N=T&&z?.animation?(1-d(z))*j.length:null;ve(j.line,"d",y),ve(j.maskStroke,"d",y);let M='path("'+y+'")';j.motion=M,j.particles.forEach(O=>O.flow.style.setProperty("offset-path",M)),j.length=j.line.getTotalLength(),j.points=p,N!==null&&j.length&&f(z,Math.max(0,Math.min(1,1-N/j.length))),r.updateMotion(j)},A=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!A&&k(1,[[_,h.bottom],[_,S]]),r.updateLeftConnections(),r.edges[5].hidden||k(5,[[_,S],[w.left,S]]),!r.edges[3].hidden&&!A&&k(3,[[_,v.top],[_,S]]);for(let E of[4,6]){if(r.edges[E].hidden)continue;let p=b(E);if(E===4){let j=r.nodes[E],y=Math.max(0,j.label.getBoundingClientRect().top-m.top-p.top),T=Math.max(j.number.getBoundingClientRect().bottom,j.unit.textContent.trim()?j.unit.getBoundingClientRect().bottom:-1/0,j.secondary.textContent.trim()?j.secondary.getBoundingClientRect().bottom:-1/0)-m.top,z=Math.max(0,p.bottom-T-y);k(E,[[p.cx,p.bottom-z],[p.cx,w.top-z]])}else k(E,[[p.cx,p.top],[p.cx,w.bottom]])}r.fitValues(),ve(r.junction,"cx",_),ve(r.junction,"cy",S)};for(let g of Zn){let m=Se("div","sf-node sf-slot-"+g),x=Se("span","sf-icon"),b=Se("ha-icon");b.setAttribute("aria-hidden","true"),x.appendChild(b),x.appendChild(Se("ha-ripple"));let h=Se("span","sf-content"),v=Se("span","sf-label"),w=Se("span","sf-value"),_=Se("span"),S=Se("span","sf-unit");w.append(_,S);let k=Se("span","sf-secondary");for(let A of[m,w,k])A.dataset.pinIndex=String(g);h.append(v,w,k),m.append(x,h),i.appendChild(m),r.nodes[g]={el:m,icon:b,label:v,value:w,number:_,unit:S,secondary:k,iconBox:x},r.edges[g]=Oc(a,o+"-"+g)}return r.junction=Se("circle","sf-junction",!0),ve(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(g=>{let{intersectionRect:m}=g.at(-1),x=m.width>0&&m.height>0;c!==x&&(c=x,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(g=>g.particles.forEach(m=>m.animation?.cancel()))},r}var sa=(e,t,n)=>Math.min(n,Math.max(t,e)),Qn=new WeakMap,os=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function $c(e,t){if(typeof e!="string")return;if(os.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function as(e,t,n,i,a){let r=n[i],o=$c(r,a),s=o&&e.states?.[o],l=typeof r=="string"&&os.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,d,f="";if(l){let g=ee(s?.state),m=g===null?null:ee(g*(ee(i==="primary"?t.primary_scale:1)??1));if(m!==null)d=m===g?Ee(e,o).value:We(e,m,o),f=String(c??s.attributes?.unit_of_measurement??"");else{let x=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),b=(e.locale?.language||e.language||"").startsWith("fr");d=x?i==="primary"?"—":b?"Indisponible":"Unavailable":s.state}}else{let g=t[i];d=String((g&&typeof g=="object"?g.text:g)??"").trim(),d?f=String(c??""):i==="primary"&&(d="—")}return{entity:o,state:s,direct:l,value:d,unit:f}}function Wc(e,t,n,i){let a=n.direct?n.state:void 0,r=ee(a?.state),o=ee(e.primary_scale)??1,s=r===null?null:ee(r*o*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,ee(e.deadband)??0),d=e.animate===!1||s===null||Math.abs(s)<=c?0:Math.sign(s),f=(S,k)=>ee(e.animation?.[S])??ee(t.animation?.[S])??k,g=sa(Math.floor(f("max_arrows",5)),1,12),m=Math.max(1,f("reference",1e4)),x=l==="kW"?1e3:l==="MW"?1e6:1,b=Math.min(1,Math.abs(s??0)*x/m),h=1+(g-1)*b,v=i===void 0||Math.abs(h-i)>.6?Math.round(h):i,w=Math.max(1,f("speed",24)),_=d?Math.round(w*(1+1.6*Math.sqrt(b))):w;return{direction:d,demand:sa(v,1,g),speed:_}}function oa(e,t,n,i,a,r){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:a[r+"tap_action"]??o,hold_action:a[r+"hold_action"]??o,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};be(e,t,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return ve(e,"aria-disabled",!l),ve(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function rs(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:cn(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&Ae(t,n,i),e.badge&&e.iconBox.append(e.badge))}function ss(e,t,n,i=t){let a=Qn.get(e);(!a||a.host.parentNode!==e)&&(la(e),a=is(e),Qn.set(e,a));let r=a.hass,o=a.config===t&&a.original===i&&r&&r.language===n.language&&xt(r,n)&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let s=t.slots||{},l=b=>!!(s[b]&&s[b].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),f=l(3)||l(6),g=d===f?50:d?75:25,m=sa(ee(t.height)??310,280,600),x=!a.drawn||g!==a.middlePosition||m!==a.height;a.middlePosition=g,a.height=m,a.host.style.setProperty("--sf-full-height",m+"px"),ve(a.host,"data-sf-rows",1+Number(d)+Number(f)),a.canvas.style.setProperty("--sf-middle-position",g+"%"),ve(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let b of Zn){let h=a.nodes[b],v=a.edges[b],w=s[b]||{},_=i.slots?.[b]||w,S=!l(b),k=S||[4,6].includes(b)&&!l(5);if((h.el.hidden!==S||v.hidden!==k)&&(x=!0),h.el.hidden=S,v.hidden=k,ve(v.group,"display",k?"none":"inline"),S){v.wasHidden=!0,a.updateMotion(v);continue}if(o&&h.sourceIds&&h.sourceIds.every((B,ge)=>n.states?.[B]===h.sourceStates[ge])){rs(h,n,t,h.sourceIds);continue}let A=as(n,w,_,"primary",t.entity),E=as(n,w,_,"secondary",t.entity),p=E.value+(E.unit?" "+E.unit:""),j=String(w.name??A.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+b),y=me(w.color,"var(--secondary-text-color, #676767)"),T=w.icon||A.state?.attributes?.icon||"mdi:flash",z=Wc(w,t,A,v.demand),N=v.wasHidden!==k||v.direction!==z.direction||v.speed!==z.speed||v.demand!==z.demand;Object.assign(v,z,{wasHidden:k}),h.el.style.getPropertyValue("--sf-color")!==y&&(h.el.style.setProperty("--sf-color",y),v.group.style.setProperty("--sf-color",y)),(h.number.textContent!==A.value||h.unit.textContent!==(A.unit?" "+A.unit:""))&&a.fitValues(b),b===4&&h.secondary.textContent!==p&&(x=!0),nn(h.label,j),nn(h.number,A.value),nn(h.unit,A.unit?" "+A.unit:""),nn(h.secondary,p),ve(h.secondary,"title",p),ve(h.icon,"icon",T),ve(v.group,"data-direction",z.direction),N&&a.updateMotion(v);let M=[...new Set([A.entity,E.entity].filter(Boolean))];h.sourceIds=M,h.sourceStates=M.map(B=>n.states?.[B]),rs(h,n,t,M),ve(h.el,"aria-label",[j,A.value+(A.unit?" "+A.unit:""),p].filter(Boolean).join(" · ")),ve(h.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+j),oa(h.el,n,e.host,A.entity,w,""),oa(h.value,n,e.host,A.entity,w,"primary_");let O=oa(h.secondary,n,e.host,E.entity,w,"secondary_");h.secondary.classList.toggle("sf-detail",!!p&&O),p||ve(h.secondary,"tabindex",-1)}je(a.host,n,t,ze(i)),ve(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),x&&a.draw(),a.drawn=!0}function la(e){Qn.get(e)?.dispose(),Qn.delete(e)}var Dt=new WeakMap,ei={action:"more-info"},ls=bn+At+`
:host([hidden]),[hidden]{display:none!important}
ha-card.equipment{display:block;position:relative;padding:0;min-height:0}
ha-card.hue-scene,ha-card.hue-brightness{border:0}
ha-card:is(.hue-scene,.hue-brightness)::after{content:'';position:absolute;inset:0;border:${H.border};border-radius:inherit;pointer-events:none}
.preset-main{width:100%;min-width:0;min-height:44px;text-align:start}
.name{white-space:normal;overflow-wrap:anywhere;font-weight:var(--signature-font-weight-semibold,600)}
.state{font-size:var(--signature-secondary-font-size,13px);color:var(--secondary-text-color);white-space:pre-line}
.hue-tile{width:100%;position:relative;display:grid;justify-items:center;align-content:center;overflow:hidden;border-radius:${H.radius};box-sizing:border-box}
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
.color-control .graduated{padding-block-end:5px}
.graduated .hue-scale{margin:10px 0 0}
.hue-scale[data-unset] .knob{border-color:var(--secondary-text-color,#777);background:var(--surface)}
.group{padding:10px;display:grid;gap:8px;container-type:inline-size}
`;function an(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function ti(e){let t=Dt.get(e);t&&(Dt.delete(e),t.delegated&&wn(e))}function Dc(e,t){let n=Dt.get(e);if(n&&n.kind===t)return n;ti(e);let i=u("style");i.textContent=ls;let a=u("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},Dt.set(e,n),n}function Rc(e,t,n){let i=ze(t);e.badge??=u("span","badge-slot",e.card);let a=Ae(n,t,i);e.badge.replaceChildren(...a?[a]:[]),je(e.card,n,t,i)}function Bc(e,t,n){let i=Dt.get(e);if(i?.kind!=="animation"&&(ti(e),i={kind:"animation",delegated:!0,root:e},Dt.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,o)=>{i.animations[o]&&(a[o]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=us(n,t)),vn(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=u("style","",e),i.style.textContent=ls),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let o=e.querySelector('[data-pin-index="'+(r+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function cs(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&!!n?.states?.[e.selection_entity]&&n.states[e.selection_entity].state===(e.name??t?.attributes?.friendly_name)&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function Vc(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function ds(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function us(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return qe(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let o=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?o?"Éteinte":"Off":Number.isFinite(r)?ds(a)+" %":o?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?qe(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function Hc(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function ps(e,t,n){let i=u("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?J("mdi:lightbulb"):null;a&&i.append(a);let r=u("span","name",i),o=t==="light"?u("span","state",i):null;return{button:i,name:r,state:o,icon:a,mode:t}}function ms(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:o}=cs(n,a,i),s=n.name??a?.attributes?.friendly_name??n.entity??"";L(e.name,s),e.button.disabled=!r,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",Vc(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:ei;else{e.state.hidden=n.show_state===!1,L(e.state,us(i,n));let c=bt(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?a?.state==="on"?me(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=me(n.icon_color,c?"rgb("+c.join(",")+")":d),on(e.icon,!!c,i.themes?.darkMode),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:ei}be(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function Kc(e,t,n,i){e.card.setAttribute("role","group"),e.card.setAttribute("aria-label",n.name??an(i,"Scènes","Scenes"));let a=n.items??[],r=e.rows??=[];for(;r.length>a.length;)r.pop().button.remove();a.forEach((o,s)=>{let l=r[s];if(!l){l=r[s]=ps(e.card,"scene",s+1),l.button.className="scene-choice";let c=u("span","swatch");c.setAttribute("aria-hidden","true"),l.button.prepend(c)}ms(l,t,{selection_entity:n.selection_entity,selection_light:n.selection_light,tap_action:n.tap_action,double_tap_action:n.double_tap_action,hold_action:n.hold_action??ei,...o},i)})}function fs(e,t,n,i,a){return dn(n,i,r=>{let o=e.config.entity,s=a(o,r);return s?we(e.hass,t,o,s,n):!1})}function ca(e,t){return e.mode==="brightness"&&e.brightness_style==="graduated"&&e.entity?.startsWith("light.")&&ht(t)}function Uc(e,t){let n=c=>`color-mix(in srgb,hsl(${c} 100% 50%) 90%,var(--ink))`,i=Ke(e.wrap,{intervals:20,markColor:c=>n(c*360)}),{input:a,scale:r}=i;r.classList.add("hue-scale"),a.dataset.pinIndex="3",i.setBounds(0,360,1);function o(c,d){r.toggleAttribute("data-unset",c==null),r.style.setProperty("--tone",n(c??0)),i.paint(c??0,c==null?an(e.hass,"Aucune teinte","No hue"):c+"°",d)}let s=(c,d)=>({action:"perform-action",perform_action:"light.turn_on",target:{entity_id:c},data:{hs_color:[d,100]}}),l=fs(e,t,a,o,s);return a.addEventListener("pointerup",c=>{if(c.button!==0||a.disabled||!r.hasAttribute("data-unset"))return;let d=e.config.entity;we(e.hass,t,d,s(d,0),a)!==!1&&o(0)}),(c,d)=>{let f=c.attributes.hs_color,m=c.state==="on"&&Number.isFinite(f?.[0])&&f[1]>0?Math.round(f[0]):null,x=m===0&&a.valueAsNumber===360?360:m;l(x,!["on","off"].includes(c.state),an(e.hass,"Teinte","Hue")+" · "+d)}}function Jc(e,t,n,i){let a=u("div","brightness",e),r=u("div","brightness-header",a),o=u("button","preset-main",r),s=J("mdi:lightbulb");u("span","icon",o).append(s);let l=u("span","name",o),c=u("output","",o),d=u("button","switch",r);d.setAttribute("role","switch"),d.dataset.pinIndex="2",a.classList.toggle("graduated",n);let f=n?Ke(a,{intervals:20,majorEvery:5,labels:!0}):null,g=f?.input??u("input","solid",a);g.type="range",g.min="0",g.max="100",g.step="1",g.dataset.pinIndex="1";function m(b,h=!1){let v=b==null?"—":b+" %";f?f.paint(b??0,v,h):(h||(g.value=String(b??0)),g.style.setProperty("--brightness",g.value+"%"),g.setAttribute("aria-valuetext",v)),L(c,v)}let x={wrap:a,button:o,name:l,icon:s,power:d};return x.updateLevel=fs(x,t,g,m,Hc),i&&(x.updateHue=Uc(x,t)),d.addEventListener("click",()=>{let b=x.config.entity,h=x.hass.states[b]?.state==="on";we(x.hass,t,b,{action:"perform-action",perform_action:h?"light.turn_off":"light.turn_on",target:{entity_id:b}},d)}),x}function Gc(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=ds(a),{available:o}=cs(n,a,i),s=a?.attributes?.supported_color_modes,l=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(d=>d==="onoff"||d==="unknown");e.wrap.style.setProperty("--accent",me(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let c=n.name??a?.attributes?.friendly_name??n.entity??"";L(e.name,c),e.power.hidden=n.show_power_switch!==!0,e.power.hidden||(e.power.disabled=!n.entity?.startsWith("light.")||!["on","off"].includes(a?.state),e.power.setAttribute("aria-checked",String(a?.state==="on")),e.power.setAttribute("aria-label",an(i,"Marche/arrêt","Power")+" · "+(a?.attributes?.friendly_name||c))),e.updateLevel(r,l,an(i,"Luminosité","Brightness")+" · "+c),e.updateHue?.(a,c),be(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??ei})}function gs(e,t,n){let i=t.mode||"light";if(i==="animation"){Bc(e,t,n);return}let a=i==="brightness"&&t.brightness_style==="graduated",r=ca(t,n.states?.[t.entity]),o=Dc(e,"hue-"+i+(a?" graduated-control":"")+(r?" color-control":"")),s=e.host;i==="brightness"?(o.control??=Jc(o.card,s,a,r),Gc(o.control,s,t,n)):i==="scene_grid"?Kc(o,s,t,n):(o.tile??=ps(o.card,i==="scene"?"scene":"light"),ms(o.tile,s,t,n)),Rc(o,t,n)}var ni=new WeakMap,hs=new WeakMap,bs=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function da(e){return Array.isArray(e)?e.map(da):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,da(e[t])])):e}function Xc(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!bs(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:o,users:s,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(da(c));i.has(d)||i.set(d,c)}return i}function ua(e,t){let n=ni.get(e);n&&(ni.delete(e),n.session?.remove(n,t))}function xs(e){ua(e,!1)}function ys(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!o||!bs(i.users,a)){ua(e,!0);return}let s=ni.get(e);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.options===i){s.config=t,s.hass=n;return}let l=Xc(i,a,r),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.signature===c){Object.assign(s,{config:t,options:i,hass:n});return}ua(e,!0);let d={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:o,signature:c};if(ni.set(e,d),!l.size)return;let f=hs.get(o);f||hs.set(o,f=new Map);let g=JSON.stringify([a,c]),m=f.get(g);if(!m){let x=e.ownerDocument?.defaultView||window;m=ir(o,a,[...l.values()],x,()=>{f.get(g)===m&&f.delete(g)}),f.set(g,m)}d.session=m,m.add(d),m.start(d)}var Yc={compact:vn,square:no,thermostat:Qa,cover:Sr,humidifier:Nr,printer:Vr,gauge:Xr,details:Qr,activities:po,room:Ko,panel:Uo,header:Co,navigation:Eo,weather:Xo,wind_rose:es,flow:ss,hue:gs,schedule:gr,heating:kr},Zc={compact:wn,thermostat:er,cover:Cr,humidifier:Pr,printer:Hr,activities:uo,room:Kn,panel:Kn,header:Bn,navigation:Bn,weather:Go,wind_rose:Qo,flow:la,hue:ti,schedule:hr,heating:zr},Qc=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function ed(e,t){let n=["header","navigation"].includes(t)?Xi(e):void 0,i=new Set([...ze(e),...ln(e,n)]),a=new Set,r=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(r=!0),s.condition==="screen"&&typeof s.media_query=="string"&&a.add(s.media_query);for(let[l,c]of Object.entries(s))["pin","reactions"].includes(l)||(Qc(c)?i.add(c):typeof c=="object"&&o(c))}}return o(e),{ids:[...i],queries:a,location:r}}var pa=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static async getConfigElement(){return await import("./ha-signature-editor.js?v=361499a89a659bc5"),document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return xa(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;ya(t,n),t=ba(t,n),this._stop(),this._config=t,this._styles=[],this._fields=xo(t,this._styles),this._watch=ed(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;if(t==="compact"&&this._config?.compact_mode==="metrics")return 2;if(t==="humidifier")return this._config?.light_entity?4:2;if(t==="hue"&&this._config?.mode==="scene_grid")return Math.max(1,Math.ceil((this._config.items?.length??0)/2));if(t==="hue"&&this._config?.mode==="brightness")return ca(this._config,this._hass?.states?.[this._config.entity])?3:2;if(t==="printer"){let n=this._config??{},{pause:i,resume:a,stop:r}=Qt(this._hass?.entities,n.entity);return 1+(n.camera_entity?4:0)+(n.progress_entity||n.remaining_time_entity||n.end_time_entity||n.layer_entity||n.total_layers_entity||n.stage_entity||n.filament_weight_entity?1:0)+(n.nozzle_entity||n.bed_entity||n.chamber_entity?2:0)+(n.variant==="combined"?4*Math.ceil((n.ams_tray_entities?.length??0)/4):Math.ceil((n.ams_tray_entities?.length??0)/2))+(n.pause_action||n.resume_action||n.stop_action||!n.camera_entity&&n.light_entity||i||a||r?1:0)+(n.sections?.length??0)}return t==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):t==="gauge"?4+(this._config?.sections?.length??0):t==="heating"?3+(this._config?.items?.length??0):t==="schedule"?9:t==="details"?1+(this._config?.sections?.length??0):t==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return va(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),xs(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],Zc[this.constructor.kind]?.(this.shadowRoot),Ni(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){this._stop(),this._connection=t.connection,this._templates=yo(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()},t.entities),this._templateChanged=!0;let s=()=>{this._dirty=!0,this._schedule()};this._listeners.push(Ea(this._config,t.connection,s));for(let l of this._watch.queries){let c=matchMedia(l);c.addEventListener("change",s),this._listeners.push(()=>c.removeEventListener("change",s))}}if(!r&&i?.entities!==t.entities&&this._templates.refreshPrecision?.(t.entities),lr(this,this._config,t),ys(this,this._config,t),!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&xt(i,t)&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(s=>t.states[s]===i.states[s])&&(n!=="printer"||Object.values(Qt(t.entities,this._renderConfig?.entity)).every(s=>t.states[s]===i.states[s])))return;let o=fo(this._styles,t);(this._templateChanged||o)&&(this._templateChanged=!1,this._renderConfig=this._fields.length||this._styles.length?structuredClone(this._templates.config):this._config,go(this._renderConfig,this._styles),this._fields.length&&mi(this._config,this._renderConfig)),this._last=t,Yc[n](this.shadowRoot,this._renderConfig,t,this._config)}},vs=window.customCards??=[],ws=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(oi)){let r=si(e);customElements.get(r)||customElements.define(r,class extends pa{static kind=e}),vs.some(o=>o.type===r)||vs.push({type:r,get name(){return"Signature "+(ws()?t:n)},get description(){return ws()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
