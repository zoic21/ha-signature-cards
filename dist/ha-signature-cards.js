/*! Signature Cards v6.46.0 | GPL-3.0-only */
var Vs={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},un=new Map;function Ie(e,t,n=0){let i=e.locale?.number_format,a=i==="system"?void 0:Vs[i]??e.locale?.language??e.language,r=i!=="none",s=[a,r,n,t].join("|"),o=un.get(s);return o||(o=new Intl.NumberFormat(a,{minimumFractionDigits:n,maximumFractionDigits:t,useGrouping:r,signDisplay:"negative"}),un.size>=48&&un.clear(),un.set(s,o)),o}function mi(e,t){let n=e.states?.[t]?.attributes,i=e.entities?.[t]?.display_precision??n?.display_precision??n?.suggested_display_precision;return Number.isInteger(i)&&i>=0&&i<=20?i:void 0}function He(e,t,n,i){let a=mi(e,n);if(a!=null)return Ie(e,a,a).format(t);let r=Math.min(20,String(t).split(/[eE]/)[0].split(".")[1]?.length??0);return Ie(e,i??20,i==null?r:0).format(t)}var Pa={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function he(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Pa,i)?`var(--${i}-color, ${Pa[i]})`:globalThis.CSS?.supports("color",n)?n:t}function Z(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Ta(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}var ja=new WeakMap;function Hs(e){let t=ja.get(e);if(t&&t.source.length===e.length&&t.source.every((a,r)=>a.value===e[r]?.value&&a.color===e[r]?.color))return t.stops;let n=[],i=[];for(let a of e){let r=a?.value,s=a?.color;n.push({value:r,color:s});let o=Z(r),l=Ta(s);o!==null&&l&&i.push({at:o,rgb:l})}return i.sort((a,r)=>a.at-r.at),ja.set(e,{source:n,stops:i}),i}function Ks(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=Hs(e.values);if(!n.length)return null;let i=Z(t);if(i===null)return"var(--secondary-text-color, #888)";let a=s=>`rgb(${s.join(", ")})`,r=n[0];for(let s=1;s<n.length;s++){let o=n[s];if(i<=o.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let l=(i-r.at)/(o.at-r.at);return a(r.rgb.map((c,d)=>Math.round(c+l*(o.rgb[d]-c))))}r=o}return a(r.rgb)}function qa(e,t){let n=t==="compact"||t==="hue"&&e.mode==="animation",i=e.icon_opacity_unavailable,a=i===.4||i==="0.4",r=n&&e.value_style==="button"&&e.value_background===!1,s=n&&e.secondary_swatch_attribute==="color"&&e.secondary_swatch_empty_attribute==="empty";if(!a&&!r&&!s&&!(n&&Object.hasOwn(e,"icon_rgb_outline")))return e;let o={...e};return a&&(o.dim_unavailable_icon??=!0,delete o.icon_opacity_unavailable),r&&(o.value_style="button_flat",delete o.value_background),s&&(o.show_spool_color??=!0,delete o.secondary_swatch_attribute,delete o.secondary_swatch_empty_attribute),n&&delete o.icon_rgb_outline,o}function Ge(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,o=n.states?.[r?.entity||i]?.state,l=Ks(r,o),c=he(t.color),d=l||he(t.background||t.color);e.style.color=l||he(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let h=!a||["unknown","unavailable"].includes(a.state),g=Z(t.icon_opacity);i&&h&&(t.dim_unavailable_icon===!0?g=.4:t.dim_unavailable_icon==null&&(g=Z(t.icon_opacity_unavailable)??g)),e.style.opacity=g===null?"":String(Math.max(0,Math.min(1,g)))}function _t(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function kt(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||_t(e))?n:void 0}function hi(e,t){let n=r=>r.reduce((s,o,l)=>{let c=o/255,d=c<=.04045?c/12.92:((c+.055)/1.055)**2.4;return s+d*[.2126,.7152,.0722][l]},0),i=n(e);return(t==null?[255,28]:[t?28:255]).some(r=>{let s=n(e.map(o=>o*.16+r*.84));return(Math.max(i,s)+.05)/(Math.min(i,s)+.05)<3.05})}function pn(e,t,n,i){let a=t&&Ta(e.style.color),r=!!(a&&hi(a,n)),s=he(i,r?"var(--secondary-text-color,#5f6368)":"");e.style.stroke=s,e.style.strokeWidth=s?"1.5px":"",e.style.paintOrder=s?"stroke fill":"",e.toggleAttribute("data-low-contrast",r)}var fi={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],schedule:["Planning","Schedule","Semaine de chauffage et détail des créneaux par jour.","Weekly heating schedule with daily time slots."],heating:["Chauffage","Heating","Consignes, plannings, profils et historique par pièce.","Setpoints, schedules, profiles and history by room."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],printer:["Imprimante 3D","3D Printer","Caméra, progression, températures et filaments AMS.","Camera, progress, temperatures, and AMS filaments."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},bi=e=>"signature-"+e.replaceAll("_","-"),Us=new Map(Object.keys(fi).map(e=>["custom:"+bi(e),e])),lt=e=>Us.get(e?.type),gi={thermostat:"climate",schedule:"schedule",cover:"cover",humidifier:"humidifier",printer:"sensor"},Re=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),ht={temperature_entity:"room-temperature",humidity_entity:"room-humidity"};function Fa(e,t){if(e=qa(e,t),t!=="room"||!Object.keys(ht).some(i=>Object.hasOwn(e,i)))return e;let n={...e,sub_buttons:[...e.sub_buttons??[]]};for(let[i,a]of Object.entries(ht))Re(e[i])&&!n.sub_buttons.some(r=>String(r?.css_class??"").split(/\s+/).includes(a))&&n.sub_buttons.push({entity:e[i],css_class:a}),delete n[i];return n}function Oa(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(Re),s=c=>r.find(d=>d.startsWith(c+".")),o=c=>r.find(d=>a[d]?.attributes?.device_class===c),l=c=>c?{entity:c}:{};if(e==="printer")return l(r.find(c=>c.startsWith("sensor.")&&/_print_status$/.test(c)));if(gi[e])return l(s(gi[e]));switch(e){case"compact":return l(n.find(Re)??s("sensor")??r[0]);case"gauge":return l(r.find(c=>{let d=a[c]?.state;return typeof d=="string"&&d.trim()&&Number.isFinite(Number(d))})??s("sensor")??r[0]);case"details":{let c=s("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(s("sensor")??r[0]);case"room":{let c=[];for(let d of["temperature","humidity"]){let h=o(d);h&&c.push({entity:h,css_class:ht[d+"_entity"]})}return{sub_buttons:c}}case"heating":{let c=s("climate");return{items:c?[{entity:c}]:[]}}case"activities":{let c=s("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(s("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=o("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(s("light"))}}function Js(e){return e?.entity?Re(e.entity):!!(e?.name&&e.tap_action)}function Ia(e,t=lt(e)){let n=lt(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!Re(e.entity))throw Error("Signature Cards: invalid entity.");let i=gi[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="heating"){let a={entity:"climate",schedule_entity:"schedule",profiles_entity:"input_text",order_entity:"input_text",automation_entity:"automation"};if(!Array.isArray(e.items)||e.items.some(r=>!r?.entity||Object.entries(a).some(([s,o])=>r[s]!=null&&(!Re(r[s])||!r[s].startsWith(o+".")))||r.profiles_entity&&r.profiles_entity===r.order_entity))throw Error("Signature Cards: each heating room needs a climate entity and distinct, valid optional helpers.")}if(n==="humidifier"&&e.light_entity&&(!Re(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(n==="printer"){for(let[a,r]of[["camera_entity",/^(camera|image)\.[a-z0-9_]+$/],["light_entity",/^light\.[a-z0-9_]+$/]])if(e[a]&&!r.test(e[a]))throw Error(`Signature Cards: invalid printer ${a}.`);if(e.ams_tray_entities!=null&&(!Array.isArray(e.ams_tray_entities)||!e.ams_tray_entities.every(Re)))throw Error("Signature Cards: AMS trays must be a list of entities.")}if(["thermostat","cover","schedule"].includes(n)&&e.automation_entity&&!Re(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(["schedule","thermostat"].includes(n)&&e.profiles_entity&&(!Re(e.profiles_entity)||!e.profiles_entity.startsWith("input_text.")))throw Error("Signature Cards: optional input_text profiles entity expected.");if(["schedule","thermostat"].includes(n)&&e.order_entity&&(!Re(e.order_entity)||!e.order_entity.startsWith("input_text.")||e.order_entity===e.profiles_entity))throw Error("Signature Cards: last order requires an input_text distinct from the profiles helper.");if(n==="schedule"&&e.climate_entity&&(!Re(e.climate_entity)||!e.climate_entity.startsWith("climate.")))throw Error("Signature Cards: optional climate entity expected.");if(n==="thermostat"){if(e.schedule_entity&&(!Re(e.schedule_entity)||!e.schedule_entity.startsWith("schedule.")))throw Error("Signature Cards: optional schedule entity expected.");if(e.mode_entity&&!Re(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.climate_controls!=null&&typeof e.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:s,badge:o}=e;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(s!=null&&(!Array.isArray(s)||s.length>3||s.some(l=>!Re(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(o?.entity&&!Re(o.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details","printer"].includes(n)&&e.sections!=null&&(!Array.isArray(e.sections)||e.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!Js(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(e.range){let{entity:a,min:r,max:s,step:o=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,s,o].every(Number.isFinite)||o<=0||r>=s||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((s-r)/o)))throw Error("Signature Cards: invalid range control.")}if(n==="hue"&&e.mode==="scene_grid"&&e.items!=null&&(!Array.isArray(e.items)||e.items.some(a=>!/^scene\.[a-z0-9_]+$/.test(a?.entity))))throw Error("Signature Cards: each Hue grid item needs a scene entity.");if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!Re(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function $a(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details","printer"].includes(e)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:e==="panel"&&t.variant==="room_header"&&!t.entity?.startsWith("media_player.")?{columns:"full",rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.compact_mode==="metrics"||t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var Gs=/^[a-z0-9_]+\.[a-z0-9_]+$/,Xs=/^(entity|entity_id|entities|entity_ids|primary|secondary|value_secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Ys={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},Wa={unavailable:{icon:"mdi:help-network-outline",color:"red"},connectivity:{icon:"mdi:lan-disconnect",color:"orange"},unifi:{icon:"mdi:router-wireless",color:"teal"},battery:{icon:"mdi:battery-low",color:"amber"},execution_errors:{icon:"mdi:script-text-outline",color:"purple"},flapping:{icon:"mdi:pulse",color:"pink"},update_available:{icon:"mdi:update",color:"blue"},coherence:{icon:"mdi:check-network-outline",color:"red"},rule:{icon:"mdi:format-list-checks",color:"red"},alert:{icon:"mdi:alert-circle",color:"red"}},Zs={icon:"mdi:clock-outline",color:"orange"},yi="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",vi=new WeakMap,Da=new WeakMap,xi=new WeakMap;function _i(e){return typeof e=="string"&&Gs.test(e)}function Ce(e){if(!e||typeof e!="object")return[];let t=vi.get(e);if(t)return t;let n=new Set;function i(r){_i(r)&&n.add(r)}function a(r,s){if(typeof r=="string"){if(Xs.test(s)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let o of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(o[1]);for(let o of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(o[1])}}else if(Array.isArray(r))for(let o of r)a(o,s);else if(r&&typeof r=="object")for(let[o,l]of Object.entries(r))if(o==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(o)||a(l,o)}return i(e.entity),a(e,""),t=Object.freeze([...n]),vi.set(e,t),t}function wi(e,t){let n=e?.sensors?.[t];return _i(n)?n:Ys[t]}function Qt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function hn(e,t){let n=e?.alert_manager,i=lt(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(o=>Qt(n,o?.alert_manager)):[];(!a||i==="header")&&r.push(n);let s=new Set;for(let o of r)o!==!1&&(s.add(wi(o,"active")),s.add(wi(o,"pending")));return[...s]}var Ra={records:new Map,truncated:!1};function Qs(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),Ra;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),Ra;let s=i.attributes?.alerts_revision;if(s!=null&&a?.revision===s&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let o=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let h of l){if(typeof h?.id!="string"||!_i(h.entity_id))continue;let[g,m]=h.id.split(":");if(!g||!m)continue;let x=g==="rule"?null:g,f={id:h.id,pack:x,rule:x?null:m},b=o.get(h.entity_id);b?b.push(f):o.set(h.entity_id,[f])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:o,truncated:c};return e.set(n,{source:i,revision:s,count:r,index:d}),d}function mn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function el(e,t,n,i){let a=mn(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let c of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(c.pack??c.rule))continue;let d,h;if(c.pack){if(!Object.hasOwn(n?.packs||{},c.pack)&&!Object.hasOwn(a?.packs||{},c.pack))continue;d=mn(n?.packs,c.pack),h=mn(a?.packs,c.pack)}let g=[h,a,d,n];i==="pending"&&g.find(m=>m?.ignore_pending!=null)?.ignore_pending===!0||(!r||c.id<r.record.id)&&(r={record:c,policies:g})}if(!r)return null;let s=i==="pending"?Zs:mn(Wa,r.record.pack??"rule")??Wa.alert,o=s.icon,l=s.color==="red"?"var(--red-color, var(--error-color, #f44336))":he(s.color);for(let c of r.policies.reverse()){l=he(c?.colors?.[i],l);let d=c?.icons?.[i];typeof d=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(d)&&(o=d)}return{id:r.record.id,entity:t,state:i,icon:o,color:l}}function gn(e,t,n=Ce(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=Da.get(a);r||Da.set(a,r=new Map);let s=!1;for(let o of["active","pending"]){let l=Qs(r,e,wi(i,o));s||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let h=el(d,c,i,o);if(h)return{...h,truncated:s}}}return null}function Ee(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=gn(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",s=document.createElement("span");s.className="signature-alert-badge",s.setAttribute("data-am-state",i.state),s.setAttribute("role","img"),s.setAttribute("aria-label",r),s.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,s.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",s.style.background=`var(--signature-alert-badge-background, ${yi})`,s.style.boxShadow=`0 0 0 2px ${yi}`,s.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let o=document.createElement("ha-icon");return o.setAttribute("icon",i.icon),o.setAttribute("aria-hidden","true"),o.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",s.append(o),s}function Fe(e,t,n,i){let a=n?.alert_manager?.color_card===!0?gn(t,n,i):null,r=xi.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),xi.delete(e);return}let s=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${yi})`,xi.set(e,{original:s,applied:e.style.backgroundColor})}function ki(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(vi.set(t,Object.freeze([...new Set([...Ce(e),...Ce(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>ki(n,t.items?.[i])))}function $e(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function G(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function gt(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function Ba(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return G(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}var Va=new WeakMap;function Ke(e,t,n,i){let a=t.states?.[n],r=i.illustration||i.image,s=Va.get(e),o=[n,i.icon,!!a,a?.attributes?.icon,a?.attributes?.entity_picture,t.themes?.darkMode,typeof r=="object"?JSON.stringify(r):r];if(!s||o.some((c,d)=>c!==s.key[d])){let c=tl(t,n,i);return s?s.element.replaceWith(c):e.append(c),Va.set(e,{key:o,element:c}),c}let{element:l}=s;return l.localName==="ha-state-icon"&&(l.hass=t,l.stateObj=a),l}function tl(e,t,n){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,s=r==null?null:r?a.image_dark:a.image_light,o=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&gt(o),c=l||gt(s)||gt(a.image)||!i&&!n.icon&&gt(o);if(!c)return Ba(e,t,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),h=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),g=r?a.index_dark??a.index:a.index,m=Number(g??0),x=!l&&(d>1||h>1);if(x&&(!Number.isInteger(m)||m<0||m>=h*d||g==="")){let v=document.createElement("span");return v.dataset.artwork="empty",v.setAttribute("aria-hidden","true"),v}let f=document.createElement("img");f.alt="",f.draggable=!1,f.decoding="async";let b=document.createElement("span");if(b.dataset.artwork=x?"atlas":"image",b.setAttribute("aria-hidden","true"),b.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",f.addEventListener("error",()=>b.replaceChildren(Ba(e,t,n)),{once:!0}),x){let v=(w,_)=>_===1?0:Math.max(-50,Math.min(50,Number(w)||0));f.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(f.style,{width:d*100+"%",height:h*100+"%",left:-(m%d*100+v(a.offset_x,d))+"%",top:-(Math.floor(m/d)*100+v(r?a.offset_y_dark??a.offset_y:a.offset_y,h))+"%"})}else f.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return f.src=c,b.append(f),b}function Se(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var zi=new WeakMap;function ye(e,t,n,i,a={}){let r=zi.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let s={hass:t,host:n,entityId:i,config:a};zi.set(e,s);let o,l,c,d=!1,h=!1,g=b=>{let v=s.config[b+"_action"];return v&&v!=="none"&&v.action!=="none"},m=b=>{e.isConnected&&!e.disabled&&Se(s.hass,s.host,s.entityId,s.config[b+"_action"],e)},x=b=>{for(let v of b.composedPath()){if(v===e)break;if(v?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||zi.has(v))return!0}return!1},f=()=>{clearTimeout(o),c=null};e.addEventListener("pointerdown",b=>{x(b)||b.button!==0||b.isPrimary===!1||(f(),h=d=!1,c=[b.clientX,b.clientY],g("hold")&&(o=setTimeout(()=>{clearTimeout(l),l=null,d=!0,m("hold")},500)))}),e.addEventListener("pointermove",b=>{c&&Math.hypot(b.clientX-c[0],b.clientY-c[1])>8&&(h=!0,f())});for(let b of["pointercancel","pointerleave"])e.addEventListener(b,()=>{c&&(h=!0),f()});e.addEventListener("pointerup",f),e.addEventListener("contextmenu",b=>{!x(b)&&g("hold")&&b.preventDefault()}),e.addEventListener("click",b=>{if(!x(b)){if(b.stopPropagation(),d||h){d=h=!1;return}if(!g("double_tap")||b.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",b=>{!x(b)&&!b.repeat&&(b.key==="Enter"||b.key===" ")&&(b.preventDefault(),b.stopPropagation(),m("tap"))}))}var nl=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function zt(e,t){return e.formatEntityStateToParts===t.formatEntityStateToParts&&e.formatEntityState===t.formatEntityState&&e.formatEntityAttributeValueToParts===t.formatEntityAttributeValueToParts&&e.formatEntityAttributeValue===t.formatEntityAttributeValue}function Pe(e,t,n){let i=e.states?.[t],a=n?i?.attributes?.[n]:i?.state,s=Z(a)!==null;if(s){let h=n?e.formatEntityAttributeValueToParts?.(i,n):e.formatEntityStateToParts?.(i);if(h){let g=h.map(f=>f.value).join(""),m=h.find(f=>f.type==="unit")?.value??"",x=m?h.filter(f=>f.type!=="unit").map(f=>f.value).join("").trim():g;return{text:g,value:x,unit:m,numeric:s}}}let o=s&&!n?String(i?.attributes?.unit_of_measurement??""):"";if(s&&!(n?e.formatEntityAttributeValue:e.formatEntityState)){let h=He(e,a,n?void 0:t);return{value:h,unit:o,text:o?`${h} ${o}`:h,numeric:s}}let l=String($e(e,t,n)??"—"),c=o&&l.endsWith(o)?l.slice(0,-o.length).trimEnd():l,d=o&&!l.endsWith(o)?`${l} ${o}`:l;return{value:c,unit:o,text:d,numeric:s}}function ct(e,t,n){let i=Pe(e,t,n.attribute);return n.numeric_only&&!i.numeric?"—":i.text}function Qe(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return nl.test(r)?{text:Pe(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?Pe(e,i).text:String(t.text),entity:i}}function il(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function Si(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var al=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function Ha(e){return typeof e?.condition=="string"&&(!al.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function Ka(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:d,...h}=e;return d.length&&(h.weekday=d),h}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,s=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=d=>({...r,entity_id:d,value_template:l});return Array.isArray(s)?{condition:"or",conditions:s.map(c)}:c(s)}function rl(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function ol(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function Ai(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(Ha(t))return i?i(t):sl(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let s=t.conditions.filter(l=>l?.enabled!==!1).map(l=>Ai(e,l,n,i));if(a==="and")return rl(s);let o=ol(s);return a==="not"&&o!==void 0?!o:o}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let s=e.user?.id,o=s&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===s);return!!o&&Array.isArray(t.locations)&&t.locations.includes(o.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let s=e.states?.[r],o=s&&t.attribute?s.attributes?.[t.attribute]:s?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=il(e,t.state??t.state_not).some(c=>o!=null&&c!=null&&String(o)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let s=t.below==null?1/0:Si(e,t.below),o=t.above==null?-1/0:Si(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],d=Si(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(d)&&d>o&&d<s})}}function Xe(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>Ai(e,a,n,i)===!0):typeof t=="object"&&Ai(e,t,n,i)===!0}var Ci=new WeakMap;function sl(e,t,n){return Ci.get(e)?.get(JSON.stringify(Ka(t,n)))?.result}function Ua(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=Ci.get(t);i||Ci.set(t,i=new Map);let a=new Set;function r(o,l){if(!o||typeof o!="object"||o.enabled===!1)return;if(Array.isArray(o)){o.forEach(g=>r(g,l));return}if(!Ha(o)){r(o.conditions,l);return}let c=Ka(o,l),d=JSON.stringify(c);if(a.has(d))return;a.add(d);let h=i.get(d);h||(h={listeners:new Set},i.set(d,h),h.subscription=Promise.resolve().then(()=>t.subscribeMessage(g=>{let m=typeof g.result=="boolean"?g.result:void 0;if(h.result!==m){h.result=m;for(let x of h.listeners)x()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),h.listeners.add(n)}function s(o,l){if(!o||typeof o!="object")return;if(Array.isArray(o)){o.forEach(d=>s(d,l));return}let c=o.entity||l;r(o.visibility,c)}for(let o of["sub_buttons","information","items"])s(e[o],e.entity);return()=>{for(let o of a){let l=i.get(o);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(o),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function u(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function M(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function ft(e,t,n,i=/\*\*([^*\n]+)\*\*/g){let a=String(t??"");if(!(e._secondaryText===a&&e._secondaryBold===n)){if(e._secondaryText=a,e._secondaryBold=n,!n||!a.includes("**")){e.textContent=a;return}e.replaceChildren(...a.split(i).map((r,s)=>{if(s%2===0)return document.createTextNode(r);let o=u("strong");return o.textContent=r,o}))}}function bt(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var St=`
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
`,ll=e=>e;function cl(e,t=u("button","select-face")){let n=!t.firstChild,i=n?u("span","selector-icon",t):null,a=n?u("span","caption",t):null,r=G("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let s=u("div","sub selector"),o=u("ha-dropdown","selector-dropdown",s);o.setAttribute("placement","bottom-end"),o.append(t);let l=u("select","selector-fallback",s),c=[],d,h,g,m=[],x;function f(v,w){l.disabled||v===g||!c.includes(v)||e(v,w)}o.addEventListener("wa-select",v=>f(v.detail?.item?.value,t)),l.addEventListener("change",()=>{let v=l.value;l.value=g,f(v,l)});function b({values:v,value:w,label:_,caption:S,glyph:z,disabled:C=!1,optionLabel:A=ll}){c=v;let p=JSON.stringify(c);if(p!==d||A!==h){for(let L of m)L.remove();m=c.map(L=>{let y=u("ha-dropdown-item");return y.setAttribute("value",L),M(y,A(L)),y}),o.append(...m),l.replaceChildren(...c.map(L=>new Option(A(L),L))),d=p,h=A}g=w,l.value=g;for(let L of m)L.toggleAttribute("selected",L.getAttribute("value")===g);l.disabled=t.disabled=C||!c.length,l.disabled&&o.open&&(o.open=!1),l.setAttribute("aria-label",_),t.setAttribute("aria-label",_),t.title=_,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(M(a,S),z!==x&&(i.replaceChildren(...z?[G(z)]:[]),x=z),i.hidden=!z)}return{el:s,face:t,chevron:r,select:l,update:b}}function dt(e,t,n){let i,a=cl((r,s)=>{let{hass:o,id:l,domain:c,media:d}=i;Se(o,e,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:r}:{option:r}},s)},t);return{...a,update(r,s,o,l=!1,c={}){let d=s?.split(".")[0],h=d==="media_player",g=r.states?.[s],m=g?.attributes?.[h?"source_list":"options"],x=Array.isArray(m)?m:[],f=(h?g?.attributes?.source:g?.state)??"",b=o||g?.attributes?.friendly_name||s||"—",v=n?x.includes(f)?n(f):"—":h?f:g&&$e(r,s);i={hass:r,id:s,domain:d,media:h},a.update({values:x,value:f,label:b,optionLabel:n,caption:c.show_state===!1?c.name:v||c.name||b,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(g?.state)})}}}function Ye(e,{intervals:t=10,majorEvery:n=5,labels:i=!1,markColor:a}={}){let r=u("div","scale",e),s=u("div","ticks",r);s.setAttribute("aria-hidden","true");let o=u("div","graduations",s),l=i&&u("div","ruler-labels",r);l&&l.setAttribute("aria-hidden","true");let c=Array.from({length:t+1},(h,g)=>{let m=u("span","mark",o),x=g/t;m.style.setProperty("--mark",x*100+"%"),a&&(m.style.backgroundColor=a(x));let f=typeof i=="function"?i(g):g%n===0?x*100:null;if(m.toggleAttribute("data-major",f!=null),l&&f!=null){let b=u("span","",l);b.textContent=String(f),b.style.insetInlineStart=x*100+"%",x>0&&x<1&&Math.min(x,1-x)<.1&&(m.dataset.nearEdge=b.dataset.nearEdge="")}return m});u("span","knob",s);let d=u("input","ruler",r);return d.type="range",{scale:r,input:d,setBounds(h,g,m){d.min=String(h),d.max=String(g),d.step=String(m)},paint(h,g,m){m||(d.value=String(h));let x=Number(d.min),f=Number(d.max),b=Math.min(1,Math.max(0,(h-x)/(f-x)));r.style.setProperty("--position",b*100+"%"),a||c.forEach((v,w)=>v.toggleAttribute("data-reached",w/t<=b)),d.setAttribute("aria-valuetext",g)}}}function fn(e,t,n){let i=!1,a=!1,r,s=()=>{i&&(i=!1,a=!1,t(r))};return e.addEventListener("pointerdown",()=>{i=!0,a=!1}),e.addEventListener("pointercancel",s),e.addEventListener("blur",s),e.addEventListener("pointerup",()=>{i=!1}),e.addEventListener("input",()=>{e.disabled||(i=!0,a=!0,t(e.valueAsNumber,!0))}),e.addEventListener("change",()=>{i=!1,!(e.disabled||!a)&&(a=!1,n(e.valueAsNumber)===!1&&t(r))}),(o,l,c)=>{r=o,e.disabled=l,e.setAttribute("aria-label",c),l&&(i=a=!1),i||t(o)}}function Ja(e,t,n){let{powerButton:i,previous:a,play:r,next:s,mute:o,down:l,up:c}=t,d=u("div","media-keys",e),h=u("button","volume-toggle",d);h.type="button";let g=G("mdi:volume-high");h.append(g),r.classList.add("playback"),d.append(i,a,r,s);let m=u("div","media-volume graduated",e);m.id="media-volume",h.setAttribute("aria-controls",m.id);let x=G("mdi:volume-high");m.append(o,x,l,c);let f=Ye(m,{intervals:12,majorEvery:3});f.setBounds(0,100,1);let b=u("output","",m),v=fn(f.input,(C,A)=>{let p=C==null?"—":C+" %";f.paint(C??0,p,A),M(b,p)},C=>n("volume_set",{volume_level:C/100},f.input)),w=!1,_;function S(){let{active:C,slider:A,level:p,disabled:L,translate:y}=_;m.hidden=!C&&!w||!A&&l.hidden,h.setAttribute("aria-expanded",String(w)),h.title=w?y("Masquer le volume","Hide volume"):y("Afficher le volume","Show volume"),h.setAttribute("aria-label",h.title);let j=p==null?null:Math.max(0,Math.min(100,Math.round(p*100)));v(j,L||!A||p==null||m.hidden,"Volume")}h.addEventListener("click",()=>{w=!w,S()}),d.addEventListener("keydown",z),m.addEventListener("keydown",z);function z(C){C.key==="Escape"&&w&&(C.stopPropagation(),w=!1,S(),h.focus())}return{update(C){_=C;let{active:A,disabled:p,slider:L}=_,y=L||!l.hidden;!y&&!o.hidden&&o.parentNode!==d&&d.prepend(o),y&&o.parentNode!==m&&m.prepend(o),h.hidden=A||!y,h.disabled=p,(h.hidden||p)&&(w=!1),g.icon=!o.hidden&&o.getAttribute("aria-pressed")==="true"?"mdi:volume-off":"mdi:volume-high",x.hidden=!o.hidden||!L,f.scale.hidden=b.hidden=!L,d.hidden=![...d.children].some(j=>!j.hidden),S()}}}function nn(e){return e==="playing"||e==="buffering"}function bn(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),s=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(s),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||s<i)}}function it(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var en=new Map,tn=new Set,xt,Ei;function Mi(){tn.size&&!document.hidden?Ei??=setInterval(Xa,1e3):(clearInterval(Ei),Ei=void 0)}function Xa(){if(!document.hidden)for(let e of tn)en.get(e)?.()}function Ga(){Xa(),Mi()}function xn(e,t){return xt||(xt=new IntersectionObserver((n,i)=>{if(i===xt){for(let{target:a,isIntersecting:r,intersectionRect:s}of n){let o=en.get(a);o&&(r&&s.width>0&&s.height>0?(tn.add(a),document.hidden||o()):tn.delete(a))}Mi()}},{threshold:Number.EPSILON}),document.addEventListener("visibilitychange",Ga)),en.set(e,t),xt.observe(e),()=>{en.delete(e),tn.delete(e),xt.unobserve(e),en.size||(xt.disconnect(),xt=void 0,document.removeEventListener("visibilitychange",Ga)),Mi()}}var dl=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),ul={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function an(e){let t=e.entity?.split(".")[0],n=ul[t]||(dl.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function Ni(e,t="°C"){if(!yn(e))return null;let n=e.attributes;return ji(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function pl(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?Ni(e,n):ji(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function Pi(e){let t=e?.attributes||{};return ji(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function ji(e,t,n,i,a){let[r,s,o,l]=[t,n,i,a].map(Z);if([r,s,o,l].includes(null)||l<=0||s>o||["unavailable","unknown"].includes(e?.state))return null;let c=d=>Math.min(o,Math.max(s,Number((r+d*l).toFixed(10))));return{value:r,min:s,max:o,step:l,down:c(-1),up:c(1)}}function yn(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function At(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function Ct(e,t){e.setAttribute("aria-label",t),e.title=t}function Li(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function tt(e,t){return!!((e?.attributes?.supported_features||0)&t)}function vn(e,t,n){let i=t.entity,a=i?.split(".")[0],r=an(t),s=[],o,l,c,d,h,g=()=>Se(o,n,i,{action:"more-info"}),m=(b,v={},w)=>Se(o,n,i,{action:"perform-action",perform_action:`${a}.${b}`,target:{entity_id:i},data:v},w),x=(b,v=t)=>{t=v,o=b,l=o.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let w of s)w();e.hidden=![...e.children].some(w=>!w.hidden)};function f(b,v,w,_,S,z){let C=Li(e);return C.append(G(b)),C.addEventListener("click",_),s.push(()=>{Ct(C,At(o,v,w)),C.hidden=z?!z():!1,C.disabled=c||(S?!S():!1)}),C}if(r==="toggle"){let b=Li(e,"switch");b.setAttribute("role","switch"),b.addEventListener("click",()=>Se(o,n,i,{action:"toggle"})),s.push(()=>{Ct(b,l?.attributes?.friendly_name||t.name||i),b.setAttribute("aria-checked",String(l?.state==="on")),b.disabled=c})}else if(["number","climate","humidity"].includes(r)){let S=function(A){if(d||!h||h[A]===h.value)return;d={before:h.value,timer:setTimeout(()=>{d=void 0,x(o)},5e3)};let p=h[A];x(o),m(`set_${w}`,{[w]:p})},b=r==="climate",v=r==="humidity",w=b?"temperature":v?"humidity":"value",_=()=>v?"%":b?o.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;s.push(()=>{h=v?Pi(l):pl(l,b,_()),d&&d.before!==h?.value&&(clearTimeout(d.timer),d=void 0)});let z=()=>v?l?.attributes?.humidity!=null:!b||yn(l);f("mdi:minus","Diminuer","Decrease",()=>S("down"),()=>h&&h.down!==h.value&&!d,z);let C=Li(e);C.addEventListener("click",g),s.push(()=>{C.hidden=!z();let A=h?.value;C.textContent=A==null?"—":!b&&!v?He(o,l.state,i)+(_()?" "+_():""):`${Ie(o,10).format(A)}${_()?` ${_()}`:""}`,Ct(C,`${At(o,"Détails","Details")} · ${C.textContent}`)}),f("mdi:plus","Augmenter","Increase",()=>S("up"),()=>h&&h.up!==h.value&&!d,z)}else if(r==="cover"){let v=function(w){if(l?.attributes?.assumed_state)return!0;let _=Z(l?.attributes?.current_position);return w?l?.state!=="opening"&&(_===null?l?.state!=="open":_<100):l?.state!=="closing"&&(_===null?l?.state!=="closed":_>0)},b=w=>tt(l,w);f("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>v(!0),()=>b(1)),f("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>b(8)),f("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>v(!1),()=>b(2))}else if(r==="media"){let b=()=>nn(l?.state),v=()=>["off","standby"].includes(l?.state),w=()=>v()?"turn_on":"turn_off",_=f("mdi:power","Marche / arrêt","Power",()=>m(w()),null,()=>!t.hide?.power_button&&tt(l,v()?128:256)),S=f("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!v(),()=>!t.hide?.previous_button&&tt(l,16)),z=f("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!v(),()=>!t.hide?.next_button&&tt(l,32)),C=()=>b()?tt(l,1)?"media_pause":"media_stop":"media_play",A=f("mdi:play","Lecture","Play",()=>m(C()),()=>!v(),()=>!t.hide?.play_pause_button&&tt(l,b()?4097:16384));s.push(()=>{let k=C(),N={media_pause:"pause",media_stop:"stop",media_play:"play"}[k];A.firstChild.icon=`mdi:${N}`;let P=k==="media_stop"?At(o,"Arrêter","Stop"):b()?"Pause":At(o,"Lecture","Play");Ct(A,P)});let p=f("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!v(),()=>!t.hide?.volume_button&&tt(l,8));s.push(()=>{let k=l?.attributes?.is_volume_muted===!0;p.firstChild.icon=k?"mdi:volume-off":"mdi:volume-high",p.setAttribute("aria-pressed",String(k)),k&&Ct(p,At(o,"Rétablir le son","Unmute"))});let L=()=>!t.hide?.volume_button&&tt(l,1024)&&!tt(l,4),y=f("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!v(),L),j=f("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!v(),L);if(t.adaptiveMedia){let k=Ja(e,{powerButton:_,previous:S,play:A,next:z,mute:p,down:y,up:j},m);s.push(()=>k.update({active:t.mediaActive,disabled:c||v(),slider:!t.hide?.volume_button&&tt(l,4),level:Z(l?.attributes?.volume_level),translate:(N,P)=>At(o,N,P)}))}else{let k=document.createElement("input");k.type="range",k.min="0",k.max="100",k.step="1",e.append(k),k.addEventListener("change",()=>{m("volume_set",{volume_level:Number(k.value)/100})===!1&&(k.value=String(Math.round((Z(l?.attributes.volume_level)??0)*100)))}),s.push(()=>{let N=Z(l?.attributes?.volume_level);k.hidden=t.hide?.volume_button===!0||!tt(l,4),k.disabled=c||v()||N===null,k.matches(":active")||(k.value=String(Math.round((N??0)*100))),Ct(k,"Volume"),k.setAttribute("aria-valuetext",`${k.value} %`)})}}else if(r==="select"){let b=dt(n);e.append(b.el),s.push(()=>b.update(o,i,t.name,c,{...t,show_state:!0}))}return{update:x,dispose(){clearTimeout(d?.timer)}}}function ml(e,{min:t,max:n,step:i=1,end_value:a}){let r=a==null?n:n+i,s=(r-t)/i,o=Number.isInteger(s)&&s>0&&s<=40?s:20,l=(r-t)/o,c=Math.max(1,Math.round(o/4)),d=Math.round(t/l);return Ye(e,{intervals:o,labels(h){return h===0?t:h===o?a??n:(h+d)%c?null:Number((t+h*l).toPrecision(12))}})}function Ya(e,t,n){let{entity:i,min:a,max:r,step:s=1,end_value:o,unit:l=""}=t,c=u("div","range",e),d=u("output","range-value",c),h=t.graduated===!0?ml(c,t):null;c.classList.toggle("graduated",!!h);let g=h?.input??u("input","range-input",c),m=u("span","range-error",c);m.hidden=!0,m.setAttribute("role","alert"),g.type="range",g.min=a,g.max=o==null?r:r+s,g.step=s;let x,f,b=!1,v;function w(A){let p=A==null?"—":A===o?o:[A,l].filter(L=>L!=="").join(" ");M(d,p),h?h.paint(g.valueAsNumber,p,!0):(c.style.setProperty("--range-fill",(Number(g.value)-a)/(Number(g.max)-a)*100+"%"),g.setAttribute("aria-valuetext",p))}let _=i.split(".")[0],S=(A,p)=>_==="input_text"?A===p:Number(A)===Z(p),z=()=>o!=null&&Number(g.value)>r?o:g.value;function C(A,p=t){t=p,c.style.setProperty("--range-accent",he(t.color,"")),x=A;let L=x.states?.[i],y=L?.state;if(f!==void 0&&S(f,y)&&(clearTimeout(v),f=void 0),g.disabled=!L||["unknown","unavailable"].includes(y)||f!==void 0,g.setAttribute("aria-label",t.label||L?.attributes?.friendly_name||i),f!==void 0||b)return;let j=y!=null&&y!==""&&Number.isFinite(Number(y));g.value=o!=null&&y===o?g.max:j?Math.min(Number(y),r):a,w(o!=null&&y===o||j?y:null)}g.addEventListener("input",()=>{b=!0,m.hidden=!0,w(z())});for(let A of["blur","pointercancel"])g.addEventListener(A,()=>{b=!1,C(x)});return g.addEventListener("change",()=>{b=!1;let A=z();if(S(A,x.states[i]?.state)){C(x);return}if(Se(x,n,i,{action:"perform-action",perform_action:_+".set_value",target:{entity_id:i},data:{value:_==="input_text"?A:Number(A)}},g)===!1){C(x);return}f=A,g.disabled=!0,v=setTimeout(()=>{f=void 0,M(m,(x.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),m.hidden=!1,C(x)},8e3)}),{update:C,dispose(){clearTimeout(v)}}}var Ti=135,wn=36;function Et(e,t=wn,n=6){let i=u("div","scale dial-scale",e),a=u("div","ticks dial-ticks",i);a.setAttribute("aria-hidden","true");let r=Array.from({length:t+1},(s,o)=>{let l=u("span","dial-mark",a);return l.style.setProperty("--dial-rotation",String(2*o/t-1)),l.toggleAttribute("data-major",o%n===0),l});return{scale:i,ticks:a,paintDial(s){r.forEach((o,l)=>o.toggleAttribute("data-reached",s!==null&&l/t<=s))}}}var Mt=`
.dial-scale { position:absolute; inset:0; height:auto; margin:0; z-index:1; border-radius:50% }
.dial-ticks { position:absolute; inset:0; pointer-events:none; direction:ltr }
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit {
  position:absolute; inset:0; transform:rotate(calc(var(--dial-rotation,0) * var(--dial-sweep,${Ti}deg)));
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
`;var qi=[[0,"#f2edf8","#b28fce","#74608b","#fdfcff"],[1,"#e8dff3","#aa87c9","#71598a","#fbf9fd"],[4,"#d3bdeb","#956cbd","#694b89","#f8f4fc"],[10,"#a984cd","#8051aa","#663c88","#f3edf9"],[15,"#875bb0","#6c4293","#5d347f","#ede4f6"],[25,"#61348b","#542979","#512676","#e7dcf3"],[50,"#482267","#421f62","#401a5f","#dac7ee"],[100,"#2e1149","#2e104b","#30144a","#c8a9e3"]];function hl(e){if(!(e>0))return null;let t=Math.min(100,e),n=qi.findIndex(([o])=>o>=t),i=qi[n-1],a=qi[n],r=100*(t-i[0])/(a[0]-i[0]),s=o=>`color-mix(in srgb, ${i[o]}, ${a[o]} ${r}%)`;return{disc:s(1),marks:s(2),label:s(3),wash:s(4),symbol:t>=12?"#fff":t>=6?"#381557":"#664183"}}function Lt(e){return e.fill?.dial===!0&&e.fill.enabled!==!1&&e.compact_mode!=="metrics"&&!e.range&&!e.commands_only&&!e.presence_indicators}function _n(e){return!e.type&&!e.group_name&&e.show_state===!0&&e.show_background===!1&&e.show_icon!==!0&&(!e.icon||e.show_icon===!1)}function Za(e,t,n){let i=Et(t,20,5);e.classList.add("compact-dial");let a;return(r,s)=>{if(e.classList.toggle("dark-dial",s===!0),r!=null&&(n.style.backgroundColor="var(--disc)",n.style.color="var(--symbol)"),a===r)return;a=r,i.paintDial(r>0?r/100:null);let o=hl(r);e.style.setProperty("--dial-tint",o?Math.min(42,4+Math.sqrt(r)*4)+"%":"0%");for(let l of["disc","marks","label","wash","symbol"])o?e.style.setProperty("--"+l,o[l]):e.style.removeProperty("--"+l)}}var Qa=Mt+`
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
`;var U={fontFamily:'var(--signature-font-family, var(--ha-font-family-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif))',background:"var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",radius:"var(--signature-card-border-radius, 22px)",border:"1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color, #202124) 5%, transparent))",shadow:"var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / 3.5%)))",hoverOpacity:"var(--signature-card-hover-opacity, .03)"};var kn=`
:host { display:block; min-width:0; container-type:inline-size; }
* { box-sizing:border-box; }
:host([hidden]),[hidden] { display:none !important; }
ha-card {
  --radius:${U.radius};
  --inner-radius:max(0px,calc(var(--radius) - 1px));
  --surface:${U.background};
  --command:var(--signature-control-background,color-mix(in srgb,var(--primary-text-color,#202124) 5%,var(--surface)));
  --pill:max(0px,calc(var(--radius) - 10px));
  display:flex; flex-wrap:wrap; align-items:center; gap:4px; position:relative; isolation:isolate;
  min-width:0; min-height:56px; padding:5px 9px; border-radius:var(--radius);
  background:var(--surface); color:var(--primary-text-color,#202124);
  border:${U.border};
  box-shadow:${U.shadow};
  font-family:${U.fontFamily};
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
@media (hover:hover) { .no-hover .main:hover { background:transparent; } ha-card:not(.no-hover) .main:hover { background:color-mix(in srgb,currentColor calc(${U.hoverOpacity}*100%),transparent); } }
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
${St}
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
`;var er=`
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
`,Nt=er+`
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
`,Pt=`
:host { display:block; min-width:0; height:100%; container-type:inline-size }
* { box-sizing:border-box }
:host([hidden]),[hidden] { display:none !important }
ha-card {
  --surface:${U.background};
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --tone:var(--accent-override,var(--device-tone,var(--quiet)));
  display:grid; grid-template-rows:1fr auto auto; row-gap:2px; min-height:128px; height:100%;
  padding:7px 7px 1px; border-radius:${U.radius};
  background:var(--surface); color:var(--ink);
  border:${U.border};
  box-shadow:${U.shadow};
  font-family:${U.fontFamily};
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
${er}
`;var zn=new WeakMap,Sn={action:"more-info"},nr={action:"none"},gl=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function fl(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&gl.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function bl(e){let t=Math.round(e);return(t-e===.5&&t%2===1?t-1:t)+" %"}function xl(e,t,n=an(t)){let{fill:i,entity:a}=t;if(!i||i.enabled===!1||n!=="none"&&n!=="toggle")return null;let r=e.states?.[a],s=Z(r?.state),o=i.reference_entity&&e.states?.[i.reference_entity],l=Z(i.reference_entity?o?.state:i.max),d=(!i.reference_entity||(r?.attributes?.unit_of_measurement??"")===(o?.attributes?.unit_of_measurement??""))&&s!==null&&l>0?100*s/l:null,h=Number.isFinite(d),g=h?Math.min(100,Math.max(0,d)):null,m=s===null||s<=0?i.empty_color:void 0,x;if(i.show_percentage===!0&&t.secondary==null){let f=Math.max(0,Z(i.min_percentage)??0);x=h&&d>=f?bl(d):""}return{width:g,text:x,emptyColor:m}}function yl(e,t){if(t.state==null)return Pe(e,t.entity,t.attribute);let n=String(t.state),i=n.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);return{text:n,value:i?i[1].trim():n,unit:i?.[2]||"",numeric:Z(n)!==null||!!i}}function tr(e,t,n,i,a=!1){e.hidden=!i.text,e.classList.toggle("action",!!i.entity),e.tabIndex=i.entity?0:-1,i.entity&&ye(e,t,n,i.entity,{tap_action:Sn}),ft(e,i.text,a,/\*\*([^*]+)\*\*/g)}function vl(e,t,n,i,a,r,s=!1){let o=n.entity||a.entity;if(n.type==="select"){let w=dt(i);e.append(w.el),w.el.dataset.pinIndex=String(r+1);let _=u("span","sub-detail",w.face);return(S,z)=>{w.el.dataset.classes=z.css_class||"",w.el.style.maxWidth=Number.isFinite(z.width)?z.width+"px":"",w.el.classList.toggle("flat",z.show_background===!1),w.face.classList.toggle("inline-subtitle",!!z.subtitle&&z.subtitle_position==="inline"),_.hidden=!z.subtitle,M(_,z.subtitle),w.el.hidden=!Xe(S,z.visibility,o),w.update(S,o,z.name,!1,z)}}let l=n.type==="mode_badge"&&a.show_icon!==!1,c=n.type==="switch",d=(a.compact_mode==="metrics"||s&&o===a.entity)&&!l&&!c&&!!n.entity&&n.show_state!==!1,h=u("button",l?"mode-badge":c?"switch":"sub",l?t:e);h.dataset.pinIndex=String(r+1);let g=!c&&!l&&n.show_icon!==!1?u("span","sub-icon",h):null,m=c?null:u("span",d?"measurement-label":"caption",h),x=d?u("span","measurement-reading",h):null,f=x&&u("span",null,x),b=x&&u("span","measurement-unit",x);h.classList.toggle("measurement",d);let v=!c&&!l&&n.subtitle!=null?u("span","sub-detail",h):null;return c&&h.setAttribute("role","switch"),(w,_)=>{if(h.hidden=!Xe(w,_.visibility,o),h.hidden)return;let S=w.states?.[o];h.dataset.classes=_.css_class||"",h.style.width=Number.isFinite(_.width)?_.width+"px":"",h.classList.toggle("flat",_.show_background===!1||_.color_thresholds?.background===!1),v&&(v.hidden=!_.subtitle,M(v,_.subtitle));let z=g&&_.show_icon!==!1&&!!(_.icon||_.image||_.illustration||_.show_icon===!0||!_.show_state&&!_.name);g&&(g.hidden=!z);let C=_.name??(_.show_name||l||d?S?.attributes?.friendly_name:"");l&&!_.name&&(C=S?.state==="on"?"Auto":S?.state==="off"?(w.language||"").startsWith("fr")?"Manuel":"Manual":"—");let A=_.show_state??(!z&&!C&&!c),p=_.show_name===!1?"":C,L;if(d){let P=Pe(w,o,_.attribute),I=_.numeric_only&&!P.numeric;L=I?"—":P.text,M(m,p),m.hidden=!p,M(f,I?"—":P.value),M(b,P.unit),b.hidden=!P.unit||I}else L=A?ct(w,o,_):"";let y=[p,L].filter(Boolean).join(" "),j=String(y||C||S?.attributes?.friendly_name||o||"—"),k=Z(_.opacity);if(h.style.opacity=k===null?"":String(Math.max(0,Math.min(1,k))),c?h.style.setProperty("--switch-accent",he(_.color,"")):h.style.color=he(_.color,""),h.style.backgroundColor=!c&&(l||_.show_background!==!1)?he(_.background,""):"",h.style.setProperty("--sub-border",he(_.border_color,"transparent")),h.setAttribute("aria-label",[j,_.subtitle].filter(Boolean).join(" · ")),h.title=j,m&&!d&&M(m,l?j.charAt(0):y),c&&(h.disabled=!S||["unknown","unavailable"].includes(S.state),h.setAttribute("aria-checked",String(S?.state==="on"||S?.state==="locked")),h.disabled)){let P=(w.language||"").startsWith("fr")?"Indisponible":"Unavailable";h.title=j+" · "+P,h.setAttribute("aria-label",h.title)}z&&(Ke(g,w,o,_),_.color||_.icon_color||_.color_thresholds?(Ge(g,{..._,show_background:!1},w,o),_.color_thresholds&&_.color_thresholds.background!==!1&&_.show_background!==!1&&(h.style.backgroundColor=`color-mix(in srgb, ${g.style.color} 16%, var(--surface))`)):g.hasAttribute("style")&&g.removeAttribute("style"));let N=c||l?{action:"toggle"}:o?Sn:nr;ye(h,w,i,o,{..._,tap_action:_.tap_action??N})}}function wl(e,t){return Lt(e)!==Lt(t)||Lt(t)&&e.entity!==t.entity||["compact_mode","controls","control_layout","sub_button_layout","sub_buttons_position","sub_button_columns","text_value_size","show_icon","commands_only","presence_indicators","value_style","value_background"].some(n=>e[n]!==t[n])?!0:(e.sub_buttons??[]).some((n,i)=>{let a=t.sub_buttons[i];return Lt(t)&&n&&a&&(_n(n)!==_n(a)||n.entity!==a.entity)?!0:n?.type!==a?.type||n?.group_name!==a?.group_name||n?.show_state!==a?.show_state||n?.show_icon!==a?.show_icon})}function _l(e,t,n){let i=u("style"),a=Lt(t)&&["none","toggle"].includes(an(t));i.textContent=kn+(a?Qa:"")+(t.range?.graduated===!0?Nt:"");let r=u("ha-card"),s=t.compact_mode==="metrics";r.classList.toggle("compact-metrics",s),r.classList.toggle("commands-only",t.commands_only===!0),r.classList.toggle("presence-indicators",t.presence_indicators===!0),r.classList.toggle("controls-stacked",t.control_layout==="stacked"),r.classList.toggle("subs-below",t.sub_button_layout==="below"),r.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(r.classList.add("subs-columns"),r.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&r.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(i,r);let o=u("div","gauge",r),l=u("button","main",r),c=u("div","identity",r),d=u("span","icon-box",c),h=u(t.icon_actions?"button":"span","icon",d),g=a&&Za(r,d,h),m=u("span","words",c),x=u("span","name",m),f=a?u("span","dial-details",m):m,b=u("button","secondary",f),v=t.tap_action?.action??t.tap_action??(t.entity?"more-info":"none");if(s&&["navigate","more-info"].includes(v)){let F=G("mdi:chevron-right");F.className="compact-chevron",c.append(F)}let w=t.value_style==="button_flat",_=(t.value_style==="button"||w)&&!!t.entity,S=t.value_secondary!=null?u("div","value-stack",r):null,z=u(t.entity?"button":"span","value",S??r),C=u("span","reading",z),A=u("span","unit",z),p=S&&u("button","value-detail",S),L=u("div","subs",r),y=u("div","controls",r);t.sub_buttons_position==="end"&&r.append(L);let j=t.range&&Ya(r,t.range,e.host);r.classList.toggle("has-range",!!j);let k=vn(y,t,e.host),N=new Map;function P(F){if(!F)return L;if(!N.has(F)){let T=u("div","lane",L);T.dataset.group=F,N.set(F,T)}return N.get(F)}let I=(t.sub_buttons??[]).map((F,T)=>{if(!F)return;let R=a&&_n(F);return vl(R?f:P(F.group_name),d,F,e.host,t,T,R)});a&&f.append(b);let D,me={root:e,config:t,rawConfig:n,card:r,update:te,dispose(){k.dispose(),j?.dispose()}};function te(F,T){me.config=T;let R=Ce(T),B=T.entity,H=F.states?.[B],Q=an(T),ie=T.compact_mode==="value",J=T.name??H?.attributes?.friendly_name??B??"—",O=!!B||[T.tap_action,T.hold_action,T.double_tap_action].some(Boolean),K=T.tap_action??(B?Sn:nr);l.hidden=!O||T.presence_indicators===!0,l.setAttribute("aria-label",String(J)),ye(l,F,e.host,B,{...T,tap_action:K});let V=xl(F,T,Q);r.style.setProperty("--accent",he(V?.emptyColor||T.color)),r.dataset.controlKind=Q,r.classList.toggle("no-hover",T.hover===!1),r.classList.toggle("tinted",String(T.color_background).toLowerCase()==="true"),r.style.borderColor=he(T.border_color,"");let se=Z(T.flat_button_padding);if(se!==null&&r.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,se))}px`),o.hidden=a||V?.width==null,o.hidden||r.style.setProperty("--fill",`${V.width}%`),x.hidden=T.show_name===!1,x.classList.toggle("two-lines",T.name_lines===2||!ie),M(x,String(J)),z.hidden=!ie||T.show_state===!1||["number","climate","humidity"].includes(Q)||!B&&T.state==null,S&&(S.hidden=z.hidden),!z.hidden){let E=yl(F,T);z.classList.toggle("button",_),z.classList.toggle("flat",w||T.value_background===!1),z.classList.toggle("textual",!E.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(E.value)),B&&(ye(z,F,e.host,B,{tap_action:Sn}),z.setAttribute("aria-label",`${J} · ${E.text}`)),M(C,E.value),M(A,E.unit),A.hidden=!E.unit,S&&tr(p,F,e.host,Qe(F,T.value_secondary,B))}let fe=Qe(F,T.secondary,B);V?.text!=null?fe.text=V.text:T.secondary==null&&!ie&&T.show_state!==!1&&(B||T.state!=null)&&(fe.text=Q==="media"&&H?.attributes?.media_title?[H.attributes.media_title,H.attributes.media_artist].filter(Boolean).join(" · "):String(T.state??Pe(F,B,T.attribute).text)),b.classList.toggle("multiline",T.multiline===!0||ie&&(T.secondary!=null||V?.text!=null)&&T.multiline!==!1),a&&b.classList.toggle("percentage",V?.text!=null),tr(b,F,e.host,fe,T.secondary_bold);let ce=T.show_spool_color?"color":T.secondary_swatch_attribute,le=T.show_spool_color?"empty":T.secondary_swatch_empty_attribute,oe=H?.attributes?.[ce];if(T.show_spool_color!==!1&&ce&&fe.text&&!["unknown","unavailable"].includes(H?.state)&&H?.attributes?.[le]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(oe)&&!(oe.length===9&&oe.endsWith("00"))){let E=u("span","secondary-swatch");E.style.backgroundColor=oe.slice(0,7),b.querySelector(".secondary-swatch")?.remove(),b.prepend(E)}else b.querySelector(".secondary-swatch")?.remove();c.hidden=!!T.commands_only||T.presence_indicators===!0,T.icon_actions&&(h.setAttribute("aria-label",T.icon_actions.label||J),ye(h,F,e.host,B,T.icon_actions)),Ke(h,F,B,T);let ve=T.icon_rgb&&kt(H),Le=ve?"rgb("+ve.join(", ")+")":V?.emptyColor;Ge(h,Le?{...T,color:Le,icon_color:Le}:fl(T,H,Q),F,B),h.style.stroke=ve&&hi(ve)?"var(--primary-text-color)":"",h.style.strokeWidth=h.style.stroke?"1.5px":"",a&&g(V?.width,F.themes?.darkMode),h.hidden=T.show_icon===!1,D?.remove(),D=Ee(F,T,R),D?(d.append(D),d.style.minWidth=h.hidden?"16px":""):d.style.minWidth="",d.hidden=h.hidden&&!D,I.forEach((E,q)=>E?.(F,T.sub_buttons[q]));for(let E of N.values())E.hidden=![...E.children].some(q=>!q.hidden);L.hidden=![...L.children].some(E=>!E.hidden),j?.update(F,T.range),k.update(F,T),Fe(r,F,T,R),T.commands_only&&bt(me,!L.hidden||e.host.editMode||e.host.preview)}return me}function An(e,t,n,i=t){let a=zn.get(e);if(!a||a.rawConfig!==i||a.card.parentNode!==e||a.config!==t&&wl(a.config,t)){let r=a?.ownsHidden;a?.dispose(),a=_l(e,t,i),a.ownsHidden=r,zn.set(e,a),r&&!t.commands_only&&bt(a,!0)}a.update(n,t)}function Cn(e){let t=zn.get(e);t&&bt(t,!0),t?.dispose(),zn.delete(e)}function En(e,t,n,i){let a=typeof i=="string"?i:i?.action,r=u("span","mode-badge",t),s=a&&a!=="none"?u("button","mode-toggle",e):null;return r.setAttribute("role","img"),s&&r.setAttribute("aria-hidden","true"),(o,l,c,d=!1)=>{let h=l.mode_badge,g=String(h?.state??o.states?.[l.automation_entity]?.state??"").trim().toLowerCase(),m=g==="on"||g==="auto",x=["off","manuel","manual"].includes(g);if(r.hidden=!m&&!x||d&&!h,s&&(s.hidden=r.hidden),r.hidden)return;let f=m?c?"Automatique":"Automatic":c?"Manuel":"Manual";if(r.dataset.auto=String(m),M(r,m?"A":"M"),r.setAttribute("aria-label",f),s){let b=c?"Basculer le mode":"Switch mode";s.setAttribute("aria-label",`${f} · ${b}`),s.title=s.getAttribute("aria-label"),ye(s,o,n,l.automation_entity||l.entity,{tap_action:i})}}}var kl=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],rr=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),ir=new Map([...rr.keys()].map((e,t)=>[e,t])),ar=e=>ir.get(e.toLowerCase())??ir.size;function zl(e){return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.trim()))].sort((t,n)=>ar(t)-ar(n)):[]}function or(e,t,n){let i=u("div","climate-footer",e),a=u("div","hvac-modes",i);a.setAttribute("role","group");let r=kl.map(([j,k,N,P])=>{let I=u("button","hvac-mode-button",a);I.dataset.mode=j,I.append(G(P));let D=u("span",null,I);return I.addEventListener("click",()=>L("hvac_mode",j,I)),{mode:j,fr:k,en:N,button:I,label:D}}),s=u("div","fan-footer",i);s.setAttribute("role","group");let o=u("span","fan-label",s);o.append(G("mdi:fan"));let l=u("span",null,o),c=u("div","fan-stepper",s),d=u("button","fan-step",c);d.append(G("mdi:minus"));let h=u("output","fan-level",c),g=u("span","fan-value",h),m=u("span","fan-bars",h);m.setAttribute("aria-hidden","true");let x=Array.from({length:3},()=>u("span",null,m)),f=u("button","fan-step",c);f.append(G("mdi:plus"));let b,v,w,_,S,z,C,A=j=>j==="hvac_mode"?v?.state:v?.attributes?.fan_mode;function p(){clearTimeout(C),z=void 0}function L(j,k,N){let P=A(j);if(N.disabled||!k||k===P||z)return;z={key:j,previous:P},C=setTimeout(()=>{p(),y()},5e3),Se(b,t,n,{action:"perform-action",perform_action:`climate.set_${j}`,target:{entity_id:n},data:{[j]:k}},N)===!1&&p(),y()}function y(){let j=A("hvac_mode"),k=v?.attributes?.hvac_modes;a.setAttribute("aria-label",_?"Mode de la climatisation":"HVAC mode");for(let{mode:T,fr:R,en:B,button:H,label:Q}of r)H.hidden=!Array.isArray(k)||!k.includes(T),H.disabled=!w||!!z||H.hidden,H.setAttribute("aria-pressed",String(j===T)),M(Q,_?R:B);a.hidden=r.every(({button:T})=>T.hidden);let N=_?"Ventilation":"Fan speed",P=A("fan_mode"),I=S.indexOf(P),D=rr.get(String(P).toLowerCase()),me=S.filter(T=>T.toLowerCase()!=="auto"),te=Math.round((me.indexOf(P)+1)/Math.max(1,me.length)*x.length),F=!w||j==="off"||!!z;s.hidden=!S.length,s.setAttribute("aria-label",N),s.toggleAttribute("data-disabled",!w||j==="off"),M(l,N),M(g,w?D?.[_?0:1]??P??"—":"—"),x.forEach((T,R)=>T.toggleAttribute("data-filled",w&&R<te)),d.setAttribute("aria-label",_?"Réduire la ventilation":"Decrease fan speed"),f.setAttribute("aria-label",_?"Augmenter la ventilation":"Increase fan speed"),d.disabled=F||I<=0,f.disabled=F||I>=S.length-1,i.hidden=a.hidden&&s.hidden}return d.addEventListener("click",()=>L("fan_mode",S[S.indexOf(A("fan_mode"))-1],d)),f.addEventListener("click",()=>L("fan_mode",S[S.indexOf(A("fan_mode"))+1],f)),{update(j,k,N,P){b=j,v=k,w=N,_=P,S=zl(v?.attributes?.fan_modes),z&&(!w||A(z.key)!==z.previous)&&p(),y()},dispose:p}}var sr=(e,t)=>Math.max(-t,Math.min(t,e)),lr=e=>Array.from({length:wn+1},(t,n)=>{let i=2*Math.PI*n/wn;return`${50+e*Math.cos(i)}% ${50+e*Math.sin(i)}%`}),Sl=`polygon(evenodd,${[...lr(50),...lr(27.5)].join(",")})`;function cr(e,t){let n=u("div","dial-meter",e),i=u("div","dial-face",n),{scale:a,ticks:r,paintDial:s}=Et(i),o=u("span","dial-orbit",r);u("span","dial-knob",o);let l=u("input","ruler dial-input",a);l.type="range";let c=u("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=Sl,c.addEventListener("click",x=>x.stopPropagation());let d;function h(){let x=d?.id;d=void 0,x!=null&&c.hasPointerCapture(x)&&c.releasePointerCapture(x)}function g(x){let f=i.getBoundingClientRect(),b=x.clientX-f.left-f.width/2,v=x.clientY-f.top-f.height/2;return{angle:Math.atan2(b,-v)*180/Math.PI,distance:Math.hypot(b,v)/(f.width/2)}}function m(){let x=Number(l.min),f=Number(l.max),{rotation:b,sweep:v}=d;l.valueAsNumber=x+(b+v)/(2*v)*(f-x),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",x=>{if(l.disabled||!x.isPrimary||x.button!==0)return;let{angle:f,distance:b}=g(x);if(b<.55||b>1.16)return;let v=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||Ti;Math.abs(f)>v+6||(x.preventDefault(),l.focus({preventScroll:!0}),c.setPointerCapture(x.pointerId),d={id:x.pointerId,angle:f,sweep:v,rotation:sr(f,v)},m())}),c.addEventListener("pointermove",x=>{if(l.disabled||d?.id!==x.pointerId)return;let{angle:f,distance:b}=g(x);if(b<.35)return;let v=(f-d.angle+540)%360-180;d.rotation=sr(d.rotation+v,d.sweep),d.angle=f,m()}),c.addEventListener("pointerup",x=>{d?.id===x.pointerId&&(h(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",h);for(let x of["pointercancel","lostpointercapture"])c.addEventListener(x,f=>{d?.id===f.pointerId&&(h(),t())});return{face:i,scale:a,input:l,setBounds(x,f,b){h(),l.min=String(x),l.max=String(f),l.step=String(b)},paint(x,f,b){b||(l.value=String(x));let v=Number(l.min),w=Number(l.max),_=Math.max(0,Math.min(1,(x-v)/(w-v)));o.style.setProperty("--dial-rotation",String(2*_-1)),s(_),l.setAttribute("aria-valuetext",f)}}}var Fi=`
:host { display:block; min-width:0; container-type:inline-size }
:host([hidden]),[hidden] { display:none !important }
* { box-sizing:border-box }
ha-card {
  --surface:${U.background}; --ink:var(--primary-text-color,light-dark(#202124,#e8ebee));
  --quiet:var(--secondary-text-color,light-dark(#60636b,#acb5bf));
  --control:var(--signature-control-background,color-mix(in srgb,var(--ink) 5%,var(--surface)));
  --line:var(--signature-divider-color,color-mix(in srgb,var(--ink) 8%,transparent));
  --radius:var(--signature-control-border-radius,14px);
  --emphasis:var(--signature-font-weight-semibold,600);
  --small:var(--signature-caption-font-size,12px);
  --name-size:var(--signature-name-font-size,14px);
  display:block; padding:12px; min-width:0; overflow-wrap:anywhere; color:var(--ink); background:var(--surface);
  border:${U.border}; border-radius:${U.radius}; box-shadow:${U.shadow};
  font:var(--signature-font-weight-normal,400) var(--signature-secondary-font-size,13px)/1.3 ${U.fontFamily};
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
`,dr=`${Fi}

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
`;var jt="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",ur=Pt+Mt+`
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
${jt} { position:relative; isolation:isolate; --mdc-icon-size:16px }
${jt}::before {
  content:""; position:absolute; inset:0 4px; z-index:-1;
  box-sizing:border-box; max-width:36px; height:32px; margin:auto;
  border-radius:var(--climate-control-radius,9px); background:var(--control-surface);
}
${jt}:active { background:transparent }
${jt}:active::before { background:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
${jt} ha-icon { transform:none }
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
  ${jt}::before { border:1px solid ButtonText }
}
`;var De=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],nt={home:["Confort","Comfort"],idle:["Éco","Eco"],night:["Nuit","Night"],away:["Absent","Away"]},qt={home:"home-outline",idle:"leaf",night:"weather-night",away:"door-open",fixed:"thermometer",vacances:"beach",avance_h:"clock-start"},at={...nt,humidite:["Humidité","Humidity"]},pr=e=>e==="humidite"?"temperature_humide":"temperature_"+e,mr=Object.keys(nt).map(pr),ut=86400;function Ft(e){if(typeof e!="string")return null;if(!e.trim()||e==="unknown")return{};try{let t=JSON.parse(e);return t&&typeof t=="object"&&!Array.isArray(t)?t:null}catch{return null}}function Ln(e,t,n){let i=e?.[n];return typeof i=="number"&&i>=10&&i<=25&&Number.isInteger(i*2)?i:t[pr(n)]}function qe(e){if(e==="23:59:59.999999")return ut;let t=/^(\d{1,2}):([0-5]\d)(?::([0-5]\d)(?:\.\d+)?)?$/.exec(e);if(!t)return NaN;let n=Number(t[1])*3600+Number(t[2])*60+Number(t[3]||0);return n<=ut?n:NaN}function Be(e){let t=n=>String(Math.floor(n)).padStart(2,"0");return t(e/3600)+":"+t(e%3600/60)+(e%60?":"+t(e%60):"")}function Ot(e,t=new Date){let n=new Intl.DateTimeFormat("en-GB",{timeZone:e,weekday:"long",hourCycle:"h23",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(t),i=a=>n.find(r=>r.type===a).value;return{day:De.indexOf(i("weekday").toLowerCase()),time:qe([i("hour"),i("minute"),i("second")].join(":"))}}function rt(e){let t=[],n=0;return e.forEach((i,a)=>{let r=qe(i.from),s=qe(i.to);if(!(r>=n&&s>r))throw Error("Invalid schedule");r>n&&t.push({start:n,end:r}),t.push({start:r,end:s,index:a,block:i}),n=s}),n<ut&&t.push({start:n,end:ut}),t}function Nn(e,t){let n=e[t.day].find(i=>i.start<=t.time&&t.time<i.end);for(let i=0;i<=7;i++){let a=(t.day+i)%7;for(let r of e[a])if(!(!i&&r.start<=t.time)&&(!!r.block!=!!n.block||r.block?.data?.target!==n.block?.data?.target))return{active:n,next:r,day:a,offset:i}}return{active:n}}function Tt(e){if(!e||!De.some(n=>Array.isArray(e[n])))throw Error("Missing week");let t={};for(let n of De)t[n]=[...e[n]??[]].sort((i,a)=>qe(i.from)-qe(a.from)),rt(t[n]);return t}var It=e=>Number.isFinite(e)||typeof e=="string"&&e.trim()!=="";function hr(e,t,n,i,a,{link:r=!0,keep:s=!1}={}){if(!It(a))throw Error("Missing target");let o=e.slice(),l=o[t];if(s&&(!l||n<qe(l.from)||i>qe(l.to)))throw Error("Outside slot");if(l&&r&&!s){let d=o[t-1],h=o[t+1];d&&n!==qe(l.from)&&qe(d.to)===qe(l.from)&&(o[t-1]={...d,to:Be(n)}),h&&i!==qe(l.to)&&qe(h.from)===qe(l.to)&&(o[t+1]={...h,from:Be(i)})}let c={...l,from:l&&qe(l.from)===n?l.from:Be(n),to:l&&qe(l.to)===i?l.to:Be(i)};return c.data={...l?.data,target:a},l?o[t]=c:o.push(c),s&&n>qe(l.from)&&o.push({...l,to:c.from}),s&&i<qe(l.to)&&o.push({...l,from:c.to}),o.sort((d,h)=>qe(d.from)-qe(h.from)),rt(o),o}function $t(e,t){return e.user?.is_admin===!0&&e.states?.[t]?.attributes?.editable===!0}async function gr(e,t){let[n,i]=await Promise.all([e.callWS({type:"config/entity_registry/get",entity_id:t}),e.callWS({type:"schedule/list"})]),a=i.find(r=>r.id&&r.id===n?.unique_id);if(!a||!a.name||n.entity_id!==t||n.platform!=="schedule"||!De.every(r=>Array.isArray(a[r])))throw Error("Schedule not found");return{source:a,week:Tt(a)}}async function Pn(e,t){if($t(e,t))try{return await gr(e,t)}catch{}let n=await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0});return{week:Tt(n.response?.[t])}}async function fr(e,t,n,i,a){if(!n||!$t(e,t))throw Error("Read only");let r=await gr(e,t);if(!a())return;if(JSON.stringify(r.source)!==JSON.stringify(n))return{conflict:!0};let{name:s,icon:o}=r.source,l=await e.callWS({type:"schedule/update",schedule_id:n.id,name:s,...o?{icon:o}:{},...Tt(i)});return{source:l,week:Tt(l)}}function jn(e,t,n,i,a,{focus:r,onWeekChange:s,onConflict:o,onClose:l}={}){let c=u("dialog","schedule-dialog",e);c.setAttribute("aria-label",a);let d=u("signature-schedule",null,c);function h(){c.parentNode&&(c.close(),c.remove(),l?.())}function g(m){d.preview=e.host.preview,d.editMode=e.host.editMode,d.hass=m}return d.closeSchedule=h,d.scheduleFocus=r,d.onWeekChange=s,d.onWeekConflict=o,d.setConfig({type:"custom:signature-schedule",entity:t.schedule_entity,climate_entity:t.entity,profiles_entity:t.profiles_entity,name:i,pin:t.pin,order_entity:t.order_entity,automation_entity:t.automation_entity,temperature_humide:t.temperature_humide,...Object.fromEntries(mr.map(m=>[m,t[m]]))}),g(n),c.addEventListener("close",h),c.addEventListener("click",m=>{if(m.stopPropagation(),m.target!==c)return;let x=c.getBoundingClientRect();(m.clientX<x.left||m.clientX>x.right||m.clientY<x.top||m.clientY>x.bottom)&&h()}),c.addEventListener("keydown",m=>m.stopPropagation()),c.showModal(),{close:h,update:g}}var Tn=new WeakMap,br=new Set(["unavailable","unknown"]),Al=new Set(["heating","preheating"]);function Cl(e,t){let n=u("button","open-schedule",t);n.append(G("mdi:calendar-clock")),n.setAttribute("aria-haspopup","dialog");let i,a,r,s;function o(){i?.close()}return n.addEventListener("click",l=>{l.stopPropagation(),i||(i=jn(e,a,r,s,n.title,{onClose:()=>{i=void 0}}))}),{close:o,update(l,c,d,h){r&&r.user?.id!==l.user?.id&&o(),r=l,a=c,s=d,n.title=(h?"Ouvrir le planning":"Open schedule")+" · "+s,n.setAttribute("aria-label",n.title),i?.update(r)}}}function El(e,t,n){let i=e.host,a=t.entity,r=u("style");r.textContent=ur;let s=u("ha-card","thermostat");e.replaceChildren(r,s);let o=u("div","heading-row",s),l=u("button","heading",o),c=u("span","icon-box",l),d=G("mdi:radiator");u("span","icon",c).append(d);let h=En(o,c,i,t.mode_badge?.tap_action),g=t.schedule_entity?Cl(e,o):null,m=t.variant==="dial",x=m?u("div","dial-controls",s):s,f=m?cr(x,se):null;s.toggleAttribute("data-dial",m);let b=u("span","name",l),v=m?x:u("div","controls",s),w=u("button","step decrease",v);w.append(G("mdi:minus"));let _=u("div","readings",f?.face??v),S=u("output","setpoint",_),z=u("span","reading",S),C=u("span","unit",S),A=u("span","current",_),p=u("button","step increase",v);p.append(G("mdi:plus"));let L=f??Ye(s),{scale:y,input:j}=L,k=t.climate_controls?or(s,i,a):null,N,P,I,D,me,te,F,T,R,B,H=t.mode_buttons??[],Q=H.length?u("div","mode-footer",s):null,ie=Q&&u("div","mode-controls",Q);ie?.setAttribute("role","group");let J=H.map((ce,le)=>{let oe=u("button","mode-button",ie);oe.dataset.pinIndex=le+1;let ve=u("span",null,oe);return oe.addEventListener("click",()=>{oe.disabled||oe.hidden||oe.getAttribute("aria-pressed")==="true"||Se(N,i,a,t.mode_buttons[le].tap_action,oe)}),{button:oe,label:ve}});function O(){let ce=B??T??I,le=ce==null?"—":te(ce);M(z,le),M(C,ce==null?"":D),S.setAttribute("aria-label",ce==null?"—":`${le} ${D}`);let oe=T!=null;w.disabled=!P||oe||P.down===P.value,p.disabled=!P||oe||P.up===P.value,y.hidden=!P||P.min===P.max,j.disabled=y.hidden||oe,!y.hidden&&L.paint(ce,`${le} ${D}`,B!=null)}function K(){clearTimeout(R),T=void 0}function V(ce,le){if(B=void 0,!P||T!=null||!Number.isFinite(ce)||ce===P.value||ce<P.min||ce>P.max){O();return}Se(N,i,a,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:a},data:{temperature:ce}},le)!==!1&&(T=ce,R=setTimeout(()=>{K(),O()},5e3)),O()}w.addEventListener("click",()=>V(P?.down,w)),p.addEventListener("click",()=>V(P?.up,p)),j.addEventListener("input",()=>{!P||T!=null||!Number.isFinite(j.valueAsNumber)||(B=j.valueAsNumber,O())}),j.addEventListener("change",()=>V(j.valueAsNumber,j));function se(){B=void 0,O()}j.addEventListener("blur",se),j.addEventListener("pointercancel",se);function fe(ce,le){N=ce,t=le;let oe=N.states?.[a],ve=oe?.attributes??{},Le=!!oe&&!br.has(oe.state),q=(N.locale?.language||N.language||"en").startsWith("fr"),W=D;D=N.config?.unit_system?.temperature||"°C",me=Ie(N,2).format,te=f&&D==="°C"?Ie(N,2,1).format:me;let $=P;P=Ni(oe,D),!P||W!==D||$?.min!==P.min||$?.max!==P.max||$?.step!==P.step?(B=void 0,K(),P&&L.setBounds(P.min,P.max,P.step)):$.value!==P.value&&K(),I=Le&&yn(oe)?Z(ve.temperature):null;let ne=String(t.name||ve.friendly_name||a||"Thermostat");g?.update(N,t,ne,q),M(b,ne),l.disabled=!a,l.setAttribute("aria-label",ne),ye(l,N,i,a,{...t,tap_action:t.tap_action??{action:"more-info"}}),j.setAttribute("aria-label",(q?"Consigne":"Setpoint")+" · "+ne),w.setAttribute("aria-label",q?"Diminuer la consigne":"Decrease setpoint"),p.setAttribute("aria-label",q?"Augmenter la consigne":"Increase setpoint");let X=!Le||oe.state==="off"?"off":Al.has(ve.hvac_action)?"heating":ve.hvac_action==="cooling"?"cooling":"idle";s.dataset.state=X,typeof N.themes?.darkMode=="boolean"&&(s.style.colorScheme=N.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",he(t.color,"")),d.style.color=he(t.icon_color,""),d.icon=t.icon||ve.icon||(X==="heating"?"mdi:fire":X==="cooling"?"mdi:snowflake":"mdi:radiator");let ae=Le?Z(ve.current_temperature):null;if(A.hidden=ae==null,ae!=null){M(A,`${me(ae)}°`);let ge=q?"Température actuelle":"Current temperature";A.setAttribute("aria-label",`${ge} · ${me(ae)} ${D}`),A.title=A.getAttribute("aria-label")}if(k?.update(N,oe,Le,q),ie){let ge=N.states?.[t.mode_entity||t.automation_entity||a],xe=String(t.mode_state??ge?.state??"").trim(),pe=xe!==""&&!br.has(xe);ie.setAttribute("aria-label",q?"Mode du thermostat":"Thermostat mode"),J.forEach(({button:we,label:Y},ue)=>{let be=t.mode_buttons[ue],Me=String(be.name??"").trim(),ke=String(be.state??"").trim(),ze=be.tap_action?.action??be.tap_action;M(Y,Me),we.hidden=!Me||!ke||!ze||ze==="none",we.disabled=!Le||!pe,we.setAttribute("aria-pressed",String(Le&&pe&&ke===xe))}),Q.hidden=J.every(({button:we})=>we.hidden)}h(N,t,q,!!Q&&!Q.hidden);let re=Ce(t);F?.remove(),F=Ee(N,t,re),F&&c.append(F),Fe(s,N,t,re),O()}return{rawConfig:n,isDial:m,card:s,update:fe,dispose(){g?.close(),K(),k?.dispose()}}}function xr(e,t,n,i=t){let a=Tn.get(e);(!a||a.rawConfig!==i||a.isDial!==(t.variant==="dial")||a.card.parentNode!==e)&&(a?.dispose(),a=El(e,t,i),Tn.set(e,a)),a.update(n,t)}function yr(e){Tn.get(e)?.dispose(),Tn.delete(e)}function Oi(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,s=>s.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let s=7;s>=0;s--)i.push(Math.floor(a/2**(8*s))&255);let r=(s,o)=>s>>>o|s<<32-o;for(let s=0;s<i.length;s+=64){let o=new Uint32Array(64);for(let b=0;b<16;b++){let v=s+b*4;o[b]=i[v]<<24|i[v+1]<<16|i[v+2]<<8|i[v+3]}for(let b=16;b<64;b++){let v=o[b-15],w=o[b-2],_=r(v,7)^r(v,18)^v>>>3,S=r(w,17)^r(w,19)^w>>>10;o[b]=o[b-16]+_+o[b-7]+S>>>0}let[l,c,d,h,g,m,x,f]=n;for(let b=0;b<64;b++){let v=r(g,6)^r(g,11)^r(g,25),w=g&m^~g&x,_=f+v+w+t[b]+o[b]>>>0,S=r(l,2)^r(l,13)^r(l,22),z=l&c^l&d^c&d,C=S+z>>>0;f=x,x=m,m=g,g=h+_>>>0,h=d,d=c,c=l,l=_+C>>>0}[l,c,d,h,g,m,x,f].forEach((b,v)=>{n[v]=n[v]+b>>>0})}return n.map(s=>s.toString(16).padStart(8,"0")).join("")}var vr=Symbol("signature-reaction-dispatched"),Ii=Symbol("signature-reaction-is-current"),wr=e=>/\{[\{%#]/.test(e);function _r(e,t,n,i,a){let r=i,s=i.Date,o=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],h=[],g=new Map,m=new Set,x=E=>{let q=Number(E);return Number.isFinite(q)&&q>0?Math.min(q,86400)*1e3:0},f=()=>r.location.pathname+r.location.search+r.location.hash,b=E=>E===!0||E===1||["true","on","yes","1"].includes(String(E).trim().toLowerCase()),v=E=>typeof E=="string"?E.trim()||null:Number.isFinite(E)?E:null,w=(E,q)=>!q||Object.entries(q).every(([W,$])=>$&&typeof $=="object"&&!Array.isArray($)?w(E?.[W],$):JSON.stringify(E?.[W])===JSON.stringify($)),_={capture:!0,passive:!0},S=!1,z,C=s.now(),A=!1,p,L,y=!1,j=E=>{let q=E.host,W=q.hass??E.hass,$=q._config??E.config;return q.isConnected&&!q.editMode&&!q.preview&&W?.connection===e&&W?.user?.id===t&&!!W?.user?.is_admin===E.admin&&$?.reactions===E.options},k=()=>{if(L&&j(L))return L;L=void 0;for(let E of c)if(j(E)){L=E;break}return L},N=()=>!S&&!A&&e.connected!==!1&&!!k(),P=(E,q)=>{E.warning!==q&&(E.warning=q,i.console.warn("Signature Reactions [règle "+E.number+"]: "+q))},I=E=>{if(E)try{Promise.resolve(E()).catch(()=>{})}catch{}},D=E=>{l(E.delayTimer),E.delayTimer=void 0,E.generation++;for(let q of[...m])q.entry===E&&q.cancel()},me=(E,q,W)=>{let $=g.get(E);$||($={active:!0,callbacks:new Set([W])},g.set(E,$),Promise.resolve(e.subscribeMessage(ne=>{if($.active&&!S)for(let X of $.callbacks)X(ne)},q)).then(ne=>{$.active?$.unsubscribe=ne:I(ne)}).catch(()=>{if(!(!$.active||S))for(let ne of d)ne.subscription===E&&P(ne,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),$.callbacks.add(W)},te=E=>{E.defaultPrevented||E.detail?.[vr]?.()},F=(E,q,W)=>{let $=k();if(!N()||!$||!E?.action||E.action==="none"||E.action==="navigate"&&!ie(E.navigation_path))return;let ne={action:"tap",config:{entity:$.config.entity,tap_action:E}},X=f();ne[Ii]=()=>N()&&j($)&&f()===X&&(!W||W()),q&&(ne[vr]=q),$.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:ne}))},T=E=>typeof E=="string"?wr(E):E&&typeof E=="object"&&Object.values(E).some(T),R=async(E,q,W,$)=>{if(!$)return q;let ne=!1,X=E.data,ae=async ge=>Array.isArray(ge)?Promise.all(ge.map(ae)):ge&&typeof ge=="object"?Object.fromEntries(await Promise.all(Object.entries(ge).map(async([xe,pe])=>[xe,await ae(pe)]))):typeof ge!="string"||!wr(ge)?ge:new Promise(xe=>{let pe={active:!0,entry:E};m.add(pe);let we=Y=>{pe.active&&(pe.active=!1,l(pe.timer),m.delete(pe),I(pe.unsubscribe),xe(Y))};pe.cancel=()=>{ne=!0,we(void 0)},pe.timer=o(pe.cancel,1e4),Promise.resolve(e.subscribeMessage(Y=>{Y?.error||!N()||W!==E.generation?pe.cancel():we(Y?.result)},{type:"render_template",template:ge,variables:{event:{data:X},user_id:t},report_errors:!0})).then(Y=>{pe.active?pe.unsubscribe=Y:I(Y)}).catch(pe.cancel)}),re=await ae(q);return ne?(N()&&W===E.generation&&P(E,"paramètre Jinja invalide ou indisponible ; action annulée."),null):re},B=()=>{p&&(l(p.timer),p=null)},H=()=>{for(let E of h)p&&(l(E.idleTimer),E.idleTimer=void 0),!E.idleTimer&&!E.idleFired&&!p&&!S&&(E.idleTimer=o(()=>{if(E.idleTimer=void 0,s.now()<C+E.idleAfter){H();return}N()&&(E.idleFired=!0,y=!0,O(E,{}))},Math.max(0,C+E.idleAfter-s.now())))},Q=()=>{let E=p;if(!(!E||!N())){if(B(),!E.expected||f()===E.expected){let q=E.entry.generation;F(E.action,void 0,()=>E.entry.generation===q)}C=s.now(),H()}},ie=E=>{if(typeof E!="string"||!E||!/^(\/|\?|#)/.test(E)||E.startsWith("//"))return null;try{let q=new URL(E,r.location.href);return q.origin===r.location.origin?q.pathname+q.search+q.hash:null}catch{return null}},J=async E=>{if(!N())return;let{rule:q}=E,W=E.generation,$=await R(E,q.action,W,E.actionTemplate),ne=E.returnAfter||q.return_on_false,X=ne&&(q.return_mode==="action"||!!q.return_action),ae=X?await R(E,q.return_action,W,E.returnTemplate):null;if(!N()||W!==E.generation||!$||X&&!ae)return;let re=$.action==="navigate"?ie($.navigation_path):null;if($.action==="navigate"&&!re){P(E,"destination interne invalide.");return}let ge=ne?p?.entry===E?p.origin:f():void 0,xe=E.returnAfter,pe=()=>W===E.generation;if(!ne){F($,void 0,pe),C=s.now(),H();return}let we=!1;F($,()=>{if(we||!N()||W!==E.generation)return;if(we=!0,!re&&!X){P(E,"le retour précédent nécessite une action de navigation.");return}let Y=X?ae:{action:"navigate",navigation_path:ge,navigation_replace:!0};B(),p={entry:E,origin:ge,expected:re,action:Y,deadline:xe?s.now()+xe:0},xe&&(p.timer=o(Q,xe)),C=s.now(),H()},pe)},O=(E,q)=>{if(!N())return;D(E),E.data=q;let W=E.generation,$=E.delay;$?E.delayTimer=o(()=>{E.generation===W&&J(E)},$):J(E)},K=(E,q)=>{if(q?.error){D(E),E.seeded=!1,E.initial=!1,P(E,"template invalide ; aucune action exécutée.");return}let W=E.onChange?v(q?.result):b(q?.result),$=W!==null&&W!==!1,ne=E.value,X=E.seeded,ae=E.initial!==!1;E.initial=!1,($||!E.onChange)&&(E.value=W),E.seeded=!0,N()&&($&&(X?W!==ne:ae&&E.rule.fire_on_load===!0)&&O(E,{}),$||(D(E),E.rule.return_on_false&&p?.entry===E&&Q()))},V=()=>{N()&&p?.expected&&f()!==p.expected&&(B(),C=s.now(),H())},se=E=>{if(!(E.isTrusted===!1||!N())&&(C=s.now(),y)){y=!1;for(let q of h)q.idleFired=!1;H()}},fe=()=>{A=!0;for(let E of d)E.seeded=!1,E.initial=!1,D(E)},ce=()=>{A=!1;for(let E of d)E.seeded=!1;p?.deadline&&(l(p.timer),p.timer=o(Q,Math.max(0,p.deadline-s.now()))),C=s.now(),H()},le=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],oe={add(E){l(z),c.add(E),ve&&E.host.addEventListener("hass-action",te),p?.deadline&&p.deadline<=s.now()&&(l(p.timer),p.timer=o(Q,0)),p||H()},remove(E,q){c.delete(E),ve&&E.host.removeEventListener("hass-action",te),L===E&&(L=void 0),c.size||(l(z),q?oe.dispose():z=o(()=>oe.dispose(),2e4))},dispose(){if(!S){S=!0,l(z),B();for(let E of d)D(E),l(E.idleTimer);for(let E of g.values())E.active=!1,I(E.unsubscribe);for(let E of[...m])E.cancel();if(h.length)for(let E of le)r.removeEventListener(E,se,_);ve&&(r.removeEventListener("location-changed",V),r.removeEventListener("popstate",V),r.removeEventListener("hashchange",V)),e.removeEventListener?.("disconnected",fe),e.removeEventListener?.("ready",ce);for(let E of c)E.host.removeEventListener("hass-action",te);c.clear(),L=void 0,a()}}};for(let E of n){let q=E.trigger==="idle"?x(E.seconds):0,W={rule:E,number:d.length+1,generation:0,seeded:!1,onChange:E.on_change===!0,delay:x(E.delay),returnAfter:x(E.return_after),idleAfter:q,actionTemplate:T(E.action),returnTemplate:T(E.return_action)};d.push(W),E.trigger==="idle"&&h.push(W)}let ve=d.some(E=>E.returnAfter||E.rule.return_on_false),Le=!1;if(oe.start=E=>{if(!(S||Le)){if(E.hass.user?.id!==t){oe.dispose();return}Le=!0;for(let q of d)if(q.rule.trigger!=="idle"){if(q.rule.trigger==="template"){if(typeof q.rule.template!="string"||!q.rule.template.trim())continue;q.subscription="template:"+q.rule.template,me(q.subscription,{type:"render_template",template:q.rule.template,variables:{user_id:t},report_errors:!0},W=>K(q,W));continue}E.hass.user?.is_admin&&(q.subscription="event:"+q.rule.event_type,me(q.subscription,{type:"subscribe_events",event_type:q.rule.event_type},W=>{N()&&k()?.hass.user?.is_admin&&w(W?.data,q.rule.event_data)&&O(q,W.data||{})}))}}},h.length)for(let E of le)r.addEventListener(E,se,_);return ve&&(r.addEventListener("location-changed",V),r.addEventListener("popstate",V),r.addEventListener("hashchange",V)),e.addEventListener?.("disconnected",fe),e.addEventListener?.("ready",ce),oe}var kr=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),s=r?"Code requis":"PIN required",o=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",s),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(k=>'<button type="button" data-digit="'+k+'">'+k+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let h=d.querySelector("form"),g=d.querySelector("input"),m=d.querySelector(".signature-pin-error"),x=d.querySelector("[data-reveal]"),f=d.querySelector("[data-clear]"),b=[...d.querySelectorAll("[data-digit]")],v=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=s,g.setAttribute("aria-label",o),g.placeholder=o,d.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),f.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),x.setAttribute("aria-label",c),v.setAttribute("aria-label",l),g.inputMode="none",g.readOnly=!0;let w=!1,_=!1,S=!1,z=()=>/^[0-9]+$/.test(g.value),C=()=>{g.disabled=x.disabled=w||_,b.forEach(k=>{k.disabled=w||_}),f.disabled=w||_||!g.value,v.disabled=w||_||!z()},A=()=>{g.type="password",x.setAttribute("aria-pressed","false"),x.setAttribute("aria-label",c)},p=()=>{S||(S=!0,g.value="",A(),d.open&&d.close(),d.remove(),a())},L=k=>{!w&&!_&&!S&&(g.value+=k,C(),g.focus())};b.forEach(k=>k.addEventListener("click",()=>L(k.dataset.digit))),f.addEventListener("click",()=>{g.value="",C(),g.focus()}),g.addEventListener("input",C),x.addEventListener("click",()=>{let k=g.type==="password";g.type=k?"text":"password",x.setAttribute("aria-pressed",String(k)),x.setAttribute("aria-label",k?r?"Masquer le code":"Hide PIN":c),g.focus()}),d.addEventListener("keydown",k=>{if(k.key==="Escape"){k.preventDefault(),k.stopPropagation(),p();return}w||_||k.ctrlKey||k.metaKey||k.altKey||(/^[0-9]$/.test(k.key)?(k.preventDefault(),L(k.key)):["Backspace","Delete"].includes(k.key)?(k.preventDefault(),g.value=k.key==="Delete"?"":g.value.slice(0,-1),C()):k.key==="Enter"&&k.target===g&&(k.preventDefault(),v.disabled||h.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",p);let y=k=>{let{left:N,right:P,top:I,bottom:D}=d.getBoundingClientRect();return k.target===d&&(k.clientX<N||k.clientX>P||k.clientY<I||k.clientY>D)},j=!1;d.addEventListener("pointerdown",k=>{j=y(k)}),d.addEventListener("pointercancel",()=>{j=!1}),d.addEventListener("click",k=>{let N=j&&y(k);j=!1,N&&(k.preventDefault(),k.stopPropagation(),p())}),d.addEventListener("cancel",k=>{k.preventDefault(),p()}),d.addEventListener("close",p),h.addEventListener("submit",async k=>{if(k.preventDefault(),S||w||_||!z()||!h.reportValidity())return;if(!n()){g.value="",m.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,_=!0,C();return}w=!0,m.hidden=!0;let N=g.value;g.value="",A(),C();try{let P=await i(N);if(S)return;P?(m.textContent=P,m.hidden=!1):p()}catch{if(S)return;m.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{w=!1,S||(C(),g.focus())}}),C(),e.append(d);try{d.showModal(),g.focus()}catch{p()}return{dialog:d,dismiss:p}},$i=`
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
`;var Wt=new WeakMap,zr=["hass-action","hass-more-info"];function Sr(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function Wi(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var Ml=[...new Set([...$i.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function Ll(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of Ml)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=$i,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function Ar(e,t,n,i){let{host:a,options:r,user:s}=e,{index:o,available:l}=Wi(a,t);if(!l)return;if(!Sr(r,s,o))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:d}=Ll(a),h=e.hass.language||e.hass.locale?.language||"en",g=h.startsWith("fr"),m=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?Oi(String(r.code)):null),x={};return e.pending=x,new Promise((f,b)=>{let v=()=>{let S=Wi(a,t);return Wt.get(a)===e&&e.pending===x&&S.available&&S.index===o&&(!i||i())&&(!a.hass||a.hass.user?.id===s&&a.hass.connection===e.connection)};x.current=v;let _=kr({root:c,lang:h,available:v,onDismiss:()=>{e.pending===x&&(e.pending=void 0),d.remove(),f()},onSubmit:S=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return g?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(Oi(S)!==m.toLowerCase())return g?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!v())return g?"Commande expirée.":"Action expired.";try{f(n())}catch(z){b(z)}}});x.dismiss=_.dismiss})}function Di(e,t,n){let i=Wt.get(e);return i?Ar(i,t??e,n):n()}function Ri(e){let t=Wt.get(e);if(t){Wt.delete(e),t.pending?.dismiss();for(let n of zr)e.removeEventListener(n,t.intercept,!0)}}function Cr(e,t,n){let i=t.pin,a=Wt.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(Ri(e),!i||i.enabled===!1)return;let r=new WeakSet,s={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};s.intercept=o=>{if(r.delete(o))return;let l=o.composedPath()[0],{index:c}=Wi(e,l);if(!Sr(i,s.user,c))return;o.preventDefault(),o.stopImmediatePropagation();let d=structuredClone(o.detail);if(d&&typeof d=="object")for(let h of Object.getOwnPropertySymbols(o.detail))d[h]=o.detail[h];Ar(s,l,()=>{let h=new CustomEvent(o.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});r.add(h),l.dispatchEvent(h)},d?.[Ii])},Wt.set(e,s);for(let o of zr)e.addEventListener(o,s.intercept,!0)}var pt=e=>!!e&&!["unknown","unavailable"].includes(e.state),yt={manual:["Manuel","Manual"],pending:["En attente","Pending"],window:["Fenêtre ouverte","Window open"],override:["Forçage","Override"],rule:["Règle","Rule"],humidity:at.humidite,vacation:["Vacances","Vacation"],away:nt.away,night:nt.night,anticipation:["Retour anticipé","Preheating"],schedule:["Planning","Schedule"]},Dt={...at,vacances:yt.vacation,fixed:["Fixe","Fixed"]};function qn(e,t){let n=t[e.entity];if(!pt(n))return{};let i=t[e.automation_entity];if(i?.state==="off")return{source:"manual"};if(e.automation_entity&&i?.state!=="on")return{};let a=Ft(t[e.order_entity]?.state);if(!a||typeof a.order!="string")return{};if(a.manual===!0)return{source:"manual"};if(a.resume===!0)return{source:"pending"};let{source:r,profile:s,entity:o}=a,l=a.pending===!0;if(l){let h=typeof s=="string"&&Object.hasOwn(Dt,s);if(typeof r!="string"||!Object.hasOwn(yt,r)||r==="manual"||r==="schedule"&&!h)return{source:"pending",profile:h?s:void 0,pending:l}}else{let h=n.attributes?.temperature,g=n.state==="off"?"off":Number.isFinite(h)?n.state+";"+h:"";if(!g||!a.order)return{};if(a.order!==g)return{source:"manual"}}let c=r==="rule"&&typeof a.rule=="string"?a.rule.trim():"",d=r==="override"&&typeof o=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(o)?t[o]?.attributes?.friendly_name:c||void 0;return{source:r,profile:s,name:d,pending:l}}var Nl={manual:"manual",window:"window",humidity:"humidite",vacation:"vacances",night:"night",away:"away",override:"home"};function Er(e,t,n){let{source:i,profile:a,name:r,pending:s}=qn(e,t);if(typeof i!="string"||!Object.hasOwn(yt,i))return;let o=yt[i][n],l=Nl[i];if(i==="manual")o=n?"Manual setting":"Réglage manuel";else if(i==="away"||i==="night")o=n?o+" mode":"Mode "+o;else if(["schedule","anticipation","override","rule","pending"].includes(i)){typeof a=="string"&&Object.hasOwn(Dt,a)&&(l=a);let c=r||Dt[l]?.[n];i==="rule"?o=r||o:c&&(o=i==="pending"?c:o+" · "+c)}return s?{caption:o,tone:l,pending:s}:{caption:o,tone:l}}var Fn=[...Object.keys(nt),"vacances","avance_h"];function Mr(e){let t=e?.avance_h,n=e?.vacances;if(!(!Number.isFinite(n)||n<10||n>25||!Number.isInteger(2*n)))return Number.isFinite(t)&&t>=0&&t<=24&&Number.isInteger(2*t)?t:0}async function Lr(e,t){let n;if(!t.length)return new Map;try{n=(await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0})).response}catch{n={},await Promise.all(t.map(async a=>{try{n[a]=(await Pn(e,a)).week}catch{}}))}let i=new Map;for(let a of t)if(n?.[a])try{let r=Tt(n[a]);i.set(a,De.map(s=>rt(r[s])))}catch{}return i}function ot(e,t,n,i,a){let r=u("button",t,e);return a?(r.setAttribute("aria-label",n),r.title=n,r.append(G("mdi:"+a))):M(r,n),r.onclick=i,r}function Bi(e,t,n,i,a=!1){let r=u("div","time-field",e);M(u("span","caption",r),t);let s=u("div","digits",r);function o(h,g,m){s.childElementCount&&M(u("span",null,s),":");let x=u("select",null,s);x.setAttribute("aria-label",t+" · "+h);for(let f=0;f<g;f++)x.add(new Option(String(f).padStart(2,"0"),f));return x.value=m,x}let l=o(i("heures","hours"),a?25:24,Math.floor(n/3600)),c=o(i("minutes","minutes"),60,Math.floor(n%3600/60)),d=n%60?o(i("secondes","seconds"),60,n%60):null;return r.append(G("mdi:clock-outline")),r.onclick=h=>{if(!h.target.closest("select")){l.focus();try{l.showPicker?.()}catch{}}},()=>{for(let h of d?[c,d]:[c])h.disabled=l.value==="24",h.disabled&&(h.value=0);return Number(l.value)*3600+Number(c.value)*60+Number(d?.value||0)}}function Vi(e,t,n=!1){let i=u("label","check",e),a=u("input",null,i);return a.type="checkbox",a.checked=n,M(u("span",null,i),t),a}function Nr(e,t){if(e===ut)return t("Journée entière","All day");if(e%60)return Be(e);let n=e%3600/60;return e<3600?n+" min":Math.floor(e/3600)+" h"+(n?" "+String(n).padStart(2,"0"):"")}function Pr(e,t,n,i,a,r,s=!1){let o=s?" · "+t:"",l=u("div","adjust",e),c=ot(l,"decrease",a("Diminuer","Decrease")+o,()=>m(-1),"minus"),d=u("input",null,l);d.type="number",d.inputMode="decimal",d.step=s?i.step:"any",d.min=i.min,d.max=i.max,d.setAttribute("aria-label",t+" ("+i.unit+")"),d.value=n??"";let h=Number.isFinite(i.suggestion);h&&(d.placeholder="—"),M(u("span",null,l),i.unit);let g=ot(l,"increase",a("Augmenter","Increase")+o,()=>m(1),"plus");function m(x){let f=Number.isFinite(d.valueAsNumber)?d.valueAsNumber+x*i.step:i.suggestion??i.min;d.value=Math.max(i.min,Math.min(i.max,Number(f.toFixed(3)))),r()}return()=>{let x=d.valueAsNumber,f=h&&!d.value&&!d.validity.badInput;return c.disabled=f||x<=i.min,g.disabled=x>=i.max,f?null:d.validity.valid?x:NaN}}function Hi(e,t,n){for(let i of e.querySelectorAll(".profile-temp")){let a=t(i.parentElement.dataset.tone);M(i,Number.isFinite(a)?n(a):""),i.hidden=!Number.isFinite(a)}}function Pl(e,{row:t,t:n,reading:i,temp:a,bounds:r},s){let o=t.block?.data?.target,l=typeof o=="string"&&Object.hasOwn(nt,o),c=t.block?It(o)?l?o:typeof o=="number"?"fixed":"custom":null:"home",d=c,h=n("Profil","Profile");M(u("strong","profile-heading",e),h);let g=u("div","profile-grid",e);g.setAttribute("role","group"),g.setAttribute("aria-label",h);let m=[];function x(A,p){let L=ot(g,"choice","",()=>{d=A,s()});L.dataset.tone=A,qt[A]&&L.append(G("mdi:"+qt[A])),M(u("span","choice-name",L),p);let y=G("mdi:check");return y.className="tick",L.append(y),m.push(L),L}for(let[A,p]of Object.entries(nt)){let L=x(A,n(...p));u("strong","profile-temp",L)}Hi(g,i,a);let f=x("fixed",n("Fixe","Fixed")),b=u("strong",null,f),v=o==="humidite"?n("Conserver l’ancien créneau","Keep existing slot"):String(o);c==="custom"&&x("custom",v);let w=u("div","fixed-value",e),_=n("Température fixe","Fixed temperature");M(u("span","caption",w),_);let S=[i(c),r.current,i("home")].find(A=>Number.isFinite(A)&&A>=r.min&&A<=r.max),z=Pr(w,_,typeof o=="number"?o:S,r,n,s);return{originalName:l?n(...nt[o]):c==="fixed"?a(o):o==="humidite"?n("le profil existant","existing profile"):o,read(){for(let p of m)p.setAttribute("aria-pressed",String(p.dataset.tone===d));w.hidden=d!=="fixed";let A=z();if(M(b,Number.isFinite(A)?a(A):"—"),d==="fixed"){if(!Number.isFinite(A))throw Error();return A}return d==="custom"?o:d}}}function jl(e,t,n){let{row:i,blocks:a,dayNames:r,day:s,t:o}=t,l=u("div","slot-heading",e);M(u("strong",null,l),r[s]);let c=u("span","caption",l),d=u("div","slot-actions",l),h=u("div","slot-editor",e),g=u("div","times",h),m=Bi(g,o("Début","Start"),i.start,o),x=Bi(g,o("Fin","End"),i.end,o,!0),f=Pl(h,t,n),b=a[i.index-1],v=a[i.index+1],w=b&&qe(b.to)===i.start,_=v&&qe(v.from)===i.end,S=w||_?Vi(h,o("Ajuster les créneaux voisins","Adjust adjacent slots"),!0):null,z=Vi(h,""),C=!1;z.oninput=()=>{C=!0};let A=u("div","confirm",e),p="edit",L;function y(j){if(p=j,h.hidden=d.hidden=p!=="edit",A.replaceChildren(),p==="split"){let k=Math.floor((i.start+i.end)/120)*60;L=Bi(A,o("Heure de séparation","Split time"),k,o),M(u("div","pending-action",A),o("Les deux créneaux garderont le même profil.","Both slots will keep the same profile."))}p==="delete"&&M(u("strong",null,A),o("Supprimer ce créneau ?","Delete this slot?")),n()}if(i.block){if(It(i.block.data?.target)&&i.end-i.start>=120){let j=ot(d,"split",o("Diviser le créneau","Split slot"),()=>y("split"),"content-cut");M(u("span",null,j),o("Diviser","Split"))}ot(d,"delete",o("Supprimer le créneau","Delete slot"),()=>y("delete"),"trash-can-outline")}return{back:()=>p==="edit"?t.cancel():y("edit"),read(j){if(M(j,p==="delete"?o("Supprimer","Delete"):p==="split"?o("Diviser","Split"):o("Enregistrer","Save")),j.classList.toggle("danger",p==="delete"),p!=="edit"&&M(c,Be(i.start)+" – "+Be(i.end)),p==="delete")return a.filter((R,B)=>B!==i.index);if(p==="split"){let R=L();if(!(i.start<R&&R<i.end))throw Error();let B=a.slice();return B.splice(i.index,1,{...i.block,to:Be(R)},{...i.block,from:Be(R)}),B}let k=m(),N=x();M(c,i.block?N>k?Nr(N-k,o):"—":o("Nouveau créneau","New slot"));let P=f.read(),I=k>i.start,D=N<i.end,te=i.block&&k>=i.start&&N<=i.end&&k<N&&(I||D)&&It(i.block.data?.target)&&P!==i.block.data.target,F=w&&k!==i.start||_&&N!==i.end;if(z.parentElement.hidden=!te,te){C||(z.checked=!F||I&&D);let R=I&&D?o("avant et après","before and after"):I?o("avant","before"):o("après","after");M(z.nextElementSibling,o("Garder ","Keep ")+f.originalName+" "+R)}let T=te&&z.checked;return S&&(S.parentElement.hidden=T||!F),P===null?null:hr(a,i.index,k,N,P,{link:!!S?.checked,keep:T})}}}function jr(e,t){let{week:n,day:i,row:a,dayNames:r,t:s,zone:o,preview:l,cancel:c,submit:d}=t,h=u("div","editing",e),g=u("fieldset",null,h),m=n[De[i]],x,f=c;if(a){g.setAttribute("aria-label",r[i]);let z=jl(g,{...t,blocks:m},S);x=()=>({[De[i]]:z.read(_)}),f=z.back}else{M(u("legend",null,g),r[i]+" · "+s("Copier la journée","Copy day")),M(u("div","pending-action",g),s("Remplacer les jours sélectionnés","Replace the selected days"));let z=u("div","targets",g),C=De.map((A,p)=>p!==i&&Vi(z,r[p]));x=()=>Object.fromEntries(De.filter((A,p)=>C[p]?.checked).map(A=>[A,m]))}let b=t.actions??g,v=u("div","validation",b);v.setAttribute("role","status");let w=u("div","edit-footer",b);ot(w,"cancel",s("Annuler","Cancel"),f);let _=ot(w,"save",s("Enregistrer","Save"),()=>{let z=S();!z||_.disabled||d(z,_,g,v)});function S(){try{let z=x();if(Object.entries(z).some(([k,N])=>!N||N.some(P=>!It(P.data?.target)&&!n[k].includes(P)))){l(n),_.disabled=!0,M(v,a?z[De[i]]?s("Attribue un profil au créneau voisin avant de l’ajuster.","Assign a profile to the adjacent slot before adjusting it."):s("Choisis un profil ou une température fixe.","Choose a profile or a fixed temperature."):s("Attribue un profil à chaque créneau avant de copier la journée.","Assign a profile to each slot before copying the day."));return}let C={...n,...z},A=Ot(o),p=k=>rt(k[De[A.day]]).find(N=>N.start<=A.time&&N.end>A.time).block,L=p(n),y=p(C),j=!!L!=!!y||L?.data?.target!==y?.data?.target;return M(v,j?s("Le créneau actif change. Le chauffage peut repasser en Auto.","The current slot changes. Heating may switch back to Auto."):""),l(C),_.disabled=!Object.keys(z).length||JSON.stringify(C)===JSON.stringify(n),C}catch{l(n),_.disabled=!0,M(v,s("Vérifie les horaires, les chevauchements et la température.","Check the times, overlapping slots and temperature."))}}return g.oninput=g.onchange=S,S(),h}function Tr(e,{data:t,attributes:n,reading:i,t:a,actions:r,cancel:s,submit:o}){let l=u("div","editing",e),c=u("fieldset","profile-editor",l);M(u("legend",null,c),a("Températures des profils","Profile temperatures")),M(u("span","caption",c),a("Pour tous les créneaux de cette pièce.","For every slot in this room."));let d={min:10,max:25,step:.5,unit:"°C"};function h(A,p,L,y,j=d){let k=u("div","profile-row",A);return k.dataset.tone=p,k.append(G("mdi:"+qt[p])),M(u("strong",null,k),L),Pr(k,L,y,j,a,C,!0)}let g=Object.entries(nt).map(([A,p])=>[A,h(c,A,a(...p),i(A))]),m=i("vacances"),x=u("div","vacation",c),f=h(x,"vacances",a("Vacances","Vacation"),m,{...d,suggestion:Math.min(17,i("away")??17)}),b=u("div","vacation-settings",x),v=h(b,"avance_h",a("Anticipation","Lead time"),Number.isFinite(t.avance_h)?t.avance_h:Number.isFinite(m)?0:2,{min:0,max:24,step:.5,unit:"h"}),w=u("span","caption",x),_=u("div","validation",r??c);_.setAttribute("role","status");let S=u("div","edit-footer",r??c);ot(S,"cancel",a("Annuler","Cancel"),s);let z=ot(S,"save",a("Enregistrer","Save"),()=>{let A=C();z.disabled||o(A,z,c,_)});function C(){let A=g.map(([I,D])=>[I,D()]),p={...t,...Object.fromEntries(A)},L=f(),y=Number.isFinite(L);b.hidden=!y;let j;if(y){p.vacances=L,j=v(),(j!==0||Object.hasOwn(t,"avance_h")||!Number.isFinite(m))&&(p.avance_h=j);let I=j===24?"24 h":Nr(j*3600,a);M(w,Number.isFinite(j)?j>0?a("Reprise du planning "+I+" avant le retour.","Schedule resumes "+I+" before your return."):a("Aucune anticipation.","No early restart."):"")}else L===null&&Number.isFinite(m)&&(delete p.vacances,delete p.avance_h),M(w,L===null?a("Laissez ce champ vide pour conserver le profil Absent.","Leave blank to keep the Away profile."):"");let k=JSON.stringify(p),N=[...k].length,P=A.some(([,I])=>!Number.isFinite(I))||L!==null&&!y?a("Saisis des températures de 10 à 25 °C par pas de 0,5 °C.","Enter temperatures from 10 to 25 °C in 0.5 °C steps."):y&&!Number.isFinite(j)?a("Choisis de 0 à 24 h par pas de 30 min.","Choose 0 to 24 h in 30-minute steps."):N>(n?.max??255)||N<(n?.min??0)?a("Vérifie la longueur autorisée par l’assistant Texte.","Check the text helper length limits."):"";return M(_,P),z.disabled=!!P||k===JSON.stringify(t),k}return c.oninput=c.onchange=C,C(),l}var On=new WeakMap,Ui=[["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"],["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]],In=e=>e/ut*100+"%",$n=e=>{let t=e?.data?.target;return e?typeof t=="number"?"fixed":Object.hasOwn(at,t)?t:"custom":"gap"},Rt=e=>!!e&&!["unknown","unavailable"].includes(e.state),qr=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function Ji(){let e=u("span","axis"),t=[0,6,12,18,24].map(a=>{let r=u("span","hour",e);return r.style.left=In(a*3600),M(r,a+" h"),r}),n=u("time","now",e);n.setAttribute("aria-current","time");let i=new ResizeObserver(()=>{let{left:a,right:r}=n.getBoundingClientRect();for(let s of t){let o=s.getBoundingClientRect();s.style.visibility=!n.hidden&&o.left<r+5&&o.right>a-5?"hidden":""}});return{axis:e,update(a){n.hidden=a==null,n.hidden||(e.style.setProperty("--now",In(a)),M(n,Be(a).slice(0,5))),i.disconnect(),i.observe(e)},dispose(){i.disconnect()}}}function Gi(e,t){u("span","marker",e).style.left=In(t)}function Xi(e,t,n,i,a){let r=u("span","segment",e);return r.style.width=In(t.end-t.start),r.dataset.tone=n,r.title=Be(t.start)+" – "+Be(t.end)+" · "+i,a&&(r.classList.add("editable"),r.onclick=s=>{s.stopPropagation(),a(t)}),r}function Ki(e,t,n,i,a){let r=u("button","icon-button "+t,e);return r.append(G("mdi:"+n)),r.setAttribute("aria-label",i),r.title=i,r.onclick=a,r}function Yi(e,t,n,i){let a=e.firstElementChild||u("span","origin-label",e);M(a,t);let r=a.nextElementSibling;if(!n)return r?.remove();if(r)return;let s=u("span","confirmation",e);s.title=i("En attente de confirmation du thermostat","Awaiting thermostat confirmation"),s.setAttribute("role","img"),s.setAttribute("aria-label",s.title),s.append(G("mdi:clock-outline"))}function Zi(e,t,n){let i=u("div","read-error",e);i.hidden=!0;let a=u("span",null,i);a.setAttribute("role","status"),M(a,t("Lecture du planning impossible.","Could not load the schedule."));let r=u("button","retry",i);return M(r,t("Réessayer","Retry")),r.onclick=n,i}function Tl(e,t,n,i){let a=e.host,r=t.entity,s=qr(i),o=(Y,ue)=>s?ue:Y,l=Ui[s],c=i.config?.time_zone,d=i.config?.unit_system?.temperature||"°C",h=Ie(i,2).format,g=Y=>h(Y)+" "+d,m,x,f=Y=>Ln(x,t,Y),b=Y=>{if(!Y)return o("Hors plage","Outside schedule");let ue=Y.data?.target;if(typeof ue=="number")return g(ue);if(!Object.hasOwn(at,ue))return String(ue??o("Actif","Active"));let be=f(ue);return at[ue][s]+(Number.isFinite(be)?" · "+g(be):"")},v,w,_,S,z,C,A,p,L,y,j,k=!1,N=!!a.scheduleFocus?.profiles,P=a.scheduleFocus?.day,I=u("style");M(I,dr);let D=u("ha-card","schedule");D.classList.toggle("modal",!!a.closeSchedule),e.replaceChildren(I,D);let me=u("div","header",D),te=G("mdi:calendar-clock");u("span","icon",me).append(te);let F=u("div","title",me),T=u("div","name",F),R=u("div","caption",F);R.setAttribute("role","status");let B=u("div","setpoint",me);a.closeSchedule&&Ki(me,"close","close",o("Fermer","Close"),a.closeSchedule);let H=a.closeSchedule?u("div","modal-body",D):D,Q=u("div","summary",H),ie=u("div","current",Q),J=u("div","next",Q),O=u("div","notice",H);O.setAttribute("role","status");let K=Zi(H,o,()=>ae(!0)),V=u("div","week",H),se=Ji();V.append(se.axis);let fe=De.map((Y,ue)=>{let be=u("button","day",V);be.setAttribute("aria-label",l[ue]),be.onclick=()=>{_=ue,X()},M(u("span","weekday",be),l[ue].slice(0,3));let Me=u("span","track",be);return{button:be,track:Me}}),ce=u("div","detail",H),le=a.closeSchedule?u("fieldset","modal-actions",D):null;function oe(Y){v=Y,w=Y&&De.map(ue=>rt(Y.week[ue]))}function ve(){let Y=S!=="slot"||_===y.day;se.update(Y?y.time:null),V.querySelector(".marker")?.remove(),Y&&Gi(fe[y.day].track,y.time)}function Le(Y){let ue=!S&&W();Y.forEach((be,Me)=>{let{button:ke,track:ze}=fe[Me];ke.setAttribute("aria-pressed",String(Me===_)),ke.disabled=!!S,ke.toggleAttribute("data-today",Me===y.day),ze.replaceChildren();let je=ue?We=>{S||A||!W()||(_=Me,xe(We))}:null;for(let We of be)Xi(ze,We,$n(We.block),b(We.block),je)}),ve()}function E(Y){let{active:ue,next:be,day:Me,offset:ke}=Nn(Y,y);if(ie.replaceChildren(),J.replaceChildren(),M(u("span","caption",ie),o("Prévu maintenant","Scheduled now")),M(u("strong",null,ie),b(ue.block)),be){let ze=Be(be.start),je=ke?(ke===1?o("Demain","Tomorrow"):l[Me])+" · "+ze:o("À ","At ")+ze;M(u("span","caption",J),je),M(u("strong",null,J),b(be.block))}else M(u("span","caption",J),o("Prochain changement","Next change")),M(u("strong",null,J),o("Aucun","None"))}let q=()=>!a.preview&&!a.editMode,W=()=>q()&&!!v?.source&&$t(i,r),$=()=>q()&&d==="°C"&&!!t.profiles_entity&&!!m;function ne(Y){if(le?.childElementCount&&(le.replaceChildren(),H.scrollTop=0),ce.replaceChildren(),ce.hidden)return;let ue=W(),be=$(),Me=u("div","bar",ce);if(Y){let ke=u("div",null,Me);M(u("strong",null,ke),l[_]),ue||M(u("span","caption",ke),o("Créneaux en lecture seule","Read-only time slots"))}if(ue||be){let ke=u("div","day-tools",Me);if(be){let ze=o("Profils","Profiles"),je=Ki(ke,"profiles","tune-variant",ze,()=>ge());M(u("span",null,je),ze),je.disabled=!x}ue&&Y?.some(ze=>ze.block)&&Ki(ke,"copy","content-copy",o("Copier la journée","Copy day"),()=>xe())}for(let ke of Y??[]){let{start:ze,end:je,block:We}=ke,Te=u(ue?"button":"div","slot",ce);Te.dataset.tone=$n(We),y.day===_&&ze<=y.time&&je>y.time&&Te.setAttribute("aria-current","time"),u("span","dot",Te),M(u("span","hours",Te),Be(ze)+" – "+Be(je)),M(u("span","profile",Te),b(We)),ue&&(Te.append(G(We?"mdi:pencil-outline":"mdi:plus")),Te.onclick=()=>xe(ke))}}function X(Y){let ue=!S&&_===y?.day;y=Ot(c);let be=i.states?.[r],Me=i.states?.[t.climate_entity];te.icon=t.icon||"mdi:calendar-clock",typeof i.themes?.darkMode=="boolean"&&(D.style.colorScheme=i.themes.darkMode?"dark":"light"),M(T,t.name||be?.attributes?.friendly_name||r||o("Planning","Schedule"));let ke=!N&&!!t.climate_entity&&!!t.order_entity;if(R.classList.toggle("origin",ke),ke){let Te=Er({entity:t.climate_entity,order_entity:t.order_entity,automation_entity:t.automation_entity},i.states??{},s),Ue=Te?.caption||o("Origine indisponible","Source unavailable");Yi(R,Ue,Te?.pending,o),R.dataset.tone=Te?.tone||"",R.title=o("Origine de la consigne","Setpoint source")+" · "+Ue}else M(R,N?o("Profils de chauffage","Heating profiles"):o("Planning hebdomadaire","Weekly schedule")),delete R.dataset.tone,R.removeAttribute("title");if(B.hidden=!t.climate_entity,!B.hidden){let Te=Me?.attributes?.temperature,Ue=Rt(Me)?Me.state==="off"?o("Arrêt","Off"):Number.isFinite(Te)?g(Te):"—":"—";B.replaceChildren(),M(u("span","caption",B),o("Consigne","Setpoint")),M(u("strong",null,B),Ue)}let ze=i.states?.[t.profiles_entity];if(m!==ze&&(m=ze,x=d==="°C"?Ft(ze?.state):null,S==="slot"&&Hi(ce,f,g)),N){V.hidden=Q.hidden=!0,!S&&$()&&x&&ge(),M(O,S?"":o("Profils indisponibles","Profiles unavailable"));return}let je=Rt(be)&&!!v;V.toggleAttribute("data-editing",S==="slot"),V.hidden=!je||S==="profiles",Q.hidden=!je,ce.hidden=!je&&!$()&&S!=="profiles",le&&(le.hidden=ce.hidden),K.hidden=!L||!!S||!Rt(be),M(O,r?Rt(be)?L?"":v?t.profiles_entity&&!x?o("Profils indisponibles. Valeurs de secours affichées.","Profiles unavailable. Showing fallback values."):"":o("Chargement…","Loading…"):o("Planning indisponible","Schedule unavailable"):o("Choisis une entité de planning.","Select a schedule entity.")),_==null||Y?_=De[P]?P:y.day:ue&&(_=y.day);let We=[v,t,_,y.day,Math.floor(y.time/60),W(),$(),be,ze];if(!(j&&We.every((Te,Ue)=>Te===j[Ue]))){if(j=We,je&&E(w),S){V.hidden||ve();return}if(Y&&je&&W()){let Te=w[_].find(Ue=>Ue.start===Y.start&&Ue.end===Y.end&&!!Ue.block==!!Y.block&&Ue.block?.data?.target===Y.block?.data?.target);if(Te)return xe(Te);M(O,o("Planning modifié depuis l’affichage. Choisis un créneau.","The schedule has changed. Choose a time slot."))}je&&Le(w),ne(je?w[_]:void 0)}}async function ae(Y=!1){if(N||C||A||!Rt(i.states?.[r]))return;if(S){k=!0;return}let ue=a.scheduleFocus?.slot;A=!0,L=!1,k=!1,X();try{oe(await Pn(i,r))}catch{oe(void 0),L=!0}finally{A=!1,C||(ue&&!L&&delete a.scheduleFocus.slot,Y&&!L&&a.onWeekChange?.(w),X(ue))}}function re(){if(N)return a.closeSchedule();if(S=!1,j=void 0,k)return oe(void 0),X(),ae(!0);X()}function ge(){if(!$()||z||!x)return;let Y=t.profiles_entity,{state:ue,attributes:be}=m;S="profiles",ce.replaceChildren(),N||X();let Me=Tr(ce,{data:x,attributes:be,reading:f,t:o,actions:le,cancel:re,submit:(ke,ze,je,We)=>Di(a,ze,async()=>{if(!(z||C||!q()||!ze.isConnected)){if(!$()||t.profiles_entity!==Y||i.states?.[Y]?.state!==ue){M(We,o("Profils modifiés ailleurs. Annule puis rouvre les profils.","Profiles changed elsewhere. Cancel and reopen profiles."));return}z=je.disabled=!0,le&&(le.disabled=!0);try{await i.callService("input_text","set_value",{entity_id:Y,value:ke}),C||re()}catch{C||M(We,o("Enregistrement impossible. Vérifie l’assistant Texte et tes droits.","Cannot save. Check the text helper and permissions."))}finally{z=je.disabled=!1,le&&(le.disabled=!1)}}})});le?H.scrollTop=0:Me.scrollIntoView({block:"nearest"})}function xe(Y){if(!W()||z||A)return;S=Y?"slot":"copy",j=void 0,V.toggleAttribute("data-editing",!!Y),ce.replaceChildren();let ue=i.states?.[t.climate_entity]?.attributes,be={unit:d,min:ue?.min_temp??(d==="°F"?45:10),max:ue?.max_temp??(d==="°F"?95:35),step:ue?.target_temp_step>0?Number(ue.target_temp_step):d==="°F"?1:.5,current:ue?.temperature},Me=jr(ce,{week:v.week,day:_,row:Y,dayNames:l,t:o,reading:f,temp:g,bounds:be,zone:c,actions:le,preview:ke=>Le(De.map(ze=>rt(ke[ze]))),cancel:re,submit:(ke,ze,je,We)=>Di(a,ze,async()=>{if(z||C||!W()||!ze.isConnected)return;let Te=Zt=>{z=je.disabled=Zt,le&&(le.disabled=Zt)};Te(!0);let Ue=()=>!C&&W()&&Rt(i.states?.[r])&&ze.isConnected;try{let Zt=await fr(i,r,v.source,ke,Ue);if(!Ue())return;if(Zt.conflict){k=!0,a.onWeekConflict?.(),M(We,o("Planning modifié ailleurs. Annule pour charger la dernière version.","Schedule changed elsewhere. Cancel to load the latest version."));return}oe(Zt),k=!1,a.onWeekChange?.(w),S=!1,X()}catch{C||M(We,o("Enregistrement impossible. Vérifie le planning et tes droits.","Could not save. Check the schedule and your permissions."))}finally{Te(!1)}})});le?H.scrollTop=Math.max(0,H.scrollHeight-Math.max(H.clientHeight,ce.offsetHeight)):Me.scrollIntoView({block:"nearest"})}function pe(){C||(document.hidden||X(),p=setTimeout(pe,6e4-Date.now()%6e4+25))}function we(){document.hidden||(X(),ae())}return document.addEventListener("visibilitychange",we),pe(),ae(),{rawConfig:n,lang:s,zone:c,unit:d,user:i.user,update(Y,ue){let be=i.states?.[r];if(i=Y,t=ue,S&&(S==="profiles"?!q():!W())&&(S=!1,j=void 0,N))return a.closeSchedule();X(),be!==i.states?.[r]&&ae()},dispose(){C=!0,se.dispose(),clearTimeout(p),document.removeEventListener("visibilitychange",we)}}}function Fr(e,t,n,i=t){let a=On.get(e),r=qr(n);!a||a.rawConfig!==i||a.lang!==r||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin?(a?.dispose(),On.set(e,Tl(e,t,i,n))):a.update(n,t)}function Or(e){On.get(e)?.dispose(),On.delete(e)}var Ir=`${Fi}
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
.history-tools,.history-keys,.history-footer,.history-back,.history-periods,.history-message {
  display:flex; align-items:center; gap:8px;
}
.history-tools { padding-block:12px 6px }
.history-room { min-width:0; text-overflow:ellipsis }
.history-back { flex:none; width:40px; min-height:40px; justify-content:center; border-radius:11px; background:var(--control); --mdc-icon-size:18px }
.history-periods { margin-inline-start:auto; gap:2px; padding:3px; border-radius:var(--radius); background:var(--control); flex:none }
.history-periods button { min-height:34px; padding:0 12px; font-size:var(--small) }
.history-periods button[aria-pressed=true] { background:var(--surface); color:var(--ink); box-shadow:0 1px 5px #0001 }
.history-row { grid-template-columns:minmax(150px,22%) minmax(0,1fr) 108px 16px }
.history-axis { position:relative; height:18px; direction:ltr; font-size:var(--small); white-space:nowrap }
.history-axis > span { position:absolute; transform:translateX(-50%) }
.history-axis > span:first-child { transform:none }
.history-axis > span:last-child { transform:translateX(-100%) }
.history-total { display:flex; gap:8px; align-items:center; justify-content:flex-end; font-weight:var(--emphasis) }
.history-total .caption { min-width:38px; text-align:end; font-weight:400 }
.heat-track { display:flex; width:100%; overflow:hidden; border-radius:5px; height:17px; direction:ltr }
.heat-track > span { flex:none }
.heat-0 { background:color-mix(in srgb,var(--ink) 8%,var(--surface)) }
.heat-1 { background:light-dark(#dc7336,#f49e65) }
.heat-2 { background:repeating-linear-gradient(120deg,var(--line) 0 3px,var(--quiet) 3px 4px) }
.history-note { padding:9px 0; text-align:end }
.history-keys { flex-wrap:wrap; gap:6px 24px; padding:4px 0 8px }
.history-key { display:flex; align-items:center; gap:7px; color:var(--quiet); font-size:var(--small); min-height:40px }
.history-key .sample { display:block; width:19px; border-top:2px solid light-dark(#13877e,#61d1be) }
.target-key .sample { border-color:light-dark(#dc7336,#f49e65); border-top-style:dashed }
.humidity .sample { border-top:1px solid light-dark(#579ad5,#8bc5ff) }
.history-key[aria-pressed=false] { text-decoration:line-through; opacity:.65 }
.reading { font-weight:var(--emphasis); color:var(--ink); font-size:var(--name-size); white-space:nowrap }
.history-chart { display:block; min-width:0; width:100%; --ha-card-background:var(--surface) }
.history-footer { flex-wrap:wrap; padding:14px 0 3px; font-size:var(--small); color:var(--quiet) }
.history-footer ha-icon { color:var(--warm); --mdc-icon-size:16px }
.history-footer .caption { margin-inline-start:auto }
.history-message { justify-content:center; flex-wrap:wrap; padding:24px 0; color:var(--quiet) }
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
  .history-row { grid-template-columns:minmax(98px,28%) minmax(0,1fr) 56px 14px }
  .history-total { flex-direction:column; gap:1px; align-items:flex-end }
  .history-row .disc,.history-axis > span:nth-child(even) { display:none }
  .history-tools select { width:auto; flex:0 1 auto }
  .history-periods { width:auto }
  .history-periods button { padding:0 10px }
  .history-keys { justify-content:space-between; gap:4px }
  .history-key { display:grid; grid-template-columns:auto 1fr; gap:2px 5px }
  .history-key .sample { width:13px }
  .history-key .reading { grid-column:2 }
}
@container (max-width:510px) {
  .tab ha-icon { display:none !important }
  .history-periods button { padding:0 7px }
  .history-tools { gap:5px }
  .history-back { width:34px }
  .history-row { grid-template-columns:minmax(82px,30%) minmax(0,1fr) 51px 12px; min-height:54px }
  .history-row.headings { min-height:36px }
  .history-axis,.history-row .identity,.history-row .caption { font-size:11.5px }
  .history-row .identity { font-size:12px }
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
  .tab { font-size:11px; padding-inline:1px }
  .tabs { gap:1px }
  .history-row { grid-template-columns:minmax(74px,29%) minmax(0,1fr) 46px; gap:5px }
  .history-row > ha-icon,.history-axis.week span:nth-child(3) { display:none !important }
  .history-periods button { padding:0 5px }
  .history-key,.history-total { font-size:11px }
  .history-key .reading { font-size:13px }
  .history-key .sample { width:10px }
  .headings,.days button { font-size:12px }
  .header { gap:6px }
  .current { grid-template-columns:minmax(0,1fr) 52px 63px 12px }
  .current > ha-icon { --mdc-icon-size:12px }
}
@media (pointer:coarse) {
  .tab,.days button,.resume,select,.history-back,.history-key { min-height:44px }
  select { font-size:16px }
}
`;function Dn(e,t,n){let a=t&&t!=="unavailable"&&t!=="unknown"?n:null,r=a?.hvac_action,s=Z(a?.current_humidity);return{time:e,measured:Z(a?.current_temperature),target:t==="off"?null:Z(a?.temperature),humidity:s!==null&&s>=0&&s<=100?s:null,heat:t==="off"?0:["heating","preheating"].includes(r)?1:["idle","off","cooling","drying","fan","defrosting"].includes(r)?0:2}}function $r(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){if(!n)continue;let i=Z(n.lu??n.lc),a=i===null?Date.parse(n.last_updated||n.last_changed):Math.round(i*1e3);Number.isFinite(a)&&t.push(Dn(a,n.s??n.state,n.a??n.attributes))}return t.sort((n,i)=>n.time-i.time)}function Qi(e,t,n){let i=[Dn(t)];for(let o of e){if(o.time>n)break;o.time<=t?i[0]={...o,time:t}:i.at(-1).time===o.time?i[i.length-1]=o:i.push(o)}i.at(-1).time<n&&i.push({...i.at(-1),time:n});let a=0,r=0,s=[];for(let o=0;o<i.length-1;o++){let{time:l,heat:c}=i[o],d=i[o+1].time;c===1&&(a+=d-l),c!==2&&(r+=d-l),s.at(-1)?.heat===c?s.at(-1).end=d:s.push({start:l,end:d,heat:c})}return{points:i,spans:s,heated:a,known:r,percent:r?Math.round(100*a/r):null}}var Rn="statistics-graph-chart-card",Wn=-1e3;function Wr(e){let t=e[0].time+1e3,n=e.filter(i=>i.time>t);return n.unshift({...e.findLast(i=>i.time<=t),time:t}),n.map(({time:i,measured:a,target:r,humidity:s,heat:o})=>({time:i,measured:a??Wn,target:r??Wn,humidity:s??Wn,heat:o}))}function Dr(e,t,n,i,a,r,s){let o=(g,m,x,f={})=>({entity:e,name:m,color:x,unit:a,data_attribute:"signature_history",data_time_unit:"epoch_ms",data_time_field:"time",data_value_field:g,graph_type:"line",smooth:!1,line_width:2,show_state:!1,show_fill:!1,show_points:!1,show_extrema:"never",tap_action:{action:"none"},...t.some(b=>b[g]===null)?{value_transform:`return x === ${Wn} ? null : x`}:{},...f}),l=i?"#f49e65":"#dc7336",c=[],d=g=>t.some(m=>m[g]!==null);n.humidity&&d("humidity")&&c.push(o("humidity",s("Humidité","Humidity"),i?"rgba(126,188,255,0.48)":"rgba(55,137,211,0.46)",{unit:"%",y_axis:"secondary",line_width:1.2,decimals:0})),n.measured&&d("measured")&&c.push(o("measured",s("Mesure","Measured"),i?"#61d1be":"#13877e")),n.target&&d("target")&&c.push(o("target",s("Consigne","Setpoint"),l,{graph_type:"step",line_style:"dashed"}));let h=c.some(g=>g.unit===a);if(c.length)return c.push(o("heat",s("Chauffe","Heating"),l,{graph_type:"state_strip",unit:"",state_map:[{value:0,label:s("Au repos","Idle"),color:i?"#45474d":"#e8eaed"},{value:1,label:s("En chauffe","Heating"),color:l},{value:2,label:s("Sans données","No data"),color:i?"#888b91":"#b4bac2"}]})),{type:"custom:"+Rn,chart_mode:"timeline",hours_to_show:n.hours,group_by:"raw",time_zone:r,entities:c,height:260,card_background_color:"transparent",card_border:!1,card_shadow:!1,card_padding:"0px",show_legend:!1,show_tooltip:!0,show_now_line:!1,show_grid:!0,show_x_axis:!0,show_y_axis:h,show_y2_axis:c.some(g=>g.y_axis==="secondary"),y_axis_format:"{value}°",y2_axis_format:"{round(value)} %",min_bound_range_secondary:40,x_axis_font_size:11,y_axis_font_size:11,x_axis_font_opacity:.9,y_axis_font_opacity:.9,min_bound_range:a==="°F"?4:2,state_strip_labels:!1,state_strip_height:15}}var ea=36e5,Rr=e=>{let t=Math.round(e/6e4);return Math.floor(t/60)+" h "+String(t%60).padStart(2,"0")};function Br(e,t,{t:n,unit:i,zone:a,format:r,identity:s,button:o,add:l}){let c=[],d,h,g,m=0,x=!1,f=!1,b,v,w,_,S=u("div","history-tools",e),z=o(S,"history-back","history-back",n("Toutes les pièces","All rooms"),()=>{let F=t.index;j(-1),L.querySelector("[data-key=history-room"+F+"]")?.focus({preventScroll:!0})});z.append(G("mdi:arrow-left"));let C=u("select","history-room",S);C.setAttribute("aria-label",n("Pièce","Room")),C.onchange=()=>j(Number(C.value));let A=u("div","days history-periods",S),p=[6,24,168].map(F=>{let T=F===168?n("7 j","7 d"):F+" h",R=o(A,"","history-"+F,T,()=>{t.hours!==F&&(t.hours=F,me())});return M(R,T),{b:R,h:F}}),L=u("div","history-content",e),y=[n("Au repos","Idle"),n("En chauffe","Heating"),n("Sans données","No data")];function j(F){t.index=F,D()}function k(F){return F.known?Rr(F.heated)+" · "+F.percent+" %":"—"}function N(F,T,R,B){let H=u("span","heat-track",F);H.setAttribute("aria-hidden","true");for(let Q of T.spans){let ie=u("span","heat-"+Q.heat,H);ie.style.width=(Q.end-Q.start)/(B-R)*100+"%"}}function P(F,T){let R=u("div","row history-row headings",L);l(R,"",n("Pièce","Room"));let B=u("span","history-axis",R);B.classList.toggle("week",t.hours===168);let H=new Intl.DateTimeFormat(d.locale?.language||d.language||"en",{timeZone:a,...t.hours===168?{day:"numeric",month:"short"}:{hour:"2-digit",minute:"2-digit",hourCycle:"h23"}});for(let J=0;J<=4;J++){let O=l(B,"",H.format(F+(T-F)*J/4));O.style.left=J*25+"%"}l(R,"history-total",n("Chauffe","Heating"));let Q=!1;c.forEach((J,O)=>{let K=Qi(g.get(J.item.entity),F,T);Q||=K.known<T-F;let V=J.name+" · "+(K.known?y[1]+" "+k(K):y[2]),se=o(L,"row history-row","history-room"+O,V,()=>{j(O),z.focus({preventScroll:!0})});s(se,J),N(se,K,F,T);let fe=u("span","history-total",se);l(fe,"",K.known?Rr(K.heated):"—"),K.known&&l(fe,"caption",K.percent+" %"),se.append(G("mdi:chevron-right"))});let ie=u("div","legend history-legend",L);for(let J of Q?[1,0,2]:[1,0]){let O=u("span","",ie);u("span","dot heat-"+J,O),l(O,"",y[J])}Q&&l(L,"caption history-note",n("Pourcentages calculés sur les périodes renseignées.","Percentages use only periods with recorded activity."))}function I(F,T,R){let B=F.item.entity,H=Qi(g.get(B),T,R),{points:Q}=H,ie=le=>Q.some(oe=>oe[le]!==null),J=ie("measured")&&ie("target");J||(t.measured=t.target=!0);let O=u("div","history-keys",L),K=(le,oe)=>{let ve=Z(F.attrs[le]);return ve===null?"—":r(ve)+" "+oe};function V(le,oe,ve,Le,E){let q=E?o(O,"history-key",le,ve+" · "+Le,()=>{t[le]=!t[le],!t.measured&&!t.target&&(t[le==="target"?"measured":"target"]=!0),D(),L.querySelector("."+oe)?.focus({preventScroll:!0})}):u("span","history-key",O);E&&q.setAttribute("aria-pressed",String(t[le])),q.classList.add(oe),u("span","sample",q),l(q,"",ve),l(q,"reading",Le)}V("measured","measured-key",n("Mesure","Measured"),K("current_temperature",i),J),V("target","target-key",n("Consigne","Setpoint"),F.climate?.state==="off"?n("Arrêt","Off"):K("temperature",i),J),ie("humidity")&&V("humidity","humidity",n("Humidité","Humidity"),K("current_humidity","%"),ie("measured")||ie("target"));let se=Dr(B,Q,t,v,i,a,n),fe=!1;if(se&&customElements.get(Rn)){let le=u(Rn,"history-chart");try{le.setConfig(se);let oe={...F.climate,entity_id:B,attributes:{...F.attrs,signature_history:Wr(Q)}};le.hass={states:{[B]:oe},language:d.language,locale:d.locale,config:d.config,themes:d.themes,localize:d.localize},L.append(le),fe=!0}catch{le.remove()}}if(!fe){let le=se?n("Pour afficher les courbes, installez ou mettez à jour Statistics Graph Chart Card.","Install or update Statistics Graph Chart Card to display these curves."):n("Aucune mesure disponible sur cette période.","No measurements available for this period.");l(L,"caption history-note",le),H.known&&N(L,H,T,R)}let ce=u("div","history-footer",L);ce.append(G("mdi:fire")),l(ce,"",y[1]),l(ce,"reading",k(H)),H.known<R-T&&l(ce,"caption",H.known?n("Historique de chauffe partiel","Partial heating history"):n("Chauffe non renseignée","No heating data"))}function D(){if(x)return;let F=c[t.index];if(z.hidden=!F,C.value=String(F?t.index:-1),p.forEach(({b:B,h:H})=>B.setAttribute("aria-pressed",String(H===t.hours))),L.replaceChildren(),!g){let B=u("div","history-message",L);B.setAttribute("role","status"),M(B,f?n("Lecture de l’historique impossible.","Could not load history."):n("Chargement…","Loading…")),f&&M(o(B,"retry","history-retry","",me),n("Réessayer","Retry"));return}let T=Date.now(),R=T-t.hours*ea;b=Math.floor(T/6e4),F?I(F,R,T):P(R,T)}async function me(){let F=++m,T=Date.now();g=void 0,f=!1,D();try{let R=await d.callWS({type:"history/history_during_period",entity_ids:h,start_time:new Date(T-t.hours*ea).toISOString(),end_time:new Date(T).toISOString(),include_start_time_state:!0,minimal_response:!1,no_attributes:!1,significant_changes_only:!1});if(x||F!==m)return;g=new Map(h.map(B=>[B,$r(R[B])])),_=T,te()}catch{if(x||F!==m)return;f=!0}D()}function te(){let F=!1,T=Date.now()-t.hours*ea;for(let[R,B]of g){let H=d.states?.[R],Q=Date.parse(H?.last_updated);Q>(B.at(-1)?.time??_)&&(B.push(Dn(Q,H.state,H.attributes)),(t.index===-1||c[t.index]?.item.entity===R)&&(F=!0));let ie=0;for(;B[ie+1]?.time<=T;)ie++;ie&&B.splice(0,ie)}return F}return{update(F,T){c=T,d=F;let R=F.themes?.darkMode??matchMedia("(prefers-color-scheme: dark)").matches,B=v!==R;v=R;let H=JSON.stringify(c.map(Q=>[Q.item.entity,Q.name,Q.item.icon]));H!==w?(w=H,h=[...new Set(c.map(Q=>Q.item.entity))],C.replaceChildren(),[n("Toutes les pièces","All rooms"),...c.map(Q=>Q.name)].forEach((Q,ie)=>{let J=u("option","",C);J.value=String(ie-1),M(J,Q)}),me()):g&&(te()||B||b!==Math.floor(Date.now()/6e4))&&D()},reload:me,dispose(){x=!0,L.replaceChildren()}}}var Bn=new WeakMap,ta={...Dt,avance_h:["Avance","Lead time"],gap:["Hors plage","Outside schedule"],custom:["Autre","Other"]},ql=["tune-variant","calendar-week","thermometer","chart-line"],Vr=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function Oe(e,t,n){let i=u("span",t,e);return M(i,n),i}function vt(e,t,n,i,a){let r=u("button",t,e);return i&&r.setAttribute("aria-label",i),r.dataset.key=n,r.onclick=a,r}function Fl(e,t,n,i){let a=e.host,r=Vr(i),s=(q,W)=>r?W:q,o=i.config?.time_zone,l=i.config?.unit_system?.temperature||"°C",c=Ui[r],d=Ie(i,2).format,h=q=>Number.isFinite(q)?d(q)+"°":"—",g=q=>Object.hasOwn(ta,q)?ta[q][r]:"—",m=[s("Consignes","Setpoints"),s("Plannings","Schedules"),s("Profils","Profiles"),s("Historique","History")],x={hours:24,index:-1,humidity:!0,measured:!0,target:!0},f,b=0,v,w=-1,_="home",S,z=new Map,C=0,A=!1,p=!1,L,y=u("style");M(y,Ir);let j=u("ha-card","heating");e.replaceChildren(y,j);let k=u("div","header",j);u("span","icon",k).append(G(t.icon||"mdi:radiator"));let P=u("div","title",k),I=u("div","name",P),D=u("div","caption",P),me=u("div","tabs",k),te=m.map((q,W)=>{let $=vt(me,"tab","tab"+W,q,()=>{let ne=W===1&&b!==W;b=W,ne&&!A?ve():oe()});return $.append(G("mdi:"+ql[W])),Oe($,"",q),$}),F=Zi(j,s,()=>ve(!0)),T=u("div","body",j),R=Ji(),B=q=>i.states?.[q],H=q=>q.name||B(q.entity)?.attributes?.friendly_name||q.entity,Q=()=>a.preview||a.editMode;function ie(q){let W=B(q.entity),$=pt(W)?W.attributes:{},ne=l==="°C"?Ft(B(q.profiles_entity)?.state):null,X=ue=>ue==="avance_h"?Mr(ne):l==="°C"?Ln(ne,q,ue):void 0,ae=pt(B(q.schedule_entity))&&z.get(q.schedule_entity),re=W?.state!=="off"&&["heating","preheating"].includes($.hvac_action),{source:ge,profile:xe,name:pe,pending:we}=qn(q,i.states),Y=(ge==="schedule"||ge==="pending")&&Object.hasOwn(Dt,xe)?g(xe):Object.hasOwn(yt,ge)?yt[ge][r]:"—";return{item:q,climate:W,attrs:$,week:ae,value:X,hasProfiles:!!ne,heating:re,source:ge,profile:xe,pending:we,origin:pe||Y,name:H(q)}}function J(q,W,$=!1,ne){if(S||($?Q()||!q.hasProfiles:!pt(B(q.item.schedule_entity))))return;let X=q.item.schedule_entity,ae=!1;S=jn(e,{...q.item,pin:t.pin},i,q.name,q.name+" · "+m[$?2:1],{focus:{day:W,profiles:$,slot:ne},onConflict:()=>{ae=!0},onWeekChange:re=>{p||(ae=!1,z.set(X,re),A?ve():oe())},onClose:()=>{S=void 0,ae&&!p&&!A&&(z.delete(X),ve(!0))}})}function O(q,W){let $=u("span","identity",q);u("span","disc",$).append(G(W.item.icon||"mdi:radiator")),Oe($,"",W.name)}function K(q,W){let $=W?.data?.target;return Number.isFinite($)?$:Object.hasOwn(at,$)?q.value($):void 0}function V(q,W,$,ne,X){let ae=u("span","track",q);if(!W.week){M(ae,A&&W.item.schedule_entity?"…":"—");return}let re=[],ge=b===1&&!Q()&&$t(i,W.item.schedule_entity)?xe=>J(W,$,!1,xe):null;for(let xe of W.week[$]){let{start:pe,end:we,block:Y}=xe,ue=$n(Y);X.add(ue);let be=K(W,Y),Me=Xi(ae,xe,ue,g(ue)+(be!=null?" "+h(be):""),ge);re.push(Me.title),b===1&&we-pe>=3*3600&&be!=null&&Oe(Me,"temperature",h(be))}ae.setAttribute("aria-label",re.join(", ")),ae.setAttribute("role","img"),$===ne.day&&Gi(ae,ne.time)}function se(q,W,$){let ne=u("div","row current headings",T);Oe(ne,"",s("Pièce","Room")),Oe(ne,"number",s("Mesure","Measured")),Oe(ne,"number",s("Consigne","Target")),Oe(ne,"reason",s("Origine","Source")),ne.append(R.axis),R.update(W.time),q.forEach((X,ae)=>{let re=vt(T,"row current","room"+ae,null,()=>{!Q()&&re.isConnected&&Se(i,a,X.item.entity,{action:"more-info"},re)});re.disabled=Q()||!X.climate,re.disabled||re.setAttribute("aria-haspopup","dialog"),O(re,X);let ge=Oe(re,"number measured",h(X.attrs.current_temperature)),xe=Z(X.attrs.current_humidity);xe!=null&&xe>=0&&xe<=100&&(Oe(ge,"humidity",d(xe)+" %").title=s("Humidité relative","Relative humidity"));let pe=Oe(re,"number target",X.climate?.state==="off"?s("Arrêt","Off"):h(X.attrs.temperature));if(X.heating){let be=u("span","flame",pe);be.setAttribute("role","img"),be.setAttribute("aria-label",s("En chauffe","Heating")),be.append(G("mdi:fire"))}let we=u("span","reason",re),Y=u("span","badge",we);Yi(Y,X.origin,X.pending,s),Y.dataset.source=X.source||"",Y.dataset.tone=X.profile||"";let ue=X.week?K(X,Nn(X.week,W).active.block):void 0;if(ue!=null&&(X.climate?.state==="off"||ue!==X.attrs.temperature)&&Oe(we,"caption",s("Prévu · ","Plan · ")+h(ue)),V(re,X,W.day,W,$),re.disabled||re.append(G("mdi:chevron-right")),!re.disabled&&X.source==="manual"&&X.item.resume_action){let be=s("Reprendre Auto","Resume auto"),Me=u("div","manual-actions",T),ke=vt(Me,"resume","resume"+ae,be+" · "+X.name,()=>{!Q()&&ke.isConnected&&qn(X.item,i.states).source==="manual"&&Se(i,a,X.item.entity,X.item.resume_action,ke)});ke.append(G("mdi:restore")),Oe(ke,"",be)}})}function fe(q,W,$,ne,X,ae){let re=u("select",W,q);re.dataset.key=W,re.setAttribute("aria-label",$);for(let[ge,xe]of ne){let pe=u("option","",re);pe.value=ge,M(pe,xe)}re.value=String(X),re.onchange=()=>{ae(re.value),oe()}}function ce(q,W,$){let ne=u("div","tools",T),X=s("Toutes les pièces","All rooms");fe(ne,"room-picker",s("Pièce","Room"),[[-1,X],...q.map((pe,we)=>[we,pe.name])],w,pe=>{w=Number(pe)});let ae=v??W.day,re=q[w];if(re)Oe(ne,"name",s("Semaine","Week"));else{let pe=u("div","days",ne);c.forEach((we,Y)=>{let ue=vt(pe,"","day"+Y,we,()=>{v=Y,oe()});M(ue,we.slice(0,3)),ue.setAttribute("aria-pressed",String(ae===Y))})}let ge=u("div","row program headings",T);Oe(ge,"",re?s("Jour","Day"):c[ae]),ge.append(R.axis),R.update(re||ae===W.day?W.time:null);function xe(pe,we){let Y=vt(T,"row program","line"+we,pe.name+" · "+c[we],()=>J(pe,we));Y.dataset.key+="-"+pe.item.entity,Y.disabled=!pt(B(pe.item.schedule_entity)),Y.setAttribute("aria-haspopup","dialog"),re?Oe(Y,"name",c[we]):O(Y,pe),V(Y,pe,we,W,$),Y.disabled||Y.append(G("mdi:chevron-right"))}re?c.forEach((pe,we)=>xe(re,we)):q.forEach(pe=>xe(pe,ae))}function le(q,W){let $=Fn.map(ae=>[ae,g(ae)]);fe(T,"profile-picker",s("Profil","Profile"),$,_,ae=>{_=ae});let ne=u("div","row matrix headings",T);Oe(ne,"",s("Pièce","Room"));let X=ae=>"number"+(ae===_?"":" other");for(let ae of Fn){let re=u("span",X(ae),ne);re.dataset.tone=ae,Oe(re,"profile-label",g(ae)).prepend(G("mdi:"+qt[ae]))}q.forEach((ae,re)=>{let ge=vt(T,"row matrix","profiles"+re,null,()=>J(ae,W.day,!0));ge.disabled=Q()||!ae.hasProfiles,ge.disabled||ge.setAttribute("aria-haspopup","dialog"),O(ge,ae);for(let xe of Fn){let pe=ae.value(xe),we=Oe(ge,X(xe),xe==="avance_h"&&pe!=null?d(pe)+" h":h(pe));Number.isFinite(pe)&&(we.dataset.tone=xe),we.setAttribute("aria-label",g(xe)+" "+we.textContent)}ge.disabled||ge.append(G("mdi:chevron-right"))})}function oe(){let q=e.activeElement?.dataset.key,W=Ot(o),$=t.items.map(ie);typeof i.themes?.darkMode=="boolean"&&(j.style.colorScheme=i.themes.darkMode?"dark":"light"),M(I,t.name||s("Chauffage","Heating"));let ne=$.filter(re=>re.heating).length;M(D,$.length?s(`${ne} pièce${ne>1?"s":""} en chauffe sur ${$.length}`,`${ne} of ${$.length} ${$.length===1?"room":"rooms"} heating`):"");let X=b===1&&$[w]?[$[w]]:$;if(F.hidden=A||b>=2||!X.some(re=>!re.week&&pt(B(re.item.schedule_entity))),te.forEach((re,ge)=>re.setAttribute("aria-pressed",String(b===ge))),b===3&&$.length){f||(T.replaceChildren(),f=Br(T,x,{t:s,unit:l,zone:o,format:d,identity:O,button:vt,add:Oe})),f.update(i,$);return}if(f?.dispose(),f=void 0,T.replaceChildren(),!$.length)return M(u("div","empty",T),s("Ajoutez une pièce dans Contenu.","Add a room under Content."));let ae=new Set;if([se,ce,le][b]($,W,ae),ae.size){let re=u("div",b?"legend":"legend today",T);for(let ge of Object.keys(ta))if(ae.has(ge)){let xe=u("span","",re);u("span","dot",xe).dataset.tone=ge,Oe(xe,"",g(ge))}}q&&!e.activeElement&&Array.from(T.querySelectorAll("[data-key]")).find(re=>re.dataset.key===q)?.focus({preventScroll:!0})}async function ve(q=!1){let W=++C,$=[...new Set(t.items.map(X=>X.schedule_entity).filter(X=>pt(B(X))&&(!q||!z.has(X))))];if(A=$.length>0,!A&&!q&&z.clear(),oe(),!A)return;let ne=await Lr(i,$);p||W!==C||(z=q?new Map([...z,...ne]):ne,A=!1,oe())}function Le(){p||(document.hidden||oe(),L=setTimeout(Le,6e4-Date.now()%6e4+25))}function E(){document.hidden||(f?.reload(),ve())}return document.addEventListener("visibilitychange",E),ve(),L=setTimeout(Le,6e4-Date.now()%6e4+25),{rawConfig:n,lang:r,zone:o,unit:l,user:i.user,locale:i.locale,update(q,W){let $=W.items.some((ne,X)=>ne.schedule_entity!==t.items[X]?.schedule_entity||ne.schedule_entity&&B(ne.schedule_entity)!==q.states?.[ne.schedule_entity]);i=q,t=W,S?.update(i),$?ve():oe()},dispose(){p=!0,f?.dispose(),R.dispose(),S?.close(),clearTimeout(L),document.removeEventListener("visibilitychange",E)}}}function Hr(e,t,n,i=t){let a=Bn.get(e);!a||a.rawConfig!==i||a.lang!==Vr(n)||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin||a.locale?.number_format!==n.locale?.number_format?(a?.dispose(),Bn.set(e,Fl(e,t,i,n))):a.update(n,t)}function Kr(e){Bn.get(e)?.dispose(),Bn.delete(e)}var Ur=Pt+`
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
`;var Vn=new WeakMap,Ol=1,Il=2,$l=4,Wl=8,Dl=new Set(["unavailable","unknown"]),na={open_cover:{direction:"opening",state:"open",end:100,feature:Ol},close_cover:{direction:"closing",state:"closed",end:0,feature:Il}};function Rl(e){let t=e?.state??"unavailable",n=!!e&&!Dl.has(t),i=e?.attributes,a=Z(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,s=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:s,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(s&$l)}}function ia(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var Bl={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function Vl(e){let t=u("div","illustrated-cover",e),n=u("div","window-frame",t),i=u("div","window-glass",n);i.setAttribute("aria-hidden","true"),u("span","window-bar",i),u("span","window-slats",i);let a=u("div","scale window-scale",n),r=u("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(s,o,l){r.min=String(s),r.max=String(o),r.step=String(l)},paint(s,o,l){l||(r.value=String(s)),r.setAttribute("aria-valuetext",o)}}}function Hl(e,t,n){let i=e.host,a=t.entity,r=Ce(n),s=u("style");s.textContent=Ur;let o=u("ha-card","cover");e.replaceChildren(s,o);let l=u("div","heading-row",o),c=u("button","heading",l),d=u("span","icon-box",c),h=G("mdi:window-shutter");u("span","icon",d).append(h);let g=En(l,d,i,t.mode_badge?.tap_action),m=u("span","words",c),x=u("span","name",m),f=u("span","subtitle",m),b=t.variant==="illustrated"?Vl(o):null;o.toggleAttribute("data-illustrated",!!b);let v=u("div","controls",o),w=u("button","step",v);w.append(G("mdi:chevron-down"));let _=u("button","position",v),S=u("span","setpoint",_),z=u("span","reading",S),C=u("span","unit",S),A=G("mdi:stop");A.classList.add("stop"),_.append(A);let p=u("button","step",v);p.append(G("mdi:chevron-up"));let L=b??Ye(o),{scale:y,input:j}=L;L.setBounds(0,100,1);let k,N,P,I,D,me,te;function F(){let ie=te??D?.position??N.position,J=ie!=null?`${ie} %`:Bl[N.state]?.[P?0:1]??"—";if(M(z,ie??J),M(C,ie==null?"":"%"),S.toggleAttribute("data-text",ie==null),o.toggleAttribute("data-open",ie>0||N.moving||N.state==="open"),o.toggleAttribute("data-moving",N.moving),o.toggleAttribute("data-ruler",N.positionControl),b){let K=ie??(N.state==="open"?100:N.state==="closed"?0:null);b.frame.toggleAttribute("data-position-known",K!=null),b.frame.style.setProperty("--opening",`${K??100}%`)}p.disabled=!!D||!ia(N,na.open_cover),w.disabled=!!D||!ia(N,na.close_cover);let O=N.moving&&!!(N.features&Wl);A.hidden=!O,_.disabled=!O||D?.service==="stop_cover",_.setAttribute("aria-label",O?`${P?"Arrêter":"Stop"} · ${J}`:J),y.hidden=!N.positionControl,j.disabled=y.hidden||!!D,y.hidden||L.paint(ie,J,te!=null)}function T(){clearTimeout(me),D=void 0}function R(ie,J,O){te=void 0,Se(k,i,a,{action:"perform-action",perform_action:`cover.${ie}`,target:{entity_id:a},...O==null?{}:{data:{position:O}}},J)!==!1&&(T(),D={service:ie,position:O,before:N},me=setTimeout(()=>{T(),F()},5e3)),F()}function B(ie,J){let O=na[ie];D||!ia(N,O)||(N.features&O.feature?R(ie,J):R("set_cover_position",J,O.end))}w.addEventListener("click",()=>B("close_cover",w)),p.addEventListener("click",()=>B("open_cover",p)),_.addEventListener("click",()=>{_.disabled||R("stop_cover",_)}),j.addEventListener("input",()=>{j.disabled||!Number.isInteger(j.valueAsNumber)||(te=j.valueAsNumber,F())}),j.addEventListener("change",()=>{let ie=j.valueAsNumber;!j.disabled&&Number.isInteger(ie)&&ie>=0&&ie<=100&&(ie!==N.position||N.moving)?R("set_cover_position",j,ie):H()});function H(){te=void 0,F()}j.addEventListener("blur",H),j.addEventListener("pointercancel",H);function Q(ie,J){k=ie;let O=k.states?.[a];if(N=Rl(O),N.positionControl||(te=void 0),D){let{service:V,before:se}=D;(!N.available||N.features!==se.features||N.state!==se.state||V!=="stop_cover"&&N.position!==se.position)&&T()}P=(k.locale?.language||k.language||"").startsWith("fr");let K=String(J.name||O?.attributes?.friendly_name||a||(P?"Volet":"Cover"));M(x,K),M(f,J.subtitle),f.hidden=!J.subtitle,c.disabled=!a,c.setAttribute("aria-label",[K,J.subtitle].filter(Boolean).join(" · ")),ye(c,k,i,a,{...J,tap_action:J.tap_action??{action:"more-info"}}),j.setAttribute("aria-label",`Position · ${K}`),w.setAttribute("aria-label",P?"Fermer":"Close"),p.setAttribute("aria-label",P?"Ouvrir":"Open"),typeof k.themes?.darkMode=="boolean"&&(o.style.colorScheme=k.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",he(J.color,"")),h.style.color=he(J.icon_color,""),h.icon=J.icon||O?.attributes?.icon||(N.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),g(k,J,P),I?.remove(),I=Ee(k,J,r),I&&d.append(I),Fe(o,k,J,r),F()}return{rawConfig:n,variant:t.variant,card:o,update:Q,dispose:T}}function Jr(e,t,n,i=t){let a=Vn.get(e);(!a||a.rawConfig!==i||a.variant!==t.variant||a.card.parentNode!==e)&&(a?.dispose(),a=Hl(e,t,i),Vn.set(e,a)),a.update(n,t)}function Gr(e){Vn.get(e)?.dispose(),Vn.delete(e)}var Xr=Pt+`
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
`;var Kn=new WeakMap,ra={action:"more-info"},Kl={tap_action:{action:"toggle"},hold_action:ra},Yr=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],Hn=e=>!!e&&!["unknown","unavailable"].includes(e.state),aa=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function Zr(e){let t=u("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,s)=>{t.disabled=!Hn(r),t.setAttribute("aria-label",s),t.setAttribute("aria-checked",String(r?.state==="on")),ye(t,n,i,a,Kl)}}function Ul(e,t,n){let i=u("section","light",e),a=u("div","device-row",i),r=u("button","heading",a),s=G("mdi:lightbulb-outline");u("span","icon",r).append(s);let o=u("span","name",r),l=u("div","palette",a),c=Zr(a);l.setAttribute("role","group");let d,h,g=aa(Yr[2][2]);function m(b,v){!Hn(h)||!_t(h)||Se(d,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:b}},v)}let x=Yr.map(([b,v,w])=>{let _=u("button","swatch",l),S=aa(w);return _.style.setProperty("--swatch",S),_.addEventListener("click",()=>m(w,_)),{button:_,hex:S,fr:b,en:v}}),f=u("input","color-picker",u("label","swatch custom-color",l));return f.type="color",f.value=g,f.addEventListener("change",()=>{let b=f.value.slice(1).match(/../g).map(v=>Number.parseInt(v,16));m(b,f),f.value=g}),(b,v)=>{d=b;let w=h;h=d.states?.[n];let _=v?"Lumière":"Light",S=kt(h),z=S&&aa(S);h!==w&&z&&(g=z,f.value=z);let C=h?.state==="on";i.style.setProperty("--tone",C?z||"var(--yellow-color,#d89a43)":"var(--quiet)"),s.icon=C?"mdi:lightbulb-on":"mdi:lightbulb-outline",M(o,_),ye(r,d,t,n,{tap_action:ra}),c(d,t,n,h,_),l.hidden=!_t(h),l.setAttribute("aria-label",v?"Couleurs de la lumière":"Light colors");for(let{button:A,hex:p,fr:L,en:y}of x)A.disabled=!Hn(h),A.setAttribute("aria-label",v?L:y),A.setAttribute("aria-pressed",String(z===p));f.disabled=!Hn(h),f.setAttribute("aria-label",v?"Choisir une autre couleur":"Choose another color")}}function Jl(e,t){let n=e.host,i=t.entity,a=Ce(t),r=u("style");r.textContent=Xr;let s=u("ha-card","humidifier");e.replaceChildren(r,s);let o=u("div","device-row",s),l=u("button","heading",o),c=u("span","icon-box",l),d=G("mdi:air-humidifier");u("span","icon",c).append(d);let h=u("span","name",l),g=Zr(o),m=u("output","setpoint",s),x=u("span","",m);M(u("span","unit",m),"%");let f=Ye(s),{scale:b,input:v}=f,w=u("div","bounds",s);w.setAttribute("aria-hidden","true");let _=u("span","",w),S=u("span","",w),z=t.light_entity&&Ul(s,n,t.light_entity),C,A,p,L,y,j,k,N=te=>`${j(te)} %`;function P(){let te=p??L??A?.value;m.hidden=te==null,te!=null&&M(x,j(te));let F=!!A&&A.min<A.max;b.hidden=w.hidden=!F,v.disabled=!F||L!=null,F&&(M(_,N(A.min)),M(S,N(A.max)),f.paint(te,N(te),p!=null))}function I(){clearTimeout(y),L=void 0}v.addEventListener("input",()=>{v.disabled||!Number.isFinite(v.valueAsNumber)||(p=v.valueAsNumber,P())}),v.addEventListener("change",()=>{let te=v.valueAsNumber;p=void 0,!v.disabled&&Number.isFinite(te)&&te!==A.value&&te>=A.min&&te<=A.max&&Se(C,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:te}},v)!==!1&&(L=te,y=setTimeout(()=>{I(),P()},5e3)),P()});let D=()=>{p=void 0,P()};v.addEventListener("blur",D),v.addEventListener("pointercancel",D);function me(te){C=te;let F=C.states?.[i],R=(C.locale?.language||C.language||"en").startsWith("fr");j=Ie(C,2).format;let B=t.name||F?.attributes?.friendly_name||i||(R?"Humidificateur":"Humidifier");M(h,B),l.disabled=!i,ye(l,C,n,i,{...t,tap_action:t.tap_action??ra}),g(C,n,i,F,B);let H=R?"Consigne d’humidité":"Target humidity";m.setAttribute("aria-label",H),v.setAttribute("aria-label",H),d.icon=t.icon||F?.attributes?.icon||(F?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),s.toggleAttribute("data-on",F?.state==="on"),typeof C.themes?.darkMode=="boolean"&&(s.style.colorScheme=C.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",he(t.color,"")),d.style.color=he(t.icon_color,"");let Q=A;A=Pi(F),!A||Q?.min!==A.min||Q?.max!==A.max||Q?.step!==A.step?(p=void 0,I(),A&&f.setBounds(A.min,A.max,A.step)):Q.value!==A.value&&I(),z?.(C,R),k?.remove(),k=Ee(C,t,a),k&&c.append(k),Fe(s,C,t,a),P()}return{config:t,card:s,update:me,dispose:I}}function Qr(e,t,n){let i=Kn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Jl(e,t),Kn.set(e,i)),i.update(n)}function eo(e){Kn.get(e)?.dispose(),Kn.delete(e)}var Bt=`
:host { display:block; min-width:0 }
* { box-sizing:border-box }
:host([hidden]),[hidden] { display:none !important }
ha-card {
  --surface:${U.background};
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --reading-section-gap:9px;
  display:grid; gap:var(--reading-section-gap); min-width:0; padding:13px;
  color:var(--ink); background:var(--surface);
  border:${U.border};
  border-radius:${U.radius};
  box-shadow:${U.shadow};
  font-family:${U.fontFamily};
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
`;function Vt(e,t,n){if(!t.length)return[];let i=u("div","reading-sections",e);return t.map(a=>{let r=u(a.collapsible?"details":"section","reading-section",i),s=a.layout==="tile"&&!a.collapsible&&!!a.name;r.classList.toggle("section-tile",s),r.classList.toggle("section-inline",a.layout==="inline");let o=u(a.collapsible?"summary":"h3","section-title",r),l=u("span","section-caption",o);if(a.icon){let g=u("span","section-icon",l);g.append(G(a.icon)),r.style.setProperty("--section-tone",he(a.color,"var(--quiet)")),r.classList.add("with-icon"),s&&r.prepend(g)}let c=u("span",null,l);a.collapsible?(o.classList.add("section-summary"),o.append(G("mdi:chevron-right"))):o.hidden=!a.name;let d=u("div","section-items",r),h=a.items.map(g=>{let m=u(g.tap_action||g.entity&&n?"button":"div","section-reading",d),x=u("span","reading-dot",m);x.setAttribute("aria-hidden","true");let f=u("span","reading-name",m),b=u("span","reading-state",m);return g.tap_action&&!g.entity&&(m.classList.add("reading-action"),m.append(G("mdi:chevron-right"))),{row:m,dot:x,name:f,value:b}});return{title:c,rows:h,defaultAction:n,tile:s}})}function Gl(e,t){if(t.state!=null)return t.state;if(!t.entity)return"";let n=e.states[t.entity],i=t.attribute?n?.attributes[t.attribute]:n?.state;if(i==null||["unknown","unavailable"].includes(i))return"—";let a=Pe(e,t.entity,t.attribute);return!a.numeric||t.unit==null?a.text:[a.value,t.unit].filter(Boolean).join(" ")}function Ht(e,t,n,i){e.forEach(({title:a,rows:r,defaultAction:s,tile:o},l)=>{let c=t.sections[l];M(a,c.name),r.forEach(({row:d,dot:h,name:g,value:m},x)=>{let f=c.items[x],b=n.states[f.entity],v=f.name??(f.state==null?b?.attributes.friendly_name??f.entity:""),w=Gl(n,f);M(g,v),g.hidden=o||!v,M(m,w),m.hidden=w==null||w==="",o&&d.localName==="button"&&d.setAttribute("aria-label",[v||c.name,w].filter(Boolean).join(" · ")),h.hidden=!f.color,f.color&&d.style.setProperty("--reading-tone",he(f.color,"var(--quiet)")),f.tap_action?ye(d,n,i,f.entity,f):f.entity&&s&&ye(d,n,i,f.entity,{...f,tap_action:s})})})}var to=Bt+`
.printer {
  --surface:${U.background};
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
  color:var(--ink); font-family:${U.fontFamily}; font-variant-numeric:tabular-nums; line-height:1.35;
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
  aspect-ratio:16 / 9; border-radius:${U.radius}; background:var(--control);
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
  display:grid; min-width:0; border:${U.border}; border-radius:${U.radius};
  background:var(--surface); box-shadow:${U.shadow}; font-size:var(--signature-caption-font-size,12px);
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
`;function Ze(e,t,n){let i=document.createElementNS("http://www.w3.org/2000/svg",t);for(let[a,r]of Object.entries(n))i.setAttribute(a,r);return e.append(i),i}function no(e,t){let n=Ze(e,"svg",{class:"reel",viewBox:"0 0 100 100","aria-hidden":!0,focusable:!1}),i=Ze(n,"defs",{});function a(w,_,S=!1){let z="ams-"+t+"-"+w,C=Ze(i,"linearGradient",{id:z,x2:S?0:1,y2:S?1:0});for(let[A,p,L=1]of _)Ze(C,"stop",{offset:A,"stop-color":p,"stop-opacity":L});return"url(#"+z+")"}let r=a("rim",[[0,"#9398a3"],[.22,"#f8f9fc"],[.6,"#e1e3e9"],[1,"#a5a9b5"]]),s=a("face",[[0,"#fafbff"],[.48,"#d7dae3"],[1,"#b8bdca"]],!0),o=a("shade",[[0,"#0a0c1a",.35],[.13,"white",.08],[.26,"white",.38],[.41,"white",0],[.74,"#121426",.1],[1,"#111324",.48]],!0),l=Ze(i,"pattern",{id:"ams-turns-"+t,width:2.7,height:100,patternUnits:"userSpaceOnUse"});Ze(l,"path",{d:"M1 0V100",stroke:"white","stroke-opacity":.32,"stroke-width":.7}),Ze(l,"path",{d:"M2 0V100",stroke:"black","stroke-opacity":.12,"stroke-width":.6});let c=Ze(n,"g",{transform:"rotate(6 50 50)"}),d=(w,_,S,z)=>Ze(c,"ellipse",{cx:w,cy:49,rx:_,ry:S,fill:z});d(25,17,42,r),d(28,16,41,s);let h=14,g=38,m=w=>`M29 ${49-w}H72V${49+w}H29A${w*.38} ${w} 0 0 1 29 ${49-w}Z`;Ze(c,"path",{d:m(h),fill:r});let x=Ze(c,"g",{class:"winding"}),f=["currentColor","url(#ams-turns-"+t+")",o].map(w=>Ze(x,"path",{fill:w}));Ze(c,"path",{class:"unknown-winding",d:"M36 35V63H53V35Z",fill:"currentColor"}),d(71,18,42,r),d(75,17,41,s);for(let w of[29,33,37]){let _=d(75,w*.395,w,"none");_.setAttribute("stroke","#9096a8"),_.setAttribute("stroke-width","1.2"),_.setAttribute("stroke-dasharray","1.3 2.8"),_.setAttribute("opacity",".55")}d(75,8.5,20,r),d(75.5,7.2,17.5,"#737986"),d(77,5.7,16,o);let b,v;return({percent:w,color:_})=>{if(_!==v&&(n.style.color=_||"var(--quiet)",v=_),w!==b&&(b=w,x.setAttribute("visibility",w>0?"visible":"hidden"),w>0)){let S=Math.sqrt(h**2+(g**2-h**2)*w/100),z=m(S);for(let C of f)C.setAttribute("d",z)}}}var oa=new WeakMap,io=new WeakMap,Xl=new Set(["pause","resume","stop"]),ao=Object.freeze({}),co=new Set(["unknown","unavailable","offline"]),ro={running:["Impression","Printing"],pause:["En pause","Paused"],prepare:["Préparation","Preparing"],slicing:["Tranchage","Slicing"],init:["Initialisation","Starting"],idle:["Au repos","Idle"],finish:["Terminée","Complete"],failed:["Échec","Failed"],canceled:["Arrêtée","Stopped"],offline:["Hors ligne","Offline"],unavailable:["Indisponible","Unavailable"],unknown:["Inconnu","Unknown"]},sa={printing:"running",paused:"pause",preparing:"prepare",completed:"finish",finished:"finish",cancelled:"canceled",stopped:"canceled",error:"failed"},Yl=[["nozzle_entity","Buse","Nozzle","nozzle_target_entity","mdi:printer-3d-nozzle-outline"],["bed_entity","Plateau","Bed","bed_target_entity","mdi:radiator"],["chamber_entity","Enceinte","Chamber","chamber_target_entity","mdi:cube-outline"]],Zl=[["finish","Fin","Finished"],["duration","Durée","Duration"],["weight","Filament prévu","Planned filament"]],la=new Set(["running","prepare","slicing","init","pause"]),oo=/^(?:unknown|unavailable|empty|none|\?)$/i,Ql={s:1/60,min:1,h:60,d:1440},Un={action:"more-info"},ec={tap_action:Un},tc={action:"toggle"},Kt=e=>!!e&&!co.has(e.state),rn=e=>!!e&&e!=="none"&&e.action!=="none";function Je(e,t=""){return u("button",("entity-info "+t).trim(),e)}function on(e,t){let n=e?.[t];if(n?.platform!=="bambu_lab"||!n.device_id)return ao;let i=io.get(e);if(!i){i=new Map;for(let[a,r]of Object.entries(e)){let{device_id:s,platform:o,translation_key:l}=r;if(!s||o!=="bambu_lab")continue;let c=a.startsWith("button.")&&Xl.has(l),d=a.startsWith("image.")&&l==="cover_image";!c&&!d||(i.has(s)||i.set(s,{}),i.get(s)[l]??=a)}io.set(e,i)}return i.get(n.device_id)??ao}function ca(e,t){let n=Z(e?.state),i=Ql[e?.attributes?.unit_of_measurement??"min"];return n===null||n<0||!Number.isFinite(i)?null:uo(Math.round(n*i),t)}function uo(e,t){let n=Math.floor(e/60),i=new Intl.NumberFormat(t),a=e%60;return[n&&i.format(n)+" h",(a||!n)&&i.format(a)+" min"].filter(Boolean).join(" ")}function po(e,t,n){let i=e?.state;if(/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(i))return i;let a=Date.parse(i);if(!Number.isFinite(a))return null;let r=t.locale?.time_zone==="local"?void 0:t.config?.time_zone,s=t.locale?.time_format,o=s==="12"?!0:s==="24"?!1:void 0;return new Intl.DateTimeFormat(n,{hour:o===!1?"2-digit":"numeric",minute:"2-digit",timeZone:r,hour12:o}).format(a)}function so(e){let t=e?.state;return/^\d{4}-\d{2}-\d{2}[T ]/.test(t)?Date.parse(t):NaN}function nc(e){let t=String(e??"").trim(),n=t.split(/_\d+(?:[.,]\d+)?-\d+(?:[.,]\d+)?mm_/i);if(n.length!==2)return t;let[i,a]=n.map(s=>s.replaceAll("_"," ").trim()),r=a.split(" ")[0];return r&&i.toLowerCase().startsWith(r.toLowerCase()+" ")?a.replace(" - "," · "):t}function ic(e){let t=e?.attributes;if(!Kt(e))return{kind:"unavailable"};if(t?.empty===!0||e.state.toLowerCase()==="empty")return{kind:"empty"};let n=t?.color,i=/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(n)&&!(n.length===9&&n.endsWith("00"))?n.slice(0,7):null,a=[t?.name,e.state,t?.type].find(g=>typeof g=="string"&&g.trim()&&!oo.test(g.trim()))?.trim()??"?",r=typeof t?.color_name=="string"?t.color_name.trim():"",s=t?.unknown===!0?"?":r&&!oo.test(r)&&!a.toLowerCase().includes(r.toLowerCase())?a+" · "+r:a,o=Z(t?.remain),l=t?.remain_enabled!==!1&&o!==null&&o>=0&&o<=100?o:null,c=Z(t?.remaining_weight_g),d=Z(t?.tray_weight),h=c!==null&&c>=0?c:l!==null&&d>0?d*(l/100):null;return{kind:"spool",material:s,color:i,active:t?.active===!0,percent:l,weight:h}}function ac(e){let t=u("span","device-icon",e),n=G("mdi:printer-3d");t.append(n);let i=Je(t,"model-preview"),a=u("img","",i);a.alt="",a.decoding="async",a.referrerPolicy="no-referrer";let r;function s(o){i.hidden=!o,n.hidden=o}return s(!1),a.addEventListener("load",()=>s(!!r)),a.addEventListener("error",()=>s(!1)),{icon:n,update(o,l,c,d){let h=Kt(o)?gt(o.attributes?.entity_picture):null,g=h?new URL(h):null;g?.origin===location.origin&&g.pathname.startsWith("/api/image_proxy/")&&g.searchParams.set("state",o.state);let m=g?.href;r!==m&&(r=m,s(!1),r?a.src=r:a.removeAttribute("src"));let x=c?"Agrandir l’image du modèle":"Enlarge model image";i.title!==x&&(i.title=x,i.setAttribute("aria-label",x)),d(i,l)}}}function rc(e,t,n){let i=u("div","camera-frame",t),a=u("button","camera",i),r=u("img","",a);r.alt="",r.decoding="async",r.referrerPolicy="no-referrer";let s=u("span","camera-empty",a);s.append(G("mdi:video-off-outline"));let o=u("span","",s),l=u("div","camera-tools",i),c=u("span","camera-zoom",l);c.setAttribute("aria-hidden","true"),c.append(G("mdi:arrow-expand"));let d=u("span","",c),h,g,m,x,f=!1,b=!1;function v(){M(o,!h||f?x?"Caméra indisponible":"Camera unavailable":x?"Chargement de la caméra…":"Loading camera…")}function w(){if(!h||!b||document.visibilityState==="hidden")return;let z=new URL(h);z.pathname.startsWith("/api/camera_proxy/")&&z.origin===location.origin&&z.searchParams.set("_",Date.now()),r.src=z.href}function _(){clearInterval(g),g=void 0}function S(){_(),w(),b&&h&&n.startsWith("camera.")&&(g=setInterval(w,1e4))}return r.addEventListener("load",()=>{r.hidden=!1,s.hidden=!0}),r.addEventListener("error",()=>{f=!0,r.hidden=!0,s.hidden=!1,v()}),r.hidden=!0,{tools:l,connect(){m||b||(globalThis.IntersectionObserver?(m=new IntersectionObserver(([z])=>{!m||b===z.isIntersecting||(b=z.isIntersecting,S())}),m.observe(a)):(b=!0,S()))},disconnect(){m?.disconnect(),m=void 0,b=!1,_()},update(z,C){x=C;let A=z.states?.[n],p=Kt(A)?gt(A.attributes?.entity_picture):null;h!==p&&(h=p,f=!1,h||(r.removeAttribute("src"),r.hidden=!0,s.hidden=!1),S()),a.disabled=!A;let L=x?"Agrandir la caméra":"Enlarge camera";a.setAttribute("aria-label",L),M(d,x?"Agrandir":"Enlarge"),v(),ye(a,z,e,n,{tap_action:Un})}}}function oc(e,t,n){let i=u(n?"ha-card":"section","ams",e),a=u("header","ams-header",i);u("h3","",a).append(G(n?"mdi:record-circle-outline":"mdi:printer-3d-nozzle-outline"),"AMS");let s=Je(a,"humidity");n&&s.append(G("mdi:water-outline"));let o=u("span","",s),l=u("ul","spools",i);n&&l.style.setProperty("--trays",Math.min(4,t.length));let c=t.map((d,h)=>{let g=u("li","spool",l),m=Je(g,"spool-info"),x=u("span","spool-heading",m),f=n?null:u("span","swatch",x);f?.setAttribute("aria-hidden","true"),M(u("span","slot",x),`A${h+1}`);let b=n?no(x,h):null,v=u("strong","material",x),w=n?u("span","color-name",x):null,_=u("span","spool-amounts",m),S=u("strong","spool-percent",_),z=u("span","spool-weight",_);return{id:d,row:g,button:m,swatch:f,paintSpool:b,material:v,colorName:w,amounts:_,percent:S,weight:z}});return{humidity:s,humidityText:o,rows:c}}function lo(e,t,n,i,a,r=!1){let s=u("div",r?"layer":"temperature",e),o=Je(s,"label");o.tabIndex=-1;let l=u("div","measure-value",s),c=t?Je(l,"measured"):u("span","measured",l),d=u("span","",c),h=u("small","",c),g=n?Je(l,r?"total":"target"):null,m=g?u("small","",g):null;return{group:s,id:t,targetId:n,fr:i,en:a,layer:r,label:o,measured:c,main:d,unit:h,target:g,targetValue:m}}function sc(e,t){let n=t.variant==="combined",i=u("style");i.textContent=to;let a=u("div",n?"printer combined":"printer");e.replaceChildren(i,a);let r=u("ha-card","printer-header",a),s=u("header","device",r),o=u("h2","",s),l=u("span","",o),c=n?u("span","print-badge",o):null,d=Je(c??o,"status");d.setAttribute("aria-live","polite");let h=Je(s,"job"),g=ac(r),m=n?u("progress","progress",r):null;m&&(m.max=100);let x=u("div","summary-values",r),f=Je(c??x,"completion"),b=u("span","label",f),v=u("strong","",f),w=u("span","",v);M(u("small","",v)," %");let _=u("div","schedule",x),S=Je(_,"remaining"),z=u("span","label",S),C=u("strong","",S),A=Je(_,"eta"),p=n?u("span","label",A):null,L=n?u("strong","",A):A,y=t.layer_entity||t.total_layers_entity?lo(x,t.layer_entity,t.total_layers_entity,"Couche","Layer",!0):null,j=u("div","timings",r),k=Je(j,"stage"),N=Je(j,"elapsed"),P=u("div","print-result",n?x:r),I=Zl.map(([J,O,K])=>{let V=Je(P);return{key:J,fr:O,en:K,row:V,label:u("span","label",V),value:u("strong","result-value",V)}}),D=n?u("ha-card","camera-panel",a):a,me=t.camera_entity?rc(e.host,D,t.camera_entity):null,te=u(n?"div":"ha-card","temperatures",D),F=n?null:u("h3","",te),T=u("div","measures",te),R=Yl.filter(([J])=>t[J]).map(([J,O,K,V,se])=>{let fe=lo(T,t[J],t[V],O,K);if(n){let ce=u("span","temperature-heading");ce.append(G(se),fe.label),fe.group.prepend(ce)}return fe});te.hidden=!R.length,n&&(D.hidden=!me&&te.hidden),y&&R.push(y);let B=t.ams_humidity_entity||t.ams_tray_entities?.length?oc(a,t.ams_tray_entities??[],n):null,H=u("footer","controls",a),Q=[["pause","mdi:pause","Pause","Pause"],["stop","mdi:stop","Arrêter","Stop"],["light","mdi:lightbulb-outline","Lumière","Light"]].map(([J,O,K,V])=>{let se=J==="light"&&me,fe=u("button",`command ${J}`,se?me.tools:H),ce=G(O);return fe.append(ce),{key:J,button:fe,icon:ce,label:u("span","",fe),fr:K,en:V}}),ie=t.sections?.length?Vt(u("ha-card","",a),t.sections,Un):[];return{config:t,card:a,modelPreview:g,name:l,job:h,status:d,camera:me,sections:ie,values:x,completion:f,progressLabel:b,percentage:w,remaining:S,combined:n,bar:m,etaLabel:p,etaValue:L,remainingLabel:z,time:C,schedule:_,timings:j,eta:A,elapsed:N,stage:k,result:P,resultRows:I,readingsTitle:F,layer:y,rows:R,ams:B,controls:H,actions:Q}}function lc(e,t,n){let i=t.states?.[e.end_time_entity],a=so(i),r=so(t.states?.[e.start_time_entity]),s=a<=Date.now(),o=Number.isFinite(a)&&!s?null:po(i,t,n),l=s&&a>=r?Math.round((a-r)/6e4):null,c=ca(t.states?.[e.elapsed_time_entity],n);return{finish:[o,e.end_time_entity],duration:[c??(l===null?null:uo(l,n)),c===null?e.start_time_entity:e.elapsed_time_entity]}}function cc(e,t,n,i,a,r,s,o){if(r!=="finish"&&!(e.combined&&s)){e.result.hidden=!0;return}let l=Pe(n,t.filament_weight_entity),c=r==="finish"?lc(t,n,i):{};c.weight=[l.numeric?l.text:null,t.filament_weight_entity];for(let{key:d,fr:h,en:g,row:m,label:x,value:f}of e.resultRows){let[b,v]=c[d]??[null];m.hidden=b===null,M(x,a?h:g),M(f,b),o(m,v)}e.result.hidden=e.resultRows.every(({row:d})=>d.hidden)}function dc(e,t,n,i,a,r,s){let o=!t.entity||r!=="idle"&&!co.has(r),l=z=>n.states?.[t[z]],c=Z(l("progress_entity")?.state),d=c===null?null:Math.max(0,Math.min(100,c)),h=ca(l("remaining_time_entity"),i),g=po(l("end_time_entity"),n,i),m=ca(l("elapsed_time_entity"),i),x=!t.entity||la.has(r),f=l("stage_entity");cc(e,t,n,i,a,r,x,s);let b=e.combined?x:o&&e.result.hidden;e.completion.hidden=!b||d===null,e.bar&&(e.bar.hidden=e.completion.hidden,e.bar.setAttribute("aria-label",a?"Progression":"Progress"),!e.bar.hidden&&e.bar.getAttribute("value")!==String(d)&&(e.bar.value=d)),e.remaining.hidden=!b||h===null||!x,e.eta.hidden=!b||!g||!x||r==="pause",e.schedule.hidden=e.remaining.hidden&&e.eta.hidden,e.layer&&(e.layer.group.hidden=!o),e.values.hidden=(e.combined?e.result.hidden:e.completion.hidden)&&e.schedule.hidden&&(!e.layer||e.layer.group.hidden),e.elapsed.hidden=!b||m===null;let v=Kt(f)?$e(n,t.stage_entity):"",w=f?.state?.toLowerCase(),_=v===e.status.textContent||(sa[w]??w)===r;e.stage.hidden=!b||!x||!v||_,e.timings.hidden=e.elapsed.hidden&&e.stage.hidden,M(e.progressLabel,a?"Progression":"Progress"),M(e.remainingLabel,a?e.combined?"Temps restant":"Restant":"Remaining");let S="";d!==null&&(S=d===c?Pe(n,t.progress_entity).value:He(n,d,t.progress_entity)),M(e.percentage,S),M(e.time,h),e.etaLabel&&M(e.etaLabel,a?"Fin prévue":"ETA"),M(e.etaValue,e.combined?g:(a?"Fin à ":"Ends at ")+(g??"")),M(e.elapsed,(a?"Écoulé ":"Elapsed ")+(m??"")),M(e.stage,v),s(e.completion,t.progress_entity),s(e.remaining,t.remaining_time_entity),s(e.eta,t.end_time_entity),s(e.elapsed,t.elapsed_time_entity),s(e.stage,t.stage_entity)}function uc(e,t,n,i,a,r){let s=n.states?.[t.light_entity],o=r==="pause",l=on(n.entities,t.entity),c=m=>t[`${m}_action`]??(l[m]?{action:"perform-action",perform_action:"button.press",target:{entity_id:l[m]}}:void 0),d=c("pause"),h=c("resume"),g=c("stop");typeof g=="string"&&(g={action:g}),rn(g)&&g.confirmation==null&&(g={...g,confirmation:{text:a?"Arrêter cette impression ?":"Stop this print?"}});for(let{key:m,button:x,icon:f,label:b,fr:v,en:w}of e.actions){let _=m==="pause",S=m==="light",z=_&&o?"resume":m,C=_?o?h:d:S?tc:g;x.hidden=_?!rn(d)&&!rn(h):S?!t.light_entity:!rn(g);let A=r==="running"||o||!_&&r==="prepare";e.combined&&!S&&!A&&(x.hidden=!0);let p=t[`${z}_action`]==null&&l[z],L=p?n.states?.[p]?.state:void 0;if(x.disabled=S?!Kt(s):!rn(C)||!A||!!p&&(!L||L==="unavailable"),S){let y=s?.state==="on";x.setAttribute("aria-pressed",String(y)),x.setAttribute("aria-label",a?v:w),x.title=a?v:w,f.icon=y?"mdi:lightbulb-on":"mdi:lightbulb-outline"}_&&(f.icon=o?"mdi:play":"mdi:pause"),M(b,_&&o?a?"Reprendre":"Resume":a?v:w),ye(x,n,i,S?t.light_entity:t.entity,S?{tap_action:C,hold_action:Un}:{tap_action:C})}e.controls.hidden=e.actions.every(({button:m})=>m.hidden||m.parentElement!==e.controls)}function mo(e,t,n,i){let a=oa.get(e);(!a||a.config!==i)&&(a?.camera?.disconnect(),a=sc(e,i),oa.set(e,a));let r=n.locale?.language||n.language||"en",s=(n.language||r).startsWith("fr"),o=(m,x)=>{x&&ye(m,n,e.host,x,ec)},l=n.states?.[t.entity]?.state?.toLowerCase()??"unavailable",c=Object.hasOwn(sa,l)?sa[l]:l,d=n.states?.[t.job_entity];M(a.name,t.name||(s?"Imprimante 3D":"3D printer"));let h=on(n.entities,t.entity).cover_image;a.modelPreview.icon.icon=t.icon||"mdi:printer-3d",a.modelPreview.update(c==="idle"?void 0:n.states?.[h],h,s,o),a.job.hidden=!Kt(d)||c==="idle",M(a.job,a.combined?nc(d?.state):d?.state),a.combined&&(a.job.title=d?.state??""),a.card.dataset.status=c,a.status.hidden=!t.entity;let g=Object.hasOwn(ro,c)&&ro[c][s?0:1];M(a.status,a.combined&&c==="running"?s?"En cours":"Printing":g||$e(n,t.entity)),o(a.status,t.entity),o(a.job,t.job_entity),a.camera?.connect(),a.camera?.update(n,s),dc(a,t,n,r,s,c,o),a.readingsTitle&&M(a.readingsTitle,s?"Températures":"Temperatures");for(let m of a.rows){let x=a.combined&&m.layer?s?"Couches":"Layers":s?m.fr:m.en;M(m.label,x);let f=Pe(n,m.id),b=f.numeric?f.value:"—",v=!m.layer&&f.unit?" "+f.unit:"";if(M(m.main,b),M(m.unit,v),m.id&&m.measured.setAttribute("aria-label",x+" "+b+v),o(m.label,m.id??m.targetId),o(m.measured,m.id),m.target){let w=Pe(n,m.targetId),_=Z(n.states?.[m.targetId]?.state),S=!m.layer&&_===(w.unit==="°F"?32:0),z=!la.has(c)||S&&m.targetId===t.chamber_target_entity;m.target.hidden=!m.layer&&(!w.numeric||!a.combined&&z);let C=m.layer?w.value:w.text;if(a.combined&&!m.layer){S&&(C=s?"Arrêt":"Off");let A=w.numeric&&!S&&!!v&&f.unit===w.unit;m.group.toggleAttribute("data-shared-unit",A),m.group.toggleAttribute("data-long-values",A&&b.length+w.value.length>6)}if(!m.target.hidden){let A=m.layer?s?"Nombre total de couches":"Total layers":x+" · "+(s?"Cible":"Target");M(m.targetValue," / "+C),m.target.setAttribute("aria-label",A+" "+C),m.layer||(m.target.title=(s?"Cible ":"Target ")+C),o(m.target,m.targetId)}}}if(a.ams){let m=Pe(n,t.ams_humidity_entity);a.ams.humidity.hidden=!t.ams_humidity_entity||!m.numeric,M(a.ams.humidityText,(s?"Humidité ":"Humidity ")+m.text),o(a.ams.humidity,t.ams_humidity_entity);let x=Ie(n,0);for(let f of a.ams.rows){let b=ic(n.states?.[f.id]),v=b.active&&la.has(c);f.row.dataset.kind=b.kind,f.row.toggleAttribute("data-active",!!v);let w=b.kind==="empty"?s?"Vide":"Empty":b.material||"—";if(f.paintSpool){f.paintSpool(b);let[_,...S]=w.replace(/^Bambu(?: Lab)?\s+/i,"").split(" · ");M(f.material,_),M(f.colorName,S.join(" · ")),f.button.title=w,f.button.setAttribute("aria-current",v?"true":"false"),f.row.toggleAttribute("data-low",b.percent!=null&&b.percent<=5),f.row.toggleAttribute("data-unknown",b.kind==="spool"&&b.percent==null)}else f.swatch.style.setProperty("--spool",b.color??""),M(f.material,w);f.percent.hidden=b.percent==null,f.weight.hidden=b.weight==null,f.amounts.hidden=f.percent.hidden&&f.weight.hidden,f.percent.hidden||M(f.percent,x.format(b.percent)+" %"),f.weight.hidden||M(f.weight,x.format(b.weight)+" g"),o(f.button,f.id)}}uc(a,t,n,e.host,s,c),Ht(a.sections,t,n,e.host)}function ho(e){oa.get(e)?.camera?.disconnect()}var pc=Mt+Bt+`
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
`,go=new WeakMap,da=e=>e&&(e.action??e)!=="none";function fo(e,t){if(da(t))return u("button","measure-action",e)}function bo(e,t,n,i,a,r,s){e&&(e.setAttribute("aria-label",[r,s].filter(Boolean).join(" · ")),ye(e,t,n,i,{tap_action:a}))}function mc(e,t){let n=u("style");n.textContent=pc;let i=u("ha-card");i.classList.toggle("side-sections",t.sections_position==="side"&&!!t.sections?.length),e.replaceChildren(n,i);let a=u("div","heading",i),r=[t.tap_action,t.hold_action,t.double_tap_action].some(da),s=u(r?"button":"div","identity",a),o=u("span","icon",s),l=G("mdi:gauge");o.append(l);let c=u("span",null,s),d=u("span","name",c),h=u("span","subtitle",c),g=u(da(t.badge?.tap_action)?"button":"span","badge",a),m=u("div","gauge-area",i),x=u("div","gauge",m),f=fo(m,t.value_tap_action),b=u("div","face",x),{paintDial:v}=Et(b),w=u("div","reading",b),_=u("span","label",w),S=u("div","number",w),z=u("span",null,S),C=u("span","unit",S),A=u("div","bounds",x),p=u("span",null,A),L=u("span",null,A),y=u("dl","measurements",i),j=(t.information??[]).map(N=>{let P=u("div",null,y),I=u("dt","measurement-name",P),D=u("dd","measurement-value",P);return{description:I,value:u("span",null,D),unit:u("span","unit",D),action:fo(P,N.tap_action)}});y.hidden=!j.length;let k=Vt(i,t.sections??[]);return{config:t,card:i,heading:a,identity:s,icon:o,glyph:l,name:d,subtitle:h,badge:g,gauge:x,paintDial:v,label:_,value:z,unit:C,lower:p,upper:L,gaugeAction:f,measurements:j,sections:k}}function xo(e,t,n){let i=Pe(t,n.entity,n.attribute);M(e.value,i.numeric?i.value:"—");let a=i.numeric?n.unit??i.unit:"";return M(e.unit,a),a}function yo(e,t,n,i){let a=go.get(e);(!a||a.config!==i)&&(a=mc(e,i),go.set(e,a));let r=n.states[t.entity],s=r?.attributes.friendly_name??t.entity,o=(n.language||n.locale?.language||"").startsWith("fr"),l=t.name||s||(o?"Jauge":"Gauge"),c=t.label||s||l;a.card.style.setProperty("--tone",he(t.color)),a.glyph.icon=t.icon||r?.attributes.icon||"mdi:gauge",M(a.name,l),a.name.hidden=t.show_name===!1,M(a.subtitle,t.subtitle),a.subtitle.hidden=!t.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let d=Ee(n,t);d&&a.icon.append(d),a.icon.hidden=t.show_name===!1&&!d,a.identity.hidden=a.name.hidden&&a.subtitle.hidden&&a.icon.hidden,a.identity.localName==="button"&&ye(a.identity,n,e.host,t.entity,t);let h=t.badge,g=h?.name||(h?.entity?$e(n,h.entity):"");M(a.badge,g),a.badge.hidden=!g,a.heading.hidden=a.identity.hidden&&a.badge.hidden,a.badge.style.setProperty("--badge-tone",he(h?.color,"var(--quiet)")),a.badge.localName==="button"&&ye(a.badge,n,e.host,h.entity??t.entity,h);let{min:m=0,max:x=100}=t,f=t.attribute?r?.attributes[t.attribute]:r?.state,b=Z(f),v=b===null?null:Math.max(0,Math.min(1,(b-m)/(x-m)));a.paintDial(v||null),M(a.label,c);let w=xo(a,n,t),_=[a.value.textContent,w].filter(Boolean).join(" ");bo(a.gaugeAction,n,e.host,t.entity,t.value_tap_action,c,_);let S=t.unit??(t.attribute?"":r?.attributes.unit_of_measurement??""),z=Ie(n,6),C=A=>[z.format(A),S].filter(Boolean).join(" ");if(M(a.lower,C(m)),M(a.upper,C(x)),b===null)for(let A of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(A);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",m),a.gauge.setAttribute("aria-valuemax",x),a.gauge.setAttribute("aria-valuenow",Math.max(m,Math.min(x,b))),a.gauge.setAttribute("aria-valuetext",_);a.measurements.forEach((A,p)=>{let L=t.information[p],y=L.name||n.states[L.entity]?.attributes.friendly_name||L.entity;M(A.description,y);let j=xo(A,n,L),k=[A.value.textContent,j].filter(Boolean).join(" ");bo(A.action,n,e.host,L.entity,L.tap_action,y,k)}),Ht(a.sections,t,n,e.host)}var hc=Bt+`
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
`,vo=new WeakMap,wo="mdi:format-list-bulleted";function gc(e,t){let n=u("style");n.textContent=hc;let i=u("ha-card");e.replaceChildren(n,i);let a=u("header","details-heading",i);a.hidden=t.show_name===!1,i.classList.toggle("headingless-details",a.hidden);let r=u("span","details-icon",a),s=G(wo);r.append(s);let o=u("h2","details-name",a),l=Vt(i,t.sections??[]);return{config:t,card:i,icon:r,glyph:s,name:o,sections:l}}function _o(e,t,n,i){let a=vo.get(e);(!a||a.config!==i)&&(a=gc(e,i),vo.set(e,a));let r=(n.language||n.locale?.language||"").startsWith("fr");M(a.name,t.name||(r?"Détails":"Details")),a.glyph.icon=t.icon||wo,a.card.style.setProperty("--tone",he(t.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let s=Ee(n,t);s&&a.icon.append(s),Ht(a.sections,t,n,e.host)}var fc=`
:host { display:block; min-width:0; height:100% }
* { box-sizing:border-box }
ha-card {
  --radius:${U.radius};
  --square-surface:${U.background};
  display:block; position:relative; isolation:isolate; height:100%; min-height:120px;
  background:var(--square-surface); color:var(--primary-text-color);
  border:${U.border};
  border-radius:var(--radius);
  box-shadow:${U.shadow};
  font-family:${U.fontFamily};
}
ha-card.tint { background:color-mix(in srgb,var(--dp-accent) 16%,var(--square-surface)) }
button { margin:0; padding:0; border:0; font:inherit; color:inherit; background:none; cursor:pointer; text-align:start; touch-action:manipulation }
button:focus-visible { outline:2px solid var(--primary-color,#03a9f4); outline-offset:-2px }
.surface { position:absolute; inset:0; width:100%; height:100%; border-radius:max(0px,calc(var(--radius) - 1px)) }
@media (hover:hover) { .square:not(.no-hover) .surface:hover { background:color-mix(in srgb,currentColor calc(${U.hoverOpacity} * 100%),transparent) } }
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
`,ko=new WeakMap;function Ve(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function bc(e){let t=ko.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=fc;let i=Ve("ha-card","square"),a=Ve("button","surface"),r=Ve("div","body"),s=Ve("span","main-icon"),o=Ve("div","title"),l=Ve("button","value"),c=Ve("span","number"),d=Ve("span","unit");l.append(c,d);let h=Ve("button","secondary"),g=Ve("span","art");g.setAttribute("aria-hidden","true");let m=Ve("div","footer"),x=Ve("div","buttons"),f=Ve("span","alert");m.append(h,x),r.append(s,o,l,g,m),i.append(a,r,f),e.replaceChildren(n,i);let b={card:i,body:r,surface:a,icon:s,title:o,value:l,number:c,unit:d,secondary:h,art:g,buttons:x,alert:f,subViews:new Map};return ko.set(e,b),b}function xc(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function yc(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function vc(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function wc(e,t,n,i){let{buttons:a,card:r,subViews:s}=e,o=xc(n),l=o.filter(m=>Xe(i,m.visibility,m.entity)),c=new Set(l.map(m=>m.index));for(let[m,x]of s)c.has(m)||(x.element.remove(),s.delete(m));let d=null;for(let m of l){let x=s.get(m.index);if(!x){let L=Ve("button","sub"),y=Ve("span","sub-icon"),j=Ve("span","sub-label"),k=Ve("span","sub-alert");L.append(y,j,k),x={element:L,icon:y,label:j,badge:k},s.set(m.index,x)}let{element:f,icon:b,label:v,badge:w}=x;f.dataset.position=String(m.index+1),f.dataset.pinIndex=String(m.index+1),(f.previousElementSibling!==d||f.parentNode!==a)&&a.insertBefore(f,d?d.nextElementSibling:a.firstElementChild),d=f;let _=i.states?.[m.entity],S=m.type==="switch",z=m.name??_?.attributes?.friendly_name??m.entity??"",C=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&C.push(z),(m.show_state||m.attribute)&&C.push(ct(i,m.entity,m));let A=C.join(" · ");M(v,A),v.hidden=!A||S,f.setAttribute("aria-label",[z,...C.filter(L=>L!==z)].filter(Boolean).join(" · ")),f.title=f.getAttribute("aria-label"),f.classList.toggle("switch",S),S?(f.setAttribute("role","switch"),f.setAttribute("aria-checked",["on","locked","open"].includes(_?.state)?"true":"false")):(f.removeAttribute("role"),f.removeAttribute("aria-checked")),b.hidden=m.show_icon===!1||S,b.hidden||Ke(b,i,m.entity,{icon:m.icon}),Ge(f,{...m,color:m.color??n.color},i,m.entity);let p=Ee(i,n,m.entity?[m.entity]:[]);w.replaceChildren(...p?[p]:[]),ye(f,i,t.host,m.entity,vc(m))}a.toggleAttribute("hidden",l.length===0);let h=n.controls==="measure",g=yc(n,o);a.classList.toggle("measure",h),a.classList.toggle("corner",g),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",g&&l.length>0)}var zo={tap_action:{action:"more-info"}};function So(e,t,n){let i=bc(e),{card:a,surface:r,icon:s,title:o,value:l,number:c,unit:d,secondary:h,art:g,alert:m}=i,x=t.entity,f=n.states?.[x],b=t.name??f?.attributes?.friendly_name??x??"",v=Qe(n,t.secondary,x),w=v.text.trim()!=="",_=t.state==null?Pe(n,x,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},S=_.unit,z=t.illustration||t.image,C=!1;if(z){let I=Ke(g,n,x,t);C=!!I&&(I.localName==="img"||!!I.querySelector("img"))}g.toggleAttribute("hidden",!C),s.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!z),s.hidden||(Ke(s,n,x,{icon:t.icon}),Ge(s,t,n,x)),a.classList.toggle("no-icon",s.hidden),a.classList.toggle("illustrated",C),a.classList.toggle("art-centered",C&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let A=Z(t.progress_max);a.toggleAttribute("data-progress",A>0),A>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(Z(f?.state)??0)*100/A))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0);let p=t.auto_height===!0&&!C&&t.controls!=="measure",L=p&&!s.hidden&&t.icon_position==="bottom_right";a.classList.toggle("compact-header",p&&!L&&t.compact_header===!0),a.classList.toggle("icon-bottom-right",L),a.classList.toggle("value-right",t.value_alignment==="right"),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!w&&!t.auto_height&&!C&&t.controls!=="measure"),a.style.setProperty("--dp-accent",he(t.color));let y=he(t.border_color,"");a.style.boxShadow=y?"inset 0 0 0 2px "+y:"",M(o,b),o.toggleAttribute("hidden",t.show_name===!1),o.title!==b&&(o.title=b),M(c,_.value),M(d,S),l.classList.toggle("textual",L&&!_.numeric),l.toggleAttribute("hidden",t.show_state===!1||_.value==="");let j=[_.value,S].filter(Boolean).join(" ");l.title!==j&&(l.title=j);let k=[b,j].filter(Boolean).join(" · ");l.ariaLabel!==k&&(l.ariaLabel=k),l.disabled=t.card_only_action===!0,ye(l,n,e.host,x,zo),h.toggleAttribute("hidden",!w),ft(h,v.text,t.secondary_bold===!0),h.title!==v.text&&(h.title=v.text),h.toggleAttribute("disabled",!v.entity||t.card_only_action===!0),h.style.pointerEvents=v.entity?"":"none",v.entity&&ye(h,n,e.host,v.entity,zo),r.ariaLabel!==b&&(r.ariaLabel=b),ye(r,n,e.host,x,t),wc(i,e,t,n);let N=Ce(t),P=Ee(n,t,N);m.classList.toggle("on-icon",!s.hidden),m.replaceChildren(...P?[P]:[]),Fe(a,n,t,N)}var Jn=new WeakMap,et={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},Gn=new Set(["off","standby"]),Mo=new Set(["switch","light","input_boolean","fan","remote"]),Ao={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},_c=`
:host {display:block;min-width:0;-webkit-tap-highlight-color:transparent}
:host([hidden]),[hidden] {display:none!important}
* {box-sizing:border-box}
.carousel {container-type:inline-size;display:flex;align-items:center;gap:3px;height:52px;color:var(--primary-text-color);font-family:${U.fontFamily}}
.rail {display:flex;gap:7px;min-width:0;flex:1;height:52px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;scroll-snap-type:x mandatory;overscroll-behavior-inline:contain}
.rail::-webkit-scrollbar {display:none}
.activity,.empty {height:52px;min-width:0;display:flex;gap:5px;align-items:center;padding:2px 6px;border-radius:${U.radius};background:${U.background};border:${U.border};box-shadow:${U.shadow};scroll-snap-align:start}
.rail>.activity {flex:0 0 auto;width:max-content;max-width:100%}
@media (hover:hover) {
  .activity:hover {
    --activity-hover-tint:color-mix(in srgb,currentColor calc(${U.hoverOpacity}*100%),transparent);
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
.rail {border-radius:${U.radius}}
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
`;function Xn(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function mt(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function kc(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(Mo.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&mt(t,et.volume)?"volume":["tv","projector"].includes(i)&&mt(t,et.turn_on|et.turn_off)?"power":mt(t,et.play|et.pause)?"play_pause":mt(t,et.volume)?"volume":mt(t,et.turn_on|et.turn_off)?"power":"none"}function Lo(e,t,n){if(!Xn(t))return;let i=e.entity.split(".")[0],a=Gn.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(Mo.has(i)||i==="media_player"&&mt(t,et[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&mt(t,et.volume))return"media_player.volume_set";if(n==="play_pause"){let r=nn(t.state);if(mt(t,r?et.pause:et.play))return r?"media_player.media_pause":"media_player.media_play"}}}function No(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!Xn(t)||Gn.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:bn(t)}function zc(e,t,n,i,a=No(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Qe(e,t.secondary,t.entity).text;if(!Xn(n))return $e(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!Gn.has(n.state)&&r.media_title?a?r.media_title+" · "+it(a.position):r.media_title:$e(e,t.entity)}function Po(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=No(n,i,a);r?.ticking?e.stopPlayback??=xn(e.el,()=>Po(e)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null);let s=zc(t,n,i,a,null),o=r?" · "+it(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),d=" · "+it(c);e.clock.dataset.reserve!==d&&(e.clock.dataset.reserve=d)}M(e.detailLabel,s),M(e.clockValue,o);let l=[e.name.textContent,s+o].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}var ua=e=>e==null||e==="none"||e.action==="none";function Co(e,t){let{current:n,host:i}=e,a=Lo(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),Se(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function Sc(e){let t=u("article","activity"),n=u("button","main"),i=u("span","art"),a=u("span","copy"),r=u("span","name"),s=u("span","detail"),o=u("span","detail-label",s),l=u("span","detail-clock",s),c=u("span","clock-value",l);a.append(r,s),n.append(i,a);let d=u("button","command"),h=G("mdi:power");d.append(h);let g=u("label","volume"),m=u("input","level"),x=u("output","percentage");m.type="range",m.min=0,m.max=100,m.step=1,x.setAttribute("aria-hidden","true"),g.append(m,x),t.append(n,d,g);let f={el:t,host:e,main:n,art:i,name:r,detail:s,detailLabel:o,clock:l,clockValue:c,command:d,glyph:h,volume:g,input:m,output:x};d.addEventListener("click",()=>Co(f)),m.addEventListener("pointerdown",()=>{clearTimeout(f.reconcile),f.dragging=!0});for(let b of["pointerup","pointercancel","lostpointercapture","blur"])m.addEventListener(b,()=>{f.dragging=!1});return m.addEventListener("input",()=>{x.textContent=m.value+" %"}),m.addEventListener("change",()=>{Co(f,Number(m.value)),clearTimeout(f.reconcile),f.reconcile=setTimeout(()=>{!f.dragging&&f.el.isConnected&&f.serverLevel!=null&&(m.value=String(f.serverLevel),x.textContent=f.serverLevel+" %")},2e3)}),f}function Ac(e,t,n,i,a){let r=e.current?.hass,s=e.policyParent!==n||e.policyItem!==t;if(!s&&r&&r.connection===i.connection&&zt(r,i)&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(g=>r.states?.[g]===i.states?.[g])&&e.alertSensors.every(g=>r.states?.[g]===i.states?.[g]))return;let o=i.states?.[t.entity],l=kc(t,o);e.current={hass:i,item:t,entity:o,mode:l};let c=t.name??o?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,Po(e),e.main.disabled=t.tap_action!=null&&ua(t.tap_action)&&ua(t.hold_action)&&ua(t.double_tap_action),ye(e.main,i,e.host,t.entity,t),Ke(e.art,i,t.entity,t),s&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:Qt(n.alert_manager,t.alert_manager)},e.alertSensors=hn(e.policy),e.ids=Ce(t));let d=e.alertSensors.map(g=>i.states?.[g]);if(s||e.lang!==a||d.some((g,m)=>e.sources[m]!==g)){let g=Ee(i,e.policy,e.ids);e.badge?.remove(),g&&e.art.append(g),e.badge=g,e.sources=d,e.lang=a,Fe(e.el,i,e.policy,e.ids)}let h=Lo(t,o,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let g=nn(o?.state),m=Xn(o)&&!Gn.has(o.state);e.glyph.icon=l==="power"?"mdi:power":g?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!h;let x=l==="power"?a[m?5:4]:a[g?7:6];e.command.title=x+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(m)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let g=o?.attributes?.volume_level,m=typeof g=="number"&&Number.isFinite(g),x=m?Math.round(Math.max(0,Math.min(1,g))*100):null;e.input.disabled=!h||!m,e.input.setAttribute("aria-label",a[8]+" · "+c);let f=x!==e.serverLevel;e.serverLevel=x,!e.dragging&&f&&(e.input.value=String(x??0),e.output.textContent=m?x+" %":"—")}}function pa(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function Eo(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,o=>{let l=o.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),s=t>0?r.find(o=>o>1):r.findLast(o=>o<-1);n.scrollBy({left:(s??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Cc(e){let t=document.createElement("style");t.textContent=_c;let n=u("div","carousel"),i=u("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=u("button","step"),r=u("button","step"),s=u("div","empty");a.append(G("mdi:chevron-left")),r.append(G("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,s),e.replaceChildren(t,n);let o={root:e,frame:n,rail:i,prev:a,next:r,empty:s,rows:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),o.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",o.onTab,!0),a.addEventListener("click",()=>Eo(o,-1)),r.addEventListener("click",()=>Eo(o,1)),i.addEventListener("scroll",()=>pa(o),{passive:!0}),o.observer=new ResizeObserver(()=>{o.navigationFrame=requestAnimationFrame(()=>pa(o))}),o.observer.observe(i),Jn.set(e,o),o}function jo(e){let t=Jn.get(e);if(t){Jn.delete(e),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0);for(let n of t.rows.values())clearTimeout(n.reconcile),n.stopPlayback?.();bt(t,!0)}}function To(e,t,n){let i=Jn.get(e)??Cc(e),a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=Ao[a]??Ao.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let s=new Map;for(let[c,d]of(t.items??[]).entries())typeof d?.entity=="string"&&Xe(n,d.visibility,d.entity)&&s.set(c,d);for(let[c,d]of i.rows)s.has(c)||(clearTimeout(d.reconcile),d.stopPlayback?.(),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let o=null;for(let[c,d]of s){let h=i.rows.get(c);h||(h=Sc(e.host),h.el.dataset.pinIndex=String(c+1),i.rows.set(c,h),i.observer.observe(h.el),i.rail.insertBefore(h.el,o?o.nextElementSibling:i.rail.firstElementChild)),Ac(h,d,t,n,r),o=h.el}i.rail.hidden=!s.size,i.empty.hidden=!!s.size,i.empty.textContent=r[1];let l=!s.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;bt(i,!l),pa(i)}var Ec=new Set(["color","icon_color","background","icon"]);function qo(e,t,n){if(!e?.states||!n&&!e.entity)return null;let i=new Map;for(let[a,r]of Object.entries(e.states)){if(!r||typeof r!="object")continue;let s=Object.entries(r).filter(([o,l])=>Ec.has(o)&&typeof l=="string");s.length&&i.set(a,Object.fromEntries(s))}return i.size?{entity:e.entity||n,path:t,states:i}:null}function Fo(e,t){let n=!1;for(let i of e){let a=t.states[i.entity]?.state??"unknown",r=i.states.get(a);r!==i.selected&&(i.selected=r,n=!0)}return n}function Oo(e,t){for(let{path:n,selected:i}of t)i&&Object.assign(n.reduce((a,r)=>a[r],e),i)}var Io=new WeakMap,Yn=new WeakMap,Mc=6e4,Lc=1024,Nc=new Set(["tap_action","hold_action","double_tap_action","pause_action","resume_action","stop_action","visibility","alert_manager","pin","reactions"]),Pc=e=>typeof e=="string"&&/{[{%#]/.test(e);function Wo(e,t){let n=lt(e)==="flow",i=[];function a(r,s,o){if(Pc(r))i.push({path:s,template:r,entity:o});else if(r&&typeof r=="object"){let l=n&&s.at(-2)==="slots"?r.primary:null,c=typeof l=="string"&&l.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],d=r.entity||c||o;if(t&&r.state_styles){let h=qo(r.state_styles,s,d);h&&t.push(h)}for(let[h,g]of Object.entries(r))h!=="entity"&&h!=="state_styles"&&!Nc.has(h)&&a(g,[...s,h],d)}}return a(e,[],e.entity),i}function $o(e,t,n,i=""){let a=Io.get(e);a||Io.set(e,a=new Map);let r=JSON.stringify([t.template,t.entity||"",i]),s=a.get(r);if(!s){let o=Yn.get(e)?.get(r);Yn.get(e)?.delete(r),s={listeners:new Set,value:o?.expires>Date.now()?o.value:""},a.set(r,s);let l={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(l.variables={entity:t.entity,config:{entity:t.entity}}),s.subscription=Promise.resolve().then(()=>e.subscribeMessage(c=>{if(!s.listeners.size)return;s.received=!c.error;let d=c.error?"":c.result??"";if(d!==s.value){s.value=d;for(let h of s.listeners)h(d)}},l)).catch(()=>{})}return s.listeners.add(n),(s.received||s.value!=="")&&n(s.value),()=>{if(s.listeners.delete(n),!s.listeners.size){if(a.delete(r),s.received){let o=Yn.get(e);o||Yn.set(e,o=new Map),o.set(r,{value:s.value,expires:Date.now()+Mc}),o.size>Lc&&o.delete(o.keys().next().value)}s.subscription.then(o=>o?.()).catch(()=>{})}}}function Do(e,t,n,i,a){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),s=[],o=[];for(let l of t){let c=l.path.slice(0,-1).reduce((x,f)=>x[f],r),d=l.path.at(-1),h=[...new Set(Array.from(l.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),x=>x[1]||x[2]))],g=["secondary","value_secondary"].includes(d)&&h.length===1;if(c[d]=g?{text:"",entity:h[0]}:"",!n?.subscribeMessage)continue;let m=x=>{(g?c[d].text:c[d])!==x&&(c[d]=g?{text:x,entity:h[0]}:x,i())};if(/\b(?:rounded|with_unit)\s*=\s*(?:true|True)\b/.test(l.template)){let x=Ce({entity:l.entity,template:l.template}),f,b,v=w=>{let _=JSON.stringify(x.map(S=>w?.[S]?.display_precision));f!==_&&(f=_,b?.(),b=$o(n,l,m,_))};v(a),o.push(v),s.push(()=>b())}else s.push($o(n,l,m))}return{config:r,refreshPrecision:o.length?l=>o.forEach(c=>c(l)):void 0,dispose(){for(let l of s)l()}}}var Ro=`
:host {display:block;min-width:0}
*,*::before,*::after {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --surface:${U.background};
  display:block;color:var(--primary-text-color);background:none;border:0;box-shadow:none;
  font-family:${U.fontFamily};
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
${St}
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
  --radius:${U.radius};--rim:color-mix(in srgb,var(--surface) 90%,#fff);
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
.tile-buttons .item { height:48px;min-width:48px;border-radius:${U.radius} }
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

`;var Zn=new WeakMap,ma=new WeakMap,Bo={action:"none"},Vo={action:"more-info"};function jc(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function Tc(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function qc(e,t){let n=new URL(t),i=s=>s.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[s,o]of e.entries()){let l=Tc(o);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return s;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=s)}return r}function ga(e){return((lt(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?Vo:Bo)}))}function Fc(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function ha(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let s=parseFloat(getComputedStyle(n).insetBlockEnd)||0,o=t.parentElement,l=o?.id==="view"&&parseFloat(getComputedStyle(o).paddingBlockEnd)||0;i=Math.max(0,a+s+12-l)}let r=ma.get(t);if(!r&&i){let s=u("div");s.setAttribute("aria-hidden","true"),s.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:s,bars:new Map},ma.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),ma.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function Ho(e){if(!e.visible)return;let t=qc(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function Oc(e){let t=()=>Ho(e),n=["location-changed","popstate","hashchange"];for(let s of n)window.addEventListener(s,t);let{panel:i,page:a}=Fc(e.root.host);e.page=a;let r=()=>{if(i){let s=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",s.left+"px"),e.card.style.setProperty("--panel-width",s.width+"px")}ha(e)};e.stopRoutes=()=>{for(let s of n)window.removeEventListener(s,t);a&&window.removeEventListener("resize",r),e.floating=!1,ha(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function Ic(e,t,n){let i=u("style");i.textContent=Ro;let a=t==="navigation",r=u("ha-card",a?"structure-nav":"structure-header"),s=u(a?"nav":"div",a?"":n,r),o={root:e,card:r,frame:s,rows:[],layout:t,variant:n};if(!a){let l=u(n==="section"?"h2":"h1","heading",s);o.heading=u("button","",l),o.headingArt=u("span","glyph",o.heading),o.headingText=u("span","label",o.heading),o.headingAlert=u("span","status",o.heading)}return o.group=u("div","group",s),a&&(o.empty=u("span","empty",s)),e.replaceChildren(i,r),Zn.set(e,o),a&&Oc(o),o}function $c(e){let t=u("button","item",e.group),n=u("span","glyph",t),i=u("span","caption",t),a=u("span","status",t);return{control:t,art:n,caption:i,badge:a}}function Wc(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=dt(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function Ko(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,s=i.show_icon!==!1&&!!(r||n);e.hidden=!s,s&&Ke(e,t,n,{icon:r})}function Uo(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&Ee(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function Dc(e,t,n,i,a){let{hass:r,root:s,config:o}=e,l=n.entity,c=r.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";Wc(e,t,d),t.item=n,t.control.dataset.pinIndex=String(a+1);let h=t.selector?.el||t.control;h.dataset.classes=n.css_class||"",n.feedback_color?h.style.setProperty("--feedback-color",he(n.feedback_color)):h.style.removeProperty("--feedback-color");for(let b of["start","end"]){let v=n["badge_"+b];v!==void 0&&String(v).trim()?h.setAttribute("data-badge-"+b,String(v).trim()):h.removeAttribute("data-badge-"+b),h.style.setProperty("--badge-"+b,he(n["badge_"+b+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let b=Date.parse(r.states?.[n.feedback_entity]?.state),v=b+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let w=Number.isFinite(b)&&b<=Date.now()&&v>0;h.toggleAttribute("data-feedback",w),w&&(t.feedbackTimer=setTimeout(()=>h.removeAttribute("data-feedback"),v))}else h.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let g=n.name??c?.attributes?.friendly_name??"",m=n.show_state||n.attribute||d?ct(r,l,n):"",x=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?g:"",m].filter(Boolean).join(" · ");M(t.caption,x),t.caption.hidden=!x;let f=[g||(i?n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",f),t.control.title=f,Ko(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),d&&t.selector.update(r,l,f),!i){Ge(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let b=n.color_thresholds?t.art.style.color:he(n.background||n.color,"");h.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:b?`color-mix(in srgb, ${b} 16%, var(--surface))`:"",h.style.opacity=n.opacity==null?"":String(jc(n.opacity,1,0,1))}d||(ye(t.control,r,s.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),Uo(t.badge,r,Qt(o.alert_manager,n.alert_manager),l)}function Rc(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=ga(n),e.itemsConfig=n);let r=e.items,s=[];for(r.forEach((o,l)=>{let c=e.rows[l]??(e.rows[l]=$c(e)),d=Xe(t,o.visibility,o.entity||n.entity);d&&Dc(e,c,o,a,l),(c.selector?.el||c.control).hidden=!d,d&&s.push({...o,index:l})});e.rows.length>r.length;){let o=e.rows.pop();clearTimeout(o.feedbackTimer),(o.selector?.el||o.control).remove()}if(e.group.hidden=!s.length,e.visible=s,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let o=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",o),i.hidden=!s.length&&!o,e.empty.hidden=!!s.length,!s.length&&o&&M(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let l=!o&&!i.hidden;e.floating!==l&&(e.floating=l,ha(e)),Ho(e)}else{let o=n.entity,l=n.name??t.states?.[o]?.attributes?.friendly_name??o??"";M(e.headingText,String(l)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(l)),Ko(e.headingArt,t,o,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.dim_unavailable_icon||n.icon_opacity_unavailable!=null)&&Ge(e.headingArt,{...n,show_background:!1},t,o);let c=n.tap_action??(o?Vo:Bo);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,ye(e.heading,t,e.root.host,o,{...n,tap_action:c}),Uo(e.headingAlert,t,n.alert_manager,o)}}function Jo(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=Zn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(Qn(e),r=Ic(e,i,a)),r.config=t,r.hass=n,Rc(r)}var Go=(e,t,n)=>Jo(e,t,n,"header"),Xo=(e,t,n)=>Jo(e,t,n,"navigation");function Qn(e){let t=Zn.get(e);if(t){Zn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect()}}var ei=new Map,fa=36e5,Bc=24*fa;function sn(e,t,n=0){let i=ei.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},ei.size>=32&&ei.clear(),ei.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),d=h=>Number(c.find(g=>g.type===h).value);return Date.UTC(d("year"),d("month")-1,d("day"))},r=a(e)+n*Bc;if(i.dates.has(r))return i.dates.get(r);let s=(r-36*fa)/1e3,o=(r+36*fa)/1e3;for(;s+1<o;){let l=Math.floor((s+o)/2);a(l*1e3)<r?s=l:o=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,o*1e3),o*1e3}var Yo=new WeakMap;function Zo(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=sn(i,n)}catch{return Promise.resolve(null)}let s=e.connection||e,o=Yo.get(s);o||Yo.set(s,o=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=o.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;o.size>=128&&o.delete(o.keys().next().value);let d={at:i,pending:!0},h={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>e.callWS(h)).then(g=>{let m=new Map;for(let x of a){let f=null;for(let b of Array.isArray(g?.[x])?g[x]:[]){let v=new Date(b.start).getTime();v>=r&&v<i&&Number.isFinite(b.change)&&(f=(f??0)+b.change)}m.set(x,f)}return m}).catch(()=>null).finally(()=>{d.pending=!1}),o.set(l,d),d.promise}function ba(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function Ut(e){if(!e)return null;let t=ba(e.statistic_ids),n=ba(e.subtract_statistic_ids??[]),i=ba(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(o=>t.includes(o))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(o=>!t.includes(o)):i.length))return null;let s=[...new Set([...t,...n,...i])];return s.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:s,factor:e.negate===!0?-r:r}}function xa(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((s,o)=>s+t.get(o),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var Qo=`
:host {display:block;min-width:0;container-type:inline-size}
* {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --radius:${U.radius};
  --surface:${U.background};
  --ink:var(--primary-text-color,#202124);
  --muted:var(--secondary-text-color,#72777c);
  --control-surface:var(--signature-control-background,color-mix(in srgb,var(--ink) 6%,var(--surface)));
  --art:var(--signature-illustration-size,80px);
  display:grid;position:relative;min-width:0;isolation:isolate;color:var(--ink);
  background:var(--surface);border:${U.border};
  border-radius:var(--radius);box-shadow:${U.shadow};
  font-family:${U.fontFamily};
}
button,select,input {font:inherit;color:inherit}
button {border:0;background:transparent;padding:0;cursor:pointer;touch-action:manipulation}
button:focus-visible,select:focus-visible,input:focus-visible {outline:2px solid var(--primary-color,#2196f3);outline-offset:-2px}
.surface {position:absolute;inset:0;border-radius:max(0px,calc(var(--radius) - 1px));width:100%;height:100%;z-index:0}
@media (hover:hover){ha-card:not(.no-hover) .surface:hover {background:color-mix(in srgb,var(--ink) calc(100% * ${U.hoverOpacity}),transparent)}}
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
${St}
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

`;var es=()=>Nt+`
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
`;var ln=new WeakMap,ns=/\*\*(.+?)\*\*/g,wt={action:"more-info"},st={action:"none"},ya=e=>e===!0||e==="true",is=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),va=e=>e==="tv"||e==="amplifier",ti=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Gt(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,ye(e,t.hass,t.root.host,n,{...i,tap_action:r||st})}function as(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:rs(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function Xt(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var Vc=Object.keys(ht);function rs(e){return Vc.find(t=>Xt(e,ht[t]))}function Hc(e,t){let n=as(e),i=n.filter(h=>Xe(t,h.visibility,h.entity)),a=!!(e.illustration||e.image);function r(h){let g=ht[h],m=i.find(f=>Xt(f,g)),x=m?.entity;return x&&m?.show_state!==!1?{...m,entity:x,label:"",cls:g}:null}let s=r("temperature_entity"),o=a?null:r("humidity_entity"),l=n.some(h=>Xt(h,"room-temperature")),d=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:d?[d]:[s,o].filter(Boolean),buttons:i.filter(h=>!rs(h))}}function Kc(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||ya(a.enabled))&&Xe(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function Uc(e,t){let n=e.states[t.entity],i=n?.attributes||{};if(va(t.media_layout)){let c=!!n&&(!is(n.state)||t.media_layout==="amplifier"&&n.state==="idle"),d=t.media_layout==="tv"&&c&&(i.media_title||i.media_channel||i.app_name||Qe(e,t.secondary,t.entity).text),h=c&&(t.state||d||i.source);return{active:c,title:h||$e(e,t.entity),detail:""}}let a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||$e(e,t.entity)),s=[a&&(i.media_artist||i.media_series_title),a&&t.media_layout==="adaptive"&&i.media_album_name,i.source,Qe(e,t.secondary,t.entity).text],o=new Set([String(r).trim().toLowerCase()]),l=s.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||o.has(d)?!1:(o.add(d),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function Jc(e){let t=u("style");t.textContent=Qo;let n=u("ha-card"),i=u("button","surface",n),a=u("div","body",n),r=u("div","header",a),s=u("div","glyph",r),o=u("div","heading-text",r),l=u("div","name",o),c=u("span","subtitle",o),d=u("span","title-detail",r),h=u("div","metrics",a),g=u("button","detail",a),m=u("div","art",a),x=u("div","art-inner",m),f=u("button","art-trigger",m),b=u("div","badges",r),v=u("div","alert",a),w=u("div","footer",n),_=u("div","commands",w),S=u("div","native",w),z=u("div","progress",n),C=u("span","elapsed",z),A=u("progress","",z),p=u("span","total",z),L={root:e,style:t,card:n,surface:i,body:a,header:r,glyph:s,headingText:o,name:l,subtitle:c,titleDetail:d,metrics:h,detail:g,artwork:m,artInner:x,artButton:f,badges:b,alert:v,footer:w,commands:_,native:S,progress:z,elapsed:C,bar:A,total:p,rows:new Map,subs:new Map};return e.replaceChildren(t,n),ln.set(e,L),L}function os(e,t,n,i){let a=ln.get(e);(!a||a.card.parentNode!==e)&&(ni(e),a=Jc(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",he(t.color));let s=he(t.border_color,"");r.style.boxShadow=s?"inset 0 0 0 2px "+s:"";let o="";ya(t.color_background)&&(o="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",o||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=Ce(t),c=Ee(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),Fe(r,n,t,l),Gt(a.surface,a,t.entity,t,ti(t.entity)?wt:st),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function ss(e,t,n,i){let{config:a,hass:r}=e;M(e.name,t),M(e.subtitle,i),e.subtitle.hidden=!i,e.headingText.classList.toggle("has-subtitle",!!i),e.headingText.classList.toggle("inline-subtitle",!!i&&a.subtitle_position==="inline"),M(e.titleDetail,a.title_detail??""),e.titleDetail.hidden=!a.title_detail,e.glyph.hidden=!n,n&&(Ke(e.glyph,r,a.entity,{icon:a.icon}),Ge(e.glyph,a,r,a.entity)),e.header.hidden=!t&&!i&&!n&&e.badges.hidden}function ls(e,t,n){let{hass:i,config:a}=e;if(n){let o=Ke(e.artInner,i,a.entity,t);n=o?.dataset.artwork&&o.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=Z(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let s=n?e.body:e.header;return e.badges.parentNode!==s&&s.append(e.badges),!!n}function Gc(e){let t=u("div","metric"),n=u("div","label",t),i=u("button","value",t),a=u("span","metric-icon",i),r=e.cls==="room-temperature"?u("span","temperature-reading",i):i,s=u("span","number",r),o=u("span","unit",r),l=u("button","detail",t),c=u("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:s,unit:o,detail:l,inline:c}}function Xc(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function ts(e,t,n){if(n===null)return{value:"—",unit:""};let[i,a]=t.statistic_ids??[],r=!a&&!t.subtract_statistic_ids?.length&&(t.operation??"sum")==="sum"&&(t.factor??1)===1;return{value:He(e,n,r?i:void 0,2),unit:t.unit||""}}function Jt(e,t,n,i){let{hass:a}=t,r;n.statistics?r=ts(a,n.statistics,xa(Ut(n.statistics),i)):r=n.state!=null?Xc(n.state,n.unit):Pe(a,n.entity,n.attribute);let s=n.unit??r.unit,o=s;if(n.cls==="room-temperature"){let d=r.text??n.state;s&&(o=typeof d=="string"&&d.startsWith(r.value)&&d.endsWith(s)?d.slice(r.value.length):" "+s),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}M(e.number,r.value),M(e.unit,o),e.unit.hidden=!o;let l=n.tap_action??(ti(n.entity)?wt:st);Gt(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(ti(n.entity)?wt:st)},l),e.value.setAttribute("aria-label",[n.label,r.value,s].filter(Boolean).join(" "));let c=Qe(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=ts(a,n.secondary_statistics,xa(Ut(n.secondary_statistics),e.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}ft(e.detail,c.text,t.config.secondary_bold,ns),e.detail.hidden=!c.text,Gt(e.detail,t,c.entity||n.entity,{},c.entity?wt:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function wa(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),M(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(G(n.icon))),Ge(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,Jt(e,t,n,null);return}let a=Ut(n.statistics),r=Ut(n.secondary_statistics);if(!a){e.request=null,Jt(e,t,n,null);return}let s=n.statistics.time_zone||i.config?.time_zone||"UTC",o=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&o.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===s);let l=e.secondaryValid?o:a.ids,c=Date.now(),d;try{d=sn(c,s)}catch{e.request=null,Jt(e,t,n,null);return}let h=JSON.stringify([i.user?.id,s,d,l]),g=i.connection||i;if((e.statisticsKey!==h||e.connection!==g)&&(e.statisticsKey=h,e.connection=g,e.changes=null,e.request=null),!t.statisticsVisible||document.hidden){Jt(e,t,n,e.changes);return}let m=Zo(i,l,s,c);e.request!==m&&(e.request=m,m.then(x=>{if(!(e.request!==m||!e.el.isConnected||ln.get(t.root)!==t)){if(sn(Date.now(),s)!==d){wa(e,t,e.item);return}e.changes=x,Jt(e,t,e.item,x)}})),Jt(e,t,n,e.changes)}function Yc(e){let t=[...e.rows.values()].some(i=>Ut(i.item?.statistics));if(t===!!e.refreshStatistics)return;if(!t){cs(e);return}e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!(!e.statisticsVisible||document.hidden)){for(let i of e.rows.values())i.item.statistics&&wa(i,e,i.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics);let n=new IntersectionObserver(i=>{if(e.statisticsObserver!==n)return;let{intersectionRect:a}=i.at(-1),r=a.width>0&&a.height>0;e.statisticsVisible!==r&&(e.statisticsVisible=r,e.refreshStatistics())},{threshold:Number.EPSILON});e.statisticsObserver=n,n.observe(e.card)}function cs(e){clearTimeout(e.statisticsTimer),e.statisticsObserver?.disconnect(),e.statisticsObserver=null,e.statisticsVisible=!1,e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function ds(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function us(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let s=e.rows.get(r);s||e.rows.set(r,s=Gc(i)),ds(e.metrics,s.el,a),wa(s,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));Yc(e),e.metrics.hidden=t.length===0}function Zc(e,t){let n=t.type==="select";if(n)return{...dt(e.root.host),selector:n};let i=u("button","sub"),a=u("span","glyph",i),r=u("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function Qc(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],s=n.name??r?.attributes.friendly_name??n.entity??"",o=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",s||"Commande"),a.title=s,e.selector){e.update(i,n.entity,s,o,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!is(r.state):ya(n.active),c=n.type==="badge"||Xt(n,"room-status"),d=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",d),d==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let h=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&h.push(s),!c&&(n.show_state||n.attribute)&&h.push(ct(i,n.entity,n)),M(e.caption,h.join(" ")),e.caption.hidden=!h.length,e.glyph.hidden=n.show_icon===!1,Ke(e.glyph,i,n.entity,{icon:n.icon});let g=l&&r?.attributes?.rgb_color,m=Array.isArray(g)&&g.length===3&&g.every(Number.isFinite)?"rgb("+g.join(",")+")":void 0,x=n.color||m||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",he(x)),Ge(e.glyph,{...n,color:x,show_background:!c&&n.show_background!==!1},i,n.entity);let f=t.card.classList.contains("room")&&n.entity?.startsWith("light.")&&r?.state==="on";pn(e.glyph,f&&!!m,i.themes?.darkMode,n.icon_outline_color);let b=d==="switch"?{action:"toggle"}:ti(n.entity)?wt:st;Gt(a,t,n.entity,n,b),o&&(a.disabled=!0),a.dataset.disabled=String(o),o&&ye(a,i,t.root.host,n.entity,{tap_action:st,hold_action:st,double_tap_action:st})}function ps(e,t,n){let i=new Set,a=new Map;for(let r of t){let s=n(r,a);if(!s)continue;let o=r.index;i.add(o);let l=e.subs.get(o),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=Zc(e,r),e.subs.set(o,l));let d=a.get(s)||0;ds(s,l.el,d),Qc(l,e,r),a.set(s,d+1)}for(let[r,s]of e.subs)i.has(r)||(s.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function ms(e,t){let n=e.config,i=t&&(n.media_layout==="adaptive"||va(n.media_layout)),a=t?JSON.stringify([n.entity,n.hide,i]):"",r=n.hide;n.media_layout==="tv"&&(r={...r,volume_button:!0}),n.media_layout==="amplifier"&&(r={...r,previous_button:!0,play_pause_button:!0,next_button:!0,volume_button:!e.mediaActive||r?.volume_button});let s={entity:n.entity,controls:"media",hide:r,adaptiveMedia:i,mediaActive:e.mediaActive};e.controlKey!==a&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=a,i&&!e.hasMediaStyles&&(e.style.textContent+=es(),e.hasMediaStyles=!0),t&&(e.nativeControls=vn(e.native,s,e.root.host))),e.nativeControls?.update(e.hass,s),t||(e.native.hidden=!0)}function _a(e,t){let n=e.config,a=t&&["aligned","adaptive"].includes(n.media_layout)&&n.media_progress===!0&&e.mediaActive?bn(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,s=t?null:Z(n.progress?.value);e.progress.hidden=!r&&s===null,e.elapsed.hidden=e.total.hidden=!r,r?(M(e.elapsed,it(r.position)),M(e.total,it(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",it(r.position)+" / "+it(r.duration))):s!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,s)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=he(n.progress?.color,"var(--accent)"),r?.ticking?e.stopPlayback??=xn(e.progress,()=>_a(e,!0)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null)}function hs(e,t,n){let i=os(e,t,n,"room"),a=Hc(t,n),r=Math.max(1,Math.min(6,Math.round(Z(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),ls(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,us(i,a.metrics);let s=Qe(n,t.secondary,t.entity);ft(i.detail,s.text,t.secondary_bold,ns),i.detail.hidden=!s.text,Gt(i.detail,i,s.entity,{},s.entity?wt:st);let o=t.room_measures_position==="header"&&!a.illustrated&&!s.text&&!a.metrics.some(h=>h.cls==="state");i.metrics.classList.toggle("in-header",o),i.header.classList.toggle("with-metrics",o);let l=ps(i,a.buttons,h=>h.type==="badge"||Xt(h,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(o?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(s.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,ss(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),ms(i,!1),_a(i,!1)}function gs(e,t,n){let i=os(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&t.variant==="strip"?"strip":"classic";i.card.classList.add(r),i.card.classList.toggle("room-banner",!a&&t.variant==="room_header"),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let s=t,o;if(a){let m=va(t.media_layout),x=m||["expanded","aligned","adaptive"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(x),m&&i.card.classList.add("adaptive");let f=Uc(n,t);i.mediaActive=f.active;let b=m||x==="adaptive"&&!f.active;i.card.classList.toggle("media-idle",b);let v=n.states[t.entity]?.attributes.entity_picture,w=x==="classic"||f.active&&x!=="amplifier";if(m||!w){let z=typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},C=m?t.icon||(x==="tv"?"mdi:television":"mdi:amplifier"):"mdi:speaker";s={...t,icon:C,illustration:{...z,media_artwork:w&&z?.media_artwork!==!1}}}else x==="expanded"&&(s={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}});let _=w&&s.illustration?.media_artwork===!0&&typeof v=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(v)&&!/[\x00-\x1f\x7f]/.test(v)?v:"";i.card.classList.toggle("art-tint",!!_&&x!=="adaptive"&&!m),i.card.style.setProperty("--media-image",_?"url("+JSON.stringify(_)+")":"none");let S=b?[f.title||$e(n,t.entity),f.detail].filter(Boolean).join(" · "):f.title;o=[{entity:t.entity,state:S,secondary:b?"":f.detail,tap_action:t.value_tap_action,slot:1}]}else o=Kc(t,n);let l=!!(s.illustration||s.image);ls(i,s,r!=="strip"&&l),i.artButton.hidden=!0,us(i,o);let c=as(t).filter(m=>Xe(n,m.visibility,m.entity)),d=a&&c.find(m=>Xt(m,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),Gt(i.artButton,i,d.entity,d,wt)):delete i.artButton.dataset.pinIndex,ps(i,c,(m,x)=>m===d&&!i.artwork.hidden?null:m.type==="badge"?i.badges:(x.get(i.commands)||0)<3?i.commands:null);let h=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",g=!a&&r==="classic"&&t.variant!=="room_header"?t.subtitle:void 0;ss(i,t.title||(r==="classic"?h:""),!1,g),a&&t.media_layout==="amplifier"&&t.media_short_name&&i.name.textContent?(i.shortName??=u("div","name short-name",i.headingText),M(i.shortName,t.media_short_name)):i.shortName&&(i.shortName.remove(),i.shortName=null),ms(i,a),_a(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function ni(e){let t=ln.get(e);if(t){ln.delete(e),cs(t);for(let n of t.rows.values())n.request=null;t.stopPlayback?.(),t.nativeControls?.dispose()}}function de(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Ae(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function ee(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&de(i,"class",t),i}function ii(e,t){let n=ee("style");n.textContent=t;let i=ee("ha-card");return e.replaceChildren(n,i),i}function ai(e,t,n){let i=new Set(Ce(n));for(let s of Object.values(n.local||{})){let o=typeof s=="string"?s:s?.entity;o&&i.add(o)}let a=[...i],r=Ee(t,n,a);r?(e.badge||(e.badge=ee("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),Fe(e.host,t,n,a)}var ri=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en";var fs=`
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --sw-surface: ${U.background};
  --sw-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --sw-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--sw-surface)));
  --sw-sun: var(--weather-icon-sun-color,#e7ad14);
  --sw-cloud: var(--weather-icon-cloud-back-color,#8c959d);
  --sw-rain: var(--weather-icon-rain-color,#269bbd);
  --sw-cool: var(--signature-weather-cool-color,#8bc3d2);
  --sw-warm: var(--signature-weather-warm-color,#e9ac70);
  font-family: ${U.fontFamily};
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: ${U.radius};
  border: ${U.border};
  box-shadow: ${U.shadow};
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
`;var oi=new WeakMap,ka=e=>e&&!["unknown","unavailable"].includes(e.state);function ed(e,t,n,i,a,r=a(i)){let s=Math.floor(i.getTime()/36e5)*36e5,o=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=s:a(c.date)>=r)).sort((c,d)=>c.date-d.date).slice(0,n),l=o.flatMap(c=>[Z(c.temperature),Z(c.templow)]).filter(c=>c!==null);return{records:o,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function td(e){let t=ii(e,fs),n=ee("div","sw-canvas"),i=ee("div","sw-clock"),a=ee("time"),r=ee("span");i.append(a,r),i.hidden=!0;let s=ee("div","sw-current"),o=ee("ha-icon","sw-current-icon");o.setAttribute("aria-hidden","true");let l=ee("div"),c=ee("div","sw-name"),d=ee("div","sw-condition");l.append(c,d);let h=ee("button","sw-current-temperature");h.type="button";let g=ee("span"),m=ee("span","sw-current-unit");h.append(g,m),s.append(o,l,h);let x=ee("div","sw-current-metrics"),f=ee("div","sw-toolbar"),b=ee("div","sw-tabs");de(b,"role","group"),f.appendChild(b);let v=ee("div","sw-forecast"),w=ee("div","sw-status");de(w,"role","status");let _=ee("div","sw-message"),S=ee("ha-icon"),z=ee("span");de(_,"role","status"),de(S,"aria-hidden","true"),_.append(S,z),_.hidden=!0;let C=ee("div","sw-detail");de(C,"aria-live","polite");let A=ee("span","sw-detail-title");C.appendChild(A),n.append(i,s,x,f,v,w,_,C),t.appendChild(n);let p={host:t,canvas:n,current:s,currentIcon:o,name:c,condition:d,temperature:h,temperatureValue:g,temperatureUnit:m,metrics:x,toolbar:f,tabs:b,forecast:v,status:w,detail:C,detailTitle:A,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};p.moreInfo=(j,k)=>{j.stopPropagation(),k&&Se(p.hass,e.host,k,{action:"more-info"},j.currentTarget)},h.addEventListener("click",j=>p.moreInfo(j,p.temperatureEntity)),p.stopSubscription=()=>{let j=p.subscription;j&&(j.active=!1,j.unsubscribe&&Promise.resolve(j.unsubscribe()).catch(()=>{}),p.subscription=null)},p.dispose=()=>{p.disposed=!0,p.stopSubscription(),p.connection?.removeEventListener?.("ready",p.retryForecast),clearTimeout(p.clockTimer),document.removeEventListener("visibilitychange",p.visibility),t.remove()},p.scheduleClock=()=>{if(clearTimeout(p.clockTimer),p.disposed||document.hidden)return;let j=p.layout==="strip"?6e4:36e5;p.clockTimer=setTimeout(()=>{p.render(!0),p.scheduleClock()},j-Date.now()%j+20)},p.visibility=()=>{document.hidden||p.render(!0),p.scheduleClock()},document.addEventListener("visibilitychange",p.visibility),p.retryForecast=()=>{p.phase!=="error"||p.disposed||(p.subscriptionKey=null,p.subscribe(),p.render())},p.subscribe=()=>{p.phase==="error"&&p.weather!==p.failedWeather&&(p.subscriptionKey=null);let j=[p.connection,p.entity,p.period,!!ka(p.weather),p.types.includes(p.period)];if(p.subscriptionKey&&j.every((N,P)=>N===p.subscriptionKey[P]))return;if(p.stopSubscription(),p.subscriptionKey=j,p.phase=ka(p.weather)?p.types.includes(p.period)?"loading":"unsupported":"unavailable",p.phase==="unavailable"?p.forecasts={}:p.phase==="unsupported"&&delete p.forecasts[p.period],p.phase!=="loading"||!p.connection?.subscribeMessage){p.phase==="loading"&&(p.phase="unavailable");return}let k=p.subscription={active:!0};p.connection.subscribeMessage(N=>{!k.active||p.disposed||(p.forecasts[p.period]=Array.isArray(N.forecast)?N.forecast:[],p.recordInputs=null,p.phase="ready",p.render(!0))},{type:"weather/subscribe_forecast",forecast_type:p.period,entity_id:p.entity}).then(N=>{k.active?k.unsubscribe=N:Promise.resolve(N()).catch(()=>{})}).catch(()=>{!k.active||p.disposed||(p.forecasts[p.period]=[],p.failedWeather=p.weather,p.phase="error",p.render(!0))})},p.readCurrent=j=>{let k=p.weather,N=ka(k)?j==="condition"?k.state:k.attributes?.[j]:null,P={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[j],I=k?.attributes?.[P]??(j==="humidity"?"%":"");return{value:j==="condition"?N:Z(N),unit:I,entity:p.entity}},p.date=(j,k)=>{let N="date|"+k;return p.formatters.has(N)||p.formatters.set(N,new Intl.DateTimeFormat(k==="key"?"en-CA":p.language,{timeZone:p.timeZone,...k==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:k==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(p.hass.locale?.time_format)?{hourCycle:p.hass.locale.time_format==="12"?"h12":"h23"}:{}}:k==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:k==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),p.formatters.get(N).format(j)},p.conditionName=j=>j?p.hass.localize?.("component.weather.entity_component._.state."+j)||p.labels.conditions[j]||j:p.labels.unavailable;let L={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};p.icon=(j,k)=>{de(j,"icon","mdi:"+(L[k]||"weather-cloudy")),j.style.color=["sunny","partlycloudy","clear-night"].includes(k)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(k)?"var(--sw-rain)":"var(--sw-cloud)"};let y={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return p.render=(j=!1)=>{if(p.disposed)return;let k=new Date,N=p.layout==="strip"&&p.options.message_entity?p.hass.states[p.options.message_entity]?.state?.trim():"",P=N&&N!=="unknown"&&N!=="unavailable"?N:"",I=[mi(p.hass,p.entity),P,p.optionsKey,p.weather,p.language,p.numberFormat,p.timeZone,p.hass.locale?.time_format,p.hass.config?.unit_system?.temperature,p.forecasts[p.period],p.period,p.phase,p.selected,Math.floor(k.getTime()/36e5)];if(!j&&p.inputs&&I.length===p.inputs.length&&I.every((O,K)=>O===p.inputs[K]))return;if(p.inputs=I,n.classList.toggle("message-slot",p.layout==="strip"&&!!p.options.message_entity),_.hidden=!P,Ae(z,P),P){_.title=P;let K=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(P)?"mdi:cake-variant-outline":"mdi:message-text-outline";S.icon!==K&&(S.icon=K)}i.hidden=p.layout!=="strip",i.hidden||(Ae(a,p.date(k,"hour")),a.dateTime=k.toISOString(),Ae(r,p.date(k,"shortdate")));let D=p.layout!=="strip"&&(p.options.show_current??p.layout==="summary");if(p.current.hidden=!D,n.style.height=p.layout==="strip"&&Number.isFinite(p.options.strip_height)?p.options.strip_height+"px":"",de(n,"data-layout",p.layout),de(n,"aria-label",p.options.name||p.configName||p.labels.weather),D){let O=p.readCurrent("temperature"),K=p.readCurrent("condition");Ae(p.name,p.options.name||p.configName||p.weather?.attributes?.friendly_name||p.labels.weather),Ae(p.condition,p.conditionName(K.value)),p.icon(p.currentIcon,K.value),Ae(p.temperatureValue,O.value===null?"—":He(p.hass,O.value,O.entity)),Ae(p.temperatureUnit,O.value===null?"":O.unit),p.temperatureEntity=O.entity,de(p.temperature,"aria-label",p.labels.temperature+" · "+p.temperatureValue.textContent+" "+p.temperatureUnit.textContent)}let me=new Set(["humidity","wind_speed"]),te=[...me].join("|");Object.entries(p.metricNodes).forEach(([O,K])=>{K.el.hidden=!D||!me.has(O)});for(let O of me){let K=p.metricNodes[O];if(!K){let se=ee("button","sw-metric");se.type="button";let fe=ee("ha-icon");de(fe,"icon","mdi:"+y[O]),de(fe,"aria-hidden","true");let ce=ee("span");se.append(fe,ce),p.metrics.appendChild(se),K=p.metricNodes[O]={el:se,value:ce},se.addEventListener("click",le=>p.moreInfo(le,K.entity))}let V=p.readCurrent(O);K.el.hidden=!D||V.value===null,K.entity=V.entity,Ae(K.value,typeof V.value=="string"?V.value:(V.value===null?"—":He(p.hass,V.value,V.entity))+(V.value===null||!V.unit?"":" "+V.unit)),de(K.el,"aria-label",p.labels[O]+" · "+K.value.textContent),de(K.el,"title",p.labels[O]),p.metricOrder!==te&&p.metrics.appendChild(K.el)}p.metricOrder=te,p.metrics.hidden=!D||!Object.values(p.metricNodes).some(O=>!O.el.hidden);for(let[O,K]of Object.entries(p.tabNodes))K.hidden=p.layout!=="summary"||!p.types.includes(O);for(let O of p.types){if(!p.tabNodes[O]){let V=ee("button","sw-tab");V.type="button",p.tabs.appendChild(V),p.tabNodes[O]=V,V.addEventListener("click",se=>{se.stopPropagation(),p.period!==O&&(p.period=O,p.selected=0,p.selectedDate=null,p.subscribe(),p.render(!0))})}let K=p.tabNodes[O];Ae(K,p.labels[O]),de(K,"aria-pressed",p.period===O),K.hidden=p.layout!=="summary"}p.tabs.hidden=p.layout!=="summary"||p.types.length<2,p.toolbar.hidden=p.tabs.hidden,de(p.tabs,"aria-label",p.labels.forecast);let F=p.weather?.attributes?.temperature_unit||p.hass.config?.unit_system?.temperature||"",T=p.date(k,"key"),R=P?Math.min(p.count,2):p.count,B=[p.forecasts[p.period],p.period,p.timeZone,R,Math.floor(k.getTime()/36e5),["loading","ready"].includes(p.phase)];if(!p.recordInputs||B.some((O,K)=>O!==p.recordInputs[K])){let O=B[5]?p.forecasts[p.period]||[]:[];p.recordCache=ed(O,p.period,R,k,K=>p.date(K,"key"),T),p.recordInputs=B}let{records:H,minimum:Q,maximum:ie}=p.recordCache;if(p.selectedDate){let O=H.findIndex(K=>K.datetime===p.selectedDate);p.selected=O<0?0:O}p.selected=Math.min(p.selected,Math.max(0,H.length-1)),p.selectedDate=H[p.selected]?.datetime||null,p.records=H;let J=ie-Q;if(H.forEach((O,K)=>{let V=p.entries[K];if(!V){let ve=ee("button","sw-entry");ve.type="button";let Le=ee("span","sw-entry-label"),E=ee("ha-icon","sw-entry-icon");de(E,"aria-hidden","true");let q=ee("span","sw-high"),W=ee("span","sw-low"),$=ee("span","sw-range"),ne=ee("span","sw-range-fill"),X=ee("span","sw-range-point");de($,"aria-hidden","true"),$.append(ne,X),ve.append(Le,E,q,W,$),p.forecast.appendChild(ve),V=p.entries[K]={el:ve,label:Le,icon:E,high:q,low:W,range:$,fill:ne,point:X},ve.addEventListener("click",ae=>{ae.stopPropagation(),p.selected=K,p.selectedDate=p.records[K]?.datetime,p.render(!0),p.layout==="strip"&&p.moreInfo(ae,p.entity)})}let se=Z(O.temperature),fe=Z(O.templow),ce=p.date(O.date,"key")===T?p.labels.today:p.date(O.date,"day"),le=p.period==="hourly"?p.date(O.date,"hour"):ce+(p.period==="twice_daily"?`
`+(O.is_daytime===!1?p.labels.night:p.labels.day):"");Ae(V.label,le),p.icon(V.icon,O.condition),Ae(V.high,se===null?"—":He(p.hass,se,p.entity)+"°"),Ae(V.low,p.period==="hourly"?"":fe===null?"—":He(p.hass,fe,p.entity)+"°"),V.low.hidden=p.period==="hourly"&&p.layout!=="ranges",V.el.hidden=!1;let oe=se!==null&&fe!==null&&se!==fe;V.fill.hidden=!oe,V.point.hidden=oe||se===null,V.fill.style.left=(Math.min(se??0,fe??0)-Q)/J*100+"%",V.fill.style.width=Math.abs((se??0)-(fe??0))/J*100+"%",V.point.style.left=((se??0)-Q)/J*100+"%",de(V.el,"aria-pressed",K===p.selected),de(V.el,"aria-label",p.date(O.date,"full")+(p.period==="hourly"?" "+p.date(O.date,"hour"):p.period==="twice_daily"?" "+(O.is_daytime===!1?p.labels.night:p.labels.day):"")+" · "+p.conditionName(O.condition)+" · "+p.labels.maximum+" "+V.high.textContent+(p.period==="hourly"?"":" · "+p.labels.minimum+" "+V.low.textContent)+" "+F)}),p.entries.slice(H.length).forEach(O=>{O.el.hidden=!0}),p.forecast.hidden=!H.length,p.status.hidden=!!H.length,Ae(p.status,p.labels[p.phase]||p.labels.empty),p.detail.hidden=p.layout==="strip"||p.options.show_details===!1||!H.length,H.length){let O=H[p.selected];Ae(p.detailTitle,(p.period==="hourly"?p.date(O.date,"hour"):p.date(O.date,"full"))+(p.period==="twice_daily"?" · "+(O.is_daytime===!1?p.labels.night:p.labels.day):"")+" · "+p.conditionName(O.condition));let K={precipitation_probability:{icon:"water-outline",unit:"%",name:p.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:p.weather?.attributes?.precipitation_unit||"",name:p.labels.precipitation},wind_speed:{icon:"weather-windy",unit:p.weather?.attributes?.wind_speed_unit||"",name:p.labels.wind_speed}};for(let[V,se]of Object.entries(K)){let fe=p.detailNodes[V];if(!fe){let le=ee("span","sw-detail-metric"),oe=ee("ha-icon"),ve=ee("span");de(oe,"icon","mdi:"+se.icon),de(oe,"aria-hidden","true"),le.append(oe,ve),C.appendChild(le),fe=p.detailNodes[V]={el:le,value:ve}}let ce=Z(O[V]);fe.el.hidden=ce===null,Ae(fe.value,(ce===null?"—":He(p.hass,O[V]))+(ce===null||!se.unit?"":" "+se.unit)),de(fe.el,"aria-label",se.name+" · "+fe.value.textContent),de(fe.el,"title",se.name)}}},p}function bs(e){oi.get(e)?.dispose(),oi.delete(e)}function xs(e,t,n){let i=oi.get(e),a=!i;i||(i=td(e),oi.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,Z(i.options.count)??(i.layout==="strip"?3:6))));let s=ri(n),o=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[s,o,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=s,i.numberFormat=o,i.timeZone=l;let d=s.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let h=i.options.entity||t.entity,g=n.connection;(i.entity!==h||i.connection!==g)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=h,i.connection=g,i.period=null,g?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[h];let m=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,x])=>m&x).map(([x])=>x),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),ai(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var ys=`
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --swr-surface: ${U.background};
  --swr-accent: var(--signature-wind-rose-color,#4db6ac);
  --swr-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --swr-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--swr-surface)));
  font-family: ${U.fontFamily};
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: ${U.radius};
  border: ${U.border};
  box-shadow: ${U.shadow};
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

`;var si=new WeakMap;function nd(e,t){let n=Z(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function vs(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=Z(a.lu??a.lc),s=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(s)&&(n.length&&n[n.length-1].time>s&&(i=!1),n.push({time:s,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function id(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:s=null,calmThreshold:o=0}){let l=vs(e?.[i],C=>nd(C,r)),c=a?vs(e?.[a],Z):[],d=Array(16).fill(0),h=Array.from({length:16},()=>Array(4).fill(0)),g=Array(16).fill(0),m=Array(16).fill(null),x=0,f=0,b=t,v=null,w=null,_=0,S=0;for(;b<n;){for(;x<l.length&&l[x].time<=b;)v=l[x++].value;for(;f<c.length&&c[f].time<=b;)w=c[f++].value;let C=Math.min(n,l[x]?.time??n,c[f]?.time??n),A=C-b;if(!a||w!==null&&w>=0){if(a&&w<=o)_+=A;else if(v!==null){let p=Math.round(v/22.5)%16;if(d[p]+=A,S+=A,a&&A>0&&(g[p]+=w*A,m[p]=Math.max(m[p]??w,w),s!==null)){let L=w*s;h[p][L<5?0:L<10?1:L<20?2:3]+=A}}}b=C}let z=S?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:h,speedTotals:g,speedMaxima:m,wind:S,calm:_,covered:S+_,dominant:z,start:t,end:n}}function ad(e){let t=ii(e,ys),n=ee("div","swr-card"),i=ee("div","swr-toolbar"),a=ee("div","swr-tabs");de(a,"role","group"),i.append(a);let r=ee("div","swr-chart"),s=ee("svg","swr-svg",!0);de(s,"viewBox","0 0 320 320"),de(s,"role","group");for(let k of[39,79,118]){let N=ee("circle","swr-grid",!0);de(N,"cx",160),de(N,"cy",160),de(N,"r",k),s.append(N)}let o=ee("path","swr-grid",!0);de(o,"d","M 160 42 V 278 M 42 160 H 278"),s.append(o);let l=Array.from({length:16},()=>Array.from({length:4},(k,N)=>{let P=ee("path","swr-band swr-band-"+N,!0);return de(P,"aria-hidden",!0),s.append(P),P})),c=Array.from({length:16},()=>{let k=ee("path","swr-sector",!0);return de(k,"role","button"),s.append(k),k}),d=[[160,22],[298,160],[160,298],[22,160]].map(([k,N])=>{let P=ee("text","swr-cardinal",!0);return de(P,"x",k),de(P,"y",N),s.append(P),P}),h=ee("div","swr-tooltip");de(h,"role","status"),h.hidden=!0,r.append(s,h);let g=ee("div","swr-legend");de(g,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((k,N)=>{let P=ee("div","swr-legend-item"),I=ee("span","swr-swatch swr-band-"+N),D=ee("span");return de(I,"aria-hidden",!0),Ae(D,k),P.append(I,D),g.append(P),D}),x=ee("div","swr-legend-unit");Ae(x,"km/h"),g.append(x);let f=ee("div","swr-status");de(f,"role","status");let b=ee("div","swr-footer"),v=ee("div"),w=ee("div","swr-frequency"),_=ee("div","swr-calm"),S=ee("div","swr-label"),z=ee("div","swr-value");v.append(S,z);let C=ee("div","swr-label"),A=ee("div","swr-value");w.append(C,A);let p=ee("div","swr-label"),L=ee("div","swr-value");_.append(p,L),b.append(v,w,_),n.append(i,r,g,f,b),t.append(n);let y={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:s,sectors:c,bands:l,cardinals:d,tooltip:h,legend:g,legendLabels:m,status:f,footer:b,dominantLabel:S,dominantValue:z,frequencyLabel:C,frequencyValue:A,calm:_,calmLabel:p,calmValue:L,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};y.clearTimer=()=>{clearTimeout(y.timer),y.timer=null},y.active=()=>!y.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let j=y.active();return y.resize=new ResizeObserver(()=>{let k=y.active();j!==k&&(j=k,k?y.load():y.clearTimer())}),y.resize.observe(t),y.schedule=()=>{if(y.clearTimer(),y.active()&&y.directionEntity&&typeof y.hass.callWS=="function"){let k=y.cache.get(y.period),N=y.retryAt||(k?.loadedAt||Date.now())+y.refresh*1e3,P=y.inFlight?y.refresh*1e3:Math.max(1e3,N-Date.now());y.timer=setTimeout(()=>{y.active()&&y.load()},P)}},y.dispose=()=>{y.disposed=!0,y.generation++,y.clearTimer(),y.cache.clear(),y.resize.disconnect(),y.connection?.removeEventListener?.("ready",y.retryHistory),document.removeEventListener("visibilitychange",y.visibility),t.remove()},y.retryHistory=()=>{y.phase!=="error"||y.disposed||(y.retryAt=0,y.load())},y.visibility=()=>{document.hidden?y.clearTimer():y.active()&&y.load()},document.addEventListener("visibilitychange",y.visibility),n.addEventListener("click",k=>{k.stopPropagation()}),r.addEventListener("click",k=>{c.includes(k.target)||(y.selected=null,y.hovered=null,y.render())}),c.forEach((k,N)=>{let P=()=>{y.hovered=null,y.selected=y.selected===N?null:N,y.render()};k.addEventListener("pointerenter",I=>{I.pointerType!=="touch"&&(y.hovered=N,y.render())}),k.addEventListener("pointerleave",()=>{y.hovered=null,y.render()}),k.addEventListener("click",I=>{I.stopPropagation(),P()}),k.addEventListener("keydown",I=>{I.key==="Enter"||I.key===" "?(I.preventDefault(),I.stopPropagation(),P()):I.key==="Escape"&&(y.selected=null,y.hovered=null,y.render())})}),y.load=async()=>{if(y.clearTimer(),!y.active())return;if(!y.directionEntity||typeof y.hass.callWS!="function"){y.phase="configuration",y.render();return}let k=y.period,N=y.cache.get(k);if(N&&Date.now()-N.loadedAt<y.refresh*1e3){y.phase="ready",y.render(),y.schedule();return}if(y.retryAt>Date.now()){y.render(),y.schedule();return}if(y.inFlight){y.schedule();return}let P=++y.generation,I=Date.now(),D=I-k*36e5;y.inFlight=!0,y.phase=N?"ready":"loading",y.render();try{let me=await y.hass.callWS({type:"history/history_during_period",start_time:new Date(D).toISOString(),end_time:new Date(I).toISOString(),entity_ids:[...new Set([y.directionEntity,y.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(y.disposed||P!==y.generation)return;y.cache.set(k,{data:id(me,D,I,y),loadedAt:Date.now()}),y.retryAt=0,y.phase="ready"}catch{if(y.disposed||P!==y.generation)return;y.phase="error",y.retryAt=Date.now()+y.refresh*1e3}finally{!y.disposed&&P===y.generation&&(y.inFlight=!1,y.render(),y.schedule())}},y.format=k=>y.number.format(k),y.duration=(k,N=!1)=>{let P=Math.round(k/6e4);return P<60?y.format(P)+" min":y.format(Math.floor(P/60))+" h"+(P%60?" "+(N?y.format(P%60).padStart(2,y.format(0)):y.format(P%60)+" min"):"")},y.sectorPath=(k,N,P=6)=>{let I=(te,F)=>{let T=(F-90)*Math.PI/180;return[160+te*Math.cos(T),160+te*Math.sin(T)].map(R=>R.toFixed(2)).join(" ")},D=k*22.5-9.5,me=k*22.5+9.5;return"M "+I(P,D)+" L "+I(N,D)+" A "+N.toFixed(2)+" "+N.toFixed(2)+" 0 0 1 "+I(N,me)+" L "+I(P,me)+" A "+P.toFixed(2)+" "+P.toFixed(2)+" 0 0 0 "+I(P,D)+" Z"},y.render=()=>{if(y.disposed)return;let k=[y.phase,y.period,y.cache.get(y.period)?.loadedAt,y.selected,y.hovered,y.formatKey,y.inFlight,y.showPeriodButtons].join("|");if(y.renderKey===k)return;y.renderKey=k,i.hidden=!y.showPeriodButtons,Ae(S,y.labels.dominant),Ae(C,y.labels.frequency),Ae(p,y.labels.calmShort),_.hidden=!y.speedEntity,de(b,"data-has-calm",!!y.speedEntity),de(a,"aria-label",y.labels.period),de(s,"aria-label",y.labels.rose),[1,24,168].forEach((te,F)=>{let T=y.tabNodes[F];T||(T=ee("button","swr-tab"),T.type="button",a.append(T),y.tabNodes[F]=T,T.addEventListener("click",R=>{R.stopPropagation(),y.period!==te&&(y.period=te,y.selected=null,y.hovered=null,y.generation++,y.inFlight=!1,y.retryAt=0,y.load())})),Ae(T,y.labels.tabs[F]),de(T,"aria-pressed",y.period===te)}),d.forEach((te,F)=>Ae(te,y.labels.cardinals[F]));let N=y.cache.get(y.period),P=N?.data,I=y.phase==="ready"&&P?.wind>0;r.hidden=!I,f.hidden=I,h.hidden=!0;let D=I&&y.speedEntity&&y.speedFactor!==null;if(g.hidden=!D,de(s,"data-speed-bands",!!D),de(g,"aria-label",y.labels.speedBands),de(n,"aria-busy",!!y.inFlight),Ae(f,y.phase==="ready"?P?.calm>0?y.labels.calm:y.labels.empty:y.labels[y.phase]||y.labels.loading),Ae(z,I?y.labels.directions[P.dominant]:y.phase==="ready"&&P?.calm>0?y.labels.calmShort:"—"),Ae(A,I?y.format(P.bins[P.dominant]/P.wind*100)+" %":"—"),Ae(L,y.speedEntity&&y.phase==="ready"&&P?.covered>0?y.duration(P.calm,!0):"—"),de(b,"title",P&&y.phase==="ready"?y.labels.coverage+" "+y.duration(P.covered)+" / "+y.duration(P.end-P.start)+(y.speedEntity?" · "+y.labels.calmShort+" "+(P.covered>0?y.duration(P.calm):"—"):""):""),de(b,"aria-description",b.getAttribute("title")),!I)return;let me=y.formatKey+"|"+y.speedUnit+"|"+!!D;if(y.chartData!==P||y.chartKey!==me){y.chartData=P,y.chartKey=me;let te=Math.max(...P.bins);y.sectorDetails=c.map((F,T)=>{let R=P.bins[T],B=R/P.wind*100,H=y.labels.directions[T]+" · "+y.format(B)+" %",Q=y.speedEntity&&R?`
`+y.labels.mean+" : "+y.format(P.speedTotals[T]/R)+(y.speedUnit?" "+y.speedUnit:"")+`
`+y.labels.maximum+" : "+y.format(P.speedMaxima[T])+(y.speedUnit?" "+y.speedUnit:""):"",ie=H+" · "+y.duration(R)+Q,J=0,O=K=>Math.sqrt(36+13888*K/te);return l[T].forEach((K,V)=>{let se=D?P.speedBins[T][V]:0;de(K,"d",se?y.sectorPath(T,O(J+se),O(J)):""),J+=se}),de(F,"d",R?y.sectorPath(T,Math.sqrt(36+13888*R/te)):""),de(F,"tabindex",R?0:-1),de(F,"aria-hidden",!R),de(F,"aria-label",ie),Q?H+`
`+y.labels.duration+" : "+y.duration(R)+Q:ie})}c.forEach((te,F)=>{de(te,"aria-pressed",y.selected===F),(y.hovered??y.selected)===F&&P.bins[F]&&(Ae(h,y.sectorDetails[F]),h.hidden=!1)})},y}function ws(e){si.get(e)?.dispose(),si.delete(e)}function _s(e,t,n){let i=si.get(e);i||(i=ad(e),si.set(e,i)),i.hass=n;let a=t,r=t.entity,s=a.speed_entity||null,o=String(n.states[s]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[o.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,d=a.show_period_buttons!==!1,h=[r,s,o].join("|"),g=i.connection!==n.connection;g&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==h||g)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=h,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=s,i.speedUnit=o,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let m=ri(n),x=m.toLowerCase().startsWith("fr"),f=n.locale?.number_format,b=m+"|"+f;i.formatKey!==b&&(i.number=Ie(n,1),i.formatKey=b),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let v=h+"|"+c;i.active()?i.loadKey!==v||!i.timer&&!i.inFlight?(i.loadKey=v,i.load()):i.render():i.clearTimer(),ai(i,n,t)}var ks=`:host {display:block; min-width:0}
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
  border-radius: ${U.radius} !important;
  border: ${U.border} !important;
  box-shadow: ${U.shadow};
  background: ${U.background};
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
  font-family: ${U.fontFamily};
  color:var(--primary-text-color);
  font-weight:var(--signature-font-weight-normal,400);
  --sf-surface: ${U.background};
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
`;var li=[1,2,3,4,5,6],rd=0;function _e(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function cn(e,t){e.textContent!==t&&(e.textContent=t)}function Ne(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&_e(i,"class",t),i}var za=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function zs(e,t,n){let i=n/(za(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function od(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,za(t,a)*.78,za(a,n)*.56),s=zs(a,t,r),o=zs(a,n,r);i+=` L${s.join(" ")} Q${a.join(" ")} ${o.join(" ")}`}return`${i} L${n.join(" ")}`}function sd(e,t){let n=Ne("g","sf-edge",!0),i=Ne("defs",void 0,!0),a=Ne("linearGradient",void 0,!0);_e(a,"id",t+"-light");for(let[c,d]of[["0%","0"],["66%",".88"],["100%","1"]]){let h=Ne("stop","sf-reflection-color",!0);_e(h,"offset",c),_e(h,"stop-opacity",d),a.appendChild(h)}let r=Ne("mask",void 0,!0);_e(r,"id",t+"-mask"),_e(r,"maskUnits","userSpaceOnUse");for(let[c,d]of[["x",0],["y",0],["width","100%"],["height","100%"]])_e(r,c,d);let s=Ne("path","sf-mask-stroke",!0);r.appendChild(s),i.append(a,r);let o=Ne("path","sf-line",!0),l=Ne("g","sf-reflections",!0);return _e(l,"mask",`url(#${t}-mask)`),n.append(i,o,l),e.appendChild(n),{group:n,line:o,maskStroke:s,pulses:l,gradient:t+"-light",particles:[]}}function Ss(e){let t=Ne("style");t.textContent=ks;let n=Ne("ha-card"),i=Ne("div","sf-canvas");_e(i,"role","group");let a=Ne("svg","sf-wires",!0);_e(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},s="signature-flow-"+ ++rd,o=g=>{g.key==="Tab"&&_e(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",o,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",d=g=>{let m=(g.animation?.currentTime??0)%1e3/1e3;return g.motionDirection<0?1-m:m},h=(g,m)=>{g.animation.currentTime=Math.min((g.motionDirection<0?1-m:m)*1e3,999.9999)};r.updateMotion=g=>{let m=!!(g.direction&&!g.hidden&&g.length&&g.speed),x=r.motionPreference?.matches;if(!m||x){g.particles.forEach(z=>{_e(z.flow,"display","none"),x?(z.animation?.cancel(),z.animation=null):z.animation&&z.animation.playState!=="paused"&&z.animation.pause()});return}if(!c||document.hidden){for(let{animation:z}of g.particles)z&&z.playState!=="paused"&&z.pause();return}let f=Math.min(24,Math.max(8,g.length*.6)),b=Math.min(g.demand,Math.max(1,Math.floor(g.length/(f+12)))),v=g.count!==b||g.spacedLength!==g.length,w=g.particles[0]?.animation?d(g.particles[0]):0;for(;g.particles.length<b;){let z=Ne("g","sf-flow",!0),C=Ne("rect","sf-reflection",!0);_e(C,"fill",`url(#${g.gradient})`),_e(C,"y",-2.7),_e(C,"height",5.4),_e(C,"rx",2.7),z.appendChild(C),z.style.setProperty("offset-path",g.motion),g.pulses.appendChild(z),g.particles.push({flow:z,reflection:C})}let _=g.direction<0?"reverse":"normal",S=g.speed/g.length;g.particles.forEach((z,C)=>{if(_e(z.flow,"display",C<b?"inline":"none"),C>=b){z.animation&&z.animation.playState!=="paused"&&z.animation.pause();return}_e(z.reflection,"width",f),_e(z.reflection,"x",2.7-f);let A=v||!z.animation?(w+C/b)%1:d(z);z.animation?(z.motionDirection!==g.direction||v)&&(z.motionDirection!==g.direction&&z.animation.effect.updateTiming({direction:_}),z.motionDirection=g.direction,h(z,A)):(z.animation=z.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:_}),z.motionDirection=g.direction,z.rate=null,h(z,A)),z.rate!==S&&(z.animation.updatePlaybackRate(S),z.rate=S),z.animation.playState==="paused"&&z.animation.play()}),g.count=b,g.spacedLength=g.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=g=>{typeof requestAnimationFrame=="function"&&((g===void 0?li:[g]).forEach(m=>r.fitTargets.add(m)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let m=[...r.fitTargets].filter(b=>!r.nodes[b].el.hidden),x=m.map(b=>r.nodes[b]);r.fitTargets.clear(),x.forEach(b=>{b.number.style.fontSize=""});let f=x.map(b=>{let v=b.number.getBoundingClientRect().width,w=b.value.parentElement.getBoundingClientRect().width-b.unit.getBoundingClientRect().width-2;return v>w&&w>0?parseFloat(getComputedStyle(b.value).fontSize)*w/v:null});x.forEach((b,v)=>{f[v]!==null&&(b.number.style.fontSize=f[v]+"px")}),r.updateLeftConnections(m)})))},r.updateLeftConnections=(g=[1,2,3])=>{if(!r.center)return;let m=g.filter(w=>[1,2,3].includes(w)&&!r.edges[w].hidden&&(w===2||i.classList.contains("sf-narrow")));if(!m.length)return;let{x,y:f}=r.center,b=i.getBoundingClientRect().left;m.map(w=>{let _=r.nodes[w],S=w===2?f:r.center[w],z=(_.unit.textContent?_.unit:_.number).getBoundingClientRect().right,C=Math.min(x-10,z-b+12);return[w,w===2?[[C,f],[x,f]]:[[C,S],[x,S],[x,f]]]}).forEach(([w,_])=>r.route(w,_))},r.draw=()=>{let g=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",g);let m=i.getBoundingClientRect();if(!m.width||!m.height)return;let x=m.width-(g?8:0);i.classList.toggle("sf-narrow",x<460),i.classList.toggle("sf-small",x<352);let f=A=>{let p=r.nodes[A].el.getBoundingClientRect();return{left:p.left-m.left,right:p.right-m.left,top:p.top-m.top,bottom:p.bottom-m.top,cx:(p.left+p.right)/2-m.left,cy:(p.top+p.bottom)/2-m.top}},b=f(1),v=f(3),w=f(5),_=m.width/2,S=m.height*r.middlePosition/100;r.center={x:_,y:S,1:b.cy,3:v.cy},_e(a,"viewBox","0 0 "+m.width+" "+m.height);let z=r.route=(A,p)=>{let L=r.edges[A],y=od(p);if(L.line.getAttribute("d")===y)return;let j=L.length&&L.points?.length===p.length&&L.points.slice(1).every((I,D)=>I[0]===p[D+1][0]&&I[1]===p[D+1][1]),k=L.particles[0],N=j&&k?.animation?(1-d(k))*L.length:null;_e(L.line,"d",y),_e(L.maskStroke,"d",y);let P='path("'+y+'")';L.motion=P,L.particles.forEach(I=>I.flow.style.setProperty("offset-path",P)),L.length=L.line.getTotalLength(),L.points=p,N!==null&&L.length&&h(k,Math.max(0,Math.min(1,1-N/L.length))),r.updateMotion(L)},C=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!C&&z(1,[[_,b.bottom],[_,S]]),r.updateLeftConnections(),r.edges[5].hidden||z(5,[[_,S],[w.left,S]]),!r.edges[3].hidden&&!C&&z(3,[[_,v.top],[_,S]]);for(let A of[4,6]){if(r.edges[A].hidden)continue;let p=f(A);if(A===4){let L=r.nodes[A],y=Math.max(0,L.label.getBoundingClientRect().top-m.top-p.top),j=Math.max(L.number.getBoundingClientRect().bottom,L.unit.textContent.trim()?L.unit.getBoundingClientRect().bottom:-1/0,L.secondary.textContent.trim()?L.secondary.getBoundingClientRect().bottom:-1/0)-m.top,k=Math.max(0,p.bottom-j-y);z(A,[[p.cx,p.bottom-k],[p.cx,w.top-k]])}else z(A,[[p.cx,p.top],[p.cx,w.bottom]])}r.fitValues(),_e(r.junction,"cx",_),_e(r.junction,"cy",S)};for(let g of li){let m=Ne("div","sf-node sf-slot-"+g),x=Ne("span","sf-icon"),f=Ne("ha-icon");f.setAttribute("aria-hidden","true"),x.appendChild(f),x.appendChild(Ne("ha-ripple"));let b=Ne("span","sf-content"),v=Ne("span","sf-label"),w=Ne("span","sf-value"),_=Ne("span"),S=Ne("span","sf-unit");w.append(_,S);let z=Ne("span","sf-secondary");for(let C of[m,w,z])C.dataset.pinIndex=String(g);b.append(v,w,z),m.append(x,b),i.appendChild(m),r.nodes[g]={el:m,icon:f,label:v,value:w,number:_,unit:S,secondary:z,iconBox:x},r.edges[g]=sd(a,s+"-"+g)}return r.junction=Ne("circle","sf-junction",!0),_e(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(g=>{let{intersectionRect:m}=g.at(-1),x=m.width>0&&m.height>0;c!==x&&(c=x,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",o,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(g=>g.particles.forEach(m=>m.animation?.cancel()))},r}var Aa=(e,t,n)=>Math.min(n,Math.max(t,e)),ci=new WeakMap,Es=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function ld(e,t){if(typeof e!="string")return;if(Es.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function As(e,t,n,i,a){let r=n[i],s=ld(r,a),o=s&&e.states?.[s],l=typeof r=="string"&&Es.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,d,h="";if(l){let g=Z(o?.state),m=g===null?null:Z(g*(Z(i==="primary"?t.primary_scale:1)??1));if(m!==null)d=m===g?Pe(e,s).value:He(e,m,s),h=String(c??o.attributes?.unit_of_measurement??"");else{let x=!o||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(o.state),f=(e.locale?.language||e.language||"").startsWith("fr");d=x?i==="primary"?"—":f?"Indisponible":"Unavailable":o.state}}else{let g=t[i];d=String((g&&typeof g=="object"?g.text:g)??"").trim(),d?h=String(c??""):i==="primary"&&(d="—")}return{entity:s,state:o,direct:l,value:d,unit:h}}function cd(e,t,n,i){let a=n.direct?n.state:void 0,r=Z(a?.state),s=Z(e.primary_scale)??1,o=r===null?null:Z(r*s*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,Z(e.deadband)??0),d=e.animate===!1||o===null||Math.abs(o)<=c?0:Math.sign(o),h=(S,z)=>Z(e.animation?.[S])??Z(t.animation?.[S])??z,g=Aa(Math.floor(h("max_arrows",5)),1,12),m=Math.max(1,h("reference",1e4)),x=l==="kW"?1e3:l==="MW"?1e6:1,f=Math.min(1,Math.abs(o??0)*x/m),b=1+(g-1)*f,v=i===void 0||Math.abs(b-i)>.6?Math.round(b):i,w=Math.max(1,h("speed",24)),_=d?Math.round(w*(1+1.6*Math.sqrt(f))):w;return{direction:d,demand:Aa(v,1,g),speed:_}}function Sa(e,t,n,i,a,r){let s=i?{action:"more-info"}:{action:"none"},o={tap_action:a[r+"tap_action"]??s,hold_action:a[r+"hold_action"]??s,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};ye(e,t,n,i,o);let l=Object.values(o).some(c=>(c?.action??c)!=="none");return _e(e,"aria-disabled",!l),_e(e,"tabindex",(o.tap_action.action??o.tap_action)==="none"?-1:0),l}function Cs(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:gn(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&Ee(t,n,i),e.badge&&e.iconBox.append(e.badge))}function Ms(e,t,n,i=t){let a=ci.get(e);(!a||a.host.parentNode!==e)&&(Ca(e),a=Ss(e),ci.set(e,a));let r=a.hass,s=a.config===t&&a.original===i&&r&&r.language===n.language&&zt(r,n)&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let o=t.slots||{},l=f=>!!(o[f]&&o[f].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),h=l(3)||l(6),g=d===h?50:d?75:25,m=Aa(Z(t.height)??310,280,600),x=!a.drawn||g!==a.middlePosition||m!==a.height;a.middlePosition=g,a.height=m,a.host.style.setProperty("--sf-full-height",m+"px"),_e(a.host,"data-sf-rows",1+Number(d)+Number(h)),a.canvas.style.setProperty("--sf-middle-position",g+"%"),_e(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let f of li){let b=a.nodes[f],v=a.edges[f],w=o[f]||{},_=i.slots?.[f]||w,S=!l(f),z=S||[4,6].includes(f)&&!l(5);if((b.el.hidden!==S||v.hidden!==z)&&(x=!0),b.el.hidden=S,v.hidden=z,_e(v.group,"display",z?"none":"inline"),S){v.wasHidden=!0,a.updateMotion(v);continue}if(s&&b.sourceIds&&b.sourceIds.every((D,me)=>n.states?.[D]===b.sourceStates[me])){Cs(b,n,t,b.sourceIds);continue}let C=As(n,w,_,"primary",t.entity),A=As(n,w,_,"secondary",t.entity),p=A.value+(A.unit?" "+A.unit:""),L=String(w.name??C.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+f),y=he(w.color,"var(--secondary-text-color, #676767)"),j=w.icon||C.state?.attributes?.icon||"mdi:flash",k=cd(w,t,C,v.demand),N=v.wasHidden!==z||v.direction!==k.direction||v.speed!==k.speed||v.demand!==k.demand;Object.assign(v,k,{wasHidden:z}),b.el.style.getPropertyValue("--sf-color")!==y&&(b.el.style.setProperty("--sf-color",y),v.group.style.setProperty("--sf-color",y)),(b.number.textContent!==C.value||b.unit.textContent!==(C.unit?" "+C.unit:""))&&a.fitValues(f),f===4&&b.secondary.textContent!==p&&(x=!0),cn(b.label,L),cn(b.number,C.value),cn(b.unit,C.unit?" "+C.unit:""),cn(b.secondary,p),_e(b.secondary,"title",p),_e(b.icon,"icon",j),_e(v.group,"data-direction",k.direction),N&&a.updateMotion(v);let P=[...new Set([C.entity,A.entity].filter(Boolean))];b.sourceIds=P,b.sourceStates=P.map(D=>n.states?.[D]),Cs(b,n,t,P),_e(b.el,"aria-label",[L,C.value+(C.unit?" "+C.unit:""),p].filter(Boolean).join(" · ")),_e(b.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+L),Sa(b.el,n,e.host,C.entity,w,""),Sa(b.value,n,e.host,C.entity,w,"primary_");let I=Sa(b.secondary,n,e.host,A.entity,w,"secondary_");b.secondary.classList.toggle("sf-detail",!!p&&I),p||_e(b.secondary,"tabindex",-1)}Fe(a.host,n,t,Ce(i)),_e(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),x&&a.draw(),a.drawn=!0}function Ca(e){ci.get(e)?.dispose(),ci.delete(e)}var Yt=new WeakMap,di={action:"more-info"},Ls=kn+Nt+`
:host([hidden]),[hidden]{display:none!important}
ha-card.equipment{display:block;position:relative;padding:0;min-height:0}
ha-card.hue-scene,ha-card.hue-brightness{border:0}
ha-card:is(.hue-scene,.hue-brightness)::after{content:'';position:absolute;inset:0;border:${U.border};border-radius:inherit;pointer-events:none}
.preset-main{width:100%;min-width:0;min-height:44px;text-align:start}
.name{white-space:normal;overflow-wrap:anywhere;font-weight:var(--signature-font-weight-semibold,600)}
.state{font-size:var(--signature-secondary-font-size,13px);color:var(--secondary-text-color);white-space:pre-line}
.hue-tile{width:100%;position:relative;display:grid;justify-items:center;align-content:center;overflow:hidden;border-radius:${U.radius};box-sizing:border-box}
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
`;function dn(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function ui(e){let t=Yt.get(e);t&&(Yt.delete(e),t.delegated&&Cn(e))}function dd(e,t){let n=Yt.get(e);if(n&&n.kind===t)return n;ui(e);let i=u("style");i.textContent=Ls;let a=u("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},Yt.set(e,n),n}function ud(e,t,n){let i=Ce(t);e.badge??=u("span","badge-slot",e.card);let a=Ee(n,t,i);e.badge.replaceChildren(...a?[a]:[]),Fe(e.card,n,t,i)}function pd(e,t,n){let i=Yt.get(e);if(i?.kind!=="animation"&&(ui(e),i={kind:"animation",delegated:!0,root:e},Yt.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,s)=>{i.animations[s]&&(a[s]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=js(n,t)),An(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=u("style","",e),i.style.textContent=Ls),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let s=e.querySelector('[data-pin-index="'+(r+1)+'"]');s&&(s.setAttribute("aria-checked",String(a==="hue-animation-stop")),s.disabled=a==="hue-animation-disabled")})}function Ns(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&!!n?.states?.[e.selection_entity]&&n.states[e.selection_entity].state===(e.name??t?.attributes?.friendly_name)&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function md(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function Ps(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function js(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return $e(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let s=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?s?"Éteinte":"Off":Number.isFinite(r)?Ps(a)+" %":s?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?$e(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function hd(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function Ts(e,t,n){let i=u("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?G("mdi:lightbulb"):null;a&&i.append(a);let r=u("span","name",i),s=t==="light"?u("span","state",i):null;return{button:i,name:r,state:s,icon:a,mode:t}}function qs(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:s}=Ns(n,a,i),o=n.name??a?.attributes?.friendly_name??n.entity??"";M(e.name,o),e.button.disabled=!r,e.button.setAttribute("aria-label",o);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",md(n.palette)),e.button.setAttribute("aria-pressed",String(s)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:di;else{e.state.hidden=n.show_state===!1,M(e.state,js(i,n));let c=kt(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?a?.state==="on"?he(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=he(n.icon_color,c?"rgb("+c.join(",")+")":d),pn(e.icon,!!c,i.themes?.darkMode),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:di}ye(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function gd(e,t,n,i){e.card.setAttribute("role","group"),e.card.setAttribute("aria-label",n.name??dn(i,"Scènes","Scenes"));let a=n.items??[],r=e.rows??=[];for(;r.length>a.length;)r.pop().button.remove();a.forEach((s,o)=>{let l=r[o];if(!l){l=r[o]=Ts(e.card,"scene",o+1),l.button.className="scene-choice";let c=u("span","swatch");c.setAttribute("aria-hidden","true"),l.button.prepend(c)}qs(l,t,{selection_entity:n.selection_entity,selection_light:n.selection_light,tap_action:n.tap_action,double_tap_action:n.double_tap_action,hold_action:n.hold_action??di,...s},i)})}function Fs(e,t,n,i,a){return fn(n,i,r=>{let s=e.config.entity,o=a(s,r);return o?Se(e.hass,t,s,o,n):!1})}function Ea(e,t){return e.mode==="brightness"&&e.brightness_style==="graduated"&&e.entity?.startsWith("light.")&&_t(t)}function fd(e,t){let n=c=>`color-mix(in srgb,hsl(${c} 100% 50%) 90%,var(--ink))`,i=Ye(e.wrap,{intervals:20,markColor:c=>n(c*360)}),{input:a,scale:r}=i;r.classList.add("hue-scale"),a.dataset.pinIndex="3",i.setBounds(0,360,1);function s(c,d){r.toggleAttribute("data-unset",c==null),r.style.setProperty("--tone",n(c??0)),i.paint(c??0,c==null?dn(e.hass,"Aucune teinte","No hue"):c+"°",d)}let o=(c,d)=>({action:"perform-action",perform_action:"light.turn_on",target:{entity_id:c},data:{hs_color:[d,100]}}),l=Fs(e,t,a,s,o);return a.addEventListener("pointerup",c=>{if(c.button!==0||a.disabled||!r.hasAttribute("data-unset"))return;let d=e.config.entity;Se(e.hass,t,d,o(d,0),a)!==!1&&s(0)}),(c,d)=>{let h=c.attributes.hs_color,m=c.state==="on"&&Number.isFinite(h?.[0])&&h[1]>0?Math.round(h[0]):null,x=m===0&&a.valueAsNumber===360?360:m;l(x,!["on","off"].includes(c.state),dn(e.hass,"Teinte","Hue")+" · "+d)}}function bd(e,t,n,i){let a=u("div","brightness",e),r=u("div","brightness-header",a),s=u("button","preset-main",r),o=G("mdi:lightbulb");u("span","icon",s).append(o);let l=u("span","name",s),c=u("output","",s),d=u("button","switch",r);d.setAttribute("role","switch"),d.dataset.pinIndex="2",a.classList.toggle("graduated",n);let h=n?Ye(a,{intervals:20,majorEvery:5,labels:!0}):null,g=h?.input??u("input","solid",a);g.type="range",g.min="0",g.max="100",g.step="1",g.dataset.pinIndex="1";function m(f,b=!1){let v=f==null?"—":f+" %";h?h.paint(f??0,v,b):(b||(g.value=String(f??0)),g.style.setProperty("--brightness",g.value+"%"),g.setAttribute("aria-valuetext",v)),M(c,v)}let x={wrap:a,button:s,name:l,icon:o,power:d};return x.updateLevel=Fs(x,t,g,m,hd),i&&(x.updateHue=fd(x,t)),d.addEventListener("click",()=>{let f=x.config.entity,b=x.hass.states[f]?.state==="on";Se(x.hass,t,f,{action:"perform-action",perform_action:b?"light.turn_off":"light.turn_on",target:{entity_id:f}},d)}),x}function xd(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=Ps(a),{available:s}=Ns(n,a,i),o=a?.attributes?.supported_color_modes,l=!s||!String(n.entity).startsWith("light.")||Array.isArray(o)&&o.length>0&&o.every(d=>d==="onoff"||d==="unknown");e.wrap.style.setProperty("--accent",he(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let c=n.name??a?.attributes?.friendly_name??n.entity??"";M(e.name,c),e.power.hidden=n.show_power_switch!==!0,e.power.hidden||(e.power.disabled=!n.entity?.startsWith("light.")||!["on","off"].includes(a?.state),e.power.setAttribute("aria-checked",String(a?.state==="on")),e.power.setAttribute("aria-label",dn(i,"Marche/arrêt","Power")+" · "+(a?.attributes?.friendly_name||c))),e.updateLevel(r,l,dn(i,"Luminosité","Brightness")+" · "+c),e.updateHue?.(a,c),ye(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??di})}function Os(e,t,n){let i=t.mode||"light";if(i==="animation"){pd(e,t,n);return}let a=i==="brightness"&&t.brightness_style==="graduated",r=Ea(t,n.states?.[t.entity]),s=dd(e,"hue-"+i+(a?" graduated-control":"")+(r?" color-control":"")),o=e.host;i==="brightness"?(s.control??=bd(s.card,o,a,r),xd(s.control,o,t,n)):i==="scene_grid"?gd(s,o,t,n):(s.tile??=Ts(s.card,i==="scene"?"scene":"light"),qs(s.tile,o,t,n)),ud(s,t,n)}var pi=new WeakMap,Is=new WeakMap,$s=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function Ma(e){return Array.isArray(e)?e.map(Ma):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,Ma(e[t])])):e}function yd(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!$s(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:s,users:o,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(Ma(c));i.has(d)||i.set(d,c)}return i}function La(e,t){let n=pi.get(e);n&&(pi.delete(e),n.session?.remove(n,t))}function Ws(e){La(e,!1)}function Ds(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,s=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!s||!$s(i.users,a)){La(e,!0);return}let o=pi.get(e);if(o&&o.connection===s&&o.user===a&&o.admin===r&&o.options===i){o.config=t,o.hass=n;return}let l=yd(i,a,r),c=JSON.stringify([...l.keys()]);if(o&&o.connection===s&&o.user===a&&o.admin===r&&o.signature===c){Object.assign(o,{config:t,options:i,hass:n});return}La(e,!0);let d={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:s,signature:c};if(pi.set(e,d),!l.size)return;let h=Is.get(s);h||Is.set(s,h=new Map);let g=JSON.stringify([a,c]),m=h.get(g);if(!m){let x=e.ownerDocument?.defaultView||window;m=_r(s,a,[...l.values()],x,()=>{h.get(g)===m&&h.delete(g)}),h.set(g,m)}d.session=m,m.add(d),m.start(d)}var vd={compact:An,square:So,thermostat:xr,cover:Jr,humidifier:Qr,printer:mo,gauge:yo,details:_o,activities:To,room:hs,panel:gs,header:Go,navigation:Xo,weather:xs,wind_rose:_s,flow:Ms,hue:Os,schedule:Fr,heating:Hr},wd={compact:Cn,thermostat:yr,cover:Gr,humidifier:eo,printer:ho,activities:jo,room:ni,panel:ni,header:Qn,navigation:Qn,weather:bs,wind_rose:ws,flow:Ca,hue:ui,schedule:Or,heating:Kr},_d=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function kd(e,t){let n=["header","navigation"].includes(t)?ga(e):void 0,i=new Set([...Ce(e),...hn(e,n)]),a=new Set,r=!1;function s(o){if(!(!o||typeof o!="object")){o.condition==="location"&&(r=!0),o.condition==="screen"&&typeof o.media_query=="string"&&a.add(o.media_query);for(let[l,c]of Object.entries(o))["pin","reactions"].includes(l)||(_d(c)?i.add(c):typeof c=="object"&&s(c))}}return s(e),{ids:[...i],queries:a,location:r}}var Na=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static async getConfigElement(){return await import("./ha-signature-editor.js?v=0c5e64c76ed9c531"),document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return Oa(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;Ia(t,n),t=Fa(t,n),this._stop(),this._config=t,this._styles=[],this._fields=Wo(t,this._styles),this._watch=kd(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;if(t==="compact"&&this._config?.compact_mode==="metrics")return 2;if(t==="humidifier")return this._config?.light_entity?4:2;if(t==="hue"&&this._config?.mode==="scene_grid")return Math.max(1,Math.ceil((this._config.items?.length??0)/2));if(t==="hue"&&this._config?.mode==="brightness")return Ea(this._config,this._hass?.states?.[this._config.entity])?3:2;if(t==="printer"){let n=this._config??{},{pause:i,resume:a,stop:r}=on(this._hass?.entities,n.entity);return 1+(n.camera_entity?4:0)+(n.progress_entity||n.remaining_time_entity||n.end_time_entity||n.layer_entity||n.total_layers_entity||n.stage_entity||n.filament_weight_entity?1:0)+(n.nozzle_entity||n.bed_entity||n.chamber_entity?2:0)+(n.variant==="combined"?4*Math.ceil((n.ams_tray_entities?.length??0)/4):Math.ceil((n.ams_tray_entities?.length??0)/2))+(n.pause_action||n.resume_action||n.stop_action||!n.camera_entity&&n.light_entity||i||a||r?1:0)+(n.sections?.length??0)}return t==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):t==="gauge"?4+(this._config?.sections?.length??0):t==="heating"?3+(this._config?.items?.length??0):t==="schedule"?9:t==="details"?1+(this._config?.sections?.length??0):t==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return $a(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Ws(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],wd[this.constructor.kind]?.(this.shadowRoot),Ri(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){this._stop(),this._connection=t.connection,this._templates=Do(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()},t.entities),this._templateChanged=!0;let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(Ua(this._config,t.connection,o));for(let l of this._watch.queries){let c=matchMedia(l);c.addEventListener("change",o),this._listeners.push(()=>c.removeEventListener("change",o))}}if(!r&&i?.entities!==t.entities&&this._templates.refreshPrecision?.(t.entities),Cr(this,this._config,t),Ds(this,this._config,t),!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&zt(i,t)&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(o=>t.states[o]===i.states[o])&&(n!=="printer"||Object.values(on(t.entities,this._renderConfig?.entity)).every(o=>t.states[o]===i.states[o])))return;let s=Fo(this._styles,t);(this._templateChanged||s)&&(this._templateChanged=!1,this._renderConfig=this._fields.length||this._styles.length?structuredClone(this._templates.config):this._config,Oo(this._renderConfig,this._styles),this._fields.length&&ki(this._config,this._renderConfig)),this._last=t,vd[n](this.shadowRoot,this._renderConfig,t,this._config)}},Rs=window.customCards??=[],Bs=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(fi)){let r=bi(e);customElements.get(r)||customElements.define(r,class extends Na{static kind=e}),Rs.some(s=>s.type===r)||Rs.push({type:r,get name(){return"Signature "+(Bs()?t:n)},get description(){return Bs()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
