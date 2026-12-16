/*! Signature Cards v6.36.1 | GPL-3.0-only */
var Vo={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},Rt=new Map;function Le(e,t,n=0){let i=e.locale?.number_format,a=i==="system"?void 0:Vo[i]??e.locale?.language??e.language,r=i!=="none",o=[a,r,n,t].join("|"),s=Rt.get(o);return s||(s=new Intl.NumberFormat(a,{minimumFractionDigits:n,maximumFractionDigits:t,useGrouping:r,signDisplay:"negative"}),Rt.size>=48&&Rt.clear(),Rt.set(o,s)),s}function Fn(e,t){let n=e.states?.[t]?.attributes,i=e.entities?.[t]?.display_precision??n?.display_precision??n?.suggested_display_precision;return Number.isInteger(i)&&i>=0&&i<=20?i:void 0}function je(e,t,n,i){let a=Fn(e,n);if(a!=null)return Le(e,a,a).format(t);let r=Math.min(20,String(t).split(/[eE]/)[0].split(".")[1]?.length??0);return Le(e,i??20,i==null?r:0).format(t)}var Ki={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function ie(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Ki,i)?`var(--${i}-color, ${Ki[i]})`:globalThis.CSS?.supports("color",n)?n:t}function H(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Ji(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}var Ui=new WeakMap;function Ho(e){let t=Ui.get(e);if(t&&t.source.length===e.length&&t.source.every((a,r)=>a.value===e[r]?.value&&a.color===e[r]?.color))return t.stops;let n=[],i=[];for(let a of e){let r=a?.value,o=a?.color;n.push({value:r,color:o});let s=H(r),l=Ji(o);s!==null&&l&&i.push({at:s,rgb:l})}return i.sort((a,r)=>a.at-r.at),Ui.set(e,{source:n,stops:i}),i}function Ko(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=Ho(e.values);if(!n.length)return null;let i=H(t);if(i===null)return"var(--secondary-text-color, #888)";let a=o=>`rgb(${o.join(", ")})`,r=n[0];for(let o=1;o<n.length;o++){let s=n[o];if(i<=s.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let l=(i-r.at)/(s.at-r.at);return a(r.rgb.map((c,d)=>Math.round(c+l*(s.rgb[d]-c))))}r=s}return a(r.rgb)}function Gi(e,t){let n=t==="compact"||t==="hue"&&e.mode==="animation",i=e.icon_opacity_unavailable,a=i===.4||i==="0.4",r=n&&e.value_style==="button"&&e.value_background===!1,o=n&&e.secondary_swatch_attribute==="color"&&e.secondary_swatch_empty_attribute==="empty";if(!a&&!r&&!o&&!(n&&Object.hasOwn(e,"icon_rgb_outline")))return e;let s={...e};return a&&(s.dim_unavailable_icon??=!0,delete s.icon_opacity_unavailable),r&&(s.value_style="button_flat",delete s.value_background),o&&(s.show_spool_color??=!0,delete s.secondary_swatch_attribute,delete s.secondary_swatch_empty_attribute),n&&delete s.icon_rgb_outline,s}function We(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,s=n.states?.[r?.entity||i]?.state,l=Ko(r,s),c=ie(t.color),d=l||ie(t.background||t.color);e.style.color=l||ie(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let f=!a||["unknown","unavailable"].includes(a.state),g=H(t.icon_opacity);i&&f&&(t.dim_unavailable_icon===!0?g=.4:t.dim_unavailable_icon==null&&(g=H(t.icon_opacity_unavailable)??g)),e.style.opacity=g===null?"":String(Math.max(0,Math.min(1,g)))}function ut(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function pt(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||ut(e))?n:void 0}function In(e,t){let n=r=>r.reduce((o,s,l)=>{let c=s/255,d=c<=.04045?c/12.92:((c+.055)/1.055)**2.4;return o+d*[.2126,.7152,.0722][l]},0),i=n(e);return(t==null?[255,28]:[t?28:255]).some(r=>{let o=n(e.map(s=>s*.16+r*.84));return(Math.max(i,o)+.05)/(Math.min(i,o)+.05)<3.05})}function Vt(e,t,n,i){let a=t&&Ji(e.style.color),r=!!(a&&In(a,n)),o=ie(i,r?"var(--secondary-text-color,#5f6368)":"");e.style.stroke=o,e.style.strokeWidth=o?"1.5px":"",e.style.paintOrder=o?"stroke fill":"",e.toggleAttribute("data-low-contrast",r)}var $n={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],schedule:["Planning","Schedule","Semaine de chauffage et détail des créneaux par jour.","Weekly heating schedule with daily time slots."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],printer:["Imprimante 3D","3D Printer","Caméra, progression, températures et filaments AMS.","Camera, progress, temperatures, and AMS filaments."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},Wn=e=>"signature-"+e.replaceAll("_","-"),Uo=new Map(Object.keys($n).map(e=>["custom:"+Wn(e),e])),Qe=e=>Uo.get(e?.type),On={thermostat:"climate",schedule:"schedule",cover:"cover",humidifier:"humidifier",printer:"sensor"},qe=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),at={temperature_entity:"room-temperature",humidity_entity:"room-humidity"};function Xi(e,t){if(e=Gi(e,t),t!=="room"||!Object.keys(at).some(i=>Object.hasOwn(e,i)))return e;let n={...e,sub_buttons:[...e.sub_buttons??[]]};for(let[i,a]of Object.entries(at))qe(e[i])&&!n.sub_buttons.some(r=>String(r?.css_class??"").split(/\s+/).includes(a))&&n.sub_buttons.push({entity:e[i],css_class:a}),delete n[i];return n}function Yi(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(qe),o=c=>r.find(d=>d.startsWith(c+".")),s=c=>r.find(d=>a[d]?.attributes?.device_class===c),l=c=>c?{entity:c}:{};if(e==="printer")return l(r.find(c=>c.startsWith("sensor.")&&/_print_status$/.test(c)));if(On[e])return l(o(On[e]));switch(e){case"compact":return l(n.find(qe)??o("sensor")??r[0]);case"gauge":return l(r.find(c=>{let d=a[c]?.state;return typeof d=="string"&&d.trim()&&Number.isFinite(Number(d))})??o("sensor")??r[0]);case"details":{let c=o("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(o("sensor")??r[0]);case"room":{let c=[];for(let d of["temperature","humidity"]){let f=s(d);f&&c.push({entity:f,css_class:at[d+"_entity"]})}return{sub_buttons:c}}case"activities":{let c=o("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(o("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(o("light"))}}function Jo(e){return e?.entity?qe(e.entity):!!(e?.name&&e.tap_action)}function Zi(e,t=Qe(e)){let n=Qe(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!qe(e.entity))throw Error("Signature Cards: invalid entity.");let i=On[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="humidifier"&&e.light_entity&&(!qe(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(n==="printer"){for(let[a,r]of[["camera_entity",/^(camera|image)\.[a-z0-9_]+$/],["light_entity",/^light\.[a-z0-9_]+$/]])if(e[a]&&!r.test(e[a]))throw Error(`Signature Cards: invalid printer ${a}.`);if(e.ams_tray_entities!=null&&(!Array.isArray(e.ams_tray_entities)||!e.ams_tray_entities.every(qe)))throw Error("Signature Cards: AMS trays must be a list of entities.")}if(["thermostat","cover"].includes(n)&&e.automation_entity&&!qe(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(["schedule","thermostat"].includes(n)&&e.profiles_entity&&(!qe(e.profiles_entity)||!e.profiles_entity.startsWith("input_text.")))throw Error("Signature Cards: optional input_text profiles entity expected.");if(n==="schedule"&&e.climate_entity&&(!qe(e.climate_entity)||!e.climate_entity.startsWith("climate.")))throw Error("Signature Cards: optional climate entity expected.");if(n==="thermostat"){if(e.schedule_entity&&(!qe(e.schedule_entity)||!e.schedule_entity.startsWith("schedule.")))throw Error("Signature Cards: optional schedule entity expected.");if(e.mode_entity&&!qe(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.climate_controls!=null&&typeof e.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:o,badge:s}=e;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(o!=null&&(!Array.isArray(o)||o.length>3||o.some(l=>!qe(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(s?.entity&&!qe(s.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details","printer"].includes(n)&&e.sections!=null&&(!Array.isArray(e.sections)||e.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!Jo(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(e.range){let{entity:a,min:r,max:o,step:s=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,o,s].every(Number.isFinite)||s<=0||r>=o||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((o-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="hue"&&e.mode==="scene_grid"&&e.items!=null&&(!Array.isArray(e.items)||e.items.some(a=>!/^scene\.[a-z0-9_]+$/.test(a?.entity))))throw Error("Signature Cards: each Hue grid item needs a scene entity.");if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!qe(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function Qi(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details","printer"].includes(e)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:e==="panel"&&t.variant==="room_header"&&!t.entity?.startsWith("media_player.")?{columns:"full",rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.compact_mode==="metrics"||t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var Go=/^[a-z0-9_]+\.[a-z0-9_]+$/,Xo=/^(entity|entity_id|entities|entity_ids|primary|secondary|value_secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Yo={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},Zo={active:"mdi:exclamation",pending:"mdi:clock-outline"},Qo={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},Rn="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",Vn=new WeakMap,ea=new WeakMap,Bn=new WeakMap;function Kn(e){return typeof e=="string"&&Go.test(e)}function ve(e){if(!e||typeof e!="object")return[];let t=Vn.get(e);if(t)return t;let n=new Set;function i(r){Kn(r)&&n.add(r)}function a(r,o){if(typeof r=="string"){if(Xo.test(o)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let s of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(r))for(let s of r)a(s,o);else if(r&&typeof r=="object")for(let[s,l]of Object.entries(r))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(s)||a(l,s)}return i(e.entity),a(e,""),t=Object.freeze([...n]),Vn.set(e,t),t}function Hn(e,t){let n=e?.sensors?.[t];return Kn(n)?n:Yo[t]}function Nt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function Ht(e,t){let n=e?.alert_manager,i=Qe(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(s=>Nt(n,s?.alert_manager)):[];(!a||i==="header")&&r.push(n);let o=new Set;for(let s of r)s!==!1&&(o.add(Hn(s,"active")),o.add(Hn(s,"pending")));return[...o]}var ta={records:new Map,truncated:!1};function es(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),ta;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),ta;let o=i.attributes?.alerts_revision;if(o!=null&&a?.revision===o&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let f of l){if(typeof f?.id!="string"||!Kn(f.entity_id))continue;let[g,m]=f.id.split(":");if(!g||!m)continue;let x=g==="rule"?null:g,h={id:f.id,pack:x,rule:x?null:m},b=s.get(f.entity_id);b?b.push(h):s.set(f.entity_id,[h])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:s,truncated:c};return e.set(n,{source:i,revision:o,count:r,index:d}),d}function Dn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function ts(e,t,n,i){let a=Dn(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let l of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(l.pack??l.rule))continue;let c,d;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(a?.packs||{},l.pack))continue;c=Dn(n?.packs,l.pack),d=Dn(a?.packs,l.pack)}let f=[d,a,c,n];i==="pending"&&f.find(g=>g?.ignore_pending!=null)?.ignore_pending===!0||(!r||l.id<r.record.id)&&(r={record:l,policies:f})}if(!r)return null;let o=Qo[i],s=Zo[i];for(let l of r.policies.reverse()){o=ie(l?.colors?.[i],o);let c=l?.icons?.[i];typeof c=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(c)&&(s=c)}return{id:r.record.id,entity:t,state:i,icon:s,color:o}}function Kt(e,t,n=ve(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=ea.get(a);r||ea.set(a,r=new Map);let o=!1;for(let s of["active","pending"]){let l=es(r,e,Hn(i,s));o||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let f=ts(d,c,i,s);if(f)return{...f,truncated:o}}}return null}function we(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Kt(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",r),o.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${Rn})`,o.style.boxShadow=`0 0 0 2px ${Rn}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function Me(e,t,n,i){let a=n?.alert_manager?.color_card===!0?Kt(t,n,i):null,r=Bn.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),Bn.delete(e);return}let o=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${Rn})`,Bn.set(e,{original:o,applied:e.style.backgroundColor})}function Un(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(Vn.set(t,Object.freeze([...new Set([...ve(e),...ve(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>Un(n,t.items?.[i])))}function Ne(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function G(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function rt(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function na(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return G(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}var ia=new WeakMap;function Fe(e,t,n,i){let a=t.states?.[n],r=i.illustration||i.image,o=ia.get(e),s=[n,i.icon,!!a,a?.attributes?.icon,a?.attributes?.entity_picture,t.themes?.darkMode,typeof r=="object"?JSON.stringify(r):r];if(!o||s.some((c,d)=>c!==o.key[d])){let c=ns(t,n,i);return o?o.element.replaceWith(c):e.append(c),ia.set(e,{key:s,element:c}),c}let{element:l}=o;return l.localName==="ha-state-icon"&&(l.hass=t,l.stateObj=a),l}function ns(e,t,n){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,o=r==null?null:r?a.image_dark:a.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&rt(s),c=l||rt(o)||rt(a.image)||!i&&!n.icon&&rt(s);if(!c)return na(e,t,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),f=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),g=r?a.index_dark??a.index:a.index,m=Number(g??0),x=!l&&(d>1||f>1);if(x&&(!Number.isInteger(m)||m<0||m>=f*d||g==="")){let y=document.createElement("span");return y.dataset.artwork="empty",y.setAttribute("aria-hidden","true"),y}let h=document.createElement("img");h.alt="",h.draggable=!1,h.decoding="async";let b=document.createElement("span");if(b.dataset.artwork=x?"atlas":"image",b.setAttribute("aria-hidden","true"),b.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",h.addEventListener("error",()=>b.replaceChildren(na(e,t,n)),{once:!0}),x){let y=(w,_)=>_===1?0:Math.max(-50,Math.min(50,Number(w)||0));h.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(h.style,{width:d*100+"%",height:f*100+"%",left:-(m%d*100+y(a.offset_x,d))+"%",top:-(Math.floor(m/d)*100+y(r?a.offset_y_dark??a.offset_y:a.offset_y,f))+"%"})}else h.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return h.src=c,b.append(h),b}function ke(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Jn=new WeakMap;function oe(e,t,n,i,a={}){let r=Jn.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let o={hass:t,host:n,entityId:i,config:a};Jn.set(e,o);let s,l,c,d=!1,f=!1,g=b=>{let y=o.config[b+"_action"];return y&&y!=="none"&&y.action!=="none"},m=b=>{e.isConnected&&!e.disabled&&ke(o.hass,o.host,o.entityId,o.config[b+"_action"],e)},x=b=>{for(let y of b.composedPath()){if(y===e)break;if(y?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Jn.has(y))return!0}return!1},h=()=>{clearTimeout(s),c=null};e.addEventListener("pointerdown",b=>{x(b)||b.button!==0||b.isPrimary===!1||(h(),f=d=!1,c=[b.clientX,b.clientY],g("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,d=!0,m("hold")},500)))}),e.addEventListener("pointermove",b=>{c&&Math.hypot(b.clientX-c[0],b.clientY-c[1])>8&&(f=!0,h())});for(let b of["pointercancel","pointerleave"])e.addEventListener(b,()=>{c&&(f=!0),h()});e.addEventListener("pointerup",h),e.addEventListener("contextmenu",b=>{!x(b)&&g("hold")&&b.preventDefault()}),e.addEventListener("click",b=>{if(!x(b)){if(b.stopPropagation(),d||f){d=f=!1;return}if(!g("double_tap")||b.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",b=>{!x(b)&&!b.repeat&&(b.key==="Enter"||b.key===" ")&&(b.preventDefault(),b.stopPropagation(),m("tap"))}))}var is=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function mt(e,t){return e.formatEntityStateToParts===t.formatEntityStateToParts&&e.formatEntityState===t.formatEntityState&&e.formatEntityAttributeValueToParts===t.formatEntityAttributeValueToParts&&e.formatEntityAttributeValue===t.formatEntityAttributeValue}function Ae(e,t,n){let i=e.states?.[t],a=n?i?.attributes?.[n]:i?.state,o=H(a)!==null;if(o){let f=n?e.formatEntityAttributeValueToParts?.(i,n):e.formatEntityStateToParts?.(i);if(f){let g=f.map(h=>h.value).join(""),m=f.find(h=>h.type==="unit")?.value??"",x=m?f.filter(h=>h.type!=="unit").map(h=>h.value).join("").trim():g;return{text:g,value:x,unit:m,numeric:o}}}let s=o&&!n?String(i?.attributes?.unit_of_measurement??""):"";if(o&&!(n?e.formatEntityAttributeValue:e.formatEntityState)){let f=je(e,a,n?void 0:t);return{value:f,unit:s,text:s?`${f} ${s}`:f,numeric:o}}let l=String(Ne(e,t,n)??"—"),c=s&&l.endsWith(s)?l.slice(0,-s.length).trimEnd():l,d=s&&!l.endsWith(s)?`${l} ${s}`:l;return{value:c,unit:s,text:d,numeric:o}}function et(e,t,n){let i=Ae(e,t,n.attribute);return n.numeric_only&&!i.numeric?"—":i.text}function He(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return is.test(r)?{text:Ae(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?Ae(e,i).text:String(t.text),entity:i}}function as(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function Gn(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var rs=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function aa(e){return typeof e?.condition=="string"&&(!rs.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function ra(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:d,...f}=e;return d.length&&(f.weekday=d),f}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=d=>({...r,entity_id:d,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function os(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function ss(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function Xn(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(aa(t))return i?i(t):ls(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>Xn(e,l,n,i));if(a==="and")return os(o);let s=ss(o);return a==="not"&&s!==void 0?!s:s}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let o=e.states?.[r],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=as(e,t.state??t.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:Gn(e,t.below),s=t.above==null?-1/0:Gn(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],d=Gn(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(d)&&d>s&&d<o})}}function Be(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>Xn(e,a,n,i)===!0):typeof t=="object"&&Xn(e,t,n,i)===!0}var Yn=new WeakMap;function ls(e,t,n){return Yn.get(e)?.get(JSON.stringify(ra(t,n)))?.result}function oa(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=Yn.get(t);i||Yn.set(t,i=new Map);let a=new Set;function r(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(g=>r(g,l));return}if(!aa(s)){r(s.conditions,l);return}let c=ra(s,l),d=JSON.stringify(c);if(a.has(d))return;a.add(d);let f=i.get(d);f||(f={listeners:new Set},i.set(d,f),f.subscription=Promise.resolve().then(()=>t.subscribeMessage(g=>{let m=typeof g.result=="boolean"?g.result:void 0;if(f.result!==m){f.result=m;for(let x of f.listeners)x()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),f.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(d=>o(d,l));return}let c=s.entity||l;r(s.visibility,c)}for(let s of["sub_buttons","information","items"])o(e[s],e.entity);return()=>{for(let s of a){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function p(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function N(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function ot(e,t,n,i=/\*\*([^*\n]+)\*\*/g){let a=String(t??"");if(!(e._secondaryText===a&&e._secondaryBold===n)){if(e._secondaryText=a,e._secondaryBold=n,!n||!a.includes("**")){e.textContent=a;return}e.replaceChildren(...a.split(i).map((r,o)=>{if(o%2===0)return document.createTextNode(r);let s=p("strong");return s.textContent=r,s}))}}function st(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var ft=`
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
`,cs=e=>e;function ds(e,t=p("button","select-face")){let n=!t.firstChild,i=n?p("span","selector-icon",t):null,a=n?p("span","caption",t):null,r=G("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let o=p("div","sub selector"),s=p("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(t);let l=p("select","selector-fallback",o),c=[],d,f,g,m=[],x;function h(y,w){l.disabled||y===g||!c.includes(y)||e(y,w)}s.addEventListener("wa-select",y=>h(y.detail?.item?.value,t)),l.addEventListener("change",()=>{let y=l.value;l.value=g,h(y,l)});function b({values:y,value:w,label:_,caption:A,glyph:z,disabled:k=!1,optionLabel:C=cs}){c=y;let u=JSON.stringify(c);if(u!==d||C!==f){for(let P of m)P.remove();m=c.map(P=>{let v=p("ha-dropdown-item");return v.setAttribute("value",P),N(v,C(P)),v}),s.append(...m),l.replaceChildren(...c.map(P=>new Option(C(P),P))),d=u,f=C}g=w,l.value=g;for(let P of m)P.toggleAttribute("selected",P.getAttribute("value")===g);l.disabled=t.disabled=k||!c.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",_),t.setAttribute("aria-label",_),t.title=_,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(N(a,A),z!==x&&(i.replaceChildren(...z?[G(z)]:[]),x=z),i.hidden=!z)}return{el:o,face:t,chevron:r,select:l,update:b}}function tt(e,t,n){let i,a=ds((r,o)=>{let{hass:s,id:l,domain:c,media:d}=i;ke(s,e,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:r}:{option:r}},o)},t);return{...a,update(r,o,s,l=!1,c={}){let d=o?.split(".")[0],f=d==="media_player",g=r.states?.[o],m=g?.attributes?.[f?"source_list":"options"],x=Array.isArray(m)?m:[],h=(f?g?.attributes?.source:g?.state)??"",b=s||g?.attributes?.friendly_name||o||"—",y=n?x.includes(h)?n(h):"—":f?h:g&&Ne(r,o);i={hass:r,id:o,domain:d,media:f},a.update({values:x,value:h,label:b,optionLabel:n,caption:c.show_state===!1?c.name:y||c.name||b,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(g?.state)})}}}function Tt(e){return e==="playing"||e==="buffering"}function Ut(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),o=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||o<i)}}function Je(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var Pt=new Map,jt=new Set,lt,Zn;function Qn(){jt.size&&!document.hidden?Zn??=setInterval(la,1e3):(clearInterval(Zn),Zn=void 0)}function la(){if(!document.hidden)for(let e of jt)Pt.get(e)?.()}function sa(){la(),Qn()}function Jt(e,t){return lt||(lt=new IntersectionObserver((n,i)=>{if(i===lt){for(let{target:a,isIntersecting:r,intersectionRect:o}of n){let s=Pt.get(a);s&&(r&&o.width>0&&o.height>0?(jt.add(a),document.hidden||s()):jt.delete(a))}Qn()}},{threshold:Number.EPSILON}),document.addEventListener("visibilitychange",sa)),Pt.set(e,t),lt.observe(e),()=>{Pt.delete(e),jt.delete(e),lt.unobserve(e),Pt.size||(lt.disconnect(),lt=void 0,document.removeEventListener("visibilitychange",sa)),Qn()}}var us=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),ps={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Gt(e){let t=e.entity?.split(".")[0],n=ps[t]||(us.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function ti(e,t="°C"){if(!Xt(e))return null;let n=e.attributes;return ii(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function ms(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?ti(e,n):ii(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function ni(e){let t=e?.attributes||{};return ii(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function ii(e,t,n,i,a){let[r,o,s,l]=[t,n,i,a].map(H);if([r,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(e?.state))return null;let c=d=>Math.min(s,Math.max(o,Number((r+d*l).toFixed(10))));return{value:r,min:o,max:s,step:l,down:c(-1),up:c(1)}}function Xt(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function qt(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function gt(e,t){e.setAttribute("aria-label",t),e.title=t}function ei(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Ke(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Yt(e,t,n){let i=t.entity,a=i?.split(".")[0],r=Gt(t),o=[],s,l,c,d,f,g=()=>ke(s,n,i,{action:"more-info"}),m=(b,y={})=>ke(s,n,i,{action:"perform-action",perform_action:`${a}.${b}`,target:{entity_id:i},data:y}),x=(b,y=t)=>{t=y,s=b,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let w of o)w();e.hidden=![...e.children].some(w=>!w.hidden)};function h(b,y,w,_,A,z){let k=ei(e);return k.append(G(b)),k.addEventListener("click",_),o.push(()=>{gt(k,qt(s,y,w)),k.hidden=z?!z():!1,k.disabled=c||(A?!A():!1)}),k}if(r==="toggle"){let b=ei(e,"switch");b.setAttribute("role","switch"),b.addEventListener("click",()=>ke(s,n,i,{action:"toggle"})),o.push(()=>{gt(b,l?.attributes?.friendly_name||t.name||i),b.setAttribute("aria-checked",String(l?.state==="on")),b.disabled=c})}else if(["number","climate","humidity"].includes(r)){let A=function(C){if(d||!f||f[C]===f.value)return;d={before:f.value,timer:setTimeout(()=>{d=void 0,x(s)},5e3)};let u=f[C];x(s),m(`set_${w}`,{[w]:u})},b=r==="climate",y=r==="humidity",w=b?"temperature":y?"humidity":"value",_=()=>y?"%":b?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{f=y?ni(l):ms(l,b,_()),d&&d.before!==f?.value&&(clearTimeout(d.timer),d=void 0)});let z=()=>y?l?.attributes?.humidity!=null:!b||Xt(l);h("mdi:minus","Diminuer","Decrease",()=>A("down"),()=>f&&f.down!==f.value&&!d,z);let k=ei(e);k.addEventListener("click",g),o.push(()=>{k.hidden=!z();let C=f?.value;k.textContent=C==null?"—":!b&&!y?je(s,l.state,i)+(_()?" "+_():""):`${Le(s,10).format(C)}${_()?` ${_()}`:""}`,gt(k,`${qt(s,"Détails","Details")} · ${k.textContent}`)}),h("mdi:plus","Augmenter","Increase",()=>A("up"),()=>f&&f.up!==f.value&&!d,z)}else if(r==="cover"){let y=function(w){if(l?.attributes?.assumed_state)return!0;let _=H(l?.attributes?.current_position);return w?l?.state!=="opening"&&(_===null?l?.state!=="open":_<100):l?.state!=="closing"&&(_===null?l?.state!=="closed":_>0)},b=w=>Ke(l,w);h("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>y(!0),()=>b(1)),h("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>b(8)),h("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>y(!1),()=>b(2))}else if(r==="media"){let b=()=>Tt(l?.state),y=()=>["off","standby"].includes(l?.state),w=()=>y()?"turn_on":"turn_off";h("mdi:power","Marche / arrêt","Power",()=>m(w()),null,()=>!t.hide?.power_button&&Ke(l,y()?128:256)),h("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!y(),()=>!t.hide?.previous_button&&Ke(l,16)),h("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!y(),()=>!t.hide?.next_button&&Ke(l,32));let _=()=>b()?Ke(l,1)?"media_pause":"media_stop":"media_play",A=h("mdi:play","Lecture","Play",()=>m(_()),()=>!y(),()=>!t.hide?.play_pause_button&&Ke(l,b()?4097:16384));o.push(()=>{let u=_(),P={media_pause:"pause",media_stop:"stop",media_play:"play"}[u];A.firstChild.icon=`mdi:${P}`;let v=u==="media_stop"?qt(s,"Arrêter","Stop"):b()?"Pause":qt(s,"Lecture","Play");gt(A,v)});let z=h("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!y(),()=>!t.hide?.volume_button&&Ke(l,8));o.push(()=>{let u=l?.attributes?.is_volume_muted===!0;z.firstChild.icon=u?"mdi:volume-off":"mdi:volume-high",z.setAttribute("aria-pressed",String(u)),u&&gt(z,qt(s,"Rétablir le son","Unmute"))});let k=()=>!t.hide?.volume_button&&Ke(l,1024)&&!Ke(l,4);h("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!y(),k),h("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!y(),k);let C=document.createElement("input");C.type="range",C.min="0",C.max="100",C.step="1",e.append(C),C.addEventListener("change",()=>{m("volume_set",{volume_level:Number(C.value)/100})===!1&&(C.value=String(Math.round((H(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let u=H(l?.attributes?.volume_level);C.hidden=t.hide?.volume_button===!0||!Ke(l,4),C.disabled=c||y()||u===null,C.matches(":active")||(C.value=String(Math.round((u??0)*100))),gt(C,"Volume"),C.setAttribute("aria-valuetext",`${C.value} %`)})}else if(r==="select"){let b=tt(n);e.append(b.el),o.push(()=>b.update(s,i,t.name,c,{...t,show_state:!0}))}return{update:x,dispose(){clearTimeout(d?.timer)}}}function ca(e,t,n){let{entity:i,min:a,max:r,step:o=1,end_value:s,unit:l=""}=t,c=p("div","range",e),d=p("output","range-value",c),f=p("input","range-input",c),g=p("span","range-error",c);g.hidden=!0,g.setAttribute("role","alert"),f.type="range",f.min=a,f.max=s==null?r:r+o,f.step=o;let m,x,h=!1,b;function y(k){let C=k==null?"—":k===s?s:[k,l].filter(u=>u!=="").join(" ");c.style.setProperty("--range-fill",(Number(f.value)-a)/(Number(f.max)-a)*100+"%"),N(d,C),f.setAttribute("aria-valuetext",C)}let w=i.split(".")[0],_=(k,C)=>w==="input_text"?k===C:Number(k)===H(C),A=()=>s!=null&&Number(f.value)>r?s:f.value;function z(k,C=t){t=C,c.style.setProperty("--range-accent",ie(t.color,"")),m=k;let u=m.states?.[i],P=u?.state;if(x!==void 0&&_(x,P)&&(clearTimeout(b),x=void 0),f.disabled=!u||["unknown","unavailable"].includes(P)||x!==void 0,f.setAttribute("aria-label",t.label||u?.attributes?.friendly_name||i),x!==void 0||h)return;let v=P!=null&&P!==""&&Number.isFinite(Number(P));f.value=s!=null&&P===s?f.max:v?Math.min(Number(P),r):a,y(s!=null&&P===s||v?P:null)}f.addEventListener("input",()=>{h=!0,g.hidden=!0,y(A())});for(let k of["blur","pointercancel"])f.addEventListener(k,()=>{h=!1,z(m)});return f.addEventListener("change",()=>{h=!1;let k=A();if(_(k,m.states[i]?.state)){z(m);return}if(ke(m,n,i,{action:"perform-action",perform_action:w+".set_value",target:{entity_id:i},data:{value:w==="input_text"?k:Number(k)}},f)===!1){z(m);return}x=k,f.disabled=!0,b=setTimeout(()=>{x=void 0,N(g,(m.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),g.hidden=!1,z(m)},8e3)}),{update:z,dispose(){clearTimeout(b)}}}var $={fontFamily:'var(--signature-font-family, var(--ha-font-family-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif))',background:"var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",radius:"var(--signature-card-border-radius, 22px)",border:"1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color, #202124) 5%, transparent))",shadow:"var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / 3.5%)))",hoverOpacity:"var(--signature-card-hover-opacity, .03)"};var Zt=`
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
${ft}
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
`;var Qt=new WeakMap,en={action:"more-info"},ua={action:"none"},fs=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function gs(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&fs.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function hs(e){let t=Math.round(e);return(t-e===.5&&t%2===1?t-1:t)+" %"}function bs(e,t,n=Gt(t)){let{fill:i,entity:a}=t;if(!i||i.enabled===!1||n!=="none"&&n!=="toggle")return null;let r=e.states?.[a],o=H(r?.state),s=i.reference_entity&&e.states?.[i.reference_entity],l=H(i.reference_entity?s?.state:i.max),d=(!i.reference_entity||(r?.attributes?.unit_of_measurement??"")===(s?.attributes?.unit_of_measurement??""))&&o!==null&&l>0?100*o/l:null,f=Number.isFinite(d),g=f?Math.min(100,Math.max(0,d)):null,m=o===null||o<=0?i.empty_color:void 0,x;if(i.show_percentage===!0&&t.secondary==null){let h=Math.max(0,H(i.min_percentage)??0);x=f&&d>=h?hs(d):""}return{width:g,text:x,emptyColor:m}}function xs(e,t){if(t.state==null)return Ae(e,t.entity,t.attribute);let n=String(t.state),i=n.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);return{text:n,value:i?i[1].trim():n,unit:i?.[2]||"",numeric:H(n)!==null||!!i}}function da(e,t,n,i,a=!1){e.hidden=!i.text,e.classList.toggle("action",!!i.entity),e.tabIndex=i.entity?0:-1,i.entity&&oe(e,t,n,i.entity,{tap_action:en}),ot(e,i.text,a,/\*\*([^*]+)\*\*/g)}function ys(e,t,n,i,a,r){let o=n.entity||a.entity;if(n.type==="select"){let y=tt(i);e.append(y.el),y.el.dataset.pinIndex=String(r+1);let w=p("span","sub-detail",y.face);return(_,A)=>{y.el.dataset.classes=A.css_class||"",y.el.style.maxWidth=Number.isFinite(A.width)?A.width+"px":"",y.el.classList.toggle("flat",A.show_background===!1),y.face.classList.toggle("inline-subtitle",!!A.subtitle&&A.subtitle_position==="inline"),w.hidden=!A.subtitle,N(w,A.subtitle),y.el.hidden=!Be(_,A.visibility,o),y.update(_,o,A.name,!1,A)}}let s=n.type==="mode_badge"&&a.show_icon!==!1,l=n.type==="switch",c=a.compact_mode==="metrics"&&!s&&!l&&!!n.entity&&n.show_state!==!1,d=p("button",s?"mode-badge":l?"switch":"sub",s?t:e);d.dataset.pinIndex=String(r+1);let f=!l&&!s&&n.show_icon!==!1?p("span","sub-icon",d):null,g=l?null:p("span",c?"measurement-label":"caption",d),m=c?p("span","measurement-reading",d):null,x=m&&p("span",null,m),h=m&&p("span","measurement-unit",m);d.classList.toggle("measurement",c);let b=!l&&!s&&n.subtitle!=null?p("span","sub-detail",d):null;return l&&d.setAttribute("role","switch"),(y,w)=>{if(d.hidden=!Be(y,w.visibility,o),d.hidden)return;let _=y.states?.[o];d.dataset.classes=w.css_class||"",d.style.width=Number.isFinite(w.width)?w.width+"px":"",d.classList.toggle("flat",w.show_background===!1||w.color_thresholds?.background===!1),b&&(b.hidden=!w.subtitle,N(b,w.subtitle));let A=f&&w.show_icon!==!1&&!!(w.icon||w.image||w.illustration||w.show_icon===!0||!w.show_state&&!w.name);f&&(f.hidden=!A);let z=w.name??(w.show_name||s||c?_?.attributes?.friendly_name:"");s&&!w.name&&(z=_?.state==="on"?"Auto":_?.state==="off"?(y.language||"").startsWith("fr")?"Manuel":"Manual":"—");let k=w.show_state??(!A&&!z&&!l),C=w.show_name===!1?"":z,u;if(c){let M=Ae(y,o,w.attribute),L=w.numeric_only&&!M.numeric;u=L?"—":M.text,N(g,C),g.hidden=!C,N(x,L?"—":M.value),N(h,M.unit),h.hidden=!M.unit||L}else u=k?et(y,o,w):"";let P=[C,u].filter(Boolean).join(" "),v=String(P||z||_?.attributes?.friendly_name||o||"—"),j=H(w.opacity);if(d.style.opacity=j===null?"":String(Math.max(0,Math.min(1,j))),l?d.style.setProperty("--switch-accent",ie(w.color,"")):d.style.color=ie(w.color,""),d.style.backgroundColor=!l&&(s||w.show_background!==!1)?ie(w.background,""):"",d.style.setProperty("--sub-border",ie(w.border_color,"transparent")),d.setAttribute("aria-label",[v,w.subtitle].filter(Boolean).join(" · ")),d.title=v,g&&!c&&N(g,s?v.charAt(0):P),l&&(d.disabled=!_||["unknown","unavailable"].includes(_.state),d.setAttribute("aria-checked",String(_?.state==="on"||_?.state==="locked")),d.disabled)){let M=(y.language||"").startsWith("fr")?"Indisponible":"Unavailable";d.title=v+" · "+M,d.setAttribute("aria-label",d.title)}A&&(Fe(f,y,o,w),w.color||w.icon_color||w.color_thresholds?(We(f,{...w,show_background:!1},y,o),w.color_thresholds&&w.color_thresholds.background!==!1&&w.show_background!==!1&&(d.style.backgroundColor=`color-mix(in srgb, ${f.style.color} 16%, var(--surface))`)):f.hasAttribute("style")&&f.removeAttribute("style"));let S=l||s?{action:"toggle"}:o?en:ua;oe(d,y,i,o,{...w,tap_action:w.tap_action??S})}}function vs(e,t){return["compact_mode","controls","control_layout","sub_button_layout","sub_buttons_position","sub_button_columns","text_value_size","show_icon","commands_only","presence_indicators","value_style","value_background"].some(n=>e[n]!==t[n])?!0:(e.sub_buttons??[]).some((n,i)=>{let a=t.sub_buttons[i];return n?.type!==a?.type||n?.group_name!==a?.group_name||n?.show_state!==a?.show_state||n?.show_icon!==a?.show_icon})}function ws(e,t,n){let i=p("style");i.textContent=Zt;let a=p("ha-card"),r=t.compact_mode==="metrics";a.classList.toggle("compact-metrics",r),a.classList.toggle("commands-only",t.commands_only===!0),a.classList.toggle("presence-indicators",t.presence_indicators===!0),a.classList.toggle("controls-stacked",t.control_layout==="stacked"),a.classList.toggle("subs-below",t.sub_button_layout==="below"),a.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(a.classList.add("subs-columns"),a.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&a.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(i,a);let o=p("div","gauge",a),s=p("button","main",a),l=p("div","identity",a),c=p("span","icon-box",l),d=p(t.icon_actions?"button":"span","icon",c),f=p("span","words",l),g=p("span","name",f),m=p("button","secondary",f),x=t.tap_action?.action??t.tap_action??(t.entity?"more-info":"none");if(r&&["navigate","more-info"].includes(x)){let T=G("mdi:chevron-right");T.className="compact-chevron",l.append(T)}let h=t.value_style==="button_flat",b=(t.value_style==="button"||h)&&!!t.entity,y=t.value_secondary!=null?p("div","value-stack",a):null,w=p(t.entity?"button":"span","value",y??a),_=p("span","reading",w),A=p("span","unit",w),z=y&&p("button","value-detail",y),k=p("div","subs",a),C=p("div","controls",a);t.sub_buttons_position==="end"&&a.append(k);let u=t.range&&ca(a,t.range,e.host);a.classList.toggle("has-range",!!u);let P=Yt(C,t,e.host),v=new Map;function j(T){if(!T)return k;if(!v.has(T)){let q=p("div","lane",k);q.dataset.group=T,v.set(T,q)}return v.get(T)}let S=(t.sub_buttons??[]).map((T,q)=>T&&ys(j(T.group_name),c,T,e.host,t,q)),M,L={root:e,config:t,rawConfig:n,card:a,update:I,dispose(){P.dispose(),u?.dispose()}};function I(T,q){L.config=q;let K=ve(q),W=q.entity,V=T.states?.[W],U=Gt(q),ce=q.compact_mode==="value",te=q.name??V?.attributes?.friendly_name??W??"—",me=!!W||[q.tap_action,q.hold_action,q.double_tap_action].some(Boolean),le=q.tap_action??(W?en:ua);s.hidden=!me||q.presence_indicators===!0,s.setAttribute("aria-label",String(te)),oe(s,T,e.host,W,{...q,tap_action:le});let X=bs(T,q,U);a.style.setProperty("--accent",ie(X?.emptyColor||q.color)),a.dataset.controlKind=U,a.classList.toggle("no-hover",q.hover===!1),a.classList.toggle("tinted",String(q.color_background).toLowerCase()==="true"),a.style.borderColor=ie(q.border_color,"");let F=H(q.flat_button_padding);if(F!==null&&a.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,F))}px`),o.hidden=X?.width==null,o.hidden||a.style.setProperty("--fill",`${X.width}%`),g.hidden=q.show_name===!1,g.classList.toggle("two-lines",q.name_lines===2||!ce),N(g,String(te)),w.hidden=!ce||q.show_state===!1||["number","climate","humidity"].includes(U)||!W&&q.state==null,y&&(y.hidden=w.hidden),!w.hidden){let J=xs(T,q);w.classList.toggle("button",b),w.classList.toggle("flat",h||q.value_background===!1),w.classList.toggle("textual",!J.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(J.value)),W&&(oe(w,T,e.host,W,{tap_action:en}),w.setAttribute("aria-label",`${te} · ${J.text}`)),N(_,J.value),N(A,J.unit),A.hidden=!J.unit,y&&da(z,T,e.host,He(T,q.value_secondary,W))}let D=He(T,q.secondary,W);X?.text!=null?D.text=X.text:q.secondary==null&&!ce&&q.show_state!==!1&&(W||q.state!=null)&&(D.text=U==="media"&&V?.attributes?.media_title?[V.attributes.media_title,V.attributes.media_artist].filter(Boolean).join(" · "):String(q.state??Ae(T,W,q.attribute).text)),m.classList.toggle("multiline",q.multiline===!0||ce&&(q.secondary!=null||X?.text!=null)&&q.multiline!==!1),da(m,T,e.host,D,q.secondary_bold);let B=q.show_spool_color?"color":q.secondary_swatch_attribute,Y=q.show_spool_color?"empty":q.secondary_swatch_empty_attribute,ue=V?.attributes?.[B];if(q.show_spool_color!==!1&&B&&D.text&&!["unknown","unavailable"].includes(V?.state)&&V?.attributes?.[Y]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(ue)&&!(ue.length===9&&ue.endsWith("00"))){let J=p("span","secondary-swatch");J.style.backgroundColor=ue.slice(0,7),m.querySelector(".secondary-swatch")?.remove(),m.prepend(J)}else m.querySelector(".secondary-swatch")?.remove();l.hidden=!!q.commands_only||q.presence_indicators===!0,q.icon_actions&&(d.setAttribute("aria-label",q.icon_actions.label||te),oe(d,T,e.host,W,q.icon_actions)),Fe(d,T,W,q);let de=q.icon_rgb&&pt(V),_e=de?"rgb("+de.join(", ")+")":X?.emptyColor;We(d,_e?{...q,color:_e,icon_color:_e}:gs(q,V,U),T,W),d.style.stroke=de&&In(de)?"var(--primary-text-color)":"",d.style.strokeWidth=d.style.stroke?"1.5px":"",d.hidden=q.show_icon===!1,M?.remove(),M=we(T,q,K),M?(c.append(M),c.style.minWidth=d.hidden?"16px":""):c.style.minWidth="",c.hidden=d.hidden&&!M,S.forEach((J,ye)=>J?.(T,q.sub_buttons[ye]));for(let J of v.values())J.hidden=![...J.children].some(ye=>!ye.hidden);k.hidden=![...k.children].some(J=>!J.hidden),u?.update(T,q.range),P.update(T,q),Me(a,T,q,K),q.commands_only&&st(L,!k.hidden||e.host.editMode||e.host.preview)}return L}function tn(e,t,n,i=t){let a=Qt.get(e);if(!a||a.rawConfig!==i||a.card.parentNode!==e||a.config!==t&&vs(a.config,t)){let r=a?.ownsHidden;a?.dispose(),a=ws(e,t,i),a.ownsHidden=r,Qt.set(e,a),r&&!t.commands_only&&st(a,!0)}a.update(n,t)}function nn(e){let t=Qt.get(e);t&&st(t,!0),t?.dispose(),Qt.delete(e)}function Ge(e,{intervals:t=10,majorEvery:n=5,labels:i=!1,markColor:a}={}){let r=p("div","scale",e),o=p("div","ticks",r);o.setAttribute("aria-hidden","true");let s=p("div","graduations",o),l=Array.from({length:t+1},(d,f)=>{let g=p("span","mark",s);return g.style.setProperty("--mark",f/t*100+"%"),a&&(g.style.backgroundColor=a(f/t)),g.toggleAttribute("data-major",f%n===0),g});p("span","knob",o);let c=p("input","ruler",r);if(c.type="range",i){let d=p("div","ruler-labels",r);d.setAttribute("aria-hidden","true");for(let f=0;f<=t;f+=n)p("span","",d).textContent=String(f/t*100)}return{scale:r,input:c,setBounds(d,f,g){c.min=String(d),c.max=String(f),c.step=String(g)},paint(d,f,g){g||(c.value=String(d));let m=Number(c.min),x=Number(c.max),h=Math.min(1,Math.max(0,(d-m)/(x-m)));r.style.setProperty("--position",h*100+"%"),a||l.forEach((b,y)=>b.toggleAttribute("data-reached",y/t<=h)),c.setAttribute("aria-valuetext",f)}}}function an(e,t,n,i){let a=typeof i=="string"?i:i?.action,r=p("span","mode-badge",t),o=a&&a!=="none"?p("button","mode-toggle",e):null;return r.setAttribute("role","img"),o&&r.setAttribute("aria-hidden","true"),(s,l,c,d=!1)=>{let f=l.mode_badge,g=String(f?.state??s.states?.[l.automation_entity]?.state??"").trim().toLowerCase(),m=g==="on"||g==="auto",x=["off","manuel","manual"].includes(g);if(r.hidden=!m&&!x||d&&!f,o&&(o.hidden=r.hidden),r.hidden)return;let h=m?c?"Automatique":"Automatic":c?"Manuel":"Manual";if(r.dataset.auto=String(m),N(r,m?"A":"M"),r.setAttribute("aria-label",h),o){let b=c?"Basculer le mode":"Switch mode";o.setAttribute("aria-label",`${h} · ${b}`),o.title=o.getAttribute("aria-label"),oe(o,s,n,l.automation_entity||l.entity,{tap_action:i})}}}var _s=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],fa=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),pa=new Map([...fa.keys()].map((e,t)=>[e,t])),ma=e=>pa.get(e.toLowerCase())??pa.size;function ks(e){return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.trim()))].sort((t,n)=>ma(t)-ma(n)):[]}function ga(e,t,n){let i=p("div","climate-footer",e),a=p("div","hvac-modes",i);a.setAttribute("role","group");let r=_s.map(([j,S,M,L])=>{let I=p("button","hvac-mode-button",a);I.dataset.mode=j,I.append(G(L));let T=p("span",null,I);return I.addEventListener("click",()=>P("hvac_mode",j,I)),{mode:j,fr:S,en:M,button:I,label:T}}),o=p("div","fan-footer",i);o.setAttribute("role","group");let s=p("span","fan-label",o);s.append(G("mdi:fan"));let l=p("span",null,s),c=p("div","fan-stepper",o),d=p("button","fan-step",c);d.append(G("mdi:minus"));let f=p("output","fan-level",c),g=p("span","fan-value",f),m=p("span","fan-bars",f);m.setAttribute("aria-hidden","true");let x=Array.from({length:3},()=>p("span",null,m)),h=p("button","fan-step",c);h.append(G("mdi:plus"));let b,y,w,_,A,z,k,C=j=>j==="hvac_mode"?y?.state:y?.attributes?.fan_mode;function u(){clearTimeout(k),z=void 0}function P(j,S,M){let L=C(j);if(M.disabled||!S||S===L||z)return;z={key:j,previous:L},k=setTimeout(()=>{u(),v()},5e3),ke(b,t,n,{action:"perform-action",perform_action:`climate.set_${j}`,target:{entity_id:n},data:{[j]:S}},M)===!1&&u(),v()}function v(){let j=C("hvac_mode"),S=y?.attributes?.hvac_modes;a.setAttribute("aria-label",_?"Mode de la climatisation":"HVAC mode");for(let{mode:V,fr:U,en:ce,button:te,label:me}of r)te.hidden=!Array.isArray(S)||!S.includes(V),te.disabled=!w||!!z||te.hidden,te.setAttribute("aria-pressed",String(j===V)),N(me,_?U:ce);a.hidden=r.every(({button:V})=>V.hidden);let M=_?"Ventilation":"Fan speed",L=C("fan_mode"),I=A.indexOf(L),T=fa.get(String(L).toLowerCase()),q=A.filter(V=>V.toLowerCase()!=="auto"),K=Math.round((q.indexOf(L)+1)/Math.max(1,q.length)*x.length),W=!w||j==="off"||!!z;o.hidden=!A.length,o.setAttribute("aria-label",M),o.toggleAttribute("data-disabled",!w||j==="off"),N(l,M),N(g,w?T?.[_?0:1]??L??"—":"—"),x.forEach((V,U)=>V.toggleAttribute("data-filled",w&&U<K)),d.setAttribute("aria-label",_?"Réduire la ventilation":"Decrease fan speed"),h.setAttribute("aria-label",_?"Augmenter la ventilation":"Increase fan speed"),d.disabled=W||I<=0,h.disabled=W||I>=A.length-1,i.hidden=a.hidden&&o.hidden}return d.addEventListener("click",()=>P("fan_mode",A[A.indexOf(C("fan_mode"))-1],d)),h.addEventListener("click",()=>P("fan_mode",A[A.indexOf(C("fan_mode"))+1],h)),{update(j,S,M,L){b=j,y=S,w=M,_=L,A=ks(y?.attributes?.fan_modes),z&&(!w||C(z.key)!==z.previous)&&u(),v()},dispose:u}}var ai=135,ht=36;function rn(e){let t=p("div","scale dial-scale",e),n=p("div","ticks dial-ticks",t);n.setAttribute("aria-hidden","true");let i=Array.from({length:ht+1},(a,r)=>{let o=p("span","dial-mark",n);return o.style.setProperty("--dial-rotation",String(2*r/ht-1)),o.toggleAttribute("data-major",r%6===0),o});return{scale:t,ticks:n,paintDial(a){i.forEach((r,o)=>r.toggleAttribute("data-reached",a!==null&&o/ht<=a))}}}var on=`
.dial-scale { position:absolute; inset:0; height:auto; margin:0; z-index:1; border-radius:50% }
.dial-ticks { position:absolute; inset:0; pointer-events:none; direction:ltr }
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit {
  position:absolute; inset:0; transform:rotate(calc(var(--dial-rotation,0) * var(--dial-sweep,${ai}deg)));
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
`;var ha=(e,t)=>Math.max(-t,Math.min(t,e)),ba=e=>Array.from({length:ht+1},(t,n)=>{let i=2*Math.PI*n/ht;return`${50+e*Math.cos(i)}% ${50+e*Math.sin(i)}%`}),zs=`polygon(evenodd,${[...ba(50),...ba(27.5)].join(",")})`;function xa(e,t){let n=p("div","dial-meter",e),i=p("div","dial-face",n),{scale:a,ticks:r,paintDial:o}=rn(i),s=p("span","dial-orbit",r);p("span","dial-knob",s);let l=p("input","ruler dial-input",a);l.type="range";let c=p("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=zs,c.addEventListener("click",x=>x.stopPropagation());let d;function f(){let x=d?.id;d=void 0,x!=null&&c.hasPointerCapture(x)&&c.releasePointerCapture(x)}function g(x){let h=i.getBoundingClientRect(),b=x.clientX-h.left-h.width/2,y=x.clientY-h.top-h.height/2;return{angle:Math.atan2(b,-y)*180/Math.PI,distance:Math.hypot(b,y)/(h.width/2)}}function m(){let x=Number(l.min),h=Number(l.max),{rotation:b,sweep:y}=d;l.valueAsNumber=x+(b+y)/(2*y)*(h-x),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",x=>{if(l.disabled||!x.isPrimary||x.button!==0)return;let{angle:h,distance:b}=g(x);if(b<.55||b>1.16)return;let y=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||ai;Math.abs(h)>y+6||(x.preventDefault(),l.focus({preventScroll:!0}),c.setPointerCapture(x.pointerId),d={id:x.pointerId,angle:h,sweep:y,rotation:ha(h,y)},m())}),c.addEventListener("pointermove",x=>{if(l.disabled||d?.id!==x.pointerId)return;let{angle:h,distance:b}=g(x);if(b<.35)return;let y=(h-d.angle+540)%360-180;d.rotation=ha(d.rotation+y,d.sweep),d.angle=h,m()}),c.addEventListener("pointerup",x=>{d?.id===x.pointerId&&(f(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",f);for(let x of["pointercancel","lostpointercapture"])c.addEventListener(x,h=>{d?.id===h.pointerId&&(f(),t())});return{face:i,scale:a,input:l,setBounds(x,h,b){f(),l.min=String(x),l.max=String(h),l.step=String(b)},paint(x,h,b){b||(l.value=String(x));let y=Number(l.min),w=Number(l.max),_=Math.max(0,Math.min(1,(x-y)/(w-y)));s.style.setProperty("--dial-rotation",String(2*_-1)),o(_),l.setAttribute("aria-valuetext",h)}}}var ri=`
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
`,bt=`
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
${ri}
`;var xt="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",ya=bt+on+`
.heading-row:has(.open-schedule) { grid-template-columns:minmax(0,1fr) auto; align-items:center }
.open-schedule {
  width:36px; align-self:stretch; min-height:30px; border-radius:var(--signature-icon-border-radius,10px);
  display:grid; place-items:center; color:var(--quiet); --mdc-icon-size:18px;
}
.open-schedule:active { background:var(--control-surface) }
.schedule-dialog {
  position:fixed; inset:0; margin:auto; padding:0; border:0; background:transparent;
  width:min(520px,calc(100vw - 24px)); max-width:none;
  height:660px; max-height:calc(100dvh - 32px);
  border-radius:var(--signature-card-border-radius,22px); overflow:hidden;
}
.schedule-dialog > signature-schedule { height:100% }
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
${xt} { position:relative; isolation:isolate; --mdc-icon-size:16px }
${xt}::before {
  content:""; position:absolute; inset:0 4px; z-index:-1;
  box-sizing:border-box; max-width:36px; height:32px; margin:auto;
  border-radius:var(--climate-control-radius,9px); background:var(--control-surface);
}
${xt}:active { background:transparent }
${xt}:active::before { background:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
${xt} ha-icon { transform:none }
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
  ${xt}::before { border:1px solid ButtonText }
}
`;var Ie=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],Ue={home:["Confort","Comfort"],idle:["Éco","Eco"],night:["Nuit","Night"],away:["Absent","Away"],humidite:["Humidité","Humidity"]},va=e=>e==="humidite"?"temperature_humide":"temperature_"+e,wa=Object.keys(Ue).map(va),nt=86400;function _a(e){if(typeof e!="string")return null;if(!e.trim()||e==="unknown")return{};try{let t=JSON.parse(e);return t&&typeof t=="object"&&!Array.isArray(t)?t:null}catch{return null}}function ka(e,t,n){let i=e?.[n];return typeof i=="number"&&i>=10&&i<=25&&Number.isInteger(i*2)?i:t[va(n)]}function Ee(e){if(e==="23:59:59.999999")return nt;let t=/^(\d{1,2}):([0-5]\d)(?::([0-5]\d)(?:\.\d+)?)?$/.exec(e);if(!t)return NaN;let n=Number(t[1])*3600+Number(t[2])*60+Number(t[3]||0);return n<=nt?n:NaN}function Te(e){let t=n=>String(Math.floor(n)).padStart(2,"0");return t(e/3600)+":"+t(e%3600/60)+(e%60?":"+t(e%60):"")}function ln(e,t=new Date){let n=new Intl.DateTimeFormat("en-GB",{timeZone:e,weekday:"long",hourCycle:"h23",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(t),i=a=>n.find(r=>r.type===a).value;return{day:Ie.indexOf(i("weekday").toLowerCase()),time:Ee([i("hour"),i("minute"),i("second")].join(":"))}}function ct(e){let t=[],n=0;return e.forEach((i,a)=>{let r=Ee(i.from),o=Ee(i.to);if(!(r>=n&&o>r))throw Error("Invalid schedule");r>n&&t.push({start:n,end:r}),t.push({start:r,end:o,index:a,block:i}),n=o}),n<nt&&t.push({start:n,end:nt}),t}function za(e,t){let n=e[t.day].find(i=>i.start<=t.time&&t.time<i.end);for(let i=0;i<=7;i++){let a=(t.day+i)%7;for(let r of e[a])if(!(!i&&r.start<=t.time)&&(!!r.block!=!!n.block||r.block?.data?.target!==n.block?.data?.target))return{active:n,next:r,day:a,offset:i}}return{active:n}}function sn(e){if(!e||!Ie.some(n=>Array.isArray(e[n])))throw Error("Missing week");let t={};for(let n of Ie)t[n]=[...e[n]??[]].sort((i,a)=>Ee(i.from)-Ee(a.from)),ct(t[n]);return t}var yt=e=>Number.isFinite(e)||typeof e=="string"&&e.trim()!=="";function Aa(e,t,n,i,a,{link:r=!0,keep:o=!1}={}){if(!yt(a))throw Error("Missing target");let s=e.slice(),l=s[t];if(o&&(!l||n<Ee(l.from)||i>Ee(l.to)))throw Error("Outside slot");if(l&&r&&!o){let d=s[t-1],f=s[t+1];d&&n!==Ee(l.from)&&Ee(d.to)===Ee(l.from)&&(s[t-1]={...d,to:Te(n)}),f&&i!==Ee(l.to)&&Ee(f.from)===Ee(l.to)&&(s[t+1]={...f,from:Te(i)})}let c={...l,from:l&&Ee(l.from)===n?l.from:Te(n),to:l&&Ee(l.to)===i?l.to:Te(i)};return c.data={...l?.data,target:a},l?s[t]=c:s.push(c),o&&n>Ee(l.from)&&s.push({...l,to:c.from}),o&&i<Ee(l.to)&&s.push({...l,from:c.to}),s.sort((d,f)=>Ee(d.from)-Ee(f.from)),ct(s),s}function cn(e,t){return e.user?.is_admin===!0&&e.states?.[t]?.attributes?.editable===!0}async function Sa(e,t){let[n,i]=await Promise.all([e.callWS({type:"config/entity_registry/get",entity_id:t}),e.callWS({type:"schedule/list"})]),a=i.find(r=>r.id&&r.id===n?.unique_id);if(!a||!a.name||n.entity_id!==t||n.platform!=="schedule"||!Ie.every(r=>Array.isArray(a[r])))throw Error("Schedule not found");return{source:a,week:sn(a)}}async function Ca(e,t){if(cn(e,t))try{return await Sa(e,t)}catch{}let n=await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0});return{week:sn(n.response?.[t])}}async function Ea(e,t,n,i,a){if(!n||!cn(e,t))throw Error("Read only");let r=await Sa(e,t);if(!a())return;if(JSON.stringify(r.source)!==JSON.stringify(n))return{conflict:!0};let{name:o,icon:s}=r.source,l=await e.callWS({type:"schedule/update",schedule_id:n.id,name:o,...s?{icon:s}:{},...sn(i)});return{source:l,week:sn(l)}}var dn=new WeakMap,Ma=new Set(["unavailable","unknown"]),As=new Set(["heating","preheating"]);function Ss(e,t){let n=e.host,i=p("button","open-schedule",t);i.append(G("mdi:calendar-clock")),i.setAttribute("aria-haspopup","dialog");let a,r,o,s,l;function c(){a?.close(),a?.remove(),a=r=void 0}function d(){r&&(r.preview=n.preview,r.editMode=n.editMode,r.hass=s)}return i.addEventListener("click",f=>{if(f.stopPropagation(),a)return;a=p("dialog","schedule-dialog",e),a.setAttribute("aria-label",i.title),r=p("signature-schedule",null,a),r.closeSchedule=c,r.setConfig({type:"custom:signature-schedule",entity:o.schedule_entity,climate_entity:o.entity,profiles_entity:o.profiles_entity,name:l,pin:o.pin,...Object.fromEntries(wa.map(m=>[m,o[m]]))}),d();let g=a;a.addEventListener("close",()=>{a===g&&c()}),a.addEventListener("click",m=>{if(m.stopPropagation(),m.target!==g)return;let x=g.getBoundingClientRect();(m.clientX<x.left||m.clientX>x.right||m.clientY<x.top||m.clientY>x.bottom)&&c()}),a.addEventListener("keydown",m=>m.stopPropagation()),a.showModal()}),{close:c,update(f,g,m,x){s&&s.user?.id!==f.user?.id&&c(),s=f,o=g,l=m,i.title=(x?"Ouvrir le planning":"Open schedule")+" · "+l,i.setAttribute("aria-label",i.title),d()}}}function Cs(e,t,n){let i=e.host,a=t.entity,r=p("style");r.textContent=ya;let o=p("ha-card","thermostat");e.replaceChildren(r,o);let s=p("div","heading-row",o),l=p("button","heading",s),c=p("span","icon-box",l),d=G("mdi:radiator");p("span","icon",c).append(d);let f=an(s,c,i,t.mode_badge?.tap_action),g=t.schedule_entity?Ss(e,s):null,m=t.variant==="dial",x=m?p("div","dial-controls",o):o,h=m?xa(x,Y):null;o.toggleAttribute("data-dial",m);let b=p("span","name",l),y=m?x:p("div","controls",o),w=p("button","step decrease",y);w.append(G("mdi:minus"));let _=p("div","readings",h?.face??y),A=p("output","setpoint",_),z=p("span","reading",A),k=p("span","unit",A),C=p("span","current",_),u=p("button","step increase",y);u.append(G("mdi:plus"));let P=h??Ge(o),{scale:v,input:j}=P,S=t.climate_controls?ga(o,i,a):null,M,L,I,T,q,K,W,V,U,ce,te=t.mode_buttons??[],me=te.length?p("div","mode-footer",o):null,le=me&&p("div","mode-controls",me);le?.setAttribute("role","group");let X=te.map((de,_e)=>{let J=p("button","mode-button",le);J.dataset.pinIndex=_e+1;let ye=p("span",null,J);return J.addEventListener("click",()=>{J.disabled||J.hidden||J.getAttribute("aria-pressed")==="true"||ke(M,i,a,t.mode_buttons[_e].tap_action,J)}),{button:J,label:ye}});function F(){let de=ce??V??I,_e=de==null?"—":K(de);N(z,_e),N(k,de==null?"":T),A.setAttribute("aria-label",de==null?"—":`${_e} ${T}`);let J=V!=null;w.disabled=!L||J||L.down===L.value,u.disabled=!L||J||L.up===L.value,v.hidden=!L||L.min===L.max,j.disabled=v.hidden||J,!v.hidden&&P.paint(de,`${_e} ${T}`,ce!=null)}function D(){clearTimeout(U),V=void 0}function B(de,_e){if(ce=void 0,!L||V!=null||!Number.isFinite(de)||de===L.value||de<L.min||de>L.max){F();return}ke(M,i,a,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:a},data:{temperature:de}},_e)!==!1&&(V=de,U=setTimeout(()=>{D(),F()},5e3)),F()}w.addEventListener("click",()=>B(L?.down,w)),u.addEventListener("click",()=>B(L?.up,u)),j.addEventListener("input",()=>{!L||V!=null||!Number.isFinite(j.valueAsNumber)||(ce=j.valueAsNumber,F())}),j.addEventListener("change",()=>B(j.valueAsNumber,j));function Y(){ce=void 0,F()}j.addEventListener("blur",Y),j.addEventListener("pointercancel",Y);function ue(de,_e){M=de,t=_e;let J=M.states?.[a],ye=J?.attributes??{},Se=!!J&&!Ma.has(J.state),O=(M.locale?.language||M.language||"en").startsWith("fr"),se=T;T=M.config?.unit_system?.temperature||"°C",q=Le(M,2).format,K=h&&T==="°C"?Le(M,2,1).format:q;let Q=L;L=ti(J,T),!L||se!==T||Q?.min!==L.min||Q?.max!==L.max||Q?.step!==L.step?(ce=void 0,D(),L&&P.setBounds(L.min,L.max,L.step)):Q.value!==L.value&&D(),I=Se&&Xt(J)?H(ye.temperature):null;let be=String(t.name||ye.friendly_name||a||"Thermostat");g?.update(M,t,be,O),N(b,be),l.disabled=!a,l.setAttribute("aria-label",be),oe(l,M,i,a,{...t,tap_action:t.tap_action??{action:"more-info"}}),j.setAttribute("aria-label",(O?"Consigne":"Setpoint")+" · "+be),w.setAttribute("aria-label",O?"Diminuer la consigne":"Decrease setpoint"),u.setAttribute("aria-label",O?"Augmenter la consigne":"Increase setpoint");let Ce=!Se||J.state==="off"?"off":As.has(ye.hvac_action)?"heating":ye.hvac_action==="cooling"?"cooling":"idle";o.dataset.state=Ce,typeof M.themes?.darkMode=="boolean"&&(o.style.colorScheme=M.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",ie(t.color,"")),d.style.color=ie(t.icon_color,""),d.icon=t.icon||ye.icon||(Ce==="heating"?"mdi:fire":Ce==="cooling"?"mdi:snowflake":"mdi:radiator");let ee=Se?H(ye.current_temperature):null;if(C.hidden=ee==null,ee!=null){N(C,`${q(ee)}°`);let ne=O?"Température actuelle":"Current temperature";C.setAttribute("aria-label",`${ne} · ${q(ee)} ${T}`),C.title=C.getAttribute("aria-label")}if(S?.update(M,J,Se,O),le){let ne=M.states?.[t.mode_entity||t.automation_entity||a],fe=String(t.mode_state??ne?.state??"").trim(),re=fe!==""&&!Ma.has(fe);le.setAttribute("aria-label",O?"Mode du thermostat":"Thermostat mode"),X.forEach(({button:he,label:ge},Oe)=>{let Ve=t.mode_buttons[Oe],Lt=String(Ve.name??"").trim(),Ze=String(Ve.state??"").trim(),Hi=Ve.tap_action?.action??Ve.tap_action;N(ge,Lt),he.hidden=!Lt||!Ze||!Hi||Hi==="none",he.disabled=!Se||!re,he.setAttribute("aria-pressed",String(Se&&re&&Ze===fe))}),me.hidden=X.every(({button:he})=>he.hidden)}f(M,t,O,!!me&&!me.hidden);let ae=ve(t);W?.remove(),W=we(M,t,ae),W&&c.append(W),Me(o,M,t,ae),F()}return{rawConfig:n,isDial:m,card:o,update:ue,dispose(){g?.close(),D(),S?.dispose()}}}function La(e,t,n,i=t){let a=dn.get(e);(!a||a.rawConfig!==i||a.isDial!==(t.variant==="dial")||a.card.parentNode!==e)&&(a?.dispose(),a=Cs(e,t,i),dn.set(e,a)),a.update(n,t)}function Na(e){dn.get(e)?.dispose(),dn.delete(e)}function oi(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(a/2**(8*o))&255);let r=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let b=0;b<16;b++){let y=o+b*4;s[b]=i[y]<<24|i[y+1]<<16|i[y+2]<<8|i[y+3]}for(let b=16;b<64;b++){let y=s[b-15],w=s[b-2],_=r(y,7)^r(y,18)^y>>>3,A=r(w,17)^r(w,19)^w>>>10;s[b]=s[b-16]+_+s[b-7]+A>>>0}let[l,c,d,f,g,m,x,h]=n;for(let b=0;b<64;b++){let y=r(g,6)^r(g,11)^r(g,25),w=g&m^~g&x,_=h+y+w+t[b]+s[b]>>>0,A=r(l,2)^r(l,13)^r(l,22),z=l&c^l&d^c&d,k=A+z>>>0;h=x,x=m,m=g,g=f+_>>>0,f=d,d=c,c=l,l=_+k>>>0}[l,c,d,f,g,m,x,h].forEach((b,y)=>{n[y]=n[y]+b>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var Pa=Symbol("signature-reaction-dispatched"),si=Symbol("signature-reaction-is-current"),ja=e=>/\{[\{%#]/.test(e);function Ta(e,t,n,i,a){let r=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],f=[],g=new Map,m=new Set,x=E=>{let O=Number(E);return Number.isFinite(O)&&O>0?Math.min(O,86400)*1e3:0},h=()=>r.location.pathname+r.location.search+r.location.hash,b=E=>E===!0||E===1||["true","on","yes","1"].includes(String(E).trim().toLowerCase()),y=E=>typeof E=="string"?E.trim()||null:Number.isFinite(E)?E:null,w=(E,O)=>!O||Object.entries(O).every(([se,Q])=>Q&&typeof Q=="object"&&!Array.isArray(Q)?w(E?.[se],Q):JSON.stringify(E?.[se])===JSON.stringify(Q)),_={capture:!0,passive:!0},A=!1,z,k=o.now(),C=!1,u,P,v=!1,j=E=>{let O=E.host,se=O.hass??E.hass,Q=O._config??E.config;return O.isConnected&&!O.editMode&&!O.preview&&se?.connection===e&&se?.user?.id===t&&!!se?.user?.is_admin===E.admin&&Q?.reactions===E.options},S=()=>{if(P&&j(P))return P;P=void 0;for(let E of c)if(j(E)){P=E;break}return P},M=()=>!A&&!C&&e.connected!==!1&&!!S(),L=(E,O)=>{E.warning!==O&&(E.warning=O,i.console.warn("Signature Reactions [règle "+E.number+"]: "+O))},I=E=>{if(E)try{Promise.resolve(E()).catch(()=>{})}catch{}},T=E=>{l(E.delayTimer),E.delayTimer=void 0,E.generation++;for(let O of[...m])O.entry===E&&O.cancel()},q=(E,O,se)=>{let Q=g.get(E);Q||(Q={active:!0,callbacks:new Set([se])},g.set(E,Q),Promise.resolve(e.subscribeMessage(be=>{if(Q.active&&!A)for(let Ce of Q.callbacks)Ce(be)},O)).then(be=>{Q.active?Q.unsubscribe=be:I(be)}).catch(()=>{if(!(!Q.active||A))for(let be of d)be.subscription===E&&L(be,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),Q.callbacks.add(se)},K=E=>{E.defaultPrevented||E.detail?.[Pa]?.()},W=(E,O,se)=>{let Q=S();if(!M()||!Q||!E?.action||E.action==="none"||E.action==="navigate"&&!le(E.navigation_path))return;let be={action:"tap",config:{entity:Q.config.entity,tap_action:E}},Ce=h();be[si]=()=>M()&&j(Q)&&h()===Ce&&(!se||se()),O&&(be[Pa]=O),Q.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:be}))},V=E=>typeof E=="string"?ja(E):E&&typeof E=="object"&&Object.values(E).some(V),U=async(E,O,se,Q)=>{if(!Q)return O;let be=!1,Ce=E.data,ee=async ne=>Array.isArray(ne)?Promise.all(ne.map(ee)):ne&&typeof ne=="object"?Object.fromEntries(await Promise.all(Object.entries(ne).map(async([fe,re])=>[fe,await ee(re)]))):typeof ne!="string"||!ja(ne)?ne:new Promise(fe=>{let re={active:!0,entry:E};m.add(re);let he=ge=>{re.active&&(re.active=!1,l(re.timer),m.delete(re),I(re.unsubscribe),fe(ge))};re.cancel=()=>{be=!0,he(void 0)},re.timer=s(re.cancel,1e4),Promise.resolve(e.subscribeMessage(ge=>{ge?.error||!M()||se!==E.generation?re.cancel():he(ge?.result)},{type:"render_template",template:ne,variables:{event:{data:Ce},user_id:t},report_errors:!0})).then(ge=>{re.active?re.unsubscribe=ge:I(ge)}).catch(re.cancel)}),ae=await ee(O);return be?(M()&&se===E.generation&&L(E,"paramètre Jinja invalide ou indisponible ; action annulée."),null):ae},ce=()=>{u&&(l(u.timer),u=null)},te=()=>{for(let E of f)u&&(l(E.idleTimer),E.idleTimer=void 0),!E.idleTimer&&!E.idleFired&&!u&&!A&&(E.idleTimer=s(()=>{if(E.idleTimer=void 0,o.now()<k+E.idleAfter){te();return}M()&&(E.idleFired=!0,v=!0,F(E,{}))},Math.max(0,k+E.idleAfter-o.now())))},me=()=>{let E=u;if(!(!E||!M())){if(ce(),!E.expected||h()===E.expected){let O=E.entry.generation;W(E.action,void 0,()=>E.entry.generation===O)}k=o.now(),te()}},le=E=>{if(typeof E!="string"||!E||!/^(\/|\?|#)/.test(E)||E.startsWith("//"))return null;try{let O=new URL(E,r.location.href);return O.origin===r.location.origin?O.pathname+O.search+O.hash:null}catch{return null}},X=async E=>{if(!M())return;let{rule:O}=E,se=E.generation,Q=await U(E,O.action,se,E.actionTemplate),be=E.returnAfter||O.return_on_false,Ce=be&&(O.return_mode==="action"||!!O.return_action),ee=Ce?await U(E,O.return_action,se,E.returnTemplate):null;if(!M()||se!==E.generation||!Q||Ce&&!ee)return;let ae=Q.action==="navigate"?le(Q.navigation_path):null;if(Q.action==="navigate"&&!ae){L(E,"destination interne invalide.");return}let ne=be?u?.entry===E?u.origin:h():void 0,fe=E.returnAfter,re=()=>se===E.generation;if(!be){W(Q,void 0,re),k=o.now(),te();return}let he=!1;W(Q,()=>{if(he||!M()||se!==E.generation)return;if(he=!0,!ae&&!Ce){L(E,"le retour précédent nécessite une action de navigation.");return}let ge=Ce?ee:{action:"navigate",navigation_path:ne,navigation_replace:!0};ce(),u={entry:E,origin:ne,expected:ae,action:ge,deadline:fe?o.now()+fe:0},fe&&(u.timer=s(me,fe)),k=o.now(),te()},re)},F=(E,O)=>{if(!M())return;T(E),E.data=O;let se=E.generation,Q=E.delay;Q?E.delayTimer=s(()=>{E.generation===se&&X(E)},Q):X(E)},D=(E,O)=>{if(O?.error){T(E),E.seeded=!1,E.initial=!1,L(E,"template invalide ; aucune action exécutée.");return}let se=E.onChange?y(O?.result):b(O?.result),Q=se!==null&&se!==!1,be=E.value,Ce=E.seeded,ee=E.initial!==!1;E.initial=!1,(Q||!E.onChange)&&(E.value=se),E.seeded=!0,M()&&(Q&&(Ce?se!==be:ee&&E.rule.fire_on_load===!0)&&F(E,{}),Q||(T(E),E.rule.return_on_false&&u?.entry===E&&me()))},B=()=>{M()&&u?.expected&&h()!==u.expected&&(ce(),k=o.now(),te())},Y=E=>{if(!(E.isTrusted===!1||!M())&&(k=o.now(),v)){v=!1;for(let O of f)O.idleFired=!1;te()}},ue=()=>{C=!0;for(let E of d)E.seeded=!1,E.initial=!1,T(E)},de=()=>{C=!1;for(let E of d)E.seeded=!1;u?.deadline&&(l(u.timer),u.timer=s(me,Math.max(0,u.deadline-o.now()))),k=o.now(),te()},_e=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],J={add(E){l(z),c.add(E),ye&&E.host.addEventListener("hass-action",K),u?.deadline&&u.deadline<=o.now()&&(l(u.timer),u.timer=s(me,0)),u||te()},remove(E,O){c.delete(E),ye&&E.host.removeEventListener("hass-action",K),P===E&&(P=void 0),c.size||(l(z),O?J.dispose():z=s(()=>J.dispose(),2e4))},dispose(){if(!A){A=!0,l(z),ce();for(let E of d)T(E),l(E.idleTimer);for(let E of g.values())E.active=!1,I(E.unsubscribe);for(let E of[...m])E.cancel();if(f.length)for(let E of _e)r.removeEventListener(E,Y,_);ye&&(r.removeEventListener("location-changed",B),r.removeEventListener("popstate",B),r.removeEventListener("hashchange",B)),e.removeEventListener?.("disconnected",ue),e.removeEventListener?.("ready",de);for(let E of c)E.host.removeEventListener("hass-action",K);c.clear(),P=void 0,a()}}};for(let E of n){let O=E.trigger==="idle"?x(E.seconds):0,se={rule:E,number:d.length+1,generation:0,seeded:!1,onChange:E.on_change===!0,delay:x(E.delay),returnAfter:x(E.return_after),idleAfter:O,actionTemplate:V(E.action),returnTemplate:V(E.return_action)};d.push(se),E.trigger==="idle"&&f.push(se)}let ye=d.some(E=>E.returnAfter||E.rule.return_on_false),Se=!1;if(J.start=E=>{if(!(A||Se)){if(E.hass.user?.id!==t){J.dispose();return}Se=!0;for(let O of d)if(O.rule.trigger!=="idle"){if(O.rule.trigger==="template"){if(typeof O.rule.template!="string"||!O.rule.template.trim())continue;O.subscription="template:"+O.rule.template,q(O.subscription,{type:"render_template",template:O.rule.template,variables:{user_id:t},report_errors:!0},se=>D(O,se));continue}E.hass.user?.is_admin&&(O.subscription="event:"+O.rule.event_type,q(O.subscription,{type:"subscribe_events",event_type:O.rule.event_type},se=>{M()&&S()?.hass.user?.is_admin&&w(se?.data,O.rule.event_data)&&F(O,se.data||{})}))}}},f.length)for(let E of _e)r.addEventListener(E,Y,_);return ye&&(r.addEventListener("location-changed",B),r.addEventListener("popstate",B),r.addEventListener("hashchange",B)),e.addEventListener?.("disconnected",ue),e.addEventListener?.("ready",de),J}var qa=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),o=r?"Code requis":"PIN required",s=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",o),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(S=>'<button type="button" data-digit="'+S+'">'+S+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let f=d.querySelector("form"),g=d.querySelector("input"),m=d.querySelector(".signature-pin-error"),x=d.querySelector("[data-reveal]"),h=d.querySelector("[data-clear]"),b=[...d.querySelectorAll("[data-digit]")],y=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=o,g.setAttribute("aria-label",s),g.placeholder=s,d.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),h.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),x.setAttribute("aria-label",c),y.setAttribute("aria-label",l),g.inputMode="none",g.readOnly=!0;let w=!1,_=!1,A=!1,z=()=>/^[0-9]+$/.test(g.value),k=()=>{g.disabled=x.disabled=w||_,b.forEach(S=>{S.disabled=w||_}),h.disabled=w||_||!g.value,y.disabled=w||_||!z()},C=()=>{g.type="password",x.setAttribute("aria-pressed","false"),x.setAttribute("aria-label",c)},u=()=>{A||(A=!0,g.value="",C(),d.open&&d.close(),d.remove(),a())},P=S=>{!w&&!_&&!A&&(g.value+=S,k(),g.focus())};b.forEach(S=>S.addEventListener("click",()=>P(S.dataset.digit))),h.addEventListener("click",()=>{g.value="",k(),g.focus()}),g.addEventListener("input",k),x.addEventListener("click",()=>{let S=g.type==="password";g.type=S?"text":"password",x.setAttribute("aria-pressed",String(S)),x.setAttribute("aria-label",S?r?"Masquer le code":"Hide PIN":c),g.focus()}),d.addEventListener("keydown",S=>{if(S.key==="Escape"){S.preventDefault(),S.stopPropagation(),u();return}w||_||S.ctrlKey||S.metaKey||S.altKey||(/^[0-9]$/.test(S.key)?(S.preventDefault(),P(S.key)):["Backspace","Delete"].includes(S.key)?(S.preventDefault(),g.value=S.key==="Delete"?"":g.value.slice(0,-1),k()):S.key==="Enter"&&S.target===g&&(S.preventDefault(),y.disabled||f.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",u);let v=S=>{let{left:M,right:L,top:I,bottom:T}=d.getBoundingClientRect();return S.target===d&&(S.clientX<M||S.clientX>L||S.clientY<I||S.clientY>T)},j=!1;d.addEventListener("pointerdown",S=>{j=v(S)}),d.addEventListener("pointercancel",()=>{j=!1}),d.addEventListener("click",S=>{let M=j&&v(S);j=!1,M&&(S.preventDefault(),S.stopPropagation(),u())}),d.addEventListener("cancel",S=>{S.preventDefault(),u()}),d.addEventListener("close",u),f.addEventListener("submit",async S=>{if(S.preventDefault(),A||w||_||!z()||!f.reportValidity())return;if(!n()){g.value="",m.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,_=!0,k();return}w=!0,m.hidden=!0;let M=g.value;g.value="",C(),k();try{let L=await i(M);if(A)return;L?(m.textContent=L,m.hidden=!1):u()}catch{if(A)return;m.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{w=!1,A||(k(),g.focus())}}),k(),e.append(d);try{d.showModal(),g.focus()}catch{u()}return{dialog:d,dismiss:u}},li=`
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
`;var vt=new WeakMap,Fa=["hass-action","hass-more-info"];function Ia(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function ci(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var Es=[...new Set([...li.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function Ms(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of Es)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=li,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function Oa(e,t,n,i){let{host:a,options:r,user:o}=e,{index:s,available:l}=ci(a,t);if(!l)return;if(!Ia(r,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:d}=Ms(a),f=e.hass.language||e.hass.locale?.language||"en",g=f.startsWith("fr"),m=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?oi(String(r.code)):null),x={};return e.pending=x,new Promise((h,b)=>{let y=()=>{let A=ci(a,t);return vt.get(a)===e&&e.pending===x&&A.available&&A.index===s&&(!i||i())&&(!a.hass||a.hass.user?.id===o&&a.hass.connection===e.connection)};x.current=y;let _=qa({root:c,lang:f,available:y,onDismiss:()=>{e.pending===x&&(e.pending=void 0),d.remove(),h()},onSubmit:A=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return g?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(oi(A)!==m.toLowerCase())return g?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!y())return g?"Commande expirée.":"Action expired.";try{h(n())}catch(z){b(z)}}});x.dismiss=_.dismiss})}function di(e,t,n){let i=vt.get(e);return i?Oa(i,t??e,n):n()}function ui(e){let t=vt.get(e);if(t){vt.delete(e),t.pending?.dismiss();for(let n of Fa)e.removeEventListener(n,t.intercept,!0)}}function $a(e,t,n){let i=t.pin,a=vt.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(ui(e),!i||i.enabled===!1)return;let r=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(r.delete(s))return;let l=s.composedPath()[0],{index:c}=ci(e,l);if(!Ia(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let d=structuredClone(s.detail);if(d&&typeof d=="object")for(let f of Object.getOwnPropertySymbols(s.detail))d[f]=s.detail[f];Oa(o,l,()=>{let f=new CustomEvent(s.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});r.add(f),l.dispatchEvent(f)},d?.[si])},vt.set(e,o);for(let s of Fa)e.addEventListener(s,o.intercept,!0)}var Wa=`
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
.day-tools,.profiles { display:flex; align-items:center; gap:5px }
.profiles { width:auto; padding-inline:9px; font-size:var(--small); font-weight:var(--emphasis) }
.profile-editor legend { padding-bottom:3px }
.profile-editor > .caption { margin-bottom:5px }
.profile-row { display:grid; grid-template-columns:auto minmax(0,1fr) auto; align-items:center; gap:9px; min-height:48px; padding-inline-start:5px }
.profile-row > ha-icon { color:color-mix(in srgb,var(--tone) 75%,var(--ink)); --mdc-icon-size:20px }
.profile-row .adjust input { font-weight:var(--emphasis) }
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
`;function Xe(e,t,n,i,a){let r=p("button",t,e);return a?(r.setAttribute("aria-label",n),r.title=n,r.append(G("mdi:"+a))):N(r,n),r.onclick=i,r}function pi(e,t,n,i,a=!1){let r=p("div","time-field",e);N(p("span","caption",r),t);let o=p("div","digits",r);function s(f,g,m){o.childElementCount&&N(p("span",null,o),":");let x=p("select",null,o);x.setAttribute("aria-label",t+" · "+f);for(let h=0;h<g;h++)x.add(new Option(String(h).padStart(2,"0"),h));return x.value=m,x}let l=s(i("heures","hours"),a?25:24,Math.floor(n/3600)),c=s(i("minutes","minutes"),60,Math.floor(n%3600/60)),d=n%60?s(i("secondes","seconds"),60,n%60):null;return r.append(G("mdi:clock-outline")),r.onclick=f=>{if(!f.target.closest("select")){l.focus();try{l.showPicker?.()}catch{}}},()=>{for(let f of d?[c,d]:[c])f.disabled=l.value==="24",f.disabled&&(f.value=0);return Number(l.value)*3600+Number(c.value)*60+Number(d?.value||0)}}function mi(e,t,n=!1){let i=p("label","check",e),a=p("input",null,i);return a.type="checkbox",a.checked=n,N(p("span",null,i),t),a}function Ls(e,t){if(e===nt)return t("Journée entière","All day");if(e%60)return Te(e);let n=e%3600/60;return e<3600?n+" min":Math.floor(e/3600)+" h"+(n?" "+String(n).padStart(2,"0"):"")}var fi={home:"home-outline",idle:"leaf",night:"weather-night",away:"door-open",humidite:"water-outline",fixed:"thermometer"};function Ba(e,t,n,i,a,r,o=!1){let s=o?" · "+t:"",l=p("div","adjust",e),c=Xe(l,"decrease",a("Diminuer","Decrease")+s,()=>g(-1),"minus"),d=p("input",null,l);d.type="number",d.inputMode="decimal",d.step=o?i.step:"any",d.min=i.min,d.max=i.max,d.setAttribute("aria-label",t+" ("+i.unit+")"),d.value=n??"",N(p("span",null,l),i.unit);let f=Xe(l,"increase",a("Augmenter","Increase")+s,()=>g(1),"plus");function g(m){let x=Number.isFinite(d.valueAsNumber)?d.valueAsNumber+m*i.step:i.min;d.value=Math.max(i.min,Math.min(i.max,Number(x.toFixed(3)))),r()}return()=>{let m=d.valueAsNumber;return c.disabled=m<=i.min,f.disabled=m>=i.max,d.validity.valid?m:NaN}}function gi(e,t,n){for(let i of e.querySelectorAll(".profile-temp")){let a=t(i.parentElement.dataset.tone);N(i,Number.isFinite(a)?n(a):""),i.hidden=!Number.isFinite(a)}}function Ns(e,{row:t,t:n,reading:i,temp:a,bounds:r},o){let s=t.block?.data?.target,l=typeof s=="string"&&Object.hasOwn(Ue,s),c=t.block?yt(s)?l?s:typeof s=="number"?"fixed":"custom":null:"home",d=c,f=n("Profil","Profile");N(p("strong","profile-heading",e),f);let g=p("div","profile-grid",e);g.setAttribute("role","group"),g.setAttribute("aria-label",f);let m=[];function x(k,C){let u=Xe(g,"choice","",()=>{d=k,o()});u.dataset.tone=k,fi[k]&&u.append(G("mdi:"+fi[k])),N(p("span","choice-name",u),C);let P=G("mdi:check");return P.className="tick",u.append(P),m.push(u),u}for(let[k,C]of Object.entries(Ue)){let u=x(k,n(...C));p("strong","profile-temp",u)}gi(g,i,a);let h=x("fixed",n("Fixe","Fixed")),b=p("strong",null,h);c==="custom"&&x("custom",String(s));let y=p("div","fixed-value",e),w=n("Température fixe","Fixed temperature");N(p("span","caption",y),w);let _=[i(c),r.current,i("home")].find(k=>Number.isFinite(k)&&k>=r.min&&k<=r.max),A=Ba(y,w,typeof s=="number"?s:_,r,n,o);return{originalName:l?n(...Ue[s]):c==="fixed"?a(s):s,read(){for(let C of m)C.setAttribute("aria-pressed",String(C.dataset.tone===d));y.hidden=d!=="fixed";let k=A();if(N(b,Number.isFinite(k)?a(k):"—"),d==="fixed"){if(!Number.isFinite(k))throw Error();return k}return d==="custom"?s:d}}}function Ps(e,t,n){let{row:i,blocks:a,dayNames:r,day:o,t:s}=t,l=p("div","slot-heading",e);N(p("strong",null,l),r[o]);let c=p("span","caption",l),d=p("div","slot-actions",l),f=p("div","slot-editor",e),g=p("div","times",f),m=pi(g,s("Début","Start"),i.start,s),x=pi(g,s("Fin","End"),i.end,s,!0),h=Ns(f,t,n),b=a[i.index-1],y=a[i.index+1],w=b&&Ee(b.to)===i.start,_=y&&Ee(y.from)===i.end,A=w||_?mi(f,s("Ajuster les créneaux voisins","Adjust adjacent slots"),!0):null,z=mi(f,""),k=!1;z.oninput=()=>{k=!0};let C=p("div","confirm",e),u="edit",P;function v(j){if(u=j,f.hidden=d.hidden=u!=="edit",C.replaceChildren(),u==="split"){let S=Math.floor((i.start+i.end)/120)*60;P=pi(C,s("Heure de séparation","Split time"),S,s),N(p("div","pending-action",C),s("Les deux créneaux garderont le même profil.","Both slots will keep the same profile."))}u==="delete"&&N(p("strong",null,C),s("Supprimer ce créneau ?","Delete this slot?")),n()}if(i.block){if(yt(i.block.data?.target)&&i.end-i.start>=120){let j=Xe(d,"split",s("Diviser le créneau","Split slot"),()=>v("split"),"content-cut");N(p("span",null,j),s("Diviser","Split"))}Xe(d,"delete",s("Supprimer le créneau","Delete slot"),()=>v("delete"),"trash-can-outline")}return{back:()=>u==="edit"?t.cancel():v("edit"),read(j){if(N(j,u==="delete"?s("Supprimer","Delete"):u==="split"?s("Diviser","Split"):s("Enregistrer","Save")),j.classList.toggle("danger",u==="delete"),u!=="edit"&&N(c,Te(i.start)+" – "+Te(i.end)),u==="delete")return a.filter((U,ce)=>ce!==i.index);if(u==="split"){let U=P();if(!(i.start<U&&U<i.end))throw Error();let ce=a.slice();return ce.splice(i.index,1,{...i.block,to:Te(U)},{...i.block,from:Te(U)}),ce}let S=m(),M=x();N(c,i.block?M>S?Ls(M-S,s):"—":s("Nouveau créneau","New slot"));let L=h.read(),I=S>i.start,T=M<i.end,K=i.block&&S>=i.start&&M<=i.end&&S<M&&(I||T)&&yt(i.block.data?.target)&&L!==i.block.data.target,W=w&&S!==i.start||_&&M!==i.end;if(z.parentElement.hidden=!K,K){k||(z.checked=!W||I&&T);let U=I&&T?s("avant et après","before and after"):I?s("avant","before"):s("après","after");N(z.nextElementSibling,s("Garder ","Keep ")+h.originalName+" "+U)}let V=K&&z.checked;return A&&(A.parentElement.hidden=V||!W),L===null?null:Aa(a,i.index,S,M,L,{link:!!A?.checked,keep:V})}}}function Da(e,t){let{week:n,day:i,row:a,dayNames:r,t:o,zone:s,preview:l,cancel:c,submit:d}=t,f=p("div","editing",e),g=p("fieldset",null,f),m=n[Ie[i]],x,h=c;if(a){g.setAttribute("aria-label",r[i]);let z=Ps(g,{...t,blocks:m},A);x=()=>({[Ie[i]]:z.read(_)}),h=z.back}else{N(p("legend",null,g),r[i]+" · "+o("Copier la journée","Copy day")),N(p("div","pending-action",g),o("Remplacer les jours sélectionnés","Replace the selected days"));let z=p("div","targets",g),k=Ie.map((C,u)=>u!==i&&mi(z,r[u]));x=()=>Object.fromEntries(Ie.filter((C,u)=>k[u]?.checked).map(C=>[C,m]))}let b=t.actions??g,y=p("div","validation",b);y.setAttribute("role","status");let w=p("div","edit-footer",b);Xe(w,"cancel",o("Annuler","Cancel"),h);let _=Xe(w,"save",o("Enregistrer","Save"),()=>{let z=A();!z||_.disabled||d(z,_,g,y)});function A(){try{let z=x();if(Object.entries(z).some(([S,M])=>!M||M.some(L=>!yt(L.data?.target)&&!n[S].includes(L)))){l(n),_.disabled=!0,N(y,a?z[Ie[i]]?o("Attribue un profil au créneau voisin avant de l’ajuster.","Assign a profile to the adjacent slot before adjusting it."):o("Choisis un profil ou une température fixe.","Choose a profile or a fixed temperature."):o("Attribue un profil à chaque créneau avant de copier la journée.","Assign a profile to each slot before copying the day."));return}let k={...n,...z},C=ln(s),u=S=>ct(S[Ie[C.day]]).find(M=>M.start<=C.time&&M.end>C.time).block,P=u(n),v=u(k),j=!!P!=!!v||P?.data?.target!==v?.data?.target;return N(y,j?o("Le créneau actif change. Le chauffage peut repasser en Auto.","The current slot changes. Heating may switch back to Auto."):""),l(k),_.disabled=!Object.keys(z).length||JSON.stringify(k)===JSON.stringify(n),k}catch{l(n),_.disabled=!0,N(y,o("Vérifie les horaires, les chevauchements et la température.","Check the times, overlapping slots and temperature."))}}return g.oninput=g.onchange=A,A(),f}function Ra(e,{data:t,attributes:n,reading:i,t:a,actions:r,cancel:o,submit:s}){let l=p("div","editing",e),c=p("fieldset","profile-editor",l);N(p("legend",null,c),a("Températures des profils","Profile temperatures")),N(p("span","caption",c),a("Pour tous les créneaux de cette pièce.","For every slot in this room."));let d=Object.entries(Ue).map(([h,b])=>{let y=a(...b),w=p("div","profile-row",c);w.dataset.tone=h,w.append(G("mdi:"+fi[h])),N(p("strong",null,w),y);let _=Ba(w,y,i(h),{min:10,max:25,step:.5,unit:"°C"},a,x,!0);return[h,_]}),f=p("div","validation",r??c);f.setAttribute("role","status");let g=p("div","edit-footer",r??c);Xe(g,"cancel",a("Annuler","Cancel"),o);let m=Xe(g,"save",a("Enregistrer","Save"),()=>{let h=x();m.disabled||s(h,m,c,f)});function x(){let h=d.map(([_,A])=>[_,A()]),b=JSON.stringify({...t,...Object.fromEntries(h)}),y=[...b].length,w=h.some(([,_])=>!Number.isFinite(_))?a("Saisis cinq températures de 10 à 25 °C par pas de 0,5 °C.","Enter five temperatures from 10 to 25 °C in 0.5 °C steps."):y>(n?.max??255)||y<(n?.min??0)?a("Vérifie la longueur autorisée par l’assistant Texte.","Check the text helper length limits."):"";return N(f,w),m.disabled=!!w||h.every(([_,A])=>t[_]===A),b}return c.oninput=c.onchange=x,x(),l}var pn=new WeakMap,js=[["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"],["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]],Va=e=>e/nt*100+"%",Ha=e=>{let t=e?.data?.target;return e?typeof t=="number"?"fixed":Object.hasOwn(Ue,t)?t:"custom":"gap"},Ft=e=>!!e&&!["unknown","unavailable"].includes(e.state),Ka=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function un(e,t,n,i,a){let r=p("button","icon-button "+t,e);return r.append(G("mdi:"+n)),r.setAttribute("aria-label",i),r.title=i,r.onclick=a,r}function Ts(e,t,n,i){let a=e.host,r=t.entity,o=Ka(i),s=(ee,ae)=>o?ae:ee,l=js[o],c=i.config?.time_zone,d=i.config?.unit_system?.temperature||"°C",f=Le(i,2).format,g=ee=>f(ee)+" "+d,m,x,h=ee=>ka(x,t,ee),b=ee=>{if(!ee)return s("Hors plage","Outside schedule");let ae=ee.data?.target;if(typeof ae=="number")return g(ae);if(!Object.hasOwn(Ue,ae))return String(ae??s("Actif","Active"));let ne=h(ae);return Ue[ae][o]+(Number.isFinite(ne)?" · "+g(ne):"")},y,w,_,A,z,k,C,u,P,v,j,S=p("style");N(S,Wa);let M=p("ha-card","schedule");M.classList.toggle("modal",!!a.closeSchedule),e.replaceChildren(S,M);let L=p("div","header",M),I=G("mdi:calendar-clock");p("span","icon",L).append(I);let T=p("div","title",L),q=p("div","name",T),K=p("div","caption",T),W=p("div","setpoint",L),V=un(L,"refresh","refresh",s("Actualiser","Refresh"),E);a.closeSchedule&&un(L,"close","close",s("Fermer","Close"),a.closeSchedule);let U=a.closeSchedule?p("div","modal-body",M):M,ce=p("div","summary",U),te=p("div","current",ce),me=p("div","next",ce),le=p("div","notice",U);le.setAttribute("role","status");let X=p("div","week",U),F=p("div","axis",X);for(let ee of[0,6,12,18,24])N(p("span",null,F),ee+" h");let D=Ie.map((ee,ae)=>{let ne=p("button","day",X);ne.setAttribute("aria-label",l[ae]),ne.onclick=()=>{_=ae,Se()},N(p("span","weekday",ne),l[ae].slice(0,3));let fe=p("span","track",ne);return{button:ne,track:fe}}),B=p("div","detail",U),Y=a.closeSchedule?p("fieldset","modal-actions",M):null;function ue(ee){y=ee,w=ee&&Ie.map(ae=>ct(ee.week[ae]))}function de(ee){ee.forEach((ae,ne)=>{let{button:fe,track:re}=D[ne];fe.setAttribute("aria-pressed",String(ne===_)),fe.disabled=!!A,fe.toggleAttribute("data-today",ne===v.day),re.replaceChildren();for(let{start:he,end:ge,block:Oe}of ae){let Ve=p("span","segment",re);Ve.style.width=Va(ge-he),Ve.dataset.tone=Ha(Oe),Ve.title=Te(he)+" – "+Te(ge)+" · "+b(Oe)}ne===v.day&&(p("span","marker",re).style.left=Va(v.time))})}function _e(ee){let{active:ae,next:ne,day:fe,offset:re}=za(ee,v);if(te.replaceChildren(),me.replaceChildren(),N(p("span","caption",te),s("Prévu maintenant","Scheduled now")),N(p("strong",null,te),b(ae.block)),ne){let he=Te(ne.start),ge=re?(re===1?s("Demain","Tomorrow"):l[fe])+" · "+he:s("À ","At ")+he;N(p("span","caption",me),ge),N(p("strong",null,me),b(ne.block))}else N(p("span","caption",me),s("Prochain changement","Next change")),N(p("strong",null,me),s("Aucun","None"))}function J(){return y?.source&&cn(i,r)&&!a.preview&&!a.editMode}function ye(ee){Y?.childElementCount&&(Y.replaceChildren(),U.scrollTop=0),B.replaceChildren();let ae=p("div","bar",B);if(N(p("strong",null,ae),l[_]),J()){let ne=p("div","day-tools",ae);if(t.profiles_entity&&d==="°C"){let fe=s("Profils","Profiles"),re=un(ne,"profiles","tune-variant",fe,()=>se());N(p("span",null,re),fe),re.disabled=!x}ee.some(fe=>fe.block)&&un(ne,"copy","content-copy",s("Copier la journée","Copy day"),()=>Q())}else N(p("span","caption",ae),s("Lecture seule","Read only"));for(let ne of ee){let{start:fe,end:re,block:he}=ne,ge=p(J()?"button":"div","slot",B);ge.dataset.tone=Ha(he),v.day===_&&fe<=v.time&&re>v.time&&ge.setAttribute("aria-current","time"),p("span","dot",ge),N(p("span","hours",ge),Te(fe)+" – "+Te(re)),N(p("span","profile",ge),b(he)),J()&&(ge.append(G(he?"mdi:pencil-outline":"mdi:plus")),ge.onclick=()=>Q(ne))}}function Se(){let ee=!A&&_===v?.day;v=ln(c);let ae=i.states?.[r],ne=i.states?.[t.climate_entity];if(I.icon=t.icon||"mdi:calendar-clock",typeof i.themes?.darkMode=="boolean"&&(M.style.colorScheme=i.themes.darkMode?"dark":"light"),N(q,t.name||ae?.attributes?.friendly_name||r||s("Planning","Schedule")),N(K,s("Planning hebdomadaire","Weekly schedule")),W.hidden=!t.climate_entity,!W.hidden){let ge=ne?.attributes?.temperature,Oe=Ft(ne)?ne.state==="off"?s("Arrêt","Off"):Number.isFinite(ge)?g(ge):"—":"—";W.replaceChildren(),N(p("span","caption",W),s("Consigne","Setpoint")),N(p("strong",null,W),Oe)}let fe=i.states?.[t.profiles_entity];m!==fe&&(m=fe,x=d==="°C"?_a(fe?.state):null,A==="slot"&&gi(B,h,g));let re=Ft(ae)&&!!y;if(X.toggleAttribute("data-editing",A==="slot"),X.hidden=!re||A==="profiles",B.hidden=ce.hidden=!re,Y&&(Y.hidden=!re),V.disabled=C||!!A,N(le,r?Ft(ae)?P?s("Lecture impossible. Réessaie avec Actualiser.","Cannot read the schedule. Try refreshing."):y?t.profiles_entity&&!x?s("Profils indisponibles. Valeurs de secours affichées.","Profiles unavailable. Showing fallback values."):"":s("Chargement…","Loading…"):s("Planning indisponible","Schedule unavailable"):s("Choisis une entité de planning.","Select a schedule entity.")),!re)return;(_==null||ee)&&(_=v.day);let he=[y,t,_,v.day,Math.floor(v.time/60),!!J(),ae,fe];j&&he.every((ge,Oe)=>ge===j[Oe])||(j=he,_e(w),!A&&(de(w),ye(w[_])))}async function E(){if(!(k||A||C||!Ft(i.states?.[r]))){C=!0,P=!1,Se();try{ue(await Ca(i,r))}catch{ue(void 0),P=!0}finally{C=!1,k||Se()}}}function O(){A=!1,j=void 0,Se()}function se(){if(!J()||z||C||!x)return;let ee=t.profiles_entity,{state:ae,attributes:ne}=m;A="profiles",B.replaceChildren(),Se();let fe=Ra(B,{data:x,attributes:ne,reading:h,t:s,actions:Y,cancel:O,submit:(re,he,ge,Oe)=>di(a,he,async()=>{if(!(z||k||!J()||!he.isConnected)){if(t.profiles_entity!==ee||i.states?.[ee]?.state!==ae){N(Oe,s("Profils modifiés ailleurs. Annule puis rouvre les profils.","Profiles changed elsewhere. Cancel and reopen profiles."));return}z=ge.disabled=!0,Y&&(Y.disabled=!0);try{await i.callService("input_text","set_value",{entity_id:ee,value:re}),k||O()}catch{k||N(Oe,s("Enregistrement impossible. Vérifie l’assistant Texte et tes droits.","Cannot save. Check the text helper and permissions."))}finally{z=ge.disabled=!1,Y&&(Y.disabled=!1)}}})});Y?U.scrollTop=0:fe.scrollIntoView({block:"nearest"})}function Q(ee){if(!J()||z||C)return;A=ee?"slot":"copy",j=void 0,X.toggleAttribute("data-editing",!!ee),V.disabled=!0,B.replaceChildren();let ae=i.states?.[t.climate_entity]?.attributes,ne={unit:d,min:ae?.min_temp??(d==="°F"?45:10),max:ae?.max_temp??(d==="°F"?95:35),step:ae?.target_temp_step>0?Number(ae.target_temp_step):d==="°F"?1:.5,current:ae?.temperature},fe=Da(B,{week:y.week,day:_,row:ee,dayNames:l,t:s,reading:h,temp:g,bounds:ne,zone:c,actions:Y,preview:re=>de(Ie.map(he=>ct(re[he]))),cancel:O,submit:(re,he,ge,Oe)=>di(a,he,async()=>{if(z||k||!J()||!he.isConnected)return;let Ve=Ze=>{z=ge.disabled=Ze,Y&&(Y.disabled=Ze)};Ve(!0);let Lt=()=>!k&&J()&&Ft(i.states?.[r])&&he.isConnected;try{let Ze=await Ea(i,r,y.source,re,Lt);if(!Lt())return;if(Ze.conflict){N(Oe,s("Planning modifié ailleurs. Annule puis actualise avant de réessayer.","Schedule changed elsewhere. Cancel and refresh before retrying."));return}ue(Ze),A=!1,Se()}catch{k||N(Oe,s("Enregistrement impossible. Vérifie le planning et tes droits.","Could not save. Check the schedule and your permissions."))}finally{Ve(!1)}})});Y?U.scrollTop=Math.max(0,U.scrollHeight-Math.max(U.clientHeight,B.offsetHeight)):fe.scrollIntoView({block:"nearest"})}function be(){k||(document.hidden||Se(),u=setTimeout(be,6e4-Date.now()%6e4+25))}function Ce(){document.hidden||(Se(),E())}return document.addEventListener("visibilitychange",Ce),be(),E(),{rawConfig:n,lang:o,zone:c,unit:d,user:i.user,update(ee,ae){let ne=i.states?.[r];i=ee,t=ae,A&&!J()&&(A=!1,j=void 0),Se(),ne!==i.states?.[r]&&E()},dispose(){k=!0,clearTimeout(u),document.removeEventListener("visibilitychange",Ce)}}}function Ua(e,t,n,i=t){let a=pn.get(e),r=Ka(n);!a||a.rawConfig!==i||a.lang!==r||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin?(a?.dispose(),pn.set(e,Ts(e,t,i,n))):a.update(n,t)}function Ja(e){pn.get(e)?.dispose(),pn.delete(e)}var Ga=bt+`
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
`;var mn=new WeakMap,qs=1,Fs=2,Is=4,Os=8,$s=new Set(["unavailable","unknown"]),hi={open_cover:{direction:"opening",state:"open",end:100,feature:qs},close_cover:{direction:"closing",state:"closed",end:0,feature:Fs}};function Ws(e){let t=e?.state??"unavailable",n=!!e&&!$s.has(t),i=e?.attributes,a=H(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,o=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:o,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(o&Is)}}function bi(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var Bs={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function Ds(e){let t=p("div","illustrated-cover",e),n=p("div","window-frame",t),i=p("div","window-glass",n);i.setAttribute("aria-hidden","true"),p("span","window-bar",i),p("span","window-slats",i);let a=p("div","scale window-scale",n),r=p("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o)),r.setAttribute("aria-valuetext",s)}}}function Rs(e,t,n){let i=e.host,a=t.entity,r=ve(n),o=p("style");o.textContent=Ga;let s=p("ha-card","cover");e.replaceChildren(o,s);let l=p("div","heading-row",s),c=p("button","heading",l),d=p("span","icon-box",c),f=G("mdi:window-shutter");p("span","icon",d).append(f);let g=an(l,d,i,t.mode_badge?.tap_action),m=p("span","words",c),x=p("span","name",m),h=p("span","subtitle",m),b=t.variant==="illustrated"?Ds(s):null;s.toggleAttribute("data-illustrated",!!b);let y=p("div","controls",s),w=p("button","step",y);w.append(G("mdi:chevron-down"));let _=p("button","position",y),A=p("span","setpoint",_),z=p("span","reading",A),k=p("span","unit",A),C=G("mdi:stop");C.classList.add("stop"),_.append(C);let u=p("button","step",y);u.append(G("mdi:chevron-up"));let P=b??Ge(s),{scale:v,input:j}=P;P.setBounds(0,100,1);let S,M,L,I,T,q,K;function W(){let le=K??T?.position??M.position,X=le!=null?`${le} %`:Bs[M.state]?.[L?0:1]??"—";if(N(z,le??X),N(k,le==null?"":"%"),A.toggleAttribute("data-text",le==null),s.toggleAttribute("data-open",le>0||M.moving||M.state==="open"),s.toggleAttribute("data-moving",M.moving),s.toggleAttribute("data-ruler",M.positionControl),b){let D=le??(M.state==="open"?100:M.state==="closed"?0:null);b.frame.toggleAttribute("data-position-known",D!=null),b.frame.style.setProperty("--opening",`${D??100}%`)}u.disabled=!!T||!bi(M,hi.open_cover),w.disabled=!!T||!bi(M,hi.close_cover);let F=M.moving&&!!(M.features&Os);C.hidden=!F,_.disabled=!F||T?.service==="stop_cover",_.setAttribute("aria-label",F?`${L?"Arrêter":"Stop"} · ${X}`:X),v.hidden=!M.positionControl,j.disabled=v.hidden||!!T,v.hidden||P.paint(le,X,K!=null)}function V(){clearTimeout(q),T=void 0}function U(le,X,F){K=void 0,ke(S,i,a,{action:"perform-action",perform_action:`cover.${le}`,target:{entity_id:a},...F==null?{}:{data:{position:F}}},X)!==!1&&(V(),T={service:le,position:F,before:M},q=setTimeout(()=>{V(),W()},5e3)),W()}function ce(le,X){let F=hi[le];T||!bi(M,F)||(M.features&F.feature?U(le,X):U("set_cover_position",X,F.end))}w.addEventListener("click",()=>ce("close_cover",w)),u.addEventListener("click",()=>ce("open_cover",u)),_.addEventListener("click",()=>{_.disabled||U("stop_cover",_)}),j.addEventListener("input",()=>{j.disabled||!Number.isInteger(j.valueAsNumber)||(K=j.valueAsNumber,W())}),j.addEventListener("change",()=>{let le=j.valueAsNumber;!j.disabled&&Number.isInteger(le)&&le>=0&&le<=100&&(le!==M.position||M.moving)?U("set_cover_position",j,le):te()});function te(){K=void 0,W()}j.addEventListener("blur",te),j.addEventListener("pointercancel",te);function me(le,X){S=le;let F=S.states?.[a];if(M=Ws(F),M.positionControl||(K=void 0),T){let{service:B,before:Y}=T;(!M.available||M.features!==Y.features||M.state!==Y.state||B!=="stop_cover"&&M.position!==Y.position)&&V()}L=(S.locale?.language||S.language||"").startsWith("fr");let D=String(X.name||F?.attributes?.friendly_name||a||(L?"Volet":"Cover"));N(x,D),N(h,X.subtitle),h.hidden=!X.subtitle,c.disabled=!a,c.setAttribute("aria-label",[D,X.subtitle].filter(Boolean).join(" · ")),oe(c,S,i,a,{...X,tap_action:X.tap_action??{action:"more-info"}}),j.setAttribute("aria-label",`Position · ${D}`),w.setAttribute("aria-label",L?"Fermer":"Close"),u.setAttribute("aria-label",L?"Ouvrir":"Open"),typeof S.themes?.darkMode=="boolean"&&(s.style.colorScheme=S.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",ie(X.color,"")),f.style.color=ie(X.icon_color,""),f.icon=X.icon||F?.attributes?.icon||(M.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),g(S,X,L),I?.remove(),I=we(S,X,r),I&&d.append(I),Me(s,S,X,r),W()}return{rawConfig:n,variant:t.variant,card:s,update:me,dispose:V}}function Xa(e,t,n,i=t){let a=mn.get(e);(!a||a.rawConfig!==i||a.variant!==t.variant||a.card.parentNode!==e)&&(a?.dispose(),a=Rs(e,t,i),mn.set(e,a)),a.update(n,t)}function Ya(e){mn.get(e)?.dispose(),mn.delete(e)}var Za=bt+`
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
`;var gn=new WeakMap,yi={action:"more-info"},Vs={tap_action:{action:"toggle"},hold_action:yi},Qa=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],fn=e=>!!e&&!["unknown","unavailable"].includes(e.state),xi=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function er(e){let t=p("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,o)=>{t.disabled=!fn(r),t.setAttribute("aria-label",o),t.setAttribute("aria-checked",String(r?.state==="on")),oe(t,n,i,a,Vs)}}function Hs(e,t,n){let i=p("section","light",e),a=p("div","device-row",i),r=p("button","heading",a),o=G("mdi:lightbulb-outline");p("span","icon",r).append(o);let s=p("span","name",r),l=p("div","palette",a),c=er(a);l.setAttribute("role","group");let d,f,g=xi(Qa[2][2]);function m(b,y){!fn(f)||!ut(f)||ke(d,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:b}},y)}let x=Qa.map(([b,y,w])=>{let _=p("button","swatch",l),A=xi(w);return _.style.setProperty("--swatch",A),_.addEventListener("click",()=>m(w,_)),{button:_,hex:A,fr:b,en:y}}),h=p("input","color-picker",p("label","swatch custom-color",l));return h.type="color",h.value=g,h.addEventListener("change",()=>{let b=h.value.slice(1).match(/../g).map(y=>Number.parseInt(y,16));m(b,h),h.value=g}),(b,y)=>{d=b;let w=f;f=d.states?.[n];let _=y?"Lumière":"Light",A=pt(f),z=A&&xi(A);f!==w&&z&&(g=z,h.value=z);let k=f?.state==="on";i.style.setProperty("--tone",k?z||"var(--yellow-color,#d89a43)":"var(--quiet)"),o.icon=k?"mdi:lightbulb-on":"mdi:lightbulb-outline",N(s,_),oe(r,d,t,n,{tap_action:yi}),c(d,t,n,f,_),l.hidden=!ut(f),l.setAttribute("aria-label",y?"Couleurs de la lumière":"Light colors");for(let{button:C,hex:u,fr:P,en:v}of x)C.disabled=!fn(f),C.setAttribute("aria-label",y?P:v),C.setAttribute("aria-pressed",String(z===u));h.disabled=!fn(f),h.setAttribute("aria-label",y?"Choisir une autre couleur":"Choose another color")}}function Ks(e,t){let n=e.host,i=t.entity,a=ve(t),r=p("style");r.textContent=Za;let o=p("ha-card","humidifier");e.replaceChildren(r,o);let s=p("div","device-row",o),l=p("button","heading",s),c=p("span","icon-box",l),d=G("mdi:air-humidifier");p("span","icon",c).append(d);let f=p("span","name",l),g=er(s),m=p("output","setpoint",o),x=p("span","",m);N(p("span","unit",m),"%");let h=Ge(o),{scale:b,input:y}=h,w=p("div","bounds",o);w.setAttribute("aria-hidden","true");let _=p("span","",w),A=p("span","",w),z=t.light_entity&&Hs(o,n,t.light_entity),k,C,u,P,v,j,S,M=K=>`${j(K)} %`;function L(){let K=u??P??C?.value;m.hidden=K==null,K!=null&&N(x,j(K));let W=!!C&&C.min<C.max;b.hidden=w.hidden=!W,y.disabled=!W||P!=null,W&&(N(_,M(C.min)),N(A,M(C.max)),h.paint(K,M(K),u!=null))}function I(){clearTimeout(v),P=void 0}y.addEventListener("input",()=>{y.disabled||!Number.isFinite(y.valueAsNumber)||(u=y.valueAsNumber,L())}),y.addEventListener("change",()=>{let K=y.valueAsNumber;u=void 0,!y.disabled&&Number.isFinite(K)&&K!==C.value&&K>=C.min&&K<=C.max&&ke(k,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:K}},y)!==!1&&(P=K,v=setTimeout(()=>{I(),L()},5e3)),L()});let T=()=>{u=void 0,L()};y.addEventListener("blur",T),y.addEventListener("pointercancel",T);function q(K){k=K;let W=k.states?.[i],U=(k.locale?.language||k.language||"en").startsWith("fr");j=Le(k,2).format;let ce=t.name||W?.attributes?.friendly_name||i||(U?"Humidificateur":"Humidifier");N(f,ce),l.disabled=!i,oe(l,k,n,i,{...t,tap_action:t.tap_action??yi}),g(k,n,i,W,ce);let te=U?"Consigne d’humidité":"Target humidity";m.setAttribute("aria-label",te),y.setAttribute("aria-label",te),d.icon=t.icon||W?.attributes?.icon||(W?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),o.toggleAttribute("data-on",W?.state==="on"),typeof k.themes?.darkMode=="boolean"&&(o.style.colorScheme=k.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",ie(t.color,"")),d.style.color=ie(t.icon_color,"");let me=C;C=ni(W),!C||me?.min!==C.min||me?.max!==C.max||me?.step!==C.step?(u=void 0,I(),C&&h.setBounds(C.min,C.max,C.step)):me.value!==C.value&&I(),z?.(k,U),S?.remove(),S=we(k,t,a),S&&c.append(S),Me(o,k,t,a),L()}return{config:t,card:o,update:q,dispose:I}}function tr(e,t,n){let i=gn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Ks(e,t),gn.set(e,i)),i.update(n)}function nr(e){gn.get(e)?.dispose(),gn.delete(e)}var wt=`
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
`;function _t(e,t,n){if(!t.length)return[];let i=p("div","reading-sections",e);return t.map(a=>{let r=p(a.collapsible?"details":"section","reading-section",i),o=a.layout==="tile"&&!a.collapsible&&!!a.name;r.classList.toggle("section-tile",o),r.classList.toggle("section-inline",a.layout==="inline");let s=p(a.collapsible?"summary":"h3","section-title",r),l=p("span","section-caption",s);if(a.icon){let g=p("span","section-icon",l);g.append(G(a.icon)),r.style.setProperty("--section-tone",ie(a.color,"var(--quiet)")),r.classList.add("with-icon"),o&&r.prepend(g)}let c=p("span",null,l);a.collapsible?(s.classList.add("section-summary"),s.append(G("mdi:chevron-right"))):s.hidden=!a.name;let d=p("div","section-items",r),f=a.items.map(g=>{let m=p(g.tap_action||g.entity&&n?"button":"div","section-reading",d),x=p("span","reading-dot",m);x.setAttribute("aria-hidden","true");let h=p("span","reading-name",m),b=p("span","reading-state",m);return g.tap_action&&!g.entity&&(m.classList.add("reading-action"),m.append(G("mdi:chevron-right"))),{row:m,dot:x,name:h,value:b}});return{title:c,rows:f,defaultAction:n,tile:o}})}function Us(e,t){if(t.state!=null)return t.state;if(!t.entity)return"";let n=e.states[t.entity],i=t.attribute?n?.attributes[t.attribute]:n?.state;if(i==null||["unknown","unavailable"].includes(i))return"—";let a=Ae(e,t.entity,t.attribute);return!a.numeric||t.unit==null?a.text:[a.value,t.unit].filter(Boolean).join(" ")}function kt(e,t,n,i){e.forEach(({title:a,rows:r,defaultAction:o,tile:s},l)=>{let c=t.sections[l];N(a,c.name),r.forEach(({row:d,dot:f,name:g,value:m},x)=>{let h=c.items[x],b=n.states[h.entity],y=h.name??(h.state==null?b?.attributes.friendly_name??h.entity:""),w=Us(n,h);N(g,y),g.hidden=s||!y,N(m,w),m.hidden=w==null||w==="",s&&d.localName==="button"&&d.setAttribute("aria-label",[y||c.name,w].filter(Boolean).join(" · ")),f.hidden=!h.color,h.color&&d.style.setProperty("--reading-tone",ie(h.color,"var(--quiet)")),h.tap_action?oe(d,n,i,h.entity,h):h.entity&&o&&oe(d,n,i,h.entity,{...h,tap_action:o})})})}var ir=wt+`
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
`;function De(e,t,n){let i=document.createElementNS("http://www.w3.org/2000/svg",t);for(let[a,r]of Object.entries(n))i.setAttribute(a,r);return e.append(i),i}function ar(e,t){let n=De(e,"svg",{class:"reel",viewBox:"0 0 100 100","aria-hidden":!0,focusable:!1}),i=De(n,"defs",{});function a(w,_,A=!1){let z="ams-"+t+"-"+w,k=De(i,"linearGradient",{id:z,x2:A?0:1,y2:A?1:0});for(let[C,u,P=1]of _)De(k,"stop",{offset:C,"stop-color":u,"stop-opacity":P});return"url(#"+z+")"}let r=a("rim",[[0,"#9398a3"],[.22,"#f8f9fc"],[.6,"#e1e3e9"],[1,"#a5a9b5"]]),o=a("face",[[0,"#fafbff"],[.48,"#d7dae3"],[1,"#b8bdca"]],!0),s=a("shade",[[0,"#0a0c1a",.35],[.13,"white",.08],[.26,"white",.38],[.41,"white",0],[.74,"#121426",.1],[1,"#111324",.48]],!0),l=De(i,"pattern",{id:"ams-turns-"+t,width:2.7,height:100,patternUnits:"userSpaceOnUse"});De(l,"path",{d:"M1 0V100",stroke:"white","stroke-opacity":.32,"stroke-width":.7}),De(l,"path",{d:"M2 0V100",stroke:"black","stroke-opacity":.12,"stroke-width":.6});let c=De(n,"g",{transform:"rotate(6 50 50)"}),d=(w,_,A,z)=>De(c,"ellipse",{cx:w,cy:49,rx:_,ry:A,fill:z});d(25,17,42,r),d(28,16,41,o);let f=14,g=38,m=w=>`M29 ${49-w}H72V${49+w}H29A${w*.38} ${w} 0 0 1 29 ${49-w}Z`;De(c,"path",{d:m(f),fill:r});let x=De(c,"g",{class:"winding"}),h=["currentColor","url(#ams-turns-"+t+")",s].map(w=>De(x,"path",{fill:w}));De(c,"path",{class:"unknown-winding",d:"M36 35V63H53V35Z",fill:"currentColor"}),d(71,18,42,r),d(75,17,41,o);for(let w of[29,33,37]){let _=d(75,w*.395,w,"none");_.setAttribute("stroke","#9096a8"),_.setAttribute("stroke-width","1.2"),_.setAttribute("stroke-dasharray","1.3 2.8"),_.setAttribute("opacity",".55")}d(75,8.5,20,r),d(75.5,7.2,17.5,"#737986"),d(77,5.7,16,s);let b,y;return({percent:w,color:_})=>{if(_!==y&&(n.style.color=_||"var(--quiet)",y=_),w!==b&&(b=w,x.setAttribute("visibility",w>0?"visible":"hidden"),w>0)){let A=Math.sqrt(f**2+(g**2-f**2)*w/100),z=m(A);for(let k of h)k.setAttribute("d",z)}}}var vi=new WeakMap,rr=new WeakMap,Js=new Set(["pause","resume","stop"]),or=Object.freeze({}),ur=new Set(["unknown","unavailable","offline"]),sr={running:["Impression","Printing"],pause:["En pause","Paused"],prepare:["Préparation","Preparing"],slicing:["Tranchage","Slicing"],init:["Initialisation","Starting"],idle:["Au repos","Idle"],finish:["Terminée","Complete"],failed:["Échec","Failed"],canceled:["Arrêtée","Stopped"],offline:["Hors ligne","Offline"],unavailable:["Indisponible","Unavailable"],unknown:["Inconnu","Unknown"]},wi={printing:"running",paused:"pause",preparing:"prepare",completed:"finish",finished:"finish",cancelled:"canceled",stopped:"canceled",error:"failed"},Gs=[["nozzle_entity","Buse","Nozzle","nozzle_target_entity","mdi:printer-3d-nozzle-outline"],["bed_entity","Plateau","Bed","bed_target_entity","mdi:radiator"],["chamber_entity","Enceinte","Chamber","chamber_target_entity","mdi:cube-outline"]],Xs=[["finish","Fin","Finished"],["duration","Durée","Duration"],["weight","Filament prévu","Planned filament"]],_i=new Set(["running","prepare","slicing","init","pause"]),lr=/^(?:unknown|unavailable|empty|none|\?)$/i,Ys={s:1/60,min:1,h:60,d:1440},hn={action:"more-info"},Zs={tap_action:hn},Qs={action:"toggle"},zt=e=>!!e&&!ur.has(e.state),It=e=>!!e&&e!=="none"&&e.action!=="none";function $e(e,t=""){return p("button",("entity-info "+t).trim(),e)}function Ot(e,t){let n=e?.[t];if(n?.platform!=="bambu_lab"||!n.device_id)return or;let i=rr.get(e);if(!i){i=new Map;for(let[a,r]of Object.entries(e)){let{device_id:o,platform:s,translation_key:l}=r;if(!o||s!=="bambu_lab")continue;let c=a.startsWith("button.")&&Js.has(l),d=a.startsWith("image.")&&l==="cover_image";!c&&!d||(i.has(o)||i.set(o,{}),i.get(o)[l]??=a)}rr.set(e,i)}return i.get(n.device_id)??or}function ki(e,t){let n=H(e?.state),i=Ys[e?.attributes?.unit_of_measurement??"min"];return n===null||n<0||!Number.isFinite(i)?null:pr(Math.round(n*i),t)}function pr(e,t){let n=Math.floor(e/60),i=new Intl.NumberFormat(t),a=e%60;return[n&&i.format(n)+" h",(a||!n)&&i.format(a)+" min"].filter(Boolean).join(" ")}function mr(e,t,n){let i=e?.state;if(/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(i))return i;let a=Date.parse(i);if(!Number.isFinite(a))return null;let r=t.locale?.time_zone==="local"?void 0:t.config?.time_zone,o=t.locale?.time_format,s=o==="12"?!0:o==="24"?!1:void 0;return new Intl.DateTimeFormat(n,{hour:s===!1?"2-digit":"numeric",minute:"2-digit",timeZone:r,hour12:s}).format(a)}function cr(e){let t=e?.state;return/^\d{4}-\d{2}-\d{2}[T ]/.test(t)?Date.parse(t):NaN}function el(e){let t=String(e??"").trim(),n=t.split(/_\d+(?:[.,]\d+)?-\d+(?:[.,]\d+)?mm_/i);if(n.length!==2)return t;let[i,a]=n.map(o=>o.replaceAll("_"," ").trim()),r=a.split(" ")[0];return r&&i.toLowerCase().startsWith(r.toLowerCase()+" ")?a.replace(" - "," · "):t}function tl(e){let t=e?.attributes;if(!zt(e))return{kind:"unavailable"};if(t?.empty===!0||e.state.toLowerCase()==="empty")return{kind:"empty"};let n=t?.color,i=/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(n)&&!(n.length===9&&n.endsWith("00"))?n.slice(0,7):null,a=[t?.name,e.state,t?.type].find(g=>typeof g=="string"&&g.trim()&&!lr.test(g.trim()))?.trim()??"?",r=typeof t?.color_name=="string"?t.color_name.trim():"",o=t?.unknown===!0?"?":r&&!lr.test(r)&&!a.toLowerCase().includes(r.toLowerCase())?a+" · "+r:a,s=H(t?.remain),l=t?.remain_enabled!==!1&&s!==null&&s>=0&&s<=100?s:null,c=H(t?.remaining_weight_g),d=H(t?.tray_weight),f=c!==null&&c>=0?c:l!==null&&d>0?d*(l/100):null;return{kind:"spool",material:o,color:i,active:t?.active===!0,percent:l,weight:f}}function nl(e){let t=p("span","device-icon",e),n=G("mdi:printer-3d");t.append(n);let i=$e(t,"model-preview"),a=p("img","",i);a.alt="",a.decoding="async",a.referrerPolicy="no-referrer";let r;function o(s){i.hidden=!s,n.hidden=s}return o(!1),a.addEventListener("load",()=>o(!!r)),a.addEventListener("error",()=>o(!1)),{icon:n,update(s,l,c,d){let f=zt(s)?rt(s.attributes?.entity_picture):null,g=f?new URL(f):null;g?.origin===location.origin&&g.pathname.startsWith("/api/image_proxy/")&&g.searchParams.set("state",s.state);let m=g?.href;r!==m&&(r=m,o(!1),r?a.src=r:a.removeAttribute("src"));let x=c?"Agrandir l’image du modèle":"Enlarge model image";i.title!==x&&(i.title=x,i.setAttribute("aria-label",x)),d(i,l)}}}function il(e,t,n){let i=p("div","camera-frame",t),a=p("button","camera",i),r=p("img","",a);r.alt="",r.decoding="async",r.referrerPolicy="no-referrer";let o=p("span","camera-empty",a);o.append(G("mdi:video-off-outline"));let s=p("span","",o),l=p("div","camera-tools",i),c=p("span","camera-zoom",l);c.setAttribute("aria-hidden","true"),c.append(G("mdi:arrow-expand"));let d=p("span","",c),f,g,m,x,h=!1,b=!1;function y(){N(s,!f||h?x?"Caméra indisponible":"Camera unavailable":x?"Chargement de la caméra…":"Loading camera…")}function w(){if(!f||!b||document.visibilityState==="hidden")return;let z=new URL(f);z.pathname.startsWith("/api/camera_proxy/")&&z.origin===location.origin&&z.searchParams.set("_",Date.now()),r.src=z.href}function _(){clearInterval(g),g=void 0}function A(){_(),w(),b&&f&&n.startsWith("camera.")&&(g=setInterval(w,1e4))}return r.addEventListener("load",()=>{r.hidden=!1,o.hidden=!0}),r.addEventListener("error",()=>{h=!0,r.hidden=!0,o.hidden=!1,y()}),r.hidden=!0,{tools:l,connect(){m||b||(globalThis.IntersectionObserver?(m=new IntersectionObserver(([z])=>{!m||b===z.isIntersecting||(b=z.isIntersecting,A())}),m.observe(a)):(b=!0,A()))},disconnect(){m?.disconnect(),m=void 0,b=!1,_()},update(z,k){x=k;let C=z.states?.[n],u=zt(C)?rt(C.attributes?.entity_picture):null;f!==u&&(f=u,h=!1,f||(r.removeAttribute("src"),r.hidden=!0,o.hidden=!1),A()),a.disabled=!C;let P=x?"Agrandir la caméra":"Enlarge camera";a.setAttribute("aria-label",P),N(d,x?"Agrandir":"Enlarge"),y(),oe(a,z,e,n,{tap_action:hn})}}}function al(e,t,n){let i=p(n?"ha-card":"section","ams",e),a=p("header","ams-header",i);p("h3","",a).append(G(n?"mdi:record-circle-outline":"mdi:printer-3d-nozzle-outline"),"AMS");let o=$e(a,"humidity");n&&o.append(G("mdi:water-outline"));let s=p("span","",o),l=p("ul","spools",i);n&&l.style.setProperty("--trays",Math.min(4,t.length));let c=t.map((d,f)=>{let g=p("li","spool",l),m=$e(g,"spool-info"),x=p("span","spool-heading",m),h=n?null:p("span","swatch",x);h?.setAttribute("aria-hidden","true"),N(p("span","slot",x),`A${f+1}`);let b=n?ar(x,f):null,y=p("strong","material",x),w=n?p("span","color-name",x):null,_=p("span","spool-amounts",m),A=p("strong","spool-percent",_),z=p("span","spool-weight",_);return{id:d,row:g,button:m,swatch:h,paintSpool:b,material:y,colorName:w,amounts:_,percent:A,weight:z}});return{humidity:o,humidityText:s,rows:c}}function dr(e,t,n,i,a,r=!1){let o=p("div",r?"layer":"temperature",e),s=$e(o,"label");s.tabIndex=-1;let l=p("div","measure-value",o),c=t?$e(l,"measured"):p("span","measured",l),d=p("span","",c),f=p("small","",c),g=n?$e(l,r?"total":"target"):null,m=g?p("small","",g):null;return{group:o,id:t,targetId:n,fr:i,en:a,layer:r,label:s,measured:c,main:d,unit:f,target:g,targetValue:m}}function rl(e,t){let n=t.variant==="combined",i=p("style");i.textContent=ir;let a=p("div",n?"printer combined":"printer");e.replaceChildren(i,a);let r=p("ha-card","printer-header",a),o=p("header","device",r),s=p("h2","",o),l=p("span","",s),c=n?p("span","print-badge",s):null,d=$e(c??s,"status");d.setAttribute("aria-live","polite");let f=$e(o,"job"),g=nl(r),m=n?p("progress","progress",r):null;m&&(m.max=100);let x=p("div","summary-values",r),h=$e(c??x,"completion"),b=p("span","label",h),y=p("strong","",h),w=p("span","",y);N(p("small","",y)," %");let _=p("div","schedule",x),A=$e(_,"remaining"),z=p("span","label",A),k=p("strong","",A),C=$e(_,"eta"),u=n?p("span","label",C):null,P=n?p("strong","",C):C,v=t.layer_entity||t.total_layers_entity?dr(x,t.layer_entity,t.total_layers_entity,"Couche","Layer",!0):null,j=p("div","timings",r),S=$e(j,"stage"),M=$e(j,"elapsed"),L=p("div","print-result",n?x:r),I=Xs.map(([X,F,D])=>{let B=$e(L);return{key:X,fr:F,en:D,row:B,label:p("span","label",B),value:p("strong","result-value",B)}}),T=n?p("ha-card","camera-panel",a):a,q=t.camera_entity?il(e.host,T,t.camera_entity):null,K=p(n?"div":"ha-card","temperatures",T),W=n?null:p("h3","",K),V=p("div","measures",K),U=Gs.filter(([X])=>t[X]).map(([X,F,D,B,Y])=>{let ue=dr(V,t[X],t[B],F,D);if(n){let de=p("span","temperature-heading");de.append(G(Y),ue.label),ue.group.prepend(de)}return ue});K.hidden=!U.length,n&&(T.hidden=!q&&K.hidden),v&&U.push(v);let ce=t.ams_humidity_entity||t.ams_tray_entities?.length?al(a,t.ams_tray_entities??[],n):null,te=p("footer","controls",a),me=[["pause","mdi:pause","Pause","Pause"],["stop","mdi:stop","Arrêter","Stop"],["light","mdi:lightbulb-outline","Lumière","Light"]].map(([X,F,D,B])=>{let Y=X==="light"&&q,ue=p("button",`command ${X}`,Y?q.tools:te),de=G(F);return ue.append(de),{key:X,button:ue,icon:de,label:p("span","",ue),fr:D,en:B}}),le=t.sections?.length?_t(p("ha-card","",a),t.sections,hn):[];return{config:t,card:a,modelPreview:g,name:l,job:f,status:d,camera:q,sections:le,values:x,completion:h,progressLabel:b,percentage:w,remaining:A,combined:n,bar:m,etaLabel:u,etaValue:P,remainingLabel:z,time:k,schedule:_,timings:j,eta:C,elapsed:M,stage:S,result:L,resultRows:I,readingsTitle:W,layer:v,rows:U,ams:ce,controls:te,actions:me}}function ol(e,t,n){let i=t.states?.[e.end_time_entity],a=cr(i),r=cr(t.states?.[e.start_time_entity]),o=a<=Date.now(),s=Number.isFinite(a)&&!o?null:mr(i,t,n),l=o&&a>=r?Math.round((a-r)/6e4):null,c=ki(t.states?.[e.elapsed_time_entity],n);return{finish:[s,e.end_time_entity],duration:[c??(l===null?null:pr(l,n)),c===null?e.start_time_entity:e.elapsed_time_entity]}}function sl(e,t,n,i,a,r,o,s){if(r!=="finish"&&!(e.combined&&o)){e.result.hidden=!0;return}let l=Ae(n,t.filament_weight_entity),c=r==="finish"?ol(t,n,i):{};c.weight=[l.numeric?l.text:null,t.filament_weight_entity];for(let{key:d,fr:f,en:g,row:m,label:x,value:h}of e.resultRows){let[b,y]=c[d]??[null];m.hidden=b===null,N(x,a?f:g),N(h,b),s(m,y)}e.result.hidden=e.resultRows.every(({row:d})=>d.hidden)}function ll(e,t,n,i,a,r,o){let s=!t.entity||r!=="idle"&&!ur.has(r),l=z=>n.states?.[t[z]],c=H(l("progress_entity")?.state),d=c===null?null:Math.max(0,Math.min(100,c)),f=ki(l("remaining_time_entity"),i),g=mr(l("end_time_entity"),n,i),m=ki(l("elapsed_time_entity"),i),x=!t.entity||_i.has(r),h=l("stage_entity");sl(e,t,n,i,a,r,x,o);let b=e.combined?x:s&&e.result.hidden;e.completion.hidden=!b||d===null,e.bar&&(e.bar.hidden=e.completion.hidden,e.bar.setAttribute("aria-label",a?"Progression":"Progress"),!e.bar.hidden&&e.bar.getAttribute("value")!==String(d)&&(e.bar.value=d)),e.remaining.hidden=!b||f===null||!x,e.eta.hidden=!b||!g||!x||r==="pause",e.schedule.hidden=e.remaining.hidden&&e.eta.hidden,e.layer&&(e.layer.group.hidden=!s),e.values.hidden=(e.combined?e.result.hidden:e.completion.hidden)&&e.schedule.hidden&&(!e.layer||e.layer.group.hidden),e.elapsed.hidden=!b||m===null;let y=zt(h)?Ne(n,t.stage_entity):"",w=h?.state?.toLowerCase(),_=y===e.status.textContent||(wi[w]??w)===r;e.stage.hidden=!b||!x||!y||_,e.timings.hidden=e.elapsed.hidden&&e.stage.hidden,N(e.progressLabel,a?"Progression":"Progress"),N(e.remainingLabel,a?e.combined?"Temps restant":"Restant":"Remaining");let A="";d!==null&&(A=d===c?Ae(n,t.progress_entity).value:je(n,d,t.progress_entity)),N(e.percentage,A),N(e.time,f),e.etaLabel&&N(e.etaLabel,a?"Fin prévue":"ETA"),N(e.etaValue,e.combined?g:(a?"Fin à ":"Ends at ")+(g??"")),N(e.elapsed,(a?"Écoulé ":"Elapsed ")+(m??"")),N(e.stage,y),o(e.completion,t.progress_entity),o(e.remaining,t.remaining_time_entity),o(e.eta,t.end_time_entity),o(e.elapsed,t.elapsed_time_entity),o(e.stage,t.stage_entity)}function cl(e,t,n,i,a,r){let o=n.states?.[t.light_entity],s=r==="pause",l=Ot(n.entities,t.entity),c=m=>t[`${m}_action`]??(l[m]?{action:"perform-action",perform_action:"button.press",target:{entity_id:l[m]}}:void 0),d=c("pause"),f=c("resume"),g=c("stop");typeof g=="string"&&(g={action:g}),It(g)&&g.confirmation==null&&(g={...g,confirmation:{text:a?"Arrêter cette impression ?":"Stop this print?"}});for(let{key:m,button:x,icon:h,label:b,fr:y,en:w}of e.actions){let _=m==="pause",A=m==="light",z=_&&s?"resume":m,k=_?s?f:d:A?Qs:g;x.hidden=_?!It(d)&&!It(f):A?!t.light_entity:!It(g);let C=r==="running"||s||!_&&r==="prepare";e.combined&&!A&&!C&&(x.hidden=!0);let u=t[`${z}_action`]==null&&l[z],P=u?n.states?.[u]?.state:void 0;if(x.disabled=A?!zt(o):!It(k)||!C||!!u&&(!P||P==="unavailable"),A){let v=o?.state==="on";x.setAttribute("aria-pressed",String(v)),x.setAttribute("aria-label",a?y:w),x.title=a?y:w,h.icon=v?"mdi:lightbulb-on":"mdi:lightbulb-outline"}_&&(h.icon=s?"mdi:play":"mdi:pause"),N(b,_&&s?a?"Reprendre":"Resume":a?y:w),oe(x,n,i,A?t.light_entity:t.entity,A?{tap_action:k,hold_action:hn}:{tap_action:k})}e.controls.hidden=e.actions.every(({button:m})=>m.hidden||m.parentElement!==e.controls)}function fr(e,t,n,i){let a=vi.get(e);(!a||a.config!==i)&&(a?.camera?.disconnect(),a=rl(e,i),vi.set(e,a));let r=n.locale?.language||n.language||"en",o=(n.language||r).startsWith("fr"),s=(m,x)=>{x&&oe(m,n,e.host,x,Zs)},l=n.states?.[t.entity]?.state?.toLowerCase()??"unavailable",c=Object.hasOwn(wi,l)?wi[l]:l,d=n.states?.[t.job_entity];N(a.name,t.name||(o?"Imprimante 3D":"3D printer"));let f=Ot(n.entities,t.entity).cover_image;a.modelPreview.icon.icon=t.icon||"mdi:printer-3d",a.modelPreview.update(c==="idle"?void 0:n.states?.[f],f,o,s),a.job.hidden=!zt(d)||c==="idle",N(a.job,a.combined?el(d?.state):d?.state),a.combined&&(a.job.title=d?.state??""),a.card.dataset.status=c,a.status.hidden=!t.entity;let g=Object.hasOwn(sr,c)&&sr[c][o?0:1];N(a.status,a.combined&&c==="running"?o?"En cours":"Printing":g||Ne(n,t.entity)),s(a.status,t.entity),s(a.job,t.job_entity),a.camera?.connect(),a.camera?.update(n,o),ll(a,t,n,r,o,c,s),a.readingsTitle&&N(a.readingsTitle,o?"Températures":"Temperatures");for(let m of a.rows){let x=a.combined&&m.layer?o?"Couches":"Layers":o?m.fr:m.en;N(m.label,x);let h=Ae(n,m.id),b=h.numeric?h.value:"—",y=!m.layer&&h.unit?" "+h.unit:"";if(N(m.main,b),N(m.unit,y),m.id&&m.measured.setAttribute("aria-label",x+" "+b+y),s(m.label,m.id??m.targetId),s(m.measured,m.id),m.target){let w=Ae(n,m.targetId),_=H(n.states?.[m.targetId]?.state),A=!m.layer&&_===(w.unit==="°F"?32:0),z=!_i.has(c)||A&&m.targetId===t.chamber_target_entity;m.target.hidden=!m.layer&&(!w.numeric||!a.combined&&z);let k=m.layer?w.value:w.text;if(a.combined&&!m.layer){A&&(k=o?"Arrêt":"Off");let C=w.numeric&&!A&&!!y&&h.unit===w.unit;m.group.toggleAttribute("data-shared-unit",C),m.group.toggleAttribute("data-long-values",C&&b.length+w.value.length>6)}if(!m.target.hidden){let C=m.layer?o?"Nombre total de couches":"Total layers":x+" · "+(o?"Cible":"Target");N(m.targetValue," / "+k),m.target.setAttribute("aria-label",C+" "+k),m.layer||(m.target.title=(o?"Cible ":"Target ")+k),s(m.target,m.targetId)}}}if(a.ams){let m=Ae(n,t.ams_humidity_entity);a.ams.humidity.hidden=!t.ams_humidity_entity||!m.numeric,N(a.ams.humidityText,(o?"Humidité ":"Humidity ")+m.text),s(a.ams.humidity,t.ams_humidity_entity);let x=Le(n,0);for(let h of a.ams.rows){let b=tl(n.states?.[h.id]),y=b.active&&_i.has(c);h.row.dataset.kind=b.kind,h.row.toggleAttribute("data-active",!!y);let w=b.kind==="empty"?o?"Vide":"Empty":b.material||"—";if(h.paintSpool){h.paintSpool(b);let[_,...A]=w.replace(/^Bambu(?: Lab)?\s+/i,"").split(" · ");N(h.material,_),N(h.colorName,A.join(" · ")),h.button.title=w,h.button.setAttribute("aria-current",y?"true":"false"),h.row.toggleAttribute("data-low",b.percent!=null&&b.percent<=5),h.row.toggleAttribute("data-unknown",b.kind==="spool"&&b.percent==null)}else h.swatch.style.setProperty("--spool",b.color??""),N(h.material,w);h.percent.hidden=b.percent==null,h.weight.hidden=b.weight==null,h.amounts.hidden=h.percent.hidden&&h.weight.hidden,h.percent.hidden||N(h.percent,x.format(b.percent)+" %"),h.weight.hidden||N(h.weight,x.format(b.weight)+" g"),s(h.button,h.id)}}cl(a,t,n,e.host,o,c),kt(a.sections,t,n,e.host)}function gr(e){vi.get(e)?.camera?.disconnect()}var dl=on+wt+`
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
`,hr=new WeakMap,zi=e=>e&&(e.action??e)!=="none";function br(e,t){if(zi(t))return p("button","measure-action",e)}function xr(e,t,n,i,a,r,o){e&&(e.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),oe(e,t,n,i,{tap_action:a}))}function ul(e,t){let n=p("style");n.textContent=dl;let i=p("ha-card");i.classList.toggle("side-sections",t.sections_position==="side"&&!!t.sections?.length),e.replaceChildren(n,i);let a=p("div","heading",i),r=[t.tap_action,t.hold_action,t.double_tap_action].some(zi),o=p(r?"button":"div","identity",a),s=p("span","icon",o),l=G("mdi:gauge");s.append(l);let c=p("span",null,o),d=p("span","name",c),f=p("span","subtitle",c),g=p(zi(t.badge?.tap_action)?"button":"span","badge",a),m=p("div","gauge-area",i),x=p("div","gauge",m),h=br(m,t.value_tap_action),b=p("div","face",x),{paintDial:y}=rn(b),w=p("div","reading",b),_=p("span","label",w),A=p("div","number",w),z=p("span",null,A),k=p("span","unit",A),C=p("div","bounds",x),u=p("span",null,C),P=p("span",null,C),v=p("dl","measurements",i),j=(t.information??[]).map(M=>{let L=p("div",null,v),I=p("dt","measurement-name",L),T=p("dd","measurement-value",L);return{description:I,value:p("span",null,T),unit:p("span","unit",T),action:br(L,M.tap_action)}});v.hidden=!j.length;let S=_t(i,t.sections??[]);return{config:t,card:i,heading:a,identity:o,icon:s,glyph:l,name:d,subtitle:f,badge:g,gauge:x,paintDial:y,label:_,value:z,unit:k,lower:u,upper:P,gaugeAction:h,measurements:j,sections:S}}function yr(e,t,n){let i=Ae(t,n.entity,n.attribute);N(e.value,i.numeric?i.value:"—");let a=i.numeric?n.unit??i.unit:"";return N(e.unit,a),a}function vr(e,t,n,i){let a=hr.get(e);(!a||a.config!==i)&&(a=ul(e,i),hr.set(e,a));let r=n.states[t.entity],o=r?.attributes.friendly_name??t.entity,s=(n.language||n.locale?.language||"").startsWith("fr"),l=t.name||o||(s?"Jauge":"Gauge"),c=t.label||o||l;a.card.style.setProperty("--tone",ie(t.color)),a.glyph.icon=t.icon||r?.attributes.icon||"mdi:gauge",N(a.name,l),a.name.hidden=t.show_name===!1,N(a.subtitle,t.subtitle),a.subtitle.hidden=!t.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let d=we(n,t);d&&a.icon.append(d),a.icon.hidden=t.show_name===!1&&!d,a.identity.hidden=a.name.hidden&&a.subtitle.hidden&&a.icon.hidden,a.identity.localName==="button"&&oe(a.identity,n,e.host,t.entity,t);let f=t.badge,g=f?.name||(f?.entity?Ne(n,f.entity):"");N(a.badge,g),a.badge.hidden=!g,a.heading.hidden=a.identity.hidden&&a.badge.hidden,a.badge.style.setProperty("--badge-tone",ie(f?.color,"var(--quiet)")),a.badge.localName==="button"&&oe(a.badge,n,e.host,f.entity??t.entity,f);let{min:m=0,max:x=100}=t,h=t.attribute?r?.attributes[t.attribute]:r?.state,b=H(h),y=b===null?null:Math.max(0,Math.min(1,(b-m)/(x-m)));a.paintDial(y||null),N(a.label,c);let w=yr(a,n,t),_=[a.value.textContent,w].filter(Boolean).join(" ");xr(a.gaugeAction,n,e.host,t.entity,t.value_tap_action,c,_);let A=t.unit??(t.attribute?"":r?.attributes.unit_of_measurement??""),z=Le(n,6),k=C=>[z.format(C),A].filter(Boolean).join(" ");if(N(a.lower,k(m)),N(a.upper,k(x)),b===null)for(let C of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(C);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",m),a.gauge.setAttribute("aria-valuemax",x),a.gauge.setAttribute("aria-valuenow",Math.max(m,Math.min(x,b))),a.gauge.setAttribute("aria-valuetext",_);a.measurements.forEach((C,u)=>{let P=t.information[u],v=P.name||n.states[P.entity]?.attributes.friendly_name||P.entity;N(C.description,v);let j=yr(C,n,P),S=[C.value.textContent,j].filter(Boolean).join(" ");xr(C.action,n,e.host,P.entity,P.tap_action,v,S)}),kt(a.sections,t,n,e.host)}var pl=wt+`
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
`,wr=new WeakMap,_r="mdi:format-list-bulleted";function ml(e,t){let n=p("style");n.textContent=pl;let i=p("ha-card");e.replaceChildren(n,i);let a=p("header","details-heading",i);a.hidden=t.show_name===!1,i.classList.toggle("headingless-details",a.hidden);let r=p("span","details-icon",a),o=G(_r);r.append(o);let s=p("h2","details-name",a),l=_t(i,t.sections??[]);return{config:t,card:i,icon:r,glyph:o,name:s,sections:l}}function kr(e,t,n,i){let a=wr.get(e);(!a||a.config!==i)&&(a=ml(e,i),wr.set(e,a));let r=(n.language||n.locale?.language||"").startsWith("fr");N(a.name,t.name||(r?"Détails":"Details")),a.glyph.icon=t.icon||_r,a.card.style.setProperty("--tone",ie(t.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let o=we(n,t);o&&a.icon.append(o),kt(a.sections,t,n,e.host)}var fl=`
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
`,zr=new WeakMap;function Pe(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function gl(e){let t=zr.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=fl;let i=Pe("ha-card","square"),a=Pe("button","surface"),r=Pe("div","body"),o=Pe("span","main-icon"),s=Pe("div","title"),l=Pe("button","value"),c=Pe("span","number"),d=Pe("span","unit");l.append(c,d);let f=Pe("button","secondary"),g=Pe("span","art");g.setAttribute("aria-hidden","true");let m=Pe("div","footer"),x=Pe("div","buttons"),h=Pe("span","alert");m.append(f,x),r.append(o,s,l,g,m),i.append(a,r,h),e.replaceChildren(n,i);let b={card:i,body:r,surface:a,icon:o,title:s,value:l,number:c,unit:d,secondary:f,art:g,buttons:x,alert:h,subViews:new Map};return zr.set(e,b),b}function hl(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function bl(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function xl(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function yl(e,t,n,i){let{buttons:a,card:r,subViews:o}=e,s=hl(n),l=s.filter(m=>Be(i,m.visibility,m.entity)),c=new Set(l.map(m=>m.index));for(let[m,x]of o)c.has(m)||(x.element.remove(),o.delete(m));let d=null;for(let m of l){let x=o.get(m.index);if(!x){let P=Pe("button","sub"),v=Pe("span","sub-icon"),j=Pe("span","sub-label"),S=Pe("span","sub-alert");P.append(v,j,S),x={element:P,icon:v,label:j,badge:S},o.set(m.index,x)}let{element:h,icon:b,label:y,badge:w}=x;h.dataset.position=String(m.index+1),h.dataset.pinIndex=String(m.index+1),(h.previousElementSibling!==d||h.parentNode!==a)&&a.insertBefore(h,d?d.nextElementSibling:a.firstElementChild),d=h;let _=i.states?.[m.entity],A=m.type==="switch",z=m.name??_?.attributes?.friendly_name??m.entity??"",k=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&k.push(z),(m.show_state||m.attribute)&&k.push(et(i,m.entity,m));let C=k.join(" · ");N(y,C),y.hidden=!C||A,h.setAttribute("aria-label",[z,...k.filter(P=>P!==z)].filter(Boolean).join(" · ")),h.title=h.getAttribute("aria-label"),h.classList.toggle("switch",A),A?(h.setAttribute("role","switch"),h.setAttribute("aria-checked",["on","locked","open"].includes(_?.state)?"true":"false")):(h.removeAttribute("role"),h.removeAttribute("aria-checked")),b.hidden=m.show_icon===!1||A,b.hidden||Fe(b,i,m.entity,{icon:m.icon}),We(h,{...m,color:m.color??n.color},i,m.entity);let u=we(i,n,m.entity?[m.entity]:[]);w.replaceChildren(...u?[u]:[]),oe(h,i,t.host,m.entity,xl(m))}a.toggleAttribute("hidden",l.length===0);let f=n.controls==="measure",g=bl(n,s);a.classList.toggle("measure",f),a.classList.toggle("corner",g),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",g&&l.length>0)}var Ar={tap_action:{action:"more-info"}};function Sr(e,t,n){let i=gl(e),{card:a,surface:r,icon:o,title:s,value:l,number:c,unit:d,secondary:f,art:g,alert:m}=i,x=t.entity,h=n.states?.[x],b=t.name??h?.attributes?.friendly_name??x??"",y=He(n,t.secondary,x),w=y.text.trim()!=="",_=t.state==null?Ae(n,x,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},A=_.unit,z=t.illustration||t.image,k=!1;if(z){let I=Fe(g,n,x,t);k=!!I&&(I.localName==="img"||!!I.querySelector("img"))}g.toggleAttribute("hidden",!k),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!z),o.hidden||(Fe(o,n,x,{icon:t.icon}),We(o,t,n,x)),a.classList.toggle("no-icon",o.hidden),a.classList.toggle("illustrated",k),a.classList.toggle("art-centered",k&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let C=H(t.progress_max);a.toggleAttribute("data-progress",C>0),C>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(H(h?.state)??0)*100/C))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0);let u=t.auto_height===!0&&!k&&t.controls!=="measure",P=u&&!o.hidden&&t.icon_position==="bottom_right";a.classList.toggle("compact-header",u&&!P&&t.compact_header===!0),a.classList.toggle("icon-bottom-right",P),a.classList.toggle("value-right",t.value_alignment==="right"),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!w&&!t.auto_height&&!k&&t.controls!=="measure"),a.style.setProperty("--dp-accent",ie(t.color));let v=ie(t.border_color,"");a.style.boxShadow=v?"inset 0 0 0 2px "+v:"",N(s,b),s.toggleAttribute("hidden",t.show_name===!1),s.title!==b&&(s.title=b),N(c,_.value),N(d,A),l.classList.toggle("textual",P&&!_.numeric),l.toggleAttribute("hidden",t.show_state===!1||_.value==="");let j=[_.value,A].filter(Boolean).join(" ");l.title!==j&&(l.title=j);let S=[b,j].filter(Boolean).join(" · ");l.ariaLabel!==S&&(l.ariaLabel=S),l.disabled=t.card_only_action===!0,oe(l,n,e.host,x,Ar),f.toggleAttribute("hidden",!w),ot(f,y.text,t.secondary_bold===!0),f.title!==y.text&&(f.title=y.text),f.toggleAttribute("disabled",!y.entity||t.card_only_action===!0),f.style.pointerEvents=y.entity?"":"none",y.entity&&oe(f,n,e.host,y.entity,Ar),r.ariaLabel!==b&&(r.ariaLabel=b),oe(r,n,e.host,x,t),yl(i,e,t,n);let M=ve(t),L=we(n,t,M);m.classList.toggle("on-icon",!o.hidden),m.replaceChildren(...L?[L]:[]),Me(a,n,t,M)}var bn=new WeakMap,Re={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},xn=new Set(["off","standby"]),Lr=new Set(["switch","light","input_boolean","fan","remote"]),Cr={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},vl=`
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
`;function yn(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function it(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function wl(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(Lr.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&it(t,Re.volume)?"volume":["tv","projector"].includes(i)&&it(t,Re.turn_on|Re.turn_off)?"power":it(t,Re.play|Re.pause)?"play_pause":it(t,Re.volume)?"volume":it(t,Re.turn_on|Re.turn_off)?"power":"none"}function Nr(e,t,n){if(!yn(t))return;let i=e.entity.split(".")[0],a=xn.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(Lr.has(i)||i==="media_player"&&it(t,Re[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&it(t,Re.volume))return"media_player.volume_set";if(n==="play_pause"){let r=Tt(t.state);if(it(t,r?Re.pause:Re.play))return r?"media_player.media_pause":"media_player.media_play"}}}function Pr(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!yn(t)||xn.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:Ut(t)}function _l(e,t,n,i,a=Pr(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return He(e,t.secondary,t.entity).text;if(!yn(n))return Ne(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!xn.has(n.state)&&r.media_title?a?r.media_title+" · "+Je(a.position):r.media_title:Ne(e,t.entity)}function jr(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=Pr(n,i,a);r?.ticking?e.stopPlayback??=Jt(e.el,()=>jr(e)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null);let o=_l(t,n,i,a,null),s=r?" · "+Je(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),d=" · "+Je(c);e.clock.dataset.reserve!==d&&(e.clock.dataset.reserve=d)}N(e.detailLabel,o),N(e.clockValue,s);let l=[e.name.textContent,o+s].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}var Ai=e=>e==null||e==="none"||e.action==="none";function Er(e,t){let{current:n,host:i}=e,a=Nr(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),ke(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function kl(e){let t=p("article","activity"),n=p("button","main"),i=p("span","art"),a=p("span","copy"),r=p("span","name"),o=p("span","detail"),s=p("span","detail-label",o),l=p("span","detail-clock",o),c=p("span","clock-value",l);a.append(r,o),n.append(i,a);let d=p("button","command"),f=G("mdi:power");d.append(f);let g=p("label","volume"),m=p("input","level"),x=p("output","percentage");m.type="range",m.min=0,m.max=100,m.step=1,x.setAttribute("aria-hidden","true"),g.append(m,x),t.append(n,d,g);let h={el:t,host:e,main:n,art:i,name:r,detail:o,detailLabel:s,clock:l,clockValue:c,command:d,glyph:f,volume:g,input:m,output:x};d.addEventListener("click",()=>Er(h)),m.addEventListener("pointerdown",()=>{clearTimeout(h.reconcile),h.dragging=!0});for(let b of["pointerup","pointercancel","lostpointercapture","blur"])m.addEventListener(b,()=>{h.dragging=!1});return m.addEventListener("input",()=>{x.textContent=m.value+" %"}),m.addEventListener("change",()=>{Er(h,Number(m.value)),clearTimeout(h.reconcile),h.reconcile=setTimeout(()=>{!h.dragging&&h.el.isConnected&&h.serverLevel!=null&&(m.value=String(h.serverLevel),x.textContent=h.serverLevel+" %")},2e3)}),h}function zl(e,t,n,i,a){let r=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&r&&r.connection===i.connection&&mt(r,i)&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(g=>r.states?.[g]===i.states?.[g])&&e.alertSensors.every(g=>r.states?.[g]===i.states?.[g]))return;let s=i.states?.[t.entity],l=wl(t,s);e.current={hass:i,item:t,entity:s,mode:l};let c=t.name??s?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,jr(e),e.main.disabled=t.tap_action!=null&&Ai(t.tap_action)&&Ai(t.hold_action)&&Ai(t.double_tap_action),oe(e.main,i,e.host,t.entity,t),Fe(e.art,i,t.entity,t),o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:Nt(n.alert_manager,t.alert_manager)},e.alertSensors=Ht(e.policy),e.ids=ve(t));let d=e.alertSensors.map(g=>i.states?.[g]);if(o||e.lang!==a||d.some((g,m)=>e.sources[m]!==g)){let g=we(i,e.policy,e.ids);e.badge?.remove(),g&&e.art.append(g),e.badge=g,e.sources=d,e.lang=a,Me(e.el,i,e.policy,e.ids)}let f=Nr(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let g=Tt(s?.state),m=yn(s)&&!xn.has(s.state);e.glyph.icon=l==="power"?"mdi:power":g?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!f;let x=l==="power"?a[m?5:4]:a[g?7:6];e.command.title=x+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(m)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let g=s?.attributes?.volume_level,m=typeof g=="number"&&Number.isFinite(g),x=m?Math.round(Math.max(0,Math.min(1,g))*100):null;e.input.disabled=!f||!m,e.input.setAttribute("aria-label",a[8]+" · "+c);let h=x!==e.serverLevel;e.serverLevel=x,!e.dragging&&h&&(e.input.value=String(x??0),e.output.textContent=m?x+" %":"—")}}function Si(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function Mr(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),o=t>0?r.find(s=>s>1):r.findLast(s=>s<-1);n.scrollBy({left:(o??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Al(e){let t=document.createElement("style");t.textContent=vl;let n=p("div","carousel"),i=p("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=p("button","step"),r=p("button","step"),o=p("div","empty");a.append(G("mdi:chevron-left")),r.append(G("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,o),e.replaceChildren(t,n);let s={root:e,frame:n,rail:i,prev:a,next:r,empty:o,rows:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),s.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",s.onTab,!0),a.addEventListener("click",()=>Mr(s,-1)),r.addEventListener("click",()=>Mr(s,1)),i.addEventListener("scroll",()=>Si(s),{passive:!0}),s.observer=new ResizeObserver(()=>{s.navigationFrame=requestAnimationFrame(()=>Si(s))}),s.observer.observe(i),bn.set(e,s),s}function Tr(e){let t=bn.get(e);if(t){bn.delete(e),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0);for(let n of t.rows.values())clearTimeout(n.reconcile),n.stopPlayback?.();st(t,!0)}}function qr(e,t,n){let i=bn.get(e)??Al(e),a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=Cr[a]??Cr.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let o=new Map;for(let[c,d]of(t.items??[]).entries())typeof d?.entity=="string"&&Be(n,d.visibility,d.entity)&&o.set(c,d);for(let[c,d]of i.rows)o.has(c)||(clearTimeout(d.reconcile),d.stopPlayback?.(),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let s=null;for(let[c,d]of o){let f=i.rows.get(c);f||(f=kl(e.host),f.el.dataset.pinIndex=String(c+1),i.rows.set(c,f),i.observer.observe(f.el),i.rail.insertBefore(f.el,s?s.nextElementSibling:i.rail.firstElementChild)),zl(f,d,t,n,r),s=f.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=r[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;st(i,!l),Si(i)}var Sl=new Set(["color","icon_color","background","icon"]);function Fr(e,t,n){if(!e?.states||!n&&!e.entity)return null;let i=new Map;for(let[a,r]of Object.entries(e.states)){if(!r||typeof r!="object")continue;let o=Object.entries(r).filter(([s,l])=>Sl.has(s)&&typeof l=="string");o.length&&i.set(a,Object.fromEntries(o))}return i.size?{entity:e.entity||n,path:t,states:i}:null}function Ir(e,t){let n=!1;for(let i of e){let a=t.states[i.entity]?.state??"unknown",r=i.states.get(a);r!==i.selected&&(i.selected=r,n=!0)}return n}function Or(e,t){for(let{path:n,selected:i}of t)i&&Object.assign(n.reduce((a,r)=>a[r],e),i)}var $r=new WeakMap,vn=new WeakMap,Cl=6e4,El=1024,Ml=new Set(["tap_action","hold_action","double_tap_action","pause_action","resume_action","stop_action","visibility","alert_manager","pin","reactions"]),Ll=e=>typeof e=="string"&&/{[{%#]/.test(e);function Br(e,t){let n=Qe(e)==="flow",i=[];function a(r,o,s){if(Ll(r))i.push({path:o,template:r,entity:s});else if(r&&typeof r=="object"){let l=n&&o.at(-2)==="slots"?r.primary:null,c=typeof l=="string"&&l.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],d=r.entity||c||s;if(t&&r.state_styles){let f=Fr(r.state_styles,o,d);f&&t.push(f)}for(let[f,g]of Object.entries(r))f!=="entity"&&f!=="state_styles"&&!Ml.has(f)&&a(g,[...o,f],d)}}return a(e,[],e.entity),i}function Wr(e,t,n,i=""){let a=$r.get(e);a||$r.set(e,a=new Map);let r=JSON.stringify([t.template,t.entity||"",i]),o=a.get(r);if(!o){let s=vn.get(e)?.get(r);vn.get(e)?.delete(r),o={listeners:new Set,value:s?.expires>Date.now()?s.value:""},a.set(r,o);let l={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(l.variables={entity:t.entity,config:{entity:t.entity}}),o.subscription=Promise.resolve().then(()=>e.subscribeMessage(c=>{if(!o.listeners.size)return;o.received=!c.error;let d=c.error?"":c.result??"";if(d!==o.value){o.value=d;for(let f of o.listeners)f(d)}},l)).catch(()=>{})}return o.listeners.add(n),(o.received||o.value!=="")&&n(o.value),()=>{if(o.listeners.delete(n),!o.listeners.size){if(a.delete(r),o.received){let s=vn.get(e);s||vn.set(e,s=new Map),s.set(r,{value:o.value,expires:Date.now()+Cl}),s.size>El&&s.delete(s.keys().next().value)}o.subscription.then(s=>s?.()).catch(()=>{})}}}function Dr(e,t,n,i,a){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),o=[],s=[];for(let l of t){let c=l.path.slice(0,-1).reduce((x,h)=>x[h],r),d=l.path.at(-1),f=[...new Set(Array.from(l.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),x=>x[1]||x[2]))],g=["secondary","value_secondary"].includes(d)&&f.length===1;if(c[d]=g?{text:"",entity:f[0]}:"",!n?.subscribeMessage)continue;let m=x=>{(g?c[d].text:c[d])!==x&&(c[d]=g?{text:x,entity:f[0]}:x,i())};if(/\b(?:rounded|with_unit)\s*=\s*(?:true|True)\b/.test(l.template)){let x=ve({entity:l.entity,template:l.template}),h,b,y=w=>{let _=JSON.stringify(x.map(A=>w?.[A]?.display_precision));h!==_&&(h=_,b?.(),b=Wr(n,l,m,_))};y(a),s.push(y),o.push(()=>b())}else o.push(Wr(n,l,m))}return{config:r,refreshPrecision:s.length?l=>s.forEach(c=>c(l)):void 0,dispose(){for(let l of o)l()}}}var Rr=`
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
${ft}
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

`;var wn=new WeakMap,Ci=new WeakMap,Vr={action:"none"},Hr={action:"more-info"};function Nl(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function Pl(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function jl(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[o,s]of e.entries()){let l=Pl(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return o;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=o)}return r}function Mi(e){return((Qe(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?Hr:Vr)}))}function Tl(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function Ei(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=t.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,a+o+12-l)}let r=Ci.get(t);if(!r&&i){let o=p("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:o,bars:new Map},Ci.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),Ci.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function Kr(e){if(!e.visible)return;let t=jl(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function ql(e){let t=()=>Kr(e),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,t);let{panel:i,page:a}=Tl(e.root.host);e.page=a;let r=()=>{if(i){let o=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",o.left+"px"),e.card.style.setProperty("--panel-width",o.width+"px")}Ei(e)};e.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,t);a&&window.removeEventListener("resize",r),e.floating=!1,Ei(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function Fl(e,t,n){let i=p("style");i.textContent=Rr;let a=t==="navigation",r=p("ha-card",a?"structure-nav":"structure-header"),o=p(a?"nav":"div",a?"":n,r),s={root:e,card:r,frame:o,rows:[],layout:t,variant:n};if(!a){let l=p(n==="section"?"h2":"h1","heading",o);s.heading=p("button","",l),s.headingArt=p("span","glyph",s.heading),s.headingText=p("span","label",s.heading),s.headingAlert=p("span","status",s.heading)}return s.group=p("div","group",o),a&&(s.empty=p("span","empty",o)),e.replaceChildren(i,r),wn.set(e,s),a&&ql(s),s}function Il(e){let t=p("button","item",e.group),n=p("span","glyph",t),i=p("span","caption",t),a=p("span","status",t);return{control:t,art:n,caption:i,badge:a}}function Ol(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=tt(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function Ur(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,o=i.show_icon!==!1&&!!(r||n);e.hidden=!o,o&&Fe(e,t,n,{icon:r})}function Jr(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&we(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function $l(e,t,n,i,a){let{hass:r,root:o,config:s}=e,l=n.entity,c=r.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";Ol(e,t,d),t.item=n,t.control.dataset.pinIndex=String(a+1);let f=t.selector?.el||t.control;f.dataset.classes=n.css_class||"",n.feedback_color?f.style.setProperty("--feedback-color",ie(n.feedback_color)):f.style.removeProperty("--feedback-color");for(let b of["start","end"]){let y=n["badge_"+b];y!==void 0&&String(y).trim()?f.setAttribute("data-badge-"+b,String(y).trim()):f.removeAttribute("data-badge-"+b),f.style.setProperty("--badge-"+b,ie(n["badge_"+b+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let b=Date.parse(r.states?.[n.feedback_entity]?.state),y=b+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let w=Number.isFinite(b)&&b<=Date.now()&&y>0;f.toggleAttribute("data-feedback",w),w&&(t.feedbackTimer=setTimeout(()=>f.removeAttribute("data-feedback"),y))}else f.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let g=n.name??c?.attributes?.friendly_name??"",m=n.show_state||n.attribute||d?et(r,l,n):"",x=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?g:"",m].filter(Boolean).join(" · ");N(t.caption,x),t.caption.hidden=!x;let h=[g||(i?n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",h),t.control.title=h,Ur(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),d&&t.selector.update(r,l,h),!i){We(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let b=n.color_thresholds?t.art.style.color:ie(n.background||n.color,"");f.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:b?`color-mix(in srgb, ${b} 16%, var(--surface))`:"",f.style.opacity=n.opacity==null?"":String(Nl(n.opacity,1,0,1))}d||(oe(t.control,r,o.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),Jr(t.badge,r,Nt(s.alert_manager,n.alert_manager),l)}function Wl(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=Mi(n),e.itemsConfig=n);let r=e.items,o=[];for(r.forEach((s,l)=>{let c=e.rows[l]??(e.rows[l]=Il(e)),d=Be(t,s.visibility,s.entity||n.entity);d&&$l(e,c,s,a,l),(c.selector?.el||c.control).hidden=!d,d&&o.push({...s,index:l})});e.rows.length>r.length;){let s=e.rows.pop();clearTimeout(s.feedbackTimer),(s.selector?.el||s.control).remove()}if(e.group.hidden=!o.length,e.visible=o,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let s=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",s),i.hidden=!o.length&&!s,e.empty.hidden=!!o.length,!o.length&&s&&N(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let l=!s&&!i.hidden;e.floating!==l&&(e.floating=l,Ei(e)),Kr(e)}else{let s=n.entity,l=n.name??t.states?.[s]?.attributes?.friendly_name??s??"";N(e.headingText,String(l)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(l)),Ur(e.headingArt,t,s,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.dim_unavailable_icon||n.icon_opacity_unavailable!=null)&&We(e.headingArt,{...n,show_background:!1},t,s);let c=n.tap_action??(s?Hr:Vr);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,oe(e.heading,t,e.root.host,s,{...n,tap_action:c}),Jr(e.headingAlert,t,n.alert_manager,s)}}function Gr(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=wn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(_n(e),r=Fl(e,i,a)),r.config=t,r.hass=n,Wl(r)}var Xr=(e,t,n)=>Gr(e,t,n,"header"),Yr=(e,t,n)=>Gr(e,t,n,"navigation");function _n(e){let t=wn.get(e);if(t){wn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect()}}var kn=new Map,Li=36e5,Bl=24*Li;function $t(e,t,n=0){let i=kn.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},kn.size>=32&&kn.clear(),kn.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),d=f=>Number(c.find(g=>g.type===f).value);return Date.UTC(d("year"),d("month")-1,d("day"))},r=a(e)+n*Bl;if(i.dates.has(r))return i.dates.get(r);let o=(r-36*Li)/1e3,s=(r+36*Li)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);a(l*1e3)<r?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,s*1e3),s*1e3}var Zr=new WeakMap;function Qr(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=$t(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=Zr.get(o);s||Zr.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let d={at:i,pending:!0},f={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>e.callWS(f)).then(g=>{let m=new Map;for(let x of a){let h=null;for(let b of Array.isArray(g?.[x])?g[x]:[]){let y=new Date(b.start).getTime();y>=r&&y<i&&Number.isFinite(b.change)&&(h=(h??0)+b.change)}m.set(x,h)}return m}).catch(()=>null).finally(()=>{d.pending=!1}),s.set(l,d),d.promise}function Ni(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function At(e){if(!e)return null;let t=Ni(e.statistic_ids),n=Ni(e.subtract_statistic_ids??[]),i=Ni(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:o,factor:e.negate===!0?-r:r}}function Pi(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var eo=`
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
${ft}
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

`;var Wt=new WeakMap,no=/\*\*(.+?)\*\*/g,dt={action:"more-info"},Ye={action:"none"},ji=e=>e===!0||e==="true",Dl=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),zn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Ct(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,oe(e,t.hass,t.root.host,n,{...i,tap_action:r||Ye})}function io(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:ao(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function Et(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var Rl=Object.keys(at);function ao(e){return Rl.find(t=>Et(e,at[t]))}function Vl(e,t){let n=io(e),i=n.filter(f=>Be(t,f.visibility,f.entity)),a=!!(e.illustration||e.image);function r(f){let g=at[f],m=i.find(h=>Et(h,g)),x=m?.entity;return x&&m?.show_state!==!1?{...m,entity:x,label:"",cls:g}:null}let o=r("temperature_entity"),s=a?null:r("humidity_entity"),l=n.some(f=>Et(f,"room-temperature")),d=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:d?[d]:[o,s].filter(Boolean),buttons:i.filter(f=>!ao(f))}}function Hl(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||ji(a.enabled))&&Be(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function Kl(e,t){let n=e.states[t.entity],i=n?.attributes||{},a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||Ne(e,t.entity)),o=[a&&(i.media_artist||i.media_series_title),i.source,He(e,t.secondary,t.entity).text],s=new Set([String(r).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||s.has(d)?!1:(s.add(d),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function Ul(e){let t=p("style");t.textContent=eo;let n=p("ha-card"),i=p("button","surface",n),a=p("div","body",n),r=p("div","header",a),o=p("div","glyph",r),s=p("div","heading-text",r),l=p("div","name",s),c=p("span","subtitle",s),d=p("span","title-detail",r),f=p("div","metrics",a),g=p("button","detail",a),m=p("div","art",a),x=p("div","art-inner",m),h=p("button","art-trigger",m),b=p("div","badges",r),y=p("div","alert",a),w=p("div","footer",n),_=p("div","commands",w),A=p("div","native",w),z=p("div","progress",n),k=p("span","elapsed",z),C=p("progress","",z),u=p("span","total",z),P={root:e,card:n,surface:i,body:a,header:r,glyph:o,headingText:s,name:l,subtitle:c,titleDetail:d,metrics:f,detail:g,artwork:m,artInner:x,artButton:h,badges:b,alert:y,footer:w,commands:_,native:A,progress:z,elapsed:k,bar:C,total:u,rows:new Map,subs:new Map};return e.replaceChildren(t,n),Wt.set(e,P),P}function ro(e,t,n,i){let a=Wt.get(e);(!a||a.card.parentNode!==e)&&(An(e),a=Ul(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",ie(t.color));let o=ie(t.border_color,"");r.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";ji(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",s||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=ve(t),c=we(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),Me(r,n,t,l),Ct(a.surface,a,t.entity,t,zn(t.entity)?dt:Ye),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function oo(e,t,n,i){let{config:a,hass:r}=e;N(e.name,t),N(e.subtitle,i),e.subtitle.hidden=!i,e.headingText.classList.toggle("has-subtitle",!!i),e.headingText.classList.toggle("inline-subtitle",!!i&&a.subtitle_position==="inline"),N(e.titleDetail,a.title_detail??""),e.titleDetail.hidden=!a.title_detail,e.glyph.hidden=!n,n&&(Fe(e.glyph,r,a.entity,{icon:a.icon}),We(e.glyph,a,r,a.entity)),e.header.hidden=!t&&!i&&!n&&e.badges.hidden}function so(e,t,n){let{hass:i,config:a}=e;if(n){let s=Fe(e.artInner,i,a.entity,t);n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=H(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function Jl(e){let t=p("div","metric"),n=p("div","label",t),i=p("button","value",t),a=p("span","metric-icon",i),r=e.cls==="room-temperature"?p("span","temperature-reading",i):i,o=p("span","number",r),s=p("span","unit",r),l=p("button","detail",t),c=p("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:o,unit:s,detail:l,inline:c}}function Gl(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function to(e,t,n){if(n===null)return{value:"—",unit:""};let[i,a]=t.statistic_ids??[],r=!a&&!t.subtract_statistic_ids?.length&&(t.operation??"sum")==="sum"&&(t.factor??1)===1;return{value:je(e,n,r?i:void 0,2),unit:t.unit||""}}function St(e,t,n,i){let{hass:a}=t,r;n.statistics?r=to(a,n.statistics,Pi(At(n.statistics),i)):r=n.state!=null?Gl(n.state,n.unit):Ae(a,n.entity,n.attribute);let o=n.unit??r.unit,s=o;if(n.cls==="room-temperature"){let d=r.text??n.state;o&&(s=typeof d=="string"&&d.startsWith(r.value)&&d.endsWith(o)?d.slice(r.value.length):" "+o),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}N(e.number,r.value),N(e.unit,s),e.unit.hidden=!s;let l=n.tap_action??(zn(n.entity)?dt:Ye);Ct(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(zn(n.entity)?dt:Ye)},l),e.value.setAttribute("aria-label",[n.label,r.value,o].filter(Boolean).join(" "));let c=He(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=to(a,n.secondary_statistics,Pi(At(n.secondary_statistics),e.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}ot(e.detail,c.text,t.config.secondary_bold,no),e.detail.hidden=!c.text,Ct(e.detail,t,c.entity||n.entity,{},c.entity?dt:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function Ti(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),N(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(G(n.icon))),We(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,St(e,t,n,null);return}let a=At(n.statistics),r=At(n.secondary_statistics);if(!a){e.request=null,St(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:a.ids,c=Date.now(),d;try{d=$t(c,o)}catch{e.request=null,St(e,t,n,null);return}let f=JSON.stringify([i.user?.id,o,d,l]),g=i.connection||i;if((e.statisticsKey!==f||e.connection!==g)&&(e.statisticsKey=f,e.connection=g,e.changes=null,e.request=null),!t.statisticsVisible||document.hidden){St(e,t,n,e.changes);return}let m=Qr(i,l,o,c);e.request!==m&&(e.request=m,m.then(x=>{if(!(e.request!==m||!e.el.isConnected||Wt.get(t.root)!==t)){if($t(Date.now(),o)!==d){Ti(e,t,e.item);return}e.changes=x,St(e,t,e.item,x)}})),St(e,t,n,e.changes)}function Xl(e){let t=[...e.rows.values()].some(i=>At(i.item?.statistics));if(t===!!e.refreshStatistics)return;if(!t){lo(e);return}e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!(!e.statisticsVisible||document.hidden)){for(let i of e.rows.values())i.item.statistics&&Ti(i,e,i.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics);let n=new IntersectionObserver(i=>{if(e.statisticsObserver!==n)return;let{intersectionRect:a}=i.at(-1),r=a.width>0&&a.height>0;e.statisticsVisible!==r&&(e.statisticsVisible=r,e.refreshStatistics())},{threshold:Number.EPSILON});e.statisticsObserver=n,n.observe(e.card)}function lo(e){clearTimeout(e.statisticsTimer),e.statisticsObserver?.disconnect(),e.statisticsObserver=null,e.statisticsVisible=!1,e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function co(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function uo(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let o=e.rows.get(r);o||e.rows.set(r,o=Jl(i)),co(e.metrics,o.el,a),Ti(o,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));Xl(e),e.metrics.hidden=t.length===0}function Yl(e,t){let n=t.type==="select";if(n)return{...tt(e.root.host),selector:n};let i=p("button","sub"),a=p("span","glyph",i),r=p("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function Zl(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],o=n.name??r?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",o||"Commande"),a.title=o,e.selector){e.update(i,n.entity,o,s,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!Dl(r.state):ji(n.active),c=n.type==="badge"||Et(n,"room-status"),d=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",d),d==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let f=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&f.push(o),!c&&(n.show_state||n.attribute)&&f.push(et(i,n.entity,n)),N(e.caption,f.join(" ")),e.caption.hidden=!f.length,e.glyph.hidden=n.show_icon===!1,Fe(e.glyph,i,n.entity,{icon:n.icon});let g=l&&r?.attributes?.rgb_color,m=Array.isArray(g)&&g.length===3&&g.every(Number.isFinite)?"rgb("+g.join(",")+")":void 0,x=n.color||m||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",ie(x)),We(e.glyph,{...n,color:x,show_background:!c&&n.show_background!==!1},i,n.entity);let h=t.card.classList.contains("room")&&n.entity?.startsWith("light.")&&r?.state==="on";Vt(e.glyph,h&&!!m,i.themes?.darkMode,n.icon_outline_color);let b=d==="switch"?{action:"toggle"}:zn(n.entity)?dt:Ye;Ct(a,t,n.entity,n,b),s&&(a.disabled=!0),a.dataset.disabled=String(s),s&&oe(a,i,t.root.host,n.entity,{tap_action:Ye,hold_action:Ye,double_tap_action:Ye})}function po(e,t,n){let i=new Set,a=new Map;for(let r of t){let o=n(r,a);if(!o)continue;let s=r.index;i.add(s);let l=e.subs.get(s),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=Yl(e,r),e.subs.set(s,l));let d=a.get(o)||0;co(o,l.el,d),Zl(l,e,r),a.set(o,d+1)}for(let[r,o]of e.subs)i.has(r)||(o.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function mo(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=Yt(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function qi(e,t){let n=e.config,a=t&&n.media_layout==="aligned"&&n.media_progress===!0&&e.mediaActive?Ut(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,o=t?null:H(n.progress?.value);e.progress.hidden=!r&&o===null,e.elapsed.hidden=e.total.hidden=!r,r?(N(e.elapsed,Je(r.position)),N(e.total,Je(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",Je(r.position)+" / "+Je(r.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=ie(n.progress?.color,"var(--accent)"),r?.ticking?e.stopPlayback??=Jt(e.progress,()=>qi(e,!0)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null)}function fo(e,t,n){let i=ro(e,t,n,"room"),a=Vl(t,n),r=Math.max(1,Math.min(6,Math.round(H(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),so(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,uo(i,a.metrics);let o=He(n,t.secondary,t.entity);ot(i.detail,o.text,t.secondary_bold,no),i.detail.hidden=!o.text,Ct(i.detail,i,o.entity,{},o.entity?dt:Ye);let s=t.room_measures_position==="header"&&!a.illustrated&&!o.text&&!a.metrics.some(f=>f.cls==="state");i.metrics.classList.toggle("in-header",s),i.header.classList.toggle("with-metrics",s);let l=po(i,a.buttons,f=>f.type==="badge"||Et(f,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(s?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(o.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,oo(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),mo(i,!1),qi(i,!1)}function go(e,t,n){let i=ro(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&t.variant==="strip"?"strip":"classic";i.card.classList.add(r),i.card.classList.toggle("room-banner",!a&&t.variant==="room_header"),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(a){let m=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(m);let x=Kl(n,t);i.mediaActive=x.active;let h=n.states[t.entity]?.attributes.entity_picture,b=m==="classic"||x.active;b?m==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):o={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let y=b&&o.illustration?.media_artwork===!0&&typeof h=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(h)&&!/[\x00-\x1f\x7f]/.test(h)?h:"";i.card.classList.toggle("art-tint",!!y),i.card.style.setProperty("--media-image",y?"url("+JSON.stringify(y)+")":"none"),s=[{entity:t.entity,state:x.title,secondary:x.detail,tap_action:t.value_tap_action,slot:1}]}else s=Hl(t,n);let l=!!(o.illustration||o.image);so(i,o,r!=="strip"&&l),i.artButton.hidden=!0,uo(i,s);let c=io(t).filter(m=>Be(n,m.visibility,m.entity)),d=a&&c.find(m=>Et(m,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),Ct(i.artButton,i,d.entity,d,dt)):delete i.artButton.dataset.pinIndex,po(i,c,(m,x)=>m===d&&!i.artwork.hidden?null:m.type==="badge"?i.badges:(x.get(i.commands)||0)<3?i.commands:null);let f=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",g=!a&&r==="classic"&&t.variant!=="room_header"?t.subtitle:void 0;oo(i,t.title||(r==="classic"?f:""),!1,g),mo(i,a),qi(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function An(e){let t=Wt.get(e);if(t){Wt.delete(e),lo(t);for(let n of t.rows.values())n.request=null;t.stopPlayback?.(),t.nativeControls?.dispose()}}function Z(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function xe(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function R(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&Z(i,"class",t),i}function Sn(e,t){let n=R("style");n.textContent=t;let i=R("ha-card");return e.replaceChildren(n,i),i}function Cn(e,t,n){let i=new Set(ve(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let a=[...i],r=we(t,n,a);r?(e.badge||(e.badge=R("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),Me(e.host,t,n,a)}var En=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en";var ho=`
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
`;var Mn=new WeakMap,Fi=e=>e&&!["unknown","unavailable"].includes(e.state);function Ql(e,t,n,i,a,r=a(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=o:a(c.date)>=r)).sort((c,d)=>c.date-d.date).slice(0,n),l=s.flatMap(c=>[H(c.temperature),H(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function ec(e){let t=Sn(e,ho),n=R("div","sw-canvas"),i=R("div","sw-clock"),a=R("time"),r=R("span");i.append(a,r),i.hidden=!0;let o=R("div","sw-current"),s=R("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=R("div"),c=R("div","sw-name"),d=R("div","sw-condition");l.append(c,d);let f=R("button","sw-current-temperature");f.type="button";let g=R("span"),m=R("span","sw-current-unit");f.append(g,m),o.append(s,l,f);let x=R("div","sw-current-metrics"),h=R("div","sw-toolbar"),b=R("div","sw-tabs");Z(b,"role","group"),h.appendChild(b);let y=R("div","sw-forecast"),w=R("div","sw-status");Z(w,"role","status");let _=R("div","sw-message"),A=R("ha-icon"),z=R("span");Z(_,"role","status"),Z(A,"aria-hidden","true"),_.append(A,z),_.hidden=!0;let k=R("div","sw-detail");Z(k,"aria-live","polite");let C=R("span","sw-detail-title");k.appendChild(C),n.append(i,o,x,h,y,w,_,k),t.appendChild(n);let u={host:t,canvas:n,current:o,currentIcon:s,name:c,condition:d,temperature:f,temperatureValue:g,temperatureUnit:m,metrics:x,toolbar:h,tabs:b,forecast:y,status:w,detail:k,detailTitle:C,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};u.moreInfo=(j,S)=>{j.stopPropagation(),S&&ke(u.hass,e.host,S,{action:"more-info"},j.currentTarget)},f.addEventListener("click",j=>u.moreInfo(j,u.temperatureEntity)),u.stopSubscription=()=>{let j=u.subscription;j&&(j.active=!1,j.unsubscribe&&Promise.resolve(j.unsubscribe()).catch(()=>{}),u.subscription=null)},u.dispose=()=>{u.disposed=!0,u.stopSubscription(),u.connection?.removeEventListener?.("ready",u.retryForecast),clearTimeout(u.clockTimer),document.removeEventListener("visibilitychange",u.visibility),t.remove()},u.scheduleClock=()=>{if(clearTimeout(u.clockTimer),u.disposed||document.hidden)return;let j=u.layout==="strip"?6e4:36e5;u.clockTimer=setTimeout(()=>{u.render(!0),u.scheduleClock()},j-Date.now()%j+20)},u.visibility=()=>{document.hidden||u.render(!0),u.scheduleClock()},document.addEventListener("visibilitychange",u.visibility),u.retryForecast=()=>{u.phase!=="error"||u.disposed||(u.subscriptionKey=null,u.subscribe(),u.render())},u.subscribe=()=>{u.phase==="error"&&u.weather!==u.failedWeather&&(u.subscriptionKey=null);let j=[u.connection,u.entity,u.period,!!Fi(u.weather),u.types.includes(u.period)];if(u.subscriptionKey&&j.every((M,L)=>M===u.subscriptionKey[L]))return;if(u.stopSubscription(),u.subscriptionKey=j,u.phase=Fi(u.weather)?u.types.includes(u.period)?"loading":"unsupported":"unavailable",u.phase==="unavailable"?u.forecasts={}:u.phase==="unsupported"&&delete u.forecasts[u.period],u.phase!=="loading"||!u.connection?.subscribeMessage){u.phase==="loading"&&(u.phase="unavailable");return}let S=u.subscription={active:!0};u.connection.subscribeMessage(M=>{!S.active||u.disposed||(u.forecasts[u.period]=Array.isArray(M.forecast)?M.forecast:[],u.recordInputs=null,u.phase="ready",u.render(!0))},{type:"weather/subscribe_forecast",forecast_type:u.period,entity_id:u.entity}).then(M=>{S.active?S.unsubscribe=M:Promise.resolve(M()).catch(()=>{})}).catch(()=>{!S.active||u.disposed||(u.forecasts[u.period]=[],u.failedWeather=u.weather,u.phase="error",u.render(!0))})},u.readCurrent=j=>{let S=u.weather,M=Fi(S)?j==="condition"?S.state:S.attributes?.[j]:null,L={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[j],I=S?.attributes?.[L]??(j==="humidity"?"%":"");return{value:j==="condition"?M:H(M),unit:I,entity:u.entity}},u.date=(j,S)=>{let M="date|"+S;return u.formatters.has(M)||u.formatters.set(M,new Intl.DateTimeFormat(S==="key"?"en-CA":u.language,{timeZone:u.timeZone,...S==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:S==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(u.hass.locale?.time_format)?{hourCycle:u.hass.locale.time_format==="12"?"h12":"h23"}:{}}:S==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:S==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),u.formatters.get(M).format(j)},u.conditionName=j=>j?u.hass.localize?.("component.weather.entity_component._.state."+j)||u.labels.conditions[j]||j:u.labels.unavailable;let P={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};u.icon=(j,S)=>{Z(j,"icon","mdi:"+(P[S]||"weather-cloudy")),j.style.color=["sunny","partlycloudy","clear-night"].includes(S)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(S)?"var(--sw-rain)":"var(--sw-cloud)"};let v={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return u.render=(j=!1)=>{if(u.disposed)return;let S=new Date,M=u.layout==="strip"&&u.options.message_entity?u.hass.states[u.options.message_entity]?.state?.trim():"",L=M&&M!=="unknown"&&M!=="unavailable"?M:"",I=[Fn(u.hass,u.entity),L,u.optionsKey,u.weather,u.language,u.numberFormat,u.timeZone,u.hass.locale?.time_format,u.hass.config?.unit_system?.temperature,u.forecasts[u.period],u.period,u.phase,u.selected,Math.floor(S.getTime()/36e5)];if(!j&&u.inputs&&I.length===u.inputs.length&&I.every((F,D)=>F===u.inputs[D]))return;if(u.inputs=I,n.classList.toggle("message-slot",u.layout==="strip"&&!!u.options.message_entity),_.hidden=!L,xe(z,L),L){_.title=L;let D=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(L)?"mdi:cake-variant-outline":"mdi:message-text-outline";A.icon!==D&&(A.icon=D)}i.hidden=u.layout!=="strip",i.hidden||(xe(a,u.date(S,"hour")),a.dateTime=S.toISOString(),xe(r,u.date(S,"shortdate")));let T=u.layout!=="strip"&&(u.options.show_current??u.layout==="summary");if(u.current.hidden=!T,n.style.height=u.layout==="strip"&&Number.isFinite(u.options.strip_height)?u.options.strip_height+"px":"",Z(n,"data-layout",u.layout),Z(n,"aria-label",u.options.name||u.configName||u.labels.weather),T){let F=u.readCurrent("temperature"),D=u.readCurrent("condition");xe(u.name,u.options.name||u.configName||u.weather?.attributes?.friendly_name||u.labels.weather),xe(u.condition,u.conditionName(D.value)),u.icon(u.currentIcon,D.value),xe(u.temperatureValue,F.value===null?"—":je(u.hass,F.value,F.entity)),xe(u.temperatureUnit,F.value===null?"":F.unit),u.temperatureEntity=F.entity,Z(u.temperature,"aria-label",u.labels.temperature+" · "+u.temperatureValue.textContent+" "+u.temperatureUnit.textContent)}let q=new Set(["humidity","wind_speed"]),K=[...q].join("|");Object.entries(u.metricNodes).forEach(([F,D])=>{D.el.hidden=!T||!q.has(F)});for(let F of q){let D=u.metricNodes[F];if(!D){let Y=R("button","sw-metric");Y.type="button";let ue=R("ha-icon");Z(ue,"icon","mdi:"+v[F]),Z(ue,"aria-hidden","true");let de=R("span");Y.append(ue,de),u.metrics.appendChild(Y),D=u.metricNodes[F]={el:Y,value:de},Y.addEventListener("click",_e=>u.moreInfo(_e,D.entity))}let B=u.readCurrent(F);D.el.hidden=!T||B.value===null,D.entity=B.entity,xe(D.value,typeof B.value=="string"?B.value:(B.value===null?"—":je(u.hass,B.value,B.entity))+(B.value===null||!B.unit?"":" "+B.unit)),Z(D.el,"aria-label",u.labels[F]+" · "+D.value.textContent),Z(D.el,"title",u.labels[F]),u.metricOrder!==K&&u.metrics.appendChild(D.el)}u.metricOrder=K,u.metrics.hidden=!T||!Object.values(u.metricNodes).some(F=>!F.el.hidden);for(let[F,D]of Object.entries(u.tabNodes))D.hidden=u.layout!=="summary"||!u.types.includes(F);for(let F of u.types){if(!u.tabNodes[F]){let B=R("button","sw-tab");B.type="button",u.tabs.appendChild(B),u.tabNodes[F]=B,B.addEventListener("click",Y=>{Y.stopPropagation(),u.period!==F&&(u.period=F,u.selected=0,u.selectedDate=null,u.subscribe(),u.render(!0))})}let D=u.tabNodes[F];xe(D,u.labels[F]),Z(D,"aria-pressed",u.period===F),D.hidden=u.layout!=="summary"}u.tabs.hidden=u.layout!=="summary"||u.types.length<2,u.toolbar.hidden=u.tabs.hidden,Z(u.tabs,"aria-label",u.labels.forecast);let W=u.weather?.attributes?.temperature_unit||u.hass.config?.unit_system?.temperature||"",V=u.date(S,"key"),U=L?Math.min(u.count,2):u.count,ce=[u.forecasts[u.period],u.period,u.timeZone,U,Math.floor(S.getTime()/36e5),["loading","ready"].includes(u.phase)];if(!u.recordInputs||ce.some((F,D)=>F!==u.recordInputs[D])){let F=ce[5]?u.forecasts[u.period]||[]:[];u.recordCache=Ql(F,u.period,U,S,D=>u.date(D,"key"),V),u.recordInputs=ce}let{records:te,minimum:me,maximum:le}=u.recordCache;if(u.selectedDate){let F=te.findIndex(D=>D.datetime===u.selectedDate);u.selected=F<0?0:F}u.selected=Math.min(u.selected,Math.max(0,te.length-1)),u.selectedDate=te[u.selected]?.datetime||null,u.records=te;let X=le-me;if(te.forEach((F,D)=>{let B=u.entries[D];if(!B){let ye=R("button","sw-entry");ye.type="button";let Se=R("span","sw-entry-label"),E=R("ha-icon","sw-entry-icon");Z(E,"aria-hidden","true");let O=R("span","sw-high"),se=R("span","sw-low"),Q=R("span","sw-range"),be=R("span","sw-range-fill"),Ce=R("span","sw-range-point");Z(Q,"aria-hidden","true"),Q.append(be,Ce),ye.append(Se,E,O,se,Q),u.forecast.appendChild(ye),B=u.entries[D]={el:ye,label:Se,icon:E,high:O,low:se,range:Q,fill:be,point:Ce},ye.addEventListener("click",ee=>{ee.stopPropagation(),u.selected=D,u.selectedDate=u.records[D]?.datetime,u.render(!0),u.layout==="strip"&&u.moreInfo(ee,u.entity)})}let Y=H(F.temperature),ue=H(F.templow),de=u.date(F.date,"key")===V?u.labels.today:u.date(F.date,"day"),_e=u.period==="hourly"?u.date(F.date,"hour"):de+(u.period==="twice_daily"?`
`+(F.is_daytime===!1?u.labels.night:u.labels.day):"");xe(B.label,_e),u.icon(B.icon,F.condition),xe(B.high,Y===null?"—":je(u.hass,Y,u.entity)+"°"),xe(B.low,u.period==="hourly"?"":ue===null?"—":je(u.hass,ue,u.entity)+"°"),B.low.hidden=u.period==="hourly"&&u.layout!=="ranges",B.el.hidden=!1;let J=Y!==null&&ue!==null&&Y!==ue;B.fill.hidden=!J,B.point.hidden=J||Y===null,B.fill.style.left=(Math.min(Y??0,ue??0)-me)/X*100+"%",B.fill.style.width=Math.abs((Y??0)-(ue??0))/X*100+"%",B.point.style.left=((Y??0)-me)/X*100+"%",Z(B.el,"aria-pressed",D===u.selected),Z(B.el,"aria-label",u.date(F.date,"full")+(u.period==="hourly"?" "+u.date(F.date,"hour"):u.period==="twice_daily"?" "+(F.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(F.condition)+" · "+u.labels.maximum+" "+B.high.textContent+(u.period==="hourly"?"":" · "+u.labels.minimum+" "+B.low.textContent)+" "+W)}),u.entries.slice(te.length).forEach(F=>{F.el.hidden=!0}),u.forecast.hidden=!te.length,u.status.hidden=!!te.length,xe(u.status,u.labels[u.phase]||u.labels.empty),u.detail.hidden=u.layout==="strip"||u.options.show_details===!1||!te.length,te.length){let F=te[u.selected];xe(u.detailTitle,(u.period==="hourly"?u.date(F.date,"hour"):u.date(F.date,"full"))+(u.period==="twice_daily"?" · "+(F.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(F.condition));let D={precipitation_probability:{icon:"water-outline",unit:"%",name:u.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:u.weather?.attributes?.precipitation_unit||"",name:u.labels.precipitation},wind_speed:{icon:"weather-windy",unit:u.weather?.attributes?.wind_speed_unit||"",name:u.labels.wind_speed}};for(let[B,Y]of Object.entries(D)){let ue=u.detailNodes[B];if(!ue){let _e=R("span","sw-detail-metric"),J=R("ha-icon"),ye=R("span");Z(J,"icon","mdi:"+Y.icon),Z(J,"aria-hidden","true"),_e.append(J,ye),k.appendChild(_e),ue=u.detailNodes[B]={el:_e,value:ye}}let de=H(F[B]);ue.el.hidden=de===null,xe(ue.value,(de===null?"—":je(u.hass,F[B]))+(de===null||!Y.unit?"":" "+Y.unit)),Z(ue.el,"aria-label",Y.name+" · "+ue.value.textContent),Z(ue.el,"title",Y.name)}}},u}function bo(e){Mn.get(e)?.dispose(),Mn.delete(e)}function xo(e,t,n){let i=Mn.get(e),a=!i;i||(i=ec(e),Mn.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,H(i.options.count)??(i.layout==="strip"?3:6))));let o=En(n),s=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[o,s,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=o,i.numberFormat=s,i.timeZone=l;let d=o.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let f=i.options.entity||t.entity,g=n.connection;(i.entity!==f||i.connection!==g)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=f,i.connection=g,i.period=null,g?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[f];let m=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,x])=>m&x).map(([x])=>x),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),Cn(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var yo=`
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

`;var Ln=new WeakMap;function tc(e,t){let n=H(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function vo(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=H(a.lu??a.lc),o=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function nc(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:o=null,calmThreshold:s=0}){let l=vo(e?.[i],k=>tc(k,r)),c=a?vo(e?.[a],H):[],d=Array(16).fill(0),f=Array.from({length:16},()=>Array(4).fill(0)),g=Array(16).fill(0),m=Array(16).fill(null),x=0,h=0,b=t,y=null,w=null,_=0,A=0;for(;b<n;){for(;x<l.length&&l[x].time<=b;)y=l[x++].value;for(;h<c.length&&c[h].time<=b;)w=c[h++].value;let k=Math.min(n,l[x]?.time??n,c[h]?.time??n),C=k-b;if(!a||w!==null&&w>=0){if(a&&w<=s)_+=C;else if(y!==null){let u=Math.round(y/22.5)%16;if(d[u]+=C,A+=C,a&&C>0&&(g[u]+=w*C,m[u]=Math.max(m[u]??w,w),o!==null)){let P=w*o;f[u][P<5?0:P<10?1:P<20?2:3]+=C}}}b=k}let z=A?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:f,speedTotals:g,speedMaxima:m,wind:A,calm:_,covered:A+_,dominant:z,start:t,end:n}}function ic(e){let t=Sn(e,yo),n=R("div","swr-card"),i=R("div","swr-toolbar"),a=R("div","swr-tabs");Z(a,"role","group"),i.append(a);let r=R("div","swr-chart"),o=R("svg","swr-svg",!0);Z(o,"viewBox","0 0 320 320"),Z(o,"role","group");for(let S of[39,79,118]){let M=R("circle","swr-grid",!0);Z(M,"cx",160),Z(M,"cy",160),Z(M,"r",S),o.append(M)}let s=R("path","swr-grid",!0);Z(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(S,M)=>{let L=R("path","swr-band swr-band-"+M,!0);return Z(L,"aria-hidden",!0),o.append(L),L})),c=Array.from({length:16},()=>{let S=R("path","swr-sector",!0);return Z(S,"role","button"),o.append(S),S}),d=[[160,22],[298,160],[160,298],[22,160]].map(([S,M])=>{let L=R("text","swr-cardinal",!0);return Z(L,"x",S),Z(L,"y",M),o.append(L),L}),f=R("div","swr-tooltip");Z(f,"role","status"),f.hidden=!0,r.append(o,f);let g=R("div","swr-legend");Z(g,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((S,M)=>{let L=R("div","swr-legend-item"),I=R("span","swr-swatch swr-band-"+M),T=R("span");return Z(I,"aria-hidden",!0),xe(T,S),L.append(I,T),g.append(L),T}),x=R("div","swr-legend-unit");xe(x,"km/h"),g.append(x);let h=R("div","swr-status");Z(h,"role","status");let b=R("div","swr-footer"),y=R("div"),w=R("div","swr-frequency"),_=R("div","swr-calm"),A=R("div","swr-label"),z=R("div","swr-value");y.append(A,z);let k=R("div","swr-label"),C=R("div","swr-value");w.append(k,C);let u=R("div","swr-label"),P=R("div","swr-value");_.append(u,P),b.append(y,w,_),n.append(i,r,g,h,b),t.append(n);let v={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:o,sectors:c,bands:l,cardinals:d,tooltip:f,legend:g,legendLabels:m,status:h,footer:b,dominantLabel:A,dominantValue:z,frequencyLabel:k,frequencyValue:C,calm:_,calmLabel:u,calmValue:P,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};v.clearTimer=()=>{clearTimeout(v.timer),v.timer=null},v.active=()=>!v.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let j=v.active();return v.resize=new ResizeObserver(()=>{let S=v.active();j!==S&&(j=S,S?v.load():v.clearTimer())}),v.resize.observe(t),v.schedule=()=>{if(v.clearTimer(),v.active()&&v.directionEntity&&typeof v.hass.callWS=="function"){let S=v.cache.get(v.period),M=v.retryAt||(S?.loadedAt||Date.now())+v.refresh*1e3,L=v.inFlight?v.refresh*1e3:Math.max(1e3,M-Date.now());v.timer=setTimeout(()=>{v.active()&&v.load()},L)}},v.dispose=()=>{v.disposed=!0,v.generation++,v.clearTimer(),v.cache.clear(),v.resize.disconnect(),v.connection?.removeEventListener?.("ready",v.retryHistory),document.removeEventListener("visibilitychange",v.visibility),t.remove()},v.retryHistory=()=>{v.phase!=="error"||v.disposed||(v.retryAt=0,v.load())},v.visibility=()=>{document.hidden?v.clearTimer():v.active()&&v.load()},document.addEventListener("visibilitychange",v.visibility),n.addEventListener("click",S=>{S.stopPropagation()}),r.addEventListener("click",S=>{c.includes(S.target)||(v.selected=null,v.hovered=null,v.render())}),c.forEach((S,M)=>{let L=()=>{v.hovered=null,v.selected=v.selected===M?null:M,v.render()};S.addEventListener("pointerenter",I=>{I.pointerType!=="touch"&&(v.hovered=M,v.render())}),S.addEventListener("pointerleave",()=>{v.hovered=null,v.render()}),S.addEventListener("click",I=>{I.stopPropagation(),L()}),S.addEventListener("keydown",I=>{I.key==="Enter"||I.key===" "?(I.preventDefault(),I.stopPropagation(),L()):I.key==="Escape"&&(v.selected=null,v.hovered=null,v.render())})}),v.load=async()=>{if(v.clearTimer(),!v.active())return;if(!v.directionEntity||typeof v.hass.callWS!="function"){v.phase="configuration",v.render();return}let S=v.period,M=v.cache.get(S);if(M&&Date.now()-M.loadedAt<v.refresh*1e3){v.phase="ready",v.render(),v.schedule();return}if(v.retryAt>Date.now()){v.render(),v.schedule();return}if(v.inFlight){v.schedule();return}let L=++v.generation,I=Date.now(),T=I-S*36e5;v.inFlight=!0,v.phase=M?"ready":"loading",v.render();try{let q=await v.hass.callWS({type:"history/history_during_period",start_time:new Date(T).toISOString(),end_time:new Date(I).toISOString(),entity_ids:[...new Set([v.directionEntity,v.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(v.disposed||L!==v.generation)return;v.cache.set(S,{data:nc(q,T,I,v),loadedAt:Date.now()}),v.retryAt=0,v.phase="ready"}catch{if(v.disposed||L!==v.generation)return;v.phase="error",v.retryAt=Date.now()+v.refresh*1e3}finally{!v.disposed&&L===v.generation&&(v.inFlight=!1,v.render(),v.schedule())}},v.format=S=>v.number.format(S),v.duration=(S,M=!1)=>{let L=Math.round(S/6e4);return L<60?v.format(L)+" min":v.format(Math.floor(L/60))+" h"+(L%60?" "+(M?v.format(L%60).padStart(2,v.format(0)):v.format(L%60)+" min"):"")},v.sectorPath=(S,M,L=6)=>{let I=(K,W)=>{let V=(W-90)*Math.PI/180;return[160+K*Math.cos(V),160+K*Math.sin(V)].map(U=>U.toFixed(2)).join(" ")},T=S*22.5-9.5,q=S*22.5+9.5;return"M "+I(L,T)+" L "+I(M,T)+" A "+M.toFixed(2)+" "+M.toFixed(2)+" 0 0 1 "+I(M,q)+" L "+I(L,q)+" A "+L.toFixed(2)+" "+L.toFixed(2)+" 0 0 0 "+I(L,T)+" Z"},v.render=()=>{if(v.disposed)return;let S=[v.phase,v.period,v.cache.get(v.period)?.loadedAt,v.selected,v.hovered,v.formatKey,v.inFlight,v.showPeriodButtons].join("|");if(v.renderKey===S)return;v.renderKey=S,i.hidden=!v.showPeriodButtons,xe(A,v.labels.dominant),xe(k,v.labels.frequency),xe(u,v.labels.calmShort),_.hidden=!v.speedEntity,Z(b,"data-has-calm",!!v.speedEntity),Z(a,"aria-label",v.labels.period),Z(o,"aria-label",v.labels.rose),[1,24,168].forEach((K,W)=>{let V=v.tabNodes[W];V||(V=R("button","swr-tab"),V.type="button",a.append(V),v.tabNodes[W]=V,V.addEventListener("click",U=>{U.stopPropagation(),v.period!==K&&(v.period=K,v.selected=null,v.hovered=null,v.generation++,v.inFlight=!1,v.retryAt=0,v.load())})),xe(V,v.labels.tabs[W]),Z(V,"aria-pressed",v.period===K)}),d.forEach((K,W)=>xe(K,v.labels.cardinals[W]));let M=v.cache.get(v.period),L=M?.data,I=v.phase==="ready"&&L?.wind>0;r.hidden=!I,h.hidden=I,f.hidden=!0;let T=I&&v.speedEntity&&v.speedFactor!==null;if(g.hidden=!T,Z(o,"data-speed-bands",!!T),Z(g,"aria-label",v.labels.speedBands),Z(n,"aria-busy",!!v.inFlight),xe(h,v.phase==="ready"?L?.calm>0?v.labels.calm:v.labels.empty:v.labels[v.phase]||v.labels.loading),xe(z,I?v.labels.directions[L.dominant]:v.phase==="ready"&&L?.calm>0?v.labels.calmShort:"—"),xe(C,I?v.format(L.bins[L.dominant]/L.wind*100)+" %":"—"),xe(P,v.speedEntity&&v.phase==="ready"&&L?.covered>0?v.duration(L.calm,!0):"—"),Z(b,"title",L&&v.phase==="ready"?v.labels.coverage+" "+v.duration(L.covered)+" / "+v.duration(L.end-L.start)+(v.speedEntity?" · "+v.labels.calmShort+" "+(L.covered>0?v.duration(L.calm):"—"):""):""),Z(b,"aria-description",b.getAttribute("title")),!I)return;let q=v.formatKey+"|"+v.speedUnit+"|"+!!T;if(v.chartData!==L||v.chartKey!==q){v.chartData=L,v.chartKey=q;let K=Math.max(...L.bins);v.sectorDetails=c.map((W,V)=>{let U=L.bins[V],ce=U/L.wind*100,te=v.labels.directions[V]+" · "+v.format(ce)+" %",me=v.speedEntity&&U?`
`+v.labels.mean+" : "+v.format(L.speedTotals[V]/U)+(v.speedUnit?" "+v.speedUnit:"")+`
`+v.labels.maximum+" : "+v.format(L.speedMaxima[V])+(v.speedUnit?" "+v.speedUnit:""):"",le=te+" · "+v.duration(U)+me,X=0,F=D=>Math.sqrt(36+13888*D/K);return l[V].forEach((D,B)=>{let Y=T?L.speedBins[V][B]:0;Z(D,"d",Y?v.sectorPath(V,F(X+Y),F(X)):""),X+=Y}),Z(W,"d",U?v.sectorPath(V,Math.sqrt(36+13888*U/K)):""),Z(W,"tabindex",U?0:-1),Z(W,"aria-hidden",!U),Z(W,"aria-label",le),me?te+`
`+v.labels.duration+" : "+v.duration(U)+me:le})}c.forEach((K,W)=>{Z(K,"aria-pressed",v.selected===W),(v.hovered??v.selected)===W&&L.bins[W]&&(xe(f,v.sectorDetails[W]),f.hidden=!1)})},v}function wo(e){Ln.get(e)?.dispose(),Ln.delete(e)}function _o(e,t,n){let i=Ln.get(e);i||(i=ic(e),Ln.set(e,i)),i.hass=n;let a=t,r=t.entity,o=a.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,d=a.show_period_buttons!==!1,f=[r,o,s].join("|"),g=i.connection!==n.connection;g&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==f||g)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=f,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let m=En(n),x=m.toLowerCase().startsWith("fr"),h=n.locale?.number_format,b=m+"|"+h;i.formatKey!==b&&(i.number=Le(n,1),i.formatKey=b),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let y=f+"|"+c;i.active()?i.loadKey!==y||!i.timer&&!i.inFlight?(i.loadKey=y,i.load()):i.render():i.clearTimer(),Cn(i,n,t)}var ko=`:host {display:block; min-width:0}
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
`;var Nn=[1,2,3,4,5,6],ac=0;function pe(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Bt(e,t){e.textContent!==t&&(e.textContent=t)}function ze(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&pe(i,"class",t),i}var Ii=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function zo(e,t,n){let i=n/(Ii(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function rc(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,Ii(t,a)*.78,Ii(a,n)*.56),o=zo(a,t,r),s=zo(a,n,r);i+=` L${o.join(" ")} Q${a.join(" ")} ${s.join(" ")}`}return`${i} L${n.join(" ")}`}function oc(e,t){let n=ze("g","sf-edge",!0),i=ze("defs",void 0,!0),a=ze("linearGradient",void 0,!0);pe(a,"id",t+"-light");for(let[c,d]of[["0%","0"],["66%",".88"],["100%","1"]]){let f=ze("stop","sf-reflection-color",!0);pe(f,"offset",c),pe(f,"stop-opacity",d),a.appendChild(f)}let r=ze("mask",void 0,!0);pe(r,"id",t+"-mask"),pe(r,"maskUnits","userSpaceOnUse");for(let[c,d]of[["x",0],["y",0],["width","100%"],["height","100%"]])pe(r,c,d);let o=ze("path","sf-mask-stroke",!0);r.appendChild(o),i.append(a,r);let s=ze("path","sf-line",!0),l=ze("g","sf-reflections",!0);return pe(l,"mask",`url(#${t}-mask)`),n.append(i,s,l),e.appendChild(n),{group:n,line:s,maskStroke:o,pulses:l,gradient:t+"-light",particles:[]}}function Ao(e){let t=ze("style");t.textContent=ko;let n=ze("ha-card"),i=ze("div","sf-canvas");pe(i,"role","group");let a=ze("svg","sf-wires",!0);pe(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o="signature-flow-"+ ++ac,s=g=>{g.key==="Tab"&&pe(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",d=g=>{let m=(g.animation?.currentTime??0)%1e3/1e3;return g.motionDirection<0?1-m:m},f=(g,m)=>{g.animation.currentTime=Math.min((g.motionDirection<0?1-m:m)*1e3,999.9999)};r.updateMotion=g=>{let m=!!(g.direction&&!g.hidden&&g.length&&g.speed),x=r.motionPreference?.matches;if(!m||x){g.particles.forEach(z=>{pe(z.flow,"display","none"),x?(z.animation?.cancel(),z.animation=null):z.animation&&z.animation.playState!=="paused"&&z.animation.pause()});return}if(!c||document.hidden){for(let{animation:z}of g.particles)z&&z.playState!=="paused"&&z.pause();return}let h=Math.min(24,Math.max(8,g.length*.6)),b=Math.min(g.demand,Math.max(1,Math.floor(g.length/(h+12)))),y=g.count!==b||g.spacedLength!==g.length,w=g.particles[0]?.animation?d(g.particles[0]):0;for(;g.particles.length<b;){let z=ze("g","sf-flow",!0),k=ze("rect","sf-reflection",!0);pe(k,"fill",`url(#${g.gradient})`),pe(k,"y",-2.7),pe(k,"height",5.4),pe(k,"rx",2.7),z.appendChild(k),z.style.setProperty("offset-path",g.motion),g.pulses.appendChild(z),g.particles.push({flow:z,reflection:k})}let _=g.direction<0?"reverse":"normal",A=g.speed/g.length;g.particles.forEach((z,k)=>{if(pe(z.flow,"display",k<b?"inline":"none"),k>=b){z.animation&&z.animation.playState!=="paused"&&z.animation.pause();return}pe(z.reflection,"width",h),pe(z.reflection,"x",2.7-h);let C=y||!z.animation?(w+k/b)%1:d(z);z.animation?(z.motionDirection!==g.direction||y)&&(z.motionDirection!==g.direction&&z.animation.effect.updateTiming({direction:_}),z.motionDirection=g.direction,f(z,C)):(z.animation=z.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:_}),z.motionDirection=g.direction,z.rate=null,f(z,C)),z.rate!==A&&(z.animation.updatePlaybackRate(A),z.rate=A),z.animation.playState==="paused"&&z.animation.play()}),g.count=b,g.spacedLength=g.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=g=>{typeof requestAnimationFrame=="function"&&((g===void 0?Nn:[g]).forEach(m=>r.fitTargets.add(m)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let m=[...r.fitTargets].filter(b=>!r.nodes[b].el.hidden),x=m.map(b=>r.nodes[b]);r.fitTargets.clear(),x.forEach(b=>{b.number.style.fontSize=""});let h=x.map(b=>{let y=b.number.getBoundingClientRect().width,w=b.value.parentElement.getBoundingClientRect().width-b.unit.getBoundingClientRect().width-2;return y>w&&w>0?parseFloat(getComputedStyle(b.value).fontSize)*w/y:null});x.forEach((b,y)=>{h[y]!==null&&(b.number.style.fontSize=h[y]+"px")}),r.updateLeftConnections(m)})))},r.updateLeftConnections=(g=[1,2,3])=>{if(!r.center)return;let m=g.filter(w=>[1,2,3].includes(w)&&!r.edges[w].hidden&&(w===2||i.classList.contains("sf-narrow")));if(!m.length)return;let{x,y:h}=r.center,b=i.getBoundingClientRect().left;m.map(w=>{let _=r.nodes[w],A=w===2?h:r.center[w],z=(_.unit.textContent?_.unit:_.number).getBoundingClientRect().right,k=Math.min(x-10,z-b+12);return[w,w===2?[[k,h],[x,h]]:[[k,A],[x,A],[x,h]]]}).forEach(([w,_])=>r.route(w,_))},r.draw=()=>{let g=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",g);let m=i.getBoundingClientRect();if(!m.width||!m.height)return;let x=m.width-(g?8:0);i.classList.toggle("sf-narrow",x<460),i.classList.toggle("sf-small",x<352);let h=C=>{let u=r.nodes[C].el.getBoundingClientRect();return{left:u.left-m.left,right:u.right-m.left,top:u.top-m.top,bottom:u.bottom-m.top,cx:(u.left+u.right)/2-m.left,cy:(u.top+u.bottom)/2-m.top}},b=h(1),y=h(3),w=h(5),_=m.width/2,A=m.height*r.middlePosition/100;r.center={x:_,y:A,1:b.cy,3:y.cy},pe(a,"viewBox","0 0 "+m.width+" "+m.height);let z=r.route=(C,u)=>{let P=r.edges[C],v=rc(u);if(P.line.getAttribute("d")===v)return;let j=P.length&&P.points?.length===u.length&&P.points.slice(1).every((I,T)=>I[0]===u[T+1][0]&&I[1]===u[T+1][1]),S=P.particles[0],M=j&&S?.animation?(1-d(S))*P.length:null;pe(P.line,"d",v),pe(P.maskStroke,"d",v);let L='path("'+v+'")';P.motion=L,P.particles.forEach(I=>I.flow.style.setProperty("offset-path",L)),P.length=P.line.getTotalLength(),P.points=u,M!==null&&P.length&&f(S,Math.max(0,Math.min(1,1-M/P.length))),r.updateMotion(P)},k=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!k&&z(1,[[_,b.bottom],[_,A]]),r.updateLeftConnections(),r.edges[5].hidden||z(5,[[_,A],[w.left,A]]),!r.edges[3].hidden&&!k&&z(3,[[_,y.top],[_,A]]);for(let C of[4,6]){if(r.edges[C].hidden)continue;let u=h(C);if(C===4){let P=r.nodes[C],v=Math.max(0,P.label.getBoundingClientRect().top-m.top-u.top),j=Math.max(P.number.getBoundingClientRect().bottom,P.unit.textContent.trim()?P.unit.getBoundingClientRect().bottom:-1/0,P.secondary.textContent.trim()?P.secondary.getBoundingClientRect().bottom:-1/0)-m.top,S=Math.max(0,u.bottom-j-v);z(C,[[u.cx,u.bottom-S],[u.cx,w.top-S]])}else z(C,[[u.cx,u.top],[u.cx,w.bottom]])}r.fitValues(),pe(r.junction,"cx",_),pe(r.junction,"cy",A)};for(let g of Nn){let m=ze("div","sf-node sf-slot-"+g),x=ze("span","sf-icon"),h=ze("ha-icon");h.setAttribute("aria-hidden","true"),x.appendChild(h),x.appendChild(ze("ha-ripple"));let b=ze("span","sf-content"),y=ze("span","sf-label"),w=ze("span","sf-value"),_=ze("span"),A=ze("span","sf-unit");w.append(_,A);let z=ze("span","sf-secondary");for(let k of[m,w,z])k.dataset.pinIndex=String(g);b.append(y,w,z),m.append(x,b),i.appendChild(m),r.nodes[g]={el:m,icon:h,label:y,value:w,number:_,unit:A,secondary:z,iconBox:x},r.edges[g]=oc(a,o+"-"+g)}return r.junction=ze("circle","sf-junction",!0),pe(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(g=>{let{intersectionRect:m}=g.at(-1),x=m.width>0&&m.height>0;c!==x&&(c=x,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(g=>g.particles.forEach(m=>m.animation?.cancel()))},r}var $i=(e,t,n)=>Math.min(n,Math.max(t,e)),Pn=new WeakMap,Eo=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function sc(e,t){if(typeof e!="string")return;if(Eo.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function So(e,t,n,i,a){let r=n[i],o=sc(r,a),s=o&&e.states?.[o],l=typeof r=="string"&&Eo.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,d,f="";if(l){let g=H(s?.state),m=g===null?null:H(g*(H(i==="primary"?t.primary_scale:1)??1));if(m!==null)d=m===g?Ae(e,o).value:je(e,m,o),f=String(c??s.attributes?.unit_of_measurement??"");else{let x=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),h=(e.locale?.language||e.language||"").startsWith("fr");d=x?i==="primary"?"—":h?"Indisponible":"Unavailable":s.state}}else{let g=t[i];d=String((g&&typeof g=="object"?g.text:g)??"").trim(),d?f=String(c??""):i==="primary"&&(d="—")}return{entity:o,state:s,direct:l,value:d,unit:f}}function lc(e,t,n,i){let a=n.direct?n.state:void 0,r=H(a?.state),o=H(e.primary_scale)??1,s=r===null?null:H(r*o*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,H(e.deadband)??0),d=e.animate===!1||s===null||Math.abs(s)<=c?0:Math.sign(s),f=(A,z)=>H(e.animation?.[A])??H(t.animation?.[A])??z,g=$i(Math.floor(f("max_arrows",5)),1,12),m=Math.max(1,f("reference",1e4)),x=l==="kW"?1e3:l==="MW"?1e6:1,h=Math.min(1,Math.abs(s??0)*x/m),b=1+(g-1)*h,y=i===void 0||Math.abs(b-i)>.6?Math.round(b):i,w=Math.max(1,f("speed",24)),_=d?Math.round(w*(1+1.6*Math.sqrt(h))):w;return{direction:d,demand:$i(y,1,g),speed:_}}function Oi(e,t,n,i,a,r){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:a[r+"tap_action"]??o,hold_action:a[r+"hold_action"]??o,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};oe(e,t,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return pe(e,"aria-disabled",!l),pe(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function Co(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:Kt(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&we(t,n,i),e.badge&&e.iconBox.append(e.badge))}function Mo(e,t,n,i=t){let a=Pn.get(e);(!a||a.host.parentNode!==e)&&(Wi(e),a=Ao(e),Pn.set(e,a));let r=a.hass,o=a.config===t&&a.original===i&&r&&r.language===n.language&&mt(r,n)&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let s=t.slots||{},l=h=>!!(s[h]&&s[h].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),f=l(3)||l(6),g=d===f?50:d?75:25,m=$i(H(t.height)??310,280,600),x=!a.drawn||g!==a.middlePosition||m!==a.height;a.middlePosition=g,a.height=m,a.host.style.setProperty("--sf-full-height",m+"px"),pe(a.host,"data-sf-rows",1+Number(d)+Number(f)),a.canvas.style.setProperty("--sf-middle-position",g+"%"),pe(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let h of Nn){let b=a.nodes[h],y=a.edges[h],w=s[h]||{},_=i.slots?.[h]||w,A=!l(h),z=A||[4,6].includes(h)&&!l(5);if((b.el.hidden!==A||y.hidden!==z)&&(x=!0),b.el.hidden=A,y.hidden=z,pe(y.group,"display",z?"none":"inline"),A){y.wasHidden=!0,a.updateMotion(y);continue}if(o&&b.sourceIds&&b.sourceIds.every((T,q)=>n.states?.[T]===b.sourceStates[q])){Co(b,n,t,b.sourceIds);continue}let k=So(n,w,_,"primary",t.entity),C=So(n,w,_,"secondary",t.entity),u=C.value+(C.unit?" "+C.unit:""),P=String(w.name??k.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+h),v=ie(w.color,"var(--secondary-text-color, #676767)"),j=w.icon||k.state?.attributes?.icon||"mdi:flash",S=lc(w,t,k,y.demand),M=y.wasHidden!==z||y.direction!==S.direction||y.speed!==S.speed||y.demand!==S.demand;Object.assign(y,S,{wasHidden:z}),b.el.style.getPropertyValue("--sf-color")!==v&&(b.el.style.setProperty("--sf-color",v),y.group.style.setProperty("--sf-color",v)),(b.number.textContent!==k.value||b.unit.textContent!==(k.unit?" "+k.unit:""))&&a.fitValues(h),h===4&&b.secondary.textContent!==u&&(x=!0),Bt(b.label,P),Bt(b.number,k.value),Bt(b.unit,k.unit?" "+k.unit:""),Bt(b.secondary,u),pe(b.secondary,"title",u),pe(b.icon,"icon",j),pe(y.group,"data-direction",S.direction),M&&a.updateMotion(y);let L=[...new Set([k.entity,C.entity].filter(Boolean))];b.sourceIds=L,b.sourceStates=L.map(T=>n.states?.[T]),Co(b,n,t,L),pe(b.el,"aria-label",[P,k.value+(k.unit?" "+k.unit:""),u].filter(Boolean).join(" · ")),pe(b.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+P),Oi(b.el,n,e.host,k.entity,w,""),Oi(b.value,n,e.host,k.entity,w,"primary_");let I=Oi(b.secondary,n,e.host,C.entity,w,"secondary_");b.secondary.classList.toggle("sf-detail",!!u&&I),u||pe(b.secondary,"tabindex",-1)}Me(a.host,n,t,ve(i)),pe(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),x&&a.draw(),a.drawn=!0}function Wi(e){Pn.get(e)?.dispose(),Pn.delete(e)}var Mt=new WeakMap,jn={action:"more-info"},Lo=Zt+ri+`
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
.color-control .graduated{padding-block-end:5px}
.graduated .hue-scale{margin:10px 0 0}
.hue-scale[data-unset] .knob{border-color:var(--secondary-text-color,#777);background:var(--surface)}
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
`;function Dt(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function Tn(e){let t=Mt.get(e);t&&(Mt.delete(e),t.delegated&&nn(e))}function cc(e,t){let n=Mt.get(e);if(n&&n.kind===t)return n;Tn(e);let i=p("style");i.textContent=Lo;let a=p("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},Mt.set(e,n),n}function dc(e,t,n){let i=ve(t);e.badge??=p("span","badge-slot",e.card);let a=we(n,t,i);e.badge.replaceChildren(...a?[a]:[]),Me(e.card,n,t,i)}function uc(e,t,n){let i=Mt.get(e);if(i?.kind!=="animation"&&(Tn(e),i={kind:"animation",delegated:!0,root:e},Mt.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,o)=>{i.animations[o]&&(a[o]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=jo(n,t)),tn(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=p("style","",e),i.style.textContent=Lo),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let o=e.querySelector('[data-pin-index="'+(r+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function No(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&!!n?.states?.[e.selection_entity]&&n.states[e.selection_entity].state===(e.name??t?.attributes?.friendly_name)&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function pc(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function Po(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function jo(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return Ne(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let o=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?o?"Éteinte":"Off":Number.isFinite(r)?Po(a)+" %":o?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?Ne(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function mc(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function To(e,t,n){let i=p("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?G("mdi:lightbulb"):null;a&&i.append(a);let r=p("span","name",i),o=t==="light"?p("span","state",i):null;return{button:i,name:r,state:o,icon:a,mode:t}}function qo(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:o}=No(n,a,i),s=n.name??a?.attributes?.friendly_name??n.entity??"";N(e.name,s),e.button.disabled=!r,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",pc(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:jn;else{e.state.hidden=n.show_state===!1,N(e.state,jo(i,n));let c=pt(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?a?.state==="on"?ie(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=ie(n.icon_color,c?"rgb("+c.join(",")+")":d),Vt(e.icon,!!c,i.themes?.darkMode),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:jn}oe(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function fc(e,t,n,i){e.card.setAttribute("role","group"),e.card.setAttribute("aria-label",n.name??Dt(i,"Scènes","Scenes"));let a=n.items??[],r=e.rows??=[];for(;r.length>a.length;)r.pop().button.remove();a.forEach((o,s)=>{let l=r[s];if(!l){l=r[s]=To(e.card,"scene",s+1),l.button.className="scene-choice";let c=p("span","swatch");c.setAttribute("aria-hidden","true"),l.button.prepend(c)}qo(l,t,{selection_entity:n.selection_entity,selection_light:n.selection_light,tap_action:n.tap_action,double_tap_action:n.double_tap_action,hold_action:n.hold_action??jn,...o},i)})}function Fo(e,t,n,i,a){let r=!1,o=!1,s,l=()=>{r&&(r=!1,o=!1,i(s))};return n.addEventListener("pointerdown",()=>{r=!0,o=!1}),n.addEventListener("pointercancel",l),n.addEventListener("blur",l),n.addEventListener("pointerup",()=>{r=!1}),n.addEventListener("input",()=>{n.disabled||(r=!0,o=!0,i(n.valueAsNumber,!0))}),n.addEventListener("change",()=>{if(r=!1,n.disabled||!o)return;o=!1;let c=e.config.entity,d=a(c,n.valueAsNumber);(!d||ke(e.hass,t,c,d,n)===!1)&&i(s)}),(c,d,f)=>{s=c,n.disabled=d,n.setAttribute("aria-label",f),d&&(r=o=!1),r||i(c)}}function Bi(e,t){return e.mode==="brightness"&&e.brightness_style==="graduated"&&e.entity?.startsWith("light.")&&ut(t)}function gc(e,t){let n=c=>`color-mix(in srgb,hsl(${c} 100% 50%) 90%,var(--ink))`,i=Ge(e.wrap,{intervals:20,markColor:c=>n(c*360)}),{input:a,scale:r}=i;r.classList.add("hue-scale"),a.dataset.pinIndex="3",i.setBounds(0,360,1);function o(c,d){r.toggleAttribute("data-unset",c==null),r.style.setProperty("--tone",n(c??0)),i.paint(c??0,c==null?Dt(e.hass,"Aucune teinte","No hue"):c+"°",d)}let s=(c,d)=>({action:"perform-action",perform_action:"light.turn_on",target:{entity_id:c},data:{hs_color:[d,100]}}),l=Fo(e,t,a,o,s);return a.addEventListener("pointerup",c=>{if(c.button!==0||a.disabled||!r.hasAttribute("data-unset"))return;let d=e.config.entity;ke(e.hass,t,d,s(d,0),a)!==!1&&o(0)}),(c,d)=>{let f=c.attributes.hs_color,m=c.state==="on"&&Number.isFinite(f?.[0])&&f[1]>0?Math.round(f[0]):null,x=m===0&&a.valueAsNumber===360?360:m;l(x,!["on","off"].includes(c.state),Dt(e.hass,"Teinte","Hue")+" · "+d)}}function hc(e,t,n,i){let a=p("div","brightness",e),r=p("div","brightness-header",a),o=p("button","preset-main",r),s=G("mdi:lightbulb");p("span","icon",o).append(s);let l=p("span","name",o),c=p("output","",o),d=p("button","switch",r);d.setAttribute("role","switch"),d.dataset.pinIndex="2",a.classList.toggle("graduated",n);let f=n?Ge(a,{intervals:20,majorEvery:5,labels:!0}):null,g=f?.input??p("input","solid",a);g.type="range",g.min="0",g.max="100",g.step="1",g.dataset.pinIndex="1";function m(h,b=!1){let y=h==null?"—":h+" %";f?f.paint(h??0,y,b):(b||(g.value=String(h??0)),g.style.setProperty("--brightness",g.value+"%"),g.setAttribute("aria-valuetext",y)),N(c,y)}let x={wrap:a,button:o,name:l,icon:s,power:d};return x.updateLevel=Fo(x,t,g,m,mc),i&&(x.updateHue=gc(x,t)),d.addEventListener("click",()=>{let h=x.config.entity,b=x.hass.states[h]?.state==="on";ke(x.hass,t,h,{action:"perform-action",perform_action:b?"light.turn_off":"light.turn_on",target:{entity_id:h}},d)}),x}function bc(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=Po(a),{available:o}=No(n,a,i),s=a?.attributes?.supported_color_modes,l=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(d=>d==="onoff"||d==="unknown");e.wrap.style.setProperty("--accent",ie(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let c=n.name??a?.attributes?.friendly_name??n.entity??"";N(e.name,c),e.power.hidden=n.show_power_switch!==!0,e.power.hidden||(e.power.disabled=!n.entity?.startsWith("light.")||!["on","off"].includes(a?.state),e.power.setAttribute("aria-checked",String(a?.state==="on")),e.power.setAttribute("aria-label",Dt(i,"Marche/arrêt","Power")+" · "+(a?.attributes?.friendly_name||c))),e.updateLevel(r,l,Dt(i,"Luminosité","Brightness")+" · "+c),e.updateHue?.(a,c),oe(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??jn})}function Io(e,t,n){let i=t.mode||"light";if(i==="animation"){uc(e,t,n);return}let a=i==="brightness"&&t.brightness_style==="graduated",r=Bi(t,n.states?.[t.entity]),o=cc(e,"hue-"+i+(a?" graduated-control":"")+(r?" color-control":"")),s=e.host;i==="brightness"?(o.control??=hc(o.card,s,a,r),bc(o.control,s,t,n)):i==="scene_grid"?fc(o,s,t,n):(o.tile??=To(o.card,i==="scene"?"scene":"light"),qo(o.tile,s,t,n)),dc(o,t,n)}var qn=new WeakMap,Oo=new WeakMap,$o=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function Di(e){return Array.isArray(e)?e.map(Di):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,Di(e[t])])):e}function xc(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!$o(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:o,users:s,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(Di(c));i.has(d)||i.set(d,c)}return i}function Ri(e,t){let n=qn.get(e);n&&(qn.delete(e),n.session?.remove(n,t))}function Wo(e){Ri(e,!1)}function Bo(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!o||!$o(i.users,a)){Ri(e,!0);return}let s=qn.get(e);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.options===i){s.config=t,s.hass=n;return}let l=xc(i,a,r),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.signature===c){Object.assign(s,{config:t,options:i,hass:n});return}Ri(e,!0);let d={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:o,signature:c};if(qn.set(e,d),!l.size)return;let f=Oo.get(o);f||Oo.set(o,f=new Map);let g=JSON.stringify([a,c]),m=f.get(g);if(!m){let x=e.ownerDocument?.defaultView||window;m=Ta(o,a,[...l.values()],x,()=>{f.get(g)===m&&f.delete(g)}),f.set(g,m)}d.session=m,m.add(d),m.start(d)}var yc={compact:tn,square:Sr,thermostat:La,cover:Xa,humidifier:tr,printer:fr,gauge:vr,details:kr,activities:qr,room:fo,panel:go,header:Xr,navigation:Yr,weather:xo,wind_rose:_o,flow:Mo,hue:Io,schedule:Ua},vc={compact:nn,thermostat:Na,cover:Ya,humidifier:nr,printer:gr,activities:Tr,room:An,panel:An,header:_n,navigation:_n,weather:bo,wind_rose:wo,flow:Wi,hue:Tn,schedule:Ja},wc=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function _c(e,t){let n=["header","navigation"].includes(t)?Mi(e):void 0,i=new Set([...ve(e),...Ht(e,n)]),a=new Set,r=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(r=!0),s.condition==="screen"&&typeof s.media_query=="string"&&a.add(s.media_query);for(let[l,c]of Object.entries(s))["pin","reactions"].includes(l)||(wc(c)?i.add(c):typeof c=="object"&&o(c))}}return o(e),{ids:[...i],queries:a,location:r}}var Vi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static async getConfigElement(){return await import("./ha-signature-editor.js?v=f9afff1d31a21be9"),document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return Yi(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;Zi(t,n),t=Xi(t,n),this._stop(),this._config=t,this._styles=[],this._fields=Br(t,this._styles),this._watch=_c(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;if(t==="compact"&&this._config?.compact_mode==="metrics")return 2;if(t==="humidifier")return this._config?.light_entity?4:2;if(t==="hue"&&this._config?.mode==="scene_grid")return Math.max(1,Math.ceil((this._config.items?.length??0)/2));if(t==="hue"&&this._config?.mode==="brightness")return Bi(this._config,this._hass?.states?.[this._config.entity])?3:2;if(t==="printer"){let n=this._config??{},{pause:i,resume:a,stop:r}=Ot(this._hass?.entities,n.entity);return 1+(n.camera_entity?4:0)+(n.progress_entity||n.remaining_time_entity||n.end_time_entity||n.layer_entity||n.total_layers_entity||n.stage_entity||n.filament_weight_entity?1:0)+(n.nozzle_entity||n.bed_entity||n.chamber_entity?2:0)+(n.variant==="combined"?4*Math.ceil((n.ams_tray_entities?.length??0)/4):Math.ceil((n.ams_tray_entities?.length??0)/2))+(n.pause_action||n.resume_action||n.stop_action||!n.camera_entity&&n.light_entity||i||a||r?1:0)+(n.sections?.length??0)}return t==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):t==="gauge"?4+(this._config?.sections?.length??0):t==="schedule"?9:t==="details"?1+(this._config?.sections?.length??0):t==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return Qi(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Wo(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],vc[this.constructor.kind]?.(this.shadowRoot),ui(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){this._stop(),this._connection=t.connection,this._templates=Dr(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()},t.entities),this._templateChanged=!0;let s=()=>{this._dirty=!0,this._schedule()};this._listeners.push(oa(this._config,t.connection,s));for(let l of this._watch.queries){let c=matchMedia(l);c.addEventListener("change",s),this._listeners.push(()=>c.removeEventListener("change",s))}}if(!r&&i?.entities!==t.entities&&this._templates.refreshPrecision?.(t.entities),$a(this,this._config,t),Bo(this,this._config,t),!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&mt(i,t)&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(s=>t.states[s]===i.states[s])&&(n!=="printer"||Object.values(Ot(t.entities,this._renderConfig?.entity)).every(s=>t.states[s]===i.states[s])))return;let o=Ir(this._styles,t);(this._templateChanged||o)&&(this._templateChanged=!1,this._renderConfig=this._fields.length||this._styles.length?structuredClone(this._templates.config):this._config,Or(this._renderConfig,this._styles),this._fields.length&&Un(this._config,this._renderConfig)),this._last=t,yc[n](this.shadowRoot,this._renderConfig,t,this._config)}},Do=window.customCards??=[],Ro=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries($n)){let r=Wn(e);customElements.get(r)||customElements.define(r,class extends Vi{static kind=e}),Do.some(o=>o.type===r)||Do.push({type:r,get name(){return"Signature "+(Ro()?t:n)},get description(){return Ro()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
