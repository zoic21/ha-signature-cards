/*! Signature Cards v6.42.0 | GPL-3.0-only */
var Cs={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},ln=new Map;function Ie(e,t,n=0){let i=e.locale?.number_format,a=i==="system"?void 0:Cs[i]??e.locale?.language??e.language,r=i!=="none",o=[a,r,n,t].join("|"),s=ln.get(o);return s||(s=new Intl.NumberFormat(a,{minimumFractionDigits:n,maximumFractionDigits:t,useGrouping:r,signDisplay:"negative"}),ln.size>=48&&ln.clear(),ln.set(o,s)),s}function li(e,t){let n=e.states?.[t]?.attributes,i=e.entities?.[t]?.display_precision??n?.display_precision??n?.suggested_display_precision;return Number.isInteger(i)&&i>=0&&i<=20?i:void 0}function Be(e,t,n,i){let a=li(e,n);if(a!=null)return Ie(e,a,a).format(t);let r=Math.min(20,String(t).split(/[eE]/)[0].split(".")[1]?.length??0);return Ie(e,i??20,i==null?r:0).format(t)}var xa={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function ue(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(xa,i)?`var(--${i}-color, ${xa[i]})`:globalThis.CSS?.supports("color",n)?n:t}function Q(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function va(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}var ya=new WeakMap;function Es(e){let t=ya.get(e);if(t&&t.source.length===e.length&&t.source.every((a,r)=>a.value===e[r]?.value&&a.color===e[r]?.color))return t.stops;let n=[],i=[];for(let a of e){let r=a?.value,o=a?.color;n.push({value:r,color:o});let s=Q(r),l=va(o);s!==null&&l&&i.push({at:s,rgb:l})}return i.sort((a,r)=>a.at-r.at),ya.set(e,{source:n,stops:i}),i}function Ms(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=Es(e.values);if(!n.length)return null;let i=Q(t);if(i===null)return"var(--secondary-text-color, #888)";let a=o=>`rgb(${o.join(", ")})`,r=n[0];for(let o=1;o<n.length;o++){let s=n[o];if(i<=s.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let l=(i-r.at)/(s.at-r.at);return a(r.rgb.map((c,d)=>Math.round(c+l*(s.rgb[d]-c))))}r=s}return a(r.rgb)}function wa(e,t){let n=t==="compact"||t==="hue"&&e.mode==="animation",i=e.icon_opacity_unavailable,a=i===.4||i==="0.4",r=n&&e.value_style==="button"&&e.value_background===!1,o=n&&e.secondary_swatch_attribute==="color"&&e.secondary_swatch_empty_attribute==="empty";if(!a&&!r&&!o&&!(n&&Object.hasOwn(e,"icon_rgb_outline")))return e;let s={...e};return a&&(s.dim_unavailable_icon??=!0,delete s.icon_opacity_unavailable),r&&(s.value_style="button_flat",delete s.value_background),o&&(s.show_spool_color??=!0,delete s.secondary_swatch_attribute,delete s.secondary_swatch_empty_attribute),n&&delete s.icon_rgb_outline,s}function Ke(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,s=n.states?.[r?.entity||i]?.state,l=Ms(r,s),c=ue(t.color),d=l||ue(t.background||t.color);e.style.color=l||ue(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let f=!a||["unknown","unavailable"].includes(a.state),g=Q(t.icon_opacity);i&&f&&(t.dim_unavailable_icon===!0?g=.4:t.dim_unavailable_icon==null&&(g=Q(t.icon_opacity_unavailable)??g)),e.style.opacity=g===null?"":String(Math.max(0,Math.min(1,g)))}function xt(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function yt(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||xt(e))?n:void 0}function ci(e,t){let n=r=>r.reduce((o,s,l)=>{let c=s/255,d=c<=.04045?c/12.92:((c+.055)/1.055)**2.4;return o+d*[.2126,.7152,.0722][l]},0),i=n(e);return(t==null?[255,28]:[t?28:255]).some(r=>{let o=n(e.map(s=>s*.16+r*.84));return(Math.max(i,o)+.05)/(Math.min(i,o)+.05)<3.05})}function cn(e,t,n,i){let a=t&&va(e.style.color),r=!!(a&&ci(a,n)),o=ue(i,r?"var(--secondary-text-color,#5f6368)":"");e.style.stroke=o,e.style.strokeWidth=o?"1.5px":"",e.style.paintOrder=o?"stroke fill":"",e.toggleAttribute("data-low-contrast",r)}var ui={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],schedule:["Planning","Schedule","Semaine de chauffage et détail des créneaux par jour.","Weekly heating schedule with daily time slots."],heating:["Chauffage","Heating","Comparer et régler les consignes, plannings et profils par pièce.","Compare and edit setpoints, schedules and profiles by room."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],printer:["Imprimante 3D","3D Printer","Caméra, progression, températures et filaments AMS.","Camera, progress, temperatures, and AMS filaments."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},pi=e=>"signature-"+e.replaceAll("_","-"),Ls=new Map(Object.keys(ui).map(e=>["custom:"+pi(e),e])),st=e=>Ls.get(e?.type),di={thermostat:"climate",schedule:"schedule",cover:"cover",humidifier:"humidifier",printer:"sensor"},De=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),ut={temperature_entity:"room-temperature",humidity_entity:"room-humidity"};function _a(e,t){if(e=wa(e,t),t!=="room"||!Object.keys(ut).some(i=>Object.hasOwn(e,i)))return e;let n={...e,sub_buttons:[...e.sub_buttons??[]]};for(let[i,a]of Object.entries(ut))De(e[i])&&!n.sub_buttons.some(r=>String(r?.css_class??"").split(/\s+/).includes(a))&&n.sub_buttons.push({entity:e[i],css_class:a}),delete n[i];return n}function ka(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(De),o=c=>r.find(d=>d.startsWith(c+".")),s=c=>r.find(d=>a[d]?.attributes?.device_class===c),l=c=>c?{entity:c}:{};if(e==="printer")return l(r.find(c=>c.startsWith("sensor.")&&/_print_status$/.test(c)));if(di[e])return l(o(di[e]));switch(e){case"compact":return l(n.find(De)??o("sensor")??r[0]);case"gauge":return l(r.find(c=>{let d=a[c]?.state;return typeof d=="string"&&d.trim()&&Number.isFinite(Number(d))})??o("sensor")??r[0]);case"details":{let c=o("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(o("sensor")??r[0]);case"room":{let c=[];for(let d of["temperature","humidity"]){let f=s(d);f&&c.push({entity:f,css_class:ut[d+"_entity"]})}return{sub_buttons:c}}case"heating":{let c=o("climate");return{items:c?[{entity:c}]:[]}}case"activities":{let c=o("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(o("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(o("light"))}}function Ns(e){return e?.entity?De(e.entity):!!(e?.name&&e.tap_action)}function za(e,t=st(e)){let n=st(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!De(e.entity))throw Error("Signature Cards: invalid entity.");let i=di[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="heating"){let a={entity:"climate",schedule_entity:"schedule",profiles_entity:"input_text",order_entity:"input_text",automation_entity:"automation"};if(!Array.isArray(e.items)||e.items.some(r=>!r?.entity||Object.entries(a).some(([o,s])=>r[o]!=null&&(!De(r[o])||!r[o].startsWith(s+".")))||r.profiles_entity&&r.profiles_entity===r.order_entity))throw Error("Signature Cards: each heating room needs a climate entity and distinct, valid optional helpers.")}if(n==="humidifier"&&e.light_entity&&(!De(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(n==="printer"){for(let[a,r]of[["camera_entity",/^(camera|image)\.[a-z0-9_]+$/],["light_entity",/^light\.[a-z0-9_]+$/]])if(e[a]&&!r.test(e[a]))throw Error(`Signature Cards: invalid printer ${a}.`);if(e.ams_tray_entities!=null&&(!Array.isArray(e.ams_tray_entities)||!e.ams_tray_entities.every(De)))throw Error("Signature Cards: AMS trays must be a list of entities.")}if(["thermostat","cover","schedule"].includes(n)&&e.automation_entity&&!De(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(["schedule","thermostat"].includes(n)&&e.profiles_entity&&(!De(e.profiles_entity)||!e.profiles_entity.startsWith("input_text.")))throw Error("Signature Cards: optional input_text profiles entity expected.");if(["schedule","thermostat"].includes(n)&&e.order_entity&&(!De(e.order_entity)||!e.order_entity.startsWith("input_text.")||e.order_entity===e.profiles_entity))throw Error("Signature Cards: last order requires an input_text distinct from the profiles helper.");if(n==="schedule"&&e.climate_entity&&(!De(e.climate_entity)||!e.climate_entity.startsWith("climate.")))throw Error("Signature Cards: optional climate entity expected.");if(n==="thermostat"){if(e.schedule_entity&&(!De(e.schedule_entity)||!e.schedule_entity.startsWith("schedule.")))throw Error("Signature Cards: optional schedule entity expected.");if(e.mode_entity&&!De(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.climate_controls!=null&&typeof e.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:o,badge:s}=e;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(o!=null&&(!Array.isArray(o)||o.length>3||o.some(l=>!De(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(s?.entity&&!De(s.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details","printer"].includes(n)&&e.sections!=null&&(!Array.isArray(e.sections)||e.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!Ns(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(e.range){let{entity:a,min:r,max:o,step:s=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,o,s].every(Number.isFinite)||s<=0||r>=o||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((o-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="hue"&&e.mode==="scene_grid"&&e.items!=null&&(!Array.isArray(e.items)||e.items.some(a=>!/^scene\.[a-z0-9_]+$/.test(a?.entity))))throw Error("Signature Cards: each Hue grid item needs a scene entity.");if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!De(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function Sa(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details","printer"].includes(e)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:e==="panel"&&t.variant==="room_header"&&!t.entity?.startsWith("media_player.")?{columns:"full",rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.compact_mode==="metrics"||t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var Ps=/^[a-z0-9_]+\.[a-z0-9_]+$/,js=/^(entity|entity_id|entities|entity_ids|primary|secondary|value_secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Ts={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},Aa={unavailable:{icon:"mdi:help-network-outline",color:"red"},connectivity:{icon:"mdi:lan-disconnect",color:"orange"},unifi:{icon:"mdi:router-wireless",color:"teal"},battery:{icon:"mdi:battery-low",color:"amber"},execution_errors:{icon:"mdi:script-text-outline",color:"purple"},flapping:{icon:"mdi:pulse",color:"pink"},update_available:{icon:"mdi:update",color:"blue"},coherence:{icon:"mdi:check-network-outline",color:"red"},rule:{icon:"mdi:format-list-checks",color:"red"},alert:{icon:"mdi:alert-circle",color:"red"}},qs={icon:"mdi:clock-outline",color:"orange"},fi="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",gi=new WeakMap,Ca=new WeakMap,mi=new WeakMap;function bi(e){return typeof e=="string"&&Ps.test(e)}function Ae(e){if(!e||typeof e!="object")return[];let t=gi.get(e);if(t)return t;let n=new Set;function i(r){bi(r)&&n.add(r)}function a(r,o){if(typeof r=="string"){if(js.test(o)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let s of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(r))for(let s of r)a(s,o);else if(r&&typeof r=="object")for(let[s,l]of Object.entries(r))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(s)||a(l,s)}return i(e.entity),a(e,""),t=Object.freeze([...n]),gi.set(e,t),t}function hi(e,t){let n=e?.sensors?.[t];return bi(n)?n:Ts[t]}function Kt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function un(e,t){let n=e?.alert_manager,i=st(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(s=>Kt(n,s?.alert_manager)):[];(!a||i==="header")&&r.push(n);let o=new Set;for(let s of r)s!==!1&&(o.add(hi(s,"active")),o.add(hi(s,"pending")));return[...o]}var Ea={records:new Map,truncated:!1};function Fs(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),Ea;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),Ea;let o=i.attributes?.alerts_revision;if(o!=null&&a?.revision===o&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let f of l){if(typeof f?.id!="string"||!bi(f.entity_id))continue;let[g,m]=f.id.split(":");if(!g||!m)continue;let x=g==="rule"?null:g,b={id:f.id,pack:x,rule:x?null:m},h=s.get(f.entity_id);h?h.push(b):s.set(f.entity_id,[b])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:s,truncated:c};return e.set(n,{source:i,revision:o,count:r,index:d}),d}function dn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function Os(e,t,n,i){let a=dn(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let c of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(c.pack??c.rule))continue;let d,f;if(c.pack){if(!Object.hasOwn(n?.packs||{},c.pack)&&!Object.hasOwn(a?.packs||{},c.pack))continue;d=dn(n?.packs,c.pack),f=dn(a?.packs,c.pack)}let g=[f,a,d,n];i==="pending"&&g.find(m=>m?.ignore_pending!=null)?.ignore_pending===!0||(!r||c.id<r.record.id)&&(r={record:c,policies:g})}if(!r)return null;let o=i==="pending"?qs:dn(Aa,r.record.pack??"rule")??Aa.alert,s=o.icon,l=o.color==="red"?"var(--red-color, var(--error-color, #f44336))":ue(o.color);for(let c of r.policies.reverse()){l=ue(c?.colors?.[i],l);let d=c?.icons?.[i];typeof d=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(d)&&(s=d)}return{id:r.record.id,entity:t,state:i,icon:s,color:l}}function pn(e,t,n=Ae(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=Ca.get(a);r||Ca.set(a,r=new Map);let o=!1;for(let s of["active","pending"]){let l=Fs(r,e,hi(i,s));o||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let f=Os(d,c,i,s);if(f)return{...f,truncated:o}}}return null}function Ce(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=pn(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",r),o.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${fi})`,o.style.boxShadow=`0 0 0 2px ${fi}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function Oe(e,t,n,i){let a=n?.alert_manager?.color_card===!0?pn(t,n,i):null,r=mi.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),mi.delete(e);return}let o=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${fi})`,mi.set(e,{original:o,applied:e.style.backgroundColor})}function xi(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(gi.set(t,Object.freeze([...new Set([...Ae(e),...Ae(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>xi(n,t.items?.[i])))}function $e(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function U(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function pt(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function Ma(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return U(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}var La=new WeakMap;function Ve(e,t,n,i){let a=t.states?.[n],r=i.illustration||i.image,o=La.get(e),s=[n,i.icon,!!a,a?.attributes?.icon,a?.attributes?.entity_picture,t.themes?.darkMode,typeof r=="object"?JSON.stringify(r):r];if(!o||s.some((c,d)=>c!==o.key[d])){let c=Is(t,n,i);return o?o.element.replaceWith(c):e.append(c),La.set(e,{key:s,element:c}),c}let{element:l}=o;return l.localName==="ha-state-icon"&&(l.hass=t,l.stateObj=a),l}function Is(e,t,n){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,o=r==null?null:r?a.image_dark:a.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&pt(s),c=l||pt(o)||pt(a.image)||!i&&!n.icon&&pt(s);if(!c)return Ma(e,t,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),f=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),g=r?a.index_dark??a.index:a.index,m=Number(g??0),x=!l&&(d>1||f>1);if(x&&(!Number.isInteger(m)||m<0||m>=f*d||g==="")){let v=document.createElement("span");return v.dataset.artwork="empty",v.setAttribute("aria-hidden","true"),v}let b=document.createElement("img");b.alt="",b.draggable=!1,b.decoding="async";let h=document.createElement("span");if(h.dataset.artwork=x?"atlas":"image",h.setAttribute("aria-hidden","true"),h.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",b.addEventListener("error",()=>h.replaceChildren(Ma(e,t,n)),{once:!0}),x){let v=(w,_)=>_===1?0:Math.max(-50,Math.min(50,Number(w)||0));b.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(b.style,{width:d*100+"%",height:f*100+"%",left:-(m%d*100+v(a.offset_x,d))+"%",top:-(Math.floor(m/d)*100+v(r?a.offset_y_dark??a.offset_y:a.offset_y,f))+"%"})}else b.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return b.src=c,h.append(b),h}function ke(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var yi=new WeakMap;function ge(e,t,n,i,a={}){let r=yi.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let o={hass:t,host:n,entityId:i,config:a};yi.set(e,o);let s,l,c,d=!1,f=!1,g=h=>{let v=o.config[h+"_action"];return v&&v!=="none"&&v.action!=="none"},m=h=>{e.isConnected&&!e.disabled&&ke(o.hass,o.host,o.entityId,o.config[h+"_action"],e)},x=h=>{for(let v of h.composedPath()){if(v===e)break;if(v?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||yi.has(v))return!0}return!1},b=()=>{clearTimeout(s),c=null};e.addEventListener("pointerdown",h=>{x(h)||h.button!==0||h.isPrimary===!1||(b(),f=d=!1,c=[h.clientX,h.clientY],g("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,d=!0,m("hold")},500)))}),e.addEventListener("pointermove",h=>{c&&Math.hypot(h.clientX-c[0],h.clientY-c[1])>8&&(f=!0,b())});for(let h of["pointercancel","pointerleave"])e.addEventListener(h,()=>{c&&(f=!0),b()});e.addEventListener("pointerup",b),e.addEventListener("contextmenu",h=>{!x(h)&&g("hold")&&h.preventDefault()}),e.addEventListener("click",h=>{if(!x(h)){if(h.stopPropagation(),d||f){d=f=!1;return}if(!g("double_tap")||h.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",h=>{!x(h)&&!h.repeat&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),h.stopPropagation(),m("tap"))}))}var $s=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function vt(e,t){return e.formatEntityStateToParts===t.formatEntityStateToParts&&e.formatEntityState===t.formatEntityState&&e.formatEntityAttributeValueToParts===t.formatEntityAttributeValueToParts&&e.formatEntityAttributeValue===t.formatEntityAttributeValue}function Pe(e,t,n){let i=e.states?.[t],a=n?i?.attributes?.[n]:i?.state,o=Q(a)!==null;if(o){let f=n?e.formatEntityAttributeValueToParts?.(i,n):e.formatEntityStateToParts?.(i);if(f){let g=f.map(b=>b.value).join(""),m=f.find(b=>b.type==="unit")?.value??"",x=m?f.filter(b=>b.type!=="unit").map(b=>b.value).join("").trim():g;return{text:g,value:x,unit:m,numeric:o}}}let s=o&&!n?String(i?.attributes?.unit_of_measurement??""):"";if(o&&!(n?e.formatEntityAttributeValue:e.formatEntityState)){let f=Be(e,a,n?void 0:t);return{value:f,unit:s,text:s?`${f} ${s}`:f,numeric:o}}let l=String($e(e,t,n)??"—"),c=s&&l.endsWith(s)?l.slice(0,-s.length).trimEnd():l,d=s&&!l.endsWith(s)?`${l} ${s}`:l;return{value:c,unit:s,text:d,numeric:o}}function lt(e,t,n){let i=Pe(e,t,n.attribute);return n.numeric_only&&!i.numeric?"—":i.text}function Xe(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return $s.test(r)?{text:Pe(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?Pe(e,i).text:String(t.text),entity:i}}function Ws(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function vi(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var Ds=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function Na(e){return typeof e?.condition=="string"&&(!Ds.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function Pa(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:d,...f}=e;return d.length&&(f.weekday=d),f}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=d=>({...r,entity_id:d,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function Rs(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function Bs(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function wi(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(Na(t))return i?i(t):Vs(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>wi(e,l,n,i));if(a==="and")return Rs(o);let s=Bs(o);return a==="not"&&s!==void 0?!s:s}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let o=e.states?.[r],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=Ws(e,t.state??t.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:vi(e,t.below),s=t.above==null?-1/0:vi(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],d=vi(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(d)&&d>s&&d<o})}}function Ue(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>wi(e,a,n,i)===!0):typeof t=="object"&&wi(e,t,n,i)===!0}var _i=new WeakMap;function Vs(e,t,n){return _i.get(e)?.get(JSON.stringify(Pa(t,n)))?.result}function ja(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=_i.get(t);i||_i.set(t,i=new Map);let a=new Set;function r(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(g=>r(g,l));return}if(!Na(s)){r(s.conditions,l);return}let c=Pa(s,l),d=JSON.stringify(c);if(a.has(d))return;a.add(d);let f=i.get(d);f||(f={listeners:new Set},i.set(d,f),f.subscription=Promise.resolve().then(()=>t.subscribeMessage(g=>{let m=typeof g.result=="boolean"?g.result:void 0;if(f.result!==m){f.result=m;for(let x of f.listeners)x()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),f.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(d=>o(d,l));return}let c=s.entity||l;r(s.visibility,c)}for(let s of["sub_buttons","information","items"])o(e[s],e.entity);return()=>{for(let s of a){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function u(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function L(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function mt(e,t,n,i=/\*\*([^*\n]+)\*\*/g){let a=String(t??"");if(!(e._secondaryText===a&&e._secondaryBold===n)){if(e._secondaryText=a,e._secondaryBold=n,!n||!a.includes("**")){e.textContent=a;return}e.replaceChildren(...a.split(i).map((r,o)=>{if(o%2===0)return document.createTextNode(r);let s=u("strong");return s.textContent=r,s}))}}function ft(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var wt=`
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
`,Hs=e=>e;function Ks(e,t=u("button","select-face")){let n=!t.firstChild,i=n?u("span","selector-icon",t):null,a=n?u("span","caption",t):null,r=U("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let o=u("div","sub selector"),s=u("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(t);let l=u("select","selector-fallback",o),c=[],d,f,g,m=[],x;function b(v,w){l.disabled||v===g||!c.includes(v)||e(v,w)}s.addEventListener("wa-select",v=>b(v.detail?.item?.value,t)),l.addEventListener("change",()=>{let v=l.value;l.value=g,b(v,l)});function h({values:v,value:w,label:_,caption:S,glyph:z,disabled:C=!1,optionLabel:A=Hs}){c=v;let p=JSON.stringify(c);if(p!==d||A!==f){for(let j of m)j.remove();m=c.map(j=>{let y=u("ha-dropdown-item");return y.setAttribute("value",j),L(y,A(j)),y}),s.append(...m),l.replaceChildren(...c.map(j=>new Option(A(j),j))),d=p,f=A}g=w,l.value=g;for(let j of m)j.toggleAttribute("selected",j.getAttribute("value")===g);l.disabled=t.disabled=C||!c.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",_),t.setAttribute("aria-label",_),t.title=_,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(L(a,S),z!==x&&(i.replaceChildren(...z?[U(z)]:[]),x=z),i.hidden=!z)}return{el:o,face:t,chevron:r,select:l,update:h}}function ct(e,t,n){let i,a=Ks((r,o)=>{let{hass:s,id:l,domain:c,media:d}=i;ke(s,e,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:r}:{option:r}},o)},t);return{...a,update(r,o,s,l=!1,c={}){let d=o?.split(".")[0],f=d==="media_player",g=r.states?.[o],m=g?.attributes?.[f?"source_list":"options"],x=Array.isArray(m)?m:[],b=(f?g?.attributes?.source:g?.state)??"",h=s||g?.attributes?.friendly_name||o||"—",v=n?x.includes(b)?n(b):"—":f?b:g&&$e(r,o);i={hass:r,id:o,domain:d,media:f},a.update({values:x,value:b,label:h,optionLabel:n,caption:c.show_state===!1?c.name:v||c.name||h,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(g?.state)})}}}function Je(e,{intervals:t=10,majorEvery:n=5,labels:i=!1,markColor:a}={}){let r=u("div","scale",e),o=u("div","ticks",r);o.setAttribute("aria-hidden","true");let s=u("div","graduations",o),l=i&&u("div","ruler-labels",r);l&&l.setAttribute("aria-hidden","true");let c=Array.from({length:t+1},(f,g)=>{let m=u("span","mark",s),x=g/t;m.style.setProperty("--mark",x*100+"%"),a&&(m.style.backgroundColor=a(x));let b=typeof i=="function"?i(g):g%n===0?x*100:null;if(m.toggleAttribute("data-major",b!=null),l&&b!=null){let h=u("span","",l);h.textContent=String(b),h.style.insetInlineStart=x*100+"%",x>0&&x<1&&Math.min(x,1-x)<.1&&(m.dataset.nearEdge=h.dataset.nearEdge="")}return m});u("span","knob",o);let d=u("input","ruler",r);return d.type="range",{scale:r,input:d,setBounds(f,g,m){d.min=String(f),d.max=String(g),d.step=String(m)},paint(f,g,m){m||(d.value=String(f));let x=Number(d.min),b=Number(d.max),h=Math.min(1,Math.max(0,(f-x)/(b-x)));r.style.setProperty("--position",h*100+"%"),a||c.forEach((v,w)=>v.toggleAttribute("data-reached",w/t<=h)),d.setAttribute("aria-valuetext",g)}}}function mn(e,t,n){let i=!1,a=!1,r,o=()=>{i&&(i=!1,a=!1,t(r))};return e.addEventListener("pointerdown",()=>{i=!0,a=!1}),e.addEventListener("pointercancel",o),e.addEventListener("blur",o),e.addEventListener("pointerup",()=>{i=!1}),e.addEventListener("input",()=>{e.disabled||(i=!0,a=!0,t(e.valueAsNumber,!0))}),e.addEventListener("change",()=>{i=!1,!(e.disabled||!a)&&(a=!1,n(e.valueAsNumber)===!1&&t(r))}),(s,l,c)=>{r=s,e.disabled=l,e.setAttribute("aria-label",c),l&&(i=a=!1),i||t(s)}}function Ta(e,t,n){let{powerButton:i,previous:a,play:r,next:o,mute:s,down:l,up:c}=t,d=u("div","media-keys",e),f=u("button","volume-toggle",d);f.type="button";let g=U("mdi:volume-high");f.append(g),r.classList.add("playback"),d.append(i,a,r,o);let m=u("div","media-volume graduated",e);m.id="media-volume",f.setAttribute("aria-controls",m.id);let x=U("mdi:volume-high");m.append(s,x,l,c);let b=Je(m,{intervals:12,majorEvery:3});b.setBounds(0,100,1);let h=u("output","",m),v=mn(b.input,(C,A)=>{let p=C==null?"—":C+" %";b.paint(C??0,p,A),L(h,p)},C=>n("volume_set",{volume_level:C/100},b.input)),w=!1,_;function S(){let{active:C,slider:A,level:p,disabled:j,translate:y}=_;m.hidden=!C&&!w||!A&&l.hidden,f.setAttribute("aria-expanded",String(w)),f.title=w?y("Masquer le volume","Hide volume"):y("Afficher le volume","Show volume"),f.setAttribute("aria-label",f.title);let T=p==null?null:Math.max(0,Math.min(100,Math.round(p*100)));v(T,j||!A||p==null||m.hidden,"Volume")}f.addEventListener("click",()=>{w=!w,S()}),d.addEventListener("keydown",z),m.addEventListener("keydown",z);function z(C){C.key==="Escape"&&w&&(C.stopPropagation(),w=!1,S(),f.focus())}return{update(C){_=C;let{active:A,disabled:p,slider:j}=_,y=j||!l.hidden;!y&&!s.hidden&&s.parentNode!==d&&d.prepend(s),y&&s.parentNode!==m&&m.prepend(s),f.hidden=A||!y,f.disabled=p,(f.hidden||p)&&(w=!1),g.icon=!s.hidden&&s.getAttribute("aria-pressed")==="true"?"mdi:volume-off":"mdi:volume-high",x.hidden=!s.hidden||!j,b.scale.hidden=h.hidden=!j,d.hidden=![...d.children].some(T=>!T.hidden),S()}}}function Gt(e){return e==="playing"||e==="buffering"}function fn(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),o=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||o<i)}}function it(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var Ut=new Map,Jt=new Set,gt,ki;function zi(){Jt.size&&!document.hidden?ki??=setInterval(Fa,1e3):(clearInterval(ki),ki=void 0)}function Fa(){if(!document.hidden)for(let e of Jt)Ut.get(e)?.()}function qa(){Fa(),zi()}function gn(e,t){return gt||(gt=new IntersectionObserver((n,i)=>{if(i===gt){for(let{target:a,isIntersecting:r,intersectionRect:o}of n){let s=Ut.get(a);s&&(r&&o.width>0&&o.height>0?(Jt.add(a),document.hidden||s()):Jt.delete(a))}zi()}},{threshold:Number.EPSILON}),document.addEventListener("visibilitychange",qa)),Ut.set(e,t),gt.observe(e),()=>{Ut.delete(e),Jt.delete(e),gt.unobserve(e),Ut.size||(gt.disconnect(),gt=void 0,document.removeEventListener("visibilitychange",qa)),zi()}}var Us=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),Js={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Xt(e){let t=e.entity?.split(".")[0],n=Js[t]||(Us.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function Yt(e,t="°C"){if(!hn(e))return null;let n=e.attributes;return Ci(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function Gs(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?Yt(e,n):Ci(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function Ai(e){let t=e?.attributes||{};return Ci(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function Ci(e,t,n,i,a){let[r,o,s,l]=[t,n,i,a].map(Q);if([r,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(e?.state))return null;let c=d=>Math.min(s,Math.max(o,Number((r+d*l).toFixed(10))));return{value:r,min:o,max:s,step:l,down:c(-1),up:c(1)}}function hn(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function _t(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function kt(e,t){e.setAttribute("aria-label",t),e.title=t}function Si(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Ze(e,t){return!!((e?.attributes?.supported_features||0)&t)}function bn(e,t,n){let i=t.entity,a=i?.split(".")[0],r=Xt(t),o=[],s,l,c,d,f,g=()=>ke(s,n,i,{action:"more-info"}),m=(h,v={},w)=>ke(s,n,i,{action:"perform-action",perform_action:`${a}.${h}`,target:{entity_id:i},data:v},w),x=(h,v=t)=>{t=v,s=h,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let w of o)w();e.hidden=![...e.children].some(w=>!w.hidden)};function b(h,v,w,_,S,z){let C=Si(e);return C.append(U(h)),C.addEventListener("click",_),o.push(()=>{kt(C,_t(s,v,w)),C.hidden=z?!z():!1,C.disabled=c||(S?!S():!1)}),C}if(r==="toggle"){let h=Si(e,"switch");h.setAttribute("role","switch"),h.addEventListener("click",()=>ke(s,n,i,{action:"toggle"})),o.push(()=>{kt(h,l?.attributes?.friendly_name||t.name||i),h.setAttribute("aria-checked",String(l?.state==="on")),h.disabled=c})}else if(["number","climate","humidity"].includes(r)){let S=function(A){if(d||!f||f[A]===f.value)return;d={before:f.value,timer:setTimeout(()=>{d=void 0,x(s)},5e3)};let p=f[A];x(s),m(`set_${w}`,{[w]:p})},h=r==="climate",v=r==="humidity",w=h?"temperature":v?"humidity":"value",_=()=>v?"%":h?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{f=v?Ai(l):Gs(l,h,_()),d&&d.before!==f?.value&&(clearTimeout(d.timer),d=void 0)});let z=()=>v?l?.attributes?.humidity!=null:!h||hn(l);b("mdi:minus","Diminuer","Decrease",()=>S("down"),()=>f&&f.down!==f.value&&!d,z);let C=Si(e);C.addEventListener("click",g),o.push(()=>{C.hidden=!z();let A=f?.value;C.textContent=A==null?"—":!h&&!v?Be(s,l.state,i)+(_()?" "+_():""):`${Ie(s,10).format(A)}${_()?` ${_()}`:""}`,kt(C,`${_t(s,"Détails","Details")} · ${C.textContent}`)}),b("mdi:plus","Augmenter","Increase",()=>S("up"),()=>f&&f.up!==f.value&&!d,z)}else if(r==="cover"){let v=function(w){if(l?.attributes?.assumed_state)return!0;let _=Q(l?.attributes?.current_position);return w?l?.state!=="opening"&&(_===null?l?.state!=="open":_<100):l?.state!=="closing"&&(_===null?l?.state!=="closed":_>0)},h=w=>Ze(l,w);b("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>v(!0),()=>h(1)),b("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>h(8)),b("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>v(!1),()=>h(2))}else if(r==="media"){let h=()=>Gt(l?.state),v=()=>["off","standby"].includes(l?.state),w=()=>v()?"turn_on":"turn_off",_=b("mdi:power","Marche / arrêt","Power",()=>m(w()),null,()=>!t.hide?.power_button&&Ze(l,v()?128:256)),S=b("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!v(),()=>!t.hide?.previous_button&&Ze(l,16)),z=b("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!v(),()=>!t.hide?.next_button&&Ze(l,32)),C=()=>h()?Ze(l,1)?"media_pause":"media_stop":"media_play",A=b("mdi:play","Lecture","Play",()=>m(C()),()=>!v(),()=>!t.hide?.play_pause_button&&Ze(l,h()?4097:16384));o.push(()=>{let k=C(),N={media_pause:"pause",media_stop:"stop",media_play:"play"}[k];A.firstChild.icon=`mdi:${N}`;let M=k==="media_stop"?_t(s,"Arrêter","Stop"):h()?"Pause":_t(s,"Lecture","Play");kt(A,M)});let p=b("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!v(),()=>!t.hide?.volume_button&&Ze(l,8));o.push(()=>{let k=l?.attributes?.is_volume_muted===!0;p.firstChild.icon=k?"mdi:volume-off":"mdi:volume-high",p.setAttribute("aria-pressed",String(k)),k&&kt(p,_t(s,"Rétablir le son","Unmute"))});let j=()=>!t.hide?.volume_button&&Ze(l,1024)&&!Ze(l,4),y=b("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!v(),j),T=b("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!v(),j);if(t.adaptiveMedia){let k=Ta(e,{powerButton:_,previous:S,play:A,next:z,mute:p,down:y,up:T},m);o.push(()=>k.update({active:t.mediaActive,disabled:c||v(),slider:!t.hide?.volume_button&&Ze(l,4),level:Q(l?.attributes?.volume_level),translate:(N,M)=>_t(s,N,M)}))}else{let k=document.createElement("input");k.type="range",k.min="0",k.max="100",k.step="1",e.append(k),k.addEventListener("change",()=>{m("volume_set",{volume_level:Number(k.value)/100})===!1&&(k.value=String(Math.round((Q(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let N=Q(l?.attributes?.volume_level);k.hidden=t.hide?.volume_button===!0||!Ze(l,4),k.disabled=c||v()||N===null,k.matches(":active")||(k.value=String(Math.round((N??0)*100))),kt(k,"Volume"),k.setAttribute("aria-valuetext",`${k.value} %`)})}}else if(r==="select"){let h=ct(n);e.append(h.el),o.push(()=>h.update(s,i,t.name,c,{...t,show_state:!0}))}return{update:x,dispose(){clearTimeout(d?.timer)}}}function Xs(e,{min:t,max:n,step:i=1,end_value:a}){let r=a==null?n:n+i,o=(r-t)/i,s=Number.isInteger(o)&&o>0&&o<=40?o:20,l=(r-t)/s,c=Math.max(1,Math.round(s/4)),d=Math.round(t/l);return Je(e,{intervals:s,labels(f){return f===0?t:f===s?a??n:(f+d)%c?null:Number((t+f*l).toPrecision(12))}})}function Oa(e,t,n){let{entity:i,min:a,max:r,step:o=1,end_value:s,unit:l=""}=t,c=u("div","range",e),d=u("output","range-value",c),f=t.graduated===!0?Xs(c,t):null;c.classList.toggle("graduated",!!f);let g=f?.input??u("input","range-input",c),m=u("span","range-error",c);m.hidden=!0,m.setAttribute("role","alert"),g.type="range",g.min=a,g.max=s==null?r:r+o,g.step=o;let x,b,h=!1,v;function w(A){let p=A==null?"—":A===s?s:[A,l].filter(j=>j!=="").join(" ");L(d,p),f?f.paint(g.valueAsNumber,p,!0):(c.style.setProperty("--range-fill",(Number(g.value)-a)/(Number(g.max)-a)*100+"%"),g.setAttribute("aria-valuetext",p))}let _=i.split(".")[0],S=(A,p)=>_==="input_text"?A===p:Number(A)===Q(p),z=()=>s!=null&&Number(g.value)>r?s:g.value;function C(A,p=t){t=p,c.style.setProperty("--range-accent",ue(t.color,"")),x=A;let j=x.states?.[i],y=j?.state;if(b!==void 0&&S(b,y)&&(clearTimeout(v),b=void 0),g.disabled=!j||["unknown","unavailable"].includes(y)||b!==void 0,g.setAttribute("aria-label",t.label||j?.attributes?.friendly_name||i),b!==void 0||h)return;let T=y!=null&&y!==""&&Number.isFinite(Number(y));g.value=s!=null&&y===s?g.max:T?Math.min(Number(y),r):a,w(s!=null&&y===s||T?y:null)}g.addEventListener("input",()=>{h=!0,m.hidden=!0,w(z())});for(let A of["blur","pointercancel"])g.addEventListener(A,()=>{h=!1,C(x)});return g.addEventListener("change",()=>{h=!1;let A=z();if(S(A,x.states[i]?.state)){C(x);return}if(ke(x,n,i,{action:"perform-action",perform_action:_+".set_value",target:{entity_id:i},data:{value:_==="input_text"?A:Number(A)}},g)===!1){C(x);return}b=A,g.disabled=!0,v=setTimeout(()=>{b=void 0,L(m,(x.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),m.hidden=!1,C(x)},8e3)}),{update:C,dispose(){clearTimeout(v)}}}var Ei=135,xn=36;function zt(e,t=xn,n=6){let i=u("div","scale dial-scale",e),a=u("div","ticks dial-ticks",i);a.setAttribute("aria-hidden","true");let r=Array.from({length:t+1},(o,s)=>{let l=u("span","dial-mark",a);return l.style.setProperty("--dial-rotation",String(2*s/t-1)),l.toggleAttribute("data-major",s%n===0),l});return{scale:i,ticks:a,paintDial(o){r.forEach((s,l)=>s.toggleAttribute("data-reached",o!==null&&l/t<=o))}}}var St=`
.dial-scale { position:absolute; inset:0; height:auto; margin:0; z-index:1; border-radius:50% }
.dial-ticks { position:absolute; inset:0; pointer-events:none; direction:ltr }
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit {
  position:absolute; inset:0; transform:rotate(calc(var(--dial-rotation,0) * var(--dial-sweep,${Ei}deg)));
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
`;var Mi=[[0,"#f2edf8","#b28fce","#74608b","#fdfcff"],[1,"#e8dff3","#aa87c9","#71598a","#fbf9fd"],[4,"#d3bdeb","#956cbd","#694b89","#f8f4fc"],[10,"#a984cd","#8051aa","#663c88","#f3edf9"],[15,"#875bb0","#6c4293","#5d347f","#ede4f6"],[25,"#61348b","#542979","#512676","#e7dcf3"],[50,"#482267","#421f62","#401a5f","#dac7ee"],[100,"#2e1149","#2e104b","#30144a","#c8a9e3"]];function Ys(e){if(!(e>0))return null;let t=Math.min(100,e),n=Mi.findIndex(([s])=>s>=t),i=Mi[n-1],a=Mi[n],r=100*(t-i[0])/(a[0]-i[0]),o=s=>`color-mix(in srgb, ${i[s]}, ${a[s]} ${r}%)`;return{disc:o(1),marks:o(2),label:o(3),wash:o(4),symbol:t>=12?"#fff":t>=6?"#381557":"#664183"}}function At(e){return e.fill?.dial===!0&&e.fill.enabled!==!1&&e.compact_mode!=="metrics"&&!e.range&&!e.commands_only&&!e.presence_indicators}function yn(e){return!e.type&&!e.group_name&&e.show_state===!0&&e.show_background===!1&&e.show_icon!==!0&&(!e.icon||e.show_icon===!1)}function Ia(e,t,n){let i=zt(t,20,5);e.classList.add("compact-dial");let a;return(r,o)=>{if(e.classList.toggle("dark-dial",o===!0),r!=null&&(n.style.backgroundColor="var(--disc)",n.style.color="var(--symbol)"),a===r)return;a=r,i.paintDial(r>0?r/100:null);let s=Ys(r);e.style.setProperty("--dial-tint",s?Math.min(42,4+Math.sqrt(r)*4)+"%":"0%");for(let l of["disc","marks","label","wash","symbol"])s?e.style.setProperty("--"+l,s[l]):e.style.removeProperty("--"+l)}}var $a=St+`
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
`;var V={fontFamily:'var(--signature-font-family, var(--ha-font-family-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif))',background:"var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",radius:"var(--signature-card-border-radius, 22px)",border:"1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color, #202124) 5%, transparent))",shadow:"var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / 3.5%)))",hoverOpacity:"var(--signature-card-hover-opacity, .03)"};var vn=`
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
${wt}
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
`;var Wa=`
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
`,Ct=Wa+`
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
`,Et=`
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
${Wa}
`;var wn=new WeakMap,_n={action:"more-info"},Ra={action:"none"},Zs=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function Qs(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&Zs.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function el(e){let t=Math.round(e);return(t-e===.5&&t%2===1?t-1:t)+" %"}function tl(e,t,n=Xt(t)){let{fill:i,entity:a}=t;if(!i||i.enabled===!1||n!=="none"&&n!=="toggle")return null;let r=e.states?.[a],o=Q(r?.state),s=i.reference_entity&&e.states?.[i.reference_entity],l=Q(i.reference_entity?s?.state:i.max),d=(!i.reference_entity||(r?.attributes?.unit_of_measurement??"")===(s?.attributes?.unit_of_measurement??""))&&o!==null&&l>0?100*o/l:null,f=Number.isFinite(d),g=f?Math.min(100,Math.max(0,d)):null,m=o===null||o<=0?i.empty_color:void 0,x;if(i.show_percentage===!0&&t.secondary==null){let b=Math.max(0,Q(i.min_percentage)??0);x=f&&d>=b?el(d):""}return{width:g,text:x,emptyColor:m}}function nl(e,t){if(t.state==null)return Pe(e,t.entity,t.attribute);let n=String(t.state),i=n.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);return{text:n,value:i?i[1].trim():n,unit:i?.[2]||"",numeric:Q(n)!==null||!!i}}function Da(e,t,n,i,a=!1){e.hidden=!i.text,e.classList.toggle("action",!!i.entity),e.tabIndex=i.entity?0:-1,i.entity&&ge(e,t,n,i.entity,{tap_action:_n}),mt(e,i.text,a,/\*\*([^*]+)\*\*/g)}function il(e,t,n,i,a,r,o=!1){let s=n.entity||a.entity;if(n.type==="select"){let w=ct(i);e.append(w.el),w.el.dataset.pinIndex=String(r+1);let _=u("span","sub-detail",w.face);return(S,z)=>{w.el.dataset.classes=z.css_class||"",w.el.style.maxWidth=Number.isFinite(z.width)?z.width+"px":"",w.el.classList.toggle("flat",z.show_background===!1),w.face.classList.toggle("inline-subtitle",!!z.subtitle&&z.subtitle_position==="inline"),_.hidden=!z.subtitle,L(_,z.subtitle),w.el.hidden=!Ue(S,z.visibility,s),w.update(S,s,z.name,!1,z)}}let l=n.type==="mode_badge"&&a.show_icon!==!1,c=n.type==="switch",d=(a.compact_mode==="metrics"||o&&s===a.entity)&&!l&&!c&&!!n.entity&&n.show_state!==!1,f=u("button",l?"mode-badge":c?"switch":"sub",l?t:e);f.dataset.pinIndex=String(r+1);let g=!c&&!l&&n.show_icon!==!1?u("span","sub-icon",f):null,m=c?null:u("span",d?"measurement-label":"caption",f),x=d?u("span","measurement-reading",f):null,b=x&&u("span",null,x),h=x&&u("span","measurement-unit",x);f.classList.toggle("measurement",d);let v=!c&&!l&&n.subtitle!=null?u("span","sub-detail",f):null;return c&&f.setAttribute("role","switch"),(w,_)=>{if(f.hidden=!Ue(w,_.visibility,s),f.hidden)return;let S=w.states?.[s];f.dataset.classes=_.css_class||"",f.style.width=Number.isFinite(_.width)?_.width+"px":"",f.classList.toggle("flat",_.show_background===!1||_.color_thresholds?.background===!1),v&&(v.hidden=!_.subtitle,L(v,_.subtitle));let z=g&&_.show_icon!==!1&&!!(_.icon||_.image||_.illustration||_.show_icon===!0||!_.show_state&&!_.name);g&&(g.hidden=!z);let C=_.name??(_.show_name||l||d?S?.attributes?.friendly_name:"");l&&!_.name&&(C=S?.state==="on"?"Auto":S?.state==="off"?(w.language||"").startsWith("fr")?"Manuel":"Manual":"—");let A=_.show_state??(!z&&!C&&!c),p=_.show_name===!1?"":C,j;if(d){let M=Pe(w,s,_.attribute),F=_.numeric_only&&!M.numeric;j=F?"—":M.text,L(m,p),m.hidden=!p,L(b,F?"—":M.value),L(h,M.unit),h.hidden=!M.unit||F}else j=A?lt(w,s,_):"";let y=[p,j].filter(Boolean).join(" "),T=String(y||C||S?.attributes?.friendly_name||s||"—"),k=Q(_.opacity);if(f.style.opacity=k===null?"":String(Math.max(0,Math.min(1,k))),c?f.style.setProperty("--switch-accent",ue(_.color,"")):f.style.color=ue(_.color,""),f.style.backgroundColor=!c&&(l||_.show_background!==!1)?ue(_.background,""):"",f.style.setProperty("--sub-border",ue(_.border_color,"transparent")),f.setAttribute("aria-label",[T,_.subtitle].filter(Boolean).join(" · ")),f.title=T,m&&!d&&L(m,l?T.charAt(0):y),c&&(f.disabled=!S||["unknown","unavailable"].includes(S.state),f.setAttribute("aria-checked",String(S?.state==="on"||S?.state==="locked")),f.disabled)){let M=(w.language||"").startsWith("fr")?"Indisponible":"Unavailable";f.title=T+" · "+M,f.setAttribute("aria-label",f.title)}z&&(Ve(g,w,s,_),_.color||_.icon_color||_.color_thresholds?(Ke(g,{..._,show_background:!1},w,s),_.color_thresholds&&_.color_thresholds.background!==!1&&_.show_background!==!1&&(f.style.backgroundColor=`color-mix(in srgb, ${g.style.color} 16%, var(--surface))`)):g.hasAttribute("style")&&g.removeAttribute("style"));let N=c||l?{action:"toggle"}:s?_n:Ra;ge(f,w,i,s,{..._,tap_action:_.tap_action??N})}}function al(e,t){return At(e)!==At(t)||At(t)&&e.entity!==t.entity||["compact_mode","controls","control_layout","sub_button_layout","sub_buttons_position","sub_button_columns","text_value_size","show_icon","commands_only","presence_indicators","value_style","value_background"].some(n=>e[n]!==t[n])?!0:(e.sub_buttons??[]).some((n,i)=>{let a=t.sub_buttons[i];return At(t)&&n&&a&&(yn(n)!==yn(a)||n.entity!==a.entity)?!0:n?.type!==a?.type||n?.group_name!==a?.group_name||n?.show_state!==a?.show_state||n?.show_icon!==a?.show_icon})}function rl(e,t,n){let i=u("style"),a=At(t)&&["none","toggle"].includes(Xt(t));i.textContent=vn+(a?$a:"")+(t.range?.graduated===!0?Ct:"");let r=u("ha-card"),o=t.compact_mode==="metrics";r.classList.toggle("compact-metrics",o),r.classList.toggle("commands-only",t.commands_only===!0),r.classList.toggle("presence-indicators",t.presence_indicators===!0),r.classList.toggle("controls-stacked",t.control_layout==="stacked"),r.classList.toggle("subs-below",t.sub_button_layout==="below"),r.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(r.classList.add("subs-columns"),r.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&r.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(i,r);let s=u("div","gauge",r),l=u("button","main",r),c=u("div","identity",r),d=u("span","icon-box",c),f=u(t.icon_actions?"button":"span","icon",d),g=a&&Ia(r,d,f),m=u("span","words",c),x=u("span","name",m),b=a?u("span","dial-details",m):m,h=u("button","secondary",b),v=t.tap_action?.action??t.tap_action??(t.entity?"more-info":"none");if(o&&["navigate","more-info"].includes(v)){let O=U("mdi:chevron-right");O.className="compact-chevron",c.append(O)}let w=t.value_style==="button_flat",_=(t.value_style==="button"||w)&&!!t.entity,S=t.value_secondary!=null?u("div","value-stack",r):null,z=u(t.entity?"button":"span","value",S??r),C=u("span","reading",z),A=u("span","unit",z),p=S&&u("button","value-detail",S),j=u("div","subs",r),y=u("div","controls",r);t.sub_buttons_position==="end"&&r.append(j);let T=t.range&&Oa(r,t.range,e.host);r.classList.toggle("has-range",!!T);let k=bn(y,t,e.host),N=new Map;function M(O){if(!O)return j;if(!N.has(O)){let q=u("div","lane",j);q.dataset.group=O,N.set(O,q)}return N.get(O)}let F=(t.sub_buttons??[]).map((O,q)=>{if(!O)return;let te=a&&yn(O);return il(te?b:M(O.group_name),d,O,e.host,t,q,te)});a&&b.append(h);let R,fe={root:e,config:t,rawConfig:n,card:r,update:Z,dispose(){k.dispose(),T?.dispose()}};function Z(O,q){fe.config=q;let te=Ae(q),ae=q.entity,ee=O.states?.[ae],be=Xt(q),pe=q.compact_mode==="value",ie=q.name??ee?.attributes?.friendly_name??ae??"—",I=!!ae||[q.tap_action,q.hold_action,q.double_tap_action].some(Boolean),H=q.tap_action??(ae?_n:Ra);l.hidden=!I||q.presence_indicators===!0,l.setAttribute("aria-label",String(ie)),ge(l,O,e.host,ae,{...q,tap_action:H});let K=tl(O,q,be);r.style.setProperty("--accent",ue(K?.emptyColor||q.color)),r.dataset.controlKind=be,r.classList.toggle("no-hover",q.hover===!1),r.classList.toggle("tinted",String(q.color_background).toLowerCase()==="true"),r.style.borderColor=ue(q.border_color,"");let me=Q(q.flat_button_padding);if(me!==null&&r.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,me))}px`),s.hidden=a||K?.width==null,s.hidden||r.style.setProperty("--fill",`${K.width}%`),x.hidden=q.show_name===!1,x.classList.toggle("two-lines",q.name_lines===2||!pe),L(x,String(ie)),z.hidden=!pe||q.show_state===!1||["number","climate","humidity"].includes(be)||!ae&&q.state==null,S&&(S.hidden=z.hidden),!z.hidden){let E=nl(O,q);z.classList.toggle("button",_),z.classList.toggle("flat",w||q.value_background===!1),z.classList.toggle("textual",!E.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(E.value)),ae&&(ge(z,O,e.host,ae,{tap_action:_n}),z.setAttribute("aria-label",`${ie} · ${E.text}`)),L(C,E.value),L(A,E.unit),A.hidden=!E.unit,S&&Da(p,O,e.host,Xe(O,q.value_secondary,ae))}let le=Xe(O,q.secondary,ae);K?.text!=null?le.text=K.text:q.secondary==null&&!pe&&q.show_state!==!1&&(ae||q.state!=null)&&(le.text=be==="media"&&ee?.attributes?.media_title?[ee.attributes.media_title,ee.attributes.media_artist].filter(Boolean).join(" · "):String(q.state??Pe(O,ae,q.attribute).text)),h.classList.toggle("multiline",q.multiline===!0||pe&&(q.secondary!=null||K?.text!=null)&&q.multiline!==!1),a&&h.classList.toggle("percentage",K?.text!=null),Da(h,O,e.host,le,q.secondary_bold);let se=q.show_spool_color?"color":q.secondary_swatch_attribute,ze=q.show_spool_color?"empty":q.secondary_swatch_empty_attribute,ce=ee?.attributes?.[se];if(q.show_spool_color!==!1&&se&&le.text&&!["unknown","unavailable"].includes(ee?.state)&&ee?.attributes?.[ze]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(ce)&&!(ce.length===9&&ce.endsWith("00"))){let E=u("span","secondary-swatch");E.style.backgroundColor=ce.slice(0,7),h.querySelector(".secondary-swatch")?.remove(),h.prepend(E)}else h.querySelector(".secondary-swatch")?.remove();c.hidden=!!q.commands_only||q.presence_indicators===!0,q.icon_actions&&(f.setAttribute("aria-label",q.icon_actions.label||ie),ge(f,O,e.host,ae,q.icon_actions)),Ve(f,O,ae,q);let _e=q.icon_rgb&&yt(ee),Me=_e?"rgb("+_e.join(", ")+")":K?.emptyColor;Ke(f,Me?{...q,color:Me,icon_color:Me}:Qs(q,ee,be),O,ae),f.style.stroke=_e&&ci(_e)?"var(--primary-text-color)":"",f.style.strokeWidth=f.style.stroke?"1.5px":"",a&&g(K?.width,O.themes?.darkMode),f.hidden=q.show_icon===!1,R?.remove(),R=Ce(O,q,te),R?(d.append(R),d.style.minWidth=f.hidden?"16px":""):d.style.minWidth="",d.hidden=f.hidden&&!R,F.forEach((E,P)=>E?.(O,q.sub_buttons[P]));for(let E of N.values())E.hidden=![...E.children].some(P=>!P.hidden);j.hidden=![...j.children].some(E=>!E.hidden),T?.update(O,q.range),k.update(O,q),Oe(r,O,q,te),q.commands_only&&ft(fe,!j.hidden||e.host.editMode||e.host.preview)}return fe}function kn(e,t,n,i=t){let a=wn.get(e);if(!a||a.rawConfig!==i||a.card.parentNode!==e||a.config!==t&&al(a.config,t)){let r=a?.ownsHidden;a?.dispose(),a=rl(e,t,i),a.ownsHidden=r,wn.set(e,a),r&&!t.commands_only&&ft(a,!0)}a.update(n,t)}function zn(e){let t=wn.get(e);t&&ft(t,!0),t?.dispose(),wn.delete(e)}function Sn(e,t,n,i){let a=typeof i=="string"?i:i?.action,r=u("span","mode-badge",t),o=a&&a!=="none"?u("button","mode-toggle",e):null;return r.setAttribute("role","img"),o&&r.setAttribute("aria-hidden","true"),(s,l,c,d=!1)=>{let f=l.mode_badge,g=String(f?.state??s.states?.[l.automation_entity]?.state??"").trim().toLowerCase(),m=g==="on"||g==="auto",x=["off","manuel","manual"].includes(g);if(r.hidden=!m&&!x||d&&!f,o&&(o.hidden=r.hidden),r.hidden)return;let b=m?c?"Automatique":"Automatic":c?"Manuel":"Manual";if(r.dataset.auto=String(m),L(r,m?"A":"M"),r.setAttribute("aria-label",b),o){let h=c?"Basculer le mode":"Switch mode";o.setAttribute("aria-label",`${b} · ${h}`),o.title=o.getAttribute("aria-label"),ge(o,s,n,l.automation_entity||l.entity,{tap_action:i})}}}var ol=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],Ha=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),Ba=new Map([...Ha.keys()].map((e,t)=>[e,t])),Va=e=>Ba.get(e.toLowerCase())??Ba.size;function sl(e){return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.trim()))].sort((t,n)=>Va(t)-Va(n)):[]}function Ka(e,t,n){let i=u("div","climate-footer",e),a=u("div","hvac-modes",i);a.setAttribute("role","group");let r=ol.map(([T,k,N,M])=>{let F=u("button","hvac-mode-button",a);F.dataset.mode=T,F.append(U(M));let R=u("span",null,F);return F.addEventListener("click",()=>j("hvac_mode",T,F)),{mode:T,fr:k,en:N,button:F,label:R}}),o=u("div","fan-footer",i);o.setAttribute("role","group");let s=u("span","fan-label",o);s.append(U("mdi:fan"));let l=u("span",null,s),c=u("div","fan-stepper",o),d=u("button","fan-step",c);d.append(U("mdi:minus"));let f=u("output","fan-level",c),g=u("span","fan-value",f),m=u("span","fan-bars",f);m.setAttribute("aria-hidden","true");let x=Array.from({length:3},()=>u("span",null,m)),b=u("button","fan-step",c);b.append(U("mdi:plus"));let h,v,w,_,S,z,C,A=T=>T==="hvac_mode"?v?.state:v?.attributes?.fan_mode;function p(){clearTimeout(C),z=void 0}function j(T,k,N){let M=A(T);if(N.disabled||!k||k===M||z)return;z={key:T,previous:M},C=setTimeout(()=>{p(),y()},5e3),ke(h,t,n,{action:"perform-action",perform_action:`climate.set_${T}`,target:{entity_id:n},data:{[T]:k}},N)===!1&&p(),y()}function y(){let T=A("hvac_mode"),k=v?.attributes?.hvac_modes;a.setAttribute("aria-label",_?"Mode de la climatisation":"HVAC mode");for(let{mode:q,fr:te,en:ae,button:ee,label:be}of r)ee.hidden=!Array.isArray(k)||!k.includes(q),ee.disabled=!w||!!z||ee.hidden,ee.setAttribute("aria-pressed",String(T===q)),L(be,_?te:ae);a.hidden=r.every(({button:q})=>q.hidden);let N=_?"Ventilation":"Fan speed",M=A("fan_mode"),F=S.indexOf(M),R=Ha.get(String(M).toLowerCase()),fe=S.filter(q=>q.toLowerCase()!=="auto"),Z=Math.round((fe.indexOf(M)+1)/Math.max(1,fe.length)*x.length),O=!w||T==="off"||!!z;o.hidden=!S.length,o.setAttribute("aria-label",N),o.toggleAttribute("data-disabled",!w||T==="off"),L(l,N),L(g,w?R?.[_?0:1]??M??"—":"—"),x.forEach((q,te)=>q.toggleAttribute("data-filled",w&&te<Z)),d.setAttribute("aria-label",_?"Réduire la ventilation":"Decrease fan speed"),b.setAttribute("aria-label",_?"Augmenter la ventilation":"Increase fan speed"),d.disabled=O||F<=0,b.disabled=O||F>=S.length-1,i.hidden=a.hidden&&o.hidden}return d.addEventListener("click",()=>j("fan_mode",S[S.indexOf(A("fan_mode"))-1],d)),b.addEventListener("click",()=>j("fan_mode",S[S.indexOf(A("fan_mode"))+1],b)),{update(T,k,N,M){h=T,v=k,w=N,_=M,S=sl(v?.attributes?.fan_modes),z&&(!w||A(z.key)!==z.previous)&&p(),y()},dispose:p}}var Ua=(e,t)=>Math.max(-t,Math.min(t,e)),Ja=e=>Array.from({length:xn+1},(t,n)=>{let i=2*Math.PI*n/xn;return`${50+e*Math.cos(i)}% ${50+e*Math.sin(i)}%`}),ll=`polygon(evenodd,${[...Ja(50),...Ja(27.5)].join(",")})`;function Ga(e,t){let n=u("div","dial-meter",e),i=u("div","dial-face",n),{scale:a,ticks:r,paintDial:o}=zt(i),s=u("span","dial-orbit",r);u("span","dial-knob",s);let l=u("input","ruler dial-input",a);l.type="range";let c=u("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=ll,c.addEventListener("click",x=>x.stopPropagation());let d;function f(){let x=d?.id;d=void 0,x!=null&&c.hasPointerCapture(x)&&c.releasePointerCapture(x)}function g(x){let b=i.getBoundingClientRect(),h=x.clientX-b.left-b.width/2,v=x.clientY-b.top-b.height/2;return{angle:Math.atan2(h,-v)*180/Math.PI,distance:Math.hypot(h,v)/(b.width/2)}}function m(){let x=Number(l.min),b=Number(l.max),{rotation:h,sweep:v}=d;l.valueAsNumber=x+(h+v)/(2*v)*(b-x),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",x=>{if(l.disabled||!x.isPrimary||x.button!==0)return;let{angle:b,distance:h}=g(x);if(h<.55||h>1.16)return;let v=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||Ei;Math.abs(b)>v+6||(x.preventDefault(),l.focus({preventScroll:!0}),c.setPointerCapture(x.pointerId),d={id:x.pointerId,angle:b,sweep:v,rotation:Ua(b,v)},m())}),c.addEventListener("pointermove",x=>{if(l.disabled||d?.id!==x.pointerId)return;let{angle:b,distance:h}=g(x);if(h<.35)return;let v=(b-d.angle+540)%360-180;d.rotation=Ua(d.rotation+v,d.sweep),d.angle=b,m()}),c.addEventListener("pointerup",x=>{d?.id===x.pointerId&&(f(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",f);for(let x of["pointercancel","lostpointercapture"])c.addEventListener(x,b=>{d?.id===b.pointerId&&(f(),t())});return{face:i,scale:a,input:l,setBounds(x,b,h){f(),l.min=String(x),l.max=String(b),l.step=String(h)},paint(x,b,h){h||(l.value=String(x));let v=Number(l.min),w=Number(l.max),_=Math.max(0,Math.min(1,(x-v)/(w-v)));s.style.setProperty("--dial-rotation",String(2*_-1)),o(_),l.setAttribute("aria-valuetext",b)}}}var Li=`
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
`,Xa=`${Li}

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
`,An=`
.schedule-dialog {
  position:fixed; inset:0; margin:auto; padding:0; border:0; background:transparent;
  width:min(520px,calc(100vw - 24px)); max-width:none;
  height:660px; max-height:calc(100dvh - 32px);
  border-radius:var(--signature-card-border-radius,22px); overflow:hidden;
}
.schedule-dialog > signature-schedule { height:100% }
.schedule-dialog::backdrop { background:rgb(0 0 0 / .42) }
`;var Mt="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",Ya=Et+St+`
.heading-row:has(.open-schedule) { grid-template-columns:minmax(0,1fr) auto; align-items:center }
.open-schedule {
  width:36px; align-self:stretch; min-height:30px; border-radius:var(--signature-icon-border-radius,10px);
  display:grid; place-items:center; color:var(--quiet); --mdc-icon-size:18px;
}
.open-schedule:active { background:var(--control-surface) }
${An}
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
${Mt} { position:relative; isolation:isolate; --mdc-icon-size:16px }
${Mt}::before {
  content:""; position:absolute; inset:0 4px; z-index:-1;
  box-sizing:border-box; max-width:36px; height:32px; margin:auto;
  border-radius:var(--climate-control-radius,9px); background:var(--control-surface);
}
${Mt}:active { background:transparent }
${Mt}:active::before { background:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
${Mt} ha-icon { transform:none }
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
  ${Mt}::before { border:1px solid ButtonText }
}
`;var We=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],Qe={home:["Confort","Comfort"],idle:["Éco","Eco"],night:["Nuit","Night"],away:["Absent","Away"]},et={...Qe,humidite:["Humidité","Humidity"]},Za=e=>e==="humidite"?"temperature_humide":"temperature_"+e,Qa=Object.keys(Qe).map(Za),tt=86400;function Nt(e){if(typeof e!="string")return null;if(!e.trim()||e==="unknown")return{};try{let t=JSON.parse(e);return t&&typeof t=="object"&&!Array.isArray(t)?t:null}catch{return null}}function Cn(e,t,n){let i=e?.[n];return typeof i=="number"&&i>=10&&i<=25&&Number.isInteger(i*2)?i:t[Za(n)]}function je(e){if(e==="23:59:59.999999")return tt;let t=/^(\d{1,2}):([0-5]\d)(?::([0-5]\d)(?:\.\d+)?)?$/.exec(e);if(!t)return NaN;let n=Number(t[1])*3600+Number(t[2])*60+Number(t[3]||0);return n<=tt?n:NaN}function qe(e){let t=n=>String(Math.floor(n)).padStart(2,"0");return t(e/3600)+":"+t(e%3600/60)+(e%60?":"+t(e%60):"")}function Pt(e,t=new Date){let n=new Intl.DateTimeFormat("en-GB",{timeZone:e,weekday:"long",hourCycle:"h23",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(t),i=a=>n.find(r=>r.type===a).value;return{day:We.indexOf(i("weekday").toLowerCase()),time:je([i("hour"),i("minute"),i("second")].join(":"))}}function at(e){let t=[],n=0;return e.forEach((i,a)=>{let r=je(i.from),o=je(i.to);if(!(r>=n&&o>r))throw Error("Invalid schedule");r>n&&t.push({start:n,end:r}),t.push({start:r,end:o,index:a,block:i}),n=o}),n<tt&&t.push({start:n,end:tt}),t}function Zt(e,t){let n=e[t.day].find(i=>i.start<=t.time&&t.time<i.end);for(let i=0;i<=7;i++){let a=(t.day+i)%7;for(let r of e[a])if(!(!i&&r.start<=t.time)&&(!!r.block!=!!n.block||r.block?.data?.target!==n.block?.data?.target))return{active:n,next:r,day:a,offset:i}}return{active:n}}function Lt(e){if(!e||!We.some(n=>Array.isArray(e[n])))throw Error("Missing week");let t={};for(let n of We)t[n]=[...e[n]??[]].sort((i,a)=>je(i.from)-je(a.from)),at(t[n]);return t}var jt=e=>Number.isFinite(e)||typeof e=="string"&&e.trim()!=="";function er(e,t,n,i,a,{link:r=!0,keep:o=!1}={}){if(!jt(a))throw Error("Missing target");let s=e.slice(),l=s[t];if(o&&(!l||n<je(l.from)||i>je(l.to)))throw Error("Outside slot");if(l&&r&&!o){let d=s[t-1],f=s[t+1];d&&n!==je(l.from)&&je(d.to)===je(l.from)&&(s[t-1]={...d,to:qe(n)}),f&&i!==je(l.to)&&je(f.from)===je(l.to)&&(s[t+1]={...f,from:qe(i)})}let c={...l,from:l&&je(l.from)===n?l.from:qe(n),to:l&&je(l.to)===i?l.to:qe(i)};return c.data={...l?.data,target:a},l?s[t]=c:s.push(c),o&&n>je(l.from)&&s.push({...l,to:c.from}),o&&i<je(l.to)&&s.push({...l,from:c.to}),s.sort((d,f)=>je(d.from)-je(f.from)),at(s),s}function En(e,t){return e.user?.is_admin===!0&&e.states?.[t]?.attributes?.editable===!0}async function tr(e,t){let[n,i]=await Promise.all([e.callWS({type:"config/entity_registry/get",entity_id:t}),e.callWS({type:"schedule/list"})]),a=i.find(r=>r.id&&r.id===n?.unique_id);if(!a||!a.name||n.entity_id!==t||n.platform!=="schedule"||!We.every(r=>Array.isArray(a[r])))throw Error("Schedule not found");return{source:a,week:Lt(a)}}async function Mn(e,t){if(En(e,t))try{return await tr(e,t)}catch{}let n=await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0});return{week:Lt(n.response?.[t])}}async function nr(e,t,n,i,a){if(!n||!En(e,t))throw Error("Read only");let r=await tr(e,t);if(!a())return;if(JSON.stringify(r.source)!==JSON.stringify(n))return{conflict:!0};let{name:o,icon:s}=r.source,l=await e.callWS({type:"schedule/update",schedule_id:n.id,name:o,...s?{icon:s}:{},...Lt(i)});return{source:l,week:Lt(l)}}function Ln(e,t,n,i,a,{focus:r,onSaved:o,onClose:s}={}){let l=u("dialog","schedule-dialog",e);l.setAttribute("aria-label",a);let c=u("signature-schedule",null,l);function d(){l.parentNode&&(l.close(),l.remove(),s?.())}function f(g){c.preview=e.host.preview,c.editMode=e.host.editMode,c.hass=g}return c.closeSchedule=d,c.scheduleFocus=r,c.onWeekSaved=o,c.setConfig({type:"custom:signature-schedule",entity:t.schedule_entity,climate_entity:t.entity,profiles_entity:t.profiles_entity,name:i,pin:t.pin,order_entity:t.order_entity,automation_entity:t.automation_entity,temperature_humide:t.temperature_humide,...Object.fromEntries(Qa.map(g=>[g,t[g]]))}),f(n),l.addEventListener("close",d),l.addEventListener("click",g=>{if(g.stopPropagation(),g.target!==l)return;let m=l.getBoundingClientRect();(g.clientX<m.left||g.clientX>m.right||g.clientY<m.top||g.clientY>m.bottom)&&d()}),l.addEventListener("keydown",g=>g.stopPropagation()),l.showModal(),{close:d,update:f}}var Nn=new WeakMap,ir=new Set(["unavailable","unknown"]),cl=new Set(["heating","preheating"]);function dl(e,t){let n=u("button","open-schedule",t);n.append(U("mdi:calendar-clock")),n.setAttribute("aria-haspopup","dialog");let i,a,r,o;function s(){i?.close()}return n.addEventListener("click",l=>{l.stopPropagation(),i||(i=Ln(e,a,r,o,n.title,{onClose:()=>{i=void 0}}))}),{close:s,update(l,c,d,f){r&&r.user?.id!==l.user?.id&&s(),r=l,a=c,o=d,n.title=(f?"Ouvrir le planning":"Open schedule")+" · "+o,n.setAttribute("aria-label",n.title),i?.update(r)}}}function ul(e,t,n){let i=e.host,a=t.entity,r=u("style");r.textContent=Ya;let o=u("ha-card","thermostat");e.replaceChildren(r,o);let s=u("div","heading-row",o),l=u("button","heading",s),c=u("span","icon-box",l),d=U("mdi:radiator");u("span","icon",c).append(d);let f=Sn(s,c,i,t.mode_badge?.tap_action),g=t.schedule_entity?dl(e,s):null,m=t.variant==="dial",x=m?u("div","dial-controls",o):o,b=m?Ga(x,me):null;o.toggleAttribute("data-dial",m);let h=u("span","name",l),v=m?x:u("div","controls",o),w=u("button","step decrease",v);w.append(U("mdi:minus"));let _=u("div","readings",b?.face??v),S=u("output","setpoint",_),z=u("span","reading",S),C=u("span","unit",S),A=u("span","current",_),p=u("button","step increase",v);p.append(U("mdi:plus"));let j=b??Je(o),{scale:y,input:T}=j,k=t.climate_controls?Ka(o,i,a):null,N,M,F,R,fe,Z,O,q,te,ae,ee=t.mode_buttons??[],be=ee.length?u("div","mode-footer",o):null,pe=be&&u("div","mode-controls",be);pe?.setAttribute("role","group");let ie=ee.map((se,ze)=>{let ce=u("button","mode-button",pe);ce.dataset.pinIndex=ze+1;let _e=u("span",null,ce);return ce.addEventListener("click",()=>{ce.disabled||ce.hidden||ce.getAttribute("aria-pressed")==="true"||ke(N,i,a,t.mode_buttons[ze].tap_action,ce)}),{button:ce,label:_e}});function I(){let se=ae??q??F,ze=se==null?"—":Z(se);L(z,ze),L(C,se==null?"":R),S.setAttribute("aria-label",se==null?"—":`${ze} ${R}`);let ce=q!=null;w.disabled=!M||ce||M.down===M.value,p.disabled=!M||ce||M.up===M.value,y.hidden=!M||M.min===M.max,T.disabled=y.hidden||ce,!y.hidden&&j.paint(se,`${ze} ${R}`,ae!=null)}function H(){clearTimeout(te),q=void 0}function K(se,ze){if(ae=void 0,!M||q!=null||!Number.isFinite(se)||se===M.value||se<M.min||se>M.max){I();return}ke(N,i,a,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:a},data:{temperature:se}},ze)!==!1&&(q=se,te=setTimeout(()=>{H(),I()},5e3)),I()}w.addEventListener("click",()=>K(M?.down,w)),p.addEventListener("click",()=>K(M?.up,p)),T.addEventListener("input",()=>{!M||q!=null||!Number.isFinite(T.valueAsNumber)||(ae=T.valueAsNumber,I())}),T.addEventListener("change",()=>K(T.valueAsNumber,T));function me(){ae=void 0,I()}T.addEventListener("blur",me),T.addEventListener("pointercancel",me);function le(se,ze){N=se,t=ze;let ce=N.states?.[a],_e=ce?.attributes??{},Me=!!ce&&!ir.has(ce.state),P=(N.locale?.language||N.language||"en").startsWith("fr"),D=R;R=N.config?.unit_system?.temperature||"°C",fe=Ie(N,2).format,Z=b&&R==="°C"?Ie(N,2,1).format:fe;let W=M;M=Yt(ce,R),!M||D!==R||W?.min!==M.min||W?.max!==M.max||W?.step!==M.step?(ae=void 0,H(),M&&j.setBounds(M.min,M.max,M.step)):W.value!==M.value&&H(),F=Me&&hn(ce)?Q(_e.temperature):null;let J=String(t.name||_e.friendly_name||a||"Thermostat");g?.update(N,t,J,P),L(h,J),l.disabled=!a,l.setAttribute("aria-label",J),ge(l,N,i,a,{...t,tap_action:t.tap_action??{action:"more-info"}}),T.setAttribute("aria-label",(P?"Consigne":"Setpoint")+" · "+J),w.setAttribute("aria-label",P?"Diminuer la consigne":"Decrease setpoint"),p.setAttribute("aria-label",P?"Augmenter la consigne":"Increase setpoint");let Y=!Me||ce.state==="off"?"off":cl.has(_e.hvac_action)?"heating":_e.hvac_action==="cooling"?"cooling":"idle";o.dataset.state=Y,typeof N.themes?.darkMode=="boolean"&&(o.style.colorScheme=N.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",ue(t.color,"")),d.style.color=ue(t.icon_color,""),d.icon=t.icon||_e.icon||(Y==="heating"?"mdi:fire":Y==="cooling"?"mdi:snowflake":"mdi:radiator");let ne=Me?Q(_e.current_temperature):null;if(A.hidden=ne==null,ne!=null){L(A,`${fe(ne)}°`);let re=P?"Température actuelle":"Current temperature";A.setAttribute("aria-label",`${re} · ${fe(ne)} ${R}`),A.title=A.getAttribute("aria-label")}if(k?.update(N,ce,Me,P),pe){let re=N.states?.[t.mode_entity||t.automation_entity||a],he=String(t.mode_state??re?.state??"").trim(),$=he!==""&&!ir.has(he);pe.setAttribute("aria-label",P?"Mode du thermostat":"Thermostat mode"),ie.forEach(({button:B,label:G},xe)=>{let ve=t.mode_buttons[xe],ye=String(ve.name??"").trim(),Le=String(ve.state??"").trim(),Ne=ve.tap_action?.action??ve.tap_action;L(G,ye),B.hidden=!ye||!Le||!Ne||Ne==="none",B.disabled=!Me||!$,B.setAttribute("aria-pressed",String(Me&&$&&Le===he))}),be.hidden=ie.every(({button:B})=>B.hidden)}f(N,t,P,!!be&&!be.hidden);let de=Ae(t);O?.remove(),O=Ce(N,t,de),O&&c.append(O),Oe(o,N,t,de),I()}return{rawConfig:n,isDial:m,card:o,update:le,dispose(){g?.close(),H(),k?.dispose()}}}function ar(e,t,n,i=t){let a=Nn.get(e);(!a||a.rawConfig!==i||a.isDial!==(t.variant==="dial")||a.card.parentNode!==e)&&(a?.dispose(),a=ul(e,t,i),Nn.set(e,a)),a.update(n,t)}function rr(e){Nn.get(e)?.dispose(),Nn.delete(e)}function Ni(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(a/2**(8*o))&255);let r=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let h=0;h<16;h++){let v=o+h*4;s[h]=i[v]<<24|i[v+1]<<16|i[v+2]<<8|i[v+3]}for(let h=16;h<64;h++){let v=s[h-15],w=s[h-2],_=r(v,7)^r(v,18)^v>>>3,S=r(w,17)^r(w,19)^w>>>10;s[h]=s[h-16]+_+s[h-7]+S>>>0}let[l,c,d,f,g,m,x,b]=n;for(let h=0;h<64;h++){let v=r(g,6)^r(g,11)^r(g,25),w=g&m^~g&x,_=b+v+w+t[h]+s[h]>>>0,S=r(l,2)^r(l,13)^r(l,22),z=l&c^l&d^c&d,C=S+z>>>0;b=x,x=m,m=g,g=f+_>>>0,f=d,d=c,c=l,l=_+C>>>0}[l,c,d,f,g,m,x,b].forEach((h,v)=>{n[v]=n[v]+h>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var or=Symbol("signature-reaction-dispatched"),Pi=Symbol("signature-reaction-is-current"),sr=e=>/\{[\{%#]/.test(e);function lr(e,t,n,i,a){let r=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],f=[],g=new Map,m=new Set,x=E=>{let P=Number(E);return Number.isFinite(P)&&P>0?Math.min(P,86400)*1e3:0},b=()=>r.location.pathname+r.location.search+r.location.hash,h=E=>E===!0||E===1||["true","on","yes","1"].includes(String(E).trim().toLowerCase()),v=E=>typeof E=="string"?E.trim()||null:Number.isFinite(E)?E:null,w=(E,P)=>!P||Object.entries(P).every(([D,W])=>W&&typeof W=="object"&&!Array.isArray(W)?w(E?.[D],W):JSON.stringify(E?.[D])===JSON.stringify(W)),_={capture:!0,passive:!0},S=!1,z,C=o.now(),A=!1,p,j,y=!1,T=E=>{let P=E.host,D=P.hass??E.hass,W=P._config??E.config;return P.isConnected&&!P.editMode&&!P.preview&&D?.connection===e&&D?.user?.id===t&&!!D?.user?.is_admin===E.admin&&W?.reactions===E.options},k=()=>{if(j&&T(j))return j;j=void 0;for(let E of c)if(T(E)){j=E;break}return j},N=()=>!S&&!A&&e.connected!==!1&&!!k(),M=(E,P)=>{E.warning!==P&&(E.warning=P,i.console.warn("Signature Reactions [règle "+E.number+"]: "+P))},F=E=>{if(E)try{Promise.resolve(E()).catch(()=>{})}catch{}},R=E=>{l(E.delayTimer),E.delayTimer=void 0,E.generation++;for(let P of[...m])P.entry===E&&P.cancel()},fe=(E,P,D)=>{let W=g.get(E);W||(W={active:!0,callbacks:new Set([D])},g.set(E,W),Promise.resolve(e.subscribeMessage(J=>{if(W.active&&!S)for(let Y of W.callbacks)Y(J)},P)).then(J=>{W.active?W.unsubscribe=J:F(J)}).catch(()=>{if(!(!W.active||S))for(let J of d)J.subscription===E&&M(J,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),W.callbacks.add(D)},Z=E=>{E.defaultPrevented||E.detail?.[or]?.()},O=(E,P,D)=>{let W=k();if(!N()||!W||!E?.action||E.action==="none"||E.action==="navigate"&&!pe(E.navigation_path))return;let J={action:"tap",config:{entity:W.config.entity,tap_action:E}},Y=b();J[Pi]=()=>N()&&T(W)&&b()===Y&&(!D||D()),P&&(J[or]=P),W.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:J}))},q=E=>typeof E=="string"?sr(E):E&&typeof E=="object"&&Object.values(E).some(q),te=async(E,P,D,W)=>{if(!W)return P;let J=!1,Y=E.data,ne=async re=>Array.isArray(re)?Promise.all(re.map(ne)):re&&typeof re=="object"?Object.fromEntries(await Promise.all(Object.entries(re).map(async([he,$])=>[he,await ne($)]))):typeof re!="string"||!sr(re)?re:new Promise(he=>{let $={active:!0,entry:E};m.add($);let B=G=>{$.active&&($.active=!1,l($.timer),m.delete($),F($.unsubscribe),he(G))};$.cancel=()=>{J=!0,B(void 0)},$.timer=s($.cancel,1e4),Promise.resolve(e.subscribeMessage(G=>{G?.error||!N()||D!==E.generation?$.cancel():B(G?.result)},{type:"render_template",template:re,variables:{event:{data:Y},user_id:t},report_errors:!0})).then(G=>{$.active?$.unsubscribe=G:F(G)}).catch($.cancel)}),de=await ne(P);return J?(N()&&D===E.generation&&M(E,"paramètre Jinja invalide ou indisponible ; action annulée."),null):de},ae=()=>{p&&(l(p.timer),p=null)},ee=()=>{for(let E of f)p&&(l(E.idleTimer),E.idleTimer=void 0),!E.idleTimer&&!E.idleFired&&!p&&!S&&(E.idleTimer=s(()=>{if(E.idleTimer=void 0,o.now()<C+E.idleAfter){ee();return}N()&&(E.idleFired=!0,y=!0,I(E,{}))},Math.max(0,C+E.idleAfter-o.now())))},be=()=>{let E=p;if(!(!E||!N())){if(ae(),!E.expected||b()===E.expected){let P=E.entry.generation;O(E.action,void 0,()=>E.entry.generation===P)}C=o.now(),ee()}},pe=E=>{if(typeof E!="string"||!E||!/^(\/|\?|#)/.test(E)||E.startsWith("//"))return null;try{let P=new URL(E,r.location.href);return P.origin===r.location.origin?P.pathname+P.search+P.hash:null}catch{return null}},ie=async E=>{if(!N())return;let{rule:P}=E,D=E.generation,W=await te(E,P.action,D,E.actionTemplate),J=E.returnAfter||P.return_on_false,Y=J&&(P.return_mode==="action"||!!P.return_action),ne=Y?await te(E,P.return_action,D,E.returnTemplate):null;if(!N()||D!==E.generation||!W||Y&&!ne)return;let de=W.action==="navigate"?pe(W.navigation_path):null;if(W.action==="navigate"&&!de){M(E,"destination interne invalide.");return}let re=J?p?.entry===E?p.origin:b():void 0,he=E.returnAfter,$=()=>D===E.generation;if(!J){O(W,void 0,$),C=o.now(),ee();return}let B=!1;O(W,()=>{if(B||!N()||D!==E.generation)return;if(B=!0,!de&&!Y){M(E,"le retour précédent nécessite une action de navigation.");return}let G=Y?ne:{action:"navigate",navigation_path:re,navigation_replace:!0};ae(),p={entry:E,origin:re,expected:de,action:G,deadline:he?o.now()+he:0},he&&(p.timer=s(be,he)),C=o.now(),ee()},$)},I=(E,P)=>{if(!N())return;R(E),E.data=P;let D=E.generation,W=E.delay;W?E.delayTimer=s(()=>{E.generation===D&&ie(E)},W):ie(E)},H=(E,P)=>{if(P?.error){R(E),E.seeded=!1,E.initial=!1,M(E,"template invalide ; aucune action exécutée.");return}let D=E.onChange?v(P?.result):h(P?.result),W=D!==null&&D!==!1,J=E.value,Y=E.seeded,ne=E.initial!==!1;E.initial=!1,(W||!E.onChange)&&(E.value=D),E.seeded=!0,N()&&(W&&(Y?D!==J:ne&&E.rule.fire_on_load===!0)&&I(E,{}),W||(R(E),E.rule.return_on_false&&p?.entry===E&&be()))},K=()=>{N()&&p?.expected&&b()!==p.expected&&(ae(),C=o.now(),ee())},me=E=>{if(!(E.isTrusted===!1||!N())&&(C=o.now(),y)){y=!1;for(let P of f)P.idleFired=!1;ee()}},le=()=>{A=!0;for(let E of d)E.seeded=!1,E.initial=!1,R(E)},se=()=>{A=!1;for(let E of d)E.seeded=!1;p?.deadline&&(l(p.timer),p.timer=s(be,Math.max(0,p.deadline-o.now()))),C=o.now(),ee()},ze=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],ce={add(E){l(z),c.add(E),_e&&E.host.addEventListener("hass-action",Z),p?.deadline&&p.deadline<=o.now()&&(l(p.timer),p.timer=s(be,0)),p||ee()},remove(E,P){c.delete(E),_e&&E.host.removeEventListener("hass-action",Z),j===E&&(j=void 0),c.size||(l(z),P?ce.dispose():z=s(()=>ce.dispose(),2e4))},dispose(){if(!S){S=!0,l(z),ae();for(let E of d)R(E),l(E.idleTimer);for(let E of g.values())E.active=!1,F(E.unsubscribe);for(let E of[...m])E.cancel();if(f.length)for(let E of ze)r.removeEventListener(E,me,_);_e&&(r.removeEventListener("location-changed",K),r.removeEventListener("popstate",K),r.removeEventListener("hashchange",K)),e.removeEventListener?.("disconnected",le),e.removeEventListener?.("ready",se);for(let E of c)E.host.removeEventListener("hass-action",Z);c.clear(),j=void 0,a()}}};for(let E of n){let P=E.trigger==="idle"?x(E.seconds):0,D={rule:E,number:d.length+1,generation:0,seeded:!1,onChange:E.on_change===!0,delay:x(E.delay),returnAfter:x(E.return_after),idleAfter:P,actionTemplate:q(E.action),returnTemplate:q(E.return_action)};d.push(D),E.trigger==="idle"&&f.push(D)}let _e=d.some(E=>E.returnAfter||E.rule.return_on_false),Me=!1;if(ce.start=E=>{if(!(S||Me)){if(E.hass.user?.id!==t){ce.dispose();return}Me=!0;for(let P of d)if(P.rule.trigger!=="idle"){if(P.rule.trigger==="template"){if(typeof P.rule.template!="string"||!P.rule.template.trim())continue;P.subscription="template:"+P.rule.template,fe(P.subscription,{type:"render_template",template:P.rule.template,variables:{user_id:t},report_errors:!0},D=>H(P,D));continue}E.hass.user?.is_admin&&(P.subscription="event:"+P.rule.event_type,fe(P.subscription,{type:"subscribe_events",event_type:P.rule.event_type},D=>{N()&&k()?.hass.user?.is_admin&&w(D?.data,P.rule.event_data)&&I(P,D.data||{})}))}}},f.length)for(let E of ze)r.addEventListener(E,me,_);return _e&&(r.addEventListener("location-changed",K),r.addEventListener("popstate",K),r.addEventListener("hashchange",K)),e.addEventListener?.("disconnected",le),e.addEventListener?.("ready",se),ce}var cr=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),o=r?"Code requis":"PIN required",s=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",o),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(k=>'<button type="button" data-digit="'+k+'">'+k+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let f=d.querySelector("form"),g=d.querySelector("input"),m=d.querySelector(".signature-pin-error"),x=d.querySelector("[data-reveal]"),b=d.querySelector("[data-clear]"),h=[...d.querySelectorAll("[data-digit]")],v=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=o,g.setAttribute("aria-label",s),g.placeholder=s,d.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),b.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),x.setAttribute("aria-label",c),v.setAttribute("aria-label",l),g.inputMode="none",g.readOnly=!0;let w=!1,_=!1,S=!1,z=()=>/^[0-9]+$/.test(g.value),C=()=>{g.disabled=x.disabled=w||_,h.forEach(k=>{k.disabled=w||_}),b.disabled=w||_||!g.value,v.disabled=w||_||!z()},A=()=>{g.type="password",x.setAttribute("aria-pressed","false"),x.setAttribute("aria-label",c)},p=()=>{S||(S=!0,g.value="",A(),d.open&&d.close(),d.remove(),a())},j=k=>{!w&&!_&&!S&&(g.value+=k,C(),g.focus())};h.forEach(k=>k.addEventListener("click",()=>j(k.dataset.digit))),b.addEventListener("click",()=>{g.value="",C(),g.focus()}),g.addEventListener("input",C),x.addEventListener("click",()=>{let k=g.type==="password";g.type=k?"text":"password",x.setAttribute("aria-pressed",String(k)),x.setAttribute("aria-label",k?r?"Masquer le code":"Hide PIN":c),g.focus()}),d.addEventListener("keydown",k=>{if(k.key==="Escape"){k.preventDefault(),k.stopPropagation(),p();return}w||_||k.ctrlKey||k.metaKey||k.altKey||(/^[0-9]$/.test(k.key)?(k.preventDefault(),j(k.key)):["Backspace","Delete"].includes(k.key)?(k.preventDefault(),g.value=k.key==="Delete"?"":g.value.slice(0,-1),C()):k.key==="Enter"&&k.target===g&&(k.preventDefault(),v.disabled||f.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",p);let y=k=>{let{left:N,right:M,top:F,bottom:R}=d.getBoundingClientRect();return k.target===d&&(k.clientX<N||k.clientX>M||k.clientY<F||k.clientY>R)},T=!1;d.addEventListener("pointerdown",k=>{T=y(k)}),d.addEventListener("pointercancel",()=>{T=!1}),d.addEventListener("click",k=>{let N=T&&y(k);T=!1,N&&(k.preventDefault(),k.stopPropagation(),p())}),d.addEventListener("cancel",k=>{k.preventDefault(),p()}),d.addEventListener("close",p),f.addEventListener("submit",async k=>{if(k.preventDefault(),S||w||_||!z()||!f.reportValidity())return;if(!n()){g.value="",m.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,_=!0,C();return}w=!0,m.hidden=!0;let N=g.value;g.value="",A(),C();try{let M=await i(N);if(S)return;M?(m.textContent=M,m.hidden=!1):p()}catch{if(S)return;m.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{w=!1,S||(C(),g.focus())}}),C(),e.append(d);try{d.showModal(),g.focus()}catch{p()}return{dialog:d,dismiss:p}},ji=`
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
`;var Tt=new WeakMap,dr=["hass-action","hass-more-info"];function ur(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function Ti(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var pl=[...new Set([...ji.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function ml(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of pl)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=ji,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function pr(e,t,n,i){let{host:a,options:r,user:o}=e,{index:s,available:l}=Ti(a,t);if(!l)return;if(!ur(r,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:d}=ml(a),f=e.hass.language||e.hass.locale?.language||"en",g=f.startsWith("fr"),m=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?Ni(String(r.code)):null),x={};return e.pending=x,new Promise((b,h)=>{let v=()=>{let S=Ti(a,t);return Tt.get(a)===e&&e.pending===x&&S.available&&S.index===s&&(!i||i())&&(!a.hass||a.hass.user?.id===o&&a.hass.connection===e.connection)};x.current=v;let _=cr({root:c,lang:f,available:v,onDismiss:()=>{e.pending===x&&(e.pending=void 0),d.remove(),b()},onSubmit:S=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return g?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(Ni(S)!==m.toLowerCase())return g?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!v())return g?"Commande expirée.":"Action expired.";try{b(n())}catch(z){h(z)}}});x.dismiss=_.dismiss})}function qi(e,t,n){let i=Tt.get(e);return i?pr(i,t??e,n):n()}function Fi(e){let t=Tt.get(e);if(t){Tt.delete(e),t.pending?.dismiss();for(let n of dr)e.removeEventListener(n,t.intercept,!0)}}function mr(e,t,n){let i=t.pin,a=Tt.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(Fi(e),!i||i.enabled===!1)return;let r=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(r.delete(s))return;let l=s.composedPath()[0],{index:c}=Ti(e,l);if(!ur(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let d=structuredClone(s.detail);if(d&&typeof d=="object")for(let f of Object.getOwnPropertySymbols(s.detail))d[f]=s.detail[f];pr(o,l,()=>{let f=new CustomEvent(s.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});r.add(f),l.dispatchEvent(f)},d?.[Pi])},Tt.set(e,o);for(let s of dr)e.addEventListener(s,o.intercept,!0)}var ht=e=>!!e&&!["unknown","unavailable"].includes(e.state),qt={manual:["Manuel","Manual"],pending:["En attente","Pending"],window:["Fenêtre ouverte","Window open"],override:["Forçage","Override"],rule:["Règle","Rule"],humidity:et.humidite,vacation:["Vacances","Vacation"],away:Qe.away,night:Qe.night,anticipation:["Retour anticipé","Preheating"],schedule:["Planning","Schedule"]};function Pn(e,t){let n=t[e.entity];if(!ht(n))return{};let i=t[e.automation_entity];if(i?.state==="off")return{source:"manual"};if(e.automation_entity&&i?.state!=="on")return{};let a=Nt(t[e.order_entity]?.state);if(!a||typeof a.order!="string")return{};if(a.manual===!0)return{source:"manual"};if(a.resume===!0)return{source:"pending"};let r=a.source==="rule"&&typeof a.rule=="string"?a.rule.trim():"";if(a.pending===!0)return r?{source:"pending",name:r}:{source:"pending"};let o=n.attributes?.temperature,s=n.state==="off"?"off":Number.isFinite(o)?n.state+";"+o:"";if(!s||!a.order)return{};if(a.order!==s)return{source:"manual"};let{source:l,profile:c,entity:d}=a,f=l==="override"&&typeof d=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(d)?t[d]?.attributes?.friendly_name:r||void 0;return{source:l,profile:c,name:f}}var fl={manual:"manual",window:"window",humidity:"humidite",vacation:"vacances",night:"night",away:"away",override:"home"};function fr(e,t,n){let{source:i,profile:a,name:r}=Pn(e,t);if(typeof i!="string"||!Object.hasOwn(qt,i))return;let o=qt[i][n],s=fl[i];if(i==="pending"&&r)return{caption:o+" · "+r,tone:s};if(i==="manual")return{caption:n?"Manual setting":"Réglage manuel",tone:s};if(i==="away"||i==="night")return{caption:n?o+" mode":"Mode "+o,tone:s};if(["schedule","anticipation","override","rule"].includes(i)){if((a==="fixed"||typeof a=="string"&&Object.hasOwn(et,a))&&(s=a),i==="rule")return{caption:r||o,tone:s};let l=r||(s==="fixed"?n?"Fixed":"Fixe":et[s]?.[n]);if(l)return{caption:o+" · "+l,tone:s}}return{caption:o,tone:s}}var jn=[...Object.keys(Qe),"vacances","avance_h"];function gr(e){let t=e?.avance_h,n=e?.vacances;if(!(!Number.isFinite(n)||n<10||n>25||!Number.isInteger(2*n)))return Number.isFinite(t)&&t>=0&&t<=24&&Number.isInteger(2*t)?t:0}async function hr(e,t){let n;if(!t.length)return new Map;try{n=(await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0})).response}catch{n={},await Promise.all(t.map(async a=>{try{n[a]=(await Mn(e,a)).week}catch{}}))}let i=new Map;for(let a of t)if(n?.[a])try{let r=Lt(n[a]);i.set(a,We.map(o=>at(r[o])))}catch{}return i}function rt(e,t,n,i,a){let r=u("button",t,e);return a?(r.setAttribute("aria-label",n),r.title=n,r.append(U("mdi:"+a))):L(r,n),r.onclick=i,r}function Oi(e,t,n,i,a=!1){let r=u("div","time-field",e);L(u("span","caption",r),t);let o=u("div","digits",r);function s(f,g,m){o.childElementCount&&L(u("span",null,o),":");let x=u("select",null,o);x.setAttribute("aria-label",t+" · "+f);for(let b=0;b<g;b++)x.add(new Option(String(b).padStart(2,"0"),b));return x.value=m,x}let l=s(i("heures","hours"),a?25:24,Math.floor(n/3600)),c=s(i("minutes","minutes"),60,Math.floor(n%3600/60)),d=n%60?s(i("secondes","seconds"),60,n%60):null;return r.append(U("mdi:clock-outline")),r.onclick=f=>{if(!f.target.closest("select")){l.focus();try{l.showPicker?.()}catch{}}},()=>{for(let f of d?[c,d]:[c])f.disabled=l.value==="24",f.disabled&&(f.value=0);return Number(l.value)*3600+Number(c.value)*60+Number(d?.value||0)}}function Tn(e,t,n=!1){let i=u("label","check",e),a=u("input",null,i);return a.type="checkbox",a.checked=n,L(u("span",null,i),t),a}function br(e,t){if(e===tt)return t("Journée entière","All day");if(e%60)return qe(e);let n=e%3600/60;return e<3600?n+" min":Math.floor(e/3600)+" h"+(n?" "+String(n).padStart(2,"0"):"")}var Ii={home:"home-outline",idle:"leaf",night:"weather-night",away:"door-open",fixed:"thermometer",vacances:"beach",avance_h:"clock-start"};function xr(e,t,n,i,a,r,o=!1){let s=o?" · "+t:"",l=u("div","adjust",e),c=rt(l,"decrease",a("Diminuer","Decrease")+s,()=>g(-1),"minus"),d=u("input",null,l);d.type="number",d.inputMode="decimal",d.step=o?i.step:"any",d.min=i.min,d.max=i.max,d.setAttribute("aria-label",t+" ("+i.unit+")"),d.value=n??"",L(u("span",null,l),i.unit);let f=rt(l,"increase",a("Augmenter","Increase")+s,()=>g(1),"plus");function g(m){let x=Number.isFinite(d.valueAsNumber)?d.valueAsNumber+m*i.step:i.min;d.value=Math.max(i.min,Math.min(i.max,Number(x.toFixed(3)))),r()}return()=>{let m=d.valueAsNumber;return c.disabled=m<=i.min,f.disabled=m>=i.max,d.validity.valid?m:NaN}}function $i(e,t,n){for(let i of e.querySelectorAll(".profile-temp")){let a=t(i.parentElement.dataset.tone);L(i,Number.isFinite(a)?n(a):""),i.hidden=!Number.isFinite(a)}}function gl(e,{row:t,t:n,reading:i,temp:a,bounds:r},o){let s=t.block?.data?.target,l=typeof s=="string"&&Object.hasOwn(Qe,s),c=t.block?jt(s)?l?s:typeof s=="number"?"fixed":"custom":null:"home",d=c,f=n("Profil","Profile");L(u("strong","profile-heading",e),f);let g=u("div","profile-grid",e);g.setAttribute("role","group"),g.setAttribute("aria-label",f);let m=[];function x(A,p){let j=rt(g,"choice","",()=>{d=A,o()});j.dataset.tone=A,Ii[A]&&j.append(U("mdi:"+Ii[A])),L(u("span","choice-name",j),p);let y=U("mdi:check");return y.className="tick",j.append(y),m.push(j),j}for(let[A,p]of Object.entries(Qe)){let j=x(A,n(...p));u("strong","profile-temp",j)}$i(g,i,a);let b=x("fixed",n("Fixe","Fixed")),h=u("strong",null,b),v=s==="humidite"?n("Conserver l’ancien créneau","Keep existing slot"):String(s);c==="custom"&&x("custom",v);let w=u("div","fixed-value",e),_=n("Température fixe","Fixed temperature");L(u("span","caption",w),_);let S=[i(c),r.current,i("home")].find(A=>Number.isFinite(A)&&A>=r.min&&A<=r.max),z=xr(w,_,typeof s=="number"?s:S,r,n,o);return{originalName:l?n(...Qe[s]):c==="fixed"?a(s):s==="humidite"?n("le profil existant","existing profile"):s,read(){for(let p of m)p.setAttribute("aria-pressed",String(p.dataset.tone===d));w.hidden=d!=="fixed";let A=z();if(L(h,Number.isFinite(A)?a(A):"—"),d==="fixed"){if(!Number.isFinite(A))throw Error();return A}return d==="custom"?s:d}}}function hl(e,t,n){let{row:i,blocks:a,dayNames:r,day:o,t:s}=t,l=u("div","slot-heading",e);L(u("strong",null,l),r[o]);let c=u("span","caption",l),d=u("div","slot-actions",l),f=u("div","slot-editor",e),g=u("div","times",f),m=Oi(g,s("Début","Start"),i.start,s),x=Oi(g,s("Fin","End"),i.end,s,!0),b=gl(f,t,n),h=a[i.index-1],v=a[i.index+1],w=h&&je(h.to)===i.start,_=v&&je(v.from)===i.end,S=w||_?Tn(f,s("Ajuster les créneaux voisins","Adjust adjacent slots"),!0):null,z=Tn(f,""),C=!1;z.oninput=()=>{C=!0};let A=u("div","confirm",e),p="edit",j;function y(T){if(p=T,f.hidden=d.hidden=p!=="edit",A.replaceChildren(),p==="split"){let k=Math.floor((i.start+i.end)/120)*60;j=Oi(A,s("Heure de séparation","Split time"),k,s),L(u("div","pending-action",A),s("Les deux créneaux garderont le même profil.","Both slots will keep the same profile."))}p==="delete"&&L(u("strong",null,A),s("Supprimer ce créneau ?","Delete this slot?")),n()}if(i.block){if(jt(i.block.data?.target)&&i.end-i.start>=120){let T=rt(d,"split",s("Diviser le créneau","Split slot"),()=>y("split"),"content-cut");L(u("span",null,T),s("Diviser","Split"))}rt(d,"delete",s("Supprimer le créneau","Delete slot"),()=>y("delete"),"trash-can-outline")}return{back:()=>p==="edit"?t.cancel():y("edit"),read(T){if(L(T,p==="delete"?s("Supprimer","Delete"):p==="split"?s("Diviser","Split"):s("Enregistrer","Save")),T.classList.toggle("danger",p==="delete"),p!=="edit"&&L(c,qe(i.start)+" – "+qe(i.end)),p==="delete")return a.filter((te,ae)=>ae!==i.index);if(p==="split"){let te=j();if(!(i.start<te&&te<i.end))throw Error();let ae=a.slice();return ae.splice(i.index,1,{...i.block,to:qe(te)},{...i.block,from:qe(te)}),ae}let k=m(),N=x();L(c,i.block?N>k?br(N-k,s):"—":s("Nouveau créneau","New slot"));let M=b.read(),F=k>i.start,R=N<i.end,Z=i.block&&k>=i.start&&N<=i.end&&k<N&&(F||R)&&jt(i.block.data?.target)&&M!==i.block.data.target,O=w&&k!==i.start||_&&N!==i.end;if(z.parentElement.hidden=!Z,Z){C||(z.checked=!O||F&&R);let te=F&&R?s("avant et après","before and after"):F?s("avant","before"):s("après","after");L(z.nextElementSibling,s("Garder ","Keep ")+b.originalName+" "+te)}let q=Z&&z.checked;return S&&(S.parentElement.hidden=q||!O),M===null?null:er(a,i.index,k,N,M,{link:!!S?.checked,keep:q})}}}function yr(e,t){let{week:n,day:i,row:a,dayNames:r,t:o,zone:s,preview:l,cancel:c,submit:d}=t,f=u("div","editing",e),g=u("fieldset",null,f),m=n[We[i]],x,b=c;if(a){g.setAttribute("aria-label",r[i]);let z=hl(g,{...t,blocks:m},S);x=()=>({[We[i]]:z.read(_)}),b=z.back}else{L(u("legend",null,g),r[i]+" · "+o("Copier la journée","Copy day")),L(u("div","pending-action",g),o("Remplacer les jours sélectionnés","Replace the selected days"));let z=u("div","targets",g),C=We.map((A,p)=>p!==i&&Tn(z,r[p]));x=()=>Object.fromEntries(We.filter((A,p)=>C[p]?.checked).map(A=>[A,m]))}let h=t.actions??g,v=u("div","validation",h);v.setAttribute("role","status");let w=u("div","edit-footer",h);rt(w,"cancel",o("Annuler","Cancel"),b);let _=rt(w,"save",o("Enregistrer","Save"),()=>{let z=S();!z||_.disabled||d(z,_,g,v)});function S(){try{let z=x();if(Object.entries(z).some(([k,N])=>!N||N.some(M=>!jt(M.data?.target)&&!n[k].includes(M)))){l(n),_.disabled=!0,L(v,a?z[We[i]]?o("Attribue un profil au créneau voisin avant de l’ajuster.","Assign a profile to the adjacent slot before adjusting it."):o("Choisis un profil ou une température fixe.","Choose a profile or a fixed temperature."):o("Attribue un profil à chaque créneau avant de copier la journée.","Assign a profile to each slot before copying the day."));return}let C={...n,...z},A=Pt(s),p=k=>at(k[We[A.day]]).find(N=>N.start<=A.time&&N.end>A.time).block,j=p(n),y=p(C),T=!!j!=!!y||j?.data?.target!==y?.data?.target;return L(v,T?o("Le créneau actif change. Le chauffage peut repasser en Auto.","The current slot changes. Heating may switch back to Auto."):""),l(C),_.disabled=!Object.keys(z).length||JSON.stringify(C)===JSON.stringify(n),C}catch{l(n),_.disabled=!0,L(v,o("Vérifie les horaires, les chevauchements et la température.","Check the times, overlapping slots and temperature."))}}return g.oninput=g.onchange=S,S(),f}function vr(e,{data:t,attributes:n,reading:i,t:a,actions:r,cancel:o,submit:s}){let l=u("div","editing",e),c=u("fieldset","profile-editor",l);L(u("legend",null,c),a("Températures des profils","Profile temperatures")),L(u("span","caption",c),a("Pour tous les créneaux de cette pièce.","For every slot in this room."));let d={min:10,max:25,step:.5,unit:"°C"};function f(j,y,T,k,N=d){let M=u("div","profile-row",j);return M.dataset.tone=y,M.append(U("mdi:"+Ii[y])),L(u("strong",null,M),T),xr(M,T,k,N,a,p,!0)}let g=Object.entries(Qe).map(([j,y])=>[j,f(c,j,a(...y),i(j))]),m=i("vacances"),x=Number.isFinite(m),b=u("div","vacation",c),h=Tn(b,a("Vacances","Vacation"),x),v=u("div","vacation-settings"),w=f(v,"vacances",a("Température","Temperature"),m??Math.min(17,i("away")??17)),_=f(v,"avance_h",a("Anticipation","Lead time"),Number.isFinite(t.avance_h)?t.avance_h:x?0:2,{min:0,max:24,step:.5,unit:"h"}),S=u("span","caption",v);h.onchange=()=>{h.checked?(b.append(v),v.scrollIntoView({block:"nearest"})):v.remove()},x&&b.append(v);let z=u("div","validation",r??c);z.setAttribute("role","status");let C=u("div","edit-footer",r??c);rt(C,"cancel",a("Annuler","Cancel"),o);let A=rt(C,"save",a("Enregistrer","Save"),()=>{let j=p();A.disabled||s(j,A,c,z)});function p(){let j=g.map(([M,F])=>[M,F()]),y={...t,...Object.fromEntries(j)};if(h.checked){y.vacances=w(),y.avance_h=_();let M=y.avance_h===24?"24 h":br(y.avance_h*3600,a);L(S,y.avance_h>0?a("Reprise du planning "+M+" avant le retour.","Schedule resumes "+M+" before your return."):a("Aucune anticipation.","No early restart."))}else x&&(delete y.vacances,delete y.avance_h);let T=JSON.stringify(y),k=[...T].length,N=j.some(([,M])=>!Number.isFinite(M))||h.checked&&!Number.isFinite(y.vacances)?a("Saisis des températures de 10 à 25 °C par pas de 0,5 °C.","Enter temperatures from 10 to 25 °C in 0.5 °C steps."):h.checked&&!Number.isFinite(y.avance_h)?a("Choisis de 0 à 24 h par pas de 30 min.","Choose 0 to 24 h in 30-minute steps."):k>(n?.max??255)||k<(n?.min??0)?a("Vérifie la longueur autorisée par l’assistant Texte.","Check the text helper length limits."):"";return L(z,N),A.disabled=!!N||T===JSON.stringify(t),T}return c.oninput=c.onchange=p,p(),l}var Fn=new WeakMap,Wi=[["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"],["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]],wr=e=>e/tt*100+"%",en=e=>{let t=e?.data?.target;return e?typeof t=="number"?"fixed":Object.hasOwn(et,t)?t:"custom":"gap"},Qt=e=>!!e&&!["unknown","unavailable"].includes(e.state),_r=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function qn(e,t,n,i,a){let r=u("button","icon-button "+t,e);return r.append(U("mdi:"+n)),r.setAttribute("aria-label",i),r.title=i,r.onclick=a,r}function bl(e,t,n,i){let a=e.host,r=t.entity,o=_r(i),s=($,B)=>o?B:$,l=Wi[o],c=i.config?.time_zone,d=i.config?.unit_system?.temperature||"°C",f=Ie(i,2).format,g=$=>f($)+" "+d,m,x,b=$=>Cn(x,t,$),h=$=>{if(!$)return s("Hors plage","Outside schedule");let B=$.data?.target;if(typeof B=="number")return g(B);if(!Object.hasOwn(et,B))return String(B??s("Actif","Active"));let G=b(B);return et[B][o]+(Number.isFinite(G)?" · "+g(G):"")},v,w,_,S,z,C,A,p,j,y,T,k=!!a.scheduleFocus?.profiles,N=a.scheduleFocus?.day,M=u("style");L(M,Xa);let F=u("ha-card","schedule");F.classList.toggle("modal",!!a.closeSchedule),e.replaceChildren(M,F);let R=u("div","header",F),fe=U("mdi:calendar-clock");u("span","icon",R).append(fe);let Z=u("div","title",R),O=u("div","name",Z),q=u("div","caption",Z);q.setAttribute("role","status");let te=u("div","setpoint",R),ae=qn(R,"refresh","refresh",s("Actualiser","Refresh"),J);ae.hidden=k,a.closeSchedule&&qn(R,"close","close",s("Fermer","Close"),a.closeSchedule);let ee=a.closeSchedule?u("div","modal-body",F):F,be=u("div","summary",ee),pe=u("div","current",be),ie=u("div","next",be),I=u("div","notice",ee);I.setAttribute("role","status");let H=u("div","week",ee),K=u("div","axis",H);for(let $ of[0,6,12,18,24])L(u("span",null,K),$+" h");let me=We.map(($,B)=>{let G=u("button","day",H);G.setAttribute("aria-label",l[B]),G.onclick=()=>{_=B,W()},L(u("span","weekday",G),l[B].slice(0,3));let xe=u("span","track",G);return{button:G,track:xe}}),le=u("div","detail",ee),se=a.closeSchedule?u("fieldset","modal-actions",F):null;function ze($){v=$,w=$&&We.map(B=>at($.week[B]))}function ce($){$.forEach((B,G)=>{let{button:xe,track:ve}=me[G];xe.setAttribute("aria-pressed",String(G===_)),xe.disabled=!!S,xe.toggleAttribute("data-today",G===y.day),ve.replaceChildren();for(let{start:ye,end:Le,block:Ne}of B){let Te=u("span","segment",ve);Te.style.width=wr(Le-ye),Te.dataset.tone=en(Ne),Te.title=qe(ye)+" – "+qe(Le)+" · "+h(Ne)}G===y.day&&(u("span","marker",ve).style.left=wr(y.time))})}function _e($){let{active:B,next:G,day:xe,offset:ve}=Zt($,y);if(pe.replaceChildren(),ie.replaceChildren(),L(u("span","caption",pe),s("Prévu maintenant","Scheduled now")),L(u("strong",null,pe),h(B.block)),G){let ye=qe(G.start),Le=ve?(ve===1?s("Demain","Tomorrow"):l[xe])+" · "+ye:s("À ","At ")+ye;L(u("span","caption",ie),Le),L(u("strong",null,ie),h(G.block))}else L(u("span","caption",ie),s("Prochain changement","Next change")),L(u("strong",null,ie),s("Aucun","None"))}let Me=()=>!a.preview&&!a.editMode,E=()=>Me()&&!!v?.source&&En(i,r),P=()=>Me()&&d==="°C"&&!!t.profiles_entity&&!!m;function D($){if(se?.childElementCount&&(se.replaceChildren(),ee.scrollTop=0),le.replaceChildren(),le.hidden)return;let B=E(),G=P(),xe=u("div","bar",le);if($){let ve=u("div",null,xe);L(u("strong",null,ve),l[_]),B||L(u("span","caption",ve),s("Créneaux en lecture seule","Read-only time slots"))}if(B||G){let ve=u("div","day-tools",xe);if(G){let ye=s("Profils","Profiles"),Le=qn(ve,"profiles","tune-variant",ye,()=>ne());L(u("span",null,Le),ye),Le.disabled=!x}B&&$?.some(ye=>ye.block)&&qn(ve,"copy","content-copy",s("Copier la journée","Copy day"),()=>de())}for(let ve of $??[]){let{start:ye,end:Le,block:Ne}=ve,Te=u(B?"button":"div","slot",le);Te.dataset.tone=en(Ne),y.day===_&&ye<=y.time&&Le>y.time&&Te.setAttribute("aria-current","time"),u("span","dot",Te),L(u("span","hours",Te),qe(ye)+" – "+qe(Le)),L(u("span","profile",Te),h(Ne)),B&&(Te.append(U(Ne?"mdi:pencil-outline":"mdi:plus")),Te.onclick=()=>de(ve))}}function W(){let $=!S&&_===y?.day;y=Pt(c);let B=i.states?.[r],G=i.states?.[t.climate_entity];fe.icon=t.icon||"mdi:calendar-clock",typeof i.themes?.darkMode=="boolean"&&(F.style.colorScheme=i.themes.darkMode?"dark":"light"),L(O,t.name||B?.attributes?.friendly_name||r||s("Planning","Schedule"));let xe=!k&&!!t.climate_entity&&!!t.order_entity;if(q.classList.toggle("origin",xe),xe){let Ne=fr({entity:t.climate_entity,order_entity:t.order_entity,automation_entity:t.automation_entity},i.states??{},o),Te=Ne?.caption||s("Origine indisponible","Source unavailable");L(q,Te),q.dataset.tone=Ne?.tone||"",q.title=s("Origine de la consigne","Setpoint source")+" · "+Te}else L(q,k?s("Profils de chauffage","Heating profiles"):s("Planning hebdomadaire","Weekly schedule")),delete q.dataset.tone,q.removeAttribute("title");if(te.hidden=!t.climate_entity,!te.hidden){let Ne=G?.attributes?.temperature,Te=Qt(G)?G.state==="off"?s("Arrêt","Off"):Number.isFinite(Ne)?g(Ne):"—":"—";te.replaceChildren(),L(u("span","caption",te),s("Consigne","Setpoint")),L(u("strong",null,te),Te)}let ve=i.states?.[t.profiles_entity];if(m!==ve&&(m=ve,x=d==="°C"?Nt(ve?.state):null,S==="slot"&&$i(le,b,g)),k){H.hidden=be.hidden=!0,!S&&P()&&x&&ne(),L(I,S?"":s("Profils indisponibles","Profiles unavailable"));return}let ye=Qt(B)&&!!v;H.toggleAttribute("data-editing",S==="slot"),H.hidden=!ye||S==="profiles",be.hidden=!ye,le.hidden=!ye&&!P()&&S!=="profiles",se&&(se.hidden=le.hidden),ae.disabled=A||!!S,L(I,r?Qt(B)?j?s("Lecture impossible. Réessaie avec Actualiser.","Cannot read the schedule. Try refreshing."):v?t.profiles_entity&&!x?s("Profils indisponibles. Valeurs de secours affichées.","Profiles unavailable. Showing fallback values."):"":s("Chargement…","Loading…"):s("Planning indisponible","Schedule unavailable"):s("Choisis une entité de planning.","Select a schedule entity.")),_==null?_=We[N]?N:y.day:$&&(_=y.day);let Le=[v,t,_,y.day,Math.floor(y.time/60),E(),P(),B,ve];T&&Le.every((Ne,Te)=>Ne===T[Te])||(T=Le,ye&&_e(w),!S&&(ye&&ce(w),D(ye?w[_]:void 0)))}async function J(){if(!(k||C||S||A||!Qt(i.states?.[r]))){A=!0,j=!1,W();try{ze(await Mn(i,r))}catch{ze(void 0),j=!0}finally{A=!1,C||W()}}}function Y(){if(k)return a.closeSchedule();S=!1,T=void 0,W()}function ne(){if(!P()||z||!x)return;let $=t.profiles_entity,{state:B,attributes:G}=m;S="profiles",le.replaceChildren(),k||W();let xe=vr(le,{data:x,attributes:G,reading:b,t:s,actions:se,cancel:Y,submit:(ve,ye,Le,Ne)=>qi(a,ye,async()=>{if(!(z||C||!Me()||!ye.isConnected)){if(!P()||t.profiles_entity!==$||i.states?.[$]?.state!==B){L(Ne,s("Profils modifiés ailleurs. Annule puis rouvre les profils.","Profiles changed elsewhere. Cancel and reopen profiles."));return}z=Le.disabled=!0,se&&(se.disabled=!0);try{await i.callService("input_text","set_value",{entity_id:$,value:ve}),C||Y()}catch{C||L(Ne,s("Enregistrement impossible. Vérifie l’assistant Texte et tes droits.","Cannot save. Check the text helper and permissions."))}finally{z=Le.disabled=!1,se&&(se.disabled=!1)}}})});se?ee.scrollTop=0:xe.scrollIntoView({block:"nearest"})}function de($){if(!E()||z||A)return;S=$?"slot":"copy",T=void 0,H.toggleAttribute("data-editing",!!$),ae.disabled=!0,le.replaceChildren();let B=i.states?.[t.climate_entity]?.attributes,G={unit:d,min:B?.min_temp??(d==="°F"?45:10),max:B?.max_temp??(d==="°F"?95:35),step:B?.target_temp_step>0?Number(B.target_temp_step):d==="°F"?1:.5,current:B?.temperature},xe=yr(le,{week:v.week,day:_,row:$,dayNames:l,t:s,reading:b,temp:g,bounds:G,zone:c,actions:se,preview:ve=>ce(We.map(ye=>at(ve[ye]))),cancel:Y,submit:(ve,ye,Le,Ne)=>qi(a,ye,async()=>{if(z||C||!E()||!ye.isConnected)return;let Te=Ht=>{z=Le.disabled=Ht,se&&(se.disabled=Ht)};Te(!0);let ba=()=>!C&&E()&&Qt(i.states?.[r])&&ye.isConnected;try{let Ht=await nr(i,r,v.source,ve,ba);if(!ba())return;if(Ht.conflict){L(Ne,s("Planning modifié ailleurs. Annule puis actualise avant de réessayer.","Schedule changed elsewhere. Cancel and refresh before retrying."));return}ze(Ht),a.onWeekSaved?.(w),S=!1,W()}catch{C||L(Ne,s("Enregistrement impossible. Vérifie le planning et tes droits.","Could not save. Check the schedule and your permissions."))}finally{Te(!1)}})});se?ee.scrollTop=Math.max(0,ee.scrollHeight-Math.max(ee.clientHeight,le.offsetHeight)):xe.scrollIntoView({block:"nearest"})}function re(){C||(document.hidden||W(),p=setTimeout(re,6e4-Date.now()%6e4+25))}function he(){document.hidden||(W(),J())}return document.addEventListener("visibilitychange",he),re(),J(),{rawConfig:n,lang:o,zone:c,unit:d,user:i.user,update($,B){let G=i.states?.[r];if(i=$,t=B,S&&(S==="profiles"?!Me():!E())&&(S=!1,T=void 0,k))return a.closeSchedule();W(),G!==i.states?.[r]&&J()},dispose(){C=!0,clearTimeout(p),document.removeEventListener("visibilitychange",he)}}}function kr(e,t,n,i=t){let a=Fn.get(e),r=_r(n);!a||a.rawConfig!==i||a.lang!==r||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin?(a?.dispose(),Fn.set(e,bl(e,t,i,n))):a.update(n,t)}function zr(e){Fn.get(e)?.dispose(),Fn.delete(e)}var Sr=`${Li}
${An}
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
`;var In=new WeakMap,On={...et,vacances:qt.vacation,avance_h:["Avance","Lead time"],fixed:["Fixe","Fixed"],gap:["Hors plage","Outside schedule"],custom:["Autre","Other"]},xl=["tune-variant","calendar-week","thermometer"],Ar=e=>e/tt*100+"%",Cr=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function Fe(e,t,n){let i=u("span",t,e);return L(i,n),i}function nt(e,t,n,i,a){let r=u("button",t,e);return i&&r.setAttribute("aria-label",i),r.dataset.key=n,r.onclick=a,r}function yl(e,t,n,i){let a=e.host,r=Cr(i),o=(P,D)=>r?D:P,s=i.config?.time_zone,l=i.config?.unit_system?.temperature||"°C",c=Wi[r],d=Ie(i,2).format,f=P=>Number.isFinite(P)?d(P)+"°":"—",g=P=>Object.hasOwn(On,P)?On[P][r]:"—",m=[o("Consignes","Setpoints"),o("Plannings","Schedules"),o("Profils","Profiles")],x=0,b,h=-1,v="home",w,_,S=new Map,z=0,C=!1,A=!1,p,j=u("style");L(j,Sr);let y=u("ha-card","heating");e.replaceChildren(j,y);let T=u("div","header",y);u("span","icon",T).append(U(t.icon||"mdi:radiator"));let N=u("div","title",T),M=u("div","name",N),F=u("div","caption",N),R=nt(T,"icon-button","refresh",o("Actualiser","Refresh"),()=>_e());R.append(U("mdi:refresh"));let fe=u("div","tabs",T),Z=m.map((P,D)=>{let W=nt(fe,"tab","tab"+D,P,()=>{x=D,w=void 0,ce()});return W.append(U("mdi:"+xl[D])),Fe(W,"",P),W}),O=u("div","body",y),q=P=>i.states?.[P],te=P=>P.name||q(P.entity)?.attributes?.friendly_name||P.entity,ae=()=>a.preview||a.editMode;function ee(P){let D=q(P.entity),W=ht(D)?D.attributes:{},J=l==="°C"?Nt(q(P.profiles_entity)?.state):null,Y=xe=>xe==="avance_h"?gr(J):l==="°C"?Cn(J,P,xe):void 0,ne=ht(q(P.schedule_entity))&&S.get(P.schedule_entity),de=D?.state!=="off"&&["heating","preheating"].includes(W.hvac_action),{source:re,profile:he,name:$}=Pn(P,i.states),B=re==="schedule"&&Object.hasOwn(On,he)?g(he):Object.hasOwn(qt,re)?qt[re][r]:"—",G=re==="pending"&&$?B+" · "+$:$||B;return{item:P,climate:D,attrs:W,week:ne,value:Y,hasProfiles:!!J,heating:de,source:re,profile:he,rule:B,origin:G,name:te(P)}}function be(P,D,W=!1){if(_||(W?ae()||!P.hasProfiles:!ht(q(P.item.schedule_entity))))return;let J=P.item.schedule_entity;_=Ln(e,{...P.item,pin:t.pin},i,P.name,P.name+" · "+m[W?2:1],{focus:{day:D,profiles:W},onSaved:Y=>{A||(S.set(J,Y),C?_e():ce())},onClose:()=>{_=void 0}})}function pe(P,D){let W=u("span","identity",P);u("span","disc",W).append(U(D.item.icon||"mdi:radiator")),Fe(W,"",D.name)}function ie(P){let D=u("span","axis",P);for(let W of[0,6,12,18,24])Fe(D,"",W+" h")}function I(P,D){let W=D?.data?.target;return Number.isFinite(W)?W:Object.hasOwn(et,W)?P.value(W):void 0}function H(P,D,W,J,Y){let ne=u("span","track",P);if(!D.week){L(ne,C&&D.item.schedule_entity?"…":"—");return}let de=[];for(let{start:re,end:he,block:$}of D.week[W]){let B=u("span","segment",ne),G=en($);B.dataset.tone=G,Y.add(G),B.style.width=Ar(he-re);let xe=I(D,$);B.title=qe(re)+" – "+qe(he)+" · "+g(G)+(xe!=null?" "+f(xe):""),de.push(B.title),x===1&&he-re>=3*3600&&xe!=null&&L(B,f(xe))}ne.setAttribute("aria-label",de.join(", ")),ne.setAttribute("role","img"),W===J.day&&(u("span","marker",ne).style.left=Ar(J.time))}function K(P,D,W){let J=u("div","editor",O),Y=u("div","info",J),ne=P.source==="pending"?P.origin:P.rule+(P.origin!==P.rule?" · "+P.origin:"");if(Fe(Y,"name",P.name+" · "+ne),P.week){let{active:he,next:$,day:B,offset:G}=Zt(P.week,W),xe=ve=>{let ye=I(P,ve.block);return g(en(ve.block))+(ye!=null?" "+f(ye):"")};Fe(Y,"caption",o("Planning · ","Schedule · ")+xe(he)+($?" → "+(G?c[B]+" ":"")+qe($.start)+" · "+xe($):""))}let de=Yt(P.climate,l);if(ae())return;let re=u("div","controls",J);if(de&&P.climate.state!=="off"&&P.source!=="window"){let ve=function(ye){let Le=Number((w.value+ye*de.step).toFixed(10));w.value=Math.max(de.min,Math.min(de.max,Le)),L(B,d(w.value)+" "+l),$.disabled=w.value<=de.min,G.disabled=w.value>=de.max,xe.disabled=w.value===de.value},he=[P.item.entity,de.value,de.min,de.max,de.step].join("/");w.key!==he&&Object.assign(w,{key:he,value:de.value});let $=nt(re,"step","down",o("Diminuer","Decrease"),()=>ve(-1));$.append(U("mdi:minus"));let B=u("output","",re),G=nt(re,"step","up",o("Augmenter","Increase"),()=>ve(1));G.append(U("mdi:plus"));let xe=nt(re,"apply","apply",o("Appliquer","Apply"),()=>{if(ae()||xe.disabled||!xe.isConnected||w?.key!==he)return;let ye=w.value;ke(i,a,P.item.entity,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:P.item.entity},data:{temperature:ye}},xe)});L(xe,o("Appliquer","Apply")),ve(0)}if(P.source==="manual"&&P.item.resume_action){let he=o("Reprendre Auto","Resume auto"),$=nt(re,"resume","resume"+D,he,()=>{!ae()&&$.isConnected&&Pn(P.item,i.states).source==="manual"&&ke(i,a,P.item.entity,P.item.resume_action,$)});L($,he)}re.children.length||re.remove()}function me(P,D,W){let J=u("div","row current headings",O);Fe(J,"",o("Pièce","Room")),Fe(J,"number",o("Mesurée","Actual")),Fe(J,"number",o("Consigne","Target")),Fe(J,"reason",o("Origine","Source")),ie(J),P.forEach((Y,ne)=>{let de=w?.index===ne,re=nt(O,"row current","room"+ne,null,()=>{w=de?void 0:{index:ne},ce()});re.setAttribute("aria-expanded",String(de)),pe(re,Y),Fe(re,"number measured",f(Y.attrs.current_temperature));let he=Fe(re,"number target",Y.climate?.state==="off"?o("Arrêt","Off"):f(Y.attrs.temperature));if(Y.heating){let xe=u("span","flame",he);xe.setAttribute("role","img"),xe.setAttribute("aria-label",o("En chauffe","Heating")),xe.append(U("mdi:fire"))}let $=u("span","reason",re),B=Fe($,"badge",Y.origin);B.dataset.source=Y.source||"",B.dataset.tone=Y.profile||"";let G=Y.week?I(Y,Zt(Y.week,D).active.block):void 0;G!=null&&(Y.climate?.state==="off"||G!==Y.attrs.temperature)&&Fe($,"caption",o("Prévu · ","Plan · ")+f(G)),H(re,Y,D.day,D,W),re.append(U(de?"mdi:chevron-up":"mdi:chevron-right")),de&&K(Y,ne,D)})}function le(P,D,W,J,Y,ne){let de=u("select",D,P);de.dataset.key=D,de.setAttribute("aria-label",W);for(let[re,he]of J){let $=u("option","",de);$.value=re,L($,he)}de.value=String(Y),de.onchange=()=>{ne(de.value),ce()}}function se(P,D,W){let J=u("div","tools",O),Y=o("Toutes les pièces","All rooms");le(J,"room-picker",o("Pièce","Room"),[[-1,Y],...P.map(($,B)=>[B,$.name])],h,$=>{h=Number($)});let ne=b??D.day,de=P[h];if(de)Fe(J,"name",o("Semaine","Week"));else{let $=u("div","days",J);c.forEach((B,G)=>{let xe=nt($,"","day"+G,B,()=>{b=G,ce()});L(xe,B.slice(0,3)),xe.setAttribute("aria-pressed",String(ne===G))})}let re=u("div","row program headings",O);Fe(re,"",de?o("Jour","Day"):c[ne]),ie(re);function he($,B){let G=nt(O,"row program","line"+B,$.name+" · "+c[B],()=>be($,B));G.dataset.key+="-"+$.item.entity,G.disabled=!ht(q($.item.schedule_entity)),G.setAttribute("aria-haspopup","dialog"),de?Fe(G,"name",c[B]):pe(G,$),H(G,$,B,D,W),G.disabled||G.append(U("mdi:chevron-right"))}de?c.forEach(($,B)=>he(de,B)):P.forEach($=>he($,ne))}function ze(P,D){let W=jn.map(ne=>[ne,g(ne)]);le(O,"profile-picker",o("Profil","Profile"),W,v,ne=>{v=ne});let J=u("div","row matrix headings",O);Fe(J,"",o("Pièce","Room"));let Y=ne=>"number"+(ne===v?"":" other");for(let ne of jn)Fe(J,Y(ne),g(ne));P.forEach((ne,de)=>{let re=nt(O,"row matrix","profiles"+de,null,()=>be(ne,D.day,!0));re.disabled=ae()||!ne.hasProfiles,re.disabled||re.setAttribute("aria-haspopup","dialog"),pe(re,ne);for(let he of jn){let $=ne.value(he),B=Fe(re,Y(he),he==="avance_h"&&$!=null?d($)+" h":f($));B.setAttribute("aria-label",g(he)+" "+B.textContent)}re.disabled||re.append(U("mdi:chevron-right"))})}function ce(){let P=e.activeElement?.dataset.key,D=Pt(s),W=t.items.map(ee);if(typeof i.themes?.darkMode=="boolean"&&(y.style.colorScheme=i.themes.darkMode?"dark":"light"),L(M,t.name||o("Chauffage","Heating")),L(F,c[D.day]+" · "+qe(D.time).slice(0,5)+" · "+W.filter(Y=>Y.heating).length+o(" en chauffe"," heating")),R.disabled=C,Z.forEach((Y,ne)=>Y.setAttribute("aria-pressed",String(x===ne))),O.replaceChildren(),!W.length)return L(u("div","empty",O),o("Ajoutez une pièce dans Contenu.","Add a room under Content."));let J=new Set;if([me,se,ze][x](W,D,J),J.size){let Y=u("div",x?"legend":"legend today",O);x||Fe(Y,"",o("Planning du jour","Today’s schedule"));for(let ne of Object.keys(On))if(J.has(ne)){let de=u("span","",Y);u("span","dot",de).dataset.tone=ne,Fe(de,"",g(ne))}}P&&!e.activeElement&&Array.from(O.querySelectorAll("[data-key]")).find(Y=>Y.dataset.key===P)?.focus({preventScroll:!0})}async function _e(){let P=++z,D=[...new Set(t.items.map(J=>J.schedule_entity).filter(J=>ht(q(J))))];if(C=D.length>0,C||S.clear(),ce(),!C)return;let W=await hr(i,D);A||P!==z||(S=W,C=!1,ce())}function Me(){A||(document.hidden||ce(),p=setTimeout(Me,6e4-Date.now()%6e4+25))}function E(){document.hidden||_e()}return document.addEventListener("visibilitychange",E),_e(),p=setTimeout(Me,6e4-Date.now()%6e4+25),{rawConfig:n,lang:r,zone:s,unit:l,user:i.user,locale:i.locale,update(P,D){let W=D.items.some((J,Y)=>J.schedule_entity!==t.items[Y]?.schedule_entity||J.schedule_entity&&q(J.schedule_entity)!==P.states?.[J.schedule_entity]);i=P,t=D,_?.update(i),W?_e():ce()},dispose(){A=!0,_?.close(),clearTimeout(p),document.removeEventListener("visibilitychange",E)}}}function Er(e,t,n,i=t){let a=In.get(e);!a||a.rawConfig!==i||a.lang!==Cr(n)||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin||a.locale?.number_format!==n.locale?.number_format?(a?.dispose(),In.set(e,yl(e,t,i,n))):a.update(n,t)}function Mr(e){In.get(e)?.dispose(),In.delete(e)}var Lr=Et+`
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
`;var $n=new WeakMap,vl=1,wl=2,_l=4,kl=8,zl=new Set(["unavailable","unknown"]),Di={open_cover:{direction:"opening",state:"open",end:100,feature:vl},close_cover:{direction:"closing",state:"closed",end:0,feature:wl}};function Sl(e){let t=e?.state??"unavailable",n=!!e&&!zl.has(t),i=e?.attributes,a=Q(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,o=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:o,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(o&_l)}}function Ri(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var Al={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function Cl(e){let t=u("div","illustrated-cover",e),n=u("div","window-frame",t),i=u("div","window-glass",n);i.setAttribute("aria-hidden","true"),u("span","window-bar",i),u("span","window-slats",i);let a=u("div","scale window-scale",n),r=u("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o)),r.setAttribute("aria-valuetext",s)}}}function El(e,t,n){let i=e.host,a=t.entity,r=Ae(n),o=u("style");o.textContent=Lr;let s=u("ha-card","cover");e.replaceChildren(o,s);let l=u("div","heading-row",s),c=u("button","heading",l),d=u("span","icon-box",c),f=U("mdi:window-shutter");u("span","icon",d).append(f);let g=Sn(l,d,i,t.mode_badge?.tap_action),m=u("span","words",c),x=u("span","name",m),b=u("span","subtitle",m),h=t.variant==="illustrated"?Cl(s):null;s.toggleAttribute("data-illustrated",!!h);let v=u("div","controls",s),w=u("button","step",v);w.append(U("mdi:chevron-down"));let _=u("button","position",v),S=u("span","setpoint",_),z=u("span","reading",S),C=u("span","unit",S),A=U("mdi:stop");A.classList.add("stop"),_.append(A);let p=u("button","step",v);p.append(U("mdi:chevron-up"));let j=h??Je(s),{scale:y,input:T}=j;j.setBounds(0,100,1);let k,N,M,F,R,fe,Z;function O(){let pe=Z??R?.position??N.position,ie=pe!=null?`${pe} %`:Al[N.state]?.[M?0:1]??"—";if(L(z,pe??ie),L(C,pe==null?"":"%"),S.toggleAttribute("data-text",pe==null),s.toggleAttribute("data-open",pe>0||N.moving||N.state==="open"),s.toggleAttribute("data-moving",N.moving),s.toggleAttribute("data-ruler",N.positionControl),h){let H=pe??(N.state==="open"?100:N.state==="closed"?0:null);h.frame.toggleAttribute("data-position-known",H!=null),h.frame.style.setProperty("--opening",`${H??100}%`)}p.disabled=!!R||!Ri(N,Di.open_cover),w.disabled=!!R||!Ri(N,Di.close_cover);let I=N.moving&&!!(N.features&kl);A.hidden=!I,_.disabled=!I||R?.service==="stop_cover",_.setAttribute("aria-label",I?`${M?"Arrêter":"Stop"} · ${ie}`:ie),y.hidden=!N.positionControl,T.disabled=y.hidden||!!R,y.hidden||j.paint(pe,ie,Z!=null)}function q(){clearTimeout(fe),R=void 0}function te(pe,ie,I){Z=void 0,ke(k,i,a,{action:"perform-action",perform_action:`cover.${pe}`,target:{entity_id:a},...I==null?{}:{data:{position:I}}},ie)!==!1&&(q(),R={service:pe,position:I,before:N},fe=setTimeout(()=>{q(),O()},5e3)),O()}function ae(pe,ie){let I=Di[pe];R||!Ri(N,I)||(N.features&I.feature?te(pe,ie):te("set_cover_position",ie,I.end))}w.addEventListener("click",()=>ae("close_cover",w)),p.addEventListener("click",()=>ae("open_cover",p)),_.addEventListener("click",()=>{_.disabled||te("stop_cover",_)}),T.addEventListener("input",()=>{T.disabled||!Number.isInteger(T.valueAsNumber)||(Z=T.valueAsNumber,O())}),T.addEventListener("change",()=>{let pe=T.valueAsNumber;!T.disabled&&Number.isInteger(pe)&&pe>=0&&pe<=100&&(pe!==N.position||N.moving)?te("set_cover_position",T,pe):ee()});function ee(){Z=void 0,O()}T.addEventListener("blur",ee),T.addEventListener("pointercancel",ee);function be(pe,ie){k=pe;let I=k.states?.[a];if(N=Sl(I),N.positionControl||(Z=void 0),R){let{service:K,before:me}=R;(!N.available||N.features!==me.features||N.state!==me.state||K!=="stop_cover"&&N.position!==me.position)&&q()}M=(k.locale?.language||k.language||"").startsWith("fr");let H=String(ie.name||I?.attributes?.friendly_name||a||(M?"Volet":"Cover"));L(x,H),L(b,ie.subtitle),b.hidden=!ie.subtitle,c.disabled=!a,c.setAttribute("aria-label",[H,ie.subtitle].filter(Boolean).join(" · ")),ge(c,k,i,a,{...ie,tap_action:ie.tap_action??{action:"more-info"}}),T.setAttribute("aria-label",`Position · ${H}`),w.setAttribute("aria-label",M?"Fermer":"Close"),p.setAttribute("aria-label",M?"Ouvrir":"Open"),typeof k.themes?.darkMode=="boolean"&&(s.style.colorScheme=k.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",ue(ie.color,"")),f.style.color=ue(ie.icon_color,""),f.icon=ie.icon||I?.attributes?.icon||(N.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),g(k,ie,M),F?.remove(),F=Ce(k,ie,r),F&&d.append(F),Oe(s,k,ie,r),O()}return{rawConfig:n,variant:t.variant,card:s,update:be,dispose:q}}function Nr(e,t,n,i=t){let a=$n.get(e);(!a||a.rawConfig!==i||a.variant!==t.variant||a.card.parentNode!==e)&&(a?.dispose(),a=El(e,t,i),$n.set(e,a)),a.update(n,t)}function Pr(e){$n.get(e)?.dispose(),$n.delete(e)}var jr=Et+`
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
`;var Dn=new WeakMap,Vi={action:"more-info"},Ml={tap_action:{action:"toggle"},hold_action:Vi},Tr=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],Wn=e=>!!e&&!["unknown","unavailable"].includes(e.state),Bi=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function qr(e){let t=u("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,o)=>{t.disabled=!Wn(r),t.setAttribute("aria-label",o),t.setAttribute("aria-checked",String(r?.state==="on")),ge(t,n,i,a,Ml)}}function Ll(e,t,n){let i=u("section","light",e),a=u("div","device-row",i),r=u("button","heading",a),o=U("mdi:lightbulb-outline");u("span","icon",r).append(o);let s=u("span","name",r),l=u("div","palette",a),c=qr(a);l.setAttribute("role","group");let d,f,g=Bi(Tr[2][2]);function m(h,v){!Wn(f)||!xt(f)||ke(d,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:h}},v)}let x=Tr.map(([h,v,w])=>{let _=u("button","swatch",l),S=Bi(w);return _.style.setProperty("--swatch",S),_.addEventListener("click",()=>m(w,_)),{button:_,hex:S,fr:h,en:v}}),b=u("input","color-picker",u("label","swatch custom-color",l));return b.type="color",b.value=g,b.addEventListener("change",()=>{let h=b.value.slice(1).match(/../g).map(v=>Number.parseInt(v,16));m(h,b),b.value=g}),(h,v)=>{d=h;let w=f;f=d.states?.[n];let _=v?"Lumière":"Light",S=yt(f),z=S&&Bi(S);f!==w&&z&&(g=z,b.value=z);let C=f?.state==="on";i.style.setProperty("--tone",C?z||"var(--yellow-color,#d89a43)":"var(--quiet)"),o.icon=C?"mdi:lightbulb-on":"mdi:lightbulb-outline",L(s,_),ge(r,d,t,n,{tap_action:Vi}),c(d,t,n,f,_),l.hidden=!xt(f),l.setAttribute("aria-label",v?"Couleurs de la lumière":"Light colors");for(let{button:A,hex:p,fr:j,en:y}of x)A.disabled=!Wn(f),A.setAttribute("aria-label",v?j:y),A.setAttribute("aria-pressed",String(z===p));b.disabled=!Wn(f),b.setAttribute("aria-label",v?"Choisir une autre couleur":"Choose another color")}}function Nl(e,t){let n=e.host,i=t.entity,a=Ae(t),r=u("style");r.textContent=jr;let o=u("ha-card","humidifier");e.replaceChildren(r,o);let s=u("div","device-row",o),l=u("button","heading",s),c=u("span","icon-box",l),d=U("mdi:air-humidifier");u("span","icon",c).append(d);let f=u("span","name",l),g=qr(s),m=u("output","setpoint",o),x=u("span","",m);L(u("span","unit",m),"%");let b=Je(o),{scale:h,input:v}=b,w=u("div","bounds",o);w.setAttribute("aria-hidden","true");let _=u("span","",w),S=u("span","",w),z=t.light_entity&&Ll(o,n,t.light_entity),C,A,p,j,y,T,k,N=Z=>`${T(Z)} %`;function M(){let Z=p??j??A?.value;m.hidden=Z==null,Z!=null&&L(x,T(Z));let O=!!A&&A.min<A.max;h.hidden=w.hidden=!O,v.disabled=!O||j!=null,O&&(L(_,N(A.min)),L(S,N(A.max)),b.paint(Z,N(Z),p!=null))}function F(){clearTimeout(y),j=void 0}v.addEventListener("input",()=>{v.disabled||!Number.isFinite(v.valueAsNumber)||(p=v.valueAsNumber,M())}),v.addEventListener("change",()=>{let Z=v.valueAsNumber;p=void 0,!v.disabled&&Number.isFinite(Z)&&Z!==A.value&&Z>=A.min&&Z<=A.max&&ke(C,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:Z}},v)!==!1&&(j=Z,y=setTimeout(()=>{F(),M()},5e3)),M()});let R=()=>{p=void 0,M()};v.addEventListener("blur",R),v.addEventListener("pointercancel",R);function fe(Z){C=Z;let O=C.states?.[i],te=(C.locale?.language||C.language||"en").startsWith("fr");T=Ie(C,2).format;let ae=t.name||O?.attributes?.friendly_name||i||(te?"Humidificateur":"Humidifier");L(f,ae),l.disabled=!i,ge(l,C,n,i,{...t,tap_action:t.tap_action??Vi}),g(C,n,i,O,ae);let ee=te?"Consigne d’humidité":"Target humidity";m.setAttribute("aria-label",ee),v.setAttribute("aria-label",ee),d.icon=t.icon||O?.attributes?.icon||(O?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),o.toggleAttribute("data-on",O?.state==="on"),typeof C.themes?.darkMode=="boolean"&&(o.style.colorScheme=C.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",ue(t.color,"")),d.style.color=ue(t.icon_color,"");let be=A;A=Ai(O),!A||be?.min!==A.min||be?.max!==A.max||be?.step!==A.step?(p=void 0,F(),A&&b.setBounds(A.min,A.max,A.step)):be.value!==A.value&&F(),z?.(C,te),k?.remove(),k=Ce(C,t,a),k&&c.append(k),Oe(o,C,t,a),M()}return{config:t,card:o,update:fe,dispose:F}}function Fr(e,t,n){let i=Dn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Nl(e,t),Dn.set(e,i)),i.update(n)}function Or(e){Dn.get(e)?.dispose(),Dn.delete(e)}var Ft=`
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
`;function Ot(e,t,n){if(!t.length)return[];let i=u("div","reading-sections",e);return t.map(a=>{let r=u(a.collapsible?"details":"section","reading-section",i),o=a.layout==="tile"&&!a.collapsible&&!!a.name;r.classList.toggle("section-tile",o),r.classList.toggle("section-inline",a.layout==="inline");let s=u(a.collapsible?"summary":"h3","section-title",r),l=u("span","section-caption",s);if(a.icon){let g=u("span","section-icon",l);g.append(U(a.icon)),r.style.setProperty("--section-tone",ue(a.color,"var(--quiet)")),r.classList.add("with-icon"),o&&r.prepend(g)}let c=u("span",null,l);a.collapsible?(s.classList.add("section-summary"),s.append(U("mdi:chevron-right"))):s.hidden=!a.name;let d=u("div","section-items",r),f=a.items.map(g=>{let m=u(g.tap_action||g.entity&&n?"button":"div","section-reading",d),x=u("span","reading-dot",m);x.setAttribute("aria-hidden","true");let b=u("span","reading-name",m),h=u("span","reading-state",m);return g.tap_action&&!g.entity&&(m.classList.add("reading-action"),m.append(U("mdi:chevron-right"))),{row:m,dot:x,name:b,value:h}});return{title:c,rows:f,defaultAction:n,tile:o}})}function Pl(e,t){if(t.state!=null)return t.state;if(!t.entity)return"";let n=e.states[t.entity],i=t.attribute?n?.attributes[t.attribute]:n?.state;if(i==null||["unknown","unavailable"].includes(i))return"—";let a=Pe(e,t.entity,t.attribute);return!a.numeric||t.unit==null?a.text:[a.value,t.unit].filter(Boolean).join(" ")}function It(e,t,n,i){e.forEach(({title:a,rows:r,defaultAction:o,tile:s},l)=>{let c=t.sections[l];L(a,c.name),r.forEach(({row:d,dot:f,name:g,value:m},x)=>{let b=c.items[x],h=n.states[b.entity],v=b.name??(b.state==null?h?.attributes.friendly_name??b.entity:""),w=Pl(n,b);L(g,v),g.hidden=s||!v,L(m,w),m.hidden=w==null||w==="",s&&d.localName==="button"&&d.setAttribute("aria-label",[v||c.name,w].filter(Boolean).join(" · ")),f.hidden=!b.color,b.color&&d.style.setProperty("--reading-tone",ue(b.color,"var(--quiet)")),b.tap_action?ge(d,n,i,b.entity,b):b.entity&&o&&ge(d,n,i,b.entity,{...b,tap_action:o})})})}var Ir=Ft+`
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
`;function Ge(e,t,n){let i=document.createElementNS("http://www.w3.org/2000/svg",t);for(let[a,r]of Object.entries(n))i.setAttribute(a,r);return e.append(i),i}function $r(e,t){let n=Ge(e,"svg",{class:"reel",viewBox:"0 0 100 100","aria-hidden":!0,focusable:!1}),i=Ge(n,"defs",{});function a(w,_,S=!1){let z="ams-"+t+"-"+w,C=Ge(i,"linearGradient",{id:z,x2:S?0:1,y2:S?1:0});for(let[A,p,j=1]of _)Ge(C,"stop",{offset:A,"stop-color":p,"stop-opacity":j});return"url(#"+z+")"}let r=a("rim",[[0,"#9398a3"],[.22,"#f8f9fc"],[.6,"#e1e3e9"],[1,"#a5a9b5"]]),o=a("face",[[0,"#fafbff"],[.48,"#d7dae3"],[1,"#b8bdca"]],!0),s=a("shade",[[0,"#0a0c1a",.35],[.13,"white",.08],[.26,"white",.38],[.41,"white",0],[.74,"#121426",.1],[1,"#111324",.48]],!0),l=Ge(i,"pattern",{id:"ams-turns-"+t,width:2.7,height:100,patternUnits:"userSpaceOnUse"});Ge(l,"path",{d:"M1 0V100",stroke:"white","stroke-opacity":.32,"stroke-width":.7}),Ge(l,"path",{d:"M2 0V100",stroke:"black","stroke-opacity":.12,"stroke-width":.6});let c=Ge(n,"g",{transform:"rotate(6 50 50)"}),d=(w,_,S,z)=>Ge(c,"ellipse",{cx:w,cy:49,rx:_,ry:S,fill:z});d(25,17,42,r),d(28,16,41,o);let f=14,g=38,m=w=>`M29 ${49-w}H72V${49+w}H29A${w*.38} ${w} 0 0 1 29 ${49-w}Z`;Ge(c,"path",{d:m(f),fill:r});let x=Ge(c,"g",{class:"winding"}),b=["currentColor","url(#ams-turns-"+t+")",s].map(w=>Ge(x,"path",{fill:w}));Ge(c,"path",{class:"unknown-winding",d:"M36 35V63H53V35Z",fill:"currentColor"}),d(71,18,42,r),d(75,17,41,o);for(let w of[29,33,37]){let _=d(75,w*.395,w,"none");_.setAttribute("stroke","#9096a8"),_.setAttribute("stroke-width","1.2"),_.setAttribute("stroke-dasharray","1.3 2.8"),_.setAttribute("opacity",".55")}d(75,8.5,20,r),d(75.5,7.2,17.5,"#737986"),d(77,5.7,16,s);let h,v;return({percent:w,color:_})=>{if(_!==v&&(n.style.color=_||"var(--quiet)",v=_),w!==h&&(h=w,x.setAttribute("visibility",w>0?"visible":"hidden"),w>0)){let S=Math.sqrt(f**2+(g**2-f**2)*w/100),z=m(S);for(let C of b)C.setAttribute("d",z)}}}var Hi=new WeakMap,Wr=new WeakMap,jl=new Set(["pause","resume","stop"]),Dr=Object.freeze({}),Kr=new Set(["unknown","unavailable","offline"]),Rr={running:["Impression","Printing"],pause:["En pause","Paused"],prepare:["Préparation","Preparing"],slicing:["Tranchage","Slicing"],init:["Initialisation","Starting"],idle:["Au repos","Idle"],finish:["Terminée","Complete"],failed:["Échec","Failed"],canceled:["Arrêtée","Stopped"],offline:["Hors ligne","Offline"],unavailable:["Indisponible","Unavailable"],unknown:["Inconnu","Unknown"]},Ki={printing:"running",paused:"pause",preparing:"prepare",completed:"finish",finished:"finish",cancelled:"canceled",stopped:"canceled",error:"failed"},Tl=[["nozzle_entity","Buse","Nozzle","nozzle_target_entity","mdi:printer-3d-nozzle-outline"],["bed_entity","Plateau","Bed","bed_target_entity","mdi:radiator"],["chamber_entity","Enceinte","Chamber","chamber_target_entity","mdi:cube-outline"]],ql=[["finish","Fin","Finished"],["duration","Durée","Duration"],["weight","Filament prévu","Planned filament"]],Ui=new Set(["running","prepare","slicing","init","pause"]),Br=/^(?:unknown|unavailable|empty|none|\?)$/i,Fl={s:1/60,min:1,h:60,d:1440},Rn={action:"more-info"},Ol={tap_action:Rn},Il={action:"toggle"},$t=e=>!!e&&!Kr.has(e.state),tn=e=>!!e&&e!=="none"&&e.action!=="none";function He(e,t=""){return u("button",("entity-info "+t).trim(),e)}function nn(e,t){let n=e?.[t];if(n?.platform!=="bambu_lab"||!n.device_id)return Dr;let i=Wr.get(e);if(!i){i=new Map;for(let[a,r]of Object.entries(e)){let{device_id:o,platform:s,translation_key:l}=r;if(!o||s!=="bambu_lab")continue;let c=a.startsWith("button.")&&jl.has(l),d=a.startsWith("image.")&&l==="cover_image";!c&&!d||(i.has(o)||i.set(o,{}),i.get(o)[l]??=a)}Wr.set(e,i)}return i.get(n.device_id)??Dr}function Ji(e,t){let n=Q(e?.state),i=Fl[e?.attributes?.unit_of_measurement??"min"];return n===null||n<0||!Number.isFinite(i)?null:Ur(Math.round(n*i),t)}function Ur(e,t){let n=Math.floor(e/60),i=new Intl.NumberFormat(t),a=e%60;return[n&&i.format(n)+" h",(a||!n)&&i.format(a)+" min"].filter(Boolean).join(" ")}function Jr(e,t,n){let i=e?.state;if(/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(i))return i;let a=Date.parse(i);if(!Number.isFinite(a))return null;let r=t.locale?.time_zone==="local"?void 0:t.config?.time_zone,o=t.locale?.time_format,s=o==="12"?!0:o==="24"?!1:void 0;return new Intl.DateTimeFormat(n,{hour:s===!1?"2-digit":"numeric",minute:"2-digit",timeZone:r,hour12:s}).format(a)}function Vr(e){let t=e?.state;return/^\d{4}-\d{2}-\d{2}[T ]/.test(t)?Date.parse(t):NaN}function $l(e){let t=String(e??"").trim(),n=t.split(/_\d+(?:[.,]\d+)?-\d+(?:[.,]\d+)?mm_/i);if(n.length!==2)return t;let[i,a]=n.map(o=>o.replaceAll("_"," ").trim()),r=a.split(" ")[0];return r&&i.toLowerCase().startsWith(r.toLowerCase()+" ")?a.replace(" - "," · "):t}function Wl(e){let t=e?.attributes;if(!$t(e))return{kind:"unavailable"};if(t?.empty===!0||e.state.toLowerCase()==="empty")return{kind:"empty"};let n=t?.color,i=/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(n)&&!(n.length===9&&n.endsWith("00"))?n.slice(0,7):null,a=[t?.name,e.state,t?.type].find(g=>typeof g=="string"&&g.trim()&&!Br.test(g.trim()))?.trim()??"?",r=typeof t?.color_name=="string"?t.color_name.trim():"",o=t?.unknown===!0?"?":r&&!Br.test(r)&&!a.toLowerCase().includes(r.toLowerCase())?a+" · "+r:a,s=Q(t?.remain),l=t?.remain_enabled!==!1&&s!==null&&s>=0&&s<=100?s:null,c=Q(t?.remaining_weight_g),d=Q(t?.tray_weight),f=c!==null&&c>=0?c:l!==null&&d>0?d*(l/100):null;return{kind:"spool",material:o,color:i,active:t?.active===!0,percent:l,weight:f}}function Dl(e){let t=u("span","device-icon",e),n=U("mdi:printer-3d");t.append(n);let i=He(t,"model-preview"),a=u("img","",i);a.alt="",a.decoding="async",a.referrerPolicy="no-referrer";let r;function o(s){i.hidden=!s,n.hidden=s}return o(!1),a.addEventListener("load",()=>o(!!r)),a.addEventListener("error",()=>o(!1)),{icon:n,update(s,l,c,d){let f=$t(s)?pt(s.attributes?.entity_picture):null,g=f?new URL(f):null;g?.origin===location.origin&&g.pathname.startsWith("/api/image_proxy/")&&g.searchParams.set("state",s.state);let m=g?.href;r!==m&&(r=m,o(!1),r?a.src=r:a.removeAttribute("src"));let x=c?"Agrandir l’image du modèle":"Enlarge model image";i.title!==x&&(i.title=x,i.setAttribute("aria-label",x)),d(i,l)}}}function Rl(e,t,n){let i=u("div","camera-frame",t),a=u("button","camera",i),r=u("img","",a);r.alt="",r.decoding="async",r.referrerPolicy="no-referrer";let o=u("span","camera-empty",a);o.append(U("mdi:video-off-outline"));let s=u("span","",o),l=u("div","camera-tools",i),c=u("span","camera-zoom",l);c.setAttribute("aria-hidden","true"),c.append(U("mdi:arrow-expand"));let d=u("span","",c),f,g,m,x,b=!1,h=!1;function v(){L(s,!f||b?x?"Caméra indisponible":"Camera unavailable":x?"Chargement de la caméra…":"Loading camera…")}function w(){if(!f||!h||document.visibilityState==="hidden")return;let z=new URL(f);z.pathname.startsWith("/api/camera_proxy/")&&z.origin===location.origin&&z.searchParams.set("_",Date.now()),r.src=z.href}function _(){clearInterval(g),g=void 0}function S(){_(),w(),h&&f&&n.startsWith("camera.")&&(g=setInterval(w,1e4))}return r.addEventListener("load",()=>{r.hidden=!1,o.hidden=!0}),r.addEventListener("error",()=>{b=!0,r.hidden=!0,o.hidden=!1,v()}),r.hidden=!0,{tools:l,connect(){m||h||(globalThis.IntersectionObserver?(m=new IntersectionObserver(([z])=>{!m||h===z.isIntersecting||(h=z.isIntersecting,S())}),m.observe(a)):(h=!0,S()))},disconnect(){m?.disconnect(),m=void 0,h=!1,_()},update(z,C){x=C;let A=z.states?.[n],p=$t(A)?pt(A.attributes?.entity_picture):null;f!==p&&(f=p,b=!1,f||(r.removeAttribute("src"),r.hidden=!0,o.hidden=!1),S()),a.disabled=!A;let j=x?"Agrandir la caméra":"Enlarge camera";a.setAttribute("aria-label",j),L(d,x?"Agrandir":"Enlarge"),v(),ge(a,z,e,n,{tap_action:Rn})}}}function Bl(e,t,n){let i=u(n?"ha-card":"section","ams",e),a=u("header","ams-header",i);u("h3","",a).append(U(n?"mdi:record-circle-outline":"mdi:printer-3d-nozzle-outline"),"AMS");let o=He(a,"humidity");n&&o.append(U("mdi:water-outline"));let s=u("span","",o),l=u("ul","spools",i);n&&l.style.setProperty("--trays",Math.min(4,t.length));let c=t.map((d,f)=>{let g=u("li","spool",l),m=He(g,"spool-info"),x=u("span","spool-heading",m),b=n?null:u("span","swatch",x);b?.setAttribute("aria-hidden","true"),L(u("span","slot",x),`A${f+1}`);let h=n?$r(x,f):null,v=u("strong","material",x),w=n?u("span","color-name",x):null,_=u("span","spool-amounts",m),S=u("strong","spool-percent",_),z=u("span","spool-weight",_);return{id:d,row:g,button:m,swatch:b,paintSpool:h,material:v,colorName:w,amounts:_,percent:S,weight:z}});return{humidity:o,humidityText:s,rows:c}}function Hr(e,t,n,i,a,r=!1){let o=u("div",r?"layer":"temperature",e),s=He(o,"label");s.tabIndex=-1;let l=u("div","measure-value",o),c=t?He(l,"measured"):u("span","measured",l),d=u("span","",c),f=u("small","",c),g=n?He(l,r?"total":"target"):null,m=g?u("small","",g):null;return{group:o,id:t,targetId:n,fr:i,en:a,layer:r,label:s,measured:c,main:d,unit:f,target:g,targetValue:m}}function Vl(e,t){let n=t.variant==="combined",i=u("style");i.textContent=Ir;let a=u("div",n?"printer combined":"printer");e.replaceChildren(i,a);let r=u("ha-card","printer-header",a),o=u("header","device",r),s=u("h2","",o),l=u("span","",s),c=n?u("span","print-badge",s):null,d=He(c??s,"status");d.setAttribute("aria-live","polite");let f=He(o,"job"),g=Dl(r),m=n?u("progress","progress",r):null;m&&(m.max=100);let x=u("div","summary-values",r),b=He(c??x,"completion"),h=u("span","label",b),v=u("strong","",b),w=u("span","",v);L(u("small","",v)," %");let _=u("div","schedule",x),S=He(_,"remaining"),z=u("span","label",S),C=u("strong","",S),A=He(_,"eta"),p=n?u("span","label",A):null,j=n?u("strong","",A):A,y=t.layer_entity||t.total_layers_entity?Hr(x,t.layer_entity,t.total_layers_entity,"Couche","Layer",!0):null,T=u("div","timings",r),k=He(T,"stage"),N=He(T,"elapsed"),M=u("div","print-result",n?x:r),F=ql.map(([ie,I,H])=>{let K=He(M);return{key:ie,fr:I,en:H,row:K,label:u("span","label",K),value:u("strong","result-value",K)}}),R=n?u("ha-card","camera-panel",a):a,fe=t.camera_entity?Rl(e.host,R,t.camera_entity):null,Z=u(n?"div":"ha-card","temperatures",R),O=n?null:u("h3","",Z),q=u("div","measures",Z),te=Tl.filter(([ie])=>t[ie]).map(([ie,I,H,K,me])=>{let le=Hr(q,t[ie],t[K],I,H);if(n){let se=u("span","temperature-heading");se.append(U(me),le.label),le.group.prepend(se)}return le});Z.hidden=!te.length,n&&(R.hidden=!fe&&Z.hidden),y&&te.push(y);let ae=t.ams_humidity_entity||t.ams_tray_entities?.length?Bl(a,t.ams_tray_entities??[],n):null,ee=u("footer","controls",a),be=[["pause","mdi:pause","Pause","Pause"],["stop","mdi:stop","Arrêter","Stop"],["light","mdi:lightbulb-outline","Lumière","Light"]].map(([ie,I,H,K])=>{let me=ie==="light"&&fe,le=u("button",`command ${ie}`,me?fe.tools:ee),se=U(I);return le.append(se),{key:ie,button:le,icon:se,label:u("span","",le),fr:H,en:K}}),pe=t.sections?.length?Ot(u("ha-card","",a),t.sections,Rn):[];return{config:t,card:a,modelPreview:g,name:l,job:f,status:d,camera:fe,sections:pe,values:x,completion:b,progressLabel:h,percentage:w,remaining:S,combined:n,bar:m,etaLabel:p,etaValue:j,remainingLabel:z,time:C,schedule:_,timings:T,eta:A,elapsed:N,stage:k,result:M,resultRows:F,readingsTitle:O,layer:y,rows:te,ams:ae,controls:ee,actions:be}}function Hl(e,t,n){let i=t.states?.[e.end_time_entity],a=Vr(i),r=Vr(t.states?.[e.start_time_entity]),o=a<=Date.now(),s=Number.isFinite(a)&&!o?null:Jr(i,t,n),l=o&&a>=r?Math.round((a-r)/6e4):null,c=Ji(t.states?.[e.elapsed_time_entity],n);return{finish:[s,e.end_time_entity],duration:[c??(l===null?null:Ur(l,n)),c===null?e.start_time_entity:e.elapsed_time_entity]}}function Kl(e,t,n,i,a,r,o,s){if(r!=="finish"&&!(e.combined&&o)){e.result.hidden=!0;return}let l=Pe(n,t.filament_weight_entity),c=r==="finish"?Hl(t,n,i):{};c.weight=[l.numeric?l.text:null,t.filament_weight_entity];for(let{key:d,fr:f,en:g,row:m,label:x,value:b}of e.resultRows){let[h,v]=c[d]??[null];m.hidden=h===null,L(x,a?f:g),L(b,h),s(m,v)}e.result.hidden=e.resultRows.every(({row:d})=>d.hidden)}function Ul(e,t,n,i,a,r,o){let s=!t.entity||r!=="idle"&&!Kr.has(r),l=z=>n.states?.[t[z]],c=Q(l("progress_entity")?.state),d=c===null?null:Math.max(0,Math.min(100,c)),f=Ji(l("remaining_time_entity"),i),g=Jr(l("end_time_entity"),n,i),m=Ji(l("elapsed_time_entity"),i),x=!t.entity||Ui.has(r),b=l("stage_entity");Kl(e,t,n,i,a,r,x,o);let h=e.combined?x:s&&e.result.hidden;e.completion.hidden=!h||d===null,e.bar&&(e.bar.hidden=e.completion.hidden,e.bar.setAttribute("aria-label",a?"Progression":"Progress"),!e.bar.hidden&&e.bar.getAttribute("value")!==String(d)&&(e.bar.value=d)),e.remaining.hidden=!h||f===null||!x,e.eta.hidden=!h||!g||!x||r==="pause",e.schedule.hidden=e.remaining.hidden&&e.eta.hidden,e.layer&&(e.layer.group.hidden=!s),e.values.hidden=(e.combined?e.result.hidden:e.completion.hidden)&&e.schedule.hidden&&(!e.layer||e.layer.group.hidden),e.elapsed.hidden=!h||m===null;let v=$t(b)?$e(n,t.stage_entity):"",w=b?.state?.toLowerCase(),_=v===e.status.textContent||(Ki[w]??w)===r;e.stage.hidden=!h||!x||!v||_,e.timings.hidden=e.elapsed.hidden&&e.stage.hidden,L(e.progressLabel,a?"Progression":"Progress"),L(e.remainingLabel,a?e.combined?"Temps restant":"Restant":"Remaining");let S="";d!==null&&(S=d===c?Pe(n,t.progress_entity).value:Be(n,d,t.progress_entity)),L(e.percentage,S),L(e.time,f),e.etaLabel&&L(e.etaLabel,a?"Fin prévue":"ETA"),L(e.etaValue,e.combined?g:(a?"Fin à ":"Ends at ")+(g??"")),L(e.elapsed,(a?"Écoulé ":"Elapsed ")+(m??"")),L(e.stage,v),o(e.completion,t.progress_entity),o(e.remaining,t.remaining_time_entity),o(e.eta,t.end_time_entity),o(e.elapsed,t.elapsed_time_entity),o(e.stage,t.stage_entity)}function Jl(e,t,n,i,a,r){let o=n.states?.[t.light_entity],s=r==="pause",l=nn(n.entities,t.entity),c=m=>t[`${m}_action`]??(l[m]?{action:"perform-action",perform_action:"button.press",target:{entity_id:l[m]}}:void 0),d=c("pause"),f=c("resume"),g=c("stop");typeof g=="string"&&(g={action:g}),tn(g)&&g.confirmation==null&&(g={...g,confirmation:{text:a?"Arrêter cette impression ?":"Stop this print?"}});for(let{key:m,button:x,icon:b,label:h,fr:v,en:w}of e.actions){let _=m==="pause",S=m==="light",z=_&&s?"resume":m,C=_?s?f:d:S?Il:g;x.hidden=_?!tn(d)&&!tn(f):S?!t.light_entity:!tn(g);let A=r==="running"||s||!_&&r==="prepare";e.combined&&!S&&!A&&(x.hidden=!0);let p=t[`${z}_action`]==null&&l[z],j=p?n.states?.[p]?.state:void 0;if(x.disabled=S?!$t(o):!tn(C)||!A||!!p&&(!j||j==="unavailable"),S){let y=o?.state==="on";x.setAttribute("aria-pressed",String(y)),x.setAttribute("aria-label",a?v:w),x.title=a?v:w,b.icon=y?"mdi:lightbulb-on":"mdi:lightbulb-outline"}_&&(b.icon=s?"mdi:play":"mdi:pause"),L(h,_&&s?a?"Reprendre":"Resume":a?v:w),ge(x,n,i,S?t.light_entity:t.entity,S?{tap_action:C,hold_action:Rn}:{tap_action:C})}e.controls.hidden=e.actions.every(({button:m})=>m.hidden||m.parentElement!==e.controls)}function Gr(e,t,n,i){let a=Hi.get(e);(!a||a.config!==i)&&(a?.camera?.disconnect(),a=Vl(e,i),Hi.set(e,a));let r=n.locale?.language||n.language||"en",o=(n.language||r).startsWith("fr"),s=(m,x)=>{x&&ge(m,n,e.host,x,Ol)},l=n.states?.[t.entity]?.state?.toLowerCase()??"unavailable",c=Object.hasOwn(Ki,l)?Ki[l]:l,d=n.states?.[t.job_entity];L(a.name,t.name||(o?"Imprimante 3D":"3D printer"));let f=nn(n.entities,t.entity).cover_image;a.modelPreview.icon.icon=t.icon||"mdi:printer-3d",a.modelPreview.update(c==="idle"?void 0:n.states?.[f],f,o,s),a.job.hidden=!$t(d)||c==="idle",L(a.job,a.combined?$l(d?.state):d?.state),a.combined&&(a.job.title=d?.state??""),a.card.dataset.status=c,a.status.hidden=!t.entity;let g=Object.hasOwn(Rr,c)&&Rr[c][o?0:1];L(a.status,a.combined&&c==="running"?o?"En cours":"Printing":g||$e(n,t.entity)),s(a.status,t.entity),s(a.job,t.job_entity),a.camera?.connect(),a.camera?.update(n,o),Ul(a,t,n,r,o,c,s),a.readingsTitle&&L(a.readingsTitle,o?"Températures":"Temperatures");for(let m of a.rows){let x=a.combined&&m.layer?o?"Couches":"Layers":o?m.fr:m.en;L(m.label,x);let b=Pe(n,m.id),h=b.numeric?b.value:"—",v=!m.layer&&b.unit?" "+b.unit:"";if(L(m.main,h),L(m.unit,v),m.id&&m.measured.setAttribute("aria-label",x+" "+h+v),s(m.label,m.id??m.targetId),s(m.measured,m.id),m.target){let w=Pe(n,m.targetId),_=Q(n.states?.[m.targetId]?.state),S=!m.layer&&_===(w.unit==="°F"?32:0),z=!Ui.has(c)||S&&m.targetId===t.chamber_target_entity;m.target.hidden=!m.layer&&(!w.numeric||!a.combined&&z);let C=m.layer?w.value:w.text;if(a.combined&&!m.layer){S&&(C=o?"Arrêt":"Off");let A=w.numeric&&!S&&!!v&&b.unit===w.unit;m.group.toggleAttribute("data-shared-unit",A),m.group.toggleAttribute("data-long-values",A&&h.length+w.value.length>6)}if(!m.target.hidden){let A=m.layer?o?"Nombre total de couches":"Total layers":x+" · "+(o?"Cible":"Target");L(m.targetValue," / "+C),m.target.setAttribute("aria-label",A+" "+C),m.layer||(m.target.title=(o?"Cible ":"Target ")+C),s(m.target,m.targetId)}}}if(a.ams){let m=Pe(n,t.ams_humidity_entity);a.ams.humidity.hidden=!t.ams_humidity_entity||!m.numeric,L(a.ams.humidityText,(o?"Humidité ":"Humidity ")+m.text),s(a.ams.humidity,t.ams_humidity_entity);let x=Ie(n,0);for(let b of a.ams.rows){let h=Wl(n.states?.[b.id]),v=h.active&&Ui.has(c);b.row.dataset.kind=h.kind,b.row.toggleAttribute("data-active",!!v);let w=h.kind==="empty"?o?"Vide":"Empty":h.material||"—";if(b.paintSpool){b.paintSpool(h);let[_,...S]=w.replace(/^Bambu(?: Lab)?\s+/i,"").split(" · ");L(b.material,_),L(b.colorName,S.join(" · ")),b.button.title=w,b.button.setAttribute("aria-current",v?"true":"false"),b.row.toggleAttribute("data-low",h.percent!=null&&h.percent<=5),b.row.toggleAttribute("data-unknown",h.kind==="spool"&&h.percent==null)}else b.swatch.style.setProperty("--spool",h.color??""),L(b.material,w);b.percent.hidden=h.percent==null,b.weight.hidden=h.weight==null,b.amounts.hidden=b.percent.hidden&&b.weight.hidden,b.percent.hidden||L(b.percent,x.format(h.percent)+" %"),b.weight.hidden||L(b.weight,x.format(h.weight)+" g"),s(b.button,b.id)}}Jl(a,t,n,e.host,o,c),It(a.sections,t,n,e.host)}function Xr(e){Hi.get(e)?.camera?.disconnect()}var Gl=St+Ft+`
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
`,Yr=new WeakMap,Gi=e=>e&&(e.action??e)!=="none";function Zr(e,t){if(Gi(t))return u("button","measure-action",e)}function Qr(e,t,n,i,a,r,o){e&&(e.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),ge(e,t,n,i,{tap_action:a}))}function Xl(e,t){let n=u("style");n.textContent=Gl;let i=u("ha-card");i.classList.toggle("side-sections",t.sections_position==="side"&&!!t.sections?.length),e.replaceChildren(n,i);let a=u("div","heading",i),r=[t.tap_action,t.hold_action,t.double_tap_action].some(Gi),o=u(r?"button":"div","identity",a),s=u("span","icon",o),l=U("mdi:gauge");s.append(l);let c=u("span",null,o),d=u("span","name",c),f=u("span","subtitle",c),g=u(Gi(t.badge?.tap_action)?"button":"span","badge",a),m=u("div","gauge-area",i),x=u("div","gauge",m),b=Zr(m,t.value_tap_action),h=u("div","face",x),{paintDial:v}=zt(h),w=u("div","reading",h),_=u("span","label",w),S=u("div","number",w),z=u("span",null,S),C=u("span","unit",S),A=u("div","bounds",x),p=u("span",null,A),j=u("span",null,A),y=u("dl","measurements",i),T=(t.information??[]).map(N=>{let M=u("div",null,y),F=u("dt","measurement-name",M),R=u("dd","measurement-value",M);return{description:F,value:u("span",null,R),unit:u("span","unit",R),action:Zr(M,N.tap_action)}});y.hidden=!T.length;let k=Ot(i,t.sections??[]);return{config:t,card:i,heading:a,identity:o,icon:s,glyph:l,name:d,subtitle:f,badge:g,gauge:x,paintDial:v,label:_,value:z,unit:C,lower:p,upper:j,gaugeAction:b,measurements:T,sections:k}}function eo(e,t,n){let i=Pe(t,n.entity,n.attribute);L(e.value,i.numeric?i.value:"—");let a=i.numeric?n.unit??i.unit:"";return L(e.unit,a),a}function to(e,t,n,i){let a=Yr.get(e);(!a||a.config!==i)&&(a=Xl(e,i),Yr.set(e,a));let r=n.states[t.entity],o=r?.attributes.friendly_name??t.entity,s=(n.language||n.locale?.language||"").startsWith("fr"),l=t.name||o||(s?"Jauge":"Gauge"),c=t.label||o||l;a.card.style.setProperty("--tone",ue(t.color)),a.glyph.icon=t.icon||r?.attributes.icon||"mdi:gauge",L(a.name,l),a.name.hidden=t.show_name===!1,L(a.subtitle,t.subtitle),a.subtitle.hidden=!t.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let d=Ce(n,t);d&&a.icon.append(d),a.icon.hidden=t.show_name===!1&&!d,a.identity.hidden=a.name.hidden&&a.subtitle.hidden&&a.icon.hidden,a.identity.localName==="button"&&ge(a.identity,n,e.host,t.entity,t);let f=t.badge,g=f?.name||(f?.entity?$e(n,f.entity):"");L(a.badge,g),a.badge.hidden=!g,a.heading.hidden=a.identity.hidden&&a.badge.hidden,a.badge.style.setProperty("--badge-tone",ue(f?.color,"var(--quiet)")),a.badge.localName==="button"&&ge(a.badge,n,e.host,f.entity??t.entity,f);let{min:m=0,max:x=100}=t,b=t.attribute?r?.attributes[t.attribute]:r?.state,h=Q(b),v=h===null?null:Math.max(0,Math.min(1,(h-m)/(x-m)));a.paintDial(v||null),L(a.label,c);let w=eo(a,n,t),_=[a.value.textContent,w].filter(Boolean).join(" ");Qr(a.gaugeAction,n,e.host,t.entity,t.value_tap_action,c,_);let S=t.unit??(t.attribute?"":r?.attributes.unit_of_measurement??""),z=Ie(n,6),C=A=>[z.format(A),S].filter(Boolean).join(" ");if(L(a.lower,C(m)),L(a.upper,C(x)),h===null)for(let A of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(A);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",m),a.gauge.setAttribute("aria-valuemax",x),a.gauge.setAttribute("aria-valuenow",Math.max(m,Math.min(x,h))),a.gauge.setAttribute("aria-valuetext",_);a.measurements.forEach((A,p)=>{let j=t.information[p],y=j.name||n.states[j.entity]?.attributes.friendly_name||j.entity;L(A.description,y);let T=eo(A,n,j),k=[A.value.textContent,T].filter(Boolean).join(" ");Qr(A.action,n,e.host,j.entity,j.tap_action,y,k)}),It(a.sections,t,n,e.host)}var Yl=Ft+`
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
`,no=new WeakMap,io="mdi:format-list-bulleted";function Zl(e,t){let n=u("style");n.textContent=Yl;let i=u("ha-card");e.replaceChildren(n,i);let a=u("header","details-heading",i);a.hidden=t.show_name===!1,i.classList.toggle("headingless-details",a.hidden);let r=u("span","details-icon",a),o=U(io);r.append(o);let s=u("h2","details-name",a),l=Ot(i,t.sections??[]);return{config:t,card:i,icon:r,glyph:o,name:s,sections:l}}function ao(e,t,n,i){let a=no.get(e);(!a||a.config!==i)&&(a=Zl(e,i),no.set(e,a));let r=(n.language||n.locale?.language||"").startsWith("fr");L(a.name,t.name||(r?"Détails":"Details")),a.glyph.icon=t.icon||io,a.card.style.setProperty("--tone",ue(t.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let o=Ce(n,t);o&&a.icon.append(o),It(a.sections,t,n,e.host)}var Ql=`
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
`,ro=new WeakMap;function Re(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function ec(e){let t=ro.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=Ql;let i=Re("ha-card","square"),a=Re("button","surface"),r=Re("div","body"),o=Re("span","main-icon"),s=Re("div","title"),l=Re("button","value"),c=Re("span","number"),d=Re("span","unit");l.append(c,d);let f=Re("button","secondary"),g=Re("span","art");g.setAttribute("aria-hidden","true");let m=Re("div","footer"),x=Re("div","buttons"),b=Re("span","alert");m.append(f,x),r.append(o,s,l,g,m),i.append(a,r,b),e.replaceChildren(n,i);let h={card:i,body:r,surface:a,icon:o,title:s,value:l,number:c,unit:d,secondary:f,art:g,buttons:x,alert:b,subViews:new Map};return ro.set(e,h),h}function tc(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function nc(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function ic(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function ac(e,t,n,i){let{buttons:a,card:r,subViews:o}=e,s=tc(n),l=s.filter(m=>Ue(i,m.visibility,m.entity)),c=new Set(l.map(m=>m.index));for(let[m,x]of o)c.has(m)||(x.element.remove(),o.delete(m));let d=null;for(let m of l){let x=o.get(m.index);if(!x){let j=Re("button","sub"),y=Re("span","sub-icon"),T=Re("span","sub-label"),k=Re("span","sub-alert");j.append(y,T,k),x={element:j,icon:y,label:T,badge:k},o.set(m.index,x)}let{element:b,icon:h,label:v,badge:w}=x;b.dataset.position=String(m.index+1),b.dataset.pinIndex=String(m.index+1),(b.previousElementSibling!==d||b.parentNode!==a)&&a.insertBefore(b,d?d.nextElementSibling:a.firstElementChild),d=b;let _=i.states?.[m.entity],S=m.type==="switch",z=m.name??_?.attributes?.friendly_name??m.entity??"",C=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&C.push(z),(m.show_state||m.attribute)&&C.push(lt(i,m.entity,m));let A=C.join(" · ");L(v,A),v.hidden=!A||S,b.setAttribute("aria-label",[z,...C.filter(j=>j!==z)].filter(Boolean).join(" · ")),b.title=b.getAttribute("aria-label"),b.classList.toggle("switch",S),S?(b.setAttribute("role","switch"),b.setAttribute("aria-checked",["on","locked","open"].includes(_?.state)?"true":"false")):(b.removeAttribute("role"),b.removeAttribute("aria-checked")),h.hidden=m.show_icon===!1||S,h.hidden||Ve(h,i,m.entity,{icon:m.icon}),Ke(b,{...m,color:m.color??n.color},i,m.entity);let p=Ce(i,n,m.entity?[m.entity]:[]);w.replaceChildren(...p?[p]:[]),ge(b,i,t.host,m.entity,ic(m))}a.toggleAttribute("hidden",l.length===0);let f=n.controls==="measure",g=nc(n,s);a.classList.toggle("measure",f),a.classList.toggle("corner",g),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",g&&l.length>0)}var oo={tap_action:{action:"more-info"}};function so(e,t,n){let i=ec(e),{card:a,surface:r,icon:o,title:s,value:l,number:c,unit:d,secondary:f,art:g,alert:m}=i,x=t.entity,b=n.states?.[x],h=t.name??b?.attributes?.friendly_name??x??"",v=Xe(n,t.secondary,x),w=v.text.trim()!=="",_=t.state==null?Pe(n,x,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},S=_.unit,z=t.illustration||t.image,C=!1;if(z){let F=Ve(g,n,x,t);C=!!F&&(F.localName==="img"||!!F.querySelector("img"))}g.toggleAttribute("hidden",!C),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!z),o.hidden||(Ve(o,n,x,{icon:t.icon}),Ke(o,t,n,x)),a.classList.toggle("no-icon",o.hidden),a.classList.toggle("illustrated",C),a.classList.toggle("art-centered",C&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let A=Q(t.progress_max);a.toggleAttribute("data-progress",A>0),A>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(Q(b?.state)??0)*100/A))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0);let p=t.auto_height===!0&&!C&&t.controls!=="measure",j=p&&!o.hidden&&t.icon_position==="bottom_right";a.classList.toggle("compact-header",p&&!j&&t.compact_header===!0),a.classList.toggle("icon-bottom-right",j),a.classList.toggle("value-right",t.value_alignment==="right"),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!w&&!t.auto_height&&!C&&t.controls!=="measure"),a.style.setProperty("--dp-accent",ue(t.color));let y=ue(t.border_color,"");a.style.boxShadow=y?"inset 0 0 0 2px "+y:"",L(s,h),s.toggleAttribute("hidden",t.show_name===!1),s.title!==h&&(s.title=h),L(c,_.value),L(d,S),l.classList.toggle("textual",j&&!_.numeric),l.toggleAttribute("hidden",t.show_state===!1||_.value==="");let T=[_.value,S].filter(Boolean).join(" ");l.title!==T&&(l.title=T);let k=[h,T].filter(Boolean).join(" · ");l.ariaLabel!==k&&(l.ariaLabel=k),l.disabled=t.card_only_action===!0,ge(l,n,e.host,x,oo),f.toggleAttribute("hidden",!w),mt(f,v.text,t.secondary_bold===!0),f.title!==v.text&&(f.title=v.text),f.toggleAttribute("disabled",!v.entity||t.card_only_action===!0),f.style.pointerEvents=v.entity?"":"none",v.entity&&ge(f,n,e.host,v.entity,oo),r.ariaLabel!==h&&(r.ariaLabel=h),ge(r,n,e.host,x,t),ac(i,e,t,n);let N=Ae(t),M=Ce(n,t,N);m.classList.toggle("on-icon",!o.hidden),m.replaceChildren(...M?[M]:[]),Oe(a,n,t,N)}var Bn=new WeakMap,Ye={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},Vn=new Set(["off","standby"]),po=new Set(["switch","light","input_boolean","fan","remote"]),lo={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},rc=`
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
`;function Hn(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function dt(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function oc(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(po.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&dt(t,Ye.volume)?"volume":["tv","projector"].includes(i)&&dt(t,Ye.turn_on|Ye.turn_off)?"power":dt(t,Ye.play|Ye.pause)?"play_pause":dt(t,Ye.volume)?"volume":dt(t,Ye.turn_on|Ye.turn_off)?"power":"none"}function mo(e,t,n){if(!Hn(t))return;let i=e.entity.split(".")[0],a=Vn.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(po.has(i)||i==="media_player"&&dt(t,Ye[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&dt(t,Ye.volume))return"media_player.volume_set";if(n==="play_pause"){let r=Gt(t.state);if(dt(t,r?Ye.pause:Ye.play))return r?"media_player.media_pause":"media_player.media_play"}}}function fo(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!Hn(t)||Vn.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:fn(t)}function sc(e,t,n,i,a=fo(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Xe(e,t.secondary,t.entity).text;if(!Hn(n))return $e(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!Vn.has(n.state)&&r.media_title?a?r.media_title+" · "+it(a.position):r.media_title:$e(e,t.entity)}function go(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=fo(n,i,a);r?.ticking?e.stopPlayback??=gn(e.el,()=>go(e)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null);let o=sc(t,n,i,a,null),s=r?" · "+it(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),d=" · "+it(c);e.clock.dataset.reserve!==d&&(e.clock.dataset.reserve=d)}L(e.detailLabel,o),L(e.clockValue,s);let l=[e.name.textContent,o+s].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}var Xi=e=>e==null||e==="none"||e.action==="none";function co(e,t){let{current:n,host:i}=e,a=mo(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),ke(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function lc(e){let t=u("article","activity"),n=u("button","main"),i=u("span","art"),a=u("span","copy"),r=u("span","name"),o=u("span","detail"),s=u("span","detail-label",o),l=u("span","detail-clock",o),c=u("span","clock-value",l);a.append(r,o),n.append(i,a);let d=u("button","command"),f=U("mdi:power");d.append(f);let g=u("label","volume"),m=u("input","level"),x=u("output","percentage");m.type="range",m.min=0,m.max=100,m.step=1,x.setAttribute("aria-hidden","true"),g.append(m,x),t.append(n,d,g);let b={el:t,host:e,main:n,art:i,name:r,detail:o,detailLabel:s,clock:l,clockValue:c,command:d,glyph:f,volume:g,input:m,output:x};d.addEventListener("click",()=>co(b)),m.addEventListener("pointerdown",()=>{clearTimeout(b.reconcile),b.dragging=!0});for(let h of["pointerup","pointercancel","lostpointercapture","blur"])m.addEventListener(h,()=>{b.dragging=!1});return m.addEventListener("input",()=>{x.textContent=m.value+" %"}),m.addEventListener("change",()=>{co(b,Number(m.value)),clearTimeout(b.reconcile),b.reconcile=setTimeout(()=>{!b.dragging&&b.el.isConnected&&b.serverLevel!=null&&(m.value=String(b.serverLevel),x.textContent=b.serverLevel+" %")},2e3)}),b}function cc(e,t,n,i,a){let r=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&r&&r.connection===i.connection&&vt(r,i)&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(g=>r.states?.[g]===i.states?.[g])&&e.alertSensors.every(g=>r.states?.[g]===i.states?.[g]))return;let s=i.states?.[t.entity],l=oc(t,s);e.current={hass:i,item:t,entity:s,mode:l};let c=t.name??s?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,go(e),e.main.disabled=t.tap_action!=null&&Xi(t.tap_action)&&Xi(t.hold_action)&&Xi(t.double_tap_action),ge(e.main,i,e.host,t.entity,t),Ve(e.art,i,t.entity,t),o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:Kt(n.alert_manager,t.alert_manager)},e.alertSensors=un(e.policy),e.ids=Ae(t));let d=e.alertSensors.map(g=>i.states?.[g]);if(o||e.lang!==a||d.some((g,m)=>e.sources[m]!==g)){let g=Ce(i,e.policy,e.ids);e.badge?.remove(),g&&e.art.append(g),e.badge=g,e.sources=d,e.lang=a,Oe(e.el,i,e.policy,e.ids)}let f=mo(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let g=Gt(s?.state),m=Hn(s)&&!Vn.has(s.state);e.glyph.icon=l==="power"?"mdi:power":g?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!f;let x=l==="power"?a[m?5:4]:a[g?7:6];e.command.title=x+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(m)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let g=s?.attributes?.volume_level,m=typeof g=="number"&&Number.isFinite(g),x=m?Math.round(Math.max(0,Math.min(1,g))*100):null;e.input.disabled=!f||!m,e.input.setAttribute("aria-label",a[8]+" · "+c);let b=x!==e.serverLevel;e.serverLevel=x,!e.dragging&&b&&(e.input.value=String(x??0),e.output.textContent=m?x+" %":"—")}}function Yi(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function uo(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),o=t>0?r.find(s=>s>1):r.findLast(s=>s<-1);n.scrollBy({left:(o??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function dc(e){let t=document.createElement("style");t.textContent=rc;let n=u("div","carousel"),i=u("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=u("button","step"),r=u("button","step"),o=u("div","empty");a.append(U("mdi:chevron-left")),r.append(U("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,o),e.replaceChildren(t,n);let s={root:e,frame:n,rail:i,prev:a,next:r,empty:o,rows:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),s.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",s.onTab,!0),a.addEventListener("click",()=>uo(s,-1)),r.addEventListener("click",()=>uo(s,1)),i.addEventListener("scroll",()=>Yi(s),{passive:!0}),s.observer=new ResizeObserver(()=>{s.navigationFrame=requestAnimationFrame(()=>Yi(s))}),s.observer.observe(i),Bn.set(e,s),s}function ho(e){let t=Bn.get(e);if(t){Bn.delete(e),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0);for(let n of t.rows.values())clearTimeout(n.reconcile),n.stopPlayback?.();ft(t,!0)}}function bo(e,t,n){let i=Bn.get(e)??dc(e),a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=lo[a]??lo.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let o=new Map;for(let[c,d]of(t.items??[]).entries())typeof d?.entity=="string"&&Ue(n,d.visibility,d.entity)&&o.set(c,d);for(let[c,d]of i.rows)o.has(c)||(clearTimeout(d.reconcile),d.stopPlayback?.(),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let s=null;for(let[c,d]of o){let f=i.rows.get(c);f||(f=lc(e.host),f.el.dataset.pinIndex=String(c+1),i.rows.set(c,f),i.observer.observe(f.el),i.rail.insertBefore(f.el,s?s.nextElementSibling:i.rail.firstElementChild)),cc(f,d,t,n,r),s=f.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=r[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;ft(i,!l),Yi(i)}var uc=new Set(["color","icon_color","background","icon"]);function xo(e,t,n){if(!e?.states||!n&&!e.entity)return null;let i=new Map;for(let[a,r]of Object.entries(e.states)){if(!r||typeof r!="object")continue;let o=Object.entries(r).filter(([s,l])=>uc.has(s)&&typeof l=="string");o.length&&i.set(a,Object.fromEntries(o))}return i.size?{entity:e.entity||n,path:t,states:i}:null}function yo(e,t){let n=!1;for(let i of e){let a=t.states[i.entity]?.state??"unknown",r=i.states.get(a);r!==i.selected&&(i.selected=r,n=!0)}return n}function vo(e,t){for(let{path:n,selected:i}of t)i&&Object.assign(n.reduce((a,r)=>a[r],e),i)}var wo=new WeakMap,Kn=new WeakMap,pc=6e4,mc=1024,fc=new Set(["tap_action","hold_action","double_tap_action","pause_action","resume_action","stop_action","visibility","alert_manager","pin","reactions"]),gc=e=>typeof e=="string"&&/{[{%#]/.test(e);function ko(e,t){let n=st(e)==="flow",i=[];function a(r,o,s){if(gc(r))i.push({path:o,template:r,entity:s});else if(r&&typeof r=="object"){let l=n&&o.at(-2)==="slots"?r.primary:null,c=typeof l=="string"&&l.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],d=r.entity||c||s;if(t&&r.state_styles){let f=xo(r.state_styles,o,d);f&&t.push(f)}for(let[f,g]of Object.entries(r))f!=="entity"&&f!=="state_styles"&&!fc.has(f)&&a(g,[...o,f],d)}}return a(e,[],e.entity),i}function _o(e,t,n,i=""){let a=wo.get(e);a||wo.set(e,a=new Map);let r=JSON.stringify([t.template,t.entity||"",i]),o=a.get(r);if(!o){let s=Kn.get(e)?.get(r);Kn.get(e)?.delete(r),o={listeners:new Set,value:s?.expires>Date.now()?s.value:""},a.set(r,o);let l={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(l.variables={entity:t.entity,config:{entity:t.entity}}),o.subscription=Promise.resolve().then(()=>e.subscribeMessage(c=>{if(!o.listeners.size)return;o.received=!c.error;let d=c.error?"":c.result??"";if(d!==o.value){o.value=d;for(let f of o.listeners)f(d)}},l)).catch(()=>{})}return o.listeners.add(n),(o.received||o.value!=="")&&n(o.value),()=>{if(o.listeners.delete(n),!o.listeners.size){if(a.delete(r),o.received){let s=Kn.get(e);s||Kn.set(e,s=new Map),s.set(r,{value:o.value,expires:Date.now()+pc}),s.size>mc&&s.delete(s.keys().next().value)}o.subscription.then(s=>s?.()).catch(()=>{})}}}function zo(e,t,n,i,a){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),o=[],s=[];for(let l of t){let c=l.path.slice(0,-1).reduce((x,b)=>x[b],r),d=l.path.at(-1),f=[...new Set(Array.from(l.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),x=>x[1]||x[2]))],g=["secondary","value_secondary"].includes(d)&&f.length===1;if(c[d]=g?{text:"",entity:f[0]}:"",!n?.subscribeMessage)continue;let m=x=>{(g?c[d].text:c[d])!==x&&(c[d]=g?{text:x,entity:f[0]}:x,i())};if(/\b(?:rounded|with_unit)\s*=\s*(?:true|True)\b/.test(l.template)){let x=Ae({entity:l.entity,template:l.template}),b,h,v=w=>{let _=JSON.stringify(x.map(S=>w?.[S]?.display_precision));b!==_&&(b=_,h?.(),h=_o(n,l,m,_))};v(a),s.push(v),o.push(()=>h())}else o.push(_o(n,l,m))}return{config:r,refreshPrecision:s.length?l=>s.forEach(c=>c(l)):void 0,dispose(){for(let l of o)l()}}}var So=`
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
${wt}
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

`;var Un=new WeakMap,Zi=new WeakMap,Ao={action:"none"},Co={action:"more-info"};function hc(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function bc(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function xc(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[o,s]of e.entries()){let l=bc(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return o;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=o)}return r}function ea(e){return((st(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?Co:Ao)}))}function yc(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function Qi(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=t.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,a+o+12-l)}let r=Zi.get(t);if(!r&&i){let o=u("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:o,bars:new Map},Zi.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),Zi.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function Eo(e){if(!e.visible)return;let t=xc(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function vc(e){let t=()=>Eo(e),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,t);let{panel:i,page:a}=yc(e.root.host);e.page=a;let r=()=>{if(i){let o=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",o.left+"px"),e.card.style.setProperty("--panel-width",o.width+"px")}Qi(e)};e.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,t);a&&window.removeEventListener("resize",r),e.floating=!1,Qi(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function wc(e,t,n){let i=u("style");i.textContent=So;let a=t==="navigation",r=u("ha-card",a?"structure-nav":"structure-header"),o=u(a?"nav":"div",a?"":n,r),s={root:e,card:r,frame:o,rows:[],layout:t,variant:n};if(!a){let l=u(n==="section"?"h2":"h1","heading",o);s.heading=u("button","",l),s.headingArt=u("span","glyph",s.heading),s.headingText=u("span","label",s.heading),s.headingAlert=u("span","status",s.heading)}return s.group=u("div","group",o),a&&(s.empty=u("span","empty",o)),e.replaceChildren(i,r),Un.set(e,s),a&&vc(s),s}function _c(e){let t=u("button","item",e.group),n=u("span","glyph",t),i=u("span","caption",t),a=u("span","status",t);return{control:t,art:n,caption:i,badge:a}}function kc(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=ct(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function Mo(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,o=i.show_icon!==!1&&!!(r||n);e.hidden=!o,o&&Ve(e,t,n,{icon:r})}function Lo(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&Ce(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function zc(e,t,n,i,a){let{hass:r,root:o,config:s}=e,l=n.entity,c=r.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";kc(e,t,d),t.item=n,t.control.dataset.pinIndex=String(a+1);let f=t.selector?.el||t.control;f.dataset.classes=n.css_class||"",n.feedback_color?f.style.setProperty("--feedback-color",ue(n.feedback_color)):f.style.removeProperty("--feedback-color");for(let h of["start","end"]){let v=n["badge_"+h];v!==void 0&&String(v).trim()?f.setAttribute("data-badge-"+h,String(v).trim()):f.removeAttribute("data-badge-"+h),f.style.setProperty("--badge-"+h,ue(n["badge_"+h+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let h=Date.parse(r.states?.[n.feedback_entity]?.state),v=h+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let w=Number.isFinite(h)&&h<=Date.now()&&v>0;f.toggleAttribute("data-feedback",w),w&&(t.feedbackTimer=setTimeout(()=>f.removeAttribute("data-feedback"),v))}else f.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let g=n.name??c?.attributes?.friendly_name??"",m=n.show_state||n.attribute||d?lt(r,l,n):"",x=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?g:"",m].filter(Boolean).join(" · ");L(t.caption,x),t.caption.hidden=!x;let b=[g||(i?n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",b),t.control.title=b,Mo(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),d&&t.selector.update(r,l,b),!i){Ke(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let h=n.color_thresholds?t.art.style.color:ue(n.background||n.color,"");f.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:h?`color-mix(in srgb, ${h} 16%, var(--surface))`:"",f.style.opacity=n.opacity==null?"":String(hc(n.opacity,1,0,1))}d||(ge(t.control,r,o.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),Lo(t.badge,r,Kt(s.alert_manager,n.alert_manager),l)}function Sc(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=ea(n),e.itemsConfig=n);let r=e.items,o=[];for(r.forEach((s,l)=>{let c=e.rows[l]??(e.rows[l]=_c(e)),d=Ue(t,s.visibility,s.entity||n.entity);d&&zc(e,c,s,a,l),(c.selector?.el||c.control).hidden=!d,d&&o.push({...s,index:l})});e.rows.length>r.length;){let s=e.rows.pop();clearTimeout(s.feedbackTimer),(s.selector?.el||s.control).remove()}if(e.group.hidden=!o.length,e.visible=o,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let s=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",s),i.hidden=!o.length&&!s,e.empty.hidden=!!o.length,!o.length&&s&&L(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let l=!s&&!i.hidden;e.floating!==l&&(e.floating=l,Qi(e)),Eo(e)}else{let s=n.entity,l=n.name??t.states?.[s]?.attributes?.friendly_name??s??"";L(e.headingText,String(l)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(l)),Mo(e.headingArt,t,s,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.dim_unavailable_icon||n.icon_opacity_unavailable!=null)&&Ke(e.headingArt,{...n,show_background:!1},t,s);let c=n.tap_action??(s?Co:Ao);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,ge(e.heading,t,e.root.host,s,{...n,tap_action:c}),Lo(e.headingAlert,t,n.alert_manager,s)}}function No(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=Un.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(Jn(e),r=wc(e,i,a)),r.config=t,r.hass=n,Sc(r)}var Po=(e,t,n)=>No(e,t,n,"header"),jo=(e,t,n)=>No(e,t,n,"navigation");function Jn(e){let t=Un.get(e);if(t){Un.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect()}}var Gn=new Map,ta=36e5,Ac=24*ta;function an(e,t,n=0){let i=Gn.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},Gn.size>=32&&Gn.clear(),Gn.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),d=f=>Number(c.find(g=>g.type===f).value);return Date.UTC(d("year"),d("month")-1,d("day"))},r=a(e)+n*Ac;if(i.dates.has(r))return i.dates.get(r);let o=(r-36*ta)/1e3,s=(r+36*ta)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);a(l*1e3)<r?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,s*1e3),s*1e3}var To=new WeakMap;function qo(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=an(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=To.get(o);s||To.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let d={at:i,pending:!0},f={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>e.callWS(f)).then(g=>{let m=new Map;for(let x of a){let b=null;for(let h of Array.isArray(g?.[x])?g[x]:[]){let v=new Date(h.start).getTime();v>=r&&v<i&&Number.isFinite(h.change)&&(b=(b??0)+h.change)}m.set(x,b)}return m}).catch(()=>null).finally(()=>{d.pending=!1}),s.set(l,d),d.promise}function na(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function Wt(e){if(!e)return null;let t=na(e.statistic_ids),n=na(e.subtract_statistic_ids??[]),i=na(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:o,factor:e.negate===!0?-r:r}}function ia(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var Fo=`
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
${wt}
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

`;var Oo=()=>Ct+`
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
`;var rn=new WeakMap,$o=/\*\*(.+?)\*\*/g,bt={action:"more-info"},ot={action:"none"},aa=e=>e===!0||e==="true",Wo=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),ra=e=>e==="tv"||e==="amplifier",Xn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Rt(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,ge(e,t.hass,t.root.host,n,{...i,tap_action:r||ot})}function Do(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:Ro(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function Bt(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var Cc=Object.keys(ut);function Ro(e){return Cc.find(t=>Bt(e,ut[t]))}function Ec(e,t){let n=Do(e),i=n.filter(f=>Ue(t,f.visibility,f.entity)),a=!!(e.illustration||e.image);function r(f){let g=ut[f],m=i.find(b=>Bt(b,g)),x=m?.entity;return x&&m?.show_state!==!1?{...m,entity:x,label:"",cls:g}:null}let o=r("temperature_entity"),s=a?null:r("humidity_entity"),l=n.some(f=>Bt(f,"room-temperature")),d=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:d?[d]:[o,s].filter(Boolean),buttons:i.filter(f=>!Ro(f))}}function Mc(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||aa(a.enabled))&&Ue(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function Lc(e,t){let n=e.states[t.entity],i=n?.attributes||{};if(ra(t.media_layout)){let c=!!n&&(!Wo(n.state)||t.media_layout==="amplifier"&&n.state==="idle"),d=t.media_layout==="tv"&&c&&(i.media_title||i.media_channel||i.app_name||Xe(e,t.secondary,t.entity).text),f=c&&(t.state||d||i.source);return{active:c,title:f||$e(e,t.entity),detail:""}}let a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||$e(e,t.entity)),o=[a&&(i.media_artist||i.media_series_title),a&&t.media_layout==="adaptive"&&i.media_album_name,i.source,Xe(e,t.secondary,t.entity).text],s=new Set([String(r).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||s.has(d)?!1:(s.add(d),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function Nc(e){let t=u("style");t.textContent=Fo;let n=u("ha-card"),i=u("button","surface",n),a=u("div","body",n),r=u("div","header",a),o=u("div","glyph",r),s=u("div","heading-text",r),l=u("div","name",s),c=u("span","subtitle",s),d=u("span","title-detail",r),f=u("div","metrics",a),g=u("button","detail",a),m=u("div","art",a),x=u("div","art-inner",m),b=u("button","art-trigger",m),h=u("div","badges",r),v=u("div","alert",a),w=u("div","footer",n),_=u("div","commands",w),S=u("div","native",w),z=u("div","progress",n),C=u("span","elapsed",z),A=u("progress","",z),p=u("span","total",z),j={root:e,style:t,card:n,surface:i,body:a,header:r,glyph:o,headingText:s,name:l,subtitle:c,titleDetail:d,metrics:f,detail:g,artwork:m,artInner:x,artButton:b,badges:h,alert:v,footer:w,commands:_,native:S,progress:z,elapsed:C,bar:A,total:p,rows:new Map,subs:new Map};return e.replaceChildren(t,n),rn.set(e,j),j}function Bo(e,t,n,i){let a=rn.get(e);(!a||a.card.parentNode!==e)&&(Yn(e),a=Nc(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",ue(t.color));let o=ue(t.border_color,"");r.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";aa(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",s||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=Ae(t),c=Ce(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),Oe(r,n,t,l),Rt(a.surface,a,t.entity,t,Xn(t.entity)?bt:ot),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function Vo(e,t,n,i){let{config:a,hass:r}=e;L(e.name,t),L(e.subtitle,i),e.subtitle.hidden=!i,e.headingText.classList.toggle("has-subtitle",!!i),e.headingText.classList.toggle("inline-subtitle",!!i&&a.subtitle_position==="inline"),L(e.titleDetail,a.title_detail??""),e.titleDetail.hidden=!a.title_detail,e.glyph.hidden=!n,n&&(Ve(e.glyph,r,a.entity,{icon:a.icon}),Ke(e.glyph,a,r,a.entity)),e.header.hidden=!t&&!i&&!n&&e.badges.hidden}function Ho(e,t,n){let{hass:i,config:a}=e;if(n){let s=Ve(e.artInner,i,a.entity,t);n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=Q(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function Pc(e){let t=u("div","metric"),n=u("div","label",t),i=u("button","value",t),a=u("span","metric-icon",i),r=e.cls==="room-temperature"?u("span","temperature-reading",i):i,o=u("span","number",r),s=u("span","unit",r),l=u("button","detail",t),c=u("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:o,unit:s,detail:l,inline:c}}function jc(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function Io(e,t,n){if(n===null)return{value:"—",unit:""};let[i,a]=t.statistic_ids??[],r=!a&&!t.subtract_statistic_ids?.length&&(t.operation??"sum")==="sum"&&(t.factor??1)===1;return{value:Be(e,n,r?i:void 0,2),unit:t.unit||""}}function Dt(e,t,n,i){let{hass:a}=t,r;n.statistics?r=Io(a,n.statistics,ia(Wt(n.statistics),i)):r=n.state!=null?jc(n.state,n.unit):Pe(a,n.entity,n.attribute);let o=n.unit??r.unit,s=o;if(n.cls==="room-temperature"){let d=r.text??n.state;o&&(s=typeof d=="string"&&d.startsWith(r.value)&&d.endsWith(o)?d.slice(r.value.length):" "+o),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}L(e.number,r.value),L(e.unit,s),e.unit.hidden=!s;let l=n.tap_action??(Xn(n.entity)?bt:ot);Rt(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(Xn(n.entity)?bt:ot)},l),e.value.setAttribute("aria-label",[n.label,r.value,o].filter(Boolean).join(" "));let c=Xe(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=Io(a,n.secondary_statistics,ia(Wt(n.secondary_statistics),e.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}mt(e.detail,c.text,t.config.secondary_bold,$o),e.detail.hidden=!c.text,Rt(e.detail,t,c.entity||n.entity,{},c.entity?bt:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function oa(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),L(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(U(n.icon))),Ke(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,Dt(e,t,n,null);return}let a=Wt(n.statistics),r=Wt(n.secondary_statistics);if(!a){e.request=null,Dt(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:a.ids,c=Date.now(),d;try{d=an(c,o)}catch{e.request=null,Dt(e,t,n,null);return}let f=JSON.stringify([i.user?.id,o,d,l]),g=i.connection||i;if((e.statisticsKey!==f||e.connection!==g)&&(e.statisticsKey=f,e.connection=g,e.changes=null,e.request=null),!t.statisticsVisible||document.hidden){Dt(e,t,n,e.changes);return}let m=qo(i,l,o,c);e.request!==m&&(e.request=m,m.then(x=>{if(!(e.request!==m||!e.el.isConnected||rn.get(t.root)!==t)){if(an(Date.now(),o)!==d){oa(e,t,e.item);return}e.changes=x,Dt(e,t,e.item,x)}})),Dt(e,t,n,e.changes)}function Tc(e){let t=[...e.rows.values()].some(i=>Wt(i.item?.statistics));if(t===!!e.refreshStatistics)return;if(!t){Ko(e);return}e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!(!e.statisticsVisible||document.hidden)){for(let i of e.rows.values())i.item.statistics&&oa(i,e,i.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics);let n=new IntersectionObserver(i=>{if(e.statisticsObserver!==n)return;let{intersectionRect:a}=i.at(-1),r=a.width>0&&a.height>0;e.statisticsVisible!==r&&(e.statisticsVisible=r,e.refreshStatistics())},{threshold:Number.EPSILON});e.statisticsObserver=n,n.observe(e.card)}function Ko(e){clearTimeout(e.statisticsTimer),e.statisticsObserver?.disconnect(),e.statisticsObserver=null,e.statisticsVisible=!1,e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function Uo(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function Jo(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let o=e.rows.get(r);o||e.rows.set(r,o=Pc(i)),Uo(e.metrics,o.el,a),oa(o,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));Tc(e),e.metrics.hidden=t.length===0}function qc(e,t){let n=t.type==="select";if(n)return{...ct(e.root.host),selector:n};let i=u("button","sub"),a=u("span","glyph",i),r=u("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function Fc(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],o=n.name??r?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",o||"Commande"),a.title=o,e.selector){e.update(i,n.entity,o,s,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!Wo(r.state):aa(n.active),c=n.type==="badge"||Bt(n,"room-status"),d=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",d),d==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let f=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&f.push(o),!c&&(n.show_state||n.attribute)&&f.push(lt(i,n.entity,n)),L(e.caption,f.join(" ")),e.caption.hidden=!f.length,e.glyph.hidden=n.show_icon===!1,Ve(e.glyph,i,n.entity,{icon:n.icon});let g=l&&r?.attributes?.rgb_color,m=Array.isArray(g)&&g.length===3&&g.every(Number.isFinite)?"rgb("+g.join(",")+")":void 0,x=n.color||m||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",ue(x)),Ke(e.glyph,{...n,color:x,show_background:!c&&n.show_background!==!1},i,n.entity);let b=t.card.classList.contains("room")&&n.entity?.startsWith("light.")&&r?.state==="on";cn(e.glyph,b&&!!m,i.themes?.darkMode,n.icon_outline_color);let h=d==="switch"?{action:"toggle"}:Xn(n.entity)?bt:ot;Rt(a,t,n.entity,n,h),s&&(a.disabled=!0),a.dataset.disabled=String(s),s&&ge(a,i,t.root.host,n.entity,{tap_action:ot,hold_action:ot,double_tap_action:ot})}function Go(e,t,n){let i=new Set,a=new Map;for(let r of t){let o=n(r,a);if(!o)continue;let s=r.index;i.add(s);let l=e.subs.get(s),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=qc(e,r),e.subs.set(s,l));let d=a.get(o)||0;Uo(o,l.el,d),Fc(l,e,r),a.set(o,d+1)}for(let[r,o]of e.subs)i.has(r)||(o.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function Xo(e,t){let n=e.config,i=t&&(n.media_layout==="adaptive"||ra(n.media_layout)),a=t?JSON.stringify([n.entity,n.hide,i]):"",r=n.hide;n.media_layout==="tv"&&(r={...r,volume_button:!0}),n.media_layout==="amplifier"&&(r={...r,previous_button:!0,play_pause_button:!0,next_button:!0,volume_button:!e.mediaActive||r?.volume_button});let o={entity:n.entity,controls:"media",hide:r,adaptiveMedia:i,mediaActive:e.mediaActive};e.controlKey!==a&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=a,i&&!e.hasMediaStyles&&(e.style.textContent+=Oo(),e.hasMediaStyles=!0),t&&(e.nativeControls=bn(e.native,o,e.root.host))),e.nativeControls?.update(e.hass,o),t||(e.native.hidden=!0)}function sa(e,t){let n=e.config,a=t&&["aligned","adaptive"].includes(n.media_layout)&&n.media_progress===!0&&e.mediaActive?fn(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,o=t?null:Q(n.progress?.value);e.progress.hidden=!r&&o===null,e.elapsed.hidden=e.total.hidden=!r,r?(L(e.elapsed,it(r.position)),L(e.total,it(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",it(r.position)+" / "+it(r.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=ue(n.progress?.color,"var(--accent)"),r?.ticking?e.stopPlayback??=gn(e.progress,()=>sa(e,!0)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null)}function Yo(e,t,n){let i=Bo(e,t,n,"room"),a=Ec(t,n),r=Math.max(1,Math.min(6,Math.round(Q(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),Ho(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,Jo(i,a.metrics);let o=Xe(n,t.secondary,t.entity);mt(i.detail,o.text,t.secondary_bold,$o),i.detail.hidden=!o.text,Rt(i.detail,i,o.entity,{},o.entity?bt:ot);let s=t.room_measures_position==="header"&&!a.illustrated&&!o.text&&!a.metrics.some(f=>f.cls==="state");i.metrics.classList.toggle("in-header",s),i.header.classList.toggle("with-metrics",s);let l=Go(i,a.buttons,f=>f.type==="badge"||Bt(f,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(s?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(o.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,Vo(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),Xo(i,!1),sa(i,!1)}function Zo(e,t,n){let i=Bo(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&t.variant==="strip"?"strip":"classic";i.card.classList.add(r),i.card.classList.toggle("room-banner",!a&&t.variant==="room_header"),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(a){let m=ra(t.media_layout),x=m||["expanded","aligned","adaptive"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(x),m&&i.card.classList.add("adaptive");let b=Lc(n,t);i.mediaActive=b.active;let h=m||x==="adaptive"&&!b.active;i.card.classList.toggle("media-idle",h);let v=n.states[t.entity]?.attributes.entity_picture,w=x==="classic"||b.active&&x!=="amplifier";if(m||!w){let z=typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},C=m?t.icon||(x==="tv"?"mdi:television":"mdi:amplifier"):"mdi:speaker";o={...t,icon:C,illustration:{...z,media_artwork:w&&z?.media_artwork!==!1}}}else x==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}});let _=w&&o.illustration?.media_artwork===!0&&typeof v=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(v)&&!/[\x00-\x1f\x7f]/.test(v)?v:"";i.card.classList.toggle("art-tint",!!_&&x!=="adaptive"&&!m),i.card.style.setProperty("--media-image",_?"url("+JSON.stringify(_)+")":"none");let S=h?[b.title||$e(n,t.entity),b.detail].filter(Boolean).join(" · "):b.title;s=[{entity:t.entity,state:S,secondary:h?"":b.detail,tap_action:t.value_tap_action,slot:1}]}else s=Mc(t,n);let l=!!(o.illustration||o.image);Ho(i,o,r!=="strip"&&l),i.artButton.hidden=!0,Jo(i,s);let c=Do(t).filter(m=>Ue(n,m.visibility,m.entity)),d=a&&c.find(m=>Bt(m,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),Rt(i.artButton,i,d.entity,d,bt)):delete i.artButton.dataset.pinIndex,Go(i,c,(m,x)=>m===d&&!i.artwork.hidden?null:m.type==="badge"?i.badges:(x.get(i.commands)||0)<3?i.commands:null);let f=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",g=!a&&r==="classic"&&t.variant!=="room_header"?t.subtitle:void 0;Vo(i,t.title||(r==="classic"?f:""),!1,g),a&&t.media_layout==="amplifier"&&t.media_short_name&&i.name.textContent?(i.shortName??=u("div","name short-name",i.headingText),L(i.shortName,t.media_short_name)):i.shortName&&(i.shortName.remove(),i.shortName=null),Xo(i,a),sa(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function Yn(e){let t=rn.get(e);if(t){rn.delete(e),Ko(t);for(let n of t.rows.values())n.request=null;t.stopPlayback?.(),t.nativeControls?.dispose()}}function oe(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Se(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function X(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&oe(i,"class",t),i}function Zn(e,t){let n=X("style");n.textContent=t;let i=X("ha-card");return e.replaceChildren(n,i),i}function Qn(e,t,n){let i=new Set(Ae(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let a=[...i],r=Ce(t,n,a);r?(e.badge||(e.badge=X("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),Oe(e.host,t,n,a)}var ei=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en";var Qo=`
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
`;var ti=new WeakMap,la=e=>e&&!["unknown","unavailable"].includes(e.state);function Oc(e,t,n,i,a,r=a(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=o:a(c.date)>=r)).sort((c,d)=>c.date-d.date).slice(0,n),l=s.flatMap(c=>[Q(c.temperature),Q(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function Ic(e){let t=Zn(e,Qo),n=X("div","sw-canvas"),i=X("div","sw-clock"),a=X("time"),r=X("span");i.append(a,r),i.hidden=!0;let o=X("div","sw-current"),s=X("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=X("div"),c=X("div","sw-name"),d=X("div","sw-condition");l.append(c,d);let f=X("button","sw-current-temperature");f.type="button";let g=X("span"),m=X("span","sw-current-unit");f.append(g,m),o.append(s,l,f);let x=X("div","sw-current-metrics"),b=X("div","sw-toolbar"),h=X("div","sw-tabs");oe(h,"role","group"),b.appendChild(h);let v=X("div","sw-forecast"),w=X("div","sw-status");oe(w,"role","status");let _=X("div","sw-message"),S=X("ha-icon"),z=X("span");oe(_,"role","status"),oe(S,"aria-hidden","true"),_.append(S,z),_.hidden=!0;let C=X("div","sw-detail");oe(C,"aria-live","polite");let A=X("span","sw-detail-title");C.appendChild(A),n.append(i,o,x,b,v,w,_,C),t.appendChild(n);let p={host:t,canvas:n,current:o,currentIcon:s,name:c,condition:d,temperature:f,temperatureValue:g,temperatureUnit:m,metrics:x,toolbar:b,tabs:h,forecast:v,status:w,detail:C,detailTitle:A,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};p.moreInfo=(T,k)=>{T.stopPropagation(),k&&ke(p.hass,e.host,k,{action:"more-info"},T.currentTarget)},f.addEventListener("click",T=>p.moreInfo(T,p.temperatureEntity)),p.stopSubscription=()=>{let T=p.subscription;T&&(T.active=!1,T.unsubscribe&&Promise.resolve(T.unsubscribe()).catch(()=>{}),p.subscription=null)},p.dispose=()=>{p.disposed=!0,p.stopSubscription(),p.connection?.removeEventListener?.("ready",p.retryForecast),clearTimeout(p.clockTimer),document.removeEventListener("visibilitychange",p.visibility),t.remove()},p.scheduleClock=()=>{if(clearTimeout(p.clockTimer),p.disposed||document.hidden)return;let T=p.layout==="strip"?6e4:36e5;p.clockTimer=setTimeout(()=>{p.render(!0),p.scheduleClock()},T-Date.now()%T+20)},p.visibility=()=>{document.hidden||p.render(!0),p.scheduleClock()},document.addEventListener("visibilitychange",p.visibility),p.retryForecast=()=>{p.phase!=="error"||p.disposed||(p.subscriptionKey=null,p.subscribe(),p.render())},p.subscribe=()=>{p.phase==="error"&&p.weather!==p.failedWeather&&(p.subscriptionKey=null);let T=[p.connection,p.entity,p.period,!!la(p.weather),p.types.includes(p.period)];if(p.subscriptionKey&&T.every((N,M)=>N===p.subscriptionKey[M]))return;if(p.stopSubscription(),p.subscriptionKey=T,p.phase=la(p.weather)?p.types.includes(p.period)?"loading":"unsupported":"unavailable",p.phase==="unavailable"?p.forecasts={}:p.phase==="unsupported"&&delete p.forecasts[p.period],p.phase!=="loading"||!p.connection?.subscribeMessage){p.phase==="loading"&&(p.phase="unavailable");return}let k=p.subscription={active:!0};p.connection.subscribeMessage(N=>{!k.active||p.disposed||(p.forecasts[p.period]=Array.isArray(N.forecast)?N.forecast:[],p.recordInputs=null,p.phase="ready",p.render(!0))},{type:"weather/subscribe_forecast",forecast_type:p.period,entity_id:p.entity}).then(N=>{k.active?k.unsubscribe=N:Promise.resolve(N()).catch(()=>{})}).catch(()=>{!k.active||p.disposed||(p.forecasts[p.period]=[],p.failedWeather=p.weather,p.phase="error",p.render(!0))})},p.readCurrent=T=>{let k=p.weather,N=la(k)?T==="condition"?k.state:k.attributes?.[T]:null,M={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[T],F=k?.attributes?.[M]??(T==="humidity"?"%":"");return{value:T==="condition"?N:Q(N),unit:F,entity:p.entity}},p.date=(T,k)=>{let N="date|"+k;return p.formatters.has(N)||p.formatters.set(N,new Intl.DateTimeFormat(k==="key"?"en-CA":p.language,{timeZone:p.timeZone,...k==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:k==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(p.hass.locale?.time_format)?{hourCycle:p.hass.locale.time_format==="12"?"h12":"h23"}:{}}:k==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:k==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),p.formatters.get(N).format(T)},p.conditionName=T=>T?p.hass.localize?.("component.weather.entity_component._.state."+T)||p.labels.conditions[T]||T:p.labels.unavailable;let j={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};p.icon=(T,k)=>{oe(T,"icon","mdi:"+(j[k]||"weather-cloudy")),T.style.color=["sunny","partlycloudy","clear-night"].includes(k)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(k)?"var(--sw-rain)":"var(--sw-cloud)"};let y={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return p.render=(T=!1)=>{if(p.disposed)return;let k=new Date,N=p.layout==="strip"&&p.options.message_entity?p.hass.states[p.options.message_entity]?.state?.trim():"",M=N&&N!=="unknown"&&N!=="unavailable"?N:"",F=[li(p.hass,p.entity),M,p.optionsKey,p.weather,p.language,p.numberFormat,p.timeZone,p.hass.locale?.time_format,p.hass.config?.unit_system?.temperature,p.forecasts[p.period],p.period,p.phase,p.selected,Math.floor(k.getTime()/36e5)];if(!T&&p.inputs&&F.length===p.inputs.length&&F.every((I,H)=>I===p.inputs[H]))return;if(p.inputs=F,n.classList.toggle("message-slot",p.layout==="strip"&&!!p.options.message_entity),_.hidden=!M,Se(z,M),M){_.title=M;let H=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(M)?"mdi:cake-variant-outline":"mdi:message-text-outline";S.icon!==H&&(S.icon=H)}i.hidden=p.layout!=="strip",i.hidden||(Se(a,p.date(k,"hour")),a.dateTime=k.toISOString(),Se(r,p.date(k,"shortdate")));let R=p.layout!=="strip"&&(p.options.show_current??p.layout==="summary");if(p.current.hidden=!R,n.style.height=p.layout==="strip"&&Number.isFinite(p.options.strip_height)?p.options.strip_height+"px":"",oe(n,"data-layout",p.layout),oe(n,"aria-label",p.options.name||p.configName||p.labels.weather),R){let I=p.readCurrent("temperature"),H=p.readCurrent("condition");Se(p.name,p.options.name||p.configName||p.weather?.attributes?.friendly_name||p.labels.weather),Se(p.condition,p.conditionName(H.value)),p.icon(p.currentIcon,H.value),Se(p.temperatureValue,I.value===null?"—":Be(p.hass,I.value,I.entity)),Se(p.temperatureUnit,I.value===null?"":I.unit),p.temperatureEntity=I.entity,oe(p.temperature,"aria-label",p.labels.temperature+" · "+p.temperatureValue.textContent+" "+p.temperatureUnit.textContent)}let fe=new Set(["humidity","wind_speed"]),Z=[...fe].join("|");Object.entries(p.metricNodes).forEach(([I,H])=>{H.el.hidden=!R||!fe.has(I)});for(let I of fe){let H=p.metricNodes[I];if(!H){let me=X("button","sw-metric");me.type="button";let le=X("ha-icon");oe(le,"icon","mdi:"+y[I]),oe(le,"aria-hidden","true");let se=X("span");me.append(le,se),p.metrics.appendChild(me),H=p.metricNodes[I]={el:me,value:se},me.addEventListener("click",ze=>p.moreInfo(ze,H.entity))}let K=p.readCurrent(I);H.el.hidden=!R||K.value===null,H.entity=K.entity,Se(H.value,typeof K.value=="string"?K.value:(K.value===null?"—":Be(p.hass,K.value,K.entity))+(K.value===null||!K.unit?"":" "+K.unit)),oe(H.el,"aria-label",p.labels[I]+" · "+H.value.textContent),oe(H.el,"title",p.labels[I]),p.metricOrder!==Z&&p.metrics.appendChild(H.el)}p.metricOrder=Z,p.metrics.hidden=!R||!Object.values(p.metricNodes).some(I=>!I.el.hidden);for(let[I,H]of Object.entries(p.tabNodes))H.hidden=p.layout!=="summary"||!p.types.includes(I);for(let I of p.types){if(!p.tabNodes[I]){let K=X("button","sw-tab");K.type="button",p.tabs.appendChild(K),p.tabNodes[I]=K,K.addEventListener("click",me=>{me.stopPropagation(),p.period!==I&&(p.period=I,p.selected=0,p.selectedDate=null,p.subscribe(),p.render(!0))})}let H=p.tabNodes[I];Se(H,p.labels[I]),oe(H,"aria-pressed",p.period===I),H.hidden=p.layout!=="summary"}p.tabs.hidden=p.layout!=="summary"||p.types.length<2,p.toolbar.hidden=p.tabs.hidden,oe(p.tabs,"aria-label",p.labels.forecast);let O=p.weather?.attributes?.temperature_unit||p.hass.config?.unit_system?.temperature||"",q=p.date(k,"key"),te=M?Math.min(p.count,2):p.count,ae=[p.forecasts[p.period],p.period,p.timeZone,te,Math.floor(k.getTime()/36e5),["loading","ready"].includes(p.phase)];if(!p.recordInputs||ae.some((I,H)=>I!==p.recordInputs[H])){let I=ae[5]?p.forecasts[p.period]||[]:[];p.recordCache=Oc(I,p.period,te,k,H=>p.date(H,"key"),q),p.recordInputs=ae}let{records:ee,minimum:be,maximum:pe}=p.recordCache;if(p.selectedDate){let I=ee.findIndex(H=>H.datetime===p.selectedDate);p.selected=I<0?0:I}p.selected=Math.min(p.selected,Math.max(0,ee.length-1)),p.selectedDate=ee[p.selected]?.datetime||null,p.records=ee;let ie=pe-be;if(ee.forEach((I,H)=>{let K=p.entries[H];if(!K){let _e=X("button","sw-entry");_e.type="button";let Me=X("span","sw-entry-label"),E=X("ha-icon","sw-entry-icon");oe(E,"aria-hidden","true");let P=X("span","sw-high"),D=X("span","sw-low"),W=X("span","sw-range"),J=X("span","sw-range-fill"),Y=X("span","sw-range-point");oe(W,"aria-hidden","true"),W.append(J,Y),_e.append(Me,E,P,D,W),p.forecast.appendChild(_e),K=p.entries[H]={el:_e,label:Me,icon:E,high:P,low:D,range:W,fill:J,point:Y},_e.addEventListener("click",ne=>{ne.stopPropagation(),p.selected=H,p.selectedDate=p.records[H]?.datetime,p.render(!0),p.layout==="strip"&&p.moreInfo(ne,p.entity)})}let me=Q(I.temperature),le=Q(I.templow),se=p.date(I.date,"key")===q?p.labels.today:p.date(I.date,"day"),ze=p.period==="hourly"?p.date(I.date,"hour"):se+(p.period==="twice_daily"?`
`+(I.is_daytime===!1?p.labels.night:p.labels.day):"");Se(K.label,ze),p.icon(K.icon,I.condition),Se(K.high,me===null?"—":Be(p.hass,me,p.entity)+"°"),Se(K.low,p.period==="hourly"?"":le===null?"—":Be(p.hass,le,p.entity)+"°"),K.low.hidden=p.period==="hourly"&&p.layout!=="ranges",K.el.hidden=!1;let ce=me!==null&&le!==null&&me!==le;K.fill.hidden=!ce,K.point.hidden=ce||me===null,K.fill.style.left=(Math.min(me??0,le??0)-be)/ie*100+"%",K.fill.style.width=Math.abs((me??0)-(le??0))/ie*100+"%",K.point.style.left=((me??0)-be)/ie*100+"%",oe(K.el,"aria-pressed",H===p.selected),oe(K.el,"aria-label",p.date(I.date,"full")+(p.period==="hourly"?" "+p.date(I.date,"hour"):p.period==="twice_daily"?" "+(I.is_daytime===!1?p.labels.night:p.labels.day):"")+" · "+p.conditionName(I.condition)+" · "+p.labels.maximum+" "+K.high.textContent+(p.period==="hourly"?"":" · "+p.labels.minimum+" "+K.low.textContent)+" "+O)}),p.entries.slice(ee.length).forEach(I=>{I.el.hidden=!0}),p.forecast.hidden=!ee.length,p.status.hidden=!!ee.length,Se(p.status,p.labels[p.phase]||p.labels.empty),p.detail.hidden=p.layout==="strip"||p.options.show_details===!1||!ee.length,ee.length){let I=ee[p.selected];Se(p.detailTitle,(p.period==="hourly"?p.date(I.date,"hour"):p.date(I.date,"full"))+(p.period==="twice_daily"?" · "+(I.is_daytime===!1?p.labels.night:p.labels.day):"")+" · "+p.conditionName(I.condition));let H={precipitation_probability:{icon:"water-outline",unit:"%",name:p.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:p.weather?.attributes?.precipitation_unit||"",name:p.labels.precipitation},wind_speed:{icon:"weather-windy",unit:p.weather?.attributes?.wind_speed_unit||"",name:p.labels.wind_speed}};for(let[K,me]of Object.entries(H)){let le=p.detailNodes[K];if(!le){let ze=X("span","sw-detail-metric"),ce=X("ha-icon"),_e=X("span");oe(ce,"icon","mdi:"+me.icon),oe(ce,"aria-hidden","true"),ze.append(ce,_e),C.appendChild(ze),le=p.detailNodes[K]={el:ze,value:_e}}let se=Q(I[K]);le.el.hidden=se===null,Se(le.value,(se===null?"—":Be(p.hass,I[K]))+(se===null||!me.unit?"":" "+me.unit)),oe(le.el,"aria-label",me.name+" · "+le.value.textContent),oe(le.el,"title",me.name)}}},p}function es(e){ti.get(e)?.dispose(),ti.delete(e)}function ts(e,t,n){let i=ti.get(e),a=!i;i||(i=Ic(e),ti.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,Q(i.options.count)??(i.layout==="strip"?3:6))));let o=ei(n),s=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[o,s,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=o,i.numberFormat=s,i.timeZone=l;let d=o.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let f=i.options.entity||t.entity,g=n.connection;(i.entity!==f||i.connection!==g)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=f,i.connection=g,i.period=null,g?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[f];let m=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,x])=>m&x).map(([x])=>x),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),Qn(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var ns=`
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

`;var ni=new WeakMap;function $c(e,t){let n=Q(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function is(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=Q(a.lu??a.lc),o=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function Wc(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:o=null,calmThreshold:s=0}){let l=is(e?.[i],C=>$c(C,r)),c=a?is(e?.[a],Q):[],d=Array(16).fill(0),f=Array.from({length:16},()=>Array(4).fill(0)),g=Array(16).fill(0),m=Array(16).fill(null),x=0,b=0,h=t,v=null,w=null,_=0,S=0;for(;h<n;){for(;x<l.length&&l[x].time<=h;)v=l[x++].value;for(;b<c.length&&c[b].time<=h;)w=c[b++].value;let C=Math.min(n,l[x]?.time??n,c[b]?.time??n),A=C-h;if(!a||w!==null&&w>=0){if(a&&w<=s)_+=A;else if(v!==null){let p=Math.round(v/22.5)%16;if(d[p]+=A,S+=A,a&&A>0&&(g[p]+=w*A,m[p]=Math.max(m[p]??w,w),o!==null)){let j=w*o;f[p][j<5?0:j<10?1:j<20?2:3]+=A}}}h=C}let z=S?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:f,speedTotals:g,speedMaxima:m,wind:S,calm:_,covered:S+_,dominant:z,start:t,end:n}}function Dc(e){let t=Zn(e,ns),n=X("div","swr-card"),i=X("div","swr-toolbar"),a=X("div","swr-tabs");oe(a,"role","group"),i.append(a);let r=X("div","swr-chart"),o=X("svg","swr-svg",!0);oe(o,"viewBox","0 0 320 320"),oe(o,"role","group");for(let k of[39,79,118]){let N=X("circle","swr-grid",!0);oe(N,"cx",160),oe(N,"cy",160),oe(N,"r",k),o.append(N)}let s=X("path","swr-grid",!0);oe(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(k,N)=>{let M=X("path","swr-band swr-band-"+N,!0);return oe(M,"aria-hidden",!0),o.append(M),M})),c=Array.from({length:16},()=>{let k=X("path","swr-sector",!0);return oe(k,"role","button"),o.append(k),k}),d=[[160,22],[298,160],[160,298],[22,160]].map(([k,N])=>{let M=X("text","swr-cardinal",!0);return oe(M,"x",k),oe(M,"y",N),o.append(M),M}),f=X("div","swr-tooltip");oe(f,"role","status"),f.hidden=!0,r.append(o,f);let g=X("div","swr-legend");oe(g,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((k,N)=>{let M=X("div","swr-legend-item"),F=X("span","swr-swatch swr-band-"+N),R=X("span");return oe(F,"aria-hidden",!0),Se(R,k),M.append(F,R),g.append(M),R}),x=X("div","swr-legend-unit");Se(x,"km/h"),g.append(x);let b=X("div","swr-status");oe(b,"role","status");let h=X("div","swr-footer"),v=X("div"),w=X("div","swr-frequency"),_=X("div","swr-calm"),S=X("div","swr-label"),z=X("div","swr-value");v.append(S,z);let C=X("div","swr-label"),A=X("div","swr-value");w.append(C,A);let p=X("div","swr-label"),j=X("div","swr-value");_.append(p,j),h.append(v,w,_),n.append(i,r,g,b,h),t.append(n);let y={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:o,sectors:c,bands:l,cardinals:d,tooltip:f,legend:g,legendLabels:m,status:b,footer:h,dominantLabel:S,dominantValue:z,frequencyLabel:C,frequencyValue:A,calm:_,calmLabel:p,calmValue:j,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};y.clearTimer=()=>{clearTimeout(y.timer),y.timer=null},y.active=()=>!y.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let T=y.active();return y.resize=new ResizeObserver(()=>{let k=y.active();T!==k&&(T=k,k?y.load():y.clearTimer())}),y.resize.observe(t),y.schedule=()=>{if(y.clearTimer(),y.active()&&y.directionEntity&&typeof y.hass.callWS=="function"){let k=y.cache.get(y.period),N=y.retryAt||(k?.loadedAt||Date.now())+y.refresh*1e3,M=y.inFlight?y.refresh*1e3:Math.max(1e3,N-Date.now());y.timer=setTimeout(()=>{y.active()&&y.load()},M)}},y.dispose=()=>{y.disposed=!0,y.generation++,y.clearTimer(),y.cache.clear(),y.resize.disconnect(),y.connection?.removeEventListener?.("ready",y.retryHistory),document.removeEventListener("visibilitychange",y.visibility),t.remove()},y.retryHistory=()=>{y.phase!=="error"||y.disposed||(y.retryAt=0,y.load())},y.visibility=()=>{document.hidden?y.clearTimer():y.active()&&y.load()},document.addEventListener("visibilitychange",y.visibility),n.addEventListener("click",k=>{k.stopPropagation()}),r.addEventListener("click",k=>{c.includes(k.target)||(y.selected=null,y.hovered=null,y.render())}),c.forEach((k,N)=>{let M=()=>{y.hovered=null,y.selected=y.selected===N?null:N,y.render()};k.addEventListener("pointerenter",F=>{F.pointerType!=="touch"&&(y.hovered=N,y.render())}),k.addEventListener("pointerleave",()=>{y.hovered=null,y.render()}),k.addEventListener("click",F=>{F.stopPropagation(),M()}),k.addEventListener("keydown",F=>{F.key==="Enter"||F.key===" "?(F.preventDefault(),F.stopPropagation(),M()):F.key==="Escape"&&(y.selected=null,y.hovered=null,y.render())})}),y.load=async()=>{if(y.clearTimer(),!y.active())return;if(!y.directionEntity||typeof y.hass.callWS!="function"){y.phase="configuration",y.render();return}let k=y.period,N=y.cache.get(k);if(N&&Date.now()-N.loadedAt<y.refresh*1e3){y.phase="ready",y.render(),y.schedule();return}if(y.retryAt>Date.now()){y.render(),y.schedule();return}if(y.inFlight){y.schedule();return}let M=++y.generation,F=Date.now(),R=F-k*36e5;y.inFlight=!0,y.phase=N?"ready":"loading",y.render();try{let fe=await y.hass.callWS({type:"history/history_during_period",start_time:new Date(R).toISOString(),end_time:new Date(F).toISOString(),entity_ids:[...new Set([y.directionEntity,y.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(y.disposed||M!==y.generation)return;y.cache.set(k,{data:Wc(fe,R,F,y),loadedAt:Date.now()}),y.retryAt=0,y.phase="ready"}catch{if(y.disposed||M!==y.generation)return;y.phase="error",y.retryAt=Date.now()+y.refresh*1e3}finally{!y.disposed&&M===y.generation&&(y.inFlight=!1,y.render(),y.schedule())}},y.format=k=>y.number.format(k),y.duration=(k,N=!1)=>{let M=Math.round(k/6e4);return M<60?y.format(M)+" min":y.format(Math.floor(M/60))+" h"+(M%60?" "+(N?y.format(M%60).padStart(2,y.format(0)):y.format(M%60)+" min"):"")},y.sectorPath=(k,N,M=6)=>{let F=(Z,O)=>{let q=(O-90)*Math.PI/180;return[160+Z*Math.cos(q),160+Z*Math.sin(q)].map(te=>te.toFixed(2)).join(" ")},R=k*22.5-9.5,fe=k*22.5+9.5;return"M "+F(M,R)+" L "+F(N,R)+" A "+N.toFixed(2)+" "+N.toFixed(2)+" 0 0 1 "+F(N,fe)+" L "+F(M,fe)+" A "+M.toFixed(2)+" "+M.toFixed(2)+" 0 0 0 "+F(M,R)+" Z"},y.render=()=>{if(y.disposed)return;let k=[y.phase,y.period,y.cache.get(y.period)?.loadedAt,y.selected,y.hovered,y.formatKey,y.inFlight,y.showPeriodButtons].join("|");if(y.renderKey===k)return;y.renderKey=k,i.hidden=!y.showPeriodButtons,Se(S,y.labels.dominant),Se(C,y.labels.frequency),Se(p,y.labels.calmShort),_.hidden=!y.speedEntity,oe(h,"data-has-calm",!!y.speedEntity),oe(a,"aria-label",y.labels.period),oe(o,"aria-label",y.labels.rose),[1,24,168].forEach((Z,O)=>{let q=y.tabNodes[O];q||(q=X("button","swr-tab"),q.type="button",a.append(q),y.tabNodes[O]=q,q.addEventListener("click",te=>{te.stopPropagation(),y.period!==Z&&(y.period=Z,y.selected=null,y.hovered=null,y.generation++,y.inFlight=!1,y.retryAt=0,y.load())})),Se(q,y.labels.tabs[O]),oe(q,"aria-pressed",y.period===Z)}),d.forEach((Z,O)=>Se(Z,y.labels.cardinals[O]));let N=y.cache.get(y.period),M=N?.data,F=y.phase==="ready"&&M?.wind>0;r.hidden=!F,b.hidden=F,f.hidden=!0;let R=F&&y.speedEntity&&y.speedFactor!==null;if(g.hidden=!R,oe(o,"data-speed-bands",!!R),oe(g,"aria-label",y.labels.speedBands),oe(n,"aria-busy",!!y.inFlight),Se(b,y.phase==="ready"?M?.calm>0?y.labels.calm:y.labels.empty:y.labels[y.phase]||y.labels.loading),Se(z,F?y.labels.directions[M.dominant]:y.phase==="ready"&&M?.calm>0?y.labels.calmShort:"—"),Se(A,F?y.format(M.bins[M.dominant]/M.wind*100)+" %":"—"),Se(j,y.speedEntity&&y.phase==="ready"&&M?.covered>0?y.duration(M.calm,!0):"—"),oe(h,"title",M&&y.phase==="ready"?y.labels.coverage+" "+y.duration(M.covered)+" / "+y.duration(M.end-M.start)+(y.speedEntity?" · "+y.labels.calmShort+" "+(M.covered>0?y.duration(M.calm):"—"):""):""),oe(h,"aria-description",h.getAttribute("title")),!F)return;let fe=y.formatKey+"|"+y.speedUnit+"|"+!!R;if(y.chartData!==M||y.chartKey!==fe){y.chartData=M,y.chartKey=fe;let Z=Math.max(...M.bins);y.sectorDetails=c.map((O,q)=>{let te=M.bins[q],ae=te/M.wind*100,ee=y.labels.directions[q]+" · "+y.format(ae)+" %",be=y.speedEntity&&te?`
`+y.labels.mean+" : "+y.format(M.speedTotals[q]/te)+(y.speedUnit?" "+y.speedUnit:"")+`
`+y.labels.maximum+" : "+y.format(M.speedMaxima[q])+(y.speedUnit?" "+y.speedUnit:""):"",pe=ee+" · "+y.duration(te)+be,ie=0,I=H=>Math.sqrt(36+13888*H/Z);return l[q].forEach((H,K)=>{let me=R?M.speedBins[q][K]:0;oe(H,"d",me?y.sectorPath(q,I(ie+me),I(ie)):""),ie+=me}),oe(O,"d",te?y.sectorPath(q,Math.sqrt(36+13888*te/Z)):""),oe(O,"tabindex",te?0:-1),oe(O,"aria-hidden",!te),oe(O,"aria-label",pe),be?ee+`
`+y.labels.duration+" : "+y.duration(te)+be:pe})}c.forEach((Z,O)=>{oe(Z,"aria-pressed",y.selected===O),(y.hovered??y.selected)===O&&M.bins[O]&&(Se(f,y.sectorDetails[O]),f.hidden=!1)})},y}function as(e){ni.get(e)?.dispose(),ni.delete(e)}function rs(e,t,n){let i=ni.get(e);i||(i=Dc(e),ni.set(e,i)),i.hass=n;let a=t,r=t.entity,o=a.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,d=a.show_period_buttons!==!1,f=[r,o,s].join("|"),g=i.connection!==n.connection;g&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==f||g)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=f,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let m=ei(n),x=m.toLowerCase().startsWith("fr"),b=n.locale?.number_format,h=m+"|"+b;i.formatKey!==h&&(i.number=Ie(n,1),i.formatKey=h),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let v=f+"|"+c;i.active()?i.loadKey!==v||!i.timer&&!i.inFlight?(i.loadKey=v,i.load()):i.render():i.clearTimer(),Qn(i,n,t)}var os=`:host {display:block; min-width:0}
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
`;var ii=[1,2,3,4,5,6],Rc=0;function we(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function on(e,t){e.textContent!==t&&(e.textContent=t)}function Ee(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&we(i,"class",t),i}var ca=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function ss(e,t,n){let i=n/(ca(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function Bc(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,ca(t,a)*.78,ca(a,n)*.56),o=ss(a,t,r),s=ss(a,n,r);i+=` L${o.join(" ")} Q${a.join(" ")} ${s.join(" ")}`}return`${i} L${n.join(" ")}`}function Vc(e,t){let n=Ee("g","sf-edge",!0),i=Ee("defs",void 0,!0),a=Ee("linearGradient",void 0,!0);we(a,"id",t+"-light");for(let[c,d]of[["0%","0"],["66%",".88"],["100%","1"]]){let f=Ee("stop","sf-reflection-color",!0);we(f,"offset",c),we(f,"stop-opacity",d),a.appendChild(f)}let r=Ee("mask",void 0,!0);we(r,"id",t+"-mask"),we(r,"maskUnits","userSpaceOnUse");for(let[c,d]of[["x",0],["y",0],["width","100%"],["height","100%"]])we(r,c,d);let o=Ee("path","sf-mask-stroke",!0);r.appendChild(o),i.append(a,r);let s=Ee("path","sf-line",!0),l=Ee("g","sf-reflections",!0);return we(l,"mask",`url(#${t}-mask)`),n.append(i,s,l),e.appendChild(n),{group:n,line:s,maskStroke:o,pulses:l,gradient:t+"-light",particles:[]}}function ls(e){let t=Ee("style");t.textContent=os;let n=Ee("ha-card"),i=Ee("div","sf-canvas");we(i,"role","group");let a=Ee("svg","sf-wires",!0);we(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o="signature-flow-"+ ++Rc,s=g=>{g.key==="Tab"&&we(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",d=g=>{let m=(g.animation?.currentTime??0)%1e3/1e3;return g.motionDirection<0?1-m:m},f=(g,m)=>{g.animation.currentTime=Math.min((g.motionDirection<0?1-m:m)*1e3,999.9999)};r.updateMotion=g=>{let m=!!(g.direction&&!g.hidden&&g.length&&g.speed),x=r.motionPreference?.matches;if(!m||x){g.particles.forEach(z=>{we(z.flow,"display","none"),x?(z.animation?.cancel(),z.animation=null):z.animation&&z.animation.playState!=="paused"&&z.animation.pause()});return}if(!c||document.hidden){for(let{animation:z}of g.particles)z&&z.playState!=="paused"&&z.pause();return}let b=Math.min(24,Math.max(8,g.length*.6)),h=Math.min(g.demand,Math.max(1,Math.floor(g.length/(b+12)))),v=g.count!==h||g.spacedLength!==g.length,w=g.particles[0]?.animation?d(g.particles[0]):0;for(;g.particles.length<h;){let z=Ee("g","sf-flow",!0),C=Ee("rect","sf-reflection",!0);we(C,"fill",`url(#${g.gradient})`),we(C,"y",-2.7),we(C,"height",5.4),we(C,"rx",2.7),z.appendChild(C),z.style.setProperty("offset-path",g.motion),g.pulses.appendChild(z),g.particles.push({flow:z,reflection:C})}let _=g.direction<0?"reverse":"normal",S=g.speed/g.length;g.particles.forEach((z,C)=>{if(we(z.flow,"display",C<h?"inline":"none"),C>=h){z.animation&&z.animation.playState!=="paused"&&z.animation.pause();return}we(z.reflection,"width",b),we(z.reflection,"x",2.7-b);let A=v||!z.animation?(w+C/h)%1:d(z);z.animation?(z.motionDirection!==g.direction||v)&&(z.motionDirection!==g.direction&&z.animation.effect.updateTiming({direction:_}),z.motionDirection=g.direction,f(z,A)):(z.animation=z.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:_}),z.motionDirection=g.direction,z.rate=null,f(z,A)),z.rate!==S&&(z.animation.updatePlaybackRate(S),z.rate=S),z.animation.playState==="paused"&&z.animation.play()}),g.count=h,g.spacedLength=g.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=g=>{typeof requestAnimationFrame=="function"&&((g===void 0?ii:[g]).forEach(m=>r.fitTargets.add(m)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let m=[...r.fitTargets].filter(h=>!r.nodes[h].el.hidden),x=m.map(h=>r.nodes[h]);r.fitTargets.clear(),x.forEach(h=>{h.number.style.fontSize=""});let b=x.map(h=>{let v=h.number.getBoundingClientRect().width,w=h.value.parentElement.getBoundingClientRect().width-h.unit.getBoundingClientRect().width-2;return v>w&&w>0?parseFloat(getComputedStyle(h.value).fontSize)*w/v:null});x.forEach((h,v)=>{b[v]!==null&&(h.number.style.fontSize=b[v]+"px")}),r.updateLeftConnections(m)})))},r.updateLeftConnections=(g=[1,2,3])=>{if(!r.center)return;let m=g.filter(w=>[1,2,3].includes(w)&&!r.edges[w].hidden&&(w===2||i.classList.contains("sf-narrow")));if(!m.length)return;let{x,y:b}=r.center,h=i.getBoundingClientRect().left;m.map(w=>{let _=r.nodes[w],S=w===2?b:r.center[w],z=(_.unit.textContent?_.unit:_.number).getBoundingClientRect().right,C=Math.min(x-10,z-h+12);return[w,w===2?[[C,b],[x,b]]:[[C,S],[x,S],[x,b]]]}).forEach(([w,_])=>r.route(w,_))},r.draw=()=>{let g=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",g);let m=i.getBoundingClientRect();if(!m.width||!m.height)return;let x=m.width-(g?8:0);i.classList.toggle("sf-narrow",x<460),i.classList.toggle("sf-small",x<352);let b=A=>{let p=r.nodes[A].el.getBoundingClientRect();return{left:p.left-m.left,right:p.right-m.left,top:p.top-m.top,bottom:p.bottom-m.top,cx:(p.left+p.right)/2-m.left,cy:(p.top+p.bottom)/2-m.top}},h=b(1),v=b(3),w=b(5),_=m.width/2,S=m.height*r.middlePosition/100;r.center={x:_,y:S,1:h.cy,3:v.cy},we(a,"viewBox","0 0 "+m.width+" "+m.height);let z=r.route=(A,p)=>{let j=r.edges[A],y=Bc(p);if(j.line.getAttribute("d")===y)return;let T=j.length&&j.points?.length===p.length&&j.points.slice(1).every((F,R)=>F[0]===p[R+1][0]&&F[1]===p[R+1][1]),k=j.particles[0],N=T&&k?.animation?(1-d(k))*j.length:null;we(j.line,"d",y),we(j.maskStroke,"d",y);let M='path("'+y+'")';j.motion=M,j.particles.forEach(F=>F.flow.style.setProperty("offset-path",M)),j.length=j.line.getTotalLength(),j.points=p,N!==null&&j.length&&f(k,Math.max(0,Math.min(1,1-N/j.length))),r.updateMotion(j)},C=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!C&&z(1,[[_,h.bottom],[_,S]]),r.updateLeftConnections(),r.edges[5].hidden||z(5,[[_,S],[w.left,S]]),!r.edges[3].hidden&&!C&&z(3,[[_,v.top],[_,S]]);for(let A of[4,6]){if(r.edges[A].hidden)continue;let p=b(A);if(A===4){let j=r.nodes[A],y=Math.max(0,j.label.getBoundingClientRect().top-m.top-p.top),T=Math.max(j.number.getBoundingClientRect().bottom,j.unit.textContent.trim()?j.unit.getBoundingClientRect().bottom:-1/0,j.secondary.textContent.trim()?j.secondary.getBoundingClientRect().bottom:-1/0)-m.top,k=Math.max(0,p.bottom-T-y);z(A,[[p.cx,p.bottom-k],[p.cx,w.top-k]])}else z(A,[[p.cx,p.top],[p.cx,w.bottom]])}r.fitValues(),we(r.junction,"cx",_),we(r.junction,"cy",S)};for(let g of ii){let m=Ee("div","sf-node sf-slot-"+g),x=Ee("span","sf-icon"),b=Ee("ha-icon");b.setAttribute("aria-hidden","true"),x.appendChild(b),x.appendChild(Ee("ha-ripple"));let h=Ee("span","sf-content"),v=Ee("span","sf-label"),w=Ee("span","sf-value"),_=Ee("span"),S=Ee("span","sf-unit");w.append(_,S);let z=Ee("span","sf-secondary");for(let C of[m,w,z])C.dataset.pinIndex=String(g);h.append(v,w,z),m.append(x,h),i.appendChild(m),r.nodes[g]={el:m,icon:b,label:v,value:w,number:_,unit:S,secondary:z,iconBox:x},r.edges[g]=Vc(a,o+"-"+g)}return r.junction=Ee("circle","sf-junction",!0),we(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(g=>{let{intersectionRect:m}=g.at(-1),x=m.width>0&&m.height>0;c!==x&&(c=x,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(g=>g.particles.forEach(m=>m.animation?.cancel()))},r}var ua=(e,t,n)=>Math.min(n,Math.max(t,e)),ai=new WeakMap,us=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function Hc(e,t){if(typeof e!="string")return;if(us.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function cs(e,t,n,i,a){let r=n[i],o=Hc(r,a),s=o&&e.states?.[o],l=typeof r=="string"&&us.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,d,f="";if(l){let g=Q(s?.state),m=g===null?null:Q(g*(Q(i==="primary"?t.primary_scale:1)??1));if(m!==null)d=m===g?Pe(e,o).value:Be(e,m,o),f=String(c??s.attributes?.unit_of_measurement??"");else{let x=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),b=(e.locale?.language||e.language||"").startsWith("fr");d=x?i==="primary"?"—":b?"Indisponible":"Unavailable":s.state}}else{let g=t[i];d=String((g&&typeof g=="object"?g.text:g)??"").trim(),d?f=String(c??""):i==="primary"&&(d="—")}return{entity:o,state:s,direct:l,value:d,unit:f}}function Kc(e,t,n,i){let a=n.direct?n.state:void 0,r=Q(a?.state),o=Q(e.primary_scale)??1,s=r===null?null:Q(r*o*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,Q(e.deadband)??0),d=e.animate===!1||s===null||Math.abs(s)<=c?0:Math.sign(s),f=(S,z)=>Q(e.animation?.[S])??Q(t.animation?.[S])??z,g=ua(Math.floor(f("max_arrows",5)),1,12),m=Math.max(1,f("reference",1e4)),x=l==="kW"?1e3:l==="MW"?1e6:1,b=Math.min(1,Math.abs(s??0)*x/m),h=1+(g-1)*b,v=i===void 0||Math.abs(h-i)>.6?Math.round(h):i,w=Math.max(1,f("speed",24)),_=d?Math.round(w*(1+1.6*Math.sqrt(b))):w;return{direction:d,demand:ua(v,1,g),speed:_}}function da(e,t,n,i,a,r){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:a[r+"tap_action"]??o,hold_action:a[r+"hold_action"]??o,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};ge(e,t,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return we(e,"aria-disabled",!l),we(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function ds(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:pn(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&Ce(t,n,i),e.badge&&e.iconBox.append(e.badge))}function ps(e,t,n,i=t){let a=ai.get(e);(!a||a.host.parentNode!==e)&&(pa(e),a=ls(e),ai.set(e,a));let r=a.hass,o=a.config===t&&a.original===i&&r&&r.language===n.language&&vt(r,n)&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let s=t.slots||{},l=b=>!!(s[b]&&s[b].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),f=l(3)||l(6),g=d===f?50:d?75:25,m=ua(Q(t.height)??310,280,600),x=!a.drawn||g!==a.middlePosition||m!==a.height;a.middlePosition=g,a.height=m,a.host.style.setProperty("--sf-full-height",m+"px"),we(a.host,"data-sf-rows",1+Number(d)+Number(f)),a.canvas.style.setProperty("--sf-middle-position",g+"%"),we(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let b of ii){let h=a.nodes[b],v=a.edges[b],w=s[b]||{},_=i.slots?.[b]||w,S=!l(b),z=S||[4,6].includes(b)&&!l(5);if((h.el.hidden!==S||v.hidden!==z)&&(x=!0),h.el.hidden=S,v.hidden=z,we(v.group,"display",z?"none":"inline"),S){v.wasHidden=!0,a.updateMotion(v);continue}if(o&&h.sourceIds&&h.sourceIds.every((R,fe)=>n.states?.[R]===h.sourceStates[fe])){ds(h,n,t,h.sourceIds);continue}let C=cs(n,w,_,"primary",t.entity),A=cs(n,w,_,"secondary",t.entity),p=A.value+(A.unit?" "+A.unit:""),j=String(w.name??C.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+b),y=ue(w.color,"var(--secondary-text-color, #676767)"),T=w.icon||C.state?.attributes?.icon||"mdi:flash",k=Kc(w,t,C,v.demand),N=v.wasHidden!==z||v.direction!==k.direction||v.speed!==k.speed||v.demand!==k.demand;Object.assign(v,k,{wasHidden:z}),h.el.style.getPropertyValue("--sf-color")!==y&&(h.el.style.setProperty("--sf-color",y),v.group.style.setProperty("--sf-color",y)),(h.number.textContent!==C.value||h.unit.textContent!==(C.unit?" "+C.unit:""))&&a.fitValues(b),b===4&&h.secondary.textContent!==p&&(x=!0),on(h.label,j),on(h.number,C.value),on(h.unit,C.unit?" "+C.unit:""),on(h.secondary,p),we(h.secondary,"title",p),we(h.icon,"icon",T),we(v.group,"data-direction",k.direction),N&&a.updateMotion(v);let M=[...new Set([C.entity,A.entity].filter(Boolean))];h.sourceIds=M,h.sourceStates=M.map(R=>n.states?.[R]),ds(h,n,t,M),we(h.el,"aria-label",[j,C.value+(C.unit?" "+C.unit:""),p].filter(Boolean).join(" · ")),we(h.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+j),da(h.el,n,e.host,C.entity,w,""),da(h.value,n,e.host,C.entity,w,"primary_");let F=da(h.secondary,n,e.host,A.entity,w,"secondary_");h.secondary.classList.toggle("sf-detail",!!p&&F),p||we(h.secondary,"tabindex",-1)}Oe(a.host,n,t,Ae(i)),we(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),x&&a.draw(),a.drawn=!0}function pa(e){ai.get(e)?.dispose(),ai.delete(e)}var Vt=new WeakMap,ri={action:"more-info"},ms=vn+Ct+`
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
`;function sn(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function oi(e){let t=Vt.get(e);t&&(Vt.delete(e),t.delegated&&zn(e))}function Uc(e,t){let n=Vt.get(e);if(n&&n.kind===t)return n;oi(e);let i=u("style");i.textContent=ms;let a=u("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},Vt.set(e,n),n}function Jc(e,t,n){let i=Ae(t);e.badge??=u("span","badge-slot",e.card);let a=Ce(n,t,i);e.badge.replaceChildren(...a?[a]:[]),Oe(e.card,n,t,i)}function Gc(e,t,n){let i=Vt.get(e);if(i?.kind!=="animation"&&(oi(e),i={kind:"animation",delegated:!0,root:e},Vt.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,o)=>{i.animations[o]&&(a[o]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=hs(n,t)),kn(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=u("style","",e),i.style.textContent=ms),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let o=e.querySelector('[data-pin-index="'+(r+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function fs(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&!!n?.states?.[e.selection_entity]&&n.states[e.selection_entity].state===(e.name??t?.attributes?.friendly_name)&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function Xc(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function gs(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function hs(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return $e(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let o=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?o?"Éteinte":"Off":Number.isFinite(r)?gs(a)+" %":o?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?$e(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function Yc(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function bs(e,t,n){let i=u("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?U("mdi:lightbulb"):null;a&&i.append(a);let r=u("span","name",i),o=t==="light"?u("span","state",i):null;return{button:i,name:r,state:o,icon:a,mode:t}}function xs(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:o}=fs(n,a,i),s=n.name??a?.attributes?.friendly_name??n.entity??"";L(e.name,s),e.button.disabled=!r,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",Xc(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:ri;else{e.state.hidden=n.show_state===!1,L(e.state,hs(i,n));let c=yt(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?a?.state==="on"?ue(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=ue(n.icon_color,c?"rgb("+c.join(",")+")":d),cn(e.icon,!!c,i.themes?.darkMode),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:ri}ge(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function Zc(e,t,n,i){e.card.setAttribute("role","group"),e.card.setAttribute("aria-label",n.name??sn(i,"Scènes","Scenes"));let a=n.items??[],r=e.rows??=[];for(;r.length>a.length;)r.pop().button.remove();a.forEach((o,s)=>{let l=r[s];if(!l){l=r[s]=bs(e.card,"scene",s+1),l.button.className="scene-choice";let c=u("span","swatch");c.setAttribute("aria-hidden","true"),l.button.prepend(c)}xs(l,t,{selection_entity:n.selection_entity,selection_light:n.selection_light,tap_action:n.tap_action,double_tap_action:n.double_tap_action,hold_action:n.hold_action??ri,...o},i)})}function ys(e,t,n,i,a){return mn(n,i,r=>{let o=e.config.entity,s=a(o,r);return s?ke(e.hass,t,o,s,n):!1})}function ma(e,t){return e.mode==="brightness"&&e.brightness_style==="graduated"&&e.entity?.startsWith("light.")&&xt(t)}function Qc(e,t){let n=c=>`color-mix(in srgb,hsl(${c} 100% 50%) 90%,var(--ink))`,i=Je(e.wrap,{intervals:20,markColor:c=>n(c*360)}),{input:a,scale:r}=i;r.classList.add("hue-scale"),a.dataset.pinIndex="3",i.setBounds(0,360,1);function o(c,d){r.toggleAttribute("data-unset",c==null),r.style.setProperty("--tone",n(c??0)),i.paint(c??0,c==null?sn(e.hass,"Aucune teinte","No hue"):c+"°",d)}let s=(c,d)=>({action:"perform-action",perform_action:"light.turn_on",target:{entity_id:c},data:{hs_color:[d,100]}}),l=ys(e,t,a,o,s);return a.addEventListener("pointerup",c=>{if(c.button!==0||a.disabled||!r.hasAttribute("data-unset"))return;let d=e.config.entity;ke(e.hass,t,d,s(d,0),a)!==!1&&o(0)}),(c,d)=>{let f=c.attributes.hs_color,m=c.state==="on"&&Number.isFinite(f?.[0])&&f[1]>0?Math.round(f[0]):null,x=m===0&&a.valueAsNumber===360?360:m;l(x,!["on","off"].includes(c.state),sn(e.hass,"Teinte","Hue")+" · "+d)}}function ed(e,t,n,i){let a=u("div","brightness",e),r=u("div","brightness-header",a),o=u("button","preset-main",r),s=U("mdi:lightbulb");u("span","icon",o).append(s);let l=u("span","name",o),c=u("output","",o),d=u("button","switch",r);d.setAttribute("role","switch"),d.dataset.pinIndex="2",a.classList.toggle("graduated",n);let f=n?Je(a,{intervals:20,majorEvery:5,labels:!0}):null,g=f?.input??u("input","solid",a);g.type="range",g.min="0",g.max="100",g.step="1",g.dataset.pinIndex="1";function m(b,h=!1){let v=b==null?"—":b+" %";f?f.paint(b??0,v,h):(h||(g.value=String(b??0)),g.style.setProperty("--brightness",g.value+"%"),g.setAttribute("aria-valuetext",v)),L(c,v)}let x={wrap:a,button:o,name:l,icon:s,power:d};return x.updateLevel=ys(x,t,g,m,Yc),i&&(x.updateHue=Qc(x,t)),d.addEventListener("click",()=>{let b=x.config.entity,h=x.hass.states[b]?.state==="on";ke(x.hass,t,b,{action:"perform-action",perform_action:h?"light.turn_off":"light.turn_on",target:{entity_id:b}},d)}),x}function td(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=gs(a),{available:o}=fs(n,a,i),s=a?.attributes?.supported_color_modes,l=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(d=>d==="onoff"||d==="unknown");e.wrap.style.setProperty("--accent",ue(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let c=n.name??a?.attributes?.friendly_name??n.entity??"";L(e.name,c),e.power.hidden=n.show_power_switch!==!0,e.power.hidden||(e.power.disabled=!n.entity?.startsWith("light.")||!["on","off"].includes(a?.state),e.power.setAttribute("aria-checked",String(a?.state==="on")),e.power.setAttribute("aria-label",sn(i,"Marche/arrêt","Power")+" · "+(a?.attributes?.friendly_name||c))),e.updateLevel(r,l,sn(i,"Luminosité","Brightness")+" · "+c),e.updateHue?.(a,c),ge(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??ri})}function vs(e,t,n){let i=t.mode||"light";if(i==="animation"){Gc(e,t,n);return}let a=i==="brightness"&&t.brightness_style==="graduated",r=ma(t,n.states?.[t.entity]),o=Uc(e,"hue-"+i+(a?" graduated-control":"")+(r?" color-control":"")),s=e.host;i==="brightness"?(o.control??=ed(o.card,s,a,r),td(o.control,s,t,n)):i==="scene_grid"?Zc(o,s,t,n):(o.tile??=bs(o.card,i==="scene"?"scene":"light"),xs(o.tile,s,t,n)),Jc(o,t,n)}var si=new WeakMap,ws=new WeakMap,_s=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function fa(e){return Array.isArray(e)?e.map(fa):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,fa(e[t])])):e}function nd(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!_s(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:o,users:s,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(fa(c));i.has(d)||i.set(d,c)}return i}function ga(e,t){let n=si.get(e);n&&(si.delete(e),n.session?.remove(n,t))}function ks(e){ga(e,!1)}function zs(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!o||!_s(i.users,a)){ga(e,!0);return}let s=si.get(e);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.options===i){s.config=t,s.hass=n;return}let l=nd(i,a,r),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.signature===c){Object.assign(s,{config:t,options:i,hass:n});return}ga(e,!0);let d={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:o,signature:c};if(si.set(e,d),!l.size)return;let f=ws.get(o);f||ws.set(o,f=new Map);let g=JSON.stringify([a,c]),m=f.get(g);if(!m){let x=e.ownerDocument?.defaultView||window;m=lr(o,a,[...l.values()],x,()=>{f.get(g)===m&&f.delete(g)}),f.set(g,m)}d.session=m,m.add(d),m.start(d)}var id={compact:kn,square:so,thermostat:ar,cover:Nr,humidifier:Fr,printer:Gr,gauge:to,details:ao,activities:bo,room:Yo,panel:Zo,header:Po,navigation:jo,weather:ts,wind_rose:rs,flow:ps,hue:vs,schedule:kr,heating:Er},ad={compact:zn,thermostat:rr,cover:Pr,humidifier:Or,printer:Xr,activities:ho,room:Yn,panel:Yn,header:Jn,navigation:Jn,weather:es,wind_rose:as,flow:pa,hue:oi,schedule:zr,heating:Mr},rd=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function od(e,t){let n=["header","navigation"].includes(t)?ea(e):void 0,i=new Set([...Ae(e),...un(e,n)]),a=new Set,r=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(r=!0),s.condition==="screen"&&typeof s.media_query=="string"&&a.add(s.media_query);for(let[l,c]of Object.entries(s))["pin","reactions"].includes(l)||(rd(c)?i.add(c):typeof c=="object"&&o(c))}}return o(e),{ids:[...i],queries:a,location:r}}var ha=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static async getConfigElement(){return await import("./ha-signature-editor.js?v=fe980abea3d10f58"),document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return ka(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;za(t,n),t=_a(t,n),this._stop(),this._config=t,this._styles=[],this._fields=ko(t,this._styles),this._watch=od(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;if(t==="compact"&&this._config?.compact_mode==="metrics")return 2;if(t==="humidifier")return this._config?.light_entity?4:2;if(t==="hue"&&this._config?.mode==="scene_grid")return Math.max(1,Math.ceil((this._config.items?.length??0)/2));if(t==="hue"&&this._config?.mode==="brightness")return ma(this._config,this._hass?.states?.[this._config.entity])?3:2;if(t==="printer"){let n=this._config??{},{pause:i,resume:a,stop:r}=nn(this._hass?.entities,n.entity);return 1+(n.camera_entity?4:0)+(n.progress_entity||n.remaining_time_entity||n.end_time_entity||n.layer_entity||n.total_layers_entity||n.stage_entity||n.filament_weight_entity?1:0)+(n.nozzle_entity||n.bed_entity||n.chamber_entity?2:0)+(n.variant==="combined"?4*Math.ceil((n.ams_tray_entities?.length??0)/4):Math.ceil((n.ams_tray_entities?.length??0)/2))+(n.pause_action||n.resume_action||n.stop_action||!n.camera_entity&&n.light_entity||i||a||r?1:0)+(n.sections?.length??0)}return t==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):t==="gauge"?4+(this._config?.sections?.length??0):t==="heating"?3+(this._config?.items?.length??0):t==="schedule"?9:t==="details"?1+(this._config?.sections?.length??0):t==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return Sa(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),ks(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],ad[this.constructor.kind]?.(this.shadowRoot),Fi(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){this._stop(),this._connection=t.connection,this._templates=zo(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()},t.entities),this._templateChanged=!0;let s=()=>{this._dirty=!0,this._schedule()};this._listeners.push(ja(this._config,t.connection,s));for(let l of this._watch.queries){let c=matchMedia(l);c.addEventListener("change",s),this._listeners.push(()=>c.removeEventListener("change",s))}}if(!r&&i?.entities!==t.entities&&this._templates.refreshPrecision?.(t.entities),mr(this,this._config,t),zs(this,this._config,t),!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&vt(i,t)&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(s=>t.states[s]===i.states[s])&&(n!=="printer"||Object.values(nn(t.entities,this._renderConfig?.entity)).every(s=>t.states[s]===i.states[s])))return;let o=yo(this._styles,t);(this._templateChanged||o)&&(this._templateChanged=!1,this._renderConfig=this._fields.length||this._styles.length?structuredClone(this._templates.config):this._config,vo(this._renderConfig,this._styles),this._fields.length&&xi(this._config,this._renderConfig)),this._last=t,id[n](this.shadowRoot,this._renderConfig,t,this._config)}},Ss=window.customCards??=[],As=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(ui)){let r=pi(e);customElements.get(r)||customElements.define(r,class extends ha{static kind=e}),Ss.some(o=>o.type===r)||Ss.push({type:r,get name(){return"Signature "+(As()?t:n)},get description(){return As()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
