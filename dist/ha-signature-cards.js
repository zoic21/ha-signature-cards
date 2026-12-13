/*! Signature Cards v6.32.1 | GPL-3.0-only */
var jo={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},It=new Map;function Ae(e,t,n=0){let i=e.locale?.number_format,a=i==="system"?void 0:jo[i]??e.locale?.language??e.language,r=i!=="none",o=[a,r,n,t].join("|"),s=It.get(o);return s||(s=new Intl.NumberFormat(a,{minimumFractionDigits:n,maximumFractionDigits:t,useGrouping:r,signDisplay:"negative"}),It.size>=48&&It.clear(),It.set(o,s)),s}function Mn(e,t){let n=e.states?.[t]?.attributes,i=e.entities?.[t]?.display_precision??n?.display_precision??n?.suggested_display_precision;return Number.isInteger(i)&&i>=0&&i<=20?i:void 0}function Le(e,t,n,i){let a=Mn(e,n);if(a!=null)return Ae(e,a,a).format(t);let r=Math.min(20,String(t).split(/[eE]/)[0].split(".")[1]?.length??0);return Ae(e,i??20,i==null?r:0).format(t)}var $i={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function te(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn($i,i)?`var(--${i}-color, ${$i[i]})`:globalThis.CSS?.supports("color",n)?n:t}function K(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Bi(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}var Wi=new WeakMap;function Io(e){let t=Wi.get(e);if(t&&t.source.length===e.length&&t.source.every((a,r)=>a.value===e[r]?.value&&a.color===e[r]?.color))return t.stops;let n=[],i=[];for(let a of e){let r=a?.value,o=a?.color;n.push({value:r,color:o});let s=K(r),l=Bi(o);s!==null&&l&&i.push({at:s,rgb:l})}return i.sort((a,r)=>a.at-r.at),Wi.set(e,{source:n,stops:i}),i}function Fo(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=Io(e.values);if(!n.length)return null;let i=K(t);if(i===null)return"var(--secondary-text-color, #888)";let a=o=>`rgb(${o.join(", ")})`,r=n[0];for(let o=1;o<n.length;o++){let s=n[o];if(i<=s.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let l=(i-r.at)/(s.at-r.at);return a(r.rgb.map((c,u)=>Math.round(c+l*(s.rgb[u]-c))))}r=s}return a(r.rgb)}function Di(e,t){let n=t==="compact"||t==="hue"&&e.mode==="animation",i=e.icon_opacity_unavailable,a=i===.4||i==="0.4",r=n&&e.value_style==="button"&&e.value_background===!1,o=n&&e.secondary_swatch_attribute==="color"&&e.secondary_swatch_empty_attribute==="empty";if(!a&&!r&&!o&&!(n&&Object.hasOwn(e,"icon_rgb_outline")))return e;let s={...e};return a&&(s.dim_unavailable_icon??=!0,delete s.icon_opacity_unavailable),r&&(s.value_style="button_flat",delete s.value_background),o&&(s.show_spool_color??=!0,delete s.secondary_swatch_attribute,delete s.secondary_swatch_empty_attribute),n&&delete s.icon_rgb_outline,s}function Fe(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,s=n.states?.[r?.entity||i]?.state,l=Fo(r,s),c=te(t.color),u=l||te(t.background||t.color);e.style.color=l||te(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${u} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let f=!a||["unknown","unavailable"].includes(a.state),g=K(t.icon_opacity);i&&f&&(t.dim_unavailable_icon===!0?g=.4:t.dim_unavailable_icon==null&&(g=K(t.icon_opacity_unavailable)??g)),e.style.opacity=g===null?"":String(Math.max(0,Math.min(1,g)))}function Ft(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function ot(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||Ft(e))?n:void 0}function Ln(e,t){let n=r=>r.reduce((o,s,l)=>{let c=s/255,u=c<=.04045?c/12.92:((c+.055)/1.055)**2.4;return o+u*[.2126,.7152,.0722][l]},0),i=n(e);return(t==null?[255,28]:[t?28:255]).some(r=>{let o=n(e.map(s=>s*.16+r*.84));return(Math.max(i,o)+.05)/(Math.min(i,o)+.05)<3.05})}function Ot(e,t,n,i){let a=t&&Bi(e.style.color),r=!!(a&&Ln(a,n)),o=te(i,r?"var(--secondary-text-color,#5f6368)":"");e.style.stroke=o,e.style.strokeWidth=o?"1.5px":"",e.style.paintOrder=o?"stroke fill":"",e.toggleAttribute("data-low-contrast",r)}var Pn={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],schedule:["Planning","Schedule","Semaine de chauffage et détail des créneaux par jour.","Weekly heating schedule with daily time slots."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],printer:["Imprimante 3D","3D Printer","Caméra, progression, températures et filaments AMS.","Camera, progress, temperatures, and AMS filaments."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},Tn=e=>"signature-"+e.replaceAll("_","-"),Oo=new Map(Object.keys(Pn).map(e=>["custom:"+Tn(e),e])),Ke=e=>Oo.get(e?.type),Nn={thermostat:"climate",schedule:"schedule",cover:"cover",humidifier:"humidifier",printer:"sensor"},Te=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),Qe={temperature_entity:"room-temperature",humidity_entity:"room-humidity"};function Ri(e,t){if(e=Di(e,t),t!=="room"||!Object.keys(Qe).some(i=>Object.hasOwn(e,i)))return e;let n={...e,sub_buttons:[...e.sub_buttons??[]]};for(let[i,a]of Object.entries(Qe))Te(e[i])&&!n.sub_buttons.some(r=>String(r?.css_class??"").split(/\s+/).includes(a))&&n.sub_buttons.push({entity:e[i],css_class:a}),delete n[i];return n}function Vi(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(Te),o=c=>r.find(u=>u.startsWith(c+".")),s=c=>r.find(u=>a[u]?.attributes?.device_class===c),l=c=>c?{entity:c}:{};if(e==="printer")return l(r.find(c=>c.startsWith("sensor.")&&/_print_status$/.test(c)));if(Nn[e])return l(o(Nn[e]));switch(e){case"compact":return l(n.find(Te)??o("sensor")??r[0]);case"gauge":return l(r.find(c=>{let u=a[c]?.state;return typeof u=="string"&&u.trim()&&Number.isFinite(Number(u))})??o("sensor")??r[0]);case"details":{let c=o("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(o("sensor")??r[0]);case"room":{let c=[];for(let u of["temperature","humidity"]){let f=s(u);f&&c.push({entity:f,css_class:Qe[u+"_entity"]})}return{sub_buttons:c}}case"activities":{let c=o("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(o("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(o("light"))}}function qo(e){return e?.entity?Te(e.entity):!!(e?.name&&e.tap_action)}function Hi(e,t=Ke(e)){let n=Ke(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!Te(e.entity))throw Error("Signature Cards: invalid entity.");let i=Nn[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="humidifier"&&e.light_entity&&(!Te(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(n==="printer"){for(let[a,r]of[["camera_entity",/^(camera|image)\.[a-z0-9_]+$/],["light_entity",/^light\.[a-z0-9_]+$/]])if(e[a]&&!r.test(e[a]))throw Error(`Signature Cards: invalid printer ${a}.`);if(e.ams_tray_entities!=null&&(!Array.isArray(e.ams_tray_entities)||!e.ams_tray_entities.every(Te)))throw Error("Signature Cards: AMS trays must be a list of entities.")}if(["thermostat","cover"].includes(n)&&e.automation_entity&&!Te(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(n==="schedule"&&e.climate_entity&&(!Te(e.climate_entity)||!e.climate_entity.startsWith("climate.")))throw Error("Signature Cards: optional climate entity expected.");if(n==="thermostat"){if(e.schedule_entity&&(!Te(e.schedule_entity)||!e.schedule_entity.startsWith("schedule.")))throw Error("Signature Cards: optional schedule entity expected.");if(e.mode_entity&&!Te(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.climate_controls!=null&&typeof e.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:o,badge:s}=e;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(o!=null&&(!Array.isArray(o)||o.length>3||o.some(l=>!Te(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(s?.entity&&!Te(s.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details","printer"].includes(n)&&e.sections!=null&&(!Array.isArray(e.sections)||e.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!qo(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(e.range){let{entity:a,min:r,max:o,step:s=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,o,s].every(Number.isFinite)||s<=0||r>=o||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((o-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="hue"&&e.mode==="scene_grid"&&e.items!=null&&(!Array.isArray(e.items)||e.items.some(a=>!/^scene\.[a-z0-9_]+$/.test(a?.entity))))throw Error("Signature Cards: each Hue grid item needs a scene entity.");if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!Te(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function Ki(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details","printer"].includes(e)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:e==="panel"&&t.variant==="room_header"&&!t.entity?.startsWith("media_player.")?{columns:"full",rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.compact_mode==="metrics"||t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var $o=/^[a-z0-9_]+\.[a-z0-9_]+$/,Wo=/^(entity|entity_id|entities|entity_ids|primary|secondary|value_secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Bo={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},Do={active:"mdi:exclamation",pending:"mdi:clock-outline"},Ro={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},Fn="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",On=new WeakMap,Ui=new WeakMap,jn=new WeakMap;function $n(e){return typeof e=="string"&&$o.test(e)}function he(e){if(!e||typeof e!="object")return[];let t=On.get(e);if(t)return t;let n=new Set;function i(r){$n(r)&&n.add(r)}function a(r,o){if(typeof r=="string"){if(Wo.test(o)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let s of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(r))for(let s of r)a(s,o);else if(r&&typeof r=="object")for(let[s,l]of Object.entries(r))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(s)||a(l,s)}return i(e.entity),a(e,""),t=Object.freeze([...n]),On.set(e,t),t}function qn(e,t){let n=e?.sensors?.[t];return $n(n)?n:Bo[t]}function kt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function qt(e,t){let n=e?.alert_manager,i=Ke(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(s=>kt(n,s?.alert_manager)):[];(!a||i==="header")&&r.push(n);let o=new Set;for(let s of r)s!==!1&&(o.add(qn(s,"active")),o.add(qn(s,"pending")));return[...o]}var Ji={records:new Map,truncated:!1};function Vo(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),Ji;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),Ji;let o=i.attributes?.alerts_revision;if(o!=null&&a?.revision===o&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let f of l){if(typeof f?.id!="string"||!$n(f.entity_id))continue;let[g,p]=f.id.split(":");if(!g||!p)continue;let x=g==="rule"?null:g,b={id:f.id,pack:x,rule:x?null:p},h=s.get(f.entity_id);h?h.push(b):s.set(f.entity_id,[b])}let c=Number(i.attributes?.alerts_omitted)>0,u={records:s,truncated:c};return e.set(n,{source:i,revision:o,count:r,index:u}),u}function In(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function Ho(e,t,n,i){let a=In(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let l of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(l.pack??l.rule))continue;let c,u;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(a?.packs||{},l.pack))continue;c=In(n?.packs,l.pack),u=In(a?.packs,l.pack)}let f=[u,a,c,n];i==="pending"&&f.find(g=>g?.ignore_pending!=null)?.ignore_pending===!0||(!r||l.id<r.record.id)&&(r={record:l,policies:f})}if(!r)return null;let o=Ro[i],s=Do[i];for(let l of r.policies.reverse()){o=te(l?.colors?.[i],o);let c=l?.icons?.[i];typeof c=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(c)&&(s=c)}return{id:r.record.id,entity:t,state:i,icon:s,color:o}}function $t(e,t,n=he(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=Ui.get(a);r||Ui.set(a,r=new Map);let o=!1;for(let s of["active","pending"]){let l=Vo(r,e,qn(i,s));o||=l.truncated;for(let c of n){let u=l.records.get(c);if(!u)continue;let f=Ho(u,c,i,s);if(f)return{...f,truncated:o}}}return null}function be(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=$t(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",r),o.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${Fn})`,o.style.boxShadow=`0 0 0 2px ${Fn}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function ze(e,t,n,i){let a=n?.alert_manager?.color_card===!0?$t(t,n,i):null,r=jn.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),jn.delete(e);return}let o=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${Fn})`,jn.set(e,{original:o,applied:e.style.backgroundColor})}function Wn(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(On.set(t,Object.freeze([...new Set([...he(e),...he(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>Wn(n,t.items?.[i])))}function Ce(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function Z(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function et(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function Gi(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return Z(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}var Xi=new WeakMap;function Pe(e,t,n,i){let a=t.states?.[n],r=i.illustration||i.image,o=Xi.get(e),s=[n,i.icon,!!a,a?.attributes?.icon,a?.attributes?.entity_picture,t.themes?.darkMode,typeof r=="object"?JSON.stringify(r):r];if(!o||s.some((c,u)=>c!==o.key[u])){let c=Ko(t,n,i);return o?o.element.replaceWith(c):e.append(c),Xi.set(e,{key:s,element:c}),c}let{element:l}=o;return l.localName==="ha-state-icon"&&(l.hass=t,l.stateObj=a),l}function Ko(e,t,n){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,o=r==null?null:r?a.image_dark:a.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&et(s),c=l||et(o)||et(a.image)||!i&&!n.icon&&et(s);if(!c)return Gi(e,t,n);let u=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),f=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),g=r?a.index_dark??a.index:a.index,p=Number(g??0),x=!l&&(u>1||f>1);if(x&&(!Number.isInteger(p)||p<0||p>=f*u||g==="")){let y=document.createElement("span");return y.dataset.artwork="empty",y.setAttribute("aria-hidden","true"),y}let b=document.createElement("img");b.alt="",b.draggable=!1,b.decoding="async";let h=document.createElement("span");if(h.dataset.artwork=x?"atlas":"image",h.setAttribute("aria-hidden","true"),h.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",b.addEventListener("error",()=>h.replaceChildren(Gi(e,t,n)),{once:!0}),x){let y=(w,k)=>k===1?0:Math.max(-50,Math.min(50,Number(w)||0));b.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(b.style,{width:u*100+"%",height:f*100+"%",left:-(p%u*100+y(a.offset_x,u))+"%",top:-(Math.floor(p/u)*100+y(r?a.offset_y_dark??a.offset_y:a.offset_y,f))+"%"})}else b.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return b.src=c,h.append(b),h}function xe(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Bn=new WeakMap;function ae(e,t,n,i,a={}){let r=Bn.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let o={hass:t,host:n,entityId:i,config:a};Bn.set(e,o);let s,l,c,u=!1,f=!1,g=h=>{let y=o.config[h+"_action"];return y&&y!=="none"&&y.action!=="none"},p=h=>{e.isConnected&&!e.disabled&&xe(o.hass,o.host,o.entityId,o.config[h+"_action"],e)},x=h=>{for(let y of h.composedPath()){if(y===e)break;if(y?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Bn.has(y))return!0}return!1},b=()=>{clearTimeout(s),c=null};e.addEventListener("pointerdown",h=>{x(h)||h.button!==0||h.isPrimary===!1||(b(),f=u=!1,c=[h.clientX,h.clientY],g("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,u=!0,p("hold")},500)))}),e.addEventListener("pointermove",h=>{c&&Math.hypot(h.clientX-c[0],h.clientY-c[1])>8&&(f=!0,b())});for(let h of["pointercancel","pointerleave"])e.addEventListener(h,()=>{c&&(f=!0),b()});e.addEventListener("pointerup",b),e.addEventListener("contextmenu",h=>{!x(h)&&g("hold")&&h.preventDefault()}),e.addEventListener("click",h=>{if(!x(h)){if(h.stopPropagation(),u||f){u=f=!1;return}if(!g("double_tap")||h.detail===0){p("tap");return}l!=null?(clearTimeout(l),l=null,p("double_tap")):l=setTimeout(()=>{l=null,p("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",h=>{!x(h)&&!h.repeat&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),h.stopPropagation(),p("tap"))}))}var Uo=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function st(e,t){return e.formatEntityStateToParts===t.formatEntityStateToParts&&e.formatEntityState===t.formatEntityState&&e.formatEntityAttributeValueToParts===t.formatEntityAttributeValueToParts&&e.formatEntityAttributeValue===t.formatEntityAttributeValue}function ve(e,t,n){let i=e.states?.[t],a=n?i?.attributes?.[n]:i?.state,o=K(a)!==null;if(o){let f=n?e.formatEntityAttributeValueToParts?.(i,n):e.formatEntityStateToParts?.(i);if(f){let g=f.map(b=>b.value).join(""),p=f.find(b=>b.type==="unit")?.value??"",x=p?f.filter(b=>b.type!=="unit").map(b=>b.value).join("").trim():g;return{text:g,value:x,unit:p,numeric:o}}}let s=o&&!n?String(i?.attributes?.unit_of_measurement??""):"";if(o&&!(n?e.formatEntityAttributeValue:e.formatEntityState)){let f=Le(e,a,n?void 0:t);return{value:f,unit:s,text:s?`${f} ${s}`:f,numeric:o}}let l=String(Ce(e,t,n)??"—"),c=s&&l.endsWith(s)?l.slice(0,-s.length).trimEnd():l,u=s&&!l.endsWith(s)?`${l} ${s}`:l;return{value:c,unit:s,text:u,numeric:o}}function Ue(e,t,n){let i=ve(e,t,n.attribute);return n.numeric_only&&!i.numeric?"—":i.text}function De(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return Uo.test(r)?{text:ve(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?ve(e,i).text:String(t.text),entity:i}}function Jo(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function Dn(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var Go=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function Yi(e){return typeof e?.condition=="string"&&(!Go.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function Zi(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:u,...f}=e;return u.length&&(f.weekday=u),f}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=u=>({...r,entity_id:u,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function Xo(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function Yo(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function Rn(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(Yi(t))return i?i(t):Zo(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>Rn(e,l,n,i));if(a==="and")return Xo(o);let s=Yo(o);return a==="not"&&s!==void 0?!s:s}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let o=e.states?.[r],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=Jo(e,t.state??t.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:Dn(e,t.below),s=t.above==null?-1/0:Dn(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],u=Dn(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(u)&&u>s&&u<o})}}function Oe(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>Rn(e,a,n,i)===!0):typeof t=="object"&&Rn(e,t,n,i)===!0}var Vn=new WeakMap;function Zo(e,t,n){return Vn.get(e)?.get(JSON.stringify(Zi(t,n)))?.result}function Qi(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=Vn.get(t);i||Vn.set(t,i=new Map);let a=new Set;function r(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(g=>r(g,l));return}if(!Yi(s)){r(s.conditions,l);return}let c=Zi(s,l),u=JSON.stringify(c);if(a.has(u))return;a.add(u);let f=i.get(u);f||(f={listeners:new Set},i.set(u,f),f.subscription=Promise.resolve().then(()=>t.subscribeMessage(g=>{let p=typeof g.result=="boolean"?g.result:void 0;if(f.result!==p){f.result=p;for(let x of f.listeners)x()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),f.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(u=>o(u,l));return}let c=s.entity||l;r(s.visibility,c)}for(let s of["sub_buttons","information","items"])o(e[s],e.entity);return()=>{for(let s of a){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function m(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function N(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function tt(e,t,n,i=/\*\*([^*\n]+)\*\*/g){let a=String(t??"");if(!(e._secondaryText===a&&e._secondaryBold===n)){if(e._secondaryText=a,e._secondaryBold=n,!n||!a.includes("**")){e.textContent=a;return}e.replaceChildren(...a.split(i).map((r,o)=>{if(o%2===0)return document.createTextNode(r);let s=m("strong");return s.textContent=r,s}))}}function nt(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var lt=`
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
`,Qo=e=>e;function es(e,t=m("button","select-face")){let n=!t.firstChild,i=n?m("span","selector-icon",t):null,a=n?m("span","caption",t):null,r=Z("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let o=m("div","sub selector"),s=m("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(t);let l=m("select","selector-fallback",o),c=[],u,f,g,p=[],x;function b(y,w){l.disabled||y===g||!c.includes(y)||e(y,w)}s.addEventListener("wa-select",y=>b(y.detail?.item?.value,t)),l.addEventListener("change",()=>{let y=l.value;l.value=g,b(y,l)});function h({values:y,value:w,label:k,caption:E,glyph:z,disabled:A=!1,optionLabel:C=Qo}){c=y;let d=JSON.stringify(c);if(d!==u||C!==f){for(let P of p)P.remove();p=c.map(P=>{let v=m("ha-dropdown-item");return v.setAttribute("value",P),N(v,C(P)),v}),s.append(...p),l.replaceChildren(...c.map(P=>new Option(C(P),P))),u=d,f=C}g=w,l.value=g;for(let P of p)P.toggleAttribute("selected",P.getAttribute("value")===g);l.disabled=t.disabled=A||!c.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",k),t.setAttribute("aria-label",k),t.title=k,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(N(a,E),z!==x&&(i.replaceChildren(...z?[Z(z)]:[]),x=z),i.hidden=!z)}return{el:o,face:t,chevron:r,select:l,update:h}}function Je(e,t,n){let i,a=es((r,o)=>{let{hass:s,id:l,domain:c,media:u}=i;xe(s,e,l,{action:"perform-action",perform_action:c+(u?".select_source":".select_option"),target:{entity_id:l},data:u?{source:r}:{option:r}},o)},t);return{...a,update(r,o,s,l=!1,c={}){let u=o?.split(".")[0],f=u==="media_player",g=r.states?.[o],p=g?.attributes?.[f?"source_list":"options"],x=Array.isArray(p)?p:[],b=(f?g?.attributes?.source:g?.state)??"",h=s||g?.attributes?.friendly_name||o||"—",y=n?x.includes(b)?n(b):"—":f?b:g&&Ce(r,o);i={hass:r,id:o,domain:u,media:f},a.update({values:x,value:b,label:h,optionLabel:n,caption:c.show_state===!1?c.name:y||c.name||h,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(u)||["unknown","unavailable"].includes(g?.state)})}}}function At(e){return e==="playing"||e==="buffering"}function Wt(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),o=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||o<i)}}function Ve(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var zt=new Map,St=new Set,it,Hn;function Kn(){St.size&&!document.hidden?Hn??=setInterval(ta,1e3):(clearInterval(Hn),Hn=void 0)}function ta(){if(!document.hidden)for(let e of St)zt.get(e)?.()}function ea(){ta(),Kn()}function Bt(e,t){return it||(it=new IntersectionObserver((n,i)=>{if(i===it){for(let{target:a,isIntersecting:r,intersectionRect:o}of n){let s=zt.get(a);s&&(r&&o.width>0&&o.height>0?(St.add(a),document.hidden||s()):St.delete(a))}Kn()}},{threshold:Number.EPSILON}),document.addEventListener("visibilitychange",ea)),zt.set(e,t),it.observe(e),()=>{zt.delete(e),St.delete(e),it.unobserve(e),zt.size||(it.disconnect(),it=void 0,document.removeEventListener("visibilitychange",ea)),Kn()}}var ts=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),ns={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Dt(e){let t=e.entity?.split(".")[0],n=ns[t]||(ts.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function Jn(e,t="°C"){if(!Rt(e))return null;let n=e.attributes;return Xn(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function is(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?Jn(e,n):Xn(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function Gn(e){let t=e?.attributes||{};return Xn(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function Xn(e,t,n,i,a){let[r,o,s,l]=[t,n,i,a].map(K);if([r,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(e?.state))return null;let c=u=>Math.min(s,Math.max(o,Number((r+u*l).toFixed(10))));return{value:r,min:o,max:s,step:l,down:c(-1),up:c(1)}}function Rt(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function Ct(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function ct(e,t){e.setAttribute("aria-label",t),e.title=t}function Un(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Re(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Vt(e,t,n){let i=t.entity,a=i?.split(".")[0],r=Dt(t),o=[],s,l,c,u,f,g=()=>xe(s,n,i,{action:"more-info"}),p=(h,y={})=>xe(s,n,i,{action:"perform-action",perform_action:`${a}.${h}`,target:{entity_id:i},data:y}),x=(h,y=t)=>{t=y,s=h,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let w of o)w();e.hidden=![...e.children].some(w=>!w.hidden)};function b(h,y,w,k,E,z){let A=Un(e);return A.append(Z(h)),A.addEventListener("click",k),o.push(()=>{ct(A,Ct(s,y,w)),A.hidden=z?!z():!1,A.disabled=c||(E?!E():!1)}),A}if(r==="toggle"){let h=Un(e,"switch");h.setAttribute("role","switch"),h.addEventListener("click",()=>xe(s,n,i,{action:"toggle"})),o.push(()=>{ct(h,l?.attributes?.friendly_name||t.name||i),h.setAttribute("aria-checked",String(l?.state==="on")),h.disabled=c})}else if(["number","climate","humidity"].includes(r)){let E=function(C){if(u||!f||f[C]===f.value)return;u={before:f.value,timer:setTimeout(()=>{u=void 0,x(s)},5e3)};let d=f[C];x(s),p(`set_${w}`,{[w]:d})},h=r==="climate",y=r==="humidity",w=h?"temperature":y?"humidity":"value",k=()=>y?"%":h?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{f=y?Gn(l):is(l,h,k()),u&&u.before!==f?.value&&(clearTimeout(u.timer),u=void 0)});let z=()=>y?l?.attributes?.humidity!=null:!h||Rt(l);b("mdi:minus","Diminuer","Decrease",()=>E("down"),()=>f&&f.down!==f.value&&!u,z);let A=Un(e);A.addEventListener("click",g),o.push(()=>{A.hidden=!z();let C=f?.value;A.textContent=C==null?"—":!h&&!y?Le(s,l.state,i)+(k()?" "+k():""):`${Ae(s,10).format(C)}${k()?` ${k()}`:""}`,ct(A,`${Ct(s,"Détails","Details")} · ${A.textContent}`)}),b("mdi:plus","Augmenter","Increase",()=>E("up"),()=>f&&f.up!==f.value&&!u,z)}else if(r==="cover"){let y=function(w){if(l?.attributes?.assumed_state)return!0;let k=K(l?.attributes?.current_position);return w?l?.state!=="opening"&&(k===null?l?.state!=="open":k<100):l?.state!=="closing"&&(k===null?l?.state!=="closed":k>0)},h=w=>Re(l,w);b("mdi:chevron-up","Ouvrir","Open",()=>p("open_cover"),()=>y(!0),()=>h(1)),b("mdi:stop","Arrêter","Stop",()=>p("stop_cover"),null,()=>h(8)),b("mdi:chevron-down","Fermer","Close",()=>p("close_cover"),()=>y(!1),()=>h(2))}else if(r==="media"){let h=()=>At(l?.state),y=()=>["off","standby"].includes(l?.state),w=()=>y()?"turn_on":"turn_off";b("mdi:power","Marche / arrêt","Power",()=>p(w()),null,()=>!t.hide?.power_button&&Re(l,y()?128:256)),b("mdi:skip-previous","Précédent","Previous",()=>p("media_previous_track"),()=>!y(),()=>!t.hide?.previous_button&&Re(l,16)),b("mdi:skip-next","Suivant","Next",()=>p("media_next_track"),()=>!y(),()=>!t.hide?.next_button&&Re(l,32));let k=()=>h()?Re(l,1)?"media_pause":"media_stop":"media_play",E=b("mdi:play","Lecture","Play",()=>p(k()),()=>!y(),()=>!t.hide?.play_pause_button&&Re(l,h()?4097:16384));o.push(()=>{let d=k(),P={media_pause:"pause",media_stop:"stop",media_play:"play"}[d];E.firstChild.icon=`mdi:${P}`;let v=d==="media_stop"?Ct(s,"Arrêter","Stop"):h()?"Pause":Ct(s,"Lecture","Play");ct(E,v)});let z=b("mdi:volume-high","Couper le son","Mute",()=>p("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!y(),()=>!t.hide?.volume_button&&Re(l,8));o.push(()=>{let d=l?.attributes?.is_volume_muted===!0;z.firstChild.icon=d?"mdi:volume-off":"mdi:volume-high",z.setAttribute("aria-pressed",String(d)),d&&ct(z,Ct(s,"Rétablir le son","Unmute"))});let A=()=>!t.hide?.volume_button&&Re(l,1024)&&!Re(l,4);b("mdi:volume-minus","Baisser le volume","Volume down",()=>p("volume_down"),()=>!y(),A),b("mdi:volume-plus","Monter le volume","Volume up",()=>p("volume_up"),()=>!y(),A);let C=document.createElement("input");C.type="range",C.min="0",C.max="100",C.step="1",e.append(C),C.addEventListener("change",()=>{p("volume_set",{volume_level:Number(C.value)/100})===!1&&(C.value=String(Math.round((K(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let d=K(l?.attributes?.volume_level);C.hidden=t.hide?.volume_button===!0||!Re(l,4),C.disabled=c||y()||d===null,C.matches(":active")||(C.value=String(Math.round((d??0)*100))),ct(C,"Volume"),C.setAttribute("aria-valuetext",`${C.value} %`)})}else if(r==="select"){let h=Je(n);e.append(h.el),o.push(()=>h.update(s,i,t.name,c,{...t,show_state:!0}))}return{update:x,dispose(){clearTimeout(u?.timer)}}}function na(e,t,n){let{entity:i,min:a,max:r,step:o=1,end_value:s,unit:l=""}=t,c=m("div","range",e),u=m("output","range-value",c),f=m("input","range-input",c),g=m("span","range-error",c);g.hidden=!0,g.setAttribute("role","alert"),f.type="range",f.min=a,f.max=s==null?r:r+o,f.step=o;let p,x,b=!1,h;function y(A){let C=A==null?"—":A===s?s:[A,l].filter(d=>d!=="").join(" ");c.style.setProperty("--range-fill",(Number(f.value)-a)/(Number(f.max)-a)*100+"%"),N(u,C),f.setAttribute("aria-valuetext",C)}let w=i.split(".")[0],k=(A,C)=>w==="input_text"?A===C:Number(A)===K(C),E=()=>s!=null&&Number(f.value)>r?s:f.value;function z(A,C=t){t=C,c.style.setProperty("--range-accent",te(t.color,"")),p=A;let d=p.states?.[i],P=d?.state;if(x!==void 0&&k(x,P)&&(clearTimeout(h),x=void 0),f.disabled=!d||["unknown","unavailable"].includes(P)||x!==void 0,f.setAttribute("aria-label",t.label||d?.attributes?.friendly_name||i),x!==void 0||b)return;let v=P!=null&&P!==""&&Number.isFinite(Number(P));f.value=s!=null&&P===s?f.max:v?Math.min(Number(P),r):a,y(s!=null&&P===s||v?P:null)}f.addEventListener("input",()=>{b=!0,g.hidden=!0,y(E())});for(let A of["blur","pointercancel"])f.addEventListener(A,()=>{b=!1,z(p)});return f.addEventListener("change",()=>{b=!1;let A=E();if(k(A,p.states[i]?.state)){z(p);return}if(xe(p,n,i,{action:"perform-action",perform_action:w+".set_value",target:{entity_id:i},data:{value:w==="input_text"?A:Number(A)}},f)===!1){z(p);return}x=A,f.disabled=!0,h=setTimeout(()=>{x=void 0,N(g,(p.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),g.hidden=!1,z(p)},8e3)}),{update:z,dispose(){clearTimeout(h)}}}var $={fontFamily:'var(--signature-font-family, var(--ha-font-family-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif))',background:"var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",radius:"var(--signature-card-border-radius, 22px)",border:"1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color, #202124) 5%, transparent))",shadow:"var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / 3.5%)))",hoverOpacity:"var(--signature-card-hover-opacity, .03)"};var Ht=`
:host { display:block; min-width:0; container-type:inline-size; }
* { box-sizing:border-box; }
:host([hidden]),[hidden] { display:none !important; }
ha-card {
  --radius:${$.radius};
  --inner-radius:max(0px,calc(var(--radius) - 1px));
  --surface:${$.background};
  --command:var(--signature-control-background,color-mix(in srgb,var(--primary-text-color,#202124) 5%,var(--surface)));
  --pill:max(0px,calc(var(--radius) - 10px));
  display:flex; flex-wrap:wrap; align-items:center; gap:4px; position:relative; isolation:isolate;
  min-width:0; min-height:56px; padding:5px 9px; border-radius:var(--radius);
  background:var(--surface); color:var(--primary-text-color,#202124);
  border:${$.border};
  box-shadow:${$.shadow};
  font-family:${$.fontFamily};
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
@media (hover:hover) { .no-hover .main:hover { background:transparent; } ha-card:not(.no-hover) .main:hover { background:color-mix(in srgb,currentColor calc(${$.hoverOpacity}*100%),transparent); } }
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
`;var Kt=new WeakMap,Ut={action:"more-info"},aa={action:"none"},as=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function rs(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&as.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function os(e){let t=Math.round(e);return(t-e===.5&&t%2===1?t-1:t)+" %"}function ss(e,t,n=Dt(t)){let{fill:i,entity:a}=t;if(!i||i.enabled===!1||n!=="none"&&n!=="toggle")return null;let r=e.states?.[a],o=K(r?.state),s=i.reference_entity&&e.states?.[i.reference_entity],l=K(i.reference_entity?s?.state:i.max),u=(!i.reference_entity||(r?.attributes?.unit_of_measurement??"")===(s?.attributes?.unit_of_measurement??""))&&o!==null&&l>0?100*o/l:null,f=Number.isFinite(u),g=f?Math.min(100,Math.max(0,u)):null,p=o===null||o<=0?i.empty_color:void 0,x;if(i.show_percentage===!0&&t.secondary==null){let b=Math.max(0,K(i.min_percentage)??0);x=f&&u>=b?os(u):""}return{width:g,text:x,emptyColor:p}}function ls(e,t){if(t.state==null)return ve(e,t.entity,t.attribute);let n=String(t.state),i=n.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);return{text:n,value:i?i[1].trim():n,unit:i?.[2]||"",numeric:K(n)!==null||!!i}}function ia(e,t,n,i,a=!1){e.hidden=!i.text,e.classList.toggle("action",!!i.entity),e.tabIndex=i.entity?0:-1,i.entity&&ae(e,t,n,i.entity,{tap_action:Ut}),tt(e,i.text,a,/\*\*([^*]+)\*\*/g)}function cs(e,t,n,i,a,r){let o=n.entity||a.entity;if(n.type==="select"){let y=Je(i);e.append(y.el),y.el.dataset.pinIndex=String(r+1);let w=m("span","sub-detail",y.face);return(k,E)=>{y.el.dataset.classes=E.css_class||"",y.el.style.maxWidth=Number.isFinite(E.width)?E.width+"px":"",y.el.classList.toggle("flat",E.show_background===!1),y.face.classList.toggle("inline-subtitle",!!E.subtitle&&E.subtitle_position==="inline"),w.hidden=!E.subtitle,N(w,E.subtitle),y.el.hidden=!Oe(k,E.visibility,o),y.update(k,o,E.name,!1,E)}}let s=n.type==="mode_badge"&&a.show_icon!==!1,l=n.type==="switch",c=a.compact_mode==="metrics"&&!s&&!l&&!!n.entity&&n.show_state!==!1,u=m("button",s?"mode-badge":l?"switch":"sub",s?t:e);u.dataset.pinIndex=String(r+1);let f=!l&&!s&&n.show_icon!==!1?m("span","sub-icon",u):null,g=l?null:m("span",c?"measurement-label":"caption",u),p=c?m("span","measurement-reading",u):null,x=p&&m("span",null,p),b=p&&m("span","measurement-unit",p);u.classList.toggle("measurement",c);let h=!l&&!s&&n.subtitle!=null?m("span","sub-detail",u):null;return l&&u.setAttribute("role","switch"),(y,w)=>{if(u.hidden=!Oe(y,w.visibility,o),u.hidden)return;let k=y.states?.[o];u.dataset.classes=w.css_class||"",u.style.width=Number.isFinite(w.width)?w.width+"px":"",u.classList.toggle("flat",w.show_background===!1||w.color_thresholds?.background===!1),h&&(h.hidden=!w.subtitle,N(h,w.subtitle));let E=f&&w.show_icon!==!1&&!!(w.icon||w.image||w.illustration||w.show_icon===!0||!w.show_state&&!w.name);f&&(f.hidden=!E);let z=w.name??(w.show_name||s||c?k?.attributes?.friendly_name:"");s&&!w.name&&(z=k?.state==="on"?"Auto":k?.state==="off"?(y.language||"").startsWith("fr")?"Manuel":"Manual":"—");let A=w.show_state??(!E&&!z&&!l),C=w.show_name===!1?"":z,d;if(c){let L=ve(y,o,w.attribute),M=w.numeric_only&&!L.numeric;d=M?"—":L.text,N(g,C),g.hidden=!C,N(x,M?"—":L.value),N(b,L.unit),b.hidden=!L.unit||M}else d=A?Ue(y,o,w):"";let P=[C,d].filter(Boolean).join(" "),v=String(P||z||k?.attributes?.friendly_name||o||"—"),T=K(w.opacity);if(u.style.opacity=T===null?"":String(Math.max(0,Math.min(1,T))),l?u.style.setProperty("--switch-accent",te(w.color,"")):u.style.color=te(w.color,""),u.style.backgroundColor=!l&&(s||w.show_background!==!1)?te(w.background,""):"",u.style.setProperty("--sub-border",te(w.border_color,"transparent")),u.setAttribute("aria-label",[v,w.subtitle].filter(Boolean).join(" · ")),u.title=v,g&&!c&&N(g,s?v.charAt(0):P),l&&(u.disabled=!k||["unknown","unavailable"].includes(k.state),u.setAttribute("aria-checked",String(k?.state==="on"||k?.state==="locked")),u.disabled)){let L=(y.language||"").startsWith("fr")?"Indisponible":"Unavailable";u.title=v+" · "+L,u.setAttribute("aria-label",u.title)}E&&(Pe(f,y,o,w),w.color||w.icon_color||w.color_thresholds?(Fe(f,{...w,show_background:!1},y,o),w.color_thresholds&&w.color_thresholds.background!==!1&&w.show_background!==!1&&(u.style.backgroundColor=`color-mix(in srgb, ${f.style.color} 16%, var(--surface))`)):f.hasAttribute("style")&&f.removeAttribute("style"));let S=l||s?{action:"toggle"}:o?Ut:aa;ae(u,y,i,o,{...w,tap_action:w.tap_action??S})}}function ds(e,t){return["compact_mode","controls","control_layout","sub_button_layout","sub_buttons_position","sub_button_columns","text_value_size","show_icon","commands_only","presence_indicators","value_style","value_background"].some(n=>e[n]!==t[n])?!0:(e.sub_buttons??[]).some((n,i)=>{let a=t.sub_buttons[i];return n?.type!==a?.type||n?.group_name!==a?.group_name||n?.show_state!==a?.show_state||n?.show_icon!==a?.show_icon})}function us(e,t,n){let i=m("style");i.textContent=Ht;let a=m("ha-card"),r=t.compact_mode==="metrics";a.classList.toggle("compact-metrics",r),a.classList.toggle("commands-only",t.commands_only===!0),a.classList.toggle("presence-indicators",t.presence_indicators===!0),a.classList.toggle("controls-stacked",t.control_layout==="stacked"),a.classList.toggle("subs-below",t.sub_button_layout==="below"),a.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(a.classList.add("subs-columns"),a.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&a.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(i,a);let o=m("div","gauge",a),s=m("button","main",a),l=m("div","identity",a),c=m("span","icon-box",l),u=m(t.icon_actions?"button":"span","icon",c),f=m("span","words",l),g=m("span","name",f),p=m("button","secondary",f),x=t.tap_action?.action??t.tap_action??(t.entity?"more-info":"none");if(r&&["navigate","more-info"].includes(x)){let I=Z("mdi:chevron-right");I.className="compact-chevron",l.append(I)}let b=t.value_style==="button_flat",h=(t.value_style==="button"||b)&&!!t.entity,y=t.value_secondary!=null?m("div","value-stack",a):null,w=m(t.entity?"button":"span","value",y??a),k=m("span","reading",w),E=m("span","unit",w),z=y&&m("button","value-detail",y),A=m("div","subs",a),C=m("div","controls",a);t.sub_buttons_position==="end"&&a.append(A);let d=t.range&&na(a,t.range,e.host);a.classList.toggle("has-range",!!d);let P=Vt(C,t,e.host),v=new Map;function T(I){if(!I)return A;if(!v.has(I)){let F=m("div","lane",A);F.dataset.group=I,v.set(I,F)}return v.get(I)}let S=(t.sub_buttons??[]).map((I,F)=>I&&cs(T(I.group_name),c,I,e.host,t,F)),L,M={root:e,config:t,rawConfig:n,card:a,update:q,dispose(){P.dispose(),d?.dispose()}};function q(I,F){M.config=F;let U=he(F),B=F.entity,W=I.states?.[B],ee=Dt(F),re=F.compact_mode==="value",Y=F.name??W?.attributes?.friendly_name??B??"—",pe=!!B||[F.tap_action,F.hold_action,F.double_tap_action].some(Boolean),ie=F.tap_action??(B?Ut:aa);s.hidden=!pe||F.presence_indicators===!0,s.setAttribute("aria-label",String(Y)),ae(s,I,e.host,B,{...F,tap_action:ie});let Q=ss(I,F,ee);a.style.setProperty("--accent",te(Q?.emptyColor||F.color)),a.dataset.controlKind=ee,a.classList.toggle("no-hover",F.hover===!1),a.classList.toggle("tinted",String(F.color_background).toLowerCase()==="true"),a.style.borderColor=te(F.border_color,"");let O=K(F.flat_button_padding);if(O!==null&&a.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,O))}px`),o.hidden=Q?.width==null,o.hidden||a.style.setProperty("--fill",`${Q.width}%`),g.hidden=F.show_name===!1,g.classList.toggle("two-lines",F.name_lines===2||!re),N(g,String(Y)),w.hidden=!re||F.show_state===!1||["number","climate","humidity"].includes(ee)||!B&&F.state==null,y&&(y.hidden=w.hidden),!w.hidden){let X=ls(I,F);w.classList.toggle("button",h),w.classList.toggle("flat",b||F.value_background===!1),w.classList.toggle("textual",!X.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(X.value)),B&&(ae(w,I,e.host,B,{tap_action:Ut}),w.setAttribute("aria-label",`${Y} · ${X.text}`)),N(k,X.value),N(E,X.unit),E.hidden=!X.unit,y&&ia(z,I,e.host,De(I,F.value_secondary,B))}let R=De(I,F.secondary,B);Q?.text!=null?R.text=Q.text:F.secondary==null&&!re&&F.show_state!==!1&&(B||F.state!=null)&&(R.text=ee==="media"&&W?.attributes?.media_title?[W.attributes.media_title,W.attributes.media_artist].filter(Boolean).join(" · "):String(F.state??ve(I,B,F.attribute).text)),p.classList.toggle("multiline",F.multiline===!0||re&&(F.secondary!=null||Q?.text!=null)&&F.multiline!==!1),ia(p,I,e.host,R,F.secondary_bold);let V=F.show_spool_color?"color":F.secondary_swatch_attribute,oe=F.show_spool_color?"empty":F.secondary_swatch_empty_attribute,de=W?.attributes?.[V];if(F.show_spool_color!==!1&&V&&R.text&&!["unknown","unavailable"].includes(W?.state)&&W?.attributes?.[oe]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(de)&&!(de.length===9&&de.endsWith("00"))){let X=m("span","secondary-swatch");X.style.backgroundColor=de.slice(0,7),p.querySelector(".secondary-swatch")?.remove(),p.prepend(X)}else p.querySelector(".secondary-swatch")?.remove();l.hidden=!!F.commands_only||F.presence_indicators===!0,F.icon_actions&&(u.setAttribute("aria-label",F.icon_actions.label||Y),ae(u,I,e.host,B,F.icon_actions)),Pe(u,I,B,F);let ue=F.icon_rgb&&ot(W),ge=ue?"rgb("+ue.join(", ")+")":Q?.emptyColor;Fe(u,ge?{...F,color:ge,icon_color:ge}:rs(F,W,ee),I,B),u.style.stroke=ue&&Ln(ue)?"var(--primary-text-color)":"",u.style.strokeWidth=u.style.stroke?"1.5px":"",u.hidden=F.show_icon===!1,L?.remove(),L=be(I,F,U),L?(c.append(L),c.style.minWidth=u.hidden?"16px":""):c.style.minWidth="",c.hidden=u.hidden&&!L,S.forEach((X,me)=>X?.(I,F.sub_buttons[me]));for(let X of v.values())X.hidden=![...X.children].some(me=>!me.hidden);A.hidden=![...A.children].some(X=>!X.hidden),d?.update(I,F.range),P.update(I,F),ze(a,I,F,U),F.commands_only&&nt(M,!A.hidden||e.host.editMode||e.host.preview)}return M}function Jt(e,t,n,i=t){let a=Kt.get(e);if(!a||a.rawConfig!==i||a.card.parentNode!==e||a.config!==t&&ds(a.config,t)){let r=a?.ownsHidden;a?.dispose(),a=us(e,t,i),a.ownsHidden=r,Kt.set(e,a),r&&!t.commands_only&&nt(a,!0)}a.update(n,t)}function Gt(e){let t=Kt.get(e);t&&nt(t,!0),t?.dispose(),Kt.delete(e)}function Ge(e,{intervals:t=10,majorEvery:n=5,labels:i=!1}={}){let a=m("div","scale",e),r=m("div","ticks",a);r.setAttribute("aria-hidden","true");let o=m("div","graduations",r),s=Array.from({length:t+1},(c,u)=>{let f=m("span","mark",o);return f.style.setProperty("--mark",u/t*100+"%"),f.toggleAttribute("data-major",u%n===0),f});m("span","knob",r);let l=m("input","ruler",a);if(l.type="range",i){let c=m("div","ruler-labels",a);c.setAttribute("aria-hidden","true");for(let u=0;u<=t;u+=n)m("span","",c).textContent=String(u/t*100)}return{scale:a,input:l,setBounds(c,u,f){l.min=String(c),l.max=String(u),l.step=String(f)},paint(c,u,f){f||(l.value=String(c));let g=Number(l.min),p=Number(l.max),x=Math.min(1,Math.max(0,(c-g)/(p-g)));a.style.setProperty("--position",x*100+"%"),s.forEach((b,h)=>b.toggleAttribute("data-reached",h/t<=x)),l.setAttribute("aria-valuetext",u)}}}function Xt(e,t,n,i){let a=typeof i=="string"?i:i?.action,r=m("span","mode-badge",t),o=a&&a!=="none"?m("button","mode-toggle",e):null;return r.setAttribute("role","img"),o&&r.setAttribute("aria-hidden","true"),(s,l,c,u=!1)=>{let f=l.mode_badge,g=String(f?.state??s.states?.[l.automation_entity]?.state??"").trim().toLowerCase(),p=g==="on"||g==="auto",x=["off","manuel","manual"].includes(g);if(r.hidden=!p&&!x||u&&!f,o&&(o.hidden=r.hidden),r.hidden)return;let b=p?c?"Automatique":"Automatic":c?"Manuel":"Manual";if(r.dataset.auto=String(p),N(r,p?"A":"M"),r.setAttribute("aria-label",b),o){let h=c?"Basculer le mode":"Switch mode";o.setAttribute("aria-label",`${b} · ${h}`),o.title=o.getAttribute("aria-label"),ae(o,s,n,l.automation_entity||l.entity,{tap_action:i})}}}var ps=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],sa=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),ra=new Map([...sa.keys()].map((e,t)=>[e,t])),oa=e=>ra.get(e.toLowerCase())??ra.size;function ms(e){return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.trim()))].sort((t,n)=>oa(t)-oa(n)):[]}function la(e,t,n){let i=m("div","climate-footer",e),a=m("div","hvac-modes",i);a.setAttribute("role","group");let r=ps.map(([T,S,L,M])=>{let q=m("button","hvac-mode-button",a);q.dataset.mode=T,q.append(Z(M));let I=m("span",null,q);return q.addEventListener("click",()=>P("hvac_mode",T,q)),{mode:T,fr:S,en:L,button:q,label:I}}),o=m("div","fan-footer",i);o.setAttribute("role","group");let s=m("span","fan-label",o);s.append(Z("mdi:fan"));let l=m("span",null,s),c=m("div","fan-stepper",o),u=m("button","fan-step",c);u.append(Z("mdi:minus"));let f=m("output","fan-level",c),g=m("span","fan-value",f),p=m("span","fan-bars",f);p.setAttribute("aria-hidden","true");let x=Array.from({length:3},()=>m("span",null,p)),b=m("button","fan-step",c);b.append(Z("mdi:plus"));let h,y,w,k,E,z,A,C=T=>T==="hvac_mode"?y?.state:y?.attributes?.fan_mode;function d(){clearTimeout(A),z=void 0}function P(T,S,L){let M=C(T);if(L.disabled||!S||S===M||z)return;z={key:T,previous:M},A=setTimeout(()=>{d(),v()},5e3),xe(h,t,n,{action:"perform-action",perform_action:`climate.set_${T}`,target:{entity_id:n},data:{[T]:S}},L)===!1&&d(),v()}function v(){let T=C("hvac_mode"),S=y?.attributes?.hvac_modes;a.setAttribute("aria-label",k?"Mode de la climatisation":"HVAC mode");for(let{mode:W,fr:ee,en:re,button:Y,label:pe}of r)Y.hidden=!Array.isArray(S)||!S.includes(W),Y.disabled=!w||!!z||Y.hidden,Y.setAttribute("aria-pressed",String(T===W)),N(pe,k?ee:re);a.hidden=r.every(({button:W})=>W.hidden);let L=k?"Ventilation":"Fan speed",M=C("fan_mode"),q=E.indexOf(M),I=sa.get(String(M).toLowerCase()),F=E.filter(W=>W.toLowerCase()!=="auto"),U=Math.round((F.indexOf(M)+1)/Math.max(1,F.length)*x.length),B=!w||T==="off"||!!z;o.hidden=!E.length,o.setAttribute("aria-label",L),o.toggleAttribute("data-disabled",!w||T==="off"),N(l,L),N(g,w?I?.[k?0:1]??M??"—":"—"),x.forEach((W,ee)=>W.toggleAttribute("data-filled",w&&ee<U)),u.setAttribute("aria-label",k?"Réduire la ventilation":"Decrease fan speed"),b.setAttribute("aria-label",k?"Augmenter la ventilation":"Increase fan speed"),u.disabled=B||q<=0,b.disabled=B||q>=E.length-1,i.hidden=a.hidden&&o.hidden}return u.addEventListener("click",()=>P("fan_mode",E[E.indexOf(C("fan_mode"))-1],u)),b.addEventListener("click",()=>P("fan_mode",E[E.indexOf(C("fan_mode"))+1],b)),{update(T,S,L,M){h=T,y=S,w=L,k=M,E=ms(y?.attributes?.fan_modes),z&&(!w||C(z.key)!==z.previous)&&d(),v()},dispose:d}}var Yn=135,dt=36;function Yt(e){let t=m("div","scale dial-scale",e),n=m("div","ticks dial-ticks",t);n.setAttribute("aria-hidden","true");let i=Array.from({length:dt+1},(a,r)=>{let o=m("span","dial-mark",n);return o.style.setProperty("--dial-rotation",String(2*r/dt-1)),o.toggleAttribute("data-major",r%6===0),o});return{scale:t,ticks:n,paintDial(a){i.forEach((r,o)=>r.toggleAttribute("data-reached",a!==null&&o/dt<=a))}}}var Zt=`
.dial-scale { position:absolute; inset:0; height:auto; margin:0; z-index:1; border-radius:50% }
.dial-ticks { position:absolute; inset:0; pointer-events:none; direction:ltr }
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit {
  position:absolute; inset:0; transform:rotate(calc(var(--dial-rotation,0) * var(--dial-sweep,${Yn}deg)));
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
`;var ca=(e,t)=>Math.max(-t,Math.min(t,e)),da=e=>Array.from({length:dt+1},(t,n)=>{let i=2*Math.PI*n/dt;return`${50+e*Math.cos(i)}% ${50+e*Math.sin(i)}%`}),fs=`polygon(evenodd,${[...da(50),...da(27.5)].join(",")})`;function ua(e,t){let n=m("div","dial-meter",e),i=m("div","dial-face",n),{scale:a,ticks:r,paintDial:o}=Yt(i),s=m("span","dial-orbit",r);m("span","dial-knob",s);let l=m("input","ruler dial-input",a);l.type="range";let c=m("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=fs,c.addEventListener("click",x=>x.stopPropagation());let u;function f(){let x=u?.id;u=void 0,x!=null&&c.hasPointerCapture(x)&&c.releasePointerCapture(x)}function g(x){let b=i.getBoundingClientRect(),h=x.clientX-b.left-b.width/2,y=x.clientY-b.top-b.height/2;return{angle:Math.atan2(h,-y)*180/Math.PI,distance:Math.hypot(h,y)/(b.width/2)}}function p(){let x=Number(l.min),b=Number(l.max),{rotation:h,sweep:y}=u;l.valueAsNumber=x+(h+y)/(2*y)*(b-x),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",x=>{if(l.disabled||!x.isPrimary||x.button!==0)return;let{angle:b,distance:h}=g(x);if(h<.55||h>1.16)return;let y=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||Yn;Math.abs(b)>y+6||(x.preventDefault(),l.focus({preventScroll:!0}),c.setPointerCapture(x.pointerId),u={id:x.pointerId,angle:b,sweep:y,rotation:ca(b,y)},p())}),c.addEventListener("pointermove",x=>{if(l.disabled||u?.id!==x.pointerId)return;let{angle:b,distance:h}=g(x);if(h<.35)return;let y=(b-u.angle+540)%360-180;u.rotation=ca(u.rotation+y,u.sweep),u.angle=b,p()}),c.addEventListener("pointerup",x=>{u?.id===x.pointerId&&(f(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",f);for(let x of["pointercancel","lostpointercapture"])c.addEventListener(x,b=>{u?.id===b.pointerId&&(f(),t())});return{face:i,scale:a,input:l,setBounds(x,b,h){f(),l.min=String(x),l.max=String(b),l.step=String(h)},paint(x,b,h){h||(l.value=String(x));let y=Number(l.min),w=Number(l.max),k=Math.max(0,Math.min(1,(x-y)/(w-y)));s.style.setProperty("--dial-rotation",String(2*k-1)),o(k),l.setAttribute("aria-valuetext",b)}}}var Zn=`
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
`,ut=`
:host { display:block; min-width:0; height:100%; container-type:inline-size }
* { box-sizing:border-box }
:host([hidden]),[hidden] { display:none !important }
ha-card {
  --surface:${$.background};
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --tone:var(--accent-override,var(--device-tone,var(--quiet)));
  display:grid; grid-template-rows:1fr auto auto; row-gap:2px; min-height:128px; height:100%;
  padding:7px 7px 1px; border-radius:${$.radius};
  background:var(--surface); color:var(--ink);
  border:${$.border};
  box-shadow:${$.shadow};
  font-family:${$.fontFamily};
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
${Zn}
`;var pt="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",pa=ut+Zt+`
.heading-row:has(.open-schedule) { grid-template-columns:minmax(0,1fr) auto; align-items:center }
.open-schedule {
  width:36px; align-self:stretch; min-height:30px; border-radius:var(--signature-icon-border-radius,10px);
  display:grid; place-items:center; color:var(--quiet); --mdc-icon-size:18px;
}
.open-schedule:active { background:var(--control-surface) }
.schedule-dialog {
  position:fixed; inset:0; margin:auto; padding:0; border:0; background:transparent;
  width:min(520px,calc(100vw - 24px)); max-width:none; max-height:calc(100dvh - 32px);
  border-radius:var(--signature-card-border-radius,22px); overflow:auto; overscroll-behavior:contain;
}
.schedule-dialog::backdrop { background:rgb(0 0 0 / .42) }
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
`;var je=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],Ye={home:["Confort","Comfort"],idle:["Éco","Eco"],night:["Nuit","Night"],away:["Absent","Away"],humidite:["Humidité","Humidity"]},ma=Object.keys(Ye).map(e=>e==="humidite"?"temperature_humide":"temperature_"+e),Xe=86400;function ke(e){if(e==="23:59:59.999999")return Xe;let t=/^(\d{1,2}):([0-5]\d)(?::([0-5]\d)(?:\.\d+)?)?$/.exec(e);if(!t)return NaN;let n=Number(t[1])*3600+Number(t[2])*60+Number(t[3]||0);return n<=Xe?n:NaN}function Ee(e){let t=n=>String(Math.floor(n)).padStart(2,"0");return t(e/3600)+":"+t(e%3600/60)+(e%60?":"+t(e%60):"")}function en(e,t=new Date){let n=new Intl.DateTimeFormat("en-GB",{timeZone:e,weekday:"long",hourCycle:"h23",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(t),i=a=>n.find(r=>r.type===a).value;return{day:je.indexOf(i("weekday").toLowerCase()),time:ke([i("hour"),i("minute"),i("second")].join(":"))}}function at(e){let t=[],n=0;return e.forEach((i,a)=>{let r=ke(i.from),o=ke(i.to);if(!(r>=n&&o>r))throw Error("Invalid schedule");r>n&&t.push({start:n,end:r}),t.push({start:r,end:o,index:a,block:i}),n=o}),n<Xe&&t.push({start:n,end:Xe}),t}function fa(e,t){let n=e[t.day].find(i=>i.start<=t.time&&t.time<i.end);for(let i=0;i<=7;i++){let a=(t.day+i)%7;for(let r of e[a])if(!(!i&&r.start<=t.time)&&(!!r.block!=!!n.block||r.block?.data?.target!==n.block?.data?.target))return{active:n,next:r,day:a,offset:i}}return{active:n}}function Qt(e){if(!e||!je.some(n=>Array.isArray(e[n])))throw Error("Missing week");let t={};for(let n of je)t[n]=[...e[n]??[]].sort((i,a)=>ke(i.from)-ke(a.from)),at(t[n]);return t}function ga(e,t,n,i,a,r=!0){let o=e.slice(),s=o[t];if(s&&r){let c=o[t-1],u=o[t+1];c&&n!==ke(s.from)&&ke(c.to)===ke(s.from)&&(o[t-1]={...c,to:Ee(n)}),u&&i!==ke(s.to)&&ke(u.from)===ke(s.to)&&(o[t+1]={...u,from:Ee(i)})}let l={...s,from:s&&ke(s.from)===n?s.from:Ee(n),to:s&&ke(s.to)===i?s.to:Ee(i)};return a!==void 0&&(l.data={...s?.data,target:a}),s?o[t]=l:o.push(l),o.sort((c,u)=>ke(c.from)-ke(u.from)),at(o),o}function tn(e,t){return e.user?.is_admin===!0&&e.states?.[t]?.attributes?.editable===!0}async function ha(e,t){let[n,i]=await Promise.all([e.callWS({type:"config/entity_registry/get",entity_id:t}),e.callWS({type:"schedule/list"})]),a=i.find(r=>r.id&&r.id===n?.unique_id);if(!a||!a.name||n.entity_id!==t||n.platform!=="schedule"||!je.every(r=>Array.isArray(a[r])))throw Error("Schedule not found");return{source:a,week:Qt(a)}}async function ba(e,t){if(tn(e,t))try{return await ha(e,t)}catch{}let n=await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0});return{week:Qt(n.response?.[t])}}async function xa(e,t,n,i,a){if(!n||!tn(e,t))throw Error("Read only");let r=await ha(e,t);if(!a())return;if(JSON.stringify(r.source)!==JSON.stringify(n))return{conflict:!0};let{name:o,icon:s}=r.source,l=await e.callWS({type:"schedule/update",schedule_id:n.id,name:o,...s?{icon:s}:{},...Qt(i)});return{source:l,week:Qt(l)}}var nn=new WeakMap,ya=new Set(["unavailable","unknown"]),gs=new Set(["heating","preheating"]);function hs(e,t){let n=e.host,i=m("button","open-schedule",t);i.append(Z("mdi:calendar-clock")),i.setAttribute("aria-haspopup","dialog");let a,r,o,s,l;function c(){a?.close(),a?.remove(),a=r=void 0}function u(){r&&(r.preview=n.preview,r.editMode=n.editMode,r.hass=s)}return i.addEventListener("click",f=>{if(f.stopPropagation(),a)return;a=m("dialog","schedule-dialog",e),a.setAttribute("aria-label",i.title),r=m("signature-schedule",null,a),r.closeSchedule=c,r.setConfig({type:"custom:signature-schedule",entity:o.schedule_entity,climate_entity:o.entity,name:l,pin:o.pin,...Object.fromEntries(ma.map(p=>[p,o[p]]))}),u();let g=a;a.addEventListener("close",()=>{a===g&&c()}),a.addEventListener("click",p=>{if(p.stopPropagation(),p.target!==g)return;let x=g.getBoundingClientRect();(p.clientX<x.left||p.clientX>x.right||p.clientY<x.top||p.clientY>x.bottom)&&c()}),a.addEventListener("keydown",p=>p.stopPropagation()),a.showModal()}),{close:c,update(f,g,p,x){s&&s.user?.id!==f.user?.id&&c(),s=f,o=g,l=p,i.title=(x?"Ouvrir le planning":"Open schedule")+" · "+l,i.setAttribute("aria-label",i.title),u()}}}function bs(e,t,n){let i=e.host,a=t.entity,r=m("style");r.textContent=pa;let o=m("ha-card","thermostat");e.replaceChildren(r,o);let s=m("div","heading-row",o),l=m("button","heading",s),c=m("span","icon-box",l),u=Z("mdi:radiator");m("span","icon",c).append(u);let f=Xt(s,c,i,t.mode_badge?.tap_action),g=t.schedule_entity?hs(e,s):null,p=t.variant==="dial",x=p?m("div","dial-controls",o):o,b=p?ua(x,oe):null;o.toggleAttribute("data-dial",p);let h=m("span","name",l),y=p?x:m("div","controls",o),w=m("button","step decrease",y);w.append(Z("mdi:minus"));let k=m("div","readings",b?.face??y),E=m("output","setpoint",k),z=m("span","reading",E),A=m("span","unit",E),C=m("span","current",k),d=m("button","step increase",y);d.append(Z("mdi:plus"));let P=b??Ge(o),{scale:v,input:T}=P,S=t.climate_controls?la(o,i,a):null,L,M,q,I,F,U,B,W,ee,re,Y=t.mode_buttons??[],pe=Y.length?m("div","mode-footer",o):null,ie=pe&&m("div","mode-controls",pe);ie?.setAttribute("role","group");let Q=Y.map((ue,ge)=>{let X=m("button","mode-button",ie);X.dataset.pinIndex=ge+1;let me=m("span",null,X);return X.addEventListener("click",()=>{X.disabled||X.hidden||X.getAttribute("aria-pressed")==="true"||xe(L,i,a,t.mode_buttons[ge].tap_action,X)}),{button:X,label:me}});function O(){let ue=re??W??q,ge=ue==null?"—":U(ue);N(z,ge),N(A,ue==null?"":I),E.setAttribute("aria-label",ue==null?"—":`${ge} ${I}`);let X=W!=null;w.disabled=!M||X||M.down===M.value,d.disabled=!M||X||M.up===M.value,v.hidden=!M||M.min===M.max,T.disabled=v.hidden||X,!v.hidden&&P.paint(ue,`${ge} ${I}`,re!=null)}function R(){clearTimeout(ee),W=void 0}function V(ue,ge){if(re=void 0,!M||W!=null||!Number.isFinite(ue)||ue===M.value||ue<M.min||ue>M.max){O();return}xe(L,i,a,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:a},data:{temperature:ue}},ge)!==!1&&(W=ue,ee=setTimeout(()=>{R(),O()},5e3)),O()}w.addEventListener("click",()=>V(M?.down,w)),d.addEventListener("click",()=>V(M?.up,d)),T.addEventListener("input",()=>{!M||W!=null||!Number.isFinite(T.valueAsNumber)||(re=T.valueAsNumber,O())}),T.addEventListener("change",()=>V(T.valueAsNumber,T));function oe(){re=void 0,O()}T.addEventListener("blur",oe),T.addEventListener("pointercancel",oe);function de(ue,ge){L=ue,t=ge;let X=L.states?.[a],me=X?.attributes??{},se=!!X&&!ya.has(X.state),j=(L.locale?.language||L.language||"en").startsWith("fr"),J=I;I=L.config?.unit_system?.temperature||"°C",F=Ae(L,2).format,U=b&&I==="°C"?Ae(L,2,1).format:F;let H=M;M=Jn(X,I),!M||J!==I||H?.min!==M.min||H?.max!==M.max||H?.step!==M.step?(re=void 0,R(),M&&P.setBounds(M.min,M.max,M.step)):H.value!==M.value&&R(),q=se&&Rt(X)?K(me.temperature):null;let ne=String(t.name||me.friendly_name||a||"Thermostat");g?.update(L,t,ne,j),N(h,ne),l.disabled=!a,l.setAttribute("aria-label",ne),ae(l,L,i,a,{...t,tap_action:t.tap_action??{action:"more-info"}}),T.setAttribute("aria-label",(j?"Consigne":"Setpoint")+" · "+ne),w.setAttribute("aria-label",j?"Diminuer la consigne":"Decrease setpoint"),d.setAttribute("aria-label",j?"Augmenter la consigne":"Increase setpoint");let le=!se||X.state==="off"?"off":gs.has(me.hvac_action)?"heating":me.hvac_action==="cooling"?"cooling":"idle";o.dataset.state=le,typeof L.themes?.darkMode=="boolean"&&(o.style.colorScheme=L.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",te(t.color,"")),u.style.color=te(t.icon_color,""),u.icon=t.icon||me.icon||(le==="heating"?"mdi:fire":le==="cooling"?"mdi:snowflake":"mdi:radiator");let we=se?K(me.current_temperature):null;if(C.hidden=we==null,we!=null){N(C,`${F(we)}°`);let Se=j?"Température actuelle":"Current temperature";C.setAttribute("aria-label",`${Se} · ${F(we)} ${I}`),C.title=C.getAttribute("aria-label")}if(S?.update(L,X,se,j),ie){let Se=L.states?.[t.mode_entity||t.automation_entity||a],qe=String(t.mode_state??Se?.state??"").trim(),_e=qe!==""&&!ya.has(qe);ie.setAttribute("aria-label",j?"Mode du thermostat":"Thermostat mode"),Q.forEach(({button:We,label:Be},To)=>{let jt=t.mode_buttons[To],Fi=String(jt.name??"").trim(),Oi=String(jt.state??"").trim(),qi=jt.tap_action?.action??jt.tap_action;N(Be,Fi),We.hidden=!Fi||!Oi||!qi||qi==="none",We.disabled=!se||!_e,We.setAttribute("aria-pressed",String(se&&_e&&Oi===qe))}),pe.hidden=Q.every(({button:We})=>We.hidden)}f(L,t,j,!!pe&&!pe.hidden);let Ne=he(t);B?.remove(),B=be(L,t,Ne),B&&c.append(B),ze(o,L,t,Ne),O()}return{rawConfig:n,isDial:p,card:o,update:de,dispose(){g?.close(),R(),S?.dispose()}}}function va(e,t,n,i=t){let a=nn.get(e);(!a||a.rawConfig!==i||a.isDial!==(t.variant==="dial")||a.card.parentNode!==e)&&(a?.dispose(),a=bs(e,t,i),nn.set(e,a)),a.update(n,t)}function wa(e){nn.get(e)?.dispose(),nn.delete(e)}function Qn(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(a/2**(8*o))&255);let r=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let h=0;h<16;h++){let y=o+h*4;s[h]=i[y]<<24|i[y+1]<<16|i[y+2]<<8|i[y+3]}for(let h=16;h<64;h++){let y=s[h-15],w=s[h-2],k=r(y,7)^r(y,18)^y>>>3,E=r(w,17)^r(w,19)^w>>>10;s[h]=s[h-16]+k+s[h-7]+E>>>0}let[l,c,u,f,g,p,x,b]=n;for(let h=0;h<64;h++){let y=r(g,6)^r(g,11)^r(g,25),w=g&p^~g&x,k=b+y+w+t[h]+s[h]>>>0,E=r(l,2)^r(l,13)^r(l,22),z=l&c^l&u^c&u,A=E+z>>>0;b=x,x=p,p=g,g=f+k>>>0,f=u,u=c,c=l,l=k+A>>>0}[l,c,u,f,g,p,x,b].forEach((h,y)=>{n[y]=n[y]+h>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var _a=Symbol("signature-reaction-dispatched"),ei=Symbol("signature-reaction-is-current"),ka=e=>/\{[\{%#]/.test(e);function za(e,t,n,i,a){let r=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,u=[],f=[],g=new Map,p=new Set,x=_=>{let j=Number(_);return Number.isFinite(j)&&j>0?Math.min(j,86400)*1e3:0},b=()=>r.location.pathname+r.location.search+r.location.hash,h=_=>_===!0||_===1||["true","on","yes","1"].includes(String(_).trim().toLowerCase()),y=_=>typeof _=="string"?_.trim()||null:Number.isFinite(_)?_:null,w=(_,j)=>!j||Object.entries(j).every(([J,H])=>H&&typeof H=="object"&&!Array.isArray(H)?w(_?.[J],H):JSON.stringify(_?.[J])===JSON.stringify(H)),k={capture:!0,passive:!0},E=!1,z,A=o.now(),C=!1,d,P,v=!1,T=_=>{let j=_.host,J=j.hass??_.hass,H=j._config??_.config;return j.isConnected&&!j.editMode&&!j.preview&&J?.connection===e&&J?.user?.id===t&&!!J?.user?.is_admin===_.admin&&H?.reactions===_.options},S=()=>{if(P&&T(P))return P;P=void 0;for(let _ of c)if(T(_)){P=_;break}return P},L=()=>!E&&!C&&e.connected!==!1&&!!S(),M=(_,j)=>{_.warning!==j&&(_.warning=j,i.console.warn("Signature Reactions [règle "+_.number+"]: "+j))},q=_=>{if(_)try{Promise.resolve(_()).catch(()=>{})}catch{}},I=_=>{l(_.delayTimer),_.delayTimer=void 0,_.generation++;for(let j of[...p])j.entry===_&&j.cancel()},F=(_,j,J)=>{let H=g.get(_);H||(H={active:!0,callbacks:new Set([J])},g.set(_,H),Promise.resolve(e.subscribeMessage(ne=>{if(H.active&&!E)for(let le of H.callbacks)le(ne)},j)).then(ne=>{H.active?H.unsubscribe=ne:q(ne)}).catch(()=>{if(!(!H.active||E))for(let ne of u)ne.subscription===_&&M(ne,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),H.callbacks.add(J)},U=_=>{_.defaultPrevented||_.detail?.[_a]?.()},B=(_,j,J)=>{let H=S();if(!L()||!H||!_?.action||_.action==="none"||_.action==="navigate"&&!ie(_.navigation_path))return;let ne={action:"tap",config:{entity:H.config.entity,tap_action:_}},le=b();ne[ei]=()=>L()&&T(H)&&b()===le&&(!J||J()),j&&(ne[_a]=j),H.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:ne}))},W=_=>typeof _=="string"?ka(_):_&&typeof _=="object"&&Object.values(_).some(W),ee=async(_,j,J,H)=>{if(!H)return j;let ne=!1,le=_.data,we=async Se=>Array.isArray(Se)?Promise.all(Se.map(we)):Se&&typeof Se=="object"?Object.fromEntries(await Promise.all(Object.entries(Se).map(async([qe,_e])=>[qe,await we(_e)]))):typeof Se!="string"||!ka(Se)?Se:new Promise(qe=>{let _e={active:!0,entry:_};p.add(_e);let We=Be=>{_e.active&&(_e.active=!1,l(_e.timer),p.delete(_e),q(_e.unsubscribe),qe(Be))};_e.cancel=()=>{ne=!0,We(void 0)},_e.timer=s(_e.cancel,1e4),Promise.resolve(e.subscribeMessage(Be=>{Be?.error||!L()||J!==_.generation?_e.cancel():We(Be?.result)},{type:"render_template",template:Se,variables:{event:{data:le},user_id:t},report_errors:!0})).then(Be=>{_e.active?_e.unsubscribe=Be:q(Be)}).catch(_e.cancel)}),Ne=await we(j);return ne?(L()&&J===_.generation&&M(_,"paramètre Jinja invalide ou indisponible ; action annulée."),null):Ne},re=()=>{d&&(l(d.timer),d=null)},Y=()=>{for(let _ of f)d&&(l(_.idleTimer),_.idleTimer=void 0),!_.idleTimer&&!_.idleFired&&!d&&!E&&(_.idleTimer=s(()=>{if(_.idleTimer=void 0,o.now()<A+_.idleAfter){Y();return}L()&&(_.idleFired=!0,v=!0,O(_,{}))},Math.max(0,A+_.idleAfter-o.now())))},pe=()=>{let _=d;if(!(!_||!L())){if(re(),!_.expected||b()===_.expected){let j=_.entry.generation;B(_.action,void 0,()=>_.entry.generation===j)}A=o.now(),Y()}},ie=_=>{if(typeof _!="string"||!_||!/^(\/|\?|#)/.test(_)||_.startsWith("//"))return null;try{let j=new URL(_,r.location.href);return j.origin===r.location.origin?j.pathname+j.search+j.hash:null}catch{return null}},Q=async _=>{if(!L())return;let{rule:j}=_,J=_.generation,H=await ee(_,j.action,J,_.actionTemplate),ne=_.returnAfter||j.return_on_false,le=ne&&(j.return_mode==="action"||!!j.return_action),we=le?await ee(_,j.return_action,J,_.returnTemplate):null;if(!L()||J!==_.generation||!H||le&&!we)return;let Ne=H.action==="navigate"?ie(H.navigation_path):null;if(H.action==="navigate"&&!Ne){M(_,"destination interne invalide.");return}let Se=ne?d?.entry===_?d.origin:b():void 0,qe=_.returnAfter,_e=()=>J===_.generation;if(!ne){B(H,void 0,_e),A=o.now(),Y();return}let We=!1;B(H,()=>{if(We||!L()||J!==_.generation)return;if(We=!0,!Ne&&!le){M(_,"le retour précédent nécessite une action de navigation.");return}let Be=le?we:{action:"navigate",navigation_path:Se,navigation_replace:!0};re(),d={entry:_,origin:Se,expected:Ne,action:Be,deadline:qe?o.now()+qe:0},qe&&(d.timer=s(pe,qe)),A=o.now(),Y()},_e)},O=(_,j)=>{if(!L())return;I(_),_.data=j;let J=_.generation,H=_.delay;H?_.delayTimer=s(()=>{_.generation===J&&Q(_)},H):Q(_)},R=(_,j)=>{if(j?.error){I(_),_.seeded=!1,_.initial=!1,M(_,"template invalide ; aucune action exécutée.");return}let J=_.onChange?y(j?.result):h(j?.result),H=J!==null&&J!==!1,ne=_.value,le=_.seeded,we=_.initial!==!1;_.initial=!1,(H||!_.onChange)&&(_.value=J),_.seeded=!0,L()&&(H&&(le?J!==ne:we&&_.rule.fire_on_load===!0)&&O(_,{}),H||(I(_),_.rule.return_on_false&&d?.entry===_&&pe()))},V=()=>{L()&&d?.expected&&b()!==d.expected&&(re(),A=o.now(),Y())},oe=_=>{if(!(_.isTrusted===!1||!L())&&(A=o.now(),v)){v=!1;for(let j of f)j.idleFired=!1;Y()}},de=()=>{C=!0;for(let _ of u)_.seeded=!1,_.initial=!1,I(_)},ue=()=>{C=!1;for(let _ of u)_.seeded=!1;d?.deadline&&(l(d.timer),d.timer=s(pe,Math.max(0,d.deadline-o.now()))),A=o.now(),Y()},ge=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],X={add(_){l(z),c.add(_),me&&_.host.addEventListener("hass-action",U),d?.deadline&&d.deadline<=o.now()&&(l(d.timer),d.timer=s(pe,0)),d||Y()},remove(_,j){c.delete(_),me&&_.host.removeEventListener("hass-action",U),P===_&&(P=void 0),c.size||(l(z),j?X.dispose():z=s(()=>X.dispose(),2e4))},dispose(){if(!E){E=!0,l(z),re();for(let _ of u)I(_),l(_.idleTimer);for(let _ of g.values())_.active=!1,q(_.unsubscribe);for(let _ of[...p])_.cancel();if(f.length)for(let _ of ge)r.removeEventListener(_,oe,k);me&&(r.removeEventListener("location-changed",V),r.removeEventListener("popstate",V),r.removeEventListener("hashchange",V)),e.removeEventListener?.("disconnected",de),e.removeEventListener?.("ready",ue);for(let _ of c)_.host.removeEventListener("hass-action",U);c.clear(),P=void 0,a()}}};for(let _ of n){let j=_.trigger==="idle"?x(_.seconds):0,J={rule:_,number:u.length+1,generation:0,seeded:!1,onChange:_.on_change===!0,delay:x(_.delay),returnAfter:x(_.return_after),idleAfter:j,actionTemplate:W(_.action),returnTemplate:W(_.return_action)};u.push(J),_.trigger==="idle"&&f.push(J)}let me=u.some(_=>_.returnAfter||_.rule.return_on_false),se=!1;if(X.start=_=>{if(!(E||se)){if(_.hass.user?.id!==t){X.dispose();return}se=!0;for(let j of u)if(j.rule.trigger!=="idle"){if(j.rule.trigger==="template"){if(typeof j.rule.template!="string"||!j.rule.template.trim())continue;j.subscription="template:"+j.rule.template,F(j.subscription,{type:"render_template",template:j.rule.template,variables:{user_id:t},report_errors:!0},J=>R(j,J));continue}_.hass.user?.is_admin&&(j.subscription="event:"+j.rule.event_type,F(j.subscription,{type:"subscribe_events",event_type:j.rule.event_type},J=>{L()&&S()?.hass.user?.is_admin&&w(J?.data,j.rule.event_data)&&O(j,J.data||{})}))}}},f.length)for(let _ of ge)r.addEventListener(_,oe,k);return me&&(r.addEventListener("location-changed",V),r.addEventListener("popstate",V),r.addEventListener("hashchange",V)),e.addEventListener?.("disconnected",de),e.addEventListener?.("ready",ue),X}var Sa=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),o=r?"Code requis":"PIN required",s=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",u=document.createElement("dialog");u.className="signature-pin-dialog",u.setAttribute("aria-label",o),u.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(S=>'<button type="button" data-digit="'+S+'">'+S+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let f=u.querySelector("form"),g=u.querySelector("input"),p=u.querySelector(".signature-pin-error"),x=u.querySelector("[data-reveal]"),b=u.querySelector("[data-clear]"),h=[...u.querySelectorAll("[data-digit]")],y=u.querySelector('button[type="submit"]');u.querySelector("h2").textContent=o,g.setAttribute("aria-label",s),g.placeholder=s,u.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),b.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),x.setAttribute("aria-label",c),y.setAttribute("aria-label",l),g.inputMode="none",g.readOnly=!0;let w=!1,k=!1,E=!1,z=()=>/^[0-9]+$/.test(g.value),A=()=>{g.disabled=x.disabled=w||k,h.forEach(S=>{S.disabled=w||k}),b.disabled=w||k||!g.value,y.disabled=w||k||!z()},C=()=>{g.type="password",x.setAttribute("aria-pressed","false"),x.setAttribute("aria-label",c)},d=()=>{E||(E=!0,g.value="",C(),u.open&&u.close(),u.remove(),a())},P=S=>{!w&&!k&&!E&&(g.value+=S,A(),g.focus())};h.forEach(S=>S.addEventListener("click",()=>P(S.dataset.digit))),b.addEventListener("click",()=>{g.value="",A(),g.focus()}),g.addEventListener("input",A),x.addEventListener("click",()=>{let S=g.type==="password";g.type=S?"text":"password",x.setAttribute("aria-pressed",String(S)),x.setAttribute("aria-label",S?r?"Masquer le code":"Hide PIN":c),g.focus()}),u.addEventListener("keydown",S=>{if(S.key==="Escape"){S.preventDefault(),S.stopPropagation(),d();return}w||k||S.ctrlKey||S.metaKey||S.altKey||(/^[0-9]$/.test(S.key)?(S.preventDefault(),P(S.key)):["Backspace","Delete"].includes(S.key)?(S.preventDefault(),g.value=S.key==="Delete"?"":g.value.slice(0,-1),A()):S.key==="Enter"&&S.target===g&&(S.preventDefault(),y.disabled||f.requestSubmit()))}),u.querySelector("[data-close]").addEventListener("click",d);let v=S=>{let{left:L,right:M,top:q,bottom:I}=u.getBoundingClientRect();return S.target===u&&(S.clientX<L||S.clientX>M||S.clientY<q||S.clientY>I)},T=!1;u.addEventListener("pointerdown",S=>{T=v(S)}),u.addEventListener("pointercancel",()=>{T=!1}),u.addEventListener("click",S=>{let L=T&&v(S);T=!1,L&&(S.preventDefault(),S.stopPropagation(),d())}),u.addEventListener("cancel",S=>{S.preventDefault(),d()}),u.addEventListener("close",d),f.addEventListener("submit",async S=>{if(S.preventDefault(),E||w||k||!z()||!f.reportValidity())return;if(!n()){g.value="",p.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",p.hidden=!1,k=!0,A();return}w=!0,p.hidden=!0;let L=g.value;g.value="",C(),A();try{let M=await i(L);if(E)return;M?(p.textContent=M,p.hidden=!1):d()}catch{if(E)return;p.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",p.hidden=!1}finally{w=!1,E||(A(),g.focus())}}),A(),e.append(u);try{u.showModal(),g.focus()}catch{d()}return{dialog:u,dismiss:d}},ti=`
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
`;var mt=new WeakMap,Aa=["hass-action","hass-more-info"];function Ca(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function ni(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var xs=[...new Set([...ti.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function ys(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of xs)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=ti,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function Ea(e,t,n,i){let{host:a,options:r,user:o}=e,{index:s,available:l}=ni(a,t);if(!l)return;if(!Ca(r,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:u}=ys(a),f=e.hass.language||e.hass.locale?.language||"en",g=f.startsWith("fr"),p=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?Qn(String(r.code)):null),x={};return e.pending=x,new Promise((b,h)=>{let y=()=>{let E=ni(a,t);return mt.get(a)===e&&e.pending===x&&E.available&&E.index===s&&(!i||i())&&(!a.hass||a.hass.user?.id===o&&a.hass.connection===e.connection)};x.current=y;let k=Sa({root:c,lang:f,available:y,onDismiss:()=>{e.pending===x&&(e.pending=void 0),u.remove(),b()},onSubmit:E=>{if(typeof p!="string"||!/^[a-f0-9]{64}$/i.test(p))return g?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(Qn(E)!==p.toLowerCase())return g?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!y())return g?"Commande expirée.":"Action expired.";try{b(n())}catch(z){h(z)}}});x.dismiss=k.dismiss})}function Ma(e,t,n){let i=mt.get(e);return i?Ea(i,t??e,n):n()}function ii(e){let t=mt.get(e);if(t){mt.delete(e),t.pending?.dismiss();for(let n of Aa)e.removeEventListener(n,t.intercept,!0)}}function La(e,t,n){let i=t.pin,a=mt.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(ii(e),!i||i.enabled===!1)return;let r=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(r.delete(s))return;let l=s.composedPath()[0],{index:c}=ni(e,l);if(!Ca(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let u=structuredClone(s.detail);if(u&&typeof u=="object")for(let f of Object.getOwnPropertySymbols(s.detail))u[f]=s.detail[f];Ea(o,l,()=>{let f=new CustomEvent(s.type,{detail:u,bubbles:!0,composed:!0,cancelable:!0});r.add(f),l.dispatchEvent(f)},u?.[ei])},mt.set(e,o);for(let s of Aa)e.addEventListener(s,o.intercept,!0)}var Na=`
:host { display:block; min-width:0; container-type:inline-size }
:host([hidden]),[hidden] { display:none !important }
* { box-sizing:border-box }
ha-card {
  --surface:${$.background}; --ink:var(--primary-text-color,light-dark(#202124,#e8ebee));
  --quiet:var(--secondary-text-color,light-dark(#60636b,#acb5bf));
  --control:var(--signature-control-background,color-mix(in srgb,var(--ink) 5%,var(--surface)));
  --line:var(--signature-divider-color,color-mix(in srgb,var(--ink) 8%,transparent));
  --radius:var(--signature-control-border-radius,14px);
  --emphasis:var(--signature-font-weight-semibold,600);
  --small:var(--signature-caption-font-size,12px);
  --name-size:var(--signature-name-font-size,14px);
  display:block; padding:12px; min-width:0; overflow-wrap:anywhere; color:var(--ink); background:var(--surface);
  border:${$.border}; border-radius:${$.radius}; box-shadow:${$.shadow};
  font:var(--signature-font-weight-normal,400) var(--signature-secondary-font-size,13px)/1.3 ${$.fontFamily};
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
.detail { margin-top:9px; padding-top:6px; border-top:1px solid var(--line) }
.bar { justify-content:space-between; min-height:36px; padding-inline-start:8px; margin-bottom:2px }
.slot { display:grid; width:100%; grid-template-columns:9px minmax(99px,auto) 1fr auto; align-items:center; gap:9px; min-height:40px; padding:5px 9px; text-align:start; border-radius:calc(var(--radius) - 3px) }
.dot { height:9px; width:9px; border-radius:50% }
.profile { justify-self:end; text-align:end; font-weight:var(--signature-font-weight-medium,500) }
.slot ha-icon { color:var(--quiet); --mdc-icon-size:15px }
.editing { padding:4px }
fieldset { margin:0; padding:0; border:0; min-width:0; display:grid; gap:8px }
legend { padding:6px 0 12px }
.times,.targets { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px }
.field { display:grid; min-width:0; gap:4px }
.field > span { font-size:var(--small); color:var(--quiet) }
.field :is(select,input),.edit-footer button { border-radius:var(--radius); min-height:42px; background:var(--control); padding-inline:12px; width:100%; font-size:16px }
.field option { background:var(--surface); color:var(--ink) }
.check { min-height:36px; cursor:pointer }
.check input { width:17px; height:17px; accent-color:var(--primary-color,#2196f3) }
.slot-actions { justify-content:space-between }
.slot-actions button { min-height:36px; padding-inline:6px; color:var(--quiet); border-radius:10px }
.slot-actions .delete { color:var(--error-color,light-dark(#a64239,#ec9382)) }
.pending-action { color:var(--quiet) }
.validation { color:var(--primary-text-color,var(--ink)); font-weight:var(--emphasis) }
.pending-action:empty,.validation:empty,.slot-actions:empty { display:none }
.edit-footer button { font-size:var(--name-size); font-weight:var(--emphasis) }
.edit-footer .save { background:color-mix(in srgb,var(--signature-wind-rose-color,#4db6ac) 25%,var(--surface)) }
.edit-footer button:disabled,.icon-button:disabled { opacity:.45 }
@media (pointer:coarse) {
  .day { min-height:38px }
  .slot,.check,.icon-button { min-height:var(--signature-control-touch-height,44px) }
}
@container (max-width:359px) {
  ha-card { padding:10px 8px }
  .header { gap:3px }
  .setpoint strong { font-size:var(--name-size) }
  .title .caption { display:none }
  .slot { gap:6px; padding-inline:6px }
  .week { --day:36px }
}
@container (max-width:270px) {
  .header { flex-wrap:wrap }
  .title { flex-basis:50% }
  .slot { grid-template-columns:9px 1fr auto }
  .profile { grid-column:2; justify-self:start; text-align:start }
  .slot ha-icon { grid-column:3; grid-row:1/3 }
  .summary,.targets,.times { grid-template-columns:1fr; gap:8px }
  .next { border:0 }
  .edit-footer { flex-wrap:wrap }
}
`;function ai(e,t,n){let i=m("label","field",e);return N(m("span",null,i),n),m(t,null,i)}function an(e,t,n,i){let a=m("button",t,e);return N(a,n),a.onclick=i,a}function Pa(e,t,n){let i=ai(e,"input",t);return i.type="time",i.step=n%60?1:60,i.value=Ee(n%Xe),i.required=!0,i}function Ta(e,t,n=!1){let i=m("label","check",e),a=m("input",null,i);return a.type="checkbox",a.checked=n,N(m("span",null,i),t),a}function vs(e,{row:t,blocks:n,t:i,describe:a,bounds:r}){let o=m("div","times",e),s=Pa(o,i("Début","Start"),t.start),l=Pa(o,i("Fin","End"),t.end),c=t.block?.data?.target,u=ai(e,"select",i("Profil","Profile")),f=typeof c=="string"&&Object.hasOwn(Ye,c);t.block&&c!==void 0&&!f&&typeof c!="number"&&u.add(new Option(String(c),"original"));for(let k of Object.keys(Ye))u.add(new Option(a({data:{target:k}}),k));u.add(new Option(i("Température fixe","Fixed temperature"),"number")),u.add(new Option(i("Sans profil","No profile"),"none")),u.value=t.block?f?c:typeof c=="number"?"number":c===void 0?"none":"original":"home";let g=ai(e,"input",i("Température","Temperature")+" ("+r.unit+")");g.type="number",g.step="any",g.min=r.min,g.max=r.max,typeof c=="number"&&(g.value=c);let p=n[t.index-1],x=n[t.index+1],b=p&&ke(p.to)===t.start||x&&ke(x.from)===t.end?Ta(e,i("Ajuster les créneaux voisins","Adjust adjacent slots"),!0):null,h="edit",y=m("div","slot-actions",e);t.block&&(t.end-t.start>=120&&an(y,"split",i("Diviser","Split"),()=>{h="split";let k=Math.floor((t.start+t.end)/120)*60;s.value=Ee(k),e.oninput()}),an(y,"delete",i("Supprimer","Delete"),()=>{h="delete",e.oninput()}));let w=m("div","pending-action",e);return()=>{let k=h==="edit";if(s.parentElement.hidden=h==="delete",s.previousElementSibling.textContent=h==="split"?i("Heure de séparation","Split time"):i("Début","Start"),l.parentElement.hidden=!k,y.hidden=!k,u.parentElement.hidden=!k,g.parentElement.hidden=!k||u.value!=="number",b&&(b.parentElement.hidden=!k),N(w,h==="delete"?i("Supprimer ce créneau ?","Delete this slot?"):h==="split"?i("Les deux créneaux garderont le même profil.","Both slots will keep the same profile."):l.value==="00:00"||l.value==="00:00:00"?i("Fin à minuit (24 h).","Ends at midnight (24:00)."):""),h==="delete")return n.filter((d,P)=>P!==t.index);let E=ke(s.value),z=ke(l.value==="00:00"||l.value==="00:00:00"?"24:00":l.value);if(h==="split"){if(!(t.start<E&&E<t.end))throw Error();let d=n.slice();return d.splice(t.index,1,{...t.block,to:Ee(E)},{...t.block,from:Ee(E)}),d}let A=u.value;if((A==="original"||A==="none")&&(A=void 0),A==="number"){if(!Number.isFinite(g.valueAsNumber)||!g.validity.valid)throw Error();A=g.valueAsNumber}let C=ga(n,t.index,E,z,A,!!b?.checked);if(u.value==="none"&&c!==void 0){let d=C.find(P=>ke(P.from)===E);d.data={...d.data},delete d.data.target,Object.keys(d.data).length||delete d.data}return C}}function ja(e,{week:t,day:n,row:i,dayNames:a,t:r,describe:o,bounds:s,zone:l,preview:c,cancel:u,submit:f}){let g=m("div","editing",e),p=m("fieldset",null,g),x=t[je[n]],b=i?i.block?Ee(i.start)+" – "+Ee(i.end):r("Nouveau créneau","New slot"):r("Copier la journée","Copy day");N(m("legend",null,p),a[n]+" · "+b);let h;if(i){let z=vs(p,{row:i,blocks:x,t:r,describe:o,bounds:s});h=()=>({[je[n]]:z()})}else{N(m("div","pending-action",p),r("Remplacer les jours sélectionnés","Replace the selected days"));let z=m("div","targets",p),A=je.map((C,d)=>d!==n&&Ta(z,a[d]));h=()=>Object.fromEntries(je.filter((C,d)=>A[d]?.checked).map(C=>[C,x]))}let y=m("div","validation",p);y.setAttribute("role","status");let w=m("div","edit-footer",p);an(w,"cancel",r("Annuler","Cancel"),u);let k=an(w,"save",r("Enregistrer","Save"),()=>{let z=E();!z||k.disabled||f(z,k,p,y)});function E(){try{let z=h(),A={...t,...z},C=en(l),d=S=>at(S[je[C.day]]).find(L=>L.start<=C.time&&L.end>C.time).block,P=d(t),v=d(A),T=!!P!=!!v||P?.data?.target!==v?.data?.target;return N(y,T?r("Le créneau actif change. Le chauffage peut repasser en Auto.","The current slot changes. Heating may switch back to Auto."):""),c(A),k.disabled=!Object.keys(z).length||JSON.stringify(A)===JSON.stringify(t),A}catch{c(t),k.disabled=!0,N(y,r("Vérifie les horaires, les chevauchements et la température.","Check the times, overlapping slots and temperature."))}}return p.oninput=p.onchange=E,E(),g}var rn=new WeakMap,ws=[["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"],["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]],Ia=e=>e/Xe*100+"%",Fa=e=>{let t=e?.data?.target;return e?typeof t=="number"?"fixed":Object.hasOwn(Ye,t)?t:"custom":"gap"},Et=e=>!!e&&!["unknown","unavailable"].includes(e.state),Oa=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function ri(e,t,n,i,a){let r=m("button","icon-button "+t,e);return r.append(Z("mdi:"+n)),r.setAttribute("aria-label",i),r.title=i,r.onclick=a,r}function _s(e,t,n,i){let a=e.host,r=t.entity,o=Oa(i),s=(se,_)=>o?_:se,l=ws[o],c=i.config?.time_zone,u=i.config?.unit_system?.temperature||"°C",f=Ae(i,2).format,g=se=>f(se)+" "+u,p=se=>{if(!se)return s("Hors plage","Outside schedule");let _=se.data?.target;if(typeof _=="number")return g(_);if(!Object.hasOwn(Ye,_))return String(_??s("Actif","Active"));let j=t[_==="humidite"?"temperature_humide":"temperature_"+_];return Ye[_][o]+(Number.isFinite(j)?" · "+g(j):"")},x,b,h,y,w,k,E,z,A,C,d,P=m("style");N(P,Na);let v=m("ha-card","schedule");e.replaceChildren(P,v);let T=m("div","header",v),S=Z("mdi:calendar-clock");m("span","icon",T).append(S);let L=m("div","title",T),M=m("div","name",L),q=m("div","caption",L),I=m("div","setpoint",T),F=ri(T,"refresh","refresh",s("Actualiser","Refresh"),ue);a.closeSchedule&&ri(T,"close","close",s("Fermer","Close"),a.closeSchedule);let U=m("div","summary",v),B=m("div","current",U),W=m("div","next",U),ee=m("div","notice",v);ee.setAttribute("role","status");let re=m("div","week",v),Y=m("div","axis",re);for(let se of[0,6,12,18,24])N(m("span",null,Y),se+" h");let pe=je.map((se,_)=>{let j=m("button","day",re);j.setAttribute("aria-label",l[_]),j.onclick=()=>{h=_,de()},N(m("span","weekday",j),l[_].slice(0,3));let J=m("span","track",j);return{button:j,track:J}}),ie=m("div","detail",v);function Q(se){x=se,b=se&&je.map(_=>at(se.week[_]))}function O(se){se.forEach((_,j)=>{let{button:J,track:H}=pe[j];J.setAttribute("aria-pressed",String(j===h)),J.disabled=!!y,J.toggleAttribute("data-today",j===C.day),H.replaceChildren();for(let{start:ne,end:le,block:we}of _){let Ne=m("span","segment",H);Ne.style.width=Ia(le-ne),Ne.dataset.tone=Fa(we),Ne.title=Ee(ne)+" – "+Ee(le)+" · "+p(we)}j===C.day&&(m("span","marker",H).style.left=Ia(C.time))})}function R(se){let{active:_,next:j,day:J,offset:H}=fa(se,C);if(B.replaceChildren(),W.replaceChildren(),N(m("span","caption",B),s("Prévu maintenant","Scheduled now")),N(m("strong",null,B),p(_.block)),j){let ne=Ee(j.start),le=H?(H===1?s("Demain","Tomorrow"):l[J])+" · "+ne:s("À ","At ")+ne;N(m("span","caption",W),le),N(m("strong",null,W),p(j.block))}else N(m("span","caption",W),s("Prochain changement","Next change")),N(m("strong",null,W),s("Aucun","None"))}function V(){return x?.source&&tn(i,r)&&!a.preview&&!a.editMode}function oe(se){ie.replaceChildren();let _=m("div","bar",ie);N(m("strong",null,_),l[h]),V()?se.some(j=>j.block)&&ri(_,"copy","content-copy",s("Copier la journée","Copy day"),()=>ge()):N(m("span","caption",_),s("Lecture seule","Read only"));for(let j of se){let{start:J,end:H,block:ne}=j,le=m(V()?"button":"div","slot",ie);le.dataset.tone=Fa(ne),C.day===h&&J<=C.time&&H>C.time&&le.setAttribute("aria-current","time"),m("span","dot",le),N(m("span","hours",le),Ee(J)+" – "+Ee(H)),N(m("span","profile",le),p(ne)),V()&&(le.append(Z(ne?"mdi:pencil-outline":"mdi:plus")),le.onclick=()=>ge(j))}}function de(){let se=!y&&h===C?.day;C=en(c);let _=i.states?.[r],j=i.states?.[t.climate_entity];if(S.icon=t.icon||"mdi:calendar-clock",typeof i.themes?.darkMode=="boolean"&&(v.style.colorScheme=i.themes.darkMode?"dark":"light"),N(M,t.name||_?.attributes?.friendly_name||r||s("Planning","Schedule")),N(q,s("Planning hebdomadaire","Weekly schedule")),I.hidden=!t.climate_entity,!I.hidden){let ne=j?.attributes?.temperature,le=Et(j)?j.state==="off"?s("Arrêt","Off"):Number.isFinite(ne)?g(ne):"—":"—";I.replaceChildren(),N(m("span","caption",I),s("Consigne","Setpoint")),N(m("strong",null,I),le)}let J=Et(_)&&!!x;if(re.toggleAttribute("data-editing",y==="slot"),re.hidden=ie.hidden=U.hidden=!J,F.disabled=E||!!y,N(ee,r?Et(_)?A?s("Lecture impossible. Réessaie avec Actualiser.","Cannot read the schedule. Try refreshing."):x?"":s("Chargement…","Loading…"):s("Planning indisponible","Schedule unavailable"):s("Choisis une entité de planning.","Select a schedule entity.")),!J)return;(h==null||se)&&(h=C.day);let H=[x,t,h,C.day,Math.floor(C.time/60),!!V(),_];d&&H.every((ne,le)=>ne===d[le])||(d=H,R(b),!y&&(O(b),oe(b[h])))}async function ue(){if(!(k||y||E||!Et(i.states?.[r]))){E=!0,A=!1,de();try{Q(await ba(i,r))}catch{Q(void 0),A=!0}finally{E=!1,k||de()}}}function ge(se){if(!V()||w||E)return;y=se?"slot":"copy",d=void 0,re.toggleAttribute("data-editing",!!se),F.disabled=!0,ie.replaceChildren();let _=i.states?.[t.climate_entity]?.attributes,j={unit:u,min:_?.min_temp??(u==="°F"?45:10),max:_?.max_temp??(u==="°F"?95:35)};ja(ie,{week:x.week,day:h,row:se,dayNames:l,t:s,describe:p,bounds:j,zone:c,preview:H=>O(je.map(ne=>at(H[ne]))),cancel:()=>{y=!1,d=void 0,de()},submit:(H,ne,le,we)=>Ma(a,ne,async()=>{if(w||k||!V()||!ne.isConnected)return;w=le.disabled=!0;let Ne=()=>!k&&V()&&Et(i.states?.[r])&&ne.isConnected;try{let Se=await xa(i,r,x.source,H,Ne);if(!Ne())return;if(Se.conflict){N(we,s("Planning modifié ailleurs. Annule puis actualise avant de réessayer.","Schedule changed elsewhere. Cancel and refresh before retrying."));return}Q(Se),y=!1,de()}catch{k||N(we,s("Enregistrement impossible. Vérifie le planning et tes droits.","Could not save. Check the schedule and your permissions."))}finally{w=le.disabled=!1}})}).scrollIntoView({block:"nearest"})}function X(){k||(document.hidden||de(),z=setTimeout(X,6e4-Date.now()%6e4+25))}function me(){document.hidden||(de(),ue())}return document.addEventListener("visibilitychange",me),X(),ue(),{rawConfig:n,lang:o,zone:c,unit:u,user:i.user,update(se,_){let j=i.states?.[r];i=se,t=_,y&&!V()&&(y=!1,d=void 0),de(),j!==i.states?.[r]&&ue()},dispose(){k=!0,clearTimeout(z),document.removeEventListener("visibilitychange",me)}}}function qa(e,t,n,i=t){let a=rn.get(e),r=Oa(n);!a||a.rawConfig!==i||a.lang!==r||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin?(a?.dispose(),rn.set(e,_s(e,t,i,n))):a.update(n,t)}function $a(e){rn.get(e)?.dispose(),rn.delete(e)}var Wa=ut+`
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
`;var on=new WeakMap,ks=1,zs=2,Ss=4,As=8,Cs=new Set(["unavailable","unknown"]),oi={open_cover:{direction:"opening",state:"open",end:100,feature:ks},close_cover:{direction:"closing",state:"closed",end:0,feature:zs}};function Es(e){let t=e?.state??"unavailable",n=!!e&&!Cs.has(t),i=e?.attributes,a=K(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,o=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:o,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(o&Ss)}}function si(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var Ms={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function Ls(e){let t=m("div","illustrated-cover",e),n=m("div","window-frame",t),i=m("div","window-glass",n);i.setAttribute("aria-hidden","true"),m("span","window-bar",i),m("span","window-slats",i);let a=m("div","scale window-scale",n),r=m("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o)),r.setAttribute("aria-valuetext",s)}}}function Ns(e,t,n){let i=e.host,a=t.entity,r=he(n),o=m("style");o.textContent=Wa;let s=m("ha-card","cover");e.replaceChildren(o,s);let l=m("div","heading-row",s),c=m("button","heading",l),u=m("span","icon-box",c),f=Z("mdi:window-shutter");m("span","icon",u).append(f);let g=Xt(l,u,i,t.mode_badge?.tap_action),p=m("span","words",c),x=m("span","name",p),b=m("span","subtitle",p),h=t.variant==="illustrated"?Ls(s):null;s.toggleAttribute("data-illustrated",!!h);let y=m("div","controls",s),w=m("button","step",y);w.append(Z("mdi:chevron-down"));let k=m("button","position",y),E=m("span","setpoint",k),z=m("span","reading",E),A=m("span","unit",E),C=Z("mdi:stop");C.classList.add("stop"),k.append(C);let d=m("button","step",y);d.append(Z("mdi:chevron-up"));let P=h??Ge(s),{scale:v,input:T}=P;P.setBounds(0,100,1);let S,L,M,q,I,F,U;function B(){let ie=U??I?.position??L.position,Q=ie!=null?`${ie} %`:Ms[L.state]?.[M?0:1]??"—";if(N(z,ie??Q),N(A,ie==null?"":"%"),E.toggleAttribute("data-text",ie==null),s.toggleAttribute("data-open",ie>0||L.moving||L.state==="open"),s.toggleAttribute("data-moving",L.moving),s.toggleAttribute("data-ruler",L.positionControl),h){let R=ie??(L.state==="open"?100:L.state==="closed"?0:null);h.frame.toggleAttribute("data-position-known",R!=null),h.frame.style.setProperty("--opening",`${R??100}%`)}d.disabled=!!I||!si(L,oi.open_cover),w.disabled=!!I||!si(L,oi.close_cover);let O=L.moving&&!!(L.features&As);C.hidden=!O,k.disabled=!O||I?.service==="stop_cover",k.setAttribute("aria-label",O?`${M?"Arrêter":"Stop"} · ${Q}`:Q),v.hidden=!L.positionControl,T.disabled=v.hidden||!!I,v.hidden||P.paint(ie,Q,U!=null)}function W(){clearTimeout(F),I=void 0}function ee(ie,Q,O){U=void 0,xe(S,i,a,{action:"perform-action",perform_action:`cover.${ie}`,target:{entity_id:a},...O==null?{}:{data:{position:O}}},Q)!==!1&&(W(),I={service:ie,position:O,before:L},F=setTimeout(()=>{W(),B()},5e3)),B()}function re(ie,Q){let O=oi[ie];I||!si(L,O)||(L.features&O.feature?ee(ie,Q):ee("set_cover_position",Q,O.end))}w.addEventListener("click",()=>re("close_cover",w)),d.addEventListener("click",()=>re("open_cover",d)),k.addEventListener("click",()=>{k.disabled||ee("stop_cover",k)}),T.addEventListener("input",()=>{T.disabled||!Number.isInteger(T.valueAsNumber)||(U=T.valueAsNumber,B())}),T.addEventListener("change",()=>{let ie=T.valueAsNumber;!T.disabled&&Number.isInteger(ie)&&ie>=0&&ie<=100&&(ie!==L.position||L.moving)?ee("set_cover_position",T,ie):Y()});function Y(){U=void 0,B()}T.addEventListener("blur",Y),T.addEventListener("pointercancel",Y);function pe(ie,Q){S=ie;let O=S.states?.[a];if(L=Es(O),L.positionControl||(U=void 0),I){let{service:V,before:oe}=I;(!L.available||L.features!==oe.features||L.state!==oe.state||V!=="stop_cover"&&L.position!==oe.position)&&W()}M=(S.locale?.language||S.language||"").startsWith("fr");let R=String(Q.name||O?.attributes?.friendly_name||a||(M?"Volet":"Cover"));N(x,R),N(b,Q.subtitle),b.hidden=!Q.subtitle,c.disabled=!a,c.setAttribute("aria-label",[R,Q.subtitle].filter(Boolean).join(" · ")),ae(c,S,i,a,{...Q,tap_action:Q.tap_action??{action:"more-info"}}),T.setAttribute("aria-label",`Position · ${R}`),w.setAttribute("aria-label",M?"Fermer":"Close"),d.setAttribute("aria-label",M?"Ouvrir":"Open"),typeof S.themes?.darkMode=="boolean"&&(s.style.colorScheme=S.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",te(Q.color,"")),f.style.color=te(Q.icon_color,""),f.icon=Q.icon||O?.attributes?.icon||(L.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),g(S,Q,M),q?.remove(),q=be(S,Q,r),q&&u.append(q),ze(s,S,Q,r),B()}return{rawConfig:n,variant:t.variant,card:s,update:pe,dispose:W}}function Ba(e,t,n,i=t){let a=on.get(e);(!a||a.rawConfig!==i||a.variant!==t.variant||a.card.parentNode!==e)&&(a?.dispose(),a=Ns(e,t,i),on.set(e,a)),a.update(n,t)}function Da(e){on.get(e)?.dispose(),on.delete(e)}var Ra=ut+`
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
`;var ln=new WeakMap,ci={action:"more-info"},Ps={tap_action:{action:"toggle"},hold_action:ci},Va=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],sn=e=>!!e&&!["unknown","unavailable"].includes(e.state),li=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function Ha(e){let t=m("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,o)=>{t.disabled=!sn(r),t.setAttribute("aria-label",o),t.setAttribute("aria-checked",String(r?.state==="on")),ae(t,n,i,a,Ps)}}function Ts(e,t,n){let i=m("section","light",e),a=m("div","device-row",i),r=m("button","heading",a),o=Z("mdi:lightbulb-outline");m("span","icon",r).append(o);let s=m("span","name",r),l=m("div","palette",a),c=Ha(a);l.setAttribute("role","group");let u,f,g=li(Va[2][2]);function p(h,y){!sn(f)||!Ft(f)||xe(u,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:h}},y)}let x=Va.map(([h,y,w])=>{let k=m("button","swatch",l),E=li(w);return k.style.setProperty("--swatch",E),k.addEventListener("click",()=>p(w,k)),{button:k,hex:E,fr:h,en:y}}),b=m("input","color-picker",m("label","swatch custom-color",l));return b.type="color",b.value=g,b.addEventListener("change",()=>{let h=b.value.slice(1).match(/../g).map(y=>Number.parseInt(y,16));p(h,b),b.value=g}),(h,y)=>{u=h;let w=f;f=u.states?.[n];let k=y?"Lumière":"Light",E=ot(f),z=E&&li(E);f!==w&&z&&(g=z,b.value=z);let A=f?.state==="on";i.style.setProperty("--tone",A?z||"var(--yellow-color,#d89a43)":"var(--quiet)"),o.icon=A?"mdi:lightbulb-on":"mdi:lightbulb-outline",N(s,k),ae(r,u,t,n,{tap_action:ci}),c(u,t,n,f,k),l.hidden=!Ft(f),l.setAttribute("aria-label",y?"Couleurs de la lumière":"Light colors");for(let{button:C,hex:d,fr:P,en:v}of x)C.disabled=!sn(f),C.setAttribute("aria-label",y?P:v),C.setAttribute("aria-pressed",String(z===d));b.disabled=!sn(f),b.setAttribute("aria-label",y?"Choisir une autre couleur":"Choose another color")}}function js(e,t){let n=e.host,i=t.entity,a=he(t),r=m("style");r.textContent=Ra;let o=m("ha-card","humidifier");e.replaceChildren(r,o);let s=m("div","device-row",o),l=m("button","heading",s),c=m("span","icon-box",l),u=Z("mdi:air-humidifier");m("span","icon",c).append(u);let f=m("span","name",l),g=Ha(s),p=m("output","setpoint",o),x=m("span","",p);N(m("span","unit",p),"%");let b=Ge(o),{scale:h,input:y}=b,w=m("div","bounds",o);w.setAttribute("aria-hidden","true");let k=m("span","",w),E=m("span","",w),z=t.light_entity&&Ts(o,n,t.light_entity),A,C,d,P,v,T,S,L=U=>`${T(U)} %`;function M(){let U=d??P??C?.value;p.hidden=U==null,U!=null&&N(x,T(U));let B=!!C&&C.min<C.max;h.hidden=w.hidden=!B,y.disabled=!B||P!=null,B&&(N(k,L(C.min)),N(E,L(C.max)),b.paint(U,L(U),d!=null))}function q(){clearTimeout(v),P=void 0}y.addEventListener("input",()=>{y.disabled||!Number.isFinite(y.valueAsNumber)||(d=y.valueAsNumber,M())}),y.addEventListener("change",()=>{let U=y.valueAsNumber;d=void 0,!y.disabled&&Number.isFinite(U)&&U!==C.value&&U>=C.min&&U<=C.max&&xe(A,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:U}},y)!==!1&&(P=U,v=setTimeout(()=>{q(),M()},5e3)),M()});let I=()=>{d=void 0,M()};y.addEventListener("blur",I),y.addEventListener("pointercancel",I);function F(U){A=U;let B=A.states?.[i],ee=(A.locale?.language||A.language||"en").startsWith("fr");T=Ae(A,2).format;let re=t.name||B?.attributes?.friendly_name||i||(ee?"Humidificateur":"Humidifier");N(f,re),l.disabled=!i,ae(l,A,n,i,{...t,tap_action:t.tap_action??ci}),g(A,n,i,B,re);let Y=ee?"Consigne d’humidité":"Target humidity";p.setAttribute("aria-label",Y),y.setAttribute("aria-label",Y),u.icon=t.icon||B?.attributes?.icon||(B?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),o.toggleAttribute("data-on",B?.state==="on"),typeof A.themes?.darkMode=="boolean"&&(o.style.colorScheme=A.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",te(t.color,"")),u.style.color=te(t.icon_color,"");let pe=C;C=Gn(B),!C||pe?.min!==C.min||pe?.max!==C.max||pe?.step!==C.step?(d=void 0,q(),C&&b.setBounds(C.min,C.max,C.step)):pe.value!==C.value&&q(),z?.(A,ee),S?.remove(),S=be(A,t,a),S&&c.append(S),ze(o,A,t,a),M()}return{config:t,card:o,update:F,dispose:q}}function Ka(e,t,n){let i=ln.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=js(e,t),ln.set(e,i)),i.update(n)}function Ua(e){ln.get(e)?.dispose(),ln.delete(e)}var ft=`
:host { display:block; min-width:0 }
* { box-sizing:border-box }
:host([hidden]),[hidden] { display:none !important }
ha-card {
  --surface:${$.background};
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --reading-section-gap:9px;
  display:grid; gap:var(--reading-section-gap); min-width:0; padding:13px;
  color:var(--ink); background:var(--surface);
  border:${$.border};
  border-radius:${$.radius};
  box-shadow:${$.shadow};
  font-family:${$.fontFamily};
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
`;function gt(e,t,n){if(!t.length)return[];let i=m("div","reading-sections",e);return t.map(a=>{let r=m(a.collapsible?"details":"section","reading-section",i),o=a.layout==="tile"&&!a.collapsible&&!!a.name;r.classList.toggle("section-tile",o),r.classList.toggle("section-inline",a.layout==="inline");let s=m(a.collapsible?"summary":"h3","section-title",r),l=m("span","section-caption",s);if(a.icon){let g=m("span","section-icon",l);g.append(Z(a.icon)),r.style.setProperty("--section-tone",te(a.color,"var(--quiet)")),r.classList.add("with-icon"),o&&r.prepend(g)}let c=m("span",null,l);a.collapsible?(s.classList.add("section-summary"),s.append(Z("mdi:chevron-right"))):s.hidden=!a.name;let u=m("div","section-items",r),f=a.items.map(g=>{let p=m(g.tap_action||g.entity&&n?"button":"div","section-reading",u),x=m("span","reading-dot",p);x.setAttribute("aria-hidden","true");let b=m("span","reading-name",p),h=m("span","reading-state",p);return g.tap_action&&!g.entity&&(p.classList.add("reading-action"),p.append(Z("mdi:chevron-right"))),{row:p,dot:x,name:b,value:h}});return{title:c,rows:f,defaultAction:n,tile:o}})}function Is(e,t){if(t.state!=null)return t.state;if(!t.entity)return"";let n=e.states[t.entity],i=t.attribute?n?.attributes[t.attribute]:n?.state;if(i==null||["unknown","unavailable"].includes(i))return"—";let a=ve(e,t.entity,t.attribute);return!a.numeric||t.unit==null?a.text:[a.value,t.unit].filter(Boolean).join(" ")}function ht(e,t,n,i){e.forEach(({title:a,rows:r,defaultAction:o,tile:s},l)=>{let c=t.sections[l];N(a,c.name),r.forEach(({row:u,dot:f,name:g,value:p},x)=>{let b=c.items[x],h=n.states[b.entity],y=b.name??(b.state==null?h?.attributes.friendly_name??b.entity:""),w=Is(n,b);N(g,y),g.hidden=s||!y,N(p,w),p.hidden=w==null||w==="",s&&u.localName==="button"&&u.setAttribute("aria-label",[y||c.name,w].filter(Boolean).join(" · ")),f.hidden=!b.color,b.color&&u.style.setProperty("--reading-tone",te(b.color,"var(--quiet)")),b.tap_action?ae(u,n,i,b.entity,b):b.entity&&o&&ae(u,n,i,b.entity,{...b,tap_action:o})})})}var Ja=ft+`
.printer {
  --surface:${$.background};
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
  color:var(--ink); font-family:${$.fontFamily}; font-variant-numeric:tabular-nums; line-height:1.35;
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
  aspect-ratio:16 / 9; border-radius:${$.radius}; background:var(--control);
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
  display:grid; min-width:0; border:${$.border}; border-radius:${$.radius};
  background:var(--surface); box-shadow:${$.shadow}; font-size:var(--signature-caption-font-size,12px);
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
`;var di=new WeakMap,Ga=new WeakMap,Fs=new Set(["pause","resume","stop"]),Xa=Object.freeze({}),tr=new Set(["unknown","unavailable","offline"]),Ya={running:["Impression","Printing"],pause:["En pause","Paused"],prepare:["Préparation","Preparing"],slicing:["Tranchage","Slicing"],init:["Initialisation","Starting"],idle:["Au repos","Idle"],finish:["Terminée","Complete"],failed:["Échec","Failed"],canceled:["Arrêtée","Stopped"],offline:["Hors ligne","Offline"],unavailable:["Indisponible","Unavailable"],unknown:["Inconnu","Unknown"]},ui={printing:"running",paused:"pause",preparing:"prepare",completed:"finish",finished:"finish",cancelled:"canceled",stopped:"canceled",error:"failed"},Os=[["nozzle_entity","Buse","Nozzle","nozzle_target_entity"],["bed_entity","Plateau","Bed","bed_target_entity"],["chamber_entity","Enceinte","Chamber","chamber_target_entity"]],qs=[["finish","Fin","Finished"],["duration","Durée","Duration"],["weight","Filament prévu","Planned filament"]],pi=new Set(["running","prepare","slicing","init","pause"]),Za=/^(?:unknown|unavailable|empty|none|\?)$/i,$s={s:1/60,min:1,h:60,d:1440},cn={action:"more-info"},Ws={tap_action:cn},Bs={action:"toggle"},bt=e=>!!e&&!tr.has(e.state),Mt=e=>!!e&&e!=="none"&&e.action!=="none";function Ie(e,t=""){return m("button",("entity-info "+t).trim(),e)}function Lt(e,t){let n=e?.[t];if(n?.platform!=="bambu_lab"||!n.device_id)return Xa;let i=Ga.get(e);if(!i){i=new Map;for(let[a,r]of Object.entries(e)){let{device_id:o,platform:s,translation_key:l}=r;if(!o||s!=="bambu_lab")continue;let c=a.startsWith("button.")&&Fs.has(l),u=a.startsWith("image.")&&l==="cover_image";!c&&!u||(i.has(o)||i.set(o,{}),i.get(o)[l]??=a)}Ga.set(e,i)}return i.get(n.device_id)??Xa}function mi(e,t){let n=K(e?.state),i=$s[e?.attributes?.unit_of_measurement??"min"];return n===null||n<0||!Number.isFinite(i)?null:nr(Math.round(n*i),t)}function nr(e,t){let n=Math.floor(e/60),i=new Intl.NumberFormat(t),a=e%60;return[n&&i.format(n)+" h",(a||!n)&&i.format(a)+" min"].filter(Boolean).join(" ")}function ir(e,t,n){let i=e?.state;if(/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(i))return i;let a=Date.parse(i);if(!Number.isFinite(a))return null;let r=t.locale?.time_zone==="local"?void 0:t.config?.time_zone,o=t.locale?.time_format,s=o==="12"?!0:o==="24"?!1:void 0;return new Intl.DateTimeFormat(n,{hour:s===!1?"2-digit":"numeric",minute:"2-digit",timeZone:r,hour12:s}).format(a)}function Qa(e){let t=e?.state;return/^\d{4}-\d{2}-\d{2}[T ]/.test(t)?Date.parse(t):NaN}function Ds(e){let t=e?.attributes;if(!bt(e))return{kind:"unavailable"};if(t?.empty===!0||e.state.toLowerCase()==="empty")return{kind:"empty"};let n=t?.color,i=/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(n)&&!(n.length===9&&n.endsWith("00"))?n.slice(0,7):null,a=[t?.name,e.state,t?.type].find(g=>typeof g=="string"&&g.trim()&&!Za.test(g.trim()))?.trim()??"?",r=typeof t?.color_name=="string"?t.color_name.trim():"",o=t?.unknown===!0?"?":r&&!Za.test(r)&&!a.toLowerCase().includes(r.toLowerCase())?a+" · "+r:a,s=K(t?.remain),l=t?.remain_enabled!==!1&&s!==null&&s>=0&&s<=100?s:null,c=K(t?.remaining_weight_g),u=K(t?.tray_weight),f=c!==null&&c>=0?c:l!==null&&u>0?u*(l/100):null;return{kind:"spool",material:o,color:i,active:t?.active===!0,percent:l,weight:f}}function Rs(e){let t=m("span","device-icon",e),n=Z("mdi:printer-3d");t.append(n);let i=Ie(t,"model-preview"),a=m("img","",i);a.alt="",a.decoding="async",a.referrerPolicy="no-referrer";let r;function o(s){i.hidden=!s,n.hidden=s}return o(!1),a.addEventListener("load",()=>o(!!r)),a.addEventListener("error",()=>o(!1)),{icon:n,update(s,l,c,u){let f=bt(s)?et(s.attributes?.entity_picture):null,g=f?new URL(f):null;g?.origin===location.origin&&g.pathname.startsWith("/api/image_proxy/")&&g.searchParams.set("state",s.state);let p=g?.href;r!==p&&(r=p,o(!1),r?a.src=r:a.removeAttribute("src"));let x=c?"Agrandir l’image du modèle":"Enlarge model image";i.title!==x&&(i.title=x,i.setAttribute("aria-label",x)),u(i,l)}}}function Vs(e,t,n){let i=m("div","camera-frame",t),a=m("button","camera",i),r=m("img","",a);r.alt="",r.decoding="async",r.referrerPolicy="no-referrer";let o=m("span","camera-empty",a);o.append(Z("mdi:video-off-outline"));let s=m("span","",o),l=m("div","camera-tools",i),c=m("span","camera-zoom",l);c.setAttribute("aria-hidden","true"),c.append(Z("mdi:arrow-expand"));let u=m("span","",c),f,g,p,x,b=!1,h=!1;function y(){N(s,!f||b?x?"Caméra indisponible":"Camera unavailable":x?"Chargement de la caméra…":"Loading camera…")}function w(){if(!f||!h||document.visibilityState==="hidden")return;let z=new URL(f);z.pathname.startsWith("/api/camera_proxy/")&&z.origin===location.origin&&z.searchParams.set("_",Date.now()),r.src=z.href}function k(){clearInterval(g),g=void 0}function E(){k(),w(),h&&f&&n.startsWith("camera.")&&(g=setInterval(w,1e4))}return r.addEventListener("load",()=>{r.hidden=!1,o.hidden=!0}),r.addEventListener("error",()=>{b=!0,r.hidden=!0,o.hidden=!1,y()}),r.hidden=!0,{tools:l,connect(){p||h||(globalThis.IntersectionObserver?(p=new IntersectionObserver(([z])=>{!p||h===z.isIntersecting||(h=z.isIntersecting,E())}),p.observe(a)):(h=!0,E()))},disconnect(){p?.disconnect(),p=void 0,h=!1,k()},update(z,A){x=A;let C=z.states?.[n],d=bt(C)?et(C.attributes?.entity_picture):null;f!==d&&(f=d,b=!1,f||(r.removeAttribute("src"),r.hidden=!0,o.hidden=!1),E()),a.disabled=!C;let P=x?"Agrandir la caméra":"Enlarge camera";a.setAttribute("aria-label",P),N(u,x?"Agrandir":"Enlarge"),y(),ae(a,z,e,n,{tap_action:cn})}}}function Hs(e,t){let n=m("section","ams",e),i=m("header","ams-header",n);m("h3","",i).append(Z("mdi:printer-3d-nozzle-outline"),"AMS");let r=Ie(i,"humidity"),o=m("ul","spools",n),s=t.map((l,c)=>{let u=m("li","spool",o),f=Ie(u,"spool-info"),g=m("span","spool-heading",f),p=m("span","swatch",g);p.setAttribute("aria-hidden","true"),N(m("span","slot",g),`A${c+1}`);let x=m("strong","material",g),b=m("span","spool-amounts",f),h=m("strong","spool-percent",b),y=m("span","spool-weight",b);return{id:l,row:u,button:f,swatch:p,material:x,amounts:b,percent:h,weight:y}});return{humidity:r,rows:s}}function er(e,t,n,i,a,r=!1){let o=m("div",r?"layer":"temperature",e),s=Ie(o,"label");s.tabIndex=-1;let l=m("div","measure-value",o),c=t?Ie(l,"measured"):m("span","measured",l),u=m("span","",c),f=m("small","",c),g=n?Ie(l,r?"total":"target"):null,p=g?m("small","",g):null;return{group:o,id:t,targetId:n,fr:i,en:a,layer:r,label:s,measured:c,main:u,unit:f,target:g,targetValue:p}}function Ks(e,t){let n=m("style");n.textContent=Ja;let i=m("div","printer");e.replaceChildren(n,i);let a=m("ha-card","printer-header",i),r=m("header","device",a),o=m("h2","",r),s=m("span","",o),l=Ie(o,"status");l.setAttribute("aria-live","polite");let c=Ie(r,"job"),u=Rs(a),f=m("div","summary-values",a),g=Ie(f,"completion"),p=m("span","label",g),x=m("strong","",g),b=m("span","",x);N(m("small","",x)," %");let h=m("div","schedule",f),y=Ie(h,"remaining"),w=m("span","label",y),k=m("strong","",y),E=Ie(h,"eta"),z=t.layer_entity||t.total_layers_entity?er(f,t.layer_entity,t.total_layers_entity,"Couche","Layer",!0):null,A=m("div","timings",a),C=Ie(A,"stage"),d=Ie(A,"elapsed"),P=m("div","print-result",a),v=qs.map(([W,ee,re])=>{let Y=Ie(P);return{key:W,fr:ee,en:re,row:Y,label:m("span","label",Y),value:m("strong","result-value",Y)}}),T=t.camera_entity?Vs(e.host,i,t.camera_entity):null,S=m("ha-card","temperatures",i),L=m("h3","",S),M=m("div","measures",S),q=Os.filter(([W])=>t[W]).map(([W,ee,re,Y])=>er(M,t[W],t[Y],ee,re));S.hidden=!q.length,z&&q.push(z);let I=t.ams_humidity_entity||t.ams_tray_entities?.length?Hs(i,t.ams_tray_entities??[]):null,F=m("footer","controls",i),U=[["pause","mdi:pause","Pause","Pause"],["stop","mdi:stop","Arrêter","Stop"],["light","mdi:lightbulb-outline","Lumière","Light"]].map(([W,ee,re,Y])=>{let pe=W==="light"&&T,ie=m("button",`command ${W}`,pe?T.tools:F),Q=Z(ee);return ie.append(Q),{key:W,button:ie,icon:Q,label:m("span","",ie),fr:re,en:Y}}),B=t.sections?.length?gt(m("ha-card","",i),t.sections,cn):[];return{config:t,card:i,modelPreview:u,name:s,job:c,status:l,camera:T,sections:B,values:f,completion:g,progressLabel:p,percentage:b,remaining:y,remainingLabel:w,time:k,schedule:h,timings:A,eta:E,elapsed:d,stage:C,result:P,resultRows:v,readingsTitle:L,layer:z,rows:q,ams:I,controls:F,actions:U}}function Us(e,t,n,i,a,r,o){if(r!=="finish"){e.result.hidden=!0;return}let s=n.states?.[t.end_time_entity],l=Qa(s),c=Qa(n.states?.[t.start_time_entity]),u=l<=Date.now(),f=Number.isFinite(l)&&!u?null:ir(s,n,i),g=u&&l>=c?Math.round((l-c)/6e4):null,p=mi(n.states?.[t.elapsed_time_entity],i),x=ve(n,t.filament_weight_entity),b={finish:[f,t.end_time_entity],duration:[p??(g===null?null:"≈ "+nr(g,i)),p===null?t.start_time_entity:t.elapsed_time_entity],weight:[x.numeric?x.text:null,t.filament_weight_entity]};for(let{key:h,fr:y,en:w,row:k,label:E,value:z}of e.resultRows){let[A,C]=b[h];k.hidden=A===null,N(E,a?y:w),N(z,A),o(k,C)}e.result.hidden=e.resultRows.every(({row:h})=>h.hidden)}function Js(e,t,n,i,a,r,o){let s=!t.entity||r!=="idle"&&!tr.has(r),l=z=>n.states?.[t[z]],c=K(l("progress_entity")?.state),u=c===null?null:Math.max(0,Math.min(100,c)),f=mi(l("remaining_time_entity"),i),g=ir(l("end_time_entity"),n,i),p=mi(l("elapsed_time_entity"),i),x=!t.entity||pi.has(r),b=l("stage_entity"),h=s&&e.result.hidden;e.completion.hidden=!h||u===null,e.remaining.hidden=!h||f===null||!x,e.eta.hidden=!h||!g||!x||r==="pause",e.schedule.hidden=e.remaining.hidden&&e.eta.hidden,e.layer&&(e.layer.group.hidden=!s),e.values.hidden=e.completion.hidden&&e.schedule.hidden&&(!e.layer||e.layer.group.hidden),e.elapsed.hidden=!h||p===null;let y=bt(b)?Ce(n,t.stage_entity):"",w=b?.state?.toLowerCase(),k=y===e.status.textContent||(ui[w]??w)===r;e.stage.hidden=!h||!x||!y||k,e.timings.hidden=e.elapsed.hidden&&e.stage.hidden,N(e.progressLabel,a?"Progression":"Progress"),N(e.remainingLabel,a?"Restant":"Remaining");let E="";u!==null&&(E=u===c?ve(n,t.progress_entity).value:Le(n,u,t.progress_entity)),N(e.percentage,E),N(e.time,f),N(e.eta,(a?"Fin à ":"Ends at ")+(g??"")),N(e.elapsed,(a?"Écoulé ":"Elapsed ")+(p??"")),N(e.stage,y),o(e.completion,t.progress_entity),o(e.remaining,t.remaining_time_entity),o(e.eta,t.end_time_entity),o(e.elapsed,t.elapsed_time_entity),o(e.stage,t.stage_entity)}function Gs(e,t,n,i,a,r){let o=n.states?.[t.light_entity],s=r==="pause",l=Lt(n.entities,t.entity),c=p=>t[`${p}_action`]??(l[p]?{action:"perform-action",perform_action:"button.press",target:{entity_id:l[p]}}:void 0),u=c("pause"),f=c("resume"),g=c("stop");typeof g=="string"&&(g={action:g}),Mt(g)&&g.confirmation==null&&(g={...g,confirmation:{text:a?"Arrêter cette impression ?":"Stop this print?"}});for(let{key:p,button:x,icon:b,label:h,fr:y,en:w}of e.actions){let k=p==="pause",E=p==="light",z=k&&s?"resume":p,A=k?s?f:u:E?Bs:g;x.hidden=k?!Mt(u)&&!Mt(f):E?!t.light_entity:!Mt(g);let C=r==="running"||s||!k&&r==="prepare",d=t[`${z}_action`]==null&&l[z],P=d?n.states?.[d]?.state:void 0;if(x.disabled=E?!bt(o):!Mt(A)||!C||!!d&&(!P||P==="unavailable"),E){let v=o?.state==="on";x.setAttribute("aria-pressed",String(v)),x.setAttribute("aria-label",a?y:w),x.title=a?y:w,b.icon=v?"mdi:lightbulb-on":"mdi:lightbulb-outline"}k&&(b.icon=s?"mdi:play":"mdi:pause"),N(h,k&&s?a?"Reprendre":"Resume":a?y:w),ae(x,n,i,E?t.light_entity:t.entity,E?{tap_action:A,hold_action:cn}:{tap_action:A})}e.controls.hidden=e.actions.every(({button:p})=>p.hidden||p.parentElement!==e.controls)}function ar(e,t,n,i){let a=di.get(e);(!a||a.config!==i)&&(a?.camera?.disconnect(),a=Ks(e,i),di.set(e,a));let r=n.locale?.language||n.language||"en",o=(n.language||r).startsWith("fr"),s=(p,x)=>{x&&ae(p,n,e.host,x,Ws)},l=n.states?.[t.entity]?.state?.toLowerCase()??"unavailable",c=Object.hasOwn(ui,l)?ui[l]:l,u=n.states?.[t.job_entity];N(a.name,t.name||(o?"Imprimante 3D":"3D printer"));let f=Lt(n.entities,t.entity).cover_image;a.modelPreview.icon.icon=t.icon||"mdi:printer-3d",a.modelPreview.update(c==="idle"?void 0:n.states?.[f],f,o,s),a.job.hidden=!bt(u)||c==="idle",N(a.job,u?.state),a.card.dataset.status=c,a.status.hidden=!t.entity;let g=Object.hasOwn(Ya,c)&&Ya[c][o?0:1];N(a.status,g||Ce(n,t.entity)),s(a.status,t.entity),s(a.job,t.job_entity),a.camera?.connect(),a.camera?.update(n,o),Us(a,t,n,r,o,c,s),Js(a,t,n,r,o,c,s),N(a.readingsTitle,o?"Températures":"Temperatures");for(let p of a.rows){let x=o?p.fr:p.en;N(p.label,x);let b=ve(n,p.id),h=b.numeric?b.value:"—",y=!p.layer&&b.unit?" "+b.unit:"";if(N(p.main,h),N(p.unit,y),p.id&&p.measured.setAttribute("aria-label",x+" "+h+y),s(p.label,p.id??p.targetId),s(p.measured,p.id),p.target){let w=ve(n,p.targetId),k=K(n.states?.[p.targetId]?.state),E=p.targetId===t.chamber_target_entity&&k===(w.unit==="°F"?32:0);if(p.target.hidden=!p.layer&&(!pi.has(c)||!w.numeric||E),!p.target.hidden){let z=p.layer?w.value:w.text,A=p.layer?o?"Nombre total de couches":"Total layers":x+" · "+(o?"Cible":"Target");N(p.targetValue," / "+z),p.target.setAttribute("aria-label",A+" "+z),p.layer||(p.target.title=(o?"Cible ":"Target ")+z),s(p.target,p.targetId)}}}if(a.ams){let p=ve(n,t.ams_humidity_entity);a.ams.humidity.hidden=!t.ams_humidity_entity||!p.numeric,N(a.ams.humidity,(o?"Humidité ":"Humidity ")+p.text),s(a.ams.humidity,t.ams_humidity_entity);let x=Ae(n,0);for(let b of a.ams.rows){let h=Ds(n.states?.[b.id]),y=h.active&&pi.has(c);b.row.dataset.kind=h.kind,b.row.toggleAttribute("data-active",!!y),b.swatch.style.setProperty("--spool",h.color??""),N(b.material,h.kind==="empty"?o?"Vide":"Empty":h.material||"—"),b.percent.hidden=h.percent==null,b.weight.hidden=h.weight==null,b.amounts.hidden=b.percent.hidden&&b.weight.hidden,b.percent.hidden||N(b.percent,x.format(h.percent)+" %"),b.weight.hidden||N(b.weight,"≈ "+x.format(h.weight)+" g"),s(b.button,b.id)}}Gs(a,t,n,e.host,o,c),ht(a.sections,t,n,e.host)}function rr(e){di.get(e)?.camera?.disconnect()}var Xs=Zt+ft+`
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
`,or=new WeakMap,fi=e=>e&&(e.action??e)!=="none";function sr(e,t){if(fi(t))return m("button","measure-action",e)}function lr(e,t,n,i,a,r,o){e&&(e.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),ae(e,t,n,i,{tap_action:a}))}function Ys(e,t){let n=m("style");n.textContent=Xs;let i=m("ha-card");i.classList.toggle("side-sections",t.sections_position==="side"&&!!t.sections?.length),e.replaceChildren(n,i);let a=m("div","heading",i),r=[t.tap_action,t.hold_action,t.double_tap_action].some(fi),o=m(r?"button":"div","identity",a),s=m("span","icon",o),l=Z("mdi:gauge");s.append(l);let c=m("span",null,o),u=m("span","name",c),f=m("span","subtitle",c),g=m(fi(t.badge?.tap_action)?"button":"span","badge",a),p=m("div","gauge-area",i),x=m("div","gauge",p),b=sr(p,t.value_tap_action),h=m("div","face",x),{paintDial:y}=Yt(h),w=m("div","reading",h),k=m("span","label",w),E=m("div","number",w),z=m("span",null,E),A=m("span","unit",E),C=m("div","bounds",x),d=m("span",null,C),P=m("span",null,C),v=m("dl","measurements",i),T=(t.information??[]).map(L=>{let M=m("div",null,v),q=m("dt","measurement-name",M),I=m("dd","measurement-value",M);return{description:q,value:m("span",null,I),unit:m("span","unit",I),action:sr(M,L.tap_action)}});v.hidden=!T.length;let S=gt(i,t.sections??[]);return{config:t,card:i,heading:a,identity:o,icon:s,glyph:l,name:u,subtitle:f,badge:g,gauge:x,paintDial:y,label:k,value:z,unit:A,lower:d,upper:P,gaugeAction:b,measurements:T,sections:S}}function cr(e,t,n){let i=ve(t,n.entity,n.attribute);N(e.value,i.numeric?i.value:"—");let a=i.numeric?n.unit??i.unit:"";return N(e.unit,a),a}function dr(e,t,n,i){let a=or.get(e);(!a||a.config!==i)&&(a=Ys(e,i),or.set(e,a));let r=n.states[t.entity],o=r?.attributes.friendly_name??t.entity,s=(n.language||n.locale?.language||"").startsWith("fr"),l=t.name||o||(s?"Jauge":"Gauge"),c=t.label||o||l;a.card.style.setProperty("--tone",te(t.color)),a.glyph.icon=t.icon||r?.attributes.icon||"mdi:gauge",N(a.name,l),a.name.hidden=t.show_name===!1,N(a.subtitle,t.subtitle),a.subtitle.hidden=!t.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let u=be(n,t);u&&a.icon.append(u),a.icon.hidden=t.show_name===!1&&!u,a.identity.hidden=a.name.hidden&&a.subtitle.hidden&&a.icon.hidden,a.identity.localName==="button"&&ae(a.identity,n,e.host,t.entity,t);let f=t.badge,g=f?.name||(f?.entity?Ce(n,f.entity):"");N(a.badge,g),a.badge.hidden=!g,a.heading.hidden=a.identity.hidden&&a.badge.hidden,a.badge.style.setProperty("--badge-tone",te(f?.color,"var(--quiet)")),a.badge.localName==="button"&&ae(a.badge,n,e.host,f.entity??t.entity,f);let{min:p=0,max:x=100}=t,b=t.attribute?r?.attributes[t.attribute]:r?.state,h=K(b),y=h===null?null:Math.max(0,Math.min(1,(h-p)/(x-p)));a.paintDial(y||null),N(a.label,c);let w=cr(a,n,t),k=[a.value.textContent,w].filter(Boolean).join(" ");lr(a.gaugeAction,n,e.host,t.entity,t.value_tap_action,c,k);let E=t.unit??(t.attribute?"":r?.attributes.unit_of_measurement??""),z=Ae(n,6),A=C=>[z.format(C),E].filter(Boolean).join(" ");if(N(a.lower,A(p)),N(a.upper,A(x)),h===null)for(let C of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(C);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",p),a.gauge.setAttribute("aria-valuemax",x),a.gauge.setAttribute("aria-valuenow",Math.max(p,Math.min(x,h))),a.gauge.setAttribute("aria-valuetext",k);a.measurements.forEach((C,d)=>{let P=t.information[d],v=P.name||n.states[P.entity]?.attributes.friendly_name||P.entity;N(C.description,v);let T=cr(C,n,P),S=[C.value.textContent,T].filter(Boolean).join(" ");lr(C.action,n,e.host,P.entity,P.tap_action,v,S)}),ht(a.sections,t,n,e.host)}var Zs=ft+`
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
`,ur=new WeakMap,pr="mdi:format-list-bulleted";function Qs(e,t){let n=m("style");n.textContent=Zs;let i=m("ha-card");e.replaceChildren(n,i);let a=m("header","details-heading",i);a.hidden=t.show_name===!1,i.classList.toggle("headingless-details",a.hidden);let r=m("span","details-icon",a),o=Z(pr);r.append(o);let s=m("h2","details-name",a),l=gt(i,t.sections??[]);return{config:t,card:i,icon:r,glyph:o,name:s,sections:l}}function mr(e,t,n,i){let a=ur.get(e);(!a||a.config!==i)&&(a=Qs(e,i),ur.set(e,a));let r=(n.language||n.locale?.language||"").startsWith("fr");N(a.name,t.name||(r?"Détails":"Details")),a.glyph.icon=t.icon||pr,a.card.style.setProperty("--tone",te(t.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let o=be(n,t);o&&a.icon.append(o),ht(a.sections,t,n,e.host)}var el=`
:host { display:block; min-width:0; height:100% }
* { box-sizing:border-box }
ha-card {
  --radius:${$.radius};
  --square-surface:${$.background};
  display:block; position:relative; isolation:isolate; height:100%; min-height:120px;
  background:var(--square-surface); color:var(--primary-text-color);
  border:${$.border};
  border-radius:var(--radius);
  box-shadow:${$.shadow};
  font-family:${$.fontFamily};
}
ha-card.tint { background:color-mix(in srgb,var(--dp-accent) 16%,var(--square-surface)) }
button { margin:0; padding:0; border:0; font:inherit; color:inherit; background:none; cursor:pointer; text-align:start; touch-action:manipulation }
button:focus-visible { outline:2px solid var(--primary-color,#03a9f4); outline-offset:-2px }
.surface { position:absolute; inset:0; width:100%; height:100%; border-radius:max(0px,calc(var(--radius) - 1px)) }
@media (hover:hover) { .square:not(.no-hover) .surface:hover { background:color-mix(in srgb,currentColor calc(${$.hoverOpacity} * 100%),transparent) } }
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
`,fr=new WeakMap;function Me(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function tl(e){let t=fr.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=el;let i=Me("ha-card","square"),a=Me("button","surface"),r=Me("div","body"),o=Me("span","main-icon"),s=Me("div","title"),l=Me("button","value"),c=Me("span","number"),u=Me("span","unit");l.append(c,u);let f=Me("button","secondary"),g=Me("span","art");g.setAttribute("aria-hidden","true");let p=Me("div","footer"),x=Me("div","buttons"),b=Me("span","alert");p.append(f,x),r.append(o,s,l,g,p),i.append(a,r,b),e.replaceChildren(n,i);let h={card:i,body:r,surface:a,icon:o,title:s,value:l,number:c,unit:u,secondary:f,art:g,buttons:x,alert:b,subViews:new Map};return fr.set(e,h),h}function nl(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function il(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function al(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function rl(e,t,n,i){let{buttons:a,card:r,subViews:o}=e,s=nl(n),l=s.filter(p=>Oe(i,p.visibility,p.entity)),c=new Set(l.map(p=>p.index));for(let[p,x]of o)c.has(p)||(x.element.remove(),o.delete(p));let u=null;for(let p of l){let x=o.get(p.index);if(!x){let P=Me("button","sub"),v=Me("span","sub-icon"),T=Me("span","sub-label"),S=Me("span","sub-alert");P.append(v,T,S),x={element:P,icon:v,label:T,badge:S},o.set(p.index,x)}let{element:b,icon:h,label:y,badge:w}=x;b.dataset.position=String(p.index+1),b.dataset.pinIndex=String(p.index+1),(b.previousElementSibling!==u||b.parentNode!==a)&&a.insertBefore(b,u?u.nextElementSibling:a.firstElementChild),u=b;let k=i.states?.[p.entity],E=p.type==="switch",z=p.name??k?.attributes?.friendly_name??p.entity??"",A=[];(p.show_name===!0||p.name&&p.show_name!==!1)&&A.push(z),(p.show_state||p.attribute)&&A.push(Ue(i,p.entity,p));let C=A.join(" · ");N(y,C),y.hidden=!C||E,b.setAttribute("aria-label",[z,...A.filter(P=>P!==z)].filter(Boolean).join(" · ")),b.title=b.getAttribute("aria-label"),b.classList.toggle("switch",E),E?(b.setAttribute("role","switch"),b.setAttribute("aria-checked",["on","locked","open"].includes(k?.state)?"true":"false")):(b.removeAttribute("role"),b.removeAttribute("aria-checked")),h.hidden=p.show_icon===!1||E,h.hidden||Pe(h,i,p.entity,{icon:p.icon}),Fe(b,{...p,color:p.color??n.color},i,p.entity);let d=be(i,n,p.entity?[p.entity]:[]);w.replaceChildren(...d?[d]:[]),ae(b,i,t.host,p.entity,al(p))}a.toggleAttribute("hidden",l.length===0);let f=n.controls==="measure",g=il(n,s);a.classList.toggle("measure",f),a.classList.toggle("corner",g),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",g&&l.length>0)}var gr={tap_action:{action:"more-info"}};function hr(e,t,n){let i=tl(e),{card:a,surface:r,icon:o,title:s,value:l,number:c,unit:u,secondary:f,art:g,alert:p}=i,x=t.entity,b=n.states?.[x],h=t.name??b?.attributes?.friendly_name??x??"",y=De(n,t.secondary,x),w=y.text.trim()!=="",k=t.state==null?ve(n,x,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},E=k.unit,z=t.illustration||t.image,A=!1;if(z){let q=Pe(g,n,x,t);A=!!q&&(q.localName==="img"||!!q.querySelector("img"))}g.toggleAttribute("hidden",!A),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!z),o.hidden||(Pe(o,n,x,{icon:t.icon}),Fe(o,t,n,x)),a.classList.toggle("no-icon",o.hidden),a.classList.toggle("illustrated",A),a.classList.toggle("art-centered",A&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let C=K(t.progress_max);a.toggleAttribute("data-progress",C>0),C>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(K(b?.state)??0)*100/C))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0);let d=t.auto_height===!0&&!A&&t.controls!=="measure",P=d&&!o.hidden&&t.icon_position==="bottom_right";a.classList.toggle("compact-header",d&&!P&&t.compact_header===!0),a.classList.toggle("icon-bottom-right",P),a.classList.toggle("value-right",t.value_alignment==="right"),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!w&&!t.auto_height&&!A&&t.controls!=="measure"),a.style.setProperty("--dp-accent",te(t.color));let v=te(t.border_color,"");a.style.boxShadow=v?"inset 0 0 0 2px "+v:"",N(s,h),s.toggleAttribute("hidden",t.show_name===!1),s.title!==h&&(s.title=h),N(c,k.value),N(u,E),l.classList.toggle("textual",P&&!k.numeric),l.toggleAttribute("hidden",t.show_state===!1||k.value==="");let T=[k.value,E].filter(Boolean).join(" ");l.title!==T&&(l.title=T);let S=[h,T].filter(Boolean).join(" · ");l.ariaLabel!==S&&(l.ariaLabel=S),l.disabled=t.card_only_action===!0,ae(l,n,e.host,x,gr),f.toggleAttribute("hidden",!w),tt(f,y.text,t.secondary_bold===!0),f.title!==y.text&&(f.title=y.text),f.toggleAttribute("disabled",!y.entity||t.card_only_action===!0),f.style.pointerEvents=y.entity?"":"none",y.entity&&ae(f,n,e.host,y.entity,gr),r.ariaLabel!==h&&(r.ariaLabel=h),ae(r,n,e.host,x,t),rl(i,e,t,n);let L=he(t),M=be(n,t,L);p.classList.toggle("on-icon",!o.hidden),p.replaceChildren(...M?[M]:[]),ze(a,n,t,L)}var dn=new WeakMap,$e={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},un=new Set(["off","standby"]),vr=new Set(["switch","light","input_boolean","fan","remote"]),br={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},ol=`
:host {display:block;min-width:0;-webkit-tap-highlight-color:transparent}
:host([hidden]),[hidden] {display:none!important}
* {box-sizing:border-box}
.carousel {container-type:inline-size;display:flex;align-items:center;gap:3px;height:52px;color:var(--primary-text-color);font-family:${$.fontFamily}}
.rail {display:flex;gap:7px;min-width:0;flex:1;height:52px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;scroll-snap-type:x mandatory;overscroll-behavior-inline:contain}
.rail::-webkit-scrollbar {display:none}
.activity,.empty {height:52px;min-width:0;display:flex;gap:5px;align-items:center;padding:2px 6px;border-radius:${$.radius};background:${$.background};border:${$.border};box-shadow:${$.shadow};scroll-snap-align:start}
.rail>.activity {flex:0 0 auto;width:max-content;max-width:100%}
@media (hover:hover) {
  .activity:hover {
    --activity-hover-tint:color-mix(in srgb,currentColor calc(${$.hoverOpacity}*100%),transparent);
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
.rail {border-radius:${$.radius}}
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
`;function pn(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function Ze(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function sl(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(vr.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&Ze(t,$e.volume)?"volume":["tv","projector"].includes(i)&&Ze(t,$e.turn_on|$e.turn_off)?"power":Ze(t,$e.play|$e.pause)?"play_pause":Ze(t,$e.volume)?"volume":Ze(t,$e.turn_on|$e.turn_off)?"power":"none"}function wr(e,t,n){if(!pn(t))return;let i=e.entity.split(".")[0],a=un.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(vr.has(i)||i==="media_player"&&Ze(t,$e[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&Ze(t,$e.volume))return"media_player.volume_set";if(n==="play_pause"){let r=At(t.state);if(Ze(t,r?$e.pause:$e.play))return r?"media_player.media_pause":"media_player.media_play"}}}function _r(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!pn(t)||un.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:Wt(t)}function ll(e,t,n,i,a=_r(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return De(e,t.secondary,t.entity).text;if(!pn(n))return Ce(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!un.has(n.state)&&r.media_title?a?r.media_title+" · "+Ve(a.position):r.media_title:Ce(e,t.entity)}function kr(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=_r(n,i,a);r?.ticking?e.stopPlayback??=Bt(e.el,()=>kr(e)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null);let o=ll(t,n,i,a,null),s=r?" · "+Ve(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),u=" · "+Ve(c);e.clock.dataset.reserve!==u&&(e.clock.dataset.reserve=u)}N(e.detailLabel,o),N(e.clockValue,s);let l=[e.name.textContent,o+s].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}var gi=e=>e==null||e==="none"||e.action==="none";function xr(e,t){let{current:n,host:i}=e,a=wr(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),xe(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function cl(e){let t=m("article","activity"),n=m("button","main"),i=m("span","art"),a=m("span","copy"),r=m("span","name"),o=m("span","detail"),s=m("span","detail-label",o),l=m("span","detail-clock",o),c=m("span","clock-value",l);a.append(r,o),n.append(i,a);let u=m("button","command"),f=Z("mdi:power");u.append(f);let g=m("label","volume"),p=m("input","level"),x=m("output","percentage");p.type="range",p.min=0,p.max=100,p.step=1,x.setAttribute("aria-hidden","true"),g.append(p,x),t.append(n,u,g);let b={el:t,host:e,main:n,art:i,name:r,detail:o,detailLabel:s,clock:l,clockValue:c,command:u,glyph:f,volume:g,input:p,output:x};u.addEventListener("click",()=>xr(b)),p.addEventListener("pointerdown",()=>{clearTimeout(b.reconcile),b.dragging=!0});for(let h of["pointerup","pointercancel","lostpointercapture","blur"])p.addEventListener(h,()=>{b.dragging=!1});return p.addEventListener("input",()=>{x.textContent=p.value+" %"}),p.addEventListener("change",()=>{xr(b,Number(p.value)),clearTimeout(b.reconcile),b.reconcile=setTimeout(()=>{!b.dragging&&b.el.isConnected&&b.serverLevel!=null&&(p.value=String(b.serverLevel),x.textContent=b.serverLevel+" %")},2e3)}),b}function dl(e,t,n,i,a){let r=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&r&&r.connection===i.connection&&st(r,i)&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(g=>r.states?.[g]===i.states?.[g])&&e.alertSensors.every(g=>r.states?.[g]===i.states?.[g]))return;let s=i.states?.[t.entity],l=sl(t,s);e.current={hass:i,item:t,entity:s,mode:l};let c=t.name??s?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,kr(e),e.main.disabled=t.tap_action!=null&&gi(t.tap_action)&&gi(t.hold_action)&&gi(t.double_tap_action),ae(e.main,i,e.host,t.entity,t),Pe(e.art,i,t.entity,t),o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:kt(n.alert_manager,t.alert_manager)},e.alertSensors=qt(e.policy),e.ids=he(t));let u=e.alertSensors.map(g=>i.states?.[g]);if(o||e.lang!==a||u.some((g,p)=>e.sources[p]!==g)){let g=be(i,e.policy,e.ids);e.badge?.remove(),g&&e.art.append(g),e.badge=g,e.sources=u,e.lang=a,ze(e.el,i,e.policy,e.ids)}let f=wr(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let g=At(s?.state),p=pn(s)&&!un.has(s.state);e.glyph.icon=l==="power"?"mdi:power":g?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!f;let x=l==="power"?a[p?5:4]:a[g?7:6];e.command.title=x+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(p)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let g=s?.attributes?.volume_level,p=typeof g=="number"&&Number.isFinite(g),x=p?Math.round(Math.max(0,Math.min(1,g))*100):null;e.input.disabled=!f||!p,e.input.setAttribute("aria-label",a[8]+" · "+c);let b=x!==e.serverLevel;e.serverLevel=x,!e.dragging&&b&&(e.input.value=String(x??0),e.output.textContent=p?x+" %":"—")}}function hi(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function yr(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),o=t>0?r.find(s=>s>1):r.findLast(s=>s<-1);n.scrollBy({left:(o??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function ul(e){let t=document.createElement("style");t.textContent=ol;let n=m("div","carousel"),i=m("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=m("button","step"),r=m("button","step"),o=m("div","empty");a.append(Z("mdi:chevron-left")),r.append(Z("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,o),e.replaceChildren(t,n);let s={root:e,frame:n,rail:i,prev:a,next:r,empty:o,rows:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),s.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",s.onTab,!0),a.addEventListener("click",()=>yr(s,-1)),r.addEventListener("click",()=>yr(s,1)),i.addEventListener("scroll",()=>hi(s),{passive:!0}),s.observer=new ResizeObserver(()=>{s.navigationFrame=requestAnimationFrame(()=>hi(s))}),s.observer.observe(i),dn.set(e,s),s}function zr(e){let t=dn.get(e);if(t){dn.delete(e),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0);for(let n of t.rows.values())clearTimeout(n.reconcile),n.stopPlayback?.();nt(t,!0)}}function Sr(e,t,n){let i=dn.get(e)??ul(e),a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=br[a]??br.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let o=new Map;for(let[c,u]of(t.items??[]).entries())typeof u?.entity=="string"&&Oe(n,u.visibility,u.entity)&&o.set(c,u);for(let[c,u]of i.rows)o.has(c)||(clearTimeout(u.reconcile),u.stopPlayback?.(),i.observer.unobserve(u.el),u.el.remove(),i.rows.delete(c));let s=null;for(let[c,u]of o){let f=i.rows.get(c);f||(f=cl(e.host),f.el.dataset.pinIndex=String(c+1),i.rows.set(c,f),i.observer.observe(f.el),i.rail.insertBefore(f.el,s?s.nextElementSibling:i.rail.firstElementChild)),dl(f,u,t,n,r),s=f.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=r[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;nt(i,!l),hi(i)}var pl=new Set(["color","icon_color","background","icon"]);function Ar(e,t,n){if(!e?.states||!n&&!e.entity)return null;let i=new Map;for(let[a,r]of Object.entries(e.states)){if(!r||typeof r!="object")continue;let o=Object.entries(r).filter(([s,l])=>pl.has(s)&&typeof l=="string");o.length&&i.set(a,Object.fromEntries(o))}return i.size?{entity:e.entity||n,path:t,states:i}:null}function Cr(e,t){let n=!1;for(let i of e){let a=t.states[i.entity]?.state??"unknown",r=i.states.get(a);r!==i.selected&&(i.selected=r,n=!0)}return n}function Er(e,t){for(let{path:n,selected:i}of t)i&&Object.assign(n.reduce((a,r)=>a[r],e),i)}var Mr=new WeakMap,mn=new WeakMap,ml=6e4,fl=1024,gl=new Set(["tap_action","hold_action","double_tap_action","pause_action","resume_action","stop_action","visibility","alert_manager","pin","reactions"]),hl=e=>typeof e=="string"&&/{[{%#]/.test(e);function Nr(e,t){let n=Ke(e)==="flow",i=[];function a(r,o,s){if(hl(r))i.push({path:o,template:r,entity:s});else if(r&&typeof r=="object"){let l=n&&o.at(-2)==="slots"?r.primary:null,c=typeof l=="string"&&l.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],u=r.entity||c||s;if(t&&r.state_styles){let f=Ar(r.state_styles,o,u);f&&t.push(f)}for(let[f,g]of Object.entries(r))f!=="entity"&&f!=="state_styles"&&!gl.has(f)&&a(g,[...o,f],u)}}return a(e,[],e.entity),i}function Lr(e,t,n,i=""){let a=Mr.get(e);a||Mr.set(e,a=new Map);let r=JSON.stringify([t.template,t.entity||"",i]),o=a.get(r);if(!o){let s=mn.get(e)?.get(r);mn.get(e)?.delete(r),o={listeners:new Set,value:s?.expires>Date.now()?s.value:""},a.set(r,o);let l={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(l.variables={entity:t.entity,config:{entity:t.entity}}),o.subscription=Promise.resolve().then(()=>e.subscribeMessage(c=>{if(!o.listeners.size)return;o.received=!c.error;let u=c.error?"":c.result??"";if(u!==o.value){o.value=u;for(let f of o.listeners)f(u)}},l)).catch(()=>{})}return o.listeners.add(n),(o.received||o.value!=="")&&n(o.value),()=>{if(o.listeners.delete(n),!o.listeners.size){if(a.delete(r),o.received){let s=mn.get(e);s||mn.set(e,s=new Map),s.set(r,{value:o.value,expires:Date.now()+ml}),s.size>fl&&s.delete(s.keys().next().value)}o.subscription.then(s=>s?.()).catch(()=>{})}}}function Pr(e,t,n,i,a){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),o=[],s=[];for(let l of t){let c=l.path.slice(0,-1).reduce((x,b)=>x[b],r),u=l.path.at(-1),f=[...new Set(Array.from(l.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),x=>x[1]||x[2]))],g=["secondary","value_secondary"].includes(u)&&f.length===1;if(c[u]=g?{text:"",entity:f[0]}:"",!n?.subscribeMessage)continue;let p=x=>{(g?c[u].text:c[u])!==x&&(c[u]=g?{text:x,entity:f[0]}:x,i())};if(/\b(?:rounded|with_unit)\s*=\s*(?:true|True)\b/.test(l.template)){let x=he({entity:l.entity,template:l.template}),b,h,y=w=>{let k=JSON.stringify(x.map(E=>w?.[E]?.display_precision));b!==k&&(b=k,h?.(),h=Lr(n,l,p,k))};y(a),s.push(y),o.push(()=>h())}else o.push(Lr(n,l,p))}return{config:r,refreshPrecision:s.length?l=>s.forEach(c=>c(l)):void 0,dispose(){for(let l of o)l()}}}var Tr=`
:host {display:block;min-width:0}
*,*::before,*::after {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --surface:${$.background};
  display:block;color:var(--primary-text-color);background:none;border:0;box-shadow:none;
  font-family:${$.fontFamily};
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
  --radius:${$.radius};--rim:color-mix(in srgb,var(--surface) 90%,#fff);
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
.tile-buttons .item { height:48px;min-width:48px;border-radius:${$.radius} }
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

`;var fn=new WeakMap,bi=new WeakMap,jr={action:"none"},Ir={action:"more-info"};function bl(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function xl(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function yl(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[o,s]of e.entries()){let l=xl(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return o;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=o)}return r}function yi(e){return((Ke(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?Ir:jr)}))}function vl(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function xi(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=t.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,a+o+12-l)}let r=bi.get(t);if(!r&&i){let o=m("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:o,bars:new Map},bi.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),bi.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function Fr(e){if(!e.visible)return;let t=yl(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function wl(e){let t=()=>Fr(e),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,t);let{panel:i,page:a}=vl(e.root.host);e.page=a;let r=()=>{if(i){let o=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",o.left+"px"),e.card.style.setProperty("--panel-width",o.width+"px")}xi(e)};e.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,t);a&&window.removeEventListener("resize",r),e.floating=!1,xi(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function _l(e,t,n){let i=m("style");i.textContent=Tr;let a=t==="navigation",r=m("ha-card",a?"structure-nav":"structure-header"),o=m(a?"nav":"div",a?"":n,r),s={root:e,card:r,frame:o,rows:[],layout:t,variant:n};if(!a){let l=m(n==="section"?"h2":"h1","heading",o);s.heading=m("button","",l),s.headingArt=m("span","glyph",s.heading),s.headingText=m("span","label",s.heading),s.headingAlert=m("span","status",s.heading)}return s.group=m("div","group",o),a&&(s.empty=m("span","empty",o)),e.replaceChildren(i,r),fn.set(e,s),a&&wl(s),s}function kl(e){let t=m("button","item",e.group),n=m("span","glyph",t),i=m("span","caption",t),a=m("span","status",t);return{control:t,art:n,caption:i,badge:a}}function zl(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=Je(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function Or(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,o=i.show_icon!==!1&&!!(r||n);e.hidden=!o,o&&Pe(e,t,n,{icon:r})}function qr(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&be(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function Sl(e,t,n,i,a){let{hass:r,root:o,config:s}=e,l=n.entity,c=r.states?.[l],u=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";zl(e,t,u),t.item=n,t.control.dataset.pinIndex=String(a+1);let f=t.selector?.el||t.control;f.dataset.classes=n.css_class||"",n.feedback_color?f.style.setProperty("--feedback-color",te(n.feedback_color)):f.style.removeProperty("--feedback-color");for(let h of["start","end"]){let y=n["badge_"+h];y!==void 0&&String(y).trim()?f.setAttribute("data-badge-"+h,String(y).trim()):f.removeAttribute("data-badge-"+h),f.style.setProperty("--badge-"+h,te(n["badge_"+h+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let h=Date.parse(r.states?.[n.feedback_entity]?.state),y=h+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let w=Number.isFinite(h)&&h<=Date.now()&&y>0;f.toggleAttribute("data-feedback",w),w&&(t.feedbackTimer=setTimeout(()=>f.removeAttribute("data-feedback"),y))}else f.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let g=n.name??c?.attributes?.friendly_name??"",p=n.show_state||n.attribute||u?Ue(r,l,n):"",x=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?g:"",p].filter(Boolean).join(" · ");N(t.caption,x),t.caption.hidden=!x;let b=[g||(i?n.tap_action?.navigation_path:l)||"",p].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",b),t.control.title=b,Or(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),u&&t.selector.update(r,l,b),!i){Fe(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let h=n.color_thresholds?t.art.style.color:te(n.background||n.color,"");f.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:h?`color-mix(in srgb, ${h} 16%, var(--surface))`:"",f.style.opacity=n.opacity==null?"":String(bl(n.opacity,1,0,1))}u||(ae(t.control,r,o.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),qr(t.badge,r,kt(s.alert_manager,n.alert_manager),l)}function Al(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=yi(n),e.itemsConfig=n);let r=e.items,o=[];for(r.forEach((s,l)=>{let c=e.rows[l]??(e.rows[l]=kl(e)),u=Oe(t,s.visibility,s.entity||n.entity);u&&Sl(e,c,s,a,l),(c.selector?.el||c.control).hidden=!u,u&&o.push({...s,index:l})});e.rows.length>r.length;){let s=e.rows.pop();clearTimeout(s.feedbackTimer),(s.selector?.el||s.control).remove()}if(e.group.hidden=!o.length,e.visible=o,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let s=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",s),i.hidden=!o.length&&!s,e.empty.hidden=!!o.length,!o.length&&s&&N(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let l=!s&&!i.hidden;e.floating!==l&&(e.floating=l,xi(e)),Fr(e)}else{let s=n.entity,l=n.name??t.states?.[s]?.attributes?.friendly_name??s??"";N(e.headingText,String(l)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(l)),Or(e.headingArt,t,s,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.dim_unavailable_icon||n.icon_opacity_unavailable!=null)&&Fe(e.headingArt,{...n,show_background:!1},t,s);let c=n.tap_action??(s?Ir:jr);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,ae(e.heading,t,e.root.host,s,{...n,tap_action:c}),qr(e.headingAlert,t,n.alert_manager,s)}}function $r(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=fn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(gn(e),r=_l(e,i,a)),r.config=t,r.hass=n,Al(r)}var Wr=(e,t,n)=>$r(e,t,n,"header"),Br=(e,t,n)=>$r(e,t,n,"navigation");function gn(e){let t=fn.get(e);if(t){fn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect()}}var hn=new Map,vi=36e5,Cl=24*vi;function Nt(e,t,n=0){let i=hn.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},hn.size>=32&&hn.clear(),hn.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),u=f=>Number(c.find(g=>g.type===f).value);return Date.UTC(u("year"),u("month")-1,u("day"))},r=a(e)+n*Cl;if(i.dates.has(r))return i.dates.get(r);let o=(r-36*vi)/1e3,s=(r+36*vi)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);a(l*1e3)<r?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,s*1e3),s*1e3}var Dr=new WeakMap;function Rr(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=Nt(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=Dr.get(o);s||Dr.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let u={at:i,pending:!0},f={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return u.promise=Promise.resolve().then(()=>e.callWS(f)).then(g=>{let p=new Map;for(let x of a){let b=null;for(let h of Array.isArray(g?.[x])?g[x]:[]){let y=new Date(h.start).getTime();y>=r&&y<i&&Number.isFinite(h.change)&&(b=(b??0)+h.change)}p.set(x,b)}return p}).catch(()=>null).finally(()=>{u.pending=!1}),s.set(l,u),u.promise}function wi(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function xt(e){if(!e)return null;let t=wi(e.statistic_ids),n=wi(e.subtract_statistic_ids??[]),i=wi(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:o,factor:e.negate===!0?-r:r}}function _i(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var Vr=`
:host {display:block;min-width:0;container-type:inline-size}
* {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --radius:${$.radius};
  --surface:${$.background};
  --ink:var(--primary-text-color,#202124);
  --muted:var(--secondary-text-color,#72777c);
  --control-surface:var(--signature-control-background,color-mix(in srgb,var(--ink) 6%,var(--surface)));
  --art:var(--signature-illustration-size,80px);
  display:grid;position:relative;min-width:0;isolation:isolate;color:var(--ink);
  background:var(--surface);border:${$.border};
  border-radius:var(--radius);box-shadow:${$.shadow};
  font-family:${$.fontFamily};
}
button,select,input {font:inherit;color:inherit}
button {border:0;background:transparent;padding:0;cursor:pointer;touch-action:manipulation}
button:focus-visible,select:focus-visible,input:focus-visible {outline:2px solid var(--primary-color,#2196f3);outline-offset:-2px}
.surface {position:absolute;inset:0;border-radius:max(0px,calc(var(--radius) - 1px));width:100%;height:100%;z-index:0}
@media (hover:hover){ha-card:not(.no-hover) .surface:hover {background:color-mix(in srgb,var(--ink) calc(100% * ${$.hoverOpacity}),transparent)}}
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

`;var Pt=new WeakMap,Kr=/\*\*(.+?)\*\*/g,rt={action:"more-info"},He={action:"none"},ki=e=>e===!0||e==="true",El=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),bn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function vt(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,ae(e,t.hass,t.root.host,n,{...i,tap_action:r||He})}function Ur(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:Jr(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function wt(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var Ml=Object.keys(Qe);function Jr(e){return Ml.find(t=>wt(e,Qe[t]))}function Ll(e,t){let n=Ur(e),i=n.filter(f=>Oe(t,f.visibility,f.entity)),a=!!(e.illustration||e.image);function r(f){let g=Qe[f],p=i.find(b=>wt(b,g)),x=p?.entity;return x&&p?.show_state!==!1?{...p,entity:x,label:"",cls:g}:null}let o=r("temperature_entity"),s=a?null:r("humidity_entity"),l=n.some(f=>wt(f,"room-temperature")),u=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:u?[u]:[o,s].filter(Boolean),buttons:i.filter(f=>!Jr(f))}}function Nl(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||ki(a.enabled))&&Oe(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function Pl(e,t){let n=e.states[t.entity],i=n?.attributes||{},a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||Ce(e,t.entity)),o=[a&&(i.media_artist||i.media_series_title),i.source,De(e,t.secondary,t.entity).text],s=new Set([String(r).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let u=c.toLowerCase();return!c||s.has(u)?!1:(s.add(u),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function Tl(e){let t=m("style");t.textContent=Vr;let n=m("ha-card"),i=m("button","surface",n),a=m("div","body",n),r=m("div","header",a),o=m("div","glyph",r),s=m("div","heading-text",r),l=m("div","name",s),c=m("span","subtitle",s),u=m("span","title-detail",r),f=m("div","metrics",a),g=m("button","detail",a),p=m("div","art",a),x=m("div","art-inner",p),b=m("button","art-trigger",p),h=m("div","badges",r),y=m("div","alert",a),w=m("div","footer",n),k=m("div","commands",w),E=m("div","native",w),z=m("div","progress",n),A=m("span","elapsed",z),C=m("progress","",z),d=m("span","total",z),P={root:e,card:n,surface:i,body:a,header:r,glyph:o,headingText:s,name:l,subtitle:c,titleDetail:u,metrics:f,detail:g,artwork:p,artInner:x,artButton:b,badges:h,alert:y,footer:w,commands:k,native:E,progress:z,elapsed:A,bar:C,total:d,rows:new Map,subs:new Map};return e.replaceChildren(t,n),Pt.set(e,P),P}function Gr(e,t,n,i){let a=Pt.get(e);(!a||a.card.parentNode!==e)&&(xn(e),a=Tl(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",te(t.color));let o=te(t.border_color,"");r.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";ki(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",s||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=he(t),c=be(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),ze(r,n,t,l),vt(a.surface,a,t.entity,t,bn(t.entity)?rt:He),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function Xr(e,t,n,i){let{config:a,hass:r}=e;N(e.name,t),N(e.subtitle,i),e.subtitle.hidden=!i,e.headingText.classList.toggle("has-subtitle",!!i),e.headingText.classList.toggle("inline-subtitle",!!i&&a.subtitle_position==="inline"),N(e.titleDetail,a.title_detail??""),e.titleDetail.hidden=!a.title_detail,e.glyph.hidden=!n,n&&(Pe(e.glyph,r,a.entity,{icon:a.icon}),Fe(e.glyph,a,r,a.entity)),e.header.hidden=!t&&!i&&!n&&e.badges.hidden}function Yr(e,t,n){let{hass:i,config:a}=e;if(n){let s=Pe(e.artInner,i,a.entity,t);n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=K(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function jl(e){let t=m("div","metric"),n=m("div","label",t),i=m("button","value",t),a=m("span","metric-icon",i),r=e.cls==="room-temperature"?m("span","temperature-reading",i):i,o=m("span","number",r),s=m("span","unit",r),l=m("button","detail",t),c=m("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:o,unit:s,detail:l,inline:c}}function Il(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function Hr(e,t,n){if(n===null)return{value:"—",unit:""};let[i,a]=t.statistic_ids??[],r=!a&&!t.subtract_statistic_ids?.length&&(t.operation??"sum")==="sum"&&(t.factor??1)===1;return{value:Le(e,n,r?i:void 0,2),unit:t.unit||""}}function yt(e,t,n,i){let{hass:a}=t,r;n.statistics?r=Hr(a,n.statistics,_i(xt(n.statistics),i)):r=n.state!=null?Il(n.state,n.unit):ve(a,n.entity,n.attribute);let o=n.unit??r.unit,s=o;if(n.cls==="room-temperature"){let u=r.text??n.state;o&&(s=typeof u=="string"&&u.startsWith(r.value)&&u.endsWith(o)?u.slice(r.value.length):" "+o),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}N(e.number,r.value),N(e.unit,s),e.unit.hidden=!s;let l=n.tap_action??(bn(n.entity)?rt:He);vt(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(bn(n.entity)?rt:He)},l),e.value.setAttribute("aria-label",[n.label,r.value,o].filter(Boolean).join(" "));let c=De(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let u=Hr(a,n.secondary_statistics,_i(xt(n.secondary_statistics),e.secondaryValid?i:null));c.text=[u.value,u.unit].filter(Boolean).join(" ")}tt(e.detail,c.text,t.config.secondary_bold,Kr),e.detail.hidden=!c.text,vt(e.detail,t,c.entity||n.entity,{},c.entity?rt:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function zi(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),N(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(Z(n.icon))),Fe(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,yt(e,t,n,null);return}let a=xt(n.statistics),r=xt(n.secondary_statistics);if(!a){e.request=null,yt(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:a.ids,c=Date.now(),u;try{u=Nt(c,o)}catch{e.request=null,yt(e,t,n,null);return}let f=JSON.stringify([i.user?.id,o,u,l]),g=i.connection||i;if((e.statisticsKey!==f||e.connection!==g)&&(e.statisticsKey=f,e.connection=g,e.changes=null,e.request=null),!t.statisticsVisible||document.hidden){yt(e,t,n,e.changes);return}let p=Rr(i,l,o,c);e.request!==p&&(e.request=p,p.then(x=>{if(!(e.request!==p||!e.el.isConnected||Pt.get(t.root)!==t)){if(Nt(Date.now(),o)!==u){zi(e,t,e.item);return}e.changes=x,yt(e,t,e.item,x)}})),yt(e,t,n,e.changes)}function Fl(e){let t=[...e.rows.values()].some(i=>xt(i.item?.statistics));if(t===!!e.refreshStatistics)return;if(!t){Zr(e);return}e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!(!e.statisticsVisible||document.hidden)){for(let i of e.rows.values())i.item.statistics&&zi(i,e,i.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics);let n=new IntersectionObserver(i=>{if(e.statisticsObserver!==n)return;let{intersectionRect:a}=i.at(-1),r=a.width>0&&a.height>0;e.statisticsVisible!==r&&(e.statisticsVisible=r,e.refreshStatistics())},{threshold:Number.EPSILON});e.statisticsObserver=n,n.observe(e.card)}function Zr(e){clearTimeout(e.statisticsTimer),e.statisticsObserver?.disconnect(),e.statisticsObserver=null,e.statisticsVisible=!1,e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function Qr(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function eo(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let o=e.rows.get(r);o||e.rows.set(r,o=jl(i)),Qr(e.metrics,o.el,a),zi(o,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));Fl(e),e.metrics.hidden=t.length===0}function Ol(e,t){let n=t.type==="select";if(n)return{...Je(e.root.host),selector:n};let i=m("button","sub"),a=m("span","glyph",i),r=m("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function ql(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],o=n.name??r?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",o||"Commande"),a.title=o,e.selector){e.update(i,n.entity,o,s,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!El(r.state):ki(n.active),c=n.type==="badge"||wt(n,"room-status"),u=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",u),u==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let f=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&f.push(o),!c&&(n.show_state||n.attribute)&&f.push(Ue(i,n.entity,n)),N(e.caption,f.join(" ")),e.caption.hidden=!f.length,e.glyph.hidden=n.show_icon===!1,Pe(e.glyph,i,n.entity,{icon:n.icon});let g=l&&r?.attributes?.rgb_color,p=Array.isArray(g)&&g.length===3&&g.every(Number.isFinite)?"rgb("+g.join(",")+")":void 0,x=n.color||p||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",te(x)),Fe(e.glyph,{...n,color:x,show_background:!c&&n.show_background!==!1},i,n.entity);let b=t.card.classList.contains("room")&&n.entity?.startsWith("light.")&&r?.state==="on";Ot(e.glyph,b&&!!p,i.themes?.darkMode,n.icon_outline_color);let h=u==="switch"?{action:"toggle"}:bn(n.entity)?rt:He;vt(a,t,n.entity,n,h),s&&(a.disabled=!0),a.dataset.disabled=String(s),s&&ae(a,i,t.root.host,n.entity,{tap_action:He,hold_action:He,double_tap_action:He})}function to(e,t,n){let i=new Set,a=new Map;for(let r of t){let o=n(r,a);if(!o)continue;let s=r.index;i.add(s);let l=e.subs.get(s),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=Ol(e,r),e.subs.set(s,l));let u=a.get(o)||0;Qr(o,l.el,u),ql(l,e,r),a.set(o,u+1)}for(let[r,o]of e.subs)i.has(r)||(o.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function no(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=Vt(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function Si(e,t){let n=e.config,a=t&&n.media_layout==="aligned"&&n.media_progress===!0&&e.mediaActive?Wt(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,o=t?null:K(n.progress?.value);e.progress.hidden=!r&&o===null,e.elapsed.hidden=e.total.hidden=!r,r?(N(e.elapsed,Ve(r.position)),N(e.total,Ve(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",Ve(r.position)+" / "+Ve(r.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=te(n.progress?.color,"var(--accent)"),r?.ticking?e.stopPlayback??=Bt(e.progress,()=>Si(e,!0)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null)}function io(e,t,n){let i=Gr(e,t,n,"room"),a=Ll(t,n),r=Math.max(1,Math.min(6,Math.round(K(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),Yr(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,eo(i,a.metrics);let o=De(n,t.secondary,t.entity);tt(i.detail,o.text,t.secondary_bold,Kr),i.detail.hidden=!o.text,vt(i.detail,i,o.entity,{},o.entity?rt:He);let s=t.room_measures_position==="header"&&!a.illustrated&&!o.text&&!a.metrics.some(f=>f.cls==="state");i.metrics.classList.toggle("in-header",s),i.header.classList.toggle("with-metrics",s);let l=to(i,a.buttons,f=>f.type==="badge"||wt(f,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let u=Math.max(0,c-(s?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+u+"px)":(o.text?180:156)+u+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,Xr(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),no(i,!1),Si(i,!1)}function ao(e,t,n){let i=Gr(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&t.variant==="strip"?"strip":"classic";i.card.classList.add(r),i.card.classList.toggle("room-banner",!a&&t.variant==="room_header"),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(a){let p=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(p);let x=Pl(n,t);i.mediaActive=x.active;let b=n.states[t.entity]?.attributes.entity_picture,h=p==="classic"||x.active;h?p==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):o={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let y=h&&o.illustration?.media_artwork===!0&&typeof b=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(b)&&!/[\x00-\x1f\x7f]/.test(b)?b:"";i.card.classList.toggle("art-tint",!!y),i.card.style.setProperty("--media-image",y?"url("+JSON.stringify(y)+")":"none"),s=[{entity:t.entity,state:x.title,secondary:x.detail,tap_action:t.value_tap_action,slot:1}]}else s=Nl(t,n);let l=!!(o.illustration||o.image);Yr(i,o,r!=="strip"&&l),i.artButton.hidden=!0,eo(i,s);let c=Ur(t).filter(p=>Oe(n,p.visibility,p.entity)),u=a&&c.find(p=>wt(p,"signature-media-open"));u&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=u.index,i.artButton.setAttribute("aria-label",u.name||"Détails"),vt(i.artButton,i,u.entity,u,rt)):delete i.artButton.dataset.pinIndex,to(i,c,(p,x)=>p===u&&!i.artwork.hidden?null:p.type==="badge"?i.badges:(x.get(i.commands)||0)<3?i.commands:null);let f=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",g=!a&&r==="classic"&&t.variant!=="room_header"?t.subtitle:void 0;Xr(i,t.title||(r==="classic"?f:""),!1,g),no(i,a),Si(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function xn(e){let t=Pt.get(e);if(t){Pt.delete(e),Zr(t);for(let n of t.rows.values())n.request=null;t.stopPlayback?.(),t.nativeControls?.dispose()}}function G(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function fe(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function D(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&G(i,"class",t),i}function yn(e,t){let n=D("style");n.textContent=t;let i=D("ha-card");return e.replaceChildren(n,i),i}function vn(e,t,n){let i=new Set(he(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let a=[...i],r=be(t,n,a);r?(e.badge||(e.badge=D("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),ze(e.host,t,n,a)}var wn=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en";var ro=`
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --sw-surface: ${$.background};
  --sw-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --sw-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--sw-surface)));
  --sw-sun: var(--weather-icon-sun-color,#e7ad14);
  --sw-cloud: var(--weather-icon-cloud-back-color,#8c959d);
  --sw-rain: var(--weather-icon-rain-color,#269bbd);
  --sw-cool: var(--signature-weather-cool-color,#8bc3d2);
  --sw-warm: var(--signature-weather-warm-color,#e9ac70);
  font-family: ${$.fontFamily};
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: ${$.radius};
  border: ${$.border};
  box-shadow: ${$.shadow};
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
`;var _n=new WeakMap,Ai=e=>e&&!["unknown","unavailable"].includes(e.state);function $l(e,t,n,i,a,r=a(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=o:a(c.date)>=r)).sort((c,u)=>c.date-u.date).slice(0,n),l=s.flatMap(c=>[K(c.temperature),K(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function Wl(e){let t=yn(e,ro),n=D("div","sw-canvas"),i=D("div","sw-clock"),a=D("time"),r=D("span");i.append(a,r),i.hidden=!0;let o=D("div","sw-current"),s=D("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=D("div"),c=D("div","sw-name"),u=D("div","sw-condition");l.append(c,u);let f=D("button","sw-current-temperature");f.type="button";let g=D("span"),p=D("span","sw-current-unit");f.append(g,p),o.append(s,l,f);let x=D("div","sw-current-metrics"),b=D("div","sw-toolbar"),h=D("div","sw-tabs");G(h,"role","group"),b.appendChild(h);let y=D("div","sw-forecast"),w=D("div","sw-status");G(w,"role","status");let k=D("div","sw-message"),E=D("ha-icon"),z=D("span");G(k,"role","status"),G(E,"aria-hidden","true"),k.append(E,z),k.hidden=!0;let A=D("div","sw-detail");G(A,"aria-live","polite");let C=D("span","sw-detail-title");A.appendChild(C),n.append(i,o,x,b,y,w,k,A),t.appendChild(n);let d={host:t,canvas:n,current:o,currentIcon:s,name:c,condition:u,temperature:f,temperatureValue:g,temperatureUnit:p,metrics:x,toolbar:b,tabs:h,forecast:y,status:w,detail:A,detailTitle:C,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};d.moreInfo=(T,S)=>{T.stopPropagation(),S&&xe(d.hass,e.host,S,{action:"more-info"},T.currentTarget)},f.addEventListener("click",T=>d.moreInfo(T,d.temperatureEntity)),d.stopSubscription=()=>{let T=d.subscription;T&&(T.active=!1,T.unsubscribe&&Promise.resolve(T.unsubscribe()).catch(()=>{}),d.subscription=null)},d.dispose=()=>{d.disposed=!0,d.stopSubscription(),d.connection?.removeEventListener?.("ready",d.retryForecast),clearTimeout(d.clockTimer),document.removeEventListener("visibilitychange",d.visibility),t.remove()},d.scheduleClock=()=>{if(clearTimeout(d.clockTimer),d.disposed||document.hidden)return;let T=d.layout==="strip"?6e4:36e5;d.clockTimer=setTimeout(()=>{d.render(!0),d.scheduleClock()},T-Date.now()%T+20)},d.visibility=()=>{document.hidden||d.render(!0),d.scheduleClock()},document.addEventListener("visibilitychange",d.visibility),d.retryForecast=()=>{d.phase!=="error"||d.disposed||(d.subscriptionKey=null,d.subscribe(),d.render())},d.subscribe=()=>{d.phase==="error"&&d.weather!==d.failedWeather&&(d.subscriptionKey=null);let T=[d.connection,d.entity,d.period,!!Ai(d.weather),d.types.includes(d.period)];if(d.subscriptionKey&&T.every((L,M)=>L===d.subscriptionKey[M]))return;if(d.stopSubscription(),d.subscriptionKey=T,d.phase=Ai(d.weather)?d.types.includes(d.period)?"loading":"unsupported":"unavailable",d.phase==="unavailable"?d.forecasts={}:d.phase==="unsupported"&&delete d.forecasts[d.period],d.phase!=="loading"||!d.connection?.subscribeMessage){d.phase==="loading"&&(d.phase="unavailable");return}let S=d.subscription={active:!0};d.connection.subscribeMessage(L=>{!S.active||d.disposed||(d.forecasts[d.period]=Array.isArray(L.forecast)?L.forecast:[],d.recordInputs=null,d.phase="ready",d.render(!0))},{type:"weather/subscribe_forecast",forecast_type:d.period,entity_id:d.entity}).then(L=>{S.active?S.unsubscribe=L:Promise.resolve(L()).catch(()=>{})}).catch(()=>{!S.active||d.disposed||(d.forecasts[d.period]=[],d.failedWeather=d.weather,d.phase="error",d.render(!0))})},d.readCurrent=T=>{let S=d.weather,L=Ai(S)?T==="condition"?S.state:S.attributes?.[T]:null,M={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[T],q=S?.attributes?.[M]??(T==="humidity"?"%":"");return{value:T==="condition"?L:K(L),unit:q,entity:d.entity}},d.date=(T,S)=>{let L="date|"+S;return d.formatters.has(L)||d.formatters.set(L,new Intl.DateTimeFormat(S==="key"?"en-CA":d.language,{timeZone:d.timeZone,...S==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:S==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(d.hass.locale?.time_format)?{hourCycle:d.hass.locale.time_format==="12"?"h12":"h23"}:{}}:S==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:S==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),d.formatters.get(L).format(T)},d.conditionName=T=>T?d.hass.localize?.("component.weather.entity_component._.state."+T)||d.labels.conditions[T]||T:d.labels.unavailable;let P={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};d.icon=(T,S)=>{G(T,"icon","mdi:"+(P[S]||"weather-cloudy")),T.style.color=["sunny","partlycloudy","clear-night"].includes(S)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(S)?"var(--sw-rain)":"var(--sw-cloud)"};let v={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return d.render=(T=!1)=>{if(d.disposed)return;let S=new Date,L=d.layout==="strip"&&d.options.message_entity?d.hass.states[d.options.message_entity]?.state?.trim():"",M=L&&L!=="unknown"&&L!=="unavailable"?L:"",q=[Mn(d.hass,d.entity),M,d.optionsKey,d.weather,d.language,d.numberFormat,d.timeZone,d.hass.locale?.time_format,d.hass.config?.unit_system?.temperature,d.forecasts[d.period],d.period,d.phase,d.selected,Math.floor(S.getTime()/36e5)];if(!T&&d.inputs&&q.length===d.inputs.length&&q.every((O,R)=>O===d.inputs[R]))return;if(d.inputs=q,n.classList.toggle("message-slot",d.layout==="strip"&&!!d.options.message_entity),k.hidden=!M,fe(z,M),M){k.title=M;let R=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(M)?"mdi:cake-variant-outline":"mdi:message-text-outline";E.icon!==R&&(E.icon=R)}i.hidden=d.layout!=="strip",i.hidden||(fe(a,d.date(S,"hour")),a.dateTime=S.toISOString(),fe(r,d.date(S,"shortdate")));let I=d.layout!=="strip"&&(d.options.show_current??d.layout==="summary");if(d.current.hidden=!I,n.style.height=d.layout==="strip"&&Number.isFinite(d.options.strip_height)?d.options.strip_height+"px":"",G(n,"data-layout",d.layout),G(n,"aria-label",d.options.name||d.configName||d.labels.weather),I){let O=d.readCurrent("temperature"),R=d.readCurrent("condition");fe(d.name,d.options.name||d.configName||d.weather?.attributes?.friendly_name||d.labels.weather),fe(d.condition,d.conditionName(R.value)),d.icon(d.currentIcon,R.value),fe(d.temperatureValue,O.value===null?"—":Le(d.hass,O.value,O.entity)),fe(d.temperatureUnit,O.value===null?"":O.unit),d.temperatureEntity=O.entity,G(d.temperature,"aria-label",d.labels.temperature+" · "+d.temperatureValue.textContent+" "+d.temperatureUnit.textContent)}let F=new Set(["humidity","wind_speed"]),U=[...F].join("|");Object.entries(d.metricNodes).forEach(([O,R])=>{R.el.hidden=!I||!F.has(O)});for(let O of F){let R=d.metricNodes[O];if(!R){let oe=D("button","sw-metric");oe.type="button";let de=D("ha-icon");G(de,"icon","mdi:"+v[O]),G(de,"aria-hidden","true");let ue=D("span");oe.append(de,ue),d.metrics.appendChild(oe),R=d.metricNodes[O]={el:oe,value:ue},oe.addEventListener("click",ge=>d.moreInfo(ge,R.entity))}let V=d.readCurrent(O);R.el.hidden=!I||V.value===null,R.entity=V.entity,fe(R.value,typeof V.value=="string"?V.value:(V.value===null?"—":Le(d.hass,V.value,V.entity))+(V.value===null||!V.unit?"":" "+V.unit)),G(R.el,"aria-label",d.labels[O]+" · "+R.value.textContent),G(R.el,"title",d.labels[O]),d.metricOrder!==U&&d.metrics.appendChild(R.el)}d.metricOrder=U,d.metrics.hidden=!I||!Object.values(d.metricNodes).some(O=>!O.el.hidden);for(let[O,R]of Object.entries(d.tabNodes))R.hidden=d.layout!=="summary"||!d.types.includes(O);for(let O of d.types){if(!d.tabNodes[O]){let V=D("button","sw-tab");V.type="button",d.tabs.appendChild(V),d.tabNodes[O]=V,V.addEventListener("click",oe=>{oe.stopPropagation(),d.period!==O&&(d.period=O,d.selected=0,d.selectedDate=null,d.subscribe(),d.render(!0))})}let R=d.tabNodes[O];fe(R,d.labels[O]),G(R,"aria-pressed",d.period===O),R.hidden=d.layout!=="summary"}d.tabs.hidden=d.layout!=="summary"||d.types.length<2,d.toolbar.hidden=d.tabs.hidden,G(d.tabs,"aria-label",d.labels.forecast);let B=d.weather?.attributes?.temperature_unit||d.hass.config?.unit_system?.temperature||"",W=d.date(S,"key"),ee=M?Math.min(d.count,2):d.count,re=[d.forecasts[d.period],d.period,d.timeZone,ee,Math.floor(S.getTime()/36e5),["loading","ready"].includes(d.phase)];if(!d.recordInputs||re.some((O,R)=>O!==d.recordInputs[R])){let O=re[5]?d.forecasts[d.period]||[]:[];d.recordCache=$l(O,d.period,ee,S,R=>d.date(R,"key"),W),d.recordInputs=re}let{records:Y,minimum:pe,maximum:ie}=d.recordCache;if(d.selectedDate){let O=Y.findIndex(R=>R.datetime===d.selectedDate);d.selected=O<0?0:O}d.selected=Math.min(d.selected,Math.max(0,Y.length-1)),d.selectedDate=Y[d.selected]?.datetime||null,d.records=Y;let Q=ie-pe;if(Y.forEach((O,R)=>{let V=d.entries[R];if(!V){let me=D("button","sw-entry");me.type="button";let se=D("span","sw-entry-label"),_=D("ha-icon","sw-entry-icon");G(_,"aria-hidden","true");let j=D("span","sw-high"),J=D("span","sw-low"),H=D("span","sw-range"),ne=D("span","sw-range-fill"),le=D("span","sw-range-point");G(H,"aria-hidden","true"),H.append(ne,le),me.append(se,_,j,J,H),d.forecast.appendChild(me),V=d.entries[R]={el:me,label:se,icon:_,high:j,low:J,range:H,fill:ne,point:le},me.addEventListener("click",we=>{we.stopPropagation(),d.selected=R,d.selectedDate=d.records[R]?.datetime,d.render(!0),d.layout==="strip"&&d.moreInfo(we,d.entity)})}let oe=K(O.temperature),de=K(O.templow),ue=d.date(O.date,"key")===W?d.labels.today:d.date(O.date,"day"),ge=d.period==="hourly"?d.date(O.date,"hour"):ue+(d.period==="twice_daily"?`
`+(O.is_daytime===!1?d.labels.night:d.labels.day):"");fe(V.label,ge),d.icon(V.icon,O.condition),fe(V.high,oe===null?"—":Le(d.hass,oe,d.entity)+"°"),fe(V.low,d.period==="hourly"?"":de===null?"—":Le(d.hass,de,d.entity)+"°"),V.low.hidden=d.period==="hourly"&&d.layout!=="ranges",V.el.hidden=!1;let X=oe!==null&&de!==null&&oe!==de;V.fill.hidden=!X,V.point.hidden=X||oe===null,V.fill.style.left=(Math.min(oe??0,de??0)-pe)/Q*100+"%",V.fill.style.width=Math.abs((oe??0)-(de??0))/Q*100+"%",V.point.style.left=((oe??0)-pe)/Q*100+"%",G(V.el,"aria-pressed",R===d.selected),G(V.el,"aria-label",d.date(O.date,"full")+(d.period==="hourly"?" "+d.date(O.date,"hour"):d.period==="twice_daily"?" "+(O.is_daytime===!1?d.labels.night:d.labels.day):"")+" · "+d.conditionName(O.condition)+" · "+d.labels.maximum+" "+V.high.textContent+(d.period==="hourly"?"":" · "+d.labels.minimum+" "+V.low.textContent)+" "+B)}),d.entries.slice(Y.length).forEach(O=>{O.el.hidden=!0}),d.forecast.hidden=!Y.length,d.status.hidden=!!Y.length,fe(d.status,d.labels[d.phase]||d.labels.empty),d.detail.hidden=d.layout==="strip"||d.options.show_details===!1||!Y.length,Y.length){let O=Y[d.selected];fe(d.detailTitle,(d.period==="hourly"?d.date(O.date,"hour"):d.date(O.date,"full"))+(d.period==="twice_daily"?" · "+(O.is_daytime===!1?d.labels.night:d.labels.day):"")+" · "+d.conditionName(O.condition));let R={precipitation_probability:{icon:"water-outline",unit:"%",name:d.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:d.weather?.attributes?.precipitation_unit||"",name:d.labels.precipitation},wind_speed:{icon:"weather-windy",unit:d.weather?.attributes?.wind_speed_unit||"",name:d.labels.wind_speed}};for(let[V,oe]of Object.entries(R)){let de=d.detailNodes[V];if(!de){let ge=D("span","sw-detail-metric"),X=D("ha-icon"),me=D("span");G(X,"icon","mdi:"+oe.icon),G(X,"aria-hidden","true"),ge.append(X,me),A.appendChild(ge),de=d.detailNodes[V]={el:ge,value:me}}let ue=K(O[V]);de.el.hidden=ue===null,fe(de.value,(ue===null?"—":Le(d.hass,O[V]))+(ue===null||!oe.unit?"":" "+oe.unit)),G(de.el,"aria-label",oe.name+" · "+de.value.textContent),G(de.el,"title",oe.name)}}},d}function oo(e){_n.get(e)?.dispose(),_n.delete(e)}function so(e,t,n){let i=_n.get(e),a=!i;i||(i=Wl(e),_n.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,K(i.options.count)??(i.layout==="strip"?3:6))));let o=wn(n),s=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[o,s,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=o,i.numberFormat=s,i.timeZone=l;let u=o.toLowerCase().startsWith("fr");(!i.labels||i.french!==u)&&(i.french=u,i.labels=u?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let f=i.options.entity||t.entity,g=n.connection;(i.entity!==f||i.connection!==g)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=f,i.connection=g,i.period=null,g?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[f];let p=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,x])=>p&x).map(([x])=>x),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),vn(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var lo=`
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --swr-surface: ${$.background};
  --swr-accent: var(--signature-wind-rose-color,#4db6ac);
  --swr-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --swr-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--swr-surface)));
  font-family: ${$.fontFamily};
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: ${$.radius};
  border: ${$.border};
  box-shadow: ${$.shadow};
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

`;var kn=new WeakMap;function Bl(e,t){let n=K(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function co(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=K(a.lu??a.lc),o=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function Dl(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:o=null,calmThreshold:s=0}){let l=co(e?.[i],A=>Bl(A,r)),c=a?co(e?.[a],K):[],u=Array(16).fill(0),f=Array.from({length:16},()=>Array(4).fill(0)),g=Array(16).fill(0),p=Array(16).fill(null),x=0,b=0,h=t,y=null,w=null,k=0,E=0;for(;h<n;){for(;x<l.length&&l[x].time<=h;)y=l[x++].value;for(;b<c.length&&c[b].time<=h;)w=c[b++].value;let A=Math.min(n,l[x]?.time??n,c[b]?.time??n),C=A-h;if(!a||w!==null&&w>=0){if(a&&w<=s)k+=C;else if(y!==null){let d=Math.round(y/22.5)%16;if(u[d]+=C,E+=C,a&&C>0&&(g[d]+=w*C,p[d]=Math.max(p[d]??w,w),o!==null)){let P=w*o;f[d][P<5?0:P<10?1:P<20?2:3]+=C}}}h=A}let z=E?u.indexOf(Math.max(...u)):null;return{bins:u,speedBins:f,speedTotals:g,speedMaxima:p,wind:E,calm:k,covered:E+k,dominant:z,start:t,end:n}}function Rl(e){let t=yn(e,lo),n=D("div","swr-card"),i=D("div","swr-toolbar"),a=D("div","swr-tabs");G(a,"role","group"),i.append(a);let r=D("div","swr-chart"),o=D("svg","swr-svg",!0);G(o,"viewBox","0 0 320 320"),G(o,"role","group");for(let S of[39,79,118]){let L=D("circle","swr-grid",!0);G(L,"cx",160),G(L,"cy",160),G(L,"r",S),o.append(L)}let s=D("path","swr-grid",!0);G(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(S,L)=>{let M=D("path","swr-band swr-band-"+L,!0);return G(M,"aria-hidden",!0),o.append(M),M})),c=Array.from({length:16},()=>{let S=D("path","swr-sector",!0);return G(S,"role","button"),o.append(S),S}),u=[[160,22],[298,160],[160,298],[22,160]].map(([S,L])=>{let M=D("text","swr-cardinal",!0);return G(M,"x",S),G(M,"y",L),o.append(M),M}),f=D("div","swr-tooltip");G(f,"role","status"),f.hidden=!0,r.append(o,f);let g=D("div","swr-legend");G(g,"role","img");let p=["< 5","5–10","10–20","≥ 20"].map((S,L)=>{let M=D("div","swr-legend-item"),q=D("span","swr-swatch swr-band-"+L),I=D("span");return G(q,"aria-hidden",!0),fe(I,S),M.append(q,I),g.append(M),I}),x=D("div","swr-legend-unit");fe(x,"km/h"),g.append(x);let b=D("div","swr-status");G(b,"role","status");let h=D("div","swr-footer"),y=D("div"),w=D("div","swr-frequency"),k=D("div","swr-calm"),E=D("div","swr-label"),z=D("div","swr-value");y.append(E,z);let A=D("div","swr-label"),C=D("div","swr-value");w.append(A,C);let d=D("div","swr-label"),P=D("div","swr-value");k.append(d,P),h.append(y,w,k),n.append(i,r,g,b,h),t.append(n);let v={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:o,sectors:c,bands:l,cardinals:u,tooltip:f,legend:g,legendLabels:p,status:b,footer:h,dominantLabel:E,dominantValue:z,frequencyLabel:A,frequencyValue:C,calm:k,calmLabel:d,calmValue:P,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};v.clearTimer=()=>{clearTimeout(v.timer),v.timer=null},v.active=()=>!v.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let T=v.active();return v.resize=new ResizeObserver(()=>{let S=v.active();T!==S&&(T=S,S?v.load():v.clearTimer())}),v.resize.observe(t),v.schedule=()=>{if(v.clearTimer(),v.active()&&v.directionEntity&&typeof v.hass.callWS=="function"){let S=v.cache.get(v.period),L=v.retryAt||(S?.loadedAt||Date.now())+v.refresh*1e3,M=v.inFlight?v.refresh*1e3:Math.max(1e3,L-Date.now());v.timer=setTimeout(()=>{v.active()&&v.load()},M)}},v.dispose=()=>{v.disposed=!0,v.generation++,v.clearTimer(),v.cache.clear(),v.resize.disconnect(),v.connection?.removeEventListener?.("ready",v.retryHistory),document.removeEventListener("visibilitychange",v.visibility),t.remove()},v.retryHistory=()=>{v.phase!=="error"||v.disposed||(v.retryAt=0,v.load())},v.visibility=()=>{document.hidden?v.clearTimer():v.active()&&v.load()},document.addEventListener("visibilitychange",v.visibility),n.addEventListener("click",S=>{S.stopPropagation()}),r.addEventListener("click",S=>{c.includes(S.target)||(v.selected=null,v.hovered=null,v.render())}),c.forEach((S,L)=>{let M=()=>{v.hovered=null,v.selected=v.selected===L?null:L,v.render()};S.addEventListener("pointerenter",q=>{q.pointerType!=="touch"&&(v.hovered=L,v.render())}),S.addEventListener("pointerleave",()=>{v.hovered=null,v.render()}),S.addEventListener("click",q=>{q.stopPropagation(),M()}),S.addEventListener("keydown",q=>{q.key==="Enter"||q.key===" "?(q.preventDefault(),q.stopPropagation(),M()):q.key==="Escape"&&(v.selected=null,v.hovered=null,v.render())})}),v.load=async()=>{if(v.clearTimer(),!v.active())return;if(!v.directionEntity||typeof v.hass.callWS!="function"){v.phase="configuration",v.render();return}let S=v.period,L=v.cache.get(S);if(L&&Date.now()-L.loadedAt<v.refresh*1e3){v.phase="ready",v.render(),v.schedule();return}if(v.retryAt>Date.now()){v.render(),v.schedule();return}if(v.inFlight){v.schedule();return}let M=++v.generation,q=Date.now(),I=q-S*36e5;v.inFlight=!0,v.phase=L?"ready":"loading",v.render();try{let F=await v.hass.callWS({type:"history/history_during_period",start_time:new Date(I).toISOString(),end_time:new Date(q).toISOString(),entity_ids:[...new Set([v.directionEntity,v.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(v.disposed||M!==v.generation)return;v.cache.set(S,{data:Dl(F,I,q,v),loadedAt:Date.now()}),v.retryAt=0,v.phase="ready"}catch{if(v.disposed||M!==v.generation)return;v.phase="error",v.retryAt=Date.now()+v.refresh*1e3}finally{!v.disposed&&M===v.generation&&(v.inFlight=!1,v.render(),v.schedule())}},v.format=S=>v.number.format(S),v.duration=(S,L=!1)=>{let M=Math.round(S/6e4);return M<60?v.format(M)+" min":v.format(Math.floor(M/60))+" h"+(M%60?" "+(L?v.format(M%60).padStart(2,v.format(0)):v.format(M%60)+" min"):"")},v.sectorPath=(S,L,M=6)=>{let q=(U,B)=>{let W=(B-90)*Math.PI/180;return[160+U*Math.cos(W),160+U*Math.sin(W)].map(ee=>ee.toFixed(2)).join(" ")},I=S*22.5-9.5,F=S*22.5+9.5;return"M "+q(M,I)+" L "+q(L,I)+" A "+L.toFixed(2)+" "+L.toFixed(2)+" 0 0 1 "+q(L,F)+" L "+q(M,F)+" A "+M.toFixed(2)+" "+M.toFixed(2)+" 0 0 0 "+q(M,I)+" Z"},v.render=()=>{if(v.disposed)return;let S=[v.phase,v.period,v.cache.get(v.period)?.loadedAt,v.selected,v.hovered,v.formatKey,v.inFlight,v.showPeriodButtons].join("|");if(v.renderKey===S)return;v.renderKey=S,i.hidden=!v.showPeriodButtons,fe(E,v.labels.dominant),fe(A,v.labels.frequency),fe(d,v.labels.calmShort),k.hidden=!v.speedEntity,G(h,"data-has-calm",!!v.speedEntity),G(a,"aria-label",v.labels.period),G(o,"aria-label",v.labels.rose),[1,24,168].forEach((U,B)=>{let W=v.tabNodes[B];W||(W=D("button","swr-tab"),W.type="button",a.append(W),v.tabNodes[B]=W,W.addEventListener("click",ee=>{ee.stopPropagation(),v.period!==U&&(v.period=U,v.selected=null,v.hovered=null,v.generation++,v.inFlight=!1,v.retryAt=0,v.load())})),fe(W,v.labels.tabs[B]),G(W,"aria-pressed",v.period===U)}),u.forEach((U,B)=>fe(U,v.labels.cardinals[B]));let L=v.cache.get(v.period),M=L?.data,q=v.phase==="ready"&&M?.wind>0;r.hidden=!q,b.hidden=q,f.hidden=!0;let I=q&&v.speedEntity&&v.speedFactor!==null;if(g.hidden=!I,G(o,"data-speed-bands",!!I),G(g,"aria-label",v.labels.speedBands),G(n,"aria-busy",!!v.inFlight),fe(b,v.phase==="ready"?M?.calm>0?v.labels.calm:v.labels.empty:v.labels[v.phase]||v.labels.loading),fe(z,q?v.labels.directions[M.dominant]:v.phase==="ready"&&M?.calm>0?v.labels.calmShort:"—"),fe(C,q?v.format(M.bins[M.dominant]/M.wind*100)+" %":"—"),fe(P,v.speedEntity&&v.phase==="ready"&&M?.covered>0?v.duration(M.calm,!0):"—"),G(h,"title",M&&v.phase==="ready"?v.labels.coverage+" "+v.duration(M.covered)+" / "+v.duration(M.end-M.start)+(v.speedEntity?" · "+v.labels.calmShort+" "+(M.covered>0?v.duration(M.calm):"—"):""):""),G(h,"aria-description",h.getAttribute("title")),!q)return;let F=v.formatKey+"|"+v.speedUnit+"|"+!!I;if(v.chartData!==M||v.chartKey!==F){v.chartData=M,v.chartKey=F;let U=Math.max(...M.bins);v.sectorDetails=c.map((B,W)=>{let ee=M.bins[W],re=ee/M.wind*100,Y=v.labels.directions[W]+" · "+v.format(re)+" %",pe=v.speedEntity&&ee?`
`+v.labels.mean+" : "+v.format(M.speedTotals[W]/ee)+(v.speedUnit?" "+v.speedUnit:"")+`
`+v.labels.maximum+" : "+v.format(M.speedMaxima[W])+(v.speedUnit?" "+v.speedUnit:""):"",ie=Y+" · "+v.duration(ee)+pe,Q=0,O=R=>Math.sqrt(36+13888*R/U);return l[W].forEach((R,V)=>{let oe=I?M.speedBins[W][V]:0;G(R,"d",oe?v.sectorPath(W,O(Q+oe),O(Q)):""),Q+=oe}),G(B,"d",ee?v.sectorPath(W,Math.sqrt(36+13888*ee/U)):""),G(B,"tabindex",ee?0:-1),G(B,"aria-hidden",!ee),G(B,"aria-label",ie),pe?Y+`
`+v.labels.duration+" : "+v.duration(ee)+pe:ie})}c.forEach((U,B)=>{G(U,"aria-pressed",v.selected===B),(v.hovered??v.selected)===B&&M.bins[B]&&(fe(f,v.sectorDetails[B]),f.hidden=!1)})},v}function uo(e){kn.get(e)?.dispose(),kn.delete(e)}function po(e,t,n){let i=kn.get(e);i||(i=Rl(e),kn.set(e,i)),i.hass=n;let a=t,r=t.entity,o=a.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,u=a.show_period_buttons!==!1,f=[r,o,s].join("|"),g=i.connection!==n.connection;g&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==f||g)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=f,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!u&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=u;let p=wn(n),x=p.toLowerCase().startsWith("fr"),b=n.locale?.number_format,h=p+"|"+b;i.formatKey!==h&&(i.number=Ae(n,1),i.formatKey=h),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let y=f+"|"+c;i.active()?i.loadKey!==y||!i.timer&&!i.inFlight?(i.loadKey=y,i.load()):i.render():i.clearTimer(),vn(i,n,t)}var mo=`:host {display:block; min-width:0}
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
  border-radius: ${$.radius} !important;
  border: ${$.border} !important;
  box-shadow: ${$.shadow};
  background: ${$.background};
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
  font-family: ${$.fontFamily};
  color:var(--primary-text-color);
  font-weight:var(--signature-font-weight-normal,400);
  --sf-surface: ${$.background};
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
`;var zn=[1,2,3,4,5,6],Vl=0;function ce(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Tt(e,t){e.textContent!==t&&(e.textContent=t)}function ye(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&ce(i,"class",t),i}var Ci=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function fo(e,t,n){let i=n/(Ci(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function Hl(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,Ci(t,a)*.78,Ci(a,n)*.56),o=fo(a,t,r),s=fo(a,n,r);i+=` L${o.join(" ")} Q${a.join(" ")} ${s.join(" ")}`}return`${i} L${n.join(" ")}`}function Kl(e,t){let n=ye("g","sf-edge",!0),i=ye("defs",void 0,!0),a=ye("linearGradient",void 0,!0);ce(a,"id",t+"-light");for(let[c,u]of[["0%","0"],["66%",".88"],["100%","1"]]){let f=ye("stop","sf-reflection-color",!0);ce(f,"offset",c),ce(f,"stop-opacity",u),a.appendChild(f)}let r=ye("mask",void 0,!0);ce(r,"id",t+"-mask"),ce(r,"maskUnits","userSpaceOnUse");for(let[c,u]of[["x",0],["y",0],["width","100%"],["height","100%"]])ce(r,c,u);let o=ye("path","sf-mask-stroke",!0);r.appendChild(o),i.append(a,r);let s=ye("path","sf-line",!0),l=ye("g","sf-reflections",!0);return ce(l,"mask",`url(#${t}-mask)`),n.append(i,s,l),e.appendChild(n),{group:n,line:s,maskStroke:o,pulses:l,gradient:t+"-light",particles:[]}}function go(e){let t=ye("style");t.textContent=mo;let n=ye("ha-card"),i=ye("div","sf-canvas");ce(i,"role","group");let a=ye("svg","sf-wires",!0);ce(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o="signature-flow-"+ ++Vl,s=g=>{g.key==="Tab"&&ce(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",u=g=>{let p=(g.animation?.currentTime??0)%1e3/1e3;return g.motionDirection<0?1-p:p},f=(g,p)=>{g.animation.currentTime=Math.min((g.motionDirection<0?1-p:p)*1e3,999.9999)};r.updateMotion=g=>{let p=!!(g.direction&&!g.hidden&&g.length&&g.speed),x=r.motionPreference?.matches;if(!p||x){g.particles.forEach(z=>{ce(z.flow,"display","none"),x?(z.animation?.cancel(),z.animation=null):z.animation&&z.animation.playState!=="paused"&&z.animation.pause()});return}if(!c||document.hidden){for(let{animation:z}of g.particles)z&&z.playState!=="paused"&&z.pause();return}let b=Math.min(24,Math.max(8,g.length*.6)),h=Math.min(g.demand,Math.max(1,Math.floor(g.length/(b+12)))),y=g.count!==h||g.spacedLength!==g.length,w=g.particles[0]?.animation?u(g.particles[0]):0;for(;g.particles.length<h;){let z=ye("g","sf-flow",!0),A=ye("rect","sf-reflection",!0);ce(A,"fill",`url(#${g.gradient})`),ce(A,"y",-2.7),ce(A,"height",5.4),ce(A,"rx",2.7),z.appendChild(A),z.style.setProperty("offset-path",g.motion),g.pulses.appendChild(z),g.particles.push({flow:z,reflection:A})}let k=g.direction<0?"reverse":"normal",E=g.speed/g.length;g.particles.forEach((z,A)=>{if(ce(z.flow,"display",A<h?"inline":"none"),A>=h){z.animation&&z.animation.playState!=="paused"&&z.animation.pause();return}ce(z.reflection,"width",b),ce(z.reflection,"x",2.7-b);let C=y||!z.animation?(w+A/h)%1:u(z);z.animation?(z.motionDirection!==g.direction||y)&&(z.motionDirection!==g.direction&&z.animation.effect.updateTiming({direction:k}),z.motionDirection=g.direction,f(z,C)):(z.animation=z.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:k}),z.motionDirection=g.direction,z.rate=null,f(z,C)),z.rate!==E&&(z.animation.updatePlaybackRate(E),z.rate=E),z.animation.playState==="paused"&&z.animation.play()}),g.count=h,g.spacedLength=g.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=g=>{typeof requestAnimationFrame=="function"&&((g===void 0?zn:[g]).forEach(p=>r.fitTargets.add(p)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let p=[...r.fitTargets].filter(h=>!r.nodes[h].el.hidden),x=p.map(h=>r.nodes[h]);r.fitTargets.clear(),x.forEach(h=>{h.number.style.fontSize=""});let b=x.map(h=>{let y=h.number.getBoundingClientRect().width,w=h.value.parentElement.getBoundingClientRect().width-h.unit.getBoundingClientRect().width-2;return y>w&&w>0?parseFloat(getComputedStyle(h.value).fontSize)*w/y:null});x.forEach((h,y)=>{b[y]!==null&&(h.number.style.fontSize=b[y]+"px")}),r.updateLeftConnections(p)})))},r.updateLeftConnections=(g=[1,2,3])=>{if(!r.center)return;let p=g.filter(w=>[1,2,3].includes(w)&&!r.edges[w].hidden&&(w===2||i.classList.contains("sf-narrow")));if(!p.length)return;let{x,y:b}=r.center,h=i.getBoundingClientRect().left;p.map(w=>{let k=r.nodes[w],E=w===2?b:r.center[w],z=(k.unit.textContent?k.unit:k.number).getBoundingClientRect().right,A=Math.min(x-10,z-h+12);return[w,w===2?[[A,b],[x,b]]:[[A,E],[x,E],[x,b]]]}).forEach(([w,k])=>r.route(w,k))},r.draw=()=>{let g=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",g);let p=i.getBoundingClientRect();if(!p.width||!p.height)return;let x=p.width-(g?8:0);i.classList.toggle("sf-narrow",x<460),i.classList.toggle("sf-small",x<352);let b=C=>{let d=r.nodes[C].el.getBoundingClientRect();return{left:d.left-p.left,right:d.right-p.left,top:d.top-p.top,bottom:d.bottom-p.top,cx:(d.left+d.right)/2-p.left,cy:(d.top+d.bottom)/2-p.top}},h=b(1),y=b(3),w=b(5),k=p.width/2,E=p.height*r.middlePosition/100;r.center={x:k,y:E,1:h.cy,3:y.cy},ce(a,"viewBox","0 0 "+p.width+" "+p.height);let z=r.route=(C,d)=>{let P=r.edges[C],v=Hl(d);if(P.line.getAttribute("d")===v)return;let T=P.length&&P.points?.length===d.length&&P.points.slice(1).every((q,I)=>q[0]===d[I+1][0]&&q[1]===d[I+1][1]),S=P.particles[0],L=T&&S?.animation?(1-u(S))*P.length:null;ce(P.line,"d",v),ce(P.maskStroke,"d",v);let M='path("'+v+'")';P.motion=M,P.particles.forEach(q=>q.flow.style.setProperty("offset-path",M)),P.length=P.line.getTotalLength(),P.points=d,L!==null&&P.length&&f(S,Math.max(0,Math.min(1,1-L/P.length))),r.updateMotion(P)},A=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!A&&z(1,[[k,h.bottom],[k,E]]),r.updateLeftConnections(),r.edges[5].hidden||z(5,[[k,E],[w.left,E]]),!r.edges[3].hidden&&!A&&z(3,[[k,y.top],[k,E]]);for(let C of[4,6]){if(r.edges[C].hidden)continue;let d=b(C);if(C===4){let P=r.nodes[C],v=Math.max(0,P.label.getBoundingClientRect().top-p.top-d.top),T=Math.max(P.number.getBoundingClientRect().bottom,P.unit.textContent.trim()?P.unit.getBoundingClientRect().bottom:-1/0,P.secondary.textContent.trim()?P.secondary.getBoundingClientRect().bottom:-1/0)-p.top,S=Math.max(0,d.bottom-T-v);z(C,[[d.cx,d.bottom-S],[d.cx,w.top-S]])}else z(C,[[d.cx,d.top],[d.cx,w.bottom]])}r.fitValues(),ce(r.junction,"cx",k),ce(r.junction,"cy",E)};for(let g of zn){let p=ye("div","sf-node sf-slot-"+g),x=ye("span","sf-icon"),b=ye("ha-icon");b.setAttribute("aria-hidden","true"),x.appendChild(b),x.appendChild(ye("ha-ripple"));let h=ye("span","sf-content"),y=ye("span","sf-label"),w=ye("span","sf-value"),k=ye("span"),E=ye("span","sf-unit");w.append(k,E);let z=ye("span","sf-secondary");for(let A of[p,w,z])A.dataset.pinIndex=String(g);h.append(y,w,z),p.append(x,h),i.appendChild(p),r.nodes[g]={el:p,icon:b,label:y,value:w,number:k,unit:E,secondary:z,iconBox:x},r.edges[g]=Kl(a,o+"-"+g)}return r.junction=ye("circle","sf-junction",!0),ce(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(g=>{let{intersectionRect:p}=g.at(-1),x=p.width>0&&p.height>0;c!==x&&(c=x,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(g=>g.particles.forEach(p=>p.animation?.cancel()))},r}var Mi=(e,t,n)=>Math.min(n,Math.max(t,e)),Sn=new WeakMap,xo=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function Ul(e,t){if(typeof e!="string")return;if(xo.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function ho(e,t,n,i,a){let r=n[i],o=Ul(r,a),s=o&&e.states?.[o],l=typeof r=="string"&&xo.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,u,f="";if(l){let g=K(s?.state),p=g===null?null:K(g*(K(i==="primary"?t.primary_scale:1)??1));if(p!==null)u=p===g?ve(e,o).value:Le(e,p,o),f=String(c??s.attributes?.unit_of_measurement??"");else{let x=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),b=(e.locale?.language||e.language||"").startsWith("fr");u=x?i==="primary"?"—":b?"Indisponible":"Unavailable":s.state}}else{let g=t[i];u=String((g&&typeof g=="object"?g.text:g)??"").trim(),u?f=String(c??""):i==="primary"&&(u="—")}return{entity:o,state:s,direct:l,value:u,unit:f}}function Jl(e,t,n,i){let a=n.direct?n.state:void 0,r=K(a?.state),o=K(e.primary_scale)??1,s=r===null?null:K(r*o*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,K(e.deadband)??0),u=e.animate===!1||s===null||Math.abs(s)<=c?0:Math.sign(s),f=(E,z)=>K(e.animation?.[E])??K(t.animation?.[E])??z,g=Mi(Math.floor(f("max_arrows",5)),1,12),p=Math.max(1,f("reference",1e4)),x=l==="kW"?1e3:l==="MW"?1e6:1,b=Math.min(1,Math.abs(s??0)*x/p),h=1+(g-1)*b,y=i===void 0||Math.abs(h-i)>.6?Math.round(h):i,w=Math.max(1,f("speed",24)),k=u?Math.round(w*(1+1.6*Math.sqrt(b))):w;return{direction:u,demand:Mi(y,1,g),speed:k}}function Ei(e,t,n,i,a,r){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:a[r+"tap_action"]??o,hold_action:a[r+"hold_action"]??o,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};ae(e,t,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return ce(e,"aria-disabled",!l),ce(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function bo(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:$t(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&be(t,n,i),e.badge&&e.iconBox.append(e.badge))}function yo(e,t,n,i=t){let a=Sn.get(e);(!a||a.host.parentNode!==e)&&(Li(e),a=go(e),Sn.set(e,a));let r=a.hass,o=a.config===t&&a.original===i&&r&&r.language===n.language&&st(r,n)&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let s=t.slots||{},l=b=>!!(s[b]&&s[b].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),u=l(1)||l(4),f=l(3)||l(6),g=u===f?50:u?75:25,p=Mi(K(t.height)??310,280,600),x=!a.drawn||g!==a.middlePosition||p!==a.height;a.middlePosition=g,a.height=p,a.host.style.setProperty("--sf-full-height",p+"px"),ce(a.host,"data-sf-rows",1+Number(u)+Number(f)),a.canvas.style.setProperty("--sf-middle-position",g+"%"),ce(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let b of zn){let h=a.nodes[b],y=a.edges[b],w=s[b]||{},k=i.slots?.[b]||w,E=!l(b),z=E||[4,6].includes(b)&&!l(5);if((h.el.hidden!==E||y.hidden!==z)&&(x=!0),h.el.hidden=E,y.hidden=z,ce(y.group,"display",z?"none":"inline"),E){y.wasHidden=!0,a.updateMotion(y);continue}if(o&&h.sourceIds&&h.sourceIds.every((I,F)=>n.states?.[I]===h.sourceStates[F])){bo(h,n,t,h.sourceIds);continue}let A=ho(n,w,k,"primary",t.entity),C=ho(n,w,k,"secondary",t.entity),d=C.value+(C.unit?" "+C.unit:""),P=String(w.name??A.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+b),v=te(w.color,"var(--secondary-text-color, #676767)"),T=w.icon||A.state?.attributes?.icon||"mdi:flash",S=Jl(w,t,A,y.demand),L=y.wasHidden!==z||y.direction!==S.direction||y.speed!==S.speed||y.demand!==S.demand;Object.assign(y,S,{wasHidden:z}),h.el.style.getPropertyValue("--sf-color")!==v&&(h.el.style.setProperty("--sf-color",v),y.group.style.setProperty("--sf-color",v)),(h.number.textContent!==A.value||h.unit.textContent!==(A.unit?" "+A.unit:""))&&a.fitValues(b),b===4&&h.secondary.textContent!==d&&(x=!0),Tt(h.label,P),Tt(h.number,A.value),Tt(h.unit,A.unit?" "+A.unit:""),Tt(h.secondary,d),ce(h.secondary,"title",d),ce(h.icon,"icon",T),ce(y.group,"data-direction",S.direction),L&&a.updateMotion(y);let M=[...new Set([A.entity,C.entity].filter(Boolean))];h.sourceIds=M,h.sourceStates=M.map(I=>n.states?.[I]),bo(h,n,t,M),ce(h.el,"aria-label",[P,A.value+(A.unit?" "+A.unit:""),d].filter(Boolean).join(" · ")),ce(h.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+P),Ei(h.el,n,e.host,A.entity,w,""),Ei(h.value,n,e.host,A.entity,w,"primary_");let q=Ei(h.secondary,n,e.host,C.entity,w,"secondary_");h.secondary.classList.toggle("sf-detail",!!d&&q),d||ce(h.secondary,"tabindex",-1)}ze(a.host,n,t,he(i)),ce(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),x&&a.draw(),a.drawn=!0}function Li(e){Sn.get(e)?.dispose(),Sn.delete(e)}var _t=new WeakMap,An={action:"more-info"},vo=Ht+Zn+`
:host([hidden]),[hidden]{display:none!important}
ha-card.equipment{display:block;position:relative;padding:0;min-height:0}
ha-card.hue-scene,ha-card.hue-brightness{border:0}
ha-card:is(.hue-scene,.hue-brightness)::after{content:'';position:absolute;inset:0;border:${$.border};border-radius:inherit;pointer-events:none}
.preset-main{width:100%;min-width:0;min-height:44px;text-align:start}
.name{white-space:normal;overflow-wrap:anywhere;font-weight:var(--signature-font-weight-semibold,600)}
.state{font-size:var(--signature-secondary-font-size,13px);color:var(--secondary-text-color);white-space:pre-line}
.hue-tile{width:100%;position:relative;display:grid;justify-items:center;align-content:center;overflow:hidden;border-radius:${$.radius};box-sizing:border-box}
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
`;function Ni(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function Cn(e){let t=_t.get(e);t&&(_t.delete(e),t.delegated&&Gt(e))}function Gl(e,t){let n=_t.get(e);if(n&&n.kind===t)return n;Cn(e);let i=m("style");i.textContent=vo;let a=m("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},_t.set(e,n),n}function Xl(e,t,n){let i=he(t);e.badge??=m("span","badge-slot",e.card);let a=be(n,t,i);e.badge.replaceChildren(...a?[a]:[]),ze(e.card,n,t,i)}function Yl(e,t,n){let i=_t.get(e);if(i?.kind!=="animation"&&(Cn(e),i={kind:"animation",delegated:!0,root:e},_t.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,o)=>{i.animations[o]&&(a[o]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=ko(n,t)),Jt(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=m("style","",e),i.style.textContent=vo),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let o=e.querySelector('[data-pin-index="'+(r+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function wo(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&!!n?.states?.[e.selection_entity]&&n.states[e.selection_entity].state===(e.name??t?.attributes?.friendly_name)&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function Zl(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function _o(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function ko(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return Ce(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let o=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?o?"Éteinte":"Off":Number.isFinite(r)?_o(a)+" %":o?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?Ce(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function Ql(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function zo(e,t,n){let i=m("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?Z("mdi:lightbulb"):null;a&&i.append(a);let r=m("span","name",i),o=t==="light"?m("span","state",i):null;return{button:i,name:r,state:o,icon:a,mode:t}}function So(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:o}=wo(n,a,i),s=n.name??a?.attributes?.friendly_name??n.entity??"";N(e.name,s),e.button.disabled=!r,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",Zl(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:An;else{e.state.hidden=n.show_state===!1,N(e.state,ko(i,n));let c=ot(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let u=n.light_reading==="brightness"?a?.state==="on"?te(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=te(n.icon_color,c?"rgb("+c.join(",")+")":u),Ot(e.icon,!!c,i.themes?.darkMode),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:An}ae(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function ec(e,t,n,i){e.card.setAttribute("role","group"),e.card.setAttribute("aria-label",n.name??Ni(i,"Scènes","Scenes"));let a=n.items??[],r=e.rows??=[];for(;r.length>a.length;)r.pop().button.remove();a.forEach((o,s)=>{let l=r[s];if(!l){l=r[s]=zo(e.card,"scene",s+1),l.button.className="scene-choice";let c=m("span","swatch");c.setAttribute("aria-hidden","true"),l.button.prepend(c)}So(l,t,{selection_entity:n.selection_entity,selection_light:n.selection_light,tap_action:n.tap_action,double_tap_action:n.double_tap_action,hold_action:n.hold_action??An,...o},i)})}function tc(e,t,n){let i=m("div","brightness",e),a=m("div","brightness-header",i),r=m("button","preset-main",a),o=Z("mdi:lightbulb");m("span","icon",r).append(o);let s=m("span","name",r),l=m("output","",r),c=m("button","switch",a);c.setAttribute("role","switch"),c.dataset.pinIndex="2",i.classList.toggle("graduated",n);let u=n?Ge(i,{intervals:20,majorEvery:5,labels:!0}):null,f=u?.input??m("input","solid",i);f.type="range",f.min="0",f.max="100",f.step="1",f.dataset.pinIndex="1";function g(x,b=!1){let h=x==null?"—":x+" %";u?u.paint(x??0,h,b):(b||(f.value=String(x??0)),f.style.setProperty("--brightness",f.value+"%"),f.setAttribute("aria-valuetext",h)),N(l,h)}let p={wrap:i,button:r,name:s,out:l,input:f,icon:o,power:c,paint:g};return c.addEventListener("click",()=>{let x=p.config.entity,b=p.hass.states[x]?.state==="on";xe(p.hass,t,x,{action:"perform-action",perform_action:b?"light.turn_off":"light.turn_on",target:{entity_id:x}},c)}),f.addEventListener("pointerdown",()=>{p.dragging=!0}),f.addEventListener("pointercancel",()=>{p.dragging=!1,Pi(p,t,p.config,p.hass)}),f.addEventListener("input",()=>{g(Number(f.value),!0)}),f.addEventListener("change",()=>{p.dragging=!1;let x=Ql(p.config.entity,f.value);!f.disabled&&x&&xe(p.hass,t,p.config.entity,x,f)===!1&&Pi(p,t,p.config,p.hass)}),f.addEventListener("pointerup",()=>{p.dragging=!1}),f.addEventListener("blur",()=>{p.dragging=!1}),p}function Pi(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=_o(a),{available:o}=wo(n,a,i),s=a?.attributes?.supported_color_modes;e.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(c=>c==="onoff"||c==="unknown"),e.wrap.style.setProperty("--accent",te(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let l=n.name??a?.attributes?.friendly_name??n.entity??"";N(e.name,l),e.power.hidden=n.show_power_switch!==!0,e.power.hidden||(e.power.disabled=!n.entity?.startsWith("light.")||!["on","off"].includes(a?.state),e.power.setAttribute("aria-checked",String(a?.state==="on")),e.power.setAttribute("aria-label",Ni(i,"Marche/arrêt","Power")+" · "+(a?.attributes?.friendly_name||l))),(!e.dragging||e.input.disabled)&&e.paint(r),e.input.setAttribute("aria-label",Ni(i,"Luminosité","Brightness")+" · "+l),ae(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??An})}function Ao(e,t,n){let i=t.mode||"light";if(i==="animation"){Yl(e,t,n);return}let a=i==="brightness"&&t.brightness_style==="graduated",r=Gl(e,"hue-"+i+(a?" graduated-control":"")),o=e.host;i==="brightness"?(r.control??=tc(r.card,o,a),Pi(r.control,o,t,n)):i==="scene_grid"?ec(r,o,t,n):(r.tile??=zo(r.card,i==="scene"?"scene":"light"),So(r.tile,o,t,n)),Xl(r,t,n)}var En=new WeakMap,Co=new WeakMap,Eo=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function Ti(e){return Array.isArray(e)?e.map(Ti):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,Ti(e[t])])):e}function nc(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!Eo(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:o,users:s,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let u=JSON.stringify(Ti(c));i.has(u)||i.set(u,c)}return i}function ji(e,t){let n=En.get(e);n&&(En.delete(e),n.session?.remove(n,t))}function Mo(e){ji(e,!1)}function Lo(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!o||!Eo(i.users,a)){ji(e,!0);return}let s=En.get(e);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.options===i){s.config=t,s.hass=n;return}let l=nc(i,a,r),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.signature===c){Object.assign(s,{config:t,options:i,hass:n});return}ji(e,!0);let u={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:o,signature:c};if(En.set(e,u),!l.size)return;let f=Co.get(o);f||Co.set(o,f=new Map);let g=JSON.stringify([a,c]),p=f.get(g);if(!p){let x=e.ownerDocument?.defaultView||window;p=za(o,a,[...l.values()],x,()=>{f.get(g)===p&&f.delete(g)}),f.set(g,p)}u.session=p,p.add(u),p.start(u)}var ic={compact:Jt,square:hr,thermostat:va,cover:Ba,humidifier:Ka,printer:ar,gauge:dr,details:mr,activities:Sr,room:io,panel:ao,header:Wr,navigation:Br,weather:so,wind_rose:po,flow:yo,hue:Ao,schedule:qa},ac={compact:Gt,thermostat:wa,cover:Da,humidifier:Ua,printer:rr,activities:zr,room:xn,panel:xn,header:gn,navigation:gn,weather:oo,wind_rose:uo,flow:Li,hue:Cn,schedule:$a},rc=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function oc(e,t){let n=["header","navigation"].includes(t)?yi(e):void 0,i=new Set([...he(e),...qt(e,n)]),a=new Set,r=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(r=!0),s.condition==="screen"&&typeof s.media_query=="string"&&a.add(s.media_query);for(let[l,c]of Object.entries(s))["pin","reactions"].includes(l)||(rc(c)?i.add(c):typeof c=="object"&&o(c))}}return o(e),{ids:[...i],queries:a,location:r}}var Ii=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static async getConfigElement(){return await import("./ha-signature-editor.js?v=b14ee0d79a096e0c"),document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return Vi(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;Hi(t,n),t=Ri(t,n),this._stop(),this._config=t,this._styles=[],this._fields=Nr(t,this._styles),this._watch=oc(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;if(t==="compact"&&this._config?.compact_mode==="metrics")return 2;if(t==="humidifier")return this._config?.light_entity?4:2;if(t==="hue"&&this._config?.mode==="scene_grid")return Math.max(1,Math.ceil((this._config.items?.length??0)/2));if(t==="printer"){let n=this._config??{},{pause:i,resume:a,stop:r}=Lt(this._hass?.entities,n.entity);return 1+(n.camera_entity?4:0)+(n.progress_entity||n.remaining_time_entity||n.end_time_entity||n.layer_entity||n.total_layers_entity||n.stage_entity||n.filament_weight_entity?1:0)+(n.nozzle_entity||n.bed_entity||n.chamber_entity?2:0)+Math.ceil((n.ams_tray_entities?.length??0)/2)+(n.pause_action||n.resume_action||n.stop_action||!n.camera_entity&&n.light_entity||i||a||r?1:0)+(n.sections?.length??0)}return t==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):t==="gauge"?4+(this._config?.sections?.length??0):t==="schedule"?9:t==="details"?1+(this._config?.sections?.length??0):t==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return Ki(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Mo(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],ac[this.constructor.kind]?.(this.shadowRoot),ii(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){this._stop(),this._connection=t.connection,this._templates=Pr(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()},t.entities),this._templateChanged=!0;let s=()=>{this._dirty=!0,this._schedule()};this._listeners.push(Qi(this._config,t.connection,s));for(let l of this._watch.queries){let c=matchMedia(l);c.addEventListener("change",s),this._listeners.push(()=>c.removeEventListener("change",s))}}if(!r&&i?.entities!==t.entities&&this._templates.refreshPrecision?.(t.entities),La(this,this._config,t),Lo(this,this._config,t),!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&st(i,t)&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(s=>t.states[s]===i.states[s])&&(n!=="printer"||Object.values(Lt(t.entities,this._renderConfig?.entity)).every(s=>t.states[s]===i.states[s])))return;let o=Cr(this._styles,t);(this._templateChanged||o)&&(this._templateChanged=!1,this._renderConfig=this._fields.length||this._styles.length?structuredClone(this._templates.config):this._config,Er(this._renderConfig,this._styles),this._fields.length&&Wn(this._config,this._renderConfig)),this._last=t,ic[n](this.shadowRoot,this._renderConfig,t,this._config)}},No=window.customCards??=[],Po=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(Pn)){let r=Tn(e);customElements.get(r)||customElements.define(r,class extends Ii{static kind=e}),No.some(o=>o.type===r)||No.push({type:r,get name(){return"Signature "+(Po()?t:n)},get description(){return Po()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
