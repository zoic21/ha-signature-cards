/*! Signature Cards v7.0.0 | GPL-3.0-only */
var bo={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},qt=new Map;function Se(e,t,n=0){let i=e.locale?.number_format,a=i==="system"?void 0:bo[i]??e.locale?.language??e.language,r=i!=="none",o=[a,r,n,t].join("|"),s=qt.get(o);return s||(s=new Intl.NumberFormat(a,{minimumFractionDigits:n,maximumFractionDigits:t,useGrouping:r,signDisplay:"negative"}),qt.size>=48&&qt.clear(),qt.set(o,s)),s}function zn(e,t){let n=e.states?.[t]?.attributes,i=e.entities?.[t]?.display_precision??n?.display_precision??n?.suggested_display_precision;return Number.isInteger(i)&&i>=0&&i<=20?i:void 0}function Ae(e,t,n,i){let a=zn(e,n);if(a!=null)return Se(e,a,a).format(t);let r=Math.min(20,String(t).split(/[eE]/)[0].split(".")[1]?.length??0);return Se(e,i??20,i==null?r:0).format(t)}var Ni={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function X(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Ni,i)?`var(--${i}-color, ${Ni[i]})`:globalThis.CSS?.supports("color",n)?n:t}function V(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Ti(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}var Pi=new WeakMap;function xo(e){let t=Pi.get(e);if(t&&t.source.length===e.length&&t.source.every((a,r)=>a.value===e[r]?.value&&a.color===e[r]?.color))return t.stops;let n=[],i=[];for(let a of e){let r=a?.value,o=a?.color;n.push({value:r,color:o});let s=V(r),l=Ti(o);s!==null&&l&&i.push({at:s,rgb:l})}return i.sort((a,r)=>a.at-r.at),Pi.set(e,{source:n,stops:i}),i}function yo(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=xo(e.values);if(!n.length)return null;let i=V(t);if(i===null)return"var(--secondary-text-color, #888)";let a=o=>`rgb(${o.join(", ")})`,r=n[0];for(let o=1;o<n.length;o++){let s=n[o];if(i<=s.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let l=(i-r.at)/(s.at-r.at);return a(r.rgb.map((c,d)=>Math.round(c+l*(s.rgb[d]-c))))}r=s}return a(r.rgb)}function ji(e,t){let n=t==="compact"||t==="hue"&&e.mode==="animation",i=e.icon_opacity_unavailable,a=i===.4||i==="0.4",r=n&&e.value_style==="button"&&e.value_background===!1,o=n&&e.secondary_swatch_attribute==="color"&&e.secondary_swatch_empty_attribute==="empty";if(!a&&!r&&!o&&!(n&&Object.hasOwn(e,"icon_rgb_outline")))return e;let s={...e};return a&&(s.dim_unavailable_icon??=!0,delete s.icon_opacity_unavailable),r&&(s.value_style="button_flat",delete s.value_background),o&&(s.show_spool_color??=!0,delete s.secondary_swatch_attribute,delete s.secondary_swatch_empty_attribute),n&&delete s.icon_rgb_outline,s}function Le(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,s=n.states?.[r?.entity||i]?.state,l=yo(r,s),c=X(t.color),d=l||X(t.background||t.color);e.style.color=l||X(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let m=!a||["unknown","unavailable"].includes(a.state),g=V(t.icon_opacity);i&&m&&(t.dim_unavailable_icon===!0?g=.4:t.dim_unavailable_icon==null&&(g=V(t.icon_opacity_unavailable)??g)),e.style.opacity=g===null?"":String(Math.max(0,Math.min(1,g)))}function tt(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function nt(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||tt(e))?n:void 0}function An(e,t){let n=r=>r.reduce((o,s,l)=>{let c=s/255,d=c<=.04045?c/12.92:((c+.055)/1.055)**2.4;return o+d*[.2126,.7152,.0722][l]},0),i=n(e);return(t==null?[255,28]:[t?28:255]).some(r=>{let o=n(e.map(s=>s*.16+r*.84));return(Math.max(i,o)+.05)/(Math.min(i,o)+.05)<3.05})}function It(e,t,n,i){let a=t&&Ti(e.style.color),r=!!(a&&An(a,n)),o=X(i,r?"var(--secondary-text-color,#5f6368)":"");e.style.stroke=o,e.style.strokeWidth=o?"1.5px":"",e.style.paintOrder=o?"stroke fill":"",e.toggleAttribute("data-low-contrast",r)}var Cn={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],printer:["Imprimante 3D","3D Printer","Caméra, progression, températures et filaments AMS.","Camera, progress, temperatures, and AMS filaments."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},Mn=e=>"signature-"+e.replaceAll("_","-"),vo=new Map(Object.keys(Cn).map(e=>["custom:"+Mn(e),e])),Ve=e=>vo.get(e?.type),Sn={thermostat:"climate",cover:"cover",humidifier:"humidifier",printer:"sensor"},je=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),Je={temperature_entity:"room-temperature",humidity_entity:"room-humidity"};function qi(e,t){if(e=ji(e,t),t!=="room"||!Object.keys(Je).some(i=>Object.hasOwn(e,i)))return e;let n={...e,sub_buttons:[...e.sub_buttons??[]]};for(let[i,a]of Object.entries(Je))je(e[i])&&!n.sub_buttons.some(r=>String(r?.css_class??"").split(/\s+/).includes(a))&&n.sub_buttons.push({entity:e[i],css_class:a}),delete n[i];return n}function Ii(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(je),o=c=>r.find(d=>d.startsWith(c+".")),s=c=>r.find(d=>a[d]?.attributes?.device_class===c),l=c=>c?{entity:c}:{};if(e==="printer")return l(r.find(c=>c.startsWith("sensor.")&&/_print_status$/.test(c)));if(Sn[e])return l(o(Sn[e]));switch(e){case"compact":return l(n.find(je)??o("sensor")??r[0]);case"gauge":return l(r.find(c=>{let d=a[c]?.state;return typeof d=="string"&&d.trim()&&Number.isFinite(Number(d))})??o("sensor")??r[0]);case"details":{let c=o("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(o("sensor")??r[0]);case"room":{let c=[];for(let d of["temperature","humidity"]){let m=s(d);m&&c.push({entity:m,css_class:Je[d+"_entity"]})}return{sub_buttons:c}}case"activities":{let c=o("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(o("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(o("light"))}}function wo(e){return e?.entity?je(e.entity):!!(e?.name&&e.tap_action)}function $i(e,t=Ve(e)){let n=Ve(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!je(e.entity))throw Error("Signature Cards: invalid entity.");let i=Sn[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="humidifier"&&e.light_entity&&(!je(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(n==="printer"){for(let[a,r]of[["camera_entity",/^(camera|image)\.[a-z0-9_]+$/],["light_entity",/^light\.[a-z0-9_]+$/]])if(e[a]&&!r.test(e[a]))throw Error(`Signature Cards: invalid printer ${a}.`);if(e.ams_tray_entities!=null&&(!Array.isArray(e.ams_tray_entities)||!e.ams_tray_entities.every(je)))throw Error("Signature Cards: AMS trays must be a list of entities.")}if(["thermostat","cover"].includes(n)&&e.automation_entity&&!je(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(n==="thermostat"){if(e.mode_entity&&!je(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.climate_controls!=null&&typeof e.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:o,badge:s}=e;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(o!=null&&(!Array.isArray(o)||o.length>3||o.some(l=>!je(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(s?.entity&&!je(s.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details","printer"].includes(n)&&e.sections!=null&&(!Array.isArray(e.sections)||e.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!wo(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(e.range){let{entity:a,min:r,max:o,step:s=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,o,s].every(Number.isFinite)||s<=0||r>=o||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((o-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="hue"&&e.mode==="scene_grid"&&e.items!=null&&(!Array.isArray(e.items)||e.items.some(a=>!/^scene\.[a-z0-9_]+$/.test(a?.entity))))throw Error("Signature Cards: each Hue grid item needs a scene entity.");if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!je(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function Fi(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details","printer"].includes(e)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:e==="panel"&&t.variant==="room_header"&&!t.entity?.startsWith("media_player.")?{columns:"full",rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.compact_mode==="metrics"||t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var _o=/^[a-z0-9_]+\.[a-z0-9_]+$/,ko=/^(entity|entity_id|entities|entity_ids|primary|secondary|value_secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,zo={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},Oi={unavailable:{icon:"mdi:help-network-outline",color:"red"},connectivity:{icon:"mdi:lan-disconnect",color:"orange"},unifi:{icon:"mdi:router-wireless",color:"teal"},battery:{icon:"mdi:battery-low",color:"amber"},execution_errors:{icon:"mdi:script-text-outline",color:"purple"},flapping:{icon:"mdi:pulse",color:"pink"},update_available:{icon:"mdi:update",color:"blue"},coherence:{icon:"mdi:check-network-outline",color:"red"},rule:{icon:"mdi:format-list-checks",color:"red"},alert:{icon:"mdi:alert-circle",color:"red"}},Ao={icon:"mdi:clock-outline",color:"orange"},Ln="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",Nn=new WeakMap,Wi=new WeakMap,En=new WeakMap;function Tn(e){return typeof e=="string"&&_o.test(e)}function ue(e){if(!e||typeof e!="object")return[];let t=Nn.get(e);if(t)return t;let n=new Set;function i(r){Tn(r)&&n.add(r)}function a(r,o){if(typeof r=="string"){if(ko.test(o)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let s of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(r))for(let s of r)a(s,o);else if(r&&typeof r=="object")for(let[s,l]of Object.entries(r))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(s)||a(l,s)}return i(e.entity),a(e,""),t=Object.freeze([...n]),Nn.set(e,t),t}function Pn(e,t){let n=e?.sensors?.[t];return Tn(n)?n:zo[t]}function _t(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function Ft(e,t){let n=e?.alert_manager,i=Ve(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(s=>_t(n,s?.alert_manager)):[];(!a||i==="header")&&r.push(n);let o=new Set;for(let s of r)s!==!1&&(o.add(Pn(s,"active")),o.add(Pn(s,"pending")));return[...o]}var Bi={records:new Map,truncated:!1};function So(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),Bi;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),Bi;let o=i.attributes?.alerts_revision;if(o!=null&&a?.revision===o&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let m of l){if(typeof m?.id!="string"||!Tn(m.entity_id))continue;let[g,p]=m.id.split(":");if(!g||!p)continue;let x=g==="rule"?null:g,b={id:m.id,pack:x,rule:x?null:p},h=s.get(m.entity_id);h?h.push(b):s.set(m.entity_id,[b])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:s,truncated:c};return e.set(n,{source:i,revision:o,count:r,index:d}),d}function $t(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function Co(e,t,n,i){let a=$t(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let c of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(c.pack??c.rule))continue;let d,m;if(c.pack){if(!Object.hasOwn(n?.packs||{},c.pack)&&!Object.hasOwn(a?.packs||{},c.pack))continue;d=$t(n?.packs,c.pack),m=$t(a?.packs,c.pack)}let g=[m,a,d,n];i==="pending"&&g.find(p=>p?.ignore_pending!=null)?.ignore_pending===!0||(!r||c.id<r.record.id)&&(r={record:c,policies:g})}if(!r)return null;let o=i==="pending"?Ao:$t(Oi,r.record.pack??"rule")??Oi.alert,s=o.icon,l=o.color==="red"?"var(--red-color, var(--error-color, #f44336))":X(o.color);for(let c of r.policies.reverse()){l=X(c?.colors?.[i],l);let d=c?.icons?.[i];typeof d=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(d)&&(s=d)}return{id:r.record.id,entity:t,state:i,icon:s,color:l}}function Ot(e,t,n=ue(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=Wi.get(a);r||Wi.set(a,r=new Map);let o=!1;for(let s of["active","pending"]){let l=So(r,e,Pn(i,s));o||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let m=Co(d,c,i,s);if(m)return{...m,truncated:o}}}return null}function pe(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Ot(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",r),o.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${Ln})`,o.style.boxShadow=`0 0 0 2px ${Ln}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function we(e,t,n,i){let a=n?.alert_manager?.color_card===!0?Ot(t,n,i):null,r=En.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),En.delete(e);return}let o=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${Ln})`,En.set(e,{original:o,applied:e.style.backgroundColor})}function jn(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(Nn.set(t,Object.freeze([...new Set([...ue(e),...ue(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>jn(n,t.items?.[i])))}function _e(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function J(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function Xe(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function Ri(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return J(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}var Di=new WeakMap;function Ce(e,t,n,i){let a=t.states?.[n],r=i.illustration||i.image,o=Di.get(e),s=[n,i.icon,!!a,a?.attributes?.icon,a?.attributes?.entity_picture,t.themes?.darkMode,typeof r=="object"?JSON.stringify(r):r];if(!o||s.some((c,d)=>c!==o.key[d])){let c=Mo(t,n,i);return o?o.element.replaceWith(c):e.append(c),Di.set(e,{key:s,element:c}),c}let{element:l}=o;return l.localName==="ha-state-icon"&&(l.hass=t,l.stateObj=a),l}function Mo(e,t,n){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,o=r==null?null:r?a.image_dark:a.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&Xe(s),c=l||Xe(o)||Xe(a.image)||!i&&!n.icon&&Xe(s);if(!c)return Ri(e,t,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),m=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),g=r?a.index_dark??a.index:a.index,p=Number(g??0),x=!l&&(d>1||m>1);if(x&&(!Number.isInteger(p)||p<0||p>=m*d||g==="")){let v=document.createElement("span");return v.dataset.artwork="empty",v.setAttribute("aria-hidden","true"),v}let b=document.createElement("img");b.alt="",b.draggable=!1,b.decoding="async";let h=document.createElement("span");if(h.dataset.artwork=x?"atlas":"image",h.setAttribute("aria-hidden","true"),h.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",b.addEventListener("error",()=>h.replaceChildren(Ri(e,t,n)),{once:!0}),x){let v=(w,_)=>_===1?0:Math.max(-50,Math.min(50,Number(w)||0));b.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(b.style,{width:d*100+"%",height:m*100+"%",left:-(p%d*100+v(a.offset_x,d))+"%",top:-(Math.floor(p/d)*100+v(r?a.offset_y_dark??a.offset_y:a.offset_y,m))+"%"})}else b.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return b.src=c,h.append(b),h}function ge(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var qn=new WeakMap;function ee(e,t,n,i,a={}){let r=qn.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let o={hass:t,host:n,entityId:i,config:a};qn.set(e,o);let s,l,c,d=!1,m=!1,g=h=>{let v=o.config[h+"_action"];return v&&v!=="none"&&v.action!=="none"},p=h=>{e.isConnected&&!e.disabled&&ge(o.hass,o.host,o.entityId,o.config[h+"_action"],e)},x=h=>{for(let v of h.composedPath()){if(v===e)break;if(v?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||qn.has(v))return!0}return!1},b=()=>{clearTimeout(s),c=null};e.addEventListener("pointerdown",h=>{x(h)||h.button!==0||h.isPrimary===!1||(b(),m=d=!1,c=[h.clientX,h.clientY],g("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,d=!0,p("hold")},500)))}),e.addEventListener("pointermove",h=>{c&&Math.hypot(h.clientX-c[0],h.clientY-c[1])>8&&(m=!0,b())});for(let h of["pointercancel","pointerleave"])e.addEventListener(h,()=>{c&&(m=!0),b()});e.addEventListener("pointerup",b),e.addEventListener("contextmenu",h=>{!x(h)&&g("hold")&&h.preventDefault()}),e.addEventListener("click",h=>{if(!x(h)){if(h.stopPropagation(),d||m){d=m=!1;return}if(!g("double_tap")||h.detail===0){p("tap");return}l!=null?(clearTimeout(l),l=null,p("double_tap")):l=setTimeout(()=>{l=null,p("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",h=>{!x(h)&&!h.repeat&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),h.stopPropagation(),p("tap"))}))}var Eo=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function it(e,t){return e.formatEntityStateToParts===t.formatEntityStateToParts&&e.formatEntityState===t.formatEntityState&&e.formatEntityAttributeValueToParts===t.formatEntityAttributeValueToParts&&e.formatEntityAttributeValue===t.formatEntityAttributeValue}function ye(e,t,n){let i=e.states?.[t],a=n?i?.attributes?.[n]:i?.state,o=V(a)!==null;if(o){let m=n?e.formatEntityAttributeValueToParts?.(i,n):e.formatEntityStateToParts?.(i);if(m){let g=m.map(b=>b.value).join(""),p=m.find(b=>b.type==="unit")?.value??"",x=p?m.filter(b=>b.type!=="unit").map(b=>b.value).join("").trim():g;return{text:g,value:x,unit:p,numeric:o}}}let s=o&&!n?String(i?.attributes?.unit_of_measurement??""):"";if(o&&!(n?e.formatEntityAttributeValue:e.formatEntityState)){let m=Ae(e,a,n?void 0:t);return{value:m,unit:s,text:s?`${m} ${s}`:m,numeric:o}}let l=String(_e(e,t,n)??"—"),c=s&&l.endsWith(s)?l.slice(0,-s.length).trimEnd():l,d=s&&!l.endsWith(s)?`${l} ${s}`:l;return{value:c,unit:s,text:d,numeric:o}}function He(e,t,n){let i=ye(e,t,n.attribute);return n.numeric_only&&!i.numeric?"—":i.text}function qe(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return Eo.test(r)?{text:ye(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?ye(e,i).text:String(t.text),entity:i}}function Lo(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function In(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var No=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function Vi(e){return typeof e?.condition=="string"&&(!No.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function Hi(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:d,...m}=e;return d.length&&(m.weekday=d),m}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=d=>({...r,entity_id:d,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function Po(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function To(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function $n(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(Vi(t))return i?i(t):jo(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>$n(e,l,n,i));if(a==="and")return Po(o);let s=To(o);return a==="not"&&s!==void 0?!s:s}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let o=e.states?.[r],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=Lo(e,t.state??t.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:In(e,t.below),s=t.above==null?-1/0:In(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],d=In(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(d)&&d>s&&d<o})}}function Ne(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>$n(e,a,n,i)===!0):typeof t=="object"&&$n(e,t,n,i)===!0}var Fn=new WeakMap;function jo(e,t,n){return Fn.get(e)?.get(JSON.stringify(Hi(t,n)))?.result}function Ki(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=Fn.get(t);i||Fn.set(t,i=new Map);let a=new Set;function r(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(g=>r(g,l));return}if(!Vi(s)){r(s.conditions,l);return}let c=Hi(s,l),d=JSON.stringify(c);if(a.has(d))return;a.add(d);let m=i.get(d);m||(m={listeners:new Set},i.set(d,m),m.subscription=Promise.resolve().then(()=>t.subscribeMessage(g=>{let p=typeof g.result=="boolean"?g.result:void 0;if(m.result!==p){m.result=p;for(let x of m.listeners)x()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),m.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(d=>o(d,l));return}let c=s.entity||l;r(s.visibility,c)}for(let s of["sub_buttons","information","items"])o(e[s],e.entity);return()=>{for(let s of a){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function f(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function T(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function Ye(e,t,n,i=/\*\*([^*\n]+)\*\*/g){let a=String(t??"");if(!(e._secondaryText===a&&e._secondaryBold===n)){if(e._secondaryText=a,e._secondaryBold=n,!n||!a.includes("**")){e.textContent=a;return}e.replaceChildren(...a.split(i).map((r,o)=>{if(o%2===0)return document.createTextNode(r);let s=f("strong");return s.textContent=r,s}))}}function Ze(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var at=`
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
`,qo=e=>e;function Io(e,t=f("button","select-face")){let n=!t.firstChild,i=n?f("span","selector-icon",t):null,a=n?f("span","caption",t):null,r=J("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let o=f("div","sub selector"),s=f("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(t);let l=f("select","selector-fallback",o),c=[],d,m,g,p=[],x;function b(v,w){l.disabled||v===g||!c.includes(v)||e(v,w)}s.addEventListener("wa-select",v=>b(v.detail?.item?.value,t)),l.addEventListener("change",()=>{let v=l.value;l.value=g,b(v,l)});function h({values:v,value:w,label:_,caption:C,glyph:A,disabled:S=!1,optionLabel:M=qo}){c=v;let u=JSON.stringify(c);if(u!==d||M!==m){for(let N of p)N.remove();p=c.map(N=>{let y=f("ha-dropdown-item");return y.setAttribute("value",N),T(y,M(N)),y}),s.append(...p),l.replaceChildren(...c.map(N=>new Option(M(N),N))),d=u,m=M}g=w,l.value=g;for(let N of p)N.toggleAttribute("selected",N.getAttribute("value")===g);l.disabled=t.disabled=S||!c.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",_),t.setAttribute("aria-label",_),t.title=_,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(T(a,C),A!==x&&(i.replaceChildren(...A?[J(A)]:[]),x=A),i.hidden=!A)}return{el:o,face:t,chevron:r,select:l,update:h}}function Ke(e,t,n){let i,a=Io((r,o)=>{let{hass:s,id:l,domain:c,media:d}=i;ge(s,e,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:r}:{option:r}},o)},t);return{...a,update(r,o,s,l=!1,c={}){let d=o?.split(".")[0],m=d==="media_player",g=r.states?.[o],p=g?.attributes?.[m?"source_list":"options"],x=Array.isArray(p)?p:[],b=(m?g?.attributes?.source:g?.state)??"",h=s||g?.attributes?.friendly_name||o||"—",v=n?x.includes(b)?n(b):"—":m?b:g&&_e(r,o);i={hass:r,id:o,domain:d,media:m},a.update({values:x,value:b,label:h,optionLabel:n,caption:c.show_state===!1?c.name:v||c.name||h,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(g?.state)})}}}function Pe(e,{intervals:t=10,majorEvery:n=5,labels:i=!1,markColor:a}={}){let r=f("div","scale",e),o=f("div","ticks",r);o.setAttribute("aria-hidden","true");let s=f("div","graduations",o),l=i&&f("div","ruler-labels",r);l&&l.setAttribute("aria-hidden","true");let c=Array.from({length:t+1},(m,g)=>{let p=f("span","mark",s),x=g/t;p.style.setProperty("--mark",x*100+"%"),a&&(p.style.backgroundColor=a(x));let b=typeof i=="function"?i(g):g%n===0?x*100:null;if(p.toggleAttribute("data-major",b!=null),l&&b!=null){let h=f("span","",l);h.textContent=String(b),h.style.insetInlineStart=x*100+"%",x>0&&x<1&&Math.min(x,1-x)<.1&&(p.dataset.nearEdge=h.dataset.nearEdge="")}return p});f("span","knob",o);let d=f("input","ruler",r);return d.type="range",{scale:r,input:d,setBounds(m,g,p){d.min=String(m),d.max=String(g),d.step=String(p)},paint(m,g,p){p||(d.value=String(m));let x=Number(d.min),b=Number(d.max),h=Math.min(1,Math.max(0,(m-x)/(b-x)));r.style.setProperty("--position",h*100+"%"),a||c.forEach((v,w)=>v.toggleAttribute("data-reached",w/t<=h)),d.setAttribute("aria-valuetext",g)}}}function Wt(e,t,n){let i=!1,a=!1,r,o=()=>{i&&(i=!1,a=!1,t(r))};return e.addEventListener("pointerdown",()=>{i=!0,a=!1}),e.addEventListener("pointercancel",o),e.addEventListener("blur",o),e.addEventListener("pointerup",()=>{i=!1}),e.addEventListener("input",()=>{e.disabled||(i=!0,a=!0,t(e.valueAsNumber,!0))}),e.addEventListener("change",()=>{i=!1,!(e.disabled||!a)&&(a=!1,n(e.valueAsNumber)===!1&&t(r))}),(s,l,c)=>{r=s,e.disabled=l,e.setAttribute("aria-label",c),l&&(i=a=!1),i||t(s)}}function Ui(e,t,n){let{powerButton:i,previous:a,play:r,next:o,mute:s,down:l,up:c}=t,d=f("div","media-keys",e),m=f("button","volume-toggle",d);m.type="button";let g=J("mdi:volume-high");m.append(g),r.classList.add("playback"),d.append(i,a,r,o);let p=f("div","media-volume graduated",e);p.id="media-volume",m.setAttribute("aria-controls",p.id);let x=J("mdi:volume-high");p.append(s,x,l,c);let b=Pe(p,{intervals:12,majorEvery:3});b.setBounds(0,100,1);let h=f("output","",p),v=Wt(b.input,(S,M)=>{let u=S==null?"—":S+" %";b.paint(S??0,u,M),T(h,u)},S=>n("volume_set",{volume_level:S/100},b.input)),w=!1,_;function C(){let{active:S,slider:M,level:u,disabled:N,translate:y}=_;p.hidden=!S&&!w||!M&&l.hidden,m.setAttribute("aria-expanded",String(w)),m.title=w?y("Masquer le volume","Hide volume"):y("Afficher le volume","Show volume"),m.setAttribute("aria-label",m.title);let P=u==null?null:Math.max(0,Math.min(100,Math.round(u*100)));v(P,N||!M||u==null||p.hidden,"Volume")}m.addEventListener("click",()=>{w=!w,C()}),d.addEventListener("keydown",A),p.addEventListener("keydown",A);function A(S){S.key==="Escape"&&w&&(S.stopPropagation(),w=!1,C(),m.focus())}return{update(S){_=S;let{active:M,disabled:u,slider:N}=_,y=N||!l.hidden;!y&&!s.hidden&&s.parentNode!==d&&d.prepend(s),y&&s.parentNode!==p&&p.prepend(s),m.hidden=M||!y,m.disabled=u,(m.hidden||u)&&(w=!1),g.icon=!s.hidden&&s.getAttribute("aria-pressed")==="true"?"mdi:volume-off":"mdi:volume-high",x.hidden=!s.hidden||!N,b.scale.hidden=h.hidden=!N,d.hidden=![...d.children].some(P=>!P.hidden),C()}}}function At(e){return e==="playing"||e==="buffering"}function Bt(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),o=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||o<i)}}function Re(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var kt=new Map,zt=new Set,Qe,On;function Wn(){zt.size&&!document.hidden?On??=setInterval(Ji,1e3):(clearInterval(On),On=void 0)}function Ji(){if(!document.hidden)for(let e of zt)kt.get(e)?.()}function Gi(){Ji(),Wn()}function Rt(e,t){return Qe||(Qe=new IntersectionObserver((n,i)=>{if(i===Qe){for(let{target:a,isIntersecting:r,intersectionRect:o}of n){let s=kt.get(a);s&&(r&&o.width>0&&o.height>0?(zt.add(a),document.hidden||s()):zt.delete(a))}Wn()}},{threshold:Number.EPSILON}),document.addEventListener("visibilitychange",Gi)),kt.set(e,t),Qe.observe(e),()=>{kt.delete(e),zt.delete(e),Qe.unobserve(e),kt.size||(Qe.disconnect(),Qe=void 0,document.removeEventListener("visibilitychange",Gi)),Wn()}}var $o=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),Fo={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function St(e){let t=e.entity?.split(".")[0],n=Fo[t]||($o.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function Rn(e,t="°C"){if(!Dt(e))return null;let n=e.attributes;return Vn(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function Oo(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?Rn(e,n):Vn(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function Dn(e){let t=e?.attributes||{};return Vn(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function Vn(e,t,n,i,a){let[r,o,s,l]=[t,n,i,a].map(V);if([r,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(e?.state))return null;let c=d=>Math.min(s,Math.max(o,Number((r+d*l).toFixed(10))));return{value:r,min:o,max:s,step:l,down:c(-1),up:c(1)}}function Dt(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function rt(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function ot(e,t){e.setAttribute("aria-label",t),e.title=t}function Bn(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Oe(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Vt(e,t,n){let i=t.entity,a=i?.split(".")[0],r=St(t),o=[],s,l,c,d,m,g=()=>ge(s,n,i,{action:"more-info"}),p=(h,v={},w)=>ge(s,n,i,{action:"perform-action",perform_action:`${a}.${h}`,target:{entity_id:i},data:v},w),x=(h,v=t)=>{t=v,s=h,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let w of o)w();e.hidden=![...e.children].some(w=>!w.hidden)};function b(h,v,w,_,C,A){let S=Bn(e);return S.append(J(h)),S.addEventListener("click",_),o.push(()=>{ot(S,rt(s,v,w)),S.hidden=A?!A():!1,S.disabled=c||(C?!C():!1)}),S}if(r==="toggle"){let h=Bn(e,"switch");h.setAttribute("role","switch"),h.addEventListener("click",()=>ge(s,n,i,{action:"toggle"})),o.push(()=>{ot(h,l?.attributes?.friendly_name||t.name||i),h.setAttribute("aria-checked",String(l?.state==="on")),h.disabled=c})}else if(["number","climate","humidity"].includes(r)){let C=function(M){if(d||!m||m[M]===m.value)return;d={before:m.value,timer:setTimeout(()=>{d=void 0,x(s)},5e3)};let u=m[M];x(s),p(`set_${w}`,{[w]:u})},h=r==="climate",v=r==="humidity",w=h?"temperature":v?"humidity":"value",_=()=>v?"%":h?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{m=v?Dn(l):Oo(l,h,_()),d&&d.before!==m?.value&&(clearTimeout(d.timer),d=void 0)});let A=()=>v?l?.attributes?.humidity!=null:!h||Dt(l);b("mdi:minus","Diminuer","Decrease",()=>C("down"),()=>m&&m.down!==m.value&&!d,A);let S=Bn(e);S.addEventListener("click",g),o.push(()=>{S.hidden=!A();let M=m?.value;S.textContent=M==null?"—":!h&&!v?Ae(s,l.state,i)+(_()?" "+_():""):`${Se(s,10).format(M)}${_()?` ${_()}`:""}`,ot(S,`${rt(s,"Détails","Details")} · ${S.textContent}`)}),b("mdi:plus","Augmenter","Increase",()=>C("up"),()=>m&&m.up!==m.value&&!d,A)}else if(r==="cover"){let v=function(w){if(l?.attributes?.assumed_state)return!0;let _=V(l?.attributes?.current_position);return w?l?.state!=="opening"&&(_===null?l?.state!=="open":_<100):l?.state!=="closing"&&(_===null?l?.state!=="closed":_>0)},h=w=>Oe(l,w);b("mdi:chevron-up","Ouvrir","Open",()=>p("open_cover"),()=>v(!0),()=>h(1)),b("mdi:stop","Arrêter","Stop",()=>p("stop_cover"),null,()=>h(8)),b("mdi:chevron-down","Fermer","Close",()=>p("close_cover"),()=>v(!1),()=>h(2))}else if(r==="media"){let h=()=>At(l?.state),v=()=>["off","standby"].includes(l?.state),w=()=>v()?"turn_on":"turn_off",_=b("mdi:power","Marche / arrêt","Power",()=>p(w()),null,()=>!t.hide?.power_button&&Oe(l,v()?128:256)),C=b("mdi:skip-previous","Précédent","Previous",()=>p("media_previous_track"),()=>!v(),()=>!t.hide?.previous_button&&Oe(l,16)),A=b("mdi:skip-next","Suivant","Next",()=>p("media_next_track"),()=>!v(),()=>!t.hide?.next_button&&Oe(l,32)),S=()=>h()?Oe(l,1)?"media_pause":"media_stop":"media_play",M=b("mdi:play","Lecture","Play",()=>p(S()),()=>!v(),()=>!t.hide?.play_pause_button&&Oe(l,h()?4097:16384));o.push(()=>{let k=S(),E={media_pause:"pause",media_stop:"stop",media_play:"play"}[k];M.firstChild.icon=`mdi:${E}`;let L=k==="media_stop"?rt(s,"Arrêter","Stop"):h()?"Pause":rt(s,"Lecture","Play");ot(M,L)});let u=b("mdi:volume-high","Couper le son","Mute",()=>p("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!v(),()=>!t.hide?.volume_button&&Oe(l,8));o.push(()=>{let k=l?.attributes?.is_volume_muted===!0;u.firstChild.icon=k?"mdi:volume-off":"mdi:volume-high",u.setAttribute("aria-pressed",String(k)),k&&ot(u,rt(s,"Rétablir le son","Unmute"))});let N=()=>!t.hide?.volume_button&&Oe(l,1024)&&!Oe(l,4),y=b("mdi:volume-minus","Baisser le volume","Volume down",()=>p("volume_down"),()=>!v(),N),P=b("mdi:volume-plus","Monter le volume","Volume up",()=>p("volume_up"),()=>!v(),N);if(t.adaptiveMedia){let k=Ui(e,{powerButton:_,previous:C,play:M,next:A,mute:u,down:y,up:P},p);o.push(()=>k.update({active:t.mediaActive,disabled:c||v(),slider:!t.hide?.volume_button&&Oe(l,4),level:V(l?.attributes?.volume_level),translate:(E,L)=>rt(s,E,L)}))}else{let k=document.createElement("input");k.type="range",k.min="0",k.max="100",k.step="1",e.append(k),k.addEventListener("change",()=>{p("volume_set",{volume_level:Number(k.value)/100})===!1&&(k.value=String(Math.round((V(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let E=V(l?.attributes?.volume_level);k.hidden=t.hide?.volume_button===!0||!Oe(l,4),k.disabled=c||v()||E===null,k.matches(":active")||(k.value=String(Math.round((E??0)*100))),ot(k,"Volume"),k.setAttribute("aria-valuetext",`${k.value} %`)})}}else if(r==="select"){let h=Ke(n);e.append(h.el),o.push(()=>h.update(s,i,t.name,c,{...t,show_state:!0}))}return{update:x,dispose(){clearTimeout(d?.timer)}}}function Wo(e,{min:t,max:n,step:i=1,end_value:a}){let r=a==null?n:n+i,o=(r-t)/i,s=Number.isInteger(o)&&o>0&&o<=40?o:20,l=(r-t)/s,c=Math.max(1,Math.round(s/4)),d=Math.round(t/l);return Pe(e,{intervals:s,labels(m){return m===0?t:m===s?a??n:(m+d)%c?null:Number((t+m*l).toPrecision(12))}})}function Xi(e,t,n){let{entity:i,min:a,max:r,step:o=1,end_value:s,unit:l=""}=t,c=f("div","range",e),d=f("output","range-value",c),m=t.graduated===!0?Wo(c,t):null;c.classList.toggle("graduated",!!m);let g=m?.input??f("input","range-input",c),p=f("span","range-error",c);p.hidden=!0,p.setAttribute("role","alert"),g.type="range",g.min=a,g.max=s==null?r:r+o,g.step=o;let x,b,h=!1,v;function w(M){let u=M==null?"—":M===s?s:[M,l].filter(N=>N!=="").join(" ");T(d,u),m?m.paint(g.valueAsNumber,u,!0):(c.style.setProperty("--range-fill",(Number(g.value)-a)/(Number(g.max)-a)*100+"%"),g.setAttribute("aria-valuetext",u))}let _=i.split(".")[0],C=(M,u)=>_==="input_text"?M===u:Number(M)===V(u),A=()=>s!=null&&Number(g.value)>r?s:g.value;function S(M,u=t){t=u,c.style.setProperty("--range-accent",X(t.color,"")),x=M;let N=x.states?.[i],y=N?.state;if(b!==void 0&&C(b,y)&&(clearTimeout(v),b=void 0),g.disabled=!N||["unknown","unavailable"].includes(y)||b!==void 0,g.setAttribute("aria-label",t.label||N?.attributes?.friendly_name||i),b!==void 0||h)return;let P=y!=null&&y!==""&&Number.isFinite(Number(y));g.value=s!=null&&y===s?g.max:P?Math.min(Number(y),r):a,w(s!=null&&y===s||P?y:null)}g.addEventListener("input",()=>{h=!0,p.hidden=!0,w(A())});for(let M of["blur","pointercancel"])g.addEventListener(M,()=>{h=!1,S(x)});return g.addEventListener("change",()=>{h=!1;let M=A();if(C(M,x.states[i]?.state)){S(x);return}if(ge(x,n,i,{action:"perform-action",perform_action:_+".set_value",target:{entity_id:i},data:{value:_==="input_text"?M:Number(M)}},g)===!1){S(x);return}b=M,g.disabled=!0,v=setTimeout(()=>{b=void 0,T(p,(x.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),p.hidden=!1,S(x)},8e3)}),{update:S,dispose(){clearTimeout(v)}}}var Hn=135,Ht=36;function st(e,t=Ht,n=6){let i=f("div","scale dial-scale",e),a=f("div","ticks dial-ticks",i);a.setAttribute("aria-hidden","true");let r=Array.from({length:t+1},(o,s)=>{let l=f("span","dial-mark",a);return l.style.setProperty("--dial-rotation",String(2*s/t-1)),l.toggleAttribute("data-major",s%n===0),l});return{scale:i,ticks:a,paintDial(o){r.forEach((s,l)=>s.toggleAttribute("data-reached",o!==null&&l/t<=o))}}}var lt=`
.dial-scale { position:absolute; inset:0; height:auto; margin:0; z-index:1; border-radius:50% }
.dial-ticks { position:absolute; inset:0; pointer-events:none; direction:ltr }
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit {
  position:absolute; inset:0; transform:rotate(calc(var(--dial-rotation,0) * var(--dial-sweep,${Hn}deg)));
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
`;var Kn=[[0,"#f2edf8","#b28fce","#74608b","#fdfcff"],[1,"#e8dff3","#aa87c9","#71598a","#fbf9fd"],[4,"#d3bdeb","#956cbd","#694b89","#f8f4fc"],[10,"#a984cd","#8051aa","#663c88","#f3edf9"],[15,"#875bb0","#6c4293","#5d347f","#ede4f6"],[25,"#61348b","#542979","#512676","#e7dcf3"],[50,"#482267","#421f62","#401a5f","#dac7ee"],[100,"#2e1149","#2e104b","#30144a","#c8a9e3"]];function Bo(e){if(!(e>0))return null;let t=Math.min(100,e),n=Kn.findIndex(([s])=>s>=t),i=Kn[n-1],a=Kn[n],r=100*(t-i[0])/(a[0]-i[0]),o=s=>`color-mix(in srgb, ${i[s]}, ${a[s]} ${r}%)`;return{disc:o(1),marks:o(2),label:o(3),wash:o(4),symbol:t>=12?"#fff":t>=6?"#381557":"#664183"}}function ct(e){return e.fill?.dial===!0&&e.fill.enabled!==!1&&e.compact_mode!=="metrics"&&!e.range&&!e.commands_only&&!e.presence_indicators}function Kt(e){return!e.type&&!e.group_name&&e.show_state===!0&&e.show_background===!1&&e.show_icon!==!0&&(!e.icon||e.show_icon===!1)}function Yi(e,t,n){let i=st(t,20,5);e.classList.add("compact-dial");let a;return(r,o)=>{if(e.classList.toggle("dark-dial",o===!0),r!=null&&(n.style.backgroundColor="var(--disc)",n.style.color="var(--symbol)"),a===r)return;a=r,i.paintDial(r>0?r/100:null);let s=Bo(r);e.style.setProperty("--dial-tint",s?Math.min(42,4+Math.sqrt(r)*4)+"%":"0%");for(let l of["disc","marks","label","wash","symbol"])s?e.style.setProperty("--"+l,s[l]):e.style.removeProperty("--"+l)}}var Zi=lt+`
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
`;var O={fontFamily:'var(--signature-font-family, var(--ha-font-family-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif))',background:"var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",radius:"var(--signature-card-border-radius, 22px)",border:"1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color, #202124) 5%, transparent))",shadow:"var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / 3.5%)))",hoverOpacity:"var(--signature-card-hover-opacity, .03)"};var Ut=`
:host { display:block; min-width:0; container-type:inline-size; }
* { box-sizing:border-box; }
:host([hidden]),[hidden] { display:none !important; }
ha-card {
  --radius:${O.radius};
  --inner-radius:max(0px,calc(var(--radius) - 1px));
  --surface:${O.background};
  --command:var(--signature-control-background,color-mix(in srgb,var(--primary-text-color,#202124) 5%,var(--surface)));
  --pill:max(0px,calc(var(--radius) - 10px));
  display:flex; flex-wrap:wrap; align-items:center; gap:4px; position:relative; isolation:isolate;
  min-width:0; min-height:56px; padding:5px 9px; border-radius:var(--radius);
  background:var(--surface); color:var(--primary-text-color,#202124);
  border:${O.border};
  box-shadow:${O.shadow};
  font-family:${O.fontFamily};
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
@media (hover:hover) { .no-hover .main:hover { background:transparent; } ha-card:not(.no-hover) .main:hover { background:color-mix(in srgb,currentColor calc(${O.hoverOpacity}*100%),transparent); } }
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
${at}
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
`;var Qi=`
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
`,dt=Qi+`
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
`,ut=`
:host { display:block; min-width:0; height:100%; container-type:inline-size }
* { box-sizing:border-box }
:host([hidden]),[hidden] { display:none !important }
ha-card {
  --surface:${O.background};
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --tone:var(--accent-override,var(--device-tone,var(--quiet)));
  display:grid; grid-template-rows:1fr auto auto; row-gap:2px; min-height:128px; height:100%;
  padding:7px 7px 1px; border-radius:${O.radius};
  background:var(--surface); color:var(--ink);
  border:${O.border};
  box-shadow:${O.shadow};
  font-family:${O.fontFamily};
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
${Qi}
`;var Gt=new WeakMap,Jt={action:"more-info"},ta={action:"none"},Ro=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function Do(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&Ro.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function Vo(e){let t=Math.round(e);return(t-e===.5&&t%2===1?t-1:t)+" %"}function Ho(e,t,n=St(t)){let{fill:i,entity:a}=t;if(!i||i.enabled===!1||n!=="none"&&n!=="toggle")return null;let r=e.states?.[a],o=V(r?.state),s=i.reference_entity&&e.states?.[i.reference_entity],l=V(i.reference_entity?s?.state:i.max),d=(!i.reference_entity||(r?.attributes?.unit_of_measurement??"")===(s?.attributes?.unit_of_measurement??""))&&o!==null&&l>0?100*o/l:null,m=Number.isFinite(d),g=m?Math.min(100,Math.max(0,d)):null,p=o===null||o<=0?i.empty_color:void 0,x;if(i.show_percentage===!0&&t.secondary==null){let b=Math.max(0,V(i.min_percentage)??0);x=m&&d>=b?Vo(d):""}return{width:g,text:x,emptyColor:p}}function Ko(e,t){if(t.state==null)return ye(e,t.entity,t.attribute);let n=String(t.state),i=n.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);return{text:n,value:i?i[1].trim():n,unit:i?.[2]||"",numeric:V(n)!==null||!!i}}function ea(e,t,n,i,a=!1){e.hidden=!i.text,e.classList.toggle("action",!!i.entity),e.tabIndex=i.entity?0:-1,i.entity&&ee(e,t,n,i.entity,{tap_action:Jt}),Ye(e,i.text,a,/\*\*([^*]+)\*\*/g)}function Uo(e,t,n,i,a,r,o=!1){let s=n.entity||a.entity;if(n.type==="select"){let w=Ke(i);e.append(w.el),w.el.dataset.pinIndex=String(r+1);let _=f("span","sub-detail",w.face);return(C,A)=>{w.el.dataset.classes=A.css_class||"",w.el.style.maxWidth=Number.isFinite(A.width)?A.width+"px":"",w.el.classList.toggle("flat",A.show_background===!1),w.face.classList.toggle("inline-subtitle",!!A.subtitle&&A.subtitle_position==="inline"),_.hidden=!A.subtitle,T(_,A.subtitle),w.el.hidden=!Ne(C,A.visibility,s),w.update(C,s,A.name,!1,A)}}let l=n.type==="mode_badge"&&a.show_icon!==!1,c=n.type==="switch",d=(a.compact_mode==="metrics"||o&&s===a.entity)&&!l&&!c&&!!n.entity&&n.show_state!==!1,m=f("button",l?"mode-badge":c?"switch":"sub",l?t:e);m.dataset.pinIndex=String(r+1);let g=!c&&!l&&n.show_icon!==!1?f("span","sub-icon",m):null,p=c?null:f("span",d?"measurement-label":"caption",m),x=d?f("span","measurement-reading",m):null,b=x&&f("span",null,x),h=x&&f("span","measurement-unit",x);m.classList.toggle("measurement",d);let v=!c&&!l&&n.subtitle!=null?f("span","sub-detail",m):null;return c&&m.setAttribute("role","switch"),(w,_)=>{if(m.hidden=!Ne(w,_.visibility,s),m.hidden)return;let C=w.states?.[s];m.dataset.classes=_.css_class||"",m.style.width=Number.isFinite(_.width)?_.width+"px":"",m.classList.toggle("flat",_.show_background===!1||_.color_thresholds?.background===!1),v&&(v.hidden=!_.subtitle,T(v,_.subtitle));let A=g&&_.show_icon!==!1&&!!(_.icon||_.image||_.illustration||_.show_icon===!0||!_.show_state&&!_.name);g&&(g.hidden=!A);let S=_.name??(_.show_name||l||d?C?.attributes?.friendly_name:"");l&&!_.name&&(S=C?.state==="on"?"Auto":C?.state==="off"?(w.language||"").startsWith("fr")?"Manuel":"Manual":"—");let M=_.show_state??(!A&&!S&&!c),u=_.show_name===!1?"":S,N;if(d){let L=ye(w,s,_.attribute),q=_.numeric_only&&!L.numeric;N=q?"—":L.text,T(p,u),p.hidden=!u,T(b,q?"—":L.value),T(h,L.unit),h.hidden=!L.unit||q}else N=M?He(w,s,_):"";let y=[u,N].filter(Boolean).join(" "),P=String(y||S||C?.attributes?.friendly_name||s||"—"),k=V(_.opacity);if(m.style.opacity=k===null?"":String(Math.max(0,Math.min(1,k))),c?m.style.setProperty("--switch-accent",X(_.color,"")):m.style.color=X(_.color,""),m.style.backgroundColor=!c&&(l||_.show_background!==!1)?X(_.background,""):"",m.style.setProperty("--sub-border",X(_.border_color,"transparent")),m.setAttribute("aria-label",[P,_.subtitle].filter(Boolean).join(" · ")),m.title=P,p&&!d&&T(p,l?P.charAt(0):y),c&&(m.disabled=!C||["unknown","unavailable"].includes(C.state),m.setAttribute("aria-checked",String(C?.state==="on"||C?.state==="locked")),m.disabled)){let L=(w.language||"").startsWith("fr")?"Indisponible":"Unavailable";m.title=P+" · "+L,m.setAttribute("aria-label",m.title)}A&&(Ce(g,w,s,_),_.color||_.icon_color||_.color_thresholds?(Le(g,{..._,show_background:!1},w,s),_.color_thresholds&&_.color_thresholds.background!==!1&&_.show_background!==!1&&(m.style.backgroundColor=`color-mix(in srgb, ${g.style.color} 16%, var(--surface))`)):g.hasAttribute("style")&&g.removeAttribute("style"));let E=c||l?{action:"toggle"}:s?Jt:ta;ee(m,w,i,s,{..._,tap_action:_.tap_action??E})}}function Go(e,t){return ct(e)!==ct(t)||ct(t)&&e.entity!==t.entity||["compact_mode","controls","control_layout","sub_button_layout","sub_buttons_position","sub_button_columns","text_value_size","show_icon","commands_only","presence_indicators","value_style","value_background"].some(n=>e[n]!==t[n])?!0:(e.sub_buttons??[]).some((n,i)=>{let a=t.sub_buttons[i];return ct(t)&&n&&a&&(Kt(n)!==Kt(a)||n.entity!==a.entity)?!0:n?.type!==a?.type||n?.group_name!==a?.group_name||n?.show_state!==a?.show_state||n?.show_icon!==a?.show_icon})}function Jo(e,t,n){let i=f("style"),a=ct(t)&&["none","toggle"].includes(St(t));i.textContent=Ut+(a?Zi:"")+(t.range?.graduated===!0?dt:"");let r=f("ha-card"),o=t.compact_mode==="metrics";r.classList.toggle("compact-metrics",o),r.classList.toggle("commands-only",t.commands_only===!0),r.classList.toggle("presence-indicators",t.presence_indicators===!0),r.classList.toggle("controls-stacked",t.control_layout==="stacked"),r.classList.toggle("subs-below",t.sub_button_layout==="below"),r.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(r.classList.add("subs-columns"),r.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&r.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(i,r);let s=f("div","gauge",r),l=f("button","main",r),c=f("div","identity",r),d=f("span","icon-box",c),m=f(t.icon_actions?"button":"span","icon",d),g=a&&Yi(r,d,m),p=f("span","words",c),x=f("span","name",p),b=a?f("span","dial-details",p):p,h=f("button","secondary",b),v=t.tap_action?.action??t.tap_action??(t.entity?"more-info":"none");if(o&&["navigate","more-info"].includes(v)){let $=J("mdi:chevron-right");$.className="compact-chevron",c.append($)}let w=t.value_style==="button_flat",_=(t.value_style==="button"||w)&&!!t.entity,C=t.value_secondary!=null?f("div","value-stack",r):null,A=f(t.entity?"button":"span","value",C??r),S=f("span","reading",A),M=f("span","unit",A),u=C&&f("button","value-detail",C),N=f("div","subs",r),y=f("div","controls",r);t.sub_buttons_position==="end"&&r.append(N);let P=t.range&&Xi(r,t.range,e.host);r.classList.toggle("has-range",!!P);let k=Vt(y,t,e.host),E=new Map;function L($){if(!$)return N;if(!E.has($)){let j=f("div","lane",N);j.dataset.group=$,E.set($,j)}return E.get($)}let q=(t.sub_buttons??[]).map(($,j)=>{if(!$)return;let Z=a&&Kt($);return Uo(Z?b:L($.group_name),d,$,e.host,t,j,Z)});a&&b.append(h);let W,oe={root:e,config:t,rawConfig:n,card:r,update:H,dispose(){k.dispose(),P?.dispose()}};function H($,j){oe.config=j;let Z=ue(j),ae=j.entity,G=$.states?.[ae],se=St(j),ie=j.compact_mode==="value",U=j.name??G?.attributes?.friendly_name??ae??"—",I=!!ae||[j.tap_action,j.hold_action,j.double_tap_action].some(Boolean),D=j.tap_action??(ae?Jt:ta);l.hidden=!I||j.presence_indicators===!0,l.setAttribute("aria-label",String(U)),ee(l,$,e.host,ae,{...j,tap_action:D});let B=Ho($,j,se);r.style.setProperty("--accent",X(B?.emptyColor||j.color)),r.dataset.controlKind=se,r.classList.toggle("no-hover",j.hover===!1),r.classList.toggle("tinted",String(j.color_background).toLowerCase()==="true"),r.style.borderColor=X(j.border_color,"");let ne=V(j.flat_button_padding);if(ne!==null&&r.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,ne))}px`),s.hidden=a||B?.width==null,s.hidden||r.style.setProperty("--fill",`${B.width}%`),x.hidden=j.show_name===!1,x.classList.toggle("two-lines",j.name_lines===2||!ie),T(x,String(U)),A.hidden=!ie||j.show_state===!1||["number","climate","humidity"].includes(se)||!ae&&j.state==null,C&&(C.hidden=A.hidden),!A.hidden){let z=Ko($,j);A.classList.toggle("button",_),A.classList.toggle("flat",w||j.value_background===!1),A.classList.toggle("textual",!z.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(z.value)),ae&&(ee(A,$,e.host,ae,{tap_action:Jt}),A.setAttribute("aria-label",`${U} · ${z.text}`)),T(S,z.value),T(M,z.unit),M.hidden=!z.unit,C&&ea(u,$,e.host,qe($,j.value_secondary,ae))}let Y=qe($,j.secondary,ae);B?.text!=null?Y.text=B.text:j.secondary==null&&!ie&&j.show_state!==!1&&(ae||j.state!=null)&&(Y.text=se==="media"&&G?.attributes?.media_title?[G.attributes.media_title,G.attributes.media_artist].filter(Boolean).join(" · "):String(j.state??ye($,ae,j.attribute).text)),h.classList.toggle("multiline",j.multiline===!0||ie&&(j.secondary!=null||B?.text!=null)&&j.multiline!==!1),a&&h.classList.toggle("percentage",B?.text!=null),ea(h,$,e.host,Y,j.secondary_bold);let ce=j.show_spool_color?"color":j.secondary_swatch_attribute,le=j.show_spool_color?"empty":j.secondary_swatch_empty_attribute,he=G?.attributes?.[ce];if(j.show_spool_color!==!1&&ce&&Y.text&&!["unknown","unavailable"].includes(G?.state)&&G?.attributes?.[le]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(he)&&!(he.length===9&&he.endsWith("00"))){let z=f("span","secondary-swatch");z.style.backgroundColor=he.slice(0,7),h.querySelector(".secondary-swatch")?.remove(),h.prepend(z)}else h.querySelector(".secondary-swatch")?.remove();c.hidden=!!j.commands_only||j.presence_indicators===!0,j.icon_actions&&(m.setAttribute("aria-label",j.icon_actions.label||U),ee(m,$,e.host,ae,j.icon_actions)),Ce(m,$,ae,j);let fe=j.icon_rgb&&nt(G),We=fe?"rgb("+fe.join(", ")+")":B?.emptyColor;Le(m,We?{...j,color:We,icon_color:We}:Do(j,G,se),$,ae),m.style.stroke=fe&&An(fe)?"var(--primary-text-color)":"",m.style.strokeWidth=m.style.stroke?"1.5px":"",a&&g(B?.width,$.themes?.darkMode),m.hidden=j.show_icon===!1,W?.remove(),W=pe($,j,Z),W?(d.append(W),d.style.minWidth=m.hidden?"16px":""):d.style.minWidth="",d.hidden=m.hidden&&!W,q.forEach((z,F)=>z?.($,j.sub_buttons[F]));for(let z of E.values())z.hidden=![...z.children].some(F=>!F.hidden);N.hidden=![...N.children].some(z=>!z.hidden),P?.update($,j.range),k.update($,j),we(r,$,j,Z),j.commands_only&&Ze(oe,!N.hidden||e.host.editMode||e.host.preview)}return oe}function Xt(e,t,n,i=t){let a=Gt.get(e);if(!a||a.rawConfig!==i||a.card.parentNode!==e||a.config!==t&&Go(a.config,t)){let r=a?.ownsHidden;a?.dispose(),a=Jo(e,t,i),a.ownsHidden=r,Gt.set(e,a),r&&!t.commands_only&&Ze(a,!0)}a.update(n,t)}function Yt(e){let t=Gt.get(e);t&&Ze(t,!0),t?.dispose(),Gt.delete(e)}function Zt(e,t,n,i){let a=typeof i=="string"?i:i?.action,r=f("span","mode-badge",t),o=a&&a!=="none"?f("button","mode-toggle",e):null;return r.setAttribute("role","img"),o&&r.setAttribute("aria-hidden","true"),(s,l,c,d=!1)=>{let m=l.mode_badge,g=String(m?.state??s.states?.[l.automation_entity]?.state??"").trim().toLowerCase(),p=g==="on"||g==="auto",x=["off","manuel","manual"].includes(g);if(r.hidden=!p&&!x||d&&!m,o&&(o.hidden=r.hidden),r.hidden)return;let b=p?c?"Automatique":"Automatic":c?"Manuel":"Manual";if(r.dataset.auto=String(p),T(r,p?"A":"M"),r.setAttribute("aria-label",b),o){let h=c?"Basculer le mode":"Switch mode";o.setAttribute("aria-label",`${b} · ${h}`),o.title=o.getAttribute("aria-label");let v=l.type==="custom:signature-thermostat"&&l.hold_action?.action==="navigate";ee(o,s,n,l.automation_entity||l.entity,{tap_action:i,hold_action:v?l.hold_action:void 0})}}}var Xo=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],aa=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),na=new Map([...aa.keys()].map((e,t)=>[e,t])),ia=e=>na.get(e.toLowerCase())??na.size;function Yo(e){return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.trim()))].sort((t,n)=>ia(t)-ia(n)):[]}function ra(e,t,n){let i=f("div","climate-footer",e),a=f("div","hvac-modes",i);a.setAttribute("role","group");let r=Xo.map(([P,k,E,L])=>{let q=f("button","hvac-mode-button",a);q.dataset.mode=P,q.append(J(L));let W=f("span",null,q);return q.addEventListener("click",()=>N("hvac_mode",P,q)),{mode:P,fr:k,en:E,button:q,label:W}}),o=f("div","fan-footer",i);o.setAttribute("role","group");let s=f("span","fan-label",o);s.append(J("mdi:fan"));let l=f("span",null,s),c=f("div","fan-stepper",o),d=f("button","fan-step",c);d.append(J("mdi:minus"));let m=f("output","fan-level",c),g=f("span","fan-value",m),p=f("span","fan-bars",m);p.setAttribute("aria-hidden","true");let x=Array.from({length:3},()=>f("span",null,p)),b=f("button","fan-step",c);b.append(J("mdi:plus"));let h,v,w,_,C,A,S,M=P=>P==="hvac_mode"?v?.state:v?.attributes?.fan_mode;function u(){clearTimeout(S),A=void 0}function N(P,k,E){let L=M(P);if(E.disabled||!k||k===L||A)return;A={key:P,previous:L},S=setTimeout(()=>{u(),y()},5e3),ge(h,t,n,{action:"perform-action",perform_action:`climate.set_${P}`,target:{entity_id:n},data:{[P]:k}},E)===!1&&u(),y()}function y(){let P=M("hvac_mode"),k=v?.attributes?.hvac_modes;a.setAttribute("aria-label",_?"Mode de la climatisation":"HVAC mode");for(let{mode:j,fr:Z,en:ae,button:G,label:se}of r)G.hidden=!Array.isArray(k)||!k.includes(j),G.disabled=!w||!!A||G.hidden,G.setAttribute("aria-pressed",String(P===j)),T(se,_?Z:ae);a.hidden=r.every(({button:j})=>j.hidden);let E=_?"Ventilation":"Fan speed",L=M("fan_mode"),q=C.indexOf(L),W=aa.get(String(L).toLowerCase()),oe=C.filter(j=>j.toLowerCase()!=="auto"),H=Math.round((oe.indexOf(L)+1)/Math.max(1,oe.length)*x.length),$=!w||P==="off"||!!A;o.hidden=!C.length,o.setAttribute("aria-label",E),o.toggleAttribute("data-disabled",!w||P==="off"),T(l,E),T(g,w?W?.[_?0:1]??L??"—":"—"),x.forEach((j,Z)=>j.toggleAttribute("data-filled",w&&Z<H)),d.setAttribute("aria-label",_?"Réduire la ventilation":"Decrease fan speed"),b.setAttribute("aria-label",_?"Augmenter la ventilation":"Increase fan speed"),d.disabled=$||q<=0,b.disabled=$||q>=C.length-1,i.hidden=a.hidden&&o.hidden}return d.addEventListener("click",()=>N("fan_mode",C[C.indexOf(M("fan_mode"))-1],d)),b.addEventListener("click",()=>N("fan_mode",C[C.indexOf(M("fan_mode"))+1],b)),{update(P,k,E,L){h=P,v=k,w=E,_=L,C=Yo(v?.attributes?.fan_modes),A&&(!w||M(A.key)!==A.previous)&&u(),y()},dispose:u}}var oa=(e,t)=>Math.max(-t,Math.min(t,e)),sa=e=>Array.from({length:Ht+1},(t,n)=>{let i=2*Math.PI*n/Ht;return`${50+e*Math.cos(i)}% ${50+e*Math.sin(i)}%`}),Zo=`polygon(evenodd,${[...sa(50),...sa(27.5)].join(",")})`;function la(e,t){let n=f("div","dial-meter",e),i=f("div","dial-face",n),{scale:a,ticks:r,paintDial:o}=st(i),s=f("span","dial-orbit",r);f("span","dial-knob",s);let l=f("input","ruler dial-input",a);l.type="range";let c=f("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=Zo,c.addEventListener("click",x=>x.stopPropagation());let d;function m(){let x=d?.id;d=void 0,x!=null&&c.hasPointerCapture(x)&&c.releasePointerCapture(x)}function g(x){let b=i.getBoundingClientRect(),h=x.clientX-b.left-b.width/2,v=x.clientY-b.top-b.height/2;return{angle:Math.atan2(h,-v)*180/Math.PI,distance:Math.hypot(h,v)/(b.width/2)}}function p(){let x=Number(l.min),b=Number(l.max),{rotation:h,sweep:v}=d;l.valueAsNumber=x+(h+v)/(2*v)*(b-x),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",x=>{if(l.disabled||!x.isPrimary||x.button!==0)return;let{angle:b,distance:h}=g(x);if(h<.55||h>1.16)return;let v=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||Hn;Math.abs(b)>v+6||(x.preventDefault(),l.focus({preventScroll:!0}),c.setPointerCapture(x.pointerId),d={id:x.pointerId,angle:b,sweep:v,rotation:oa(b,v)},p())}),c.addEventListener("pointermove",x=>{if(l.disabled||d?.id!==x.pointerId)return;let{angle:b,distance:h}=g(x);if(h<.35)return;let v=(b-d.angle+540)%360-180;d.rotation=oa(d.rotation+v,d.sweep),d.angle=b,p()}),c.addEventListener("pointerup",x=>{d?.id===x.pointerId&&(m(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",m);for(let x of["pointercancel","lostpointercapture"])c.addEventListener(x,b=>{d?.id===b.pointerId&&(m(),t())});return{face:i,scale:a,input:l,setBounds(x,b,h){m(),l.min=String(x),l.max=String(b),l.step=String(h)},paint(x,b,h){h||(l.value=String(x));let v=Number(l.min),w=Number(l.max),_=Math.max(0,Math.min(1,(x-v)/(w-v)));s.style.setProperty("--dial-rotation",String(2*_-1)),o(_),l.setAttribute("aria-valuetext",b)}}}var pt="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",ca=ut+lt+`
ha-card {
  --heating-tone:light-dark(#a64239,#ec9382); --cooling-tone:light-dark(#26679d,#8fbfe4);
  --control-surface:color-mix(in srgb,var(--ink) 4%,var(--surface));
}
ha-card[data-state=heating] { --device-tone:var(--heating-tone) }
ha-card[data-state=cooling] { --device-tone:var(--cooling-tone) }
ha-card[data-state=idle] { --device-tone:light-dark(#267060,#75b9a7) }
.current { color:var(--quiet); font-size:var(--signature-caption-font-size,12px); font-weight:400; line-height:1; white-space:nowrap }
.step ha-icon { transform:translateY(-5px) }
${pt} { position:relative; isolation:isolate; --mdc-icon-size:16px }
${pt}::before {
  content:""; position:absolute; inset:0 4px; z-index:-1;
  box-sizing:border-box; max-width:36px; height:32px; margin:auto;
  border-radius:var(--climate-control-radius,9px); background:var(--control-surface);
}
${pt}:active { background:transparent }
${pt}:active::before { background:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
${pt} ha-icon { transform:none }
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
  ${pt}::before { border:1px solid ButtonText }
}
`;var Qt=new WeakMap,da=new Set(["unavailable","unknown"]),Qo=new Set(["heating","preheating"]);function es(e,t,n){let i=e.host,a=t.entity,r=f("style");r.textContent=ca;let o=f("ha-card","thermostat");e.replaceChildren(r,o);let s=f("div","heading-row",o),l=f("button","heading",s),c=f("span","icon-box",l),d=J("mdi:radiator");f("span","icon",c).append(d);let m=Zt(s,c,i,t.mode_badge?.tap_action),g=t.variant==="dial",p=g?f("div","dial-controls",o):o,x=g?la(p,B):null;o.toggleAttribute("data-dial",g);let b=f("span","name",l),h=g?p:f("div","controls",o),v=f("button","step decrease",h);v.append(J("mdi:minus"));let w=f("div","readings",x?.face??h),_=f("output","setpoint",w),C=f("span","reading",_),A=f("span","unit",_),S=f("span","current",w),M=f("button","step increase",h);M.append(J("mdi:plus"));let u=x??Pe(o),{scale:N,input:y}=u,P=t.climate_controls?ra(o,i,a):null,k,E,L,q,W,oe,H,$,j,Z,ae=t.mode_buttons??[],G=ae.length?f("div","mode-footer",o):null,se=G&&f("div","mode-controls",G);se?.setAttribute("role","group");let ie=ae.map((Y,ce)=>{let le=f("button","mode-button",se);le.dataset.pinIndex=ce+1;let he=f("span",null,le);return le.addEventListener("click",()=>{le.disabled||le.hidden||le.getAttribute("aria-pressed")==="true"||ge(k,i,a,t.mode_buttons[ce].tap_action,le)}),{button:le,label:he}});function U(){let Y=Z??$??L,ce=Y==null?"—":oe(Y);T(C,ce),T(A,Y==null?"":q),_.setAttribute("aria-label",Y==null?"—":`${ce} ${q}`);let le=$!=null;v.disabled=!E||le||E.down===E.value,M.disabled=!E||le||E.up===E.value,N.hidden=!E||E.min===E.max,y.disabled=N.hidden||le,!N.hidden&&u.paint(Y,`${ce} ${q}`,Z!=null)}function I(){clearTimeout(j),$=void 0}function D(Y,ce){if(Z=void 0,!E||$!=null||!Number.isFinite(Y)||Y===E.value||Y<E.min||Y>E.max){U();return}ge(k,i,a,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:a},data:{temperature:Y}},ce)!==!1&&($=Y,j=setTimeout(()=>{I(),U()},5e3)),U()}v.addEventListener("click",()=>D(E?.down,v)),M.addEventListener("click",()=>D(E?.up,M)),y.addEventListener("input",()=>{!E||$!=null||!Number.isFinite(y.valueAsNumber)||(Z=y.valueAsNumber,U())}),y.addEventListener("change",()=>D(y.valueAsNumber,y));function B(){Z=void 0,U()}y.addEventListener("blur",B),y.addEventListener("pointercancel",B);function ne(Y,ce){k=Y,t=ce;let le=k.states?.[a],he=le?.attributes??{},fe=!!le&&!da.has(le.state),z=(k.locale?.language||k.language||"en").startsWith("fr"),F=q;q=k.config?.unit_system?.temperature||"°C",W=Se(k,2).format,oe=x&&q==="°C"?Se(k,2,1).format:W;let te=E;E=Rn(le,q),!E||F!==q||te?.min!==E.min||te?.max!==E.max||te?.step!==E.step?(Z=void 0,I(),E&&u.setBounds(E.min,E.max,E.step)):te.value!==E.value&&I(),L=fe&&Dt(le)?V(he.temperature):null;let Q=String(t.name||he.friendly_name||a||"Thermostat");T(b,Q),l.disabled=!a,l.setAttribute("aria-label",Q),ee(l,k,i,a,{...t,tap_action:t.tap_action??{action:"more-info"}}),y.setAttribute("aria-label",(z?"Consigne":"Setpoint")+" · "+Q),v.setAttribute("aria-label",z?"Diminuer la consigne":"Decrease setpoint"),M.setAttribute("aria-label",z?"Augmenter la consigne":"Increase setpoint");let me=!fe||le.state==="off"?"off":Qo.has(he.hvac_action)?"heating":he.hvac_action==="cooling"?"cooling":"idle";o.dataset.state=me,typeof k.themes?.darkMode=="boolean"&&(o.style.colorScheme=k.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",X(t.color,"")),d.style.color=X(t.icon_color,""),d.icon=t.icon||he.icon||(me==="heating"?"mdi:fire":me==="cooling"?"mdi:snowflake":"mdi:radiator");let ve=fe?V(he.current_temperature):null;if(S.hidden=ve==null,ve!=null){T(S,`${W(ve)}°`);let Be=z?"Température actuelle":"Current temperature";S.setAttribute("aria-label",`${Be} · ${W(ve)} ${q}`),S.title=S.getAttribute("aria-label")}if(P?.update(k,le,fe,z),se){let Be=k.states?.[t.mode_entity||t.automation_entity||a],ze=String(t.mode_state??Be?.state??"").trim(),$e=ze!==""&&!da.has(ze);se.setAttribute("aria-label",z?"Mode du thermostat":"Thermostat mode"),ie.forEach(({button:xe,label:Ge},Fe)=>{let jt=t.mode_buttons[Fe],Mi=String(jt.name??"").trim(),Ei=String(jt.state??"").trim(),Li=jt.tap_action?.action??jt.tap_action;T(Ge,Mi),xe.hidden=!Mi||!Ei||!Li||Li==="none",xe.disabled=!fe||!$e,xe.setAttribute("aria-pressed",String(fe&&$e&&Ei===ze))}),G.hidden=ie.every(({button:xe})=>xe.hidden)}m(k,t,z,!!G&&!G.hidden);let Me=ue(t);H?.remove(),H=pe(k,t,Me),H&&c.append(H),we(o,k,t,Me),U()}return{rawConfig:n,isDial:g,card:o,update:ne,dispose(){I(),P?.dispose()}}}function ua(e,t,n,i=t){let a=Qt.get(e);(!a||a.rawConfig!==i||a.isDial!==(t.variant==="dial")||a.card.parentNode!==e)&&(a?.dispose(),a=es(e,t,i),Qt.set(e,a)),a.update(n,t)}function pa(e){Qt.get(e)?.dispose(),Qt.delete(e)}var ma=ut+`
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
`;var en=new WeakMap,ts=1,ns=2,is=4,as=8,rs=new Set(["unavailable","unknown"]),Un={open_cover:{direction:"opening",state:"open",end:100,feature:ts},close_cover:{direction:"closing",state:"closed",end:0,feature:ns}};function os(e){let t=e?.state??"unavailable",n=!!e&&!rs.has(t),i=e?.attributes,a=V(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,o=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:o,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(o&is)}}function Gn(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var ss={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function ls(e){let t=f("div","illustrated-cover",e),n=f("div","window-frame",t),i=f("div","window-glass",n);i.setAttribute("aria-hidden","true"),f("span","window-bar",i),f("span","window-slats",i);let a=f("div","scale window-scale",n),r=f("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o)),r.setAttribute("aria-valuetext",s)}}}function cs(e,t,n){let i=e.host,a=t.entity,r=ue(n),o=f("style");o.textContent=ma;let s=f("ha-card","cover");e.replaceChildren(o,s);let l=f("div","heading-row",s),c=f("button","heading",l),d=f("span","icon-box",c),m=J("mdi:window-shutter");f("span","icon",d).append(m);let g=Zt(l,d,i,t.mode_badge?.tap_action),p=f("span","words",c),x=f("span","name",p),b=f("span","subtitle",p),h=t.variant==="illustrated"?ls(s):null;s.toggleAttribute("data-illustrated",!!h);let v=f("div","controls",s),w=f("button","step",v);w.append(J("mdi:chevron-down"));let _=f("button","position",v),C=f("span","setpoint",_),A=f("span","reading",C),S=f("span","unit",C),M=J("mdi:stop");M.classList.add("stop"),_.append(M);let u=f("button","step",v);u.append(J("mdi:chevron-up"));let N=h??Pe(s),{scale:y,input:P}=N;N.setBounds(0,100,1);let k,E,L,q,W,oe,H;function $(){let ie=H??W?.position??E.position,U=ie!=null?`${ie} %`:ss[E.state]?.[L?0:1]??"—";if(T(A,ie??U),T(S,ie==null?"":"%"),C.toggleAttribute("data-text",ie==null),s.toggleAttribute("data-open",ie>0||E.moving||E.state==="open"),s.toggleAttribute("data-moving",E.moving),s.toggleAttribute("data-ruler",E.positionControl),h){let D=ie??(E.state==="open"?100:E.state==="closed"?0:null);h.frame.toggleAttribute("data-position-known",D!=null),h.frame.style.setProperty("--opening",`${D??100}%`)}u.disabled=!!W||!Gn(E,Un.open_cover),w.disabled=!!W||!Gn(E,Un.close_cover);let I=E.moving&&!!(E.features&as);M.hidden=!I,_.disabled=!I||W?.service==="stop_cover",_.setAttribute("aria-label",I?`${L?"Arrêter":"Stop"} · ${U}`:U),y.hidden=!E.positionControl,P.disabled=y.hidden||!!W,y.hidden||N.paint(ie,U,H!=null)}function j(){clearTimeout(oe),W=void 0}function Z(ie,U,I){H=void 0,ge(k,i,a,{action:"perform-action",perform_action:`cover.${ie}`,target:{entity_id:a},...I==null?{}:{data:{position:I}}},U)!==!1&&(j(),W={service:ie,position:I,before:E},oe=setTimeout(()=>{j(),$()},5e3)),$()}function ae(ie,U){let I=Un[ie];W||!Gn(E,I)||(E.features&I.feature?Z(ie,U):Z("set_cover_position",U,I.end))}w.addEventListener("click",()=>ae("close_cover",w)),u.addEventListener("click",()=>ae("open_cover",u)),_.addEventListener("click",()=>{_.disabled||Z("stop_cover",_)}),P.addEventListener("input",()=>{P.disabled||!Number.isInteger(P.valueAsNumber)||(H=P.valueAsNumber,$())}),P.addEventListener("change",()=>{let ie=P.valueAsNumber;!P.disabled&&Number.isInteger(ie)&&ie>=0&&ie<=100&&(ie!==E.position||E.moving)?Z("set_cover_position",P,ie):G()});function G(){H=void 0,$()}P.addEventListener("blur",G),P.addEventListener("pointercancel",G);function se(ie,U){k=ie;let I=k.states?.[a];if(E=os(I),E.positionControl||(H=void 0),W){let{service:B,before:ne}=W;(!E.available||E.features!==ne.features||E.state!==ne.state||B!=="stop_cover"&&E.position!==ne.position)&&j()}L=(k.locale?.language||k.language||"").startsWith("fr");let D=String(U.name||I?.attributes?.friendly_name||a||(L?"Volet":"Cover"));T(x,D),T(b,U.subtitle),b.hidden=!U.subtitle,c.disabled=!a,c.setAttribute("aria-label",[D,U.subtitle].filter(Boolean).join(" · ")),ee(c,k,i,a,{...U,tap_action:U.tap_action??{action:"more-info"}}),P.setAttribute("aria-label",`Position · ${D}`),w.setAttribute("aria-label",L?"Fermer":"Close"),u.setAttribute("aria-label",L?"Ouvrir":"Open"),typeof k.themes?.darkMode=="boolean"&&(s.style.colorScheme=k.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",X(U.color,"")),m.style.color=X(U.icon_color,""),m.icon=U.icon||I?.attributes?.icon||(E.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),g(k,U,L),q?.remove(),q=pe(k,U,r),q&&d.append(q),we(s,k,U,r),$()}return{rawConfig:n,variant:t.variant,card:s,update:se,dispose:j}}function ga(e,t,n,i=t){let a=en.get(e);(!a||a.rawConfig!==i||a.variant!==t.variant||a.card.parentNode!==e)&&(a?.dispose(),a=cs(e,t,i),en.set(e,a)),a.update(n,t)}function ha(e){en.get(e)?.dispose(),en.delete(e)}var fa=ut+`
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
`;var nn=new WeakMap,Xn={action:"more-info"},ds={tap_action:{action:"toggle"},hold_action:Xn},ba=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],tn=e=>!!e&&!["unknown","unavailable"].includes(e.state),Jn=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function xa(e){let t=f("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,o)=>{t.disabled=!tn(r),t.setAttribute("aria-label",o),t.setAttribute("aria-checked",String(r?.state==="on")),ee(t,n,i,a,ds)}}function us(e,t,n){let i=f("section","light",e),a=f("div","device-row",i),r=f("button","heading",a),o=J("mdi:lightbulb-outline");f("span","icon",r).append(o);let s=f("span","name",r),l=f("div","palette",a),c=xa(a);l.setAttribute("role","group");let d,m,g=Jn(ba[2][2]);function p(h,v){!tn(m)||!tt(m)||ge(d,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:h}},v)}let x=ba.map(([h,v,w])=>{let _=f("button","swatch",l),C=Jn(w);return _.style.setProperty("--swatch",C),_.addEventListener("click",()=>p(w,_)),{button:_,hex:C,fr:h,en:v}}),b=f("input","color-picker",f("label","swatch custom-color",l));return b.type="color",b.value=g,b.addEventListener("change",()=>{let h=b.value.slice(1).match(/../g).map(v=>Number.parseInt(v,16));p(h,b),b.value=g}),(h,v)=>{d=h;let w=m;m=d.states?.[n];let _=v?"Lumière":"Light",C=nt(m),A=C&&Jn(C);m!==w&&A&&(g=A,b.value=A);let S=m?.state==="on";i.style.setProperty("--tone",S?A||"var(--yellow-color,#d89a43)":"var(--quiet)"),o.icon=S?"mdi:lightbulb-on":"mdi:lightbulb-outline",T(s,_),ee(r,d,t,n,{tap_action:Xn}),c(d,t,n,m,_),l.hidden=!tt(m),l.setAttribute("aria-label",v?"Couleurs de la lumière":"Light colors");for(let{button:M,hex:u,fr:N,en:y}of x)M.disabled=!tn(m),M.setAttribute("aria-label",v?N:y),M.setAttribute("aria-pressed",String(A===u));b.disabled=!tn(m),b.setAttribute("aria-label",v?"Choisir une autre couleur":"Choose another color")}}function ps(e,t){let n=e.host,i=t.entity,a=ue(t),r=f("style");r.textContent=fa;let o=f("ha-card","humidifier");e.replaceChildren(r,o);let s=f("div","device-row",o),l=f("button","heading",s),c=f("span","icon-box",l),d=J("mdi:air-humidifier");f("span","icon",c).append(d);let m=f("span","name",l),g=xa(s),p=f("output","setpoint",o),x=f("span","",p);T(f("span","unit",p),"%");let b=Pe(o),{scale:h,input:v}=b,w=f("div","bounds",o);w.setAttribute("aria-hidden","true");let _=f("span","",w),C=f("span","",w),A=t.light_entity&&us(o,n,t.light_entity),S,M,u,N,y,P,k,E=H=>`${P(H)} %`;function L(){let H=u??N??M?.value;p.hidden=H==null,H!=null&&T(x,P(H));let $=!!M&&M.min<M.max;h.hidden=w.hidden=!$,v.disabled=!$||N!=null,$&&(T(_,E(M.min)),T(C,E(M.max)),b.paint(H,E(H),u!=null))}function q(){clearTimeout(y),N=void 0}v.addEventListener("input",()=>{v.disabled||!Number.isFinite(v.valueAsNumber)||(u=v.valueAsNumber,L())}),v.addEventListener("change",()=>{let H=v.valueAsNumber;u=void 0,!v.disabled&&Number.isFinite(H)&&H!==M.value&&H>=M.min&&H<=M.max&&ge(S,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:H}},v)!==!1&&(N=H,y=setTimeout(()=>{q(),L()},5e3)),L()});let W=()=>{u=void 0,L()};v.addEventListener("blur",W),v.addEventListener("pointercancel",W);function oe(H){S=H;let $=S.states?.[i],Z=(S.locale?.language||S.language||"en").startsWith("fr");P=Se(S,2).format;let ae=t.name||$?.attributes?.friendly_name||i||(Z?"Humidificateur":"Humidifier");T(m,ae),l.disabled=!i,ee(l,S,n,i,{...t,tap_action:t.tap_action??Xn}),g(S,n,i,$,ae);let G=Z?"Consigne d’humidité":"Target humidity";p.setAttribute("aria-label",G),v.setAttribute("aria-label",G),d.icon=t.icon||$?.attributes?.icon||($?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),o.toggleAttribute("data-on",$?.state==="on"),typeof S.themes?.darkMode=="boolean"&&(o.style.colorScheme=S.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",X(t.color,"")),d.style.color=X(t.icon_color,"");let se=M;M=Dn($),!M||se?.min!==M.min||se?.max!==M.max||se?.step!==M.step?(u=void 0,q(),M&&b.setBounds(M.min,M.max,M.step)):se.value!==M.value&&q(),A?.(S,Z),k?.remove(),k=pe(S,t,a),k&&c.append(k),we(o,S,t,a),L()}return{config:t,card:o,update:oe,dispose:q}}function ya(e,t,n){let i=nn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=ps(e,t),nn.set(e,i)),i.update(n)}function va(e){nn.get(e)?.dispose(),nn.delete(e)}var mt=`
:host { display:block; min-width:0 }
* { box-sizing:border-box }
:host([hidden]),[hidden] { display:none !important }
ha-card {
  --surface:${O.background};
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --reading-section-gap:9px;
  display:grid; gap:var(--reading-section-gap); min-width:0; padding:13px;
  color:var(--ink); background:var(--surface);
  border:${O.border};
  border-radius:${O.radius};
  box-shadow:${O.shadow};
  font-family:${O.fontFamily};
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
`;function gt(e,t,n){if(!t.length)return[];let i=f("div","reading-sections",e);return t.map(a=>{let r=f(a.collapsible?"details":"section","reading-section",i),o=a.layout==="tile"&&!a.collapsible&&!!a.name;r.classList.toggle("section-tile",o),r.classList.toggle("section-inline",a.layout==="inline");let s=f(a.collapsible?"summary":"h3","section-title",r),l=f("span","section-caption",s);if(a.icon){let g=f("span","section-icon",l);g.append(J(a.icon)),r.style.setProperty("--section-tone",X(a.color,"var(--quiet)")),r.classList.add("with-icon"),o&&r.prepend(g)}let c=f("span",null,l);a.collapsible?(s.classList.add("section-summary"),s.append(J("mdi:chevron-right"))):s.hidden=!a.name;let d=f("div","section-items",r),m=a.items.map(g=>{let p=f(g.tap_action||g.entity&&n?"button":"div","section-reading",d),x=f("span","reading-dot",p);x.setAttribute("aria-hidden","true");let b=f("span","reading-name",p),h=f("span","reading-state",p);return g.tap_action&&!g.entity&&(p.classList.add("reading-action"),p.append(J("mdi:chevron-right"))),{row:p,dot:x,name:b,value:h}});return{title:c,rows:m,defaultAction:n,tile:o}})}function ms(e,t){if(t.state!=null)return t.state;if(!t.entity)return"";let n=e.states[t.entity],i=t.attribute?n?.attributes[t.attribute]:n?.state;if(i==null||["unknown","unavailable"].includes(i))return"—";let a=ye(e,t.entity,t.attribute);return!a.numeric||t.unit==null?a.text:[a.value,t.unit].filter(Boolean).join(" ")}function ht(e,t,n,i){e.forEach(({title:a,rows:r,defaultAction:o,tile:s},l)=>{let c=t.sections[l];T(a,c.name),r.forEach(({row:d,dot:m,name:g,value:p},x)=>{let b=c.items[x],h=n.states[b.entity],v=b.name??(b.state==null?h?.attributes.friendly_name??b.entity:""),w=ms(n,b);T(g,v),g.hidden=s||!v,T(p,w),p.hidden=w==null||w==="",s&&d.localName==="button"&&d.setAttribute("aria-label",[v||c.name,w].filter(Boolean).join(" · ")),m.hidden=!b.color,b.color&&d.style.setProperty("--reading-tone",X(b.color,"var(--quiet)")),b.tap_action?ee(d,n,i,b.entity,b):b.entity&&o&&ee(d,n,i,b.entity,{...b,tap_action:o})})})}var wa=mt+`
.printer {
  --surface:${O.background};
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
  color:var(--ink); font-family:${O.fontFamily}; font-variant-numeric:tabular-nums; line-height:1.35;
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
  aspect-ratio:16 / 9; border-radius:${O.radius}; background:var(--control);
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
  display:grid; min-width:0; border:${O.border}; border-radius:${O.radius};
  background:var(--surface); box-shadow:${O.shadow}; font-size:var(--signature-caption-font-size,12px);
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
`;function Te(e,t,n){let i=document.createElementNS("http://www.w3.org/2000/svg",t);for(let[a,r]of Object.entries(n))i.setAttribute(a,r);return e.append(i),i}function _a(e,t){let n=Te(e,"svg",{class:"reel",viewBox:"0 0 100 100","aria-hidden":!0,focusable:!1}),i=Te(n,"defs",{});function a(w,_,C=!1){let A="ams-"+t+"-"+w,S=Te(i,"linearGradient",{id:A,x2:C?0:1,y2:C?1:0});for(let[M,u,N=1]of _)Te(S,"stop",{offset:M,"stop-color":u,"stop-opacity":N});return"url(#"+A+")"}let r=a("rim",[[0,"#9398a3"],[.22,"#f8f9fc"],[.6,"#e1e3e9"],[1,"#a5a9b5"]]),o=a("face",[[0,"#fafbff"],[.48,"#d7dae3"],[1,"#b8bdca"]],!0),s=a("shade",[[0,"#0a0c1a",.35],[.13,"white",.08],[.26,"white",.38],[.41,"white",0],[.74,"#121426",.1],[1,"#111324",.48]],!0),l=Te(i,"pattern",{id:"ams-turns-"+t,width:2.7,height:100,patternUnits:"userSpaceOnUse"});Te(l,"path",{d:"M1 0V100",stroke:"white","stroke-opacity":.32,"stroke-width":.7}),Te(l,"path",{d:"M2 0V100",stroke:"black","stroke-opacity":.12,"stroke-width":.6});let c=Te(n,"g",{transform:"rotate(6 50 50)"}),d=(w,_,C,A)=>Te(c,"ellipse",{cx:w,cy:49,rx:_,ry:C,fill:A});d(25,17,42,r),d(28,16,41,o);let m=14,g=38,p=w=>`M29 ${49-w}H72V${49+w}H29A${w*.38} ${w} 0 0 1 29 ${49-w}Z`;Te(c,"path",{d:p(m),fill:r});let x=Te(c,"g",{class:"winding"}),b=["currentColor","url(#ams-turns-"+t+")",s].map(w=>Te(x,"path",{fill:w}));Te(c,"path",{class:"unknown-winding",d:"M36 35V63H53V35Z",fill:"currentColor"}),d(71,18,42,r),d(75,17,41,o);for(let w of[29,33,37]){let _=d(75,w*.395,w,"none");_.setAttribute("stroke","#9096a8"),_.setAttribute("stroke-width","1.2"),_.setAttribute("stroke-dasharray","1.3 2.8"),_.setAttribute("opacity",".55")}d(75,8.5,20,r),d(75.5,7.2,17.5,"#737986"),d(77,5.7,16,s);let h,v;return({percent:w,color:_})=>{if(_!==v&&(n.style.color=_||"var(--quiet)",v=_),w!==h&&(h=w,x.setAttribute("visibility",w>0?"visible":"hidden"),w>0)){let C=Math.sqrt(m**2+(g**2-m**2)*w/100),A=p(C);for(let S of b)S.setAttribute("d",A)}}}var Yn=new WeakMap,ka=new WeakMap,gs=new Set(["pause","resume","stop"]),za=Object.freeze({}),Ea=new Set(["unknown","unavailable","offline"]),Aa={running:["Impression","Printing"],pause:["En pause","Paused"],prepare:["Préparation","Preparing"],slicing:["Tranchage","Slicing"],init:["Initialisation","Starting"],idle:["Au repos","Idle"],finish:["Terminée","Complete"],failed:["Échec","Failed"],canceled:["Arrêtée","Stopped"],offline:["Hors ligne","Offline"],unavailable:["Indisponible","Unavailable"],unknown:["Inconnu","Unknown"]},Zn={printing:"running",paused:"pause",preparing:"prepare",completed:"finish",finished:"finish",cancelled:"canceled",stopped:"canceled",error:"failed"},hs=[["nozzle_entity","Buse","Nozzle","nozzle_target_entity","mdi:printer-3d-nozzle-outline"],["bed_entity","Plateau","Bed","bed_target_entity","mdi:radiator"],["chamber_entity","Enceinte","Chamber","chamber_target_entity","mdi:cube-outline"]],fs=[["finish","Fin","Finished"],["duration","Durée","Duration"],["weight","Filament prévu","Planned filament"]],Qn=new Set(["running","prepare","slicing","init","pause"]),Sa=/^(?:unknown|unavailable|empty|none|\?)$/i,bs={s:1/60,min:1,h:60,d:1440},an={action:"more-info"},xs={tap_action:an},ys={action:"toggle"},ft=e=>!!e&&!Ea.has(e.state),Ct=e=>!!e&&e!=="none"&&e.action!=="none";function Ee(e,t=""){return f("button",("entity-info "+t).trim(),e)}function Mt(e,t){let n=e?.[t];if(n?.platform!=="bambu_lab"||!n.device_id)return za;let i=ka.get(e);if(!i){i=new Map;for(let[a,r]of Object.entries(e)){let{device_id:o,platform:s,translation_key:l}=r;if(!o||s!=="bambu_lab")continue;let c=a.startsWith("button.")&&gs.has(l),d=a.startsWith("image.")&&l==="cover_image";!c&&!d||(i.has(o)||i.set(o,{}),i.get(o)[l]??=a)}ka.set(e,i)}return i.get(n.device_id)??za}function ei(e,t){let n=V(e?.state),i=bs[e?.attributes?.unit_of_measurement??"min"];return n===null||n<0||!Number.isFinite(i)?null:La(Math.round(n*i),t)}function La(e,t){let n=Math.floor(e/60),i=new Intl.NumberFormat(t),a=e%60;return[n&&i.format(n)+" h",(a||!n)&&i.format(a)+" min"].filter(Boolean).join(" ")}function Na(e,t,n){let i=e?.state;if(/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(i))return i;let a=Date.parse(i);if(!Number.isFinite(a))return null;let r=t.locale?.time_zone==="local"?void 0:t.config?.time_zone,o=t.locale?.time_format,s=o==="12"?!0:o==="24"?!1:void 0;return new Intl.DateTimeFormat(n,{hour:s===!1?"2-digit":"numeric",minute:"2-digit",timeZone:r,hour12:s}).format(a)}function Ca(e){let t=e?.state;return/^\d{4}-\d{2}-\d{2}[T ]/.test(t)?Date.parse(t):NaN}function vs(e){let t=String(e??"").trim(),n=t.split(/_\d+(?:[.,]\d+)?-\d+(?:[.,]\d+)?mm_/i);if(n.length!==2)return t;let[i,a]=n.map(o=>o.replaceAll("_"," ").trim()),r=a.split(" ")[0];return r&&i.toLowerCase().startsWith(r.toLowerCase()+" ")?a.replace(" - "," · "):t}function ws(e){let t=e?.attributes;if(!ft(e))return{kind:"unavailable"};if(t?.empty===!0||e.state.toLowerCase()==="empty")return{kind:"empty"};let n=t?.color,i=/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(n)&&!(n.length===9&&n.endsWith("00"))?n.slice(0,7):null,a=[t?.name,e.state,t?.type].find(g=>typeof g=="string"&&g.trim()&&!Sa.test(g.trim()))?.trim()??"?",r=typeof t?.color_name=="string"?t.color_name.trim():"",o=t?.unknown===!0?"?":r&&!Sa.test(r)&&!a.toLowerCase().includes(r.toLowerCase())?a+" · "+r:a,s=V(t?.remain),l=t?.remain_enabled!==!1&&s!==null&&s>=0&&s<=100?s:null,c=V(t?.remaining_weight_g),d=V(t?.tray_weight),m=c!==null&&c>=0?c:l!==null&&d>0?d*(l/100):null;return{kind:"spool",material:o,color:i,active:t?.active===!0,percent:l,weight:m}}function _s(e){let t=f("span","device-icon",e),n=J("mdi:printer-3d");t.append(n);let i=Ee(t,"model-preview"),a=f("img","",i);a.alt="",a.decoding="async",a.referrerPolicy="no-referrer";let r;function o(s){i.hidden=!s,n.hidden=s}return o(!1),a.addEventListener("load",()=>o(!!r)),a.addEventListener("error",()=>o(!1)),{icon:n,update(s,l,c,d){let m=ft(s)?Xe(s.attributes?.entity_picture):null,g=m?new URL(m):null;g?.origin===location.origin&&g.pathname.startsWith("/api/image_proxy/")&&g.searchParams.set("state",s.state);let p=g?.href;r!==p&&(r=p,o(!1),r?a.src=r:a.removeAttribute("src"));let x=c?"Agrandir l’image du modèle":"Enlarge model image";i.title!==x&&(i.title=x,i.setAttribute("aria-label",x)),d(i,l)}}}function ks(e,t,n){let i=f("div","camera-frame",t),a=f("button","camera",i),r=f("img","",a);r.alt="",r.decoding="async",r.referrerPolicy="no-referrer";let o=f("span","camera-empty",a);o.append(J("mdi:video-off-outline"));let s=f("span","",o),l=f("div","camera-tools",i),c=f("span","camera-zoom",l);c.setAttribute("aria-hidden","true"),c.append(J("mdi:arrow-expand"));let d=f("span","",c),m,g,p,x,b=!1,h=!1;function v(){T(s,!m||b?x?"Caméra indisponible":"Camera unavailable":x?"Chargement de la caméra…":"Loading camera…")}function w(){if(!m||!h||document.visibilityState==="hidden")return;let A=new URL(m);A.pathname.startsWith("/api/camera_proxy/")&&A.origin===location.origin&&A.searchParams.set("_",Date.now()),r.src=A.href}function _(){clearInterval(g),g=void 0}function C(){_(),w(),h&&m&&n.startsWith("camera.")&&(g=setInterval(w,1e4))}return r.addEventListener("load",()=>{r.hidden=!1,o.hidden=!0}),r.addEventListener("error",()=>{b=!0,r.hidden=!0,o.hidden=!1,v()}),r.hidden=!0,{tools:l,connect(){p||h||(globalThis.IntersectionObserver?(p=new IntersectionObserver(([A])=>{!p||h===A.isIntersecting||(h=A.isIntersecting,C())}),p.observe(a)):(h=!0,C()))},disconnect(){p?.disconnect(),p=void 0,h=!1,_()},update(A,S){x=S;let M=A.states?.[n],u=ft(M)?Xe(M.attributes?.entity_picture):null;m!==u&&(m=u,b=!1,m||(r.removeAttribute("src"),r.hidden=!0,o.hidden=!1),C()),a.disabled=!M;let N=x?"Agrandir la caméra":"Enlarge camera";a.setAttribute("aria-label",N),T(d,x?"Agrandir":"Enlarge"),v(),ee(a,A,e,n,{tap_action:an})}}}function zs(e,t,n){let i=f(n?"ha-card":"section","ams",e),a=f("header","ams-header",i);f("h3","",a).append(J(n?"mdi:record-circle-outline":"mdi:printer-3d-nozzle-outline"),"AMS");let o=Ee(a,"humidity");n&&o.append(J("mdi:water-outline"));let s=f("span","",o),l=f("ul","spools",i);n&&l.style.setProperty("--trays",Math.min(4,t.length));let c=t.map((d,m)=>{let g=f("li","spool",l),p=Ee(g,"spool-info"),x=f("span","spool-heading",p),b=n?null:f("span","swatch",x);b?.setAttribute("aria-hidden","true"),T(f("span","slot",x),`A${m+1}`);let h=n?_a(x,m):null,v=f("strong","material",x),w=n?f("span","color-name",x):null,_=f("span","spool-amounts",p),C=f("strong","spool-percent",_),A=f("span","spool-weight",_);return{id:d,row:g,button:p,swatch:b,paintSpool:h,material:v,colorName:w,amounts:_,percent:C,weight:A}});return{humidity:o,humidityText:s,rows:c}}function Ma(e,t,n,i,a,r=!1){let o=f("div",r?"layer":"temperature",e),s=Ee(o,"label");s.tabIndex=-1;let l=f("div","measure-value",o),c=t?Ee(l,"measured"):f("span","measured",l),d=f("span","",c),m=f("small","",c),g=n?Ee(l,r?"total":"target"):null,p=g?f("small","",g):null;return{group:o,id:t,targetId:n,fr:i,en:a,layer:r,label:s,measured:c,main:d,unit:m,target:g,targetValue:p}}function As(e,t){let n=t.variant==="combined",i=f("style");i.textContent=wa;let a=f("div",n?"printer combined":"printer");e.replaceChildren(i,a);let r=f("ha-card","printer-header",a),o=f("header","device",r),s=f("h2","",o),l=f("span","",s),c=n?f("span","print-badge",s):null,d=Ee(c??s,"status");d.setAttribute("aria-live","polite");let m=Ee(o,"job"),g=_s(r),p=n?f("progress","progress",r):null;p&&(p.max=100);let x=f("div","summary-values",r),b=Ee(c??x,"completion"),h=f("span","label",b),v=f("strong","",b),w=f("span","",v);T(f("small","",v)," %");let _=f("div","schedule",x),C=Ee(_,"remaining"),A=f("span","label",C),S=f("strong","",C),M=Ee(_,"eta"),u=n?f("span","label",M):null,N=n?f("strong","",M):M,y=t.layer_entity||t.total_layers_entity?Ma(x,t.layer_entity,t.total_layers_entity,"Couche","Layer",!0):null,P=f("div","timings",r),k=Ee(P,"stage"),E=Ee(P,"elapsed"),L=f("div","print-result",n?x:r),q=fs.map(([U,I,D])=>{let B=Ee(L);return{key:U,fr:I,en:D,row:B,label:f("span","label",B),value:f("strong","result-value",B)}}),W=n?f("ha-card","camera-panel",a):a,oe=t.camera_entity?ks(e.host,W,t.camera_entity):null,H=f(n?"div":"ha-card","temperatures",W),$=n?null:f("h3","",H),j=f("div","measures",H),Z=hs.filter(([U])=>t[U]).map(([U,I,D,B,ne])=>{let Y=Ma(j,t[U],t[B],I,D);if(n){let ce=f("span","temperature-heading");ce.append(J(ne),Y.label),Y.group.prepend(ce)}return Y});H.hidden=!Z.length,n&&(W.hidden=!oe&&H.hidden),y&&Z.push(y);let ae=t.ams_humidity_entity||t.ams_tray_entities?.length?zs(a,t.ams_tray_entities??[],n):null,G=f("footer","controls",a),se=[["pause","mdi:pause","Pause","Pause"],["stop","mdi:stop","Arrêter","Stop"],["light","mdi:lightbulb-outline","Lumière","Light"]].map(([U,I,D,B])=>{let ne=U==="light"&&oe,Y=f("button",`command ${U}`,ne?oe.tools:G),ce=J(I);return Y.append(ce),{key:U,button:Y,icon:ce,label:f("span","",Y),fr:D,en:B}}),ie=t.sections?.length?gt(f("ha-card","",a),t.sections,an):[];return{config:t,card:a,modelPreview:g,name:l,job:m,status:d,camera:oe,sections:ie,values:x,completion:b,progressLabel:h,percentage:w,remaining:C,combined:n,bar:p,etaLabel:u,etaValue:N,remainingLabel:A,time:S,schedule:_,timings:P,eta:M,elapsed:E,stage:k,result:L,resultRows:q,readingsTitle:$,layer:y,rows:Z,ams:ae,controls:G,actions:se}}function Ss(e,t,n){let i=t.states?.[e.end_time_entity],a=Ca(i),r=Ca(t.states?.[e.start_time_entity]),o=a<=Date.now(),s=Number.isFinite(a)&&!o?null:Na(i,t,n),l=o&&a>=r?Math.round((a-r)/6e4):null,c=ei(t.states?.[e.elapsed_time_entity],n);return{finish:[s,e.end_time_entity],duration:[c??(l===null?null:La(l,n)),c===null?e.start_time_entity:e.elapsed_time_entity]}}function Cs(e,t,n,i,a,r,o,s){if(r!=="finish"&&!(e.combined&&o)){e.result.hidden=!0;return}let l=ye(n,t.filament_weight_entity),c=r==="finish"?Ss(t,n,i):{};c.weight=[l.numeric?l.text:null,t.filament_weight_entity];for(let{key:d,fr:m,en:g,row:p,label:x,value:b}of e.resultRows){let[h,v]=c[d]??[null];p.hidden=h===null,T(x,a?m:g),T(b,h),s(p,v)}e.result.hidden=e.resultRows.every(({row:d})=>d.hidden)}function Ms(e,t,n,i,a,r,o){let s=!t.entity||r!=="idle"&&!Ea.has(r),l=A=>n.states?.[t[A]],c=V(l("progress_entity")?.state),d=c===null?null:Math.max(0,Math.min(100,c)),m=ei(l("remaining_time_entity"),i),g=Na(l("end_time_entity"),n,i),p=ei(l("elapsed_time_entity"),i),x=!t.entity||Qn.has(r),b=l("stage_entity");Cs(e,t,n,i,a,r,x,o);let h=e.combined?x:s&&e.result.hidden;e.completion.hidden=!h||d===null,e.bar&&(e.bar.hidden=e.completion.hidden,e.bar.setAttribute("aria-label",a?"Progression":"Progress"),!e.bar.hidden&&e.bar.getAttribute("value")!==String(d)&&(e.bar.value=d)),e.remaining.hidden=!h||m===null||!x,e.eta.hidden=!h||!g||!x||r==="pause",e.schedule.hidden=e.remaining.hidden&&e.eta.hidden,e.layer&&(e.layer.group.hidden=!s),e.values.hidden=(e.combined?e.result.hidden:e.completion.hidden)&&e.schedule.hidden&&(!e.layer||e.layer.group.hidden),e.elapsed.hidden=!h||p===null;let v=ft(b)?_e(n,t.stage_entity):"",w=b?.state?.toLowerCase(),_=v===e.status.textContent||(Zn[w]??w)===r;e.stage.hidden=!h||!x||!v||_,e.timings.hidden=e.elapsed.hidden&&e.stage.hidden,T(e.progressLabel,a?"Progression":"Progress"),T(e.remainingLabel,a?e.combined?"Temps restant":"Restant":"Remaining");let C="";d!==null&&(C=d===c?ye(n,t.progress_entity).value:Ae(n,d,t.progress_entity)),T(e.percentage,C),T(e.time,m),e.etaLabel&&T(e.etaLabel,a?"Fin prévue":"ETA"),T(e.etaValue,e.combined?g:(a?"Fin à ":"Ends at ")+(g??"")),T(e.elapsed,(a?"Écoulé ":"Elapsed ")+(p??"")),T(e.stage,v),o(e.completion,t.progress_entity),o(e.remaining,t.remaining_time_entity),o(e.eta,t.end_time_entity),o(e.elapsed,t.elapsed_time_entity),o(e.stage,t.stage_entity)}function Es(e,t,n,i,a,r){let o=n.states?.[t.light_entity],s=r==="pause",l=Mt(n.entities,t.entity),c=p=>t[`${p}_action`]??(l[p]?{action:"perform-action",perform_action:"button.press",target:{entity_id:l[p]}}:void 0),d=c("pause"),m=c("resume"),g=c("stop");typeof g=="string"&&(g={action:g}),Ct(g)&&g.confirmation==null&&(g={...g,confirmation:{text:a?"Arrêter cette impression ?":"Stop this print?"}});for(let{key:p,button:x,icon:b,label:h,fr:v,en:w}of e.actions){let _=p==="pause",C=p==="light",A=_&&s?"resume":p,S=_?s?m:d:C?ys:g;x.hidden=_?!Ct(d)&&!Ct(m):C?!t.light_entity:!Ct(g);let M=r==="running"||s||!_&&r==="prepare";e.combined&&!C&&!M&&(x.hidden=!0);let u=t[`${A}_action`]==null&&l[A],N=u?n.states?.[u]?.state:void 0;if(x.disabled=C?!ft(o):!Ct(S)||!M||!!u&&(!N||N==="unavailable"),C){let y=o?.state==="on";x.setAttribute("aria-pressed",String(y)),x.setAttribute("aria-label",a?v:w),x.title=a?v:w,b.icon=y?"mdi:lightbulb-on":"mdi:lightbulb-outline"}_&&(b.icon=s?"mdi:play":"mdi:pause"),T(h,_&&s?a?"Reprendre":"Resume":a?v:w),ee(x,n,i,C?t.light_entity:t.entity,C?{tap_action:S,hold_action:an}:{tap_action:S})}e.controls.hidden=e.actions.every(({button:p})=>p.hidden||p.parentElement!==e.controls)}function Pa(e,t,n,i){let a=Yn.get(e);(!a||a.config!==i)&&(a?.camera?.disconnect(),a=As(e,i),Yn.set(e,a));let r=n.locale?.language||n.language||"en",o=(n.language||r).startsWith("fr"),s=(p,x)=>{x&&ee(p,n,e.host,x,xs)},l=n.states?.[t.entity]?.state?.toLowerCase()??"unavailable",c=Object.hasOwn(Zn,l)?Zn[l]:l,d=n.states?.[t.job_entity];T(a.name,t.name||(o?"Imprimante 3D":"3D printer"));let m=Mt(n.entities,t.entity).cover_image;a.modelPreview.icon.icon=t.icon||"mdi:printer-3d",a.modelPreview.update(c==="idle"?void 0:n.states?.[m],m,o,s),a.job.hidden=!ft(d)||c==="idle",T(a.job,a.combined?vs(d?.state):d?.state),a.combined&&(a.job.title=d?.state??""),a.card.dataset.status=c,a.status.hidden=!t.entity;let g=Object.hasOwn(Aa,c)&&Aa[c][o?0:1];T(a.status,a.combined&&c==="running"?o?"En cours":"Printing":g||_e(n,t.entity)),s(a.status,t.entity),s(a.job,t.job_entity),a.camera?.connect(),a.camera?.update(n,o),Ms(a,t,n,r,o,c,s),a.readingsTitle&&T(a.readingsTitle,o?"Températures":"Temperatures");for(let p of a.rows){let x=a.combined&&p.layer?o?"Couches":"Layers":o?p.fr:p.en;T(p.label,x);let b=ye(n,p.id),h=b.numeric?b.value:"—",v=!p.layer&&b.unit?" "+b.unit:"";if(T(p.main,h),T(p.unit,v),p.id&&p.measured.setAttribute("aria-label",x+" "+h+v),s(p.label,p.id??p.targetId),s(p.measured,p.id),p.target){let w=ye(n,p.targetId),_=V(n.states?.[p.targetId]?.state),C=!p.layer&&_===(w.unit==="°F"?32:0),A=!Qn.has(c)||C&&p.targetId===t.chamber_target_entity;p.target.hidden=!p.layer&&(!w.numeric||!a.combined&&A);let S=p.layer?w.value:w.text;if(a.combined&&!p.layer){C&&(S=o?"Arrêt":"Off");let M=w.numeric&&!C&&!!v&&b.unit===w.unit;p.group.toggleAttribute("data-shared-unit",M),p.group.toggleAttribute("data-long-values",M&&h.length+w.value.length>6)}if(!p.target.hidden){let M=p.layer?o?"Nombre total de couches":"Total layers":x+" · "+(o?"Cible":"Target");T(p.targetValue," / "+S),p.target.setAttribute("aria-label",M+" "+S),p.layer||(p.target.title=(o?"Cible ":"Target ")+S),s(p.target,p.targetId)}}}if(a.ams){let p=ye(n,t.ams_humidity_entity);a.ams.humidity.hidden=!t.ams_humidity_entity||!p.numeric,T(a.ams.humidityText,(o?"Humidité ":"Humidity ")+p.text),s(a.ams.humidity,t.ams_humidity_entity);let x=Se(n,0);for(let b of a.ams.rows){let h=ws(n.states?.[b.id]),v=h.active&&Qn.has(c);b.row.dataset.kind=h.kind,b.row.toggleAttribute("data-active",!!v);let w=h.kind==="empty"?o?"Vide":"Empty":h.material||"—";if(b.paintSpool){b.paintSpool(h);let[_,...C]=w.replace(/^Bambu(?: Lab)?\s+/i,"").split(" · ");T(b.material,_),T(b.colorName,C.join(" · ")),b.button.title=w,b.button.setAttribute("aria-current",v?"true":"false"),b.row.toggleAttribute("data-low",h.percent!=null&&h.percent<=5),b.row.toggleAttribute("data-unknown",h.kind==="spool"&&h.percent==null)}else b.swatch.style.setProperty("--spool",h.color??""),T(b.material,w);b.percent.hidden=h.percent==null,b.weight.hidden=h.weight==null,b.amounts.hidden=b.percent.hidden&&b.weight.hidden,b.percent.hidden||T(b.percent,x.format(h.percent)+" %"),b.weight.hidden||T(b.weight,x.format(h.weight)+" g"),s(b.button,b.id)}}Es(a,t,n,e.host,o,c),ht(a.sections,t,n,e.host)}function Ta(e){Yn.get(e)?.camera?.disconnect()}var Ls=lt+mt+`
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
`,ja=new WeakMap,ti=e=>e&&(e.action??e)!=="none";function qa(e,t){if(ti(t))return f("button","measure-action",e)}function Ia(e,t,n,i,a,r,o){e&&(e.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),ee(e,t,n,i,{tap_action:a}))}function Ns(e,t){let n=f("style");n.textContent=Ls;let i=f("ha-card");i.classList.toggle("side-sections",t.sections_position==="side"&&!!t.sections?.length),e.replaceChildren(n,i);let a=f("div","heading",i),r=[t.tap_action,t.hold_action,t.double_tap_action].some(ti),o=f(r?"button":"div","identity",a),s=f("span","icon",o),l=J("mdi:gauge");s.append(l);let c=f("span",null,o),d=f("span","name",c),m=f("span","subtitle",c),g=f(ti(t.badge?.tap_action)?"button":"span","badge",a),p=f("div","gauge-area",i),x=f("div","gauge",p),b=qa(p,t.value_tap_action),h=f("div","face",x),{paintDial:v}=st(h),w=f("div","reading",h),_=f("span","label",w),C=f("div","number",w),A=f("span",null,C),S=f("span","unit",C),M=f("div","bounds",x),u=f("span",null,M),N=f("span",null,M),y=f("dl","measurements",i),P=(t.information??[]).map(E=>{let L=f("div",null,y),q=f("dt","measurement-name",L),W=f("dd","measurement-value",L);return{description:q,value:f("span",null,W),unit:f("span","unit",W),action:qa(L,E.tap_action)}});y.hidden=!P.length;let k=gt(i,t.sections??[]);return{config:t,card:i,heading:a,identity:o,icon:s,glyph:l,name:d,subtitle:m,badge:g,gauge:x,paintDial:v,label:_,value:A,unit:S,lower:u,upper:N,gaugeAction:b,measurements:P,sections:k}}function $a(e,t,n){let i=ye(t,n.entity,n.attribute);T(e.value,i.numeric?i.value:"—");let a=i.numeric?n.unit??i.unit:"";return T(e.unit,a),a}function Fa(e,t,n,i){let a=ja.get(e);(!a||a.config!==i)&&(a=Ns(e,i),ja.set(e,a));let r=n.states[t.entity],o=r?.attributes.friendly_name??t.entity,s=(n.language||n.locale?.language||"").startsWith("fr"),l=t.name||o||(s?"Jauge":"Gauge"),c=t.label||o||l;a.card.style.setProperty("--tone",X(t.color)),a.glyph.icon=t.icon||r?.attributes.icon||"mdi:gauge",T(a.name,l),a.name.hidden=t.show_name===!1,T(a.subtitle,t.subtitle),a.subtitle.hidden=!t.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let d=pe(n,t);d&&a.icon.append(d),a.icon.hidden=t.show_name===!1&&!d,a.identity.hidden=a.name.hidden&&a.subtitle.hidden&&a.icon.hidden,a.identity.localName==="button"&&ee(a.identity,n,e.host,t.entity,t);let m=t.badge,g=m?.name||(m?.entity?_e(n,m.entity):"");T(a.badge,g),a.badge.hidden=!g,a.heading.hidden=a.identity.hidden&&a.badge.hidden,a.badge.style.setProperty("--badge-tone",X(m?.color,"var(--quiet)")),a.badge.localName==="button"&&ee(a.badge,n,e.host,m.entity??t.entity,m);let{min:p=0,max:x=100}=t,b=t.attribute?r?.attributes[t.attribute]:r?.state,h=V(b),v=h===null?null:Math.max(0,Math.min(1,(h-p)/(x-p)));a.paintDial(v||null),T(a.label,c);let w=$a(a,n,t),_=[a.value.textContent,w].filter(Boolean).join(" ");Ia(a.gaugeAction,n,e.host,t.entity,t.value_tap_action,c,_);let C=t.unit??(t.attribute?"":r?.attributes.unit_of_measurement??""),A=Se(n,6),S=M=>[A.format(M),C].filter(Boolean).join(" ");if(T(a.lower,S(p)),T(a.upper,S(x)),h===null)for(let M of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(M);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",p),a.gauge.setAttribute("aria-valuemax",x),a.gauge.setAttribute("aria-valuenow",Math.max(p,Math.min(x,h))),a.gauge.setAttribute("aria-valuetext",_);a.measurements.forEach((M,u)=>{let N=t.information[u],y=N.name||n.states[N.entity]?.attributes.friendly_name||N.entity;T(M.description,y);let P=$a(M,n,N),k=[M.value.textContent,P].filter(Boolean).join(" ");Ia(M.action,n,e.host,N.entity,N.tap_action,y,k)}),ht(a.sections,t,n,e.host)}var Ps=mt+`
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
`,Oa=new WeakMap,Wa="mdi:format-list-bulleted";function Ts(e,t){let n=f("style");n.textContent=Ps;let i=f("ha-card");e.replaceChildren(n,i);let a=f("header","details-heading",i);a.hidden=t.show_name===!1,i.classList.toggle("headingless-details",a.hidden);let r=f("span","details-icon",a),o=J(Wa);r.append(o);let s=f("h2","details-name",a),l=gt(i,t.sections??[]);return{config:t,card:i,icon:r,glyph:o,name:s,sections:l}}function Ba(e,t,n,i){let a=Oa.get(e);(!a||a.config!==i)&&(a=Ts(e,i),Oa.set(e,a));let r=(n.language||n.locale?.language||"").startsWith("fr");T(a.name,t.name||(r?"Détails":"Details")),a.glyph.icon=t.icon||Wa,a.card.style.setProperty("--tone",X(t.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let o=pe(n,t);o&&a.icon.append(o),ht(a.sections,t,n,e.host)}var js=`
:host { display:block; min-width:0; height:100% }
* { box-sizing:border-box }
ha-card {
  --radius:${O.radius};
  --square-surface:${O.background};
  display:block; position:relative; isolation:isolate; height:100%; min-height:120px;
  background:var(--square-surface); color:var(--primary-text-color);
  border:${O.border};
  border-radius:var(--radius);
  box-shadow:${O.shadow};
  font-family:${O.fontFamily};
}
ha-card.tint { background:color-mix(in srgb,var(--dp-accent) 16%,var(--square-surface)) }
button { margin:0; padding:0; border:0; font:inherit; color:inherit; background:none; cursor:pointer; text-align:start; touch-action:manipulation }
button:focus-visible { outline:2px solid var(--primary-color,#03a9f4); outline-offset:-2px }
.surface { position:absolute; inset:0; width:100%; height:100%; border-radius:max(0px,calc(var(--radius) - 1px)) }
@media (hover:hover) { .square:not(.no-hover) .surface:hover { background:color-mix(in srgb,currentColor calc(${O.hoverOpacity} * 100%),transparent) } }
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
`,Ra=new WeakMap;function ke(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function qs(e){let t=Ra.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=js;let i=ke("ha-card","square"),a=ke("button","surface"),r=ke("div","body"),o=ke("span","main-icon"),s=ke("div","title"),l=ke("button","value"),c=ke("span","number"),d=ke("span","unit");l.append(c,d);let m=ke("button","secondary"),g=ke("span","art");g.setAttribute("aria-hidden","true");let p=ke("div","footer"),x=ke("div","buttons"),b=ke("span","alert");p.append(m,x),r.append(o,s,l,g,p),i.append(a,r,b),e.replaceChildren(n,i);let h={card:i,body:r,surface:a,icon:o,title:s,value:l,number:c,unit:d,secondary:m,art:g,buttons:x,alert:b,subViews:new Map};return Ra.set(e,h),h}function Is(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function $s(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function Fs(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function Os(e,t,n,i){let{buttons:a,card:r,subViews:o}=e,s=Is(n),l=s.filter(p=>Ne(i,p.visibility,p.entity)),c=new Set(l.map(p=>p.index));for(let[p,x]of o)c.has(p)||(x.element.remove(),o.delete(p));let d=null;for(let p of l){let x=o.get(p.index);if(!x){let N=ke("button","sub"),y=ke("span","sub-icon"),P=ke("span","sub-label"),k=ke("span","sub-alert");N.append(y,P,k),x={element:N,icon:y,label:P,badge:k},o.set(p.index,x)}let{element:b,icon:h,label:v,badge:w}=x;b.dataset.position=String(p.index+1),b.dataset.pinIndex=String(p.index+1),(b.previousElementSibling!==d||b.parentNode!==a)&&a.insertBefore(b,d?d.nextElementSibling:a.firstElementChild),d=b;let _=i.states?.[p.entity],C=p.type==="switch",A=p.name??_?.attributes?.friendly_name??p.entity??"",S=[];(p.show_name===!0||p.name&&p.show_name!==!1)&&S.push(A),(p.show_state||p.attribute)&&S.push(He(i,p.entity,p));let M=S.join(" · ");T(v,M),v.hidden=!M||C,b.setAttribute("aria-label",[A,...S.filter(N=>N!==A)].filter(Boolean).join(" · ")),b.title=b.getAttribute("aria-label"),b.classList.toggle("switch",C),C?(b.setAttribute("role","switch"),b.setAttribute("aria-checked",["on","locked","open"].includes(_?.state)?"true":"false")):(b.removeAttribute("role"),b.removeAttribute("aria-checked")),h.hidden=p.show_icon===!1||C,h.hidden||Ce(h,i,p.entity,{icon:p.icon}),Le(b,{...p,color:p.color??n.color},i,p.entity);let u=pe(i,n,p.entity?[p.entity]:[]);w.replaceChildren(...u?[u]:[]),ee(b,i,t.host,p.entity,Fs(p))}a.toggleAttribute("hidden",l.length===0);let m=n.controls==="measure",g=$s(n,s);a.classList.toggle("measure",m),a.classList.toggle("corner",g),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",g&&l.length>0)}var Da={tap_action:{action:"more-info"}};function Va(e,t,n){let i=qs(e),{card:a,surface:r,icon:o,title:s,value:l,number:c,unit:d,secondary:m,art:g,alert:p}=i,x=t.entity,b=n.states?.[x],h=t.name??b?.attributes?.friendly_name??x??"",v=qe(n,t.secondary,x),w=v.text.trim()!=="",_=t.state==null?ye(n,x,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},C=_.unit,A=t.illustration||t.image,S=!1;if(A){let q=Ce(g,n,x,t);S=!!q&&(q.localName==="img"||!!q.querySelector("img"))}g.toggleAttribute("hidden",!S),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!A),o.hidden||(Ce(o,n,x,{icon:t.icon}),Le(o,t,n,x)),a.classList.toggle("no-icon",o.hidden),a.classList.toggle("illustrated",S),a.classList.toggle("art-centered",S&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let M=V(t.progress_max);a.toggleAttribute("data-progress",M>0),M>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(V(b?.state)??0)*100/M))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0);let u=t.auto_height===!0&&!S&&t.controls!=="measure",N=u&&!o.hidden&&t.icon_position==="bottom_right";a.classList.toggle("compact-header",u&&!N&&t.compact_header===!0),a.classList.toggle("icon-bottom-right",N),a.classList.toggle("value-right",t.value_alignment==="right"),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!w&&!t.auto_height&&!S&&t.controls!=="measure"),a.style.setProperty("--dp-accent",X(t.color));let y=X(t.border_color,"");a.style.boxShadow=y?"inset 0 0 0 2px "+y:"",T(s,h),s.toggleAttribute("hidden",t.show_name===!1),s.title!==h&&(s.title=h),T(c,_.value),T(d,C),l.classList.toggle("textual",N&&!_.numeric),l.toggleAttribute("hidden",t.show_state===!1||_.value==="");let P=[_.value,C].filter(Boolean).join(" ");l.title!==P&&(l.title=P);let k=[h,P].filter(Boolean).join(" · ");l.ariaLabel!==k&&(l.ariaLabel=k),l.disabled=t.card_only_action===!0,ee(l,n,e.host,x,Da),m.toggleAttribute("hidden",!w),Ye(m,v.text,t.secondary_bold===!0),m.title!==v.text&&(m.title=v.text),m.toggleAttribute("disabled",!v.entity||t.card_only_action===!0),m.style.pointerEvents=v.entity?"":"none",v.entity&&ee(m,n,e.host,v.entity,Da),r.ariaLabel!==h&&(r.ariaLabel=h),ee(r,n,e.host,x,t),Os(i,e,t,n);let E=ue(t),L=pe(n,t,E);p.classList.toggle("on-icon",!o.hidden),p.replaceChildren(...L?[L]:[]),we(a,n,t,E)}var rn=new WeakMap,Ie={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},on=new Set(["off","standby"]),Ga=new Set(["switch","light","input_boolean","fan","remote"]),Ha={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},Ws=`
:host {display:block;min-width:0;-webkit-tap-highlight-color:transparent}
:host([hidden]),[hidden] {display:none!important}
* {box-sizing:border-box}
.carousel {container-type:inline-size;display:flex;align-items:center;gap:3px;height:52px;color:var(--primary-text-color);font-family:${O.fontFamily}}
.rail {display:flex;gap:7px;min-width:0;flex:1;height:52px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;scroll-snap-type:x mandatory;overscroll-behavior-inline:contain}
.rail::-webkit-scrollbar {display:none}
.activity,.empty {height:52px;min-width:0;display:flex;gap:5px;align-items:center;padding:2px 6px;border-radius:${O.radius};background:${O.background};border:${O.border};box-shadow:${O.shadow};scroll-snap-align:start}
.rail>.activity {flex:0 0 auto;width:max-content;max-width:100%}
@media (hover:hover) {
  .activity:hover {
    --activity-hover-tint:color-mix(in srgb,currentColor calc(${O.hoverOpacity}*100%),transparent);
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
.rail {border-radius:${O.radius}}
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
`;function sn(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function Ue(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function Bs(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(Ga.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&Ue(t,Ie.volume)?"volume":["tv","projector"].includes(i)&&Ue(t,Ie.turn_on|Ie.turn_off)?"power":Ue(t,Ie.play|Ie.pause)?"play_pause":Ue(t,Ie.volume)?"volume":Ue(t,Ie.turn_on|Ie.turn_off)?"power":"none"}function Ja(e,t,n){if(!sn(t))return;let i=e.entity.split(".")[0],a=on.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(Ga.has(i)||i==="media_player"&&Ue(t,Ie[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&Ue(t,Ie.volume))return"media_player.volume_set";if(n==="play_pause"){let r=At(t.state);if(Ue(t,r?Ie.pause:Ie.play))return r?"media_player.media_pause":"media_player.media_play"}}}function Xa(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!sn(t)||on.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:Bt(t)}function Rs(e,t,n,i,a=Xa(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return qe(e,t.secondary,t.entity).text;if(!sn(n))return _e(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!on.has(n.state)&&r.media_title?a?r.media_title+" · "+Re(a.position):r.media_title:_e(e,t.entity)}function Ya(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=Xa(n,i,a);r?.ticking?e.stopPlayback??=Rt(e.el,()=>Ya(e)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null);let o=Rs(t,n,i,a,null),s=r?" · "+Re(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),d=" · "+Re(c);e.clock.dataset.reserve!==d&&(e.clock.dataset.reserve=d)}T(e.detailLabel,o),T(e.clockValue,s);let l=[e.name.textContent,o+s].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}var ni=e=>e==null||e==="none"||e.action==="none";function Ka(e,t){let{current:n,host:i}=e,a=Ja(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),ge(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function Ds(e){let t=f("article","activity"),n=f("button","main"),i=f("span","art"),a=f("span","copy"),r=f("span","name"),o=f("span","detail"),s=f("span","detail-label",o),l=f("span","detail-clock",o),c=f("span","clock-value",l);a.append(r,o),n.append(i,a);let d=f("button","command"),m=J("mdi:power");d.append(m);let g=f("label","volume"),p=f("input","level"),x=f("output","percentage");p.type="range",p.min=0,p.max=100,p.step=1,x.setAttribute("aria-hidden","true"),g.append(p,x),t.append(n,d,g);let b={el:t,host:e,main:n,art:i,name:r,detail:o,detailLabel:s,clock:l,clockValue:c,command:d,glyph:m,volume:g,input:p,output:x};d.addEventListener("click",()=>Ka(b)),p.addEventListener("pointerdown",()=>{clearTimeout(b.reconcile),b.dragging=!0});for(let h of["pointerup","pointercancel","lostpointercapture","blur"])p.addEventListener(h,()=>{b.dragging=!1});return p.addEventListener("input",()=>{x.textContent=p.value+" %"}),p.addEventListener("change",()=>{Ka(b,Number(p.value)),clearTimeout(b.reconcile),b.reconcile=setTimeout(()=>{!b.dragging&&b.el.isConnected&&b.serverLevel!=null&&(p.value=String(b.serverLevel),x.textContent=b.serverLevel+" %")},2e3)}),b}function Vs(e,t,n,i,a){let r=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&r&&r.connection===i.connection&&it(r,i)&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(g=>r.states?.[g]===i.states?.[g])&&e.alertSensors.every(g=>r.states?.[g]===i.states?.[g]))return;let s=i.states?.[t.entity],l=Bs(t,s);e.current={hass:i,item:t,entity:s,mode:l};let c=t.name??s?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,Ya(e),e.main.disabled=t.tap_action!=null&&ni(t.tap_action)&&ni(t.hold_action)&&ni(t.double_tap_action),ee(e.main,i,e.host,t.entity,t),Ce(e.art,i,t.entity,t),o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:_t(n.alert_manager,t.alert_manager)},e.alertSensors=Ft(e.policy),e.ids=ue(t));let d=e.alertSensors.map(g=>i.states?.[g]);if(o||e.lang!==a||d.some((g,p)=>e.sources[p]!==g)){let g=pe(i,e.policy,e.ids);e.badge?.remove(),g&&e.art.append(g),e.badge=g,e.sources=d,e.lang=a,we(e.el,i,e.policy,e.ids)}let m=Ja(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let g=At(s?.state),p=sn(s)&&!on.has(s.state);e.glyph.icon=l==="power"?"mdi:power":g?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!m;let x=l==="power"?a[p?5:4]:a[g?7:6];e.command.title=x+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(p)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let g=s?.attributes?.volume_level,p=typeof g=="number"&&Number.isFinite(g),x=p?Math.round(Math.max(0,Math.min(1,g))*100):null;e.input.disabled=!m||!p,e.input.setAttribute("aria-label",a[8]+" · "+c);let b=x!==e.serverLevel;e.serverLevel=x,!e.dragging&&b&&(e.input.value=String(x??0),e.output.textContent=p?x+" %":"—")}}function ii(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function Ua(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),o=t>0?r.find(s=>s>1):r.findLast(s=>s<-1);n.scrollBy({left:(o??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Hs(e){let t=document.createElement("style");t.textContent=Ws;let n=f("div","carousel"),i=f("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=f("button","step"),r=f("button","step"),o=f("div","empty");a.append(J("mdi:chevron-left")),r.append(J("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,o),e.replaceChildren(t,n);let s={root:e,frame:n,rail:i,prev:a,next:r,empty:o,rows:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),s.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",s.onTab,!0),a.addEventListener("click",()=>Ua(s,-1)),r.addEventListener("click",()=>Ua(s,1)),i.addEventListener("scroll",()=>ii(s),{passive:!0}),s.observer=new ResizeObserver(()=>{s.navigationFrame=requestAnimationFrame(()=>ii(s))}),s.observer.observe(i),rn.set(e,s),s}function Za(e){let t=rn.get(e);if(t){rn.delete(e),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0);for(let n of t.rows.values())clearTimeout(n.reconcile),n.stopPlayback?.();Ze(t,!0)}}function Qa(e,t,n){let i=rn.get(e)??Hs(e),a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=Ha[a]??Ha.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let o=new Map;for(let[c,d]of(t.items??[]).entries())typeof d?.entity=="string"&&Ne(n,d.visibility,d.entity)&&o.set(c,d);for(let[c,d]of i.rows)o.has(c)||(clearTimeout(d.reconcile),d.stopPlayback?.(),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let s=null;for(let[c,d]of o){let m=i.rows.get(c);m||(m=Ds(e.host),m.el.dataset.pinIndex=String(c+1),i.rows.set(c,m),i.observer.observe(m.el),i.rail.insertBefore(m.el,s?s.nextElementSibling:i.rail.firstElementChild)),Vs(m,d,t,n,r),s=m.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=r[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;Ze(i,!l),ii(i)}var Ks=new Set(["color","icon_color","background","icon"]);function er(e,t,n){if(!e?.states||!n&&!e.entity)return null;let i=new Map;for(let[a,r]of Object.entries(e.states)){if(!r||typeof r!="object")continue;let o=Object.entries(r).filter(([s,l])=>Ks.has(s)&&typeof l=="string");o.length&&i.set(a,Object.fromEntries(o))}return i.size?{entity:e.entity||n,path:t,states:i}:null}function tr(e,t){let n=!1;for(let i of e){let a=t.states[i.entity]?.state??"unknown",r=i.states.get(a);r!==i.selected&&(i.selected=r,n=!0)}return n}function nr(e,t){for(let{path:n,selected:i}of t)i&&Object.assign(n.reduce((a,r)=>a[r],e),i)}var ir=new WeakMap,ln=new WeakMap,Us=6e4,Gs=1024,Js=new Set(["tap_action","hold_action","double_tap_action","pause_action","resume_action","stop_action","visibility","alert_manager","pin","reactions"]),Xs=e=>typeof e=="string"&&/{[{%#]/.test(e);function rr(e,t){let n=Ve(e)==="flow",i=[];function a(r,o,s){if(Xs(r))i.push({path:o,template:r,entity:s});else if(r&&typeof r=="object"){let l=n&&o.at(-2)==="slots"?r.primary:null,c=typeof l=="string"&&l.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],d=r.entity||c||s;if(t&&r.state_styles){let m=er(r.state_styles,o,d);m&&t.push(m)}for(let[m,g]of Object.entries(r))m!=="entity"&&m!=="state_styles"&&!Js.has(m)&&a(g,[...o,m],d)}}return a(e,[],e.entity),i}function ar(e,t,n,i=""){let a=ir.get(e);a||ir.set(e,a=new Map);let r=JSON.stringify([t.template,t.entity||"",i]),o=a.get(r);if(!o){let s=ln.get(e)?.get(r);ln.get(e)?.delete(r),o={listeners:new Set,value:s?.expires>Date.now()?s.value:""},a.set(r,o);let l={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(l.variables={entity:t.entity,config:{entity:t.entity}}),o.subscription=Promise.resolve().then(()=>e.subscribeMessage(c=>{if(!o.listeners.size)return;o.received=!c.error;let d=c.error?"":c.result??"";if(d!==o.value){o.value=d;for(let m of o.listeners)m(d)}},l)).catch(()=>{})}return o.listeners.add(n),(o.received||o.value!=="")&&n(o.value),()=>{if(o.listeners.delete(n),!o.listeners.size){if(a.delete(r),o.received){let s=ln.get(e);s||ln.set(e,s=new Map),s.set(r,{value:o.value,expires:Date.now()+Us}),s.size>Gs&&s.delete(s.keys().next().value)}o.subscription.then(s=>s?.()).catch(()=>{})}}}function or(e,t,n,i,a){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),o=[],s=[];for(let l of t){let c=l.path.slice(0,-1).reduce((x,b)=>x[b],r),d=l.path.at(-1),m=[...new Set(Array.from(l.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),x=>x[1]||x[2]))],g=["secondary","value_secondary"].includes(d)&&m.length===1;if(c[d]=g?{text:"",entity:m[0]}:"",!n?.subscribeMessage)continue;let p=x=>{(g?c[d].text:c[d])!==x&&(c[d]=g?{text:x,entity:m[0]}:x,i())};if(/\b(?:rounded|with_unit)\s*=\s*(?:true|True)\b/.test(l.template)){let x=ue({entity:l.entity,template:l.template}),b,h,v=w=>{let _=JSON.stringify(x.map(C=>w?.[C]?.display_precision));b!==_&&(b=_,h?.(),h=ar(n,l,p,_))};v(a),s.push(v),o.push(()=>h())}else o.push(ar(n,l,p))}return{config:r,refreshPrecision:s.length?l=>s.forEach(c=>c(l)):void 0,dispose(){for(let l of o)l()}}}var sr=`
:host {display:block;min-width:0}
*,*::before,*::after {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --surface:${O.background};
  display:block;color:var(--primary-text-color);background:none;border:0;box-shadow:none;
  font-family:${O.fontFamily};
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
${at}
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
  --radius:${O.radius};--rim:color-mix(in srgb,var(--surface) 90%,#fff);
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
.tile-buttons .item { height:48px;min-width:48px;border-radius:${O.radius} }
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

`;var cn=new WeakMap,ai=new WeakMap,lr={action:"none"},cr={action:"more-info"};function Ys(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function Zs(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function Qs(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[o,s]of e.entries()){let l=Zs(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return o;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=o)}return r}function oi(e){return((Ve(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?cr:lr)}))}function el(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function ri(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=t.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,a+o+12-l)}let r=ai.get(t);if(!r&&i){let o=f("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:o,bars:new Map},ai.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),ai.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function dr(e){if(!e.visible)return;let t=Qs(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function tl(e){let t=()=>dr(e),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,t);let{panel:i,page:a}=el(e.root.host);e.page=a;let r=()=>{if(i){let o=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",o.left+"px"),e.card.style.setProperty("--panel-width",o.width+"px")}ri(e)};e.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,t);a&&window.removeEventListener("resize",r),e.floating=!1,ri(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function nl(e,t,n){let i=f("style");i.textContent=sr;let a=t==="navigation",r=f("ha-card",a?"structure-nav":"structure-header"),o=f(a?"nav":"div",a?"":n,r),s={root:e,card:r,frame:o,rows:[],layout:t,variant:n};if(!a){let l=f(n==="section"?"h2":"h1","heading",o);s.heading=f("button","",l),s.headingArt=f("span","glyph",s.heading),s.headingText=f("span","label",s.heading),s.headingAlert=f("span","status",s.heading)}return s.group=f("div","group",o),a&&(s.empty=f("span","empty",o)),e.replaceChildren(i,r),cn.set(e,s),a&&tl(s),s}function il(e){let t=f("button","item",e.group),n=f("span","glyph",t),i=f("span","caption",t),a=f("span","status",t);return{control:t,art:n,caption:i,badge:a}}function al(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=Ke(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function ur(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,o=i.show_icon!==!1&&!!(r||n);e.hidden=!o,o&&Ce(e,t,n,{icon:r})}function pr(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&pe(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function rl(e,t,n,i,a){let{hass:r,root:o,config:s}=e,l=n.entity,c=r.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";al(e,t,d),t.item=n,t.control.dataset.pinIndex=String(a+1);let m=t.selector?.el||t.control;m.dataset.classes=n.css_class||"",n.feedback_color?m.style.setProperty("--feedback-color",X(n.feedback_color)):m.style.removeProperty("--feedback-color");for(let h of["start","end"]){let v=n["badge_"+h];v!==void 0&&String(v).trim()?m.setAttribute("data-badge-"+h,String(v).trim()):m.removeAttribute("data-badge-"+h),m.style.setProperty("--badge-"+h,X(n["badge_"+h+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let h=Date.parse(r.states?.[n.feedback_entity]?.state),v=h+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let w=Number.isFinite(h)&&h<=Date.now()&&v>0;m.toggleAttribute("data-feedback",w),w&&(t.feedbackTimer=setTimeout(()=>m.removeAttribute("data-feedback"),v))}else m.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let g=n.name??c?.attributes?.friendly_name??"",p=n.show_state||n.attribute||d?He(r,l,n):"",x=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?g:"",p].filter(Boolean).join(" · ");T(t.caption,x),t.caption.hidden=!x;let b=[g||(i?n.tap_action?.navigation_path:l)||"",p].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",b),t.control.title=b,ur(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),d&&t.selector.update(r,l,b),!i){Le(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let h=n.color_thresholds?t.art.style.color:X(n.background||n.color,"");m.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:h?`color-mix(in srgb, ${h} 16%, var(--surface))`:"",m.style.opacity=n.opacity==null?"":String(Ys(n.opacity,1,0,1))}d||(ee(t.control,r,o.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),pr(t.badge,r,_t(s.alert_manager,n.alert_manager),l)}function ol(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=oi(n),e.itemsConfig=n);let r=e.items,o=[];for(r.forEach((s,l)=>{let c=e.rows[l]??(e.rows[l]=il(e)),d=Ne(t,s.visibility,s.entity||n.entity);d&&rl(e,c,s,a,l),(c.selector?.el||c.control).hidden=!d,d&&o.push({...s,index:l})});e.rows.length>r.length;){let s=e.rows.pop();clearTimeout(s.feedbackTimer),(s.selector?.el||s.control).remove()}if(e.group.hidden=!o.length,e.visible=o,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let s=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",s),i.hidden=!o.length&&!s,e.empty.hidden=!!o.length,!o.length&&s&&T(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let l=!s&&!i.hidden;e.floating!==l&&(e.floating=l,ri(e)),dr(e)}else{let s=n.entity,l=n.name??t.states?.[s]?.attributes?.friendly_name??s??"";T(e.headingText,String(l)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(l)),ur(e.headingArt,t,s,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.dim_unavailable_icon||n.icon_opacity_unavailable!=null)&&Le(e.headingArt,{...n,show_background:!1},t,s);let c=n.tap_action??(s?cr:lr);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,ee(e.heading,t,e.root.host,s,{...n,tap_action:c}),pr(e.headingAlert,t,n.alert_manager,s)}}function mr(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=cn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(dn(e),r=nl(e,i,a)),r.config=t,r.hass=n,ol(r)}var gr=(e,t,n)=>mr(e,t,n,"header"),hr=(e,t,n)=>mr(e,t,n,"navigation");function dn(e){let t=cn.get(e);if(t){cn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect()}}var un=new Map,si=36e5,sl=24*si;function Et(e,t,n=0){let i=un.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},un.size>=32&&un.clear(),un.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),d=m=>Number(c.find(g=>g.type===m).value);return Date.UTC(d("year"),d("month")-1,d("day"))},r=a(e)+n*sl;if(i.dates.has(r))return i.dates.get(r);let o=(r-36*si)/1e3,s=(r+36*si)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);a(l*1e3)<r?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,s*1e3),s*1e3}var fr=new WeakMap;function br(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=Et(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=fr.get(o);s||fr.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let d={at:i,pending:!0},m={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>e.callWS(m)).then(g=>{let p=new Map;for(let x of a){let b=null;for(let h of Array.isArray(g?.[x])?g[x]:[]){let v=new Date(h.start).getTime();v>=r&&v<i&&Number.isFinite(h.change)&&(b=(b??0)+h.change)}p.set(x,b)}return p}).catch(()=>null).finally(()=>{d.pending=!1}),s.set(l,d),d.promise}function li(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function bt(e){if(!e)return null;let t=li(e.statistic_ids),n=li(e.subtract_statistic_ids??[]),i=li(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:o,factor:e.negate===!0?-r:r}}function ci(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var xr=`
:host {display:block;min-width:0;container-type:inline-size}
* {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --radius:${O.radius};
  --surface:${O.background};
  --ink:var(--primary-text-color,#202124);
  --muted:var(--secondary-text-color,#72777c);
  --control-surface:var(--signature-control-background,color-mix(in srgb,var(--ink) 6%,var(--surface)));
  --art:var(--signature-illustration-size,80px);
  display:grid;position:relative;min-width:0;isolation:isolate;color:var(--ink);
  background:var(--surface);border:${O.border};
  border-radius:var(--radius);box-shadow:${O.shadow};
  font-family:${O.fontFamily};
}
button,select,input {font:inherit;color:inherit}
button {border:0;background:transparent;padding:0;cursor:pointer;touch-action:manipulation}
button:focus-visible,select:focus-visible,input:focus-visible {outline:2px solid var(--primary-color,#2196f3);outline-offset:-2px}
.surface {position:absolute;inset:0;border-radius:max(0px,calc(var(--radius) - 1px));width:100%;height:100%;z-index:0}
@media (hover:hover){ha-card:not(.no-hover) .surface:hover {background:color-mix(in srgb,var(--ink) calc(100% * ${O.hoverOpacity}),transparent)}}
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
${at}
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

`;var yr=()=>dt+`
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
`;var Lt=new WeakMap,wr=/\*\*(.+?)\*\*/g,et={action:"more-info"},De={action:"none"},di=e=>e===!0||e==="true",_r=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),ui=e=>e==="tv"||e==="amplifier",pn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function yt(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,ee(e,t.hass,t.root.host,n,{...i,tap_action:r||De})}function kr(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:zr(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function vt(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var ll=Object.keys(Je);function zr(e){return ll.find(t=>vt(e,Je[t]))}function cl(e,t){let n=kr(e),i=n.filter(m=>Ne(t,m.visibility,m.entity)),a=!!(e.illustration||e.image);function r(m){let g=Je[m],p=i.find(b=>vt(b,g)),x=p?.entity;return x&&p?.show_state!==!1?{...p,entity:x,label:"",cls:g}:null}let o=r("temperature_entity"),s=a?null:r("humidity_entity"),l=n.some(m=>vt(m,"room-temperature")),d=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:d?[d]:[o,s].filter(Boolean),buttons:i.filter(m=>!zr(m))}}function dl(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||di(a.enabled))&&Ne(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function ul(e,t){let n=e.states[t.entity],i=n?.attributes||{};if(ui(t.media_layout)){let c=!!n&&(!_r(n.state)||t.media_layout==="amplifier"&&n.state==="idle"),d=t.media_layout==="tv"&&c&&(i.media_title||i.media_channel||i.app_name||qe(e,t.secondary,t.entity).text),m=c&&(t.state||d||i.source);return{active:c,title:m||_e(e,t.entity),detail:""}}let a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||_e(e,t.entity)),o=[a&&(i.media_artist||i.media_series_title),a&&t.media_layout==="adaptive"&&i.media_album_name,i.source,qe(e,t.secondary,t.entity).text],s=new Set([String(r).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||s.has(d)?!1:(s.add(d),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function pl(e){let t=f("style");t.textContent=xr;let n=f("ha-card"),i=f("button","surface",n),a=f("div","body",n),r=f("div","header",a),o=f("div","glyph",r),s=f("div","heading-text",r),l=f("div","name",s),c=f("span","subtitle",s),d=f("span","title-detail",r),m=f("div","metrics",a),g=f("button","detail",a),p=f("div","art",a),x=f("div","art-inner",p),b=f("button","art-trigger",p),h=f("div","badges",r),v=f("div","alert",a),w=f("div","footer",n),_=f("div","commands",w),C=f("div","native",w),A=f("div","progress",n),S=f("span","elapsed",A),M=f("progress","",A),u=f("span","total",A),N={root:e,style:t,card:n,surface:i,body:a,header:r,glyph:o,headingText:s,name:l,subtitle:c,titleDetail:d,metrics:m,detail:g,artwork:p,artInner:x,artButton:b,badges:h,alert:v,footer:w,commands:_,native:C,progress:A,elapsed:S,bar:M,total:u,rows:new Map,subs:new Map};return e.replaceChildren(t,n),Lt.set(e,N),N}function Ar(e,t,n,i){let a=Lt.get(e);(!a||a.card.parentNode!==e)&&(mn(e),a=pl(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",X(t.color));let o=X(t.border_color,"");r.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";di(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",s||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=ue(t),c=pe(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),we(r,n,t,l),yt(a.surface,a,t.entity,t,pn(t.entity)?et:De),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function Sr(e,t,n,i){let{config:a,hass:r}=e;T(e.name,t),T(e.subtitle,i),e.subtitle.hidden=!i,e.headingText.classList.toggle("has-subtitle",!!i),e.headingText.classList.toggle("inline-subtitle",!!i&&a.subtitle_position==="inline"),T(e.titleDetail,a.title_detail??""),e.titleDetail.hidden=!a.title_detail,e.glyph.hidden=!n,n&&(Ce(e.glyph,r,a.entity,{icon:a.icon}),Le(e.glyph,a,r,a.entity)),e.header.hidden=!t&&!i&&!n&&e.badges.hidden}function Cr(e,t,n){let{hass:i,config:a}=e;if(n){let s=Ce(e.artInner,i,a.entity,t);n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=V(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function ml(e){let t=f("div","metric"),n=f("div","label",t),i=f("button","value",t),a=f("span","metric-icon",i),r=e.cls==="room-temperature"?f("span","temperature-reading",i):i,o=f("span","number",r),s=f("span","unit",r),l=f("button","detail",t),c=f("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:o,unit:s,detail:l,inline:c}}function gl(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function vr(e,t,n){if(n===null)return{value:"—",unit:""};let[i,a]=t.statistic_ids??[],r=!a&&!t.subtract_statistic_ids?.length&&(t.operation??"sum")==="sum"&&(t.factor??1)===1;return{value:Ae(e,n,r?i:void 0,2),unit:t.unit||""}}function xt(e,t,n,i){let{hass:a}=t,r;n.statistics?r=vr(a,n.statistics,ci(bt(n.statistics),i)):r=n.state!=null?gl(n.state,n.unit):ye(a,n.entity,n.attribute);let o=n.unit??r.unit,s=o;if(n.cls==="room-temperature"){let d=r.text??n.state;o&&(s=typeof d=="string"&&d.startsWith(r.value)&&d.endsWith(o)?d.slice(r.value.length):" "+o),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}T(e.number,r.value),T(e.unit,s),e.unit.hidden=!s;let l=n.tap_action??(pn(n.entity)?et:De);yt(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(pn(n.entity)?et:De)},l),e.value.setAttribute("aria-label",[n.label,r.value,o].filter(Boolean).join(" "));let c=qe(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=vr(a,n.secondary_statistics,ci(bt(n.secondary_statistics),e.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}Ye(e.detail,c.text,t.config.secondary_bold,wr),e.detail.hidden=!c.text,yt(e.detail,t,c.entity||n.entity,{},c.entity?et:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function pi(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),T(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(J(n.icon))),Le(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,xt(e,t,n,null);return}let a=bt(n.statistics),r=bt(n.secondary_statistics);if(!a){e.request=null,xt(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:a.ids,c=Date.now(),d;try{d=Et(c,o)}catch{e.request=null,xt(e,t,n,null);return}let m=JSON.stringify([i.user?.id,o,d,l]),g=i.connection||i;if((e.statisticsKey!==m||e.connection!==g)&&(e.statisticsKey=m,e.connection=g,e.changes=null,e.request=null),!t.statisticsVisible||document.hidden){xt(e,t,n,e.changes);return}let p=br(i,l,o,c);e.request!==p&&(e.request=p,p.then(x=>{if(!(e.request!==p||!e.el.isConnected||Lt.get(t.root)!==t)){if(Et(Date.now(),o)!==d){pi(e,t,e.item);return}e.changes=x,xt(e,t,e.item,x)}})),xt(e,t,n,e.changes)}function hl(e){let t=[...e.rows.values()].some(i=>bt(i.item?.statistics));if(t===!!e.refreshStatistics)return;if(!t){Mr(e);return}e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!(!e.statisticsVisible||document.hidden)){for(let i of e.rows.values())i.item.statistics&&pi(i,e,i.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics);let n=new IntersectionObserver(i=>{if(e.statisticsObserver!==n)return;let{intersectionRect:a}=i.at(-1),r=a.width>0&&a.height>0;e.statisticsVisible!==r&&(e.statisticsVisible=r,e.refreshStatistics())},{threshold:Number.EPSILON});e.statisticsObserver=n,n.observe(e.card)}function Mr(e){clearTimeout(e.statisticsTimer),e.statisticsObserver?.disconnect(),e.statisticsObserver=null,e.statisticsVisible=!1,e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function Er(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function Lr(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let o=e.rows.get(r);o||e.rows.set(r,o=ml(i)),Er(e.metrics,o.el,a),pi(o,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));hl(e),e.metrics.hidden=t.length===0}function fl(e,t){let n=t.type==="select";if(n)return{...Ke(e.root.host),selector:n};let i=f("button","sub"),a=f("span","glyph",i),r=f("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function bl(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],o=n.name??r?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",o||"Commande"),a.title=o,e.selector){e.update(i,n.entity,o,s,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!_r(r.state):di(n.active),c=n.type==="badge"||vt(n,"room-status"),d=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",d),d==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let m=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&m.push(o),!c&&(n.show_state||n.attribute)&&m.push(He(i,n.entity,n)),T(e.caption,m.join(" ")),e.caption.hidden=!m.length,e.glyph.hidden=n.show_icon===!1,Ce(e.glyph,i,n.entity,{icon:n.icon});let g=l&&r?.attributes?.rgb_color,p=Array.isArray(g)&&g.length===3&&g.every(Number.isFinite)?"rgb("+g.join(",")+")":void 0,x=n.color||p||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",X(x)),Le(e.glyph,{...n,color:x,show_background:!c&&n.show_background!==!1},i,n.entity);let b=t.card.classList.contains("room")&&n.entity?.startsWith("light.")&&r?.state==="on";It(e.glyph,b&&!!p,i.themes?.darkMode,n.icon_outline_color);let h=d==="switch"?{action:"toggle"}:pn(n.entity)?et:De;yt(a,t,n.entity,n,h),s&&(a.disabled=!0),a.dataset.disabled=String(s),s&&ee(a,i,t.root.host,n.entity,{tap_action:De,hold_action:De,double_tap_action:De})}function Nr(e,t,n){let i=new Set,a=new Map;for(let r of t){let o=n(r,a);if(!o)continue;let s=r.index;i.add(s);let l=e.subs.get(s),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=fl(e,r),e.subs.set(s,l));let d=a.get(o)||0;Er(o,l.el,d),bl(l,e,r),a.set(o,d+1)}for(let[r,o]of e.subs)i.has(r)||(o.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function Pr(e,t){let n=e.config,i=t&&(n.media_layout==="adaptive"||ui(n.media_layout)),a=t?JSON.stringify([n.entity,n.hide,i]):"",r=n.hide;n.media_layout==="tv"&&(r={...r,volume_button:!0}),n.media_layout==="amplifier"&&(r={...r,previous_button:!0,play_pause_button:!0,next_button:!0,volume_button:!e.mediaActive||r?.volume_button});let o={entity:n.entity,controls:"media",hide:r,adaptiveMedia:i,mediaActive:e.mediaActive};e.controlKey!==a&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=a,i&&!e.hasMediaStyles&&(e.style.textContent+=yr(),e.hasMediaStyles=!0),t&&(e.nativeControls=Vt(e.native,o,e.root.host))),e.nativeControls?.update(e.hass,o),t||(e.native.hidden=!0)}function mi(e,t){let n=e.config,a=t&&["aligned","adaptive"].includes(n.media_layout)&&n.media_progress===!0&&e.mediaActive?Bt(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,o=t?null:V(n.progress?.value);e.progress.hidden=!r&&o===null,e.elapsed.hidden=e.total.hidden=!r,r?(T(e.elapsed,Re(r.position)),T(e.total,Re(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",Re(r.position)+" / "+Re(r.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=X(n.progress?.color,"var(--accent)"),r?.ticking?e.stopPlayback??=Rt(e.progress,()=>mi(e,!0)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null)}function Tr(e,t,n){let i=Ar(e,t,n,"room"),a=cl(t,n),r=Math.max(1,Math.min(6,Math.round(V(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),Cr(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,Lr(i,a.metrics);let o=qe(n,t.secondary,t.entity);Ye(i.detail,o.text,t.secondary_bold,wr),i.detail.hidden=!o.text,yt(i.detail,i,o.entity,{},o.entity?et:De);let s=t.room_measures_position==="header"&&!a.illustrated&&!o.text&&!a.metrics.some(m=>m.cls==="state");i.metrics.classList.toggle("in-header",s),i.header.classList.toggle("with-metrics",s);let l=Nr(i,a.buttons,m=>m.type==="badge"||vt(m,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(s?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(o.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,Sr(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),Pr(i,!1),mi(i,!1)}function jr(e,t,n){let i=Ar(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&t.variant==="strip"?"strip":"classic";i.card.classList.add(r),i.card.classList.toggle("room-banner",!a&&t.variant==="room_header"),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(a){let p=ui(t.media_layout),x=p||["expanded","aligned","adaptive"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(x),p&&i.card.classList.add("adaptive");let b=ul(n,t);i.mediaActive=b.active;let h=p||x==="adaptive"&&!b.active;i.card.classList.toggle("media-idle",h);let v=n.states[t.entity]?.attributes.entity_picture,w=x==="classic"||b.active&&x!=="amplifier";if(p||!w){let A=typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},S=p?t.icon||(x==="tv"?"mdi:television":"mdi:amplifier"):"mdi:speaker";o={...t,icon:S,illustration:{...A,media_artwork:w&&A?.media_artwork!==!1}}}else x==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}});let _=w&&o.illustration?.media_artwork===!0&&typeof v=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(v)&&!/[\x00-\x1f\x7f]/.test(v)?v:"";i.card.classList.toggle("art-tint",!!_&&x!=="adaptive"&&!p),i.card.style.setProperty("--media-image",_?"url("+JSON.stringify(_)+")":"none");let C=h?[b.title||_e(n,t.entity),b.detail].filter(Boolean).join(" · "):b.title;s=[{entity:t.entity,state:C,secondary:h?"":b.detail,tap_action:t.value_tap_action,slot:1}]}else s=dl(t,n);let l=!!(o.illustration||o.image);Cr(i,o,r!=="strip"&&l),i.artButton.hidden=!0,Lr(i,s);let c=kr(t).filter(p=>Ne(n,p.visibility,p.entity)),d=a&&c.find(p=>vt(p,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),yt(i.artButton,i,d.entity,d,et)):delete i.artButton.dataset.pinIndex,Nr(i,c,(p,x)=>p===d&&!i.artwork.hidden?null:p.type==="badge"?i.badges:(x.get(i.commands)||0)<3?i.commands:null);let m=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",g=!a&&r==="classic"&&t.variant!=="room_header"?t.subtitle:void 0;Sr(i,t.title||(r==="classic"?m:""),!1,g),a&&t.media_layout==="amplifier"&&t.media_short_name&&i.name.textContent?(i.shortName??=f("div","name short-name",i.headingText),T(i.shortName,t.media_short_name)):i.shortName&&(i.shortName.remove(),i.shortName=null),Pr(i,a),mi(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function mn(e){let t=Lt.get(e);if(t){Lt.delete(e),Mr(t);for(let n of t.rows.values())n.request=null;t.stopPlayback?.(),t.nativeControls?.dispose()}}function K(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function de(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function R(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&K(i,"class",t),i}function gn(e,t){let n=R("style");n.textContent=t;let i=R("ha-card");return e.replaceChildren(n,i),i}function hn(e,t,n){let i=new Set(ue(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let a=[...i],r=pe(t,n,a);r?(e.badge||(e.badge=R("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),we(e.host,t,n,a)}var fn=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en";var qr=`
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --sw-surface: ${O.background};
  --sw-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --sw-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--sw-surface)));
  --sw-sun: var(--weather-icon-sun-color,#e7ad14);
  --sw-cloud: var(--weather-icon-cloud-back-color,#8c959d);
  --sw-rain: var(--weather-icon-rain-color,#269bbd);
  --sw-cool: var(--signature-weather-cool-color,#8bc3d2);
  --sw-warm: var(--signature-weather-warm-color,#e9ac70);
  font-family: ${O.fontFamily};
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: ${O.radius};
  border: ${O.border};
  box-shadow: ${O.shadow};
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
`;var bn=new WeakMap,gi=e=>e&&!["unknown","unavailable"].includes(e.state);function xl(e,t,n,i,a,r=a(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=o:a(c.date)>=r)).sort((c,d)=>c.date-d.date).slice(0,n),l=s.flatMap(c=>[V(c.temperature),V(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function yl(e){let t=gn(e,qr),n=R("div","sw-canvas"),i=R("div","sw-clock"),a=R("time"),r=R("span");i.append(a,r),i.hidden=!0;let o=R("div","sw-current"),s=R("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=R("div"),c=R("div","sw-name"),d=R("div","sw-condition");l.append(c,d);let m=R("button","sw-current-temperature");m.type="button";let g=R("span"),p=R("span","sw-current-unit");m.append(g,p),o.append(s,l,m);let x=R("div","sw-current-metrics"),b=R("div","sw-toolbar"),h=R("div","sw-tabs");K(h,"role","group"),b.appendChild(h);let v=R("div","sw-forecast"),w=R("div","sw-status");K(w,"role","status");let _=R("div","sw-message"),C=R("ha-icon"),A=R("span");K(_,"role","status"),K(C,"aria-hidden","true"),_.append(C,A),_.hidden=!0;let S=R("div","sw-detail");K(S,"aria-live","polite");let M=R("span","sw-detail-title");S.appendChild(M),n.append(i,o,x,b,v,w,_,S),t.appendChild(n);let u={host:t,canvas:n,current:o,currentIcon:s,name:c,condition:d,temperature:m,temperatureValue:g,temperatureUnit:p,metrics:x,toolbar:b,tabs:h,forecast:v,status:w,detail:S,detailTitle:M,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};u.moreInfo=(P,k)=>{P.stopPropagation(),k&&ge(u.hass,e.host,k,{action:"more-info"},P.currentTarget)},m.addEventListener("click",P=>u.moreInfo(P,u.temperatureEntity)),u.stopSubscription=()=>{let P=u.subscription;P&&(P.active=!1,P.unsubscribe&&Promise.resolve(P.unsubscribe()).catch(()=>{}),u.subscription=null)},u.dispose=()=>{u.disposed=!0,u.stopSubscription(),u.connection?.removeEventListener?.("ready",u.retryForecast),clearTimeout(u.clockTimer),document.removeEventListener("visibilitychange",u.visibility),t.remove()},u.scheduleClock=()=>{if(clearTimeout(u.clockTimer),u.disposed||document.hidden)return;let P=u.layout==="strip"?6e4:36e5;u.clockTimer=setTimeout(()=>{u.render(!0),u.scheduleClock()},P-Date.now()%P+20)},u.visibility=()=>{document.hidden||u.render(!0),u.scheduleClock()},document.addEventListener("visibilitychange",u.visibility),u.retryForecast=()=>{u.phase!=="error"||u.disposed||(u.subscriptionKey=null,u.subscribe(),u.render())},u.subscribe=()=>{u.phase==="error"&&u.weather!==u.failedWeather&&(u.subscriptionKey=null);let P=[u.connection,u.entity,u.period,!!gi(u.weather),u.types.includes(u.period)];if(u.subscriptionKey&&P.every((E,L)=>E===u.subscriptionKey[L]))return;if(u.stopSubscription(),u.subscriptionKey=P,u.phase=gi(u.weather)?u.types.includes(u.period)?"loading":"unsupported":"unavailable",u.phase==="unavailable"?u.forecasts={}:u.phase==="unsupported"&&delete u.forecasts[u.period],u.phase!=="loading"||!u.connection?.subscribeMessage){u.phase==="loading"&&(u.phase="unavailable");return}let k=u.subscription={active:!0};u.connection.subscribeMessage(E=>{!k.active||u.disposed||(u.forecasts[u.period]=Array.isArray(E.forecast)?E.forecast:[],u.recordInputs=null,u.phase="ready",u.render(!0))},{type:"weather/subscribe_forecast",forecast_type:u.period,entity_id:u.entity}).then(E=>{k.active?k.unsubscribe=E:Promise.resolve(E()).catch(()=>{})}).catch(()=>{!k.active||u.disposed||(u.forecasts[u.period]=[],u.failedWeather=u.weather,u.phase="error",u.render(!0))})},u.readCurrent=P=>{let k=u.weather,E=gi(k)?P==="condition"?k.state:k.attributes?.[P]:null,L={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[P],q=k?.attributes?.[L]??(P==="humidity"?"%":"");return{value:P==="condition"?E:V(E),unit:q,entity:u.entity}},u.date=(P,k)=>{let E="date|"+k;return u.formatters.has(E)||u.formatters.set(E,new Intl.DateTimeFormat(k==="key"?"en-CA":u.language,{timeZone:u.timeZone,...k==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:k==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(u.hass.locale?.time_format)?{hourCycle:u.hass.locale.time_format==="12"?"h12":"h23"}:{}}:k==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:k==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),u.formatters.get(E).format(P)},u.conditionName=P=>P?u.hass.localize?.("component.weather.entity_component._.state."+P)||u.labels.conditions[P]||P:u.labels.unavailable;let N={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};u.icon=(P,k)=>{K(P,"icon","mdi:"+(N[k]||"weather-cloudy")),P.style.color=["sunny","partlycloudy","clear-night"].includes(k)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(k)?"var(--sw-rain)":"var(--sw-cloud)"};let y={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return u.render=(P=!1)=>{if(u.disposed)return;let k=new Date,E=u.layout==="strip"&&u.options.message_entity?u.hass.states[u.options.message_entity]?.state?.trim():"",L=E&&E!=="unknown"&&E!=="unavailable"?E:"",q=[zn(u.hass,u.entity),L,u.optionsKey,u.weather,u.language,u.numberFormat,u.timeZone,u.hass.locale?.time_format,u.hass.config?.unit_system?.temperature,u.forecasts[u.period],u.period,u.phase,u.selected,Math.floor(k.getTime()/36e5)];if(!P&&u.inputs&&q.length===u.inputs.length&&q.every((I,D)=>I===u.inputs[D]))return;if(u.inputs=q,n.classList.toggle("message-slot",u.layout==="strip"&&!!u.options.message_entity),_.hidden=!L,de(A,L),L){_.title=L;let D=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(L)?"mdi:cake-variant-outline":"mdi:message-text-outline";C.icon!==D&&(C.icon=D)}i.hidden=u.layout!=="strip",i.hidden||(de(a,u.date(k,"hour")),a.dateTime=k.toISOString(),de(r,u.date(k,"shortdate")));let W=u.layout!=="strip"&&(u.options.show_current??u.layout==="summary");if(u.current.hidden=!W,n.style.height=u.layout==="strip"&&Number.isFinite(u.options.strip_height)?u.options.strip_height+"px":"",K(n,"data-layout",u.layout),K(n,"aria-label",u.options.name||u.configName||u.labels.weather),W){let I=u.readCurrent("temperature"),D=u.readCurrent("condition");de(u.name,u.options.name||u.configName||u.weather?.attributes?.friendly_name||u.labels.weather),de(u.condition,u.conditionName(D.value)),u.icon(u.currentIcon,D.value),de(u.temperatureValue,I.value===null?"—":Ae(u.hass,I.value,I.entity)),de(u.temperatureUnit,I.value===null?"":I.unit),u.temperatureEntity=I.entity,K(u.temperature,"aria-label",u.labels.temperature+" · "+u.temperatureValue.textContent+" "+u.temperatureUnit.textContent)}let oe=new Set(["humidity","wind_speed"]),H=[...oe].join("|");Object.entries(u.metricNodes).forEach(([I,D])=>{D.el.hidden=!W||!oe.has(I)});for(let I of oe){let D=u.metricNodes[I];if(!D){let ne=R("button","sw-metric");ne.type="button";let Y=R("ha-icon");K(Y,"icon","mdi:"+y[I]),K(Y,"aria-hidden","true");let ce=R("span");ne.append(Y,ce),u.metrics.appendChild(ne),D=u.metricNodes[I]={el:ne,value:ce},ne.addEventListener("click",le=>u.moreInfo(le,D.entity))}let B=u.readCurrent(I);D.el.hidden=!W||B.value===null,D.entity=B.entity,de(D.value,typeof B.value=="string"?B.value:(B.value===null?"—":Ae(u.hass,B.value,B.entity))+(B.value===null||!B.unit?"":" "+B.unit)),K(D.el,"aria-label",u.labels[I]+" · "+D.value.textContent),K(D.el,"title",u.labels[I]),u.metricOrder!==H&&u.metrics.appendChild(D.el)}u.metricOrder=H,u.metrics.hidden=!W||!Object.values(u.metricNodes).some(I=>!I.el.hidden);for(let[I,D]of Object.entries(u.tabNodes))D.hidden=u.layout!=="summary"||!u.types.includes(I);for(let I of u.types){if(!u.tabNodes[I]){let B=R("button","sw-tab");B.type="button",u.tabs.appendChild(B),u.tabNodes[I]=B,B.addEventListener("click",ne=>{ne.stopPropagation(),u.period!==I&&(u.period=I,u.selected=0,u.selectedDate=null,u.subscribe(),u.render(!0))})}let D=u.tabNodes[I];de(D,u.labels[I]),K(D,"aria-pressed",u.period===I),D.hidden=u.layout!=="summary"}u.tabs.hidden=u.layout!=="summary"||u.types.length<2,u.toolbar.hidden=u.tabs.hidden,K(u.tabs,"aria-label",u.labels.forecast);let $=u.weather?.attributes?.temperature_unit||u.hass.config?.unit_system?.temperature||"",j=u.date(k,"key"),Z=L?Math.min(u.count,2):u.count,ae=[u.forecasts[u.period],u.period,u.timeZone,Z,Math.floor(k.getTime()/36e5),["loading","ready"].includes(u.phase)];if(!u.recordInputs||ae.some((I,D)=>I!==u.recordInputs[D])){let I=ae[5]?u.forecasts[u.period]||[]:[];u.recordCache=xl(I,u.period,Z,k,D=>u.date(D,"key"),j),u.recordInputs=ae}let{records:G,minimum:se,maximum:ie}=u.recordCache;if(u.selectedDate){let I=G.findIndex(D=>D.datetime===u.selectedDate);u.selected=I<0?0:I}u.selected=Math.min(u.selected,Math.max(0,G.length-1)),u.selectedDate=G[u.selected]?.datetime||null,u.records=G;let U=ie-se;if(G.forEach((I,D)=>{let B=u.entries[D];if(!B){let fe=R("button","sw-entry");fe.type="button";let We=R("span","sw-entry-label"),z=R("ha-icon","sw-entry-icon");K(z,"aria-hidden","true");let F=R("span","sw-high"),te=R("span","sw-low"),Q=R("span","sw-range"),me=R("span","sw-range-fill"),ve=R("span","sw-range-point");K(Q,"aria-hidden","true"),Q.append(me,ve),fe.append(We,z,F,te,Q),u.forecast.appendChild(fe),B=u.entries[D]={el:fe,label:We,icon:z,high:F,low:te,range:Q,fill:me,point:ve},fe.addEventListener("click",Me=>{Me.stopPropagation(),u.selected=D,u.selectedDate=u.records[D]?.datetime,u.render(!0),u.layout==="strip"&&u.moreInfo(Me,u.entity)})}let ne=V(I.temperature),Y=V(I.templow),ce=u.date(I.date,"key")===j?u.labels.today:u.date(I.date,"day"),le=u.period==="hourly"?u.date(I.date,"hour"):ce+(u.period==="twice_daily"?`
`+(I.is_daytime===!1?u.labels.night:u.labels.day):"");de(B.label,le),u.icon(B.icon,I.condition),de(B.high,ne===null?"—":Ae(u.hass,ne,u.entity)+"°"),de(B.low,u.period==="hourly"?"":Y===null?"—":Ae(u.hass,Y,u.entity)+"°"),B.low.hidden=u.period==="hourly"&&u.layout!=="ranges",B.el.hidden=!1;let he=ne!==null&&Y!==null&&ne!==Y;B.fill.hidden=!he,B.point.hidden=he||ne===null,B.fill.style.left=(Math.min(ne??0,Y??0)-se)/U*100+"%",B.fill.style.width=Math.abs((ne??0)-(Y??0))/U*100+"%",B.point.style.left=((ne??0)-se)/U*100+"%",K(B.el,"aria-pressed",D===u.selected),K(B.el,"aria-label",u.date(I.date,"full")+(u.period==="hourly"?" "+u.date(I.date,"hour"):u.period==="twice_daily"?" "+(I.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(I.condition)+" · "+u.labels.maximum+" "+B.high.textContent+(u.period==="hourly"?"":" · "+u.labels.minimum+" "+B.low.textContent)+" "+$)}),u.entries.slice(G.length).forEach(I=>{I.el.hidden=!0}),u.forecast.hidden=!G.length,u.status.hidden=!!G.length,de(u.status,u.labels[u.phase]||u.labels.empty),u.detail.hidden=u.layout==="strip"||u.options.show_details===!1||!G.length,G.length){let I=G[u.selected];de(u.detailTitle,(u.period==="hourly"?u.date(I.date,"hour"):u.date(I.date,"full"))+(u.period==="twice_daily"?" · "+(I.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(I.condition));let D={precipitation_probability:{icon:"water-outline",unit:"%",name:u.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:u.weather?.attributes?.precipitation_unit||"",name:u.labels.precipitation},wind_speed:{icon:"weather-windy",unit:u.weather?.attributes?.wind_speed_unit||"",name:u.labels.wind_speed}};for(let[B,ne]of Object.entries(D)){let Y=u.detailNodes[B];if(!Y){let le=R("span","sw-detail-metric"),he=R("ha-icon"),fe=R("span");K(he,"icon","mdi:"+ne.icon),K(he,"aria-hidden","true"),le.append(he,fe),S.appendChild(le),Y=u.detailNodes[B]={el:le,value:fe}}let ce=V(I[B]);Y.el.hidden=ce===null,de(Y.value,(ce===null?"—":Ae(u.hass,I[B]))+(ce===null||!ne.unit?"":" "+ne.unit)),K(Y.el,"aria-label",ne.name+" · "+Y.value.textContent),K(Y.el,"title",ne.name)}}},u}function Ir(e){bn.get(e)?.dispose(),bn.delete(e)}function $r(e,t,n){let i=bn.get(e),a=!i;i||(i=yl(e),bn.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,V(i.options.count)??(i.layout==="strip"?3:6))));let o=fn(n),s=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[o,s,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=o,i.numberFormat=s,i.timeZone=l;let d=o.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let m=i.options.entity||t.entity,g=n.connection;(i.entity!==m||i.connection!==g)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=m,i.connection=g,i.period=null,g?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[m];let p=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,x])=>p&x).map(([x])=>x),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),hn(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var Fr=`
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --swr-surface: ${O.background};
  --swr-accent: var(--signature-wind-rose-color,#4db6ac);
  --swr-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --swr-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--swr-surface)));
  font-family: ${O.fontFamily};
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: ${O.radius};
  border: ${O.border};
  box-shadow: ${O.shadow};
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

`;var xn=new WeakMap;function vl(e,t){let n=V(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function Or(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=V(a.lu??a.lc),o=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function wl(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:o=null,calmThreshold:s=0}){let l=Or(e?.[i],S=>vl(S,r)),c=a?Or(e?.[a],V):[],d=Array(16).fill(0),m=Array.from({length:16},()=>Array(4).fill(0)),g=Array(16).fill(0),p=Array(16).fill(null),x=0,b=0,h=t,v=null,w=null,_=0,C=0;for(;h<n;){for(;x<l.length&&l[x].time<=h;)v=l[x++].value;for(;b<c.length&&c[b].time<=h;)w=c[b++].value;let S=Math.min(n,l[x]?.time??n,c[b]?.time??n),M=S-h;if(!a||w!==null&&w>=0){if(a&&w<=s)_+=M;else if(v!==null){let u=Math.round(v/22.5)%16;if(d[u]+=M,C+=M,a&&M>0&&(g[u]+=w*M,p[u]=Math.max(p[u]??w,w),o!==null)){let N=w*o;m[u][N<5?0:N<10?1:N<20?2:3]+=M}}}h=S}let A=C?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:m,speedTotals:g,speedMaxima:p,wind:C,calm:_,covered:C+_,dominant:A,start:t,end:n}}function _l(e){let t=gn(e,Fr),n=R("div","swr-card"),i=R("div","swr-toolbar"),a=R("div","swr-tabs");K(a,"role","group"),i.append(a);let r=R("div","swr-chart"),o=R("svg","swr-svg",!0);K(o,"viewBox","0 0 320 320"),K(o,"role","group");for(let k of[39,79,118]){let E=R("circle","swr-grid",!0);K(E,"cx",160),K(E,"cy",160),K(E,"r",k),o.append(E)}let s=R("path","swr-grid",!0);K(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(k,E)=>{let L=R("path","swr-band swr-band-"+E,!0);return K(L,"aria-hidden",!0),o.append(L),L})),c=Array.from({length:16},()=>{let k=R("path","swr-sector",!0);return K(k,"role","button"),o.append(k),k}),d=[[160,22],[298,160],[160,298],[22,160]].map(([k,E])=>{let L=R("text","swr-cardinal",!0);return K(L,"x",k),K(L,"y",E),o.append(L),L}),m=R("div","swr-tooltip");K(m,"role","status"),m.hidden=!0,r.append(o,m);let g=R("div","swr-legend");K(g,"role","img");let p=["< 5","5–10","10–20","≥ 20"].map((k,E)=>{let L=R("div","swr-legend-item"),q=R("span","swr-swatch swr-band-"+E),W=R("span");return K(q,"aria-hidden",!0),de(W,k),L.append(q,W),g.append(L),W}),x=R("div","swr-legend-unit");de(x,"km/h"),g.append(x);let b=R("div","swr-status");K(b,"role","status");let h=R("div","swr-footer"),v=R("div"),w=R("div","swr-frequency"),_=R("div","swr-calm"),C=R("div","swr-label"),A=R("div","swr-value");v.append(C,A);let S=R("div","swr-label"),M=R("div","swr-value");w.append(S,M);let u=R("div","swr-label"),N=R("div","swr-value");_.append(u,N),h.append(v,w,_),n.append(i,r,g,b,h),t.append(n);let y={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:o,sectors:c,bands:l,cardinals:d,tooltip:m,legend:g,legendLabels:p,status:b,footer:h,dominantLabel:C,dominantValue:A,frequencyLabel:S,frequencyValue:M,calm:_,calmLabel:u,calmValue:N,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};y.clearTimer=()=>{clearTimeout(y.timer),y.timer=null},y.active=()=>!y.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let P=y.active();return y.resize=new ResizeObserver(()=>{let k=y.active();P!==k&&(P=k,k?y.load():y.clearTimer())}),y.resize.observe(t),y.schedule=()=>{if(y.clearTimer(),y.active()&&y.directionEntity&&typeof y.hass.callWS=="function"){let k=y.cache.get(y.period),E=y.retryAt||(k?.loadedAt||Date.now())+y.refresh*1e3,L=y.inFlight?y.refresh*1e3:Math.max(1e3,E-Date.now());y.timer=setTimeout(()=>{y.active()&&y.load()},L)}},y.dispose=()=>{y.disposed=!0,y.generation++,y.clearTimer(),y.cache.clear(),y.resize.disconnect(),y.connection?.removeEventListener?.("ready",y.retryHistory),document.removeEventListener("visibilitychange",y.visibility),t.remove()},y.retryHistory=()=>{y.phase!=="error"||y.disposed||(y.retryAt=0,y.load())},y.visibility=()=>{document.hidden?y.clearTimer():y.active()&&y.load()},document.addEventListener("visibilitychange",y.visibility),n.addEventListener("click",k=>{k.stopPropagation()}),r.addEventListener("click",k=>{c.includes(k.target)||(y.selected=null,y.hovered=null,y.render())}),c.forEach((k,E)=>{let L=()=>{y.hovered=null,y.selected=y.selected===E?null:E,y.render()};k.addEventListener("pointerenter",q=>{q.pointerType!=="touch"&&(y.hovered=E,y.render())}),k.addEventListener("pointerleave",()=>{y.hovered=null,y.render()}),k.addEventListener("click",q=>{q.stopPropagation(),L()}),k.addEventListener("keydown",q=>{q.key==="Enter"||q.key===" "?(q.preventDefault(),q.stopPropagation(),L()):q.key==="Escape"&&(y.selected=null,y.hovered=null,y.render())})}),y.load=async()=>{if(y.clearTimer(),!y.active())return;if(!y.directionEntity||typeof y.hass.callWS!="function"){y.phase="configuration",y.render();return}let k=y.period,E=y.cache.get(k);if(E&&Date.now()-E.loadedAt<y.refresh*1e3){y.phase="ready",y.render(),y.schedule();return}if(y.retryAt>Date.now()){y.render(),y.schedule();return}if(y.inFlight){y.schedule();return}let L=++y.generation,q=Date.now(),W=q-k*36e5;y.inFlight=!0,y.phase=E?"ready":"loading",y.render();try{let oe=await y.hass.callWS({type:"history/history_during_period",start_time:new Date(W).toISOString(),end_time:new Date(q).toISOString(),entity_ids:[...new Set([y.directionEntity,y.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(y.disposed||L!==y.generation)return;y.cache.set(k,{data:wl(oe,W,q,y),loadedAt:Date.now()}),y.retryAt=0,y.phase="ready"}catch{if(y.disposed||L!==y.generation)return;y.phase="error",y.retryAt=Date.now()+y.refresh*1e3}finally{!y.disposed&&L===y.generation&&(y.inFlight=!1,y.render(),y.schedule())}},y.format=k=>y.number.format(k),y.duration=(k,E=!1)=>{let L=Math.round(k/6e4);return L<60?y.format(L)+" min":y.format(Math.floor(L/60))+" h"+(L%60?" "+(E?y.format(L%60).padStart(2,y.format(0)):y.format(L%60)+" min"):"")},y.sectorPath=(k,E,L=6)=>{let q=(H,$)=>{let j=($-90)*Math.PI/180;return[160+H*Math.cos(j),160+H*Math.sin(j)].map(Z=>Z.toFixed(2)).join(" ")},W=k*22.5-9.5,oe=k*22.5+9.5;return"M "+q(L,W)+" L "+q(E,W)+" A "+E.toFixed(2)+" "+E.toFixed(2)+" 0 0 1 "+q(E,oe)+" L "+q(L,oe)+" A "+L.toFixed(2)+" "+L.toFixed(2)+" 0 0 0 "+q(L,W)+" Z"},y.render=()=>{if(y.disposed)return;let k=[y.phase,y.period,y.cache.get(y.period)?.loadedAt,y.selected,y.hovered,y.formatKey,y.inFlight,y.showPeriodButtons].join("|");if(y.renderKey===k)return;y.renderKey=k,i.hidden=!y.showPeriodButtons,de(C,y.labels.dominant),de(S,y.labels.frequency),de(u,y.labels.calmShort),_.hidden=!y.speedEntity,K(h,"data-has-calm",!!y.speedEntity),K(a,"aria-label",y.labels.period),K(o,"aria-label",y.labels.rose),[1,24,168].forEach((H,$)=>{let j=y.tabNodes[$];j||(j=R("button","swr-tab"),j.type="button",a.append(j),y.tabNodes[$]=j,j.addEventListener("click",Z=>{Z.stopPropagation(),y.period!==H&&(y.period=H,y.selected=null,y.hovered=null,y.generation++,y.inFlight=!1,y.retryAt=0,y.load())})),de(j,y.labels.tabs[$]),K(j,"aria-pressed",y.period===H)}),d.forEach((H,$)=>de(H,y.labels.cardinals[$]));let E=y.cache.get(y.period),L=E?.data,q=y.phase==="ready"&&L?.wind>0;r.hidden=!q,b.hidden=q,m.hidden=!0;let W=q&&y.speedEntity&&y.speedFactor!==null;if(g.hidden=!W,K(o,"data-speed-bands",!!W),K(g,"aria-label",y.labels.speedBands),K(n,"aria-busy",!!y.inFlight),de(b,y.phase==="ready"?L?.calm>0?y.labels.calm:y.labels.empty:y.labels[y.phase]||y.labels.loading),de(A,q?y.labels.directions[L.dominant]:y.phase==="ready"&&L?.calm>0?y.labels.calmShort:"—"),de(M,q?y.format(L.bins[L.dominant]/L.wind*100)+" %":"—"),de(N,y.speedEntity&&y.phase==="ready"&&L?.covered>0?y.duration(L.calm,!0):"—"),K(h,"title",L&&y.phase==="ready"?y.labels.coverage+" "+y.duration(L.covered)+" / "+y.duration(L.end-L.start)+(y.speedEntity?" · "+y.labels.calmShort+" "+(L.covered>0?y.duration(L.calm):"—"):""):""),K(h,"aria-description",h.getAttribute("title")),!q)return;let oe=y.formatKey+"|"+y.speedUnit+"|"+!!W;if(y.chartData!==L||y.chartKey!==oe){y.chartData=L,y.chartKey=oe;let H=Math.max(...L.bins);y.sectorDetails=c.map(($,j)=>{let Z=L.bins[j],ae=Z/L.wind*100,G=y.labels.directions[j]+" · "+y.format(ae)+" %",se=y.speedEntity&&Z?`
`+y.labels.mean+" : "+y.format(L.speedTotals[j]/Z)+(y.speedUnit?" "+y.speedUnit:"")+`
`+y.labels.maximum+" : "+y.format(L.speedMaxima[j])+(y.speedUnit?" "+y.speedUnit:""):"",ie=G+" · "+y.duration(Z)+se,U=0,I=D=>Math.sqrt(36+13888*D/H);return l[j].forEach((D,B)=>{let ne=W?L.speedBins[j][B]:0;K(D,"d",ne?y.sectorPath(j,I(U+ne),I(U)):""),U+=ne}),K($,"d",Z?y.sectorPath(j,Math.sqrt(36+13888*Z/H)):""),K($,"tabindex",Z?0:-1),K($,"aria-hidden",!Z),K($,"aria-label",ie),se?G+`
`+y.labels.duration+" : "+y.duration(Z)+se:ie})}c.forEach((H,$)=>{K(H,"aria-pressed",y.selected===$),(y.hovered??y.selected)===$&&L.bins[$]&&(de(m,y.sectorDetails[$]),m.hidden=!1)})},y}function Wr(e){xn.get(e)?.dispose(),xn.delete(e)}function Br(e,t,n){let i=xn.get(e);i||(i=_l(e),xn.set(e,i)),i.hass=n;let a=t,r=t.entity,o=a.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,d=a.show_period_buttons!==!1,m=[r,o,s].join("|"),g=i.connection!==n.connection;g&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==m||g)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=m,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let p=fn(n),x=p.toLowerCase().startsWith("fr"),b=n.locale?.number_format,h=p+"|"+b;i.formatKey!==h&&(i.number=Se(n,1),i.formatKey=h),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let v=m+"|"+c;i.active()?i.loadKey!==v||!i.timer&&!i.inFlight?(i.loadKey=v,i.load()):i.render():i.clearTimer(),hn(i,n,t)}var Rr=`:host {display:block; min-width:0}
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
  border-radius: ${O.radius} !important;
  border: ${O.border} !important;
  box-shadow: ${O.shadow};
  background: ${O.background};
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
  font-family: ${O.fontFamily};
  color:var(--primary-text-color);
  font-weight:var(--signature-font-weight-normal,400);
  --sf-surface: ${O.background};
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
`;var yn=[1,2,3,4,5,6],kl=0;function re(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Nt(e,t){e.textContent!==t&&(e.textContent=t)}function be(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&re(i,"class",t),i}var hi=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function Dr(e,t,n){let i=n/(hi(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function zl(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,hi(t,a)*.78,hi(a,n)*.56),o=Dr(a,t,r),s=Dr(a,n,r);i+=` L${o.join(" ")} Q${a.join(" ")} ${s.join(" ")}`}return`${i} L${n.join(" ")}`}function Al(e,t){let n=be("g","sf-edge",!0),i=be("defs",void 0,!0),a=be("linearGradient",void 0,!0);re(a,"id",t+"-light");for(let[c,d]of[["0%","0"],["66%",".88"],["100%","1"]]){let m=be("stop","sf-reflection-color",!0);re(m,"offset",c),re(m,"stop-opacity",d),a.appendChild(m)}let r=be("mask",void 0,!0);re(r,"id",t+"-mask"),re(r,"maskUnits","userSpaceOnUse");for(let[c,d]of[["x",0],["y",0],["width","100%"],["height","100%"]])re(r,c,d);let o=be("path","sf-mask-stroke",!0);r.appendChild(o),i.append(a,r);let s=be("path","sf-line",!0),l=be("g","sf-reflections",!0);return re(l,"mask",`url(#${t}-mask)`),n.append(i,s,l),e.appendChild(n),{group:n,line:s,maskStroke:o,pulses:l,gradient:t+"-light",particles:[]}}function Vr(e){let t=be("style");t.textContent=Rr;let n=be("ha-card"),i=be("div","sf-canvas");re(i,"role","group");let a=be("svg","sf-wires",!0);re(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o="signature-flow-"+ ++kl,s=g=>{g.key==="Tab"&&re(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",d=g=>{let p=(g.animation?.currentTime??0)%1e3/1e3;return g.motionDirection<0?1-p:p},m=(g,p)=>{g.animation.currentTime=Math.min((g.motionDirection<0?1-p:p)*1e3,999.9999)};r.updateMotion=g=>{let p=!!(g.direction&&!g.hidden&&g.length&&g.speed),x=r.motionPreference?.matches;if(!p||x){g.particles.forEach(A=>{re(A.flow,"display","none"),x?(A.animation?.cancel(),A.animation=null):A.animation&&A.animation.playState!=="paused"&&A.animation.pause()});return}if(!c||document.hidden){for(let{animation:A}of g.particles)A&&A.playState!=="paused"&&A.pause();return}let b=Math.min(24,Math.max(8,g.length*.6)),h=Math.min(g.demand,Math.max(1,Math.floor(g.length/(b+12)))),v=g.count!==h||g.spacedLength!==g.length,w=g.particles[0]?.animation?d(g.particles[0]):0;for(;g.particles.length<h;){let A=be("g","sf-flow",!0),S=be("rect","sf-reflection",!0);re(S,"fill",`url(#${g.gradient})`),re(S,"y",-2.7),re(S,"height",5.4),re(S,"rx",2.7),A.appendChild(S),A.style.setProperty("offset-path",g.motion),g.pulses.appendChild(A),g.particles.push({flow:A,reflection:S})}let _=g.direction<0?"reverse":"normal",C=g.speed/g.length;g.particles.forEach((A,S)=>{if(re(A.flow,"display",S<h?"inline":"none"),S>=h){A.animation&&A.animation.playState!=="paused"&&A.animation.pause();return}re(A.reflection,"width",b),re(A.reflection,"x",2.7-b);let M=v||!A.animation?(w+S/h)%1:d(A);A.animation?(A.motionDirection!==g.direction||v)&&(A.motionDirection!==g.direction&&A.animation.effect.updateTiming({direction:_}),A.motionDirection=g.direction,m(A,M)):(A.animation=A.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:_}),A.motionDirection=g.direction,A.rate=null,m(A,M)),A.rate!==C&&(A.animation.updatePlaybackRate(C),A.rate=C),A.animation.playState==="paused"&&A.animation.play()}),g.count=h,g.spacedLength=g.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=g=>{typeof requestAnimationFrame=="function"&&((g===void 0?yn:[g]).forEach(p=>r.fitTargets.add(p)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let p=[...r.fitTargets].filter(h=>!r.nodes[h].el.hidden),x=p.map(h=>r.nodes[h]);r.fitTargets.clear(),x.forEach(h=>{h.number.style.fontSize=""});let b=x.map(h=>{let v=h.number.getBoundingClientRect().width,w=h.value.parentElement.getBoundingClientRect().width-h.unit.getBoundingClientRect().width-2;return v>w&&w>0?parseFloat(getComputedStyle(h.value).fontSize)*w/v:null});x.forEach((h,v)=>{b[v]!==null&&(h.number.style.fontSize=b[v]+"px")}),r.updateLeftConnections(p)})))},r.updateLeftConnections=(g=[1,2,3])=>{if(!r.center)return;let p=g.filter(w=>[1,2,3].includes(w)&&!r.edges[w].hidden&&(w===2||i.classList.contains("sf-narrow")));if(!p.length)return;let{x,y:b}=r.center,h=i.getBoundingClientRect().left;p.map(w=>{let _=r.nodes[w],C=w===2?b:r.center[w],A=(_.unit.textContent?_.unit:_.number).getBoundingClientRect().right,S=Math.min(x-10,A-h+12);return[w,w===2?[[S,b],[x,b]]:[[S,C],[x,C],[x,b]]]}).forEach(([w,_])=>r.route(w,_))},r.draw=()=>{let g=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",g);let p=i.getBoundingClientRect();if(!p.width||!p.height)return;let x=p.width-(g?8:0);i.classList.toggle("sf-narrow",x<460),i.classList.toggle("sf-small",x<352);let b=M=>{let u=r.nodes[M].el.getBoundingClientRect();return{left:u.left-p.left,right:u.right-p.left,top:u.top-p.top,bottom:u.bottom-p.top,cx:(u.left+u.right)/2-p.left,cy:(u.top+u.bottom)/2-p.top}},h=b(1),v=b(3),w=b(5),_=p.width/2,C=p.height*r.middlePosition/100;r.center={x:_,y:C,1:h.cy,3:v.cy},re(a,"viewBox","0 0 "+p.width+" "+p.height);let A=r.route=(M,u)=>{let N=r.edges[M],y=zl(u);if(N.line.getAttribute("d")===y)return;let P=N.length&&N.points?.length===u.length&&N.points.slice(1).every((q,W)=>q[0]===u[W+1][0]&&q[1]===u[W+1][1]),k=N.particles[0],E=P&&k?.animation?(1-d(k))*N.length:null;re(N.line,"d",y),re(N.maskStroke,"d",y);let L='path("'+y+'")';N.motion=L,N.particles.forEach(q=>q.flow.style.setProperty("offset-path",L)),N.length=N.line.getTotalLength(),N.points=u,E!==null&&N.length&&m(k,Math.max(0,Math.min(1,1-E/N.length))),r.updateMotion(N)},S=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!S&&A(1,[[_,h.bottom],[_,C]]),r.updateLeftConnections(),r.edges[5].hidden||A(5,[[_,C],[w.left,C]]),!r.edges[3].hidden&&!S&&A(3,[[_,v.top],[_,C]]);for(let M of[4,6]){if(r.edges[M].hidden)continue;let u=b(M);if(M===4){let N=r.nodes[M],y=Math.max(0,N.label.getBoundingClientRect().top-p.top-u.top),P=Math.max(N.number.getBoundingClientRect().bottom,N.unit.textContent.trim()?N.unit.getBoundingClientRect().bottom:-1/0,N.secondary.textContent.trim()?N.secondary.getBoundingClientRect().bottom:-1/0)-p.top,k=Math.max(0,u.bottom-P-y);A(M,[[u.cx,u.bottom-k],[u.cx,w.top-k]])}else A(M,[[u.cx,u.top],[u.cx,w.bottom]])}r.fitValues(),re(r.junction,"cx",_),re(r.junction,"cy",C)};for(let g of yn){let p=be("div","sf-node sf-slot-"+g),x=be("span","sf-icon"),b=be("ha-icon");b.setAttribute("aria-hidden","true"),x.appendChild(b),x.appendChild(be("ha-ripple"));let h=be("span","sf-content"),v=be("span","sf-label"),w=be("span","sf-value"),_=be("span"),C=be("span","sf-unit");w.append(_,C);let A=be("span","sf-secondary");for(let S of[p,w,A])S.dataset.pinIndex=String(g);h.append(v,w,A),p.append(x,h),i.appendChild(p),r.nodes[g]={el:p,icon:b,label:v,value:w,number:_,unit:C,secondary:A,iconBox:x},r.edges[g]=Al(a,o+"-"+g)}return r.junction=be("circle","sf-junction",!0),re(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(g=>{let{intersectionRect:p}=g.at(-1),x=p.width>0&&p.height>0;c!==x&&(c=x,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(g=>g.particles.forEach(p=>p.animation?.cancel()))},r}var bi=(e,t,n)=>Math.min(n,Math.max(t,e)),vn=new WeakMap,Ur=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function Sl(e,t){if(typeof e!="string")return;if(Ur.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function Hr(e,t,n,i,a){let r=n[i],o=Sl(r,a),s=o&&e.states?.[o],l=typeof r=="string"&&Ur.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,d,m="";if(l){let g=V(s?.state),p=g===null?null:V(g*(V(i==="primary"?t.primary_scale:1)??1));if(p!==null)d=p===g?ye(e,o).value:Ae(e,p,o),m=String(c??s.attributes?.unit_of_measurement??"");else{let x=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),b=(e.locale?.language||e.language||"").startsWith("fr");d=x?i==="primary"?"—":b?"Indisponible":"Unavailable":s.state}}else{let g=t[i];d=String((g&&typeof g=="object"?g.text:g)??"").trim(),d?m=String(c??""):i==="primary"&&(d="—")}return{entity:o,state:s,direct:l,value:d,unit:m}}function Cl(e,t,n,i){let a=n.direct?n.state:void 0,r=V(a?.state),o=V(e.primary_scale)??1,s=r===null?null:V(r*o*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,V(e.deadband)??0),d=e.animate===!1||s===null||Math.abs(s)<=c?0:Math.sign(s),m=(C,A)=>V(e.animation?.[C])??V(t.animation?.[C])??A,g=bi(Math.floor(m("max_arrows",5)),1,12),p=Math.max(1,m("reference",1e4)),x=l==="kW"?1e3:l==="MW"?1e6:1,b=Math.min(1,Math.abs(s??0)*x/p),h=1+(g-1)*b,v=i===void 0||Math.abs(h-i)>.6?Math.round(h):i,w=Math.max(1,m("speed",24)),_=d?Math.round(w*(1+1.6*Math.sqrt(b))):w;return{direction:d,demand:bi(v,1,g),speed:_}}function fi(e,t,n,i,a,r){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:a[r+"tap_action"]??o,hold_action:a[r+"hold_action"]??o,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};ee(e,t,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return re(e,"aria-disabled",!l),re(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function Kr(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:Ot(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&pe(t,n,i),e.badge&&e.iconBox.append(e.badge))}function Gr(e,t,n,i=t){let a=vn.get(e);(!a||a.host.parentNode!==e)&&(xi(e),a=Vr(e),vn.set(e,a));let r=a.hass,o=a.config===t&&a.original===i&&r&&r.language===n.language&&it(r,n)&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let s=t.slots||{},l=b=>!!(s[b]&&s[b].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),m=l(3)||l(6),g=d===m?50:d?75:25,p=bi(V(t.height)??310,280,600),x=!a.drawn||g!==a.middlePosition||p!==a.height;a.middlePosition=g,a.height=p,a.host.style.setProperty("--sf-full-height",p+"px"),re(a.host,"data-sf-rows",1+Number(d)+Number(m)),a.canvas.style.setProperty("--sf-middle-position",g+"%"),re(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let b of yn){let h=a.nodes[b],v=a.edges[b],w=s[b]||{},_=i.slots?.[b]||w,C=!l(b),A=C||[4,6].includes(b)&&!l(5);if((h.el.hidden!==C||v.hidden!==A)&&(x=!0),h.el.hidden=C,v.hidden=A,re(v.group,"display",A?"none":"inline"),C){v.wasHidden=!0,a.updateMotion(v);continue}if(o&&h.sourceIds&&h.sourceIds.every((W,oe)=>n.states?.[W]===h.sourceStates[oe])){Kr(h,n,t,h.sourceIds);continue}let S=Hr(n,w,_,"primary",t.entity),M=Hr(n,w,_,"secondary",t.entity),u=M.value+(M.unit?" "+M.unit:""),N=String(w.name??S.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+b),y=X(w.color,"var(--secondary-text-color, #676767)"),P=w.icon||S.state?.attributes?.icon||"mdi:flash",k=Cl(w,t,S,v.demand),E=v.wasHidden!==A||v.direction!==k.direction||v.speed!==k.speed||v.demand!==k.demand;Object.assign(v,k,{wasHidden:A}),h.el.style.getPropertyValue("--sf-color")!==y&&(h.el.style.setProperty("--sf-color",y),v.group.style.setProperty("--sf-color",y)),(h.number.textContent!==S.value||h.unit.textContent!==(S.unit?" "+S.unit:""))&&a.fitValues(b),b===4&&h.secondary.textContent!==u&&(x=!0),Nt(h.label,N),Nt(h.number,S.value),Nt(h.unit,S.unit?" "+S.unit:""),Nt(h.secondary,u),re(h.secondary,"title",u),re(h.icon,"icon",P),re(v.group,"data-direction",k.direction),E&&a.updateMotion(v);let L=[...new Set([S.entity,M.entity].filter(Boolean))];h.sourceIds=L,h.sourceStates=L.map(W=>n.states?.[W]),Kr(h,n,t,L),re(h.el,"aria-label",[N,S.value+(S.unit?" "+S.unit:""),u].filter(Boolean).join(" · ")),re(h.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+N),fi(h.el,n,e.host,S.entity,w,""),fi(h.value,n,e.host,S.entity,w,"primary_");let q=fi(h.secondary,n,e.host,M.entity,w,"secondary_");h.secondary.classList.toggle("sf-detail",!!u&&q),u||re(h.secondary,"tabindex",-1)}we(a.host,n,t,ue(i)),re(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),x&&a.draw(),a.drawn=!0}function xi(e){vn.get(e)?.dispose(),vn.delete(e)}var wt=new WeakMap,wn={action:"more-info"},Jr=Ut+dt+`
:host([hidden]),[hidden]{display:none!important}
ha-card.equipment{display:block;position:relative;padding:0;min-height:0}
ha-card.hue-scene,ha-card.hue-brightness{border:0}
ha-card:is(.hue-scene,.hue-brightness)::after{content:'';position:absolute;inset:0;border:${O.border};border-radius:inherit;pointer-events:none}
.preset-main{width:100%;min-width:0;min-height:44px;text-align:start}
.name{white-space:normal;overflow-wrap:anywhere;font-weight:var(--signature-font-weight-semibold,600)}
.state{font-size:var(--signature-secondary-font-size,13px);color:var(--secondary-text-color);white-space:pre-line}
.hue-tile{width:100%;position:relative;display:grid;justify-items:center;align-content:center;overflow:hidden;border-radius:${O.radius};box-sizing:border-box}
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
`;function Pt(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function _n(e){let t=wt.get(e);t&&(wt.delete(e),t.delegated&&Yt(e))}function Ml(e,t){let n=wt.get(e);if(n&&n.kind===t)return n;_n(e);let i=f("style");i.textContent=Jr;let a=f("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},wt.set(e,n),n}function El(e,t,n){let i=ue(t);e.badge??=f("span","badge-slot",e.card);let a=pe(n,t,i);e.badge.replaceChildren(...a?[a]:[]),we(e.card,n,t,i)}function Ll(e,t,n){let i=wt.get(e);if(i?.kind!=="animation"&&(_n(e),i={kind:"animation",delegated:!0,root:e},wt.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,o)=>{i.animations[o]&&(a[o]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=Zr(n,t)),Xt(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=f("style","",e),i.style.textContent=Jr),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let o=e.querySelector('[data-pin-index="'+(r+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function Xr(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&!!n?.states?.[e.selection_entity]&&n.states[e.selection_entity].state===(e.name??t?.attributes?.friendly_name)&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function Nl(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function Yr(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function Zr(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return _e(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let o=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?o?"Éteinte":"Off":Number.isFinite(r)?Yr(a)+" %":o?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?_e(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function Pl(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function Qr(e,t,n){let i=f("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?J("mdi:lightbulb"):null;a&&i.append(a);let r=f("span","name",i),o=t==="light"?f("span","state",i):null;return{button:i,name:r,state:o,icon:a,mode:t}}function eo(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:o}=Xr(n,a,i),s=n.name??a?.attributes?.friendly_name??n.entity??"";T(e.name,s),e.button.disabled=!r,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",Nl(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:wn;else{e.state.hidden=n.show_state===!1,T(e.state,Zr(i,n));let c=nt(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?a?.state==="on"?X(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=X(n.icon_color,c?"rgb("+c.join(",")+")":d),It(e.icon,!!c,i.themes?.darkMode),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:wn}ee(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function Tl(e,t,n,i){e.card.setAttribute("role","group"),e.card.setAttribute("aria-label",n.name??Pt(i,"Scènes","Scenes"));let a=n.items??[],r=e.rows??=[];for(;r.length>a.length;)r.pop().button.remove();a.forEach((o,s)=>{let l=r[s];if(!l){l=r[s]=Qr(e.card,"scene",s+1),l.button.className="scene-choice";let c=f("span","swatch");c.setAttribute("aria-hidden","true"),l.button.prepend(c)}eo(l,t,{selection_entity:n.selection_entity,selection_light:n.selection_light,tap_action:n.tap_action,double_tap_action:n.double_tap_action,hold_action:n.hold_action??wn,...o},i)})}function to(e,t,n,i,a){return Wt(n,i,r=>{let o=e.config.entity,s=a(o,r);return s?ge(e.hass,t,o,s,n):!1})}function yi(e,t){return e.mode==="brightness"&&e.brightness_style==="graduated"&&e.entity?.startsWith("light.")&&tt(t)}function jl(e,t){let n=c=>`color-mix(in srgb,hsl(${c} 100% 50%) 90%,var(--ink))`,i=Pe(e.wrap,{intervals:20,markColor:c=>n(c*360)}),{input:a,scale:r}=i;r.classList.add("hue-scale"),a.dataset.pinIndex="3",i.setBounds(0,360,1);function o(c,d){r.toggleAttribute("data-unset",c==null),r.style.setProperty("--tone",n(c??0)),i.paint(c??0,c==null?Pt(e.hass,"Aucune teinte","No hue"):c+"°",d)}let s=(c,d)=>({action:"perform-action",perform_action:"light.turn_on",target:{entity_id:c},data:{hs_color:[d,100]}}),l=to(e,t,a,o,s);return a.addEventListener("pointerup",c=>{if(c.button!==0||a.disabled||!r.hasAttribute("data-unset"))return;let d=e.config.entity;ge(e.hass,t,d,s(d,0),a)!==!1&&o(0)}),(c,d)=>{let m=c.attributes.hs_color,p=c.state==="on"&&Number.isFinite(m?.[0])&&m[1]>0?Math.round(m[0]):null,x=p===0&&a.valueAsNumber===360?360:p;l(x,!["on","off"].includes(c.state),Pt(e.hass,"Teinte","Hue")+" · "+d)}}function ql(e,t,n,i){let a=f("div","brightness",e),r=f("div","brightness-header",a),o=f("button","preset-main",r),s=J("mdi:lightbulb");f("span","icon",o).append(s);let l=f("span","name",o),c=f("output","",o),d=f("button","switch",r);d.setAttribute("role","switch"),d.dataset.pinIndex="2",a.classList.toggle("graduated",n);let m=n?Pe(a,{intervals:20,majorEvery:5,labels:!0}):null,g=m?.input??f("input","solid",a);g.type="range",g.min="0",g.max="100",g.step="1",g.dataset.pinIndex="1";function p(b,h=!1){let v=b==null?"—":b+" %";m?m.paint(b??0,v,h):(h||(g.value=String(b??0)),g.style.setProperty("--brightness",g.value+"%"),g.setAttribute("aria-valuetext",v)),T(c,v)}let x={wrap:a,button:o,name:l,icon:s,power:d};return x.updateLevel=to(x,t,g,p,Pl),i&&(x.updateHue=jl(x,t)),d.addEventListener("click",()=>{let b=x.config.entity,h=x.hass.states[b]?.state==="on";ge(x.hass,t,b,{action:"perform-action",perform_action:h?"light.turn_off":"light.turn_on",target:{entity_id:b}},d)}),x}function Il(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=Yr(a),{available:o}=Xr(n,a,i),s=a?.attributes?.supported_color_modes,l=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(d=>d==="onoff"||d==="unknown");e.wrap.style.setProperty("--accent",X(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let c=n.name??a?.attributes?.friendly_name??n.entity??"";T(e.name,c),e.power.hidden=n.show_power_switch!==!0,e.power.hidden||(e.power.disabled=!n.entity?.startsWith("light.")||!["on","off"].includes(a?.state),e.power.setAttribute("aria-checked",String(a?.state==="on")),e.power.setAttribute("aria-label",Pt(i,"Marche/arrêt","Power")+" · "+(a?.attributes?.friendly_name||c))),e.updateLevel(r,l,Pt(i,"Luminosité","Brightness")+" · "+c),e.updateHue?.(a,c),ee(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??wn})}function no(e,t,n){let i=t.mode||"light";if(i==="animation"){Ll(e,t,n);return}let a=i==="brightness"&&t.brightness_style==="graduated",r=yi(t,n.states?.[t.entity]),o=Ml(e,"hue-"+i+(a?" graduated-control":"")+(r?" color-control":"")),s=e.host;i==="brightness"?(o.control??=ql(o.card,s,a,r),Il(o.control,s,t,n)):i==="scene_grid"?Tl(o,s,t,n):(o.tile??=Qr(o.card,i==="scene"?"scene":"light"),eo(o.tile,s,t,n)),El(o,t,n)}function vi(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(a/2**(8*o))&255);let r=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let h=0;h<16;h++){let v=o+h*4;s[h]=i[v]<<24|i[v+1]<<16|i[v+2]<<8|i[v+3]}for(let h=16;h<64;h++){let v=s[h-15],w=s[h-2],_=r(v,7)^r(v,18)^v>>>3,C=r(w,17)^r(w,19)^w>>>10;s[h]=s[h-16]+_+s[h-7]+C>>>0}let[l,c,d,m,g,p,x,b]=n;for(let h=0;h<64;h++){let v=r(g,6)^r(g,11)^r(g,25),w=g&p^~g&x,_=b+v+w+t[h]+s[h]>>>0,C=r(l,2)^r(l,13)^r(l,22),A=l&c^l&d^c&d,S=C+A>>>0;b=x,x=p,p=g,g=m+_>>>0,m=d,d=c,c=l,l=_+S>>>0}[l,c,d,m,g,p,x,b].forEach((h,v)=>{n[v]=n[v]+h>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var io=Symbol("signature-reaction-dispatched"),wi=Symbol("signature-reaction-is-current"),ao=e=>/\{[\{%#]/.test(e);function ro(e,t,n,i,a){let r=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],m=[],g=new Map,p=new Set,x=z=>{let F=Number(z);return Number.isFinite(F)&&F>0?Math.min(F,86400)*1e3:0},b=()=>r.location.pathname+r.location.search+r.location.hash,h=z=>z===!0||z===1||["true","on","yes","1"].includes(String(z).trim().toLowerCase()),v=z=>typeof z=="string"?z.trim()||null:Number.isFinite(z)?z:null,w=(z,F)=>!F||Object.entries(F).every(([te,Q])=>Q&&typeof Q=="object"&&!Array.isArray(Q)?w(z?.[te],Q):JSON.stringify(z?.[te])===JSON.stringify(Q)),_={capture:!0,passive:!0},C=!1,A,S=o.now(),M=!1,u,N,y=!1,P=z=>{let F=z.host,te=F.hass??z.hass,Q=F._config??z.config;return F.isConnected&&!F.editMode&&!F.preview&&te?.connection===e&&te?.user?.id===t&&!!te?.user?.is_admin===z.admin&&Q?.reactions===z.options},k=()=>{if(N&&P(N))return N;N=void 0;for(let z of c)if(P(z)){N=z;break}return N},E=()=>!C&&!M&&e.connected!==!1&&!!k(),L=(z,F)=>{z.warning!==F&&(z.warning=F,i.console.warn("Signature Reactions [règle "+z.number+"]: "+F))},q=z=>{if(z)try{Promise.resolve(z()).catch(()=>{})}catch{}},W=z=>{l(z.delayTimer),z.delayTimer=void 0,z.generation++;for(let F of[...p])F.entry===z&&F.cancel()},oe=(z,F,te)=>{let Q=g.get(z);Q||(Q={active:!0,callbacks:new Set([te])},g.set(z,Q),Promise.resolve(e.subscribeMessage(me=>{if(Q.active&&!C)for(let ve of Q.callbacks)ve(me)},F)).then(me=>{Q.active?Q.unsubscribe=me:q(me)}).catch(()=>{if(!(!Q.active||C))for(let me of d)me.subscription===z&&L(me,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),Q.callbacks.add(te)},H=z=>{z.defaultPrevented||z.detail?.[io]?.()},$=(z,F,te)=>{let Q=k();if(!E()||!Q||!z?.action||z.action==="none"||z.action==="navigate"&&!ie(z.navigation_path))return;let me={action:"tap",config:{entity:Q.config.entity,tap_action:z}},ve=b();me[wi]=()=>E()&&P(Q)&&b()===ve&&(!te||te()),F&&(me[io]=F),Q.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:me}))},j=z=>typeof z=="string"?ao(z):z&&typeof z=="object"&&Object.values(z).some(j),Z=async(z,F,te,Q)=>{if(!Q)return F;let me=!1,ve=z.data,Me=async ze=>Array.isArray(ze)?Promise.all(ze.map(Me)):ze&&typeof ze=="object"?Object.fromEntries(await Promise.all(Object.entries(ze).map(async([$e,xe])=>[$e,await Me(xe)]))):typeof ze!="string"||!ao(ze)?ze:new Promise($e=>{let xe={active:!0,entry:z};p.add(xe);let Ge=Fe=>{xe.active&&(xe.active=!1,l(xe.timer),p.delete(xe),q(xe.unsubscribe),$e(Fe))};xe.cancel=()=>{me=!0,Ge(void 0)},xe.timer=s(xe.cancel,1e4),Promise.resolve(e.subscribeMessage(Fe=>{Fe?.error||!E()||te!==z.generation?xe.cancel():Ge(Fe?.result)},{type:"render_template",template:ze,variables:{event:{data:ve},user_id:t},report_errors:!0})).then(Fe=>{xe.active?xe.unsubscribe=Fe:q(Fe)}).catch(xe.cancel)}),Be=await Me(F);return me?(E()&&te===z.generation&&L(z,"paramètre Jinja invalide ou indisponible ; action annulée."),null):Be},ae=()=>{u&&(l(u.timer),u=null)},G=()=>{for(let z of m)u&&(l(z.idleTimer),z.idleTimer=void 0),!z.idleTimer&&!z.idleFired&&!u&&!C&&(z.idleTimer=s(()=>{if(z.idleTimer=void 0,o.now()<S+z.idleAfter){G();return}E()&&(z.idleFired=!0,y=!0,I(z,{}))},Math.max(0,S+z.idleAfter-o.now())))},se=()=>{let z=u;if(!(!z||!E())){if(ae(),!z.expected||b()===z.expected){let F=z.entry.generation;$(z.action,void 0,()=>z.entry.generation===F)}S=o.now(),G()}},ie=z=>{if(typeof z!="string"||!z||!/^(\/|\?|#)/.test(z)||z.startsWith("//"))return null;try{let F=new URL(z,r.location.href);return F.origin===r.location.origin?F.pathname+F.search+F.hash:null}catch{return null}},U=async z=>{if(!E())return;let{rule:F}=z,te=z.generation,Q=await Z(z,F.action,te,z.actionTemplate),me=z.returnAfter||F.return_on_false,ve=me&&(F.return_mode==="action"||!!F.return_action),Me=ve?await Z(z,F.return_action,te,z.returnTemplate):null;if(!E()||te!==z.generation||!Q||ve&&!Me)return;let Be=Q.action==="navigate"?ie(Q.navigation_path):null;if(Q.action==="navigate"&&!Be){L(z,"destination interne invalide.");return}let ze=me?u?.entry===z?u.origin:b():void 0,$e=z.returnAfter,xe=()=>te===z.generation;if(!me){$(Q,void 0,xe),S=o.now(),G();return}let Ge=!1;$(Q,()=>{if(Ge||!E()||te!==z.generation)return;if(Ge=!0,!Be&&!ve){L(z,"le retour précédent nécessite une action de navigation.");return}let Fe=ve?Me:{action:"navigate",navigation_path:ze,navigation_replace:!0};ae(),u={entry:z,origin:ze,expected:Be,action:Fe,deadline:$e?o.now()+$e:0},$e&&(u.timer=s(se,$e)),S=o.now(),G()},xe)},I=(z,F)=>{if(!E())return;W(z),z.data=F;let te=z.generation,Q=z.delay;Q?z.delayTimer=s(()=>{z.generation===te&&U(z)},Q):U(z)},D=(z,F)=>{if(F?.error){W(z),z.seeded=!1,z.initial=!1,L(z,"template invalide ; aucune action exécutée.");return}let te=z.onChange?v(F?.result):h(F?.result),Q=te!==null&&te!==!1,me=z.value,ve=z.seeded,Me=z.initial!==!1;z.initial=!1,(Q||!z.onChange)&&(z.value=te),z.seeded=!0,E()&&(Q&&(ve?te!==me:Me&&z.rule.fire_on_load===!0)&&I(z,{}),Q||(W(z),z.rule.return_on_false&&u?.entry===z&&se()))},B=()=>{E()&&u?.expected&&b()!==u.expected&&(ae(),S=o.now(),G())},ne=z=>{if(!(z.isTrusted===!1||!E())&&(S=o.now(),y)){y=!1;for(let F of m)F.idleFired=!1;G()}},Y=()=>{M=!0;for(let z of d)z.seeded=!1,z.initial=!1,W(z)},ce=()=>{M=!1;for(let z of d)z.seeded=!1;u?.deadline&&(l(u.timer),u.timer=s(se,Math.max(0,u.deadline-o.now()))),S=o.now(),G()},le=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],he={add(z){l(A),c.add(z),fe&&z.host.addEventListener("hass-action",H),u?.deadline&&u.deadline<=o.now()&&(l(u.timer),u.timer=s(se,0)),u||G()},remove(z,F){c.delete(z),fe&&z.host.removeEventListener("hass-action",H),N===z&&(N=void 0),c.size||(l(A),F?he.dispose():A=s(()=>he.dispose(),2e4))},dispose(){if(!C){C=!0,l(A),ae();for(let z of d)W(z),l(z.idleTimer);for(let z of g.values())z.active=!1,q(z.unsubscribe);for(let z of[...p])z.cancel();if(m.length)for(let z of le)r.removeEventListener(z,ne,_);fe&&(r.removeEventListener("location-changed",B),r.removeEventListener("popstate",B),r.removeEventListener("hashchange",B)),e.removeEventListener?.("disconnected",Y),e.removeEventListener?.("ready",ce);for(let z of c)z.host.removeEventListener("hass-action",H);c.clear(),N=void 0,a()}}};for(let z of n){let F=z.trigger==="idle"?x(z.seconds):0,te={rule:z,number:d.length+1,generation:0,seeded:!1,onChange:z.on_change===!0,delay:x(z.delay),returnAfter:x(z.return_after),idleAfter:F,actionTemplate:j(z.action),returnTemplate:j(z.return_action)};d.push(te),z.trigger==="idle"&&m.push(te)}let fe=d.some(z=>z.returnAfter||z.rule.return_on_false),We=!1;if(he.start=z=>{if(!(C||We)){if(z.hass.user?.id!==t){he.dispose();return}We=!0;for(let F of d)if(F.rule.trigger!=="idle"){if(F.rule.trigger==="template"){if(typeof F.rule.template!="string"||!F.rule.template.trim())continue;F.subscription="template:"+F.rule.template,oe(F.subscription,{type:"render_template",template:F.rule.template,variables:{user_id:t},report_errors:!0},te=>D(F,te));continue}z.hass.user?.is_admin&&(F.subscription="event:"+F.rule.event_type,oe(F.subscription,{type:"subscribe_events",event_type:F.rule.event_type},te=>{E()&&k()?.hass.user?.is_admin&&w(te?.data,F.rule.event_data)&&I(F,te.data||{})}))}}},m.length)for(let z of le)r.addEventListener(z,ne,_);return fe&&(r.addEventListener("location-changed",B),r.addEventListener("popstate",B),r.addEventListener("hashchange",B)),e.addEventListener?.("disconnected",Y),e.addEventListener?.("ready",ce),he}var oo=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),o=r?"Code requis":"PIN required",s=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",o),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(k=>'<button type="button" data-digit="'+k+'">'+k+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let m=d.querySelector("form"),g=d.querySelector("input"),p=d.querySelector(".signature-pin-error"),x=d.querySelector("[data-reveal]"),b=d.querySelector("[data-clear]"),h=[...d.querySelectorAll("[data-digit]")],v=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=o,g.setAttribute("aria-label",s),g.placeholder=s,d.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),b.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),x.setAttribute("aria-label",c),v.setAttribute("aria-label",l),g.inputMode="none",g.readOnly=!0;let w=!1,_=!1,C=!1,A=()=>/^[0-9]+$/.test(g.value),S=()=>{g.disabled=x.disabled=w||_,h.forEach(k=>{k.disabled=w||_}),b.disabled=w||_||!g.value,v.disabled=w||_||!A()},M=()=>{g.type="password",x.setAttribute("aria-pressed","false"),x.setAttribute("aria-label",c)},u=()=>{C||(C=!0,g.value="",M(),d.open&&d.close(),d.remove(),a())},N=k=>{!w&&!_&&!C&&(g.value+=k,S(),g.focus())};h.forEach(k=>k.addEventListener("click",()=>N(k.dataset.digit))),b.addEventListener("click",()=>{g.value="",S(),g.focus()}),g.addEventListener("input",S),x.addEventListener("click",()=>{let k=g.type==="password";g.type=k?"text":"password",x.setAttribute("aria-pressed",String(k)),x.setAttribute("aria-label",k?r?"Masquer le code":"Hide PIN":c),g.focus()}),d.addEventListener("keydown",k=>{if(k.key==="Escape"){k.preventDefault(),k.stopPropagation(),u();return}w||_||k.ctrlKey||k.metaKey||k.altKey||(/^[0-9]$/.test(k.key)?(k.preventDefault(),N(k.key)):["Backspace","Delete"].includes(k.key)?(k.preventDefault(),g.value=k.key==="Delete"?"":g.value.slice(0,-1),S()):k.key==="Enter"&&k.target===g&&(k.preventDefault(),v.disabled||m.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",u);let y=k=>{let{left:E,right:L,top:q,bottom:W}=d.getBoundingClientRect();return k.target===d&&(k.clientX<E||k.clientX>L||k.clientY<q||k.clientY>W)},P=!1;d.addEventListener("pointerdown",k=>{P=y(k)}),d.addEventListener("pointercancel",()=>{P=!1}),d.addEventListener("click",k=>{let E=P&&y(k);P=!1,E&&(k.preventDefault(),k.stopPropagation(),u())}),d.addEventListener("cancel",k=>{k.preventDefault(),u()}),d.addEventListener("close",u),m.addEventListener("submit",async k=>{if(k.preventDefault(),C||w||_||!A()||!m.reportValidity())return;if(!n()){g.value="",p.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",p.hidden=!1,_=!0,S();return}w=!0,p.hidden=!0;let E=g.value;g.value="",M(),S();try{let L=await i(E);if(C)return;L?(p.textContent=L,p.hidden=!1):u()}catch{if(C)return;p.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",p.hidden=!1}finally{w=!1,C||(S(),g.focus())}}),S(),e.append(d);try{d.showModal(),g.focus()}catch{u()}return{dialog:d,dismiss:u}},_i=`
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
`;var Tt=new WeakMap,so=["hass-action","hass-more-info"];function lo(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function ki(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var $l=[...new Set([..._i.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function Fl(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of $l)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=_i,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function Ol(e,t,n,i){let{host:a,options:r,user:o}=e,{index:s,available:l}=ki(a,t);if(!l)return;if(!lo(r,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:d}=Fl(a),m=e.hass.language||e.hass.locale?.language||"en",g=m.startsWith("fr"),p=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?vi(String(r.code)):null),x={};return e.pending=x,new Promise((b,h)=>{let v=()=>{let C=ki(a,t);return Tt.get(a)===e&&e.pending===x&&C.available&&C.index===s&&(!i||i())&&(!a.hass||a.hass.user?.id===o&&a.hass.connection===e.connection)};x.current=v;let _=oo({root:c,lang:m,available:v,onDismiss:()=>{e.pending===x&&(e.pending=void 0),d.remove(),b()},onSubmit:C=>{if(typeof p!="string"||!/^[a-f0-9]{64}$/i.test(p))return g?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(vi(C)!==p.toLowerCase())return g?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!v())return g?"Commande expirée.":"Action expired.";try{b(n())}catch(A){h(A)}}});x.dismiss=_.dismiss})}function zi(e){let t=Tt.get(e);if(t){Tt.delete(e),t.pending?.dismiss();for(let n of so)e.removeEventListener(n,t.intercept,!0)}}function co(e,t,n){let i=t.pin,a=Tt.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(zi(e),!i||i.enabled===!1)return;let r=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(r.delete(s))return;let l=s.composedPath()[0],{index:c}=ki(e,l);if(!lo(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let d=structuredClone(s.detail);if(d&&typeof d=="object")for(let m of Object.getOwnPropertySymbols(s.detail))d[m]=s.detail[m];Ol(o,l,()=>{let m=new CustomEvent(s.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});r.add(m),l.dispatchEvent(m)},d?.[wi])},Tt.set(e,o);for(let s of so)e.addEventListener(s,o.intercept,!0)}var kn=new WeakMap,uo=new WeakMap,po=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function Ai(e){return Array.isArray(e)?e.map(Ai):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,Ai(e[t])])):e}function Wl(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!po(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:o,users:s,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(Ai(c));i.has(d)||i.set(d,c)}return i}function Si(e,t){let n=kn.get(e);n&&(kn.delete(e),n.session?.remove(n,t))}function mo(e){Si(e,!1)}function go(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!o||!po(i.users,a)){Si(e,!0);return}let s=kn.get(e);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.options===i){s.config=t,s.hass=n;return}let l=Wl(i,a,r),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.signature===c){Object.assign(s,{config:t,options:i,hass:n});return}Si(e,!0);let d={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:o,signature:c};if(kn.set(e,d),!l.size)return;let m=uo.get(o);m||uo.set(o,m=new Map);let g=JSON.stringify([a,c]),p=m.get(g);if(!p){let x=e.ownerDocument?.defaultView||window;p=ro(o,a,[...l.values()],x,()=>{m.get(g)===p&&m.delete(g)}),m.set(g,p)}d.session=p,p.add(d),p.start(d)}var Bl={compact:Xt,square:Va,thermostat:ua,cover:ga,humidifier:ya,printer:Pa,gauge:Fa,details:Ba,activities:Qa,room:Tr,panel:jr,header:gr,navigation:hr,weather:$r,wind_rose:Br,flow:Gr,hue:no},Rl={compact:Yt,thermostat:pa,cover:ha,humidifier:va,printer:Ta,activities:Za,room:mn,panel:mn,header:dn,navigation:dn,weather:Ir,wind_rose:Wr,flow:xi,hue:_n},Dl=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Vl(e,t){let n=["header","navigation"].includes(t)?oi(e):void 0,i=new Set([...ue(e),...Ft(e,n)]),a=new Set,r=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(r=!0),s.condition==="screen"&&typeof s.media_query=="string"&&a.add(s.media_query);for(let[l,c]of Object.entries(s))["pin","reactions"].includes(l)||(Dl(c)?i.add(c):typeof c=="object"&&o(c))}}return o(e),{ids:[...i],queries:a,location:r}}var Ci=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static async getConfigElement(){return await import("./ha-signature-editor.js?v=fe8025ca0e61e306"),document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return Ii(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;$i(t,n),t=qi(t,n),this._stop(),this._config=t,this._styles=[],this._fields=rr(t,this._styles),this._watch=Vl(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;if(t==="compact"&&this._config?.compact_mode==="metrics")return 2;if(t==="humidifier")return this._config?.light_entity?4:2;if(t==="hue"&&this._config?.mode==="scene_grid")return Math.max(1,Math.ceil((this._config.items?.length??0)/2));if(t==="hue"&&this._config?.mode==="brightness")return yi(this._config,this._hass?.states?.[this._config.entity])?3:2;if(t==="printer"){let n=this._config??{},{pause:i,resume:a,stop:r}=Mt(this._hass?.entities,n.entity);return 1+(n.camera_entity?4:0)+(n.progress_entity||n.remaining_time_entity||n.end_time_entity||n.layer_entity||n.total_layers_entity||n.stage_entity||n.filament_weight_entity?1:0)+(n.nozzle_entity||n.bed_entity||n.chamber_entity?2:0)+(n.variant==="combined"?4*Math.ceil((n.ams_tray_entities?.length??0)/4):Math.ceil((n.ams_tray_entities?.length??0)/2))+(n.pause_action||n.resume_action||n.stop_action||!n.camera_entity&&n.light_entity||i||a||r?1:0)+(n.sections?.length??0)}return t==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):t==="gauge"?4+(this._config?.sections?.length??0):t==="details"?1+(this._config?.sections?.length??0):t==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return Fi(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),mo(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],Rl[this.constructor.kind]?.(this.shadowRoot),zi(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){this._stop(),this._connection=t.connection,this._templates=or(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()},t.entities),this._templateChanged=!0;let s=()=>{this._dirty=!0,this._schedule()};this._listeners.push(Ki(this._config,t.connection,s));for(let l of this._watch.queries){let c=matchMedia(l);c.addEventListener("change",s),this._listeners.push(()=>c.removeEventListener("change",s))}}if(!r&&i?.entities!==t.entities&&this._templates.refreshPrecision?.(t.entities),co(this,this._config,t),go(this,this._config,t),!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&it(i,t)&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(s=>t.states[s]===i.states[s])&&(n!=="printer"||Object.values(Mt(t.entities,this._renderConfig?.entity)).every(s=>t.states[s]===i.states[s])))return;let o=tr(this._styles,t);(this._templateChanged||o)&&(this._templateChanged=!1,this._renderConfig=this._fields.length||this._styles.length?structuredClone(this._templates.config):this._config,nr(this._renderConfig,this._styles),this._fields.length&&jn(this._config,this._renderConfig)),this._last=t,Bl[n](this.shadowRoot,this._renderConfig,t,this._config)}},ho=window.customCards??=[],fo=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(Cn)){let r=Mn(e);customElements.get(r)||customElements.define(r,class extends Ci{static kind=e}),ho.some(o=>o.type===r)||ho.push({type:r,get name(){return"Signature "+(fo()?t:n)},get description(){return fo()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
