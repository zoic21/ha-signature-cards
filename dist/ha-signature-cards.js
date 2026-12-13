/*! Signature Cards v6.33.0 | GPL-3.0-only */
var Io={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},Ft=new Map;function Se(e,t,n=0){let i=e.locale?.number_format,a=i==="system"?void 0:Io[i]??e.locale?.language??e.language,r=i!=="none",s=[a,r,n,t].join("|"),o=Ft.get(s);return o||(o=new Intl.NumberFormat(a,{minimumFractionDigits:n,maximumFractionDigits:t,useGrouping:r,signDisplay:"negative"}),Ft.size>=48&&Ft.clear(),Ft.set(s,o)),o}function Mn(e,t){let n=e.states?.[t]?.attributes,i=e.entities?.[t]?.display_precision??n?.display_precision??n?.suggested_display_precision;return Number.isInteger(i)&&i>=0&&i<=20?i:void 0}function Ee(e,t,n,i){let a=Mn(e,n);if(a!=null)return Se(e,a,a).format(t);let r=Math.min(20,String(t).split(/[eE]/)[0].split(".")[1]?.length??0);return Se(e,i??20,i==null?r:0).format(t)}var Di={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function te(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Di,i)?`var(--${i}-color, ${Di[i]})`:globalThis.CSS?.supports("color",n)?n:t}function H(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Ri(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}var Bi=new WeakMap;function Fo(e){let t=Bi.get(e);if(t&&t.source.length===e.length&&t.source.every((a,r)=>a.value===e[r]?.value&&a.color===e[r]?.color))return t.stops;let n=[],i=[];for(let a of e){let r=a?.value,s=a?.color;n.push({value:r,color:s});let o=H(r),l=Ri(s);o!==null&&l&&i.push({at:o,rgb:l})}return i.sort((a,r)=>a.at-r.at),Bi.set(e,{source:n,stops:i}),i}function Oo(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=Fo(e.values);if(!n.length)return null;let i=H(t);if(i===null)return"var(--secondary-text-color, #888)";let a=s=>`rgb(${s.join(", ")})`,r=n[0];for(let s=1;s<n.length;s++){let o=n[s];if(i<=o.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let l=(i-r.at)/(o.at-r.at);return a(r.rgb.map((c,d)=>Math.round(c+l*(o.rgb[d]-c))))}r=o}return a(r.rgb)}function Vi(e,t){let n=t==="compact"||t==="hue"&&e.mode==="animation",i=e.icon_opacity_unavailable,a=i===.4||i==="0.4",r=n&&e.value_style==="button"&&e.value_background===!1,s=n&&e.secondary_swatch_attribute==="color"&&e.secondary_swatch_empty_attribute==="empty";if(!a&&!r&&!s&&!(n&&Object.hasOwn(e,"icon_rgb_outline")))return e;let o={...e};return a&&(o.dim_unavailable_icon??=!0,delete o.icon_opacity_unavailable),r&&(o.value_style="button_flat",delete o.value_background),s&&(o.show_spool_color??=!0,delete o.secondary_swatch_attribute,delete o.secondary_swatch_empty_attribute),n&&delete o.icon_rgb_outline,o}function Oe(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,o=n.states?.[r?.entity||i]?.state,l=Oo(r,o),c=te(t.color),d=l||te(t.background||t.color);e.style.color=l||te(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let f=!a||["unknown","unavailable"].includes(a.state),g=H(t.icon_opacity);i&&f&&(t.dim_unavailable_icon===!0?g=.4:t.dim_unavailable_icon==null&&(g=H(t.icon_opacity_unavailable)??g)),e.style.opacity=g===null?"":String(Math.max(0,Math.min(1,g)))}function Ot(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function st(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||Ot(e))?n:void 0}function Ln(e,t){let n=r=>r.reduce((s,o,l)=>{let c=o/255,d=c<=.04045?c/12.92:((c+.055)/1.055)**2.4;return s+d*[.2126,.7152,.0722][l]},0),i=n(e);return(t==null?[255,28]:[t?28:255]).some(r=>{let s=n(e.map(o=>o*.16+r*.84));return(Math.max(i,s)+.05)/(Math.min(i,s)+.05)<3.05})}function qt(e,t,n,i){let a=t&&Ri(e.style.color),r=!!(a&&Ln(a,n)),s=te(i,r?"var(--secondary-text-color,#5f6368)":"");e.style.stroke=s,e.style.strokeWidth=s?"1.5px":"",e.style.paintOrder=s?"stroke fill":"",e.toggleAttribute("data-low-contrast",r)}var Pn={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],schedule:["Planning","Schedule","Semaine de chauffage et détail des créneaux par jour.","Weekly heating schedule with daily time slots."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],printer:["Imprimante 3D","3D Printer","Caméra, progression, températures et filaments AMS.","Camera, progress, temperatures, and AMS filaments."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},jn=e=>"signature-"+e.replaceAll("_","-"),qo=new Map(Object.keys(Pn).map(e=>["custom:"+jn(e),e])),Ue=e=>qo.get(e?.type),Nn={thermostat:"climate",schedule:"schedule",cover:"cover",humidifier:"humidifier",printer:"sensor"},Te=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),Qe={temperature_entity:"room-temperature",humidity_entity:"room-humidity"};function Hi(e,t){if(e=Vi(e,t),t!=="room"||!Object.keys(Qe).some(i=>Object.hasOwn(e,i)))return e;let n={...e,sub_buttons:[...e.sub_buttons??[]]};for(let[i,a]of Object.entries(Qe))Te(e[i])&&!n.sub_buttons.some(r=>String(r?.css_class??"").split(/\s+/).includes(a))&&n.sub_buttons.push({entity:e[i],css_class:a}),delete n[i];return n}function Ki(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(Te),s=c=>r.find(d=>d.startsWith(c+".")),o=c=>r.find(d=>a[d]?.attributes?.device_class===c),l=c=>c?{entity:c}:{};if(e==="printer")return l(r.find(c=>c.startsWith("sensor.")&&/_print_status$/.test(c)));if(Nn[e])return l(s(Nn[e]));switch(e){case"compact":return l(n.find(Te)??s("sensor")??r[0]);case"gauge":return l(r.find(c=>{let d=a[c]?.state;return typeof d=="string"&&d.trim()&&Number.isFinite(Number(d))})??s("sensor")??r[0]);case"details":{let c=s("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(s("sensor")??r[0]);case"room":{let c=[];for(let d of["temperature","humidity"]){let f=o(d);f&&c.push({entity:f,css_class:Qe[d+"_entity"]})}return{sub_buttons:c}}case"activities":{let c=s("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(s("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=o("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(s("light"))}}function $o(e){return e?.entity?Te(e.entity):!!(e?.name&&e.tap_action)}function Ui(e,t=Ue(e)){let n=Ue(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!Te(e.entity))throw Error("Signature Cards: invalid entity.");let i=Nn[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="humidifier"&&e.light_entity&&(!Te(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(n==="printer"){for(let[a,r]of[["camera_entity",/^(camera|image)\.[a-z0-9_]+$/],["light_entity",/^light\.[a-z0-9_]+$/]])if(e[a]&&!r.test(e[a]))throw Error(`Signature Cards: invalid printer ${a}.`);if(e.ams_tray_entities!=null&&(!Array.isArray(e.ams_tray_entities)||!e.ams_tray_entities.every(Te)))throw Error("Signature Cards: AMS trays must be a list of entities.")}if(["thermostat","cover"].includes(n)&&e.automation_entity&&!Te(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(n==="schedule"&&e.climate_entity&&(!Te(e.climate_entity)||!e.climate_entity.startsWith("climate.")))throw Error("Signature Cards: optional climate entity expected.");if(n==="thermostat"){if(e.schedule_entity&&(!Te(e.schedule_entity)||!e.schedule_entity.startsWith("schedule.")))throw Error("Signature Cards: optional schedule entity expected.");if(e.mode_entity&&!Te(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.climate_controls!=null&&typeof e.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:s,badge:o}=e;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(s!=null&&(!Array.isArray(s)||s.length>3||s.some(l=>!Te(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(o?.entity&&!Te(o.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details","printer"].includes(n)&&e.sections!=null&&(!Array.isArray(e.sections)||e.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!$o(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(e.range){let{entity:a,min:r,max:s,step:o=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,s,o].every(Number.isFinite)||o<=0||r>=s||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((s-r)/o)))throw Error("Signature Cards: invalid range control.")}if(n==="hue"&&e.mode==="scene_grid"&&e.items!=null&&(!Array.isArray(e.items)||e.items.some(a=>!/^scene\.[a-z0-9_]+$/.test(a?.entity))))throw Error("Signature Cards: each Hue grid item needs a scene entity.");if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!Te(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function Ji(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details","printer"].includes(e)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:e==="panel"&&t.variant==="room_header"&&!t.entity?.startsWith("media_player.")?{columns:"full",rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.compact_mode==="metrics"||t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var Wo=/^[a-z0-9_]+\.[a-z0-9_]+$/,Do=/^(entity|entity_id|entities|entity_ids|primary|secondary|value_secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Bo={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},Ro={active:"mdi:exclamation",pending:"mdi:clock-outline"},Vo={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},Fn="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",On=new WeakMap,Gi=new WeakMap,Tn=new WeakMap;function $n(e){return typeof e=="string"&&Wo.test(e)}function he(e){if(!e||typeof e!="object")return[];let t=On.get(e);if(t)return t;let n=new Set;function i(r){$n(r)&&n.add(r)}function a(r,s){if(typeof r=="string"){if(Do.test(s)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let o of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(o[1]);for(let o of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(o[1])}}else if(Array.isArray(r))for(let o of r)a(o,s);else if(r&&typeof r=="object")for(let[o,l]of Object.entries(r))if(o==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(o)||a(l,o)}return i(e.entity),a(e,""),t=Object.freeze([...n]),On.set(e,t),t}function qn(e,t){let n=e?.sensors?.[t];return $n(n)?n:Bo[t]}function zt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function $t(e,t){let n=e?.alert_manager,i=Ue(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(o=>zt(n,o?.alert_manager)):[];(!a||i==="header")&&r.push(n);let s=new Set;for(let o of r)o!==!1&&(s.add(qn(o,"active")),s.add(qn(o,"pending")));return[...s]}var Xi={records:new Map,truncated:!1};function Ho(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),Xi;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),Xi;let s=i.attributes?.alerts_revision;if(s!=null&&a?.revision===s&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let o=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let f of l){if(typeof f?.id!="string"||!$n(f.entity_id))continue;let[g,p]=f.id.split(":");if(!g||!p)continue;let x=g==="rule"?null:g,b={id:f.id,pack:x,rule:x?null:p},h=o.get(f.entity_id);h?h.push(b):o.set(f.entity_id,[b])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:o,truncated:c};return e.set(n,{source:i,revision:s,count:r,index:d}),d}function In(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function Ko(e,t,n,i){let a=In(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let l of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(l.pack??l.rule))continue;let c,d;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(a?.packs||{},l.pack))continue;c=In(n?.packs,l.pack),d=In(a?.packs,l.pack)}let f=[d,a,c,n];i==="pending"&&f.find(g=>g?.ignore_pending!=null)?.ignore_pending===!0||(!r||l.id<r.record.id)&&(r={record:l,policies:f})}if(!r)return null;let s=Vo[i],o=Ro[i];for(let l of r.policies.reverse()){s=te(l?.colors?.[i],s);let c=l?.icons?.[i];typeof c=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(c)&&(o=c)}return{id:r.record.id,entity:t,state:i,icon:o,color:s}}function Wt(e,t,n=he(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=Gi.get(a);r||Gi.set(a,r=new Map);let s=!1;for(let o of["active","pending"]){let l=Ho(r,e,qn(i,o));s||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let f=Ko(d,c,i,o);if(f)return{...f,truncated:s}}}return null}function be(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Wt(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",s=document.createElement("span");s.className="signature-alert-badge",s.setAttribute("data-am-state",i.state),s.setAttribute("role","img"),s.setAttribute("aria-label",r),s.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,s.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",s.style.background=`var(--signature-alert-badge-background, ${Fn})`,s.style.boxShadow=`0 0 0 2px ${Fn}`,s.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let o=document.createElement("ha-icon");return o.setAttribute("icon",i.icon),o.setAttribute("aria-hidden","true"),o.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",s.append(o),s}function ze(e,t,n,i){let a=n?.alert_manager?.color_card===!0?Wt(t,n,i):null,r=Tn.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),Tn.delete(e);return}let s=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${Fn})`,Tn.set(e,{original:s,applied:e.style.backgroundColor})}function Wn(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(On.set(t,Object.freeze([...new Set([...he(e),...he(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>Wn(n,t.items?.[i])))}function Ae(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function X(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function et(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function Yi(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return X(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}var Zi=new WeakMap;function Pe(e,t,n,i){let a=t.states?.[n],r=i.illustration||i.image,s=Zi.get(e),o=[n,i.icon,!!a,a?.attributes?.icon,a?.attributes?.entity_picture,t.themes?.darkMode,typeof r=="object"?JSON.stringify(r):r];if(!s||o.some((c,d)=>c!==s.key[d])){let c=Uo(t,n,i);return s?s.element.replaceWith(c):e.append(c),Zi.set(e,{key:o,element:c}),c}let{element:l}=s;return l.localName==="ha-state-icon"&&(l.hass=t,l.stateObj=a),l}function Uo(e,t,n){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,s=r==null?null:r?a.image_dark:a.image_light,o=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&et(o),c=l||et(s)||et(a.image)||!i&&!n.icon&&et(o);if(!c)return Yi(e,t,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),f=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),g=r?a.index_dark??a.index:a.index,p=Number(g??0),x=!l&&(d>1||f>1);if(x&&(!Number.isInteger(p)||p<0||p>=f*d||g==="")){let y=document.createElement("span");return y.dataset.artwork="empty",y.setAttribute("aria-hidden","true"),y}let b=document.createElement("img");b.alt="",b.draggable=!1,b.decoding="async";let h=document.createElement("span");if(h.dataset.artwork=x?"atlas":"image",h.setAttribute("aria-hidden","true"),h.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",b.addEventListener("error",()=>h.replaceChildren(Yi(e,t,n)),{once:!0}),x){let y=(w,S)=>S===1?0:Math.max(-50,Math.min(50,Number(w)||0));b.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(b.style,{width:d*100+"%",height:f*100+"%",left:-(p%d*100+y(a.offset_x,d))+"%",top:-(Math.floor(p/d)*100+y(r?a.offset_y_dark??a.offset_y:a.offset_y,f))+"%"})}else b.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return b.src=c,h.append(b),h}function xe(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Dn=new WeakMap;function ae(e,t,n,i,a={}){let r=Dn.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let s={hass:t,host:n,entityId:i,config:a};Dn.set(e,s);let o,l,c,d=!1,f=!1,g=h=>{let y=s.config[h+"_action"];return y&&y!=="none"&&y.action!=="none"},p=h=>{e.isConnected&&!e.disabled&&xe(s.hass,s.host,s.entityId,s.config[h+"_action"],e)},x=h=>{for(let y of h.composedPath()){if(y===e)break;if(y?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Dn.has(y))return!0}return!1},b=()=>{clearTimeout(o),c=null};e.addEventListener("pointerdown",h=>{x(h)||h.button!==0||h.isPrimary===!1||(b(),f=d=!1,c=[h.clientX,h.clientY],g("hold")&&(o=setTimeout(()=>{clearTimeout(l),l=null,d=!0,p("hold")},500)))}),e.addEventListener("pointermove",h=>{c&&Math.hypot(h.clientX-c[0],h.clientY-c[1])>8&&(f=!0,b())});for(let h of["pointercancel","pointerleave"])e.addEventListener(h,()=>{c&&(f=!0),b()});e.addEventListener("pointerup",b),e.addEventListener("contextmenu",h=>{!x(h)&&g("hold")&&h.preventDefault()}),e.addEventListener("click",h=>{if(!x(h)){if(h.stopPropagation(),d||f){d=f=!1;return}if(!g("double_tap")||h.detail===0){p("tap");return}l!=null?(clearTimeout(l),l=null,p("double_tap")):l=setTimeout(()=>{l=null,p("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",h=>{!x(h)&&!h.repeat&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),h.stopPropagation(),p("tap"))}))}var Jo=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function lt(e,t){return e.formatEntityStateToParts===t.formatEntityStateToParts&&e.formatEntityState===t.formatEntityState&&e.formatEntityAttributeValueToParts===t.formatEntityAttributeValueToParts&&e.formatEntityAttributeValue===t.formatEntityAttributeValue}function we(e,t,n){let i=e.states?.[t],a=n?i?.attributes?.[n]:i?.state,s=H(a)!==null;if(s){let f=n?e.formatEntityAttributeValueToParts?.(i,n):e.formatEntityStateToParts?.(i);if(f){let g=f.map(b=>b.value).join(""),p=f.find(b=>b.type==="unit")?.value??"",x=p?f.filter(b=>b.type!=="unit").map(b=>b.value).join("").trim():g;return{text:g,value:x,unit:p,numeric:s}}}let o=s&&!n?String(i?.attributes?.unit_of_measurement??""):"";if(s&&!(n?e.formatEntityAttributeValue:e.formatEntityState)){let f=Ee(e,a,n?void 0:t);return{value:f,unit:o,text:o?`${f} ${o}`:f,numeric:s}}let l=String(Ae(e,t,n)??"—"),c=o&&l.endsWith(o)?l.slice(0,-o.length).trimEnd():l,d=o&&!l.endsWith(o)?`${l} ${o}`:l;return{value:c,unit:o,text:d,numeric:s}}function Je(e,t,n){let i=we(e,t,n.attribute);return n.numeric_only&&!i.numeric?"—":i.text}function Be(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return Jo.test(r)?{text:we(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?we(e,i).text:String(t.text),entity:i}}function Go(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function Bn(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var Xo=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function Qi(e){return typeof e?.condition=="string"&&(!Xo.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function ea(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:d,...f}=e;return d.length&&(f.weekday=d),f}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,s=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=d=>({...r,entity_id:d,value_template:l});return Array.isArray(s)?{condition:"or",conditions:s.map(c)}:c(s)}function Yo(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function Zo(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function Rn(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(Qi(t))return i?i(t):Qo(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let s=t.conditions.filter(l=>l?.enabled!==!1).map(l=>Rn(e,l,n,i));if(a==="and")return Yo(s);let o=Zo(s);return a==="not"&&o!==void 0?!o:o}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let s=e.user?.id,o=s&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===s);return!!o&&Array.isArray(t.locations)&&t.locations.includes(o.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let s=e.states?.[r],o=s&&t.attribute?s.attributes?.[t.attribute]:s?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=Go(e,t.state??t.state_not).some(c=>o!=null&&c!=null&&String(o)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let s=t.below==null?1/0:Bn(e,t.below),o=t.above==null?-1/0:Bn(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],d=Bn(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(d)&&d>o&&d<s})}}function qe(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>Rn(e,a,n,i)===!0):typeof t=="object"&&Rn(e,t,n,i)===!0}var Vn=new WeakMap;function Qo(e,t,n){return Vn.get(e)?.get(JSON.stringify(ea(t,n)))?.result}function ta(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=Vn.get(t);i||Vn.set(t,i=new Map);let a=new Set;function r(o,l){if(!o||typeof o!="object"||o.enabled===!1)return;if(Array.isArray(o)){o.forEach(g=>r(g,l));return}if(!Qi(o)){r(o.conditions,l);return}let c=ea(o,l),d=JSON.stringify(c);if(a.has(d))return;a.add(d);let f=i.get(d);f||(f={listeners:new Set},i.set(d,f),f.subscription=Promise.resolve().then(()=>t.subscribeMessage(g=>{let p=typeof g.result=="boolean"?g.result:void 0;if(f.result!==p){f.result=p;for(let x of f.listeners)x()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),f.listeners.add(n)}function s(o,l){if(!o||typeof o!="object")return;if(Array.isArray(o)){o.forEach(d=>s(d,l));return}let c=o.entity||l;r(o.visibility,c)}for(let o of["sub_buttons","information","items"])s(e[o],e.entity);return()=>{for(let o of a){let l=i.get(o);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(o),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function m(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function N(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function tt(e,t,n,i=/\*\*([^*\n]+)\*\*/g){let a=String(t??"");if(!(e._secondaryText===a&&e._secondaryBold===n)){if(e._secondaryText=a,e._secondaryBold=n,!n||!a.includes("**")){e.textContent=a;return}e.replaceChildren(...a.split(i).map((r,s)=>{if(s%2===0)return document.createTextNode(r);let o=m("strong");return o.textContent=r,o}))}}function nt(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var ct=`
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
`,es=e=>e;function ts(e,t=m("button","select-face")){let n=!t.firstChild,i=n?m("span","selector-icon",t):null,a=n?m("span","caption",t):null,r=X("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let s=m("div","sub selector"),o=m("ha-dropdown","selector-dropdown",s);o.setAttribute("placement","bottom-end"),o.append(t);let l=m("select","selector-fallback",s),c=[],d,f,g,p=[],x;function b(y,w){l.disabled||y===g||!c.includes(y)||e(y,w)}o.addEventListener("wa-select",y=>b(y.detail?.item?.value,t)),l.addEventListener("change",()=>{let y=l.value;l.value=g,b(y,l)});function h({values:y,value:w,label:S,caption:C,glyph:z,disabled:A=!1,optionLabel:E=es}){c=y;let u=JSON.stringify(c);if(u!==d||E!==f){for(let P of p)P.remove();p=c.map(P=>{let v=m("ha-dropdown-item");return v.setAttribute("value",P),N(v,E(P)),v}),o.append(...p),l.replaceChildren(...c.map(P=>new Option(E(P),P))),d=u,f=E}g=w,l.value=g;for(let P of p)P.toggleAttribute("selected",P.getAttribute("value")===g);l.disabled=t.disabled=A||!c.length,l.disabled&&o.open&&(o.open=!1),l.setAttribute("aria-label",S),t.setAttribute("aria-label",S),t.title=S,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(N(a,C),z!==x&&(i.replaceChildren(...z?[X(z)]:[]),x=z),i.hidden=!z)}return{el:s,face:t,chevron:r,select:l,update:h}}function Ge(e,t,n){let i,a=ts((r,s)=>{let{hass:o,id:l,domain:c,media:d}=i;xe(o,e,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:r}:{option:r}},s)},t);return{...a,update(r,s,o,l=!1,c={}){let d=s?.split(".")[0],f=d==="media_player",g=r.states?.[s],p=g?.attributes?.[f?"source_list":"options"],x=Array.isArray(p)?p:[],b=(f?g?.attributes?.source:g?.state)??"",h=o||g?.attributes?.friendly_name||s||"—",y=n?x.includes(b)?n(b):"—":f?b:g&&Ae(r,s);i={hass:r,id:s,domain:d,media:f},a.update({values:x,value:b,label:h,optionLabel:n,caption:c.show_state===!1?c.name:y||c.name||h,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(g?.state)})}}}function Ct(e){return e==="playing"||e==="buffering"}function Dt(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),s=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(s),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||s<i)}}function Ve(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var St=new Map,At=new Set,it,Hn;function Kn(){At.size&&!document.hidden?Hn??=setInterval(ia,1e3):(clearInterval(Hn),Hn=void 0)}function ia(){if(!document.hidden)for(let e of At)St.get(e)?.()}function na(){ia(),Kn()}function Bt(e,t){return it||(it=new IntersectionObserver((n,i)=>{if(i===it){for(let{target:a,isIntersecting:r,intersectionRect:s}of n){let o=St.get(a);o&&(r&&s.width>0&&s.height>0?(At.add(a),document.hidden||o()):At.delete(a))}Kn()}},{threshold:Number.EPSILON}),document.addEventListener("visibilitychange",na)),St.set(e,t),it.observe(e),()=>{St.delete(e),At.delete(e),it.unobserve(e),St.size||(it.disconnect(),it=void 0,document.removeEventListener("visibilitychange",na)),Kn()}}var ns=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),is={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Rt(e){let t=e.entity?.split(".")[0],n=is[t]||(ns.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function Jn(e,t="°C"){if(!Vt(e))return null;let n=e.attributes;return Xn(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function as(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?Jn(e,n):Xn(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function Gn(e){let t=e?.attributes||{};return Xn(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function Xn(e,t,n,i,a){let[r,s,o,l]=[t,n,i,a].map(H);if([r,s,o,l].includes(null)||l<=0||s>o||["unavailable","unknown"].includes(e?.state))return null;let c=d=>Math.min(o,Math.max(s,Number((r+d*l).toFixed(10))));return{value:r,min:s,max:o,step:l,down:c(-1),up:c(1)}}function Vt(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function Et(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function dt(e,t){e.setAttribute("aria-label",t),e.title=t}function Un(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Re(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Ht(e,t,n){let i=t.entity,a=i?.split(".")[0],r=Rt(t),s=[],o,l,c,d,f,g=()=>xe(o,n,i,{action:"more-info"}),p=(h,y={})=>xe(o,n,i,{action:"perform-action",perform_action:`${a}.${h}`,target:{entity_id:i},data:y}),x=(h,y=t)=>{t=y,o=h,l=o.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let w of s)w();e.hidden=![...e.children].some(w=>!w.hidden)};function b(h,y,w,S,C,z){let A=Un(e);return A.append(X(h)),A.addEventListener("click",S),s.push(()=>{dt(A,Et(o,y,w)),A.hidden=z?!z():!1,A.disabled=c||(C?!C():!1)}),A}if(r==="toggle"){let h=Un(e,"switch");h.setAttribute("role","switch"),h.addEventListener("click",()=>xe(o,n,i,{action:"toggle"})),s.push(()=>{dt(h,l?.attributes?.friendly_name||t.name||i),h.setAttribute("aria-checked",String(l?.state==="on")),h.disabled=c})}else if(["number","climate","humidity"].includes(r)){let C=function(E){if(d||!f||f[E]===f.value)return;d={before:f.value,timer:setTimeout(()=>{d=void 0,x(o)},5e3)};let u=f[E];x(o),p(`set_${w}`,{[w]:u})},h=r==="climate",y=r==="humidity",w=h?"temperature":y?"humidity":"value",S=()=>y?"%":h?o.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;s.push(()=>{f=y?Gn(l):as(l,h,S()),d&&d.before!==f?.value&&(clearTimeout(d.timer),d=void 0)});let z=()=>y?l?.attributes?.humidity!=null:!h||Vt(l);b("mdi:minus","Diminuer","Decrease",()=>C("down"),()=>f&&f.down!==f.value&&!d,z);let A=Un(e);A.addEventListener("click",g),s.push(()=>{A.hidden=!z();let E=f?.value;A.textContent=E==null?"—":!h&&!y?Ee(o,l.state,i)+(S()?" "+S():""):`${Se(o,10).format(E)}${S()?` ${S()}`:""}`,dt(A,`${Et(o,"Détails","Details")} · ${A.textContent}`)}),b("mdi:plus","Augmenter","Increase",()=>C("up"),()=>f&&f.up!==f.value&&!d,z)}else if(r==="cover"){let y=function(w){if(l?.attributes?.assumed_state)return!0;let S=H(l?.attributes?.current_position);return w?l?.state!=="opening"&&(S===null?l?.state!=="open":S<100):l?.state!=="closing"&&(S===null?l?.state!=="closed":S>0)},h=w=>Re(l,w);b("mdi:chevron-up","Ouvrir","Open",()=>p("open_cover"),()=>y(!0),()=>h(1)),b("mdi:stop","Arrêter","Stop",()=>p("stop_cover"),null,()=>h(8)),b("mdi:chevron-down","Fermer","Close",()=>p("close_cover"),()=>y(!1),()=>h(2))}else if(r==="media"){let h=()=>Ct(l?.state),y=()=>["off","standby"].includes(l?.state),w=()=>y()?"turn_on":"turn_off";b("mdi:power","Marche / arrêt","Power",()=>p(w()),null,()=>!t.hide?.power_button&&Re(l,y()?128:256)),b("mdi:skip-previous","Précédent","Previous",()=>p("media_previous_track"),()=>!y(),()=>!t.hide?.previous_button&&Re(l,16)),b("mdi:skip-next","Suivant","Next",()=>p("media_next_track"),()=>!y(),()=>!t.hide?.next_button&&Re(l,32));let S=()=>h()?Re(l,1)?"media_pause":"media_stop":"media_play",C=b("mdi:play","Lecture","Play",()=>p(S()),()=>!y(),()=>!t.hide?.play_pause_button&&Re(l,h()?4097:16384));s.push(()=>{let u=S(),P={media_pause:"pause",media_stop:"stop",media_play:"play"}[u];C.firstChild.icon=`mdi:${P}`;let v=u==="media_stop"?Et(o,"Arrêter","Stop"):h()?"Pause":Et(o,"Lecture","Play");dt(C,v)});let z=b("mdi:volume-high","Couper le son","Mute",()=>p("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!y(),()=>!t.hide?.volume_button&&Re(l,8));s.push(()=>{let u=l?.attributes?.is_volume_muted===!0;z.firstChild.icon=u?"mdi:volume-off":"mdi:volume-high",z.setAttribute("aria-pressed",String(u)),u&&dt(z,Et(o,"Rétablir le son","Unmute"))});let A=()=>!t.hide?.volume_button&&Re(l,1024)&&!Re(l,4);b("mdi:volume-minus","Baisser le volume","Volume down",()=>p("volume_down"),()=>!y(),A),b("mdi:volume-plus","Monter le volume","Volume up",()=>p("volume_up"),()=>!y(),A);let E=document.createElement("input");E.type="range",E.min="0",E.max="100",E.step="1",e.append(E),E.addEventListener("change",()=>{p("volume_set",{volume_level:Number(E.value)/100})===!1&&(E.value=String(Math.round((H(l?.attributes.volume_level)??0)*100)))}),s.push(()=>{let u=H(l?.attributes?.volume_level);E.hidden=t.hide?.volume_button===!0||!Re(l,4),E.disabled=c||y()||u===null,E.matches(":active")||(E.value=String(Math.round((u??0)*100))),dt(E,"Volume"),E.setAttribute("aria-valuetext",`${E.value} %`)})}else if(r==="select"){let h=Ge(n);e.append(h.el),s.push(()=>h.update(o,i,t.name,c,{...t,show_state:!0}))}return{update:x,dispose(){clearTimeout(d?.timer)}}}function aa(e,t,n){let{entity:i,min:a,max:r,step:s=1,end_value:o,unit:l=""}=t,c=m("div","range",e),d=m("output","range-value",c),f=m("input","range-input",c),g=m("span","range-error",c);g.hidden=!0,g.setAttribute("role","alert"),f.type="range",f.min=a,f.max=o==null?r:r+s,f.step=s;let p,x,b=!1,h;function y(A){let E=A==null?"—":A===o?o:[A,l].filter(u=>u!=="").join(" ");c.style.setProperty("--range-fill",(Number(f.value)-a)/(Number(f.max)-a)*100+"%"),N(d,E),f.setAttribute("aria-valuetext",E)}let w=i.split(".")[0],S=(A,E)=>w==="input_text"?A===E:Number(A)===H(E),C=()=>o!=null&&Number(f.value)>r?o:f.value;function z(A,E=t){t=E,c.style.setProperty("--range-accent",te(t.color,"")),p=A;let u=p.states?.[i],P=u?.state;if(x!==void 0&&S(x,P)&&(clearTimeout(h),x=void 0),f.disabled=!u||["unknown","unavailable"].includes(P)||x!==void 0,f.setAttribute("aria-label",t.label||u?.attributes?.friendly_name||i),x!==void 0||b)return;let v=P!=null&&P!==""&&Number.isFinite(Number(P));f.value=o!=null&&P===o?f.max:v?Math.min(Number(P),r):a,y(o!=null&&P===o||v?P:null)}f.addEventListener("input",()=>{b=!0,g.hidden=!0,y(C())});for(let A of["blur","pointercancel"])f.addEventListener(A,()=>{b=!1,z(p)});return f.addEventListener("change",()=>{b=!1;let A=C();if(S(A,p.states[i]?.state)){z(p);return}if(xe(p,n,i,{action:"perform-action",perform_action:w+".set_value",target:{entity_id:i},data:{value:w==="input_text"?A:Number(A)}},f)===!1){z(p);return}x=A,f.disabled=!0,h=setTimeout(()=>{x=void 0,N(g,(p.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),g.hidden=!1,z(p)},8e3)}),{update:z,dispose(){clearTimeout(h)}}}var $={fontFamily:'var(--signature-font-family, var(--ha-font-family-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif))',background:"var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",radius:"var(--signature-card-border-radius, 22px)",border:"1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color, #202124) 5%, transparent))",shadow:"var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / 3.5%)))",hoverOpacity:"var(--signature-card-hover-opacity, .03)"};var Kt=`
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
${ct}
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
`;var Ut=new WeakMap,Jt={action:"more-info"},oa={action:"none"},rs=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function os(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&rs.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function ss(e){let t=Math.round(e);return(t-e===.5&&t%2===1?t-1:t)+" %"}function ls(e,t,n=Rt(t)){let{fill:i,entity:a}=t;if(!i||i.enabled===!1||n!=="none"&&n!=="toggle")return null;let r=e.states?.[a],s=H(r?.state),o=i.reference_entity&&e.states?.[i.reference_entity],l=H(i.reference_entity?o?.state:i.max),d=(!i.reference_entity||(r?.attributes?.unit_of_measurement??"")===(o?.attributes?.unit_of_measurement??""))&&s!==null&&l>0?100*s/l:null,f=Number.isFinite(d),g=f?Math.min(100,Math.max(0,d)):null,p=s===null||s<=0?i.empty_color:void 0,x;if(i.show_percentage===!0&&t.secondary==null){let b=Math.max(0,H(i.min_percentage)??0);x=f&&d>=b?ss(d):""}return{width:g,text:x,emptyColor:p}}function cs(e,t){if(t.state==null)return we(e,t.entity,t.attribute);let n=String(t.state),i=n.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);return{text:n,value:i?i[1].trim():n,unit:i?.[2]||"",numeric:H(n)!==null||!!i}}function ra(e,t,n,i,a=!1){e.hidden=!i.text,e.classList.toggle("action",!!i.entity),e.tabIndex=i.entity?0:-1,i.entity&&ae(e,t,n,i.entity,{tap_action:Jt}),tt(e,i.text,a,/\*\*([^*]+)\*\*/g)}function ds(e,t,n,i,a,r){let s=n.entity||a.entity;if(n.type==="select"){let y=Ge(i);e.append(y.el),y.el.dataset.pinIndex=String(r+1);let w=m("span","sub-detail",y.face);return(S,C)=>{y.el.dataset.classes=C.css_class||"",y.el.style.maxWidth=Number.isFinite(C.width)?C.width+"px":"",y.el.classList.toggle("flat",C.show_background===!1),y.face.classList.toggle("inline-subtitle",!!C.subtitle&&C.subtitle_position==="inline"),w.hidden=!C.subtitle,N(w,C.subtitle),y.el.hidden=!qe(S,C.visibility,s),y.update(S,s,C.name,!1,C)}}let o=n.type==="mode_badge"&&a.show_icon!==!1,l=n.type==="switch",c=a.compact_mode==="metrics"&&!o&&!l&&!!n.entity&&n.show_state!==!1,d=m("button",o?"mode-badge":l?"switch":"sub",o?t:e);d.dataset.pinIndex=String(r+1);let f=!l&&!o&&n.show_icon!==!1?m("span","sub-icon",d):null,g=l?null:m("span",c?"measurement-label":"caption",d),p=c?m("span","measurement-reading",d):null,x=p&&m("span",null,p),b=p&&m("span","measurement-unit",p);d.classList.toggle("measurement",c);let h=!l&&!o&&n.subtitle!=null?m("span","sub-detail",d):null;return l&&d.setAttribute("role","switch"),(y,w)=>{if(d.hidden=!qe(y,w.visibility,s),d.hidden)return;let S=y.states?.[s];d.dataset.classes=w.css_class||"",d.style.width=Number.isFinite(w.width)?w.width+"px":"",d.classList.toggle("flat",w.show_background===!1||w.color_thresholds?.background===!1),h&&(h.hidden=!w.subtitle,N(h,w.subtitle));let C=f&&w.show_icon!==!1&&!!(w.icon||w.image||w.illustration||w.show_icon===!0||!w.show_state&&!w.name);f&&(f.hidden=!C);let z=w.name??(w.show_name||o||c?S?.attributes?.friendly_name:"");o&&!w.name&&(z=S?.state==="on"?"Auto":S?.state==="off"?(y.language||"").startsWith("fr")?"Manuel":"Manual":"—");let A=w.show_state??(!C&&!z&&!l),E=w.show_name===!1?"":z,u;if(c){let M=we(y,s,w.attribute),L=w.numeric_only&&!M.numeric;u=L?"—":M.text,N(g,E),g.hidden=!E,N(x,L?"—":M.value),N(b,M.unit),b.hidden=!M.unit||L}else u=A?Je(y,s,w):"";let P=[E,u].filter(Boolean).join(" "),v=String(P||z||S?.attributes?.friendly_name||s||"—"),j=H(w.opacity);if(d.style.opacity=j===null?"":String(Math.max(0,Math.min(1,j))),l?d.style.setProperty("--switch-accent",te(w.color,"")):d.style.color=te(w.color,""),d.style.backgroundColor=!l&&(o||w.show_background!==!1)?te(w.background,""):"",d.style.setProperty("--sub-border",te(w.border_color,"transparent")),d.setAttribute("aria-label",[v,w.subtitle].filter(Boolean).join(" · ")),d.title=v,g&&!c&&N(g,o?v.charAt(0):P),l&&(d.disabled=!S||["unknown","unavailable"].includes(S.state),d.setAttribute("aria-checked",String(S?.state==="on"||S?.state==="locked")),d.disabled)){let M=(y.language||"").startsWith("fr")?"Indisponible":"Unavailable";d.title=v+" · "+M,d.setAttribute("aria-label",d.title)}C&&(Pe(f,y,s,w),w.color||w.icon_color||w.color_thresholds?(Oe(f,{...w,show_background:!1},y,s),w.color_thresholds&&w.color_thresholds.background!==!1&&w.show_background!==!1&&(d.style.backgroundColor=`color-mix(in srgb, ${f.style.color} 16%, var(--surface))`)):f.hasAttribute("style")&&f.removeAttribute("style"));let _=l||o?{action:"toggle"}:s?Jt:oa;ae(d,y,i,s,{...w,tap_action:w.tap_action??_})}}function us(e,t){return["compact_mode","controls","control_layout","sub_button_layout","sub_buttons_position","sub_button_columns","text_value_size","show_icon","commands_only","presence_indicators","value_style","value_background"].some(n=>e[n]!==t[n])?!0:(e.sub_buttons??[]).some((n,i)=>{let a=t.sub_buttons[i];return n?.type!==a?.type||n?.group_name!==a?.group_name||n?.show_state!==a?.show_state||n?.show_icon!==a?.show_icon})}function ps(e,t,n){let i=m("style");i.textContent=Kt;let a=m("ha-card"),r=t.compact_mode==="metrics";a.classList.toggle("compact-metrics",r),a.classList.toggle("commands-only",t.commands_only===!0),a.classList.toggle("presence-indicators",t.presence_indicators===!0),a.classList.toggle("controls-stacked",t.control_layout==="stacked"),a.classList.toggle("subs-below",t.sub_button_layout==="below"),a.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(a.classList.add("subs-columns"),a.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&a.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(i,a);let s=m("div","gauge",a),o=m("button","main",a),l=m("div","identity",a),c=m("span","icon-box",l),d=m(t.icon_actions?"button":"span","icon",c),f=m("span","words",l),g=m("span","name",f),p=m("button","secondary",f),x=t.tap_action?.action??t.tap_action??(t.entity?"more-info":"none");if(r&&["navigate","more-info"].includes(x)){let I=X("mdi:chevron-right");I.className="compact-chevron",l.append(I)}let b=t.value_style==="button_flat",h=(t.value_style==="button"||b)&&!!t.entity,y=t.value_secondary!=null?m("div","value-stack",a):null,w=m(t.entity?"button":"span","value",y??a),S=m("span","reading",w),C=m("span","unit",w),z=y&&m("button","value-detail",y),A=m("div","subs",a),E=m("div","controls",a);t.sub_buttons_position==="end"&&a.append(A);let u=t.range&&aa(a,t.range,e.host);a.classList.toggle("has-range",!!u);let P=Ht(E,t,e.host),v=new Map;function j(I){if(!I)return A;if(!v.has(I)){let O=m("div","lane",A);O.dataset.group=I,v.set(I,O)}return v.get(I)}let _=(t.sub_buttons??[]).map((I,O)=>I&&ds(j(I.group_name),c,I,e.host,t,O)),M,L={root:e,config:t,rawConfig:n,card:a,update:F,dispose(){P.dispose(),u?.dispose()}};function F(I,O){L.config=O;let U=he(O),D=O.entity,W=I.states?.[D],J=Rt(O),re=O.compact_mode==="value",Y=O.name??W?.attributes?.friendly_name??D??"—",ue=!!D||[O.tap_action,O.hold_action,O.double_tap_action].some(Boolean),oe=O.tap_action??(D?Jt:oa);o.hidden=!ue||O.presence_indicators===!0,o.setAttribute("aria-label",String(Y)),ae(o,I,e.host,D,{...O,tap_action:oe});let Q=ls(I,O,J);a.style.setProperty("--accent",te(Q?.emptyColor||O.color)),a.dataset.controlKind=J,a.classList.toggle("no-hover",O.hover===!1),a.classList.toggle("tinted",String(O.color_background).toLowerCase()==="true"),a.style.borderColor=te(O.border_color,"");let q=H(O.flat_button_padding);if(q!==null&&a.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,q))}px`),s.hidden=Q?.width==null,s.hidden||a.style.setProperty("--fill",`${Q.width}%`),g.hidden=O.show_name===!1,g.classList.toggle("two-lines",O.name_lines===2||!re),N(g,String(Y)),w.hidden=!re||O.show_state===!1||["number","climate","humidity"].includes(J)||!D&&O.state==null,y&&(y.hidden=w.hidden),!w.hidden){let ee=cs(I,O);w.classList.toggle("button",h),w.classList.toggle("flat",b||O.value_background===!1),w.classList.toggle("textual",!ee.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(ee.value)),D&&(ae(w,I,e.host,D,{tap_action:Jt}),w.setAttribute("aria-label",`${Y} · ${ee.text}`)),N(S,ee.value),N(C,ee.unit),C.hidden=!ee.unit,y&&ra(z,I,e.host,Be(I,O.value_secondary,D))}let V=Be(I,O.secondary,D);Q?.text!=null?V.text=Q.text:O.secondary==null&&!re&&O.show_state!==!1&&(D||O.state!=null)&&(V.text=J==="media"&&W?.attributes?.media_title?[W.attributes.media_title,W.attributes.media_artist].filter(Boolean).join(" · "):String(O.state??we(I,D,O.attribute).text)),p.classList.toggle("multiline",O.multiline===!0||re&&(O.secondary!=null||Q?.text!=null)&&O.multiline!==!1),ra(p,I,e.host,V,O.secondary_bold);let G=O.show_spool_color?"color":O.secondary_swatch_attribute,ne=O.show_spool_color?"empty":O.secondary_swatch_empty_attribute,pe=W?.attributes?.[G];if(O.show_spool_color!==!1&&G&&V.text&&!["unknown","unavailable"].includes(W?.state)&&W?.attributes?.[ne]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(pe)&&!(pe.length===9&&pe.endsWith("00"))){let ee=m("span","secondary-swatch");ee.style.backgroundColor=pe.slice(0,7),p.querySelector(".secondary-swatch")?.remove(),p.prepend(ee)}else p.querySelector(".secondary-swatch")?.remove();l.hidden=!!O.commands_only||O.presence_indicators===!0,O.icon_actions&&(d.setAttribute("aria-label",O.icon_actions.label||Y),ae(d,I,e.host,D,O.icon_actions)),Pe(d,I,D,O);let se=O.icon_rgb&&st(W),me=se?"rgb("+se.join(", ")+")":Q?.emptyColor;Oe(d,me?{...O,color:me,icon_color:me}:os(O,W,J),I,D),d.style.stroke=se&&Ln(se)?"var(--primary-text-color)":"",d.style.strokeWidth=d.style.stroke?"1.5px":"",d.hidden=O.show_icon===!1,M?.remove(),M=be(I,O,U),M?(c.append(M),c.style.minWidth=d.hidden?"16px":""):c.style.minWidth="",c.hidden=d.hidden&&!M,_.forEach((ee,fe)=>ee?.(I,O.sub_buttons[fe]));for(let ee of v.values())ee.hidden=![...ee.children].some(fe=>!fe.hidden);A.hidden=![...A.children].some(ee=>!ee.hidden),u?.update(I,O.range),P.update(I,O),ze(a,I,O,U),O.commands_only&&nt(L,!A.hidden||e.host.editMode||e.host.preview)}return L}function Gt(e,t,n,i=t){let a=Ut.get(e);if(!a||a.rawConfig!==i||a.card.parentNode!==e||a.config!==t&&us(a.config,t)){let r=a?.ownsHidden;a?.dispose(),a=ps(e,t,i),a.ownsHidden=r,Ut.set(e,a),r&&!t.commands_only&&nt(a,!0)}a.update(n,t)}function Xt(e){let t=Ut.get(e);t&&nt(t,!0),t?.dispose(),Ut.delete(e)}function Xe(e,{intervals:t=10,majorEvery:n=5,labels:i=!1}={}){let a=m("div","scale",e),r=m("div","ticks",a);r.setAttribute("aria-hidden","true");let s=m("div","graduations",r),o=Array.from({length:t+1},(c,d)=>{let f=m("span","mark",s);return f.style.setProperty("--mark",d/t*100+"%"),f.toggleAttribute("data-major",d%n===0),f});m("span","knob",r);let l=m("input","ruler",a);if(l.type="range",i){let c=m("div","ruler-labels",a);c.setAttribute("aria-hidden","true");for(let d=0;d<=t;d+=n)m("span","",c).textContent=String(d/t*100)}return{scale:a,input:l,setBounds(c,d,f){l.min=String(c),l.max=String(d),l.step=String(f)},paint(c,d,f){f||(l.value=String(c));let g=Number(l.min),p=Number(l.max),x=Math.min(1,Math.max(0,(c-g)/(p-g)));a.style.setProperty("--position",x*100+"%"),o.forEach((b,h)=>b.toggleAttribute("data-reached",h/t<=x)),l.setAttribute("aria-valuetext",d)}}}function Yt(e,t,n,i){let a=typeof i=="string"?i:i?.action,r=m("span","mode-badge",t),s=a&&a!=="none"?m("button","mode-toggle",e):null;return r.setAttribute("role","img"),s&&r.setAttribute("aria-hidden","true"),(o,l,c,d=!1)=>{let f=l.mode_badge,g=String(f?.state??o.states?.[l.automation_entity]?.state??"").trim().toLowerCase(),p=g==="on"||g==="auto",x=["off","manuel","manual"].includes(g);if(r.hidden=!p&&!x||d&&!f,s&&(s.hidden=r.hidden),r.hidden)return;let b=p?c?"Automatique":"Automatic":c?"Manuel":"Manual";if(r.dataset.auto=String(p),N(r,p?"A":"M"),r.setAttribute("aria-label",b),s){let h=c?"Basculer le mode":"Switch mode";s.setAttribute("aria-label",`${b} · ${h}`),s.title=s.getAttribute("aria-label"),ae(s,o,n,l.automation_entity||l.entity,{tap_action:i})}}}var ms=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],ca=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),sa=new Map([...ca.keys()].map((e,t)=>[e,t])),la=e=>sa.get(e.toLowerCase())??sa.size;function fs(e){return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.trim()))].sort((t,n)=>la(t)-la(n)):[]}function da(e,t,n){let i=m("div","climate-footer",e),a=m("div","hvac-modes",i);a.setAttribute("role","group");let r=ms.map(([j,_,M,L])=>{let F=m("button","hvac-mode-button",a);F.dataset.mode=j,F.append(X(L));let I=m("span",null,F);return F.addEventListener("click",()=>P("hvac_mode",j,F)),{mode:j,fr:_,en:M,button:F,label:I}}),s=m("div","fan-footer",i);s.setAttribute("role","group");let o=m("span","fan-label",s);o.append(X("mdi:fan"));let l=m("span",null,o),c=m("div","fan-stepper",s),d=m("button","fan-step",c);d.append(X("mdi:minus"));let f=m("output","fan-level",c),g=m("span","fan-value",f),p=m("span","fan-bars",f);p.setAttribute("aria-hidden","true");let x=Array.from({length:3},()=>m("span",null,p)),b=m("button","fan-step",c);b.append(X("mdi:plus"));let h,y,w,S,C,z,A,E=j=>j==="hvac_mode"?y?.state:y?.attributes?.fan_mode;function u(){clearTimeout(A),z=void 0}function P(j,_,M){let L=E(j);if(M.disabled||!_||_===L||z)return;z={key:j,previous:L},A=setTimeout(()=>{u(),v()},5e3),xe(h,t,n,{action:"perform-action",perform_action:`climate.set_${j}`,target:{entity_id:n},data:{[j]:_}},M)===!1&&u(),v()}function v(){let j=E("hvac_mode"),_=y?.attributes?.hvac_modes;a.setAttribute("aria-label",S?"Mode de la climatisation":"HVAC mode");for(let{mode:W,fr:J,en:re,button:Y,label:ue}of r)Y.hidden=!Array.isArray(_)||!_.includes(W),Y.disabled=!w||!!z||Y.hidden,Y.setAttribute("aria-pressed",String(j===W)),N(ue,S?J:re);a.hidden=r.every(({button:W})=>W.hidden);let M=S?"Ventilation":"Fan speed",L=E("fan_mode"),F=C.indexOf(L),I=ca.get(String(L).toLowerCase()),O=C.filter(W=>W.toLowerCase()!=="auto"),U=Math.round((O.indexOf(L)+1)/Math.max(1,O.length)*x.length),D=!w||j==="off"||!!z;s.hidden=!C.length,s.setAttribute("aria-label",M),s.toggleAttribute("data-disabled",!w||j==="off"),N(l,M),N(g,w?I?.[S?0:1]??L??"—":"—"),x.forEach((W,J)=>W.toggleAttribute("data-filled",w&&J<U)),d.setAttribute("aria-label",S?"Réduire la ventilation":"Decrease fan speed"),b.setAttribute("aria-label",S?"Augmenter la ventilation":"Increase fan speed"),d.disabled=D||F<=0,b.disabled=D||F>=C.length-1,i.hidden=a.hidden&&s.hidden}return d.addEventListener("click",()=>P("fan_mode",C[C.indexOf(E("fan_mode"))-1],d)),b.addEventListener("click",()=>P("fan_mode",C[C.indexOf(E("fan_mode"))+1],b)),{update(j,_,M,L){h=j,y=_,w=M,S=L,C=fs(y?.attributes?.fan_modes),z&&(!w||E(z.key)!==z.previous)&&u(),v()},dispose:u}}var Yn=135,ut=36;function Zt(e){let t=m("div","scale dial-scale",e),n=m("div","ticks dial-ticks",t);n.setAttribute("aria-hidden","true");let i=Array.from({length:ut+1},(a,r)=>{let s=m("span","dial-mark",n);return s.style.setProperty("--dial-rotation",String(2*r/ut-1)),s.toggleAttribute("data-major",r%6===0),s});return{scale:t,ticks:n,paintDial(a){i.forEach((r,s)=>r.toggleAttribute("data-reached",a!==null&&s/ut<=a))}}}var Qt=`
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
`;var ua=(e,t)=>Math.max(-t,Math.min(t,e)),pa=e=>Array.from({length:ut+1},(t,n)=>{let i=2*Math.PI*n/ut;return`${50+e*Math.cos(i)}% ${50+e*Math.sin(i)}%`}),gs=`polygon(evenodd,${[...pa(50),...pa(27.5)].join(",")})`;function ma(e,t){let n=m("div","dial-meter",e),i=m("div","dial-face",n),{scale:a,ticks:r,paintDial:s}=Zt(i),o=m("span","dial-orbit",r);m("span","dial-knob",o);let l=m("input","ruler dial-input",a);l.type="range";let c=m("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=gs,c.addEventListener("click",x=>x.stopPropagation());let d;function f(){let x=d?.id;d=void 0,x!=null&&c.hasPointerCapture(x)&&c.releasePointerCapture(x)}function g(x){let b=i.getBoundingClientRect(),h=x.clientX-b.left-b.width/2,y=x.clientY-b.top-b.height/2;return{angle:Math.atan2(h,-y)*180/Math.PI,distance:Math.hypot(h,y)/(b.width/2)}}function p(){let x=Number(l.min),b=Number(l.max),{rotation:h,sweep:y}=d;l.valueAsNumber=x+(h+y)/(2*y)*(b-x),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",x=>{if(l.disabled||!x.isPrimary||x.button!==0)return;let{angle:b,distance:h}=g(x);if(h<.55||h>1.16)return;let y=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||Yn;Math.abs(b)>y+6||(x.preventDefault(),l.focus({preventScroll:!0}),c.setPointerCapture(x.pointerId),d={id:x.pointerId,angle:b,sweep:y,rotation:ua(b,y)},p())}),c.addEventListener("pointermove",x=>{if(l.disabled||d?.id!==x.pointerId)return;let{angle:b,distance:h}=g(x);if(h<.35)return;let y=(b-d.angle+540)%360-180;d.rotation=ua(d.rotation+y,d.sweep),d.angle=b,p()}),c.addEventListener("pointerup",x=>{d?.id===x.pointerId&&(f(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",f);for(let x of["pointercancel","lostpointercapture"])c.addEventListener(x,b=>{d?.id===b.pointerId&&(f(),t())});return{face:i,scale:a,input:l,setBounds(x,b,h){f(),l.min=String(x),l.max=String(b),l.step=String(h)},paint(x,b,h){h||(l.value=String(x));let y=Number(l.min),w=Number(l.max),S=Math.max(0,Math.min(1,(x-y)/(w-y)));o.style.setProperty("--dial-rotation",String(2*S-1)),s(S),l.setAttribute("aria-valuetext",b)}}}var Zn=`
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
`,pt=`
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
`;var mt="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",fa=pt+Qt+`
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
${mt} { position:relative; isolation:isolate; --mdc-icon-size:16px }
${mt}::before {
  content:""; position:absolute; inset:0 4px; z-index:-1;
  box-sizing:border-box; max-width:36px; height:32px; margin:auto;
  border-radius:var(--climate-control-radius,9px); background:var(--control-surface);
}
${mt}:active { background:transparent }
${mt}:active::before { background:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
${mt} ha-icon { transform:none }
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
  ${mt}::before { border:1px solid ButtonText }
}
`;var Ie=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],He={home:["Confort","Comfort"],idle:["Éco","Eco"],night:["Nuit","Night"],away:["Absent","Away"],humidite:["Humidité","Humidity"]},Qn=e=>e==="humidite"?"temperature_humide":"temperature_"+e,ga=Object.keys(He).map(Qn),Ye=86400;function _e(e){if(e==="23:59:59.999999")return Ye;let t=/^(\d{1,2}):([0-5]\d)(?::([0-5]\d)(?:\.\d+)?)?$/.exec(e);if(!t)return NaN;let n=Number(t[1])*3600+Number(t[2])*60+Number(t[3]||0);return n<=Ye?n:NaN}function Me(e){let t=n=>String(Math.floor(n)).padStart(2,"0");return t(e/3600)+":"+t(e%3600/60)+(e%60?":"+t(e%60):"")}function tn(e,t=new Date){let n=new Intl.DateTimeFormat("en-GB",{timeZone:e,weekday:"long",hourCycle:"h23",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(t),i=a=>n.find(r=>r.type===a).value;return{day:Ie.indexOf(i("weekday").toLowerCase()),time:_e([i("hour"),i("minute"),i("second")].join(":"))}}function at(e){let t=[],n=0;return e.forEach((i,a)=>{let r=_e(i.from),s=_e(i.to);if(!(r>=n&&s>r))throw Error("Invalid schedule");r>n&&t.push({start:n,end:r}),t.push({start:r,end:s,index:a,block:i}),n=s}),n<Ye&&t.push({start:n,end:Ye}),t}function ha(e,t){let n=e[t.day].find(i=>i.start<=t.time&&t.time<i.end);for(let i=0;i<=7;i++){let a=(t.day+i)%7;for(let r of e[a])if(!(!i&&r.start<=t.time)&&(!!r.block!=!!n.block||r.block?.data?.target!==n.block?.data?.target))return{active:n,next:r,day:a,offset:i}}return{active:n}}function en(e){if(!e||!Ie.some(n=>Array.isArray(e[n])))throw Error("Missing week");let t={};for(let n of Ie)t[n]=[...e[n]??[]].sort((i,a)=>_e(i.from)-_e(a.from)),at(t[n]);return t}function ba(e,t,n,i,a,{link:r=!0,keep:s=!1}={}){let o=e.slice(),l=o[t];if(s&&(!l||n<_e(l.from)||i>_e(l.to)))throw Error("Outside slot");if(l&&r&&!s){let d=o[t-1],f=o[t+1];d&&n!==_e(l.from)&&_e(d.to)===_e(l.from)&&(o[t-1]={...d,to:Me(n)}),f&&i!==_e(l.to)&&_e(f.from)===_e(l.to)&&(o[t+1]={...f,from:Me(i)})}let c={...l,from:l&&_e(l.from)===n?l.from:Me(n),to:l&&_e(l.to)===i?l.to:Me(i)};return a!==void 0?c.data={...l?.data,target:a}:l?.data?.target!==void 0&&(c.data={...l.data},delete c.data.target,Object.keys(c.data).length||delete c.data),l?o[t]=c:o.push(c),s&&n>_e(l.from)&&o.push({...l,to:c.from}),s&&i<_e(l.to)&&o.push({...l,from:c.to}),o.sort((d,f)=>_e(d.from)-_e(f.from)),at(o),o}function nn(e,t){return e.user?.is_admin===!0&&e.states?.[t]?.attributes?.editable===!0}async function xa(e,t){let[n,i]=await Promise.all([e.callWS({type:"config/entity_registry/get",entity_id:t}),e.callWS({type:"schedule/list"})]),a=i.find(r=>r.id&&r.id===n?.unique_id);if(!a||!a.name||n.entity_id!==t||n.platform!=="schedule"||!Ie.every(r=>Array.isArray(a[r])))throw Error("Schedule not found");return{source:a,week:en(a)}}async function ya(e,t){if(nn(e,t))try{return await xa(e,t)}catch{}let n=await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0});return{week:en(n.response?.[t])}}async function va(e,t,n,i,a){if(!n||!nn(e,t))throw Error("Read only");let r=await xa(e,t);if(!a())return;if(JSON.stringify(r.source)!==JSON.stringify(n))return{conflict:!0};let{name:s,icon:o}=r.source,l=await e.callWS({type:"schedule/update",schedule_id:n.id,name:s,...o?{icon:o}:{},...en(i)});return{source:l,week:en(l)}}var an=new WeakMap,wa=new Set(["unavailable","unknown"]),hs=new Set(["heating","preheating"]);function bs(e,t){let n=e.host,i=m("button","open-schedule",t);i.append(X("mdi:calendar-clock")),i.setAttribute("aria-haspopup","dialog");let a,r,s,o,l;function c(){a?.close(),a?.remove(),a=r=void 0}function d(){r&&(r.preview=n.preview,r.editMode=n.editMode,r.hass=o)}return i.addEventListener("click",f=>{if(f.stopPropagation(),a)return;a=m("dialog","schedule-dialog",e),a.setAttribute("aria-label",i.title),r=m("signature-schedule",null,a),r.closeSchedule=c,r.setConfig({type:"custom:signature-schedule",entity:s.schedule_entity,climate_entity:s.entity,name:l,pin:s.pin,...Object.fromEntries(ga.map(p=>[p,s[p]]))}),d();let g=a;a.addEventListener("close",()=>{a===g&&c()}),a.addEventListener("click",p=>{if(p.stopPropagation(),p.target!==g)return;let x=g.getBoundingClientRect();(p.clientX<x.left||p.clientX>x.right||p.clientY<x.top||p.clientY>x.bottom)&&c()}),a.addEventListener("keydown",p=>p.stopPropagation()),a.showModal()}),{close:c,update(f,g,p,x){o&&o.user?.id!==f.user?.id&&c(),o=f,s=g,l=p,i.title=(x?"Ouvrir le planning":"Open schedule")+" · "+l,i.setAttribute("aria-label",i.title),d()}}}function xs(e,t,n){let i=e.host,a=t.entity,r=m("style");r.textContent=fa;let s=m("ha-card","thermostat");e.replaceChildren(r,s);let o=m("div","heading-row",s),l=m("button","heading",o),c=m("span","icon-box",l),d=X("mdi:radiator");m("span","icon",c).append(d);let f=Yt(o,c,i,t.mode_badge?.tap_action),g=t.schedule_entity?bs(e,o):null,p=t.variant==="dial",x=p?m("div","dial-controls",s):s,b=p?ma(x,ne):null;s.toggleAttribute("data-dial",p);let h=m("span","name",l),y=p?x:m("div","controls",s),w=m("button","step decrease",y);w.append(X("mdi:minus"));let S=m("div","readings",b?.face??y),C=m("output","setpoint",S),z=m("span","reading",C),A=m("span","unit",C),E=m("span","current",S),u=m("button","step increase",y);u.append(X("mdi:plus"));let P=b??Xe(s),{scale:v,input:j}=P,_=t.climate_controls?da(s,i,a):null,M,L,F,I,O,U,D,W,J,re,Y=t.mode_buttons??[],ue=Y.length?m("div","mode-footer",s):null,oe=ue&&m("div","mode-controls",ue);oe?.setAttribute("role","group");let Q=Y.map((se,me)=>{let ee=m("button","mode-button",oe);ee.dataset.pinIndex=me+1;let fe=m("span",null,ee);return ee.addEventListener("click",()=>{ee.disabled||ee.hidden||ee.getAttribute("aria-pressed")==="true"||xe(M,i,a,t.mode_buttons[me].tap_action,ee)}),{button:ee,label:fe}});function q(){let se=re??W??F,me=se==null?"—":U(se);N(z,me),N(A,se==null?"":I),C.setAttribute("aria-label",se==null?"—":`${me} ${I}`);let ee=W!=null;w.disabled=!L||ee||L.down===L.value,u.disabled=!L||ee||L.up===L.value,v.hidden=!L||L.min===L.max,j.disabled=v.hidden||ee,!v.hidden&&P.paint(se,`${me} ${I}`,re!=null)}function V(){clearTimeout(J),W=void 0}function G(se,me){if(re=void 0,!L||W!=null||!Number.isFinite(se)||se===L.value||se<L.min||se>L.max){q();return}xe(M,i,a,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:a},data:{temperature:se}},me)!==!1&&(W=se,J=setTimeout(()=>{V(),q()},5e3)),q()}w.addEventListener("click",()=>G(L?.down,w)),u.addEventListener("click",()=>G(L?.up,u)),j.addEventListener("input",()=>{!L||W!=null||!Number.isFinite(j.valueAsNumber)||(re=j.valueAsNumber,q())}),j.addEventListener("change",()=>G(j.valueAsNumber,j));function ne(){re=void 0,q()}j.addEventListener("blur",ne),j.addEventListener("pointercancel",ne);function pe(se,me){M=se,t=me;let ee=M.states?.[a],fe=ee?.attributes??{},Le=!!ee&&!wa.has(ee.state),T=(M.locale?.language||M.language||"en").startsWith("fr"),B=I;I=M.config?.unit_system?.temperature||"°C",O=Se(M,2).format,U=b&&I==="°C"?Se(M,2,1).format:O;let K=L;L=Jn(ee,I),!L||B!==I||K?.min!==L.min||K?.max!==L.max||K?.step!==L.step?(re=void 0,V(),L&&P.setBounds(L.min,L.max,L.step)):K.value!==L.value&&V(),F=Le&&Vt(ee)?H(fe.temperature):null;let ie=String(t.name||fe.friendly_name||a||"Thermostat");g?.update(M,t,ie,T),N(h,ie),l.disabled=!a,l.setAttribute("aria-label",ie),ae(l,M,i,a,{...t,tap_action:t.tap_action??{action:"more-info"}}),j.setAttribute("aria-label",(T?"Consigne":"Setpoint")+" · "+ie),w.setAttribute("aria-label",T?"Diminuer la consigne":"Decrease setpoint"),u.setAttribute("aria-label",T?"Augmenter la consigne":"Increase setpoint");let le=!Le||ee.state==="off"?"off":hs.has(fe.hvac_action)?"heating":fe.hvac_action==="cooling"?"cooling":"idle";s.dataset.state=le,typeof M.themes?.darkMode=="boolean"&&(s.style.colorScheme=M.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",te(t.color,"")),d.style.color=te(t.icon_color,""),d.icon=t.icon||fe.icon||(le==="heating"?"mdi:fire":le==="cooling"?"mdi:snowflake":"mdi:radiator");let de=Le?H(fe.current_temperature):null;if(E.hidden=de==null,de!=null){N(E,`${O(de)}°`);let ve=T?"Température actuelle":"Current temperature";E.setAttribute("aria-label",`${ve} · ${O(de)} ${I}`),E.title=E.getAttribute("aria-label")}if(_?.update(M,ee,Le,T),oe){let ve=M.states?.[t.mode_entity||t.automation_entity||a],Ne=String(t.mode_state??ve?.state??"").trim(),ke=Ne!==""&&!wa.has(Ne);oe.setAttribute("aria-label",T?"Mode du thermostat":"Thermostat mode"),Q.forEach(({button:We,label:De},To)=>{let It=t.mode_buttons[To],qi=String(It.name??"").trim(),$i=String(It.state??"").trim(),Wi=It.tap_action?.action??It.tap_action;N(De,qi),We.hidden=!qi||!$i||!Wi||Wi==="none",We.disabled=!Le||!ke,We.setAttribute("aria-pressed",String(Le&&ke&&$i===Ne))}),ue.hidden=Q.every(({button:We})=>We.hidden)}f(M,t,T,!!ue&&!ue.hidden);let je=he(t);D?.remove(),D=be(M,t,je),D&&c.append(D),ze(s,M,t,je),q()}return{rawConfig:n,isDial:p,card:s,update:pe,dispose(){g?.close(),V(),_?.dispose()}}}function _a(e,t,n,i=t){let a=an.get(e);(!a||a.rawConfig!==i||a.isDial!==(t.variant==="dial")||a.card.parentNode!==e)&&(a?.dispose(),a=xs(e,t,i),an.set(e,a)),a.update(n,t)}function ka(e){an.get(e)?.dispose(),an.delete(e)}function ei(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,s=>s.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let s=7;s>=0;s--)i.push(Math.floor(a/2**(8*s))&255);let r=(s,o)=>s>>>o|s<<32-o;for(let s=0;s<i.length;s+=64){let o=new Uint32Array(64);for(let h=0;h<16;h++){let y=s+h*4;o[h]=i[y]<<24|i[y+1]<<16|i[y+2]<<8|i[y+3]}for(let h=16;h<64;h++){let y=o[h-15],w=o[h-2],S=r(y,7)^r(y,18)^y>>>3,C=r(w,17)^r(w,19)^w>>>10;o[h]=o[h-16]+S+o[h-7]+C>>>0}let[l,c,d,f,g,p,x,b]=n;for(let h=0;h<64;h++){let y=r(g,6)^r(g,11)^r(g,25),w=g&p^~g&x,S=b+y+w+t[h]+o[h]>>>0,C=r(l,2)^r(l,13)^r(l,22),z=l&c^l&d^c&d,A=C+z>>>0;b=x,x=p,p=g,g=f+S>>>0,f=d,d=c,c=l,l=S+A>>>0}[l,c,d,f,g,p,x,b].forEach((h,y)=>{n[y]=n[y]+h>>>0})}return n.map(s=>s.toString(16).padStart(8,"0")).join("")}var za=Symbol("signature-reaction-dispatched"),ti=Symbol("signature-reaction-is-current"),Sa=e=>/\{[\{%#]/.test(e);function Aa(e,t,n,i,a){let r=i,s=i.Date,o=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],f=[],g=new Map,p=new Set,x=k=>{let T=Number(k);return Number.isFinite(T)&&T>0?Math.min(T,86400)*1e3:0},b=()=>r.location.pathname+r.location.search+r.location.hash,h=k=>k===!0||k===1||["true","on","yes","1"].includes(String(k).trim().toLowerCase()),y=k=>typeof k=="string"?k.trim()||null:Number.isFinite(k)?k:null,w=(k,T)=>!T||Object.entries(T).every(([B,K])=>K&&typeof K=="object"&&!Array.isArray(K)?w(k?.[B],K):JSON.stringify(k?.[B])===JSON.stringify(K)),S={capture:!0,passive:!0},C=!1,z,A=s.now(),E=!1,u,P,v=!1,j=k=>{let T=k.host,B=T.hass??k.hass,K=T._config??k.config;return T.isConnected&&!T.editMode&&!T.preview&&B?.connection===e&&B?.user?.id===t&&!!B?.user?.is_admin===k.admin&&K?.reactions===k.options},_=()=>{if(P&&j(P))return P;P=void 0;for(let k of c)if(j(k)){P=k;break}return P},M=()=>!C&&!E&&e.connected!==!1&&!!_(),L=(k,T)=>{k.warning!==T&&(k.warning=T,i.console.warn("Signature Reactions [règle "+k.number+"]: "+T))},F=k=>{if(k)try{Promise.resolve(k()).catch(()=>{})}catch{}},I=k=>{l(k.delayTimer),k.delayTimer=void 0,k.generation++;for(let T of[...p])T.entry===k&&T.cancel()},O=(k,T,B)=>{let K=g.get(k);K||(K={active:!0,callbacks:new Set([B])},g.set(k,K),Promise.resolve(e.subscribeMessage(ie=>{if(K.active&&!C)for(let le of K.callbacks)le(ie)},T)).then(ie=>{K.active?K.unsubscribe=ie:F(ie)}).catch(()=>{if(!(!K.active||C))for(let ie of d)ie.subscription===k&&L(ie,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),K.callbacks.add(B)},U=k=>{k.defaultPrevented||k.detail?.[za]?.()},D=(k,T,B)=>{let K=_();if(!M()||!K||!k?.action||k.action==="none"||k.action==="navigate"&&!oe(k.navigation_path))return;let ie={action:"tap",config:{entity:K.config.entity,tap_action:k}},le=b();ie[ti]=()=>M()&&j(K)&&b()===le&&(!B||B()),T&&(ie[za]=T),K.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:ie}))},W=k=>typeof k=="string"?Sa(k):k&&typeof k=="object"&&Object.values(k).some(W),J=async(k,T,B,K)=>{if(!K)return T;let ie=!1,le=k.data,de=async ve=>Array.isArray(ve)?Promise.all(ve.map(de)):ve&&typeof ve=="object"?Object.fromEntries(await Promise.all(Object.entries(ve).map(async([Ne,ke])=>[Ne,await de(ke)]))):typeof ve!="string"||!Sa(ve)?ve:new Promise(Ne=>{let ke={active:!0,entry:k};p.add(ke);let We=De=>{ke.active&&(ke.active=!1,l(ke.timer),p.delete(ke),F(ke.unsubscribe),Ne(De))};ke.cancel=()=>{ie=!0,We(void 0)},ke.timer=o(ke.cancel,1e4),Promise.resolve(e.subscribeMessage(De=>{De?.error||!M()||B!==k.generation?ke.cancel():We(De?.result)},{type:"render_template",template:ve,variables:{event:{data:le},user_id:t},report_errors:!0})).then(De=>{ke.active?ke.unsubscribe=De:F(De)}).catch(ke.cancel)}),je=await de(T);return ie?(M()&&B===k.generation&&L(k,"paramètre Jinja invalide ou indisponible ; action annulée."),null):je},re=()=>{u&&(l(u.timer),u=null)},Y=()=>{for(let k of f)u&&(l(k.idleTimer),k.idleTimer=void 0),!k.idleTimer&&!k.idleFired&&!u&&!C&&(k.idleTimer=o(()=>{if(k.idleTimer=void 0,s.now()<A+k.idleAfter){Y();return}M()&&(k.idleFired=!0,v=!0,q(k,{}))},Math.max(0,A+k.idleAfter-s.now())))},ue=()=>{let k=u;if(!(!k||!M())){if(re(),!k.expected||b()===k.expected){let T=k.entry.generation;D(k.action,void 0,()=>k.entry.generation===T)}A=s.now(),Y()}},oe=k=>{if(typeof k!="string"||!k||!/^(\/|\?|#)/.test(k)||k.startsWith("//"))return null;try{let T=new URL(k,r.location.href);return T.origin===r.location.origin?T.pathname+T.search+T.hash:null}catch{return null}},Q=async k=>{if(!M())return;let{rule:T}=k,B=k.generation,K=await J(k,T.action,B,k.actionTemplate),ie=k.returnAfter||T.return_on_false,le=ie&&(T.return_mode==="action"||!!T.return_action),de=le?await J(k,T.return_action,B,k.returnTemplate):null;if(!M()||B!==k.generation||!K||le&&!de)return;let je=K.action==="navigate"?oe(K.navigation_path):null;if(K.action==="navigate"&&!je){L(k,"destination interne invalide.");return}let ve=ie?u?.entry===k?u.origin:b():void 0,Ne=k.returnAfter,ke=()=>B===k.generation;if(!ie){D(K,void 0,ke),A=s.now(),Y();return}let We=!1;D(K,()=>{if(We||!M()||B!==k.generation)return;if(We=!0,!je&&!le){L(k,"le retour précédent nécessite une action de navigation.");return}let De=le?de:{action:"navigate",navigation_path:ve,navigation_replace:!0};re(),u={entry:k,origin:ve,expected:je,action:De,deadline:Ne?s.now()+Ne:0},Ne&&(u.timer=o(ue,Ne)),A=s.now(),Y()},ke)},q=(k,T)=>{if(!M())return;I(k),k.data=T;let B=k.generation,K=k.delay;K?k.delayTimer=o(()=>{k.generation===B&&Q(k)},K):Q(k)},V=(k,T)=>{if(T?.error){I(k),k.seeded=!1,k.initial=!1,L(k,"template invalide ; aucune action exécutée.");return}let B=k.onChange?y(T?.result):h(T?.result),K=B!==null&&B!==!1,ie=k.value,le=k.seeded,de=k.initial!==!1;k.initial=!1,(K||!k.onChange)&&(k.value=B),k.seeded=!0,M()&&(K&&(le?B!==ie:de&&k.rule.fire_on_load===!0)&&q(k,{}),K||(I(k),k.rule.return_on_false&&u?.entry===k&&ue()))},G=()=>{M()&&u?.expected&&b()!==u.expected&&(re(),A=s.now(),Y())},ne=k=>{if(!(k.isTrusted===!1||!M())&&(A=s.now(),v)){v=!1;for(let T of f)T.idleFired=!1;Y()}},pe=()=>{E=!0;for(let k of d)k.seeded=!1,k.initial=!1,I(k)},se=()=>{E=!1;for(let k of d)k.seeded=!1;u?.deadline&&(l(u.timer),u.timer=o(ue,Math.max(0,u.deadline-s.now()))),A=s.now(),Y()},me=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],ee={add(k){l(z),c.add(k),fe&&k.host.addEventListener("hass-action",U),u?.deadline&&u.deadline<=s.now()&&(l(u.timer),u.timer=o(ue,0)),u||Y()},remove(k,T){c.delete(k),fe&&k.host.removeEventListener("hass-action",U),P===k&&(P=void 0),c.size||(l(z),T?ee.dispose():z=o(()=>ee.dispose(),2e4))},dispose(){if(!C){C=!0,l(z),re();for(let k of d)I(k),l(k.idleTimer);for(let k of g.values())k.active=!1,F(k.unsubscribe);for(let k of[...p])k.cancel();if(f.length)for(let k of me)r.removeEventListener(k,ne,S);fe&&(r.removeEventListener("location-changed",G),r.removeEventListener("popstate",G),r.removeEventListener("hashchange",G)),e.removeEventListener?.("disconnected",pe),e.removeEventListener?.("ready",se);for(let k of c)k.host.removeEventListener("hass-action",U);c.clear(),P=void 0,a()}}};for(let k of n){let T=k.trigger==="idle"?x(k.seconds):0,B={rule:k,number:d.length+1,generation:0,seeded:!1,onChange:k.on_change===!0,delay:x(k.delay),returnAfter:x(k.return_after),idleAfter:T,actionTemplate:W(k.action),returnTemplate:W(k.return_action)};d.push(B),k.trigger==="idle"&&f.push(B)}let fe=d.some(k=>k.returnAfter||k.rule.return_on_false),Le=!1;if(ee.start=k=>{if(!(C||Le)){if(k.hass.user?.id!==t){ee.dispose();return}Le=!0;for(let T of d)if(T.rule.trigger!=="idle"){if(T.rule.trigger==="template"){if(typeof T.rule.template!="string"||!T.rule.template.trim())continue;T.subscription="template:"+T.rule.template,O(T.subscription,{type:"render_template",template:T.rule.template,variables:{user_id:t},report_errors:!0},B=>V(T,B));continue}k.hass.user?.is_admin&&(T.subscription="event:"+T.rule.event_type,O(T.subscription,{type:"subscribe_events",event_type:T.rule.event_type},B=>{M()&&_()?.hass.user?.is_admin&&w(B?.data,T.rule.event_data)&&q(T,B.data||{})}))}}},f.length)for(let k of me)r.addEventListener(k,ne,S);return fe&&(r.addEventListener("location-changed",G),r.addEventListener("popstate",G),r.addEventListener("hashchange",G)),e.addEventListener?.("disconnected",pe),e.addEventListener?.("ready",se),ee}var Ca=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),s=r?"Code requis":"PIN required",o=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",s),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(_=>'<button type="button" data-digit="'+_+'">'+_+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let f=d.querySelector("form"),g=d.querySelector("input"),p=d.querySelector(".signature-pin-error"),x=d.querySelector("[data-reveal]"),b=d.querySelector("[data-clear]"),h=[...d.querySelectorAll("[data-digit]")],y=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=s,g.setAttribute("aria-label",o),g.placeholder=o,d.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),b.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),x.setAttribute("aria-label",c),y.setAttribute("aria-label",l),g.inputMode="none",g.readOnly=!0;let w=!1,S=!1,C=!1,z=()=>/^[0-9]+$/.test(g.value),A=()=>{g.disabled=x.disabled=w||S,h.forEach(_=>{_.disabled=w||S}),b.disabled=w||S||!g.value,y.disabled=w||S||!z()},E=()=>{g.type="password",x.setAttribute("aria-pressed","false"),x.setAttribute("aria-label",c)},u=()=>{C||(C=!0,g.value="",E(),d.open&&d.close(),d.remove(),a())},P=_=>{!w&&!S&&!C&&(g.value+=_,A(),g.focus())};h.forEach(_=>_.addEventListener("click",()=>P(_.dataset.digit))),b.addEventListener("click",()=>{g.value="",A(),g.focus()}),g.addEventListener("input",A),x.addEventListener("click",()=>{let _=g.type==="password";g.type=_?"text":"password",x.setAttribute("aria-pressed",String(_)),x.setAttribute("aria-label",_?r?"Masquer le code":"Hide PIN":c),g.focus()}),d.addEventListener("keydown",_=>{if(_.key==="Escape"){_.preventDefault(),_.stopPropagation(),u();return}w||S||_.ctrlKey||_.metaKey||_.altKey||(/^[0-9]$/.test(_.key)?(_.preventDefault(),P(_.key)):["Backspace","Delete"].includes(_.key)?(_.preventDefault(),g.value=_.key==="Delete"?"":g.value.slice(0,-1),A()):_.key==="Enter"&&_.target===g&&(_.preventDefault(),y.disabled||f.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",u);let v=_=>{let{left:M,right:L,top:F,bottom:I}=d.getBoundingClientRect();return _.target===d&&(_.clientX<M||_.clientX>L||_.clientY<F||_.clientY>I)},j=!1;d.addEventListener("pointerdown",_=>{j=v(_)}),d.addEventListener("pointercancel",()=>{j=!1}),d.addEventListener("click",_=>{let M=j&&v(_);j=!1,M&&(_.preventDefault(),_.stopPropagation(),u())}),d.addEventListener("cancel",_=>{_.preventDefault(),u()}),d.addEventListener("close",u),f.addEventListener("submit",async _=>{if(_.preventDefault(),C||w||S||!z()||!f.reportValidity())return;if(!n()){g.value="",p.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",p.hidden=!1,S=!0,A();return}w=!0,p.hidden=!0;let M=g.value;g.value="",E(),A();try{let L=await i(M);if(C)return;L?(p.textContent=L,p.hidden=!1):u()}catch{if(C)return;p.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",p.hidden=!1}finally{w=!1,C||(A(),g.focus())}}),A(),e.append(d);try{d.showModal(),g.focus()}catch{u()}return{dialog:d,dismiss:u}},ni=`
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
`;var ft=new WeakMap,Ea=["hass-action","hass-more-info"];function Ma(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function ii(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var ys=[...new Set([...ni.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function vs(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of ys)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=ni,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function La(e,t,n,i){let{host:a,options:r,user:s}=e,{index:o,available:l}=ii(a,t);if(!l)return;if(!Ma(r,s,o))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:d}=vs(a),f=e.hass.language||e.hass.locale?.language||"en",g=f.startsWith("fr"),p=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?ei(String(r.code)):null),x={};return e.pending=x,new Promise((b,h)=>{let y=()=>{let C=ii(a,t);return ft.get(a)===e&&e.pending===x&&C.available&&C.index===o&&(!i||i())&&(!a.hass||a.hass.user?.id===s&&a.hass.connection===e.connection)};x.current=y;let S=Ca({root:c,lang:f,available:y,onDismiss:()=>{e.pending===x&&(e.pending=void 0),d.remove(),b()},onSubmit:C=>{if(typeof p!="string"||!/^[a-f0-9]{64}$/i.test(p))return g?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(ei(C)!==p.toLowerCase())return g?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!y())return g?"Commande expirée.":"Action expired.";try{b(n())}catch(z){h(z)}}});x.dismiss=S.dismiss})}function Na(e,t,n){let i=ft.get(e);return i?La(i,t??e,n):n()}function ai(e){let t=ft.get(e);if(t){ft.delete(e),t.pending?.dismiss();for(let n of Ea)e.removeEventListener(n,t.intercept,!0)}}function Pa(e,t,n){let i=t.pin,a=ft.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(ai(e),!i||i.enabled===!1)return;let r=new WeakSet,s={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};s.intercept=o=>{if(r.delete(o))return;let l=o.composedPath()[0],{index:c}=ii(e,l);if(!Ma(i,s.user,c))return;o.preventDefault(),o.stopImmediatePropagation();let d=structuredClone(o.detail);if(d&&typeof d=="object")for(let f of Object.getOwnPropertySymbols(o.detail))d[f]=o.detail[f];La(s,l,()=>{let f=new CustomEvent(o.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});r.add(f),l.dispatchEvent(f)},d?.[ti])},ft.set(e,s);for(let o of Ea)e.addEventListener(o,s.intercept,!0)}var ja=`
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
.editing { padding:0 3px 3px }
fieldset,.slot-editor,.confirm { margin:0; padding:0; border:0; min-width:0; display:grid; grid-template-columns:minmax(0,1fr); gap:8px }
legend { padding:6px 0 12px }
.slot-heading,.profile-heading,.fixed-value { display:flex; gap:7px; align-items:center; min-width:0 }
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
.profile-heading,.fixed-value { justify-content:space-between }
.profile-heading .choice { background:none; display:flex; align-items:center; min-height:28px; gap:4px; padding-inline:4px }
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
@media (pointer:coarse) {
  .day { min-height:38px }
  .slot,.check,.icon-button,.slot-actions button { min-height:var(--signature-control-touch-height,44px) }
  .profile-heading .choice { min-height:40px; margin-block:-5px }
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
  .profile-grid { grid-template-columns:repeat(2,minmax(0,1fr)) }
  .slot-heading { flex-wrap:wrap }
  .time-field ha-icon { display:none }
}
@container (max-width:270px) {
  .header { flex-wrap:wrap }
  .title { flex-basis:50% }
  .slot { grid-template-columns:9px 1fr auto }
  .profile { grid-column:2; justify-self:start; text-align:start }
  .slot ha-icon { grid-column:3; grid-row:1/3 }
  .summary,.targets,.times { grid-template-columns:1fr; gap:8px }
  .next { border:0 }
  .edit-footer { flex-direction:column; align-items:stretch }
}
`;function rt(e,t,n,i,a){let r=m("button",t,e);return a?(r.setAttribute("aria-label",n),r.title=n,r.append(X("mdi:"+a))):N(r,n),r.onclick=i,r}function ri(e,t,n,i,a=!1){let r=m("div","time-field",e);N(m("span","caption",r),t);let s=m("div","digits",r);function o(f,g,p){s.childElementCount&&N(m("span",null,s),":");let x=m("select",null,s);x.setAttribute("aria-label",t+" · "+f);for(let b=0;b<g;b++)x.add(new Option(String(b).padStart(2,"0"),b));return x.value=p,x}let l=o(i("heures","hours"),a?25:24,Math.floor(n/3600)),c=o(i("minutes","minutes"),60,Math.floor(n%3600/60)),d=n%60?o(i("secondes","seconds"),60,n%60):null;return r.append(X("mdi:clock-outline")),r.onclick=f=>{if(!f.target.closest("select")){l.focus();try{l.showPicker?.()}catch{}}},()=>{for(let f of d?[c,d]:[c])f.disabled=l.value==="24",f.disabled&&(f.value=0);return Number(l.value)*3600+Number(c.value)*60+Number(d?.value||0)}}function oi(e,t,n=!1){let i=m("label","check",e),a=m("input",null,i);return a.type="checkbox",a.checked=n,N(m("span",null,i),t),a}function ws(e,t){if(e===Ye)return t("Journée entière","All day");if(e%60)return Me(e);let n=e%3600/60;return e<3600?n+" min":Math.floor(e/3600)+" h"+(n?" "+String(n).padStart(2,"0"):"")}var Ta={home:"home-outline",idle:"leaf",night:"weather-night",away:"door-open",humidite:"water-outline",fixed:"thermometer"};function _s(e,{row:t,t:n,reading:i,temp:a,bounds:r},s){let o=t.block?.data?.target,l=typeof o=="string"&&Object.hasOwn(He,o),c=t.block?l?o:typeof o=="number"?"fixed":o===void 0?"none":"custom":"home",d=c,f=m("div","profile-heading",e),g=n("Profil","Profile");N(m("strong",null,f),g);let p=m("div","profile-grid",e);p.setAttribute("role","group"),p.setAttribute("aria-label",g);let x=[];function b(_,M,L){let F=rt(_,"choice","",()=>{d=M,s()});F.dataset.tone=M,Ta[M]&&F.append(X("mdi:"+Ta[M])),N(m("span","choice-name",F),L);let I=X("mdi:check");return I.className="tick",F.append(I),x.push(F),F}let h=n("Sans profil","No profile");b(f,"none",h);for(let[_,M]of Object.entries(He)){let L=b(p,_,n(...M)),F=i(_);Number.isFinite(F)&&N(m("strong",null,L),a(F))}let y=b(p,"fixed",n("Fixe","Fixed")),w=m("strong",null,y);c==="custom"&&b(p,"custom",String(o));let S=m("div","fixed-value",e),C=n("Température fixe","Fixed temperature");N(m("span","caption",S),C);let z=m("div","adjust",S),A=rt(z,"decrease",n("Diminuer","Decrease"),()=>v(-1),"minus"),E=m("input",null,z);E.type="number",E.inputMode="decimal",E.step="any",E.min=r.min,E.max=r.max,E.setAttribute("aria-label",C+" ("+r.unit+")");let u=[i(c),r.current,i("home")].find(_=>Number.isFinite(_)&&_>=r.min&&_<=r.max);E.value=typeof o=="number"?o:u??"",N(m("span",null,z),r.unit);let P=rt(z,"increase",n("Augmenter","Increase"),()=>v(1),"plus");function v(_){let M=Number.isFinite(E.valueAsNumber)?E.valueAsNumber+_*r.step:r.min;E.value=Math.max(r.min,Math.min(r.max,Number(M.toFixed(3)))),s()}return{originalName:l?n(...He[o]):c==="fixed"?a(o):c==="custom"?String(o):h,read(){for(let M of x)M.setAttribute("aria-pressed",String(M.dataset.tone===d));S.hidden=d!=="fixed";let _=E.valueAsNumber;if(N(w,Number.isFinite(_)?a(_):"—"),A.disabled=_<=r.min,P.disabled=_>=r.max,d==="fixed"){if(!Number.isFinite(_)||!E.validity.valid)throw Error();return _}return d==="custom"?o:d==="none"?void 0:d}}}function ks(e,t,n){let{row:i,blocks:a,dayNames:r,day:s,t:o}=t,l=m("div","slot-heading",e);N(m("strong",null,l),r[s]);let c=m("span","caption",l),d=m("div","slot-actions",l),f=m("div","slot-editor",e),g=m("div","times",f),p=ri(g,o("Début","Start"),i.start,o),x=ri(g,o("Fin","End"),i.end,o,!0),b=_s(f,t,n),h=a[i.index-1],y=a[i.index+1],w=h&&_e(h.to)===i.start,S=y&&_e(y.from)===i.end,C=w||S?oi(f,o("Ajuster les créneaux voisins","Adjust adjacent slots"),!0):null,z=oi(f,""),A=!1;z.oninput=()=>{A=!0};let E=m("div","confirm",e),u="edit",P;function v(j){if(u=j,f.hidden=d.hidden=u!=="edit",E.replaceChildren(),u==="split"){let _=Math.floor((i.start+i.end)/120)*60;P=ri(E,o("Heure de séparation","Split time"),_,o),N(m("div","pending-action",E),o("Les deux créneaux garderont le même profil.","Both slots will keep the same profile."))}u==="delete"&&N(m("strong",null,E),o("Supprimer ce créneau ?","Delete this slot?")),n()}if(i.block){if(i.end-i.start>=120){let j=rt(d,"split",o("Diviser le créneau","Split slot"),()=>v("split"),"content-cut");N(m("span",null,j),o("Diviser","Split"))}rt(d,"delete",o("Supprimer le créneau","Delete slot"),()=>v("delete"),"trash-can-outline")}return{back:()=>u==="edit"?t.cancel():v("edit"),read(j){if(N(j,u==="delete"?o("Supprimer","Delete"):u==="split"?o("Diviser","Split"):o("Enregistrer","Save")),j.classList.toggle("danger",u==="delete"),u!=="edit"&&N(c,Me(i.start)+" – "+Me(i.end)),u==="delete")return a.filter((J,re)=>re!==i.index);if(u==="split"){let J=P();if(!(i.start<J&&J<i.end))throw Error();let re=a.slice();return re.splice(i.index,1,{...i.block,to:Me(J)},{...i.block,from:Me(J)}),re}let _=p(),M=x();N(c,i.block?M>_?ws(M-_,o):"—":o("Nouveau créneau","New slot"));let L=b.read(),F=_>i.start,I=M<i.end,U=i.block&&_>=i.start&&M<=i.end&&_<M&&(F||I)&&L!==i.block.data?.target,D=w&&_!==i.start||S&&M!==i.end;if(z.parentElement.hidden=!U,U){A||(z.checked=!D||F&&I);let J=F&&I?o("avant et après","before and after"):F?o("avant","before"):o("après","after");N(z.nextElementSibling,o("Garder ","Keep ")+b.originalName+" "+J)}let W=U&&z.checked;return C&&(C.parentElement.hidden=W||!D),ba(a,i.index,_,M,L,{link:!!C?.checked,keep:W})}}}function Ia(e,t){let{week:n,day:i,row:a,dayNames:r,t:s,zone:o,preview:l,cancel:c,submit:d}=t,f=m("div","editing",e),g=m("fieldset",null,f),p=n[Ie[i]],x,b=c;if(a){g.setAttribute("aria-label",r[i]);let C=ks(g,{...t,blocks:p},S);x=()=>({[Ie[i]]:C.read(w)}),b=C.back}else{N(m("legend",null,g),r[i]+" · "+s("Copier la journée","Copy day")),N(m("div","pending-action",g),s("Remplacer les jours sélectionnés","Replace the selected days"));let C=m("div","targets",g),z=Ie.map((A,E)=>E!==i&&oi(C,r[E]));x=()=>Object.fromEntries(Ie.filter((A,E)=>z[E]?.checked).map(A=>[A,p]))}let h=m("div","validation",g);h.setAttribute("role","status");let y=m("div","edit-footer",g);rt(y,"cancel",s("Annuler","Cancel"),b);let w=rt(y,"save",s("Enregistrer","Save"),()=>{let C=S();!C||w.disabled||d(C,w,g,h)});function S(){try{let C=x(),z={...n,...C},A=tn(o),E=j=>at(j[Ie[A.day]]).find(_=>_.start<=A.time&&_.end>A.time).block,u=E(n),P=E(z),v=!!u!=!!P||u?.data?.target!==P?.data?.target;return N(h,v?s("Le créneau actif change. Le chauffage peut repasser en Auto.","The current slot changes. Heating may switch back to Auto."):""),l(z),w.disabled=!Object.keys(C).length||JSON.stringify(z)===JSON.stringify(n),z}catch{l(n),w.disabled=!0,N(h,s("Vérifie les horaires, les chevauchements et la température.","Check the times, overlapping slots and temperature."))}}return g.oninput=g.onchange=S,S(),f}var rn=new WeakMap,zs=[["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"],["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]],Fa=e=>e/Ye*100+"%",Oa=e=>{let t=e?.data?.target;return e?typeof t=="number"?"fixed":Object.hasOwn(He,t)?t:"custom":"gap"},Mt=e=>!!e&&!["unknown","unavailable"].includes(e.state),qa=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function si(e,t,n,i,a){let r=m("button","icon-button "+t,e);return r.append(X("mdi:"+n)),r.setAttribute("aria-label",i),r.title=i,r.onclick=a,r}function Ss(e,t,n,i){let a=e.host,r=t.entity,s=qa(i),o=(k,T)=>s?T:k,l=zs[s],c=i.config?.time_zone,d=i.config?.unit_system?.temperature||"°C",f=Se(i,2).format,g=k=>f(k)+" "+d,p=k=>t[Qn(k)],x=k=>{if(!k)return o("Hors plage","Outside schedule");let T=k.data?.target;if(typeof T=="number")return g(T);if(!Object.hasOwn(He,T))return String(T??o("Actif","Active"));let B=p(T);return He[T][s]+(Number.isFinite(B)?" · "+g(B):"")},b,h,y,w,S,C,z,A,E,u,P,v=m("style");N(v,ja);let j=m("ha-card","schedule");e.replaceChildren(v,j);let _=m("div","header",j),M=X("mdi:calendar-clock");m("span","icon",_).append(M);let L=m("div","title",_),F=m("div","name",L),I=m("div","caption",L),O=m("div","setpoint",_),U=si(_,"refresh","refresh",o("Actualiser","Refresh"),me);a.closeSchedule&&si(_,"close","close",o("Fermer","Close"),a.closeSchedule);let D=m("div","summary",j),W=m("div","current",D),J=m("div","next",D),re=m("div","notice",j);re.setAttribute("role","status");let Y=m("div","week",j),ue=m("div","axis",Y);for(let k of[0,6,12,18,24])N(m("span",null,ue),k+" h");let oe=Ie.map((k,T)=>{let B=m("button","day",Y);B.setAttribute("aria-label",l[T]),B.onclick=()=>{y=T,se()},N(m("span","weekday",B),l[T].slice(0,3));let K=m("span","track",B);return{button:B,track:K}}),Q=m("div","detail",j);function q(k){b=k,h=k&&Ie.map(T=>at(k.week[T]))}function V(k){k.forEach((T,B)=>{let{button:K,track:ie}=oe[B];K.setAttribute("aria-pressed",String(B===y)),K.disabled=!!w,K.toggleAttribute("data-today",B===u.day),ie.replaceChildren();for(let{start:le,end:de,block:je}of T){let ve=m("span","segment",ie);ve.style.width=Fa(de-le),ve.dataset.tone=Oa(je),ve.title=Me(le)+" – "+Me(de)+" · "+x(je)}B===u.day&&(m("span","marker",ie).style.left=Fa(u.time))})}function G(k){let{active:T,next:B,day:K,offset:ie}=ha(k,u);if(W.replaceChildren(),J.replaceChildren(),N(m("span","caption",W),o("Prévu maintenant","Scheduled now")),N(m("strong",null,W),x(T.block)),B){let le=Me(B.start),de=ie?(ie===1?o("Demain","Tomorrow"):l[K])+" · "+le:o("À ","At ")+le;N(m("span","caption",J),de),N(m("strong",null,J),x(B.block))}else N(m("span","caption",J),o("Prochain changement","Next change")),N(m("strong",null,J),o("Aucun","None"))}function ne(){return b?.source&&nn(i,r)&&!a.preview&&!a.editMode}function pe(k){Q.replaceChildren();let T=m("div","bar",Q);N(m("strong",null,T),l[y]),ne()?k.some(B=>B.block)&&si(T,"copy","content-copy",o("Copier la journée","Copy day"),()=>ee()):N(m("span","caption",T),o("Lecture seule","Read only"));for(let B of k){let{start:K,end:ie,block:le}=B,de=m(ne()?"button":"div","slot",Q);de.dataset.tone=Oa(le),u.day===y&&K<=u.time&&ie>u.time&&de.setAttribute("aria-current","time"),m("span","dot",de),N(m("span","hours",de),Me(K)+" – "+Me(ie)),N(m("span","profile",de),x(le)),ne()&&(de.append(X(le?"mdi:pencil-outline":"mdi:plus")),de.onclick=()=>ee(B))}}function se(){let k=!w&&y===u?.day;u=tn(c);let T=i.states?.[r],B=i.states?.[t.climate_entity];if(M.icon=t.icon||"mdi:calendar-clock",typeof i.themes?.darkMode=="boolean"&&(j.style.colorScheme=i.themes.darkMode?"dark":"light"),N(F,t.name||T?.attributes?.friendly_name||r||o("Planning","Schedule")),N(I,o("Planning hebdomadaire","Weekly schedule")),O.hidden=!t.climate_entity,!O.hidden){let le=B?.attributes?.temperature,de=Mt(B)?B.state==="off"?o("Arrêt","Off"):Number.isFinite(le)?g(le):"—":"—";O.replaceChildren(),N(m("span","caption",O),o("Consigne","Setpoint")),N(m("strong",null,O),de)}let K=Mt(T)&&!!b;if(Y.toggleAttribute("data-editing",w==="slot"),Y.hidden=Q.hidden=D.hidden=!K,U.disabled=z||!!w,N(re,r?Mt(T)?E?o("Lecture impossible. Réessaie avec Actualiser.","Cannot read the schedule. Try refreshing."):b?"":o("Chargement…","Loading…"):o("Planning indisponible","Schedule unavailable"):o("Choisis une entité de planning.","Select a schedule entity.")),!K)return;(y==null||k)&&(y=u.day);let ie=[b,t,y,u.day,Math.floor(u.time/60),!!ne(),T];P&&ie.every((le,de)=>le===P[de])||(P=ie,G(h),!w&&(V(h),pe(h[y])))}async function me(){if(!(C||w||z||!Mt(i.states?.[r]))){z=!0,E=!1,se();try{q(await ya(i,r))}catch{q(void 0),E=!0}finally{z=!1,C||se()}}}function ee(k){if(!ne()||S||z)return;w=k?"slot":"copy",P=void 0,Y.toggleAttribute("data-editing",!!k),U.disabled=!0,Q.replaceChildren();let T=i.states?.[t.climate_entity]?.attributes,B={unit:d,min:T?.min_temp??(d==="°F"?45:10),max:T?.max_temp??(d==="°F"?95:35),step:T?.target_temp_step>0?Number(T.target_temp_step):d==="°F"?1:.5,current:T?.temperature};Ia(Q,{week:b.week,day:y,row:k,dayNames:l,t:o,reading:p,temp:g,bounds:B,zone:c,preview:ie=>V(Ie.map(le=>at(ie[le]))),cancel:()=>{w=!1,P=void 0,se()},submit:(ie,le,de,je)=>Na(a,le,async()=>{if(S||C||!ne()||!le.isConnected)return;S=de.disabled=!0;let ve=()=>!C&&ne()&&Mt(i.states?.[r])&&le.isConnected;try{let Ne=await va(i,r,b.source,ie,ve);if(!ve())return;if(Ne.conflict){N(je,o("Planning modifié ailleurs. Annule puis actualise avant de réessayer.","Schedule changed elsewhere. Cancel and refresh before retrying."));return}q(Ne),w=!1,se()}catch{C||N(je,o("Enregistrement impossible. Vérifie le planning et tes droits.","Could not save. Check the schedule and your permissions."))}finally{S=de.disabled=!1}})}).scrollIntoView({block:"nearest"})}function fe(){C||(document.hidden||se(),A=setTimeout(fe,6e4-Date.now()%6e4+25))}function Le(){document.hidden||(se(),me())}return document.addEventListener("visibilitychange",Le),fe(),me(),{rawConfig:n,lang:s,zone:c,unit:d,user:i.user,update(k,T){let B=i.states?.[r];i=k,t=T,w&&!ne()&&(w=!1,P=void 0),se(),B!==i.states?.[r]&&me()},dispose(){C=!0,clearTimeout(A),document.removeEventListener("visibilitychange",Le)}}}function $a(e,t,n,i=t){let a=rn.get(e),r=qa(n);!a||a.rawConfig!==i||a.lang!==r||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin?(a?.dispose(),rn.set(e,Ss(e,t,i,n))):a.update(n,t)}function Wa(e){rn.get(e)?.dispose(),rn.delete(e)}var Da=pt+`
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
`;var on=new WeakMap,As=1,Cs=2,Es=4,Ms=8,Ls=new Set(["unavailable","unknown"]),li={open_cover:{direction:"opening",state:"open",end:100,feature:As},close_cover:{direction:"closing",state:"closed",end:0,feature:Cs}};function Ns(e){let t=e?.state??"unavailable",n=!!e&&!Ls.has(t),i=e?.attributes,a=H(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,s=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:s,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(s&Es)}}function ci(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var Ps={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function js(e){let t=m("div","illustrated-cover",e),n=m("div","window-frame",t),i=m("div","window-glass",n);i.setAttribute("aria-hidden","true"),m("span","window-bar",i),m("span","window-slats",i);let a=m("div","scale window-scale",n),r=m("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(s,o,l){r.min=String(s),r.max=String(o),r.step=String(l)},paint(s,o,l){l||(r.value=String(s)),r.setAttribute("aria-valuetext",o)}}}function Ts(e,t,n){let i=e.host,a=t.entity,r=he(n),s=m("style");s.textContent=Da;let o=m("ha-card","cover");e.replaceChildren(s,o);let l=m("div","heading-row",o),c=m("button","heading",l),d=m("span","icon-box",c),f=X("mdi:window-shutter");m("span","icon",d).append(f);let g=Yt(l,d,i,t.mode_badge?.tap_action),p=m("span","words",c),x=m("span","name",p),b=m("span","subtitle",p),h=t.variant==="illustrated"?js(o):null;o.toggleAttribute("data-illustrated",!!h);let y=m("div","controls",o),w=m("button","step",y);w.append(X("mdi:chevron-down"));let S=m("button","position",y),C=m("span","setpoint",S),z=m("span","reading",C),A=m("span","unit",C),E=X("mdi:stop");E.classList.add("stop"),S.append(E);let u=m("button","step",y);u.append(X("mdi:chevron-up"));let P=h??Xe(o),{scale:v,input:j}=P;P.setBounds(0,100,1);let _,M,L,F,I,O,U;function D(){let oe=U??I?.position??M.position,Q=oe!=null?`${oe} %`:Ps[M.state]?.[L?0:1]??"—";if(N(z,oe??Q),N(A,oe==null?"":"%"),C.toggleAttribute("data-text",oe==null),o.toggleAttribute("data-open",oe>0||M.moving||M.state==="open"),o.toggleAttribute("data-moving",M.moving),o.toggleAttribute("data-ruler",M.positionControl),h){let V=oe??(M.state==="open"?100:M.state==="closed"?0:null);h.frame.toggleAttribute("data-position-known",V!=null),h.frame.style.setProperty("--opening",`${V??100}%`)}u.disabled=!!I||!ci(M,li.open_cover),w.disabled=!!I||!ci(M,li.close_cover);let q=M.moving&&!!(M.features&Ms);E.hidden=!q,S.disabled=!q||I?.service==="stop_cover",S.setAttribute("aria-label",q?`${L?"Arrêter":"Stop"} · ${Q}`:Q),v.hidden=!M.positionControl,j.disabled=v.hidden||!!I,v.hidden||P.paint(oe,Q,U!=null)}function W(){clearTimeout(O),I=void 0}function J(oe,Q,q){U=void 0,xe(_,i,a,{action:"perform-action",perform_action:`cover.${oe}`,target:{entity_id:a},...q==null?{}:{data:{position:q}}},Q)!==!1&&(W(),I={service:oe,position:q,before:M},O=setTimeout(()=>{W(),D()},5e3)),D()}function re(oe,Q){let q=li[oe];I||!ci(M,q)||(M.features&q.feature?J(oe,Q):J("set_cover_position",Q,q.end))}w.addEventListener("click",()=>re("close_cover",w)),u.addEventListener("click",()=>re("open_cover",u)),S.addEventListener("click",()=>{S.disabled||J("stop_cover",S)}),j.addEventListener("input",()=>{j.disabled||!Number.isInteger(j.valueAsNumber)||(U=j.valueAsNumber,D())}),j.addEventListener("change",()=>{let oe=j.valueAsNumber;!j.disabled&&Number.isInteger(oe)&&oe>=0&&oe<=100&&(oe!==M.position||M.moving)?J("set_cover_position",j,oe):Y()});function Y(){U=void 0,D()}j.addEventListener("blur",Y),j.addEventListener("pointercancel",Y);function ue(oe,Q){_=oe;let q=_.states?.[a];if(M=Ns(q),M.positionControl||(U=void 0),I){let{service:G,before:ne}=I;(!M.available||M.features!==ne.features||M.state!==ne.state||G!=="stop_cover"&&M.position!==ne.position)&&W()}L=(_.locale?.language||_.language||"").startsWith("fr");let V=String(Q.name||q?.attributes?.friendly_name||a||(L?"Volet":"Cover"));N(x,V),N(b,Q.subtitle),b.hidden=!Q.subtitle,c.disabled=!a,c.setAttribute("aria-label",[V,Q.subtitle].filter(Boolean).join(" · ")),ae(c,_,i,a,{...Q,tap_action:Q.tap_action??{action:"more-info"}}),j.setAttribute("aria-label",`Position · ${V}`),w.setAttribute("aria-label",L?"Fermer":"Close"),u.setAttribute("aria-label",L?"Ouvrir":"Open"),typeof _.themes?.darkMode=="boolean"&&(o.style.colorScheme=_.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",te(Q.color,"")),f.style.color=te(Q.icon_color,""),f.icon=Q.icon||q?.attributes?.icon||(M.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),g(_,Q,L),F?.remove(),F=be(_,Q,r),F&&d.append(F),ze(o,_,Q,r),D()}return{rawConfig:n,variant:t.variant,card:o,update:ue,dispose:W}}function Ba(e,t,n,i=t){let a=on.get(e);(!a||a.rawConfig!==i||a.variant!==t.variant||a.card.parentNode!==e)&&(a?.dispose(),a=Ts(e,t,i),on.set(e,a)),a.update(n,t)}function Ra(e){on.get(e)?.dispose(),on.delete(e)}var Va=pt+`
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
`;var ln=new WeakMap,ui={action:"more-info"},Is={tap_action:{action:"toggle"},hold_action:ui},Ha=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],sn=e=>!!e&&!["unknown","unavailable"].includes(e.state),di=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function Ka(e){let t=m("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,s)=>{t.disabled=!sn(r),t.setAttribute("aria-label",s),t.setAttribute("aria-checked",String(r?.state==="on")),ae(t,n,i,a,Is)}}function Fs(e,t,n){let i=m("section","light",e),a=m("div","device-row",i),r=m("button","heading",a),s=X("mdi:lightbulb-outline");m("span","icon",r).append(s);let o=m("span","name",r),l=m("div","palette",a),c=Ka(a);l.setAttribute("role","group");let d,f,g=di(Ha[2][2]);function p(h,y){!sn(f)||!Ot(f)||xe(d,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:h}},y)}let x=Ha.map(([h,y,w])=>{let S=m("button","swatch",l),C=di(w);return S.style.setProperty("--swatch",C),S.addEventListener("click",()=>p(w,S)),{button:S,hex:C,fr:h,en:y}}),b=m("input","color-picker",m("label","swatch custom-color",l));return b.type="color",b.value=g,b.addEventListener("change",()=>{let h=b.value.slice(1).match(/../g).map(y=>Number.parseInt(y,16));p(h,b),b.value=g}),(h,y)=>{d=h;let w=f;f=d.states?.[n];let S=y?"Lumière":"Light",C=st(f),z=C&&di(C);f!==w&&z&&(g=z,b.value=z);let A=f?.state==="on";i.style.setProperty("--tone",A?z||"var(--yellow-color,#d89a43)":"var(--quiet)"),s.icon=A?"mdi:lightbulb-on":"mdi:lightbulb-outline",N(o,S),ae(r,d,t,n,{tap_action:ui}),c(d,t,n,f,S),l.hidden=!Ot(f),l.setAttribute("aria-label",y?"Couleurs de la lumière":"Light colors");for(let{button:E,hex:u,fr:P,en:v}of x)E.disabled=!sn(f),E.setAttribute("aria-label",y?P:v),E.setAttribute("aria-pressed",String(z===u));b.disabled=!sn(f),b.setAttribute("aria-label",y?"Choisir une autre couleur":"Choose another color")}}function Os(e,t){let n=e.host,i=t.entity,a=he(t),r=m("style");r.textContent=Va;let s=m("ha-card","humidifier");e.replaceChildren(r,s);let o=m("div","device-row",s),l=m("button","heading",o),c=m("span","icon-box",l),d=X("mdi:air-humidifier");m("span","icon",c).append(d);let f=m("span","name",l),g=Ka(o),p=m("output","setpoint",s),x=m("span","",p);N(m("span","unit",p),"%");let b=Xe(s),{scale:h,input:y}=b,w=m("div","bounds",s);w.setAttribute("aria-hidden","true");let S=m("span","",w),C=m("span","",w),z=t.light_entity&&Fs(s,n,t.light_entity),A,E,u,P,v,j,_,M=U=>`${j(U)} %`;function L(){let U=u??P??E?.value;p.hidden=U==null,U!=null&&N(x,j(U));let D=!!E&&E.min<E.max;h.hidden=w.hidden=!D,y.disabled=!D||P!=null,D&&(N(S,M(E.min)),N(C,M(E.max)),b.paint(U,M(U),u!=null))}function F(){clearTimeout(v),P=void 0}y.addEventListener("input",()=>{y.disabled||!Number.isFinite(y.valueAsNumber)||(u=y.valueAsNumber,L())}),y.addEventListener("change",()=>{let U=y.valueAsNumber;u=void 0,!y.disabled&&Number.isFinite(U)&&U!==E.value&&U>=E.min&&U<=E.max&&xe(A,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:U}},y)!==!1&&(P=U,v=setTimeout(()=>{F(),L()},5e3)),L()});let I=()=>{u=void 0,L()};y.addEventListener("blur",I),y.addEventListener("pointercancel",I);function O(U){A=U;let D=A.states?.[i],J=(A.locale?.language||A.language||"en").startsWith("fr");j=Se(A,2).format;let re=t.name||D?.attributes?.friendly_name||i||(J?"Humidificateur":"Humidifier");N(f,re),l.disabled=!i,ae(l,A,n,i,{...t,tap_action:t.tap_action??ui}),g(A,n,i,D,re);let Y=J?"Consigne d’humidité":"Target humidity";p.setAttribute("aria-label",Y),y.setAttribute("aria-label",Y),d.icon=t.icon||D?.attributes?.icon||(D?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),s.toggleAttribute("data-on",D?.state==="on"),typeof A.themes?.darkMode=="boolean"&&(s.style.colorScheme=A.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",te(t.color,"")),d.style.color=te(t.icon_color,"");let ue=E;E=Gn(D),!E||ue?.min!==E.min||ue?.max!==E.max||ue?.step!==E.step?(u=void 0,F(),E&&b.setBounds(E.min,E.max,E.step)):ue.value!==E.value&&F(),z?.(A,J),_?.remove(),_=be(A,t,a),_&&c.append(_),ze(s,A,t,a),L()}return{config:t,card:s,update:O,dispose:F}}function Ua(e,t,n){let i=ln.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Os(e,t),ln.set(e,i)),i.update(n)}function Ja(e){ln.get(e)?.dispose(),ln.delete(e)}var gt=`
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
`;function ht(e,t,n){if(!t.length)return[];let i=m("div","reading-sections",e);return t.map(a=>{let r=m(a.collapsible?"details":"section","reading-section",i),s=a.layout==="tile"&&!a.collapsible&&!!a.name;r.classList.toggle("section-tile",s),r.classList.toggle("section-inline",a.layout==="inline");let o=m(a.collapsible?"summary":"h3","section-title",r),l=m("span","section-caption",o);if(a.icon){let g=m("span","section-icon",l);g.append(X(a.icon)),r.style.setProperty("--section-tone",te(a.color,"var(--quiet)")),r.classList.add("with-icon"),s&&r.prepend(g)}let c=m("span",null,l);a.collapsible?(o.classList.add("section-summary"),o.append(X("mdi:chevron-right"))):o.hidden=!a.name;let d=m("div","section-items",r),f=a.items.map(g=>{let p=m(g.tap_action||g.entity&&n?"button":"div","section-reading",d),x=m("span","reading-dot",p);x.setAttribute("aria-hidden","true");let b=m("span","reading-name",p),h=m("span","reading-state",p);return g.tap_action&&!g.entity&&(p.classList.add("reading-action"),p.append(X("mdi:chevron-right"))),{row:p,dot:x,name:b,value:h}});return{title:c,rows:f,defaultAction:n,tile:s}})}function qs(e,t){if(t.state!=null)return t.state;if(!t.entity)return"";let n=e.states[t.entity],i=t.attribute?n?.attributes[t.attribute]:n?.state;if(i==null||["unknown","unavailable"].includes(i))return"—";let a=we(e,t.entity,t.attribute);return!a.numeric||t.unit==null?a.text:[a.value,t.unit].filter(Boolean).join(" ")}function bt(e,t,n,i){e.forEach(({title:a,rows:r,defaultAction:s,tile:o},l)=>{let c=t.sections[l];N(a,c.name),r.forEach(({row:d,dot:f,name:g,value:p},x)=>{let b=c.items[x],h=n.states[b.entity],y=b.name??(b.state==null?h?.attributes.friendly_name??b.entity:""),w=qs(n,b);N(g,y),g.hidden=o||!y,N(p,w),p.hidden=w==null||w==="",o&&d.localName==="button"&&d.setAttribute("aria-label",[y||c.name,w].filter(Boolean).join(" · ")),f.hidden=!b.color,b.color&&d.style.setProperty("--reading-tone",te(b.color,"var(--quiet)")),b.tap_action?ae(d,n,i,b.entity,b):b.entity&&s&&ae(d,n,i,b.entity,{...b,tap_action:s})})})}var Ga=gt+`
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
`;var pi=new WeakMap,Xa=new WeakMap,$s=new Set(["pause","resume","stop"]),Ya=Object.freeze({}),nr=new Set(["unknown","unavailable","offline"]),Za={running:["Impression","Printing"],pause:["En pause","Paused"],prepare:["Préparation","Preparing"],slicing:["Tranchage","Slicing"],init:["Initialisation","Starting"],idle:["Au repos","Idle"],finish:["Terminée","Complete"],failed:["Échec","Failed"],canceled:["Arrêtée","Stopped"],offline:["Hors ligne","Offline"],unavailable:["Indisponible","Unavailable"],unknown:["Inconnu","Unknown"]},mi={printing:"running",paused:"pause",preparing:"prepare",completed:"finish",finished:"finish",cancelled:"canceled",stopped:"canceled",error:"failed"},Ws=[["nozzle_entity","Buse","Nozzle","nozzle_target_entity"],["bed_entity","Plateau","Bed","bed_target_entity"],["chamber_entity","Enceinte","Chamber","chamber_target_entity"]],Ds=[["finish","Fin","Finished"],["duration","Durée","Duration"],["weight","Filament prévu","Planned filament"]],fi=new Set(["running","prepare","slicing","init","pause"]),Qa=/^(?:unknown|unavailable|empty|none|\?)$/i,Bs={s:1/60,min:1,h:60,d:1440},cn={action:"more-info"},Rs={tap_action:cn},Vs={action:"toggle"},xt=e=>!!e&&!nr.has(e.state),Lt=e=>!!e&&e!=="none"&&e.action!=="none";function Fe(e,t=""){return m("button",("entity-info "+t).trim(),e)}function Nt(e,t){let n=e?.[t];if(n?.platform!=="bambu_lab"||!n.device_id)return Ya;let i=Xa.get(e);if(!i){i=new Map;for(let[a,r]of Object.entries(e)){let{device_id:s,platform:o,translation_key:l}=r;if(!s||o!=="bambu_lab")continue;let c=a.startsWith("button.")&&$s.has(l),d=a.startsWith("image.")&&l==="cover_image";!c&&!d||(i.has(s)||i.set(s,{}),i.get(s)[l]??=a)}Xa.set(e,i)}return i.get(n.device_id)??Ya}function gi(e,t){let n=H(e?.state),i=Bs[e?.attributes?.unit_of_measurement??"min"];return n===null||n<0||!Number.isFinite(i)?null:ir(Math.round(n*i),t)}function ir(e,t){let n=Math.floor(e/60),i=new Intl.NumberFormat(t),a=e%60;return[n&&i.format(n)+" h",(a||!n)&&i.format(a)+" min"].filter(Boolean).join(" ")}function ar(e,t,n){let i=e?.state;if(/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(i))return i;let a=Date.parse(i);if(!Number.isFinite(a))return null;let r=t.locale?.time_zone==="local"?void 0:t.config?.time_zone,s=t.locale?.time_format,o=s==="12"?!0:s==="24"?!1:void 0;return new Intl.DateTimeFormat(n,{hour:o===!1?"2-digit":"numeric",minute:"2-digit",timeZone:r,hour12:o}).format(a)}function er(e){let t=e?.state;return/^\d{4}-\d{2}-\d{2}[T ]/.test(t)?Date.parse(t):NaN}function Hs(e){let t=e?.attributes;if(!xt(e))return{kind:"unavailable"};if(t?.empty===!0||e.state.toLowerCase()==="empty")return{kind:"empty"};let n=t?.color,i=/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(n)&&!(n.length===9&&n.endsWith("00"))?n.slice(0,7):null,a=[t?.name,e.state,t?.type].find(g=>typeof g=="string"&&g.trim()&&!Qa.test(g.trim()))?.trim()??"?",r=typeof t?.color_name=="string"?t.color_name.trim():"",s=t?.unknown===!0?"?":r&&!Qa.test(r)&&!a.toLowerCase().includes(r.toLowerCase())?a+" · "+r:a,o=H(t?.remain),l=t?.remain_enabled!==!1&&o!==null&&o>=0&&o<=100?o:null,c=H(t?.remaining_weight_g),d=H(t?.tray_weight),f=c!==null&&c>=0?c:l!==null&&d>0?d*(l/100):null;return{kind:"spool",material:s,color:i,active:t?.active===!0,percent:l,weight:f}}function Ks(e){let t=m("span","device-icon",e),n=X("mdi:printer-3d");t.append(n);let i=Fe(t,"model-preview"),a=m("img","",i);a.alt="",a.decoding="async",a.referrerPolicy="no-referrer";let r;function s(o){i.hidden=!o,n.hidden=o}return s(!1),a.addEventListener("load",()=>s(!!r)),a.addEventListener("error",()=>s(!1)),{icon:n,update(o,l,c,d){let f=xt(o)?et(o.attributes?.entity_picture):null,g=f?new URL(f):null;g?.origin===location.origin&&g.pathname.startsWith("/api/image_proxy/")&&g.searchParams.set("state",o.state);let p=g?.href;r!==p&&(r=p,s(!1),r?a.src=r:a.removeAttribute("src"));let x=c?"Agrandir l’image du modèle":"Enlarge model image";i.title!==x&&(i.title=x,i.setAttribute("aria-label",x)),d(i,l)}}}function Us(e,t,n){let i=m("div","camera-frame",t),a=m("button","camera",i),r=m("img","",a);r.alt="",r.decoding="async",r.referrerPolicy="no-referrer";let s=m("span","camera-empty",a);s.append(X("mdi:video-off-outline"));let o=m("span","",s),l=m("div","camera-tools",i),c=m("span","camera-zoom",l);c.setAttribute("aria-hidden","true"),c.append(X("mdi:arrow-expand"));let d=m("span","",c),f,g,p,x,b=!1,h=!1;function y(){N(o,!f||b?x?"Caméra indisponible":"Camera unavailable":x?"Chargement de la caméra…":"Loading camera…")}function w(){if(!f||!h||document.visibilityState==="hidden")return;let z=new URL(f);z.pathname.startsWith("/api/camera_proxy/")&&z.origin===location.origin&&z.searchParams.set("_",Date.now()),r.src=z.href}function S(){clearInterval(g),g=void 0}function C(){S(),w(),h&&f&&n.startsWith("camera.")&&(g=setInterval(w,1e4))}return r.addEventListener("load",()=>{r.hidden=!1,s.hidden=!0}),r.addEventListener("error",()=>{b=!0,r.hidden=!0,s.hidden=!1,y()}),r.hidden=!0,{tools:l,connect(){p||h||(globalThis.IntersectionObserver?(p=new IntersectionObserver(([z])=>{!p||h===z.isIntersecting||(h=z.isIntersecting,C())}),p.observe(a)):(h=!0,C()))},disconnect(){p?.disconnect(),p=void 0,h=!1,S()},update(z,A){x=A;let E=z.states?.[n],u=xt(E)?et(E.attributes?.entity_picture):null;f!==u&&(f=u,b=!1,f||(r.removeAttribute("src"),r.hidden=!0,s.hidden=!1),C()),a.disabled=!E;let P=x?"Agrandir la caméra":"Enlarge camera";a.setAttribute("aria-label",P),N(d,x?"Agrandir":"Enlarge"),y(),ae(a,z,e,n,{tap_action:cn})}}}function Js(e,t){let n=m("section","ams",e),i=m("header","ams-header",n);m("h3","",i).append(X("mdi:printer-3d-nozzle-outline"),"AMS");let r=Fe(i,"humidity"),s=m("ul","spools",n),o=t.map((l,c)=>{let d=m("li","spool",s),f=Fe(d,"spool-info"),g=m("span","spool-heading",f),p=m("span","swatch",g);p.setAttribute("aria-hidden","true"),N(m("span","slot",g),`A${c+1}`);let x=m("strong","material",g),b=m("span","spool-amounts",f),h=m("strong","spool-percent",b),y=m("span","spool-weight",b);return{id:l,row:d,button:f,swatch:p,material:x,amounts:b,percent:h,weight:y}});return{humidity:r,rows:o}}function tr(e,t,n,i,a,r=!1){let s=m("div",r?"layer":"temperature",e),o=Fe(s,"label");o.tabIndex=-1;let l=m("div","measure-value",s),c=t?Fe(l,"measured"):m("span","measured",l),d=m("span","",c),f=m("small","",c),g=n?Fe(l,r?"total":"target"):null,p=g?m("small","",g):null;return{group:s,id:t,targetId:n,fr:i,en:a,layer:r,label:o,measured:c,main:d,unit:f,target:g,targetValue:p}}function Gs(e,t){let n=m("style");n.textContent=Ga;let i=m("div","printer");e.replaceChildren(n,i);let a=m("ha-card","printer-header",i),r=m("header","device",a),s=m("h2","",r),o=m("span","",s),l=Fe(s,"status");l.setAttribute("aria-live","polite");let c=Fe(r,"job"),d=Ks(a),f=m("div","summary-values",a),g=Fe(f,"completion"),p=m("span","label",g),x=m("strong","",g),b=m("span","",x);N(m("small","",x)," %");let h=m("div","schedule",f),y=Fe(h,"remaining"),w=m("span","label",y),S=m("strong","",y),C=Fe(h,"eta"),z=t.layer_entity||t.total_layers_entity?tr(f,t.layer_entity,t.total_layers_entity,"Couche","Layer",!0):null,A=m("div","timings",a),E=Fe(A,"stage"),u=Fe(A,"elapsed"),P=m("div","print-result",a),v=Ds.map(([W,J,re])=>{let Y=Fe(P);return{key:W,fr:J,en:re,row:Y,label:m("span","label",Y),value:m("strong","result-value",Y)}}),j=t.camera_entity?Us(e.host,i,t.camera_entity):null,_=m("ha-card","temperatures",i),M=m("h3","",_),L=m("div","measures",_),F=Ws.filter(([W])=>t[W]).map(([W,J,re,Y])=>tr(L,t[W],t[Y],J,re));_.hidden=!F.length,z&&F.push(z);let I=t.ams_humidity_entity||t.ams_tray_entities?.length?Js(i,t.ams_tray_entities??[]):null,O=m("footer","controls",i),U=[["pause","mdi:pause","Pause","Pause"],["stop","mdi:stop","Arrêter","Stop"],["light","mdi:lightbulb-outline","Lumière","Light"]].map(([W,J,re,Y])=>{let ue=W==="light"&&j,oe=m("button",`command ${W}`,ue?j.tools:O),Q=X(J);return oe.append(Q),{key:W,button:oe,icon:Q,label:m("span","",oe),fr:re,en:Y}}),D=t.sections?.length?ht(m("ha-card","",i),t.sections,cn):[];return{config:t,card:i,modelPreview:d,name:o,job:c,status:l,camera:j,sections:D,values:f,completion:g,progressLabel:p,percentage:b,remaining:y,remainingLabel:w,time:S,schedule:h,timings:A,eta:C,elapsed:u,stage:E,result:P,resultRows:v,readingsTitle:M,layer:z,rows:F,ams:I,controls:O,actions:U}}function Xs(e,t,n,i,a,r,s){if(r!=="finish"){e.result.hidden=!0;return}let o=n.states?.[t.end_time_entity],l=er(o),c=er(n.states?.[t.start_time_entity]),d=l<=Date.now(),f=Number.isFinite(l)&&!d?null:ar(o,n,i),g=d&&l>=c?Math.round((l-c)/6e4):null,p=gi(n.states?.[t.elapsed_time_entity],i),x=we(n,t.filament_weight_entity),b={finish:[f,t.end_time_entity],duration:[p??(g===null?null:"≈ "+ir(g,i)),p===null?t.start_time_entity:t.elapsed_time_entity],weight:[x.numeric?x.text:null,t.filament_weight_entity]};for(let{key:h,fr:y,en:w,row:S,label:C,value:z}of e.resultRows){let[A,E]=b[h];S.hidden=A===null,N(C,a?y:w),N(z,A),s(S,E)}e.result.hidden=e.resultRows.every(({row:h})=>h.hidden)}function Ys(e,t,n,i,a,r,s){let o=!t.entity||r!=="idle"&&!nr.has(r),l=z=>n.states?.[t[z]],c=H(l("progress_entity")?.state),d=c===null?null:Math.max(0,Math.min(100,c)),f=gi(l("remaining_time_entity"),i),g=ar(l("end_time_entity"),n,i),p=gi(l("elapsed_time_entity"),i),x=!t.entity||fi.has(r),b=l("stage_entity"),h=o&&e.result.hidden;e.completion.hidden=!h||d===null,e.remaining.hidden=!h||f===null||!x,e.eta.hidden=!h||!g||!x||r==="pause",e.schedule.hidden=e.remaining.hidden&&e.eta.hidden,e.layer&&(e.layer.group.hidden=!o),e.values.hidden=e.completion.hidden&&e.schedule.hidden&&(!e.layer||e.layer.group.hidden),e.elapsed.hidden=!h||p===null;let y=xt(b)?Ae(n,t.stage_entity):"",w=b?.state?.toLowerCase(),S=y===e.status.textContent||(mi[w]??w)===r;e.stage.hidden=!h||!x||!y||S,e.timings.hidden=e.elapsed.hidden&&e.stage.hidden,N(e.progressLabel,a?"Progression":"Progress"),N(e.remainingLabel,a?"Restant":"Remaining");let C="";d!==null&&(C=d===c?we(n,t.progress_entity).value:Ee(n,d,t.progress_entity)),N(e.percentage,C),N(e.time,f),N(e.eta,(a?"Fin à ":"Ends at ")+(g??"")),N(e.elapsed,(a?"Écoulé ":"Elapsed ")+(p??"")),N(e.stage,y),s(e.completion,t.progress_entity),s(e.remaining,t.remaining_time_entity),s(e.eta,t.end_time_entity),s(e.elapsed,t.elapsed_time_entity),s(e.stage,t.stage_entity)}function Zs(e,t,n,i,a,r){let s=n.states?.[t.light_entity],o=r==="pause",l=Nt(n.entities,t.entity),c=p=>t[`${p}_action`]??(l[p]?{action:"perform-action",perform_action:"button.press",target:{entity_id:l[p]}}:void 0),d=c("pause"),f=c("resume"),g=c("stop");typeof g=="string"&&(g={action:g}),Lt(g)&&g.confirmation==null&&(g={...g,confirmation:{text:a?"Arrêter cette impression ?":"Stop this print?"}});for(let{key:p,button:x,icon:b,label:h,fr:y,en:w}of e.actions){let S=p==="pause",C=p==="light",z=S&&o?"resume":p,A=S?o?f:d:C?Vs:g;x.hidden=S?!Lt(d)&&!Lt(f):C?!t.light_entity:!Lt(g);let E=r==="running"||o||!S&&r==="prepare",u=t[`${z}_action`]==null&&l[z],P=u?n.states?.[u]?.state:void 0;if(x.disabled=C?!xt(s):!Lt(A)||!E||!!u&&(!P||P==="unavailable"),C){let v=s?.state==="on";x.setAttribute("aria-pressed",String(v)),x.setAttribute("aria-label",a?y:w),x.title=a?y:w,b.icon=v?"mdi:lightbulb-on":"mdi:lightbulb-outline"}S&&(b.icon=o?"mdi:play":"mdi:pause"),N(h,S&&o?a?"Reprendre":"Resume":a?y:w),ae(x,n,i,C?t.light_entity:t.entity,C?{tap_action:A,hold_action:cn}:{tap_action:A})}e.controls.hidden=e.actions.every(({button:p})=>p.hidden||p.parentElement!==e.controls)}function rr(e,t,n,i){let a=pi.get(e);(!a||a.config!==i)&&(a?.camera?.disconnect(),a=Gs(e,i),pi.set(e,a));let r=n.locale?.language||n.language||"en",s=(n.language||r).startsWith("fr"),o=(p,x)=>{x&&ae(p,n,e.host,x,Rs)},l=n.states?.[t.entity]?.state?.toLowerCase()??"unavailable",c=Object.hasOwn(mi,l)?mi[l]:l,d=n.states?.[t.job_entity];N(a.name,t.name||(s?"Imprimante 3D":"3D printer"));let f=Nt(n.entities,t.entity).cover_image;a.modelPreview.icon.icon=t.icon||"mdi:printer-3d",a.modelPreview.update(c==="idle"?void 0:n.states?.[f],f,s,o),a.job.hidden=!xt(d)||c==="idle",N(a.job,d?.state),a.card.dataset.status=c,a.status.hidden=!t.entity;let g=Object.hasOwn(Za,c)&&Za[c][s?0:1];N(a.status,g||Ae(n,t.entity)),o(a.status,t.entity),o(a.job,t.job_entity),a.camera?.connect(),a.camera?.update(n,s),Xs(a,t,n,r,s,c,o),Ys(a,t,n,r,s,c,o),N(a.readingsTitle,s?"Températures":"Temperatures");for(let p of a.rows){let x=s?p.fr:p.en;N(p.label,x);let b=we(n,p.id),h=b.numeric?b.value:"—",y=!p.layer&&b.unit?" "+b.unit:"";if(N(p.main,h),N(p.unit,y),p.id&&p.measured.setAttribute("aria-label",x+" "+h+y),o(p.label,p.id??p.targetId),o(p.measured,p.id),p.target){let w=we(n,p.targetId),S=H(n.states?.[p.targetId]?.state),C=p.targetId===t.chamber_target_entity&&S===(w.unit==="°F"?32:0);if(p.target.hidden=!p.layer&&(!fi.has(c)||!w.numeric||C),!p.target.hidden){let z=p.layer?w.value:w.text,A=p.layer?s?"Nombre total de couches":"Total layers":x+" · "+(s?"Cible":"Target");N(p.targetValue," / "+z),p.target.setAttribute("aria-label",A+" "+z),p.layer||(p.target.title=(s?"Cible ":"Target ")+z),o(p.target,p.targetId)}}}if(a.ams){let p=we(n,t.ams_humidity_entity);a.ams.humidity.hidden=!t.ams_humidity_entity||!p.numeric,N(a.ams.humidity,(s?"Humidité ":"Humidity ")+p.text),o(a.ams.humidity,t.ams_humidity_entity);let x=Se(n,0);for(let b of a.ams.rows){let h=Hs(n.states?.[b.id]),y=h.active&&fi.has(c);b.row.dataset.kind=h.kind,b.row.toggleAttribute("data-active",!!y),b.swatch.style.setProperty("--spool",h.color??""),N(b.material,h.kind==="empty"?s?"Vide":"Empty":h.material||"—"),b.percent.hidden=h.percent==null,b.weight.hidden=h.weight==null,b.amounts.hidden=b.percent.hidden&&b.weight.hidden,b.percent.hidden||N(b.percent,x.format(h.percent)+" %"),b.weight.hidden||N(b.weight,"≈ "+x.format(h.weight)+" g"),o(b.button,b.id)}}Zs(a,t,n,e.host,s,c),bt(a.sections,t,n,e.host)}function or(e){pi.get(e)?.camera?.disconnect()}var Qs=Qt+gt+`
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
`,sr=new WeakMap,hi=e=>e&&(e.action??e)!=="none";function lr(e,t){if(hi(t))return m("button","measure-action",e)}function cr(e,t,n,i,a,r,s){e&&(e.setAttribute("aria-label",[r,s].filter(Boolean).join(" · ")),ae(e,t,n,i,{tap_action:a}))}function el(e,t){let n=m("style");n.textContent=Qs;let i=m("ha-card");i.classList.toggle("side-sections",t.sections_position==="side"&&!!t.sections?.length),e.replaceChildren(n,i);let a=m("div","heading",i),r=[t.tap_action,t.hold_action,t.double_tap_action].some(hi),s=m(r?"button":"div","identity",a),o=m("span","icon",s),l=X("mdi:gauge");o.append(l);let c=m("span",null,s),d=m("span","name",c),f=m("span","subtitle",c),g=m(hi(t.badge?.tap_action)?"button":"span","badge",a),p=m("div","gauge-area",i),x=m("div","gauge",p),b=lr(p,t.value_tap_action),h=m("div","face",x),{paintDial:y}=Zt(h),w=m("div","reading",h),S=m("span","label",w),C=m("div","number",w),z=m("span",null,C),A=m("span","unit",C),E=m("div","bounds",x),u=m("span",null,E),P=m("span",null,E),v=m("dl","measurements",i),j=(t.information??[]).map(M=>{let L=m("div",null,v),F=m("dt","measurement-name",L),I=m("dd","measurement-value",L);return{description:F,value:m("span",null,I),unit:m("span","unit",I),action:lr(L,M.tap_action)}});v.hidden=!j.length;let _=ht(i,t.sections??[]);return{config:t,card:i,heading:a,identity:s,icon:o,glyph:l,name:d,subtitle:f,badge:g,gauge:x,paintDial:y,label:S,value:z,unit:A,lower:u,upper:P,gaugeAction:b,measurements:j,sections:_}}function dr(e,t,n){let i=we(t,n.entity,n.attribute);N(e.value,i.numeric?i.value:"—");let a=i.numeric?n.unit??i.unit:"";return N(e.unit,a),a}function ur(e,t,n,i){let a=sr.get(e);(!a||a.config!==i)&&(a=el(e,i),sr.set(e,a));let r=n.states[t.entity],s=r?.attributes.friendly_name??t.entity,o=(n.language||n.locale?.language||"").startsWith("fr"),l=t.name||s||(o?"Jauge":"Gauge"),c=t.label||s||l;a.card.style.setProperty("--tone",te(t.color)),a.glyph.icon=t.icon||r?.attributes.icon||"mdi:gauge",N(a.name,l),a.name.hidden=t.show_name===!1,N(a.subtitle,t.subtitle),a.subtitle.hidden=!t.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let d=be(n,t);d&&a.icon.append(d),a.icon.hidden=t.show_name===!1&&!d,a.identity.hidden=a.name.hidden&&a.subtitle.hidden&&a.icon.hidden,a.identity.localName==="button"&&ae(a.identity,n,e.host,t.entity,t);let f=t.badge,g=f?.name||(f?.entity?Ae(n,f.entity):"");N(a.badge,g),a.badge.hidden=!g,a.heading.hidden=a.identity.hidden&&a.badge.hidden,a.badge.style.setProperty("--badge-tone",te(f?.color,"var(--quiet)")),a.badge.localName==="button"&&ae(a.badge,n,e.host,f.entity??t.entity,f);let{min:p=0,max:x=100}=t,b=t.attribute?r?.attributes[t.attribute]:r?.state,h=H(b),y=h===null?null:Math.max(0,Math.min(1,(h-p)/(x-p)));a.paintDial(y||null),N(a.label,c);let w=dr(a,n,t),S=[a.value.textContent,w].filter(Boolean).join(" ");cr(a.gaugeAction,n,e.host,t.entity,t.value_tap_action,c,S);let C=t.unit??(t.attribute?"":r?.attributes.unit_of_measurement??""),z=Se(n,6),A=E=>[z.format(E),C].filter(Boolean).join(" ");if(N(a.lower,A(p)),N(a.upper,A(x)),h===null)for(let E of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(E);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",p),a.gauge.setAttribute("aria-valuemax",x),a.gauge.setAttribute("aria-valuenow",Math.max(p,Math.min(x,h))),a.gauge.setAttribute("aria-valuetext",S);a.measurements.forEach((E,u)=>{let P=t.information[u],v=P.name||n.states[P.entity]?.attributes.friendly_name||P.entity;N(E.description,v);let j=dr(E,n,P),_=[E.value.textContent,j].filter(Boolean).join(" ");cr(E.action,n,e.host,P.entity,P.tap_action,v,_)}),bt(a.sections,t,n,e.host)}var tl=gt+`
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
`,pr=new WeakMap,mr="mdi:format-list-bulleted";function nl(e,t){let n=m("style");n.textContent=tl;let i=m("ha-card");e.replaceChildren(n,i);let a=m("header","details-heading",i);a.hidden=t.show_name===!1,i.classList.toggle("headingless-details",a.hidden);let r=m("span","details-icon",a),s=X(mr);r.append(s);let o=m("h2","details-name",a),l=ht(i,t.sections??[]);return{config:t,card:i,icon:r,glyph:s,name:o,sections:l}}function fr(e,t,n,i){let a=pr.get(e);(!a||a.config!==i)&&(a=nl(e,i),pr.set(e,a));let r=(n.language||n.locale?.language||"").startsWith("fr");N(a.name,t.name||(r?"Détails":"Details")),a.glyph.icon=t.icon||mr,a.card.style.setProperty("--tone",te(t.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let s=be(n,t);s&&a.icon.append(s),bt(a.sections,t,n,e.host)}var il=`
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
`,gr=new WeakMap;function Ce(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function al(e){let t=gr.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=il;let i=Ce("ha-card","square"),a=Ce("button","surface"),r=Ce("div","body"),s=Ce("span","main-icon"),o=Ce("div","title"),l=Ce("button","value"),c=Ce("span","number"),d=Ce("span","unit");l.append(c,d);let f=Ce("button","secondary"),g=Ce("span","art");g.setAttribute("aria-hidden","true");let p=Ce("div","footer"),x=Ce("div","buttons"),b=Ce("span","alert");p.append(f,x),r.append(s,o,l,g,p),i.append(a,r,b),e.replaceChildren(n,i);let h={card:i,body:r,surface:a,icon:s,title:o,value:l,number:c,unit:d,secondary:f,art:g,buttons:x,alert:b,subViews:new Map};return gr.set(e,h),h}function rl(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function ol(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function sl(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function ll(e,t,n,i){let{buttons:a,card:r,subViews:s}=e,o=rl(n),l=o.filter(p=>qe(i,p.visibility,p.entity)),c=new Set(l.map(p=>p.index));for(let[p,x]of s)c.has(p)||(x.element.remove(),s.delete(p));let d=null;for(let p of l){let x=s.get(p.index);if(!x){let P=Ce("button","sub"),v=Ce("span","sub-icon"),j=Ce("span","sub-label"),_=Ce("span","sub-alert");P.append(v,j,_),x={element:P,icon:v,label:j,badge:_},s.set(p.index,x)}let{element:b,icon:h,label:y,badge:w}=x;b.dataset.position=String(p.index+1),b.dataset.pinIndex=String(p.index+1),(b.previousElementSibling!==d||b.parentNode!==a)&&a.insertBefore(b,d?d.nextElementSibling:a.firstElementChild),d=b;let S=i.states?.[p.entity],C=p.type==="switch",z=p.name??S?.attributes?.friendly_name??p.entity??"",A=[];(p.show_name===!0||p.name&&p.show_name!==!1)&&A.push(z),(p.show_state||p.attribute)&&A.push(Je(i,p.entity,p));let E=A.join(" · ");N(y,E),y.hidden=!E||C,b.setAttribute("aria-label",[z,...A.filter(P=>P!==z)].filter(Boolean).join(" · ")),b.title=b.getAttribute("aria-label"),b.classList.toggle("switch",C),C?(b.setAttribute("role","switch"),b.setAttribute("aria-checked",["on","locked","open"].includes(S?.state)?"true":"false")):(b.removeAttribute("role"),b.removeAttribute("aria-checked")),h.hidden=p.show_icon===!1||C,h.hidden||Pe(h,i,p.entity,{icon:p.icon}),Oe(b,{...p,color:p.color??n.color},i,p.entity);let u=be(i,n,p.entity?[p.entity]:[]);w.replaceChildren(...u?[u]:[]),ae(b,i,t.host,p.entity,sl(p))}a.toggleAttribute("hidden",l.length===0);let f=n.controls==="measure",g=ol(n,o);a.classList.toggle("measure",f),a.classList.toggle("corner",g),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",g&&l.length>0)}var hr={tap_action:{action:"more-info"}};function br(e,t,n){let i=al(e),{card:a,surface:r,icon:s,title:o,value:l,number:c,unit:d,secondary:f,art:g,alert:p}=i,x=t.entity,b=n.states?.[x],h=t.name??b?.attributes?.friendly_name??x??"",y=Be(n,t.secondary,x),w=y.text.trim()!=="",S=t.state==null?we(n,x,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},C=S.unit,z=t.illustration||t.image,A=!1;if(z){let F=Pe(g,n,x,t);A=!!F&&(F.localName==="img"||!!F.querySelector("img"))}g.toggleAttribute("hidden",!A),s.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!z),s.hidden||(Pe(s,n,x,{icon:t.icon}),Oe(s,t,n,x)),a.classList.toggle("no-icon",s.hidden),a.classList.toggle("illustrated",A),a.classList.toggle("art-centered",A&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let E=H(t.progress_max);a.toggleAttribute("data-progress",E>0),E>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(H(b?.state)??0)*100/E))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0);let u=t.auto_height===!0&&!A&&t.controls!=="measure",P=u&&!s.hidden&&t.icon_position==="bottom_right";a.classList.toggle("compact-header",u&&!P&&t.compact_header===!0),a.classList.toggle("icon-bottom-right",P),a.classList.toggle("value-right",t.value_alignment==="right"),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!w&&!t.auto_height&&!A&&t.controls!=="measure"),a.style.setProperty("--dp-accent",te(t.color));let v=te(t.border_color,"");a.style.boxShadow=v?"inset 0 0 0 2px "+v:"",N(o,h),o.toggleAttribute("hidden",t.show_name===!1),o.title!==h&&(o.title=h),N(c,S.value),N(d,C),l.classList.toggle("textual",P&&!S.numeric),l.toggleAttribute("hidden",t.show_state===!1||S.value==="");let j=[S.value,C].filter(Boolean).join(" ");l.title!==j&&(l.title=j);let _=[h,j].filter(Boolean).join(" · ");l.ariaLabel!==_&&(l.ariaLabel=_),l.disabled=t.card_only_action===!0,ae(l,n,e.host,x,hr),f.toggleAttribute("hidden",!w),tt(f,y.text,t.secondary_bold===!0),f.title!==y.text&&(f.title=y.text),f.toggleAttribute("disabled",!y.entity||t.card_only_action===!0),f.style.pointerEvents=y.entity?"":"none",y.entity&&ae(f,n,e.host,y.entity,hr),r.ariaLabel!==h&&(r.ariaLabel=h),ae(r,n,e.host,x,t),ll(i,e,t,n);let M=he(t),L=be(n,t,M);p.classList.toggle("on-icon",!s.hidden),p.replaceChildren(...L?[L]:[]),ze(a,n,t,M)}var dn=new WeakMap,$e={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},un=new Set(["off","standby"]),wr=new Set(["switch","light","input_boolean","fan","remote"]),xr={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},cl=`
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
`;function pn(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function Ze(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function dl(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(wr.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&Ze(t,$e.volume)?"volume":["tv","projector"].includes(i)&&Ze(t,$e.turn_on|$e.turn_off)?"power":Ze(t,$e.play|$e.pause)?"play_pause":Ze(t,$e.volume)?"volume":Ze(t,$e.turn_on|$e.turn_off)?"power":"none"}function _r(e,t,n){if(!pn(t))return;let i=e.entity.split(".")[0],a=un.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(wr.has(i)||i==="media_player"&&Ze(t,$e[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&Ze(t,$e.volume))return"media_player.volume_set";if(n==="play_pause"){let r=Ct(t.state);if(Ze(t,r?$e.pause:$e.play))return r?"media_player.media_pause":"media_player.media_play"}}}function kr(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!pn(t)||un.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:Dt(t)}function ul(e,t,n,i,a=kr(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Be(e,t.secondary,t.entity).text;if(!pn(n))return Ae(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!un.has(n.state)&&r.media_title?a?r.media_title+" · "+Ve(a.position):r.media_title:Ae(e,t.entity)}function zr(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=kr(n,i,a);r?.ticking?e.stopPlayback??=Bt(e.el,()=>zr(e)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null);let s=ul(t,n,i,a,null),o=r?" · "+Ve(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),d=" · "+Ve(c);e.clock.dataset.reserve!==d&&(e.clock.dataset.reserve=d)}N(e.detailLabel,s),N(e.clockValue,o);let l=[e.name.textContent,s+o].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}var bi=e=>e==null||e==="none"||e.action==="none";function yr(e,t){let{current:n,host:i}=e,a=_r(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),xe(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function pl(e){let t=m("article","activity"),n=m("button","main"),i=m("span","art"),a=m("span","copy"),r=m("span","name"),s=m("span","detail"),o=m("span","detail-label",s),l=m("span","detail-clock",s),c=m("span","clock-value",l);a.append(r,s),n.append(i,a);let d=m("button","command"),f=X("mdi:power");d.append(f);let g=m("label","volume"),p=m("input","level"),x=m("output","percentage");p.type="range",p.min=0,p.max=100,p.step=1,x.setAttribute("aria-hidden","true"),g.append(p,x),t.append(n,d,g);let b={el:t,host:e,main:n,art:i,name:r,detail:s,detailLabel:o,clock:l,clockValue:c,command:d,glyph:f,volume:g,input:p,output:x};d.addEventListener("click",()=>yr(b)),p.addEventListener("pointerdown",()=>{clearTimeout(b.reconcile),b.dragging=!0});for(let h of["pointerup","pointercancel","lostpointercapture","blur"])p.addEventListener(h,()=>{b.dragging=!1});return p.addEventListener("input",()=>{x.textContent=p.value+" %"}),p.addEventListener("change",()=>{yr(b,Number(p.value)),clearTimeout(b.reconcile),b.reconcile=setTimeout(()=>{!b.dragging&&b.el.isConnected&&b.serverLevel!=null&&(p.value=String(b.serverLevel),x.textContent=b.serverLevel+" %")},2e3)}),b}function ml(e,t,n,i,a){let r=e.current?.hass,s=e.policyParent!==n||e.policyItem!==t;if(!s&&r&&r.connection===i.connection&&lt(r,i)&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(g=>r.states?.[g]===i.states?.[g])&&e.alertSensors.every(g=>r.states?.[g]===i.states?.[g]))return;let o=i.states?.[t.entity],l=dl(t,o);e.current={hass:i,item:t,entity:o,mode:l};let c=t.name??o?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,zr(e),e.main.disabled=t.tap_action!=null&&bi(t.tap_action)&&bi(t.hold_action)&&bi(t.double_tap_action),ae(e.main,i,e.host,t.entity,t),Pe(e.art,i,t.entity,t),s&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:zt(n.alert_manager,t.alert_manager)},e.alertSensors=$t(e.policy),e.ids=he(t));let d=e.alertSensors.map(g=>i.states?.[g]);if(s||e.lang!==a||d.some((g,p)=>e.sources[p]!==g)){let g=be(i,e.policy,e.ids);e.badge?.remove(),g&&e.art.append(g),e.badge=g,e.sources=d,e.lang=a,ze(e.el,i,e.policy,e.ids)}let f=_r(t,o,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let g=Ct(o?.state),p=pn(o)&&!un.has(o.state);e.glyph.icon=l==="power"?"mdi:power":g?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!f;let x=l==="power"?a[p?5:4]:a[g?7:6];e.command.title=x+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(p)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let g=o?.attributes?.volume_level,p=typeof g=="number"&&Number.isFinite(g),x=p?Math.round(Math.max(0,Math.min(1,g))*100):null;e.input.disabled=!f||!p,e.input.setAttribute("aria-label",a[8]+" · "+c);let b=x!==e.serverLevel;e.serverLevel=x,!e.dragging&&b&&(e.input.value=String(x??0),e.output.textContent=p?x+" %":"—")}}function xi(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function vr(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,o=>{let l=o.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),s=t>0?r.find(o=>o>1):r.findLast(o=>o<-1);n.scrollBy({left:(s??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function fl(e){let t=document.createElement("style");t.textContent=cl;let n=m("div","carousel"),i=m("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=m("button","step"),r=m("button","step"),s=m("div","empty");a.append(X("mdi:chevron-left")),r.append(X("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,s),e.replaceChildren(t,n);let o={root:e,frame:n,rail:i,prev:a,next:r,empty:s,rows:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),o.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",o.onTab,!0),a.addEventListener("click",()=>vr(o,-1)),r.addEventListener("click",()=>vr(o,1)),i.addEventListener("scroll",()=>xi(o),{passive:!0}),o.observer=new ResizeObserver(()=>{o.navigationFrame=requestAnimationFrame(()=>xi(o))}),o.observer.observe(i),dn.set(e,o),o}function Sr(e){let t=dn.get(e);if(t){dn.delete(e),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0);for(let n of t.rows.values())clearTimeout(n.reconcile),n.stopPlayback?.();nt(t,!0)}}function Ar(e,t,n){let i=dn.get(e)??fl(e),a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=xr[a]??xr.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let s=new Map;for(let[c,d]of(t.items??[]).entries())typeof d?.entity=="string"&&qe(n,d.visibility,d.entity)&&s.set(c,d);for(let[c,d]of i.rows)s.has(c)||(clearTimeout(d.reconcile),d.stopPlayback?.(),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let o=null;for(let[c,d]of s){let f=i.rows.get(c);f||(f=pl(e.host),f.el.dataset.pinIndex=String(c+1),i.rows.set(c,f),i.observer.observe(f.el),i.rail.insertBefore(f.el,o?o.nextElementSibling:i.rail.firstElementChild)),ml(f,d,t,n,r),o=f.el}i.rail.hidden=!s.size,i.empty.hidden=!!s.size,i.empty.textContent=r[1];let l=!s.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;nt(i,!l),xi(i)}var gl=new Set(["color","icon_color","background","icon"]);function Cr(e,t,n){if(!e?.states||!n&&!e.entity)return null;let i=new Map;for(let[a,r]of Object.entries(e.states)){if(!r||typeof r!="object")continue;let s=Object.entries(r).filter(([o,l])=>gl.has(o)&&typeof l=="string");s.length&&i.set(a,Object.fromEntries(s))}return i.size?{entity:e.entity||n,path:t,states:i}:null}function Er(e,t){let n=!1;for(let i of e){let a=t.states[i.entity]?.state??"unknown",r=i.states.get(a);r!==i.selected&&(i.selected=r,n=!0)}return n}function Mr(e,t){for(let{path:n,selected:i}of t)i&&Object.assign(n.reduce((a,r)=>a[r],e),i)}var Lr=new WeakMap,mn=new WeakMap,hl=6e4,bl=1024,xl=new Set(["tap_action","hold_action","double_tap_action","pause_action","resume_action","stop_action","visibility","alert_manager","pin","reactions"]),yl=e=>typeof e=="string"&&/{[{%#]/.test(e);function Pr(e,t){let n=Ue(e)==="flow",i=[];function a(r,s,o){if(yl(r))i.push({path:s,template:r,entity:o});else if(r&&typeof r=="object"){let l=n&&s.at(-2)==="slots"?r.primary:null,c=typeof l=="string"&&l.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],d=r.entity||c||o;if(t&&r.state_styles){let f=Cr(r.state_styles,s,d);f&&t.push(f)}for(let[f,g]of Object.entries(r))f!=="entity"&&f!=="state_styles"&&!xl.has(f)&&a(g,[...s,f],d)}}return a(e,[],e.entity),i}function Nr(e,t,n,i=""){let a=Lr.get(e);a||Lr.set(e,a=new Map);let r=JSON.stringify([t.template,t.entity||"",i]),s=a.get(r);if(!s){let o=mn.get(e)?.get(r);mn.get(e)?.delete(r),s={listeners:new Set,value:o?.expires>Date.now()?o.value:""},a.set(r,s);let l={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(l.variables={entity:t.entity,config:{entity:t.entity}}),s.subscription=Promise.resolve().then(()=>e.subscribeMessage(c=>{if(!s.listeners.size)return;s.received=!c.error;let d=c.error?"":c.result??"";if(d!==s.value){s.value=d;for(let f of s.listeners)f(d)}},l)).catch(()=>{})}return s.listeners.add(n),(s.received||s.value!=="")&&n(s.value),()=>{if(s.listeners.delete(n),!s.listeners.size){if(a.delete(r),s.received){let o=mn.get(e);o||mn.set(e,o=new Map),o.set(r,{value:s.value,expires:Date.now()+hl}),o.size>bl&&o.delete(o.keys().next().value)}s.subscription.then(o=>o?.()).catch(()=>{})}}}function jr(e,t,n,i,a){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),s=[],o=[];for(let l of t){let c=l.path.slice(0,-1).reduce((x,b)=>x[b],r),d=l.path.at(-1),f=[...new Set(Array.from(l.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),x=>x[1]||x[2]))],g=["secondary","value_secondary"].includes(d)&&f.length===1;if(c[d]=g?{text:"",entity:f[0]}:"",!n?.subscribeMessage)continue;let p=x=>{(g?c[d].text:c[d])!==x&&(c[d]=g?{text:x,entity:f[0]}:x,i())};if(/\b(?:rounded|with_unit)\s*=\s*(?:true|True)\b/.test(l.template)){let x=he({entity:l.entity,template:l.template}),b,h,y=w=>{let S=JSON.stringify(x.map(C=>w?.[C]?.display_precision));b!==S&&(b=S,h?.(),h=Nr(n,l,p,S))};y(a),o.push(y),s.push(()=>h())}else s.push(Nr(n,l,p))}return{config:r,refreshPrecision:o.length?l=>o.forEach(c=>c(l)):void 0,dispose(){for(let l of s)l()}}}var Tr=`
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
${ct}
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

`;var fn=new WeakMap,yi=new WeakMap,Ir={action:"none"},Fr={action:"more-info"};function vl(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function wl(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function _l(e,t){let n=new URL(t),i=s=>s.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[s,o]of e.entries()){let l=wl(o);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return s;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=s)}return r}function wi(e){return((Ue(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?Fr:Ir)}))}function kl(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function vi(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let s=parseFloat(getComputedStyle(n).insetBlockEnd)||0,o=t.parentElement,l=o?.id==="view"&&parseFloat(getComputedStyle(o).paddingBlockEnd)||0;i=Math.max(0,a+s+12-l)}let r=yi.get(t);if(!r&&i){let s=m("div");s.setAttribute("aria-hidden","true"),s.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:s,bars:new Map},yi.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),yi.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function Or(e){if(!e.visible)return;let t=_l(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function zl(e){let t=()=>Or(e),n=["location-changed","popstate","hashchange"];for(let s of n)window.addEventListener(s,t);let{panel:i,page:a}=kl(e.root.host);e.page=a;let r=()=>{if(i){let s=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",s.left+"px"),e.card.style.setProperty("--panel-width",s.width+"px")}vi(e)};e.stopRoutes=()=>{for(let s of n)window.removeEventListener(s,t);a&&window.removeEventListener("resize",r),e.floating=!1,vi(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function Sl(e,t,n){let i=m("style");i.textContent=Tr;let a=t==="navigation",r=m("ha-card",a?"structure-nav":"structure-header"),s=m(a?"nav":"div",a?"":n,r),o={root:e,card:r,frame:s,rows:[],layout:t,variant:n};if(!a){let l=m(n==="section"?"h2":"h1","heading",s);o.heading=m("button","",l),o.headingArt=m("span","glyph",o.heading),o.headingText=m("span","label",o.heading),o.headingAlert=m("span","status",o.heading)}return o.group=m("div","group",s),a&&(o.empty=m("span","empty",s)),e.replaceChildren(i,r),fn.set(e,o),a&&zl(o),o}function Al(e){let t=m("button","item",e.group),n=m("span","glyph",t),i=m("span","caption",t),a=m("span","status",t);return{control:t,art:n,caption:i,badge:a}}function Cl(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=Ge(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function qr(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,s=i.show_icon!==!1&&!!(r||n);e.hidden=!s,s&&Pe(e,t,n,{icon:r})}function $r(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&be(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function El(e,t,n,i,a){let{hass:r,root:s,config:o}=e,l=n.entity,c=r.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";Cl(e,t,d),t.item=n,t.control.dataset.pinIndex=String(a+1);let f=t.selector?.el||t.control;f.dataset.classes=n.css_class||"",n.feedback_color?f.style.setProperty("--feedback-color",te(n.feedback_color)):f.style.removeProperty("--feedback-color");for(let h of["start","end"]){let y=n["badge_"+h];y!==void 0&&String(y).trim()?f.setAttribute("data-badge-"+h,String(y).trim()):f.removeAttribute("data-badge-"+h),f.style.setProperty("--badge-"+h,te(n["badge_"+h+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let h=Date.parse(r.states?.[n.feedback_entity]?.state),y=h+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let w=Number.isFinite(h)&&h<=Date.now()&&y>0;f.toggleAttribute("data-feedback",w),w&&(t.feedbackTimer=setTimeout(()=>f.removeAttribute("data-feedback"),y))}else f.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let g=n.name??c?.attributes?.friendly_name??"",p=n.show_state||n.attribute||d?Je(r,l,n):"",x=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?g:"",p].filter(Boolean).join(" · ");N(t.caption,x),t.caption.hidden=!x;let b=[g||(i?n.tap_action?.navigation_path:l)||"",p].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",b),t.control.title=b,qr(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),d&&t.selector.update(r,l,b),!i){Oe(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let h=n.color_thresholds?t.art.style.color:te(n.background||n.color,"");f.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:h?`color-mix(in srgb, ${h} 16%, var(--surface))`:"",f.style.opacity=n.opacity==null?"":String(vl(n.opacity,1,0,1))}d||(ae(t.control,r,s.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),$r(t.badge,r,zt(o.alert_manager,n.alert_manager),l)}function Ml(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=wi(n),e.itemsConfig=n);let r=e.items,s=[];for(r.forEach((o,l)=>{let c=e.rows[l]??(e.rows[l]=Al(e)),d=qe(t,o.visibility,o.entity||n.entity);d&&El(e,c,o,a,l),(c.selector?.el||c.control).hidden=!d,d&&s.push({...o,index:l})});e.rows.length>r.length;){let o=e.rows.pop();clearTimeout(o.feedbackTimer),(o.selector?.el||o.control).remove()}if(e.group.hidden=!s.length,e.visible=s,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let o=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",o),i.hidden=!s.length&&!o,e.empty.hidden=!!s.length,!s.length&&o&&N(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let l=!o&&!i.hidden;e.floating!==l&&(e.floating=l,vi(e)),Or(e)}else{let o=n.entity,l=n.name??t.states?.[o]?.attributes?.friendly_name??o??"";N(e.headingText,String(l)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(l)),qr(e.headingArt,t,o,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.dim_unavailable_icon||n.icon_opacity_unavailable!=null)&&Oe(e.headingArt,{...n,show_background:!1},t,o);let c=n.tap_action??(o?Fr:Ir);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,ae(e.heading,t,e.root.host,o,{...n,tap_action:c}),$r(e.headingAlert,t,n.alert_manager,o)}}function Wr(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=fn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(gn(e),r=Sl(e,i,a)),r.config=t,r.hass=n,Ml(r)}var Dr=(e,t,n)=>Wr(e,t,n,"header"),Br=(e,t,n)=>Wr(e,t,n,"navigation");function gn(e){let t=fn.get(e);if(t){fn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect()}}var hn=new Map,_i=36e5,Ll=24*_i;function Pt(e,t,n=0){let i=hn.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},hn.size>=32&&hn.clear(),hn.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),d=f=>Number(c.find(g=>g.type===f).value);return Date.UTC(d("year"),d("month")-1,d("day"))},r=a(e)+n*Ll;if(i.dates.has(r))return i.dates.get(r);let s=(r-36*_i)/1e3,o=(r+36*_i)/1e3;for(;s+1<o;){let l=Math.floor((s+o)/2);a(l*1e3)<r?s=l:o=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,o*1e3),o*1e3}var Rr=new WeakMap;function Vr(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=Pt(i,n)}catch{return Promise.resolve(null)}let s=e.connection||e,o=Rr.get(s);o||Rr.set(s,o=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=o.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;o.size>=128&&o.delete(o.keys().next().value);let d={at:i,pending:!0},f={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>e.callWS(f)).then(g=>{let p=new Map;for(let x of a){let b=null;for(let h of Array.isArray(g?.[x])?g[x]:[]){let y=new Date(h.start).getTime();y>=r&&y<i&&Number.isFinite(h.change)&&(b=(b??0)+h.change)}p.set(x,b)}return p}).catch(()=>null).finally(()=>{d.pending=!1}),o.set(l,d),d.promise}function ki(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function yt(e){if(!e)return null;let t=ki(e.statistic_ids),n=ki(e.subtract_statistic_ids??[]),i=ki(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(o=>t.includes(o))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(o=>!t.includes(o)):i.length))return null;let s=[...new Set([...t,...n,...i])];return s.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:s,factor:e.negate===!0?-r:r}}function zi(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((s,o)=>s+t.get(o),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var Hr=`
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
${ct}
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

`;var jt=new WeakMap,Ur=/\*\*(.+?)\*\*/g,ot={action:"more-info"},Ke={action:"none"},Si=e=>e===!0||e==="true",Nl=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),bn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function wt(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,ae(e,t.hass,t.root.host,n,{...i,tap_action:r||Ke})}function Jr(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:Gr(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function _t(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var Pl=Object.keys(Qe);function Gr(e){return Pl.find(t=>_t(e,Qe[t]))}function jl(e,t){let n=Jr(e),i=n.filter(f=>qe(t,f.visibility,f.entity)),a=!!(e.illustration||e.image);function r(f){let g=Qe[f],p=i.find(b=>_t(b,g)),x=p?.entity;return x&&p?.show_state!==!1?{...p,entity:x,label:"",cls:g}:null}let s=r("temperature_entity"),o=a?null:r("humidity_entity"),l=n.some(f=>_t(f,"room-temperature")),d=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:d?[d]:[s,o].filter(Boolean),buttons:i.filter(f=>!Gr(f))}}function Tl(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||Si(a.enabled))&&qe(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function Il(e,t){let n=e.states[t.entity],i=n?.attributes||{},a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||Ae(e,t.entity)),s=[a&&(i.media_artist||i.media_series_title),i.source,Be(e,t.secondary,t.entity).text],o=new Set([String(r).trim().toLowerCase()]),l=s.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||o.has(d)?!1:(o.add(d),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function Fl(e){let t=m("style");t.textContent=Hr;let n=m("ha-card"),i=m("button","surface",n),a=m("div","body",n),r=m("div","header",a),s=m("div","glyph",r),o=m("div","heading-text",r),l=m("div","name",o),c=m("span","subtitle",o),d=m("span","title-detail",r),f=m("div","metrics",a),g=m("button","detail",a),p=m("div","art",a),x=m("div","art-inner",p),b=m("button","art-trigger",p),h=m("div","badges",r),y=m("div","alert",a),w=m("div","footer",n),S=m("div","commands",w),C=m("div","native",w),z=m("div","progress",n),A=m("span","elapsed",z),E=m("progress","",z),u=m("span","total",z),P={root:e,card:n,surface:i,body:a,header:r,glyph:s,headingText:o,name:l,subtitle:c,titleDetail:d,metrics:f,detail:g,artwork:p,artInner:x,artButton:b,badges:h,alert:y,footer:w,commands:S,native:C,progress:z,elapsed:A,bar:E,total:u,rows:new Map,subs:new Map};return e.replaceChildren(t,n),jt.set(e,P),P}function Xr(e,t,n,i){let a=jt.get(e);(!a||a.card.parentNode!==e)&&(xn(e),a=Fl(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",te(t.color));let s=te(t.border_color,"");r.style.boxShadow=s?"inset 0 0 0 2px "+s:"";let o="";Si(t.color_background)&&(o="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",o||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=he(t),c=be(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),ze(r,n,t,l),wt(a.surface,a,t.entity,t,bn(t.entity)?ot:Ke),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function Yr(e,t,n,i){let{config:a,hass:r}=e;N(e.name,t),N(e.subtitle,i),e.subtitle.hidden=!i,e.headingText.classList.toggle("has-subtitle",!!i),e.headingText.classList.toggle("inline-subtitle",!!i&&a.subtitle_position==="inline"),N(e.titleDetail,a.title_detail??""),e.titleDetail.hidden=!a.title_detail,e.glyph.hidden=!n,n&&(Pe(e.glyph,r,a.entity,{icon:a.icon}),Oe(e.glyph,a,r,a.entity)),e.header.hidden=!t&&!i&&!n&&e.badges.hidden}function Zr(e,t,n){let{hass:i,config:a}=e;if(n){let o=Pe(e.artInner,i,a.entity,t);n=o?.dataset.artwork&&o.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=H(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let s=n?e.body:e.header;return e.badges.parentNode!==s&&s.append(e.badges),!!n}function Ol(e){let t=m("div","metric"),n=m("div","label",t),i=m("button","value",t),a=m("span","metric-icon",i),r=e.cls==="room-temperature"?m("span","temperature-reading",i):i,s=m("span","number",r),o=m("span","unit",r),l=m("button","detail",t),c=m("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:s,unit:o,detail:l,inline:c}}function ql(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function Kr(e,t,n){if(n===null)return{value:"—",unit:""};let[i,a]=t.statistic_ids??[],r=!a&&!t.subtract_statistic_ids?.length&&(t.operation??"sum")==="sum"&&(t.factor??1)===1;return{value:Ee(e,n,r?i:void 0,2),unit:t.unit||""}}function vt(e,t,n,i){let{hass:a}=t,r;n.statistics?r=Kr(a,n.statistics,zi(yt(n.statistics),i)):r=n.state!=null?ql(n.state,n.unit):we(a,n.entity,n.attribute);let s=n.unit??r.unit,o=s;if(n.cls==="room-temperature"){let d=r.text??n.state;s&&(o=typeof d=="string"&&d.startsWith(r.value)&&d.endsWith(s)?d.slice(r.value.length):" "+s),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}N(e.number,r.value),N(e.unit,o),e.unit.hidden=!o;let l=n.tap_action??(bn(n.entity)?ot:Ke);wt(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(bn(n.entity)?ot:Ke)},l),e.value.setAttribute("aria-label",[n.label,r.value,s].filter(Boolean).join(" "));let c=Be(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=Kr(a,n.secondary_statistics,zi(yt(n.secondary_statistics),e.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}tt(e.detail,c.text,t.config.secondary_bold,Ur),e.detail.hidden=!c.text,wt(e.detail,t,c.entity||n.entity,{},c.entity?ot:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function Ai(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),N(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(X(n.icon))),Oe(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,vt(e,t,n,null);return}let a=yt(n.statistics),r=yt(n.secondary_statistics);if(!a){e.request=null,vt(e,t,n,null);return}let s=n.statistics.time_zone||i.config?.time_zone||"UTC",o=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&o.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===s);let l=e.secondaryValid?o:a.ids,c=Date.now(),d;try{d=Pt(c,s)}catch{e.request=null,vt(e,t,n,null);return}let f=JSON.stringify([i.user?.id,s,d,l]),g=i.connection||i;if((e.statisticsKey!==f||e.connection!==g)&&(e.statisticsKey=f,e.connection=g,e.changes=null,e.request=null),!t.statisticsVisible||document.hidden){vt(e,t,n,e.changes);return}let p=Vr(i,l,s,c);e.request!==p&&(e.request=p,p.then(x=>{if(!(e.request!==p||!e.el.isConnected||jt.get(t.root)!==t)){if(Pt(Date.now(),s)!==d){Ai(e,t,e.item);return}e.changes=x,vt(e,t,e.item,x)}})),vt(e,t,n,e.changes)}function $l(e){let t=[...e.rows.values()].some(i=>yt(i.item?.statistics));if(t===!!e.refreshStatistics)return;if(!t){Qr(e);return}e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!(!e.statisticsVisible||document.hidden)){for(let i of e.rows.values())i.item.statistics&&Ai(i,e,i.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics);let n=new IntersectionObserver(i=>{if(e.statisticsObserver!==n)return;let{intersectionRect:a}=i.at(-1),r=a.width>0&&a.height>0;e.statisticsVisible!==r&&(e.statisticsVisible=r,e.refreshStatistics())},{threshold:Number.EPSILON});e.statisticsObserver=n,n.observe(e.card)}function Qr(e){clearTimeout(e.statisticsTimer),e.statisticsObserver?.disconnect(),e.statisticsObserver=null,e.statisticsVisible=!1,e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function eo(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function to(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let s=e.rows.get(r);s||e.rows.set(r,s=Ol(i)),eo(e.metrics,s.el,a),Ai(s,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));$l(e),e.metrics.hidden=t.length===0}function Wl(e,t){let n=t.type==="select";if(n)return{...Ge(e.root.host),selector:n};let i=m("button","sub"),a=m("span","glyph",i),r=m("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function Dl(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],s=n.name??r?.attributes.friendly_name??n.entity??"",o=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",s||"Commande"),a.title=s,e.selector){e.update(i,n.entity,s,o,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!Nl(r.state):Si(n.active),c=n.type==="badge"||_t(n,"room-status"),d=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",d),d==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let f=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&f.push(s),!c&&(n.show_state||n.attribute)&&f.push(Je(i,n.entity,n)),N(e.caption,f.join(" ")),e.caption.hidden=!f.length,e.glyph.hidden=n.show_icon===!1,Pe(e.glyph,i,n.entity,{icon:n.icon});let g=l&&r?.attributes?.rgb_color,p=Array.isArray(g)&&g.length===3&&g.every(Number.isFinite)?"rgb("+g.join(",")+")":void 0,x=n.color||p||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",te(x)),Oe(e.glyph,{...n,color:x,show_background:!c&&n.show_background!==!1},i,n.entity);let b=t.card.classList.contains("room")&&n.entity?.startsWith("light.")&&r?.state==="on";qt(e.glyph,b&&!!p,i.themes?.darkMode,n.icon_outline_color);let h=d==="switch"?{action:"toggle"}:bn(n.entity)?ot:Ke;wt(a,t,n.entity,n,h),o&&(a.disabled=!0),a.dataset.disabled=String(o),o&&ae(a,i,t.root.host,n.entity,{tap_action:Ke,hold_action:Ke,double_tap_action:Ke})}function no(e,t,n){let i=new Set,a=new Map;for(let r of t){let s=n(r,a);if(!s)continue;let o=r.index;i.add(o);let l=e.subs.get(o),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=Wl(e,r),e.subs.set(o,l));let d=a.get(s)||0;eo(s,l.el,d),Dl(l,e,r),a.set(s,d+1)}for(let[r,s]of e.subs)i.has(r)||(s.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function io(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=Ht(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function Ci(e,t){let n=e.config,a=t&&n.media_layout==="aligned"&&n.media_progress===!0&&e.mediaActive?Dt(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,s=t?null:H(n.progress?.value);e.progress.hidden=!r&&s===null,e.elapsed.hidden=e.total.hidden=!r,r?(N(e.elapsed,Ve(r.position)),N(e.total,Ve(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",Ve(r.position)+" / "+Ve(r.duration))):s!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,s)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=te(n.progress?.color,"var(--accent)"),r?.ticking?e.stopPlayback??=Bt(e.progress,()=>Ci(e,!0)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null)}function ao(e,t,n){let i=Xr(e,t,n,"room"),a=jl(t,n),r=Math.max(1,Math.min(6,Math.round(H(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),Zr(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,to(i,a.metrics);let s=Be(n,t.secondary,t.entity);tt(i.detail,s.text,t.secondary_bold,Ur),i.detail.hidden=!s.text,wt(i.detail,i,s.entity,{},s.entity?ot:Ke);let o=t.room_measures_position==="header"&&!a.illustrated&&!s.text&&!a.metrics.some(f=>f.cls==="state");i.metrics.classList.toggle("in-header",o),i.header.classList.toggle("with-metrics",o);let l=no(i,a.buttons,f=>f.type==="badge"||_t(f,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(o?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(s.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,Yr(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),io(i,!1),Ci(i,!1)}function ro(e,t,n){let i=Xr(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&t.variant==="strip"?"strip":"classic";i.card.classList.add(r),i.card.classList.toggle("room-banner",!a&&t.variant==="room_header"),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let s=t,o;if(a){let p=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(p);let x=Il(n,t);i.mediaActive=x.active;let b=n.states[t.entity]?.attributes.entity_picture,h=p==="classic"||x.active;h?p==="expanded"&&(s={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):s={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let y=h&&s.illustration?.media_artwork===!0&&typeof b=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(b)&&!/[\x00-\x1f\x7f]/.test(b)?b:"";i.card.classList.toggle("art-tint",!!y),i.card.style.setProperty("--media-image",y?"url("+JSON.stringify(y)+")":"none"),o=[{entity:t.entity,state:x.title,secondary:x.detail,tap_action:t.value_tap_action,slot:1}]}else o=Tl(t,n);let l=!!(s.illustration||s.image);Zr(i,s,r!=="strip"&&l),i.artButton.hidden=!0,to(i,o);let c=Jr(t).filter(p=>qe(n,p.visibility,p.entity)),d=a&&c.find(p=>_t(p,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),wt(i.artButton,i,d.entity,d,ot)):delete i.artButton.dataset.pinIndex,no(i,c,(p,x)=>p===d&&!i.artwork.hidden?null:p.type==="badge"?i.badges:(x.get(i.commands)||0)<3?i.commands:null);let f=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",g=!a&&r==="classic"&&t.variant!=="room_header"?t.subtitle:void 0;Yr(i,t.title||(r==="classic"?f:""),!1,g),io(i,a),Ci(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function xn(e){let t=jt.get(e);if(t){jt.delete(e),Qr(t);for(let n of t.rows.values())n.request=null;t.stopPlayback?.(),t.nativeControls?.dispose()}}function Z(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function ge(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function R(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&Z(i,"class",t),i}function yn(e,t){let n=R("style");n.textContent=t;let i=R("ha-card");return e.replaceChildren(n,i),i}function vn(e,t,n){let i=new Set(he(n));for(let s of Object.values(n.local||{})){let o=typeof s=="string"?s:s?.entity;o&&i.add(o)}let a=[...i],r=be(t,n,a);r?(e.badge||(e.badge=R("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),ze(e.host,t,n,a)}var wn=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en";var oo=`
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
`;var _n=new WeakMap,Ei=e=>e&&!["unknown","unavailable"].includes(e.state);function Bl(e,t,n,i,a,r=a(i)){let s=Math.floor(i.getTime()/36e5)*36e5,o=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=s:a(c.date)>=r)).sort((c,d)=>c.date-d.date).slice(0,n),l=o.flatMap(c=>[H(c.temperature),H(c.templow)]).filter(c=>c!==null);return{records:o,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function Rl(e){let t=yn(e,oo),n=R("div","sw-canvas"),i=R("div","sw-clock"),a=R("time"),r=R("span");i.append(a,r),i.hidden=!0;let s=R("div","sw-current"),o=R("ha-icon","sw-current-icon");o.setAttribute("aria-hidden","true");let l=R("div"),c=R("div","sw-name"),d=R("div","sw-condition");l.append(c,d);let f=R("button","sw-current-temperature");f.type="button";let g=R("span"),p=R("span","sw-current-unit");f.append(g,p),s.append(o,l,f);let x=R("div","sw-current-metrics"),b=R("div","sw-toolbar"),h=R("div","sw-tabs");Z(h,"role","group"),b.appendChild(h);let y=R("div","sw-forecast"),w=R("div","sw-status");Z(w,"role","status");let S=R("div","sw-message"),C=R("ha-icon"),z=R("span");Z(S,"role","status"),Z(C,"aria-hidden","true"),S.append(C,z),S.hidden=!0;let A=R("div","sw-detail");Z(A,"aria-live","polite");let E=R("span","sw-detail-title");A.appendChild(E),n.append(i,s,x,b,y,w,S,A),t.appendChild(n);let u={host:t,canvas:n,current:s,currentIcon:o,name:c,condition:d,temperature:f,temperatureValue:g,temperatureUnit:p,metrics:x,toolbar:b,tabs:h,forecast:y,status:w,detail:A,detailTitle:E,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};u.moreInfo=(j,_)=>{j.stopPropagation(),_&&xe(u.hass,e.host,_,{action:"more-info"},j.currentTarget)},f.addEventListener("click",j=>u.moreInfo(j,u.temperatureEntity)),u.stopSubscription=()=>{let j=u.subscription;j&&(j.active=!1,j.unsubscribe&&Promise.resolve(j.unsubscribe()).catch(()=>{}),u.subscription=null)},u.dispose=()=>{u.disposed=!0,u.stopSubscription(),u.connection?.removeEventListener?.("ready",u.retryForecast),clearTimeout(u.clockTimer),document.removeEventListener("visibilitychange",u.visibility),t.remove()},u.scheduleClock=()=>{if(clearTimeout(u.clockTimer),u.disposed||document.hidden)return;let j=u.layout==="strip"?6e4:36e5;u.clockTimer=setTimeout(()=>{u.render(!0),u.scheduleClock()},j-Date.now()%j+20)},u.visibility=()=>{document.hidden||u.render(!0),u.scheduleClock()},document.addEventListener("visibilitychange",u.visibility),u.retryForecast=()=>{u.phase!=="error"||u.disposed||(u.subscriptionKey=null,u.subscribe(),u.render())},u.subscribe=()=>{u.phase==="error"&&u.weather!==u.failedWeather&&(u.subscriptionKey=null);let j=[u.connection,u.entity,u.period,!!Ei(u.weather),u.types.includes(u.period)];if(u.subscriptionKey&&j.every((M,L)=>M===u.subscriptionKey[L]))return;if(u.stopSubscription(),u.subscriptionKey=j,u.phase=Ei(u.weather)?u.types.includes(u.period)?"loading":"unsupported":"unavailable",u.phase==="unavailable"?u.forecasts={}:u.phase==="unsupported"&&delete u.forecasts[u.period],u.phase!=="loading"||!u.connection?.subscribeMessage){u.phase==="loading"&&(u.phase="unavailable");return}let _=u.subscription={active:!0};u.connection.subscribeMessage(M=>{!_.active||u.disposed||(u.forecasts[u.period]=Array.isArray(M.forecast)?M.forecast:[],u.recordInputs=null,u.phase="ready",u.render(!0))},{type:"weather/subscribe_forecast",forecast_type:u.period,entity_id:u.entity}).then(M=>{_.active?_.unsubscribe=M:Promise.resolve(M()).catch(()=>{})}).catch(()=>{!_.active||u.disposed||(u.forecasts[u.period]=[],u.failedWeather=u.weather,u.phase="error",u.render(!0))})},u.readCurrent=j=>{let _=u.weather,M=Ei(_)?j==="condition"?_.state:_.attributes?.[j]:null,L={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[j],F=_?.attributes?.[L]??(j==="humidity"?"%":"");return{value:j==="condition"?M:H(M),unit:F,entity:u.entity}},u.date=(j,_)=>{let M="date|"+_;return u.formatters.has(M)||u.formatters.set(M,new Intl.DateTimeFormat(_==="key"?"en-CA":u.language,{timeZone:u.timeZone,..._==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:_==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(u.hass.locale?.time_format)?{hourCycle:u.hass.locale.time_format==="12"?"h12":"h23"}:{}}:_==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:_==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),u.formatters.get(M).format(j)},u.conditionName=j=>j?u.hass.localize?.("component.weather.entity_component._.state."+j)||u.labels.conditions[j]||j:u.labels.unavailable;let P={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};u.icon=(j,_)=>{Z(j,"icon","mdi:"+(P[_]||"weather-cloudy")),j.style.color=["sunny","partlycloudy","clear-night"].includes(_)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(_)?"var(--sw-rain)":"var(--sw-cloud)"};let v={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return u.render=(j=!1)=>{if(u.disposed)return;let _=new Date,M=u.layout==="strip"&&u.options.message_entity?u.hass.states[u.options.message_entity]?.state?.trim():"",L=M&&M!=="unknown"&&M!=="unavailable"?M:"",F=[Mn(u.hass,u.entity),L,u.optionsKey,u.weather,u.language,u.numberFormat,u.timeZone,u.hass.locale?.time_format,u.hass.config?.unit_system?.temperature,u.forecasts[u.period],u.period,u.phase,u.selected,Math.floor(_.getTime()/36e5)];if(!j&&u.inputs&&F.length===u.inputs.length&&F.every((q,V)=>q===u.inputs[V]))return;if(u.inputs=F,n.classList.toggle("message-slot",u.layout==="strip"&&!!u.options.message_entity),S.hidden=!L,ge(z,L),L){S.title=L;let V=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(L)?"mdi:cake-variant-outline":"mdi:message-text-outline";C.icon!==V&&(C.icon=V)}i.hidden=u.layout!=="strip",i.hidden||(ge(a,u.date(_,"hour")),a.dateTime=_.toISOString(),ge(r,u.date(_,"shortdate")));let I=u.layout!=="strip"&&(u.options.show_current??u.layout==="summary");if(u.current.hidden=!I,n.style.height=u.layout==="strip"&&Number.isFinite(u.options.strip_height)?u.options.strip_height+"px":"",Z(n,"data-layout",u.layout),Z(n,"aria-label",u.options.name||u.configName||u.labels.weather),I){let q=u.readCurrent("temperature"),V=u.readCurrent("condition");ge(u.name,u.options.name||u.configName||u.weather?.attributes?.friendly_name||u.labels.weather),ge(u.condition,u.conditionName(V.value)),u.icon(u.currentIcon,V.value),ge(u.temperatureValue,q.value===null?"—":Ee(u.hass,q.value,q.entity)),ge(u.temperatureUnit,q.value===null?"":q.unit),u.temperatureEntity=q.entity,Z(u.temperature,"aria-label",u.labels.temperature+" · "+u.temperatureValue.textContent+" "+u.temperatureUnit.textContent)}let O=new Set(["humidity","wind_speed"]),U=[...O].join("|");Object.entries(u.metricNodes).forEach(([q,V])=>{V.el.hidden=!I||!O.has(q)});for(let q of O){let V=u.metricNodes[q];if(!V){let ne=R("button","sw-metric");ne.type="button";let pe=R("ha-icon");Z(pe,"icon","mdi:"+v[q]),Z(pe,"aria-hidden","true");let se=R("span");ne.append(pe,se),u.metrics.appendChild(ne),V=u.metricNodes[q]={el:ne,value:se},ne.addEventListener("click",me=>u.moreInfo(me,V.entity))}let G=u.readCurrent(q);V.el.hidden=!I||G.value===null,V.entity=G.entity,ge(V.value,typeof G.value=="string"?G.value:(G.value===null?"—":Ee(u.hass,G.value,G.entity))+(G.value===null||!G.unit?"":" "+G.unit)),Z(V.el,"aria-label",u.labels[q]+" · "+V.value.textContent),Z(V.el,"title",u.labels[q]),u.metricOrder!==U&&u.metrics.appendChild(V.el)}u.metricOrder=U,u.metrics.hidden=!I||!Object.values(u.metricNodes).some(q=>!q.el.hidden);for(let[q,V]of Object.entries(u.tabNodes))V.hidden=u.layout!=="summary"||!u.types.includes(q);for(let q of u.types){if(!u.tabNodes[q]){let G=R("button","sw-tab");G.type="button",u.tabs.appendChild(G),u.tabNodes[q]=G,G.addEventListener("click",ne=>{ne.stopPropagation(),u.period!==q&&(u.period=q,u.selected=0,u.selectedDate=null,u.subscribe(),u.render(!0))})}let V=u.tabNodes[q];ge(V,u.labels[q]),Z(V,"aria-pressed",u.period===q),V.hidden=u.layout!=="summary"}u.tabs.hidden=u.layout!=="summary"||u.types.length<2,u.toolbar.hidden=u.tabs.hidden,Z(u.tabs,"aria-label",u.labels.forecast);let D=u.weather?.attributes?.temperature_unit||u.hass.config?.unit_system?.temperature||"",W=u.date(_,"key"),J=L?Math.min(u.count,2):u.count,re=[u.forecasts[u.period],u.period,u.timeZone,J,Math.floor(_.getTime()/36e5),["loading","ready"].includes(u.phase)];if(!u.recordInputs||re.some((q,V)=>q!==u.recordInputs[V])){let q=re[5]?u.forecasts[u.period]||[]:[];u.recordCache=Bl(q,u.period,J,_,V=>u.date(V,"key"),W),u.recordInputs=re}let{records:Y,minimum:ue,maximum:oe}=u.recordCache;if(u.selectedDate){let q=Y.findIndex(V=>V.datetime===u.selectedDate);u.selected=q<0?0:q}u.selected=Math.min(u.selected,Math.max(0,Y.length-1)),u.selectedDate=Y[u.selected]?.datetime||null,u.records=Y;let Q=oe-ue;if(Y.forEach((q,V)=>{let G=u.entries[V];if(!G){let fe=R("button","sw-entry");fe.type="button";let Le=R("span","sw-entry-label"),k=R("ha-icon","sw-entry-icon");Z(k,"aria-hidden","true");let T=R("span","sw-high"),B=R("span","sw-low"),K=R("span","sw-range"),ie=R("span","sw-range-fill"),le=R("span","sw-range-point");Z(K,"aria-hidden","true"),K.append(ie,le),fe.append(Le,k,T,B,K),u.forecast.appendChild(fe),G=u.entries[V]={el:fe,label:Le,icon:k,high:T,low:B,range:K,fill:ie,point:le},fe.addEventListener("click",de=>{de.stopPropagation(),u.selected=V,u.selectedDate=u.records[V]?.datetime,u.render(!0),u.layout==="strip"&&u.moreInfo(de,u.entity)})}let ne=H(q.temperature),pe=H(q.templow),se=u.date(q.date,"key")===W?u.labels.today:u.date(q.date,"day"),me=u.period==="hourly"?u.date(q.date,"hour"):se+(u.period==="twice_daily"?`
`+(q.is_daytime===!1?u.labels.night:u.labels.day):"");ge(G.label,me),u.icon(G.icon,q.condition),ge(G.high,ne===null?"—":Ee(u.hass,ne,u.entity)+"°"),ge(G.low,u.period==="hourly"?"":pe===null?"—":Ee(u.hass,pe,u.entity)+"°"),G.low.hidden=u.period==="hourly"&&u.layout!=="ranges",G.el.hidden=!1;let ee=ne!==null&&pe!==null&&ne!==pe;G.fill.hidden=!ee,G.point.hidden=ee||ne===null,G.fill.style.left=(Math.min(ne??0,pe??0)-ue)/Q*100+"%",G.fill.style.width=Math.abs((ne??0)-(pe??0))/Q*100+"%",G.point.style.left=((ne??0)-ue)/Q*100+"%",Z(G.el,"aria-pressed",V===u.selected),Z(G.el,"aria-label",u.date(q.date,"full")+(u.period==="hourly"?" "+u.date(q.date,"hour"):u.period==="twice_daily"?" "+(q.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(q.condition)+" · "+u.labels.maximum+" "+G.high.textContent+(u.period==="hourly"?"":" · "+u.labels.minimum+" "+G.low.textContent)+" "+D)}),u.entries.slice(Y.length).forEach(q=>{q.el.hidden=!0}),u.forecast.hidden=!Y.length,u.status.hidden=!!Y.length,ge(u.status,u.labels[u.phase]||u.labels.empty),u.detail.hidden=u.layout==="strip"||u.options.show_details===!1||!Y.length,Y.length){let q=Y[u.selected];ge(u.detailTitle,(u.period==="hourly"?u.date(q.date,"hour"):u.date(q.date,"full"))+(u.period==="twice_daily"?" · "+(q.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(q.condition));let V={precipitation_probability:{icon:"water-outline",unit:"%",name:u.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:u.weather?.attributes?.precipitation_unit||"",name:u.labels.precipitation},wind_speed:{icon:"weather-windy",unit:u.weather?.attributes?.wind_speed_unit||"",name:u.labels.wind_speed}};for(let[G,ne]of Object.entries(V)){let pe=u.detailNodes[G];if(!pe){let me=R("span","sw-detail-metric"),ee=R("ha-icon"),fe=R("span");Z(ee,"icon","mdi:"+ne.icon),Z(ee,"aria-hidden","true"),me.append(ee,fe),A.appendChild(me),pe=u.detailNodes[G]={el:me,value:fe}}let se=H(q[G]);pe.el.hidden=se===null,ge(pe.value,(se===null?"—":Ee(u.hass,q[G]))+(se===null||!ne.unit?"":" "+ne.unit)),Z(pe.el,"aria-label",ne.name+" · "+pe.value.textContent),Z(pe.el,"title",ne.name)}}},u}function so(e){_n.get(e)?.dispose(),_n.delete(e)}function lo(e,t,n){let i=_n.get(e),a=!i;i||(i=Rl(e),_n.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,H(i.options.count)??(i.layout==="strip"?3:6))));let s=wn(n),o=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[s,o,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=s,i.numberFormat=o,i.timeZone=l;let d=s.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let f=i.options.entity||t.entity,g=n.connection;(i.entity!==f||i.connection!==g)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=f,i.connection=g,i.period=null,g?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[f];let p=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,x])=>p&x).map(([x])=>x),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),vn(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var co=`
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

`;var kn=new WeakMap;function Vl(e,t){let n=H(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function uo(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=H(a.lu??a.lc),s=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(s)&&(n.length&&n[n.length-1].time>s&&(i=!1),n.push({time:s,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function Hl(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:s=null,calmThreshold:o=0}){let l=uo(e?.[i],A=>Vl(A,r)),c=a?uo(e?.[a],H):[],d=Array(16).fill(0),f=Array.from({length:16},()=>Array(4).fill(0)),g=Array(16).fill(0),p=Array(16).fill(null),x=0,b=0,h=t,y=null,w=null,S=0,C=0;for(;h<n;){for(;x<l.length&&l[x].time<=h;)y=l[x++].value;for(;b<c.length&&c[b].time<=h;)w=c[b++].value;let A=Math.min(n,l[x]?.time??n,c[b]?.time??n),E=A-h;if(!a||w!==null&&w>=0){if(a&&w<=o)S+=E;else if(y!==null){let u=Math.round(y/22.5)%16;if(d[u]+=E,C+=E,a&&E>0&&(g[u]+=w*E,p[u]=Math.max(p[u]??w,w),s!==null)){let P=w*s;f[u][P<5?0:P<10?1:P<20?2:3]+=E}}}h=A}let z=C?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:f,speedTotals:g,speedMaxima:p,wind:C,calm:S,covered:C+S,dominant:z,start:t,end:n}}function Kl(e){let t=yn(e,co),n=R("div","swr-card"),i=R("div","swr-toolbar"),a=R("div","swr-tabs");Z(a,"role","group"),i.append(a);let r=R("div","swr-chart"),s=R("svg","swr-svg",!0);Z(s,"viewBox","0 0 320 320"),Z(s,"role","group");for(let _ of[39,79,118]){let M=R("circle","swr-grid",!0);Z(M,"cx",160),Z(M,"cy",160),Z(M,"r",_),s.append(M)}let o=R("path","swr-grid",!0);Z(o,"d","M 160 42 V 278 M 42 160 H 278"),s.append(o);let l=Array.from({length:16},()=>Array.from({length:4},(_,M)=>{let L=R("path","swr-band swr-band-"+M,!0);return Z(L,"aria-hidden",!0),s.append(L),L})),c=Array.from({length:16},()=>{let _=R("path","swr-sector",!0);return Z(_,"role","button"),s.append(_),_}),d=[[160,22],[298,160],[160,298],[22,160]].map(([_,M])=>{let L=R("text","swr-cardinal",!0);return Z(L,"x",_),Z(L,"y",M),s.append(L),L}),f=R("div","swr-tooltip");Z(f,"role","status"),f.hidden=!0,r.append(s,f);let g=R("div","swr-legend");Z(g,"role","img");let p=["< 5","5–10","10–20","≥ 20"].map((_,M)=>{let L=R("div","swr-legend-item"),F=R("span","swr-swatch swr-band-"+M),I=R("span");return Z(F,"aria-hidden",!0),ge(I,_),L.append(F,I),g.append(L),I}),x=R("div","swr-legend-unit");ge(x,"km/h"),g.append(x);let b=R("div","swr-status");Z(b,"role","status");let h=R("div","swr-footer"),y=R("div"),w=R("div","swr-frequency"),S=R("div","swr-calm"),C=R("div","swr-label"),z=R("div","swr-value");y.append(C,z);let A=R("div","swr-label"),E=R("div","swr-value");w.append(A,E);let u=R("div","swr-label"),P=R("div","swr-value");S.append(u,P),h.append(y,w,S),n.append(i,r,g,b,h),t.append(n);let v={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:s,sectors:c,bands:l,cardinals:d,tooltip:f,legend:g,legendLabels:p,status:b,footer:h,dominantLabel:C,dominantValue:z,frequencyLabel:A,frequencyValue:E,calm:S,calmLabel:u,calmValue:P,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};v.clearTimer=()=>{clearTimeout(v.timer),v.timer=null},v.active=()=>!v.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let j=v.active();return v.resize=new ResizeObserver(()=>{let _=v.active();j!==_&&(j=_,_?v.load():v.clearTimer())}),v.resize.observe(t),v.schedule=()=>{if(v.clearTimer(),v.active()&&v.directionEntity&&typeof v.hass.callWS=="function"){let _=v.cache.get(v.period),M=v.retryAt||(_?.loadedAt||Date.now())+v.refresh*1e3,L=v.inFlight?v.refresh*1e3:Math.max(1e3,M-Date.now());v.timer=setTimeout(()=>{v.active()&&v.load()},L)}},v.dispose=()=>{v.disposed=!0,v.generation++,v.clearTimer(),v.cache.clear(),v.resize.disconnect(),v.connection?.removeEventListener?.("ready",v.retryHistory),document.removeEventListener("visibilitychange",v.visibility),t.remove()},v.retryHistory=()=>{v.phase!=="error"||v.disposed||(v.retryAt=0,v.load())},v.visibility=()=>{document.hidden?v.clearTimer():v.active()&&v.load()},document.addEventListener("visibilitychange",v.visibility),n.addEventListener("click",_=>{_.stopPropagation()}),r.addEventListener("click",_=>{c.includes(_.target)||(v.selected=null,v.hovered=null,v.render())}),c.forEach((_,M)=>{let L=()=>{v.hovered=null,v.selected=v.selected===M?null:M,v.render()};_.addEventListener("pointerenter",F=>{F.pointerType!=="touch"&&(v.hovered=M,v.render())}),_.addEventListener("pointerleave",()=>{v.hovered=null,v.render()}),_.addEventListener("click",F=>{F.stopPropagation(),L()}),_.addEventListener("keydown",F=>{F.key==="Enter"||F.key===" "?(F.preventDefault(),F.stopPropagation(),L()):F.key==="Escape"&&(v.selected=null,v.hovered=null,v.render())})}),v.load=async()=>{if(v.clearTimer(),!v.active())return;if(!v.directionEntity||typeof v.hass.callWS!="function"){v.phase="configuration",v.render();return}let _=v.period,M=v.cache.get(_);if(M&&Date.now()-M.loadedAt<v.refresh*1e3){v.phase="ready",v.render(),v.schedule();return}if(v.retryAt>Date.now()){v.render(),v.schedule();return}if(v.inFlight){v.schedule();return}let L=++v.generation,F=Date.now(),I=F-_*36e5;v.inFlight=!0,v.phase=M?"ready":"loading",v.render();try{let O=await v.hass.callWS({type:"history/history_during_period",start_time:new Date(I).toISOString(),end_time:new Date(F).toISOString(),entity_ids:[...new Set([v.directionEntity,v.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(v.disposed||L!==v.generation)return;v.cache.set(_,{data:Hl(O,I,F,v),loadedAt:Date.now()}),v.retryAt=0,v.phase="ready"}catch{if(v.disposed||L!==v.generation)return;v.phase="error",v.retryAt=Date.now()+v.refresh*1e3}finally{!v.disposed&&L===v.generation&&(v.inFlight=!1,v.render(),v.schedule())}},v.format=_=>v.number.format(_),v.duration=(_,M=!1)=>{let L=Math.round(_/6e4);return L<60?v.format(L)+" min":v.format(Math.floor(L/60))+" h"+(L%60?" "+(M?v.format(L%60).padStart(2,v.format(0)):v.format(L%60)+" min"):"")},v.sectorPath=(_,M,L=6)=>{let F=(U,D)=>{let W=(D-90)*Math.PI/180;return[160+U*Math.cos(W),160+U*Math.sin(W)].map(J=>J.toFixed(2)).join(" ")},I=_*22.5-9.5,O=_*22.5+9.5;return"M "+F(L,I)+" L "+F(M,I)+" A "+M.toFixed(2)+" "+M.toFixed(2)+" 0 0 1 "+F(M,O)+" L "+F(L,O)+" A "+L.toFixed(2)+" "+L.toFixed(2)+" 0 0 0 "+F(L,I)+" Z"},v.render=()=>{if(v.disposed)return;let _=[v.phase,v.period,v.cache.get(v.period)?.loadedAt,v.selected,v.hovered,v.formatKey,v.inFlight,v.showPeriodButtons].join("|");if(v.renderKey===_)return;v.renderKey=_,i.hidden=!v.showPeriodButtons,ge(C,v.labels.dominant),ge(A,v.labels.frequency),ge(u,v.labels.calmShort),S.hidden=!v.speedEntity,Z(h,"data-has-calm",!!v.speedEntity),Z(a,"aria-label",v.labels.period),Z(s,"aria-label",v.labels.rose),[1,24,168].forEach((U,D)=>{let W=v.tabNodes[D];W||(W=R("button","swr-tab"),W.type="button",a.append(W),v.tabNodes[D]=W,W.addEventListener("click",J=>{J.stopPropagation(),v.period!==U&&(v.period=U,v.selected=null,v.hovered=null,v.generation++,v.inFlight=!1,v.retryAt=0,v.load())})),ge(W,v.labels.tabs[D]),Z(W,"aria-pressed",v.period===U)}),d.forEach((U,D)=>ge(U,v.labels.cardinals[D]));let M=v.cache.get(v.period),L=M?.data,F=v.phase==="ready"&&L?.wind>0;r.hidden=!F,b.hidden=F,f.hidden=!0;let I=F&&v.speedEntity&&v.speedFactor!==null;if(g.hidden=!I,Z(s,"data-speed-bands",!!I),Z(g,"aria-label",v.labels.speedBands),Z(n,"aria-busy",!!v.inFlight),ge(b,v.phase==="ready"?L?.calm>0?v.labels.calm:v.labels.empty:v.labels[v.phase]||v.labels.loading),ge(z,F?v.labels.directions[L.dominant]:v.phase==="ready"&&L?.calm>0?v.labels.calmShort:"—"),ge(E,F?v.format(L.bins[L.dominant]/L.wind*100)+" %":"—"),ge(P,v.speedEntity&&v.phase==="ready"&&L?.covered>0?v.duration(L.calm,!0):"—"),Z(h,"title",L&&v.phase==="ready"?v.labels.coverage+" "+v.duration(L.covered)+" / "+v.duration(L.end-L.start)+(v.speedEntity?" · "+v.labels.calmShort+" "+(L.covered>0?v.duration(L.calm):"—"):""):""),Z(h,"aria-description",h.getAttribute("title")),!F)return;let O=v.formatKey+"|"+v.speedUnit+"|"+!!I;if(v.chartData!==L||v.chartKey!==O){v.chartData=L,v.chartKey=O;let U=Math.max(...L.bins);v.sectorDetails=c.map((D,W)=>{let J=L.bins[W],re=J/L.wind*100,Y=v.labels.directions[W]+" · "+v.format(re)+" %",ue=v.speedEntity&&J?`
`+v.labels.mean+" : "+v.format(L.speedTotals[W]/J)+(v.speedUnit?" "+v.speedUnit:"")+`
`+v.labels.maximum+" : "+v.format(L.speedMaxima[W])+(v.speedUnit?" "+v.speedUnit:""):"",oe=Y+" · "+v.duration(J)+ue,Q=0,q=V=>Math.sqrt(36+13888*V/U);return l[W].forEach((V,G)=>{let ne=I?L.speedBins[W][G]:0;Z(V,"d",ne?v.sectorPath(W,q(Q+ne),q(Q)):""),Q+=ne}),Z(D,"d",J?v.sectorPath(W,Math.sqrt(36+13888*J/U)):""),Z(D,"tabindex",J?0:-1),Z(D,"aria-hidden",!J),Z(D,"aria-label",oe),ue?Y+`
`+v.labels.duration+" : "+v.duration(J)+ue:oe})}c.forEach((U,D)=>{Z(U,"aria-pressed",v.selected===D),(v.hovered??v.selected)===D&&L.bins[D]&&(ge(f,v.sectorDetails[D]),f.hidden=!1)})},v}function po(e){kn.get(e)?.dispose(),kn.delete(e)}function mo(e,t,n){let i=kn.get(e);i||(i=Kl(e),kn.set(e,i)),i.hass=n;let a=t,r=t.entity,s=a.speed_entity||null,o=String(n.states[s]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[o.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,d=a.show_period_buttons!==!1,f=[r,s,o].join("|"),g=i.connection!==n.connection;g&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==f||g)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=f,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=s,i.speedUnit=o,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let p=wn(n),x=p.toLowerCase().startsWith("fr"),b=n.locale?.number_format,h=p+"|"+b;i.formatKey!==h&&(i.number=Se(n,1),i.formatKey=h),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let y=f+"|"+c;i.active()?i.loadKey!==y||!i.timer&&!i.inFlight?(i.loadKey=y,i.load()):i.render():i.clearTimer(),vn(i,n,t)}var fo=`:host {display:block; min-width:0}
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
`;var zn=[1,2,3,4,5,6],Ul=0;function ce(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Tt(e,t){e.textContent!==t&&(e.textContent=t)}function ye(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&ce(i,"class",t),i}var Mi=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function go(e,t,n){let i=n/(Mi(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function Jl(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,Mi(t,a)*.78,Mi(a,n)*.56),s=go(a,t,r),o=go(a,n,r);i+=` L${s.join(" ")} Q${a.join(" ")} ${o.join(" ")}`}return`${i} L${n.join(" ")}`}function Gl(e,t){let n=ye("g","sf-edge",!0),i=ye("defs",void 0,!0),a=ye("linearGradient",void 0,!0);ce(a,"id",t+"-light");for(let[c,d]of[["0%","0"],["66%",".88"],["100%","1"]]){let f=ye("stop","sf-reflection-color",!0);ce(f,"offset",c),ce(f,"stop-opacity",d),a.appendChild(f)}let r=ye("mask",void 0,!0);ce(r,"id",t+"-mask"),ce(r,"maskUnits","userSpaceOnUse");for(let[c,d]of[["x",0],["y",0],["width","100%"],["height","100%"]])ce(r,c,d);let s=ye("path","sf-mask-stroke",!0);r.appendChild(s),i.append(a,r);let o=ye("path","sf-line",!0),l=ye("g","sf-reflections",!0);return ce(l,"mask",`url(#${t}-mask)`),n.append(i,o,l),e.appendChild(n),{group:n,line:o,maskStroke:s,pulses:l,gradient:t+"-light",particles:[]}}function ho(e){let t=ye("style");t.textContent=fo;let n=ye("ha-card"),i=ye("div","sf-canvas");ce(i,"role","group");let a=ye("svg","sf-wires",!0);ce(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},s="signature-flow-"+ ++Ul,o=g=>{g.key==="Tab"&&ce(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",o,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",d=g=>{let p=(g.animation?.currentTime??0)%1e3/1e3;return g.motionDirection<0?1-p:p},f=(g,p)=>{g.animation.currentTime=Math.min((g.motionDirection<0?1-p:p)*1e3,999.9999)};r.updateMotion=g=>{let p=!!(g.direction&&!g.hidden&&g.length&&g.speed),x=r.motionPreference?.matches;if(!p||x){g.particles.forEach(z=>{ce(z.flow,"display","none"),x?(z.animation?.cancel(),z.animation=null):z.animation&&z.animation.playState!=="paused"&&z.animation.pause()});return}if(!c||document.hidden){for(let{animation:z}of g.particles)z&&z.playState!=="paused"&&z.pause();return}let b=Math.min(24,Math.max(8,g.length*.6)),h=Math.min(g.demand,Math.max(1,Math.floor(g.length/(b+12)))),y=g.count!==h||g.spacedLength!==g.length,w=g.particles[0]?.animation?d(g.particles[0]):0;for(;g.particles.length<h;){let z=ye("g","sf-flow",!0),A=ye("rect","sf-reflection",!0);ce(A,"fill",`url(#${g.gradient})`),ce(A,"y",-2.7),ce(A,"height",5.4),ce(A,"rx",2.7),z.appendChild(A),z.style.setProperty("offset-path",g.motion),g.pulses.appendChild(z),g.particles.push({flow:z,reflection:A})}let S=g.direction<0?"reverse":"normal",C=g.speed/g.length;g.particles.forEach((z,A)=>{if(ce(z.flow,"display",A<h?"inline":"none"),A>=h){z.animation&&z.animation.playState!=="paused"&&z.animation.pause();return}ce(z.reflection,"width",b),ce(z.reflection,"x",2.7-b);let E=y||!z.animation?(w+A/h)%1:d(z);z.animation?(z.motionDirection!==g.direction||y)&&(z.motionDirection!==g.direction&&z.animation.effect.updateTiming({direction:S}),z.motionDirection=g.direction,f(z,E)):(z.animation=z.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:S}),z.motionDirection=g.direction,z.rate=null,f(z,E)),z.rate!==C&&(z.animation.updatePlaybackRate(C),z.rate=C),z.animation.playState==="paused"&&z.animation.play()}),g.count=h,g.spacedLength=g.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=g=>{typeof requestAnimationFrame=="function"&&((g===void 0?zn:[g]).forEach(p=>r.fitTargets.add(p)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let p=[...r.fitTargets].filter(h=>!r.nodes[h].el.hidden),x=p.map(h=>r.nodes[h]);r.fitTargets.clear(),x.forEach(h=>{h.number.style.fontSize=""});let b=x.map(h=>{let y=h.number.getBoundingClientRect().width,w=h.value.parentElement.getBoundingClientRect().width-h.unit.getBoundingClientRect().width-2;return y>w&&w>0?parseFloat(getComputedStyle(h.value).fontSize)*w/y:null});x.forEach((h,y)=>{b[y]!==null&&(h.number.style.fontSize=b[y]+"px")}),r.updateLeftConnections(p)})))},r.updateLeftConnections=(g=[1,2,3])=>{if(!r.center)return;let p=g.filter(w=>[1,2,3].includes(w)&&!r.edges[w].hidden&&(w===2||i.classList.contains("sf-narrow")));if(!p.length)return;let{x,y:b}=r.center,h=i.getBoundingClientRect().left;p.map(w=>{let S=r.nodes[w],C=w===2?b:r.center[w],z=(S.unit.textContent?S.unit:S.number).getBoundingClientRect().right,A=Math.min(x-10,z-h+12);return[w,w===2?[[A,b],[x,b]]:[[A,C],[x,C],[x,b]]]}).forEach(([w,S])=>r.route(w,S))},r.draw=()=>{let g=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",g);let p=i.getBoundingClientRect();if(!p.width||!p.height)return;let x=p.width-(g?8:0);i.classList.toggle("sf-narrow",x<460),i.classList.toggle("sf-small",x<352);let b=E=>{let u=r.nodes[E].el.getBoundingClientRect();return{left:u.left-p.left,right:u.right-p.left,top:u.top-p.top,bottom:u.bottom-p.top,cx:(u.left+u.right)/2-p.left,cy:(u.top+u.bottom)/2-p.top}},h=b(1),y=b(3),w=b(5),S=p.width/2,C=p.height*r.middlePosition/100;r.center={x:S,y:C,1:h.cy,3:y.cy},ce(a,"viewBox","0 0 "+p.width+" "+p.height);let z=r.route=(E,u)=>{let P=r.edges[E],v=Jl(u);if(P.line.getAttribute("d")===v)return;let j=P.length&&P.points?.length===u.length&&P.points.slice(1).every((F,I)=>F[0]===u[I+1][0]&&F[1]===u[I+1][1]),_=P.particles[0],M=j&&_?.animation?(1-d(_))*P.length:null;ce(P.line,"d",v),ce(P.maskStroke,"d",v);let L='path("'+v+'")';P.motion=L,P.particles.forEach(F=>F.flow.style.setProperty("offset-path",L)),P.length=P.line.getTotalLength(),P.points=u,M!==null&&P.length&&f(_,Math.max(0,Math.min(1,1-M/P.length))),r.updateMotion(P)},A=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!A&&z(1,[[S,h.bottom],[S,C]]),r.updateLeftConnections(),r.edges[5].hidden||z(5,[[S,C],[w.left,C]]),!r.edges[3].hidden&&!A&&z(3,[[S,y.top],[S,C]]);for(let E of[4,6]){if(r.edges[E].hidden)continue;let u=b(E);if(E===4){let P=r.nodes[E],v=Math.max(0,P.label.getBoundingClientRect().top-p.top-u.top),j=Math.max(P.number.getBoundingClientRect().bottom,P.unit.textContent.trim()?P.unit.getBoundingClientRect().bottom:-1/0,P.secondary.textContent.trim()?P.secondary.getBoundingClientRect().bottom:-1/0)-p.top,_=Math.max(0,u.bottom-j-v);z(E,[[u.cx,u.bottom-_],[u.cx,w.top-_]])}else z(E,[[u.cx,u.top],[u.cx,w.bottom]])}r.fitValues(),ce(r.junction,"cx",S),ce(r.junction,"cy",C)};for(let g of zn){let p=ye("div","sf-node sf-slot-"+g),x=ye("span","sf-icon"),b=ye("ha-icon");b.setAttribute("aria-hidden","true"),x.appendChild(b),x.appendChild(ye("ha-ripple"));let h=ye("span","sf-content"),y=ye("span","sf-label"),w=ye("span","sf-value"),S=ye("span"),C=ye("span","sf-unit");w.append(S,C);let z=ye("span","sf-secondary");for(let A of[p,w,z])A.dataset.pinIndex=String(g);h.append(y,w,z),p.append(x,h),i.appendChild(p),r.nodes[g]={el:p,icon:b,label:y,value:w,number:S,unit:C,secondary:z,iconBox:x},r.edges[g]=Gl(a,s+"-"+g)}return r.junction=ye("circle","sf-junction",!0),ce(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(g=>{let{intersectionRect:p}=g.at(-1),x=p.width>0&&p.height>0;c!==x&&(c=x,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",o,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(g=>g.particles.forEach(p=>p.animation?.cancel()))},r}var Ni=(e,t,n)=>Math.min(n,Math.max(t,e)),Sn=new WeakMap,yo=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function Xl(e,t){if(typeof e!="string")return;if(yo.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function bo(e,t,n,i,a){let r=n[i],s=Xl(r,a),o=s&&e.states?.[s],l=typeof r=="string"&&yo.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,d,f="";if(l){let g=H(o?.state),p=g===null?null:H(g*(H(i==="primary"?t.primary_scale:1)??1));if(p!==null)d=p===g?we(e,s).value:Ee(e,p,s),f=String(c??o.attributes?.unit_of_measurement??"");else{let x=!o||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(o.state),b=(e.locale?.language||e.language||"").startsWith("fr");d=x?i==="primary"?"—":b?"Indisponible":"Unavailable":o.state}}else{let g=t[i];d=String((g&&typeof g=="object"?g.text:g)??"").trim(),d?f=String(c??""):i==="primary"&&(d="—")}return{entity:s,state:o,direct:l,value:d,unit:f}}function Yl(e,t,n,i){let a=n.direct?n.state:void 0,r=H(a?.state),s=H(e.primary_scale)??1,o=r===null?null:H(r*s*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,H(e.deadband)??0),d=e.animate===!1||o===null||Math.abs(o)<=c?0:Math.sign(o),f=(C,z)=>H(e.animation?.[C])??H(t.animation?.[C])??z,g=Ni(Math.floor(f("max_arrows",5)),1,12),p=Math.max(1,f("reference",1e4)),x=l==="kW"?1e3:l==="MW"?1e6:1,b=Math.min(1,Math.abs(o??0)*x/p),h=1+(g-1)*b,y=i===void 0||Math.abs(h-i)>.6?Math.round(h):i,w=Math.max(1,f("speed",24)),S=d?Math.round(w*(1+1.6*Math.sqrt(b))):w;return{direction:d,demand:Ni(y,1,g),speed:S}}function Li(e,t,n,i,a,r){let s=i?{action:"more-info"}:{action:"none"},o={tap_action:a[r+"tap_action"]??s,hold_action:a[r+"hold_action"]??s,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};ae(e,t,n,i,o);let l=Object.values(o).some(c=>(c?.action??c)!=="none");return ce(e,"aria-disabled",!l),ce(e,"tabindex",(o.tap_action.action??o.tap_action)==="none"?-1:0),l}function xo(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:Wt(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&be(t,n,i),e.badge&&e.iconBox.append(e.badge))}function vo(e,t,n,i=t){let a=Sn.get(e);(!a||a.host.parentNode!==e)&&(Pi(e),a=ho(e),Sn.set(e,a));let r=a.hass,s=a.config===t&&a.original===i&&r&&r.language===n.language&&lt(r,n)&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let o=t.slots||{},l=b=>!!(o[b]&&o[b].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),f=l(3)||l(6),g=d===f?50:d?75:25,p=Ni(H(t.height)??310,280,600),x=!a.drawn||g!==a.middlePosition||p!==a.height;a.middlePosition=g,a.height=p,a.host.style.setProperty("--sf-full-height",p+"px"),ce(a.host,"data-sf-rows",1+Number(d)+Number(f)),a.canvas.style.setProperty("--sf-middle-position",g+"%"),ce(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let b of zn){let h=a.nodes[b],y=a.edges[b],w=o[b]||{},S=i.slots?.[b]||w,C=!l(b),z=C||[4,6].includes(b)&&!l(5);if((h.el.hidden!==C||y.hidden!==z)&&(x=!0),h.el.hidden=C,y.hidden=z,ce(y.group,"display",z?"none":"inline"),C){y.wasHidden=!0,a.updateMotion(y);continue}if(s&&h.sourceIds&&h.sourceIds.every((I,O)=>n.states?.[I]===h.sourceStates[O])){xo(h,n,t,h.sourceIds);continue}let A=bo(n,w,S,"primary",t.entity),E=bo(n,w,S,"secondary",t.entity),u=E.value+(E.unit?" "+E.unit:""),P=String(w.name??A.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+b),v=te(w.color,"var(--secondary-text-color, #676767)"),j=w.icon||A.state?.attributes?.icon||"mdi:flash",_=Yl(w,t,A,y.demand),M=y.wasHidden!==z||y.direction!==_.direction||y.speed!==_.speed||y.demand!==_.demand;Object.assign(y,_,{wasHidden:z}),h.el.style.getPropertyValue("--sf-color")!==v&&(h.el.style.setProperty("--sf-color",v),y.group.style.setProperty("--sf-color",v)),(h.number.textContent!==A.value||h.unit.textContent!==(A.unit?" "+A.unit:""))&&a.fitValues(b),b===4&&h.secondary.textContent!==u&&(x=!0),Tt(h.label,P),Tt(h.number,A.value),Tt(h.unit,A.unit?" "+A.unit:""),Tt(h.secondary,u),ce(h.secondary,"title",u),ce(h.icon,"icon",j),ce(y.group,"data-direction",_.direction),M&&a.updateMotion(y);let L=[...new Set([A.entity,E.entity].filter(Boolean))];h.sourceIds=L,h.sourceStates=L.map(I=>n.states?.[I]),xo(h,n,t,L),ce(h.el,"aria-label",[P,A.value+(A.unit?" "+A.unit:""),u].filter(Boolean).join(" · ")),ce(h.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+P),Li(h.el,n,e.host,A.entity,w,""),Li(h.value,n,e.host,A.entity,w,"primary_");let F=Li(h.secondary,n,e.host,E.entity,w,"secondary_");h.secondary.classList.toggle("sf-detail",!!u&&F),u||ce(h.secondary,"tabindex",-1)}ze(a.host,n,t,he(i)),ce(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),x&&a.draw(),a.drawn=!0}function Pi(e){Sn.get(e)?.dispose(),Sn.delete(e)}var kt=new WeakMap,An={action:"more-info"},wo=Kt+Zn+`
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
`;function ji(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function Cn(e){let t=kt.get(e);t&&(kt.delete(e),t.delegated&&Xt(e))}function Zl(e,t){let n=kt.get(e);if(n&&n.kind===t)return n;Cn(e);let i=m("style");i.textContent=wo;let a=m("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},kt.set(e,n),n}function Ql(e,t,n){let i=he(t);e.badge??=m("span","badge-slot",e.card);let a=be(n,t,i);e.badge.replaceChildren(...a?[a]:[]),ze(e.card,n,t,i)}function ec(e,t,n){let i=kt.get(e);if(i?.kind!=="animation"&&(Cn(e),i={kind:"animation",delegated:!0,root:e},kt.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,s)=>{i.animations[s]&&(a[s]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=zo(n,t)),Gt(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=m("style","",e),i.style.textContent=wo),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let s=e.querySelector('[data-pin-index="'+(r+1)+'"]');s&&(s.setAttribute("aria-checked",String(a==="hue-animation-stop")),s.disabled=a==="hue-animation-disabled")})}function _o(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&!!n?.states?.[e.selection_entity]&&n.states[e.selection_entity].state===(e.name??t?.attributes?.friendly_name)&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function tc(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function ko(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function zo(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return Ae(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let s=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?s?"Éteinte":"Off":Number.isFinite(r)?ko(a)+" %":s?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?Ae(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function nc(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function So(e,t,n){let i=m("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?X("mdi:lightbulb"):null;a&&i.append(a);let r=m("span","name",i),s=t==="light"?m("span","state",i):null;return{button:i,name:r,state:s,icon:a,mode:t}}function Ao(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:s}=_o(n,a,i),o=n.name??a?.attributes?.friendly_name??n.entity??"";N(e.name,o),e.button.disabled=!r,e.button.setAttribute("aria-label",o);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",tc(n.palette)),e.button.setAttribute("aria-pressed",String(s)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:An;else{e.state.hidden=n.show_state===!1,N(e.state,zo(i,n));let c=st(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?a?.state==="on"?te(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=te(n.icon_color,c?"rgb("+c.join(",")+")":d),qt(e.icon,!!c,i.themes?.darkMode),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:An}ae(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function ic(e,t,n,i){e.card.setAttribute("role","group"),e.card.setAttribute("aria-label",n.name??ji(i,"Scènes","Scenes"));let a=n.items??[],r=e.rows??=[];for(;r.length>a.length;)r.pop().button.remove();a.forEach((s,o)=>{let l=r[o];if(!l){l=r[o]=So(e.card,"scene",o+1),l.button.className="scene-choice";let c=m("span","swatch");c.setAttribute("aria-hidden","true"),l.button.prepend(c)}Ao(l,t,{selection_entity:n.selection_entity,selection_light:n.selection_light,tap_action:n.tap_action,double_tap_action:n.double_tap_action,hold_action:n.hold_action??An,...s},i)})}function ac(e,t,n){let i=m("div","brightness",e),a=m("div","brightness-header",i),r=m("button","preset-main",a),s=X("mdi:lightbulb");m("span","icon",r).append(s);let o=m("span","name",r),l=m("output","",r),c=m("button","switch",a);c.setAttribute("role","switch"),c.dataset.pinIndex="2",i.classList.toggle("graduated",n);let d=n?Xe(i,{intervals:20,majorEvery:5,labels:!0}):null,f=d?.input??m("input","solid",i);f.type="range",f.min="0",f.max="100",f.step="1",f.dataset.pinIndex="1";function g(x,b=!1){let h=x==null?"—":x+" %";d?d.paint(x??0,h,b):(b||(f.value=String(x??0)),f.style.setProperty("--brightness",f.value+"%"),f.setAttribute("aria-valuetext",h)),N(l,h)}let p={wrap:i,button:r,name:o,out:l,input:f,icon:s,power:c,paint:g};return c.addEventListener("click",()=>{let x=p.config.entity,b=p.hass.states[x]?.state==="on";xe(p.hass,t,x,{action:"perform-action",perform_action:b?"light.turn_off":"light.turn_on",target:{entity_id:x}},c)}),f.addEventListener("pointerdown",()=>{p.dragging=!0}),f.addEventListener("pointercancel",()=>{p.dragging=!1,Ti(p,t,p.config,p.hass)}),f.addEventListener("input",()=>{g(Number(f.value),!0)}),f.addEventListener("change",()=>{p.dragging=!1;let x=nc(p.config.entity,f.value);!f.disabled&&x&&xe(p.hass,t,p.config.entity,x,f)===!1&&Ti(p,t,p.config,p.hass)}),f.addEventListener("pointerup",()=>{p.dragging=!1}),f.addEventListener("blur",()=>{p.dragging=!1}),p}function Ti(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=ko(a),{available:s}=_o(n,a,i),o=a?.attributes?.supported_color_modes;e.input.disabled=!s||!String(n.entity).startsWith("light.")||Array.isArray(o)&&o.length>0&&o.every(c=>c==="onoff"||c==="unknown"),e.wrap.style.setProperty("--accent",te(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let l=n.name??a?.attributes?.friendly_name??n.entity??"";N(e.name,l),e.power.hidden=n.show_power_switch!==!0,e.power.hidden||(e.power.disabled=!n.entity?.startsWith("light.")||!["on","off"].includes(a?.state),e.power.setAttribute("aria-checked",String(a?.state==="on")),e.power.setAttribute("aria-label",ji(i,"Marche/arrêt","Power")+" · "+(a?.attributes?.friendly_name||l))),(!e.dragging||e.input.disabled)&&e.paint(r),e.input.setAttribute("aria-label",ji(i,"Luminosité","Brightness")+" · "+l),ae(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??An})}function Co(e,t,n){let i=t.mode||"light";if(i==="animation"){ec(e,t,n);return}let a=i==="brightness"&&t.brightness_style==="graduated",r=Zl(e,"hue-"+i+(a?" graduated-control":"")),s=e.host;i==="brightness"?(r.control??=ac(r.card,s,a),Ti(r.control,s,t,n)):i==="scene_grid"?ic(r,s,t,n):(r.tile??=So(r.card,i==="scene"?"scene":"light"),Ao(r.tile,s,t,n)),Ql(r,t,n)}var En=new WeakMap,Eo=new WeakMap,Mo=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function Ii(e){return Array.isArray(e)?e.map(Ii):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,Ii(e[t])])):e}function rc(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!Mo(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:s,users:o,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(Ii(c));i.has(d)||i.set(d,c)}return i}function Fi(e,t){let n=En.get(e);n&&(En.delete(e),n.session?.remove(n,t))}function Lo(e){Fi(e,!1)}function No(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,s=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!s||!Mo(i.users,a)){Fi(e,!0);return}let o=En.get(e);if(o&&o.connection===s&&o.user===a&&o.admin===r&&o.options===i){o.config=t,o.hass=n;return}let l=rc(i,a,r),c=JSON.stringify([...l.keys()]);if(o&&o.connection===s&&o.user===a&&o.admin===r&&o.signature===c){Object.assign(o,{config:t,options:i,hass:n});return}Fi(e,!0);let d={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:s,signature:c};if(En.set(e,d),!l.size)return;let f=Eo.get(s);f||Eo.set(s,f=new Map);let g=JSON.stringify([a,c]),p=f.get(g);if(!p){let x=e.ownerDocument?.defaultView||window;p=Aa(s,a,[...l.values()],x,()=>{f.get(g)===p&&f.delete(g)}),f.set(g,p)}d.session=p,p.add(d),p.start(d)}var oc={compact:Gt,square:br,thermostat:_a,cover:Ba,humidifier:Ua,printer:rr,gauge:ur,details:fr,activities:Ar,room:ao,panel:ro,header:Dr,navigation:Br,weather:lo,wind_rose:mo,flow:vo,hue:Co,schedule:$a},sc={compact:Xt,thermostat:ka,cover:Ra,humidifier:Ja,printer:or,activities:Sr,room:xn,panel:xn,header:gn,navigation:gn,weather:so,wind_rose:po,flow:Pi,hue:Cn,schedule:Wa},lc=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function cc(e,t){let n=["header","navigation"].includes(t)?wi(e):void 0,i=new Set([...he(e),...$t(e,n)]),a=new Set,r=!1;function s(o){if(!(!o||typeof o!="object")){o.condition==="location"&&(r=!0),o.condition==="screen"&&typeof o.media_query=="string"&&a.add(o.media_query);for(let[l,c]of Object.entries(o))["pin","reactions"].includes(l)||(lc(c)?i.add(c):typeof c=="object"&&s(c))}}return s(e),{ids:[...i],queries:a,location:r}}var Oi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static async getConfigElement(){return await import("./ha-signature-editor.js?v=98eb26a23df4522a"),document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return Ki(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;Ui(t,n),t=Hi(t,n),this._stop(),this._config=t,this._styles=[],this._fields=Pr(t,this._styles),this._watch=cc(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;if(t==="compact"&&this._config?.compact_mode==="metrics")return 2;if(t==="humidifier")return this._config?.light_entity?4:2;if(t==="hue"&&this._config?.mode==="scene_grid")return Math.max(1,Math.ceil((this._config.items?.length??0)/2));if(t==="printer"){let n=this._config??{},{pause:i,resume:a,stop:r}=Nt(this._hass?.entities,n.entity);return 1+(n.camera_entity?4:0)+(n.progress_entity||n.remaining_time_entity||n.end_time_entity||n.layer_entity||n.total_layers_entity||n.stage_entity||n.filament_weight_entity?1:0)+(n.nozzle_entity||n.bed_entity||n.chamber_entity?2:0)+Math.ceil((n.ams_tray_entities?.length??0)/2)+(n.pause_action||n.resume_action||n.stop_action||!n.camera_entity&&n.light_entity||i||a||r?1:0)+(n.sections?.length??0)}return t==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):t==="gauge"?4+(this._config?.sections?.length??0):t==="schedule"?9:t==="details"?1+(this._config?.sections?.length??0):t==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return Ji(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Lo(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],sc[this.constructor.kind]?.(this.shadowRoot),ai(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){this._stop(),this._connection=t.connection,this._templates=jr(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()},t.entities),this._templateChanged=!0;let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(ta(this._config,t.connection,o));for(let l of this._watch.queries){let c=matchMedia(l);c.addEventListener("change",o),this._listeners.push(()=>c.removeEventListener("change",o))}}if(!r&&i?.entities!==t.entities&&this._templates.refreshPrecision?.(t.entities),Pa(this,this._config,t),No(this,this._config,t),!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&lt(i,t)&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(o=>t.states[o]===i.states[o])&&(n!=="printer"||Object.values(Nt(t.entities,this._renderConfig?.entity)).every(o=>t.states[o]===i.states[o])))return;let s=Er(this._styles,t);(this._templateChanged||s)&&(this._templateChanged=!1,this._renderConfig=this._fields.length||this._styles.length?structuredClone(this._templates.config):this._config,Mr(this._renderConfig,this._styles),this._fields.length&&Wn(this._config,this._renderConfig)),this._last=t,oc[n](this.shadowRoot,this._renderConfig,t,this._config)}},Po=window.customCards??=[],jo=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(Pn)){let r=jn(e);customElements.get(r)||customElements.define(r,class extends Oi{static kind=e}),Po.some(s=>s.type===r)||Po.push({type:r,get name(){return"Signature "+(jo()?t:n)},get description(){return jo()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
