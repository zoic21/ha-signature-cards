/*! Signature Cards v6.45.3 | GPL-3.0-only */
var Ps={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},dn=new Map;function Ie(e,t,n=0){let i=e.locale?.number_format,a=i==="system"?void 0:Ps[i]??e.locale?.language??e.language,r=i!=="none",s=[a,r,n,t].join("|"),o=dn.get(s);return o||(o=new Intl.NumberFormat(a,{minimumFractionDigits:n,maximumFractionDigits:t,useGrouping:r,signDisplay:"negative"}),dn.size>=48&&dn.clear(),dn.set(s,o)),o}function di(e,t){let n=e.states?.[t]?.attributes,i=e.entities?.[t]?.display_precision??n?.display_precision??n?.suggested_display_precision;return Number.isInteger(i)&&i>=0&&i<=20?i:void 0}function He(e,t,n,i){let a=di(e,n);if(a!=null)return Ie(e,a,a).format(t);let r=Math.min(20,String(t).split(/[eE]/)[0].split(".")[1]?.length??0);return Ie(e,i??20,i==null?r:0).format(t)}var Sa={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function se(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Sa,i)?`var(--${i}-color, ${Sa[i]})`:globalThis.CSS?.supports("color",n)?n:t}function Z(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Ca(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}var Aa=new WeakMap;function js(e){let t=Aa.get(e);if(t&&t.source.length===e.length&&t.source.every((a,r)=>a.value===e[r]?.value&&a.color===e[r]?.color))return t.stops;let n=[],i=[];for(let a of e){let r=a?.value,s=a?.color;n.push({value:r,color:s});let o=Z(r),l=Ca(s);o!==null&&l&&i.push({at:o,rgb:l})}return i.sort((a,r)=>a.at-r.at),Aa.set(e,{source:n,stops:i}),i}function Ts(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=js(e.values);if(!n.length)return null;let i=Z(t);if(i===null)return"var(--secondary-text-color, #888)";let a=s=>`rgb(${s.join(", ")})`,r=n[0];for(let s=1;s<n.length;s++){let o=n[s];if(i<=o.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let l=(i-r.at)/(o.at-r.at);return a(r.rgb.map((c,d)=>Math.round(c+l*(o.rgb[d]-c))))}r=o}return a(r.rgb)}function Ea(e,t){let n=t==="compact"||t==="hue"&&e.mode==="animation",i=e.icon_opacity_unavailable,a=i===.4||i==="0.4",r=n&&e.value_style==="button"&&e.value_background===!1,s=n&&e.secondary_swatch_attribute==="color"&&e.secondary_swatch_empty_attribute==="empty";if(!a&&!r&&!s&&!(n&&Object.hasOwn(e,"icon_rgb_outline")))return e;let o={...e};return a&&(o.dim_unavailable_icon??=!0,delete o.icon_opacity_unavailable),r&&(o.value_style="button_flat",delete o.value_background),s&&(o.show_spool_color??=!0,delete o.secondary_swatch_attribute,delete o.secondary_swatch_empty_attribute),n&&delete o.icon_rgb_outline,o}function Ge(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,o=n.states?.[r?.entity||i]?.state,l=Ts(r,o),c=se(t.color),d=l||se(t.background||t.color);e.style.color=l||se(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let f=!a||["unknown","unavailable"].includes(a.state),g=Z(t.icon_opacity);i&&f&&(t.dim_unavailable_icon===!0?g=.4:t.dim_unavailable_icon==null&&(g=Z(t.icon_opacity_unavailable)??g)),e.style.opacity=g===null?"":String(Math.max(0,Math.min(1,g)))}function vt(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function wt(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||vt(e))?n:void 0}function ui(e,t){let n=r=>r.reduce((s,o,l)=>{let c=o/255,d=c<=.04045?c/12.92:((c+.055)/1.055)**2.4;return s+d*[.2126,.7152,.0722][l]},0),i=n(e);return(t==null?[255,28]:[t?28:255]).some(r=>{let s=n(e.map(o=>o*.16+r*.84));return(Math.max(i,s)+.05)/(Math.min(i,s)+.05)<3.05})}function un(e,t,n,i){let a=t&&Ca(e.style.color),r=!!(a&&ui(a,n)),s=se(i,r?"var(--secondary-text-color,#5f6368)":"");e.style.stroke=s,e.style.strokeWidth=s?"1.5px":"",e.style.paintOrder=s?"stroke fill":"",e.toggleAttribute("data-low-contrast",r)}var mi={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],schedule:["Planning","Schedule","Semaine de chauffage et détail des créneaux par jour.","Weekly heating schedule with daily time slots."],heating:["Chauffage","Heating","Comparer et régler les consignes, plannings et profils par pièce.","Compare and edit setpoints, schedules and profiles by room."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],printer:["Imprimante 3D","3D Printer","Caméra, progression, températures et filaments AMS.","Camera, progress, temperatures, and AMS filaments."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},fi=e=>"signature-"+e.replaceAll("_","-"),qs=new Map(Object.keys(mi).map(e=>["custom:"+fi(e),e])),lt=e=>qs.get(e?.type),pi={thermostat:"climate",schedule:"schedule",cover:"cover",humidifier:"humidifier",printer:"sensor"},De=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),ft={temperature_entity:"room-temperature",humidity_entity:"room-humidity"};function Ma(e,t){if(e=Ea(e,t),t!=="room"||!Object.keys(ft).some(i=>Object.hasOwn(e,i)))return e;let n={...e,sub_buttons:[...e.sub_buttons??[]]};for(let[i,a]of Object.entries(ft))De(e[i])&&!n.sub_buttons.some(r=>String(r?.css_class??"").split(/\s+/).includes(a))&&n.sub_buttons.push({entity:e[i],css_class:a}),delete n[i];return n}function La(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(De),s=c=>r.find(d=>d.startsWith(c+".")),o=c=>r.find(d=>a[d]?.attributes?.device_class===c),l=c=>c?{entity:c}:{};if(e==="printer")return l(r.find(c=>c.startsWith("sensor.")&&/_print_status$/.test(c)));if(pi[e])return l(s(pi[e]));switch(e){case"compact":return l(n.find(De)??s("sensor")??r[0]);case"gauge":return l(r.find(c=>{let d=a[c]?.state;return typeof d=="string"&&d.trim()&&Number.isFinite(Number(d))})??s("sensor")??r[0]);case"details":{let c=s("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(s("sensor")??r[0]);case"room":{let c=[];for(let d of["temperature","humidity"]){let f=o(d);f&&c.push({entity:f,css_class:ft[d+"_entity"]})}return{sub_buttons:c}}case"heating":{let c=s("climate");return{items:c?[{entity:c}]:[]}}case"activities":{let c=s("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(s("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=o("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(s("light"))}}function Fs(e){return e?.entity?De(e.entity):!!(e?.name&&e.tap_action)}function Na(e,t=lt(e)){let n=lt(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!De(e.entity))throw Error("Signature Cards: invalid entity.");let i=pi[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="heating"){let a={entity:"climate",schedule_entity:"schedule",profiles_entity:"input_text",order_entity:"input_text",automation_entity:"automation"};if(!Array.isArray(e.items)||e.items.some(r=>!r?.entity||Object.entries(a).some(([s,o])=>r[s]!=null&&(!De(r[s])||!r[s].startsWith(o+".")))||r.profiles_entity&&r.profiles_entity===r.order_entity))throw Error("Signature Cards: each heating room needs a climate entity and distinct, valid optional helpers.")}if(n==="humidifier"&&e.light_entity&&(!De(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(n==="printer"){for(let[a,r]of[["camera_entity",/^(camera|image)\.[a-z0-9_]+$/],["light_entity",/^light\.[a-z0-9_]+$/]])if(e[a]&&!r.test(e[a]))throw Error(`Signature Cards: invalid printer ${a}.`);if(e.ams_tray_entities!=null&&(!Array.isArray(e.ams_tray_entities)||!e.ams_tray_entities.every(De)))throw Error("Signature Cards: AMS trays must be a list of entities.")}if(["thermostat","cover","schedule"].includes(n)&&e.automation_entity&&!De(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(["schedule","thermostat"].includes(n)&&e.profiles_entity&&(!De(e.profiles_entity)||!e.profiles_entity.startsWith("input_text.")))throw Error("Signature Cards: optional input_text profiles entity expected.");if(["schedule","thermostat"].includes(n)&&e.order_entity&&(!De(e.order_entity)||!e.order_entity.startsWith("input_text.")||e.order_entity===e.profiles_entity))throw Error("Signature Cards: last order requires an input_text distinct from the profiles helper.");if(n==="schedule"&&e.climate_entity&&(!De(e.climate_entity)||!e.climate_entity.startsWith("climate.")))throw Error("Signature Cards: optional climate entity expected.");if(n==="thermostat"){if(e.schedule_entity&&(!De(e.schedule_entity)||!e.schedule_entity.startsWith("schedule.")))throw Error("Signature Cards: optional schedule entity expected.");if(e.mode_entity&&!De(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.climate_controls!=null&&typeof e.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:s,badge:o}=e;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(s!=null&&(!Array.isArray(s)||s.length>3||s.some(l=>!De(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(o?.entity&&!De(o.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details","printer"].includes(n)&&e.sections!=null&&(!Array.isArray(e.sections)||e.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!Fs(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(e.range){let{entity:a,min:r,max:s,step:o=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,s,o].every(Number.isFinite)||o<=0||r>=s||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((s-r)/o)))throw Error("Signature Cards: invalid range control.")}if(n==="hue"&&e.mode==="scene_grid"&&e.items!=null&&(!Array.isArray(e.items)||e.items.some(a=>!/^scene\.[a-z0-9_]+$/.test(a?.entity))))throw Error("Signature Cards: each Hue grid item needs a scene entity.");if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!De(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function Pa(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details","printer"].includes(e)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:e==="panel"&&t.variant==="room_header"&&!t.entity?.startsWith("media_player.")?{columns:"full",rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.compact_mode==="metrics"||t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var Os=/^[a-z0-9_]+\.[a-z0-9_]+$/,Is=/^(entity|entity_id|entities|entity_ids|primary|secondary|value_secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,$s={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},ja={unavailable:{icon:"mdi:help-network-outline",color:"red"},connectivity:{icon:"mdi:lan-disconnect",color:"orange"},unifi:{icon:"mdi:router-wireless",color:"teal"},battery:{icon:"mdi:battery-low",color:"amber"},execution_errors:{icon:"mdi:script-text-outline",color:"purple"},flapping:{icon:"mdi:pulse",color:"pink"},update_available:{icon:"mdi:update",color:"blue"},coherence:{icon:"mdi:check-network-outline",color:"red"},rule:{icon:"mdi:format-list-checks",color:"red"},alert:{icon:"mdi:alert-circle",color:"red"}},Ws={icon:"mdi:clock-outline",color:"orange"},hi="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",bi=new WeakMap,Ta=new WeakMap,gi=new WeakMap;function yi(e){return typeof e=="string"&&Os.test(e)}function Ce(e){if(!e||typeof e!="object")return[];let t=bi.get(e);if(t)return t;let n=new Set;function i(r){yi(r)&&n.add(r)}function a(r,s){if(typeof r=="string"){if(Is.test(s)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let o of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(o[1]);for(let o of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(o[1])}}else if(Array.isArray(r))for(let o of r)a(o,s);else if(r&&typeof r=="object")for(let[o,l]of Object.entries(r))if(o==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(o)||a(l,o)}return i(e.entity),a(e,""),t=Object.freeze([...n]),bi.set(e,t),t}function xi(e,t){let n=e?.sensors?.[t];return yi(n)?n:$s[t]}function Zt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function mn(e,t){let n=e?.alert_manager,i=lt(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(o=>Zt(n,o?.alert_manager)):[];(!a||i==="header")&&r.push(n);let s=new Set;for(let o of r)o!==!1&&(s.add(xi(o,"active")),s.add(xi(o,"pending")));return[...s]}var qa={records:new Map,truncated:!1};function Rs(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),qa;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),qa;let s=i.attributes?.alerts_revision;if(s!=null&&a?.revision===s&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let o=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let f of l){if(typeof f?.id!="string"||!yi(f.entity_id))continue;let[g,m]=f.id.split(":");if(!g||!m)continue;let h=g==="rule"?null:g,b={id:f.id,pack:h,rule:h?null:m},x=o.get(f.entity_id);x?x.push(b):o.set(f.entity_id,[b])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:o,truncated:c};return e.set(n,{source:i,revision:s,count:r,index:d}),d}function pn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function Ds(e,t,n,i){let a=pn(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let c of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(c.pack??c.rule))continue;let d,f;if(c.pack){if(!Object.hasOwn(n?.packs||{},c.pack)&&!Object.hasOwn(a?.packs||{},c.pack))continue;d=pn(n?.packs,c.pack),f=pn(a?.packs,c.pack)}let g=[f,a,d,n];i==="pending"&&g.find(m=>m?.ignore_pending!=null)?.ignore_pending===!0||(!r||c.id<r.record.id)&&(r={record:c,policies:g})}if(!r)return null;let s=i==="pending"?Ws:pn(ja,r.record.pack??"rule")??ja.alert,o=s.icon,l=s.color==="red"?"var(--red-color, var(--error-color, #f44336))":se(s.color);for(let c of r.policies.reverse()){l=se(c?.colors?.[i],l);let d=c?.icons?.[i];typeof d=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(d)&&(o=d)}return{id:r.record.id,entity:t,state:i,icon:o,color:l}}function fn(e,t,n=Ce(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=Ta.get(a);r||Ta.set(a,r=new Map);let s=!1;for(let o of["active","pending"]){let l=Rs(r,e,xi(i,o));s||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let f=Ds(d,c,i,o);if(f)return{...f,truncated:s}}}return null}function Ee(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=fn(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",s=document.createElement("span");s.className="signature-alert-badge",s.setAttribute("data-am-state",i.state),s.setAttribute("role","img"),s.setAttribute("aria-label",r),s.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,s.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",s.style.background=`var(--signature-alert-badge-background, ${hi})`,s.style.boxShadow=`0 0 0 2px ${hi}`,s.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let o=document.createElement("ha-icon");return o.setAttribute("icon",i.icon),o.setAttribute("aria-hidden","true"),o.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",s.append(o),s}function Fe(e,t,n,i){let a=n?.alert_manager?.color_card===!0?fn(t,n,i):null,r=gi.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),gi.delete(e);return}let s=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${hi})`,gi.set(e,{original:s,applied:e.style.backgroundColor})}function vi(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(bi.set(t,Object.freeze([...new Set([...Ce(e),...Ce(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>vi(n,t.items?.[i])))}function $e(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function U(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function gt(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function Fa(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return U(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}var Oa=new WeakMap;function Ke(e,t,n,i){let a=t.states?.[n],r=i.illustration||i.image,s=Oa.get(e),o=[n,i.icon,!!a,a?.attributes?.icon,a?.attributes?.entity_picture,t.themes?.darkMode,typeof r=="object"?JSON.stringify(r):r];if(!s||o.some((c,d)=>c!==s.key[d])){let c=Bs(t,n,i);return s?s.element.replaceWith(c):e.append(c),Oa.set(e,{key:o,element:c}),c}let{element:l}=s;return l.localName==="ha-state-icon"&&(l.hass=t,l.stateObj=a),l}function Bs(e,t,n){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,s=r==null?null:r?a.image_dark:a.image_light,o=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&gt(o),c=l||gt(s)||gt(a.image)||!i&&!n.icon&&gt(o);if(!c)return Fa(e,t,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),f=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),g=r?a.index_dark??a.index:a.index,m=Number(g??0),h=!l&&(d>1||f>1);if(h&&(!Number.isInteger(m)||m<0||m>=f*d||g==="")){let v=document.createElement("span");return v.dataset.artwork="empty",v.setAttribute("aria-hidden","true"),v}let b=document.createElement("img");b.alt="",b.draggable=!1,b.decoding="async";let x=document.createElement("span");if(x.dataset.artwork=h?"atlas":"image",x.setAttribute("aria-hidden","true"),x.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",b.addEventListener("error",()=>x.replaceChildren(Fa(e,t,n)),{once:!0}),h){let v=(w,_)=>_===1?0:Math.max(-50,Math.min(50,Number(w)||0));b.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(b.style,{width:d*100+"%",height:f*100+"%",left:-(m%d*100+v(a.offset_x,d))+"%",top:-(Math.floor(m/d)*100+v(r?a.offset_y_dark??a.offset_y:a.offset_y,f))+"%"})}else b.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return b.src=c,x.append(b),x}function ze(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var wi=new WeakMap;function ge(e,t,n,i,a={}){let r=wi.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let s={hass:t,host:n,entityId:i,config:a};wi.set(e,s);let o,l,c,d=!1,f=!1,g=x=>{let v=s.config[x+"_action"];return v&&v!=="none"&&v.action!=="none"},m=x=>{e.isConnected&&!e.disabled&&ze(s.hass,s.host,s.entityId,s.config[x+"_action"],e)},h=x=>{for(let v of x.composedPath()){if(v===e)break;if(v?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||wi.has(v))return!0}return!1},b=()=>{clearTimeout(o),c=null};e.addEventListener("pointerdown",x=>{h(x)||x.button!==0||x.isPrimary===!1||(b(),f=d=!1,c=[x.clientX,x.clientY],g("hold")&&(o=setTimeout(()=>{clearTimeout(l),l=null,d=!0,m("hold")},500)))}),e.addEventListener("pointermove",x=>{c&&Math.hypot(x.clientX-c[0],x.clientY-c[1])>8&&(f=!0,b())});for(let x of["pointercancel","pointerleave"])e.addEventListener(x,()=>{c&&(f=!0),b()});e.addEventListener("pointerup",b),e.addEventListener("contextmenu",x=>{!h(x)&&g("hold")&&x.preventDefault()}),e.addEventListener("click",x=>{if(!h(x)){if(x.stopPropagation(),d||f){d=f=!1;return}if(!g("double_tap")||x.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",x=>{!h(x)&&!x.repeat&&(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),x.stopPropagation(),m("tap"))}))}var Vs=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function _t(e,t){return e.formatEntityStateToParts===t.formatEntityStateToParts&&e.formatEntityState===t.formatEntityState&&e.formatEntityAttributeValueToParts===t.formatEntityAttributeValueToParts&&e.formatEntityAttributeValue===t.formatEntityAttributeValue}function Ne(e,t,n){let i=e.states?.[t],a=n?i?.attributes?.[n]:i?.state,s=Z(a)!==null;if(s){let f=n?e.formatEntityAttributeValueToParts?.(i,n):e.formatEntityStateToParts?.(i);if(f){let g=f.map(b=>b.value).join(""),m=f.find(b=>b.type==="unit")?.value??"",h=m?f.filter(b=>b.type!=="unit").map(b=>b.value).join("").trim():g;return{text:g,value:h,unit:m,numeric:s}}}let o=s&&!n?String(i?.attributes?.unit_of_measurement??""):"";if(s&&!(n?e.formatEntityAttributeValue:e.formatEntityState)){let f=He(e,a,n?void 0:t);return{value:f,unit:o,text:o?`${f} ${o}`:f,numeric:s}}let l=String($e(e,t,n)??"—"),c=o&&l.endsWith(o)?l.slice(0,-o.length).trimEnd():l,d=o&&!l.endsWith(o)?`${l} ${o}`:l;return{value:c,unit:o,text:d,numeric:s}}function ct(e,t,n){let i=Ne(e,t,n.attribute);return n.numeric_only&&!i.numeric?"—":i.text}function Qe(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return Vs.test(r)?{text:Ne(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?Ne(e,i).text:String(t.text),entity:i}}function Hs(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function _i(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var Ks=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function Ia(e){return typeof e?.condition=="string"&&(!Ks.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function $a(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:d,...f}=e;return d.length&&(f.weekday=d),f}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,s=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=d=>({...r,entity_id:d,value_template:l});return Array.isArray(s)?{condition:"or",conditions:s.map(c)}:c(s)}function Us(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function Js(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function ki(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(Ia(t))return i?i(t):Gs(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let s=t.conditions.filter(l=>l?.enabled!==!1).map(l=>ki(e,l,n,i));if(a==="and")return Us(s);let o=Js(s);return a==="not"&&o!==void 0?!o:o}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let s=e.user?.id,o=s&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===s);return!!o&&Array.isArray(t.locations)&&t.locations.includes(o.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let s=e.states?.[r],o=s&&t.attribute?s.attributes?.[t.attribute]:s?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=Hs(e,t.state??t.state_not).some(c=>o!=null&&c!=null&&String(o)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let s=t.below==null?1/0:_i(e,t.below),o=t.above==null?-1/0:_i(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],d=_i(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(d)&&d>o&&d<s})}}function Xe(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>ki(e,a,n,i)===!0):typeof t=="object"&&ki(e,t,n,i)===!0}var zi=new WeakMap;function Gs(e,t,n){return zi.get(e)?.get(JSON.stringify($a(t,n)))?.result}function Wa(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=zi.get(t);i||zi.set(t,i=new Map);let a=new Set;function r(o,l){if(!o||typeof o!="object"||o.enabled===!1)return;if(Array.isArray(o)){o.forEach(g=>r(g,l));return}if(!Ia(o)){r(o.conditions,l);return}let c=$a(o,l),d=JSON.stringify(c);if(a.has(d))return;a.add(d);let f=i.get(d);f||(f={listeners:new Set},i.set(d,f),f.subscription=Promise.resolve().then(()=>t.subscribeMessage(g=>{let m=typeof g.result=="boolean"?g.result:void 0;if(f.result!==m){f.result=m;for(let h of f.listeners)h()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),f.listeners.add(n)}function s(o,l){if(!o||typeof o!="object")return;if(Array.isArray(o)){o.forEach(d=>s(d,l));return}let c=o.entity||l;r(o.visibility,c)}for(let o of["sub_buttons","information","items"])s(e[o],e.entity);return()=>{for(let o of a){let l=i.get(o);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(o),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function p(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function M(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function ht(e,t,n,i=/\*\*([^*\n]+)\*\*/g){let a=String(t??"");if(!(e._secondaryText===a&&e._secondaryBold===n)){if(e._secondaryText=a,e._secondaryBold=n,!n||!a.includes("**")){e.textContent=a;return}e.replaceChildren(...a.split(i).map((r,s)=>{if(s%2===0)return document.createTextNode(r);let o=p("strong");return o.textContent=r,o}))}}function bt(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var kt=`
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
`,Xs=e=>e;function Ys(e,t=p("button","select-face")){let n=!t.firstChild,i=n?p("span","selector-icon",t):null,a=n?p("span","caption",t):null,r=U("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let s=p("div","sub selector"),o=p("ha-dropdown","selector-dropdown",s);o.setAttribute("placement","bottom-end"),o.append(t);let l=p("select","selector-fallback",s),c=[],d,f,g,m=[],h;function b(v,w){l.disabled||v===g||!c.includes(v)||e(v,w)}o.addEventListener("wa-select",v=>b(v.detail?.item?.value,t)),l.addEventListener("change",()=>{let v=l.value;l.value=g,b(v,l)});function x({values:v,value:w,label:_,caption:A,glyph:z,disabled:E=!1,optionLabel:C=Xs}){c=v;let u=JSON.stringify(c);if(u!==d||C!==f){for(let P of m)P.remove();m=c.map(P=>{let y=p("ha-dropdown-item");return y.setAttribute("value",P),M(y,C(P)),y}),o.append(...m),l.replaceChildren(...c.map(P=>new Option(C(P),P))),d=u,f=C}g=w,l.value=g;for(let P of m)P.toggleAttribute("selected",P.getAttribute("value")===g);l.disabled=t.disabled=E||!c.length,l.disabled&&o.open&&(o.open=!1),l.setAttribute("aria-label",_),t.setAttribute("aria-label",_),t.title=_,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(M(a,A),z!==h&&(i.replaceChildren(...z?[U(z)]:[]),h=z),i.hidden=!z)}return{el:s,face:t,chevron:r,select:l,update:x}}function dt(e,t,n){let i,a=Ys((r,s)=>{let{hass:o,id:l,domain:c,media:d}=i;ze(o,e,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:r}:{option:r}},s)},t);return{...a,update(r,s,o,l=!1,c={}){let d=s?.split(".")[0],f=d==="media_player",g=r.states?.[s],m=g?.attributes?.[f?"source_list":"options"],h=Array.isArray(m)?m:[],b=(f?g?.attributes?.source:g?.state)??"",x=o||g?.attributes?.friendly_name||s||"—",v=n?h.includes(b)?n(b):"—":f?b:g&&$e(r,s);i={hass:r,id:s,domain:d,media:f},a.update({values:h,value:b,label:x,optionLabel:n,caption:c.show_state===!1?c.name:v||c.name||x,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(g?.state)})}}}function Ye(e,{intervals:t=10,majorEvery:n=5,labels:i=!1,markColor:a}={}){let r=p("div","scale",e),s=p("div","ticks",r);s.setAttribute("aria-hidden","true");let o=p("div","graduations",s),l=i&&p("div","ruler-labels",r);l&&l.setAttribute("aria-hidden","true");let c=Array.from({length:t+1},(f,g)=>{let m=p("span","mark",o),h=g/t;m.style.setProperty("--mark",h*100+"%"),a&&(m.style.backgroundColor=a(h));let b=typeof i=="function"?i(g):g%n===0?h*100:null;if(m.toggleAttribute("data-major",b!=null),l&&b!=null){let x=p("span","",l);x.textContent=String(b),x.style.insetInlineStart=h*100+"%",h>0&&h<1&&Math.min(h,1-h)<.1&&(m.dataset.nearEdge=x.dataset.nearEdge="")}return m});p("span","knob",s);let d=p("input","ruler",r);return d.type="range",{scale:r,input:d,setBounds(f,g,m){d.min=String(f),d.max=String(g),d.step=String(m)},paint(f,g,m){m||(d.value=String(f));let h=Number(d.min),b=Number(d.max),x=Math.min(1,Math.max(0,(f-h)/(b-h)));r.style.setProperty("--position",x*100+"%"),a||c.forEach((v,w)=>v.toggleAttribute("data-reached",w/t<=x)),d.setAttribute("aria-valuetext",g)}}}function gn(e,t,n){let i=!1,a=!1,r,s=()=>{i&&(i=!1,a=!1,t(r))};return e.addEventListener("pointerdown",()=>{i=!0,a=!1}),e.addEventListener("pointercancel",s),e.addEventListener("blur",s),e.addEventListener("pointerup",()=>{i=!1}),e.addEventListener("input",()=>{e.disabled||(i=!0,a=!0,t(e.valueAsNumber,!0))}),e.addEventListener("change",()=>{i=!1,!(e.disabled||!a)&&(a=!1,n(e.valueAsNumber)===!1&&t(r))}),(o,l,c)=>{r=o,e.disabled=l,e.setAttribute("aria-label",c),l&&(i=a=!1),i||t(o)}}function Ra(e,t,n){let{powerButton:i,previous:a,play:r,next:s,mute:o,down:l,up:c}=t,d=p("div","media-keys",e),f=p("button","volume-toggle",d);f.type="button";let g=U("mdi:volume-high");f.append(g),r.classList.add("playback"),d.append(i,a,r,s);let m=p("div","media-volume graduated",e);m.id="media-volume",f.setAttribute("aria-controls",m.id);let h=U("mdi:volume-high");m.append(o,h,l,c);let b=Ye(m,{intervals:12,majorEvery:3});b.setBounds(0,100,1);let x=p("output","",m),v=gn(b.input,(E,C)=>{let u=E==null?"—":E+" %";b.paint(E??0,u,C),M(x,u)},E=>n("volume_set",{volume_level:E/100},b.input)),w=!1,_;function A(){let{active:E,slider:C,level:u,disabled:P,translate:y}=_;m.hidden=!E&&!w||!C&&l.hidden,f.setAttribute("aria-expanded",String(w)),f.title=w?y("Masquer le volume","Hide volume"):y("Afficher le volume","Show volume"),f.setAttribute("aria-label",f.title);let j=u==null?null:Math.max(0,Math.min(100,Math.round(u*100)));v(j,P||!C||u==null||m.hidden,"Volume")}f.addEventListener("click",()=>{w=!w,A()}),d.addEventListener("keydown",z),m.addEventListener("keydown",z);function z(E){E.key==="Escape"&&w&&(E.stopPropagation(),w=!1,A(),f.focus())}return{update(E){_=E;let{active:C,disabled:u,slider:P}=_,y=P||!l.hidden;!y&&!o.hidden&&o.parentNode!==d&&d.prepend(o),y&&o.parentNode!==m&&m.prepend(o),f.hidden=C||!y,f.disabled=u,(f.hidden||u)&&(w=!1),g.icon=!o.hidden&&o.getAttribute("aria-pressed")==="true"?"mdi:volume-off":"mdi:volume-high",h.hidden=!o.hidden||!P,b.scale.hidden=x.hidden=!P,d.hidden=![...d.children].some(j=>!j.hidden),A()}}}function tn(e){return e==="playing"||e==="buffering"}function hn(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),s=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(s),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||s<i)}}function at(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var Qt=new Map,en=new Set,xt,Si;function Ai(){en.size&&!document.hidden?Si??=setInterval(Ba,1e3):(clearInterval(Si),Si=void 0)}function Ba(){if(!document.hidden)for(let e of en)Qt.get(e)?.()}function Da(){Ba(),Ai()}function bn(e,t){return xt||(xt=new IntersectionObserver((n,i)=>{if(i===xt){for(let{target:a,isIntersecting:r,intersectionRect:s}of n){let o=Qt.get(a);o&&(r&&s.width>0&&s.height>0?(en.add(a),document.hidden||o()):en.delete(a))}Ai()}},{threshold:Number.EPSILON}),document.addEventListener("visibilitychange",Da)),Qt.set(e,t),xt.observe(e),()=>{Qt.delete(e),en.delete(e),xt.unobserve(e),Qt.size||(xt.disconnect(),xt=void 0,document.removeEventListener("visibilitychange",Da)),Ai()}}var Zs=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),Qs={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function nn(e){let t=e.entity?.split(".")[0],n=Qs[t]||(Zs.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function Ei(e,t="°C"){if(!xn(e))return null;let n=e.attributes;return Li(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function el(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?Ei(e,n):Li(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function Mi(e){let t=e?.attributes||{};return Li(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function Li(e,t,n,i,a){let[r,s,o,l]=[t,n,i,a].map(Z);if([r,s,o,l].includes(null)||l<=0||s>o||["unavailable","unknown"].includes(e?.state))return null;let c=d=>Math.min(o,Math.max(s,Number((r+d*l).toFixed(10))));return{value:r,min:s,max:o,step:l,down:c(-1),up:c(1)}}function xn(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function zt(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function St(e,t){e.setAttribute("aria-label",t),e.title=t}function Ci(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function tt(e,t){return!!((e?.attributes?.supported_features||0)&t)}function yn(e,t,n){let i=t.entity,a=i?.split(".")[0],r=nn(t),s=[],o,l,c,d,f,g=()=>ze(o,n,i,{action:"more-info"}),m=(x,v={},w)=>ze(o,n,i,{action:"perform-action",perform_action:`${a}.${x}`,target:{entity_id:i},data:v},w),h=(x,v=t)=>{t=v,o=x,l=o.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let w of s)w();e.hidden=![...e.children].some(w=>!w.hidden)};function b(x,v,w,_,A,z){let E=Ci(e);return E.append(U(x)),E.addEventListener("click",_),s.push(()=>{St(E,zt(o,v,w)),E.hidden=z?!z():!1,E.disabled=c||(A?!A():!1)}),E}if(r==="toggle"){let x=Ci(e,"switch");x.setAttribute("role","switch"),x.addEventListener("click",()=>ze(o,n,i,{action:"toggle"})),s.push(()=>{St(x,l?.attributes?.friendly_name||t.name||i),x.setAttribute("aria-checked",String(l?.state==="on")),x.disabled=c})}else if(["number","climate","humidity"].includes(r)){let A=function(C){if(d||!f||f[C]===f.value)return;d={before:f.value,timer:setTimeout(()=>{d=void 0,h(o)},5e3)};let u=f[C];h(o),m(`set_${w}`,{[w]:u})},x=r==="climate",v=r==="humidity",w=x?"temperature":v?"humidity":"value",_=()=>v?"%":x?o.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;s.push(()=>{f=v?Mi(l):el(l,x,_()),d&&d.before!==f?.value&&(clearTimeout(d.timer),d=void 0)});let z=()=>v?l?.attributes?.humidity!=null:!x||xn(l);b("mdi:minus","Diminuer","Decrease",()=>A("down"),()=>f&&f.down!==f.value&&!d,z);let E=Ci(e);E.addEventListener("click",g),s.push(()=>{E.hidden=!z();let C=f?.value;E.textContent=C==null?"—":!x&&!v?He(o,l.state,i)+(_()?" "+_():""):`${Ie(o,10).format(C)}${_()?` ${_()}`:""}`,St(E,`${zt(o,"Détails","Details")} · ${E.textContent}`)}),b("mdi:plus","Augmenter","Increase",()=>A("up"),()=>f&&f.up!==f.value&&!d,z)}else if(r==="cover"){let v=function(w){if(l?.attributes?.assumed_state)return!0;let _=Z(l?.attributes?.current_position);return w?l?.state!=="opening"&&(_===null?l?.state!=="open":_<100):l?.state!=="closing"&&(_===null?l?.state!=="closed":_>0)},x=w=>tt(l,w);b("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>v(!0),()=>x(1)),b("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>x(8)),b("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>v(!1),()=>x(2))}else if(r==="media"){let x=()=>tn(l?.state),v=()=>["off","standby"].includes(l?.state),w=()=>v()?"turn_on":"turn_off",_=b("mdi:power","Marche / arrêt","Power",()=>m(w()),null,()=>!t.hide?.power_button&&tt(l,v()?128:256)),A=b("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!v(),()=>!t.hide?.previous_button&&tt(l,16)),z=b("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!v(),()=>!t.hide?.next_button&&tt(l,32)),E=()=>x()?tt(l,1)?"media_pause":"media_stop":"media_play",C=b("mdi:play","Lecture","Play",()=>m(E()),()=>!v(),()=>!t.hide?.play_pause_button&&tt(l,x()?4097:16384));s.push(()=>{let S=E(),L={media_pause:"pause",media_stop:"stop",media_play:"play"}[S];C.firstChild.icon=`mdi:${L}`;let N=S==="media_stop"?zt(o,"Arrêter","Stop"):x()?"Pause":zt(o,"Lecture","Play");St(C,N)});let u=b("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!v(),()=>!t.hide?.volume_button&&tt(l,8));s.push(()=>{let S=l?.attributes?.is_volume_muted===!0;u.firstChild.icon=S?"mdi:volume-off":"mdi:volume-high",u.setAttribute("aria-pressed",String(S)),S&&St(u,zt(o,"Rétablir le son","Unmute"))});let P=()=>!t.hide?.volume_button&&tt(l,1024)&&!tt(l,4),y=b("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!v(),P),j=b("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!v(),P);if(t.adaptiveMedia){let S=Ra(e,{powerButton:_,previous:A,play:C,next:z,mute:u,down:y,up:j},m);s.push(()=>S.update({active:t.mediaActive,disabled:c||v(),slider:!t.hide?.volume_button&&tt(l,4),level:Z(l?.attributes?.volume_level),translate:(L,N)=>zt(o,L,N)}))}else{let S=document.createElement("input");S.type="range",S.min="0",S.max="100",S.step="1",e.append(S),S.addEventListener("change",()=>{m("volume_set",{volume_level:Number(S.value)/100})===!1&&(S.value=String(Math.round((Z(l?.attributes.volume_level)??0)*100)))}),s.push(()=>{let L=Z(l?.attributes?.volume_level);S.hidden=t.hide?.volume_button===!0||!tt(l,4),S.disabled=c||v()||L===null,S.matches(":active")||(S.value=String(Math.round((L??0)*100))),St(S,"Volume"),S.setAttribute("aria-valuetext",`${S.value} %`)})}}else if(r==="select"){let x=dt(n);e.append(x.el),s.push(()=>x.update(o,i,t.name,c,{...t,show_state:!0}))}return{update:h,dispose(){clearTimeout(d?.timer)}}}function tl(e,{min:t,max:n,step:i=1,end_value:a}){let r=a==null?n:n+i,s=(r-t)/i,o=Number.isInteger(s)&&s>0&&s<=40?s:20,l=(r-t)/o,c=Math.max(1,Math.round(o/4)),d=Math.round(t/l);return Ye(e,{intervals:o,labels(f){return f===0?t:f===o?a??n:(f+d)%c?null:Number((t+f*l).toPrecision(12))}})}function Va(e,t,n){let{entity:i,min:a,max:r,step:s=1,end_value:o,unit:l=""}=t,c=p("div","range",e),d=p("output","range-value",c),f=t.graduated===!0?tl(c,t):null;c.classList.toggle("graduated",!!f);let g=f?.input??p("input","range-input",c),m=p("span","range-error",c);m.hidden=!0,m.setAttribute("role","alert"),g.type="range",g.min=a,g.max=o==null?r:r+s,g.step=s;let h,b,x=!1,v;function w(C){let u=C==null?"—":C===o?o:[C,l].filter(P=>P!=="").join(" ");M(d,u),f?f.paint(g.valueAsNumber,u,!0):(c.style.setProperty("--range-fill",(Number(g.value)-a)/(Number(g.max)-a)*100+"%"),g.setAttribute("aria-valuetext",u))}let _=i.split(".")[0],A=(C,u)=>_==="input_text"?C===u:Number(C)===Z(u),z=()=>o!=null&&Number(g.value)>r?o:g.value;function E(C,u=t){t=u,c.style.setProperty("--range-accent",se(t.color,"")),h=C;let P=h.states?.[i],y=P?.state;if(b!==void 0&&A(b,y)&&(clearTimeout(v),b=void 0),g.disabled=!P||["unknown","unavailable"].includes(y)||b!==void 0,g.setAttribute("aria-label",t.label||P?.attributes?.friendly_name||i),b!==void 0||x)return;let j=y!=null&&y!==""&&Number.isFinite(Number(y));g.value=o!=null&&y===o?g.max:j?Math.min(Number(y),r):a,w(o!=null&&y===o||j?y:null)}g.addEventListener("input",()=>{x=!0,m.hidden=!0,w(z())});for(let C of["blur","pointercancel"])g.addEventListener(C,()=>{x=!1,E(h)});return g.addEventListener("change",()=>{x=!1;let C=z();if(A(C,h.states[i]?.state)){E(h);return}if(ze(h,n,i,{action:"perform-action",perform_action:_+".set_value",target:{entity_id:i},data:{value:_==="input_text"?C:Number(C)}},g)===!1){E(h);return}b=C,g.disabled=!0,v=setTimeout(()=>{b=void 0,M(m,(h.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),m.hidden=!1,E(h)},8e3)}),{update:E,dispose(){clearTimeout(v)}}}var Ni=135,vn=36;function At(e,t=vn,n=6){let i=p("div","scale dial-scale",e),a=p("div","ticks dial-ticks",i);a.setAttribute("aria-hidden","true");let r=Array.from({length:t+1},(s,o)=>{let l=p("span","dial-mark",a);return l.style.setProperty("--dial-rotation",String(2*o/t-1)),l.toggleAttribute("data-major",o%n===0),l});return{scale:i,ticks:a,paintDial(s){r.forEach((o,l)=>o.toggleAttribute("data-reached",s!==null&&l/t<=s))}}}var Ct=`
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
`;var Pi=[[0,"#f2edf8","#b28fce","#74608b","#fdfcff"],[1,"#e8dff3","#aa87c9","#71598a","#fbf9fd"],[4,"#d3bdeb","#956cbd","#694b89","#f8f4fc"],[10,"#a984cd","#8051aa","#663c88","#f3edf9"],[15,"#875bb0","#6c4293","#5d347f","#ede4f6"],[25,"#61348b","#542979","#512676","#e7dcf3"],[50,"#482267","#421f62","#401a5f","#dac7ee"],[100,"#2e1149","#2e104b","#30144a","#c8a9e3"]];function nl(e){if(!(e>0))return null;let t=Math.min(100,e),n=Pi.findIndex(([o])=>o>=t),i=Pi[n-1],a=Pi[n],r=100*(t-i[0])/(a[0]-i[0]),s=o=>`color-mix(in srgb, ${i[o]}, ${a[o]} ${r}%)`;return{disc:s(1),marks:s(2),label:s(3),wash:s(4),symbol:t>=12?"#fff":t>=6?"#381557":"#664183"}}function Et(e){return e.fill?.dial===!0&&e.fill.enabled!==!1&&e.compact_mode!=="metrics"&&!e.range&&!e.commands_only&&!e.presence_indicators}function wn(e){return!e.type&&!e.group_name&&e.show_state===!0&&e.show_background===!1&&e.show_icon!==!0&&(!e.icon||e.show_icon===!1)}function Ha(e,t,n){let i=At(t,20,5);e.classList.add("compact-dial");let a;return(r,s)=>{if(e.classList.toggle("dark-dial",s===!0),r!=null&&(n.style.backgroundColor="var(--disc)",n.style.color="var(--symbol)"),a===r)return;a=r,i.paintDial(r>0?r/100:null);let o=nl(r);e.style.setProperty("--dial-tint",o?Math.min(42,4+Math.sqrt(r)*4)+"%":"0%");for(let l of["disc","marks","label","wash","symbol"])o?e.style.setProperty("--"+l,o[l]):e.style.removeProperty("--"+l)}}var Ka=Ct+`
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
`;var V={fontFamily:'var(--signature-font-family, var(--ha-font-family-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif))',background:"var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",radius:"var(--signature-card-border-radius, 22px)",border:"1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color, #202124) 5%, transparent))",shadow:"var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / 3.5%)))",hoverOpacity:"var(--signature-card-hover-opacity, .03)"};var _n=`
:host { display:block; min-width:0; container-type:inline-size; }
* { box-sizing:border-box; }
:host([hidden]),[hidden] { display:none !important; }
ha-card {
  --radius:${V.radius};
  --inner-radius:max(0px,calc(var(--radius) - 1px));
  --surface:${V.background};
  --command:var(--signature-control-background,color-mix(in srgb,var(--primary-text-color,#202124) 5%,var(--surface)));
  --pill:max(0px,calc(var(--radius) - 10px));
  display:flex; flex-wrap:wrap; align-items:center; gap:4px; position:relative; isolation:isolate;
  min-width:0; min-height:56px; padding:5px 9px; border-radius:var(--radius);
  background:var(--surface); color:var(--primary-text-color,#202124);
  border:${V.border};
  box-shadow:${V.shadow};
  font-family:${V.fontFamily};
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
@media (hover:hover) { .no-hover .main:hover { background:transparent; } ha-card:not(.no-hover) .main:hover { background:color-mix(in srgb,currentColor calc(${V.hoverOpacity}*100%),transparent); } }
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
`;var Ua=`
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
`,Mt=Ua+`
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
  --surface:${V.background};
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --tone:var(--accent-override,var(--device-tone,var(--quiet)));
  display:grid; grid-template-rows:1fr auto auto; row-gap:2px; min-height:128px; height:100%;
  padding:7px 7px 1px; border-radius:${V.radius};
  background:var(--surface); color:var(--ink);
  border:${V.border};
  box-shadow:${V.shadow};
  font-family:${V.fontFamily};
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
${Ua}
`;var kn=new WeakMap,zn={action:"more-info"},Ga={action:"none"},il=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function al(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&il.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function rl(e){let t=Math.round(e);return(t-e===.5&&t%2===1?t-1:t)+" %"}function ol(e,t,n=nn(t)){let{fill:i,entity:a}=t;if(!i||i.enabled===!1||n!=="none"&&n!=="toggle")return null;let r=e.states?.[a],s=Z(r?.state),o=i.reference_entity&&e.states?.[i.reference_entity],l=Z(i.reference_entity?o?.state:i.max),d=(!i.reference_entity||(r?.attributes?.unit_of_measurement??"")===(o?.attributes?.unit_of_measurement??""))&&s!==null&&l>0?100*s/l:null,f=Number.isFinite(d),g=f?Math.min(100,Math.max(0,d)):null,m=s===null||s<=0?i.empty_color:void 0,h;if(i.show_percentage===!0&&t.secondary==null){let b=Math.max(0,Z(i.min_percentage)??0);h=f&&d>=b?rl(d):""}return{width:g,text:h,emptyColor:m}}function sl(e,t){if(t.state==null)return Ne(e,t.entity,t.attribute);let n=String(t.state),i=n.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);return{text:n,value:i?i[1].trim():n,unit:i?.[2]||"",numeric:Z(n)!==null||!!i}}function Ja(e,t,n,i,a=!1){e.hidden=!i.text,e.classList.toggle("action",!!i.entity),e.tabIndex=i.entity?0:-1,i.entity&&ge(e,t,n,i.entity,{tap_action:zn}),ht(e,i.text,a,/\*\*([^*]+)\*\*/g)}function ll(e,t,n,i,a,r,s=!1){let o=n.entity||a.entity;if(n.type==="select"){let w=dt(i);e.append(w.el),w.el.dataset.pinIndex=String(r+1);let _=p("span","sub-detail",w.face);return(A,z)=>{w.el.dataset.classes=z.css_class||"",w.el.style.maxWidth=Number.isFinite(z.width)?z.width+"px":"",w.el.classList.toggle("flat",z.show_background===!1),w.face.classList.toggle("inline-subtitle",!!z.subtitle&&z.subtitle_position==="inline"),_.hidden=!z.subtitle,M(_,z.subtitle),w.el.hidden=!Xe(A,z.visibility,o),w.update(A,o,z.name,!1,z)}}let l=n.type==="mode_badge"&&a.show_icon!==!1,c=n.type==="switch",d=(a.compact_mode==="metrics"||s&&o===a.entity)&&!l&&!c&&!!n.entity&&n.show_state!==!1,f=p("button",l?"mode-badge":c?"switch":"sub",l?t:e);f.dataset.pinIndex=String(r+1);let g=!c&&!l&&n.show_icon!==!1?p("span","sub-icon",f):null,m=c?null:p("span",d?"measurement-label":"caption",f),h=d?p("span","measurement-reading",f):null,b=h&&p("span",null,h),x=h&&p("span","measurement-unit",h);f.classList.toggle("measurement",d);let v=!c&&!l&&n.subtitle!=null?p("span","sub-detail",f):null;return c&&f.setAttribute("role","switch"),(w,_)=>{if(f.hidden=!Xe(w,_.visibility,o),f.hidden)return;let A=w.states?.[o];f.dataset.classes=_.css_class||"",f.style.width=Number.isFinite(_.width)?_.width+"px":"",f.classList.toggle("flat",_.show_background===!1||_.color_thresholds?.background===!1),v&&(v.hidden=!_.subtitle,M(v,_.subtitle));let z=g&&_.show_icon!==!1&&!!(_.icon||_.image||_.illustration||_.show_icon===!0||!_.show_state&&!_.name);g&&(g.hidden=!z);let E=_.name??(_.show_name||l||d?A?.attributes?.friendly_name:"");l&&!_.name&&(E=A?.state==="on"?"Auto":A?.state==="off"?(w.language||"").startsWith("fr")?"Manuel":"Manual":"—");let C=_.show_state??(!z&&!E&&!c),u=_.show_name===!1?"":E,P;if(d){let N=Ne(w,o,_.attribute),F=_.numeric_only&&!N.numeric;P=F?"—":N.text,M(m,u),m.hidden=!u,M(b,F?"—":N.value),M(x,N.unit),x.hidden=!N.unit||F}else P=C?ct(w,o,_):"";let y=[u,P].filter(Boolean).join(" "),j=String(y||E||A?.attributes?.friendly_name||o||"—"),S=Z(_.opacity);if(f.style.opacity=S===null?"":String(Math.max(0,Math.min(1,S))),c?f.style.setProperty("--switch-accent",se(_.color,"")):f.style.color=se(_.color,""),f.style.backgroundColor=!c&&(l||_.show_background!==!1)?se(_.background,""):"",f.style.setProperty("--sub-border",se(_.border_color,"transparent")),f.setAttribute("aria-label",[j,_.subtitle].filter(Boolean).join(" · ")),f.title=j,m&&!d&&M(m,l?j.charAt(0):y),c&&(f.disabled=!A||["unknown","unavailable"].includes(A.state),f.setAttribute("aria-checked",String(A?.state==="on"||A?.state==="locked")),f.disabled)){let N=(w.language||"").startsWith("fr")?"Indisponible":"Unavailable";f.title=j+" · "+N,f.setAttribute("aria-label",f.title)}z&&(Ke(g,w,o,_),_.color||_.icon_color||_.color_thresholds?(Ge(g,{..._,show_background:!1},w,o),_.color_thresholds&&_.color_thresholds.background!==!1&&_.show_background!==!1&&(f.style.backgroundColor=`color-mix(in srgb, ${g.style.color} 16%, var(--surface))`)):g.hasAttribute("style")&&g.removeAttribute("style"));let L=c||l?{action:"toggle"}:o?zn:Ga;ge(f,w,i,o,{..._,tap_action:_.tap_action??L})}}function cl(e,t){return Et(e)!==Et(t)||Et(t)&&e.entity!==t.entity||["compact_mode","controls","control_layout","sub_button_layout","sub_buttons_position","sub_button_columns","text_value_size","show_icon","commands_only","presence_indicators","value_style","value_background"].some(n=>e[n]!==t[n])?!0:(e.sub_buttons??[]).some((n,i)=>{let a=t.sub_buttons[i];return Et(t)&&n&&a&&(wn(n)!==wn(a)||n.entity!==a.entity)?!0:n?.type!==a?.type||n?.group_name!==a?.group_name||n?.show_state!==a?.show_state||n?.show_icon!==a?.show_icon})}function dl(e,t,n){let i=p("style"),a=Et(t)&&["none","toggle"].includes(nn(t));i.textContent=_n+(a?Ka:"")+(t.range?.graduated===!0?Mt:"");let r=p("ha-card"),s=t.compact_mode==="metrics";r.classList.toggle("compact-metrics",s),r.classList.toggle("commands-only",t.commands_only===!0),r.classList.toggle("presence-indicators",t.presence_indicators===!0),r.classList.toggle("controls-stacked",t.control_layout==="stacked"),r.classList.toggle("subs-below",t.sub_button_layout==="below"),r.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(r.classList.add("subs-columns"),r.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&r.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(i,r);let o=p("div","gauge",r),l=p("button","main",r),c=p("div","identity",r),d=p("span","icon-box",c),f=p(t.icon_actions?"button":"span","icon",d),g=a&&Ha(r,d,f),m=p("span","words",c),h=p("span","name",m),b=a?p("span","dial-details",m):m,x=p("button","secondary",b),v=t.tap_action?.action??t.tap_action??(t.entity?"more-info":"none");if(s&&["navigate","more-info"].includes(v)){let $=U("mdi:chevron-right");$.className="compact-chevron",c.append($)}let w=t.value_style==="button_flat",_=(t.value_style==="button"||w)&&!!t.entity,A=t.value_secondary!=null?p("div","value-stack",r):null,z=p(t.entity?"button":"span","value",A??r),E=p("span","reading",z),C=p("span","unit",z),u=A&&p("button","value-detail",A),P=p("div","subs",r),y=p("div","controls",r);t.sub_buttons_position==="end"&&r.append(P);let j=t.range&&Va(r,t.range,e.host);r.classList.toggle("has-range",!!j);let S=yn(y,t,e.host),L=new Map;function N($){if(!$)return P;if(!L.has($)){let q=p("div","lane",P);q.dataset.group=$,L.set($,q)}return L.get($)}let F=(t.sub_buttons??[]).map(($,q)=>{if(!$)return;let Q=a&&wn($);return ll(Q?b:N($.group_name),d,$,e.host,t,q,Q)});a&&b.append(x);let W,de={root:e,config:t,rawConfig:n,card:r,update:K,dispose(){S.dispose(),j?.dispose()}};function K($,q){de.config=q;let Q=Ce(q),te=q.entity,ee=$.states?.[te],he=nn(q),le=q.compact_mode==="value",ne=q.name??ee?.attributes?.friendly_name??te??"—",O=!!te||[q.tap_action,q.hold_action,q.double_tap_action].some(Boolean),G=q.tap_action??(te?zn:Ga);l.hidden=!O||q.presence_indicators===!0,l.setAttribute("aria-label",String(ne)),ge(l,$,e.host,te,{...q,tap_action:G});let D=ol($,q,he);r.style.setProperty("--accent",se(D?.emptyColor||q.color)),r.dataset.controlKind=he,r.classList.toggle("no-hover",q.hover===!1),r.classList.toggle("tinted",String(q.color_background).toLowerCase()==="true"),r.style.borderColor=se(q.border_color,"");let ce=Z(q.flat_button_padding);if(ce!==null&&r.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,ce))}px`),o.hidden=a||D?.width==null,o.hidden||r.style.setProperty("--fill",`${D.width}%`),h.hidden=q.show_name===!1,h.classList.toggle("two-lines",q.name_lines===2||!le),M(h,String(ne)),z.hidden=!le||q.show_state===!1||["number","climate","humidity"].includes(he)||!te&&q.state==null,A&&(A.hidden=z.hidden),!z.hidden){let k=sl($,q);z.classList.toggle("button",_),z.classList.toggle("flat",w||q.value_background===!1),z.classList.toggle("textual",!k.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(k.value)),te&&(ge(z,$,e.host,te,{tap_action:zn}),z.setAttribute("aria-label",`${ne} · ${k.text}`)),M(E,k.value),M(C,k.unit),C.hidden=!k.unit,A&&Ja(u,$,e.host,Qe($,q.value_secondary,te))}let xe=Qe($,q.secondary,te);D?.text!=null?xe.text=D.text:q.secondary==null&&!le&&q.show_state!==!1&&(te||q.state!=null)&&(xe.text=he==="media"&&ee?.attributes?.media_title?[ee.attributes.media_title,ee.attributes.media_artist].filter(Boolean).join(" · "):String(q.state??Ne($,te,q.attribute).text)),x.classList.toggle("multiline",q.multiline===!0||le&&(q.secondary!=null||D?.text!=null)&&q.multiline!==!1),a&&x.classList.toggle("percentage",D?.text!=null),Ja(x,$,e.host,xe,q.secondary_bold);let ie=q.show_spool_color?"color":q.secondary_swatch_attribute,pe=q.show_spool_color?"empty":q.secondary_swatch_empty_attribute,ue=ee?.attributes?.[ie];if(q.show_spool_color!==!1&&ie&&xe.text&&!["unknown","unavailable"].includes(ee?.state)&&ee?.attributes?.[pe]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(ue)&&!(ue.length===9&&ue.endsWith("00"))){let k=p("span","secondary-swatch");k.style.backgroundColor=ue.slice(0,7),x.querySelector(".secondary-swatch")?.remove(),x.prepend(k)}else x.querySelector(".secondary-swatch")?.remove();c.hidden=!!q.commands_only||q.presence_indicators===!0,q.icon_actions&&(f.setAttribute("aria-label",q.icon_actions.label||ne),ge(f,$,e.host,te,q.icon_actions)),Ke(f,$,te,q);let _e=q.icon_rgb&&wt(ee),H=_e?"rgb("+_e.join(", ")+")":D?.emptyColor;Ge(f,H?{...q,color:H,icon_color:H}:al(q,ee,he),$,te),f.style.stroke=_e&&ui(_e)?"var(--primary-text-color)":"",f.style.strokeWidth=f.style.stroke?"1.5px":"",a&&g(D?.width,$.themes?.darkMode),f.hidden=q.show_icon===!1,W?.remove(),W=Ee($,q,Q),W?(d.append(W),d.style.minWidth=f.hidden?"16px":""):d.style.minWidth="",d.hidden=f.hidden&&!W,F.forEach((k,T)=>k?.($,q.sub_buttons[T]));for(let k of L.values())k.hidden=![...k.children].some(T=>!T.hidden);P.hidden=![...P.children].some(k=>!k.hidden),j?.update($,q.range),S.update($,q),Fe(r,$,q,Q),q.commands_only&&bt(de,!P.hidden||e.host.editMode||e.host.preview)}return de}function Sn(e,t,n,i=t){let a=kn.get(e);if(!a||a.rawConfig!==i||a.card.parentNode!==e||a.config!==t&&cl(a.config,t)){let r=a?.ownsHidden;a?.dispose(),a=dl(e,t,i),a.ownsHidden=r,kn.set(e,a),r&&!t.commands_only&&bt(a,!0)}a.update(n,t)}function An(e){let t=kn.get(e);t&&bt(t,!0),t?.dispose(),kn.delete(e)}function Cn(e,t,n,i){let a=typeof i=="string"?i:i?.action,r=p("span","mode-badge",t),s=a&&a!=="none"?p("button","mode-toggle",e):null;return r.setAttribute("role","img"),s&&r.setAttribute("aria-hidden","true"),(o,l,c,d=!1)=>{let f=l.mode_badge,g=String(f?.state??o.states?.[l.automation_entity]?.state??"").trim().toLowerCase(),m=g==="on"||g==="auto",h=["off","manuel","manual"].includes(g);if(r.hidden=!m&&!h||d&&!f,s&&(s.hidden=r.hidden),r.hidden)return;let b=m?c?"Automatique":"Automatic":c?"Manuel":"Manual";if(r.dataset.auto=String(m),M(r,m?"A":"M"),r.setAttribute("aria-label",b),s){let x=c?"Basculer le mode":"Switch mode";s.setAttribute("aria-label",`${b} · ${x}`),s.title=s.getAttribute("aria-label"),ge(s,o,n,l.automation_entity||l.entity,{tap_action:i})}}}var ul=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],Za=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),Xa=new Map([...Za.keys()].map((e,t)=>[e,t])),Ya=e=>Xa.get(e.toLowerCase())??Xa.size;function pl(e){return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.trim()))].sort((t,n)=>Ya(t)-Ya(n)):[]}function Qa(e,t,n){let i=p("div","climate-footer",e),a=p("div","hvac-modes",i);a.setAttribute("role","group");let r=ul.map(([j,S,L,N])=>{let F=p("button","hvac-mode-button",a);F.dataset.mode=j,F.append(U(N));let W=p("span",null,F);return F.addEventListener("click",()=>P("hvac_mode",j,F)),{mode:j,fr:S,en:L,button:F,label:W}}),s=p("div","fan-footer",i);s.setAttribute("role","group");let o=p("span","fan-label",s);o.append(U("mdi:fan"));let l=p("span",null,o),c=p("div","fan-stepper",s),d=p("button","fan-step",c);d.append(U("mdi:minus"));let f=p("output","fan-level",c),g=p("span","fan-value",f),m=p("span","fan-bars",f);m.setAttribute("aria-hidden","true");let h=Array.from({length:3},()=>p("span",null,m)),b=p("button","fan-step",c);b.append(U("mdi:plus"));let x,v,w,_,A,z,E,C=j=>j==="hvac_mode"?v?.state:v?.attributes?.fan_mode;function u(){clearTimeout(E),z=void 0}function P(j,S,L){let N=C(j);if(L.disabled||!S||S===N||z)return;z={key:j,previous:N},E=setTimeout(()=>{u(),y()},5e3),ze(x,t,n,{action:"perform-action",perform_action:`climate.set_${j}`,target:{entity_id:n},data:{[j]:S}},L)===!1&&u(),y()}function y(){let j=C("hvac_mode"),S=v?.attributes?.hvac_modes;a.setAttribute("aria-label",_?"Mode de la climatisation":"HVAC mode");for(let{mode:q,fr:Q,en:te,button:ee,label:he}of r)ee.hidden=!Array.isArray(S)||!S.includes(q),ee.disabled=!w||!!z||ee.hidden,ee.setAttribute("aria-pressed",String(j===q)),M(he,_?Q:te);a.hidden=r.every(({button:q})=>q.hidden);let L=_?"Ventilation":"Fan speed",N=C("fan_mode"),F=A.indexOf(N),W=Za.get(String(N).toLowerCase()),de=A.filter(q=>q.toLowerCase()!=="auto"),K=Math.round((de.indexOf(N)+1)/Math.max(1,de.length)*h.length),$=!w||j==="off"||!!z;s.hidden=!A.length,s.setAttribute("aria-label",L),s.toggleAttribute("data-disabled",!w||j==="off"),M(l,L),M(g,w?W?.[_?0:1]??N??"—":"—"),h.forEach((q,Q)=>q.toggleAttribute("data-filled",w&&Q<K)),d.setAttribute("aria-label",_?"Réduire la ventilation":"Decrease fan speed"),b.setAttribute("aria-label",_?"Augmenter la ventilation":"Increase fan speed"),d.disabled=$||F<=0,b.disabled=$||F>=A.length-1,i.hidden=a.hidden&&s.hidden}return d.addEventListener("click",()=>P("fan_mode",A[A.indexOf(C("fan_mode"))-1],d)),b.addEventListener("click",()=>P("fan_mode",A[A.indexOf(C("fan_mode"))+1],b)),{update(j,S,L,N){x=j,v=S,w=L,_=N,A=pl(v?.attributes?.fan_modes),z&&(!w||C(z.key)!==z.previous)&&u(),y()},dispose:u}}var er=(e,t)=>Math.max(-t,Math.min(t,e)),tr=e=>Array.from({length:vn+1},(t,n)=>{let i=2*Math.PI*n/vn;return`${50+e*Math.cos(i)}% ${50+e*Math.sin(i)}%`}),ml=`polygon(evenodd,${[...tr(50),...tr(27.5)].join(",")})`;function nr(e,t){let n=p("div","dial-meter",e),i=p("div","dial-face",n),{scale:a,ticks:r,paintDial:s}=At(i),o=p("span","dial-orbit",r);p("span","dial-knob",o);let l=p("input","ruler dial-input",a);l.type="range";let c=p("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=ml,c.addEventListener("click",h=>h.stopPropagation());let d;function f(){let h=d?.id;d=void 0,h!=null&&c.hasPointerCapture(h)&&c.releasePointerCapture(h)}function g(h){let b=i.getBoundingClientRect(),x=h.clientX-b.left-b.width/2,v=h.clientY-b.top-b.height/2;return{angle:Math.atan2(x,-v)*180/Math.PI,distance:Math.hypot(x,v)/(b.width/2)}}function m(){let h=Number(l.min),b=Number(l.max),{rotation:x,sweep:v}=d;l.valueAsNumber=h+(x+v)/(2*v)*(b-h),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",h=>{if(l.disabled||!h.isPrimary||h.button!==0)return;let{angle:b,distance:x}=g(h);if(x<.55||x>1.16)return;let v=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||Ni;Math.abs(b)>v+6||(h.preventDefault(),l.focus({preventScroll:!0}),c.setPointerCapture(h.pointerId),d={id:h.pointerId,angle:b,sweep:v,rotation:er(b,v)},m())}),c.addEventListener("pointermove",h=>{if(l.disabled||d?.id!==h.pointerId)return;let{angle:b,distance:x}=g(h);if(x<.35)return;let v=(b-d.angle+540)%360-180;d.rotation=er(d.rotation+v,d.sweep),d.angle=b,m()}),c.addEventListener("pointerup",h=>{d?.id===h.pointerId&&(f(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",f);for(let h of["pointercancel","lostpointercapture"])c.addEventListener(h,b=>{d?.id===b.pointerId&&(f(),t())});return{face:i,scale:a,input:l,setBounds(h,b,x){f(),l.min=String(h),l.max=String(b),l.step=String(x)},paint(h,b,x){x||(l.value=String(h));let v=Number(l.min),w=Number(l.max),_=Math.max(0,Math.min(1,(h-v)/(w-v)));o.style.setProperty("--dial-rotation",String(2*_-1)),s(_),l.setAttribute("aria-valuetext",b)}}}var ji=`
:host { display:block; min-width:0; container-type:inline-size }
:host([hidden]),[hidden] { display:none !important }
* { box-sizing:border-box }
ha-card {
  --surface:${V.background}; --ink:var(--primary-text-color,light-dark(#202124,#e8ebee));
  --quiet:var(--secondary-text-color,light-dark(#60636b,#acb5bf));
  --control:var(--signature-control-background,color-mix(in srgb,var(--ink) 5%,var(--surface)));
  --line:var(--signature-divider-color,color-mix(in srgb,var(--ink) 8%,transparent));
  --radius:var(--signature-control-border-radius,14px);
  --emphasis:var(--signature-font-weight-semibold,600);
  --small:var(--signature-caption-font-size,12px);
  --name-size:var(--signature-name-font-size,14px);
  display:block; padding:12px; min-width:0; overflow-wrap:anywhere; color:var(--ink); background:var(--surface);
  border:${V.border}; border-radius:${V.radius}; box-shadow:${V.shadow};
  font:var(--signature-font-weight-normal,400) var(--signature-secondary-font-size,13px)/1.3 ${V.fontFamily};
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
.read-error { display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:8px; padding:10px 0; color:var(--quiet) }
.retry { background:var(--control); color:var(--ink); padding:0 12px; min-height:40px; border-radius:var(--radius); font-weight:var(--emphasis) }
@media (pointer:coarse) { .retry { min-height:var(--signature-control-touch-height,44px) } }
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
`,ir=`${ji}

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
`,En=`
.schedule-dialog {
  position:fixed; inset:0; margin:auto; padding:0; border:0; background:transparent;
  width:min(520px,calc(100vw - 24px)); max-width:none;
  height:660px; max-height:calc(100dvh - 32px);
  border-radius:var(--signature-card-border-radius,22px); overflow:hidden;
}
.schedule-dialog > signature-schedule { height:100% }
.schedule-dialog::backdrop { background:rgb(0 0 0 / .42) }
`;var Nt="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",ar=Lt+Ct+`
.heading-row:has(.open-schedule) { grid-template-columns:minmax(0,1fr) auto; align-items:center }
.open-schedule {
  width:36px; align-self:stretch; min-height:30px; border-radius:var(--signature-icon-border-radius,10px);
  display:grid; place-items:center; color:var(--quiet); --mdc-icon-size:18px;
}
.open-schedule:active { background:var(--control-surface) }
${En}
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
`;var Re=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],nt={home:["Confort","Comfort"],idle:["Éco","Eco"],night:["Nuit","Night"],away:["Absent","Away"]},jt={home:"home-outline",idle:"leaf",night:"weather-night",away:"door-open",fixed:"thermometer",vacances:"beach",avance_h:"clock-start"},it={...nt,humidite:["Humidité","Humidity"]},rr=e=>e==="humidite"?"temperature_humide":"temperature_"+e,or=Object.keys(nt).map(rr),ut=86400;function Tt(e){if(typeof e!="string")return null;if(!e.trim()||e==="unknown")return{};try{let t=JSON.parse(e);return t&&typeof t=="object"&&!Array.isArray(t)?t:null}catch{return null}}function Mn(e,t,n){let i=e?.[n];return typeof i=="number"&&i>=10&&i<=25&&Number.isInteger(i*2)?i:t[rr(n)]}function Te(e){if(e==="23:59:59.999999")return ut;let t=/^(\d{1,2}):([0-5]\d)(?::([0-5]\d)(?:\.\d+)?)?$/.exec(e);if(!t)return NaN;let n=Number(t[1])*3600+Number(t[2])*60+Number(t[3]||0);return n<=ut?n:NaN}function Be(e){let t=n=>String(Math.floor(n)).padStart(2,"0");return t(e/3600)+":"+t(e%3600/60)+(e%60?":"+t(e%60):"")}function qt(e,t=new Date){let n=new Intl.DateTimeFormat("en-GB",{timeZone:e,weekday:"long",hourCycle:"h23",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(t),i=a=>n.find(r=>r.type===a).value;return{day:Re.indexOf(i("weekday").toLowerCase()),time:Te([i("hour"),i("minute"),i("second")].join(":"))}}function rt(e){let t=[],n=0;return e.forEach((i,a)=>{let r=Te(i.from),s=Te(i.to);if(!(r>=n&&s>r))throw Error("Invalid schedule");r>n&&t.push({start:n,end:r}),t.push({start:r,end:s,index:a,block:i}),n=s}),n<ut&&t.push({start:n,end:ut}),t}function Ln(e,t){let n=e[t.day].find(i=>i.start<=t.time&&t.time<i.end);for(let i=0;i<=7;i++){let a=(t.day+i)%7;for(let r of e[a])if(!(!i&&r.start<=t.time)&&(!!r.block!=!!n.block||r.block?.data?.target!==n.block?.data?.target))return{active:n,next:r,day:a,offset:i}}return{active:n}}function Pt(e){if(!e||!Re.some(n=>Array.isArray(e[n])))throw Error("Missing week");let t={};for(let n of Re)t[n]=[...e[n]??[]].sort((i,a)=>Te(i.from)-Te(a.from)),rt(t[n]);return t}var Ft=e=>Number.isFinite(e)||typeof e=="string"&&e.trim()!=="";function sr(e,t,n,i,a,{link:r=!0,keep:s=!1}={}){if(!Ft(a))throw Error("Missing target");let o=e.slice(),l=o[t];if(s&&(!l||n<Te(l.from)||i>Te(l.to)))throw Error("Outside slot");if(l&&r&&!s){let d=o[t-1],f=o[t+1];d&&n!==Te(l.from)&&Te(d.to)===Te(l.from)&&(o[t-1]={...d,to:Be(n)}),f&&i!==Te(l.to)&&Te(f.from)===Te(l.to)&&(o[t+1]={...f,from:Be(i)})}let c={...l,from:l&&Te(l.from)===n?l.from:Be(n),to:l&&Te(l.to)===i?l.to:Be(i)};return c.data={...l?.data,target:a},l?o[t]=c:o.push(c),s&&n>Te(l.from)&&o.push({...l,to:c.from}),s&&i<Te(l.to)&&o.push({...l,from:c.to}),o.sort((d,f)=>Te(d.from)-Te(f.from)),rt(o),o}function Ot(e,t){return e.user?.is_admin===!0&&e.states?.[t]?.attributes?.editable===!0}async function lr(e,t){let[n,i]=await Promise.all([e.callWS({type:"config/entity_registry/get",entity_id:t}),e.callWS({type:"schedule/list"})]),a=i.find(r=>r.id&&r.id===n?.unique_id);if(!a||!a.name||n.entity_id!==t||n.platform!=="schedule"||!Re.every(r=>Array.isArray(a[r])))throw Error("Schedule not found");return{source:a,week:Pt(a)}}async function Nn(e,t){if(Ot(e,t))try{return await lr(e,t)}catch{}let n=await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0});return{week:Pt(n.response?.[t])}}async function cr(e,t,n,i,a){if(!n||!Ot(e,t))throw Error("Read only");let r=await lr(e,t);if(!a())return;if(JSON.stringify(r.source)!==JSON.stringify(n))return{conflict:!0};let{name:s,icon:o}=r.source,l=await e.callWS({type:"schedule/update",schedule_id:n.id,name:s,...o?{icon:o}:{},...Pt(i)});return{source:l,week:Pt(l)}}function Pn(e,t,n,i,a,{focus:r,onWeekChange:s,onConflict:o,onClose:l}={}){let c=p("dialog","schedule-dialog",e);c.setAttribute("aria-label",a);let d=p("signature-schedule",null,c);function f(){c.parentNode&&(c.close(),c.remove(),l?.())}function g(m){d.preview=e.host.preview,d.editMode=e.host.editMode,d.hass=m}return d.closeSchedule=f,d.scheduleFocus=r,d.onWeekChange=s,d.onWeekConflict=o,d.setConfig({type:"custom:signature-schedule",entity:t.schedule_entity,climate_entity:t.entity,profiles_entity:t.profiles_entity,name:i,pin:t.pin,order_entity:t.order_entity,automation_entity:t.automation_entity,temperature_humide:t.temperature_humide,...Object.fromEntries(or.map(m=>[m,t[m]]))}),g(n),c.addEventListener("close",f),c.addEventListener("click",m=>{if(m.stopPropagation(),m.target!==c)return;let h=c.getBoundingClientRect();(m.clientX<h.left||m.clientX>h.right||m.clientY<h.top||m.clientY>h.bottom)&&f()}),c.addEventListener("keydown",m=>m.stopPropagation()),c.showModal(),{close:f,update:g}}var jn=new WeakMap,dr=new Set(["unavailable","unknown"]),fl=new Set(["heating","preheating"]);function gl(e,t){let n=p("button","open-schedule",t);n.append(U("mdi:calendar-clock")),n.setAttribute("aria-haspopup","dialog");let i,a,r,s;function o(){i?.close()}return n.addEventListener("click",l=>{l.stopPropagation(),i||(i=Pn(e,a,r,s,n.title,{onClose:()=>{i=void 0}}))}),{close:o,update(l,c,d,f){r&&r.user?.id!==l.user?.id&&o(),r=l,a=c,s=d,n.title=(f?"Ouvrir le planning":"Open schedule")+" · "+s,n.setAttribute("aria-label",n.title),i?.update(r)}}}function hl(e,t,n){let i=e.host,a=t.entity,r=p("style");r.textContent=ar;let s=p("ha-card","thermostat");e.replaceChildren(r,s);let o=p("div","heading-row",s),l=p("button","heading",o),c=p("span","icon-box",l),d=U("mdi:radiator");p("span","icon",c).append(d);let f=Cn(o,c,i,t.mode_badge?.tap_action),g=t.schedule_entity?gl(e,o):null,m=t.variant==="dial",h=m?p("div","dial-controls",s):s,b=m?nr(h,ce):null;s.toggleAttribute("data-dial",m);let x=p("span","name",l),v=m?h:p("div","controls",s),w=p("button","step decrease",v);w.append(U("mdi:minus"));let _=p("div","readings",b?.face??v),A=p("output","setpoint",_),z=p("span","reading",A),E=p("span","unit",A),C=p("span","current",_),u=p("button","step increase",v);u.append(U("mdi:plus"));let P=b??Ye(s),{scale:y,input:j}=P,S=t.climate_controls?Qa(s,i,a):null,L,N,F,W,de,K,$,q,Q,te,ee=t.mode_buttons??[],he=ee.length?p("div","mode-footer",s):null,le=he&&p("div","mode-controls",he);le?.setAttribute("role","group");let ne=ee.map((ie,pe)=>{let ue=p("button","mode-button",le);ue.dataset.pinIndex=pe+1;let _e=p("span",null,ue);return ue.addEventListener("click",()=>{ue.disabled||ue.hidden||ue.getAttribute("aria-pressed")==="true"||ze(L,i,a,t.mode_buttons[pe].tap_action,ue)}),{button:ue,label:_e}});function O(){let ie=te??q??F,pe=ie==null?"—":K(ie);M(z,pe),M(E,ie==null?"":W),A.setAttribute("aria-label",ie==null?"—":`${pe} ${W}`);let ue=q!=null;w.disabled=!N||ue||N.down===N.value,u.disabled=!N||ue||N.up===N.value,y.hidden=!N||N.min===N.max,j.disabled=y.hidden||ue,!y.hidden&&P.paint(ie,`${pe} ${W}`,te!=null)}function G(){clearTimeout(Q),q=void 0}function D(ie,pe){if(te=void 0,!N||q!=null||!Number.isFinite(ie)||ie===N.value||ie<N.min||ie>N.max){O();return}ze(L,i,a,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:a},data:{temperature:ie}},pe)!==!1&&(q=ie,Q=setTimeout(()=>{G(),O()},5e3)),O()}w.addEventListener("click",()=>D(N?.down,w)),u.addEventListener("click",()=>D(N?.up,u)),j.addEventListener("input",()=>{!N||q!=null||!Number.isFinite(j.valueAsNumber)||(te=j.valueAsNumber,O())}),j.addEventListener("change",()=>D(j.valueAsNumber,j));function ce(){te=void 0,O()}j.addEventListener("blur",ce),j.addEventListener("pointercancel",ce);function xe(ie,pe){L=ie,t=pe;let ue=L.states?.[a],_e=ue?.attributes??{},H=!!ue&&!dr.has(ue.state),T=(L.locale?.language||L.language||"en").startsWith("fr"),R=W;W=L.config?.unit_system?.temperature||"°C",de=Ie(L,2).format,K=b&&W==="°C"?Ie(L,2,1).format:de;let I=N;N=Ei(ue,W),!N||R!==W||I?.min!==N.min||I?.max!==N.max||I?.step!==N.step?(te=void 0,G(),N&&P.setBounds(N.min,N.max,N.step)):I.value!==N.value&&G(),F=H&&xn(ue)?Z(_e.temperature):null;let J=String(t.name||_e.friendly_name||a||"Thermostat");g?.update(L,t,J,T),M(x,J),l.disabled=!a,l.setAttribute("aria-label",J),ge(l,L,i,a,{...t,tap_action:t.tap_action??{action:"more-info"}}),j.setAttribute("aria-label",(T?"Consigne":"Setpoint")+" · "+J),w.setAttribute("aria-label",T?"Diminuer la consigne":"Decrease setpoint"),u.setAttribute("aria-label",T?"Augmenter la consigne":"Increase setpoint");let B=!H||ue.state==="off"?"off":fl.has(_e.hvac_action)?"heating":_e.hvac_action==="cooling"?"cooling":"idle";s.dataset.state=B,typeof L.themes?.darkMode=="boolean"&&(s.style.colorScheme=L.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",se(t.color,"")),d.style.color=se(t.icon_color,""),d.icon=t.icon||_e.icon||(B==="heating"?"mdi:fire":B==="cooling"?"mdi:snowflake":"mdi:radiator");let re=H?Z(_e.current_temperature):null;if(C.hidden=re==null,re!=null){M(C,`${de(re)}°`);let oe=T?"Température actuelle":"Current temperature";C.setAttribute("aria-label",`${oe} · ${de(re)} ${W}`),C.title=C.getAttribute("aria-label")}if(S?.update(L,ue,H,T),le){let oe=L.states?.[t.mode_entity||t.automation_entity||a],be=String(t.mode_state??oe?.state??"").trim(),fe=be!==""&&!dr.has(be);le.setAttribute("aria-label",T?"Mode du thermostat":"Thermostat mode"),ne.forEach(({button:Ae,label:Y},me)=>{let ve=t.mode_buttons[me],Pe=String(ve.name??"").trim(),Me=String(ve.state??"").trim(),ke=ve.tap_action?.action??ve.tap_action;M(Y,Pe),Ae.hidden=!Pe||!Me||!ke||ke==="none",Ae.disabled=!H||!fe,Ae.setAttribute("aria-pressed",String(H&&fe&&Me===be))}),he.hidden=ne.every(({button:Ae})=>Ae.hidden)}f(L,t,T,!!he&&!he.hidden);let ye=Ce(t);$?.remove(),$=Ee(L,t,ye),$&&c.append($),Fe(s,L,t,ye),O()}return{rawConfig:n,isDial:m,card:s,update:xe,dispose(){g?.close(),G(),S?.dispose()}}}function ur(e,t,n,i=t){let a=jn.get(e);(!a||a.rawConfig!==i||a.isDial!==(t.variant==="dial")||a.card.parentNode!==e)&&(a?.dispose(),a=hl(e,t,i),jn.set(e,a)),a.update(n,t)}function pr(e){jn.get(e)?.dispose(),jn.delete(e)}function Ti(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,s=>s.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let s=7;s>=0;s--)i.push(Math.floor(a/2**(8*s))&255);let r=(s,o)=>s>>>o|s<<32-o;for(let s=0;s<i.length;s+=64){let o=new Uint32Array(64);for(let x=0;x<16;x++){let v=s+x*4;o[x]=i[v]<<24|i[v+1]<<16|i[v+2]<<8|i[v+3]}for(let x=16;x<64;x++){let v=o[x-15],w=o[x-2],_=r(v,7)^r(v,18)^v>>>3,A=r(w,17)^r(w,19)^w>>>10;o[x]=o[x-16]+_+o[x-7]+A>>>0}let[l,c,d,f,g,m,h,b]=n;for(let x=0;x<64;x++){let v=r(g,6)^r(g,11)^r(g,25),w=g&m^~g&h,_=b+v+w+t[x]+o[x]>>>0,A=r(l,2)^r(l,13)^r(l,22),z=l&c^l&d^c&d,E=A+z>>>0;b=h,h=m,m=g,g=f+_>>>0,f=d,d=c,c=l,l=_+E>>>0}[l,c,d,f,g,m,h,b].forEach((x,v)=>{n[v]=n[v]+x>>>0})}return n.map(s=>s.toString(16).padStart(8,"0")).join("")}var mr=Symbol("signature-reaction-dispatched"),qi=Symbol("signature-reaction-is-current"),fr=e=>/\{[\{%#]/.test(e);function gr(e,t,n,i,a){let r=i,s=i.Date,o=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],f=[],g=new Map,m=new Set,h=k=>{let T=Number(k);return Number.isFinite(T)&&T>0?Math.min(T,86400)*1e3:0},b=()=>r.location.pathname+r.location.search+r.location.hash,x=k=>k===!0||k===1||["true","on","yes","1"].includes(String(k).trim().toLowerCase()),v=k=>typeof k=="string"?k.trim()||null:Number.isFinite(k)?k:null,w=(k,T)=>!T||Object.entries(T).every(([R,I])=>I&&typeof I=="object"&&!Array.isArray(I)?w(k?.[R],I):JSON.stringify(k?.[R])===JSON.stringify(I)),_={capture:!0,passive:!0},A=!1,z,E=s.now(),C=!1,u,P,y=!1,j=k=>{let T=k.host,R=T.hass??k.hass,I=T._config??k.config;return T.isConnected&&!T.editMode&&!T.preview&&R?.connection===e&&R?.user?.id===t&&!!R?.user?.is_admin===k.admin&&I?.reactions===k.options},S=()=>{if(P&&j(P))return P;P=void 0;for(let k of c)if(j(k)){P=k;break}return P},L=()=>!A&&!C&&e.connected!==!1&&!!S(),N=(k,T)=>{k.warning!==T&&(k.warning=T,i.console.warn("Signature Reactions [règle "+k.number+"]: "+T))},F=k=>{if(k)try{Promise.resolve(k()).catch(()=>{})}catch{}},W=k=>{l(k.delayTimer),k.delayTimer=void 0,k.generation++;for(let T of[...m])T.entry===k&&T.cancel()},de=(k,T,R)=>{let I=g.get(k);I||(I={active:!0,callbacks:new Set([R])},g.set(k,I),Promise.resolve(e.subscribeMessage(J=>{if(I.active&&!A)for(let B of I.callbacks)B(J)},T)).then(J=>{I.active?I.unsubscribe=J:F(J)}).catch(()=>{if(!(!I.active||A))for(let J of d)J.subscription===k&&N(J,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),I.callbacks.add(R)},K=k=>{k.defaultPrevented||k.detail?.[mr]?.()},$=(k,T,R)=>{let I=S();if(!L()||!I||!k?.action||k.action==="none"||k.action==="navigate"&&!le(k.navigation_path))return;let J={action:"tap",config:{entity:I.config.entity,tap_action:k}},B=b();J[qi]=()=>L()&&j(I)&&b()===B&&(!R||R()),T&&(J[mr]=T),I.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:J}))},q=k=>typeof k=="string"?fr(k):k&&typeof k=="object"&&Object.values(k).some(q),Q=async(k,T,R,I)=>{if(!I)return T;let J=!1,B=k.data,re=async oe=>Array.isArray(oe)?Promise.all(oe.map(re)):oe&&typeof oe=="object"?Object.fromEntries(await Promise.all(Object.entries(oe).map(async([be,fe])=>[be,await re(fe)]))):typeof oe!="string"||!fr(oe)?oe:new Promise(be=>{let fe={active:!0,entry:k};m.add(fe);let Ae=Y=>{fe.active&&(fe.active=!1,l(fe.timer),m.delete(fe),F(fe.unsubscribe),be(Y))};fe.cancel=()=>{J=!0,Ae(void 0)},fe.timer=o(fe.cancel,1e4),Promise.resolve(e.subscribeMessage(Y=>{Y?.error||!L()||R!==k.generation?fe.cancel():Ae(Y?.result)},{type:"render_template",template:oe,variables:{event:{data:B},user_id:t},report_errors:!0})).then(Y=>{fe.active?fe.unsubscribe=Y:F(Y)}).catch(fe.cancel)}),ye=await re(T);return J?(L()&&R===k.generation&&N(k,"paramètre Jinja invalide ou indisponible ; action annulée."),null):ye},te=()=>{u&&(l(u.timer),u=null)},ee=()=>{for(let k of f)u&&(l(k.idleTimer),k.idleTimer=void 0),!k.idleTimer&&!k.idleFired&&!u&&!A&&(k.idleTimer=o(()=>{if(k.idleTimer=void 0,s.now()<E+k.idleAfter){ee();return}L()&&(k.idleFired=!0,y=!0,O(k,{}))},Math.max(0,E+k.idleAfter-s.now())))},he=()=>{let k=u;if(!(!k||!L())){if(te(),!k.expected||b()===k.expected){let T=k.entry.generation;$(k.action,void 0,()=>k.entry.generation===T)}E=s.now(),ee()}},le=k=>{if(typeof k!="string"||!k||!/^(\/|\?|#)/.test(k)||k.startsWith("//"))return null;try{let T=new URL(k,r.location.href);return T.origin===r.location.origin?T.pathname+T.search+T.hash:null}catch{return null}},ne=async k=>{if(!L())return;let{rule:T}=k,R=k.generation,I=await Q(k,T.action,R,k.actionTemplate),J=k.returnAfter||T.return_on_false,B=J&&(T.return_mode==="action"||!!T.return_action),re=B?await Q(k,T.return_action,R,k.returnTemplate):null;if(!L()||R!==k.generation||!I||B&&!re)return;let ye=I.action==="navigate"?le(I.navigation_path):null;if(I.action==="navigate"&&!ye){N(k,"destination interne invalide.");return}let oe=J?u?.entry===k?u.origin:b():void 0,be=k.returnAfter,fe=()=>R===k.generation;if(!J){$(I,void 0,fe),E=s.now(),ee();return}let Ae=!1;$(I,()=>{if(Ae||!L()||R!==k.generation)return;if(Ae=!0,!ye&&!B){N(k,"le retour précédent nécessite une action de navigation.");return}let Y=B?re:{action:"navigate",navigation_path:oe,navigation_replace:!0};te(),u={entry:k,origin:oe,expected:ye,action:Y,deadline:be?s.now()+be:0},be&&(u.timer=o(he,be)),E=s.now(),ee()},fe)},O=(k,T)=>{if(!L())return;W(k),k.data=T;let R=k.generation,I=k.delay;I?k.delayTimer=o(()=>{k.generation===R&&ne(k)},I):ne(k)},G=(k,T)=>{if(T?.error){W(k),k.seeded=!1,k.initial=!1,N(k,"template invalide ; aucune action exécutée.");return}let R=k.onChange?v(T?.result):x(T?.result),I=R!==null&&R!==!1,J=k.value,B=k.seeded,re=k.initial!==!1;k.initial=!1,(I||!k.onChange)&&(k.value=R),k.seeded=!0,L()&&(I&&(B?R!==J:re&&k.rule.fire_on_load===!0)&&O(k,{}),I||(W(k),k.rule.return_on_false&&u?.entry===k&&he()))},D=()=>{L()&&u?.expected&&b()!==u.expected&&(te(),E=s.now(),ee())},ce=k=>{if(!(k.isTrusted===!1||!L())&&(E=s.now(),y)){y=!1;for(let T of f)T.idleFired=!1;ee()}},xe=()=>{C=!0;for(let k of d)k.seeded=!1,k.initial=!1,W(k)},ie=()=>{C=!1;for(let k of d)k.seeded=!1;u?.deadline&&(l(u.timer),u.timer=o(he,Math.max(0,u.deadline-s.now()))),E=s.now(),ee()},pe=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],ue={add(k){l(z),c.add(k),_e&&k.host.addEventListener("hass-action",K),u?.deadline&&u.deadline<=s.now()&&(l(u.timer),u.timer=o(he,0)),u||ee()},remove(k,T){c.delete(k),_e&&k.host.removeEventListener("hass-action",K),P===k&&(P=void 0),c.size||(l(z),T?ue.dispose():z=o(()=>ue.dispose(),2e4))},dispose(){if(!A){A=!0,l(z),te();for(let k of d)W(k),l(k.idleTimer);for(let k of g.values())k.active=!1,F(k.unsubscribe);for(let k of[...m])k.cancel();if(f.length)for(let k of pe)r.removeEventListener(k,ce,_);_e&&(r.removeEventListener("location-changed",D),r.removeEventListener("popstate",D),r.removeEventListener("hashchange",D)),e.removeEventListener?.("disconnected",xe),e.removeEventListener?.("ready",ie);for(let k of c)k.host.removeEventListener("hass-action",K);c.clear(),P=void 0,a()}}};for(let k of n){let T=k.trigger==="idle"?h(k.seconds):0,R={rule:k,number:d.length+1,generation:0,seeded:!1,onChange:k.on_change===!0,delay:h(k.delay),returnAfter:h(k.return_after),idleAfter:T,actionTemplate:q(k.action),returnTemplate:q(k.return_action)};d.push(R),k.trigger==="idle"&&f.push(R)}let _e=d.some(k=>k.returnAfter||k.rule.return_on_false),H=!1;if(ue.start=k=>{if(!(A||H)){if(k.hass.user?.id!==t){ue.dispose();return}H=!0;for(let T of d)if(T.rule.trigger!=="idle"){if(T.rule.trigger==="template"){if(typeof T.rule.template!="string"||!T.rule.template.trim())continue;T.subscription="template:"+T.rule.template,de(T.subscription,{type:"render_template",template:T.rule.template,variables:{user_id:t},report_errors:!0},R=>G(T,R));continue}k.hass.user?.is_admin&&(T.subscription="event:"+T.rule.event_type,de(T.subscription,{type:"subscribe_events",event_type:T.rule.event_type},R=>{L()&&S()?.hass.user?.is_admin&&w(R?.data,T.rule.event_data)&&O(T,R.data||{})}))}}},f.length)for(let k of pe)r.addEventListener(k,ce,_);return _e&&(r.addEventListener("location-changed",D),r.addEventListener("popstate",D),r.addEventListener("hashchange",D)),e.addEventListener?.("disconnected",xe),e.addEventListener?.("ready",ie),ue}var hr=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),s=r?"Code requis":"PIN required",o=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",s),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(S=>'<button type="button" data-digit="'+S+'">'+S+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let f=d.querySelector("form"),g=d.querySelector("input"),m=d.querySelector(".signature-pin-error"),h=d.querySelector("[data-reveal]"),b=d.querySelector("[data-clear]"),x=[...d.querySelectorAll("[data-digit]")],v=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=s,g.setAttribute("aria-label",o),g.placeholder=o,d.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),b.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),h.setAttribute("aria-label",c),v.setAttribute("aria-label",l),g.inputMode="none",g.readOnly=!0;let w=!1,_=!1,A=!1,z=()=>/^[0-9]+$/.test(g.value),E=()=>{g.disabled=h.disabled=w||_,x.forEach(S=>{S.disabled=w||_}),b.disabled=w||_||!g.value,v.disabled=w||_||!z()},C=()=>{g.type="password",h.setAttribute("aria-pressed","false"),h.setAttribute("aria-label",c)},u=()=>{A||(A=!0,g.value="",C(),d.open&&d.close(),d.remove(),a())},P=S=>{!w&&!_&&!A&&(g.value+=S,E(),g.focus())};x.forEach(S=>S.addEventListener("click",()=>P(S.dataset.digit))),b.addEventListener("click",()=>{g.value="",E(),g.focus()}),g.addEventListener("input",E),h.addEventListener("click",()=>{let S=g.type==="password";g.type=S?"text":"password",h.setAttribute("aria-pressed",String(S)),h.setAttribute("aria-label",S?r?"Masquer le code":"Hide PIN":c),g.focus()}),d.addEventListener("keydown",S=>{if(S.key==="Escape"){S.preventDefault(),S.stopPropagation(),u();return}w||_||S.ctrlKey||S.metaKey||S.altKey||(/^[0-9]$/.test(S.key)?(S.preventDefault(),P(S.key)):["Backspace","Delete"].includes(S.key)?(S.preventDefault(),g.value=S.key==="Delete"?"":g.value.slice(0,-1),E()):S.key==="Enter"&&S.target===g&&(S.preventDefault(),v.disabled||f.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",u);let y=S=>{let{left:L,right:N,top:F,bottom:W}=d.getBoundingClientRect();return S.target===d&&(S.clientX<L||S.clientX>N||S.clientY<F||S.clientY>W)},j=!1;d.addEventListener("pointerdown",S=>{j=y(S)}),d.addEventListener("pointercancel",()=>{j=!1}),d.addEventListener("click",S=>{let L=j&&y(S);j=!1,L&&(S.preventDefault(),S.stopPropagation(),u())}),d.addEventListener("cancel",S=>{S.preventDefault(),u()}),d.addEventListener("close",u),f.addEventListener("submit",async S=>{if(S.preventDefault(),A||w||_||!z()||!f.reportValidity())return;if(!n()){g.value="",m.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,_=!0,E();return}w=!0,m.hidden=!0;let L=g.value;g.value="",C(),E();try{let N=await i(L);if(A)return;N?(m.textContent=N,m.hidden=!1):u()}catch{if(A)return;m.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{w=!1,A||(E(),g.focus())}}),E(),e.append(d);try{d.showModal(),g.focus()}catch{u()}return{dialog:d,dismiss:u}},Fi=`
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
`;var It=new WeakMap,br=["hass-action","hass-more-info"];function xr(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function Oi(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var bl=[...new Set([...Fi.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function xl(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of bl)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=Fi,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function yr(e,t,n,i){let{host:a,options:r,user:s}=e,{index:o,available:l}=Oi(a,t);if(!l)return;if(!xr(r,s,o))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:d}=xl(a),f=e.hass.language||e.hass.locale?.language||"en",g=f.startsWith("fr"),m=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?Ti(String(r.code)):null),h={};return e.pending=h,new Promise((b,x)=>{let v=()=>{let A=Oi(a,t);return It.get(a)===e&&e.pending===h&&A.available&&A.index===o&&(!i||i())&&(!a.hass||a.hass.user?.id===s&&a.hass.connection===e.connection)};h.current=v;let _=hr({root:c,lang:f,available:v,onDismiss:()=>{e.pending===h&&(e.pending=void 0),d.remove(),b()},onSubmit:A=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return g?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(Ti(A)!==m.toLowerCase())return g?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!v())return g?"Commande expirée.":"Action expired.";try{b(n())}catch(z){x(z)}}});h.dismiss=_.dismiss})}function Ii(e,t,n){let i=It.get(e);return i?yr(i,t??e,n):n()}function $i(e){let t=It.get(e);if(t){It.delete(e),t.pending?.dismiss();for(let n of br)e.removeEventListener(n,t.intercept,!0)}}function vr(e,t,n){let i=t.pin,a=It.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if($i(e),!i||i.enabled===!1)return;let r=new WeakSet,s={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};s.intercept=o=>{if(r.delete(o))return;let l=o.composedPath()[0],{index:c}=Oi(e,l);if(!xr(i,s.user,c))return;o.preventDefault(),o.stopImmediatePropagation();let d=structuredClone(o.detail);if(d&&typeof d=="object")for(let f of Object.getOwnPropertySymbols(o.detail))d[f]=o.detail[f];yr(s,l,()=>{let f=new CustomEvent(o.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});r.add(f),l.dispatchEvent(f)},d?.[qi])},It.set(e,s);for(let o of br)e.addEventListener(o,s.intercept,!0)}var pt=e=>!!e&&!["unknown","unavailable"].includes(e.state),$t={manual:["Manuel","Manual"],pending:["En attente","Pending"],window:["Fenêtre ouverte","Window open"],override:["Forçage","Override"],rule:["Règle","Rule"],humidity:it.humidite,vacation:["Vacances","Vacation"],away:nt.away,night:nt.night,anticipation:["Retour anticipé","Preheating"],schedule:["Planning","Schedule"]};function Tn(e,t){let n=t[e.entity];if(!pt(n))return{};let i=t[e.automation_entity];if(i?.state==="off")return{source:"manual"};if(e.automation_entity&&i?.state!=="on")return{};let a=Tt(t[e.order_entity]?.state);if(!a||typeof a.order!="string")return{};if(a.manual===!0)return{source:"manual"};if(a.resume===!0)return{source:"pending"};let r=a.source==="rule"&&typeof a.rule=="string"?a.rule.trim():"";if(a.pending===!0)return r?{source:"pending",name:r}:{source:"pending"};let s=n.attributes?.temperature,o=n.state==="off"?"off":Number.isFinite(s)?n.state+";"+s:"";if(!o||!a.order)return{};if(a.order!==o)return{source:"manual"};let{source:l,profile:c,entity:d}=a,f=l==="override"&&typeof d=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(d)?t[d]?.attributes?.friendly_name:r||void 0;return{source:l,profile:c,name:f}}var yl={manual:"manual",window:"window",humidity:"humidite",vacation:"vacances",night:"night",away:"away",override:"home"};function wr(e,t,n){let{source:i,profile:a,name:r}=Tn(e,t);if(typeof i!="string"||!Object.hasOwn($t,i))return;let s=$t[i][n],o=yl[i];if(i==="pending"&&r)return{caption:s+" · "+r,tone:o};if(i==="manual")return{caption:n?"Manual setting":"Réglage manuel",tone:o};if(i==="away"||i==="night")return{caption:n?s+" mode":"Mode "+s,tone:o};if(["schedule","anticipation","override","rule"].includes(i)){if((a==="fixed"||typeof a=="string"&&Object.hasOwn(it,a))&&(o=a),i==="rule")return{caption:r||s,tone:o};let l=r||(o==="fixed"?n?"Fixed":"Fixe":it[o]?.[n]);if(l)return{caption:s+" · "+l,tone:o}}return{caption:s,tone:o}}var qn=[...Object.keys(nt),"vacances","avance_h"];function _r(e){let t=e?.avance_h,n=e?.vacances;if(!(!Number.isFinite(n)||n<10||n>25||!Number.isInteger(2*n)))return Number.isFinite(t)&&t>=0&&t<=24&&Number.isInteger(2*t)?t:0}async function kr(e,t){let n;if(!t.length)return new Map;try{n=(await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0})).response}catch{n={},await Promise.all(t.map(async a=>{try{n[a]=(await Nn(e,a)).week}catch{}}))}let i=new Map;for(let a of t)if(n?.[a])try{let r=Pt(n[a]);i.set(a,Re.map(s=>rt(r[s])))}catch{}return i}function ot(e,t,n,i,a){let r=p("button",t,e);return a?(r.setAttribute("aria-label",n),r.title=n,r.append(U("mdi:"+a))):M(r,n),r.onclick=i,r}function Wi(e,t,n,i,a=!1){let r=p("div","time-field",e);M(p("span","caption",r),t);let s=p("div","digits",r);function o(f,g,m){s.childElementCount&&M(p("span",null,s),":");let h=p("select",null,s);h.setAttribute("aria-label",t+" · "+f);for(let b=0;b<g;b++)h.add(new Option(String(b).padStart(2,"0"),b));return h.value=m,h}let l=o(i("heures","hours"),a?25:24,Math.floor(n/3600)),c=o(i("minutes","minutes"),60,Math.floor(n%3600/60)),d=n%60?o(i("secondes","seconds"),60,n%60):null;return r.append(U("mdi:clock-outline")),r.onclick=f=>{if(!f.target.closest("select")){l.focus();try{l.showPicker?.()}catch{}}},()=>{for(let f of d?[c,d]:[c])f.disabled=l.value==="24",f.disabled&&(f.value=0);return Number(l.value)*3600+Number(c.value)*60+Number(d?.value||0)}}function Ri(e,t,n=!1){let i=p("label","check",e),a=p("input",null,i);return a.type="checkbox",a.checked=n,M(p("span",null,i),t),a}function zr(e,t){if(e===ut)return t("Journée entière","All day");if(e%60)return Be(e);let n=e%3600/60;return e<3600?n+" min":Math.floor(e/3600)+" h"+(n?" "+String(n).padStart(2,"0"):"")}function Sr(e,t,n,i,a,r,s=!1){let o=s?" · "+t:"",l=p("div","adjust",e),c=ot(l,"decrease",a("Diminuer","Decrease")+o,()=>m(-1),"minus"),d=p("input",null,l);d.type="number",d.inputMode="decimal",d.step=s?i.step:"any",d.min=i.min,d.max=i.max,d.setAttribute("aria-label",t+" ("+i.unit+")"),d.value=n??"";let f=Number.isFinite(i.suggestion);f&&(d.placeholder="—"),M(p("span",null,l),i.unit);let g=ot(l,"increase",a("Augmenter","Increase")+o,()=>m(1),"plus");function m(h){let b=Number.isFinite(d.valueAsNumber)?d.valueAsNumber+h*i.step:i.suggestion??i.min;d.value=Math.max(i.min,Math.min(i.max,Number(b.toFixed(3)))),r()}return()=>{let h=d.valueAsNumber,b=f&&!d.value&&!d.validity.badInput;return c.disabled=b||h<=i.min,g.disabled=h>=i.max,b?null:d.validity.valid?h:NaN}}function Di(e,t,n){for(let i of e.querySelectorAll(".profile-temp")){let a=t(i.parentElement.dataset.tone);M(i,Number.isFinite(a)?n(a):""),i.hidden=!Number.isFinite(a)}}function vl(e,{row:t,t:n,reading:i,temp:a,bounds:r},s){let o=t.block?.data?.target,l=typeof o=="string"&&Object.hasOwn(nt,o),c=t.block?Ft(o)?l?o:typeof o=="number"?"fixed":"custom":null:"home",d=c,f=n("Profil","Profile");M(p("strong","profile-heading",e),f);let g=p("div","profile-grid",e);g.setAttribute("role","group"),g.setAttribute("aria-label",f);let m=[];function h(C,u){let P=ot(g,"choice","",()=>{d=C,s()});P.dataset.tone=C,jt[C]&&P.append(U("mdi:"+jt[C])),M(p("span","choice-name",P),u);let y=U("mdi:check");return y.className="tick",P.append(y),m.push(P),P}for(let[C,u]of Object.entries(nt)){let P=h(C,n(...u));p("strong","profile-temp",P)}Di(g,i,a);let b=h("fixed",n("Fixe","Fixed")),x=p("strong",null,b),v=o==="humidite"?n("Conserver l’ancien créneau","Keep existing slot"):String(o);c==="custom"&&h("custom",v);let w=p("div","fixed-value",e),_=n("Température fixe","Fixed temperature");M(p("span","caption",w),_);let A=[i(c),r.current,i("home")].find(C=>Number.isFinite(C)&&C>=r.min&&C<=r.max),z=Sr(w,_,typeof o=="number"?o:A,r,n,s);return{originalName:l?n(...nt[o]):c==="fixed"?a(o):o==="humidite"?n("le profil existant","existing profile"):o,read(){for(let u of m)u.setAttribute("aria-pressed",String(u.dataset.tone===d));w.hidden=d!=="fixed";let C=z();if(M(x,Number.isFinite(C)?a(C):"—"),d==="fixed"){if(!Number.isFinite(C))throw Error();return C}return d==="custom"?o:d}}}function wl(e,t,n){let{row:i,blocks:a,dayNames:r,day:s,t:o}=t,l=p("div","slot-heading",e);M(p("strong",null,l),r[s]);let c=p("span","caption",l),d=p("div","slot-actions",l),f=p("div","slot-editor",e),g=p("div","times",f),m=Wi(g,o("Début","Start"),i.start,o),h=Wi(g,o("Fin","End"),i.end,o,!0),b=vl(f,t,n),x=a[i.index-1],v=a[i.index+1],w=x&&Te(x.to)===i.start,_=v&&Te(v.from)===i.end,A=w||_?Ri(f,o("Ajuster les créneaux voisins","Adjust adjacent slots"),!0):null,z=Ri(f,""),E=!1;z.oninput=()=>{E=!0};let C=p("div","confirm",e),u="edit",P;function y(j){if(u=j,f.hidden=d.hidden=u!=="edit",C.replaceChildren(),u==="split"){let S=Math.floor((i.start+i.end)/120)*60;P=Wi(C,o("Heure de séparation","Split time"),S,o),M(p("div","pending-action",C),o("Les deux créneaux garderont le même profil.","Both slots will keep the same profile."))}u==="delete"&&M(p("strong",null,C),o("Supprimer ce créneau ?","Delete this slot?")),n()}if(i.block){if(Ft(i.block.data?.target)&&i.end-i.start>=120){let j=ot(d,"split",o("Diviser le créneau","Split slot"),()=>y("split"),"content-cut");M(p("span",null,j),o("Diviser","Split"))}ot(d,"delete",o("Supprimer le créneau","Delete slot"),()=>y("delete"),"trash-can-outline")}return{back:()=>u==="edit"?t.cancel():y("edit"),read(j){if(M(j,u==="delete"?o("Supprimer","Delete"):u==="split"?o("Diviser","Split"):o("Enregistrer","Save")),j.classList.toggle("danger",u==="delete"),u!=="edit"&&M(c,Be(i.start)+" – "+Be(i.end)),u==="delete")return a.filter((Q,te)=>te!==i.index);if(u==="split"){let Q=P();if(!(i.start<Q&&Q<i.end))throw Error();let te=a.slice();return te.splice(i.index,1,{...i.block,to:Be(Q)},{...i.block,from:Be(Q)}),te}let S=m(),L=h();M(c,i.block?L>S?zr(L-S,o):"—":o("Nouveau créneau","New slot"));let N=b.read(),F=S>i.start,W=L<i.end,K=i.block&&S>=i.start&&L<=i.end&&S<L&&(F||W)&&Ft(i.block.data?.target)&&N!==i.block.data.target,$=w&&S!==i.start||_&&L!==i.end;if(z.parentElement.hidden=!K,K){E||(z.checked=!$||F&&W);let Q=F&&W?o("avant et après","before and after"):F?o("avant","before"):o("après","after");M(z.nextElementSibling,o("Garder ","Keep ")+b.originalName+" "+Q)}let q=K&&z.checked;return A&&(A.parentElement.hidden=q||!$),N===null?null:sr(a,i.index,S,L,N,{link:!!A?.checked,keep:q})}}}function Ar(e,t){let{week:n,day:i,row:a,dayNames:r,t:s,zone:o,preview:l,cancel:c,submit:d}=t,f=p("div","editing",e),g=p("fieldset",null,f),m=n[Re[i]],h,b=c;if(a){g.setAttribute("aria-label",r[i]);let z=wl(g,{...t,blocks:m},A);h=()=>({[Re[i]]:z.read(_)}),b=z.back}else{M(p("legend",null,g),r[i]+" · "+s("Copier la journée","Copy day")),M(p("div","pending-action",g),s("Remplacer les jours sélectionnés","Replace the selected days"));let z=p("div","targets",g),E=Re.map((C,u)=>u!==i&&Ri(z,r[u]));h=()=>Object.fromEntries(Re.filter((C,u)=>E[u]?.checked).map(C=>[C,m]))}let x=t.actions??g,v=p("div","validation",x);v.setAttribute("role","status");let w=p("div","edit-footer",x);ot(w,"cancel",s("Annuler","Cancel"),b);let _=ot(w,"save",s("Enregistrer","Save"),()=>{let z=A();!z||_.disabled||d(z,_,g,v)});function A(){try{let z=h();if(Object.entries(z).some(([S,L])=>!L||L.some(N=>!Ft(N.data?.target)&&!n[S].includes(N)))){l(n),_.disabled=!0,M(v,a?z[Re[i]]?s("Attribue un profil au créneau voisin avant de l’ajuster.","Assign a profile to the adjacent slot before adjusting it."):s("Choisis un profil ou une température fixe.","Choose a profile or a fixed temperature."):s("Attribue un profil à chaque créneau avant de copier la journée.","Assign a profile to each slot before copying the day."));return}let E={...n,...z},C=qt(o),u=S=>rt(S[Re[C.day]]).find(L=>L.start<=C.time&&L.end>C.time).block,P=u(n),y=u(E),j=!!P!=!!y||P?.data?.target!==y?.data?.target;return M(v,j?s("Le créneau actif change. Le chauffage peut repasser en Auto.","The current slot changes. Heating may switch back to Auto."):""),l(E),_.disabled=!Object.keys(z).length||JSON.stringify(E)===JSON.stringify(n),E}catch{l(n),_.disabled=!0,M(v,s("Vérifie les horaires, les chevauchements et la température.","Check the times, overlapping slots and temperature."))}}return g.oninput=g.onchange=A,A(),f}function Cr(e,{data:t,attributes:n,reading:i,t:a,actions:r,cancel:s,submit:o}){let l=p("div","editing",e),c=p("fieldset","profile-editor",l);M(p("legend",null,c),a("Températures des profils","Profile temperatures")),M(p("span","caption",c),a("Pour tous les créneaux de cette pièce.","For every slot in this room."));let d={min:10,max:25,step:.5,unit:"°C"};function f(C,u,P,y,j=d){let S=p("div","profile-row",C);return S.dataset.tone=u,S.append(U("mdi:"+jt[u])),M(p("strong",null,S),P),Sr(S,P,y,j,a,E,!0)}let g=Object.entries(nt).map(([C,u])=>[C,f(c,C,a(...u),i(C))]),m=i("vacances"),h=p("div","vacation",c),b=f(h,"vacances",a("Vacances","Vacation"),m,{...d,suggestion:Math.min(17,i("away")??17)}),x=p("div","vacation-settings",h),v=f(x,"avance_h",a("Anticipation","Lead time"),Number.isFinite(t.avance_h)?t.avance_h:Number.isFinite(m)?0:2,{min:0,max:24,step:.5,unit:"h"}),w=p("span","caption",h),_=p("div","validation",r??c);_.setAttribute("role","status");let A=p("div","edit-footer",r??c);ot(A,"cancel",a("Annuler","Cancel"),s);let z=ot(A,"save",a("Enregistrer","Save"),()=>{let C=E();z.disabled||o(C,z,c,_)});function E(){let C=g.map(([F,W])=>[F,W()]),u={...t,...Object.fromEntries(C)},P=b(),y=Number.isFinite(P);x.hidden=!y;let j;if(y){u.vacances=P,j=v(),(j!==0||Object.hasOwn(t,"avance_h")||!Number.isFinite(m))&&(u.avance_h=j);let F=j===24?"24 h":zr(j*3600,a);M(w,Number.isFinite(j)?j>0?a("Reprise du planning "+F+" avant le retour.","Schedule resumes "+F+" before your return."):a("Aucune anticipation.","No early restart."):"")}else P===null&&Number.isFinite(m)&&(delete u.vacances,delete u.avance_h),M(w,P===null?a("Laissez ce champ vide pour conserver le profil Absent.","Leave blank to keep the Away profile."):"");let S=JSON.stringify(u),L=[...S].length,N=C.some(([,F])=>!Number.isFinite(F))||P!==null&&!y?a("Saisis des températures de 10 à 25 °C par pas de 0,5 °C.","Enter temperatures from 10 to 25 °C in 0.5 °C steps."):y&&!Number.isFinite(j)?a("Choisis de 0 à 24 h par pas de 30 min.","Choose 0 to 24 h in 30-minute steps."):L>(n?.max??255)||L<(n?.min??0)?a("Vérifie la longueur autorisée par l’assistant Texte.","Check the text helper length limits."):"";return M(_,N),z.disabled=!!N||S===JSON.stringify(t),S}return c.oninput=c.onchange=E,E(),l}var Fn=new WeakMap,Vi=[["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"],["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]],On=e=>e/ut*100+"%",In=e=>{let t=e?.data?.target;return e?typeof t=="number"?"fixed":Object.hasOwn(it,t)?t:"custom":"gap"},Wt=e=>!!e&&!["unknown","unavailable"].includes(e.state),Er=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function Hi(){let e=p("span","axis"),t=[0,6,12,18,24].map(a=>{let r=p("span","hour",e);return r.style.left=On(a*3600),M(r,a+" h"),r}),n=p("time","now",e);n.setAttribute("aria-current","time");let i=new ResizeObserver(()=>{let{left:a,right:r}=n.getBoundingClientRect();for(let s of t){let o=s.getBoundingClientRect();s.style.visibility=!n.hidden&&o.left<r+5&&o.right>a-5?"hidden":""}});return{axis:e,update(a){n.hidden=a==null,n.hidden||(e.style.setProperty("--now",On(a)),M(n,Be(a).slice(0,5))),i.disconnect(),i.observe(e)},dispose(){i.disconnect()}}}function Ki(e,t){p("span","marker",e).style.left=On(t)}function Ui(e,t,n,i,a){let r=p("span","segment",e);return r.style.width=On(t.end-t.start),r.dataset.tone=n,r.title=Be(t.start)+" – "+Be(t.end)+" · "+i,a&&(r.classList.add("editable"),r.onclick=s=>{s.stopPropagation(),a(t)}),r}function Bi(e,t,n,i,a){let r=p("button","icon-button "+t,e);return r.append(U("mdi:"+n)),r.setAttribute("aria-label",i),r.title=i,r.onclick=a,r}function Ji(e,t,n){let i=p("div","read-error",e);i.hidden=!0;let a=p("span",null,i);a.setAttribute("role","status"),M(a,t("Lecture du planning impossible.","Could not load the schedule."));let r=p("button","retry",i);return M(r,t("Réessayer","Retry")),r.onclick=n,i}function _l(e,t,n,i){let a=e.host,r=t.entity,s=Er(i),o=(Y,me)=>s?me:Y,l=Vi[s],c=i.config?.time_zone,d=i.config?.unit_system?.temperature||"°C",f=Ie(i,2).format,g=Y=>f(Y)+" "+d,m,h,b=Y=>Mn(h,t,Y),x=Y=>{if(!Y)return o("Hors plage","Outside schedule");let me=Y.data?.target;if(typeof me=="number")return g(me);if(!Object.hasOwn(it,me))return String(me??o("Actif","Active"));let ve=b(me);return it[me][s]+(Number.isFinite(ve)?" · "+g(ve):"")},v,w,_,A,z,E,C,u,P,y,j,S=!1,L=!!a.scheduleFocus?.profiles,N=a.scheduleFocus?.day,F=p("style");M(F,ir);let W=p("ha-card","schedule");W.classList.toggle("modal",!!a.closeSchedule),e.replaceChildren(F,W);let de=p("div","header",W),K=U("mdi:calendar-clock");p("span","icon",de).append(K);let $=p("div","title",de),q=p("div","name",$),Q=p("div","caption",$);Q.setAttribute("role","status");let te=p("div","setpoint",de);a.closeSchedule&&Bi(de,"close","close",o("Fermer","Close"),a.closeSchedule);let ee=a.closeSchedule?p("div","modal-body",W):W,he=p("div","summary",ee),le=p("div","current",he),ne=p("div","next",he),O=p("div","notice",ee);O.setAttribute("role","status");let G=Ji(ee,o,()=>re(!0)),D=p("div","week",ee),ce=Hi();D.append(ce.axis);let xe=Re.map((Y,me)=>{let ve=p("button","day",D);ve.setAttribute("aria-label",l[me]),ve.onclick=()=>{_=me,B()},M(p("span","weekday",ve),l[me].slice(0,3));let Pe=p("span","track",ve);return{button:ve,track:Pe}}),ie=p("div","detail",ee),pe=a.closeSchedule?p("fieldset","modal-actions",W):null;function ue(Y){v=Y,w=Y&&Re.map(me=>rt(Y.week[me]))}function _e(){let Y=A!=="slot"||_===y.day;ce.update(Y?y.time:null),D.querySelector(".marker")?.remove(),Y&&Ki(xe[y.day].track,y.time)}function H(Y){let me=!A&&R();Y.forEach((ve,Pe)=>{let{button:Me,track:ke}=xe[Pe];Me.setAttribute("aria-pressed",String(Pe===_)),Me.disabled=!!A,Me.toggleAttribute("data-today",Pe===y.day),ke.replaceChildren();let je=me?We=>{A||C||!R()||(_=Pe,be(We))}:null;for(let We of ve)Ui(ke,We,In(We.block),x(We.block),je)}),_e()}function k(Y){let{active:me,next:ve,day:Pe,offset:Me}=Ln(Y,y);if(le.replaceChildren(),ne.replaceChildren(),M(p("span","caption",le),o("Prévu maintenant","Scheduled now")),M(p("strong",null,le),x(me.block)),ve){let ke=Be(ve.start),je=Me?(Me===1?o("Demain","Tomorrow"):l[Pe])+" · "+ke:o("À ","At ")+ke;M(p("span","caption",ne),je),M(p("strong",null,ne),x(ve.block))}else M(p("span","caption",ne),o("Prochain changement","Next change")),M(p("strong",null,ne),o("Aucun","None"))}let T=()=>!a.preview&&!a.editMode,R=()=>T()&&!!v?.source&&Ot(i,r),I=()=>T()&&d==="°C"&&!!t.profiles_entity&&!!m;function J(Y){if(pe?.childElementCount&&(pe.replaceChildren(),ee.scrollTop=0),ie.replaceChildren(),ie.hidden)return;let me=R(),ve=I(),Pe=p("div","bar",ie);if(Y){let Me=p("div",null,Pe);M(p("strong",null,Me),l[_]),me||M(p("span","caption",Me),o("Créneaux en lecture seule","Read-only time slots"))}if(me||ve){let Me=p("div","day-tools",Pe);if(ve){let ke=o("Profils","Profiles"),je=Bi(Me,"profiles","tune-variant",ke,()=>oe());M(p("span",null,je),ke),je.disabled=!h}me&&Y?.some(ke=>ke.block)&&Bi(Me,"copy","content-copy",o("Copier la journée","Copy day"),()=>be())}for(let Me of Y??[]){let{start:ke,end:je,block:We}=Me,qe=p(me?"button":"div","slot",ie);qe.dataset.tone=In(We),y.day===_&&ke<=y.time&&je>y.time&&qe.setAttribute("aria-current","time"),p("span","dot",qe),M(p("span","hours",qe),Be(ke)+" – "+Be(je)),M(p("span","profile",qe),x(We)),me&&(qe.append(U(We?"mdi:pencil-outline":"mdi:plus")),qe.onclick=()=>be(Me))}}function B(Y){let me=!A&&_===y?.day;y=qt(c);let ve=i.states?.[r],Pe=i.states?.[t.climate_entity];K.icon=t.icon||"mdi:calendar-clock",typeof i.themes?.darkMode=="boolean"&&(W.style.colorScheme=i.themes.darkMode?"dark":"light"),M(q,t.name||ve?.attributes?.friendly_name||r||o("Planning","Schedule"));let Me=!L&&!!t.climate_entity&&!!t.order_entity;if(Q.classList.toggle("origin",Me),Me){let qe=wr({entity:t.climate_entity,order_entity:t.order_entity,automation_entity:t.automation_entity},i.states??{},s),Ue=qe?.caption||o("Origine indisponible","Source unavailable");M(Q,Ue),Q.dataset.tone=qe?.tone||"",Q.title=o("Origine de la consigne","Setpoint source")+" · "+Ue}else M(Q,L?o("Profils de chauffage","Heating profiles"):o("Planning hebdomadaire","Weekly schedule")),delete Q.dataset.tone,Q.removeAttribute("title");if(te.hidden=!t.climate_entity,!te.hidden){let qe=Pe?.attributes?.temperature,Ue=Wt(Pe)?Pe.state==="off"?o("Arrêt","Off"):Number.isFinite(qe)?g(qe):"—":"—";te.replaceChildren(),M(p("span","caption",te),o("Consigne","Setpoint")),M(p("strong",null,te),Ue)}let ke=i.states?.[t.profiles_entity];if(m!==ke&&(m=ke,h=d==="°C"?Tt(ke?.state):null,A==="slot"&&Di(ie,b,g)),L){D.hidden=he.hidden=!0,!A&&I()&&h&&oe(),M(O,A?"":o("Profils indisponibles","Profiles unavailable"));return}let je=Wt(ve)&&!!v;D.toggleAttribute("data-editing",A==="slot"),D.hidden=!je||A==="profiles",he.hidden=!je,ie.hidden=!je&&!I()&&A!=="profiles",pe&&(pe.hidden=ie.hidden),G.hidden=!P||!!A||!Wt(ve),M(O,r?Wt(ve)?P?"":v?t.profiles_entity&&!h?o("Profils indisponibles. Valeurs de secours affichées.","Profiles unavailable. Showing fallback values."):"":o("Chargement…","Loading…"):o("Planning indisponible","Schedule unavailable"):o("Choisis une entité de planning.","Select a schedule entity.")),_==null||Y?_=Re[N]?N:y.day:me&&(_=y.day);let We=[v,t,_,y.day,Math.floor(y.time/60),R(),I(),ve,ke];if(!(j&&We.every((qe,Ue)=>qe===j[Ue]))){if(j=We,je&&k(w),A){D.hidden||_e();return}if(Y&&je&&R()){let qe=w[_].find(Ue=>Ue.start===Y.start&&Ue.end===Y.end&&!!Ue.block==!!Y.block&&Ue.block?.data?.target===Y.block?.data?.target);if(qe)return be(qe);M(O,o("Planning modifié depuis l’affichage. Choisis un créneau.","The schedule has changed. Choose a time slot."))}je&&H(w),J(je?w[_]:void 0)}}async function re(Y=!1){if(L||E||C||!Wt(i.states?.[r]))return;if(A){S=!0;return}let me=a.scheduleFocus?.slot;C=!0,P=!1,S=!1,B();try{ue(await Nn(i,r))}catch{ue(void 0),P=!0}finally{C=!1,E||(me&&!P&&delete a.scheduleFocus.slot,Y&&!P&&a.onWeekChange?.(w),B(me))}}function ye(){if(L)return a.closeSchedule();if(A=!1,j=void 0,S)return ue(void 0),B(),re(!0);B()}function oe(){if(!I()||z||!h)return;let Y=t.profiles_entity,{state:me,attributes:ve}=m;A="profiles",ie.replaceChildren(),L||B();let Pe=Cr(ie,{data:h,attributes:ve,reading:b,t:o,actions:pe,cancel:ye,submit:(Me,ke,je,We)=>Ii(a,ke,async()=>{if(!(z||E||!T()||!ke.isConnected)){if(!I()||t.profiles_entity!==Y||i.states?.[Y]?.state!==me){M(We,o("Profils modifiés ailleurs. Annule puis rouvre les profils.","Profiles changed elsewhere. Cancel and reopen profiles."));return}z=je.disabled=!0,pe&&(pe.disabled=!0);try{await i.callService("input_text","set_value",{entity_id:Y,value:Me}),E||ye()}catch{E||M(We,o("Enregistrement impossible. Vérifie l’assistant Texte et tes droits.","Cannot save. Check the text helper and permissions."))}finally{z=je.disabled=!1,pe&&(pe.disabled=!1)}}})});pe?ee.scrollTop=0:Pe.scrollIntoView({block:"nearest"})}function be(Y){if(!R()||z||C)return;A=Y?"slot":"copy",j=void 0,D.toggleAttribute("data-editing",!!Y),ie.replaceChildren();let me=i.states?.[t.climate_entity]?.attributes,ve={unit:d,min:me?.min_temp??(d==="°F"?45:10),max:me?.max_temp??(d==="°F"?95:35),step:me?.target_temp_step>0?Number(me.target_temp_step):d==="°F"?1:.5,current:me?.temperature},Pe=Ar(ie,{week:v.week,day:_,row:Y,dayNames:l,t:o,reading:b,temp:g,bounds:ve,zone:c,actions:pe,preview:Me=>H(Re.map(ke=>rt(Me[ke]))),cancel:ye,submit:(Me,ke,je,We)=>Ii(a,ke,async()=>{if(z||E||!R()||!ke.isConnected)return;let qe=Yt=>{z=je.disabled=Yt,pe&&(pe.disabled=Yt)};qe(!0);let Ue=()=>!E&&R()&&Wt(i.states?.[r])&&ke.isConnected;try{let Yt=await cr(i,r,v.source,Me,Ue);if(!Ue())return;if(Yt.conflict){S=!0,a.onWeekConflict?.(),M(We,o("Planning modifié ailleurs. Annule pour charger la dernière version.","Schedule changed elsewhere. Cancel to load the latest version."));return}ue(Yt),S=!1,a.onWeekChange?.(w),A=!1,B()}catch{E||M(We,o("Enregistrement impossible. Vérifie le planning et tes droits.","Could not save. Check the schedule and your permissions."))}finally{qe(!1)}})});pe?ee.scrollTop=Math.max(0,ee.scrollHeight-Math.max(ee.clientHeight,ie.offsetHeight)):Pe.scrollIntoView({block:"nearest"})}function fe(){E||(document.hidden||B(),u=setTimeout(fe,6e4-Date.now()%6e4+25))}function Ae(){document.hidden||(B(),re())}return document.addEventListener("visibilitychange",Ae),fe(),re(),{rawConfig:n,lang:s,zone:c,unit:d,user:i.user,update(Y,me){let ve=i.states?.[r];if(i=Y,t=me,A&&(A==="profiles"?!T():!R())&&(A=!1,j=void 0,L))return a.closeSchedule();B(),ve!==i.states?.[r]&&re()},dispose(){E=!0,ce.dispose(),clearTimeout(u),document.removeEventListener("visibilitychange",Ae)}}}function Mr(e,t,n,i=t){let a=Fn.get(e),r=Er(n);!a||a.rawConfig!==i||a.lang!==r||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin?(a?.dispose(),Fn.set(e,_l(e,t,i,n))):a.update(n,t)}function Lr(e){Fn.get(e)?.dispose(),Fn.delete(e)}var Nr=`${ji}
${En}
.heating { padding:16px; --warm:var(--signature-heating-color,light-dark(#b84a16,#ffad7a)); --blue:var(--primary-color,#2681bc) }
.header { gap:10px; padding:0 0 15px; flex-wrap:wrap }
.header .icon { color:var(--warm); background:color-mix(in srgb,var(--warm) 11%,var(--surface)); width:42px; height:42px }
.title { min-width:138px; margin:0 }
.title .name { letter-spacing:-.15px }
.tab ha-icon { flex:none }
.title .caption { margin-top:3px }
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
@media(hover:hover) { button.row:hover:not(:disabled) { background:var(--control) } }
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
  .tab,.days button,.resume,select { min-height:44px }
  select { font-size:16px }
}
`;var Wn=new WeakMap,$n={...it,vacances:$t.vacation,avance_h:["Avance","Lead time"],fixed:["Fixe","Fixed"],gap:["Hors plage","Outside schedule"],custom:["Autre","Other"]},kl=["tune-variant","calendar-week","thermometer"],Pr=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function Oe(e,t,n){let i=p("span",t,e);return M(i,n),i}function Rt(e,t,n,i,a){let r=p("button",t,e);return i&&r.setAttribute("aria-label",i),r.dataset.key=n,r.onclick=a,r}function zl(e,t,n,i){let a=e.host,r=Pr(i),s=(H,k)=>r?k:H,o=i.config?.time_zone,l=i.config?.unit_system?.temperature||"°C",c=Vi[r],d=Ie(i,2).format,f=H=>Number.isFinite(H)?d(H)+"°":"—",g=H=>Object.hasOwn($n,H)?$n[H][r]:"—",m=[s("Consignes","Setpoints"),s("Plannings","Schedules"),s("Profils","Profiles")],h=0,b,x=-1,v="home",w,_=new Map,A=0,z=!1,E=!1,C,u=p("style");M(u,Nr);let P=p("ha-card","heating");e.replaceChildren(u,P);let y=p("div","header",P);p("span","icon",y).append(U(t.icon||"mdi:radiator"));let S=p("div","title",y),L=p("div","name",S),N=p("div","caption",S),F=p("div","tabs",y),W=m.map((H,k)=>{let T=Rt(F,"tab","tab"+k,H,()=>{let R=k===1&&h!==k;h=k,R&&!z?pe():ie()});return T.append(U("mdi:"+kl[k])),Oe(T,"",H),T}),de=Ji(P,s,()=>pe(!0)),K=p("div","body",P),$=Hi(),q=H=>i.states?.[H],Q=H=>H.name||q(H.entity)?.attributes?.friendly_name||H.entity,te=()=>a.preview||a.editMode;function ee(H){let k=q(H.entity),T=pt(k)?k.attributes:{},R=l==="°C"?Tt(q(H.profiles_entity)?.state):null,I=Ae=>Ae==="avance_h"?_r(R):l==="°C"?Mn(R,H,Ae):void 0,J=pt(q(H.schedule_entity))&&_.get(H.schedule_entity),B=k?.state!=="off"&&["heating","preheating"].includes(T.hvac_action),{source:re,profile:ye,name:oe}=Tn(H,i.states),be=re==="schedule"&&Object.hasOwn($n,ye)?g(ye):Object.hasOwn($t,re)?$t[re][r]:"—",fe=re==="pending"&&oe?be+" · "+oe:oe||be;return{item:H,climate:k,attrs:T,week:J,value:I,hasProfiles:!!R,heating:B,source:re,profile:ye,origin:fe,name:Q(H)}}function he(H,k,T=!1,R){if(w||(T?te()||!H.hasProfiles:!pt(q(H.item.schedule_entity))))return;let I=H.item.schedule_entity,J=!1;w=Pn(e,{...H.item,pin:t.pin},i,H.name,H.name+" · "+m[T?2:1],{focus:{day:k,profiles:T,slot:R},onConflict:()=>{J=!0},onWeekChange:B=>{E||(J=!1,_.set(I,B),z?pe():ie())},onClose:()=>{w=void 0,J&&!E&&!z&&(_.delete(I),pe(!0))}})}function le(H,k){let T=p("span","identity",H);p("span","disc",T).append(U(k.item.icon||"mdi:radiator")),Oe(T,"",k.name)}function ne(H,k){let T=k?.data?.target;return Number.isFinite(T)?T:Object.hasOwn(it,T)?H.value(T):void 0}function O(H,k,T,R,I){let J=p("span","track",H);if(!k.week){M(J,z&&k.item.schedule_entity?"…":"—");return}let B=[],re=h===1&&!te()&&Ot(i,k.item.schedule_entity)?ye=>he(k,T,!1,ye):null;for(let ye of k.week[T]){let{start:oe,end:be,block:fe}=ye,Ae=In(fe);I.add(Ae);let Y=ne(k,fe),me=Ui(J,ye,Ae,g(Ae)+(Y!=null?" "+f(Y):""),re);B.push(me.title),h===1&&be-oe>=3*3600&&Y!=null&&Oe(me,"temperature",f(Y))}J.setAttribute("aria-label",B.join(", ")),J.setAttribute("role","img"),T===R.day&&Ki(J,R.time)}function G(H,k,T){let R=p("div","row current headings",K);Oe(R,"",s("Pièce","Room")),Oe(R,"number",s("Mesure","Measured")),Oe(R,"number",s("Consigne","Target")),Oe(R,"reason",s("Origine","Source")),R.append($.axis),$.update(k.time),H.forEach((I,J)=>{let B=Rt(K,"row current","room"+J,null,()=>{!te()&&B.isConnected&&ze(i,a,I.item.entity,{action:"more-info"},B)});B.disabled=te()||!I.climate,B.disabled||B.setAttribute("aria-haspopup","dialog"),le(B,I);let re=Oe(B,"number measured",f(I.attrs.current_temperature)),ye=Z(I.attrs.current_humidity);ye!=null&&ye>=0&&ye<=100&&(Oe(re,"humidity",d(ye)+" %").title=s("Humidité relative","Relative humidity"));let oe=Oe(B,"number target",I.climate?.state==="off"?s("Arrêt","Off"):f(I.attrs.temperature));if(I.heating){let Y=p("span","flame",oe);Y.setAttribute("role","img"),Y.setAttribute("aria-label",s("En chauffe","Heating")),Y.append(U("mdi:fire"))}let be=p("span","reason",B),fe=Oe(be,"badge",I.origin);fe.dataset.source=I.source||"",fe.dataset.tone=I.profile||"";let Ae=I.week?ne(I,Ln(I.week,k).active.block):void 0;if(Ae!=null&&(I.climate?.state==="off"||Ae!==I.attrs.temperature)&&Oe(be,"caption",s("Prévu · ","Plan · ")+f(Ae)),O(B,I,k.day,k,T),B.disabled||B.append(U("mdi:chevron-right")),!B.disabled&&I.source==="manual"&&I.item.resume_action){let Y=s("Reprendre Auto","Resume auto"),me=p("div","manual-actions",K),ve=Rt(me,"resume","resume"+J,Y+" · "+I.name,()=>{!te()&&ve.isConnected&&Tn(I.item,i.states).source==="manual"&&ze(i,a,I.item.entity,I.item.resume_action,ve)});ve.append(U("mdi:restore")),Oe(ve,"",Y)}})}function D(H,k,T,R,I,J){let B=p("select",k,H);B.dataset.key=k,B.setAttribute("aria-label",T);for(let[re,ye]of R){let oe=p("option","",B);oe.value=re,M(oe,ye)}B.value=String(I),B.onchange=()=>{J(B.value),ie()}}function ce(H,k,T){let R=p("div","tools",K),I=s("Toutes les pièces","All rooms");D(R,"room-picker",s("Pièce","Room"),[[-1,I],...H.map((oe,be)=>[be,oe.name])],x,oe=>{x=Number(oe)});let J=b??k.day,B=H[x];if(B)Oe(R,"name",s("Semaine","Week"));else{let oe=p("div","days",R);c.forEach((be,fe)=>{let Ae=Rt(oe,"","day"+fe,be,()=>{b=fe,ie()});M(Ae,be.slice(0,3)),Ae.setAttribute("aria-pressed",String(J===fe))})}let re=p("div","row program headings",K);Oe(re,"",B?s("Jour","Day"):c[J]),re.append($.axis),$.update(B||J===k.day?k.time:null);function ye(oe,be){let fe=Rt(K,"row program","line"+be,oe.name+" · "+c[be],()=>he(oe,be));fe.dataset.key+="-"+oe.item.entity,fe.disabled=!pt(q(oe.item.schedule_entity)),fe.setAttribute("aria-haspopup","dialog"),B?Oe(fe,"name",c[be]):le(fe,oe),O(fe,oe,be,k,T),fe.disabled||fe.append(U("mdi:chevron-right"))}B?c.forEach((oe,be)=>ye(B,be)):H.forEach(oe=>ye(oe,J))}function xe(H,k){let T=qn.map(J=>[J,g(J)]);D(K,"profile-picker",s("Profil","Profile"),T,v,J=>{v=J});let R=p("div","row matrix headings",K);Oe(R,"",s("Pièce","Room"));let I=J=>"number"+(J===v?"":" other");for(let J of qn){let B=p("span",I(J),R);B.dataset.tone=J,Oe(B,"profile-label",g(J)).prepend(U("mdi:"+jt[J]))}H.forEach((J,B)=>{let re=Rt(K,"row matrix","profiles"+B,null,()=>he(J,k.day,!0));re.disabled=te()||!J.hasProfiles,re.disabled||re.setAttribute("aria-haspopup","dialog"),le(re,J);for(let ye of qn){let oe=J.value(ye),be=Oe(re,I(ye),ye==="avance_h"&&oe!=null?d(oe)+" h":f(oe));Number.isFinite(oe)&&(be.dataset.tone=ye),be.setAttribute("aria-label",g(ye)+" "+be.textContent)}re.disabled||re.append(U("mdi:chevron-right"))})}function ie(){let H=e.activeElement?.dataset.key,k=qt(o),T=t.items.map(ee);typeof i.themes?.darkMode=="boolean"&&(P.style.colorScheme=i.themes.darkMode?"dark":"light"),M(L,t.name||s("Chauffage","Heating"));let R=T.filter(B=>B.heating).length;M(N,T.length?s(`${R} pièce${R>1?"s":""} en chauffe sur ${T.length}`,`${R} of ${T.length} ${T.length===1?"room":"rooms"} heating`):"");let I=h===1&&T[x]?[T[x]]:T;if(de.hidden=z||h===2||!I.some(B=>!B.week&&pt(q(B.item.schedule_entity))),W.forEach((B,re)=>B.setAttribute("aria-pressed",String(h===re))),K.replaceChildren(),!T.length)return M(p("div","empty",K),s("Ajoutez une pièce dans Contenu.","Add a room under Content."));let J=new Set;if([G,ce,xe][h](T,k,J),J.size){let B=p("div",h?"legend":"legend today",K);for(let re of Object.keys($n))if(J.has(re)){let ye=p("span","",B);p("span","dot",ye).dataset.tone=re,Oe(ye,"",g(re))}}H&&!e.activeElement&&Array.from(K.querySelectorAll("[data-key]")).find(B=>B.dataset.key===H)?.focus({preventScroll:!0})}async function pe(H=!1){let k=++A,T=[...new Set(t.items.map(I=>I.schedule_entity).filter(I=>pt(q(I))&&(!H||!_.has(I))))];if(z=T.length>0,!z&&!H&&_.clear(),ie(),!z)return;let R=await kr(i,T);E||k!==A||(_=H?new Map([..._,...R]):R,z=!1,ie())}function ue(){E||(document.hidden||ie(),C=setTimeout(ue,6e4-Date.now()%6e4+25))}function _e(){document.hidden||pe()}return document.addEventListener("visibilitychange",_e),pe(),C=setTimeout(ue,6e4-Date.now()%6e4+25),{rawConfig:n,lang:r,zone:o,unit:l,user:i.user,locale:i.locale,update(H,k){let T=k.items.some((R,I)=>R.schedule_entity!==t.items[I]?.schedule_entity||R.schedule_entity&&q(R.schedule_entity)!==H.states?.[R.schedule_entity]);i=H,t=k,w?.update(i),T?pe():ie()},dispose(){E=!0,$.dispose(),w?.close(),clearTimeout(C),document.removeEventListener("visibilitychange",_e)}}}function jr(e,t,n,i=t){let a=Wn.get(e);!a||a.rawConfig!==i||a.lang!==Pr(n)||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin||a.locale?.number_format!==n.locale?.number_format?(a?.dispose(),Wn.set(e,zl(e,t,i,n))):a.update(n,t)}function Tr(e){Wn.get(e)?.dispose(),Wn.delete(e)}var qr=Lt+`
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
`;var Rn=new WeakMap,Sl=1,Al=2,Cl=4,El=8,Ml=new Set(["unavailable","unknown"]),Gi={open_cover:{direction:"opening",state:"open",end:100,feature:Sl},close_cover:{direction:"closing",state:"closed",end:0,feature:Al}};function Ll(e){let t=e?.state??"unavailable",n=!!e&&!Ml.has(t),i=e?.attributes,a=Z(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,s=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:s,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(s&Cl)}}function Xi(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var Nl={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function Pl(e){let t=p("div","illustrated-cover",e),n=p("div","window-frame",t),i=p("div","window-glass",n);i.setAttribute("aria-hidden","true"),p("span","window-bar",i),p("span","window-slats",i);let a=p("div","scale window-scale",n),r=p("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(s,o,l){r.min=String(s),r.max=String(o),r.step=String(l)},paint(s,o,l){l||(r.value=String(s)),r.setAttribute("aria-valuetext",o)}}}function jl(e,t,n){let i=e.host,a=t.entity,r=Ce(n),s=p("style");s.textContent=qr;let o=p("ha-card","cover");e.replaceChildren(s,o);let l=p("div","heading-row",o),c=p("button","heading",l),d=p("span","icon-box",c),f=U("mdi:window-shutter");p("span","icon",d).append(f);let g=Cn(l,d,i,t.mode_badge?.tap_action),m=p("span","words",c),h=p("span","name",m),b=p("span","subtitle",m),x=t.variant==="illustrated"?Pl(o):null;o.toggleAttribute("data-illustrated",!!x);let v=p("div","controls",o),w=p("button","step",v);w.append(U("mdi:chevron-down"));let _=p("button","position",v),A=p("span","setpoint",_),z=p("span","reading",A),E=p("span","unit",A),C=U("mdi:stop");C.classList.add("stop"),_.append(C);let u=p("button","step",v);u.append(U("mdi:chevron-up"));let P=x??Ye(o),{scale:y,input:j}=P;P.setBounds(0,100,1);let S,L,N,F,W,de,K;function $(){let le=K??W?.position??L.position,ne=le!=null?`${le} %`:Nl[L.state]?.[N?0:1]??"—";if(M(z,le??ne),M(E,le==null?"":"%"),A.toggleAttribute("data-text",le==null),o.toggleAttribute("data-open",le>0||L.moving||L.state==="open"),o.toggleAttribute("data-moving",L.moving),o.toggleAttribute("data-ruler",L.positionControl),x){let G=le??(L.state==="open"?100:L.state==="closed"?0:null);x.frame.toggleAttribute("data-position-known",G!=null),x.frame.style.setProperty("--opening",`${G??100}%`)}u.disabled=!!W||!Xi(L,Gi.open_cover),w.disabled=!!W||!Xi(L,Gi.close_cover);let O=L.moving&&!!(L.features&El);C.hidden=!O,_.disabled=!O||W?.service==="stop_cover",_.setAttribute("aria-label",O?`${N?"Arrêter":"Stop"} · ${ne}`:ne),y.hidden=!L.positionControl,j.disabled=y.hidden||!!W,y.hidden||P.paint(le,ne,K!=null)}function q(){clearTimeout(de),W=void 0}function Q(le,ne,O){K=void 0,ze(S,i,a,{action:"perform-action",perform_action:`cover.${le}`,target:{entity_id:a},...O==null?{}:{data:{position:O}}},ne)!==!1&&(q(),W={service:le,position:O,before:L},de=setTimeout(()=>{q(),$()},5e3)),$()}function te(le,ne){let O=Gi[le];W||!Xi(L,O)||(L.features&O.feature?Q(le,ne):Q("set_cover_position",ne,O.end))}w.addEventListener("click",()=>te("close_cover",w)),u.addEventListener("click",()=>te("open_cover",u)),_.addEventListener("click",()=>{_.disabled||Q("stop_cover",_)}),j.addEventListener("input",()=>{j.disabled||!Number.isInteger(j.valueAsNumber)||(K=j.valueAsNumber,$())}),j.addEventListener("change",()=>{let le=j.valueAsNumber;!j.disabled&&Number.isInteger(le)&&le>=0&&le<=100&&(le!==L.position||L.moving)?Q("set_cover_position",j,le):ee()});function ee(){K=void 0,$()}j.addEventListener("blur",ee),j.addEventListener("pointercancel",ee);function he(le,ne){S=le;let O=S.states?.[a];if(L=Ll(O),L.positionControl||(K=void 0),W){let{service:D,before:ce}=W;(!L.available||L.features!==ce.features||L.state!==ce.state||D!=="stop_cover"&&L.position!==ce.position)&&q()}N=(S.locale?.language||S.language||"").startsWith("fr");let G=String(ne.name||O?.attributes?.friendly_name||a||(N?"Volet":"Cover"));M(h,G),M(b,ne.subtitle),b.hidden=!ne.subtitle,c.disabled=!a,c.setAttribute("aria-label",[G,ne.subtitle].filter(Boolean).join(" · ")),ge(c,S,i,a,{...ne,tap_action:ne.tap_action??{action:"more-info"}}),j.setAttribute("aria-label",`Position · ${G}`),w.setAttribute("aria-label",N?"Fermer":"Close"),u.setAttribute("aria-label",N?"Ouvrir":"Open"),typeof S.themes?.darkMode=="boolean"&&(o.style.colorScheme=S.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",se(ne.color,"")),f.style.color=se(ne.icon_color,""),f.icon=ne.icon||O?.attributes?.icon||(L.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),g(S,ne,N),F?.remove(),F=Ee(S,ne,r),F&&d.append(F),Fe(o,S,ne,r),$()}return{rawConfig:n,variant:t.variant,card:o,update:he,dispose:q}}function Fr(e,t,n,i=t){let a=Rn.get(e);(!a||a.rawConfig!==i||a.variant!==t.variant||a.card.parentNode!==e)&&(a?.dispose(),a=jl(e,t,i),Rn.set(e,a)),a.update(n,t)}function Or(e){Rn.get(e)?.dispose(),Rn.delete(e)}var Ir=Lt+`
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
`;var Bn=new WeakMap,Zi={action:"more-info"},Tl={tap_action:{action:"toggle"},hold_action:Zi},$r=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],Dn=e=>!!e&&!["unknown","unavailable"].includes(e.state),Yi=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function Wr(e){let t=p("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,s)=>{t.disabled=!Dn(r),t.setAttribute("aria-label",s),t.setAttribute("aria-checked",String(r?.state==="on")),ge(t,n,i,a,Tl)}}function ql(e,t,n){let i=p("section","light",e),a=p("div","device-row",i),r=p("button","heading",a),s=U("mdi:lightbulb-outline");p("span","icon",r).append(s);let o=p("span","name",r),l=p("div","palette",a),c=Wr(a);l.setAttribute("role","group");let d,f,g=Yi($r[2][2]);function m(x,v){!Dn(f)||!vt(f)||ze(d,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:x}},v)}let h=$r.map(([x,v,w])=>{let _=p("button","swatch",l),A=Yi(w);return _.style.setProperty("--swatch",A),_.addEventListener("click",()=>m(w,_)),{button:_,hex:A,fr:x,en:v}}),b=p("input","color-picker",p("label","swatch custom-color",l));return b.type="color",b.value=g,b.addEventListener("change",()=>{let x=b.value.slice(1).match(/../g).map(v=>Number.parseInt(v,16));m(x,b),b.value=g}),(x,v)=>{d=x;let w=f;f=d.states?.[n];let _=v?"Lumière":"Light",A=wt(f),z=A&&Yi(A);f!==w&&z&&(g=z,b.value=z);let E=f?.state==="on";i.style.setProperty("--tone",E?z||"var(--yellow-color,#d89a43)":"var(--quiet)"),s.icon=E?"mdi:lightbulb-on":"mdi:lightbulb-outline",M(o,_),ge(r,d,t,n,{tap_action:Zi}),c(d,t,n,f,_),l.hidden=!vt(f),l.setAttribute("aria-label",v?"Couleurs de la lumière":"Light colors");for(let{button:C,hex:u,fr:P,en:y}of h)C.disabled=!Dn(f),C.setAttribute("aria-label",v?P:y),C.setAttribute("aria-pressed",String(z===u));b.disabled=!Dn(f),b.setAttribute("aria-label",v?"Choisir une autre couleur":"Choose another color")}}function Fl(e,t){let n=e.host,i=t.entity,a=Ce(t),r=p("style");r.textContent=Ir;let s=p("ha-card","humidifier");e.replaceChildren(r,s);let o=p("div","device-row",s),l=p("button","heading",o),c=p("span","icon-box",l),d=U("mdi:air-humidifier");p("span","icon",c).append(d);let f=p("span","name",l),g=Wr(o),m=p("output","setpoint",s),h=p("span","",m);M(p("span","unit",m),"%");let b=Ye(s),{scale:x,input:v}=b,w=p("div","bounds",s);w.setAttribute("aria-hidden","true");let _=p("span","",w),A=p("span","",w),z=t.light_entity&&ql(s,n,t.light_entity),E,C,u,P,y,j,S,L=K=>`${j(K)} %`;function N(){let K=u??P??C?.value;m.hidden=K==null,K!=null&&M(h,j(K));let $=!!C&&C.min<C.max;x.hidden=w.hidden=!$,v.disabled=!$||P!=null,$&&(M(_,L(C.min)),M(A,L(C.max)),b.paint(K,L(K),u!=null))}function F(){clearTimeout(y),P=void 0}v.addEventListener("input",()=>{v.disabled||!Number.isFinite(v.valueAsNumber)||(u=v.valueAsNumber,N())}),v.addEventListener("change",()=>{let K=v.valueAsNumber;u=void 0,!v.disabled&&Number.isFinite(K)&&K!==C.value&&K>=C.min&&K<=C.max&&ze(E,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:K}},v)!==!1&&(P=K,y=setTimeout(()=>{F(),N()},5e3)),N()});let W=()=>{u=void 0,N()};v.addEventListener("blur",W),v.addEventListener("pointercancel",W);function de(K){E=K;let $=E.states?.[i],Q=(E.locale?.language||E.language||"en").startsWith("fr");j=Ie(E,2).format;let te=t.name||$?.attributes?.friendly_name||i||(Q?"Humidificateur":"Humidifier");M(f,te),l.disabled=!i,ge(l,E,n,i,{...t,tap_action:t.tap_action??Zi}),g(E,n,i,$,te);let ee=Q?"Consigne d’humidité":"Target humidity";m.setAttribute("aria-label",ee),v.setAttribute("aria-label",ee),d.icon=t.icon||$?.attributes?.icon||($?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),s.toggleAttribute("data-on",$?.state==="on"),typeof E.themes?.darkMode=="boolean"&&(s.style.colorScheme=E.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",se(t.color,"")),d.style.color=se(t.icon_color,"");let he=C;C=Mi($),!C||he?.min!==C.min||he?.max!==C.max||he?.step!==C.step?(u=void 0,F(),C&&b.setBounds(C.min,C.max,C.step)):he.value!==C.value&&F(),z?.(E,Q),S?.remove(),S=Ee(E,t,a),S&&c.append(S),Fe(s,E,t,a),N()}return{config:t,card:s,update:de,dispose:F}}function Rr(e,t,n){let i=Bn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Fl(e,t),Bn.set(e,i)),i.update(n)}function Dr(e){Bn.get(e)?.dispose(),Bn.delete(e)}var Dt=`
:host { display:block; min-width:0 }
* { box-sizing:border-box }
:host([hidden]),[hidden] { display:none !important }
ha-card {
  --surface:${V.background};
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --reading-section-gap:9px;
  display:grid; gap:var(--reading-section-gap); min-width:0; padding:13px;
  color:var(--ink); background:var(--surface);
  border:${V.border};
  border-radius:${V.radius};
  box-shadow:${V.shadow};
  font-family:${V.fontFamily};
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
`;function Bt(e,t,n){if(!t.length)return[];let i=p("div","reading-sections",e);return t.map(a=>{let r=p(a.collapsible?"details":"section","reading-section",i),s=a.layout==="tile"&&!a.collapsible&&!!a.name;r.classList.toggle("section-tile",s),r.classList.toggle("section-inline",a.layout==="inline");let o=p(a.collapsible?"summary":"h3","section-title",r),l=p("span","section-caption",o);if(a.icon){let g=p("span","section-icon",l);g.append(U(a.icon)),r.style.setProperty("--section-tone",se(a.color,"var(--quiet)")),r.classList.add("with-icon"),s&&r.prepend(g)}let c=p("span",null,l);a.collapsible?(o.classList.add("section-summary"),o.append(U("mdi:chevron-right"))):o.hidden=!a.name;let d=p("div","section-items",r),f=a.items.map(g=>{let m=p(g.tap_action||g.entity&&n?"button":"div","section-reading",d),h=p("span","reading-dot",m);h.setAttribute("aria-hidden","true");let b=p("span","reading-name",m),x=p("span","reading-state",m);return g.tap_action&&!g.entity&&(m.classList.add("reading-action"),m.append(U("mdi:chevron-right"))),{row:m,dot:h,name:b,value:x}});return{title:c,rows:f,defaultAction:n,tile:s}})}function Ol(e,t){if(t.state!=null)return t.state;if(!t.entity)return"";let n=e.states[t.entity],i=t.attribute?n?.attributes[t.attribute]:n?.state;if(i==null||["unknown","unavailable"].includes(i))return"—";let a=Ne(e,t.entity,t.attribute);return!a.numeric||t.unit==null?a.text:[a.value,t.unit].filter(Boolean).join(" ")}function Vt(e,t,n,i){e.forEach(({title:a,rows:r,defaultAction:s,tile:o},l)=>{let c=t.sections[l];M(a,c.name),r.forEach(({row:d,dot:f,name:g,value:m},h)=>{let b=c.items[h],x=n.states[b.entity],v=b.name??(b.state==null?x?.attributes.friendly_name??b.entity:""),w=Ol(n,b);M(g,v),g.hidden=o||!v,M(m,w),m.hidden=w==null||w==="",o&&d.localName==="button"&&d.setAttribute("aria-label",[v||c.name,w].filter(Boolean).join(" · ")),f.hidden=!b.color,b.color&&d.style.setProperty("--reading-tone",se(b.color,"var(--quiet)")),b.tap_action?ge(d,n,i,b.entity,b):b.entity&&s&&ge(d,n,i,b.entity,{...b,tap_action:s})})})}var Br=Dt+`
.printer {
  --surface:${V.background};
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
  color:var(--ink); font-family:${V.fontFamily}; font-variant-numeric:tabular-nums; line-height:1.35;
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
  aspect-ratio:16 / 9; border-radius:${V.radius}; background:var(--control);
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
  display:grid; min-width:0; border:${V.border}; border-radius:${V.radius};
  background:var(--surface); box-shadow:${V.shadow}; font-size:var(--signature-caption-font-size,12px);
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
`;function Ze(e,t,n){let i=document.createElementNS("http://www.w3.org/2000/svg",t);for(let[a,r]of Object.entries(n))i.setAttribute(a,r);return e.append(i),i}function Vr(e,t){let n=Ze(e,"svg",{class:"reel",viewBox:"0 0 100 100","aria-hidden":!0,focusable:!1}),i=Ze(n,"defs",{});function a(w,_,A=!1){let z="ams-"+t+"-"+w,E=Ze(i,"linearGradient",{id:z,x2:A?0:1,y2:A?1:0});for(let[C,u,P=1]of _)Ze(E,"stop",{offset:C,"stop-color":u,"stop-opacity":P});return"url(#"+z+")"}let r=a("rim",[[0,"#9398a3"],[.22,"#f8f9fc"],[.6,"#e1e3e9"],[1,"#a5a9b5"]]),s=a("face",[[0,"#fafbff"],[.48,"#d7dae3"],[1,"#b8bdca"]],!0),o=a("shade",[[0,"#0a0c1a",.35],[.13,"white",.08],[.26,"white",.38],[.41,"white",0],[.74,"#121426",.1],[1,"#111324",.48]],!0),l=Ze(i,"pattern",{id:"ams-turns-"+t,width:2.7,height:100,patternUnits:"userSpaceOnUse"});Ze(l,"path",{d:"M1 0V100",stroke:"white","stroke-opacity":.32,"stroke-width":.7}),Ze(l,"path",{d:"M2 0V100",stroke:"black","stroke-opacity":.12,"stroke-width":.6});let c=Ze(n,"g",{transform:"rotate(6 50 50)"}),d=(w,_,A,z)=>Ze(c,"ellipse",{cx:w,cy:49,rx:_,ry:A,fill:z});d(25,17,42,r),d(28,16,41,s);let f=14,g=38,m=w=>`M29 ${49-w}H72V${49+w}H29A${w*.38} ${w} 0 0 1 29 ${49-w}Z`;Ze(c,"path",{d:m(f),fill:r});let h=Ze(c,"g",{class:"winding"}),b=["currentColor","url(#ams-turns-"+t+")",o].map(w=>Ze(h,"path",{fill:w}));Ze(c,"path",{class:"unknown-winding",d:"M36 35V63H53V35Z",fill:"currentColor"}),d(71,18,42,r),d(75,17,41,s);for(let w of[29,33,37]){let _=d(75,w*.395,w,"none");_.setAttribute("stroke","#9096a8"),_.setAttribute("stroke-width","1.2"),_.setAttribute("stroke-dasharray","1.3 2.8"),_.setAttribute("opacity",".55")}d(75,8.5,20,r),d(75.5,7.2,17.5,"#737986"),d(77,5.7,16,o);let x,v;return({percent:w,color:_})=>{if(_!==v&&(n.style.color=_||"var(--quiet)",v=_),w!==x&&(x=w,h.setAttribute("visibility",w>0?"visible":"hidden"),w>0)){let A=Math.sqrt(f**2+(g**2-f**2)*w/100),z=m(A);for(let E of b)E.setAttribute("d",z)}}}var Qi=new WeakMap,Hr=new WeakMap,Il=new Set(["pause","resume","stop"]),Kr=Object.freeze({}),Yr=new Set(["unknown","unavailable","offline"]),Ur={running:["Impression","Printing"],pause:["En pause","Paused"],prepare:["Préparation","Preparing"],slicing:["Tranchage","Slicing"],init:["Initialisation","Starting"],idle:["Au repos","Idle"],finish:["Terminée","Complete"],failed:["Échec","Failed"],canceled:["Arrêtée","Stopped"],offline:["Hors ligne","Offline"],unavailable:["Indisponible","Unavailable"],unknown:["Inconnu","Unknown"]},ea={printing:"running",paused:"pause",preparing:"prepare",completed:"finish",finished:"finish",cancelled:"canceled",stopped:"canceled",error:"failed"},$l=[["nozzle_entity","Buse","Nozzle","nozzle_target_entity","mdi:printer-3d-nozzle-outline"],["bed_entity","Plateau","Bed","bed_target_entity","mdi:radiator"],["chamber_entity","Enceinte","Chamber","chamber_target_entity","mdi:cube-outline"]],Wl=[["finish","Fin","Finished"],["duration","Durée","Duration"],["weight","Filament prévu","Planned filament"]],ta=new Set(["running","prepare","slicing","init","pause"]),Jr=/^(?:unknown|unavailable|empty|none|\?)$/i,Rl={s:1/60,min:1,h:60,d:1440},Vn={action:"more-info"},Dl={tap_action:Vn},Bl={action:"toggle"},Ht=e=>!!e&&!Yr.has(e.state),an=e=>!!e&&e!=="none"&&e.action!=="none";function Je(e,t=""){return p("button",("entity-info "+t).trim(),e)}function rn(e,t){let n=e?.[t];if(n?.platform!=="bambu_lab"||!n.device_id)return Kr;let i=Hr.get(e);if(!i){i=new Map;for(let[a,r]of Object.entries(e)){let{device_id:s,platform:o,translation_key:l}=r;if(!s||o!=="bambu_lab")continue;let c=a.startsWith("button.")&&Il.has(l),d=a.startsWith("image.")&&l==="cover_image";!c&&!d||(i.has(s)||i.set(s,{}),i.get(s)[l]??=a)}Hr.set(e,i)}return i.get(n.device_id)??Kr}function na(e,t){let n=Z(e?.state),i=Rl[e?.attributes?.unit_of_measurement??"min"];return n===null||n<0||!Number.isFinite(i)?null:Zr(Math.round(n*i),t)}function Zr(e,t){let n=Math.floor(e/60),i=new Intl.NumberFormat(t),a=e%60;return[n&&i.format(n)+" h",(a||!n)&&i.format(a)+" min"].filter(Boolean).join(" ")}function Qr(e,t,n){let i=e?.state;if(/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(i))return i;let a=Date.parse(i);if(!Number.isFinite(a))return null;let r=t.locale?.time_zone==="local"?void 0:t.config?.time_zone,s=t.locale?.time_format,o=s==="12"?!0:s==="24"?!1:void 0;return new Intl.DateTimeFormat(n,{hour:o===!1?"2-digit":"numeric",minute:"2-digit",timeZone:r,hour12:o}).format(a)}function Gr(e){let t=e?.state;return/^\d{4}-\d{2}-\d{2}[T ]/.test(t)?Date.parse(t):NaN}function Vl(e){let t=String(e??"").trim(),n=t.split(/_\d+(?:[.,]\d+)?-\d+(?:[.,]\d+)?mm_/i);if(n.length!==2)return t;let[i,a]=n.map(s=>s.replaceAll("_"," ").trim()),r=a.split(" ")[0];return r&&i.toLowerCase().startsWith(r.toLowerCase()+" ")?a.replace(" - "," · "):t}function Hl(e){let t=e?.attributes;if(!Ht(e))return{kind:"unavailable"};if(t?.empty===!0||e.state.toLowerCase()==="empty")return{kind:"empty"};let n=t?.color,i=/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(n)&&!(n.length===9&&n.endsWith("00"))?n.slice(0,7):null,a=[t?.name,e.state,t?.type].find(g=>typeof g=="string"&&g.trim()&&!Jr.test(g.trim()))?.trim()??"?",r=typeof t?.color_name=="string"?t.color_name.trim():"",s=t?.unknown===!0?"?":r&&!Jr.test(r)&&!a.toLowerCase().includes(r.toLowerCase())?a+" · "+r:a,o=Z(t?.remain),l=t?.remain_enabled!==!1&&o!==null&&o>=0&&o<=100?o:null,c=Z(t?.remaining_weight_g),d=Z(t?.tray_weight),f=c!==null&&c>=0?c:l!==null&&d>0?d*(l/100):null;return{kind:"spool",material:s,color:i,active:t?.active===!0,percent:l,weight:f}}function Kl(e){let t=p("span","device-icon",e),n=U("mdi:printer-3d");t.append(n);let i=Je(t,"model-preview"),a=p("img","",i);a.alt="",a.decoding="async",a.referrerPolicy="no-referrer";let r;function s(o){i.hidden=!o,n.hidden=o}return s(!1),a.addEventListener("load",()=>s(!!r)),a.addEventListener("error",()=>s(!1)),{icon:n,update(o,l,c,d){let f=Ht(o)?gt(o.attributes?.entity_picture):null,g=f?new URL(f):null;g?.origin===location.origin&&g.pathname.startsWith("/api/image_proxy/")&&g.searchParams.set("state",o.state);let m=g?.href;r!==m&&(r=m,s(!1),r?a.src=r:a.removeAttribute("src"));let h=c?"Agrandir l’image du modèle":"Enlarge model image";i.title!==h&&(i.title=h,i.setAttribute("aria-label",h)),d(i,l)}}}function Ul(e,t,n){let i=p("div","camera-frame",t),a=p("button","camera",i),r=p("img","",a);r.alt="",r.decoding="async",r.referrerPolicy="no-referrer";let s=p("span","camera-empty",a);s.append(U("mdi:video-off-outline"));let o=p("span","",s),l=p("div","camera-tools",i),c=p("span","camera-zoom",l);c.setAttribute("aria-hidden","true"),c.append(U("mdi:arrow-expand"));let d=p("span","",c),f,g,m,h,b=!1,x=!1;function v(){M(o,!f||b?h?"Caméra indisponible":"Camera unavailable":h?"Chargement de la caméra…":"Loading camera…")}function w(){if(!f||!x||document.visibilityState==="hidden")return;let z=new URL(f);z.pathname.startsWith("/api/camera_proxy/")&&z.origin===location.origin&&z.searchParams.set("_",Date.now()),r.src=z.href}function _(){clearInterval(g),g=void 0}function A(){_(),w(),x&&f&&n.startsWith("camera.")&&(g=setInterval(w,1e4))}return r.addEventListener("load",()=>{r.hidden=!1,s.hidden=!0}),r.addEventListener("error",()=>{b=!0,r.hidden=!0,s.hidden=!1,v()}),r.hidden=!0,{tools:l,connect(){m||x||(globalThis.IntersectionObserver?(m=new IntersectionObserver(([z])=>{!m||x===z.isIntersecting||(x=z.isIntersecting,A())}),m.observe(a)):(x=!0,A()))},disconnect(){m?.disconnect(),m=void 0,x=!1,_()},update(z,E){h=E;let C=z.states?.[n],u=Ht(C)?gt(C.attributes?.entity_picture):null;f!==u&&(f=u,b=!1,f||(r.removeAttribute("src"),r.hidden=!0,s.hidden=!1),A()),a.disabled=!C;let P=h?"Agrandir la caméra":"Enlarge camera";a.setAttribute("aria-label",P),M(d,h?"Agrandir":"Enlarge"),v(),ge(a,z,e,n,{tap_action:Vn})}}}function Jl(e,t,n){let i=p(n?"ha-card":"section","ams",e),a=p("header","ams-header",i);p("h3","",a).append(U(n?"mdi:record-circle-outline":"mdi:printer-3d-nozzle-outline"),"AMS");let s=Je(a,"humidity");n&&s.append(U("mdi:water-outline"));let o=p("span","",s),l=p("ul","spools",i);n&&l.style.setProperty("--trays",Math.min(4,t.length));let c=t.map((d,f)=>{let g=p("li","spool",l),m=Je(g,"spool-info"),h=p("span","spool-heading",m),b=n?null:p("span","swatch",h);b?.setAttribute("aria-hidden","true"),M(p("span","slot",h),`A${f+1}`);let x=n?Vr(h,f):null,v=p("strong","material",h),w=n?p("span","color-name",h):null,_=p("span","spool-amounts",m),A=p("strong","spool-percent",_),z=p("span","spool-weight",_);return{id:d,row:g,button:m,swatch:b,paintSpool:x,material:v,colorName:w,amounts:_,percent:A,weight:z}});return{humidity:s,humidityText:o,rows:c}}function Xr(e,t,n,i,a,r=!1){let s=p("div",r?"layer":"temperature",e),o=Je(s,"label");o.tabIndex=-1;let l=p("div","measure-value",s),c=t?Je(l,"measured"):p("span","measured",l),d=p("span","",c),f=p("small","",c),g=n?Je(l,r?"total":"target"):null,m=g?p("small","",g):null;return{group:s,id:t,targetId:n,fr:i,en:a,layer:r,label:o,measured:c,main:d,unit:f,target:g,targetValue:m}}function Gl(e,t){let n=t.variant==="combined",i=p("style");i.textContent=Br;let a=p("div",n?"printer combined":"printer");e.replaceChildren(i,a);let r=p("ha-card","printer-header",a),s=p("header","device",r),o=p("h2","",s),l=p("span","",o),c=n?p("span","print-badge",o):null,d=Je(c??o,"status");d.setAttribute("aria-live","polite");let f=Je(s,"job"),g=Kl(r),m=n?p("progress","progress",r):null;m&&(m.max=100);let h=p("div","summary-values",r),b=Je(c??h,"completion"),x=p("span","label",b),v=p("strong","",b),w=p("span","",v);M(p("small","",v)," %");let _=p("div","schedule",h),A=Je(_,"remaining"),z=p("span","label",A),E=p("strong","",A),C=Je(_,"eta"),u=n?p("span","label",C):null,P=n?p("strong","",C):C,y=t.layer_entity||t.total_layers_entity?Xr(h,t.layer_entity,t.total_layers_entity,"Couche","Layer",!0):null,j=p("div","timings",r),S=Je(j,"stage"),L=Je(j,"elapsed"),N=p("div","print-result",n?h:r),F=Wl.map(([ne,O,G])=>{let D=Je(N);return{key:ne,fr:O,en:G,row:D,label:p("span","label",D),value:p("strong","result-value",D)}}),W=n?p("ha-card","camera-panel",a):a,de=t.camera_entity?Ul(e.host,W,t.camera_entity):null,K=p(n?"div":"ha-card","temperatures",W),$=n?null:p("h3","",K),q=p("div","measures",K),Q=$l.filter(([ne])=>t[ne]).map(([ne,O,G,D,ce])=>{let xe=Xr(q,t[ne],t[D],O,G);if(n){let ie=p("span","temperature-heading");ie.append(U(ce),xe.label),xe.group.prepend(ie)}return xe});K.hidden=!Q.length,n&&(W.hidden=!de&&K.hidden),y&&Q.push(y);let te=t.ams_humidity_entity||t.ams_tray_entities?.length?Jl(a,t.ams_tray_entities??[],n):null,ee=p("footer","controls",a),he=[["pause","mdi:pause","Pause","Pause"],["stop","mdi:stop","Arrêter","Stop"],["light","mdi:lightbulb-outline","Lumière","Light"]].map(([ne,O,G,D])=>{let ce=ne==="light"&&de,xe=p("button",`command ${ne}`,ce?de.tools:ee),ie=U(O);return xe.append(ie),{key:ne,button:xe,icon:ie,label:p("span","",xe),fr:G,en:D}}),le=t.sections?.length?Bt(p("ha-card","",a),t.sections,Vn):[];return{config:t,card:a,modelPreview:g,name:l,job:f,status:d,camera:de,sections:le,values:h,completion:b,progressLabel:x,percentage:w,remaining:A,combined:n,bar:m,etaLabel:u,etaValue:P,remainingLabel:z,time:E,schedule:_,timings:j,eta:C,elapsed:L,stage:S,result:N,resultRows:F,readingsTitle:$,layer:y,rows:Q,ams:te,controls:ee,actions:he}}function Xl(e,t,n){let i=t.states?.[e.end_time_entity],a=Gr(i),r=Gr(t.states?.[e.start_time_entity]),s=a<=Date.now(),o=Number.isFinite(a)&&!s?null:Qr(i,t,n),l=s&&a>=r?Math.round((a-r)/6e4):null,c=na(t.states?.[e.elapsed_time_entity],n);return{finish:[o,e.end_time_entity],duration:[c??(l===null?null:Zr(l,n)),c===null?e.start_time_entity:e.elapsed_time_entity]}}function Yl(e,t,n,i,a,r,s,o){if(r!=="finish"&&!(e.combined&&s)){e.result.hidden=!0;return}let l=Ne(n,t.filament_weight_entity),c=r==="finish"?Xl(t,n,i):{};c.weight=[l.numeric?l.text:null,t.filament_weight_entity];for(let{key:d,fr:f,en:g,row:m,label:h,value:b}of e.resultRows){let[x,v]=c[d]??[null];m.hidden=x===null,M(h,a?f:g),M(b,x),o(m,v)}e.result.hidden=e.resultRows.every(({row:d})=>d.hidden)}function Zl(e,t,n,i,a,r,s){let o=!t.entity||r!=="idle"&&!Yr.has(r),l=z=>n.states?.[t[z]],c=Z(l("progress_entity")?.state),d=c===null?null:Math.max(0,Math.min(100,c)),f=na(l("remaining_time_entity"),i),g=Qr(l("end_time_entity"),n,i),m=na(l("elapsed_time_entity"),i),h=!t.entity||ta.has(r),b=l("stage_entity");Yl(e,t,n,i,a,r,h,s);let x=e.combined?h:o&&e.result.hidden;e.completion.hidden=!x||d===null,e.bar&&(e.bar.hidden=e.completion.hidden,e.bar.setAttribute("aria-label",a?"Progression":"Progress"),!e.bar.hidden&&e.bar.getAttribute("value")!==String(d)&&(e.bar.value=d)),e.remaining.hidden=!x||f===null||!h,e.eta.hidden=!x||!g||!h||r==="pause",e.schedule.hidden=e.remaining.hidden&&e.eta.hidden,e.layer&&(e.layer.group.hidden=!o),e.values.hidden=(e.combined?e.result.hidden:e.completion.hidden)&&e.schedule.hidden&&(!e.layer||e.layer.group.hidden),e.elapsed.hidden=!x||m===null;let v=Ht(b)?$e(n,t.stage_entity):"",w=b?.state?.toLowerCase(),_=v===e.status.textContent||(ea[w]??w)===r;e.stage.hidden=!x||!h||!v||_,e.timings.hidden=e.elapsed.hidden&&e.stage.hidden,M(e.progressLabel,a?"Progression":"Progress"),M(e.remainingLabel,a?e.combined?"Temps restant":"Restant":"Remaining");let A="";d!==null&&(A=d===c?Ne(n,t.progress_entity).value:He(n,d,t.progress_entity)),M(e.percentage,A),M(e.time,f),e.etaLabel&&M(e.etaLabel,a?"Fin prévue":"ETA"),M(e.etaValue,e.combined?g:(a?"Fin à ":"Ends at ")+(g??"")),M(e.elapsed,(a?"Écoulé ":"Elapsed ")+(m??"")),M(e.stage,v),s(e.completion,t.progress_entity),s(e.remaining,t.remaining_time_entity),s(e.eta,t.end_time_entity),s(e.elapsed,t.elapsed_time_entity),s(e.stage,t.stage_entity)}function Ql(e,t,n,i,a,r){let s=n.states?.[t.light_entity],o=r==="pause",l=rn(n.entities,t.entity),c=m=>t[`${m}_action`]??(l[m]?{action:"perform-action",perform_action:"button.press",target:{entity_id:l[m]}}:void 0),d=c("pause"),f=c("resume"),g=c("stop");typeof g=="string"&&(g={action:g}),an(g)&&g.confirmation==null&&(g={...g,confirmation:{text:a?"Arrêter cette impression ?":"Stop this print?"}});for(let{key:m,button:h,icon:b,label:x,fr:v,en:w}of e.actions){let _=m==="pause",A=m==="light",z=_&&o?"resume":m,E=_?o?f:d:A?Bl:g;h.hidden=_?!an(d)&&!an(f):A?!t.light_entity:!an(g);let C=r==="running"||o||!_&&r==="prepare";e.combined&&!A&&!C&&(h.hidden=!0);let u=t[`${z}_action`]==null&&l[z],P=u?n.states?.[u]?.state:void 0;if(h.disabled=A?!Ht(s):!an(E)||!C||!!u&&(!P||P==="unavailable"),A){let y=s?.state==="on";h.setAttribute("aria-pressed",String(y)),h.setAttribute("aria-label",a?v:w),h.title=a?v:w,b.icon=y?"mdi:lightbulb-on":"mdi:lightbulb-outline"}_&&(b.icon=o?"mdi:play":"mdi:pause"),M(x,_&&o?a?"Reprendre":"Resume":a?v:w),ge(h,n,i,A?t.light_entity:t.entity,A?{tap_action:E,hold_action:Vn}:{tap_action:E})}e.controls.hidden=e.actions.every(({button:m})=>m.hidden||m.parentElement!==e.controls)}function eo(e,t,n,i){let a=Qi.get(e);(!a||a.config!==i)&&(a?.camera?.disconnect(),a=Gl(e,i),Qi.set(e,a));let r=n.locale?.language||n.language||"en",s=(n.language||r).startsWith("fr"),o=(m,h)=>{h&&ge(m,n,e.host,h,Dl)},l=n.states?.[t.entity]?.state?.toLowerCase()??"unavailable",c=Object.hasOwn(ea,l)?ea[l]:l,d=n.states?.[t.job_entity];M(a.name,t.name||(s?"Imprimante 3D":"3D printer"));let f=rn(n.entities,t.entity).cover_image;a.modelPreview.icon.icon=t.icon||"mdi:printer-3d",a.modelPreview.update(c==="idle"?void 0:n.states?.[f],f,s,o),a.job.hidden=!Ht(d)||c==="idle",M(a.job,a.combined?Vl(d?.state):d?.state),a.combined&&(a.job.title=d?.state??""),a.card.dataset.status=c,a.status.hidden=!t.entity;let g=Object.hasOwn(Ur,c)&&Ur[c][s?0:1];M(a.status,a.combined&&c==="running"?s?"En cours":"Printing":g||$e(n,t.entity)),o(a.status,t.entity),o(a.job,t.job_entity),a.camera?.connect(),a.camera?.update(n,s),Zl(a,t,n,r,s,c,o),a.readingsTitle&&M(a.readingsTitle,s?"Températures":"Temperatures");for(let m of a.rows){let h=a.combined&&m.layer?s?"Couches":"Layers":s?m.fr:m.en;M(m.label,h);let b=Ne(n,m.id),x=b.numeric?b.value:"—",v=!m.layer&&b.unit?" "+b.unit:"";if(M(m.main,x),M(m.unit,v),m.id&&m.measured.setAttribute("aria-label",h+" "+x+v),o(m.label,m.id??m.targetId),o(m.measured,m.id),m.target){let w=Ne(n,m.targetId),_=Z(n.states?.[m.targetId]?.state),A=!m.layer&&_===(w.unit==="°F"?32:0),z=!ta.has(c)||A&&m.targetId===t.chamber_target_entity;m.target.hidden=!m.layer&&(!w.numeric||!a.combined&&z);let E=m.layer?w.value:w.text;if(a.combined&&!m.layer){A&&(E=s?"Arrêt":"Off");let C=w.numeric&&!A&&!!v&&b.unit===w.unit;m.group.toggleAttribute("data-shared-unit",C),m.group.toggleAttribute("data-long-values",C&&x.length+w.value.length>6)}if(!m.target.hidden){let C=m.layer?s?"Nombre total de couches":"Total layers":h+" · "+(s?"Cible":"Target");M(m.targetValue," / "+E),m.target.setAttribute("aria-label",C+" "+E),m.layer||(m.target.title=(s?"Cible ":"Target ")+E),o(m.target,m.targetId)}}}if(a.ams){let m=Ne(n,t.ams_humidity_entity);a.ams.humidity.hidden=!t.ams_humidity_entity||!m.numeric,M(a.ams.humidityText,(s?"Humidité ":"Humidity ")+m.text),o(a.ams.humidity,t.ams_humidity_entity);let h=Ie(n,0);for(let b of a.ams.rows){let x=Hl(n.states?.[b.id]),v=x.active&&ta.has(c);b.row.dataset.kind=x.kind,b.row.toggleAttribute("data-active",!!v);let w=x.kind==="empty"?s?"Vide":"Empty":x.material||"—";if(b.paintSpool){b.paintSpool(x);let[_,...A]=w.replace(/^Bambu(?: Lab)?\s+/i,"").split(" · ");M(b.material,_),M(b.colorName,A.join(" · ")),b.button.title=w,b.button.setAttribute("aria-current",v?"true":"false"),b.row.toggleAttribute("data-low",x.percent!=null&&x.percent<=5),b.row.toggleAttribute("data-unknown",x.kind==="spool"&&x.percent==null)}else b.swatch.style.setProperty("--spool",x.color??""),M(b.material,w);b.percent.hidden=x.percent==null,b.weight.hidden=x.weight==null,b.amounts.hidden=b.percent.hidden&&b.weight.hidden,b.percent.hidden||M(b.percent,h.format(x.percent)+" %"),b.weight.hidden||M(b.weight,h.format(x.weight)+" g"),o(b.button,b.id)}}Ql(a,t,n,e.host,s,c),Vt(a.sections,t,n,e.host)}function to(e){Qi.get(e)?.camera?.disconnect()}var ec=Ct+Dt+`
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
`,no=new WeakMap,ia=e=>e&&(e.action??e)!=="none";function io(e,t){if(ia(t))return p("button","measure-action",e)}function ao(e,t,n,i,a,r,s){e&&(e.setAttribute("aria-label",[r,s].filter(Boolean).join(" · ")),ge(e,t,n,i,{tap_action:a}))}function tc(e,t){let n=p("style");n.textContent=ec;let i=p("ha-card");i.classList.toggle("side-sections",t.sections_position==="side"&&!!t.sections?.length),e.replaceChildren(n,i);let a=p("div","heading",i),r=[t.tap_action,t.hold_action,t.double_tap_action].some(ia),s=p(r?"button":"div","identity",a),o=p("span","icon",s),l=U("mdi:gauge");o.append(l);let c=p("span",null,s),d=p("span","name",c),f=p("span","subtitle",c),g=p(ia(t.badge?.tap_action)?"button":"span","badge",a),m=p("div","gauge-area",i),h=p("div","gauge",m),b=io(m,t.value_tap_action),x=p("div","face",h),{paintDial:v}=At(x),w=p("div","reading",x),_=p("span","label",w),A=p("div","number",w),z=p("span",null,A),E=p("span","unit",A),C=p("div","bounds",h),u=p("span",null,C),P=p("span",null,C),y=p("dl","measurements",i),j=(t.information??[]).map(L=>{let N=p("div",null,y),F=p("dt","measurement-name",N),W=p("dd","measurement-value",N);return{description:F,value:p("span",null,W),unit:p("span","unit",W),action:io(N,L.tap_action)}});y.hidden=!j.length;let S=Bt(i,t.sections??[]);return{config:t,card:i,heading:a,identity:s,icon:o,glyph:l,name:d,subtitle:f,badge:g,gauge:h,paintDial:v,label:_,value:z,unit:E,lower:u,upper:P,gaugeAction:b,measurements:j,sections:S}}function ro(e,t,n){let i=Ne(t,n.entity,n.attribute);M(e.value,i.numeric?i.value:"—");let a=i.numeric?n.unit??i.unit:"";return M(e.unit,a),a}function oo(e,t,n,i){let a=no.get(e);(!a||a.config!==i)&&(a=tc(e,i),no.set(e,a));let r=n.states[t.entity],s=r?.attributes.friendly_name??t.entity,o=(n.language||n.locale?.language||"").startsWith("fr"),l=t.name||s||(o?"Jauge":"Gauge"),c=t.label||s||l;a.card.style.setProperty("--tone",se(t.color)),a.glyph.icon=t.icon||r?.attributes.icon||"mdi:gauge",M(a.name,l),a.name.hidden=t.show_name===!1,M(a.subtitle,t.subtitle),a.subtitle.hidden=!t.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let d=Ee(n,t);d&&a.icon.append(d),a.icon.hidden=t.show_name===!1&&!d,a.identity.hidden=a.name.hidden&&a.subtitle.hidden&&a.icon.hidden,a.identity.localName==="button"&&ge(a.identity,n,e.host,t.entity,t);let f=t.badge,g=f?.name||(f?.entity?$e(n,f.entity):"");M(a.badge,g),a.badge.hidden=!g,a.heading.hidden=a.identity.hidden&&a.badge.hidden,a.badge.style.setProperty("--badge-tone",se(f?.color,"var(--quiet)")),a.badge.localName==="button"&&ge(a.badge,n,e.host,f.entity??t.entity,f);let{min:m=0,max:h=100}=t,b=t.attribute?r?.attributes[t.attribute]:r?.state,x=Z(b),v=x===null?null:Math.max(0,Math.min(1,(x-m)/(h-m)));a.paintDial(v||null),M(a.label,c);let w=ro(a,n,t),_=[a.value.textContent,w].filter(Boolean).join(" ");ao(a.gaugeAction,n,e.host,t.entity,t.value_tap_action,c,_);let A=t.unit??(t.attribute?"":r?.attributes.unit_of_measurement??""),z=Ie(n,6),E=C=>[z.format(C),A].filter(Boolean).join(" ");if(M(a.lower,E(m)),M(a.upper,E(h)),x===null)for(let C of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(C);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",m),a.gauge.setAttribute("aria-valuemax",h),a.gauge.setAttribute("aria-valuenow",Math.max(m,Math.min(h,x))),a.gauge.setAttribute("aria-valuetext",_);a.measurements.forEach((C,u)=>{let P=t.information[u],y=P.name||n.states[P.entity]?.attributes.friendly_name||P.entity;M(C.description,y);let j=ro(C,n,P),S=[C.value.textContent,j].filter(Boolean).join(" ");ao(C.action,n,e.host,P.entity,P.tap_action,y,S)}),Vt(a.sections,t,n,e.host)}var nc=Dt+`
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
`,so=new WeakMap,lo="mdi:format-list-bulleted";function ic(e,t){let n=p("style");n.textContent=nc;let i=p("ha-card");e.replaceChildren(n,i);let a=p("header","details-heading",i);a.hidden=t.show_name===!1,i.classList.toggle("headingless-details",a.hidden);let r=p("span","details-icon",a),s=U(lo);r.append(s);let o=p("h2","details-name",a),l=Bt(i,t.sections??[]);return{config:t,card:i,icon:r,glyph:s,name:o,sections:l}}function co(e,t,n,i){let a=so.get(e);(!a||a.config!==i)&&(a=ic(e,i),so.set(e,a));let r=(n.language||n.locale?.language||"").startsWith("fr");M(a.name,t.name||(r?"Détails":"Details")),a.glyph.icon=t.icon||lo,a.card.style.setProperty("--tone",se(t.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let s=Ee(n,t);s&&a.icon.append(s),Vt(a.sections,t,n,e.host)}var ac=`
:host { display:block; min-width:0; height:100% }
* { box-sizing:border-box }
ha-card {
  --radius:${V.radius};
  --square-surface:${V.background};
  display:block; position:relative; isolation:isolate; height:100%; min-height:120px;
  background:var(--square-surface); color:var(--primary-text-color);
  border:${V.border};
  border-radius:var(--radius);
  box-shadow:${V.shadow};
  font-family:${V.fontFamily};
}
ha-card.tint { background:color-mix(in srgb,var(--dp-accent) 16%,var(--square-surface)) }
button { margin:0; padding:0; border:0; font:inherit; color:inherit; background:none; cursor:pointer; text-align:start; touch-action:manipulation }
button:focus-visible { outline:2px solid var(--primary-color,#03a9f4); outline-offset:-2px }
.surface { position:absolute; inset:0; width:100%; height:100%; border-radius:max(0px,calc(var(--radius) - 1px)) }
@media (hover:hover) { .square:not(.no-hover) .surface:hover { background:color-mix(in srgb,currentColor calc(${V.hoverOpacity} * 100%),transparent) } }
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
`,uo=new WeakMap;function Ve(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function rc(e){let t=uo.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=ac;let i=Ve("ha-card","square"),a=Ve("button","surface"),r=Ve("div","body"),s=Ve("span","main-icon"),o=Ve("div","title"),l=Ve("button","value"),c=Ve("span","number"),d=Ve("span","unit");l.append(c,d);let f=Ve("button","secondary"),g=Ve("span","art");g.setAttribute("aria-hidden","true");let m=Ve("div","footer"),h=Ve("div","buttons"),b=Ve("span","alert");m.append(f,h),r.append(s,o,l,g,m),i.append(a,r,b),e.replaceChildren(n,i);let x={card:i,body:r,surface:a,icon:s,title:o,value:l,number:c,unit:d,secondary:f,art:g,buttons:h,alert:b,subViews:new Map};return uo.set(e,x),x}function oc(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function sc(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function lc(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function cc(e,t,n,i){let{buttons:a,card:r,subViews:s}=e,o=oc(n),l=o.filter(m=>Xe(i,m.visibility,m.entity)),c=new Set(l.map(m=>m.index));for(let[m,h]of s)c.has(m)||(h.element.remove(),s.delete(m));let d=null;for(let m of l){let h=s.get(m.index);if(!h){let P=Ve("button","sub"),y=Ve("span","sub-icon"),j=Ve("span","sub-label"),S=Ve("span","sub-alert");P.append(y,j,S),h={element:P,icon:y,label:j,badge:S},s.set(m.index,h)}let{element:b,icon:x,label:v,badge:w}=h;b.dataset.position=String(m.index+1),b.dataset.pinIndex=String(m.index+1),(b.previousElementSibling!==d||b.parentNode!==a)&&a.insertBefore(b,d?d.nextElementSibling:a.firstElementChild),d=b;let _=i.states?.[m.entity],A=m.type==="switch",z=m.name??_?.attributes?.friendly_name??m.entity??"",E=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&E.push(z),(m.show_state||m.attribute)&&E.push(ct(i,m.entity,m));let C=E.join(" · ");M(v,C),v.hidden=!C||A,b.setAttribute("aria-label",[z,...E.filter(P=>P!==z)].filter(Boolean).join(" · ")),b.title=b.getAttribute("aria-label"),b.classList.toggle("switch",A),A?(b.setAttribute("role","switch"),b.setAttribute("aria-checked",["on","locked","open"].includes(_?.state)?"true":"false")):(b.removeAttribute("role"),b.removeAttribute("aria-checked")),x.hidden=m.show_icon===!1||A,x.hidden||Ke(x,i,m.entity,{icon:m.icon}),Ge(b,{...m,color:m.color??n.color},i,m.entity);let u=Ee(i,n,m.entity?[m.entity]:[]);w.replaceChildren(...u?[u]:[]),ge(b,i,t.host,m.entity,lc(m))}a.toggleAttribute("hidden",l.length===0);let f=n.controls==="measure",g=sc(n,o);a.classList.toggle("measure",f),a.classList.toggle("corner",g),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",g&&l.length>0)}var po={tap_action:{action:"more-info"}};function mo(e,t,n){let i=rc(e),{card:a,surface:r,icon:s,title:o,value:l,number:c,unit:d,secondary:f,art:g,alert:m}=i,h=t.entity,b=n.states?.[h],x=t.name??b?.attributes?.friendly_name??h??"",v=Qe(n,t.secondary,h),w=v.text.trim()!=="",_=t.state==null?Ne(n,h,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},A=_.unit,z=t.illustration||t.image,E=!1;if(z){let F=Ke(g,n,h,t);E=!!F&&(F.localName==="img"||!!F.querySelector("img"))}g.toggleAttribute("hidden",!E),s.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!z),s.hidden||(Ke(s,n,h,{icon:t.icon}),Ge(s,t,n,h)),a.classList.toggle("no-icon",s.hidden),a.classList.toggle("illustrated",E),a.classList.toggle("art-centered",E&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let C=Z(t.progress_max);a.toggleAttribute("data-progress",C>0),C>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(Z(b?.state)??0)*100/C))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0);let u=t.auto_height===!0&&!E&&t.controls!=="measure",P=u&&!s.hidden&&t.icon_position==="bottom_right";a.classList.toggle("compact-header",u&&!P&&t.compact_header===!0),a.classList.toggle("icon-bottom-right",P),a.classList.toggle("value-right",t.value_alignment==="right"),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!w&&!t.auto_height&&!E&&t.controls!=="measure"),a.style.setProperty("--dp-accent",se(t.color));let y=se(t.border_color,"");a.style.boxShadow=y?"inset 0 0 0 2px "+y:"",M(o,x),o.toggleAttribute("hidden",t.show_name===!1),o.title!==x&&(o.title=x),M(c,_.value),M(d,A),l.classList.toggle("textual",P&&!_.numeric),l.toggleAttribute("hidden",t.show_state===!1||_.value==="");let j=[_.value,A].filter(Boolean).join(" ");l.title!==j&&(l.title=j);let S=[x,j].filter(Boolean).join(" · ");l.ariaLabel!==S&&(l.ariaLabel=S),l.disabled=t.card_only_action===!0,ge(l,n,e.host,h,po),f.toggleAttribute("hidden",!w),ht(f,v.text,t.secondary_bold===!0),f.title!==v.text&&(f.title=v.text),f.toggleAttribute("disabled",!v.entity||t.card_only_action===!0),f.style.pointerEvents=v.entity?"":"none",v.entity&&ge(f,n,e.host,v.entity,po),r.ariaLabel!==x&&(r.ariaLabel=x),ge(r,n,e.host,h,t),cc(i,e,t,n);let L=Ce(t),N=Ee(n,t,L);m.classList.toggle("on-icon",!s.hidden),m.replaceChildren(...N?[N]:[]),Fe(a,n,t,L)}var Hn=new WeakMap,et={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},Kn=new Set(["off","standby"]),bo=new Set(["switch","light","input_boolean","fan","remote"]),fo={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},dc=`
:host {display:block;min-width:0;-webkit-tap-highlight-color:transparent}
:host([hidden]),[hidden] {display:none!important}
* {box-sizing:border-box}
.carousel {container-type:inline-size;display:flex;align-items:center;gap:3px;height:52px;color:var(--primary-text-color);font-family:${V.fontFamily}}
.rail {display:flex;gap:7px;min-width:0;flex:1;height:52px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;scroll-snap-type:x mandatory;overscroll-behavior-inline:contain}
.rail::-webkit-scrollbar {display:none}
.activity,.empty {height:52px;min-width:0;display:flex;gap:5px;align-items:center;padding:2px 6px;border-radius:${V.radius};background:${V.background};border:${V.border};box-shadow:${V.shadow};scroll-snap-align:start}
.rail>.activity {flex:0 0 auto;width:max-content;max-width:100%}
@media (hover:hover) {
  .activity:hover {
    --activity-hover-tint:color-mix(in srgb,currentColor calc(${V.hoverOpacity}*100%),transparent);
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
.rail {border-radius:${V.radius}}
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
`;function Un(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function mt(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function uc(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(bo.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&mt(t,et.volume)?"volume":["tv","projector"].includes(i)&&mt(t,et.turn_on|et.turn_off)?"power":mt(t,et.play|et.pause)?"play_pause":mt(t,et.volume)?"volume":mt(t,et.turn_on|et.turn_off)?"power":"none"}function xo(e,t,n){if(!Un(t))return;let i=e.entity.split(".")[0],a=Kn.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(bo.has(i)||i==="media_player"&&mt(t,et[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&mt(t,et.volume))return"media_player.volume_set";if(n==="play_pause"){let r=tn(t.state);if(mt(t,r?et.pause:et.play))return r?"media_player.media_pause":"media_player.media_play"}}}function yo(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!Un(t)||Kn.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:hn(t)}function pc(e,t,n,i,a=yo(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Qe(e,t.secondary,t.entity).text;if(!Un(n))return $e(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!Kn.has(n.state)&&r.media_title?a?r.media_title+" · "+at(a.position):r.media_title:$e(e,t.entity)}function vo(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=yo(n,i,a);r?.ticking?e.stopPlayback??=bn(e.el,()=>vo(e)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null);let s=pc(t,n,i,a,null),o=r?" · "+at(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),d=" · "+at(c);e.clock.dataset.reserve!==d&&(e.clock.dataset.reserve=d)}M(e.detailLabel,s),M(e.clockValue,o);let l=[e.name.textContent,s+o].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}var aa=e=>e==null||e==="none"||e.action==="none";function go(e,t){let{current:n,host:i}=e,a=xo(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),ze(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function mc(e){let t=p("article","activity"),n=p("button","main"),i=p("span","art"),a=p("span","copy"),r=p("span","name"),s=p("span","detail"),o=p("span","detail-label",s),l=p("span","detail-clock",s),c=p("span","clock-value",l);a.append(r,s),n.append(i,a);let d=p("button","command"),f=U("mdi:power");d.append(f);let g=p("label","volume"),m=p("input","level"),h=p("output","percentage");m.type="range",m.min=0,m.max=100,m.step=1,h.setAttribute("aria-hidden","true"),g.append(m,h),t.append(n,d,g);let b={el:t,host:e,main:n,art:i,name:r,detail:s,detailLabel:o,clock:l,clockValue:c,command:d,glyph:f,volume:g,input:m,output:h};d.addEventListener("click",()=>go(b)),m.addEventListener("pointerdown",()=>{clearTimeout(b.reconcile),b.dragging=!0});for(let x of["pointerup","pointercancel","lostpointercapture","blur"])m.addEventListener(x,()=>{b.dragging=!1});return m.addEventListener("input",()=>{h.textContent=m.value+" %"}),m.addEventListener("change",()=>{go(b,Number(m.value)),clearTimeout(b.reconcile),b.reconcile=setTimeout(()=>{!b.dragging&&b.el.isConnected&&b.serverLevel!=null&&(m.value=String(b.serverLevel),h.textContent=b.serverLevel+" %")},2e3)}),b}function fc(e,t,n,i,a){let r=e.current?.hass,s=e.policyParent!==n||e.policyItem!==t;if(!s&&r&&r.connection===i.connection&&_t(r,i)&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(g=>r.states?.[g]===i.states?.[g])&&e.alertSensors.every(g=>r.states?.[g]===i.states?.[g]))return;let o=i.states?.[t.entity],l=uc(t,o);e.current={hass:i,item:t,entity:o,mode:l};let c=t.name??o?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,vo(e),e.main.disabled=t.tap_action!=null&&aa(t.tap_action)&&aa(t.hold_action)&&aa(t.double_tap_action),ge(e.main,i,e.host,t.entity,t),Ke(e.art,i,t.entity,t),s&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:Zt(n.alert_manager,t.alert_manager)},e.alertSensors=mn(e.policy),e.ids=Ce(t));let d=e.alertSensors.map(g=>i.states?.[g]);if(s||e.lang!==a||d.some((g,m)=>e.sources[m]!==g)){let g=Ee(i,e.policy,e.ids);e.badge?.remove(),g&&e.art.append(g),e.badge=g,e.sources=d,e.lang=a,Fe(e.el,i,e.policy,e.ids)}let f=xo(t,o,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let g=tn(o?.state),m=Un(o)&&!Kn.has(o.state);e.glyph.icon=l==="power"?"mdi:power":g?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!f;let h=l==="power"?a[m?5:4]:a[g?7:6];e.command.title=h+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(m)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let g=o?.attributes?.volume_level,m=typeof g=="number"&&Number.isFinite(g),h=m?Math.round(Math.max(0,Math.min(1,g))*100):null;e.input.disabled=!f||!m,e.input.setAttribute("aria-label",a[8]+" · "+c);let b=h!==e.serverLevel;e.serverLevel=h,!e.dragging&&b&&(e.input.value=String(h??0),e.output.textContent=m?h+" %":"—")}}function ra(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function ho(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,o=>{let l=o.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),s=t>0?r.find(o=>o>1):r.findLast(o=>o<-1);n.scrollBy({left:(s??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function gc(e){let t=document.createElement("style");t.textContent=dc;let n=p("div","carousel"),i=p("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=p("button","step"),r=p("button","step"),s=p("div","empty");a.append(U("mdi:chevron-left")),r.append(U("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,s),e.replaceChildren(t,n);let o={root:e,frame:n,rail:i,prev:a,next:r,empty:s,rows:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),o.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",o.onTab,!0),a.addEventListener("click",()=>ho(o,-1)),r.addEventListener("click",()=>ho(o,1)),i.addEventListener("scroll",()=>ra(o),{passive:!0}),o.observer=new ResizeObserver(()=>{o.navigationFrame=requestAnimationFrame(()=>ra(o))}),o.observer.observe(i),Hn.set(e,o),o}function wo(e){let t=Hn.get(e);if(t){Hn.delete(e),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0);for(let n of t.rows.values())clearTimeout(n.reconcile),n.stopPlayback?.();bt(t,!0)}}function _o(e,t,n){let i=Hn.get(e)??gc(e),a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=fo[a]??fo.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let s=new Map;for(let[c,d]of(t.items??[]).entries())typeof d?.entity=="string"&&Xe(n,d.visibility,d.entity)&&s.set(c,d);for(let[c,d]of i.rows)s.has(c)||(clearTimeout(d.reconcile),d.stopPlayback?.(),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let o=null;for(let[c,d]of s){let f=i.rows.get(c);f||(f=mc(e.host),f.el.dataset.pinIndex=String(c+1),i.rows.set(c,f),i.observer.observe(f.el),i.rail.insertBefore(f.el,o?o.nextElementSibling:i.rail.firstElementChild)),fc(f,d,t,n,r),o=f.el}i.rail.hidden=!s.size,i.empty.hidden=!!s.size,i.empty.textContent=r[1];let l=!s.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;bt(i,!l),ra(i)}var hc=new Set(["color","icon_color","background","icon"]);function ko(e,t,n){if(!e?.states||!n&&!e.entity)return null;let i=new Map;for(let[a,r]of Object.entries(e.states)){if(!r||typeof r!="object")continue;let s=Object.entries(r).filter(([o,l])=>hc.has(o)&&typeof l=="string");s.length&&i.set(a,Object.fromEntries(s))}return i.size?{entity:e.entity||n,path:t,states:i}:null}function zo(e,t){let n=!1;for(let i of e){let a=t.states[i.entity]?.state??"unknown",r=i.states.get(a);r!==i.selected&&(i.selected=r,n=!0)}return n}function So(e,t){for(let{path:n,selected:i}of t)i&&Object.assign(n.reduce((a,r)=>a[r],e),i)}var Ao=new WeakMap,Jn=new WeakMap,bc=6e4,xc=1024,yc=new Set(["tap_action","hold_action","double_tap_action","pause_action","resume_action","stop_action","visibility","alert_manager","pin","reactions"]),vc=e=>typeof e=="string"&&/{[{%#]/.test(e);function Eo(e,t){let n=lt(e)==="flow",i=[];function a(r,s,o){if(vc(r))i.push({path:s,template:r,entity:o});else if(r&&typeof r=="object"){let l=n&&s.at(-2)==="slots"?r.primary:null,c=typeof l=="string"&&l.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],d=r.entity||c||o;if(t&&r.state_styles){let f=ko(r.state_styles,s,d);f&&t.push(f)}for(let[f,g]of Object.entries(r))f!=="entity"&&f!=="state_styles"&&!yc.has(f)&&a(g,[...s,f],d)}}return a(e,[],e.entity),i}function Co(e,t,n,i=""){let a=Ao.get(e);a||Ao.set(e,a=new Map);let r=JSON.stringify([t.template,t.entity||"",i]),s=a.get(r);if(!s){let o=Jn.get(e)?.get(r);Jn.get(e)?.delete(r),s={listeners:new Set,value:o?.expires>Date.now()?o.value:""},a.set(r,s);let l={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(l.variables={entity:t.entity,config:{entity:t.entity}}),s.subscription=Promise.resolve().then(()=>e.subscribeMessage(c=>{if(!s.listeners.size)return;s.received=!c.error;let d=c.error?"":c.result??"";if(d!==s.value){s.value=d;for(let f of s.listeners)f(d)}},l)).catch(()=>{})}return s.listeners.add(n),(s.received||s.value!=="")&&n(s.value),()=>{if(s.listeners.delete(n),!s.listeners.size){if(a.delete(r),s.received){let o=Jn.get(e);o||Jn.set(e,o=new Map),o.set(r,{value:s.value,expires:Date.now()+bc}),o.size>xc&&o.delete(o.keys().next().value)}s.subscription.then(o=>o?.()).catch(()=>{})}}}function Mo(e,t,n,i,a){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),s=[],o=[];for(let l of t){let c=l.path.slice(0,-1).reduce((h,b)=>h[b],r),d=l.path.at(-1),f=[...new Set(Array.from(l.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),h=>h[1]||h[2]))],g=["secondary","value_secondary"].includes(d)&&f.length===1;if(c[d]=g?{text:"",entity:f[0]}:"",!n?.subscribeMessage)continue;let m=h=>{(g?c[d].text:c[d])!==h&&(c[d]=g?{text:h,entity:f[0]}:h,i())};if(/\b(?:rounded|with_unit)\s*=\s*(?:true|True)\b/.test(l.template)){let h=Ce({entity:l.entity,template:l.template}),b,x,v=w=>{let _=JSON.stringify(h.map(A=>w?.[A]?.display_precision));b!==_&&(b=_,x?.(),x=Co(n,l,m,_))};v(a),o.push(v),s.push(()=>x())}else s.push(Co(n,l,m))}return{config:r,refreshPrecision:o.length?l=>o.forEach(c=>c(l)):void 0,dispose(){for(let l of s)l()}}}var Lo=`
:host {display:block;min-width:0}
*,*::before,*::after {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --surface:${V.background};
  display:block;color:var(--primary-text-color);background:none;border:0;box-shadow:none;
  font-family:${V.fontFamily};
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
  --radius:${V.radius};--rim:color-mix(in srgb,var(--surface) 90%,#fff);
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
.tile-buttons .item { height:48px;min-width:48px;border-radius:${V.radius} }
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

`;var Gn=new WeakMap,oa=new WeakMap,No={action:"none"},Po={action:"more-info"};function wc(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function _c(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function kc(e,t){let n=new URL(t),i=s=>s.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[s,o]of e.entries()){let l=_c(o);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return s;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=s)}return r}function la(e){return((lt(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?Po:No)}))}function zc(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function sa(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let s=parseFloat(getComputedStyle(n).insetBlockEnd)||0,o=t.parentElement,l=o?.id==="view"&&parseFloat(getComputedStyle(o).paddingBlockEnd)||0;i=Math.max(0,a+s+12-l)}let r=oa.get(t);if(!r&&i){let s=p("div");s.setAttribute("aria-hidden","true"),s.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:s,bars:new Map},oa.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),oa.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function jo(e){if(!e.visible)return;let t=kc(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function Sc(e){let t=()=>jo(e),n=["location-changed","popstate","hashchange"];for(let s of n)window.addEventListener(s,t);let{panel:i,page:a}=zc(e.root.host);e.page=a;let r=()=>{if(i){let s=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",s.left+"px"),e.card.style.setProperty("--panel-width",s.width+"px")}sa(e)};e.stopRoutes=()=>{for(let s of n)window.removeEventListener(s,t);a&&window.removeEventListener("resize",r),e.floating=!1,sa(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function Ac(e,t,n){let i=p("style");i.textContent=Lo;let a=t==="navigation",r=p("ha-card",a?"structure-nav":"structure-header"),s=p(a?"nav":"div",a?"":n,r),o={root:e,card:r,frame:s,rows:[],layout:t,variant:n};if(!a){let l=p(n==="section"?"h2":"h1","heading",s);o.heading=p("button","",l),o.headingArt=p("span","glyph",o.heading),o.headingText=p("span","label",o.heading),o.headingAlert=p("span","status",o.heading)}return o.group=p("div","group",s),a&&(o.empty=p("span","empty",s)),e.replaceChildren(i,r),Gn.set(e,o),a&&Sc(o),o}function Cc(e){let t=p("button","item",e.group),n=p("span","glyph",t),i=p("span","caption",t),a=p("span","status",t);return{control:t,art:n,caption:i,badge:a}}function Ec(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=dt(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function To(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,s=i.show_icon!==!1&&!!(r||n);e.hidden=!s,s&&Ke(e,t,n,{icon:r})}function qo(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&Ee(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function Mc(e,t,n,i,a){let{hass:r,root:s,config:o}=e,l=n.entity,c=r.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";Ec(e,t,d),t.item=n,t.control.dataset.pinIndex=String(a+1);let f=t.selector?.el||t.control;f.dataset.classes=n.css_class||"",n.feedback_color?f.style.setProperty("--feedback-color",se(n.feedback_color)):f.style.removeProperty("--feedback-color");for(let x of["start","end"]){let v=n["badge_"+x];v!==void 0&&String(v).trim()?f.setAttribute("data-badge-"+x,String(v).trim()):f.removeAttribute("data-badge-"+x),f.style.setProperty("--badge-"+x,se(n["badge_"+x+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let x=Date.parse(r.states?.[n.feedback_entity]?.state),v=x+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let w=Number.isFinite(x)&&x<=Date.now()&&v>0;f.toggleAttribute("data-feedback",w),w&&(t.feedbackTimer=setTimeout(()=>f.removeAttribute("data-feedback"),v))}else f.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let g=n.name??c?.attributes?.friendly_name??"",m=n.show_state||n.attribute||d?ct(r,l,n):"",h=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?g:"",m].filter(Boolean).join(" · ");M(t.caption,h),t.caption.hidden=!h;let b=[g||(i?n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",b),t.control.title=b,To(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),d&&t.selector.update(r,l,b),!i){Ge(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let x=n.color_thresholds?t.art.style.color:se(n.background||n.color,"");f.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:x?`color-mix(in srgb, ${x} 16%, var(--surface))`:"",f.style.opacity=n.opacity==null?"":String(wc(n.opacity,1,0,1))}d||(ge(t.control,r,s.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),qo(t.badge,r,Zt(o.alert_manager,n.alert_manager),l)}function Lc(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=la(n),e.itemsConfig=n);let r=e.items,s=[];for(r.forEach((o,l)=>{let c=e.rows[l]??(e.rows[l]=Cc(e)),d=Xe(t,o.visibility,o.entity||n.entity);d&&Mc(e,c,o,a,l),(c.selector?.el||c.control).hidden=!d,d&&s.push({...o,index:l})});e.rows.length>r.length;){let o=e.rows.pop();clearTimeout(o.feedbackTimer),(o.selector?.el||o.control).remove()}if(e.group.hidden=!s.length,e.visible=s,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let o=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",o),i.hidden=!s.length&&!o,e.empty.hidden=!!s.length,!s.length&&o&&M(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let l=!o&&!i.hidden;e.floating!==l&&(e.floating=l,sa(e)),jo(e)}else{let o=n.entity,l=n.name??t.states?.[o]?.attributes?.friendly_name??o??"";M(e.headingText,String(l)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(l)),To(e.headingArt,t,o,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.dim_unavailable_icon||n.icon_opacity_unavailable!=null)&&Ge(e.headingArt,{...n,show_background:!1},t,o);let c=n.tap_action??(o?Po:No);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,ge(e.heading,t,e.root.host,o,{...n,tap_action:c}),qo(e.headingAlert,t,n.alert_manager,o)}}function Fo(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=Gn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(Xn(e),r=Ac(e,i,a)),r.config=t,r.hass=n,Lc(r)}var Oo=(e,t,n)=>Fo(e,t,n,"header"),Io=(e,t,n)=>Fo(e,t,n,"navigation");function Xn(e){let t=Gn.get(e);if(t){Gn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect()}}var Yn=new Map,ca=36e5,Nc=24*ca;function on(e,t,n=0){let i=Yn.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},Yn.size>=32&&Yn.clear(),Yn.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),d=f=>Number(c.find(g=>g.type===f).value);return Date.UTC(d("year"),d("month")-1,d("day"))},r=a(e)+n*Nc;if(i.dates.has(r))return i.dates.get(r);let s=(r-36*ca)/1e3,o=(r+36*ca)/1e3;for(;s+1<o;){let l=Math.floor((s+o)/2);a(l*1e3)<r?s=l:o=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,o*1e3),o*1e3}var $o=new WeakMap;function Wo(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=on(i,n)}catch{return Promise.resolve(null)}let s=e.connection||e,o=$o.get(s);o||$o.set(s,o=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=o.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;o.size>=128&&o.delete(o.keys().next().value);let d={at:i,pending:!0},f={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>e.callWS(f)).then(g=>{let m=new Map;for(let h of a){let b=null;for(let x of Array.isArray(g?.[h])?g[h]:[]){let v=new Date(x.start).getTime();v>=r&&v<i&&Number.isFinite(x.change)&&(b=(b??0)+x.change)}m.set(h,b)}return m}).catch(()=>null).finally(()=>{d.pending=!1}),o.set(l,d),d.promise}function da(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function Kt(e){if(!e)return null;let t=da(e.statistic_ids),n=da(e.subtract_statistic_ids??[]),i=da(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(o=>t.includes(o))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(o=>!t.includes(o)):i.length))return null;let s=[...new Set([...t,...n,...i])];return s.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:s,factor:e.negate===!0?-r:r}}function ua(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((s,o)=>s+t.get(o),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var Ro=`
:host {display:block;min-width:0;container-type:inline-size}
* {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --radius:${V.radius};
  --surface:${V.background};
  --ink:var(--primary-text-color,#202124);
  --muted:var(--secondary-text-color,#72777c);
  --control-surface:var(--signature-control-background,color-mix(in srgb,var(--ink) 6%,var(--surface)));
  --art:var(--signature-illustration-size,80px);
  display:grid;position:relative;min-width:0;isolation:isolate;color:var(--ink);
  background:var(--surface);border:${V.border};
  border-radius:var(--radius);box-shadow:${V.shadow};
  font-family:${V.fontFamily};
}
button,select,input {font:inherit;color:inherit}
button {border:0;background:transparent;padding:0;cursor:pointer;touch-action:manipulation}
button:focus-visible,select:focus-visible,input:focus-visible {outline:2px solid var(--primary-color,#2196f3);outline-offset:-2px}
.surface {position:absolute;inset:0;border-radius:max(0px,calc(var(--radius) - 1px));width:100%;height:100%;z-index:0}
@media (hover:hover){ha-card:not(.no-hover) .surface:hover {background:color-mix(in srgb,var(--ink) calc(100% * ${V.hoverOpacity}),transparent)}}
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

`;var Do=()=>Mt+`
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
`;var sn=new WeakMap,Vo=/\*\*(.+?)\*\*/g,yt={action:"more-info"},st={action:"none"},pa=e=>e===!0||e==="true",Ho=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),ma=e=>e==="tv"||e==="amplifier",Zn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Jt(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,ge(e,t.hass,t.root.host,n,{...i,tap_action:r||st})}function Ko(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:Uo(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function Gt(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var Pc=Object.keys(ft);function Uo(e){return Pc.find(t=>Gt(e,ft[t]))}function jc(e,t){let n=Ko(e),i=n.filter(f=>Xe(t,f.visibility,f.entity)),a=!!(e.illustration||e.image);function r(f){let g=ft[f],m=i.find(b=>Gt(b,g)),h=m?.entity;return h&&m?.show_state!==!1?{...m,entity:h,label:"",cls:g}:null}let s=r("temperature_entity"),o=a?null:r("humidity_entity"),l=n.some(f=>Gt(f,"room-temperature")),d=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:d?[d]:[s,o].filter(Boolean),buttons:i.filter(f=>!Uo(f))}}function Tc(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||pa(a.enabled))&&Xe(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function qc(e,t){let n=e.states[t.entity],i=n?.attributes||{};if(ma(t.media_layout)){let c=!!n&&(!Ho(n.state)||t.media_layout==="amplifier"&&n.state==="idle"),d=t.media_layout==="tv"&&c&&(i.media_title||i.media_channel||i.app_name||Qe(e,t.secondary,t.entity).text),f=c&&(t.state||d||i.source);return{active:c,title:f||$e(e,t.entity),detail:""}}let a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||$e(e,t.entity)),s=[a&&(i.media_artist||i.media_series_title),a&&t.media_layout==="adaptive"&&i.media_album_name,i.source,Qe(e,t.secondary,t.entity).text],o=new Set([String(r).trim().toLowerCase()]),l=s.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||o.has(d)?!1:(o.add(d),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function Fc(e){let t=p("style");t.textContent=Ro;let n=p("ha-card"),i=p("button","surface",n),a=p("div","body",n),r=p("div","header",a),s=p("div","glyph",r),o=p("div","heading-text",r),l=p("div","name",o),c=p("span","subtitle",o),d=p("span","title-detail",r),f=p("div","metrics",a),g=p("button","detail",a),m=p("div","art",a),h=p("div","art-inner",m),b=p("button","art-trigger",m),x=p("div","badges",r),v=p("div","alert",a),w=p("div","footer",n),_=p("div","commands",w),A=p("div","native",w),z=p("div","progress",n),E=p("span","elapsed",z),C=p("progress","",z),u=p("span","total",z),P={root:e,style:t,card:n,surface:i,body:a,header:r,glyph:s,headingText:o,name:l,subtitle:c,titleDetail:d,metrics:f,detail:g,artwork:m,artInner:h,artButton:b,badges:x,alert:v,footer:w,commands:_,native:A,progress:z,elapsed:E,bar:C,total:u,rows:new Map,subs:new Map};return e.replaceChildren(t,n),sn.set(e,P),P}function Jo(e,t,n,i){let a=sn.get(e);(!a||a.card.parentNode!==e)&&(Qn(e),a=Fc(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",se(t.color));let s=se(t.border_color,"");r.style.boxShadow=s?"inset 0 0 0 2px "+s:"";let o="";pa(t.color_background)&&(o="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",o||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=Ce(t),c=Ee(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),Fe(r,n,t,l),Jt(a.surface,a,t.entity,t,Zn(t.entity)?yt:st),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function Go(e,t,n,i){let{config:a,hass:r}=e;M(e.name,t),M(e.subtitle,i),e.subtitle.hidden=!i,e.headingText.classList.toggle("has-subtitle",!!i),e.headingText.classList.toggle("inline-subtitle",!!i&&a.subtitle_position==="inline"),M(e.titleDetail,a.title_detail??""),e.titleDetail.hidden=!a.title_detail,e.glyph.hidden=!n,n&&(Ke(e.glyph,r,a.entity,{icon:a.icon}),Ge(e.glyph,a,r,a.entity)),e.header.hidden=!t&&!i&&!n&&e.badges.hidden}function Xo(e,t,n){let{hass:i,config:a}=e;if(n){let o=Ke(e.artInner,i,a.entity,t);n=o?.dataset.artwork&&o.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=Z(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let s=n?e.body:e.header;return e.badges.parentNode!==s&&s.append(e.badges),!!n}function Oc(e){let t=p("div","metric"),n=p("div","label",t),i=p("button","value",t),a=p("span","metric-icon",i),r=e.cls==="room-temperature"?p("span","temperature-reading",i):i,s=p("span","number",r),o=p("span","unit",r),l=p("button","detail",t),c=p("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:s,unit:o,detail:l,inline:c}}function Ic(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function Bo(e,t,n){if(n===null)return{value:"—",unit:""};let[i,a]=t.statistic_ids??[],r=!a&&!t.subtract_statistic_ids?.length&&(t.operation??"sum")==="sum"&&(t.factor??1)===1;return{value:He(e,n,r?i:void 0,2),unit:t.unit||""}}function Ut(e,t,n,i){let{hass:a}=t,r;n.statistics?r=Bo(a,n.statistics,ua(Kt(n.statistics),i)):r=n.state!=null?Ic(n.state,n.unit):Ne(a,n.entity,n.attribute);let s=n.unit??r.unit,o=s;if(n.cls==="room-temperature"){let d=r.text??n.state;s&&(o=typeof d=="string"&&d.startsWith(r.value)&&d.endsWith(s)?d.slice(r.value.length):" "+s),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}M(e.number,r.value),M(e.unit,o),e.unit.hidden=!o;let l=n.tap_action??(Zn(n.entity)?yt:st);Jt(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(Zn(n.entity)?yt:st)},l),e.value.setAttribute("aria-label",[n.label,r.value,s].filter(Boolean).join(" "));let c=Qe(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=Bo(a,n.secondary_statistics,ua(Kt(n.secondary_statistics),e.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}ht(e.detail,c.text,t.config.secondary_bold,Vo),e.detail.hidden=!c.text,Jt(e.detail,t,c.entity||n.entity,{},c.entity?yt:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function fa(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),M(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(U(n.icon))),Ge(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,Ut(e,t,n,null);return}let a=Kt(n.statistics),r=Kt(n.secondary_statistics);if(!a){e.request=null,Ut(e,t,n,null);return}let s=n.statistics.time_zone||i.config?.time_zone||"UTC",o=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&o.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===s);let l=e.secondaryValid?o:a.ids,c=Date.now(),d;try{d=on(c,s)}catch{e.request=null,Ut(e,t,n,null);return}let f=JSON.stringify([i.user?.id,s,d,l]),g=i.connection||i;if((e.statisticsKey!==f||e.connection!==g)&&(e.statisticsKey=f,e.connection=g,e.changes=null,e.request=null),!t.statisticsVisible||document.hidden){Ut(e,t,n,e.changes);return}let m=Wo(i,l,s,c);e.request!==m&&(e.request=m,m.then(h=>{if(!(e.request!==m||!e.el.isConnected||sn.get(t.root)!==t)){if(on(Date.now(),s)!==d){fa(e,t,e.item);return}e.changes=h,Ut(e,t,e.item,h)}})),Ut(e,t,n,e.changes)}function $c(e){let t=[...e.rows.values()].some(i=>Kt(i.item?.statistics));if(t===!!e.refreshStatistics)return;if(!t){Yo(e);return}e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!(!e.statisticsVisible||document.hidden)){for(let i of e.rows.values())i.item.statistics&&fa(i,e,i.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics);let n=new IntersectionObserver(i=>{if(e.statisticsObserver!==n)return;let{intersectionRect:a}=i.at(-1),r=a.width>0&&a.height>0;e.statisticsVisible!==r&&(e.statisticsVisible=r,e.refreshStatistics())},{threshold:Number.EPSILON});e.statisticsObserver=n,n.observe(e.card)}function Yo(e){clearTimeout(e.statisticsTimer),e.statisticsObserver?.disconnect(),e.statisticsObserver=null,e.statisticsVisible=!1,e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function Zo(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function Qo(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let s=e.rows.get(r);s||e.rows.set(r,s=Oc(i)),Zo(e.metrics,s.el,a),fa(s,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));$c(e),e.metrics.hidden=t.length===0}function Wc(e,t){let n=t.type==="select";if(n)return{...dt(e.root.host),selector:n};let i=p("button","sub"),a=p("span","glyph",i),r=p("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function Rc(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],s=n.name??r?.attributes.friendly_name??n.entity??"",o=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",s||"Commande"),a.title=s,e.selector){e.update(i,n.entity,s,o,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!Ho(r.state):pa(n.active),c=n.type==="badge"||Gt(n,"room-status"),d=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",d),d==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let f=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&f.push(s),!c&&(n.show_state||n.attribute)&&f.push(ct(i,n.entity,n)),M(e.caption,f.join(" ")),e.caption.hidden=!f.length,e.glyph.hidden=n.show_icon===!1,Ke(e.glyph,i,n.entity,{icon:n.icon});let g=l&&r?.attributes?.rgb_color,m=Array.isArray(g)&&g.length===3&&g.every(Number.isFinite)?"rgb("+g.join(",")+")":void 0,h=n.color||m||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",se(h)),Ge(e.glyph,{...n,color:h,show_background:!c&&n.show_background!==!1},i,n.entity);let b=t.card.classList.contains("room")&&n.entity?.startsWith("light.")&&r?.state==="on";un(e.glyph,b&&!!m,i.themes?.darkMode,n.icon_outline_color);let x=d==="switch"?{action:"toggle"}:Zn(n.entity)?yt:st;Jt(a,t,n.entity,n,x),o&&(a.disabled=!0),a.dataset.disabled=String(o),o&&ge(a,i,t.root.host,n.entity,{tap_action:st,hold_action:st,double_tap_action:st})}function es(e,t,n){let i=new Set,a=new Map;for(let r of t){let s=n(r,a);if(!s)continue;let o=r.index;i.add(o);let l=e.subs.get(o),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=Wc(e,r),e.subs.set(o,l));let d=a.get(s)||0;Zo(s,l.el,d),Rc(l,e,r),a.set(s,d+1)}for(let[r,s]of e.subs)i.has(r)||(s.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function ts(e,t){let n=e.config,i=t&&(n.media_layout==="adaptive"||ma(n.media_layout)),a=t?JSON.stringify([n.entity,n.hide,i]):"",r=n.hide;n.media_layout==="tv"&&(r={...r,volume_button:!0}),n.media_layout==="amplifier"&&(r={...r,previous_button:!0,play_pause_button:!0,next_button:!0,volume_button:!e.mediaActive||r?.volume_button});let s={entity:n.entity,controls:"media",hide:r,adaptiveMedia:i,mediaActive:e.mediaActive};e.controlKey!==a&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=a,i&&!e.hasMediaStyles&&(e.style.textContent+=Do(),e.hasMediaStyles=!0),t&&(e.nativeControls=yn(e.native,s,e.root.host))),e.nativeControls?.update(e.hass,s),t||(e.native.hidden=!0)}function ga(e,t){let n=e.config,a=t&&["aligned","adaptive"].includes(n.media_layout)&&n.media_progress===!0&&e.mediaActive?hn(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,s=t?null:Z(n.progress?.value);e.progress.hidden=!r&&s===null,e.elapsed.hidden=e.total.hidden=!r,r?(M(e.elapsed,at(r.position)),M(e.total,at(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",at(r.position)+" / "+at(r.duration))):s!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,s)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=se(n.progress?.color,"var(--accent)"),r?.ticking?e.stopPlayback??=bn(e.progress,()=>ga(e,!0)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null)}function ns(e,t,n){let i=Jo(e,t,n,"room"),a=jc(t,n),r=Math.max(1,Math.min(6,Math.round(Z(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),Xo(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,Qo(i,a.metrics);let s=Qe(n,t.secondary,t.entity);ht(i.detail,s.text,t.secondary_bold,Vo),i.detail.hidden=!s.text,Jt(i.detail,i,s.entity,{},s.entity?yt:st);let o=t.room_measures_position==="header"&&!a.illustrated&&!s.text&&!a.metrics.some(f=>f.cls==="state");i.metrics.classList.toggle("in-header",o),i.header.classList.toggle("with-metrics",o);let l=es(i,a.buttons,f=>f.type==="badge"||Gt(f,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(o?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(s.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,Go(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),ts(i,!1),ga(i,!1)}function is(e,t,n){let i=Jo(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&t.variant==="strip"?"strip":"classic";i.card.classList.add(r),i.card.classList.toggle("room-banner",!a&&t.variant==="room_header"),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let s=t,o;if(a){let m=ma(t.media_layout),h=m||["expanded","aligned","adaptive"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(h),m&&i.card.classList.add("adaptive");let b=qc(n,t);i.mediaActive=b.active;let x=m||h==="adaptive"&&!b.active;i.card.classList.toggle("media-idle",x);let v=n.states[t.entity]?.attributes.entity_picture,w=h==="classic"||b.active&&h!=="amplifier";if(m||!w){let z=typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},E=m?t.icon||(h==="tv"?"mdi:television":"mdi:amplifier"):"mdi:speaker";s={...t,icon:E,illustration:{...z,media_artwork:w&&z?.media_artwork!==!1}}}else h==="expanded"&&(s={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}});let _=w&&s.illustration?.media_artwork===!0&&typeof v=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(v)&&!/[\x00-\x1f\x7f]/.test(v)?v:"";i.card.classList.toggle("art-tint",!!_&&h!=="adaptive"&&!m),i.card.style.setProperty("--media-image",_?"url("+JSON.stringify(_)+")":"none");let A=x?[b.title||$e(n,t.entity),b.detail].filter(Boolean).join(" · "):b.title;o=[{entity:t.entity,state:A,secondary:x?"":b.detail,tap_action:t.value_tap_action,slot:1}]}else o=Tc(t,n);let l=!!(s.illustration||s.image);Xo(i,s,r!=="strip"&&l),i.artButton.hidden=!0,Qo(i,o);let c=Ko(t).filter(m=>Xe(n,m.visibility,m.entity)),d=a&&c.find(m=>Gt(m,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),Jt(i.artButton,i,d.entity,d,yt)):delete i.artButton.dataset.pinIndex,es(i,c,(m,h)=>m===d&&!i.artwork.hidden?null:m.type==="badge"?i.badges:(h.get(i.commands)||0)<3?i.commands:null);let f=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",g=!a&&r==="classic"&&t.variant!=="room_header"?t.subtitle:void 0;Go(i,t.title||(r==="classic"?f:""),!1,g),a&&t.media_layout==="amplifier"&&t.media_short_name&&i.name.textContent?(i.shortName??=p("div","name short-name",i.headingText),M(i.shortName,t.media_short_name)):i.shortName&&(i.shortName.remove(),i.shortName=null),ts(i,a),ga(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function Qn(e){let t=sn.get(e);if(t){sn.delete(e),Yo(t);for(let n of t.rows.values())n.request=null;t.stopPlayback?.(),t.nativeControls?.dispose()}}function ae(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Se(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function X(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&ae(i,"class",t),i}function ei(e,t){let n=X("style");n.textContent=t;let i=X("ha-card");return e.replaceChildren(n,i),i}function ti(e,t,n){let i=new Set(Ce(n));for(let s of Object.values(n.local||{})){let o=typeof s=="string"?s:s?.entity;o&&i.add(o)}let a=[...i],r=Ee(t,n,a);r?(e.badge||(e.badge=X("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),Fe(e.host,t,n,a)}var ni=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en";var as=`
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --sw-surface: ${V.background};
  --sw-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --sw-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--sw-surface)));
  --sw-sun: var(--weather-icon-sun-color,#e7ad14);
  --sw-cloud: var(--weather-icon-cloud-back-color,#8c959d);
  --sw-rain: var(--weather-icon-rain-color,#269bbd);
  --sw-cool: var(--signature-weather-cool-color,#8bc3d2);
  --sw-warm: var(--signature-weather-warm-color,#e9ac70);
  font-family: ${V.fontFamily};
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: ${V.radius};
  border: ${V.border};
  box-shadow: ${V.shadow};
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
`;var ii=new WeakMap,ha=e=>e&&!["unknown","unavailable"].includes(e.state);function Dc(e,t,n,i,a,r=a(i)){let s=Math.floor(i.getTime()/36e5)*36e5,o=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=s:a(c.date)>=r)).sort((c,d)=>c.date-d.date).slice(0,n),l=o.flatMap(c=>[Z(c.temperature),Z(c.templow)]).filter(c=>c!==null);return{records:o,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function Bc(e){let t=ei(e,as),n=X("div","sw-canvas"),i=X("div","sw-clock"),a=X("time"),r=X("span");i.append(a,r),i.hidden=!0;let s=X("div","sw-current"),o=X("ha-icon","sw-current-icon");o.setAttribute("aria-hidden","true");let l=X("div"),c=X("div","sw-name"),d=X("div","sw-condition");l.append(c,d);let f=X("button","sw-current-temperature");f.type="button";let g=X("span"),m=X("span","sw-current-unit");f.append(g,m),s.append(o,l,f);let h=X("div","sw-current-metrics"),b=X("div","sw-toolbar"),x=X("div","sw-tabs");ae(x,"role","group"),b.appendChild(x);let v=X("div","sw-forecast"),w=X("div","sw-status");ae(w,"role","status");let _=X("div","sw-message"),A=X("ha-icon"),z=X("span");ae(_,"role","status"),ae(A,"aria-hidden","true"),_.append(A,z),_.hidden=!0;let E=X("div","sw-detail");ae(E,"aria-live","polite");let C=X("span","sw-detail-title");E.appendChild(C),n.append(i,s,h,b,v,w,_,E),t.appendChild(n);let u={host:t,canvas:n,current:s,currentIcon:o,name:c,condition:d,temperature:f,temperatureValue:g,temperatureUnit:m,metrics:h,toolbar:b,tabs:x,forecast:v,status:w,detail:E,detailTitle:C,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};u.moreInfo=(j,S)=>{j.stopPropagation(),S&&ze(u.hass,e.host,S,{action:"more-info"},j.currentTarget)},f.addEventListener("click",j=>u.moreInfo(j,u.temperatureEntity)),u.stopSubscription=()=>{let j=u.subscription;j&&(j.active=!1,j.unsubscribe&&Promise.resolve(j.unsubscribe()).catch(()=>{}),u.subscription=null)},u.dispose=()=>{u.disposed=!0,u.stopSubscription(),u.connection?.removeEventListener?.("ready",u.retryForecast),clearTimeout(u.clockTimer),document.removeEventListener("visibilitychange",u.visibility),t.remove()},u.scheduleClock=()=>{if(clearTimeout(u.clockTimer),u.disposed||document.hidden)return;let j=u.layout==="strip"?6e4:36e5;u.clockTimer=setTimeout(()=>{u.render(!0),u.scheduleClock()},j-Date.now()%j+20)},u.visibility=()=>{document.hidden||u.render(!0),u.scheduleClock()},document.addEventListener("visibilitychange",u.visibility),u.retryForecast=()=>{u.phase!=="error"||u.disposed||(u.subscriptionKey=null,u.subscribe(),u.render())},u.subscribe=()=>{u.phase==="error"&&u.weather!==u.failedWeather&&(u.subscriptionKey=null);let j=[u.connection,u.entity,u.period,!!ha(u.weather),u.types.includes(u.period)];if(u.subscriptionKey&&j.every((L,N)=>L===u.subscriptionKey[N]))return;if(u.stopSubscription(),u.subscriptionKey=j,u.phase=ha(u.weather)?u.types.includes(u.period)?"loading":"unsupported":"unavailable",u.phase==="unavailable"?u.forecasts={}:u.phase==="unsupported"&&delete u.forecasts[u.period],u.phase!=="loading"||!u.connection?.subscribeMessage){u.phase==="loading"&&(u.phase="unavailable");return}let S=u.subscription={active:!0};u.connection.subscribeMessage(L=>{!S.active||u.disposed||(u.forecasts[u.period]=Array.isArray(L.forecast)?L.forecast:[],u.recordInputs=null,u.phase="ready",u.render(!0))},{type:"weather/subscribe_forecast",forecast_type:u.period,entity_id:u.entity}).then(L=>{S.active?S.unsubscribe=L:Promise.resolve(L()).catch(()=>{})}).catch(()=>{!S.active||u.disposed||(u.forecasts[u.period]=[],u.failedWeather=u.weather,u.phase="error",u.render(!0))})},u.readCurrent=j=>{let S=u.weather,L=ha(S)?j==="condition"?S.state:S.attributes?.[j]:null,N={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[j],F=S?.attributes?.[N]??(j==="humidity"?"%":"");return{value:j==="condition"?L:Z(L),unit:F,entity:u.entity}},u.date=(j,S)=>{let L="date|"+S;return u.formatters.has(L)||u.formatters.set(L,new Intl.DateTimeFormat(S==="key"?"en-CA":u.language,{timeZone:u.timeZone,...S==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:S==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(u.hass.locale?.time_format)?{hourCycle:u.hass.locale.time_format==="12"?"h12":"h23"}:{}}:S==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:S==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),u.formatters.get(L).format(j)},u.conditionName=j=>j?u.hass.localize?.("component.weather.entity_component._.state."+j)||u.labels.conditions[j]||j:u.labels.unavailable;let P={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};u.icon=(j,S)=>{ae(j,"icon","mdi:"+(P[S]||"weather-cloudy")),j.style.color=["sunny","partlycloudy","clear-night"].includes(S)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(S)?"var(--sw-rain)":"var(--sw-cloud)"};let y={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return u.render=(j=!1)=>{if(u.disposed)return;let S=new Date,L=u.layout==="strip"&&u.options.message_entity?u.hass.states[u.options.message_entity]?.state?.trim():"",N=L&&L!=="unknown"&&L!=="unavailable"?L:"",F=[di(u.hass,u.entity),N,u.optionsKey,u.weather,u.language,u.numberFormat,u.timeZone,u.hass.locale?.time_format,u.hass.config?.unit_system?.temperature,u.forecasts[u.period],u.period,u.phase,u.selected,Math.floor(S.getTime()/36e5)];if(!j&&u.inputs&&F.length===u.inputs.length&&F.every((O,G)=>O===u.inputs[G]))return;if(u.inputs=F,n.classList.toggle("message-slot",u.layout==="strip"&&!!u.options.message_entity),_.hidden=!N,Se(z,N),N){_.title=N;let G=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(N)?"mdi:cake-variant-outline":"mdi:message-text-outline";A.icon!==G&&(A.icon=G)}i.hidden=u.layout!=="strip",i.hidden||(Se(a,u.date(S,"hour")),a.dateTime=S.toISOString(),Se(r,u.date(S,"shortdate")));let W=u.layout!=="strip"&&(u.options.show_current??u.layout==="summary");if(u.current.hidden=!W,n.style.height=u.layout==="strip"&&Number.isFinite(u.options.strip_height)?u.options.strip_height+"px":"",ae(n,"data-layout",u.layout),ae(n,"aria-label",u.options.name||u.configName||u.labels.weather),W){let O=u.readCurrent("temperature"),G=u.readCurrent("condition");Se(u.name,u.options.name||u.configName||u.weather?.attributes?.friendly_name||u.labels.weather),Se(u.condition,u.conditionName(G.value)),u.icon(u.currentIcon,G.value),Se(u.temperatureValue,O.value===null?"—":He(u.hass,O.value,O.entity)),Se(u.temperatureUnit,O.value===null?"":O.unit),u.temperatureEntity=O.entity,ae(u.temperature,"aria-label",u.labels.temperature+" · "+u.temperatureValue.textContent+" "+u.temperatureUnit.textContent)}let de=new Set(["humidity","wind_speed"]),K=[...de].join("|");Object.entries(u.metricNodes).forEach(([O,G])=>{G.el.hidden=!W||!de.has(O)});for(let O of de){let G=u.metricNodes[O];if(!G){let ce=X("button","sw-metric");ce.type="button";let xe=X("ha-icon");ae(xe,"icon","mdi:"+y[O]),ae(xe,"aria-hidden","true");let ie=X("span");ce.append(xe,ie),u.metrics.appendChild(ce),G=u.metricNodes[O]={el:ce,value:ie},ce.addEventListener("click",pe=>u.moreInfo(pe,G.entity))}let D=u.readCurrent(O);G.el.hidden=!W||D.value===null,G.entity=D.entity,Se(G.value,typeof D.value=="string"?D.value:(D.value===null?"—":He(u.hass,D.value,D.entity))+(D.value===null||!D.unit?"":" "+D.unit)),ae(G.el,"aria-label",u.labels[O]+" · "+G.value.textContent),ae(G.el,"title",u.labels[O]),u.metricOrder!==K&&u.metrics.appendChild(G.el)}u.metricOrder=K,u.metrics.hidden=!W||!Object.values(u.metricNodes).some(O=>!O.el.hidden);for(let[O,G]of Object.entries(u.tabNodes))G.hidden=u.layout!=="summary"||!u.types.includes(O);for(let O of u.types){if(!u.tabNodes[O]){let D=X("button","sw-tab");D.type="button",u.tabs.appendChild(D),u.tabNodes[O]=D,D.addEventListener("click",ce=>{ce.stopPropagation(),u.period!==O&&(u.period=O,u.selected=0,u.selectedDate=null,u.subscribe(),u.render(!0))})}let G=u.tabNodes[O];Se(G,u.labels[O]),ae(G,"aria-pressed",u.period===O),G.hidden=u.layout!=="summary"}u.tabs.hidden=u.layout!=="summary"||u.types.length<2,u.toolbar.hidden=u.tabs.hidden,ae(u.tabs,"aria-label",u.labels.forecast);let $=u.weather?.attributes?.temperature_unit||u.hass.config?.unit_system?.temperature||"",q=u.date(S,"key"),Q=N?Math.min(u.count,2):u.count,te=[u.forecasts[u.period],u.period,u.timeZone,Q,Math.floor(S.getTime()/36e5),["loading","ready"].includes(u.phase)];if(!u.recordInputs||te.some((O,G)=>O!==u.recordInputs[G])){let O=te[5]?u.forecasts[u.period]||[]:[];u.recordCache=Dc(O,u.period,Q,S,G=>u.date(G,"key"),q),u.recordInputs=te}let{records:ee,minimum:he,maximum:le}=u.recordCache;if(u.selectedDate){let O=ee.findIndex(G=>G.datetime===u.selectedDate);u.selected=O<0?0:O}u.selected=Math.min(u.selected,Math.max(0,ee.length-1)),u.selectedDate=ee[u.selected]?.datetime||null,u.records=ee;let ne=le-he;if(ee.forEach((O,G)=>{let D=u.entries[G];if(!D){let _e=X("button","sw-entry");_e.type="button";let H=X("span","sw-entry-label"),k=X("ha-icon","sw-entry-icon");ae(k,"aria-hidden","true");let T=X("span","sw-high"),R=X("span","sw-low"),I=X("span","sw-range"),J=X("span","sw-range-fill"),B=X("span","sw-range-point");ae(I,"aria-hidden","true"),I.append(J,B),_e.append(H,k,T,R,I),u.forecast.appendChild(_e),D=u.entries[G]={el:_e,label:H,icon:k,high:T,low:R,range:I,fill:J,point:B},_e.addEventListener("click",re=>{re.stopPropagation(),u.selected=G,u.selectedDate=u.records[G]?.datetime,u.render(!0),u.layout==="strip"&&u.moreInfo(re,u.entity)})}let ce=Z(O.temperature),xe=Z(O.templow),ie=u.date(O.date,"key")===q?u.labels.today:u.date(O.date,"day"),pe=u.period==="hourly"?u.date(O.date,"hour"):ie+(u.period==="twice_daily"?`
`+(O.is_daytime===!1?u.labels.night:u.labels.day):"");Se(D.label,pe),u.icon(D.icon,O.condition),Se(D.high,ce===null?"—":He(u.hass,ce,u.entity)+"°"),Se(D.low,u.period==="hourly"?"":xe===null?"—":He(u.hass,xe,u.entity)+"°"),D.low.hidden=u.period==="hourly"&&u.layout!=="ranges",D.el.hidden=!1;let ue=ce!==null&&xe!==null&&ce!==xe;D.fill.hidden=!ue,D.point.hidden=ue||ce===null,D.fill.style.left=(Math.min(ce??0,xe??0)-he)/ne*100+"%",D.fill.style.width=Math.abs((ce??0)-(xe??0))/ne*100+"%",D.point.style.left=((ce??0)-he)/ne*100+"%",ae(D.el,"aria-pressed",G===u.selected),ae(D.el,"aria-label",u.date(O.date,"full")+(u.period==="hourly"?" "+u.date(O.date,"hour"):u.period==="twice_daily"?" "+(O.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(O.condition)+" · "+u.labels.maximum+" "+D.high.textContent+(u.period==="hourly"?"":" · "+u.labels.minimum+" "+D.low.textContent)+" "+$)}),u.entries.slice(ee.length).forEach(O=>{O.el.hidden=!0}),u.forecast.hidden=!ee.length,u.status.hidden=!!ee.length,Se(u.status,u.labels[u.phase]||u.labels.empty),u.detail.hidden=u.layout==="strip"||u.options.show_details===!1||!ee.length,ee.length){let O=ee[u.selected];Se(u.detailTitle,(u.period==="hourly"?u.date(O.date,"hour"):u.date(O.date,"full"))+(u.period==="twice_daily"?" · "+(O.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(O.condition));let G={precipitation_probability:{icon:"water-outline",unit:"%",name:u.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:u.weather?.attributes?.precipitation_unit||"",name:u.labels.precipitation},wind_speed:{icon:"weather-windy",unit:u.weather?.attributes?.wind_speed_unit||"",name:u.labels.wind_speed}};for(let[D,ce]of Object.entries(G)){let xe=u.detailNodes[D];if(!xe){let pe=X("span","sw-detail-metric"),ue=X("ha-icon"),_e=X("span");ae(ue,"icon","mdi:"+ce.icon),ae(ue,"aria-hidden","true"),pe.append(ue,_e),E.appendChild(pe),xe=u.detailNodes[D]={el:pe,value:_e}}let ie=Z(O[D]);xe.el.hidden=ie===null,Se(xe.value,(ie===null?"—":He(u.hass,O[D]))+(ie===null||!ce.unit?"":" "+ce.unit)),ae(xe.el,"aria-label",ce.name+" · "+xe.value.textContent),ae(xe.el,"title",ce.name)}}},u}function rs(e){ii.get(e)?.dispose(),ii.delete(e)}function os(e,t,n){let i=ii.get(e),a=!i;i||(i=Bc(e),ii.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,Z(i.options.count)??(i.layout==="strip"?3:6))));let s=ni(n),o=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[s,o,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=s,i.numberFormat=o,i.timeZone=l;let d=s.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let f=i.options.entity||t.entity,g=n.connection;(i.entity!==f||i.connection!==g)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=f,i.connection=g,i.period=null,g?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[f];let m=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,h])=>m&h).map(([h])=>h),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),ti(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var ss=`
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --swr-surface: ${V.background};
  --swr-accent: var(--signature-wind-rose-color,#4db6ac);
  --swr-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --swr-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--swr-surface)));
  font-family: ${V.fontFamily};
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: ${V.radius};
  border: ${V.border};
  box-shadow: ${V.shadow};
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

`;var ai=new WeakMap;function Vc(e,t){let n=Z(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function ls(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=Z(a.lu??a.lc),s=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(s)&&(n.length&&n[n.length-1].time>s&&(i=!1),n.push({time:s,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function Hc(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:s=null,calmThreshold:o=0}){let l=ls(e?.[i],E=>Vc(E,r)),c=a?ls(e?.[a],Z):[],d=Array(16).fill(0),f=Array.from({length:16},()=>Array(4).fill(0)),g=Array(16).fill(0),m=Array(16).fill(null),h=0,b=0,x=t,v=null,w=null,_=0,A=0;for(;x<n;){for(;h<l.length&&l[h].time<=x;)v=l[h++].value;for(;b<c.length&&c[b].time<=x;)w=c[b++].value;let E=Math.min(n,l[h]?.time??n,c[b]?.time??n),C=E-x;if(!a||w!==null&&w>=0){if(a&&w<=o)_+=C;else if(v!==null){let u=Math.round(v/22.5)%16;if(d[u]+=C,A+=C,a&&C>0&&(g[u]+=w*C,m[u]=Math.max(m[u]??w,w),s!==null)){let P=w*s;f[u][P<5?0:P<10?1:P<20?2:3]+=C}}}x=E}let z=A?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:f,speedTotals:g,speedMaxima:m,wind:A,calm:_,covered:A+_,dominant:z,start:t,end:n}}function Kc(e){let t=ei(e,ss),n=X("div","swr-card"),i=X("div","swr-toolbar"),a=X("div","swr-tabs");ae(a,"role","group"),i.append(a);let r=X("div","swr-chart"),s=X("svg","swr-svg",!0);ae(s,"viewBox","0 0 320 320"),ae(s,"role","group");for(let S of[39,79,118]){let L=X("circle","swr-grid",!0);ae(L,"cx",160),ae(L,"cy",160),ae(L,"r",S),s.append(L)}let o=X("path","swr-grid",!0);ae(o,"d","M 160 42 V 278 M 42 160 H 278"),s.append(o);let l=Array.from({length:16},()=>Array.from({length:4},(S,L)=>{let N=X("path","swr-band swr-band-"+L,!0);return ae(N,"aria-hidden",!0),s.append(N),N})),c=Array.from({length:16},()=>{let S=X("path","swr-sector",!0);return ae(S,"role","button"),s.append(S),S}),d=[[160,22],[298,160],[160,298],[22,160]].map(([S,L])=>{let N=X("text","swr-cardinal",!0);return ae(N,"x",S),ae(N,"y",L),s.append(N),N}),f=X("div","swr-tooltip");ae(f,"role","status"),f.hidden=!0,r.append(s,f);let g=X("div","swr-legend");ae(g,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((S,L)=>{let N=X("div","swr-legend-item"),F=X("span","swr-swatch swr-band-"+L),W=X("span");return ae(F,"aria-hidden",!0),Se(W,S),N.append(F,W),g.append(N),W}),h=X("div","swr-legend-unit");Se(h,"km/h"),g.append(h);let b=X("div","swr-status");ae(b,"role","status");let x=X("div","swr-footer"),v=X("div"),w=X("div","swr-frequency"),_=X("div","swr-calm"),A=X("div","swr-label"),z=X("div","swr-value");v.append(A,z);let E=X("div","swr-label"),C=X("div","swr-value");w.append(E,C);let u=X("div","swr-label"),P=X("div","swr-value");_.append(u,P),x.append(v,w,_),n.append(i,r,g,b,x),t.append(n);let y={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:s,sectors:c,bands:l,cardinals:d,tooltip:f,legend:g,legendLabels:m,status:b,footer:x,dominantLabel:A,dominantValue:z,frequencyLabel:E,frequencyValue:C,calm:_,calmLabel:u,calmValue:P,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};y.clearTimer=()=>{clearTimeout(y.timer),y.timer=null},y.active=()=>!y.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let j=y.active();return y.resize=new ResizeObserver(()=>{let S=y.active();j!==S&&(j=S,S?y.load():y.clearTimer())}),y.resize.observe(t),y.schedule=()=>{if(y.clearTimer(),y.active()&&y.directionEntity&&typeof y.hass.callWS=="function"){let S=y.cache.get(y.period),L=y.retryAt||(S?.loadedAt||Date.now())+y.refresh*1e3,N=y.inFlight?y.refresh*1e3:Math.max(1e3,L-Date.now());y.timer=setTimeout(()=>{y.active()&&y.load()},N)}},y.dispose=()=>{y.disposed=!0,y.generation++,y.clearTimer(),y.cache.clear(),y.resize.disconnect(),y.connection?.removeEventListener?.("ready",y.retryHistory),document.removeEventListener("visibilitychange",y.visibility),t.remove()},y.retryHistory=()=>{y.phase!=="error"||y.disposed||(y.retryAt=0,y.load())},y.visibility=()=>{document.hidden?y.clearTimer():y.active()&&y.load()},document.addEventListener("visibilitychange",y.visibility),n.addEventListener("click",S=>{S.stopPropagation()}),r.addEventListener("click",S=>{c.includes(S.target)||(y.selected=null,y.hovered=null,y.render())}),c.forEach((S,L)=>{let N=()=>{y.hovered=null,y.selected=y.selected===L?null:L,y.render()};S.addEventListener("pointerenter",F=>{F.pointerType!=="touch"&&(y.hovered=L,y.render())}),S.addEventListener("pointerleave",()=>{y.hovered=null,y.render()}),S.addEventListener("click",F=>{F.stopPropagation(),N()}),S.addEventListener("keydown",F=>{F.key==="Enter"||F.key===" "?(F.preventDefault(),F.stopPropagation(),N()):F.key==="Escape"&&(y.selected=null,y.hovered=null,y.render())})}),y.load=async()=>{if(y.clearTimer(),!y.active())return;if(!y.directionEntity||typeof y.hass.callWS!="function"){y.phase="configuration",y.render();return}let S=y.period,L=y.cache.get(S);if(L&&Date.now()-L.loadedAt<y.refresh*1e3){y.phase="ready",y.render(),y.schedule();return}if(y.retryAt>Date.now()){y.render(),y.schedule();return}if(y.inFlight){y.schedule();return}let N=++y.generation,F=Date.now(),W=F-S*36e5;y.inFlight=!0,y.phase=L?"ready":"loading",y.render();try{let de=await y.hass.callWS({type:"history/history_during_period",start_time:new Date(W).toISOString(),end_time:new Date(F).toISOString(),entity_ids:[...new Set([y.directionEntity,y.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(y.disposed||N!==y.generation)return;y.cache.set(S,{data:Hc(de,W,F,y),loadedAt:Date.now()}),y.retryAt=0,y.phase="ready"}catch{if(y.disposed||N!==y.generation)return;y.phase="error",y.retryAt=Date.now()+y.refresh*1e3}finally{!y.disposed&&N===y.generation&&(y.inFlight=!1,y.render(),y.schedule())}},y.format=S=>y.number.format(S),y.duration=(S,L=!1)=>{let N=Math.round(S/6e4);return N<60?y.format(N)+" min":y.format(Math.floor(N/60))+" h"+(N%60?" "+(L?y.format(N%60).padStart(2,y.format(0)):y.format(N%60)+" min"):"")},y.sectorPath=(S,L,N=6)=>{let F=(K,$)=>{let q=($-90)*Math.PI/180;return[160+K*Math.cos(q),160+K*Math.sin(q)].map(Q=>Q.toFixed(2)).join(" ")},W=S*22.5-9.5,de=S*22.5+9.5;return"M "+F(N,W)+" L "+F(L,W)+" A "+L.toFixed(2)+" "+L.toFixed(2)+" 0 0 1 "+F(L,de)+" L "+F(N,de)+" A "+N.toFixed(2)+" "+N.toFixed(2)+" 0 0 0 "+F(N,W)+" Z"},y.render=()=>{if(y.disposed)return;let S=[y.phase,y.period,y.cache.get(y.period)?.loadedAt,y.selected,y.hovered,y.formatKey,y.inFlight,y.showPeriodButtons].join("|");if(y.renderKey===S)return;y.renderKey=S,i.hidden=!y.showPeriodButtons,Se(A,y.labels.dominant),Se(E,y.labels.frequency),Se(u,y.labels.calmShort),_.hidden=!y.speedEntity,ae(x,"data-has-calm",!!y.speedEntity),ae(a,"aria-label",y.labels.period),ae(s,"aria-label",y.labels.rose),[1,24,168].forEach((K,$)=>{let q=y.tabNodes[$];q||(q=X("button","swr-tab"),q.type="button",a.append(q),y.tabNodes[$]=q,q.addEventListener("click",Q=>{Q.stopPropagation(),y.period!==K&&(y.period=K,y.selected=null,y.hovered=null,y.generation++,y.inFlight=!1,y.retryAt=0,y.load())})),Se(q,y.labels.tabs[$]),ae(q,"aria-pressed",y.period===K)}),d.forEach((K,$)=>Se(K,y.labels.cardinals[$]));let L=y.cache.get(y.period),N=L?.data,F=y.phase==="ready"&&N?.wind>0;r.hidden=!F,b.hidden=F,f.hidden=!0;let W=F&&y.speedEntity&&y.speedFactor!==null;if(g.hidden=!W,ae(s,"data-speed-bands",!!W),ae(g,"aria-label",y.labels.speedBands),ae(n,"aria-busy",!!y.inFlight),Se(b,y.phase==="ready"?N?.calm>0?y.labels.calm:y.labels.empty:y.labels[y.phase]||y.labels.loading),Se(z,F?y.labels.directions[N.dominant]:y.phase==="ready"&&N?.calm>0?y.labels.calmShort:"—"),Se(C,F?y.format(N.bins[N.dominant]/N.wind*100)+" %":"—"),Se(P,y.speedEntity&&y.phase==="ready"&&N?.covered>0?y.duration(N.calm,!0):"—"),ae(x,"title",N&&y.phase==="ready"?y.labels.coverage+" "+y.duration(N.covered)+" / "+y.duration(N.end-N.start)+(y.speedEntity?" · "+y.labels.calmShort+" "+(N.covered>0?y.duration(N.calm):"—"):""):""),ae(x,"aria-description",x.getAttribute("title")),!F)return;let de=y.formatKey+"|"+y.speedUnit+"|"+!!W;if(y.chartData!==N||y.chartKey!==de){y.chartData=N,y.chartKey=de;let K=Math.max(...N.bins);y.sectorDetails=c.map(($,q)=>{let Q=N.bins[q],te=Q/N.wind*100,ee=y.labels.directions[q]+" · "+y.format(te)+" %",he=y.speedEntity&&Q?`
`+y.labels.mean+" : "+y.format(N.speedTotals[q]/Q)+(y.speedUnit?" "+y.speedUnit:"")+`
`+y.labels.maximum+" : "+y.format(N.speedMaxima[q])+(y.speedUnit?" "+y.speedUnit:""):"",le=ee+" · "+y.duration(Q)+he,ne=0,O=G=>Math.sqrt(36+13888*G/K);return l[q].forEach((G,D)=>{let ce=W?N.speedBins[q][D]:0;ae(G,"d",ce?y.sectorPath(q,O(ne+ce),O(ne)):""),ne+=ce}),ae($,"d",Q?y.sectorPath(q,Math.sqrt(36+13888*Q/K)):""),ae($,"tabindex",Q?0:-1),ae($,"aria-hidden",!Q),ae($,"aria-label",le),he?ee+`
`+y.labels.duration+" : "+y.duration(Q)+he:le})}c.forEach((K,$)=>{ae(K,"aria-pressed",y.selected===$),(y.hovered??y.selected)===$&&N.bins[$]&&(Se(f,y.sectorDetails[$]),f.hidden=!1)})},y}function cs(e){ai.get(e)?.dispose(),ai.delete(e)}function ds(e,t,n){let i=ai.get(e);i||(i=Kc(e),ai.set(e,i)),i.hass=n;let a=t,r=t.entity,s=a.speed_entity||null,o=String(n.states[s]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[o.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,d=a.show_period_buttons!==!1,f=[r,s,o].join("|"),g=i.connection!==n.connection;g&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==f||g)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=f,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=s,i.speedUnit=o,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let m=ni(n),h=m.toLowerCase().startsWith("fr"),b=n.locale?.number_format,x=m+"|"+b;i.formatKey!==x&&(i.number=Ie(n,1),i.formatKey=x),(!i.labels||i.french!==h)&&(i.french=h,i.labels=h?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let v=f+"|"+c;i.active()?i.loadKey!==v||!i.timer&&!i.inFlight?(i.loadKey=v,i.load()):i.render():i.clearTimer(),ti(i,n,t)}var us=`:host {display:block; min-width:0}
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
  border-radius: ${V.radius} !important;
  border: ${V.border} !important;
  box-shadow: ${V.shadow};
  background: ${V.background};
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
  font-family: ${V.fontFamily};
  color:var(--primary-text-color);
  font-weight:var(--signature-font-weight-normal,400);
  --sf-surface: ${V.background};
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
`;var ri=[1,2,3,4,5,6],Uc=0;function we(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function ln(e,t){e.textContent!==t&&(e.textContent=t)}function Le(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&we(i,"class",t),i}var ba=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function ps(e,t,n){let i=n/(ba(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function Jc(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,ba(t,a)*.78,ba(a,n)*.56),s=ps(a,t,r),o=ps(a,n,r);i+=` L${s.join(" ")} Q${a.join(" ")} ${o.join(" ")}`}return`${i} L${n.join(" ")}`}function Gc(e,t){let n=Le("g","sf-edge",!0),i=Le("defs",void 0,!0),a=Le("linearGradient",void 0,!0);we(a,"id",t+"-light");for(let[c,d]of[["0%","0"],["66%",".88"],["100%","1"]]){let f=Le("stop","sf-reflection-color",!0);we(f,"offset",c),we(f,"stop-opacity",d),a.appendChild(f)}let r=Le("mask",void 0,!0);we(r,"id",t+"-mask"),we(r,"maskUnits","userSpaceOnUse");for(let[c,d]of[["x",0],["y",0],["width","100%"],["height","100%"]])we(r,c,d);let s=Le("path","sf-mask-stroke",!0);r.appendChild(s),i.append(a,r);let o=Le("path","sf-line",!0),l=Le("g","sf-reflections",!0);return we(l,"mask",`url(#${t}-mask)`),n.append(i,o,l),e.appendChild(n),{group:n,line:o,maskStroke:s,pulses:l,gradient:t+"-light",particles:[]}}function ms(e){let t=Le("style");t.textContent=us;let n=Le("ha-card"),i=Le("div","sf-canvas");we(i,"role","group");let a=Le("svg","sf-wires",!0);we(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},s="signature-flow-"+ ++Uc,o=g=>{g.key==="Tab"&&we(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",o,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",d=g=>{let m=(g.animation?.currentTime??0)%1e3/1e3;return g.motionDirection<0?1-m:m},f=(g,m)=>{g.animation.currentTime=Math.min((g.motionDirection<0?1-m:m)*1e3,999.9999)};r.updateMotion=g=>{let m=!!(g.direction&&!g.hidden&&g.length&&g.speed),h=r.motionPreference?.matches;if(!m||h){g.particles.forEach(z=>{we(z.flow,"display","none"),h?(z.animation?.cancel(),z.animation=null):z.animation&&z.animation.playState!=="paused"&&z.animation.pause()});return}if(!c||document.hidden){for(let{animation:z}of g.particles)z&&z.playState!=="paused"&&z.pause();return}let b=Math.min(24,Math.max(8,g.length*.6)),x=Math.min(g.demand,Math.max(1,Math.floor(g.length/(b+12)))),v=g.count!==x||g.spacedLength!==g.length,w=g.particles[0]?.animation?d(g.particles[0]):0;for(;g.particles.length<x;){let z=Le("g","sf-flow",!0),E=Le("rect","sf-reflection",!0);we(E,"fill",`url(#${g.gradient})`),we(E,"y",-2.7),we(E,"height",5.4),we(E,"rx",2.7),z.appendChild(E),z.style.setProperty("offset-path",g.motion),g.pulses.appendChild(z),g.particles.push({flow:z,reflection:E})}let _=g.direction<0?"reverse":"normal",A=g.speed/g.length;g.particles.forEach((z,E)=>{if(we(z.flow,"display",E<x?"inline":"none"),E>=x){z.animation&&z.animation.playState!=="paused"&&z.animation.pause();return}we(z.reflection,"width",b),we(z.reflection,"x",2.7-b);let C=v||!z.animation?(w+E/x)%1:d(z);z.animation?(z.motionDirection!==g.direction||v)&&(z.motionDirection!==g.direction&&z.animation.effect.updateTiming({direction:_}),z.motionDirection=g.direction,f(z,C)):(z.animation=z.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:_}),z.motionDirection=g.direction,z.rate=null,f(z,C)),z.rate!==A&&(z.animation.updatePlaybackRate(A),z.rate=A),z.animation.playState==="paused"&&z.animation.play()}),g.count=x,g.spacedLength=g.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=g=>{typeof requestAnimationFrame=="function"&&((g===void 0?ri:[g]).forEach(m=>r.fitTargets.add(m)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let m=[...r.fitTargets].filter(x=>!r.nodes[x].el.hidden),h=m.map(x=>r.nodes[x]);r.fitTargets.clear(),h.forEach(x=>{x.number.style.fontSize=""});let b=h.map(x=>{let v=x.number.getBoundingClientRect().width,w=x.value.parentElement.getBoundingClientRect().width-x.unit.getBoundingClientRect().width-2;return v>w&&w>0?parseFloat(getComputedStyle(x.value).fontSize)*w/v:null});h.forEach((x,v)=>{b[v]!==null&&(x.number.style.fontSize=b[v]+"px")}),r.updateLeftConnections(m)})))},r.updateLeftConnections=(g=[1,2,3])=>{if(!r.center)return;let m=g.filter(w=>[1,2,3].includes(w)&&!r.edges[w].hidden&&(w===2||i.classList.contains("sf-narrow")));if(!m.length)return;let{x:h,y:b}=r.center,x=i.getBoundingClientRect().left;m.map(w=>{let _=r.nodes[w],A=w===2?b:r.center[w],z=(_.unit.textContent?_.unit:_.number).getBoundingClientRect().right,E=Math.min(h-10,z-x+12);return[w,w===2?[[E,b],[h,b]]:[[E,A],[h,A],[h,b]]]}).forEach(([w,_])=>r.route(w,_))},r.draw=()=>{let g=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",g);let m=i.getBoundingClientRect();if(!m.width||!m.height)return;let h=m.width-(g?8:0);i.classList.toggle("sf-narrow",h<460),i.classList.toggle("sf-small",h<352);let b=C=>{let u=r.nodes[C].el.getBoundingClientRect();return{left:u.left-m.left,right:u.right-m.left,top:u.top-m.top,bottom:u.bottom-m.top,cx:(u.left+u.right)/2-m.left,cy:(u.top+u.bottom)/2-m.top}},x=b(1),v=b(3),w=b(5),_=m.width/2,A=m.height*r.middlePosition/100;r.center={x:_,y:A,1:x.cy,3:v.cy},we(a,"viewBox","0 0 "+m.width+" "+m.height);let z=r.route=(C,u)=>{let P=r.edges[C],y=Jc(u);if(P.line.getAttribute("d")===y)return;let j=P.length&&P.points?.length===u.length&&P.points.slice(1).every((F,W)=>F[0]===u[W+1][0]&&F[1]===u[W+1][1]),S=P.particles[0],L=j&&S?.animation?(1-d(S))*P.length:null;we(P.line,"d",y),we(P.maskStroke,"d",y);let N='path("'+y+'")';P.motion=N,P.particles.forEach(F=>F.flow.style.setProperty("offset-path",N)),P.length=P.line.getTotalLength(),P.points=u,L!==null&&P.length&&f(S,Math.max(0,Math.min(1,1-L/P.length))),r.updateMotion(P)},E=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!E&&z(1,[[_,x.bottom],[_,A]]),r.updateLeftConnections(),r.edges[5].hidden||z(5,[[_,A],[w.left,A]]),!r.edges[3].hidden&&!E&&z(3,[[_,v.top],[_,A]]);for(let C of[4,6]){if(r.edges[C].hidden)continue;let u=b(C);if(C===4){let P=r.nodes[C],y=Math.max(0,P.label.getBoundingClientRect().top-m.top-u.top),j=Math.max(P.number.getBoundingClientRect().bottom,P.unit.textContent.trim()?P.unit.getBoundingClientRect().bottom:-1/0,P.secondary.textContent.trim()?P.secondary.getBoundingClientRect().bottom:-1/0)-m.top,S=Math.max(0,u.bottom-j-y);z(C,[[u.cx,u.bottom-S],[u.cx,w.top-S]])}else z(C,[[u.cx,u.top],[u.cx,w.bottom]])}r.fitValues(),we(r.junction,"cx",_),we(r.junction,"cy",A)};for(let g of ri){let m=Le("div","sf-node sf-slot-"+g),h=Le("span","sf-icon"),b=Le("ha-icon");b.setAttribute("aria-hidden","true"),h.appendChild(b),h.appendChild(Le("ha-ripple"));let x=Le("span","sf-content"),v=Le("span","sf-label"),w=Le("span","sf-value"),_=Le("span"),A=Le("span","sf-unit");w.append(_,A);let z=Le("span","sf-secondary");for(let E of[m,w,z])E.dataset.pinIndex=String(g);x.append(v,w,z),m.append(h,x),i.appendChild(m),r.nodes[g]={el:m,icon:b,label:v,value:w,number:_,unit:A,secondary:z,iconBox:h},r.edges[g]=Gc(a,s+"-"+g)}return r.junction=Le("circle","sf-junction",!0),we(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(g=>{let{intersectionRect:m}=g.at(-1),h=m.width>0&&m.height>0;c!==h&&(c=h,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",o,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(g=>g.particles.forEach(m=>m.animation?.cancel()))},r}var ya=(e,t,n)=>Math.min(n,Math.max(t,e)),oi=new WeakMap,hs=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function Xc(e,t){if(typeof e!="string")return;if(hs.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function fs(e,t,n,i,a){let r=n[i],s=Xc(r,a),o=s&&e.states?.[s],l=typeof r=="string"&&hs.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,d,f="";if(l){let g=Z(o?.state),m=g===null?null:Z(g*(Z(i==="primary"?t.primary_scale:1)??1));if(m!==null)d=m===g?Ne(e,s).value:He(e,m,s),f=String(c??o.attributes?.unit_of_measurement??"");else{let h=!o||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(o.state),b=(e.locale?.language||e.language||"").startsWith("fr");d=h?i==="primary"?"—":b?"Indisponible":"Unavailable":o.state}}else{let g=t[i];d=String((g&&typeof g=="object"?g.text:g)??"").trim(),d?f=String(c??""):i==="primary"&&(d="—")}return{entity:s,state:o,direct:l,value:d,unit:f}}function Yc(e,t,n,i){let a=n.direct?n.state:void 0,r=Z(a?.state),s=Z(e.primary_scale)??1,o=r===null?null:Z(r*s*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,Z(e.deadband)??0),d=e.animate===!1||o===null||Math.abs(o)<=c?0:Math.sign(o),f=(A,z)=>Z(e.animation?.[A])??Z(t.animation?.[A])??z,g=ya(Math.floor(f("max_arrows",5)),1,12),m=Math.max(1,f("reference",1e4)),h=l==="kW"?1e3:l==="MW"?1e6:1,b=Math.min(1,Math.abs(o??0)*h/m),x=1+(g-1)*b,v=i===void 0||Math.abs(x-i)>.6?Math.round(x):i,w=Math.max(1,f("speed",24)),_=d?Math.round(w*(1+1.6*Math.sqrt(b))):w;return{direction:d,demand:ya(v,1,g),speed:_}}function xa(e,t,n,i,a,r){let s=i?{action:"more-info"}:{action:"none"},o={tap_action:a[r+"tap_action"]??s,hold_action:a[r+"hold_action"]??s,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};ge(e,t,n,i,o);let l=Object.values(o).some(c=>(c?.action??c)!=="none");return we(e,"aria-disabled",!l),we(e,"tabindex",(o.tap_action.action??o.tap_action)==="none"?-1:0),l}function gs(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:fn(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&Ee(t,n,i),e.badge&&e.iconBox.append(e.badge))}function bs(e,t,n,i=t){let a=oi.get(e);(!a||a.host.parentNode!==e)&&(va(e),a=ms(e),oi.set(e,a));let r=a.hass,s=a.config===t&&a.original===i&&r&&r.language===n.language&&_t(r,n)&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let o=t.slots||{},l=b=>!!(o[b]&&o[b].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),f=l(3)||l(6),g=d===f?50:d?75:25,m=ya(Z(t.height)??310,280,600),h=!a.drawn||g!==a.middlePosition||m!==a.height;a.middlePosition=g,a.height=m,a.host.style.setProperty("--sf-full-height",m+"px"),we(a.host,"data-sf-rows",1+Number(d)+Number(f)),a.canvas.style.setProperty("--sf-middle-position",g+"%"),we(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let b of ri){let x=a.nodes[b],v=a.edges[b],w=o[b]||{},_=i.slots?.[b]||w,A=!l(b),z=A||[4,6].includes(b)&&!l(5);if((x.el.hidden!==A||v.hidden!==z)&&(h=!0),x.el.hidden=A,v.hidden=z,we(v.group,"display",z?"none":"inline"),A){v.wasHidden=!0,a.updateMotion(v);continue}if(s&&x.sourceIds&&x.sourceIds.every((W,de)=>n.states?.[W]===x.sourceStates[de])){gs(x,n,t,x.sourceIds);continue}let E=fs(n,w,_,"primary",t.entity),C=fs(n,w,_,"secondary",t.entity),u=C.value+(C.unit?" "+C.unit:""),P=String(w.name??E.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+b),y=se(w.color,"var(--secondary-text-color, #676767)"),j=w.icon||E.state?.attributes?.icon||"mdi:flash",S=Yc(w,t,E,v.demand),L=v.wasHidden!==z||v.direction!==S.direction||v.speed!==S.speed||v.demand!==S.demand;Object.assign(v,S,{wasHidden:z}),x.el.style.getPropertyValue("--sf-color")!==y&&(x.el.style.setProperty("--sf-color",y),v.group.style.setProperty("--sf-color",y)),(x.number.textContent!==E.value||x.unit.textContent!==(E.unit?" "+E.unit:""))&&a.fitValues(b),b===4&&x.secondary.textContent!==u&&(h=!0),ln(x.label,P),ln(x.number,E.value),ln(x.unit,E.unit?" "+E.unit:""),ln(x.secondary,u),we(x.secondary,"title",u),we(x.icon,"icon",j),we(v.group,"data-direction",S.direction),L&&a.updateMotion(v);let N=[...new Set([E.entity,C.entity].filter(Boolean))];x.sourceIds=N,x.sourceStates=N.map(W=>n.states?.[W]),gs(x,n,t,N),we(x.el,"aria-label",[P,E.value+(E.unit?" "+E.unit:""),u].filter(Boolean).join(" · ")),we(x.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+P),xa(x.el,n,e.host,E.entity,w,""),xa(x.value,n,e.host,E.entity,w,"primary_");let F=xa(x.secondary,n,e.host,C.entity,w,"secondary_");x.secondary.classList.toggle("sf-detail",!!u&&F),u||we(x.secondary,"tabindex",-1)}Fe(a.host,n,t,Ce(i)),we(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),h&&a.draw(),a.drawn=!0}function va(e){oi.get(e)?.dispose(),oi.delete(e)}var Xt=new WeakMap,si={action:"more-info"},xs=_n+Mt+`
:host([hidden]),[hidden]{display:none!important}
ha-card.equipment{display:block;position:relative;padding:0;min-height:0}
ha-card.hue-scene,ha-card.hue-brightness{border:0}
ha-card:is(.hue-scene,.hue-brightness)::after{content:'';position:absolute;inset:0;border:${V.border};border-radius:inherit;pointer-events:none}
.preset-main{width:100%;min-width:0;min-height:44px;text-align:start}
.name{white-space:normal;overflow-wrap:anywhere;font-weight:var(--signature-font-weight-semibold,600)}
.state{font-size:var(--signature-secondary-font-size,13px);color:var(--secondary-text-color);white-space:pre-line}
.hue-tile{width:100%;position:relative;display:grid;justify-items:center;align-content:center;overflow:hidden;border-radius:${V.radius};box-sizing:border-box}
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
`;function cn(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function li(e){let t=Xt.get(e);t&&(Xt.delete(e),t.delegated&&An(e))}function Zc(e,t){let n=Xt.get(e);if(n&&n.kind===t)return n;li(e);let i=p("style");i.textContent=xs;let a=p("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},Xt.set(e,n),n}function Qc(e,t,n){let i=Ce(t);e.badge??=p("span","badge-slot",e.card);let a=Ee(n,t,i);e.badge.replaceChildren(...a?[a]:[]),Fe(e.card,n,t,i)}function ed(e,t,n){let i=Xt.get(e);if(i?.kind!=="animation"&&(li(e),i={kind:"animation",delegated:!0,root:e},Xt.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,s)=>{i.animations[s]&&(a[s]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=ws(n,t)),Sn(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=p("style","",e),i.style.textContent=xs),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let s=e.querySelector('[data-pin-index="'+(r+1)+'"]');s&&(s.setAttribute("aria-checked",String(a==="hue-animation-stop")),s.disabled=a==="hue-animation-disabled")})}function ys(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&!!n?.states?.[e.selection_entity]&&n.states[e.selection_entity].state===(e.name??t?.attributes?.friendly_name)&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function td(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function vs(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function ws(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return $e(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let s=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?s?"Éteinte":"Off":Number.isFinite(r)?vs(a)+" %":s?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?$e(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function nd(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function _s(e,t,n){let i=p("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?U("mdi:lightbulb"):null;a&&i.append(a);let r=p("span","name",i),s=t==="light"?p("span","state",i):null;return{button:i,name:r,state:s,icon:a,mode:t}}function ks(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:s}=ys(n,a,i),o=n.name??a?.attributes?.friendly_name??n.entity??"";M(e.name,o),e.button.disabled=!r,e.button.setAttribute("aria-label",o);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",td(n.palette)),e.button.setAttribute("aria-pressed",String(s)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:si;else{e.state.hidden=n.show_state===!1,M(e.state,ws(i,n));let c=wt(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?a?.state==="on"?se(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=se(n.icon_color,c?"rgb("+c.join(",")+")":d),un(e.icon,!!c,i.themes?.darkMode),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:si}ge(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function id(e,t,n,i){e.card.setAttribute("role","group"),e.card.setAttribute("aria-label",n.name??cn(i,"Scènes","Scenes"));let a=n.items??[],r=e.rows??=[];for(;r.length>a.length;)r.pop().button.remove();a.forEach((s,o)=>{let l=r[o];if(!l){l=r[o]=_s(e.card,"scene",o+1),l.button.className="scene-choice";let c=p("span","swatch");c.setAttribute("aria-hidden","true"),l.button.prepend(c)}ks(l,t,{selection_entity:n.selection_entity,selection_light:n.selection_light,tap_action:n.tap_action,double_tap_action:n.double_tap_action,hold_action:n.hold_action??si,...s},i)})}function zs(e,t,n,i,a){return gn(n,i,r=>{let s=e.config.entity,o=a(s,r);return o?ze(e.hass,t,s,o,n):!1})}function wa(e,t){return e.mode==="brightness"&&e.brightness_style==="graduated"&&e.entity?.startsWith("light.")&&vt(t)}function ad(e,t){let n=c=>`color-mix(in srgb,hsl(${c} 100% 50%) 90%,var(--ink))`,i=Ye(e.wrap,{intervals:20,markColor:c=>n(c*360)}),{input:a,scale:r}=i;r.classList.add("hue-scale"),a.dataset.pinIndex="3",i.setBounds(0,360,1);function s(c,d){r.toggleAttribute("data-unset",c==null),r.style.setProperty("--tone",n(c??0)),i.paint(c??0,c==null?cn(e.hass,"Aucune teinte","No hue"):c+"°",d)}let o=(c,d)=>({action:"perform-action",perform_action:"light.turn_on",target:{entity_id:c},data:{hs_color:[d,100]}}),l=zs(e,t,a,s,o);return a.addEventListener("pointerup",c=>{if(c.button!==0||a.disabled||!r.hasAttribute("data-unset"))return;let d=e.config.entity;ze(e.hass,t,d,o(d,0),a)!==!1&&s(0)}),(c,d)=>{let f=c.attributes.hs_color,m=c.state==="on"&&Number.isFinite(f?.[0])&&f[1]>0?Math.round(f[0]):null,h=m===0&&a.valueAsNumber===360?360:m;l(h,!["on","off"].includes(c.state),cn(e.hass,"Teinte","Hue")+" · "+d)}}function rd(e,t,n,i){let a=p("div","brightness",e),r=p("div","brightness-header",a),s=p("button","preset-main",r),o=U("mdi:lightbulb");p("span","icon",s).append(o);let l=p("span","name",s),c=p("output","",s),d=p("button","switch",r);d.setAttribute("role","switch"),d.dataset.pinIndex="2",a.classList.toggle("graduated",n);let f=n?Ye(a,{intervals:20,majorEvery:5,labels:!0}):null,g=f?.input??p("input","solid",a);g.type="range",g.min="0",g.max="100",g.step="1",g.dataset.pinIndex="1";function m(b,x=!1){let v=b==null?"—":b+" %";f?f.paint(b??0,v,x):(x||(g.value=String(b??0)),g.style.setProperty("--brightness",g.value+"%"),g.setAttribute("aria-valuetext",v)),M(c,v)}let h={wrap:a,button:s,name:l,icon:o,power:d};return h.updateLevel=zs(h,t,g,m,nd),i&&(h.updateHue=ad(h,t)),d.addEventListener("click",()=>{let b=h.config.entity,x=h.hass.states[b]?.state==="on";ze(h.hass,t,b,{action:"perform-action",perform_action:x?"light.turn_off":"light.turn_on",target:{entity_id:b}},d)}),h}function od(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=vs(a),{available:s}=ys(n,a,i),o=a?.attributes?.supported_color_modes,l=!s||!String(n.entity).startsWith("light.")||Array.isArray(o)&&o.length>0&&o.every(d=>d==="onoff"||d==="unknown");e.wrap.style.setProperty("--accent",se(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let c=n.name??a?.attributes?.friendly_name??n.entity??"";M(e.name,c),e.power.hidden=n.show_power_switch!==!0,e.power.hidden||(e.power.disabled=!n.entity?.startsWith("light.")||!["on","off"].includes(a?.state),e.power.setAttribute("aria-checked",String(a?.state==="on")),e.power.setAttribute("aria-label",cn(i,"Marche/arrêt","Power")+" · "+(a?.attributes?.friendly_name||c))),e.updateLevel(r,l,cn(i,"Luminosité","Brightness")+" · "+c),e.updateHue?.(a,c),ge(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??si})}function Ss(e,t,n){let i=t.mode||"light";if(i==="animation"){ed(e,t,n);return}let a=i==="brightness"&&t.brightness_style==="graduated",r=wa(t,n.states?.[t.entity]),s=Zc(e,"hue-"+i+(a?" graduated-control":"")+(r?" color-control":"")),o=e.host;i==="brightness"?(s.control??=rd(s.card,o,a,r),od(s.control,o,t,n)):i==="scene_grid"?id(s,o,t,n):(s.tile??=_s(s.card,i==="scene"?"scene":"light"),ks(s.tile,o,t,n)),Qc(s,t,n)}var ci=new WeakMap,As=new WeakMap,Cs=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function _a(e){return Array.isArray(e)?e.map(_a):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,_a(e[t])])):e}function sd(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!Cs(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:s,users:o,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(_a(c));i.has(d)||i.set(d,c)}return i}function ka(e,t){let n=ci.get(e);n&&(ci.delete(e),n.session?.remove(n,t))}function Es(e){ka(e,!1)}function Ms(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,s=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!s||!Cs(i.users,a)){ka(e,!0);return}let o=ci.get(e);if(o&&o.connection===s&&o.user===a&&o.admin===r&&o.options===i){o.config=t,o.hass=n;return}let l=sd(i,a,r),c=JSON.stringify([...l.keys()]);if(o&&o.connection===s&&o.user===a&&o.admin===r&&o.signature===c){Object.assign(o,{config:t,options:i,hass:n});return}ka(e,!0);let d={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:s,signature:c};if(ci.set(e,d),!l.size)return;let f=As.get(s);f||As.set(s,f=new Map);let g=JSON.stringify([a,c]),m=f.get(g);if(!m){let h=e.ownerDocument?.defaultView||window;m=gr(s,a,[...l.values()],h,()=>{f.get(g)===m&&f.delete(g)}),f.set(g,m)}d.session=m,m.add(d),m.start(d)}var ld={compact:Sn,square:mo,thermostat:ur,cover:Fr,humidifier:Rr,printer:eo,gauge:oo,details:co,activities:_o,room:ns,panel:is,header:Oo,navigation:Io,weather:os,wind_rose:ds,flow:bs,hue:Ss,schedule:Mr,heating:jr},cd={compact:An,thermostat:pr,cover:Or,humidifier:Dr,printer:to,activities:wo,room:Qn,panel:Qn,header:Xn,navigation:Xn,weather:rs,wind_rose:cs,flow:va,hue:li,schedule:Lr,heating:Tr},dd=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function ud(e,t){let n=["header","navigation"].includes(t)?la(e):void 0,i=new Set([...Ce(e),...mn(e,n)]),a=new Set,r=!1;function s(o){if(!(!o||typeof o!="object")){o.condition==="location"&&(r=!0),o.condition==="screen"&&typeof o.media_query=="string"&&a.add(o.media_query);for(let[l,c]of Object.entries(o))["pin","reactions"].includes(l)||(dd(c)?i.add(c):typeof c=="object"&&s(c))}}return s(e),{ids:[...i],queries:a,location:r}}var za=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static async getConfigElement(){return await import("./ha-signature-editor.js?v=92e7d3fb9e6b6797"),document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return La(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;Na(t,n),t=Ma(t,n),this._stop(),this._config=t,this._styles=[],this._fields=Eo(t,this._styles),this._watch=ud(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;if(t==="compact"&&this._config?.compact_mode==="metrics")return 2;if(t==="humidifier")return this._config?.light_entity?4:2;if(t==="hue"&&this._config?.mode==="scene_grid")return Math.max(1,Math.ceil((this._config.items?.length??0)/2));if(t==="hue"&&this._config?.mode==="brightness")return wa(this._config,this._hass?.states?.[this._config.entity])?3:2;if(t==="printer"){let n=this._config??{},{pause:i,resume:a,stop:r}=rn(this._hass?.entities,n.entity);return 1+(n.camera_entity?4:0)+(n.progress_entity||n.remaining_time_entity||n.end_time_entity||n.layer_entity||n.total_layers_entity||n.stage_entity||n.filament_weight_entity?1:0)+(n.nozzle_entity||n.bed_entity||n.chamber_entity?2:0)+(n.variant==="combined"?4*Math.ceil((n.ams_tray_entities?.length??0)/4):Math.ceil((n.ams_tray_entities?.length??0)/2))+(n.pause_action||n.resume_action||n.stop_action||!n.camera_entity&&n.light_entity||i||a||r?1:0)+(n.sections?.length??0)}return t==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):t==="gauge"?4+(this._config?.sections?.length??0):t==="heating"?3+(this._config?.items?.length??0):t==="schedule"?9:t==="details"?1+(this._config?.sections?.length??0):t==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return Pa(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Es(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],cd[this.constructor.kind]?.(this.shadowRoot),$i(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){this._stop(),this._connection=t.connection,this._templates=Mo(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()},t.entities),this._templateChanged=!0;let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(Wa(this._config,t.connection,o));for(let l of this._watch.queries){let c=matchMedia(l);c.addEventListener("change",o),this._listeners.push(()=>c.removeEventListener("change",o))}}if(!r&&i?.entities!==t.entities&&this._templates.refreshPrecision?.(t.entities),vr(this,this._config,t),Ms(this,this._config,t),!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&_t(i,t)&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(o=>t.states[o]===i.states[o])&&(n!=="printer"||Object.values(rn(t.entities,this._renderConfig?.entity)).every(o=>t.states[o]===i.states[o])))return;let s=zo(this._styles,t);(this._templateChanged||s)&&(this._templateChanged=!1,this._renderConfig=this._fields.length||this._styles.length?structuredClone(this._templates.config):this._config,So(this._renderConfig,this._styles),this._fields.length&&vi(this._config,this._renderConfig)),this._last=t,ld[n](this.shadowRoot,this._renderConfig,t,this._config)}},Ls=window.customCards??=[],Ns=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(mi)){let r=fi(e);customElements.get(r)||customElements.define(r,class extends za{static kind=e}),Ls.some(s=>s.type===r)||Ls.push({type:r,get name(){return"Signature "+(Ns()?t:n)},get description(){return Ns()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
