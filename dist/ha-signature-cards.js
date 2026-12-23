/*! Signature Cards v6.45.4 | GPL-3.0-only */
var Ts={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},un=new Map;function Oe(e,t,n=0){let i=e.locale?.number_format,a=i==="system"?void 0:Ts[i]??e.locale?.language??e.language,r=i!=="none",o=[a,r,n,t].join("|"),s=un.get(o);return s||(s=new Intl.NumberFormat(a,{minimumFractionDigits:n,maximumFractionDigits:t,useGrouping:r,signDisplay:"negative"}),un.size>=48&&un.clear(),un.set(o,s)),s}function di(e,t){let n=e.states?.[t]?.attributes,i=e.entities?.[t]?.display_precision??n?.display_precision??n?.suggested_display_precision;return Number.isInteger(i)&&i>=0&&i<=20?i:void 0}function He(e,t,n,i){let a=di(e,n);if(a!=null)return Oe(e,a,a).format(t);let r=Math.min(20,String(t).split(/[eE]/)[0].split(".")[1]?.length??0);return Oe(e,i??20,i==null?r:0).format(t)}var Ca={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function oe(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Ca,i)?`var(--${i}-color, ${Ca[i]})`:globalThis.CSS?.supports("color",n)?n:t}function Z(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Ma(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}var Ea=new WeakMap;function qs(e){let t=Ea.get(e);if(t&&t.source.length===e.length&&t.source.every((a,r)=>a.value===e[r]?.value&&a.color===e[r]?.color))return t.stops;let n=[],i=[];for(let a of e){let r=a?.value,o=a?.color;n.push({value:r,color:o});let s=Z(r),l=Ma(o);s!==null&&l&&i.push({at:s,rgb:l})}return i.sort((a,r)=>a.at-r.at),Ea.set(e,{source:n,stops:i}),i}function Fs(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=qs(e.values);if(!n.length)return null;let i=Z(t);if(i===null)return"var(--secondary-text-color, #888)";let a=o=>`rgb(${o.join(", ")})`,r=n[0];for(let o=1;o<n.length;o++){let s=n[o];if(i<=s.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let l=(i-r.at)/(s.at-r.at);return a(r.rgb.map((c,d)=>Math.round(c+l*(s.rgb[d]-c))))}r=s}return a(r.rgb)}function La(e,t){let n=t==="compact"||t==="hue"&&e.mode==="animation",i=e.icon_opacity_unavailable,a=i===.4||i==="0.4",r=n&&e.value_style==="button"&&e.value_background===!1,o=n&&e.secondary_swatch_attribute==="color"&&e.secondary_swatch_empty_attribute==="empty";if(!a&&!r&&!o&&!(n&&Object.hasOwn(e,"icon_rgb_outline")))return e;let s={...e};return a&&(s.dim_unavailable_icon??=!0,delete s.icon_opacity_unavailable),r&&(s.value_style="button_flat",delete s.value_background),o&&(s.show_spool_color??=!0,delete s.secondary_swatch_attribute,delete s.secondary_swatch_empty_attribute),n&&delete s.icon_rgb_outline,s}function Ge(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,s=n.states?.[r?.entity||i]?.state,l=Fs(r,s),c=oe(t.color),d=l||oe(t.background||t.color);e.style.color=l||oe(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let g=!a||["unknown","unavailable"].includes(a.state),f=Z(t.icon_opacity);i&&g&&(t.dim_unavailable_icon===!0?f=.4:t.dim_unavailable_icon==null&&(f=Z(t.icon_opacity_unavailable)??f)),e.style.opacity=f===null?"":String(Math.max(0,Math.min(1,f)))}function wt(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function _t(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||wt(e))?n:void 0}function ui(e,t){let n=r=>r.reduce((o,s,l)=>{let c=s/255,d=c<=.04045?c/12.92:((c+.055)/1.055)**2.4;return o+d*[.2126,.7152,.0722][l]},0),i=n(e);return(t==null?[255,28]:[t?28:255]).some(r=>{let o=n(e.map(s=>s*.16+r*.84));return(Math.max(i,o)+.05)/(Math.min(i,o)+.05)<3.05})}function pn(e,t,n,i){let a=t&&Ma(e.style.color),r=!!(a&&ui(a,n)),o=oe(i,r?"var(--secondary-text-color,#5f6368)":"");e.style.stroke=o,e.style.strokeWidth=o?"1.5px":"",e.style.paintOrder=o?"stroke fill":"",e.toggleAttribute("data-low-contrast",r)}var mi={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],schedule:["Planning","Schedule","Semaine de chauffage et détail des créneaux par jour.","Weekly heating schedule with daily time slots."],heating:["Chauffage","Heating","Comparer et régler les consignes, plannings et profils par pièce.","Compare and edit setpoints, schedules and profiles by room."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],printer:["Imprimante 3D","3D Printer","Caméra, progression, températures et filaments AMS.","Camera, progress, temperatures, and AMS filaments."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},gi=e=>"signature-"+e.replaceAll("_","-"),Os=new Map(Object.keys(mi).map(e=>["custom:"+gi(e),e])),lt=e=>Os.get(e?.type),pi={thermostat:"climate",schedule:"schedule",cover:"cover",humidifier:"humidifier",printer:"sensor"},De=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),gt={temperature_entity:"room-temperature",humidity_entity:"room-humidity"};function Na(e,t){if(e=La(e,t),t!=="room"||!Object.keys(gt).some(i=>Object.hasOwn(e,i)))return e;let n={...e,sub_buttons:[...e.sub_buttons??[]]};for(let[i,a]of Object.entries(gt))De(e[i])&&!n.sub_buttons.some(r=>String(r?.css_class??"").split(/\s+/).includes(a))&&n.sub_buttons.push({entity:e[i],css_class:a}),delete n[i];return n}function Pa(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(De),o=c=>r.find(d=>d.startsWith(c+".")),s=c=>r.find(d=>a[d]?.attributes?.device_class===c),l=c=>c?{entity:c}:{};if(e==="printer")return l(r.find(c=>c.startsWith("sensor.")&&/_print_status$/.test(c)));if(pi[e])return l(o(pi[e]));switch(e){case"compact":return l(n.find(De)??o("sensor")??r[0]);case"gauge":return l(r.find(c=>{let d=a[c]?.state;return typeof d=="string"&&d.trim()&&Number.isFinite(Number(d))})??o("sensor")??r[0]);case"details":{let c=o("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(o("sensor")??r[0]);case"room":{let c=[];for(let d of["temperature","humidity"]){let g=s(d);g&&c.push({entity:g,css_class:gt[d+"_entity"]})}return{sub_buttons:c}}case"heating":{let c=o("climate");return{items:c?[{entity:c}]:[]}}case"activities":{let c=o("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(o("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(o("light"))}}function Is(e){return e?.entity?De(e.entity):!!(e?.name&&e.tap_action)}function ja(e,t=lt(e)){let n=lt(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!De(e.entity))throw Error("Signature Cards: invalid entity.");let i=pi[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="heating"){let a={entity:"climate",schedule_entity:"schedule",profiles_entity:"input_text",order_entity:"input_text",automation_entity:"automation"};if(!Array.isArray(e.items)||e.items.some(r=>!r?.entity||Object.entries(a).some(([o,s])=>r[o]!=null&&(!De(r[o])||!r[o].startsWith(s+".")))||r.profiles_entity&&r.profiles_entity===r.order_entity))throw Error("Signature Cards: each heating room needs a climate entity and distinct, valid optional helpers.")}if(n==="humidifier"&&e.light_entity&&(!De(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(n==="printer"){for(let[a,r]of[["camera_entity",/^(camera|image)\.[a-z0-9_]+$/],["light_entity",/^light\.[a-z0-9_]+$/]])if(e[a]&&!r.test(e[a]))throw Error(`Signature Cards: invalid printer ${a}.`);if(e.ams_tray_entities!=null&&(!Array.isArray(e.ams_tray_entities)||!e.ams_tray_entities.every(De)))throw Error("Signature Cards: AMS trays must be a list of entities.")}if(["thermostat","cover","schedule"].includes(n)&&e.automation_entity&&!De(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(["schedule","thermostat"].includes(n)&&e.profiles_entity&&(!De(e.profiles_entity)||!e.profiles_entity.startsWith("input_text.")))throw Error("Signature Cards: optional input_text profiles entity expected.");if(["schedule","thermostat"].includes(n)&&e.order_entity&&(!De(e.order_entity)||!e.order_entity.startsWith("input_text.")||e.order_entity===e.profiles_entity))throw Error("Signature Cards: last order requires an input_text distinct from the profiles helper.");if(n==="schedule"&&e.climate_entity&&(!De(e.climate_entity)||!e.climate_entity.startsWith("climate.")))throw Error("Signature Cards: optional climate entity expected.");if(n==="thermostat"){if(e.schedule_entity&&(!De(e.schedule_entity)||!e.schedule_entity.startsWith("schedule.")))throw Error("Signature Cards: optional schedule entity expected.");if(e.mode_entity&&!De(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.climate_controls!=null&&typeof e.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:o,badge:s}=e;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(o!=null&&(!Array.isArray(o)||o.length>3||o.some(l=>!De(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(s?.entity&&!De(s.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details","printer"].includes(n)&&e.sections!=null&&(!Array.isArray(e.sections)||e.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!Is(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(e.range){let{entity:a,min:r,max:o,step:s=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,o,s].every(Number.isFinite)||s<=0||r>=o||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((o-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="hue"&&e.mode==="scene_grid"&&e.items!=null&&(!Array.isArray(e.items)||e.items.some(a=>!/^scene\.[a-z0-9_]+$/.test(a?.entity))))throw Error("Signature Cards: each Hue grid item needs a scene entity.");if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!De(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function Ta(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details","printer"].includes(e)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:e==="panel"&&t.variant==="room_header"&&!t.entity?.startsWith("media_player.")?{columns:"full",rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.compact_mode==="metrics"||t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var $s=/^[a-z0-9_]+\.[a-z0-9_]+$/,Ws=/^(entity|entity_id|entities|entity_ids|primary|secondary|value_secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Rs={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},qa={unavailable:{icon:"mdi:help-network-outline",color:"red"},connectivity:{icon:"mdi:lan-disconnect",color:"orange"},unifi:{icon:"mdi:router-wireless",color:"teal"},battery:{icon:"mdi:battery-low",color:"amber"},execution_errors:{icon:"mdi:script-text-outline",color:"purple"},flapping:{icon:"mdi:pulse",color:"pink"},update_available:{icon:"mdi:update",color:"blue"},coherence:{icon:"mdi:check-network-outline",color:"red"},rule:{icon:"mdi:format-list-checks",color:"red"},alert:{icon:"mdi:alert-circle",color:"red"}},Ds={icon:"mdi:clock-outline",color:"orange"},hi="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",bi=new WeakMap,Fa=new WeakMap,fi=new WeakMap;function yi(e){return typeof e=="string"&&$s.test(e)}function Ce(e){if(!e||typeof e!="object")return[];let t=bi.get(e);if(t)return t;let n=new Set;function i(r){yi(r)&&n.add(r)}function a(r,o){if(typeof r=="string"){if(Ws.test(o)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let s of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(r))for(let s of r)a(s,o);else if(r&&typeof r=="object")for(let[s,l]of Object.entries(r))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(s)||a(l,s)}return i(e.entity),a(e,""),t=Object.freeze([...n]),bi.set(e,t),t}function xi(e,t){let n=e?.sensors?.[t];return yi(n)?n:Rs[t]}function Qt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function gn(e,t){let n=e?.alert_manager,i=lt(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(s=>Qt(n,s?.alert_manager)):[];(!a||i==="header")&&r.push(n);let o=new Set;for(let s of r)s!==!1&&(o.add(xi(s,"active")),o.add(xi(s,"pending")));return[...o]}var Oa={records:new Map,truncated:!1};function Bs(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),Oa;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),Oa;let o=i.attributes?.alerts_revision;if(o!=null&&a?.revision===o&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let g of l){if(typeof g?.id!="string"||!yi(g.entity_id))continue;let[f,m]=g.id.split(":");if(!f||!m)continue;let h=f==="rule"?null:f,b={id:g.id,pack:h,rule:h?null:m},x=s.get(g.entity_id);x?x.push(b):s.set(g.entity_id,[b])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:s,truncated:c};return e.set(n,{source:i,revision:o,count:r,index:d}),d}function mn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function Vs(e,t,n,i){let a=mn(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let c of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(c.pack??c.rule))continue;let d,g;if(c.pack){if(!Object.hasOwn(n?.packs||{},c.pack)&&!Object.hasOwn(a?.packs||{},c.pack))continue;d=mn(n?.packs,c.pack),g=mn(a?.packs,c.pack)}let f=[g,a,d,n];i==="pending"&&f.find(m=>m?.ignore_pending!=null)?.ignore_pending===!0||(!r||c.id<r.record.id)&&(r={record:c,policies:f})}if(!r)return null;let o=i==="pending"?Ds:mn(qa,r.record.pack??"rule")??qa.alert,s=o.icon,l=o.color==="red"?"var(--red-color, var(--error-color, #f44336))":oe(o.color);for(let c of r.policies.reverse()){l=oe(c?.colors?.[i],l);let d=c?.icons?.[i];typeof d=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(d)&&(s=d)}return{id:r.record.id,entity:t,state:i,icon:s,color:l}}function fn(e,t,n=Ce(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=Fa.get(a);r||Fa.set(a,r=new Map);let o=!1;for(let s of["active","pending"]){let l=Bs(r,e,xi(i,s));o||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let g=Vs(d,c,i,s);if(g)return{...g,truncated:o}}}return null}function Ee(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=fn(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",r),o.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${hi})`,o.style.boxShadow=`0 0 0 2px ${hi}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function Fe(e,t,n,i){let a=n?.alert_manager?.color_card===!0?fn(t,n,i):null,r=fi.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),fi.delete(e);return}let o=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${hi})`,fi.set(e,{original:o,applied:e.style.backgroundColor})}function vi(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(bi.set(t,Object.freeze([...new Set([...Ce(e),...Ce(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>vi(n,t.items?.[i])))}function Ie(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function U(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function ft(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function Ia(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return U(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}var $a=new WeakMap;function Ke(e,t,n,i){let a=t.states?.[n],r=i.illustration||i.image,o=$a.get(e),s=[n,i.icon,!!a,a?.attributes?.icon,a?.attributes?.entity_picture,t.themes?.darkMode,typeof r=="object"?JSON.stringify(r):r];if(!o||s.some((c,d)=>c!==o.key[d])){let c=Hs(t,n,i);return o?o.element.replaceWith(c):e.append(c),$a.set(e,{key:s,element:c}),c}let{element:l}=o;return l.localName==="ha-state-icon"&&(l.hass=t,l.stateObj=a),l}function Hs(e,t,n){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,o=r==null?null:r?a.image_dark:a.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&ft(s),c=l||ft(o)||ft(a.image)||!i&&!n.icon&&ft(s);if(!c)return Ia(e,t,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),g=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),f=r?a.index_dark??a.index:a.index,m=Number(f??0),h=!l&&(d>1||g>1);if(h&&(!Number.isInteger(m)||m<0||m>=g*d||f==="")){let v=document.createElement("span");return v.dataset.artwork="empty",v.setAttribute("aria-hidden","true"),v}let b=document.createElement("img");b.alt="",b.draggable=!1,b.decoding="async";let x=document.createElement("span");if(x.dataset.artwork=h?"atlas":"image",x.setAttribute("aria-hidden","true"),x.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",b.addEventListener("error",()=>x.replaceChildren(Ia(e,t,n)),{once:!0}),h){let v=(w,_)=>_===1?0:Math.max(-50,Math.min(50,Number(w)||0));b.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(b.style,{width:d*100+"%",height:g*100+"%",left:-(m%d*100+v(a.offset_x,d))+"%",top:-(Math.floor(m/d)*100+v(r?a.offset_y_dark??a.offset_y:a.offset_y,g))+"%"})}else b.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return b.src=c,x.append(b),x}function ze(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var wi=new WeakMap;function fe(e,t,n,i,a={}){let r=wi.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let o={hass:t,host:n,entityId:i,config:a};wi.set(e,o);let s,l,c,d=!1,g=!1,f=x=>{let v=o.config[x+"_action"];return v&&v!=="none"&&v.action!=="none"},m=x=>{e.isConnected&&!e.disabled&&ze(o.hass,o.host,o.entityId,o.config[x+"_action"],e)},h=x=>{for(let v of x.composedPath()){if(v===e)break;if(v?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||wi.has(v))return!0}return!1},b=()=>{clearTimeout(s),c=null};e.addEventListener("pointerdown",x=>{h(x)||x.button!==0||x.isPrimary===!1||(b(),g=d=!1,c=[x.clientX,x.clientY],f("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,d=!0,m("hold")},500)))}),e.addEventListener("pointermove",x=>{c&&Math.hypot(x.clientX-c[0],x.clientY-c[1])>8&&(g=!0,b())});for(let x of["pointercancel","pointerleave"])e.addEventListener(x,()=>{c&&(g=!0),b()});e.addEventListener("pointerup",b),e.addEventListener("contextmenu",x=>{!h(x)&&f("hold")&&x.preventDefault()}),e.addEventListener("click",x=>{if(!h(x)){if(x.stopPropagation(),d||g){d=g=!1;return}if(!f("double_tap")||x.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",x=>{!h(x)&&!x.repeat&&(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),x.stopPropagation(),m("tap"))}))}var Ks=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function kt(e,t){return e.formatEntityStateToParts===t.formatEntityStateToParts&&e.formatEntityState===t.formatEntityState&&e.formatEntityAttributeValueToParts===t.formatEntityAttributeValueToParts&&e.formatEntityAttributeValue===t.formatEntityAttributeValue}function Ne(e,t,n){let i=e.states?.[t],a=n?i?.attributes?.[n]:i?.state,o=Z(a)!==null;if(o){let g=n?e.formatEntityAttributeValueToParts?.(i,n):e.formatEntityStateToParts?.(i);if(g){let f=g.map(b=>b.value).join(""),m=g.find(b=>b.type==="unit")?.value??"",h=m?g.filter(b=>b.type!=="unit").map(b=>b.value).join("").trim():f;return{text:f,value:h,unit:m,numeric:o}}}let s=o&&!n?String(i?.attributes?.unit_of_measurement??""):"";if(o&&!(n?e.formatEntityAttributeValue:e.formatEntityState)){let g=He(e,a,n?void 0:t);return{value:g,unit:s,text:s?`${g} ${s}`:g,numeric:o}}let l=String(Ie(e,t,n)??"—"),c=s&&l.endsWith(s)?l.slice(0,-s.length).trimEnd():l,d=s&&!l.endsWith(s)?`${l} ${s}`:l;return{value:c,unit:s,text:d,numeric:o}}function ct(e,t,n){let i=Ne(e,t,n.attribute);return n.numeric_only&&!i.numeric?"—":i.text}function Qe(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return Ks.test(r)?{text:Ne(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?Ne(e,i).text:String(t.text),entity:i}}function Us(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function _i(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var Js=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function Wa(e){return typeof e?.condition=="string"&&(!Js.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function Ra(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:d,...g}=e;return d.length&&(g.weekday=d),g}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=d=>({...r,entity_id:d,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function Gs(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function Xs(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function ki(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(Wa(t))return i?i(t):Ys(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>ki(e,l,n,i));if(a==="and")return Gs(o);let s=Xs(o);return a==="not"&&s!==void 0?!s:s}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let o=e.states?.[r],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=Us(e,t.state??t.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:_i(e,t.below),s=t.above==null?-1/0:_i(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],d=_i(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(d)&&d>s&&d<o})}}function Xe(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>ki(e,a,n,i)===!0):typeof t=="object"&&ki(e,t,n,i)===!0}var zi=new WeakMap;function Ys(e,t,n){return zi.get(e)?.get(JSON.stringify(Ra(t,n)))?.result}function Da(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=zi.get(t);i||zi.set(t,i=new Map);let a=new Set;function r(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(f=>r(f,l));return}if(!Wa(s)){r(s.conditions,l);return}let c=Ra(s,l),d=JSON.stringify(c);if(a.has(d))return;a.add(d);let g=i.get(d);g||(g={listeners:new Set},i.set(d,g),g.subscription=Promise.resolve().then(()=>t.subscribeMessage(f=>{let m=typeof f.result=="boolean"?f.result:void 0;if(g.result!==m){g.result=m;for(let h of g.listeners)h()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),g.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(d=>o(d,l));return}let c=s.entity||l;r(s.visibility,c)}for(let s of["sub_buttons","information","items"])o(e[s],e.entity);return()=>{for(let s of a){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function u(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function M(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function ht(e,t,n,i=/\*\*([^*\n]+)\*\*/g){let a=String(t??"");if(!(e._secondaryText===a&&e._secondaryBold===n)){if(e._secondaryText=a,e._secondaryBold=n,!n||!a.includes("**")){e.textContent=a;return}e.replaceChildren(...a.split(i).map((r,o)=>{if(o%2===0)return document.createTextNode(r);let s=u("strong");return s.textContent=r,s}))}}function bt(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var zt=`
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
`,Zs=e=>e;function Qs(e,t=u("button","select-face")){let n=!t.firstChild,i=n?u("span","selector-icon",t):null,a=n?u("span","caption",t):null,r=U("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let o=u("div","sub selector"),s=u("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(t);let l=u("select","selector-fallback",o),c=[],d,g,f,m=[],h;function b(v,w){l.disabled||v===f||!c.includes(v)||e(v,w)}s.addEventListener("wa-select",v=>b(v.detail?.item?.value,t)),l.addEventListener("change",()=>{let v=l.value;l.value=f,b(v,l)});function x({values:v,value:w,label:_,caption:S,glyph:z,disabled:E=!1,optionLabel:C=Zs}){c=v;let p=JSON.stringify(c);if(p!==d||C!==g){for(let P of m)P.remove();m=c.map(P=>{let y=u("ha-dropdown-item");return y.setAttribute("value",P),M(y,C(P)),y}),s.append(...m),l.replaceChildren(...c.map(P=>new Option(C(P),P))),d=p,g=C}f=w,l.value=f;for(let P of m)P.toggleAttribute("selected",P.getAttribute("value")===f);l.disabled=t.disabled=E||!c.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",_),t.setAttribute("aria-label",_),t.title=_,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(M(a,S),z!==h&&(i.replaceChildren(...z?[U(z)]:[]),h=z),i.hidden=!z)}return{el:o,face:t,chevron:r,select:l,update:x}}function dt(e,t,n){let i,a=Qs((r,o)=>{let{hass:s,id:l,domain:c,media:d}=i;ze(s,e,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:r}:{option:r}},o)},t);return{...a,update(r,o,s,l=!1,c={}){let d=o?.split(".")[0],g=d==="media_player",f=r.states?.[o],m=f?.attributes?.[g?"source_list":"options"],h=Array.isArray(m)?m:[],b=(g?f?.attributes?.source:f?.state)??"",x=s||f?.attributes?.friendly_name||o||"—",v=n?h.includes(b)?n(b):"—":g?b:f&&Ie(r,o);i={hass:r,id:o,domain:d,media:g},a.update({values:h,value:b,label:x,optionLabel:n,caption:c.show_state===!1?c.name:v||c.name||x,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(f?.state)})}}}function Ye(e,{intervals:t=10,majorEvery:n=5,labels:i=!1,markColor:a}={}){let r=u("div","scale",e),o=u("div","ticks",r);o.setAttribute("aria-hidden","true");let s=u("div","graduations",o),l=i&&u("div","ruler-labels",r);l&&l.setAttribute("aria-hidden","true");let c=Array.from({length:t+1},(g,f)=>{let m=u("span","mark",s),h=f/t;m.style.setProperty("--mark",h*100+"%"),a&&(m.style.backgroundColor=a(h));let b=typeof i=="function"?i(f):f%n===0?h*100:null;if(m.toggleAttribute("data-major",b!=null),l&&b!=null){let x=u("span","",l);x.textContent=String(b),x.style.insetInlineStart=h*100+"%",h>0&&h<1&&Math.min(h,1-h)<.1&&(m.dataset.nearEdge=x.dataset.nearEdge="")}return m});u("span","knob",o);let d=u("input","ruler",r);return d.type="range",{scale:r,input:d,setBounds(g,f,m){d.min=String(g),d.max=String(f),d.step=String(m)},paint(g,f,m){m||(d.value=String(g));let h=Number(d.min),b=Number(d.max),x=Math.min(1,Math.max(0,(g-h)/(b-h)));r.style.setProperty("--position",x*100+"%"),a||c.forEach((v,w)=>v.toggleAttribute("data-reached",w/t<=x)),d.setAttribute("aria-valuetext",f)}}}function hn(e,t,n){let i=!1,a=!1,r,o=()=>{i&&(i=!1,a=!1,t(r))};return e.addEventListener("pointerdown",()=>{i=!0,a=!1}),e.addEventListener("pointercancel",o),e.addEventListener("blur",o),e.addEventListener("pointerup",()=>{i=!1}),e.addEventListener("input",()=>{e.disabled||(i=!0,a=!0,t(e.valueAsNumber,!0))}),e.addEventListener("change",()=>{i=!1,!(e.disabled||!a)&&(a=!1,n(e.valueAsNumber)===!1&&t(r))}),(s,l,c)=>{r=s,e.disabled=l,e.setAttribute("aria-label",c),l&&(i=a=!1),i||t(s)}}function Ba(e,t,n){let{powerButton:i,previous:a,play:r,next:o,mute:s,down:l,up:c}=t,d=u("div","media-keys",e),g=u("button","volume-toggle",d);g.type="button";let f=U("mdi:volume-high");g.append(f),r.classList.add("playback"),d.append(i,a,r,o);let m=u("div","media-volume graduated",e);m.id="media-volume",g.setAttribute("aria-controls",m.id);let h=U("mdi:volume-high");m.append(s,h,l,c);let b=Ye(m,{intervals:12,majorEvery:3});b.setBounds(0,100,1);let x=u("output","",m),v=hn(b.input,(E,C)=>{let p=E==null?"—":E+" %";b.paint(E??0,p,C),M(x,p)},E=>n("volume_set",{volume_level:E/100},b.input)),w=!1,_;function S(){let{active:E,slider:C,level:p,disabled:P,translate:y}=_;m.hidden=!E&&!w||!C&&l.hidden,g.setAttribute("aria-expanded",String(w)),g.title=w?y("Masquer le volume","Hide volume"):y("Afficher le volume","Show volume"),g.setAttribute("aria-label",g.title);let j=p==null?null:Math.max(0,Math.min(100,Math.round(p*100)));v(j,P||!C||p==null||m.hidden,"Volume")}g.addEventListener("click",()=>{w=!w,S()}),d.addEventListener("keydown",z),m.addEventListener("keydown",z);function z(E){E.key==="Escape"&&w&&(E.stopPropagation(),w=!1,S(),g.focus())}return{update(E){_=E;let{active:C,disabled:p,slider:P}=_,y=P||!l.hidden;!y&&!s.hidden&&s.parentNode!==d&&d.prepend(s),y&&s.parentNode!==m&&m.prepend(s),g.hidden=C||!y,g.disabled=p,(g.hidden||p)&&(w=!1),f.icon=!s.hidden&&s.getAttribute("aria-pressed")==="true"?"mdi:volume-off":"mdi:volume-high",h.hidden=!s.hidden||!P,b.scale.hidden=x.hidden=!P,d.hidden=![...d.children].some(j=>!j.hidden),S()}}}function nn(e){return e==="playing"||e==="buffering"}function bn(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),o=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||o<i)}}function it(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var en=new Map,tn=new Set,xt,Ai;function Si(){tn.size&&!document.hidden?Ai??=setInterval(Ha,1e3):(clearInterval(Ai),Ai=void 0)}function Ha(){if(!document.hidden)for(let e of tn)en.get(e)?.()}function Va(){Ha(),Si()}function xn(e,t){return xt||(xt=new IntersectionObserver((n,i)=>{if(i===xt){for(let{target:a,isIntersecting:r,intersectionRect:o}of n){let s=en.get(a);s&&(r&&o.width>0&&o.height>0?(tn.add(a),document.hidden||s()):tn.delete(a))}Si()}},{threshold:Number.EPSILON}),document.addEventListener("visibilitychange",Va)),en.set(e,t),xt.observe(e),()=>{en.delete(e),tn.delete(e),xt.unobserve(e),en.size||(xt.disconnect(),xt=void 0,document.removeEventListener("visibilitychange",Va)),Si()}}var el=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),tl={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function an(e){let t=e.entity?.split(".")[0],n=tl[t]||(el.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function Ei(e,t="°C"){if(!yn(e))return null;let n=e.attributes;return Li(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function nl(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?Ei(e,n):Li(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function Mi(e){let t=e?.attributes||{};return Li(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function Li(e,t,n,i,a){let[r,o,s,l]=[t,n,i,a].map(Z);if([r,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(e?.state))return null;let c=d=>Math.min(s,Math.max(o,Number((r+d*l).toFixed(10))));return{value:r,min:o,max:s,step:l,down:c(-1),up:c(1)}}function yn(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function At(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function St(e,t){e.setAttribute("aria-label",t),e.title=t}function Ci(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function tt(e,t){return!!((e?.attributes?.supported_features||0)&t)}function vn(e,t,n){let i=t.entity,a=i?.split(".")[0],r=an(t),o=[],s,l,c,d,g,f=()=>ze(s,n,i,{action:"more-info"}),m=(x,v={},w)=>ze(s,n,i,{action:"perform-action",perform_action:`${a}.${x}`,target:{entity_id:i},data:v},w),h=(x,v=t)=>{t=v,s=x,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let w of o)w();e.hidden=![...e.children].some(w=>!w.hidden)};function b(x,v,w,_,S,z){let E=Ci(e);return E.append(U(x)),E.addEventListener("click",_),o.push(()=>{St(E,At(s,v,w)),E.hidden=z?!z():!1,E.disabled=c||(S?!S():!1)}),E}if(r==="toggle"){let x=Ci(e,"switch");x.setAttribute("role","switch"),x.addEventListener("click",()=>ze(s,n,i,{action:"toggle"})),o.push(()=>{St(x,l?.attributes?.friendly_name||t.name||i),x.setAttribute("aria-checked",String(l?.state==="on")),x.disabled=c})}else if(["number","climate","humidity"].includes(r)){let S=function(C){if(d||!g||g[C]===g.value)return;d={before:g.value,timer:setTimeout(()=>{d=void 0,h(s)},5e3)};let p=g[C];h(s),m(`set_${w}`,{[w]:p})},x=r==="climate",v=r==="humidity",w=x?"temperature":v?"humidity":"value",_=()=>v?"%":x?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{g=v?Mi(l):nl(l,x,_()),d&&d.before!==g?.value&&(clearTimeout(d.timer),d=void 0)});let z=()=>v?l?.attributes?.humidity!=null:!x||yn(l);b("mdi:minus","Diminuer","Decrease",()=>S("down"),()=>g&&g.down!==g.value&&!d,z);let E=Ci(e);E.addEventListener("click",f),o.push(()=>{E.hidden=!z();let C=g?.value;E.textContent=C==null?"—":!x&&!v?He(s,l.state,i)+(_()?" "+_():""):`${Oe(s,10).format(C)}${_()?` ${_()}`:""}`,St(E,`${At(s,"Détails","Details")} · ${E.textContent}`)}),b("mdi:plus","Augmenter","Increase",()=>S("up"),()=>g&&g.up!==g.value&&!d,z)}else if(r==="cover"){let v=function(w){if(l?.attributes?.assumed_state)return!0;let _=Z(l?.attributes?.current_position);return w?l?.state!=="opening"&&(_===null?l?.state!=="open":_<100):l?.state!=="closing"&&(_===null?l?.state!=="closed":_>0)},x=w=>tt(l,w);b("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>v(!0),()=>x(1)),b("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>x(8)),b("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>v(!1),()=>x(2))}else if(r==="media"){let x=()=>nn(l?.state),v=()=>["off","standby"].includes(l?.state),w=()=>v()?"turn_on":"turn_off",_=b("mdi:power","Marche / arrêt","Power",()=>m(w()),null,()=>!t.hide?.power_button&&tt(l,v()?128:256)),S=b("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!v(),()=>!t.hide?.previous_button&&tt(l,16)),z=b("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!v(),()=>!t.hide?.next_button&&tt(l,32)),E=()=>x()?tt(l,1)?"media_pause":"media_stop":"media_play",C=b("mdi:play","Lecture","Play",()=>m(E()),()=>!v(),()=>!t.hide?.play_pause_button&&tt(l,x()?4097:16384));o.push(()=>{let A=E(),L={media_pause:"pause",media_stop:"stop",media_play:"play"}[A];C.firstChild.icon=`mdi:${L}`;let N=A==="media_stop"?At(s,"Arrêter","Stop"):x()?"Pause":At(s,"Lecture","Play");St(C,N)});let p=b("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!v(),()=>!t.hide?.volume_button&&tt(l,8));o.push(()=>{let A=l?.attributes?.is_volume_muted===!0;p.firstChild.icon=A?"mdi:volume-off":"mdi:volume-high",p.setAttribute("aria-pressed",String(A)),A&&St(p,At(s,"Rétablir le son","Unmute"))});let P=()=>!t.hide?.volume_button&&tt(l,1024)&&!tt(l,4),y=b("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!v(),P),j=b("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!v(),P);if(t.adaptiveMedia){let A=Ba(e,{powerButton:_,previous:S,play:C,next:z,mute:p,down:y,up:j},m);o.push(()=>A.update({active:t.mediaActive,disabled:c||v(),slider:!t.hide?.volume_button&&tt(l,4),level:Z(l?.attributes?.volume_level),translate:(L,N)=>At(s,L,N)}))}else{let A=document.createElement("input");A.type="range",A.min="0",A.max="100",A.step="1",e.append(A),A.addEventListener("change",()=>{m("volume_set",{volume_level:Number(A.value)/100})===!1&&(A.value=String(Math.round((Z(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let L=Z(l?.attributes?.volume_level);A.hidden=t.hide?.volume_button===!0||!tt(l,4),A.disabled=c||v()||L===null,A.matches(":active")||(A.value=String(Math.round((L??0)*100))),St(A,"Volume"),A.setAttribute("aria-valuetext",`${A.value} %`)})}}else if(r==="select"){let x=dt(n);e.append(x.el),o.push(()=>x.update(s,i,t.name,c,{...t,show_state:!0}))}return{update:h,dispose(){clearTimeout(d?.timer)}}}function il(e,{min:t,max:n,step:i=1,end_value:a}){let r=a==null?n:n+i,o=(r-t)/i,s=Number.isInteger(o)&&o>0&&o<=40?o:20,l=(r-t)/s,c=Math.max(1,Math.round(s/4)),d=Math.round(t/l);return Ye(e,{intervals:s,labels(g){return g===0?t:g===s?a??n:(g+d)%c?null:Number((t+g*l).toPrecision(12))}})}function Ka(e,t,n){let{entity:i,min:a,max:r,step:o=1,end_value:s,unit:l=""}=t,c=u("div","range",e),d=u("output","range-value",c),g=t.graduated===!0?il(c,t):null;c.classList.toggle("graduated",!!g);let f=g?.input??u("input","range-input",c),m=u("span","range-error",c);m.hidden=!0,m.setAttribute("role","alert"),f.type="range",f.min=a,f.max=s==null?r:r+o,f.step=o;let h,b,x=!1,v;function w(C){let p=C==null?"—":C===s?s:[C,l].filter(P=>P!=="").join(" ");M(d,p),g?g.paint(f.valueAsNumber,p,!0):(c.style.setProperty("--range-fill",(Number(f.value)-a)/(Number(f.max)-a)*100+"%"),f.setAttribute("aria-valuetext",p))}let _=i.split(".")[0],S=(C,p)=>_==="input_text"?C===p:Number(C)===Z(p),z=()=>s!=null&&Number(f.value)>r?s:f.value;function E(C,p=t){t=p,c.style.setProperty("--range-accent",oe(t.color,"")),h=C;let P=h.states?.[i],y=P?.state;if(b!==void 0&&S(b,y)&&(clearTimeout(v),b=void 0),f.disabled=!P||["unknown","unavailable"].includes(y)||b!==void 0,f.setAttribute("aria-label",t.label||P?.attributes?.friendly_name||i),b!==void 0||x)return;let j=y!=null&&y!==""&&Number.isFinite(Number(y));f.value=s!=null&&y===s?f.max:j?Math.min(Number(y),r):a,w(s!=null&&y===s||j?y:null)}f.addEventListener("input",()=>{x=!0,m.hidden=!0,w(z())});for(let C of["blur","pointercancel"])f.addEventListener(C,()=>{x=!1,E(h)});return f.addEventListener("change",()=>{x=!1;let C=z();if(S(C,h.states[i]?.state)){E(h);return}if(ze(h,n,i,{action:"perform-action",perform_action:_+".set_value",target:{entity_id:i},data:{value:_==="input_text"?C:Number(C)}},f)===!1){E(h);return}b=C,f.disabled=!0,v=setTimeout(()=>{b=void 0,M(m,(h.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),m.hidden=!1,E(h)},8e3)}),{update:E,dispose(){clearTimeout(v)}}}var Ni=135,wn=36;function Ct(e,t=wn,n=6){let i=u("div","scale dial-scale",e),a=u("div","ticks dial-ticks",i);a.setAttribute("aria-hidden","true");let r=Array.from({length:t+1},(o,s)=>{let l=u("span","dial-mark",a);return l.style.setProperty("--dial-rotation",String(2*s/t-1)),l.toggleAttribute("data-major",s%n===0),l});return{scale:i,ticks:a,paintDial(o){r.forEach((s,l)=>s.toggleAttribute("data-reached",o!==null&&l/t<=o))}}}var Et=`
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
`;var Pi=[[0,"#f2edf8","#b28fce","#74608b","#fdfcff"],[1,"#e8dff3","#aa87c9","#71598a","#fbf9fd"],[4,"#d3bdeb","#956cbd","#694b89","#f8f4fc"],[10,"#a984cd","#8051aa","#663c88","#f3edf9"],[15,"#875bb0","#6c4293","#5d347f","#ede4f6"],[25,"#61348b","#542979","#512676","#e7dcf3"],[50,"#482267","#421f62","#401a5f","#dac7ee"],[100,"#2e1149","#2e104b","#30144a","#c8a9e3"]];function al(e){if(!(e>0))return null;let t=Math.min(100,e),n=Pi.findIndex(([s])=>s>=t),i=Pi[n-1],a=Pi[n],r=100*(t-i[0])/(a[0]-i[0]),o=s=>`color-mix(in srgb, ${i[s]}, ${a[s]} ${r}%)`;return{disc:o(1),marks:o(2),label:o(3),wash:o(4),symbol:t>=12?"#fff":t>=6?"#381557":"#664183"}}function Mt(e){return e.fill?.dial===!0&&e.fill.enabled!==!1&&e.compact_mode!=="metrics"&&!e.range&&!e.commands_only&&!e.presence_indicators}function _n(e){return!e.type&&!e.group_name&&e.show_state===!0&&e.show_background===!1&&e.show_icon!==!0&&(!e.icon||e.show_icon===!1)}function Ua(e,t,n){let i=Ct(t,20,5);e.classList.add("compact-dial");let a;return(r,o)=>{if(e.classList.toggle("dark-dial",o===!0),r!=null&&(n.style.backgroundColor="var(--disc)",n.style.color="var(--symbol)"),a===r)return;a=r,i.paintDial(r>0?r/100:null);let s=al(r);e.style.setProperty("--dial-tint",s?Math.min(42,4+Math.sqrt(r)*4)+"%":"0%");for(let l of["disc","marks","label","wash","symbol"])s?e.style.setProperty("--"+l,s[l]):e.style.removeProperty("--"+l)}}var Ja=Et+`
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
`;var V={fontFamily:'var(--signature-font-family, var(--ha-font-family-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif))',background:"var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",radius:"var(--signature-card-border-radius, 22px)",border:"1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color, #202124) 5%, transparent))",shadow:"var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / 3.5%)))",hoverOpacity:"var(--signature-card-hover-opacity, .03)"};var kn=`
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
${zt}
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
`;var Ga=`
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
`,Lt=Ga+`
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
`,Nt=`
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
${Ga}
`;var zn=new WeakMap,An={action:"more-info"},Ya={action:"none"},rl=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function ol(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&rl.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function sl(e){let t=Math.round(e);return(t-e===.5&&t%2===1?t-1:t)+" %"}function ll(e,t,n=an(t)){let{fill:i,entity:a}=t;if(!i||i.enabled===!1||n!=="none"&&n!=="toggle")return null;let r=e.states?.[a],o=Z(r?.state),s=i.reference_entity&&e.states?.[i.reference_entity],l=Z(i.reference_entity?s?.state:i.max),d=(!i.reference_entity||(r?.attributes?.unit_of_measurement??"")===(s?.attributes?.unit_of_measurement??""))&&o!==null&&l>0?100*o/l:null,g=Number.isFinite(d),f=g?Math.min(100,Math.max(0,d)):null,m=o===null||o<=0?i.empty_color:void 0,h;if(i.show_percentage===!0&&t.secondary==null){let b=Math.max(0,Z(i.min_percentage)??0);h=g&&d>=b?sl(d):""}return{width:f,text:h,emptyColor:m}}function cl(e,t){if(t.state==null)return Ne(e,t.entity,t.attribute);let n=String(t.state),i=n.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);return{text:n,value:i?i[1].trim():n,unit:i?.[2]||"",numeric:Z(n)!==null||!!i}}function Xa(e,t,n,i,a=!1){e.hidden=!i.text,e.classList.toggle("action",!!i.entity),e.tabIndex=i.entity?0:-1,i.entity&&fe(e,t,n,i.entity,{tap_action:An}),ht(e,i.text,a,/\*\*([^*]+)\*\*/g)}function dl(e,t,n,i,a,r,o=!1){let s=n.entity||a.entity;if(n.type==="select"){let w=dt(i);e.append(w.el),w.el.dataset.pinIndex=String(r+1);let _=u("span","sub-detail",w.face);return(S,z)=>{w.el.dataset.classes=z.css_class||"",w.el.style.maxWidth=Number.isFinite(z.width)?z.width+"px":"",w.el.classList.toggle("flat",z.show_background===!1),w.face.classList.toggle("inline-subtitle",!!z.subtitle&&z.subtitle_position==="inline"),_.hidden=!z.subtitle,M(_,z.subtitle),w.el.hidden=!Xe(S,z.visibility,s),w.update(S,s,z.name,!1,z)}}let l=n.type==="mode_badge"&&a.show_icon!==!1,c=n.type==="switch",d=(a.compact_mode==="metrics"||o&&s===a.entity)&&!l&&!c&&!!n.entity&&n.show_state!==!1,g=u("button",l?"mode-badge":c?"switch":"sub",l?t:e);g.dataset.pinIndex=String(r+1);let f=!c&&!l&&n.show_icon!==!1?u("span","sub-icon",g):null,m=c?null:u("span",d?"measurement-label":"caption",g),h=d?u("span","measurement-reading",g):null,b=h&&u("span",null,h),x=h&&u("span","measurement-unit",h);g.classList.toggle("measurement",d);let v=!c&&!l&&n.subtitle!=null?u("span","sub-detail",g):null;return c&&g.setAttribute("role","switch"),(w,_)=>{if(g.hidden=!Xe(w,_.visibility,s),g.hidden)return;let S=w.states?.[s];g.dataset.classes=_.css_class||"",g.style.width=Number.isFinite(_.width)?_.width+"px":"",g.classList.toggle("flat",_.show_background===!1||_.color_thresholds?.background===!1),v&&(v.hidden=!_.subtitle,M(v,_.subtitle));let z=f&&_.show_icon!==!1&&!!(_.icon||_.image||_.illustration||_.show_icon===!0||!_.show_state&&!_.name);f&&(f.hidden=!z);let E=_.name??(_.show_name||l||d?S?.attributes?.friendly_name:"");l&&!_.name&&(E=S?.state==="on"?"Auto":S?.state==="off"?(w.language||"").startsWith("fr")?"Manuel":"Manual":"—");let C=_.show_state??(!z&&!E&&!c),p=_.show_name===!1?"":E,P;if(d){let N=Ne(w,s,_.attribute),F=_.numeric_only&&!N.numeric;P=F?"—":N.text,M(m,p),m.hidden=!p,M(b,F?"—":N.value),M(x,N.unit),x.hidden=!N.unit||F}else P=C?ct(w,s,_):"";let y=[p,P].filter(Boolean).join(" "),j=String(y||E||S?.attributes?.friendly_name||s||"—"),A=Z(_.opacity);if(g.style.opacity=A===null?"":String(Math.max(0,Math.min(1,A))),c?g.style.setProperty("--switch-accent",oe(_.color,"")):g.style.color=oe(_.color,""),g.style.backgroundColor=!c&&(l||_.show_background!==!1)?oe(_.background,""):"",g.style.setProperty("--sub-border",oe(_.border_color,"transparent")),g.setAttribute("aria-label",[j,_.subtitle].filter(Boolean).join(" · ")),g.title=j,m&&!d&&M(m,l?j.charAt(0):y),c&&(g.disabled=!S||["unknown","unavailable"].includes(S.state),g.setAttribute("aria-checked",String(S?.state==="on"||S?.state==="locked")),g.disabled)){let N=(w.language||"").startsWith("fr")?"Indisponible":"Unavailable";g.title=j+" · "+N,g.setAttribute("aria-label",g.title)}z&&(Ke(f,w,s,_),_.color||_.icon_color||_.color_thresholds?(Ge(f,{..._,show_background:!1},w,s),_.color_thresholds&&_.color_thresholds.background!==!1&&_.show_background!==!1&&(g.style.backgroundColor=`color-mix(in srgb, ${f.style.color} 16%, var(--surface))`)):f.hasAttribute("style")&&f.removeAttribute("style"));let L=c||l?{action:"toggle"}:s?An:Ya;fe(g,w,i,s,{..._,tap_action:_.tap_action??L})}}function ul(e,t){return Mt(e)!==Mt(t)||Mt(t)&&e.entity!==t.entity||["compact_mode","controls","control_layout","sub_button_layout","sub_buttons_position","sub_button_columns","text_value_size","show_icon","commands_only","presence_indicators","value_style","value_background"].some(n=>e[n]!==t[n])?!0:(e.sub_buttons??[]).some((n,i)=>{let a=t.sub_buttons[i];return Mt(t)&&n&&a&&(_n(n)!==_n(a)||n.entity!==a.entity)?!0:n?.type!==a?.type||n?.group_name!==a?.group_name||n?.show_state!==a?.show_state||n?.show_icon!==a?.show_icon})}function pl(e,t,n){let i=u("style"),a=Mt(t)&&["none","toggle"].includes(an(t));i.textContent=kn+(a?Ja:"")+(t.range?.graduated===!0?Lt:"");let r=u("ha-card"),o=t.compact_mode==="metrics";r.classList.toggle("compact-metrics",o),r.classList.toggle("commands-only",t.commands_only===!0),r.classList.toggle("presence-indicators",t.presence_indicators===!0),r.classList.toggle("controls-stacked",t.control_layout==="stacked"),r.classList.toggle("subs-below",t.sub_button_layout==="below"),r.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(r.classList.add("subs-columns"),r.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&r.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(i,r);let s=u("div","gauge",r),l=u("button","main",r),c=u("div","identity",r),d=u("span","icon-box",c),g=u(t.icon_actions?"button":"span","icon",d),f=a&&Ua(r,d,g),m=u("span","words",c),h=u("span","name",m),b=a?u("span","dial-details",m):m,x=u("button","secondary",b),v=t.tap_action?.action??t.tap_action??(t.entity?"more-info":"none");if(o&&["navigate","more-info"].includes(v)){let $=U("mdi:chevron-right");$.className="compact-chevron",c.append($)}let w=t.value_style==="button_flat",_=(t.value_style==="button"||w)&&!!t.entity,S=t.value_secondary!=null?u("div","value-stack",r):null,z=u(t.entity?"button":"span","value",S??r),E=u("span","reading",z),C=u("span","unit",z),p=S&&u("button","value-detail",S),P=u("div","subs",r),y=u("div","controls",r);t.sub_buttons_position==="end"&&r.append(P);let j=t.range&&Ka(r,t.range,e.host);r.classList.toggle("has-range",!!j);let A=vn(y,t,e.host),L=new Map;function N($){if(!$)return P;if(!L.has($)){let q=u("div","lane",P);q.dataset.group=$,L.set($,q)}return L.get($)}let F=(t.sub_buttons??[]).map(($,q)=>{if(!$)return;let Q=a&&_n($);return dl(Q?b:N($.group_name),d,$,e.host,t,q,Q)});a&&b.append(x);let W,de={root:e,config:t,rawConfig:n,card:r,update:K,dispose(){A.dispose(),j?.dispose()}};function K($,q){de.config=q;let Q=Ce(q),te=q.entity,ee=$.states?.[te],he=an(q),se=q.compact_mode==="value",ne=q.name??ee?.attributes?.friendly_name??te??"—",O=!!te||[q.tap_action,q.hold_action,q.double_tap_action].some(Boolean),G=q.tap_action??(te?An:Ya);l.hidden=!O||q.presence_indicators===!0,l.setAttribute("aria-label",String(ne)),fe(l,$,e.host,te,{...q,tap_action:G});let D=ll($,q,he);r.style.setProperty("--accent",oe(D?.emptyColor||q.color)),r.dataset.controlKind=he,r.classList.toggle("no-hover",q.hover===!1),r.classList.toggle("tinted",String(q.color_background).toLowerCase()==="true"),r.style.borderColor=oe(q.border_color,"");let le=Z(q.flat_button_padding);if(le!==null&&r.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,le))}px`),s.hidden=a||D?.width==null,s.hidden||r.style.setProperty("--fill",`${D.width}%`),h.hidden=q.show_name===!1,h.classList.toggle("two-lines",q.name_lines===2||!se),M(h,String(ne)),z.hidden=!se||q.show_state===!1||["number","climate","humidity"].includes(he)||!te&&q.state==null,S&&(S.hidden=z.hidden),!z.hidden){let k=cl($,q);z.classList.toggle("button",_),z.classList.toggle("flat",w||q.value_background===!1),z.classList.toggle("textual",!k.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(k.value)),te&&(fe(z,$,e.host,te,{tap_action:An}),z.setAttribute("aria-label",`${ne} · ${k.text}`)),M(E,k.value),M(C,k.unit),C.hidden=!k.unit,S&&Xa(p,$,e.host,Qe($,q.value_secondary,te))}let be=Qe($,q.secondary,te);D?.text!=null?be.text=D.text:q.secondary==null&&!se&&q.show_state!==!1&&(te||q.state!=null)&&(be.text=he==="media"&&ee?.attributes?.media_title?[ee.attributes.media_title,ee.attributes.media_artist].filter(Boolean).join(" · "):String(q.state??Ne($,te,q.attribute).text)),x.classList.toggle("multiline",q.multiline===!0||se&&(q.secondary!=null||D?.text!=null)&&q.multiline!==!1),a&&x.classList.toggle("percentage",D?.text!=null),Xa(x,$,e.host,be,q.secondary_bold);let ie=q.show_spool_color?"color":q.secondary_swatch_attribute,pe=q.show_spool_color?"empty":q.secondary_swatch_empty_attribute,ue=ee?.attributes?.[ie];if(q.show_spool_color!==!1&&ie&&be.text&&!["unknown","unavailable"].includes(ee?.state)&&ee?.attributes?.[pe]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(ue)&&!(ue.length===9&&ue.endsWith("00"))){let k=u("span","secondary-swatch");k.style.backgroundColor=ue.slice(0,7),x.querySelector(".secondary-swatch")?.remove(),x.prepend(k)}else x.querySelector(".secondary-swatch")?.remove();c.hidden=!!q.commands_only||q.presence_indicators===!0,q.icon_actions&&(g.setAttribute("aria-label",q.icon_actions.label||ne),fe(g,$,e.host,te,q.icon_actions)),Ke(g,$,te,q);let _e=q.icon_rgb&&_t(ee),H=_e?"rgb("+_e.join(", ")+")":D?.emptyColor;Ge(g,H?{...q,color:H,icon_color:H}:ol(q,ee,he),$,te),g.style.stroke=_e&&ui(_e)?"var(--primary-text-color)":"",g.style.strokeWidth=g.style.stroke?"1.5px":"",a&&f(D?.width,$.themes?.darkMode),g.hidden=q.show_icon===!1,W?.remove(),W=Ee($,q,Q),W?(d.append(W),d.style.minWidth=g.hidden?"16px":""):d.style.minWidth="",d.hidden=g.hidden&&!W,F.forEach((k,T)=>k?.($,q.sub_buttons[T]));for(let k of L.values())k.hidden=![...k.children].some(T=>!T.hidden);P.hidden=![...P.children].some(k=>!k.hidden),j?.update($,q.range),A.update($,q),Fe(r,$,q,Q),q.commands_only&&bt(de,!P.hidden||e.host.editMode||e.host.preview)}return de}function Sn(e,t,n,i=t){let a=zn.get(e);if(!a||a.rawConfig!==i||a.card.parentNode!==e||a.config!==t&&ul(a.config,t)){let r=a?.ownsHidden;a?.dispose(),a=pl(e,t,i),a.ownsHidden=r,zn.set(e,a),r&&!t.commands_only&&bt(a,!0)}a.update(n,t)}function Cn(e){let t=zn.get(e);t&&bt(t,!0),t?.dispose(),zn.delete(e)}function En(e,t,n,i){let a=typeof i=="string"?i:i?.action,r=u("span","mode-badge",t),o=a&&a!=="none"?u("button","mode-toggle",e):null;return r.setAttribute("role","img"),o&&r.setAttribute("aria-hidden","true"),(s,l,c,d=!1)=>{let g=l.mode_badge,f=String(g?.state??s.states?.[l.automation_entity]?.state??"").trim().toLowerCase(),m=f==="on"||f==="auto",h=["off","manuel","manual"].includes(f);if(r.hidden=!m&&!h||d&&!g,o&&(o.hidden=r.hidden),r.hidden)return;let b=m?c?"Automatique":"Automatic":c?"Manuel":"Manual";if(r.dataset.auto=String(m),M(r,m?"A":"M"),r.setAttribute("aria-label",b),o){let x=c?"Basculer le mode":"Switch mode";o.setAttribute("aria-label",`${b} · ${x}`),o.title=o.getAttribute("aria-label"),fe(o,s,n,l.automation_entity||l.entity,{tap_action:i})}}}var ml=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],er=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),Za=new Map([...er.keys()].map((e,t)=>[e,t])),Qa=e=>Za.get(e.toLowerCase())??Za.size;function gl(e){return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.trim()))].sort((t,n)=>Qa(t)-Qa(n)):[]}function tr(e,t,n){let i=u("div","climate-footer",e),a=u("div","hvac-modes",i);a.setAttribute("role","group");let r=ml.map(([j,A,L,N])=>{let F=u("button","hvac-mode-button",a);F.dataset.mode=j,F.append(U(N));let W=u("span",null,F);return F.addEventListener("click",()=>P("hvac_mode",j,F)),{mode:j,fr:A,en:L,button:F,label:W}}),o=u("div","fan-footer",i);o.setAttribute("role","group");let s=u("span","fan-label",o);s.append(U("mdi:fan"));let l=u("span",null,s),c=u("div","fan-stepper",o),d=u("button","fan-step",c);d.append(U("mdi:minus"));let g=u("output","fan-level",c),f=u("span","fan-value",g),m=u("span","fan-bars",g);m.setAttribute("aria-hidden","true");let h=Array.from({length:3},()=>u("span",null,m)),b=u("button","fan-step",c);b.append(U("mdi:plus"));let x,v,w,_,S,z,E,C=j=>j==="hvac_mode"?v?.state:v?.attributes?.fan_mode;function p(){clearTimeout(E),z=void 0}function P(j,A,L){let N=C(j);if(L.disabled||!A||A===N||z)return;z={key:j,previous:N},E=setTimeout(()=>{p(),y()},5e3),ze(x,t,n,{action:"perform-action",perform_action:`climate.set_${j}`,target:{entity_id:n},data:{[j]:A}},L)===!1&&p(),y()}function y(){let j=C("hvac_mode"),A=v?.attributes?.hvac_modes;a.setAttribute("aria-label",_?"Mode de la climatisation":"HVAC mode");for(let{mode:q,fr:Q,en:te,button:ee,label:he}of r)ee.hidden=!Array.isArray(A)||!A.includes(q),ee.disabled=!w||!!z||ee.hidden,ee.setAttribute("aria-pressed",String(j===q)),M(he,_?Q:te);a.hidden=r.every(({button:q})=>q.hidden);let L=_?"Ventilation":"Fan speed",N=C("fan_mode"),F=S.indexOf(N),W=er.get(String(N).toLowerCase()),de=S.filter(q=>q.toLowerCase()!=="auto"),K=Math.round((de.indexOf(N)+1)/Math.max(1,de.length)*h.length),$=!w||j==="off"||!!z;o.hidden=!S.length,o.setAttribute("aria-label",L),o.toggleAttribute("data-disabled",!w||j==="off"),M(l,L),M(f,w?W?.[_?0:1]??N??"—":"—"),h.forEach((q,Q)=>q.toggleAttribute("data-filled",w&&Q<K)),d.setAttribute("aria-label",_?"Réduire la ventilation":"Decrease fan speed"),b.setAttribute("aria-label",_?"Augmenter la ventilation":"Increase fan speed"),d.disabled=$||F<=0,b.disabled=$||F>=S.length-1,i.hidden=a.hidden&&o.hidden}return d.addEventListener("click",()=>P("fan_mode",S[S.indexOf(C("fan_mode"))-1],d)),b.addEventListener("click",()=>P("fan_mode",S[S.indexOf(C("fan_mode"))+1],b)),{update(j,A,L,N){x=j,v=A,w=L,_=N,S=gl(v?.attributes?.fan_modes),z&&(!w||C(z.key)!==z.previous)&&p(),y()},dispose:p}}var nr=(e,t)=>Math.max(-t,Math.min(t,e)),ir=e=>Array.from({length:wn+1},(t,n)=>{let i=2*Math.PI*n/wn;return`${50+e*Math.cos(i)}% ${50+e*Math.sin(i)}%`}),fl=`polygon(evenodd,${[...ir(50),...ir(27.5)].join(",")})`;function ar(e,t){let n=u("div","dial-meter",e),i=u("div","dial-face",n),{scale:a,ticks:r,paintDial:o}=Ct(i),s=u("span","dial-orbit",r);u("span","dial-knob",s);let l=u("input","ruler dial-input",a);l.type="range";let c=u("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=fl,c.addEventListener("click",h=>h.stopPropagation());let d;function g(){let h=d?.id;d=void 0,h!=null&&c.hasPointerCapture(h)&&c.releasePointerCapture(h)}function f(h){let b=i.getBoundingClientRect(),x=h.clientX-b.left-b.width/2,v=h.clientY-b.top-b.height/2;return{angle:Math.atan2(x,-v)*180/Math.PI,distance:Math.hypot(x,v)/(b.width/2)}}function m(){let h=Number(l.min),b=Number(l.max),{rotation:x,sweep:v}=d;l.valueAsNumber=h+(x+v)/(2*v)*(b-h),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",h=>{if(l.disabled||!h.isPrimary||h.button!==0)return;let{angle:b,distance:x}=f(h);if(x<.55||x>1.16)return;let v=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||Ni;Math.abs(b)>v+6||(h.preventDefault(),l.focus({preventScroll:!0}),c.setPointerCapture(h.pointerId),d={id:h.pointerId,angle:b,sweep:v,rotation:nr(b,v)},m())}),c.addEventListener("pointermove",h=>{if(l.disabled||d?.id!==h.pointerId)return;let{angle:b,distance:x}=f(h);if(x<.35)return;let v=(b-d.angle+540)%360-180;d.rotation=nr(d.rotation+v,d.sweep),d.angle=b,m()}),c.addEventListener("pointerup",h=>{d?.id===h.pointerId&&(g(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",g);for(let h of["pointercancel","lostpointercapture"])c.addEventListener(h,b=>{d?.id===b.pointerId&&(g(),t())});return{face:i,scale:a,input:l,setBounds(h,b,x){g(),l.min=String(h),l.max=String(b),l.step=String(x)},paint(h,b,x){x||(l.value=String(h));let v=Number(l.min),w=Number(l.max),_=Math.max(0,Math.min(1,(h-v)/(w-v)));s.style.setProperty("--dial-rotation",String(2*_-1)),o(_),l.setAttribute("aria-valuetext",b)}}}var ji=`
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
.badge,.title .origin { display:flex; align-items:center; gap:4px }
.origin-label { min-width:0 }
.confirmation { flex:none; display:flex; --mdc-icon-size:14px; width:var(--mdc-icon-size); height:var(--mdc-icon-size) }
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
`,rr=`${ji}

.setpoint { text-align:end; margin-inline:4px }
.title .origin {
  width:fit-content; max-width:100%; overflow-wrap:anywhere; margin-top:3px; padding:2px 9px; border-radius:999px;
  font-weight:var(--emphasis); line-height:1.35;
  color:color-mix(in srgb,var(--tone,var(--quiet)) 27%,var(--ink));
  background:color-mix(in srgb,var(--tone,var(--quiet)) 22%,var(--surface));
}
.origin .origin-label {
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
`,Mn=`
.schedule-dialog {
  position:fixed; inset:0; margin:auto; padding:0; border:0; background:transparent;
  width:min(520px,calc(100vw - 24px)); max-width:none;
  height:660px; max-height:calc(100dvh - 32px);
  border-radius:var(--signature-card-border-radius,22px); overflow:hidden;
}
.schedule-dialog > signature-schedule { height:100% }
.schedule-dialog::backdrop { background:rgb(0 0 0 / .42) }
`;var Pt="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",or=Nt+Et+`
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
${Pt} { position:relative; isolation:isolate; --mdc-icon-size:16px }
${Pt}::before {
  content:""; position:absolute; inset:0 4px; z-index:-1;
  box-sizing:border-box; max-width:36px; height:32px; margin:auto;
  border-radius:var(--climate-control-radius,9px); background:var(--control-surface);
}
${Pt}:active { background:transparent }
${Pt}:active::before { background:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
${Pt} ha-icon { transform:none }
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
  ${Pt}::before { border:1px solid ButtonText }
}
`;var Re=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],nt={home:["Confort","Comfort"],idle:["Éco","Eco"],night:["Nuit","Night"],away:["Absent","Away"]},Tt={home:"home-outline",idle:"leaf",night:"weather-night",away:"door-open",fixed:"thermometer",vacances:"beach",avance_h:"clock-start"},at={...nt,humidite:["Humidité","Humidity"]},sr=e=>e==="humidite"?"temperature_humide":"temperature_"+e,lr=Object.keys(nt).map(sr),ut=86400;function qt(e){if(typeof e!="string")return null;if(!e.trim()||e==="unknown")return{};try{let t=JSON.parse(e);return t&&typeof t=="object"&&!Array.isArray(t)?t:null}catch{return null}}function Ln(e,t,n){let i=e?.[n];return typeof i=="number"&&i>=10&&i<=25&&Number.isInteger(i*2)?i:t[sr(n)]}function qe(e){if(e==="23:59:59.999999")return ut;let t=/^(\d{1,2}):([0-5]\d)(?::([0-5]\d)(?:\.\d+)?)?$/.exec(e);if(!t)return NaN;let n=Number(t[1])*3600+Number(t[2])*60+Number(t[3]||0);return n<=ut?n:NaN}function Be(e){let t=n=>String(Math.floor(n)).padStart(2,"0");return t(e/3600)+":"+t(e%3600/60)+(e%60?":"+t(e%60):"")}function Ft(e,t=new Date){let n=new Intl.DateTimeFormat("en-GB",{timeZone:e,weekday:"long",hourCycle:"h23",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(t),i=a=>n.find(r=>r.type===a).value;return{day:Re.indexOf(i("weekday").toLowerCase()),time:qe([i("hour"),i("minute"),i("second")].join(":"))}}function rt(e){let t=[],n=0;return e.forEach((i,a)=>{let r=qe(i.from),o=qe(i.to);if(!(r>=n&&o>r))throw Error("Invalid schedule");r>n&&t.push({start:n,end:r}),t.push({start:r,end:o,index:a,block:i}),n=o}),n<ut&&t.push({start:n,end:ut}),t}function Nn(e,t){let n=e[t.day].find(i=>i.start<=t.time&&t.time<i.end);for(let i=0;i<=7;i++){let a=(t.day+i)%7;for(let r of e[a])if(!(!i&&r.start<=t.time)&&(!!r.block!=!!n.block||r.block?.data?.target!==n.block?.data?.target))return{active:n,next:r,day:a,offset:i}}return{active:n}}function jt(e){if(!e||!Re.some(n=>Array.isArray(e[n])))throw Error("Missing week");let t={};for(let n of Re)t[n]=[...e[n]??[]].sort((i,a)=>qe(i.from)-qe(a.from)),rt(t[n]);return t}var Ot=e=>Number.isFinite(e)||typeof e=="string"&&e.trim()!=="";function cr(e,t,n,i,a,{link:r=!0,keep:o=!1}={}){if(!Ot(a))throw Error("Missing target");let s=e.slice(),l=s[t];if(o&&(!l||n<qe(l.from)||i>qe(l.to)))throw Error("Outside slot");if(l&&r&&!o){let d=s[t-1],g=s[t+1];d&&n!==qe(l.from)&&qe(d.to)===qe(l.from)&&(s[t-1]={...d,to:Be(n)}),g&&i!==qe(l.to)&&qe(g.from)===qe(l.to)&&(s[t+1]={...g,from:Be(i)})}let c={...l,from:l&&qe(l.from)===n?l.from:Be(n),to:l&&qe(l.to)===i?l.to:Be(i)};return c.data={...l?.data,target:a},l?s[t]=c:s.push(c),o&&n>qe(l.from)&&s.push({...l,to:c.from}),o&&i<qe(l.to)&&s.push({...l,from:c.to}),s.sort((d,g)=>qe(d.from)-qe(g.from)),rt(s),s}function It(e,t){return e.user?.is_admin===!0&&e.states?.[t]?.attributes?.editable===!0}async function dr(e,t){let[n,i]=await Promise.all([e.callWS({type:"config/entity_registry/get",entity_id:t}),e.callWS({type:"schedule/list"})]),a=i.find(r=>r.id&&r.id===n?.unique_id);if(!a||!a.name||n.entity_id!==t||n.platform!=="schedule"||!Re.every(r=>Array.isArray(a[r])))throw Error("Schedule not found");return{source:a,week:jt(a)}}async function Pn(e,t){if(It(e,t))try{return await dr(e,t)}catch{}let n=await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0});return{week:jt(n.response?.[t])}}async function ur(e,t,n,i,a){if(!n||!It(e,t))throw Error("Read only");let r=await dr(e,t);if(!a())return;if(JSON.stringify(r.source)!==JSON.stringify(n))return{conflict:!0};let{name:o,icon:s}=r.source,l=await e.callWS({type:"schedule/update",schedule_id:n.id,name:o,...s?{icon:s}:{},...jt(i)});return{source:l,week:jt(l)}}function jn(e,t,n,i,a,{focus:r,onWeekChange:o,onConflict:s,onClose:l}={}){let c=u("dialog","schedule-dialog",e);c.setAttribute("aria-label",a);let d=u("signature-schedule",null,c);function g(){c.parentNode&&(c.close(),c.remove(),l?.())}function f(m){d.preview=e.host.preview,d.editMode=e.host.editMode,d.hass=m}return d.closeSchedule=g,d.scheduleFocus=r,d.onWeekChange=o,d.onWeekConflict=s,d.setConfig({type:"custom:signature-schedule",entity:t.schedule_entity,climate_entity:t.entity,profiles_entity:t.profiles_entity,name:i,pin:t.pin,order_entity:t.order_entity,automation_entity:t.automation_entity,temperature_humide:t.temperature_humide,...Object.fromEntries(lr.map(m=>[m,t[m]]))}),f(n),c.addEventListener("close",g),c.addEventListener("click",m=>{if(m.stopPropagation(),m.target!==c)return;let h=c.getBoundingClientRect();(m.clientX<h.left||m.clientX>h.right||m.clientY<h.top||m.clientY>h.bottom)&&g()}),c.addEventListener("keydown",m=>m.stopPropagation()),c.showModal(),{close:g,update:f}}var Tn=new WeakMap,pr=new Set(["unavailable","unknown"]),hl=new Set(["heating","preheating"]);function bl(e,t){let n=u("button","open-schedule",t);n.append(U("mdi:calendar-clock")),n.setAttribute("aria-haspopup","dialog");let i,a,r,o;function s(){i?.close()}return n.addEventListener("click",l=>{l.stopPropagation(),i||(i=jn(e,a,r,o,n.title,{onClose:()=>{i=void 0}}))}),{close:s,update(l,c,d,g){r&&r.user?.id!==l.user?.id&&s(),r=l,a=c,o=d,n.title=(g?"Ouvrir le planning":"Open schedule")+" · "+o,n.setAttribute("aria-label",n.title),i?.update(r)}}}function xl(e,t,n){let i=e.host,a=t.entity,r=u("style");r.textContent=or;let o=u("ha-card","thermostat");e.replaceChildren(r,o);let s=u("div","heading-row",o),l=u("button","heading",s),c=u("span","icon-box",l),d=U("mdi:radiator");u("span","icon",c).append(d);let g=En(s,c,i,t.mode_badge?.tap_action),f=t.schedule_entity?bl(e,s):null,m=t.variant==="dial",h=m?u("div","dial-controls",o):o,b=m?ar(h,le):null;o.toggleAttribute("data-dial",m);let x=u("span","name",l),v=m?h:u("div","controls",o),w=u("button","step decrease",v);w.append(U("mdi:minus"));let _=u("div","readings",b?.face??v),S=u("output","setpoint",_),z=u("span","reading",S),E=u("span","unit",S),C=u("span","current",_),p=u("button","step increase",v);p.append(U("mdi:plus"));let P=b??Ye(o),{scale:y,input:j}=P,A=t.climate_controls?tr(o,i,a):null,L,N,F,W,de,K,$,q,Q,te,ee=t.mode_buttons??[],he=ee.length?u("div","mode-footer",o):null,se=he&&u("div","mode-controls",he);se?.setAttribute("role","group");let ne=ee.map((ie,pe)=>{let ue=u("button","mode-button",se);ue.dataset.pinIndex=pe+1;let _e=u("span",null,ue);return ue.addEventListener("click",()=>{ue.disabled||ue.hidden||ue.getAttribute("aria-pressed")==="true"||ze(L,i,a,t.mode_buttons[pe].tap_action,ue)}),{button:ue,label:_e}});function O(){let ie=te??q??F,pe=ie==null?"—":K(ie);M(z,pe),M(E,ie==null?"":W),S.setAttribute("aria-label",ie==null?"—":`${pe} ${W}`);let ue=q!=null;w.disabled=!N||ue||N.down===N.value,p.disabled=!N||ue||N.up===N.value,y.hidden=!N||N.min===N.max,j.disabled=y.hidden||ue,!y.hidden&&P.paint(ie,`${pe} ${W}`,te!=null)}function G(){clearTimeout(Q),q=void 0}function D(ie,pe){if(te=void 0,!N||q!=null||!Number.isFinite(ie)||ie===N.value||ie<N.min||ie>N.max){O();return}ze(L,i,a,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:a},data:{temperature:ie}},pe)!==!1&&(q=ie,Q=setTimeout(()=>{G(),O()},5e3)),O()}w.addEventListener("click",()=>D(N?.down,w)),p.addEventListener("click",()=>D(N?.up,p)),j.addEventListener("input",()=>{!N||q!=null||!Number.isFinite(j.valueAsNumber)||(te=j.valueAsNumber,O())}),j.addEventListener("change",()=>D(j.valueAsNumber,j));function le(){te=void 0,O()}j.addEventListener("blur",le),j.addEventListener("pointercancel",le);function be(ie,pe){L=ie,t=pe;let ue=L.states?.[a],_e=ue?.attributes??{},H=!!ue&&!pr.has(ue.state),T=(L.locale?.language||L.language||"en").startsWith("fr"),R=W;W=L.config?.unit_system?.temperature||"°C",de=Oe(L,2).format,K=b&&W==="°C"?Oe(L,2,1).format:de;let I=N;N=Ei(ue,W),!N||R!==W||I?.min!==N.min||I?.max!==N.max||I?.step!==N.step?(te=void 0,G(),N&&P.setBounds(N.min,N.max,N.step)):I.value!==N.value&&G(),F=H&&yn(ue)?Z(_e.temperature):null;let J=String(t.name||_e.friendly_name||a||"Thermostat");f?.update(L,t,J,T),M(x,J),l.disabled=!a,l.setAttribute("aria-label",J),fe(l,L,i,a,{...t,tap_action:t.tap_action??{action:"more-info"}}),j.setAttribute("aria-label",(T?"Consigne":"Setpoint")+" · "+J),w.setAttribute("aria-label",T?"Diminuer la consigne":"Decrease setpoint"),p.setAttribute("aria-label",T?"Augmenter la consigne":"Increase setpoint");let B=!H||ue.state==="off"?"off":hl.has(_e.hvac_action)?"heating":_e.hvac_action==="cooling"?"cooling":"idle";o.dataset.state=B,typeof L.themes?.darkMode=="boolean"&&(o.style.colorScheme=L.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",oe(t.color,"")),d.style.color=oe(t.icon_color,""),d.icon=t.icon||_e.icon||(B==="heating"?"mdi:fire":B==="cooling"?"mdi:snowflake":"mdi:radiator");let re=H?Z(_e.current_temperature):null;if(C.hidden=re==null,re!=null){M(C,`${de(re)}°`);let ce=T?"Température actuelle":"Current temperature";C.setAttribute("aria-label",`${ce} · ${de(re)} ${W}`),C.title=C.getAttribute("aria-label")}if(A?.update(L,ue,H,T),se){let ce=L.states?.[t.mode_entity||t.automation_entity||a],xe=String(t.mode_state??ce?.state??"").trim(),me=xe!==""&&!pr.has(xe);se.setAttribute("aria-label",T?"Mode du thermostat":"Thermostat mode"),ne.forEach(({button:Se,label:Y},ge)=>{let ve=t.mode_buttons[ge],Pe=String(ve.name??"").trim(),Me=String(ve.state??"").trim(),ke=ve.tap_action?.action??ve.tap_action;M(Y,Pe),Se.hidden=!Pe||!Me||!ke||ke==="none",Se.disabled=!H||!me,Se.setAttribute("aria-pressed",String(H&&me&&Me===xe))}),he.hidden=ne.every(({button:Se})=>Se.hidden)}g(L,t,T,!!he&&!he.hidden);let ye=Ce(t);$?.remove(),$=Ee(L,t,ye),$&&c.append($),Fe(o,L,t,ye),O()}return{rawConfig:n,isDial:m,card:o,update:be,dispose(){f?.close(),G(),A?.dispose()}}}function mr(e,t,n,i=t){let a=Tn.get(e);(!a||a.rawConfig!==i||a.isDial!==(t.variant==="dial")||a.card.parentNode!==e)&&(a?.dispose(),a=xl(e,t,i),Tn.set(e,a)),a.update(n,t)}function gr(e){Tn.get(e)?.dispose(),Tn.delete(e)}function Ti(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(a/2**(8*o))&255);let r=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let x=0;x<16;x++){let v=o+x*4;s[x]=i[v]<<24|i[v+1]<<16|i[v+2]<<8|i[v+3]}for(let x=16;x<64;x++){let v=s[x-15],w=s[x-2],_=r(v,7)^r(v,18)^v>>>3,S=r(w,17)^r(w,19)^w>>>10;s[x]=s[x-16]+_+s[x-7]+S>>>0}let[l,c,d,g,f,m,h,b]=n;for(let x=0;x<64;x++){let v=r(f,6)^r(f,11)^r(f,25),w=f&m^~f&h,_=b+v+w+t[x]+s[x]>>>0,S=r(l,2)^r(l,13)^r(l,22),z=l&c^l&d^c&d,E=S+z>>>0;b=h,h=m,m=f,f=g+_>>>0,g=d,d=c,c=l,l=_+E>>>0}[l,c,d,g,f,m,h,b].forEach((x,v)=>{n[v]=n[v]+x>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var fr=Symbol("signature-reaction-dispatched"),qi=Symbol("signature-reaction-is-current"),hr=e=>/\{[\{%#]/.test(e);function br(e,t,n,i,a){let r=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],g=[],f=new Map,m=new Set,h=k=>{let T=Number(k);return Number.isFinite(T)&&T>0?Math.min(T,86400)*1e3:0},b=()=>r.location.pathname+r.location.search+r.location.hash,x=k=>k===!0||k===1||["true","on","yes","1"].includes(String(k).trim().toLowerCase()),v=k=>typeof k=="string"?k.trim()||null:Number.isFinite(k)?k:null,w=(k,T)=>!T||Object.entries(T).every(([R,I])=>I&&typeof I=="object"&&!Array.isArray(I)?w(k?.[R],I):JSON.stringify(k?.[R])===JSON.stringify(I)),_={capture:!0,passive:!0},S=!1,z,E=o.now(),C=!1,p,P,y=!1,j=k=>{let T=k.host,R=T.hass??k.hass,I=T._config??k.config;return T.isConnected&&!T.editMode&&!T.preview&&R?.connection===e&&R?.user?.id===t&&!!R?.user?.is_admin===k.admin&&I?.reactions===k.options},A=()=>{if(P&&j(P))return P;P=void 0;for(let k of c)if(j(k)){P=k;break}return P},L=()=>!S&&!C&&e.connected!==!1&&!!A(),N=(k,T)=>{k.warning!==T&&(k.warning=T,i.console.warn("Signature Reactions [règle "+k.number+"]: "+T))},F=k=>{if(k)try{Promise.resolve(k()).catch(()=>{})}catch{}},W=k=>{l(k.delayTimer),k.delayTimer=void 0,k.generation++;for(let T of[...m])T.entry===k&&T.cancel()},de=(k,T,R)=>{let I=f.get(k);I||(I={active:!0,callbacks:new Set([R])},f.set(k,I),Promise.resolve(e.subscribeMessage(J=>{if(I.active&&!S)for(let B of I.callbacks)B(J)},T)).then(J=>{I.active?I.unsubscribe=J:F(J)}).catch(()=>{if(!(!I.active||S))for(let J of d)J.subscription===k&&N(J,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),I.callbacks.add(R)},K=k=>{k.defaultPrevented||k.detail?.[fr]?.()},$=(k,T,R)=>{let I=A();if(!L()||!I||!k?.action||k.action==="none"||k.action==="navigate"&&!se(k.navigation_path))return;let J={action:"tap",config:{entity:I.config.entity,tap_action:k}},B=b();J[qi]=()=>L()&&j(I)&&b()===B&&(!R||R()),T&&(J[fr]=T),I.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:J}))},q=k=>typeof k=="string"?hr(k):k&&typeof k=="object"&&Object.values(k).some(q),Q=async(k,T,R,I)=>{if(!I)return T;let J=!1,B=k.data,re=async ce=>Array.isArray(ce)?Promise.all(ce.map(re)):ce&&typeof ce=="object"?Object.fromEntries(await Promise.all(Object.entries(ce).map(async([xe,me])=>[xe,await re(me)]))):typeof ce!="string"||!hr(ce)?ce:new Promise(xe=>{let me={active:!0,entry:k};m.add(me);let Se=Y=>{me.active&&(me.active=!1,l(me.timer),m.delete(me),F(me.unsubscribe),xe(Y))};me.cancel=()=>{J=!0,Se(void 0)},me.timer=s(me.cancel,1e4),Promise.resolve(e.subscribeMessage(Y=>{Y?.error||!L()||R!==k.generation?me.cancel():Se(Y?.result)},{type:"render_template",template:ce,variables:{event:{data:B},user_id:t},report_errors:!0})).then(Y=>{me.active?me.unsubscribe=Y:F(Y)}).catch(me.cancel)}),ye=await re(T);return J?(L()&&R===k.generation&&N(k,"paramètre Jinja invalide ou indisponible ; action annulée."),null):ye},te=()=>{p&&(l(p.timer),p=null)},ee=()=>{for(let k of g)p&&(l(k.idleTimer),k.idleTimer=void 0),!k.idleTimer&&!k.idleFired&&!p&&!S&&(k.idleTimer=s(()=>{if(k.idleTimer=void 0,o.now()<E+k.idleAfter){ee();return}L()&&(k.idleFired=!0,y=!0,O(k,{}))},Math.max(0,E+k.idleAfter-o.now())))},he=()=>{let k=p;if(!(!k||!L())){if(te(),!k.expected||b()===k.expected){let T=k.entry.generation;$(k.action,void 0,()=>k.entry.generation===T)}E=o.now(),ee()}},se=k=>{if(typeof k!="string"||!k||!/^(\/|\?|#)/.test(k)||k.startsWith("//"))return null;try{let T=new URL(k,r.location.href);return T.origin===r.location.origin?T.pathname+T.search+T.hash:null}catch{return null}},ne=async k=>{if(!L())return;let{rule:T}=k,R=k.generation,I=await Q(k,T.action,R,k.actionTemplate),J=k.returnAfter||T.return_on_false,B=J&&(T.return_mode==="action"||!!T.return_action),re=B?await Q(k,T.return_action,R,k.returnTemplate):null;if(!L()||R!==k.generation||!I||B&&!re)return;let ye=I.action==="navigate"?se(I.navigation_path):null;if(I.action==="navigate"&&!ye){N(k,"destination interne invalide.");return}let ce=J?p?.entry===k?p.origin:b():void 0,xe=k.returnAfter,me=()=>R===k.generation;if(!J){$(I,void 0,me),E=o.now(),ee();return}let Se=!1;$(I,()=>{if(Se||!L()||R!==k.generation)return;if(Se=!0,!ye&&!B){N(k,"le retour précédent nécessite une action de navigation.");return}let Y=B?re:{action:"navigate",navigation_path:ce,navigation_replace:!0};te(),p={entry:k,origin:ce,expected:ye,action:Y,deadline:xe?o.now()+xe:0},xe&&(p.timer=s(he,xe)),E=o.now(),ee()},me)},O=(k,T)=>{if(!L())return;W(k),k.data=T;let R=k.generation,I=k.delay;I?k.delayTimer=s(()=>{k.generation===R&&ne(k)},I):ne(k)},G=(k,T)=>{if(T?.error){W(k),k.seeded=!1,k.initial=!1,N(k,"template invalide ; aucune action exécutée.");return}let R=k.onChange?v(T?.result):x(T?.result),I=R!==null&&R!==!1,J=k.value,B=k.seeded,re=k.initial!==!1;k.initial=!1,(I||!k.onChange)&&(k.value=R),k.seeded=!0,L()&&(I&&(B?R!==J:re&&k.rule.fire_on_load===!0)&&O(k,{}),I||(W(k),k.rule.return_on_false&&p?.entry===k&&he()))},D=()=>{L()&&p?.expected&&b()!==p.expected&&(te(),E=o.now(),ee())},le=k=>{if(!(k.isTrusted===!1||!L())&&(E=o.now(),y)){y=!1;for(let T of g)T.idleFired=!1;ee()}},be=()=>{C=!0;for(let k of d)k.seeded=!1,k.initial=!1,W(k)},ie=()=>{C=!1;for(let k of d)k.seeded=!1;p?.deadline&&(l(p.timer),p.timer=s(he,Math.max(0,p.deadline-o.now()))),E=o.now(),ee()},pe=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],ue={add(k){l(z),c.add(k),_e&&k.host.addEventListener("hass-action",K),p?.deadline&&p.deadline<=o.now()&&(l(p.timer),p.timer=s(he,0)),p||ee()},remove(k,T){c.delete(k),_e&&k.host.removeEventListener("hass-action",K),P===k&&(P=void 0),c.size||(l(z),T?ue.dispose():z=s(()=>ue.dispose(),2e4))},dispose(){if(!S){S=!0,l(z),te();for(let k of d)W(k),l(k.idleTimer);for(let k of f.values())k.active=!1,F(k.unsubscribe);for(let k of[...m])k.cancel();if(g.length)for(let k of pe)r.removeEventListener(k,le,_);_e&&(r.removeEventListener("location-changed",D),r.removeEventListener("popstate",D),r.removeEventListener("hashchange",D)),e.removeEventListener?.("disconnected",be),e.removeEventListener?.("ready",ie);for(let k of c)k.host.removeEventListener("hass-action",K);c.clear(),P=void 0,a()}}};for(let k of n){let T=k.trigger==="idle"?h(k.seconds):0,R={rule:k,number:d.length+1,generation:0,seeded:!1,onChange:k.on_change===!0,delay:h(k.delay),returnAfter:h(k.return_after),idleAfter:T,actionTemplate:q(k.action),returnTemplate:q(k.return_action)};d.push(R),k.trigger==="idle"&&g.push(R)}let _e=d.some(k=>k.returnAfter||k.rule.return_on_false),H=!1;if(ue.start=k=>{if(!(S||H)){if(k.hass.user?.id!==t){ue.dispose();return}H=!0;for(let T of d)if(T.rule.trigger!=="idle"){if(T.rule.trigger==="template"){if(typeof T.rule.template!="string"||!T.rule.template.trim())continue;T.subscription="template:"+T.rule.template,de(T.subscription,{type:"render_template",template:T.rule.template,variables:{user_id:t},report_errors:!0},R=>G(T,R));continue}k.hass.user?.is_admin&&(T.subscription="event:"+T.rule.event_type,de(T.subscription,{type:"subscribe_events",event_type:T.rule.event_type},R=>{L()&&A()?.hass.user?.is_admin&&w(R?.data,T.rule.event_data)&&O(T,R.data||{})}))}}},g.length)for(let k of pe)r.addEventListener(k,le,_);return _e&&(r.addEventListener("location-changed",D),r.addEventListener("popstate",D),r.addEventListener("hashchange",D)),e.addEventListener?.("disconnected",be),e.addEventListener?.("ready",ie),ue}var xr=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),o=r?"Code requis":"PIN required",s=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",o),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(A=>'<button type="button" data-digit="'+A+'">'+A+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let g=d.querySelector("form"),f=d.querySelector("input"),m=d.querySelector(".signature-pin-error"),h=d.querySelector("[data-reveal]"),b=d.querySelector("[data-clear]"),x=[...d.querySelectorAll("[data-digit]")],v=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=o,f.setAttribute("aria-label",s),f.placeholder=s,d.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),b.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),h.setAttribute("aria-label",c),v.setAttribute("aria-label",l),f.inputMode="none",f.readOnly=!0;let w=!1,_=!1,S=!1,z=()=>/^[0-9]+$/.test(f.value),E=()=>{f.disabled=h.disabled=w||_,x.forEach(A=>{A.disabled=w||_}),b.disabled=w||_||!f.value,v.disabled=w||_||!z()},C=()=>{f.type="password",h.setAttribute("aria-pressed","false"),h.setAttribute("aria-label",c)},p=()=>{S||(S=!0,f.value="",C(),d.open&&d.close(),d.remove(),a())},P=A=>{!w&&!_&&!S&&(f.value+=A,E(),f.focus())};x.forEach(A=>A.addEventListener("click",()=>P(A.dataset.digit))),b.addEventListener("click",()=>{f.value="",E(),f.focus()}),f.addEventListener("input",E),h.addEventListener("click",()=>{let A=f.type==="password";f.type=A?"text":"password",h.setAttribute("aria-pressed",String(A)),h.setAttribute("aria-label",A?r?"Masquer le code":"Hide PIN":c),f.focus()}),d.addEventListener("keydown",A=>{if(A.key==="Escape"){A.preventDefault(),A.stopPropagation(),p();return}w||_||A.ctrlKey||A.metaKey||A.altKey||(/^[0-9]$/.test(A.key)?(A.preventDefault(),P(A.key)):["Backspace","Delete"].includes(A.key)?(A.preventDefault(),f.value=A.key==="Delete"?"":f.value.slice(0,-1),E()):A.key==="Enter"&&A.target===f&&(A.preventDefault(),v.disabled||g.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",p);let y=A=>{let{left:L,right:N,top:F,bottom:W}=d.getBoundingClientRect();return A.target===d&&(A.clientX<L||A.clientX>N||A.clientY<F||A.clientY>W)},j=!1;d.addEventListener("pointerdown",A=>{j=y(A)}),d.addEventListener("pointercancel",()=>{j=!1}),d.addEventListener("click",A=>{let L=j&&y(A);j=!1,L&&(A.preventDefault(),A.stopPropagation(),p())}),d.addEventListener("cancel",A=>{A.preventDefault(),p()}),d.addEventListener("close",p),g.addEventListener("submit",async A=>{if(A.preventDefault(),S||w||_||!z()||!g.reportValidity())return;if(!n()){f.value="",m.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,_=!0,E();return}w=!0,m.hidden=!0;let L=f.value;f.value="",C(),E();try{let N=await i(L);if(S)return;N?(m.textContent=N,m.hidden=!1):p()}catch{if(S)return;m.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{w=!1,S||(E(),f.focus())}}),E(),e.append(d);try{d.showModal(),f.focus()}catch{p()}return{dialog:d,dismiss:p}},Fi=`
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
`;var $t=new WeakMap,yr=["hass-action","hass-more-info"];function vr(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function Oi(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var yl=[...new Set([...Fi.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function vl(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of yl)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=Fi,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function wr(e,t,n,i){let{host:a,options:r,user:o}=e,{index:s,available:l}=Oi(a,t);if(!l)return;if(!vr(r,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:d}=vl(a),g=e.hass.language||e.hass.locale?.language||"en",f=g.startsWith("fr"),m=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?Ti(String(r.code)):null),h={};return e.pending=h,new Promise((b,x)=>{let v=()=>{let S=Oi(a,t);return $t.get(a)===e&&e.pending===h&&S.available&&S.index===s&&(!i||i())&&(!a.hass||a.hass.user?.id===o&&a.hass.connection===e.connection)};h.current=v;let _=xr({root:c,lang:g,available:v,onDismiss:()=>{e.pending===h&&(e.pending=void 0),d.remove(),b()},onSubmit:S=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return f?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(Ti(S)!==m.toLowerCase())return f?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!v())return f?"Commande expirée.":"Action expired.";try{b(n())}catch(z){x(z)}}});h.dismiss=_.dismiss})}function Ii(e,t,n){let i=$t.get(e);return i?wr(i,t??e,n):n()}function $i(e){let t=$t.get(e);if(t){$t.delete(e),t.pending?.dismiss();for(let n of yr)e.removeEventListener(n,t.intercept,!0)}}function _r(e,t,n){let i=t.pin,a=$t.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if($i(e),!i||i.enabled===!1)return;let r=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(r.delete(s))return;let l=s.composedPath()[0],{index:c}=Oi(e,l);if(!vr(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let d=structuredClone(s.detail);if(d&&typeof d=="object")for(let g of Object.getOwnPropertySymbols(s.detail))d[g]=s.detail[g];wr(o,l,()=>{let g=new CustomEvent(s.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});r.add(g),l.dispatchEvent(g)},d?.[qi])},$t.set(e,o);for(let s of yr)e.addEventListener(s,o.intercept,!0)}var pt=e=>!!e&&!["unknown","unavailable"].includes(e.state),yt={manual:["Manuel","Manual"],pending:["En attente","Pending"],window:["Fenêtre ouverte","Window open"],override:["Forçage","Override"],rule:["Règle","Rule"],humidity:at.humidite,vacation:["Vacances","Vacation"],away:nt.away,night:nt.night,anticipation:["Retour anticipé","Preheating"],schedule:["Planning","Schedule"]},Wt={...at,vacances:yt.vacation,fixed:["Fixe","Fixed"]};function qn(e,t){let n=t[e.entity];if(!pt(n))return{};let i=t[e.automation_entity];if(i?.state==="off")return{source:"manual"};if(e.automation_entity&&i?.state!=="on")return{};let a=qt(t[e.order_entity]?.state);if(!a||typeof a.order!="string")return{};if(a.manual===!0)return{source:"manual"};if(a.resume===!0)return{source:"pending"};let{source:r,profile:o,entity:s}=a,l=a.pending===!0;if(l){let g=typeof o=="string"&&Object.hasOwn(Wt,o);if(typeof r!="string"||!Object.hasOwn(yt,r)||r==="manual"||r==="schedule"&&!g)return{source:"pending",profile:g?o:void 0,pending:l}}else{let g=n.attributes?.temperature,f=n.state==="off"?"off":Number.isFinite(g)?n.state+";"+g:"";if(!f||!a.order)return{};if(a.order!==f)return{source:"manual"}}let c=r==="rule"&&typeof a.rule=="string"?a.rule.trim():"",d=r==="override"&&typeof s=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(s)?t[s]?.attributes?.friendly_name:c||void 0;return{source:r,profile:o,name:d,pending:l}}var wl={manual:"manual",window:"window",humidity:"humidite",vacation:"vacances",night:"night",away:"away",override:"home"};function kr(e,t,n){let{source:i,profile:a,name:r,pending:o}=qn(e,t);if(typeof i!="string"||!Object.hasOwn(yt,i))return;let s=yt[i][n],l=wl[i];if(i==="manual")s=n?"Manual setting":"Réglage manuel";else if(i==="away"||i==="night")s=n?s+" mode":"Mode "+s;else if(["schedule","anticipation","override","rule","pending"].includes(i)){typeof a=="string"&&Object.hasOwn(Wt,a)&&(l=a);let c=r||Wt[l]?.[n];i==="rule"?s=r||s:c&&(s=i==="pending"?c:s+" · "+c)}return o?{caption:s,tone:l,pending:o}:{caption:s,tone:l}}var Fn=[...Object.keys(nt),"vacances","avance_h"];function zr(e){let t=e?.avance_h,n=e?.vacances;if(!(!Number.isFinite(n)||n<10||n>25||!Number.isInteger(2*n)))return Number.isFinite(t)&&t>=0&&t<=24&&Number.isInteger(2*t)?t:0}async function Ar(e,t){let n;if(!t.length)return new Map;try{n=(await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0})).response}catch{n={},await Promise.all(t.map(async a=>{try{n[a]=(await Pn(e,a)).week}catch{}}))}let i=new Map;for(let a of t)if(n?.[a])try{let r=jt(n[a]);i.set(a,Re.map(o=>rt(r[o])))}catch{}return i}function ot(e,t,n,i,a){let r=u("button",t,e);return a?(r.setAttribute("aria-label",n),r.title=n,r.append(U("mdi:"+a))):M(r,n),r.onclick=i,r}function Wi(e,t,n,i,a=!1){let r=u("div","time-field",e);M(u("span","caption",r),t);let o=u("div","digits",r);function s(g,f,m){o.childElementCount&&M(u("span",null,o),":");let h=u("select",null,o);h.setAttribute("aria-label",t+" · "+g);for(let b=0;b<f;b++)h.add(new Option(String(b).padStart(2,"0"),b));return h.value=m,h}let l=s(i("heures","hours"),a?25:24,Math.floor(n/3600)),c=s(i("minutes","minutes"),60,Math.floor(n%3600/60)),d=n%60?s(i("secondes","seconds"),60,n%60):null;return r.append(U("mdi:clock-outline")),r.onclick=g=>{if(!g.target.closest("select")){l.focus();try{l.showPicker?.()}catch{}}},()=>{for(let g of d?[c,d]:[c])g.disabled=l.value==="24",g.disabled&&(g.value=0);return Number(l.value)*3600+Number(c.value)*60+Number(d?.value||0)}}function Ri(e,t,n=!1){let i=u("label","check",e),a=u("input",null,i);return a.type="checkbox",a.checked=n,M(u("span",null,i),t),a}function Sr(e,t){if(e===ut)return t("Journée entière","All day");if(e%60)return Be(e);let n=e%3600/60;return e<3600?n+" min":Math.floor(e/3600)+" h"+(n?" "+String(n).padStart(2,"0"):"")}function Cr(e,t,n,i,a,r,o=!1){let s=o?" · "+t:"",l=u("div","adjust",e),c=ot(l,"decrease",a("Diminuer","Decrease")+s,()=>m(-1),"minus"),d=u("input",null,l);d.type="number",d.inputMode="decimal",d.step=o?i.step:"any",d.min=i.min,d.max=i.max,d.setAttribute("aria-label",t+" ("+i.unit+")"),d.value=n??"";let g=Number.isFinite(i.suggestion);g&&(d.placeholder="—"),M(u("span",null,l),i.unit);let f=ot(l,"increase",a("Augmenter","Increase")+s,()=>m(1),"plus");function m(h){let b=Number.isFinite(d.valueAsNumber)?d.valueAsNumber+h*i.step:i.suggestion??i.min;d.value=Math.max(i.min,Math.min(i.max,Number(b.toFixed(3)))),r()}return()=>{let h=d.valueAsNumber,b=g&&!d.value&&!d.validity.badInput;return c.disabled=b||h<=i.min,f.disabled=h>=i.max,b?null:d.validity.valid?h:NaN}}function Di(e,t,n){for(let i of e.querySelectorAll(".profile-temp")){let a=t(i.parentElement.dataset.tone);M(i,Number.isFinite(a)?n(a):""),i.hidden=!Number.isFinite(a)}}function _l(e,{row:t,t:n,reading:i,temp:a,bounds:r},o){let s=t.block?.data?.target,l=typeof s=="string"&&Object.hasOwn(nt,s),c=t.block?Ot(s)?l?s:typeof s=="number"?"fixed":"custom":null:"home",d=c,g=n("Profil","Profile");M(u("strong","profile-heading",e),g);let f=u("div","profile-grid",e);f.setAttribute("role","group"),f.setAttribute("aria-label",g);let m=[];function h(C,p){let P=ot(f,"choice","",()=>{d=C,o()});P.dataset.tone=C,Tt[C]&&P.append(U("mdi:"+Tt[C])),M(u("span","choice-name",P),p);let y=U("mdi:check");return y.className="tick",P.append(y),m.push(P),P}for(let[C,p]of Object.entries(nt)){let P=h(C,n(...p));u("strong","profile-temp",P)}Di(f,i,a);let b=h("fixed",n("Fixe","Fixed")),x=u("strong",null,b),v=s==="humidite"?n("Conserver l’ancien créneau","Keep existing slot"):String(s);c==="custom"&&h("custom",v);let w=u("div","fixed-value",e),_=n("Température fixe","Fixed temperature");M(u("span","caption",w),_);let S=[i(c),r.current,i("home")].find(C=>Number.isFinite(C)&&C>=r.min&&C<=r.max),z=Cr(w,_,typeof s=="number"?s:S,r,n,o);return{originalName:l?n(...nt[s]):c==="fixed"?a(s):s==="humidite"?n("le profil existant","existing profile"):s,read(){for(let p of m)p.setAttribute("aria-pressed",String(p.dataset.tone===d));w.hidden=d!=="fixed";let C=z();if(M(x,Number.isFinite(C)?a(C):"—"),d==="fixed"){if(!Number.isFinite(C))throw Error();return C}return d==="custom"?s:d}}}function kl(e,t,n){let{row:i,blocks:a,dayNames:r,day:o,t:s}=t,l=u("div","slot-heading",e);M(u("strong",null,l),r[o]);let c=u("span","caption",l),d=u("div","slot-actions",l),g=u("div","slot-editor",e),f=u("div","times",g),m=Wi(f,s("Début","Start"),i.start,s),h=Wi(f,s("Fin","End"),i.end,s,!0),b=_l(g,t,n),x=a[i.index-1],v=a[i.index+1],w=x&&qe(x.to)===i.start,_=v&&qe(v.from)===i.end,S=w||_?Ri(g,s("Ajuster les créneaux voisins","Adjust adjacent slots"),!0):null,z=Ri(g,""),E=!1;z.oninput=()=>{E=!0};let C=u("div","confirm",e),p="edit",P;function y(j){if(p=j,g.hidden=d.hidden=p!=="edit",C.replaceChildren(),p==="split"){let A=Math.floor((i.start+i.end)/120)*60;P=Wi(C,s("Heure de séparation","Split time"),A,s),M(u("div","pending-action",C),s("Les deux créneaux garderont le même profil.","Both slots will keep the same profile."))}p==="delete"&&M(u("strong",null,C),s("Supprimer ce créneau ?","Delete this slot?")),n()}if(i.block){if(Ot(i.block.data?.target)&&i.end-i.start>=120){let j=ot(d,"split",s("Diviser le créneau","Split slot"),()=>y("split"),"content-cut");M(u("span",null,j),s("Diviser","Split"))}ot(d,"delete",s("Supprimer le créneau","Delete slot"),()=>y("delete"),"trash-can-outline")}return{back:()=>p==="edit"?t.cancel():y("edit"),read(j){if(M(j,p==="delete"?s("Supprimer","Delete"):p==="split"?s("Diviser","Split"):s("Enregistrer","Save")),j.classList.toggle("danger",p==="delete"),p!=="edit"&&M(c,Be(i.start)+" – "+Be(i.end)),p==="delete")return a.filter((Q,te)=>te!==i.index);if(p==="split"){let Q=P();if(!(i.start<Q&&Q<i.end))throw Error();let te=a.slice();return te.splice(i.index,1,{...i.block,to:Be(Q)},{...i.block,from:Be(Q)}),te}let A=m(),L=h();M(c,i.block?L>A?Sr(L-A,s):"—":s("Nouveau créneau","New slot"));let N=b.read(),F=A>i.start,W=L<i.end,K=i.block&&A>=i.start&&L<=i.end&&A<L&&(F||W)&&Ot(i.block.data?.target)&&N!==i.block.data.target,$=w&&A!==i.start||_&&L!==i.end;if(z.parentElement.hidden=!K,K){E||(z.checked=!$||F&&W);let Q=F&&W?s("avant et après","before and after"):F?s("avant","before"):s("après","after");M(z.nextElementSibling,s("Garder ","Keep ")+b.originalName+" "+Q)}let q=K&&z.checked;return S&&(S.parentElement.hidden=q||!$),N===null?null:cr(a,i.index,A,L,N,{link:!!S?.checked,keep:q})}}}function Er(e,t){let{week:n,day:i,row:a,dayNames:r,t:o,zone:s,preview:l,cancel:c,submit:d}=t,g=u("div","editing",e),f=u("fieldset",null,g),m=n[Re[i]],h,b=c;if(a){f.setAttribute("aria-label",r[i]);let z=kl(f,{...t,blocks:m},S);h=()=>({[Re[i]]:z.read(_)}),b=z.back}else{M(u("legend",null,f),r[i]+" · "+o("Copier la journée","Copy day")),M(u("div","pending-action",f),o("Remplacer les jours sélectionnés","Replace the selected days"));let z=u("div","targets",f),E=Re.map((C,p)=>p!==i&&Ri(z,r[p]));h=()=>Object.fromEntries(Re.filter((C,p)=>E[p]?.checked).map(C=>[C,m]))}let x=t.actions??f,v=u("div","validation",x);v.setAttribute("role","status");let w=u("div","edit-footer",x);ot(w,"cancel",o("Annuler","Cancel"),b);let _=ot(w,"save",o("Enregistrer","Save"),()=>{let z=S();!z||_.disabled||d(z,_,f,v)});function S(){try{let z=h();if(Object.entries(z).some(([A,L])=>!L||L.some(N=>!Ot(N.data?.target)&&!n[A].includes(N)))){l(n),_.disabled=!0,M(v,a?z[Re[i]]?o("Attribue un profil au créneau voisin avant de l’ajuster.","Assign a profile to the adjacent slot before adjusting it."):o("Choisis un profil ou une température fixe.","Choose a profile or a fixed temperature."):o("Attribue un profil à chaque créneau avant de copier la journée.","Assign a profile to each slot before copying the day."));return}let E={...n,...z},C=Ft(s),p=A=>rt(A[Re[C.day]]).find(L=>L.start<=C.time&&L.end>C.time).block,P=p(n),y=p(E),j=!!P!=!!y||P?.data?.target!==y?.data?.target;return M(v,j?o("Le créneau actif change. Le chauffage peut repasser en Auto.","The current slot changes. Heating may switch back to Auto."):""),l(E),_.disabled=!Object.keys(z).length||JSON.stringify(E)===JSON.stringify(n),E}catch{l(n),_.disabled=!0,M(v,o("Vérifie les horaires, les chevauchements et la température.","Check the times, overlapping slots and temperature."))}}return f.oninput=f.onchange=S,S(),g}function Mr(e,{data:t,attributes:n,reading:i,t:a,actions:r,cancel:o,submit:s}){let l=u("div","editing",e),c=u("fieldset","profile-editor",l);M(u("legend",null,c),a("Températures des profils","Profile temperatures")),M(u("span","caption",c),a("Pour tous les créneaux de cette pièce.","For every slot in this room."));let d={min:10,max:25,step:.5,unit:"°C"};function g(C,p,P,y,j=d){let A=u("div","profile-row",C);return A.dataset.tone=p,A.append(U("mdi:"+Tt[p])),M(u("strong",null,A),P),Cr(A,P,y,j,a,E,!0)}let f=Object.entries(nt).map(([C,p])=>[C,g(c,C,a(...p),i(C))]),m=i("vacances"),h=u("div","vacation",c),b=g(h,"vacances",a("Vacances","Vacation"),m,{...d,suggestion:Math.min(17,i("away")??17)}),x=u("div","vacation-settings",h),v=g(x,"avance_h",a("Anticipation","Lead time"),Number.isFinite(t.avance_h)?t.avance_h:Number.isFinite(m)?0:2,{min:0,max:24,step:.5,unit:"h"}),w=u("span","caption",h),_=u("div","validation",r??c);_.setAttribute("role","status");let S=u("div","edit-footer",r??c);ot(S,"cancel",a("Annuler","Cancel"),o);let z=ot(S,"save",a("Enregistrer","Save"),()=>{let C=E();z.disabled||s(C,z,c,_)});function E(){let C=f.map(([F,W])=>[F,W()]),p={...t,...Object.fromEntries(C)},P=b(),y=Number.isFinite(P);x.hidden=!y;let j;if(y){p.vacances=P,j=v(),(j!==0||Object.hasOwn(t,"avance_h")||!Number.isFinite(m))&&(p.avance_h=j);let F=j===24?"24 h":Sr(j*3600,a);M(w,Number.isFinite(j)?j>0?a("Reprise du planning "+F+" avant le retour.","Schedule resumes "+F+" before your return."):a("Aucune anticipation.","No early restart."):"")}else P===null&&Number.isFinite(m)&&(delete p.vacances,delete p.avance_h),M(w,P===null?a("Laissez ce champ vide pour conserver le profil Absent.","Leave blank to keep the Away profile."):"");let A=JSON.stringify(p),L=[...A].length,N=C.some(([,F])=>!Number.isFinite(F))||P!==null&&!y?a("Saisis des températures de 10 à 25 °C par pas de 0,5 °C.","Enter temperatures from 10 to 25 °C in 0.5 °C steps."):y&&!Number.isFinite(j)?a("Choisis de 0 à 24 h par pas de 30 min.","Choose 0 to 24 h in 30-minute steps."):L>(n?.max??255)||L<(n?.min??0)?a("Vérifie la longueur autorisée par l’assistant Texte.","Check the text helper length limits."):"";return M(_,N),z.disabled=!!N||A===JSON.stringify(t),A}return c.oninput=c.onchange=E,E(),l}var On=new WeakMap,Vi=[["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"],["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]],In=e=>e/ut*100+"%",$n=e=>{let t=e?.data?.target;return e?typeof t=="number"?"fixed":Object.hasOwn(at,t)?t:"custom":"gap"},Rt=e=>!!e&&!["unknown","unavailable"].includes(e.state),Lr=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function Hi(){let e=u("span","axis"),t=[0,6,12,18,24].map(a=>{let r=u("span","hour",e);return r.style.left=In(a*3600),M(r,a+" h"),r}),n=u("time","now",e);n.setAttribute("aria-current","time");let i=new ResizeObserver(()=>{let{left:a,right:r}=n.getBoundingClientRect();for(let o of t){let s=o.getBoundingClientRect();o.style.visibility=!n.hidden&&s.left<r+5&&s.right>a-5?"hidden":""}});return{axis:e,update(a){n.hidden=a==null,n.hidden||(e.style.setProperty("--now",In(a)),M(n,Be(a).slice(0,5))),i.disconnect(),i.observe(e)},dispose(){i.disconnect()}}}function Ki(e,t){u("span","marker",e).style.left=In(t)}function Ui(e,t,n,i,a){let r=u("span","segment",e);return r.style.width=In(t.end-t.start),r.dataset.tone=n,r.title=Be(t.start)+" – "+Be(t.end)+" · "+i,a&&(r.classList.add("editable"),r.onclick=o=>{o.stopPropagation(),a(t)}),r}function Bi(e,t,n,i,a){let r=u("button","icon-button "+t,e);return r.append(U("mdi:"+n)),r.setAttribute("aria-label",i),r.title=i,r.onclick=a,r}function Ji(e,t,n,i){let a=e.firstElementChild||u("span","origin-label",e);M(a,t);let r=a.nextElementSibling;if(!n)return r?.remove();if(r)return;let o=u("span","confirmation",e);o.title=i("En attente de confirmation du thermostat","Awaiting thermostat confirmation"),o.setAttribute("role","img"),o.setAttribute("aria-label",o.title),o.append(U("mdi:clock-outline"))}function Gi(e,t,n){let i=u("div","read-error",e);i.hidden=!0;let a=u("span",null,i);a.setAttribute("role","status"),M(a,t("Lecture du planning impossible.","Could not load the schedule."));let r=u("button","retry",i);return M(r,t("Réessayer","Retry")),r.onclick=n,i}function zl(e,t,n,i){let a=e.host,r=t.entity,o=Lr(i),s=(Y,ge)=>o?ge:Y,l=Vi[o],c=i.config?.time_zone,d=i.config?.unit_system?.temperature||"°C",g=Oe(i,2).format,f=Y=>g(Y)+" "+d,m,h,b=Y=>Ln(h,t,Y),x=Y=>{if(!Y)return s("Hors plage","Outside schedule");let ge=Y.data?.target;if(typeof ge=="number")return f(ge);if(!Object.hasOwn(at,ge))return String(ge??s("Actif","Active"));let ve=b(ge);return at[ge][o]+(Number.isFinite(ve)?" · "+f(ve):"")},v,w,_,S,z,E,C,p,P,y,j,A=!1,L=!!a.scheduleFocus?.profiles,N=a.scheduleFocus?.day,F=u("style");M(F,rr);let W=u("ha-card","schedule");W.classList.toggle("modal",!!a.closeSchedule),e.replaceChildren(F,W);let de=u("div","header",W),K=U("mdi:calendar-clock");u("span","icon",de).append(K);let $=u("div","title",de),q=u("div","name",$),Q=u("div","caption",$);Q.setAttribute("role","status");let te=u("div","setpoint",de);a.closeSchedule&&Bi(de,"close","close",s("Fermer","Close"),a.closeSchedule);let ee=a.closeSchedule?u("div","modal-body",W):W,he=u("div","summary",ee),se=u("div","current",he),ne=u("div","next",he),O=u("div","notice",ee);O.setAttribute("role","status");let G=Gi(ee,s,()=>re(!0)),D=u("div","week",ee),le=Hi();D.append(le.axis);let be=Re.map((Y,ge)=>{let ve=u("button","day",D);ve.setAttribute("aria-label",l[ge]),ve.onclick=()=>{_=ge,B()},M(u("span","weekday",ve),l[ge].slice(0,3));let Pe=u("span","track",ve);return{button:ve,track:Pe}}),ie=u("div","detail",ee),pe=a.closeSchedule?u("fieldset","modal-actions",W):null;function ue(Y){v=Y,w=Y&&Re.map(ge=>rt(Y.week[ge]))}function _e(){let Y=S!=="slot"||_===y.day;le.update(Y?y.time:null),D.querySelector(".marker")?.remove(),Y&&Ki(be[y.day].track,y.time)}function H(Y){let ge=!S&&R();Y.forEach((ve,Pe)=>{let{button:Me,track:ke}=be[Pe];Me.setAttribute("aria-pressed",String(Pe===_)),Me.disabled=!!S,Me.toggleAttribute("data-today",Pe===y.day),ke.replaceChildren();let je=ge?We=>{S||C||!R()||(_=Pe,xe(We))}:null;for(let We of ve)Ui(ke,We,$n(We.block),x(We.block),je)}),_e()}function k(Y){let{active:ge,next:ve,day:Pe,offset:Me}=Nn(Y,y);if(se.replaceChildren(),ne.replaceChildren(),M(u("span","caption",se),s("Prévu maintenant","Scheduled now")),M(u("strong",null,se),x(ge.block)),ve){let ke=Be(ve.start),je=Me?(Me===1?s("Demain","Tomorrow"):l[Pe])+" · "+ke:s("À ","At ")+ke;M(u("span","caption",ne),je),M(u("strong",null,ne),x(ve.block))}else M(u("span","caption",ne),s("Prochain changement","Next change")),M(u("strong",null,ne),s("Aucun","None"))}let T=()=>!a.preview&&!a.editMode,R=()=>T()&&!!v?.source&&It(i,r),I=()=>T()&&d==="°C"&&!!t.profiles_entity&&!!m;function J(Y){if(pe?.childElementCount&&(pe.replaceChildren(),ee.scrollTop=0),ie.replaceChildren(),ie.hidden)return;let ge=R(),ve=I(),Pe=u("div","bar",ie);if(Y){let Me=u("div",null,Pe);M(u("strong",null,Me),l[_]),ge||M(u("span","caption",Me),s("Créneaux en lecture seule","Read-only time slots"))}if(ge||ve){let Me=u("div","day-tools",Pe);if(ve){let ke=s("Profils","Profiles"),je=Bi(Me,"profiles","tune-variant",ke,()=>ce());M(u("span",null,je),ke),je.disabled=!h}ge&&Y?.some(ke=>ke.block)&&Bi(Me,"copy","content-copy",s("Copier la journée","Copy day"),()=>xe())}for(let Me of Y??[]){let{start:ke,end:je,block:We}=Me,Te=u(ge?"button":"div","slot",ie);Te.dataset.tone=$n(We),y.day===_&&ke<=y.time&&je>y.time&&Te.setAttribute("aria-current","time"),u("span","dot",Te),M(u("span","hours",Te),Be(ke)+" – "+Be(je)),M(u("span","profile",Te),x(We)),ge&&(Te.append(U(We?"mdi:pencil-outline":"mdi:plus")),Te.onclick=()=>xe(Me))}}function B(Y){let ge=!S&&_===y?.day;y=Ft(c);let ve=i.states?.[r],Pe=i.states?.[t.climate_entity];K.icon=t.icon||"mdi:calendar-clock",typeof i.themes?.darkMode=="boolean"&&(W.style.colorScheme=i.themes.darkMode?"dark":"light"),M(q,t.name||ve?.attributes?.friendly_name||r||s("Planning","Schedule"));let Me=!L&&!!t.climate_entity&&!!t.order_entity;if(Q.classList.toggle("origin",Me),Me){let Te=kr({entity:t.climate_entity,order_entity:t.order_entity,automation_entity:t.automation_entity},i.states??{},o),Ue=Te?.caption||s("Origine indisponible","Source unavailable");Ji(Q,Ue,Te?.pending,s),Q.dataset.tone=Te?.tone||"",Q.title=s("Origine de la consigne","Setpoint source")+" · "+Ue}else M(Q,L?s("Profils de chauffage","Heating profiles"):s("Planning hebdomadaire","Weekly schedule")),delete Q.dataset.tone,Q.removeAttribute("title");if(te.hidden=!t.climate_entity,!te.hidden){let Te=Pe?.attributes?.temperature,Ue=Rt(Pe)?Pe.state==="off"?s("Arrêt","Off"):Number.isFinite(Te)?f(Te):"—":"—";te.replaceChildren(),M(u("span","caption",te),s("Consigne","Setpoint")),M(u("strong",null,te),Ue)}let ke=i.states?.[t.profiles_entity];if(m!==ke&&(m=ke,h=d==="°C"?qt(ke?.state):null,S==="slot"&&Di(ie,b,f)),L){D.hidden=he.hidden=!0,!S&&I()&&h&&ce(),M(O,S?"":s("Profils indisponibles","Profiles unavailable"));return}let je=Rt(ve)&&!!v;D.toggleAttribute("data-editing",S==="slot"),D.hidden=!je||S==="profiles",he.hidden=!je,ie.hidden=!je&&!I()&&S!=="profiles",pe&&(pe.hidden=ie.hidden),G.hidden=!P||!!S||!Rt(ve),M(O,r?Rt(ve)?P?"":v?t.profiles_entity&&!h?s("Profils indisponibles. Valeurs de secours affichées.","Profiles unavailable. Showing fallback values."):"":s("Chargement…","Loading…"):s("Planning indisponible","Schedule unavailable"):s("Choisis une entité de planning.","Select a schedule entity.")),_==null||Y?_=Re[N]?N:y.day:ge&&(_=y.day);let We=[v,t,_,y.day,Math.floor(y.time/60),R(),I(),ve,ke];if(!(j&&We.every((Te,Ue)=>Te===j[Ue]))){if(j=We,je&&k(w),S){D.hidden||_e();return}if(Y&&je&&R()){let Te=w[_].find(Ue=>Ue.start===Y.start&&Ue.end===Y.end&&!!Ue.block==!!Y.block&&Ue.block?.data?.target===Y.block?.data?.target);if(Te)return xe(Te);M(O,s("Planning modifié depuis l’affichage. Choisis un créneau.","The schedule has changed. Choose a time slot."))}je&&H(w),J(je?w[_]:void 0)}}async function re(Y=!1){if(L||E||C||!Rt(i.states?.[r]))return;if(S){A=!0;return}let ge=a.scheduleFocus?.slot;C=!0,P=!1,A=!1,B();try{ue(await Pn(i,r))}catch{ue(void 0),P=!0}finally{C=!1,E||(ge&&!P&&delete a.scheduleFocus.slot,Y&&!P&&a.onWeekChange?.(w),B(ge))}}function ye(){if(L)return a.closeSchedule();if(S=!1,j=void 0,A)return ue(void 0),B(),re(!0);B()}function ce(){if(!I()||z||!h)return;let Y=t.profiles_entity,{state:ge,attributes:ve}=m;S="profiles",ie.replaceChildren(),L||B();let Pe=Mr(ie,{data:h,attributes:ve,reading:b,t:s,actions:pe,cancel:ye,submit:(Me,ke,je,We)=>Ii(a,ke,async()=>{if(!(z||E||!T()||!ke.isConnected)){if(!I()||t.profiles_entity!==Y||i.states?.[Y]?.state!==ge){M(We,s("Profils modifiés ailleurs. Annule puis rouvre les profils.","Profiles changed elsewhere. Cancel and reopen profiles."));return}z=je.disabled=!0,pe&&(pe.disabled=!0);try{await i.callService("input_text","set_value",{entity_id:Y,value:Me}),E||ye()}catch{E||M(We,s("Enregistrement impossible. Vérifie l’assistant Texte et tes droits.","Cannot save. Check the text helper and permissions."))}finally{z=je.disabled=!1,pe&&(pe.disabled=!1)}}})});pe?ee.scrollTop=0:Pe.scrollIntoView({block:"nearest"})}function xe(Y){if(!R()||z||C)return;S=Y?"slot":"copy",j=void 0,D.toggleAttribute("data-editing",!!Y),ie.replaceChildren();let ge=i.states?.[t.climate_entity]?.attributes,ve={unit:d,min:ge?.min_temp??(d==="°F"?45:10),max:ge?.max_temp??(d==="°F"?95:35),step:ge?.target_temp_step>0?Number(ge.target_temp_step):d==="°F"?1:.5,current:ge?.temperature},Pe=Er(ie,{week:v.week,day:_,row:Y,dayNames:l,t:s,reading:b,temp:f,bounds:ve,zone:c,actions:pe,preview:Me=>H(Re.map(ke=>rt(Me[ke]))),cancel:ye,submit:(Me,ke,je,We)=>Ii(a,ke,async()=>{if(z||E||!R()||!ke.isConnected)return;let Te=Zt=>{z=je.disabled=Zt,pe&&(pe.disabled=Zt)};Te(!0);let Ue=()=>!E&&R()&&Rt(i.states?.[r])&&ke.isConnected;try{let Zt=await ur(i,r,v.source,Me,Ue);if(!Ue())return;if(Zt.conflict){A=!0,a.onWeekConflict?.(),M(We,s("Planning modifié ailleurs. Annule pour charger la dernière version.","Schedule changed elsewhere. Cancel to load the latest version."));return}ue(Zt),A=!1,a.onWeekChange?.(w),S=!1,B()}catch{E||M(We,s("Enregistrement impossible. Vérifie le planning et tes droits.","Could not save. Check the schedule and your permissions."))}finally{Te(!1)}})});pe?ee.scrollTop=Math.max(0,ee.scrollHeight-Math.max(ee.clientHeight,ie.offsetHeight)):Pe.scrollIntoView({block:"nearest"})}function me(){E||(document.hidden||B(),p=setTimeout(me,6e4-Date.now()%6e4+25))}function Se(){document.hidden||(B(),re())}return document.addEventListener("visibilitychange",Se),me(),re(),{rawConfig:n,lang:o,zone:c,unit:d,user:i.user,update(Y,ge){let ve=i.states?.[r];if(i=Y,t=ge,S&&(S==="profiles"?!T():!R())&&(S=!1,j=void 0,L))return a.closeSchedule();B(),ve!==i.states?.[r]&&re()},dispose(){E=!0,le.dispose(),clearTimeout(p),document.removeEventListener("visibilitychange",Se)}}}function Nr(e,t,n,i=t){let a=On.get(e),r=Lr(n);!a||a.rawConfig!==i||a.lang!==r||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin?(a?.dispose(),On.set(e,zl(e,t,i,n))):a.update(n,t)}function Pr(e){On.get(e)?.dispose(),On.delete(e)}var jr=`${ji}
${Mn}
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
`;var Wn=new WeakMap,Xi={...Wt,avance_h:["Avance","Lead time"],gap:["Hors plage","Outside schedule"],custom:["Autre","Other"]},Al=["tune-variant","calendar-week","thermometer"],Tr=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function $e(e,t,n){let i=u("span",t,e);return M(i,n),i}function Dt(e,t,n,i,a){let r=u("button",t,e);return i&&r.setAttribute("aria-label",i),r.dataset.key=n,r.onclick=a,r}function Sl(e,t,n,i){let a=e.host,r=Tr(i),o=(H,k)=>r?k:H,s=i.config?.time_zone,l=i.config?.unit_system?.temperature||"°C",c=Vi[r],d=Oe(i,2).format,g=H=>Number.isFinite(H)?d(H)+"°":"—",f=H=>Object.hasOwn(Xi,H)?Xi[H][r]:"—",m=[o("Consignes","Setpoints"),o("Plannings","Schedules"),o("Profils","Profiles")],h=0,b,x=-1,v="home",w,_=new Map,S=0,z=!1,E=!1,C,p=u("style");M(p,jr);let P=u("ha-card","heating");e.replaceChildren(p,P);let y=u("div","header",P);u("span","icon",y).append(U(t.icon||"mdi:radiator"));let A=u("div","title",y),L=u("div","name",A),N=u("div","caption",A),F=u("div","tabs",y),W=m.map((H,k)=>{let T=Dt(F,"tab","tab"+k,H,()=>{let R=k===1&&h!==k;h=k,R&&!z?pe():ie()});return T.append(U("mdi:"+Al[k])),$e(T,"",H),T}),de=Gi(P,o,()=>pe(!0)),K=u("div","body",P),$=Hi(),q=H=>i.states?.[H],Q=H=>H.name||q(H.entity)?.attributes?.friendly_name||H.entity,te=()=>a.preview||a.editMode;function ee(H){let k=q(H.entity),T=pt(k)?k.attributes:{},R=l==="°C"?qt(q(H.profiles_entity)?.state):null,I=Se=>Se==="avance_h"?zr(R):l==="°C"?Ln(R,H,Se):void 0,J=pt(q(H.schedule_entity))&&_.get(H.schedule_entity),B=k?.state!=="off"&&["heating","preheating"].includes(T.hvac_action),{source:re,profile:ye,name:ce,pending:xe}=qn(H,i.states),me=(re==="schedule"||re==="pending")&&Object.hasOwn(Wt,ye)?f(ye):Object.hasOwn(yt,re)?yt[re][r]:"—";return{item:H,climate:k,attrs:T,week:J,value:I,hasProfiles:!!R,heating:B,source:re,profile:ye,pending:xe,origin:ce||me,name:Q(H)}}function he(H,k,T=!1,R){if(w||(T?te()||!H.hasProfiles:!pt(q(H.item.schedule_entity))))return;let I=H.item.schedule_entity,J=!1;w=jn(e,{...H.item,pin:t.pin},i,H.name,H.name+" · "+m[T?2:1],{focus:{day:k,profiles:T,slot:R},onConflict:()=>{J=!0},onWeekChange:B=>{E||(J=!1,_.set(I,B),z?pe():ie())},onClose:()=>{w=void 0,J&&!E&&!z&&(_.delete(I),pe(!0))}})}function se(H,k){let T=u("span","identity",H);u("span","disc",T).append(U(k.item.icon||"mdi:radiator")),$e(T,"",k.name)}function ne(H,k){let T=k?.data?.target;return Number.isFinite(T)?T:Object.hasOwn(at,T)?H.value(T):void 0}function O(H,k,T,R,I){let J=u("span","track",H);if(!k.week){M(J,z&&k.item.schedule_entity?"…":"—");return}let B=[],re=h===1&&!te()&&It(i,k.item.schedule_entity)?ye=>he(k,T,!1,ye):null;for(let ye of k.week[T]){let{start:ce,end:xe,block:me}=ye,Se=$n(me);I.add(Se);let Y=ne(k,me),ge=Ui(J,ye,Se,f(Se)+(Y!=null?" "+g(Y):""),re);B.push(ge.title),h===1&&xe-ce>=3*3600&&Y!=null&&$e(ge,"temperature",g(Y))}J.setAttribute("aria-label",B.join(", ")),J.setAttribute("role","img"),T===R.day&&Ki(J,R.time)}function G(H,k,T){let R=u("div","row current headings",K);$e(R,"",o("Pièce","Room")),$e(R,"number",o("Mesure","Measured")),$e(R,"number",o("Consigne","Target")),$e(R,"reason",o("Origine","Source")),R.append($.axis),$.update(k.time),H.forEach((I,J)=>{let B=Dt(K,"row current","room"+J,null,()=>{!te()&&B.isConnected&&ze(i,a,I.item.entity,{action:"more-info"},B)});B.disabled=te()||!I.climate,B.disabled||B.setAttribute("aria-haspopup","dialog"),se(B,I);let re=$e(B,"number measured",g(I.attrs.current_temperature)),ye=Z(I.attrs.current_humidity);ye!=null&&ye>=0&&ye<=100&&($e(re,"humidity",d(ye)+" %").title=o("Humidité relative","Relative humidity"));let ce=$e(B,"number target",I.climate?.state==="off"?o("Arrêt","Off"):g(I.attrs.temperature));if(I.heating){let Y=u("span","flame",ce);Y.setAttribute("role","img"),Y.setAttribute("aria-label",o("En chauffe","Heating")),Y.append(U("mdi:fire"))}let xe=u("span","reason",B),me=u("span","badge",xe);Ji(me,I.origin,I.pending,o),me.dataset.source=I.source||"",me.dataset.tone=I.profile||"";let Se=I.week?ne(I,Nn(I.week,k).active.block):void 0;if(Se!=null&&(I.climate?.state==="off"||Se!==I.attrs.temperature)&&$e(xe,"caption",o("Prévu · ","Plan · ")+g(Se)),O(B,I,k.day,k,T),B.disabled||B.append(U("mdi:chevron-right")),!B.disabled&&I.source==="manual"&&I.item.resume_action){let Y=o("Reprendre Auto","Resume auto"),ge=u("div","manual-actions",K),ve=Dt(ge,"resume","resume"+J,Y+" · "+I.name,()=>{!te()&&ve.isConnected&&qn(I.item,i.states).source==="manual"&&ze(i,a,I.item.entity,I.item.resume_action,ve)});ve.append(U("mdi:restore")),$e(ve,"",Y)}})}function D(H,k,T,R,I,J){let B=u("select",k,H);B.dataset.key=k,B.setAttribute("aria-label",T);for(let[re,ye]of R){let ce=u("option","",B);ce.value=re,M(ce,ye)}B.value=String(I),B.onchange=()=>{J(B.value),ie()}}function le(H,k,T){let R=u("div","tools",K),I=o("Toutes les pièces","All rooms");D(R,"room-picker",o("Pièce","Room"),[[-1,I],...H.map((ce,xe)=>[xe,ce.name])],x,ce=>{x=Number(ce)});let J=b??k.day,B=H[x];if(B)$e(R,"name",o("Semaine","Week"));else{let ce=u("div","days",R);c.forEach((xe,me)=>{let Se=Dt(ce,"","day"+me,xe,()=>{b=me,ie()});M(Se,xe.slice(0,3)),Se.setAttribute("aria-pressed",String(J===me))})}let re=u("div","row program headings",K);$e(re,"",B?o("Jour","Day"):c[J]),re.append($.axis),$.update(B||J===k.day?k.time:null);function ye(ce,xe){let me=Dt(K,"row program","line"+xe,ce.name+" · "+c[xe],()=>he(ce,xe));me.dataset.key+="-"+ce.item.entity,me.disabled=!pt(q(ce.item.schedule_entity)),me.setAttribute("aria-haspopup","dialog"),B?$e(me,"name",c[xe]):se(me,ce),O(me,ce,xe,k,T),me.disabled||me.append(U("mdi:chevron-right"))}B?c.forEach((ce,xe)=>ye(B,xe)):H.forEach(ce=>ye(ce,J))}function be(H,k){let T=Fn.map(J=>[J,f(J)]);D(K,"profile-picker",o("Profil","Profile"),T,v,J=>{v=J});let R=u("div","row matrix headings",K);$e(R,"",o("Pièce","Room"));let I=J=>"number"+(J===v?"":" other");for(let J of Fn){let B=u("span",I(J),R);B.dataset.tone=J,$e(B,"profile-label",f(J)).prepend(U("mdi:"+Tt[J]))}H.forEach((J,B)=>{let re=Dt(K,"row matrix","profiles"+B,null,()=>he(J,k.day,!0));re.disabled=te()||!J.hasProfiles,re.disabled||re.setAttribute("aria-haspopup","dialog"),se(re,J);for(let ye of Fn){let ce=J.value(ye),xe=$e(re,I(ye),ye==="avance_h"&&ce!=null?d(ce)+" h":g(ce));Number.isFinite(ce)&&(xe.dataset.tone=ye),xe.setAttribute("aria-label",f(ye)+" "+xe.textContent)}re.disabled||re.append(U("mdi:chevron-right"))})}function ie(){let H=e.activeElement?.dataset.key,k=Ft(s),T=t.items.map(ee);typeof i.themes?.darkMode=="boolean"&&(P.style.colorScheme=i.themes.darkMode?"dark":"light"),M(L,t.name||o("Chauffage","Heating"));let R=T.filter(B=>B.heating).length;M(N,T.length?o(`${R} pièce${R>1?"s":""} en chauffe sur ${T.length}`,`${R} of ${T.length} ${T.length===1?"room":"rooms"} heating`):"");let I=h===1&&T[x]?[T[x]]:T;if(de.hidden=z||h===2||!I.some(B=>!B.week&&pt(q(B.item.schedule_entity))),W.forEach((B,re)=>B.setAttribute("aria-pressed",String(h===re))),K.replaceChildren(),!T.length)return M(u("div","empty",K),o("Ajoutez une pièce dans Contenu.","Add a room under Content."));let J=new Set;if([G,le,be][h](T,k,J),J.size){let B=u("div",h?"legend":"legend today",K);for(let re of Object.keys(Xi))if(J.has(re)){let ye=u("span","",B);u("span","dot",ye).dataset.tone=re,$e(ye,"",f(re))}}H&&!e.activeElement&&Array.from(K.querySelectorAll("[data-key]")).find(B=>B.dataset.key===H)?.focus({preventScroll:!0})}async function pe(H=!1){let k=++S,T=[...new Set(t.items.map(I=>I.schedule_entity).filter(I=>pt(q(I))&&(!H||!_.has(I))))];if(z=T.length>0,!z&&!H&&_.clear(),ie(),!z)return;let R=await Ar(i,T);E||k!==S||(_=H?new Map([..._,...R]):R,z=!1,ie())}function ue(){E||(document.hidden||ie(),C=setTimeout(ue,6e4-Date.now()%6e4+25))}function _e(){document.hidden||pe()}return document.addEventListener("visibilitychange",_e),pe(),C=setTimeout(ue,6e4-Date.now()%6e4+25),{rawConfig:n,lang:r,zone:s,unit:l,user:i.user,locale:i.locale,update(H,k){let T=k.items.some((R,I)=>R.schedule_entity!==t.items[I]?.schedule_entity||R.schedule_entity&&q(R.schedule_entity)!==H.states?.[R.schedule_entity]);i=H,t=k,w?.update(i),T?pe():ie()},dispose(){E=!0,$.dispose(),w?.close(),clearTimeout(C),document.removeEventListener("visibilitychange",_e)}}}function qr(e,t,n,i=t){let a=Wn.get(e);!a||a.rawConfig!==i||a.lang!==Tr(n)||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin||a.locale?.number_format!==n.locale?.number_format?(a?.dispose(),Wn.set(e,Sl(e,t,i,n))):a.update(n,t)}function Fr(e){Wn.get(e)?.dispose(),Wn.delete(e)}var Or=Nt+`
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
`;var Rn=new WeakMap,Cl=1,El=2,Ml=4,Ll=8,Nl=new Set(["unavailable","unknown"]),Yi={open_cover:{direction:"opening",state:"open",end:100,feature:Cl},close_cover:{direction:"closing",state:"closed",end:0,feature:El}};function Pl(e){let t=e?.state??"unavailable",n=!!e&&!Nl.has(t),i=e?.attributes,a=Z(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,o=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:o,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(o&Ml)}}function Zi(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var jl={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function Tl(e){let t=u("div","illustrated-cover",e),n=u("div","window-frame",t),i=u("div","window-glass",n);i.setAttribute("aria-hidden","true"),u("span","window-bar",i),u("span","window-slats",i);let a=u("div","scale window-scale",n),r=u("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o)),r.setAttribute("aria-valuetext",s)}}}function ql(e,t,n){let i=e.host,a=t.entity,r=Ce(n),o=u("style");o.textContent=Or;let s=u("ha-card","cover");e.replaceChildren(o,s);let l=u("div","heading-row",s),c=u("button","heading",l),d=u("span","icon-box",c),g=U("mdi:window-shutter");u("span","icon",d).append(g);let f=En(l,d,i,t.mode_badge?.tap_action),m=u("span","words",c),h=u("span","name",m),b=u("span","subtitle",m),x=t.variant==="illustrated"?Tl(s):null;s.toggleAttribute("data-illustrated",!!x);let v=u("div","controls",s),w=u("button","step",v);w.append(U("mdi:chevron-down"));let _=u("button","position",v),S=u("span","setpoint",_),z=u("span","reading",S),E=u("span","unit",S),C=U("mdi:stop");C.classList.add("stop"),_.append(C);let p=u("button","step",v);p.append(U("mdi:chevron-up"));let P=x??Ye(s),{scale:y,input:j}=P;P.setBounds(0,100,1);let A,L,N,F,W,de,K;function $(){let se=K??W?.position??L.position,ne=se!=null?`${se} %`:jl[L.state]?.[N?0:1]??"—";if(M(z,se??ne),M(E,se==null?"":"%"),S.toggleAttribute("data-text",se==null),s.toggleAttribute("data-open",se>0||L.moving||L.state==="open"),s.toggleAttribute("data-moving",L.moving),s.toggleAttribute("data-ruler",L.positionControl),x){let G=se??(L.state==="open"?100:L.state==="closed"?0:null);x.frame.toggleAttribute("data-position-known",G!=null),x.frame.style.setProperty("--opening",`${G??100}%`)}p.disabled=!!W||!Zi(L,Yi.open_cover),w.disabled=!!W||!Zi(L,Yi.close_cover);let O=L.moving&&!!(L.features&Ll);C.hidden=!O,_.disabled=!O||W?.service==="stop_cover",_.setAttribute("aria-label",O?`${N?"Arrêter":"Stop"} · ${ne}`:ne),y.hidden=!L.positionControl,j.disabled=y.hidden||!!W,y.hidden||P.paint(se,ne,K!=null)}function q(){clearTimeout(de),W=void 0}function Q(se,ne,O){K=void 0,ze(A,i,a,{action:"perform-action",perform_action:`cover.${se}`,target:{entity_id:a},...O==null?{}:{data:{position:O}}},ne)!==!1&&(q(),W={service:se,position:O,before:L},de=setTimeout(()=>{q(),$()},5e3)),$()}function te(se,ne){let O=Yi[se];W||!Zi(L,O)||(L.features&O.feature?Q(se,ne):Q("set_cover_position",ne,O.end))}w.addEventListener("click",()=>te("close_cover",w)),p.addEventListener("click",()=>te("open_cover",p)),_.addEventListener("click",()=>{_.disabled||Q("stop_cover",_)}),j.addEventListener("input",()=>{j.disabled||!Number.isInteger(j.valueAsNumber)||(K=j.valueAsNumber,$())}),j.addEventListener("change",()=>{let se=j.valueAsNumber;!j.disabled&&Number.isInteger(se)&&se>=0&&se<=100&&(se!==L.position||L.moving)?Q("set_cover_position",j,se):ee()});function ee(){K=void 0,$()}j.addEventListener("blur",ee),j.addEventListener("pointercancel",ee);function he(se,ne){A=se;let O=A.states?.[a];if(L=Pl(O),L.positionControl||(K=void 0),W){let{service:D,before:le}=W;(!L.available||L.features!==le.features||L.state!==le.state||D!=="stop_cover"&&L.position!==le.position)&&q()}N=(A.locale?.language||A.language||"").startsWith("fr");let G=String(ne.name||O?.attributes?.friendly_name||a||(N?"Volet":"Cover"));M(h,G),M(b,ne.subtitle),b.hidden=!ne.subtitle,c.disabled=!a,c.setAttribute("aria-label",[G,ne.subtitle].filter(Boolean).join(" · ")),fe(c,A,i,a,{...ne,tap_action:ne.tap_action??{action:"more-info"}}),j.setAttribute("aria-label",`Position · ${G}`),w.setAttribute("aria-label",N?"Fermer":"Close"),p.setAttribute("aria-label",N?"Ouvrir":"Open"),typeof A.themes?.darkMode=="boolean"&&(s.style.colorScheme=A.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",oe(ne.color,"")),g.style.color=oe(ne.icon_color,""),g.icon=ne.icon||O?.attributes?.icon||(L.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),f(A,ne,N),F?.remove(),F=Ee(A,ne,r),F&&d.append(F),Fe(s,A,ne,r),$()}return{rawConfig:n,variant:t.variant,card:s,update:he,dispose:q}}function Ir(e,t,n,i=t){let a=Rn.get(e);(!a||a.rawConfig!==i||a.variant!==t.variant||a.card.parentNode!==e)&&(a?.dispose(),a=ql(e,t,i),Rn.set(e,a)),a.update(n,t)}function $r(e){Rn.get(e)?.dispose(),Rn.delete(e)}var Wr=Nt+`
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
`;var Bn=new WeakMap,ea={action:"more-info"},Fl={tap_action:{action:"toggle"},hold_action:ea},Rr=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],Dn=e=>!!e&&!["unknown","unavailable"].includes(e.state),Qi=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function Dr(e){let t=u("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,o)=>{t.disabled=!Dn(r),t.setAttribute("aria-label",o),t.setAttribute("aria-checked",String(r?.state==="on")),fe(t,n,i,a,Fl)}}function Ol(e,t,n){let i=u("section","light",e),a=u("div","device-row",i),r=u("button","heading",a),o=U("mdi:lightbulb-outline");u("span","icon",r).append(o);let s=u("span","name",r),l=u("div","palette",a),c=Dr(a);l.setAttribute("role","group");let d,g,f=Qi(Rr[2][2]);function m(x,v){!Dn(g)||!wt(g)||ze(d,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:x}},v)}let h=Rr.map(([x,v,w])=>{let _=u("button","swatch",l),S=Qi(w);return _.style.setProperty("--swatch",S),_.addEventListener("click",()=>m(w,_)),{button:_,hex:S,fr:x,en:v}}),b=u("input","color-picker",u("label","swatch custom-color",l));return b.type="color",b.value=f,b.addEventListener("change",()=>{let x=b.value.slice(1).match(/../g).map(v=>Number.parseInt(v,16));m(x,b),b.value=f}),(x,v)=>{d=x;let w=g;g=d.states?.[n];let _=v?"Lumière":"Light",S=_t(g),z=S&&Qi(S);g!==w&&z&&(f=z,b.value=z);let E=g?.state==="on";i.style.setProperty("--tone",E?z||"var(--yellow-color,#d89a43)":"var(--quiet)"),o.icon=E?"mdi:lightbulb-on":"mdi:lightbulb-outline",M(s,_),fe(r,d,t,n,{tap_action:ea}),c(d,t,n,g,_),l.hidden=!wt(g),l.setAttribute("aria-label",v?"Couleurs de la lumière":"Light colors");for(let{button:C,hex:p,fr:P,en:y}of h)C.disabled=!Dn(g),C.setAttribute("aria-label",v?P:y),C.setAttribute("aria-pressed",String(z===p));b.disabled=!Dn(g),b.setAttribute("aria-label",v?"Choisir une autre couleur":"Choose another color")}}function Il(e,t){let n=e.host,i=t.entity,a=Ce(t),r=u("style");r.textContent=Wr;let o=u("ha-card","humidifier");e.replaceChildren(r,o);let s=u("div","device-row",o),l=u("button","heading",s),c=u("span","icon-box",l),d=U("mdi:air-humidifier");u("span","icon",c).append(d);let g=u("span","name",l),f=Dr(s),m=u("output","setpoint",o),h=u("span","",m);M(u("span","unit",m),"%");let b=Ye(o),{scale:x,input:v}=b,w=u("div","bounds",o);w.setAttribute("aria-hidden","true");let _=u("span","",w),S=u("span","",w),z=t.light_entity&&Ol(o,n,t.light_entity),E,C,p,P,y,j,A,L=K=>`${j(K)} %`;function N(){let K=p??P??C?.value;m.hidden=K==null,K!=null&&M(h,j(K));let $=!!C&&C.min<C.max;x.hidden=w.hidden=!$,v.disabled=!$||P!=null,$&&(M(_,L(C.min)),M(S,L(C.max)),b.paint(K,L(K),p!=null))}function F(){clearTimeout(y),P=void 0}v.addEventListener("input",()=>{v.disabled||!Number.isFinite(v.valueAsNumber)||(p=v.valueAsNumber,N())}),v.addEventListener("change",()=>{let K=v.valueAsNumber;p=void 0,!v.disabled&&Number.isFinite(K)&&K!==C.value&&K>=C.min&&K<=C.max&&ze(E,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:K}},v)!==!1&&(P=K,y=setTimeout(()=>{F(),N()},5e3)),N()});let W=()=>{p=void 0,N()};v.addEventListener("blur",W),v.addEventListener("pointercancel",W);function de(K){E=K;let $=E.states?.[i],Q=(E.locale?.language||E.language||"en").startsWith("fr");j=Oe(E,2).format;let te=t.name||$?.attributes?.friendly_name||i||(Q?"Humidificateur":"Humidifier");M(g,te),l.disabled=!i,fe(l,E,n,i,{...t,tap_action:t.tap_action??ea}),f(E,n,i,$,te);let ee=Q?"Consigne d’humidité":"Target humidity";m.setAttribute("aria-label",ee),v.setAttribute("aria-label",ee),d.icon=t.icon||$?.attributes?.icon||($?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),o.toggleAttribute("data-on",$?.state==="on"),typeof E.themes?.darkMode=="boolean"&&(o.style.colorScheme=E.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",oe(t.color,"")),d.style.color=oe(t.icon_color,"");let he=C;C=Mi($),!C||he?.min!==C.min||he?.max!==C.max||he?.step!==C.step?(p=void 0,F(),C&&b.setBounds(C.min,C.max,C.step)):he.value!==C.value&&F(),z?.(E,Q),A?.remove(),A=Ee(E,t,a),A&&c.append(A),Fe(o,E,t,a),N()}return{config:t,card:o,update:de,dispose:F}}function Br(e,t,n){let i=Bn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Il(e,t),Bn.set(e,i)),i.update(n)}function Vr(e){Bn.get(e)?.dispose(),Bn.delete(e)}var Bt=`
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
`;function Vt(e,t,n){if(!t.length)return[];let i=u("div","reading-sections",e);return t.map(a=>{let r=u(a.collapsible?"details":"section","reading-section",i),o=a.layout==="tile"&&!a.collapsible&&!!a.name;r.classList.toggle("section-tile",o),r.classList.toggle("section-inline",a.layout==="inline");let s=u(a.collapsible?"summary":"h3","section-title",r),l=u("span","section-caption",s);if(a.icon){let f=u("span","section-icon",l);f.append(U(a.icon)),r.style.setProperty("--section-tone",oe(a.color,"var(--quiet)")),r.classList.add("with-icon"),o&&r.prepend(f)}let c=u("span",null,l);a.collapsible?(s.classList.add("section-summary"),s.append(U("mdi:chevron-right"))):s.hidden=!a.name;let d=u("div","section-items",r),g=a.items.map(f=>{let m=u(f.tap_action||f.entity&&n?"button":"div","section-reading",d),h=u("span","reading-dot",m);h.setAttribute("aria-hidden","true");let b=u("span","reading-name",m),x=u("span","reading-state",m);return f.tap_action&&!f.entity&&(m.classList.add("reading-action"),m.append(U("mdi:chevron-right"))),{row:m,dot:h,name:b,value:x}});return{title:c,rows:g,defaultAction:n,tile:o}})}function $l(e,t){if(t.state!=null)return t.state;if(!t.entity)return"";let n=e.states[t.entity],i=t.attribute?n?.attributes[t.attribute]:n?.state;if(i==null||["unknown","unavailable"].includes(i))return"—";let a=Ne(e,t.entity,t.attribute);return!a.numeric||t.unit==null?a.text:[a.value,t.unit].filter(Boolean).join(" ")}function Ht(e,t,n,i){e.forEach(({title:a,rows:r,defaultAction:o,tile:s},l)=>{let c=t.sections[l];M(a,c.name),r.forEach(({row:d,dot:g,name:f,value:m},h)=>{let b=c.items[h],x=n.states[b.entity],v=b.name??(b.state==null?x?.attributes.friendly_name??b.entity:""),w=$l(n,b);M(f,v),f.hidden=s||!v,M(m,w),m.hidden=w==null||w==="",s&&d.localName==="button"&&d.setAttribute("aria-label",[v||c.name,w].filter(Boolean).join(" · ")),g.hidden=!b.color,b.color&&d.style.setProperty("--reading-tone",oe(b.color,"var(--quiet)")),b.tap_action?fe(d,n,i,b.entity,b):b.entity&&o&&fe(d,n,i,b.entity,{...b,tap_action:o})})})}var Hr=Bt+`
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
`;function Ze(e,t,n){let i=document.createElementNS("http://www.w3.org/2000/svg",t);for(let[a,r]of Object.entries(n))i.setAttribute(a,r);return e.append(i),i}function Kr(e,t){let n=Ze(e,"svg",{class:"reel",viewBox:"0 0 100 100","aria-hidden":!0,focusable:!1}),i=Ze(n,"defs",{});function a(w,_,S=!1){let z="ams-"+t+"-"+w,E=Ze(i,"linearGradient",{id:z,x2:S?0:1,y2:S?1:0});for(let[C,p,P=1]of _)Ze(E,"stop",{offset:C,"stop-color":p,"stop-opacity":P});return"url(#"+z+")"}let r=a("rim",[[0,"#9398a3"],[.22,"#f8f9fc"],[.6,"#e1e3e9"],[1,"#a5a9b5"]]),o=a("face",[[0,"#fafbff"],[.48,"#d7dae3"],[1,"#b8bdca"]],!0),s=a("shade",[[0,"#0a0c1a",.35],[.13,"white",.08],[.26,"white",.38],[.41,"white",0],[.74,"#121426",.1],[1,"#111324",.48]],!0),l=Ze(i,"pattern",{id:"ams-turns-"+t,width:2.7,height:100,patternUnits:"userSpaceOnUse"});Ze(l,"path",{d:"M1 0V100",stroke:"white","stroke-opacity":.32,"stroke-width":.7}),Ze(l,"path",{d:"M2 0V100",stroke:"black","stroke-opacity":.12,"stroke-width":.6});let c=Ze(n,"g",{transform:"rotate(6 50 50)"}),d=(w,_,S,z)=>Ze(c,"ellipse",{cx:w,cy:49,rx:_,ry:S,fill:z});d(25,17,42,r),d(28,16,41,o);let g=14,f=38,m=w=>`M29 ${49-w}H72V${49+w}H29A${w*.38} ${w} 0 0 1 29 ${49-w}Z`;Ze(c,"path",{d:m(g),fill:r});let h=Ze(c,"g",{class:"winding"}),b=["currentColor","url(#ams-turns-"+t+")",s].map(w=>Ze(h,"path",{fill:w}));Ze(c,"path",{class:"unknown-winding",d:"M36 35V63H53V35Z",fill:"currentColor"}),d(71,18,42,r),d(75,17,41,o);for(let w of[29,33,37]){let _=d(75,w*.395,w,"none");_.setAttribute("stroke","#9096a8"),_.setAttribute("stroke-width","1.2"),_.setAttribute("stroke-dasharray","1.3 2.8"),_.setAttribute("opacity",".55")}d(75,8.5,20,r),d(75.5,7.2,17.5,"#737986"),d(77,5.7,16,s);let x,v;return({percent:w,color:_})=>{if(_!==v&&(n.style.color=_||"var(--quiet)",v=_),w!==x&&(x=w,h.setAttribute("visibility",w>0?"visible":"hidden"),w>0)){let S=Math.sqrt(g**2+(f**2-g**2)*w/100),z=m(S);for(let E of b)E.setAttribute("d",z)}}}var ta=new WeakMap,Ur=new WeakMap,Wl=new Set(["pause","resume","stop"]),Jr=Object.freeze({}),Qr=new Set(["unknown","unavailable","offline"]),Gr={running:["Impression","Printing"],pause:["En pause","Paused"],prepare:["Préparation","Preparing"],slicing:["Tranchage","Slicing"],init:["Initialisation","Starting"],idle:["Au repos","Idle"],finish:["Terminée","Complete"],failed:["Échec","Failed"],canceled:["Arrêtée","Stopped"],offline:["Hors ligne","Offline"],unavailable:["Indisponible","Unavailable"],unknown:["Inconnu","Unknown"]},na={printing:"running",paused:"pause",preparing:"prepare",completed:"finish",finished:"finish",cancelled:"canceled",stopped:"canceled",error:"failed"},Rl=[["nozzle_entity","Buse","Nozzle","nozzle_target_entity","mdi:printer-3d-nozzle-outline"],["bed_entity","Plateau","Bed","bed_target_entity","mdi:radiator"],["chamber_entity","Enceinte","Chamber","chamber_target_entity","mdi:cube-outline"]],Dl=[["finish","Fin","Finished"],["duration","Durée","Duration"],["weight","Filament prévu","Planned filament"]],ia=new Set(["running","prepare","slicing","init","pause"]),Xr=/^(?:unknown|unavailable|empty|none|\?)$/i,Bl={s:1/60,min:1,h:60,d:1440},Vn={action:"more-info"},Vl={tap_action:Vn},Hl={action:"toggle"},Kt=e=>!!e&&!Qr.has(e.state),rn=e=>!!e&&e!=="none"&&e.action!=="none";function Je(e,t=""){return u("button",("entity-info "+t).trim(),e)}function on(e,t){let n=e?.[t];if(n?.platform!=="bambu_lab"||!n.device_id)return Jr;let i=Ur.get(e);if(!i){i=new Map;for(let[a,r]of Object.entries(e)){let{device_id:o,platform:s,translation_key:l}=r;if(!o||s!=="bambu_lab")continue;let c=a.startsWith("button.")&&Wl.has(l),d=a.startsWith("image.")&&l==="cover_image";!c&&!d||(i.has(o)||i.set(o,{}),i.get(o)[l]??=a)}Ur.set(e,i)}return i.get(n.device_id)??Jr}function aa(e,t){let n=Z(e?.state),i=Bl[e?.attributes?.unit_of_measurement??"min"];return n===null||n<0||!Number.isFinite(i)?null:eo(Math.round(n*i),t)}function eo(e,t){let n=Math.floor(e/60),i=new Intl.NumberFormat(t),a=e%60;return[n&&i.format(n)+" h",(a||!n)&&i.format(a)+" min"].filter(Boolean).join(" ")}function to(e,t,n){let i=e?.state;if(/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(i))return i;let a=Date.parse(i);if(!Number.isFinite(a))return null;let r=t.locale?.time_zone==="local"?void 0:t.config?.time_zone,o=t.locale?.time_format,s=o==="12"?!0:o==="24"?!1:void 0;return new Intl.DateTimeFormat(n,{hour:s===!1?"2-digit":"numeric",minute:"2-digit",timeZone:r,hour12:s}).format(a)}function Yr(e){let t=e?.state;return/^\d{4}-\d{2}-\d{2}[T ]/.test(t)?Date.parse(t):NaN}function Kl(e){let t=String(e??"").trim(),n=t.split(/_\d+(?:[.,]\d+)?-\d+(?:[.,]\d+)?mm_/i);if(n.length!==2)return t;let[i,a]=n.map(o=>o.replaceAll("_"," ").trim()),r=a.split(" ")[0];return r&&i.toLowerCase().startsWith(r.toLowerCase()+" ")?a.replace(" - "," · "):t}function Ul(e){let t=e?.attributes;if(!Kt(e))return{kind:"unavailable"};if(t?.empty===!0||e.state.toLowerCase()==="empty")return{kind:"empty"};let n=t?.color,i=/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(n)&&!(n.length===9&&n.endsWith("00"))?n.slice(0,7):null,a=[t?.name,e.state,t?.type].find(f=>typeof f=="string"&&f.trim()&&!Xr.test(f.trim()))?.trim()??"?",r=typeof t?.color_name=="string"?t.color_name.trim():"",o=t?.unknown===!0?"?":r&&!Xr.test(r)&&!a.toLowerCase().includes(r.toLowerCase())?a+" · "+r:a,s=Z(t?.remain),l=t?.remain_enabled!==!1&&s!==null&&s>=0&&s<=100?s:null,c=Z(t?.remaining_weight_g),d=Z(t?.tray_weight),g=c!==null&&c>=0?c:l!==null&&d>0?d*(l/100):null;return{kind:"spool",material:o,color:i,active:t?.active===!0,percent:l,weight:g}}function Jl(e){let t=u("span","device-icon",e),n=U("mdi:printer-3d");t.append(n);let i=Je(t,"model-preview"),a=u("img","",i);a.alt="",a.decoding="async",a.referrerPolicy="no-referrer";let r;function o(s){i.hidden=!s,n.hidden=s}return o(!1),a.addEventListener("load",()=>o(!!r)),a.addEventListener("error",()=>o(!1)),{icon:n,update(s,l,c,d){let g=Kt(s)?ft(s.attributes?.entity_picture):null,f=g?new URL(g):null;f?.origin===location.origin&&f.pathname.startsWith("/api/image_proxy/")&&f.searchParams.set("state",s.state);let m=f?.href;r!==m&&(r=m,o(!1),r?a.src=r:a.removeAttribute("src"));let h=c?"Agrandir l’image du modèle":"Enlarge model image";i.title!==h&&(i.title=h,i.setAttribute("aria-label",h)),d(i,l)}}}function Gl(e,t,n){let i=u("div","camera-frame",t),a=u("button","camera",i),r=u("img","",a);r.alt="",r.decoding="async",r.referrerPolicy="no-referrer";let o=u("span","camera-empty",a);o.append(U("mdi:video-off-outline"));let s=u("span","",o),l=u("div","camera-tools",i),c=u("span","camera-zoom",l);c.setAttribute("aria-hidden","true"),c.append(U("mdi:arrow-expand"));let d=u("span","",c),g,f,m,h,b=!1,x=!1;function v(){M(s,!g||b?h?"Caméra indisponible":"Camera unavailable":h?"Chargement de la caméra…":"Loading camera…")}function w(){if(!g||!x||document.visibilityState==="hidden")return;let z=new URL(g);z.pathname.startsWith("/api/camera_proxy/")&&z.origin===location.origin&&z.searchParams.set("_",Date.now()),r.src=z.href}function _(){clearInterval(f),f=void 0}function S(){_(),w(),x&&g&&n.startsWith("camera.")&&(f=setInterval(w,1e4))}return r.addEventListener("load",()=>{r.hidden=!1,o.hidden=!0}),r.addEventListener("error",()=>{b=!0,r.hidden=!0,o.hidden=!1,v()}),r.hidden=!0,{tools:l,connect(){m||x||(globalThis.IntersectionObserver?(m=new IntersectionObserver(([z])=>{!m||x===z.isIntersecting||(x=z.isIntersecting,S())}),m.observe(a)):(x=!0,S()))},disconnect(){m?.disconnect(),m=void 0,x=!1,_()},update(z,E){h=E;let C=z.states?.[n],p=Kt(C)?ft(C.attributes?.entity_picture):null;g!==p&&(g=p,b=!1,g||(r.removeAttribute("src"),r.hidden=!0,o.hidden=!1),S()),a.disabled=!C;let P=h?"Agrandir la caméra":"Enlarge camera";a.setAttribute("aria-label",P),M(d,h?"Agrandir":"Enlarge"),v(),fe(a,z,e,n,{tap_action:Vn})}}}function Xl(e,t,n){let i=u(n?"ha-card":"section","ams",e),a=u("header","ams-header",i);u("h3","",a).append(U(n?"mdi:record-circle-outline":"mdi:printer-3d-nozzle-outline"),"AMS");let o=Je(a,"humidity");n&&o.append(U("mdi:water-outline"));let s=u("span","",o),l=u("ul","spools",i);n&&l.style.setProperty("--trays",Math.min(4,t.length));let c=t.map((d,g)=>{let f=u("li","spool",l),m=Je(f,"spool-info"),h=u("span","spool-heading",m),b=n?null:u("span","swatch",h);b?.setAttribute("aria-hidden","true"),M(u("span","slot",h),`A${g+1}`);let x=n?Kr(h,g):null,v=u("strong","material",h),w=n?u("span","color-name",h):null,_=u("span","spool-amounts",m),S=u("strong","spool-percent",_),z=u("span","spool-weight",_);return{id:d,row:f,button:m,swatch:b,paintSpool:x,material:v,colorName:w,amounts:_,percent:S,weight:z}});return{humidity:o,humidityText:s,rows:c}}function Zr(e,t,n,i,a,r=!1){let o=u("div",r?"layer":"temperature",e),s=Je(o,"label");s.tabIndex=-1;let l=u("div","measure-value",o),c=t?Je(l,"measured"):u("span","measured",l),d=u("span","",c),g=u("small","",c),f=n?Je(l,r?"total":"target"):null,m=f?u("small","",f):null;return{group:o,id:t,targetId:n,fr:i,en:a,layer:r,label:s,measured:c,main:d,unit:g,target:f,targetValue:m}}function Yl(e,t){let n=t.variant==="combined",i=u("style");i.textContent=Hr;let a=u("div",n?"printer combined":"printer");e.replaceChildren(i,a);let r=u("ha-card","printer-header",a),o=u("header","device",r),s=u("h2","",o),l=u("span","",s),c=n?u("span","print-badge",s):null,d=Je(c??s,"status");d.setAttribute("aria-live","polite");let g=Je(o,"job"),f=Jl(r),m=n?u("progress","progress",r):null;m&&(m.max=100);let h=u("div","summary-values",r),b=Je(c??h,"completion"),x=u("span","label",b),v=u("strong","",b),w=u("span","",v);M(u("small","",v)," %");let _=u("div","schedule",h),S=Je(_,"remaining"),z=u("span","label",S),E=u("strong","",S),C=Je(_,"eta"),p=n?u("span","label",C):null,P=n?u("strong","",C):C,y=t.layer_entity||t.total_layers_entity?Zr(h,t.layer_entity,t.total_layers_entity,"Couche","Layer",!0):null,j=u("div","timings",r),A=Je(j,"stage"),L=Je(j,"elapsed"),N=u("div","print-result",n?h:r),F=Dl.map(([ne,O,G])=>{let D=Je(N);return{key:ne,fr:O,en:G,row:D,label:u("span","label",D),value:u("strong","result-value",D)}}),W=n?u("ha-card","camera-panel",a):a,de=t.camera_entity?Gl(e.host,W,t.camera_entity):null,K=u(n?"div":"ha-card","temperatures",W),$=n?null:u("h3","",K),q=u("div","measures",K),Q=Rl.filter(([ne])=>t[ne]).map(([ne,O,G,D,le])=>{let be=Zr(q,t[ne],t[D],O,G);if(n){let ie=u("span","temperature-heading");ie.append(U(le),be.label),be.group.prepend(ie)}return be});K.hidden=!Q.length,n&&(W.hidden=!de&&K.hidden),y&&Q.push(y);let te=t.ams_humidity_entity||t.ams_tray_entities?.length?Xl(a,t.ams_tray_entities??[],n):null,ee=u("footer","controls",a),he=[["pause","mdi:pause","Pause","Pause"],["stop","mdi:stop","Arrêter","Stop"],["light","mdi:lightbulb-outline","Lumière","Light"]].map(([ne,O,G,D])=>{let le=ne==="light"&&de,be=u("button",`command ${ne}`,le?de.tools:ee),ie=U(O);return be.append(ie),{key:ne,button:be,icon:ie,label:u("span","",be),fr:G,en:D}}),se=t.sections?.length?Vt(u("ha-card","",a),t.sections,Vn):[];return{config:t,card:a,modelPreview:f,name:l,job:g,status:d,camera:de,sections:se,values:h,completion:b,progressLabel:x,percentage:w,remaining:S,combined:n,bar:m,etaLabel:p,etaValue:P,remainingLabel:z,time:E,schedule:_,timings:j,eta:C,elapsed:L,stage:A,result:N,resultRows:F,readingsTitle:$,layer:y,rows:Q,ams:te,controls:ee,actions:he}}function Zl(e,t,n){let i=t.states?.[e.end_time_entity],a=Yr(i),r=Yr(t.states?.[e.start_time_entity]),o=a<=Date.now(),s=Number.isFinite(a)&&!o?null:to(i,t,n),l=o&&a>=r?Math.round((a-r)/6e4):null,c=aa(t.states?.[e.elapsed_time_entity],n);return{finish:[s,e.end_time_entity],duration:[c??(l===null?null:eo(l,n)),c===null?e.start_time_entity:e.elapsed_time_entity]}}function Ql(e,t,n,i,a,r,o,s){if(r!=="finish"&&!(e.combined&&o)){e.result.hidden=!0;return}let l=Ne(n,t.filament_weight_entity),c=r==="finish"?Zl(t,n,i):{};c.weight=[l.numeric?l.text:null,t.filament_weight_entity];for(let{key:d,fr:g,en:f,row:m,label:h,value:b}of e.resultRows){let[x,v]=c[d]??[null];m.hidden=x===null,M(h,a?g:f),M(b,x),s(m,v)}e.result.hidden=e.resultRows.every(({row:d})=>d.hidden)}function ec(e,t,n,i,a,r,o){let s=!t.entity||r!=="idle"&&!Qr.has(r),l=z=>n.states?.[t[z]],c=Z(l("progress_entity")?.state),d=c===null?null:Math.max(0,Math.min(100,c)),g=aa(l("remaining_time_entity"),i),f=to(l("end_time_entity"),n,i),m=aa(l("elapsed_time_entity"),i),h=!t.entity||ia.has(r),b=l("stage_entity");Ql(e,t,n,i,a,r,h,o);let x=e.combined?h:s&&e.result.hidden;e.completion.hidden=!x||d===null,e.bar&&(e.bar.hidden=e.completion.hidden,e.bar.setAttribute("aria-label",a?"Progression":"Progress"),!e.bar.hidden&&e.bar.getAttribute("value")!==String(d)&&(e.bar.value=d)),e.remaining.hidden=!x||g===null||!h,e.eta.hidden=!x||!f||!h||r==="pause",e.schedule.hidden=e.remaining.hidden&&e.eta.hidden,e.layer&&(e.layer.group.hidden=!s),e.values.hidden=(e.combined?e.result.hidden:e.completion.hidden)&&e.schedule.hidden&&(!e.layer||e.layer.group.hidden),e.elapsed.hidden=!x||m===null;let v=Kt(b)?Ie(n,t.stage_entity):"",w=b?.state?.toLowerCase(),_=v===e.status.textContent||(na[w]??w)===r;e.stage.hidden=!x||!h||!v||_,e.timings.hidden=e.elapsed.hidden&&e.stage.hidden,M(e.progressLabel,a?"Progression":"Progress"),M(e.remainingLabel,a?e.combined?"Temps restant":"Restant":"Remaining");let S="";d!==null&&(S=d===c?Ne(n,t.progress_entity).value:He(n,d,t.progress_entity)),M(e.percentage,S),M(e.time,g),e.etaLabel&&M(e.etaLabel,a?"Fin prévue":"ETA"),M(e.etaValue,e.combined?f:(a?"Fin à ":"Ends at ")+(f??"")),M(e.elapsed,(a?"Écoulé ":"Elapsed ")+(m??"")),M(e.stage,v),o(e.completion,t.progress_entity),o(e.remaining,t.remaining_time_entity),o(e.eta,t.end_time_entity),o(e.elapsed,t.elapsed_time_entity),o(e.stage,t.stage_entity)}function tc(e,t,n,i,a,r){let o=n.states?.[t.light_entity],s=r==="pause",l=on(n.entities,t.entity),c=m=>t[`${m}_action`]??(l[m]?{action:"perform-action",perform_action:"button.press",target:{entity_id:l[m]}}:void 0),d=c("pause"),g=c("resume"),f=c("stop");typeof f=="string"&&(f={action:f}),rn(f)&&f.confirmation==null&&(f={...f,confirmation:{text:a?"Arrêter cette impression ?":"Stop this print?"}});for(let{key:m,button:h,icon:b,label:x,fr:v,en:w}of e.actions){let _=m==="pause",S=m==="light",z=_&&s?"resume":m,E=_?s?g:d:S?Hl:f;h.hidden=_?!rn(d)&&!rn(g):S?!t.light_entity:!rn(f);let C=r==="running"||s||!_&&r==="prepare";e.combined&&!S&&!C&&(h.hidden=!0);let p=t[`${z}_action`]==null&&l[z],P=p?n.states?.[p]?.state:void 0;if(h.disabled=S?!Kt(o):!rn(E)||!C||!!p&&(!P||P==="unavailable"),S){let y=o?.state==="on";h.setAttribute("aria-pressed",String(y)),h.setAttribute("aria-label",a?v:w),h.title=a?v:w,b.icon=y?"mdi:lightbulb-on":"mdi:lightbulb-outline"}_&&(b.icon=s?"mdi:play":"mdi:pause"),M(x,_&&s?a?"Reprendre":"Resume":a?v:w),fe(h,n,i,S?t.light_entity:t.entity,S?{tap_action:E,hold_action:Vn}:{tap_action:E})}e.controls.hidden=e.actions.every(({button:m})=>m.hidden||m.parentElement!==e.controls)}function no(e,t,n,i){let a=ta.get(e);(!a||a.config!==i)&&(a?.camera?.disconnect(),a=Yl(e,i),ta.set(e,a));let r=n.locale?.language||n.language||"en",o=(n.language||r).startsWith("fr"),s=(m,h)=>{h&&fe(m,n,e.host,h,Vl)},l=n.states?.[t.entity]?.state?.toLowerCase()??"unavailable",c=Object.hasOwn(na,l)?na[l]:l,d=n.states?.[t.job_entity];M(a.name,t.name||(o?"Imprimante 3D":"3D printer"));let g=on(n.entities,t.entity).cover_image;a.modelPreview.icon.icon=t.icon||"mdi:printer-3d",a.modelPreview.update(c==="idle"?void 0:n.states?.[g],g,o,s),a.job.hidden=!Kt(d)||c==="idle",M(a.job,a.combined?Kl(d?.state):d?.state),a.combined&&(a.job.title=d?.state??""),a.card.dataset.status=c,a.status.hidden=!t.entity;let f=Object.hasOwn(Gr,c)&&Gr[c][o?0:1];M(a.status,a.combined&&c==="running"?o?"En cours":"Printing":f||Ie(n,t.entity)),s(a.status,t.entity),s(a.job,t.job_entity),a.camera?.connect(),a.camera?.update(n,o),ec(a,t,n,r,o,c,s),a.readingsTitle&&M(a.readingsTitle,o?"Températures":"Temperatures");for(let m of a.rows){let h=a.combined&&m.layer?o?"Couches":"Layers":o?m.fr:m.en;M(m.label,h);let b=Ne(n,m.id),x=b.numeric?b.value:"—",v=!m.layer&&b.unit?" "+b.unit:"";if(M(m.main,x),M(m.unit,v),m.id&&m.measured.setAttribute("aria-label",h+" "+x+v),s(m.label,m.id??m.targetId),s(m.measured,m.id),m.target){let w=Ne(n,m.targetId),_=Z(n.states?.[m.targetId]?.state),S=!m.layer&&_===(w.unit==="°F"?32:0),z=!ia.has(c)||S&&m.targetId===t.chamber_target_entity;m.target.hidden=!m.layer&&(!w.numeric||!a.combined&&z);let E=m.layer?w.value:w.text;if(a.combined&&!m.layer){S&&(E=o?"Arrêt":"Off");let C=w.numeric&&!S&&!!v&&b.unit===w.unit;m.group.toggleAttribute("data-shared-unit",C),m.group.toggleAttribute("data-long-values",C&&x.length+w.value.length>6)}if(!m.target.hidden){let C=m.layer?o?"Nombre total de couches":"Total layers":h+" · "+(o?"Cible":"Target");M(m.targetValue," / "+E),m.target.setAttribute("aria-label",C+" "+E),m.layer||(m.target.title=(o?"Cible ":"Target ")+E),s(m.target,m.targetId)}}}if(a.ams){let m=Ne(n,t.ams_humidity_entity);a.ams.humidity.hidden=!t.ams_humidity_entity||!m.numeric,M(a.ams.humidityText,(o?"Humidité ":"Humidity ")+m.text),s(a.ams.humidity,t.ams_humidity_entity);let h=Oe(n,0);for(let b of a.ams.rows){let x=Ul(n.states?.[b.id]),v=x.active&&ia.has(c);b.row.dataset.kind=x.kind,b.row.toggleAttribute("data-active",!!v);let w=x.kind==="empty"?o?"Vide":"Empty":x.material||"—";if(b.paintSpool){b.paintSpool(x);let[_,...S]=w.replace(/^Bambu(?: Lab)?\s+/i,"").split(" · ");M(b.material,_),M(b.colorName,S.join(" · ")),b.button.title=w,b.button.setAttribute("aria-current",v?"true":"false"),b.row.toggleAttribute("data-low",x.percent!=null&&x.percent<=5),b.row.toggleAttribute("data-unknown",x.kind==="spool"&&x.percent==null)}else b.swatch.style.setProperty("--spool",x.color??""),M(b.material,w);b.percent.hidden=x.percent==null,b.weight.hidden=x.weight==null,b.amounts.hidden=b.percent.hidden&&b.weight.hidden,b.percent.hidden||M(b.percent,h.format(x.percent)+" %"),b.weight.hidden||M(b.weight,h.format(x.weight)+" g"),s(b.button,b.id)}}tc(a,t,n,e.host,o,c),Ht(a.sections,t,n,e.host)}function io(e){ta.get(e)?.camera?.disconnect()}var nc=Et+Bt+`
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
`,ao=new WeakMap,ra=e=>e&&(e.action??e)!=="none";function ro(e,t){if(ra(t))return u("button","measure-action",e)}function oo(e,t,n,i,a,r,o){e&&(e.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),fe(e,t,n,i,{tap_action:a}))}function ic(e,t){let n=u("style");n.textContent=nc;let i=u("ha-card");i.classList.toggle("side-sections",t.sections_position==="side"&&!!t.sections?.length),e.replaceChildren(n,i);let a=u("div","heading",i),r=[t.tap_action,t.hold_action,t.double_tap_action].some(ra),o=u(r?"button":"div","identity",a),s=u("span","icon",o),l=U("mdi:gauge");s.append(l);let c=u("span",null,o),d=u("span","name",c),g=u("span","subtitle",c),f=u(ra(t.badge?.tap_action)?"button":"span","badge",a),m=u("div","gauge-area",i),h=u("div","gauge",m),b=ro(m,t.value_tap_action),x=u("div","face",h),{paintDial:v}=Ct(x),w=u("div","reading",x),_=u("span","label",w),S=u("div","number",w),z=u("span",null,S),E=u("span","unit",S),C=u("div","bounds",h),p=u("span",null,C),P=u("span",null,C),y=u("dl","measurements",i),j=(t.information??[]).map(L=>{let N=u("div",null,y),F=u("dt","measurement-name",N),W=u("dd","measurement-value",N);return{description:F,value:u("span",null,W),unit:u("span","unit",W),action:ro(N,L.tap_action)}});y.hidden=!j.length;let A=Vt(i,t.sections??[]);return{config:t,card:i,heading:a,identity:o,icon:s,glyph:l,name:d,subtitle:g,badge:f,gauge:h,paintDial:v,label:_,value:z,unit:E,lower:p,upper:P,gaugeAction:b,measurements:j,sections:A}}function so(e,t,n){let i=Ne(t,n.entity,n.attribute);M(e.value,i.numeric?i.value:"—");let a=i.numeric?n.unit??i.unit:"";return M(e.unit,a),a}function lo(e,t,n,i){let a=ao.get(e);(!a||a.config!==i)&&(a=ic(e,i),ao.set(e,a));let r=n.states[t.entity],o=r?.attributes.friendly_name??t.entity,s=(n.language||n.locale?.language||"").startsWith("fr"),l=t.name||o||(s?"Jauge":"Gauge"),c=t.label||o||l;a.card.style.setProperty("--tone",oe(t.color)),a.glyph.icon=t.icon||r?.attributes.icon||"mdi:gauge",M(a.name,l),a.name.hidden=t.show_name===!1,M(a.subtitle,t.subtitle),a.subtitle.hidden=!t.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let d=Ee(n,t);d&&a.icon.append(d),a.icon.hidden=t.show_name===!1&&!d,a.identity.hidden=a.name.hidden&&a.subtitle.hidden&&a.icon.hidden,a.identity.localName==="button"&&fe(a.identity,n,e.host,t.entity,t);let g=t.badge,f=g?.name||(g?.entity?Ie(n,g.entity):"");M(a.badge,f),a.badge.hidden=!f,a.heading.hidden=a.identity.hidden&&a.badge.hidden,a.badge.style.setProperty("--badge-tone",oe(g?.color,"var(--quiet)")),a.badge.localName==="button"&&fe(a.badge,n,e.host,g.entity??t.entity,g);let{min:m=0,max:h=100}=t,b=t.attribute?r?.attributes[t.attribute]:r?.state,x=Z(b),v=x===null?null:Math.max(0,Math.min(1,(x-m)/(h-m)));a.paintDial(v||null),M(a.label,c);let w=so(a,n,t),_=[a.value.textContent,w].filter(Boolean).join(" ");oo(a.gaugeAction,n,e.host,t.entity,t.value_tap_action,c,_);let S=t.unit??(t.attribute?"":r?.attributes.unit_of_measurement??""),z=Oe(n,6),E=C=>[z.format(C),S].filter(Boolean).join(" ");if(M(a.lower,E(m)),M(a.upper,E(h)),x===null)for(let C of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(C);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",m),a.gauge.setAttribute("aria-valuemax",h),a.gauge.setAttribute("aria-valuenow",Math.max(m,Math.min(h,x))),a.gauge.setAttribute("aria-valuetext",_);a.measurements.forEach((C,p)=>{let P=t.information[p],y=P.name||n.states[P.entity]?.attributes.friendly_name||P.entity;M(C.description,y);let j=so(C,n,P),A=[C.value.textContent,j].filter(Boolean).join(" ");oo(C.action,n,e.host,P.entity,P.tap_action,y,A)}),Ht(a.sections,t,n,e.host)}var ac=Bt+`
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
`,co=new WeakMap,uo="mdi:format-list-bulleted";function rc(e,t){let n=u("style");n.textContent=ac;let i=u("ha-card");e.replaceChildren(n,i);let a=u("header","details-heading",i);a.hidden=t.show_name===!1,i.classList.toggle("headingless-details",a.hidden);let r=u("span","details-icon",a),o=U(uo);r.append(o);let s=u("h2","details-name",a),l=Vt(i,t.sections??[]);return{config:t,card:i,icon:r,glyph:o,name:s,sections:l}}function po(e,t,n,i){let a=co.get(e);(!a||a.config!==i)&&(a=rc(e,i),co.set(e,a));let r=(n.language||n.locale?.language||"").startsWith("fr");M(a.name,t.name||(r?"Détails":"Details")),a.glyph.icon=t.icon||uo,a.card.style.setProperty("--tone",oe(t.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let o=Ee(n,t);o&&a.icon.append(o),Ht(a.sections,t,n,e.host)}var oc=`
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
`,mo=new WeakMap;function Ve(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function sc(e){let t=mo.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=oc;let i=Ve("ha-card","square"),a=Ve("button","surface"),r=Ve("div","body"),o=Ve("span","main-icon"),s=Ve("div","title"),l=Ve("button","value"),c=Ve("span","number"),d=Ve("span","unit");l.append(c,d);let g=Ve("button","secondary"),f=Ve("span","art");f.setAttribute("aria-hidden","true");let m=Ve("div","footer"),h=Ve("div","buttons"),b=Ve("span","alert");m.append(g,h),r.append(o,s,l,f,m),i.append(a,r,b),e.replaceChildren(n,i);let x={card:i,body:r,surface:a,icon:o,title:s,value:l,number:c,unit:d,secondary:g,art:f,buttons:h,alert:b,subViews:new Map};return mo.set(e,x),x}function lc(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function cc(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function dc(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function uc(e,t,n,i){let{buttons:a,card:r,subViews:o}=e,s=lc(n),l=s.filter(m=>Xe(i,m.visibility,m.entity)),c=new Set(l.map(m=>m.index));for(let[m,h]of o)c.has(m)||(h.element.remove(),o.delete(m));let d=null;for(let m of l){let h=o.get(m.index);if(!h){let P=Ve("button","sub"),y=Ve("span","sub-icon"),j=Ve("span","sub-label"),A=Ve("span","sub-alert");P.append(y,j,A),h={element:P,icon:y,label:j,badge:A},o.set(m.index,h)}let{element:b,icon:x,label:v,badge:w}=h;b.dataset.position=String(m.index+1),b.dataset.pinIndex=String(m.index+1),(b.previousElementSibling!==d||b.parentNode!==a)&&a.insertBefore(b,d?d.nextElementSibling:a.firstElementChild),d=b;let _=i.states?.[m.entity],S=m.type==="switch",z=m.name??_?.attributes?.friendly_name??m.entity??"",E=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&E.push(z),(m.show_state||m.attribute)&&E.push(ct(i,m.entity,m));let C=E.join(" · ");M(v,C),v.hidden=!C||S,b.setAttribute("aria-label",[z,...E.filter(P=>P!==z)].filter(Boolean).join(" · ")),b.title=b.getAttribute("aria-label"),b.classList.toggle("switch",S),S?(b.setAttribute("role","switch"),b.setAttribute("aria-checked",["on","locked","open"].includes(_?.state)?"true":"false")):(b.removeAttribute("role"),b.removeAttribute("aria-checked")),x.hidden=m.show_icon===!1||S,x.hidden||Ke(x,i,m.entity,{icon:m.icon}),Ge(b,{...m,color:m.color??n.color},i,m.entity);let p=Ee(i,n,m.entity?[m.entity]:[]);w.replaceChildren(...p?[p]:[]),fe(b,i,t.host,m.entity,dc(m))}a.toggleAttribute("hidden",l.length===0);let g=n.controls==="measure",f=cc(n,s);a.classList.toggle("measure",g),a.classList.toggle("corner",f),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",f&&l.length>0)}var go={tap_action:{action:"more-info"}};function fo(e,t,n){let i=sc(e),{card:a,surface:r,icon:o,title:s,value:l,number:c,unit:d,secondary:g,art:f,alert:m}=i,h=t.entity,b=n.states?.[h],x=t.name??b?.attributes?.friendly_name??h??"",v=Qe(n,t.secondary,h),w=v.text.trim()!=="",_=t.state==null?Ne(n,h,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},S=_.unit,z=t.illustration||t.image,E=!1;if(z){let F=Ke(f,n,h,t);E=!!F&&(F.localName==="img"||!!F.querySelector("img"))}f.toggleAttribute("hidden",!E),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!z),o.hidden||(Ke(o,n,h,{icon:t.icon}),Ge(o,t,n,h)),a.classList.toggle("no-icon",o.hidden),a.classList.toggle("illustrated",E),a.classList.toggle("art-centered",E&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let C=Z(t.progress_max);a.toggleAttribute("data-progress",C>0),C>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(Z(b?.state)??0)*100/C))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0);let p=t.auto_height===!0&&!E&&t.controls!=="measure",P=p&&!o.hidden&&t.icon_position==="bottom_right";a.classList.toggle("compact-header",p&&!P&&t.compact_header===!0),a.classList.toggle("icon-bottom-right",P),a.classList.toggle("value-right",t.value_alignment==="right"),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!w&&!t.auto_height&&!E&&t.controls!=="measure"),a.style.setProperty("--dp-accent",oe(t.color));let y=oe(t.border_color,"");a.style.boxShadow=y?"inset 0 0 0 2px "+y:"",M(s,x),s.toggleAttribute("hidden",t.show_name===!1),s.title!==x&&(s.title=x),M(c,_.value),M(d,S),l.classList.toggle("textual",P&&!_.numeric),l.toggleAttribute("hidden",t.show_state===!1||_.value==="");let j=[_.value,S].filter(Boolean).join(" ");l.title!==j&&(l.title=j);let A=[x,j].filter(Boolean).join(" · ");l.ariaLabel!==A&&(l.ariaLabel=A),l.disabled=t.card_only_action===!0,fe(l,n,e.host,h,go),g.toggleAttribute("hidden",!w),ht(g,v.text,t.secondary_bold===!0),g.title!==v.text&&(g.title=v.text),g.toggleAttribute("disabled",!v.entity||t.card_only_action===!0),g.style.pointerEvents=v.entity?"":"none",v.entity&&fe(g,n,e.host,v.entity,go),r.ariaLabel!==x&&(r.ariaLabel=x),fe(r,n,e.host,h,t),uc(i,e,t,n);let L=Ce(t),N=Ee(n,t,L);m.classList.toggle("on-icon",!o.hidden),m.replaceChildren(...N?[N]:[]),Fe(a,n,t,L)}var Hn=new WeakMap,et={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},Kn=new Set(["off","standby"]),yo=new Set(["switch","light","input_boolean","fan","remote"]),ho={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},pc=`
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
`;function Un(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function mt(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function mc(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(yo.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&mt(t,et.volume)?"volume":["tv","projector"].includes(i)&&mt(t,et.turn_on|et.turn_off)?"power":mt(t,et.play|et.pause)?"play_pause":mt(t,et.volume)?"volume":mt(t,et.turn_on|et.turn_off)?"power":"none"}function vo(e,t,n){if(!Un(t))return;let i=e.entity.split(".")[0],a=Kn.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(yo.has(i)||i==="media_player"&&mt(t,et[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&mt(t,et.volume))return"media_player.volume_set";if(n==="play_pause"){let r=nn(t.state);if(mt(t,r?et.pause:et.play))return r?"media_player.media_pause":"media_player.media_play"}}}function wo(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!Un(t)||Kn.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:bn(t)}function gc(e,t,n,i,a=wo(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Qe(e,t.secondary,t.entity).text;if(!Un(n))return Ie(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!Kn.has(n.state)&&r.media_title?a?r.media_title+" · "+it(a.position):r.media_title:Ie(e,t.entity)}function _o(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=wo(n,i,a);r?.ticking?e.stopPlayback??=xn(e.el,()=>_o(e)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null);let o=gc(t,n,i,a,null),s=r?" · "+it(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),d=" · "+it(c);e.clock.dataset.reserve!==d&&(e.clock.dataset.reserve=d)}M(e.detailLabel,o),M(e.clockValue,s);let l=[e.name.textContent,o+s].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}var oa=e=>e==null||e==="none"||e.action==="none";function bo(e,t){let{current:n,host:i}=e,a=vo(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),ze(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function fc(e){let t=u("article","activity"),n=u("button","main"),i=u("span","art"),a=u("span","copy"),r=u("span","name"),o=u("span","detail"),s=u("span","detail-label",o),l=u("span","detail-clock",o),c=u("span","clock-value",l);a.append(r,o),n.append(i,a);let d=u("button","command"),g=U("mdi:power");d.append(g);let f=u("label","volume"),m=u("input","level"),h=u("output","percentage");m.type="range",m.min=0,m.max=100,m.step=1,h.setAttribute("aria-hidden","true"),f.append(m,h),t.append(n,d,f);let b={el:t,host:e,main:n,art:i,name:r,detail:o,detailLabel:s,clock:l,clockValue:c,command:d,glyph:g,volume:f,input:m,output:h};d.addEventListener("click",()=>bo(b)),m.addEventListener("pointerdown",()=>{clearTimeout(b.reconcile),b.dragging=!0});for(let x of["pointerup","pointercancel","lostpointercapture","blur"])m.addEventListener(x,()=>{b.dragging=!1});return m.addEventListener("input",()=>{h.textContent=m.value+" %"}),m.addEventListener("change",()=>{bo(b,Number(m.value)),clearTimeout(b.reconcile),b.reconcile=setTimeout(()=>{!b.dragging&&b.el.isConnected&&b.serverLevel!=null&&(m.value=String(b.serverLevel),h.textContent=b.serverLevel+" %")},2e3)}),b}function hc(e,t,n,i,a){let r=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&r&&r.connection===i.connection&&kt(r,i)&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(f=>r.states?.[f]===i.states?.[f])&&e.alertSensors.every(f=>r.states?.[f]===i.states?.[f]))return;let s=i.states?.[t.entity],l=mc(t,s);e.current={hass:i,item:t,entity:s,mode:l};let c=t.name??s?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,_o(e),e.main.disabled=t.tap_action!=null&&oa(t.tap_action)&&oa(t.hold_action)&&oa(t.double_tap_action),fe(e.main,i,e.host,t.entity,t),Ke(e.art,i,t.entity,t),o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:Qt(n.alert_manager,t.alert_manager)},e.alertSensors=gn(e.policy),e.ids=Ce(t));let d=e.alertSensors.map(f=>i.states?.[f]);if(o||e.lang!==a||d.some((f,m)=>e.sources[m]!==f)){let f=Ee(i,e.policy,e.ids);e.badge?.remove(),f&&e.art.append(f),e.badge=f,e.sources=d,e.lang=a,Fe(e.el,i,e.policy,e.ids)}let g=vo(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let f=nn(s?.state),m=Un(s)&&!Kn.has(s.state);e.glyph.icon=l==="power"?"mdi:power":f?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!g;let h=l==="power"?a[m?5:4]:a[f?7:6];e.command.title=h+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(m)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let f=s?.attributes?.volume_level,m=typeof f=="number"&&Number.isFinite(f),h=m?Math.round(Math.max(0,Math.min(1,f))*100):null;e.input.disabled=!g||!m,e.input.setAttribute("aria-label",a[8]+" · "+c);let b=h!==e.serverLevel;e.serverLevel=h,!e.dragging&&b&&(e.input.value=String(h??0),e.output.textContent=m?h+" %":"—")}}function sa(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function xo(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),o=t>0?r.find(s=>s>1):r.findLast(s=>s<-1);n.scrollBy({left:(o??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function bc(e){let t=document.createElement("style");t.textContent=pc;let n=u("div","carousel"),i=u("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=u("button","step"),r=u("button","step"),o=u("div","empty");a.append(U("mdi:chevron-left")),r.append(U("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,o),e.replaceChildren(t,n);let s={root:e,frame:n,rail:i,prev:a,next:r,empty:o,rows:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),s.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",s.onTab,!0),a.addEventListener("click",()=>xo(s,-1)),r.addEventListener("click",()=>xo(s,1)),i.addEventListener("scroll",()=>sa(s),{passive:!0}),s.observer=new ResizeObserver(()=>{s.navigationFrame=requestAnimationFrame(()=>sa(s))}),s.observer.observe(i),Hn.set(e,s),s}function ko(e){let t=Hn.get(e);if(t){Hn.delete(e),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0);for(let n of t.rows.values())clearTimeout(n.reconcile),n.stopPlayback?.();bt(t,!0)}}function zo(e,t,n){let i=Hn.get(e)??bc(e),a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=ho[a]??ho.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let o=new Map;for(let[c,d]of(t.items??[]).entries())typeof d?.entity=="string"&&Xe(n,d.visibility,d.entity)&&o.set(c,d);for(let[c,d]of i.rows)o.has(c)||(clearTimeout(d.reconcile),d.stopPlayback?.(),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let s=null;for(let[c,d]of o){let g=i.rows.get(c);g||(g=fc(e.host),g.el.dataset.pinIndex=String(c+1),i.rows.set(c,g),i.observer.observe(g.el),i.rail.insertBefore(g.el,s?s.nextElementSibling:i.rail.firstElementChild)),hc(g,d,t,n,r),s=g.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=r[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;bt(i,!l),sa(i)}var xc=new Set(["color","icon_color","background","icon"]);function Ao(e,t,n){if(!e?.states||!n&&!e.entity)return null;let i=new Map;for(let[a,r]of Object.entries(e.states)){if(!r||typeof r!="object")continue;let o=Object.entries(r).filter(([s,l])=>xc.has(s)&&typeof l=="string");o.length&&i.set(a,Object.fromEntries(o))}return i.size?{entity:e.entity||n,path:t,states:i}:null}function So(e,t){let n=!1;for(let i of e){let a=t.states[i.entity]?.state??"unknown",r=i.states.get(a);r!==i.selected&&(i.selected=r,n=!0)}return n}function Co(e,t){for(let{path:n,selected:i}of t)i&&Object.assign(n.reduce((a,r)=>a[r],e),i)}var Eo=new WeakMap,Jn=new WeakMap,yc=6e4,vc=1024,wc=new Set(["tap_action","hold_action","double_tap_action","pause_action","resume_action","stop_action","visibility","alert_manager","pin","reactions"]),_c=e=>typeof e=="string"&&/{[{%#]/.test(e);function Lo(e,t){let n=lt(e)==="flow",i=[];function a(r,o,s){if(_c(r))i.push({path:o,template:r,entity:s});else if(r&&typeof r=="object"){let l=n&&o.at(-2)==="slots"?r.primary:null,c=typeof l=="string"&&l.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],d=r.entity||c||s;if(t&&r.state_styles){let g=Ao(r.state_styles,o,d);g&&t.push(g)}for(let[g,f]of Object.entries(r))g!=="entity"&&g!=="state_styles"&&!wc.has(g)&&a(f,[...o,g],d)}}return a(e,[],e.entity),i}function Mo(e,t,n,i=""){let a=Eo.get(e);a||Eo.set(e,a=new Map);let r=JSON.stringify([t.template,t.entity||"",i]),o=a.get(r);if(!o){let s=Jn.get(e)?.get(r);Jn.get(e)?.delete(r),o={listeners:new Set,value:s?.expires>Date.now()?s.value:""},a.set(r,o);let l={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(l.variables={entity:t.entity,config:{entity:t.entity}}),o.subscription=Promise.resolve().then(()=>e.subscribeMessage(c=>{if(!o.listeners.size)return;o.received=!c.error;let d=c.error?"":c.result??"";if(d!==o.value){o.value=d;for(let g of o.listeners)g(d)}},l)).catch(()=>{})}return o.listeners.add(n),(o.received||o.value!=="")&&n(o.value),()=>{if(o.listeners.delete(n),!o.listeners.size){if(a.delete(r),o.received){let s=Jn.get(e);s||Jn.set(e,s=new Map),s.set(r,{value:o.value,expires:Date.now()+yc}),s.size>vc&&s.delete(s.keys().next().value)}o.subscription.then(s=>s?.()).catch(()=>{})}}}function No(e,t,n,i,a){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),o=[],s=[];for(let l of t){let c=l.path.slice(0,-1).reduce((h,b)=>h[b],r),d=l.path.at(-1),g=[...new Set(Array.from(l.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),h=>h[1]||h[2]))],f=["secondary","value_secondary"].includes(d)&&g.length===1;if(c[d]=f?{text:"",entity:g[0]}:"",!n?.subscribeMessage)continue;let m=h=>{(f?c[d].text:c[d])!==h&&(c[d]=f?{text:h,entity:g[0]}:h,i())};if(/\b(?:rounded|with_unit)\s*=\s*(?:true|True)\b/.test(l.template)){let h=Ce({entity:l.entity,template:l.template}),b,x,v=w=>{let _=JSON.stringify(h.map(S=>w?.[S]?.display_precision));b!==_&&(b=_,x?.(),x=Mo(n,l,m,_))};v(a),s.push(v),o.push(()=>x())}else o.push(Mo(n,l,m))}return{config:r,refreshPrecision:s.length?l=>s.forEach(c=>c(l)):void 0,dispose(){for(let l of o)l()}}}var Po=`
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
${zt}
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

`;var Gn=new WeakMap,la=new WeakMap,jo={action:"none"},To={action:"more-info"};function kc(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function zc(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function Ac(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[o,s]of e.entries()){let l=zc(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return o;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=o)}return r}function da(e){return((lt(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?To:jo)}))}function Sc(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function ca(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=t.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,a+o+12-l)}let r=la.get(t);if(!r&&i){let o=u("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:o,bars:new Map},la.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),la.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function qo(e){if(!e.visible)return;let t=Ac(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function Cc(e){let t=()=>qo(e),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,t);let{panel:i,page:a}=Sc(e.root.host);e.page=a;let r=()=>{if(i){let o=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",o.left+"px"),e.card.style.setProperty("--panel-width",o.width+"px")}ca(e)};e.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,t);a&&window.removeEventListener("resize",r),e.floating=!1,ca(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function Ec(e,t,n){let i=u("style");i.textContent=Po;let a=t==="navigation",r=u("ha-card",a?"structure-nav":"structure-header"),o=u(a?"nav":"div",a?"":n,r),s={root:e,card:r,frame:o,rows:[],layout:t,variant:n};if(!a){let l=u(n==="section"?"h2":"h1","heading",o);s.heading=u("button","",l),s.headingArt=u("span","glyph",s.heading),s.headingText=u("span","label",s.heading),s.headingAlert=u("span","status",s.heading)}return s.group=u("div","group",o),a&&(s.empty=u("span","empty",o)),e.replaceChildren(i,r),Gn.set(e,s),a&&Cc(s),s}function Mc(e){let t=u("button","item",e.group),n=u("span","glyph",t),i=u("span","caption",t),a=u("span","status",t);return{control:t,art:n,caption:i,badge:a}}function Lc(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=dt(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function Fo(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,o=i.show_icon!==!1&&!!(r||n);e.hidden=!o,o&&Ke(e,t,n,{icon:r})}function Oo(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&Ee(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function Nc(e,t,n,i,a){let{hass:r,root:o,config:s}=e,l=n.entity,c=r.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";Lc(e,t,d),t.item=n,t.control.dataset.pinIndex=String(a+1);let g=t.selector?.el||t.control;g.dataset.classes=n.css_class||"",n.feedback_color?g.style.setProperty("--feedback-color",oe(n.feedback_color)):g.style.removeProperty("--feedback-color");for(let x of["start","end"]){let v=n["badge_"+x];v!==void 0&&String(v).trim()?g.setAttribute("data-badge-"+x,String(v).trim()):g.removeAttribute("data-badge-"+x),g.style.setProperty("--badge-"+x,oe(n["badge_"+x+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let x=Date.parse(r.states?.[n.feedback_entity]?.state),v=x+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let w=Number.isFinite(x)&&x<=Date.now()&&v>0;g.toggleAttribute("data-feedback",w),w&&(t.feedbackTimer=setTimeout(()=>g.removeAttribute("data-feedback"),v))}else g.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let f=n.name??c?.attributes?.friendly_name??"",m=n.show_state||n.attribute||d?ct(r,l,n):"",h=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?f:"",m].filter(Boolean).join(" · ");M(t.caption,h),t.caption.hidden=!h;let b=[f||(i?n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",b),t.control.title=b,Fo(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),d&&t.selector.update(r,l,b),!i){Ge(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let x=n.color_thresholds?t.art.style.color:oe(n.background||n.color,"");g.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:x?`color-mix(in srgb, ${x} 16%, var(--surface))`:"",g.style.opacity=n.opacity==null?"":String(kc(n.opacity,1,0,1))}d||(fe(t.control,r,o.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),Oo(t.badge,r,Qt(s.alert_manager,n.alert_manager),l)}function Pc(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=da(n),e.itemsConfig=n);let r=e.items,o=[];for(r.forEach((s,l)=>{let c=e.rows[l]??(e.rows[l]=Mc(e)),d=Xe(t,s.visibility,s.entity||n.entity);d&&Nc(e,c,s,a,l),(c.selector?.el||c.control).hidden=!d,d&&o.push({...s,index:l})});e.rows.length>r.length;){let s=e.rows.pop();clearTimeout(s.feedbackTimer),(s.selector?.el||s.control).remove()}if(e.group.hidden=!o.length,e.visible=o,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let s=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",s),i.hidden=!o.length&&!s,e.empty.hidden=!!o.length,!o.length&&s&&M(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let l=!s&&!i.hidden;e.floating!==l&&(e.floating=l,ca(e)),qo(e)}else{let s=n.entity,l=n.name??t.states?.[s]?.attributes?.friendly_name??s??"";M(e.headingText,String(l)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(l)),Fo(e.headingArt,t,s,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.dim_unavailable_icon||n.icon_opacity_unavailable!=null)&&Ge(e.headingArt,{...n,show_background:!1},t,s);let c=n.tap_action??(s?To:jo);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,fe(e.heading,t,e.root.host,s,{...n,tap_action:c}),Oo(e.headingAlert,t,n.alert_manager,s)}}function Io(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=Gn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(Xn(e),r=Ec(e,i,a)),r.config=t,r.hass=n,Pc(r)}var $o=(e,t,n)=>Io(e,t,n,"header"),Wo=(e,t,n)=>Io(e,t,n,"navigation");function Xn(e){let t=Gn.get(e);if(t){Gn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect()}}var Yn=new Map,ua=36e5,jc=24*ua;function sn(e,t,n=0){let i=Yn.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},Yn.size>=32&&Yn.clear(),Yn.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),d=g=>Number(c.find(f=>f.type===g).value);return Date.UTC(d("year"),d("month")-1,d("day"))},r=a(e)+n*jc;if(i.dates.has(r))return i.dates.get(r);let o=(r-36*ua)/1e3,s=(r+36*ua)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);a(l*1e3)<r?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,s*1e3),s*1e3}var Ro=new WeakMap;function Do(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=sn(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=Ro.get(o);s||Ro.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let d={at:i,pending:!0},g={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>e.callWS(g)).then(f=>{let m=new Map;for(let h of a){let b=null;for(let x of Array.isArray(f?.[h])?f[h]:[]){let v=new Date(x.start).getTime();v>=r&&v<i&&Number.isFinite(x.change)&&(b=(b??0)+x.change)}m.set(h,b)}return m}).catch(()=>null).finally(()=>{d.pending=!1}),s.set(l,d),d.promise}function pa(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function Ut(e){if(!e)return null;let t=pa(e.statistic_ids),n=pa(e.subtract_statistic_ids??[]),i=pa(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:o,factor:e.negate===!0?-r:r}}function ma(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var Bo=`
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
${zt}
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

`;var Vo=()=>Lt+`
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
`;var ln=new WeakMap,Ko=/\*\*(.+?)\*\*/g,vt={action:"more-info"},st={action:"none"},ga=e=>e===!0||e==="true",Uo=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),fa=e=>e==="tv"||e==="amplifier",Zn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Gt(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,fe(e,t.hass,t.root.host,n,{...i,tap_action:r||st})}function Jo(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:Go(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function Xt(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var Tc=Object.keys(gt);function Go(e){return Tc.find(t=>Xt(e,gt[t]))}function qc(e,t){let n=Jo(e),i=n.filter(g=>Xe(t,g.visibility,g.entity)),a=!!(e.illustration||e.image);function r(g){let f=gt[g],m=i.find(b=>Xt(b,f)),h=m?.entity;return h&&m?.show_state!==!1?{...m,entity:h,label:"",cls:f}:null}let o=r("temperature_entity"),s=a?null:r("humidity_entity"),l=n.some(g=>Xt(g,"room-temperature")),d=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:d?[d]:[o,s].filter(Boolean),buttons:i.filter(g=>!Go(g))}}function Fc(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||ga(a.enabled))&&Xe(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function Oc(e,t){let n=e.states[t.entity],i=n?.attributes||{};if(fa(t.media_layout)){let c=!!n&&(!Uo(n.state)||t.media_layout==="amplifier"&&n.state==="idle"),d=t.media_layout==="tv"&&c&&(i.media_title||i.media_channel||i.app_name||Qe(e,t.secondary,t.entity).text),g=c&&(t.state||d||i.source);return{active:c,title:g||Ie(e,t.entity),detail:""}}let a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||Ie(e,t.entity)),o=[a&&(i.media_artist||i.media_series_title),a&&t.media_layout==="adaptive"&&i.media_album_name,i.source,Qe(e,t.secondary,t.entity).text],s=new Set([String(r).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||s.has(d)?!1:(s.add(d),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function Ic(e){let t=u("style");t.textContent=Bo;let n=u("ha-card"),i=u("button","surface",n),a=u("div","body",n),r=u("div","header",a),o=u("div","glyph",r),s=u("div","heading-text",r),l=u("div","name",s),c=u("span","subtitle",s),d=u("span","title-detail",r),g=u("div","metrics",a),f=u("button","detail",a),m=u("div","art",a),h=u("div","art-inner",m),b=u("button","art-trigger",m),x=u("div","badges",r),v=u("div","alert",a),w=u("div","footer",n),_=u("div","commands",w),S=u("div","native",w),z=u("div","progress",n),E=u("span","elapsed",z),C=u("progress","",z),p=u("span","total",z),P={root:e,style:t,card:n,surface:i,body:a,header:r,glyph:o,headingText:s,name:l,subtitle:c,titleDetail:d,metrics:g,detail:f,artwork:m,artInner:h,artButton:b,badges:x,alert:v,footer:w,commands:_,native:S,progress:z,elapsed:E,bar:C,total:p,rows:new Map,subs:new Map};return e.replaceChildren(t,n),ln.set(e,P),P}function Xo(e,t,n,i){let a=ln.get(e);(!a||a.card.parentNode!==e)&&(Qn(e),a=Ic(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",oe(t.color));let o=oe(t.border_color,"");r.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";ga(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",s||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=Ce(t),c=Ee(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),Fe(r,n,t,l),Gt(a.surface,a,t.entity,t,Zn(t.entity)?vt:st),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function Yo(e,t,n,i){let{config:a,hass:r}=e;M(e.name,t),M(e.subtitle,i),e.subtitle.hidden=!i,e.headingText.classList.toggle("has-subtitle",!!i),e.headingText.classList.toggle("inline-subtitle",!!i&&a.subtitle_position==="inline"),M(e.titleDetail,a.title_detail??""),e.titleDetail.hidden=!a.title_detail,e.glyph.hidden=!n,n&&(Ke(e.glyph,r,a.entity,{icon:a.icon}),Ge(e.glyph,a,r,a.entity)),e.header.hidden=!t&&!i&&!n&&e.badges.hidden}function Zo(e,t,n){let{hass:i,config:a}=e;if(n){let s=Ke(e.artInner,i,a.entity,t);n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=Z(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function $c(e){let t=u("div","metric"),n=u("div","label",t),i=u("button","value",t),a=u("span","metric-icon",i),r=e.cls==="room-temperature"?u("span","temperature-reading",i):i,o=u("span","number",r),s=u("span","unit",r),l=u("button","detail",t),c=u("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:o,unit:s,detail:l,inline:c}}function Wc(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function Ho(e,t,n){if(n===null)return{value:"—",unit:""};let[i,a]=t.statistic_ids??[],r=!a&&!t.subtract_statistic_ids?.length&&(t.operation??"sum")==="sum"&&(t.factor??1)===1;return{value:He(e,n,r?i:void 0,2),unit:t.unit||""}}function Jt(e,t,n,i){let{hass:a}=t,r;n.statistics?r=Ho(a,n.statistics,ma(Ut(n.statistics),i)):r=n.state!=null?Wc(n.state,n.unit):Ne(a,n.entity,n.attribute);let o=n.unit??r.unit,s=o;if(n.cls==="room-temperature"){let d=r.text??n.state;o&&(s=typeof d=="string"&&d.startsWith(r.value)&&d.endsWith(o)?d.slice(r.value.length):" "+o),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}M(e.number,r.value),M(e.unit,s),e.unit.hidden=!s;let l=n.tap_action??(Zn(n.entity)?vt:st);Gt(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(Zn(n.entity)?vt:st)},l),e.value.setAttribute("aria-label",[n.label,r.value,o].filter(Boolean).join(" "));let c=Qe(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=Ho(a,n.secondary_statistics,ma(Ut(n.secondary_statistics),e.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}ht(e.detail,c.text,t.config.secondary_bold,Ko),e.detail.hidden=!c.text,Gt(e.detail,t,c.entity||n.entity,{},c.entity?vt:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function ha(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),M(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(U(n.icon))),Ge(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,Jt(e,t,n,null);return}let a=Ut(n.statistics),r=Ut(n.secondary_statistics);if(!a){e.request=null,Jt(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:a.ids,c=Date.now(),d;try{d=sn(c,o)}catch{e.request=null,Jt(e,t,n,null);return}let g=JSON.stringify([i.user?.id,o,d,l]),f=i.connection||i;if((e.statisticsKey!==g||e.connection!==f)&&(e.statisticsKey=g,e.connection=f,e.changes=null,e.request=null),!t.statisticsVisible||document.hidden){Jt(e,t,n,e.changes);return}let m=Do(i,l,o,c);e.request!==m&&(e.request=m,m.then(h=>{if(!(e.request!==m||!e.el.isConnected||ln.get(t.root)!==t)){if(sn(Date.now(),o)!==d){ha(e,t,e.item);return}e.changes=h,Jt(e,t,e.item,h)}})),Jt(e,t,n,e.changes)}function Rc(e){let t=[...e.rows.values()].some(i=>Ut(i.item?.statistics));if(t===!!e.refreshStatistics)return;if(!t){Qo(e);return}e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!(!e.statisticsVisible||document.hidden)){for(let i of e.rows.values())i.item.statistics&&ha(i,e,i.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics);let n=new IntersectionObserver(i=>{if(e.statisticsObserver!==n)return;let{intersectionRect:a}=i.at(-1),r=a.width>0&&a.height>0;e.statisticsVisible!==r&&(e.statisticsVisible=r,e.refreshStatistics())},{threshold:Number.EPSILON});e.statisticsObserver=n,n.observe(e.card)}function Qo(e){clearTimeout(e.statisticsTimer),e.statisticsObserver?.disconnect(),e.statisticsObserver=null,e.statisticsVisible=!1,e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function es(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function ts(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let o=e.rows.get(r);o||e.rows.set(r,o=$c(i)),es(e.metrics,o.el,a),ha(o,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));Rc(e),e.metrics.hidden=t.length===0}function Dc(e,t){let n=t.type==="select";if(n)return{...dt(e.root.host),selector:n};let i=u("button","sub"),a=u("span","glyph",i),r=u("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function Bc(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],o=n.name??r?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",o||"Commande"),a.title=o,e.selector){e.update(i,n.entity,o,s,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!Uo(r.state):ga(n.active),c=n.type==="badge"||Xt(n,"room-status"),d=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",d),d==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let g=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&g.push(o),!c&&(n.show_state||n.attribute)&&g.push(ct(i,n.entity,n)),M(e.caption,g.join(" ")),e.caption.hidden=!g.length,e.glyph.hidden=n.show_icon===!1,Ke(e.glyph,i,n.entity,{icon:n.icon});let f=l&&r?.attributes?.rgb_color,m=Array.isArray(f)&&f.length===3&&f.every(Number.isFinite)?"rgb("+f.join(",")+")":void 0,h=n.color||m||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",oe(h)),Ge(e.glyph,{...n,color:h,show_background:!c&&n.show_background!==!1},i,n.entity);let b=t.card.classList.contains("room")&&n.entity?.startsWith("light.")&&r?.state==="on";pn(e.glyph,b&&!!m,i.themes?.darkMode,n.icon_outline_color);let x=d==="switch"?{action:"toggle"}:Zn(n.entity)?vt:st;Gt(a,t,n.entity,n,x),s&&(a.disabled=!0),a.dataset.disabled=String(s),s&&fe(a,i,t.root.host,n.entity,{tap_action:st,hold_action:st,double_tap_action:st})}function ns(e,t,n){let i=new Set,a=new Map;for(let r of t){let o=n(r,a);if(!o)continue;let s=r.index;i.add(s);let l=e.subs.get(s),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=Dc(e,r),e.subs.set(s,l));let d=a.get(o)||0;es(o,l.el,d),Bc(l,e,r),a.set(o,d+1)}for(let[r,o]of e.subs)i.has(r)||(o.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function is(e,t){let n=e.config,i=t&&(n.media_layout==="adaptive"||fa(n.media_layout)),a=t?JSON.stringify([n.entity,n.hide,i]):"",r=n.hide;n.media_layout==="tv"&&(r={...r,volume_button:!0}),n.media_layout==="amplifier"&&(r={...r,previous_button:!0,play_pause_button:!0,next_button:!0,volume_button:!e.mediaActive||r?.volume_button});let o={entity:n.entity,controls:"media",hide:r,adaptiveMedia:i,mediaActive:e.mediaActive};e.controlKey!==a&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=a,i&&!e.hasMediaStyles&&(e.style.textContent+=Vo(),e.hasMediaStyles=!0),t&&(e.nativeControls=vn(e.native,o,e.root.host))),e.nativeControls?.update(e.hass,o),t||(e.native.hidden=!0)}function ba(e,t){let n=e.config,a=t&&["aligned","adaptive"].includes(n.media_layout)&&n.media_progress===!0&&e.mediaActive?bn(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,o=t?null:Z(n.progress?.value);e.progress.hidden=!r&&o===null,e.elapsed.hidden=e.total.hidden=!r,r?(M(e.elapsed,it(r.position)),M(e.total,it(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",it(r.position)+" / "+it(r.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=oe(n.progress?.color,"var(--accent)"),r?.ticking?e.stopPlayback??=xn(e.progress,()=>ba(e,!0)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null)}function as(e,t,n){let i=Xo(e,t,n,"room"),a=qc(t,n),r=Math.max(1,Math.min(6,Math.round(Z(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),Zo(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,ts(i,a.metrics);let o=Qe(n,t.secondary,t.entity);ht(i.detail,o.text,t.secondary_bold,Ko),i.detail.hidden=!o.text,Gt(i.detail,i,o.entity,{},o.entity?vt:st);let s=t.room_measures_position==="header"&&!a.illustrated&&!o.text&&!a.metrics.some(g=>g.cls==="state");i.metrics.classList.toggle("in-header",s),i.header.classList.toggle("with-metrics",s);let l=ns(i,a.buttons,g=>g.type==="badge"||Xt(g,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(s?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(o.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,Yo(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),is(i,!1),ba(i,!1)}function rs(e,t,n){let i=Xo(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&t.variant==="strip"?"strip":"classic";i.card.classList.add(r),i.card.classList.toggle("room-banner",!a&&t.variant==="room_header"),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(a){let m=fa(t.media_layout),h=m||["expanded","aligned","adaptive"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(h),m&&i.card.classList.add("adaptive");let b=Oc(n,t);i.mediaActive=b.active;let x=m||h==="adaptive"&&!b.active;i.card.classList.toggle("media-idle",x);let v=n.states[t.entity]?.attributes.entity_picture,w=h==="classic"||b.active&&h!=="amplifier";if(m||!w){let z=typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},E=m?t.icon||(h==="tv"?"mdi:television":"mdi:amplifier"):"mdi:speaker";o={...t,icon:E,illustration:{...z,media_artwork:w&&z?.media_artwork!==!1}}}else h==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}});let _=w&&o.illustration?.media_artwork===!0&&typeof v=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(v)&&!/[\x00-\x1f\x7f]/.test(v)?v:"";i.card.classList.toggle("art-tint",!!_&&h!=="adaptive"&&!m),i.card.style.setProperty("--media-image",_?"url("+JSON.stringify(_)+")":"none");let S=x?[b.title||Ie(n,t.entity),b.detail].filter(Boolean).join(" · "):b.title;s=[{entity:t.entity,state:S,secondary:x?"":b.detail,tap_action:t.value_tap_action,slot:1}]}else s=Fc(t,n);let l=!!(o.illustration||o.image);Zo(i,o,r!=="strip"&&l),i.artButton.hidden=!0,ts(i,s);let c=Jo(t).filter(m=>Xe(n,m.visibility,m.entity)),d=a&&c.find(m=>Xt(m,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),Gt(i.artButton,i,d.entity,d,vt)):delete i.artButton.dataset.pinIndex,ns(i,c,(m,h)=>m===d&&!i.artwork.hidden?null:m.type==="badge"?i.badges:(h.get(i.commands)||0)<3?i.commands:null);let g=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",f=!a&&r==="classic"&&t.variant!=="room_header"?t.subtitle:void 0;Yo(i,t.title||(r==="classic"?g:""),!1,f),a&&t.media_layout==="amplifier"&&t.media_short_name&&i.name.textContent?(i.shortName??=u("div","name short-name",i.headingText),M(i.shortName,t.media_short_name)):i.shortName&&(i.shortName.remove(),i.shortName=null),is(i,a),ba(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function Qn(e){let t=ln.get(e);if(t){ln.delete(e),Qo(t);for(let n of t.rows.values())n.request=null;t.stopPlayback?.(),t.nativeControls?.dispose()}}function ae(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Ae(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function X(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&ae(i,"class",t),i}function ei(e,t){let n=X("style");n.textContent=t;let i=X("ha-card");return e.replaceChildren(n,i),i}function ti(e,t,n){let i=new Set(Ce(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let a=[...i],r=Ee(t,n,a);r?(e.badge||(e.badge=X("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),Fe(e.host,t,n,a)}var ni=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en";var os=`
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
`;var ii=new WeakMap,xa=e=>e&&!["unknown","unavailable"].includes(e.state);function Vc(e,t,n,i,a,r=a(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=o:a(c.date)>=r)).sort((c,d)=>c.date-d.date).slice(0,n),l=s.flatMap(c=>[Z(c.temperature),Z(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function Hc(e){let t=ei(e,os),n=X("div","sw-canvas"),i=X("div","sw-clock"),a=X("time"),r=X("span");i.append(a,r),i.hidden=!0;let o=X("div","sw-current"),s=X("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=X("div"),c=X("div","sw-name"),d=X("div","sw-condition");l.append(c,d);let g=X("button","sw-current-temperature");g.type="button";let f=X("span"),m=X("span","sw-current-unit");g.append(f,m),o.append(s,l,g);let h=X("div","sw-current-metrics"),b=X("div","sw-toolbar"),x=X("div","sw-tabs");ae(x,"role","group"),b.appendChild(x);let v=X("div","sw-forecast"),w=X("div","sw-status");ae(w,"role","status");let _=X("div","sw-message"),S=X("ha-icon"),z=X("span");ae(_,"role","status"),ae(S,"aria-hidden","true"),_.append(S,z),_.hidden=!0;let E=X("div","sw-detail");ae(E,"aria-live","polite");let C=X("span","sw-detail-title");E.appendChild(C),n.append(i,o,h,b,v,w,_,E),t.appendChild(n);let p={host:t,canvas:n,current:o,currentIcon:s,name:c,condition:d,temperature:g,temperatureValue:f,temperatureUnit:m,metrics:h,toolbar:b,tabs:x,forecast:v,status:w,detail:E,detailTitle:C,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};p.moreInfo=(j,A)=>{j.stopPropagation(),A&&ze(p.hass,e.host,A,{action:"more-info"},j.currentTarget)},g.addEventListener("click",j=>p.moreInfo(j,p.temperatureEntity)),p.stopSubscription=()=>{let j=p.subscription;j&&(j.active=!1,j.unsubscribe&&Promise.resolve(j.unsubscribe()).catch(()=>{}),p.subscription=null)},p.dispose=()=>{p.disposed=!0,p.stopSubscription(),p.connection?.removeEventListener?.("ready",p.retryForecast),clearTimeout(p.clockTimer),document.removeEventListener("visibilitychange",p.visibility),t.remove()},p.scheduleClock=()=>{if(clearTimeout(p.clockTimer),p.disposed||document.hidden)return;let j=p.layout==="strip"?6e4:36e5;p.clockTimer=setTimeout(()=>{p.render(!0),p.scheduleClock()},j-Date.now()%j+20)},p.visibility=()=>{document.hidden||p.render(!0),p.scheduleClock()},document.addEventListener("visibilitychange",p.visibility),p.retryForecast=()=>{p.phase!=="error"||p.disposed||(p.subscriptionKey=null,p.subscribe(),p.render())},p.subscribe=()=>{p.phase==="error"&&p.weather!==p.failedWeather&&(p.subscriptionKey=null);let j=[p.connection,p.entity,p.period,!!xa(p.weather),p.types.includes(p.period)];if(p.subscriptionKey&&j.every((L,N)=>L===p.subscriptionKey[N]))return;if(p.stopSubscription(),p.subscriptionKey=j,p.phase=xa(p.weather)?p.types.includes(p.period)?"loading":"unsupported":"unavailable",p.phase==="unavailable"?p.forecasts={}:p.phase==="unsupported"&&delete p.forecasts[p.period],p.phase!=="loading"||!p.connection?.subscribeMessage){p.phase==="loading"&&(p.phase="unavailable");return}let A=p.subscription={active:!0};p.connection.subscribeMessage(L=>{!A.active||p.disposed||(p.forecasts[p.period]=Array.isArray(L.forecast)?L.forecast:[],p.recordInputs=null,p.phase="ready",p.render(!0))},{type:"weather/subscribe_forecast",forecast_type:p.period,entity_id:p.entity}).then(L=>{A.active?A.unsubscribe=L:Promise.resolve(L()).catch(()=>{})}).catch(()=>{!A.active||p.disposed||(p.forecasts[p.period]=[],p.failedWeather=p.weather,p.phase="error",p.render(!0))})},p.readCurrent=j=>{let A=p.weather,L=xa(A)?j==="condition"?A.state:A.attributes?.[j]:null,N={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[j],F=A?.attributes?.[N]??(j==="humidity"?"%":"");return{value:j==="condition"?L:Z(L),unit:F,entity:p.entity}},p.date=(j,A)=>{let L="date|"+A;return p.formatters.has(L)||p.formatters.set(L,new Intl.DateTimeFormat(A==="key"?"en-CA":p.language,{timeZone:p.timeZone,...A==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:A==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(p.hass.locale?.time_format)?{hourCycle:p.hass.locale.time_format==="12"?"h12":"h23"}:{}}:A==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:A==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),p.formatters.get(L).format(j)},p.conditionName=j=>j?p.hass.localize?.("component.weather.entity_component._.state."+j)||p.labels.conditions[j]||j:p.labels.unavailable;let P={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};p.icon=(j,A)=>{ae(j,"icon","mdi:"+(P[A]||"weather-cloudy")),j.style.color=["sunny","partlycloudy","clear-night"].includes(A)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(A)?"var(--sw-rain)":"var(--sw-cloud)"};let y={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return p.render=(j=!1)=>{if(p.disposed)return;let A=new Date,L=p.layout==="strip"&&p.options.message_entity?p.hass.states[p.options.message_entity]?.state?.trim():"",N=L&&L!=="unknown"&&L!=="unavailable"?L:"",F=[di(p.hass,p.entity),N,p.optionsKey,p.weather,p.language,p.numberFormat,p.timeZone,p.hass.locale?.time_format,p.hass.config?.unit_system?.temperature,p.forecasts[p.period],p.period,p.phase,p.selected,Math.floor(A.getTime()/36e5)];if(!j&&p.inputs&&F.length===p.inputs.length&&F.every((O,G)=>O===p.inputs[G]))return;if(p.inputs=F,n.classList.toggle("message-slot",p.layout==="strip"&&!!p.options.message_entity),_.hidden=!N,Ae(z,N),N){_.title=N;let G=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(N)?"mdi:cake-variant-outline":"mdi:message-text-outline";S.icon!==G&&(S.icon=G)}i.hidden=p.layout!=="strip",i.hidden||(Ae(a,p.date(A,"hour")),a.dateTime=A.toISOString(),Ae(r,p.date(A,"shortdate")));let W=p.layout!=="strip"&&(p.options.show_current??p.layout==="summary");if(p.current.hidden=!W,n.style.height=p.layout==="strip"&&Number.isFinite(p.options.strip_height)?p.options.strip_height+"px":"",ae(n,"data-layout",p.layout),ae(n,"aria-label",p.options.name||p.configName||p.labels.weather),W){let O=p.readCurrent("temperature"),G=p.readCurrent("condition");Ae(p.name,p.options.name||p.configName||p.weather?.attributes?.friendly_name||p.labels.weather),Ae(p.condition,p.conditionName(G.value)),p.icon(p.currentIcon,G.value),Ae(p.temperatureValue,O.value===null?"—":He(p.hass,O.value,O.entity)),Ae(p.temperatureUnit,O.value===null?"":O.unit),p.temperatureEntity=O.entity,ae(p.temperature,"aria-label",p.labels.temperature+" · "+p.temperatureValue.textContent+" "+p.temperatureUnit.textContent)}let de=new Set(["humidity","wind_speed"]),K=[...de].join("|");Object.entries(p.metricNodes).forEach(([O,G])=>{G.el.hidden=!W||!de.has(O)});for(let O of de){let G=p.metricNodes[O];if(!G){let le=X("button","sw-metric");le.type="button";let be=X("ha-icon");ae(be,"icon","mdi:"+y[O]),ae(be,"aria-hidden","true");let ie=X("span");le.append(be,ie),p.metrics.appendChild(le),G=p.metricNodes[O]={el:le,value:ie},le.addEventListener("click",pe=>p.moreInfo(pe,G.entity))}let D=p.readCurrent(O);G.el.hidden=!W||D.value===null,G.entity=D.entity,Ae(G.value,typeof D.value=="string"?D.value:(D.value===null?"—":He(p.hass,D.value,D.entity))+(D.value===null||!D.unit?"":" "+D.unit)),ae(G.el,"aria-label",p.labels[O]+" · "+G.value.textContent),ae(G.el,"title",p.labels[O]),p.metricOrder!==K&&p.metrics.appendChild(G.el)}p.metricOrder=K,p.metrics.hidden=!W||!Object.values(p.metricNodes).some(O=>!O.el.hidden);for(let[O,G]of Object.entries(p.tabNodes))G.hidden=p.layout!=="summary"||!p.types.includes(O);for(let O of p.types){if(!p.tabNodes[O]){let D=X("button","sw-tab");D.type="button",p.tabs.appendChild(D),p.tabNodes[O]=D,D.addEventListener("click",le=>{le.stopPropagation(),p.period!==O&&(p.period=O,p.selected=0,p.selectedDate=null,p.subscribe(),p.render(!0))})}let G=p.tabNodes[O];Ae(G,p.labels[O]),ae(G,"aria-pressed",p.period===O),G.hidden=p.layout!=="summary"}p.tabs.hidden=p.layout!=="summary"||p.types.length<2,p.toolbar.hidden=p.tabs.hidden,ae(p.tabs,"aria-label",p.labels.forecast);let $=p.weather?.attributes?.temperature_unit||p.hass.config?.unit_system?.temperature||"",q=p.date(A,"key"),Q=N?Math.min(p.count,2):p.count,te=[p.forecasts[p.period],p.period,p.timeZone,Q,Math.floor(A.getTime()/36e5),["loading","ready"].includes(p.phase)];if(!p.recordInputs||te.some((O,G)=>O!==p.recordInputs[G])){let O=te[5]?p.forecasts[p.period]||[]:[];p.recordCache=Vc(O,p.period,Q,A,G=>p.date(G,"key"),q),p.recordInputs=te}let{records:ee,minimum:he,maximum:se}=p.recordCache;if(p.selectedDate){let O=ee.findIndex(G=>G.datetime===p.selectedDate);p.selected=O<0?0:O}p.selected=Math.min(p.selected,Math.max(0,ee.length-1)),p.selectedDate=ee[p.selected]?.datetime||null,p.records=ee;let ne=se-he;if(ee.forEach((O,G)=>{let D=p.entries[G];if(!D){let _e=X("button","sw-entry");_e.type="button";let H=X("span","sw-entry-label"),k=X("ha-icon","sw-entry-icon");ae(k,"aria-hidden","true");let T=X("span","sw-high"),R=X("span","sw-low"),I=X("span","sw-range"),J=X("span","sw-range-fill"),B=X("span","sw-range-point");ae(I,"aria-hidden","true"),I.append(J,B),_e.append(H,k,T,R,I),p.forecast.appendChild(_e),D=p.entries[G]={el:_e,label:H,icon:k,high:T,low:R,range:I,fill:J,point:B},_e.addEventListener("click",re=>{re.stopPropagation(),p.selected=G,p.selectedDate=p.records[G]?.datetime,p.render(!0),p.layout==="strip"&&p.moreInfo(re,p.entity)})}let le=Z(O.temperature),be=Z(O.templow),ie=p.date(O.date,"key")===q?p.labels.today:p.date(O.date,"day"),pe=p.period==="hourly"?p.date(O.date,"hour"):ie+(p.period==="twice_daily"?`
`+(O.is_daytime===!1?p.labels.night:p.labels.day):"");Ae(D.label,pe),p.icon(D.icon,O.condition),Ae(D.high,le===null?"—":He(p.hass,le,p.entity)+"°"),Ae(D.low,p.period==="hourly"?"":be===null?"—":He(p.hass,be,p.entity)+"°"),D.low.hidden=p.period==="hourly"&&p.layout!=="ranges",D.el.hidden=!1;let ue=le!==null&&be!==null&&le!==be;D.fill.hidden=!ue,D.point.hidden=ue||le===null,D.fill.style.left=(Math.min(le??0,be??0)-he)/ne*100+"%",D.fill.style.width=Math.abs((le??0)-(be??0))/ne*100+"%",D.point.style.left=((le??0)-he)/ne*100+"%",ae(D.el,"aria-pressed",G===p.selected),ae(D.el,"aria-label",p.date(O.date,"full")+(p.period==="hourly"?" "+p.date(O.date,"hour"):p.period==="twice_daily"?" "+(O.is_daytime===!1?p.labels.night:p.labels.day):"")+" · "+p.conditionName(O.condition)+" · "+p.labels.maximum+" "+D.high.textContent+(p.period==="hourly"?"":" · "+p.labels.minimum+" "+D.low.textContent)+" "+$)}),p.entries.slice(ee.length).forEach(O=>{O.el.hidden=!0}),p.forecast.hidden=!ee.length,p.status.hidden=!!ee.length,Ae(p.status,p.labels[p.phase]||p.labels.empty),p.detail.hidden=p.layout==="strip"||p.options.show_details===!1||!ee.length,ee.length){let O=ee[p.selected];Ae(p.detailTitle,(p.period==="hourly"?p.date(O.date,"hour"):p.date(O.date,"full"))+(p.period==="twice_daily"?" · "+(O.is_daytime===!1?p.labels.night:p.labels.day):"")+" · "+p.conditionName(O.condition));let G={precipitation_probability:{icon:"water-outline",unit:"%",name:p.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:p.weather?.attributes?.precipitation_unit||"",name:p.labels.precipitation},wind_speed:{icon:"weather-windy",unit:p.weather?.attributes?.wind_speed_unit||"",name:p.labels.wind_speed}};for(let[D,le]of Object.entries(G)){let be=p.detailNodes[D];if(!be){let pe=X("span","sw-detail-metric"),ue=X("ha-icon"),_e=X("span");ae(ue,"icon","mdi:"+le.icon),ae(ue,"aria-hidden","true"),pe.append(ue,_e),E.appendChild(pe),be=p.detailNodes[D]={el:pe,value:_e}}let ie=Z(O[D]);be.el.hidden=ie===null,Ae(be.value,(ie===null?"—":He(p.hass,O[D]))+(ie===null||!le.unit?"":" "+le.unit)),ae(be.el,"aria-label",le.name+" · "+be.value.textContent),ae(be.el,"title",le.name)}}},p}function ss(e){ii.get(e)?.dispose(),ii.delete(e)}function ls(e,t,n){let i=ii.get(e),a=!i;i||(i=Hc(e),ii.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,Z(i.options.count)??(i.layout==="strip"?3:6))));let o=ni(n),s=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[o,s,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=o,i.numberFormat=s,i.timeZone=l;let d=o.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let g=i.options.entity||t.entity,f=n.connection;(i.entity!==g||i.connection!==f)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=g,i.connection=f,i.period=null,f?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[g];let m=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,h])=>m&h).map(([h])=>h),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),ti(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var cs=`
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

`;var ai=new WeakMap;function Kc(e,t){let n=Z(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function ds(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=Z(a.lu??a.lc),o=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function Uc(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:o=null,calmThreshold:s=0}){let l=ds(e?.[i],E=>Kc(E,r)),c=a?ds(e?.[a],Z):[],d=Array(16).fill(0),g=Array.from({length:16},()=>Array(4).fill(0)),f=Array(16).fill(0),m=Array(16).fill(null),h=0,b=0,x=t,v=null,w=null,_=0,S=0;for(;x<n;){for(;h<l.length&&l[h].time<=x;)v=l[h++].value;for(;b<c.length&&c[b].time<=x;)w=c[b++].value;let E=Math.min(n,l[h]?.time??n,c[b]?.time??n),C=E-x;if(!a||w!==null&&w>=0){if(a&&w<=s)_+=C;else if(v!==null){let p=Math.round(v/22.5)%16;if(d[p]+=C,S+=C,a&&C>0&&(f[p]+=w*C,m[p]=Math.max(m[p]??w,w),o!==null)){let P=w*o;g[p][P<5?0:P<10?1:P<20?2:3]+=C}}}x=E}let z=S?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:g,speedTotals:f,speedMaxima:m,wind:S,calm:_,covered:S+_,dominant:z,start:t,end:n}}function Jc(e){let t=ei(e,cs),n=X("div","swr-card"),i=X("div","swr-toolbar"),a=X("div","swr-tabs");ae(a,"role","group"),i.append(a);let r=X("div","swr-chart"),o=X("svg","swr-svg",!0);ae(o,"viewBox","0 0 320 320"),ae(o,"role","group");for(let A of[39,79,118]){let L=X("circle","swr-grid",!0);ae(L,"cx",160),ae(L,"cy",160),ae(L,"r",A),o.append(L)}let s=X("path","swr-grid",!0);ae(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(A,L)=>{let N=X("path","swr-band swr-band-"+L,!0);return ae(N,"aria-hidden",!0),o.append(N),N})),c=Array.from({length:16},()=>{let A=X("path","swr-sector",!0);return ae(A,"role","button"),o.append(A),A}),d=[[160,22],[298,160],[160,298],[22,160]].map(([A,L])=>{let N=X("text","swr-cardinal",!0);return ae(N,"x",A),ae(N,"y",L),o.append(N),N}),g=X("div","swr-tooltip");ae(g,"role","status"),g.hidden=!0,r.append(o,g);let f=X("div","swr-legend");ae(f,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((A,L)=>{let N=X("div","swr-legend-item"),F=X("span","swr-swatch swr-band-"+L),W=X("span");return ae(F,"aria-hidden",!0),Ae(W,A),N.append(F,W),f.append(N),W}),h=X("div","swr-legend-unit");Ae(h,"km/h"),f.append(h);let b=X("div","swr-status");ae(b,"role","status");let x=X("div","swr-footer"),v=X("div"),w=X("div","swr-frequency"),_=X("div","swr-calm"),S=X("div","swr-label"),z=X("div","swr-value");v.append(S,z);let E=X("div","swr-label"),C=X("div","swr-value");w.append(E,C);let p=X("div","swr-label"),P=X("div","swr-value");_.append(p,P),x.append(v,w,_),n.append(i,r,f,b,x),t.append(n);let y={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:o,sectors:c,bands:l,cardinals:d,tooltip:g,legend:f,legendLabels:m,status:b,footer:x,dominantLabel:S,dominantValue:z,frequencyLabel:E,frequencyValue:C,calm:_,calmLabel:p,calmValue:P,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};y.clearTimer=()=>{clearTimeout(y.timer),y.timer=null},y.active=()=>!y.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let j=y.active();return y.resize=new ResizeObserver(()=>{let A=y.active();j!==A&&(j=A,A?y.load():y.clearTimer())}),y.resize.observe(t),y.schedule=()=>{if(y.clearTimer(),y.active()&&y.directionEntity&&typeof y.hass.callWS=="function"){let A=y.cache.get(y.period),L=y.retryAt||(A?.loadedAt||Date.now())+y.refresh*1e3,N=y.inFlight?y.refresh*1e3:Math.max(1e3,L-Date.now());y.timer=setTimeout(()=>{y.active()&&y.load()},N)}},y.dispose=()=>{y.disposed=!0,y.generation++,y.clearTimer(),y.cache.clear(),y.resize.disconnect(),y.connection?.removeEventListener?.("ready",y.retryHistory),document.removeEventListener("visibilitychange",y.visibility),t.remove()},y.retryHistory=()=>{y.phase!=="error"||y.disposed||(y.retryAt=0,y.load())},y.visibility=()=>{document.hidden?y.clearTimer():y.active()&&y.load()},document.addEventListener("visibilitychange",y.visibility),n.addEventListener("click",A=>{A.stopPropagation()}),r.addEventListener("click",A=>{c.includes(A.target)||(y.selected=null,y.hovered=null,y.render())}),c.forEach((A,L)=>{let N=()=>{y.hovered=null,y.selected=y.selected===L?null:L,y.render()};A.addEventListener("pointerenter",F=>{F.pointerType!=="touch"&&(y.hovered=L,y.render())}),A.addEventListener("pointerleave",()=>{y.hovered=null,y.render()}),A.addEventListener("click",F=>{F.stopPropagation(),N()}),A.addEventListener("keydown",F=>{F.key==="Enter"||F.key===" "?(F.preventDefault(),F.stopPropagation(),N()):F.key==="Escape"&&(y.selected=null,y.hovered=null,y.render())})}),y.load=async()=>{if(y.clearTimer(),!y.active())return;if(!y.directionEntity||typeof y.hass.callWS!="function"){y.phase="configuration",y.render();return}let A=y.period,L=y.cache.get(A);if(L&&Date.now()-L.loadedAt<y.refresh*1e3){y.phase="ready",y.render(),y.schedule();return}if(y.retryAt>Date.now()){y.render(),y.schedule();return}if(y.inFlight){y.schedule();return}let N=++y.generation,F=Date.now(),W=F-A*36e5;y.inFlight=!0,y.phase=L?"ready":"loading",y.render();try{let de=await y.hass.callWS({type:"history/history_during_period",start_time:new Date(W).toISOString(),end_time:new Date(F).toISOString(),entity_ids:[...new Set([y.directionEntity,y.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(y.disposed||N!==y.generation)return;y.cache.set(A,{data:Uc(de,W,F,y),loadedAt:Date.now()}),y.retryAt=0,y.phase="ready"}catch{if(y.disposed||N!==y.generation)return;y.phase="error",y.retryAt=Date.now()+y.refresh*1e3}finally{!y.disposed&&N===y.generation&&(y.inFlight=!1,y.render(),y.schedule())}},y.format=A=>y.number.format(A),y.duration=(A,L=!1)=>{let N=Math.round(A/6e4);return N<60?y.format(N)+" min":y.format(Math.floor(N/60))+" h"+(N%60?" "+(L?y.format(N%60).padStart(2,y.format(0)):y.format(N%60)+" min"):"")},y.sectorPath=(A,L,N=6)=>{let F=(K,$)=>{let q=($-90)*Math.PI/180;return[160+K*Math.cos(q),160+K*Math.sin(q)].map(Q=>Q.toFixed(2)).join(" ")},W=A*22.5-9.5,de=A*22.5+9.5;return"M "+F(N,W)+" L "+F(L,W)+" A "+L.toFixed(2)+" "+L.toFixed(2)+" 0 0 1 "+F(L,de)+" L "+F(N,de)+" A "+N.toFixed(2)+" "+N.toFixed(2)+" 0 0 0 "+F(N,W)+" Z"},y.render=()=>{if(y.disposed)return;let A=[y.phase,y.period,y.cache.get(y.period)?.loadedAt,y.selected,y.hovered,y.formatKey,y.inFlight,y.showPeriodButtons].join("|");if(y.renderKey===A)return;y.renderKey=A,i.hidden=!y.showPeriodButtons,Ae(S,y.labels.dominant),Ae(E,y.labels.frequency),Ae(p,y.labels.calmShort),_.hidden=!y.speedEntity,ae(x,"data-has-calm",!!y.speedEntity),ae(a,"aria-label",y.labels.period),ae(o,"aria-label",y.labels.rose),[1,24,168].forEach((K,$)=>{let q=y.tabNodes[$];q||(q=X("button","swr-tab"),q.type="button",a.append(q),y.tabNodes[$]=q,q.addEventListener("click",Q=>{Q.stopPropagation(),y.period!==K&&(y.period=K,y.selected=null,y.hovered=null,y.generation++,y.inFlight=!1,y.retryAt=0,y.load())})),Ae(q,y.labels.tabs[$]),ae(q,"aria-pressed",y.period===K)}),d.forEach((K,$)=>Ae(K,y.labels.cardinals[$]));let L=y.cache.get(y.period),N=L?.data,F=y.phase==="ready"&&N?.wind>0;r.hidden=!F,b.hidden=F,g.hidden=!0;let W=F&&y.speedEntity&&y.speedFactor!==null;if(f.hidden=!W,ae(o,"data-speed-bands",!!W),ae(f,"aria-label",y.labels.speedBands),ae(n,"aria-busy",!!y.inFlight),Ae(b,y.phase==="ready"?N?.calm>0?y.labels.calm:y.labels.empty:y.labels[y.phase]||y.labels.loading),Ae(z,F?y.labels.directions[N.dominant]:y.phase==="ready"&&N?.calm>0?y.labels.calmShort:"—"),Ae(C,F?y.format(N.bins[N.dominant]/N.wind*100)+" %":"—"),Ae(P,y.speedEntity&&y.phase==="ready"&&N?.covered>0?y.duration(N.calm,!0):"—"),ae(x,"title",N&&y.phase==="ready"?y.labels.coverage+" "+y.duration(N.covered)+" / "+y.duration(N.end-N.start)+(y.speedEntity?" · "+y.labels.calmShort+" "+(N.covered>0?y.duration(N.calm):"—"):""):""),ae(x,"aria-description",x.getAttribute("title")),!F)return;let de=y.formatKey+"|"+y.speedUnit+"|"+!!W;if(y.chartData!==N||y.chartKey!==de){y.chartData=N,y.chartKey=de;let K=Math.max(...N.bins);y.sectorDetails=c.map(($,q)=>{let Q=N.bins[q],te=Q/N.wind*100,ee=y.labels.directions[q]+" · "+y.format(te)+" %",he=y.speedEntity&&Q?`
`+y.labels.mean+" : "+y.format(N.speedTotals[q]/Q)+(y.speedUnit?" "+y.speedUnit:"")+`
`+y.labels.maximum+" : "+y.format(N.speedMaxima[q])+(y.speedUnit?" "+y.speedUnit:""):"",se=ee+" · "+y.duration(Q)+he,ne=0,O=G=>Math.sqrt(36+13888*G/K);return l[q].forEach((G,D)=>{let le=W?N.speedBins[q][D]:0;ae(G,"d",le?y.sectorPath(q,O(ne+le),O(ne)):""),ne+=le}),ae($,"d",Q?y.sectorPath(q,Math.sqrt(36+13888*Q/K)):""),ae($,"tabindex",Q?0:-1),ae($,"aria-hidden",!Q),ae($,"aria-label",se),he?ee+`
`+y.labels.duration+" : "+y.duration(Q)+he:se})}c.forEach((K,$)=>{ae(K,"aria-pressed",y.selected===$),(y.hovered??y.selected)===$&&N.bins[$]&&(Ae(g,y.sectorDetails[$]),g.hidden=!1)})},y}function us(e){ai.get(e)?.dispose(),ai.delete(e)}function ps(e,t,n){let i=ai.get(e);i||(i=Jc(e),ai.set(e,i)),i.hass=n;let a=t,r=t.entity,o=a.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,d=a.show_period_buttons!==!1,g=[r,o,s].join("|"),f=i.connection!==n.connection;f&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==g||f)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=g,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let m=ni(n),h=m.toLowerCase().startsWith("fr"),b=n.locale?.number_format,x=m+"|"+b;i.formatKey!==x&&(i.number=Oe(n,1),i.formatKey=x),(!i.labels||i.french!==h)&&(i.french=h,i.labels=h?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let v=g+"|"+c;i.active()?i.loadKey!==v||!i.timer&&!i.inFlight?(i.loadKey=v,i.load()):i.render():i.clearTimer(),ti(i,n,t)}var ms=`:host {display:block; min-width:0}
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
`;var ri=[1,2,3,4,5,6],Gc=0;function we(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function cn(e,t){e.textContent!==t&&(e.textContent=t)}function Le(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&we(i,"class",t),i}var ya=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function gs(e,t,n){let i=n/(ya(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function Xc(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,ya(t,a)*.78,ya(a,n)*.56),o=gs(a,t,r),s=gs(a,n,r);i+=` L${o.join(" ")} Q${a.join(" ")} ${s.join(" ")}`}return`${i} L${n.join(" ")}`}function Yc(e,t){let n=Le("g","sf-edge",!0),i=Le("defs",void 0,!0),a=Le("linearGradient",void 0,!0);we(a,"id",t+"-light");for(let[c,d]of[["0%","0"],["66%",".88"],["100%","1"]]){let g=Le("stop","sf-reflection-color",!0);we(g,"offset",c),we(g,"stop-opacity",d),a.appendChild(g)}let r=Le("mask",void 0,!0);we(r,"id",t+"-mask"),we(r,"maskUnits","userSpaceOnUse");for(let[c,d]of[["x",0],["y",0],["width","100%"],["height","100%"]])we(r,c,d);let o=Le("path","sf-mask-stroke",!0);r.appendChild(o),i.append(a,r);let s=Le("path","sf-line",!0),l=Le("g","sf-reflections",!0);return we(l,"mask",`url(#${t}-mask)`),n.append(i,s,l),e.appendChild(n),{group:n,line:s,maskStroke:o,pulses:l,gradient:t+"-light",particles:[]}}function fs(e){let t=Le("style");t.textContent=ms;let n=Le("ha-card"),i=Le("div","sf-canvas");we(i,"role","group");let a=Le("svg","sf-wires",!0);we(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o="signature-flow-"+ ++Gc,s=f=>{f.key==="Tab"&&we(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",d=f=>{let m=(f.animation?.currentTime??0)%1e3/1e3;return f.motionDirection<0?1-m:m},g=(f,m)=>{f.animation.currentTime=Math.min((f.motionDirection<0?1-m:m)*1e3,999.9999)};r.updateMotion=f=>{let m=!!(f.direction&&!f.hidden&&f.length&&f.speed),h=r.motionPreference?.matches;if(!m||h){f.particles.forEach(z=>{we(z.flow,"display","none"),h?(z.animation?.cancel(),z.animation=null):z.animation&&z.animation.playState!=="paused"&&z.animation.pause()});return}if(!c||document.hidden){for(let{animation:z}of f.particles)z&&z.playState!=="paused"&&z.pause();return}let b=Math.min(24,Math.max(8,f.length*.6)),x=Math.min(f.demand,Math.max(1,Math.floor(f.length/(b+12)))),v=f.count!==x||f.spacedLength!==f.length,w=f.particles[0]?.animation?d(f.particles[0]):0;for(;f.particles.length<x;){let z=Le("g","sf-flow",!0),E=Le("rect","sf-reflection",!0);we(E,"fill",`url(#${f.gradient})`),we(E,"y",-2.7),we(E,"height",5.4),we(E,"rx",2.7),z.appendChild(E),z.style.setProperty("offset-path",f.motion),f.pulses.appendChild(z),f.particles.push({flow:z,reflection:E})}let _=f.direction<0?"reverse":"normal",S=f.speed/f.length;f.particles.forEach((z,E)=>{if(we(z.flow,"display",E<x?"inline":"none"),E>=x){z.animation&&z.animation.playState!=="paused"&&z.animation.pause();return}we(z.reflection,"width",b),we(z.reflection,"x",2.7-b);let C=v||!z.animation?(w+E/x)%1:d(z);z.animation?(z.motionDirection!==f.direction||v)&&(z.motionDirection!==f.direction&&z.animation.effect.updateTiming({direction:_}),z.motionDirection=f.direction,g(z,C)):(z.animation=z.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:_}),z.motionDirection=f.direction,z.rate=null,g(z,C)),z.rate!==S&&(z.animation.updatePlaybackRate(S),z.rate=S),z.animation.playState==="paused"&&z.animation.play()}),f.count=x,f.spacedLength=f.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=f=>{typeof requestAnimationFrame=="function"&&((f===void 0?ri:[f]).forEach(m=>r.fitTargets.add(m)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let m=[...r.fitTargets].filter(x=>!r.nodes[x].el.hidden),h=m.map(x=>r.nodes[x]);r.fitTargets.clear(),h.forEach(x=>{x.number.style.fontSize=""});let b=h.map(x=>{let v=x.number.getBoundingClientRect().width,w=x.value.parentElement.getBoundingClientRect().width-x.unit.getBoundingClientRect().width-2;return v>w&&w>0?parseFloat(getComputedStyle(x.value).fontSize)*w/v:null});h.forEach((x,v)=>{b[v]!==null&&(x.number.style.fontSize=b[v]+"px")}),r.updateLeftConnections(m)})))},r.updateLeftConnections=(f=[1,2,3])=>{if(!r.center)return;let m=f.filter(w=>[1,2,3].includes(w)&&!r.edges[w].hidden&&(w===2||i.classList.contains("sf-narrow")));if(!m.length)return;let{x:h,y:b}=r.center,x=i.getBoundingClientRect().left;m.map(w=>{let _=r.nodes[w],S=w===2?b:r.center[w],z=(_.unit.textContent?_.unit:_.number).getBoundingClientRect().right,E=Math.min(h-10,z-x+12);return[w,w===2?[[E,b],[h,b]]:[[E,S],[h,S],[h,b]]]}).forEach(([w,_])=>r.route(w,_))},r.draw=()=>{let f=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",f);let m=i.getBoundingClientRect();if(!m.width||!m.height)return;let h=m.width-(f?8:0);i.classList.toggle("sf-narrow",h<460),i.classList.toggle("sf-small",h<352);let b=C=>{let p=r.nodes[C].el.getBoundingClientRect();return{left:p.left-m.left,right:p.right-m.left,top:p.top-m.top,bottom:p.bottom-m.top,cx:(p.left+p.right)/2-m.left,cy:(p.top+p.bottom)/2-m.top}},x=b(1),v=b(3),w=b(5),_=m.width/2,S=m.height*r.middlePosition/100;r.center={x:_,y:S,1:x.cy,3:v.cy},we(a,"viewBox","0 0 "+m.width+" "+m.height);let z=r.route=(C,p)=>{let P=r.edges[C],y=Xc(p);if(P.line.getAttribute("d")===y)return;let j=P.length&&P.points?.length===p.length&&P.points.slice(1).every((F,W)=>F[0]===p[W+1][0]&&F[1]===p[W+1][1]),A=P.particles[0],L=j&&A?.animation?(1-d(A))*P.length:null;we(P.line,"d",y),we(P.maskStroke,"d",y);let N='path("'+y+'")';P.motion=N,P.particles.forEach(F=>F.flow.style.setProperty("offset-path",N)),P.length=P.line.getTotalLength(),P.points=p,L!==null&&P.length&&g(A,Math.max(0,Math.min(1,1-L/P.length))),r.updateMotion(P)},E=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!E&&z(1,[[_,x.bottom],[_,S]]),r.updateLeftConnections(),r.edges[5].hidden||z(5,[[_,S],[w.left,S]]),!r.edges[3].hidden&&!E&&z(3,[[_,v.top],[_,S]]);for(let C of[4,6]){if(r.edges[C].hidden)continue;let p=b(C);if(C===4){let P=r.nodes[C],y=Math.max(0,P.label.getBoundingClientRect().top-m.top-p.top),j=Math.max(P.number.getBoundingClientRect().bottom,P.unit.textContent.trim()?P.unit.getBoundingClientRect().bottom:-1/0,P.secondary.textContent.trim()?P.secondary.getBoundingClientRect().bottom:-1/0)-m.top,A=Math.max(0,p.bottom-j-y);z(C,[[p.cx,p.bottom-A],[p.cx,w.top-A]])}else z(C,[[p.cx,p.top],[p.cx,w.bottom]])}r.fitValues(),we(r.junction,"cx",_),we(r.junction,"cy",S)};for(let f of ri){let m=Le("div","sf-node sf-slot-"+f),h=Le("span","sf-icon"),b=Le("ha-icon");b.setAttribute("aria-hidden","true"),h.appendChild(b),h.appendChild(Le("ha-ripple"));let x=Le("span","sf-content"),v=Le("span","sf-label"),w=Le("span","sf-value"),_=Le("span"),S=Le("span","sf-unit");w.append(_,S);let z=Le("span","sf-secondary");for(let E of[m,w,z])E.dataset.pinIndex=String(f);x.append(v,w,z),m.append(h,x),i.appendChild(m),r.nodes[f]={el:m,icon:b,label:v,value:w,number:_,unit:S,secondary:z,iconBox:h},r.edges[f]=Yc(a,o+"-"+f)}return r.junction=Le("circle","sf-junction",!0),we(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(f=>{let{intersectionRect:m}=f.at(-1),h=m.width>0&&m.height>0;c!==h&&(c=h,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(f=>f.particles.forEach(m=>m.animation?.cancel()))},r}var wa=(e,t,n)=>Math.min(n,Math.max(t,e)),oi=new WeakMap,xs=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function Zc(e,t){if(typeof e!="string")return;if(xs.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function hs(e,t,n,i,a){let r=n[i],o=Zc(r,a),s=o&&e.states?.[o],l=typeof r=="string"&&xs.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,d,g="";if(l){let f=Z(s?.state),m=f===null?null:Z(f*(Z(i==="primary"?t.primary_scale:1)??1));if(m!==null)d=m===f?Ne(e,o).value:He(e,m,o),g=String(c??s.attributes?.unit_of_measurement??"");else{let h=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),b=(e.locale?.language||e.language||"").startsWith("fr");d=h?i==="primary"?"—":b?"Indisponible":"Unavailable":s.state}}else{let f=t[i];d=String((f&&typeof f=="object"?f.text:f)??"").trim(),d?g=String(c??""):i==="primary"&&(d="—")}return{entity:o,state:s,direct:l,value:d,unit:g}}function Qc(e,t,n,i){let a=n.direct?n.state:void 0,r=Z(a?.state),o=Z(e.primary_scale)??1,s=r===null?null:Z(r*o*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,Z(e.deadband)??0),d=e.animate===!1||s===null||Math.abs(s)<=c?0:Math.sign(s),g=(S,z)=>Z(e.animation?.[S])??Z(t.animation?.[S])??z,f=wa(Math.floor(g("max_arrows",5)),1,12),m=Math.max(1,g("reference",1e4)),h=l==="kW"?1e3:l==="MW"?1e6:1,b=Math.min(1,Math.abs(s??0)*h/m),x=1+(f-1)*b,v=i===void 0||Math.abs(x-i)>.6?Math.round(x):i,w=Math.max(1,g("speed",24)),_=d?Math.round(w*(1+1.6*Math.sqrt(b))):w;return{direction:d,demand:wa(v,1,f),speed:_}}function va(e,t,n,i,a,r){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:a[r+"tap_action"]??o,hold_action:a[r+"hold_action"]??o,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};fe(e,t,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return we(e,"aria-disabled",!l),we(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function bs(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:fn(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&Ee(t,n,i),e.badge&&e.iconBox.append(e.badge))}function ys(e,t,n,i=t){let a=oi.get(e);(!a||a.host.parentNode!==e)&&(_a(e),a=fs(e),oi.set(e,a));let r=a.hass,o=a.config===t&&a.original===i&&r&&r.language===n.language&&kt(r,n)&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let s=t.slots||{},l=b=>!!(s[b]&&s[b].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),g=l(3)||l(6),f=d===g?50:d?75:25,m=wa(Z(t.height)??310,280,600),h=!a.drawn||f!==a.middlePosition||m!==a.height;a.middlePosition=f,a.height=m,a.host.style.setProperty("--sf-full-height",m+"px"),we(a.host,"data-sf-rows",1+Number(d)+Number(g)),a.canvas.style.setProperty("--sf-middle-position",f+"%"),we(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let b of ri){let x=a.nodes[b],v=a.edges[b],w=s[b]||{},_=i.slots?.[b]||w,S=!l(b),z=S||[4,6].includes(b)&&!l(5);if((x.el.hidden!==S||v.hidden!==z)&&(h=!0),x.el.hidden=S,v.hidden=z,we(v.group,"display",z?"none":"inline"),S){v.wasHidden=!0,a.updateMotion(v);continue}if(o&&x.sourceIds&&x.sourceIds.every((W,de)=>n.states?.[W]===x.sourceStates[de])){bs(x,n,t,x.sourceIds);continue}let E=hs(n,w,_,"primary",t.entity),C=hs(n,w,_,"secondary",t.entity),p=C.value+(C.unit?" "+C.unit:""),P=String(w.name??E.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+b),y=oe(w.color,"var(--secondary-text-color, #676767)"),j=w.icon||E.state?.attributes?.icon||"mdi:flash",A=Qc(w,t,E,v.demand),L=v.wasHidden!==z||v.direction!==A.direction||v.speed!==A.speed||v.demand!==A.demand;Object.assign(v,A,{wasHidden:z}),x.el.style.getPropertyValue("--sf-color")!==y&&(x.el.style.setProperty("--sf-color",y),v.group.style.setProperty("--sf-color",y)),(x.number.textContent!==E.value||x.unit.textContent!==(E.unit?" "+E.unit:""))&&a.fitValues(b),b===4&&x.secondary.textContent!==p&&(h=!0),cn(x.label,P),cn(x.number,E.value),cn(x.unit,E.unit?" "+E.unit:""),cn(x.secondary,p),we(x.secondary,"title",p),we(x.icon,"icon",j),we(v.group,"data-direction",A.direction),L&&a.updateMotion(v);let N=[...new Set([E.entity,C.entity].filter(Boolean))];x.sourceIds=N,x.sourceStates=N.map(W=>n.states?.[W]),bs(x,n,t,N),we(x.el,"aria-label",[P,E.value+(E.unit?" "+E.unit:""),p].filter(Boolean).join(" · ")),we(x.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+P),va(x.el,n,e.host,E.entity,w,""),va(x.value,n,e.host,E.entity,w,"primary_");let F=va(x.secondary,n,e.host,C.entity,w,"secondary_");x.secondary.classList.toggle("sf-detail",!!p&&F),p||we(x.secondary,"tabindex",-1)}Fe(a.host,n,t,Ce(i)),we(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),h&&a.draw(),a.drawn=!0}function _a(e){oi.get(e)?.dispose(),oi.delete(e)}var Yt=new WeakMap,si={action:"more-info"},vs=kn+Lt+`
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
`;function dn(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function li(e){let t=Yt.get(e);t&&(Yt.delete(e),t.delegated&&Cn(e))}function ed(e,t){let n=Yt.get(e);if(n&&n.kind===t)return n;li(e);let i=u("style");i.textContent=vs;let a=u("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},Yt.set(e,n),n}function td(e,t,n){let i=Ce(t);e.badge??=u("span","badge-slot",e.card);let a=Ee(n,t,i);e.badge.replaceChildren(...a?[a]:[]),Fe(e.card,n,t,i)}function nd(e,t,n){let i=Yt.get(e);if(i?.kind!=="animation"&&(li(e),i={kind:"animation",delegated:!0,root:e},Yt.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,o)=>{i.animations[o]&&(a[o]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=ks(n,t)),Sn(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=u("style","",e),i.style.textContent=vs),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let o=e.querySelector('[data-pin-index="'+(r+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function ws(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&!!n?.states?.[e.selection_entity]&&n.states[e.selection_entity].state===(e.name??t?.attributes?.friendly_name)&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function id(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function _s(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function ks(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return Ie(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let o=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?o?"Éteinte":"Off":Number.isFinite(r)?_s(a)+" %":o?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?Ie(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function ad(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function zs(e,t,n){let i=u("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?U("mdi:lightbulb"):null;a&&i.append(a);let r=u("span","name",i),o=t==="light"?u("span","state",i):null;return{button:i,name:r,state:o,icon:a,mode:t}}function As(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:o}=ws(n,a,i),s=n.name??a?.attributes?.friendly_name??n.entity??"";M(e.name,s),e.button.disabled=!r,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",id(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:si;else{e.state.hidden=n.show_state===!1,M(e.state,ks(i,n));let c=_t(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?a?.state==="on"?oe(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=oe(n.icon_color,c?"rgb("+c.join(",")+")":d),pn(e.icon,!!c,i.themes?.darkMode),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:si}fe(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function rd(e,t,n,i){e.card.setAttribute("role","group"),e.card.setAttribute("aria-label",n.name??dn(i,"Scènes","Scenes"));let a=n.items??[],r=e.rows??=[];for(;r.length>a.length;)r.pop().button.remove();a.forEach((o,s)=>{let l=r[s];if(!l){l=r[s]=zs(e.card,"scene",s+1),l.button.className="scene-choice";let c=u("span","swatch");c.setAttribute("aria-hidden","true"),l.button.prepend(c)}As(l,t,{selection_entity:n.selection_entity,selection_light:n.selection_light,tap_action:n.tap_action,double_tap_action:n.double_tap_action,hold_action:n.hold_action??si,...o},i)})}function Ss(e,t,n,i,a){return hn(n,i,r=>{let o=e.config.entity,s=a(o,r);return s?ze(e.hass,t,o,s,n):!1})}function ka(e,t){return e.mode==="brightness"&&e.brightness_style==="graduated"&&e.entity?.startsWith("light.")&&wt(t)}function od(e,t){let n=c=>`color-mix(in srgb,hsl(${c} 100% 50%) 90%,var(--ink))`,i=Ye(e.wrap,{intervals:20,markColor:c=>n(c*360)}),{input:a,scale:r}=i;r.classList.add("hue-scale"),a.dataset.pinIndex="3",i.setBounds(0,360,1);function o(c,d){r.toggleAttribute("data-unset",c==null),r.style.setProperty("--tone",n(c??0)),i.paint(c??0,c==null?dn(e.hass,"Aucune teinte","No hue"):c+"°",d)}let s=(c,d)=>({action:"perform-action",perform_action:"light.turn_on",target:{entity_id:c},data:{hs_color:[d,100]}}),l=Ss(e,t,a,o,s);return a.addEventListener("pointerup",c=>{if(c.button!==0||a.disabled||!r.hasAttribute("data-unset"))return;let d=e.config.entity;ze(e.hass,t,d,s(d,0),a)!==!1&&o(0)}),(c,d)=>{let g=c.attributes.hs_color,m=c.state==="on"&&Number.isFinite(g?.[0])&&g[1]>0?Math.round(g[0]):null,h=m===0&&a.valueAsNumber===360?360:m;l(h,!["on","off"].includes(c.state),dn(e.hass,"Teinte","Hue")+" · "+d)}}function sd(e,t,n,i){let a=u("div","brightness",e),r=u("div","brightness-header",a),o=u("button","preset-main",r),s=U("mdi:lightbulb");u("span","icon",o).append(s);let l=u("span","name",o),c=u("output","",o),d=u("button","switch",r);d.setAttribute("role","switch"),d.dataset.pinIndex="2",a.classList.toggle("graduated",n);let g=n?Ye(a,{intervals:20,majorEvery:5,labels:!0}):null,f=g?.input??u("input","solid",a);f.type="range",f.min="0",f.max="100",f.step="1",f.dataset.pinIndex="1";function m(b,x=!1){let v=b==null?"—":b+" %";g?g.paint(b??0,v,x):(x||(f.value=String(b??0)),f.style.setProperty("--brightness",f.value+"%"),f.setAttribute("aria-valuetext",v)),M(c,v)}let h={wrap:a,button:o,name:l,icon:s,power:d};return h.updateLevel=Ss(h,t,f,m,ad),i&&(h.updateHue=od(h,t)),d.addEventListener("click",()=>{let b=h.config.entity,x=h.hass.states[b]?.state==="on";ze(h.hass,t,b,{action:"perform-action",perform_action:x?"light.turn_off":"light.turn_on",target:{entity_id:b}},d)}),h}function ld(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=_s(a),{available:o}=ws(n,a,i),s=a?.attributes?.supported_color_modes,l=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(d=>d==="onoff"||d==="unknown");e.wrap.style.setProperty("--accent",oe(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let c=n.name??a?.attributes?.friendly_name??n.entity??"";M(e.name,c),e.power.hidden=n.show_power_switch!==!0,e.power.hidden||(e.power.disabled=!n.entity?.startsWith("light.")||!["on","off"].includes(a?.state),e.power.setAttribute("aria-checked",String(a?.state==="on")),e.power.setAttribute("aria-label",dn(i,"Marche/arrêt","Power")+" · "+(a?.attributes?.friendly_name||c))),e.updateLevel(r,l,dn(i,"Luminosité","Brightness")+" · "+c),e.updateHue?.(a,c),fe(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??si})}function Cs(e,t,n){let i=t.mode||"light";if(i==="animation"){nd(e,t,n);return}let a=i==="brightness"&&t.brightness_style==="graduated",r=ka(t,n.states?.[t.entity]),o=ed(e,"hue-"+i+(a?" graduated-control":"")+(r?" color-control":"")),s=e.host;i==="brightness"?(o.control??=sd(o.card,s,a,r),ld(o.control,s,t,n)):i==="scene_grid"?rd(o,s,t,n):(o.tile??=zs(o.card,i==="scene"?"scene":"light"),As(o.tile,s,t,n)),td(o,t,n)}var ci=new WeakMap,Es=new WeakMap,Ms=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function za(e){return Array.isArray(e)?e.map(za):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,za(e[t])])):e}function cd(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!Ms(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:o,users:s,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(za(c));i.has(d)||i.set(d,c)}return i}function Aa(e,t){let n=ci.get(e);n&&(ci.delete(e),n.session?.remove(n,t))}function Ls(e){Aa(e,!1)}function Ns(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!o||!Ms(i.users,a)){Aa(e,!0);return}let s=ci.get(e);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.options===i){s.config=t,s.hass=n;return}let l=cd(i,a,r),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.signature===c){Object.assign(s,{config:t,options:i,hass:n});return}Aa(e,!0);let d={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:o,signature:c};if(ci.set(e,d),!l.size)return;let g=Es.get(o);g||Es.set(o,g=new Map);let f=JSON.stringify([a,c]),m=g.get(f);if(!m){let h=e.ownerDocument?.defaultView||window;m=br(o,a,[...l.values()],h,()=>{g.get(f)===m&&g.delete(f)}),g.set(f,m)}d.session=m,m.add(d),m.start(d)}var dd={compact:Sn,square:fo,thermostat:mr,cover:Ir,humidifier:Br,printer:no,gauge:lo,details:po,activities:zo,room:as,panel:rs,header:$o,navigation:Wo,weather:ls,wind_rose:ps,flow:ys,hue:Cs,schedule:Nr,heating:qr},ud={compact:Cn,thermostat:gr,cover:$r,humidifier:Vr,printer:io,activities:ko,room:Qn,panel:Qn,header:Xn,navigation:Xn,weather:ss,wind_rose:us,flow:_a,hue:li,schedule:Pr,heating:Fr},pd=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function md(e,t){let n=["header","navigation"].includes(t)?da(e):void 0,i=new Set([...Ce(e),...gn(e,n)]),a=new Set,r=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(r=!0),s.condition==="screen"&&typeof s.media_query=="string"&&a.add(s.media_query);for(let[l,c]of Object.entries(s))["pin","reactions"].includes(l)||(pd(c)?i.add(c):typeof c=="object"&&o(c))}}return o(e),{ids:[...i],queries:a,location:r}}var Sa=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static async getConfigElement(){return await import("./ha-signature-editor.js?v=c6ff560f201d7d60"),document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return Pa(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;ja(t,n),t=Na(t,n),this._stop(),this._config=t,this._styles=[],this._fields=Lo(t,this._styles),this._watch=md(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;if(t==="compact"&&this._config?.compact_mode==="metrics")return 2;if(t==="humidifier")return this._config?.light_entity?4:2;if(t==="hue"&&this._config?.mode==="scene_grid")return Math.max(1,Math.ceil((this._config.items?.length??0)/2));if(t==="hue"&&this._config?.mode==="brightness")return ka(this._config,this._hass?.states?.[this._config.entity])?3:2;if(t==="printer"){let n=this._config??{},{pause:i,resume:a,stop:r}=on(this._hass?.entities,n.entity);return 1+(n.camera_entity?4:0)+(n.progress_entity||n.remaining_time_entity||n.end_time_entity||n.layer_entity||n.total_layers_entity||n.stage_entity||n.filament_weight_entity?1:0)+(n.nozzle_entity||n.bed_entity||n.chamber_entity?2:0)+(n.variant==="combined"?4*Math.ceil((n.ams_tray_entities?.length??0)/4):Math.ceil((n.ams_tray_entities?.length??0)/2))+(n.pause_action||n.resume_action||n.stop_action||!n.camera_entity&&n.light_entity||i||a||r?1:0)+(n.sections?.length??0)}return t==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):t==="gauge"?4+(this._config?.sections?.length??0):t==="heating"?3+(this._config?.items?.length??0):t==="schedule"?9:t==="details"?1+(this._config?.sections?.length??0):t==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return Ta(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Ls(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],ud[this.constructor.kind]?.(this.shadowRoot),$i(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){this._stop(),this._connection=t.connection,this._templates=No(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()},t.entities),this._templateChanged=!0;let s=()=>{this._dirty=!0,this._schedule()};this._listeners.push(Da(this._config,t.connection,s));for(let l of this._watch.queries){let c=matchMedia(l);c.addEventListener("change",s),this._listeners.push(()=>c.removeEventListener("change",s))}}if(!r&&i?.entities!==t.entities&&this._templates.refreshPrecision?.(t.entities),_r(this,this._config,t),Ns(this,this._config,t),!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&kt(i,t)&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(s=>t.states[s]===i.states[s])&&(n!=="printer"||Object.values(on(t.entities,this._renderConfig?.entity)).every(s=>t.states[s]===i.states[s])))return;let o=So(this._styles,t);(this._templateChanged||o)&&(this._templateChanged=!1,this._renderConfig=this._fields.length||this._styles.length?structuredClone(this._templates.config):this._config,Co(this._renderConfig,this._styles),this._fields.length&&vi(this._config,this._renderConfig)),this._last=t,dd[n](this.shadowRoot,this._renderConfig,t,this._config)}},Ps=window.customCards??=[],js=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(mi)){let r=gi(e);customElements.get(r)||customElements.define(r,class extends Sa{static kind=e}),Ps.some(o=>o.type===r)||Ps.push({type:r,get name(){return"Signature "+(js()?t:n)},get description(){return js()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
