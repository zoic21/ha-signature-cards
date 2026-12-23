/*! Signature Cards v6.45.2 | GPL-3.0-only */
var Ls={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},cn=new Map;function Oe(e,t,n=0){let i=e.locale?.number_format,a=i==="system"?void 0:Ls[i]??e.locale?.language??e.language,r=i!=="none",s=[a,r,n,t].join("|"),o=cn.get(s);return o||(o=new Intl.NumberFormat(a,{minimumFractionDigits:n,maximumFractionDigits:t,useGrouping:r,signDisplay:"negative"}),cn.size>=48&&cn.clear(),cn.set(s,o)),o}function di(e,t){let n=e.states?.[t]?.attributes,i=e.entities?.[t]?.display_precision??n?.display_precision??n?.suggested_display_precision;return Number.isInteger(i)&&i>=0&&i<=20?i:void 0}function Ve(e,t,n,i){let a=di(e,n);if(a!=null)return Oe(e,a,a).format(t);let r=Math.min(20,String(t).split(/[eE]/)[0].split(".")[1]?.length??0);return Oe(e,i??20,i==null?r:0).format(t)}var ka={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function le(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(ka,i)?`var(--${i}-color, ${ka[i]})`:globalThis.CSS?.supports("color",n)?n:t}function Z(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Sa(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}var za=new WeakMap;function Ns(e){let t=za.get(e);if(t&&t.source.length===e.length&&t.source.every((a,r)=>a.value===e[r]?.value&&a.color===e[r]?.color))return t.stops;let n=[],i=[];for(let a of e){let r=a?.value,s=a?.color;n.push({value:r,color:s});let o=Z(r),l=Sa(s);o!==null&&l&&i.push({at:o,rgb:l})}return i.sort((a,r)=>a.at-r.at),za.set(e,{source:n,stops:i}),i}function Ps(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=Ns(e.values);if(!n.length)return null;let i=Z(t);if(i===null)return"var(--secondary-text-color, #888)";let a=s=>`rgb(${s.join(", ")})`,r=n[0];for(let s=1;s<n.length;s++){let o=n[s];if(i<=o.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let l=(i-r.at)/(o.at-r.at);return a(r.rgb.map((c,d)=>Math.round(c+l*(o.rgb[d]-c))))}r=o}return a(r.rgb)}function Aa(e,t){let n=t==="compact"||t==="hue"&&e.mode==="animation",i=e.icon_opacity_unavailable,a=i===.4||i==="0.4",r=n&&e.value_style==="button"&&e.value_background===!1,s=n&&e.secondary_swatch_attribute==="color"&&e.secondary_swatch_empty_attribute==="empty";if(!a&&!r&&!s&&!(n&&Object.hasOwn(e,"icon_rgb_outline")))return e;let o={...e};return a&&(o.dim_unavailable_icon??=!0,delete o.icon_opacity_unavailable),r&&(o.value_style="button_flat",delete o.value_background),s&&(o.show_spool_color??=!0,delete o.secondary_swatch_attribute,delete o.secondary_swatch_empty_attribute),n&&delete o.icon_rgb_outline,o}function Je(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,o=n.states?.[r?.entity||i]?.state,l=Ps(r,o),c=le(t.color),d=l||le(t.background||t.color);e.style.color=l||le(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let g=!a||["unknown","unavailable"].includes(a.state),f=Z(t.icon_opacity);i&&g&&(t.dim_unavailable_icon===!0?f=.4:t.dim_unavailable_icon==null&&(f=Z(t.icon_opacity_unavailable)??f)),e.style.opacity=f===null?"":String(Math.max(0,Math.min(1,f)))}function vt(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function wt(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||vt(e))?n:void 0}function ui(e,t){let n=r=>r.reduce((s,o,l)=>{let c=o/255,d=c<=.04045?c/12.92:((c+.055)/1.055)**2.4;return s+d*[.2126,.7152,.0722][l]},0),i=n(e);return(t==null?[255,28]:[t?28:255]).some(r=>{let s=n(e.map(o=>o*.16+r*.84));return(Math.max(i,s)+.05)/(Math.min(i,s)+.05)<3.05})}function dn(e,t,n,i){let a=t&&Sa(e.style.color),r=!!(a&&ui(a,n)),s=le(i,r?"var(--secondary-text-color,#5f6368)":"");e.style.stroke=s,e.style.strokeWidth=s?"1.5px":"",e.style.paintOrder=s?"stroke fill":"",e.toggleAttribute("data-low-contrast",r)}var mi={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],schedule:["Planning","Schedule","Semaine de chauffage et détail des créneaux par jour.","Weekly heating schedule with daily time slots."],heating:["Chauffage","Heating","Comparer et régler les consignes, plannings et profils par pièce.","Compare and edit setpoints, schedules and profiles by room."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],printer:["Imprimante 3D","3D Printer","Caméra, progression, températures et filaments AMS.","Camera, progress, temperatures, and AMS filaments."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},gi=e=>"signature-"+e.replaceAll("_","-"),js=new Map(Object.keys(mi).map(e=>["custom:"+gi(e),e])),st=e=>js.get(e?.type),pi={thermostat:"climate",schedule:"schedule",cover:"cover",humidifier:"humidifier",printer:"sensor"},Re=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),pt={temperature_entity:"room-temperature",humidity_entity:"room-humidity"};function Ca(e,t){if(e=Aa(e,t),t!=="room"||!Object.keys(pt).some(i=>Object.hasOwn(e,i)))return e;let n={...e,sub_buttons:[...e.sub_buttons??[]]};for(let[i,a]of Object.entries(pt))Re(e[i])&&!n.sub_buttons.some(r=>String(r?.css_class??"").split(/\s+/).includes(a))&&n.sub_buttons.push({entity:e[i],css_class:a}),delete n[i];return n}function Ea(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(Re),s=c=>r.find(d=>d.startsWith(c+".")),o=c=>r.find(d=>a[d]?.attributes?.device_class===c),l=c=>c?{entity:c}:{};if(e==="printer")return l(r.find(c=>c.startsWith("sensor.")&&/_print_status$/.test(c)));if(pi[e])return l(s(pi[e]));switch(e){case"compact":return l(n.find(Re)??s("sensor")??r[0]);case"gauge":return l(r.find(c=>{let d=a[c]?.state;return typeof d=="string"&&d.trim()&&Number.isFinite(Number(d))})??s("sensor")??r[0]);case"details":{let c=s("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(s("sensor")??r[0]);case"room":{let c=[];for(let d of["temperature","humidity"]){let g=o(d);g&&c.push({entity:g,css_class:pt[d+"_entity"]})}return{sub_buttons:c}}case"heating":{let c=s("climate");return{items:c?[{entity:c}]:[]}}case"activities":{let c=s("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(s("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=o("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(s("light"))}}function Ts(e){return e?.entity?Re(e.entity):!!(e?.name&&e.tap_action)}function Ma(e,t=st(e)){let n=st(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!Re(e.entity))throw Error("Signature Cards: invalid entity.");let i=pi[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="heating"){let a={entity:"climate",schedule_entity:"schedule",profiles_entity:"input_text",order_entity:"input_text",automation_entity:"automation"};if(!Array.isArray(e.items)||e.items.some(r=>!r?.entity||Object.entries(a).some(([s,o])=>r[s]!=null&&(!Re(r[s])||!r[s].startsWith(o+".")))||r.profiles_entity&&r.profiles_entity===r.order_entity))throw Error("Signature Cards: each heating room needs a climate entity and distinct, valid optional helpers.")}if(n==="humidifier"&&e.light_entity&&(!Re(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(n==="printer"){for(let[a,r]of[["camera_entity",/^(camera|image)\.[a-z0-9_]+$/],["light_entity",/^light\.[a-z0-9_]+$/]])if(e[a]&&!r.test(e[a]))throw Error(`Signature Cards: invalid printer ${a}.`);if(e.ams_tray_entities!=null&&(!Array.isArray(e.ams_tray_entities)||!e.ams_tray_entities.every(Re)))throw Error("Signature Cards: AMS trays must be a list of entities.")}if(["thermostat","cover","schedule"].includes(n)&&e.automation_entity&&!Re(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(["schedule","thermostat"].includes(n)&&e.profiles_entity&&(!Re(e.profiles_entity)||!e.profiles_entity.startsWith("input_text.")))throw Error("Signature Cards: optional input_text profiles entity expected.");if(["schedule","thermostat"].includes(n)&&e.order_entity&&(!Re(e.order_entity)||!e.order_entity.startsWith("input_text.")||e.order_entity===e.profiles_entity))throw Error("Signature Cards: last order requires an input_text distinct from the profiles helper.");if(n==="schedule"&&e.climate_entity&&(!Re(e.climate_entity)||!e.climate_entity.startsWith("climate.")))throw Error("Signature Cards: optional climate entity expected.");if(n==="thermostat"){if(e.schedule_entity&&(!Re(e.schedule_entity)||!e.schedule_entity.startsWith("schedule.")))throw Error("Signature Cards: optional schedule entity expected.");if(e.mode_entity&&!Re(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.climate_controls!=null&&typeof e.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:s,badge:o}=e;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(s!=null&&(!Array.isArray(s)||s.length>3||s.some(l=>!Re(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(o?.entity&&!Re(o.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details","printer"].includes(n)&&e.sections!=null&&(!Array.isArray(e.sections)||e.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!Ts(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(e.range){let{entity:a,min:r,max:s,step:o=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,s,o].every(Number.isFinite)||o<=0||r>=s||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((s-r)/o)))throw Error("Signature Cards: invalid range control.")}if(n==="hue"&&e.mode==="scene_grid"&&e.items!=null&&(!Array.isArray(e.items)||e.items.some(a=>!/^scene\.[a-z0-9_]+$/.test(a?.entity))))throw Error("Signature Cards: each Hue grid item needs a scene entity.");if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!Re(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function La(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details","printer"].includes(e)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:e==="panel"&&t.variant==="room_header"&&!t.entity?.startsWith("media_player.")?{columns:"full",rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.compact_mode==="metrics"||t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var qs=/^[a-z0-9_]+\.[a-z0-9_]+$/,Fs=/^(entity|entity_id|entities|entity_ids|primary|secondary|value_secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Os={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},Na={unavailable:{icon:"mdi:help-network-outline",color:"red"},connectivity:{icon:"mdi:lan-disconnect",color:"orange"},unifi:{icon:"mdi:router-wireless",color:"teal"},battery:{icon:"mdi:battery-low",color:"amber"},execution_errors:{icon:"mdi:script-text-outline",color:"purple"},flapping:{icon:"mdi:pulse",color:"pink"},update_available:{icon:"mdi:update",color:"blue"},coherence:{icon:"mdi:check-network-outline",color:"red"},rule:{icon:"mdi:format-list-checks",color:"red"},alert:{icon:"mdi:alert-circle",color:"red"}},Is={icon:"mdi:clock-outline",color:"orange"},hi="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",bi=new WeakMap,Pa=new WeakMap,fi=new WeakMap;function yi(e){return typeof e=="string"&&qs.test(e)}function Ce(e){if(!e||typeof e!="object")return[];let t=bi.get(e);if(t)return t;let n=new Set;function i(r){yi(r)&&n.add(r)}function a(r,s){if(typeof r=="string"){if(Fs.test(s)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let o of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(o[1]);for(let o of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(o[1])}}else if(Array.isArray(r))for(let o of r)a(o,s);else if(r&&typeof r=="object")for(let[o,l]of Object.entries(r))if(o==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(o)||a(l,o)}return i(e.entity),a(e,""),t=Object.freeze([...n]),bi.set(e,t),t}function xi(e,t){let n=e?.sensors?.[t];return yi(n)?n:Os[t]}function Xt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function pn(e,t){let n=e?.alert_manager,i=st(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(o=>Xt(n,o?.alert_manager)):[];(!a||i==="header")&&r.push(n);let s=new Set;for(let o of r)o!==!1&&(s.add(xi(o,"active")),s.add(xi(o,"pending")));return[...s]}var ja={records:new Map,truncated:!1};function $s(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),ja;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),ja;let s=i.attributes?.alerts_revision;if(s!=null&&a?.revision===s&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let o=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let g of l){if(typeof g?.id!="string"||!yi(g.entity_id))continue;let[f,m]=g.id.split(":");if(!f||!m)continue;let x=f==="rule"?null:f,h={id:g.id,pack:x,rule:x?null:m},b=o.get(g.entity_id);b?b.push(h):o.set(g.entity_id,[h])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:o,truncated:c};return e.set(n,{source:i,revision:s,count:r,index:d}),d}function un(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function Ws(e,t,n,i){let a=un(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let c of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(c.pack??c.rule))continue;let d,g;if(c.pack){if(!Object.hasOwn(n?.packs||{},c.pack)&&!Object.hasOwn(a?.packs||{},c.pack))continue;d=un(n?.packs,c.pack),g=un(a?.packs,c.pack)}let f=[g,a,d,n];i==="pending"&&f.find(m=>m?.ignore_pending!=null)?.ignore_pending===!0||(!r||c.id<r.record.id)&&(r={record:c,policies:f})}if(!r)return null;let s=i==="pending"?Is:un(Na,r.record.pack??"rule")??Na.alert,o=s.icon,l=s.color==="red"?"var(--red-color, var(--error-color, #f44336))":le(s.color);for(let c of r.policies.reverse()){l=le(c?.colors?.[i],l);let d=c?.icons?.[i];typeof d=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(d)&&(o=d)}return{id:r.record.id,entity:t,state:i,icon:o,color:l}}function mn(e,t,n=Ce(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=Pa.get(a);r||Pa.set(a,r=new Map);let s=!1;for(let o of["active","pending"]){let l=$s(r,e,xi(i,o));s||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let g=Ws(d,c,i,o);if(g)return{...g,truncated:s}}}return null}function Ee(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=mn(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",s=document.createElement("span");s.className="signature-alert-badge",s.setAttribute("data-am-state",i.state),s.setAttribute("role","img"),s.setAttribute("aria-label",r),s.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,s.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",s.style.background=`var(--signature-alert-badge-background, ${hi})`,s.style.boxShadow=`0 0 0 2px ${hi}`,s.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let o=document.createElement("ha-icon");return o.setAttribute("icon",i.icon),o.setAttribute("aria-hidden","true"),o.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",s.append(o),s}function qe(e,t,n,i){let a=n?.alert_manager?.color_card===!0?mn(t,n,i):null,r=fi.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),fi.delete(e);return}let s=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${hi})`,fi.set(e,{original:s,applied:e.style.backgroundColor})}function vi(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(bi.set(t,Object.freeze([...new Set([...Ce(e),...Ce(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>vi(n,t.items?.[i])))}function Ie(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function J(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function mt(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function Ta(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return J(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}var qa=new WeakMap;function He(e,t,n,i){let a=t.states?.[n],r=i.illustration||i.image,s=qa.get(e),o=[n,i.icon,!!a,a?.attributes?.icon,a?.attributes?.entity_picture,t.themes?.darkMode,typeof r=="object"?JSON.stringify(r):r];if(!s||o.some((c,d)=>c!==s.key[d])){let c=Rs(t,n,i);return s?s.element.replaceWith(c):e.append(c),qa.set(e,{key:o,element:c}),c}let{element:l}=s;return l.localName==="ha-state-icon"&&(l.hass=t,l.stateObj=a),l}function Rs(e,t,n){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,s=r==null?null:r?a.image_dark:a.image_light,o=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&mt(o),c=l||mt(s)||mt(a.image)||!i&&!n.icon&&mt(o);if(!c)return Ta(e,t,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),g=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),f=r?a.index_dark??a.index:a.index,m=Number(f??0),x=!l&&(d>1||g>1);if(x&&(!Number.isInteger(m)||m<0||m>=g*d||f==="")){let v=document.createElement("span");return v.dataset.artwork="empty",v.setAttribute("aria-hidden","true"),v}let h=document.createElement("img");h.alt="",h.draggable=!1,h.decoding="async";let b=document.createElement("span");if(b.dataset.artwork=x?"atlas":"image",b.setAttribute("aria-hidden","true"),b.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",h.addEventListener("error",()=>b.replaceChildren(Ta(e,t,n)),{once:!0}),x){let v=(w,_)=>_===1?0:Math.max(-50,Math.min(50,Number(w)||0));h.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(h.style,{width:d*100+"%",height:g*100+"%",left:-(m%d*100+v(a.offset_x,d))+"%",top:-(Math.floor(m/d)*100+v(r?a.offset_y_dark??a.offset_y:a.offset_y,g))+"%"})}else h.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return h.src=c,b.append(h),b}function ze(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var wi=new WeakMap;function fe(e,t,n,i,a={}){let r=wi.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let s={hass:t,host:n,entityId:i,config:a};wi.set(e,s);let o,l,c,d=!1,g=!1,f=b=>{let v=s.config[b+"_action"];return v&&v!=="none"&&v.action!=="none"},m=b=>{e.isConnected&&!e.disabled&&ze(s.hass,s.host,s.entityId,s.config[b+"_action"],e)},x=b=>{for(let v of b.composedPath()){if(v===e)break;if(v?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||wi.has(v))return!0}return!1},h=()=>{clearTimeout(o),c=null};e.addEventListener("pointerdown",b=>{x(b)||b.button!==0||b.isPrimary===!1||(h(),g=d=!1,c=[b.clientX,b.clientY],f("hold")&&(o=setTimeout(()=>{clearTimeout(l),l=null,d=!0,m("hold")},500)))}),e.addEventListener("pointermove",b=>{c&&Math.hypot(b.clientX-c[0],b.clientY-c[1])>8&&(g=!0,h())});for(let b of["pointercancel","pointerleave"])e.addEventListener(b,()=>{c&&(g=!0),h()});e.addEventListener("pointerup",h),e.addEventListener("contextmenu",b=>{!x(b)&&f("hold")&&b.preventDefault()}),e.addEventListener("click",b=>{if(!x(b)){if(b.stopPropagation(),d||g){d=g=!1;return}if(!f("double_tap")||b.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",b=>{!x(b)&&!b.repeat&&(b.key==="Enter"||b.key===" ")&&(b.preventDefault(),b.stopPropagation(),m("tap"))}))}var Ds=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function _t(e,t){return e.formatEntityStateToParts===t.formatEntityStateToParts&&e.formatEntityState===t.formatEntityState&&e.formatEntityAttributeValueToParts===t.formatEntityAttributeValueToParts&&e.formatEntityAttributeValue===t.formatEntityAttributeValue}function Pe(e,t,n){let i=e.states?.[t],a=n?i?.attributes?.[n]:i?.state,s=Z(a)!==null;if(s){let g=n?e.formatEntityAttributeValueToParts?.(i,n):e.formatEntityStateToParts?.(i);if(g){let f=g.map(h=>h.value).join(""),m=g.find(h=>h.type==="unit")?.value??"",x=m?g.filter(h=>h.type!=="unit").map(h=>h.value).join("").trim():f;return{text:f,value:x,unit:m,numeric:s}}}let o=s&&!n?String(i?.attributes?.unit_of_measurement??""):"";if(s&&!(n?e.formatEntityAttributeValue:e.formatEntityState)){let g=Ve(e,a,n?void 0:t);return{value:g,unit:o,text:o?`${g} ${o}`:g,numeric:s}}let l=String(Ie(e,t,n)??"—"),c=o&&l.endsWith(o)?l.slice(0,-o.length).trimEnd():l,d=o&&!l.endsWith(o)?`${l} ${o}`:l;return{value:c,unit:o,text:d,numeric:s}}function lt(e,t,n){let i=Pe(e,t,n.attribute);return n.numeric_only&&!i.numeric?"—":i.text}function Ze(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return Ds.test(r)?{text:Pe(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?Pe(e,i).text:String(t.text),entity:i}}function Bs(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function _i(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var Vs=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function Fa(e){return typeof e?.condition=="string"&&(!Vs.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function Oa(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:d,...g}=e;return d.length&&(g.weekday=d),g}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,s=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=d=>({...r,entity_id:d,value_template:l});return Array.isArray(s)?{condition:"or",conditions:s.map(c)}:c(s)}function Hs(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function Ks(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function ki(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(Fa(t))return i?i(t):Us(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let s=t.conditions.filter(l=>l?.enabled!==!1).map(l=>ki(e,l,n,i));if(a==="and")return Hs(s);let o=Ks(s);return a==="not"&&o!==void 0?!o:o}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let s=e.user?.id,o=s&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===s);return!!o&&Array.isArray(t.locations)&&t.locations.includes(o.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let s=e.states?.[r],o=s&&t.attribute?s.attributes?.[t.attribute]:s?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=Bs(e,t.state??t.state_not).some(c=>o!=null&&c!=null&&String(o)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let s=t.below==null?1/0:_i(e,t.below),o=t.above==null?-1/0:_i(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],d=_i(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(d)&&d>o&&d<s})}}function Ge(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>ki(e,a,n,i)===!0):typeof t=="object"&&ki(e,t,n,i)===!0}var zi=new WeakMap;function Us(e,t,n){return zi.get(e)?.get(JSON.stringify(Oa(t,n)))?.result}function Ia(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=zi.get(t);i||zi.set(t,i=new Map);let a=new Set;function r(o,l){if(!o||typeof o!="object"||o.enabled===!1)return;if(Array.isArray(o)){o.forEach(f=>r(f,l));return}if(!Fa(o)){r(o.conditions,l);return}let c=Oa(o,l),d=JSON.stringify(c);if(a.has(d))return;a.add(d);let g=i.get(d);g||(g={listeners:new Set},i.set(d,g),g.subscription=Promise.resolve().then(()=>t.subscribeMessage(f=>{let m=typeof f.result=="boolean"?f.result:void 0;if(g.result!==m){g.result=m;for(let x of g.listeners)x()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),g.listeners.add(n)}function s(o,l){if(!o||typeof o!="object")return;if(Array.isArray(o)){o.forEach(d=>s(d,l));return}let c=o.entity||l;r(o.visibility,c)}for(let o of["sub_buttons","information","items"])s(e[o],e.entity);return()=>{for(let o of a){let l=i.get(o);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(o),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function p(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function M(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function gt(e,t,n,i=/\*\*([^*\n]+)\*\*/g){let a=String(t??"");if(!(e._secondaryText===a&&e._secondaryBold===n)){if(e._secondaryText=a,e._secondaryBold=n,!n||!a.includes("**")){e.textContent=a;return}e.replaceChildren(...a.split(i).map((r,s)=>{if(s%2===0)return document.createTextNode(r);let o=p("strong");return o.textContent=r,o}))}}function ft(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var kt=`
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
`,Js=e=>e;function Gs(e,t=p("button","select-face")){let n=!t.firstChild,i=n?p("span","selector-icon",t):null,a=n?p("span","caption",t):null,r=J("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let s=p("div","sub selector"),o=p("ha-dropdown","selector-dropdown",s);o.setAttribute("placement","bottom-end"),o.append(t);let l=p("select","selector-fallback",s),c=[],d,g,f,m=[],x;function h(v,w){l.disabled||v===f||!c.includes(v)||e(v,w)}o.addEventListener("wa-select",v=>h(v.detail?.item?.value,t)),l.addEventListener("change",()=>{let v=l.value;l.value=f,h(v,l)});function b({values:v,value:w,label:_,caption:A,glyph:S,disabled:E=!1,optionLabel:C=Js}){c=v;let u=JSON.stringify(c);if(u!==d||C!==g){for(let P of m)P.remove();m=c.map(P=>{let y=p("ha-dropdown-item");return y.setAttribute("value",P),M(y,C(P)),y}),o.append(...m),l.replaceChildren(...c.map(P=>new Option(C(P),P))),d=u,g=C}f=w,l.value=f;for(let P of m)P.toggleAttribute("selected",P.getAttribute("value")===f);l.disabled=t.disabled=E||!c.length,l.disabled&&o.open&&(o.open=!1),l.setAttribute("aria-label",_),t.setAttribute("aria-label",_),t.title=_,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(M(a,A),S!==x&&(i.replaceChildren(...S?[J(S)]:[]),x=S),i.hidden=!S)}return{el:s,face:t,chevron:r,select:l,update:b}}function ct(e,t,n){let i,a=Gs((r,s)=>{let{hass:o,id:l,domain:c,media:d}=i;ze(o,e,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:r}:{option:r}},s)},t);return{...a,update(r,s,o,l=!1,c={}){let d=s?.split(".")[0],g=d==="media_player",f=r.states?.[s],m=f?.attributes?.[g?"source_list":"options"],x=Array.isArray(m)?m:[],h=(g?f?.attributes?.source:f?.state)??"",b=o||f?.attributes?.friendly_name||s||"—",v=n?x.includes(h)?n(h):"—":g?h:f&&Ie(r,s);i={hass:r,id:s,domain:d,media:g},a.update({values:x,value:h,label:b,optionLabel:n,caption:c.show_state===!1?c.name:v||c.name||b,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(f?.state)})}}}function Xe(e,{intervals:t=10,majorEvery:n=5,labels:i=!1,markColor:a}={}){let r=p("div","scale",e),s=p("div","ticks",r);s.setAttribute("aria-hidden","true");let o=p("div","graduations",s),l=i&&p("div","ruler-labels",r);l&&l.setAttribute("aria-hidden","true");let c=Array.from({length:t+1},(g,f)=>{let m=p("span","mark",o),x=f/t;m.style.setProperty("--mark",x*100+"%"),a&&(m.style.backgroundColor=a(x));let h=typeof i=="function"?i(f):f%n===0?x*100:null;if(m.toggleAttribute("data-major",h!=null),l&&h!=null){let b=p("span","",l);b.textContent=String(h),b.style.insetInlineStart=x*100+"%",x>0&&x<1&&Math.min(x,1-x)<.1&&(m.dataset.nearEdge=b.dataset.nearEdge="")}return m});p("span","knob",s);let d=p("input","ruler",r);return d.type="range",{scale:r,input:d,setBounds(g,f,m){d.min=String(g),d.max=String(f),d.step=String(m)},paint(g,f,m){m||(d.value=String(g));let x=Number(d.min),h=Number(d.max),b=Math.min(1,Math.max(0,(g-x)/(h-x)));r.style.setProperty("--position",b*100+"%"),a||c.forEach((v,w)=>v.toggleAttribute("data-reached",w/t<=b)),d.setAttribute("aria-valuetext",f)}}}function gn(e,t,n){let i=!1,a=!1,r,s=()=>{i&&(i=!1,a=!1,t(r))};return e.addEventListener("pointerdown",()=>{i=!0,a=!1}),e.addEventListener("pointercancel",s),e.addEventListener("blur",s),e.addEventListener("pointerup",()=>{i=!1}),e.addEventListener("input",()=>{e.disabled||(i=!0,a=!0,t(e.valueAsNumber,!0))}),e.addEventListener("change",()=>{i=!1,!(e.disabled||!a)&&(a=!1,n(e.valueAsNumber)===!1&&t(r))}),(o,l,c)=>{r=o,e.disabled=l,e.setAttribute("aria-label",c),l&&(i=a=!1),i||t(o)}}function $a(e,t,n){let{powerButton:i,previous:a,play:r,next:s,mute:o,down:l,up:c}=t,d=p("div","media-keys",e),g=p("button","volume-toggle",d);g.type="button";let f=J("mdi:volume-high");g.append(f),r.classList.add("playback"),d.append(i,a,r,s);let m=p("div","media-volume graduated",e);m.id="media-volume",g.setAttribute("aria-controls",m.id);let x=J("mdi:volume-high");m.append(o,x,l,c);let h=Xe(m,{intervals:12,majorEvery:3});h.setBounds(0,100,1);let b=p("output","",m),v=gn(h.input,(E,C)=>{let u=E==null?"—":E+" %";h.paint(E??0,u,C),M(b,u)},E=>n("volume_set",{volume_level:E/100},h.input)),w=!1,_;function A(){let{active:E,slider:C,level:u,disabled:P,translate:y}=_;m.hidden=!E&&!w||!C&&l.hidden,g.setAttribute("aria-expanded",String(w)),g.title=w?y("Masquer le volume","Hide volume"):y("Afficher le volume","Show volume"),g.setAttribute("aria-label",g.title);let j=u==null?null:Math.max(0,Math.min(100,Math.round(u*100)));v(j,P||!C||u==null||m.hidden,"Volume")}g.addEventListener("click",()=>{w=!w,A()}),d.addEventListener("keydown",S),m.addEventListener("keydown",S);function S(E){E.key==="Escape"&&w&&(E.stopPropagation(),w=!1,A(),g.focus())}return{update(E){_=E;let{active:C,disabled:u,slider:P}=_,y=P||!l.hidden;!y&&!o.hidden&&o.parentNode!==d&&d.prepend(o),y&&o.parentNode!==m&&m.prepend(o),g.hidden=C||!y,g.disabled=u,(g.hidden||u)&&(w=!1),f.icon=!o.hidden&&o.getAttribute("aria-pressed")==="true"?"mdi:volume-off":"mdi:volume-high",x.hidden=!o.hidden||!P,h.scale.hidden=b.hidden=!P,d.hidden=![...d.children].some(j=>!j.hidden),A()}}}function Qt(e){return e==="playing"||e==="buffering"}function fn(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),s=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(s),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||s<i)}}function it(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var Yt=new Map,Zt=new Set,ht,Si;function Ai(){Zt.size&&!document.hidden?Si??=setInterval(Ra,1e3):(clearInterval(Si),Si=void 0)}function Ra(){if(!document.hidden)for(let e of Zt)Yt.get(e)?.()}function Wa(){Ra(),Ai()}function hn(e,t){return ht||(ht=new IntersectionObserver((n,i)=>{if(i===ht){for(let{target:a,isIntersecting:r,intersectionRect:s}of n){let o=Yt.get(a);o&&(r&&s.width>0&&s.height>0?(Zt.add(a),document.hidden||o()):Zt.delete(a))}Ai()}},{threshold:Number.EPSILON}),document.addEventListener("visibilitychange",Wa)),Yt.set(e,t),ht.observe(e),()=>{Yt.delete(e),Zt.delete(e),ht.unobserve(e),Yt.size||(ht.disconnect(),ht=void 0,document.removeEventListener("visibilitychange",Wa)),Ai()}}var Xs=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),Ys={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function en(e){let t=e.entity?.split(".")[0],n=Ys[t]||(Xs.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function Ei(e,t="°C"){if(!bn(e))return null;let n=e.attributes;return Li(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function Zs(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?Ei(e,n):Li(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function Mi(e){let t=e?.attributes||{};return Li(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function Li(e,t,n,i,a){let[r,s,o,l]=[t,n,i,a].map(Z);if([r,s,o,l].includes(null)||l<=0||s>o||["unavailable","unknown"].includes(e?.state))return null;let c=d=>Math.min(o,Math.max(s,Number((r+d*l).toFixed(10))));return{value:r,min:s,max:o,step:l,down:c(-1),up:c(1)}}function bn(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function zt(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function St(e,t){e.setAttribute("aria-label",t),e.title=t}function Ci(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function et(e,t){return!!((e?.attributes?.supported_features||0)&t)}function xn(e,t,n){let i=t.entity,a=i?.split(".")[0],r=en(t),s=[],o,l,c,d,g,f=()=>ze(o,n,i,{action:"more-info"}),m=(b,v={},w)=>ze(o,n,i,{action:"perform-action",perform_action:`${a}.${b}`,target:{entity_id:i},data:v},w),x=(b,v=t)=>{t=v,o=b,l=o.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let w of s)w();e.hidden=![...e.children].some(w=>!w.hidden)};function h(b,v,w,_,A,S){let E=Ci(e);return E.append(J(b)),E.addEventListener("click",_),s.push(()=>{St(E,zt(o,v,w)),E.hidden=S?!S():!1,E.disabled=c||(A?!A():!1)}),E}if(r==="toggle"){let b=Ci(e,"switch");b.setAttribute("role","switch"),b.addEventListener("click",()=>ze(o,n,i,{action:"toggle"})),s.push(()=>{St(b,l?.attributes?.friendly_name||t.name||i),b.setAttribute("aria-checked",String(l?.state==="on")),b.disabled=c})}else if(["number","climate","humidity"].includes(r)){let A=function(C){if(d||!g||g[C]===g.value)return;d={before:g.value,timer:setTimeout(()=>{d=void 0,x(o)},5e3)};let u=g[C];x(o),m(`set_${w}`,{[w]:u})},b=r==="climate",v=r==="humidity",w=b?"temperature":v?"humidity":"value",_=()=>v?"%":b?o.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;s.push(()=>{g=v?Mi(l):Zs(l,b,_()),d&&d.before!==g?.value&&(clearTimeout(d.timer),d=void 0)});let S=()=>v?l?.attributes?.humidity!=null:!b||bn(l);h("mdi:minus","Diminuer","Decrease",()=>A("down"),()=>g&&g.down!==g.value&&!d,S);let E=Ci(e);E.addEventListener("click",f),s.push(()=>{E.hidden=!S();let C=g?.value;E.textContent=C==null?"—":!b&&!v?Ve(o,l.state,i)+(_()?" "+_():""):`${Oe(o,10).format(C)}${_()?` ${_()}`:""}`,St(E,`${zt(o,"Détails","Details")} · ${E.textContent}`)}),h("mdi:plus","Augmenter","Increase",()=>A("up"),()=>g&&g.up!==g.value&&!d,S)}else if(r==="cover"){let v=function(w){if(l?.attributes?.assumed_state)return!0;let _=Z(l?.attributes?.current_position);return w?l?.state!=="opening"&&(_===null?l?.state!=="open":_<100):l?.state!=="closing"&&(_===null?l?.state!=="closed":_>0)},b=w=>et(l,w);h("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>v(!0),()=>b(1)),h("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>b(8)),h("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>v(!1),()=>b(2))}else if(r==="media"){let b=()=>Qt(l?.state),v=()=>["off","standby"].includes(l?.state),w=()=>v()?"turn_on":"turn_off",_=h("mdi:power","Marche / arrêt","Power",()=>m(w()),null,()=>!t.hide?.power_button&&et(l,v()?128:256)),A=h("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!v(),()=>!t.hide?.previous_button&&et(l,16)),S=h("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!v(),()=>!t.hide?.next_button&&et(l,32)),E=()=>b()?et(l,1)?"media_pause":"media_stop":"media_play",C=h("mdi:play","Lecture","Play",()=>m(E()),()=>!v(),()=>!t.hide?.play_pause_button&&et(l,b()?4097:16384));s.push(()=>{let z=E(),N={media_pause:"pause",media_stop:"stop",media_play:"play"}[z];C.firstChild.icon=`mdi:${N}`;let L=z==="media_stop"?zt(o,"Arrêter","Stop"):b()?"Pause":zt(o,"Lecture","Play");St(C,L)});let u=h("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!v(),()=>!t.hide?.volume_button&&et(l,8));s.push(()=>{let z=l?.attributes?.is_volume_muted===!0;u.firstChild.icon=z?"mdi:volume-off":"mdi:volume-high",u.setAttribute("aria-pressed",String(z)),z&&St(u,zt(o,"Rétablir le son","Unmute"))});let P=()=>!t.hide?.volume_button&&et(l,1024)&&!et(l,4),y=h("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!v(),P),j=h("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!v(),P);if(t.adaptiveMedia){let z=$a(e,{powerButton:_,previous:A,play:C,next:S,mute:u,down:y,up:j},m);s.push(()=>z.update({active:t.mediaActive,disabled:c||v(),slider:!t.hide?.volume_button&&et(l,4),level:Z(l?.attributes?.volume_level),translate:(N,L)=>zt(o,N,L)}))}else{let z=document.createElement("input");z.type="range",z.min="0",z.max="100",z.step="1",e.append(z),z.addEventListener("change",()=>{m("volume_set",{volume_level:Number(z.value)/100})===!1&&(z.value=String(Math.round((Z(l?.attributes.volume_level)??0)*100)))}),s.push(()=>{let N=Z(l?.attributes?.volume_level);z.hidden=t.hide?.volume_button===!0||!et(l,4),z.disabled=c||v()||N===null,z.matches(":active")||(z.value=String(Math.round((N??0)*100))),St(z,"Volume"),z.setAttribute("aria-valuetext",`${z.value} %`)})}}else if(r==="select"){let b=ct(n);e.append(b.el),s.push(()=>b.update(o,i,t.name,c,{...t,show_state:!0}))}return{update:x,dispose(){clearTimeout(d?.timer)}}}function Qs(e,{min:t,max:n,step:i=1,end_value:a}){let r=a==null?n:n+i,s=(r-t)/i,o=Number.isInteger(s)&&s>0&&s<=40?s:20,l=(r-t)/o,c=Math.max(1,Math.round(o/4)),d=Math.round(t/l);return Xe(e,{intervals:o,labels(g){return g===0?t:g===o?a??n:(g+d)%c?null:Number((t+g*l).toPrecision(12))}})}function Da(e,t,n){let{entity:i,min:a,max:r,step:s=1,end_value:o,unit:l=""}=t,c=p("div","range",e),d=p("output","range-value",c),g=t.graduated===!0?Qs(c,t):null;c.classList.toggle("graduated",!!g);let f=g?.input??p("input","range-input",c),m=p("span","range-error",c);m.hidden=!0,m.setAttribute("role","alert"),f.type="range",f.min=a,f.max=o==null?r:r+s,f.step=s;let x,h,b=!1,v;function w(C){let u=C==null?"—":C===o?o:[C,l].filter(P=>P!=="").join(" ");M(d,u),g?g.paint(f.valueAsNumber,u,!0):(c.style.setProperty("--range-fill",(Number(f.value)-a)/(Number(f.max)-a)*100+"%"),f.setAttribute("aria-valuetext",u))}let _=i.split(".")[0],A=(C,u)=>_==="input_text"?C===u:Number(C)===Z(u),S=()=>o!=null&&Number(f.value)>r?o:f.value;function E(C,u=t){t=u,c.style.setProperty("--range-accent",le(t.color,"")),x=C;let P=x.states?.[i],y=P?.state;if(h!==void 0&&A(h,y)&&(clearTimeout(v),h=void 0),f.disabled=!P||["unknown","unavailable"].includes(y)||h!==void 0,f.setAttribute("aria-label",t.label||P?.attributes?.friendly_name||i),h!==void 0||b)return;let j=y!=null&&y!==""&&Number.isFinite(Number(y));f.value=o!=null&&y===o?f.max:j?Math.min(Number(y),r):a,w(o!=null&&y===o||j?y:null)}f.addEventListener("input",()=>{b=!0,m.hidden=!0,w(S())});for(let C of["blur","pointercancel"])f.addEventListener(C,()=>{b=!1,E(x)});return f.addEventListener("change",()=>{b=!1;let C=S();if(A(C,x.states[i]?.state)){E(x);return}if(ze(x,n,i,{action:"perform-action",perform_action:_+".set_value",target:{entity_id:i},data:{value:_==="input_text"?C:Number(C)}},f)===!1){E(x);return}h=C,f.disabled=!0,v=setTimeout(()=>{h=void 0,M(m,(x.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),m.hidden=!1,E(x)},8e3)}),{update:E,dispose(){clearTimeout(v)}}}var Ni=135,yn=36;function At(e,t=yn,n=6){let i=p("div","scale dial-scale",e),a=p("div","ticks dial-ticks",i);a.setAttribute("aria-hidden","true");let r=Array.from({length:t+1},(s,o)=>{let l=p("span","dial-mark",a);return l.style.setProperty("--dial-rotation",String(2*o/t-1)),l.toggleAttribute("data-major",o%n===0),l});return{scale:i,ticks:a,paintDial(s){r.forEach((o,l)=>o.toggleAttribute("data-reached",s!==null&&l/t<=s))}}}var Ct=`
.dial-scale { position:absolute; inset:0; height:auto; margin:0; z-index:1; border-radius:50% }
.dial-ticks { position:absolute; inset:0; pointer-events:none; direction:ltr }
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit {
  position:absolute; inset:0; transform:rotate(calc(var(--dial-rotation,0) * var(--dial-sweep,${Ni}deg)));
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
`;var Pi=[[0,"#f2edf8","#b28fce","#74608b","#fdfcff"],[1,"#e8dff3","#aa87c9","#71598a","#fbf9fd"],[4,"#d3bdeb","#956cbd","#694b89","#f8f4fc"],[10,"#a984cd","#8051aa","#663c88","#f3edf9"],[15,"#875bb0","#6c4293","#5d347f","#ede4f6"],[25,"#61348b","#542979","#512676","#e7dcf3"],[50,"#482267","#421f62","#401a5f","#dac7ee"],[100,"#2e1149","#2e104b","#30144a","#c8a9e3"]];function el(e){if(!(e>0))return null;let t=Math.min(100,e),n=Pi.findIndex(([o])=>o>=t),i=Pi[n-1],a=Pi[n],r=100*(t-i[0])/(a[0]-i[0]),s=o=>`color-mix(in srgb, ${i[o]}, ${a[o]} ${r}%)`;return{disc:s(1),marks:s(2),label:s(3),wash:s(4),symbol:t>=12?"#fff":t>=6?"#381557":"#664183"}}function Et(e){return e.fill?.dial===!0&&e.fill.enabled!==!1&&e.compact_mode!=="metrics"&&!e.range&&!e.commands_only&&!e.presence_indicators}function vn(e){return!e.type&&!e.group_name&&e.show_state===!0&&e.show_background===!1&&e.show_icon!==!0&&(!e.icon||e.show_icon===!1)}function Ba(e,t,n){let i=At(t,20,5);e.classList.add("compact-dial");let a;return(r,s)=>{if(e.classList.toggle("dark-dial",s===!0),r!=null&&(n.style.backgroundColor="var(--disc)",n.style.color="var(--symbol)"),a===r)return;a=r,i.paintDial(r>0?r/100:null);let o=el(r);e.style.setProperty("--dial-tint",o?Math.min(42,4+Math.sqrt(r)*4)+"%":"0%");for(let l of["disc","marks","label","wash","symbol"])o?e.style.setProperty("--"+l,o[l]):e.style.removeProperty("--"+l)}}var Va=Ct+`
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
`;var B={fontFamily:'var(--signature-font-family, var(--ha-font-family-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif))',background:"var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",radius:"var(--signature-card-border-radius, 22px)",border:"1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color, #202124) 5%, transparent))",shadow:"var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / 3.5%)))",hoverOpacity:"var(--signature-card-hover-opacity, .03)"};var wn=`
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
`;var _n=new WeakMap,kn={action:"more-info"},Ua={action:"none"},tl=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function nl(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&tl.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function il(e){let t=Math.round(e);return(t-e===.5&&t%2===1?t-1:t)+" %"}function al(e,t,n=en(t)){let{fill:i,entity:a}=t;if(!i||i.enabled===!1||n!=="none"&&n!=="toggle")return null;let r=e.states?.[a],s=Z(r?.state),o=i.reference_entity&&e.states?.[i.reference_entity],l=Z(i.reference_entity?o?.state:i.max),d=(!i.reference_entity||(r?.attributes?.unit_of_measurement??"")===(o?.attributes?.unit_of_measurement??""))&&s!==null&&l>0?100*s/l:null,g=Number.isFinite(d),f=g?Math.min(100,Math.max(0,d)):null,m=s===null||s<=0?i.empty_color:void 0,x;if(i.show_percentage===!0&&t.secondary==null){let h=Math.max(0,Z(i.min_percentage)??0);x=g&&d>=h?il(d):""}return{width:f,text:x,emptyColor:m}}function rl(e,t){if(t.state==null)return Pe(e,t.entity,t.attribute);let n=String(t.state),i=n.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);return{text:n,value:i?i[1].trim():n,unit:i?.[2]||"",numeric:Z(n)!==null||!!i}}function Ka(e,t,n,i,a=!1){e.hidden=!i.text,e.classList.toggle("action",!!i.entity),e.tabIndex=i.entity?0:-1,i.entity&&fe(e,t,n,i.entity,{tap_action:kn}),gt(e,i.text,a,/\*\*([^*]+)\*\*/g)}function ol(e,t,n,i,a,r,s=!1){let o=n.entity||a.entity;if(n.type==="select"){let w=ct(i);e.append(w.el),w.el.dataset.pinIndex=String(r+1);let _=p("span","sub-detail",w.face);return(A,S)=>{w.el.dataset.classes=S.css_class||"",w.el.style.maxWidth=Number.isFinite(S.width)?S.width+"px":"",w.el.classList.toggle("flat",S.show_background===!1),w.face.classList.toggle("inline-subtitle",!!S.subtitle&&S.subtitle_position==="inline"),_.hidden=!S.subtitle,M(_,S.subtitle),w.el.hidden=!Ge(A,S.visibility,o),w.update(A,o,S.name,!1,S)}}let l=n.type==="mode_badge"&&a.show_icon!==!1,c=n.type==="switch",d=(a.compact_mode==="metrics"||s&&o===a.entity)&&!l&&!c&&!!n.entity&&n.show_state!==!1,g=p("button",l?"mode-badge":c?"switch":"sub",l?t:e);g.dataset.pinIndex=String(r+1);let f=!c&&!l&&n.show_icon!==!1?p("span","sub-icon",g):null,m=c?null:p("span",d?"measurement-label":"caption",g),x=d?p("span","measurement-reading",g):null,h=x&&p("span",null,x),b=x&&p("span","measurement-unit",x);g.classList.toggle("measurement",d);let v=!c&&!l&&n.subtitle!=null?p("span","sub-detail",g):null;return c&&g.setAttribute("role","switch"),(w,_)=>{if(g.hidden=!Ge(w,_.visibility,o),g.hidden)return;let A=w.states?.[o];g.dataset.classes=_.css_class||"",g.style.width=Number.isFinite(_.width)?_.width+"px":"",g.classList.toggle("flat",_.show_background===!1||_.color_thresholds?.background===!1),v&&(v.hidden=!_.subtitle,M(v,_.subtitle));let S=f&&_.show_icon!==!1&&!!(_.icon||_.image||_.illustration||_.show_icon===!0||!_.show_state&&!_.name);f&&(f.hidden=!S);let E=_.name??(_.show_name||l||d?A?.attributes?.friendly_name:"");l&&!_.name&&(E=A?.state==="on"?"Auto":A?.state==="off"?(w.language||"").startsWith("fr")?"Manuel":"Manual":"—");let C=_.show_state??(!S&&!E&&!c),u=_.show_name===!1?"":E,P;if(d){let L=Pe(w,o,_.attribute),F=_.numeric_only&&!L.numeric;P=F?"—":L.text,M(m,u),m.hidden=!u,M(h,F?"—":L.value),M(b,L.unit),b.hidden=!L.unit||F}else P=C?lt(w,o,_):"";let y=[u,P].filter(Boolean).join(" "),j=String(y||E||A?.attributes?.friendly_name||o||"—"),z=Z(_.opacity);if(g.style.opacity=z===null?"":String(Math.max(0,Math.min(1,z))),c?g.style.setProperty("--switch-accent",le(_.color,"")):g.style.color=le(_.color,""),g.style.backgroundColor=!c&&(l||_.show_background!==!1)?le(_.background,""):"",g.style.setProperty("--sub-border",le(_.border_color,"transparent")),g.setAttribute("aria-label",[j,_.subtitle].filter(Boolean).join(" · ")),g.title=j,m&&!d&&M(m,l?j.charAt(0):y),c&&(g.disabled=!A||["unknown","unavailable"].includes(A.state),g.setAttribute("aria-checked",String(A?.state==="on"||A?.state==="locked")),g.disabled)){let L=(w.language||"").startsWith("fr")?"Indisponible":"Unavailable";g.title=j+" · "+L,g.setAttribute("aria-label",g.title)}S&&(He(f,w,o,_),_.color||_.icon_color||_.color_thresholds?(Je(f,{..._,show_background:!1},w,o),_.color_thresholds&&_.color_thresholds.background!==!1&&_.show_background!==!1&&(g.style.backgroundColor=`color-mix(in srgb, ${f.style.color} 16%, var(--surface))`)):f.hasAttribute("style")&&f.removeAttribute("style"));let N=c||l?{action:"toggle"}:o?kn:Ua;fe(g,w,i,o,{..._,tap_action:_.tap_action??N})}}function sl(e,t){return Et(e)!==Et(t)||Et(t)&&e.entity!==t.entity||["compact_mode","controls","control_layout","sub_button_layout","sub_buttons_position","sub_button_columns","text_value_size","show_icon","commands_only","presence_indicators","value_style","value_background"].some(n=>e[n]!==t[n])?!0:(e.sub_buttons??[]).some((n,i)=>{let a=t.sub_buttons[i];return Et(t)&&n&&a&&(vn(n)!==vn(a)||n.entity!==a.entity)?!0:n?.type!==a?.type||n?.group_name!==a?.group_name||n?.show_state!==a?.show_state||n?.show_icon!==a?.show_icon})}function ll(e,t,n){let i=p("style"),a=Et(t)&&["none","toggle"].includes(en(t));i.textContent=wn+(a?Va:"")+(t.range?.graduated===!0?Mt:"");let r=p("ha-card"),s=t.compact_mode==="metrics";r.classList.toggle("compact-metrics",s),r.classList.toggle("commands-only",t.commands_only===!0),r.classList.toggle("presence-indicators",t.presence_indicators===!0),r.classList.toggle("controls-stacked",t.control_layout==="stacked"),r.classList.toggle("subs-below",t.sub_button_layout==="below"),r.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(r.classList.add("subs-columns"),r.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&r.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(i,r);let o=p("div","gauge",r),l=p("button","main",r),c=p("div","identity",r),d=p("span","icon-box",c),g=p(t.icon_actions?"button":"span","icon",d),f=a&&Ba(r,d,g),m=p("span","words",c),x=p("span","name",m),h=a?p("span","dial-details",m):m,b=p("button","secondary",h),v=t.tap_action?.action??t.tap_action??(t.entity?"more-info":"none");if(s&&["navigate","more-info"].includes(v)){let I=J("mdi:chevron-right");I.className="compact-chevron",c.append(I)}let w=t.value_style==="button_flat",_=(t.value_style==="button"||w)&&!!t.entity,A=t.value_secondary!=null?p("div","value-stack",r):null,S=p(t.entity?"button":"span","value",A??r),E=p("span","reading",S),C=p("span","unit",S),u=A&&p("button","value-detail",A),P=p("div","subs",r),y=p("div","controls",r);t.sub_buttons_position==="end"&&r.append(P);let j=t.range&&Da(r,t.range,e.host);r.classList.toggle("has-range",!!j);let z=xn(y,t,e.host),N=new Map;function L(I){if(!I)return P;if(!N.has(I)){let q=p("div","lane",P);q.dataset.group=I,N.set(I,q)}return N.get(I)}let F=(t.sub_buttons??[]).map((I,q)=>{if(!I)return;let ee=a&&vn(I);return ol(ee?h:L(I.group_name),d,I,e.host,t,q,ee)});a&&h.append(b);let W,pe={root:e,config:t,rawConfig:n,card:r,update:K,dispose(){z.dispose(),j?.dispose()}};function K(I,q){pe.config=q;let ee=Ce(q),ae=q.entity,Q=I.states?.[ae],he=en(q),ce=q.compact_mode==="value",te=q.name??Q?.attributes?.friendly_name??ae??"—",O=!!ae||[q.tap_action,q.hold_action,q.double_tap_action].some(Boolean),V=q.tap_action??(ae?kn:Ua);l.hidden=!O||q.presence_indicators===!0,l.setAttribute("aria-label",String(te)),fe(l,I,e.host,ae,{...q,tap_action:V});let H=al(I,q,he);r.style.setProperty("--accent",le(H?.emptyColor||q.color)),r.dataset.controlKind=he,r.classList.toggle("no-hover",q.hover===!1),r.classList.toggle("tinted",String(q.color_background).toLowerCase()==="true"),r.style.borderColor=le(q.border_color,"");let de=Z(q.flat_button_padding);if(de!==null&&r.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,de))}px`),o.hidden=a||H?.width==null,o.hidden||r.style.setProperty("--fill",`${H.width}%`),x.hidden=q.show_name===!1,x.classList.toggle("two-lines",q.name_lines===2||!ce),M(x,String(te)),S.hidden=!ce||q.show_state===!1||["number","climate","humidity"].includes(he)||!ae&&q.state==null,A&&(A.hidden=S.hidden),!S.hidden){let k=rl(I,q);S.classList.toggle("button",_),S.classList.toggle("flat",w||q.value_background===!1),S.classList.toggle("textual",!k.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(k.value)),ae&&(fe(S,I,e.host,ae,{tap_action:kn}),S.setAttribute("aria-label",`${te} · ${k.text}`)),M(E,k.value),M(C,k.unit),C.hidden=!k.unit,A&&Ka(u,I,e.host,Ze(I,q.value_secondary,ae))}let se=Ze(I,q.secondary,ae);H?.text!=null?se.text=H.text:q.secondary==null&&!ce&&q.show_state!==!1&&(ae||q.state!=null)&&(se.text=he==="media"&&Q?.attributes?.media_title?[Q.attributes.media_title,Q.attributes.media_artist].filter(Boolean).join(" · "):String(q.state??Pe(I,ae,q.attribute).text)),b.classList.toggle("multiline",q.multiline===!0||ce&&(q.secondary!=null||H?.text!=null)&&q.multiline!==!1),a&&b.classList.toggle("percentage",H?.text!=null),Ka(b,I,e.host,se,q.secondary_bold);let ne=q.show_spool_color?"color":q.secondary_swatch_attribute,we=q.show_spool_color?"empty":q.secondary_swatch_empty_attribute,me=Q?.attributes?.[ne];if(q.show_spool_color!==!1&&ne&&se.text&&!["unknown","unavailable"].includes(Q?.state)&&Q?.attributes?.[we]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(me)&&!(me.length===9&&me.endsWith("00"))){let k=p("span","secondary-swatch");k.style.backgroundColor=me.slice(0,7),b.querySelector(".secondary-swatch")?.remove(),b.prepend(k)}else b.querySelector(".secondary-swatch")?.remove();c.hidden=!!q.commands_only||q.presence_indicators===!0,q.icon_actions&&(g.setAttribute("aria-label",q.icon_actions.label||te),fe(g,I,e.host,ae,q.icon_actions)),He(g,I,ae,q);let _e=q.icon_rgb&&wt(Q),U=_e?"rgb("+_e.join(", ")+")":H?.emptyColor;Je(g,U?{...q,color:U,icon_color:U}:nl(q,Q,he),I,ae),g.style.stroke=_e&&ui(_e)?"var(--primary-text-color)":"",g.style.strokeWidth=g.style.stroke?"1.5px":"",a&&f(H?.width,I.themes?.darkMode),g.hidden=q.show_icon===!1,W?.remove(),W=Ee(I,q,ee),W?(d.append(W),d.style.minWidth=g.hidden?"16px":""):d.style.minWidth="",d.hidden=g.hidden&&!W,F.forEach((k,T)=>k?.(I,q.sub_buttons[T]));for(let k of N.values())k.hidden=![...k.children].some(T=>!T.hidden);P.hidden=![...P.children].some(k=>!k.hidden),j?.update(I,q.range),z.update(I,q),qe(r,I,q,ee),q.commands_only&&ft(pe,!P.hidden||e.host.editMode||e.host.preview)}return pe}function zn(e,t,n,i=t){let a=_n.get(e);if(!a||a.rawConfig!==i||a.card.parentNode!==e||a.config!==t&&sl(a.config,t)){let r=a?.ownsHidden;a?.dispose(),a=ll(e,t,i),a.ownsHidden=r,_n.set(e,a),r&&!t.commands_only&&ft(a,!0)}a.update(n,t)}function Sn(e){let t=_n.get(e);t&&ft(t,!0),t?.dispose(),_n.delete(e)}function An(e,t,n,i){let a=typeof i=="string"?i:i?.action,r=p("span","mode-badge",t),s=a&&a!=="none"?p("button","mode-toggle",e):null;return r.setAttribute("role","img"),s&&r.setAttribute("aria-hidden","true"),(o,l,c,d=!1)=>{let g=l.mode_badge,f=String(g?.state??o.states?.[l.automation_entity]?.state??"").trim().toLowerCase(),m=f==="on"||f==="auto",x=["off","manuel","manual"].includes(f);if(r.hidden=!m&&!x||d&&!g,s&&(s.hidden=r.hidden),r.hidden)return;let h=m?c?"Automatique":"Automatic":c?"Manuel":"Manual";if(r.dataset.auto=String(m),M(r,m?"A":"M"),r.setAttribute("aria-label",h),s){let b=c?"Basculer le mode":"Switch mode";s.setAttribute("aria-label",`${h} · ${b}`),s.title=s.getAttribute("aria-label"),fe(s,o,n,l.automation_entity||l.entity,{tap_action:i})}}}var cl=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],Xa=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),Ja=new Map([...Xa.keys()].map((e,t)=>[e,t])),Ga=e=>Ja.get(e.toLowerCase())??Ja.size;function dl(e){return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.trim()))].sort((t,n)=>Ga(t)-Ga(n)):[]}function Ya(e,t,n){let i=p("div","climate-footer",e),a=p("div","hvac-modes",i);a.setAttribute("role","group");let r=cl.map(([j,z,N,L])=>{let F=p("button","hvac-mode-button",a);F.dataset.mode=j,F.append(J(L));let W=p("span",null,F);return F.addEventListener("click",()=>P("hvac_mode",j,F)),{mode:j,fr:z,en:N,button:F,label:W}}),s=p("div","fan-footer",i);s.setAttribute("role","group");let o=p("span","fan-label",s);o.append(J("mdi:fan"));let l=p("span",null,o),c=p("div","fan-stepper",s),d=p("button","fan-step",c);d.append(J("mdi:minus"));let g=p("output","fan-level",c),f=p("span","fan-value",g),m=p("span","fan-bars",g);m.setAttribute("aria-hidden","true");let x=Array.from({length:3},()=>p("span",null,m)),h=p("button","fan-step",c);h.append(J("mdi:plus"));let b,v,w,_,A,S,E,C=j=>j==="hvac_mode"?v?.state:v?.attributes?.fan_mode;function u(){clearTimeout(E),S=void 0}function P(j,z,N){let L=C(j);if(N.disabled||!z||z===L||S)return;S={key:j,previous:L},E=setTimeout(()=>{u(),y()},5e3),ze(b,t,n,{action:"perform-action",perform_action:`climate.set_${j}`,target:{entity_id:n},data:{[j]:z}},N)===!1&&u(),y()}function y(){let j=C("hvac_mode"),z=v?.attributes?.hvac_modes;a.setAttribute("aria-label",_?"Mode de la climatisation":"HVAC mode");for(let{mode:q,fr:ee,en:ae,button:Q,label:he}of r)Q.hidden=!Array.isArray(z)||!z.includes(q),Q.disabled=!w||!!S||Q.hidden,Q.setAttribute("aria-pressed",String(j===q)),M(he,_?ee:ae);a.hidden=r.every(({button:q})=>q.hidden);let N=_?"Ventilation":"Fan speed",L=C("fan_mode"),F=A.indexOf(L),W=Xa.get(String(L).toLowerCase()),pe=A.filter(q=>q.toLowerCase()!=="auto"),K=Math.round((pe.indexOf(L)+1)/Math.max(1,pe.length)*x.length),I=!w||j==="off"||!!S;s.hidden=!A.length,s.setAttribute("aria-label",N),s.toggleAttribute("data-disabled",!w||j==="off"),M(l,N),M(f,w?W?.[_?0:1]??L??"—":"—"),x.forEach((q,ee)=>q.toggleAttribute("data-filled",w&&ee<K)),d.setAttribute("aria-label",_?"Réduire la ventilation":"Decrease fan speed"),h.setAttribute("aria-label",_?"Augmenter la ventilation":"Increase fan speed"),d.disabled=I||F<=0,h.disabled=I||F>=A.length-1,i.hidden=a.hidden&&s.hidden}return d.addEventListener("click",()=>P("fan_mode",A[A.indexOf(C("fan_mode"))-1],d)),h.addEventListener("click",()=>P("fan_mode",A[A.indexOf(C("fan_mode"))+1],h)),{update(j,z,N,L){b=j,v=z,w=N,_=L,A=dl(v?.attributes?.fan_modes),S&&(!w||C(S.key)!==S.previous)&&u(),y()},dispose:u}}var Za=(e,t)=>Math.max(-t,Math.min(t,e)),Qa=e=>Array.from({length:yn+1},(t,n)=>{let i=2*Math.PI*n/yn;return`${50+e*Math.cos(i)}% ${50+e*Math.sin(i)}%`}),ul=`polygon(evenodd,${[...Qa(50),...Qa(27.5)].join(",")})`;function er(e,t){let n=p("div","dial-meter",e),i=p("div","dial-face",n),{scale:a,ticks:r,paintDial:s}=At(i),o=p("span","dial-orbit",r);p("span","dial-knob",o);let l=p("input","ruler dial-input",a);l.type="range";let c=p("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=ul,c.addEventListener("click",x=>x.stopPropagation());let d;function g(){let x=d?.id;d=void 0,x!=null&&c.hasPointerCapture(x)&&c.releasePointerCapture(x)}function f(x){let h=i.getBoundingClientRect(),b=x.clientX-h.left-h.width/2,v=x.clientY-h.top-h.height/2;return{angle:Math.atan2(b,-v)*180/Math.PI,distance:Math.hypot(b,v)/(h.width/2)}}function m(){let x=Number(l.min),h=Number(l.max),{rotation:b,sweep:v}=d;l.valueAsNumber=x+(b+v)/(2*v)*(h-x),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",x=>{if(l.disabled||!x.isPrimary||x.button!==0)return;let{angle:h,distance:b}=f(x);if(b<.55||b>1.16)return;let v=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||Ni;Math.abs(h)>v+6||(x.preventDefault(),l.focus({preventScroll:!0}),c.setPointerCapture(x.pointerId),d={id:x.pointerId,angle:h,sweep:v,rotation:Za(h,v)},m())}),c.addEventListener("pointermove",x=>{if(l.disabled||d?.id!==x.pointerId)return;let{angle:h,distance:b}=f(x);if(b<.35)return;let v=(h-d.angle+540)%360-180;d.rotation=Za(d.rotation+v,d.sweep),d.angle=h,m()}),c.addEventListener("pointerup",x=>{d?.id===x.pointerId&&(g(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",g);for(let x of["pointercancel","lostpointercapture"])c.addEventListener(x,h=>{d?.id===h.pointerId&&(g(),t())});return{face:i,scale:a,input:l,setBounds(x,h,b){g(),l.min=String(x),l.max=String(h),l.step=String(b)},paint(x,h,b){b||(l.value=String(x));let v=Number(l.min),w=Number(l.max),_=Math.max(0,Math.min(1,(x-v)/(w-v)));o.style.setProperty("--dial-rotation",String(2*_-1)),s(_),l.setAttribute("aria-valuetext",h)}}}var ji=`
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
[data-tone=idle],[data-tone=vacances] { --tone:var(--signature-wind-rose-color,#4db6ac) }
[data-tone=night] { --tone:var(--indigo-color,#8297d2) }
[data-tone=away] { --tone:var(--blue-grey-color,#8397a1) }
[data-tone=humidite] { --tone:var(--signature-weather-cool-color,#8bc3d2) }
[data-tone=fixed] { --tone:var(--deep-purple-color,#b18bc4) }
[data-tone=custom] { --tone:var(--blue-color,#5497cd) }
[data-tone=gap] { --tone:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
.dot { background:var(--tone) }
.segment { --segment-bg:var(--tone); background:var(--segment-bg) }
.segment:first-child { border-radius:5px 0 0 5px }
.segment:has(+ .marker),.segment:last-child { border-radius:0 5px 5px 0 }
.segment:only-child,.segment:first-child:has(+ .marker) { border-radius:5px }
.segment + .segment { box-shadow:inset 1px 0 var(--surface) }
.marker {
  position:absolute; top:-2px; bottom:-2px; width:2px; margin-left:-1px; pointer-events:none;
  border-radius:2px; background:color-mix(in srgb,var(--primary-color,#2681bc) 60%,#18304a);
  box-shadow:0 0 0 1px #fff,0 1px 3px #16334833;
}
@media (hover:hover) { .segment.editable:hover { --segment-bg:color-mix(in srgb,var(--tone) 92%,black) } }
@media (pointer:coarse) {
  .segment.editable { position:relative }
  .segment.editable::before { content:""; position:absolute; inset:-7px 0 }
}
`,tr=`${ji}

.setpoint { text-align:end; margin-inline:4px }
.title .origin {
  width:fit-content; max-width:100%; overflow-wrap:anywhere; margin-top:3px; padding:2px 9px; border-radius:999px;
  font-weight:var(--emphasis); line-height:1.35;
  color:color-mix(in srgb,var(--tone,var(--quiet)) 27%,var(--ink));
  background:color-mix(in srgb,var(--tone,var(--quiet)) 22%,var(--surface));
  display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;
}
.origin[data-tone=manual] { --tone:var(--pink-color,#c874a9) }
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
`,Cn=`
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
${Cn}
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
`;var We=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],tt={home:["Confort","Comfort"],idle:["Éco","Eco"],night:["Nuit","Night"],away:["Absent","Away"]},jt={home:"home-outline",idle:"leaf",night:"weather-night",away:"door-open",fixed:"thermometer",vacances:"beach",avance_h:"clock-start"},nt={...tt,humidite:["Humidité","Humidity"]},ir=e=>e==="humidite"?"temperature_humide":"temperature_"+e,ar=Object.keys(tt).map(ir),dt=86400;function Tt(e){if(typeof e!="string")return null;if(!e.trim()||e==="unknown")return{};try{let t=JSON.parse(e);return t&&typeof t=="object"&&!Array.isArray(t)?t:null}catch{return null}}function En(e,t,n){let i=e?.[n];return typeof i=="number"&&i>=10&&i<=25&&Number.isInteger(i*2)?i:t[ir(n)]}function je(e){if(e==="23:59:59.999999")return dt;let t=/^(\d{1,2}):([0-5]\d)(?::([0-5]\d)(?:\.\d+)?)?$/.exec(e);if(!t)return NaN;let n=Number(t[1])*3600+Number(t[2])*60+Number(t[3]||0);return n<=dt?n:NaN}function De(e){let t=n=>String(Math.floor(n)).padStart(2,"0");return t(e/3600)+":"+t(e%3600/60)+(e%60?":"+t(e%60):"")}function qt(e,t=new Date){let n=new Intl.DateTimeFormat("en-GB",{timeZone:e,weekday:"long",hourCycle:"h23",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(t),i=a=>n.find(r=>r.type===a).value;return{day:We.indexOf(i("weekday").toLowerCase()),time:je([i("hour"),i("minute"),i("second")].join(":"))}}function at(e){let t=[],n=0;return e.forEach((i,a)=>{let r=je(i.from),s=je(i.to);if(!(r>=n&&s>r))throw Error("Invalid schedule");r>n&&t.push({start:n,end:r}),t.push({start:r,end:s,index:a,block:i}),n=s}),n<dt&&t.push({start:n,end:dt}),t}function Mn(e,t){let n=e[t.day].find(i=>i.start<=t.time&&t.time<i.end);for(let i=0;i<=7;i++){let a=(t.day+i)%7;for(let r of e[a])if(!(!i&&r.start<=t.time)&&(!!r.block!=!!n.block||r.block?.data?.target!==n.block?.data?.target))return{active:n,next:r,day:a,offset:i}}return{active:n}}function Pt(e){if(!e||!We.some(n=>Array.isArray(e[n])))throw Error("Missing week");let t={};for(let n of We)t[n]=[...e[n]??[]].sort((i,a)=>je(i.from)-je(a.from)),at(t[n]);return t}var Ft=e=>Number.isFinite(e)||typeof e=="string"&&e.trim()!=="";function rr(e,t,n,i,a,{link:r=!0,keep:s=!1}={}){if(!Ft(a))throw Error("Missing target");let o=e.slice(),l=o[t];if(s&&(!l||n<je(l.from)||i>je(l.to)))throw Error("Outside slot");if(l&&r&&!s){let d=o[t-1],g=o[t+1];d&&n!==je(l.from)&&je(d.to)===je(l.from)&&(o[t-1]={...d,to:De(n)}),g&&i!==je(l.to)&&je(g.from)===je(l.to)&&(o[t+1]={...g,from:De(i)})}let c={...l,from:l&&je(l.from)===n?l.from:De(n),to:l&&je(l.to)===i?l.to:De(i)};return c.data={...l?.data,target:a},l?o[t]=c:o.push(c),s&&n>je(l.from)&&o.push({...l,to:c.from}),s&&i<je(l.to)&&o.push({...l,from:c.to}),o.sort((d,g)=>je(d.from)-je(g.from)),at(o),o}function Ot(e,t){return e.user?.is_admin===!0&&e.states?.[t]?.attributes?.editable===!0}async function or(e,t){let[n,i]=await Promise.all([e.callWS({type:"config/entity_registry/get",entity_id:t}),e.callWS({type:"schedule/list"})]),a=i.find(r=>r.id&&r.id===n?.unique_id);if(!a||!a.name||n.entity_id!==t||n.platform!=="schedule"||!We.every(r=>Array.isArray(a[r])))throw Error("Schedule not found");return{source:a,week:Pt(a)}}async function Ln(e,t){if(Ot(e,t))try{return await or(e,t)}catch{}let n=await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0});return{week:Pt(n.response?.[t])}}async function sr(e,t,n,i,a){if(!n||!Ot(e,t))throw Error("Read only");let r=await or(e,t);if(!a())return;if(JSON.stringify(r.source)!==JSON.stringify(n))return{conflict:!0};let{name:s,icon:o}=r.source,l=await e.callWS({type:"schedule/update",schedule_id:n.id,name:s,...o?{icon:o}:{},...Pt(i)});return{source:l,week:Pt(l)}}function Nn(e,t,n,i,a,{focus:r,onSaved:s,onClose:o}={}){let l=p("dialog","schedule-dialog",e);l.setAttribute("aria-label",a);let c=p("signature-schedule",null,l);function d(){l.parentNode&&(l.close(),l.remove(),o?.())}function g(f){c.preview=e.host.preview,c.editMode=e.host.editMode,c.hass=f}return c.closeSchedule=d,c.scheduleFocus=r,c.onWeekSaved=s,c.setConfig({type:"custom:signature-schedule",entity:t.schedule_entity,climate_entity:t.entity,profiles_entity:t.profiles_entity,name:i,pin:t.pin,order_entity:t.order_entity,automation_entity:t.automation_entity,temperature_humide:t.temperature_humide,...Object.fromEntries(ar.map(f=>[f,t[f]]))}),g(n),l.addEventListener("close",d),l.addEventListener("click",f=>{if(f.stopPropagation(),f.target!==l)return;let m=l.getBoundingClientRect();(f.clientX<m.left||f.clientX>m.right||f.clientY<m.top||f.clientY>m.bottom)&&d()}),l.addEventListener("keydown",f=>f.stopPropagation()),l.showModal(),{close:d,update:g}}var Pn=new WeakMap,lr=new Set(["unavailable","unknown"]),pl=new Set(["heating","preheating"]);function ml(e,t){let n=p("button","open-schedule",t);n.append(J("mdi:calendar-clock")),n.setAttribute("aria-haspopup","dialog");let i,a,r,s;function o(){i?.close()}return n.addEventListener("click",l=>{l.stopPropagation(),i||(i=Nn(e,a,r,s,n.title,{onClose:()=>{i=void 0}}))}),{close:o,update(l,c,d,g){r&&r.user?.id!==l.user?.id&&o(),r=l,a=c,s=d,n.title=(g?"Ouvrir le planning":"Open schedule")+" · "+s,n.setAttribute("aria-label",n.title),i?.update(r)}}}function gl(e,t,n){let i=e.host,a=t.entity,r=p("style");r.textContent=nr;let s=p("ha-card","thermostat");e.replaceChildren(r,s);let o=p("div","heading-row",s),l=p("button","heading",o),c=p("span","icon-box",l),d=J("mdi:radiator");p("span","icon",c).append(d);let g=An(o,c,i,t.mode_badge?.tap_action),f=t.schedule_entity?ml(e,o):null,m=t.variant==="dial",x=m?p("div","dial-controls",s):s,h=m?er(x,de):null;s.toggleAttribute("data-dial",m);let b=p("span","name",l),v=m?x:p("div","controls",s),w=p("button","step decrease",v);w.append(J("mdi:minus"));let _=p("div","readings",h?.face??v),A=p("output","setpoint",_),S=p("span","reading",A),E=p("span","unit",A),C=p("span","current",_),u=p("button","step increase",v);u.append(J("mdi:plus"));let P=h??Xe(s),{scale:y,input:j}=P,z=t.climate_controls?Ya(s,i,a):null,N,L,F,W,pe,K,I,q,ee,ae,Q=t.mode_buttons??[],he=Q.length?p("div","mode-footer",s):null,ce=he&&p("div","mode-controls",he);ce?.setAttribute("role","group");let te=Q.map((ne,we)=>{let me=p("button","mode-button",ce);me.dataset.pinIndex=we+1;let _e=p("span",null,me);return me.addEventListener("click",()=>{me.disabled||me.hidden||me.getAttribute("aria-pressed")==="true"||ze(N,i,a,t.mode_buttons[we].tap_action,me)}),{button:me,label:_e}});function O(){let ne=ae??q??F,we=ne==null?"—":K(ne);M(S,we),M(E,ne==null?"":W),A.setAttribute("aria-label",ne==null?"—":`${we} ${W}`);let me=q!=null;w.disabled=!L||me||L.down===L.value,u.disabled=!L||me||L.up===L.value,y.hidden=!L||L.min===L.max,j.disabled=y.hidden||me,!y.hidden&&P.paint(ne,`${we} ${W}`,ae!=null)}function V(){clearTimeout(ee),q=void 0}function H(ne,we){if(ae=void 0,!L||q!=null||!Number.isFinite(ne)||ne===L.value||ne<L.min||ne>L.max){O();return}ze(N,i,a,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:a},data:{temperature:ne}},we)!==!1&&(q=ne,ee=setTimeout(()=>{V(),O()},5e3)),O()}w.addEventListener("click",()=>H(L?.down,w)),u.addEventListener("click",()=>H(L?.up,u)),j.addEventListener("input",()=>{!L||q!=null||!Number.isFinite(j.valueAsNumber)||(ae=j.valueAsNumber,O())}),j.addEventListener("change",()=>H(j.valueAsNumber,j));function de(){ae=void 0,O()}j.addEventListener("blur",de),j.addEventListener("pointercancel",de);function se(ne,we){N=ne,t=we;let me=N.states?.[a],_e=me?.attributes??{},U=!!me&&!lr.has(me.state),T=(N.locale?.language||N.language||"en").startsWith("fr"),R=W;W=N.config?.unit_system?.temperature||"°C",pe=Oe(N,2).format,K=h&&W==="°C"?Oe(N,2,1).format:pe;let $=L;L=Ei(me,W),!L||R!==W||$?.min!==L.min||$?.max!==L.max||$?.step!==L.step?(ae=void 0,V(),L&&P.setBounds(L.min,L.max,L.step)):$.value!==L.value&&V(),F=U&&bn(me)?Z(_e.temperature):null;let D=String(t.name||_e.friendly_name||a||"Thermostat");f?.update(N,t,D,T),M(b,D),l.disabled=!a,l.setAttribute("aria-label",D),fe(l,N,i,a,{...t,tap_action:t.tap_action??{action:"more-info"}}),j.setAttribute("aria-label",(T?"Consigne":"Setpoint")+" · "+D),w.setAttribute("aria-label",T?"Diminuer la consigne":"Decrease setpoint"),u.setAttribute("aria-label",T?"Augmenter la consigne":"Increase setpoint");let Y=!U||me.state==="off"?"off":pl.has(_e.hvac_action)?"heating":_e.hvac_action==="cooling"?"cooling":"idle";s.dataset.state=Y,typeof N.themes?.darkMode=="boolean"&&(s.style.colorScheme=N.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",le(t.color,"")),d.style.color=le(t.icon_color,""),d.icon=t.icon||_e.icon||(Y==="heating"?"mdi:fire":Y==="cooling"?"mdi:snowflake":"mdi:radiator");let ue=U?Z(_e.current_temperature):null;if(C.hidden=ue==null,ue!=null){M(C,`${pe(ue)}°`);let oe=T?"Température actuelle":"Current temperature";C.setAttribute("aria-label",`${oe} · ${pe(ue)} ${W}`),C.title=C.getAttribute("aria-label")}if(z?.update(N,me,U,T),ce){let oe=N.states?.[t.mode_entity||t.automation_entity||a],be=String(t.mode_state??oe?.state??"").trim(),ge=be!==""&&!lr.has(be);ce.setAttribute("aria-label",T?"Mode du thermostat":"Thermostat mode"),te.forEach(({button:G,label:ie},ve)=>{let Se=t.mode_buttons[ve],Me=String(Se.name??"").trim(),ke=String(Se.state??"").trim(),Le=Se.tap_action?.action??Se.tap_action;M(ie,Me),G.hidden=!Me||!ke||!Le||Le==="none",G.disabled=!U||!ge,G.setAttribute("aria-pressed",String(U&&ge&&ke===be))}),he.hidden=te.every(({button:G})=>G.hidden)}g(N,t,T,!!he&&!he.hidden);let ye=Ce(t);I?.remove(),I=Ee(N,t,ye),I&&c.append(I),qe(s,N,t,ye),O()}return{rawConfig:n,isDial:m,card:s,update:se,dispose(){f?.close(),V(),z?.dispose()}}}function cr(e,t,n,i=t){let a=Pn.get(e);(!a||a.rawConfig!==i||a.isDial!==(t.variant==="dial")||a.card.parentNode!==e)&&(a?.dispose(),a=gl(e,t,i),Pn.set(e,a)),a.update(n,t)}function dr(e){Pn.get(e)?.dispose(),Pn.delete(e)}function Ti(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,s=>s.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let s=7;s>=0;s--)i.push(Math.floor(a/2**(8*s))&255);let r=(s,o)=>s>>>o|s<<32-o;for(let s=0;s<i.length;s+=64){let o=new Uint32Array(64);for(let b=0;b<16;b++){let v=s+b*4;o[b]=i[v]<<24|i[v+1]<<16|i[v+2]<<8|i[v+3]}for(let b=16;b<64;b++){let v=o[b-15],w=o[b-2],_=r(v,7)^r(v,18)^v>>>3,A=r(w,17)^r(w,19)^w>>>10;o[b]=o[b-16]+_+o[b-7]+A>>>0}let[l,c,d,g,f,m,x,h]=n;for(let b=0;b<64;b++){let v=r(f,6)^r(f,11)^r(f,25),w=f&m^~f&x,_=h+v+w+t[b]+o[b]>>>0,A=r(l,2)^r(l,13)^r(l,22),S=l&c^l&d^c&d,E=A+S>>>0;h=x,x=m,m=f,f=g+_>>>0,g=d,d=c,c=l,l=_+E>>>0}[l,c,d,g,f,m,x,h].forEach((b,v)=>{n[v]=n[v]+b>>>0})}return n.map(s=>s.toString(16).padStart(8,"0")).join("")}var ur=Symbol("signature-reaction-dispatched"),qi=Symbol("signature-reaction-is-current"),pr=e=>/\{[\{%#]/.test(e);function mr(e,t,n,i,a){let r=i,s=i.Date,o=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],g=[],f=new Map,m=new Set,x=k=>{let T=Number(k);return Number.isFinite(T)&&T>0?Math.min(T,86400)*1e3:0},h=()=>r.location.pathname+r.location.search+r.location.hash,b=k=>k===!0||k===1||["true","on","yes","1"].includes(String(k).trim().toLowerCase()),v=k=>typeof k=="string"?k.trim()||null:Number.isFinite(k)?k:null,w=(k,T)=>!T||Object.entries(T).every(([R,$])=>$&&typeof $=="object"&&!Array.isArray($)?w(k?.[R],$):JSON.stringify(k?.[R])===JSON.stringify($)),_={capture:!0,passive:!0},A=!1,S,E=s.now(),C=!1,u,P,y=!1,j=k=>{let T=k.host,R=T.hass??k.hass,$=T._config??k.config;return T.isConnected&&!T.editMode&&!T.preview&&R?.connection===e&&R?.user?.id===t&&!!R?.user?.is_admin===k.admin&&$?.reactions===k.options},z=()=>{if(P&&j(P))return P;P=void 0;for(let k of c)if(j(k)){P=k;break}return P},N=()=>!A&&!C&&e.connected!==!1&&!!z(),L=(k,T)=>{k.warning!==T&&(k.warning=T,i.console.warn("Signature Reactions [règle "+k.number+"]: "+T))},F=k=>{if(k)try{Promise.resolve(k()).catch(()=>{})}catch{}},W=k=>{l(k.delayTimer),k.delayTimer=void 0,k.generation++;for(let T of[...m])T.entry===k&&T.cancel()},pe=(k,T,R)=>{let $=f.get(k);$||($={active:!0,callbacks:new Set([R])},f.set(k,$),Promise.resolve(e.subscribeMessage(D=>{if($.active&&!A)for(let Y of $.callbacks)Y(D)},T)).then(D=>{$.active?$.unsubscribe=D:F(D)}).catch(()=>{if(!(!$.active||A))for(let D of d)D.subscription===k&&L(D,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),$.callbacks.add(R)},K=k=>{k.defaultPrevented||k.detail?.[ur]?.()},I=(k,T,R)=>{let $=z();if(!N()||!$||!k?.action||k.action==="none"||k.action==="navigate"&&!ce(k.navigation_path))return;let D={action:"tap",config:{entity:$.config.entity,tap_action:k}},Y=h();D[qi]=()=>N()&&j($)&&h()===Y&&(!R||R()),T&&(D[ur]=T),$.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:D}))},q=k=>typeof k=="string"?pr(k):k&&typeof k=="object"&&Object.values(k).some(q),ee=async(k,T,R,$)=>{if(!$)return T;let D=!1,Y=k.data,ue=async oe=>Array.isArray(oe)?Promise.all(oe.map(ue)):oe&&typeof oe=="object"?Object.fromEntries(await Promise.all(Object.entries(oe).map(async([be,ge])=>[be,await ue(ge)]))):typeof oe!="string"||!pr(oe)?oe:new Promise(be=>{let ge={active:!0,entry:k};m.add(ge);let G=ie=>{ge.active&&(ge.active=!1,l(ge.timer),m.delete(ge),F(ge.unsubscribe),be(ie))};ge.cancel=()=>{D=!0,G(void 0)},ge.timer=o(ge.cancel,1e4),Promise.resolve(e.subscribeMessage(ie=>{ie?.error||!N()||R!==k.generation?ge.cancel():G(ie?.result)},{type:"render_template",template:oe,variables:{event:{data:Y},user_id:t},report_errors:!0})).then(ie=>{ge.active?ge.unsubscribe=ie:F(ie)}).catch(ge.cancel)}),ye=await ue(T);return D?(N()&&R===k.generation&&L(k,"paramètre Jinja invalide ou indisponible ; action annulée."),null):ye},ae=()=>{u&&(l(u.timer),u=null)},Q=()=>{for(let k of g)u&&(l(k.idleTimer),k.idleTimer=void 0),!k.idleTimer&&!k.idleFired&&!u&&!A&&(k.idleTimer=o(()=>{if(k.idleTimer=void 0,s.now()<E+k.idleAfter){Q();return}N()&&(k.idleFired=!0,y=!0,O(k,{}))},Math.max(0,E+k.idleAfter-s.now())))},he=()=>{let k=u;if(!(!k||!N())){if(ae(),!k.expected||h()===k.expected){let T=k.entry.generation;I(k.action,void 0,()=>k.entry.generation===T)}E=s.now(),Q()}},ce=k=>{if(typeof k!="string"||!k||!/^(\/|\?|#)/.test(k)||k.startsWith("//"))return null;try{let T=new URL(k,r.location.href);return T.origin===r.location.origin?T.pathname+T.search+T.hash:null}catch{return null}},te=async k=>{if(!N())return;let{rule:T}=k,R=k.generation,$=await ee(k,T.action,R,k.actionTemplate),D=k.returnAfter||T.return_on_false,Y=D&&(T.return_mode==="action"||!!T.return_action),ue=Y?await ee(k,T.return_action,R,k.returnTemplate):null;if(!N()||R!==k.generation||!$||Y&&!ue)return;let ye=$.action==="navigate"?ce($.navigation_path):null;if($.action==="navigate"&&!ye){L(k,"destination interne invalide.");return}let oe=D?u?.entry===k?u.origin:h():void 0,be=k.returnAfter,ge=()=>R===k.generation;if(!D){I($,void 0,ge),E=s.now(),Q();return}let G=!1;I($,()=>{if(G||!N()||R!==k.generation)return;if(G=!0,!ye&&!Y){L(k,"le retour précédent nécessite une action de navigation.");return}let ie=Y?ue:{action:"navigate",navigation_path:oe,navigation_replace:!0};ae(),u={entry:k,origin:oe,expected:ye,action:ie,deadline:be?s.now()+be:0},be&&(u.timer=o(he,be)),E=s.now(),Q()},ge)},O=(k,T)=>{if(!N())return;W(k),k.data=T;let R=k.generation,$=k.delay;$?k.delayTimer=o(()=>{k.generation===R&&te(k)},$):te(k)},V=(k,T)=>{if(T?.error){W(k),k.seeded=!1,k.initial=!1,L(k,"template invalide ; aucune action exécutée.");return}let R=k.onChange?v(T?.result):b(T?.result),$=R!==null&&R!==!1,D=k.value,Y=k.seeded,ue=k.initial!==!1;k.initial=!1,($||!k.onChange)&&(k.value=R),k.seeded=!0,N()&&($&&(Y?R!==D:ue&&k.rule.fire_on_load===!0)&&O(k,{}),$||(W(k),k.rule.return_on_false&&u?.entry===k&&he()))},H=()=>{N()&&u?.expected&&h()!==u.expected&&(ae(),E=s.now(),Q())},de=k=>{if(!(k.isTrusted===!1||!N())&&(E=s.now(),y)){y=!1;for(let T of g)T.idleFired=!1;Q()}},se=()=>{C=!0;for(let k of d)k.seeded=!1,k.initial=!1,W(k)},ne=()=>{C=!1;for(let k of d)k.seeded=!1;u?.deadline&&(l(u.timer),u.timer=o(he,Math.max(0,u.deadline-s.now()))),E=s.now(),Q()},we=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],me={add(k){l(S),c.add(k),_e&&k.host.addEventListener("hass-action",K),u?.deadline&&u.deadline<=s.now()&&(l(u.timer),u.timer=o(he,0)),u||Q()},remove(k,T){c.delete(k),_e&&k.host.removeEventListener("hass-action",K),P===k&&(P=void 0),c.size||(l(S),T?me.dispose():S=o(()=>me.dispose(),2e4))},dispose(){if(!A){A=!0,l(S),ae();for(let k of d)W(k),l(k.idleTimer);for(let k of f.values())k.active=!1,F(k.unsubscribe);for(let k of[...m])k.cancel();if(g.length)for(let k of we)r.removeEventListener(k,de,_);_e&&(r.removeEventListener("location-changed",H),r.removeEventListener("popstate",H),r.removeEventListener("hashchange",H)),e.removeEventListener?.("disconnected",se),e.removeEventListener?.("ready",ne);for(let k of c)k.host.removeEventListener("hass-action",K);c.clear(),P=void 0,a()}}};for(let k of n){let T=k.trigger==="idle"?x(k.seconds):0,R={rule:k,number:d.length+1,generation:0,seeded:!1,onChange:k.on_change===!0,delay:x(k.delay),returnAfter:x(k.return_after),idleAfter:T,actionTemplate:q(k.action),returnTemplate:q(k.return_action)};d.push(R),k.trigger==="idle"&&g.push(R)}let _e=d.some(k=>k.returnAfter||k.rule.return_on_false),U=!1;if(me.start=k=>{if(!(A||U)){if(k.hass.user?.id!==t){me.dispose();return}U=!0;for(let T of d)if(T.rule.trigger!=="idle"){if(T.rule.trigger==="template"){if(typeof T.rule.template!="string"||!T.rule.template.trim())continue;T.subscription="template:"+T.rule.template,pe(T.subscription,{type:"render_template",template:T.rule.template,variables:{user_id:t},report_errors:!0},R=>V(T,R));continue}k.hass.user?.is_admin&&(T.subscription="event:"+T.rule.event_type,pe(T.subscription,{type:"subscribe_events",event_type:T.rule.event_type},R=>{N()&&z()?.hass.user?.is_admin&&w(R?.data,T.rule.event_data)&&O(T,R.data||{})}))}}},g.length)for(let k of we)r.addEventListener(k,de,_);return _e&&(r.addEventListener("location-changed",H),r.addEventListener("popstate",H),r.addEventListener("hashchange",H)),e.addEventListener?.("disconnected",se),e.addEventListener?.("ready",ne),me}var gr=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),s=r?"Code requis":"PIN required",o=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",s),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(z=>'<button type="button" data-digit="'+z+'">'+z+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let g=d.querySelector("form"),f=d.querySelector("input"),m=d.querySelector(".signature-pin-error"),x=d.querySelector("[data-reveal]"),h=d.querySelector("[data-clear]"),b=[...d.querySelectorAll("[data-digit]")],v=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=s,f.setAttribute("aria-label",o),f.placeholder=o,d.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),h.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),x.setAttribute("aria-label",c),v.setAttribute("aria-label",l),f.inputMode="none",f.readOnly=!0;let w=!1,_=!1,A=!1,S=()=>/^[0-9]+$/.test(f.value),E=()=>{f.disabled=x.disabled=w||_,b.forEach(z=>{z.disabled=w||_}),h.disabled=w||_||!f.value,v.disabled=w||_||!S()},C=()=>{f.type="password",x.setAttribute("aria-pressed","false"),x.setAttribute("aria-label",c)},u=()=>{A||(A=!0,f.value="",C(),d.open&&d.close(),d.remove(),a())},P=z=>{!w&&!_&&!A&&(f.value+=z,E(),f.focus())};b.forEach(z=>z.addEventListener("click",()=>P(z.dataset.digit))),h.addEventListener("click",()=>{f.value="",E(),f.focus()}),f.addEventListener("input",E),x.addEventListener("click",()=>{let z=f.type==="password";f.type=z?"text":"password",x.setAttribute("aria-pressed",String(z)),x.setAttribute("aria-label",z?r?"Masquer le code":"Hide PIN":c),f.focus()}),d.addEventListener("keydown",z=>{if(z.key==="Escape"){z.preventDefault(),z.stopPropagation(),u();return}w||_||z.ctrlKey||z.metaKey||z.altKey||(/^[0-9]$/.test(z.key)?(z.preventDefault(),P(z.key)):["Backspace","Delete"].includes(z.key)?(z.preventDefault(),f.value=z.key==="Delete"?"":f.value.slice(0,-1),E()):z.key==="Enter"&&z.target===f&&(z.preventDefault(),v.disabled||g.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",u);let y=z=>{let{left:N,right:L,top:F,bottom:W}=d.getBoundingClientRect();return z.target===d&&(z.clientX<N||z.clientX>L||z.clientY<F||z.clientY>W)},j=!1;d.addEventListener("pointerdown",z=>{j=y(z)}),d.addEventListener("pointercancel",()=>{j=!1}),d.addEventListener("click",z=>{let N=j&&y(z);j=!1,N&&(z.preventDefault(),z.stopPropagation(),u())}),d.addEventListener("cancel",z=>{z.preventDefault(),u()}),d.addEventListener("close",u),g.addEventListener("submit",async z=>{if(z.preventDefault(),A||w||_||!S()||!g.reportValidity())return;if(!n()){f.value="",m.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,_=!0,E();return}w=!0,m.hidden=!0;let N=f.value;f.value="",C(),E();try{let L=await i(N);if(A)return;L?(m.textContent=L,m.hidden=!1):u()}catch{if(A)return;m.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{w=!1,A||(E(),f.focus())}}),E(),e.append(d);try{d.showModal(),f.focus()}catch{u()}return{dialog:d,dismiss:u}},Fi=`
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
`;var It=new WeakMap,fr=["hass-action","hass-more-info"];function hr(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function Oi(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var fl=[...new Set([...Fi.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function hl(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of fl)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=Fi,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function br(e,t,n,i){let{host:a,options:r,user:s}=e,{index:o,available:l}=Oi(a,t);if(!l)return;if(!hr(r,s,o))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:d}=hl(a),g=e.hass.language||e.hass.locale?.language||"en",f=g.startsWith("fr"),m=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?Ti(String(r.code)):null),x={};return e.pending=x,new Promise((h,b)=>{let v=()=>{let A=Oi(a,t);return It.get(a)===e&&e.pending===x&&A.available&&A.index===o&&(!i||i())&&(!a.hass||a.hass.user?.id===s&&a.hass.connection===e.connection)};x.current=v;let _=gr({root:c,lang:g,available:v,onDismiss:()=>{e.pending===x&&(e.pending=void 0),d.remove(),h()},onSubmit:A=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return f?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(Ti(A)!==m.toLowerCase())return f?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!v())return f?"Commande expirée.":"Action expired.";try{h(n())}catch(S){b(S)}}});x.dismiss=_.dismiss})}function Ii(e,t,n){let i=It.get(e);return i?br(i,t??e,n):n()}function $i(e){let t=It.get(e);if(t){It.delete(e),t.pending?.dismiss();for(let n of fr)e.removeEventListener(n,t.intercept,!0)}}function xr(e,t,n){let i=t.pin,a=It.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if($i(e),!i||i.enabled===!1)return;let r=new WeakSet,s={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};s.intercept=o=>{if(r.delete(o))return;let l=o.composedPath()[0],{index:c}=Oi(e,l);if(!hr(i,s.user,c))return;o.preventDefault(),o.stopImmediatePropagation();let d=structuredClone(o.detail);if(d&&typeof d=="object")for(let g of Object.getOwnPropertySymbols(o.detail))d[g]=o.detail[g];br(s,l,()=>{let g=new CustomEvent(o.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});r.add(g),l.dispatchEvent(g)},d?.[qi])},It.set(e,s);for(let o of fr)e.addEventListener(o,s.intercept,!0)}var bt=e=>!!e&&!["unknown","unavailable"].includes(e.state),$t={manual:["Manuel","Manual"],pending:["En attente","Pending"],window:["Fenêtre ouverte","Window open"],override:["Forçage","Override"],rule:["Règle","Rule"],humidity:nt.humidite,vacation:["Vacances","Vacation"],away:tt.away,night:tt.night,anticipation:["Retour anticipé","Preheating"],schedule:["Planning","Schedule"]};function jn(e,t){let n=t[e.entity];if(!bt(n))return{};let i=t[e.automation_entity];if(i?.state==="off")return{source:"manual"};if(e.automation_entity&&i?.state!=="on")return{};let a=Tt(t[e.order_entity]?.state);if(!a||typeof a.order!="string")return{};if(a.manual===!0)return{source:"manual"};if(a.resume===!0)return{source:"pending"};let r=a.source==="rule"&&typeof a.rule=="string"?a.rule.trim():"";if(a.pending===!0)return r?{source:"pending",name:r}:{source:"pending"};let s=n.attributes?.temperature,o=n.state==="off"?"off":Number.isFinite(s)?n.state+";"+s:"";if(!o||!a.order)return{};if(a.order!==o)return{source:"manual"};let{source:l,profile:c,entity:d}=a,g=l==="override"&&typeof d=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(d)?t[d]?.attributes?.friendly_name:r||void 0;return{source:l,profile:c,name:g}}var bl={manual:"manual",window:"window",humidity:"humidite",vacation:"vacances",night:"night",away:"away",override:"home"};function yr(e,t,n){let{source:i,profile:a,name:r}=jn(e,t);if(typeof i!="string"||!Object.hasOwn($t,i))return;let s=$t[i][n],o=bl[i];if(i==="pending"&&r)return{caption:s+" · "+r,tone:o};if(i==="manual")return{caption:n?"Manual setting":"Réglage manuel",tone:o};if(i==="away"||i==="night")return{caption:n?s+" mode":"Mode "+s,tone:o};if(["schedule","anticipation","override","rule"].includes(i)){if((a==="fixed"||typeof a=="string"&&Object.hasOwn(nt,a))&&(o=a),i==="rule")return{caption:r||s,tone:o};let l=r||(o==="fixed"?n?"Fixed":"Fixe":nt[o]?.[n]);if(l)return{caption:s+" · "+l,tone:o}}return{caption:s,tone:o}}var Tn=[...Object.keys(tt),"vacances","avance_h"];function vr(e){let t=e?.avance_h,n=e?.vacances;if(!(!Number.isFinite(n)||n<10||n>25||!Number.isInteger(2*n)))return Number.isFinite(t)&&t>=0&&t<=24&&Number.isInteger(2*t)?t:0}async function wr(e,t){let n;if(!t.length)return new Map;try{n=(await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0})).response}catch{n={},await Promise.all(t.map(async a=>{try{n[a]=(await Ln(e,a)).week}catch{}}))}let i=new Map;for(let a of t)if(n?.[a])try{let r=Pt(n[a]);i.set(a,We.map(s=>at(r[s])))}catch{}return i}function rt(e,t,n,i,a){let r=p("button",t,e);return a?(r.setAttribute("aria-label",n),r.title=n,r.append(J("mdi:"+a))):M(r,n),r.onclick=i,r}function Wi(e,t,n,i,a=!1){let r=p("div","time-field",e);M(p("span","caption",r),t);let s=p("div","digits",r);function o(g,f,m){s.childElementCount&&M(p("span",null,s),":");let x=p("select",null,s);x.setAttribute("aria-label",t+" · "+g);for(let h=0;h<f;h++)x.add(new Option(String(h).padStart(2,"0"),h));return x.value=m,x}let l=o(i("heures","hours"),a?25:24,Math.floor(n/3600)),c=o(i("minutes","minutes"),60,Math.floor(n%3600/60)),d=n%60?o(i("secondes","seconds"),60,n%60):null;return r.append(J("mdi:clock-outline")),r.onclick=g=>{if(!g.target.closest("select")){l.focus();try{l.showPicker?.()}catch{}}},()=>{for(let g of d?[c,d]:[c])g.disabled=l.value==="24",g.disabled&&(g.value=0);return Number(l.value)*3600+Number(c.value)*60+Number(d?.value||0)}}function Ri(e,t,n=!1){let i=p("label","check",e),a=p("input",null,i);return a.type="checkbox",a.checked=n,M(p("span",null,i),t),a}function _r(e,t){if(e===dt)return t("Journée entière","All day");if(e%60)return De(e);let n=e%3600/60;return e<3600?n+" min":Math.floor(e/3600)+" h"+(n?" "+String(n).padStart(2,"0"):"")}function kr(e,t,n,i,a,r,s=!1){let o=s?" · "+t:"",l=p("div","adjust",e),c=rt(l,"decrease",a("Diminuer","Decrease")+o,()=>m(-1),"minus"),d=p("input",null,l);d.type="number",d.inputMode="decimal",d.step=s?i.step:"any",d.min=i.min,d.max=i.max,d.setAttribute("aria-label",t+" ("+i.unit+")"),d.value=n??"";let g=Number.isFinite(i.suggestion);g&&(d.placeholder="—"),M(p("span",null,l),i.unit);let f=rt(l,"increase",a("Augmenter","Increase")+o,()=>m(1),"plus");function m(x){let h=Number.isFinite(d.valueAsNumber)?d.valueAsNumber+x*i.step:i.suggestion??i.min;d.value=Math.max(i.min,Math.min(i.max,Number(h.toFixed(3)))),r()}return()=>{let x=d.valueAsNumber,h=g&&!d.value&&!d.validity.badInput;return c.disabled=h||x<=i.min,f.disabled=x>=i.max,h?null:d.validity.valid?x:NaN}}function Di(e,t,n){for(let i of e.querySelectorAll(".profile-temp")){let a=t(i.parentElement.dataset.tone);M(i,Number.isFinite(a)?n(a):""),i.hidden=!Number.isFinite(a)}}function xl(e,{row:t,t:n,reading:i,temp:a,bounds:r},s){let o=t.block?.data?.target,l=typeof o=="string"&&Object.hasOwn(tt,o),c=t.block?Ft(o)?l?o:typeof o=="number"?"fixed":"custom":null:"home",d=c,g=n("Profil","Profile");M(p("strong","profile-heading",e),g);let f=p("div","profile-grid",e);f.setAttribute("role","group"),f.setAttribute("aria-label",g);let m=[];function x(C,u){let P=rt(f,"choice","",()=>{d=C,s()});P.dataset.tone=C,jt[C]&&P.append(J("mdi:"+jt[C])),M(p("span","choice-name",P),u);let y=J("mdi:check");return y.className="tick",P.append(y),m.push(P),P}for(let[C,u]of Object.entries(tt)){let P=x(C,n(...u));p("strong","profile-temp",P)}Di(f,i,a);let h=x("fixed",n("Fixe","Fixed")),b=p("strong",null,h),v=o==="humidite"?n("Conserver l’ancien créneau","Keep existing slot"):String(o);c==="custom"&&x("custom",v);let w=p("div","fixed-value",e),_=n("Température fixe","Fixed temperature");M(p("span","caption",w),_);let A=[i(c),r.current,i("home")].find(C=>Number.isFinite(C)&&C>=r.min&&C<=r.max),S=kr(w,_,typeof o=="number"?o:A,r,n,s);return{originalName:l?n(...tt[o]):c==="fixed"?a(o):o==="humidite"?n("le profil existant","existing profile"):o,read(){for(let u of m)u.setAttribute("aria-pressed",String(u.dataset.tone===d));w.hidden=d!=="fixed";let C=S();if(M(b,Number.isFinite(C)?a(C):"—"),d==="fixed"){if(!Number.isFinite(C))throw Error();return C}return d==="custom"?o:d}}}function yl(e,t,n){let{row:i,blocks:a,dayNames:r,day:s,t:o}=t,l=p("div","slot-heading",e);M(p("strong",null,l),r[s]);let c=p("span","caption",l),d=p("div","slot-actions",l),g=p("div","slot-editor",e),f=p("div","times",g),m=Wi(f,o("Début","Start"),i.start,o),x=Wi(f,o("Fin","End"),i.end,o,!0),h=xl(g,t,n),b=a[i.index-1],v=a[i.index+1],w=b&&je(b.to)===i.start,_=v&&je(v.from)===i.end,A=w||_?Ri(g,o("Ajuster les créneaux voisins","Adjust adjacent slots"),!0):null,S=Ri(g,""),E=!1;S.oninput=()=>{E=!0};let C=p("div","confirm",e),u="edit",P;function y(j){if(u=j,g.hidden=d.hidden=u!=="edit",C.replaceChildren(),u==="split"){let z=Math.floor((i.start+i.end)/120)*60;P=Wi(C,o("Heure de séparation","Split time"),z,o),M(p("div","pending-action",C),o("Les deux créneaux garderont le même profil.","Both slots will keep the same profile."))}u==="delete"&&M(p("strong",null,C),o("Supprimer ce créneau ?","Delete this slot?")),n()}if(i.block){if(Ft(i.block.data?.target)&&i.end-i.start>=120){let j=rt(d,"split",o("Diviser le créneau","Split slot"),()=>y("split"),"content-cut");M(p("span",null,j),o("Diviser","Split"))}rt(d,"delete",o("Supprimer le créneau","Delete slot"),()=>y("delete"),"trash-can-outline")}return{back:()=>u==="edit"?t.cancel():y("edit"),read(j){if(M(j,u==="delete"?o("Supprimer","Delete"):u==="split"?o("Diviser","Split"):o("Enregistrer","Save")),j.classList.toggle("danger",u==="delete"),u!=="edit"&&M(c,De(i.start)+" – "+De(i.end)),u==="delete")return a.filter((ee,ae)=>ae!==i.index);if(u==="split"){let ee=P();if(!(i.start<ee&&ee<i.end))throw Error();let ae=a.slice();return ae.splice(i.index,1,{...i.block,to:De(ee)},{...i.block,from:De(ee)}),ae}let z=m(),N=x();M(c,i.block?N>z?_r(N-z,o):"—":o("Nouveau créneau","New slot"));let L=h.read(),F=z>i.start,W=N<i.end,K=i.block&&z>=i.start&&N<=i.end&&z<N&&(F||W)&&Ft(i.block.data?.target)&&L!==i.block.data.target,I=w&&z!==i.start||_&&N!==i.end;if(S.parentElement.hidden=!K,K){E||(S.checked=!I||F&&W);let ee=F&&W?o("avant et après","before and after"):F?o("avant","before"):o("après","after");M(S.nextElementSibling,o("Garder ","Keep ")+h.originalName+" "+ee)}let q=K&&S.checked;return A&&(A.parentElement.hidden=q||!I),L===null?null:rr(a,i.index,z,N,L,{link:!!A?.checked,keep:q})}}}function zr(e,t){let{week:n,day:i,row:a,dayNames:r,t:s,zone:o,preview:l,cancel:c,submit:d}=t,g=p("div","editing",e),f=p("fieldset",null,g),m=n[We[i]],x,h=c;if(a){f.setAttribute("aria-label",r[i]);let S=yl(f,{...t,blocks:m},A);x=()=>({[We[i]]:S.read(_)}),h=S.back}else{M(p("legend",null,f),r[i]+" · "+s("Copier la journée","Copy day")),M(p("div","pending-action",f),s("Remplacer les jours sélectionnés","Replace the selected days"));let S=p("div","targets",f),E=We.map((C,u)=>u!==i&&Ri(S,r[u]));x=()=>Object.fromEntries(We.filter((C,u)=>E[u]?.checked).map(C=>[C,m]))}let b=t.actions??f,v=p("div","validation",b);v.setAttribute("role","status");let w=p("div","edit-footer",b);rt(w,"cancel",s("Annuler","Cancel"),h);let _=rt(w,"save",s("Enregistrer","Save"),()=>{let S=A();!S||_.disabled||d(S,_,f,v)});function A(){try{let S=x();if(Object.entries(S).some(([z,N])=>!N||N.some(L=>!Ft(L.data?.target)&&!n[z].includes(L)))){l(n),_.disabled=!0,M(v,a?S[We[i]]?s("Attribue un profil au créneau voisin avant de l’ajuster.","Assign a profile to the adjacent slot before adjusting it."):s("Choisis un profil ou une température fixe.","Choose a profile or a fixed temperature."):s("Attribue un profil à chaque créneau avant de copier la journée.","Assign a profile to each slot before copying the day."));return}let E={...n,...S},C=qt(o),u=z=>at(z[We[C.day]]).find(N=>N.start<=C.time&&N.end>C.time).block,P=u(n),y=u(E),j=!!P!=!!y||P?.data?.target!==y?.data?.target;return M(v,j?s("Le créneau actif change. Le chauffage peut repasser en Auto.","The current slot changes. Heating may switch back to Auto."):""),l(E),_.disabled=!Object.keys(S).length||JSON.stringify(E)===JSON.stringify(n),E}catch{l(n),_.disabled=!0,M(v,s("Vérifie les horaires, les chevauchements et la température.","Check the times, overlapping slots and temperature."))}}return f.oninput=f.onchange=A,A(),g}function Sr(e,{data:t,attributes:n,reading:i,t:a,actions:r,cancel:s,submit:o}){let l=p("div","editing",e),c=p("fieldset","profile-editor",l);M(p("legend",null,c),a("Températures des profils","Profile temperatures")),M(p("span","caption",c),a("Pour tous les créneaux de cette pièce.","For every slot in this room."));let d={min:10,max:25,step:.5,unit:"°C"};function g(C,u,P,y,j=d){let z=p("div","profile-row",C);return z.dataset.tone=u,z.append(J("mdi:"+jt[u])),M(p("strong",null,z),P),kr(z,P,y,j,a,E,!0)}let f=Object.entries(tt).map(([C,u])=>[C,g(c,C,a(...u),i(C))]),m=i("vacances"),x=p("div","vacation",c),h=g(x,"vacances",a("Vacances","Vacation"),m,{...d,suggestion:Math.min(17,i("away")??17)}),b=p("div","vacation-settings",x),v=g(b,"avance_h",a("Anticipation","Lead time"),Number.isFinite(t.avance_h)?t.avance_h:Number.isFinite(m)?0:2,{min:0,max:24,step:.5,unit:"h"}),w=p("span","caption",x),_=p("div","validation",r??c);_.setAttribute("role","status");let A=p("div","edit-footer",r??c);rt(A,"cancel",a("Annuler","Cancel"),s);let S=rt(A,"save",a("Enregistrer","Save"),()=>{let C=E();S.disabled||o(C,S,c,_)});function E(){let C=f.map(([F,W])=>[F,W()]),u={...t,...Object.fromEntries(C)},P=h(),y=Number.isFinite(P);b.hidden=!y;let j;if(y){u.vacances=P,j=v(),(j!==0||Object.hasOwn(t,"avance_h")||!Number.isFinite(m))&&(u.avance_h=j);let F=j===24?"24 h":_r(j*3600,a);M(w,Number.isFinite(j)?j>0?a("Reprise du planning "+F+" avant le retour.","Schedule resumes "+F+" before your return."):a("Aucune anticipation.","No early restart."):"")}else P===null&&Number.isFinite(m)&&(delete u.vacances,delete u.avance_h),M(w,P===null?a("Laissez ce champ vide pour conserver le profil Absent.","Leave blank to keep the Away profile."):"");let z=JSON.stringify(u),N=[...z].length,L=C.some(([,F])=>!Number.isFinite(F))||P!==null&&!y?a("Saisis des températures de 10 à 25 °C par pas de 0,5 °C.","Enter temperatures from 10 to 25 °C in 0.5 °C steps."):y&&!Number.isFinite(j)?a("Choisis de 0 à 24 h par pas de 30 min.","Choose 0 to 24 h in 30-minute steps."):N>(n?.max??255)||N<(n?.min??0)?a("Vérifie la longueur autorisée par l’assistant Texte.","Check the text helper length limits."):"";return M(_,L),S.disabled=!!L||z===JSON.stringify(t),z}return c.oninput=c.onchange=E,E(),l}var Fn=new WeakMap,Bi=[["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"],["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]],On=e=>e/dt*100+"%",In=e=>{let t=e?.data?.target;return e?typeof t=="number"?"fixed":Object.hasOwn(nt,t)?t:"custom":"gap"},tn=e=>!!e&&!["unknown","unavailable"].includes(e.state),Ar=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function Vi(){let e=p("span","axis"),t=[0,6,12,18,24].map(a=>{let r=p("span","hour",e);return r.style.left=On(a*3600),M(r,a+" h"),r}),n=p("time","now",e);n.setAttribute("aria-current","time");let i=new ResizeObserver(()=>{let{left:a,right:r}=n.getBoundingClientRect();for(let s of t){let o=s.getBoundingClientRect();s.style.visibility=!n.hidden&&o.left<r+5&&o.right>a-5?"hidden":""}});return{axis:e,update(a){n.hidden=a==null,n.hidden||(e.style.setProperty("--now",On(a)),M(n,De(a).slice(0,5))),i.disconnect(),i.observe(e)},dispose(){i.disconnect()}}}function Hi(e,t){p("span","marker",e).style.left=On(t)}function Ki(e,t,n,i,a){let r=p("span","segment",e);return r.style.width=On(t.end-t.start),r.dataset.tone=n,r.title=De(t.start)+" – "+De(t.end)+" · "+i,a&&(r.classList.add("editable"),r.onclick=s=>{s.stopPropagation(),a(t)}),r}function qn(e,t,n,i,a){let r=p("button","icon-button "+t,e);return r.append(J("mdi:"+n)),r.setAttribute("aria-label",i),r.title=i,r.onclick=a,r}function vl(e,t,n,i){let a=e.host,r=t.entity,s=Ar(i),o=(G,ie)=>s?ie:G,l=Bi[s],c=i.config?.time_zone,d=i.config?.unit_system?.temperature||"°C",g=Oe(i,2).format,f=G=>g(G)+" "+d,m,x,h=G=>En(x,t,G),b=G=>{if(!G)return o("Hors plage","Outside schedule");let ie=G.data?.target;if(typeof ie=="number")return f(ie);if(!Object.hasOwn(nt,ie))return String(ie??o("Actif","Active"));let ve=h(ie);return nt[ie][s]+(Number.isFinite(ve)?" · "+f(ve):"")},v,w,_,A,S,E,C,u,P,y,j,z=!!a.scheduleFocus?.profiles,N=a.scheduleFocus?.day,L=p("style");M(L,tr);let F=p("ha-card","schedule");F.classList.toggle("modal",!!a.closeSchedule),e.replaceChildren(L,F);let W=p("div","header",F),pe=J("mdi:calendar-clock");p("span","icon",W).append(pe);let K=p("div","title",W),I=p("div","name",K),q=p("div","caption",K);q.setAttribute("role","status");let ee=p("div","setpoint",W),ae=qn(W,"refresh","refresh",o("Actualiser","Refresh"),Y);ae.hidden=z,a.closeSchedule&&qn(W,"close","close",o("Fermer","Close"),a.closeSchedule);let Q=a.closeSchedule?p("div","modal-body",F):F,he=p("div","summary",Q),ce=p("div","current",he),te=p("div","next",he),O=p("div","notice",Q);O.setAttribute("role","status");let V=p("div","week",Q),H=Vi();V.append(H.axis);let de=We.map((G,ie)=>{let ve=p("button","day",V);ve.setAttribute("aria-label",l[ie]),ve.onclick=()=>{_=ie,D()},M(p("span","weekday",ve),l[ie].slice(0,3));let Se=p("span","track",ve);return{button:ve,track:Se}}),se=p("div","detail",Q),ne=a.closeSchedule?p("fieldset","modal-actions",F):null;function we(G){v=G,w=G&&We.map(ie=>at(G.week[ie]))}function me(){let G=A!=="slot"||_===y.day;H.update(G?y.time:null),V.querySelector(".marker")?.remove(),G&&Hi(de[y.day].track,y.time)}function _e(G){let ie=!A&&T();G.forEach((ve,Se)=>{let{button:Me,track:ke}=de[Se];Me.setAttribute("aria-pressed",String(Se===_)),Me.disabled=!!A,Me.toggleAttribute("data-today",Se===y.day),ke.replaceChildren();let Le=ie?$e=>{A||C||!T()||(_=Se,oe($e))}:null;for(let $e of ve)Ki(ke,$e,In($e.block),b($e.block),Le)}),me()}function U(G){let{active:ie,next:ve,day:Se,offset:Me}=Mn(G,y);if(ce.replaceChildren(),te.replaceChildren(),M(p("span","caption",ce),o("Prévu maintenant","Scheduled now")),M(p("strong",null,ce),b(ie.block)),ve){let ke=De(ve.start),Le=Me?(Me===1?o("Demain","Tomorrow"):l[Se])+" · "+ke:o("À ","At ")+ke;M(p("span","caption",te),Le),M(p("strong",null,te),b(ve.block))}else M(p("span","caption",te),o("Prochain changement","Next change")),M(p("strong",null,te),o("Aucun","None"))}let k=()=>!a.preview&&!a.editMode,T=()=>k()&&!!v?.source&&Ot(i,r),R=()=>k()&&d==="°C"&&!!t.profiles_entity&&!!m;function $(G){if(ne?.childElementCount&&(ne.replaceChildren(),Q.scrollTop=0),se.replaceChildren(),se.hidden)return;let ie=T(),ve=R(),Se=p("div","bar",se);if(G){let Me=p("div",null,Se);M(p("strong",null,Me),l[_]),ie||M(p("span","caption",Me),o("Créneaux en lecture seule","Read-only time slots"))}if(ie||ve){let Me=p("div","day-tools",Se);if(ve){let ke=o("Profils","Profiles"),Le=qn(Me,"profiles","tune-variant",ke,()=>ye());M(p("span",null,Le),ke),Le.disabled=!x}ie&&G?.some(ke=>ke.block)&&qn(Me,"copy","content-copy",o("Copier la journée","Copy day"),()=>oe())}for(let Me of G??[]){let{start:ke,end:Le,block:$e}=Me,Te=p(ie?"button":"div","slot",se);Te.dataset.tone=In($e),y.day===_&&ke<=y.time&&Le>y.time&&Te.setAttribute("aria-current","time"),p("span","dot",Te),M(p("span","hours",Te),De(ke)+" – "+De(Le)),M(p("span","profile",Te),b($e)),ie&&(Te.append(J($e?"mdi:pencil-outline":"mdi:plus")),Te.onclick=()=>oe(Me))}}function D(G){let ie=!A&&_===y?.day;y=qt(c);let ve=i.states?.[r],Se=i.states?.[t.climate_entity];pe.icon=t.icon||"mdi:calendar-clock",typeof i.themes?.darkMode=="boolean"&&(F.style.colorScheme=i.themes.darkMode?"dark":"light"),M(I,t.name||ve?.attributes?.friendly_name||r||o("Planning","Schedule"));let Me=!z&&!!t.climate_entity&&!!t.order_entity;if(q.classList.toggle("origin",Me),Me){let Te=yr({entity:t.climate_entity,order_entity:t.order_entity,automation_entity:t.automation_entity},i.states??{},s),Ke=Te?.caption||o("Origine indisponible","Source unavailable");M(q,Ke),q.dataset.tone=Te?.tone||"",q.title=o("Origine de la consigne","Setpoint source")+" · "+Ke}else M(q,z?o("Profils de chauffage","Heating profiles"):o("Planning hebdomadaire","Weekly schedule")),delete q.dataset.tone,q.removeAttribute("title");if(ee.hidden=!t.climate_entity,!ee.hidden){let Te=Se?.attributes?.temperature,Ke=tn(Se)?Se.state==="off"?o("Arrêt","Off"):Number.isFinite(Te)?f(Te):"—":"—";ee.replaceChildren(),M(p("span","caption",ee),o("Consigne","Setpoint")),M(p("strong",null,ee),Ke)}let ke=i.states?.[t.profiles_entity];if(m!==ke&&(m=ke,x=d==="°C"?Tt(ke?.state):null,A==="slot"&&Di(se,h,f)),z){V.hidden=he.hidden=!0,!A&&R()&&x&&ye(),M(O,A?"":o("Profils indisponibles","Profiles unavailable"));return}let Le=tn(ve)&&!!v;V.toggleAttribute("data-editing",A==="slot"),V.hidden=!Le||A==="profiles",he.hidden=!Le,se.hidden=!Le&&!R()&&A!=="profiles",ne&&(ne.hidden=se.hidden),ae.disabled=C||!!A,M(O,r?tn(ve)?P?o("Lecture impossible. Réessaie avec Actualiser.","Cannot read the schedule. Try refreshing."):v?t.profiles_entity&&!x?o("Profils indisponibles. Valeurs de secours affichées.","Profiles unavailable. Showing fallback values."):"":o("Chargement…","Loading…"):o("Planning indisponible","Schedule unavailable"):o("Choisis une entité de planning.","Select a schedule entity.")),_==null||G?_=We[N]?N:y.day:ie&&(_=y.day);let $e=[v,t,_,y.day,Math.floor(y.time/60),T(),R(),ve,ke];if(!(j&&$e.every((Te,Ke)=>Te===j[Ke]))){if(j=$e,Le&&U(w),A){V.hidden||me();return}if(G&&Le&&T()){let Te=w[_].find(Ke=>Ke.start===G.start&&Ke.end===G.end&&!!Ke.block==!!G.block&&Ke.block?.data?.target===G.block?.data?.target);if(Te)return oe(Te);M(O,o("Planning modifié depuis l’affichage. Choisis un créneau.","The schedule has changed. Choose a time slot."))}Le&&_e(w),$(Le?w[_]:void 0)}}async function Y(){if(z||E||A||C||!tn(i.states?.[r]))return;let G=a.scheduleFocus?.slot;G&&delete a.scheduleFocus.slot,C=!0,P=!1,D();try{we(await Ln(i,r))}catch{we(void 0),P=!0}finally{C=!1,E||D(G)}}function ue(){if(z)return a.closeSchedule();A=!1,j=void 0,D()}function ye(){if(!R()||S||!x)return;let G=t.profiles_entity,{state:ie,attributes:ve}=m;A="profiles",se.replaceChildren(),z||D();let Se=Sr(se,{data:x,attributes:ve,reading:h,t:o,actions:ne,cancel:ue,submit:(Me,ke,Le,$e)=>Ii(a,ke,async()=>{if(!(S||E||!k()||!ke.isConnected)){if(!R()||t.profiles_entity!==G||i.states?.[G]?.state!==ie){M($e,o("Profils modifiés ailleurs. Annule puis rouvre les profils.","Profiles changed elsewhere. Cancel and reopen profiles."));return}S=Le.disabled=!0,ne&&(ne.disabled=!0);try{await i.callService("input_text","set_value",{entity_id:G,value:Me}),E||ue()}catch{E||M($e,o("Enregistrement impossible. Vérifie l’assistant Texte et tes droits.","Cannot save. Check the text helper and permissions."))}finally{S=Le.disabled=!1,ne&&(ne.disabled=!1)}}})});ne?Q.scrollTop=0:Se.scrollIntoView({block:"nearest"})}function oe(G){if(!T()||S||C)return;A=G?"slot":"copy",j=void 0,V.toggleAttribute("data-editing",!!G),ae.disabled=!0,se.replaceChildren();let ie=i.states?.[t.climate_entity]?.attributes,ve={unit:d,min:ie?.min_temp??(d==="°F"?45:10),max:ie?.max_temp??(d==="°F"?95:35),step:ie?.target_temp_step>0?Number(ie.target_temp_step):d==="°F"?1:.5,current:ie?.temperature},Se=zr(se,{week:v.week,day:_,row:G,dayNames:l,t:o,reading:h,temp:f,bounds:ve,zone:c,actions:ne,preview:Me=>_e(We.map(ke=>at(Me[ke]))),cancel:ue,submit:(Me,ke,Le,$e)=>Ii(a,ke,async()=>{if(S||E||!T()||!ke.isConnected)return;let Te=Gt=>{S=Le.disabled=Gt,ne&&(ne.disabled=Gt)};Te(!0);let Ke=()=>!E&&T()&&tn(i.states?.[r])&&ke.isConnected;try{let Gt=await sr(i,r,v.source,Me,Ke);if(!Ke())return;if(Gt.conflict){M($e,o("Planning modifié ailleurs. Annule puis actualise avant de réessayer.","Schedule changed elsewhere. Cancel and refresh before retrying."));return}we(Gt),a.onWeekSaved?.(w),A=!1,D()}catch{E||M($e,o("Enregistrement impossible. Vérifie le planning et tes droits.","Could not save. Check the schedule and your permissions."))}finally{Te(!1)}})});ne?Q.scrollTop=Math.max(0,Q.scrollHeight-Math.max(Q.clientHeight,se.offsetHeight)):Se.scrollIntoView({block:"nearest"})}function be(){E||(document.hidden||D(),u=setTimeout(be,6e4-Date.now()%6e4+25))}function ge(){document.hidden||(D(),Y())}return document.addEventListener("visibilitychange",ge),be(),Y(),{rawConfig:n,lang:s,zone:c,unit:d,user:i.user,update(G,ie){let ve=i.states?.[r];if(i=G,t=ie,A&&(A==="profiles"?!k():!T())&&(A=!1,j=void 0,z))return a.closeSchedule();D(),ve!==i.states?.[r]&&Y()},dispose(){E=!0,H.dispose(),clearTimeout(u),document.removeEventListener("visibilitychange",ge)}}}function Cr(e,t,n,i=t){let a=Fn.get(e),r=Ar(n);!a||a.rawConfig!==i||a.lang!==r||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin?(a?.dispose(),Fn.set(e,vl(e,t,i,n))):a.update(n,t)}function Er(e){Fn.get(e)?.dispose(),Fn.delete(e)}var Mr=`${ji}
${Cn}
.heating { padding:16px; --warm:var(--signature-heating-color,light-dark(#b84a16,#ffad7a)); --blue:var(--primary-color,#2681bc) }
.header { gap:10px; padding:0 0 15px; flex-wrap:wrap }
.header .icon { color:var(--warm); background:color-mix(in srgb,var(--warm) 11%,var(--surface)); width:42px; height:42px }
.title { min-width:138px; margin:0 }
.title .name { letter-spacing:-.15px }
.tab ha-icon { flex:none }
.title .caption { margin-top:3px }
.icon-button { width:40px; height:40px; --mdc-icon-size:20px }
.tabs,.tab,.days,.tools,.identity,.disc,.legend,.legend > span,.resume { display:flex; align-items:center }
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
.measured .humidity { display:block; margin-top:2px; font-size:var(--signature-legend-font-size,11px); color:var(--quiet); white-space:nowrap }
.target { display:flex; align-items:center; justify-self:center; font-size:16px; font-weight:var(--emphasis); position:relative }
.flame { display:flex; position:absolute; inset-inline-start:calc(100% + 2px); color:var(--warm); --mdc-icon-size:16px }
.reason { display:grid; min-width:0; gap:3px; justify-items:start }
.reason .caption { font-size:var(--signature-legend-font-size,11px); padding-inline-start:5px }
.badge { max-width:100%; overflow-wrap:anywhere; padding:5px 8px; border-radius:10px; font-size:var(--small); font-weight:var(--emphasis); color:color-mix(in srgb,var(--tone,var(--quiet)) 50%,var(--ink)); background:color-mix(in srgb,var(--tone,var(--quiet)) 17%,var(--surface)) }
.badge[data-source=manual] { --tone:var(--pink-color,#c874a9) }
.badge[data-source=override],.badge[data-tone=home] { color:var(--warm) }
.track { height:16px; align-items:stretch }
.segment { min-width:0; flex:none; overflow:hidden; display:grid; place-items:center; font-size:12px; font-weight:var(--emphasis); white-space:nowrap }
.legend { justify-content:flex-end; padding:14px 6px 0; gap:7px 15px; flex-wrap:wrap; color:var(--quiet); font-size:var(--small) }
.legend > span { gap:6px }
.dot { height:11px; width:11px; border-radius:4px }
.tools { flex-wrap:wrap; padding:12px 0 2px; justify-content:space-between; gap:8px }
select,.resume { min-height:40px; border-radius:11px; padding:0 10px; background:var(--control) }
select { max-width:100%; cursor:pointer }
option { color:var(--ink); background:var(--surface) }
.days { gap:2px }
.days button { padding:0 10px }
.days [aria-pressed=true] { color:var(--ink); background:color-mix(in srgb,var(--blue) 17%,var(--surface)); font-weight:var(--emphasis) }
.program { grid-template-columns:minmax(150px,22%) 1fr 16px }
.program .track { height:28px }
.program [data-tone=night] { --segment-ink:white }
.program .temperature {
  position:relative; z-index:1; padding-inline:3px; border-radius:4px; background:inherit;
  color:var(--signature-schedule-label-color,var(--segment-ink,#192430));
}
/* In browsers without contrast-color(), black and white have equal contrast near L* 49.4. */
@supports (color:lch(from red calc(100 * sign(49.4 - l)) 0 0)) {
  .program .temperature { --segment-ink:lch(from var(--segment-bg) calc(100 * sign(49.4 - l)) 0 0) }
}
@supports (color:contrast-color(red)) {
  .program .temperature { --segment-ink:contrast-color(var(--segment-bg)) }
}
.matrix { grid-template-columns:minmax(166px,2.4fr) repeat(6,minmax(0,1fr)) 16px; gap:4px }
.matrix.headings { min-height:48px }
.matrix .number { min-width:0 }
.matrix [data-tone=avance_h] { --tone:var(--quiet) }
.profile-label {
  display:inline-flex; align-items:center; justify-content:center; gap:5px; width:min(94px,100%); min-height:28px;
  border-radius:10px; font-size:calc(var(--small) + .5px); --mdc-icon-size:16px;
  color:color-mix(in srgb,var(--tone) 55%,var(--ink)); background:color-mix(in srgb,var(--tone) 15%,var(--surface));
}
.profile-label ha-icon { flex:none; color:color-mix(in srgb,var(--tone) 82%,var(--ink)) }
[data-tone=home] .profile-label { color:color-mix(in srgb,var(--warm) 90%,var(--ink)); background:color-mix(in srgb,var(--tone) 19%,var(--surface)) }
[data-tone=avance_h] .profile-label { color:color-mix(in srgb,var(--quiet) 90%,var(--ink)); background:var(--control) }
button.matrix .number {
  font-size:var(--name-size); font-weight:var(--signature-font-weight-medium,500);
  color:color-mix(in srgb,var(--tone,var(--quiet)) 58%,var(--ink));
}
button.matrix [data-tone=home] { color:color-mix(in srgb,var(--warm) 92%,var(--ink)) }
button.matrix [data-tone=night] { color:light-dark(color-mix(in srgb,var(--tone) 68%,var(--ink)),color-mix(in srgb,var(--tone) 55%,var(--ink))) }
button.matrix [data-tone=away] { color:color-mix(in srgb,var(--tone) 70%,var(--ink)) }
@container (max-width:860px) {
  .profile-label { gap:3px; font-size:var(--small); --mdc-icon-size:14px }
}
.profile-picker { display:none }
.current:has(+ .manual-actions) { border-bottom:0 }
.manual-actions { padding:0 8px 8px }
.manual-actions:not(:last-child) { border-bottom:1px solid var(--line) }
.resume { gap:6px; font-size:var(--small); font-weight:var(--emphasis); --mdc-icon-size:16px }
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
  .current > ha-icon { grid-area:1/4/3/5; --mdc-icon-size:14px }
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
  .manual-actions { padding-inline:4px }
}
@container (max-width:365px) {
  .tab ha-icon { display:none }
  .tab,.headings,.days button { font-size:12px }
  .header { gap:6px }
  .current { grid-template-columns:minmax(0,1fr) 52px 63px 12px }
  .current > ha-icon { --mdc-icon-size:12px }
}
@media (pointer:coarse) {
  .tab,.days button,.icon-button,.resume,select { min-height:44px }
  select { font-size:16px }
}
`;var Wn=new WeakMap,$n={...nt,vacances:$t.vacation,avance_h:["Avance","Lead time"],fixed:["Fixe","Fixed"],gap:["Hors plage","Outside schedule"],custom:["Autre","Other"]},wl=["tune-variant","calendar-week","thermometer"],Lr=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function Fe(e,t,n){let i=p("span",t,e);return M(i,n),i}function xt(e,t,n,i,a){let r=p("button",t,e);return i&&r.setAttribute("aria-label",i),r.dataset.key=n,r.onclick=a,r}function _l(e,t,n,i){let a=e.host,r=Lr(i),s=(U,k)=>r?k:U,o=i.config?.time_zone,l=i.config?.unit_system?.temperature||"°C",c=Bi[r],d=Oe(i,2).format,g=U=>Number.isFinite(U)?d(U)+"°":"—",f=U=>Object.hasOwn($n,U)?$n[U][r]:"—",m=[s("Consignes","Setpoints"),s("Plannings","Schedules"),s("Profils","Profiles")],x=0,h,b=-1,v="home",w,_=new Map,A=0,S=!1,E=!1,C,u=p("style");M(u,Mr);let P=p("ha-card","heating");e.replaceChildren(u,P);let y=p("div","header",P);p("span","icon",y).append(J(t.icon||"mdi:radiator"));let z=p("div","title",y),N=p("div","name",z),L=p("div","caption",z),F=xt(y,"icon-button","refresh",s("Actualiser","Refresh"),()=>we());F.append(J("mdi:refresh"));let W=p("div","tabs",y),pe=m.map((U,k)=>{let T=xt(W,"tab","tab"+k,U,()=>{x=k,ne()});return T.append(J("mdi:"+wl[k])),Fe(T,"",U),T}),K=p("div","body",P),I=Vi(),q=U=>i.states?.[U],ee=U=>U.name||q(U.entity)?.attributes?.friendly_name||U.entity,ae=()=>a.preview||a.editMode;function Q(U){let k=q(U.entity),T=bt(k)?k.attributes:{},R=l==="°C"?Tt(q(U.profiles_entity)?.state):null,$=G=>G==="avance_h"?vr(R):l==="°C"?En(R,U,G):void 0,D=bt(q(U.schedule_entity))&&_.get(U.schedule_entity),Y=k?.state!=="off"&&["heating","preheating"].includes(T.hvac_action),{source:ue,profile:ye,name:oe}=jn(U,i.states),be=ue==="schedule"&&Object.hasOwn($n,ye)?f(ye):Object.hasOwn($t,ue)?$t[ue][r]:"—",ge=ue==="pending"&&oe?be+" · "+oe:oe||be;return{item:U,climate:k,attrs:T,week:D,value:$,hasProfiles:!!R,heating:Y,source:ue,profile:ye,origin:ge,name:ee(U)}}function he(U,k,T=!1,R){if(w||(T?ae()||!U.hasProfiles:!bt(q(U.item.schedule_entity))))return;let $=U.item.schedule_entity;w=Nn(e,{...U.item,pin:t.pin},i,U.name,U.name+" · "+m[T?2:1],{focus:{day:k,profiles:T,slot:R},onSaved:D=>{E||(_.set($,D),S?we():ne())},onClose:()=>{w=void 0}})}function ce(U,k){let T=p("span","identity",U);p("span","disc",T).append(J(k.item.icon||"mdi:radiator")),Fe(T,"",k.name)}function te(U,k){let T=k?.data?.target;return Number.isFinite(T)?T:Object.hasOwn(nt,T)?U.value(T):void 0}function O(U,k,T,R,$){let D=p("span","track",U);if(!k.week){M(D,S&&k.item.schedule_entity?"…":"—");return}let Y=[],ue=x===1&&!ae()&&Ot(i,k.item.schedule_entity)?ye=>he(k,T,!1,ye):null;for(let ye of k.week[T]){let{start:oe,end:be,block:ge}=ye,G=In(ge);$.add(G);let ie=te(k,ge),ve=Ki(D,ye,G,f(G)+(ie!=null?" "+g(ie):""),ue);Y.push(ve.title),x===1&&be-oe>=3*3600&&ie!=null&&Fe(ve,"temperature",g(ie))}D.setAttribute("aria-label",Y.join(", ")),D.setAttribute("role","img"),T===R.day&&Hi(D,R.time)}function V(U,k,T){let R=p("div","row current headings",K);Fe(R,"",s("Pièce","Room")),Fe(R,"number",s("Mesure","Measured")),Fe(R,"number",s("Consigne","Target")),Fe(R,"reason",s("Origine","Source")),R.append(I.axis),I.update(k.time),U.forEach(($,D)=>{let Y=xt(K,"row current","room"+D,null,()=>{!ae()&&Y.isConnected&&ze(i,a,$.item.entity,{action:"more-info"},Y)});Y.disabled=ae()||!$.climate,Y.disabled||Y.setAttribute("aria-haspopup","dialog"),ce(Y,$);let ue=Fe(Y,"number measured",g($.attrs.current_temperature)),ye=Z($.attrs.current_humidity);ye!=null&&ye>=0&&ye<=100&&(Fe(ue,"humidity",d(ye)+" %").title=s("Humidité relative","Relative humidity"));let oe=Fe(Y,"number target",$.climate?.state==="off"?s("Arrêt","Off"):g($.attrs.temperature));if($.heating){let ie=p("span","flame",oe);ie.setAttribute("role","img"),ie.setAttribute("aria-label",s("En chauffe","Heating")),ie.append(J("mdi:fire"))}let be=p("span","reason",Y),ge=Fe(be,"badge",$.origin);ge.dataset.source=$.source||"",ge.dataset.tone=$.profile||"";let G=$.week?te($,Mn($.week,k).active.block):void 0;if(G!=null&&($.climate?.state==="off"||G!==$.attrs.temperature)&&Fe(be,"caption",s("Prévu · ","Plan · ")+g(G)),O(Y,$,k.day,k,T),Y.disabled||Y.append(J("mdi:chevron-right")),!Y.disabled&&$.source==="manual"&&$.item.resume_action){let ie=s("Reprendre Auto","Resume auto"),ve=p("div","manual-actions",K),Se=xt(ve,"resume","resume"+D,ie+" · "+$.name,()=>{!ae()&&Se.isConnected&&jn($.item,i.states).source==="manual"&&ze(i,a,$.item.entity,$.item.resume_action,Se)});Se.append(J("mdi:restore")),Fe(Se,"",ie)}})}function H(U,k,T,R,$,D){let Y=p("select",k,U);Y.dataset.key=k,Y.setAttribute("aria-label",T);for(let[ue,ye]of R){let oe=p("option","",Y);oe.value=ue,M(oe,ye)}Y.value=String($),Y.onchange=()=>{D(Y.value),ne()}}function de(U,k,T){let R=p("div","tools",K),$=s("Toutes les pièces","All rooms");H(R,"room-picker",s("Pièce","Room"),[[-1,$],...U.map((oe,be)=>[be,oe.name])],b,oe=>{b=Number(oe)});let D=h??k.day,Y=U[b];if(Y)Fe(R,"name",s("Semaine","Week"));else{let oe=p("div","days",R);c.forEach((be,ge)=>{let G=xt(oe,"","day"+ge,be,()=>{h=ge,ne()});M(G,be.slice(0,3)),G.setAttribute("aria-pressed",String(D===ge))})}let ue=p("div","row program headings",K);Fe(ue,"",Y?s("Jour","Day"):c[D]),ue.append(I.axis),I.update(Y||D===k.day?k.time:null);function ye(oe,be){let ge=xt(K,"row program","line"+be,oe.name+" · "+c[be],()=>he(oe,be));ge.dataset.key+="-"+oe.item.entity,ge.disabled=!bt(q(oe.item.schedule_entity)),ge.setAttribute("aria-haspopup","dialog"),Y?Fe(ge,"name",c[be]):ce(ge,oe),O(ge,oe,be,k,T),ge.disabled||ge.append(J("mdi:chevron-right"))}Y?c.forEach((oe,be)=>ye(Y,be)):U.forEach(oe=>ye(oe,D))}function se(U,k){let T=Tn.map(D=>[D,f(D)]);H(K,"profile-picker",s("Profil","Profile"),T,v,D=>{v=D});let R=p("div","row matrix headings",K);Fe(R,"",s("Pièce","Room"));let $=D=>"number"+(D===v?"":" other");for(let D of Tn){let Y=p("span",$(D),R);Y.dataset.tone=D,Fe(Y,"profile-label",f(D)).prepend(J("mdi:"+jt[D]))}U.forEach((D,Y)=>{let ue=xt(K,"row matrix","profiles"+Y,null,()=>he(D,k.day,!0));ue.disabled=ae()||!D.hasProfiles,ue.disabled||ue.setAttribute("aria-haspopup","dialog"),ce(ue,D);for(let ye of Tn){let oe=D.value(ye),be=Fe(ue,$(ye),ye==="avance_h"&&oe!=null?d(oe)+" h":g(oe));Number.isFinite(oe)&&(be.dataset.tone=ye),be.setAttribute("aria-label",f(ye)+" "+be.textContent)}ue.disabled||ue.append(J("mdi:chevron-right"))})}function ne(){let U=e.activeElement?.dataset.key,k=qt(o),T=t.items.map(Q);typeof i.themes?.darkMode=="boolean"&&(P.style.colorScheme=i.themes.darkMode?"dark":"light"),M(N,t.name||s("Chauffage","Heating"));let R=T.filter(D=>D.heating).length;if(M(L,T.length?s(`${R} pièce${R>1?"s":""} en chauffe sur ${T.length}`,`${R} of ${T.length} ${T.length===1?"room":"rooms"} heating`):""),F.disabled=S,pe.forEach((D,Y)=>D.setAttribute("aria-pressed",String(x===Y))),K.replaceChildren(),!T.length)return M(p("div","empty",K),s("Ajoutez une pièce dans Contenu.","Add a room under Content."));let $=new Set;if([V,de,se][x](T,k,$),$.size){let D=p("div",x?"legend":"legend today",K);for(let Y of Object.keys($n))if($.has(Y)){let ue=p("span","",D);p("span","dot",ue).dataset.tone=Y,Fe(ue,"",f(Y))}}U&&!e.activeElement&&Array.from(K.querySelectorAll("[data-key]")).find(D=>D.dataset.key===U)?.focus({preventScroll:!0})}async function we(){let U=++A,k=[...new Set(t.items.map(R=>R.schedule_entity).filter(R=>bt(q(R))))];if(S=k.length>0,S||_.clear(),ne(),!S)return;let T=await wr(i,k);E||U!==A||(_=T,S=!1,ne())}function me(){E||(document.hidden||ne(),C=setTimeout(me,6e4-Date.now()%6e4+25))}function _e(){document.hidden||we()}return document.addEventListener("visibilitychange",_e),we(),C=setTimeout(me,6e4-Date.now()%6e4+25),{rawConfig:n,lang:r,zone:o,unit:l,user:i.user,locale:i.locale,update(U,k){let T=k.items.some((R,$)=>R.schedule_entity!==t.items[$]?.schedule_entity||R.schedule_entity&&q(R.schedule_entity)!==U.states?.[R.schedule_entity]);i=U,t=k,w?.update(i),T?we():ne()},dispose(){E=!0,I.dispose(),w?.close(),clearTimeout(C),document.removeEventListener("visibilitychange",_e)}}}function Nr(e,t,n,i=t){let a=Wn.get(e);!a||a.rawConfig!==i||a.lang!==Lr(n)||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin||a.locale?.number_format!==n.locale?.number_format?(a?.dispose(),Wn.set(e,_l(e,t,i,n))):a.update(n,t)}function Pr(e){Wn.get(e)?.dispose(),Wn.delete(e)}var jr=Lt+`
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
`;var Rn=new WeakMap,kl=1,zl=2,Sl=4,Al=8,Cl=new Set(["unavailable","unknown"]),Ui={open_cover:{direction:"opening",state:"open",end:100,feature:kl},close_cover:{direction:"closing",state:"closed",end:0,feature:zl}};function El(e){let t=e?.state??"unavailable",n=!!e&&!Cl.has(t),i=e?.attributes,a=Z(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,s=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:s,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(s&Sl)}}function Ji(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var Ml={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function Ll(e){let t=p("div","illustrated-cover",e),n=p("div","window-frame",t),i=p("div","window-glass",n);i.setAttribute("aria-hidden","true"),p("span","window-bar",i),p("span","window-slats",i);let a=p("div","scale window-scale",n),r=p("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(s,o,l){r.min=String(s),r.max=String(o),r.step=String(l)},paint(s,o,l){l||(r.value=String(s)),r.setAttribute("aria-valuetext",o)}}}function Nl(e,t,n){let i=e.host,a=t.entity,r=Ce(n),s=p("style");s.textContent=jr;let o=p("ha-card","cover");e.replaceChildren(s,o);let l=p("div","heading-row",o),c=p("button","heading",l),d=p("span","icon-box",c),g=J("mdi:window-shutter");p("span","icon",d).append(g);let f=An(l,d,i,t.mode_badge?.tap_action),m=p("span","words",c),x=p("span","name",m),h=p("span","subtitle",m),b=t.variant==="illustrated"?Ll(o):null;o.toggleAttribute("data-illustrated",!!b);let v=p("div","controls",o),w=p("button","step",v);w.append(J("mdi:chevron-down"));let _=p("button","position",v),A=p("span","setpoint",_),S=p("span","reading",A),E=p("span","unit",A),C=J("mdi:stop");C.classList.add("stop"),_.append(C);let u=p("button","step",v);u.append(J("mdi:chevron-up"));let P=b??Xe(o),{scale:y,input:j}=P;P.setBounds(0,100,1);let z,N,L,F,W,pe,K;function I(){let ce=K??W?.position??N.position,te=ce!=null?`${ce} %`:Ml[N.state]?.[L?0:1]??"—";if(M(S,ce??te),M(E,ce==null?"":"%"),A.toggleAttribute("data-text",ce==null),o.toggleAttribute("data-open",ce>0||N.moving||N.state==="open"),o.toggleAttribute("data-moving",N.moving),o.toggleAttribute("data-ruler",N.positionControl),b){let V=ce??(N.state==="open"?100:N.state==="closed"?0:null);b.frame.toggleAttribute("data-position-known",V!=null),b.frame.style.setProperty("--opening",`${V??100}%`)}u.disabled=!!W||!Ji(N,Ui.open_cover),w.disabled=!!W||!Ji(N,Ui.close_cover);let O=N.moving&&!!(N.features&Al);C.hidden=!O,_.disabled=!O||W?.service==="stop_cover",_.setAttribute("aria-label",O?`${L?"Arrêter":"Stop"} · ${te}`:te),y.hidden=!N.positionControl,j.disabled=y.hidden||!!W,y.hidden||P.paint(ce,te,K!=null)}function q(){clearTimeout(pe),W=void 0}function ee(ce,te,O){K=void 0,ze(z,i,a,{action:"perform-action",perform_action:`cover.${ce}`,target:{entity_id:a},...O==null?{}:{data:{position:O}}},te)!==!1&&(q(),W={service:ce,position:O,before:N},pe=setTimeout(()=>{q(),I()},5e3)),I()}function ae(ce,te){let O=Ui[ce];W||!Ji(N,O)||(N.features&O.feature?ee(ce,te):ee("set_cover_position",te,O.end))}w.addEventListener("click",()=>ae("close_cover",w)),u.addEventListener("click",()=>ae("open_cover",u)),_.addEventListener("click",()=>{_.disabled||ee("stop_cover",_)}),j.addEventListener("input",()=>{j.disabled||!Number.isInteger(j.valueAsNumber)||(K=j.valueAsNumber,I())}),j.addEventListener("change",()=>{let ce=j.valueAsNumber;!j.disabled&&Number.isInteger(ce)&&ce>=0&&ce<=100&&(ce!==N.position||N.moving)?ee("set_cover_position",j,ce):Q()});function Q(){K=void 0,I()}j.addEventListener("blur",Q),j.addEventListener("pointercancel",Q);function he(ce,te){z=ce;let O=z.states?.[a];if(N=El(O),N.positionControl||(K=void 0),W){let{service:H,before:de}=W;(!N.available||N.features!==de.features||N.state!==de.state||H!=="stop_cover"&&N.position!==de.position)&&q()}L=(z.locale?.language||z.language||"").startsWith("fr");let V=String(te.name||O?.attributes?.friendly_name||a||(L?"Volet":"Cover"));M(x,V),M(h,te.subtitle),h.hidden=!te.subtitle,c.disabled=!a,c.setAttribute("aria-label",[V,te.subtitle].filter(Boolean).join(" · ")),fe(c,z,i,a,{...te,tap_action:te.tap_action??{action:"more-info"}}),j.setAttribute("aria-label",`Position · ${V}`),w.setAttribute("aria-label",L?"Fermer":"Close"),u.setAttribute("aria-label",L?"Ouvrir":"Open"),typeof z.themes?.darkMode=="boolean"&&(o.style.colorScheme=z.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",le(te.color,"")),g.style.color=le(te.icon_color,""),g.icon=te.icon||O?.attributes?.icon||(N.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),f(z,te,L),F?.remove(),F=Ee(z,te,r),F&&d.append(F),qe(o,z,te,r),I()}return{rawConfig:n,variant:t.variant,card:o,update:he,dispose:q}}function Tr(e,t,n,i=t){let a=Rn.get(e);(!a||a.rawConfig!==i||a.variant!==t.variant||a.card.parentNode!==e)&&(a?.dispose(),a=Nl(e,t,i),Rn.set(e,a)),a.update(n,t)}function qr(e){Rn.get(e)?.dispose(),Rn.delete(e)}var Fr=Lt+`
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
`;var Bn=new WeakMap,Xi={action:"more-info"},Pl={tap_action:{action:"toggle"},hold_action:Xi},Or=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],Dn=e=>!!e&&!["unknown","unavailable"].includes(e.state),Gi=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function Ir(e){let t=p("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,s)=>{t.disabled=!Dn(r),t.setAttribute("aria-label",s),t.setAttribute("aria-checked",String(r?.state==="on")),fe(t,n,i,a,Pl)}}function jl(e,t,n){let i=p("section","light",e),a=p("div","device-row",i),r=p("button","heading",a),s=J("mdi:lightbulb-outline");p("span","icon",r).append(s);let o=p("span","name",r),l=p("div","palette",a),c=Ir(a);l.setAttribute("role","group");let d,g,f=Gi(Or[2][2]);function m(b,v){!Dn(g)||!vt(g)||ze(d,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:b}},v)}let x=Or.map(([b,v,w])=>{let _=p("button","swatch",l),A=Gi(w);return _.style.setProperty("--swatch",A),_.addEventListener("click",()=>m(w,_)),{button:_,hex:A,fr:b,en:v}}),h=p("input","color-picker",p("label","swatch custom-color",l));return h.type="color",h.value=f,h.addEventListener("change",()=>{let b=h.value.slice(1).match(/../g).map(v=>Number.parseInt(v,16));m(b,h),h.value=f}),(b,v)=>{d=b;let w=g;g=d.states?.[n];let _=v?"Lumière":"Light",A=wt(g),S=A&&Gi(A);g!==w&&S&&(f=S,h.value=S);let E=g?.state==="on";i.style.setProperty("--tone",E?S||"var(--yellow-color,#d89a43)":"var(--quiet)"),s.icon=E?"mdi:lightbulb-on":"mdi:lightbulb-outline",M(o,_),fe(r,d,t,n,{tap_action:Xi}),c(d,t,n,g,_),l.hidden=!vt(g),l.setAttribute("aria-label",v?"Couleurs de la lumière":"Light colors");for(let{button:C,hex:u,fr:P,en:y}of x)C.disabled=!Dn(g),C.setAttribute("aria-label",v?P:y),C.setAttribute("aria-pressed",String(S===u));h.disabled=!Dn(g),h.setAttribute("aria-label",v?"Choisir une autre couleur":"Choose another color")}}function Tl(e,t){let n=e.host,i=t.entity,a=Ce(t),r=p("style");r.textContent=Fr;let s=p("ha-card","humidifier");e.replaceChildren(r,s);let o=p("div","device-row",s),l=p("button","heading",o),c=p("span","icon-box",l),d=J("mdi:air-humidifier");p("span","icon",c).append(d);let g=p("span","name",l),f=Ir(o),m=p("output","setpoint",s),x=p("span","",m);M(p("span","unit",m),"%");let h=Xe(s),{scale:b,input:v}=h,w=p("div","bounds",s);w.setAttribute("aria-hidden","true");let _=p("span","",w),A=p("span","",w),S=t.light_entity&&jl(s,n,t.light_entity),E,C,u,P,y,j,z,N=K=>`${j(K)} %`;function L(){let K=u??P??C?.value;m.hidden=K==null,K!=null&&M(x,j(K));let I=!!C&&C.min<C.max;b.hidden=w.hidden=!I,v.disabled=!I||P!=null,I&&(M(_,N(C.min)),M(A,N(C.max)),h.paint(K,N(K),u!=null))}function F(){clearTimeout(y),P=void 0}v.addEventListener("input",()=>{v.disabled||!Number.isFinite(v.valueAsNumber)||(u=v.valueAsNumber,L())}),v.addEventListener("change",()=>{let K=v.valueAsNumber;u=void 0,!v.disabled&&Number.isFinite(K)&&K!==C.value&&K>=C.min&&K<=C.max&&ze(E,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:K}},v)!==!1&&(P=K,y=setTimeout(()=>{F(),L()},5e3)),L()});let W=()=>{u=void 0,L()};v.addEventListener("blur",W),v.addEventListener("pointercancel",W);function pe(K){E=K;let I=E.states?.[i],ee=(E.locale?.language||E.language||"en").startsWith("fr");j=Oe(E,2).format;let ae=t.name||I?.attributes?.friendly_name||i||(ee?"Humidificateur":"Humidifier");M(g,ae),l.disabled=!i,fe(l,E,n,i,{...t,tap_action:t.tap_action??Xi}),f(E,n,i,I,ae);let Q=ee?"Consigne d’humidité":"Target humidity";m.setAttribute("aria-label",Q),v.setAttribute("aria-label",Q),d.icon=t.icon||I?.attributes?.icon||(I?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),s.toggleAttribute("data-on",I?.state==="on"),typeof E.themes?.darkMode=="boolean"&&(s.style.colorScheme=E.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",le(t.color,"")),d.style.color=le(t.icon_color,"");let he=C;C=Mi(I),!C||he?.min!==C.min||he?.max!==C.max||he?.step!==C.step?(u=void 0,F(),C&&h.setBounds(C.min,C.max,C.step)):he.value!==C.value&&F(),S?.(E,ee),z?.remove(),z=Ee(E,t,a),z&&c.append(z),qe(s,E,t,a),L()}return{config:t,card:s,update:pe,dispose:F}}function $r(e,t,n){let i=Bn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Tl(e,t),Bn.set(e,i)),i.update(n)}function Wr(e){Bn.get(e)?.dispose(),Bn.delete(e)}var Wt=`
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
`;function Rt(e,t,n){if(!t.length)return[];let i=p("div","reading-sections",e);return t.map(a=>{let r=p(a.collapsible?"details":"section","reading-section",i),s=a.layout==="tile"&&!a.collapsible&&!!a.name;r.classList.toggle("section-tile",s),r.classList.toggle("section-inline",a.layout==="inline");let o=p(a.collapsible?"summary":"h3","section-title",r),l=p("span","section-caption",o);if(a.icon){let f=p("span","section-icon",l);f.append(J(a.icon)),r.style.setProperty("--section-tone",le(a.color,"var(--quiet)")),r.classList.add("with-icon"),s&&r.prepend(f)}let c=p("span",null,l);a.collapsible?(o.classList.add("section-summary"),o.append(J("mdi:chevron-right"))):o.hidden=!a.name;let d=p("div","section-items",r),g=a.items.map(f=>{let m=p(f.tap_action||f.entity&&n?"button":"div","section-reading",d),x=p("span","reading-dot",m);x.setAttribute("aria-hidden","true");let h=p("span","reading-name",m),b=p("span","reading-state",m);return f.tap_action&&!f.entity&&(m.classList.add("reading-action"),m.append(J("mdi:chevron-right"))),{row:m,dot:x,name:h,value:b}});return{title:c,rows:g,defaultAction:n,tile:s}})}function ql(e,t){if(t.state!=null)return t.state;if(!t.entity)return"";let n=e.states[t.entity],i=t.attribute?n?.attributes[t.attribute]:n?.state;if(i==null||["unknown","unavailable"].includes(i))return"—";let a=Pe(e,t.entity,t.attribute);return!a.numeric||t.unit==null?a.text:[a.value,t.unit].filter(Boolean).join(" ")}function Dt(e,t,n,i){e.forEach(({title:a,rows:r,defaultAction:s,tile:o},l)=>{let c=t.sections[l];M(a,c.name),r.forEach(({row:d,dot:g,name:f,value:m},x)=>{let h=c.items[x],b=n.states[h.entity],v=h.name??(h.state==null?b?.attributes.friendly_name??h.entity:""),w=ql(n,h);M(f,v),f.hidden=o||!v,M(m,w),m.hidden=w==null||w==="",o&&d.localName==="button"&&d.setAttribute("aria-label",[v||c.name,w].filter(Boolean).join(" · ")),g.hidden=!h.color,h.color&&d.style.setProperty("--reading-tone",le(h.color,"var(--quiet)")),h.tap_action?fe(d,n,i,h.entity,h):h.entity&&s&&fe(d,n,i,h.entity,{...h,tap_action:s})})})}var Rr=Wt+`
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
`;function Ye(e,t,n){let i=document.createElementNS("http://www.w3.org/2000/svg",t);for(let[a,r]of Object.entries(n))i.setAttribute(a,r);return e.append(i),i}function Dr(e,t){let n=Ye(e,"svg",{class:"reel",viewBox:"0 0 100 100","aria-hidden":!0,focusable:!1}),i=Ye(n,"defs",{});function a(w,_,A=!1){let S="ams-"+t+"-"+w,E=Ye(i,"linearGradient",{id:S,x2:A?0:1,y2:A?1:0});for(let[C,u,P=1]of _)Ye(E,"stop",{offset:C,"stop-color":u,"stop-opacity":P});return"url(#"+S+")"}let r=a("rim",[[0,"#9398a3"],[.22,"#f8f9fc"],[.6,"#e1e3e9"],[1,"#a5a9b5"]]),s=a("face",[[0,"#fafbff"],[.48,"#d7dae3"],[1,"#b8bdca"]],!0),o=a("shade",[[0,"#0a0c1a",.35],[.13,"white",.08],[.26,"white",.38],[.41,"white",0],[.74,"#121426",.1],[1,"#111324",.48]],!0),l=Ye(i,"pattern",{id:"ams-turns-"+t,width:2.7,height:100,patternUnits:"userSpaceOnUse"});Ye(l,"path",{d:"M1 0V100",stroke:"white","stroke-opacity":.32,"stroke-width":.7}),Ye(l,"path",{d:"M2 0V100",stroke:"black","stroke-opacity":.12,"stroke-width":.6});let c=Ye(n,"g",{transform:"rotate(6 50 50)"}),d=(w,_,A,S)=>Ye(c,"ellipse",{cx:w,cy:49,rx:_,ry:A,fill:S});d(25,17,42,r),d(28,16,41,s);let g=14,f=38,m=w=>`M29 ${49-w}H72V${49+w}H29A${w*.38} ${w} 0 0 1 29 ${49-w}Z`;Ye(c,"path",{d:m(g),fill:r});let x=Ye(c,"g",{class:"winding"}),h=["currentColor","url(#ams-turns-"+t+")",o].map(w=>Ye(x,"path",{fill:w}));Ye(c,"path",{class:"unknown-winding",d:"M36 35V63H53V35Z",fill:"currentColor"}),d(71,18,42,r),d(75,17,41,s);for(let w of[29,33,37]){let _=d(75,w*.395,w,"none");_.setAttribute("stroke","#9096a8"),_.setAttribute("stroke-width","1.2"),_.setAttribute("stroke-dasharray","1.3 2.8"),_.setAttribute("opacity",".55")}d(75,8.5,20,r),d(75.5,7.2,17.5,"#737986"),d(77,5.7,16,o);let b,v;return({percent:w,color:_})=>{if(_!==v&&(n.style.color=_||"var(--quiet)",v=_),w!==b&&(b=w,x.setAttribute("visibility",w>0?"visible":"hidden"),w>0)){let A=Math.sqrt(g**2+(f**2-g**2)*w/100),S=m(A);for(let E of h)E.setAttribute("d",S)}}}var Yi=new WeakMap,Br=new WeakMap,Fl=new Set(["pause","resume","stop"]),Vr=Object.freeze({}),Gr=new Set(["unknown","unavailable","offline"]),Hr={running:["Impression","Printing"],pause:["En pause","Paused"],prepare:["Préparation","Preparing"],slicing:["Tranchage","Slicing"],init:["Initialisation","Starting"],idle:["Au repos","Idle"],finish:["Terminée","Complete"],failed:["Échec","Failed"],canceled:["Arrêtée","Stopped"],offline:["Hors ligne","Offline"],unavailable:["Indisponible","Unavailable"],unknown:["Inconnu","Unknown"]},Zi={printing:"running",paused:"pause",preparing:"prepare",completed:"finish",finished:"finish",cancelled:"canceled",stopped:"canceled",error:"failed"},Ol=[["nozzle_entity","Buse","Nozzle","nozzle_target_entity","mdi:printer-3d-nozzle-outline"],["bed_entity","Plateau","Bed","bed_target_entity","mdi:radiator"],["chamber_entity","Enceinte","Chamber","chamber_target_entity","mdi:cube-outline"]],Il=[["finish","Fin","Finished"],["duration","Durée","Duration"],["weight","Filament prévu","Planned filament"]],Qi=new Set(["running","prepare","slicing","init","pause"]),Kr=/^(?:unknown|unavailable|empty|none|\?)$/i,$l={s:1/60,min:1,h:60,d:1440},Vn={action:"more-info"},Wl={tap_action:Vn},Rl={action:"toggle"},Bt=e=>!!e&&!Gr.has(e.state),nn=e=>!!e&&e!=="none"&&e.action!=="none";function Ue(e,t=""){return p("button",("entity-info "+t).trim(),e)}function an(e,t){let n=e?.[t];if(n?.platform!=="bambu_lab"||!n.device_id)return Vr;let i=Br.get(e);if(!i){i=new Map;for(let[a,r]of Object.entries(e)){let{device_id:s,platform:o,translation_key:l}=r;if(!s||o!=="bambu_lab")continue;let c=a.startsWith("button.")&&Fl.has(l),d=a.startsWith("image.")&&l==="cover_image";!c&&!d||(i.has(s)||i.set(s,{}),i.get(s)[l]??=a)}Br.set(e,i)}return i.get(n.device_id)??Vr}function ea(e,t){let n=Z(e?.state),i=$l[e?.attributes?.unit_of_measurement??"min"];return n===null||n<0||!Number.isFinite(i)?null:Xr(Math.round(n*i),t)}function Xr(e,t){let n=Math.floor(e/60),i=new Intl.NumberFormat(t),a=e%60;return[n&&i.format(n)+" h",(a||!n)&&i.format(a)+" min"].filter(Boolean).join(" ")}function Yr(e,t,n){let i=e?.state;if(/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(i))return i;let a=Date.parse(i);if(!Number.isFinite(a))return null;let r=t.locale?.time_zone==="local"?void 0:t.config?.time_zone,s=t.locale?.time_format,o=s==="12"?!0:s==="24"?!1:void 0;return new Intl.DateTimeFormat(n,{hour:o===!1?"2-digit":"numeric",minute:"2-digit",timeZone:r,hour12:o}).format(a)}function Ur(e){let t=e?.state;return/^\d{4}-\d{2}-\d{2}[T ]/.test(t)?Date.parse(t):NaN}function Dl(e){let t=String(e??"").trim(),n=t.split(/_\d+(?:[.,]\d+)?-\d+(?:[.,]\d+)?mm_/i);if(n.length!==2)return t;let[i,a]=n.map(s=>s.replaceAll("_"," ").trim()),r=a.split(" ")[0];return r&&i.toLowerCase().startsWith(r.toLowerCase()+" ")?a.replace(" - "," · "):t}function Bl(e){let t=e?.attributes;if(!Bt(e))return{kind:"unavailable"};if(t?.empty===!0||e.state.toLowerCase()==="empty")return{kind:"empty"};let n=t?.color,i=/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(n)&&!(n.length===9&&n.endsWith("00"))?n.slice(0,7):null,a=[t?.name,e.state,t?.type].find(f=>typeof f=="string"&&f.trim()&&!Kr.test(f.trim()))?.trim()??"?",r=typeof t?.color_name=="string"?t.color_name.trim():"",s=t?.unknown===!0?"?":r&&!Kr.test(r)&&!a.toLowerCase().includes(r.toLowerCase())?a+" · "+r:a,o=Z(t?.remain),l=t?.remain_enabled!==!1&&o!==null&&o>=0&&o<=100?o:null,c=Z(t?.remaining_weight_g),d=Z(t?.tray_weight),g=c!==null&&c>=0?c:l!==null&&d>0?d*(l/100):null;return{kind:"spool",material:s,color:i,active:t?.active===!0,percent:l,weight:g}}function Vl(e){let t=p("span","device-icon",e),n=J("mdi:printer-3d");t.append(n);let i=Ue(t,"model-preview"),a=p("img","",i);a.alt="",a.decoding="async",a.referrerPolicy="no-referrer";let r;function s(o){i.hidden=!o,n.hidden=o}return s(!1),a.addEventListener("load",()=>s(!!r)),a.addEventListener("error",()=>s(!1)),{icon:n,update(o,l,c,d){let g=Bt(o)?mt(o.attributes?.entity_picture):null,f=g?new URL(g):null;f?.origin===location.origin&&f.pathname.startsWith("/api/image_proxy/")&&f.searchParams.set("state",o.state);let m=f?.href;r!==m&&(r=m,s(!1),r?a.src=r:a.removeAttribute("src"));let x=c?"Agrandir l’image du modèle":"Enlarge model image";i.title!==x&&(i.title=x,i.setAttribute("aria-label",x)),d(i,l)}}}function Hl(e,t,n){let i=p("div","camera-frame",t),a=p("button","camera",i),r=p("img","",a);r.alt="",r.decoding="async",r.referrerPolicy="no-referrer";let s=p("span","camera-empty",a);s.append(J("mdi:video-off-outline"));let o=p("span","",s),l=p("div","camera-tools",i),c=p("span","camera-zoom",l);c.setAttribute("aria-hidden","true"),c.append(J("mdi:arrow-expand"));let d=p("span","",c),g,f,m,x,h=!1,b=!1;function v(){M(o,!g||h?x?"Caméra indisponible":"Camera unavailable":x?"Chargement de la caméra…":"Loading camera…")}function w(){if(!g||!b||document.visibilityState==="hidden")return;let S=new URL(g);S.pathname.startsWith("/api/camera_proxy/")&&S.origin===location.origin&&S.searchParams.set("_",Date.now()),r.src=S.href}function _(){clearInterval(f),f=void 0}function A(){_(),w(),b&&g&&n.startsWith("camera.")&&(f=setInterval(w,1e4))}return r.addEventListener("load",()=>{r.hidden=!1,s.hidden=!0}),r.addEventListener("error",()=>{h=!0,r.hidden=!0,s.hidden=!1,v()}),r.hidden=!0,{tools:l,connect(){m||b||(globalThis.IntersectionObserver?(m=new IntersectionObserver(([S])=>{!m||b===S.isIntersecting||(b=S.isIntersecting,A())}),m.observe(a)):(b=!0,A()))},disconnect(){m?.disconnect(),m=void 0,b=!1,_()},update(S,E){x=E;let C=S.states?.[n],u=Bt(C)?mt(C.attributes?.entity_picture):null;g!==u&&(g=u,h=!1,g||(r.removeAttribute("src"),r.hidden=!0,s.hidden=!1),A()),a.disabled=!C;let P=x?"Agrandir la caméra":"Enlarge camera";a.setAttribute("aria-label",P),M(d,x?"Agrandir":"Enlarge"),v(),fe(a,S,e,n,{tap_action:Vn})}}}function Kl(e,t,n){let i=p(n?"ha-card":"section","ams",e),a=p("header","ams-header",i);p("h3","",a).append(J(n?"mdi:record-circle-outline":"mdi:printer-3d-nozzle-outline"),"AMS");let s=Ue(a,"humidity");n&&s.append(J("mdi:water-outline"));let o=p("span","",s),l=p("ul","spools",i);n&&l.style.setProperty("--trays",Math.min(4,t.length));let c=t.map((d,g)=>{let f=p("li","spool",l),m=Ue(f,"spool-info"),x=p("span","spool-heading",m),h=n?null:p("span","swatch",x);h?.setAttribute("aria-hidden","true"),M(p("span","slot",x),`A${g+1}`);let b=n?Dr(x,g):null,v=p("strong","material",x),w=n?p("span","color-name",x):null,_=p("span","spool-amounts",m),A=p("strong","spool-percent",_),S=p("span","spool-weight",_);return{id:d,row:f,button:m,swatch:h,paintSpool:b,material:v,colorName:w,amounts:_,percent:A,weight:S}});return{humidity:s,humidityText:o,rows:c}}function Jr(e,t,n,i,a,r=!1){let s=p("div",r?"layer":"temperature",e),o=Ue(s,"label");o.tabIndex=-1;let l=p("div","measure-value",s),c=t?Ue(l,"measured"):p("span","measured",l),d=p("span","",c),g=p("small","",c),f=n?Ue(l,r?"total":"target"):null,m=f?p("small","",f):null;return{group:s,id:t,targetId:n,fr:i,en:a,layer:r,label:o,measured:c,main:d,unit:g,target:f,targetValue:m}}function Ul(e,t){let n=t.variant==="combined",i=p("style");i.textContent=Rr;let a=p("div",n?"printer combined":"printer");e.replaceChildren(i,a);let r=p("ha-card","printer-header",a),s=p("header","device",r),o=p("h2","",s),l=p("span","",o),c=n?p("span","print-badge",o):null,d=Ue(c??o,"status");d.setAttribute("aria-live","polite");let g=Ue(s,"job"),f=Vl(r),m=n?p("progress","progress",r):null;m&&(m.max=100);let x=p("div","summary-values",r),h=Ue(c??x,"completion"),b=p("span","label",h),v=p("strong","",h),w=p("span","",v);M(p("small","",v)," %");let _=p("div","schedule",x),A=Ue(_,"remaining"),S=p("span","label",A),E=p("strong","",A),C=Ue(_,"eta"),u=n?p("span","label",C):null,P=n?p("strong","",C):C,y=t.layer_entity||t.total_layers_entity?Jr(x,t.layer_entity,t.total_layers_entity,"Couche","Layer",!0):null,j=p("div","timings",r),z=Ue(j,"stage"),N=Ue(j,"elapsed"),L=p("div","print-result",n?x:r),F=Il.map(([te,O,V])=>{let H=Ue(L);return{key:te,fr:O,en:V,row:H,label:p("span","label",H),value:p("strong","result-value",H)}}),W=n?p("ha-card","camera-panel",a):a,pe=t.camera_entity?Hl(e.host,W,t.camera_entity):null,K=p(n?"div":"ha-card","temperatures",W),I=n?null:p("h3","",K),q=p("div","measures",K),ee=Ol.filter(([te])=>t[te]).map(([te,O,V,H,de])=>{let se=Jr(q,t[te],t[H],O,V);if(n){let ne=p("span","temperature-heading");ne.append(J(de),se.label),se.group.prepend(ne)}return se});K.hidden=!ee.length,n&&(W.hidden=!pe&&K.hidden),y&&ee.push(y);let ae=t.ams_humidity_entity||t.ams_tray_entities?.length?Kl(a,t.ams_tray_entities??[],n):null,Q=p("footer","controls",a),he=[["pause","mdi:pause","Pause","Pause"],["stop","mdi:stop","Arrêter","Stop"],["light","mdi:lightbulb-outline","Lumière","Light"]].map(([te,O,V,H])=>{let de=te==="light"&&pe,se=p("button",`command ${te}`,de?pe.tools:Q),ne=J(O);return se.append(ne),{key:te,button:se,icon:ne,label:p("span","",se),fr:V,en:H}}),ce=t.sections?.length?Rt(p("ha-card","",a),t.sections,Vn):[];return{config:t,card:a,modelPreview:f,name:l,job:g,status:d,camera:pe,sections:ce,values:x,completion:h,progressLabel:b,percentage:w,remaining:A,combined:n,bar:m,etaLabel:u,etaValue:P,remainingLabel:S,time:E,schedule:_,timings:j,eta:C,elapsed:N,stage:z,result:L,resultRows:F,readingsTitle:I,layer:y,rows:ee,ams:ae,controls:Q,actions:he}}function Jl(e,t,n){let i=t.states?.[e.end_time_entity],a=Ur(i),r=Ur(t.states?.[e.start_time_entity]),s=a<=Date.now(),o=Number.isFinite(a)&&!s?null:Yr(i,t,n),l=s&&a>=r?Math.round((a-r)/6e4):null,c=ea(t.states?.[e.elapsed_time_entity],n);return{finish:[o,e.end_time_entity],duration:[c??(l===null?null:Xr(l,n)),c===null?e.start_time_entity:e.elapsed_time_entity]}}function Gl(e,t,n,i,a,r,s,o){if(r!=="finish"&&!(e.combined&&s)){e.result.hidden=!0;return}let l=Pe(n,t.filament_weight_entity),c=r==="finish"?Jl(t,n,i):{};c.weight=[l.numeric?l.text:null,t.filament_weight_entity];for(let{key:d,fr:g,en:f,row:m,label:x,value:h}of e.resultRows){let[b,v]=c[d]??[null];m.hidden=b===null,M(x,a?g:f),M(h,b),o(m,v)}e.result.hidden=e.resultRows.every(({row:d})=>d.hidden)}function Xl(e,t,n,i,a,r,s){let o=!t.entity||r!=="idle"&&!Gr.has(r),l=S=>n.states?.[t[S]],c=Z(l("progress_entity")?.state),d=c===null?null:Math.max(0,Math.min(100,c)),g=ea(l("remaining_time_entity"),i),f=Yr(l("end_time_entity"),n,i),m=ea(l("elapsed_time_entity"),i),x=!t.entity||Qi.has(r),h=l("stage_entity");Gl(e,t,n,i,a,r,x,s);let b=e.combined?x:o&&e.result.hidden;e.completion.hidden=!b||d===null,e.bar&&(e.bar.hidden=e.completion.hidden,e.bar.setAttribute("aria-label",a?"Progression":"Progress"),!e.bar.hidden&&e.bar.getAttribute("value")!==String(d)&&(e.bar.value=d)),e.remaining.hidden=!b||g===null||!x,e.eta.hidden=!b||!f||!x||r==="pause",e.schedule.hidden=e.remaining.hidden&&e.eta.hidden,e.layer&&(e.layer.group.hidden=!o),e.values.hidden=(e.combined?e.result.hidden:e.completion.hidden)&&e.schedule.hidden&&(!e.layer||e.layer.group.hidden),e.elapsed.hidden=!b||m===null;let v=Bt(h)?Ie(n,t.stage_entity):"",w=h?.state?.toLowerCase(),_=v===e.status.textContent||(Zi[w]??w)===r;e.stage.hidden=!b||!x||!v||_,e.timings.hidden=e.elapsed.hidden&&e.stage.hidden,M(e.progressLabel,a?"Progression":"Progress"),M(e.remainingLabel,a?e.combined?"Temps restant":"Restant":"Remaining");let A="";d!==null&&(A=d===c?Pe(n,t.progress_entity).value:Ve(n,d,t.progress_entity)),M(e.percentage,A),M(e.time,g),e.etaLabel&&M(e.etaLabel,a?"Fin prévue":"ETA"),M(e.etaValue,e.combined?f:(a?"Fin à ":"Ends at ")+(f??"")),M(e.elapsed,(a?"Écoulé ":"Elapsed ")+(m??"")),M(e.stage,v),s(e.completion,t.progress_entity),s(e.remaining,t.remaining_time_entity),s(e.eta,t.end_time_entity),s(e.elapsed,t.elapsed_time_entity),s(e.stage,t.stage_entity)}function Yl(e,t,n,i,a,r){let s=n.states?.[t.light_entity],o=r==="pause",l=an(n.entities,t.entity),c=m=>t[`${m}_action`]??(l[m]?{action:"perform-action",perform_action:"button.press",target:{entity_id:l[m]}}:void 0),d=c("pause"),g=c("resume"),f=c("stop");typeof f=="string"&&(f={action:f}),nn(f)&&f.confirmation==null&&(f={...f,confirmation:{text:a?"Arrêter cette impression ?":"Stop this print?"}});for(let{key:m,button:x,icon:h,label:b,fr:v,en:w}of e.actions){let _=m==="pause",A=m==="light",S=_&&o?"resume":m,E=_?o?g:d:A?Rl:f;x.hidden=_?!nn(d)&&!nn(g):A?!t.light_entity:!nn(f);let C=r==="running"||o||!_&&r==="prepare";e.combined&&!A&&!C&&(x.hidden=!0);let u=t[`${S}_action`]==null&&l[S],P=u?n.states?.[u]?.state:void 0;if(x.disabled=A?!Bt(s):!nn(E)||!C||!!u&&(!P||P==="unavailable"),A){let y=s?.state==="on";x.setAttribute("aria-pressed",String(y)),x.setAttribute("aria-label",a?v:w),x.title=a?v:w,h.icon=y?"mdi:lightbulb-on":"mdi:lightbulb-outline"}_&&(h.icon=o?"mdi:play":"mdi:pause"),M(b,_&&o?a?"Reprendre":"Resume":a?v:w),fe(x,n,i,A?t.light_entity:t.entity,A?{tap_action:E,hold_action:Vn}:{tap_action:E})}e.controls.hidden=e.actions.every(({button:m})=>m.hidden||m.parentElement!==e.controls)}function Zr(e,t,n,i){let a=Yi.get(e);(!a||a.config!==i)&&(a?.camera?.disconnect(),a=Ul(e,i),Yi.set(e,a));let r=n.locale?.language||n.language||"en",s=(n.language||r).startsWith("fr"),o=(m,x)=>{x&&fe(m,n,e.host,x,Wl)},l=n.states?.[t.entity]?.state?.toLowerCase()??"unavailable",c=Object.hasOwn(Zi,l)?Zi[l]:l,d=n.states?.[t.job_entity];M(a.name,t.name||(s?"Imprimante 3D":"3D printer"));let g=an(n.entities,t.entity).cover_image;a.modelPreview.icon.icon=t.icon||"mdi:printer-3d",a.modelPreview.update(c==="idle"?void 0:n.states?.[g],g,s,o),a.job.hidden=!Bt(d)||c==="idle",M(a.job,a.combined?Dl(d?.state):d?.state),a.combined&&(a.job.title=d?.state??""),a.card.dataset.status=c,a.status.hidden=!t.entity;let f=Object.hasOwn(Hr,c)&&Hr[c][s?0:1];M(a.status,a.combined&&c==="running"?s?"En cours":"Printing":f||Ie(n,t.entity)),o(a.status,t.entity),o(a.job,t.job_entity),a.camera?.connect(),a.camera?.update(n,s),Xl(a,t,n,r,s,c,o),a.readingsTitle&&M(a.readingsTitle,s?"Températures":"Temperatures");for(let m of a.rows){let x=a.combined&&m.layer?s?"Couches":"Layers":s?m.fr:m.en;M(m.label,x);let h=Pe(n,m.id),b=h.numeric?h.value:"—",v=!m.layer&&h.unit?" "+h.unit:"";if(M(m.main,b),M(m.unit,v),m.id&&m.measured.setAttribute("aria-label",x+" "+b+v),o(m.label,m.id??m.targetId),o(m.measured,m.id),m.target){let w=Pe(n,m.targetId),_=Z(n.states?.[m.targetId]?.state),A=!m.layer&&_===(w.unit==="°F"?32:0),S=!Qi.has(c)||A&&m.targetId===t.chamber_target_entity;m.target.hidden=!m.layer&&(!w.numeric||!a.combined&&S);let E=m.layer?w.value:w.text;if(a.combined&&!m.layer){A&&(E=s?"Arrêt":"Off");let C=w.numeric&&!A&&!!v&&h.unit===w.unit;m.group.toggleAttribute("data-shared-unit",C),m.group.toggleAttribute("data-long-values",C&&b.length+w.value.length>6)}if(!m.target.hidden){let C=m.layer?s?"Nombre total de couches":"Total layers":x+" · "+(s?"Cible":"Target");M(m.targetValue," / "+E),m.target.setAttribute("aria-label",C+" "+E),m.layer||(m.target.title=(s?"Cible ":"Target ")+E),o(m.target,m.targetId)}}}if(a.ams){let m=Pe(n,t.ams_humidity_entity);a.ams.humidity.hidden=!t.ams_humidity_entity||!m.numeric,M(a.ams.humidityText,(s?"Humidité ":"Humidity ")+m.text),o(a.ams.humidity,t.ams_humidity_entity);let x=Oe(n,0);for(let h of a.ams.rows){let b=Bl(n.states?.[h.id]),v=b.active&&Qi.has(c);h.row.dataset.kind=b.kind,h.row.toggleAttribute("data-active",!!v);let w=b.kind==="empty"?s?"Vide":"Empty":b.material||"—";if(h.paintSpool){h.paintSpool(b);let[_,...A]=w.replace(/^Bambu(?: Lab)?\s+/i,"").split(" · ");M(h.material,_),M(h.colorName,A.join(" · ")),h.button.title=w,h.button.setAttribute("aria-current",v?"true":"false"),h.row.toggleAttribute("data-low",b.percent!=null&&b.percent<=5),h.row.toggleAttribute("data-unknown",b.kind==="spool"&&b.percent==null)}else h.swatch.style.setProperty("--spool",b.color??""),M(h.material,w);h.percent.hidden=b.percent==null,h.weight.hidden=b.weight==null,h.amounts.hidden=h.percent.hidden&&h.weight.hidden,h.percent.hidden||M(h.percent,x.format(b.percent)+" %"),h.weight.hidden||M(h.weight,x.format(b.weight)+" g"),o(h.button,h.id)}}Yl(a,t,n,e.host,s,c),Dt(a.sections,t,n,e.host)}function Qr(e){Yi.get(e)?.camera?.disconnect()}var Zl=Ct+Wt+`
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
`,eo=new WeakMap,ta=e=>e&&(e.action??e)!=="none";function to(e,t){if(ta(t))return p("button","measure-action",e)}function no(e,t,n,i,a,r,s){e&&(e.setAttribute("aria-label",[r,s].filter(Boolean).join(" · ")),fe(e,t,n,i,{tap_action:a}))}function Ql(e,t){let n=p("style");n.textContent=Zl;let i=p("ha-card");i.classList.toggle("side-sections",t.sections_position==="side"&&!!t.sections?.length),e.replaceChildren(n,i);let a=p("div","heading",i),r=[t.tap_action,t.hold_action,t.double_tap_action].some(ta),s=p(r?"button":"div","identity",a),o=p("span","icon",s),l=J("mdi:gauge");o.append(l);let c=p("span",null,s),d=p("span","name",c),g=p("span","subtitle",c),f=p(ta(t.badge?.tap_action)?"button":"span","badge",a),m=p("div","gauge-area",i),x=p("div","gauge",m),h=to(m,t.value_tap_action),b=p("div","face",x),{paintDial:v}=At(b),w=p("div","reading",b),_=p("span","label",w),A=p("div","number",w),S=p("span",null,A),E=p("span","unit",A),C=p("div","bounds",x),u=p("span",null,C),P=p("span",null,C),y=p("dl","measurements",i),j=(t.information??[]).map(N=>{let L=p("div",null,y),F=p("dt","measurement-name",L),W=p("dd","measurement-value",L);return{description:F,value:p("span",null,W),unit:p("span","unit",W),action:to(L,N.tap_action)}});y.hidden=!j.length;let z=Rt(i,t.sections??[]);return{config:t,card:i,heading:a,identity:s,icon:o,glyph:l,name:d,subtitle:g,badge:f,gauge:x,paintDial:v,label:_,value:S,unit:E,lower:u,upper:P,gaugeAction:h,measurements:j,sections:z}}function io(e,t,n){let i=Pe(t,n.entity,n.attribute);M(e.value,i.numeric?i.value:"—");let a=i.numeric?n.unit??i.unit:"";return M(e.unit,a),a}function ao(e,t,n,i){let a=eo.get(e);(!a||a.config!==i)&&(a=Ql(e,i),eo.set(e,a));let r=n.states[t.entity],s=r?.attributes.friendly_name??t.entity,o=(n.language||n.locale?.language||"").startsWith("fr"),l=t.name||s||(o?"Jauge":"Gauge"),c=t.label||s||l;a.card.style.setProperty("--tone",le(t.color)),a.glyph.icon=t.icon||r?.attributes.icon||"mdi:gauge",M(a.name,l),a.name.hidden=t.show_name===!1,M(a.subtitle,t.subtitle),a.subtitle.hidden=!t.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let d=Ee(n,t);d&&a.icon.append(d),a.icon.hidden=t.show_name===!1&&!d,a.identity.hidden=a.name.hidden&&a.subtitle.hidden&&a.icon.hidden,a.identity.localName==="button"&&fe(a.identity,n,e.host,t.entity,t);let g=t.badge,f=g?.name||(g?.entity?Ie(n,g.entity):"");M(a.badge,f),a.badge.hidden=!f,a.heading.hidden=a.identity.hidden&&a.badge.hidden,a.badge.style.setProperty("--badge-tone",le(g?.color,"var(--quiet)")),a.badge.localName==="button"&&fe(a.badge,n,e.host,g.entity??t.entity,g);let{min:m=0,max:x=100}=t,h=t.attribute?r?.attributes[t.attribute]:r?.state,b=Z(h),v=b===null?null:Math.max(0,Math.min(1,(b-m)/(x-m)));a.paintDial(v||null),M(a.label,c);let w=io(a,n,t),_=[a.value.textContent,w].filter(Boolean).join(" ");no(a.gaugeAction,n,e.host,t.entity,t.value_tap_action,c,_);let A=t.unit??(t.attribute?"":r?.attributes.unit_of_measurement??""),S=Oe(n,6),E=C=>[S.format(C),A].filter(Boolean).join(" ");if(M(a.lower,E(m)),M(a.upper,E(x)),b===null)for(let C of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(C);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",m),a.gauge.setAttribute("aria-valuemax",x),a.gauge.setAttribute("aria-valuenow",Math.max(m,Math.min(x,b))),a.gauge.setAttribute("aria-valuetext",_);a.measurements.forEach((C,u)=>{let P=t.information[u],y=P.name||n.states[P.entity]?.attributes.friendly_name||P.entity;M(C.description,y);let j=io(C,n,P),z=[C.value.textContent,j].filter(Boolean).join(" ");no(C.action,n,e.host,P.entity,P.tap_action,y,z)}),Dt(a.sections,t,n,e.host)}var ec=Wt+`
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
`,ro=new WeakMap,oo="mdi:format-list-bulleted";function tc(e,t){let n=p("style");n.textContent=ec;let i=p("ha-card");e.replaceChildren(n,i);let a=p("header","details-heading",i);a.hidden=t.show_name===!1,i.classList.toggle("headingless-details",a.hidden);let r=p("span","details-icon",a),s=J(oo);r.append(s);let o=p("h2","details-name",a),l=Rt(i,t.sections??[]);return{config:t,card:i,icon:r,glyph:s,name:o,sections:l}}function so(e,t,n,i){let a=ro.get(e);(!a||a.config!==i)&&(a=tc(e,i),ro.set(e,a));let r=(n.language||n.locale?.language||"").startsWith("fr");M(a.name,t.name||(r?"Détails":"Details")),a.glyph.icon=t.icon||oo,a.card.style.setProperty("--tone",le(t.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let s=Ee(n,t);s&&a.icon.append(s),Dt(a.sections,t,n,e.host)}var nc=`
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
`,lo=new WeakMap;function Be(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function ic(e){let t=lo.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=nc;let i=Be("ha-card","square"),a=Be("button","surface"),r=Be("div","body"),s=Be("span","main-icon"),o=Be("div","title"),l=Be("button","value"),c=Be("span","number"),d=Be("span","unit");l.append(c,d);let g=Be("button","secondary"),f=Be("span","art");f.setAttribute("aria-hidden","true");let m=Be("div","footer"),x=Be("div","buttons"),h=Be("span","alert");m.append(g,x),r.append(s,o,l,f,m),i.append(a,r,h),e.replaceChildren(n,i);let b={card:i,body:r,surface:a,icon:s,title:o,value:l,number:c,unit:d,secondary:g,art:f,buttons:x,alert:h,subViews:new Map};return lo.set(e,b),b}function ac(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function rc(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function oc(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function sc(e,t,n,i){let{buttons:a,card:r,subViews:s}=e,o=ac(n),l=o.filter(m=>Ge(i,m.visibility,m.entity)),c=new Set(l.map(m=>m.index));for(let[m,x]of s)c.has(m)||(x.element.remove(),s.delete(m));let d=null;for(let m of l){let x=s.get(m.index);if(!x){let P=Be("button","sub"),y=Be("span","sub-icon"),j=Be("span","sub-label"),z=Be("span","sub-alert");P.append(y,j,z),x={element:P,icon:y,label:j,badge:z},s.set(m.index,x)}let{element:h,icon:b,label:v,badge:w}=x;h.dataset.position=String(m.index+1),h.dataset.pinIndex=String(m.index+1),(h.previousElementSibling!==d||h.parentNode!==a)&&a.insertBefore(h,d?d.nextElementSibling:a.firstElementChild),d=h;let _=i.states?.[m.entity],A=m.type==="switch",S=m.name??_?.attributes?.friendly_name??m.entity??"",E=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&E.push(S),(m.show_state||m.attribute)&&E.push(lt(i,m.entity,m));let C=E.join(" · ");M(v,C),v.hidden=!C||A,h.setAttribute("aria-label",[S,...E.filter(P=>P!==S)].filter(Boolean).join(" · ")),h.title=h.getAttribute("aria-label"),h.classList.toggle("switch",A),A?(h.setAttribute("role","switch"),h.setAttribute("aria-checked",["on","locked","open"].includes(_?.state)?"true":"false")):(h.removeAttribute("role"),h.removeAttribute("aria-checked")),b.hidden=m.show_icon===!1||A,b.hidden||He(b,i,m.entity,{icon:m.icon}),Je(h,{...m,color:m.color??n.color},i,m.entity);let u=Ee(i,n,m.entity?[m.entity]:[]);w.replaceChildren(...u?[u]:[]),fe(h,i,t.host,m.entity,oc(m))}a.toggleAttribute("hidden",l.length===0);let g=n.controls==="measure",f=rc(n,o);a.classList.toggle("measure",g),a.classList.toggle("corner",f),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",f&&l.length>0)}var co={tap_action:{action:"more-info"}};function uo(e,t,n){let i=ic(e),{card:a,surface:r,icon:s,title:o,value:l,number:c,unit:d,secondary:g,art:f,alert:m}=i,x=t.entity,h=n.states?.[x],b=t.name??h?.attributes?.friendly_name??x??"",v=Ze(n,t.secondary,x),w=v.text.trim()!=="",_=t.state==null?Pe(n,x,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},A=_.unit,S=t.illustration||t.image,E=!1;if(S){let F=He(f,n,x,t);E=!!F&&(F.localName==="img"||!!F.querySelector("img"))}f.toggleAttribute("hidden",!E),s.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!S),s.hidden||(He(s,n,x,{icon:t.icon}),Je(s,t,n,x)),a.classList.toggle("no-icon",s.hidden),a.classList.toggle("illustrated",E),a.classList.toggle("art-centered",E&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let C=Z(t.progress_max);a.toggleAttribute("data-progress",C>0),C>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(Z(h?.state)??0)*100/C))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0);let u=t.auto_height===!0&&!E&&t.controls!=="measure",P=u&&!s.hidden&&t.icon_position==="bottom_right";a.classList.toggle("compact-header",u&&!P&&t.compact_header===!0),a.classList.toggle("icon-bottom-right",P),a.classList.toggle("value-right",t.value_alignment==="right"),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!w&&!t.auto_height&&!E&&t.controls!=="measure"),a.style.setProperty("--dp-accent",le(t.color));let y=le(t.border_color,"");a.style.boxShadow=y?"inset 0 0 0 2px "+y:"",M(o,b),o.toggleAttribute("hidden",t.show_name===!1),o.title!==b&&(o.title=b),M(c,_.value),M(d,A),l.classList.toggle("textual",P&&!_.numeric),l.toggleAttribute("hidden",t.show_state===!1||_.value==="");let j=[_.value,A].filter(Boolean).join(" ");l.title!==j&&(l.title=j);let z=[b,j].filter(Boolean).join(" · ");l.ariaLabel!==z&&(l.ariaLabel=z),l.disabled=t.card_only_action===!0,fe(l,n,e.host,x,co),g.toggleAttribute("hidden",!w),gt(g,v.text,t.secondary_bold===!0),g.title!==v.text&&(g.title=v.text),g.toggleAttribute("disabled",!v.entity||t.card_only_action===!0),g.style.pointerEvents=v.entity?"":"none",v.entity&&fe(g,n,e.host,v.entity,co),r.ariaLabel!==b&&(r.ariaLabel=b),fe(r,n,e.host,x,t),sc(i,e,t,n);let N=Ce(t),L=Ee(n,t,N);m.classList.toggle("on-icon",!s.hidden),m.replaceChildren(...L?[L]:[]),qe(a,n,t,N)}var Hn=new WeakMap,Qe={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},Kn=new Set(["off","standby"]),fo=new Set(["switch","light","input_boolean","fan","remote"]),po={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},lc=`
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
`;function Un(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function ut(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function cc(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(fo.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&ut(t,Qe.volume)?"volume":["tv","projector"].includes(i)&&ut(t,Qe.turn_on|Qe.turn_off)?"power":ut(t,Qe.play|Qe.pause)?"play_pause":ut(t,Qe.volume)?"volume":ut(t,Qe.turn_on|Qe.turn_off)?"power":"none"}function ho(e,t,n){if(!Un(t))return;let i=e.entity.split(".")[0],a=Kn.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(fo.has(i)||i==="media_player"&&ut(t,Qe[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&ut(t,Qe.volume))return"media_player.volume_set";if(n==="play_pause"){let r=Qt(t.state);if(ut(t,r?Qe.pause:Qe.play))return r?"media_player.media_pause":"media_player.media_play"}}}function bo(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!Un(t)||Kn.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:fn(t)}function dc(e,t,n,i,a=bo(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Ze(e,t.secondary,t.entity).text;if(!Un(n))return Ie(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!Kn.has(n.state)&&r.media_title?a?r.media_title+" · "+it(a.position):r.media_title:Ie(e,t.entity)}function xo(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=bo(n,i,a);r?.ticking?e.stopPlayback??=hn(e.el,()=>xo(e)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null);let s=dc(t,n,i,a,null),o=r?" · "+it(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),d=" · "+it(c);e.clock.dataset.reserve!==d&&(e.clock.dataset.reserve=d)}M(e.detailLabel,s),M(e.clockValue,o);let l=[e.name.textContent,s+o].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}var na=e=>e==null||e==="none"||e.action==="none";function mo(e,t){let{current:n,host:i}=e,a=ho(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),ze(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function uc(e){let t=p("article","activity"),n=p("button","main"),i=p("span","art"),a=p("span","copy"),r=p("span","name"),s=p("span","detail"),o=p("span","detail-label",s),l=p("span","detail-clock",s),c=p("span","clock-value",l);a.append(r,s),n.append(i,a);let d=p("button","command"),g=J("mdi:power");d.append(g);let f=p("label","volume"),m=p("input","level"),x=p("output","percentage");m.type="range",m.min=0,m.max=100,m.step=1,x.setAttribute("aria-hidden","true"),f.append(m,x),t.append(n,d,f);let h={el:t,host:e,main:n,art:i,name:r,detail:s,detailLabel:o,clock:l,clockValue:c,command:d,glyph:g,volume:f,input:m,output:x};d.addEventListener("click",()=>mo(h)),m.addEventListener("pointerdown",()=>{clearTimeout(h.reconcile),h.dragging=!0});for(let b of["pointerup","pointercancel","lostpointercapture","blur"])m.addEventListener(b,()=>{h.dragging=!1});return m.addEventListener("input",()=>{x.textContent=m.value+" %"}),m.addEventListener("change",()=>{mo(h,Number(m.value)),clearTimeout(h.reconcile),h.reconcile=setTimeout(()=>{!h.dragging&&h.el.isConnected&&h.serverLevel!=null&&(m.value=String(h.serverLevel),x.textContent=h.serverLevel+" %")},2e3)}),h}function pc(e,t,n,i,a){let r=e.current?.hass,s=e.policyParent!==n||e.policyItem!==t;if(!s&&r&&r.connection===i.connection&&_t(r,i)&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(f=>r.states?.[f]===i.states?.[f])&&e.alertSensors.every(f=>r.states?.[f]===i.states?.[f]))return;let o=i.states?.[t.entity],l=cc(t,o);e.current={hass:i,item:t,entity:o,mode:l};let c=t.name??o?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,xo(e),e.main.disabled=t.tap_action!=null&&na(t.tap_action)&&na(t.hold_action)&&na(t.double_tap_action),fe(e.main,i,e.host,t.entity,t),He(e.art,i,t.entity,t),s&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:Xt(n.alert_manager,t.alert_manager)},e.alertSensors=pn(e.policy),e.ids=Ce(t));let d=e.alertSensors.map(f=>i.states?.[f]);if(s||e.lang!==a||d.some((f,m)=>e.sources[m]!==f)){let f=Ee(i,e.policy,e.ids);e.badge?.remove(),f&&e.art.append(f),e.badge=f,e.sources=d,e.lang=a,qe(e.el,i,e.policy,e.ids)}let g=ho(t,o,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let f=Qt(o?.state),m=Un(o)&&!Kn.has(o.state);e.glyph.icon=l==="power"?"mdi:power":f?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!g;let x=l==="power"?a[m?5:4]:a[f?7:6];e.command.title=x+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(m)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let f=o?.attributes?.volume_level,m=typeof f=="number"&&Number.isFinite(f),x=m?Math.round(Math.max(0,Math.min(1,f))*100):null;e.input.disabled=!g||!m,e.input.setAttribute("aria-label",a[8]+" · "+c);let h=x!==e.serverLevel;e.serverLevel=x,!e.dragging&&h&&(e.input.value=String(x??0),e.output.textContent=m?x+" %":"—")}}function ia(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function go(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,o=>{let l=o.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),s=t>0?r.find(o=>o>1):r.findLast(o=>o<-1);n.scrollBy({left:(s??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function mc(e){let t=document.createElement("style");t.textContent=lc;let n=p("div","carousel"),i=p("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=p("button","step"),r=p("button","step"),s=p("div","empty");a.append(J("mdi:chevron-left")),r.append(J("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,s),e.replaceChildren(t,n);let o={root:e,frame:n,rail:i,prev:a,next:r,empty:s,rows:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),o.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",o.onTab,!0),a.addEventListener("click",()=>go(o,-1)),r.addEventListener("click",()=>go(o,1)),i.addEventListener("scroll",()=>ia(o),{passive:!0}),o.observer=new ResizeObserver(()=>{o.navigationFrame=requestAnimationFrame(()=>ia(o))}),o.observer.observe(i),Hn.set(e,o),o}function yo(e){let t=Hn.get(e);if(t){Hn.delete(e),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0);for(let n of t.rows.values())clearTimeout(n.reconcile),n.stopPlayback?.();ft(t,!0)}}function vo(e,t,n){let i=Hn.get(e)??mc(e),a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=po[a]??po.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let s=new Map;for(let[c,d]of(t.items??[]).entries())typeof d?.entity=="string"&&Ge(n,d.visibility,d.entity)&&s.set(c,d);for(let[c,d]of i.rows)s.has(c)||(clearTimeout(d.reconcile),d.stopPlayback?.(),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let o=null;for(let[c,d]of s){let g=i.rows.get(c);g||(g=uc(e.host),g.el.dataset.pinIndex=String(c+1),i.rows.set(c,g),i.observer.observe(g.el),i.rail.insertBefore(g.el,o?o.nextElementSibling:i.rail.firstElementChild)),pc(g,d,t,n,r),o=g.el}i.rail.hidden=!s.size,i.empty.hidden=!!s.size,i.empty.textContent=r[1];let l=!s.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;ft(i,!l),ia(i)}var gc=new Set(["color","icon_color","background","icon"]);function wo(e,t,n){if(!e?.states||!n&&!e.entity)return null;let i=new Map;for(let[a,r]of Object.entries(e.states)){if(!r||typeof r!="object")continue;let s=Object.entries(r).filter(([o,l])=>gc.has(o)&&typeof l=="string");s.length&&i.set(a,Object.fromEntries(s))}return i.size?{entity:e.entity||n,path:t,states:i}:null}function _o(e,t){let n=!1;for(let i of e){let a=t.states[i.entity]?.state??"unknown",r=i.states.get(a);r!==i.selected&&(i.selected=r,n=!0)}return n}function ko(e,t){for(let{path:n,selected:i}of t)i&&Object.assign(n.reduce((a,r)=>a[r],e),i)}var zo=new WeakMap,Jn=new WeakMap,fc=6e4,hc=1024,bc=new Set(["tap_action","hold_action","double_tap_action","pause_action","resume_action","stop_action","visibility","alert_manager","pin","reactions"]),xc=e=>typeof e=="string"&&/{[{%#]/.test(e);function Ao(e,t){let n=st(e)==="flow",i=[];function a(r,s,o){if(xc(r))i.push({path:s,template:r,entity:o});else if(r&&typeof r=="object"){let l=n&&s.at(-2)==="slots"?r.primary:null,c=typeof l=="string"&&l.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],d=r.entity||c||o;if(t&&r.state_styles){let g=wo(r.state_styles,s,d);g&&t.push(g)}for(let[g,f]of Object.entries(r))g!=="entity"&&g!=="state_styles"&&!bc.has(g)&&a(f,[...s,g],d)}}return a(e,[],e.entity),i}function So(e,t,n,i=""){let a=zo.get(e);a||zo.set(e,a=new Map);let r=JSON.stringify([t.template,t.entity||"",i]),s=a.get(r);if(!s){let o=Jn.get(e)?.get(r);Jn.get(e)?.delete(r),s={listeners:new Set,value:o?.expires>Date.now()?o.value:""},a.set(r,s);let l={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(l.variables={entity:t.entity,config:{entity:t.entity}}),s.subscription=Promise.resolve().then(()=>e.subscribeMessage(c=>{if(!s.listeners.size)return;s.received=!c.error;let d=c.error?"":c.result??"";if(d!==s.value){s.value=d;for(let g of s.listeners)g(d)}},l)).catch(()=>{})}return s.listeners.add(n),(s.received||s.value!=="")&&n(s.value),()=>{if(s.listeners.delete(n),!s.listeners.size){if(a.delete(r),s.received){let o=Jn.get(e);o||Jn.set(e,o=new Map),o.set(r,{value:s.value,expires:Date.now()+fc}),o.size>hc&&o.delete(o.keys().next().value)}s.subscription.then(o=>o?.()).catch(()=>{})}}}function Co(e,t,n,i,a){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),s=[],o=[];for(let l of t){let c=l.path.slice(0,-1).reduce((x,h)=>x[h],r),d=l.path.at(-1),g=[...new Set(Array.from(l.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),x=>x[1]||x[2]))],f=["secondary","value_secondary"].includes(d)&&g.length===1;if(c[d]=f?{text:"",entity:g[0]}:"",!n?.subscribeMessage)continue;let m=x=>{(f?c[d].text:c[d])!==x&&(c[d]=f?{text:x,entity:g[0]}:x,i())};if(/\b(?:rounded|with_unit)\s*=\s*(?:true|True)\b/.test(l.template)){let x=Ce({entity:l.entity,template:l.template}),h,b,v=w=>{let _=JSON.stringify(x.map(A=>w?.[A]?.display_precision));h!==_&&(h=_,b?.(),b=So(n,l,m,_))};v(a),o.push(v),s.push(()=>b())}else s.push(So(n,l,m))}return{config:r,refreshPrecision:o.length?l=>o.forEach(c=>c(l)):void 0,dispose(){for(let l of s)l()}}}var Eo=`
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

`;var Gn=new WeakMap,aa=new WeakMap,Mo={action:"none"},Lo={action:"more-info"};function yc(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function vc(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function wc(e,t){let n=new URL(t),i=s=>s.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[s,o]of e.entries()){let l=vc(o);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return s;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=s)}return r}function oa(e){return((st(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?Lo:Mo)}))}function _c(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function ra(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let s=parseFloat(getComputedStyle(n).insetBlockEnd)||0,o=t.parentElement,l=o?.id==="view"&&parseFloat(getComputedStyle(o).paddingBlockEnd)||0;i=Math.max(0,a+s+12-l)}let r=aa.get(t);if(!r&&i){let s=p("div");s.setAttribute("aria-hidden","true"),s.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:s,bars:new Map},aa.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),aa.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function No(e){if(!e.visible)return;let t=wc(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function kc(e){let t=()=>No(e),n=["location-changed","popstate","hashchange"];for(let s of n)window.addEventListener(s,t);let{panel:i,page:a}=_c(e.root.host);e.page=a;let r=()=>{if(i){let s=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",s.left+"px"),e.card.style.setProperty("--panel-width",s.width+"px")}ra(e)};e.stopRoutes=()=>{for(let s of n)window.removeEventListener(s,t);a&&window.removeEventListener("resize",r),e.floating=!1,ra(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function zc(e,t,n){let i=p("style");i.textContent=Eo;let a=t==="navigation",r=p("ha-card",a?"structure-nav":"structure-header"),s=p(a?"nav":"div",a?"":n,r),o={root:e,card:r,frame:s,rows:[],layout:t,variant:n};if(!a){let l=p(n==="section"?"h2":"h1","heading",s);o.heading=p("button","",l),o.headingArt=p("span","glyph",o.heading),o.headingText=p("span","label",o.heading),o.headingAlert=p("span","status",o.heading)}return o.group=p("div","group",s),a&&(o.empty=p("span","empty",s)),e.replaceChildren(i,r),Gn.set(e,o),a&&kc(o),o}function Sc(e){let t=p("button","item",e.group),n=p("span","glyph",t),i=p("span","caption",t),a=p("span","status",t);return{control:t,art:n,caption:i,badge:a}}function Ac(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=ct(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function Po(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,s=i.show_icon!==!1&&!!(r||n);e.hidden=!s,s&&He(e,t,n,{icon:r})}function jo(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&Ee(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function Cc(e,t,n,i,a){let{hass:r,root:s,config:o}=e,l=n.entity,c=r.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";Ac(e,t,d),t.item=n,t.control.dataset.pinIndex=String(a+1);let g=t.selector?.el||t.control;g.dataset.classes=n.css_class||"",n.feedback_color?g.style.setProperty("--feedback-color",le(n.feedback_color)):g.style.removeProperty("--feedback-color");for(let b of["start","end"]){let v=n["badge_"+b];v!==void 0&&String(v).trim()?g.setAttribute("data-badge-"+b,String(v).trim()):g.removeAttribute("data-badge-"+b),g.style.setProperty("--badge-"+b,le(n["badge_"+b+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let b=Date.parse(r.states?.[n.feedback_entity]?.state),v=b+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let w=Number.isFinite(b)&&b<=Date.now()&&v>0;g.toggleAttribute("data-feedback",w),w&&(t.feedbackTimer=setTimeout(()=>g.removeAttribute("data-feedback"),v))}else g.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let f=n.name??c?.attributes?.friendly_name??"",m=n.show_state||n.attribute||d?lt(r,l,n):"",x=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?f:"",m].filter(Boolean).join(" · ");M(t.caption,x),t.caption.hidden=!x;let h=[f||(i?n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",h),t.control.title=h,Po(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),d&&t.selector.update(r,l,h),!i){Je(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let b=n.color_thresholds?t.art.style.color:le(n.background||n.color,"");g.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:b?`color-mix(in srgb, ${b} 16%, var(--surface))`:"",g.style.opacity=n.opacity==null?"":String(yc(n.opacity,1,0,1))}d||(fe(t.control,r,s.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),jo(t.badge,r,Xt(o.alert_manager,n.alert_manager),l)}function Ec(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=oa(n),e.itemsConfig=n);let r=e.items,s=[];for(r.forEach((o,l)=>{let c=e.rows[l]??(e.rows[l]=Sc(e)),d=Ge(t,o.visibility,o.entity||n.entity);d&&Cc(e,c,o,a,l),(c.selector?.el||c.control).hidden=!d,d&&s.push({...o,index:l})});e.rows.length>r.length;){let o=e.rows.pop();clearTimeout(o.feedbackTimer),(o.selector?.el||o.control).remove()}if(e.group.hidden=!s.length,e.visible=s,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let o=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",o),i.hidden=!s.length&&!o,e.empty.hidden=!!s.length,!s.length&&o&&M(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let l=!o&&!i.hidden;e.floating!==l&&(e.floating=l,ra(e)),No(e)}else{let o=n.entity,l=n.name??t.states?.[o]?.attributes?.friendly_name??o??"";M(e.headingText,String(l)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(l)),Po(e.headingArt,t,o,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.dim_unavailable_icon||n.icon_opacity_unavailable!=null)&&Je(e.headingArt,{...n,show_background:!1},t,o);let c=n.tap_action??(o?Lo:Mo);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,fe(e.heading,t,e.root.host,o,{...n,tap_action:c}),jo(e.headingAlert,t,n.alert_manager,o)}}function To(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=Gn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(Xn(e),r=zc(e,i,a)),r.config=t,r.hass=n,Ec(r)}var qo=(e,t,n)=>To(e,t,n,"header"),Fo=(e,t,n)=>To(e,t,n,"navigation");function Xn(e){let t=Gn.get(e);if(t){Gn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect()}}var Yn=new Map,sa=36e5,Mc=24*sa;function rn(e,t,n=0){let i=Yn.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},Yn.size>=32&&Yn.clear(),Yn.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),d=g=>Number(c.find(f=>f.type===g).value);return Date.UTC(d("year"),d("month")-1,d("day"))},r=a(e)+n*Mc;if(i.dates.has(r))return i.dates.get(r);let s=(r-36*sa)/1e3,o=(r+36*sa)/1e3;for(;s+1<o;){let l=Math.floor((s+o)/2);a(l*1e3)<r?s=l:o=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,o*1e3),o*1e3}var Oo=new WeakMap;function Io(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=rn(i,n)}catch{return Promise.resolve(null)}let s=e.connection||e,o=Oo.get(s);o||Oo.set(s,o=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=o.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;o.size>=128&&o.delete(o.keys().next().value);let d={at:i,pending:!0},g={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>e.callWS(g)).then(f=>{let m=new Map;for(let x of a){let h=null;for(let b of Array.isArray(f?.[x])?f[x]:[]){let v=new Date(b.start).getTime();v>=r&&v<i&&Number.isFinite(b.change)&&(h=(h??0)+b.change)}m.set(x,h)}return m}).catch(()=>null).finally(()=>{d.pending=!1}),o.set(l,d),d.promise}function la(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function Vt(e){if(!e)return null;let t=la(e.statistic_ids),n=la(e.subtract_statistic_ids??[]),i=la(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(o=>t.includes(o))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(o=>!t.includes(o)):i.length))return null;let s=[...new Set([...t,...n,...i])];return s.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:s,factor:e.negate===!0?-r:r}}function ca(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((s,o)=>s+t.get(o),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var $o=`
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
`;var on=new WeakMap,Do=/\*\*(.+?)\*\*/g,yt={action:"more-info"},ot={action:"none"},da=e=>e===!0||e==="true",Bo=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),ua=e=>e==="tv"||e==="amplifier",Zn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Kt(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,fe(e,t.hass,t.root.host,n,{...i,tap_action:r||ot})}function Vo(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:Ho(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function Ut(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var Lc=Object.keys(pt);function Ho(e){return Lc.find(t=>Ut(e,pt[t]))}function Nc(e,t){let n=Vo(e),i=n.filter(g=>Ge(t,g.visibility,g.entity)),a=!!(e.illustration||e.image);function r(g){let f=pt[g],m=i.find(h=>Ut(h,f)),x=m?.entity;return x&&m?.show_state!==!1?{...m,entity:x,label:"",cls:f}:null}let s=r("temperature_entity"),o=a?null:r("humidity_entity"),l=n.some(g=>Ut(g,"room-temperature")),d=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:d?[d]:[s,o].filter(Boolean),buttons:i.filter(g=>!Ho(g))}}function Pc(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||da(a.enabled))&&Ge(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function jc(e,t){let n=e.states[t.entity],i=n?.attributes||{};if(ua(t.media_layout)){let c=!!n&&(!Bo(n.state)||t.media_layout==="amplifier"&&n.state==="idle"),d=t.media_layout==="tv"&&c&&(i.media_title||i.media_channel||i.app_name||Ze(e,t.secondary,t.entity).text),g=c&&(t.state||d||i.source);return{active:c,title:g||Ie(e,t.entity),detail:""}}let a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||Ie(e,t.entity)),s=[a&&(i.media_artist||i.media_series_title),a&&t.media_layout==="adaptive"&&i.media_album_name,i.source,Ze(e,t.secondary,t.entity).text],o=new Set([String(r).trim().toLowerCase()]),l=s.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||o.has(d)?!1:(o.add(d),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function Tc(e){let t=p("style");t.textContent=$o;let n=p("ha-card"),i=p("button","surface",n),a=p("div","body",n),r=p("div","header",a),s=p("div","glyph",r),o=p("div","heading-text",r),l=p("div","name",o),c=p("span","subtitle",o),d=p("span","title-detail",r),g=p("div","metrics",a),f=p("button","detail",a),m=p("div","art",a),x=p("div","art-inner",m),h=p("button","art-trigger",m),b=p("div","badges",r),v=p("div","alert",a),w=p("div","footer",n),_=p("div","commands",w),A=p("div","native",w),S=p("div","progress",n),E=p("span","elapsed",S),C=p("progress","",S),u=p("span","total",S),P={root:e,style:t,card:n,surface:i,body:a,header:r,glyph:s,headingText:o,name:l,subtitle:c,titleDetail:d,metrics:g,detail:f,artwork:m,artInner:x,artButton:h,badges:b,alert:v,footer:w,commands:_,native:A,progress:S,elapsed:E,bar:C,total:u,rows:new Map,subs:new Map};return e.replaceChildren(t,n),on.set(e,P),P}function Ko(e,t,n,i){let a=on.get(e);(!a||a.card.parentNode!==e)&&(Qn(e),a=Tc(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",le(t.color));let s=le(t.border_color,"");r.style.boxShadow=s?"inset 0 0 0 2px "+s:"";let o="";da(t.color_background)&&(o="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",o||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=Ce(t),c=Ee(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),qe(r,n,t,l),Kt(a.surface,a,t.entity,t,Zn(t.entity)?yt:ot),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function Uo(e,t,n,i){let{config:a,hass:r}=e;M(e.name,t),M(e.subtitle,i),e.subtitle.hidden=!i,e.headingText.classList.toggle("has-subtitle",!!i),e.headingText.classList.toggle("inline-subtitle",!!i&&a.subtitle_position==="inline"),M(e.titleDetail,a.title_detail??""),e.titleDetail.hidden=!a.title_detail,e.glyph.hidden=!n,n&&(He(e.glyph,r,a.entity,{icon:a.icon}),Je(e.glyph,a,r,a.entity)),e.header.hidden=!t&&!i&&!n&&e.badges.hidden}function Jo(e,t,n){let{hass:i,config:a}=e;if(n){let o=He(e.artInner,i,a.entity,t);n=o?.dataset.artwork&&o.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=Z(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let s=n?e.body:e.header;return e.badges.parentNode!==s&&s.append(e.badges),!!n}function qc(e){let t=p("div","metric"),n=p("div","label",t),i=p("button","value",t),a=p("span","metric-icon",i),r=e.cls==="room-temperature"?p("span","temperature-reading",i):i,s=p("span","number",r),o=p("span","unit",r),l=p("button","detail",t),c=p("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:s,unit:o,detail:l,inline:c}}function Fc(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function Ro(e,t,n){if(n===null)return{value:"—",unit:""};let[i,a]=t.statistic_ids??[],r=!a&&!t.subtract_statistic_ids?.length&&(t.operation??"sum")==="sum"&&(t.factor??1)===1;return{value:Ve(e,n,r?i:void 0,2),unit:t.unit||""}}function Ht(e,t,n,i){let{hass:a}=t,r;n.statistics?r=Ro(a,n.statistics,ca(Vt(n.statistics),i)):r=n.state!=null?Fc(n.state,n.unit):Pe(a,n.entity,n.attribute);let s=n.unit??r.unit,o=s;if(n.cls==="room-temperature"){let d=r.text??n.state;s&&(o=typeof d=="string"&&d.startsWith(r.value)&&d.endsWith(s)?d.slice(r.value.length):" "+s),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}M(e.number,r.value),M(e.unit,o),e.unit.hidden=!o;let l=n.tap_action??(Zn(n.entity)?yt:ot);Kt(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(Zn(n.entity)?yt:ot)},l),e.value.setAttribute("aria-label",[n.label,r.value,s].filter(Boolean).join(" "));let c=Ze(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=Ro(a,n.secondary_statistics,ca(Vt(n.secondary_statistics),e.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}gt(e.detail,c.text,t.config.secondary_bold,Do),e.detail.hidden=!c.text,Kt(e.detail,t,c.entity||n.entity,{},c.entity?yt:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function pa(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),M(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(J(n.icon))),Je(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,Ht(e,t,n,null);return}let a=Vt(n.statistics),r=Vt(n.secondary_statistics);if(!a){e.request=null,Ht(e,t,n,null);return}let s=n.statistics.time_zone||i.config?.time_zone||"UTC",o=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&o.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===s);let l=e.secondaryValid?o:a.ids,c=Date.now(),d;try{d=rn(c,s)}catch{e.request=null,Ht(e,t,n,null);return}let g=JSON.stringify([i.user?.id,s,d,l]),f=i.connection||i;if((e.statisticsKey!==g||e.connection!==f)&&(e.statisticsKey=g,e.connection=f,e.changes=null,e.request=null),!t.statisticsVisible||document.hidden){Ht(e,t,n,e.changes);return}let m=Io(i,l,s,c);e.request!==m&&(e.request=m,m.then(x=>{if(!(e.request!==m||!e.el.isConnected||on.get(t.root)!==t)){if(rn(Date.now(),s)!==d){pa(e,t,e.item);return}e.changes=x,Ht(e,t,e.item,x)}})),Ht(e,t,n,e.changes)}function Oc(e){let t=[...e.rows.values()].some(i=>Vt(i.item?.statistics));if(t===!!e.refreshStatistics)return;if(!t){Go(e);return}e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!(!e.statisticsVisible||document.hidden)){for(let i of e.rows.values())i.item.statistics&&pa(i,e,i.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics);let n=new IntersectionObserver(i=>{if(e.statisticsObserver!==n)return;let{intersectionRect:a}=i.at(-1),r=a.width>0&&a.height>0;e.statisticsVisible!==r&&(e.statisticsVisible=r,e.refreshStatistics())},{threshold:Number.EPSILON});e.statisticsObserver=n,n.observe(e.card)}function Go(e){clearTimeout(e.statisticsTimer),e.statisticsObserver?.disconnect(),e.statisticsObserver=null,e.statisticsVisible=!1,e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function Xo(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function Yo(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let s=e.rows.get(r);s||e.rows.set(r,s=qc(i)),Xo(e.metrics,s.el,a),pa(s,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));Oc(e),e.metrics.hidden=t.length===0}function Ic(e,t){let n=t.type==="select";if(n)return{...ct(e.root.host),selector:n};let i=p("button","sub"),a=p("span","glyph",i),r=p("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function $c(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],s=n.name??r?.attributes.friendly_name??n.entity??"",o=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",s||"Commande"),a.title=s,e.selector){e.update(i,n.entity,s,o,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!Bo(r.state):da(n.active),c=n.type==="badge"||Ut(n,"room-status"),d=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",d),d==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let g=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&g.push(s),!c&&(n.show_state||n.attribute)&&g.push(lt(i,n.entity,n)),M(e.caption,g.join(" ")),e.caption.hidden=!g.length,e.glyph.hidden=n.show_icon===!1,He(e.glyph,i,n.entity,{icon:n.icon});let f=l&&r?.attributes?.rgb_color,m=Array.isArray(f)&&f.length===3&&f.every(Number.isFinite)?"rgb("+f.join(",")+")":void 0,x=n.color||m||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",le(x)),Je(e.glyph,{...n,color:x,show_background:!c&&n.show_background!==!1},i,n.entity);let h=t.card.classList.contains("room")&&n.entity?.startsWith("light.")&&r?.state==="on";dn(e.glyph,h&&!!m,i.themes?.darkMode,n.icon_outline_color);let b=d==="switch"?{action:"toggle"}:Zn(n.entity)?yt:ot;Kt(a,t,n.entity,n,b),o&&(a.disabled=!0),a.dataset.disabled=String(o),o&&fe(a,i,t.root.host,n.entity,{tap_action:ot,hold_action:ot,double_tap_action:ot})}function Zo(e,t,n){let i=new Set,a=new Map;for(let r of t){let s=n(r,a);if(!s)continue;let o=r.index;i.add(o);let l=e.subs.get(o),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=Ic(e,r),e.subs.set(o,l));let d=a.get(s)||0;Xo(s,l.el,d),$c(l,e,r),a.set(s,d+1)}for(let[r,s]of e.subs)i.has(r)||(s.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function Qo(e,t){let n=e.config,i=t&&(n.media_layout==="adaptive"||ua(n.media_layout)),a=t?JSON.stringify([n.entity,n.hide,i]):"",r=n.hide;n.media_layout==="tv"&&(r={...r,volume_button:!0}),n.media_layout==="amplifier"&&(r={...r,previous_button:!0,play_pause_button:!0,next_button:!0,volume_button:!e.mediaActive||r?.volume_button});let s={entity:n.entity,controls:"media",hide:r,adaptiveMedia:i,mediaActive:e.mediaActive};e.controlKey!==a&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=a,i&&!e.hasMediaStyles&&(e.style.textContent+=Wo(),e.hasMediaStyles=!0),t&&(e.nativeControls=xn(e.native,s,e.root.host))),e.nativeControls?.update(e.hass,s),t||(e.native.hidden=!0)}function ma(e,t){let n=e.config,a=t&&["aligned","adaptive"].includes(n.media_layout)&&n.media_progress===!0&&e.mediaActive?fn(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,s=t?null:Z(n.progress?.value);e.progress.hidden=!r&&s===null,e.elapsed.hidden=e.total.hidden=!r,r?(M(e.elapsed,it(r.position)),M(e.total,it(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",it(r.position)+" / "+it(r.duration))):s!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,s)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=le(n.progress?.color,"var(--accent)"),r?.ticking?e.stopPlayback??=hn(e.progress,()=>ma(e,!0)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null)}function es(e,t,n){let i=Ko(e,t,n,"room"),a=Nc(t,n),r=Math.max(1,Math.min(6,Math.round(Z(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),Jo(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,Yo(i,a.metrics);let s=Ze(n,t.secondary,t.entity);gt(i.detail,s.text,t.secondary_bold,Do),i.detail.hidden=!s.text,Kt(i.detail,i,s.entity,{},s.entity?yt:ot);let o=t.room_measures_position==="header"&&!a.illustrated&&!s.text&&!a.metrics.some(g=>g.cls==="state");i.metrics.classList.toggle("in-header",o),i.header.classList.toggle("with-metrics",o);let l=Zo(i,a.buttons,g=>g.type==="badge"||Ut(g,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(o?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(s.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,Uo(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),Qo(i,!1),ma(i,!1)}function ts(e,t,n){let i=Ko(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&t.variant==="strip"?"strip":"classic";i.card.classList.add(r),i.card.classList.toggle("room-banner",!a&&t.variant==="room_header"),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let s=t,o;if(a){let m=ua(t.media_layout),x=m||["expanded","aligned","adaptive"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(x),m&&i.card.classList.add("adaptive");let h=jc(n,t);i.mediaActive=h.active;let b=m||x==="adaptive"&&!h.active;i.card.classList.toggle("media-idle",b);let v=n.states[t.entity]?.attributes.entity_picture,w=x==="classic"||h.active&&x!=="amplifier";if(m||!w){let S=typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},E=m?t.icon||(x==="tv"?"mdi:television":"mdi:amplifier"):"mdi:speaker";s={...t,icon:E,illustration:{...S,media_artwork:w&&S?.media_artwork!==!1}}}else x==="expanded"&&(s={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}});let _=w&&s.illustration?.media_artwork===!0&&typeof v=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(v)&&!/[\x00-\x1f\x7f]/.test(v)?v:"";i.card.classList.toggle("art-tint",!!_&&x!=="adaptive"&&!m),i.card.style.setProperty("--media-image",_?"url("+JSON.stringify(_)+")":"none");let A=b?[h.title||Ie(n,t.entity),h.detail].filter(Boolean).join(" · "):h.title;o=[{entity:t.entity,state:A,secondary:b?"":h.detail,tap_action:t.value_tap_action,slot:1}]}else o=Pc(t,n);let l=!!(s.illustration||s.image);Jo(i,s,r!=="strip"&&l),i.artButton.hidden=!0,Yo(i,o);let c=Vo(t).filter(m=>Ge(n,m.visibility,m.entity)),d=a&&c.find(m=>Ut(m,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),Kt(i.artButton,i,d.entity,d,yt)):delete i.artButton.dataset.pinIndex,Zo(i,c,(m,x)=>m===d&&!i.artwork.hidden?null:m.type==="badge"?i.badges:(x.get(i.commands)||0)<3?i.commands:null);let g=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",f=!a&&r==="classic"&&t.variant!=="room_header"?t.subtitle:void 0;Uo(i,t.title||(r==="classic"?g:""),!1,f),a&&t.media_layout==="amplifier"&&t.media_short_name&&i.name.textContent?(i.shortName??=p("div","name short-name",i.headingText),M(i.shortName,t.media_short_name)):i.shortName&&(i.shortName.remove(),i.shortName=null),Qo(i,a),ma(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function Qn(e){let t=on.get(e);if(t){on.delete(e),Go(t);for(let n of t.rows.values())n.request=null;t.stopPlayback?.(),t.nativeControls?.dispose()}}function re(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Ae(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function X(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&re(i,"class",t),i}function ei(e,t){let n=X("style");n.textContent=t;let i=X("ha-card");return e.replaceChildren(n,i),i}function ti(e,t,n){let i=new Set(Ce(n));for(let s of Object.values(n.local||{})){let o=typeof s=="string"?s:s?.entity;o&&i.add(o)}let a=[...i],r=Ee(t,n,a);r?(e.badge||(e.badge=X("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),qe(e.host,t,n,a)}var ni=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en";var ns=`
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
`;var ii=new WeakMap,ga=e=>e&&!["unknown","unavailable"].includes(e.state);function Wc(e,t,n,i,a,r=a(i)){let s=Math.floor(i.getTime()/36e5)*36e5,o=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=s:a(c.date)>=r)).sort((c,d)=>c.date-d.date).slice(0,n),l=o.flatMap(c=>[Z(c.temperature),Z(c.templow)]).filter(c=>c!==null);return{records:o,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function Rc(e){let t=ei(e,ns),n=X("div","sw-canvas"),i=X("div","sw-clock"),a=X("time"),r=X("span");i.append(a,r),i.hidden=!0;let s=X("div","sw-current"),o=X("ha-icon","sw-current-icon");o.setAttribute("aria-hidden","true");let l=X("div"),c=X("div","sw-name"),d=X("div","sw-condition");l.append(c,d);let g=X("button","sw-current-temperature");g.type="button";let f=X("span"),m=X("span","sw-current-unit");g.append(f,m),s.append(o,l,g);let x=X("div","sw-current-metrics"),h=X("div","sw-toolbar"),b=X("div","sw-tabs");re(b,"role","group"),h.appendChild(b);let v=X("div","sw-forecast"),w=X("div","sw-status");re(w,"role","status");let _=X("div","sw-message"),A=X("ha-icon"),S=X("span");re(_,"role","status"),re(A,"aria-hidden","true"),_.append(A,S),_.hidden=!0;let E=X("div","sw-detail");re(E,"aria-live","polite");let C=X("span","sw-detail-title");E.appendChild(C),n.append(i,s,x,h,v,w,_,E),t.appendChild(n);let u={host:t,canvas:n,current:s,currentIcon:o,name:c,condition:d,temperature:g,temperatureValue:f,temperatureUnit:m,metrics:x,toolbar:h,tabs:b,forecast:v,status:w,detail:E,detailTitle:C,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};u.moreInfo=(j,z)=>{j.stopPropagation(),z&&ze(u.hass,e.host,z,{action:"more-info"},j.currentTarget)},g.addEventListener("click",j=>u.moreInfo(j,u.temperatureEntity)),u.stopSubscription=()=>{let j=u.subscription;j&&(j.active=!1,j.unsubscribe&&Promise.resolve(j.unsubscribe()).catch(()=>{}),u.subscription=null)},u.dispose=()=>{u.disposed=!0,u.stopSubscription(),u.connection?.removeEventListener?.("ready",u.retryForecast),clearTimeout(u.clockTimer),document.removeEventListener("visibilitychange",u.visibility),t.remove()},u.scheduleClock=()=>{if(clearTimeout(u.clockTimer),u.disposed||document.hidden)return;let j=u.layout==="strip"?6e4:36e5;u.clockTimer=setTimeout(()=>{u.render(!0),u.scheduleClock()},j-Date.now()%j+20)},u.visibility=()=>{document.hidden||u.render(!0),u.scheduleClock()},document.addEventListener("visibilitychange",u.visibility),u.retryForecast=()=>{u.phase!=="error"||u.disposed||(u.subscriptionKey=null,u.subscribe(),u.render())},u.subscribe=()=>{u.phase==="error"&&u.weather!==u.failedWeather&&(u.subscriptionKey=null);let j=[u.connection,u.entity,u.period,!!ga(u.weather),u.types.includes(u.period)];if(u.subscriptionKey&&j.every((N,L)=>N===u.subscriptionKey[L]))return;if(u.stopSubscription(),u.subscriptionKey=j,u.phase=ga(u.weather)?u.types.includes(u.period)?"loading":"unsupported":"unavailable",u.phase==="unavailable"?u.forecasts={}:u.phase==="unsupported"&&delete u.forecasts[u.period],u.phase!=="loading"||!u.connection?.subscribeMessage){u.phase==="loading"&&(u.phase="unavailable");return}let z=u.subscription={active:!0};u.connection.subscribeMessage(N=>{!z.active||u.disposed||(u.forecasts[u.period]=Array.isArray(N.forecast)?N.forecast:[],u.recordInputs=null,u.phase="ready",u.render(!0))},{type:"weather/subscribe_forecast",forecast_type:u.period,entity_id:u.entity}).then(N=>{z.active?z.unsubscribe=N:Promise.resolve(N()).catch(()=>{})}).catch(()=>{!z.active||u.disposed||(u.forecasts[u.period]=[],u.failedWeather=u.weather,u.phase="error",u.render(!0))})},u.readCurrent=j=>{let z=u.weather,N=ga(z)?j==="condition"?z.state:z.attributes?.[j]:null,L={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[j],F=z?.attributes?.[L]??(j==="humidity"?"%":"");return{value:j==="condition"?N:Z(N),unit:F,entity:u.entity}},u.date=(j,z)=>{let N="date|"+z;return u.formatters.has(N)||u.formatters.set(N,new Intl.DateTimeFormat(z==="key"?"en-CA":u.language,{timeZone:u.timeZone,...z==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:z==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(u.hass.locale?.time_format)?{hourCycle:u.hass.locale.time_format==="12"?"h12":"h23"}:{}}:z==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:z==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),u.formatters.get(N).format(j)},u.conditionName=j=>j?u.hass.localize?.("component.weather.entity_component._.state."+j)||u.labels.conditions[j]||j:u.labels.unavailable;let P={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};u.icon=(j,z)=>{re(j,"icon","mdi:"+(P[z]||"weather-cloudy")),j.style.color=["sunny","partlycloudy","clear-night"].includes(z)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(z)?"var(--sw-rain)":"var(--sw-cloud)"};let y={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return u.render=(j=!1)=>{if(u.disposed)return;let z=new Date,N=u.layout==="strip"&&u.options.message_entity?u.hass.states[u.options.message_entity]?.state?.trim():"",L=N&&N!=="unknown"&&N!=="unavailable"?N:"",F=[di(u.hass,u.entity),L,u.optionsKey,u.weather,u.language,u.numberFormat,u.timeZone,u.hass.locale?.time_format,u.hass.config?.unit_system?.temperature,u.forecasts[u.period],u.period,u.phase,u.selected,Math.floor(z.getTime()/36e5)];if(!j&&u.inputs&&F.length===u.inputs.length&&F.every((O,V)=>O===u.inputs[V]))return;if(u.inputs=F,n.classList.toggle("message-slot",u.layout==="strip"&&!!u.options.message_entity),_.hidden=!L,Ae(S,L),L){_.title=L;let V=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(L)?"mdi:cake-variant-outline":"mdi:message-text-outline";A.icon!==V&&(A.icon=V)}i.hidden=u.layout!=="strip",i.hidden||(Ae(a,u.date(z,"hour")),a.dateTime=z.toISOString(),Ae(r,u.date(z,"shortdate")));let W=u.layout!=="strip"&&(u.options.show_current??u.layout==="summary");if(u.current.hidden=!W,n.style.height=u.layout==="strip"&&Number.isFinite(u.options.strip_height)?u.options.strip_height+"px":"",re(n,"data-layout",u.layout),re(n,"aria-label",u.options.name||u.configName||u.labels.weather),W){let O=u.readCurrent("temperature"),V=u.readCurrent("condition");Ae(u.name,u.options.name||u.configName||u.weather?.attributes?.friendly_name||u.labels.weather),Ae(u.condition,u.conditionName(V.value)),u.icon(u.currentIcon,V.value),Ae(u.temperatureValue,O.value===null?"—":Ve(u.hass,O.value,O.entity)),Ae(u.temperatureUnit,O.value===null?"":O.unit),u.temperatureEntity=O.entity,re(u.temperature,"aria-label",u.labels.temperature+" · "+u.temperatureValue.textContent+" "+u.temperatureUnit.textContent)}let pe=new Set(["humidity","wind_speed"]),K=[...pe].join("|");Object.entries(u.metricNodes).forEach(([O,V])=>{V.el.hidden=!W||!pe.has(O)});for(let O of pe){let V=u.metricNodes[O];if(!V){let de=X("button","sw-metric");de.type="button";let se=X("ha-icon");re(se,"icon","mdi:"+y[O]),re(se,"aria-hidden","true");let ne=X("span");de.append(se,ne),u.metrics.appendChild(de),V=u.metricNodes[O]={el:de,value:ne},de.addEventListener("click",we=>u.moreInfo(we,V.entity))}let H=u.readCurrent(O);V.el.hidden=!W||H.value===null,V.entity=H.entity,Ae(V.value,typeof H.value=="string"?H.value:(H.value===null?"—":Ve(u.hass,H.value,H.entity))+(H.value===null||!H.unit?"":" "+H.unit)),re(V.el,"aria-label",u.labels[O]+" · "+V.value.textContent),re(V.el,"title",u.labels[O]),u.metricOrder!==K&&u.metrics.appendChild(V.el)}u.metricOrder=K,u.metrics.hidden=!W||!Object.values(u.metricNodes).some(O=>!O.el.hidden);for(let[O,V]of Object.entries(u.tabNodes))V.hidden=u.layout!=="summary"||!u.types.includes(O);for(let O of u.types){if(!u.tabNodes[O]){let H=X("button","sw-tab");H.type="button",u.tabs.appendChild(H),u.tabNodes[O]=H,H.addEventListener("click",de=>{de.stopPropagation(),u.period!==O&&(u.period=O,u.selected=0,u.selectedDate=null,u.subscribe(),u.render(!0))})}let V=u.tabNodes[O];Ae(V,u.labels[O]),re(V,"aria-pressed",u.period===O),V.hidden=u.layout!=="summary"}u.tabs.hidden=u.layout!=="summary"||u.types.length<2,u.toolbar.hidden=u.tabs.hidden,re(u.tabs,"aria-label",u.labels.forecast);let I=u.weather?.attributes?.temperature_unit||u.hass.config?.unit_system?.temperature||"",q=u.date(z,"key"),ee=L?Math.min(u.count,2):u.count,ae=[u.forecasts[u.period],u.period,u.timeZone,ee,Math.floor(z.getTime()/36e5),["loading","ready"].includes(u.phase)];if(!u.recordInputs||ae.some((O,V)=>O!==u.recordInputs[V])){let O=ae[5]?u.forecasts[u.period]||[]:[];u.recordCache=Wc(O,u.period,ee,z,V=>u.date(V,"key"),q),u.recordInputs=ae}let{records:Q,minimum:he,maximum:ce}=u.recordCache;if(u.selectedDate){let O=Q.findIndex(V=>V.datetime===u.selectedDate);u.selected=O<0?0:O}u.selected=Math.min(u.selected,Math.max(0,Q.length-1)),u.selectedDate=Q[u.selected]?.datetime||null,u.records=Q;let te=ce-he;if(Q.forEach((O,V)=>{let H=u.entries[V];if(!H){let _e=X("button","sw-entry");_e.type="button";let U=X("span","sw-entry-label"),k=X("ha-icon","sw-entry-icon");re(k,"aria-hidden","true");let T=X("span","sw-high"),R=X("span","sw-low"),$=X("span","sw-range"),D=X("span","sw-range-fill"),Y=X("span","sw-range-point");re($,"aria-hidden","true"),$.append(D,Y),_e.append(U,k,T,R,$),u.forecast.appendChild(_e),H=u.entries[V]={el:_e,label:U,icon:k,high:T,low:R,range:$,fill:D,point:Y},_e.addEventListener("click",ue=>{ue.stopPropagation(),u.selected=V,u.selectedDate=u.records[V]?.datetime,u.render(!0),u.layout==="strip"&&u.moreInfo(ue,u.entity)})}let de=Z(O.temperature),se=Z(O.templow),ne=u.date(O.date,"key")===q?u.labels.today:u.date(O.date,"day"),we=u.period==="hourly"?u.date(O.date,"hour"):ne+(u.period==="twice_daily"?`
`+(O.is_daytime===!1?u.labels.night:u.labels.day):"");Ae(H.label,we),u.icon(H.icon,O.condition),Ae(H.high,de===null?"—":Ve(u.hass,de,u.entity)+"°"),Ae(H.low,u.period==="hourly"?"":se===null?"—":Ve(u.hass,se,u.entity)+"°"),H.low.hidden=u.period==="hourly"&&u.layout!=="ranges",H.el.hidden=!1;let me=de!==null&&se!==null&&de!==se;H.fill.hidden=!me,H.point.hidden=me||de===null,H.fill.style.left=(Math.min(de??0,se??0)-he)/te*100+"%",H.fill.style.width=Math.abs((de??0)-(se??0))/te*100+"%",H.point.style.left=((de??0)-he)/te*100+"%",re(H.el,"aria-pressed",V===u.selected),re(H.el,"aria-label",u.date(O.date,"full")+(u.period==="hourly"?" "+u.date(O.date,"hour"):u.period==="twice_daily"?" "+(O.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(O.condition)+" · "+u.labels.maximum+" "+H.high.textContent+(u.period==="hourly"?"":" · "+u.labels.minimum+" "+H.low.textContent)+" "+I)}),u.entries.slice(Q.length).forEach(O=>{O.el.hidden=!0}),u.forecast.hidden=!Q.length,u.status.hidden=!!Q.length,Ae(u.status,u.labels[u.phase]||u.labels.empty),u.detail.hidden=u.layout==="strip"||u.options.show_details===!1||!Q.length,Q.length){let O=Q[u.selected];Ae(u.detailTitle,(u.period==="hourly"?u.date(O.date,"hour"):u.date(O.date,"full"))+(u.period==="twice_daily"?" · "+(O.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(O.condition));let V={precipitation_probability:{icon:"water-outline",unit:"%",name:u.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:u.weather?.attributes?.precipitation_unit||"",name:u.labels.precipitation},wind_speed:{icon:"weather-windy",unit:u.weather?.attributes?.wind_speed_unit||"",name:u.labels.wind_speed}};for(let[H,de]of Object.entries(V)){let se=u.detailNodes[H];if(!se){let we=X("span","sw-detail-metric"),me=X("ha-icon"),_e=X("span");re(me,"icon","mdi:"+de.icon),re(me,"aria-hidden","true"),we.append(me,_e),E.appendChild(we),se=u.detailNodes[H]={el:we,value:_e}}let ne=Z(O[H]);se.el.hidden=ne===null,Ae(se.value,(ne===null?"—":Ve(u.hass,O[H]))+(ne===null||!de.unit?"":" "+de.unit)),re(se.el,"aria-label",de.name+" · "+se.value.textContent),re(se.el,"title",de.name)}}},u}function is(e){ii.get(e)?.dispose(),ii.delete(e)}function as(e,t,n){let i=ii.get(e),a=!i;i||(i=Rc(e),ii.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,Z(i.options.count)??(i.layout==="strip"?3:6))));let s=ni(n),o=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[s,o,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=s,i.numberFormat=o,i.timeZone=l;let d=s.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let g=i.options.entity||t.entity,f=n.connection;(i.entity!==g||i.connection!==f)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=g,i.connection=f,i.period=null,f?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[g];let m=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,x])=>m&x).map(([x])=>x),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),ti(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var rs=`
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

`;var ai=new WeakMap;function Dc(e,t){let n=Z(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function os(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=Z(a.lu??a.lc),s=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(s)&&(n.length&&n[n.length-1].time>s&&(i=!1),n.push({time:s,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function Bc(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:s=null,calmThreshold:o=0}){let l=os(e?.[i],E=>Dc(E,r)),c=a?os(e?.[a],Z):[],d=Array(16).fill(0),g=Array.from({length:16},()=>Array(4).fill(0)),f=Array(16).fill(0),m=Array(16).fill(null),x=0,h=0,b=t,v=null,w=null,_=0,A=0;for(;b<n;){for(;x<l.length&&l[x].time<=b;)v=l[x++].value;for(;h<c.length&&c[h].time<=b;)w=c[h++].value;let E=Math.min(n,l[x]?.time??n,c[h]?.time??n),C=E-b;if(!a||w!==null&&w>=0){if(a&&w<=o)_+=C;else if(v!==null){let u=Math.round(v/22.5)%16;if(d[u]+=C,A+=C,a&&C>0&&(f[u]+=w*C,m[u]=Math.max(m[u]??w,w),s!==null)){let P=w*s;g[u][P<5?0:P<10?1:P<20?2:3]+=C}}}b=E}let S=A?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:g,speedTotals:f,speedMaxima:m,wind:A,calm:_,covered:A+_,dominant:S,start:t,end:n}}function Vc(e){let t=ei(e,rs),n=X("div","swr-card"),i=X("div","swr-toolbar"),a=X("div","swr-tabs");re(a,"role","group"),i.append(a);let r=X("div","swr-chart"),s=X("svg","swr-svg",!0);re(s,"viewBox","0 0 320 320"),re(s,"role","group");for(let z of[39,79,118]){let N=X("circle","swr-grid",!0);re(N,"cx",160),re(N,"cy",160),re(N,"r",z),s.append(N)}let o=X("path","swr-grid",!0);re(o,"d","M 160 42 V 278 M 42 160 H 278"),s.append(o);let l=Array.from({length:16},()=>Array.from({length:4},(z,N)=>{let L=X("path","swr-band swr-band-"+N,!0);return re(L,"aria-hidden",!0),s.append(L),L})),c=Array.from({length:16},()=>{let z=X("path","swr-sector",!0);return re(z,"role","button"),s.append(z),z}),d=[[160,22],[298,160],[160,298],[22,160]].map(([z,N])=>{let L=X("text","swr-cardinal",!0);return re(L,"x",z),re(L,"y",N),s.append(L),L}),g=X("div","swr-tooltip");re(g,"role","status"),g.hidden=!0,r.append(s,g);let f=X("div","swr-legend");re(f,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((z,N)=>{let L=X("div","swr-legend-item"),F=X("span","swr-swatch swr-band-"+N),W=X("span");return re(F,"aria-hidden",!0),Ae(W,z),L.append(F,W),f.append(L),W}),x=X("div","swr-legend-unit");Ae(x,"km/h"),f.append(x);let h=X("div","swr-status");re(h,"role","status");let b=X("div","swr-footer"),v=X("div"),w=X("div","swr-frequency"),_=X("div","swr-calm"),A=X("div","swr-label"),S=X("div","swr-value");v.append(A,S);let E=X("div","swr-label"),C=X("div","swr-value");w.append(E,C);let u=X("div","swr-label"),P=X("div","swr-value");_.append(u,P),b.append(v,w,_),n.append(i,r,f,h,b),t.append(n);let y={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:s,sectors:c,bands:l,cardinals:d,tooltip:g,legend:f,legendLabels:m,status:h,footer:b,dominantLabel:A,dominantValue:S,frequencyLabel:E,frequencyValue:C,calm:_,calmLabel:u,calmValue:P,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};y.clearTimer=()=>{clearTimeout(y.timer),y.timer=null},y.active=()=>!y.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let j=y.active();return y.resize=new ResizeObserver(()=>{let z=y.active();j!==z&&(j=z,z?y.load():y.clearTimer())}),y.resize.observe(t),y.schedule=()=>{if(y.clearTimer(),y.active()&&y.directionEntity&&typeof y.hass.callWS=="function"){let z=y.cache.get(y.period),N=y.retryAt||(z?.loadedAt||Date.now())+y.refresh*1e3,L=y.inFlight?y.refresh*1e3:Math.max(1e3,N-Date.now());y.timer=setTimeout(()=>{y.active()&&y.load()},L)}},y.dispose=()=>{y.disposed=!0,y.generation++,y.clearTimer(),y.cache.clear(),y.resize.disconnect(),y.connection?.removeEventListener?.("ready",y.retryHistory),document.removeEventListener("visibilitychange",y.visibility),t.remove()},y.retryHistory=()=>{y.phase!=="error"||y.disposed||(y.retryAt=0,y.load())},y.visibility=()=>{document.hidden?y.clearTimer():y.active()&&y.load()},document.addEventListener("visibilitychange",y.visibility),n.addEventListener("click",z=>{z.stopPropagation()}),r.addEventListener("click",z=>{c.includes(z.target)||(y.selected=null,y.hovered=null,y.render())}),c.forEach((z,N)=>{let L=()=>{y.hovered=null,y.selected=y.selected===N?null:N,y.render()};z.addEventListener("pointerenter",F=>{F.pointerType!=="touch"&&(y.hovered=N,y.render())}),z.addEventListener("pointerleave",()=>{y.hovered=null,y.render()}),z.addEventListener("click",F=>{F.stopPropagation(),L()}),z.addEventListener("keydown",F=>{F.key==="Enter"||F.key===" "?(F.preventDefault(),F.stopPropagation(),L()):F.key==="Escape"&&(y.selected=null,y.hovered=null,y.render())})}),y.load=async()=>{if(y.clearTimer(),!y.active())return;if(!y.directionEntity||typeof y.hass.callWS!="function"){y.phase="configuration",y.render();return}let z=y.period,N=y.cache.get(z);if(N&&Date.now()-N.loadedAt<y.refresh*1e3){y.phase="ready",y.render(),y.schedule();return}if(y.retryAt>Date.now()){y.render(),y.schedule();return}if(y.inFlight){y.schedule();return}let L=++y.generation,F=Date.now(),W=F-z*36e5;y.inFlight=!0,y.phase=N?"ready":"loading",y.render();try{let pe=await y.hass.callWS({type:"history/history_during_period",start_time:new Date(W).toISOString(),end_time:new Date(F).toISOString(),entity_ids:[...new Set([y.directionEntity,y.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(y.disposed||L!==y.generation)return;y.cache.set(z,{data:Bc(pe,W,F,y),loadedAt:Date.now()}),y.retryAt=0,y.phase="ready"}catch{if(y.disposed||L!==y.generation)return;y.phase="error",y.retryAt=Date.now()+y.refresh*1e3}finally{!y.disposed&&L===y.generation&&(y.inFlight=!1,y.render(),y.schedule())}},y.format=z=>y.number.format(z),y.duration=(z,N=!1)=>{let L=Math.round(z/6e4);return L<60?y.format(L)+" min":y.format(Math.floor(L/60))+" h"+(L%60?" "+(N?y.format(L%60).padStart(2,y.format(0)):y.format(L%60)+" min"):"")},y.sectorPath=(z,N,L=6)=>{let F=(K,I)=>{let q=(I-90)*Math.PI/180;return[160+K*Math.cos(q),160+K*Math.sin(q)].map(ee=>ee.toFixed(2)).join(" ")},W=z*22.5-9.5,pe=z*22.5+9.5;return"M "+F(L,W)+" L "+F(N,W)+" A "+N.toFixed(2)+" "+N.toFixed(2)+" 0 0 1 "+F(N,pe)+" L "+F(L,pe)+" A "+L.toFixed(2)+" "+L.toFixed(2)+" 0 0 0 "+F(L,W)+" Z"},y.render=()=>{if(y.disposed)return;let z=[y.phase,y.period,y.cache.get(y.period)?.loadedAt,y.selected,y.hovered,y.formatKey,y.inFlight,y.showPeriodButtons].join("|");if(y.renderKey===z)return;y.renderKey=z,i.hidden=!y.showPeriodButtons,Ae(A,y.labels.dominant),Ae(E,y.labels.frequency),Ae(u,y.labels.calmShort),_.hidden=!y.speedEntity,re(b,"data-has-calm",!!y.speedEntity),re(a,"aria-label",y.labels.period),re(s,"aria-label",y.labels.rose),[1,24,168].forEach((K,I)=>{let q=y.tabNodes[I];q||(q=X("button","swr-tab"),q.type="button",a.append(q),y.tabNodes[I]=q,q.addEventListener("click",ee=>{ee.stopPropagation(),y.period!==K&&(y.period=K,y.selected=null,y.hovered=null,y.generation++,y.inFlight=!1,y.retryAt=0,y.load())})),Ae(q,y.labels.tabs[I]),re(q,"aria-pressed",y.period===K)}),d.forEach((K,I)=>Ae(K,y.labels.cardinals[I]));let N=y.cache.get(y.period),L=N?.data,F=y.phase==="ready"&&L?.wind>0;r.hidden=!F,h.hidden=F,g.hidden=!0;let W=F&&y.speedEntity&&y.speedFactor!==null;if(f.hidden=!W,re(s,"data-speed-bands",!!W),re(f,"aria-label",y.labels.speedBands),re(n,"aria-busy",!!y.inFlight),Ae(h,y.phase==="ready"?L?.calm>0?y.labels.calm:y.labels.empty:y.labels[y.phase]||y.labels.loading),Ae(S,F?y.labels.directions[L.dominant]:y.phase==="ready"&&L?.calm>0?y.labels.calmShort:"—"),Ae(C,F?y.format(L.bins[L.dominant]/L.wind*100)+" %":"—"),Ae(P,y.speedEntity&&y.phase==="ready"&&L?.covered>0?y.duration(L.calm,!0):"—"),re(b,"title",L&&y.phase==="ready"?y.labels.coverage+" "+y.duration(L.covered)+" / "+y.duration(L.end-L.start)+(y.speedEntity?" · "+y.labels.calmShort+" "+(L.covered>0?y.duration(L.calm):"—"):""):""),re(b,"aria-description",b.getAttribute("title")),!F)return;let pe=y.formatKey+"|"+y.speedUnit+"|"+!!W;if(y.chartData!==L||y.chartKey!==pe){y.chartData=L,y.chartKey=pe;let K=Math.max(...L.bins);y.sectorDetails=c.map((I,q)=>{let ee=L.bins[q],ae=ee/L.wind*100,Q=y.labels.directions[q]+" · "+y.format(ae)+" %",he=y.speedEntity&&ee?`
`+y.labels.mean+" : "+y.format(L.speedTotals[q]/ee)+(y.speedUnit?" "+y.speedUnit:"")+`
`+y.labels.maximum+" : "+y.format(L.speedMaxima[q])+(y.speedUnit?" "+y.speedUnit:""):"",ce=Q+" · "+y.duration(ee)+he,te=0,O=V=>Math.sqrt(36+13888*V/K);return l[q].forEach((V,H)=>{let de=W?L.speedBins[q][H]:0;re(V,"d",de?y.sectorPath(q,O(te+de),O(te)):""),te+=de}),re(I,"d",ee?y.sectorPath(q,Math.sqrt(36+13888*ee/K)):""),re(I,"tabindex",ee?0:-1),re(I,"aria-hidden",!ee),re(I,"aria-label",ce),he?Q+`
`+y.labels.duration+" : "+y.duration(ee)+he:ce})}c.forEach((K,I)=>{re(K,"aria-pressed",y.selected===I),(y.hovered??y.selected)===I&&L.bins[I]&&(Ae(g,y.sectorDetails[I]),g.hidden=!1)})},y}function ss(e){ai.get(e)?.dispose(),ai.delete(e)}function ls(e,t,n){let i=ai.get(e);i||(i=Vc(e),ai.set(e,i)),i.hass=n;let a=t,r=t.entity,s=a.speed_entity||null,o=String(n.states[s]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[o.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,d=a.show_period_buttons!==!1,g=[r,s,o].join("|"),f=i.connection!==n.connection;f&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==g||f)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=g,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=s,i.speedUnit=o,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let m=ni(n),x=m.toLowerCase().startsWith("fr"),h=n.locale?.number_format,b=m+"|"+h;i.formatKey!==b&&(i.number=Oe(n,1),i.formatKey=b),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let v=g+"|"+c;i.active()?i.loadKey!==v||!i.timer&&!i.inFlight?(i.loadKey=v,i.load()):i.render():i.clearTimer(),ti(i,n,t)}var cs=`:host {display:block; min-width:0}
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
`;var ri=[1,2,3,4,5,6],Hc=0;function xe(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function sn(e,t){e.textContent!==t&&(e.textContent=t)}function Ne(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&xe(i,"class",t),i}var fa=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function ds(e,t,n){let i=n/(fa(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function Kc(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,fa(t,a)*.78,fa(a,n)*.56),s=ds(a,t,r),o=ds(a,n,r);i+=` L${s.join(" ")} Q${a.join(" ")} ${o.join(" ")}`}return`${i} L${n.join(" ")}`}function Uc(e,t){let n=Ne("g","sf-edge",!0),i=Ne("defs",void 0,!0),a=Ne("linearGradient",void 0,!0);xe(a,"id",t+"-light");for(let[c,d]of[["0%","0"],["66%",".88"],["100%","1"]]){let g=Ne("stop","sf-reflection-color",!0);xe(g,"offset",c),xe(g,"stop-opacity",d),a.appendChild(g)}let r=Ne("mask",void 0,!0);xe(r,"id",t+"-mask"),xe(r,"maskUnits","userSpaceOnUse");for(let[c,d]of[["x",0],["y",0],["width","100%"],["height","100%"]])xe(r,c,d);let s=Ne("path","sf-mask-stroke",!0);r.appendChild(s),i.append(a,r);let o=Ne("path","sf-line",!0),l=Ne("g","sf-reflections",!0);return xe(l,"mask",`url(#${t}-mask)`),n.append(i,o,l),e.appendChild(n),{group:n,line:o,maskStroke:s,pulses:l,gradient:t+"-light",particles:[]}}function us(e){let t=Ne("style");t.textContent=cs;let n=Ne("ha-card"),i=Ne("div","sf-canvas");xe(i,"role","group");let a=Ne("svg","sf-wires",!0);xe(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},s="signature-flow-"+ ++Hc,o=f=>{f.key==="Tab"&&xe(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",o,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",d=f=>{let m=(f.animation?.currentTime??0)%1e3/1e3;return f.motionDirection<0?1-m:m},g=(f,m)=>{f.animation.currentTime=Math.min((f.motionDirection<0?1-m:m)*1e3,999.9999)};r.updateMotion=f=>{let m=!!(f.direction&&!f.hidden&&f.length&&f.speed),x=r.motionPreference?.matches;if(!m||x){f.particles.forEach(S=>{xe(S.flow,"display","none"),x?(S.animation?.cancel(),S.animation=null):S.animation&&S.animation.playState!=="paused"&&S.animation.pause()});return}if(!c||document.hidden){for(let{animation:S}of f.particles)S&&S.playState!=="paused"&&S.pause();return}let h=Math.min(24,Math.max(8,f.length*.6)),b=Math.min(f.demand,Math.max(1,Math.floor(f.length/(h+12)))),v=f.count!==b||f.spacedLength!==f.length,w=f.particles[0]?.animation?d(f.particles[0]):0;for(;f.particles.length<b;){let S=Ne("g","sf-flow",!0),E=Ne("rect","sf-reflection",!0);xe(E,"fill",`url(#${f.gradient})`),xe(E,"y",-2.7),xe(E,"height",5.4),xe(E,"rx",2.7),S.appendChild(E),S.style.setProperty("offset-path",f.motion),f.pulses.appendChild(S),f.particles.push({flow:S,reflection:E})}let _=f.direction<0?"reverse":"normal",A=f.speed/f.length;f.particles.forEach((S,E)=>{if(xe(S.flow,"display",E<b?"inline":"none"),E>=b){S.animation&&S.animation.playState!=="paused"&&S.animation.pause();return}xe(S.reflection,"width",h),xe(S.reflection,"x",2.7-h);let C=v||!S.animation?(w+E/b)%1:d(S);S.animation?(S.motionDirection!==f.direction||v)&&(S.motionDirection!==f.direction&&S.animation.effect.updateTiming({direction:_}),S.motionDirection=f.direction,g(S,C)):(S.animation=S.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:_}),S.motionDirection=f.direction,S.rate=null,g(S,C)),S.rate!==A&&(S.animation.updatePlaybackRate(A),S.rate=A),S.animation.playState==="paused"&&S.animation.play()}),f.count=b,f.spacedLength=f.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=f=>{typeof requestAnimationFrame=="function"&&((f===void 0?ri:[f]).forEach(m=>r.fitTargets.add(m)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let m=[...r.fitTargets].filter(b=>!r.nodes[b].el.hidden),x=m.map(b=>r.nodes[b]);r.fitTargets.clear(),x.forEach(b=>{b.number.style.fontSize=""});let h=x.map(b=>{let v=b.number.getBoundingClientRect().width,w=b.value.parentElement.getBoundingClientRect().width-b.unit.getBoundingClientRect().width-2;return v>w&&w>0?parseFloat(getComputedStyle(b.value).fontSize)*w/v:null});x.forEach((b,v)=>{h[v]!==null&&(b.number.style.fontSize=h[v]+"px")}),r.updateLeftConnections(m)})))},r.updateLeftConnections=(f=[1,2,3])=>{if(!r.center)return;let m=f.filter(w=>[1,2,3].includes(w)&&!r.edges[w].hidden&&(w===2||i.classList.contains("sf-narrow")));if(!m.length)return;let{x,y:h}=r.center,b=i.getBoundingClientRect().left;m.map(w=>{let _=r.nodes[w],A=w===2?h:r.center[w],S=(_.unit.textContent?_.unit:_.number).getBoundingClientRect().right,E=Math.min(x-10,S-b+12);return[w,w===2?[[E,h],[x,h]]:[[E,A],[x,A],[x,h]]]}).forEach(([w,_])=>r.route(w,_))},r.draw=()=>{let f=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",f);let m=i.getBoundingClientRect();if(!m.width||!m.height)return;let x=m.width-(f?8:0);i.classList.toggle("sf-narrow",x<460),i.classList.toggle("sf-small",x<352);let h=C=>{let u=r.nodes[C].el.getBoundingClientRect();return{left:u.left-m.left,right:u.right-m.left,top:u.top-m.top,bottom:u.bottom-m.top,cx:(u.left+u.right)/2-m.left,cy:(u.top+u.bottom)/2-m.top}},b=h(1),v=h(3),w=h(5),_=m.width/2,A=m.height*r.middlePosition/100;r.center={x:_,y:A,1:b.cy,3:v.cy},xe(a,"viewBox","0 0 "+m.width+" "+m.height);let S=r.route=(C,u)=>{let P=r.edges[C],y=Kc(u);if(P.line.getAttribute("d")===y)return;let j=P.length&&P.points?.length===u.length&&P.points.slice(1).every((F,W)=>F[0]===u[W+1][0]&&F[1]===u[W+1][1]),z=P.particles[0],N=j&&z?.animation?(1-d(z))*P.length:null;xe(P.line,"d",y),xe(P.maskStroke,"d",y);let L='path("'+y+'")';P.motion=L,P.particles.forEach(F=>F.flow.style.setProperty("offset-path",L)),P.length=P.line.getTotalLength(),P.points=u,N!==null&&P.length&&g(z,Math.max(0,Math.min(1,1-N/P.length))),r.updateMotion(P)},E=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!E&&S(1,[[_,b.bottom],[_,A]]),r.updateLeftConnections(),r.edges[5].hidden||S(5,[[_,A],[w.left,A]]),!r.edges[3].hidden&&!E&&S(3,[[_,v.top],[_,A]]);for(let C of[4,6]){if(r.edges[C].hidden)continue;let u=h(C);if(C===4){let P=r.nodes[C],y=Math.max(0,P.label.getBoundingClientRect().top-m.top-u.top),j=Math.max(P.number.getBoundingClientRect().bottom,P.unit.textContent.trim()?P.unit.getBoundingClientRect().bottom:-1/0,P.secondary.textContent.trim()?P.secondary.getBoundingClientRect().bottom:-1/0)-m.top,z=Math.max(0,u.bottom-j-y);S(C,[[u.cx,u.bottom-z],[u.cx,w.top-z]])}else S(C,[[u.cx,u.top],[u.cx,w.bottom]])}r.fitValues(),xe(r.junction,"cx",_),xe(r.junction,"cy",A)};for(let f of ri){let m=Ne("div","sf-node sf-slot-"+f),x=Ne("span","sf-icon"),h=Ne("ha-icon");h.setAttribute("aria-hidden","true"),x.appendChild(h),x.appendChild(Ne("ha-ripple"));let b=Ne("span","sf-content"),v=Ne("span","sf-label"),w=Ne("span","sf-value"),_=Ne("span"),A=Ne("span","sf-unit");w.append(_,A);let S=Ne("span","sf-secondary");for(let E of[m,w,S])E.dataset.pinIndex=String(f);b.append(v,w,S),m.append(x,b),i.appendChild(m),r.nodes[f]={el:m,icon:h,label:v,value:w,number:_,unit:A,secondary:S,iconBox:x},r.edges[f]=Uc(a,s+"-"+f)}return r.junction=Ne("circle","sf-junction",!0),xe(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(f=>{let{intersectionRect:m}=f.at(-1),x=m.width>0&&m.height>0;c!==x&&(c=x,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",o,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(f=>f.particles.forEach(m=>m.animation?.cancel()))},r}var ba=(e,t,n)=>Math.min(n,Math.max(t,e)),oi=new WeakMap,gs=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function Jc(e,t){if(typeof e!="string")return;if(gs.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function ps(e,t,n,i,a){let r=n[i],s=Jc(r,a),o=s&&e.states?.[s],l=typeof r=="string"&&gs.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,d,g="";if(l){let f=Z(o?.state),m=f===null?null:Z(f*(Z(i==="primary"?t.primary_scale:1)??1));if(m!==null)d=m===f?Pe(e,s).value:Ve(e,m,s),g=String(c??o.attributes?.unit_of_measurement??"");else{let x=!o||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(o.state),h=(e.locale?.language||e.language||"").startsWith("fr");d=x?i==="primary"?"—":h?"Indisponible":"Unavailable":o.state}}else{let f=t[i];d=String((f&&typeof f=="object"?f.text:f)??"").trim(),d?g=String(c??""):i==="primary"&&(d="—")}return{entity:s,state:o,direct:l,value:d,unit:g}}function Gc(e,t,n,i){let a=n.direct?n.state:void 0,r=Z(a?.state),s=Z(e.primary_scale)??1,o=r===null?null:Z(r*s*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,Z(e.deadband)??0),d=e.animate===!1||o===null||Math.abs(o)<=c?0:Math.sign(o),g=(A,S)=>Z(e.animation?.[A])??Z(t.animation?.[A])??S,f=ba(Math.floor(g("max_arrows",5)),1,12),m=Math.max(1,g("reference",1e4)),x=l==="kW"?1e3:l==="MW"?1e6:1,h=Math.min(1,Math.abs(o??0)*x/m),b=1+(f-1)*h,v=i===void 0||Math.abs(b-i)>.6?Math.round(b):i,w=Math.max(1,g("speed",24)),_=d?Math.round(w*(1+1.6*Math.sqrt(h))):w;return{direction:d,demand:ba(v,1,f),speed:_}}function ha(e,t,n,i,a,r){let s=i?{action:"more-info"}:{action:"none"},o={tap_action:a[r+"tap_action"]??s,hold_action:a[r+"hold_action"]??s,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};fe(e,t,n,i,o);let l=Object.values(o).some(c=>(c?.action??c)!=="none");return xe(e,"aria-disabled",!l),xe(e,"tabindex",(o.tap_action.action??o.tap_action)==="none"?-1:0),l}function ms(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:mn(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&Ee(t,n,i),e.badge&&e.iconBox.append(e.badge))}function fs(e,t,n,i=t){let a=oi.get(e);(!a||a.host.parentNode!==e)&&(xa(e),a=us(e),oi.set(e,a));let r=a.hass,s=a.config===t&&a.original===i&&r&&r.language===n.language&&_t(r,n)&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let o=t.slots||{},l=h=>!!(o[h]&&o[h].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),g=l(3)||l(6),f=d===g?50:d?75:25,m=ba(Z(t.height)??310,280,600),x=!a.drawn||f!==a.middlePosition||m!==a.height;a.middlePosition=f,a.height=m,a.host.style.setProperty("--sf-full-height",m+"px"),xe(a.host,"data-sf-rows",1+Number(d)+Number(g)),a.canvas.style.setProperty("--sf-middle-position",f+"%"),xe(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let h of ri){let b=a.nodes[h],v=a.edges[h],w=o[h]||{},_=i.slots?.[h]||w,A=!l(h),S=A||[4,6].includes(h)&&!l(5);if((b.el.hidden!==A||v.hidden!==S)&&(x=!0),b.el.hidden=A,v.hidden=S,xe(v.group,"display",S?"none":"inline"),A){v.wasHidden=!0,a.updateMotion(v);continue}if(s&&b.sourceIds&&b.sourceIds.every((W,pe)=>n.states?.[W]===b.sourceStates[pe])){ms(b,n,t,b.sourceIds);continue}let E=ps(n,w,_,"primary",t.entity),C=ps(n,w,_,"secondary",t.entity),u=C.value+(C.unit?" "+C.unit:""),P=String(w.name??E.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+h),y=le(w.color,"var(--secondary-text-color, #676767)"),j=w.icon||E.state?.attributes?.icon||"mdi:flash",z=Gc(w,t,E,v.demand),N=v.wasHidden!==S||v.direction!==z.direction||v.speed!==z.speed||v.demand!==z.demand;Object.assign(v,z,{wasHidden:S}),b.el.style.getPropertyValue("--sf-color")!==y&&(b.el.style.setProperty("--sf-color",y),v.group.style.setProperty("--sf-color",y)),(b.number.textContent!==E.value||b.unit.textContent!==(E.unit?" "+E.unit:""))&&a.fitValues(h),h===4&&b.secondary.textContent!==u&&(x=!0),sn(b.label,P),sn(b.number,E.value),sn(b.unit,E.unit?" "+E.unit:""),sn(b.secondary,u),xe(b.secondary,"title",u),xe(b.icon,"icon",j),xe(v.group,"data-direction",z.direction),N&&a.updateMotion(v);let L=[...new Set([E.entity,C.entity].filter(Boolean))];b.sourceIds=L,b.sourceStates=L.map(W=>n.states?.[W]),ms(b,n,t,L),xe(b.el,"aria-label",[P,E.value+(E.unit?" "+E.unit:""),u].filter(Boolean).join(" · ")),xe(b.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+P),ha(b.el,n,e.host,E.entity,w,""),ha(b.value,n,e.host,E.entity,w,"primary_");let F=ha(b.secondary,n,e.host,C.entity,w,"secondary_");b.secondary.classList.toggle("sf-detail",!!u&&F),u||xe(b.secondary,"tabindex",-1)}qe(a.host,n,t,Ce(i)),xe(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),x&&a.draw(),a.drawn=!0}function xa(e){oi.get(e)?.dispose(),oi.delete(e)}var Jt=new WeakMap,si={action:"more-info"},hs=wn+Mt+`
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
`;function ln(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function li(e){let t=Jt.get(e);t&&(Jt.delete(e),t.delegated&&Sn(e))}function Xc(e,t){let n=Jt.get(e);if(n&&n.kind===t)return n;li(e);let i=p("style");i.textContent=hs;let a=p("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},Jt.set(e,n),n}function Yc(e,t,n){let i=Ce(t);e.badge??=p("span","badge-slot",e.card);let a=Ee(n,t,i);e.badge.replaceChildren(...a?[a]:[]),qe(e.card,n,t,i)}function Zc(e,t,n){let i=Jt.get(e);if(i?.kind!=="animation"&&(li(e),i={kind:"animation",delegated:!0,root:e},Jt.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,s)=>{i.animations[s]&&(a[s]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=ys(n,t)),zn(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=p("style","",e),i.style.textContent=hs),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let s=e.querySelector('[data-pin-index="'+(r+1)+'"]');s&&(s.setAttribute("aria-checked",String(a==="hue-animation-stop")),s.disabled=a==="hue-animation-disabled")})}function bs(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&!!n?.states?.[e.selection_entity]&&n.states[e.selection_entity].state===(e.name??t?.attributes?.friendly_name)&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function Qc(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function xs(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function ys(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return Ie(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let s=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?s?"Éteinte":"Off":Number.isFinite(r)?xs(a)+" %":s?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?Ie(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function ed(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function vs(e,t,n){let i=p("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?J("mdi:lightbulb"):null;a&&i.append(a);let r=p("span","name",i),s=t==="light"?p("span","state",i):null;return{button:i,name:r,state:s,icon:a,mode:t}}function ws(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:s}=bs(n,a,i),o=n.name??a?.attributes?.friendly_name??n.entity??"";M(e.name,o),e.button.disabled=!r,e.button.setAttribute("aria-label",o);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",Qc(n.palette)),e.button.setAttribute("aria-pressed",String(s)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:si;else{e.state.hidden=n.show_state===!1,M(e.state,ys(i,n));let c=wt(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?a?.state==="on"?le(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=le(n.icon_color,c?"rgb("+c.join(",")+")":d),dn(e.icon,!!c,i.themes?.darkMode),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:si}fe(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function td(e,t,n,i){e.card.setAttribute("role","group"),e.card.setAttribute("aria-label",n.name??ln(i,"Scènes","Scenes"));let a=n.items??[],r=e.rows??=[];for(;r.length>a.length;)r.pop().button.remove();a.forEach((s,o)=>{let l=r[o];if(!l){l=r[o]=vs(e.card,"scene",o+1),l.button.className="scene-choice";let c=p("span","swatch");c.setAttribute("aria-hidden","true"),l.button.prepend(c)}ws(l,t,{selection_entity:n.selection_entity,selection_light:n.selection_light,tap_action:n.tap_action,double_tap_action:n.double_tap_action,hold_action:n.hold_action??si,...s},i)})}function _s(e,t,n,i,a){return gn(n,i,r=>{let s=e.config.entity,o=a(s,r);return o?ze(e.hass,t,s,o,n):!1})}function ya(e,t){return e.mode==="brightness"&&e.brightness_style==="graduated"&&e.entity?.startsWith("light.")&&vt(t)}function nd(e,t){let n=c=>`color-mix(in srgb,hsl(${c} 100% 50%) 90%,var(--ink))`,i=Xe(e.wrap,{intervals:20,markColor:c=>n(c*360)}),{input:a,scale:r}=i;r.classList.add("hue-scale"),a.dataset.pinIndex="3",i.setBounds(0,360,1);function s(c,d){r.toggleAttribute("data-unset",c==null),r.style.setProperty("--tone",n(c??0)),i.paint(c??0,c==null?ln(e.hass,"Aucune teinte","No hue"):c+"°",d)}let o=(c,d)=>({action:"perform-action",perform_action:"light.turn_on",target:{entity_id:c},data:{hs_color:[d,100]}}),l=_s(e,t,a,s,o);return a.addEventListener("pointerup",c=>{if(c.button!==0||a.disabled||!r.hasAttribute("data-unset"))return;let d=e.config.entity;ze(e.hass,t,d,o(d,0),a)!==!1&&s(0)}),(c,d)=>{let g=c.attributes.hs_color,m=c.state==="on"&&Number.isFinite(g?.[0])&&g[1]>0?Math.round(g[0]):null,x=m===0&&a.valueAsNumber===360?360:m;l(x,!["on","off"].includes(c.state),ln(e.hass,"Teinte","Hue")+" · "+d)}}function id(e,t,n,i){let a=p("div","brightness",e),r=p("div","brightness-header",a),s=p("button","preset-main",r),o=J("mdi:lightbulb");p("span","icon",s).append(o);let l=p("span","name",s),c=p("output","",s),d=p("button","switch",r);d.setAttribute("role","switch"),d.dataset.pinIndex="2",a.classList.toggle("graduated",n);let g=n?Xe(a,{intervals:20,majorEvery:5,labels:!0}):null,f=g?.input??p("input","solid",a);f.type="range",f.min="0",f.max="100",f.step="1",f.dataset.pinIndex="1";function m(h,b=!1){let v=h==null?"—":h+" %";g?g.paint(h??0,v,b):(b||(f.value=String(h??0)),f.style.setProperty("--brightness",f.value+"%"),f.setAttribute("aria-valuetext",v)),M(c,v)}let x={wrap:a,button:s,name:l,icon:o,power:d};return x.updateLevel=_s(x,t,f,m,ed),i&&(x.updateHue=nd(x,t)),d.addEventListener("click",()=>{let h=x.config.entity,b=x.hass.states[h]?.state==="on";ze(x.hass,t,h,{action:"perform-action",perform_action:b?"light.turn_off":"light.turn_on",target:{entity_id:h}},d)}),x}function ad(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=xs(a),{available:s}=bs(n,a,i),o=a?.attributes?.supported_color_modes,l=!s||!String(n.entity).startsWith("light.")||Array.isArray(o)&&o.length>0&&o.every(d=>d==="onoff"||d==="unknown");e.wrap.style.setProperty("--accent",le(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let c=n.name??a?.attributes?.friendly_name??n.entity??"";M(e.name,c),e.power.hidden=n.show_power_switch!==!0,e.power.hidden||(e.power.disabled=!n.entity?.startsWith("light.")||!["on","off"].includes(a?.state),e.power.setAttribute("aria-checked",String(a?.state==="on")),e.power.setAttribute("aria-label",ln(i,"Marche/arrêt","Power")+" · "+(a?.attributes?.friendly_name||c))),e.updateLevel(r,l,ln(i,"Luminosité","Brightness")+" · "+c),e.updateHue?.(a,c),fe(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??si})}function ks(e,t,n){let i=t.mode||"light";if(i==="animation"){Zc(e,t,n);return}let a=i==="brightness"&&t.brightness_style==="graduated",r=ya(t,n.states?.[t.entity]),s=Xc(e,"hue-"+i+(a?" graduated-control":"")+(r?" color-control":"")),o=e.host;i==="brightness"?(s.control??=id(s.card,o,a,r),ad(s.control,o,t,n)):i==="scene_grid"?td(s,o,t,n):(s.tile??=vs(s.card,i==="scene"?"scene":"light"),ws(s.tile,o,t,n)),Yc(s,t,n)}var ci=new WeakMap,zs=new WeakMap,Ss=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function va(e){return Array.isArray(e)?e.map(va):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,va(e[t])])):e}function rd(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!Ss(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:s,users:o,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(va(c));i.has(d)||i.set(d,c)}return i}function wa(e,t){let n=ci.get(e);n&&(ci.delete(e),n.session?.remove(n,t))}function As(e){wa(e,!1)}function Cs(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,s=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!s||!Ss(i.users,a)){wa(e,!0);return}let o=ci.get(e);if(o&&o.connection===s&&o.user===a&&o.admin===r&&o.options===i){o.config=t,o.hass=n;return}let l=rd(i,a,r),c=JSON.stringify([...l.keys()]);if(o&&o.connection===s&&o.user===a&&o.admin===r&&o.signature===c){Object.assign(o,{config:t,options:i,hass:n});return}wa(e,!0);let d={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:s,signature:c};if(ci.set(e,d),!l.size)return;let g=zs.get(s);g||zs.set(s,g=new Map);let f=JSON.stringify([a,c]),m=g.get(f);if(!m){let x=e.ownerDocument?.defaultView||window;m=mr(s,a,[...l.values()],x,()=>{g.get(f)===m&&g.delete(f)}),g.set(f,m)}d.session=m,m.add(d),m.start(d)}var od={compact:zn,square:uo,thermostat:cr,cover:Tr,humidifier:$r,printer:Zr,gauge:ao,details:so,activities:vo,room:es,panel:ts,header:qo,navigation:Fo,weather:as,wind_rose:ls,flow:fs,hue:ks,schedule:Cr,heating:Nr},sd={compact:Sn,thermostat:dr,cover:qr,humidifier:Wr,printer:Qr,activities:yo,room:Qn,panel:Qn,header:Xn,navigation:Xn,weather:is,wind_rose:ss,flow:xa,hue:li,schedule:Er,heating:Pr},ld=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function cd(e,t){let n=["header","navigation"].includes(t)?oa(e):void 0,i=new Set([...Ce(e),...pn(e,n)]),a=new Set,r=!1;function s(o){if(!(!o||typeof o!="object")){o.condition==="location"&&(r=!0),o.condition==="screen"&&typeof o.media_query=="string"&&a.add(o.media_query);for(let[l,c]of Object.entries(o))["pin","reactions"].includes(l)||(ld(c)?i.add(c):typeof c=="object"&&s(c))}}return s(e),{ids:[...i],queries:a,location:r}}var _a=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static async getConfigElement(){return await import("./ha-signature-editor.js?v=35b1b0a926ea6bec"),document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return Ea(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;Ma(t,n),t=Ca(t,n),this._stop(),this._config=t,this._styles=[],this._fields=Ao(t,this._styles),this._watch=cd(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;if(t==="compact"&&this._config?.compact_mode==="metrics")return 2;if(t==="humidifier")return this._config?.light_entity?4:2;if(t==="hue"&&this._config?.mode==="scene_grid")return Math.max(1,Math.ceil((this._config.items?.length??0)/2));if(t==="hue"&&this._config?.mode==="brightness")return ya(this._config,this._hass?.states?.[this._config.entity])?3:2;if(t==="printer"){let n=this._config??{},{pause:i,resume:a,stop:r}=an(this._hass?.entities,n.entity);return 1+(n.camera_entity?4:0)+(n.progress_entity||n.remaining_time_entity||n.end_time_entity||n.layer_entity||n.total_layers_entity||n.stage_entity||n.filament_weight_entity?1:0)+(n.nozzle_entity||n.bed_entity||n.chamber_entity?2:0)+(n.variant==="combined"?4*Math.ceil((n.ams_tray_entities?.length??0)/4):Math.ceil((n.ams_tray_entities?.length??0)/2))+(n.pause_action||n.resume_action||n.stop_action||!n.camera_entity&&n.light_entity||i||a||r?1:0)+(n.sections?.length??0)}return t==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):t==="gauge"?4+(this._config?.sections?.length??0):t==="heating"?3+(this._config?.items?.length??0):t==="schedule"?9:t==="details"?1+(this._config?.sections?.length??0):t==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return La(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),As(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],sd[this.constructor.kind]?.(this.shadowRoot),$i(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){this._stop(),this._connection=t.connection,this._templates=Co(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()},t.entities),this._templateChanged=!0;let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(Ia(this._config,t.connection,o));for(let l of this._watch.queries){let c=matchMedia(l);c.addEventListener("change",o),this._listeners.push(()=>c.removeEventListener("change",o))}}if(!r&&i?.entities!==t.entities&&this._templates.refreshPrecision?.(t.entities),xr(this,this._config,t),Cs(this,this._config,t),!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&_t(i,t)&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(o=>t.states[o]===i.states[o])&&(n!=="printer"||Object.values(an(t.entities,this._renderConfig?.entity)).every(o=>t.states[o]===i.states[o])))return;let s=_o(this._styles,t);(this._templateChanged||s)&&(this._templateChanged=!1,this._renderConfig=this._fields.length||this._styles.length?structuredClone(this._templates.config):this._config,ko(this._renderConfig,this._styles),this._fields.length&&vi(this._config,this._renderConfig)),this._last=t,od[n](this.shadowRoot,this._renderConfig,t,this._config)}},Es=window.customCards??=[],Ms=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(mi)){let r=gi(e);customElements.get(r)||customElements.define(r,class extends _a{static kind=e}),Es.some(s=>s.type===r)||Es.push({type:r,get name(){return"Signature "+(Ms()?t:n)},get description(){return Ms()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
