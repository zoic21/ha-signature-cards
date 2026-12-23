/*! Signature Cards v6.44.0 | GPL-3.0-only */
var Ls={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},un=new Map;function Ie(e,t,n=0){let i=e.locale?.number_format,a=i==="system"?void 0:Ls[i]??e.locale?.language??e.language,r=i!=="none",o=[a,r,n,t].join("|"),s=un.get(o);return s||(s=new Intl.NumberFormat(a,{minimumFractionDigits:n,maximumFractionDigits:t,useGrouping:r,signDisplay:"negative"}),un.size>=48&&un.clear(),un.set(o,s)),s}function di(e,t){let n=e.states?.[t]?.attributes,i=e.entities?.[t]?.display_precision??n?.display_precision??n?.suggested_display_precision;return Number.isInteger(i)&&i>=0&&i<=20?i:void 0}function Ve(e,t,n,i){let a=di(e,n);if(a!=null)return Ie(e,a,a).format(t);let r=Math.min(20,String(t).split(/[eE]/)[0].split(".")[1]?.length??0);return Ie(e,i??20,i==null?r:0).format(t)}var ka={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function pe(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(ka,i)?`var(--${i}-color, ${ka[i]})`:globalThis.CSS?.supports("color",n)?n:t}function ne(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Aa(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}var za=new WeakMap;function Ns(e){let t=za.get(e);if(t&&t.source.length===e.length&&t.source.every((a,r)=>a.value===e[r]?.value&&a.color===e[r]?.color))return t.stops;let n=[],i=[];for(let a of e){let r=a?.value,o=a?.color;n.push({value:r,color:o});let s=ne(r),l=Aa(o);s!==null&&l&&i.push({at:s,rgb:l})}return i.sort((a,r)=>a.at-r.at),za.set(e,{source:n,stops:i}),i}function Ps(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=Ns(e.values);if(!n.length)return null;let i=ne(t);if(i===null)return"var(--secondary-text-color, #888)";let a=o=>`rgb(${o.join(", ")})`,r=n[0];for(let o=1;o<n.length;o++){let s=n[o];if(i<=s.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let l=(i-r.at)/(s.at-r.at);return a(r.rgb.map((c,d)=>Math.round(c+l*(s.rgb[d]-c))))}r=s}return a(r.rgb)}function Sa(e,t){let n=t==="compact"||t==="hue"&&e.mode==="animation",i=e.icon_opacity_unavailable,a=i===.4||i==="0.4",r=n&&e.value_style==="button"&&e.value_background===!1,o=n&&e.secondary_swatch_attribute==="color"&&e.secondary_swatch_empty_attribute==="empty";if(!a&&!r&&!o&&!(n&&Object.hasOwn(e,"icon_rgb_outline")))return e;let s={...e};return a&&(s.dim_unavailable_icon??=!0,delete s.icon_opacity_unavailable),r&&(s.value_style="button_flat",delete s.value_background),o&&(s.show_spool_color??=!0,delete s.secondary_swatch_attribute,delete s.secondary_swatch_empty_attribute),n&&delete s.icon_rgb_outline,s}function Je(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,s=n.states?.[r?.entity||i]?.state,l=Ps(r,s),c=pe(t.color),d=l||pe(t.background||t.color);e.style.color=l||pe(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let f=!a||["unknown","unavailable"].includes(a.state),g=ne(t.icon_opacity);i&&f&&(t.dim_unavailable_icon===!0?g=.4:t.dim_unavailable_icon==null&&(g=ne(t.icon_opacity_unavailable)??g)),e.style.opacity=g===null?"":String(Math.max(0,Math.min(1,g)))}function vt(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function wt(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||vt(e))?n:void 0}function ui(e,t){let n=r=>r.reduce((o,s,l)=>{let c=s/255,d=c<=.04045?c/12.92:((c+.055)/1.055)**2.4;return o+d*[.2126,.7152,.0722][l]},0),i=n(e);return(t==null?[255,28]:[t?28:255]).some(r=>{let o=n(e.map(s=>s*.16+r*.84));return(Math.max(i,o)+.05)/(Math.min(i,o)+.05)<3.05})}function pn(e,t,n,i){let a=t&&Aa(e.style.color),r=!!(a&&ui(a,n)),o=pe(i,r?"var(--secondary-text-color,#5f6368)":"");e.style.stroke=o,e.style.strokeWidth=o?"1.5px":"",e.style.paintOrder=o?"stroke fill":"",e.toggleAttribute("data-low-contrast",r)}var mi={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],schedule:["Planning","Schedule","Semaine de chauffage et détail des créneaux par jour.","Weekly heating schedule with daily time slots."],heating:["Chauffage","Heating","Comparer et régler les consignes, plannings et profils par pièce.","Compare and edit setpoints, schedules and profiles by room."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],printer:["Imprimante 3D","3D Printer","Caméra, progression, températures et filaments AMS.","Camera, progress, temperatures, and AMS filaments."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},fi=e=>"signature-"+e.replaceAll("_","-"),js=new Map(Object.keys(mi).map(e=>["custom:"+fi(e),e])),lt=e=>js.get(e?.type),pi={thermostat:"climate",schedule:"schedule",cover:"cover",humidifier:"humidifier",printer:"sensor"},De=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),mt={temperature_entity:"room-temperature",humidity_entity:"room-humidity"};function Ca(e,t){if(e=Sa(e,t),t!=="room"||!Object.keys(mt).some(i=>Object.hasOwn(e,i)))return e;let n={...e,sub_buttons:[...e.sub_buttons??[]]};for(let[i,a]of Object.entries(mt))De(e[i])&&!n.sub_buttons.some(r=>String(r?.css_class??"").split(/\s+/).includes(a))&&n.sub_buttons.push({entity:e[i],css_class:a}),delete n[i];return n}function Ea(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(De),o=c=>r.find(d=>d.startsWith(c+".")),s=c=>r.find(d=>a[d]?.attributes?.device_class===c),l=c=>c?{entity:c}:{};if(e==="printer")return l(r.find(c=>c.startsWith("sensor.")&&/_print_status$/.test(c)));if(pi[e])return l(o(pi[e]));switch(e){case"compact":return l(n.find(De)??o("sensor")??r[0]);case"gauge":return l(r.find(c=>{let d=a[c]?.state;return typeof d=="string"&&d.trim()&&Number.isFinite(Number(d))})??o("sensor")??r[0]);case"details":{let c=o("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(o("sensor")??r[0]);case"room":{let c=[];for(let d of["temperature","humidity"]){let f=s(d);f&&c.push({entity:f,css_class:mt[d+"_entity"]})}return{sub_buttons:c}}case"heating":{let c=o("climate");return{items:c?[{entity:c}]:[]}}case"activities":{let c=o("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(o("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(o("light"))}}function Ts(e){return e?.entity?De(e.entity):!!(e?.name&&e.tap_action)}function Ma(e,t=lt(e)){let n=lt(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!De(e.entity))throw Error("Signature Cards: invalid entity.");let i=pi[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="heating"){let a={entity:"climate",schedule_entity:"schedule",profiles_entity:"input_text",order_entity:"input_text",automation_entity:"automation"};if(!Array.isArray(e.items)||e.items.some(r=>!r?.entity||Object.entries(a).some(([o,s])=>r[o]!=null&&(!De(r[o])||!r[o].startsWith(s+".")))||r.profiles_entity&&r.profiles_entity===r.order_entity))throw Error("Signature Cards: each heating room needs a climate entity and distinct, valid optional helpers.")}if(n==="humidifier"&&e.light_entity&&(!De(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(n==="printer"){for(let[a,r]of[["camera_entity",/^(camera|image)\.[a-z0-9_]+$/],["light_entity",/^light\.[a-z0-9_]+$/]])if(e[a]&&!r.test(e[a]))throw Error(`Signature Cards: invalid printer ${a}.`);if(e.ams_tray_entities!=null&&(!Array.isArray(e.ams_tray_entities)||!e.ams_tray_entities.every(De)))throw Error("Signature Cards: AMS trays must be a list of entities.")}if(["thermostat","cover","schedule"].includes(n)&&e.automation_entity&&!De(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(["schedule","thermostat"].includes(n)&&e.profiles_entity&&(!De(e.profiles_entity)||!e.profiles_entity.startsWith("input_text.")))throw Error("Signature Cards: optional input_text profiles entity expected.");if(["schedule","thermostat"].includes(n)&&e.order_entity&&(!De(e.order_entity)||!e.order_entity.startsWith("input_text.")||e.order_entity===e.profiles_entity))throw Error("Signature Cards: last order requires an input_text distinct from the profiles helper.");if(n==="schedule"&&e.climate_entity&&(!De(e.climate_entity)||!e.climate_entity.startsWith("climate.")))throw Error("Signature Cards: optional climate entity expected.");if(n==="thermostat"){if(e.schedule_entity&&(!De(e.schedule_entity)||!e.schedule_entity.startsWith("schedule.")))throw Error("Signature Cards: optional schedule entity expected.");if(e.mode_entity&&!De(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.climate_controls!=null&&typeof e.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:o,badge:s}=e;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(o!=null&&(!Array.isArray(o)||o.length>3||o.some(l=>!De(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(s?.entity&&!De(s.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details","printer"].includes(n)&&e.sections!=null&&(!Array.isArray(e.sections)||e.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!Ts(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(e.range){let{entity:a,min:r,max:o,step:s=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,o,s].every(Number.isFinite)||s<=0||r>=o||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((o-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="hue"&&e.mode==="scene_grid"&&e.items!=null&&(!Array.isArray(e.items)||e.items.some(a=>!/^scene\.[a-z0-9_]+$/.test(a?.entity))))throw Error("Signature Cards: each Hue grid item needs a scene entity.");if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!De(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function La(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details","printer"].includes(e)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:e==="panel"&&t.variant==="room_header"&&!t.entity?.startsWith("media_player.")?{columns:"full",rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.compact_mode==="metrics"||t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var qs=/^[a-z0-9_]+\.[a-z0-9_]+$/,Fs=/^(entity|entity_id|entities|entity_ids|primary|secondary|value_secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Os={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},Na={unavailable:{icon:"mdi:help-network-outline",color:"red"},connectivity:{icon:"mdi:lan-disconnect",color:"orange"},unifi:{icon:"mdi:router-wireless",color:"teal"},battery:{icon:"mdi:battery-low",color:"amber"},execution_errors:{icon:"mdi:script-text-outline",color:"purple"},flapping:{icon:"mdi:pulse",color:"pink"},update_available:{icon:"mdi:update",color:"blue"},coherence:{icon:"mdi:check-network-outline",color:"red"},rule:{icon:"mdi:format-list-checks",color:"red"},alert:{icon:"mdi:alert-circle",color:"red"}},Is={icon:"mdi:clock-outline",color:"orange"},hi="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",bi=new WeakMap,Pa=new WeakMap,gi=new WeakMap;function yi(e){return typeof e=="string"&&qs.test(e)}function Ce(e){if(!e||typeof e!="object")return[];let t=bi.get(e);if(t)return t;let n=new Set;function i(r){yi(r)&&n.add(r)}function a(r,o){if(typeof r=="string"){if(Fs.test(o)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let s of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(r))for(let s of r)a(s,o);else if(r&&typeof r=="object")for(let[s,l]of Object.entries(r))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(s)||a(l,s)}return i(e.entity),a(e,""),t=Object.freeze([...n]),bi.set(e,t),t}function xi(e,t){let n=e?.sensors?.[t];return yi(n)?n:Os[t]}function Gt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function fn(e,t){let n=e?.alert_manager,i=lt(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(s=>Gt(n,s?.alert_manager)):[];(!a||i==="header")&&r.push(n);let o=new Set;for(let s of r)s!==!1&&(o.add(xi(s,"active")),o.add(xi(s,"pending")));return[...o]}var ja={records:new Map,truncated:!1};function $s(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),ja;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),ja;let o=i.attributes?.alerts_revision;if(o!=null&&a?.revision===o&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let f of l){if(typeof f?.id!="string"||!yi(f.entity_id))continue;let[g,m]=f.id.split(":");if(!g||!m)continue;let x=g==="rule"?null:g,h={id:f.id,pack:x,rule:x?null:m},b=s.get(f.entity_id);b?b.push(h):s.set(f.entity_id,[h])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:s,truncated:c};return e.set(n,{source:i,revision:o,count:r,index:d}),d}function mn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function Ws(e,t,n,i){let a=mn(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let c of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(c.pack??c.rule))continue;let d,f;if(c.pack){if(!Object.hasOwn(n?.packs||{},c.pack)&&!Object.hasOwn(a?.packs||{},c.pack))continue;d=mn(n?.packs,c.pack),f=mn(a?.packs,c.pack)}let g=[f,a,d,n];i==="pending"&&g.find(m=>m?.ignore_pending!=null)?.ignore_pending===!0||(!r||c.id<r.record.id)&&(r={record:c,policies:g})}if(!r)return null;let o=i==="pending"?Is:mn(Na,r.record.pack??"rule")??Na.alert,s=o.icon,l=o.color==="red"?"var(--red-color, var(--error-color, #f44336))":pe(o.color);for(let c of r.policies.reverse()){l=pe(c?.colors?.[i],l);let d=c?.icons?.[i];typeof d=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(d)&&(s=d)}return{id:r.record.id,entity:t,state:i,icon:s,color:l}}function gn(e,t,n=Ce(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=Pa.get(a);r||Pa.set(a,r=new Map);let o=!1;for(let s of["active","pending"]){let l=$s(r,e,xi(i,s));o||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let f=Ws(d,c,i,s);if(f)return{...f,truncated:o}}}return null}function Ee(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=gn(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",r),o.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${hi})`,o.style.boxShadow=`0 0 0 2px ${hi}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function Fe(e,t,n,i){let a=n?.alert_manager?.color_card===!0?gn(t,n,i):null,r=gi.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),gi.delete(e);return}let o=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${hi})`,gi.set(e,{original:o,applied:e.style.backgroundColor})}function vi(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(bi.set(t,Object.freeze([...new Set([...Ce(e),...Ce(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>vi(n,t.items?.[i])))}function $e(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function J(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function ft(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function Ta(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return J(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}var qa=new WeakMap;function He(e,t,n,i){let a=t.states?.[n],r=i.illustration||i.image,o=qa.get(e),s=[n,i.icon,!!a,a?.attributes?.icon,a?.attributes?.entity_picture,t.themes?.darkMode,typeof r=="object"?JSON.stringify(r):r];if(!o||s.some((c,d)=>c!==o.key[d])){let c=Rs(t,n,i);return o?o.element.replaceWith(c):e.append(c),qa.set(e,{key:s,element:c}),c}let{element:l}=o;return l.localName==="ha-state-icon"&&(l.hass=t,l.stateObj=a),l}function Rs(e,t,n){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,o=r==null?null:r?a.image_dark:a.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&ft(s),c=l||ft(o)||ft(a.image)||!i&&!n.icon&&ft(s);if(!c)return Ta(e,t,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),f=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),g=r?a.index_dark??a.index:a.index,m=Number(g??0),x=!l&&(d>1||f>1);if(x&&(!Number.isInteger(m)||m<0||m>=f*d||g==="")){let v=document.createElement("span");return v.dataset.artwork="empty",v.setAttribute("aria-hidden","true"),v}let h=document.createElement("img");h.alt="",h.draggable=!1,h.decoding="async";let b=document.createElement("span");if(b.dataset.artwork=x?"atlas":"image",b.setAttribute("aria-hidden","true"),b.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",h.addEventListener("error",()=>b.replaceChildren(Ta(e,t,n)),{once:!0}),x){let v=(w,_)=>_===1?0:Math.max(-50,Math.min(50,Number(w)||0));h.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(h.style,{width:d*100+"%",height:f*100+"%",left:-(m%d*100+v(a.offset_x,d))+"%",top:-(Math.floor(m/d)*100+v(r?a.offset_y_dark??a.offset_y:a.offset_y,f))+"%"})}else h.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return h.src=c,b.append(h),b}function ze(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var wi=new WeakMap;function be(e,t,n,i,a={}){let r=wi.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let o={hass:t,host:n,entityId:i,config:a};wi.set(e,o);let s,l,c,d=!1,f=!1,g=b=>{let v=o.config[b+"_action"];return v&&v!=="none"&&v.action!=="none"},m=b=>{e.isConnected&&!e.disabled&&ze(o.hass,o.host,o.entityId,o.config[b+"_action"],e)},x=b=>{for(let v of b.composedPath()){if(v===e)break;if(v?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||wi.has(v))return!0}return!1},h=()=>{clearTimeout(s),c=null};e.addEventListener("pointerdown",b=>{x(b)||b.button!==0||b.isPrimary===!1||(h(),f=d=!1,c=[b.clientX,b.clientY],g("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,d=!0,m("hold")},500)))}),e.addEventListener("pointermove",b=>{c&&Math.hypot(b.clientX-c[0],b.clientY-c[1])>8&&(f=!0,h())});for(let b of["pointercancel","pointerleave"])e.addEventListener(b,()=>{c&&(f=!0),h()});e.addEventListener("pointerup",h),e.addEventListener("contextmenu",b=>{!x(b)&&g("hold")&&b.preventDefault()}),e.addEventListener("click",b=>{if(!x(b)){if(b.stopPropagation(),d||f){d=f=!1;return}if(!g("double_tap")||b.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",b=>{!x(b)&&!b.repeat&&(b.key==="Enter"||b.key===" ")&&(b.preventDefault(),b.stopPropagation(),m("tap"))}))}var Ds=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function _t(e,t){return e.formatEntityStateToParts===t.formatEntityStateToParts&&e.formatEntityState===t.formatEntityState&&e.formatEntityAttributeValueToParts===t.formatEntityAttributeValueToParts&&e.formatEntityAttributeValue===t.formatEntityAttributeValue}function Ne(e,t,n){let i=e.states?.[t],a=n?i?.attributes?.[n]:i?.state,o=ne(a)!==null;if(o){let f=n?e.formatEntityAttributeValueToParts?.(i,n):e.formatEntityStateToParts?.(i);if(f){let g=f.map(h=>h.value).join(""),m=f.find(h=>h.type==="unit")?.value??"",x=m?f.filter(h=>h.type!=="unit").map(h=>h.value).join("").trim():g;return{text:g,value:x,unit:m,numeric:o}}}let s=o&&!n?String(i?.attributes?.unit_of_measurement??""):"";if(o&&!(n?e.formatEntityAttributeValue:e.formatEntityState)){let f=Ve(e,a,n?void 0:t);return{value:f,unit:s,text:s?`${f} ${s}`:f,numeric:o}}let l=String($e(e,t,n)??"—"),c=s&&l.endsWith(s)?l.slice(0,-s.length).trimEnd():l,d=s&&!l.endsWith(s)?`${l} ${s}`:l;return{value:c,unit:s,text:d,numeric:o}}function ct(e,t,n){let i=Ne(e,t,n.attribute);return n.numeric_only&&!i.numeric?"—":i.text}function Ze(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return Ds.test(r)?{text:Ne(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?Ne(e,i).text:String(t.text),entity:i}}function Bs(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function _i(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var Vs=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function Fa(e){return typeof e?.condition=="string"&&(!Vs.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function Oa(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:d,...f}=e;return d.length&&(f.weekday=d),f}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=d=>({...r,entity_id:d,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function Hs(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function Ks(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function ki(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(Fa(t))return i?i(t):Us(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>ki(e,l,n,i));if(a==="and")return Hs(o);let s=Ks(o);return a==="not"&&s!==void 0?!s:s}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let o=e.states?.[r],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=Bs(e,t.state??t.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:_i(e,t.below),s=t.above==null?-1/0:_i(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],d=_i(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(d)&&d>s&&d<o})}}function Ge(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>ki(e,a,n,i)===!0):typeof t=="object"&&ki(e,t,n,i)===!0}var zi=new WeakMap;function Us(e,t,n){return zi.get(e)?.get(JSON.stringify(Oa(t,n)))?.result}function Ia(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=zi.get(t);i||zi.set(t,i=new Map);let a=new Set;function r(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(g=>r(g,l));return}if(!Fa(s)){r(s.conditions,l);return}let c=Oa(s,l),d=JSON.stringify(c);if(a.has(d))return;a.add(d);let f=i.get(d);f||(f={listeners:new Set},i.set(d,f),f.subscription=Promise.resolve().then(()=>t.subscribeMessage(g=>{let m=typeof g.result=="boolean"?g.result:void 0;if(f.result!==m){f.result=m;for(let x of f.listeners)x()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),f.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(d=>o(d,l));return}let c=s.entity||l;r(s.visibility,c)}for(let s of["sub_buttons","information","items"])o(e[s],e.entity);return()=>{for(let s of a){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function p(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function M(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function gt(e,t,n,i=/\*\*([^*\n]+)\*\*/g){let a=String(t??"");if(!(e._secondaryText===a&&e._secondaryBold===n)){if(e._secondaryText=a,e._secondaryBold=n,!n||!a.includes("**")){e.textContent=a;return}e.replaceChildren(...a.split(i).map((r,o)=>{if(o%2===0)return document.createTextNode(r);let s=p("strong");return s.textContent=r,s}))}}function ht(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var kt=`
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
`,Js=e=>e;function Gs(e,t=p("button","select-face")){let n=!t.firstChild,i=n?p("span","selector-icon",t):null,a=n?p("span","caption",t):null,r=J("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let o=p("div","sub selector"),s=p("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(t);let l=p("select","selector-fallback",o),c=[],d,f,g,m=[],x;function h(v,w){l.disabled||v===g||!c.includes(v)||e(v,w)}s.addEventListener("wa-select",v=>h(v.detail?.item?.value,t)),l.addEventListener("change",()=>{let v=l.value;l.value=g,h(v,l)});function b({values:v,value:w,label:_,caption:A,glyph:z,disabled:C=!1,optionLabel:S=Js}){c=v;let u=JSON.stringify(c);if(u!==d||S!==f){for(let j of m)j.remove();m=c.map(j=>{let y=p("ha-dropdown-item");return y.setAttribute("value",j),M(y,S(j)),y}),s.append(...m),l.replaceChildren(...c.map(j=>new Option(S(j),j))),d=u,f=S}g=w,l.value=g;for(let j of m)j.toggleAttribute("selected",j.getAttribute("value")===g);l.disabled=t.disabled=C||!c.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",_),t.setAttribute("aria-label",_),t.title=_,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(M(a,A),z!==x&&(i.replaceChildren(...z?[J(z)]:[]),x=z),i.hidden=!z)}return{el:o,face:t,chevron:r,select:l,update:b}}function dt(e,t,n){let i,a=Gs((r,o)=>{let{hass:s,id:l,domain:c,media:d}=i;ze(s,e,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:r}:{option:r}},o)},t);return{...a,update(r,o,s,l=!1,c={}){let d=o?.split(".")[0],f=d==="media_player",g=r.states?.[o],m=g?.attributes?.[f?"source_list":"options"],x=Array.isArray(m)?m:[],h=(f?g?.attributes?.source:g?.state)??"",b=s||g?.attributes?.friendly_name||o||"—",v=n?x.includes(h)?n(h):"—":f?h:g&&$e(r,o);i={hass:r,id:o,domain:d,media:f},a.update({values:x,value:h,label:b,optionLabel:n,caption:c.show_state===!1?c.name:v||c.name||b,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(g?.state)})}}}function Xe(e,{intervals:t=10,majorEvery:n=5,labels:i=!1,markColor:a}={}){let r=p("div","scale",e),o=p("div","ticks",r);o.setAttribute("aria-hidden","true");let s=p("div","graduations",o),l=i&&p("div","ruler-labels",r);l&&l.setAttribute("aria-hidden","true");let c=Array.from({length:t+1},(f,g)=>{let m=p("span","mark",s),x=g/t;m.style.setProperty("--mark",x*100+"%"),a&&(m.style.backgroundColor=a(x));let h=typeof i=="function"?i(g):g%n===0?x*100:null;if(m.toggleAttribute("data-major",h!=null),l&&h!=null){let b=p("span","",l);b.textContent=String(h),b.style.insetInlineStart=x*100+"%",x>0&&x<1&&Math.min(x,1-x)<.1&&(m.dataset.nearEdge=b.dataset.nearEdge="")}return m});p("span","knob",o);let d=p("input","ruler",r);return d.type="range",{scale:r,input:d,setBounds(f,g,m){d.min=String(f),d.max=String(g),d.step=String(m)},paint(f,g,m){m||(d.value=String(f));let x=Number(d.min),h=Number(d.max),b=Math.min(1,Math.max(0,(f-x)/(h-x)));r.style.setProperty("--position",b*100+"%"),a||c.forEach((v,w)=>v.toggleAttribute("data-reached",w/t<=b)),d.setAttribute("aria-valuetext",g)}}}function hn(e,t,n){let i=!1,a=!1,r,o=()=>{i&&(i=!1,a=!1,t(r))};return e.addEventListener("pointerdown",()=>{i=!0,a=!1}),e.addEventListener("pointercancel",o),e.addEventListener("blur",o),e.addEventListener("pointerup",()=>{i=!1}),e.addEventListener("input",()=>{e.disabled||(i=!0,a=!0,t(e.valueAsNumber,!0))}),e.addEventListener("change",()=>{i=!1,!(e.disabled||!a)&&(a=!1,n(e.valueAsNumber)===!1&&t(r))}),(s,l,c)=>{r=s,e.disabled=l,e.setAttribute("aria-label",c),l&&(i=a=!1),i||t(s)}}function $a(e,t,n){let{powerButton:i,previous:a,play:r,next:o,mute:s,down:l,up:c}=t,d=p("div","media-keys",e),f=p("button","volume-toggle",d);f.type="button";let g=J("mdi:volume-high");f.append(g),r.classList.add("playback"),d.append(i,a,r,o);let m=p("div","media-volume graduated",e);m.id="media-volume",f.setAttribute("aria-controls",m.id);let x=J("mdi:volume-high");m.append(s,x,l,c);let h=Xe(m,{intervals:12,majorEvery:3});h.setBounds(0,100,1);let b=p("output","",m),v=hn(h.input,(C,S)=>{let u=C==null?"—":C+" %";h.paint(C??0,u,S),M(b,u)},C=>n("volume_set",{volume_level:C/100},h.input)),w=!1,_;function A(){let{active:C,slider:S,level:u,disabled:j,translate:y}=_;m.hidden=!C&&!w||!S&&l.hidden,f.setAttribute("aria-expanded",String(w)),f.title=w?y("Masquer le volume","Hide volume"):y("Afficher le volume","Show volume"),f.setAttribute("aria-label",f.title);let T=u==null?null:Math.max(0,Math.min(100,Math.round(u*100)));v(T,j||!S||u==null||m.hidden,"Volume")}f.addEventListener("click",()=>{w=!w,A()}),d.addEventListener("keydown",z),m.addEventListener("keydown",z);function z(C){C.key==="Escape"&&w&&(C.stopPropagation(),w=!1,A(),f.focus())}return{update(C){_=C;let{active:S,disabled:u,slider:j}=_,y=j||!l.hidden;!y&&!s.hidden&&s.parentNode!==d&&d.prepend(s),y&&s.parentNode!==m&&m.prepend(s),f.hidden=S||!y,f.disabled=u,(f.hidden||u)&&(w=!1),g.icon=!s.hidden&&s.getAttribute("aria-pressed")==="true"?"mdi:volume-off":"mdi:volume-high",x.hidden=!s.hidden||!j,h.scale.hidden=b.hidden=!j,d.hidden=![...d.children].some(T=>!T.hidden),A()}}}function Zt(e){return e==="playing"||e==="buffering"}function bn(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),o=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||o<i)}}function at(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var Xt=new Map,Yt=new Set,bt,Ai;function Si(){Yt.size&&!document.hidden?Ai??=setInterval(Ra,1e3):(clearInterval(Ai),Ai=void 0)}function Ra(){if(!document.hidden)for(let e of Yt)Xt.get(e)?.()}function Wa(){Ra(),Si()}function xn(e,t){return bt||(bt=new IntersectionObserver((n,i)=>{if(i===bt){for(let{target:a,isIntersecting:r,intersectionRect:o}of n){let s=Xt.get(a);s&&(r&&o.width>0&&o.height>0?(Yt.add(a),document.hidden||s()):Yt.delete(a))}Si()}},{threshold:Number.EPSILON}),document.addEventListener("visibilitychange",Wa)),Xt.set(e,t),bt.observe(e),()=>{Xt.delete(e),Yt.delete(e),bt.unobserve(e),Xt.size||(bt.disconnect(),bt=void 0,document.removeEventListener("visibilitychange",Wa)),Si()}}var Xs=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),Ys={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Qt(e){let t=e.entity?.split(".")[0],n=Ys[t]||(Xs.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function en(e,t="°C"){if(!yn(e))return null;let n=e.attributes;return Mi(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function Zs(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?en(e,n):Mi(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function Ei(e){let t=e?.attributes||{};return Mi(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function Mi(e,t,n,i,a){let[r,o,s,l]=[t,n,i,a].map(ne);if([r,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(e?.state))return null;let c=d=>Math.min(s,Math.max(o,Number((r+d*l).toFixed(10))));return{value:r,min:o,max:s,step:l,down:c(-1),up:c(1)}}function yn(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function zt(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function At(e,t){e.setAttribute("aria-label",t),e.title=t}function Ci(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function et(e,t){return!!((e?.attributes?.supported_features||0)&t)}function vn(e,t,n){let i=t.entity,a=i?.split(".")[0],r=Qt(t),o=[],s,l,c,d,f,g=()=>ze(s,n,i,{action:"more-info"}),m=(b,v={},w)=>ze(s,n,i,{action:"perform-action",perform_action:`${a}.${b}`,target:{entity_id:i},data:v},w),x=(b,v=t)=>{t=v,s=b,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let w of o)w();e.hidden=![...e.children].some(w=>!w.hidden)};function h(b,v,w,_,A,z){let C=Ci(e);return C.append(J(b)),C.addEventListener("click",_),o.push(()=>{At(C,zt(s,v,w)),C.hidden=z?!z():!1,C.disabled=c||(A?!A():!1)}),C}if(r==="toggle"){let b=Ci(e,"switch");b.setAttribute("role","switch"),b.addEventListener("click",()=>ze(s,n,i,{action:"toggle"})),o.push(()=>{At(b,l?.attributes?.friendly_name||t.name||i),b.setAttribute("aria-checked",String(l?.state==="on")),b.disabled=c})}else if(["number","climate","humidity"].includes(r)){let A=function(S){if(d||!f||f[S]===f.value)return;d={before:f.value,timer:setTimeout(()=>{d=void 0,x(s)},5e3)};let u=f[S];x(s),m(`set_${w}`,{[w]:u})},b=r==="climate",v=r==="humidity",w=b?"temperature":v?"humidity":"value",_=()=>v?"%":b?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{f=v?Ei(l):Zs(l,b,_()),d&&d.before!==f?.value&&(clearTimeout(d.timer),d=void 0)});let z=()=>v?l?.attributes?.humidity!=null:!b||yn(l);h("mdi:minus","Diminuer","Decrease",()=>A("down"),()=>f&&f.down!==f.value&&!d,z);let C=Ci(e);C.addEventListener("click",g),o.push(()=>{C.hidden=!z();let S=f?.value;C.textContent=S==null?"—":!b&&!v?Ve(s,l.state,i)+(_()?" "+_():""):`${Ie(s,10).format(S)}${_()?` ${_()}`:""}`,At(C,`${zt(s,"Détails","Details")} · ${C.textContent}`)}),h("mdi:plus","Augmenter","Increase",()=>A("up"),()=>f&&f.up!==f.value&&!d,z)}else if(r==="cover"){let v=function(w){if(l?.attributes?.assumed_state)return!0;let _=ne(l?.attributes?.current_position);return w?l?.state!=="opening"&&(_===null?l?.state!=="open":_<100):l?.state!=="closing"&&(_===null?l?.state!=="closed":_>0)},b=w=>et(l,w);h("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>v(!0),()=>b(1)),h("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>b(8)),h("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>v(!1),()=>b(2))}else if(r==="media"){let b=()=>Zt(l?.state),v=()=>["off","standby"].includes(l?.state),w=()=>v()?"turn_on":"turn_off",_=h("mdi:power","Marche / arrêt","Power",()=>m(w()),null,()=>!t.hide?.power_button&&et(l,v()?128:256)),A=h("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!v(),()=>!t.hide?.previous_button&&et(l,16)),z=h("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!v(),()=>!t.hide?.next_button&&et(l,32)),C=()=>b()?et(l,1)?"media_pause":"media_stop":"media_play",S=h("mdi:play","Lecture","Play",()=>m(C()),()=>!v(),()=>!t.hide?.play_pause_button&&et(l,b()?4097:16384));o.push(()=>{let k=C(),N={media_pause:"pause",media_stop:"stop",media_play:"play"}[k];S.firstChild.icon=`mdi:${N}`;let L=k==="media_stop"?zt(s,"Arrêter","Stop"):b()?"Pause":zt(s,"Lecture","Play");At(S,L)});let u=h("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!v(),()=>!t.hide?.volume_button&&et(l,8));o.push(()=>{let k=l?.attributes?.is_volume_muted===!0;u.firstChild.icon=k?"mdi:volume-off":"mdi:volume-high",u.setAttribute("aria-pressed",String(k)),k&&At(u,zt(s,"Rétablir le son","Unmute"))});let j=()=>!t.hide?.volume_button&&et(l,1024)&&!et(l,4),y=h("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!v(),j),T=h("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!v(),j);if(t.adaptiveMedia){let k=$a(e,{powerButton:_,previous:A,play:S,next:z,mute:u,down:y,up:T},m);o.push(()=>k.update({active:t.mediaActive,disabled:c||v(),slider:!t.hide?.volume_button&&et(l,4),level:ne(l?.attributes?.volume_level),translate:(N,L)=>zt(s,N,L)}))}else{let k=document.createElement("input");k.type="range",k.min="0",k.max="100",k.step="1",e.append(k),k.addEventListener("change",()=>{m("volume_set",{volume_level:Number(k.value)/100})===!1&&(k.value=String(Math.round((ne(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let N=ne(l?.attributes?.volume_level);k.hidden=t.hide?.volume_button===!0||!et(l,4),k.disabled=c||v()||N===null,k.matches(":active")||(k.value=String(Math.round((N??0)*100))),At(k,"Volume"),k.setAttribute("aria-valuetext",`${k.value} %`)})}}else if(r==="select"){let b=dt(n);e.append(b.el),o.push(()=>b.update(s,i,t.name,c,{...t,show_state:!0}))}return{update:x,dispose(){clearTimeout(d?.timer)}}}function Qs(e,{min:t,max:n,step:i=1,end_value:a}){let r=a==null?n:n+i,o=(r-t)/i,s=Number.isInteger(o)&&o>0&&o<=40?o:20,l=(r-t)/s,c=Math.max(1,Math.round(s/4)),d=Math.round(t/l);return Xe(e,{intervals:s,labels(f){return f===0?t:f===s?a??n:(f+d)%c?null:Number((t+f*l).toPrecision(12))}})}function Da(e,t,n){let{entity:i,min:a,max:r,step:o=1,end_value:s,unit:l=""}=t,c=p("div","range",e),d=p("output","range-value",c),f=t.graduated===!0?Qs(c,t):null;c.classList.toggle("graduated",!!f);let g=f?.input??p("input","range-input",c),m=p("span","range-error",c);m.hidden=!0,m.setAttribute("role","alert"),g.type="range",g.min=a,g.max=s==null?r:r+o,g.step=o;let x,h,b=!1,v;function w(S){let u=S==null?"—":S===s?s:[S,l].filter(j=>j!=="").join(" ");M(d,u),f?f.paint(g.valueAsNumber,u,!0):(c.style.setProperty("--range-fill",(Number(g.value)-a)/(Number(g.max)-a)*100+"%"),g.setAttribute("aria-valuetext",u))}let _=i.split(".")[0],A=(S,u)=>_==="input_text"?S===u:Number(S)===ne(u),z=()=>s!=null&&Number(g.value)>r?s:g.value;function C(S,u=t){t=u,c.style.setProperty("--range-accent",pe(t.color,"")),x=S;let j=x.states?.[i],y=j?.state;if(h!==void 0&&A(h,y)&&(clearTimeout(v),h=void 0),g.disabled=!j||["unknown","unavailable"].includes(y)||h!==void 0,g.setAttribute("aria-label",t.label||j?.attributes?.friendly_name||i),h!==void 0||b)return;let T=y!=null&&y!==""&&Number.isFinite(Number(y));g.value=s!=null&&y===s?g.max:T?Math.min(Number(y),r):a,w(s!=null&&y===s||T?y:null)}g.addEventListener("input",()=>{b=!0,m.hidden=!0,w(z())});for(let S of["blur","pointercancel"])g.addEventListener(S,()=>{b=!1,C(x)});return g.addEventListener("change",()=>{b=!1;let S=z();if(A(S,x.states[i]?.state)){C(x);return}if(ze(x,n,i,{action:"perform-action",perform_action:_+".set_value",target:{entity_id:i},data:{value:_==="input_text"?S:Number(S)}},g)===!1){C(x);return}h=S,g.disabled=!0,v=setTimeout(()=>{h=void 0,M(m,(x.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),m.hidden=!1,C(x)},8e3)}),{update:C,dispose(){clearTimeout(v)}}}var Li=135,wn=36;function St(e,t=wn,n=6){let i=p("div","scale dial-scale",e),a=p("div","ticks dial-ticks",i);a.setAttribute("aria-hidden","true");let r=Array.from({length:t+1},(o,s)=>{let l=p("span","dial-mark",a);return l.style.setProperty("--dial-rotation",String(2*s/t-1)),l.toggleAttribute("data-major",s%n===0),l});return{scale:i,ticks:a,paintDial(o){r.forEach((s,l)=>s.toggleAttribute("data-reached",o!==null&&l/t<=o))}}}var Ct=`
.dial-scale { position:absolute; inset:0; height:auto; margin:0; z-index:1; border-radius:50% }
.dial-ticks { position:absolute; inset:0; pointer-events:none; direction:ltr }
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit {
  position:absolute; inset:0; transform:rotate(calc(var(--dial-rotation,0) * var(--dial-sweep,${Li}deg)));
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
`;var Ni=[[0,"#f2edf8","#b28fce","#74608b","#fdfcff"],[1,"#e8dff3","#aa87c9","#71598a","#fbf9fd"],[4,"#d3bdeb","#956cbd","#694b89","#f8f4fc"],[10,"#a984cd","#8051aa","#663c88","#f3edf9"],[15,"#875bb0","#6c4293","#5d347f","#ede4f6"],[25,"#61348b","#542979","#512676","#e7dcf3"],[50,"#482267","#421f62","#401a5f","#dac7ee"],[100,"#2e1149","#2e104b","#30144a","#c8a9e3"]];function el(e){if(!(e>0))return null;let t=Math.min(100,e),n=Ni.findIndex(([s])=>s>=t),i=Ni[n-1],a=Ni[n],r=100*(t-i[0])/(a[0]-i[0]),o=s=>`color-mix(in srgb, ${i[s]}, ${a[s]} ${r}%)`;return{disc:o(1),marks:o(2),label:o(3),wash:o(4),symbol:t>=12?"#fff":t>=6?"#381557":"#664183"}}function Et(e){return e.fill?.dial===!0&&e.fill.enabled!==!1&&e.compact_mode!=="metrics"&&!e.range&&!e.commands_only&&!e.presence_indicators}function _n(e){return!e.type&&!e.group_name&&e.show_state===!0&&e.show_background===!1&&e.show_icon!==!0&&(!e.icon||e.show_icon===!1)}function Ba(e,t,n){let i=St(t,20,5);e.classList.add("compact-dial");let a;return(r,o)=>{if(e.classList.toggle("dark-dial",o===!0),r!=null&&(n.style.backgroundColor="var(--disc)",n.style.color="var(--symbol)"),a===r)return;a=r,i.paintDial(r>0?r/100:null);let s=el(r);e.style.setProperty("--dial-tint",s?Math.min(42,4+Math.sqrt(r)*4)+"%":"0%");for(let l of["disc","marks","label","wash","symbol"])s?e.style.setProperty("--"+l,s[l]):e.style.removeProperty("--"+l)}}var Va=Ct+`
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
`;var B={fontFamily:'var(--signature-font-family, var(--ha-font-family-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif))',background:"var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",radius:"var(--signature-card-border-radius, 22px)",border:"1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color, #202124) 5%, transparent))",shadow:"var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / 3.5%)))",hoverOpacity:"var(--signature-card-hover-opacity, .03)"};var kn=`
:host { display:block; min-width:0; container-type:inline-size; }
* { box-sizing:border-box; }
:host([hidden]),[hidden] { display:none !important; }
ha-card {
  --radius:${B.radius};
  --inner-radius:max(0px,calc(var(--radius) - 1px));
  --surface:${B.background};
  --command:var(--signature-control-background,color-mix(in srgb,var(--primary-text-color,#202124) 5%,var(--surface)));
  --pill:max(0px,calc(var(--radius) - 10px));
  display:flex; flex-wrap:wrap; align-items:center; gap:4px; position:relative; isolation:isolate;
  min-width:0; min-height:56px; padding:5px 9px; border-radius:var(--radius);
  background:var(--surface); color:var(--primary-text-color,#202124);
  border:${B.border};
  box-shadow:${B.shadow};
  font-family:${B.fontFamily};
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
@media (hover:hover) { .no-hover .main:hover { background:transparent; } ha-card:not(.no-hover) .main:hover { background:color-mix(in srgb,currentColor calc(${B.hoverOpacity}*100%),transparent); } }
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
${kt}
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
`;var Ha=`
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
`,Mt=Ha+`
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
`,Lt=`
:host { display:block; min-width:0; height:100%; container-type:inline-size }
* { box-sizing:border-box }
:host([hidden]),[hidden] { display:none !important }
ha-card {
  --surface:${B.background};
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --tone:var(--accent-override,var(--device-tone,var(--quiet)));
  display:grid; grid-template-rows:1fr auto auto; row-gap:2px; min-height:128px; height:100%;
  padding:7px 7px 1px; border-radius:${B.radius};
  background:var(--surface); color:var(--ink);
  border:${B.border};
  box-shadow:${B.shadow};
  font-family:${B.fontFamily};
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
${Ha}
`;var zn=new WeakMap,An={action:"more-info"},Ua={action:"none"},tl=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function nl(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&tl.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function il(e){let t=Math.round(e);return(t-e===.5&&t%2===1?t-1:t)+" %"}function al(e,t,n=Qt(t)){let{fill:i,entity:a}=t;if(!i||i.enabled===!1||n!=="none"&&n!=="toggle")return null;let r=e.states?.[a],o=ne(r?.state),s=i.reference_entity&&e.states?.[i.reference_entity],l=ne(i.reference_entity?s?.state:i.max),d=(!i.reference_entity||(r?.attributes?.unit_of_measurement??"")===(s?.attributes?.unit_of_measurement??""))&&o!==null&&l>0?100*o/l:null,f=Number.isFinite(d),g=f?Math.min(100,Math.max(0,d)):null,m=o===null||o<=0?i.empty_color:void 0,x;if(i.show_percentage===!0&&t.secondary==null){let h=Math.max(0,ne(i.min_percentage)??0);x=f&&d>=h?il(d):""}return{width:g,text:x,emptyColor:m}}function rl(e,t){if(t.state==null)return Ne(e,t.entity,t.attribute);let n=String(t.state),i=n.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);return{text:n,value:i?i[1].trim():n,unit:i?.[2]||"",numeric:ne(n)!==null||!!i}}function Ka(e,t,n,i,a=!1){e.hidden=!i.text,e.classList.toggle("action",!!i.entity),e.tabIndex=i.entity?0:-1,i.entity&&be(e,t,n,i.entity,{tap_action:An}),gt(e,i.text,a,/\*\*([^*]+)\*\*/g)}function ol(e,t,n,i,a,r,o=!1){let s=n.entity||a.entity;if(n.type==="select"){let w=dt(i);e.append(w.el),w.el.dataset.pinIndex=String(r+1);let _=p("span","sub-detail",w.face);return(A,z)=>{w.el.dataset.classes=z.css_class||"",w.el.style.maxWidth=Number.isFinite(z.width)?z.width+"px":"",w.el.classList.toggle("flat",z.show_background===!1),w.face.classList.toggle("inline-subtitle",!!z.subtitle&&z.subtitle_position==="inline"),_.hidden=!z.subtitle,M(_,z.subtitle),w.el.hidden=!Ge(A,z.visibility,s),w.update(A,s,z.name,!1,z)}}let l=n.type==="mode_badge"&&a.show_icon!==!1,c=n.type==="switch",d=(a.compact_mode==="metrics"||o&&s===a.entity)&&!l&&!c&&!!n.entity&&n.show_state!==!1,f=p("button",l?"mode-badge":c?"switch":"sub",l?t:e);f.dataset.pinIndex=String(r+1);let g=!c&&!l&&n.show_icon!==!1?p("span","sub-icon",f):null,m=c?null:p("span",d?"measurement-label":"caption",f),x=d?p("span","measurement-reading",f):null,h=x&&p("span",null,x),b=x&&p("span","measurement-unit",x);f.classList.toggle("measurement",d);let v=!c&&!l&&n.subtitle!=null?p("span","sub-detail",f):null;return c&&f.setAttribute("role","switch"),(w,_)=>{if(f.hidden=!Ge(w,_.visibility,s),f.hidden)return;let A=w.states?.[s];f.dataset.classes=_.css_class||"",f.style.width=Number.isFinite(_.width)?_.width+"px":"",f.classList.toggle("flat",_.show_background===!1||_.color_thresholds?.background===!1),v&&(v.hidden=!_.subtitle,M(v,_.subtitle));let z=g&&_.show_icon!==!1&&!!(_.icon||_.image||_.illustration||_.show_icon===!0||!_.show_state&&!_.name);g&&(g.hidden=!z);let C=_.name??(_.show_name||l||d?A?.attributes?.friendly_name:"");l&&!_.name&&(C=A?.state==="on"?"Auto":A?.state==="off"?(w.language||"").startsWith("fr")?"Manuel":"Manual":"—");let S=_.show_state??(!z&&!C&&!c),u=_.show_name===!1?"":C,j;if(d){let L=Ne(w,s,_.attribute),F=_.numeric_only&&!L.numeric;j=F?"—":L.text,M(m,u),m.hidden=!u,M(h,F?"—":L.value),M(b,L.unit),b.hidden=!L.unit||F}else j=S?ct(w,s,_):"";let y=[u,j].filter(Boolean).join(" "),T=String(y||C||A?.attributes?.friendly_name||s||"—"),k=ne(_.opacity);if(f.style.opacity=k===null?"":String(Math.max(0,Math.min(1,k))),c?f.style.setProperty("--switch-accent",pe(_.color,"")):f.style.color=pe(_.color,""),f.style.backgroundColor=!c&&(l||_.show_background!==!1)?pe(_.background,""):"",f.style.setProperty("--sub-border",pe(_.border_color,"transparent")),f.setAttribute("aria-label",[T,_.subtitle].filter(Boolean).join(" · ")),f.title=T,m&&!d&&M(m,l?T.charAt(0):y),c&&(f.disabled=!A||["unknown","unavailable"].includes(A.state),f.setAttribute("aria-checked",String(A?.state==="on"||A?.state==="locked")),f.disabled)){let L=(w.language||"").startsWith("fr")?"Indisponible":"Unavailable";f.title=T+" · "+L,f.setAttribute("aria-label",f.title)}z&&(He(g,w,s,_),_.color||_.icon_color||_.color_thresholds?(Je(g,{..._,show_background:!1},w,s),_.color_thresholds&&_.color_thresholds.background!==!1&&_.show_background!==!1&&(f.style.backgroundColor=`color-mix(in srgb, ${g.style.color} 16%, var(--surface))`)):g.hasAttribute("style")&&g.removeAttribute("style"));let N=c||l?{action:"toggle"}:s?An:Ua;be(f,w,i,s,{..._,tap_action:_.tap_action??N})}}function sl(e,t){return Et(e)!==Et(t)||Et(t)&&e.entity!==t.entity||["compact_mode","controls","control_layout","sub_button_layout","sub_buttons_position","sub_button_columns","text_value_size","show_icon","commands_only","presence_indicators","value_style","value_background"].some(n=>e[n]!==t[n])?!0:(e.sub_buttons??[]).some((n,i)=>{let a=t.sub_buttons[i];return Et(t)&&n&&a&&(_n(n)!==_n(a)||n.entity!==a.entity)?!0:n?.type!==a?.type||n?.group_name!==a?.group_name||n?.show_state!==a?.show_state||n?.show_icon!==a?.show_icon})}function ll(e,t,n){let i=p("style"),a=Et(t)&&["none","toggle"].includes(Qt(t));i.textContent=kn+(a?Va:"")+(t.range?.graduated===!0?Mt:"");let r=p("ha-card"),o=t.compact_mode==="metrics";r.classList.toggle("compact-metrics",o),r.classList.toggle("commands-only",t.commands_only===!0),r.classList.toggle("presence-indicators",t.presence_indicators===!0),r.classList.toggle("controls-stacked",t.control_layout==="stacked"),r.classList.toggle("subs-below",t.sub_button_layout==="below"),r.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(r.classList.add("subs-columns"),r.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&r.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(i,r);let s=p("div","gauge",r),l=p("button","main",r),c=p("div","identity",r),d=p("span","icon-box",c),f=p(t.icon_actions?"button":"span","icon",d),g=a&&Ba(r,d,f),m=p("span","words",c),x=p("span","name",m),h=a?p("span","dial-details",m):m,b=p("button","secondary",h),v=t.tap_action?.action??t.tap_action??(t.entity?"more-info":"none");if(o&&["navigate","more-info"].includes(v)){let I=J("mdi:chevron-right");I.className="compact-chevron",c.append(I)}let w=t.value_style==="button_flat",_=(t.value_style==="button"||w)&&!!t.entity,A=t.value_secondary!=null?p("div","value-stack",r):null,z=p(t.entity?"button":"span","value",A??r),C=p("span","reading",z),S=p("span","unit",z),u=A&&p("button","value-detail",A),j=p("div","subs",r),y=p("div","controls",r);t.sub_buttons_position==="end"&&r.append(j);let T=t.range&&Da(r,t.range,e.host);r.classList.toggle("has-range",!!T);let k=vn(y,t,e.host),N=new Map;function L(I){if(!I)return j;if(!N.has(I)){let q=p("div","lane",j);q.dataset.group=I,N.set(I,q)}return N.get(I)}let F=(t.sub_buttons??[]).map((I,q)=>{if(!I)return;let X=a&&_n(I);return ol(X?h:L(I.group_name),d,I,e.host,t,q,X)});a&&h.append(b);let W,ge={root:e,config:t,rawConfig:n,card:r,update:ee,dispose(){k.dispose(),T?.dispose()}};function ee(I,q){ge.config=q;let X=Ce(q),oe=q.entity,Y=I.states?.[oe],xe=Qt(q),me=q.compact_mode==="value",ie=q.name??Y?.attributes?.friendly_name??oe??"—",O=!!oe||[q.tap_action,q.hold_action,q.double_tap_action].some(Boolean),V=q.tap_action??(oe?An:Ua);l.hidden=!O||q.presence_indicators===!0,l.setAttribute("aria-label",String(ie)),be(l,I,e.host,oe,{...q,tap_action:V});let K=al(I,q,xe);r.style.setProperty("--accent",pe(K?.emptyColor||q.color)),r.dataset.controlKind=xe,r.classList.toggle("no-hover",q.hover===!1),r.classList.toggle("tinted",String(q.color_background).toLowerCase()==="true"),r.style.borderColor=pe(q.border_color,"");let fe=ne(q.flat_button_padding);if(fe!==null&&r.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,fe))}px`),s.hidden=a||K?.width==null,s.hidden||r.style.setProperty("--fill",`${K.width}%`),x.hidden=q.show_name===!1,x.classList.toggle("two-lines",q.name_lines===2||!me),M(x,String(ie)),z.hidden=!me||q.show_state===!1||["number","climate","humidity"].includes(xe)||!oe&&q.state==null,A&&(A.hidden=z.hidden),!z.hidden){let E=rl(I,q);z.classList.toggle("button",_),z.classList.toggle("flat",w||q.value_background===!1),z.classList.toggle("textual",!E.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(E.value)),oe&&(be(z,I,e.host,oe,{tap_action:An}),z.setAttribute("aria-label",`${ie} · ${E.text}`)),M(C,E.value),M(S,E.unit),S.hidden=!E.unit,A&&Ka(u,I,e.host,Ze(I,q.value_secondary,oe))}let de=Ze(I,q.secondary,oe);K?.text!=null?de.text=K.text:q.secondary==null&&!me&&q.show_state!==!1&&(oe||q.state!=null)&&(de.text=xe==="media"&&Y?.attributes?.media_title?[Y.attributes.media_title,Y.attributes.media_artist].filter(Boolean).join(" · "):String(q.state??Ne(I,oe,q.attribute).text)),b.classList.toggle("multiline",q.multiline===!0||me&&(q.secondary!=null||K?.text!=null)&&q.multiline!==!1),a&&b.classList.toggle("percentage",K?.text!=null),Ka(b,I,e.host,de,q.secondary_bold);let se=q.show_spool_color?"color":q.secondary_swatch_attribute,Ae=q.show_spool_color?"empty":q.secondary_swatch_empty_attribute,ue=Y?.attributes?.[se];if(q.show_spool_color!==!1&&se&&de.text&&!["unknown","unavailable"].includes(Y?.state)&&Y?.attributes?.[Ae]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(ue)&&!(ue.length===9&&ue.endsWith("00"))){let E=p("span","secondary-swatch");E.style.backgroundColor=ue.slice(0,7),b.querySelector(".secondary-swatch")?.remove(),b.prepend(E)}else b.querySelector(".secondary-swatch")?.remove();c.hidden=!!q.commands_only||q.presence_indicators===!0,q.icon_actions&&(f.setAttribute("aria-label",q.icon_actions.label||ie),be(f,I,e.host,oe,q.icon_actions)),He(f,I,oe,q);let we=q.icon_rgb&&wt(Y),je=we?"rgb("+we.join(", ")+")":K?.emptyColor;Je(f,je?{...q,color:je,icon_color:je}:nl(q,Y,xe),I,oe),f.style.stroke=we&&ui(we)?"var(--primary-text-color)":"",f.style.strokeWidth=f.style.stroke?"1.5px":"",a&&g(K?.width,I.themes?.darkMode),f.hidden=q.show_icon===!1,W?.remove(),W=Ee(I,q,X),W?(d.append(W),d.style.minWidth=f.hidden?"16px":""):d.style.minWidth="",d.hidden=f.hidden&&!W,F.forEach((E,P)=>E?.(I,q.sub_buttons[P]));for(let E of N.values())E.hidden=![...E.children].some(P=>!P.hidden);j.hidden=![...j.children].some(E=>!E.hidden),T?.update(I,q.range),k.update(I,q),Fe(r,I,q,X),q.commands_only&&ht(ge,!j.hidden||e.host.editMode||e.host.preview)}return ge}function Sn(e,t,n,i=t){let a=zn.get(e);if(!a||a.rawConfig!==i||a.card.parentNode!==e||a.config!==t&&sl(a.config,t)){let r=a?.ownsHidden;a?.dispose(),a=ll(e,t,i),a.ownsHidden=r,zn.set(e,a),r&&!t.commands_only&&ht(a,!0)}a.update(n,t)}function Cn(e){let t=zn.get(e);t&&ht(t,!0),t?.dispose(),zn.delete(e)}function En(e,t,n,i){let a=typeof i=="string"?i:i?.action,r=p("span","mode-badge",t),o=a&&a!=="none"?p("button","mode-toggle",e):null;return r.setAttribute("role","img"),o&&r.setAttribute("aria-hidden","true"),(s,l,c,d=!1)=>{let f=l.mode_badge,g=String(f?.state??s.states?.[l.automation_entity]?.state??"").trim().toLowerCase(),m=g==="on"||g==="auto",x=["off","manuel","manual"].includes(g);if(r.hidden=!m&&!x||d&&!f,o&&(o.hidden=r.hidden),r.hidden)return;let h=m?c?"Automatique":"Automatic":c?"Manuel":"Manual";if(r.dataset.auto=String(m),M(r,m?"A":"M"),r.setAttribute("aria-label",h),o){let b=c?"Basculer le mode":"Switch mode";o.setAttribute("aria-label",`${h} · ${b}`),o.title=o.getAttribute("aria-label"),be(o,s,n,l.automation_entity||l.entity,{tap_action:i})}}}var cl=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],Xa=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),Ja=new Map([...Xa.keys()].map((e,t)=>[e,t])),Ga=e=>Ja.get(e.toLowerCase())??Ja.size;function dl(e){return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.trim()))].sort((t,n)=>Ga(t)-Ga(n)):[]}function Ya(e,t,n){let i=p("div","climate-footer",e),a=p("div","hvac-modes",i);a.setAttribute("role","group");let r=cl.map(([T,k,N,L])=>{let F=p("button","hvac-mode-button",a);F.dataset.mode=T,F.append(J(L));let W=p("span",null,F);return F.addEventListener("click",()=>j("hvac_mode",T,F)),{mode:T,fr:k,en:N,button:F,label:W}}),o=p("div","fan-footer",i);o.setAttribute("role","group");let s=p("span","fan-label",o);s.append(J("mdi:fan"));let l=p("span",null,s),c=p("div","fan-stepper",o),d=p("button","fan-step",c);d.append(J("mdi:minus"));let f=p("output","fan-level",c),g=p("span","fan-value",f),m=p("span","fan-bars",f);m.setAttribute("aria-hidden","true");let x=Array.from({length:3},()=>p("span",null,m)),h=p("button","fan-step",c);h.append(J("mdi:plus"));let b,v,w,_,A,z,C,S=T=>T==="hvac_mode"?v?.state:v?.attributes?.fan_mode;function u(){clearTimeout(C),z=void 0}function j(T,k,N){let L=S(T);if(N.disabled||!k||k===L||z)return;z={key:T,previous:L},C=setTimeout(()=>{u(),y()},5e3),ze(b,t,n,{action:"perform-action",perform_action:`climate.set_${T}`,target:{entity_id:n},data:{[T]:k}},N)===!1&&u(),y()}function y(){let T=S("hvac_mode"),k=v?.attributes?.hvac_modes;a.setAttribute("aria-label",_?"Mode de la climatisation":"HVAC mode");for(let{mode:q,fr:X,en:oe,button:Y,label:xe}of r)Y.hidden=!Array.isArray(k)||!k.includes(q),Y.disabled=!w||!!z||Y.hidden,Y.setAttribute("aria-pressed",String(T===q)),M(xe,_?X:oe);a.hidden=r.every(({button:q})=>q.hidden);let N=_?"Ventilation":"Fan speed",L=S("fan_mode"),F=A.indexOf(L),W=Xa.get(String(L).toLowerCase()),ge=A.filter(q=>q.toLowerCase()!=="auto"),ee=Math.round((ge.indexOf(L)+1)/Math.max(1,ge.length)*x.length),I=!w||T==="off"||!!z;o.hidden=!A.length,o.setAttribute("aria-label",N),o.toggleAttribute("data-disabled",!w||T==="off"),M(l,N),M(g,w?W?.[_?0:1]??L??"—":"—"),x.forEach((q,X)=>q.toggleAttribute("data-filled",w&&X<ee)),d.setAttribute("aria-label",_?"Réduire la ventilation":"Decrease fan speed"),h.setAttribute("aria-label",_?"Augmenter la ventilation":"Increase fan speed"),d.disabled=I||F<=0,h.disabled=I||F>=A.length-1,i.hidden=a.hidden&&o.hidden}return d.addEventListener("click",()=>j("fan_mode",A[A.indexOf(S("fan_mode"))-1],d)),h.addEventListener("click",()=>j("fan_mode",A[A.indexOf(S("fan_mode"))+1],h)),{update(T,k,N,L){b=T,v=k,w=N,_=L,A=dl(v?.attributes?.fan_modes),z&&(!w||S(z.key)!==z.previous)&&u(),y()},dispose:u}}var Za=(e,t)=>Math.max(-t,Math.min(t,e)),Qa=e=>Array.from({length:wn+1},(t,n)=>{let i=2*Math.PI*n/wn;return`${50+e*Math.cos(i)}% ${50+e*Math.sin(i)}%`}),ul=`polygon(evenodd,${[...Qa(50),...Qa(27.5)].join(",")})`;function er(e,t){let n=p("div","dial-meter",e),i=p("div","dial-face",n),{scale:a,ticks:r,paintDial:o}=St(i),s=p("span","dial-orbit",r);p("span","dial-knob",s);let l=p("input","ruler dial-input",a);l.type="range";let c=p("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=ul,c.addEventListener("click",x=>x.stopPropagation());let d;function f(){let x=d?.id;d=void 0,x!=null&&c.hasPointerCapture(x)&&c.releasePointerCapture(x)}function g(x){let h=i.getBoundingClientRect(),b=x.clientX-h.left-h.width/2,v=x.clientY-h.top-h.height/2;return{angle:Math.atan2(b,-v)*180/Math.PI,distance:Math.hypot(b,v)/(h.width/2)}}function m(){let x=Number(l.min),h=Number(l.max),{rotation:b,sweep:v}=d;l.valueAsNumber=x+(b+v)/(2*v)*(h-x),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",x=>{if(l.disabled||!x.isPrimary||x.button!==0)return;let{angle:h,distance:b}=g(x);if(b<.55||b>1.16)return;let v=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||Li;Math.abs(h)>v+6||(x.preventDefault(),l.focus({preventScroll:!0}),c.setPointerCapture(x.pointerId),d={id:x.pointerId,angle:h,sweep:v,rotation:Za(h,v)},m())}),c.addEventListener("pointermove",x=>{if(l.disabled||d?.id!==x.pointerId)return;let{angle:h,distance:b}=g(x);if(b<.35)return;let v=(h-d.angle+540)%360-180;d.rotation=Za(d.rotation+v,d.sweep),d.angle=h,m()}),c.addEventListener("pointerup",x=>{d?.id===x.pointerId&&(f(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",f);for(let x of["pointercancel","lostpointercapture"])c.addEventListener(x,h=>{d?.id===h.pointerId&&(f(),t())});return{face:i,scale:a,input:l,setBounds(x,h,b){f(),l.min=String(x),l.max=String(h),l.step=String(b)},paint(x,h,b){b||(l.value=String(x));let v=Number(l.min),w=Number(l.max),_=Math.max(0,Math.min(1,(x-v)/(w-v)));s.style.setProperty("--dial-rotation",String(2*_-1)),o(_),l.setAttribute("aria-valuetext",h)}}}var Pi=`
:host { display:block; min-width:0; container-type:inline-size }
:host([hidden]),[hidden] { display:none !important }
* { box-sizing:border-box }
ha-card {
  --surface:${B.background}; --ink:var(--primary-text-color,light-dark(#202124,#e8ebee));
  --quiet:var(--secondary-text-color,light-dark(#60636b,#acb5bf));
  --control:var(--signature-control-background,color-mix(in srgb,var(--ink) 5%,var(--surface)));
  --line:var(--signature-divider-color,color-mix(in srgb,var(--ink) 8%,transparent));
  --radius:var(--signature-control-border-radius,14px);
  --emphasis:var(--signature-font-weight-semibold,600);
  --small:var(--signature-caption-font-size,12px);
  --name-size:var(--signature-name-font-size,14px);
  display:block; padding:12px; min-width:0; overflow-wrap:anywhere; color:var(--ink); background:var(--surface);
  border:${B.border}; border-radius:${B.radius}; box-shadow:${B.shadow};
  font:var(--signature-font-weight-normal,400) var(--signature-secondary-font-size,13px)/1.3 ${B.fontFamily};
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
.axis {
  display:flex; position:relative; align-items:center; height:22px; direction:ltr;
  white-space:nowrap; font-size:var(--signature-legend-font-size,11px);
}
.hour { position:absolute; transform:translateX(-50%) }
.hour:first-child { transform:none }
.hour:nth-child(5) { transform:translateX(-100%) }
.now {
  --accent:var(--primary-color,#2681bc);
  position:absolute; left:clamp(2.2em,var(--now),100% - 2.2em); transform:translateX(-50%);
  width:4.4em; text-align:center; line-height:1.75; border-radius:999px; font-weight:var(--emphasis);
  color:color-mix(in srgb,var(--accent) 35%,var(--ink)); background:color-mix(in srgb,var(--accent) 16%,var(--surface));
}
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
.marker {
  position:absolute; top:-2px; bottom:-2px; width:2px; margin-left:-1px; pointer-events:none;
  border-radius:2px; background:color-mix(in srgb,var(--primary-color,#2681bc) 60%,#18304a);
  box-shadow:0 0 0 1px #fff,0 1px 3px #16334833;
}
@media (hover:hover) { .segment.editable:hover { background:color-mix(in srgb,var(--tone) 92%,black) } }
@media (pointer:coarse) {
  .segment.editable { position:relative }
  .segment.editable::before { content:""; position:absolute; inset:-7px 0 }
}
`,tr=`${Pi}

.setpoint { text-align:end; margin-inline:4px }
.title .origin {
  width:fit-content; max-width:100%; overflow-wrap:anywhere; margin-top:3px; padding:2px 9px; border-radius:999px;
  font-weight:var(--emphasis); line-height:1.35;
  color:color-mix(in srgb,var(--tone,var(--quiet)) 27%,var(--ink));
  background:color-mix(in srgb,var(--tone,var(--quiet)) 22%,var(--surface));
  display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;
}
.origin[data-tone=manual] { --tone:var(--pink-color,#c874a9) }
.origin[data-tone=vacances] { --tone:var(--signature-wind-rose-color,#4db6ac) }
.origin[data-tone=window] { --tone:var(--blue-color,#5497cd) }
.setpoint strong { white-space:nowrap; font-size:var(--signature-compact-value-font-size,20px); font-weight:var(--signature-font-weight-medium,500) }
.summary { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); margin:13px 0 12px; padding:10px 0; border-radius:var(--radius); background:var(--control); text-align:center }
.summary > div { display:grid; gap:3px; align-content:start; padding:0 6px }
.next { border-inline-start:1px solid var(--line) }
.notice:not(:empty) { padding:14px 6px 6px; text-align:center; color:var(--quiet) }
.week { --day:45px }
.axis { margin-inline:calc(var(--day) + 8px) 8px }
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
.vacation { display:grid; gap:8px; border-top:1px solid var(--line); padding-top:5px; --tone:var(--signature-wind-rose-color,#4db6ac) }
.vacation .caption { padding-inline:5px }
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
.profile-grid [data-tone=fixed] { grid-column:span 2 }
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
.slot-editor .check input { appearance:none; width:34px; height:20px; padding:3px; border-radius:20px; background:color-mix(in srgb,var(--quiet) 45%,var(--surface)) }
.slot-editor .check input:checked { background:var(--signature-wind-rose-color,#4db6ac) }
.slot-editor .check input::before { content:''; display:block; width:14px; height:14px; background:var(--surface); border-radius:50% }
.slot-editor .check input:checked::before { margin-inline-start:auto }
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
  .title .caption:not(.origin) { display:none }
  .title .origin { padding-inline:7px; font-size:var(--signature-legend-font-size,11px) }
  .slot { gap:6px; padding-inline:6px }
  .week { --day:36px }
}
@container (max-width:319px) {
  .modal .header:has(.origin) > .icon { display:none }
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
`,Mn=`
.schedule-dialog {
  position:fixed; inset:0; margin:auto; padding:0; border:0; background:transparent;
  width:min(520px,calc(100vw - 24px)); max-width:none;
  height:660px; max-height:calc(100dvh - 32px);
  border-radius:var(--signature-card-border-radius,22px); overflow:hidden;
}
.schedule-dialog > signature-schedule { height:100% }
.schedule-dialog::backdrop { background:rgb(0 0 0 / .42) }
`;var Nt="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",nr=Lt+Ct+`
.heading-row:has(.open-schedule) { grid-template-columns:minmax(0,1fr) auto; align-items:center }
.open-schedule {
  width:36px; align-self:stretch; min-height:30px; border-radius:var(--signature-icon-border-radius,10px);
  display:grid; place-items:center; color:var(--quiet); --mdc-icon-size:18px;
}
.open-schedule:active { background:var(--control-surface) }
${Mn}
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
${Nt} { position:relative; isolation:isolate; --mdc-icon-size:16px }
${Nt}::before {
  content:""; position:absolute; inset:0 4px; z-index:-1;
  box-sizing:border-box; max-width:36px; height:32px; margin:auto;
  border-radius:var(--climate-control-radius,9px); background:var(--control-surface);
}
${Nt}:active { background:transparent }
${Nt}:active::before { background:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
${Nt} ha-icon { transform:none }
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
  ${Nt}::before { border:1px solid ButtonText }
}
`;var Re=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],tt={home:["Confort","Comfort"],idle:["Éco","Eco"],night:["Nuit","Night"],away:["Absent","Away"]},nt={...tt,humidite:["Humidité","Humidity"]},ir=e=>e==="humidite"?"temperature_humide":"temperature_"+e,ar=Object.keys(tt).map(ir),ut=86400;function jt(e){if(typeof e!="string")return null;if(!e.trim()||e==="unknown")return{};try{let t=JSON.parse(e);return t&&typeof t=="object"&&!Array.isArray(t)?t:null}catch{return null}}function Ln(e,t,n){let i=e?.[n];return typeof i=="number"&&i>=10&&i<=25&&Number.isInteger(i*2)?i:t[ir(n)]}function Pe(e){if(e==="23:59:59.999999")return ut;let t=/^(\d{1,2}):([0-5]\d)(?::([0-5]\d)(?:\.\d+)?)?$/.exec(e);if(!t)return NaN;let n=Number(t[1])*3600+Number(t[2])*60+Number(t[3]||0);return n<=ut?n:NaN}function Oe(e){let t=n=>String(Math.floor(n)).padStart(2,"0");return t(e/3600)+":"+t(e%3600/60)+(e%60?":"+t(e%60):"")}function Tt(e,t=new Date){let n=new Intl.DateTimeFormat("en-GB",{timeZone:e,weekday:"long",hourCycle:"h23",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(t),i=a=>n.find(r=>r.type===a).value;return{day:Re.indexOf(i("weekday").toLowerCase()),time:Pe([i("hour"),i("minute"),i("second")].join(":"))}}function rt(e){let t=[],n=0;return e.forEach((i,a)=>{let r=Pe(i.from),o=Pe(i.to);if(!(r>=n&&o>r))throw Error("Invalid schedule");r>n&&t.push({start:n,end:r}),t.push({start:r,end:o,index:a,block:i}),n=o}),n<ut&&t.push({start:n,end:ut}),t}function tn(e,t){let n=e[t.day].find(i=>i.start<=t.time&&t.time<i.end);for(let i=0;i<=7;i++){let a=(t.day+i)%7;for(let r of e[a])if(!(!i&&r.start<=t.time)&&(!!r.block!=!!n.block||r.block?.data?.target!==n.block?.data?.target))return{active:n,next:r,day:a,offset:i}}return{active:n}}function Pt(e){if(!e||!Re.some(n=>Array.isArray(e[n])))throw Error("Missing week");let t={};for(let n of Re)t[n]=[...e[n]??[]].sort((i,a)=>Pe(i.from)-Pe(a.from)),rt(t[n]);return t}var qt=e=>Number.isFinite(e)||typeof e=="string"&&e.trim()!=="";function rr(e,t,n,i,a,{link:r=!0,keep:o=!1}={}){if(!qt(a))throw Error("Missing target");let s=e.slice(),l=s[t];if(o&&(!l||n<Pe(l.from)||i>Pe(l.to)))throw Error("Outside slot");if(l&&r&&!o){let d=s[t-1],f=s[t+1];d&&n!==Pe(l.from)&&Pe(d.to)===Pe(l.from)&&(s[t-1]={...d,to:Oe(n)}),f&&i!==Pe(l.to)&&Pe(f.from)===Pe(l.to)&&(s[t+1]={...f,from:Oe(i)})}let c={...l,from:l&&Pe(l.from)===n?l.from:Oe(n),to:l&&Pe(l.to)===i?l.to:Oe(i)};return c.data={...l?.data,target:a},l?s[t]=c:s.push(c),o&&n>Pe(l.from)&&s.push({...l,to:c.from}),o&&i<Pe(l.to)&&s.push({...l,from:c.to}),s.sort((d,f)=>Pe(d.from)-Pe(f.from)),rt(s),s}function Ft(e,t){return e.user?.is_admin===!0&&e.states?.[t]?.attributes?.editable===!0}async function or(e,t){let[n,i]=await Promise.all([e.callWS({type:"config/entity_registry/get",entity_id:t}),e.callWS({type:"schedule/list"})]),a=i.find(r=>r.id&&r.id===n?.unique_id);if(!a||!a.name||n.entity_id!==t||n.platform!=="schedule"||!Re.every(r=>Array.isArray(a[r])))throw Error("Schedule not found");return{source:a,week:Pt(a)}}async function Nn(e,t){if(Ft(e,t))try{return await or(e,t)}catch{}let n=await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0});return{week:Pt(n.response?.[t])}}async function sr(e,t,n,i,a){if(!n||!Ft(e,t))throw Error("Read only");let r=await or(e,t);if(!a())return;if(JSON.stringify(r.source)!==JSON.stringify(n))return{conflict:!0};let{name:o,icon:s}=r.source,l=await e.callWS({type:"schedule/update",schedule_id:n.id,name:o,...s?{icon:s}:{},...Pt(i)});return{source:l,week:Pt(l)}}function Pn(e,t,n,i,a,{focus:r,onSaved:o,onClose:s}={}){let l=p("dialog","schedule-dialog",e);l.setAttribute("aria-label",a);let c=p("signature-schedule",null,l);function d(){l.parentNode&&(l.close(),l.remove(),s?.())}function f(g){c.preview=e.host.preview,c.editMode=e.host.editMode,c.hass=g}return c.closeSchedule=d,c.scheduleFocus=r,c.onWeekSaved=o,c.setConfig({type:"custom:signature-schedule",entity:t.schedule_entity,climate_entity:t.entity,profiles_entity:t.profiles_entity,name:i,pin:t.pin,order_entity:t.order_entity,automation_entity:t.automation_entity,temperature_humide:t.temperature_humide,...Object.fromEntries(ar.map(g=>[g,t[g]]))}),f(n),l.addEventListener("close",d),l.addEventListener("click",g=>{if(g.stopPropagation(),g.target!==l)return;let m=l.getBoundingClientRect();(g.clientX<m.left||g.clientX>m.right||g.clientY<m.top||g.clientY>m.bottom)&&d()}),l.addEventListener("keydown",g=>g.stopPropagation()),l.showModal(),{close:d,update:f}}var jn=new WeakMap,lr=new Set(["unavailable","unknown"]),pl=new Set(["heating","preheating"]);function ml(e,t){let n=p("button","open-schedule",t);n.append(J("mdi:calendar-clock")),n.setAttribute("aria-haspopup","dialog");let i,a,r,o;function s(){i?.close()}return n.addEventListener("click",l=>{l.stopPropagation(),i||(i=Pn(e,a,r,o,n.title,{onClose:()=>{i=void 0}}))}),{close:s,update(l,c,d,f){r&&r.user?.id!==l.user?.id&&s(),r=l,a=c,o=d,n.title=(f?"Ouvrir le planning":"Open schedule")+" · "+o,n.setAttribute("aria-label",n.title),i?.update(r)}}}function fl(e,t,n){let i=e.host,a=t.entity,r=p("style");r.textContent=nr;let o=p("ha-card","thermostat");e.replaceChildren(r,o);let s=p("div","heading-row",o),l=p("button","heading",s),c=p("span","icon-box",l),d=J("mdi:radiator");p("span","icon",c).append(d);let f=En(s,c,i,t.mode_badge?.tap_action),g=t.schedule_entity?ml(e,s):null,m=t.variant==="dial",x=m?p("div","dial-controls",o):o,h=m?er(x,fe):null;o.toggleAttribute("data-dial",m);let b=p("span","name",l),v=m?x:p("div","controls",o),w=p("button","step decrease",v);w.append(J("mdi:minus"));let _=p("div","readings",h?.face??v),A=p("output","setpoint",_),z=p("span","reading",A),C=p("span","unit",A),S=p("span","current",_),u=p("button","step increase",v);u.append(J("mdi:plus"));let j=h??Xe(o),{scale:y,input:T}=j,k=t.climate_controls?Ya(o,i,a):null,N,L,F,W,ge,ee,I,q,X,oe,Y=t.mode_buttons??[],xe=Y.length?p("div","mode-footer",o):null,me=xe&&p("div","mode-controls",xe);me?.setAttribute("role","group");let ie=Y.map((se,Ae)=>{let ue=p("button","mode-button",me);ue.dataset.pinIndex=Ae+1;let we=p("span",null,ue);return ue.addEventListener("click",()=>{ue.disabled||ue.hidden||ue.getAttribute("aria-pressed")==="true"||ze(N,i,a,t.mode_buttons[Ae].tap_action,ue)}),{button:ue,label:we}});function O(){let se=oe??q??F,Ae=se==null?"—":ee(se);M(z,Ae),M(C,se==null?"":W),A.setAttribute("aria-label",se==null?"—":`${Ae} ${W}`);let ue=q!=null;w.disabled=!L||ue||L.down===L.value,u.disabled=!L||ue||L.up===L.value,y.hidden=!L||L.min===L.max,T.disabled=y.hidden||ue,!y.hidden&&j.paint(se,`${Ae} ${W}`,oe!=null)}function V(){clearTimeout(X),q=void 0}function K(se,Ae){if(oe=void 0,!L||q!=null||!Number.isFinite(se)||se===L.value||se<L.min||se>L.max){O();return}ze(N,i,a,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:a},data:{temperature:se}},Ae)!==!1&&(q=se,X=setTimeout(()=>{V(),O()},5e3)),O()}w.addEventListener("click",()=>K(L?.down,w)),u.addEventListener("click",()=>K(L?.up,u)),T.addEventListener("input",()=>{!L||q!=null||!Number.isFinite(T.valueAsNumber)||(oe=T.valueAsNumber,O())}),T.addEventListener("change",()=>K(T.valueAsNumber,T));function fe(){oe=void 0,O()}T.addEventListener("blur",fe),T.addEventListener("pointercancel",fe);function de(se,Ae){N=se,t=Ae;let ue=N.states?.[a],we=ue?.attributes??{},je=!!ue&&!lr.has(ue.state),P=(N.locale?.language||N.language||"en").startsWith("fr"),$=W;W=N.config?.unit_system?.temperature||"°C",ge=Ie(N,2).format,ee=h&&W==="°C"?Ie(N,2,1).format:ge;let R=L;L=en(ue,W),!L||$!==W||R?.min!==L.min||R?.max!==L.max||R?.step!==L.step?(oe=void 0,V(),L&&j.setBounds(L.min,L.max,L.step)):R.value!==L.value&&V(),F=je&&yn(ue)?ne(we.temperature):null;let H=String(t.name||we.friendly_name||a||"Thermostat");g?.update(N,t,H,P),M(b,H),l.disabled=!a,l.setAttribute("aria-label",H),be(l,N,i,a,{...t,tap_action:t.tap_action??{action:"more-info"}}),T.setAttribute("aria-label",(P?"Consigne":"Setpoint")+" · "+H),w.setAttribute("aria-label",P?"Diminuer la consigne":"Decrease setpoint"),u.setAttribute("aria-label",P?"Augmenter la consigne":"Increase setpoint");let Z=!je||ue.state==="off"?"off":pl.has(we.hvac_action)?"heating":we.hvac_action==="cooling"?"cooling":"idle";o.dataset.state=Z,typeof N.themes?.darkMode=="boolean"&&(o.style.colorScheme=N.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",pe(t.color,"")),d.style.color=pe(t.icon_color,""),d.icon=t.icon||we.icon||(Z==="heating"?"mdi:fire":Z==="cooling"?"mdi:snowflake":"mdi:radiator");let te=je?ne(we.current_temperature):null;if(S.hidden=te==null,te!=null){M(S,`${ge(te)}°`);let ae=P?"Température actuelle":"Current temperature";S.setAttribute("aria-label",`${ae} · ${ge(te)} ${W}`),S.title=S.getAttribute("aria-label")}if(k?.update(N,ue,je,P),me){let ae=N.states?.[t.mode_entity||t.automation_entity||a],he=String(t.mode_state??ae?.state??"").trim(),Q=he!==""&&!lr.has(he);me.setAttribute("aria-label",P?"Mode du thermostat":"Thermostat mode"),ie.forEach(({button:D,label:U},ce)=>{let _e=t.mode_buttons[ce],ve=String(_e.name??"").trim(),ke=String(_e.state??"").trim(),Me=_e.tap_action?.action??_e.tap_action;M(U,ve),D.hidden=!ve||!ke||!Me||Me==="none",D.disabled=!je||!Q,D.setAttribute("aria-pressed",String(je&&Q&&ke===he))}),xe.hidden=ie.every(({button:D})=>D.hidden)}f(N,t,P,!!xe&&!xe.hidden);let le=Ce(t);I?.remove(),I=Ee(N,t,le),I&&c.append(I),Fe(o,N,t,le),O()}return{rawConfig:n,isDial:m,card:o,update:de,dispose(){g?.close(),V(),k?.dispose()}}}function cr(e,t,n,i=t){let a=jn.get(e);(!a||a.rawConfig!==i||a.isDial!==(t.variant==="dial")||a.card.parentNode!==e)&&(a?.dispose(),a=fl(e,t,i),jn.set(e,a)),a.update(n,t)}function dr(e){jn.get(e)?.dispose(),jn.delete(e)}function ji(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(a/2**(8*o))&255);let r=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let b=0;b<16;b++){let v=o+b*4;s[b]=i[v]<<24|i[v+1]<<16|i[v+2]<<8|i[v+3]}for(let b=16;b<64;b++){let v=s[b-15],w=s[b-2],_=r(v,7)^r(v,18)^v>>>3,A=r(w,17)^r(w,19)^w>>>10;s[b]=s[b-16]+_+s[b-7]+A>>>0}let[l,c,d,f,g,m,x,h]=n;for(let b=0;b<64;b++){let v=r(g,6)^r(g,11)^r(g,25),w=g&m^~g&x,_=h+v+w+t[b]+s[b]>>>0,A=r(l,2)^r(l,13)^r(l,22),z=l&c^l&d^c&d,C=A+z>>>0;h=x,x=m,m=g,g=f+_>>>0,f=d,d=c,c=l,l=_+C>>>0}[l,c,d,f,g,m,x,h].forEach((b,v)=>{n[v]=n[v]+b>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var ur=Symbol("signature-reaction-dispatched"),Ti=Symbol("signature-reaction-is-current"),pr=e=>/\{[\{%#]/.test(e);function mr(e,t,n,i,a){let r=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],f=[],g=new Map,m=new Set,x=E=>{let P=Number(E);return Number.isFinite(P)&&P>0?Math.min(P,86400)*1e3:0},h=()=>r.location.pathname+r.location.search+r.location.hash,b=E=>E===!0||E===1||["true","on","yes","1"].includes(String(E).trim().toLowerCase()),v=E=>typeof E=="string"?E.trim()||null:Number.isFinite(E)?E:null,w=(E,P)=>!P||Object.entries(P).every(([$,R])=>R&&typeof R=="object"&&!Array.isArray(R)?w(E?.[$],R):JSON.stringify(E?.[$])===JSON.stringify(R)),_={capture:!0,passive:!0},A=!1,z,C=o.now(),S=!1,u,j,y=!1,T=E=>{let P=E.host,$=P.hass??E.hass,R=P._config??E.config;return P.isConnected&&!P.editMode&&!P.preview&&$?.connection===e&&$?.user?.id===t&&!!$?.user?.is_admin===E.admin&&R?.reactions===E.options},k=()=>{if(j&&T(j))return j;j=void 0;for(let E of c)if(T(E)){j=E;break}return j},N=()=>!A&&!S&&e.connected!==!1&&!!k(),L=(E,P)=>{E.warning!==P&&(E.warning=P,i.console.warn("Signature Reactions [règle "+E.number+"]: "+P))},F=E=>{if(E)try{Promise.resolve(E()).catch(()=>{})}catch{}},W=E=>{l(E.delayTimer),E.delayTimer=void 0,E.generation++;for(let P of[...m])P.entry===E&&P.cancel()},ge=(E,P,$)=>{let R=g.get(E);R||(R={active:!0,callbacks:new Set([$])},g.set(E,R),Promise.resolve(e.subscribeMessage(H=>{if(R.active&&!A)for(let Z of R.callbacks)Z(H)},P)).then(H=>{R.active?R.unsubscribe=H:F(H)}).catch(()=>{if(!(!R.active||A))for(let H of d)H.subscription===E&&L(H,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),R.callbacks.add($)},ee=E=>{E.defaultPrevented||E.detail?.[ur]?.()},I=(E,P,$)=>{let R=k();if(!N()||!R||!E?.action||E.action==="none"||E.action==="navigate"&&!me(E.navigation_path))return;let H={action:"tap",config:{entity:R.config.entity,tap_action:E}},Z=h();H[Ti]=()=>N()&&T(R)&&h()===Z&&(!$||$()),P&&(H[ur]=P),R.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:H}))},q=E=>typeof E=="string"?pr(E):E&&typeof E=="object"&&Object.values(E).some(q),X=async(E,P,$,R)=>{if(!R)return P;let H=!1,Z=E.data,te=async ae=>Array.isArray(ae)?Promise.all(ae.map(te)):ae&&typeof ae=="object"?Object.fromEntries(await Promise.all(Object.entries(ae).map(async([he,Q])=>[he,await te(Q)]))):typeof ae!="string"||!pr(ae)?ae:new Promise(he=>{let Q={active:!0,entry:E};m.add(Q);let D=U=>{Q.active&&(Q.active=!1,l(Q.timer),m.delete(Q),F(Q.unsubscribe),he(U))};Q.cancel=()=>{H=!0,D(void 0)},Q.timer=s(Q.cancel,1e4),Promise.resolve(e.subscribeMessage(U=>{U?.error||!N()||$!==E.generation?Q.cancel():D(U?.result)},{type:"render_template",template:ae,variables:{event:{data:Z},user_id:t},report_errors:!0})).then(U=>{Q.active?Q.unsubscribe=U:F(U)}).catch(Q.cancel)}),le=await te(P);return H?(N()&&$===E.generation&&L(E,"paramètre Jinja invalide ou indisponible ; action annulée."),null):le},oe=()=>{u&&(l(u.timer),u=null)},Y=()=>{for(let E of f)u&&(l(E.idleTimer),E.idleTimer=void 0),!E.idleTimer&&!E.idleFired&&!u&&!A&&(E.idleTimer=s(()=>{if(E.idleTimer=void 0,o.now()<C+E.idleAfter){Y();return}N()&&(E.idleFired=!0,y=!0,O(E,{}))},Math.max(0,C+E.idleAfter-o.now())))},xe=()=>{let E=u;if(!(!E||!N())){if(oe(),!E.expected||h()===E.expected){let P=E.entry.generation;I(E.action,void 0,()=>E.entry.generation===P)}C=o.now(),Y()}},me=E=>{if(typeof E!="string"||!E||!/^(\/|\?|#)/.test(E)||E.startsWith("//"))return null;try{let P=new URL(E,r.location.href);return P.origin===r.location.origin?P.pathname+P.search+P.hash:null}catch{return null}},ie=async E=>{if(!N())return;let{rule:P}=E,$=E.generation,R=await X(E,P.action,$,E.actionTemplate),H=E.returnAfter||P.return_on_false,Z=H&&(P.return_mode==="action"||!!P.return_action),te=Z?await X(E,P.return_action,$,E.returnTemplate):null;if(!N()||$!==E.generation||!R||Z&&!te)return;let le=R.action==="navigate"?me(R.navigation_path):null;if(R.action==="navigate"&&!le){L(E,"destination interne invalide.");return}let ae=H?u?.entry===E?u.origin:h():void 0,he=E.returnAfter,Q=()=>$===E.generation;if(!H){I(R,void 0,Q),C=o.now(),Y();return}let D=!1;I(R,()=>{if(D||!N()||$!==E.generation)return;if(D=!0,!le&&!Z){L(E,"le retour précédent nécessite une action de navigation.");return}let U=Z?te:{action:"navigate",navigation_path:ae,navigation_replace:!0};oe(),u={entry:E,origin:ae,expected:le,action:U,deadline:he?o.now()+he:0},he&&(u.timer=s(xe,he)),C=o.now(),Y()},Q)},O=(E,P)=>{if(!N())return;W(E),E.data=P;let $=E.generation,R=E.delay;R?E.delayTimer=s(()=>{E.generation===$&&ie(E)},R):ie(E)},V=(E,P)=>{if(P?.error){W(E),E.seeded=!1,E.initial=!1,L(E,"template invalide ; aucune action exécutée.");return}let $=E.onChange?v(P?.result):b(P?.result),R=$!==null&&$!==!1,H=E.value,Z=E.seeded,te=E.initial!==!1;E.initial=!1,(R||!E.onChange)&&(E.value=$),E.seeded=!0,N()&&(R&&(Z?$!==H:te&&E.rule.fire_on_load===!0)&&O(E,{}),R||(W(E),E.rule.return_on_false&&u?.entry===E&&xe()))},K=()=>{N()&&u?.expected&&h()!==u.expected&&(oe(),C=o.now(),Y())},fe=E=>{if(!(E.isTrusted===!1||!N())&&(C=o.now(),y)){y=!1;for(let P of f)P.idleFired=!1;Y()}},de=()=>{S=!0;for(let E of d)E.seeded=!1,E.initial=!1,W(E)},se=()=>{S=!1;for(let E of d)E.seeded=!1;u?.deadline&&(l(u.timer),u.timer=s(xe,Math.max(0,u.deadline-o.now()))),C=o.now(),Y()},Ae=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],ue={add(E){l(z),c.add(E),we&&E.host.addEventListener("hass-action",ee),u?.deadline&&u.deadline<=o.now()&&(l(u.timer),u.timer=s(xe,0)),u||Y()},remove(E,P){c.delete(E),we&&E.host.removeEventListener("hass-action",ee),j===E&&(j=void 0),c.size||(l(z),P?ue.dispose():z=s(()=>ue.dispose(),2e4))},dispose(){if(!A){A=!0,l(z),oe();for(let E of d)W(E),l(E.idleTimer);for(let E of g.values())E.active=!1,F(E.unsubscribe);for(let E of[...m])E.cancel();if(f.length)for(let E of Ae)r.removeEventListener(E,fe,_);we&&(r.removeEventListener("location-changed",K),r.removeEventListener("popstate",K),r.removeEventListener("hashchange",K)),e.removeEventListener?.("disconnected",de),e.removeEventListener?.("ready",se);for(let E of c)E.host.removeEventListener("hass-action",ee);c.clear(),j=void 0,a()}}};for(let E of n){let P=E.trigger==="idle"?x(E.seconds):0,$={rule:E,number:d.length+1,generation:0,seeded:!1,onChange:E.on_change===!0,delay:x(E.delay),returnAfter:x(E.return_after),idleAfter:P,actionTemplate:q(E.action),returnTemplate:q(E.return_action)};d.push($),E.trigger==="idle"&&f.push($)}let we=d.some(E=>E.returnAfter||E.rule.return_on_false),je=!1;if(ue.start=E=>{if(!(A||je)){if(E.hass.user?.id!==t){ue.dispose();return}je=!0;for(let P of d)if(P.rule.trigger!=="idle"){if(P.rule.trigger==="template"){if(typeof P.rule.template!="string"||!P.rule.template.trim())continue;P.subscription="template:"+P.rule.template,ge(P.subscription,{type:"render_template",template:P.rule.template,variables:{user_id:t},report_errors:!0},$=>V(P,$));continue}E.hass.user?.is_admin&&(P.subscription="event:"+P.rule.event_type,ge(P.subscription,{type:"subscribe_events",event_type:P.rule.event_type},$=>{N()&&k()?.hass.user?.is_admin&&w($?.data,P.rule.event_data)&&O(P,$.data||{})}))}}},f.length)for(let E of Ae)r.addEventListener(E,fe,_);return we&&(r.addEventListener("location-changed",K),r.addEventListener("popstate",K),r.addEventListener("hashchange",K)),e.addEventListener?.("disconnected",de),e.addEventListener?.("ready",se),ue}var fr=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),o=r?"Code requis":"PIN required",s=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",o),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(k=>'<button type="button" data-digit="'+k+'">'+k+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let f=d.querySelector("form"),g=d.querySelector("input"),m=d.querySelector(".signature-pin-error"),x=d.querySelector("[data-reveal]"),h=d.querySelector("[data-clear]"),b=[...d.querySelectorAll("[data-digit]")],v=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=o,g.setAttribute("aria-label",s),g.placeholder=s,d.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),h.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),x.setAttribute("aria-label",c),v.setAttribute("aria-label",l),g.inputMode="none",g.readOnly=!0;let w=!1,_=!1,A=!1,z=()=>/^[0-9]+$/.test(g.value),C=()=>{g.disabled=x.disabled=w||_,b.forEach(k=>{k.disabled=w||_}),h.disabled=w||_||!g.value,v.disabled=w||_||!z()},S=()=>{g.type="password",x.setAttribute("aria-pressed","false"),x.setAttribute("aria-label",c)},u=()=>{A||(A=!0,g.value="",S(),d.open&&d.close(),d.remove(),a())},j=k=>{!w&&!_&&!A&&(g.value+=k,C(),g.focus())};b.forEach(k=>k.addEventListener("click",()=>j(k.dataset.digit))),h.addEventListener("click",()=>{g.value="",C(),g.focus()}),g.addEventListener("input",C),x.addEventListener("click",()=>{let k=g.type==="password";g.type=k?"text":"password",x.setAttribute("aria-pressed",String(k)),x.setAttribute("aria-label",k?r?"Masquer le code":"Hide PIN":c),g.focus()}),d.addEventListener("keydown",k=>{if(k.key==="Escape"){k.preventDefault(),k.stopPropagation(),u();return}w||_||k.ctrlKey||k.metaKey||k.altKey||(/^[0-9]$/.test(k.key)?(k.preventDefault(),j(k.key)):["Backspace","Delete"].includes(k.key)?(k.preventDefault(),g.value=k.key==="Delete"?"":g.value.slice(0,-1),C()):k.key==="Enter"&&k.target===g&&(k.preventDefault(),v.disabled||f.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",u);let y=k=>{let{left:N,right:L,top:F,bottom:W}=d.getBoundingClientRect();return k.target===d&&(k.clientX<N||k.clientX>L||k.clientY<F||k.clientY>W)},T=!1;d.addEventListener("pointerdown",k=>{T=y(k)}),d.addEventListener("pointercancel",()=>{T=!1}),d.addEventListener("click",k=>{let N=T&&y(k);T=!1,N&&(k.preventDefault(),k.stopPropagation(),u())}),d.addEventListener("cancel",k=>{k.preventDefault(),u()}),d.addEventListener("close",u),f.addEventListener("submit",async k=>{if(k.preventDefault(),A||w||_||!z()||!f.reportValidity())return;if(!n()){g.value="",m.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,_=!0,C();return}w=!0,m.hidden=!0;let N=g.value;g.value="",S(),C();try{let L=await i(N);if(A)return;L?(m.textContent=L,m.hidden=!1):u()}catch{if(A)return;m.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{w=!1,A||(C(),g.focus())}}),C(),e.append(d);try{d.showModal(),g.focus()}catch{u()}return{dialog:d,dismiss:u}},qi=`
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
`;var Ot=new WeakMap,gr=["hass-action","hass-more-info"];function hr(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function Fi(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var gl=[...new Set([...qi.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function hl(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of gl)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=qi,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function br(e,t,n,i){let{host:a,options:r,user:o}=e,{index:s,available:l}=Fi(a,t);if(!l)return;if(!hr(r,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:d}=hl(a),f=e.hass.language||e.hass.locale?.language||"en",g=f.startsWith("fr"),m=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?ji(String(r.code)):null),x={};return e.pending=x,new Promise((h,b)=>{let v=()=>{let A=Fi(a,t);return Ot.get(a)===e&&e.pending===x&&A.available&&A.index===s&&(!i||i())&&(!a.hass||a.hass.user?.id===o&&a.hass.connection===e.connection)};x.current=v;let _=fr({root:c,lang:f,available:v,onDismiss:()=>{e.pending===x&&(e.pending=void 0),d.remove(),h()},onSubmit:A=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return g?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(ji(A)!==m.toLowerCase())return g?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!v())return g?"Commande expirée.":"Action expired.";try{h(n())}catch(z){b(z)}}});x.dismiss=_.dismiss})}function Oi(e,t,n){let i=Ot.get(e);return i?br(i,t??e,n):n()}function Ii(e){let t=Ot.get(e);if(t){Ot.delete(e),t.pending?.dismiss();for(let n of gr)e.removeEventListener(n,t.intercept,!0)}}function xr(e,t,n){let i=t.pin,a=Ot.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(Ii(e),!i||i.enabled===!1)return;let r=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(r.delete(s))return;let l=s.composedPath()[0],{index:c}=Fi(e,l);if(!hr(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let d=structuredClone(s.detail);if(d&&typeof d=="object")for(let f of Object.getOwnPropertySymbols(s.detail))d[f]=s.detail[f];br(o,l,()=>{let f=new CustomEvent(s.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});r.add(f),l.dispatchEvent(f)},d?.[Ti])},Ot.set(e,o);for(let s of gr)e.addEventListener(s,o.intercept,!0)}var xt=e=>!!e&&!["unknown","unavailable"].includes(e.state),It={manual:["Manuel","Manual"],pending:["En attente","Pending"],window:["Fenêtre ouverte","Window open"],override:["Forçage","Override"],rule:["Règle","Rule"],humidity:nt.humidite,vacation:["Vacances","Vacation"],away:tt.away,night:tt.night,anticipation:["Retour anticipé","Preheating"],schedule:["Planning","Schedule"]};function Tn(e,t){let n=t[e.entity];if(!xt(n))return{};let i=t[e.automation_entity];if(i?.state==="off")return{source:"manual"};if(e.automation_entity&&i?.state!=="on")return{};let a=jt(t[e.order_entity]?.state);if(!a||typeof a.order!="string")return{};if(a.manual===!0)return{source:"manual"};if(a.resume===!0)return{source:"pending"};let r=a.source==="rule"&&typeof a.rule=="string"?a.rule.trim():"";if(a.pending===!0)return r?{source:"pending",name:r}:{source:"pending"};let o=n.attributes?.temperature,s=n.state==="off"?"off":Number.isFinite(o)?n.state+";"+o:"";if(!s||!a.order)return{};if(a.order!==s)return{source:"manual"};let{source:l,profile:c,entity:d}=a,f=l==="override"&&typeof d=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(d)?t[d]?.attributes?.friendly_name:r||void 0;return{source:l,profile:c,name:f}}var bl={manual:"manual",window:"window",humidity:"humidite",vacation:"vacances",night:"night",away:"away",override:"home"};function yr(e,t,n){let{source:i,profile:a,name:r}=Tn(e,t);if(typeof i!="string"||!Object.hasOwn(It,i))return;let o=It[i][n],s=bl[i];if(i==="pending"&&r)return{caption:o+" · "+r,tone:s};if(i==="manual")return{caption:n?"Manual setting":"Réglage manuel",tone:s};if(i==="away"||i==="night")return{caption:n?o+" mode":"Mode "+o,tone:s};if(["schedule","anticipation","override","rule"].includes(i)){if((a==="fixed"||typeof a=="string"&&Object.hasOwn(nt,a))&&(s=a),i==="rule")return{caption:r||o,tone:s};let l=r||(s==="fixed"?n?"Fixed":"Fixe":nt[s]?.[n]);if(l)return{caption:o+" · "+l,tone:s}}return{caption:o,tone:s}}var qn=[...Object.keys(tt),"vacances","avance_h"];function vr(e){let t=e?.avance_h,n=e?.vacances;if(!(!Number.isFinite(n)||n<10||n>25||!Number.isInteger(2*n)))return Number.isFinite(t)&&t>=0&&t<=24&&Number.isInteger(2*t)?t:0}async function wr(e,t){let n;if(!t.length)return new Map;try{n=(await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0})).response}catch{n={},await Promise.all(t.map(async a=>{try{n[a]=(await Nn(e,a)).week}catch{}}))}let i=new Map;for(let a of t)if(n?.[a])try{let r=Pt(n[a]);i.set(a,Re.map(o=>rt(r[o])))}catch{}return i}function ot(e,t,n,i,a){let r=p("button",t,e);return a?(r.setAttribute("aria-label",n),r.title=n,r.append(J("mdi:"+a))):M(r,n),r.onclick=i,r}function $i(e,t,n,i,a=!1){let r=p("div","time-field",e);M(p("span","caption",r),t);let o=p("div","digits",r);function s(f,g,m){o.childElementCount&&M(p("span",null,o),":");let x=p("select",null,o);x.setAttribute("aria-label",t+" · "+f);for(let h=0;h<g;h++)x.add(new Option(String(h).padStart(2,"0"),h));return x.value=m,x}let l=s(i("heures","hours"),a?25:24,Math.floor(n/3600)),c=s(i("minutes","minutes"),60,Math.floor(n%3600/60)),d=n%60?s(i("secondes","seconds"),60,n%60):null;return r.append(J("mdi:clock-outline")),r.onclick=f=>{if(!f.target.closest("select")){l.focus();try{l.showPicker?.()}catch{}}},()=>{for(let f of d?[c,d]:[c])f.disabled=l.value==="24",f.disabled&&(f.value=0);return Number(l.value)*3600+Number(c.value)*60+Number(d?.value||0)}}function Wi(e,t,n=!1){let i=p("label","check",e),a=p("input",null,i);return a.type="checkbox",a.checked=n,M(p("span",null,i),t),a}function _r(e,t){if(e===ut)return t("Journée entière","All day");if(e%60)return Oe(e);let n=e%3600/60;return e<3600?n+" min":Math.floor(e/3600)+" h"+(n?" "+String(n).padStart(2,"0"):"")}var Ri={home:"home-outline",idle:"leaf",night:"weather-night",away:"door-open",fixed:"thermometer",vacances:"beach",avance_h:"clock-start"};function kr(e,t,n,i,a,r,o=!1){let s=o?" · "+t:"",l=p("div","adjust",e),c=ot(l,"decrease",a("Diminuer","Decrease")+s,()=>m(-1),"minus"),d=p("input",null,l);d.type="number",d.inputMode="decimal",d.step=o?i.step:"any",d.min=i.min,d.max=i.max,d.setAttribute("aria-label",t+" ("+i.unit+")"),d.value=n??"";let f=Number.isFinite(i.suggestion);f&&(d.placeholder="—"),M(p("span",null,l),i.unit);let g=ot(l,"increase",a("Augmenter","Increase")+s,()=>m(1),"plus");function m(x){let h=Number.isFinite(d.valueAsNumber)?d.valueAsNumber+x*i.step:i.suggestion??i.min;d.value=Math.max(i.min,Math.min(i.max,Number(h.toFixed(3)))),r()}return()=>{let x=d.valueAsNumber,h=f&&!d.value&&!d.validity.badInput;return c.disabled=h||x<=i.min,g.disabled=x>=i.max,h?null:d.validity.valid?x:NaN}}function Di(e,t,n){for(let i of e.querySelectorAll(".profile-temp")){let a=t(i.parentElement.dataset.tone);M(i,Number.isFinite(a)?n(a):""),i.hidden=!Number.isFinite(a)}}function xl(e,{row:t,t:n,reading:i,temp:a,bounds:r},o){let s=t.block?.data?.target,l=typeof s=="string"&&Object.hasOwn(tt,s),c=t.block?qt(s)?l?s:typeof s=="number"?"fixed":"custom":null:"home",d=c,f=n("Profil","Profile");M(p("strong","profile-heading",e),f);let g=p("div","profile-grid",e);g.setAttribute("role","group"),g.setAttribute("aria-label",f);let m=[];function x(S,u){let j=ot(g,"choice","",()=>{d=S,o()});j.dataset.tone=S,Ri[S]&&j.append(J("mdi:"+Ri[S])),M(p("span","choice-name",j),u);let y=J("mdi:check");return y.className="tick",j.append(y),m.push(j),j}for(let[S,u]of Object.entries(tt)){let j=x(S,n(...u));p("strong","profile-temp",j)}Di(g,i,a);let h=x("fixed",n("Fixe","Fixed")),b=p("strong",null,h),v=s==="humidite"?n("Conserver l’ancien créneau","Keep existing slot"):String(s);c==="custom"&&x("custom",v);let w=p("div","fixed-value",e),_=n("Température fixe","Fixed temperature");M(p("span","caption",w),_);let A=[i(c),r.current,i("home")].find(S=>Number.isFinite(S)&&S>=r.min&&S<=r.max),z=kr(w,_,typeof s=="number"?s:A,r,n,o);return{originalName:l?n(...tt[s]):c==="fixed"?a(s):s==="humidite"?n("le profil existant","existing profile"):s,read(){for(let u of m)u.setAttribute("aria-pressed",String(u.dataset.tone===d));w.hidden=d!=="fixed";let S=z();if(M(b,Number.isFinite(S)?a(S):"—"),d==="fixed"){if(!Number.isFinite(S))throw Error();return S}return d==="custom"?s:d}}}function yl(e,t,n){let{row:i,blocks:a,dayNames:r,day:o,t:s}=t,l=p("div","slot-heading",e);M(p("strong",null,l),r[o]);let c=p("span","caption",l),d=p("div","slot-actions",l),f=p("div","slot-editor",e),g=p("div","times",f),m=$i(g,s("Début","Start"),i.start,s),x=$i(g,s("Fin","End"),i.end,s,!0),h=xl(f,t,n),b=a[i.index-1],v=a[i.index+1],w=b&&Pe(b.to)===i.start,_=v&&Pe(v.from)===i.end,A=w||_?Wi(f,s("Ajuster les créneaux voisins","Adjust adjacent slots"),!0):null,z=Wi(f,""),C=!1;z.oninput=()=>{C=!0};let S=p("div","confirm",e),u="edit",j;function y(T){if(u=T,f.hidden=d.hidden=u!=="edit",S.replaceChildren(),u==="split"){let k=Math.floor((i.start+i.end)/120)*60;j=$i(S,s("Heure de séparation","Split time"),k,s),M(p("div","pending-action",S),s("Les deux créneaux garderont le même profil.","Both slots will keep the same profile."))}u==="delete"&&M(p("strong",null,S),s("Supprimer ce créneau ?","Delete this slot?")),n()}if(i.block){if(qt(i.block.data?.target)&&i.end-i.start>=120){let T=ot(d,"split",s("Diviser le créneau","Split slot"),()=>y("split"),"content-cut");M(p("span",null,T),s("Diviser","Split"))}ot(d,"delete",s("Supprimer le créneau","Delete slot"),()=>y("delete"),"trash-can-outline")}return{back:()=>u==="edit"?t.cancel():y("edit"),read(T){if(M(T,u==="delete"?s("Supprimer","Delete"):u==="split"?s("Diviser","Split"):s("Enregistrer","Save")),T.classList.toggle("danger",u==="delete"),u!=="edit"&&M(c,Oe(i.start)+" – "+Oe(i.end)),u==="delete")return a.filter((X,oe)=>oe!==i.index);if(u==="split"){let X=j();if(!(i.start<X&&X<i.end))throw Error();let oe=a.slice();return oe.splice(i.index,1,{...i.block,to:Oe(X)},{...i.block,from:Oe(X)}),oe}let k=m(),N=x();M(c,i.block?N>k?_r(N-k,s):"—":s("Nouveau créneau","New slot"));let L=h.read(),F=k>i.start,W=N<i.end,ee=i.block&&k>=i.start&&N<=i.end&&k<N&&(F||W)&&qt(i.block.data?.target)&&L!==i.block.data.target,I=w&&k!==i.start||_&&N!==i.end;if(z.parentElement.hidden=!ee,ee){C||(z.checked=!I||F&&W);let X=F&&W?s("avant et après","before and after"):F?s("avant","before"):s("après","after");M(z.nextElementSibling,s("Garder ","Keep ")+h.originalName+" "+X)}let q=ee&&z.checked;return A&&(A.parentElement.hidden=q||!I),L===null?null:rr(a,i.index,k,N,L,{link:!!A?.checked,keep:q})}}}function zr(e,t){let{week:n,day:i,row:a,dayNames:r,t:o,zone:s,preview:l,cancel:c,submit:d}=t,f=p("div","editing",e),g=p("fieldset",null,f),m=n[Re[i]],x,h=c;if(a){g.setAttribute("aria-label",r[i]);let z=yl(g,{...t,blocks:m},A);x=()=>({[Re[i]]:z.read(_)}),h=z.back}else{M(p("legend",null,g),r[i]+" · "+o("Copier la journée","Copy day")),M(p("div","pending-action",g),o("Remplacer les jours sélectionnés","Replace the selected days"));let z=p("div","targets",g),C=Re.map((S,u)=>u!==i&&Wi(z,r[u]));x=()=>Object.fromEntries(Re.filter((S,u)=>C[u]?.checked).map(S=>[S,m]))}let b=t.actions??g,v=p("div","validation",b);v.setAttribute("role","status");let w=p("div","edit-footer",b);ot(w,"cancel",o("Annuler","Cancel"),h);let _=ot(w,"save",o("Enregistrer","Save"),()=>{let z=A();!z||_.disabled||d(z,_,g,v)});function A(){try{let z=x();if(Object.entries(z).some(([k,N])=>!N||N.some(L=>!qt(L.data?.target)&&!n[k].includes(L)))){l(n),_.disabled=!0,M(v,a?z[Re[i]]?o("Attribue un profil au créneau voisin avant de l’ajuster.","Assign a profile to the adjacent slot before adjusting it."):o("Choisis un profil ou une température fixe.","Choose a profile or a fixed temperature."):o("Attribue un profil à chaque créneau avant de copier la journée.","Assign a profile to each slot before copying the day."));return}let C={...n,...z},S=Tt(s),u=k=>rt(k[Re[S.day]]).find(N=>N.start<=S.time&&N.end>S.time).block,j=u(n),y=u(C),T=!!j!=!!y||j?.data?.target!==y?.data?.target;return M(v,T?o("Le créneau actif change. Le chauffage peut repasser en Auto.","The current slot changes. Heating may switch back to Auto."):""),l(C),_.disabled=!Object.keys(z).length||JSON.stringify(C)===JSON.stringify(n),C}catch{l(n),_.disabled=!0,M(v,o("Vérifie les horaires, les chevauchements et la température.","Check the times, overlapping slots and temperature."))}}return g.oninput=g.onchange=A,A(),f}function Ar(e,{data:t,attributes:n,reading:i,t:a,actions:r,cancel:o,submit:s}){let l=p("div","editing",e),c=p("fieldset","profile-editor",l);M(p("legend",null,c),a("Températures des profils","Profile temperatures")),M(p("span","caption",c),a("Pour tous les créneaux de cette pièce.","For every slot in this room."));let d={min:10,max:25,step:.5,unit:"°C"};function f(S,u,j,y,T=d){let k=p("div","profile-row",S);return k.dataset.tone=u,k.append(J("mdi:"+Ri[u])),M(p("strong",null,k),j),kr(k,j,y,T,a,C,!0)}let g=Object.entries(tt).map(([S,u])=>[S,f(c,S,a(...u),i(S))]),m=i("vacances"),x=p("div","vacation",c),h=f(x,"vacances",a("Vacances","Vacation"),m,{...d,suggestion:Math.min(17,i("away")??17)}),b=p("div","vacation-settings",x),v=f(b,"avance_h",a("Anticipation","Lead time"),Number.isFinite(t.avance_h)?t.avance_h:Number.isFinite(m)?0:2,{min:0,max:24,step:.5,unit:"h"}),w=p("span","caption",x),_=p("div","validation",r??c);_.setAttribute("role","status");let A=p("div","edit-footer",r??c);ot(A,"cancel",a("Annuler","Cancel"),o);let z=ot(A,"save",a("Enregistrer","Save"),()=>{let S=C();z.disabled||s(S,z,c,_)});function C(){let S=g.map(([F,W])=>[F,W()]),u={...t,...Object.fromEntries(S)},j=h(),y=Number.isFinite(j);b.hidden=!y;let T;if(y){u.vacances=j,T=v(),(T!==0||Object.hasOwn(t,"avance_h")||!Number.isFinite(m))&&(u.avance_h=T);let F=T===24?"24 h":_r(T*3600,a);M(w,Number.isFinite(T)?T>0?a("Reprise du planning "+F+" avant le retour.","Schedule resumes "+F+" before your return."):a("Aucune anticipation.","No early restart."):"")}else j===null&&Number.isFinite(m)&&(delete u.vacances,delete u.avance_h),M(w,j===null?a("Laissez ce champ vide pour conserver le profil Absent.","Leave blank to keep the Away profile."):"");let k=JSON.stringify(u),N=[...k].length,L=S.some(([,F])=>!Number.isFinite(F))||j!==null&&!y?a("Saisis des températures de 10 à 25 °C par pas de 0,5 °C.","Enter temperatures from 10 to 25 °C in 0.5 °C steps."):y&&!Number.isFinite(T)?a("Choisis de 0 à 24 h par pas de 30 min.","Choose 0 to 24 h in 30-minute steps."):N>(n?.max??255)||N<(n?.min??0)?a("Vérifie la longueur autorisée par l’assistant Texte.","Check the text helper length limits."):"";return M(_,L),z.disabled=!!L||k===JSON.stringify(t),k}return c.oninput=c.onchange=C,C(),l}var On=new WeakMap,Bi=[["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"],["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]],In=e=>e/ut*100+"%",an=e=>{let t=e?.data?.target;return e?typeof t=="number"?"fixed":Object.hasOwn(nt,t)?t:"custom":"gap"},nn=e=>!!e&&!["unknown","unavailable"].includes(e.state),Sr=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function Vi(){let e=p("span","axis"),t=[0,6,12,18,24].map(a=>{let r=p("span","hour",e);return r.style.left=In(a*3600),M(r,a+" h"),r}),n=p("time","now",e);n.setAttribute("aria-current","time");let i=new ResizeObserver(()=>{let{left:a,right:r}=n.getBoundingClientRect();for(let o of t){let s=o.getBoundingClientRect();o.style.visibility=!n.hidden&&s.left<r+5&&s.right>a-5?"hidden":""}});return{axis:e,update(a){n.hidden=a==null,n.hidden||(e.style.setProperty("--now",In(a)),M(n,Oe(a).slice(0,5))),i.disconnect(),i.observe(e)},dispose(){i.disconnect()}}}function Hi(e,t){p("span","marker",e).style.left=In(t)}function Ki(e,t,n,i,a){let r=p("span","segment",e);return r.style.width=In(t.end-t.start),r.dataset.tone=n,r.title=Oe(t.start)+" – "+Oe(t.end)+" · "+i,a&&(r.classList.add("editable"),r.onclick=o=>{o.stopPropagation(),a(t)}),r}function Fn(e,t,n,i,a){let r=p("button","icon-button "+t,e);return r.append(J("mdi:"+n)),r.setAttribute("aria-label",i),r.title=i,r.onclick=a,r}function vl(e,t,n,i){let a=e.host,r=t.entity,o=Sr(i),s=(D,U)=>o?U:D,l=Bi[o],c=i.config?.time_zone,d=i.config?.unit_system?.temperature||"°C",f=Ie(i,2).format,g=D=>f(D)+" "+d,m,x,h=D=>Ln(x,t,D),b=D=>{if(!D)return s("Hors plage","Outside schedule");let U=D.data?.target;if(typeof U=="number")return g(U);if(!Object.hasOwn(nt,U))return String(U??s("Actif","Active"));let ce=h(U);return nt[U][o]+(Number.isFinite(ce)?" · "+g(ce):"")},v,w,_,A,z,C,S,u,j,y,T,k=!!a.scheduleFocus?.profiles,N=a.scheduleFocus?.day,L=p("style");M(L,tr);let F=p("ha-card","schedule");F.classList.toggle("modal",!!a.closeSchedule),e.replaceChildren(L,F);let W=p("div","header",F),ge=J("mdi:calendar-clock");p("span","icon",W).append(ge);let ee=p("div","title",W),I=p("div","name",ee),q=p("div","caption",ee);q.setAttribute("role","status");let X=p("div","setpoint",W),oe=Fn(W,"refresh","refresh",s("Actualiser","Refresh"),Z);oe.hidden=k,a.closeSchedule&&Fn(W,"close","close",s("Fermer","Close"),a.closeSchedule);let Y=a.closeSchedule?p("div","modal-body",F):F,xe=p("div","summary",Y),me=p("div","current",xe),ie=p("div","next",xe),O=p("div","notice",Y);O.setAttribute("role","status");let V=p("div","week",Y),K=Vi();V.append(K.axis);let fe=Re.map((D,U)=>{let ce=p("button","day",V);ce.setAttribute("aria-label",l[U]),ce.onclick=()=>{_=U,H()},M(p("span","weekday",ce),l[U].slice(0,3));let _e=p("span","track",ce);return{button:ce,track:_e}}),de=p("div","detail",Y),se=a.closeSchedule?p("fieldset","modal-actions",F):null;function Ae(D){v=D,w=D&&Re.map(U=>rt(D.week[U]))}function ue(){let D=A!=="slot"||_===y.day;K.update(D?y.time:null),V.querySelector(".marker")?.remove(),D&&Hi(fe[y.day].track,y.time)}function we(D){let U=!A&&P();D.forEach((ce,_e)=>{let{button:ve,track:ke}=fe[_e];ve.setAttribute("aria-pressed",String(_e===_)),ve.disabled=!!A,ve.toggleAttribute("data-today",_e===y.day),ke.replaceChildren();let Me=U?We=>{A||S||!P()||(_=_e,ae(We))}:null;for(let We of ce)Ki(ke,We,an(We.block),b(We.block),Me)}),ue()}function je(D){let{active:U,next:ce,day:_e,offset:ve}=tn(D,y);if(me.replaceChildren(),ie.replaceChildren(),M(p("span","caption",me),s("Prévu maintenant","Scheduled now")),M(p("strong",null,me),b(U.block)),ce){let ke=Oe(ce.start),Me=ve?(ve===1?s("Demain","Tomorrow"):l[_e])+" · "+ke:s("À ","At ")+ke;M(p("span","caption",ie),Me),M(p("strong",null,ie),b(ce.block))}else M(p("span","caption",ie),s("Prochain changement","Next change")),M(p("strong",null,ie),s("Aucun","None"))}let E=()=>!a.preview&&!a.editMode,P=()=>E()&&!!v?.source&&Ft(i,r),$=()=>E()&&d==="°C"&&!!t.profiles_entity&&!!m;function R(D){if(se?.childElementCount&&(se.replaceChildren(),Y.scrollTop=0),de.replaceChildren(),de.hidden)return;let U=P(),ce=$(),_e=p("div","bar",de);if(D){let ve=p("div",null,_e);M(p("strong",null,ve),l[_]),U||M(p("span","caption",ve),s("Créneaux en lecture seule","Read-only time slots"))}if(U||ce){let ve=p("div","day-tools",_e);if(ce){let ke=s("Profils","Profiles"),Me=Fn(ve,"profiles","tune-variant",ke,()=>le());M(p("span",null,Me),ke),Me.disabled=!x}U&&D?.some(ke=>ke.block)&&Fn(ve,"copy","content-copy",s("Copier la journée","Copy day"),()=>ae())}for(let ve of D??[]){let{start:ke,end:Me,block:We}=ve,Te=p(U?"button":"div","slot",de);Te.dataset.tone=an(We),y.day===_&&ke<=y.time&&Me>y.time&&Te.setAttribute("aria-current","time"),p("span","dot",Te),M(p("span","hours",Te),Oe(ke)+" – "+Oe(Me)),M(p("span","profile",Te),b(We)),U&&(Te.append(J(We?"mdi:pencil-outline":"mdi:plus")),Te.onclick=()=>ae(ve))}}function H(D){let U=!A&&_===y?.day;y=Tt(c);let ce=i.states?.[r],_e=i.states?.[t.climate_entity];ge.icon=t.icon||"mdi:calendar-clock",typeof i.themes?.darkMode=="boolean"&&(F.style.colorScheme=i.themes.darkMode?"dark":"light"),M(I,t.name||ce?.attributes?.friendly_name||r||s("Planning","Schedule"));let ve=!k&&!!t.climate_entity&&!!t.order_entity;if(q.classList.toggle("origin",ve),ve){let Te=yr({entity:t.climate_entity,order_entity:t.order_entity,automation_entity:t.automation_entity},i.states??{},o),Ke=Te?.caption||s("Origine indisponible","Source unavailable");M(q,Ke),q.dataset.tone=Te?.tone||"",q.title=s("Origine de la consigne","Setpoint source")+" · "+Ke}else M(q,k?s("Profils de chauffage","Heating profiles"):s("Planning hebdomadaire","Weekly schedule")),delete q.dataset.tone,q.removeAttribute("title");if(X.hidden=!t.climate_entity,!X.hidden){let Te=_e?.attributes?.temperature,Ke=nn(_e)?_e.state==="off"?s("Arrêt","Off"):Number.isFinite(Te)?g(Te):"—":"—";X.replaceChildren(),M(p("span","caption",X),s("Consigne","Setpoint")),M(p("strong",null,X),Ke)}let ke=i.states?.[t.profiles_entity];if(m!==ke&&(m=ke,x=d==="°C"?jt(ke?.state):null,A==="slot"&&Di(de,h,g)),k){V.hidden=xe.hidden=!0,!A&&$()&&x&&le(),M(O,A?"":s("Profils indisponibles","Profiles unavailable"));return}let Me=nn(ce)&&!!v;V.toggleAttribute("data-editing",A==="slot"),V.hidden=!Me||A==="profiles",xe.hidden=!Me,de.hidden=!Me&&!$()&&A!=="profiles",se&&(se.hidden=de.hidden),oe.disabled=S||!!A,M(O,r?nn(ce)?j?s("Lecture impossible. Réessaie avec Actualiser.","Cannot read the schedule. Try refreshing."):v?t.profiles_entity&&!x?s("Profils indisponibles. Valeurs de secours affichées.","Profiles unavailable. Showing fallback values."):"":s("Chargement…","Loading…"):s("Planning indisponible","Schedule unavailable"):s("Choisis une entité de planning.","Select a schedule entity.")),_==null||D?_=Re[N]?N:y.day:U&&(_=y.day);let We=[v,t,_,y.day,Math.floor(y.time/60),P(),$(),ce,ke];if(!(T&&We.every((Te,Ke)=>Te===T[Ke]))){if(T=We,Me&&je(w),A){V.hidden||ue();return}if(D&&Me&&P()){let Te=w[_].find(Ke=>Ke.start===D.start&&Ke.end===D.end&&!!Ke.block==!!D.block&&Ke.block?.data?.target===D.block?.data?.target);if(Te)return ae(Te);M(O,s("Planning modifié depuis l’affichage. Choisis un créneau.","The schedule has changed. Choose a time slot."))}Me&&we(w),R(Me?w[_]:void 0)}}async function Z(){if(k||C||A||S||!nn(i.states?.[r]))return;let D=a.scheduleFocus?.slot;D&&delete a.scheduleFocus.slot,S=!0,j=!1,H();try{Ae(await Nn(i,r))}catch{Ae(void 0),j=!0}finally{S=!1,C||H(D)}}function te(){if(k)return a.closeSchedule();A=!1,T=void 0,H()}function le(){if(!$()||z||!x)return;let D=t.profiles_entity,{state:U,attributes:ce}=m;A="profiles",de.replaceChildren(),k||H();let _e=Ar(de,{data:x,attributes:ce,reading:h,t:s,actions:se,cancel:te,submit:(ve,ke,Me,We)=>Oi(a,ke,async()=>{if(!(z||C||!E()||!ke.isConnected)){if(!$()||t.profiles_entity!==D||i.states?.[D]?.state!==U){M(We,s("Profils modifiés ailleurs. Annule puis rouvre les profils.","Profiles changed elsewhere. Cancel and reopen profiles."));return}z=Me.disabled=!0,se&&(se.disabled=!0);try{await i.callService("input_text","set_value",{entity_id:D,value:ve}),C||te()}catch{C||M(We,s("Enregistrement impossible. Vérifie l’assistant Texte et tes droits.","Cannot save. Check the text helper and permissions."))}finally{z=Me.disabled=!1,se&&(se.disabled=!1)}}})});se?Y.scrollTop=0:_e.scrollIntoView({block:"nearest"})}function ae(D){if(!P()||z||S)return;A=D?"slot":"copy",T=void 0,V.toggleAttribute("data-editing",!!D),oe.disabled=!0,de.replaceChildren();let U=i.states?.[t.climate_entity]?.attributes,ce={unit:d,min:U?.min_temp??(d==="°F"?45:10),max:U?.max_temp??(d==="°F"?95:35),step:U?.target_temp_step>0?Number(U.target_temp_step):d==="°F"?1:.5,current:U?.temperature},_e=zr(de,{week:v.week,day:_,row:D,dayNames:l,t:s,reading:h,temp:g,bounds:ce,zone:c,actions:se,preview:ve=>we(Re.map(ke=>rt(ve[ke]))),cancel:te,submit:(ve,ke,Me,We)=>Oi(a,ke,async()=>{if(z||C||!P()||!ke.isConnected)return;let Te=Jt=>{z=Me.disabled=Jt,se&&(se.disabled=Jt)};Te(!0);let Ke=()=>!C&&P()&&nn(i.states?.[r])&&ke.isConnected;try{let Jt=await sr(i,r,v.source,ve,Ke);if(!Ke())return;if(Jt.conflict){M(We,s("Planning modifié ailleurs. Annule puis actualise avant de réessayer.","Schedule changed elsewhere. Cancel and refresh before retrying."));return}Ae(Jt),a.onWeekSaved?.(w),A=!1,H()}catch{C||M(We,s("Enregistrement impossible. Vérifie le planning et tes droits.","Could not save. Check the schedule and your permissions."))}finally{Te(!1)}})});se?Y.scrollTop=Math.max(0,Y.scrollHeight-Math.max(Y.clientHeight,de.offsetHeight)):_e.scrollIntoView({block:"nearest"})}function he(){C||(document.hidden||H(),u=setTimeout(he,6e4-Date.now()%6e4+25))}function Q(){document.hidden||(H(),Z())}return document.addEventListener("visibilitychange",Q),he(),Z(),{rawConfig:n,lang:o,zone:c,unit:d,user:i.user,update(D,U){let ce=i.states?.[r];if(i=D,t=U,A&&(A==="profiles"?!E():!P())&&(A=!1,T=void 0,k))return a.closeSchedule();H(),ce!==i.states?.[r]&&Z()},dispose(){C=!0,K.dispose(),clearTimeout(u),document.removeEventListener("visibilitychange",Q)}}}function Cr(e,t,n,i=t){let a=On.get(e),r=Sr(n);!a||a.rawConfig!==i||a.lang!==r||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin?(a?.dispose(),On.set(e,vl(e,t,i,n))):a.update(n,t)}function Er(e){On.get(e)?.dispose(),On.delete(e)}var Mr=`${Pi}
${Mn}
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
.reason { display:grid; min-width:0; gap:3px; justify-items:start }
.reason .caption { font-size:var(--signature-legend-font-size,11px); padding-inline-start:5px }
.badge { max-width:100%; overflow-wrap:anywhere; padding:5px 8px; border-radius:10px; font-size:var(--small); font-weight:var(--emphasis); color:color-mix(in srgb,var(--tone,var(--quiet)) 50%,var(--ink)); background:color-mix(in srgb,var(--tone,var(--quiet)) 17%,var(--surface)) }
.badge[data-source=manual] { --tone:var(--pink-color,#c874a9) }
.badge[data-source=override],.badge[data-tone=home] { color:var(--warm) }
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
.program .temperature { position:relative; z-index:1; padding-inline:3px; border-radius:4px; background:inherit }
.matrix { grid-template-columns:minmax(166px,2.4fr) repeat(6,minmax(0,1fr)) 16px; gap:4px }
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
  .matrix { gap:2px; grid-template-columns:154px repeat(6,minmax(0,1fr)) 14px }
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
  .program .segment { overflow:visible }
  .program .temperature { display:none }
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
`;var Wn=new WeakMap,$n={...nt,vacances:It.vacation,avance_h:["Avance","Lead time"],fixed:["Fixe","Fixed"],gap:["Hors plage","Outside schedule"],custom:["Autre","Other"]},wl=["tune-variant","calendar-week","thermometer"],Lr=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function qe(e,t,n){let i=p("span",t,e);return M(i,n),i}function it(e,t,n,i,a){let r=p("button",t,e);return i&&r.setAttribute("aria-label",i),r.dataset.key=n,r.onclick=a,r}function _l(e,t,n,i){let a=e.host,r=Lr(i),o=(P,$)=>r?$:P,s=i.config?.time_zone,l=i.config?.unit_system?.temperature||"°C",c=Bi[r],d=Ie(i,2).format,f=P=>Number.isFinite(P)?d(P)+"°":"—",g=P=>Object.hasOwn($n,P)?$n[P][r]:"—",m=[o("Consignes","Setpoints"),o("Plannings","Schedules"),o("Profils","Profiles")],x=0,h,b=-1,v="home",w,_,A=new Map,z=0,C=!1,S=!1,u,j=p("style");M(j,Mr);let y=p("ha-card","heating");e.replaceChildren(j,y);let T=p("div","header",y);p("span","icon",T).append(J(t.icon||"mdi:radiator"));let N=p("div","title",T),L=p("div","name",N),F=p("div","caption",N),W=it(T,"icon-button","refresh",o("Actualiser","Refresh"),()=>we());W.append(J("mdi:refresh"));let ge=p("div","tabs",T),ee=m.map((P,$)=>{let R=it(ge,"tab","tab"+$,P,()=>{x=$,w=void 0,ue()});return R.append(J("mdi:"+wl[$])),qe(R,"",P),R}),I=p("div","body",y),q=Vi(),X=P=>i.states?.[P],oe=P=>P.name||X(P.entity)?.attributes?.friendly_name||P.entity,Y=()=>a.preview||a.editMode;function xe(P){let $=X(P.entity),R=xt($)?$.attributes:{},H=l==="°C"?jt(X(P.profiles_entity)?.state):null,Z=ce=>ce==="avance_h"?vr(H):l==="°C"?Ln(H,P,ce):void 0,te=xt(X(P.schedule_entity))&&A.get(P.schedule_entity),le=$?.state!=="off"&&["heating","preheating"].includes(R.hvac_action),{source:ae,profile:he,name:Q}=Tn(P,i.states),D=ae==="schedule"&&Object.hasOwn($n,he)?g(he):Object.hasOwn(It,ae)?It[ae][r]:"—",U=ae==="pending"&&Q?D+" · "+Q:Q||D;return{item:P,climate:$,attrs:R,week:te,value:Z,hasProfiles:!!H,heating:le,source:ae,profile:he,rule:D,origin:U,name:oe(P)}}function me(P,$,R=!1,H){if(_||(R?Y()||!P.hasProfiles:!xt(X(P.item.schedule_entity))))return;let Z=P.item.schedule_entity;_=Pn(e,{...P.item,pin:t.pin},i,P.name,P.name+" · "+m[R?2:1],{focus:{day:$,profiles:R,slot:H},onSaved:te=>{S||(A.set(Z,te),C?we():ue())},onClose:()=>{_=void 0}})}function ie(P,$){let R=p("span","identity",P);p("span","disc",R).append(J($.item.icon||"mdi:radiator")),qe(R,"",$.name)}function O(P,$){let R=$?.data?.target;return Number.isFinite(R)?R:Object.hasOwn(nt,R)?P.value(R):void 0}function V(P,$,R,H,Z){let te=p("span","track",P);if(!$.week){M(te,C&&$.item.schedule_entity?"…":"—");return}let le=[],ae=x===1&&!Y()&&Ft(i,$.item.schedule_entity)?he=>me($,R,!1,he):null;for(let he of $.week[R]){let{start:Q,end:D,block:U}=he,ce=an(U);Z.add(ce);let _e=O($,U),ve=Ki(te,he,ce,g(ce)+(_e!=null?" "+f(_e):""),ae);le.push(ve.title),x===1&&D-Q>=3*3600&&_e!=null&&qe(ve,"temperature",f(_e))}te.setAttribute("aria-label",le.join(", ")),te.setAttribute("role","img"),R===H.day&&Hi(te,H.time)}function K(P,$,R){let H=p("div","editor",I),Z=p("div","info",H),te=P.source==="pending"?P.origin:P.rule+(P.origin!==P.rule?" · "+P.origin:"");if(qe(Z,"name",P.name+" · "+te),P.week){let{active:he,next:Q,day:D,offset:U}=tn(P.week,R),ce=_e=>{let ve=O(P,_e.block);return g(an(_e.block))+(ve!=null?" "+f(ve):"")};qe(Z,"caption",o("Planning · ","Schedule · ")+ce(he)+(Q?" → "+(U?c[D]+" ":"")+Oe(Q.start)+" · "+ce(Q):""))}let le=en(P.climate,l);if(Y())return;let ae=p("div","controls",H);if(le&&P.climate.state!=="off"&&P.source!=="window"){let _e=function(ve){let ke=Number((w.value+ve*le.step).toFixed(10));w.value=Math.max(le.min,Math.min(le.max,ke)),M(D,d(w.value)+" "+l),Q.disabled=w.value<=le.min,U.disabled=w.value>=le.max,ce.disabled=w.value===le.value},he=[P.item.entity,le.value,le.min,le.max,le.step].join("/");w.key!==he&&Object.assign(w,{key:he,value:le.value});let Q=it(ae,"step","down",o("Diminuer","Decrease"),()=>_e(-1));Q.append(J("mdi:minus"));let D=p("output","",ae),U=it(ae,"step","up",o("Augmenter","Increase"),()=>_e(1));U.append(J("mdi:plus"));let ce=it(ae,"apply","apply",o("Appliquer","Apply"),()=>{if(Y()||ce.disabled||!ce.isConnected||w?.key!==he)return;let ve=w.value;ze(i,a,P.item.entity,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:P.item.entity},data:{temperature:ve}},ce)});M(ce,o("Appliquer","Apply")),_e(0)}if(P.source==="manual"&&P.item.resume_action){let he=o("Reprendre Auto","Resume auto"),Q=it(ae,"resume","resume"+$,he,()=>{!Y()&&Q.isConnected&&Tn(P.item,i.states).source==="manual"&&ze(i,a,P.item.entity,P.item.resume_action,Q)});M(Q,he)}ae.children.length||ae.remove()}function fe(P,$,R){let H=p("div","row current headings",I);qe(H,"",o("Pièce","Room")),qe(H,"number",o("Mesurée","Actual")),qe(H,"number",o("Consigne","Target")),qe(H,"reason",o("Origine","Source")),H.append(q.axis),q.update($.time),P.forEach((Z,te)=>{let le=w?.index===te,ae=it(I,"row current","room"+te,null,()=>{w=le?void 0:{index:te},ue()});ae.setAttribute("aria-expanded",String(le)),ie(ae,Z),qe(ae,"number measured",f(Z.attrs.current_temperature));let he=qe(ae,"number target",Z.climate?.state==="off"?o("Arrêt","Off"):f(Z.attrs.temperature));if(Z.heating){let ce=p("span","flame",he);ce.setAttribute("role","img"),ce.setAttribute("aria-label",o("En chauffe","Heating")),ce.append(J("mdi:fire"))}let Q=p("span","reason",ae),D=qe(Q,"badge",Z.origin);D.dataset.source=Z.source||"",D.dataset.tone=Z.profile||"";let U=Z.week?O(Z,tn(Z.week,$).active.block):void 0;U!=null&&(Z.climate?.state==="off"||U!==Z.attrs.temperature)&&qe(Q,"caption",o("Prévu · ","Plan · ")+f(U)),V(ae,Z,$.day,$,R),ae.append(J(le?"mdi:chevron-up":"mdi:chevron-right")),le&&K(Z,te,$)})}function de(P,$,R,H,Z,te){let le=p("select",$,P);le.dataset.key=$,le.setAttribute("aria-label",R);for(let[ae,he]of H){let Q=p("option","",le);Q.value=ae,M(Q,he)}le.value=String(Z),le.onchange=()=>{te(le.value),ue()}}function se(P,$,R){let H=p("div","tools",I),Z=o("Toutes les pièces","All rooms");de(H,"room-picker",o("Pièce","Room"),[[-1,Z],...P.map((Q,D)=>[D,Q.name])],b,Q=>{b=Number(Q)});let te=h??$.day,le=P[b];if(le)qe(H,"name",o("Semaine","Week"));else{let Q=p("div","days",H);c.forEach((D,U)=>{let ce=it(Q,"","day"+U,D,()=>{h=U,ue()});M(ce,D.slice(0,3)),ce.setAttribute("aria-pressed",String(te===U))})}let ae=p("div","row program headings",I);qe(ae,"",le?o("Jour","Day"):c[te]),ae.append(q.axis),q.update(le||te===$.day?$.time:null);function he(Q,D){let U=it(I,"row program","line"+D,Q.name+" · "+c[D],()=>me(Q,D));U.dataset.key+="-"+Q.item.entity,U.disabled=!xt(X(Q.item.schedule_entity)),U.setAttribute("aria-haspopup","dialog"),le?qe(U,"name",c[D]):ie(U,Q),V(U,Q,D,$,R),U.disabled||U.append(J("mdi:chevron-right"))}le?c.forEach((Q,D)=>he(le,D)):P.forEach(Q=>he(Q,te))}function Ae(P,$){let R=qn.map(te=>[te,g(te)]);de(I,"profile-picker",o("Profil","Profile"),R,v,te=>{v=te});let H=p("div","row matrix headings",I);qe(H,"",o("Pièce","Room"));let Z=te=>"number"+(te===v?"":" other");for(let te of qn)qe(H,Z(te),g(te));P.forEach((te,le)=>{let ae=it(I,"row matrix","profiles"+le,null,()=>me(te,$.day,!0));ae.disabled=Y()||!te.hasProfiles,ae.disabled||ae.setAttribute("aria-haspopup","dialog"),ie(ae,te);for(let he of qn){let Q=te.value(he),D=qe(ae,Z(he),he==="avance_h"&&Q!=null?d(Q)+" h":f(Q));D.setAttribute("aria-label",g(he)+" "+D.textContent)}ae.disabled||ae.append(J("mdi:chevron-right"))})}function ue(){let P=e.activeElement?.dataset.key,$=Tt(s),R=t.items.map(xe);if(typeof i.themes?.darkMode=="boolean"&&(y.style.colorScheme=i.themes.darkMode?"dark":"light"),M(L,t.name||o("Chauffage","Heating")),M(F,c[$.day]+" · "+Oe($.time).slice(0,5)+" · "+R.filter(Z=>Z.heating).length+o(" en chauffe"," heating")),W.disabled=C,ee.forEach((Z,te)=>Z.setAttribute("aria-pressed",String(x===te))),I.replaceChildren(),!R.length)return M(p("div","empty",I),o("Ajoutez une pièce dans Contenu.","Add a room under Content."));let H=new Set;if([fe,se,Ae][x](R,$,H),H.size){let Z=p("div",x?"legend":"legend today",I);x||qe(Z,"",o("Planning du jour","Today’s schedule"));for(let te of Object.keys($n))if(H.has(te)){let le=p("span","",Z);p("span","dot",le).dataset.tone=te,qe(le,"",g(te))}}P&&!e.activeElement&&Array.from(I.querySelectorAll("[data-key]")).find(Z=>Z.dataset.key===P)?.focus({preventScroll:!0})}async function we(){let P=++z,$=[...new Set(t.items.map(H=>H.schedule_entity).filter(H=>xt(X(H))))];if(C=$.length>0,C||A.clear(),ue(),!C)return;let R=await wr(i,$);S||P!==z||(A=R,C=!1,ue())}function je(){S||(document.hidden||ue(),u=setTimeout(je,6e4-Date.now()%6e4+25))}function E(){document.hidden||we()}return document.addEventListener("visibilitychange",E),we(),u=setTimeout(je,6e4-Date.now()%6e4+25),{rawConfig:n,lang:r,zone:s,unit:l,user:i.user,locale:i.locale,update(P,$){let R=$.items.some((H,Z)=>H.schedule_entity!==t.items[Z]?.schedule_entity||H.schedule_entity&&X(H.schedule_entity)!==P.states?.[H.schedule_entity]);i=P,t=$,_?.update(i),R?we():ue()},dispose(){S=!0,q.dispose(),_?.close(),clearTimeout(u),document.removeEventListener("visibilitychange",E)}}}function Nr(e,t,n,i=t){let a=Wn.get(e);!a||a.rawConfig!==i||a.lang!==Lr(n)||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin||a.locale?.number_format!==n.locale?.number_format?(a?.dispose(),Wn.set(e,_l(e,t,i,n))):a.update(n,t)}function Pr(e){Wn.get(e)?.dispose(),Wn.delete(e)}var jr=Lt+`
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
`;var Rn=new WeakMap,kl=1,zl=2,Al=4,Sl=8,Cl=new Set(["unavailable","unknown"]),Ui={open_cover:{direction:"opening",state:"open",end:100,feature:kl},close_cover:{direction:"closing",state:"closed",end:0,feature:zl}};function El(e){let t=e?.state??"unavailable",n=!!e&&!Cl.has(t),i=e?.attributes,a=ne(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,o=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:o,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(o&Al)}}function Ji(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var Ml={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function Ll(e){let t=p("div","illustrated-cover",e),n=p("div","window-frame",t),i=p("div","window-glass",n);i.setAttribute("aria-hidden","true"),p("span","window-bar",i),p("span","window-slats",i);let a=p("div","scale window-scale",n),r=p("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o)),r.setAttribute("aria-valuetext",s)}}}function Nl(e,t,n){let i=e.host,a=t.entity,r=Ce(n),o=p("style");o.textContent=jr;let s=p("ha-card","cover");e.replaceChildren(o,s);let l=p("div","heading-row",s),c=p("button","heading",l),d=p("span","icon-box",c),f=J("mdi:window-shutter");p("span","icon",d).append(f);let g=En(l,d,i,t.mode_badge?.tap_action),m=p("span","words",c),x=p("span","name",m),h=p("span","subtitle",m),b=t.variant==="illustrated"?Ll(s):null;s.toggleAttribute("data-illustrated",!!b);let v=p("div","controls",s),w=p("button","step",v);w.append(J("mdi:chevron-down"));let _=p("button","position",v),A=p("span","setpoint",_),z=p("span","reading",A),C=p("span","unit",A),S=J("mdi:stop");S.classList.add("stop"),_.append(S);let u=p("button","step",v);u.append(J("mdi:chevron-up"));let j=b??Xe(s),{scale:y,input:T}=j;j.setBounds(0,100,1);let k,N,L,F,W,ge,ee;function I(){let me=ee??W?.position??N.position,ie=me!=null?`${me} %`:Ml[N.state]?.[L?0:1]??"—";if(M(z,me??ie),M(C,me==null?"":"%"),A.toggleAttribute("data-text",me==null),s.toggleAttribute("data-open",me>0||N.moving||N.state==="open"),s.toggleAttribute("data-moving",N.moving),s.toggleAttribute("data-ruler",N.positionControl),b){let V=me??(N.state==="open"?100:N.state==="closed"?0:null);b.frame.toggleAttribute("data-position-known",V!=null),b.frame.style.setProperty("--opening",`${V??100}%`)}u.disabled=!!W||!Ji(N,Ui.open_cover),w.disabled=!!W||!Ji(N,Ui.close_cover);let O=N.moving&&!!(N.features&Sl);S.hidden=!O,_.disabled=!O||W?.service==="stop_cover",_.setAttribute("aria-label",O?`${L?"Arrêter":"Stop"} · ${ie}`:ie),y.hidden=!N.positionControl,T.disabled=y.hidden||!!W,y.hidden||j.paint(me,ie,ee!=null)}function q(){clearTimeout(ge),W=void 0}function X(me,ie,O){ee=void 0,ze(k,i,a,{action:"perform-action",perform_action:`cover.${me}`,target:{entity_id:a},...O==null?{}:{data:{position:O}}},ie)!==!1&&(q(),W={service:me,position:O,before:N},ge=setTimeout(()=>{q(),I()},5e3)),I()}function oe(me,ie){let O=Ui[me];W||!Ji(N,O)||(N.features&O.feature?X(me,ie):X("set_cover_position",ie,O.end))}w.addEventListener("click",()=>oe("close_cover",w)),u.addEventListener("click",()=>oe("open_cover",u)),_.addEventListener("click",()=>{_.disabled||X("stop_cover",_)}),T.addEventListener("input",()=>{T.disabled||!Number.isInteger(T.valueAsNumber)||(ee=T.valueAsNumber,I())}),T.addEventListener("change",()=>{let me=T.valueAsNumber;!T.disabled&&Number.isInteger(me)&&me>=0&&me<=100&&(me!==N.position||N.moving)?X("set_cover_position",T,me):Y()});function Y(){ee=void 0,I()}T.addEventListener("blur",Y),T.addEventListener("pointercancel",Y);function xe(me,ie){k=me;let O=k.states?.[a];if(N=El(O),N.positionControl||(ee=void 0),W){let{service:K,before:fe}=W;(!N.available||N.features!==fe.features||N.state!==fe.state||K!=="stop_cover"&&N.position!==fe.position)&&q()}L=(k.locale?.language||k.language||"").startsWith("fr");let V=String(ie.name||O?.attributes?.friendly_name||a||(L?"Volet":"Cover"));M(x,V),M(h,ie.subtitle),h.hidden=!ie.subtitle,c.disabled=!a,c.setAttribute("aria-label",[V,ie.subtitle].filter(Boolean).join(" · ")),be(c,k,i,a,{...ie,tap_action:ie.tap_action??{action:"more-info"}}),T.setAttribute("aria-label",`Position · ${V}`),w.setAttribute("aria-label",L?"Fermer":"Close"),u.setAttribute("aria-label",L?"Ouvrir":"Open"),typeof k.themes?.darkMode=="boolean"&&(s.style.colorScheme=k.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",pe(ie.color,"")),f.style.color=pe(ie.icon_color,""),f.icon=ie.icon||O?.attributes?.icon||(N.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),g(k,ie,L),F?.remove(),F=Ee(k,ie,r),F&&d.append(F),Fe(s,k,ie,r),I()}return{rawConfig:n,variant:t.variant,card:s,update:xe,dispose:q}}function Tr(e,t,n,i=t){let a=Rn.get(e);(!a||a.rawConfig!==i||a.variant!==t.variant||a.card.parentNode!==e)&&(a?.dispose(),a=Nl(e,t,i),Rn.set(e,a)),a.update(n,t)}function qr(e){Rn.get(e)?.dispose(),Rn.delete(e)}var Fr=Lt+`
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
`;var Bn=new WeakMap,Xi={action:"more-info"},Pl={tap_action:{action:"toggle"},hold_action:Xi},Or=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],Dn=e=>!!e&&!["unknown","unavailable"].includes(e.state),Gi=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function Ir(e){let t=p("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,o)=>{t.disabled=!Dn(r),t.setAttribute("aria-label",o),t.setAttribute("aria-checked",String(r?.state==="on")),be(t,n,i,a,Pl)}}function jl(e,t,n){let i=p("section","light",e),a=p("div","device-row",i),r=p("button","heading",a),o=J("mdi:lightbulb-outline");p("span","icon",r).append(o);let s=p("span","name",r),l=p("div","palette",a),c=Ir(a);l.setAttribute("role","group");let d,f,g=Gi(Or[2][2]);function m(b,v){!Dn(f)||!vt(f)||ze(d,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:b}},v)}let x=Or.map(([b,v,w])=>{let _=p("button","swatch",l),A=Gi(w);return _.style.setProperty("--swatch",A),_.addEventListener("click",()=>m(w,_)),{button:_,hex:A,fr:b,en:v}}),h=p("input","color-picker",p("label","swatch custom-color",l));return h.type="color",h.value=g,h.addEventListener("change",()=>{let b=h.value.slice(1).match(/../g).map(v=>Number.parseInt(v,16));m(b,h),h.value=g}),(b,v)=>{d=b;let w=f;f=d.states?.[n];let _=v?"Lumière":"Light",A=wt(f),z=A&&Gi(A);f!==w&&z&&(g=z,h.value=z);let C=f?.state==="on";i.style.setProperty("--tone",C?z||"var(--yellow-color,#d89a43)":"var(--quiet)"),o.icon=C?"mdi:lightbulb-on":"mdi:lightbulb-outline",M(s,_),be(r,d,t,n,{tap_action:Xi}),c(d,t,n,f,_),l.hidden=!vt(f),l.setAttribute("aria-label",v?"Couleurs de la lumière":"Light colors");for(let{button:S,hex:u,fr:j,en:y}of x)S.disabled=!Dn(f),S.setAttribute("aria-label",v?j:y),S.setAttribute("aria-pressed",String(z===u));h.disabled=!Dn(f),h.setAttribute("aria-label",v?"Choisir une autre couleur":"Choose another color")}}function Tl(e,t){let n=e.host,i=t.entity,a=Ce(t),r=p("style");r.textContent=Fr;let o=p("ha-card","humidifier");e.replaceChildren(r,o);let s=p("div","device-row",o),l=p("button","heading",s),c=p("span","icon-box",l),d=J("mdi:air-humidifier");p("span","icon",c).append(d);let f=p("span","name",l),g=Ir(s),m=p("output","setpoint",o),x=p("span","",m);M(p("span","unit",m),"%");let h=Xe(o),{scale:b,input:v}=h,w=p("div","bounds",o);w.setAttribute("aria-hidden","true");let _=p("span","",w),A=p("span","",w),z=t.light_entity&&jl(o,n,t.light_entity),C,S,u,j,y,T,k,N=ee=>`${T(ee)} %`;function L(){let ee=u??j??S?.value;m.hidden=ee==null,ee!=null&&M(x,T(ee));let I=!!S&&S.min<S.max;b.hidden=w.hidden=!I,v.disabled=!I||j!=null,I&&(M(_,N(S.min)),M(A,N(S.max)),h.paint(ee,N(ee),u!=null))}function F(){clearTimeout(y),j=void 0}v.addEventListener("input",()=>{v.disabled||!Number.isFinite(v.valueAsNumber)||(u=v.valueAsNumber,L())}),v.addEventListener("change",()=>{let ee=v.valueAsNumber;u=void 0,!v.disabled&&Number.isFinite(ee)&&ee!==S.value&&ee>=S.min&&ee<=S.max&&ze(C,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:ee}},v)!==!1&&(j=ee,y=setTimeout(()=>{F(),L()},5e3)),L()});let W=()=>{u=void 0,L()};v.addEventListener("blur",W),v.addEventListener("pointercancel",W);function ge(ee){C=ee;let I=C.states?.[i],X=(C.locale?.language||C.language||"en").startsWith("fr");T=Ie(C,2).format;let oe=t.name||I?.attributes?.friendly_name||i||(X?"Humidificateur":"Humidifier");M(f,oe),l.disabled=!i,be(l,C,n,i,{...t,tap_action:t.tap_action??Xi}),g(C,n,i,I,oe);let Y=X?"Consigne d’humidité":"Target humidity";m.setAttribute("aria-label",Y),v.setAttribute("aria-label",Y),d.icon=t.icon||I?.attributes?.icon||(I?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),o.toggleAttribute("data-on",I?.state==="on"),typeof C.themes?.darkMode=="boolean"&&(o.style.colorScheme=C.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",pe(t.color,"")),d.style.color=pe(t.icon_color,"");let xe=S;S=Ei(I),!S||xe?.min!==S.min||xe?.max!==S.max||xe?.step!==S.step?(u=void 0,F(),S&&h.setBounds(S.min,S.max,S.step)):xe.value!==S.value&&F(),z?.(C,X),k?.remove(),k=Ee(C,t,a),k&&c.append(k),Fe(o,C,t,a),L()}return{config:t,card:o,update:ge,dispose:F}}function $r(e,t,n){let i=Bn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Tl(e,t),Bn.set(e,i)),i.update(n)}function Wr(e){Bn.get(e)?.dispose(),Bn.delete(e)}var $t=`
:host { display:block; min-width:0 }
* { box-sizing:border-box }
:host([hidden]),[hidden] { display:none !important }
ha-card {
  --surface:${B.background};
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --reading-section-gap:9px;
  display:grid; gap:var(--reading-section-gap); min-width:0; padding:13px;
  color:var(--ink); background:var(--surface);
  border:${B.border};
  border-radius:${B.radius};
  box-shadow:${B.shadow};
  font-family:${B.fontFamily};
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
`;function Wt(e,t,n){if(!t.length)return[];let i=p("div","reading-sections",e);return t.map(a=>{let r=p(a.collapsible?"details":"section","reading-section",i),o=a.layout==="tile"&&!a.collapsible&&!!a.name;r.classList.toggle("section-tile",o),r.classList.toggle("section-inline",a.layout==="inline");let s=p(a.collapsible?"summary":"h3","section-title",r),l=p("span","section-caption",s);if(a.icon){let g=p("span","section-icon",l);g.append(J(a.icon)),r.style.setProperty("--section-tone",pe(a.color,"var(--quiet)")),r.classList.add("with-icon"),o&&r.prepend(g)}let c=p("span",null,l);a.collapsible?(s.classList.add("section-summary"),s.append(J("mdi:chevron-right"))):s.hidden=!a.name;let d=p("div","section-items",r),f=a.items.map(g=>{let m=p(g.tap_action||g.entity&&n?"button":"div","section-reading",d),x=p("span","reading-dot",m);x.setAttribute("aria-hidden","true");let h=p("span","reading-name",m),b=p("span","reading-state",m);return g.tap_action&&!g.entity&&(m.classList.add("reading-action"),m.append(J("mdi:chevron-right"))),{row:m,dot:x,name:h,value:b}});return{title:c,rows:f,defaultAction:n,tile:o}})}function ql(e,t){if(t.state!=null)return t.state;if(!t.entity)return"";let n=e.states[t.entity],i=t.attribute?n?.attributes[t.attribute]:n?.state;if(i==null||["unknown","unavailable"].includes(i))return"—";let a=Ne(e,t.entity,t.attribute);return!a.numeric||t.unit==null?a.text:[a.value,t.unit].filter(Boolean).join(" ")}function Rt(e,t,n,i){e.forEach(({title:a,rows:r,defaultAction:o,tile:s},l)=>{let c=t.sections[l];M(a,c.name),r.forEach(({row:d,dot:f,name:g,value:m},x)=>{let h=c.items[x],b=n.states[h.entity],v=h.name??(h.state==null?b?.attributes.friendly_name??h.entity:""),w=ql(n,h);M(g,v),g.hidden=s||!v,M(m,w),m.hidden=w==null||w==="",s&&d.localName==="button"&&d.setAttribute("aria-label",[v||c.name,w].filter(Boolean).join(" · ")),f.hidden=!h.color,h.color&&d.style.setProperty("--reading-tone",pe(h.color,"var(--quiet)")),h.tap_action?be(d,n,i,h.entity,h):h.entity&&o&&be(d,n,i,h.entity,{...h,tap_action:o})})})}var Rr=$t+`
.printer {
  --surface:${B.background};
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
  color:var(--ink); font-family:${B.fontFamily}; font-variant-numeric:tabular-nums; line-height:1.35;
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
  aspect-ratio:16 / 9; border-radius:${B.radius}; background:var(--control);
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
  display:grid; min-width:0; border:${B.border}; border-radius:${B.radius};
  background:var(--surface); box-shadow:${B.shadow}; font-size:var(--signature-caption-font-size,12px);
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
`;function Ye(e,t,n){let i=document.createElementNS("http://www.w3.org/2000/svg",t);for(let[a,r]of Object.entries(n))i.setAttribute(a,r);return e.append(i),i}function Dr(e,t){let n=Ye(e,"svg",{class:"reel",viewBox:"0 0 100 100","aria-hidden":!0,focusable:!1}),i=Ye(n,"defs",{});function a(w,_,A=!1){let z="ams-"+t+"-"+w,C=Ye(i,"linearGradient",{id:z,x2:A?0:1,y2:A?1:0});for(let[S,u,j=1]of _)Ye(C,"stop",{offset:S,"stop-color":u,"stop-opacity":j});return"url(#"+z+")"}let r=a("rim",[[0,"#9398a3"],[.22,"#f8f9fc"],[.6,"#e1e3e9"],[1,"#a5a9b5"]]),o=a("face",[[0,"#fafbff"],[.48,"#d7dae3"],[1,"#b8bdca"]],!0),s=a("shade",[[0,"#0a0c1a",.35],[.13,"white",.08],[.26,"white",.38],[.41,"white",0],[.74,"#121426",.1],[1,"#111324",.48]],!0),l=Ye(i,"pattern",{id:"ams-turns-"+t,width:2.7,height:100,patternUnits:"userSpaceOnUse"});Ye(l,"path",{d:"M1 0V100",stroke:"white","stroke-opacity":.32,"stroke-width":.7}),Ye(l,"path",{d:"M2 0V100",stroke:"black","stroke-opacity":.12,"stroke-width":.6});let c=Ye(n,"g",{transform:"rotate(6 50 50)"}),d=(w,_,A,z)=>Ye(c,"ellipse",{cx:w,cy:49,rx:_,ry:A,fill:z});d(25,17,42,r),d(28,16,41,o);let f=14,g=38,m=w=>`M29 ${49-w}H72V${49+w}H29A${w*.38} ${w} 0 0 1 29 ${49-w}Z`;Ye(c,"path",{d:m(f),fill:r});let x=Ye(c,"g",{class:"winding"}),h=["currentColor","url(#ams-turns-"+t+")",s].map(w=>Ye(x,"path",{fill:w}));Ye(c,"path",{class:"unknown-winding",d:"M36 35V63H53V35Z",fill:"currentColor"}),d(71,18,42,r),d(75,17,41,o);for(let w of[29,33,37]){let _=d(75,w*.395,w,"none");_.setAttribute("stroke","#9096a8"),_.setAttribute("stroke-width","1.2"),_.setAttribute("stroke-dasharray","1.3 2.8"),_.setAttribute("opacity",".55")}d(75,8.5,20,r),d(75.5,7.2,17.5,"#737986"),d(77,5.7,16,s);let b,v;return({percent:w,color:_})=>{if(_!==v&&(n.style.color=_||"var(--quiet)",v=_),w!==b&&(b=w,x.setAttribute("visibility",w>0?"visible":"hidden"),w>0)){let A=Math.sqrt(f**2+(g**2-f**2)*w/100),z=m(A);for(let C of h)C.setAttribute("d",z)}}}var Yi=new WeakMap,Br=new WeakMap,Fl=new Set(["pause","resume","stop"]),Vr=Object.freeze({}),Gr=new Set(["unknown","unavailable","offline"]),Hr={running:["Impression","Printing"],pause:["En pause","Paused"],prepare:["Préparation","Preparing"],slicing:["Tranchage","Slicing"],init:["Initialisation","Starting"],idle:["Au repos","Idle"],finish:["Terminée","Complete"],failed:["Échec","Failed"],canceled:["Arrêtée","Stopped"],offline:["Hors ligne","Offline"],unavailable:["Indisponible","Unavailable"],unknown:["Inconnu","Unknown"]},Zi={printing:"running",paused:"pause",preparing:"prepare",completed:"finish",finished:"finish",cancelled:"canceled",stopped:"canceled",error:"failed"},Ol=[["nozzle_entity","Buse","Nozzle","nozzle_target_entity","mdi:printer-3d-nozzle-outline"],["bed_entity","Plateau","Bed","bed_target_entity","mdi:radiator"],["chamber_entity","Enceinte","Chamber","chamber_target_entity","mdi:cube-outline"]],Il=[["finish","Fin","Finished"],["duration","Durée","Duration"],["weight","Filament prévu","Planned filament"]],Qi=new Set(["running","prepare","slicing","init","pause"]),Kr=/^(?:unknown|unavailable|empty|none|\?)$/i,$l={s:1/60,min:1,h:60,d:1440},Vn={action:"more-info"},Wl={tap_action:Vn},Rl={action:"toggle"},Dt=e=>!!e&&!Gr.has(e.state),rn=e=>!!e&&e!=="none"&&e.action!=="none";function Ue(e,t=""){return p("button",("entity-info "+t).trim(),e)}function on(e,t){let n=e?.[t];if(n?.platform!=="bambu_lab"||!n.device_id)return Vr;let i=Br.get(e);if(!i){i=new Map;for(let[a,r]of Object.entries(e)){let{device_id:o,platform:s,translation_key:l}=r;if(!o||s!=="bambu_lab")continue;let c=a.startsWith("button.")&&Fl.has(l),d=a.startsWith("image.")&&l==="cover_image";!c&&!d||(i.has(o)||i.set(o,{}),i.get(o)[l]??=a)}Br.set(e,i)}return i.get(n.device_id)??Vr}function ea(e,t){let n=ne(e?.state),i=$l[e?.attributes?.unit_of_measurement??"min"];return n===null||n<0||!Number.isFinite(i)?null:Xr(Math.round(n*i),t)}function Xr(e,t){let n=Math.floor(e/60),i=new Intl.NumberFormat(t),a=e%60;return[n&&i.format(n)+" h",(a||!n)&&i.format(a)+" min"].filter(Boolean).join(" ")}function Yr(e,t,n){let i=e?.state;if(/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(i))return i;let a=Date.parse(i);if(!Number.isFinite(a))return null;let r=t.locale?.time_zone==="local"?void 0:t.config?.time_zone,o=t.locale?.time_format,s=o==="12"?!0:o==="24"?!1:void 0;return new Intl.DateTimeFormat(n,{hour:s===!1?"2-digit":"numeric",minute:"2-digit",timeZone:r,hour12:s}).format(a)}function Ur(e){let t=e?.state;return/^\d{4}-\d{2}-\d{2}[T ]/.test(t)?Date.parse(t):NaN}function Dl(e){let t=String(e??"").trim(),n=t.split(/_\d+(?:[.,]\d+)?-\d+(?:[.,]\d+)?mm_/i);if(n.length!==2)return t;let[i,a]=n.map(o=>o.replaceAll("_"," ").trim()),r=a.split(" ")[0];return r&&i.toLowerCase().startsWith(r.toLowerCase()+" ")?a.replace(" - "," · "):t}function Bl(e){let t=e?.attributes;if(!Dt(e))return{kind:"unavailable"};if(t?.empty===!0||e.state.toLowerCase()==="empty")return{kind:"empty"};let n=t?.color,i=/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(n)&&!(n.length===9&&n.endsWith("00"))?n.slice(0,7):null,a=[t?.name,e.state,t?.type].find(g=>typeof g=="string"&&g.trim()&&!Kr.test(g.trim()))?.trim()??"?",r=typeof t?.color_name=="string"?t.color_name.trim():"",o=t?.unknown===!0?"?":r&&!Kr.test(r)&&!a.toLowerCase().includes(r.toLowerCase())?a+" · "+r:a,s=ne(t?.remain),l=t?.remain_enabled!==!1&&s!==null&&s>=0&&s<=100?s:null,c=ne(t?.remaining_weight_g),d=ne(t?.tray_weight),f=c!==null&&c>=0?c:l!==null&&d>0?d*(l/100):null;return{kind:"spool",material:o,color:i,active:t?.active===!0,percent:l,weight:f}}function Vl(e){let t=p("span","device-icon",e),n=J("mdi:printer-3d");t.append(n);let i=Ue(t,"model-preview"),a=p("img","",i);a.alt="",a.decoding="async",a.referrerPolicy="no-referrer";let r;function o(s){i.hidden=!s,n.hidden=s}return o(!1),a.addEventListener("load",()=>o(!!r)),a.addEventListener("error",()=>o(!1)),{icon:n,update(s,l,c,d){let f=Dt(s)?ft(s.attributes?.entity_picture):null,g=f?new URL(f):null;g?.origin===location.origin&&g.pathname.startsWith("/api/image_proxy/")&&g.searchParams.set("state",s.state);let m=g?.href;r!==m&&(r=m,o(!1),r?a.src=r:a.removeAttribute("src"));let x=c?"Agrandir l’image du modèle":"Enlarge model image";i.title!==x&&(i.title=x,i.setAttribute("aria-label",x)),d(i,l)}}}function Hl(e,t,n){let i=p("div","camera-frame",t),a=p("button","camera",i),r=p("img","",a);r.alt="",r.decoding="async",r.referrerPolicy="no-referrer";let o=p("span","camera-empty",a);o.append(J("mdi:video-off-outline"));let s=p("span","",o),l=p("div","camera-tools",i),c=p("span","camera-zoom",l);c.setAttribute("aria-hidden","true"),c.append(J("mdi:arrow-expand"));let d=p("span","",c),f,g,m,x,h=!1,b=!1;function v(){M(s,!f||h?x?"Caméra indisponible":"Camera unavailable":x?"Chargement de la caméra…":"Loading camera…")}function w(){if(!f||!b||document.visibilityState==="hidden")return;let z=new URL(f);z.pathname.startsWith("/api/camera_proxy/")&&z.origin===location.origin&&z.searchParams.set("_",Date.now()),r.src=z.href}function _(){clearInterval(g),g=void 0}function A(){_(),w(),b&&f&&n.startsWith("camera.")&&(g=setInterval(w,1e4))}return r.addEventListener("load",()=>{r.hidden=!1,o.hidden=!0}),r.addEventListener("error",()=>{h=!0,r.hidden=!0,o.hidden=!1,v()}),r.hidden=!0,{tools:l,connect(){m||b||(globalThis.IntersectionObserver?(m=new IntersectionObserver(([z])=>{!m||b===z.isIntersecting||(b=z.isIntersecting,A())}),m.observe(a)):(b=!0,A()))},disconnect(){m?.disconnect(),m=void 0,b=!1,_()},update(z,C){x=C;let S=z.states?.[n],u=Dt(S)?ft(S.attributes?.entity_picture):null;f!==u&&(f=u,h=!1,f||(r.removeAttribute("src"),r.hidden=!0,o.hidden=!1),A()),a.disabled=!S;let j=x?"Agrandir la caméra":"Enlarge camera";a.setAttribute("aria-label",j),M(d,x?"Agrandir":"Enlarge"),v(),be(a,z,e,n,{tap_action:Vn})}}}function Kl(e,t,n){let i=p(n?"ha-card":"section","ams",e),a=p("header","ams-header",i);p("h3","",a).append(J(n?"mdi:record-circle-outline":"mdi:printer-3d-nozzle-outline"),"AMS");let o=Ue(a,"humidity");n&&o.append(J("mdi:water-outline"));let s=p("span","",o),l=p("ul","spools",i);n&&l.style.setProperty("--trays",Math.min(4,t.length));let c=t.map((d,f)=>{let g=p("li","spool",l),m=Ue(g,"spool-info"),x=p("span","spool-heading",m),h=n?null:p("span","swatch",x);h?.setAttribute("aria-hidden","true"),M(p("span","slot",x),`A${f+1}`);let b=n?Dr(x,f):null,v=p("strong","material",x),w=n?p("span","color-name",x):null,_=p("span","spool-amounts",m),A=p("strong","spool-percent",_),z=p("span","spool-weight",_);return{id:d,row:g,button:m,swatch:h,paintSpool:b,material:v,colorName:w,amounts:_,percent:A,weight:z}});return{humidity:o,humidityText:s,rows:c}}function Jr(e,t,n,i,a,r=!1){let o=p("div",r?"layer":"temperature",e),s=Ue(o,"label");s.tabIndex=-1;let l=p("div","measure-value",o),c=t?Ue(l,"measured"):p("span","measured",l),d=p("span","",c),f=p("small","",c),g=n?Ue(l,r?"total":"target"):null,m=g?p("small","",g):null;return{group:o,id:t,targetId:n,fr:i,en:a,layer:r,label:s,measured:c,main:d,unit:f,target:g,targetValue:m}}function Ul(e,t){let n=t.variant==="combined",i=p("style");i.textContent=Rr;let a=p("div",n?"printer combined":"printer");e.replaceChildren(i,a);let r=p("ha-card","printer-header",a),o=p("header","device",r),s=p("h2","",o),l=p("span","",s),c=n?p("span","print-badge",s):null,d=Ue(c??s,"status");d.setAttribute("aria-live","polite");let f=Ue(o,"job"),g=Vl(r),m=n?p("progress","progress",r):null;m&&(m.max=100);let x=p("div","summary-values",r),h=Ue(c??x,"completion"),b=p("span","label",h),v=p("strong","",h),w=p("span","",v);M(p("small","",v)," %");let _=p("div","schedule",x),A=Ue(_,"remaining"),z=p("span","label",A),C=p("strong","",A),S=Ue(_,"eta"),u=n?p("span","label",S):null,j=n?p("strong","",S):S,y=t.layer_entity||t.total_layers_entity?Jr(x,t.layer_entity,t.total_layers_entity,"Couche","Layer",!0):null,T=p("div","timings",r),k=Ue(T,"stage"),N=Ue(T,"elapsed"),L=p("div","print-result",n?x:r),F=Il.map(([ie,O,V])=>{let K=Ue(L);return{key:ie,fr:O,en:V,row:K,label:p("span","label",K),value:p("strong","result-value",K)}}),W=n?p("ha-card","camera-panel",a):a,ge=t.camera_entity?Hl(e.host,W,t.camera_entity):null,ee=p(n?"div":"ha-card","temperatures",W),I=n?null:p("h3","",ee),q=p("div","measures",ee),X=Ol.filter(([ie])=>t[ie]).map(([ie,O,V,K,fe])=>{let de=Jr(q,t[ie],t[K],O,V);if(n){let se=p("span","temperature-heading");se.append(J(fe),de.label),de.group.prepend(se)}return de});ee.hidden=!X.length,n&&(W.hidden=!ge&&ee.hidden),y&&X.push(y);let oe=t.ams_humidity_entity||t.ams_tray_entities?.length?Kl(a,t.ams_tray_entities??[],n):null,Y=p("footer","controls",a),xe=[["pause","mdi:pause","Pause","Pause"],["stop","mdi:stop","Arrêter","Stop"],["light","mdi:lightbulb-outline","Lumière","Light"]].map(([ie,O,V,K])=>{let fe=ie==="light"&&ge,de=p("button",`command ${ie}`,fe?ge.tools:Y),se=J(O);return de.append(se),{key:ie,button:de,icon:se,label:p("span","",de),fr:V,en:K}}),me=t.sections?.length?Wt(p("ha-card","",a),t.sections,Vn):[];return{config:t,card:a,modelPreview:g,name:l,job:f,status:d,camera:ge,sections:me,values:x,completion:h,progressLabel:b,percentage:w,remaining:A,combined:n,bar:m,etaLabel:u,etaValue:j,remainingLabel:z,time:C,schedule:_,timings:T,eta:S,elapsed:N,stage:k,result:L,resultRows:F,readingsTitle:I,layer:y,rows:X,ams:oe,controls:Y,actions:xe}}function Jl(e,t,n){let i=t.states?.[e.end_time_entity],a=Ur(i),r=Ur(t.states?.[e.start_time_entity]),o=a<=Date.now(),s=Number.isFinite(a)&&!o?null:Yr(i,t,n),l=o&&a>=r?Math.round((a-r)/6e4):null,c=ea(t.states?.[e.elapsed_time_entity],n);return{finish:[s,e.end_time_entity],duration:[c??(l===null?null:Xr(l,n)),c===null?e.start_time_entity:e.elapsed_time_entity]}}function Gl(e,t,n,i,a,r,o,s){if(r!=="finish"&&!(e.combined&&o)){e.result.hidden=!0;return}let l=Ne(n,t.filament_weight_entity),c=r==="finish"?Jl(t,n,i):{};c.weight=[l.numeric?l.text:null,t.filament_weight_entity];for(let{key:d,fr:f,en:g,row:m,label:x,value:h}of e.resultRows){let[b,v]=c[d]??[null];m.hidden=b===null,M(x,a?f:g),M(h,b),s(m,v)}e.result.hidden=e.resultRows.every(({row:d})=>d.hidden)}function Xl(e,t,n,i,a,r,o){let s=!t.entity||r!=="idle"&&!Gr.has(r),l=z=>n.states?.[t[z]],c=ne(l("progress_entity")?.state),d=c===null?null:Math.max(0,Math.min(100,c)),f=ea(l("remaining_time_entity"),i),g=Yr(l("end_time_entity"),n,i),m=ea(l("elapsed_time_entity"),i),x=!t.entity||Qi.has(r),h=l("stage_entity");Gl(e,t,n,i,a,r,x,o);let b=e.combined?x:s&&e.result.hidden;e.completion.hidden=!b||d===null,e.bar&&(e.bar.hidden=e.completion.hidden,e.bar.setAttribute("aria-label",a?"Progression":"Progress"),!e.bar.hidden&&e.bar.getAttribute("value")!==String(d)&&(e.bar.value=d)),e.remaining.hidden=!b||f===null||!x,e.eta.hidden=!b||!g||!x||r==="pause",e.schedule.hidden=e.remaining.hidden&&e.eta.hidden,e.layer&&(e.layer.group.hidden=!s),e.values.hidden=(e.combined?e.result.hidden:e.completion.hidden)&&e.schedule.hidden&&(!e.layer||e.layer.group.hidden),e.elapsed.hidden=!b||m===null;let v=Dt(h)?$e(n,t.stage_entity):"",w=h?.state?.toLowerCase(),_=v===e.status.textContent||(Zi[w]??w)===r;e.stage.hidden=!b||!x||!v||_,e.timings.hidden=e.elapsed.hidden&&e.stage.hidden,M(e.progressLabel,a?"Progression":"Progress"),M(e.remainingLabel,a?e.combined?"Temps restant":"Restant":"Remaining");let A="";d!==null&&(A=d===c?Ne(n,t.progress_entity).value:Ve(n,d,t.progress_entity)),M(e.percentage,A),M(e.time,f),e.etaLabel&&M(e.etaLabel,a?"Fin prévue":"ETA"),M(e.etaValue,e.combined?g:(a?"Fin à ":"Ends at ")+(g??"")),M(e.elapsed,(a?"Écoulé ":"Elapsed ")+(m??"")),M(e.stage,v),o(e.completion,t.progress_entity),o(e.remaining,t.remaining_time_entity),o(e.eta,t.end_time_entity),o(e.elapsed,t.elapsed_time_entity),o(e.stage,t.stage_entity)}function Yl(e,t,n,i,a,r){let o=n.states?.[t.light_entity],s=r==="pause",l=on(n.entities,t.entity),c=m=>t[`${m}_action`]??(l[m]?{action:"perform-action",perform_action:"button.press",target:{entity_id:l[m]}}:void 0),d=c("pause"),f=c("resume"),g=c("stop");typeof g=="string"&&(g={action:g}),rn(g)&&g.confirmation==null&&(g={...g,confirmation:{text:a?"Arrêter cette impression ?":"Stop this print?"}});for(let{key:m,button:x,icon:h,label:b,fr:v,en:w}of e.actions){let _=m==="pause",A=m==="light",z=_&&s?"resume":m,C=_?s?f:d:A?Rl:g;x.hidden=_?!rn(d)&&!rn(f):A?!t.light_entity:!rn(g);let S=r==="running"||s||!_&&r==="prepare";e.combined&&!A&&!S&&(x.hidden=!0);let u=t[`${z}_action`]==null&&l[z],j=u?n.states?.[u]?.state:void 0;if(x.disabled=A?!Dt(o):!rn(C)||!S||!!u&&(!j||j==="unavailable"),A){let y=o?.state==="on";x.setAttribute("aria-pressed",String(y)),x.setAttribute("aria-label",a?v:w),x.title=a?v:w,h.icon=y?"mdi:lightbulb-on":"mdi:lightbulb-outline"}_&&(h.icon=s?"mdi:play":"mdi:pause"),M(b,_&&s?a?"Reprendre":"Resume":a?v:w),be(x,n,i,A?t.light_entity:t.entity,A?{tap_action:C,hold_action:Vn}:{tap_action:C})}e.controls.hidden=e.actions.every(({button:m})=>m.hidden||m.parentElement!==e.controls)}function Zr(e,t,n,i){let a=Yi.get(e);(!a||a.config!==i)&&(a?.camera?.disconnect(),a=Ul(e,i),Yi.set(e,a));let r=n.locale?.language||n.language||"en",o=(n.language||r).startsWith("fr"),s=(m,x)=>{x&&be(m,n,e.host,x,Wl)},l=n.states?.[t.entity]?.state?.toLowerCase()??"unavailable",c=Object.hasOwn(Zi,l)?Zi[l]:l,d=n.states?.[t.job_entity];M(a.name,t.name||(o?"Imprimante 3D":"3D printer"));let f=on(n.entities,t.entity).cover_image;a.modelPreview.icon.icon=t.icon||"mdi:printer-3d",a.modelPreview.update(c==="idle"?void 0:n.states?.[f],f,o,s),a.job.hidden=!Dt(d)||c==="idle",M(a.job,a.combined?Dl(d?.state):d?.state),a.combined&&(a.job.title=d?.state??""),a.card.dataset.status=c,a.status.hidden=!t.entity;let g=Object.hasOwn(Hr,c)&&Hr[c][o?0:1];M(a.status,a.combined&&c==="running"?o?"En cours":"Printing":g||$e(n,t.entity)),s(a.status,t.entity),s(a.job,t.job_entity),a.camera?.connect(),a.camera?.update(n,o),Xl(a,t,n,r,o,c,s),a.readingsTitle&&M(a.readingsTitle,o?"Températures":"Temperatures");for(let m of a.rows){let x=a.combined&&m.layer?o?"Couches":"Layers":o?m.fr:m.en;M(m.label,x);let h=Ne(n,m.id),b=h.numeric?h.value:"—",v=!m.layer&&h.unit?" "+h.unit:"";if(M(m.main,b),M(m.unit,v),m.id&&m.measured.setAttribute("aria-label",x+" "+b+v),s(m.label,m.id??m.targetId),s(m.measured,m.id),m.target){let w=Ne(n,m.targetId),_=ne(n.states?.[m.targetId]?.state),A=!m.layer&&_===(w.unit==="°F"?32:0),z=!Qi.has(c)||A&&m.targetId===t.chamber_target_entity;m.target.hidden=!m.layer&&(!w.numeric||!a.combined&&z);let C=m.layer?w.value:w.text;if(a.combined&&!m.layer){A&&(C=o?"Arrêt":"Off");let S=w.numeric&&!A&&!!v&&h.unit===w.unit;m.group.toggleAttribute("data-shared-unit",S),m.group.toggleAttribute("data-long-values",S&&b.length+w.value.length>6)}if(!m.target.hidden){let S=m.layer?o?"Nombre total de couches":"Total layers":x+" · "+(o?"Cible":"Target");M(m.targetValue," / "+C),m.target.setAttribute("aria-label",S+" "+C),m.layer||(m.target.title=(o?"Cible ":"Target ")+C),s(m.target,m.targetId)}}}if(a.ams){let m=Ne(n,t.ams_humidity_entity);a.ams.humidity.hidden=!t.ams_humidity_entity||!m.numeric,M(a.ams.humidityText,(o?"Humidité ":"Humidity ")+m.text),s(a.ams.humidity,t.ams_humidity_entity);let x=Ie(n,0);for(let h of a.ams.rows){let b=Bl(n.states?.[h.id]),v=b.active&&Qi.has(c);h.row.dataset.kind=b.kind,h.row.toggleAttribute("data-active",!!v);let w=b.kind==="empty"?o?"Vide":"Empty":b.material||"—";if(h.paintSpool){h.paintSpool(b);let[_,...A]=w.replace(/^Bambu(?: Lab)?\s+/i,"").split(" · ");M(h.material,_),M(h.colorName,A.join(" · ")),h.button.title=w,h.button.setAttribute("aria-current",v?"true":"false"),h.row.toggleAttribute("data-low",b.percent!=null&&b.percent<=5),h.row.toggleAttribute("data-unknown",b.kind==="spool"&&b.percent==null)}else h.swatch.style.setProperty("--spool",b.color??""),M(h.material,w);h.percent.hidden=b.percent==null,h.weight.hidden=b.weight==null,h.amounts.hidden=h.percent.hidden&&h.weight.hidden,h.percent.hidden||M(h.percent,x.format(b.percent)+" %"),h.weight.hidden||M(h.weight,x.format(b.weight)+" g"),s(h.button,h.id)}}Yl(a,t,n,e.host,o,c),Rt(a.sections,t,n,e.host)}function Qr(e){Yi.get(e)?.camera?.disconnect()}var Zl=Ct+$t+`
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
`,eo=new WeakMap,ta=e=>e&&(e.action??e)!=="none";function to(e,t){if(ta(t))return p("button","measure-action",e)}function no(e,t,n,i,a,r,o){e&&(e.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),be(e,t,n,i,{tap_action:a}))}function Ql(e,t){let n=p("style");n.textContent=Zl;let i=p("ha-card");i.classList.toggle("side-sections",t.sections_position==="side"&&!!t.sections?.length),e.replaceChildren(n,i);let a=p("div","heading",i),r=[t.tap_action,t.hold_action,t.double_tap_action].some(ta),o=p(r?"button":"div","identity",a),s=p("span","icon",o),l=J("mdi:gauge");s.append(l);let c=p("span",null,o),d=p("span","name",c),f=p("span","subtitle",c),g=p(ta(t.badge?.tap_action)?"button":"span","badge",a),m=p("div","gauge-area",i),x=p("div","gauge",m),h=to(m,t.value_tap_action),b=p("div","face",x),{paintDial:v}=St(b),w=p("div","reading",b),_=p("span","label",w),A=p("div","number",w),z=p("span",null,A),C=p("span","unit",A),S=p("div","bounds",x),u=p("span",null,S),j=p("span",null,S),y=p("dl","measurements",i),T=(t.information??[]).map(N=>{let L=p("div",null,y),F=p("dt","measurement-name",L),W=p("dd","measurement-value",L);return{description:F,value:p("span",null,W),unit:p("span","unit",W),action:to(L,N.tap_action)}});y.hidden=!T.length;let k=Wt(i,t.sections??[]);return{config:t,card:i,heading:a,identity:o,icon:s,glyph:l,name:d,subtitle:f,badge:g,gauge:x,paintDial:v,label:_,value:z,unit:C,lower:u,upper:j,gaugeAction:h,measurements:T,sections:k}}function io(e,t,n){let i=Ne(t,n.entity,n.attribute);M(e.value,i.numeric?i.value:"—");let a=i.numeric?n.unit??i.unit:"";return M(e.unit,a),a}function ao(e,t,n,i){let a=eo.get(e);(!a||a.config!==i)&&(a=Ql(e,i),eo.set(e,a));let r=n.states[t.entity],o=r?.attributes.friendly_name??t.entity,s=(n.language||n.locale?.language||"").startsWith("fr"),l=t.name||o||(s?"Jauge":"Gauge"),c=t.label||o||l;a.card.style.setProperty("--tone",pe(t.color)),a.glyph.icon=t.icon||r?.attributes.icon||"mdi:gauge",M(a.name,l),a.name.hidden=t.show_name===!1,M(a.subtitle,t.subtitle),a.subtitle.hidden=!t.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let d=Ee(n,t);d&&a.icon.append(d),a.icon.hidden=t.show_name===!1&&!d,a.identity.hidden=a.name.hidden&&a.subtitle.hidden&&a.icon.hidden,a.identity.localName==="button"&&be(a.identity,n,e.host,t.entity,t);let f=t.badge,g=f?.name||(f?.entity?$e(n,f.entity):"");M(a.badge,g),a.badge.hidden=!g,a.heading.hidden=a.identity.hidden&&a.badge.hidden,a.badge.style.setProperty("--badge-tone",pe(f?.color,"var(--quiet)")),a.badge.localName==="button"&&be(a.badge,n,e.host,f.entity??t.entity,f);let{min:m=0,max:x=100}=t,h=t.attribute?r?.attributes[t.attribute]:r?.state,b=ne(h),v=b===null?null:Math.max(0,Math.min(1,(b-m)/(x-m)));a.paintDial(v||null),M(a.label,c);let w=io(a,n,t),_=[a.value.textContent,w].filter(Boolean).join(" ");no(a.gaugeAction,n,e.host,t.entity,t.value_tap_action,c,_);let A=t.unit??(t.attribute?"":r?.attributes.unit_of_measurement??""),z=Ie(n,6),C=S=>[z.format(S),A].filter(Boolean).join(" ");if(M(a.lower,C(m)),M(a.upper,C(x)),b===null)for(let S of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(S);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",m),a.gauge.setAttribute("aria-valuemax",x),a.gauge.setAttribute("aria-valuenow",Math.max(m,Math.min(x,b))),a.gauge.setAttribute("aria-valuetext",_);a.measurements.forEach((S,u)=>{let j=t.information[u],y=j.name||n.states[j.entity]?.attributes.friendly_name||j.entity;M(S.description,y);let T=io(S,n,j),k=[S.value.textContent,T].filter(Boolean).join(" ");no(S.action,n,e.host,j.entity,j.tap_action,y,k)}),Rt(a.sections,t,n,e.host)}var ec=$t+`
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
`,ro=new WeakMap,oo="mdi:format-list-bulleted";function tc(e,t){let n=p("style");n.textContent=ec;let i=p("ha-card");e.replaceChildren(n,i);let a=p("header","details-heading",i);a.hidden=t.show_name===!1,i.classList.toggle("headingless-details",a.hidden);let r=p("span","details-icon",a),o=J(oo);r.append(o);let s=p("h2","details-name",a),l=Wt(i,t.sections??[]);return{config:t,card:i,icon:r,glyph:o,name:s,sections:l}}function so(e,t,n,i){let a=ro.get(e);(!a||a.config!==i)&&(a=tc(e,i),ro.set(e,a));let r=(n.language||n.locale?.language||"").startsWith("fr");M(a.name,t.name||(r?"Détails":"Details")),a.glyph.icon=t.icon||oo,a.card.style.setProperty("--tone",pe(t.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let o=Ee(n,t);o&&a.icon.append(o),Rt(a.sections,t,n,e.host)}var nc=`
:host { display:block; min-width:0; height:100% }
* { box-sizing:border-box }
ha-card {
  --radius:${B.radius};
  --square-surface:${B.background};
  display:block; position:relative; isolation:isolate; height:100%; min-height:120px;
  background:var(--square-surface); color:var(--primary-text-color);
  border:${B.border};
  border-radius:var(--radius);
  box-shadow:${B.shadow};
  font-family:${B.fontFamily};
}
ha-card.tint { background:color-mix(in srgb,var(--dp-accent) 16%,var(--square-surface)) }
button { margin:0; padding:0; border:0; font:inherit; color:inherit; background:none; cursor:pointer; text-align:start; touch-action:manipulation }
button:focus-visible { outline:2px solid var(--primary-color,#03a9f4); outline-offset:-2px }
.surface { position:absolute; inset:0; width:100%; height:100%; border-radius:max(0px,calc(var(--radius) - 1px)) }
@media (hover:hover) { .square:not(.no-hover) .surface:hover { background:color-mix(in srgb,currentColor calc(${B.hoverOpacity} * 100%),transparent) } }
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
`,lo=new WeakMap;function Be(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function ic(e){let t=lo.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=nc;let i=Be("ha-card","square"),a=Be("button","surface"),r=Be("div","body"),o=Be("span","main-icon"),s=Be("div","title"),l=Be("button","value"),c=Be("span","number"),d=Be("span","unit");l.append(c,d);let f=Be("button","secondary"),g=Be("span","art");g.setAttribute("aria-hidden","true");let m=Be("div","footer"),x=Be("div","buttons"),h=Be("span","alert");m.append(f,x),r.append(o,s,l,g,m),i.append(a,r,h),e.replaceChildren(n,i);let b={card:i,body:r,surface:a,icon:o,title:s,value:l,number:c,unit:d,secondary:f,art:g,buttons:x,alert:h,subViews:new Map};return lo.set(e,b),b}function ac(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function rc(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function oc(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function sc(e,t,n,i){let{buttons:a,card:r,subViews:o}=e,s=ac(n),l=s.filter(m=>Ge(i,m.visibility,m.entity)),c=new Set(l.map(m=>m.index));for(let[m,x]of o)c.has(m)||(x.element.remove(),o.delete(m));let d=null;for(let m of l){let x=o.get(m.index);if(!x){let j=Be("button","sub"),y=Be("span","sub-icon"),T=Be("span","sub-label"),k=Be("span","sub-alert");j.append(y,T,k),x={element:j,icon:y,label:T,badge:k},o.set(m.index,x)}let{element:h,icon:b,label:v,badge:w}=x;h.dataset.position=String(m.index+1),h.dataset.pinIndex=String(m.index+1),(h.previousElementSibling!==d||h.parentNode!==a)&&a.insertBefore(h,d?d.nextElementSibling:a.firstElementChild),d=h;let _=i.states?.[m.entity],A=m.type==="switch",z=m.name??_?.attributes?.friendly_name??m.entity??"",C=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&C.push(z),(m.show_state||m.attribute)&&C.push(ct(i,m.entity,m));let S=C.join(" · ");M(v,S),v.hidden=!S||A,h.setAttribute("aria-label",[z,...C.filter(j=>j!==z)].filter(Boolean).join(" · ")),h.title=h.getAttribute("aria-label"),h.classList.toggle("switch",A),A?(h.setAttribute("role","switch"),h.setAttribute("aria-checked",["on","locked","open"].includes(_?.state)?"true":"false")):(h.removeAttribute("role"),h.removeAttribute("aria-checked")),b.hidden=m.show_icon===!1||A,b.hidden||He(b,i,m.entity,{icon:m.icon}),Je(h,{...m,color:m.color??n.color},i,m.entity);let u=Ee(i,n,m.entity?[m.entity]:[]);w.replaceChildren(...u?[u]:[]),be(h,i,t.host,m.entity,oc(m))}a.toggleAttribute("hidden",l.length===0);let f=n.controls==="measure",g=rc(n,s);a.classList.toggle("measure",f),a.classList.toggle("corner",g),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",g&&l.length>0)}var co={tap_action:{action:"more-info"}};function uo(e,t,n){let i=ic(e),{card:a,surface:r,icon:o,title:s,value:l,number:c,unit:d,secondary:f,art:g,alert:m}=i,x=t.entity,h=n.states?.[x],b=t.name??h?.attributes?.friendly_name??x??"",v=Ze(n,t.secondary,x),w=v.text.trim()!=="",_=t.state==null?Ne(n,x,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},A=_.unit,z=t.illustration||t.image,C=!1;if(z){let F=He(g,n,x,t);C=!!F&&(F.localName==="img"||!!F.querySelector("img"))}g.toggleAttribute("hidden",!C),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!z),o.hidden||(He(o,n,x,{icon:t.icon}),Je(o,t,n,x)),a.classList.toggle("no-icon",o.hidden),a.classList.toggle("illustrated",C),a.classList.toggle("art-centered",C&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let S=ne(t.progress_max);a.toggleAttribute("data-progress",S>0),S>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(ne(h?.state)??0)*100/S))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0);let u=t.auto_height===!0&&!C&&t.controls!=="measure",j=u&&!o.hidden&&t.icon_position==="bottom_right";a.classList.toggle("compact-header",u&&!j&&t.compact_header===!0),a.classList.toggle("icon-bottom-right",j),a.classList.toggle("value-right",t.value_alignment==="right"),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!w&&!t.auto_height&&!C&&t.controls!=="measure"),a.style.setProperty("--dp-accent",pe(t.color));let y=pe(t.border_color,"");a.style.boxShadow=y?"inset 0 0 0 2px "+y:"",M(s,b),s.toggleAttribute("hidden",t.show_name===!1),s.title!==b&&(s.title=b),M(c,_.value),M(d,A),l.classList.toggle("textual",j&&!_.numeric),l.toggleAttribute("hidden",t.show_state===!1||_.value==="");let T=[_.value,A].filter(Boolean).join(" ");l.title!==T&&(l.title=T);let k=[b,T].filter(Boolean).join(" · ");l.ariaLabel!==k&&(l.ariaLabel=k),l.disabled=t.card_only_action===!0,be(l,n,e.host,x,co),f.toggleAttribute("hidden",!w),gt(f,v.text,t.secondary_bold===!0),f.title!==v.text&&(f.title=v.text),f.toggleAttribute("disabled",!v.entity||t.card_only_action===!0),f.style.pointerEvents=v.entity?"":"none",v.entity&&be(f,n,e.host,v.entity,co),r.ariaLabel!==b&&(r.ariaLabel=b),be(r,n,e.host,x,t),sc(i,e,t,n);let N=Ce(t),L=Ee(n,t,N);m.classList.toggle("on-icon",!o.hidden),m.replaceChildren(...L?[L]:[]),Fe(a,n,t,N)}var Hn=new WeakMap,Qe={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},Kn=new Set(["off","standby"]),go=new Set(["switch","light","input_boolean","fan","remote"]),po={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},lc=`
:host {display:block;min-width:0;-webkit-tap-highlight-color:transparent}
:host([hidden]),[hidden] {display:none!important}
* {box-sizing:border-box}
.carousel {container-type:inline-size;display:flex;align-items:center;gap:3px;height:52px;color:var(--primary-text-color);font-family:${B.fontFamily}}
.rail {display:flex;gap:7px;min-width:0;flex:1;height:52px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;scroll-snap-type:x mandatory;overscroll-behavior-inline:contain}
.rail::-webkit-scrollbar {display:none}
.activity,.empty {height:52px;min-width:0;display:flex;gap:5px;align-items:center;padding:2px 6px;border-radius:${B.radius};background:${B.background};border:${B.border};box-shadow:${B.shadow};scroll-snap-align:start}
.rail>.activity {flex:0 0 auto;width:max-content;max-width:100%}
@media (hover:hover) {
  .activity:hover {
    --activity-hover-tint:color-mix(in srgb,currentColor calc(${B.hoverOpacity}*100%),transparent);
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
.rail {border-radius:${B.radius}}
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
`;function Un(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function pt(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function cc(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(go.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&pt(t,Qe.volume)?"volume":["tv","projector"].includes(i)&&pt(t,Qe.turn_on|Qe.turn_off)?"power":pt(t,Qe.play|Qe.pause)?"play_pause":pt(t,Qe.volume)?"volume":pt(t,Qe.turn_on|Qe.turn_off)?"power":"none"}function ho(e,t,n){if(!Un(t))return;let i=e.entity.split(".")[0],a=Kn.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(go.has(i)||i==="media_player"&&pt(t,Qe[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&pt(t,Qe.volume))return"media_player.volume_set";if(n==="play_pause"){let r=Zt(t.state);if(pt(t,r?Qe.pause:Qe.play))return r?"media_player.media_pause":"media_player.media_play"}}}function bo(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!Un(t)||Kn.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:bn(t)}function dc(e,t,n,i,a=bo(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Ze(e,t.secondary,t.entity).text;if(!Un(n))return $e(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!Kn.has(n.state)&&r.media_title?a?r.media_title+" · "+at(a.position):r.media_title:$e(e,t.entity)}function xo(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=bo(n,i,a);r?.ticking?e.stopPlayback??=xn(e.el,()=>xo(e)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null);let o=dc(t,n,i,a,null),s=r?" · "+at(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),d=" · "+at(c);e.clock.dataset.reserve!==d&&(e.clock.dataset.reserve=d)}M(e.detailLabel,o),M(e.clockValue,s);let l=[e.name.textContent,o+s].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}var na=e=>e==null||e==="none"||e.action==="none";function mo(e,t){let{current:n,host:i}=e,a=ho(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),ze(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function uc(e){let t=p("article","activity"),n=p("button","main"),i=p("span","art"),a=p("span","copy"),r=p("span","name"),o=p("span","detail"),s=p("span","detail-label",o),l=p("span","detail-clock",o),c=p("span","clock-value",l);a.append(r,o),n.append(i,a);let d=p("button","command"),f=J("mdi:power");d.append(f);let g=p("label","volume"),m=p("input","level"),x=p("output","percentage");m.type="range",m.min=0,m.max=100,m.step=1,x.setAttribute("aria-hidden","true"),g.append(m,x),t.append(n,d,g);let h={el:t,host:e,main:n,art:i,name:r,detail:o,detailLabel:s,clock:l,clockValue:c,command:d,glyph:f,volume:g,input:m,output:x};d.addEventListener("click",()=>mo(h)),m.addEventListener("pointerdown",()=>{clearTimeout(h.reconcile),h.dragging=!0});for(let b of["pointerup","pointercancel","lostpointercapture","blur"])m.addEventListener(b,()=>{h.dragging=!1});return m.addEventListener("input",()=>{x.textContent=m.value+" %"}),m.addEventListener("change",()=>{mo(h,Number(m.value)),clearTimeout(h.reconcile),h.reconcile=setTimeout(()=>{!h.dragging&&h.el.isConnected&&h.serverLevel!=null&&(m.value=String(h.serverLevel),x.textContent=h.serverLevel+" %")},2e3)}),h}function pc(e,t,n,i,a){let r=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&r&&r.connection===i.connection&&_t(r,i)&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(g=>r.states?.[g]===i.states?.[g])&&e.alertSensors.every(g=>r.states?.[g]===i.states?.[g]))return;let s=i.states?.[t.entity],l=cc(t,s);e.current={hass:i,item:t,entity:s,mode:l};let c=t.name??s?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,xo(e),e.main.disabled=t.tap_action!=null&&na(t.tap_action)&&na(t.hold_action)&&na(t.double_tap_action),be(e.main,i,e.host,t.entity,t),He(e.art,i,t.entity,t),o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:Gt(n.alert_manager,t.alert_manager)},e.alertSensors=fn(e.policy),e.ids=Ce(t));let d=e.alertSensors.map(g=>i.states?.[g]);if(o||e.lang!==a||d.some((g,m)=>e.sources[m]!==g)){let g=Ee(i,e.policy,e.ids);e.badge?.remove(),g&&e.art.append(g),e.badge=g,e.sources=d,e.lang=a,Fe(e.el,i,e.policy,e.ids)}let f=ho(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let g=Zt(s?.state),m=Un(s)&&!Kn.has(s.state);e.glyph.icon=l==="power"?"mdi:power":g?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!f;let x=l==="power"?a[m?5:4]:a[g?7:6];e.command.title=x+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(m)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let g=s?.attributes?.volume_level,m=typeof g=="number"&&Number.isFinite(g),x=m?Math.round(Math.max(0,Math.min(1,g))*100):null;e.input.disabled=!f||!m,e.input.setAttribute("aria-label",a[8]+" · "+c);let h=x!==e.serverLevel;e.serverLevel=x,!e.dragging&&h&&(e.input.value=String(x??0),e.output.textContent=m?x+" %":"—")}}function ia(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function fo(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),o=t>0?r.find(s=>s>1):r.findLast(s=>s<-1);n.scrollBy({left:(o??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function mc(e){let t=document.createElement("style");t.textContent=lc;let n=p("div","carousel"),i=p("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=p("button","step"),r=p("button","step"),o=p("div","empty");a.append(J("mdi:chevron-left")),r.append(J("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,o),e.replaceChildren(t,n);let s={root:e,frame:n,rail:i,prev:a,next:r,empty:o,rows:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),s.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",s.onTab,!0),a.addEventListener("click",()=>fo(s,-1)),r.addEventListener("click",()=>fo(s,1)),i.addEventListener("scroll",()=>ia(s),{passive:!0}),s.observer=new ResizeObserver(()=>{s.navigationFrame=requestAnimationFrame(()=>ia(s))}),s.observer.observe(i),Hn.set(e,s),s}function yo(e){let t=Hn.get(e);if(t){Hn.delete(e),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0);for(let n of t.rows.values())clearTimeout(n.reconcile),n.stopPlayback?.();ht(t,!0)}}function vo(e,t,n){let i=Hn.get(e)??mc(e),a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=po[a]??po.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let o=new Map;for(let[c,d]of(t.items??[]).entries())typeof d?.entity=="string"&&Ge(n,d.visibility,d.entity)&&o.set(c,d);for(let[c,d]of i.rows)o.has(c)||(clearTimeout(d.reconcile),d.stopPlayback?.(),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let s=null;for(let[c,d]of o){let f=i.rows.get(c);f||(f=uc(e.host),f.el.dataset.pinIndex=String(c+1),i.rows.set(c,f),i.observer.observe(f.el),i.rail.insertBefore(f.el,s?s.nextElementSibling:i.rail.firstElementChild)),pc(f,d,t,n,r),s=f.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=r[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;ht(i,!l),ia(i)}var fc=new Set(["color","icon_color","background","icon"]);function wo(e,t,n){if(!e?.states||!n&&!e.entity)return null;let i=new Map;for(let[a,r]of Object.entries(e.states)){if(!r||typeof r!="object")continue;let o=Object.entries(r).filter(([s,l])=>fc.has(s)&&typeof l=="string");o.length&&i.set(a,Object.fromEntries(o))}return i.size?{entity:e.entity||n,path:t,states:i}:null}function _o(e,t){let n=!1;for(let i of e){let a=t.states[i.entity]?.state??"unknown",r=i.states.get(a);r!==i.selected&&(i.selected=r,n=!0)}return n}function ko(e,t){for(let{path:n,selected:i}of t)i&&Object.assign(n.reduce((a,r)=>a[r],e),i)}var zo=new WeakMap,Jn=new WeakMap,gc=6e4,hc=1024,bc=new Set(["tap_action","hold_action","double_tap_action","pause_action","resume_action","stop_action","visibility","alert_manager","pin","reactions"]),xc=e=>typeof e=="string"&&/{[{%#]/.test(e);function So(e,t){let n=lt(e)==="flow",i=[];function a(r,o,s){if(xc(r))i.push({path:o,template:r,entity:s});else if(r&&typeof r=="object"){let l=n&&o.at(-2)==="slots"?r.primary:null,c=typeof l=="string"&&l.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],d=r.entity||c||s;if(t&&r.state_styles){let f=wo(r.state_styles,o,d);f&&t.push(f)}for(let[f,g]of Object.entries(r))f!=="entity"&&f!=="state_styles"&&!bc.has(f)&&a(g,[...o,f],d)}}return a(e,[],e.entity),i}function Ao(e,t,n,i=""){let a=zo.get(e);a||zo.set(e,a=new Map);let r=JSON.stringify([t.template,t.entity||"",i]),o=a.get(r);if(!o){let s=Jn.get(e)?.get(r);Jn.get(e)?.delete(r),o={listeners:new Set,value:s?.expires>Date.now()?s.value:""},a.set(r,o);let l={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(l.variables={entity:t.entity,config:{entity:t.entity}}),o.subscription=Promise.resolve().then(()=>e.subscribeMessage(c=>{if(!o.listeners.size)return;o.received=!c.error;let d=c.error?"":c.result??"";if(d!==o.value){o.value=d;for(let f of o.listeners)f(d)}},l)).catch(()=>{})}return o.listeners.add(n),(o.received||o.value!=="")&&n(o.value),()=>{if(o.listeners.delete(n),!o.listeners.size){if(a.delete(r),o.received){let s=Jn.get(e);s||Jn.set(e,s=new Map),s.set(r,{value:o.value,expires:Date.now()+gc}),s.size>hc&&s.delete(s.keys().next().value)}o.subscription.then(s=>s?.()).catch(()=>{})}}}function Co(e,t,n,i,a){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),o=[],s=[];for(let l of t){let c=l.path.slice(0,-1).reduce((x,h)=>x[h],r),d=l.path.at(-1),f=[...new Set(Array.from(l.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),x=>x[1]||x[2]))],g=["secondary","value_secondary"].includes(d)&&f.length===1;if(c[d]=g?{text:"",entity:f[0]}:"",!n?.subscribeMessage)continue;let m=x=>{(g?c[d].text:c[d])!==x&&(c[d]=g?{text:x,entity:f[0]}:x,i())};if(/\b(?:rounded|with_unit)\s*=\s*(?:true|True)\b/.test(l.template)){let x=Ce({entity:l.entity,template:l.template}),h,b,v=w=>{let _=JSON.stringify(x.map(A=>w?.[A]?.display_precision));h!==_&&(h=_,b?.(),b=Ao(n,l,m,_))};v(a),s.push(v),o.push(()=>b())}else o.push(Ao(n,l,m))}return{config:r,refreshPrecision:s.length?l=>s.forEach(c=>c(l)):void 0,dispose(){for(let l of o)l()}}}var Eo=`
:host {display:block;min-width:0}
*,*::before,*::after {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --surface:${B.background};
  display:block;color:var(--primary-text-color);background:none;border:0;box-shadow:none;
  font-family:${B.fontFamily};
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
${kt}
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
  --radius:${B.radius};--rim:color-mix(in srgb,var(--surface) 90%,#fff);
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
.tile-buttons .item { height:48px;min-width:48px;border-radius:${B.radius} }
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

`;var Gn=new WeakMap,aa=new WeakMap,Mo={action:"none"},Lo={action:"more-info"};function yc(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function vc(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function wc(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[o,s]of e.entries()){let l=vc(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return o;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=o)}return r}function oa(e){return((lt(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?Lo:Mo)}))}function _c(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function ra(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=t.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,a+o+12-l)}let r=aa.get(t);if(!r&&i){let o=p("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:o,bars:new Map},aa.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),aa.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function No(e){if(!e.visible)return;let t=wc(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function kc(e){let t=()=>No(e),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,t);let{panel:i,page:a}=_c(e.root.host);e.page=a;let r=()=>{if(i){let o=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",o.left+"px"),e.card.style.setProperty("--panel-width",o.width+"px")}ra(e)};e.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,t);a&&window.removeEventListener("resize",r),e.floating=!1,ra(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function zc(e,t,n){let i=p("style");i.textContent=Eo;let a=t==="navigation",r=p("ha-card",a?"structure-nav":"structure-header"),o=p(a?"nav":"div",a?"":n,r),s={root:e,card:r,frame:o,rows:[],layout:t,variant:n};if(!a){let l=p(n==="section"?"h2":"h1","heading",o);s.heading=p("button","",l),s.headingArt=p("span","glyph",s.heading),s.headingText=p("span","label",s.heading),s.headingAlert=p("span","status",s.heading)}return s.group=p("div","group",o),a&&(s.empty=p("span","empty",o)),e.replaceChildren(i,r),Gn.set(e,s),a&&kc(s),s}function Ac(e){let t=p("button","item",e.group),n=p("span","glyph",t),i=p("span","caption",t),a=p("span","status",t);return{control:t,art:n,caption:i,badge:a}}function Sc(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=dt(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function Po(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,o=i.show_icon!==!1&&!!(r||n);e.hidden=!o,o&&He(e,t,n,{icon:r})}function jo(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&Ee(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function Cc(e,t,n,i,a){let{hass:r,root:o,config:s}=e,l=n.entity,c=r.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";Sc(e,t,d),t.item=n,t.control.dataset.pinIndex=String(a+1);let f=t.selector?.el||t.control;f.dataset.classes=n.css_class||"",n.feedback_color?f.style.setProperty("--feedback-color",pe(n.feedback_color)):f.style.removeProperty("--feedback-color");for(let b of["start","end"]){let v=n["badge_"+b];v!==void 0&&String(v).trim()?f.setAttribute("data-badge-"+b,String(v).trim()):f.removeAttribute("data-badge-"+b),f.style.setProperty("--badge-"+b,pe(n["badge_"+b+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let b=Date.parse(r.states?.[n.feedback_entity]?.state),v=b+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let w=Number.isFinite(b)&&b<=Date.now()&&v>0;f.toggleAttribute("data-feedback",w),w&&(t.feedbackTimer=setTimeout(()=>f.removeAttribute("data-feedback"),v))}else f.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let g=n.name??c?.attributes?.friendly_name??"",m=n.show_state||n.attribute||d?ct(r,l,n):"",x=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?g:"",m].filter(Boolean).join(" · ");M(t.caption,x),t.caption.hidden=!x;let h=[g||(i?n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",h),t.control.title=h,Po(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),d&&t.selector.update(r,l,h),!i){Je(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let b=n.color_thresholds?t.art.style.color:pe(n.background||n.color,"");f.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:b?`color-mix(in srgb, ${b} 16%, var(--surface))`:"",f.style.opacity=n.opacity==null?"":String(yc(n.opacity,1,0,1))}d||(be(t.control,r,o.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),jo(t.badge,r,Gt(s.alert_manager,n.alert_manager),l)}function Ec(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=oa(n),e.itemsConfig=n);let r=e.items,o=[];for(r.forEach((s,l)=>{let c=e.rows[l]??(e.rows[l]=Ac(e)),d=Ge(t,s.visibility,s.entity||n.entity);d&&Cc(e,c,s,a,l),(c.selector?.el||c.control).hidden=!d,d&&o.push({...s,index:l})});e.rows.length>r.length;){let s=e.rows.pop();clearTimeout(s.feedbackTimer),(s.selector?.el||s.control).remove()}if(e.group.hidden=!o.length,e.visible=o,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let s=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",s),i.hidden=!o.length&&!s,e.empty.hidden=!!o.length,!o.length&&s&&M(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let l=!s&&!i.hidden;e.floating!==l&&(e.floating=l,ra(e)),No(e)}else{let s=n.entity,l=n.name??t.states?.[s]?.attributes?.friendly_name??s??"";M(e.headingText,String(l)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(l)),Po(e.headingArt,t,s,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.dim_unavailable_icon||n.icon_opacity_unavailable!=null)&&Je(e.headingArt,{...n,show_background:!1},t,s);let c=n.tap_action??(s?Lo:Mo);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,be(e.heading,t,e.root.host,s,{...n,tap_action:c}),jo(e.headingAlert,t,n.alert_manager,s)}}function To(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=Gn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(Xn(e),r=zc(e,i,a)),r.config=t,r.hass=n,Ec(r)}var qo=(e,t,n)=>To(e,t,n,"header"),Fo=(e,t,n)=>To(e,t,n,"navigation");function Xn(e){let t=Gn.get(e);if(t){Gn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect()}}var Yn=new Map,sa=36e5,Mc=24*sa;function sn(e,t,n=0){let i=Yn.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},Yn.size>=32&&Yn.clear(),Yn.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),d=f=>Number(c.find(g=>g.type===f).value);return Date.UTC(d("year"),d("month")-1,d("day"))},r=a(e)+n*Mc;if(i.dates.has(r))return i.dates.get(r);let o=(r-36*sa)/1e3,s=(r+36*sa)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);a(l*1e3)<r?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,s*1e3),s*1e3}var Oo=new WeakMap;function Io(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=sn(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=Oo.get(o);s||Oo.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let d={at:i,pending:!0},f={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>e.callWS(f)).then(g=>{let m=new Map;for(let x of a){let h=null;for(let b of Array.isArray(g?.[x])?g[x]:[]){let v=new Date(b.start).getTime();v>=r&&v<i&&Number.isFinite(b.change)&&(h=(h??0)+b.change)}m.set(x,h)}return m}).catch(()=>null).finally(()=>{d.pending=!1}),s.set(l,d),d.promise}function la(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function Bt(e){if(!e)return null;let t=la(e.statistic_ids),n=la(e.subtract_statistic_ids??[]),i=la(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:o,factor:e.negate===!0?-r:r}}function ca(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var $o=`
:host {display:block;min-width:0;container-type:inline-size}
* {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --radius:${B.radius};
  --surface:${B.background};
  --ink:var(--primary-text-color,#202124);
  --muted:var(--secondary-text-color,#72777c);
  --control-surface:var(--signature-control-background,color-mix(in srgb,var(--ink) 6%,var(--surface)));
  --art:var(--signature-illustration-size,80px);
  display:grid;position:relative;min-width:0;isolation:isolate;color:var(--ink);
  background:var(--surface);border:${B.border};
  border-radius:var(--radius);box-shadow:${B.shadow};
  font-family:${B.fontFamily};
}
button,select,input {font:inherit;color:inherit}
button {border:0;background:transparent;padding:0;cursor:pointer;touch-action:manipulation}
button:focus-visible,select:focus-visible,input:focus-visible {outline:2px solid var(--primary-color,#2196f3);outline-offset:-2px}
.surface {position:absolute;inset:0;border-radius:max(0px,calc(var(--radius) - 1px));width:100%;height:100%;z-index:0}
@media (hover:hover){ha-card:not(.no-hover) .surface:hover {background:color-mix(in srgb,var(--ink) calc(100% * ${B.hoverOpacity}),transparent)}}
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
${kt}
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

`;var Wo=()=>Mt+`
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
`;var ln=new WeakMap,Do=/\*\*(.+?)\*\*/g,yt={action:"more-info"},st={action:"none"},da=e=>e===!0||e==="true",Bo=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),ua=e=>e==="tv"||e==="amplifier",Zn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Ht(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,be(e,t.hass,t.root.host,n,{...i,tap_action:r||st})}function Vo(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:Ho(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function Kt(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var Lc=Object.keys(mt);function Ho(e){return Lc.find(t=>Kt(e,mt[t]))}function Nc(e,t){let n=Vo(e),i=n.filter(f=>Ge(t,f.visibility,f.entity)),a=!!(e.illustration||e.image);function r(f){let g=mt[f],m=i.find(h=>Kt(h,g)),x=m?.entity;return x&&m?.show_state!==!1?{...m,entity:x,label:"",cls:g}:null}let o=r("temperature_entity"),s=a?null:r("humidity_entity"),l=n.some(f=>Kt(f,"room-temperature")),d=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:d?[d]:[o,s].filter(Boolean),buttons:i.filter(f=>!Ho(f))}}function Pc(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||da(a.enabled))&&Ge(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function jc(e,t){let n=e.states[t.entity],i=n?.attributes||{};if(ua(t.media_layout)){let c=!!n&&(!Bo(n.state)||t.media_layout==="amplifier"&&n.state==="idle"),d=t.media_layout==="tv"&&c&&(i.media_title||i.media_channel||i.app_name||Ze(e,t.secondary,t.entity).text),f=c&&(t.state||d||i.source);return{active:c,title:f||$e(e,t.entity),detail:""}}let a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||$e(e,t.entity)),o=[a&&(i.media_artist||i.media_series_title),a&&t.media_layout==="adaptive"&&i.media_album_name,i.source,Ze(e,t.secondary,t.entity).text],s=new Set([String(r).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||s.has(d)?!1:(s.add(d),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function Tc(e){let t=p("style");t.textContent=$o;let n=p("ha-card"),i=p("button","surface",n),a=p("div","body",n),r=p("div","header",a),o=p("div","glyph",r),s=p("div","heading-text",r),l=p("div","name",s),c=p("span","subtitle",s),d=p("span","title-detail",r),f=p("div","metrics",a),g=p("button","detail",a),m=p("div","art",a),x=p("div","art-inner",m),h=p("button","art-trigger",m),b=p("div","badges",r),v=p("div","alert",a),w=p("div","footer",n),_=p("div","commands",w),A=p("div","native",w),z=p("div","progress",n),C=p("span","elapsed",z),S=p("progress","",z),u=p("span","total",z),j={root:e,style:t,card:n,surface:i,body:a,header:r,glyph:o,headingText:s,name:l,subtitle:c,titleDetail:d,metrics:f,detail:g,artwork:m,artInner:x,artButton:h,badges:b,alert:v,footer:w,commands:_,native:A,progress:z,elapsed:C,bar:S,total:u,rows:new Map,subs:new Map};return e.replaceChildren(t,n),ln.set(e,j),j}function Ko(e,t,n,i){let a=ln.get(e);(!a||a.card.parentNode!==e)&&(Qn(e),a=Tc(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",pe(t.color));let o=pe(t.border_color,"");r.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";da(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",s||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=Ce(t),c=Ee(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),Fe(r,n,t,l),Ht(a.surface,a,t.entity,t,Zn(t.entity)?yt:st),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function Uo(e,t,n,i){let{config:a,hass:r}=e;M(e.name,t),M(e.subtitle,i),e.subtitle.hidden=!i,e.headingText.classList.toggle("has-subtitle",!!i),e.headingText.classList.toggle("inline-subtitle",!!i&&a.subtitle_position==="inline"),M(e.titleDetail,a.title_detail??""),e.titleDetail.hidden=!a.title_detail,e.glyph.hidden=!n,n&&(He(e.glyph,r,a.entity,{icon:a.icon}),Je(e.glyph,a,r,a.entity)),e.header.hidden=!t&&!i&&!n&&e.badges.hidden}function Jo(e,t,n){let{hass:i,config:a}=e;if(n){let s=He(e.artInner,i,a.entity,t);n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=ne(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function qc(e){let t=p("div","metric"),n=p("div","label",t),i=p("button","value",t),a=p("span","metric-icon",i),r=e.cls==="room-temperature"?p("span","temperature-reading",i):i,o=p("span","number",r),s=p("span","unit",r),l=p("button","detail",t),c=p("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:o,unit:s,detail:l,inline:c}}function Fc(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function Ro(e,t,n){if(n===null)return{value:"—",unit:""};let[i,a]=t.statistic_ids??[],r=!a&&!t.subtract_statistic_ids?.length&&(t.operation??"sum")==="sum"&&(t.factor??1)===1;return{value:Ve(e,n,r?i:void 0,2),unit:t.unit||""}}function Vt(e,t,n,i){let{hass:a}=t,r;n.statistics?r=Ro(a,n.statistics,ca(Bt(n.statistics),i)):r=n.state!=null?Fc(n.state,n.unit):Ne(a,n.entity,n.attribute);let o=n.unit??r.unit,s=o;if(n.cls==="room-temperature"){let d=r.text??n.state;o&&(s=typeof d=="string"&&d.startsWith(r.value)&&d.endsWith(o)?d.slice(r.value.length):" "+o),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}M(e.number,r.value),M(e.unit,s),e.unit.hidden=!s;let l=n.tap_action??(Zn(n.entity)?yt:st);Ht(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(Zn(n.entity)?yt:st)},l),e.value.setAttribute("aria-label",[n.label,r.value,o].filter(Boolean).join(" "));let c=Ze(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=Ro(a,n.secondary_statistics,ca(Bt(n.secondary_statistics),e.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}gt(e.detail,c.text,t.config.secondary_bold,Do),e.detail.hidden=!c.text,Ht(e.detail,t,c.entity||n.entity,{},c.entity?yt:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function pa(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),M(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(J(n.icon))),Je(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,Vt(e,t,n,null);return}let a=Bt(n.statistics),r=Bt(n.secondary_statistics);if(!a){e.request=null,Vt(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:a.ids,c=Date.now(),d;try{d=sn(c,o)}catch{e.request=null,Vt(e,t,n,null);return}let f=JSON.stringify([i.user?.id,o,d,l]),g=i.connection||i;if((e.statisticsKey!==f||e.connection!==g)&&(e.statisticsKey=f,e.connection=g,e.changes=null,e.request=null),!t.statisticsVisible||document.hidden){Vt(e,t,n,e.changes);return}let m=Io(i,l,o,c);e.request!==m&&(e.request=m,m.then(x=>{if(!(e.request!==m||!e.el.isConnected||ln.get(t.root)!==t)){if(sn(Date.now(),o)!==d){pa(e,t,e.item);return}e.changes=x,Vt(e,t,e.item,x)}})),Vt(e,t,n,e.changes)}function Oc(e){let t=[...e.rows.values()].some(i=>Bt(i.item?.statistics));if(t===!!e.refreshStatistics)return;if(!t){Go(e);return}e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!(!e.statisticsVisible||document.hidden)){for(let i of e.rows.values())i.item.statistics&&pa(i,e,i.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics);let n=new IntersectionObserver(i=>{if(e.statisticsObserver!==n)return;let{intersectionRect:a}=i.at(-1),r=a.width>0&&a.height>0;e.statisticsVisible!==r&&(e.statisticsVisible=r,e.refreshStatistics())},{threshold:Number.EPSILON});e.statisticsObserver=n,n.observe(e.card)}function Go(e){clearTimeout(e.statisticsTimer),e.statisticsObserver?.disconnect(),e.statisticsObserver=null,e.statisticsVisible=!1,e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function Xo(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function Yo(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let o=e.rows.get(r);o||e.rows.set(r,o=qc(i)),Xo(e.metrics,o.el,a),pa(o,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));Oc(e),e.metrics.hidden=t.length===0}function Ic(e,t){let n=t.type==="select";if(n)return{...dt(e.root.host),selector:n};let i=p("button","sub"),a=p("span","glyph",i),r=p("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function $c(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],o=n.name??r?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",o||"Commande"),a.title=o,e.selector){e.update(i,n.entity,o,s,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!Bo(r.state):da(n.active),c=n.type==="badge"||Kt(n,"room-status"),d=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",d),d==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let f=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&f.push(o),!c&&(n.show_state||n.attribute)&&f.push(ct(i,n.entity,n)),M(e.caption,f.join(" ")),e.caption.hidden=!f.length,e.glyph.hidden=n.show_icon===!1,He(e.glyph,i,n.entity,{icon:n.icon});let g=l&&r?.attributes?.rgb_color,m=Array.isArray(g)&&g.length===3&&g.every(Number.isFinite)?"rgb("+g.join(",")+")":void 0,x=n.color||m||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",pe(x)),Je(e.glyph,{...n,color:x,show_background:!c&&n.show_background!==!1},i,n.entity);let h=t.card.classList.contains("room")&&n.entity?.startsWith("light.")&&r?.state==="on";pn(e.glyph,h&&!!m,i.themes?.darkMode,n.icon_outline_color);let b=d==="switch"?{action:"toggle"}:Zn(n.entity)?yt:st;Ht(a,t,n.entity,n,b),s&&(a.disabled=!0),a.dataset.disabled=String(s),s&&be(a,i,t.root.host,n.entity,{tap_action:st,hold_action:st,double_tap_action:st})}function Zo(e,t,n){let i=new Set,a=new Map;for(let r of t){let o=n(r,a);if(!o)continue;let s=r.index;i.add(s);let l=e.subs.get(s),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=Ic(e,r),e.subs.set(s,l));let d=a.get(o)||0;Xo(o,l.el,d),$c(l,e,r),a.set(o,d+1)}for(let[r,o]of e.subs)i.has(r)||(o.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function Qo(e,t){let n=e.config,i=t&&(n.media_layout==="adaptive"||ua(n.media_layout)),a=t?JSON.stringify([n.entity,n.hide,i]):"",r=n.hide;n.media_layout==="tv"&&(r={...r,volume_button:!0}),n.media_layout==="amplifier"&&(r={...r,previous_button:!0,play_pause_button:!0,next_button:!0,volume_button:!e.mediaActive||r?.volume_button});let o={entity:n.entity,controls:"media",hide:r,adaptiveMedia:i,mediaActive:e.mediaActive};e.controlKey!==a&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=a,i&&!e.hasMediaStyles&&(e.style.textContent+=Wo(),e.hasMediaStyles=!0),t&&(e.nativeControls=vn(e.native,o,e.root.host))),e.nativeControls?.update(e.hass,o),t||(e.native.hidden=!0)}function ma(e,t){let n=e.config,a=t&&["aligned","adaptive"].includes(n.media_layout)&&n.media_progress===!0&&e.mediaActive?bn(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,o=t?null:ne(n.progress?.value);e.progress.hidden=!r&&o===null,e.elapsed.hidden=e.total.hidden=!r,r?(M(e.elapsed,at(r.position)),M(e.total,at(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",at(r.position)+" / "+at(r.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=pe(n.progress?.color,"var(--accent)"),r?.ticking?e.stopPlayback??=xn(e.progress,()=>ma(e,!0)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null)}function es(e,t,n){let i=Ko(e,t,n,"room"),a=Nc(t,n),r=Math.max(1,Math.min(6,Math.round(ne(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),Jo(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,Yo(i,a.metrics);let o=Ze(n,t.secondary,t.entity);gt(i.detail,o.text,t.secondary_bold,Do),i.detail.hidden=!o.text,Ht(i.detail,i,o.entity,{},o.entity?yt:st);let s=t.room_measures_position==="header"&&!a.illustrated&&!o.text&&!a.metrics.some(f=>f.cls==="state");i.metrics.classList.toggle("in-header",s),i.header.classList.toggle("with-metrics",s);let l=Zo(i,a.buttons,f=>f.type==="badge"||Kt(f,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(s?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(o.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,Uo(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),Qo(i,!1),ma(i,!1)}function ts(e,t,n){let i=Ko(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&t.variant==="strip"?"strip":"classic";i.card.classList.add(r),i.card.classList.toggle("room-banner",!a&&t.variant==="room_header"),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(a){let m=ua(t.media_layout),x=m||["expanded","aligned","adaptive"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(x),m&&i.card.classList.add("adaptive");let h=jc(n,t);i.mediaActive=h.active;let b=m||x==="adaptive"&&!h.active;i.card.classList.toggle("media-idle",b);let v=n.states[t.entity]?.attributes.entity_picture,w=x==="classic"||h.active&&x!=="amplifier";if(m||!w){let z=typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},C=m?t.icon||(x==="tv"?"mdi:television":"mdi:amplifier"):"mdi:speaker";o={...t,icon:C,illustration:{...z,media_artwork:w&&z?.media_artwork!==!1}}}else x==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}});let _=w&&o.illustration?.media_artwork===!0&&typeof v=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(v)&&!/[\x00-\x1f\x7f]/.test(v)?v:"";i.card.classList.toggle("art-tint",!!_&&x!=="adaptive"&&!m),i.card.style.setProperty("--media-image",_?"url("+JSON.stringify(_)+")":"none");let A=b?[h.title||$e(n,t.entity),h.detail].filter(Boolean).join(" · "):h.title;s=[{entity:t.entity,state:A,secondary:b?"":h.detail,tap_action:t.value_tap_action,slot:1}]}else s=Pc(t,n);let l=!!(o.illustration||o.image);Jo(i,o,r!=="strip"&&l),i.artButton.hidden=!0,Yo(i,s);let c=Vo(t).filter(m=>Ge(n,m.visibility,m.entity)),d=a&&c.find(m=>Kt(m,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),Ht(i.artButton,i,d.entity,d,yt)):delete i.artButton.dataset.pinIndex,Zo(i,c,(m,x)=>m===d&&!i.artwork.hidden?null:m.type==="badge"?i.badges:(x.get(i.commands)||0)<3?i.commands:null);let f=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",g=!a&&r==="classic"&&t.variant!=="room_header"?t.subtitle:void 0;Uo(i,t.title||(r==="classic"?f:""),!1,g),a&&t.media_layout==="amplifier"&&t.media_short_name&&i.name.textContent?(i.shortName??=p("div","name short-name",i.headingText),M(i.shortName,t.media_short_name)):i.shortName&&(i.shortName.remove(),i.shortName=null),Qo(i,a),ma(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function Qn(e){let t=ln.get(e);if(t){ln.delete(e),Go(t);for(let n of t.rows.values())n.request=null;t.stopPlayback?.(),t.nativeControls?.dispose()}}function re(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Se(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function G(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&re(i,"class",t),i}function ei(e,t){let n=G("style");n.textContent=t;let i=G("ha-card");return e.replaceChildren(n,i),i}function ti(e,t,n){let i=new Set(Ce(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let a=[...i],r=Ee(t,n,a);r?(e.badge||(e.badge=G("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),Fe(e.host,t,n,a)}var ni=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en";var ns=`
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --sw-surface: ${B.background};
  --sw-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --sw-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--sw-surface)));
  --sw-sun: var(--weather-icon-sun-color,#e7ad14);
  --sw-cloud: var(--weather-icon-cloud-back-color,#8c959d);
  --sw-rain: var(--weather-icon-rain-color,#269bbd);
  --sw-cool: var(--signature-weather-cool-color,#8bc3d2);
  --sw-warm: var(--signature-weather-warm-color,#e9ac70);
  font-family: ${B.fontFamily};
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: ${B.radius};
  border: ${B.border};
  box-shadow: ${B.shadow};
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
`;var ii=new WeakMap,fa=e=>e&&!["unknown","unavailable"].includes(e.state);function Wc(e,t,n,i,a,r=a(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=o:a(c.date)>=r)).sort((c,d)=>c.date-d.date).slice(0,n),l=s.flatMap(c=>[ne(c.temperature),ne(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function Rc(e){let t=ei(e,ns),n=G("div","sw-canvas"),i=G("div","sw-clock"),a=G("time"),r=G("span");i.append(a,r),i.hidden=!0;let o=G("div","sw-current"),s=G("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=G("div"),c=G("div","sw-name"),d=G("div","sw-condition");l.append(c,d);let f=G("button","sw-current-temperature");f.type="button";let g=G("span"),m=G("span","sw-current-unit");f.append(g,m),o.append(s,l,f);let x=G("div","sw-current-metrics"),h=G("div","sw-toolbar"),b=G("div","sw-tabs");re(b,"role","group"),h.appendChild(b);let v=G("div","sw-forecast"),w=G("div","sw-status");re(w,"role","status");let _=G("div","sw-message"),A=G("ha-icon"),z=G("span");re(_,"role","status"),re(A,"aria-hidden","true"),_.append(A,z),_.hidden=!0;let C=G("div","sw-detail");re(C,"aria-live","polite");let S=G("span","sw-detail-title");C.appendChild(S),n.append(i,o,x,h,v,w,_,C),t.appendChild(n);let u={host:t,canvas:n,current:o,currentIcon:s,name:c,condition:d,temperature:f,temperatureValue:g,temperatureUnit:m,metrics:x,toolbar:h,tabs:b,forecast:v,status:w,detail:C,detailTitle:S,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};u.moreInfo=(T,k)=>{T.stopPropagation(),k&&ze(u.hass,e.host,k,{action:"more-info"},T.currentTarget)},f.addEventListener("click",T=>u.moreInfo(T,u.temperatureEntity)),u.stopSubscription=()=>{let T=u.subscription;T&&(T.active=!1,T.unsubscribe&&Promise.resolve(T.unsubscribe()).catch(()=>{}),u.subscription=null)},u.dispose=()=>{u.disposed=!0,u.stopSubscription(),u.connection?.removeEventListener?.("ready",u.retryForecast),clearTimeout(u.clockTimer),document.removeEventListener("visibilitychange",u.visibility),t.remove()},u.scheduleClock=()=>{if(clearTimeout(u.clockTimer),u.disposed||document.hidden)return;let T=u.layout==="strip"?6e4:36e5;u.clockTimer=setTimeout(()=>{u.render(!0),u.scheduleClock()},T-Date.now()%T+20)},u.visibility=()=>{document.hidden||u.render(!0),u.scheduleClock()},document.addEventListener("visibilitychange",u.visibility),u.retryForecast=()=>{u.phase!=="error"||u.disposed||(u.subscriptionKey=null,u.subscribe(),u.render())},u.subscribe=()=>{u.phase==="error"&&u.weather!==u.failedWeather&&(u.subscriptionKey=null);let T=[u.connection,u.entity,u.period,!!fa(u.weather),u.types.includes(u.period)];if(u.subscriptionKey&&T.every((N,L)=>N===u.subscriptionKey[L]))return;if(u.stopSubscription(),u.subscriptionKey=T,u.phase=fa(u.weather)?u.types.includes(u.period)?"loading":"unsupported":"unavailable",u.phase==="unavailable"?u.forecasts={}:u.phase==="unsupported"&&delete u.forecasts[u.period],u.phase!=="loading"||!u.connection?.subscribeMessage){u.phase==="loading"&&(u.phase="unavailable");return}let k=u.subscription={active:!0};u.connection.subscribeMessage(N=>{!k.active||u.disposed||(u.forecasts[u.period]=Array.isArray(N.forecast)?N.forecast:[],u.recordInputs=null,u.phase="ready",u.render(!0))},{type:"weather/subscribe_forecast",forecast_type:u.period,entity_id:u.entity}).then(N=>{k.active?k.unsubscribe=N:Promise.resolve(N()).catch(()=>{})}).catch(()=>{!k.active||u.disposed||(u.forecasts[u.period]=[],u.failedWeather=u.weather,u.phase="error",u.render(!0))})},u.readCurrent=T=>{let k=u.weather,N=fa(k)?T==="condition"?k.state:k.attributes?.[T]:null,L={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[T],F=k?.attributes?.[L]??(T==="humidity"?"%":"");return{value:T==="condition"?N:ne(N),unit:F,entity:u.entity}},u.date=(T,k)=>{let N="date|"+k;return u.formatters.has(N)||u.formatters.set(N,new Intl.DateTimeFormat(k==="key"?"en-CA":u.language,{timeZone:u.timeZone,...k==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:k==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(u.hass.locale?.time_format)?{hourCycle:u.hass.locale.time_format==="12"?"h12":"h23"}:{}}:k==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:k==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),u.formatters.get(N).format(T)},u.conditionName=T=>T?u.hass.localize?.("component.weather.entity_component._.state."+T)||u.labels.conditions[T]||T:u.labels.unavailable;let j={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};u.icon=(T,k)=>{re(T,"icon","mdi:"+(j[k]||"weather-cloudy")),T.style.color=["sunny","partlycloudy","clear-night"].includes(k)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(k)?"var(--sw-rain)":"var(--sw-cloud)"};let y={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return u.render=(T=!1)=>{if(u.disposed)return;let k=new Date,N=u.layout==="strip"&&u.options.message_entity?u.hass.states[u.options.message_entity]?.state?.trim():"",L=N&&N!=="unknown"&&N!=="unavailable"?N:"",F=[di(u.hass,u.entity),L,u.optionsKey,u.weather,u.language,u.numberFormat,u.timeZone,u.hass.locale?.time_format,u.hass.config?.unit_system?.temperature,u.forecasts[u.period],u.period,u.phase,u.selected,Math.floor(k.getTime()/36e5)];if(!T&&u.inputs&&F.length===u.inputs.length&&F.every((O,V)=>O===u.inputs[V]))return;if(u.inputs=F,n.classList.toggle("message-slot",u.layout==="strip"&&!!u.options.message_entity),_.hidden=!L,Se(z,L),L){_.title=L;let V=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(L)?"mdi:cake-variant-outline":"mdi:message-text-outline";A.icon!==V&&(A.icon=V)}i.hidden=u.layout!=="strip",i.hidden||(Se(a,u.date(k,"hour")),a.dateTime=k.toISOString(),Se(r,u.date(k,"shortdate")));let W=u.layout!=="strip"&&(u.options.show_current??u.layout==="summary");if(u.current.hidden=!W,n.style.height=u.layout==="strip"&&Number.isFinite(u.options.strip_height)?u.options.strip_height+"px":"",re(n,"data-layout",u.layout),re(n,"aria-label",u.options.name||u.configName||u.labels.weather),W){let O=u.readCurrent("temperature"),V=u.readCurrent("condition");Se(u.name,u.options.name||u.configName||u.weather?.attributes?.friendly_name||u.labels.weather),Se(u.condition,u.conditionName(V.value)),u.icon(u.currentIcon,V.value),Se(u.temperatureValue,O.value===null?"—":Ve(u.hass,O.value,O.entity)),Se(u.temperatureUnit,O.value===null?"":O.unit),u.temperatureEntity=O.entity,re(u.temperature,"aria-label",u.labels.temperature+" · "+u.temperatureValue.textContent+" "+u.temperatureUnit.textContent)}let ge=new Set(["humidity","wind_speed"]),ee=[...ge].join("|");Object.entries(u.metricNodes).forEach(([O,V])=>{V.el.hidden=!W||!ge.has(O)});for(let O of ge){let V=u.metricNodes[O];if(!V){let fe=G("button","sw-metric");fe.type="button";let de=G("ha-icon");re(de,"icon","mdi:"+y[O]),re(de,"aria-hidden","true");let se=G("span");fe.append(de,se),u.metrics.appendChild(fe),V=u.metricNodes[O]={el:fe,value:se},fe.addEventListener("click",Ae=>u.moreInfo(Ae,V.entity))}let K=u.readCurrent(O);V.el.hidden=!W||K.value===null,V.entity=K.entity,Se(V.value,typeof K.value=="string"?K.value:(K.value===null?"—":Ve(u.hass,K.value,K.entity))+(K.value===null||!K.unit?"":" "+K.unit)),re(V.el,"aria-label",u.labels[O]+" · "+V.value.textContent),re(V.el,"title",u.labels[O]),u.metricOrder!==ee&&u.metrics.appendChild(V.el)}u.metricOrder=ee,u.metrics.hidden=!W||!Object.values(u.metricNodes).some(O=>!O.el.hidden);for(let[O,V]of Object.entries(u.tabNodes))V.hidden=u.layout!=="summary"||!u.types.includes(O);for(let O of u.types){if(!u.tabNodes[O]){let K=G("button","sw-tab");K.type="button",u.tabs.appendChild(K),u.tabNodes[O]=K,K.addEventListener("click",fe=>{fe.stopPropagation(),u.period!==O&&(u.period=O,u.selected=0,u.selectedDate=null,u.subscribe(),u.render(!0))})}let V=u.tabNodes[O];Se(V,u.labels[O]),re(V,"aria-pressed",u.period===O),V.hidden=u.layout!=="summary"}u.tabs.hidden=u.layout!=="summary"||u.types.length<2,u.toolbar.hidden=u.tabs.hidden,re(u.tabs,"aria-label",u.labels.forecast);let I=u.weather?.attributes?.temperature_unit||u.hass.config?.unit_system?.temperature||"",q=u.date(k,"key"),X=L?Math.min(u.count,2):u.count,oe=[u.forecasts[u.period],u.period,u.timeZone,X,Math.floor(k.getTime()/36e5),["loading","ready"].includes(u.phase)];if(!u.recordInputs||oe.some((O,V)=>O!==u.recordInputs[V])){let O=oe[5]?u.forecasts[u.period]||[]:[];u.recordCache=Wc(O,u.period,X,k,V=>u.date(V,"key"),q),u.recordInputs=oe}let{records:Y,minimum:xe,maximum:me}=u.recordCache;if(u.selectedDate){let O=Y.findIndex(V=>V.datetime===u.selectedDate);u.selected=O<0?0:O}u.selected=Math.min(u.selected,Math.max(0,Y.length-1)),u.selectedDate=Y[u.selected]?.datetime||null,u.records=Y;let ie=me-xe;if(Y.forEach((O,V)=>{let K=u.entries[V];if(!K){let we=G("button","sw-entry");we.type="button";let je=G("span","sw-entry-label"),E=G("ha-icon","sw-entry-icon");re(E,"aria-hidden","true");let P=G("span","sw-high"),$=G("span","sw-low"),R=G("span","sw-range"),H=G("span","sw-range-fill"),Z=G("span","sw-range-point");re(R,"aria-hidden","true"),R.append(H,Z),we.append(je,E,P,$,R),u.forecast.appendChild(we),K=u.entries[V]={el:we,label:je,icon:E,high:P,low:$,range:R,fill:H,point:Z},we.addEventListener("click",te=>{te.stopPropagation(),u.selected=V,u.selectedDate=u.records[V]?.datetime,u.render(!0),u.layout==="strip"&&u.moreInfo(te,u.entity)})}let fe=ne(O.temperature),de=ne(O.templow),se=u.date(O.date,"key")===q?u.labels.today:u.date(O.date,"day"),Ae=u.period==="hourly"?u.date(O.date,"hour"):se+(u.period==="twice_daily"?`
`+(O.is_daytime===!1?u.labels.night:u.labels.day):"");Se(K.label,Ae),u.icon(K.icon,O.condition),Se(K.high,fe===null?"—":Ve(u.hass,fe,u.entity)+"°"),Se(K.low,u.period==="hourly"?"":de===null?"—":Ve(u.hass,de,u.entity)+"°"),K.low.hidden=u.period==="hourly"&&u.layout!=="ranges",K.el.hidden=!1;let ue=fe!==null&&de!==null&&fe!==de;K.fill.hidden=!ue,K.point.hidden=ue||fe===null,K.fill.style.left=(Math.min(fe??0,de??0)-xe)/ie*100+"%",K.fill.style.width=Math.abs((fe??0)-(de??0))/ie*100+"%",K.point.style.left=((fe??0)-xe)/ie*100+"%",re(K.el,"aria-pressed",V===u.selected),re(K.el,"aria-label",u.date(O.date,"full")+(u.period==="hourly"?" "+u.date(O.date,"hour"):u.period==="twice_daily"?" "+(O.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(O.condition)+" · "+u.labels.maximum+" "+K.high.textContent+(u.period==="hourly"?"":" · "+u.labels.minimum+" "+K.low.textContent)+" "+I)}),u.entries.slice(Y.length).forEach(O=>{O.el.hidden=!0}),u.forecast.hidden=!Y.length,u.status.hidden=!!Y.length,Se(u.status,u.labels[u.phase]||u.labels.empty),u.detail.hidden=u.layout==="strip"||u.options.show_details===!1||!Y.length,Y.length){let O=Y[u.selected];Se(u.detailTitle,(u.period==="hourly"?u.date(O.date,"hour"):u.date(O.date,"full"))+(u.period==="twice_daily"?" · "+(O.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(O.condition));let V={precipitation_probability:{icon:"water-outline",unit:"%",name:u.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:u.weather?.attributes?.precipitation_unit||"",name:u.labels.precipitation},wind_speed:{icon:"weather-windy",unit:u.weather?.attributes?.wind_speed_unit||"",name:u.labels.wind_speed}};for(let[K,fe]of Object.entries(V)){let de=u.detailNodes[K];if(!de){let Ae=G("span","sw-detail-metric"),ue=G("ha-icon"),we=G("span");re(ue,"icon","mdi:"+fe.icon),re(ue,"aria-hidden","true"),Ae.append(ue,we),C.appendChild(Ae),de=u.detailNodes[K]={el:Ae,value:we}}let se=ne(O[K]);de.el.hidden=se===null,Se(de.value,(se===null?"—":Ve(u.hass,O[K]))+(se===null||!fe.unit?"":" "+fe.unit)),re(de.el,"aria-label",fe.name+" · "+de.value.textContent),re(de.el,"title",fe.name)}}},u}function is(e){ii.get(e)?.dispose(),ii.delete(e)}function as(e,t,n){let i=ii.get(e),a=!i;i||(i=Rc(e),ii.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,ne(i.options.count)??(i.layout==="strip"?3:6))));let o=ni(n),s=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[o,s,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=o,i.numberFormat=s,i.timeZone=l;let d=o.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let f=i.options.entity||t.entity,g=n.connection;(i.entity!==f||i.connection!==g)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=f,i.connection=g,i.period=null,g?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[f];let m=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,x])=>m&x).map(([x])=>x),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),ti(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var rs=`
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --swr-surface: ${B.background};
  --swr-accent: var(--signature-wind-rose-color,#4db6ac);
  --swr-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --swr-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--swr-surface)));
  font-family: ${B.fontFamily};
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: ${B.radius};
  border: ${B.border};
  box-shadow: ${B.shadow};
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

`;var ai=new WeakMap;function Dc(e,t){let n=ne(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function os(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=ne(a.lu??a.lc),o=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function Bc(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:o=null,calmThreshold:s=0}){let l=os(e?.[i],C=>Dc(C,r)),c=a?os(e?.[a],ne):[],d=Array(16).fill(0),f=Array.from({length:16},()=>Array(4).fill(0)),g=Array(16).fill(0),m=Array(16).fill(null),x=0,h=0,b=t,v=null,w=null,_=0,A=0;for(;b<n;){for(;x<l.length&&l[x].time<=b;)v=l[x++].value;for(;h<c.length&&c[h].time<=b;)w=c[h++].value;let C=Math.min(n,l[x]?.time??n,c[h]?.time??n),S=C-b;if(!a||w!==null&&w>=0){if(a&&w<=s)_+=S;else if(v!==null){let u=Math.round(v/22.5)%16;if(d[u]+=S,A+=S,a&&S>0&&(g[u]+=w*S,m[u]=Math.max(m[u]??w,w),o!==null)){let j=w*o;f[u][j<5?0:j<10?1:j<20?2:3]+=S}}}b=C}let z=A?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:f,speedTotals:g,speedMaxima:m,wind:A,calm:_,covered:A+_,dominant:z,start:t,end:n}}function Vc(e){let t=ei(e,rs),n=G("div","swr-card"),i=G("div","swr-toolbar"),a=G("div","swr-tabs");re(a,"role","group"),i.append(a);let r=G("div","swr-chart"),o=G("svg","swr-svg",!0);re(o,"viewBox","0 0 320 320"),re(o,"role","group");for(let k of[39,79,118]){let N=G("circle","swr-grid",!0);re(N,"cx",160),re(N,"cy",160),re(N,"r",k),o.append(N)}let s=G("path","swr-grid",!0);re(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(k,N)=>{let L=G("path","swr-band swr-band-"+N,!0);return re(L,"aria-hidden",!0),o.append(L),L})),c=Array.from({length:16},()=>{let k=G("path","swr-sector",!0);return re(k,"role","button"),o.append(k),k}),d=[[160,22],[298,160],[160,298],[22,160]].map(([k,N])=>{let L=G("text","swr-cardinal",!0);return re(L,"x",k),re(L,"y",N),o.append(L),L}),f=G("div","swr-tooltip");re(f,"role","status"),f.hidden=!0,r.append(o,f);let g=G("div","swr-legend");re(g,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((k,N)=>{let L=G("div","swr-legend-item"),F=G("span","swr-swatch swr-band-"+N),W=G("span");return re(F,"aria-hidden",!0),Se(W,k),L.append(F,W),g.append(L),W}),x=G("div","swr-legend-unit");Se(x,"km/h"),g.append(x);let h=G("div","swr-status");re(h,"role","status");let b=G("div","swr-footer"),v=G("div"),w=G("div","swr-frequency"),_=G("div","swr-calm"),A=G("div","swr-label"),z=G("div","swr-value");v.append(A,z);let C=G("div","swr-label"),S=G("div","swr-value");w.append(C,S);let u=G("div","swr-label"),j=G("div","swr-value");_.append(u,j),b.append(v,w,_),n.append(i,r,g,h,b),t.append(n);let y={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:o,sectors:c,bands:l,cardinals:d,tooltip:f,legend:g,legendLabels:m,status:h,footer:b,dominantLabel:A,dominantValue:z,frequencyLabel:C,frequencyValue:S,calm:_,calmLabel:u,calmValue:j,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};y.clearTimer=()=>{clearTimeout(y.timer),y.timer=null},y.active=()=>!y.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let T=y.active();return y.resize=new ResizeObserver(()=>{let k=y.active();T!==k&&(T=k,k?y.load():y.clearTimer())}),y.resize.observe(t),y.schedule=()=>{if(y.clearTimer(),y.active()&&y.directionEntity&&typeof y.hass.callWS=="function"){let k=y.cache.get(y.period),N=y.retryAt||(k?.loadedAt||Date.now())+y.refresh*1e3,L=y.inFlight?y.refresh*1e3:Math.max(1e3,N-Date.now());y.timer=setTimeout(()=>{y.active()&&y.load()},L)}},y.dispose=()=>{y.disposed=!0,y.generation++,y.clearTimer(),y.cache.clear(),y.resize.disconnect(),y.connection?.removeEventListener?.("ready",y.retryHistory),document.removeEventListener("visibilitychange",y.visibility),t.remove()},y.retryHistory=()=>{y.phase!=="error"||y.disposed||(y.retryAt=0,y.load())},y.visibility=()=>{document.hidden?y.clearTimer():y.active()&&y.load()},document.addEventListener("visibilitychange",y.visibility),n.addEventListener("click",k=>{k.stopPropagation()}),r.addEventListener("click",k=>{c.includes(k.target)||(y.selected=null,y.hovered=null,y.render())}),c.forEach((k,N)=>{let L=()=>{y.hovered=null,y.selected=y.selected===N?null:N,y.render()};k.addEventListener("pointerenter",F=>{F.pointerType!=="touch"&&(y.hovered=N,y.render())}),k.addEventListener("pointerleave",()=>{y.hovered=null,y.render()}),k.addEventListener("click",F=>{F.stopPropagation(),L()}),k.addEventListener("keydown",F=>{F.key==="Enter"||F.key===" "?(F.preventDefault(),F.stopPropagation(),L()):F.key==="Escape"&&(y.selected=null,y.hovered=null,y.render())})}),y.load=async()=>{if(y.clearTimer(),!y.active())return;if(!y.directionEntity||typeof y.hass.callWS!="function"){y.phase="configuration",y.render();return}let k=y.period,N=y.cache.get(k);if(N&&Date.now()-N.loadedAt<y.refresh*1e3){y.phase="ready",y.render(),y.schedule();return}if(y.retryAt>Date.now()){y.render(),y.schedule();return}if(y.inFlight){y.schedule();return}let L=++y.generation,F=Date.now(),W=F-k*36e5;y.inFlight=!0,y.phase=N?"ready":"loading",y.render();try{let ge=await y.hass.callWS({type:"history/history_during_period",start_time:new Date(W).toISOString(),end_time:new Date(F).toISOString(),entity_ids:[...new Set([y.directionEntity,y.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(y.disposed||L!==y.generation)return;y.cache.set(k,{data:Bc(ge,W,F,y),loadedAt:Date.now()}),y.retryAt=0,y.phase="ready"}catch{if(y.disposed||L!==y.generation)return;y.phase="error",y.retryAt=Date.now()+y.refresh*1e3}finally{!y.disposed&&L===y.generation&&(y.inFlight=!1,y.render(),y.schedule())}},y.format=k=>y.number.format(k),y.duration=(k,N=!1)=>{let L=Math.round(k/6e4);return L<60?y.format(L)+" min":y.format(Math.floor(L/60))+" h"+(L%60?" "+(N?y.format(L%60).padStart(2,y.format(0)):y.format(L%60)+" min"):"")},y.sectorPath=(k,N,L=6)=>{let F=(ee,I)=>{let q=(I-90)*Math.PI/180;return[160+ee*Math.cos(q),160+ee*Math.sin(q)].map(X=>X.toFixed(2)).join(" ")},W=k*22.5-9.5,ge=k*22.5+9.5;return"M "+F(L,W)+" L "+F(N,W)+" A "+N.toFixed(2)+" "+N.toFixed(2)+" 0 0 1 "+F(N,ge)+" L "+F(L,ge)+" A "+L.toFixed(2)+" "+L.toFixed(2)+" 0 0 0 "+F(L,W)+" Z"},y.render=()=>{if(y.disposed)return;let k=[y.phase,y.period,y.cache.get(y.period)?.loadedAt,y.selected,y.hovered,y.formatKey,y.inFlight,y.showPeriodButtons].join("|");if(y.renderKey===k)return;y.renderKey=k,i.hidden=!y.showPeriodButtons,Se(A,y.labels.dominant),Se(C,y.labels.frequency),Se(u,y.labels.calmShort),_.hidden=!y.speedEntity,re(b,"data-has-calm",!!y.speedEntity),re(a,"aria-label",y.labels.period),re(o,"aria-label",y.labels.rose),[1,24,168].forEach((ee,I)=>{let q=y.tabNodes[I];q||(q=G("button","swr-tab"),q.type="button",a.append(q),y.tabNodes[I]=q,q.addEventListener("click",X=>{X.stopPropagation(),y.period!==ee&&(y.period=ee,y.selected=null,y.hovered=null,y.generation++,y.inFlight=!1,y.retryAt=0,y.load())})),Se(q,y.labels.tabs[I]),re(q,"aria-pressed",y.period===ee)}),d.forEach((ee,I)=>Se(ee,y.labels.cardinals[I]));let N=y.cache.get(y.period),L=N?.data,F=y.phase==="ready"&&L?.wind>0;r.hidden=!F,h.hidden=F,f.hidden=!0;let W=F&&y.speedEntity&&y.speedFactor!==null;if(g.hidden=!W,re(o,"data-speed-bands",!!W),re(g,"aria-label",y.labels.speedBands),re(n,"aria-busy",!!y.inFlight),Se(h,y.phase==="ready"?L?.calm>0?y.labels.calm:y.labels.empty:y.labels[y.phase]||y.labels.loading),Se(z,F?y.labels.directions[L.dominant]:y.phase==="ready"&&L?.calm>0?y.labels.calmShort:"—"),Se(S,F?y.format(L.bins[L.dominant]/L.wind*100)+" %":"—"),Se(j,y.speedEntity&&y.phase==="ready"&&L?.covered>0?y.duration(L.calm,!0):"—"),re(b,"title",L&&y.phase==="ready"?y.labels.coverage+" "+y.duration(L.covered)+" / "+y.duration(L.end-L.start)+(y.speedEntity?" · "+y.labels.calmShort+" "+(L.covered>0?y.duration(L.calm):"—"):""):""),re(b,"aria-description",b.getAttribute("title")),!F)return;let ge=y.formatKey+"|"+y.speedUnit+"|"+!!W;if(y.chartData!==L||y.chartKey!==ge){y.chartData=L,y.chartKey=ge;let ee=Math.max(...L.bins);y.sectorDetails=c.map((I,q)=>{let X=L.bins[q],oe=X/L.wind*100,Y=y.labels.directions[q]+" · "+y.format(oe)+" %",xe=y.speedEntity&&X?`
`+y.labels.mean+" : "+y.format(L.speedTotals[q]/X)+(y.speedUnit?" "+y.speedUnit:"")+`
`+y.labels.maximum+" : "+y.format(L.speedMaxima[q])+(y.speedUnit?" "+y.speedUnit:""):"",me=Y+" · "+y.duration(X)+xe,ie=0,O=V=>Math.sqrt(36+13888*V/ee);return l[q].forEach((V,K)=>{let fe=W?L.speedBins[q][K]:0;re(V,"d",fe?y.sectorPath(q,O(ie+fe),O(ie)):""),ie+=fe}),re(I,"d",X?y.sectorPath(q,Math.sqrt(36+13888*X/ee)):""),re(I,"tabindex",X?0:-1),re(I,"aria-hidden",!X),re(I,"aria-label",me),xe?Y+`
`+y.labels.duration+" : "+y.duration(X)+xe:me})}c.forEach((ee,I)=>{re(ee,"aria-pressed",y.selected===I),(y.hovered??y.selected)===I&&L.bins[I]&&(Se(f,y.sectorDetails[I]),f.hidden=!1)})},y}function ss(e){ai.get(e)?.dispose(),ai.delete(e)}function ls(e,t,n){let i=ai.get(e);i||(i=Vc(e),ai.set(e,i)),i.hass=n;let a=t,r=t.entity,o=a.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,d=a.show_period_buttons!==!1,f=[r,o,s].join("|"),g=i.connection!==n.connection;g&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==f||g)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=f,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let m=ni(n),x=m.toLowerCase().startsWith("fr"),h=n.locale?.number_format,b=m+"|"+h;i.formatKey!==b&&(i.number=Ie(n,1),i.formatKey=b),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let v=f+"|"+c;i.active()?i.loadKey!==v||!i.timer&&!i.inFlight?(i.loadKey=v,i.load()):i.render():i.clearTimer(),ti(i,n,t)}var cs=`:host {display:block; min-width:0}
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
  border-radius: ${B.radius} !important;
  border: ${B.border} !important;
  box-shadow: ${B.shadow};
  background: ${B.background};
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
  font-family: ${B.fontFamily};
  color:var(--primary-text-color);
  font-weight:var(--signature-font-weight-normal,400);
  --sf-surface: ${B.background};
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
`;var ri=[1,2,3,4,5,6],Hc=0;function ye(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function cn(e,t){e.textContent!==t&&(e.textContent=t)}function Le(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&ye(i,"class",t),i}var ga=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function ds(e,t,n){let i=n/(ga(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function Kc(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,ga(t,a)*.78,ga(a,n)*.56),o=ds(a,t,r),s=ds(a,n,r);i+=` L${o.join(" ")} Q${a.join(" ")} ${s.join(" ")}`}return`${i} L${n.join(" ")}`}function Uc(e,t){let n=Le("g","sf-edge",!0),i=Le("defs",void 0,!0),a=Le("linearGradient",void 0,!0);ye(a,"id",t+"-light");for(let[c,d]of[["0%","0"],["66%",".88"],["100%","1"]]){let f=Le("stop","sf-reflection-color",!0);ye(f,"offset",c),ye(f,"stop-opacity",d),a.appendChild(f)}let r=Le("mask",void 0,!0);ye(r,"id",t+"-mask"),ye(r,"maskUnits","userSpaceOnUse");for(let[c,d]of[["x",0],["y",0],["width","100%"],["height","100%"]])ye(r,c,d);let o=Le("path","sf-mask-stroke",!0);r.appendChild(o),i.append(a,r);let s=Le("path","sf-line",!0),l=Le("g","sf-reflections",!0);return ye(l,"mask",`url(#${t}-mask)`),n.append(i,s,l),e.appendChild(n),{group:n,line:s,maskStroke:o,pulses:l,gradient:t+"-light",particles:[]}}function us(e){let t=Le("style");t.textContent=cs;let n=Le("ha-card"),i=Le("div","sf-canvas");ye(i,"role","group");let a=Le("svg","sf-wires",!0);ye(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o="signature-flow-"+ ++Hc,s=g=>{g.key==="Tab"&&ye(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",d=g=>{let m=(g.animation?.currentTime??0)%1e3/1e3;return g.motionDirection<0?1-m:m},f=(g,m)=>{g.animation.currentTime=Math.min((g.motionDirection<0?1-m:m)*1e3,999.9999)};r.updateMotion=g=>{let m=!!(g.direction&&!g.hidden&&g.length&&g.speed),x=r.motionPreference?.matches;if(!m||x){g.particles.forEach(z=>{ye(z.flow,"display","none"),x?(z.animation?.cancel(),z.animation=null):z.animation&&z.animation.playState!=="paused"&&z.animation.pause()});return}if(!c||document.hidden){for(let{animation:z}of g.particles)z&&z.playState!=="paused"&&z.pause();return}let h=Math.min(24,Math.max(8,g.length*.6)),b=Math.min(g.demand,Math.max(1,Math.floor(g.length/(h+12)))),v=g.count!==b||g.spacedLength!==g.length,w=g.particles[0]?.animation?d(g.particles[0]):0;for(;g.particles.length<b;){let z=Le("g","sf-flow",!0),C=Le("rect","sf-reflection",!0);ye(C,"fill",`url(#${g.gradient})`),ye(C,"y",-2.7),ye(C,"height",5.4),ye(C,"rx",2.7),z.appendChild(C),z.style.setProperty("offset-path",g.motion),g.pulses.appendChild(z),g.particles.push({flow:z,reflection:C})}let _=g.direction<0?"reverse":"normal",A=g.speed/g.length;g.particles.forEach((z,C)=>{if(ye(z.flow,"display",C<b?"inline":"none"),C>=b){z.animation&&z.animation.playState!=="paused"&&z.animation.pause();return}ye(z.reflection,"width",h),ye(z.reflection,"x",2.7-h);let S=v||!z.animation?(w+C/b)%1:d(z);z.animation?(z.motionDirection!==g.direction||v)&&(z.motionDirection!==g.direction&&z.animation.effect.updateTiming({direction:_}),z.motionDirection=g.direction,f(z,S)):(z.animation=z.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:_}),z.motionDirection=g.direction,z.rate=null,f(z,S)),z.rate!==A&&(z.animation.updatePlaybackRate(A),z.rate=A),z.animation.playState==="paused"&&z.animation.play()}),g.count=b,g.spacedLength=g.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=g=>{typeof requestAnimationFrame=="function"&&((g===void 0?ri:[g]).forEach(m=>r.fitTargets.add(m)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let m=[...r.fitTargets].filter(b=>!r.nodes[b].el.hidden),x=m.map(b=>r.nodes[b]);r.fitTargets.clear(),x.forEach(b=>{b.number.style.fontSize=""});let h=x.map(b=>{let v=b.number.getBoundingClientRect().width,w=b.value.parentElement.getBoundingClientRect().width-b.unit.getBoundingClientRect().width-2;return v>w&&w>0?parseFloat(getComputedStyle(b.value).fontSize)*w/v:null});x.forEach((b,v)=>{h[v]!==null&&(b.number.style.fontSize=h[v]+"px")}),r.updateLeftConnections(m)})))},r.updateLeftConnections=(g=[1,2,3])=>{if(!r.center)return;let m=g.filter(w=>[1,2,3].includes(w)&&!r.edges[w].hidden&&(w===2||i.classList.contains("sf-narrow")));if(!m.length)return;let{x,y:h}=r.center,b=i.getBoundingClientRect().left;m.map(w=>{let _=r.nodes[w],A=w===2?h:r.center[w],z=(_.unit.textContent?_.unit:_.number).getBoundingClientRect().right,C=Math.min(x-10,z-b+12);return[w,w===2?[[C,h],[x,h]]:[[C,A],[x,A],[x,h]]]}).forEach(([w,_])=>r.route(w,_))},r.draw=()=>{let g=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",g);let m=i.getBoundingClientRect();if(!m.width||!m.height)return;let x=m.width-(g?8:0);i.classList.toggle("sf-narrow",x<460),i.classList.toggle("sf-small",x<352);let h=S=>{let u=r.nodes[S].el.getBoundingClientRect();return{left:u.left-m.left,right:u.right-m.left,top:u.top-m.top,bottom:u.bottom-m.top,cx:(u.left+u.right)/2-m.left,cy:(u.top+u.bottom)/2-m.top}},b=h(1),v=h(3),w=h(5),_=m.width/2,A=m.height*r.middlePosition/100;r.center={x:_,y:A,1:b.cy,3:v.cy},ye(a,"viewBox","0 0 "+m.width+" "+m.height);let z=r.route=(S,u)=>{let j=r.edges[S],y=Kc(u);if(j.line.getAttribute("d")===y)return;let T=j.length&&j.points?.length===u.length&&j.points.slice(1).every((F,W)=>F[0]===u[W+1][0]&&F[1]===u[W+1][1]),k=j.particles[0],N=T&&k?.animation?(1-d(k))*j.length:null;ye(j.line,"d",y),ye(j.maskStroke,"d",y);let L='path("'+y+'")';j.motion=L,j.particles.forEach(F=>F.flow.style.setProperty("offset-path",L)),j.length=j.line.getTotalLength(),j.points=u,N!==null&&j.length&&f(k,Math.max(0,Math.min(1,1-N/j.length))),r.updateMotion(j)},C=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!C&&z(1,[[_,b.bottom],[_,A]]),r.updateLeftConnections(),r.edges[5].hidden||z(5,[[_,A],[w.left,A]]),!r.edges[3].hidden&&!C&&z(3,[[_,v.top],[_,A]]);for(let S of[4,6]){if(r.edges[S].hidden)continue;let u=h(S);if(S===4){let j=r.nodes[S],y=Math.max(0,j.label.getBoundingClientRect().top-m.top-u.top),T=Math.max(j.number.getBoundingClientRect().bottom,j.unit.textContent.trim()?j.unit.getBoundingClientRect().bottom:-1/0,j.secondary.textContent.trim()?j.secondary.getBoundingClientRect().bottom:-1/0)-m.top,k=Math.max(0,u.bottom-T-y);z(S,[[u.cx,u.bottom-k],[u.cx,w.top-k]])}else z(S,[[u.cx,u.top],[u.cx,w.bottom]])}r.fitValues(),ye(r.junction,"cx",_),ye(r.junction,"cy",A)};for(let g of ri){let m=Le("div","sf-node sf-slot-"+g),x=Le("span","sf-icon"),h=Le("ha-icon");h.setAttribute("aria-hidden","true"),x.appendChild(h),x.appendChild(Le("ha-ripple"));let b=Le("span","sf-content"),v=Le("span","sf-label"),w=Le("span","sf-value"),_=Le("span"),A=Le("span","sf-unit");w.append(_,A);let z=Le("span","sf-secondary");for(let C of[m,w,z])C.dataset.pinIndex=String(g);b.append(v,w,z),m.append(x,b),i.appendChild(m),r.nodes[g]={el:m,icon:h,label:v,value:w,number:_,unit:A,secondary:z,iconBox:x},r.edges[g]=Uc(a,o+"-"+g)}return r.junction=Le("circle","sf-junction",!0),ye(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(g=>{let{intersectionRect:m}=g.at(-1),x=m.width>0&&m.height>0;c!==x&&(c=x,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(g=>g.particles.forEach(m=>m.animation?.cancel()))},r}var ba=(e,t,n)=>Math.min(n,Math.max(t,e)),oi=new WeakMap,fs=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function Jc(e,t){if(typeof e!="string")return;if(fs.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function ps(e,t,n,i,a){let r=n[i],o=Jc(r,a),s=o&&e.states?.[o],l=typeof r=="string"&&fs.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,d,f="";if(l){let g=ne(s?.state),m=g===null?null:ne(g*(ne(i==="primary"?t.primary_scale:1)??1));if(m!==null)d=m===g?Ne(e,o).value:Ve(e,m,o),f=String(c??s.attributes?.unit_of_measurement??"");else{let x=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),h=(e.locale?.language||e.language||"").startsWith("fr");d=x?i==="primary"?"—":h?"Indisponible":"Unavailable":s.state}}else{let g=t[i];d=String((g&&typeof g=="object"?g.text:g)??"").trim(),d?f=String(c??""):i==="primary"&&(d="—")}return{entity:o,state:s,direct:l,value:d,unit:f}}function Gc(e,t,n,i){let a=n.direct?n.state:void 0,r=ne(a?.state),o=ne(e.primary_scale)??1,s=r===null?null:ne(r*o*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,ne(e.deadband)??0),d=e.animate===!1||s===null||Math.abs(s)<=c?0:Math.sign(s),f=(A,z)=>ne(e.animation?.[A])??ne(t.animation?.[A])??z,g=ba(Math.floor(f("max_arrows",5)),1,12),m=Math.max(1,f("reference",1e4)),x=l==="kW"?1e3:l==="MW"?1e6:1,h=Math.min(1,Math.abs(s??0)*x/m),b=1+(g-1)*h,v=i===void 0||Math.abs(b-i)>.6?Math.round(b):i,w=Math.max(1,f("speed",24)),_=d?Math.round(w*(1+1.6*Math.sqrt(h))):w;return{direction:d,demand:ba(v,1,g),speed:_}}function ha(e,t,n,i,a,r){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:a[r+"tap_action"]??o,hold_action:a[r+"hold_action"]??o,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};be(e,t,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return ye(e,"aria-disabled",!l),ye(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function ms(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:gn(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&Ee(t,n,i),e.badge&&e.iconBox.append(e.badge))}function gs(e,t,n,i=t){let a=oi.get(e);(!a||a.host.parentNode!==e)&&(xa(e),a=us(e),oi.set(e,a));let r=a.hass,o=a.config===t&&a.original===i&&r&&r.language===n.language&&_t(r,n)&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let s=t.slots||{},l=h=>!!(s[h]&&s[h].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),f=l(3)||l(6),g=d===f?50:d?75:25,m=ba(ne(t.height)??310,280,600),x=!a.drawn||g!==a.middlePosition||m!==a.height;a.middlePosition=g,a.height=m,a.host.style.setProperty("--sf-full-height",m+"px"),ye(a.host,"data-sf-rows",1+Number(d)+Number(f)),a.canvas.style.setProperty("--sf-middle-position",g+"%"),ye(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let h of ri){let b=a.nodes[h],v=a.edges[h],w=s[h]||{},_=i.slots?.[h]||w,A=!l(h),z=A||[4,6].includes(h)&&!l(5);if((b.el.hidden!==A||v.hidden!==z)&&(x=!0),b.el.hidden=A,v.hidden=z,ye(v.group,"display",z?"none":"inline"),A){v.wasHidden=!0,a.updateMotion(v);continue}if(o&&b.sourceIds&&b.sourceIds.every((W,ge)=>n.states?.[W]===b.sourceStates[ge])){ms(b,n,t,b.sourceIds);continue}let C=ps(n,w,_,"primary",t.entity),S=ps(n,w,_,"secondary",t.entity),u=S.value+(S.unit?" "+S.unit:""),j=String(w.name??C.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+h),y=pe(w.color,"var(--secondary-text-color, #676767)"),T=w.icon||C.state?.attributes?.icon||"mdi:flash",k=Gc(w,t,C,v.demand),N=v.wasHidden!==z||v.direction!==k.direction||v.speed!==k.speed||v.demand!==k.demand;Object.assign(v,k,{wasHidden:z}),b.el.style.getPropertyValue("--sf-color")!==y&&(b.el.style.setProperty("--sf-color",y),v.group.style.setProperty("--sf-color",y)),(b.number.textContent!==C.value||b.unit.textContent!==(C.unit?" "+C.unit:""))&&a.fitValues(h),h===4&&b.secondary.textContent!==u&&(x=!0),cn(b.label,j),cn(b.number,C.value),cn(b.unit,C.unit?" "+C.unit:""),cn(b.secondary,u),ye(b.secondary,"title",u),ye(b.icon,"icon",T),ye(v.group,"data-direction",k.direction),N&&a.updateMotion(v);let L=[...new Set([C.entity,S.entity].filter(Boolean))];b.sourceIds=L,b.sourceStates=L.map(W=>n.states?.[W]),ms(b,n,t,L),ye(b.el,"aria-label",[j,C.value+(C.unit?" "+C.unit:""),u].filter(Boolean).join(" · ")),ye(b.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+j),ha(b.el,n,e.host,C.entity,w,""),ha(b.value,n,e.host,C.entity,w,"primary_");let F=ha(b.secondary,n,e.host,S.entity,w,"secondary_");b.secondary.classList.toggle("sf-detail",!!u&&F),u||ye(b.secondary,"tabindex",-1)}Fe(a.host,n,t,Ce(i)),ye(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),x&&a.draw(),a.drawn=!0}function xa(e){oi.get(e)?.dispose(),oi.delete(e)}var Ut=new WeakMap,si={action:"more-info"},hs=kn+Mt+`
:host([hidden]),[hidden]{display:none!important}
ha-card.equipment{display:block;position:relative;padding:0;min-height:0}
ha-card.hue-scene,ha-card.hue-brightness{border:0}
ha-card:is(.hue-scene,.hue-brightness)::after{content:'';position:absolute;inset:0;border:${B.border};border-radius:inherit;pointer-events:none}
.preset-main{width:100%;min-width:0;min-height:44px;text-align:start}
.name{white-space:normal;overflow-wrap:anywhere;font-weight:var(--signature-font-weight-semibold,600)}
.state{font-size:var(--signature-secondary-font-size,13px);color:var(--secondary-text-color);white-space:pre-line}
.hue-tile{width:100%;position:relative;display:grid;justify-items:center;align-content:center;overflow:hidden;border-radius:${B.radius};box-sizing:border-box}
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
`;function dn(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function li(e){let t=Ut.get(e);t&&(Ut.delete(e),t.delegated&&Cn(e))}function Xc(e,t){let n=Ut.get(e);if(n&&n.kind===t)return n;li(e);let i=p("style");i.textContent=hs;let a=p("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},Ut.set(e,n),n}function Yc(e,t,n){let i=Ce(t);e.badge??=p("span","badge-slot",e.card);let a=Ee(n,t,i);e.badge.replaceChildren(...a?[a]:[]),Fe(e.card,n,t,i)}function Zc(e,t,n){let i=Ut.get(e);if(i?.kind!=="animation"&&(li(e),i={kind:"animation",delegated:!0,root:e},Ut.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,o)=>{i.animations[o]&&(a[o]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=ys(n,t)),Sn(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=p("style","",e),i.style.textContent=hs),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let o=e.querySelector('[data-pin-index="'+(r+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function bs(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&!!n?.states?.[e.selection_entity]&&n.states[e.selection_entity].state===(e.name??t?.attributes?.friendly_name)&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function Qc(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function xs(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function ys(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return $e(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let o=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?o?"Éteinte":"Off":Number.isFinite(r)?xs(a)+" %":o?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?$e(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function ed(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function vs(e,t,n){let i=p("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?J("mdi:lightbulb"):null;a&&i.append(a);let r=p("span","name",i),o=t==="light"?p("span","state",i):null;return{button:i,name:r,state:o,icon:a,mode:t}}function ws(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:o}=bs(n,a,i),s=n.name??a?.attributes?.friendly_name??n.entity??"";M(e.name,s),e.button.disabled=!r,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",Qc(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:si;else{e.state.hidden=n.show_state===!1,M(e.state,ys(i,n));let c=wt(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?a?.state==="on"?pe(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=pe(n.icon_color,c?"rgb("+c.join(",")+")":d),pn(e.icon,!!c,i.themes?.darkMode),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:si}be(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function td(e,t,n,i){e.card.setAttribute("role","group"),e.card.setAttribute("aria-label",n.name??dn(i,"Scènes","Scenes"));let a=n.items??[],r=e.rows??=[];for(;r.length>a.length;)r.pop().button.remove();a.forEach((o,s)=>{let l=r[s];if(!l){l=r[s]=vs(e.card,"scene",s+1),l.button.className="scene-choice";let c=p("span","swatch");c.setAttribute("aria-hidden","true"),l.button.prepend(c)}ws(l,t,{selection_entity:n.selection_entity,selection_light:n.selection_light,tap_action:n.tap_action,double_tap_action:n.double_tap_action,hold_action:n.hold_action??si,...o},i)})}function _s(e,t,n,i,a){return hn(n,i,r=>{let o=e.config.entity,s=a(o,r);return s?ze(e.hass,t,o,s,n):!1})}function ya(e,t){return e.mode==="brightness"&&e.brightness_style==="graduated"&&e.entity?.startsWith("light.")&&vt(t)}function nd(e,t){let n=c=>`color-mix(in srgb,hsl(${c} 100% 50%) 90%,var(--ink))`,i=Xe(e.wrap,{intervals:20,markColor:c=>n(c*360)}),{input:a,scale:r}=i;r.classList.add("hue-scale"),a.dataset.pinIndex="3",i.setBounds(0,360,1);function o(c,d){r.toggleAttribute("data-unset",c==null),r.style.setProperty("--tone",n(c??0)),i.paint(c??0,c==null?dn(e.hass,"Aucune teinte","No hue"):c+"°",d)}let s=(c,d)=>({action:"perform-action",perform_action:"light.turn_on",target:{entity_id:c},data:{hs_color:[d,100]}}),l=_s(e,t,a,o,s);return a.addEventListener("pointerup",c=>{if(c.button!==0||a.disabled||!r.hasAttribute("data-unset"))return;let d=e.config.entity;ze(e.hass,t,d,s(d,0),a)!==!1&&o(0)}),(c,d)=>{let f=c.attributes.hs_color,m=c.state==="on"&&Number.isFinite(f?.[0])&&f[1]>0?Math.round(f[0]):null,x=m===0&&a.valueAsNumber===360?360:m;l(x,!["on","off"].includes(c.state),dn(e.hass,"Teinte","Hue")+" · "+d)}}function id(e,t,n,i){let a=p("div","brightness",e),r=p("div","brightness-header",a),o=p("button","preset-main",r),s=J("mdi:lightbulb");p("span","icon",o).append(s);let l=p("span","name",o),c=p("output","",o),d=p("button","switch",r);d.setAttribute("role","switch"),d.dataset.pinIndex="2",a.classList.toggle("graduated",n);let f=n?Xe(a,{intervals:20,majorEvery:5,labels:!0}):null,g=f?.input??p("input","solid",a);g.type="range",g.min="0",g.max="100",g.step="1",g.dataset.pinIndex="1";function m(h,b=!1){let v=h==null?"—":h+" %";f?f.paint(h??0,v,b):(b||(g.value=String(h??0)),g.style.setProperty("--brightness",g.value+"%"),g.setAttribute("aria-valuetext",v)),M(c,v)}let x={wrap:a,button:o,name:l,icon:s,power:d};return x.updateLevel=_s(x,t,g,m,ed),i&&(x.updateHue=nd(x,t)),d.addEventListener("click",()=>{let h=x.config.entity,b=x.hass.states[h]?.state==="on";ze(x.hass,t,h,{action:"perform-action",perform_action:b?"light.turn_off":"light.turn_on",target:{entity_id:h}},d)}),x}function ad(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=xs(a),{available:o}=bs(n,a,i),s=a?.attributes?.supported_color_modes,l=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(d=>d==="onoff"||d==="unknown");e.wrap.style.setProperty("--accent",pe(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let c=n.name??a?.attributes?.friendly_name??n.entity??"";M(e.name,c),e.power.hidden=n.show_power_switch!==!0,e.power.hidden||(e.power.disabled=!n.entity?.startsWith("light.")||!["on","off"].includes(a?.state),e.power.setAttribute("aria-checked",String(a?.state==="on")),e.power.setAttribute("aria-label",dn(i,"Marche/arrêt","Power")+" · "+(a?.attributes?.friendly_name||c))),e.updateLevel(r,l,dn(i,"Luminosité","Brightness")+" · "+c),e.updateHue?.(a,c),be(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??si})}function ks(e,t,n){let i=t.mode||"light";if(i==="animation"){Zc(e,t,n);return}let a=i==="brightness"&&t.brightness_style==="graduated",r=ya(t,n.states?.[t.entity]),o=Xc(e,"hue-"+i+(a?" graduated-control":"")+(r?" color-control":"")),s=e.host;i==="brightness"?(o.control??=id(o.card,s,a,r),ad(o.control,s,t,n)):i==="scene_grid"?td(o,s,t,n):(o.tile??=vs(o.card,i==="scene"?"scene":"light"),ws(o.tile,s,t,n)),Yc(o,t,n)}var ci=new WeakMap,zs=new WeakMap,As=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function va(e){return Array.isArray(e)?e.map(va):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,va(e[t])])):e}function rd(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!As(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:o,users:s,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(va(c));i.has(d)||i.set(d,c)}return i}function wa(e,t){let n=ci.get(e);n&&(ci.delete(e),n.session?.remove(n,t))}function Ss(e){wa(e,!1)}function Cs(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!o||!As(i.users,a)){wa(e,!0);return}let s=ci.get(e);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.options===i){s.config=t,s.hass=n;return}let l=rd(i,a,r),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.signature===c){Object.assign(s,{config:t,options:i,hass:n});return}wa(e,!0);let d={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:o,signature:c};if(ci.set(e,d),!l.size)return;let f=zs.get(o);f||zs.set(o,f=new Map);let g=JSON.stringify([a,c]),m=f.get(g);if(!m){let x=e.ownerDocument?.defaultView||window;m=mr(o,a,[...l.values()],x,()=>{f.get(g)===m&&f.delete(g)}),f.set(g,m)}d.session=m,m.add(d),m.start(d)}var od={compact:Sn,square:uo,thermostat:cr,cover:Tr,humidifier:$r,printer:Zr,gauge:ao,details:so,activities:vo,room:es,panel:ts,header:qo,navigation:Fo,weather:as,wind_rose:ls,flow:gs,hue:ks,schedule:Cr,heating:Nr},sd={compact:Cn,thermostat:dr,cover:qr,humidifier:Wr,printer:Qr,activities:yo,room:Qn,panel:Qn,header:Xn,navigation:Xn,weather:is,wind_rose:ss,flow:xa,hue:li,schedule:Er,heating:Pr},ld=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function cd(e,t){let n=["header","navigation"].includes(t)?oa(e):void 0,i=new Set([...Ce(e),...fn(e,n)]),a=new Set,r=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(r=!0),s.condition==="screen"&&typeof s.media_query=="string"&&a.add(s.media_query);for(let[l,c]of Object.entries(s))["pin","reactions"].includes(l)||(ld(c)?i.add(c):typeof c=="object"&&o(c))}}return o(e),{ids:[...i],queries:a,location:r}}var _a=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static async getConfigElement(){return await import("./ha-signature-editor.js?v=620b4763bba7d05a"),document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return Ea(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;Ma(t,n),t=Ca(t,n),this._stop(),this._config=t,this._styles=[],this._fields=So(t,this._styles),this._watch=cd(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;if(t==="compact"&&this._config?.compact_mode==="metrics")return 2;if(t==="humidifier")return this._config?.light_entity?4:2;if(t==="hue"&&this._config?.mode==="scene_grid")return Math.max(1,Math.ceil((this._config.items?.length??0)/2));if(t==="hue"&&this._config?.mode==="brightness")return ya(this._config,this._hass?.states?.[this._config.entity])?3:2;if(t==="printer"){let n=this._config??{},{pause:i,resume:a,stop:r}=on(this._hass?.entities,n.entity);return 1+(n.camera_entity?4:0)+(n.progress_entity||n.remaining_time_entity||n.end_time_entity||n.layer_entity||n.total_layers_entity||n.stage_entity||n.filament_weight_entity?1:0)+(n.nozzle_entity||n.bed_entity||n.chamber_entity?2:0)+(n.variant==="combined"?4*Math.ceil((n.ams_tray_entities?.length??0)/4):Math.ceil((n.ams_tray_entities?.length??0)/2))+(n.pause_action||n.resume_action||n.stop_action||!n.camera_entity&&n.light_entity||i||a||r?1:0)+(n.sections?.length??0)}return t==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):t==="gauge"?4+(this._config?.sections?.length??0):t==="heating"?3+(this._config?.items?.length??0):t==="schedule"?9:t==="details"?1+(this._config?.sections?.length??0):t==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return La(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Ss(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],sd[this.constructor.kind]?.(this.shadowRoot),Ii(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){this._stop(),this._connection=t.connection,this._templates=Co(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()},t.entities),this._templateChanged=!0;let s=()=>{this._dirty=!0,this._schedule()};this._listeners.push(Ia(this._config,t.connection,s));for(let l of this._watch.queries){let c=matchMedia(l);c.addEventListener("change",s),this._listeners.push(()=>c.removeEventListener("change",s))}}if(!r&&i?.entities!==t.entities&&this._templates.refreshPrecision?.(t.entities),xr(this,this._config,t),Cs(this,this._config,t),!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&_t(i,t)&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(s=>t.states[s]===i.states[s])&&(n!=="printer"||Object.values(on(t.entities,this._renderConfig?.entity)).every(s=>t.states[s]===i.states[s])))return;let o=_o(this._styles,t);(this._templateChanged||o)&&(this._templateChanged=!1,this._renderConfig=this._fields.length||this._styles.length?structuredClone(this._templates.config):this._config,ko(this._renderConfig,this._styles),this._fields.length&&vi(this._config,this._renderConfig)),this._last=t,od[n](this.shadowRoot,this._renderConfig,t,this._config)}},Es=window.customCards??=[],Ms=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(mi)){let r=fi(e);customElements.get(r)||customElements.define(r,class extends _a{static kind=e}),Es.some(o=>o.type===r)||Es.push({type:r,get name(){return"Signature "+(Ms()?t:n)},get description(){return Ms()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
